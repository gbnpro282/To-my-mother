(() => {
  'use strict';

  const WIDTH = 1080;
  const HEIGHT = 1920;
  const COLORS = {
    ink: '#55413d',
    muted: '#866f67',
    rose: '#bd7884',
    roseDark: '#925563',
    gold: '#c7a36e',
    cream: '#fffaf5'
  };

  function drawFlower(ctx, x, y, scale, rotation = 0, petalColor = '#d994a1') {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(scale, scale);
    ctx.fillStyle = petalColor;
    ctx.globalAlpha = 0.76;
    for (let i = 0; i < 8; i += 1) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / 8);
      ctx.beginPath();
      ctx.ellipse(0, -45, 22, 43, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(0, 0, 17, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.gold;
    ctx.fill();
    ctx.fillStyle = '#fff4de';
    [[-6, -4], [6, 5], [1, -8], [-8, 7]].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(dx, dy, 2.4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawLeaf(ctx, x, y, rotation, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#89927a';
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(58, -53, 100, -12);
    ctx.quadraticCurveTo(57, 36, 0, 0);
    ctx.fill();
    ctx.strokeStyle = '#64765f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(4, 0);
    ctx.quadraticCurveTo(48, -6, 91, -12);
    ctx.stroke();
    ctx.restore();
  }

  function drawCenteredText(ctx, text, y, font, color, maxWidth = 850) {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const words = text.split(/\s+/);
    const lines = [];
    let line = '';
    words.forEach((word) => {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);
    const lineHeight = parseInt(font.match(/(\d+)px/)?.[1] || '34', 10) * 1.48;
    lines.forEach((item, index) => ctx.fillText(item, WIDTH / 2, y + index * lineHeight));
    return y + lines.length * lineHeight;
  }

  function drawSmallCaps(ctx, text, y, size = 20, color = COLORS.muted, spacing = 5) {
    ctx.save();
    ctx.font = `700 ${size}px Arial, sans-serif`;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const chars = [...text];
    const total = chars.reduce((sum, char) => sum + ctx.measureText(char).width, 0) + spacing * (chars.length - 1);
    let x = (WIDTH - total) / 2;
    chars.forEach((char) => {
      ctx.fillText(char, x + ctx.measureText(char).width / 2, y);
      x += ctx.measureText(char).width + spacing;
    });
    ctx.restore();
  }

  function drawBodyParagraph(ctx, text, y, options = {}) {
    const {
      font = '32px Georgia, serif',
      color = COLORS.muted,
      x = 130,
      maxWidth = 820,
      lineHeight = 48
    } = options;
    ctx.save();
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const words = text.split(/\s+/);
    const lines = [];
    let line = '';
    words.forEach((word) => {
      const candidate = line ? `${line} ${word}` : word;
      if (ctx.measureText(candidate).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    });
    if (line) lines.push(line);
    lines.forEach((item, index) => ctx.fillText(item, x, y + index * lineHeight));
    ctx.restore();
    return y + lines.length * lineHeight;
  }

  function drawDivider(ctx, y) {
    ctx.save();
    ctx.strokeStyle = 'rgba(185, 143, 105, .78)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(305, y);
    ctx.lineTo(475, y);
    ctx.moveTo(605, y);
    ctx.lineTo(775, y);
    ctx.stroke();
    ctx.fillStyle = COLORS.gold;
    ctx.font = '34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✧', WIDTH / 2, y + 11);
    ctx.restore();
  }

  function buildCard() {
    const canvas = document.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas tidak didukung browser ini.');

    const background = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    background.addColorStop(0, '#fffaf5');
    background.addColorStop(0.52, '#f7eee7');
    background.addColorStop(1, '#f1dfd8');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Soft, translucent color washes.
    const washA = ctx.createRadialGradient(150, 250, 20, 150, 250, 470);
    washA.addColorStop(0, 'rgba(222, 165, 169, .22)');
    washA.addColorStop(1, 'rgba(222, 165, 169, 0)');
    ctx.fillStyle = washA;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    const washB = ctx.createRadialGradient(950, 1650, 10, 950, 1650, 520);
    washB.addColorStop(0, 'rgba(205, 166, 122, .18)');
    washB.addColorStop(1, 'rgba(205, 166, 122, 0)');
    ctx.fillStyle = washB;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Double frame and restrained corner ornaments.
    ctx.strokeStyle = 'rgba(185, 143, 105, .88)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, WIDTH - 96, HEIGHT - 96);
    ctx.strokeStyle = 'rgba(185, 143, 105, .38)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(66, 66, WIDTH - 132, HEIGHT - 132);

    drawFlower(ctx, 132, 142, 1.04, -.22, '#d994a1');
    drawLeaf(ctx, 118, 235, 2.55, .75);
    drawLeaf(ctx, 162, 250, .45, .62);
    drawFlower(ctx, 946, 1776, .92, .18, '#d994a1');
    drawLeaf(ctx, 920, 1685, -.55, .72);
    drawLeaf(ctx, 958, 1660, 2.45, .62);

    // Tiny scattered stars.
    ctx.fillStyle = 'rgba(190, 151, 111, .8)';
    [[285, 345, 5], [800, 310, 4], [890, 700, 4], [170, 1080, 4], [840, 1370, 5], [245, 1550, 3]].forEach(([x, y, r]) => {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    });

    // The typography is intentionally larger and the paragraphs are left-aligned
    // so the card remains readable on a phone as well as at full 1080px resolution.
    drawSmallCaps(ctx, '22 DESEMBER  ·  HARI IBU', 265, 22, '#947c70', 5.5);
    drawSmallCaps(ctx, 'SELAMAT', 405, 29, COLORS.roseDark, 10);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = COLORS.rose;
    ctx.font = 'italic 112px Georgia, serif';
    ctx.fillText('Hari Ibu', WIDTH / 2, 525);
    ctx.restore();

    drawDivider(ctx, 635);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#806b63';
    ctx.font = 'italic 42px Georgia, serif';
    ctx.fillText('Untuk Mom,', WIDTH / 2, 735);
    ctx.fillStyle = COLORS.roseDark;
    ctx.font = '48px Georgia, serif';
    ctx.fillText('Christina Ifon', WIDTH / 2, 800);
    ctx.restore();

    let y = drawBodyParagraph(ctx,
      'Terima kasih untuk kasih sayang, perhatian, kesabaran, dan doa yang selalu Mom berikan. Mungkin aku tidak selalu pandai mengungkapkan rasa terima kasih, atau menunjukkan betapa berartinya semua itu bagiku.',
      925, { font: '33px Georgia, serif', maxWidth: 820, x: 130, lineHeight: 49, color: '#705c56' });
    y += 28;
    y = drawBodyParagraph(ctx,
      'Aku tahu tidak semua hal harus diucapkan dengan kata-kata. Tapi hari ini, aku ingin Mom tahu bahwa aku bersyukur punya Mom. Semoga Mom selalu diberi kesehatan, kebahagiaan, ketenangan, dan banyak alasan untuk tersenyum.',
      y, { font: '33px Georgia, serif', maxWidth: 820, x: 130, lineHeight: 49, color: '#705c56' });

    const closingY = Math.min(y + 76, 1535);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = COLORS.roseDark;
    ctx.font = 'italic 43px Georgia, serif';
    ctx.fillText('Aku sayang Mom.  ♡', WIDTH / 2, closingY);
    ctx.fillStyle = '#8b786f';
    ctx.font = 'italic 27px Georgia, serif';
    ctx.fillText('Dengan cinta,', WIDTH / 2, closingY + 93);
    ctx.fillStyle = COLORS.ink;
    ctx.font = '34px Georgia, serif';
    ctx.fillText('Guido Bryan Nugroho', WIDTH / 2, closingY + 145);
    ctx.restore();

    drawSmallCaps(ctx, 'MADE WITH LOVE  ·  MOMENT', 1820, 16, '#9a8277', 4);
    return canvas;
  }

  async function createMothersDayCard() {
    const canvas = buildCard();
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob((result) => result ? resolve(result) : reject(new Error('Browser gagal membuat PNG.')), 'image/png');
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Selamat-Hari-Ibu-Mom-Christina-Ifon-1080x1920.png';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  window.createMothersDayCard = createMothersDayCard;
})();
