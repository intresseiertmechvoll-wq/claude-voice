# Maisons à louer – relevé du 2026-12-07

Généré par `scripts/marche-maisons.ts`. Suivi depuis le 2026-11-17 (5 relevés). Comparaisons sur les maisons vues depuis le 2025-12-06 (12 mois).

## Ce relevé

- Annonces lues : athome 469, immotop 80 (tous pays) ; au Luxembourg : 160.
- Nouvelles annonces : 25. Disparues depuis le relevé précédent (probablement louées ou retirées) : 29.
- Base : 294 annonces, dont 26 exclues des calculs (sans surface, prix aberrant…).
- **Maisons différentes : 157** (268 annonces utilisables ; 111 annonces étaient la même maison sur un autre portail).

**Avertissements :**
- wortimmo : pas relevé cette fois ; disparitions non comptées pour cette source

## Objectif : au moins 10 maisons de comparaison par territoire

Découpage : 15 secteurs regroupés en 6 régions (`data/marche/secteurs.json`, à valider par Jason).

Secteurs sous le minimum : Mersch et vallée de l’Alzette (8), Sud-Ouest (Differdange, Pétange) (7), Sud-Est (Dudelange, Bettembourg) (6), Moselle sud (Remich, Mondorf) (6), Moselle nord (Grevenmacher) (3), Junglinster et Betzdorf (3), Mullerthal (Echternach) (2), Nordstad (Ettelbruck, Diekirch) (5), Canton de Redange (8). Pour leurs communes, la comparaison se fait sur la région. Les maisons disparues restent comptées 12 mois : le nombre monte au fil des relevés.

### Par secteur

| Territoire | Maisons (12 mois) | Actives | Disparues | Loyer médian | €/m² | Écart au modèle | Écart, disparues | Jours avant disparition |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Luxembourg-Ville | 36 ✔ | 25 | 11 | 4.750 € | 24,4 | −3 % | −7 % | 13 |
| Couronne ouest et nord | 10 ✔ | 8 | 2 | 3.450 € | 21,8 | +4 % | — | 5.5 |
| Couronne est et sud | 17 ✔ | 13 | 4 | 3.650 € | 20,6 | −3 % | −10 % | 10 |
| Canton de Capellen | 23 ✔ | 17 | 6 | 3.500 € | 20,0 | −5 % | +1 % | 12 |
| Mersch et vallée de l’Alzette | 8 (manque 2) | 5 | 3 | 3.750 € | 21,9 | — | −1 % | 13 |
| Sud-Ouest (Differdange, Pétange) | 7 (manque 3) | 5 | 2 | 3.650 € | 16,6 | — | — | 10 |
| Esch et Belval | 13 ✔ | 9 | 4 | 3.250 € | 18,6 | −9 % | −8 % | 13 |
| Sud-Est (Dudelange, Bettembourg) | 6 (manque 4) | 4 | 2 | 3.150 € | 24,5 | — | — | 17 |
| Moselle sud (Remich, Mondorf) | 6 (manque 4) | 4 | 2 | 2.900 € | 18,8 | — | — | 5.5 |
| Moselle nord (Grevenmacher) | 3 (manque 7) | 2 | 1 | 3.150 € | 16,1 | — | — | 6 |
| Junglinster et Betzdorf | 3 (manque 7) | 2 | 1 | 3.200 € | 16,7 | — | — | 6 |
| Mullerthal (Echternach) | 2 (manque 8) | 1 | 1 | 2.800 € | 16,7 | — | — | 13 |
| Nordstad (Ettelbruck, Diekirch) | 5 (manque 5) | 4 | 1 | 2.600 € | 13,9 | — | — | 13 |
| Éislek (Clervaux, Wiltz, Vianden) | 10 ✔ | 8 | 2 | 2.350 € | 17,2 | +5 % | — | 13.5 |
| Canton de Redange | 8 (manque 2) | 4 | 4 | 2.100 € | 17,3 | — | −8 % | 5.5 |

### Par région

