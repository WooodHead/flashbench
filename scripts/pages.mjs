/**
 * FlashBench 双语静态页面渲染器：暖石炭棕黑与琥珀金配色（#F7F5F2 / #1C1917 / #B45309 / #15803D）。
 * 严禁紫色、严禁左侧彩条、严禁卡片嵌套卡片。
 */
import { SITE } from '../src/identity.js';
import { PRESETS } from '../src/presets.js';

const CSS = `
:root {
  --bg: #f7f5f2;
  --surface: #ffffff;
  --ink: #1c1917;
  --muted: #57534e;
  --line: #e5e0d8;
  --soft: #efeae2;
  --primary: #292524;
  --amber: #b45309;
  --amber-bright: #d97706;
  --amber-bg: #fef3c7;
  --danger: #b91c1c;
  --danger-bg: #fee2e2;
  --pass: #15803d;
  --pass-bg: #dcfce7;
}
* { box-sizing: border-box; }
html { overflow-x: clip; scroll-behavior: auto; }
body {
  margin: 0; background: var(--bg); color: var(--ink);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  line-height: 1.55; overflow-x: clip; font-size: 15px;
}
a { color: var(--amber); text-decoration: none; }
a:hover { text-decoration: underline; }
.wrap { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
header.nav { background: rgba(247, 245, 242, 0.96); border-bottom: 1px solid var(--line); position: sticky; top: 0; z-index: 20; }
.nav-in { max-width: 1120px; margin: 0 auto; padding: 12px 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 18px; }
.brand { display: inline-flex; align-items: center; gap: 10px; font-weight: 700; color: var(--ink); font-size: 16px; }
.brand img { width: 28px; height: 28px; border-radius: 6px; display: block; }
.nav-links { display: flex; flex-wrap: wrap; gap: 14px; font-size: 14px; }
.nav-links a { color: var(--muted); font-weight: 500; }
.nav-links a:hover { color: var(--ink); text-decoration: none; }
.nav-act { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.btn {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600;
  border: 1px solid var(--line); background: var(--surface); color: var(--ink);
  cursor: pointer; text-decoration: none; white-space: nowrap;
}
.btn:hover { background: var(--soft); text-decoration: none; }
.btn-pri { background: var(--amber); border-color: var(--amber); color: #fff; }
.btn-pri:hover { background: #92400e; }
.btn-dark { background: var(--ink); border-color: var(--ink); color: #fff; }
.btn-dark:hover { background: #0c0a09; }
.hero { padding: 40px 0 34px; }
.eyebrow { display: inline-block; padding: 4px 12px; border-radius: 999px; background: var(--amber-bg); color: var(--amber); font-size: 12px; font-weight: 700; margin-bottom: 14px; }
.hero h1 { font-size: clamp(28px, 4.4vw, 44px); line-height: 1.12; margin: 0 0 14px; letter-spacing: -0.02em; max-width: 780px; }
.hero p.lead { color: var(--muted); font-size: 16px; max-width: 680px; margin: 0 0 20px; }
.presets { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.chip { padding: 7px 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); font-size: 13px; font-weight: 600; cursor: pointer; }
.chip.is-active { background: var(--ink); border-color: var(--ink); color: #fff; }
.cta-row { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 24px; }
.fb-card { background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 22px; margin-bottom: 22px; }
.fb-card-flush { padding: 0; border: none; background: transparent; margin-bottom: 22px; }
.fb-export-surface { background: var(--surface); border-radius: 14px; padding: 20px; }
.fb-card-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 16px; }
.fb-card-head h2 { margin: 0; font-size: 17px; }
.fb-badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; background: var(--amber-bg); color: var(--amber); }
.fb-badge-ok { background: var(--pass-bg); color: var(--pass); }
.fb-bar-well { background: var(--soft); border-radius: 10px; padding: 12px; margin-bottom: 16px; }
.fb-tz-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 18px; }
.fb-tz-row { display: grid; grid-template-columns: 130px 1fr 145px; align-items: center; gap: 12px; }
.fb-tz-label strong { display: block; font-size: 13px; color: var(--ink); }
.fb-tz-label span { font-size: 11px; color: var(--muted); }
.fb-track { position: relative; height: 14px; background: var(--soft); border-radius: 999px; overflow: hidden; }
.fb-seg { position: absolute; top: 0; bottom: 0; background: var(--amber-bright); border-radius: 999px; }
.fb-tz-time { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; color: var(--muted); text-align: right; white-space: nowrap; }
.fb-sliders { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 16px; }
.fb-ctrl { background: var(--bg); border-radius: 10px; padding: 12px; }
.fb-ctrl label { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; color: var(--ink); margin-bottom: 6px; }
.fb-ctrl input[type="range"] { width: 100%; accent-color: var(--amber); }
.fb-kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.fb-kpi { background: var(--soft); border-radius: 10px; padding: 14px; }
.fb-kpi-l { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }
.fb-kpi-v { font-size: 24px; font-weight: 800; color: var(--ink); margin: 4px 0 2px; }
.fb-kpi-v.is-acc { color: var(--amber); }
.fb-kpi-s { font-size: 12px; color: var(--muted); }
.sec { padding: 30px 0; }
.sec h2 { font-size: 24px; margin: 0 0 10px; letter-spacing: -0.015em; }
.sec p.sub { color: var(--muted); margin: 0 0 18px; max-width: 720px; }
.feat-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.feat { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 18px; }
.feat h3 { margin: 0 0 6px; font-size: 16px; color: var(--amber); }
.feat p { margin: 0; color: var(--muted); font-size: 14px; }
.table-wrap { overflow-x: auto; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); }
.fb-card .table-wrap, .article-wrap .table-wrap { border: none; border-radius: 0; background: transparent; }
table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--line); vertical-align: top; }
th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.03em; color: var(--muted); background: var(--soft); }
tr:last-child td { border-bottom: none; }
tr.is-us td { background: var(--pass-bg); color: var(--ink); }
.studio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin: 28px 0 16px; }
.studio-top h1 { margin: 0; font-size: clamp(24px, 3.2vw, 32px); letter-spacing: -0.02em; }
.tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.tab-btn { padding: 8px 14px; border-radius: 8px; border: 1px solid var(--line); background: var(--soft); color: var(--ink); font-size: 13px; font-weight: 600; cursor: pointer; }
.tab-btn.is-active { background: var(--ink); border-color: var(--ink); color: #fff; }
.panel { display: none; }
.panel.is-active { display: block; }
.studio-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 16px; align-items: start; }
.form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.field label { display: block; font-size: 12px; font-weight: 600; color: var(--ink); margin-bottom: 4px; }
.field input[type="text"], .field input[type="number"], textarea { width: 100%; padding: 9px 11px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); color: var(--ink); font-size: 13.5px; font-family: inherit; }
textarea { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; line-height: 1.5; }
.kpi-2x2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-bottom: 12px; }
.kpi-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 14px 0; }
.fb-check-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 12px; background: var(--soft); border-radius: 8px; margin-bottom: 8px; font-size: 13.5px; }
.fb-code { font-family: ui-monospace, monospace; font-weight: 700; color: var(--amber); font-size: 12px; min-width: 44px; }
.fb-check-label { flex: 1; }
.fb-pill-sm { display: inline-block; padding: 2px 9px; border-radius: 999px; font-size: 11px; font-weight: 700; background: var(--pass-bg); color: var(--pass); }
.fb-check-row.is-fail .fb-pill-sm, .fb-flag-err { background: var(--danger-bg); color: var(--danger); padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }
.fb-preview-well { background: var(--soft); border-radius: 12px; padding: 18px; margin-bottom: 14px; }
.article-wrap { max-width: 780px; margin: 28px auto; background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 28px 32px; }
.article-wrap h1 { font-size: clamp(24px, 3.6vw, 34px); margin: 0 0 12px; line-height: 1.2; }
.article-wrap h2 { font-size: 20px; margin: 26px 0 8px; color: var(--ink); }
.article-wrap p { margin: 0 0 12px; color: var(--ink); }
.article-wrap ul { margin: 0 0 14px; padding-left: 20px; }
.article-wrap details { background: var(--soft); border-radius: 8px; padding: 10px 14px; margin-bottom: 8px; }
.article-wrap summary { cursor: pointer; font-weight: 600; }
.guide-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.guide-card { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 18px; }
.guide-card h3 { margin: 0 0 6px; font-size: 16px; }
.guide-card p { margin: 0 0 10px; color: var(--muted); font-size: 13.5px; }
.price-card { max-width: 520px; margin: 30px auto; background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 28px; }
.price-val { font-size: 42px; font-weight: 800; color: var(--ink); margin: 6px 0; }
footer.ft { border-top: 1px solid var(--line); padding: 24px 0 36px; color: var(--muted); font-size: 12.5px; margin-top: 32px; }
.ft-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; margin-top: 8px; }
.fb-href-box { background: var(--ink); color: #faf8f5; border-radius: 10px; padding: 12px 14px; font-family: ui-monospace, Menlo, monospace; font-size: 12px; white-space: pre-wrap; word-break: break-all; margin: 0; }
@media (max-width: 820px) {
  .fb-sliders, .kpi-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fb-kpis, .feat-grid, .studio-grid, .guide-grid, .form-grid { grid-template-columns: 1fr; }
  .fb-tz-row { grid-template-columns: 95px 1fr; }
  .fb-tz-time { grid-column: 1 / -1; text-align: left; }
  .article-wrap { padding: 20px 18px; }
}
@media (max-width: 480px) {
  .fb-sliders, .kpi-4, .kpi-2x2 { grid-template-columns: 1fr; }
  .wrap { padding: 0 14px; }
  .fb-card { padding: 16px; }
}
`;

