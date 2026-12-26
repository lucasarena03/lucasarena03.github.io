# Lucas Arena — Portfolio

A static portfolio built with semantic HTML, CSS, and a small amount of vanilla JavaScript for the saved light/dark theme preference. The published site is in [`docs/`](./docs/); it has no application framework or build step.

## Publish with GitHub Pages

1. Push this repository to GitHub.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the site and choose the `/docs` folder.
5. Save. GitHub Pages will publish the static files from that folder on each push.

No GitHub Actions workflow, Node.js build, or Vercel configuration is required for the portfolio site.

## Preview locally

With Python 3 installed, run:

```powershell
python -m http.server 8000 --directory docs
```

Then open [http://localhost:8000](http://localhost:8000).

## Check the source

Node.js is only needed for the repository's optional lint and content tests:

```powershell
npm ci
npm run lint
npm test
```
