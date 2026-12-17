// Clavo redesign – page motion (GSAP + ScrollTrigger + Lenis)
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  window.CLAVO = { heroP: 0, storyP: 0, active: true };

  // ---------- generated content
  const mini = $('#miniCal');
  if (mini) {
    const h = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
    let html = h.map(d => `<span class="h">${d}</span>`).join('');
    const days = [30, ...Array.from({ length: 31 }, (_, i) => i + 1), 1, 2, 3];
    days.forEach((d, i) => {
      const other = i === 0 || i > 31;
      let c = other ? 'o' : '';
      if (!other && d === 14) c = 'ok';
      if (!other && d === 16) c = 'wait';
      html += `<span class="${c}">${d}</span>`;
    });
    mini.innerHTML = html;
  }
  const big = $('#bigCal');
  if (big) {
    const ev = { 9: ['Website-Termin Café', 1], 11: ['Besichtigung Bad', 1], 14: ['Fenster putzen', 1], 16: ['Hecke schneiden', 0], 18: ['Flur streichen', 0] };
    let html = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(d => `<span class="h">${d}</span>`).join('');
    const days = [30, ...Array.from({ length: 31 }, (_, i) => i + 1), 1, 2, 3];
    days.forEach((d, i) => {
      const other = i === 0 || i > 31;
      const e = !other && ev[d];
      html += `<span style="${other ? 'opacity:.35' : ''}">${d}${e ? `<em class="${e[1] ? '' : 'w'}">${e[0]}</em>` : ''}</span>`;
    });
    big.innerHTML = html;
  }
  // ---------- trade picker: the request form adapts to the trade (example fields)
  const TRADES = [
    ['Maler', 'Malerbetrieb', [['Was soll gemacht werden?', ['Streichen', 'Tapezieren', 'Lackieren'], 0], ['Fläche ungefähr', '12 m²'], ['Welche Räume?', 'Kinderzimmer']]],
    ['Fensterputzen', 'Fensterreinigung', [['Was soll gereinigt werden?', ['Fenster', 'Wintergarten', 'Schaufenster'], 0], ['Wie viele Fenster?', 'ca. 20, innen und außen'], ['Wie oft?', ['Einmalig', 'Regelmäßig'], 1]]],
    ['Webdesign', 'Webdesign-Studio', [['Was brauchst du?', ['Neue Website', 'Relaunch', 'Onlineshop'], 0], ['Wie viele Seiten?', 'ca. 5 Seiten'], ['Texte und Fotos da?', ['Ja', 'Teilweise', 'Nein'], 1]]],
    ['Elektriker', 'Elektrobetrieb', [['Worum geht es?', ['Steckdosen', 'Beleuchtung', 'Störung'], 2], ['Was ist passiert?', 'Sicherung fliegt raus'], ['Wie dringend?', ['Heute', 'Diese Woche', 'Egal'], 1]]],
    ['Reinigung', 'Reinigungsservice', [['Was soll gereinigt werden?', ['Büro', 'Wohnung', 'Treppenhaus'], 0], ['Fläche ungefähr', '90 m²'], ['Wie oft?', ['Einmalig', 'Regelmäßig'], 1]]],
    ['Fotografie', 'Fotostudio', [['Anlass', ['Hochzeit', 'Business', 'Familie'], 1], ['Wunschtermin', 'März, vormittags'], ['Wie viele Personen?', '3']]],
    ['Garten- und Landschaftspflege', 'Gartenbau', [['Was steht an?', ['Hecke', 'Rasen', 'Zaun'], 0], ['Beschreibung', 'Hecke schneiden, ca. 25 m'], ['Wunschzeitraum', 'Frühjahr']]],
    ['Sanitär und Heizung', 'SHK-Betrieb', [['Worum geht es?', ['Heizung', 'Bad', 'Rohr'], 0], ['Was ist passiert?', 'Heizung wird nicht warm'], ['Wie dringend?', ['Heute', 'Diese Woche', 'Egal'], 0]]],
    ['Hausmeisterdienste', 'Hausmeisterservice', [['Objekt', ['Mehrfamilienhaus', 'Gewerbe'], 0], ['Leistungen', 'Treppenhaus, Winterdienst'], ['Wie oft?', ['Wöchentlich', 'Monatlich'], 0]]],
    ['Umzug und Transport', 'Umzugsservice', [['Von – nach', 'Musterstadt → Beispielhausen'], ['Wohnungsgröße', ['1–2 Zi.', '3–4 Zi.', 'größer'], 1], ['Wunschtermin', 'Ende Januar']]],
  ];
  const tradesEl = $('#trades'), fieldsEl = $('#formFields');
  let tradeIdx = 0, auto = null;
  const showTrade = i => {
    tradeIdx = i;
    const [name, biz, fields] = TRADES[i];
    $$('button', tradesEl).forEach((b, j) => b.setAttribute('aria-selected', j === i));
    $('#formTrade').textContent = name;
    $('#formTitle').textContent = `Anfrage an ${biz} Beispiel`;
    fieldsEl.innerHTML = [['Dein Name', 'Lena Beispiel'], ...fields].map(([l, v, on], k) =>
      `<div class="field" style="animation-delay:${k * 70}ms"><label>${l}</label>${Array.isArray(v)
        ? `<div class="opts">${v.map((o, n) => `<span class="${n === on ? 'on' : ''}">${o}</span>`).join('')}</div>`
        : `<div class="in">${v}</div>`}</div>`).join('');
  };
  if (tradesEl) {
    tradesEl.innerHTML = TRADES.map(([n], i) => `<button role="tab" type="button">${n}</button>`).join('') + '<span class="more">und viele weitere</span>';
    $$('button', tradesEl).forEach((b, i) => b.addEventListener('click', () => { clearInterval(auto); auto = null; showTrade(i); }));
    showTrade(0);
    // cycle through trades while the section is on screen, until someone picks one
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !auto && !tradesEl.dataset.picked) auto = setInterval(() => showTrade((tradeIdx + 1) % TRADES.length), 2600);
      else if (!e.isIntersecting) { clearInterval(auto); auto = null; }
    }, { threshold: 0.4 }).observe(tradesEl);
    tradesEl.addEventListener('click', () => (tradesEl.dataset.picked = 1));
  }
  // example QR pattern (decorative)
  const qr = $('.qr i');
  if (qr) {
    const n = 21, c = 4; let r = '';
    const finder = (x, y) => [[x, y, 7], [x + 1, y + 1, 5], [x + 2, y + 2, 3]].map(([a, b, s], k) => `<rect x="${a * c}" y="${b * c}" width="${s * c}" height="${s * c}" fill="${k === 1 ? '#f4efe7' : '#111'}"/>`).join('');
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const inF = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
      if (!inF && ((x * 7 + y * 13 + x * y) % 5 < 2)) r += `<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}" fill="#111"/>`;
    }
    qr.outerHTML = `<svg width="86" height="86" viewBox="0 0 ${n * c} ${n * c}">${r}${finder(0, 0)}${finder(14, 0)}${finder(0, 14)}</svg>`;
  }

  // header
  const header = $('header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  if (!window.gsap || reduce) {
    $$('.rv, .story-step').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; });
    $$('.flow-step').forEach(e => e.classList.add('on'));
    $$('.flow-line b').forEach(e => (e.style.transform = 'none'));
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  // smooth scroll
  const touch = matchMedia('(pointer: coarse)').matches;
  ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load' });
  if (touch) document.querySelectorAll('a[href^="/#"]').forEach(a => a.addEventListener('click', e => { // anchor links on phones: smooth only for that click
    const id = a.getAttribute('href').slice(1); if (id.length < 2) return; e.preventDefault(); document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  }));
  if (window.Lenis && !touch) {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="/#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1); if (id.length < 2) return;
      e.preventDefault(); lenis.scrollTo(id, { offset: -20, duration: 1.6 });
    }));
    // Hero → story: you scroll freely (and can read everything), but once you stop
    // more than halfway down, the page settles softly onto "Zettel hier, WhatsApp da …".
    let idle = null, settling = false;
    const storyTop = () => $('#story').offsetTop;
    if (!touch) lenis.on('scroll', l => {
      clearTimeout(idle);
      if (settling) return;
      idle = setTimeout(() => {
        const top = storyTop(), y = lenis.scroll;
        if (y > top * 0.5 && y < top - 4) {
          settling = true;
          lenis.scrollTo(top, { duration: 0.9, easing: t => 1 - Math.pow(1 - t, 3) });
          setTimeout(() => (settling = false), 1000);
        }
      }, 380);
    });
  }

  // hero intro
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero h1 .line > span', { yPercent: 110, duration: 1.4, stagger: 0.1 }, 0.2)
    .from('.hero-a', { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.55)
    .from('header', { y: -30, opacity: 0, duration: 1 }, 0.3);

  // hero progress (for 3D)
  ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', onUpdate: s => (CLAVO.heroP = s.progress) });
  // hero copy scrolls away naturally and only fades at the very end, so the lower lines stay readable
  if (!touch) gsap.to('.hero-inner', { y: -60, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-inner', { opacity: 0, ease: 'power2.in', scrollTrigger: { trigger: '.hero', start: '45% top', end: '95% top', scrub: true } });
  gsap.to('.hero-meta', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '30% top', scrub: true } });

  // story
  const steps = $$('.story-step');
  const bars = $$('.story-progress b');
  const yp = () => (document.documentElement.clientWidth <= 900 ? 0 : -50); // mobile: copy sits at the top, 3D board below
  gsap.set(steps[0], { opacity: 1, yPercent: yp() }); // already readable while the section slides in
  const storyVideo = touch; // video only on touch phones/tablets – with a mouse or trackpad you always scroll it yourself
  document.documentElement.classList.toggle('story-video', storyVideo);
  // draws one frame of the story (3D + copy) for a progress value 0..1
  const renderStory = p => {
    CLAVO.storyP = p;
    const vis = (a, b, c, d) => Math.max(0, Math.min(1, (p - a) / (b - a), (d - p) / (d - c)));
    const v0 = vis(-1, 0, 0.26, 0.34), v1 = vis(0.73, 0.82, 1.5, 2); // text 2 appears right after the strike
    const dy = storyVideo ? 0 : 40;
    gsap.set(steps[0], { opacity: v0, y: (1 - v0) * dy * (p > 0.3 ? -1 : 1), yPercent: yp() });
    gsap.set(steps[1], { opacity: v1, y: (1 - v1) * dy, yPercent: yp() });
    bars.forEach((b, i) => gsap.set(b, { scaleX: Math.max(0, Math.min(1, p * 3 - i)) }));
  };
  if (!storyVideo) {
    // desktop: the scroll position drives the scene; the last 30% of the pin holds "Ein Nagel. Alles hält."
    ScrollTrigger.create({ trigger: '#story', start: 'top top', end: 'bottom bottom', onUpdate: s => renderStory(Math.min(1, s.progress / 0.7)) });
  } else {
    // phone: a small scroll into "Zettel hier …" plays the strike like a short video.
    // No overflow toggling (that makes iOS jump/vibrate): while it plays, finger scrolling is simply ignored;
    // the section is pinned anyway, so momentum that is already running just glides inside the pin.
    const state = { p: 0 }; let played = false, tween = null, blocking = false;
    const block = e => { if (blocking && e.cancelable) e.preventDefault(); };
    addEventListener('touchmove', block, { passive: false });
    addEventListener('wheel', block, { passive: false });
    const run = (to, dur, ease) => {
      if (tween) tween.kill();
      tween = gsap.to(state, { p: to, duration: dur, ease, onUpdate: () => renderStory(state.p), onComplete: () => { tween = null; blocking = false; } });
    };
    const play = () => { played = true; blocking = true; run(1, 2.1 * (1 - state.p) + 0.2, 'none'); };
    const rewind = () => { played = false; blocking = false; run(0, 0.9, 'power2.inOut'); };
    renderStory(0);
    ScrollTrigger.create({
      trigger: '#story', start: 'top top', end: 'bottom bottom',
      onUpdate: s => {
        if (s.direction === 1 && !played && s.progress > 0.05) play();
        // scrolling back up: rewind while the scene is still pinned, so the hero arrives clean
        else if (s.direction === -1 && played && !blocking && s.progress < 0.55) rewind();
      },
      onEnterBack: () => { if (!played && !tween) { played = true; state.p = 1; renderStory(1); } }, // from below: finished board
      onLeaveBack: () => { if (played || state.p > 0) rewind(); }
    });
  }
  ScrollTrigger.create({ trigger: '#funktionen', start: 'top 90%', onEnter: () => (CLAVO.active = false), onLeaveBack: () => (CLAVO.active = true) });

  // reveals
  $$('.rv').forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));

  // feature card stacking
  const cards = $$('.fcard');
  const mobStack = document.documentElement.clientWidth <= 900;
  cards.forEach((c, i) => {
    if (i === cards.length - 1) return;
    const st = { trigger: cards[i + 1], start: mobStack ? 'top 60%' : 'top 85%', end: mobStack ? 'top 76px' : 'top 110px', scrub: true };
    if (mobStack) {
      // phone: card stays opaque (nothing shows through), only its content dims and it shrinks back
      gsap.to(c, { scale: 0.9, ease: 'none', scrollTrigger: st });
      gsap.to(c.children, { opacity: 0.25, ease: 'none', scrollTrigger: { ...st } });
    } else gsap.to(c, { scale: 0.92, opacity: 0.35, filter: 'blur(2px)', ease: 'none', scrollTrigger: st });
  });
  cards.forEach(c => {
    const icon = $('.fcard-icon', c);
    gsap.fromTo(icon, { scale: 0.75, rotate: -6 }, { scale: 1.08, rotate: 4, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
    const ui = $('.ui', c);
    gsap.from(ui, { y: 80, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 70%' } });
    $$('.bars b', c).forEach((b, i) => gsap.from(b, { scaleX: 0, duration: 1.4, delay: 0.3 + i * 0.12, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 60%' } }));
  });
  // mobile: swipe deck with dots; the card in view straightens its UI (touch stand-in for hover)
  const deck = $('.features');
  if (deck && false) {
    const dots = document.createElement('div'); dots.className = 'swipe-dots';
    dots.innerHTML = cards.map(() => '<i></i>').join(''); deck.after(dots);
    const io = new IntersectionObserver(es => es.forEach(e => {
      e.target.classList.toggle('live', e.isIntersecting);
      if (e.isIntersecting) $$('i', dots).forEach((d, i) => d.classList.toggle('on', cards[i] === e.target));
    }), { root: document.documentElement.clientWidth <= 900 ? deck : null, threshold: 0.6 });
    cards.forEach(c => io.observe(c));
    $$('i', dots).forEach((d, i) => d.addEventListener('click', () => cards[i].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })));
  }
  // touch stand-in for hover: the card on screen straightens its UI
  const liveIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)), { threshold: 0.55 });
  cards.forEach(c => liveIO.observe(c));
  // counter
  $$('.count').forEach(el => {
    const o = { v: 0 }, to = +el.dataset.to;
    gsap.to(o, { v: to, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' },
      onUpdate: () => (el.textContent = o.v.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €') });
  });

  // flow timeline: line draws while the section passes through the viewport – no pinning
  const flowSteps = $$('.flow-step');
  const vertical = () => document.documentElement.clientWidth <= 900;
  gsap.from(flowSteps, { y: 50, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '#flow', start: 'top 80%' } });
  ScrollTrigger.create({
    trigger: '#flow', start: 'top 75%', end: () => (vertical() ? 'bottom 55%' : 'top 30%'),
    onUpdate: s => {
      const p = s.progress;
      gsap.set('.flow-line b', vertical() ? { scaleY: p, scaleX: 1 } : { scaleX: p, scaleY: 1 });
      flowSteps.forEach((el, i) => el.classList.toggle('on', p >= i / (flowSteps.length - 1) - 0.02));
    }
  });

  // devices parallax (mouse) + scroll tilt
  const dev = $('#devices');
  if (dev && document.documentElement.clientWidth <= 900) {
    // mobile: the full desktop view, scaled to fit, with the phone sliding in front of it
    const items = $$('[data-depth]', dev);
    const fit = () => { const w = dev.clientWidth; items[0].style.transform = ''; items[0].style.zoom = Math.min(1, w / 820); };
    fit(); let fw = dev.clientWidth; addEventListener('resize', () => { if (dev.clientWidth !== fw) { fw = dev.clientWidth; fit(); } });
    gsap.from(items[0], { rotateX: 20, y: 60, opacity: 0, transformPerspective: 1200, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: dev, start: 'top 85%' } });
    gsap.fromTo(items[1], { y: 140, x: 0, rotate: 8, opacity: 0 }, { y: 0, x: 0, rotate: -2, opacity: 1, duration: 1.5, delay: 0.25, ease: 'expo.out', scrollTrigger: { trigger: dev, start: 'top 70%' } });
  }
  if (dev && document.documentElement.clientWidth > 900) {
    const items = $$('[data-depth]', dev);
    gsap.from(items[0], { rotateX: 24, y: 120, opacity: 0, ease: 'none', scrollTrigger: { trigger: dev, start: 'top bottom', end: 'top 30%', scrub: true } });
    gsap.from(items[1], { rotateY: -30, x: 160, y: 200, opacity: 0, ease: 'none', scrollTrigger: { trigger: dev, start: 'top 90%', end: 'top 20%', scrub: true } });
    dev.addEventListener('mousemove', e => {
      const r = dev.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      items.forEach(it => { const d = +it.dataset.depth; gsap.to(it, { x: x * d, y: y * d, rotateY: x * d * 0.35, rotateX: -y * d * 0.25, duration: 1, ease: 'power3.out', overwrite: 'auto' }); });
    });
  }

  // final image
  gsap.fromTo('#finalImg', { scale: 1.25, rotate: -6 }, { scale: 1, rotate: 0, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
