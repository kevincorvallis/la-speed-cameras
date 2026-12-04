// Artistic cartography, curated California print editions, and live procedural map choreography.
// Pure ES module, zero dependencies, CSP-clean (no inline styles or external hosts).

import { statusOf, circle, formatMiles } from './lib.js';

export const EDITION_KEY = 'la-speed-cams:edition:v1';
export const EDITION_ORDER = ['atlas', 'sunset', 'noir'];

export const EDITIONS = {
  atlas: {
    id: 'atlas',
    label: 'Atlas',
    stamp: 'PACIFIC LITHO · DAYLIGHT',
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
      waterInk: '53, 97, 109',
      paper: '252, 249, 241',
      cometCore: '255, 252, 242',
      glowBoost: 0,
    },
  },
  sunset: {
    id: 'sunset',
    label: 'Sunset',
    stamp: 'GOLDEN HOUR · MULHOLLAND',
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
      waterInk: '255, 226, 186',
      paper: '253, 245, 234',
      cometCore: '255, 244, 226',
      glowBoost: 0.22,
    },
  },
  noir: {
    id: 'noir',
    label: 'Noir',
    stamp: 'NOCTURNE · AFTER MIDNIGHT',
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
      waterInk: '185, 210, 236',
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
 * Living mid-century California lithograph frieze for the overview panel:
 * Hollywood Hills, Griffith Observatory with night beacon, swaying LA palms,
 * drifting coastal clouds, twinkling stars, perspective boulevard with cruising
 * headlight spark, and a tiny roadside speed camera pole that glints softly.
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
          <g class="frieze__clouds">
            <path class="frieze__cloud frieze__cloud--a" d="M18 22 H62 Q68 22 68 18 Q68 14 60 14 Q57 9 48 9 Q40 9 37 14 H22 Q16 14 16 18 Q16 22 18 22 Z"/>
            <path class="frieze__cloud frieze__cloud--b" d="M188 18 H222 Q226 18 226 15 Q226 12 220 12 Q217 8 210 8 Q203 8 201 12 H190 Q186 12 186 15 Q186 18 188 18 Z"/>
          </g>
          <g class="frieze__stars">
            <circle cx="32" cy="14" r="0.95" class="frieze__star frieze__star--1"/>
            <circle cx="76" cy="22" r="0.75" class="frieze__star frieze__star--2"/>
            <circle cx="118" cy="11" r="1.05" class="frieze__star frieze__star--3"/>
            <circle cx="164" cy="18" r="0.75" class="frieze__star frieze__star--1"/>
            <circle cx="212" cy="12" r="0.95" class="frieze__star frieze__star--2"/>
            <circle cx="312" cy="14" r="0.85" class="frieze__star frieze__star--3"/>
            <circle cx="342" cy="24" r="0.75" class="frieze__star frieze__star--1"/>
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
            <circle cx="138" cy="40.5" r="1.4" class="frieze__beacon"/>
          </g>
          <path class="frieze__road" d="M174 78 L244 55 L254 55 L230 78 Z"/>
          <path class="frieze__road-dash" d="M204 78 L249 55"/>
          <circle cx="218" cy="71" r="2.1" class="frieze__car"/>
          <g class="frieze__cam-pole">
            <line x1="256" y1="69" x2="256" y2="57" class="frieze__pole-shaft"/>
            <rect x="252.5" y="55" width="5" height="3.2" rx="0.8" class="frieze__pole-head"/>
            <circle cx="253" cy="56.6" r="5" class="frieze__flash"/>
          </g>
          <g class="frieze__palms">
            <path class="frieze__trunk" d="M36 78 Q39 54 35 34"/>
            <g class="frieze__crown frieze__crown--a">
              <path class="frieze__frond" d="M35 34 Q22 30 16 37 M35 34 Q25 24 19 25 M35 34 Q35 22 41 21 M35 34 Q46 27 52 33 M35 34 Q45 35 48 42"/>
            </g>
            <path class="frieze__trunk" d="M62 78 Q60 60 64 43"/>
            <g class="frieze__crown frieze__crown--b">
              <path class="frieze__frond" d="M64 43 Q54 40 49 45 M64 43 Q57 35 52 36 M64 43 Q66 34 72 34 M64 43 Q74 39 78 44"/>
            </g>
            <path class="frieze__trunk" d="M324 78 Q321 56 326 37"/>
            <g class="frieze__crown frieze__crown--c">
              <path class="frieze__frond" d="M326 37 Q314 34 309 40 M326 37 Q318 28 312 29 M326 37 Q329 26 335 26 M326 37 Q337 31 342 37 M326 37 Q335 39 338 45"/>
            </g>
          </g>
          <line x1="0" y1="77.5" x2="364" y2="77.5" class="frieze__baseline"/>
        </g>
      </svg>
      <figcaption class="frieze__tag">LOS ANGELES BASIN · 34°03′N 118°15′W</figcaption>
    </figure>`;
}

/**
 * Proportional status composition bar rendered as pure inline SVG (CSP-safe, zero inline styles).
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
 * Animated speed enforcement caliper gauge for the camera detail view.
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
        <g class="gauge__bars">
          <rect x="0" y="12" width="${xLimit.toFixed(1)}" height="8" rx="4" class="gauge__safe"/>
          <rect x="${xLimit.toFixed(1)}" y="12" width="${Math.max(2, xWarn - xLimit).toFixed(1)}" height="8" class="gauge__buffer"/>
          <rect x="${xWarn.toFixed(1)}" y="12" width="${Math.max(2, xTier2 - xWarn).toFixed(1)}" height="8" class="gauge__t1"/>
          <rect x="${xTier2.toFixed(1)}" y="12" width="${Math.max(2, xTier3 - xTier2).toFixed(1)}" height="8" class="gauge__t2"/>
          <rect x="${xTier3.toFixed(1)}" y="12" width="${Math.max(2, 340 - xTier3).toFixed(1)}" height="8" rx="4" class="gauge__t3"/>
        </g>
        <line x1="${xLimit.toFixed(1)}" y1="6" x2="${xLimit.toFixed(1)}" y2="24" class="gauge__pin"/>
        <circle cx="${xWarn.toFixed(1)}" cy="16" r="8" class="gauge__pulse"/>
        <circle cx="${xWarn.toFixed(1)}" cy="16" r="4.5" class="gauge__dot"/>
        <text x="${Math.max(18, xLimit).toFixed(1)}" y="38" text-anchor="middle" class="gauge__lbl">${labelLimit} limit</text>
        <text x="${Math.min(268, Math.max(xLimit + 48, xWarn)).toFixed(1)}" y="38" text-anchor="middle" class="gauge__lbl gauge__lbl--hot">+11 · $50</text>
        <text x="${Math.min(308, Math.max(xWarn + 54, xTier3)).toFixed(1)}" y="38" text-anchor="start" class="gauge__lbl">$200+</text>
      </svg>
    </div>`;
}

