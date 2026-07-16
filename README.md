# Conférence Product Management 2026 — Site d'inscription

Site statique (HTML / CSS / JS) présentant la conférence et permettant l'inscription
via un formulaire. Déployé automatiquement sur Vercel à chaque `push`.

## Structure

| Fichier | Rôle |
|---------|------|
| `index.html` | Page unique du site (hero, programme, formulaire) |
| `style.css` | Styles |
| `script.js` | Envoi du formulaire d'inscription (Formspree) |

## Développement local

Aucune dépendance ni build : il suffit d'ouvrir `index.html` dans un navigateur.
Pour un rendu plus fidèle (chemins relatifs), on peut lancer un petit serveur :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Formulaire d'inscription

Le formulaire utilise [Formspree](https://formspree.io). Remplacez `VOTRE_ID_FORMSPREE`
dans l'attribut `action` du `<form>` (`index.html`) par l'identifiant de votre formulaire.

## Déploiement

Le site est hébergé sur [Vercel](https://vercel.com). Chaque `push` sur la branche
principale déclenche un déploiement automatique.
