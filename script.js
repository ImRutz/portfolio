/* ==========================================================================
   RUTZ — Laravel Artisan Terminal Portfolio
   1. scroll reveal   2. hero typing   3. boot log   4. interactive terminal
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ----------------------------------------------------------------------
     2. HERO TYPING EFFECT
     ---------------------------------------------------------------------- */
  var typingEl = document.getElementById('typing');
  var commands = [
    'php artisan serve --port=8000',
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
    ['$ php -v', 'cmd'],
    ['PHP 8.x (cli) · Laravel Artisan Terminal', 'accent'],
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
    ['$ echo $STATUS', 'cmd'],
    ['open to collaborate', 'hl'],
    ['> ready_', 'accent']
  ];

  if (bootEl) {
    var renderBoot = function (count) {
      bootEl.textContent = '';
      for (var i = 0; i < count; i++) {
        var span = document.createElement('span');
        span.className = bootLines[i][1];
        span.textContent = bootLines[i][0] + '\n';
        bootEl.appendChild(span);
      }
    };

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
      print('Perintah yang tersedia:', 'accent');
      [
        ['help', 'tampilkan daftar perintah ini'],
        ['whoami', 'profil singkat'],
        ['ls', 'lihat isi direktori'],
        ['stack', 'teknologi yang dipakai'],
        ['projects', 'daftar project'],
        ['contact', 'cara menghubungi'],
        ['banner', 'cetak banner'],
        ['clear', 'bersihkan layar']
      ].forEach(function (row) {
        printHTML('<span class="k">' + row[0].padEnd(10) + '</span> ' + row[1]);
      });
    };

    var printProjects = function () {
      print('laravel-api — REST API Artikel & Kategori Artikel (Laravel 8)', 'accent');
      printHTML('  ' + link('https://github.com/ImRutz/laravel-api', 'github.com/ImRutz/laravel-api'));
      print('');
      print('laravel-belajar — REST API 8 resource CRUD (Laravel 8)', 'accent');
      printHTML('  ' + link('https://github.com/ImRutz/laravel-belajar', 'github.com/ImRutz/laravel-belajar'));
    };

    var printContact = function () {
      printHTML('GitHub   : ' + link('https://github.com/ImRutz', 'github.com/ImRutz'));
      printHTML('Facebook : ' + link('https://www.facebook.com/PravaneoDiaz/', 'facebook.com/PravaneoDiaz'));
      print('Lokasi   : Indonesia', 'out');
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
          print('Rutz · Backend Developer · Indonesia', 'accent');
          print('focus : Laravel · REST API · Backend Development', 'out');
          break;
        case 'ls':
        case 'ls -la':
          print('about/   stack/   projects/   contact/   README.md', 'accent');
          break;
        case 'stack':
          print('PHP 8 · Laravel 8 · MySQL · Docker · Git', 'accent');
          print('REST API · HTML5 · CSS3 · JavaScript', 'accent');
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
          print('logout — sampai jumpa 👋', 'muted');
          break;
        default:
          print('command not found: ' + name + ' — ketik "help"', 'warn');
      }
    };

    print('Rutz Artisan Terminal — v1.0', 'accent');
    printHTML('Ketik <span class="k">help</span> untuk daftar perintah yang tersedia.', 'muted');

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
     5. FOOTER YEAR
     ---------------------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
