import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { EDITIONS, EDITION_ORDER, formatDMS, skylineSVG, meterSVG, speedGaugeSVG } from '../../art.js';
import { tally } from '../../lib.js';

describe('editions metadata', () => {
  it('defines complete palettes for every curated edition', () => {
    assert.deepEqual(EDITION_ORDER, ['atlas', 'sunset', 'noir']);
    for (const id of EDITION_ORDER) {
      const ed = EDITIONS[id];
      assert.equal(ed.id, id);
      assert.ok(ed.stamp && ed.name);
      assert.ok(ed.themeColor.startsWith('#'));
      assert.ok(['light', 'dark'].includes(ed.colorScheme));
      assert.ok(ed.map.background && ed.map.water && ed.map.motorwayInner);
      assert.ok(ed.canvas.ink && ed.canvas.guide && ed.canvas.warn && ed.canvas.fine);
    }
  });
});

describe('formatDMS', () => {
  it('formats Los Angeles coordinates in surveyor degrees-minutes-seconds', () => {
    assert.equal(formatDMS(34.0522, -118.2437), '34°03′07″N · 118°14′37″W');
    assert.equal(formatDMS(-33.8688, 151.2093), '33°52′07″S · 151°12′33″E');
  });
});

describe('editorial SVG artwork', () => {
  it('skylineSVG is CSP-clean with no inline styles, img, or b tags', () => {
    const html = skylineSVG();
    assert.ok(html.includes('class="frieze'));
    assert.ok(!/style\s*=/.test(html));
    assert.ok(!/<img\b/i.test(html));
    assert.ok(!/<b\b/i.test(html));
  });

  it('meterSVG renders one proportional segment per status group', () => {
    const groups = tally([
      { status: 'Citation Live' },
      { status: 'Warning Live' },
      { status: 'Warning Live' },
      { status: 'Under Construction' },
    ]);
    const html = meterSVG(groups, 4);
    assert.equal((html.match(/<rect /g) || []).length, 3);
    assert.ok(html.includes('meter__seg--fine'));
    assert.ok(html.includes('meter__seg--warn'));
    assert.ok(html.includes('meter__seg--build'));
    assert.ok(!/style\s*=/.test(html));
    assert.equal(meterSVG([], 0), '');
  });

  it('speedGaugeSVG marks the +11 mph trigger and handles dual limits cleanly', () => {
    const single = speedGaugeSVG(35, null, 'warn');
    assert.ok(single.includes('Tickets at 46 mph'));
    assert.ok(single.includes('35 limit'));
    assert.ok(!/style\s*=/.test(single));
    assert.ok(!/<img\b|<b\b/i.test(single));

    const dual = speedGaugeSVG(35, 45, 'warn');
    assert.ok(dual.includes('Tickets at 46/56 mph'));
    assert.ok(dual.includes('35/45 limit'));

    assert.equal(speedGaugeSVG(null, null, 'build'), '');
  });
});
