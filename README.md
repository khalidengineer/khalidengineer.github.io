# MD Khalid — Windows 11 Desktop Portfolio

Interactive Windows 11 Desktop portfolio built with Next.js, React, and Tailwind CSS, configured for static export and deployment on **GitHub Pages** (`https://khalidengineer.github.io/`).

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Static Build

```bash
npm run build
```

Generates the static site inside `./out`.

## Deployment (GitHub Pages Only)

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the static export (`./out`) and deploys directly to GitHub Pages.

In your GitHub repository settings:
1. Open **Settings → Pages**
2. Under **Build and deployment**, set **Source** to **GitHub Actions**
