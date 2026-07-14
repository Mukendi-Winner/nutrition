# Nutrition Assistant

Application React + Vite avec:
- une interface de chat texte sur une page dédiée
- un assistant vocal
- un backend Express qui fait du RAG local sur le contenu nutritionnel

## Lancer en local

```bash
npm install
cp .env.example .env
cp backend/.env.example backend/.env
```

Puis:

```bash
npm run dev
```

Et dans un autre terminal:

```bash
cd backend
npm install
npm start
```

## Déploiement

### Frontend sur Netlify

1. Crée un nouveau site Netlify à partir du dépôt.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Ajoute la variable d’environnement suivante dans Netlify:
   - `VITE_BACKEND_URL=https://your-backend.onrender.com`

Le fichier `netlify.toml` gère déjà la redirection SPA vers `index.html`.

### Backend sur Render

1. Crée un nouveau Web Service sur Render depuis le dossier `backend`.
2. Build command: `npm install`
3. Start command: `npm start`
4. Ajoute les variables d’environnement:
   - `GEMINI_API_KEY`
   - `FRONTEND_ORIGINS=https://your-site.netlify.app`
   - `GEMINI_MODEL=gemini-2.5-flash`
   - `GEMINI_LIVE_MODEL=gemini-3.1-flash-live-preview`

Le fichier `render.yaml` peut servir de base pour le service Render.

## Points importants

- En production, le frontend a besoin d’une URL de backend absolue via `VITE_BACKEND_URL`.
- Le backend autorise seulement les origines listées dans `FRONTEND_ORIGINS`.
- Si tu changes ton domaine Netlify, pense à mettre à jour `FRONTEND_ORIGINS` sur Render.

## Vérification locale

```bash
npm run lint
npm run build
```
