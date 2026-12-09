// Zoé · tests de fumée : chaque écran s'ouvre sans erreur JavaScript.
// Lancer : npx playwright install chromium && node tests/smoke.js (depuis la racine, serveur lancé automatiquement)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), PORT = 8777;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
let fails = 0; const ok = (c, m) => { console.log((c ? '  ok  ' : '  ÉCHEC ') + m); if (!c) fails++; };
(async () => {
  await new Promise(r => srv.listen(PORT, r));
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true });
  await c.route(/supabase\.co|goatcounter|zgo\.at|magnific\.com|fonts\.g/, r => r.abort());
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => sessionStorage.setItem('zoe.splash', '1'));
  const U = 'http://localhost:' + PORT + '/index.html';
  await p.goto(U); await p.waitForSelector('#nm', { timeout: 15000 });
  ok(true, 'Accueil : demande du prénom');
  await p.fill('#nm', 'Test'); await p.click('#wf button[type=submit]'); await p.waitForSelector('.home', { timeout: 10000 });
  ok(true, 'Accueil après prénom');
  for (const v of ['today', 'bible', 'plan', 'pray', 'account', 'parcours', 'feel', 'home']) {
    await p.goto(U + '#' + v); await p.waitForTimeout(1200);
    ok((await p.evaluate(() => document.getElementById('app').innerText.length)) > 40, 'Écran ' + v);
  }
  await p.goto(U + '#jour-12'); await p.waitForTimeout(1500);
  ok((await p.evaluate(() => document.body.innerText)).includes('Jour 12 sur 365'), 'Lien du carnet #jour-12');
  await p.goto(U + '#bible'); await p.waitForTimeout(1000); await p.click('[data-book]'); await p.waitForTimeout(800); await p.click('[data-ch]'); await p.waitForTimeout(1500);
  ok((await p.$$('.v, [data-v]')).length > 5, 'Lecture d’un chapitre de la Bible');
  ok(errs.length === 0, 'Aucune erreur JavaScript' + (errs.length ? ' : ' + errs.join(' | ') : ''));
  await b.close(); srv.close();
  console.log(fails ? fails + ' échec(s)' : 'Tout est vert'); process.exit(fails ? 1 : 0);
})();
