# Tools

Scripts that build the images in `assets/`. Run them from the repository root.

- `node tools/make-header.mjs` writes `assets/header-dark.svg` and `assets/header-light.svg`, the animated banner. Edit the `projects` list there when a project goes live.
- `node tools/make-cards.mjs <portfolio>/public/img` turns the portfolio screenshots into the framed cards in `assets/cards/`. It borrows `sharp` from another project: set `SHARP_FROM=<that project>/package.json`.

The contribution snake is drawn daily by `.github/workflows/snake.yml` and published to the `output` branch.

## make-private-cards.mjs

Writes the feature cards for private projects (`assets/private/<slug>-dark.svg` and `-light.svg`). They show what each project does without linking to any source. No dependencies:

```
node tools/make-private-cards.mjs
```

## make-social.mjs

Builds the 1280x640 social preview images in `assets/social/`, one per public repo, from the cards. Upload each one in the repo's **Settings → General → Social preview**.

```
SHARP_FROM="C:/Users/ADMIN/portfolio/package.json" node tools/make-social.mjs
```
