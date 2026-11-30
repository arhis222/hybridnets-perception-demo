# HybridNets · veille technologique INFO5

**Arhan UNAY et Adam TAWFIK · séance du 30 novembre 2026**

## Ouvrir les fichiers

- **presentation/HybridNets.pptx** : diaporama final, avec le discours dans les notes du présentateur.
- **presentation/VT2026_HybridNets.pdf** : PDF à transmettre, inférieur à 2 Mo.
- **presentation/Notes_orales.md** : notes séparées pour répéter.
- **synthese/Page_AIR.mediawiki** : fiche à copier dans l’éditeur source du Wiki AIR.
- **synthese/Page_Wiki.html** : aperçu HTML de la fiche, avec sommaire et illustrations.
- **synthese/Synthese.md** et **synthese/Synthese.pdf** : synthèse modifiable et PDF.
- **synthese/illustrations/** : figures à téléverser sur AIR avec les noms indiqués dans la fiche.
- **Lancer_demo.command** : lance le modèle local et ouvre la démonstration.
- **demo/HybridNets_demo_hors_ligne.zip** : archive légère à décompresser pour consulter les essais enregistrés sans installation ni connexion Internet.

Le diaporama conserve 27 pages : un parcours de 25 diapositives, sources comprises, puis deux annexes pour les questions. Le temps cible est de 20 minutes de parole et 5 minutes de démonstration, puis les questions, soit environ 30 minutes avec cinq minutes de discussion. La page actuelle prévoit des créneaux de 30 à 40 minutes ; les notes distinguent cette indication de celle du support historique. Répéter à deux avec un chronomètre.

## Démonstration

Double-cliquer sur **Lancer_demo.command** (macOS) ou lancer `bash Lancer_demo.command` (Linux), puis garder le terminal ouvert. Adresse : http://127.0.0.1:8765. Arrêter avec Ctrl+C. Le script crée `demo/.venv/` et installe les dépendances si elles manquent ; la première installation nécessite une connexion Internet. Sur Linux, PyTorch et Torchvision sont installés depuis l’index CPU officiel afin d’éviter les paquets CUDA. Une fois l’installation terminée, le modèle et la démo fonctionnent sans réseau. Ne pas copier ni partager `demo/.venv/` : cet environnement dépend de la machine. Copier en revanche `demo/model/hybridnets.pth` et le reste du dossier.

Ouvrir directement `demo/index.html` active un mode de secours : les trois essais sauvegardés restent consultables sans serveur. Les réglages libres nécessitent le modèle local.

Le dépôt GitHub est privé. Son URL ne constitue pas un lien de démonstration accessible aux camarades. Pour partager la démo, transmettre l’archive hors ligne ou publier séparément une version statique ; la page MediaWiki ne lance pas le serveur Python local.

L’interface permet de modifier la luminosité, le flou et le seuil de détection, d’afficher les différentes sorties, de zoomer et déplacer les deux vues ensemble, d’examiner les boîtes et de rejouer les derniers essais. Les vues « Côte à côte » et « Balayage » permettent de comparer les sorties. Le **Mode présentation** masque les réglages et garde les images, les indicateurs et le parcours guidé sur un écran d’ordinateur. Un chronomètre avec pause et remise à zéro accompagne les cinq minutes de démonstration. Les touches **P**, **← / →** et **Échap** permettent respectivement de basculer le mode, de changer d’étape pendant la présentation et de quitter ce mode. Le relevé JSON exporté conserve les paramètres réellement affichés.

La fiche **demo/Technique.md** détaille le modèle, les données, les bibliothèques et les limites d’interprétation.

## Remise

Envoyer avant la séance la fiche MediaWiki et le PDF de présentation aux enseignants et aux camarades. Le document HTML constitue un aperçu local, pas une page déjà publiée sur AIR.

## Classement

Ce dossier contient la version active. Les anciennes versions et doublons ont été déplacés dans `../Archives_VTS/` pour rester récupérables. Conserver les chemins relatifs entre les sous-dossiers. Le code tiers et ses licences restent dans `demo/model/`.
