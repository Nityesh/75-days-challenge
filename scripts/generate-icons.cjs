const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const icons = [
  { name: 'icon-512', size: 512 },
  { name: 'icon-192', size: 192 },
  { name: 'icon-180', size: 180 }
];

async function generateIcons() {
  for (const icon of icons) {
    const svgPath = path.join(__dirname, '..', 'public', `${icon.name}.svg`);
    const pngPath = path.join(__dirname, '..', 'public', `${icon.name}.png`);

    try {
      await sharp(svgPath)
        .resize(icon.size, icon.size, { fit: 'contain' })
        .png()
        .toFile(pngPath);
      console.log(`✓ Generated ${icon.name}.png`);
    } catch (error) {
      console.error(`✗ Failed to generate ${icon.name}.png:`, error.message);
    }
  }

  console.log('✅ All icons generated!');
}

generateIcons();
