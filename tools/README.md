# Tools

Scripts that build the images in `assets/`. Run them from the repository root.

- `node tools/make-header.mjs` writes `assets/header-dark.svg` and `assets/header-light.svg`, the animated banner. Edit the `projects` list there when a project goes live.
- `node tools/make-cards.mjs <portfolio>/public/img` turns the portfolio screenshots into the framed cards in `assets/cards/`. It borrows `sharp` from another project: set `SHARP_FROM=<that project>/package.json`.

The contribution snake is drawn daily by `.github/workflows/snake.yml` and published to the `output` branch.
