// API 模式模擬測試：把 KN_API.base 指到假的 http://api.test/v1，
// 用 ../api-samples/*.json 回應，確認前端會呼叫哪些端點、畫面是否正常。
// 用法：npm i playwright && npx playwright install chromium && node tools/api-mock-test.js
// 截圖輸出到 tools/shots/。
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const smp = path.join(ROOT, 'api-samples') + '/';
const shots = path.join(__dirname, 'shots'); fs.mkdirSync(shots, { recursive: true });
let src = fs.readFileSync(path.join(ROOT, 'frontend/index.html'), 'utf8')
  .replace("base:'',", "base:'http://api.test/v1',")
  .replace("canonical:'',", "canonical:'https://kainotes.example',");
// 拿掉內嵌的範例 Markdown，證明內容確實來自 API
src = src.replace(/<script type="text\/markdown" id="md-yu-20261202">[\s\S]*?<\/script>/, '');
// 若無法連到 cdnjs，可先 npm i js-yaml@4.1.0 marked@12.0.2 echarts@5.5.0，這裡會改用本機檔案。
const local = {};
for (const [k, m] of [['js-yaml.min.js', 'js-yaml/dist/js-yaml.min.js'], ['marked.min.js', 'marked/marked.min.js'], ['echarts.min.js', 'echarts/dist/echarts.min.js']]) {
  const [pkg, ...rest] = m.split('/');
  for (const dir of [path.join(ROOT, 'node_modules'), path.join(__dirname, 'node_modules'), ...(process.env.NODE_PATH || '').split(path.delimiter)]) {
    const f = dir && path.join(dir, pkg, ...rest);
    if (f && fs.existsSync(f)) { local[k] = f; break; }
  }
}
const CORS = { 'access-control-allow-origin': 'http://kn.test', 'access-control-allow-credentials': 'true' };
const fileFor = p => p === '/v1/notes' ? 'notes.json' : p === '/v1/me' ? 'me.json' : p === '/v1/quotes' ? 'quotes.json'
  : p.startsWith('/v1/notes/') ? 'note-' + decodeURIComponent(p.split('/').pop()) + '.json' : null;
(async () => {
  const b = await chromium.launch();
  const pg = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  const errs = [], hits = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.route('**/*', r => {
    const u = r.request().url();
    if (u.startsWith('http://kn.test/')) return r.fulfill({ body: src, contentType: 'text/html' });
    if (u.startsWith('http://api.test/')) {
      hits.push(u.replace('http://api.test/v1', ''));
      const f = fileFor(new URL(u).pathname);
      if (f && fs.existsSync(smp + f)) return r.fulfill({ body: fs.readFileSync(smp + f), contentType: 'application/json', headers: CORS });
      return r.fulfill({ status: 404, body: '{}', headers: CORS });
    }
    const k = Object.keys(local).find(k => u.endsWith(k));
    if (k) return r.fulfill({ body: fs.readFileSync(local[k]), contentType: 'application/javascript' });
    return r.continue(); // 其他資源（cdnjs）照常下載
  });
  await pg.goto('http://kn.test/#note-yu-20261202'); await pg.waitForTimeout(1500);
  await pg.screenshot({ path: shots + '/api-article.png' });
  await pg.click('#quoteBtn'); await pg.waitForTimeout(400);
  await pg.screenshot({ path: shots + '/api-quotes.png' });
  await pg.goto('http://kn.test/#note-yu-20261201'); await pg.waitForTimeout(1000);
  console.log('呼叫的端點:', hits);
  console.log('頁面錯誤:', errs.length ? errs : '無');
  console.log('沒有內文的筆記顯示:', (await pg.textContent('#app')).slice(0, 60));
  await b.close();
})();
