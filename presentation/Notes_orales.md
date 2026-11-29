# Notes du présentateur

27 diapositives : 25 dans le parcours, sources comprises, puis 2 annexes. Cible : 20 minutes de parole et 5 minutes de démonstration. Questions en supplément. Les durées ci-dessous totalisent 25 minutes.

La page VT2026 annonce des créneaux de 30 à 40 minutes ; le support historique détaille 15 à 20 minutes de parole, 5 minutes de démonstration et 5 minutes de questions. Le parcours préparé conserve la cible demandée de 25 minutes, soit environ 30 minutes avec les questions. Les annexes servent uniquement à la discussion.

Avant la séance : lancer Lancer_demo.command, attendre « Modèle local connecté », ouvrir le Mode présentation et vérifier le parcours. Conserver le terminal ouvert. Le mode hors ligne et les diapositives 20–21 servent de secours.

## Diapositive 1

Arhan · durée cible 40 s

Bonjour à toutes et à tous. À partir d’une seule image, un système de perception doit localiser les véhicules, reconnaître la zone praticable et repérer les lignes de voie. Faut-il trois réseaux indépendants ou un modèle commun ? Nous allons étudier ce compromis à travers HybridNets. Nous expliquerons son architecture, comparerons les résultats publiés et examinerons trois essais que nous avons exécutés avec les poids publics. Cette étude porte sur la perception, pas sur un système complet de conduite. Le contexte automobile motive ce choix, mais nous utilisons uniquement des ressources publiques.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 2

Arhan · durée cible 55 s

Regardons cette scène avant de parler de réseaux. À droite, une voiture occupe une grande région. Plus loin, d’autres voitures ne représentent que quelques pixels. La ligne jaune traverse la chaussée. Le système doit traiter tous ces éléments dans la même image, mais les réponses attendues ont des formats différents. Les boîtes localisent les véhicules. Le masque de route décrit une surface. Les lignes apportent une structure de voie. Notre problème d’ingénierie est de produire ces informations sans répéter inutilement les calculs. Cette figure est une sortie que nous avons effectivement calculée à partir des poids publics. À ce stade, nous ne savons pas encore si toutes les prédictions sont correctes. Nous allons d’abord comprendre ce que chacune signifie.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 3

Arhan · durée cible 30 s

Nous suivrons quatre étapes. D’abord, le problème concret et la différence entre les sorties. Ensuite, la manière dont HybridNets partage ses représentations. Nous lirons les résultats publiés en tenant compte des métriques, puis nous regarderons nos essais. La démonstration repose sur une image et deux variantes contrôlées. Elle permet une inspection qualitative, pas une estimation de la précision sur une population de situations. Gardez cette question pendant l’exposé : qu’est-ce qui justifierait de préférer un modèle commun à trois spécialistes ?

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 4

Arhan · durée cible 50 s

La caméra fournit des pixels. La perception en extrait des objets et des surfaces. La planification propose ensuite une trajectoire en tenant compte d’autres informations et contraintes. Enfin, la commande agit sur le véhicule. HybridNets intervient dans la deuxième étape. Le terme end-to-end concerne ici son apprentissage de perception : il ne signifie pas que le modèle produit directement un angle de volant. Une zone colorée comme praticable ne constitue pas une autorisation de s’y engager. Des obstacles, des règles ou une incertitude peuvent encore empêcher le déplacement. Cette séparation définit la portée de notre démonstration.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 5

Arhan · durée cible 60 s

La détection fournit des boîtes et des scores pour les objets considérés par le modèle. La segmentation de route attribue une classe aux pixels. Les lignes de voie correspondent également à une prédiction dense. Les formats répondent donc à des questions différentes. Les lignes occupent très peu de pixels, contrairement à la route. Une bonne proportion globale de pixels corrects peut ainsi masquer une mauvaise détection des lignes. Les couleurs sont des conventions de visualisation. Elles ne mesurent pas une certitude. Ces exemples viennent du dépôt des auteurs et peuvent représenter des scènes différentes.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 6

Arhan · durée cible 50 s

