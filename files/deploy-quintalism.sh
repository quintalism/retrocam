#!/bin/bash

# 🚀 Script de déploiement RetroCam pour quintalism
# Exécute ce script dans le dossier RetroCam

echo "🎬 RetroCam - Déploiement sur quintalism.github.io"
echo "=================================================="
echo ""

# Vérifier si git est installé
if ! command -v git &> /dev/null; then
    echo "❌ Git n'est pas installé."
    echo "   Installe-le : https://git-scm.com/"
    echo ""
    echo "💡 OU utilise la méthode manuelle dans QUICK-START.md"
    exit 1
fi

echo "✅ Git détecté"
echo ""

echo "📋 AVANT DE CONTINUER :"
echo "   1. Va sur https://github.com/quintalism"
echo "   2. Clique 'New repository'"
echo "   3. Nom: retrocam"
echo "   4. Public ✓"
echo "   5. Create repository"
echo ""
read -p "✓ Repository créé ? (Entrée pour continuer...)"

echo ""
echo "🚀 Initialisation du projet..."

# Initialiser Git si pas déjà fait
if [ ! -d .git ]; then
    git init
fi

# Configurer Git (si pas configuré)
git config user.name "quintalism" 2>/dev/null || true
git config user.email "ton-email@example.com" 2>/dev/null || true

# Ajouter tous les fichiers
git add .
git commit -m "🎉 RetroCam - App de filtres vintage avec 19 effets" 2>/dev/null || git commit --amend -m "🎉 RetroCam - App de filtres vintage avec 19 effets"

# Ajouter le remote
git branch -M main
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/quintalism/retrocam.git"

echo ""
echo "📤 Upload vers GitHub..."
echo "   (Connexion requise la première fois)"
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ UPLOAD RÉUSSI !"
    echo ""
    echo "⚙️  DERNIÈRE ÉTAPE :"
    echo "   1. Va sur : https://github.com/quintalism/retrocam"
    echo "   2. Clique 'Settings'"
    echo "   3. Menu gauche : 'Pages'"
    echo "   4. Source : Sélectionne 'main'"
    echo "   5. Save"
    echo ""
    echo "⏱️  Attends 2-3 minutes..."
    echo ""
    echo "✨ TON APP SERA EN LIGNE SUR :"
    echo "   👉 https://quintalism.github.io/retrocam"
    echo ""
    echo "📱 INSTALLATION SUR IPHONE :"
    echo "   1. Ouvre le lien dans Safari"
    echo "   2. Partager (↑) → 'Sur l'écran d'accueil'"
    echo "   3. Profite de tes 19 filtres vintage ! 🎉"
    echo ""
else
    echo ""
    echo "❌ Erreur lors de l'upload"
    echo ""
    echo "💡 SOLUTIONS :"
    echo "   1. Vérifie que le repo existe sur GitHub"
    echo "   2. Utilise la méthode manuelle (drag & drop) : voir QUICK-START.md"
    echo "   3. Authentifie-toi avec : gh auth login"
    echo ""
fi
