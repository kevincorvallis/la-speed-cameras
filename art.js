// Artistic cartography, curated California print editions, and live procedural map overlay.
// Pure ES module, zero dependencies, CSP-clean (no inline styles or external hosts).

import { statusOf, circle, formatMiles } from './lib.js';

export const EDITION_KEY = 'la-speed-cams:edition:v1';
export const EDITION_ORDER = ['atlas', 'sunset', 'noir'];

export const EDITIONS = {
  atlas: {
    id: 'atlas',
    label: 'Atlas',
    name: 'Pacific Litho — sunlit California map edition',
    themeColor: '#005d47',
    colorScheme: 'light',
    map: {
      background: '#ece2ce',
      water: '#9ec6cf',
      waterway: '#8bb7c2',
      park: '#ccd9b8',
      wood: '#bfd0a8',
      residential: '#e6dbc4',
      building: '#e2d6be',
      buildingOutline: '#d1c2a6',
      aerowayArea: '#e4d8c2',
      aerowayRunway: '#d4c5aa',
      roadMinor: '#dbd0ba',
      roadPath: '#d2c5ad',
      roadMajorCasing: '#c7b598',
      roadMajorInner: '#fdf9ef',
      roadMajorSubtle: '#f3ead8',
      motorwayCasing: '#bd7640',
      motorwayInner: '#e7a971',
      motorwaySubtle: '#dfa067',
      railway: '#b8a991',
      boundary: '#9e927f',
      textMajor: '#29231d',
      textMinor: '#595044',
      textHalo: 'rgba(252, 248, 239, 0.88)',
      textWater: '#2d5c69',
      textWaterHalo: 'rgba(196, 224, 231, 0.78)',
      cityFill: '#fbf6ea',
      cityFillOpacity: 0.76,
      cityHalo: '#005d47',
      cityHaloOpacity: 0.06,
      cityLine: '#1d362d',
      cityLineOpacity: 0.2,
      radiusFill: '#005d47',
      radiusFillOpacity: 0.06,
      radiusLine: '#005d47',
      tripAlt: '#8c8376',
      tripCase: '#fbf6ea',
      tripLine: '#005d47',
      tripHitCase: '#fbf6ea',
      warn: '#e69d00',
      fine: '#c92a1e',
      build: '#5b6770',
      other: '#181614',
    },
    canvas: {
      ink: '24, 22, 20',
      guide: '0, 93, 71',
      warn: '230, 157, 0',
      fine: '201, 42, 30',
      build: '91, 103, 112',
      accent: '200, 107, 60',
      paper: '252, 249, 241',
      cometCore: '255, 252, 242',
      glowBoost: 0,
    },
  },
  sunset: {
    id: 'sunset',
    label: 'Sunset',
    name: 'Golden Hour — Mulholland twilight edition',
    themeColor: '#0e524a',
    colorScheme: 'light',
    map: {
      background: '#f1dcc5',
      water: '#75a2b5',
      waterway: '#6693a8',
      park: '#cfb8c5',
      wood: '#c5b8a3',
      residential: '#ebd3ba',
      building: '#e4c9b0',
      buildingOutline: '#d1b196',
      aerowayArea: '#e6cbb2',
      aerowayRunway: '#d0ae92',
      roadMinor: '#dfc4ab',
      roadPath: '#d4b59a',
      roadMajorCasing: '#c79e83',
      roadMajorInner: '#fff4e6',
      roadMajorSubtle: '#f7e4cf',
      motorwayCasing: '#a84734',
      motorwayInner: '#ec875b',
      motorwaySubtle: '#e07a4f',
      railway: '#b08f88',
      boundary: '#8d6c75',
      textMajor: '#2c1926',
      textMinor: '#664857',
      textHalo: 'rgba(253, 243, 230, 0.9)',
      textWater: '#234a5d',
      textWaterHalo: 'rgba(176, 207, 221, 0.72)',
      cityFill: '#fcf2e3',
      cityFillOpacity: 0.78,
      cityHalo: '#b84c3a',
      cityHaloOpacity: 0.06,
      cityLine: '#5c2c3c',
      cityLineOpacity: 0.2,
      radiusFill: '#0e524a',
      radiusFillOpacity: 0.07,
      radiusLine: '#0e524a',
      tripAlt: '#8f727d',
      tripCase: '#fcf2e3',
      tripLine: '#0e524a',
      tripHitCase: '#fcf2e3',
      warn: '#de8700',
      fine: '#c42430',
      build: '#665b69',
      other: '#21151d',
    },
    canvas: {
      ink: '33, 21, 29',
      guide: '14, 82, 74',
      warn: '222, 135, 0',
      fine: '196, 36, 48',
      build: '102, 91, 105',
      accent: '236, 135, 91',
      paper: '253, 245, 234',
      cometCore: '255, 244, 226',
      glowBoost: 0.15,
    },
  },
  noir: {
    id: 'noir',
    label: 'Noir',
    name: 'Nocturne — Los Angeles after midnight edition',
    themeColor: '#121820',
    colorScheme: 'dark',
    map: {
      background: '#0c1017',
      water: '#06090f',
      waterway: '#0a1019',
      park: '#101d1c',
      wood: '#0d1917',
      residential: '#10151f',
      building: '#182130',
      buildingOutline: '#243045',
      aerowayArea: '#121824',
      aerowayRunway: '#222d3f',
      roadMinor: '#1e2838',
      roadPath: '#192231',
      roadMajorCasing: '#131a25',
      roadMajorInner: '#344257',
      roadMajorSubtle: '#283446',
      motorwayCasing: '#4a2f10',
      motorwayInner: '#9e6d2c',
      motorwaySubtle: '#7d5420',
      railway: '#2a3548',
      boundary: '#3a465c',
      textMajor: '#d5dde8',
      textMinor: '#8c99ad',
      textHalo: 'rgba(11, 15, 22, 0.92)',
      textWater: '#4e738c',
      textWaterHalo: 'rgba(6, 9, 15, 0.85)',
      cityFill: '#161e2b',
      cityFillOpacity: 0.72,
      cityHalo: '#d9a441',
      cityHaloOpacity: 0.06,
      cityLine: '#d9a441',
      cityLineOpacity: 0.22,
      radiusFill: '#24b08e',
      radiusFillOpacity: 0.08,
      radiusLine: '#38cfa9',
      tripAlt: '#607087',
      tripCase: '#0b1017',
      tripLine: '#2ec9a1',
      tripHitCase: '#0b1017',
      warn: '#ffc12e',
      fine: '#ff4f42',
      build: '#7d8fa3',
      other: '#e6dfd3',
    },
    canvas: {
      ink: '243, 238, 228',
      guide: '46, 201, 161',
      warn: '255, 193, 46',
      fine: '255, 79, 66',
      build: '138, 153, 170',
      accent: '217, 164, 65',
      paper: '19, 24, 32',
      cometCore: '255, 248, 228',
      glowBoost: 1,
    },
  },
};

