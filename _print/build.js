// Renders scorebriefje.html to the two PDFs the site offers, plus their previews.
// Needs Playwright (Chromium) and pdftoppm: node _print/build.js
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const path = require('path');

(async () => {
  const out = path.join(__dirname, '../assets/scorebriefje');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const [name, file, landscape] of [['jezelf', 'voor-jezelf', false], ['ploeg', 'voor-je-ploeg', true]]) {
    await page.goto('file://' + path.join(__dirname, 'scorebriefje.html'));
    await page.evaluate((n) => { document.body.className = n; return document.fonts.ready; }, name);
    const pdf = path.join(out, `scorebriefje-${file}.pdf`);
    await page.pdf({ path: pdf, format: 'A4', landscape, printBackground: true });
    execFileSync('pdftoppm', ['-png', '-singlefile', '-r', '72', pdf, path.join(out, file)]);
  }
  await browser.close();
})();
