# Rana Sarmad Shabir — Associate Project Manager Case Study

A single-page case study of the **MERKATO multi-vendor e-commerce platform** (Feb – Nov 2026), written for recruiters and hiring managers.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lucide icons.
The whole page is pre-rendered as static HTML. It has no database, no API and no environment variables.

---

## 1. Run it locally

You need **Node.js 20.9 or newer** ([nodejs.org](https://nodejs.org)).

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The page reloads as you edit files.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with live reload |
| `npm run build` | Production build (run this before deploying to catch errors) |
| `npm start` | Serve the production build locally |
| `npm run lint` | Lint the code |
| `npm run typecheck` | TypeScript check |
| `npm run docs:previews` | Generate preview images for documents (see section 4) |

---

## 2. Update the content

**All text lives in `/content`.** You never need to touch layout code to change wording.

| File | Controls |
| --- | --- |
| `content/site.ts` | Name, role, contact details, project facts, timeline, status, nav labels, **placeholder switch**, CV file |
| `content/scope.ts` | Product surfaces and the grouped platform modules (Scope section) |
| `content/role.ts` | Responsibility areas and the "Who did what" strip |
| `content/execution.ts` | The eight-step delivery workflow |
| `content/screenshots.ts` | Registry of every screenshot, with alt text and captions |
| `content/gallery.ts` | Gallery modules and which screenshots appear in each |
| `content/documents.ts` | Documentation library entries |
| `content/delivery.ts` | Delivery phases and the status statement |

**Accuracy rule:** only add facts, figures and documents that are real and that you can stand behind in an interview.
Do not add team sizes, budgets, bug counts or dates that have not been confirmed.

### Before going live: turn off placeholders

In `content/site.ts`:

```ts
showPlaceholders: false,
```

With this off, "Screenshot needed" boxes and "Awaiting file" document cards disappear. Gallery modules with no screenshots are hidden. If no real documents exist yet, the whole Documents section and its nav link are hidden, and the section numbers re-sequence automatically.

### Add a CV download button

Put the PDF in `public/cv/` and set `cvFile: "/cv/your-file.pdf"` in `content/site.ts`. A "Download CV" button appears in the Contact section.

---

## 3. Replace or add screenshots

Screenshots live in `public/screenshots/<module>/`.

**To replace one:** overwrite the file, keeping the same name. Any size works; the aspect ratio is read from the file automatically, and images are never stretched.

**To add one:**

1. Save the image, e.g. `public/screenshots/storefront/storefront-desktop.webp` (PNG, JPG or WebP).
2. Register it in `content/screenshots.ts`:

   ```ts
   import storefrontDesktop from "@/public/screenshots/storefront/storefront-desktop.webp";
   // ...inside `screenshots`:
   storefrontDesktop: {
     id: "storefront-desktop",
     image: storefrontDesktop,
     alt: "What a screen-reader user should hear",
     caption: "Short caption shown under the image and in the lightbox.",
     surface: "Customer website", // or "Seller dashboard" | "Admin panel" | "Mobile app"
     device: "Desktop",           // or "Mobile" (shown in a phone frame)
   },
   ```

3. Add it to a module in `content/gallery.ts` (`shots: [screenshots.storefrontDesktop]`). The first shot in a module is featured. Extra shots appear as thumbnails.

**Capture tips:**

- Desktop: Chrome window about 1440px wide at 100% zoom. Press F12, then Ctrl/Cmd+Shift+P, and run **"Capture screenshot"**.
- Mobile: in DevTools press Ctrl/Cmd+Shift+M, choose a phone (e.g. iPhone 14 Pro), and run the same command.
- Crop out the browser address bar and bookmarks. Blur real customer names, emails, phone numbers and addresses.

---

## 4. Add documents

1. **Redact first.** Remove company and client names, people's names, financial figures, internal URLs and credentials. Once deployed, anyone can download these files.
2. Copy the file into `public/documents/files/` (PDF, PPTX, DOCX, XLSX, or a PNG/JPG/WebP screenshot such as a Teamwork user story or bug report). Use a simple file name such as `business-requirements.pdf`.
3. Add an entry to `content/documents.ts`:

   ```ts
   {
     id: "brd",
     title: "Business Requirements Document",
     category: "requirements", // planning | requirements | execution | quality | communication
     description: "One line on what the document covers.",
     format: "PDF",
     provenance: "original",   // "original" (real, redacted) or "sample" (recreated, labelled Illustrative)
     file: "/documents/files/business-requirements.pdf",
   },
   ```

   For a screenshot of a tool, use `format: "IMAGE"` and name the tool with `source`, e.g. `source: "Teamwork"`. The card then reads "Screenshot · Teamwork".

   Remove the matching `placeholder: true` entry if there is one.
4. Generate the preview pages:

   ```bash
   npm run docs:previews
   ```

   This renders the first 12 pages of each file into `public/documents/previews/` and records them in `content/documents.generated.json`. It needs **Poppler** installed (`brew install poppler` on macOS, `sudo apt install poppler-utils` on Ubuntu). For PPTX, DOCX and XLSX files it also needs **LibreOffice**. Commit the generated files: Vercel serves them as they are.

**Never label a recreated document as `original`.** Samples always display "Sample · Illustrative".

---

## 5. Deploy

### A. Put the code on GitHub (no command line needed)

1. Sign in at [github.com](https://github.com) and click **New repository**. Name it, for example, `apm-case-study`. Keep it **Public** or **Private**, and do **not** add a README.
2. On the empty repository page, click **"uploading an existing file"**.
3. Unzip the project on your computer. Open the folder, select **everything inside it** (including the `.gitignore` file; on macOS press Cmd+Shift+. to show hidden files), and drag it into the browser.
   *Do not upload `node_modules` or `.next` if they exist. They are not in the zip.*
4. Click **Commit changes**.

*(If you use git: `git init && git add . && git commit -m "Initial site" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`.)*

### B. Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New… → Project**, choose the repository and click **Import**.
3. Leave every setting at its default (Framework: Next.js; no environment variables) and click **Deploy**.
4. After about a minute you get a live URL such as `apm-case-study.vercel.app`.

Every later change committed to GitHub redeploys automatically.

### C. Connect `rana-sarmad-portfolio.com`

1. In Vercel, open the project and go to **Settings → Domains → Add**, then enter `rana-sarmad-portfolio.com` (and `www.rana-sarmad-portfolio.com`).
2. Vercel shows the DNS records to add, usually an **A record** for the root domain and a **CNAME** for `www`. Add them at the company where you registered the domain.
3. Wait for DNS to update (minutes to a few hours). Vercel issues the HTTPS certificate automatically.

The site's canonical URL, sitemap and social-share image already use `https://rana-sarmad-portfolio.com` (set in `content/site.ts`).

---

### D. Update the live site later (same repository, no new project)

You never need a new repository or a new Vercel project. **Every commit to the repository redeploys the site automatically** in about a minute.

**With an update zip (GitHub website, no tools):**

1. Unzip the update. It contains only the new and changed files, in the same folders as the project.
2. Open the repository on GitHub and click **Add file → Upload files**.
3. Open the unzipped folder, select **everything inside it** (the folders such as `app`, `components`, `content`, `public`), and drag it onto the page.
   Drag the *contents*, not the folder itself, or GitHub creates an extra top-level folder.
4. Files with the same path are replaced and new files are added. Click **Commit changes**.
5. Watch the deployment under the project's **Deployments** tab in Vercel. When it says *Ready*, refresh your site.

Uploading never deletes files. If an update lists files to delete, open each one on GitHub, click the **⋯** menu (or the bin icon), and delete it.

**With GitHub Desktop (easier for frequent updates):** clone the repository once, copy the updated files into that folder, then click **Commit to main** and **Push origin**.

**If a deployment fails:** open it in Vercel to read the build log. The previous version stays live until a new build succeeds, so a failed update never takes the site down.

## 6. Launch checklist

- [ ] Remaining screenshots added, or their gallery modules accepted as hidden
- [ ] Documents redacted, added and previewed with `npm run docs:previews`
- [ ] `showPlaceholders: false` in `content/site.ts`
- [ ] `npm run build` completes without errors
- [ ] Opened the Vercel URL on a phone and a laptop; checked links, the lightbox and downloads
- [ ] Custom domain connected
- [ ] Link added to your CV and LinkedIn

---

## Project structure

```
app/            layout (fonts, SEO metadata), page, OG image, icon, robots, sitemap
components/
  layout/       sticky header with section tracking, footer
  sections/     Hero, Scope, Role, Execution, Platform, Documents, Delivery, Contact
  lightbox/     screenshot lightbox and zoomable image
  ui/           frames, status indicators, placeholders, dialog behaviour
content/        all copy and data (edit these)
public/
  screenshots/  platform screenshots
  documents/    files/ (originals) and previews/ (generated page images)
scripts/        prepare-documents.mjs (document preview generator)
```
