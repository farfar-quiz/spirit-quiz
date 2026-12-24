/* ===== 實驗：每題一個山谷場景（插畫背景版，不用 3D） ===== */
(function () {
  const W = 400, H = 800;
  const grad = (id, stops) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops
      .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
      .join('')}</linearGradient>`;
  const radial = (id, c, a = 1) =>
    `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const mtn = (pts, fill, op = 1) => `<polygon points="${pts}" fill="${fill}" opacity="${op}"/>`;
  const tree = (x, y, s, c1, c2, trunk = '#5B4636') =>
    `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-5" y="-10" width="10" height="60" fill="${trunk}"/>
      <polygon points="0,-120 -42,-30 42,-30" fill="${c1}"/>
      <polygon points="0,-150 -32,-70 32,-70" fill="${c2}"/>
      <polygon points="0,-90 -50,0 50,0" fill="${c2}" opacity=".85"/>
    </g>`;
  const round = (x, y, s, c1, c2, trunk = '#6B5040') =>
    `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-6" y="-20" width="12" height="70" fill="${trunk}"/>
      <circle cx="0" cy="-50" r="48" fill="${c1}"/>
      <circle cx="-26" cy="-30" r="30" fill="${c2}"/>
      <circle cx="28" cy="-36" r="32" fill="${c2}"/>
    </g>`;
  const fern = (x, y, s, c, flip = 1) => {
    let leaves = '';
    for (let i = 0; i < 7; i++) {
      const yy = -i * 18;
      leaves += `<path d="M0 ${yy} q ${22 - i * 2} -6 ${40 - i * 4} ${-4 - i}" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/>
                 <path d="M0 ${yy} q ${-(22 - i * 2)} -6 ${-(40 - i * 4)} ${-4 - i}" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
    }
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M0 0 L0 -140" stroke="${c}" stroke-width="4"/>${leaves}</g>`;
  };
  const bigLeaf = (x, y, s, rot, c, vein = 'rgba(255,255,255,.45)') =>
    `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <path d="M0 0 C 40 -40 50 -120 0 -170 C -50 -120 -40 -40 0 0Z" fill="${c}"/>
      <path d="M0 -4 L0 -160 M0 -40 L22 -60 M0 -70 L-24 -92 M0 -100 L20 -118 M0 -128 L-16 -142" stroke="${vein}" stroke-width="3" fill="none"/>
    </g>`;
  const stones = (c = '#E8E2D4', sh = 'rgba(0,0,0,.08)') =>
    [[200, 800, 70, 22], [205, 735, 50, 15], [198, 685, 36, 11], [202, 648, 26, 8]]
      .map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y + 5}" rx="${rx}" ry="${ry}" fill="${sh}"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`)
      .join('');
  const grass = (y, c, n = 26, seed = 1) => {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = ((i * 97 + seed * 31) % 400);
      const h = 14 + ((i * 53 + seed * 7) % 22);
      s += `<path d="M${x} ${y} q 3 ${-h / 2} ${((i % 2) ? 6 : -6)} ${-h}" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    }
    return s;
  };
  const flowers = (y, cols, n = 14, seed = 1) => {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = 20 + ((i * 89 + seed * 41) % 360);
      const yy = y + ((i * 37) % 60);
      const c = cols[i % cols.length];
      s += `<g transform="translate(${x} ${yy})"><path d="M0 0 L0 -18" stroke="#5C7A55" stroke-width="2"/><circle cy="-20" r="5" fill="${c}"/><circle cy="-20" r="2" fill="#F4D58A"/></g>`;
    }
    return s;
  };
  const particles = (cls, n, area) => {
    let s = '';
    for (let i = 0; i < n; i++) {
      const l = (i * 37 + 11) % 100, t = area[0] + ((i * 53) % (area[1] - area[0]));
      const d = ((i * 0.77) % 7).toFixed(2);
      s += `<span class="${cls}" style="left:${l}%;top:${t}%;animation-delay:-${d}s"></span>`;
    }
    return s;
  };

  const SCENES = [
    { // 1 山木林間：森林步道
      name: '山木林間',
      svg: `${grad('s1', [[0, '#DCE8D8'], [.55, '#F3F0DF'], [1, '#C9D8B8']])}${radial('s1g', '#FFF7D6', .9)}
        <rect width="400" height="800" fill="url(#s1)"/>
        <circle cx="200" cy="300" r="170" fill="url(#s1g)"/>
        ${mtn('0,430 70,340 140,400 210,320 290,390 350,330 400,370 400,520 0,520', '#B9CDB0')}
        ${mtn('0,480 90,410 170,460 250,400 330,450 400,420 400,560 0,560', '#9DB892')}
        <defs><linearGradient id="s1r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF0" stop-opacity=".9"/><stop offset=".6" stop-color="#FFF8DC" stop-opacity=".3"/><stop offset="1" stop-color="#FFF8DC" stop-opacity="0"/></linearGradient><filter id="s1b" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="7"/></filter></defs><g filter="url(#s1b)"><polygon data-d="0s" points="200,0 226,0 215,620 130,620" fill="url(#s1r)"/><polygon data-d="1.2s" points="232,0 248,0 320,600 240,600" fill="url(#s1r)"/><polygon data-d="2.3s" points="184,0 196,0 120,580 60,580" fill="url(#s1r)"/><polygon data-d="0.7s" points="244,0 250,0 335,560 300,560" fill="url(#s1r)"/></g>
        ${tree(40, 560, 1.6, '#3F6A4E', '#4E7E5C')}${tree(360, 570, 1.7, '#3F6A4E', '#4E7E5C')}
        ${tree(110, 520, 1.0, '#557F5F', '#6A9472')}${tree(300, 520, 1.05, '#557F5F', '#6A9472')}
        <rect x="0" y="540" width="400" height="260" fill="#7FA36E"/>
        <path d="M150 800 Q 190 640 200 560 Q 210 640 250 800Z" fill="#A9BF8E"/>
        ${stones()}${grass(560, '#5E8656', 30, 2)}
        ${fern(30, 760, 1.2, '#3F6A4E')}${fern(372, 770, 1.3, '#3F6A4E', -1)}
        ${bigLeaf(-10, 820, 1.6, 30, '#4E7E5C')}${bigLeaf(410, 830, 1.7, -32, '#5B8A66')}`,
      fx: particles('leaf-fall', 14, [0, 40])
    },
    { // 2 晨光暖陽：田園日出
      name: '晨光暖陽',
      svg: `${grad('s2', [[0, '#FCE9C7'], [.5, '#FFF6E2'], [1, '#D9E6BE']])}${radial('s2g', '#FFE7A3', 1)}
        <rect width="400" height="800" fill="url(#s2)"/>
        <circle cx="200" cy="360" r="190" fill="url(#s2g)"/>
        <circle cx="200" cy="380" r="62" fill="#FFF3C9"/>
        ${mtn('0,470 100,400 200,450 300,390 400,450 400,560 0,560', '#C7D9A6')}
        ${round(60, 560, 1.4, '#6F9A5A', '#82AC69')}${round(345, 570, 1.5, '#6F9A5A', '#82AC69')}
        <rect x="0" y="530" width="400" height="270" fill="#A6C47F"/>
        ${[560, 600, 650, 710, 780].map((y, i) => `<path d="M0 ${y} Q 200 ${y - 18} 400 ${y}" stroke="#8FB06A" stroke-width="${4 + i * 2}" fill="none"/>`).join('')}
        <path d="M160 800 Q 190 640 200 545 Q 210 640 240 800Z" fill="#C9A77C"/>
        ${stones('#F1E7D2')}
        ${flowers(600, ['#FFFFFF', '#F3C1C9', '#C9B6E4'], 16, 3)}
        ${bigLeaf(-20, 830, 1.5, 34, '#86B07A')}${bigLeaf(420, 830, 1.5, -30, '#9BC08A')}`,
      fx: particles('mote', 16, [5, 90])
    },
    { // 3 晴空海岸：芒草海邊
      name: '晴空海岸',
      svg: `${grad('s3', [[0, '#CFE6F2'], [.5, '#F2F7F4'], [1, '#B8CDB0']])}
        <rect width="400" height="800" fill="url(#s3)"/>
        <circle cx="300" cy="200" r="40" fill="#FFF8E1" opacity=".9"/>
        <rect x="0" y="400" width="400" height="90" fill="#5C9BC2"/>
        <g class="waves">${[410, 430, 452, 474].map((y, i) => `<path d="M-40 ${y} q 20 -6 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0" stroke="rgba(255,255,255,${.7 - i * .12})" stroke-width="3" fill="none"/>`).join('')}</g>
        ${tree(30, 520, 1.5, '#2F5D45', '#3D6E52', '#4A3528')}${tree(380, 530, 1.6, '#2F5D45', '#3D6E52', '#4A3528')}
        <path d="M0 480 Q 200 470 400 480 L400 800 L0 800Z" fill="#8DAE84"/>
        <path d="M150 800 Q 190 620 200 500 Q 210 620 250 800Z" fill="#B6C79B"/>
        ${stones('#ECE6D6')}
        ${[40, 90, 320, 365, 130, 280].map((x, i) => `<g class="sway" style="transform-origin:${x}px 800px;animation-delay:-${i * .6}s"><path d="M${x} 800 Q ${x + 6} 680 ${x - 10} ${560 + i * 10}" stroke="#7E9D7A" stroke-width="4" fill="none"/><ellipse cx="${x - 12}" cy="${555 + i * 10}" rx="16" ry="30" fill="#F2EEE2" transform="rotate(-15 ${x - 12} ${555 + i * 10})"/></g>`).join('')}
        <g class="birds"><path d="M80 170 q 8 -8 16 0 q 8 -8 16 0" stroke="#5A6A70" stroke-width="2.5" fill="none"/><path d="M130 140 q 6 -6 12 0 q 6 -6 12 0" stroke="#5A6A70" stroke-width="2" fill="none"/></g>`,
      fx: particles('spray', 10, [8, 30])
    },
    { // 4 檜木森林：深夜螢光
      name: '檜木夜林',
      svg: `${grad('s4', [[0, '#1E3530'], [.6, '#2F4C42'], [1, '#22392F']])}${radial('s4g', '#CFE7C8', .5)}
        <rect width="400" height="800" fill="url(#s4)"/>
        <circle cx="200" cy="330" r="160" fill="url(#s4g)"/>
        ${mtn('0,430 80,360 160,410 240,350 320,400 400,360 400,540 0,540', '#2A453B')}
        ${tree(50, 560, 1.8, '#1C332B', '#24413A', '#2E241D')}${tree(355, 570, 1.9, '#1C332B', '#24413A', '#2E241D')}
        ${tree(120, 520, 1.1, '#2B4A40', '#33574B', '#3A2E25')}${tree(285, 520, 1.1, '#2B4A40', '#33574B', '#3A2E25')}
        <rect x="0" y="540" width="400" height="260" fill="#2D4A3C"/>
        ${[[120, 600], [280, 600]].map(([x, y]) => `<path d="M${x} ${y} L${x} ${y + 120} M${x - 20} ${y + 30} L${x + 20} ${y + 30} M${x - 20} ${y + 70} L${x + 20} ${y + 70}" stroke="#5B4A3A" stroke-width="5"/>`).join('')}
        <path d="M150 800 Q 190 640 200 560 Q 210 640 250 800Z" fill="#3F5D4C"/>
        ${stones('#B9C4B4', 'rgba(0,0,0,.25)')}
        ${fern(30, 770, 1.3, '#3E6B54')}${fern(370, 780, 1.3, '#3E6B54', -1)}`,
      fx: particles('firefly', 22, [5, 95])
    },
    { // 5 草地暖陽：家的小涼亭
      name: '暖陽草地',
      svg: `${grad('s5', [[0, '#E4F1D6'], [.5, '#FAF7E6'], [1, '#B9D79A']])}${radial('s5g', '#FFF1B8', .9)}
        <rect width="400" height="800" fill="url(#s5)"/>
        <circle cx="290" cy="250" r="140" fill="url(#s5g)"/>
        ${mtn('0,460 120,400 240,450 400,400 400,560 0,560', '#BFD9A0')}
        ${round(60, 540, 1.5, '#6E9F4F', '#86B562')}${round(350, 545, 1.4, '#6E9F4F', '#86B562')}
        <rect x="0" y="520" width="400" height="280" fill="#9CC977"/>
        <g transform="translate(300 600)"><polygon points="-45,-70 0,-100 45,-70" fill="#B07D52"/><rect x="-38" y="-70" width="6" height="70" fill="#8A6040"/><rect x="32" y="-70" width="6" height="70" fill="#8A6040"/><rect x="-30" y="-24" width="60" height="6" fill="#A67650"/></g>
        ${[[40, 620], [90, 640]].map(([x, y]) => `<path d="M${x} ${y} L${x + 50} ${y + 10}" stroke="#A67650" stroke-width="6"/><path d="M${x + 4} ${y - 2} L${x + 4} ${y + 30} M${x + 44} ${y + 8} L${x + 44} ${y + 38}" stroke="#8A6040" stroke-width="5"/>`).join('')}
        <path d="M150 800 Q 190 640 200 540 Q 210 640 250 800Z" fill="#D8C9A0"/>
        ${stones('#F3EEDD')}
        ${flowers(620, ['#FFFFFF', '#C8B5E6', '#F6D36B'], 18, 5)}`,
      fx: particles('butterfly', 6, [8, 85])
    },
    { // 6 雨霧山溪
      name: '雨霧山溪',
      svg: `${grad('s6', [[0, '#C9D6D2'], [.5, '#E6ECE8'], [1, '#93AE98']])}
        <rect width="400" height="800" fill="url(#s6)"/>
        <path d="M90 330 A 130 130 0 0 1 310 330" stroke="#F4E8C8" stroke-width="10" fill="none" opacity=".5"/>
        <path d="M100 336 A 120 120 0 0 1 300 336" stroke="#D6E6D2" stroke-width="8" fill="none" opacity=".5"/>
        ${mtn('0,440 90,370 180,420 260,360 340,410 400,380 400,540 0,540', '#A7BBAF')}
        ${tree(40, 560, 1.7, '#2E5443', '#3A6450')}${tree(365, 570, 1.8, '#2E5443', '#3A6450')}
        <rect x="0" y="530" width="400" height="270" fill="#6E9478"/>
        <path d="M120 800 Q 170 650 200 540 Q 230 650 280 800Z" fill="#9EC0C6"/>
        <ellipse cx="110" cy="720" rx="60" ry="14" fill="#B8D2D4" opacity=".8"/>
        ${stones('#DCE3DC')}
        ${bigLeaf(-20, 830, 1.8, 28, '#3D6E55')}${bigLeaf(420, 830, 1.9, -28, '#4D8064')}
        <rect class="mist" x="-100" y="440" width="600" height="80" fill="#F2F5F2" opacity=".55" rx="40"/>`,
      fx: particles('rain', 34, [0, 60])
    },
    { // 7 暮霞粉谷
      name: '暮霞粉谷',
      svg: `${grad('s7', [[0, '#B79BC2'], [.45, '#F2C7C0'], [.7, '#F7DDC8'], [1, '#9C8296']])}${radial('s7g', '#FFE3C2', .9)}
        <rect width="400" height="800" fill="url(#s7)"/>
        <circle cx="200" cy="420" r="150" fill="url(#s7g)"/>
        <circle cx="200" cy="440" r="48" fill="#FFF0D8"/>
        ${mtn('0,460 100,400 200,440 300,390 400,450 400,560 0,560', '#B48FA6')}
        <rect x="0" y="455" width="400" height="30" fill="#C9A6C6" opacity=".7"/>
        ${[[30, 560], [370, 570]].map(([x, y]) => `<rect x="${x - 16}" y="${y - 300}" width="32" height="320" fill="#4A3434"/><ellipse cx="${x}" cy="${y - 300}" rx="90" ry="34" fill="#C88FA0"/><ellipse cx="${x + 20}" cy="${y - 320}" rx="70" ry="26" fill="#DDA6B2"/>`).join('')}
        <rect x="0" y="540" width="400" height="260" fill="#8F7286"/>
        <path d="M150 800 Q 190 640 200 545 Q 210 640 250 800Z" fill="#B6979E"/>
        ${stones('#EFE2DD')}
        ${[50, 90, 130, 270, 310, 350].map((x, i) => `<g>${[0, 1, 2, 3, 4, 5].map((k) => `<circle cx="${x + (k % 2 ? 6 : -6)}" cy="${720 - k * 16 - (i % 3) * 10}" r="${7 - k * .6}" fill="${['#F4D6E4', '#E3C4E8', '#FFFFFF'][(i + k) % 3]}"/>`).join('')}<path d="M${x} 760 L${x} ${640 - (i % 3) * 10}" stroke="#6F8C69" stroke-width="3"/></g>`).join('')}`,
      fx: particles('petal', 18, [0, 40])
    },
    { // 8 星月山頂
      name: '星月山頂',
      svg: `${grad('s8', [[0, '#2B2450'], [.6, '#4A3F7A'], [1, '#2E2A55']])}${radial('s8g', '#E9E2FF', .5)}
        <rect width="400" height="800" fill="url(#s8)"/>
        <circle cx="200" cy="260" r="150" fill="url(#s8g)"/>
        <circle cx="200" cy="250" r="44" fill="#F6EFD2"/><circle cx="218" cy="238" r="40" fill="#4A3F7A" opacity=".55"/>
        ${mtn('0,480 80,420 160,460 240,400 320,450 400,420 400,600 0,600', '#3A3366')}
        ${mtn('0,560 120,500 220,540 320,490 400,530 400,800 0,800', '#2C2752')}
        <path d="M150 800 Q 190 660 200 580 Q 210 660 250 800Z" fill="#5A5290"/>
        ${stones('#E8E4F6', 'rgba(0,0,0,.25)')}`,
      fx: particles('star', 45, [2, 95])
    }
  ];

  const css = `
  #scene-bg{position:fixed;inset:0;z-index:0;pointer-events:none;opacity:0;transition:opacity .6s ease}
  body.scene-on #scene-bg{opacity:1}
  #scene-bg .layer{position:absolute;inset:0;opacity:0;transition:opacity .9s ease,visibility 0s .9s;visibility:hidden}
  #scene-bg .layer.on{visibility:visible;transition:opacity .9s ease}
  #scene-bg .layer:not(.on) *,#scene-fx .fxl:not(.on) *{animation-play-state:paused!important}
  #scene-bg .layer.on{opacity:1}
  #scene-bg svg{position:absolute;inset:0;width:100%;height:100%}
  #scene-bg .fx{position:absolute;inset:0;overflow:hidden}
  body.scene-on #app{position:relative;z-index:1}
  body.scene-on #screen-quiz .q-art{display:none}
  body.scene-on #question-wrap{background:rgba(250,248,245,.94);border-radius:22px;padding:20px 18px 18px;box-shadow:0 10px 30px rgba(30,40,35,.18);margin-top:28vh}
  body.scene-on #screen-quiz > div:first-child,body.scene-on #screen-quiz .progress-wrap{background:rgba(250,248,245,.82);border-radius:999px;padding:4px 14px}
  body.scene-on #screen-quiz .progress-wrap{padding:8px 14px}
  .scene-name{position:absolute;left:50%;top:17vh;transform:translateX(-50%);font-family:"Noto Serif TC",serif;font-size:13px;letter-spacing:.3em;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.35);background:rgba(0,0,0,.12);padding:4px 14px;border-radius:999px;white-space:nowrap}
  #scene-fx{position:fixed;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .6s}
  body.scene-on #scene-fx{opacity:1}
  #scene-fx .fxl{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity .9s,visibility 0s .9s;visibility:hidden}
  #scene-fx .fxl.on{visibility:visible;transition:opacity .9s}
  #scene-fx .fxl.on{opacity:1}
  #scene-fx span{position:absolute;display:block;will-change:transform,opacity}
  #scene-bg g,#scene-bg circle,#scene-bg polygon,#scene-bg rect{transform-box:view-box}
  .rays{animation:rays 4s ease-in-out infinite}
  @keyframes rays{0%,100%{opacity:.45}50%{opacity:1}}
  .sun-pulse{animation:sunp 3.5s ease-in-out infinite;transform-origin:200px 360px}
  @keyframes sunp{50%{transform:scale(1.18);opacity:.75}}
  .waves{animation:wave 2.8s ease-in-out infinite alternate}
  @keyframes wave{to{transform:translate(40px,6px)}}
  .sway{animation:sway 2.6s ease-in-out infinite alternate}
  @keyframes sway{from{transform:rotate(-5deg)}to{transform:rotate(6deg)}}
  .birds{animation:birds 12s linear infinite}
  @keyframes birds{from{transform:translateX(-120px)}to{transform:translateX(480px)}}
  .mist{animation:mist 7s ease-in-out infinite alternate}
  @keyframes mist{from{transform:translateX(-90px)}to{transform:translateX(90px)}}
  .leaf-fall{width:20px;height:11px;background:#5E8F55;border-radius:0 100% 0 100%;opacity:.9;animation:fall 6s linear infinite}
  .petal{width:14px;height:10px;background:#F2B8CC;border-radius:50% 0 50% 0;opacity:.9;animation:fall 7s linear infinite}
  @keyframes fall{0%{transform:translate(0,-60px) rotate(0)}100%{transform:translate(90px,105vh) rotate(720deg)}}
  .mote{width:9px;height:9px;border-radius:50%;background:#FFF2BF;box-shadow:0 0 14px 4px rgba(255,228,140,.8);animation:float 4s ease-in-out infinite,blink 3s ease-in-out infinite}
  .firefly{width:8px;height:8px;border-radius:50%;background:#EFFFB8;box-shadow:0 0 16px 6px rgba(215,255,140,.75);animation:float 3.5s ease-in-out infinite,blink 2s ease-in-out infinite}
  @keyframes float{0%,100%{transform:translate(0,0)}50%{transform:translate(18px,-28px)}}
  @keyframes blink{0%,100%{opacity:1}50%{opacity:.1}}
  .butterfly{width:24px;height:16px;animation:flyb 9s ease-in-out infinite}
  .butterfly::before,.butterfly::after{content:"";position:absolute;top:0;width:12px;height:16px;background:#F2B94F;border-radius:60% 40% 60% 40%;animation:flap .25s ease-in-out infinite alternate}
  .butterfly::before{left:0;transform-origin:right center}.butterfly::after{right:0;transform-origin:left center;background:#F5C96E}
  @keyframes flap{to{transform:scaleX(.25)}}
  @keyframes flyb{0%,100%{transform:translate(0,0)}25%{transform:translate(60px,-40px)}50%{transform:translate(110px,10px)}75%{transform:translate(40px,50px)}}
  .rain{width:2px;height:30px;background:linear-gradient(transparent,rgba(70,100,110,.55));animation:rain .7s linear infinite}
  @keyframes rain{from{transform:translate(0,-80px)}to{transform:translate(-30px,105vh)}}
  .star{width:4px;height:4px;border-radius:50%;background:#fff;box-shadow:0 0 8px 2px #fff;animation:blink 2.4s ease-in-out infinite}
  .spray{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 0 10px rgba(255,255,255,.9);animation:float 3s ease-in-out infinite,blink 2.6s ease-in-out infinite}
  @media (prefers-reduced-motion:reduce){#scene-bg *,#scene-fx *{animation:none!important}}
  `;

  function mount() {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const bg = document.createElement('div'); bg.id = 'scene-bg'; bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = SCENES.map((s, i) =>
      `<div class="layer" data-i="${i}"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice"><defs></defs>${s.svg}</svg><div class="scene-name">${String(i + 1).padStart(2, '0')}・${s.name}</div></div>`
    ).join('');
    document.body.insertBefore(bg, document.body.firstChild);
    const fx = document.createElement('div'); fx.id = 'scene-fx'; fx.setAttribute('aria-hidden', 'true');
    fx.innerHTML = SCENES.map((s, i) => `<div class="fxl" data-i="${i}">${s.fx}</div>`).join('');
    document.body.appendChild(fx);
  }

  window.setScene = function (i) {
    const bg = document.getElementById('scene-bg'); if (!bg) return;
    bg.querySelectorAll('.layer').forEach((el) => el.classList.toggle('on', +el.dataset.i === i));
    document.querySelectorAll('#scene-fx .fxl').forEach((el) => el.classList.toggle('on', +el.dataset.i === i));
  };

  const quiz = document.getElementById('screen-quiz');
  function sync() { document.body.classList.toggle('scene-on', quiz && !quiz.classList.contains('hidden')); }

  mount();
  if (quiz) new MutationObserver(sync).observe(quiz, { attributes: true, attributeFilter: ['class'] });
  sync();
})();

/* ===== 實驗：開場「走進森林」推進轉場 ===== */
(function () {
  const btn = document.getElementById('btn-start');
  const landing = document.getElementById('screen-landing');
  if (!btn) return;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  const trunk = (x, w, top, c, lean = 0) =>
    `<path d="M${x - w / 2} 820 L${x - w * 0.35 + lean} ${top} L${x + w * 0.35 + lean} ${top} L${x + w / 2} 820Z" fill="${c}"/>`;
  const canopy = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const leafy = (cx, cy, n, r, cols) => {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = i * 2.39, d = r * Math.sqrt(i / n);
      s += canopy((cx + Math.cos(a) * d).toFixed(0), (cy + Math.sin(a) * d * 0.6).toFixed(0), (r * 0.35).toFixed(0), cols[i % cols.length]);
    }
    return s;
  };
  const bush = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-30, 0, 34], [0, -14, 40], [32, 2, 32]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${c}"/>`).join('')}</g>`;
  const fernL = (x, y, s, c, f = 1) => {
    let p = '';
    for (let i = 0; i < 8; i++) p += `<ellipse cx="${f * (14 + i * 9)}" cy="${-i * 14}" rx="18" ry="6" fill="${c}" transform="rotate(${f * (-25 - i * 4)} ${f * (14 + i * 9)} ${-i * 14})"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${p}</g>`;
  };

  const svg = `
  <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="ig-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE0C4"/><stop offset=".45" stop-color="#F4F1DC"/><stop offset="1" stop-color="#B7CC9E"/></linearGradient>
      <radialGradient id="ig-glow"><stop offset="0" stop-color="#FFFBE8" stop-opacity="1"/><stop offset="1" stop-color="#FFFBE8" stop-opacity="0"/></radialGradient>
      <linearGradient id="ig-path" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9DDB8"/><stop offset="1" stop-color="#C9A876"/></linearGradient>
      <linearGradient id="ig-ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF0" stop-opacity=".95"/><stop offset=".55" stop-color="#FFF8DC" stop-opacity=".35"/><stop offset="1" stop-color="#FFF8DC" stop-opacity="0"/></linearGradient>
      <radialGradient id="ig-src"><stop offset="0" stop-color="#FFFFFF" stop-opacity="1"/><stop offset=".35" stop-color="#FFF6D2" stop-opacity=".8"/><stop offset="1" stop-color="#FFF6D2" stop-opacity="0"/></radialGradient>
      <radialGradient id="ig-pool"><stop offset="0" stop-color="#FFF4C6" stop-opacity=".85"/><stop offset="1" stop-color="#FFF4C6" stop-opacity="0"/></radialGradient>
      <linearGradient id="ig-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFBEA" stop-opacity="0"/><stop offset=".5" stop-color="#FFFBEA" stop-opacity=".55"/><stop offset="1" stop-color="#FFFBEA" stop-opacity="0"/></linearGradient>
      <filter id="ig-blur" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>
      <filter id="ig-blur2" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <rect width="400" height="800" fill="url(#ig-sky)"/>
  </svg>
  <div class="il il-far"><svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
      <ellipse cx="200" cy="380" rx="150" ry="190" fill="url(#ig-glow)"/>
      ${[150, 175, 225, 250].map((x, i) => trunk(x, 10, 250, '#B9C7A6')).join('')}
      ${leafy(200, 250, 26, 120, ['#C5D6B3', '#B6CBA2', '#D3E0C2'])}
      <rect x="0" y="470" width="400" height="40" fill="#B7CC9E"/>
      <g class="ig-raysfar" filter="url(#ig-blur)"><polygon style="animation-delay:-0s" points="205,0 225,0 215,520 150,520" fill="url(#ig-ray)"/><polygon style="animation-delay:-1.1s" points="230,0 246,0 300,500 230,500" fill="url(#ig-ray)"/><polygon style="animation-delay:-2.2s" points="185,0 197,0 140,480 95,480" fill="url(#ig-ray)"/></g>
      <rect x="0" y="300" width="400" height="260" fill="url(#ig-haze)"/>
    </svg></div>
  <div class="il il-mid"><svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
      ${trunk(105, 26, 120, '#8A7158', 6)}${trunk(295, 26, 120, '#8A7158', -6)}
      ${trunk(65, 20, 160, '#9C8468', 4)}${trunk(335, 20, 160, '#9C8468', -4)}
      ${leafy(80, 150, 30, 120, ['#7FA06A', '#8DAE76', '#6E9360'])}
      ${leafy(320, 150, 30, 120, ['#7FA06A', '#8DAE76', '#6E9360'])}
      <path d="M0 520 Q 200 470 400 520 L400 800 L0 800Z" fill="#8EAE77"/>
      <path d="M150 800 Q 185 600 197 480 L203 480 Q 215 600 250 800Z" fill="url(#ig-path)"/>
      ${bush(70, 560, 1, '#6F955E')}${bush(330, 565, 1, '#6F955E')}
      <circle cx="235" cy="30" r="120" fill="url(#ig-src)"/><g class="ig-rays" filter="url(#ig-blur)"><polygon style="animation-delay:-0.4s" points="222,0 250,0 230,640 120,640" fill="url(#ig-ray)"/><polygon style="animation-delay:-1.6s" points="238,0 256,0 345,620 250,620" fill="url(#ig-ray)"/><polygon style="animation-delay:-2.7s" points="212,0 226,0 105,600 40,600" fill="url(#ig-ray)"/><polygon style="animation-delay:-0.9s" points="244,0 252,0 330,560 300,560" fill="url(#ig-ray)"/></g><g filter="url(#ig-blur2)"><polygon style="animation-delay:-1.3s" points="229,0 234,0 195,620 175,620" fill="url(#ig-ray)"/><polygon style="animation-delay:-2.0s" points="240,0 243,0 276,600 262,600" fill="url(#ig-ray)"/></g><ellipse cx="190" cy="600" rx="70" ry="16" fill="url(#ig-pool)"/><ellipse cx="290" cy="575" rx="40" ry="10" fill="url(#ig-pool)"/><ellipse cx="80" cy="580" rx="36" ry="9" fill="url(#ig-pool)"/>
    </svg></div>
  <div class="il il-near"><svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
      ${trunk(10, 70, -20, '#6B5341', 10)}${trunk(392, 74, -20, '#6B5341', -10)}
      ${leafy(20, 40, 34, 170, ['#4F7A4A', '#5C8A55', '#456E42'])}
      ${leafy(380, 40, 34, 170, ['#4F7A4A', '#5C8A55', '#456E42'])}
      ${fernL(10, 800, 1.6, '#3F6B45')}${fernL(390, 800, 1.6, '#3F6B45', -1)}
      ${bush(40, 790, 1.8, '#4E7A4A')}${bush(360, 795, 1.8, '#4E7A4A')}
    </svg></div>`;

  const css = `
  #intro{position:fixed;inset:0;z-index:60;overflow:hidden;opacity:0;pointer-events:none;background:#DCE6CE}
  #intro.on{pointer-events:auto}
  #intro svg{position:absolute;inset:0;width:100%;height:100%}
  #intro .il{position:absolute;inset:0;transform-origin:50% 54%;will-change:transform;backface-visibility:hidden}
  #intro.play{animation:introIn .5s ease forwards}
  #intro.play .il-far{animation:pushFar 3s cubic-bezier(.45,.05,.4,1) forwards}
  #intro.play .il-mid{animation:pushMid 3s cubic-bezier(.45,.05,.4,1) forwards}
  #intro.play .il-near{animation:pushNear 3s cubic-bezier(.45,.05,.4,1) forwards}
  #intro .idust{position:absolute;width:4px;height:4px;border-radius:50%;background:#FFFBE6;box-shadow:0 0 6px 2px rgba(255,250,220,.8);will-change:transform,opacity;animation:idust 4s ease-in-out infinite}
  @keyframes idust{0%,100%{transform:translate(0,0);opacity:.25}50%{transform:translate(8px,-16px);opacity:1}}
  #intro.out{animation:introOut .7s ease forwards}
  @keyframes introIn{from{opacity:0}to{opacity:1}}
  @keyframes introOut{from{opacity:1}to{opacity:0}}
  @keyframes pushFar{from{transform:scale(1)}to{transform:scale(1.35)}}
  @keyframes pushMid{from{transform:scale(1)}to{transform:scale(2.1)}}
  @keyframes pushNear{from{transform:scale(1)}to{transform:scale(3.4)}}
  @keyframes igRays{from{opacity:.55}to{opacity:1}}
  #intro .itext{position:absolute;left:0;right:0;top:44%;text-align:center;font-family:"Noto Serif TC",serif;color:#2F4A36;font-size:17px;line-height:2;letter-spacing:.08em;opacity:0;text-shadow:0 0 18px rgba(255,252,235,.95),0 0 4px rgba(255,252,235,.9)}
  #intro.play .itext{animation:itext 2.6s ease .45s forwards}
  @keyframes itext{0%{opacity:0;transform:translateY(10px)}25%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0;transform:scale(1.06)}}
  #intro .ileaf{will-change:transform,opacity;position:absolute;left:50%;top:48%;width:16px;height:9px;background:#5E8F55;border-radius:0 100% 0 100%;opacity:0}
  #intro.play .ileaf{animation:ileaf 1.9s ease-in forwards}
  @keyframes ileaf{0%{opacity:0;transform:translate(0,0) scale(.3) rotate(0)}15%{opacity:.95}100%{opacity:.9;transform:translate(var(--dx),var(--dy)) scale(3) rotate(var(--r))}}
  #intro .ivig{position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 58% 30%,transparent 35%,rgba(30,50,32,.38) 100%);pointer-events:none}
  #intro .iskip{position:absolute;bottom:28px;left:0;right:0;text-align:center;font-size:12px;color:rgba(47,74,54,.6);letter-spacing:.15em}
  #screen-landing.zoom-out{animation:landZoom .65s cubic-bezier(.5,0,.6,1) forwards;transform-origin:50% 70%}
  @keyframes landZoom{to{transform:scale(1.35);opacity:0}}
  #question-wrap.rise{animation:qRise .8s cubic-bezier(.2,.8,.2,1) both}
  @keyframes qRise{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:none}}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  let leaves = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.3;
    const dist = 260 + (i * 37) % 200;
    leaves += `<span class="ileaf" style="--dx:${(Math.cos(a) * dist).toFixed(0)}px;--dy:${(Math.sin(a) * dist * 1.3).toFixed(0)}px;--r:${(i * 97) % 720}deg;animation-delay:${0.5 + (i % 8) * 0.17}s"></span>`;
  }
  const intro = document.createElement('div');
  intro.id = 'intro'; intro.setAttribute('aria-hidden', 'true');
  let dust='';for(let i=0;i<22;i++)dust+=`<span class="idust" style="left:${35+(i*37)%40}%;top:${12+(i*71)%55}%;animation-delay:-${((i*.53)%4).toFixed(2)}s"></span>`;
  intro.innerHTML = `${svg}${dust}${leaves}<div class="itext">正在深入台東森林步道……<br>微風吹拂，樹木的氣息撲面而來</div><div class="ivig"></div><div class="iskip">輕點畫面略過</div>`;
  document.body.appendChild(intro);

  let passing = false, playing = false, timers = [];
  const finish = () => {
    if (!playing) return;
    playing = false; timers.forEach(clearTimeout); timers = [];
    passing = true; btn.click(); passing = false;
    if (landing) landing.classList.remove('zoom-out');
    const wrap = document.getElementById('question-wrap');
    if (wrap) { wrap.classList.remove('rise'); void wrap.offsetWidth; wrap.classList.add('rise'); }
    intro.classList.add('out');
    setTimeout(() => { intro.className = ''; }, 750);
  };
  intro.addEventListener('click', finish);

  btn.addEventListener('click', (e) => {
    if (passing || reduce) return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (playing) return;
    playing = true;
    if (landing) landing.classList.add('zoom-out');
    timers.push(setTimeout(() => { intro.className = 'on play'; }, 250));
    timers.push(setTimeout(finish, 3150));
  }, true);
})();

/* ===== 實驗：最後一題 → 精靈蛋 分鏡轉場 ===== */
(function () {
  document.querySelectorAll('img[data-egg]').forEach((im) => { im.src = 'img/egg.webp'; });
  if (typeof window.showEgg !== 'function') return;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const origShowEgg = window.showEgg;
  const VB = 'viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice"';

  let stars = '';
  for (let i = 0; i < 70; i++) stars += `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 520}" r="${(0.6 + (i % 4) * 0.45).toFixed(2)}" fill="#fff" opacity="${(0.4 + (i % 5) * 0.12).toFixed(2)}"/>`;
  const pine = (x, y, s, c) => `<polygon points="${x},${y - 60 * s} ${x - 16 * s},${y} ${x + 16 * s},${y}" fill="${c}"/>`;
  let pines = '';
  for (let i = 0; i < 22; i++) pines += pine(i * 19 + (i % 2) * 6, 760 - (i % 3) * 8, 1 + (i % 4) * 0.25, i % 2 ? '#1E2A3C' : '#243246');

  const night = `<svg ${VB}><defs>
      <linearGradient id="on-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1D1B3D"/><stop offset=".6" stop-color="#3D3570"/><stop offset="1" stop-color="#2A2D55"/></linearGradient>
      <radialGradient id="on-moon"><stop offset="0" stop-color="#FFF6D6" stop-opacity=".9"/><stop offset="1" stop-color="#FFF6D6" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="800" fill="url(#on-sky)"/>${stars}
    <circle cx="210" cy="170" r="90" fill="url(#on-moon)"/>
    <circle cx="210" cy="170" r="38" fill="#F7EBC2"/><circle cx="226" cy="158" r="34" fill="#2E2A5C"/>
    <polygon points="60,800 200,560 340,800" fill="#3A4466"/><polygon points="200,560 240,630 215,625 200,600 185,640 160,630" fill="#5A6788" opacity=".7"/>
    <polygon points="-40,800 80,650 190,800" fill="#2C3552"/><polygon points="230,800 330,640 450,800" fill="#2C3552"/>
    ${pines}</svg>`;

  const leaf = (x, y, r, s, c) => `<ellipse cx="${x}" cy="${y}" rx="${12 * s}" ry="${5 * s}" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`;
  let clover = '';
  for (let i = 0; i < 16; i++) { const x = 20 + (i * 83) % 360, y = 640 + (i * 41) % 140; clover += `<g>${[0, 120, 240].map((a) => `<circle cx="${x + Math.cos(a * Math.PI / 180) * 6}" cy="${y + Math.sin(a * Math.PI / 180) * 6}" r="6" fill="#5E8E4E"/>`).join('')}</g>`; }
  const forest = `<svg ${VB}><defs>
      <linearGradient id="of-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE2C0"/><stop offset=".55" stop-color="#9DBE88"/><stop offset="1" stop-color="#6E9A5C"/></linearGradient>
      <radialGradient id="of-clear"><stop offset="0" stop-color="#C8DFA8"/><stop offset="1" stop-color="#7FA766" stop-opacity="0"/></radialGradient>
      <linearGradient id="of-ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDEB" stop-opacity=".8"/><stop offset="1" stop-color="#FFFDEB" stop-opacity="0"/></linearGradient>
      <filter id="of-b"><feGaussianBlur stdDeviation="6"/></filter></defs>
    <rect width="400" height="800" fill="url(#of-bg)"/>
    ${[90, 140, 260, 310].map((x) => `<rect x="${x - 5}" y="200" width="10" height="420" fill="#A7B88F"/>`).join('')}
    <g filter="url(#of-b)"><polygon points="200,0 240,0 300,620 150,620" fill="url(#of-ray)"/><polygon points="250,0 262,0 350,600 310,600" fill="url(#of-ray)" opacity=".7"/></g>
    <path d="M-20 800 C 0 500 30 300 10 0 L 80 0 C 70 300 60 520 90 800Z" fill="#5E4936"/>
    <path d="M420 800 C 400 500 370 300 390 0 L 320 0 C 330 300 340 520 310 800Z" fill="#5E4936"/>
    <path d="M60 300 C 120 260 140 200 200 180" stroke="#5E4936" stroke-width="10" fill="none"/><path d="M340 320 C 290 280 260 220 210 190" stroke="#5E4936" stroke-width="9" fill="none"/>
    ${[[30, 60], [370, 70], [60, 160], [340, 150], [120, 40], [280, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="70" fill="#4F7B45"/><circle cx="${x + 20}" cy="${y + 20}" r="45" fill="#5E8C52"/>`).join('')}
    <ellipse cx="200" cy="660" rx="220" ry="90" fill="url(#of-clear)"/>
    <path d="M0 620 Q 200 590 400 620 L400 800 L0 800Z" fill="#6E9A58" opacity=".7"/>
    <ellipse cx="200" cy="655" rx="70" ry="16" fill="#6B4E36" opacity=".55"/>
    ${clover}
    ${[30, 70, 330, 372].map((x, i) => `<g>${[0, 1, 2, 3, 4].map((k) => leaf(x + (k % 2 ? 12 : -12), 790 - k * 22, (k % 2 ? -30 : 30) * (i % 2 ? -1 : 1), 1.6, '#3F6B3C')).join('')}</g>`).join('')}
    </svg>`;

  const eggSvg = `<svg viewBox="0 0 200 240"><defs>
      <radialGradient id="oe-g" cx=".45" cy=".42"><stop offset="0" stop-color="#FFFDF2"/><stop offset=".7" stop-color="#F4EBCF"/><stop offset="1" stop-color="#E2D4AE"/></radialGradient></defs>
    <path d="M100 30 C 150 30 180 110 178 150 C 176 200 140 228 100 228 C 60 228 24 200 22 150 C 20 110 50 30 100 30Z" fill="url(#oe-g)" stroke="#CDBB8E" stroke-width="2"/>
    <g fill="#D6C394" opacity=".8"><ellipse cx="70" cy="92" rx="6" ry="4"/><ellipse cx="128" cy="168" rx="5" ry="3.5"/><ellipse cx="86" cy="200" rx="4" ry="3"/><ellipse cx="146" cy="204" rx="3.5" ry="2.5"/><ellipse cx="112" cy="62" rx="4" ry="3"/></g>
    <path d="M100 32 C 98 18 96 12 100 6" stroke="#5E8E4E" stroke-width="4" fill="none"/>
    <path d="M100 14 C 84 2 70 6 66 14 C 78 22 92 20 100 14Z" fill="#7FB060"/><path d="M100 12 C 114 -2 130 2 134 10 C 122 20 108 18 100 12Z" fill="#8BBE6A"/>
    <path class="oe-vine" d="M40 200 C 70 180 60 140 90 130 C 120 120 150 150 160 110 C 166 88 150 70 140 66" stroke="#5E8E4E" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="62" cy="172" rx="9" ry="4.5" fill="#7FB060" stroke="#5E8E4E" stroke-width="1" transform="rotate(-40 62 172)"/><ellipse cx="84" cy="140" rx="9" ry="4.5" fill="#7FB060" stroke="#5E8E4E" stroke-width="1" transform="rotate(30 84 140)"/><ellipse cx="118" cy="128" rx="9" ry="4.5" fill="#7FB060" stroke="#5E8E4E" stroke-width="1" transform="rotate(-20 118 128)"/><ellipse cx="152" cy="132" rx="9" ry="4.5" fill="#7FB060" stroke="#5E8E4E" stroke-width="1" transform="rotate(40 152 132)"/><ellipse cx="162" cy="96" rx="9" ry="4.5" fill="#7FB060" stroke="#5E8E4E" stroke-width="1" transform="rotate(-60 162 96)"/><ellipse cx="52" cy="190" rx="9" ry="4.5" fill="#7FB060" stroke="#5E8E4E" stroke-width="1" transform="rotate(20 52 190)"/><circle cx="140" cy="64" r="7" fill="#C94A4F"/><path d="M134 68 q6 6 12 0" stroke="#5E8E4E" stroke-width="3" fill="none"/>
    <g fill="#fff"><circle cx="150" cy="150" r="5"/><circle cx="144" cy="150" r="3"/><circle cx="156" cy="150" r="3"/><circle cx="150" cy="144" r="3"/><circle cx="150" cy="156" r="3"/></g><circle cx="150" cy="150" r="2.4" fill="#F2C94C"/>
    </svg>`;

  // 星雲（柔和、會旋轉收束）＋ 一顆顆沿螺旋流向中心的星屑
  const nebula = `<svg viewBox="-200 -200 400 400" style="width:400px;height:400px;margin:-200px 0 0 -200px;position:absolute;overflow:visible">
    <defs>
      <radialGradient id="nb-core"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".25" stop-color="#FFF4C8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>
      <filter id="nb-b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
      <filter id="nb-b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <g filter="url(#nb-b)" opacity=".85">
      ${[0, 120, 240].map((r, i) => `<path transform="rotate(${r})" d="M0 0 C 40 -10 80 10 100 50 C 120 95 90 150 30 175" stroke="${['#F6E7B0', '#BFE3C8', '#E9D7F2'][i]}" stroke-width="34" fill="none" stroke-linecap="round" opacity=".55"/>`).join('')}
    </g>
    <g filter="url(#nb-b2)">
      ${[0, 120, 240].map((r, i) => `<path transform="rotate(${r + 8})" d="M0 0 C 40 -10 80 10 100 50 C 120 95 90 150 30 175" stroke="${['#FFF6D6', '#D9F2DD', '#F3E8FA'][i]}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`).join('')}
    </g>
    <circle r="70" fill="url(#nb-core)"/>
  </svg>`;
  let swirl = '';
  const cols = ['#FFF6D2', '#FFFFFF', '#D6F0D9', '#F1E3FA', '#FFE7A8'];
  for (let i = 0; i < 150; i++) {
    const a0 = (i * 137.5) % 360, r = 110 + (i * 53) % 190, sz = 1.6 + (i % 5) * 0.7;
    const dur = (1.5 + (i % 7) * 0.12).toFixed(2), del = ((i * 0.013) % 0.7).toFixed(2), turn = 300 + (i % 4) * 40;
    const c = cols[i % cols.length];
    swirl += `<span class="opw" style="--a0:${a0}deg;--a1:${a0 + turn}deg;animation-duration:${dur}s;animation-delay:${del}s"><i class="opd" style="--r:${r}px;width:${sz}px;height:${sz}px;background:${c};box-shadow:0 0 ${(sz * 3).toFixed(0)}px ${c};animation-duration:${dur}s;animation-delay:${del}s"></i></span>`;
  }
  let sparks = '';
  for (let i = 0; i < 18; i++) sparks += `<span class="osp" style="left:${10 + (i * 47) % 80}%;top:${35 + (i * 31) % 50}%;animation-delay:-${((i * .41) % 3).toFixed(2)}s"></span>`;

  const css = `
  #outro{position:fixed;inset:0;z-index:60;overflow:hidden;display:none;background:#1D1B3D}
  #outro.on{display:block}
  #outro .ol{position:absolute;inset:0;opacity:0;will-change:opacity,transform;transition:opacity .9s ease}
  #outro .ol svg{position:absolute;inset:0;width:100%;height:100%}
  #outro .ol.show{opacity:1}
  #outro .o-forest{transform:scale(1.08);transition:opacity .9s ease,transform 3.4s ease-out}
  #outro .o-forest.show{transform:scale(1)}
  #outro .o-dark{background:rgba(16,30,44,.72);transition:opacity 1.3s ease}
  #outro .otext{position:absolute;left:24px;right:24px;top:24%;text-align:center;font-family:"Noto Serif TC",serif;font-weight:700;font-size:18px;line-height:1.9;color:#FFFDF2;letter-spacing:.06em;text-shadow:0 2px 12px rgba(0,0,0,.45);opacity:0;transform:translateY(8px);transition:opacity .6s ease,transform .6s ease}
  #outro .otext.show{opacity:1;transform:none}
  #outro .oswirl{position:absolute;left:50%;top:46%;width:0;height:0;opacity:0;transform:scale(1.4);will-change:transform,opacity}
  #outro .oswirl{transform:none}
  #outro .oswirl.show{opacity:1}
  #outro .oneb{position:absolute;left:0;top:0;opacity:0;will-change:transform,opacity}
  #outro .oswirl.show .oneb{animation:oneb 2.3s cubic-bezier(.35,0,.25,1) forwards}
  @keyframes oneb{0%{opacity:0;transform:rotate(-40deg) scale(1.6)}25%{opacity:1}100%{opacity:.9;transform:rotate(200deg) scale(.35)}}
  #outro .opw{position:absolute;left:0;top:0;width:0;height:0;transform:rotate(var(--a0));will-change:transform}
  #outro .opd{position:absolute;left:0;top:0;border-radius:50%;transform:translateX(var(--r));opacity:0;will-change:transform,opacity}
  #outro .oswirl.show .opw{animation-name:opw;animation-timing-function:cubic-bezier(.45,0,.55,1);animation-fill-mode:both}
  #outro .oswirl.show .opd{animation-name:opd;animation-timing-function:cubic-bezier(.5,0,.75,1);animation-fill-mode:both}
  @keyframes opw{from{transform:rotate(var(--a0))}to{transform:rotate(var(--a1))}}
  @keyframes opd{0%{transform:translateX(var(--r));opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translateX(0) scale(.4);opacity:0}}
  #outro .ocore{position:absolute;left:50%;top:46%;width:90px;height:90px;margin:-45px 0 0 -45px;border-radius:50%;background:radial-gradient(circle,#FFFFFF 0,#FFF6CF 22%,rgba(255,240,180,.55) 45%,rgba(255,240,180,0) 70%);opacity:0;transform:scale(.3);will-change:transform,opacity;transition:opacity .6s ease,transform .9s cubic-bezier(.3,1.4,.5,1)}
  #outro .ocore.show{opacity:1;transform:scale(1)}
  #outro .ocore.drop{transition:transform 1.4s cubic-bezier(.45,0,.3,1),opacity .6s;transform:translateY(calc(36vh)) scale(1.05)}
  #outro .ocore.fade{opacity:0;transition:opacity .8s ease}
  #outro .orb-shell{position:absolute;inset:14px;border-radius:50%;border:1.5px solid rgba(255,255,255,.7);box-shadow:inset 0 0 18px rgba(255,255,255,.6)}
  #outro .oring{position:absolute;left:50%;top:82%;width:120px;height:34px;margin:-17px 0 0 -60px;border-radius:50%;border:2px solid rgba(255,246,200,.85);opacity:0;will-change:transform,opacity}
  #outro .oring.go{animation:oring 1.6s ease-out forwards}
  @keyframes oring{0%{opacity:.95;transform:scale(.3)}100%{opacity:0;transform:scale(3)}}
  #outro .oegg{position:absolute;left:50%;top:84%;width:280px;height:236px;margin:-226px 0 0 -140px;opacity:0;transform:translateY(40px) scale(.2);transform-origin:50% 100%;will-change:transform,opacity;transition:opacity .7s ease,transform 1.2s cubic-bezier(.25,1.3,.5,1)}
  #outro .oegg.show{opacity:1;transform:none}
  #outro .oegg svg,#outro .oegg img{position:relative;width:100%;height:100%;object-fit:contain;overflow:visible}
  #outro .oegg::before{content:"";position:absolute;inset:-30px 10px 10px;border-radius:50%;background:radial-gradient(circle,rgba(255,250,215,.9),rgba(255,250,215,0) 65%);animation:oglow 1.6s ease-in-out infinite alternate}
  @keyframes oglow{from{opacity:.55}to{opacity:1}}
  #outro .osp{position:absolute;width:5px;height:5px;border-radius:50%;background:#FFF8C8;box-shadow:0 0 10px 3px rgba(255,245,170,.8);opacity:0;will-change:transform,opacity}
  #outro.sparkle .osp{animation:osp 2.6s ease-in-out infinite}
  @keyframes osp{0%,100%{opacity:0;transform:translateY(0)}50%{opacity:1;transform:translateY(-22px)}}
  #outro .oflash{position:absolute;inset:0;background:#FAF8F5;opacity:0;transition:opacity .55s ease}
  #outro .oflash.show{opacity:1}
  #outro .oskip{position:absolute;bottom:26px;left:0;right:0;text-align:center;font-size:12px;letter-spacing:.15em;color:rgba(255,255,255,.55)}
  #question-wrap.mist-out{animation:mistOut .8s ease forwards}
  @keyframes mistOut{to{opacity:0;transform:scale(1.06) translateY(-10px);filter:blur(6px)}}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const o = document.createElement('div');
  o.id = 'outro'; o.setAttribute('aria-hidden', 'true');
  o.innerHTML = `
    <div class="ol o-night">${night}</div>
    <div class="ol o-forest">${forest}</div>
    <div class="ol o-dark"></div>
    <div class="oswirl">${swirl}</div>
    <div class="ocore"><div class="orb-shell"></div></div>
    <div class="oring"></div><div class="oring" style="animation-delay:.35s"></div><div class="oring" style="animation-delay:.7s"></div>
    <div class="oegg"><img src="img/egg.webp" alt=""></div>
    ${sparks}
    <div class="otext"></div>
    <div class="oflash"></div>
    <div class="oskip">輕點畫面略過</div>`;
  document.body.appendChild(o);
  const $o = (s) => o.querySelector(s);
  const $$o = (s) => o.querySelectorAll(s);

  let timers = [], running = false, pendingId = null;
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const setText = (t) => {
    const el = $o('.otext');
    el.classList.remove('show');
    setTimeout(() => { el.innerHTML = t; if (t) el.classList.add('show'); }, t ? 250 : 0);
  };
  const reset = () => {
    o.className = '';
    $$o('.ol,.oswirl,.ocore,.oegg,.otext,.oflash').forEach((el) => el.className = el.className.split(' ')[0]);
    $$o('.oring').forEach((el) => el.className = 'oring');
    $o('.otext').innerHTML = '';
    const w = document.getElementById('question-wrap'); if (w) w.classList.remove('mist-out');
  };
  const end = () => {
    if (!running) return;
    running = false; timers.forEach(clearTimeout); timers = [];
    origShowEgg(pendingId);
    $o('.oflash').classList.add('show');
    o.style.transition = 'opacity .6s ease'; o.style.opacity = '0';
    setTimeout(() => { reset(); o.style.opacity = ''; o.style.transition = ''; }, 650);
  };
  o.addEventListener('click', end);

  window.showEgg = function (id) {
    if (reduce) return origShowEgg(id);
    pendingId = id; running = true;
    const w = document.getElementById('question-wrap'); if (w) w.classList.add('mist-out');
    at(0, () => { o.classList.add('on'); requestAnimationFrame(() => $o('.o-night').classList.add('show')); });
    // 02 星光匯聚
    at(500, () => { $o('.oswirl').classList.add('show'); setText('星月交輝，<br>幽谷的香氣與靈氣在此凝聚……'); });
    at(2100, () => $o('.ocore').classList.add('show'));
    // 03 降落大地
    at(2700, () => {
      $o('.o-forest').classList.add('show'); $o('.o-dark').classList.add('show');
      $o('.oswirl').classList.remove('show'); $o('.oswirl').style.opacity = '0';
      setText('凝聚的精華緩緩降落大地，<br>與泥土香草交融……');
      $o('.ocore').classList.add('drop');
    });
    at(2950, () => $o('.o-night').classList.remove('show'));
    at(4050, () => $$o('.oring').forEach((r) => r.classList.add('go')));
    // 04 微光幻化
    at(4500, () => {
      $o('.o-dark').classList.remove('show'); o.classList.add('sparkle');
      $o('.oegg').classList.add('show'); $o('.ocore').classList.add('fade');
      setText('吸收泰源幽谷的養分，<br>精油精靈蛋正悄然成形！');
    });
    // 05 蛋已誕生
    at(6500, () => { setText(''); end(); });
  };
  // 讓重玩時 swirl 能重新出現
  const sw = $o('.oswirl'); new MutationObserver(() => { if (!o.classList.contains('on')) sw.style.opacity = ''; }).observe(o, { attributes: true, attributeFilter: ['class'] });
})();

/* ===== 實驗：破殼過程自然化 ＋ 拿掉點擊次數提示 ===== */
(function () {
  const body = document.getElementById('egg-body');
  if (!body) return;
  // 依開蓋線（shell-top 的鋸齒邊）畫一條會慢慢長出來的細裂痕
  const LINE = 'M86 116 L96 117 L106 121 L115.3 122.8 L129.3 125 L141.1 115.3 L154 119.6 L161.6 107.7 L173.4 111 L183.1 100.2 L193.9 102.3 L206.8 111 L214 108.5';
  const SEED = 'M161.6 107.7 L154 119.6 L141.1 115.3';
  const BR = 'M129.3 125 L127 133 L131 139 M173.4 111 L176 119 M193.9 102.3 L190 95 M106 121 L103 128';
  const svg = `<svg class="egg-crack2" viewBox="0 0 300 252" preserveAspectRatio="none" aria-hidden="true">
    <defs><filter id="ck-glow" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>
    <g class="ck-light" filter="url(#ck-glow)"><path d="${LINE}" stroke="#FFF1BC" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <path class="ck-seed" d="${SEED}" pathLength="1" stroke="#8C775C" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="ck-line" d="${LINE}" pathLength="1" stroke="#8C775C" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="ck-br" d="${BR}" pathLength="1" stroke="#9A866B" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
  const top = body.querySelector('.shell-top');
  const wrap = document.createElement('div');
  wrap.innerHTML = svg;
  body.insertBefore(wrap.firstElementChild, top); // 在上蓋之下、下殼之上
  const svg2 = document.createElement('div');
  svg2.innerHTML = svg.replace('egg-crack2', 'egg-crack2 on-top');
  body.appendChild(svg2.firstElementChild); // 開蓋前疊在整顆蛋上
  // 點擊時噴出的小殼屑
  const dust = document.createElement('div');
  dust.className = 'egg-dust';
  for (let i = 0; i < 8; i++) dust.innerHTML += `<i style="--dx:${(Math.cos(i * 0.8 - 2.4) * (26 + i * 4)).toFixed(0)}px;--dy:${(-18 - (i % 3) * 10).toFixed(0)}px"></i>`;
  body.appendChild(dust);
  const g2 = document.createElement('img');
  g2.className = 'egg-ground2'; g2.src = 'img/ground.webp'; g2.alt = ''; g2.setAttribute('aria-hidden', 'true');
  body.insertBefore(g2, body.firstChild);

  const css = `
  #egg-dots{display:none!important}
  .egg-stage .egg-ground{display:none!important}
  .egg-ground2{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:0;opacity:0;pointer-events:none;transition:opacity .15s ease}
  .egg-stage[data-stage="5"] .egg-ground2{opacity:1}
  .shell-piece,.shell-keep{-webkit-mask-image:radial-gradient(ellipse 23.5% 35% at 50% 55.2%,#000 97%,transparent 100%)!important;mask-image:radial-gradient(ellipse 23.5% 35% at 50% 55.2%,#000 97%,transparent 100%)!important}
  .egg-stage .fx-s1,.egg-stage .fx-s2,.egg-stage .fx-s3{display:none!important}
  .egg-crack2{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}
  .egg-crack2.on-top{z-index:5}
  .egg-crack2 path.ck-seed,.egg-crack2 path.ck-line,.egg-crack2 path.ck-br{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .5s ease-out}
  .egg-crack2 .ck-light{opacity:0;transition:opacity .5s ease}
  .egg-stage[data-stage="1"] .egg-crack2 .ck-seed{stroke-dashoffset:0}
  .egg-stage[data-stage="2"] .egg-crack2 .ck-seed,.egg-stage[data-stage="2"] .egg-crack2 .ck-line{stroke-dashoffset:0;transition-duration:.7s}
  .egg-stage[data-stage="2"] .egg-crack2 .ck-br{stroke-dashoffset:0;transition-delay:.25s}
  .egg-stage[data-stage="2"] .egg-crack2 .ck-light{opacity:.55}
  .egg-stage[data-stage="3"] .egg-crack2 path,.egg-stage[data-stage="4"] .egg-crack2 path{stroke-dashoffset:0;transition:none}
  .egg-stage[data-stage="3"] .egg-crack2:not(.on-top) .ck-light,.egg-stage[data-stage="4"] .egg-crack2:not(.on-top) .ck-light{opacity:1}
  .egg-stage[data-stage="3"] .egg-crack2.on-top,.egg-stage[data-stage="4"] .egg-crack2.on-top,.egg-stage[data-stage="5"] .egg-crack2{opacity:0;transition:opacity .25s}
  /* 上蓋：先鬆動、再掀起、最後彈飛，用彈性曲線 */
  .egg-stage .shell-top{transition:transform .55s cubic-bezier(.34,1.56,.64,1),opacity .4s ease!important}
  .egg-stage[data-stage="3"] .shell-top{transform:translate(-2px,-9px) rotate(-6deg)!important}
  .egg-stage[data-stage="4"] .shell-top{transform:translate(-8px,-26px) rotate(-15deg)!important}
  .egg-stage[data-stage="5"] .shell-top{animation:lidFly .9s cubic-bezier(.25,.6,.35,1) forwards!important;transition:none!important}
  @keyframes lidFly{0%{transform:translate(-8px,-26px) rotate(-15deg);opacity:1}35%{transform:translate(-40px,-110px) rotate(-55deg);opacity:1}100%{transform:translate(-95px,40px) rotate(-150deg);opacity:0}}
  /* 開口透出的光：小而柔 */
  .egg-stage[data-stage="3"] .fx-rim,.egg-stage[data-stage="4"] .fx-rim{opacity:.45!important;transform:scale(.75);transform-origin:50% 36%;transform-box:fill-box}
  .egg-stage[data-stage="3"] .egg-glow,.egg-stage[data-stage="4"] .egg-glow{opacity:.4!important}
  /* 每次點擊的殼屑 */
  .egg-dust{position:absolute;left:50%;top:44%;width:0;height:0;z-index:6;pointer-events:none}
  .egg-dust i{position:absolute;width:5px;height:4px;background:#F6F0E2;border:1px solid #CDBE9F;border-radius:2px;opacity:0}
  .egg-dust.go i{animation:eggDust .7s cubic-bezier(.2,.7,.4,1) forwards}
  @keyframes eggDust{0%{opacity:1;transform:translate(0,0) rotate(0)}60%{opacity:1;transform:translate(var(--dx),var(--dy)) rotate(160deg)}100%{opacity:0;transform:translate(calc(var(--dx)*1.2),calc(var(--dy) + 40px)) rotate(260deg)}}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const btn = document.getElementById('egg-btn');
  if (btn) btn.addEventListener('click', () => {
    const stage = +document.getElementById('egg-stage').dataset.stage;
    if (stage < 2 || stage > 4) return;
    dust.classList.remove('go'); void dust.offsetWidth; dust.classList.add('go');
  });
})();