function esc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function shell({ lang, title, desc, canonical, body, scripts = [], jsonLd = null }) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const swap = isZh ? canonical.replace(/^\/zh(?=\/|$)/, '') || '/' : `/zh${canonical === '/' ? '' : canonical}`;
  const disclaimer = isZh
    ? '© 2026 FlashBench · 独立内部电商闪购排期规划与静态公告条生成工具；不修改线上商品价格、不生成循环重置虚假倒计时、不保证转化提升，也不构成广告法规审核意见。'
    : '© 2026 FlashBench · Internal promotional schedule planner and static announcement-bar workbench; never edits live store prices, never creates evergreen fake-urgency reset timers, never guarantees conversion lift, and is not legal advertising compliance sign-off.';
  return `<!doctype html>
<html lang="${isZh ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE.origin}${canonical}">
<link rel="icon" href="/assets/favicon-64.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<style>${CSS}</style>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>
<body>
<header class="nav"><div class="nav-in">
  <a class="brand" href="${base || '/'}"><img src="/assets/favicon-64.png" alt="FlashBench" width="28" height="28">FlashBench</a>
  <nav class="nav-links">
    <a href="${base}/app">${isZh ? '工作台' : 'Workbench'}</a>
    <a href="${base}/guides">${isZh ? '指南' : 'Guides'}</a>
    <a href="${base}/pricing">${isZh ? '价格 ($19)' : 'Pricing ($19)'}</a>
  </nav>
  <div class="nav-act">
    <a class="btn" href="${swap}">${isZh ? 'EN' : '中文'}</a>
    <button class="btn" id="top-login" type="button" data-auth-login>${isZh ? '登录' : 'Sign in'}</button>
    <a class="btn btn-dark" href="${base}/app">${isZh ? '进入工具' : 'Open App'}</a>
  </div>
</div></header>
<main>${body}</main>
<footer class="ft"><div class="wrap">
  <div>${disclaimer}</div>
  <div class="ft-row">
    <div><a href="${base}/privacy">${isZh ? '隐私说明' : 'Privacy'}</a> · <a href="${base}/terms">${isZh ? '使用条款' : 'Terms'}</a> · ${SITE.email}</div>
    <div>WindSeed</div>
  </div>
</div></footer>
<script type="module" src="/src/login.js"></script>
${scripts.map((s) => `<script type="module" src="${s}"></script>`).join('\n')}
</body></html>`;
}