export function readStoredEdition() {
  try {
    const saved = localStorage.getItem(EDITION_KEY);
    return saved && Object.hasOwn(EDITIONS, saved) ? saved : 'atlas';
  } catch {
    return 'atlas';
  }
}

export function writeStoredEdition(id) {
  try {
    localStorage.setItem(EDITION_KEY, id);
  } catch { /* ignore private mode or storage limits */ }
}

/** Format coordinates in surveyor degrees-minutes-seconds notation. */
export function formatDMS(lat, lon) {
  const fmt = (val, pos, neg) => {
    const dir = val >= 0 ? pos : neg;
    const abs = Math.abs(val);
    const d = Math.floor(abs);
    const mFloat = (abs - d) * 60;
    const m = Math.floor(mFloat);
    const s = Math.floor((mFloat - m) * 60);
    return `${d}°${String(m).padStart(2, '0')}′${String(s).padStart(2, '0')}″${dir}`;
  };
  return `${fmt(lat, 'N', 'S')} · ${fmt(lon, 'E', 'W')}`;
}

/** Paint every available OpenFreeMap Positron layer and custom LA layer for `editionId`. */
export function paintMapEdition(map, editionId) {
  if (!map || !map.getStyle) return;
  const style = map.getStyle();
  if (!style?.layers) return;
  const ed = EDITIONS[editionId] ?? EDITIONS.atlas;
  const p = ed.map;
  const has = new Set(style.layers.map((l) => l.id));
  const paint = (id, prop, val) => {
    if (!has.has(id)) return;
    try { map.setPaintProperty(id, prop, val); } catch { /* layer type mismatch in mock style */ }
  };

  paint('background', 'background-color', p.background);
  paint('water', 'fill-color', p.water);
  paint('waterway', 'line-color', p.waterway);
  paint('park', 'fill-color', p.park);
  paint('landcover_wood', 'fill-color', p.wood);
  paint('landuse_residential', 'fill-color', p.residential);
  paint('building', 'fill-color', p.building);
  paint('building', 'fill-outline-color', p.buildingOutline);
  paint('aeroway-area', 'fill-color', p.aerowayArea);
  paint('aeroway-runway', 'line-color', p.aerowayRunway);
  paint('aeroway-runway-casing', 'line-color', p.roadMajorCasing);
  paint('aeroway-taxiway', 'line-color', p.aerowayRunway);

  paint('highway_path', 'line-color', p.roadPath);
  paint('highway_minor', 'line-color', p.roadMinor);
  paint('road_area_pier', 'fill-color', p.roadMinor);
  paint('road_pier', 'line-color', p.roadMinor);
  paint('highway_major_casing', 'line-color', p.roadMajorCasing);
  paint('highway_major_inner', 'line-color', p.roadMajorInner);
  paint('highway_major_subtle', 'line-color', p.roadMajorSubtle);

  for (const id of ['highway_motorway_casing', 'highway_motorway_bridge_casing', 'tunnel_motorway_casing']) {
    paint(id, 'line-color', p.motorwayCasing);
  }
  for (const id of ['highway_motorway_inner', 'highway_motorway_bridge_inner', 'tunnel_motorway_inner']) {
    paint(id, 'line-color', p.motorwayInner);
  }
  paint('highway_motorway_subtle', 'line-color', p.motorwaySubtle);

  for (const id of ['railway', 'railway_dashline', 'railway_transit', 'railway_transit_dashline', 'railway_service', 'railway_service_dashline']) {
    paint(id, 'line-color', p.railway);
  }
  for (const id of ['boundary_3', 'boundary_2', 'boundary_disputed']) {
    paint(id, 'line-color', p.boundary);
  }

  for (const id of ['label_city', 'label_city_capital', 'label_town', 'label_state', 'label_country_1', 'label_country_2', 'label_country_3', 'airport']) {
    paint(id, 'text-color', p.textMajor);
    paint(id, 'text-halo-color', p.textHalo);
  }
  for (const id of ['label_village', 'label_other', 'highway-name-major', 'highway-name-minor', 'highway-name-path']) {
    paint(id, 'text-color', p.textMinor);
    paint(id, 'text-halo-color', p.textHalo);
  }
  for (const id of ['waterway_line_label', 'water_name_point_label', 'water_name_line_label']) {
    paint(id, 'text-color', p.textWater);
    paint(id, 'text-halo-color', p.textWaterHalo);
  }

  const statusColor = ['match', ['get', 'status'], 'warn', p.warn, 'fine', p.fine, 'build', p.build, p.other];
  paint('city-fill', 'fill-color', p.cityFill);
  paint('city-fill', 'fill-opacity', p.cityFillOpacity);
  paint('city-halo', 'line-color', p.cityHalo);
  paint('city-halo', 'line-opacity', p.cityHaloOpacity);
  paint('city-line', 'line-color', p.cityLine);
  paint('city-line', 'line-opacity', p.cityLineOpacity);
  paint('corridors', 'fill-color', statusColor);
  paint('corridors-line', 'line-color', statusColor);
  paint('radius-fill', 'fill-color', p.radiusFill);
  paint('radius-fill', 'fill-opacity', p.radiusFillOpacity);
  paint('radius-line', 'line-color', p.radiusLine);
  paint('trip-alt-line', 'line-color', p.tripAlt);
  paint('trip-case', 'line-color', p.tripCase);
  paint('trip-line', 'line-color', p.tripLine);
  paint('trip-hits-case', 'line-color', p.tripHitCase);
  paint('trip-hits-line', 'line-color', statusColor);
}

