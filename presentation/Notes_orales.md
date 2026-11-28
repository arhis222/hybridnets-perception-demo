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

Voici cette fois une comparaison contrôlée : exactement la même scène avant et après inférence. La sortie de droite conserve l’image et lui superpose les prédictions. Les couleurs sont fixées par notre code d’affichage. Il serait trompeur de les interpréter comme une carte d’incertitude. Les scores des boîtes sont les scores du détecteur, pas une garantie de détection correcte. Pour juger une boîte, il faut vérifier l’objet présent et sa localisation. Pour juger un masque, il faut disposer d’une annotation par pixel. Nous avons vérifié que le modèle s’exécute, mais nous n’avons pas produit ces annotations. Cette distinction explique pourquoi notre démonstration montrera des observations plutôt qu’une nouvelle mAP.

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

Chaque tâche apporte un signal d’erreur. L’expression affichée simplifie leur combinaison avec des coefficients lambda. Le code contient plusieurs composantes, notamment classification et localisation pour la détection. Si une tâche domine, les paramètres partagés peuvent évoluer au détriment d’une autre : c’est le risque de transfert négatif. Une baisse de la perte totale ne prouve donc pas une amélioration de toutes les sorties. Il faut suivre chaque métrique séparément. Pour attribuer un gain à un choix précis, on réalise une ablation : on modifie cet élément en conservant les autres conditions aussi constantes que possible.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 11

Arhan · durée cible 55 s

BDD100K comprend cent mille vidéos dans son ensemble global et propose plusieurs tâches annotées. La diversité des lieux, de la lumière et de la météo aide à étudier la généralisation. Cependant, chaque tâche utilise des sous-ensembles et des annotations spécifiques. Il serait incorrect d’annoncer que toutes les expériences utilisent toutes les vidéos avec toutes les annotations. Il faut également séparer les séquences d’apprentissage et de test. Des images voisines d’une même vidéo peuvent être presque identiques et produire une évaluation trop favorable. Enfin, ce jeu reste un échantillon des situations possibles.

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

Le résultat devient plus intéressant lorsqu’on regarde les écarts. HybridNets améliore les deux valeurs affichées pour la détection et les lignes, mais la valeur de route recule. Cette situation est typique d’un compromis multitâche. Nous ne pouvons pas attribuer l’écart à une seule cause avec ce tableau. Il faudrait une ablation contrôlée pour distinguer architecture, perte, données et entraînement. Il serait également incorrect de faire une moyenne de ces écarts pour décider du meilleur modèle, car les métriques et les enjeux diffèrent. Dans une application donnée, le coût d’une erreur de route peut être très différent du coût d’une boîte légèrement décalée. Enfin, les tableaux ne donnent pas ici la variabilité sur plusieurs entraînements. Un petit écart ne doit pas devenir une certitude générale.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 15

Adam · durée cible 55 s

YOLOP est une alternative proche qui traite les mêmes grandes tâches. On peut également assembler des modèles spécialisés. Cette dernière solution risque de dupliquer du calcul, mais permet de modifier plus indépendamment les composants. Le choix dépend de la performance attendue pour chaque tâche et du coût de maintenance. Les équipes de recherche et les communautés open source rendent ces systèmes accessibles pour l’expérimentation. La disponibilité du code ne prouve cependant pas un déploiement automobile de série. HybridNets est un cas d’étude publié en 2022. Nous ne le présentons pas comme l’état de l’art de 2026.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 16

Adam · durée cible 55 s

Notre exécution suit le pipeline public. Nous redimensionnons l’entrée et appliquons la normalisation attendue. Le modèle chargé avec les poids publics fonctionne en mode évaluation, sans calcul de gradients. Les sorties de détection passent par une suppression des boîtes redondantes, puis par le seuil de confiance choisi. Les masques sont remis aux dimensions de l’image. Le téléchargement ImageNet initial a été désactivé, car le checkpoint complet remplace ensuite les paramètres. Notre interface utilise des couleurs fixes : turquoise pour la route, orange pour les lignes et jaune clair pour les boîtes. Aucune de ces adaptations ne modifie les paramètres appris. Le manifeste demo/Provenance.json conserve l’empreinte des poids et la configuration. Les versions sont dans demo/requirements.txt. Le relevé exporté enregistre les paramètres effectivement affichés et les prédictions.

