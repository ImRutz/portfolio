# Rutz — Portfolio

Static portfolio website for **Rutz** - Laravel, PHP, Python & Rust Backend Developer, with HTML5, CSS3 & JavaScript on the frontend.
Theme: *Laravel Artisan Terminal* — a dark teal-obsidian canvas with sky-blue + teal accents, no frameworks and no build step. Content is synced with the `ImRutz/ImRutz` GitHub profile README.
Bilingual: **English / Bahasa Indonesia** via the `EN / ID` toggle in the window bar (`?lang=id` also works; the choice is saved in `localStorage`).

**Live:** https://imrutz.github.io/portfolio/

## Sections

| Section | Description |
| --- | --- |
| Hero | Suisei portrait photo, `RUTZ` title, typing effect with artisan commands, `boot.log` panel (route list + tests + OpenCode) |
| `01 / About` | `./whoami --profile` output (including `frontend_stack`, `favorite_tool`, `toolkit_deck`, `favorite_agent`, `ai_command_deck`) |
| `02 / Tech Stack` | PHP 8, Laravel 8, Python 3, Rust, MySQL, Docker, Git, REST API, HTML5, CSS3, JavaScript |
| `03 / Artisan Command Deck` | Hoshimachi Suisei mascot + `python` as daily driver + tool table (Python 3, Laravel 8, PHP 8, Rust, HTML5, CSS3, JavaScript, MySQL, Docker) |
| `04 / AI Command Deck` | OpenCode agent card + agent table & cards: OpenCode (Daily Favorite), Claude (Design & UI), Gemini (Free & Research), Codex (Problem Solving) |
| `05 / Projects` | `Rutz Game` (bilingual ID/EN online game top-up store written entirely in Rattle: custom `TcpListener` HTTP server, 8 game channels, 81 packages, QRIS + Indonesian &amp; international banks, 109 smoke checks), `SpotRust` (v0.3.3 SpotX-style Spotify ad-block patcher in Rust: `xpui.spa` + `Spotify.exe` / `Spotify.dll` patches, classic 1.2.63.394 and split-layout 1.3.14.3042, hidden `wscript` auto-patch task with no console popup, `CREATE_NO_WINDOW` self-update from GHCR, 28 tests), `rust-dupfind` (zero-dependency Rust duplicate file finder CLI, FNV-1a + byte verification, 34 tests), `python-api` (FastAPI + SQLite task API, 21 pytest tests), `python-toolkit` (pytool zero-dependency CLI, 49 unittest tests), `laravel-api` (Articles & Article Categories) and `Learning Laravel` (8 CRUD resources) + endpoint/command tables |
| `06 / Terminal` | Interactive terminal — try `help`, `whoami`, `ai`, `projects`, `stack`, `contact`, `banner`, `clear` |
| `07 / Contact` | GitHub & Discord (`imrutz`) |

## Structure

```
index.html          # all markup (English source)
style.css           # theme + responsive layout + language toggle
i18n.js             # Indonesian translation map (canonical innerHTML -> Indonesian)
script.js           # language switch, scroll reveal, typing effect, boot log, interactive terminal
assets/
├── favicon.svg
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

## Icon credits

The `php.svg`, `html5.svg`, `css3.svg`, and `javascript.svg` icons come from the [skillicons](https://github.com/tandpfun/skill-icons) collection (see `assets/stack/LICENSE`).