/* ---------- Live procedural cartographic canvas ---------- */

// Fixed coordinates in Santa Monica Bay & San Pedro Bay for subtle ocean texture glyphs.
const PACIFIC_WAVES = [
  [-118.62, 33.97], [-118.54, 33.91], [-118.67, 33.89], [-118.49, 33.83],
  [-118.58, 33.79], [-118.45, 33.72], [-118.35, 33.68], [-118.74, 33.99],
  [-118.51, 33.98], [-118.61, 33.84], [-118.41, 33.66], [-118.23, 33.69],
];

// Deterministic warm golden-hour floating motes (normalized viewport fractions).
const SUNSET_MOTES = Array.from({ length: 14 }, (_, i) => ({
  x: ((i * 0.293 + 0.14) % 0.88) + 0.06,
  y: ((i * 0.417 + 0.09) % 0.84) + 0.08,
  r: 1.3 + (i % 3) * 0.75,
  vx: 0.004 + (i % 4) * 0.0018,
  vy: -0.002 - (i % 3) * 0.0012,
  phase: i * 1.13,
}));

function statusRGB(key, c) {
  if (key === 'fine') return c.fine;
  if (key === 'warn') return c.warn;
  if (key === 'build') return c.build;
  return c.ink;
}

/**
 * Mounts a synchronized 2D art canvas over MapLibre's WebGL canvas (underneath markers and UI).
 * Supports ambient LA atmosphere, camera shutter bursts, edition iris wipes, compass rose,
 * sightline arcs with midpoint distance pills, Leica viewfinder lock-in, ambient drive comets,
 * and interactive guided drive cruise previews.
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

  // Route screen-space cache
  let cachedRouteKey = '';
  let cachedRoutePts = [];
  let cachedRouteLen = 0;
  let cachedHitPts = [];
  let routeRevealStart = 0;
  let lastRouteIdentity = '';

  // Reticle focus-snap transition tracking
  let lastReticleKey = '';
  let reticleLockStart = 0;

  // One-shot cinematic particle/burst queues
  const shutters = []; // { lon, lat, statusKey, start }
  const originPings = []; // { lon, lat, start }
  let editionWave = null; // { x, y, start, rgb }

  // Interactive guided drive cruiser simulation
  let preview = null; // { start, duration, lastHitIdx, onProgress, onDone }

  function resize() {
    const r = container.getBoundingClientRect();
    width = Math.max(1, Math.round(r.width));
    height = Math.max(1, Math.round(r.height));
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }

  function invalidateRoute() {
    cachedRouteKey = '';
  }

  function triggerShutter(lon, lat, statusKey = 'warn') {
    if (reduceMotion.matches) return;
    shutters.push({ lon, lat, statusKey, start: performance.now() });
    if (shutters.length > 8) shutters.shift();
    kick();
  }

  function triggerOriginPing(lon, lat) {
    if (reduceMotion.matches) return;
    originPings.push({ lon, lat, start: performance.now() });
    if (originPings.length > 3) originPings.shift();
    kick();
  }

  function triggerEditionWave(x, y, editionId) {
    if (reduceMotion.matches) return;
    const ed = EDITIONS[editionId] ?? EDITIONS.atlas;
    editionWave = {
      x: Number.isFinite(x) ? x : width - 90,
      y: Number.isFinite(y) ? y : 32,
      start: performance.now(),
      rgb: ed.canvas.accent,
      guide: ed.canvas.guide,
    };
    kick();
  }

  function stopDrivePreview({ notify = false } = {}) {
    if (!preview) return;
    const done = preview.onDone;
    preview = null;
    if (notify && done) done();
    kick();
  }

  function startDrivePreview({ onProgress = null, onDone = null } = {}) {
    stopDrivePreview({ notify: false });
    if (reduceMotion.matches) {
      if (onDone) onDone();
      return;
    }
    preview = {
      start: performance.now(),
      duration: 6400,
      firedHits: new Set(),
      activeOid: null,
      onProgress,
      onDone,
    };
    kick();
  }

  function isPreviewing() {
    return Boolean(preview);
  }

  function buildProjectedRoute(route, camerasByOid) {
    const c = map.getCenter();
    const id = `${route.kind}:${route.miles}:${route.coords.length}`;
    if (id !== lastRouteIdentity) {
      lastRouteIdentity = id;
      routeRevealStart = performance.now();
    }
    const key = `${id}:${c.lng.toFixed(5)}:${c.lat.toFixed(5)}:${map.getZoom().toFixed(3)}:${width}x${height}`;
    if (key === cachedRouteKey) return;
    cachedRouteKey = key;
    const step = Math.max(1, Math.floor(route.coords.length / 200));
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
      // Find closest route screen-distance along polyline for synchronized cruiser triggers
      let bestDist = 0;
      let bestGap = Infinity;
      for (const rp of pts) {
        const g = Math.hypot(rp.x - p.x, rp.y - p.y);
        if (g < bestGap) { bestGap = g; bestDist = rp.d; }
      }
      return { oid: cam.oid, lon: cam.lon, lat: cam.lat, x: p.x, y: p.y, d: bestDist, key: statusOf(cam.status).key };
    }).filter(Boolean);
  }

  function pointAtDistance(pts, dist) {
    if (!pts.length) return null;
    if (dist <= 0) return { x: pts[0].x, y: pts[0].y, angle: pts.length > 1 ? Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x) : 0 };
    if (dist >= pts.at(-1).d) {
      const n = pts.length;
      const a = pts[Math.max(0, n - 2)];
      const b = pts[n - 1];
      return { x: b.x, y: b.y, angle: Math.atan2(b.y - a.y, b.x - a.x) };
    }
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
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      angle: Math.atan2(b.y - a.y, b.x - a.x),
    };
  }

  function drawAtmosphere(editionId, c, time) {
    ctx.save();
    const zoom = map.getZoom();

    // Subtle ocean craft over Santa Monica Bay & San Pedro Bay
    if (zoom <= 12.6) {
      for (let i = 0; i < PACIFIC_WAVES.length; i++) {
        const [lon, lat] = PACIFIC_WAVES[i];
        const p = map.project([lon, lat]);
        if (p.x < -30 || p.x > width + 30 || p.y < -20 || p.y > height + 20) continue;
        if (editionId === 'noir') {
          // Twinkling Pacific starlight reflections over dark ocean
          const twinkle = reduceMotion.matches ? 0.45 : 0.2 + 0.55 * ((Math.sin(time * 1.9 + i * 2.1) + 1) / 2);
          ctx.fillStyle = `rgba(${c.waterInk}, ${(twinkle * 0.65).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.15 + (i % 2) * 0.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Hand-engraved lithograph wave-crest glyphs drifting softly in the bay
          const drift = reduceMotion.matches ? 0 : Math.sin(time * 1.15 + i * 1.4) * 7;
          const x = p.x + drift;
          const y = p.y;
          ctx.strokeStyle = `rgba(${c.waterInk}, ${editionId === 'sunset' ? 0.38 : 0.42})`;
          ctx.lineWidth = 1.4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x - 14, y);
          ctx.quadraticCurveTo(x - 7, y - 3.8, x, y);
          ctx.quadraticCurveTo(x + 7, y + 3.8, x + 14, y);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(x - 8, y + 5.5);
          ctx.quadraticCurveTo(x - 2, y + 2.8, x + 4, y + 5.5);
          ctx.stroke();
        }
      }
    }

    // Golden-hour western horizon light wash & softly drifting sunlit motes
    if (editionId === 'sunset') {
      const wash = ctx.createRadialGradient(width * 0.18, height * 0.72, 20, width * 0.25, height * 0.68, Math.max(width, height) * 0.75);
      wash.addColorStop(0, 'rgba(255, 184, 108, 0.14)');
      wash.addColorStop(0.55, 'rgba(236, 135, 91, 0.05)');
      wash.addColorStop(1, 'rgba(236, 135, 91, 0)');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);

      if (!reduceMotion.matches) {
        for (const m of SUNSET_MOTES) {
          const mx = ((m.x + time * m.vx) % 1) * width;
          const my = (((m.y + time * m.vy) % 1) + 1) % 1 * height;
          const a = 0.1 + 0.1 * Math.sin(time * 1.3 + m.phase);
          ctx.fillStyle = `rgba(255, 218, 152, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(mx, my, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Subtle cinema vignette in Nocturne edition
    if (editionId === 'noir') {
      const vig = ctx.createRadialGradient(width * 0.56, height * 0.5, Math.min(width, height) * 0.28, width * 0.56, height * 0.5, Math.max(width, height) * 0.78);
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(1, 'rgba(3, 5, 10, 0.34)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.restore();
  }

  function drawCropMarksAndCompass(c, padLeft, time) {
    if (width < 720 || height < 480) return;
    const m = 12;
    const left = Math.min(width - 140, Math.max(m, padLeft - 24));
    const right = width - m;
    const top = m;
    const bottom = height - m;
    const arm = 10;

    ctx.save();
    ctx.strokeStyle = `rgba(${c.ink}, 0.22)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, top + arm); ctx.lineTo(left, top); ctx.lineTo(left + arm, top);
    ctx.moveTo(left, bottom - arm); ctx.lineTo(left, bottom); ctx.lineTo(left + arm, bottom);
    const midY = Math.round(height / 2);
    ctx.moveTo(right - 7, midY); ctx.lineTo(right, midY);
    ctx.moveTo(right - 4, midY - 40); ctx.lineTo(right, midY - 40);
    ctx.moveTo(right - 4, midY + 40); ctx.lineTo(right, midY + 40);
    ctx.stroke();

    // Engraved collector's compass medallion in the quiet open bottom-left corner
    if (width >= 960 && left < width - 260) {
      const cx = left + 30;
      const cy = bottom - 32;
      const wobble = reduceMotion.matches ? 0 : Math.sin(time * 1.4) * 0.08;
      ctx.beginPath();
      ctx.arc(cx, cy, 17, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${c.paper}, 0.72)`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${c.ink}, 0.42)`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 13.5, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${c.ink}, 0.2)`;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(wobble);
      // North pointer diamond
      ctx.fillStyle = `rgba(${c.guide}, 0.88)`;
      ctx.beginPath();
      ctx.moveTo(0, -12.5);
      ctx.lineTo(3.8, 0);
      ctx.lineTo(0, -2.6);
      ctx.lineTo(-3.8, 0);
      ctx.closePath();
      ctx.fill();
      // South pointer outline
      ctx.strokeStyle = `rgba(${c.ink}, 0.52)`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, 11.5);
      ctx.lineTo(3.2, 0);
      ctx.lineTo(-3.2, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      ctx.font = '800 9px "Overpass", sans-serif';
      ctx.fillStyle = `rgba(${c.ink}, 0.66)`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('N', cx, cy - 23);
    }
    ctx.restore();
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
      ctx.strokeStyle = `rgba(${c.guide}, ${isCardinal ? 0.64 : isMajor ? 0.36 : 0.19})`;
      ctx.lineWidth = isCardinal ? 1.5 : 1;
      ctx.stroke();
    }

    if (rx > 54) {
      ctx.font = '700 10px "Overpass", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = `rgba(${c.guide}, 0.74)`;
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
      const phase = (time * 0.24) % 1;
      const sweepR = 14 + phase * Math.min(rx * 0.48, 76);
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
        ctx.lineDashOffset = reduceMotion.matches ? 0 : -time * 28;
        ctx.strokeStyle = `rgba(${rgb}, 0.85)`;
        ctx.lineWidth = 2.1;
        ctx.stroke();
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

  function drawReticle(cam, c, now, time, strong) {
    const p = map.project([cam.lon, cam.lat]);
    if (p.x < -60 || p.x > width + 60 || p.y < -60 || p.y > height + 60) return;
    const key = `${cam.oid}:${strong ? 's' : 'h'}`;
    if (key !== lastReticleKey) {
      lastReticleKey = key;
      reticleLockStart = now;
    }
    const lockT = reduceMotion.matches ? 1 : Math.max(0, Math.min(1, (now - reticleLockStart) / 280));
    const snap = 1 - (1 - lockT) ** 3; // ease-out cubic snap-in

    const stKey = statusOf(cam.status).key;
    const rgb = statusRGB(stKey, c);
    const pulse = reduceMotion.matches ? 0.5 : (Math.sin(time * 3.6) + 1) / 2;
    const baseR = strong ? 32 : 25;
    const r = baseR + pulse * 2.8 + (1 - snap) * 14;

    ctx.save();
    const grad = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, r + 18);
    grad.addColorStop(0, `rgba(${rgb}, ${strong ? 0.3 : 0.2})`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r + 18, 0, Math.PI * 2);
    ctx.fill();

    // Visibly rotating dashed rangefinder ring
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(reduceMotion.matches ? 0 : time * 0.95);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.setLineDash([4, 4.5]);
    ctx.strokeStyle = `rgba(${rgb}, ${(strong ? 0.82 : 0.62) * snap})`;
    ctx.lineWidth = 1.65;
    ctx.stroke();
    ctx.restore();

    // Four Leica-style optical viewfinder corner brackets snapping into lock
    const b = r + 5;
    const arm = 7.5;
    ctx.strokeStyle = `rgba(${c.ink}, ${(strong ? 0.82 : 0.58) * snap})`;
    ctx.lineWidth = 1.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(p.x - b, p.y - b + arm); ctx.lineTo(p.x - b, p.y - b); ctx.lineTo(p.x - b + arm, p.y - b);
    ctx.moveTo(p.x + b - arm, p.y - b); ctx.lineTo(p.x + b, p.y - b); ctx.lineTo(p.x + b, p.y - b + arm);
    ctx.moveTo(p.x + b, p.y + b - arm); ctx.lineTo(p.x + b, p.y + b); ctx.lineTo(p.x + b - arm, p.y + b);
    ctx.moveTo(p.x - b + arm, p.y + b); ctx.lineTo(p.x - b, p.y + b); ctx.lineTo(p.x - b, p.y + b - arm);
    ctx.stroke();

    // Optical telemetry micro-stamp under locked camera
    if (strong && cam.limit != null && snap > 0.65 && p.y + b + 20 < height - 10) {
      const label = `${cam.limit} MPH · LOCKED`;
      ctx.font = '800 9.5px "Overpass", sans-serif';
      const tw = ctx.measureText(label).width;
      const pw = tw + 12;
      const ph = 17;
      const lx = p.x - pw / 2;
      const ly = p.y + b + 6;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(lx, ly, pw, ph, 4);
      else ctx.rect(lx, ly, pw, ph);
      ctx.fillStyle = `rgba(${c.paper}, 0.9)`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${rgb}, 0.55)`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = `rgba(${c.ink}, 0.9)`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, p.x, ly + ph / 2 + 0.5);
    }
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

      if (c.glowBoost > 0) {
        const breathe = reduceMotion.matches ? 1 : 0.88 + 0.16 * Math.sin(time * 2.1 + (Number(cam.oid) || 1));
        const glowR = maxR * (0.9 + c.glowBoost * 0.48) * breathe;
        const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, glowR);
        grad.addColorStop(0, `rgba(${rgb}, ${0.28 * c.glowBoost})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      const phase = reduceMotion.matches ? 0.35 : ((time * 0.24 + (Number(cam.oid) || 1) * 0.173) % 1);
      const r = 6 + phase * maxR;
      const alpha = (1 - phase) * (1 - phase) * (c.glowBoost > 0.5 ? 0.52 : 0.36);
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawShuttersAndPings(c, now) {
    // Dual photographic speed-camera strobe flashes
    for (let i = shutters.length - 1; i >= 0; i--) {
      const s = shutters[i];
      const age = Math.max(0, now - s.start);
      if (age > 1050) { shutters.splice(i, 1); continue; }
      const p = map.project([s.lon, s.lat]);
      const rgb = statusRGB(s.statusKey, c);
      ctx.save();
      for (const delay of [0, 150]) {
        const local = age - delay;
        if (local < 0 || local > 780) continue;
        const t = Math.max(0, Math.min(1, local / 780));
        const ease = 1 - (1 - t) ** 3;
        const r = Math.max(1, 10 + ease * 72);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${delay === 0 ? c.cometCore : rgb}, ${((1 - t) * 0.92).toFixed(3)})`;
        ctx.lineWidth = 3.2 * (1 - t * 0.55);
        ctx.stroke();
      }
      // Dramatic 8-point optical lens-flare star during the initial 380ms
      if (age < 380) {
        const ft = Math.max(0, 1 - age / 380);
        const ray = 18 + (1 - ft) * 38;
        const diag = ray * 0.58;
        ctx.strokeStyle = `rgba(${c.cometCore}, ${(ft * 0.95).toFixed(3)})`;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x - ray, p.y); ctx.lineTo(p.x + ray, p.y);
        ctx.moveTo(p.x, p.y - ray); ctx.lineTo(p.x, p.y + ray);
        ctx.moveTo(p.x - diag, p.y - diag); ctx.lineTo(p.x + diag, p.y + diag);
        ctx.moveTo(p.x + diag, p.y - diag); ctx.lineTo(p.x - diag, p.y + diag);
        ctx.stroke();
        const flashGrad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, 40);
        flashGrad.addColorStop(0, `rgba(${c.cometCore}, ${(ft * 0.85).toFixed(3)})`);
        flashGrad.addColorStop(0.5, `rgba(${rgb}, ${(ft * 0.35).toFixed(3)})`);
        flashGrad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = flashGrad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 40, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Triple surveyor sonar ping on searched address drop
    for (let i = originPings.length - 1; i >= 0; i--) {
      const ping = originPings[i];
      const age = Math.max(0, now - ping.start);
      if (age > 1250) { originPings.splice(i, 1); continue; }
      const p = map.project([ping.lon, ping.lat]);
      ctx.save();
      for (let k = 0; k < 3; k++) {
        const local = age - k * 140;
        if (local < 0 || local > 820) continue;
        const t = Math.max(0, Math.min(1, local / 820));
        const r = Math.max(1, 10 + (1 - (1 - t) ** 3) * 74);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${c.guide}, ${((1 - t) * 0.56).toFixed(3)})`;
        ctx.lineWidth = 1.8 * (1 - t * 0.5);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Edition aperture-iris wipe wave radiating from Studio pill
    if (editionWave) {
      const age = Math.max(0, now - editionWave.start);
      if (age > 880) {
        editionWave = null;
      } else {
        const t = Math.max(0, Math.min(1, age / 880));
        const ease = 1 - (1 - t) ** 3;
        const maxDist = Math.hypot(width, height) * 1.08;
        const r = Math.max(1, 20 + ease * maxDist);
        ctx.save();
        const veil = ctx.createRadialGradient(editionWave.x, editionWave.y, Math.max(1, r - 120), editionWave.x, editionWave.y, r);
        veil.addColorStop(0, `rgba(${editionWave.rgb}, 0)`);
        veil.addColorStop(0.75, `rgba(${editionWave.rgb}, ${((1 - t) * 0.14).toFixed(3)})`);
        veil.addColorStop(1, `rgba(${editionWave.rgb}, ${((1 - t) * 0.24).toFixed(3)})`);
        ctx.fillStyle = veil;
        ctx.beginPath();
        ctx.arc(editionWave.x, editionWave.y, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(editionWave.x, editionWave.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${editionWave.rgb}, ${((1 - t) * 0.78).toFixed(3)})`;
        ctx.lineWidth = 5 * (1 - t * 0.5);
        ctx.stroke();
        if (r > 24) {
          ctx.beginPath();
          ctx.arc(editionWave.x, editionWave.y, r - 22, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${editionWave.guide}, ${((1 - t) * 0.5).toFixed(3)})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.restore();
      }
    }
  }

  function drawDriveChoreography(route, camerasByOid, c, now, time) {
    if (!route?.coords?.length) return;
    buildProjectedRoute(route, camerasByOid);
    if (cachedRoutePts.length < 2 || cachedRouteLen < 24) return;
    if (reduceMotion.matches) return;

    ctx.save();
    ctx.lineCap = 'round';

    // Route draw-in leading tracer during first 720ms
    const revealAge = Math.max(0, now - routeRevealStart);
    if (revealAge < 720) {
      const t = Math.max(0, Math.min(1, revealAge / 720));
      const dist = (1 - (1 - t) ** 3) * cachedRouteLen;
      const head = pointAtDistance(cachedRoutePts, dist);
      if (head) {
        const g = ctx.createRadialGradient(head.x, head.y, 1, head.x, head.y, 24);
        g.addColorStop(0, `rgba(${c.cometCore}, 0.85)`);
        g.addColorStop(0.5, `rgba(${c.guide}, 0.4)`);
        g.addColorStop(1, `rgba(${c.guide}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 24, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Subtle pulsing milepost diamonds at each camera hit along the route
    for (const h of cachedHitPts) {
      const rgb = statusRGB(h.key, c);
      const pulse = 0.45 + 0.45 * ((Math.sin(time * 3 + h.d * 0.05) + 1) / 2);
      ctx.save();
      ctx.translate(h.x, h.y);
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = `rgba(${rgb}, ${(pulse * 0.65).toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(-11, -11, 22, 22);
      ctx.restore();
    }

    // Interactive guided Preview Drive cruiser OR ambient long-exposure comets
    if (preview) {
      const elapsed = Math.max(0, now - preview.start);
      const t = Math.max(0, Math.min(1, elapsed / preview.duration));
      const curDist = t * cachedRouteLen;

      // Glowing driven-so-far progress ribbon
      const tailSpan = Math.min(curDist, 190);
      const segs = 26;
      for (let s = 0; s < segs; s++) {
        const d0 = Math.max(0, curDist - ((s + 1) / segs) * tailSpan);
        const d1 = Math.max(0, curDist - (s / segs) * tailSpan);
        if (d1 <= d0) continue;
        const a = pointAtDistance(cachedRoutePts, d0);
        const b = pointAtDistance(cachedRoutePts, d1);
        const fade = 1 - s / segs;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(${c.warn}, ${(fade * 0.92).toFixed(3)})`;
        ctx.lineWidth = 3 + fade * 6;
        ctx.stroke();
      }

      // Check if cruiser is passing any camera hit -> trigger flash & highlight row
      let passingOid = null;
      for (const h of cachedHitPts) {
        if (Math.abs(curDist - h.d) < 42) {
          passingOid = h.oid;
          if (!preview.firedHits.has(h.oid)) {
            preview.firedHits.add(h.oid);
            triggerShutter(h.lon, h.lat, h.key);
          }
          break;
        }
      }
      if (passingOid !== preview.activeOid) {
        preview.activeOid = passingOid;
        preview.onProgress?.(passingOid);
      }

      // Draw directional illuminated cruiser chevron with bold twin warm headlight beams
      const pos = pointAtDistance(cachedRoutePts, curDist);
      if (pos) {
        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.rotate(pos.angle);
        // Wide twin headlight beam cone ahead of the cruiser
        const beam = ctx.createLinearGradient(5, 0, 64, 0);
        beam.addColorStop(0, `rgba(${c.cometCore}, 0.82)`);
        beam.addColorStop(0.5, `rgba(${c.warn}, 0.34)`);
        beam.addColorStop(1, `rgba(${c.warn}, 0)`);
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(7, -4);
        ctx.lineTo(64, -22);
        ctx.lineTo(64, 22);
        ctx.lineTo(7, 4);
        ctx.closePath();
        ctx.fill();
        // Warm glow behind cruiser
        const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 20);
        glow.addColorStop(0, `rgba(${c.warn}, 0.62)`);
        glow.addColorStop(1, `rgba(${c.warn}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, Math.PI * 2);
        ctx.fill();
        // Cruiser badge chevron
        ctx.fillStyle = `rgba(${c.warn}, 0.98)`;
        ctx.strokeStyle = `rgba(${c.cometCore}, 0.98)`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(13, 0);
        ctx.lineTo(-8, -8);
        ctx.lineTo(-4.5, 0);
        ctx.lineTo(-8, 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      if (t >= 1) {
        const onProgress = preview.onProgress;
        const onDone = preview.onDone;
        preview = null;
        onProgress?.(null);
        onDone?.();
      }
    } else {
      // Ambient long-exposure traffic light comets cruising along the route
      const cometCount = Math.max(2, Math.min(5, Math.round(cachedRouteLen / 220)));
      const speedPxPerSec = 98;
      const tailLen = Math.min(76, cachedRouteLen * 0.19);
      const steps = 14;

      for (let k = 0; k < cometCount; k++) {
        const headDist = ((time * speedPxPerSec) + (k / cometCount) * cachedRouteLen) % cachedRouteLen;
        const head = pointAtDistance(cachedRoutePts, headDist);
        if (!head) continue;

        let rgb = c.guide;
        let inCameraZone = false;
        for (const h of cachedHitPts) {
          if (Math.hypot(head.x - h.x, head.y - h.y) < 34) {
            rgb = statusRGB(h.key, c);
            inCameraZone = true;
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
          ctx.strokeStyle = `rgba(${rgb}, ${(fade * fade * 0.74).toFixed(3)})`;
          ctx.lineWidth = 1.5 + fade * 3.6;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(head.x, head.y, inCameraZone ? 3.5 : 2.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c.cometCore}, 0.96)`;
        ctx.fill();

        if (inCameraZone) {
          ctx.beginPath();
          ctx.arc(head.x, head.y, 9, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${rgb}, 0.55)`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }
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

    drawAtmosphere(ed.id, c, time);
    drawCropMarksAndCompass(c, info.padLeft, time);

    const hasRoute = info.mode === 'trip' && Boolean(info.pickedRoute);
    if (info.mode === 'near' && info.origin && !info.farAway) {
      drawCompassRing(info.origin, info.radius, c, time);
      drawSightlines(info.origin, info.nearCameras, info.hoveredOid, info.selectedOid, c, time);
    }

    drawActivePulses(info.cameras, hasRoute, info.tripOids, c, time);

    if (hasRoute) {
      drawDriveChoreography(info.pickedRoute, info.camerasByOid, c, now, time);
    }

    if (info.hoveredCam && info.hoveredOid !== info.selectedOid) {
      drawReticle(info.hoveredCam, c, now, time, false);
    }
    if (info.selectedCam) {
      drawReticle(info.selectedCam, c, now, time, true);
    }

    drawShuttersAndPings(c, now);

    if (running && !reduceMotion.matches && !document.hidden) {
      raf = requestAnimationFrame(renderFrame);
    }
  }

  function kick() {
    if (!raf) raf = requestAnimationFrame(renderFrame);
  }

  function start() {
    running = true;
    resize();
    kick();
  }

  function stop() {
    running = false;
    stopDrivePreview({ notify: false });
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

  return {
    start, stop, kick, invalidateRoute,
    triggerShutter, triggerOriginPing, triggerEditionWave,
    startDrivePreview, stopDrivePreview, isPreviewing,
  };
}
