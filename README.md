# Rutz — Portfolio

Website portfolio statis milik **Rutz** — Laravel, PHP, Python & Rust Backend Developer.
Tema *Laravel Artisan Terminal*: kanvas gelap teal-obsidian dengan aksen biru langit (sky-blue) + teal, tanpa framework dan tanpa build step. Konten disinkronkan dengan profile README GitHub `ImRutz/ImRutz`.

**Live:** https://imrutz.github.io/portfolio/

## Isi

| Bagian | Keterangan |
| --- | --- |
| Hero | foto portrait Suisei, judul `RUTZ`, efek mengetik perintah artisan, panel `boot.log` (route list + test + OpenCode) |
| `01 / About` | output `./whoami --profile` (termasuk `favorite_tool`, `toolkit_deck`, `favorite_agent`, `ai_command_deck`) |
| `02 / Tech Stack` | PHP 8, Laravel 8, Python 3, Rust, MySQL, Docker, Git, REST API, HTML5, CSS3, JavaScript |
| `03 / Artisan Command Deck` | mascot Hoshimachi Suisei + `python` sebagai daily driver + tabel tool (Python 3, Laravel 8, PHP 8, Rust, MySQL, Docker) |
| `04 / AI Command Deck` | kartu OpenCode agent + tabel & kartu agen: OpenCode (Daily Favorite), Claude (Design & UI), Gemini (Free & Research), Codex (Problem Solving) |
| `05 / Projects` | `laravel-api` (Artikel & Kategori Artikel) dan `laravel-belajar` (8 resource CRUD) + tabel endpoint |
| `06 / Terminal` | terminal interaktif — coba `help`, `whoami`, `ai`, `projects`, `stack`, `contact`, `banner`, `clear` |
| `07 / Contact` | GitHub & Facebook |

## Struktur

```
index.html          # seluruh markup
style.css           # tema + layout responsif
script.js           # scroll reveal, efek ketik, boot log, terminal interaktif
assets/
├── favicon.svg
├── portraits/      # hero-portrait.jpg, suisei-mascot.jpg, opencode-agent.jpg (sama dengan profile README)
└── stack/          # ikon tech stack (php, laravel, python, rust, mysql, docker, git, rest, html5, css3, javascript)
```

## Menjalankan lokal

Cukup buka `index.html` di browser, atau jalankan server statis:

```bash
python -m http.server 8080
# lalu buka http://localhost:8080
```

## Deploy

Push ke branch `main` → GitHub Pages otomatis menyajikan dari root repo.

## Kredit ikon

Ikon `php.svg`, `html5.svg`, `css3.svg`, `javascript.svg` berasal dari koleksi [skillicons](https://github.com/tandpfun/skill-icons) (lihat `assets/stack/LICENSE`).
