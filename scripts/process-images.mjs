import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const SRC_PRODUCT_DIR = path.join(ROOT, 'ProductPNG');
const OUT_PRODUCT_DIR = path.join(ROOT, 'public', 'products');
const OUT_IMAGE_DIR = path.join(ROOT, 'public', 'images');
const ARTIFACT_DIR = 'C:\\Users\\gasay\\.gemini\\antigravity\\brain\\a9175e97-d804-48d1-ad4a-fc808d63b3ea';

await fs.mkdir(OUT_PRODUCT_DIR, { recursive: true });
await fs.mkdir(OUT_IMAGE_DIR, { recursive: true });

/**
 * Removes pure-white studio background using border flood-fill + optional
 * strict pure-white hole removal (for open wire frames / steel cages),
 * with soft anti-aliased edge feathering so studio shots sit seamlessly on
 * both warm alabaster (#F2EFE9) and dark evening (#151413) surfaces.
 */
async function cutoutWhiteStudio(inputPath, outputPath, options = {}) {
  const {
    maxDim = 1000,
    borderThreshold = 244,
    removeInteriorPureWhite = false,
    interiorThreshold = 252,
    padRatio = 0.08,
  } = options;

  const { data, info } = await sharp(inputPath)
    .resize({ width: maxDim, height: maxDim, fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const total = width * height;
  const isBg = new Uint8Array(total);
  const visited = new Uint8Array(total);

  const isNearWhite = (idx, thresh) => {
    const o = idx * channels;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const minC = Math.min(r, g, b);
    const maxC = Math.max(r, g, b);
    return minC >= thresh && (maxC - minC) <= 14;
  };

  // BFS flood-fill from all 4 borders
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const enqueueIfWhite = (x, y) => {
    const idx = y * width + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isNearWhite(idx, borderThreshold)) {
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < width; x++) {
    enqueueIfWhite(x, 0);
    enqueueIfWhite(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    enqueueIfWhite(0, y);
    enqueueIfWhite(width - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;

    if (x > 0) {
      const n = idx - 1;
      if (!visited[n]) {
        visited[n] = 1;
        if (isNearWhite(n, borderThreshold)) {
          isBg[n] = 1;
          queue[tail++] = n;
        }
      }
    }
    if (x < width - 1) {
      const n = idx + 1;
      if (!visited[n]) {
        visited[n] = 1;
        if (isNearWhite(n, borderThreshold)) {
          isBg[n] = 1;
          queue[tail++] = n;
        }
      }
    }
    if (y > 0) {
      const n = idx - width;
      if (!visited[n]) {
        visited[n] = 1;
        if (isNearWhite(n, borderThreshold)) {
          isBg[n] = 1;
          queue[tail++] = n;
        }
      }
    }
    if (y < height - 1) {
      const n = idx + width;
      if (!visited[n]) {
        visited[n] = 1;
        if (isNearWhite(n, borderThreshold)) {
          isBg[n] = 1;
          queue[tail++] = n;
        }
      }
    }
  }

  // Optional strict pure-white removal inside open wire/steel frames
  if (removeInteriorPureWhite) {
    for (let i = 0; i < total; i++) {
      if (!isBg[i] && isNearWhite(i, interiorThreshold)) {
        isBg[i] = 1;
      }
    }
  }

  // Apply transparency and soft edge anti-aliasing + fringe decontamination
  const out = Buffer.from(data);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const o = idx * channels;
      if (isBg[idx]) {
        out[o + 3] = 0;
        continue;
      }

      // Check 4-neighbors to soften white halo pixels right on the boundary
      let bgNeighbors = 0;
      if (x > 0 && isBg[idx - 1]) bgNeighbors++;
      if (x < width - 1 && isBg[idx + 1]) bgNeighbors++;
      if (y > 0 && isBg[idx - width]) bgNeighbors++;
      if (y < height - 1 && isBg[idx + width]) bgNeighbors++;

      if (bgNeighbors > 0) {
        const r = out[o];
        const g = out[o + 1];
        const b = out[o + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        if (lum > 215) {
          const alphaScale = Math.max(0, Math.min(1, (250 - lum) / 40));
          out[o + 3] = Math.round(255 * alphaScale);
        } else if (lum > 180) {
          out[o + 3] = Math.round(255 * 0.86);
        }
      }
    }
  }

  // Trim excess transparent bounds and place cleanly into a balanced 4:5 studio frame
  const trimmedBuf = await sharp(out, { raw: { width, height, channels } })
    .trim({ threshold: 10 })
    .png()
    .toBuffer();

  const meta = await sharp(trimmedBuf).metadata();
  const targetW = 960;
  const targetH = 1200; // 4:5 aspect ratio
  const innerW = Math.round(targetW * (1 - padRatio * 2));
  const innerH = Math.round(targetH * (1 - padRatio * 2));

  const fitted = await sharp(trimmedBuf)
    .resize({ width: innerW, height: innerH, fit: 'inside' })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: targetW,
      height: targetH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: fitted, gravity: 'center' }])
    .png({ compressionLevel: 9, palette: false })
    .toFile(outputPath);

  console.log(`Cutout OK: ${path.basename(outputPath)} (trimmed ${meta.width}x${meta.height})`);
}

