// 情人坡, immediately north of student residence 12. The broadleaf belt
// and the open orchard are baked with the other season-aware trees.
function buildHill() {
  for (const { start, angle, count, width, tread, rise, base } of hillStairs) {
    const F = blockAt(...start, angle, base);
    for (let i = 0; i < count; i++) {
      const u = i * tread,
        h = (i + 1) * rise;
      // Recessed mortar and a pale nosing keep the risers legible in snow.
      F(0x928b7c, u + tread / 2, h - 0.45, 0, tread, 0.81, width - 0.04);
      F(
        [0xc7c2ad, 0xd4cdb9, 0xccc6b6][i % 3],
        u + tread / 2 - 0.012,
        h - 0.025,
        0,
        tread - 0.009,
        0.05,
        width,
      );
    }
  }
  for (const { start, angle, width, length } of hillWalks) {
    const F = blockAt(...start, angle, HILL.top),
      n = Math.ceil(length / 1.1);
    F(0x9c978b, length / 2, -0.47, 0, length + 0.04, 0.84, width);
    for (let i = 0; i < n; i++)
      F(i % 2 ? 0xccc6b6 : 0xd2cdbd, (length * (i + 0.5)) / n, -0.035, 0, length / n - 0.016, 0.07, width);
  }
  const [a, b] = HILL.ridge[2],
    [c, d] = HILL.ridge[4];
  cylinder(0xc1b5a2, a, HILL.top - 0.38, b, 2.25, 0.78);
  cylinder(0xa06b56, a, HILL.top + 0.016, b, 0.83, 0.018);
  cylinder(0xe0d8c9, a, HILL.top + 0.03, b, 0.57, 0.016);
  box(0xc8bfaf, c, HILL.top - 0.38, d, 4.2, 0.78, 4.9);

  // Stone edging and six brick panels in the entrance garden. Short pieces
  // follow the existing grade instead of projecting a flat slab over the path.
  function radial(r, angle) {
    return [412 + r * Math.cos(angle), 606 + r * Math.sin(angle)];
  }
  function inlay(a, b, width, color) {
    const dx = b[0] - a[0],
      dz = b[1] - a[1],
      ya = ground(...a),
      yb = ground(...b);
    const len = Math.hypot(dx, dz);
    box(
      color,
      a[0] + dx / 2,
      (ya + yb) / 2 - 0.045,
      a[1] + dz / 2,
      Math.hypot(len, yb - ya) + 0.02,
      0.15,
      width,
      Math.atan2(dz, dx),
      plain,
      0,
      Math.atan2(yb - ya, len),
    );
  }
  for (let i = 0; i < 48; i++) {
    const a = -0.54 + (2.92 * i) / 48;
    for (const r of [6.5, 13.8]) inlay(radial(r, a), radial(r, a + 2.92 / 48), 0.29, 0x716b62);
  }
  for (let i = 0; i <= 6; i++) {
    const a = -0.54 + (2.92 * i) / 6;
    for (let r = 6.65; r < 13.6; r++) inlay(radial(r, a), radial(r + 1, a), 0.35, 0xe7d9bd);
  }

  // Open timber pergola along the level approach near the courts.
  const [x, z, angle] = HILL.pergola,
    point = local(x, z, angle),
    base = ground(x, z),
    F = blockAt(x, z, angle, base);
  for (const v of [-1.52, 1.52]) {
    for (let i = -6; i <= 6; i += 3) {
      const y = ground(...point(i, v)) - base;
      F(0x887d6b, i, y + 0.12, v, 0.48, 0.48, 0.48);
      F(0x714d34, i, (y + 3.3) / 2, v, 0.24, 3.3 - y, 0.24);
    }
    F(0x875c39, 0, 3.3, v, 13.7, 0.27, 0.22);
  }
  for (let i = -6.4; i <= 6.41; i += 0.64) F(0xa2764d, i, 3.53, 0, 0.16, 0.22, 4.35);

  // Small CPU-only picking surface uses the same triangles as the terrain,
  // so clicks can select the grass between the three flights as well.
  const points = [];
  for (let z = 620; z < 705; z += step) {
    for (let x = 360; x < 500; x += step) {
      if (((x - 430) / 71) ** 2 + ((z - 664) / 43) ** 2 > 1) continue;
      const i = ((z - Z) / step) * cols + (x - X) / step;
      const a = [x, heights[i] / 10, z],
        b = [x, heights[i + cols] / 10, z + step],
        c = [x + step, heights[i + 1] / 10, z],
        d = [x + step, heights[i + cols + 1] / 10, z + step];
      points.push(...a, ...b, ...c, ...c, ...b, ...d);
    }
  }
  const pick = new T.Mesh(createGeometry(points), landMat);
  pick.userData.place = 'hill';
  targets.push(pick);
}
