/**
 * Mode de la case de l'étape 4 (config.json → "consentement").
 *
 * - "case" (par défaut, comportement d'origine) : une seule case obligatoire
 *   « J'accepte qu'ImmoBuild Kohn utilise ces informations pour me recontacter ».
 *   Sans elle, pas de résultat. Une revue indépendante (18/11/2026) signale un
 *   risque de « consentement lié » (art. 7, paragraphe 4, RGPD).
 * - "demande" : pas de case obligatoire. Une phrase d'information explique que
 *   les coordonnées servent à répondre à la demande d'estimation (base légale
 *   proposée : mesures précontractuelles à la demande de la personne, art. 6,
 *   paragraphe 1, point b, RGPD). Une case FACULTATIVE, non cochée au départ,
 *   demande en plus l'accord pour recevoir une offre de gestion locative.
 *
 * Le choix entre les deux est une décision juridique : À VALIDER par un juriste
 * avant de passer à "demande". Ce fichier ne donne pas d'avis juridique.
 */
import config from '../../config.json';

export type ModeConsentement = 'case' | 'demande';

export const MODES_CONSENTEMENT: readonly ModeConsentement[] = ['case', 'demande'];

/** Lit le réglage ; toute valeur inconnue ou absente revient au mode d'origine "case". */
export function lireMode(v: unknown): ModeConsentement {
  return v === 'demande' ? 'demande' : 'case';
}

export const MODE_CONSENTEMENT: ModeConsentement = lireMode((config as { consentement?: unknown }).consentement);
