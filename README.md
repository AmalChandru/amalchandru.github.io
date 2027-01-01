# amalchandran.xyz

Personal site, built with [Hugo](https://gohugo.io) (v0.158+) and the [risotto](https://github.com/joeroe/risotto) theme (v1.0.0, copied into `themes/risotto`).
Hosted on GitHub Pages (custom domain via `static/CNAME`). Pushing to `master` builds and deploys the site automatically (`.github/workflows/deploy.yml`).

## Everyday tasks

| Task | How |
|---|---|
| Preview locally | `hugo server` → http://localhost:1313 |
| New journal | `hugo new content journals/my-post-slug` (creates `content/journals/my-post-slug/index.md`; remove `draft: true` to publish) |
| New talk | `hugo new content talks/my-talk-slug` |
| Add an image to a post | Drop the file next to the post's `index.md`, then `{{< figure src="photo.jpg" alt="What it shows" caption="Optional" >}}` or plain `![alt](photo.jpg)`. Images are resized to WebP automatically. |
| Callouts in posts | `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`, `> [!CAUTION]` |
| Code block title | ```` ```bash {title="setup.sh"} ```` |
| Change the colours | Set `palette` under `[params.theme]` in `hugo.toml` to a file name in `themes/risotto/assets/css/palettes/`. Only the one in use is kept; copy others from the [risotto repo](https://github.com/joeroe/risotto/tree/master/assets/css/palettes) |
| Build locally (optional check) | `hugo --gc --minify` → output in `public/` |

## Deploy

Commit and push to `master`. The **Deploy site** workflow builds with Hugo and publishes to GitHub Pages; watch it under the repo's **Actions** tab. Built files (`public/`) are never committed.

## Layout

```
content/
  _index.md            homepage: headline, intro (body), buttons, "Send a signal" band
  journals/<slug>/     one folder per post: index.md + its images
  talks/<slug>/
  self/index.md        uses the "simple" layout (no date, no contents rail)
layouts/               overrides and additions to risotto: home, list, single, simple, taxonomy, 404
  _partials/           head, footer, post-list, picture, contact-link
  _markup/             render hooks: code blocks, images, blockquote callouts
  _shortcodes/         figure, wes-palette
assets/css/custom.css  style additions on top of risotto
assets/js/site.js      email links, copy buttons
themes/risotto/        the theme, unmodified (demo site, screenshots and unused palettes left out)
hugo.toml              site settings: palette, sidebar, menus, social links, contact link, footer line
```

To update risotto, replace `themes/risotto` with a newer release and check the overrides in `layouts/` still fit. Keep changes out of `themes/risotto` itself.
