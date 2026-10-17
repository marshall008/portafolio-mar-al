# Portafoli de Marçal Garcia

Web de portafoli per a diseny gràfic, construïda amb **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4**, contingut en fitxers (sense base de dades ni panell d'administració) i formulari de contacte per email amb **Resend**.

Idiomes: **català (per defecte)**, castellà i anglès, a `/ca`, `/es`, `/en`.

## Per què aquest stack

- **Next.js**: renderitza les pàgines com HTML estàtic en build (ràpid, bo per SEO) i permet una API route senzilla per al formulari de contacte, tot en un sol projecte.
- **Contingut en fitxers** (`content/{locale}/...`): JSON per a "Sobre mi" i eines, Markdown amb frontmatter per als projectes. Sense base de dades: només edites un fitxer i fas `git push` (o puges el canvi a Vercel).
- **Tailwind CSS v4**: els tokens de disseny (colors, tipografies, espaiats) del prototip de Stitch es defineixen una vegada a `app/globals.css` i s'utilitzen a tot arreu.
- **Resend**: el servei d'enviament d'emails més senzill d'integrar amb Next.js (una crida, sense SMTP a configurar).

## Estructura de contingut

```
content/
  ca/                 ← català (idioma principal)
    about.json
    tools.json
    projects/
      just-cat.md
  es/                 ← castellà (mateixa estructura)
  en/                 ← anglès (mateixa estructura)
```

### Editar "Sobre mi" (`content/{locale}/about.json`)

```json
{
  "name": "Marçal Garcia",
  "role": "Dissenyador Gràfic",
  "taglineLines": ["Idees", "Fetes", "Forma."],
  "bio": "...",
  "location": "Catalunya / Remot",
  "email": "marcalgarciapallares@gmail.com",
  "cta": "Veure treballs",
  "pillarsLead": "Dissenyo amb",
  "pillars": [{ "title": "Estratègia", "body": "..." }],
  "social": { "instagram": "https://instagram.com/mviisualss" }
}
```

Recorda editar-ho **als tres idiomes** (`ca`, `es`, `en`) si vols que els textos coincideixin.

### Editar les eines (`content/{locale}/tools.json`)

Una llista simple de noms:

```json
["Illustrator", "Photoshop", "InDesign", "Figma", "Claude Code"]
```

### Afegir o editar un projecte

Crea un fitxer `.md` nou dins `content/{locale}/projects/` (un per idioma, mateix nom de fitxer = mateix `slug`). Exemple:

```markdown
---
title: "Nom del projecte"
category: "Identitat de Marca"
tags: ["Brand Identity", "Print"]
coverImage: "/images/projects/el-teu-fitxer.svg"
year: 2025
client: "Nom del client"
order: 4
summary: "Una frase curta que resumeix el projecte."
gallery:
  - src: "/images/projects/el-teu-projecte/imatge-1.jpg"
    caption: "Descripció opcional"
  - src: "/images/projects/el-teu-projecte/imatge-2.jpg"
---

## El repte
...

## La solució
...

## Resultat
...
```

- `order` controla la posició (més baix, més amunt).
- `coverImage` ha d'apuntar a una imatge dins `public/images/projects/` (JPG/PNG/WebP funcionen igual que els SVG d'exemple).
- El cos del Markdown (des de `## El repte`) es mostra a la pàgina de detall del projecte.
- **Important**: crea el mateix fitxer (mateix nom) a `ca/`, `es/` i `en/` amb el contingut traduït, si vols que el projecte aparegui en els tres idiomes.

### Imatges

Les imatges de projectes actuals (`public/images/projects/*.svg`) són **marcadors de posició** (formes abstractes de color). Substitueix-les per fotos reals dels teus projectes — Next.js les optimitza i redimensiona automàticament (`next/image`), no cal que ho facis a mà. Recomanat: JPG/WebP de com a màxim ~2000px d'ample.

## Formulari de contacte (Resend)

1. Crea un compte gratuït a [resend.com](https://resend.com).
2. Genera una **API key** al dashboard de Resend.
3. Copia `.env.example` a `.env.local` i omple:

```bash
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_TO_EMAIL=marcalgarciapallares@gmail.com
CONTACT_FROM_EMAIL="Portafolio <onboarding@resend.dev>"
```

- `CONTACT_TO_EMAIL`: on reps els missatges del formulari.
- `CONTACT_FROM_EMAIL`: amb `onboarding@resend.dev` (el remitent de prova de Resend) ja pots enviar sense verificar cap domini. Per a producció, es recomana verificar el teu propi domini a Resend i utilitzar-lo aquí (millor entregabilitat, no cau a spam).
- Els emails de notificació s'envien sempre en català (l'idioma del propietari), independentment de l'idioma que utilitzi el visitant del formulari.

