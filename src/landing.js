/**
 * FlashBench 首页交互：全球四时区 24 小时发售窗口时间轴、售罄节奏测算与实时公告条预览。
 */
import { PRESETS } from './presets.js';
import { evaluateDropWindow, buildAnnouncementBarHtml, auditDropCsv } from './calculations.js';
import { CLEAN_CSV } from './presets.js';

function fmtMoney(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
function fmtNum(n) { return Math.round(n).toLocaleString('en-US'); }

function initLanding() {
  const root = document.getElementById('fb-hero-sim');
  if (!root) return;
  const isZh = document.documentElement.lang.startsWith('zh');
  const cleanAudit = auditDropCsv(CLEAN_CSV, 5000);
  let active = PRESETS[0];

  const state = { ...active };

  function render() {
    const res = evaluateDropWindow(state);
    const tracks = document.getElementById('fb-tz-tracks');
    if (tracks) {
      tracks.innerHTML = res.tzStrips.map((z) => {
        const seg2 = z.wrapWidth > 0 ? `<div class="fb-seg" style="left:0%;width:${z.wrapWidth}%"></div>` : '';
        return `<div class="fb-tz-row">
          <div class="fb-tz-label"><strong>${z.key}</strong><span>${z.label.replace(z.key + ' ', '')}</span></div>
          <div class="fb-track"><div class="fb-seg" style="left:${z.leftPct}%;width:${z.widthPct}%"></div>${seg2}</div>
          <div class="fb-tz-time">${z.startText} → ${z.endText}</div>
        </div>`;
      }).join('');
    }
    const barHtml = buildAnnouncementBarHtml(state, res, cleanAudit);
    const barPrev = document.getElementById('fb-bar-preview');
    if (barPrev) barPrev.innerHTML = barHtml;

    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText('fb-out-start', `${String(state.startUtcHour).padStart(2, '0')}:00 UTC`);
    setText('fb-out-dur', `${state.durationHours}h`);
    setText('fb-out-units', fmtNum(state.allocatedUnits));
    setText('fb-out-pace', `${state.paceUnitsPerHour}/h`);
    setText('fb-kpi-sell', `${res.sellThroughPct}%`);
    setText('fb-kpi-sell-sub', res.stockoutEarly
      ? (isZh ? `约 ${res.hoursToSellOut} 小时售罄（提前）` : `Sells out ~${res.hoursToSellOut}h (early)`)
      : (isZh ? `需约 ${res.hoursToSellOut} 小时售罄` : `~${res.hoursToSellOut}h to clear stock`));
    setText('fb-kpi-profit', fmtMoney(res.projectedGrossProfitUsd));
    setText('fb-kpi-margin', `${isZh ? '折后毛利率' : 'Post-discount margin'} ${res.postDiscountMarginPct}% ($${res.unitProfitUsd}/u)`);
    setText('fb-kpi-rev', fmtMoney(res.projectedRevenueUsd));
    setText('fb-kpi-disc', `${isZh ? '折扣让利' : 'Discount cost'} ${fmtMoney(res.discountGiveawayUsd)}`);
    setText('fb-hero-badge', `${new TextEncoder().encode(barHtml).length} B · ${isZh ? '固定截止时间' : 'Fixed end window'}`);
  }

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = PRESETS.find((p) => p.id === btn.dataset.preset);
      if (!found) return;
      active = found;
      Object.assign(state, found);
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = String(v); };
      setVal('fb-in-start', state.startUtcHour);
      setVal('fb-in-dur', state.durationHours);
      setVal('fb-in-units', state.allocatedUnits);
      setVal('fb-in-pace', state.paceUnitsPerHour);
      render();
    });
  });

  const bindRange = (id, key) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => { state[key] = Number(el.value); render(); });
  };
  bindRange('fb-in-start', 'startUtcHour');
  bindRange('fb-in-dur', 'durationHours');
  bindRange('fb-in-units', 'allocatedUnits');
  bindRange('fb-in-pace', 'paceUnitsPerHour');
  render();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLanding);
  else initLanding();
}
