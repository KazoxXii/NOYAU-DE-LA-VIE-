# Le Noyau de la Vie — Site vitrine

Site vitrine professionnel pour **Le Noyau de la Vie** — accompagnement à la périnatalité et à la parentalité, du désir d'enfant au post-partum.

---

## 📁 Structure du projet

```
├── index.html            # Page principale (one-page, tout le contenu)
├── mentions-legales.html  # Mentions légales (à personnaliser)
├── cgv.html               # Conditions générales de vente (à faire relire)
├── css/
│   └── styles.css         # Design system, composants, animations
├── js/
│   └── main.js            # Menu, apparitions, FAQ, compteurs, formulaire
└── images/                # 👉 déposez vos photos ici (voir plus bas)
```

**Stack :** HTML5 + Tailwind CSS (CDN, configuré avec votre palette) + JavaScript vanilla.
Aucun build, aucune dépendance à installer. Vous ouvrez `index.html`, ça marche.

---

## ⚡ Démarrage rapide

```bash
# Ouvrir le site en local
open index.html

# Ou lancer un petit serveur local (recommandé pour tester les images)
python3 -m http.server 8000
# puis → http://localhost:8000
```

---

## 🖼️ 1. Ajoutez vos photos

Le site est livré avec des **placeholders dessinés en CSS** (l'arche terracotta et le portrait
à dégradé) : il est joli même sans photo. Pour les remplacer, déposez simplement ces fichiers
dans le dossier `images/` :

| Fichier attendu    | Usage                                | Recommandation                                   |
| ------------------ | ------------------------------------ | ------------------------------------------------ |
| `images/hero.jpg`  | Visuel principal du hero             | Vertical (4/5), lumière naturelle, tons chauds   |
| `images/portrait.jpg` | Portrait dans la section « À propos » | Vertical (4/5), regard caméra, cadre chaleureux |

> Si le fichier est absent, une image de repli s'affiche automatiquement (aucune erreur visible
> pour la visiteuse). Pour changer de photo : remplacez juste le fichier, rien d'autre à toucher.

---

## ✏️ 2. Les éléments à personnaliser avant mise en ligne

Cherchez et remplacez ces éléments (ils sont volontairement des repères) :

| Élément | Où | Exemple |
|---|---|---|
| **Calendly** | `index.html` → bloc « Réserver directement un créneau » | `https://calendly.com/votre-calendly` |
| **E-mail** | `index.html` (contact + footer) | `bonjour@le-noyau-de-la-vie.fr` |
| **Téléphone** | `index.html` (contact + footer) | `06 00 00 00 00` |
| **Adresse du cabinet** | `index.html` → section Contact | Lyon, etc. |
| **Chiffres clés** | `index.html` → section Témoignages (`300+`, `8 ans`, `4,9/5`) | vos vrais chiffres |
| **Témoignages** | `index.html` → 3 cartes de témoignages | vos vrais retours clients |
| **Tarifs** | `index.html` → section Tarifs | vos prix réels |
| **Nom de la praticienne** | `index.html` → section À propos | votre parcours réel |
| **Crédit d'impôt 50 %** | `index.html` (tarifs + FAQ) | **à vérifier** selon votre situation URSSAF |
| **Mentions légales / CGV** | `mentions-legales.html`, `cgv.html` | SIRET, hébergeur, médiateur… |

> ⚠️ Les mentions légales et les CGV contiennent des champs entre `[crochets]` à compléter,
> et les CGV doivent être **relues par un professionnel du droit** avant diffusion.

---

## 📬 3. Brancher le formulaire de contact

Le formulaire valide les champs côté client et affiche un message de confirmation.
Pour l'envoi réel, ouvrez `js/main.js`, section *7. Formulaire de contact*, et :

1. Décommentez le bloc `fetch(...)` (balises `/* ... */` à retirer),
2. Remplacez `https://formspree.io/f/VOTRE_ID` par votre endpoint,
3. Supprimez les 3 lignes de la « version de démonstration » juste en dessous.

