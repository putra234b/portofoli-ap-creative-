import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const PROJECTS = [
  { slug: 'senapati', name: 'SENAPATI', url: 'https://senapati-api.newladang588.workers.dev/' },
  { slug: 'sudut-kota-coffee-shop', name: 'SUDUT KOTA COFFEE SHOP', url: 'https://sudut-kota-cafe.newladang588.workers.dev' },
  { slug: 'nirwana-river-cafe-resto', name: 'NIRWANA RIVER CAFE & RESTO', url: 'https://nirwanarivercafe.my.id' },
  { slug: 'omah-mie-fusion-culinary', name: 'OMAH MIE FUSION CULINARY', url: 'https://omah-mie-fusion-culinary.ai.studio' },
  { slug: 'washo-laundry', name: 'WASHO LAUNDRY', url: 'https://washo-laundry.newladang588.workers.dev' },
  { slug: 'kedai-wulan-merindu', name: 'KEDAI WULAN MERINDU', url: 'https://kedai-wulan-merindu.newladang588.workers.dev' },
  { slug: 'janoor', name: 'JANOOR', url: 'https://janoor.newladang588.workers.dev' },
  { slug: 'harmoni-cafe', name: 'HARMONI CAFE', url: 'https://harmoni-cafe.newladang588.workers.dev/' },
  { slug: 'adagium-caffe-law-firm', name: 'ADAGIUM CAFFE LAW FIRM', url: 'https://adagium-caffe-law-firm.newladang588.workers.dev/' },
];

const OUT_DIR = path.resolve(process.cwd(), 'public/screenshots');
const REPORT_PATH = path.resolve(process.cwd(), 'scripts/audit-report.json');
const args = process.argv.slice(2);
const slugFilter = args.find((a) => a.startsWith('--slug='))?.split('=')[1];
const keepExisting = args.includes('--keep-existing');

const CANDIDATE_EXECUTABLES = [
  '/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
];