Voici la même scène avant et après inférence. À droite, les couleurs indiquent les classes prédites : la route, les lignes et les boîtes de véhicules. Elles sont choisies par notre affichage ; elles ne représentent pas une incertitude. Les scores appartiennent au détecteur. Pour évaluer la justesse des boîtes ou des masques, il faudrait des annotations de référence. Nous n’en avons pas pour cet essai : la démo montrera donc des observations, pas une nouvelle mAP.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 7

Arhan · durée cible 60 s

Les premières couches d’un réseau apprennent des caractéristiques visuelles qui peuvent servir à plusieurs tâches. Avec des modèles séparés, cette extraction risque d’être répétée. Un modèle multitâche partage des paramètres, puis utilise des têtes spécialisées pour les boîtes ou les pixels. Le partage peut réduire le calcul et la mémoire, et parfois améliorer les représentations. Mais ce bénéfice doit être mesuré. Les spécialistes peuvent évoluer indépendamment ou fonctionner à des résolutions différentes. Le modèle commun couple les tâches. Notre comparaison doit donc examiner l’ensemble du système, pas seulement compter ses extracteurs.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 8

Arhan · durée cible 70 s

Le parcours comporte trois parties. L’extracteur EfficientNet construit des caractéristiques. Le BiFPN pondéré fusionne plusieurs niveaux de résolution dans les deux directions. Les têtes finales produisent les boîtes et la segmentation. Cette fusion associe les détails spatiaux et le contexte. Les auteurs proposent aussi une adaptation des ancres et une stratégie d’apprentissage. Retenons la logique de ce schéma : une extraction commune, une fusion multi-échelle, puis des sorties spécialisées. La tête de segmentation produit plusieurs catégories de pixels. Les trois tâches applicatives ne correspondent donc pas nécessairement à trois modules totalement indépendants dans le code.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 9

Arhan · durée cible 60 s

Observez la voiture proche et les véhicules au fond de la rue. Une résolution unique et très réduite risque de faire disparaître les petits objets. À l’inverse, conserver partout une grande résolution coûte cher. Les réseaux construisent donc plusieurs niveaux de caractéristiques. Les niveaux peu profonds préservent davantage de détails spatiaux. Les niveaux plus profonds résument un contexte plus large. Une pyramide de caractéristiques combine ces niveaux pour les têtes de prédiction. Dans HybridNets, le BiFPN pondéré réalise des échanges dans les deux directions avec des poids appris. La taille apparente des objets explique ainsi le besoin d’une fusion multi-échelle. La fusion ne recrée cependant pas une information qui aurait déjà disparu de l’image d’entrée.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 10

Arhan · durée cible 60 s

Chaque tâche apporte un signal d’erreur. L’article combine la perte de détection et la perte de segmentation avec deux coefficients, alpha et bêta. La route et les lignes sont distinguées par une même tête de segmentation à trois classes, fond compris. Le code détaille plusieurs composantes pour la détection, notamment classification et localisation. Si une tâche domine, les paramètres partagés peuvent évoluer au détriment d’une autre : c’est le risque de transfert négatif. Il faut donc suivre chaque métrique séparément. Pour attribuer un gain à un choix précis, on réalise une ablation en conservant les autres conditions aussi constantes que possible.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 11

Arhan · durée cible 55 s

BDD100K rassemble cent mille vidéos et plusieurs types d’annotations. La diversité des lieux, de la lumière et de la météo aide à étudier la généralisation. Chaque tâche exploite toutefois son propre sous-ensemble annoté. Il faut aussi séparer les séquences d’apprentissage et de test : des images voisines d’une même vidéo se ressemblent et peuvent rendre l’évaluation trop favorable. Le jeu couvre de nombreuses scènes, sans épuiser les situations de conduite.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 12

Arhan · durée cible 60 s

L’intersection sur union est une mesure de recouvrement. Si deux masques ont soixante pixels communs et que leur union contient cent pixels, l’IoU vaut 0,60. L’exemple est illustratif. Pour les objets, on compare des boîtes, puis on calcule des précisions selon les seuils et l’appariement. Pour la segmentation, on compare des ensembles de pixels et on précise quelles classes interviennent dans la moyenne. Il ne faut donc pas confondre une mAP à 0,5 avec une mAP moyennée sur plusieurs seuils. De même, une IoU sur les lignes ne se compare pas directement à une mIoU de route. La classe des lignes occupe peu de pixels et réagit fortement aux erreurs de localisation. La bonne démarche est de comparer la même métrique entre systèmes avec un protocole identique.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 13

