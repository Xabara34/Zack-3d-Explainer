// node projects/blue-eyes/thumb/make.mjs  -> out/thumbnail.png (1280x720)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { chromium } from 'playwright';
const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), ROOT = path.resolve(PROJECT, '../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png' };
const listScenes = (dir, base) => fs.readdirSync(dir).sort().flatMap(f => { const p = path.join(dir, f); return fs.statSync(p).isDirectory() ? listScenes(p, `${base}/${f}`) : f.endsWith('.js') ? [`${base}/${f}`] : []; });
const server = http.createServer((req, res) => { const url = decodeURIComponent(req.url.split('?')[0]);
  if (url === '/__manifest') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify(listScenes(path.join(PROJECT, 'scenes'), '/project/scenes'))); }
  const p = url.startsWith('/project/') ? path.join(PROJECT, url.slice(9)) : path.join(ROOT, url); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); }).listen(0);
const port = server.address().port;
const browser = await chromium.launch({ ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } }); page.on('pageerror', e => console.log('[pageerror]', e.message));
await page.goto(`http://localhost:${port}/player.html`); await page.waitForFunction('window.READY === true || !!window.BOOT_ERROR', null, { timeout: 120000 });
const [w, h] = await page.evaluate('window.OUT'); await page.setViewportSize({ width: w, height: h });
// usage: make.mjs [module=draw.js] [variants=1]  -> build/thumb_<module>_<v>.png
const mod = process.argv[2] || 'draw.js', vs = (process.argv[3] || '1').split(',').map(Number);
for (const v of vs) {
  await page.evaluate(async ([mod, v]) => { const m = await import('/project/thumb/' + mod); const { E } = await import('/engine/core.js'); const c = document.getElementById('main'), g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.setTransform(E.PX, 0, 0, E.PX, 0, 0); m.draw(g, v); }, [mod, v]);
  const big = path.join(PROJECT, 'build', `thumb_full_${v}.png`); await page.screenshot({ path: big }); console.log('wrote', big);
}
await browser.close(); server.close();
