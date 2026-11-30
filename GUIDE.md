# Petit guide — personnaliser « cortophotooo »

Cette archive contient un site statique en français, adapté aux téléphones. Le nom affiché est `cortophotooo`; la page indique « Photographe amateur » et « Toulouse ». Les albums `manif`, `blocus` et `portrait` sont prêts. **Aucune photo personnelle n’est incluse.**

## Les fichiers, en bref

- `index.html` : les textes et les grandes parties du site public.
- `styles.css` : couleurs, polices et mise en page pour ordinateur et téléphone.
- `albums.js` : les albums et les photos affichés dans la galerie.
- `site.js` : navigation dans les albums et affichage grand format des photos.
- `admin.html` et `admin.js` : un écran d’administration de démonstration, sans fonctions de modification.
- `images/` : dossier où les fichiers photo peuvent être rangés.

Gardez ces fichiers ensemble et conservez leurs noms. Le site ne fonctionne pas si vous ne publiez que `index.html`.

## À propos de l’écran admin

La page **Administration** est seulement une démonstration : le code est `DEMO`. Ce code se trouve en clair dans `admin.js` et dans le site publié; n’importe qui peut le lire ou contourner l’écran. **Il ne protège pas le site et ne permet pas d’ajouter, de modifier, de supprimer ou d’enregistrer des photos.**

Pour changer le code de démonstration, ouvrez `admin.js` avec un éditeur de texte et remplacez le texte après `DEMO_CODE =`. Cela ne rendra pas la page sécurisée. L’ajout de photos doit se faire dans les fichiers du site puis être publié à nouveau; la page admin n’effectue aucune écriture.

## Comment les visiteurs parcourent le site

La section **02 — La sélection** affiche les photos mises en avant. Une photo n’y apparaît que si elle est indiquée comme mise en avant dans les données du site. La section reste vide tant qu’aucune photo n’est ajoutée.

Cliquer sur un album ouvre sa propre vue, avec un bouton **Retour aux albums**. **Galerie complète** affiche toutes les photos. Un album vide affiche un message. Les boutons Instagram et TikTok se trouvent dans la section Réseaux.

Avant de publier une photo, vérifiez vos droits et le consentement des personnes reconnaissables, en particulier pour les portraits. Les photos publiées sur un site public peuvent être vues et enregistrées par tout le monde.

## Changer les couleurs

Ouvrez `styles.css` et cherchez `:root`, tout en haut du fichier. Modifiez les codes après `#` :

```css
--paper: #eeecdf; /* fond clair */
--ink: #171812;   /* texte et fond sombre */
--pink: #ff37b7;  /* rose */
--green: #c9ff00; /* vert */
--brown: #2e1a06; /* brun */
```

Le brun apparaît dans le bandeau de l’affiche, les repères des albums et le pied de page. Les variables sont réutilisées sur plusieurs parties du site : changer leur valeur recolore plusieurs éléments à la fois.

## Changer les polices

Les grandes lettres utilisent **Oswald** et le texte courant **IBM Plex Mono**. Leurs réglages sont dans `:root` :

```css
--display: "Oswald", "Arial Narrow", sans-serif;
--type: "IBM Plex Mono", "Courier New", monospace;
```

Le lettrage **ACAB** utilise aussi la police **Knewave** pour son aspect graffiti. Les polices web nécessitent une connexion internet; les polices de secours sont utilisées si elles ne peuvent pas se charger.

## Modifier les textes

Dans `index.html`, cherchez les textes visibles entre les balises. Le nom `cortophotooo` est utilisé dans l’onglet du navigateur, l’en-tête et le pied de page; le grand titre de la première page est « street photo ». Vous pouvez remplacer « Photographe amateur » ou « Toulouse ». Les liens publics mènent actuellement à Instagram `@corto_photooo` et TikTok `@cortophotooo`; pour les changer, modifiez l’adresse après `href=` et le nom affiché.

## Publier gratuitement le site avec GitHub Pages

GitHub Pages héberge gratuitement les fichiers du site. Il faut un compte GitHub. Le dépôt et les photos seront publics; n’y téléversez aucun mot de passe, document privé ou photo que vous ne souhaitez pas rendre public.

Ces étapes publient le site public. Elles ne rendent pas l’écran admin sécurisé ni ne permettent d’ajouter des photos depuis celui-ci.

1. **Télécharger et décompresser l’archive.** Enregistrez le ZIP sur votre ordinateur, puis ouvrez-le et choisissez **Extraire tout**. Gardez les fichiers et le dossier `images` ensemble.
2. **Créer un dépôt public.** Connectez-vous sur [github.com](https://github.com), cliquez sur **New repository**, donnez-lui un nom court (par exemple `street-photo`), choisissez **Public**, puis cliquez sur **Create repository**.
3. **Envoyer les fichiers.** Dans le dépôt, cliquez sur **Add file → Upload files**. Faites glisser les fichiers extraits et le dossier `images` dans la page. Vérifiez que `index.html` apparaît directement à la racine du dépôt, puis cliquez sur **Commit changes**. N’envoyez pas seulement le ZIP.
4. **Activer le site.** Ouvrez **Settings → Pages**. Dans **Build and deployment**, choisissez **Deploy from a branch**, sélectionnez la branche `main` et le dossier `/ (root)`, puis cliquez sur **Save**.
5. **Ouvrir le lien.** Attendez quelques minutes et actualisez **Settings → Pages**. GitHub y affichera l’adresse publique du site.

### Choisir une adresse courte

Votre nom d’utilisateur GitHub ne change pas quand vous renommez le dépôt. C’est le **nom du dépôt** qui détermine la fin de l’adresse :

- **Dépôt de projet** : un dépôt nommé `street-photo` donne une adresse de la forme `https://VOTRE-PSEUDO.github.io/street-photo/`. Un nom court réduit l’adresse.
- **Dépôt racine, adresse GitHub Pages la plus courte** : le nom du dépôt doit être exactement `VOTRE-PSEUDO.github.io`, en remplaçant par votre nom d’utilisateur GitHub. L’adresse sera `https://VOTRE-PSEUDO.github.io/`, sans nom de projet à la fin.
- **Domaine personnalisé** : une adresse comme `corto-photo.fr` demande généralement l’achat d’un nom de domaine, puis une configuration DNS et une saisie dans **Settings → Pages**. L’achat du domaine est généralement payant; l’hébergement GitHub Pages peut rester gratuit.

Vous pouvez renommer un dépôt existant dans **Settings → General → Repository name**, mais son adresse change. Pour une adresse très courte sur GitHub, le dépôt doit porter le nom exact indiqué dans l’option « dépôt racine ». L’archive ne contient pas de photos personnelles; les galeries seront donc vides jusqu’à ce que des photos soient ajoutées aux fichiers du site.
