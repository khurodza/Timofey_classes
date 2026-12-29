/* ============================================================
   "The Winter Cup" (29 December 2026): people, arena, camera
   picture and new word pictures. Loaded after newyear-art.js.
   ============================================================ */
(() => {
  const A = NYArt, svg = A.svg, lite = 'rgba(255,255,255,.5)', INK = '#16213E';

  /* ---- people: { skin, shade, hair, style, top, num, … } ---- */
  A.person = o => {
    const sh = o.shade || 'rgba(120,60,30,.35)', H = o.hair;
    let b = '';
    if (o.style === 'long') b += `<path d="M28 56C24 22 42 10 60 10s36 12 32 46l5 56H23Z" fill="${H}"/>`;
    if (o.style === 'tail') b += `<path d="M78 20c26-4 30 26 22 58-3-12-8-24-20-32Z" fill="${H}"/>`;
    b += `<path d="M10 142c0-24 14-33 36-37h28c22 4 36 13 36 37Z" fill="${o.num ? o.skin : o.top}"/>`;
    if (o.num) b += `<path d="M27 142V112l15-7q18 20 36 0l15 7v30Z" fill="${o.top}"/><path d="M42 105q18 20 36 0" fill="none" stroke="#fff" stroke-width="3"/><text x="60" y="137" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="18" fill="#fff">${o.num}</text>`;
    b += `<path d="M49 86h22v18q-11 12-22 0Z" fill="${o.skin}"/><path d="M49 92q11 9 22 0v5q-11 9-22 0Z" fill="${sh}"/>`;
    if (o.suit) b += `<path d="M46 105l14 37 14-37-14 8Z" fill="#fff"/><path d="M56 114h8l3 28H53Z" fill="${o.suit}"/><path d="M46 105l-9 9 14 28h9ZM74 105l9 9-14 28h-9Z" fill="#3A4257"/>`;
    if (o.hood) b += `<path d="M40 104q20 24 40 0l6 8q-26 24-52 0Z" fill="${o.hood}"/><path d="M52 120v14M68 120v14" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`;
    if (o.collar) b += `<path d="M46 104l14 14-12 8-10-17ZM74 104l-14 14 12 8 10-17Z" fill="${o.collar}"/><rect x="74" y="126" width="22" height="9" rx="2" fill="#F4B62C"/>`;
    b += `<circle cx="34" cy="60" r="5.500" fill="${o.skin}"/><circle cx="86" cy="60" r="5.500" fill="${o.skin}"/><path d="M34 52c0-20 10-31 26-31s26 11 26 31c0 24-13 42-26 42S34 76 34 52Z" fill="${o.skin}"/>`;
    if (o.beard) b += `<path d="M34 58c0 25 12 41 26 41s26-16 26-41c-3 9-7 13-13 13-8-4-18-4-26 0-6 0-10-4-13-13Z" fill="${o.beard}"/>`;
    b += { short: `<path d="M32 56C27 26 40 11 62 12c21 1 31 16 26 44-3-11-6-17-11-21-12 4-25 3-34-1-6 5-9 12-11 22Z" fill="${H}"/>`,
      curly: `<g fill="${H}">${[[36, 40, 9], [38, 28, 10], [49, 19, 11], [62, 17, 11], [75, 21, 11], [84, 31, 10], [86, 43, 8], [56, 28, 9], [69, 29, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
      long: `<path d="M32 60C28 28 42 13 60 13s32 15 28 47c-2-14-8-24-18-29-10 9-24 12-31 12-4 4-6 9-7 17Z" fill="${H}"/>`,
      tail: `<path d="M33 52C30 24 44 13 60 13s30 11 27 39c-4-12-12-20-27-20s-23 8-27 20Z" fill="${H}"/><circle cx="84" cy="24" r="5" fill="#F4B62C"/>`,
      grey: `<path d="M33 56c-4-16 0-29 9-34 10-7 27-7 36 0 9 5 13 18 9 34-2-9-4-15-8-19-12-7-26-7-38 0-4 4-6 10-8 19Z" fill="${H}"/>` }[o.style] || '';
    if (o.cap) b += `<path d="M32 40C32 18 44 9 60 9s28 9 28 31Z" fill="${o.cap}"/><path d="M30 38h62q10 2 12 8H32Z" fill="${o.cap}"/><path d="M30 38h62l2 3H31Z" fill="rgba(0,0,0,.25)"/><text x="60" y="33" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="15" fill="#fff">W</text>`;
    const br = o.brow || H || '#4A3324';
    b += `<path d="M43 51q6-4 12-1M65 50q6-3 12 1" stroke="${br}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="49.500" cy="59" rx="3.200" ry="3.800" fill="${INK}"/><ellipse cx="70.500" cy="59" rx="3.200" ry="3.800" fill="${INK}"/><circle cx="50.700" cy="57.600" r="1.100" fill="#fff"/><circle cx="71.700" cy="57.600" r="1.100" fill="#fff"/><path d="M60 61l-3 9q3 2 6 0" stroke="${sh}" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    b += `<path d="${o.smirk ? 'M52 81q9 3 16-3' : 'M51 79q9 7 18 0'}" stroke="${o.beard ? '#fff' : '#9A3F3A'}" stroke-width="2.800" fill="none" stroke-linecap="round"/>`;
    if (o.tache) b += `<path d="M45 77q8-8 15-3 7-5 15 3-8 4-15 0-7 4-15 0Z" fill="${o.tache}"/>`;
    if (o.freckles) b += `<g fill="#C9743F">${[[43, 67], [47, 70], [51, 67], [69, 67], [73, 70], [77, 67]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.300"/>`).join('')}</g>`;
    if (o.glasses) b += `<g fill="rgba(255,255,255,.28)" stroke="${INK}" stroke-width="2.800"><rect x="40" y="51" width="18" height="15" rx="5"/><rect x="62" y="51" width="18" height="15" rx="5"/><path d="M58 57h4M40 56l-6-2M80 56l6-2" fill="none"/></g>`;
    if (o.whistle) b += `<path d="M44 104q4 20 16 26 12-6 16-26" stroke="#F4B62C" stroke-width="3" fill="none"/><path d="M52 126h16a7 7 0 1 1-7 9l-9-3Z" fill="#E8EDF8" stroke="${INK}" stroke-width="1.500"/>`;
    if (o.camera) b += `<path d="M40 106L48 122M80 106L72 122" stroke="${INK}" stroke-width="3"/><rect x="42" y="119" width="36" height="22" rx="4" fill="#27304B"/><circle cx="60" cy="130" r="8" fill="#7FB4F0" stroke="#fff" stroke-width="2"/><rect x="68" y="115" width="8" height="5" fill="#27304B"/>`;
    return svg('4 -4 112 144', b, 'face');
  };

  /* ---- the wolf suit: head only, or the whole figure (feet at 0,0, 390 tall) ---- */
  const wolfHead = `<path d="M-38-30-44-84-12-58H12L44-84 38-30Q46 6 18 26L0 38-18 26Q-46 6-38-30Z" fill="#7D8AA5"/><path d="M-34-46-38-70-20-56ZM34-46 38-70 20-56Z" fill="#D9A6A6"/><path d="M-40-14-22-6-14 14 0 22 14 14 22-6 40-14Q42 8 18 26L0 38-18 26Q-42 8-40-14Z" fill="#E9EEF8"/><path d="M-26-22l18 6-14 5ZM26-22l-18 6 14 5Z" fill="#F4B62C"/><circle cx="-16" cy="-17" r="2.500" fill="${INK}"/><circle cx="16" cy="-17" r="2.500" fill="${INK}"/><ellipse cy="10" rx="8" ry="6" fill="${INK}"/><path d="M-13 23q13 9 26 0" stroke="${INK}" stroke-width="3" fill="none"/><path d="M-8 26l3 6 3-5M8 26l-3 6-3-5" fill="#fff"/>`;
  const wolfMan = `<g><path d="M-30-20q-6-60-8-130h32l2 130ZM30-20q6-60 8-130H6L4-20Z" fill="#6C7893"/><path d="M-50-292q50-26 100 0l12 146H-62Z" fill="#7D8AA5"/><path d="M-46-286q-34 40-30 124l20 2q0-60 22-96ZM46-286q26 34 44 66l-24 34q-18-14-30-36Z" fill="#6C7893"/><path d="M-34-280q34 18 68 0l4 128h-76Z" fill="#2F5FC4"/><path d="M-34-280q34 18 68 0" stroke="#fff" stroke-width="4" fill="none"/><text y="-196" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="40" fill="#fff">W</text><path d="M-42 0q-2-18 14-20h22v20ZM42 0q2-18-14-20H6V0Z" fill="#D8324A"/><path d="M-42 0h36v-5h-36ZM6 0h36v-5H6Z" fill="#fff"/><g transform="translate(0 -318) scale(.86)">${wolfHead}</g></g>`;
  const cup = `<path d="M-26-60H26q0 40-20 48v14h12V12h-36V2h12v-14Q-26-20-26-60Z" fill="#F4B62C"/><path d="M-26-52h-14q0 26 20 30M26-52h14q0 26-20 30" fill="none" stroke="#F4B62C" stroke-width="6"/><path d="M-16-54q0 24 8 34" stroke="${lite}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  A.wolf = () => svg('-52 -92 104 138', wolfHead, 'face');

  /* camera 3: height lines on the wall, the wolf is 195 cm tall. 1 cm = 1.9 px, floor at 420 */
  A.camera3 = () => {
    const Y = cm => 420 - cm * 1.9;
    return svg('0 0 800 450', `<rect width="800" height="450" fill="#33405E"/><rect y="420" width="800" height="30" fill="#1D2540"/><path d="M0 420h800" stroke="#10162B" stroke-width="4"/>
      <g fill="#4A5A80" stroke="#28334F" stroke-width="3">${[0, 1, 2, 3].map(i => `<rect x="${24 + i * 56}" y="150" width="56" height="270"/><path d="M${40 + i * 56} 176h24M${40 + i * 56} 186h24M${40 + i * 56} 196h24"/>`).join('')}</g>
      ${[27, 28, 29, 30].map((n, i) => `<text x="${52 + i * 56}" y="238" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="20" fill="#DCE6FF">${n}</text>`).join('')}
      <rect x="280" y="8" width="190" height="412" fill="#EDF1FA"/>${[150, 160, 170, 180, 190, 200].map(c => `<path d="M280 ${Y(c)}h190" stroke="#8C9ABC" stroke-width="2"/><text x="290" y="${Y(c) - 5}" font-family="Arial,sans-serif" font-weight="800" font-size="19" fill="#26304D">${c} cm</text>`).join('')}
      <g transform="translate(392 420) scale(.952)">${wolfMan}</g>
      <g transform="translate(470 230) scale(.62)">${cup}</g><rect x="300" y="366" width="84" height="60" rx="4" fill="#2F7BE5"/><rect x="336.0" y="366" width="12" height="60" fill="#F4B62C"/><path d="M342.0 366c-6-14-24-14-22-3 2 8 14 6 22 3 8 3 20 5 22-3 2-11-16-11-22 3Z" fill="#F4B62C"/><rect x="388" y="378" width="96" height="48" rx="4" fill="#1FA36B"/><rect x="430.0" y="378" width="12" height="48" fill="#fff"/><path d="M436.0 378c-6-14-24-14-22-3 2 8 14 6 22 3 8 3 20 5 22-3 2-11-16-11-22 3Z" fill="#fff"/>
      <g><rect x="560" y="330" width="180" height="90" rx="4" fill="#5A6890"/><rect x="556" y="318" width="188" height="14" rx="3" fill="#7382AA"/><path d="M572 112h156v206H572Z" fill="rgba(190,220,255,.2)" stroke="#C9DAF7" stroke-width="5"/><path d="M572 112l-54 26v196l54-16Z" fill="rgba(190,220,255,.3)" stroke="#C9DAF7" stroke-width="5"/><rect x="620" y="296" width="60" height="22" fill="#8C2F3E"/><text x="650" y="382" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="20" fill="#fff">WINTER CUP</text></g>
      <rect width="800" height="450" fill="rgba(80,255,190,.09)"/>${[...Array(45)].map((_, i) => `<path d="M0 ${i * 10}h800" stroke="rgba(0,0,0,.1)" stroke-width="2"/>`).join('')}
      <g font-family="Courier New,monospace" font-weight="700" font-size="22" fill="#fff"><circle cx="30" cy="34" r="8" fill="#FF4D5E"/><text x="46" y="41">REC  CAMERA 3</text><text x="776" y="41" text-anchor="end">29.12.2026  5:15 PM</text></g>`, 'ny-cam');
  };

  /* Ella's photo: Mr Bell at the front door at 5:15 */
  A.photo515 = who => svg('0 0 800 450', `<rect width="800" height="450" fill="#22335F"/><rect y="380" width="800" height="70" fill="#C8D4EA"/><rect x="250" y="70" width="230" height="310" fill="#7FA6D9"/><path d="M365 70v310M250 70h230v310H250Z" fill="none" stroke="#F1E3CF" stroke-width="12"/><text x="365" y="54" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="26" fill="#fff">FRONT DOOR</text>
    <circle cx="640" cy="110" r="52" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M640 110l10 25" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M640 110h40" stroke="#D8324A" stroke-width="5" stroke-linecap="round"/>${[...Array(12)].map((_, i) => `<path d="M640 66v8" stroke="${INK}" stroke-width="4" transform="rotate(${i * 30} 640 110)"/>`).join('')}
    <g transform="translate(20 84) scale(.82)">${A.tree({ star: true }).replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(430 146) scale(1.900)">${who.replace(/<\/?svg[^>]*>/g, '')}</g><path d="M10 10h780v430H10Z" fill="none" stroke="#fff" stroke-width="20"/>`, 'ny-cam');

  /* the hall: door, hoop, glass case, table, bench, tree */
  A.arena = () => svg('0 0 800 450', `<rect width="800" height="300" fill="#22315F"/>${[0, 1, 2, 3].map(r => `<rect y="${96 + r * 34}" width="800" height="26" fill="${r % 2 ? '#2C3E76' : '#324684'}"/>`).join('')}
    <rect y="232" width="800" height="72" fill="#D8324A"/><text x="400" y="280" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="34" fill="#fff" letter-spacing="4">WINTER CUP 2026</text>
    <rect y="300" width="800" height="150" fill="#D08A4A"/>${[...Array(9)].map((_, i) => `<path d="M0 ${312 + i * 17}h800" stroke="#BE7738" stroke-width="2"/>`).join('')}<path d="M150 450q250-150 500 0" fill="none" stroke="#fff" stroke-width="5"/>
    <rect x="300" y="14" width="200" height="66" rx="8" fill="#0C1226" stroke="#5A6CA6" stroke-width="4"/><text x="400" y="40" text-anchor="middle" font-family="Courier New,monospace" font-weight="700" font-size="18" fill="#fff">WOLVES  BEARS</text><text x="400" y="69" text-anchor="middle" font-family="Courier New,monospace" font-weight="700" font-size="27" fill="#FFB02E">00 : 00</text>
    <rect x="22" y="146" width="96" height="190" rx="4" fill="#7A4B2B" stroke="#F1E3CF" stroke-width="7"/><circle cx="104" cy="250" r="5" fill="#F4B62C"/>
    <rect x="186" y="120" width="12" height="214" fill="#8A97BA"/><rect x="164" y="96" width="112" height="76" rx="4" fill="#F7FAFF" stroke="#D8324A" stroke-width="5"/><rect x="200" y="120" width="40" height="30" fill="none" stroke="#D8324A" stroke-width="4"/><path d="M194 168h52" stroke="#FF7A2E" stroke-width="7" stroke-linecap="round"/><path d="M198 172l8 42h28l8-42M206 172l10 42M220 172v42M234 172l-10 42M201 188h38M204 202h32" stroke="#fff" stroke-width="2.500" fill="none"/>
    <rect x="352" y="316" width="96" height="58" fill="#4B5C8E"/><path d="M358 196h84v120h-84Z" fill="rgba(200,225,255,.35)" stroke="#E9F1FF" stroke-width="5"/><path d="M358 196l-34 16v118l34-14Z" fill="rgba(200,225,255,.45)" stroke="#E9F1FF" stroke-width="5"/><rect x="382" y="300" width="36" height="16" fill="#8C2F3E"/><text x="400" y="350" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="15" fill="#fff">THE CUP</text>
    <rect x="478" y="332" width="116" height="10" rx="3" fill="#F1E3CF"/><path d="M488 342v56M584 342v56" stroke="#F1E3CF" stroke-width="7"/>
    <rect x="196" y="376" width="136" height="10" rx="3" fill="#2F7BE5"/><path d="M208 386v42M320 386v42" stroke="#1D4FA0" stroke-width="7"/>
    <g transform="translate(606 116) scale(.64 .78)">${A.tree({ star: true }).replace(/<\/?svg[^>]*>/g, '')}</g>`, 'bg');

  /* three footprints */
  A.soles = () => {
    const one = (x, t, body) => `<g transform="translate(${x} 0)"><rect x="6" y="6" width="188" height="188" rx="10" fill="#EAF1FF"/><g fill="#5B6E9C" transform="translate(100 88)">${body}</g><text x="100" y="188" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="20" fill="#16213E">${t}</text></g>`;
    const foot = `M-22-70Q0-86 22-70 34-40 22-8 16 10 22 40 20 72 0 74-20 72-22 40-16 10-22-8-34-40-22-70Z`;
    return svg('0 0 600 200', one(0, 'boots', `<path d="${foot}"/><g fill="#EAF1FF">${[-58, -40, -22, 34, 50].map(y => `<rect x="-20" y="${y}" width="40" height="8"/>`).join('')}</g>`) +
      one(200, 'trainers', `<path d="${foot}"/><g stroke="#EAF1FF" stroke-width="4" fill="none">${[-58, -46, -34, -22, -10, 34, 46, 58].map(y => `<path d="M-24 ${y}q6-8 12 0t12 0 12 0 12 0"/>`).join('')}</g><circle cy="12" r="9" fill="#EAF1FF"/>`) +
      one(400, 'shoes', `<path d="M-18-72Q0-84 18-72 30-40 18-10H-18Q-30-40-18-72ZM-17 24H17Q20 68 0 70-20 68-17 24Z"/>`), 'ny-soles');
  };
  A.footprint = () => svg('0 0 420 200', `<rect width="420" height="200" rx="12" fill="#D08A4A"/>${[40, 80, 120, 160].map(y => `<path d="M0 ${y}h420" stroke="#BE7738" stroke-width="3"/>`).join('')}<g transform="translate(160 100) rotate(72)" ><path d="M-22-70Q0-86 22-70 34-40 22-8 16 10 22 40 20 72 0 74-20 72-22 40-16 10-22-8-34-40-22-70Z" fill="#F6FAFF"/><g stroke="#A9682E" stroke-width="4" fill="none">${[-58, -46, -34, -22, -10, 34, 46, 58].map(y => `<path d="M-24 ${y}q6-8 12 0t12 0 12 0 12 0"/>`).join('')}</g><circle cy="12" r="9" fill="#A9682E"/></g><g transform="translate(300 30)"><rect width="100" height="34" fill="#F4B62C"/><path d="M10 0v14M20 0v9M30 0v14M40 0v9M50 0v14M60 0v9M70 0v14M80 0v9M90 0v14" stroke="${INK}" stroke-width="2"/><text x="50" y="29" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="13" fill="${INK}">EVIDENCE</text></g>`, 'ny-print');

  /* ---- new word pictures ---- */
  const ball = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const jersey = (c, t, extra) => svg('0 0 100 100', `<path d="M30 10l-16 10v70h72V20L70 10Q50 34 30 10Z" fill="${c}"/><path d="M30 10Q50 34 70 10" fill="none" stroke="#fff" stroke-width="5"/><text x="50" y="74" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="38" fill="#fff">${t}</text>${extra || ''}`);
  const FACES = {
    coach: { skin: '#EDBE97', hair: '#5B3A22', beard: '#5B3A22', cap: '#2F5FC4', top: '#2F5FC4', whistle: 1 },
    bell: { skin: '#EBC2A0', hair: '#BCC4D3', brow: '#9AA3B5', style: 'grey', tache: '#BCC4D3', top: '#3D5A80', collar: '#2C4260' }
  };
  Object.assign(A.DRAWN, {
    wreath: () => svg('0 0 100 100', `<circle cx="50" cy="48" r="30" fill="none" stroke="#177A53" stroke-width="20"/><g stroke="#2BAA74" stroke-width="4" stroke-linecap="round">${[...Array(20)].map((_, i) => `<path d="M50 9l${i % 2 ? 7 : -7} 9" transform="rotate(${i * 18} 50 48)"/>`).join('')}</g>${[20, 75, 130, 230, 285, 340].map(a => `<circle cx="50" cy="18" r="4.500" fill="#D8324A" transform="rotate(${a} 50 48)"/>`).join('')}<g transform="translate(50 80)"><path d="M0 0c-8-13-24-12-24-2s14 11 24 3c10 8 24 7 24-3s-16-11-24 2Z" fill="#D8324A"/><path d="M-2 2l-10 17 9-3 3-9 3 9 9 3L2 2Z" fill="#B4233A"/><circle r="5" fill="#F2566C"/></g>`),
    tinsel: () => { const pts = [...Array(30)].map((_, i) => { const t = i / 29; return [8 + t * 84, 30 + Math.sin(t * Math.PI) * 34]; }); return svg('0 0 100 100', pts.map(([x, y], i) => `<g stroke-width="2.600" stroke-linecap="round" stroke="${['#F4B62C', '#FFD978', '#D8961A'][i % 3]}">${[0, 40, 80, 120, 160].map(a => `<path d="M0-14V14" transform="translate(${x} ${y}) rotate(${a + i * 23})"/>`).join('')}</g>`).join('') + `<g fill="#D8324A"><circle cx="8" cy="28" r="6"/><circle cx="92" cy="28" r="6"/></g>`); },
    candycane: () => svg('0 0 100 100', `<g fill="none" stroke-linecap="round"><path d="M34 90V36a19 19 0 0 1 38 0v8" stroke="#B9C6DF" stroke-width="21"/><path d="M34 90V36a19 19 0 0 1 38 0v8" stroke="#fff" stroke-width="17"/></g><path d="M34 97V36a19 19 0 0 1 38 0v15" fill="none" stroke="#D8324A" stroke-width="17" stroke-dasharray="10 11"/>`),
    snowglobe: () => svg('0 0 100 100', `<circle cx="50" cy="42" r="36" fill="#CBE4FF"/><path d="M18 58Q50 46 82 58A36 36 0 0 1 18 58Z" fill="#fff"/><path d="M50 18l13 20h-7l10 16H34l10-16h-7Z" fill="#177A53"/><rect x="47" y="54" width="6" height="7" fill="#7A4B2B"/>${[[28, 32], [38, 20], [70, 26], [76, 42], [30, 48], [62, 14]].map(([x, y]) => ball(x, y, 2.4, '#fff')).join('')}<circle cx="50" cy="42" r="36" fill="none" stroke="#9CC4EE" stroke-width="3"/><path d="M27 28q5-9 13-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M24 74h52l7 18H17Z" fill="#8C2F3E"/><path d="M22 80h56" stroke="#F4B62C" stroke-width="3"/>`),
    jumper: () => svg('0 0 100 100', `<path d="M34 12L12 26 2 70l15 5 9-30v45h48V45l9 30 15-5-10-44-22-14Q50 24 34 12Z" fill="#D8324A"/><path d="M34 12Q50 24 66 12l-4-3Q50 17 38 9Z" fill="#fff"/><path d="M26 82h48v8H26ZM2 70l15 5 2-6-15-5ZM98 70l-15 5-2-6 15-5Z" fill="#fff"/><path d="M50 32l10 15h-5l8 12H37l8-12h-5Z" fill="#1FA36B"/><path d="M28 68l5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 4 4" stroke="#fff" stroke-width="3" fill="none"/>`),
    secretsanta: () => svg('0 0 100 100', `<rect x="16" y="46" width="68" height="46" rx="4" fill="#1FA36B"/><rect x="10" y="36" width="80" height="15" rx="4" fill="#23B878"/><rect x="43" y="36" width="14" height="56" fill="#F4B62C"/><path d="M22 36Q26 6 60 6q26 0 28 20-10-6-16-3l5 13Z" fill="#D8324A"/><circle cx="88" cy="28" r="6" fill="#fff"/><rect x="18" y="30" width="62" height="10" rx="5" fill="#fff"/><circle cx="50" cy="70" r="17" fill="#fff" stroke="#16213E" stroke-width="3"/><text x="50" y="80" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="#D8324A">?</text>`),
    nye: () => svg('0 0 100 100', `<rect x="10" y="14" width="80" height="78" rx="9" fill="#fff" stroke="#C6D2EA" stroke-width="3"/><path d="M10 38V23q0-9 9-9h62q9 0 9 9v15Z" fill="#D8324A"/><path d="M30 6v16M70 6v16" stroke="#16213E" stroke-width="6" stroke-linecap="round"/><text x="50" y="34" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="13" fill="#fff">DECEMBER</text><text x="50" y="82" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="42" fill="#16213E">31</text>`),
    popper: () => '<img src="images/newyear/popper.png" alt="">', resolution: () => '<img src="images/newyear/memo.png" alt="">',
    cup: () => '<img src="images/newyear/trophy.png" alt="">', mascot: () => '<img src="images/newyear/wolf.png" alt="">',
    captain: () => jersey('#2F5FC4', '7', '<rect x="60" y="24" width="20" height="20" rx="4" fill="#F4B62C"/><text x="70" y="40" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="17" fill="#16213E">C</text>'),
    coach: () => A.person(FACES.coach), caretaker: () => A.person(FACES.bell),
    thief: () => A.person({ skin: '#EFC39C', hair: '#27304B', brow: '#27304B', style: 'short', top: '#27304B', hood: '#3A4257', smirk: 1 }).replace(/<\/svg>$/, '<path d="M33 50q27-7 54 0v14q-14 9-27 0-13 9-27 0Z" fill="#16213E"/><ellipse cx="49" cy="58" rx="6" ry="4.500" fill="#fff"/><ellipse cx="71" cy="58" rx="6" ry="4.500" fill="#fff"/><circle cx="50" cy="58" r="2.500"/><circle cx="72" cy="58" r="2.500"/></svg>'),
    suspect: () => svg('0 0 100 100', `<circle cx="50" cy="34" r="22" fill="#8C9ABC"/><path d="M12 96c0-26 16-36 38-36s38 10 38 36Z" fill="#8C9ABC"/><text x="50" y="49" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="40" fill="#fff">?</text>`),
    clue: () => '<img src="images/newyear/magnifier.png" alt="">', wolfsuit: () => A.wolf(),
    glasscase: () => svg('0 0 100 100', `<rect x="16" y="66" width="68" height="28" rx="3" fill="#4B5C8E"/><rect x="22" y="8" width="56" height="58" fill="#DCEBFF" stroke="#8FB4E6" stroke-width="5"/><g transform="translate(50 50) scale(.48)">${cup}</g><path d="M30 16l12 0M30 16v14" stroke="#fff" stroke-width="4"/>`),
    locker: () => svg('0 0 100 100', `<rect x="22" y="4" width="56" height="92" rx="4" fill="#3F7FD6" stroke="#25559A" stroke-width="4"/><path d="M36 18h28M36 26h28M36 34h28" stroke="#25559A" stroke-width="4"/><rect x="60" y="50" width="9" height="16" rx="3" fill="#F4B62C"/><text x="42" y="66" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="17" fill="#fff">29</text>`),
    hoop: () => svg('0 0 100 100', `<rect x="10" y="8" width="80" height="54" rx="4" fill="#fff" stroke="#D8324A" stroke-width="5"/><rect x="36" y="26" width="28" height="22" fill="none" stroke="#D8324A" stroke-width="4"/><path d="M28 60h44" stroke="#FF7A2E" stroke-width="7" stroke-linecap="round"/><path d="M32 64l8 30h20l8-30M42 64l6 30M58 64l-6 30M35 76h30M38 86h24" stroke="#8C9ABC" stroke-width="3" fill="none"/>`)
  });
  A.FACES = FACES;
  Object.assign(A.W, {
    wreath: ['wreath', 'рождественский венок'], tinsel: ['tinsel', 'мишура'], candycane: ['candy cane', 'леденец-трость'], snowglobe: ['snow globe', 'снежный шар'],
    jumper: ['Christmas jumper', 'рождественский свитер'], secretsanta: ['Secret Santa', 'Тайный Санта'], nye: ['New Year’s Eve', 'канун Нового года, 31 декабря'], countdown: ['countdown', 'обратный отсчёт'],
    popper: ['party popper', 'хлопушка'], confetti: ['confetti', 'конфетти'], sparklers: ['sparklers', 'бенгальские огни'], resolution: ['New Year’s resolution', 'новогоднее обещание себе'],
    thief: ['thief', 'вор'], suspect: ['suspect', 'подозреваемый'], clue: ['clue', 'улика, подсказка'], wolfsuit: ['wolf suit', 'костюм волка'], glasscase: ['glass case', 'стеклянная витрина'],
    cup: ['cup', 'кубок'], captain: ['captain', 'капитан'], coach: ['coach', 'тренер'], mascot: ['mascot', 'талисман команды'], caretaker: ['caretaker', 'смотритель, завхоз'],
    trainers: ['trainers', 'кроссовки'], locker: ['locker', 'шкафчик'], hoop: ['hoop', 'баскетбольное кольцо'], footprints: ['footprints', 'следы'], basketball: ['basketball', 'баскетбольный мяч']
  });
})();
