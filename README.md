# rac-mart.com

Sitio personal de Rafael A. Castillo Martínez. Una página en Astro, español en `/` e inglés en `/en/`.

## Local

```bash
cp .env.example .env
npm install
npm run dev
```

`PUBLIC_SUPABASE_URL` y `PUBLIC_SUPABASE_ANON_KEY` salen del proyecto Supabase `racmart`. Sin ellas el sitio abre y el formulario pide el correo directo.

## Deploy

Push a `main`. GitHub Actions hace `vercel pull`, `vercel build --prod` y `vercel deploy --prebuilt --prod`.