export function renderLanding(lang, guides) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const presetBtns = PRESETS.map((p, i) => `<button type="button" class="chip ${i === 0 ? 'is-active' : ''}" data-preset="${p.id}">${esc(isZh ? p.labelZh : p.labelEn)}</button>`).join('');
  const guideCards = guides.map((g) => `<article class="guide-card">
    <h3><a href="${base}/guides/${g.slug}">${esc(g[lang].title)}</a></h3>
    <p>${esc(g[lang].summary)}</p>
    <a href="${base}/guides/${g.slug}">${isZh ? '阅读完整指南 →' : 'Read full guide →'}</a>
  </article>`).join('');

  const body = `<div class="wrap">
  <section class="hero">
    <span class="eyebrow">${isZh ? '纯浏览器运行 · 禁循环假倒计时 · $19 一次买断' : 'Browser RAM only · Honest fixed windows · $19 once'}</span>
    <h1>${isZh ? '开启限时闪购前，先排清全球时区与公告条' : 'Schedule honest flash-sale windows and audit promo CSVs before launch'}</h1>
    <p class="lead">${isZh
      ? '面向出海品牌、黑五运营与独立站团队。同步换算四大时区起止时刻与库存售罄节奏，排查重叠活动档期，并生成低于 2 KB 的零脚本顶部公告条。'
      : 'Built for DTC merchandisers, BFCM leads, and multi-store teams. Align global drop hours, estimate sell-through vs margin, screen 5,000 schedule rows offline, and export <2 KB announcement bars.'}</p>
    <div class="presets">${presetBtns}</div>
    <div class="cta-row">
      <a class="btn btn-pri" href="${base}/app">${isZh ? '免费打开工作台 →' : 'Open Free Workbench →'}</a>
      <a class="btn" href="${base}/pricing">${isZh ? '查看买断价 ($19)' : 'Pricing ($19)'}</a>
    </div>

    <div class="fb-card" id="fb-hero-sim">
      <div class="fb-card-head">
        <h2>${isZh ? '24 小时全球发售时区时间轴与公告条预览' : '24-Hour Global Drop Timeline & Announcement Bar Preview'}</h2>
        <span class="fb-badge" id="fb-hero-badge">Fixed end window</span>
      </div>
      <div class="fb-bar-well" id="fb-bar-preview"></div>
      <div class="fb-tz-list" id="fb-tz-tracks"></div>
      <div class="fb-sliders">
        <div class="fb-ctrl"><label><span>${isZh ? '开始时刻 (UTC)' : 'Start Hour (UTC)'}</span><span id="fb-out-start">14:00 UTC</span></label><input id="fb-in-start" type="range" min="0" max="23" step="1" value="14"></div>
        <div class="fb-ctrl"><label><span>${isZh ? '活动时长' : 'Drop Duration'}</span><span id="fb-out-dur">48h</span></label><input id="fb-in-dur" type="range" min="2" max="96" step="2" value="48"></div>
        <div class="fb-ctrl"><label><span>${isZh ? '备货件数' : 'Allocated Units'}</span><span id="fb-out-units">1,200</span></label><input id="fb-in-units" type="range" min="100" max="5000" step="50" value="1200"></div>
        <div class="fb-ctrl"><label><span>${isZh ? '预计每小时销量' : 'Est Units / Hr'}</span><span id="fb-out-pace">28/h</span></label><input id="fb-in-pace" type="range" min="5" max="120" step="1" value="28"></div>
      </div>
      <div class="fb-kpis">
        <div class="fb-kpi"><div class="fb-kpi-l">${isZh ? '窗口售罄率' : 'PROJECTED SELL-THROUGH'}</div><div class="fb-kpi-v" id="fb-kpi-sell">100%</div><div class="fb-kpi-s" id="fb-kpi-sell-sub"></div></div>
        <div class="fb-kpi"><div class="fb-kpi-l">${isZh ? '折后预计毛利' : 'EST GROSS PROFIT'}</div><div class="fb-kpi-v is-acc" id="fb-kpi-profit">$0</div><div class="fb-kpi-s" id="fb-kpi-margin"></div></div>
        <div class="fb-kpi"><div class="fb-kpi-l">${isZh ? '折后预计营收' : 'PROJECTED REVENUE'}</div><div class="fb-kpi-v" id="fb-kpi-rev">$0</div><div class="fb-kpi-s" id="fb-kpi-disc"></div></div>
      </div>
    </div>
  </section>

  <section class="sec">
    <h2>${isZh ? '专为大促排期与公告条设计的三项工具' : 'Three focused tools for stress-free promo launches'}</h2>
    <p class="sub">${isZh ? '全部时间计算与活动表审核均在浏览器内存中完成，不修改线上价格或上传内部排期。' : 'Every calculation and CSV overlap scan runs locally in browser memory with zero live price edits.'}</p>
    <div class="feat-grid">
      <div class="feat"><h3>${isZh ? '十项诚信促销核查' : 'FS01–FS10 Promo Checks'}</h3><p>${isZh ? '检查真实固定截止时间、折后正毛利、零重叠活动、合法 UTC 时间、零公式前缀与公告条体积。' : 'Verifies fixed end times, positive profit, zero overlapping SKUs, valid UTC, and tiny markup.'}</p></div>
      <div class="feat"><h3>${isZh ? '5,000 行排期 CSV 审核' : '5,000-Row Schedule Audit'}</h3><p>${isZh ? '自动识别同商品重叠档期、时间倒挂、循环重置标记、重复编号与备注中的密钥或邮箱。' : 'Flags overlapping SKU intervals, inverted timestamps, loop-timer text, duplicates, and leaked secrets.'}</p></div>
      <div class="feat"><h3>${isZh ? '不足 2 KB 静态公告条' : 'Zero-JS Promo Bar (<2 KB)'}</h3><p>${isZh ? '一键输出无外部脚本的顶部公告条代码、JSON 计划文件与 90 天可撤回只读简报链接。' : 'Exports scoped zero-JS banner HTML under 2 KB, RFC 8259 JSON, and 90-day redacted briefs.'}</p></div>
    </div>
  </section>

  <section class="sec">
    <h2>${isZh ? '深度实操指南' : 'Flash-sale scheduling & banner guides'}</h2>
    <div class="guide-grid">${guideCards}</div>
  </section>
</div>`;

  return shell({
    lang,
    title: isZh ? 'FlashBench — 电商限时闪购排期、全球时区与公告条审核工作台' : 'FlashBench — Flash-Sale Window Planner, Promo CSV Audit & Bar Builder',
    desc: isZh ? '换算全球四大时区闪购起止时刻与售罄节奏，在本地审查 5,000 行排期表七类缺陷，导出低于 2 KB 零脚本公告条。' : 'Plan global flash-sale windows, audit 5,000 schedule CSV rows for overlaps and fake-urgency flags in RAM, and build zero-JS promo bars under 2 KB.',
    canonical: base || '/',
    body,
    scripts: ['/src/landing.js'],
  });
}

