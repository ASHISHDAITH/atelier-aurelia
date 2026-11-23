# Font attribution

The two Latin variable WOFF2 files in this directory are embedded local copies of the font resources previously emitted by Next.js for the exact `next/font/google` requests in `app/layout.tsx`. They are unchanged copies of those build resources, verified by SHA-256 against `.next/dev/static/media` before this change.

- `cormorant-garamond-latin-variable.woff2` — Cormorant Garamond, Copyright 2015 The Cormorant Project Authors. The font is licensed under SIL Open Font License 1.1. Upstream project: <https://github.com/CatharsisFonts/Cormorant>. License and family details: <https://github.com/fontsource/font-files/tree/main/fonts/google/cormorant-garamond>.
- `manrope-latin-variable.woff2` — Manrope, Copyright 2019 The Manrope Project Authors. The font is licensed under SIL Open Font License 1.1. Upstream project: <https://github.com/sharanda/manrope>. License and family details: <https://github.com/fontsource/font-files/tree/main/fonts/google/manrope>.

The font binaries are unmodified; no font package dependency was added. The application uses the Latin subset and existing 400/500/600 typographic weights. The variable sources cover Cormorant Garamond 300–700 and Manrope 200–800.

Both fonts may be used, embedded and redistributed with the application under OFL 1.1. The full license is in [`OFL-1.1.txt`](./OFL-1.1.txt).
