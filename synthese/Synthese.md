# Apprentissage multitâche pour la perception en conduite autonome : étude de cas HybridNets

**Arhan UNAY** — arhanyo@gmail.com  
**Adam TAWFIK** — adamtawfik2@gmail.com  
Veille technologique INFO5 · séance du 30 novembre 2026

## Résumé

La perception routière doit localiser les objets, segmenter la zone praticable et identifier les lignes de voie avec des ressources de calcul limitées. Cette synthèse examine le partage de représentations entre ces tâches à travers HybridNets. Nous décrivons l’extraction de caractéristiques, la fusion multi-échelle et les sorties spécialisées. Nous discutons les résultats publiés sur BDD100K et les comparons à ceux rapportés pour YOLOP, sans les assimiler à une reproduction expérimentale. Le parcours principal compare des inférences locales sur une image originale, assombrie ou floutée ; deux autres scènes restent disponibles pour l’exploration. L’analyse souligne les conflits entre tâches, le changement de domaine et l’importance d’une évaluation distincte de chaque sortie.

**Mots-clés :** apprentissage multitâche, perception routière, HybridNets, segmentation, BDD100K, systèmes embarqués.

## Abstract

Road perception must detect objects, segment drivable areas and identify lane markings under limited computational resources. This review examines representation sharing across these tasks through HybridNets. We describe feature extraction, multiscale fusion and specialized prediction heads. We discuss published BDD100K results alongside reported YOLOP results, without treating them as an independent experimental reproduction. The main demonstration compares local inference on an original image and darkened or blurred variants, with two additional scenes available for exploration. Our analysis highlights competing task objectives, domain shift and the need to evaluate each output separately. Shared computation offers an engineering trade-off whose value depends on task requirements, deployment hardware and the operational domain.

**Keywords:** multi-task learning, road perception, HybridNets, segmentation, BDD100K, embedded systems.

## 1. Problème et périmètre

Une caméra embarquée observe simultanément des véhicules, des surfaces routières et des marquages. Un système de perception doit transformer cette observation en informations utilisables malgré un budget de calcul contraint. Trois réseaux indépendants peuvent traiter les tâches séparément, mais risquent de répéter une partie de l’extraction des caractéristiques. Un réseau multitâche partage au contraire des paramètres avant de produire des sorties spécialisées. La question de cette veille est la suivante : dans quelles conditions ce partage représente-t-il un meilleur compromis que des modèles séparés ?

HybridNets, présenté en 2022 par Dat Vu, Bao Ngo et Hung Phan, constitue un exemple public documenté de cette approche [1, 2]. Il traite la détection d’objets routiers, la segmentation de la zone praticable et la détection des lignes de voie. Son périmètre reste la perception. La planification d’une trajectoire et la commande du véhicule nécessitent d’autres fonctions. Le qualificatif « end-to-end » désigne ici l’apprentissage du réseau de perception, et ne prouve pas l’existence d’une politique complète reliant les pixels aux actions de conduite.

## 2. Principes de l’apprentissage multitâche

Dans un partage dur des paramètres, plusieurs tâches utilisent un extracteur commun. Les caractéristiques intermédiaires peuvent représenter des contours, des textures ou des structures utiles à plusieurs objectifs. Des branches spécialisées traduisent ensuite cette représentation en boîtes ou en masques. La détection indique la localisation d’un objet et sa classe. La segmentation attribue une catégorie aux pixels, ce qui permet de représenter une surface ou des lignes.

Le partage peut économiser des opérations et de la mémoire. Il peut aussi apporter une régularisation lorsque les tâches exploitent des indices complémentaires. Ces avantages constituent toutefois des possibilités à vérifier. Des objectifs incompatibles peuvent produire un transfert négatif : une tâche se dégrade parce que les paramètres communs favorisent une autre tâche. Le choix du périmètre partagé influence donc autant l’apprentissage que le déploiement. Le modèle unique couple également les évolutions : modifier la branche de détection peut exiger une nouvelle validation des segmentations.

## 3. Architecture et apprentissage de HybridNets

HybridNets associe un extracteur de la famille EfficientNet à une fusion multi-échelle de type BiFPN pondéré [1, 2]. Plusieurs résolutions permettent de combiner contexte et détails spatiaux. Ce point est important pour la conduite : une voiture éloignée peut occuper peu de pixels, alors que la chaussée s’étend sur une grande partie de l’image. Le BiFPN échange des informations entre niveaux dans les deux directions et apprend la contribution des caractéristiques fusionnées. Des têtes spécialisées produisent ensuite les prédictions.

La détection repose sur des ancres et sur des sorties de classification et de régression de boîtes. Les auteurs proposent une adaptation automatique des ancres, des choix de têtes et une stratégie d’apprentissage pour équilibrer le système. Les branches de segmentation reconstruisent une prédiction dense. La configuration et le checkpoint déterminent précisément les catégories disponibles : le nom d’une tâche ne garantit pas la prise en charge de toutes les classes imaginables.

