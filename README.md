# Portfolio Professionnel - Achraf

Un portfolio moderne et responsive développé avec React, Tailwind CSS et Framer Motion.

## 🚀 Fonctionnalités

- **Design moderne et responsive** - Interface adaptée à tous les écrans
- **Animations fluides** - Utilisation de Framer Motion pour des transitions élégantes
- **Navigation intuitive** - Menu de navigation fixe avec scroll smooth
- **Sections complètes** :
  - Hero Section avec présentation personnelle
  - Galerie de projets avec filtres
  - Timeline d'expérience professionnelle
  - Compétences avec barres de progression
  - Formulaire de contact fonctionnel
- **Optimisé SEO** - Meta tags et structure sémantique

## 🛠️ Technologies utilisées

- **React 18** - Framework JavaScript
- **Vite** - Build tool rapide
- **Tailwind CSS** - Framework CSS utility-first
- **Framer Motion** - Bibliothèque d'animations
- **Lucide React** - Icônes modernes
- **Google Fonts** - Police Inter

## 📦 Installation

1. Clonez le repository :
```bash
git clone <votre-repo>
cd portfolio
```

2. Installez les dépendances :
```bash
npm install
```

3. Lancez le serveur de développement :
```bash
npm run dev
```

4. Ouvrez [http://localhost:5173](http://localhost:5173) dans votre navigateur

## 🎨 Personnalisation

### Modifier les données personnelles

1. **Projets** : Éditez `src/data/projectsData.js`
2. **Expérience** : Modifiez `src/data/experienceData.js`
3. **Compétences** : Ajustez `src/data/skillsData.js`

### Changer les couleurs

Modifiez les couleurs dans `tailwind.config.js` :
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Vos couleurs personnalisées
      }
    }
  }
}
```

### Ajouter votre photo

Remplacez l'avatar dans `src/components/Hero.jsx` :
```jsx
<div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center">
  <img src="/votre-photo.jpg" alt="Votre nom" className="w-full h-full rounded-full object-cover" />
</div>
```

## 📱 Responsive Design

Le portfolio est entièrement responsive avec :
- **Mobile First** - Design optimisé pour mobile
- **Breakpoints** - Adaptations pour tablette et desktop
- **Navigation mobile** - Menu hamburger pour petits écrans
- **Grilles flexibles** - Layouts qui s'adaptent automatiquement

## 🚀 Déploiement

### Vercel (Recommandé)
1. Connectez votre repository GitHub à Vercel
2. Vercel détectera automatiquement Vite
3. Le déploiement se fera automatiquement

### Netlify
1. Build le projet : `npm run build`
2. Uploadez le dossier `dist` sur Netlify

### GitHub Pages
1. Installez `gh-pages` : `npm install --save-dev gh-pages`
2. Ajoutez dans `package.json` :
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Déployez : `npm run deploy`

## 📄 Structure du projet

```
portfolio/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Navigation.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Experience.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── projectsData.js
│   │   ├── experienceData.js
│   │   └── skillsData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. Fork le projet
2. Créer une branche pour votre feature
3. Commit vos changements
4. Push vers la branche
5. Ouvrir une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Contact

- **Email** : achraf@example.com
- **LinkedIn** : [linkedin.com/in/username](https://linkedin.com/in/username)
- **GitHub** : [github.com/username](https://github.com/username)

---

Fait avec ❤️ par Achraf