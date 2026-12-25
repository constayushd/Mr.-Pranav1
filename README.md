# Pranav Dwivedi — Public Policy & Author (Personal Website)

A clean, responsive personal portfolio built with **React 19, Vite, TypeScript and Tailwind CSS**, using Pranav Dwivedi’s real biography, career, projects, fellowships and articles.

## Two ways to publish on GitHub Pages (free)

### Option A — Upload `index.html` in your browser (no coding, fastest)

If you downloaded the single-file `index.html` (or the `github-pages-ready/index.html` folder inside the all-in-one bundle), it already contains **all CSS, JavaScript and the portrait image embedded inside it**.

1. Create a new **Public** repository on GitHub — for example `your-username.github.io` (or any repo name).
2. Click **Add file → Upload files** (or **uploading an existing file**).
3. Drag **`index.html`** into the page and click **Commit changes**.
4. Open **Settings → Pages**.
5. Under **Build and deployment → Source**, choose **Deploy from a branch**.
6. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
7. Wait 1–2 minutes. Your site goes live at `https://your-username.github.io/` (or `https://your-username.github.io/<repo-name>/`).

> Because the file is self-contained, it works on any GitHub Pages URL without path issues.

---

### Option B — Upload or push the full source project

Use the contents of `pranav-website-source.zip` (also inside `source-code/` of the all-in-one bundle).

#### In the browser
1. Unzip `pranav-website-source.zip` on your computer.
2. Drag the **contents** of the unzipped folder into your GitHub repository’s **Upload files** page (include the `.github`, `src` and `public` folders). Click **Commit changes**.
3. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. GitHub Actions automatically builds and publishes `dist/` from `.github/workflows/deploy.yml` on every push to `main`.

#### With Git on your computer
```bash
git init
git add .
git commit -m "Add Pranav Dwivedi portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```
Then enable **Settings → Pages → Source → GitHub Actions**.

---

## Run locally (for editing)

Requires Node.js 18+ (Node 20 recommended):

```bash
npm install
npm run dev      # local dev server
npm run build    # outputs a single self-contained dist/index.html
```

## Project structure

- `src/data.ts` — biography, stats, projects, timeline, articles, fellowships and education. **Edit text here.**
- `src/App.tsx` — page sections and interactions.
- `src/index.css` — fonts, colors, spacing and responsive styles.
- `src/assets/pranav-portrait.jpg` — portrait bundled into the website build (1000 × 1000).
- `public/images/pranav-portrait.jpg` — square portrait image file.
- `public/images/pranav-avatar-circle.jpg` — circular portrait on dark background (matches the supplied avatar).
- `.github/workflows/deploy.yml` — automatic GitHub Pages deployment workflow.

## Change the portrait

Replace `src/assets/pranav-portrait.jpg` with any square image using the same filename, then rebuild (`npm run build`) — or re-upload the newly built `dist/index.html` as `index.html`.

## About the Download files button

The files in your GitHub package ship with `SHOW_GITHUB_DOWNLOADS = false` in `src/downloads.ts`, so your public portfolio stays clean and visitors do not see a source-code download button. If you ever want to turn it back on, change that value to `true`.