async function optimizePhoto(inputPath, outputPath, width = 1200, quality = 88) {
  await sharp(inputPath)
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality, mozjpeg: true })
    .toFile(outputPath);
  console.log(`Photo OK:  ${path.basename(outputPath)}`);
}

// 1. Studio cutouts from ProductPNG
const studioSpecs = [
  ['390068_01-1200x1200.jpg', '390068-studio.png', { borderThreshold: 244, removeInteriorPureWhite: false, padRatio: 0.08 }],
  ['390537_01-1200x1200.jpg', '390537-studio.png', { borderThreshold: 244, removeInteriorPureWhite: false, padRatio: 0.07 }],
  ['390537_02-1200x1200.jpg', '390537-detail.png', { borderThreshold: 244, removeInteriorPureWhite: false, padRatio: 0.09 }],
  ['39908_01.jpg', '39908-studio.png', { borderThreshold: 249, removeInteriorPureWhite: false, padRatio: 0.08 }],
  ['43695_01-1200x1200.jpg', '43695-studio.png', { borderThreshold: 244, removeInteriorPureWhite: true, interiorThreshold: 251, padRatio: 0.08 }],
  ['900475_01-1200x1200.jpg', '900475-studio.png', { borderThreshold: 249, removeInteriorPureWhite: false, padRatio: 0.08 }],
  ['95541_01-1200x1200.jpg', '95541-studio.png', { borderThreshold: 244, removeInteriorPureWhite: true, interiorThreshold: 252, padRatio: 0.08 }],
  ['99319_01-1200x1200.jpg', '99319-studio.png', { borderThreshold: 249, removeInteriorPureWhite: true, interiorThreshold: 253, padRatio: 0.08 }],
  ['99635_01.jpg', '99635-studio.png', { borderThreshold: 248, removeInteriorPureWhite: true, interiorThreshold: 253, padRatio: 0.08 }],
  ['99798_01-1200x1200.jpg', '99798-studio.png', { borderThreshold: 244, removeInteriorPureWhite: true, interiorThreshold: 252, padRatio: 0.08 }],
];

for (const [src, dst, opts] of studioSpecs) {
  await cutoutWhiteStudio(path.join(SRC_PRODUCT_DIR, src), path.join(OUT_PRODUCT_DIR, dst), opts);
}

// 2. Lifestyle, dark-lit, and technical spec images from ProductPNG
const photoSpecs = [
  ['390068_04-1200x1539.jpg', '390068-evening.jpg', 1000],
  ['390537_03-1200x1697.jpg', '390537-interior.jpg', 1000],
  ['39908_03.jpg', '39908-evening.jpg', 1000],
  ['43695_02-1200x1636.jpg', '43695-interior.jpg', 1000],
  ['900364_01-1200x1200.jpg', '900364-studio.jpg', 1000],
  ['900364_02-1200x1200.jpg', '900364-dimensions.jpg', 1000],
  ['900364_04-1200x1500.jpg', '900364-interior.jpg', 1000],
  ['900475_02-1200x1697.jpg', '900475-interior.jpg', 1000],
  ['99635_03.jpg', '99635-interior.jpg', 1000],
  ['99798_03.jpg', '99798-interior.jpg', 1000],
];

for (const [src, dst, w] of photoSpecs) {
  await optimizePhoto(path.join(SRC_PRODUCT_DIR, src), path.join(OUT_PRODUCT_DIR, dst), w);
}

// 3. Generated bespoke editorial scenes & table lamps
await optimizePhoto(path.join(ARTIFACT_DIR, 'hero_day_1795658814238.jpg'), path.join(OUT_IMAGE_DIR, 'hero-day.jpg'), 1400, 90);
await optimizePhoto(path.join(ARTIFACT_DIR, 'hero_evening_1795658877914.jpg'), path.join(OUT_IMAGE_DIR, 'hero-evening.jpg'), 1400, 90);
await optimizePhoto(path.join(ARTIFACT_DIR, 'editorial_interior_1795658775328.jpg'), path.join(OUT_IMAGE_DIR, 'editorial-interior.jpg'), 1800, 90);
await optimizePhoto(path.join(ARTIFACT_DIR, 'table_lamp_ceramic_1795658785135.jpg'), path.join(OUT_PRODUCT_DIR, 'table-ceramic-studio.jpg'), 1000, 90);
await optimizePhoto(path.join(ARTIFACT_DIR, 'table_lamp_oak_1795658793197.jpg'), path.join(OUT_PRODUCT_DIR, 'table-oak-studio.jpg'), 1000, 90);
await optimizePhoto(path.join(ARTIFACT_DIR, 'category_sconce_warm_1795908758309.jpg'), path.join(OUT_IMAGE_DIR, 'category-sconce.jpg'), 1000, 90);

console.log('All LUMA assets processed successfully.');
