// Optional maintenance command: lossless copies of existing PNG artwork.
// sharp is supplied by Next.js; originals remain the editable source assets.
const fs = require('node:fs/promises');
const assert = require('node:assert/strict');
const sharp = require('sharp');
const sources = ['public/apps/vocabwise/icon.png', 'public/apps/gunfire-grid/icon.png', 'public/apps/gunfire-grid/feature-banner.png'];
(async () => {
  let saved = 0;
  for (const source of sources) {
    const input = await fs.readFile(source);
    const output = await sharp(input).webp({ lossless: true }).toBuffer();
    const before = await sharp(input).ensureAlpha().raw().toBuffer();
    const after = await sharp(output).ensureAlpha().raw().toBuffer();
    assert.ok(before.equals(after), `${source}: decoded pixels differ`);
    assert.ok(output.length < input.length, `${source}: conversion is larger`);
    await fs.writeFile(source.replace(/\.png$/, '.webp'), output);
    saved += input.length - output.length;
    console.log(`${source}: ${input.length} → ${output.length} bytes; identical pixels`);
  }
  console.log(`Saved ${saved} bytes across the three artwork files. Originals preserved.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