Arhan · durée cible 70 s

Ces chiffres sont publiés dans le dépôt HybridNets. Nous ne les avons pas reproduits. La détection passe de 76,5 à 77,3. La zone praticable recule de 91,5 à 90,5. L’IoU des lignes passe de 26,2 à 31,6. Le compromis est donc différent selon la tâche. Nous retenons explicitement la colonne IoU des lignes, dont la dénomination varie entre certaines présentations des sources. Nous ne moyennons pas ces métriques et nous ne déduisons pas une supériorité générale. Une comparaison expérimentale demanderait des configurations et des protocoles harmonisés.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 14

Adam · durée cible 50 s

HybridNets améliore les valeurs affichées pour la détection et les lignes, tandis que celle de la route recule. C’est un compromis entre tâches : ces métriques ne se résument pas à une moyenne, car leurs usages et leurs coûts d’erreur diffèrent. Le tableau ne permet pas d’attribuer cet écart à l’architecture, à la perte ou aux données ; il faudrait une ablation contrôlée. Il ne donne pas non plus la variabilité entre entraînements, donc un petit écart reste à interpréter avec prudence.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 15

Adam · durée cible 55 s

YOLOP est une alternative proche qui traite les mêmes grandes tâches. On peut aussi assembler trois modèles spécialisés. Cette solution peut dupliquer des calculs, mais permet de faire évoluer chaque composant indépendamment. Le choix dépend des performances par tâche, du matériel et du coût de maintenance. Depuis HybridNets en 2022, d’autres modèles multitâches ont suivi, jusqu’à RMT-PPAD en 2025. Les dépôts publics rendent ces approches accessibles à l’expérimentation ; une adoption automobile de série n’est pas documentée ici.

Sources : https://arxiv.org/abs/2203.09035 ; https://arxiv.org/abs/2508.06529 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 16

Adam · durée cible 55 s

Notre exécution suit le pipeline public. Nous redimensionnons l’entrée et appliquons la normalisation attendue. Le modèle chargé avec les poids publics fonctionne en mode évaluation, sans calcul de gradients. Les sorties de détection passent par une suppression des boîtes redondantes, puis par le seuil de confiance choisi. Les masques sont remis aux dimensions de l’image. Le téléchargement ImageNet initial a été désactivé, car le checkpoint complet remplace ensuite les paramètres. Notre interface utilise des couleurs fixes : turquoise pour la route, orange pour les lignes et jaune clair pour les boîtes. Aucune de ces adaptations ne modifie les paramètres appris. Le manifeste demo/Provenance.json conserve l’empreinte des poids et la configuration. Les versions sont dans demo/requirements.txt. Le relevé exporté enregistre les paramètres effectivement affichés et les prédictions.

Sources : https://github.com/datvuthanh/HybridNets ; demo/server.py ; demo/Provenance.json ; demo/requirements.txt.

## Diapositive 17

Adam · durée cible 50 s

Le temps total inclut la préparation de l’image, le réseau et le traitement des sorties. Dans l’article, le réseau seul prend 37 ms pour HybridNets et 52 ms pour YOLOP sur V100, en FP16 et avec un lot de un ; le prétraitement et la suppression des boîtes redondantes sont exclus. Pour mesurer notre propre chaîne, il faudrait fixer résolution et matériel, effectuer un échauffement puis répéter les mesures en synchronisant le GPU. Nous n’annonçons donc pas de FPS local.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 18

Adam · durée cible 45 s

Nous utilisons la même scène dans trois conditions, avec les mêmes poids et seuils. L’original sert de référence ; la deuxième image est assombrie à 35 % de son intensité ; la troisième subit un flou gaussien de noyau 21 × 21 et de sigma 5. Nous observons ainsi les changements de sorties sur une scène contrôlée. L’assombrissement ne reproduit pas le bruit ni les reflets d’une caméra de nuit ; une évaluation générale demanderait davantage de scènes annotées. Arhan va maintenant piloter la démonstration.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 19

