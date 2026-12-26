/** Winding campaign path layout — fills panel height, separates node cells for labels. */

export function campaignRouteLayout(regularCount, { hasBoss = true } = {}) {
  const n = Math.max(0, regularCount);
  let cols = 3;
  if (n <= 4) cols = 2;
  else if (n <= 6) cols = 3;
  else if (n <= 9) cols = 3;
  else cols = 4;

  const rows = Math.max(1, Math.ceil(n / cols));
  const vbW = 1000;
  const rowStep = n <= 6 ? 130 : n <= 9 ? 118 : 108;
  const bossBand = hasBoss ? 150 : 48;
  const vbH = 56 + rows * rowStep + bossBand;
  const marginX = 72;
  const marginTop = 56;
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
      x: marginX + col * cellW + cellW / 2,
      y: marginTop + row * rowStep + rowStep / 2,
    });
  }

  const boss = {
    x: vbW / 2,
    y: marginTop + rows * rowStep + bossBand / 2 - 16,
  };

  const centerLine = [];
  for (const p of points) centerLine.push(`${p.x},${p.y}`);
  if (hasBoss && points.length) centerLine.push(`${boss.x},${boss.y}`);

  const pathD =
    points.length > 0
      ? points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ') + ` L${boss.x} ${boss.y}`
      : '';

  return {
    cols,
    rows,
    width: vbW,
    height: vbH,
    points,
    boss,
    polyline: centerLine.join(' '),
    pathD,
  };
}