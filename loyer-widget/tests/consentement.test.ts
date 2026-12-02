import { beforeEach, describe, expect, it, vi } from 'vitest';
import config from '../config.json';
import de from '../src/i18n/de.json';
import en from '../src/i18n/en.json';
import fr from '../src/i18n/fr.json';
import { loadLang, translator } from '../src/i18n';
import { handleEstimate } from '../src/server/handler';
import { lireMode, MODE_CONSENTEMENT } from '../src/shared/consentement';
import { accordTexte } from '../src/shared/email';
import { resetMemoryLimiter } from '../src/shared/ratelimit';
import type { Lang } from '../src/shared/types';
import { checkFields, stepFields, validateSubmission } from '../src/shared/validation';
import { renderStep } from '../src/ui/steps';
import { body, DATA, PARAMS, REFS } from './helpers';

function req(payload: unknown) {
  return new Request('https://loyer.example.pages.dev/api/estimate', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'cf-connecting-ip': '203.0.113.9', origin: 'https://loyer.example.pages.dev' },
    body: JSON.stringify(payload),
  });
}

function setup(consentement: 'case' | 'demande') {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({ id: 'test' }), { status: 200 }));
  const env = { RESEND_API_KEY: 're_test', LEAD_EMAIL: 'contact@immobuild.lu' };
  const deps = { fetch: fetchMock as unknown as typeof fetch, data: DATA, refs: REFS, params: PARAMS, log: () => {}, now: () => new Date('2026-12-02T10:00:00Z'), consentement };
  const mailText = (i = 0) => JSON.parse((fetchMock.mock.calls[i] as unknown as [string, RequestInit])[1].body as string).text as string;
  return { fetchMock, env, deps, mailText };
}

async function step4(lang: Lang, consentement?: 'case' | 'demande') {
  await loadLang(lang);
  return renderStep(4, {
    t: translator(lang), lang, v: { indicatif: '+352' }, e: {}, privacyUrl: 'https://immobuild.lu/politique-de-confidentialite/',
    quickCommunes: [], copieVisiteur: false, turnstile: false, consentement,
  } as Parameters<typeof renderStep>[1]);
}

beforeEach(() => resetMemoryLimiter());

describe('Réglage « consentement » (config.json)', () => {
  it('reste sur la case obligatoire tant que le juriste n’a pas répondu', () => {
    expect(config.consentement).toBe('case');
    expect(MODE_CONSENTEMENT).toBe('case');
  });

  it('une valeur inconnue ou absente revient à la case obligatoire', () => {
    expect(lireMode(undefined)).toBe('case');
    expect(lireMode('Demande')).toBe('case');
    expect(lireMode('')).toBe('case');
    expect(lireMode('demande')).toBe('demande');
  });

  it('les textes du mode « demande » existent en FR, DE et EN, avec le lien vers la politique', () => {
    for (const t of [fr, de, en]) {
      expect(t.fields.demandeInfo).toContain('{link}');
      expect(t.fields.rappel.length).toBeGreaterThan(20);
    }
  });
});

describe('Mode « case » (comportement d’origine)', () => {
  it('étape 4 : la case RGPD est demandée et obligatoire', async () => {
    expect(stepFields(4, 'appartement', 'case')).toContain('rgpd');
    expect(stepFields(4, 'appartement', 'case')).not.toContain('rappel');
    expect(checkFields({ rgpd: false }, ['rgpd']).errors.rgpd).toBe('rgpd');
    const h = await step4('fr', 'case');
    expect(h).toContain('id="rgpd"');
    expect(h).toContain('aria-required="true"');
    expect(h).not.toContain('id="rappel"');
  });

  it('sans réglage, l’écran garde la case obligatoire', async () => {
    const h = await step4('fr');
    expect(h).toContain('id="rgpd"');
  });

  it('sans la case : refusé, pas de résultat, pas d’e-mail', async () => {
    const { fetchMock, env, deps } = setup('case');
    const res = await handleEstimate(req(body({ contact: { rgpd: false } })), env, deps);
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('e-mail du lead : « Accord : case cochée »', async () => {
    const { env, deps, mailText } = setup('case');
    const res = await handleEstimate(req(body()), env, deps);
    expect(res.status).toBe(200);
    expect(mailText()).toContain('case cochée');
  });
});

describe('Mode « demande » (à activer après l’avis du juriste)', () => {
  it('étape 4 : plus de case obligatoire, une phrase d’information et une case facultative non cochée', async () => {
    expect(stepFields(4, 'appartement', 'demande')).not.toContain('rgpd');
    expect(stepFields(4, 'maison', 'demande')).toContain('rappel');
    for (const lang of ['fr', 'de', 'en'] as Lang[]) {
      const h = await step4(lang, 'demande');
      expect(h).not.toContain('id="rgpd"');
      expect(h).toContain('class="info-demande"');
      expect(h).toContain('href="https://immobuild.lu/politique-de-confidentialite/"');
      expect(h).not.toContain('{link}');
      expect(h).toMatch(/<input type="checkbox" id="rappel" name="rappel">/);
      expect(h).not.toMatch(/id="rappel"[^>]*aria-required/);
    }
  });

  it('le résultat s’affiche sans aucune case cochée, et le lead dit « pas d’offre commerciale non demandée »', async () => {
    const { fetchMock, env, deps, mailText } = setup('demande');
    const res = await handleEstimate(req(body({ contact: { rgpd: false } })), env, deps);
    expect(res.status).toBe(200);
    expect(((await res.json()) as { result?: unknown }).result).toBeDefined();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(mailText()).toContain('demande d’estimation seulement');
  });

  it('case facultative cochée : le lead le dit', async () => {
    const { env, deps, mailText } = setup('demande');
    await handleEstimate(req(body({ contact: { rgpd: undefined, rappel: true } })), env, deps);
    expect(mailText()).toContain('accepte de recevoir une offre de gestion locative');
  });

  it('seule une vraie case cochée vaut accord (« oui », 1, "true" = non)', () => {
    for (const rappel of ['oui', 1, 'true', 'yes', null]) {
      const v = validateSubmission(body({ contact: { rgpd: undefined, rappel } }), 'demande');
      expect(v.ok && v.value.contact.accord).toEqual({ base: 'demande', offreGestion: false });
    }
    const on = validateSubmission(body({ contact: { rappel: 'on' } }), 'demande');
    expect(on.ok && on.value.contact.accord.offreGestion).toBe(true);
  });

  it('les autres contrôles restent : coordonnées obligatoires, honeypot, téléphone', async () => {
    const { fetchMock, env, deps } = setup('demande');
    const sansMail = await handleEstimate(req(body({ contact: { email: '' } })), env, deps);
    expect(sansMail.status).toBe(400);
    const robot = await handleEstimate(req(body({ website: 'https://spam.example' })), env, deps);
    expect(robot.status).toBe(400);
    const faux = await handleEstimate(req(body({ contact: { numero: '000 000 000' } })), env, deps);
    expect(faux.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe('Texte « Accord » de l’e-mail', () => {
  it('trois cas, trois phrases différentes', () => {
    const a = accordTexte({ base: 'case', offreGestion: true });
    const b = accordTexte({ base: 'demande', offreGestion: true });
    const c = accordTexte({ base: 'demande', offreGestion: false });
    expect(new Set([a, b, c]).size).toBe(3);
  });
});