/* ---------- Inline SVG editorial illustrations (zero inline style attributes) ---------- */

/**
 * Mid-century California lithograph frieze for the overview panel:
 * Hollywood Hills, Griffith silhouette, LA palms, perspective boulevard & sun aperture.
 */
export function skylineSVG() {
  return `
    <figure class="frieze wide-only" aria-hidden="true">
      <svg class="frieze__svg" viewBox="0 0 364 78" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="la-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" class="frieze__sky-top"/>
            <stop offset="100%" class="frieze__sky-bot"/>
          </linearGradient>
          <clipPath id="la-clip">
            <rect x="0" y="0" width="364" height="78" rx="9"/>
          </clipPath>
        </defs>
        <g clip-path="url(#la-clip)">
          <rect x="0" y="0" width="364" height="78" fill="url(#la-sky)"/>
          <g class="frieze__stars">
            <circle cx="32" cy="14" r="0.9"/>
            <circle cx="76" cy="22" r="0.7"/>
            <circle cx="118" cy="11" r="1.0"/>
            <circle cx="164" cy="18" r="0.7"/>
            <circle cx="212" cy="12" r="0.9"/>
            <circle cx="312" cy="14" r="0.8"/>
            <circle cx="342" cy="24" r="0.7"/>
          </g>
          <g class="frieze__aperture">
            <circle cx="274" cy="40" r="31" class="frieze__ring frieze__ring--outer"/>
            <circle cx="274" cy="40" r="23" class="frieze__ring frieze__ring--mid"/>
            <circle cx="274" cy="40" r="15.5" class="frieze__sun"/>
          </g>
          <path class="frieze__hill-far" d="M0 58 Q38 35 84 44 T178 40 Q222 30 264 43 T364 38 L364 78 L0 78 Z"/>
          <path class="frieze__hill-near" d="M0 64 Q48 48 96 55 Q138 43 184 54 Q238 46 286 58 Q324 50 364 56 L364 78 L0 78 Z"/>
          <g class="frieze__observatory">
            <path d="M133 47 L133 43 Q138 39 143 43 L143 47 Z"/>
            <rect x="129" y="46.5" width="18" height="2.5"/>
          </g>
          <path class="frieze__road" d="M174 78 L244 55 L254 55 L230 78 Z"/>
          <path class="frieze__road-dash" d="M204 78 L249 55"/>
          <g class="frieze__palms">
            <path class="frieze__trunk" d="M36 78 Q39 54 35 34"/>
            <path class="frieze__frond" d="M35 34 Q22 30 16 37 M35 34 Q25 24 19 25 M35 34 Q35 22 41 21 M35 34 Q46 27 52 33 M35 34 Q45 35 48 42"/>
            <path class="frieze__trunk" d="M62 78 Q60 60 64 43"/>
            <path class="frieze__frond" d="M64 43 Q54 40 49 45 M64 43 Q57 35 52 36 M64 43 Q66 34 72 34 M64 43 Q74 39 78 44"/>
            <path class="frieze__trunk" d="M324 78 Q321 56 326 37"/>
            <path class="frieze__frond" d="M326 37 Q314 34 309 40 M326 37 Q318 28 312 29 M326 37 Q329 26 335 26 M326 37 Q337 31 342 37 M326 37 Q335 39 338 45"/>
          </g>
          <line x1="0" y1="77.5" x2="364" y2="77.5" class="frieze__baseline"/>
        </g>
      </svg>
      <figcaption class="frieze__tag">LOS ANGELES BASIN · 34°03′N 118°15′W</figcaption>
    </figure>`;
}

