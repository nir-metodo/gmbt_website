// Generates the Open Graph / Twitter card images (1200x630) from the brand logo + SVG text. Run by hand when the copy changes:
//   node scripts/generate-og-images.js
//
//   public/og-image.jpg                  neutral brand card. layout.js, enPages.js and many page metadata already point at
//                                         /og-image.jpg but the file never existed (404 on the live site) - so every social /
//                                         AI-chat link preview of those pages had no image. Logo + name only: no language.
//   public/og/gambot-en-platform.jpg      card for the English marketing site (/en/**).
//
// Needs `sharp` (already installed with Next.js). Text uses "Segoe UI" and falls back to Arial.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const PUBLIC = path.join(__dirname, '..', 'public');
const LOGO = path.join(PUBLIC, 'gambot_logo_transparent.png');
const FONT = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const W = 1200;
const H = 630;

async function whiteLogo(size) {
  const trimmed = await sharp(LOGO).trim().toBuffer();
  const meta = await sharp(trimmed).metadata();
  const alpha = await sharp(trimmed).ensureAlpha().extractChannel(3).toBuffer();
  const white = await sharp({ create: { width: meta.width, height: meta.height, channels: 3, background: '#ffffff' } })
    .joinChannel(alpha)
    .png()
    .toBuffer();
  return sharp(white).resize({ height: size }).png().toBuffer();
}

const background = `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0f2a25"/>
      <stop offset="1" stop-color="#1e5a4b"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>`;

async function writeCard(file, svgBody, logoSpec) {
  const logo = await whiteLogo(logoSpec.size);
  const logoMeta = await sharp(logo).metadata();
  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${background}${svgBody}</svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: logo, left: logoSpec.left, top: logoSpec.top }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(file);
  console.log('wrote', path.relative(path.join(__dirname, '..'), file), `(logo ${logoMeta.width}x${logoMeta.height})`);
}

async function main() {
  fs.mkdirSync(path.join(PUBLIC, 'og'), { recursive: true });

  // Neutral default card.
  await writeCard(
    path.join(PUBLIC, 'og-image.jpg'),
    `
    <text x="${W / 2}" y="395" text-anchor="middle" font-family="${FONT}" font-size="104" font-weight="700" fill="#ffffff">Gambot</text>
    <text x="${W / 2}" y="470" text-anchor="middle" font-family="${FONT}" font-size="40" fill="#b7ccc5">WhatsApp Business API platform</text>
    <text x="${W / 2}" y="580" text-anchor="middle" font-family="${FONT}" font-size="30" fill="#7fa89c">gambot.co.il</text>`,
    { size: 170, left: Math.round(W / 2 - 80), top: 110 },
  );

  // English marketing site card.
  await writeCard(
    path.join(PUBLIC, 'og', 'gambot-en-platform.jpg'),
    `
    <text x="168" y="112" font-family="${FONT}" font-size="44" font-weight="700" fill="#ffffff">Gambot</text>
    <rect x="80" y="170" rx="24" ry="24" width="338" height="48" fill="#25D366"/>
    <text x="249" y="203" text-anchor="middle" font-family="${FONT}" font-size="25" font-weight="700" fill="#0f2a25">Official Meta Partner</text>
    <text x="80" y="318" font-family="${FONT}" font-size="66" font-weight="700" fill="#ffffff">The WhatsApp Business</text>
    <text x="80" y="396" font-family="${FONT}" font-size="66" font-weight="700" fill="#ffffff">platform for your team,</text>
    <text x="80" y="474" font-family="${FONT}" font-size="66" font-weight="700" fill="#25D366">and your AI agents</text>
    <text x="80" y="548" font-family="${FONT}" font-size="28" fill="#b7ccc5">Shared inbox · Broadcasts · No-code bots · AI agents · MCP &amp; API</text>
    <text x="1120" y="595" text-anchor="end" font-family="${FONT}" font-size="30" fill="#7fa89c">gambot.co.il</text>`,
    { size: 64, left: 80, top: 62 },
  );
}

main().catch((err) => { console.error(err); process.exit(1); });