export function renderApp(lang) {
  const isZh = lang === 'zh';
  const presetBtns = PRESETS.map((p, i) => `<button type="button" class="chip ${i === 0 ? 'is-active' : ''}" data-preset="${p.id}">${esc(isZh ? p.labelZh : p.labelEn)}</button>`).join('');

  const body = `<div class="wrap" id="fb-studio">
  <div class="studio-top">
    <h1>${isZh ? '闪购排期与公告条审核工作台' : 'Flash-Sale Schedule & Bar Workbench'}</h1>
    <div class="nav-act">
      <span class="fb-badge" id="tier-pill">${isZh ? '免费版 · 20 行上限' : 'Free · 20-row cap'}</span>
      <button class="btn btn-pri" id="btn-upgrade-pro" type="button" data-checkout-pro>${isZh ? '买断 Pro ($19)' : 'Buy Pro ($19)'}</button>
    </div>
  </div>
  <div class="tabs">
    <button class="tab-btn is-active" data-tab="window" type="button">${isZh ? '1. 窗口与利润' : '1. Window & Profit'}</button>
    <button class="tab-btn" data-tab="qa" type="button">${isZh ? '2. FS01–FS10 与费用' : '2. FS01–FS10 & Cost'}</button>
    <button class="tab-btn" data-tab="csv" type="button">${isZh ? '3. 排期表审核' : '3. Schedule CSV'}</button>
    <button class="tab-btn" data-tab="card" type="button">${isZh ? '4. 公告条与 JSON' : '4. Bar & JSON'}</button>
  </div>
  <div class="presets">${presetBtns}</div>

  <section class="panel is-active" data-panel="window">
    <div class="studio-grid">
      <div class="fb-card">
        <div class="form-grid">
          <div class="field"><label for="s-name">${isZh ? '活动名称' : 'Event Name'}</label><input id="s-name" type="text"></div>
          <div class="field"><label for="s-bar">${isZh ? '顶部公告条文案' : 'Announcement Bar Copy'}</label><input id="s-bar" type="text"></div>
          <div class="field"><label for="s-start">${isZh ? '开始时刻 (UTC 0–23)' : 'Start Hour (UTC 0–23)'}</label><input id="s-start" type="number" min="0" max="23"></div>
          <div class="field"><label for="s-dur">${isZh ? '活动持续小时数' : 'Duration (hours)'}</label><input id="s-dur" type="number" min="1" max="168"></div>
          <div class="field"><label for="s-units">${isZh ? '活动备货件数' : 'Allocated Units'}</label><input id="s-units" type="number" min="10" max="500000"></div>
          <div class="field"><label for="s-pace">${isZh ? '预计每小时销量' : 'Est Units / Hour'}</label><input id="s-pace" type="number" min="1" max="50000"></div>
          <div class="field"><label for="s-aov">${isZh ? '原价客单价 ($)' : 'Base AOV ($)'}</label><input id="s-aov" type="number" min="10" max="5000"></div>
          <div class="field"><label for="s-disc">${isZh ? '闪购折扣 (%)' : 'Flash Discount (%)'}</label><input id="s-disc" type="number" min="0" max="85"></div>
          <div class="field"><label for="s-margin">${isZh ? '平时毛利率 (%)' : 'Baseline Margin (%)'}</label><input id="s-margin" type="number" min="5" max="95"></div>
        </div>
        <p style="margin:14px 0 0;font-size:13px"><label><input id="s-honest" type="checkbox" checked> ${isZh ? '采用真实固定截止时间（禁用循环重置）' : 'Use real fixed end timestamp (no loop reset)'}</label></p>
        <p style="margin:8px 0 0;font-size:13px"><label><input id="s-notice" type="checkbox" checked> ${isZh ? '附加非改价与非法律审核声明' : 'Attach no-price-sync & non-legal notice'}</label></p>
      </div>
      <div class="fb-card">
        <div class="fb-card-head">
          <h2>${isZh ? '窗口利润与售罄摘要' : 'Drop Profit & Sell-Through'}</h2>
          <span class="fb-badge fb-badge-ok" id="ready-pill">10/10 READY</span>
        </div>
        <div class="kpi-2x2">
          <div class="fb-kpi"><div class="fb-kpi-l">${isZh ? '预计营收' : 'EST REVENUE'}</div><div class="fb-kpi-v" id="k-rev">$0</div></div>
          <div class="fb-kpi"><div class="fb-kpi-l">${isZh ? '预计毛利' : 'EST PROFIT'}</div><div class="fb-kpi-v is-acc" id="k-profit">$0</div></div>
          <div class="fb-kpi"><div class="fb-kpi-l">${isZh ? '窗口售罄率' : 'SELL-THROUGH'}</div><div class="fb-kpi-v" id="k-sell">100%</div></div>
          <div class="fb-kpi"><div class="fb-kpi-l">${isZh ? '折后毛利率' : 'POST-DISC MARGIN'}</div><div class="fb-kpi-v" id="k-margin">0%</div></div>
        </div>
        <p id="k-summary-line" style="font-size:13px;color:var(--muted);margin:0"></p>
      </div>
    </div>
  </section>

  <section class="panel" data-panel="qa">
    <div class="fb-card">
      <div class="fb-card-head">
        <h2>${isZh ? 'FS01–FS10 诚信闪购与公告条检查' : 'FS01–FS10 Flash-Sale & Honesty Checks'}</h2>
        <span class="fb-badge fb-badge-ok" id="fs-score">10/10 (100%)</span>
      </div>
      <div id="fs-list"></div>
    </div>
    <div class="fb-card">
      <div class="fb-card-head"><h2>${isZh ? '主流闪购与公告条插件三年费用对比（USD）' : '3-Year Plugin Cost Matrix (USD)'}</h2></div>
      <div class="table-wrap"><table>
        <thead><tr><th>${isZh ? '方案' : 'Product'}</th><th>${isZh ? '标价' : 'Billing'}</th><th>${isZh ? '1 店三年' : '1 Store'}</th><th>${isZh ? '3 店三年' : '3 Stores'}</th><th>${isZh ? '5 店三年' : '5 Stores'}</th><th>${isZh ? '10 店三年' : '10 Stores'}</th></tr></thead>
        <tbody id="cost-matrix-body"></tbody>
      </table></div>
    </div>
  </section>

  <section class="panel" data-panel="csv">
    <div class="fb-card">
      <div class="fb-card-head">
        <h2>${isZh ? '批量活动排期 CSV 审核（最多 5,000 行）' : 'Bulk Campaign Schedule CSV Audit (up to 5,000 rows)'}</h2>
        <button class="btn btn-pri" id="btn-export-csv" type="button">${isZh ? '导出安全 CSV' : 'Export Safe CSV'}</button>
      </div>
      <div class="cta-row" style="margin-bottom:12px">
        <label class="btn" for="csv-file">${isZh ? '上传本地 CSV' : 'Upload Local CSV'}<input id="csv-file" type="file" accept=".csv,text/csv" style="display:none"></label>
        <button class="btn" id="btn-load-clean" type="button">${isZh ? '载入标准示例' : 'Load Clean Sample'}</button>
        <button class="btn" id="btn-load-issue" type="button">${isZh ? '载入缺陷示例' : 'Load Issue Demo'}</button>
      </div>
      <textarea id="csv-input" rows="7" aria-label="Schedule CSV"></textarea>
      <div class="kpi-4">
        <div class="fb-kpi"><div class="fb-kpi-l">${isZh ? '已检行数' : 'ROWS'}</div><div class="fb-kpi-v" id="c-rows">0</div></div>
        <div class="fb-kpi"><div class="fb-kpi-l">${isZh ? '问题行数' : 'ISSUES'}</div><div class="fb-kpi-v is-acc" id="c-issues">0</div></div>
        <div class="fb-kpi"><div class="fb-kpi-l">${isZh ? '档期重叠数' : 'OVERLAPS'}</div><div class="fb-kpi-v" id="c-overlaps">0</div></div>
        <div class="fb-kpi"><div class="fb-kpi-l">${isZh ? '通过率' : 'CLEAN %'}</div><div class="fb-kpi-v" id="c-clean">100%</div></div>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>#</th><th>${isZh ? '活动编号' : 'CAMPAIGN'}</th><th>${isZh ? '商品或系列' : 'SKU / COL'}</th><th>START UTC</th><th>${isZh ? '折扣' : 'DISC'}</th><th>${isZh ? '状态' : 'FLAGS'}</th></tr></thead>
        <tbody id="csv-tbody"></tbody>
      </table></div>
    </div>
  </section>

  <section class="panel" data-panel="card">
    <div class="fb-card-flush">
      <div class="fb-export-surface">
        <div class="fb-card-head">
          <h2>${isZh ? '零脚本顶部公告条（低于 2 KB）' : 'Zero-JS Announcement Bar (<2 KB)'}</h2>
          <span class="fb-badge fb-badge-ok" id="card-bytes">0 B</span>
        </div>
        <div class="fb-preview-well" id="card-preview"></div>
        <div class="field" style="margin-bottom:12px"><label for="card-html-out">${isZh ? 'HTML 公告条代码' : 'HTML Bar Snippet'}</label><textarea id="card-html-out" rows="5" readonly></textarea></div>
        <div class="field" style="margin-bottom:14px"><label for="json-spec-out">${isZh ? '活动方案 JSON' : 'Drop Schedule JSON'}</label><textarea id="json-spec-out" rows="6" readonly></textarea></div>
        <div class="cta-row" style="margin-bottom:0">
          <button class="btn btn-dark" id="btn-copy-html" type="button">${isZh ? '复制 HTML' : 'Copy HTML'}</button>
          <button class="btn" id="btn-copy-json" type="button">${isZh ? '复制 JSON' : 'Copy JSON'}</button>
          <button class="btn" id="btn-dl-json" type="button">${isZh ? '下载 JSON' : 'Download JSON'}</button>
          <button class="btn btn-pri" id="btn-share-90d" type="button">${isZh ? '生成 90 天简报' : 'Create 90-Day Share'}</button>
        </div>
        <p id="share-status" style="margin:10px 0 0;font-size:13px;color:var(--muted)"></p>
      </div>
    </div>
  </section>
</div>`;

  return shell({
    lang,
    title: isZh ? '工作台 — FlashBench' : 'Workbench — FlashBench',
    desc: isZh ? '四页签闪购排期、FS01–FS10 检查、5,000 行活动表审查与零脚本公告条工作台。' : 'Four-tab flash-sale drop planner, FS01–FS10 QA gate, 5,000-row schedule CSV auditor, and zero-JS announcement bar builder.',
    canonical: `${isZh ? '/zh' : ''}/app`,
    body,
    scripts: ['/src/studio.js'],
  });
}

