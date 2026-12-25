// Dò số cột/hàng từ các khe trống (trong suốt hoặc cùng màu nền góc trên trái)
function autoGrid(img) {
  const W = img.width, H = img.height, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, W, H).data;
  const solid = d[3] > 16;
  const xs = new Uint8Array(W), ys = new Uint8Array(H);
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] <= 16) continue;
    if (solid && Math.abs(d[i] - d[0]) + Math.abs(d[i + 1] - d[1]) + Math.abs(d[i + 2] - d[2]) <= 30) continue;
    const p = i / 4;
    xs[p % W] = 1; ys[Math.floor(p / W)] = 1;
  }
  const count = (line) => {
    let runs = 0;
    line.forEach((v, i) => { if (v && !line[i - 1]) runs++; });
    for (let n = Math.min(64, runs); n > 1; n--) {
      const size = Math.floor(line.length / n);
      if (size < 8 || line.length - n * size > size / 4) continue;
      let ok = true;
      for (let k = 1; k < n && ok; k++) ok = !(line[k * size] && line[k * size - 1]);
      if (ok) return n;
    }
    return 1;
  };
  let cols = count(xs), rows = count(ys);
  const sure = cols > 1 || rows > 1;
  if (!sure && W % H === 0) cols = Math.min(64, W / H);
  else if (!sure && H % W === 0) rows = Math.min(64, H / W);
  return { cols, rows, sure };
}
