#!/bin/bash
# Script d'installation automatique pour le portfolio

echo "🚀 Installation du Portfolio Achraf"
echo "=================================="

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez l'installer depuis https://nodejs.org"
    exit 1
fi

echo "✅ Node.js détecté: $(node --version)"

# Vérifier npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé"
    exit 1
fi

echo "✅ npm détecté: $(npm --version)"

# Installer les dépendances
echo "📦 Installation des dépendances..."
npm install

# Vérifier l'installation de Tailwind
echo "🎨 Vérification de Tailwind CSS..."
if ! npm list tailwindcss &> /dev/null; then
    echo "⚠️  Tailwind CSS manquant, installation..."
    npm install -D tailwindcss@3.4.0 postcss autoprefixer
fi

echo "✅ Installation terminée !"
echo ""
echo "🚀 Pour lancer le portfolio :"
echo "   npm run dev"
echo ""
echo "🌐 Puis ouvrez : http://localhost:5173"
