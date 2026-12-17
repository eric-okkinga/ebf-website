/* Economic Board Fryslân — interactie en animatie
   Concept: "van rimpeling naar impact". Eén impuls (de ruit) groeit uit tot beweging. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- header: compact bij scrollen, verbergen bij omlaag scrollen ---------- */
  const header = $('[data-header]');
  let lastY = window.scrollY;
  const onHeader = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 8);
    const menuOpen = document.documentElement.classList.contains('is-menu-open');
    if (!menuOpen) header.classList.toggle('is-hidden', y > 420 && y > lastY + 2);
    if (y < lastY - 2) header.classList.remove('is-hidden');
    lastY = y;
  };

  /* ---------- mobiel menu ---------- */
  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-menu]');
  const subItems = $$('[data-sub]');
  const desktop = window.matchMedia('(min-width: 73.8125em)');
  const setSub = (li, open) => {
    li.classList.toggle('is-open', open);
    $('.main-nav__top', li).setAttribute('aria-expanded', String(open));
  };
  const closeSubs = (except) => subItems.forEach(li => { if (li !== except) setSub(li, false); });
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    document.documentElement.classList.toggle('is-menu-open', open);
    if (open) header.classList.remove('is-hidden');
    // op mobiel staat de rubriek van de huidige pagina al open
    if (open) subItems.forEach(li => setSub(li, li.classList.contains('is-current')));
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) { setMenu(false); closeSubs(); } });

  /* uitklapmenu per rubriek: desktop opent bij aanwijzen (met korte vertraging bij weggaan) en bij klikken;
     tablet en mobiel klappen de rubriek open in het menupaneel */
  subItems.forEach((li) => {
    const btn = $('.main-nav__top', li);
    let leaveTimer = null, hoverAt = 0;
    btn.addEventListener('click', () => {
      const isOpen = li.classList.contains('is-open');
      // net geopend door aanwijzen: een klik houdt hem open in plaats van hem meteen weer te sluiten
      const open = desktop.matches && performance.now() - hoverAt < 500 ? true : !isOpen;
      if (desktop.matches) closeSubs(li);
      setSub(li, open);
    });
    li.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !desktop.matches) return;
      clearTimeout(leaveTimer);
      if (!li.classList.contains('is-open')) hoverAt = performance.now();
      closeSubs(li); setSub(li, true);
    });
    li.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse' || !desktop.matches) return;
      leaveTimer = setTimeout(() => setSub(li, false), 200);
    });
    li.addEventListener('focusout', (e) => { if (desktop.matches && !li.contains(e.relatedTarget)) setSub(li, false); });
  });
  document.addEventListener('click', (e) => { if (desktop.matches && !e.target.closest('[data-sub]')) closeSubs(); });
  desktop.addEventListener('change', () => closeSubs());
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openSub = subItems.find(li => li.classList.contains('is-open'));
    if (desktop.matches && openSub) { setSub(openSub, false); $('.main-nav__top', openSub).focus(); return; }
    if (toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });

  /* ---------- actieve menu-item volgt de sectie in beeld ---------- */
  const navLinks = $$('.main-nav ul a').filter(a => (a.getAttribute('href') || '').startsWith('#'));
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window) {
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        navLinks.forEach(a => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + en.target.id)));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => navIO.observe(s));
  }

  /* ---------- hero: het openingsmoment ---------- */
  const hero = $('[data-hero]');
  const startHero = () => requestAnimationFrame(() => { hero.classList.add('is-in'); startKv(); });
  if (!hero) { /* geen hero op deze pagina */ }
  else if (reduce) hero.classList.add('is-in');
  else if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 900))]).then(startHero);
  else startHero();

  /* keyvisuals na elkaar (boer, haven, lab): elke keyvisual bouwt zich op (~2,7 s), daarna een korte pauze, dan komt de volgende eroverheen.
     Loopt alleen als de header in beeld is en het tabblad zichtbaar is. */
  function startKv() {
    const kvs = $$('.kvs');
    if (reduce || kvs.length < 2) return;
    const STEP = 3500;                      // opbouw + korte pauze
    let i = 0, z = 1, timer = null, visible = true;
    const play = (el) => {
      el.style.zIndex = ++z;
      el.classList.toggle('is-play', false);
      void el.offsetWidth;                  // animaties opnieuw laten starten
      el.classList.add('is-play');
    };
    const tick = () => {
      timer = null;
      if (!visible || document.hidden) return;
      i = (i + 1) % kvs.length;
      play(kvs[i]);
      timer = setTimeout(tick, STEP);
    };
    const resume = () => { if (!timer && visible && !document.hidden) timer = setTimeout(tick, STEP); };
    play(kvs[0]);
    timer = setTimeout(tick, STEP);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) resume(); }, { threshold: 0.05 }).observe(hero);
    }
    document.addEventListener('visibilitychange', resume);
  }

  /* keyvisuals: podium van 1920x1080 schalen zodat het de hero vult (zoals background-size: cover) */
  const kv = $('[data-kv]');
  if (kv) {
    const fitKv = () => kv.style.setProperty('--kv-scale', Math.max(kv.clientWidth / 1920, kv.clientHeight / 1080).toFixed(4));
    fitKv();
    if ('ResizeObserver' in window) new ResizeObserver(fitKv).observe(kv); else window.addEventListener('resize', fitKv);
  }

  const video = $('.hero__video');
  if (video && reduce) { video.removeAttribute('autoplay'); video.pause(); }

  /* ---------- in beeld komen ---------- */
  $$('[data-stagger]').forEach(group => [...group.children].forEach((c, i) => c.style.setProperty('--n', i)));
  const revealTargets = $$('[data-reveal], [data-stagger], [data-layers]');
  if (reduce || !('IntersectionObserver' in window)) {
    revealTargets.forEach(el => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    revealTargets.forEach(el => io.observe(el));
  }

  /* ---------- puls van de ringen alleen laten lopen als hij in beeld is ---------- */
  const pulse = $('.impulse');
  if (pulse && !reduce && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach(en => pulse.classList.toggle('is-live', en.isIntersecting));
    }, { threshold: 0.1 }).observe(pulse);
  }

  /* ---------- kerncijfers tellen op ---------- */
  const counters = $$('[data-count]');
  const fmt = (n) => n.toLocaleString('nl-NL');   // 23000 → 23.000
  const runCount = (el) => {
    const end = Number(el.dataset.count);
    if (reduce || end <= 1) { el.textContent = fmt(end); return; }
    const dur = 1400, t0 = performance.now();
    const step = (t) => {
      const p = clamp((t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(end * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach(c => cio.observe(c));
  }

  /* ---------- scroll: de rimpeling groeit mee ---------- */
  const rings = $('.hero__rings');
  const rippleSection = $('[data-ripple-section]');
  const impulse = $('.impulse');
  const pillars = $$('.pillar');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    onHeader();
    if (reduce) return;
    const vh = window.innerHeight;
    // hero: bij omlaag scrollen dijt de rimpeling verder uit
    if (hero && rings) {
      const hr = hero.getBoundingClientRect();
      if (hr.bottom > 0) rings.style.setProperty('--spread', clamp(-hr.top / hr.height).toFixed(3));
    }
    // "Eén impuls, drie manieren": kern -> ringen -> drie pijlers
    if (!rippleSection || !impulse) return;
    const r = rippleSection.getBoundingClientRect();
    const p = clamp((vh - r.top) / (vh * 0.9));
    impulse.style.setProperty('--p', p.toFixed(3));
    pillars.forEach((el, i) => el.style.setProperty('--line', clamp((p - 0.35 - i * 0.14) / 0.22).toFixed(3)));
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- doelgroepkiezer: filtert de programma's en scrolt erheen ---------- */
  const choiceBtns = $$('.chooser__btn');
  const programItems = $$('[data-programs] > li');
  const filterbar = $('[data-filterbar]');
  const filterText = filterbar ? $('.filterbar__text', filterbar) : null;
  const applyFilter = (voor, naam) => {
    choiceBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.voor === voor)));
    let n = 0;
    programItems.forEach(li => {
      const match = !voor || li.dataset.voor.split(' ').includes(voor);
      const wasOut = li.classList.contains('is-out');
      li.classList.toggle('is-out', !match);
      if (match) {
        n++;
        if (wasOut && !reduce) { li.classList.add('is-entering'); requestAnimationFrame(() => requestAnimationFrame(() => li.classList.remove('is-entering'))); }
      }
    });
    const plist = $('[data-programs]');
    if (plist) { plist.scrollTo({ left: 0 }); plist.dispatchEvent(new Event('scroll')); }
    if (!filterbar) return;
    if (voor) {
      filterText.innerHTML = '';
      filterText.append(`${n} programma’s voor `, Object.assign(document.createElement('strong'), { textContent: naam }));
      filterbar.hidden = false;
    } else {
      filterbar.hidden = true;
    }
  };
  choiceBtns.forEach(btn => btn.addEventListener('click', () => {
    const active = btn.getAttribute('aria-pressed') === 'true';
    applyFilter(active ? null : btn.dataset.voor, btn.dataset.naam);
    // de kiezer staat onder de lijst: alleen scrollen als de programma's (deels) buiten beeld staan
    const list = $('[data-programs]');
    if (!active && list) {
      const r = list.getBoundingClientRect();
      if (r.top < 100 || r.bottom > window.innerHeight) window.scrollBy({ top: r.top - 130, behavior: reduce ? 'auto' : 'smooth' });
    }
  }));
  const filterReset = $('[data-filter-reset]');
  if (filterReset) filterReset.addEventListener('click', () => applyFilter(null));

  /* ---------- pdf-link: nog geen definitief jaarplan beschikbaar ---------- */
  const pdf = $('[data-pdf]');
  if (pdf && pdf.getAttribute('href') === '#') pdf.addEventListener('click', (e) => e.preventDefault());

  /* ---------- carrousels (nieuws, programma's): swipen, pijlknoppen en slepen met de muis ---------- */
  $$('[data-carousel]').forEach((list) => {
    const prev = list.id ? $(`[data-carousel-prev="${list.id}"]`) : null;
    const next = list.id ? $(`[data-carousel-next="${list.id}"]`) : null;
    const step = () => {
      const li = [...list.children].find(c => c.offsetWidth > 0);
      return li ? li.getBoundingClientRect().width + parseFloat(getComputedStyle(list).columnGap || 0) : list.clientWidth;
    };
    const update = () => {
      const max = list.scrollWidth - list.clientWidth - 2;
      if (prev) prev.disabled = list.scrollLeft <= 2;
      if (next) next.disabled = list.scrollLeft >= max;
    };
    if (prev) prev.addEventListener('click', () => list.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
    if (next) next.addEventListener('click', () => list.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
    list.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    window.addEventListener('resize', update);
    update();
    // slepen met de muis (aanraken en trackpad werken al vanzelf)
    let startX = 0, startLeft = 0, down = false, moved = false;
    list.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startLeft = list.scrollLeft;
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) { moved = true; list.classList.add('is-dragging'); }
      if (moved) list.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      if (moved) {
        const target = Math.round(list.scrollLeft / step()) * step();
        list.classList.toggle('is-dragging', false);
        list.scrollTo({ left: target, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
    list.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    list.addEventListener('dragstart', (e) => e.preventDefault());
  });

  /* ---------- nieuwsoverzicht: filteren op soort, het eerste zichtbare bericht groot ---------- */
  const newsGrid = $('[data-news-grid]');
  if (newsGrid) {
    const items = [...newsGrid.children];
    const filterBtns = $$('[data-news-filter]');
    const status = $('[data-news-status]');
    const empty = $('[data-news-empty]');
    const names = { alles: 'berichten', nieuws: 'nieuwsberichten', agenda: 'agenda-items', publicatie: 'publicaties' };
    const setFilter = (soort, push) => {
      if (!names[soort]) soort = 'alles';
      filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.newsFilter === soort)));
      let first = null, n = 0;
      items.forEach(li => {
        const match = soort === 'alles' || li.dataset.soort === soort;
        const wasOut = li.classList.contains('is-out');
        li.classList.toggle('is-out', !match);
        li.classList.toggle('is-featured', false);
        if (match) {
          n++; if (!first) first = li;
          if (wasOut && !reduce) { li.classList.add('is-entering'); requestAnimationFrame(() => requestAnimationFrame(() => li.classList.toggle('is-entering', false))); }
        }
      });
      if (first) first.classList.add('is-featured');
      if (status) status.textContent = `${n} ${n === 1 ? names[soort].replace(/en$|s$/, '') : names[soort]}`;
      if (empty) empty.hidden = n > 0;
      if (push) history.replaceState(null, '', soort === 'alles' ? location.pathname : '#' + soort);
    };
    filterBtns.forEach(b => b.addEventListener('click', () => setFilter(b.dataset.newsFilter, true)));
    setFilter(location.hash.slice(1) || 'alles', false);
    window.addEventListener('hashchange', () => setFilter(location.hash.slice(1) || 'alles', false));
  }

  /* ---------- berichtpagina: delen via LinkedIn of link kopiëren ---------- */
  const shareLi = $('[data-share-linkedin]');
  if (shareLi) shareLi.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(location.href.split('#')[0]);
  const copyBtn = $('[data-copy-link]');
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    const status = $('[data-copy-status]');
    try { await navigator.clipboard.writeText(location.href.split('#')[0]); if (status) status.textContent = 'Link gekopieerd'; }
    catch (e) { if (status) status.textContent = 'Kopiëren lukt niet, kopieer de link uit de adresbalk'; }
    if (status) setTimeout(() => { status.textContent = ''; }, 3000);
  });

  /* ---------- programma-popup: beeld, omschrijving en url per programma ---------- */
  const popup = $('[data-popup]');
  const popupData = JSON.parse(($('#programma-data') || {}).textContent || '{}');
  if (popup && popup.showModal) {
    const label = $('[data-popup-label]', popup), title = $('[data-popup-title]', popup), text = $('[data-popup-text]', popup);
    const link = $('[data-popup-link]', popup), urlText = $('[data-popup-url]', popup);
    let opener = null;
    const openPopup = (card) => {
      const d = popupData[card.dataset.programma];
      if (!d) return;
      opener = card;
      label.textContent = $('.program__desc', card).textContent.replace(/\.$/, '');
      title.replaceChildren();
      const logo = $('.program__logo img', card);
      if (logo) title.append(Object.assign(logo.cloneNode(), { alt: d.naam }));
      else title.textContent = d.naam;
      text.textContent = d.tekst;
      if (d.url) {
        link.href = d.url; link.hidden = false;
        link.setAttribute('aria-label', `Bezoek de website van ${d.naam} (opent in een nieuw tabblad)`);
        urlText.textContent = d.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
      } else {
        link.hidden = true; urlText.textContent = 'De website volgt.';
      }
      popup.classList.toggle('is-closing', false);
      popup.showModal();
      popup.scrollTop = 0;
    };
    const closePopup = () => {
      if (!popup.open || popup.classList.contains('is-closing')) return;
      if (reduce) { popup.close(); return; }
      popup.classList.add('is-closing');
      popup.addEventListener('animationend', () => { popup.classList.toggle('is-closing', false); popup.close(); }, { once: true });
    };
    $$('[data-programma]').forEach(card => card.addEventListener('click', (e) => { e.preventDefault(); openPopup(card); }));
    $('[data-popup-close]', popup).addEventListener('click', closePopup);
    popup.addEventListener('click', (e) => { if (e.target === popup) closePopup(); });   // klik naast de popup
    popup.addEventListener('cancel', (e) => { e.preventDefault(); closePopup(); });       // Escape
    popup.addEventListener('close', () => { if (opener) opener.focus(); });
  }

  /* ---------- formulier (front-end; versturen regelt de bouw) ---------- */
  const form = $('[data-form]');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = $('.form__status', form);
    const required = $$('input[required]', form);
    let firstInvalid = null;
    required.forEach(inp => {
      const ok = inp.type === 'email' ? /\S+@\S+\.\S+/.test(inp.value) : inp.value.trim() !== '';
      inp.setAttribute('aria-invalid', String(!ok));
      if (!ok && !firstInvalid) firstInvalid = inp;
    });
    if (firstInvalid) {
      status.textContent = firstInvalid.type === 'email' ? 'Vul een geldig e-mailadres in.' : 'Vul je naam in.';
      firstInvalid.focus();
      return;
    }
    form.classList.add('is-sent');
    status.textContent = 'Dank je! We nemen binnen enkele werkdagen contact met je op.';
  });
})();
