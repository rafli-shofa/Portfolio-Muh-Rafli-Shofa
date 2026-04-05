const fs = require('fs');
const PNG = require('pngjs').PNG;
const pixelmatch = require('pixelmatch');

/**
 * Membandingkan gambar actual dengan baseline
 * @param {string} name - Nama file (tanpa ekstensi)
 */
async function compareVisual(name) {
    const baselinePath = `./screenshots/baseline/${name}.png`;
    const actualPath = `./screenshots/actual/${name}.png`;
    const diffPath = `./screenshots/diff/${name}-diff.png`;

    // Pastikan file baseline ada sebelum dibandingkan
    if (!fs.existsSync(baselinePath)) {
        console.log(`Baseline untuk ${name} belum ada. Menyalin actual sebagai baseline...`);
        fs.copyFileSync(actualPath, baselinePath);
        return 0;
    }

    const img1 = PNG.sync.read(fs.readFileSync(baselinePath));
    const img2 = PNG.sync.read(fs.readFileSync(actualPath));
    const { width, height } = img1;
    const diff = new PNG({ width, height });

    const numDiffPixels = pixelmatch(
        img1.data, 
        img2.data, 
        diff.data, 
        width, 
        height, 
        { threshold: 0.1 }
    );

    // Jika ada perbedaan, simpan file diff
    if (numDiffPixels > 0) {
        if (!fs.existsSync('./screenshots/diff')) fs.mkdirSync('./screenshots/diff');
        fs.writeFileSync(diffPath, PNG.sync.write(diff));
    }

    return numDiffPixels;
}

module.exports = { compareVisual };