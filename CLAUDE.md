# ZwyLib docs

Documentation site of ZwyLib (exteraGram plugin library), built with Nextra 4 on Next.js. This is the dev repo (`origin` = Zwylair/zwylib-docs-dev); the public site is the sibling folder `H:\ProJects\zwylib-docs` (`origin` = Zwylair/zwylib-docs), updated by fast-forwarding it from its `dev` remote after the user confirms.

## Layout

- `content/en/`, `content/ru/`: pages (`*.mdx`) and sidebar order (`_meta.js`) per language. English is the source.
- `app/[lang]/`: layout (theme strings per language) and the catch-all page.
- `proxy.js`: Nextra locale proxy, redirects paths without a language prefix (`/hooks`) to `/<lang>/hooks` by cookie or browser language, so old links keep working.

## Writing rules

- Every change to a page is made in **both** `content/en/` and `content/ru/` in the same commit. A new page gets a `_meta.js` entry in both languages.
- Signatures, defaults and behavior come from the library code (`H:\ProJects\exteraPlugins\zwyPlugins\zwylib\src`, public API in `src/api.py`), not from older pages. Non-trivial examples are checked on the device.
- Internal links carry the language prefix: `/en/hooks#...` in English pages, `/ru/hooks#...` in Russian ones. Anchors of translated headings are Cyrillic slugs.
- Deprecated names appear only on the migration page.
- Minimum versions are given as releases (`3.2.1`, not `3.2.1b3`).
- In Russian pages identifiers, signatures and code stay as in English; only prose and explanatory code comments are translated.

## Verification

- `npx next build` must pass. After it, check that every internal link points to an existing page and anchor in `.next/server/app/<lang>/*.html`.
- Run `npm ci` first if `node_modules` may be stale: Vercel builds from `package-lock.json`.

## Git

- Commit only with the user's permission. Titles are short and lowercase, like the existing history (`update docs to match zwylib \`v3.2.1\``). No Co-Authored-By or other attribution.