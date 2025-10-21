@echo off
REM Script d'installation automatique pour le portfolio (Windows)

echo 🚀 Installation du Portfolio Achraf
echo ==================================

REM Vérifier Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js n'est pas installé. Veuillez l'installer depuis https://nodejs.org
    pause
    exit /b 1
)

echo ✅ Node.js détecté
node --version

REM Vérifier npm
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm n'est pas installé
    pause
    exit /b 1
)

echo ✅ npm détecté
npm --version

REM Installer les dépendances
echo 📦 Installation des dépendances...
npm install

REM Vérifier l'installation de Tailwind
echo 🎨 Vérification de Tailwind CSS...
npm list tailwindcss >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️  Tailwind CSS manquant, installation...
    npm install -D tailwindcss@3.4.0 postcss autoprefixer
)

echo ✅ Installation terminée !
echo.
echo 🚀 Pour lancer le portfolio :
echo    npm run dev
echo.
echo 🌐 Puis ouvrez : http://localhost:5173
pause