export function renderPricing(lang) {
  const isZh = lang === 'zh';
  const body = `<div class="wrap">
  <div class="price-card">
    <span class="eyebrow">${isZh ? '一次买断 · 无月费订阅' : 'One-time purchase · No monthly fees'}</span>
    <h1 style="margin:0;font-size:28px">FlashBench Pro</h1>
    <div class="price-val">$${SITE.priceUsd}</div>
    <p style="color:var(--muted);margin:0 0 18px">${isZh ? `叠加优惠码 ${SITE.promoCode} 实付 $${SITE.promoPriceUsd}。` : `Pay $${SITE.promoPriceUsd} with promo code ${SITE.promoCode}.`}</p>
    <ul style="padding-left:20px;margin:0 0 20px;font-size:14px">
      <li>${isZh ? '解锁 5,000 行本地活动排期与重叠窗口审核' : 'Unlock 5,000-row local promo schedule & overlap audits'}</li>
      <li>${isZh ? '导出防公式注入的 UTF-8 BOM 安全 CSV' : 'Export formula-safe UTF-8 BOM audited CSV files'}</li>
      <li>${isZh ? '复制不足 2 KB 零脚本公告条与 JSON 计划' : 'Copy <2 KB zero-JS announcement bars and JSON specs'}</li>
      <li>${isZh ? '生成 90 天可撤回只读大促简报链接' : 'Create revocable 90-day read-only launch briefs'}</li>
    </ul>
    <div class="cta-row" style="margin-bottom:0">
      <button class="btn btn-pri" type="button" data-checkout-pro>${isZh ? '立即买断 Pro ($19)' : 'Buy Pro ($19 once)'}</button>
      <button class="btn" type="button" data-google-signin>${isZh ? 'Google 登录' : 'Google sign-in'}</button>
    </div>
  </div>
</div>`;
  return shell({
    lang,
    title: isZh ? '价格 — FlashBench ($19 一次买断)' : 'Pricing — FlashBench ($19 one-time)',
    desc: isZh ? 'FlashBench Pro 仅需 $19 一次买断，无按月订阅费。' : 'FlashBench Pro is $19 one-time with zero monthly recurring fees.',
    canonical: `${isZh ? '/zh' : ''}/pricing`,
    body,
  });
}

