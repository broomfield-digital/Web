# Broomfield Digital Web

The static site lives in `docs/` and has no build step. The landing page includes desktop dropdowns, a compact mobile menu, a feature panel, grids for updates and exploration, and a footer index. The menus link to sections on the page. The preview slots mark where future articles and captions go.

## Local preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [the local preview](http://127.0.0.1:8000/).

## GitHub Pages

In the repository's **Settings → Pages**, choose **Deploy from a branch** and select `main` and `/docs`. The default project URL is `https://broomfield-digital.github.io/Web/`.

## Assets

- The Wave mark is the only image. It is copied from `DavidFillmore/Media/logo/wave.svg`. The palette is defined in `docs/assets/site.css`.
- Inter and Source Serif 4 are self-hosted from Fontsource versions 5.3.0 and 5.3.1, respectively. The SIL Open Font Licenses are in `docs/assets/fonts/`.