**Options gratuites et sans backend :**
- **Formspree** → `https://formspree.io/f/XXXXXXX` (50 envois/mois)
- **Netlify Forms** → ajoutez `data-netlify="true"` sur le `<form>` et déployez sur Netlify
- **Getform**, **Web3Forms**, ou votre propre serveur

---

## 🌐 4. Mise en ligne

Le site est 100 % statique : n'importe quel hébergement convient.

### Option A — Netlify (la plus simple, gratuite)
1. Allez sur [netlify.com](https://www.netlify.com) → *Add new site* → *Deploy manually*
2. Glissez-déposez tout le dossier du projet
3. C'est en ligne. Domaine personnalisable dans *Domain settings*

### Option B — Vercel
```bash
npm i -g vercel
vercel --prod
```

### Option C — GitHub Pages
```bash
git init
git add .
git commit -m "Site Le Noyau de la Vie"
git remote add origin https://github.com/VOTRE_COMPTE/noyau-de-la-vie.git
git push -u origin main
# → Settings → Pages → Branch : main
```

### Option D — OVH / hébergeur classique (FTP)
Uploadez tout le dossier via l'FTP ou le gestionnaire de fichiers de votre hébergeur,
à la racine du domaine (ou dans `www/` / `public_html/`).

**Après la mise en ligne :** pensez à
- mettre à jour la balise `<link rel="canonical" href="...">` et `og:image` dans `index.html`,
- soumettre le sitemap sur [Google Search Console](https://search.google.com/search-console),
- créer un fichier `robots.txt` + `sitemap.xml` si vous voulez pousser le SEO.

---

## 🔍 SEO intégré

- `<title>` et `meta description` optimisés et uniques
- Hiarchie Hn respectée : un seul `h1`, puis `h2` par section, `h3` par carte
- Balises Open Graph pour les partages réseaux sociaux
- `alt` descriptifs sur toutes les images
- HTML sémantique : `<header>`, `<main>`, `<section>`, `<footer>`, `<article>`, `<figure>`
- Contenu textuel riche (pas de contenu caché dans les images)

### Mots-clés visés
`accompagnement périnatalité`, `préparation naissance`, `post-partum`, `désir d'enfant`,
`accompagnement grossesse`, `parentalité Lyon` (à adapter à votre ville).

---

## ♿ Accessibilité

- Contrastes vérifiés (texte brun `#3F2E2A` sur crème : ratio > 13:1 ; boutons : > 4,5:1)
- Lien d'évitement *« Aller au contenu principal »*
- Navigation clavier complète avec anneau de focus visible
- Menu mobile : `aria-expanded`, fermeture par `Échap`, focus restitué
- FAQ : accordéon natif `<details>`, utilisable au clavier et au lecteur d'écran
- Formulaire : `<label>` explicites pour chaque champ, messages d'erreur liés, `aria-live`
- `prefers-reduced-motion` respecté (animations coupées si demandé par le système)
- Sans JavaScript, tout le contenu reste visible

---

## 🎨 Personnalisation de la palette

Dans `index.html`, bloquer `tailwind.config` :

```js
colors: {
  terra: { DEFAULT: '#C47A6B', deep: '#A85F4E', ... }, // terracotta
  cream: { DEFAULT: '#F5EDE6', light: '#FBF7F3', ... }, // beige crème
  sage:  { DEFAULT: '#8A9A7B', deep: '#5F6E54', ... }, // vert sauge
  ink:   { DEFAULT: '#3F2E2A', soft: '#6B5751', ... }, // brun texte
}
```

Mêmes valeurs dans `css/styles.css` → bloc `:root` (les deux doivent rester synchronisées).

**Typographies :** *Fraunces* (titres, serif doux et chaleureux) + *Karla* (corps, sans-serif lisible).

---

## 📌 Pour aller plus loin

- Passer Tailwind CDN → build local ([tailwindcss.com](https://tailwindcss.com)) si le trafic
  devient important : le CDN est parfait pour un site vitrine, mais non optimisé pour la prod.
- Ajouter un `sitemap.xml` et un `robots.txt`.
- Brancher Google Analytics / Matomo si vous souhaitez des statistiques.
- Prévoir une page blog pour le référencement long terme (conseils grossesse, post-partum…).
