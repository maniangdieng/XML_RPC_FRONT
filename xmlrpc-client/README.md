# 📡 Client Next.js — Serveur XML-RPC Java

Interface web pour gérer les personnes via le serveur XML-RPC Java (TP3 - M1 UASZ).

---

## 🗂 Structure du projet

```
xmlrpc-client/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── personnes/
│   │   │       ├── route.ts          ← GET (lister) + POST (ajouter)
│   │   │       └── [id]/route.ts     ← GET, PUT, DELETE par ID
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx                  ← Interface principale
│   ├── components/
│   │   ├── PersonneForm.tsx          ← Formulaire ajout/modification
│   │   ├── Toast.tsx                 ← Notifications
│   │   └── ConfirmDialog.tsx         ← Confirmation suppression
│   └── lib/
│       ├── types.ts                  ← Interfaces TypeScript
│       └── api.ts                    ← Appels vers les routes Next.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## ✅ Prérequis

- **Node.js** ≥ 18 → https://nodejs.org
- **Java** ≥ 17 (pour le backend)
- **Maven** (pour le backend)

---

## 🚀 Démarrage — Backend Java

### 1. Compiler le projet Java

```bash
cd chemin/vers/XML-RPC
mvn compile
```

### 2. Lancer le serveur RPC

```bash
mvn exec:java -Dexec.mainClass="sn.uasz.m1.tp3.services.ServeurRPC"
```

Ou depuis IntelliJ IDEA : clic droit sur `ServeurRPC.java` → **Run**

✅ Le serveur écoute sur **http://localhost:8080**

---

## 🌐 Démarrage — Frontend Next.js

### 1. Installer les dépendances

```bash
cd xmlrpc-client
npm install
```

### 2. Lancer en développement

```bash
npm run dev
```

### 3. Ouvrir dans le navigateur

```
http://localhost:3000
```

---

## ⚙️ Comment ça fonctionne

```
Navigateur (React)
    ↓  fetch("/api/personnes")
Routes Next.js (src/app/api/)   ← proxy côté serveur
    ↓  xmlrpc.createClient(...)
Serveur Java XML-RPC (port 8080)
    ↓  personne.listerPersonne()
PersonneServices.java
```

> **Pourquoi un proxy ?**  
> Le navigateur ne peut pas appeler directement le protocole XML-RPC (binaire custom).  
> Les routes `/api/` de Next.js tournent côté serveur (Node.js) et utilisent le package `xmlrpc` pour traduire les appels HTTP REST → XML-RPC.

---

## 🎮 Fonctionnalités de l'interface

| Action | Description |
|--------|-------------|
| **Lister** | Affichage automatique de toutes les personnes au chargement |
| **Ajouter** | Bouton "Ajouter" → formulaire → `personne.ajouterPersonne()` |
| **Modifier** | Icône crayon → formulaire pré-rempli → `personne.modifier()` |
| **Supprimer** | Icône poubelle → confirmation → `personne.supprimer()` |
| **Rechercher** | Filtre local en temps réel (nom, prénom, adresse, téléphone) |
| **Actualiser** | Bouton rafraîchissement → `personne.listerPersonne()` |

---

## 🐞 Dépannage

### "Serveur hors ligne" affiché dans l'interface
- Vérifiez que `ServeurRPC.java` est lancé et écoute sur le port 8080
- Vérifiez qu'aucun pare-feu ne bloque le port 8080

### Erreur CORS
- Non applicable ici : les appels XML-RPC se font côté serveur Node.js, pas depuis le navigateur.

### `npm install` échoue
- Vérifiez votre version de Node.js : `node --version` (doit être ≥ 18)

### Port 3000 déjà utilisé
```bash
npm run dev -- -p 3001
```

---

## 🏗 Build pour la production

```bash
npm run build
npm run start
```

---

## 📦 Dépendances principales

| Package | Rôle |
|---------|------|
| `next` | Framework React full-stack |
| `xmlrpc` | Client XML-RPC pour Node.js |
| `lucide-react` | Icônes |
| `tailwindcss` | Utilitaires CSS |

---

*Université Assane Seck de Ziguinchor — M1 Informatique — TP3 XML-RPC*