export function renderGuidesIndex(lang, guides) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const cards = guides.map((g) => `<article class="guide-card">
    <h3><a href="${base}/guides/${g.slug}">${esc(g[lang].title)}</a></h3>
    <p>${esc(g[lang].summary)}</p>
    <a href="${base}/guides/${g.slug}">${isZh ? '查看正文 →' : 'Read guide →'}</a>
  </article>`).join('');
  return shell({
    lang,
    title: isZh ? '闪购排期与公告条指南 — FlashBench' : 'Flash-Sale & Announcement Bar Guides — FlashBench',
    desc: isZh ? '涵盖闪购窗口利润与售罄、全球时区与诚信倒计时、5,000 行重叠档期 CSV 审核、插件三年费用对比与零脚本公告条。' : 'Practical guides on flash-sale margin math, global timezones, honest fixed countdowns, 5,000-row schedule CSV QA, 3-year plugin costs, and zero-JS bars.',
    canonical: `${base}/guides`,
    body: `<div class="wrap"><section class="sec"><h1>${isZh ? '闪购排期与公告条实操指南' : 'Flash-Sale Scheduling & Bar Guides'}</h1><p class="sub">${isZh ? '五篇双语参考资料，附数据对照表与常见问题解答。' : 'Five bilingual guides with reference tables, citations, and FAQs.'}</p><div class="guide-grid">${cards}</div></section></div>`,
  });
}

