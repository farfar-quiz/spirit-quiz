/* 分享圖卡：固定輸出 1080 × 1350（Threads／IG 直式 4:5 規格） */
const CARD_W = 1080, CARD_H = 1350;
const CARD_SERIF = '"Noto Serif TC", "Source Han Serif TC", "Songti TC", serif';
const CARD_SANS = '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
function cardLoadImg(src) {
  return new Promise((resolve, reject) => {
    if (!src) { reject(new Error('no src')); return; }
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = src;
  });
}
function cardRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function cardWrap(ctx, text, maxW, maxLines) {
  const lines = [];
  let cur = '';
  for (const ch of String(text || '')) {
    if (cur && ctx.measureText(cur + ch).width > maxW) { lines.push(cur); cur = ch; }
    else cur += ch;
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    let last = kept[maxLines - 1];
    while (last && ctx.measureText(last + '…').width > maxW) last = last.slice(0, -1);
    kept[maxLines - 1] = last + '…';
    return kept;
  }
  return lines;
}
function cardFit(ctx, text, maxW) {
  let s = String(text || '');
  if (ctx.measureText(s).width <= maxW) return s;
  while (s && ctx.measureText(s + '…').width > maxW) s = s.slice(0, -1);
  return s + '…';
}
async function drawShareCard(data) {
  // data: { no, tag, name, quote, product, match, image, theme:{acc,deep,soft,label}, logo }
  if (document.fonts && document.fonts.load) {
    try {
      await Promise.all([
        '700 76px "Noto Serif TC"', '400 32px "Noto Serif TC"', '700 30px "Noto Sans TC"'
      ].map((f) => document.fonts.load(f)));
    } catch (e) { /* 字型載入失敗時用系統字型 */ }
  }
  const [logo, mascot] = await Promise.all([
    cardLoadImg(data.logo).catch(() => null),
    cardLoadImg(data.image).catch(() => null)
  ]);
  const t = data.theme;
  const cv = document.createElement('canvas');
  cv.width = CARD_W; cv.height = CARD_H;
  const ctx = cv.getContext('2d');
  ctx.imageSmoothingQuality = 'high';

  // 背景與卡片
  ctx.fillStyle = '#F0ECE0'; ctx.fillRect(0, 0, CARD_W, CARD_H);
  cardRoundRect(ctx, 40, 40, 1000, 1270, 40);
  ctx.fillStyle = '#FFFDF6'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = t.acc; ctx.stroke();
  ctx.save();
  ctx.setLineDash([14, 10]); ctx.lineWidth = 2.5; ctx.globalAlpha = 0.7;
  cardRoundRect(ctx, 64, 64, 952, 1222, 26); ctx.stroke();
  ctx.restore();

  // 抬頭：Logo（維持原比例）與小卡編號
  if (logo) {
    const lh = 124, lw = logo.naturalWidth * (lh / logo.naturalHeight);
    ctx.drawImage(logo, 100, 92, lw, lh);
  }
  ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = t.deep; ctx.font = `700 30px ${CARD_SANS}`;
  ctx.fillText('精油精靈小卡', 980, 150);
  ctx.fillStyle = '#898783'; ctx.font = `400 28px ${CARD_SERIF}`;
  ctx.fillText(data.no || '', 980, 192);
  ctx.strokeStyle = '#D7D2C4'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(100, 240); ctx.lineTo(980, 240); ctx.stroke();

  // 精靈大圖
  ctx.fillStyle = 'rgba(65, 51, 50, 0.09)';
  ctx.beginPath(); ctx.ellipse(540, 748, 210, 24, 0, 0, Math.PI * 2); ctx.fill();
  if (mascot) {
    const bw = 600, bh = 490;
    const s = Math.min(bw / mascot.naturalWidth, bh / mascot.naturalHeight);
    const w = mascot.naturalWidth * s, h = mascot.naturalHeight * s;
    ctx.drawImage(mascot, 540 - w / 2, 262 + (bh - h) / 2, w, h);
  }

  // 標籤
  ctx.textAlign = 'center';
  ctx.font = `700 30px ${CARD_SANS}`;
  const tag = cardFit(ctx, data.tag, 700);
  const tw = ctx.measureText(tag).width + 56;
  cardRoundRect(ctx, 540 - tw / 2, 776, tw, 58, 29);
  ctx.fillStyle = t.soft; ctx.fill();
  ctx.fillStyle = t.deep; ctx.fillText(tag, 540, 815);

  // 名字
  ctx.fillStyle = '#898783'; ctx.font = `400 28px ${CARD_SERIF}`;
  ctx.fillText('你內心住著的是', 540, 886);
  ctx.fillStyle = '#413332'; ctx.font = `700 76px ${CARD_SERIF}`;
  ctx.fillText(cardFit(ctx, data.name, 860), 540, 970);

  // 短句
  ctx.font = `400 32px ${CARD_SERIF}`; ctx.fillStyle = '#413332';
  const lines = cardWrap(ctx, data.quote ? `「${data.quote}」` : '', 820, 2);
  lines.forEach((ln, i) => ctx.fillText(ln, 540, 1034 + i * 48));

  // 推薦精油與合拍精靈
  cardRoundRect(ctx, 100, 1104, 880, 120, 22);
  ctx.fillStyle = t.soft; ctx.fill();
  ctx.textAlign = 'left'; ctx.fillStyle = t.deep; ctx.font = `700 24px ${CARD_SANS}`;
  ctx.fillText('推薦給你的精油', 132, 1148);
  ctx.fillStyle = '#413332'; ctx.font = `700 34px ${CARD_SERIF}`;
  ctx.fillText(cardFit(ctx, data.product, 540), 132, 1198);
  ctx.textAlign = 'right'; ctx.fillStyle = t.deep; ctx.font = `700 24px ${CARD_SANS}`;
  ctx.fillText('合拍精靈', 948, 1148);
  ctx.fillStyle = '#413332'; ctx.font = `700 32px ${CARD_SERIF}`;
  ctx.fillText(cardFit(ctx, data.match, 260), 948, 1198);

  // 頁尾
  ctx.textAlign = 'center'; ctx.fillStyle = '#898783'; ctx.font = `400 22px ${CARD_SERIF}`;
  ctx.fillText('土地長出的香氣｜測測你的精油精靈 → 小村遠遠', 540, 1258);
  return cv;
}
