# webdegital

Site de l'agence (React + Vite, sans backend).

- `npm install` puis `npm run dev` : http://localhost:5173
- `npm run build` : site prêt à héberger dans `dist/`

À modifier :

- Réalisations : `src/data/projects.js`
- Téléphone, email, WhatsApp, envoi du formulaire : `src/data/site.js`
- Textes : `src/i18n/fr.json`, `en.json`, `ar.json`
- Couleurs : début de `src/styles.css`

## Assistant

Réponses automatiques, sans serveur : textes dans `chat` (`src/i18n/*.json`), mots reconnus dans `src/data/chat-intents.js`.
Pour un vrai modèle d'IA, il faut un petit serveur qui garde la clé d'API ; ne jamais la mettre dans ce code.

## Simulateur de prix

Les prix de `src/data/pricing.js` sont des exemples. Mettre les vrais prix, puis `EXAMPLE_PRICES = false`.