Sources : https://github.com/datvuthanh/HybridNets ; demo/server.py ; demo/Provenance.json ; demo/requirements.txt.

## Diapositive 17

Adam · durée cible 50 s

Le temps du réseau n’est qu’une partie du temps total. Il faut préparer l’image, exécuter le modèle, filtrer les sorties et éventuellement les afficher. Une mesure utile précise le matériel, la résolution, le lot et la précision numérique. Elle utilise un échauffement et plusieurs répétitions. Sur accélérateur, on doit synchroniser les calculs avant de lire le chronomètre. Le débit et la latence ne sont pas interchangeables. Notre étude ne fournit pas un benchmark local de FPS. Réduire la résolution ou quantifier demanderait aussi de mesurer à nouveau la qualité, surtout pour les petits objets et les lignes.

Sources :  https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 18

Adam · durée cible 45 s

Pour observer une sensibilité sans réentraîner, nous utilisons la même scène dans trois conditions. L’original sert de référence visuelle. La deuxième image multiplie les intensités par 0,35. La troisième applique un flou gaussien de noyau vingt-et-un par vingt-et-un avec sigma cinq. Nous conservons les poids et les seuils. Cela contrôle certaines variables, mais ne crée pas une expérience représentative de la conduite de nuit ou de la pluie. L’image assombrie n’ajoute notamment ni bruit de capteur ni reflets complexes. Nous avons une seule scène, donc nous ne cherchons pas une moyenne générale de performance. Nous voulons savoir si les sorties changent et quelles zones mériteraient ensuite une annotation et une étude plus large.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 19

Adam · durée cible 300 s

Préparation avant le cours : lancer Lancer_demo.command, attendre le modèle local, puis ouvrir « Mode présentation ». Le parcours principal utilise la scène 01. Démarrer le chronomètre. Les deux autres scènes servent uniquement à une exploration si le temps le permet.

0:00–1:00 · Originale. « Ces sorties viennent du checkpoint public de HybridNets, exécuté ici sur CPU. Nous conservons les poids. La couleur turquoise représente les pixels de route, l’orange les lignes et les rectangles les véhicules prédits. » Activer puis masquer chaque couche. Montrer une boîte : « Son score n’est pas une garantie de justesse. Pour mesurer une précision, il faudrait des annotations. »

1:00–2:00 · Étape Flou. Cliquer sur « Étape suivante ». « Nous appliquons un flou de 21 par 21, avec sigma 5. La scène et les poids restent identiques. Regardons les véhicules éloignés et la région des arbres. Les boîtes et leurs scores changent. » Passer brièvement en « Balayage » et déplacer le séparateur. Revenir à « Côte à côte ».

2:00–3:00 · Étape Seuil. « Nous montons maintenant le seuil de 0,25 à 0,70. Les boîtes moins bien notées disparaissent. Les masques restent identiques : ce réglage filtre la détection, sans changer la segmentation. Le nombre de boîtes mesure des prédictions retenues, pas le nombre d’objets correctement reconnus. » Faire comparer les deux nombres et l’indicateur de pixels reclassés.

3:00–4:00 · Étape Sombre. « Le seuil revient à 0,25 et les intensités sont multipliées par 0,35. Plusieurs véhicules restent détectés. Il serait donc abusif d’annoncer un échec systématique dans l’obscurité. Cet assombrissement ne simule ni le bruit d’un capteur ni tous les reflets d’une acquisition de nuit. »

4:00–5:00 · Étape Bilan. « Nous avons rendu les trois sorties observables. Les pixels reclassés comparent deux prédictions ; ils ne mesurent pas une erreur par rapport à la réalité. Pour poursuivre, il faudrait annoter plusieurs séquences, mesurer chaque tâche et tester le matériel cible. Le partage peut économiser du calcul, mais chaque sortie doit être évaluée séparément. » Mettre le chronomètre en pause et revenir au diaporama.

