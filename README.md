# Oasis Pandey — portfolio website

A five-page personal portfolio for visitors interested in Oasis's software projects, background, working approach, and contact information.

## Pages

- `index.html` — introduction and selected work
- `about.html` — background and motivation
- `projects.html` — ChoreChamp, Budget Basket, and Sudoku Generator & Solver
- `approach.html` — development process and tools
- `contact.html` — direct email and professional profiles

The site is plain HTML, CSS, and a small JavaScript menu toggle. It can be opened locally or hosted as a static site. Images and the résumé are in `assets/`.

## Run locally

```sh
python3 -m http.server 3000
```

Open `http://localhost:3000/`. All navigation links are relative, so the site also works under a GitHub Pages project path.

## Publishing

GitHub Pages can serve the repository's `main` branch from the root directory. In repository Settings → Pages, choose **Deploy from a branch**, `main`, and `/ (root)`. The expected URL is `https://oasis-pandey.github.io/Portfolio_Website/` once GitHub Pages is enabled and the deployment finishes.

The included Netlify, Vercel, and Cloudflare Workers configuration files are alternatives if you prefer a different host.