L’article écrit la perte multitâche sous la forme L = α·L<sub>dét</sub> + β·L<sub>seg</sub> : les coefficients équilibrent détection et segmentation. La route et les lignes appartiennent à une même tête de segmentation à trois classes, fond compris. Le code détaille plusieurs composantes à l’intérieur de ces deux termes. Le déséquilibre entre fond et lignes fines nécessite une attention particulière. Une diminution de la perte totale ne suffit pas à établir que chaque tâche progresse. Il faut suivre les métriques séparément et réaliser des ablations pour isoler les contributions de l’architecture ou de l’entraînement.

## 4. Données et métriques

BDD100K rassemble cent mille vidéos de conduite dans son ensemble global et propose plusieurs tâches annotées [4]. La diversité des lieux, des conditions lumineuses et de la météo constitue un intérêt pour l’étude de la généralisation. Les annotations et sous-ensembles diffèrent cependant selon les tâches. Il serait incorrect d’en déduire que chaque expérience utilise toutes les vidéos avec toutes les annotations.

La détection et la segmentation exigent des métriques distinctes. L’intersection sur union, ou IoU, compare le recouvrement d’une prédiction et d’une référence. Pour les objets, une règle d’appariement et un seuil IoU interviennent dans le calcul de la précision moyenne. Une mAP à 0,5 n’équivaut pas à une moyenne sur plusieurs seuils. Pour les masques, la moyenne dépend des classes retenues. Une bonne proportion de pixels corrects peut dissimuler des erreurs sur les lignes, qui occupent une petite partie de l’image.

La séparation des données doit aussi respecter les séquences. Des images voisines d’une vidéo peuvent être presque identiques. Les placer des deux côtés de la séparation apprentissage-test favorise une estimation trompeuse. Une évaluation utile doit préciser les partitions et examiner des sous-groupes, par exemple la nuit ou les situations d’occultation, plutôt que s’appuyer uniquement sur un score agrégé.

## 5. Lecture critique des résultats publiés

Le tableau du dépôt HybridNets rapporte une mAP@0,5 de 77,3 % pour la détection, contre 76,5 % pour YOLOP [2]. Il indique 90,5 % de mIoU pour la zone praticable, contre 91,5 %. Enfin, la colonne IoU des lignes atteint 31,6 %, contre 26,2 %. Les écarts sont donc respectivement de +0,8, −1,0 et +5,4 points. Ces valeurs constituent des résultats publiés, pas des mesures effectuées par les auteurs de cette synthèse. La dénomination des métriques des lignes varie entre certaines présentations des sources : nous retenons explicitement ici la colonne IoU du dépôt.

Cette comparaison montre un compromis entre tâches. Elle ne justifie ni une moyenne des trois métriques ni l’affirmation que HybridNets domine systématiquement. Sans harmonisation des configurations, des partitions, des versions et de l’évaluation, les différences doivent rester contextualisées. Le tableau ne fournit pas ici une estimation de variabilité sur plusieurs entraînements. Une différence numérique ne prouve donc pas à elle seule une supériorité statistiquement robuste.

## 6. Alternatives, acteurs et déploiement

HybridNets est associé à FPT University [1, 2] ; YOLOP, porté par une équipe de HUST, constitue une alternative multitâche proche [3]. Le besoin visé est la perception embarquée, notamment pour l’assistance à la conduite. Un assemblage de spécialistes représente un second choix. Il peut dupliquer des calculs, mais permet de modifier, dimensionner et valider les composants plus indépendamment. Le choix dépend de la priorité donnée à chaque tâche et des contraintes de maintenance. La disponibilité du code et des poids réduit le coût d’expérimentation. Elle ne démontre pas une utilisation industrielle de série.

L’article rapporte 37 ms pour HybridNets contre 52 ms pour YOLOP sur V100, en FP16, avec un lot de 1 : il s’agit du réseau seul, hors prétraitement et NMS [1]. Pour un système embarqué, la latence globale inclut aussi la préparation de l’image et le post-traitement. Une mesure doit préciser le processeur ou accélérateur, la résolution, la précision numérique, le lot et les versions logicielles. Un échauffement, une synchronisation de l’accélérateur et plusieurs répétitions évitent certains biais. Il faut distinguer débit et latence et publier une dispersion. Réduire la résolution ou quantifier peut modifier la qualité des petites structures. HybridNets reste ici un cas d’étude de 2022. YOLOPv2 rapporte 83,4 % de mAP50 et 93,2 % de mIoU route [5] ; Sparse U-PDP rapporte 84,1 % d’AP50 pour la classe véhicule et 93,0 % de mIoU route avec CSP-Darknet [6]. RMT-PPAD, publié en 2025, rapporte 84,9 % de mAP50, 92,6 % de mIoU route et 56,8 % d’IoU lignes [7]. Ses auteurs corrigent une incohérence entre les étiquettes de lignes à l’entraînement et au test. Les protocoles publiés ne sont pas harmonisés : ces nombres ne forment pas un classement direct pour 2026.