Secours : ouvrir directement demo/index.html pour les trois essais enregistrés. Le seuil libre nécessite le serveur ; dans ce mode, expliquer son rôle sans annoncer un nouveau calcul. Si le navigateur est indisponible, utiliser les diapositives 20 et 21, ainsi que synthese/illustrations/. Aucune vidéo ni connexion externe n’est nécessaire.

Sources : https://github.com/datvuthanh/HybridNets ; demo/Technique.md ; demo/Provenance.json.

## Diapositive 20

Adam · durée cible 40 s

Ces deux sorties permettent de reprendre calmement ce que la démonstration a montré. Les poids et les seuils sont identiques. Les scores des véhicules éloignés changent et des boîtes apparaissent dans une région d’arbres sur la version floue. La comparaison est qualitative, parce que nous n’avons pas constitué une vérité terrain de cet essai. Un score plus faible ne permet pas de calculer directement une baisse de précision. L’observation est néanmoins utile pour préparer l’expérience suivante : annoter les régions ambiguës, traiter plusieurs séquences et mesurer séparément faux positifs, objets manqués et qualité des masques. Une belle superposition ne dispense pas de cette étape.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 21

Adam · durée cible 35 s

Nous conservons aussi cet exemple parce qu’il résiste à une conclusion trop simple. Malgré l’assombrissement, plusieurs boîtes restent visibles. Il serait donc incorrect de dire : le modèle ne fonctionne pas lorsque l’image devient sombre. La vraie question est la distribution des erreurs sur un ensemble approprié de scènes, avec leurs annotations. Ce résultat nous apprend surtout à ne pas sélectionner seulement les images qui confirment notre hypothèse. Il faut présenter les exemples qui vont dans l’autre sens et expliquer ce qu’ils ne permettent pas encore de conclure.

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

Les liens complets figurent dans les notes et dans la fiche de synthèse. Les chiffres de comparaison proviennent du tableau du dépôt HybridNets, les sorties de notre essai proviennent des exécutions documentées dans demo/Provenance.json. Les sources principales sont des publications et des dépôts officiels. Les exemples des autres groupes nous ont servi à améliorer la progression pédagogique et la structure de la fiche, sans reprendre leurs explications techniques. Nous pouvons maintenant répondre aux questions. Les deux diapositives suivantes sont des annexes à utiliser seulement si une question les appelle.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 26

Adam · durée cible 0 s

Annexe à utiliser à la demande. Nous avons exécuté le code fourni, en désactivant le téléchargement de poids ImageNet initiaux avant le chargement complet du checkpoint. Nous avons fixé les couleurs de segmentation. Les deux seuils correspondent à la confiance et à la suppression de boîtes, pas à une métrique de précision mesurée. Le seuil IoU de suppression ne doit pas être confondu avec celui d’évaluation mAP@0,5. Le manifeste demo/Provenance.json conserve l’empreinte du fichier de poids et la configuration ; demo/requirements.txt conserve les versions. Le parcours principal est qualitatif et centré sur la scène 01. Deux images supplémentaires sont disponibles, sans constituer une évaluation annotée.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html

## Diapositive 27

Adam · durée cible 0 s

Réponses à développer selon la question. Ne pas attribuer une baisse à un conflit de tâches sans ablation. Ne pas annoncer que notre test sombre représente toutes les caméras de nuit. Ne pas transformer l’absence d’annotation en mesure de performance. Pour prolonger l’étude, proposer plusieurs séquences, des annotations vérifiées et un benchmark harmonisé.

Sources : https://arxiv.org/abs/2203.09035 ; https://github.com/datvuthanh/HybridNets ; https://github.com/hustvl/YOLOP ; https://openaccess.thecvf.com/content_CVPR_2020/html/Yu_BDD100K_A_Diverse_Driving_Dataset_for_Heterogeneous_Multitask_Learning_CVPR_2020_paper.html