| Territoire | Maisons (12 mois) | Actives | Disparues | Loyer médian | €/m² | Écart au modèle | Écart, disparues | Jours avant disparition |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Luxembourg-Ville | 36 ✔ | 25 | 11 | 4.750 € | 24,4 | −3 % | −7 % | 13 |
| Couronne de Luxembourg-Ville | 27 ✔ | 21 | 6 | 3.600 € | 21,7 | −1 % | +2 % | 6.5 |
| Ouest et Centre (Capellen, Mersch) | 31 ✔ | 22 | 9 | 3.500 € | 20,0 | −4 % | −0 % | 13 |
| Sud | 26 ✔ | 18 | 8 | 3.425 € | 18,2 | −10 % | −8 % | 13 |
| Est | 14 ✔ | 9 | 5 | 2.975 € | 16,6 | −3 % | −6 % | 6 |
| Nord | 23 ✔ | 16 | 7 | 2.500 € | 17,1 | +0 % | −6 % | 7 |
| **Tout le pays** | 157 ✔ | 111 | 46 | 3.500 € | 20,0 | −4 % | −5 % | 13 |

## Par commune

Chaque commune est comparée sur le plus petit territoire qui a au moins 10 maisons : la commune elle-même, sinon son secteur, sinon sa région.

| Commune | Secteur | Maisons | Actives | Disparues | Loyer médian | Comparée sur | Écart au modèle | Lecture |
| --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| Luxembourg | Luxembourg-Ville | 36 | 25 | 11 | 4.750 € | Luxembourg (36) | −3 % | conforme au modèle (± 5 %), mesuré sur la commune : 36 maisons |
| Niederanven | Couronne est et sud | 10 | 7 | 3 | 3.800 € | Niederanven (10) | −3 % | conforme au modèle (± 5 %), mesuré sur la commune : 10 maisons |
| Mamer | Canton de Capellen | 8 | 5 | 3 | 3.700 € | Canton de Capellen (23) | −5 % | au-dessous du modèle de 5 %, mesuré sur le secteur Canton de Capellen : 23 maisons |
| Esch-sur-Alzette | Esch et Belval | 6 | 3 | 3 | 3.350 € | Esch et Belval (13) | −9 % | au-dessous du modèle de 9 %, mesuré sur le secteur Esch et Belval : 13 maisons |
| Differdange | Sud-Ouest (Differdange, Pétange) | 5 | 4 | 1 | 3.650 € | Sud (26) | −10 % | au-dessous du modèle de 10 %, mesuré sur la région Sud : 26 maisons |
| Habscht | Canton de Capellen | 5 | 4 | 1 | 2.900 € | Canton de Capellen (23) | −5 % | au-dessous du modèle de 5 %, mesuré sur le secteur Canton de Capellen : 23 maisons |
| Clervaux | Éislek (Clervaux, Wiltz, Vianden) | 4 | 4 | 0 | 2.550 € | Éislek (Clervaux, Wiltz, Vianden) (10) | +5 % | conforme au modèle (± 5 %), mesuré sur le secteur Éislek (Clervaux, Wiltz, Vianden) : 10 maisons |
| Dippach | Canton de Capellen | 4 | 4 | 0 | 3.500 € | Canton de Capellen (23) | −5 % | au-dessous du modèle de 5 %, mesuré sur le secteur Canton de Capellen : 23 maisons |
| Leudelange | Esch et Belval | 4 | 3 | 1 | 3.250 € | Esch et Belval (13) | −9 % | au-dessous du modèle de 9 %, mesuré sur le secteur Esch et Belval : 13 maisons |
| Strassen | Couronne ouest et nord | 4 | 2 | 2 | 3.800 € | Couronne ouest et nord (10) | +4 % | conforme au modèle (± 5 %), mesuré sur le secteur Couronne ouest et nord : 10 maisons |
| Vichten | Canton de Redange | 4 | 0 | 4 | 1.550 € | Nord (23) | +0 % | conforme au modèle (± 5 %), mesuré sur la région Nord : 23 maisons |
| Walferdange | Couronne ouest et nord | 4 | 4 | 0 | 3.200 € | Couronne ouest et nord (10) | +4 % | conforme au modèle (± 5 %), mesuré sur le secteur Couronne ouest et nord : 10 maisons |
| Hesperange | Couronne est et sud | 3 | 2 | 1 | 2.800 € | Couronne est et sud (17) | −3 % | conforme au modèle (± 5 %), mesuré sur le secteur Couronne est et sud : 17 maisons |
| Kopstal | Canton de Capellen | 3 | 2 | 1 | 3.800 € | Canton de Capellen (23) | −5 % | au-dessous du modèle de 5 %, mesuré sur le secteur Canton de Capellen : 23 maisons |
| Mersch | Mersch et vallée de l’Alzette | 3 | 2 | 1 | 4.800 € | Ouest et Centre (Capellen, Mersch) (31) | −4 % | conforme au modèle (± 5 %), mesuré sur la région Ouest et Centre (Capellen, Mersch) : 31 maisons |
| Roeser | Sud-Est (Dudelange, Bettembourg) | 3 | 3 | 0 | 8.500 € | Sud (26) | −10 % | au-dessous du modèle de 10 %, mesuré sur la région Sud : 26 maisons |
| Sandweiler | Couronne est et sud | 3 | 3 | 0 | 3.700 € | Couronne est et sud (17) | −3 % | conforme au modèle (± 5 %), mesuré sur le secteur Couronne est et sud : 17 maisons |
| Dalheim | Moselle sud (Remich, Mondorf) | 2 | 1 | 1 | 3.275 € | Est (14) | −3 % | conforme au modèle (± 5 %), mesuré sur la région Est : 14 maisons |
| Dudelange | Sud-Est (Dudelange, Bettembourg) | 2 | 1 | 1 | 2.525 € | Sud (26) | −10 % | au-dessous du modèle de 10 %, mesuré sur la région Sud : 26 maisons |
| Junglinster | Junglinster et Betzdorf | 2 | 2 | 0 | 3.350 € | Est (14) | −3 % | conforme au modèle (± 5 %), mesuré sur la région Est : 14 maisons |
| Kiischpelt | Éislek (Clervaux, Wiltz, Vianden) | 2 | 2 | 0 | 1.575 € | Éislek (Clervaux, Wiltz, Vianden) (10) | +5 % | conforme au modèle (± 5 %), mesuré sur le secteur Éislek (Clervaux, Wiltz, Vianden) : 10 maisons |
| Mertert | Moselle nord (Grevenmacher) | 2 | 1 | 1 | 4.225 € | Est (14) | −3 % | conforme au modèle (± 5 %), mesuré sur la région Est : 14 maisons |
| Reisdorf | Nordstad (Ettelbruck, Diekirch) | 2 | 2 | 0 | 2.150 € | Nord (23) | +0 % | conforme au modèle (± 5 %), mesuré sur la région Nord : 23 maisons |
| Schengen | Moselle sud (Remich, Mondorf) | 2 | 1 | 1 | 2.500 € | Est (14) | −3 % | conforme au modèle (± 5 %), mesuré sur la région Est : 14 maisons |
| Useldange | Canton de Redange | 2 | 2 | 0 | 2.750 € | Nord (23) | +0 % | conforme au modèle (± 5 %), mesuré sur la région Nord : 23 maisons |
| Bech | Mullerthal (Echternach) | 1 | 0 | 1 | 2.800 € | Est (14) | −3 % | conforme au modèle (± 5 %), mesuré sur la région Est : 14 maisons |
| Bertrange | Couronne ouest et nord | 1 | 1 | 0 | 5.000 € | Couronne ouest et nord (10) | +4 % | conforme au modèle (± 5 %), mesuré sur le secteur Couronne ouest et nord : 10 maisons |
| Bettembourg | Sud-Est (Dudelange, Bettembourg) | 1 | 0 | 1 | 3.000 € | Sud (26) | −10 % | au-dessous du modèle de 10 %, mesuré sur la région Sud : 26 maisons |
| Betzdorf | Junglinster et Betzdorf | 1 | 0 | 1 | 2.600 € | Est (14) | −3 % | conforme au modèle (± 5 %), mesuré sur la région Est : 14 maisons |
| Erpeldange-sur-Sûre | Nordstad (Ettelbruck, Diekirch) | 1 | 1 | 0 | 2.600 € | Nord (23) | +0 % | conforme au modèle (± 5 %), mesuré sur la région Nord : 23 maisons |
| Ettelbruck | Nordstad (Ettelbruck, Diekirch) | 1 | 0 | 1 | 2.800 € | Nord (23) | +0 % | conforme au modèle (± 5 %), mesuré sur la région Nord : 23 maisons |
| Fischbach | Mersch et vallée de l’Alzette | 1 | 1 | 0 | 4.250 € | Ouest et Centre (Capellen, Mersch) (31) | −4 % | conforme au modèle (± 5 %), mesuré sur la région Ouest et Centre (Capellen, Mersch) : 31 maisons |
| Grevenmacher | Moselle nord (Grevenmacher) | 1 | 1 | 0 | 3.150 € | Est (14) | −3 % | conforme au modèle (± 5 %), mesuré sur la région Est : 14 maisons |
| Groussbus-Wal | Canton de Redange | 1 | 1 | 0 | 2.950 € | Nord (23) | +0 % | conforme au modèle (± 5 %), mesuré sur la région Nord : 23 maisons |
| Helperknapp | Mersch et vallée de l’Alzette | 1 | 0 | 1 | 2.900 € | Ouest et Centre (Capellen, Mersch) (31) | −4 % | conforme au modèle (± 5 %), mesuré sur la région Ouest et Centre (Capellen, Mersch) : 31 maisons |
| Käerjeng | Sud-Ouest (Differdange, Pétange) | 1 | 1 | 0 | 2.990 € | Sud (26) | −10 % | au-dessous du modèle de 10 %, mesuré sur la région Sud : 26 maisons |
| Kehlen | Canton de Capellen | 1 | 1 | 0 | 3.600 € | Canton de Capellen (23) | −5 % | au-dessous du modèle de 5 %, mesuré sur le secteur Canton de Capellen : 23 maisons |
| Koerich | Canton de Capellen | 1 | 1 | 0 | 4.250 € | Canton de Capellen (23) | −5 % | au-dessous du modèle de 5 %, mesuré sur le secteur Canton de Capellen : 23 maisons |
| Lac de la Haute-Sûre | Éislek (Clervaux, Wiltz, Vianden) | 1 | 1 | 0 | 2.150 € | Éislek (Clervaux, Wiltz, Vianden) (10) | +5 % | conforme au modèle (± 5 %), mesuré sur le secteur Éislek (Clervaux, Wiltz, Vianden) : 10 maisons |
| Larochette | Mersch et vallée de l’Alzette | 1 | 1 | 0 | 3.500 € | Ouest et Centre (Capellen, Mersch) (31) | −4 % | conforme au modèle (± 5 %), mesuré sur la région Ouest et Centre (Capellen, Mersch) : 31 maisons |
| Lintgen | Mersch et vallée de l’Alzette | 1 | 0 | 1 | 3.200 € | Ouest et Centre (Capellen, Mersch) (31) | −4 % | conforme au modèle (± 5 %), mesuré sur la région Ouest et Centre (Capellen, Mersch) : 31 maisons |
| Lorentzweiler | Mersch et vallée de l’Alzette | 1 | 1 | 0 | 4.000 € | Ouest et Centre (Capellen, Mersch) (31) | −4 % | conforme au modèle (± 5 %), mesuré sur la région Ouest et Centre (Capellen, Mersch) : 31 maisons |
| Mondercange | Esch et Belval | 1 | 1 | 0 | 10.000 € | Esch et Belval (13) | −9 % | au-dessous du modèle de 9 %, mesuré sur le secteur Esch et Belval : 13 maisons |
| Mondorf-les-Bains | Moselle sud (Remich, Mondorf) | 1 | 1 | 0 | 3.800 € | Est (14) | −3 % | conforme au modèle (± 5 %), mesuré sur la région Est : 14 maisons |
| Parc Hosingen | Éislek (Clervaux, Wiltz, Vianden) | 1 | 0 | 1 | 2.750 € | Éislek (Clervaux, Wiltz, Vianden) (10) | +5 % | conforme au modèle (± 5 %), mesuré sur le secteur Éislek (Clervaux, Wiltz, Vianden) : 10 maisons |
| Pétange | Sud-Ouest (Differdange, Pétange) | 1 | 0 | 1 | 3.500 € | Sud (26) | −10 % | au-dessous du modèle de 10 %, mesuré sur la région Sud : 26 maisons |
| Rambrouch | Canton de Redange | 1 | 1 | 0 | 2.500 € | Nord (23) | +0 % | conforme au modèle (± 5 %), mesuré sur la région Nord : 23 maisons |
| Reckange-sur-Mess | Esch et Belval | 1 | 1 | 0 | 800 € | Esch et Belval (13) | −9 % | au-dessous du modèle de 9 %, mesuré sur le secteur Esch et Belval : 13 maisons |
| Remich | Moselle sud (Remich, Mondorf) | 1 | 1 | 0 | 2.800 € | Est (14) | −3 % | conforme au modèle (± 5 %), mesuré sur la région Est : 14 maisons |
| Rosport-Mompach | Mullerthal (Echternach) | 1 | 1 | 0 | 2.800 € | Est (14) | −3 % | conforme au modèle (± 5 %), mesuré sur la région Est : 14 maisons |
| Sanem | Esch et Belval | 1 | 1 | 0 | 3.350 € | Esch et Belval (13) | −9 % | au-dessous du modèle de 9 %, mesuré sur le secteur Esch et Belval : 13 maisons |
| Schieren | Nordstad (Ettelbruck, Diekirch) | 1 | 1 | 0 | 3.600 € | Nord (23) | +0 % | conforme au modèle (± 5 %), mesuré sur la région Nord : 23 maisons |
| Steinfort | Canton de Capellen | 1 | 0 | 1 | 3.200 € | Canton de Capellen (23) | −5 % | au-dessous du modèle de 5 %, mesuré sur le secteur Canton de Capellen : 23 maisons |
| Steinsel | Couronne ouest et nord | 1 | 1 | 0 | 4.500 € | Couronne ouest et nord (10) | +4 % | conforme au modèle (± 5 %), mesuré sur le secteur Couronne ouest et nord : 10 maisons |
| Weiler-la-Tour | Couronne est et sud | 1 | 1 | 0 | 2.900 € | Couronne est et sud (17) | −3 % | conforme au modèle (± 5 %), mesuré sur le secteur Couronne est et sud : 17 maisons |
| Wiltz | Éislek (Clervaux, Wiltz, Vianden) | 1 | 0 | 1 | 2.600 € | Éislek (Clervaux, Wiltz, Vianden) (10) | +5 % | conforme au modèle (± 5 %), mesuré sur le secteur Éislek (Clervaux, Wiltz, Vianden) : 10 maisons |
| Winseler | Éislek (Clervaux, Wiltz, Vianden) | 1 | 1 | 0 | 2.400 € | Éislek (Clervaux, Wiltz, Vianden) (10) | +5 % | conforme au modèle (± 5 %), mesuré sur le secteur Éislek (Clervaux, Wiltz, Vianden) : 10 maisons |

## Comment lire

- « Modèle » = loyer en annonce que donne l'outil pour une maison de même surface dans la même zone de l'Observatoire. « +8 % » = les maisons de ce territoire sont annoncées 8 % plus cher que le modèle.
- « Disparues » = annonces qui ne sont plus en ligne : probablement louées, mais peut-être retirées. Leur dernier prix est ce qui se rapproche le plus d'un loyer conclu. « Écart, disparues » n'apparaît qu'à partir de 3 maisons disparues.
- Une maison annoncée sur plusieurs portails (atHome, immotop, wortimmo) n'est comptée qu'une fois : même commune, surface à 2 m² près, même nombre de chambres et loyer à 3 % près (ou une chambre d'écart et loyer à 1 % près).
- Ce sont des loyers **demandés** : aucune source publique ne donne les loyers signés des maisons par commune.
