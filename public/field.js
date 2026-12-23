/* Tekent het veld met containers onder het schip: precies 8.000 stuks, waarvan twee oranje.
   Links in de kleuren van echte containers, rechts als datamodel. */
(() => {
  const TOTAL = 8000;
  const COLUMNS = [40, 50, 64, 80, 100, 125, 160, 200]; // elk deelt 8.000 precies
  const PICKED = [[0.63, 0.3], [0.84, 0.68]];           // plek van de twee, als deel van breedte en hoogte
  const REAL = ['#A8361F', '#D9A15F', '#6B3A22', '#2E2624', '#B96A34', '#5E564B'];
  const canvas = document.getElementById('field');
  if (!canvas) return;

  // vaste willekeur, zodat het beeld bij elk bezoek hetzelfde is
  const random = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  const draw = () => {
    const width = canvas.clientWidth;
    if (!width) return;
    const phone = width < 600;
    const goal = phone ? 620 : Math.min(640, Math.max(440, width * 0.4));
    let cols = COLUMNS[0], rows = TOTAL / cols, best = Infinity;
    for (const c of COLUMNS) {
      const height = (TOTAL / c) * (width / c) / 2.1;
      if (Math.abs(height - goal) < best) { best = Math.abs(height - goal); cols = c; rows = TOTAL / c; }
    }
    const stepX = width / cols, stepY = stepX / 2.1, height = rows * stepY;
    const scale = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.style.height = height + 'px';
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const g = canvas.getContext('2d');
    g.scale(scale, scale);
    const w = stepX * 0.86, h = stepY * 0.74;
    const picked = new Set(PICKED.map(([x, y]) => Math.floor(y * rows) * cols + Math.floor(x * cols)));
    let count = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c, x = c * stepX + (stepX - w) / 2, y = r * stepY + (stepY - h) / 2;
        count++;
        if (picked.has(i)) continue;
        const shade = random(i), share = (c / cols - 0.3) / 0.36;
        if (random(i + 9000) > share) {
          g.globalAlpha = 0.5 + 0.5 * shade;
          g.fillStyle = REAL[Math.floor(random(i + 500) * REAL.length)];
          g.fillRect(x, y, w, h);
        } else {
          g.globalAlpha = 0.25 + 0.75 * shade;
          g.fillStyle = shade > 0.93 ? '#4FA3A6' : '#15555F';
          g.fillRect(x, y, w, h);
          g.globalAlpha = 0.22 + 0.4 * random(i + 700);
          g.strokeStyle = '#8CCFCB';
          g.lineWidth = Math.min(1, stepX / 14);
          g.strokeRect(x + 0.25, y + 0.25, w - 0.5, h - 0.5);
        }
      }
    }
    g.globalAlpha = 1;
    for (const i of picked) {
      const x = (i % cols) * stepX + stepX / 2, y = Math.floor(i / cols) * stepY + stepY / 2;
      const reach = Math.max(stepX * 3.6, 30);
      const glow = g.createRadialGradient(x, y, 0, x, y, reach);
      glow.addColorStop(0, 'rgba(255,90,31,.6)');
      glow.addColorStop(1, 'rgba(255,90,31,0)');
      g.fillStyle = glow;
      g.fillRect(x - reach, y - reach, reach * 2, reach * 2);
      g.fillStyle = '#FF5A1F';
      g.fillRect(x - w / 2, y - h / 2, w, h);
      const bw = Math.max(stepX * 1.5, 13), bh = Math.max(stepY * 2, 11), arm = Math.max(5, stepX * 0.55);
      g.strokeStyle = '#FF5A1F';
      g.lineWidth = 2;
      g.beginPath();
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        g.moveTo(x + sx * (bw - arm), y + sy * bh);
        g.lineTo(x + sx * bw, y + sy * bh);
        g.lineTo(x + sx * bw, y + sy * (bh - arm));
      }
      g.stroke();
    }
    canvas.dataset.count = count;
  };

  draw();
  let last = canvas.clientWidth;
  const watch = new ResizeObserver(() => { if (canvas.clientWidth !== last) { last = canvas.clientWidth; draw(); } });
  watch.observe(canvas);
})();