/**
 * Proportional status composition bar rendered as pure inline SVG (CSP-safe, zero inline styles).
 * `groups` is the output of `tally(cameras)`.
 */
export function meterSVG(groups, total) {
  if (!total || !groups.length) return '';
  const width = 360;
  const gap = groups.length > 1 ? 3 : 0;
  const usable = width - gap * (groups.length - 1);
  let x = 0;
  const rects = groups.map(({ st, n }, idx) => {
    const rawW = (n / total) * usable;
    const w = idx === groups.length - 1 ? Math.max(4, width - x) : Math.max(4, Math.round(rawW * 10) / 10);
    const seg = `<rect x="${x.toFixed(1)}" y="0" width="${w.toFixed(1)}" height="7" rx="3.5" class="meter__seg meter__seg--${st.key}"/>`;
    x += w + gap;
    return seg;
  }).join('');
  return `<svg class="meter" viewBox="0 0 ${width} 7" preserveAspectRatio="none" aria-hidden="true">${rects}</svg>`;
}

/**
 * Visual speed enforcement caliper gauge for the camera detail view.
 * Illustrates the posted limit, the 11 mph grace buffer, and the fine escalation tiers.
 */
export function speedGaugeSVG(limit, limitOther, statusKey) {
  if (limit == null) return '';
  const lo = Math.max(15, limit - 5);
  const hi = Math.max(limit + 34, 70);
  const span = hi - lo;
  const px = (v) => Math.max(0, Math.min(340, ((v - lo) / span) * 340));
  const xLimit = px(limit);
  const xWarn = px(limit + 11);
  const xTier2 = px(limit + 16);
  const xTier3 = px(limit + 26);
  const labelLimit = limitOther ? `${limit}/${limitOther}` : `${limit}`;
  const labelTrigger = limitOther ? `${limit + 11}/${limitOther + 11}` : `${limit + 11}`;
  return `
    <div class="gauge" data-status="${statusKey}" aria-hidden="true">
      <div class="gauge__head">
        <span>Enforcement threshold</span>
        <span class="gauge__trigger">Tickets at ${labelTrigger} mph</span>
      </div>
      <svg class="gauge__svg" viewBox="0 0 340 42">
        <rect x="0" y="12" width="${xLimit.toFixed(1)}" height="8" rx="4" class="gauge__safe"/>
        <rect x="${xLimit.toFixed(1)}" y="12" width="${Math.max(2, xWarn - xLimit).toFixed(1)}" height="8" class="gauge__buffer"/>
        <rect x="${xWarn.toFixed(1)}" y="12" width="${Math.max(2, xTier2 - xWarn).toFixed(1)}" height="8" class="gauge__t1"/>
        <rect x="${xTier2.toFixed(1)}" y="12" width="${Math.max(2, xTier3 - xTier2).toFixed(1)}" height="8" class="gauge__t2"/>
        <rect x="${xTier3.toFixed(1)}" y="12" width="${Math.max(2, 340 - xTier3).toFixed(1)}" height="8" rx="4" class="gauge__t3"/>
        <line x1="${xLimit.toFixed(1)}" y1="6" x2="${xLimit.toFixed(1)}" y2="24" class="gauge__pin"/>
        <circle cx="${xWarn.toFixed(1)}" cy="16" r="4.5" class="gauge__dot"/>
        <text x="${Math.max(18, xLimit).toFixed(1)}" y="38" text-anchor="middle" class="gauge__lbl">${labelLimit} limit</text>
        <text x="${Math.min(268, Math.max(xLimit + 48, xWarn)).toFixed(1)}" y="38" text-anchor="middle" class="gauge__lbl gauge__lbl--hot">+11 · $50</text>
        <text x="${Math.min(308, Math.max(xWarn + 54, xTier3)).toFixed(1)}" y="38" text-anchor="start" class="gauge__lbl">$200+</text>
      </svg>
    </div>`;
}

