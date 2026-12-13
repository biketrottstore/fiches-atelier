# Fiches atelier Bike Trott Store — version 2

## Ce qui est nouveau
- Couleurs du magasin (vert et noir) et logo Bike Trott Store (dans l'appli, sur l'icône du téléphone et sur le bon de dépôt).
- L'appli s'installe sur le téléphone comme une vraie appli, avec son icône.
- Statut « Attente de pièce », et nouvel onglet « Terminé » quand le client a récupéré sa trottinette.
- Liste déroulante des prestations (pneu, chambre à air, freins, batterie…) , sans prix : la prestation s'ajoute à la liste des travaux, le prix reste libre.
- Photos de la trottinette à l'arrivée (6 maximum par fiche), sur la fiche et sur le bon de dépôt.
- Bon de dépôt numéroté, à imprimer, à enregistrer en PDF ou à envoyer au client par WhatsApp ou e-mail.

## 1. Mettre la nouvelle version en ligne (GitHub)
1. Ouvrir https://github.com/biketrottstore/fiches-atelier
2. Cliquer sur « Add file », puis « Upload files ».
3. Glisser tous les fichiers de ce dossier : index.html, logo.png, manifest.webmanifest, sw.js, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png et LISEZ-MOI.md.
4. Cliquer sur « Commit changes ». Le site se met à jour en une ou deux minutes.

## 2. Autoriser les photos dans Firebase (une seule fois)
Les photos sont rangées dans une nouvelle liste « photos ». Il faut l'autoriser :
1. Ouvrir la console Firebase, projet biketrottstore2212, puis Firestore Database, puis l'onglet « Règles ».
2. Juste en dessous de la règle qui existe déjà pour « fiches », ajouter :

```
    match /photos/{photoId} {
      allow read, write: if request.auth != null;
    }
```

3. Cliquer sur « Publier ».

Sans cette règle, l'appli marche comme avant, mais affiche un message quand on ajoute une photo.

## 3. Installer l'appli sur le téléphone
- iPhone (Safari) : ouvrir l'appli, bouton Partager, puis « Sur l'écran d'accueil ».
- Android (Chrome) : ouvrir l'appli, menu ⋮, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».
