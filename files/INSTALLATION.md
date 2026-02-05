# 📱 GUIDE D'INSTALLATION - RetroCam

## 🍎 Installation sur iPhone/iPad

### Méthode 1 : Installer comme App Native (Recommandé)

1. **Héberge les fichiers** :
   - Option A : Utilise GitHub Pages (gratuit)
     - Va sur github.com et crée un nouveau repo
     - Upload tous les fichiers RetroCam
     - Active GitHub Pages dans Settings
     - Ton app sera sur : `https://ton-username.github.io/retrocam`
   
   - Option B : Utilise Netlify/Vercel (gratuit)
     - Drag & drop le dossier RetroCam
     - Obtiens ton URL instantanément
   
   - Option C : Héberge localement
     - Installe Python : `python3 -m http.server 8000`
     - Ouvre `http://localhost:8000` sur ton iPhone via le même WiFi

2. **Installe sur iPhone** :
   - Ouvre Safari sur ton iPhone
   - Va sur ton URL (ex: ta page GitHub)
   - Appuie sur le bouton **Partager** (icône ↑)
   - Scroll et sélectionne **"Sur l'écran d'accueil"**
   - Renomme si tu veux et appuie sur **"Ajouter"**
   - 🎉 L'app apparaît sur ton écran d'accueil comme une vraie app !

### Caractéristiques de l'app installée :
- ✅ Icône sur l'écran d'accueil
- ✅ Lance en plein écran (sans barre Safari)
- ✅ Fonctionne hors ligne
- ✅ Accès rapide depuis ton iPhone

---

## 🤖 Installation sur Android

1. **Héberge les fichiers** (même méthodes qu'iPhone ci-dessus)

2. **Installe sur Android** :
   - Ouvre Chrome sur ton Android
   - Va sur ton URL
   - Appuie sur le menu (⋮) en haut à droite
   - Sélectionne **"Ajouter à l'écran d'accueil"**
   - Confirme l'installation
   - 🎉 L'app est installée !

---

## 💻 Utilisation sur PC/Mac

### Option 1 : Utilisation locale (Sans hébergement)

1. **Télécharge** tous les fichiers RetroCam
2. **Double-clique** sur `index.html`
3. L'app s'ouvre dans ton navigateur !

### Option 2 : Serveur local

```bash
# Avec Python (déjà installé sur Mac)
cd /chemin/vers/RetroCam
python3 -m http.server 8000

# Ouvre ensuite : http://localhost:8000
```

---

## 🌐 Hébergement Gratuit Rapide

### GitHub Pages (Le plus simple)

1. **Crée un compte** sur github.com (gratuit)
2. **Nouveau Repository** → Nomme-le "retrocam"
3. **Upload files** → Drag & drop TOUS les fichiers
4. **Settings** → Pages → Source: "main branch"
5. Attends 1-2 minutes
6. Ton app est en ligne sur : `https://ton-username.github.io/retrocam` 🎉

### Netlify (Ultra rapide)

1. Va sur netlify.com
2. Drag & drop ton dossier RetroCam
3. Obtiens ton URL instantanément !
4. Partage : `https://ton-app.netlify.app`

---

## 📱 Partage avec des amis

Une fois hébergée, tes amis peuvent :
1. Ouvrir le lien sur leur téléphone
2. Installer l'app en 2 clics (méthode iPhone/Android)
3. Utiliser RetroCam sans téléchargement App Store !

---

## ⚡ Démarrage Rapide (Test Local)

Si tu veux juste tester rapidement :

### Mac/Linux :
```bash
cd /chemin/vers/RetroCam
python3 -m http.server 8000
# Ouvre http://localhost:8000
```

### Windows :
```bash
cd C:\chemin\vers\RetroCam
python -m http.server 8000
# Ouvre http://localhost:8000
```

---

## 🔧 Résolution de problèmes

### La caméra ne fonctionne pas ?
- Vérifie les permissions dans les paramètres du navigateur
- Sur iPhone : Paramètres → Safari → Caméra → Autoriser
- L'app DOIT être en HTTPS pour iPhone (sauf localhost)

### L'app ne s'installe pas sur iPhone ?
- Utilise UNIQUEMENT Safari (pas Chrome)
- Assure-toi d'avoir iOS 13+ minimum

### Les filtres sont lents ?
- Normal sur vieux téléphones
- Les effets Game Boy et Thermal sont plus gourmands
- Réduis la résolution de la caméra dans le code si besoin

---

## 🎯 Prêt à commencer ?

1. **Choisis** ta méthode d'hébergement (GitHub Pages recommandé)
2. **Upload** les fichiers
3. **Installe** l'app sur ton téléphone
4. **Profite** de 19 filtres vintage ! 📸✨

---

## 💡 Conseil Pro

Pour la meilleure expérience :
- Héberge sur GitHub Pages (gratuit + HTTPS)
- Installe comme app native sur ton iPhone
- Partage le lien à tes amis !

Besoin d'aide ? Tous les fichiers sont déjà configurés et prêts à l'emploi ! 🚀
