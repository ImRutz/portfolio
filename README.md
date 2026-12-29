# Rutz — Portfolio

Static portfolio website for **Rutz** — a backend developer from Indonesia (Laravel, PHP, Python & Rust, plus desktop apps and vanilla HTML, CSS & JavaScript).
Theme: *casual corner of the internet* — a midnight-indigo canvas with cream text, pastel accents (sky, mint, peach, lemon, lilac), floating pill nav, taped polaroid, sticker tags and scrolling marquee, with no frameworks and no build step.
Bilingual: **English / Bahasa Indonesia** via the `EN / ID` toggle in the header (`?lang=id` also works; the choice is saved in `localStorage`).

**Live:** https://imrutz.github.io/portfolio/

## Sections

| Section | Description |
| --- | --- |
| Hero | `hey, it's Rutz` badge, big headline with a highlighted phrase, typing effect, Suisei polaroid with sticker tags and a "currently building" card linking to `HPBridge` |
| Marquee | Scrolling ticker of casual one-liners (open to collaborate, backend things, REST APIs, …) |
| `01 / a little about me` | Short story card + quick-facts card (name, based in, day job, comfort zone, daily driver, AI buddy, mood) |
| `02 / my toolbox` | PHP 8, Laravel 12, Python 3, Rust, MySQL, Docker, Git, REST API, HTML5, CSS3, JavaScript |
| `03 / my daily drivers` | Hoshimachi Suisei photo + `python` as the favourite daily tool with a tool table (Python 3, Laravel 12, PHP 8, Rust, HTML5, CSS3, JavaScript, MySQL, Docker) |
| `04 / my AI sidekicks` | OpenCode agent photo + agent table & cards: OpenCode (Daily Favorite), Claude (Design & UI), Gemini (Free & Research), Codex (Problem Solving) |
| `05 / things I've built` | Filter chips (`all` / `node.js` / `rattle` / `rust` / `python` / `laravel`) + cards: `HPBridge` (native Android ↔ Windows desktop companion in Rust + egui: 10 pages, H.264 → MJPEG remote control at ~30 fps, notifications, files, photo backup, clipboard, notes, local-first `store.json`, 38 unit tests), `Suistream` (anime streaming demo on Laravel 12 + SQLite: seekable HTTP Range streams, danmaku, comments, watchlist, watch history, admin CRUD, 27 feature tests / 221 assertions), `Larut` (zero-dependency Node.js anime streaming cinema: 30 titles, 528 episodes, Reaction Pulse heat strip, Skip Intro, WIB schedule, Top 10, roulette, curator studio, 16 integration test groups), `Rutz Game` (bilingual ID/EN online game top-up store written entirely in Rattle: custom `TcpListener` HTTP server, 8 game channels, 81 packages, QRIS + Indonesian &amp; international banks, 109 smoke checks), `SpotRust` (v0.3.3 Spotify ad-block patcher in Rust), `rust-dupfind`, `python-api`, `python-toolkit`, `laravel-api` and `Learning Laravel` with endpoint/command tables |
| `06 / say hi to my terminal` | Interactive terminal that opens with the `help` list already printed — the output panel grows with its content up to a cap. Quick-command chips: `help`, `whoami`, `projects`, `stack`, `suisei`, `coffee`, `hire-me`, plus `ai`, `contact`, `banner`, `clear` |
| `07 / let's chat` | GitHub & Discord (`imrutz`) plus a footer card |

Nice touches: a floating back-to-top button appears once you scroll past the hero, cards get a soft cursor-follow spotlight (alongside the 3D tilt), section titles decode in, the mobile nav fits all seven links without scrolling, and sticker tags stay clear of the polaroid caption on small screens.

## Structure

```
index.html          # all markup (English source)
style.css           # theme + responsive layout (Bricolage Grotesque, Manrope, Space Mono via @font-face)
i18n.js             # Indonesian translation map (canonical innerHTML -> Indonesian)
script.js           # language switch, scroll reveal, title decode, typing effect, project filters, interactive terminal, back-to-top, tilt + spotlight, particle canvas
assets/
├── favicon.svg
├── fonts/          # bricolage-grotesque-latin-var.woff2, manrope, space-mono (OFL)
├── portraits/      # hero-portrait.jpg, suisei-mascot.jpg, opencode-agent.jpg (same as profile README)
└── stack/          # tech stack icons (php, laravel, python, rust, mysql, docker, git, rest, html5, css3, javascript)
```

## Run locally

Just open `index.html` in a browser, or serve it with a static server:

```bash
python -m http.server 8080
# then open http://localhost:8080
```

## Deploy

Push to the `main` branch → GitHub Pages serves the site from the repo root automatically.

## Credits

- Bricolage Grotesque, Manrope and Space Mono are licensed under the SIL Open Font License.
- The `php.svg`, `html5.svg`, `css3.svg`, and `javascript.svg` icons come from the [skillicons](https://github.com/tandpfun/skill-icons) collection (see `assets/stack/LICENSE`).
