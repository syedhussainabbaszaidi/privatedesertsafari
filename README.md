# Smart Point Tourism

Next.js static-export migration of the Smart Point Tourism website.

## Stack
- Next.js App Router + React + TypeScript
- Static export for GitHub Pages
- Existing website content and media preserved under `content/` and `public/`
- English / Arabic tour assistant with WhatsApp booking handoff

## Local development
```bash
npm install
npm run dev
```

## Deployment
Pushes to `main` build the Next.js site and deploy the `out/` directory to GitHub Pages.
The repository Pages publishing source must be set to **GitHub Actions**.