Arhan et Adam · durée cible 300 s (Arhan 120 s, Adam 180 s)

Préparation avant le cours : Arhan lance Lancer_demo.command, attend « Modèle local connecté », puis ouvre « Mode présentation ». Après la transition d’Adam, Arhan prend la souris et démarre le chronomètre. Arhan parle pendant les deux premières minutes ; Adam reprend à l’étape Seuil et parle jusqu’au retour au diaporama. Arhan garde la souris et effectue les actions demandées par Adam. Le parcours principal utilise la scène 01. Les deux autres scènes servent uniquement à une exploration si le temps le permet.

0:00–1:00 · Arhan · Originale. « Ces sorties viennent du checkpoint public de HybridNets, exécuté ici sur CPU. Nous conservons les poids. La couleur turquoise représente les pixels de route, l’orange les lignes et les rectangles les véhicules prédits. » Activer puis masquer chaque couche. Montrer une boîte : « Son score n’est pas une garantie de justesse. Pour mesurer une précision, il faudrait des annotations. »

1:00–2:00 · Arhan · Étape Flou. Cliquer sur « Étape suivante ». « Nous appliquons un flou de 21 par 21, avec sigma 5. La scène et les poids restent identiques. Regardons les véhicules éloignés et la région des arbres. Les boîtes et leurs scores changent. » Passer brièvement en « Balayage » et déplacer le séparateur. Revenir à « Côte à côte ». Passer la parole à Adam.

2:00–3:00 · Adam · Étape Seuil. « Nous montons maintenant le seuil de 0,25 à 0,70. Les boîtes moins bien notées disparaissent. Les masques restent identiques : ce réglage filtre la détection, sans changer la segmentation. Le nombre de boîtes mesure des prédictions retenues, pas le nombre d’objets correctement reconnus. » Arhan règle le seuil ; Adam fait comparer les deux nombres et l’indicateur de pixels reclassés.

3:00–4:00 · Adam · Étape Sombre. « Le seuil revient à 0,25 et les intensités sont multipliées par 0,35. Plusieurs véhicules restent détectés. Il serait donc abusif d’annoncer un échec systématique dans l’obscurité. Cet assombrissement ne simule ni le bruit d’un capteur ni tous les reflets d’une acquisition de nuit. » Arhan lance l’étape et laisse quelques secondes pour observer.

4:00–5:00 · Adam · Étape Bilan. « Nous avons rendu les trois sorties observables. Les pixels reclassés comparent deux prédictions ; ils ne mesurent pas une erreur par rapport à la réalité. Pour poursuivre, il faudrait annoter plusieurs séquences, mesurer chaque tâche et tester le matériel cible. Le partage peut économiser du calcul, mais chaque sortie doit être évaluée séparément. Revenons au diaporama pour interpréter ces observations. » Arhan met le chronomètre en pause et revient au diaporama.

Secours : ouvrir directement demo/index.html pour les trois essais enregistrés. Le seuil libre nécessite le serveur ; dans ce mode, expliquer son rôle sans annoncer un nouveau calcul. Si le navigateur est indisponible, utiliser les diapositives 20 et 21, ainsi que synthese/illustrations/. Aucune vidéo ni connexion externe n’est nécessaire.

Sources : https://github.com/datvuthanh/HybridNets ; demo/Technique.md ; demo/Provenance.json.

## Diapositive 20

Adam · durée cible 40 s

Retenons deux changements : les scores de véhicules éloignés varient et des boîtes apparaissent près des arbres sur l’image floue. Les poids et les seuils sont identiques ; c’est donc l’entrée qui change ici. Sans annotations de référence, nous décrivons des sorties, pas une baisse mesurée de précision. L’étape suivante serait d’annoter plusieurs séquences et de compter séparément les faux positifs, les objets manqués et les erreurs des masques.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 21

Adam · durée cible 35 s

Sur l’image assombrie, plusieurs boîtes restent visibles. Ce contre-exemple empêche de conclure que le modèle échoue systématiquement dans l’obscurité. Il rappelle aussi qu’il faut montrer les scènes qui contredisent notre première impression. Pour connaître la fréquence réelle des erreurs, il faudrait un ensemble de scènes annotées, notamment en faible lumière.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 22

