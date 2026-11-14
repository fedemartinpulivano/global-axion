# Global Axion — Landing 2.0

Next.js 15 + Tailwind CSS 4 + Framer Motion.

## Correr local
```bash
npm install
npm run dev
```

## Deploy a Vercel (1 comando)
```bash
npx vercel deploy --prod
```
(te pide login la primera vez, después importa el proyecto solo)

## Dónde tocar cada cosa
- **Contenido de los 7 servicios y contacto:** `lib/data.js` (todo sale de ahí)
- **Colores y fuentes:** `app/globals.css` (bloque @theme)
- **Número de WhatsApp:** `CONTACTO.whatsapp` en `lib/data.js`
- **Secciones:** `components/` (Hero, QueHacemos, Servicios, Objetivos, Contacto, Footer)
