/* ============================================================
   New Year lessons: snow, story path and game blocks.
   Order on the page: sync.js, lessons.js, newyear-art.js, newyear.js,
   then the page's own NY.start({ … }) with the story.

   Each scene is a .lesson-part, so the teacher's live view, "Follow"
   and saved answers work like on every other lesson page.
   Questions with inline choices are ordinary .word-choice spans, typed
   ones ordinary .blank inputs, so they count in the progress bar.

   ?teacher  shows the teacher notes and unlocks every scene
   ?snow=off starts without snow
   ============================================================ */
const NY = (() => {
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const A = NYArt, W = A.W;
  const Q = new URLSearchParams(location.search);
  const TEACHER = Q.has('teacher') || Q.has('watch');
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mixed = a => { let r = shuffle(a), n = 0; while (a.length > 1 && r.join('|') === a.join('|') && n++ < 20) r = shuffle(a); return r; };
  const ru = t => t ? `<p class="ru-hint" lang="ru">${t}</p>` : '';
  let S = null, scenes = [];

  /* ---------------- sound ---------------- */
  const sounds = new Set();
  const fileOf = t => { const f = sayFile(t); return f.length <= 34 ? f : 'ny-' + f.slice(0, 64).replace(/-+$/, ''); };
  const reg = t => { sounds.add(t); return fileOf(t); };
  const sayBtn = (t, cls, label) => `<button type="button" class="say ${cls || ''}" data-say="${esc(t)}" data-file="${reg(t)}"${label === '' ? ' aria-label="Listen"' : ''}>${label === undefined ? t : label}</button>`;
  let voice = null;
  function speak(t) {
    sayStop(); if (voice) voice.pause();
    voice = new Audio(WORDS_AUDIO + reg(t) + '.m4a');
    voice.play().catch(() => {});
  }
  let ac = null;
  function tone(notes, type) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      notes.forEach(([f, at, len]) => {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
        o.type = type || 'sine'; o.frequency.value = f; o.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + len);
        o.start(t); o.stop(t + len);
      });
    } catch (e) {}
  }
  const good = () => tone([[1047, 0, .35], [1568, .09, .5]]);
  const bad = () => tone([[190, 0, .22]], 'triangle');
  const fanfare = () => tone([[784, 0, .3], [988, .13, .3], [1175, .26, .3], [1568, .39, .9]]);

  /* ---------------- snow + fireworks (one canvas on top, taps go through it) ---------------- */
  const sky = (() => {
    let cv, cx, w, h, dpr, flakes = [], sparks = [], raf = 0, last = 0, on = true, wind = 0, until = 0, nextShot = 0;
    const make = any => {
      const z = Math.random();                          // 0 = far away and small, 1 = close
      return { x: Math.random() * w, y: any ? Math.random() * h : -20, z, r: 1 + z * z * 4.2, v: 18 + z * 52, a: Math.random() * 6.28, s: .4 + Math.random() * .9, sp: (Math.random() - .5) * .9, star: z > .8 };
    };
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 1.5); w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(190, Math.round(w * h / 7800));
      flakes = [...Array(n)].map(() => make(true));
      if (CALM) draw(0);
    }
    function crystal(f) {
      cx.save(); cx.translate(f.x, f.y); cx.rotate(f.a * .5); cx.lineWidth = 1.3; cx.beginPath();
      const R = f.r * 2;
      for (let i = 0; i < 6; i++) { cx.rotate(Math.PI / 3); cx.moveTo(0, 0); cx.lineTo(0, -R); cx.moveTo(0, -R * .55); cx.lineTo(R * .28, -R * .82); cx.moveTo(0, -R * .55); cx.lineTo(-R * .28, -R * .82); }
      cx.stroke(); cx.restore();
    }
    function draw(dt) {
      cx.clearRect(0, 0, w, h);
      if (on) {
        cx.fillStyle = '#fff'; cx.strokeStyle = '#fff';
        flakes.forEach((f, i) => {
          f.a += f.s * dt; f.y += f.v * dt; f.x += (Math.sin(f.a) * 14 * f.z + wind * (8 + 34 * f.z)) * dt;
          if (f.y > h + 14) flakes[i] = make(false);
          if (f.x > w + 14) f.x = -12; else if (f.x < -14) f.x = w + 12;
          cx.globalAlpha = .45 + f.z * .5;
          if (f.star) crystal(f); else { cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.29); cx.fill(); }
        });
      }
      sparks = sparks.filter(p => (p.t -= dt) > 0);
      sparks.forEach(p => {
        p.vy += 70 * dt; p.vx *= .985; p.vy *= .985; p.x += p.vx * dt; p.y += p.vy * dt;
        cx.globalAlpha = Math.min(1, p.t); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 2.7, 0, 6.29); cx.fill();
      });
      cx.globalAlpha = 1;
    }
    function boom(x, y) {
      const c = ['#FFC53D', '#FF5C73', '#58A6FF', '#5BE3A5', '#C79BFF', '#FFFFFF'][Math.random() * 6 | 0];
      for (let i = 0; i < 54; i++) { const a = i / 54 * 6.28, v = 90 + Math.random() * 150; sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 1 + Math.random() * .8, c }); }
    }
    function loop(now) {
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      wind = Math.sin(now / 9000) * .7;
      if (now < until && now > nextShot) { boom(w * (.12 + Math.random() * .76), h * (.12 + Math.random() * .4)); nextShot = now + 330 + Math.random() * 300; }
      draw(dt);
      if (now > until && !sparks.length) cv.classList.remove('front');
      raf = (on || now < until || sparks.length) && !document.hidden ? requestAnimationFrame(loop) : 0;
    }
    const wake = () => { cv.classList.toggle('front', performance.now() < until); wake2(); }, wake2 = () => { if (!raf && !CALM) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    return {
      init() {
        cv = document.createElement('canvas'); cv.id = 'ny-snow'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv); cx = cv.getContext('2d');
        on = Q.get('snow') !== 'off' && localStorage.getItem('ny-snow') !== 'off';
        size(); addEventListener('resize', size); document.addEventListener('visibilitychange', wake); wake();
      },
      toggle() { on = !on; localStorage.setItem('ny-snow', on ? 'on' : 'off'); if (CALM) draw(0); wake(); return on; },
      get on() { return on; },
      fireworks(sec) { if (CALM) return; until = performance.now() + sec * 1000; nextShot = 0; wake(); }
    };
  })();

  /* ---------------- saving ---------------- */
  const doneKey = k => 'ny-done-' + k;
  const isDone = k => !!data[doneKey(k)];
  const sceneDone = s => s.keys.length ? s.keys.every(isDone) : !!data[doneKey(s.id)];
  function finish(key) {
    if (isDone(key)) return;
    save({ [doneKey(key)]: 1 });
    const s = scenes.find(x => x.keys.includes(key));
    refresh();
    if (!s) fanfare();                                  // a bonus task
    if (s && sceneDone(s)) {
      fanfare();
      if (s.reward) setTimeout(() => showReward(s), 500);
    }
  }
  function showReward(s) {
    const box = $('#' + s.id + ' .ny-reward');
    if (box) { box.classList.add('pop'); box.scrollIntoView({ behavior: CALM ? 'auto' : 'smooth', block: 'center' }); }
  }
  /* is this scene open? */
  function open(s) {
    if (TEACHER || sceneDone(s)) return true;
    if (S.free) {                                       // map story: first → any order → last
      const i = scenes.indexOf(s);
      if (i === 0) return true;
      if (i === scenes.length - 1) return scenes.slice(0, -1).every(passed);
      return passed(scenes[0]);
    }
    const i = scenes.indexOf(s);
    return i === 0 || passed(scenes[i - 1]);
  }
  const passed = s => sceneDone(s) || !!data['ny-skip-' + s.id + '-past'];

  /* ---------------- text helpers ----------------
     {a|b*|c} = buttons, * = the right one;  [[answer|also ok]] = typed */
  function rich(text, key) {
    let n = 0;
    return text.replace(/\{([^{}]+)\}/g, (_, o) => {
      const opts = o.split('|'), a = opts.find(x => x.endsWith('*')).slice(0, -1), id = `${key}-${++n}`;
      return `<span class="word-choice ny-wc" id="${id}" data-answer="${esc(a)}">` + opts.map(x => x.replace(/\*$/, '')).map(x => `<button type="button" class="word-choice-btn">${x}</button>`).join('') + '</span>';
    }).replace(/\[\[([^\]]+)\]\]/g, (_, o) => {
      const all = [...new Set(o.split('|').flatMap(x => [x, x.replace(/’/g, "'")]))];
      return `<input class="blank ny-in" id="${key}-${++n}" data-answer="${esc(all.join('|'))}" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${Math.max(5, o.split('|')[0].length + 3)}ch" aria-label="Type the answer">`;
    });
  }
  /* check inline choices and typed answers as he goes */
  function wireRich(el, key, need) {
    const wcs = $$('.ny-wc', el), ins = $$('.ny-in', el);
    const okIn = i => i.dataset.answer.toLowerCase().split('|').includes(i.value.trim().toLowerCase());
    const mark = (w, b) => { w.classList.add('locked'); b.classList.add('selected', 'correct'); };
    const check = () => { if (wcs.every(w => w.classList.contains('locked')) && ins.every(okIn)) need(); };
    wcs.forEach(w => {
      const saved = data[w.id], hit = $$('.word-choice-btn', w).find(b => b.textContent === saved);
      if (hit && saved === w.dataset.answer) mark(w, hit); else if (hit) hit.classList.add('selected', 'wrong');
      w.addEventListener('click', e => {
        const b = e.target.closest('.word-choice-btn'); if (!b || w.classList.contains('locked')) return;
        $$('.word-choice-btn', w).forEach(x => x.classList.remove('selected', 'wrong'));
        save({ [w.id]: b.textContent });
        if (b.textContent === w.dataset.answer) { mark(w, b); good(); w.dispatchEvent(new CustomEvent('nyright', { bubbles: true })); check(); }
        else { b.classList.add('selected', 'wrong'); bad(); w.dispatchEvent(new CustomEvent('nywrong', { bubbles: true })); }
      });
    });
    ins.forEach(i => {
      const test = loud => {
        const v = i.value.trim(); i.classList.remove('correct', 'wrong'); if (!v) return;
        const was = i.dataset.ok; const ok = okIn(i); i.dataset.ok = ok ? 1 : '';
        i.classList.toggle('correct', ok);
        if (ok && !was) { if (loud) good(); check(); } else if (!ok && loud === 'end') { i.classList.add('wrong'); bad(); }
      };
      i.addEventListener('input', () => test(true));
      i.addEventListener('change', () => test('end'));
      setTimeout(() => test(false), 0);                 // after lessons.js has put the saved answers back
    });
  }

  /* ============================================================
     BLOCKS: each returns { html, init(el, done), free }
     free = nothing to complete
     ============================================================ */
  const B = {};
  const head = (b, key) => (b.h ? `<h3>${b.h}</h3>` : '') + ru(b.ru);

  /* story: lines { who, t, ru }; once: 1 = no second picture when the same person goes on speaking */
  B.story = b => ({
    free: true,
    html: head(b) + `<div class="ny-story">${b.lines.map((l, i) => `<div class="ny-line ${l.who ? '' : 'tell'}">${b.once && i && b.lines[i - 1].who === l.who ? '<div></div>' : l.who ? `<div class="ny-who">${S.cast[l.who].art}<span>${S.cast[l.who].name}</span></div>` : ''}<div class="ny-bubble">${sayBtn(l.t, 'mini', '')}<p>${l.t}</p>${l.ru ? `<p class="ny-tr" lang="ru" hidden>${l.ru}</p>` : ''}</div></div>`).join('')}</div>` + (b.lines.some(l => l.ru) ? '<button type="button" class="btn-ghost ny-rub">🇷🇺 Перевод</button>' : ''),
    init(el) { const rub = $('.ny-rub', el); if (rub) rub.onclick = () => { const t = $$('.ny-tr', el), h = !t[0].hidden; t.forEach(x => { x.hidden = h; }); }; }
  });

  /* words: tap every card */
  B.words = b => ({
    html: head(b) + `<div class="ny-words">${b.items.map(k => `<button type="button" class="ny-word" data-w="${k}"><span class="pic">${A.pic(k)}</span><b>${W[k][0]}</b><i lang="ru">${W[k][1]}</i></button>`).join('')}</div>`,
    init(el, done, key) {
      const seen = new Set(isDone(key) ? b.items : []);
      b.items.forEach(k => reg(W[k][0]));
      $$('.ny-word', el).forEach(c => {
        if (seen.has(c.dataset.w)) c.classList.add('open');
        c.onclick = () => { c.classList.add('open'); speak(W[c.dataset.w][0]); seen.add(c.dataset.w); if (seen.size === b.items.length) done(); };
      });
    }
  });

  /* lines: sentences with {choices} or [[typed]] ; item = text or { t, pic, face, ru } */
  B.lines = (b, key) => ({
    html: head(b) + (b.read ? `<div class="ny-read">${b.read}</div>` : '') + `<div class="ny-lines ${b.cols || b.items.length > 6 ? 'two' : ''} ${b.big ? 'big' : ''}" style="--rows:${Math.ceil(b.items.length / 2)}">` +
      b.items.map((x, i) => { x = typeof x === 'string' ? { t: x } : x; return `<div class="ny-q">${x.pic ? `<span class="pic">${A.pic(x.pic)}</span>` : ''}${x.art || ''}<div><span class="num">${i + 1}.</span> ${rich(x.t, key + 'q' + (i + 1))}</div></div>`; }).join('') + '</div>',
    init(el, done, key) { wireRich(el, key, done); }
  });

  /* sort one thing at a time into baskets */
  B.sorter = b => ({
    html: head(b) + '<div class="ny-sort"><div class="ny-now"></div><div class="ny-bins">' + b.cats.map(c => `<div class="ny-bin"><button type="button" data-k="${c.k}">${c.icon} ${c.en}<small lang="ru">${c.ru}</small></button><div class="got"></div></div>`).join('') + '</div></div>',
    init(el, done, key) {
      let left = isDone(key) ? [] : shuffle(b.items);
      const now = $('.ny-now', el), put = ([w, k]) => { $(`[data-k="${k}"]`, el).parentElement.querySelector('.got').insertAdjacentHTML('beforeend', `<span>${A.pic(w)}${W[w][0]}</span>`); };
      const show = () => { now.innerHTML = left.length ? `<span class="pic">${A.pic(left[0][0])}</span>${sayBtn(W[left[0][0]][0], 'sentence')}` : '<b class="ny-ok">All in the right place! ✓</b>'; };
      if (isDone(key)) b.items.forEach(put);
      show();
      $$('.ny-bin button', el).forEach(x => x.onclick = () => {
        if (!left.length) return;
        if (x.dataset.k === left[0][1]) { good(); put(left.shift()); show(); if (!left.length) done(); } else { bad(); shake(x); }
      });
    }
  });
  const shake = e => { e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); };

  /* listen and find things in a picture: spots { w, t, x, y, s } in % */
  B.search = b => ({
    html: head(b) + `<div class="ny-ask"></div><div class="ny-scene">${b.bg()}${b.spots.map((p, i) => `<button type="button" class="ny-spot" data-i="${i}" style="left:${p.x}%;top:${p.y}%;width:${p.s}%" aria-label="Thing ${i + 1}">${p.art || A.pic(p.w)}</button>`).join('')}</div>`,
    init(el, done, key) {
      const ask = $('.ny-ask', el), q = b.spots.map((p, i) => i).filter(i => b.spots[i].t);
      let left = isDone(key) ? [] : shuffle(q);
      q.forEach(i => reg(b.spots[i].t));
      if (!left.length) q.forEach(i => $(`[data-i="${i}"]`, el).classList.add('found'));
      const show = auto => {
        if (!left.length) { ask.innerHTML = '<b class="ny-ok">You’ve got sharp eyes! Everything is found ✓</b>'; return; }
        ask.innerHTML = sayBtn(b.spots[left[0]].t, 'say-big', '') + `<div><b>${q.length - left.length} / ${q.length}</b><button type="button" class="ny-peek">Show the words</button></div>`;
        $('.ny-peek', ask).onclick = e => { e.target.outerHTML = `<span class="ny-peeked">${b.spots[left[0]].t}</span>`; };
        if (auto) speak(b.spots[left[0]].t);
      };
      show();
      $$('.ny-spot', el).forEach(s => s.onclick = () => {
        if (!left.length) return;
        if (+s.dataset.i === left[0]) { good(); s.classList.add('found'); left.shift(); if (!left.length) { show(); done(); } else setTimeout(() => show(true), 700); }
        else { bad(); shake(s); }
      });
    }
  });

  /* snowball game: hear a word, hit the right falling snowball */
  B.snowballs = b => ({
    html: head(b) + `<div class="ny-arena"><div class="ny-hud"><button type="button" class="ny-hear" aria-label="Listen again">🔊</button><b class="tw"></b><span class="pips">${'<i></i>'.repeat(b.need)}</span></div><button type="button" class="btn-accent ny-go">Start the snowball fight!</button></div><label class="ny-hard"><input type="checkbox"> Hard mode: only listen <span lang="ru">(только на слух)</span></label>`,
    init(el, done, key) {
      const ar = $('.ny-arena', el), go = $('.ny-go', el), tw = $('.tw', el), hard = $('.ny-hard input', el);
      let hits = 0, target = null, raf = 0, balls = [], bag = [];
      b.words.forEach(k => reg(W[k][0]));
      const pips = () => $$('.pips i', el).forEach((p, i) => p.classList.toggle('on', i < hits));
      if (isDone(key)) { hits = b.need; pips(); go.textContent = 'You won! ✓ Play again'; }
      const clear = () => { cancelAnimationFrame(raf); balls.forEach(x => x.el.remove()); balls = []; };
      function round() {
        clear();
        if (hits >= b.need) { tw.textContent = ''; go.hidden = false; go.textContent = 'You won! ✓ Play again'; done(); return; }
        if (!bag.length) bag = shuffle(b.words);
        target = bag.pop();
        const set = shuffle([target, ...shuffle(b.words.filter(k => k !== target)).slice(0, 3)]);
        tw.textContent = hard.checked ? '👂 Listen!' : W[target][0]; speak(W[target][0]);
        const H = ar.clientHeight;
        balls = set.map((k, i) => {
          const e = document.createElement('button'); e.type = 'button'; e.className = 'ny-ball'; e.innerHTML = A.pic(k); e.setAttribute('aria-label', 'snowball'); e.style.left = (6 + i * 24) + '%'; ar.appendChild(e);
          const o = { el: e, k, y: -110 - Math.random() * 130, v: H / (6.5 + Math.random() * 2) };
          e.onpointerdown = ev => { ev.preventDefault(); hit(o); }; e.onclick = ev => { if (ev.detail === 0) hit(o); };
          return o;
        });
        let last = performance.now();
        const step = now => {
          const dt = Math.min(.05, (now - last) / 1000); last = now;
          balls.forEach(o => { o.y += (CALM ? Math.max(0, Math.min(o.v, (H * .4 - o.y) * 4)) : o.v) * dt; if (o.y > H) o.y = -110; o.el.style.transform = `translateY(${o.y}px)`; });
          if (ar.isConnected && ar.offsetParent) raf = requestAnimationFrame(step); else { clear(); go.hidden = false; }
        };
        raf = requestAnimationFrame(step);
      }
      function hit(o) {
        if (o.k === target) { good(); hits++; pips(); o.el.classList.add('splat'); cancelAnimationFrame(raf); setTimeout(round, 420); }
        else { bad(); o.el.classList.add('melt'); setTimeout(() => { o.y = -160; o.el.classList.remove('melt'); }, 300); }
      }
      go.onclick = () => { hits = 0; pips(); go.hidden = true; round(); };
      $('.ny-hear', el).onclick = () => target && speak(W[target][0]);
    }
  });

  /* secret message: one symbol = one letter */
  const SIGNS = ['❄️', '🎄', '⭐', '🔔', '🕯️', '🧦', '🍊', '🎁', '🦌', '⛄', '🛷', '🍪', '🧣', '🎩', '🧤', '🦉'];
  B.cipher = b => {
    const letters = [...new Set(b.msg.replace(/[^A-Z]/g, ''))], sign = Object.fromEntries(letters.map((l, i) => [l, SIGNS[i]]));
    return {
      html: head(b) + `<div class="ny-key">${b.show.split('').map(l => `<span>${sign[l]}<b>${l}</b></span>`).join('')}</div><div class="ny-code">${b.msg.split(' ').map(w => `<span class="cw">${w.split('').map(l => `<label><i>${sign[l]}</i><input maxlength="1" data-l="${l}" class="ny-cell" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Letter for ${sign[l]}"></label>`).join('')}</span>`).join('')}</div><div class="ny-after" hidden>${sayBtn(b.say, 'sentence')}</div>`,
      init(el, done, key) {
        const cells = $$('.ny-cell', el), fill = l => cells.filter(c => c.dataset.l === l).forEach(c => { c.value = l; c.readOnly = true; c.classList.add('ok'); });
        const end = () => { $('.ny-after', el).hidden = false; };
        if (isDone(key)) { letters.forEach(fill); end(); }
        cells.forEach(c => c.oninput = () => {
          const v = c.value.toUpperCase(); if (!v) return;
          if (v === c.dataset.l) {
            good(); fill(v);
            const next = cells.find(x => !x.readOnly);
            if (next) next.focus(); else { end(); speak(b.say); done(); }
          } else { bad(); shake(c); c.value = ''; }
        });
      }
    };
  };

  /* put the words in order: { s: 'Have you got a hat ?', who, reply } */
  B.order = b => ({
    html: head(b) + `<div class="ny-orders">${b.items.map((x, i) => `<div class="ny-ord" data-i="${i}"><span class="num">${i + 1}.</span><div class="built" aria-live="polite"></div><div class="bank">${mixed(x.s.split(' ')).map(w => `<button type="button">${w}</button>`).join('')}</div><div class="reply" hidden></div></div>`).join('')}</div>`,
    init(el, done, key) {
      const nice = s => s.replace(/ ([?.!,])/g, '$1');
      let ok = 0;
      b.items.forEach((x, i) => {
        const row = $(`.ny-ord[data-i="${i}"]`, el), built = $('.built', row), bank = $('.bank', row), rep = $('.reply', row), id = key + 'o' + (i + 1);
        reg(nice(x.s)); if (x.reply) reg(x.reply);
        const win = quiet => {
          row.classList.add('ok'); bank.remove(); built.innerHTML = sayBtn(nice(x.s), 'sentence');
          if (x.reply) { rep.hidden = false; rep.innerHTML = (x.who ? `<span class="ny-mini">${S.cast[x.who].art}</span>` : '') + sayBtn(x.reply, 'sentence'); }
          if (!quiet) { good(); speak(x.reply || nice(x.s)); }
          if (++ok === b.items.length) done();
        };
        if (data[id] || isDone(key)) { win(true); return; }
        row.addEventListener('click', e => {
          const t = e.target.closest('.built button, .bank button'); if (!t || t.classList.contains('say')) return;
          (t.parentElement === bank ? built : bank).appendChild(t); row.classList.remove('no');
          if (!bank.children.length) {
            if ($$('button', built).map(z => z.textContent).join(' ') === x.s) { save({ [id]: nice(x.s) }); win(); }
            else { bad(); row.classList.add('no'); shake(built); }
          }
        });
      });
    }
  });

  /* memory: picture + word */
  B.memory = b => ({
    html: head(b) + `<div class="ny-mem">${shuffle(b.words.flatMap(k => [[k, 0], [k, 1]])).map(([k, t]) => `<button type="button" data-k="${k}"><span class="bk">❄</span><span class="fr">${t ? `<b>${W[k][0]}</b>` : A.pic(k)}</span></button>`).join('')}</div>`,
    init(el, done, key) {
      let a = null, busy = false, n = 0; const cs = $$('.ny-mem button', el);
      b.words.forEach(k => reg(W[k][0]));
      if (isDone(key)) { cs.forEach(c => c.classList.add('open', 'ok')); return; }
      cs.forEach(c => c.onclick = () => {
        if (busy || c.classList.contains('open')) return;
        c.classList.add('open'); if (!a) { a = c; return; }
        if (a.dataset.k === c.dataset.k) { [a, c].forEach(z => z.classList.add('ok')); speak(W[c.dataset.k][0]); a = null; if (++n === b.words.length) { good(); done(); } }
        else { busy = true; const p = a; a = null; setTimeout(() => { [p, c].forEach(z => z.classList.remove('open')); busy = false; }, 1000); }
      });
    }
  });

  /* frozen words: tap the letters in the right order */
  B.frozen = b => ({
    html: head(b) + `<div class="ny-frozen">${b.words.map(k => { const w = W[k][0]; return `<div class="ny-ice" data-k="${k}"><span class="pic">${A.pic(k)}</span><div class="slots">${w.split('').map(c => c === ' ' ? '<i class="sp"></i>' : '<i></i>').join('')}</div><div class="lets">${mixed(w.replace(/ /g, '').split('')).map(c => `<button type="button">${c}</button>`).join('')}</div></div>`; }).join('')}</div>`,
    init(el, done, key) {
      let ok = 0;
      $$('.ny-ice', el).forEach(ice => {
        const w = W[ice.dataset.k][0], ls = w.replace(/ /g, ''), sl = $$('.slots i:not(.sp)', ice), id = key + 'f' + ice.dataset.k; let n = 0; reg(w);
        const win = quiet => { sl.forEach((s, i) => { s.textContent = ls[i]; }); ice.classList.add('ok'); $('.lets', ice).innerHTML = sayBtn(w); if (!quiet) { good(); speak(w); } if (++ok === b.words.length) done(); };
        if (data[id] || isDone(key)) { win(true); return; }
        $$('.lets button', ice).forEach(x => x.onclick = () => {
          if (x.textContent === ls[n]) { sl[n++].textContent = x.textContent; x.disabled = true; x.classList.add('used'); if (n === ls.length) { save({ [id]: 1 }); win(); } } else { bad(); shake(x); }
        });
      });
    }
  });

  /* race: true / false, the sleigh against the storm */
  B.race = (b, key) => ({
    html: head(b) + `<div class="ny-track"><div class="lane"><span class="run me">${A.pic('reindeer')}</span><em>🏁</em></div><div class="lane"><span class="run st">${A.pic('storm')}</span><em>🏁</em></div></div><div class="ny-lines two big" style="--rows:${Math.ceil(b.items.length / 2)}">${b.items.map((x, i) => `<div class="ny-q"><div>${sayBtn(x.t, 'mini', '')} ${x.t} ${rich(x.a ? '{True*|False}' : '{True|False*}', key + 'q' + (i + 1))}<p class="after" hidden>${x.after}</p></div></div>`).join('')}</div>`,
    init(el, done, key) {
      let miss = 0; const N = b.items.length;
      const paint = () => {
        const r = $$('.ny-wc.locked', el); r.forEach(w => { $('.after', w.closest('.ny-q')).hidden = false; });
        $('.me', el).style.left = `calc(${r.length / N * 100}% - ${r.length / N * 64}px)`; $('.st', el).style.left = `calc(${Math.min(.9, miss / N) * 100}% - ${Math.min(.9, miss / N) * 64}px)`;
      };
      el.addEventListener('nyright', paint); el.addEventListener('nywrong', () => { miss++; paint(); });
      wireRich(el, key, done); paint();
    }
  });

  /* picture dictation on a tree: steps { t, type, c, slot } */
  B.plan = b => ({
    html: head(b) + `<div class="ny-plan"><div class="ny-ptree">${A.tree({ star: false })}${Object.entries(b.slots).map(([k, [x, y]]) => `<button type="button" class="slot" data-s="${k}" style="left:${x}%;top:${y}%" aria-label="${k}"></button>`).join('')}</div><div><div class="ny-ask"></div><div class="tray">${shuffle(b.tray).map(([t, c]) => `<button type="button" data-t="${t}-${c}" aria-label="${c} ${t}">${A.decoIcon(t, c)}</button>`).join('')}</div><ol class="log"></ol></div></div>`,
    init(el, done, key) {
      const ask = $('.ny-ask', el), log = $('.log', el); let i = isDone(key) ? b.steps.length : 0, pick = null;
      b.steps.forEach(s => reg(s.t));
      const put = s => { const e = $(`[data-s="${s.slot}"]`, el); e.innerHTML = A.decoIcon(s.type, s.c); e.classList.add('full'); log.insertAdjacentHTML('beforeend', `<li>${s.t}</li>`); };
      const show = auto => {
        if (i >= b.steps.length) { ask.innerHTML = '<b class="ny-ok">Just like the plan! ✓</b>'; return; }
        ask.innerHTML = sayBtn(b.steps[i].t, 'say-big', '') + `<div><b>${i + 1} / ${b.steps.length}</b><button type="button" class="ny-peek">Show the words</button></div>`;
        $('.ny-peek', ask).onclick = e => { e.target.outerHTML = `<span class="ny-peeked">${b.steps[i].t}</span>`; };
        if (auto) speak(b.steps[i].t);
      };
      b.steps.slice(0, i).forEach(put); show();
      $$('.tray button', el).forEach(t => t.onclick = () => { $$('.tray button', el).forEach(z => z.classList.toggle('on', z === t)); pick = t; });
      $$('.slot', el).forEach(z => z.onclick = () => {
        const s = b.steps[i]; if (!s) return;
        if (!pick) { toast('First choose a decoration'); return; }
        if (pick.dataset.t === s.type + '-' + s.c && z.dataset.s === s.slot) { good(); put(s); pick.classList.remove('on'); pick.disabled = true; pick = null; i++; if (i === b.steps.length) { show(); done(); } else setTimeout(() => show(true), 600); }
        else { bad(); shake(pick.dataset.t === s.type + '-' + s.c ? z : pick); toast(pick.dataset.t === s.type + '-' + s.c ? 'Right decoration, wrong place!' : 'That’s a different decoration!'); }
      });
    }
  });

  /* cross the ice: one right step in every row */
  B.ice = b => ({
    html: head(b) + `<div class="ny-lake">${b.rows.map((r, i) => `<div class="ny-irow" data-i="${i}"><span class="q">${r.q}</span><div>${shuffle(r.o).map(o => `<button type="button">${o}</button>`).join('')}</div></div>`).join('')}<div class="ny-shore">🎁 The present!</div></div>`,
    init(el, done, key) {
      const rows = $$('.ny-irow', el); let at = isDone(key) ? rows.length : +(data[key + 'at'] || 0);
      const paint = () => rows.forEach((r, i) => { r.classList.toggle('now', i === at); r.classList.toggle('ok', i < at); if (i < at) { $$('button', r).forEach(x => { x.classList.toggle('yes', x.textContent === b.rows[i].a); x.disabled = true; }); $('.q', r).innerHTML = b.rows[i].q.replace('___', `<b>${b.rows[i].a}</b>`); } });
      paint();
      rows.forEach((r, i) => $$('button', r).forEach(x => x.onclick = () => {
        if (i !== at) return;
        if (x.textContent === b.rows[i].a) { good(); at++; save({ [key + 'at']: at }); paint(); if (at === rows.length) done(); } else { bad(); x.classList.add('crack'); x.disabled = true; }
      }));
    }
  });

  /* melting snowman: guess the letters */
  B.melt = b => ({
    html: head(b) + `<div class="ny-melt"><div class="man"></div><div class="side"><p class="clue"></p><div class="slots"></div><div class="abc">${'abcdefghijklmnopqrstuvwxyz'.split('').map(c => `<button type="button">${c}</button>`).join('')}</div><button type="button" class="btn-accent nxt" hidden>Next word →</button><p class="cnt"></p></div></div>`,
    init(el, done, key) {
      const man = $('.man', el), nxt = $('.nxt', el); let i = isDone(key) ? b.words.length : +(data[key + 'at'] || 0), hit, miss, w;
      b.words.forEach(x => reg(W[x.w][0]));
      const draw = () => { man.innerHTML = A.svg('0 0 160 200', `<ellipse cx="80" cy="186" rx="${50 + miss * 5}" ry="12" fill="#CFE2FF"/><g style="transform:translateY(${miss * 14}px) scaleY(${1 - miss * .13});transform-origin:80px 186px;transition:.5s"><circle cx="80" cy="138" r="46" fill="#fff" stroke="#D5E0F5" stroke-width="2"/><circle cx="80" cy="70" r="32" fill="#fff" stroke="#D5E0F5" stroke-width="2"/><circle cx="69" cy="64" r="4" fill="#16213E"/><circle cx="91" cy="64" r="4" fill="#16213E"/><path d="M79 70l26 6-26 4Z" fill="#F08A2E"/><path d="${miss < 4 ? 'M68 86q12 9 24 0' : 'M68 91q12-9 24 0'}" stroke="#16213E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M52 96q28 14 56 0v9q-28 14-56 0Z" fill="#D8324A"/><rect x="58" y="12" width="44" height="28" rx="3" fill="#27304B"/><rect x="46" y="36" width="68" height="7" rx="3" fill="#27304B"/><circle cx="80" cy="126" r="4" fill="#27304B"/><circle cx="80" cy="144" r="4" fill="#27304B"/></g>`); };
      const slots = () => { $('.slots', el).innerHTML = w.split('').map(c => c === ' ' ? '<i class="sp"></i>' : `<i>${hit.has(c) ? c : ''}</i>`).join(''); };
      function start() {
        miss = 0; draw(); nxt.hidden = true;
        if (i >= b.words.length) { $('.clue', el).innerHTML = '<b class="ny-ok">The snowman is safe! ✓</b>'; $('.slots', el).innerHTML = ''; $('.abc', el).hidden = true; $('.cnt', el).textContent = ''; return; }
        w = W[b.words[i].w][0].toLowerCase(); hit = new Set(); slots();
        $('.clue', el).innerHTML = b.words[i].clue; $('.cnt', el).textContent = `Word ${i + 1} of ${b.words.length}`;
        $$('.abc button', el).forEach(x => { x.disabled = false; x.className = ''; });
      }
      $$('.abc button', el).forEach(x => x.onclick = () => {
        const c = x.textContent; x.disabled = true;
        if (w.includes(c)) { hit.add(c); x.className = 'y'; slots(); if ([...w].every(z => z === ' ' || hit.has(z))) { good(); speak(W[b.words[i].w][0]); $$('.abc button', el).forEach(z => { z.disabled = true; }); i++; save({ [key + 'at']: i }); if (i === b.words.length) { done(); setTimeout(start, 900); } else nxt.hidden = false; } }
        else { x.className = 'n'; miss++; draw(); bad(); if (miss >= 6) { toast('Oh no, he’s water! Try again.'); setTimeout(start, 1200); } }
      });
      nxt.onclick = start; start();
    }
  });

  /* hide and seek: ask "Is it under the chair?" */
  B.hide = b => ({
    html: head(b) + `<div class="ny-scene room">${A.room()}${b.places.map(p => `<span class="ny-thing" data-p="${p.w}" style="left:${p.x}%;top:${p.y}%;width:${p.s}%">${A.pic(p.img)}<em>${p.w}</em></span>`).join('')}</div><div class="ny-hide"><p class="hq">Is it <span class="word-choice" data-r="prep">${b.preps.map(p => `<button type="button" class="word-choice-btn">${p}</button>`).join('')}</span> the <span class="word-choice" data-r="place">${b.places.map(p => `<button type="button" class="word-choice-btn">${p.w}</button>`).join('')}</span> ?</p><button type="button" class="btn-accent">Ask!</button><p class="ans" aria-live="polite"></p><span class="pips">${'<i></i>'.repeat(b.hidden.length)}</span></div>`,
    init(el, done, key) {
      let n = isDone(key) ? b.hidden.length : 0; const sel = {}, ans = $('.ans', el), pips = () => $$('.pips i', el).forEach((p, i) => p.classList.toggle('on', i < n)); pips();
      if (n) ans.innerHTML = '<b class="ny-ok">You’ve got all the presents from this house ✓</b>';
      ['Yes, it is!', 'No, it isn’t.'].forEach(reg);
      $$('.word-choice', el).forEach(w => w.onclick = e => { const x = e.target.closest('button'); if (!x) return; $$('button', w).forEach(z => z.classList.toggle('selected', z === x)); sel[w.dataset.r] = x.textContent; if (w.dataset.r === 'place') $$('.ny-thing', el).forEach(t => t.classList.toggle('on', t.dataset.p === x.textContent)); });
      $('.btn-accent', el).onclick = () => {
        if (n >= b.hidden.length) return;
        if (!sel.prep || !sel.place) { toast('Make a question first'); return; }
        const [p, w] = b.hidden[n], okP = p === sel.prep, okW = w === sel.place;
        if (okP && okW) { good(); speak('Yes, it is!'); n++; pips(); ans.innerHTML = `<b class="ny-ok">🎁 Yes, it is! It’s ${p} the ${w}.</b>` + (n < b.hidden.length ? ' Now find the next one!' : ' That was the last one!'); $$('.selected', el).forEach(z => z.classList.remove('selected')); delete sel.prep; delete sel.place; if (n === b.hidden.length) done(); }
        else { bad(); speak('No, it isn’t.'); ans.innerHTML = 'No, it isn’t. ' + (okW ? '🔥 <b>Hot!</b> The place is right, look again.' : okP ? '🌤️ <b>Warm!</b> The little word is right.' : '❄️ <b>Cold!</b>'); }
      };
    }
  });

  /* give the presents: kids { k, name, letter, gift } */
  B.give = b => ({
    html: head(b) + `<div class="tray gifts">${shuffle(b.kids).map(k => `<button type="button" data-g="${k.gift}">${A.pic(k.gift)}<b>${W[k.gift][0]}</b></button>`).join('')}</div><div class="ny-kids">${b.kids.map(k => `<div class="ny-kid" data-g="${k.gift}"><span class="ny-mini">${S.cast[k.k].art}</span><div><b>${S.cast[k.k].name}</b> ${sayBtn(k.letter, 'mini', '')}<p>${k.letter}</p></div><button type="button" class="drop">Give</button></div>`).join('')}</div>`,
    init(el, done, key) {
      let pick = null, ok = 0; const win = (kid, quiet) => { kid.classList.add('ok'); $('.drop', kid).innerHTML = A.pic(kid.dataset.g); $(`.gifts [data-g="${kid.dataset.g}"]`, el).hidden = true; if (++ok === b.kids.length) done(); if (!quiet) good(); };
      $$('.gifts button', el).forEach(g => g.onclick = () => { pick = g; $$('.gifts button', el).forEach(z => z.classList.toggle('on', z === g)); });
      $$('.ny-kid', el).forEach(kid => {
        const id = key + 'g' + kid.dataset.g; if (data[id] || isDone(key)) win(kid, true);
        $('.drop', kid).onclick = () => { if (kid.classList.contains('ok')) return; if (!pick) { toast('First choose a present'); return; } if (pick.dataset.g === kid.dataset.g) { save({ [id]: 1 }); pick = null; win(kid); } else { bad(); shake(kid); } };
      });
    }
  });

  /* speaking cards: turn at least `need` */
  B.talk = b => ({
    html: head(b) + `<div class="ny-talk" style="--n:${b.cards.length === 3 ? 3 : b.cards.length > 4 ? 4 : 2}">${b.cards.map((c, i) => `<button type="button" data-i="${i}"><span class="bk">${A.pic(['present', 'bell', 'star', 'bauble', 'snowflake', 'stocking', 'candle', 'gingerbread'][i % 8])}</span><span class="fr"><b>${c.q}</b><i lang="ru">${c.ru}</i><u>${c.s}</u></span></button>`).join('')}</div>`,
    init(el, done, key) {
      let n = 0; $$('.ny-talk button', el).forEach(c => {
        if (isDone(key)) c.classList.add('open');
        c.onclick = () => { if (!c.classList.contains('open')) { c.classList.add('open'); tone([[880, 0, .2]]); if (++n >= (b.need || b.cards.length)) done(); } };
      });
    }
  });

  /* writing with sentence starters */
  B.write = (b, key) => ({
    html: head(b) + `<div class="ny-starters">${b.starters.map(s => `<button type="button">${s}</button>`).join('')}</div><textarea class="free-write ny-paper" id="fw-${key}" rows="${b.rows || 6}" placeholder="${esc(b.ph)}"></textarea>`,
    init(el, done, key) {
      const t = $('textarea', el), test = () => { if (t.value.trim().split(/\s+/).length >= (b.min || 10)) done(); };
      t.addEventListener('input', test);
      $$('.ny-starters button', el).forEach(s => s.onclick = () => { t.value += (t.value && !/\s$/.test(t.value) ? '\n' : '') + s.textContent.replace(/…$/, '') + ' '; t.focus(); t.dispatchEvent(new Event('input', { bubbles: true })); });
    }
  });

  /* choose one: no wrong answers */
  B.vote = b => ({
    html: head(b) + `<div class="ny-vote">${b.opts.map((o, i) => `<button type="button" data-i="${i}"><span class="pic">${A.pic(o.pic)}</span><b>${o.t}</b><i lang="ru">${o.ru}</i></button>`).join('')}</div>`,
    init(el, done, key) { const paint = () => $$('.ny-vote button', el).forEach(x => x.classList.toggle('on', x.dataset.i === data[key])); paint(); $$('.ny-vote button', el).forEach(x => x.onclick = () => { save({ [key]: x.dataset.i }); paint(); good(); done(); }); }
  });

  /* accuse: choose the thief */
  B.accuse = b => ({
    html: head(b) + `<div class="ny-faces">${S.suspects.map(k => `<button type="button" data-k="${k}">${S.cast[k].art}<b>${S.cast[k].name}</b></button>`).join('')}</div><p class="ans" aria-live="polite"></p>`,
    init(el, done, key) {
      const ans = $('.ans', el), win = () => { $(`[data-k="${b.a}"]`, el).classList.add('got'); ans.innerHTML = `<b class="ny-ok">${b.win}</b>`; el.classList.add('solved'); };
      reg(b.win); if (isDone(key)) win();
      $$('.ny-faces button', el).forEach(x => x.onclick = () => { if (isDone(key)) return; if (x.dataset.k === b.a) { win(); speak(b.win); done(); } else { bad(); shake(x); ans.textContent = `${S.cast[x.dataset.k].name}: “It isn’t me! Look at your clues again.”`; } });
    }
  });

  /* who is it: description → face */
  B.whois = b => ({
    html: head(b) + `<div class="ny-ask"></div><div class="ny-faces">${S.suspects.map(k => `<button type="button" data-k="${k}">${S.cast[k].art}<b>${S.cast[k].name}</b></button>`).join('')}</div>`,
    init(el, done, key) {
      let i = isDone(key) ? b.items.length : 0; const ask = $('.ny-ask', el); b.items.forEach(x => reg(x.t));
      const show = () => { if (i >= b.items.length) { ask.innerHTML = '<b class="ny-ok">You know every face now ✓</b>'; return; } ask.innerHTML = `<div><b>${i + 1} / ${b.items.length}</b><p class="ny-desc">${b.items[i].t} ${sayBtn(b.items[i].t, 'mini', '')}</p></div>`; };   // never plays by itself: he reads it
      show();
      $$('.ny-faces button', el).forEach(x => x.onclick = () => { if (i >= b.items.length) return; if (x.dataset.k === b.items[i].a) { good(); i++; show(); if (i === b.items.length) done(); } else { bad(); shake(x); } });
    }
  });

  /* what's missing: look, one picture goes away */
  B.missing = b => ({
    html: head(b) + '<div class="ny-miss"></div><div class="ny-missq"></div>',
    init(el, done, key) {
      const box = $('.ny-miss', el), q = $('.ny-missq', el); let n = isDone(key) ? b.rounds : 0, last = null;
      b.words.forEach(k => reg(W[k][0]));
      const pics = a => { box.innerHTML = a.map(k => `<span class="pic">${k ? A.pic(k) : '<em>?</em>'}</span>`).join(''); };
      function round() {
        pics(shuffle(b.words));
        if (n >= b.rounds) { q.innerHTML = '<b class="ny-ok">What a memory! ✓</b>'; return; }
        q.innerHTML = `<b>${n + 1} / ${b.rounds}</b> <button type="button" class="btn-accent">I’m ready!</button>`;
        $('button', q).onclick = () => {
          const gone = shuffle(b.words.filter(k => k !== last))[0], opts = shuffle([gone, ...shuffle(b.words.filter(k => k !== gone)).slice(0, 3)]); last = gone;
          pics(shuffle(b.words).map(k => k === gone ? null : k));
          q.innerHTML = '<b>What’s missing?</b> ' + opts.map(k => `<button type="button" data-k="${k}">${W[k][0]}</button>`).join('');
          $$('button', q).forEach(x => x.onclick = () => { if (x.dataset.k === gone) { good(); speak(W[gone][0]); if (++n === b.rounds) done(); round(); } else { bad(); shake(x); } });
        };
      }
      round();
    }
  });

  /* make your own character */
  const MAKE = { kind: ['elf', 'bear', 'reindeer', 'rabbit', 'fox', 'penguin', 'snowman'], hat: ['no hat', 'red', 'blue', 'green', 'black'], scarf: ['no scarf', 'red', 'blue', 'green', 'purple'], glasses: ['no glasses', 'glasses'], beard: ['no beard', 'beard'] };
  B.maker = b => ({
    html: head(b) + `<div class="ny-make"><div class="ny-made"></div><div>${Object.entries(MAKE).map(([r, o]) => `<p data-r="${r}">${o.map(x => `<button type="button" class="word-choice-btn">${x}</button>`).join('')}</p>`).join('')}</div></div>`,
    init(el, done, key) {
      const st = Object.assign({ kind: 'bear', hat: 'no hat', scarf: 'no scarf', glasses: 'no glasses', beard: 'no beard' }, data[key + 'm']); let n = 0;
      const paint = () => {
        $('.ny-made', el).innerHTML = A.face({ kind: st.kind === 'rabbit' ? 'hare' : st.kind, hat: st.hat, type: st.kind === 'elf' ? 'cone' : '', scarf: st.scarf, glasses: st.glasses === 'glasses', beard: st.beard === 'beard' });
        $$('.word-choice-btn', el).forEach(x => x.classList.toggle('selected', st[x.parentElement.dataset.r] === x.textContent));
      };
      paint();
      $$('.word-choice-btn', el).forEach(x => x.onclick = () => { st[x.parentElement.dataset.r] = x.textContent; save({ [key + 'm']: { ...st } }); tone([[660, 0, .15]]); paint(); if (++n === 3) done(); });
    }
  });

  /* countdown: tap ten, nine … one */
  B.countdown = b => ({
    html: head(b) + `<div class="ny-count"><div class="big">${b.big || '🕛'}</div><div class="nums"></div></div>`,
    init(el, done, key) {
      const N = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], big = $('.big', el), box = $('.nums', el);
      let n = 10; [...N, 'Happy New Year!'].forEach(reg);
      const end = live => { box.innerHTML = ''; big.innerHTML = '<b>Happy New Year!</b>'; el.classList.add('solved'); document.body.classList.add('ny-midnight'); if (live) { speak('Happy New Year!'); fanfare(); sky.fireworks(9); done(); } };
      if (isDone(key)) { end(false); return; }
      box.innerHTML = shuffle(N).map(x => `<button type="button">${x}</button>`).join('');
      $$('button', box).forEach(x => x.onclick = () => { if (x.textContent === N[n - 1]) { speak(x.textContent); tone([[440, 0, .15]]); big.textContent = n; x.classList.add('used'); x.disabled = true; n--; if (!n) setTimeout(() => end(true), 900); } else { bad(); shake(x); } });
    }
  });

  /* phone call: one speaker, one picture; lines = texts. The button plays the whole call and marks the line he hears */
  B.call = b => ({
    free: true,
    html: head(b) + `<div class="ny-call"><div class="cl-phone"><small>Incoming call</small><div class="cl-face">${S.cast[b.who].art}</div><b>${S.cast[b.who].name}</b><button type="button" class="cl-play"></button></div><div class="cl-lines">${b.lines.map(t => `<div class="cl-line">${sayBtn(t, 'mini', '')}<p>${t}</p></div>`).join('')}</div></div>`,
    init(el) {
      const btn = $('.cl-play', el), rows = $$('.cl-line', el); let on = false;
      const paint = i => { on = i >= 0; btn.textContent = on ? '■ Stop' : '▶ Listen to the call'; btn.classList.toggle('on', on); rows.forEach((r, n) => r.classList.toggle('now', n === i)); };
      const play = i => {
        if (i >= b.lines.length || !el.offsetParent) { paint(-1); return; }
        speak(b.lines[i]); paint(i); const v = voice;
        v.onended = () => setTimeout(() => { if (on && voice === v) play(i + 1); }, 350);
        v.onpause = () => { if (!v.ended && voice === v) paint(-1); };
      };
      btn.onclick = () => { if (on) { voice.pause(); paint(-1); } else play(0); };
      rows.forEach(r => $('.say', r).addEventListener('click', () => { if (on) { voice.pause(); paint(-1); } }));
      paint(-1);
    }
  });

  /* word list for the start of a lesson: groups { t, items }. Tap a row = listen; the button hides the Russian */
  B.vocab = b => ({
    free: true,
    html: head(b) + b.groups.map(g => `<h4 class="ny-vh">${g.t}</h4><div class="ny-vocab" style="--rows:${Math.ceil(g.items.length / 2)}">${g.items.map(k => `<button type="button" class="ny-vrow" data-w="${k}"><span class="pic">${A.pic(k)}</span><b>${W[k][0]}</b><i lang="ru">${W[k][1]}</i><span class="vs" aria-hidden="true">🔊</span></button>`).join('')}</div>`).join('') + '<button type="button" class="btn-ghost ny-vhide">🙈 Hide the Russian</button>',
    init(el) {
      const btn = $('.ny-vhide', el);
      b.groups.forEach(g => g.items.forEach(k => reg(W[k][0])));
      $$('.ny-vrow', el).forEach(r => r.onclick = () => { speak(W[r.dataset.w][0]); r.classList.add('seen'); });
      btn.onclick = () => { const h = el.classList.toggle('noru'); $$('.ny-vrow', el).forEach(r => r.classList.remove('seen')); btn.textContent = h ? '👀 Show the Russian' : '🙈 Hide the Russian'; };
    }
  });

  /* evidence: one picture (svg text or function) with a caption */
  B.picture = b => ({ free: true, init() {}, html: head(b) + `<div class="ny-pic">${typeof b.art === 'function' ? b.art() : b.art}</div>` + (b.cap ? `<p class="ny-cap">${b.cap}</p>` : '') });

  /* police files: one card per suspect, text from cast[k].file */
  B.files = b => ({ free: true, init() {}, html: head(b) + `<div class="ny-files">${S.suspects.map(k => { const c = S.cast[k]; return `<div class="ny-file"><span>${c.art}</span><div><b>${c.full || c.name}</b> ${sayBtn(c.file, 'mini', '')}<p>${c.file}</p></div></div>`; }).join('')}</div>` });

  /* basketball: hear a word, shoot at the hoop with the right picture.
     A quick shot (under 4 seconds) = 3 points, a slower one = 2; the shot clock gives `clock` seconds. */
  B.hoops = b => ({
    html: head(b) + `<div class="ny-court"><div class="ny-hud"><button type="button" class="ny-hear" aria-label="Listen again">🔊</button><b class="tw"></b><b class="hp-score">0</b></div><div class="hp-clock"><i></i></div><div class="hp-row">${'<button type="button" class="hp-hoop" disabled><span class="hp-board"></span><svg viewBox="0 0 100 60" aria-hidden="true"><path d="M20 10l12 44h36l12-44M38 10l8 44M62 10l-8 44M26 26h48M31 42h38" stroke="#fff" stroke-width="3" fill="none"/><path d="M14 8h72" stroke="#FF7A2E" stroke-width="9" stroke-linecap="round"/></svg></button>'.repeat(4)}</div><p class="hp-msg" aria-live="polite"></p><span class="hp-ball"><img src="images/newyear/basketball.png" alt=""></span><button type="button" class="btn-accent ny-go">Start the game!</button></div><label class="ny-hard"><input type="checkbox"> Hard mode: only listen</label>`,
    init(el, done, key) {
      const court = $('.ny-court', el), go = $('.ny-go', el), tw = $('.tw', el), hard = $('.ny-hard input', el), score = $('.hp-score', el), msg = $('.hp-msg', el), ball = $('.hp-ball', el), bar = $('.hp-clock i', el), hoops = $$('.hp-hoop', el);
      let pts = 0, target = null, bag = [], busy = true, t0 = 0, clock = null;
      b.words.forEach(k => reg(W[k][0]));
      const show = () => { score.textContent = `${pts} / ${b.need}`; };
      const stop = () => { if (clock) { clock.onfinish = null; clock.cancel(); clock = null; } };
      const rest = text => { stop(); busy = true; target = null; tw.textContent = ''; go.hidden = false; go.textContent = text; hoops.forEach(h => { h.disabled = true; }); };
      if (isDone(key)) { pts = b.need; go.textContent = 'You won! ✓ Play again'; }
      show();
      function round() {
        stop(); if (!court.offsetParent) { rest('Play on!'); return; }
        if (pts >= b.need) { rest('You won! ✓ Play again'); msg.textContent = '🏆 What a game!'; done(); return; }
        if (!bag.length) bag = shuffle(b.words.filter(k => k !== target));
        target = bag.pop();
        const set = shuffle([target, ...shuffle(b.words.filter(k => k !== target)).slice(0, 3)]);
        hoops.forEach((h, i) => { h.disabled = false; h.dataset.k = set[i]; h.classList.remove('hit'); h.setAttribute('aria-label', 'Hoop ' + (i + 1)); $('.hp-board', h).innerHTML = A.pic(set[i]); });
        tw.textContent = hard.checked ? '👂 Listen!' : W[target][0]; speak(W[target][0]);
        busy = false; t0 = performance.now();
        clock = bar.animate([{ width: '100%' }, { width: '0%' }], { duration: (b.clock || 12) * 1000 });
        clock.onfinish = () => { busy = true; bad(); msg.textContent = `⏱ Time! It’s “${W[target][0]}”.`; setTimeout(round, 1500); };
      }
      function shoot(h) {
        if (busy || !target) return; busy = true; stop();
        const quick = performance.now() - t0 < 4000, ok = h.dataset.k === target;
        const c = ball.getBoundingClientRect(), r = $('svg', h).getBoundingClientRect(), x = r.left + r.width / 2 - c.left - c.width / 2, y = r.top - c.top - c.height / 2, side = x < 0 ? -1 : 1;
        const T = (dx, dy, z, a) => ({ transform: `translate(${dx}px,${dy}px) scale(${z}) rotate(${a}deg)` });
        const fly = ball.animate(ok ? [T(0, 0, 1, 0), { ...T(x * .7, y - 70, .85, 260), easing: 'ease-in' }, T(x, y, .6, 360), T(x, y + r.height + 20, .6, 400)] : [T(0, 0, 1, 0), { ...T(x * .7, y - 60, .85, 260), easing: 'ease-in' }, T(x + side * r.width * .42, y - 4, .65, 340), T(x + side * r.width * .9, 40, .7, 520)], { duration: CALM ? 60 : 850, easing: 'ease-out' });
        fly.onfinish = () => {
          if (ok) { pts = Math.min(b.need, pts + (quick ? 3 : 2)); show(); good(); h.classList.add('hit'); msg.textContent = quick ? '🔥 Three points!' : '👌 Two points!'; setTimeout(round, 750); }
          else { bad(); msg.textContent = 'No basket! Listen again.'; shake(h); speak(W[target][0]); h.disabled = true; busy = false; t0 = -1e9; }
        };
      }
      hoops.forEach(h => h.onclick = () => shoot(h));
      go.onclick = () => { pts = 0; show(); msg.textContent = ''; go.hidden = true; round(); };
      $('.ny-hear', el).onclick = () => target && speak(W[target][0]);
    }
  });

  /* certificate */
  B.diploma = b => ({
    free: true,
    html: `<div class="ny-dip"><div class="stamp">${b.art}</div><small>${b.date || '31 December 2026'}</small><h2>${b.title}</h2><p class="name-slot who" data-with="{name}" data-without="My star student">My star student</p><p>${b.text}</p>${sayBtn('Happy New Year!', 'sentence')}</div><div class="btn-row"><button type="button" class="btn-accent fw">🎆 Fireworks!</button><button type="button" class="btn-ghost pr">🖨 Print</button></div>`,
    init(el) { $('.fw', el).onclick = () => { fanfare(); sky.fireworks(7); }; $('.pr', el).onclick = () => print(); }
  });

  /* ============================================================
     SIDE PANEL: one per story, always there
     ============================================================ */
  const H = {
    /* mystery: suspects + clues */
    board: {
      html: () => `<h2>Suspect board</h2><p class="hint">Tap a face to cross it out.<span lang="ru">Нажми на лицо, чтобы вычеркнуть.</span></p><div class="bd-faces">${S.suspects.map(k => `<button type="button" data-k="${k}" aria-pressed="false">${S.cast[k].art}<b>${S.cast[k].name}</b></button>`).join('')}</div><button type="button" class="btn-accent bd-check">Check my board</button><ol class="bd-clues"></ol>`,
      init(el) {
        const out = () => data['ny-out'] || [];
        $$('.bd-faces button', el).forEach(x => x.onclick = () => { const o = new Set(out()); o.has(x.dataset.k) ? o.delete(x.dataset.k) : o.add(x.dataset.k); save({ 'ny-out': [...o] }); tone([[330, 0, .1]]); refresh(); });
        $('.bd-check', el).onclick = () => {
          const cl = scenes.filter(s => s.clue && sceneDone(s)).map(s => s.clue), o = out();
          if (!cl.length) { toast('No clues yet!'); return; }
          const wrongOut = o.filter(k => cl.every(c => c.fits.includes(k))), left = S.suspects.filter(k => !o.includes(k) && !cl.every(c => c.fits.includes(k)));
          if (wrongOut.length) { bad(); toast(`Look again at ${S.cast[wrongOut[0]].name}!`); } else if (left.length) { bad(); toast(`Read your clues: ${left.length} more to cross out.`); } else { good(); toast(`Perfect! ${S.suspects.length - o.length} left.`); }
        };
      },
      paint(el) {
        const o = data['ny-out'] || [];
        $$('.bd-faces button', el).forEach(x => { const c = o.includes(x.dataset.k); x.classList.toggle('out', c); x.setAttribute('aria-pressed', c); });
        $('.bd-clues', el).innerHTML = scenes.filter(s => s.clue).map((s, i) => sceneDone(s) ? `<li class="on"><b>${i + 1}</b>${sayBtn(s.clue.t, 'mini', '')}<span>${s.clue.t}</span></li>` : `<li><b>${i + 1}</b><span>?</span></li>`).join('');
      }
    },
    /* basketball mystery: scoreboard clock + six suspects with their facts (cast[k].facts) + clues */
    court: {
      html: () => `<button type="button" class="ct-clock"><small></small><b></b><span></span></button><h2>Suspects</h2><p class="hint">Tap a face to cross it out.</p><div class="bd-faces two">${S.suspects.map(k => `<button type="button" data-k="${k}" aria-pressed="false"><span>${S.cast[k].art}</span><span><b>${S.cast[k].full || S.cast[k].name}</b><small>${S.cast[k].facts}</small></span></button>`).join('')}</div><button type="button" class="btn-accent bd-check">Check my suspects</button><ol class="bd-clues"></ol>`,
      /* real 60-minute clock: starts with his first tap in the story, a tap on it = pause / go on, stops when the story is finished.
         Saved as ny-clock { on: running since, used: ms before that }, so it goes on after a reload. */
      used() { const c = data['ny-clock'] || { on: 0, used: 0 }; return c.used + (c.on ? Date.now() - c.on : 0); },
      run(go) { save({ 'ny-clock': { on: go ? Date.now() : 0, used: this.used() } }); this.tick(); },
      tick() {
        const c = data['ny-clock'], left = Math.max(0, 3600 - Math.floor(this.used() / 1000)), end = scenes.every(sceneDone), two = n => String(n).padStart(2, '0');
        const put = (s, t) => { const e = $('.ct-clock ' + s); if (e && e.textContent !== t) e.textContent = t; };
        put('b', `${two(left / 60 | 0)}:${two(left % 60)}`);
        put('small', end ? 'Case closed! Time left:' : left ? 'The final starts in' : 'The final starts now!');
        put('span', end || !left || !c ? '' : c.on ? '' : '⏸ paused');
        $('.ct-clock').classList.toggle('last', left <= 300 && !end);
      },
      init(el) {
        H.board.init(el);
        const watch = Q.has('watch');
        $('.ct-clock', el).onclick = () => { if (!watch && !scenes.every(sceneDone)) this.run(!(data['ny-clock'] || {}).on); };
        if (!watch) $('.ny-col').addEventListener('click', () => { if (!data['ny-clock'] && !scenes.every(sceneDone)) this.run(true); });
        setInterval(() => this.tick(), 250);
      },
      paint(el) {
        H.board.paint(el);
        const c = data['ny-clock'];
        if (c && c.on && !Q.has('watch') && scenes.every(sceneDone)) this.run(false); else this.tick();
      }
    },
    /* tree: he decorates it himself */
    tree: {
      html: () => `<h2>The Old Tree</h2><div class="tr-clock"></div><div class="tr-box">${A.tree({ face: true })}</div><p class="tr-left"></p><div class="tr-types"></div><div class="tr-cols">${Object.entries(A.COL).map(([k, c]) => `<button type="button" data-c="${k}" style="background:${c}" aria-label="${k}"></button>`).join('')}</div><p class="hint">Choose, then tap the tree. Tap a decoration to take it off.<span lang="ru">Выбери украшение и нажми на ёлку. Нажми на украшение, чтобы снять.</span></p>`,
      init(el) {
        this.t = 'bauble'; this.c = 'red';
        const box = $('.tr-box svg', el);
        el.addEventListener('click', e => {
          const t = e.target.closest('.tr-types button'), c = e.target.closest('.tr-cols button');
          if (t && !t.disabled) { this.t = t.dataset.t; refresh(); }
          if (c) { this.c = c.dataset.c; refresh(); }
        });
        box.addEventListener('click', e => {
          const list = [...(data['ny-tree'] || [])], hit = e.target.closest('[data-n]');
          if (hit) { list.splice(+hit.dataset.n, 1); save({ 'ny-tree': list }); refresh(); return; }
          if (this.left() < 1) { toast('Win the next game for more decorations!'); return; }
          const m = box.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
          const half = p.y < 148 ? (p.y - 20) * .62 : p.y < 238 ? 26 + (p.y - 120) * .72 : 34 + (p.y - 206) * .82;
          if (p.y < 26 || p.y > 338 || Math.abs(p.x - 150) > half) { toast('Tap on the green tree'); return; }
          list.push([this.t, this.c, Math.round(p.x), Math.round(p.y)]); save({ 'ny-tree': list }); tone([[1200 + Math.random() * 500, 0, .3]]); refresh();
        });
      },
      left() { return scenes.filter(s => s.deco && sceneDone(s)).reduce((n, s) => n + s.deco, 0) - (data['ny-tree'] || []).length; },
      paint(el) {
        const d = scenes.filter(sceneDone).length, list = data['ny-tree'] || [], n = this.left();
        $('.tr-deco', el).innerHTML = list.map(([t, c, x, y], i) => `<g data-n="${i}" transform="translate(${x} ${y}) scale(.95)">${A.deco(t, c)}</g>`).join('');
        const all = ['bauble', 'star', 'bell', 'cane', 'bow', 'stocking', 'ginger'], have = Math.min(all.length, 1 + d);
        $('.tr-types', el).innerHTML = all.map((t, i) => `<button type="button" data-t="${t}" class="${t === this.t ? 'on' : ''}" ${i < have ? '' : 'disabled'} aria-label="${t}">${i < have ? A.decoIcon(t, this.c) : '🔒'}</button>`).join('');
        $$('.tr-cols button', el).forEach(c => c.classList.toggle('on', c.dataset.c === this.c));
        $('.tr-left', el).innerHTML = n > 0 ? `You’ve got <b>${n}</b> ${n === 1 ? 'decoration' : 'decorations'}!` : d >= scenes.length - 1 ? 'What a beautiful tree!' : 'Win a game to get decorations.';
        const m = Math.min(60, Math.round(d / scenes.length * 12) * 5), done = d === scenes.length;
        $('.tr-clock', el).innerHTML = `<b>${done ? '00:00' : '23:' + String(Math.min(55, m)).padStart(2, '0')}</b><span>${done ? 'It’s New Year!' : (60 - Math.min(55, m)) + ' minutes to midnight'}</span>`;
        el.classList.toggle('awake', d >= 3); el.classList.toggle('lit', !!data[doneKey(S.litBy)] || done);
      }
    },
    /* map: six places in any order */
    map: {
      html: () => `<h2>Snowville map</h2><div class="mp">${A.map()}${scenes.filter(s => s.at).map(s => `<button type="button" data-s="${s.id}" style="left:${s.at[0]}%;top:${s.at[1]}%"><span>${s.art}</span><b>${s.short}</b></button>`).join('')}</div><h3>Father Frost’s sleigh</h3><div class="mp-bag"></div>`,
      init(el) { $$('.mp button', el).forEach(x => x.onclick = () => go(x.dataset.s)); },
      paint(el, now) {
        $$('.mp button', el).forEach(x => { const s = scenes.find(z => z.id === x.dataset.s); x.classList.toggle('ok', sceneDone(s)); x.classList.toggle('now', s.id === now); x.classList.toggle('lock', !open(s)); });
        $('.mp-bag', el).innerHTML = A.pic('sleigh') + scenes.filter(s => s.gift).map(s => `<i class="${sceneDone(s) ? 'on' : ''}">${sceneDone(s) ? A.pic(s.gift) : '?'}</i>`).join('');
      }
    }
  };

  /* ============================================================
     PAGE
     ============================================================ */
  let cur = null, quiet = true;
  function go(id) {
    const s = scenes.find(x => x.id === id);
    if (s && !open(s)) { bad(); toast(S.free ? 'Not yet! Finish the first scene.' : 'Not yet! Finish this scene first.'); return; }
    window.showPart(id);
    scrollTo({ top: $('#ny-main').offsetTop - 70, behavior: 'auto' });
  }
  function refresh() {
    const bt = $('.ny-path [data-part="bonus"]'); if (bt) bt.classList.toggle('active', cur === 'bonus');
    scenes.forEach((s, i) => {
      const t = $(`.ny-path [data-part="${s.id}"]`); const ok = sceneDone(s);
      t.classList.toggle('ok', ok); t.classList.toggle('lock', !open(s)); t.classList.toggle('active', s.id === cur);
      const sec = $('#' + s.id); sec.classList.toggle('done', ok);
      const nx = $('.ny-next', sec);
      if (nx) { nx.classList.toggle('ready', ok); $('.ny-skip', sec).hidden = ok; $('.go', nx).disabled = !ok; }
    });
    S.panel.paint($('#ny-side'), cur);
  }

  function start(cfg) {
    S = cfg; S.panel = H[cfg.side]; scenes = cfg.scenes;
    scenes.forEach(s => { s.keys = []; });
    document.body.classList.add('ny', 'ny-' + cfg.plot);
    if (TEACHER) document.documentElement.classList.add('ny-teacher');
    const last = scenes.length - 1;
    /* bonus tasks: ordinary site extras (data-extra), hidden from the student until the teacher opens each one */
    const bonusHtml = () => !cfg.bonus ? '' : `<div class="lesson-part" id="bonus">${cfg.bonus.map((t, i) => `<section class="step" id="nyb${i + 1}" data-extra="x-ny-${cfg.plot}-${i + 1}"><div class="step-head"><div class="step-num plus">${t.icon}</div><div><div class="step-meta">Bonus task</div><h2>${t.title}</h2></div></div>
${t.blocks.map((b, j) => { const key = `nyb${i + 1}-${j + 1}`; b.key = key; b.o = B[b.b](b, key); return `<div class="card" id="ex-${key}">${b.o.html}</div>`; }).join('')}
<div class="teacher-only"><div class="to-label">👩‍🏫 ${t.min} min</div>${t.teacher}</div></section>`).join('')}</div>`;
    const page = document.createElement('div');
    page.innerHTML = `<div class="ny-bg">${A.village()}</div>
<header class="ny-hero"><div class="wrap"><div class="ny-top"><a class="back-home" href="../index.html">← All lessons</a><span><button type="button" class="ny-tool" id="ny-snowbtn"></button><button type="button" class="ny-tool" id="ny-again">↺ Start again</button></span></div>
<h1>${cfg.title}</h1><p>${cfg.sub}</p>${cfg.ru ? `<p lang="ru" class="ny-heroru">${cfg.ru}</p>` : ''}</div></header>
<nav class="ny-path" aria-label="Story path"><div class="wrap">${scenes.map((s, i) => `<button type="button" class="part-tab" data-part="${s.id}"><span>${s.icon}</span><b>${s.short}</b></button>`).join('')}${cfg.bonus ? '<button type="button" class="part-tab" data-part="bonus" hidden><span>🎁</span><b>Bonus</b></button>' : ''}</div></nav>
<main class="wrap" id="ny-main"><div class="ny-col">${cfg.teacher ? `<details class="teacher-only"><summary class="to-label">👩‍🏫 Lesson plan · 60 minutes (tap to open)</summary>${cfg.teacher}</details>` : ''}${scenes.map((s, i) => `<div class="lesson-part" id="${s.id}"><section class="step" id="${s.id}-step"><div class="step-head"><div class="step-num">${s.icon}</div><div><div class="step-meta">${s.meta}</div><h2>${s.title}</h2></div></div>
${s.blocks.map((b, j) => { const key = s.id + (j + 1), o = B[b.b](b, key); b.o = o; b.key = key; if (!o.free) s.keys.push(key); return `<div class="card" id="ex-${key}">${o.html}</div>`; }).join('')}
${s.teacher ? `<div class="teacher-only"><div class="to-label">👩‍🏫 ${s.min} min</div>${s.teacher}</div>` : ''}
${s.clue ? `<div class="ny-reward clue"><small>New clue!</small>${sayBtn(s.clue.t, 'sentence')}${cfg.ru ? '<p lang="ru">Новая улика! Вычеркни на доске тех, кто не подходит.</p>' : `<p>${s.clue.tip || 'Look at your suspects. Who can you cross out?'}</p>`}</div>` : s.gift ? `<div class="ny-reward gift">${A.pic(s.gift)}<div><small>You’ve got a present!</small><b>${W[s.gift][0]}</b><p lang="ru">Подарок уже в санях.</p></div></div>` : s.deco ? `<div class="ny-reward deco">${A.decoIcon('bauble', 'red')}${A.decoIcon('star', 'gold')}${A.decoIcon('bell', 'blue')}<div><small>You’ve got</small><b>${s.deco} decorations</b><p lang="ru">Повесь их на ёлку!</p></div></div>` : ''}
${i < last ? `<div class="ny-next"><button type="button" class="btn-accent go">${S.free ? (i ? 'Back to the map →' : 'Open the map →') : 'Go on →'}</button><button type="button" class="ny-skip">Skip this scene</button></div>` : ''}</section></div>`).join('')}${bonusHtml()}</div><aside id="ny-side"></aside></main>`;
    document.body.prepend(...page.childNodes);
    scenes.forEach(s => { s.reward = !!(s.clue || s.gift || s.deco); });
    const side = $('#ny-side'); side.innerHTML = S.panel.html();

    const orig = window.showPart;                       // lessons.js opens parts with showPart(); add the path + panel
    window.showPart = id => { sayStop(); if (voice) voice.pause(); orig(id); cur = id; refresh(); };
    S.panel.init(side);
    scenes.forEach((s, i) => {
      s.blocks.forEach(b => b.o.init($('#ex-' + b.key), () => finish(b.key), b.key));
      const nx = $('#' + s.id + ' .ny-next'); if (!nx) return;
      const next = () => { if (S.free) { const rest = scenes.slice(1, last).filter(x => !passed(x)); if (!rest.length) go(scenes[last].id); else { side.scrollIntoView({ behavior: CALM ? 'auto' : 'smooth', block: 'center' }); toast('Where next? Choose a place on the map.'); } } else go(scenes[i + 1].id); };
      $('.go', nx).onclick = next;
      $('.ny-skip', nx).onclick = () => { save({ ['ny-skip-' + s.id + '-past']: 1 }); refresh(); next(); };
    });
    if (cfg.bonus) {
      cfg.bonus.forEach(t => t.blocks.forEach(b => b.o.init($('#ex-' + b.key), () => finish(b.key), b.key)));
      const secs = $$('#bonus > [data-extra]'), tab = $('.ny-path [data-part="bonus"]');
      const show = () => { tab.hidden = !TEACHER && !secs.some(x => x.classList.contains('unlocked')); };
      secs.forEach(x => new MutationObserver(show).observe(x, { attributes: true, attributeFilter: ['class'] })); show();
    }
    $$('.ny-path button').forEach(t => t.onclick = () => go(t.dataset.part));
    const sb = $('#ny-snowbtn'), lab = () => { sb.textContent = sky.on ? '❄ Snow: on' : '❄ Snow: off'; };
    sky.init(); lab(); sb.onclick = () => { sky.toggle(); lab(); };
    $('#ny-again').onclick = () => { if (confirm('Start the story again? All answers on this page will be deleted.\nНачать заново? Все ответы на этой странице удалятся.')) { localStorage.removeItem(LESSON_KEY); location.reload(); } };
    refresh();
    let was = null; try { was = localStorage.getItem('part-' + LESSON_KEY); } catch (e) {}
    document.addEventListener('DOMContentLoaded', () => { const s = scenes.find(x => x.id === was); if (((s && open(s)) || (was === 'bonus' && !$('.ny-path [data-part="bonus"]').hidden)) && !location.hash) window.showPart(was); });
  }
  return { start, sounds, fileOf, go, scenes: () => scenes, isDone };
})();
