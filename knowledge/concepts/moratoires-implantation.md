# Moratoires, urbanisme et autorisations

> Vue dérivée automatiquement des JSON du dépôt. Révision documentaire : 2026-12-28. Les statuts reflètent la base, pas une vérification juridique en temps réel. Les sources originales restent la référence. Ne pas modifier cette page à la main.

[Retour à l'index](../index.md)

## Grille de lecture

Ne pas mettre sur le même plan une restriction d'urbanisme, une suspension de permis environnemental, une pause de réservation électrique, une proposition législative et une mobilisation. Comparer le territoire, le seuil, les exceptions et la durée, sans attribuer une règle locale au pays entier.

## Questions à approfondir

- Quel acte exact est suspendu et quelles demandes sont exemptées ?
- Le texte est-il voté, promulgué, applicable, prorogé ou rejeté ?
- Quelle autorité dispose de la compétence ?

## Comparaison des mécanismes déjà évalués

Les évaluations existantes sont reproduites sans créer de nouvelle qualification. Le stade et le périmètre restent déterminants.

| Critère | Périmètre | Stade | Nature | Détail | Référence |
|---|---|---|---|---|---|
| Procédure stratégique | FR | Publication | Procédure | Qualification par décret de certains projets d’intérêt national majeur. | `fr-pinm-2026` · [Texte officiel · Légifrance](<https://www.legifrance.gouv.fr/eli/loi/2026/5/26/2026-403/jo/article_35>) (primaire) |
| Moratoire territorial | NL | Application | Obligation | Restriction nationale sur les hyperscales de plus de 10 ha et d’au moins 70 MW, avec zones désignées. | `nl-hyperscale-bkl-2024` · [Décret et exposé des motifs · Staatsblad](<https://zoek.officielebekendmakingen.nl/stb-2023-492.html>) (primaire) |
| Procédure stratégique | IT | Publication | Procédure | Procédure unique spécifique aux centres de données concernés par l’article 8 du décret-loi 21/2026. | `it-single-permit-2026` · [Loi de conversion 49/2026 · Gazzetta Ufficiale](<https://www.gazzettaufficiale.it/eli/id/2026/04/18/26G00066/SG>) (primaire) |

## Cas documentés

Sélection de lecture, complétée automatiquement par les évaluations existantes. Les résumés ci-dessous sont ceux du référentiel, sans nouvelle interprétation juridique.

### Restriction d’implantation des très grands hyperscales

- Identifiant : `nl-hyperscale-bkl-2024` · 2023-12-20 · NL · Application
- Fiche cartographique : [NL](https://zoruohorse.github.io/atlas_data_centers/#NL)
- Date d'effet renseignée : 2024-01-01

Le Besluit kwaliteit leefomgeving limite les nouveaux hyperscales dont la surface bâtie excède 10 hectares et dont le raccordement électrique atteint au moins 70 MW. Les deux critères sont cumulatifs. Les zones désignées comprennent Eemshaven et Middenmeer.

**Opérateurs :** Vérifier le zonage dès le choix du site et calculer les seuils à l’échelle de l’installation fonctionnelle.

Sources : [Décret et exposé des motifs · Staatsblad](<https://zoek.officielebekendmakingen.nl/stb-2023-492.html>) (primaire) · [Réponse parlementaire · Gouvernement néerlandais](<https://zoek.officielebekendmakingen.nl/kst-29023-AT.html>) (primaire) · [NOS / Nieuwsuur — demandes de raccordement néerlandaises](<https://nos.nl/nieuwsuur/artikel/2635097-een-derde-aangevraagde-stroom-komt-van-datacenters-genoeg-voor-alle-huishoudens>) (analyse). Autres références : voir `nl-hyperscale-bkl-2024` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### New York — moratoire sur les nouveaux grands data centers

- Identifiant : `us-ny-eo62-moratorium-2026` · 2026-07-14 · US — État de New York · Mesure temporaire
- Fiche cartographique : [US](https://zoruohorse.github.io/atlas_data_centers/?view=world#US)
- Date d'effet renseignée : 2026-07-14
- Échéance : Achèvement de l’évaluation environnementale et publication des standards ; vérifier la date de levée.

L’Executive Order 62 suspend les demandes de permis discrétionnaires relevant du DEC qui n’étaient pas déjà jugées complètes, pour les grands projets visés (50 MW ou plus selon l’annonce). Le gel accompagne une évaluation environnementale générique prévue sur un horizon maximal d’un an. Les dossiers déjà complets ne sont pas visés de la même façon. Ce n’est pas une interdiction fédérale ni un arrêt de tous les chantiers. Le projet législatif distinct à 20 MW ne doit pas être confondu avec le décret.

Sources : [New York — communiqué du 14 juillet](<https://www.governor.ny.gov/news/first-statewide-moratorium-new-hyperscale-data-centers-launched-governor-kathy-hochul>) (primaire) · [Rochester Beacon — réactions locales](<https://rochesterbeacon.com/2026/07/22/data-center-opponents-see-executive-order-as-partial-win/>) (analyse) · [DCmag — moratoire NY, seuil erroné dans le titre de synthèse](<https://dcmag.fr/letat-de-new-york-a-adopte-un-moratoire-dun-an-sur-les-nouveaux-projets-de-data-centers-de-grande-taille/>) (analyse). Autres références : voir `us-ny-eo62-moratorium-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Maine — projet LD 307 rejeté après veto

- Identifiant : `us-me-ld307-2026` · 2026-04-24 · US — Maine · Texte rejeté
- Fiche cartographique : [US](https://zoruohorse.github.io/atlas_data_centers/?view=world#US)

Le texte voté au printemps prévoyait une pause des permis pour les installations de 20 MW ou plus jusqu’au 1er novembre 2027. La gouverneure oppose son veto le 24 avril, notamment faute d’exception pour un projet engagé à Jay. La Chambre maintient le veto le 29 avril (72 voix contre 65 pour passer outre, majorité qualifiée non atteinte). LD 307 n’est pas devenu loi. Les moratoires municipaux sont distincts. Les articles d’avril antérieurs au veto documentent le vote parlementaire, pas l’entrée en vigueur.

Sources : [Maine — veto du 24 avril](<https://www3.maine.gov/governor/mills/index.php/official_documents/veto_messages/2026-04-ld-307-act-establish-maine-data-center-coordination>) (primaire) · [Maine Legislature — statut final](<https://www.mainelegislature.org/LawMakerWeb/summary.asp?ID=280096138>) (primaire) · [CNET — vote initial Maine](<https://www.cnet.com/tech/services-and-software/maine-could-become-first-state-to-pass-year-long-ban-on-new-large-data-centers/>) (analyse). Autres références : voir `us-me-ld307-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Michigan — propositions de moratoire HB 5594 et HB 5595

- Identifiant : `us-mi-hb5594-5595-2026` · 2026-02-26 · US — Michigan · Annonce officielle
- Fiche cartographique : [US](https://zoruohorse.github.io/atlas_data_centers/?view=world#US)

Après une annonce de Jennifer Wortz fin janvier, les projets HB 5594 et HB 5595 visent respectivement certaines autorisations et l’exploitation de nouveaux centres, et les approbations du régulateur des services publics. Le renvoi en commission du 26 février est documenté ; aucune promulgation n’est confirmée. L’instantané NCSL est conservé séparément.

**Opérateurs :** Risque de suspension des autorisations si les projets aboutissent.

**Réseau :** Une proposition vise les approbations du régulateur, non un gel actuellement établi.

Sources : [Michigan Legislature · HB 5594](<https://legislature.mi.gov/Bills/Bill?ObjectName=2026-HB-5594>) (primaire) · [Michigan Legislature · renvoi en commission](<https://legislature.mi.gov/Committees/CBR?committeeID=1973>) (primaire) · [DCD · annonce de Jennifer Wortz](<https://www.datacenterdynamics.com/en/news/michigan-state-representative-says-she-is-authoring-bill-to-impose-data-center-moratorium/>) (analyse). Autres références : voir `us-mi-hb5594-5595-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Seattle — moratoire municipal sur les data centers de plus de 20 MVA

- Identifiant : `us-seattle-moratorium-2026` · 2026-06-09 · US — Seattle, Washington · Mesure temporaire
- Fiche cartographique : [US](https://zoruohorse.github.io/atlas_data_centers/?view=world#US)
- Date d'effet renseignée : 2026-06-09
- Échéance : Fin ou prolongation du moratoire à surveiller.

Le conseil adopte CB 121214 le 9 juin ; ordonnance 127447. Le gel d’un an vise notamment les nouvelles implantations et extensions relevant de la définition locale, avec capacité supérieure à 20 MVA et alimentation sans interruption. Une prolongation de six mois est possible. MVA et MW ne sont pas interchangeables. La politique tarifaire ultérieure de Seattle City Light est distincte.

Sources : [Seattle — vote du 9 juin](<https://council.seattle.gov/2026/06/09/city-council-passes-emergency-data-center-moratorium-and-policy-framework/>) (primaire) · [Seattle City Light — moratoire et politique grandes charges](<https://powerlines.seattle.gov/2026/06/12/getting-ahead-of-data-center-power-demands/>) (primaire) · [DCmag — Seattle, débat initial](<https://dcmag.fr/seattle-veut-un-moratoire-sur-les-datacenters-le-choc-entre-ia-electricite-et-facture-locale/>) (analyse). Autres références : voir `us-seattle-moratorium-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Monterey Park — interdiction municipale des data centers

- Identifiant : `us-monterey-park-ban-2026` · 2026-06-02 · US — Monterey Park, Californie · Application
- Fiche cartographique : [US](https://zoruohorse.github.io/atlas_data_centers/?view=world#US)

Le dossier municipal recense une ordonnance d’urgence du 20 avril et le référendum du 2 juin sur la mesure NDC. La page municipale relative au scrutin de novembre confirme que l’interdiction a été adoptée par les électeurs. Le périmètre est la commune de Monterey Park, non l’ensemble de la Californie.

Sources : [Monterey Park — dossier municipal](<https://montereypark.ca.gov/1710/Data-Center-Information>) (primaire) · [Monterey Park — confirmation de l’interdiction votée](<https://www.montereypark.ca.gov/1757/HOM-Ballot-Measure>) (primaire) · [Engadget — Monterey Park](<https://www.engadget.com/ai/monterey-park-california-has-banned-any-data-centers-within-its-city-limits-180426656.html>) (analyse). Autres références : voir `us-monterey-park-ban-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Oregon — pause des demandes sur les propriétés de l’État

- Identifiant : `us-or-state-land-pause-2026` · 2026-09-08 · US — Oregon · Mesure temporaire
- Fiche cartographique : [US](https://zoruohorse.github.io/atlas_data_centers/?view=world#US)
- Date d'effet renseignée : 2026-09-08
- Fin renseignée : 2027-07-01

Les agences doivent suspendre les demandes non approuvées portant sur les servitudes, baux, droits de passage, permis fonciers ou cessions de propriétés publiques pour des projets de data centers, jusqu’au 1er juillet 2027 sauf décision contraire. Cette mesure ne couvre pas à elle seule tous les terrains privés.

Sources : [Oregon — suspension demandes foncières publiques](<https://apps.oregon.gov/oregon-newsroom/OR/GOV/Posts/Post/governor-kotek-pauses-work-on-requests-for-state-land-to-support-new-data-centers>) (primaire). Autres références : voir `us-or-state-land-pause-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Oregon — pause des permis air et eau

- Identifiant : `us-or-environment-permit-pause-2026` · 2026-10-09 · US — Oregon · Mesure temporaire
- Fiche cartographique : [US](https://zoruohorse.github.io/atlas_data_centers/?view=world#US)
- Fin renseignée : 2027-07-01

Une lettre de la gouverneure du 9 octobre, rapportée le 13, demande à l’autorité environnementale de suspendre le traitement et la délivrance des permis air et eau pour les nouveaux centres et extensions jusqu’au 1er juillet 2027. Le texte original de la lettre n’a pas été retrouvé dans les résultats accessibles ; la portée est attribuée à la presse. Ce n’est pas une interdiction générale d’exploitation.

Sources : [Oregon — suspension demandes foncières publiques](<https://apps.oregon.gov/oregon-newsroom/OR/GOV/Posts/Post/governor-kotek-pauses-work-on-requests-for-state-land-to-support-new-data-centers>) (primaire) · [Oregon Capital Chronicle — permis environnementaux](<https://oregoncapitalchronicle.com/2026/10/13/oregon-governor-orders-pause-on-environmental-permits-to-build-or-expand-data-centers/>) (analyse). Autres références : voir `us-or-environment-permit-pause-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Décret 2026-146 — critères de saisine de la CNDP

- Identifiant : `fr-cndp-decree-2026` · 2026-03-02 · FR · Application
- Fiche cartographique : [FR](https://zoruohorse.github.io/atlas_data_centers/#FR)
- Date d'effet renseignée : 2026-03-04

Le décret publié le 3 mars modifie le tableau de l’article R.121-2 du code de l’environnement : pour les lignes de tension au moins égale à 400 kV, le critère de saisine vise désormais les longueurs aériennes supérieures à 10 km. L’article 1 s’applique aux projets n’ayant pas déjà fait l’objet d’une saisine au 4 mars. Cela peut concerner des raccordements souterrains de data centers, sans retirer globalement les centres de données du droit de la participation publique ni supprimer les évaluations environnementales.

**Opérateurs :** Vérifier le régime applicable à l’infrastructure et les autres obligations de consultation.

**Réseau :** Modification ciblée des critères de saisine, non exemption générale des projets de réseau.

Sources : [Légifrance — décret n°2026-146](<https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053607764>) (primaire) · [Assemblée nationale — réponse à la question 10223](<https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE10223>) (primaire) · [DCmag — modification des critères de saisine de la CNDP](<https://dcmag.fr/publication-du-decret-qui-retire-datacenters-et-infrastructures-electriques-strategiques-du-champ-de-la-cndp/>) (analyse). Autres références : voir `fr-cndp-decree-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Ohio — initiative citoyenne de restriction des centres de plus de 25 MW

- Identifiant : `us-oh-state-petition-2026` · 2026-03-16 · US — Ohio · Mobilisation
- Fiche cartographique : [US](https://zoruohorse.github.io/atlas_data_centers/?view=world#US)

La pétition déposée le 16 mars propose une modification de la Constitution de l’Ohio pour empêcher la construction de nouveaux centres dont la demande agrégée dépasse 25 MW. Le procureur général certifie le titre et le résumé le 26 mars ; ce n’est pas un vote d’adoption. Selon l’OEDA, l’initiative n’a pas obtenu sa qualification au scrutin de novembre 2026 et les promoteurs visent 2027. Les scrutins municipaux sont distincts.

Sources : [Ohio Attorney General · certification du titre et du résumé](<https://www.ohioattorneygeneral.gov/Media/News-Releases/March-2026/Title-and-Summary-Certified-for-Proposed-Prohibiti>) (primaire) · [Ohio Economic Development Association · état de la procédure](<https://ohioeda.com/datacenters/>) (analyse) · [The Register · pétition de mars](<https://www.theregister.com/2026/03/18/ohio_datacenter_petition/>) (analyse). Autres références : voir `us-oh-state-petition-2026` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### Rungis — consultation environnementale du projet ICADE

- Identifiant : `fr-icade-rungis-consultation-2025` · 2025-04-02 · FR — Rungis, Val-de-Marne · Projet ou infrastructure
- Fiche cartographique : [FR](https://zoruohorse.github.io/atlas_data_centers/#FR)

La préfecture confirme une consultation publique parallélisée du 2 avril au 3 juillet 2025 sur la demande d’autorisation environnementale d’ICADE. DCmag rapporte une puissance envisagée de 130 MW à terme en 2032 ; ce chiffre est un objectif annoncé, non une puissance ferme ni une mise en service constatée. Le dossier de consultation et ses conclusions ne valent pas autorisation définitive.

Sources : [Préfecture du Val-de-Marne — dossier de consultation ICADE](<https://www.val-de-marne.gouv.fr/index.php/Publications/Enquetes-publiques-et-concertations-prealables/Projet-de-centre-de-donnees-informatiques-datacenter-de-la-societe-ICADE-a-Rungis>) (primaire) · [DCmag — dossier et puissance envisagée](<https://dcmag.fr/le-projet-de-data-center-du-parc-icade-de-rungis-en-consultation-publique/>) (analyse) · [Next — consultations dans le Val-de-Marne](<https://next.ink/brief_article/des-consultations-publiques-pour-limplantation-de-datacenters-dans-le-val-de-marne/>) (analyse). Autres références : voir `fr-icade-rungis-consultation-2025` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### Bonneuil-sur-Marne — consultation environnementale SEGRO

- Identifiant : `fr-segro-bonneuil-consultation-2025` · 2025-03-10 · FR — Bonneuil-sur-Marne, Val-de-Marne · Projet ou infrastructure
- Fiche cartographique : [FR](https://zoruohorse.github.io/atlas_data_centers/#FR)

La consultation relative à la demande d’autorisation environnementale du centre de données SEGRO dans la zone des Petits Carreaux se déroule du 10 mars au 10 juin 2025. Sucy-en-Brie et d’autres communes voisines sont concernées par la participation. Le dossier préfectoral situe le projet à Bonneuil-sur-Marne ; aucune autorisation définitive ni capacité électrique ferme n’est déduite de la consultation.

Sources : [Préfecture du Val-de-Marne — consultation et rapport SEGRO](<https://www.val-de-marne.gouv.fr/index.php/Publications/Enquetes-publiques-et-concertations-prealables/Bonneuil-sur-Marne-rapport-du-commissaire-enqueteur-sur-la-creation-d-un-data-center>) (primaire) · [Actu.fr — consultation des habitants](<https://actu.fr/ile-de-france/bonneuil-sur-marne_94011/dans-cette-ville-du-val-de-marne-un-data-center-est-en-projet-les-habitants-invites-a-donner-leur-avis_62364632.html>) (analyse) · [Next — consultations dans le Val-de-Marne](<https://next.ink/brief_article/des-consultations-publiques-pour-limplantation-de-datacenters-dans-le-val-de-marne/>) (analyse). Autres références : voir `fr-segro-bonneuil-consultation-2025` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### Villeneuve-Saint-Georges — enquête publique sur deux centres et leur poste électrique

- Identifiant : `fr-villeneuve-saint-georges-enquete-2024` · 2024-06-10 · FR — Villeneuve-Saint-Georges, Val-de-Marne · Projet ou infrastructure
- Fiche cartographique : [FR](https://zoruohorse.github.io/atlas_data_centers/#FR)

Une enquête publique unique se tient du 10 juin au 10 juillet 2024 concernant les demandes de Pôle Villa Nova I SNC pour deux centres de données et un poste de transformation électrique. L’article collecté en avril 2025 reprend un jalon de 2024 ; il ne constitue pas une nouvelle décision d’avril 2025. Les conclusions de l’enquête ne remplacent pas les autorisations finales.

Sources : [Préfecture — enquête Pôle Villa Nova I](<https://www.val-de-marne.gouv.fr/Publications/Enquetes-publiques-et-concertations-prealables/Villeneuve-Saint-Georges-enquete-publique-sur-le-projet-de-creation-de-deux-data-centers>) (primaire) · [Préfecture — rapport du commissaire enquêteur](<https://www.val-de-marne.gouv.fr/Publications/Enquetes-publiques-et-concertations-prealables/Villeneuve-Saint-Georges-rapport-du-commissaire-enqueteur-sur-la-creation-de-deux-data-centers>) (primaire). Autres références : voir `fr-villeneuve-saint-georges-enquete-2024` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### Espagne — recours de SpainDC contre le décret 1032/2026

- Identifiant : `es-spaindc-rd1032-appeal-2026` · 2026-11-24 · ES · Contexte documenté
- Fiche cartographique : [ES](https://zoruohorse.github.io/atlas_data_centers/#ES)

SpainDC annonce le 25 novembre avoir déposé la veille un recours devant le Tribunal suprême et demandé la suspension provisoire du décret. Cette demande ne constitue pas une suspension prononcée. Maintenir le stade du décret existant tant qu’une décision juridictionnelle contraire n’est pas établie.

Sources : [SpainDC — annonce du dépôt du recours le 24 novembre](<https://spaindc.com/spaindc-recurre-ante-el-tribunal-supremo-el-real-decreto-y-solicita-su-suspension-cautelar/>) (primaire) · [SpainDC — annonce de recours le 20 novembre](<https://spaindc.com/spaindc-solicitara-la-suspension-cautelar-del-real-decreto-y-acusa-al-gobierno-de-expulsar-a-espana-de-la-carrera-digital/>) (primaire) · [El sector mantiene el rechazo al decreto de los centros de datos y pedirá la suspensión cautelar: "No lo vamos a aceptar"](<https://www.elespanol.com/invertia/disruptores/politica-digital/espana/20261120/sector-mantiene-rechazo-decreto-centros-datos-pedira-suspension-cautelar-no-vamos-aceptar/1003744466451_0.html>) (analyse). Autres références : voir `es-spaindc-rd1032-appeal-2026` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### Farciennes — demande de suspension des travaux par Greenpeace

- Identifiant : `be-farciennes-greenpeace-stop-request-2026` · 2026-11-23 · BE — Farciennes, Wallonie · Mobilisation
- Fiche cartographique : [BE](https://zoruohorse.github.io/atlas_data_centers/#BE)

Greenpeace indique avoir demandé à l’administration wallonne l’arrêt des travaux le 23 novembre après l’annulation du permis modificatif en août rapportée par l’association. Elle rapporte un recours de Google le 17 octobre et une audience prévue le 7 janvier 2027. Il s’agit de déclarations d’une partie au dossier ; l’état exact des autorisations et l’issue des recours restent à vérifier auprès de l’autorité. L’arrêt des travaux fin novembre est confirmé en séance parlementaire le 2 décembre ; voir be-farciennes-work-stop-2026.

Sources : [Greenpeace Belgique — demande d’arrêt des travaux](<https://www.greenpeace.org/belgium/fr/communique-de-presse/82978/google-poursuit-ses-travaux-sans-permis-a-farciennes-greenpeace-lance-une-procedure-durgence/>) (primaire) · [Parlement de Wallonie — réponse sur le recours de Google](<https://www.parlement-wallonie.be/pwpages?iddoc=152121&p=interp-questions-voir>) (primaire) · [Parlement de Wallonie — séance du 2 décembre, arrêt du chantier](<https://nautilus.parlement-wallon.be/Archives/2026_2027/CRA/cra7.pdf>) (primaire). Autres références : voir `be-farciennes-greenpeace-stop-request-2026` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### Brebières–Corbehem — enquête publique annoncée pour décembre

- Identifiant : `fr-brebieres-corbehem-enquiry-2026` · 2026-11-18 · FR — Brebières, Corbehem et Noyelles-sous-Bellonne · Projet ou infrastructure
- Fiche cartographique : [FR](https://zoruohorse.github.io/atlas_data_centers/#FR)

Le registre, encore en préparation lors de la collecte, annonce une enquête publique unique du 1er décembre 2026 au 15 janvier 2027 sur quatre bâtiments de data centers, le poste 225 kV Fond de Sailly et la liaison souterraine associée. Le projet réutilise une friche de 23 ha. L’ouverture reste à confirmer par l’arrêté et le registre définitif ; aucune autorisation n’est acquise. L’arrêté du 10 novembre 2026 prescrit l’enquête publique unique du 1er décembre 2026 au 15 janvier 2027. Les avis officiels des communes confirment le calendrier et les demandes de DUP relatives au poste et à la liaison 225 kV Fond de Sailly ; l’ouverture effective et les décisions finales restent à suivre. La presse du 30 novembre annonce l’ouverture le lendemain. Les 264 MW et 400 MW avec groupes cités ne sont pas repris comme puissances réservées ; le calendrier initial reste celui prescrit par l’arrêté.

Sources : [Registre de l’enquête publique Brebières–Corbehem](<https://www.dc-brebieres-corbehem.fr/>) (primaire) · [Ville de Vitry-en-Artois — avis d’enquête publique](<https://www.vitryenartois.fr/actualites/ville/689-enquete-publique.html>) (primaire) · [Commune de Gouy-sous-Bellonne — avis d’enquête publique](<https://www.gouysousbellonne.fr/actualite/438/1751-avis-d-enquete-publique.htm>) (primaire). Autres références : voir `fr-brebieres-corbehem-enquiry-2026` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### Ashburn — accord préliminaire Potomac Promise avec Amazon

- Identifiant : `us-va-ashburn-potomac-promise-2026` · 2026-10-20 · US — Ashburn, comté de Loudoun, Virginie · Projet ou infrastructure
- Fiche cartographique : [US](https://zoruohorse.github.io/atlas_data_centers/?view=world#US)

Le comté de Loudoun annonce des mesures approuvées à l’unanimité en vue de retirer les usages data centers de l’ancien campus universitaire acquis par AWS et d’accélérer un autre aménagement. L’accord annoncé est préliminaire et limité au site ; il ne vaut ni interdiction générale dans le comté ni moratoire de Virginie.

Sources : [Loudoun County — accord préliminaire avec Amazon](<https://www.loudoun.gov/m/NewsFlash/Home/Detail/10944>) (primaire) · [Des habitants font reculer Amazon qui abandonne quatre centres de données sur un terrain acheté 390 millions d'euros et laisse la place à des logements, un complexe sportif et un centre culturel](<https://www.lesnumeriques.com/intelligence-artificielle/des-habitants-font-reculer-amazon-qui-abandonne-quatre-centres-de-donnees-sur-un-terrain-achete-390-millions-d-euros-et-laisse-la-place-a-des-logements-un-complexe-sportif-et-un-centre-culturel-n267790.html>) (analyse). Autres références : voir `us-va-ashburn-potomac-promise-2026` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### Svenska kraftnät — pause temporaire des décisions pour les consommateurs de 50 MW ou plus

- Identifiant : `se-svk-large-load-pause-2026` · 2026-12-03 · SE · Mesure temporaire
- Fiche cartographique : [SE](https://zoruohorse.github.io/atlas_data_centers/#SE)
- Fin renseignée : 2027-06-30
- Échéance : Réévaluation à l’issue de la pause annoncée au 30 juin 2027 ; éventuelle prolongation à vérifier.

Le gestionnaire suédois annonce le 3 décembre une pause nationale jusqu’au 30 juin 2027 inclus concernant les nouveaux avis préalables, les décisions de raccordement et les modifications substantielles d’offres de raccordement pour les consommateurs individuels d’au moins 50 MW de soutirage, tous secteurs confondus. Les études et avant-projets continuent ; les contrats signés, les capacités déjà réservées et l’ordre de file ne sont en principe pas affectés. Une consommation associée à une nouvelle production locale adéquate peut recevoir une décision si les études du besoin combiné et les conditions de l’appariement sont établies. Svenska kraftnät estime à 2,75 GW les dossiers directement concernés et à 6,9 GW supplémentaires ceux potentiellement concernés, tous usages confondus. Ce n’est ni une interdiction d’implantation ni un arrêt général des raccordements des data centers. La presse évoque un risque de retard pour Google ; aucun refus individualisé ou nouvelle extension de la pause n’est établi.

**Opérateurs :** Les projets atteignant le seuil dont la décision était prévue pendant cette période peuvent subir des délais supplémentaires ; les projets avec capacité déjà réservée ne sont pas assimilés aux nouvelles demandes.

**Réseau :** Le GRT cherche à coordonner consommation, production, transport et flexibilité ; il poursuit les études de capacité.

Sources : [Svenska kraftnät — décision et FAQ du 3 décembre 2026](<https://www.svk.se/press-och-nyheter/nyheter/allmanna-nyheter/2026/besked-om-nya-stora-elanslutningar-pausas-for-att-varna-elforsorjningen/>) (primaire) · [Investing.com — pause suédoise](<https://fr.investing.com/news/world-news/la-suede-suspend-les-raccordements-des-grands-centres-de-donnees-jusquen-2027-3722260>) (analyse) · [Energynews — pause des décisions](<https://energynews.pro/en/svenska-kraftnat-temporarily-suspends-grid-connection-decisions-for-very-large-power-users>) (analyse). Autres références : voir `se-svk-large-load-pause-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Marseille Saint-André — refus du permis annoncé politiquement

- Identifiant : `fr-segro-marseille-permit-refusal-announced-2026` · 2026-11-24 · FR — Saint-André, Marseille · Contexte documenté
- Fiche cartographique : [FR](https://zoruohorse.github.io/atlas_data_centers/#FR)

Gomet’ rapporte que le maire des 15e et 16e arrondissements a annoncé le 24 novembre que le permis du projet SEGRO ne serait pas délivré. Le même article précise que la Ville indiquait officiellement que l’instruction était encore en cours. Un refus notifié n’est pas établi ; distinguer la position municipale, l’autorisation environnementale préfectorale rapportée et le permis de construire.

Sources : [Gomet’ — refus de permis annoncé par un élu](<https://gomet.net/data-center-segro-de-saint-andre-marseille-refuse-le-permis/>) (analyse). Autres références : voir `fr-segro-marseille-permit-refusal-announced-2026` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### Ballainvilliers — enquête publique unique sur PAR03

- Identifiant : `fr-ballainvilliers-par03-enquiry-2026` · 2026-11-16 · FR — Ballainvilliers, Essonne · Projet ou infrastructure
- Fiche cartographique : [FR](https://zoruohorse.github.io/atlas_data_centers/#FR)

L’enquête publique concernant Data Serres (Goodman France) et le raccordement de RTE est ouverte le 16 novembre. Le calendrier initial publié fixe la clôture au 18 décembre 2026. Des résultats de recherche donnent une prolongation possible au 9 janvier 2027, non corroborée par le registre officiel consultable dans les résultats ; la date définitive doit être vérifiée. L’enquête ne vaut pas autorisation. Dans sa lettre de novembre, le maire rappelle que le projet est privé et que la commune exerce un rôle consultatif auprès de l’État. Les préoccupations des riverains sont rapportées ; pas de décision finale ni de date de prolongation confirmée.

Sources : [Registre officiel — projet PAR03 Ballainvilliers](<https://www.registre-numerique.fr/pref91-dataserres-par03-ballainvilliers/>) (primaire) · [Commune de Villiers-sur-Orge — avis d’enquête publique](<https://www.villiers-sur-orge.fr/projet-de-data-center-enquete-publique/>) (primaire) · [Ballainvilliers — lettre du maire de novembre](<https://www.mairie-ballainvilliers.fr/wp-content/uploads/2026/11/Lettre_Maire_n1_3_pages.pdf>) (primaire). Autres références : voir `fr-ballainvilliers-par03-enquiry-2026` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### S. 5889 — proposition fédérale de moratoire sur les data centers IA

- Identifiant : `us-hawley-ai-moratorium-bill-2026` · 2026-12-09 · US · Annonce officielle
- Fiche cartographique : [US](https://zoruohorse.github.io/atlas_data_centers/?view=world#US)

Le sénateur fédéral Josh Hawley présente le 9 décembre une proposition de pause d’un an sur la construction ou l’extension des data centers IA à compter d’une éventuelle promulgation. Des exceptions cumulatives sont envisagées : garanties tarifaires pour les ménages et vérification par un auditeur tiers, information et participation locales, transparence des incitations, absence d’accord de confidentialité faisant obstacle à l’examen du projet et indemnisation à 150 % de la valeur de marché en cas d’expropriation concernée. Il ne s’agit pas d’une loi du Missouri ni d’un moratoire applicable ; le texte reste proposé.

**Opérateurs :** En cas d'adoption, les travaux pourraient être différés sauf respect des conditions d'exception.

**Réseau :** Projet de protection tarifaire et de couverture des coûts, y compris si le projet est abandonné.

Sources : [Sénateur Josh Hawley — présentation du projet de loi du 9 décembre](<https://www.hawley.senate.gov/hawley-introduces-ai-data-center-moratorium-bill-to-protect-american-families/>) (primaire) · [Texte proposé — Moratorium on AI Data Centers Act](<https://www.hawley.senate.gov/wp-content/uploads/2026/12/OFFICIAL-Moratorium-on-AI-Data-Centers-Act.pdf>) (primaire) · [Engadget — proposition de moratoire fédéral](<https://www.engadget.com/2341643/missouri-senator-proposes-a-one-year-moratorium-on-ai-data-center-construction/>) (analyse). Autres références : voir `us-hawley-ai-moratorium-bill-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Farciennes / Aiseau-Presles — arrêt du chantier confirmé au Parlement wallon

- Identifiant : `be-farciennes-work-stop-2026` · 2026-12-02 · BE — Farciennes, Aiseau-Presles et Sambreville · Projet ou infrastructure
- Fiche cartographique : [BE](https://zoruohorse.github.io/atlas_data_centers/#BE)

La séance du 2 décembre confirme qu’une suspension des travaux a été imposée fin novembre, après le refus du permis modificatif. Le ministre invoque notamment le prélèvement et la qualité des rejets d’eau. La réponse parlementaire confirme que Google a saisi le Conseil d’État le 17 octobre contre le refus de modification. La date du 2 décembre est celle de la confirmation parlementaire, non la date exacte de l’arrêt ; l’issue du contentieux et le périmètre des travaux autorisés par le permis initial restent à suivre.

Sources : [Parlement de Wallonie — réponse sur le recours de Google](<https://www.parlement-wallonie.be/pwpages?iddoc=152121&p=interp-questions-voir>) (primaire) · [Parlement de Wallonie — séance du 2 décembre, arrêt du chantier](<https://nautilus.parlement-wallon.be/Archives/2026_2027/CRA/cra7.pdf>) (primaire) · [Ouest-France — suspension des travaux à Farciennes](<https://www.ouest-france.fr/europe/belgique/en-belgique-lopposition-a-la-construction-de-data-centers-finit-par-payer-7a3712f6-f2f0-11f1-8c5a-7c76c7fc2509>) (analyse). Autres références : voir `be-farciennes-work-stop-2026` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### Écaussinnes — refus du permis remanié de Google

- Identifiant : `be-ecaussinnes-google-permit-refusal-2026` · 2026-12-09 · BE — Zoning de Feluy, Écaussinnes / Seneffe · Projet ou infrastructure
- Fiche cartographique : [BE](https://zoruohorse.github.io/atlas_data_centers/#BE)

Le porte-parole du SPW confirme le refus communiqué aux communes le 8 décembre et à Google le 9 décembre. Le permis de 2024 concernait trois centres totalisant 60 MW ; la modification porte sur un bâtiment de 162 MW et un refroidissement à l’air. L’administration considère la modification substantielle et demande un projet global. Selon la RTBF, aucun partenariat préalable prévu par le cadre wallon pour les projets d’au moins 25 MW n’a été conclu. Ce refus concerne la modification et ne démontre pas l’annulation du permis initial ni un moratoire régional ; l’arrêté original n’a pas été retrouvé.

Sources : [L’Écho — refus du projet remanié](<https://www.lecho.be/entreprises/tech-science/la-region-wallonne-refuse-le-projet-de-data-center-a-ecaussinnes/10708791.html>) (analyse) · [RTBF — refus du permis remanié à Écaussinnes](<https://www.rtbf.be/article/ecaussinnes-le-projet-de-data-center-de-google-refuse-par-la-region-wallonne-11827419>) (analyse) · [Télésambre — déclaration du porte-parole du SPW](<https://www.telesambre.be/index.php/info/societe/la-wallonie-demande-google-de-presenter-un-projet-global-pour-ses-centres-de-donnees/84577>) (analyse). Autres références : voir `be-ecaussinnes-google-permit-refusal-2026` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### Grande-Bretagne — arrêt des offres Gate 2 Phase 2

- Identifiant : `gb-gate2-phase2-reset-2026` · 2026-12-18 · GB · Mesure temporaire
- Fiche cartographique : [GB](https://zoruohorse.github.io/atlas_data_centers/#GB)
- Date d'effet renseignée : 2026-12-18
- Échéance : Calendrier de réforme annoncé pour début 2027, sans jour confirmé.

Le DESNZ demande l’arrêt immédiat de la préparation et de l’émission des offres Phase 2 (projets de consommation, production et stockage ayant franchi Gate 2, généralement après 2030). NESO confirme qu’aucune offre Phase 2 ne sera émise pendant la réforme. Les offres Phase 1 restent inchangées, y compris celles dont la date de raccordement dépasse 2030. Le périmètre est la Grande-Bretagne, non l’Irlande du Nord. Le gouvernement souhaite revoir le tri selon les besoins du système et les priorités stratégiques ; il envisage d’utiliser les pouvoirs du Planning and Infrastructure Act 2025 après consultation. Aucun calendrier de reprise ni nouvelle fenêtre de candidature confirmé. Ce n’est ni un moratoire de construction ni une interdiction ciblant exclusivement les data centers.

**Opérateurs :** Incertitude pour les projets Phase 2 ; distinguer les offres Phase 1 intactes.

**Réseau :** Réexamen du pipeline de long terme et coordination avec Ofgem sur les questions de licences.

Sources : [Document · gov.uk · Open letter on Connections Reform Gate 2 Phase 2 reset](<https://www.gov.uk/government/publications/open-letter-on-connections-reform-gate-2-phase-2-reset/open-letter-on-connections-reform-gate-2-phase-2-reset>) (primaire) · [Document · neso.energy · Connections reform timeline](<https://www.neso.energy/industry-information/connections-reform/connections-reform-timeline>) (primaire). Autres références : voir `gb-gate2-phase2-reset-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Plaine Commune — vote d’un moratoire sur les nouvelles implantations

- Identifiant : `fr-plaine-commune-moratorium-2026` · 2026-12-15 · FR — EPT Plaine Commune, Seine-Saint-Denis · Adoption
- Fiche cartographique : [FR](https://zoruohorse.github.io/atlas_data_centers/#FR)

Le conseil de territoire vote à l’unanimité le 15 décembre la délibération CT-26/4962, publiée au registre le 16. L’EPT déclare vouloir suspendre les nouvelles implantations puis encadrer les projets par les outils d’urbanisme ; il indique 17 centres sur 44 ha de foncier, dont 12 ha d’emprise bâtie. Motifs avancés : foncier, énergie, eau, chaleur urbaine, retombées locales et souveraineté. Le vote est établi, mais le dispositif juridique permettant de refuser des autorisations, les exceptions, la durée et les effets sur les dossiers engagés ne sont pas établis par le registre et le communiqué accessibles. Ne pas l’interpréter comme un refus automatique de tout permis ni une suspension électrique.

**Opérateurs :** Vérifier la délibération intégrale et les éventuelles modifications du PLUi avant de conclure sur un dossier individuel.

**Réseau :** Aucun arrêt général de raccordements électriques établi.

Sources : [Document · plainecommune.fr · C'est voté : Plaine Commune dit stop aux data centers](<https://plainecommune.fr/vie-du-territoire/actualites/detail/actualites/data-centers-plaine-commune-dit-stop?cat=233&cat2=&cat3=&cHash=63a4988725583eb7ff5eb9a1f0433576>) (primaire) · [Plaine Commune · registre du conseil du 15 décembre, CT-26/4962](<https://webdelib.plainecommune.fr/webdelibplus/jsp/seance_agenda.jsp?assembly=Conseil+de+Territoire&date=15-12-2026&role=usager&type=apres>) (primaire) · [Presse / analyse · laclepublique.fr · Avec 17 centres de données sur son territoire, Plaine Commune vote une pause](<https://laclepublique.fr/seine-saint-denis/articles/2026/2026-12-16-plaine-commune-moratoire-data-centers/>) (analyse). Autres références : voir `fr-plaine-commune-moratorium-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Lombardie — loi régionale 34/2026 modifiant le cadre des data centers

- Identifiant : `it-lombardy-law34-amendment-2026` · 2026-12-16 · IT — Lombardie · Application
- Fiche cartographique : [IT](https://zoruohorse.github.io/atlas_data_centers/#IT)
- Date d'effet renseignée : 2026-12-17

La loi régionale n°34 du 14 décembre, art. 9, modifie la loi 11/2026 ; publication au BURL n°51 du 16 décembre et entrée en vigueur le 17 selon les analyses concordantes. Parmi les évolutions rapportées : au moins 60 % des besoins annuels en électricité des sites nouveaux et extensions couverts par des renouvelables (autoconsommation, accords d’achat ou garanties d’origine, contrôle annuel), restriction des systèmes consommant de l’eau avec exceptions dont circuits fermés avec appoint, solution de connexion à des postes existants autorisés ou en projet, majorations du coût de construction de 300 % sur certains terrains agricoles et de 500 % en zones régionales protégées. Les exemptions transitoires dépendent notamment des décisions environnementales déjà obtenues au 17 décembre ; vérifier chaque disposition. Le registre régional confirme la loi ; le lien vers le texte officiel intégral est inaccessible à l’ouverture. Les détails proviennent d’analyses concordantes qui citent l’article 9 ; pas de prohibition générale des terres agricoles ni exigence d’additionnalité déduite.

**Opérateurs :** Vérifier la situation environnementale du projet, le foncier, le refroidissement, la preuve de couverture renouvelable et les conditions du raccordement.

**Réseau :** Solution de connexion à un poste existant, autorisé ou en projet selon les analyses ; vérifier exceptions et pièces avant application.

Sources : [Conseil régional de Lombardie · loi régionale 34 du 14 décembre 2026, art. 9 (référence)](<https://normelombardia.consiglio.regione.lombardia.it/normelombardia/accessibile/main.aspx?iddoc=lr002026121400034&view=showdoc>) (primaire) · [Conseil régional de Lombardie · registre des lois régionales](<https://www.consiglio.regione.lombardia.it/wps/portal/crl/home/leggi-e-banche>) (primaire) · [ANCE Lombardia · analyse du 17 décembre](<https://lombardia.ance.it/2026/12/17/seconda-legge-regionale-di-revisione-normativa-ordinamentale-2026/>) (analyse). Autres références : voir `it-lombardy-law34-amendment-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Rantigny — arrêté d’autorisation environnementale

- Identifiant : `fr-rantigny-environmental-authorisation-2026` · 2026-12-14 · FR — Rantigny, Oise · Projet ou infrastructure
- Fiche cartographique : [FR](https://zoruohorse.github.io/atlas_data_centers/#FR)

Le préfet de l’Oise signe le 14 décembre l’arrêté autorisant sous prescriptions la société Rantigny Data Center à exploiter le futur centre. Publication au recueil du 16 décembre. Il fait suite à l’enquête publique et à l’avis CODERST du 19 novembre. La presse rapporte 300 MW de raccordement envisagés ; ne pas confondre avec la puissance IT. L’intercommunalité envisage des travaux au S2 2027 sous réserve des autorisations d’urbanisme et du raccordement. Aucun client final, chantier engagé ou effet suspensif d’un recours n’est établi.

Sources : [Préfecture de l’Oise · recueil spécial du 16 décembre, arrêté du 14 décembre](<https://www.oise.gouv.fr/system/files/2026-12/20261216_RAA_sp%C3%A9cial.pdf>) (primaire) · [Presse / analyse · picardieweb.com · Rantigny : le data center autorisé, des travaux envisagés au second semestre 2027](<https://www.picardieweb.com/rantigny-data-center-autorisation-calendrier-travaux/>) (analyse) · [Presse / analyse · clubic.com · Le préfet de l'Oise autorise le data center de 300 MW de Rantigny](<https://www.clubic.com/actualite-644818-prefet-oise-autorise-data-center-rantigny-300-mw.html>) (analyse). Autres références : voir `fr-rantigny-environmental-authorisation-2026` dans [events.json](../../data/events.json) et [sources.json](../../data/sources.json).

### Qualification de projet d’intérêt national majeur

- Identifiant : `fr-pinm-2026` · 2026-05-26 · FR · Publication
- Fiche cartographique : [FR](https://zoruohorse.github.io/atlas_data_centers/#FR)

L’article 35 ouvre à certains centres de données la possibilité d’être qualifiés par décret de projets d’intérêt national majeur selon leur envergure et leur contribution à la transition ou à la souveraineté. Cela donne accès à des procédures d’urbanisme adaptées. Le communiqué de France Datacenter du 15 avril salue le vote parlementaire ; cette date n’est pas celle de promulgation de la loi.

Sources : [Texte officiel · Légifrance](<https://www.legifrance.gouv.fr/eli/loi/2026/5/26/2026-403/jo/article_35>) (primaire) · [Code de l’urbanisme consolidé · Légifrance](<https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054702361/2026-08-19>) (primaire) · [Sénat — réponse ministérielle du 19 novembre](<https://www.senat.fr/questions/base/2026/qSEQ261010331.html>) (primaire). Autres références : voir `fr-pinm-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

### Procédure unique d’autorisation des centres de données

- Identifiant : `it-single-permit-2026` · 2026-04-10 · IT · Publication
- Fiche cartographique : [IT](https://zoruohorse.github.io/atlas_data_centers/#IT)

Le décret-loi 21/2026, converti par la loi 49/2026, instaure une procédure unique pour la réalisation, l’extension et l’exploitation des projets concernés. Le ministère a publié ses premières consignes opérationnelles en juillet.

**Opérateurs :** Constituer un dossier unique et documenter dès le départ les pièces nécessaires aux évaluations environnementales.

Sources : [Loi de conversion 49/2026 · Gazzetta Ufficiale](<https://www.gazzettaufficiale.it/eli/id/2026/04/18/26G00066/SG>) (primaire) · [Décret-loi 21/2026 · Gazzetta Ufficiale](<https://www.gazzettaufficiale.it/eli/id/2026/02/20/26G00041/sg>) (primaire) · [Consignes officielles · MASE](<https://va.mite.gov.it/en-GB/Comunicazione/DettaglioDirezione/6300>) (primaire). Autres références : voir `it-single-permit-2026` dans [regulations.json](../../data/regulations.json) et [sources.json](../../data/sources.json).

## Explorer l'ensemble des documents associés

- [Implantation](../themes/planning.md)
- [Territoires](../themes/territory.md)
