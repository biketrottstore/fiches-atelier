# Fiches atelier Bike Trott Store — version 3

## Nouveautés de la version 3
- Onglet « Pièces » : liste partagée de ce qui manque ou de ce qu'il faut commander (article, quantité, fournisseur, urgent). Rangée par fournisseur, avec « Copier la liste » pour passer commande. On coche « Commandé » puis « Reçu ».
- Sur une fiche client : bouton « Pièce à commander ». La pièce s'ajoute à l'onglet Pièces et la fiche passe en « Attente de pièce ». Quand la pièce est reçue, la fiche revient en « En cours ».
- Garantie : case « Réparation sous garantie » dans la fiche (date d'achat, facture, n° de série, fournisseur, problème). Bouton « Demande garantie fournisseur » : message tout prêt en français ou en anglais, à copier ou à ouvrir dans l'e-mail, et bouton « Faire rédiger par l'IA ».
- Signature digitale : bouton « Faire signer le client » ; le client signe avec le doigt, la signature apparaît sur le bon de dépôt.

## Déjà présent (version 2)
Logo, appli installable sur le téléphone, photos à l'arrivée, bon de dépôt, statuts « Attente de pièce » et « Terminé », liste des prestations.

## Mettre en ligne (GitHub)
1. Ouvrir https://github.com/biketrottstore/fiches-atelier
2. « Add file », puis « Upload files ».
3. Glisser tous les fichiers de ce dossier (index.html, logo.png, manifest.webmanifest, sw.js, les 4 icônes et ce LISEZ-MOI.md).
4. « Commit changes ». Attendre quelques minutes, puis recharger l'appli.

Rien à changer dans Firebase : la règle « photos » ajoutée le 13 décembre suffit (les pièces sont rangées avec les fiches, la signature avec les photos).
