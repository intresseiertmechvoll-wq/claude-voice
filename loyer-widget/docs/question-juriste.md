# Question au juriste – case de l'étape 4 (verlounen.lu)

*Préparé le 02/12/2026. Ce document n'est pas un avis juridique : il décrit les deux variantes construites pour que le juriste choisisse.*

## Texte à envoyer (copier-coller)

> Bonjour,
>
> J'ai un outil en ligne gratuit d'estimation de loyer (verlounen.lu). Le propriétaire décrit son bien, laisse son prénom, nom, e-mail et téléphone, puis voit une fourchette de loyer. Je reçois sa demande par e-mail pour le recontacter (gestion locative, mise en location).
>
> **Aujourd'hui (variante A)**, le résultat ne s'affiche que si le visiteur coche : « J'accepte qu'ImmoBuild Kohn utilise ces informations pour me recontacter au sujet de mon bien, comme expliqué dans la politique de confidentialité. »
>
> **Variante B (prête, pas en ligne)** : pas de case obligatoire. À la place, une phrase d'information : « En demandant votre estimation, vous nous transmettez ces coordonnées. ImmoBuild Kohn les utilise pour vous répondre au sujet de cette demande, comme expliqué dans la politique de confidentialité. » Et une case facultative, non cochée : « Facultatif : j'accepte aussi qu'ImmoBuild Kohn me présente son offre de gestion locative. » Sans cette case, je réponds seulement à sa demande, sans lui proposer d'office la gestion.
>
> Mes questions :
> 1. La variante A est-elle un consentement « lié » au sens de l'article 7, paragraphe 4, du RGPD ?
> 2. La variante B est-elle conforme, avec comme base légale l'article 6, paragraphe 1, point b (mesures précontractuelles à la demande de la personne) pour la réponse à sa demande ?
> 3. Si je n'ai pas la case facultative, puis-je quand même rappeler la personne une fois pour lui parler de son estimation ?
> 4. Faut-il changer quelque chose dans ma politique de confidentialité (texte proposé joint) ?
>
> Merci,
> Jason Kohn – ImmoBuild Kohn S.à r.l.

Joindre : `PRIVACY.md` (description des données et des prestataires) et les deux captures de l'étape 4 : `docs/captures/etape4-variante-A-fr.png` et `docs/captures/etape4-variante-B-fr.png`.

## Après la réponse

| Réponse du juriste | Ce qu'on fait |
| --- | --- |
| « Variante A conforme » | rien à changer, `consentement` reste `"case"` |
| « Variante B conforme » | `config.json` → `"consentement": "demande"`, puis `npm test` et `npm run deploy` ; mettre à jour la politique de confidentialité (PRIVACY.md point 2) |
| « Variante B, mais autre texte » | changer `fields.demandeInfo` / `fields.rappel` dans `src/i18n/fr.json`, `de.json`, `en.json`, puis `npm test` |
| « Ni A ni B » | noter la réponse dans ce fichier ; Claude adapte l'étape 4 |

Ce qui ne change pas, quelle que soit la variante : coordonnées obligatoires pour voir le résultat (c'est annoncé dès le début), contrôle du téléphone, anti-robots, limite de 20 envois par heure, pas de cookie.
