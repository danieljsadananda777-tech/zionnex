# ZionNex IT Solutions — Company Website

Premium, responsive company website for **ZionNex IT Solutions** and its flagship product **Zion Campus**.

Built with React + TypeScript + Vite + Tailwind CSS + React Router + Framer Motion + Lucide icons.

---

## 1. Run it on your computer

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev        # development server → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

---

## 2. Host it on GitHub Pages

### Option A — Easiest: upload the ready-made build (no Node.js needed)

1. Create a new **public** repository on GitHub (e.g. `zionnex-website`).
2. Unzip **ZionNex-Website-Ready-to-Host.zip** and upload **all of its contents**
   (`index.html`, `assets/`, `static/`, `.nojekyll`) to the root of the repository.
   *Tip:* `.nojekyll` is a hidden file — if the web uploader skips it, create an empty file with that name in the repo.
3. Go to **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main**, folder: **/ (root)** → **Save**
4. After about a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

### Option B — Recommended for ongoing changes: push the source, GitHub builds it

1. Push this whole project (the source zip) to a GitHub repository, branch `main`.
2. Go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes the site automatically.

Both options work in a sub-folder (`/repo-name/`) **and** on your own domain without any code change,
because the build uses relative paths and hash-based URLs (e.g. `/#/about`), which need no server configuration.

---

## 3. Move to your own domain later

1. In **Settings → Pages → Custom domain**, enter your domain (e.g. `www.zionnex.com`) and save.
2. At your domain registrar, add DNS records:
   - For `www.zionnex.com`: a **CNAME** record → `<your-username>.github.io`
   - For the bare domain `zionnex.com`: **A** records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. After DNS updates, tick **Enforce HTTPS**.
4. *Option B users:* also create a file `public/CNAME` containing just your domain (e.g. `www.zionnex.com`)
   so the setting survives every automatic deploy. *Option A users:* GitHub creates the `CNAME` file for you.

Always check GitHub's current documentation for custom domains, as the recommended records can change.

---

## 4. Update content

| What                                                   | Where                         |
| ------------------------------------------------------ | ----------------------------- |
| Email, phone numbers, product URL, navigation, images  | `src/data/siteConfig.ts`      |
| Principles, Zion Campus features, solutions, team bios | `src/data/content.ts`         |
| Logos and photos                                       | `public/assets/`              |
| Colors, fonts (Georama), effects                       | `src/styles/index.css`        |
| Page text                                              | `src/pages/*.tsx`, `src/components/Sections.tsx` |

**Zion Campus feature list:** only keep features that are implemented and tested — remove any that are not live yet in `campusFeatures` in `src/data/content.ts`.

---

## 5. Contact form (emails go to zionnexitsolutions@gmail.com)

The form sends messages by email through a free form service, with no backend needed. Choose the service in
`contactForm` inside `src/data/siteConfig.ts`. The site shows "message received" only after the service confirms it.

### Default: FormSubmit (no sign-up)
`provider: 'formsubmit'` — already switched on.
1. Once the site is live, fill in the form yourself and submit it.
2. FormSubmit sends an **"Activate Form"** email to zionnexitsolutions@gmail.com (check Spam too). Click **Activate**.
3. From then on, every message arrives in the inbox, formatted as a table. Pressing Reply answers the visitor directly.

Until the form is activated, visitors see an error that gives them the email address, so no message is silently lost.

### Recommended for production: Web3Forms
Better spam filtering, a dashboard, and the email address stays out of the page code.
1. Go to https://web3forms.com, enter **zionnexitsolutions@gmail.com**, and they will email you an **Access Key**.
2. In `src/data/siteConfig.ts` set `provider: 'web3forms'` and paste the key into `web3formsAccessKey`.
   (The key is meant to be public; it is safe in website code.)

### Alternative: Formspree
Create a form at https://formspree.io, then set `provider: 'formspree'` and paste the form ID (the part after `/f/`) into `formspreeId`.

### No service
`provider: 'mailto'` opens the visitor's own email app with the message pre-filled.

All providers include a hidden spam-trap field. After changing a setting, rebuild (`npm run build`) or push to GitHub if you use the automatic workflow.

---

## 6. Legal pages

`Privacy Policy` and `Terms & Conditions` are **drafts** and are clearly marked as such on the site.
Have them reviewed by a qualified legal professional before relying on them.

---

## Project structure

```
public/assets/        logos and team photos (original files)
src/
  components/         Navbar, Footer, Hero, SectionHeading, ProductCard, TeamCard, ContactForm, Sections, ...
  pages/              Home, About, Products, ZionCampus, Solutions, Team, Contact, PrivacyPolicy, TermsConditions
  data/               siteConfig.ts (company details), content.ts (section content)
  hooks/              usePageMeta.ts (per-page title / meta / Open Graph)
  styles/index.css    design tokens and effects
  App.tsx, main.tsx
.github/workflows/    GitHub Pages deployment
```