export function renderGuide(lang, guide) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const d = guide[lang];
  const sectionsHtml = d.sections.map((sec) => {
    const pHtml = (sec.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join('');
    const tHtml = sec.table ? `<div class="table-wrap" style="margin:14px 0"><table><thead><tr>${sec.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    return `<h2>${esc(sec.heading)}</h2>${pHtml}${tHtml}`;
  }).join('');
  const faqHtml = (d.faqs || []).map((f) => `<details><summary>${esc(f.q)}</summary><p style="margin:8px 0 0">${esc(f.a)}</p></details>`).join('');
  const citeHtml = (d.citations || []).map((c) => `<li><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.label)}</a></li>`).join('');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: d.title, description: d.summary, inLanguage: isZh ? 'zh-CN' : 'en', dateModified: guide.updatedAt || '2026-12-27' },
      { '@type': 'FAQPage', mainEntity: (d.faqs || []).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
  const body = `<div class="wrap"><article class="article-wrap">
    <p style="font-size:13px;color:var(--muted);margin:0 0 8px"><a href="${base}/guides">${isZh ? '← 返回指南列表' : '← All guides'}</a> · ${esc(guide.updatedAt || '2026-12-27')}</p>
    <h1>${esc(d.title)}</h1>
    <p style="font-size:16px;color:var(--muted)">${esc(d.summary)}</p>
    ${sectionsHtml}
    <h2>${isZh ? '常见问题' : 'Frequently Asked Questions'}</h2>
    ${faqHtml}
    <h2>${isZh ? '参考资料' : 'Sources & References'}</h2>
    <ul>${citeHtml}</ul>
    <div style="margin-top:24px"><a class="btn btn-pri" href="${base}/app">${isZh ? '在 FlashBench 工作台试算 →' : 'Open FlashBench Workbench →'}</a></div>
  </article></div>`;
  return shell({ lang, title: `${d.title} — FlashBench`, desc: d.summary, canonical: `${base}/guides/${guide.slug}`, body, jsonLd });
}

export function renderLegal(lang, kind) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const isPriv = kind === 'privacy';
  const title = isPriv ? (isZh ? '隐私说明' : 'Privacy Policy') : (isZh ? '使用条款' : 'Terms of Service');
  const body = `<div class="wrap"><article class="article-wrap">
    <h1>${title}</h1>
    ${isPriv
      ? `<p>${isZh ? 'FlashBench 的时区换算、活动排期检查与公告条生成全部在您的浏览器本地内存完成，不向服务器上传活动 CSV 原文或密钥。' : 'All timezone math, CSV overlap checks, and banner exports run locally in your browser memory. Raw schedule CSV files and keys are never uploaded.'}</p>
         <p>${isZh ? '仅当您主动登录并点击生成 90 天只读简报时，脱敏摘要字段才会保存至边缘数据库并支持随时撤回。' : 'Only when you sign in and create a 90-day read-only brief are redacted summary fields saved with instant revocation support.'}</p>`
      : `<p>${isZh ? 'FlashBench 为内部促销排期规划与静态公告条生成参考工具，不修改线上价格、不运行虚假循环倒计时、不保证转化提升，也不构成广告法规审核意见。' : 'FlashBench is an internal promotional planning and static banner workbench. It never modifies live store prices, never runs evergreen fake countdown resets, never guarantees conversions, and does not provide legal advertising compliance advice.'}</p>
         <p>${isZh ? 'Pro 版本为 $19 一次买断，由 WindSeed 统一处理账户与收款。联系邮箱：support@windseed.app。' : 'Pro access is a $19 one-time payment processed via WindSeed. Contact: support@windseed.app.'}</p>`}
  </article></div>`;
  return shell({ lang, title: `${title} — FlashBench`, desc: title, canonical: `${base}/${kind}`, body });
}

export function renderShareView(lang) {
  const isZh = lang === 'zh';
  const body = `<div class="wrap"><article class="article-wrap" id="share-root">
    <h1>${isZh ? '只读闪购排期简报' : 'Read-Only Flash-Sale Brief'}</h1>
    <p id="share-msg" style="color:var(--muted)">${isZh ? '正在读取脱敏摘要…' : 'Loading redacted brief…'}</p>
    <div id="share-data"></div>
  </article></div>
  <script>
  (async () => {
    const t = new URLSearchParams(location.search).get('t') || '';
    const msg = document.getElementById('share-msg');
    const out = document.getElementById('share-data');
    if (!t) { msg.textContent = '${isZh ? '缺少简报令牌。' : 'Missing brief token.'}'; return; }
    const r = await fetch('/api/shares/view?t=' + encodeURIComponent(t));
    if (!r.ok) { msg.textContent = '${isZh ? '简报已撤回或过期。' : 'This brief was revoked or expired.'}'; return; }
    const d = await r.json();
    msg.textContent = d.title + ' · ' + d.teamLabel;
    const pre = document.createElement('pre');
    pre.className = 'fb-href-box';
    pre.textContent = JSON.stringify(d.payload, null, 2);
    out.appendChild(pre);
  })();
  </script>`;
  return shell({ lang, title: isZh ? '只读简报 — FlashBench' : 'Brief — FlashBench', desc: 'Read-only brief', canonical: `${isZh ? '/zh' : ''}/share`, body });
}
