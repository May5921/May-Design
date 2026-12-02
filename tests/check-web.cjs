/* Playwright 运行验收脚本：Material Web / MDUI 2 官方组件演示页
 * 用法: node check-web.cjs <material-web|mdui2>
 * 产出: tests/results-<project>.json + tests/shots/<project>/*.png
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('/home/hatch/workspace/tools/pw/node_modules/playwright');

const TESTS_DIR = __dirname;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.map': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };

const CONFIGS = {
  'material-web': {
    dir: path.join(TESTS_DIR, 'material-web'),
    tags: ['md-filled-button', 'md-outlined-button', 'md-text-button', 'md-icon-button', 'md-fab',
      'md-filled-text-field', 'md-outlined-text-field', 'md-checkbox', 'md-radio', 'md-switch',
      'md-chip-set', 'md-filter-chip', 'md-assist-chip', 'md-tabs', 'md-primary-tab',
      'md-list', 'md-list-item', 'md-dialog', 'md-slider', 'md-linear-progress', 'md-icon'],
    switchProp: 'selected',
    tabClick: '#tab-1',
    tabStatus: 'tab-1',
    tabPanel: async (page) => page.evaluate(() => !document.getElementById('panel-1').hidden),
    navClick: null,
    dialogOpen: (page) => page.evaluate(() => document.getElementById('dialog').open === true),
  },
  'mdui2': {
    dir: path.join(TESTS_DIR, 'mdui2'),
    tags: ['mdui-top-app-bar', 'mdui-button', 'mdui-button-icon', 'mdui-text-field', 'mdui-checkbox',
      'mdui-radio-group', 'mdui-radio', 'mdui-switch', 'mdui-chip', 'mdui-tabs', 'mdui-tab', 'mdui-tab-panel',
      'mdui-list', 'mdui-list-item', 'mdui-dialog', 'mdui-fab', 'mdui-navigation-bar',
      'mdui-navigation-bar-item', 'mdui-slider', 'mdui-linear-progress'],
    switchProp: 'checked',
    tabClick: 'mdui-tab[value="tab-2"]',
    tabStatus: 'tab-tab-2',
    tabPanel: async (page) => page.evaluate(() => {
      const p = document.querySelector('mdui-tab-panel[value="tab-2"]');
      return !!p && p.offsetParent !== null;
    }),
    navClick: '#nav-list',
    navStatus: 'nav-list',
    dialogOpen: (page) => page.evaluate(() => document.getElementById('dialog').open === true),
  },
};

function serve(dir) {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p === '/') p = '/index.html';
      const file = path.join(dir, p);
      if (!file.startsWith(dir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404); res.end('not found'); return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      fs.createReadStream(file).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve({ srv, port: srv.address().port }));
  });
}

async function runProject(name) {
  const cfg = CONFIGS[name];
  const shotsDir = path.join(TESTS_DIR, 'shots', name);
  fs.mkdirSync(shotsDir, { recursive: true });
  const { srv, port } = await serve(cfg.dir);
  const url = `http://127.0.0.1:${port}/index.html`;
  const browser = await chromium.launch();
  const result = { project: name, url, startedAt: new Date().toISOString(), viewports: {} };

  for (const width of [360, 390, 430]) {
    const ctx = await browser.newContext({
      viewport: { width, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2,
    });
    const page = await ctx.newPage();
    const consoleErrors = [], consoleWarnings = [], pageErrors = [], failedRequests = [];
    page.on('console', (m) => {
      if (m.type() === 'error') consoleErrors.push(m.text());
      if (m.type() === 'warning') consoleWarnings.push(m.text());
    });
    page.on('pageerror', (e) => pageErrors.push(String(e)));
    page.on('requestfailed', (r) => failedRequests.push(r.url() + ' :: ' + (r.failure() || {}).errorText));
    const checks = {};
    try {
      await page.goto(url, { waitUntil: 'load', timeout: 30000 });
      await page.waitForFunction((tags) => tags.every((t) => !!customElements.get(t)),
        cfg.tags, { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(600);

      checks.definedTags = await page.evaluate((tags) =>
        tags.filter((t) => !!customElements.get(t)), cfg.tags);
      checks.missingTags = cfg.tags.filter((t) => !checks.definedTags.includes(t));
      checks.elementCount = await page.evaluate((tags) =>
        tags.reduce((n, t) => n + document.querySelectorAll(t).length, 0), cfg.tags);
      checks.headingVisible = await page.locator('h1, mdui-top-app-bar-title').first().isVisible().catch(() => false);
      checks.hOverflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth);

      const status = () => page.evaluate(() => document.getElementById('status').textContent);
      // 按钮：正常点击
      await page.click('#btn-primary');
      checks.btnPrimary = (await status()).includes('filled');
      // 按钮：disabled 点击不应触发（force 点击宿主，验证状态不变）
      const before = await status();
      await page.evaluate(() => document.getElementById('btn-disabled').click());
      checks.btnDisabledNoFire = (await status()) === before;
      checks.btnDisabledAttr = await page.evaluate(() => document.getElementById('btn-disabled').disabled === true);
      // 文本字段输入
      await page.click('#field-filled');
      await page.keyboard.type('hello');
      checks.fieldValue = await page.evaluate(() => document.getElementById('field-filled').value);
      // 复选框切换
      const chk0 = await page.evaluate(() => document.getElementById('chk').checked);
      await page.click('#chk');
      const chk1 = await page.evaluate(() => document.getElementById('chk').checked);
      checks.checkboxToggle = chk0 === false && chk1 === true;
      checks.checkboxPreset = await page.evaluate(() => document.getElementById('chk-checked').checked === true);
      // 单选切换
      await page.click('#radio-1');
      checks.radioSwitch = await page.evaluate(() =>
        document.getElementById('radio-1').checked === true && document.getElementById('radio-2').checked === false);
      // 开关切换
      await page.click('#switch-1');
      checks.switchToggle = await page.evaluate((prop) => document.getElementById('switch-1')[prop] === true, cfg.switchProp);
      // 标签页导航
      await page.click(cfg.tabClick);
      await page.waitForTimeout(300);
      checks.tabStatus = (await status()).includes(cfg.tabStatus);
      checks.tabPanel = await cfg.tabPanel(page);
      // 底部导航（仅 mdui2）
      if (cfg.navClick) {
        await page.click(cfg.navClick);
        await page.waitForTimeout(300);
        checks.navStatus = (await status()).includes(cfg.navStatus);
        checks.navValue = await page.evaluate(() => document.getElementById('navbar').value);
      }
      // 对话框
      await page.click('#btn-dialog');
      await page.waitForTimeout(500);
      checks.dialogOpen = await cfg.dialogOpen(page);
      await page.screenshot({ path: path.join(shotsDir, `${name}-${width}-dialog.png`) });
      await page.click('#btn-dialog-close');
      await page.waitForTimeout(400);
      checks.dialogClosed = !(await cfg.dialogOpen(page));
      // 滑杆拖动（尽力，失败如实记录）
      try {
        const box = await page.locator('#slider').boundingBox();
        if (box) {
          const v0 = await page.evaluate(() => document.getElementById('slider').value);
          await page.mouse.move(box.x + box.width * 0.3, box.y + box.height / 2);
          await page.mouse.down();
          await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2, { steps: 8 });
          await page.mouse.up();
          await page.waitForTimeout(200);
          const v1 = await page.evaluate(() => document.getElementById('slider').value);
          checks.sliderDrag = { before: v0, after: v1, changed: Number(v1) > Number(v0) };
        } else checks.sliderDrag = { error: 'no bounding box' };
      } catch (e) { checks.sliderDrag = { error: String(e).slice(0, 200) }; }

      await page.screenshot({ path: path.join(shotsDir, `${name}-${width}.png`), fullPage: true });

      // 键盘焦点：连续 Tab，记录焦点链
      await page.evaluate(() => { if (document.activeElement) document.activeElement.blur(); });
      await page.locator('body').click({ position: { x: 5, y: 5 } }).catch(() => {});
      const chain = [];
      for (let i = 0; i < 16; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(60);
        chain.push(await page.evaluate(() => {
          const el = document.activeElement;
          if (!el) return 'none';
          const inner = el.shadowRoot && el.shadowRoot.activeElement
            ? '/' + el.shadowRoot.activeElement.tagName.toLowerCase() : '';
          let fv = null;
          try { fv = el.matches(':focus-visible'); } catch (e) { fv = null; }
          return (el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + inner + ' fv=' + fv);
        }));
      }
      checks.focusChain = chain;
      checks.focusReachesButton = chain.some((s) => s.includes('btn-primary') || s.includes('button'));
    } catch (e) {
      checks.fatal = String(e).slice(0, 500);
    }
    result.viewports[width] = { checks, consoleErrors, consoleWarnings, pageErrors, failedRequests };
    await ctx.close();
  }

  // 焦点截图（390）与 reduced-motion（390）
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(800);
    for (let i = 0; i < 4; i++) { await page.keyboard.press('Tab'); await page.waitForTimeout(80); }
    result.focusShotActive = await page.evaluate(() => {
      const el = document.activeElement;
      return el ? el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') : 'none';
    });
    await page.screenshot({ path: path.join(shotsDir, `${name}-390-focus.png`) });
    await ctx.close();
  }
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push(String(e)));
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(800);
    result.reducedMotion = {
      renders: await page.locator('h1, mdui-top-app-bar-title').first().isVisible().catch(() => false),
      pageErrors: errs,
    };
    await page.screenshot({ path: path.join(shotsDir, `${name}-390-reduced-motion.png`) });
    await ctx.close();
  }

  result.finishedAt = new Date().toISOString();
  await browser.close();
  srv.close();
  fs.writeFileSync(path.join(TESTS_DIR, `results-${name}.json`), JSON.stringify(result, null, 2));
  console.log(`[${name}] done -> results-${name}.json`);
  for (const [w, v] of Object.entries(result.viewports)) {
    const c = v.checks;
    console.log(` ${w}px: tags ${c.definedTags ? c.definedTags.length : '?'}/${cfg.tags.length} overflow=${c.hOverflow}` +
      ` btn=${c.btnPrimary} dis=${c.btnDisabledNoFire} field=${JSON.stringify(c.fieldValue)} chk=${c.checkboxToggle}` +
      ` radio=${c.radioSwitch} sw=${c.switchToggle} tab=${c.tabStatus}/${c.tabPanel}` +
      (cfg.navClick ? ` nav=${c.navStatus}` : '') +
      ` dlg=${c.dialogOpen}/${c.dialogClosed} slider=${JSON.stringify(c.sliderDrag)}` +
      ` consoleErr=${v.consoleErrors.length} pageErr=${v.pageErrors.length} reqFail=${v.failedRequests.length}` +
      (c.fatal ? ' FATAL=' + c.fatal : ''));
  }
  console.log(` focusShotActive=${result.focusShotActive} reducedMotion=${JSON.stringify(result.reducedMotion)}`);
}

(async () => {
  const name = process.argv[2];
  if (!CONFIGS[name]) { console.error('unknown project'); process.exit(1); }
  await runProject(name);
})().catch((e) => { console.error(e); process.exit(1); });