## 7. Démonstration et portée des observations

Nous avons exécuté les poids publics sur CPU, en FP32, le 12 novembre 2026. Le parcours principal utilise l’image demo/image/1.jpg du dépôt, conservée localement sous demo/scenes/1.jpg. Trois conditions utilisent les mêmes seuils : image originale, intensités multipliées par 0,35 et flou gaussien de noyau 21 × 21, avec sigma 5. Le seuil de confiance vaut 0,25 et celui de suppression des boîtes 0,3. Le manifeste demo/Provenance.json conserve la configuration et l’empreinte SHA-256 du checkpoint ; demo/requirements.txt fixe les versions. Les couleurs restent fixes entre les exécutions. Le chargement ImageNet initial, inutile avant le checkpoint complet, a été désactivé.

L’inspection de la version floue fait apparaître des boîtes dans la région des arbres et modifie les scores des objets éloignés. Cette observation justifie une vérification avec annotations, sans suffire à calculer une précision. L’assombrissement conserve plusieurs détections visibles. Il serait donc incorrect d’annoncer une dégradation systématique sur ce seul exemple. Ces transformations artificielles ne reproduisent pas toutes les propriétés d’une caméra de nuit. La démo interactive permet de comparer les couches, de modifier le seuil et de lire les scores. Les pixels reclassés mesurent un désaccord entre prédictions, sans mesurer une erreur. Trois essais enregistrés offrent un secours hors ligne.

Sans vérité terrain, une inspection visuelle ne produit ni mAP ni mIoU. Une reproduction complète devrait conserver les versions, la configuration, le checkpoint, les entrées et les sorties brutes. Notre test de sensibilité compare une entrée originale à des versions dégradées, mais un assombrissement numérique ne remplace pas un véritable jeu de nuit. La démonstration vise une compréhension vérifiable des sorties et de leurs limites, sans tirer de conclusion quantitative à partir d’une sélection favorable d’images.

## 8. Limites et conclusion

Les occultations, les marquages effacés et le changement de domaine menacent la généralisation. Les erreurs des branches peuvent être corrélées par leur extracteur commun. Deux sorties cohérentes ne constituent donc pas automatiquement deux confirmations indépendantes. La perception doit en outre s’intégrer dans une architecture de gestion des défaillances avant toute conclusion de sûreté.

HybridNets illustre un partage de calcul pertinent à examiner, avec des gains publiés qui varient selon la tâche. Le choix exige un benchmark commun et une validation liée au domaine d’utilisation. Une suite raisonnable comparerait HybridNets, YOLOP et des spécialistes dans les mêmes conditions, puis étudierait les cas difficiles. La contribution de cette veille est une grille de décision et un protocole critique, plutôt qu’une affirmation générale de supériorité.

## Références commentées

[1] Dat Vu, Bao Ngo, Hung Phan. *HybridNets: End-to-End Perception Network*. Prépublication arXiv:2203.09035, 2022. DOI : 10.48550/arXiv.2203.09035. https://arxiv.org/abs/2203.09035. Source primaire pour l’architecture, les contributions et les limites du périmètre annoncé.

[2] datvuthanh/HybridNets. *Dépôt officiel de code, documentation, poids et figures*. https://github.com/datvuthanh/HybridNets. Consulté le 12 novembre 2026. Source des commandes de démonstration et des colonnes de résultats reprises. Le code utilise une licence MIT, les droits des données restent distincts.

[3] Dong Wu et al. *YOLOP: You Only Look Once for Panoptic Driving Perception*. Documentation et implémentation officielle : https://github.com/hustvl/YOLOP. Consulté le 12 novembre 2026. Alternative proche pour comparer les choix multitâches. Les comparaisons numériques de cette synthèse proviennent du tableau [2].

[4] Fisher Yu et al. *BDD100K: A Diverse Driving Dataset for Heterogeneous Multitask Learning*. CVPR, 2020, p. 2636–2645. https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html. Référence pour le périmètre du jeu et la diversité des tâches.

[5] Cheng Han et al. *YOLOPv2: Better, Faster, Stronger for Panoptic Driving Perception*. arXiv:2208.11434, 2022. https://arxiv.org/abs/2208.11434. Source primaire des chiffres YOLOPv2.

[6] Hai Wang et al. *Sparse U-PDP: A Unified Multi-Task Framework for Panoptic Driving Perception*. IEEE Transactions on Intelligent Transportation Systems, 2023. https://doi.org/10.1109/TITS.2023.3273286. Source primaire des chiffres Sparse U-PDP.

[7] Jiayuan Wang et al. *RMT-PPAD: Real-time Multi-task Learning for Panoptic Perception in Autonomous Driving*. arXiv:2508.06529, 2025. https://arxiv.org/abs/2508.06529. Source primaire des chiffres et de la discussion sur le protocole des lignes.
