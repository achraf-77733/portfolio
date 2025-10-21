# 📋 Guide d'Installation - Portfolio Achraf

## 🎯 Installation Rapide

### **Windows :**
1. Double-cliquez sur `install.bat`
2. Suivez les instructions à l'écran

### **Mac/Linux :**
```bash
chmod +x install.sh
./install.sh
```

---

## 🔧 Installation Manuelle

### **1. Prérequis**
- **Node.js** 16+ : [Télécharger](https://nodejs.org)
- **npm** (inclus avec Node.js)

### **2. Vérification**
```bash
node --version    # Doit afficher v16+ ou plus récent
npm --version     # Doit afficher la version npm
```

### **3. Installation**
```bash
# Cloner ou copier le projet
cd portfolio

# Installer les dépendances
npm install

# Si Tailwind ne fonctionne pas :
npm install -D tailwindcss@3.4.0 postcss autoprefixer
```

### **4. Lancement**
```bash
npm run dev
```

### **5. Accès**
Ouvrez : `http://localhost:5173`

---

## 🐛 Résolution de Problèmes

### **Erreur "Cannot find module"**
```bash
rm -rf node_modules package-lock.json
npm install
```

### **Tailwind CSS ne fonctionne pas**
```bash
npm uninstall tailwindcss postcss autoprefixer
npm install -D tailwindcss@3.4.0 postcss autoprefixer
```

### **Port déjà utilisé**
Le serveur utilisera automatiquement le port suivant (5174, 5175, etc.)

### **Erreur PostCSS**
```bash
# Vérifiez que postcss.config.js existe et contient :
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

---

## 📁 Structure du Projet
```
portfolio/
├── src/
│   ├── components/     # Composants React
│   ├── data/          # Données (projets, expérience, compétences)
│   ├── App.jsx        # Composant principal
│   └── index.css      # Styles Tailwind
├── public/            # Fichiers statiques
├── package.json       # Dépendances
├── tailwind.config.js # Configuration Tailwind
├── postcss.config.js  # Configuration PostCSS
├── vite.config.js     # Configuration Vite
└── index.html         # Page HTML principale
```

---

## 🎨 Personnalisation

### **Modifier vos données :**
- `src/data/projectsData.js` - Vos projets
- `src/data/experienceData.js` - Votre parcours
- `src/data/skillsData.js` - Vos compétences

### **Changer les couleurs :**
Modifiez `tailwind.config.js` :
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

---

## 🚀 Déploiement

### **Vercel (Recommandé)**
1. Connectez votre repo GitHub à Vercel
2. Déploiement automatique

### **Netlify**
1. `npm run build`
2. Uploadez le dossier `dist`

### **GitHub Pages**
```bash
npm install --save-dev gh-pages
npm run build
npm run deploy
```

---

## 📞 Support

Si vous rencontrez des problèmes :
1. Vérifiez que Node.js est installé
2. Supprimez `node_modules` et réinstallez
3. Vérifiez les versions des packages
4. Consultez les logs d'erreur dans le terminal

---

**Fait avec ❤️ par Achraf**