Adam · durée cible 55 s

Les occultations, les marquages effacés et le changement de domaine menacent la généralisation. Le domaine peut changer avec la caméra, le pays ou la météo. Le partage ajoute une dépendance commune : si l’extracteur représente mal la scène, plusieurs sorties peuvent échouer ensemble. Deux sorties cohérentes ne sont donc pas automatiquement deux preuves indépendantes. Une étude plus complète utiliserait des annotations et une analyse par situation. La sûreté demanderait aussi une architecture de gestion des défaillances et une validation du système complet. Notre démonstration rend les sorties observables, mais ne réalise pas cette validation.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 23

Adam · durée cible 50 s

Nous proposons une grille de décision plutôt qu’un classement absolu. L’approche est intéressante lorsque les tâches exploitent des informations communes et lorsque le budget de calcul compte. Il faut ensuite vérifier que le compromis est acceptable sur chaque tâche. Une amélioration de la détection peut ne pas compenser un recul d’une segmentation importante pour l’usage. Le choix demande également une mesure sur le matériel cible et une organisation capable de valider à nouveau les sorties après une modification. La prochaine étape concrète serait un benchmark avec HybridNets, YOLOP et des spécialistes, sur les mêmes partitions et avec une chaîne de mesure commune. C’est cette expérience qui permettrait de transformer une intuition architecturale en décision argumentée.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 24

Adam · durée cible 45 s

Notre question portait sur l’intérêt d’un extracteur partagé. HybridNets donne une réalisation concrète avec une fusion multi-échelle et plusieurs sorties. Les résultats publiés montrent cependant un compromis : certaines métriques progressent et celle de la zone praticable recule. Nos essais illustrent le fonctionnement et la sensibilité du modèle, sans mesurer sa précision. Nous recommandons donc un choix fondé sur les contraintes du domaine, les métriques par tâche et un benchmark commun sur le matériel cible. Le principal acquis de cette veille est une méthode : comprendre ce qui est partagé et vérifier ce que les résultats permettent réellement de conclure. Merci pour votre attention.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 25

Adam · durée cible 0 s

Les publications et dépôts cités permettent de retrouver les chiffres, et le manifeste de la démo documente nos essais. Les deux diapositives suivantes servent uniquement aux questions.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 26

Adam · durée cible 0 s

Annexe à utiliser à la demande. Nous avons exécuté le code fourni, en désactivant le téléchargement de poids ImageNet initiaux avant le chargement complet du checkpoint. Nous avons fixé les couleurs de segmentation. Les deux seuils correspondent à la confiance et à la suppression de boîtes, pas à une métrique de précision mesurée. Le seuil IoU de suppression ne doit pas être confondu avec celui d’évaluation mAP@0,5. Le manifeste demo/Provenance.json conserve l’empreinte du fichier de poids et la configuration ; demo/requirements.txt conserve les versions. Le parcours principal est qualitatif et centré sur la scène 01. Deux images supplémentaires sont disponibles, sans constituer une évaluation annotée.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 27

Adam · durée cible 0 s

Pour la question sur 2026, citer YOLOPv2 (2022), Sparse U-PDP (2023) et RMT-PPAD (2025). L’article original de Sparse U-PDP annonce 93,0 % de mIoU route avec CSP-Darknet ; une revue reprend 92,9 % dans un autre tableau. RMT-PPAD annonce 84,9 % de mAP50 en détection, 92,6 % de mIoU route et 56,8 % d’IoU lignes. Les auteurs signalent eux-mêmes une correction de l’incohérence entre les étiquettes de lignes à l’entraînement et au test : le grand écart avec les modèles plus anciens ne forme donc pas un classement direct. À l’oral, une seule phrase suffit : « RMT-PPAD atteint 56,8 % d’IoU lignes, mais son protocole de lignes a changé ; il faut le vérifier avant de comparer. »

Sources : https://arxiv.org/abs/2203.09035 ; https://arxiv.org/abs/2208.11434 ; https://doi.org/10.1109/TITS.2023.3273286 ; https://arxiv.org/abs/2508.06529 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html
