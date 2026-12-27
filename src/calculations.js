/**
 * FlashBench 纯浏览器核心计算：全球时区闪购窗口、售罄节奏与折后毛利、5,000 行排期 CSV 审核、
 * 安全 CSV 导出、低于 2 KB 零脚本公告条 HTML、JSON 导出、FS01–FS10 检查与三年费用矩阵。
 */
import { PRESETS } from './presets.js';

const ISO_UTC_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?Z$/;
const URGENCY_RE = /\b(evergreen|reset timer|restart daily|infinite countdown|loop timer|fake countdown|always restart)\b/i;
const SECRET_OR_PII_RE = /(?:sk_live_[A-Za-z0-9]{10,}|pk_live_[A-Za-z0-9]{10,}|AIza[0-9A-Za-z_-]{16,}|Bearer\s+[A-Za-z0-9._-]{16,}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/;

function num(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}
function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
function csvCell(v) {
  const s = String(v ?? '');
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function safeCsvValue(v) {
  const s = String(v ?? '');
  return /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
}
function fmtHH(h) {
  const m = ((h % 24) + 24) % 24;
  return `${String(Math.floor(m)).padStart(2, '0')}:00`;
}

export function evaluateDropWindow(rawSpec) {
  const spec = rawSpec || PRESETS[0];
  const startUtcHour = Math.max(0, Math.min(23, Math.round(num(spec.startUtcHour, 14))));
  const durationHours = Math.max(1, Math.min(168, Math.round(num(spec.durationHours, 48))));
  const allocatedUnits = Math.max(10, Math.min(500000, Math.round(num(spec.allocatedUnits, 1200))));
  const paceUnitsPerHour = Math.max(1, Math.min(50000, num(spec.paceUnitsPerHour, 28)));
  const aovUsd = Math.max(10, Math.min(5000, num(spec.aovUsd, 74)));
  const discountPct = Math.max(0, Math.min(85, num(spec.discountPct, 20)));
  const baseMarginPct = Math.max(5, Math.min(95, num(spec.baseMarginPct, 54)));

  const cogsUsd = aovUsd * (1 - baseMarginPct / 100);
  const postDiscountAov = +(aovUsd * (1 - discountPct / 100)).toFixed(2);
  const unitProfitUsd = +(postDiscountAov - cogsUsd).toFixed(2);
  const postDiscountMarginPct = postDiscountAov > 0 ? +((unitProfitUsd / postDiscountAov) * 100).toFixed(1) : 0;

  const rawSold = Math.round(paceUnitsPerHour * durationHours);
  const projectedUnitsSold = Math.min(allocatedUnits, rawSold);
  const sellThroughPct = Math.min(100, Math.round((projectedUnitsSold / allocatedUnits) * 100));
  const hoursToSellOut = Math.round((allocatedUnits / paceUnitsPerHour) * 10) / 10;
  const stockoutEarly = hoursToSellOut < durationHours;
  const projectedRevenueUsd = Math.round(projectedUnitsSold * postDiscountAov);
  const projectedGrossProfitUsd = Math.round(projectedUnitsSold * unitProfitUsd);
  const discountGiveawayUsd = Math.round(projectedUnitsSold * (aovUsd - postDiscountAov));

  const zones = [
    { key: 'UTC', label: 'UTC Global', offset: 0 },
    { key: 'EST', label: 'EST New York', offset: -5 },
    { key: 'GMT', label: 'GMT London', offset: 0 },
    { key: 'JST', label: 'JST Tokyo', offset: 9 },
  ];
  const tzStrips = zones.map((z) => {
    const localStart = startUtcHour + z.offset;
    const localEnd = localStart + durationHours;
    const startH = ((localStart % 24) + 24) % 24;
    const dayShift = Math.floor(localEnd / 24) - Math.floor(localStart / 24);
    const spanHours = Math.min(24, durationHours);
    const leftPct = Math.round((startH / 24) * 100);
    const widthPct = Math.max(8, Math.round((spanHours / 24) * 100));
    const clampedWidth = Math.min(widthPct, 100 - leftPct);
    const wrapWidth = Math.max(0, widthPct - clampedWidth);
    return {
      key: z.key,
      label: z.label,
      startText: fmtHH(localStart),
      endText: `${fmtHH(localEnd)}${dayShift > 0 ? ` +${dayShift}d` : ''}`,
      leftPct,
      widthPct: clampedWidth,
      wrapWidth,
    };
  });

  return {
    eventName: String(spec.eventName || 'Flash Sale Event').slice(0, 80),
    barText: String(spec.barText || 'Limited-Time Event · Real Fixed End Time').slice(0, 120),
    startUtcHour,
    durationHours,
    allocatedUnits,
    paceUnitsPerHour,
    aovUsd,
    discountPct,
    baseMarginPct,
    postDiscountAov,
    unitProfitUsd,
    postDiscountMarginPct,
    projectedUnitsSold,
    sellThroughPct,
    hoursToSellOut,
    stockoutEarly,
    projectedRevenueUsd,
    projectedGrossProfitUsd,
    discountGiveawayUsd,
    honestEndTime: Boolean(spec.honestEndTime),
    attachNotice: Boolean(spec.attachNotice),
    tzStrips,
  };
}

export function parseCsv(text) {
  const s = String(text ?? '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inQuotes) {
      if (c === '"') {
        if (s[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ',') {
      row.push(field); field = '';
    } else if (c === '\r' || c === '\n') {
      if (c === '\r' && s[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((x) => x.trim() !== '')) rows.push(row);
      row = [];
    } else {
      field += c;
    }
  }
  row.push(field);
  if (row.some((x) => x.trim() !== '')) rows.push(row);
  return rows;
}

export function auditDropCsv(csvText, maxRows = 5000) {
  const raw = parseCsv(csvText);
  if (raw.length < 2) {
    return { totalRows: 0, auditedRows: 0, truncated: false, issueRows: 0, cleanPct: 100, formulaCount: 0, missingCount: 0, duplicateCount: 0, invalidUtcCount: 0, overlapCount: 0, urgencyCount: 0, secretLeakCount: 0, rows: [] };
  }
  const headers = raw[0].map((h) => h.trim().toLowerCase());
  const idx = (n) => headers.indexOf(n);
  const dataRows = raw.slice(1);
  const truncated = dataRows.length > maxRows;
  const slice = dataRows.slice(0, maxRows);

  const seenIds = new Set();
  const skuIntervals = new Map();
  let issueRows = 0, formulaCount = 0, missingCount = 0, duplicateCount = 0, invalidUtcCount = 0, overlapCount = 0, urgencyCount = 0, secretLeakCount = 0;

  const parsed = slice.map((cols, i) => {
    const get = (n) => { const k = idx(n); return k >= 0 ? String(cols[k] ?? '').trim() : ''; };
    const campaignId = get('campaign_id');
    const sku = get('sku_or_collection');
    const startUtc = get('start_utc');
    const endUtc = get('end_utc');
    const discountPct = Number(get('discount_pct'));
    const barText = get('bar_text');
    const notes = get('notes');

    const flags = [];
    if (cols.some((c) => /^[=+\-@\t\r]/.test(String(c ?? '')))) { flags.push('FORMULA_RISK'); formulaCount++; }
    if (!campaignId || !sku || !startUtc || !endUtc) { flags.push('MISSING_FIELD'); missingCount++; }
    if (campaignId) {
      const k = campaignId.toLowerCase();
      if (seenIds.has(k)) { flags.push('DUPLICATE_CAMPAIGN_ID'); duplicateCount++; }
      else seenIds.add(k);
    }
    let startMs = NaN, endMs = NaN;
    if (startUtc && endUtc) {
      startMs = ISO_UTC_RE.test(startUtc) ? Date.parse(startUtc) : NaN;
      endMs = ISO_UTC_RE.test(endUtc) ? Date.parse(endUtc) : NaN;
      if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) {
        flags.push('INVERTED_OR_INVALID_UTC'); invalidUtcCount++;
      } else if (sku) {
        const list = skuIntervals.get(sku.toLowerCase()) || [];
        list.push({ i, startMs, endMs });
        skuIntervals.set(sku.toLowerCase(), list);
      }
    }
    if (URGENCY_RE.test(`${barText} ${notes}`) || !Number.isFinite(discountPct) || discountPct < 1 || discountPct > 85) {
      flags.push('FAKE_URGENCY_RESET_FLAG'); urgencyCount++;
    }
    if (SECRET_OR_PII_RE.test(`${barText} ${notes}`)) {
      flags.push('SENSITIVE_TOKEN_OR_PII_LEAK'); secretLeakCount++;
    }
    return { rowNum: i + 1, campaign_id: campaignId, sku_or_collection: sku, start_utc: startUtc, end_utc: endUtc, discount_pct: Number.isFinite(discountPct) ? discountPct : '', bar_text: barText, notes, flags };
  });

  // Detect overlapping windows per SKU/collection
  const overlapRows = new Set();
  for (const list of skuIntervals.values()) {
    list.sort((a, b) => a.startMs - b.startMs);
    for (let a = 0; a < list.length; a++) {
      for (let b = a + 1; b < list.length; b++) {
        if (list[b].startMs < list[a].endMs) {
          overlapRows.add(list[a].i);
          overlapRows.add(list[b].i);
        } else break;
      }
    }
  }
  for (const i of overlapRows) {
    parsed[i].flags.push('OVERLAPPING_SKU_WINDOW');
    overlapCount++;
  }
  for (const r of parsed) if (r.flags.length) issueRows++;

  const cleanPct = parsed.length ? Math.round(((parsed.length - issueRows) / parsed.length) * 100) : 100;
  return { totalRows: dataRows.length, auditedRows: parsed.length, truncated, issueRows, cleanPct, formulaCount, missingCount, duplicateCount, invalidUtcCount, overlapCount, urgencyCount, secretLeakCount, rows: parsed };
}

export function exportSafeCsv(audit) {
  const cols = ['campaign_id', 'sku_or_collection', 'start_utc', 'end_utc', 'discount_pct', 'bar_text', 'notes', 'audit_flags'];
  const lines = [cols.join(',')];
  for (const r of audit.rows) {
    lines.push([
      safeCsvValue(r.campaign_id),
      safeCsvValue(r.sku_or_collection),
      safeCsvValue(r.start_utc),
      safeCsvValue(r.end_utc),
      safeCsvValue(r.discount_pct),
      safeCsvValue(r.bar_text),
      safeCsvValue(r.notes),
      safeCsvValue(r.flags.join('|') || 'OK'),
    ].map(csvCell).join(','));
  }
  return '\uFEFF' + lines.join('\r\n');
}

export function buildAnnouncementBarHtml(spec, evalRes, audit) {
  const msg = escapeHtml(evalRes.barText.slice(0, 96));
  const pill = escapeHtml(`${evalRes.durationHours}h · ${audit.cleanPct}% clean`);
  const note = 'Fixed-window display only; planning aid, no price sync or legal sign-off.';
  return `<div class="fbb"><style>.fbb{font:13px/1.4 -apple-system,Segoe UI,sans-serif;background:#1c1917;color:#faf8f5;padding:10px 16px;border-radius:8px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 12px}.fbb strong{font-weight:700}.fbb .t{background:#d97706;color:#1c1917;font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px}.fbb small{width:100%;text-align:center;font-size:10px;color:#d6d3d1}</style><span class="t">${pill}</span><strong>${msg}</strong><small>${note}</small></div>`;
}

export function buildJsonSpec(spec, evalRes, audit) {
  const barHtml = buildAnnouncementBarHtml(spec, evalRes, audit);
  return JSON.stringify({
    schemaVersion: '1.0',
    tool: 'FlashBench',
    eventName: evalRes.eventName,
    startUtcHour: evalRes.startUtcHour,
    durationHours: evalRes.durationHours,
    discountPct: evalRes.discountPct,
    allocatedUnits: evalRes.allocatedUnits,
    projectedSellThroughPct: evalRes.sellThroughPct,
    hoursToSellOut: evalRes.hoursToSellOut,
    honestEndTime: evalRes.honestEndTime,
    csvSummary: { auditedRows: audit.auditedRows, issueRows: audit.issueRows, cleanPct: audit.cleanPct },
    barBytes: new TextEncoder().encode(barHtml).length,
    boundary: 'Internal flash-sale schedule planner and static announcement-bar snippet workbench only; never edits live prices, never runs evergreen fake-urgency reset timers, never guarantees conversion lift, and is not legal advertising compliance advice.',
  }, null, 2);
}

export function runFsChecks(spec, evalRes, audit, barBytes) {
  return [
    { id: 'FS01', labelEn: 'Real fixed end time enabled (no loop)', labelZh: '已启用真实固定截止时间（禁循环）', pass: evalRes.honestEndTime },
    { id: 'FS02', labelEn: `Positive post-discount profit ($${evalRes.unitProfitUsd})`, labelZh: `折后单笔毛利为正（$${evalRes.unitProfitUsd}）`, pass: evalRes.unitProfitUsd > 0 },
    { id: 'FS03', labelEn: 'Zero evergreen/fake-urgency flags in CSV', labelZh: '表格零循环重置虚假倒计时标记', pass: audit.urgencyCount === 0 },
    { id: 'FS04', labelEn: 'Zero overlapping SKU promo windows', labelZh: '同商品零重叠活动时间窗口', pass: audit.overlapCount === 0 },
    { id: 'FS05', labelEn: 'Valid ISO UTC timestamps (end > start)', labelZh: '全部 UTC 时间戳合法且结束晚于开始', pass: audit.invalidUtcCount === 0 },
    { id: 'FS06', labelEn: 'Zero duplicate campaign IDs in CSV', labelZh: '表格零重复活动编号', pass: audit.duplicateCount === 0 },
    { id: 'FS07', labelEn: 'Zero spreadsheet formula prefixes', labelZh: '零电子表格危险公式前缀', pass: audit.formulaCount === 0 },
    { id: 'FS08', labelEn: 'Zero leaked keys or raw emails in notes', labelZh: '备注与条文零密钥或邮箱残留', pass: audit.secretLeakCount === 0 },
    { id: 'FS09', labelEn: `Zero-JS bar HTML under 2 KB (${barBytes} B)`, labelZh: `零脚本公告条低于 2 KB（${barBytes} B）`, pass: barBytes > 0 && barBytes <= 2048 },
    { id: 'FS10', labelEn: 'No-price-edit & honest-ad notice on', labelZh: '已开启非改价与非法律承诺声明', pass: evalRes.attachNotice },
  ];
}

export function buildCostMatrix() {
  return [
    { name: 'Bold Discounts - Flash Sales', billing: '$19.99 / store / mo', stores1: 720, stores3: 2159, stores5: 3598, stores10: 7196 },
    { name: 'Shipping & Promo Bar by SpurIT', billing: '$8.95 / store / mo', stores1: 322, stores3: 967, stores5: 1611, stores10: 3222 },
    { name: 'POWR Countdown Timer Bar', billing: '$7.04 / store / mo', stores1: 253, stores3: 760, stores5: 1267, stores10: 2534 },
    { name: 'Yeps Announcement Bar Banner', billing: '$6.99 / store / mo', stores1: 252, stores3: 755, stores5: 1258, stores10: 2516 },
    { name: 'Countdown Timer (Wix)', billing: '$4.99 / store / mo', stores1: 180, stores3: 539, stores5: 898, stores10: 1796 },
    { name: 'Sales Countdown Timer (Woo)', billing: '$49 / store / yr', stores1: 147, stores3: 441, stores5: 735, stores10: 1470 },
    { name: 'FlashBench Pro', billing: '$19 one-time', stores1: 19, stores3: 19, stores5: 19, stores10: 19 },
  ];
}
