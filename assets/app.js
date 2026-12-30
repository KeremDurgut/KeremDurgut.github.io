/* kerem.durgut — küçük, bağımlılıksız etkileşimler:
   dil (TR/EN), renk teması, saatler, e-posta kopyalama, mini terminal. */
(() => {
  'use strict';

  const root = document.documentElement;
  const live = document.getElementById('live');
  const isHome = Boolean(document.querySelector('.bento'));
  const pageId = document.body.dataset.page || (isHome ? 'home' : '');
  const HOME_TZ = 'Europe/Istanbul';
  const ACCENTS = ['red', 'amber', 'green', 'blue', 'violet'];
  const VISITOR_TZ = (() => {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; }
    catch { return 'UTC'; }
  })();

  /* ---------- sözlükler ---------- */
  const META = {
    home: {
      tr: {
        title: 'Kerem Durgut · Bilgisayar Mühendisliği Öğrencisi',
        desc: "Kerem Durgut'un kişisel portfolyosu: Gazi Üniversitesi'nde Bilgisayar Mühendisliği öğrencisi; Linux, düşük seviyeli sistemler ve açık kaynak.",
      },
      en: {
        title: 'Kerem Durgut · Computer Engineering Student',
        desc: 'Personal portfolio of Kerem Durgut, a Computer Engineering student at Gazi University into Linux, low-level systems and open source.',
      },
    },
    now: {
      tr: {
        title: 'Şu an · Kerem Durgut',
        desc: 'Kerem Durgut şu an ne yapıyor: Gazi Üniversitesi Bilgisayar Mühendisliği 4. sınıf, GaziSiber, PardusC, GazOS Linux; Linux sistem mühendisliği ve low-level yazılım.',
      },
      en: {
        title: 'Now · Kerem Durgut',
        desc: 'What Kerem Durgut is focused on now: 4th-year Computer Engineering at Gazi University, GaziSiber, PardusC, GazOS Linux, Linux systems engineering and low-level software.',
      },
    },
  };

  const STR = {
    tr: {
      whoami: 'kerem · bilgisayar mühendisliği öğrencisi',
      termHelp: 'komutlar: help, whoami, ls, cat <dosya>, date, clear',
      ls: 'about.txt  interests.txt  projects/  contact.txt',
      catAbout: "Gazi Üniversitesi'nde Bilgisayar Mühendisliği öğrencisiyim; Linux, düşük seviyeli sistemler ve açık kaynakla ilgileniyorum.",
      catInterests: 'linux, kernel, açık kaynak, düşük seviyeli sistemler, qt',
      catProjects: "Pardus Community, GazOS Linux, ApodEngine, virtual_led · hepsi GitHub'da.",
      catContact: 'contact@keremdurgut.me · github.com/KeremDurgut',
      catUsage: 'kullanım: cat <dosya> (dosyaları görmek için ls)',
      noFile: (f) => `dosya bulunamadı: ${f} (ls dene)`,
      notFound: (c) => `komut bulunamadı: ${c} ('help' dene)`,
      copied: 'E-posta kopyalandı',
      copyFail: 'Kopyalanamadı, elle seçebilirsin',
      same: 'Türkiye ile aynı saat dilimindesin',
      ahead: (h, m) => `Türkiye saati senden ${h} saat${m ? ' ' + m + ' dakika' : ''} önde`,
      behind: (h, m) => `Türkiye saati senden ${h} saat${m ? ' ' + m + ' dakika' : ''} geride`,
      colors: { red: 'kırmızı', amber: 'sarı', green: 'yeşil', blue: 'mavi', violet: 'mor' },
    },
    en: {
      whoami: 'kerem · computer engineering student',
      termHelp: 'commands: help, whoami, ls, cat <file>, date, clear',
      ls: 'about.txt  interests.txt  projects/  contact.txt',
      catAbout: 'I study Computer Engineering at Gazi University; into Linux, low-level systems and open source.',
      catInterests: 'linux, kernel, open source, low-level systems, qt',
      catProjects: 'Pardus Community, GazOS Linux, ApodEngine, virtual_led · all on GitHub.',
      catContact: 'contact@keremdurgut.me · github.com/KeremDurgut',
      catUsage: 'usage: cat <file> (use ls to list files)',
      noFile: (f) => `no such file: ${f} (try ls)`,
      notFound: (c) => `command not found: ${c} (try 'help')`,
      copied: 'Email copied',
      copyFail: 'Copy failed, select it manually',
      same: 'You are in the same time zone as Turkey',
      ahead: (h, m) => `Turkey is ${h}h${m ? ' ' + m + 'm' : ''} ahead of you`,
      behind: (h, m) => `Turkey is ${h}h${m ? ' ' + m + 'm' : ''} behind you`,
      colors: { red: 'red', amber: 'amber', green: 'green', blue: 'blue', violet: 'violet' },
    },
  };

  /* ---------- i18n: data-en ile TR <-> EN ---------- */
  let lang = 'tr';
  const trHtml = new Map();
  const trAttrs = new Map();
  const ATTRS = ['aria-label', 'title', 'placeholder', 'alt'];

  document.querySelectorAll('[data-en]').forEach((el) => trHtml.set(el, el.innerHTML));
  document
    .querySelectorAll('[data-en-aria-label], [data-en-title], [data-en-placeholder], [data-en-alt]')
    .forEach((el) => {
      const saved = {};
      ATTRS.forEach((attr) => {
        if (el.hasAttribute('data-en-' + attr)) saved[attr] = el.getAttribute(attr);
      });
      trAttrs.set(el, saved);
    });

  const setMeta = (name, content, isProp) => {
    const sel = isProp ? `meta[property="${name}"]` : `meta[name="${name}"]`;
    const tag = document.querySelector(sel);
    if (tag) tag.setAttribute('content', content);
  };

  function applyLang(next, persist = true) {
    lang = next === 'en' ? 'en' : 'tr';
    root.lang = lang;
    if (persist) {
      try { localStorage.setItem('kd-lang', lang); } catch { /* gizli mod */ }
    }

    const meta = META[pageId] && META[pageId][lang];
    if (meta) {
      document.title = meta.title;
      setMeta('description', meta.desc);
      setMeta('og:title', meta.title, true);
      setMeta('og:description', meta.desc, true);
    }

    trHtml.forEach((html, el) => {
      el.innerHTML = lang === 'en' ? el.dataset.en : html;
    });
    trAttrs.forEach((saved, el) => {
      ATTRS.forEach((attr) => {
        if (!(attr in saved)) return;
        const value = lang === 'en' ? el.getAttribute('data-en-' + attr) : saved[attr];
        if (value != null) el.setAttribute(attr, value);
      });
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === lang));
    });
    document.querySelectorAll('.copy-btn.copied').forEach((btn) => btn.classList.remove('copied'));

    updateAccentLabel();
    resetTerminal();
    updateClocks();
  }

  /* ---------- renk teması ---------- */
  function updateAccentLabel() {
    const el = document.querySelector('[data-accent-name]');
    if (!el) return;
    const current = ACCENTS.includes(root.dataset.accent) ? root.dataset.accent : 'red';
    el.textContent = STR[lang].colors[current];
  }

  function setAccent(name, persist = true) {
    const accent = ACCENTS.includes(name) ? name : 'red';
    root.dataset.accent = accent;
    document.querySelectorAll('[data-set-accent]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.setAccent === accent));
    });
    updateAccentLabel();
    if (persist) {
      try { localStorage.setItem('kd-accent', accent); } catch { /* gizli mod */ }
    }
  }

  /* ---------- saatler ---------- */
  const clockEls = [...document.querySelectorAll('[data-clock]')];

  function tzParts(tz, date) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(date);
    const get = (type) => parts.find((p) => p.type === type)?.value ?? '00';
    return { hour: Number(get('hour')), minute: Number(get('minute')) };
  }

  function minutesInTz(tz, date) {
    const { hour, minute } = tzParts(tz, date);
    return hour * 60 + minute;
  }

  function formatTime(tz, date) {
    const { hour, minute } = tzParts(tz, date);
    return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  }

  function tzShort(tz, date) {
    try {
      const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'short' }).formatToParts(date);
      return parts.find((p) => p.type === 'timeZoneName')?.value ?? tz;
    } catch {
      return tz;
    }
  }

  function diffLabel(date) {
    let diff = (((minutesInTz(HOME_TZ, date) - minutesInTz(VISITOR_TZ, date) + 720) % 1440) + 1440) % 1440 - 720;
    if (diff === 0) return STR[lang].same;
    const abs = Math.abs(diff);
    const hours = Math.floor(abs / 60);
    const minutes = abs % 60;
    return diff > 0 ? STR[lang].ahead(hours, minutes) : STR[lang].behind(hours, minutes);
  }

  function updateClocks() {
    if (!clockEls.length) return;
    const now = new Date();
    clockEls.forEach((clock) => {
      const tz = clock.dataset.clock === 'home' ? HOME_TZ : VISITOR_TZ;
      const timeEl = clock.querySelector('[data-time]');
      const zoneEl = clock.querySelector('[data-zone]');
      const fill = clock.querySelector('[data-fill]');
      const dot = clock.querySelector('[data-dot]');
      const minutes = minutesInTz(tz, now);
      const pct = (minutes / 1440) * 100;
      if (timeEl) {
        timeEl.textContent = formatTime(tz, now);
        timeEl.dateTime = now.toISOString();
      }
      if (zoneEl) zoneEl.textContent = tzShort(tz, now);
      if (fill) fill.style.width = `${pct}%`;
      if (dot) dot.style.left = `${pct}%`;
    });
    const diffEl = document.querySelector('[data-diff]');
    if (diffEl) diffEl.textContent = diffLabel(now);
  }

  /* ---------- e-posta kopyalama ---------- */
  function fallbackCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    area.remove();
    return ok;
  }

  let copyTimer = 0;
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy || '';
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = fallbackCopy(text);
      }
      if (ok) {
        btn.classList.add('copied');
        if (live) live.textContent = STR[lang].copied;
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          btn.classList.remove('copied');
          if (live) live.textContent = '';
        }, 1800);
      } else if (live) {
        live.textContent = STR[lang].copyFail;
      }
    });
  });

  /* ---------- mini terminal ---------- */
  const termOut = document.getElementById('term-out');
  const termForm = document.getElementById('term-form');
  const termInput = document.getElementById('term-input');
  const termBody = document.getElementById('term-body');
  const termCard = document.querySelector('.term');
  const history = [];
  let historyIndex = 0;

  function termScroll() {
    if (termBody) termBody.scrollTop = termBody.scrollHeight;
  }

  function addCmd(cmd) {
    if (!termOut) return;
    const line = document.createElement('p');
    line.className = 'term-line cmd';
    const prompt = document.createElement('span');
    prompt.className = 'term-prompt';
    prompt.textContent = 'kerem@pardus:~$';
    line.append(prompt, document.createTextNode(' ' + cmd));
    termOut.append(line);
  }

  function addOut(text, kind = 'out') {
    if (!termOut) return;
    const line = document.createElement('p');
    line.className = `term-line ${kind}`;
    line.textContent = text;
    termOut.append(line);
  }

  function resetTerminal() {
    if (!termOut) return;
    termOut.replaceChildren();
    addCmd('whoami');
    addOut(STR[lang].whoami);
    termScroll();
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd || !termOut) return;
    const low = cmd.toLowerCase();
    if (low === 'clear') {
      termOut.replaceChildren();
      return;
    }
    addCmd(cmd);
    const t = STR[lang];
    if (low === 'help') addOut(t.termHelp);
    else if (low === 'whoami') addOut(t.whoami);
    else if (low === 'ls') addOut(t.ls);
    else if (low === 'date') {
      addOut(new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date()));
    } else if (low === 'cat') {
      addOut(t.catUsage, 'err');
    } else if (low.startsWith('cat ')) {
      const file = low.slice(4).trim().replace(/^\.\//, '');
      const files = {
        'about.txt': t.catAbout,
        'interests.txt': t.catInterests,
        'projects': t.catProjects,
        'projects/': t.catProjects,
        'contact.txt': t.catContact,
      };
      if (file in files) addOut(files[file]);
      else addOut(t.noFile(file), 'err');
    } else {
      addOut(t.notFound(cmd), 'err');
    }
    termScroll();
  }

  if (termForm && termInput) {
    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = termInput.value;
      termInput.value = '';
      if (value.trim()) {
        history.push(value.trim());
        historyIndex = history.length;
      }
      runCommand(value);
      termInput.focus();
    });

    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        if (!history.length) return;
        e.preventDefault();
        historyIndex = Math.max(0, historyIndex - 1);
        termInput.value = history[historyIndex] || '';
      } else if (e.key === 'ArrowDown') {
        if (!history.length) return;
        e.preventDefault();
        historyIndex = Math.min(history.length, historyIndex + 1);
        termInput.value = history[historyIndex] || '';
      }
    });

    if (termCard) {
      termCard.addEventListener('click', (e) => {
        if (e.target.closest('input, a, button')) return;
        if (window.getSelection && String(window.getSelection())) return;
        termInput.focus();
      });
    }
  }

  /* ---------- başlat ---------- */
  setAccent(root.dataset.accent || 'red', false);

  document.querySelectorAll('[data-set-accent]').forEach((btn) => {
    btn.addEventListener('click', () => setAccent(btn.dataset.setAccent));
  });
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.langBtn));
  });

  let storedLang = 'tr';
  try {
    if (localStorage.getItem('kd-lang') === 'en') storedLang = 'en';
  } catch { /* gizli mod */ }
  applyLang(storedLang, false);

  if (clockEls.length) window.setInterval(updateClocks, 1000);
})();
