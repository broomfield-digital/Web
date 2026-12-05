# Broomfield Digital LLC Web

The static site lives in `docs/` and has no build step. The landing page (`docs/index.html`) includes desktop dropdowns, a compact mobile menu, a top news announcement panel, a featured project panel, a projects grid with a reserved slot for upcoming entries, an exploration strip, and a footer index. Project index and long-form project write-ups live under `docs/projects/` (`mpas-larc/` and `fast-ode/`).

## Local preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [the local preview](http://127.0.0.1:8000/).

## GitHub Pages

In the repository's **Settings → Pages**, choose **Deploy from a branch** and select `main` and `/docs`. The default project URL is `https://broomfield-digital.github.io/Web/`.

## Assets

- `docs/assets/wave.svg` is the Broomfield Digital LLC Wave mark, copied from `DavidFillmore/Media/logo/wave.svg`.
- `docs/assets/antigravity-logo.svg` is the official full-color Google Antigravity icon SVG from [antigravity.google/press](https://antigravity.google/press), used in the Google AI Antigravity Science Support news announcement on `docs/index.html`.
- `docs/assets/nasa-logo.svg` is the NASA insignia SVG, copied from `DavidFillmore/Media/graphics/logos/nasa/nasa_logo.svg`, used in the NASA CERES SARB application context on `docs/index.html` and the MPAS-LARC project page.
- `docs/assets/mpas-larc-mesh.svg` is a pure-vector illustrative spherical Voronoi mesh over Natural Earth 50m geography centered near Hampton, Virginia.
- `docs/assets/fast-ode-work-precision.svg` and `docs/assets/fast-ode-intervals.svg` are pure-vector SVG graphics generated from the published eleven-scenario MOZART-TS1 benchmark tables for the Fast ODE Solver project page.
- The palette is defined in `docs/assets/site.css`.
- Inter and Source Serif 4 are self-hosted from Fontsource versions 5.3.0 and 5.3.1, respectively. The SIL Open Font Licenses are in `docs/assets/fonts/`.