function findExecutablePath() {
  for (const candidate of CANDIDATE_EXECUTABLES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return undefined;
}

async function waitForPageSettle(page) {
  try {
    await page.waitForLoadState('networkidle', { timeout: 12000 });
  } catch {
    // Allow sites with persistent sockets/fonts to proceed
  }
  await page.evaluate(async () => {
    try {
      await document.fonts.ready;
    } catch {}
  });
  await page.waitForTimeout(1800);
}

async function detectTech(page, responseHeaders, html) {
  const verified = new Set();
  const server = (responseHeaders['server'] || '').toLowerCase();
  const poweredBy = (responseHeaders['x-powered-by'] || '').toLowerCase();

  if (server.includes('cloudflare')) verified.add('Cloudflare');
  if (server.includes('nginx')) verified.add('Nginx');
  if (poweredBy.includes('express')) verified.add('Express.js');

  const domInfo = await page.evaluate(() => {
    const scripts = Array.from(document.querySelectorAll('script[src]')).map((s) => s.getAttribute('src') || '');
    const links = Array.from(document.querySelectorAll('link[href]')).map((l) => l.getAttribute('href') || '');
    const hasReactRoot = Boolean(document.querySelector('#root') || document.querySelector('[data-reactroot]'));
    const hasViteAssets = scripts.some((s) => s.includes('/assets/index-')) || links.some((l) => l.includes('/assets/index-'));
    const hasManifest = links.some((l) => l.includes('manifest.webmanifest') || l.includes('manifest.json'));
    const hasSW = Boolean('serviceWorker' in navigator && document.querySelector('script[src*="registerSW"]'));
    const hasGoogleFonts = links.some((l) => l.includes('fonts.googleapis.com'));
    const hasFontAwesome = links.some((l) => l.includes('font-awesome'));
    const tailwindCheck = Array.from(document.styleSheets).some((ss) => {
      try {
        return Array.from(ss.cssRules || []).slice(0, 40).some((r) => r.cssText && r.cssText.includes('--tw-'));
      } catch {
        return false;
      }
    });
    const styleText = Array.from(document.querySelectorAll('style')).map((s) => s.textContent || '').join(' ');
    const hasTailwindInline = styleText.includes('--tw-');
    const htmlLen = document.documentElement.innerHTML.length;
    const h1Text = (document.querySelector('h1')?.textContent || '').replace(/\s+/g, ' ').trim();
    const headings = Array.from(document.querySelectorAll('h1, h2, h3'))
      .map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim())
      .filter((t) => t.length > 1 && t.length < 120)
      .slice(0, 12);
    const navItems = Array.from(document.querySelectorAll('header a, header button, nav a'))
      .map((el) => (el.textContent || '').replace(/\s+/g, ' ').trim())
      .filter((t) => t.length > 1 && t.length < 40)
      .slice(0, 12);
    const bodyText = (document.body.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 1200);
    const lang = document.documentElement.getAttribute('lang') || '';
    const title = document.title || '';
    const metaDesc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
    const imgCount = document.querySelectorAll('img').length;
    const brokenImgs = Array.from(document.querySelectorAll('img')).filter((i) => !i.complete || i.naturalWidth === 0).length;
    return {
      scripts,
      links,
      hasReactRoot,
      hasViteAssets,
      hasManifest,
      hasSW,
      hasGoogleFonts,
      hasFontAwesome,
      tailwindCheck: tailwindCheck || hasTailwindInline,
      htmlLen,
      h1Text,
      headings,
      navItems: [...new Set(navItems)],
      bodyText,
      lang,
      title,
      metaDesc,
      imgCount,
      brokenImgs,
    };
  });

  if (domInfo.hasReactRoot) verified.add('React');
  if (domInfo.hasViteAssets) verified.add('Vite');
  if (domInfo.tailwindCheck) verified.add('Tailwind CSS');
  if (domInfo.hasManifest || domInfo.hasSW) verified.add('PWA');
  if (domInfo.hasGoogleFonts) verified.add('Google Fonts');
  if (domInfo.hasFontAwesome) verified.add('Font Awesome');
  if (html && html.includes('<!doctype html>')) verified.add('HTML5');
  if (html && (html.includes('<style') || domInfo.links.some((l) => l.endsWith('.css')))) verified.add('CSS3');

  return { verified: Array.from(verified), domInfo };
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const executablePath = findExecutablePath();
  console.log('Launching Chromium:', executablePath || 'playwright default');

  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  const targets = slugFilter ? PROJECTS.filter((p) => p.slug === slugFilter) : PROJECTS;
  let existingReport = [];
  if (fs.existsSync(REPORT_PATH)) {
    try {
      existingReport = JSON.parse(fs.readFileSync(REPORT_PATH, 'utf8'));
    } catch {
      existingReport = [];
    }
  }
  const reportMap = new Map(existingReport.map((r) => [r.slug, r]));

  for (const project of targets) {
    console.log(`\nInspecting ${project.name} (${project.url})`);
    const desktopPath1440 = path.join(OUT_DIR, `${project.slug}-desktop-1440.webp`);
    const desktopPath800 = path.join(OUT_DIR, `${project.slug}-desktop-800.webp`);
    const mobilePath390 = path.join(OUT_DIR, `${project.slug}-mobile-390.webp`);
    const mobilePath640 = path.join(OUT_DIR, `${project.slug}-mobile-640.webp`);

    const entry = {
      slug: project.slug,
      name: project.name,
      url: project.url,
      capturedAt: new Date().toISOString(),
      status: null,
      finalUrl: null,
      xFrameOptions: null,
      cspFrameAncestors: null,
      iframeAllowed: false,
      server: null,
      poweredBy: null,
      title: '',
      metaDescription: '',
      lang: '',
      h1: '',
      headings: [],
      navItems: [],
      bodyPreview: '',
      verifiedTech: [],
      imgCount: 0,
      brokenImgs: 0,
      desktopCaptured: false,
      mobileCaptured: false,
      error: null,
    };

    try {
      // Desktop context (1440x900)
      const desktopCtx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 1,
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
      });
      const dPage = await desktopCtx.newPage();
      const res = await dPage.goto(project.url, { waitUntil: 'domcontentloaded', timeout: 25000 });
      await waitForPageSettle(dPage);

      if (res) {
        entry.status = res.status();
        entry.finalUrl = res.url();
        const headers = res.headers();
        entry.xFrameOptions = headers['x-frame-options'] || null;
        const csp = headers['content-security-policy'] || null;
        entry.cspFrameAncestors = csp ? (csp.match(/frame-ancestors[^;]*/i) || [null])[0] : null;
        entry.server = headers['server'] || null;
        entry.poweredBy = headers['x-powered-by'] || null;

        const blocksFrame =
          (entry.xFrameOptions && /deny|sameorigin/i.test(entry.xFrameOptions)) ||
          (entry.cspFrameAncestors && /'none'|'self'/i.test(entry.cspFrameAncestors));
        entry.iframeAllowed = entry.status >= 200 && entry.status < 400 && !blocksFrame;

        const html = await dPage.content();
        const { verified, domInfo } = await detectTech(dPage, headers, html);
        entry.verifiedTech = verified;
        entry.title = domInfo.title;
        entry.metaDescription = domInfo.metaDesc;
        entry.lang = domInfo.lang;
        entry.h1 = domInfo.h1Text;
        entry.headings = domInfo.headings;
        entry.navItems = domInfo.navItems;
        entry.bodyPreview = domInfo.bodyText;
        entry.imgCount = domInfo.imgCount;
        entry.brokenImgs = domInfo.brokenImgs;
      }

      if (!keepExisting || !fs.existsSync(desktopPath1440)) {
        const rawDesktop = await dPage.screenshot({ type: 'png', fullPage: false, animations: 'allow' });
        await sharp(rawDesktop).resize(1440, 900, { fit: 'cover' }).webp({ quality: 82 }).toFile(desktopPath1440);
        await sharp(rawDesktop).resize(800, 500, { fit: 'cover' }).webp({ quality: 78 }).toFile(desktopPath800);
        entry.desktopCaptured = true;
      }
      await desktopCtx.close();

      // Mobile context (390x844 @ 2x downsampled cleanly)
      const mobileCtx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
        userAgent:
          'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
      });
      const mPage = await mobileCtx.newPage();
      await mPage.goto(project.url, { waitUntil: 'domcontentloaded', timeout: 25000 });
      await waitForPageSettle(mPage);

      if (!keepExisting || !fs.existsSync(mobilePath390)) {
        const rawMobile = await mPage.screenshot({ type: 'png', fullPage: false, animations: 'allow' });
        await sharp(rawMobile).resize(640, 1385, { fit: 'cover' }).webp({ quality: 80 }).toFile(mobilePath640);
        await sharp(rawMobile).resize(390, 844, { fit: 'cover' }).webp({ quality: 78 }).toFile(mobilePath390);
        entry.mobileCaptured = true;
      }
      await mobileCtx.close();

      console.log(
        `  OK [${entry.status}] title="${entry.title}" iframe=${entry.iframeAllowed} h1="${entry.h1.slice(0, 60)}" tech=[${entry.verifiedTech.join(', ')}] imgs=${entry.imgCount}(broken:${entry.brokenImgs})`
      );
    } catch (err) {
      entry.error = String(err.message || err);
      console.error(`  FAIL ${project.name}:`, entry.error);
    }

    reportMap.set(entry.slug, entry);
    const ordered = PROJECTS.map((p) => reportMap.get(p.slug)).filter(Boolean);
    fs.writeFileSync(REPORT_PATH, JSON.stringify(ordered, null, 2), 'utf8');
  }

  await browser.close();
  console.log(`\nSaved audit report to ${REPORT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