## Seguretat

El lloc no té login ni base de dades, així que la superfície d'atac real és el hosting i el formulari de contacte. El que hi ha implementat:

- **Capçaleres de seguretat** (`next.config.ts`): Content-Security-Policy, `X-Frame-Options: DENY` (evita que et clonin el lloc dins un iframe), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, i s'oculta la capçalera `X-Powered-By`.
- **Formulari de contacte**: validació estricta al servidor (no només al client), límit de longitud per camp, camp *honeypot* ocult (`company`) que descarta bots sense que ho notin, comprovació de l'`Origin` de la petició, i un límit de peticions per IP (8 cada 10 minuts) per evitar spam massiu.
- **Sense filtració de dades**: les dades del formulari només s'envien per email (Resend) a `CONTACT_TO_EMAIL` — no es guarden en cap base de dades ni fitxer del servidor. Els errors que veu l'usuari són sempre missatges genèrics; els detalls tècnics només es registren als logs del servidor (`console.error`), mai es retornen al navegador.
- **Secrets**: `RESEND_API_KEY` i la resta de variables d'entorn només s'utilitzen al servidor (mai al codi que arriba al navegador) i `.env.local` està exclòs de git.
- **Dependències**: `npm audit` sense vulnerabilitats conegudes en el moment de publicar.

**Límits honestos d'això:**
- El límit de peticions és en memòria del procés Node — funciona bé en un sol servidor (Vercel amb poc trànsit), però no és perfecte en desplegaments amb múltiples instàncies simultànies. Si el lloc rep spam sostingut, la solució real seria afegir un captcha (ex: Cloudflare Turnstile) al formulari.
- Cap mesura de seguretat és infal·lible al 100%; això redueix dràsticament els vectors d'abús més habituals (bots de spam, clonatge via iframe, fugues accidentals de dades tècniques), no és una garantia absoluta.

## Desenvolupament local

```bash
npm install
npm run dev
```

Obre `http://localhost:3000` (redirigeix automàticament a `/ca`).

## Publicar la web (Vercel)

Recomanació: **Vercel**, gratuït per a aquest ús, integració nativa amb Next.js.

1. Puja aquest projecte a un repositori de GitHub.
2. Vés a [vercel.com](https://vercel.com) → "New Project" → importa el repositori.
3. Afegeix les variables d'entorn (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) a la configuració del projecte a Vercel (Settings → Environment Variables).
4. Deploy. Cada `git push` a `main` publica automàticament la nova versió.

### Domini propi

- Compra un domini (Namecheap, Google Domains/Squarespace, o el mateix Vercel venen dominis `.com`/`.es` per uns 10-15€/any).
- A Vercel: Settings → Domains → afegeix el teu domini i segueix les instruccions per apuntar els DNS (Vercel t'ho guia pas a pas).
- El certificat SSL (https) es configura automàticament, gratis.

## Estructura del projecte

```
app/
  [locale]/
    layout.tsx          ← layout arrel (html, fonts, metadata, banner de consentiment)
    page.tsx             ← Inici (hero + mosaic de treballs)
    work/                 ← Treballs (mosaic de tots els projectes)
    about/                ← Sobre mi (bio, pilars, eines)
    contact/              ← Contacte (formulari)
    proyectos/[slug]/    ← detall de projecte
    privacy/              ← política de privacitat
  api/contact/route.ts   ← endpoint del formulari (validació, rate limit, honeypot)
components/               ← Header, Hero, ProjectCard, ContactForm, ConsentBanner, etc.
content/{locale}/         ← contingut editable
lib/
  content.ts              ← lectura de JSON/Markdown
  dictionaries.ts          ← textos d'interfície (ca/es/en)
  i18n.ts                  ← configuració d'idiomes
  email.ts                 ← enviament amb Resend
  rateLimit.ts             ← límit de peticions per IP al formulari
proxy.ts                   ← redirigeix "/" a l'idioma per defecte
next.config.ts              ← capçaleres de seguretat (CSP, etc.)
```
