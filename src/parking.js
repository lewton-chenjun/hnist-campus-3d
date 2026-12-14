// Wheel stops face the outside of each bay. No through traffic enters these yards.
function buildParkingDetails() {
  for (const [x, z, angle, s] of D.parking) {
    const f = local(x, z, angle);
    for (const side of [-1, 1]) {
      const [a, b] = f(0.72 * side, s * 2.14);
      const h = ground(a, b);
      box('#434748', a, h + 0.066, b, 0.58, 0.145, 0.145, angle);
      box('#e9bd44', a, h + 0.143, b, 0.21, 0.021, 0.154, angle);
    }
  }
  const cv = document.createElement('canvas');
  cv.width = 384;
  cv.height = 448;
  const c = cv.getContext('2d');
  c.fillStyle = '#f3f4ef';
  c.fillRect(0, 0, 384, 448);
  c.fillStyle = '#14568d';
  c.fillRect(10, 10, 364, 428);
  c.textAlign = 'center';
  c.fillStyle = 'white';
  c.font = 'bold 298px Arial';
  c.fillText('P', 192, 278);
  c.font = 'bold 59px "Microsoft YaHei",sans-serif';
  c.fillText('停车场', 192, 384);
  const paint = lambert(0xffffff, { map: canvasTex(cv) });
  for (const [x, z, heading] of [
    [492.5, 389.9, 0.17],
    [478.7, -552.1, PI + 0.14],
  ]) {
    const y = ground(x, z);
    cylinder('#647279', x, y + 1.45, z, 0.053, 2.94);
    box('#60686c', x, y + 2.46, z, 0.079, 1.17, 1, heading);
    for (const s of [-1, 1]) {
      const face = mesh(new T.PlaneGeometry(1, 1.17), paint);
      face.position.set(x + s * 0.044 * Math.cos(heading), y + 2.46, z + s * 0.044 * Math.sin(heading));
      face.rotation.y = (s * PI) / 2 - heading;
    }
  }
}
