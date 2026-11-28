# Fonctionnement de la démonstration

## Modèle et données

Le modèle est **HybridNets**, avec le checkpoint public v1.0 préentraîné. L’architecture comporte un extracteur EfficientNet-B3, une fusion BiFPN et des sorties de détection et de segmentation. Le checkpoint reste inchangé. La configuration distribuée utilise une classe de détection `car`, qui regroupe plusieurs catégories de véhicules, et les classes de segmentation fond, route et lignes. La démo affiche donc « véhicule » sans prétendre distinguer voitures, camions et bus.

Trois images proviennent du dossier de démonstration du dépôt officiel. Ce ne sont ni des données internes de Ford Otosan, ni un nouvel ensemble de test annoté. Les poids publiés sont associés à BDD100K. Les droits du code et ceux des données restent distincts.

## Outils réellement utilisés

- **Python** et son serveur HTTP standard : application locale sur `127.0.0.1`, sans hébergement distant.
- **PyTorch** : chargement des poids, mode évaluation et `torch.inference_mode()`, CPU et précision FP32.
- **Code officiel HybridNets** : architecture, préparation par letterbox et post-traitement.
- **OpenCV et NumPy** : lecture des images, multiplication des intensités, flou gaussien et masques.
- **PyYAML** : lecture de la configuration du modèle.
- **HTML, CSS et JavaScript natifs** : interface en français, rendu des couches dans des canvas et comparaison par balayage. Aucun service externe n’est appelé pour calculer les prédictions.

Les dépendances transitives, dont timm, torchvision et efficientnet_pytorch, figurent dans `requirements.txt`. L’environnement vérifié utilise macOS ARM64 et Python 3.14. Sur un autre poste, installer les dépendances dans un environnement adapté et tester avant la séance.

## Chaîne de calcul

1. Lire l’image sélectionnée.
2. Multiplier les intensités par le facteur de luminosité demandé.
3. Appliquer éventuellement un flou gaussien de noyau `2k + 1` et sigma `k / 2`.
4. Redimensionner, ajouter les marges attendues et normaliser avec les valeurs du projet officiel.
5. Exécuter le réseau. Pour les scènes fournies, l’entrée réseau est de taille `1 × 3 × 384 × 640`.
6. Filtrer les boîtes avec une suppression IoU de 0,30, puis le seuil choisi par l’utilisateur.
7. Remettre les masques à la taille de l’image et comparer les classes prédites avec celles de l’originale.
8. Afficher les sorties. Le zoom, les couches et l’inspection ne réentraînent pas le réseau.

Le modèle reste chargé. Un cache conserve un nombre limité de combinaisons scène/luminosité/flou. Changer seulement le seuil filtre les boîtes sans modifier la segmentation. Les sorties réutilisées sont signalées. Le temps réseau indiqué est une observation ponctuelle, hors préparation et affichage.

## Interprétation des chiffres

- **Boîtes affichées** : nombre de prédictions après filtrage. Ce nombre ne mesure pas les objets correctement reconnus.
- **Pixels route/lignes** : proportion de pixels attribués à une classe, sans comparaison à une annotation.
- **Pixels qui changent de classe** : comparaison entre deux prédictions, originale et transformée. C’est une mesure de sensibilité, pas une IoU de vérité terrain ou un taux d’erreur.
- **Score de boîte** : score du détecteur, sans garantie de calibration ou de sûreté.

Aucune mAP, mIoU ou validation de sûreté n’est calculée ici. Le test de luminosité ne reproduit pas tous les phénomènes d’une caméra de nuit. Une vraie évaluation demanderait plusieurs séquences et des annotations vérifiées.

## Démonstration en cinq minutes

1. Ouvrir le **Mode présentation** dans la barre du haut, ou avec **P**. Les contrôles d’expérimentation sont masqués ; les résultats et le parcours restent visibles.
2. Démarrer le chronomètre dans la barre du bas. Il peut être mis en pause et remis à zéro. Le bouton « Plein écran » utilise le mode natif du navigateur.
3. Utiliser « Étape suivante » ou les touches **← / →** pour suivre le parcours : originale, flou, seuil 0,70, assombrissement, conclusion.
4. Passer à **Balayage** pour comparer deux prédictions alignées en déplaçant le séparateur ; revenir à **Côte à côte** pour lire les statistiques de chaque image.
5. Quitter avec **Échap** ou « Quitter ». Le chronomètre est mis en pause.

Dans le mode de secours, le seuil libre reste indisponible et le parcours l’indique. Les résultats enregistrés restent utilisables si l’on ouvre directement `index.html`. Si le calcul local échoue, le dernier résultat reste affiché ; l’interface propose de réessayer ou d’utiliser les essais enregistrés.

Le zoom est synchronisé entre référence et expérience. Faire glisser une image déplace également l’autre vue. « Vue complète » rétablit le cadrage initial. Les statistiques portent toujours sur l’image entière. Les couches peuvent être activées séparément et les boîtes sélectionnées pour afficher leur score.

Les curseurs modifient d’abord des réglages en attente. Le bouton « Appliquer les réglages » lance le calcul ; les étiquettes des images continuent de décrire le résultat réellement affiché. L’export JSON conserve ces valeurs appliquées, les prédictions et le mode d’origine du résultat. Les six configurations récentes peuvent être rejouées. Le bouton « Protocole » définit les indicateurs et donne les sources.

## Sources

1. Dat Vu, Bao Ngo, Hung Phan. *HybridNets: End-to-End Perception Network*, 2022. https://arxiv.org/abs/2203.09035
2. Dépôt, poids, configuration et images : https://github.com/datvuthanh/HybridNets
3. PyTorch, inference_mode : https://docs.pytorch.org/docs/stable/generated/torch.autograd.grad_mode.inference_mode.html

Les licences du code tiers restent dans `model/HybridNets/`. Le manifeste `Provenance.json` conserve l’empreinte du checkpoint et la configuration générale. Le téléchargement initial ImageNet, inutile avant le chargement complet du checkpoint, a été désactivé dans le code embarqué. Aucun paramètre appris n’a été modifié.