/* ---------- Live procedural cartographic canvas ---------- */

function statusRGB(key, c) {
  if (key === 'fine') return c.fine;
  if (key === 'warn') return c.warn;
  if (key === 'build') return c.build;
  return c.ink;
}

/**
 * Mounts a synchronized 2D art canvas over MapLibre's WebGL canvas (underneath markers and UI).
 * Draws:
 *  - subtle cartographic registration crop-marks on desktop
 *  - serene breathing camera-shutter radar ripples on active cameras
 *  - Leica-style optical viewfinder reticle on hovered or selected camera
 *  - surveyor compass rose ticks + radial sightlines around searched addresses
 *  - long-exposure traffic light comets flowing along active drive routes
 */
export function createArtLayer(map, getContext) {
  const container = map.getContainer();
  const canvasHost = container.querySelector('.maplibregl-canvas-container') || container;
  const canvas = document.createElement('canvas');
  canvas.className = 'art-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const mapCanvas = canvasHost.querySelector('.maplibregl-canvas');
  if (mapCanvas) mapCanvas.after(canvas);
  else canvasHost.prepend(canvas);

  const ctx = canvas.getContext('2d');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let dpr = 1;
  let raf = 0;
  let running = false;
  let cachedRouteKey = '';
  let cachedRoutePts = [];
  let cachedRouteLen = 0;
  let cachedHitPts = [];
  let dirty = true;

  function resize() {
    const r = container.getBoundingClientRect();
    width = Math.max(1, Math.round(r.width));
    height = Math.max(1, Math.round(r.height));
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    dirty = true;
  }

  function invalidateRoute() {
    cachedRouteKey = '';
    dirty = true;
  }

  function buildProjectedRoute(route, camerasByOid) {
    const c = map.getCenter();
    const key = `${route.coords.length}:${route.miles}:${c.lng.toFixed(5)}:${c.lat.toFixed(5)}:${map.getZoom().toFixed(3)}:${width}x${height}`;
    if (key === cachedRouteKey) return;
    cachedRouteKey = key;
    const step = Math.max(1, Math.floor(route.coords.length / 180));
    const pts = [];
    let total = 0;
    for (let i = 0; i < route.coords.length; i += step) {
      const p = map.project(route.coords[i]);
      if (pts.length) total += Math.hypot(p.x - pts.at(-1).x, p.y - pts.at(-1).y);
      pts.push({ x: p.x, y: p.y, d: total });
    }
    const lastCoord = route.coords.at(-1);
    const lastP = map.project(lastCoord);
    if (!pts.length || Math.hypot(lastP.x - pts.at(-1).x, lastP.y - pts.at(-1).y) > 1) {
      if (pts.length) total += Math.hypot(lastP.x - pts.at(-1).x, lastP.y - pts.at(-1).y);
      pts.push({ x: lastP.x, y: lastP.y, d: total });
    }
    cachedRoutePts = pts;
    cachedRouteLen = total;
    cachedHitPts = (route.hits ?? []).map((h) => {
      const cam = camerasByOid.get(h.oid);
      if (!cam) return null;
      const p = map.project([cam.lon, cam.lat]);
      return { x: p.x, y: p.y, key: statusOf(cam.status).key };
    }).filter(Boolean);
  }

  function pointAtDistance(pts, dist) {
    if (!pts.length) return null;
    if (dist <= 0) return pts[0];
    if (dist >= pts.at(-1).d) return pts.at(-1);
    let lo = 0;
    let hi = pts.length - 1;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (pts[mid].d <= dist) lo = mid;
      else hi = mid;
    }
    const a = pts[lo];
    const b = pts[hi];
    const seg = b.d - a.d || 1;
    const t = (dist - a.d) / seg;
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
  }

  function drawCropMarks(c, padLeft) {
    if (width < 720 || height < 480) return;
    const m = 12;
    const left = Math.min(width - 140, Math.max(m, padLeft - 24));
    const right = width - m;
    const top = m;
    const bottom = height - m;
    const arm = 10;
    ctx.strokeStyle = `rgba(${c.ink}, 0.22)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    // Top-left of open map frame & bottom-left
    ctx.moveTo(left, top + arm); ctx.lineTo(left, top); ctx.lineTo(left + arm, top);
    ctx.moveTo(left, bottom - arm); ctx.lineTo(left, bottom); ctx.lineTo(left + arm, bottom);
    // Right edge subtle registration ticks
    const midY = Math.round(height / 2);
    ctx.moveTo(right - 7, midY); ctx.lineTo(right, midY);
    ctx.moveTo(right - 4, midY - 40); ctx.lineTo(right, midY - 40);
    ctx.moveTo(right - 4, midY + 40); ctx.lineTo(right, midY + 40);
    ctx.stroke();
  }

  function drawCompassRing(origin, radiusMi, c, time) {
    const ring = circle(origin.lat, origin.lon, radiusMi, 72).geometry.coordinates[0];
    const center = map.project([origin.lon, origin.lat]);
    const north = map.project(ring[18]);
    const east = map.project(ring[0]);
    const rx = Math.abs(east.x - center.x);
    const ry = Math.abs(north.y - center.y);
    if (rx < 28 || rx > width * 2.5) return;

    ctx.save();
    // Fine architectural compass ticks around the search perimeter
    const steps = 72;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      const isCardinal = i % 18 === 0;
      const isMajor = i % 6 === 0;
      const tick = isCardinal ? 9 : isMajor ? 5 : 2.5;
      const x1 = center.x + cos * rx;
      const y1 = center.y + sin * ry;
      const x2 = center.x + cos * (rx + tick);
      const y2 = center.y + sin * (ry + tick);
      if (x1 < -20 || x1 > width + 20 || y1 < -20 || y1 > height + 20) continue;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = `rgba(${c.guide}, ${isCardinal ? 0.62 : isMajor ? 0.34 : 0.18})`;
      ctx.lineWidth = isCardinal ? 1.5 : 1;
      ctx.stroke();
    }

    // Subtle engraved N / E / S / W cardinal letters
    if (rx > 54) {
      ctx.font = '700 10px "Overpass", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = `rgba(${c.guide}, 0.72)`;
      const cardinals = [
        ['N', center.x, center.y - ry - 17],
        ['E', center.x + rx + 16, center.y],
        ['S', center.x, center.y + ry + 17],
        ['W', center.x - rx - 16, center.y],
      ];
      for (const [letter, lx, ly] of cardinals) {
        if (lx > 12 && lx < width - 12 && ly > 12 && ly < height - 12) {
          ctx.fillText(letter, lx, ly);
        }
      }
    }

    // Gentle expanding radar sweep ring from the address pin
    if (!reduceMotion.matches) {
      const phase = (time * 0.22) % 1;
      const sweepR = 14 + phase * Math.min(rx * 0.45, 72);
      ctx.beginPath();
      ctx.arc(center.x, center.y, sweepR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${c.guide}, ${(1 - phase) * 0.28})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSightlines(origin, nearCams, hoveredOid, selectedOid, c, time) {
    if (!nearCams.length) return;
    const o = map.project([origin.lon, origin.lat]);
    ctx.save();
    const subset = nearCams.slice(0, 18);
    for (const cam of subset) {
      const isFocus = cam.oid === hoveredOid || cam.oid === selectedOid;
      const p = map.project([cam.lon, cam.lat]);
      if ((p.x < -30 || p.x > width + 30 || p.y < -30 || p.y > height + 30) && !isFocus) continue;
      const mx = (o.x + p.x) / 2;
      const my = (o.y + p.y) / 2;
      const dx = p.x - o.x;
      const dy = p.y - o.y;
      const distPx = Math.hypot(dx, dy);
      if (distPx < 14) continue;
      const bend = Math.min(26, distPx * 0.12);
      const cx = mx - (dy / distPx) * bend;
      const cy = my + (dx / distPx) * bend;
      const rgb = statusRGB(statusOf(cam.status).key, c);

      ctx.beginPath();
      ctx.moveTo(o.x, o.y);
      ctx.quadraticCurveTo(cx, cy, p.x, p.y);
      if (isFocus) {
        ctx.setLineDash([5, 4]);
        ctx.lineDashOffset = reduceMotion.matches ? 0 : -time * 24;
        ctx.strokeStyle = `rgba(${rgb}, 0.82)`;
        ctx.lineWidth = 2;
        ctx.stroke();
        // Editorial distance pill at the midpoint of the active sightline arc
        if (Number.isFinite(cam.dist) && distPx > 68) {
          const midX = 0.25 * o.x + 0.5 * cx + 0.25 * p.x;
          const midY = 0.25 * o.y + 0.5 * cy + 0.25 * p.y;
          const tag = formatMiles(cam.dist);
          if (tag && midX > 28 && midX < width - 28 && midY > 20 && midY < height - 20) {
            ctx.setLineDash([]);
            ctx.font = '700 11px "Overpass", sans-serif';
            const tw = ctx.measureText(tag).width;
            const pw = tw + 14;
            const ph = 20;
            const px = midX - pw / 2;
            const py = midY - ph / 2;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(px, py, pw, ph, 99);
            else ctx.rect(px, py, pw, ph);
            ctx.fillStyle = `rgba(${c.paper}, 0.94)`;
            ctx.fill();
            ctx.strokeStyle = `rgba(${rgb}, 0.72)`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
            ctx.fillStyle = `rgba(${c.ink}, 0.95)`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(tag, midX, midY + 1);
          }
        }
      } else {
        ctx.setLineDash([2, 4]);
        ctx.lineDashOffset = 0;
        ctx.strokeStyle = `rgba(${c.guide}, 0.17)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawReticle(cam, c, time, strong) {
    const p = map.project([cam.lon, cam.lat]);
    if (p.x < -50 || p.x > width + 50 || p.y < -50 || p.y > height + 50) return;
    const stKey = statusOf(cam.status).key;
    const rgb = statusRGB(stKey, c);
    const pulse = reduceMotion.matches ? 0.5 : (Math.sin(time * 3.4) + 1) / 2;
    const baseR = strong ? 31 : 25;
    const r = baseR + pulse * 3;

    ctx.save();
    // Soft luminous radial spotlight behind the camera sign
    const grad = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, r + 16);
    grad.addColorStop(0, `rgba(${rgb}, ${strong ? 0.28 : 0.2})`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r + 16, 0, Math.PI * 2);
    ctx.fill();

    // Dashed rangefinder ring
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = `rgba(${rgb}, ${strong ? 0.7 : 0.55})`;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.setLineDash([]);

    // Four Leica-style optical viewfinder corner brackets
    const b = r + 5;
    const arm = 7;
    ctx.strokeStyle = `rgba(${c.ink}, ${strong ? 0.78 : 0.55})`;
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    // Top-left
    ctx.moveTo(p.x - b, p.y - b + arm); ctx.lineTo(p.x - b, p.y - b); ctx.lineTo(p.x - b + arm, p.y - b);
    // Top-right
    ctx.moveTo(p.x + b - arm, p.y - b); ctx.lineTo(p.x + b, p.y - b); ctx.lineTo(p.x + b, p.y - b + arm);
    // Bottom-right
    ctx.moveTo(p.x + b, p.y + b - arm); ctx.lineTo(p.x + b, p.y + b); ctx.lineTo(p.x + b - arm, p.y + b);
    // Bottom-left
    ctx.moveTo(p.x - b + arm, p.y + b); ctx.lineTo(p.x - b, p.y + b); ctx.lineTo(p.x - b, p.y + b - arm);
    ctx.stroke();
    ctx.restore();
  }

  function drawActivePulses(cameras, hasRoute, tripOids, c, time) {
    const zoom = map.getZoom();
    const maxR = Math.max(15, Math.min(30, (zoom - 8) * 4.5));
    ctx.save();
    for (const cam of cameras) {
      const stKey = statusOf(cam.status).key;
      if (stKey !== 'warn' && stKey !== 'fine') continue;
      if (hasRoute && !tripOids.has(cam.oid)) continue;
      const p = map.project([cam.lon, cam.lat]);
      if (p.x < -36 || p.x > width + 36 || p.y < -36 || p.y > height + 36) continue;
      const rgb = statusRGB(stKey, c);

      // Soft nocturnal/sunset atmospheric beacon glow
      if (c.glowBoost > 0) {
        const glowR = maxR * (0.9 + c.glowBoost * 0.45);
        const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, glowR);
        grad.addColorStop(0, `rgba(${rgb}, ${0.26 * c.glowBoost})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Serene staggered shutter/radar ripple
      const phase = reduceMotion.matches ? 0.35 : ((time * 0.24 + (Number(cam.oid) || 1) * 0.173) % 1);
      const r = 6 + phase * maxR;
      const alpha = (1 - phase) * (1 - phase) * (c.glowBoost > 0.5 ? 0.5 : 0.36);
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawDriveComets(route, camerasByOid, c, time) {
    if (!route?.coords?.length) return;
    buildProjectedRoute(route, camerasByOid);
    if (cachedRoutePts.length < 2 || cachedRouteLen < 24) return;
    if (reduceMotion.matches) return;

    const cometCount = Math.max(2, Math.min(5, Math.round(cachedRouteLen / 220)));
    const speedPxPerSec = 95;
    const tailLen = Math.min(72, cachedRouteLen * 0.18);
    const steps = 14;

    ctx.save();
    ctx.lineCap = 'round';
    for (let k = 0; k < cometCount; k++) {
      const headDist = ((time * speedPxPerSec) + (k / cometCount) * cachedRouteLen) % cachedRouteLen;
      const head = pointAtDistance(cachedRoutePts, headDist);
      if (!head) continue;

      // Flare amber/crimson if comet is gliding through a camera hit corridor
      let rgb = c.guide;
      for (const h of cachedHitPts) {
        if (Math.hypot(head.x - h.x, head.y - h.y) < 34) {
          rgb = statusRGB(h.key, c);
          break;
        }
      }

      for (let s = 0; s < steps; s++) {
        const d0 = Math.max(0, headDist - ((s + 1) / steps) * tailLen);
        const d1 = Math.max(0, headDist - (s / steps) * tailLen);
        if (d1 <= d0) continue;
        const a = pointAtDistance(cachedRoutePts, d0);
        const b = pointAtDistance(cachedRoutePts, d1);
        const fade = 1 - s / steps;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(${rgb}, ${(fade * fade * 0.72).toFixed(3)})`;
        ctx.lineWidth = 1.5 + fade * 3.5;
        ctx.stroke();
      }

      // Bright headlight tip
      ctx.beginPath();
      ctx.arc(head.x, head.y, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${c.cometCore}, 0.95)`;
      ctx.fill();
    }
    ctx.restore();
  }

  function renderFrame(now) {
    raf = 0;
    if (!ctx || !width || !height) return;
    const info = getContext();
    const ed = EDITIONS[info.edition] ?? EDITIONS.atlas;
    const c = ed.canvas;
    const time = now / 1000;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    drawCropMarks(c, info.padLeft);

    const hasRoute = info.mode === 'trip' && Boolean(info.pickedRoute);
    if (info.mode === 'near' && info.origin && !info.farAway) {
      drawCompassRing(info.origin, info.radius, c, time);
      drawSightlines(info.origin, info.nearCameras, info.hoveredOid, info.selectedOid, c, time);
    }

    drawActivePulses(info.cameras, hasRoute, info.tripOids, c, time);

    if (hasRoute) {
      drawDriveComets(info.pickedRoute, info.camerasByOid, c, time);
    }

    if (info.hoveredCam && info.hoveredOid !== info.selectedOid) {
      drawReticle(info.hoveredCam, c, time, false);
    }
    if (info.selectedCam) {
      drawReticle(info.selectedCam, c, time, true);
    }

    dirty = false;
    if (running && !reduceMotion.matches && !document.hidden) {
      raf = requestAnimationFrame(renderFrame);
    }
  }

  function kick() {
    dirty = true;
    if (!raf) raf = requestAnimationFrame(renderFrame);
  }

  function start() {
    running = true;
    resize();
    kick();
  }

  function stop() {
    running = false;
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  map.on('move', () => { invalidateRoute(); kick(); });
  map.on('resize', () => { resize(); invalidateRoute(); kick(); });
  if ('ResizeObserver' in window) new ResizeObserver(() => { resize(); kick(); }).observe(container);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    else if (running) kick();
  });
  reduceMotion.addEventListener?.('change', kick);

  return { start, stop, kick, invalidateRoute };
}
