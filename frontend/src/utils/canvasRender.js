import { BRAND_NAME, BRAND_TAGLINE } from '@/lib/constants';

export const CARD_TEMPLATES = [
  {
    id: 'deepay-tricolor',
    name: 'Deepay Classic',
    bgStart: '#ff6f00',
    bgMid: '#0b1e5b',
    bgEnd: '#138808',
    textColor: '#ffffff',
    subTextColor: 'rgba(255,255,255,0.92)',
    accentColor: '#fde68a',
    borderColor: 'rgba(255,255,255,0.34)',
    chipBg: 'rgba(255,255,255,0.18)',
  },
  {
    id: 'royal-navy',
    name: 'Royal Navy',
    bgStart: '#07112e',
    bgMid: '#0b1e5b',
    bgEnd: '#1d4ed8',
    textColor: '#ffffff',
    subTextColor: 'rgba(226,232,240,0.9)',
    accentColor: '#ff9933',
    borderColor: 'rgba(255,153,51,0.42)',
    chipBg: 'rgba(19,136,8,0.22)',
  },
  {
    id: 'pearl',
    name: 'Crisp White',
    bgStart: '#fff7ed',
    bgMid: '#ffffff',
    bgEnd: '#f0fdf4',
    textColor: '#0b1e5b',
    subTextColor: '#334155',
    accentColor: '#ff6f00',
    borderColor: 'rgba(255,111,0,0.28)',
    chipBg: 'rgba(19,136,8,0.12)',
  },
  {
    id: 'celebration',
    name: 'Saffron & Green',
    bgStart: '#ea580c',
    bgMid: '#f59e0b',
    bgEnd: '#138808',
    textColor: '#ffffff',
    subTextColor: 'rgba(255,255,255,0.94)',
    accentColor: '#fef3c7',
    borderColor: 'rgba(255,255,255,0.32)',
    chipBg: 'rgba(255,255,255,0.2)',
  },
];

