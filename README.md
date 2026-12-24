# Rutz — Portfolio

Website portfolio statis milik **Rutz** — Laravel & REST API Backend Developer.
Tema *Laravel Artisan Terminal*: kanvas gelap teal-obsidian dengan aksen amber + teal, tanpa framework dan tanpa build step.

**Live:** https://imrutz.github.io/portfolio/

## Isi

| Bagian | Keterangan |
| --- | --- |
| Hero | judul `RUTZ`, efek mengetik perintah artisan, panel `boot.log` (route list + test) |
| `01 / About` | output `./whoami --profile` |
| `02 / Tech Stack` | PHP 8, Laravel 8, Python 3, Rust, MySQL, Docker, Git, REST API, HTML5, CSS3, JavaScript |
| `03 / Projects` | `laravel-api` (Artikel & Kategori Artikel) dan `laravel-belajar` (8 resource CRUD) + tabel endpoint |
| `04 / Terminal` | terminal interaktif — coba `help`, `whoami`, `projects`, `stack`, `contact`, `banner`, `clear` |
| `05 / Contact` | GitHub & Facebook |

## Struktur

```
index.html          # seluruh markup
style.css           # tema + layout responsif
script.js           # scroll reveal, efek ketik, boot log, terminal interaktif
assets/
├── favicon.svg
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
