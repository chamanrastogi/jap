/* React 19 Learning Academy — shared behaviour
   Progress, navigation, quizzes and the sandboxed playground. */
(function () {
  'use strict';

  var A = window.REACT_ACADEMY;
  if (!A) return;

  var KEY = A.storageKey || 'react_academy_v1';
  var THEME_KEY = 'hub_theme';
  var base = document.body.getAttribute('data-ac-base');
  if (base === null) {
    base = location.pathname.indexOf('/react-academy/') !== -1 ? '' : 'react-academy/';
  }
  if (base && base.slice(-1) !== '/') base += '/';

  /* ---------------- state ---------------- */
  function loadState() {
    var blank = { completed: {}, bookmarks: {}, quiz: {}, recent: [] };
    try {
      var raw = JSON.parse(localStorage.getItem(KEY));
      if (!raw || typeof raw !== 'object') return blank;
      raw.completed = raw.completed || {};
      raw.bookmarks = raw.bookmarks || {};
      raw.quiz = raw.quiz || {};
      raw.recent = Array.isArray(raw.recent) ? raw.recent : [];
      return raw;
    } catch (e) {
      return blank;
    }
  }
  var state = loadState();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function lessons() {
    var out = [];
    A.levels.forEach(function (level) {
      level.modules.forEach(function (mod) {
        mod.lessons.forEach(function (l) {
          out.push({ level: level, module: mod, id: l.id, title: l.title, mins: l.mins, diff: l.diff });
        });
      });
    });
    return out;
  }
  var ALL = lessons();
  function findLesson(id) {
    for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) return ALL[i];
    return null;
  }
  function lessonUrl(id) {
    var item = findLesson(id);
    return item ? base + item.level.file + '#' + id : '#';
  }
  function isDone(id) { return !!state.completed[id]; }
  function isSaved(id) { return !!state.bookmarks[id]; }

  function doneInLevel(level) {
    var total = 0, done = 0;
    level.modules.forEach(function (m) {
      m.lessons.forEach(function (l) {
        total++;
        if (isDone(l.id)) done++;
      });
    });
    return { total: total, done: done, pct: total ? Math.round(done / total * 100) : 0 };
  }
  function overall() {
    var done = 0;
    ALL.forEach(function (l) { if (isDone(l.id)) done++; });
    return { done: done, total: ALL.length, pct: ALL.length ? Math.round(done / ALL.length * 100) : 0 };
  }
  function currentLevel() {
    for (var i = 0; i < A.levels.length; i++) {
      if (doneInLevel(A.levels[i]).done < doneInLevel(A.levels[i]).total) return A.levels[i];
    }
    return A.levels[A.levels.length - 1];
  }

  /* ---------------- helpers ---------------- */
  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var toastTimer;
  function toast(msg) {
    var t = document.querySelector('.ac-toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'ac-toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* ---------------- theme ---------------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-bs-theme', theme);
    document.querySelectorAll('[data-ac-theme] i, .theme-toggle-btn i').forEach(function (i) {
      i.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
    });
  }
  (function initTheme() {
    var stored = null;
    try { stored = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (stored) applyTheme(stored);
    document.querySelectorAll('[data-ac-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      });
    });
  })();

  /* ---------------- sidebar ---------------- */
  function buildSidebar() {
    var nav = document.querySelector('[data-ac-sidebar]');
    if (!nav) return;
    var currentLevel = parseInt(document.body.getAttribute('data-ac-level') || '0', 10);
    var currentId = location.hash ? location.hash.slice(1) : '';
    var html = '';

    A.levels.forEach(function (level) {
      var p = doneInLevel(level);
      html += '<div class="ac-nav-level">';
      html += '<div class="ac-nav-level__head"><span class="ac-dot"></span>';
      html += '<a href="' + esc(base + level.file) + '">Level ' + level.id + ' · ' + esc(level.title) + '</a>';
      html += '</div>';
      level.modules.forEach(function (mod) {
        mod.lessons.forEach(function (l) {
          var done = isDone(l.id) ? ' is-done' : '';
          var active = (currentLevel === level.id && currentId === l.id) ? ' active' : '';
          html += '<a class="ac-nav-link' + done + active + '" href="' + esc(base + level.file + '#' + l.id) + '">';
          html += '<span>' + esc(l.title) + '</span><i class="bi bi-check2 ac-check"></i></a>';
        });
      });
      html += '<div class="ac-nav-level__head" style="padding:2px 6px 4px;color:#8f88b2;letter-spacing:.04em;text-transform:none;">';
      html += p.done + ' / ' + p.total + ' complete';
      html += '</div></div>';
    });

    html += '<div class="ac-nav-level"><div class="ac-nav-level__head"><span class="ac-dot"></span>Practice</div>';
    A.extras.forEach(function (x) {
      html += '<a class="ac-nav-link" href="' + esc(base + x.file) + '"><i class="bi ' + esc(x.icon) + '"></i><span>' + esc(x.title) + '</span></a>';
    });
    html += '</div>';
    nav.innerHTML = html;
  }

  /* ---------------- search ---------------- */
  function initSearch() {
    var input = document.querySelector('[data-ac-search]');
    var box = document.querySelector('[data-ac-search-results]');
    if (!input || !box) return;

    function render(q) {
      q = q.trim().toLowerCase();
      if (!q) { box.classList.remove('open'); box.innerHTML = ''; return; }
      var hits = ALL.filter(function (l) {
        var hay = (l.title + ' ' + l.level.title + ' ' + l.module.title + ' ' + (A.keywords[l.id] || '')).toLowerCase();
        return hay.indexOf(q) !== -1;
      }).slice(0, 10);
      if (!hits.length) {
        box.innerHTML = '<div class="ac-search-empty">No lesson matches “' + esc(q) + '”.</div>';
      } else {
        box.innerHTML = hits.map(function (l) {
          return '<a href="' + esc(base + l.level.file + '#' + l.id) + '">' + esc(l.title) +
            '<small>Level ' + l.level.id + ' · ' + esc(l.level.title) + ' · ' + l.mins + ' min</small></a>';
        }).join('');
      }
      box.classList.add('open');
    }

    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('focus', function () { if (input.value) render(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { box.classList.remove('open'); input.blur(); }
      if (e.key === 'Enter') {
        var first = box.querySelector('a');
        if (first) location.href = first.getAttribute('href');
      }
    });
    document.addEventListener('click', function (e) {
      if (!box.contains(e.target) && e.target !== input) box.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault(); input.focus();
      }
    });
  }

  /* ---------------- dashboard ---------------- */
  function renderDashboard() {
    var root = document.querySelector('[data-ac-dashboard]');
    if (!root) return;
    var o = overall();
    var cur = currentLevel();
    var curP = doneInLevel(cur);

    function set(sel, value) {
      var node = root.querySelector(sel);
      if (node) node.textContent = value;
    }
    set('[data-ac="completed"]', o.done);
    set('[data-ac="total"]', o.total);
    set('[data-ac="pct"]', o.pct + '%');
    set('[data-ac="level"]', 'Level ' + cur.id);
    set('[data-ac="level-name"]', cur.title);
    set('[data-ac="saved"]', Object.keys(state.bookmarks).length);
    set('[data-ac="quiz"]', Object.keys(state.quiz).length);

    var ring = root.querySelector('[data-ac-ring]');
    if (ring) {
      ring.style.setProperty('--pct', o.pct);
      var label = ring.querySelector('span');
      if (label) label.textContent = o.pct + '%';
    }

    var fill = root.querySelector('[data-ac="overall-bar"]');
    if (fill) fill.style.width = o.pct + '%';

    var cont = root.querySelector('[data-ac="continue"]');
    if (cont) {
      var lastId = state.recent.length ? state.recent[0] : null;
      var last = lastId ? findLesson(lastId) : null;
      var next = null;
      if (last) {
        next = last;
      } else {
        for (var i = 0; i < ALL.length; i++) { if (!isDone(ALL[i].id)) { next = ALL[i]; break; } }
      }
      if (next) {
        cont.setAttribute('href', lessonUrl(next.id));
        set('[data-ac="continue-title"]', next.title);
        set('[data-ac="continue-meta"]', last
          ? 'Level ' + last.level.id + ' · ' + last.mins + ' min · pick up where you left off'
          : 'Start Level ' + next.level.id + ' · ' + next.mins + ' min');
      }
    }

    var grid = root.querySelector('[data-ac="levels"]');
    if (grid) {
      grid.innerHTML = A.levels.map(function (level) {
        var p = doneInLevel(level);
        return '<a class="ac-level-card" href="' + esc(base + level.file) + '">' +
          '<div class="ac-level-card__top"><span class="ac-level-card__num">LEVEL ' + level.id + '</span>' +
          '<span class="ac-pill ac-pill--' + (level.id < 3 ? 'beginner' : level.id < 5 ? 'advanced' : 'expert') + '">' + esc(level.label) + '</span></div>' +
          '<h4>' + esc(level.title) + '</h4>' +
          '<p>' + esc(level.tagline) + '</p>' +
          '<div class="ac-bar"><span style="width:' + p.pct + '%"></span></div>' +
          '<div class="ac-level-card__meta"><span>' + p.done + ' / ' + p.total + ' lessons</span><span>' + p.pct + '%</span></div>' +
          '</a>';
      }).join('');
    }

    var recentBox = root.querySelector('[data-ac="recent"]');
    if (recentBox) {
      var recent = state.recent.map(findLesson).filter(Boolean).slice(0, 5);
      recentBox.innerHTML = recent.length ? recent.map(function (l) {
        return '<li><i class="bi bi-clock-history"></i><a href="' + esc(lessonUrl(l.id)) + '">' + esc(l.title) + '</a>' +
          '<span class="ac-list__meta">L' + l.level.id + '</span></li>';
      }).join('') : '<li class="ac-muted">No lessons viewed yet. Start with Level 1.</li>';
    }

    var savedBox = root.querySelector('[data-ac="bookmark-list"]');
    if (savedBox) {
      var saved = Object.keys(state.bookmarks).map(findLesson).filter(Boolean).slice(0, 5);
      savedBox.innerHTML = saved.length ? saved.map(function (l) {
        return '<li><i class="bi bi-bookmark-fill"></i><a href="' + esc(lessonUrl(l.id)) + '">' + esc(l.title) + '</a>' +
          '<span class="ac-list__meta">L' + l.level.id + '</span></li>';
      }).join('') : '<li class="ac-muted">Bookmark a lesson to keep it here.</li>';
    }

    var badges = root.querySelector('[data-ac="badges"]');
    if (badges) {
      var defs = [
        { id: 'first', label: 'First steps', icon: 'bi-rocket', ok: o.done >= 1 },
        { id: 'level1', label: 'Fundamentals done', icon: 'bi-1-circle', ok: (function () { var p = doneInLevel(A.levels[0]); return p.total > 0 && p.done === p.total; })() },
        { id: 'quiz', label: 'Quiz ace', icon: 'bi-patch-check', ok: Object.keys(state.quiz).some(function (k) { return state.quiz[k] >= 100; }) },
        { id: 'half', label: 'Halfway there', icon: 'bi-graph-up', ok: o.pct >= 50 },
        { id: 'saved', label: 'Curator', icon: 'bi-bookmarks', ok: Object.keys(state.bookmarks).length >= 5 },
        { id: 'graduate', label: 'Academy graduate', icon: 'bi-mortarboard', ok: o.total > 0 && o.done === o.total }
      ];
      badges.innerHTML = defs.map(function (b) {
        return '<span class="ac-badge' + (b.ok ? ' earned' : '') + '"><i class="bi ' + b.icon + '"></i>' + esc(b.label) + '</span>';
      }).join('');
    }

    var status = root.querySelector('[data-ac="status"]');
    if (status) {
      status.textContent = o.done === o.total
        ? 'Course complete — nice work. Revisit projects and interview prep next.'
        : o.done === 0
          ? 'Fresh start. Level 1 takes about 8–10 hours.'
          : o.done + ' of ' + o.total + ' lessons complete. Keep going.';
    }
  }

  /* ---------------- lesson state + pager ---------------- */
  function initLessonControls() {
    document.querySelectorAll('[data-ac-complete]').forEach(function (btn) {
      var id = btn.getAttribute('data-ac-complete');
      paintComplete(btn, id);
      btn.addEventListener('click', function () {
        if (isDone(id)) delete state.completed[id];
        else { state.completed[id] = Date.now(); toast('Lesson marked complete'); }
        save();
        paintComplete(btn, id);
        buildSidebar();
        renderDashboard();
      });
    });

    document.querySelectorAll('[data-ac-bookmark]').forEach(function (btn) {
      var id = btn.getAttribute('data-ac-bookmark');
      paintBookmark(btn, id);
      btn.addEventListener('click', function () {
        if (isSaved(id)) { delete state.bookmarks[id]; toast('Bookmark removed'); }
        else { state.bookmarks[id] = Date.now(); toast('Lesson bookmarked'); }
        save();
        paintBookmark(btn, id);
        renderDashboard();
      });
    });

    function paintComplete(btn, id) {
      var done = isDone(id);
      btn.classList.toggle('is-on', done);
      btn.innerHTML = '<i class="bi ' + (done ? 'bi-check-circle-fill' : 'bi-check-circle') + '"></i>' +
        (done ? 'Completed' : 'Mark complete');
      btn.setAttribute('aria-pressed', done ? 'true' : 'false');
    }
    function paintBookmark(btn, id) {
      var saved = isSaved(id);
      btn.classList.toggle('is-on', saved);
      btn.innerHTML = '<i class="bi ' + (saved ? 'bi-bookmark-fill' : 'bi-bookmark') + '"></i>' +
        (saved ? 'Bookmarked' : 'Bookmark');
      btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    }

    document.querySelectorAll('[data-ac-lesson]').forEach(function (section) {
      var id = section.id;
      var item = findLesson(id);
      if (!item) return;
      if (!section.querySelector('.ac-pager')) {
        var idx = ALL.indexOf(item);
        var prev = ALL[idx - 1], next = ALL[idx + 1];
        var pager = el('<div class="ac-pager"></div>');
        if (prev) {
          pager.appendChild(el('<a class="prev" href="' + esc(base + prev.level.file + '#' + prev.id) + '">' +
            '<small><i class="bi bi-arrow-left"></i> Previous</small>' + esc(prev.title) + '</a>'));
        } else {
          pager.appendChild(el('<span></span>'));
        }
        if (next) {
          pager.appendChild(el('<a class="next" href="' + esc(base + next.level.file + '#' + next.id) + '">' +
            '<small>Next <i class="bi bi-arrow-right"></i></small>' + esc(next.title) + '</a>'));
        }
        section.appendChild(pager);
      }
    });
  }

  function recordVisit() {
    if (!ALL.length) return;
    var id = location.hash ? location.hash.slice(1) : '';
    var item = findLesson(id);
    if (!item) return;
    state.recent = state.recent.filter(function (x) { return x !== id; });
    state.recent.unshift(id);
    state.recent = state.recent.slice(0, 8);
    state.last = { level: item.level.id, lesson: id, ts: Date.now() };
    save();
    buildSidebar();
    renderDashboard();
  }

  /* ---------------- TOC ---------------- */
  function initToc() {
    var toc = document.querySelector('[data-ac-toc]');
    if (!toc) return;
    var sections = Array.prototype.slice.call(document.querySelectorAll('.ac-lesson[id]'));
    if (!sections.length) return;
    var current = null;

    function build(section) {
      if (!section || section === current) return;
      current = section;
      var item = findLesson(section.id);
      var head = section.querySelector('h2');
      var html = '<div class="ac-toc__title">On this lesson</div>';
      html += '<a href="#' + section.id + '">' + esc(head ? head.textContent.trim() : section.id) + '</a>';
      section.querySelectorAll('h3[id]').forEach(function (h) {
        html += '<a class="sub" href="#' + h.id + '">' + esc(h.textContent.trim()) + '</a>';
      });
      if (item) {
        var p = doneInLevel(item.level);
        html += '<div class="ac-toc__progress"><strong>' + p.done + '/' + p.total + '</strong> lessons done in Level ' + item.level.id + '<div class="ac-bar" style="margin-top:.5rem"><span style="width:' + p.pct + '%"></span></div></div>';
      }
      toc.innerHTML = html;
    }

    build(sections[0]);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        var visible = entries.filter(function (e) { return e.isIntersecting; });
        if (visible.length) build(visible[0].target);
      }, { rootMargin: '-20% 0px -65% 0px' });
      sections.forEach(function (s) { io.observe(s); });
    }

    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target && target.classList.contains('ac-lesson')) build(target);
    }
  }

  /* ---------------- syntax highlight for lesson code ---------------- */
  function escHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function highlight(code) {
    var re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b(const|let|var|function|return|if|else|for|while|new|class|extends|import|from|export|default|async|await|try|catch|finally|throw|typeof|instanceof|in|of|switch|case|break|continue|do|delete|void|yield|static)\b|\b(true|false|null|undefined|this|NaN|Infinity)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Z][A-Za-z0-9_]*)\b/g;
    var out = '', last = 0, m;
    while ((m = re.exec(code))) {
      out += escHtml(code.slice(last, m.index));
      var cls = m[1] ? 'cm' : m[2] ? 'str' : m[3] ? 'kw' : m[4] ? 'kw' : m[5] ? 'num' : 'tp';
      out += '<span class="' + cls + '">' + escHtml(m[0]) + '</span>';
      last = re.lastIndex;
    }
    out += escHtml(code.slice(last));
    return out;
  }
  function initHighlight() {
    document.querySelectorAll('pre code[data-lang]').forEach(function (code) {
      code.innerHTML = highlight(code.textContent);
    });
  }

  /* ---------------- copy buttons ---------------- */
  function initCopy() {
    document.querySelectorAll('pre').forEach(function (pre) {
      if (pre.querySelector('.ac-copy')) return;
      var code = pre.querySelector('code');
      if (!code) return;
      var btn = document.createElement('button');
      btn.className = 'ac-copy';
      btn.type = 'button';
      btn.textContent = 'Copy';
      btn.addEventListener('click', function () {
        var text = code.innerText;
        function ok() {
          btn.textContent = 'Copied';
          btn.classList.add('done');
          setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1600);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(ok, function () { fallback(text, ok); });
        } else fallback(text, ok);
      });
      pre.appendChild(btn);
    });
    function fallback(text, done) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('Press Ctrl+C to copy'); }
      ta.remove();
    }
  }

  /* ---------------- quiz ---------------- */
  function initQuizzes() {
    document.querySelectorAll('[data-ac-quiz]').forEach(function (quiz) {
      var id = quiz.getAttribute('data-ac-quiz');
      var questions = Array.prototype.slice.call(quiz.querySelectorAll('.ac-question'));
      var scoreEl = quiz.querySelector('[data-ac-quiz-score]');
      var msg = quiz.querySelector('[data-ac-quiz-msg]');
      var retry = quiz.querySelector('[data-ac-quiz-retry]');

      function reset() {
        quiz.dataset.answered = '0';
        questions.forEach(function (q) {
          q.dataset.picked = '';
          q.querySelectorAll('.ac-option').forEach(function (b) {
            b.disabled = false;
            b.classList.remove('is-correct', 'is-wrong');
          });
          var ans = q.querySelector('.ac-answer');
          if (ans) ans.hidden = true;
        });
        if (scoreEl) scoreEl.textContent = '0 / ' + questions.length;
        if (msg) msg.textContent = 'Pick one answer per question.';
      }

      quiz.addEventListener('click', function (e) {
        var btn = e.target.closest('.ac-option');
        if (!btn || btn.disabled) return;
        var q = btn.closest('.ac-question');
        if (!q || q.dataset.picked) return;
        var answer = q.getAttribute('data-answer');
        var picked = btn.getAttribute('data-opt');
        q.dataset.picked = picked;
        q.querySelectorAll('.ac-option').forEach(function (b) {
          b.disabled = true;
          if (b.getAttribute('data-opt') === answer) b.classList.add('is-correct');
        });
        if (picked !== answer) btn.classList.add('is-wrong');
        var ans = q.querySelector('.ac-answer');
        if (ans) ans.hidden = false;

        var answered = parseInt(quiz.dataset.answered || '0', 10) + 1;
        quiz.dataset.answered = answered;
        var correct = questions.filter(function (x) { return x.dataset.picked === x.getAttribute('data-answer'); }).length;
        if (scoreEl) scoreEl.textContent = correct + ' / ' + questions.length;
        if (answered === questions.length) {
          var pct = Math.round(correct / questions.length * 100);
          if (!state.quiz[id] || pct > state.quiz[id]) { state.quiz[id] = pct; save(); }
          if (msg) msg.textContent = correct === questions.length
            ? 'Perfect score. Move on when ready.'
            : 'Score ' + pct + '%. Read the explanations, then retry.';
          renderDashboard();
        }
      });

      if (retry) retry.addEventListener('click', reset);
      reset();
    });
  }

  /* ---------------- playground ---------------- */
  var pgFrames = new Map();
  window.addEventListener('message', function (e) {
    var data = e.data;
    if (!data || data.acConsole !== true) return;
    Array.from(pgFrames.keys()).forEach(function (frame) {
      if (frame.contentWindow === e.source) {
        var out = pgFrames.get(frame);
        var line = (data.kind === 'error' ? '✖ ' : data.kind === 'warn' ? '⚠ ' : '› ') + data.text;
        out.textContent += (out.textContent ? '\n' : '') + line;
        out.scrollTop = out.scrollHeight;
      }
    });
  });

  function initPlaygrounds() {
    document.querySelectorAll('[data-ac-playground]').forEach(function (pg) {
      var frame = pg.querySelector('[data-pg-output]');
      var consoleOut = pg.querySelector('[data-pg-console]');
      var runBtn = pg.querySelector('[data-pg-run]');
      var resetBtn = pg.querySelector('[data-pg-reset]');
      var editors = {};
      pg.querySelectorAll('[data-pg-editor]').forEach(function (ta) {
        editors[ta.getAttribute('data-pg-editor')] = ta;
        ta.dataset.original = ta.value;
      });
      if (!frame) return;
      pgFrames.set(frame, consoleOut || { textContent: '' });

      pg.querySelectorAll('[data-pg-tab]').forEach(function (tab) {
        tab.addEventListener('click', function () {
          var name = tab.getAttribute('data-pg-tab');
          pg.querySelectorAll('[data-pg-tab]').forEach(function (t) { t.classList.toggle('active', t === tab); });
          pg.querySelectorAll('[data-pg-editors]').forEach(function (pane) {
            pane.classList.toggle('active', pane.getAttribute('data-pg-editors') === name);
          });
        });
      });

      function run() {
        if (consoleOut) consoleOut.textContent = '';
        var html = editors.html ? editors.html.value : '';
        var css = editors.css ? editors.css.value : '';
        var js = editors.js ? editors.js.value : '';
        var bridge = '<script>function send(kind,args){try{parent.postMessage({acConsole:true,kind:kind,text:Array.from(args).map(function(a){try{return typeof a==="object"?JSON.stringify(a):String(a)}catch(e){return String(a)}}).join(" ")}, "*")}catch(e){}}' +
          '["log","warn","error"].forEach(function(k){var orig=console[k];console[k]=function(){send(k,arguments);orig.apply(console,arguments)}});' +
          'window.addEventListener("error",function(e){send("error",[e.message])});<\/script>';
        var doc = '<!doctype html><html><head><meta charset="utf-8"><style>html,body{font-family:system-ui,Segoe UI,sans-serif;margin:0;padding:14px;color:#16112b;background:#fff}button,input{font:inherit}button{border:1px solid #cbd5e1;background:#f8fafc;border-radius:6px;padding:.35rem .7rem;cursor:pointer}button:hover{background:#eef2ff}' + css + '</style></head><body>' + html + bridge;
        if (js) doc += '<script>try{' + js.replace(/<\/script>/gi, '<\\/script>') + '}catch(e){send("error",[e.message])}<\/script>';
        doc += '</body></html>';
        frame.srcdoc = doc;
      }

      if (runBtn) runBtn.addEventListener('click', run);
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          Object.keys(editors).forEach(function (k) { editors[k].value = editors[k].dataset.original || ''; });
          run();
          toast('Playground reset');
        });
      }
      run();
    });
  }

  /* ---------------- read bar ---------------- */
  function initReadbar() {
    var bar = document.querySelector('.ac-readbar span');
    if (!bar) return;
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0;
      bar.style.width = pct + '%';
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------------- mobile menu ---------------- */
  function initMenu() {
    var toggle = document.querySelector('[data-ac-menu]');
    var sidebar = document.querySelector('.ac-sidebar');
    if (!toggle || !sidebar) return;
    toggle.addEventListener('click', function () { sidebar.classList.toggle('open'); });
    document.addEventListener('click', function (e) {
      if (window.innerWidth > 991) return;
      if (!sidebar.contains(e.target) && e.target !== toggle && !toggle.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
    sidebar.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { if (window.innerWidth <= 991) sidebar.classList.remove('open'); });
    });
  }

  /* ---------------- boot ---------------- */
  buildSidebar();
  initSearch();
  renderDashboard();
  initLessonControls();
  recordVisit();
  initToc();
  initHighlight();
  initCopy();
  initQuizzes();
  initPlaygrounds();
  initReadbar();
  initMenu();

  window.addEventListener('hashchange', function () {
    recordVisit();
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