function wrapText(ctx, text, maxWidth) {
  const paragraphs = String(text || '').split('\n');
  const lines = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let currentLine = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const candidate = `${currentLine} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
      } else {
        lines.push(currentLine);
        currentLine = words[i];
      }
    }
    lines.push(currentLine);
  }
  return lines;
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawDecorativeDots(ctx, w, h, color) {
  const seeds = [
    [0.08, 0.14, 18],
    [0.16, 0.08, 10],
    [0.9, 0.12, 22],
    [0.84, 0.2, 9],
    [0.12, 0.84, 14],
    [0.88, 0.86, 18],
    [0.78, 0.9, 8],
    [0.22, 0.92, 9],
    [0.92, 0.5, 11],
    [0.06, 0.54, 12],
  ];
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.18;
  for (const [rx, ry, r] of seeds) {
    ctx.beginPath();
    ctx.arc(w * rx, h * ry, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function renderBirthdayCard(canvas, { templateId = 'deepay-tricolor', friendName = 'Friend', message = '' }) {
  if (!canvas) return;
  const tpl = CARD_TEMPLATES.find((t) => t.id === templateId) || CARD_TEMPLATES[0];
  const W = 1200;
  const H = 800;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Gradient background
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, tpl.bgStart);
  grad.addColorStop(0.55, tpl.bgMid);
  grad.addColorStop(1, tpl.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  drawDecorativeDots(ctx, W, H, tpl.accentColor);

  // Soft corner glow
  const glow = ctx.createRadialGradient(W * 0.85, H * 0.15, 20, W * 0.85, H * 0.15, 420);
  glow.addColorStop(0, 'rgba(255,255,255,0.2)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Inner card border frame
  drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 36);
  ctx.strokeStyle = tpl.borderColor;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Top pill
  ctx.save();
  drawRoundedRect(ctx, W / 2 - 145, 96, 290, 48, 24);
  ctx.fillStyle = tpl.chipBg;
  ctx.fill();
  ctx.fillStyle = tpl.accentColor;
  ctx.font = '600 22px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('HAPPY BIRTHDAY', W / 2, 120);
  ctx.restore();

  // Friend Name
  ctx.fillStyle = tpl.textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.font = '800 72px Inter, system-ui, sans-serif';
  const firstWord = (friendName || 'Friend').trim().split(/\s+/)[0] || 'Friend';
  const displayName = (firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase()).slice(0, 24);
  ctx.fillText(displayName, W / 2, 195);

  // Accent divider
  ctx.fillStyle = tpl.accentColor;
  drawRoundedRect(ctx, W / 2 - 60, 292, 120, 6, 3);
  ctx.fill();

  // Message
  ctx.fillStyle = tpl.subTextColor;
  ctx.font = '400 30px Inter, system-ui, sans-serif';
  const msgText =
    (message || '').trim() || 'Wishing you a joyful day and an unforgettable year ahead!';
  const lines = wrapText(ctx, msgText, W - 240).slice(0, 7);
  const lineHeight = 46;
  const startY = Math.max(335, 455 - (lines.length * lineHeight) / 2);
  lines.forEach((line, idx) => {
    ctx.fillText(line, W / 2, startY + idx * lineHeight);
  });

  // Footer Brand
  ctx.fillStyle = tpl.accentColor;
  ctx.globalAlpha = 0.85;
  ctx.font = '600 20px Inter, system-ui, sans-serif';
  ctx.fillText(BRAND_NAME, W / 2, H - 118);
  ctx.globalAlpha = 0.7;
  ctx.font = '400 17px Inter, system-ui, sans-serif';
  ctx.fillText(BRAND_TAGLINE, W / 2, H - 88);
  ctx.globalAlpha = 1;
}

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function renderStoryCanvas(
  canvas,
  { templateId = 'deepay-tricolor', friendName = 'Friend', message = '', photo = '' }
) {
  if (!canvas) return;
  const tpl = CARD_TEMPLATES.find((t) => t.id === templateId) || CARD_TEMPLATES[0];
  const W = 1080;
  const H = 1920;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, tpl.bgStart);
  grad.addColorStop(0.5, tpl.bgMid);
  grad.addColorStop(1, tpl.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  drawDecorativeDots(ctx, W, H, tpl.accentColor);

  // Soft ambient circles
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.arc(W * 0.15, H * 0.18, 220, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(W * 0.88, H * 0.78, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Glass border frame
  drawRoundedRect(ctx, 56, 72, W - 112, H - 144, 52);
  ctx.strokeStyle = tpl.borderColor;
  ctx.lineWidth = 4;
  ctx.stroke();

  // Top Header Badge
  drawRoundedRect(ctx, W / 2 - 210, 170, 420, 74, 37);
  ctx.fillStyle = tpl.chipBg;
  ctx.fill();
  ctx.fillStyle = tpl.accentColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 30px Inter, system-ui, sans-serif';
  ctx.fillText('IT’S A CELEBRATION', W / 2, 207);

  // Happy Birthday Headline
  ctx.fillStyle = tpl.textColor;
  ctx.textBaseline = 'top';
  ctx.font = '800 84px Inter, system-ui, sans-serif';
  ctx.fillText('Happy Birthday', W / 2, 295);

  // Circular Photo Frame
  const cx = W / 2;
  const cy = 690;
  const radius = 230;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius + 16, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  ctx.fill();
  ctx.restore();

  const img = await loadImage(photo);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  if (img) {
    // Cover fit inside circle
    const scale = Math.max((radius * 2) / img.width, (radius * 2) / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    ctx.drawImage(img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
  } else {
    ctx.fillStyle = tpl.chipBg;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    const initials = (friendName || '?')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('');
    ctx.fillStyle = tpl.textColor;
    ctx.font = '800 130px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials || '?', cx, cy);
  }
  ctx.restore();

  // Friend Name
  ctx.fillStyle = tpl.accentColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.font = '800 78px Inter, system-ui, sans-serif';
  const firstStoryWord = (friendName || 'Friend').trim().split(/\s+/)[0] || 'Friend';
  const formattedStoryName = (
    firstStoryWord.charAt(0).toUpperCase() + firstStoryWord.slice(1).toLowerCase()
  ).slice(0, 20);
  ctx.fillText(formattedStoryName, W / 2, 975);

  // Divider line
  ctx.fillStyle = tpl.accentColor;
  drawRoundedRect(ctx, W / 2 - 80, 1085, 160, 8, 4);
  ctx.fill();

  // Message
  ctx.fillStyle = tpl.subTextColor;
  ctx.font = '400 42px Inter, system-ui, sans-serif';
  const msgText =
    (message || '').trim() ||
    'May your year be filled with endless joy, laughter, and unforgettable moments!';
  const lines = wrapText(ctx, msgText, W - 210).slice(0, 8);
  const lineH = 62;
  lines.forEach((line, idx) => {
    ctx.fillText(line, W / 2, 1145 + idx * lineH);
  });

  // Footer
  ctx.fillStyle = tpl.textColor;
  ctx.globalAlpha = 0.92;
  ctx.font = '700 32px Inter, system-ui, sans-serif';
  ctx.fillText(BRAND_NAME, W / 2, H - 205);
  ctx.globalAlpha = 0.72;
  ctx.font = '400 24px Inter, system-ui, sans-serif';
  ctx.fillText(BRAND_TAGLINE, W / 2, H - 155);
  ctx.globalAlpha = 1;
}
