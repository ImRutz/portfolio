/* ==========================================================================
   RUTZ — Laravel Artisan Terminal Portfolio
   1. scroll reveal   2. hero typing   3. boot log   4. interactive terminal
   ========================================================================== */
(function () {
  'use strict';

  // Animations are always on (owner request) — the OS "reduce motion" flag is ignored.
  var reduceMotion = false;

  /* ----------------------------------------------------------------------
     0. LANGUAGE (EN / ID)
     ---------------------------------------------------------------------- */
  var I18N = (window.SPOTRUST_I18N && window.SPOTRUST_I18N.id) || {};
  var ID_STR = {
    'Python 3.x (cli) · Laravel Artisan Terminal': 'Python 3.x (cli) · Terminal Laravel Artisan',
    'cargo 1.x — also in the toolbox': 'cargo 1.x — juga ada di toolbox',
    'OpenCode ready · Claude · Gemini · Codex on standby': 'OpenCode siap · Claude · Gemini · Codex siaga',
    'open to collaborate': 'terbuka untuk kolaborasi',
    '> ready_': '> siap_',
    'PASS  Tests: 24 passed': 'PASS  Tes: 24 lulus',
    'Available commands:': 'Perintah yang tersedia:',
    'show this list of commands': 'tampilkan daftar perintah ini',
    'short profile': 'profil singkat',
    'list directory contents': 'daftar isi direktori',
    'technologies in use': 'teknologi yang dipakai',
    'AI command deck (daily agent)': 'dek perintah AI (agen harian)',
    'list projects': 'daftar proyek',
    'how to reach me': 'cara menghubungi saya',
    'print banner': 'cetak banner',
    'clear the screen': 'bersihkan layar',
    'SpotRust v0.3.3 — SpotX-style Spotify ad-block patcher in Rust, hidden auto-patch task + no-window self-update': 'SpotRust v0.3.3 — patcher ad-block Spotify ala SpotX dalam Rust, tugas auto-patch tersembunyi + self-update tanpa jendela',
    'Larut — zero-dependency anime streaming cinema in Node.js, 16 test groups (Node.js)': 'Larut — bioskop streaming anime tanpa dependensi dengan Node.js, 16 grup tes (Node.js)',
    'Rutz Game — bilingual game top-up store written in Rattle, 109 checks (Rattle)': 'Rutz Game — toko top up game dua bahasa yang ditulis dengan Rattle, 109 cek (Rattle)',
    'rust-dupfind — zero-dependency duplicate file finder CLI, 34 tests (Rust)': 'rust-dupfind — CLI pencari file duplikat tanpa dependensi, 34 tes (Rust)',
    'python-api — Task REST API with FastAPI + SQLite, 21 pytest tests (Python)': 'python-api — REST API Tugas dengan FastAPI + SQLite, 21 tes pytest (Python)',
    'python-toolkit — zero-dependency pytool CLI, 49 unittest tests (Python)': 'python-toolkit — CLI pytool tanpa dependensi, 49 tes unittest (Python)',
    'laravel-api — REST API for Articles & Article Categories (Laravel 8)': 'laravel-api — REST API untuk Artikel & Kategori Artikel (Laravel 8)',
    'Learning Laravel - REST API with 8 CRUD resources (Laravel 8)': 'Learning Laravel - REST API dengan 8 resource CRUD (Laravel 8)',
    'Location: Indonesia': 'Lokasi: Indonesia',
    'AI COMMAND DECK — daily driver': 'DEK PERINTAH AI — agen harian',
    'DAILY FAVORITE': 'FAVORIT HARIAN',
    'Daily coding workflow, repo edits & terminal tasks': 'Alur coding harian, edit repo & tugas terminal',
    'DESIGN & UI': 'DESAIN & UI',
    'Interface design, layout crafting & architecture': 'Desain antarmuka, perancangan layout & arsitektur',
    'FREE & RESEARCH': 'GRATIS & RISET',
    'Free multimodal model for fast research & synthesis': 'Model multimodal gratis untuk riset & sintesis cepat',
    'PROBLEM SOLVING': 'PEMECAHAN MASALAH',
    'Code generation, debugging & algorithmic solving': 'Pembuatan kode, debugging & pemecahan algoritmik',
    'Rutz · Backend Developer · Indonesia': 'Rutz · Backend Developer · Indonesia',
    'focus          : Laravel · REST API · Backend Development': 'fokus          : Laravel · REST API · Pengembangan Backend',
    'also           : Python 3 · Rust': 'juga           : Python 3 · Rust',
    'frontend       : HTML5 · CSS3 · JavaScript (vanilla)': 'frontend       : HTML5 · CSS3 · JavaScript (vanilla)',
    'favorite_tool  : python (daily driver)': 'favorite_tool  : python (alat harian)',
    'favorite_agent : OpenCode (daily driver)': 'favorite_agent : OpenCode (agen harian)',
    'logout — see you later 👋': 'logout — sampai jumpa 👋',
    'Rutz Artisan Terminal — v1.0': 'Rutz Artisan Terminal — v1.0',
    'Type help for the list of available commands.': 'Ketik help untuk daftar perintah yang tersedia.',
    'command not found: ': 'perintah tidak ditemukan: ',
    ' — type "help"': ' — ketik "help"'
  };
  var META = {
    en: { title: 'Rutz — Laravel, PHP, Python & Rust Developer', desc: "Rutz's portfolio — Backend Developer. Laravel 8, PHP, Python 3, Rust, MySQL, Docker — plus HTML5, CSS3 and JavaScript. REST APIs for articles, news, galleries, and announcements." },
    id: { title: 'Rutz — Developer Laravel, PHP, Python & Rust', desc: 'Portofolio Rutz — Backend Developer. Laravel 8, PHP, Python 3, Rust, MySQL, Docker — plus HTML5, CSS3, dan JavaScript. REST API untuk artikel, berita, galeri, dan pengumuman.' }
  };
  var lang = (function () {
    try {
      var saved = window.localStorage.getItem('rutz-lang');
      if (saved === 'en' || saved === 'id') return saved;
    } catch (e) {}
    try {
      var q = new RegExp('[?&]lang=(en|id)').exec(window.location.search);
      if (q) return q[1];
    } catch (e) {}
    return (navigator.language || '').toLowerCase().indexOf('id') === 0 ? 'id' : 'en';
  })();
  var i18nNodes = [];
  var langHooks = [];
  var tr = function (s) {
    return lang === 'id' && Object.prototype.hasOwnProperty.call(ID_STR, s) ? ID_STR[s] : s;
  };
  var canon = function (el) { return el.innerHTML.replace(/\s+/g, ' ').trim(); };
  var collectI18n = function () {
    var walk = function (el) {
      if (el.nodeType !== 1) return;
      var tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'PRE' || tag === 'SVG') return;
      var key = canon(el);
      if (Object.prototype.hasOwnProperty.call(I18N, key)) {
        i18nNodes.push({ el: el, en: el.innerHTML, id: I18N[key] });
        return;
      }
      for (var i = 0; i < el.children.length; i++) walk(el.children[i]);
    };
    walk(document.body);
  };
  var applyLang = function () {
    document.documentElement.lang = lang;
    document.title = META[lang].title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', META[lang].desc);
    i18nNodes.forEach(function (n) { n.el.innerHTML = lang === 'id' ? n.id : n.en; });
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-lang') === lang ? 'true' : 'false');
    }
    langHooks.forEach(function (fn) { fn(); });
  };
  collectI18n();
  var langBtns = document.querySelectorAll('.lang-btn');
  for (var lb = 0; lb < langBtns.length; lb++) {
    langBtns[lb].addEventListener('click', function () {
      var next = this.getAttribute('data-lang');
      if (next === lang) return;
      lang = next;
      try { window.localStorage.setItem('rutz-lang', lang); } catch (e) {}
      applyLang();
    });
  }

  /* ----------------------------------------------------------------------
     1. SCROLL REVEAL
     ---------------------------------------------------------------------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
          decodeTitlesIn(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ----------------------------------------------------------------------
     1b. SECTION TITLE DECODE EFFECT
     ---------------------------------------------------------------------- */
  var GLYPHS = '!<>-_\\/[]{}=+*^?#01%&@$';

  var decodeTitle = function (title) {
    if (!title || title.dataset.decoded) return;
    title.dataset.decoded = '1';

    var numEl = title.querySelector('.num');
    var prefix = numEl ? numEl.textContent : '';
    var rest = '';
    for (var n = 0; n < title.childNodes.length; n++) {
      if (title.childNodes[n].nodeType === 3) rest += title.childNodes[n].textContent;
    }
    if (!rest.trim()) return;

    var total = rest.length;
    var frameMs = 34;
    var revealMs = total * 26; // chars lock in left-to-right
    var start = null;

    var render = function (elapsed) {
      var out = '';
      for (var i = 0; i < total; i++) {
        var ch = rest[i];
        if (ch === ' ') { out += ' '; continue; }
        var lockAt = (i / total) * revealMs;
        if (elapsed >= lockAt) {
          out += ch;
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      title.innerHTML = '';
      if (prefix) {
        var s = document.createElement('span');
        s.className = 'num';
        s.textContent = prefix;
        title.appendChild(s);
      }
      title.appendChild(document.createTextNode(out));
    };

    var step = function (ts) {
      if (start === null) start = ts;
      var elapsed = ts - start;
      if (elapsed >= revealMs + 90) {
        title.innerHTML = '';
        if (prefix) {
          var s = document.createElement('span');
          s.className = 'num';
          s.textContent = prefix;
          title.appendChild(s);
        }
        title.appendChild(document.createTextNode(rest));
        return;
      }
      render(elapsed);
      window.requestAnimationFrame(step);
    };

    if (reduceMotion) return;
    window.requestAnimationFrame(step);
  };

  function decodeTitlesIn(root) {
    if (!root || !root.querySelectorAll) return;
    var titles = root.querySelectorAll('.section-title');
    titles.forEach(function (t) { decodeTitle(t); });
  }

  /* ----------------------------------------------------------------------
     2. HERO TYPING EFFECT
     ---------------------------------------------------------------------- */
  var typingEl = document.getElementById('typing');
  var commands = [
    'python3 -m uvicorn app:main --reload',
    'php artisan serve --port=8000',
    'cargo build --release',
    'php artisan migrate --seed',
    'curl -X POST /api/artikel',
    'php artisan route:list --path=api',
    'php artisan test'
  ];

  if (typingEl) {
    if (reduceMotion) {
      typingEl.textContent = commands[0];
    } else {
      var cmdIndex = 0, charIndex = 0, deleting = false;

      var tick = function () {
        var cmd = commands[cmdIndex];
        if (!deleting) {
          charIndex++;
          typingEl.textContent = cmd.slice(0, charIndex);
          if (charIndex === cmd.length) {
            deleting = true;
            window.setTimeout(tick, 1500);
            return;
          }
          window.setTimeout(tick, 55 + Math.random() * 45);
        } else {
          charIndex--;
          typingEl.textContent = cmd.slice(0, charIndex);
          if (charIndex === 0) {
            deleting = false;
            cmdIndex = (cmdIndex + 1) % commands.length;
            window.setTimeout(tick, 380);
            return;
          }
          window.setTimeout(tick, 26);
        }
      };
      window.setTimeout(tick, 600);
    }
  }

  /* ----------------------------------------------------------------------
     3. BOOT LOG PANEL
     ---------------------------------------------------------------------- */
  var bootEl = document.getElementById('boot');
  var bootLines = [
    ['$ python3 --version', 'cmd'],
    ['Python 3.x (cli) · Laravel Artisan Terminal', 'accent'],
    ['$ php artisan --version', 'cmd'],
    ['Laravel Framework 8.x', 'hl'],
    ['$ php artisan route:list --path=api', 'cmd'],
    ['GET|HEAD  api/artikel ............ artikel.index', 'ok'],
    ['POST      api/artikel ............ artikel.store', 'ok'],
    ['GET|HEAD  api/artikel/{id} ....... artikel.show', 'ok'],
    ['PUT|PATCH api/artikel/{id} ....... artikel.update', 'ok'],
    ['DELETE    api/artikel/{id} ....... artikel.destroy', 'ok'],
    ['$ curl -i /api/artikel', 'cmd'],
    ['HTTP/1.1 200 OK · application/json', 'accent'],
    ['$ php artisan test --parallel', 'cmd'],
    ['PASS  Tests: 24 passed', 'ok'],
    ['$ cargo --version', 'cmd'],
    ['cargo 1.x — also in the toolbox', 'accent'],
    ['$ opencode --daily', 'cmd'],
    ['OpenCode ready · Claude · Gemini · Codex on standby', 'accent'],
    ['$ echo $STATUS', 'cmd'],
    ['open to collaborate', 'hl'],
    ['> ready_', 'accent']
  ];

  var bootShown = 0;
  var renderBoot = null;
  if (bootEl) {
    renderBoot = function (count) {
      bootShown = count;
      bootEl.textContent = '';
      for (var i = 0; i < count; i++) {
        var span = document.createElement('span');
        span.className = bootLines[i][1];
        span.textContent = tr(bootLines[i][0]) + '\n';
        bootEl.appendChild(span);
      }
    };
    langHooks.push(function () { renderBoot(bootShown); });

    if (reduceMotion) {
      renderBoot(bootLines.length);
    } else {
      var shown = 0;
      renderBoot(0);
      var bootTimer = window.setInterval(function () {
        shown++;
        renderBoot(shown);
        if (shown >= bootLines.length) window.clearInterval(bootTimer);
      }, 65);
    }
  }

  /* ----------------------------------------------------------------------
     4. INTERACTIVE TERMINAL
     ---------------------------------------------------------------------- */
  var out = document.getElementById('term-out');
  var form = document.getElementById('term-form');
  var input = document.getElementById('term-in');
  var termPanel = document.querySelector('.live-term');

  if (out && form && input) {
    var history = [];
    var historyIndex = -1;

    var scrollDown = function () { out.scrollTop = out.scrollHeight; };

    var print = function (text, cls) {
      var p = document.createElement('p');
      p.className = 't-line ' + (cls || 'out');
      p.textContent = text;
      out.appendChild(p);
      scrollDown();
    };

    var printHTML = function (html, cls) {
      var p = document.createElement('p');
      p.className = 't-line ' + (cls || 'out');
      p.innerHTML = html;
      out.appendChild(p);
      scrollDown();
    };

    var link = function (href, label) {
      return '<a href="' + href + '" target="_blank" rel="noopener">' + label + '</a>';
    };

    var printHelp = function () {
      print('Available commands:', 'accent');
      [
        ['help', 'show this list of commands'],
        ['whoami', 'short profile'],
        ['ls', 'list directory contents'],
        ['stack', 'technologies in use'],
        ['ai', 'AI command deck (daily agent)'],
        ['projects', 'list projects'],
        ['contact', 'how to reach me'],
        ['banner', 'print banner'],
        ['clear', 'clear the screen']
      ].forEach(function (row) {
        printHTML('<span class="k">' + row[0].padEnd(10) + '</span> ' + tr(row[1]));
      });
    };

    var printProjects = function () {
      print(tr('Larut — zero-dependency anime streaming cinema in Node.js, 16 test groups (Node.js)'), 'accent');
      printHTML('  ' + link('https://github.com/ImRutz/larut', 'github.com/ImRutz/larut'));
      print('');
      print(tr('Rutz Game — bilingual game top-up store written in Rattle, 109 checks (Rattle)'), 'accent');
      printHTML('  ' + link('https://github.com/ImRutz/rattle-game-shop', 'github.com/ImRutz/rattle-game-shop'));
      print('');
      print(tr('SpotRust v0.3.3 — SpotX-style Spotify ad-block patcher in Rust, hidden auto-patch task + no-window self-update'), 'accent');
      printHTML('  ' + link('https://github.com/ImRutz/SpotRust', 'github.com/ImRutz/SpotRust'));
      print('');
      print(tr('rust-dupfind — zero-dependency duplicate file finder CLI, 34 tests (Rust)'), 'accent');
      printHTML('  ' + link('https://github.com/ImRutz/rust-dupfind', 'github.com/ImRutz/rust-dupfind'));
      print('');
      print(tr('python-api — Task REST API with FastAPI + SQLite, 21 pytest tests (Python)'), 'accent');
      printHTML('  ' + link('https://github.com/ImRutz/python-api', 'github.com/ImRutz/python-api'));
      print('');
      print(tr('python-toolkit — zero-dependency pytool CLI, 49 unittest tests (Python)'), 'accent');
      printHTML('  ' + link('https://github.com/ImRutz/python-toolkit', 'github.com/ImRutz/python-toolkit'));
      print('');
      print(tr('laravel-api — REST API for Articles & Article Categories (Laravel 8)'), 'accent');
      printHTML('  ' + link('https://github.com/ImRutz/laravel-api', 'github.com/ImRutz/laravel-api'));
      print('');
      print(tr('Learning Laravel - REST API with 8 CRUD resources (Laravel 8)'), 'accent');
      printHTML('  ' + link('https://github.com/ImRutz/learning-laravel', 'github.com/ImRutz/learning-laravel'));
    };

    var printContact = function () {
      printHTML('GitHub  : ' + link('https://github.com/ImRutz', 'github.com/ImRutz'));
      printHTML('Discord : ' + link('https://discord.com/users/imrutz', 'discord.com/users/imrutz'));
      print(tr('Location: Indonesia'), 'out');
    };

    var printAI = function () {
      print(tr('AI COMMAND DECK — daily driver'), 'accent');
      [
        ['DAILY FAVORITE', 'OpenCode', 'Daily coding workflow, repo edits & terminal tasks'],
        ['DESIGN & UI', 'Claude', 'Interface design, layout crafting & architecture'],
        ['FREE & RESEARCH', 'Gemini', 'Free multimodal model for fast research & synthesis'],
        ['PROBLEM SOLVING', 'Codex', 'Code generation, debugging & algorithmic solving']
      ].forEach(function (row) {
        printHTML('<span class="k">' + tr(row[0]).padEnd(16) + '</span> <span class="white bold">' + row[1] + '</span> <span class="dim">— ' + tr(row[2]) + '</span>');
      });
    };

    var printBanner = function () {
      print('╔══════════════════════════════╗', 'hl');
      print('║  R U T Z  ·  backend_artisan ║', 'hl');
      print('║  laravel · php · rest api    ║', 'accent');
      print('╚══════════════════════════════╝', 'hl');
    };

    var run = function (raw) {
      var cmd = raw.trim();
      printHTML('<span class="prompt">rutz@imrutz:~$</span> ' + cmd.replace(/[<>&]/g, function (c) {
        return { '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c];
      }), 'cmd');
      if (!cmd) return;

      var parts = cmd.split(/\s+/);
      var name = parts[0].toLowerCase();

      switch (name) {
        case 'help':
        case '?':
          printHelp();
          break;
        case 'whoami':
          print(tr('Rutz · Backend Developer · Indonesia'), 'accent');
          print(tr('focus          : Laravel · REST API · Backend Development'), 'out');
          print(tr('also           : Python 3 · Rust'), 'out');
          print(tr('frontend       : HTML5 · CSS3 · JavaScript (vanilla)'), 'out');
          print(tr('favorite_tool  : python (daily driver)'), 'out');
          print(tr('favorite_agent : OpenCode (daily driver)'), 'out');
          break;
        case 'ls':
        case 'ls -la':
          print('about/   stack/   artisan/   ai/   projects/   contact/   README.md', 'accent');
          break;
        case 'stack':
          print('PHP 8 · Laravel 8 · Python 3 · Rust', 'accent');
          print('MySQL · Docker · Git · Postman · REST API', 'accent');
          print('HTML5 · CSS3 · JavaScript', 'accent');
          break;
        case 'ai':
        case 'agents':
        case 'opencode':
          printAI();
          break;
        case 'projects':
        case 'project':
          printProjects();
          break;
        case 'contact':
        case 'socials':
          printContact();
          break;
        case 'banner':
          printBanner();
          break;
        case 'clear':
          out.textContent = '';
          break;
        case 'date':
          print(new Date().toString(), 'out');
          break;
        case 'echo':
          print(parts.slice(1).join(' '), 'out');
          break;
        case 'exit':
          print(tr('logout — see you later 👋'), 'muted');
          break;
        default:
          print(tr('command not found: ') + name + tr(' — type "help"'), 'warn');
      }
    };

    var printWelcome = function () {
      print(tr('Rutz Artisan Terminal — v1.0'), 'accent');
      var intro = tr('Type help for the list of available commands.');
      printHTML(intro.replace('help', '<span class="k">help</span>'), 'muted');
    };
    var resetTerminal = function () {
      out.textContent = '';
      historyIndex = -1;
      printWelcome();
    };
    printWelcome();
    langHooks.push(resetTerminal);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = input.value;
      input.value = '';
      if (value.trim()) {
        history.unshift(value);
        if (history.length > 50) history.pop();
      }
      historyIndex = -1;
      run(value);
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex < history.length - 1) {
          historyIndex++;
          input.value = history[historyIndex];
          window.setTimeout(function () { input.setSelectionRange(input.value.length, input.value.length); }, 0);
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex > 0) {
          historyIndex--;
          input.value = history[historyIndex];
        } else {
          historyIndex = -1;
          input.value = '';
        }
      }
    });

    if (termPanel) {
      termPanel.addEventListener('click', function () { input.focus(); });
    }
  }

  /* ----------------------------------------------------------------------
     5. SCROLL PROGRESS BAR + ACTIVE NAV LINK
     ---------------------------------------------------------------------- */
  var bar = document.getElementById('scroll-bar');
  var ticking = false;

  var updateProgress = function () {
    ticking = false;
    if (!bar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.width = (ratio * 100).toFixed(2) + '%';
  };

  if (bar) {
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(updateProgress); }
    }, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = navLinks
    .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);

  var setActiveNav = function (id) {
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + id);
    });
  };

  if ('IntersectionObserver' in window && sections.length) {
    var visible = {};
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
      // pick the section closest to the top that is currently in the band
      var current = '';
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { current = sections[i].id; break; }
      }
      setActiveNav(current);
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach(function (sec) { navIO.observe(sec); });
  }

  /* ----------------------------------------------------------------------
     6. CURSOR-FOLLOW GLOW + 3D TILT ON CARDS
     ---------------------------------------------------------------------- */
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && !reduceMotion) {
    var tiltEls = document.querySelectorAll('.project, .stack-card, .agent-card');
    var MAX_TILT = 4.5; // degrees

    tiltEls.forEach(function (card) {
      card.classList.add('tilt');
      var raf = null;
      var rx = 0, ry = 0, mx = 50, my = 50;

      var apply = function () {
        raf = null;
        card.style.transform =
          'perspective(1000px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateZ(0)';
        card.style.setProperty('--mx', mx.toFixed(1) + '%');
        card.style.setProperty('--my', my.toFixed(1) + '%');
      };

      card.addEventListener('pointermove', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        var r = card.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width) * 100;
        my = ((e.clientY - r.top) / r.height) * 100;
        ry = ((mx - 50) / 50) * MAX_TILT;
        rx = -((my - 50) / 50) * MAX_TILT;
        card.classList.add('is-tilting');
        if (!raf) raf = window.requestAnimationFrame(apply);
      });

      card.addEventListener('pointerleave', function () {
        if (raf) { window.cancelAnimationFrame(raf); raf = null; }
        card.classList.remove('is-tilting');
        card.style.transform = '';
      });
    });
  }

  /* ----------------------------------------------------------------------
     7. PARTICLE CONSTELLATION CANVAS (ambient background)
     ---------------------------------------------------------------------- */
  var canvas = document.getElementById('fx-canvas');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var particles = [];
    var W = 0, H = 0, DPR = 1;
    var pointer = { x: -9999, y: -9999, active: false };
    var LINK_DIST = 130;
    var MOUSE_DIST = 170;
    var particleRaf = null;
    var lastFrame = 0;

    var COLORS = [
      [56, 189, 248],   // sky-400
      [56, 189, 248],
      [96, 165, 250],   // blue-400
      [125, 211, 252],  // sky-300
      [125, 211, 252],
      [186, 230, 253]   // sky-200
    ];

    var rand = function (min, max) { return min + Math.random() * (max - min); };

    var makeParticles = function () {
      var area = W * H;
      var count = Math.round(area / 15000);
      count = Math.max(26, Math.min(88, count));
      particles = [];
      for (var i = 0; i < count; i++) {
        var c = COLORS[Math.floor(Math.random() * COLORS.length)];
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: rand(-0.22, 0.22),
          vy: rand(-0.22, 0.22),
          r: rand(0.9, 2.1),
          c: c,
          a: rand(0.35, 0.8)
        });
      }
    };

    var resize = function () {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      makeParticles();
      if (reduceMotion) drawFrame();
    };

    var drawFrame = function () {
      ctx.clearRect(0, 0, W, H);

      // links between particles
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x, dy = p.y - q.y;
          var d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            var alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.22;
            ctx.strokeStyle = 'rgba(56, 189, 248, ' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // link to cursor
        if (pointer.active) {
          var mdx = p.x - pointer.x, mdy = p.y - pointer.y;
          var md2 = mdx * mdx + mdy * mdy;
          if (md2 < MOUSE_DIST * MOUSE_DIST) {
            var ma = (1 - Math.sqrt(md2) / MOUSE_DIST) * 0.38;
            ctx.strokeStyle = 'rgba(125, 211, 252, ' + ma.toFixed(3) + ')';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // particles
      for (var k = 0; k < particles.length; k++) {
        var pt = particles[k];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + pt.c[0] + ',' + pt.c[1] + ',' + pt.c[2] + ',' + pt.a.toFixed(3) + ')';
        ctx.fill();
      }
    };

    var stepParticles = function (ts) {
      particleRaf = null;
      // throttle to ~40fps to stay cheap
      if (ts - lastFrame < 24) {
        particleRaf = window.requestAnimationFrame(stepParticles);
        return;
      }
      lastFrame = ts;

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // gentle drift away from cursor
        if (pointer.active) {
          var dx = p.x - pointer.x, dy = p.y - pointer.y;
          var d = Math.sqrt(dx * dx + dy * dy) || 1;
          if (d < 110) {
            var force = (110 - d) / 110 * 0.05;
            p.x += (dx / d) * force;
            p.y += (dy / d) * force;
          }
        }

        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
      }

      drawFrame();

      if (!document.hidden) {
        particleRaf = window.requestAnimationFrame(stepParticles);
      }
    };

    var startParticles = function () {
      if (particleRaf === null) particleRaf = window.requestAnimationFrame(stepParticles);
    };

    resize();

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    });

    if (!reduceMotion) {
      window.addEventListener('pointermove', function (e) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }, { passive: true });
      window.addEventListener('pointerleave', function () { pointer.active = false; });
      document.addEventListener('pointerleave', function () { pointer.active = false; });

      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          if (particleRaf !== null) { window.cancelAnimationFrame(particleRaf); particleRaf = null; }
        } else {
          lastFrame = 0;
          startParticles();
        }
      });

      startParticles();
    }
  }

  /* ----------------------------------------------------------------------
     8. FOOTER YEAR
     ---------------------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyLang();
})();
