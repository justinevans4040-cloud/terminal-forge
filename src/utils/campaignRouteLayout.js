/** Winding campaign path — full-panel serpentine; boss off the path at the end. */

export function smoothRoutePathD(points) {
  if (!points?.length) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

export function campaignRouteLayout(regularCount, { hasBoss = true } = {}) {
  const n = Math.max(0, regularCount);
  let cols = 3;
  if (n <= 3) cols = 2;
  else if (n <= 6) cols = 3;
  else if (n <= 9) cols = 3;
  else cols = 4;

  const rows = Math.max(1, Math.ceil(n / cols));
  const vbW = 1200;
  const marginX = 40;
  const marginTop = 48;
  const rowStep = n <= 6 ? 118 : n <= 9 ? 108 : 98;
  const pathBottom = marginTop + rows * rowStep - rowStep / 2;
  const bossBand = hasBoss ? 200 : 24;
  const vbH = pathBottom + rowStep / 2 + bossBand + 56;

  const usableW = vbW - marginX * 2;
  const cellW = usableW / cols;

  const points = [];
  for (let i = 0; i < n; i += 1) {
    const row = Math.floor(i / cols);
    const posInRow = i % cols;
    const rtl = row % 2 === 1;
    const col = rtl ? cols - 1 - posInRow : posInRow;
    points.push({
      i,
      zone: row % 3,
      x: marginX + col * cellW + cellW / 2,
      y: marginTop + row * rowStep + rowStep / 2,
    });
  }

  const last = points[points.length - 1];
  const boss = hasBoss
    ? {
        x: vbW / 2,
        y: pathBottom + bossBand * 0.92,
      }
    : null;

  const pathD = smoothRoutePathD(points);

  const pathEnd = '';

  const zones = [];
  for (let r = 0; r < rows; r += 1) {
    zones.push({
      y: marginTop + r * rowStep - 8,
      height: rowStep,
      zone: r % 3,
    });
  }

  return {
    cols,
    rows,
    width: vbW,
    height: vbH,
    points,
    boss,
    zones,
    polyline: points.map((p) => `${p.x},${p.y}`).join(' '),
    pathD,
    pathEnd,
  };
}