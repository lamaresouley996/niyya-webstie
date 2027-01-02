# Niyyah

Responsive landing page for the Niyyah desktop app.

## Local development

1. Install the development dependency with `npm install`.
2. Build the production stylesheet with `npm run build`.
3. Serve this folder with a static web server and open `index.html`, or serve the generated `dist` directory.

The page is static; no application server is required. The build uses Tailwind CSS to generate `styles.css` from the page markup and copies the deployable site into `dist`.

The GitHub Pages workflow builds and deploys the site from `main` and the implementation branch. Desktop installers are distributed as assets on the `v1.0.0` GitHub Release so large binaries are not stored in Git history.
