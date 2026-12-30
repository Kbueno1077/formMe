# FormMe

FormMe is a SvelteKit form builder.

## Run locally

From the project directory, run:

```bash
npm ci --legacy-peer-deps
npm run dev -- --open
```

Vite opens http://localhost:5173 by default. The install flag is needed because this project pairs Svelte 5 with Skeleton 2, which declares a Svelte 3 or 4 peer dependency.

You can build and preview forms, use templates, and import or export JSON without Firebase. To publish, find, or submit shared forms, copy [`.env.example`](.env.example) to `.env`, enter the web app configuration from your Firebase project, and restart Vite. Set up Firestore in that project. If you use submission emails, also set the Gmail SMTP account and its app password.

## Production build

```bash
npm run build
npm run preview
```
