import test from 'node:test';
import assert from 'node:assert/strict';
import { PRESETS, CLEAN_CSV, ISSUE_CSV } from '../src/presets.js';
import {
  evaluateDropWindow,
  auditDropCsv,
  exportSafeCsv,
  buildAnnouncementBarHtml,
  buildJsonSpec,
  runFsChecks,
  buildCostMatrix,
} from '../src/calculations.js';

test('evaluates BFCM 48h drop window and 4 timezone strips', () => {
  const res = evaluateDropWindow(PRESETS[0]);
  assert.equal(res.tzStrips.length, 4);
  assert.ok(res.unitProfitUsd > 0);
  assert.equal(res.sellThroughPct, 100);
  assert.ok(res.stockoutEarly);
});

test('audits clean sample CSV with 100% pass', () => {
  const audit = auditDropCsv(CLEAN_CSV, 5000);
  assert.equal(audit.auditedRows, 8);
  assert.equal(audit.issueRows, 0);
  assert.equal(audit.cleanPct, 100);
});

test('detects all 7 flash-sale CSV defects in issue sample', () => {
  const audit = auditDropCsv(ISSUE_CSV, 5000);
  const allFlags = new Set(audit.rows.flatMap((r) => r.flags));
  for (const flag of [
    'OVERLAPPING_SKU_WINDOW',
    'DUPLICATE_CAMPAIGN_ID',
    'INVERTED_OR_INVALID_UTC',
    'FAKE_URGENCY_RESET_FLAG',
    'MISSING_FIELD',
    'SENSITIVE_TOKEN_OR_PII_LEAK',
    'FORMULA_RISK',
  ]) {
    assert.ok(allFlags.has(flag), `missing expected flag ${flag}`);
  }
  assert.equal(audit.issueRows, 7);
});

test('caps rows and neutralizes formula prefixes with UTF-8 BOM', () => {
  const lines = ['campaign_id,sku_or_collection,start_utc,end_utc,discount_pct,bar_text,notes'];
  for (let i = 0; i < 28; i++) {
    lines.push(`C-${i},SKU-${i},2026-11-27T10:00:00Z,2026-11-28T10:00:00Z,15,Sale,=CMD|test`);
  }
  const capped = auditDropCsv(lines.join('\n'), 20);
  assert.equal(capped.auditedRows, 20);
  assert.equal(capped.truncated, true);
  const safe = exportSafeCsv(capped);
  assert.ok(safe.startsWith('\uFEFF'));
  assert.ok(safe.includes("'=CMD|test"));
});

test('builds zero-JS announcement bar HTML under 2 KB', () => {
  const evalRes = evaluateDropWindow(PRESETS[0]);
  const audit = auditDropCsv(CLEAN_CSV, 5000);
  const html = buildAnnouncementBarHtml(PRESETS[0], evalRes, audit);
  const bytes = new TextEncoder().encode(html).length;
  assert.ok(bytes > 200 && bytes <= 2048, `unexpected bar size ${bytes}`);
  assert.ok(!html.includes('<script'));
  assert.ok(html.includes('no price sync'));
});

test('produces valid JSON spec and passes all 10 FS checks on clean input', () => {
  const evalRes = evaluateDropWindow(PRESETS[0]);
  const audit = auditDropCsv(CLEAN_CSV, 5000);
  const html = buildAnnouncementBarHtml(PRESETS[0], evalRes, audit);
  const bytes = new TextEncoder().encode(html).length;
  const specObj = JSON.parse(buildJsonSpec(PRESETS[0], evalRes, audit));
  assert.equal(specObj.tool, 'FlashBench');
  assert.equal(specObj.barBytes, bytes);
  assert.ok(specObj.boundary.includes('never runs evergreen'));
  const checks = runFsChecks(PRESETS[0], evalRes, audit, bytes);
  assert.equal(checks.length, 10);
  assert.ok(checks.every((c) => c.pass));
});

test('computes verified 3-year plugin cost matrix savings', () => {
  const rows = buildCostMatrix();
  assert.equal(rows.length, 7);
  assert.equal(rows[0].stores10, 7196);
  assert.equal(rows[6].stores10, 19);
  assert.equal(rows[0].stores10 - rows[6].stores10, 7177);
});
