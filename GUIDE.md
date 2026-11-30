# Ajouter des photos à cortophotooo

Le site est en français et hébergé gratuitement avec GitHub Pages. Les albums existants sont `manif`, `blocus` et `portrait`. La galerie publique affiche les photos décrites dans `albums.js`. L’outil connaît aussi les 58 photos déjà présentes dans `images/`, même si elles ne sont pas encore classées.

## Classer les photos déjà sur le site et en ajouter

1. Ouvrez la page **Ajouter des photos** depuis le lien en bas du site.
2. Dans **Classer les photos déjà sur le site**, les aperçus des images déjà dans `images/` apparaissent. Choisissez un album pour chaque photo, ou choisissez un album puis cliquez sur **Appliquer à toutes**. Cochez **Mes meilleures photos** pour celles qui doivent apparaître dans la sélection d’accueil. Ces images sont déjà téléversées : ne les envoyez pas de nouveau.
3. Dans **Ajouter de nouvelles photos**, sélectionnez plusieurs images depuis votre appareil. Vous pouvez répéter l’opération, puis classer chaque nouvelle photo comme les autres.
4. Cliquez sur **Télécharger le fichier albums.js**. Le fichier conserve les photos déjà classées et ajoute toutes les images auxquelles vous avez attribué un album. Les images laissées sans album restent cachées.

La page ne téléverse pas les images et n’enregistre rien sur GitHub. Les aperçus des nouveaux fichiers restent sur votre appareil; si vous rechargez la page, il faudra refaire leur sélection et leur classement. Aucun mot de passe ni jeton GitHub n’est demandé.

## Publier sur GitHub

Les étapes suivantes sont manuelles. Les images et le dépôt sont publics une fois envoyés.

1. Connectez-vous sur GitHub et ouvrez le dépôt du site.
2. Pour les **nouvelles** photos seulement, ouvrez le dossier **images**, cliquez sur **Add file → Upload files**, sélectionnez ces fichiers depuis votre appareil et cliquez sur **Commit changes**. Les images déjà sur le site n’ont pas besoin d’être téléversées une seconde fois.
3. Revenez à la racine du dépôt. Cliquez sur **Add file → Upload files**, sélectionnez le fichier `albums.js` téléchargé, confirmez le remplacement de l’ancien fichier et cliquez sur **Commit changes**.
4. Attendez la mise à jour de GitHub Pages, puis actualisez le site.

Gardez les noms des fichiers exactement comme ils sont : `albums.js` pointe vers les images dans `images` avec leur nom d’origine. Des noms en double sont signalés par l’outil. Si une image déjà dans `images/` est choisie comme nouvelle, classez plutôt son aperçu dans la première liste.

Les images sans album ne sont pas visibles dans la galerie; elles peuvent être classées plus tard depuis la première liste, sans être envoyées de nouveau.

## Les fichiers du site

- `index.html` : contenu du site public et lien vers l’outil d’ajout.
- `styles.css` : couleurs, lettrage et mise en page ordinateur/mobile.
- `albums.js` : albums et informations des photos affichées.
- `existing-images.js` : liste des noms de fichiers déjà présents dans `images/` et proposés au classement.
- `site.js` : navigation dans les albums et affichage grand format.
- `admin.html` et `admin.js` : aperçu et classement des images existantes, ajout multiple de nouvelles photos, puis génération du fichier de données.
- `images/` : fichiers photo envoyés au dépôt.
- `CNAME` : configuration du domaine personnalisé, si elle est renseignée.

GitHub Pages ne permet pas à ce site statique d’écrire dans le dépôt. L’outil prépare uniquement un fichier à télécharger; l’envoi des images et de `albums.js` se fait ensuite sur GitHub, comme décrit ci-dessus.

Avant de publier une image, vérifiez vos droits et le consentement des personnes reconnaissables, en particulier pour les portraits. Les photos publiées sur un dépôt public peuvent être vues et enregistrées par tout le monde.
