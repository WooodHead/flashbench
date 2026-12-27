/**
 * FlashBench 三套闪购活动预设与标准/缺陷活动排期 CSV 示例。
 */
export const PRESETS = [
  {
    id: 'bfcm_48h',
    labelEn: 'BFCM 48h Sitewide Drop',
    labelZh: '黑五 48 小时全场闪购',
    eventName: 'BFCM 48-Hour Archive Sale',
    barText: '48-Hour Archive Sale · 20% Off Ends Sun 14:00 UTC',
    startUtcHour: 14,
    durationHours: 48,
    allocatedUnits: 1200,
    paceUnitsPerHour: 28,
    aovUsd: 74,
    discountPct: 20,
    baseMarginPct: 54,
    honestEndTime: true,
    attachNotice: true,
  },
  {
    id: 'apparel_drop',
    labelEn: '12h Apparel Capsule Drop',
    labelZh: '12 小时服饰限量发售',
    eventName: 'Autumn Capsule 12h Release',
    barText: 'Capsule Drop Live · Ends Tonight 05:00 UTC',
    startUtcHour: 17,
    durationHours: 12,
    allocatedUnits: 420,
    paceUnitsPerHour: 36,
    aovUsd: 92,
    discountPct: 15,
    baseMarginPct: 58,
    honestEndTime: true,
    attachNotice: true,
  },
  {
    id: 'warehouse_72h',
    labelEn: '72h Warehouse Clearout',
    labelZh: '72 小时季度清仓专场',
    eventName: 'Seasonal Warehouse Event',
    barText: '72-Hour Warehouse Event · 30% Off Final Sizes',
    startUtcHour: 12,
    durationHours: 72,
    allocatedUnits: 2500,
    paceUnitsPerHour: 32,
    aovUsd: 56,
    discountPct: 30,
    baseMarginPct: 48,
    honestEndTime: true,
    attachNotice: true,
  },
];

export const CLEAN_CSV = `campaign_id,sku_or_collection,start_utc,end_utc,discount_pct,bar_text,notes
CMP-101,col-outerwear,2026-11-27T14:00:00Z,2026-11-29T14:00:00Z,20,Archive Outerwear 20% Off Ends Sun 14:00 UTC,Real fixed cutoff approved
CMP-102,col-footwear,2026-11-30T14:00:00Z,2026-12-01T14:00:00Z,15,Cyber Monday Footwear Ends Tue 14:00 UTC,Single 24h honest drop
CMP-103,SKU-JACKET-01,2026-12-05T17:00:00Z,2026-12-06T05:00:00Z,15,12h Capsule Release Live,No timer reset allowed
CMP-104,SKU-BAG-09,2026-12-10T12:00:00Z,2026-12-12T12:00:00Z,25,48h Carryall Event,Stock allocated 300 units
CMP-105,col-knitwear,2026-12-14T15:00:00Z,2026-12-16T15:00:00Z,20,Winter Knits Event Ends Wed 15:00 UTC,Verified shipping cutoff
CMP-106,SKU-BOOT-04,2026-12-18T10:00:00Z,2026-12-19T10:00:00Z,18,24h Leather Boot Drop,Approved copy by ops
CMP-107,col-accessories,2026-12-20T09:00:00Z,2026-12-22T09:00:00Z,10,Gift Add-Ons 10% Off,Final holiday delivery note
CMP-108,col-clearance,2026-12-26T12:00:00Z,2026-12-29T12:00:00Z,30,Year-End Warehouse 72h Event,Fixed end timestamp checked`;

export const ISSUE_CSV = `campaign_id,sku_or_collection,start_utc,end_utc,discount_pct,bar_text,notes
CMP-201,col-outerwear,2026-11-27T14:00:00Z,2026-11-29T14:00:00Z,20,Flash Sale 20% Off,Primary winter drop
CMP-202,col-outerwear,2026-11-28T10:00:00Z,2026-11-30T10:00:00Z,25,Weekend Promo,Overlaps CMP-201 on same collection
CMP-201,SKU-COAT-2,2026-12-01T10:00:00Z,2026-12-02T10:00:00Z,15,Duplicate ID row,Repeated campaign ID
CMP-204,SKU-HAT-3,2026-12-05T18:00:00Z,2026-12-05T12:00:00Z,15,Inverted UTC dates,End before start
CMP-205,SKU-GLOVE-7,2026-12-07T10:00:00Z,2026-12-08T10:00:00Z,92,Evergreen loop timer,Reset timer daily for urgency
CMP-206,,2026-12-09T10:00:00Z,2026-12-10T10:00:00Z,10,Missing SKU field,Contact buyer@shop.example
CMP-207,SKU-SCARF-5,2026-12-11T10:00:00Z,2026-12-12T10:00:00Z,15,=HYPERLINK("https://bad.test"),Formula risk note`;
