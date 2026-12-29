/* ============================================================
   New Year lessons: pictures drawn in SVG + the word list.
   Loaded before newyear.js. Photos of things (candle, bell …) are
   Microsoft Fluent Emoji in lessons/images/newyear/ (MIT licence).
   ============================================================ */
const NYArt = (() => {
  const COL = { red: '#D8324A', blue: '#2F7BE5', gold: '#F4B62C', green: '#1FA36B', silver: '#C9D3E6', purple: '#8A5BE0' };
  const svg = (vb, body, cls) => `<svg viewBox="${vb}" class="${cls || ''}" aria-hidden="true" focusable="false">${body}</svg>`;
  const shine = 'rgba(255,255,255,.55)';

  /* ---- tree decorations, centred on 0,0, about 34 px tall ---- */
  const D = {
    bauble: c => `<rect x="-3.5" y="-17" width="7" height="6" rx="1.5" fill="#E9C766"/><circle r="12" cy="1" fill="${c}"/><path d="M-11.5 3.5Q0 9 11.5 3.5" stroke="${shine}" stroke-width="2" fill="none"/><ellipse cx="-4.5" cy="-4" rx="3" ry="4.2" fill="${shine}" transform="rotate(25 -4.5 -4)"/>`,
    star: c => `<path d="M0-16 4.7-5.6 16-4.4 7.6 3.2 10 14.4 0 8.6-10 14.4-7.6 3.2-16-4.4-4.7-5.6Z" fill="${c}" stroke="rgba(255,255,255,.6)" stroke-width="1.6" stroke-linejoin="round"/>`,
    bell: c => `<path d="M0-15c8 0 9.500 7 10 14 .3 4 2 6 4 8h-28c2-2 3.700-4 4-8 .5-7 2-14 10-14Z" fill="${c}"/><circle cy="10.500" r="3.600" fill="#8A5A14"/><path d="M-5-8q-2 4-2 9" stroke="${shine}" stroke-width="2.400" fill="none" stroke-linecap="round"/><circle cy="-15.500" r="2.600" fill="none" stroke="#E9C766" stroke-width="2"/>`,
    cane: c => `<path d="M-5 16V-5a7.500 7.500 0 0 1 15 0v2" fill="none" stroke="#fff" stroke-width="7.500" stroke-linecap="round"/><path d="M-5 16V-5a7.500 7.500 0 0 1 15 0v2" fill="none" stroke="${c}" stroke-width="7.500" stroke-dasharray="5 5.500"/>`,
    bow: c => `<path d="M0 0c-6-9-16-9-16-2s9 8 16 2c7 6 16 5 16-2s-10-7-16 2Z" fill="${c}"/><path d="M-1 1l-7 14 6-2 2-10 2 10 6 2-7-14Z" fill="${c}" opacity=".8"/><circle r="4" fill="${c}" stroke="${shine}" stroke-width="1.600"/>`,
    stocking: c => `<path d="M-7-12H6V3c0 2 8 3 8 8s-4 5-8 5H-1c-5 0-6-3-6-7Z" fill="${c}"/><rect x="-9" y="-16" width="17" height="8" rx="4" fill="#fff"/><path d="M8 16c5 0 6-2 6-5l-5-2Z" fill="#fff" opacity=".7"/>`,
    ginger: () => `<g fill="#B9713A"><circle cy="-9" r="7.500"/><rect x="-14" y="-3" width="28" height="7.500" rx="3.700"/><path d="M-6-3H6L10 13a3.800 3.800 0 0 1-7 2L0 8l-3 7a3.800 3.800 0 0 1-7-2Z"/></g><circle cx="-2.600" cy="-10" r="1.200" fill="#fff"/><circle cx="2.600" cy="-10" r="1.200" fill="#fff"/><path d="M-3-6.500q3 2.600 6 0" stroke="#fff" stroke-width="1.400" fill="none" stroke-linecap="round"/><circle cy="0" r="1.500" fill="#D8324A"/><circle cy="5" r="1.500" fill="#1FA36B"/>`
  };
  const deco = (t, c) => D[t](COL[c] || c || COL.red);
  const decoIcon = (t, c) => svg('-20 -20 40 40', deco(t, c));

  /* ---- word pictures that the emoji set does not have ---- */
  const DRAWN = {
    bauble: () => svg('-20 -21 40 40', deco('bauble', 'red')),
    stocking: () => svg('-20 -20 40 40', deco('stocking', 'red')),
    gingerbread: () => svg('-20 -20 40 40', deco('ginger')),
    lights: () => svg('0 0 100 100', `<path d="M4 26Q28 66 50 42T96 34" fill="none" stroke="#2C6E4F" stroke-width="4"/>` +
      [[14, 42, '#D8324A'], [32, 55, '#F4B62C'], [51, 44, '#2F7BE5'], [69, 36, '#1FA36B'], [87, 38, '#8A5BE0']].map(([x, y, c]) => `<rect x="${x - 4}" y="${y - 3}" width="8" height="7" rx="2" fill="#2C6E4F"/><ellipse cx="${x}" cy="${y + 15}" rx="7.500" ry="11.500" fill="${c}"/><ellipse cx="${x - 2.500}" cy="${y + 11}" rx="2" ry="4" fill="${shine}"/>`).join('')),
    midnight: () => svg('0 0 100 100', `<circle cx="50" cy="50" r="42" fill="#fff" stroke="#2B3F86" stroke-width="7"/>${[...Array(12)].map((_, i) => `<path d="M50 14v${i % 3 ? 5 : 9}" stroke="#2B3F86" stroke-width="3" transform="rotate(${i * 30} 50 50)"/>`).join('')}<path d="M48 50V20" stroke="#D8324A" stroke-width="4" stroke-linecap="round"/><path d="M52 50V29" stroke="#16213E" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="#16213E"/>`),
    elf: () => face({ kind: 'elf', hat: 'green', type: 'cone' })
  };

  /* ---- characters (suspects, children) ---- */
  function face(o) {
    const hatC = { red: '#D8324A', blue: '#2F7BE5', green: '#1FA36B', black: '#27304B' }[o.hat], scC = COL[o.scarf];
    const skin = { snowman: '#FFFFFF', penguin: '#2A3657', bear: '#A8754A', reindeer: '#C49063', fox: '#EE8037', hare: '#D9DEE9', elf: '#F6CDA8', gnome: '#F6CDA8', kid: o.skin || '#F6CDA8' }[o.kind];
    let b = '';
    if (o.kind === 'bear') b += `<circle cx="32" cy="42" r="12" fill="${skin}"/><circle cx="88" cy="42" r="12" fill="${skin}"/><circle cx="32" cy="42" r="6" fill="#7E5433"/><circle cx="88" cy="42" r="6" fill="#7E5433"/>`;
    if (o.kind === 'fox') b += `<path d="M27 58 24 22 52 40Z M93 58 96 22 68 40Z" fill="${skin}"/><path d="M31 48 29 32 42 41Z M89 48 91 32 78 41Z" fill="#5A2B14"/>`;
    if (o.kind === 'hare') b += `<path d="M40 48C28 20 34 2 42 4s12 24 10 40Z M80 48C92 20 86 2 78 4S66 28 68 44Z" fill="${skin}"/><path d="M42 40c-5-16-3-28 0-28s6 14 5 27Z M78 40c5-16 3-28 0-28s-6 14-5 27Z" fill="#F3B7C2"/>`;
    if (o.kind === 'reindeer') b += `<path d="M42 38C36 26 28 24 24 10M36 28 22 26M78 38C84 26 92 24 96 10M84 28 98 26" stroke="#7E5433" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="24" cy="52" rx="12" ry="7" fill="${skin}"/><ellipse cx="96" cy="52" rx="12" ry="7" fill="${skin}"/>`;
    if (o.kind === 'elf') b += `<path d="M30 70 10 56 32 54Z M90 70 110 56 88 54Z" fill="${skin}"/>`;
    if (o.kind === 'kid' && o.long) b += `<path d="M22 60Q20 26 60 26T98 60V102H22Z" fill="${o.hair}"/>`;
    b += `<path d="M26 140c0-26 14-36 34-36s34 10 34 36Z" fill="${{ snowman: '#F3F7FF', penguin: '#2A3657', bear: '#97663E', reindeer: '#B07D52', fox: '#DA6E28', hare: '#C6CDDC', elf: '#1F8A5C', gnome: '#8A5BE0', kid: o.shirt || '#2F7BE5' }[o.kind]}"/>`;
    b += `<circle cx="60" cy="68" r="36" fill="${skin}"${o.kind === 'snowman' ? ' stroke="#D5E0F5" stroke-width="2"' : ''}/>`;
    if (o.kind === 'penguin') b += `<path d="M60 50c-8-10-28-6-26 16 1 18 14 32 26 32s25-14 26-32c2-22-18-26-26-16Z" fill="#fff"/>`;
    if (o.kind === 'fox') b += `<path d="M25 74c10-4 24 0 35 14 11-14 25-18 35-14-3 18-18 30-35 30S28 92 25 74Z" fill="#fff"/>`;
    if (o.kind === 'bear') b += `<ellipse cx="60" cy="82" rx="16" ry="12" fill="#E7C9A5"/>`;
    if (o.kind === 'kid') b += o.long ? `<path d="M24 66Q26 32 60 32t36 34Q84 46 60 46T24 66Z" fill="${o.hair}"/>` : `<path d="M24 64Q22 28 60 28t36 36Q88 48 74 46q-24 6-38 0-8 6-12 18Z" fill="${o.hair}"/>`;
    b += `<circle cx="47" cy="66" r="4.500" fill="#16213E"/><circle cx="73" cy="66" r="4.500" fill="#16213E"/><circle cx="48.500" cy="64.500" r="1.500" fill="#fff"/><circle cx="74.500" cy="64.500" r="1.500" fill="#fff"/>`;
    b += { snowman: `<path d="M58 72 92 80 58 82Z" fill="#F08A2E"/>`, penguin: `<path d="M50 74h20L60 86Z" fill="#F4A62C"/>`, reindeer: `<circle cx="60" cy="80" r="8" fill="#D8324A"/><circle cx="57" cy="77" r="2.200" fill="${shine}"/>`, gnome: `<circle cx="60" cy="76" r="8" fill="#EBA67E"/>` }[o.kind] || (/kid|elf/.test(o.kind) ? `<circle cx="60" cy="75" r="3" fill="#E3A57C"/>` : `<ellipse cx="60" cy="77" rx="5.500" ry="4" fill="#16213E"/>`);
    if (!/penguin|gnome/.test(o.kind)) b += `<path d="M50 88q10 8 20 0" stroke="#16213E" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (/elf|kid|hare/.test(o.kind)) b += `<circle cx="38" cy="78" r="5" fill="#F29B9B" opacity=".55"/><circle cx="82" cy="78" r="5" fill="#F29B9B" opacity=".55"/>`;
    if (o.beard) b += `<path d="M26 76c8 6 22 2 34 8 12-6 26-2 34-8 2 30-16 52-34 56-18-4-36-26-34-56Z" fill="#fff" stroke="#DDE5F4" stroke-width="2"/><path d="M52 92q8 6 16 0" stroke="#C26A5A" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (o.glasses) b += `<g fill="rgba(255,255,255,.35)" stroke="#16213E" stroke-width="3.500"><circle cx="46" cy="66" r="11"/><circle cx="74" cy="66" r="11"/><path d="M57 65h6M35 63l-9-4M85 63l9-4" fill="none"/></g>`;
    if (scC) b += `<path d="M27 100q33 20 66 0l3 11q-36 22-72 0Z" fill="${scC}"/><path d="M74 112l16-5 6 27-14 4Z" fill="${scC}"/><path d="M80 120l12-3M82 128l12-3" stroke="${shine}" stroke-width="3"/>`;
    if (hatC) b += o.kind === 'snowman' ? `<rect x="36" y="6" width="48" height="32" rx="4" fill="${hatC}"/><rect x="36" y="28" width="48" height="8" fill="#D8324A"/><rect x="22" y="36" width="76" height="8" rx="4" fill="${hatC}"/>`
      : o.type === 'cone' ? `<path d="M26 46Q34 8 92 4 76 22 94 46Z" fill="${hatC}"/><rect x="21" y="40" width="78" height="13" rx="6.500" fill="#fff"/><circle cx="93" cy="6" r="7" fill="#fff"/>`
        : `<path d="M27 48q0-34 33-34t33 34Z" fill="${hatC}"/><rect x="22" y="40" width="76" height="13" rx="6.500" fill="#fff"/><circle cx="60" cy="12" r="9" fill="#fff"/>`;
    return svg('4 -4 112 144', b, 'face');
  }

  /* ---- the big tree: face asleep / awake, lights on / off ---- */
  function tree(o) {
    o = o || {};
    const tier = (y, w, h, c) => `<path d="M150 ${y}Q${150 + w * .35} ${y + h * .6} ${150 + w} ${y + h}q-${w * .25} 16-${w * .5} 3-${w * .25} 18-${w * .5} 3-${w * .25} 16-${w * .5} -3-${w * .25} 13-${w * .5} -3Q${150 - w * .35} ${y + h * .6} 150 ${y}Z" fill="${c}"/>`;
    const snow = (x, y, w) => `<path d="M${x} ${y}q${w / 2} 14 ${w} 0q-4 13-${w / 3} 8-${w / 5} 9-${w / 3} 1-${w / 5} 4-${w / 3} -9Z" fill="#fff" opacity=".92"/>`;
    const bulbs = [[104, 128], [128, 142], [154, 146], [180, 139], [82, 206], [112, 224], [146, 231], [182, 226], [214, 210], [58, 288], [94, 308], [134, 318], [174, 317], [212, 306], [244, 288]];
    const cs = ['#F4B62C', '#FF5C73', '#58A6FF', '#5BE3A5'];
    return svg('0 0 300 400', `<ellipse cx="150" cy="384" rx="122" ry="13" fill="rgba(190,212,255,.35)"/><rect x="130" y="326" width="40" height="56" rx="6" fill="#7A4B2B"/>
      ${tier(206, 128, 128, '#14694A')}${tier(120, 100, 118, '#1A7F59')}${tier(46, 70, 102, '#229468')}
      ${snow(98, 143, 42)}${snow(176, 137, 32)}${snow(64, 231, 38)}${snow(196, 229, 42)}${snow(36, 326, 44)}${snow(212, 328, 46)}
      <g class="tr-wire" fill="none" stroke="#0E4B35" stroke-width="2.500"><path d="M96 122Q146 162 198 128"/><path d="M72 200Q146 256 226 204"/><path d="M48 282Q150 346 254 282"/></g>
      <g class="tr-bulbs">${bulbs.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${cs[i % 4]}" style="--i:${i % 4}"/>`).join('')}</g>
      ${o.face ? `<g class="tr-face"><g class="tr-asleep" stroke="#0A2E22" stroke-width="4.500" stroke-linecap="round" fill="none"><path d="M118 190q9 8 18 0M164 190q9 8 18 0"/><path d="M143 207h14"/></g><g class="tr-awake"><ellipse cx="127" cy="188" rx="9" ry="11" fill="#fff"/><ellipse cx="173" cy="188" rx="9" ry="11" fill="#fff"/><circle cx="129" cy="190" r="5" fill="#0A2E22"/><circle cx="175" cy="190" r="5" fill="#0A2E22"/><path d="M134 204q16 16 32 0" stroke="#0A2E22" stroke-width="4.500" stroke-linecap="round" fill="none"/><circle cx="110" cy="202" r="7" fill="#FF8D8D" opacity=".5"/><circle cx="190" cy="202" r="7" fill="#FF8D8D" opacity=".5"/></g></g>` : ''}
      ${o.star ? `<g transform="translate(150 40) scale(1.500)" class="tr-star">${deco('star', 'gold')}</g>` : ''}<g class="tr-deco"></g>`, 'bigtree ' + (o.cls || ''));
  }

  /* ---- backgrounds ---- */
  const win = (x, y) => `<rect x="${x}" y="${y}" width="20" height="24" rx="3" fill="#FFD36B"/><path d="M${x + 10} ${y}v24M${x} ${y + 12}h20" stroke="#8A5A2B" stroke-width="2"/>`;
  const hut = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x - 14} ${y + 6}L${x + w / 2} ${y - 52}L${x + w + 14} ${y + 6}q-8 12-18 2-10 12-22 1-12 11-24 0-12 12-24 0-10 9-18-9Z" fill="#F4F8FF"/>${win(x + 14, y + 22)}${win(x + w - 34, y + 22)}`;
  const sky = `<defs><linearGradient id="nysky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#132152"/><stop offset="1" stop-color="#5C7CC4"/></linearGradient></defs><rect width="800" height="450" fill="url(#nysky)"/>` +
    [[60, 40], [150, 86], [250, 34], [520, 50], [610, 92], [720, 36], [420, 26], [330, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('');
  const square = () => svg('0 0 800 450', sky + `<path d="M0 250Q200 170 400 236T800 220V450H0Z" fill="#8FAAE0"/>${hut(40, 206, 130, 120, '#B5533F')}${hut(196, 222, 104, 100, '#C98A3E')}${hut(520, 220, 108, 104, '#4C7F9E')}${hut(652, 204, 124, 124, '#9B4A6B')}<rect x="700" y="276" width="34" height="52" rx="4" fill="#5A2F1E"/><path d="M0 318Q200 294 400 316T800 312V450H0Z" fill="#EEF4FF"/><path d="M0 372Q260 344 520 372T800 366V450H0Z" fill="#fff"/><g transform="translate(286 34) scale(.76 .88)">${tree().replace(/<\/?svg[^>]*>/g, '')}</g>`, 'bg');
  const room = () => svg('0 0 800 450', `<rect width="800" height="330" fill="#2F4A86"/><path d="M0 0h800v330H0Z" fill="none"/>${[...Array(16)].map((_, i) => `<path d="M${i * 50 + 25} 0v330" stroke="rgba(255,255,255,.05)" stroke-width="14"/>`).join('')}<rect y="318" width="800" height="14" fill="#F1E3CF"/><rect y="332" width="800" height="118" fill="#A9713F"/><path d="M0 368h800M0 408h800" stroke="#925F33" stroke-width="3"/><rect x="330" y="46" width="150" height="124" rx="8" fill="#0F1D4A" stroke="#F1E3CF" stroke-width="10"/><path d="M405 46v124M330 108h150" stroke="#F1E3CF" stroke-width="6"/><circle cx="452" cy="74" r="10" fill="#FFE9A8"/><ellipse cx="410" cy="410" rx="230" ry="30" fill="#D8324A" opacity=".75"/>`, 'bg');
  const map = () => svg('0 0 360 430', `<rect width="360" height="430" rx="18" fill="#DCE9FF"/><path d="M0 120Q90 80 180 112T360 96V0H0Z" fill="#C3D8FB"/><path d="M196 236c34-26 116-20 124 14s-44 48-86 42-66-36-38-56Z" fill="#7FC0EE" stroke="#fff" stroke-width="5"/><path d="M222 254q30-10 60 0M236 270q24-8 50 0" stroke="#fff" stroke-width="3" fill="none"/><path d="M180 396C70 380 40 330 76 296S130 220 84 190 60 110 120 86M180 396c90-6 150-30 122-88M120 86c60-30 120-10 150 20s30 60 0 110" fill="none" stroke="#8FA9D8" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round"/>`, 'bg');
  /* hills + village at the foot of every page */
  const village = () => svg('0 0 1440 260', `<path d="M0 120Q240 30 520 110T1040 80T1440 120V260H0Z" fill="#1D2F6B" opacity=".75"/>${[[90, 150], [210, 162], [1180, 146], [1310, 158], [700, 168]].map(([x, y], i) => `<g transform="translate(${x} ${y}) scale(.6)">${hut(0, 0, 110, 100, ['#5B3550', '#33507F', '#6A4038', '#3E5A6E', '#5B4470'][i])}</g>`).join('')}${[[40, 120, 1], [330, 130, .8], [420, 150, .6], [930, 140, .7], [1060, 118, 1], [1400, 126, .9]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-50 26 0H-26Z M0-22 34 34H-34Z M0 8 42 74H-42Z" fill="#12463F"/><path d="M0-50 13-25Q0-16-13-25Z M-20 11Q0 20 20 11L0-22Z" fill="#DCE8FF" opacity=".85"/></g>`).join('')}<path d="M0 206Q360 160 720 200T1440 190V260H0Z" fill="#DFE9FF"/><path d="M0 232Q300 204 760 230T1440 222V260H0Z" fill="#fff"/>`, 'village');

  /* ---- words: en, ru, picture ---- */
  const W = {
    tree: ['Christmas tree', 'ёлка'], star: ['star', 'звезда'], bauble: ['bauble', 'ёлочный шар'], lights: ['lights', 'гирлянда, огоньки'],
    candle: ['candle', 'свеча'], bell: ['bell', 'колокольчик'], snowman: ['snowman', 'снеговик'], snowflake: ['snowflake', 'снежинка'],
    present: ['present', 'подарок'], stocking: ['stocking', 'рождественский носок'], sleigh: ['sleigh', 'сани'], reindeer: ['reindeer', 'северный олень'],
    santa: ['Father Frost', 'Дед Мороз'], elf: ['elf', 'эльф'], gingerbread: ['gingerbread man', 'пряничный человечек'], fireworks: ['fireworks', 'фейерверк'],
    tangerine: ['tangerine', 'мандарин'], card: ['card', 'открытка'], scarf: ['scarf', 'шарф'], gloves: ['gloves', 'перчатки'], hat: ['hat', 'шапка, шляпа'],
    chocolate: ['hot chocolate', 'горячий шоколад'], skates: ['ice skates', 'коньки'], midnight: ['midnight', 'полночь'], cake: ['cake', 'торт'],
    teddy: ['teddy bear', 'плюшевый мишка'], skateboard: ['skateboard', 'скейтборд'], headphones: ['headphones', 'наушники'], guitar: ['guitar', 'гитара'], camera: ['camera', 'фотоаппарат']
  };
  const pic = k => DRAWN[k] ? `<span class="pic-svg">${DRAWN[k]()}</span>` : `<img src="images/newyear/${k}.png" alt="">`;
  return { DRAWN, COL, svg, deco, decoIcon, face, tree, square, room, map, village, pic, W };
})();
