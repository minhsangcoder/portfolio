// Nền hero: lưới Conway's Game of Life. Rê chuột để "vẽ" tế bào.
// Màu theo tuổi: mới sinh = hồng, sống tiếp = tím, lâu năm = xanh dương.

const CELL = 22;
const TICK_MS = 140;
const COLORS = ['#ff4d94', '#9452ff', '#2340ff'];

const GLIDER = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]];
const LWSS = [[1, 0], [4, 0], [0, 1], [0, 2], [4, 2], [0, 3], [1, 3], [2, 3], [3, 3]];
const R_PENTOMINO = [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]];

export function initLife(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const host = canvas.parentElement as HTMLElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let cols = 0, rows = 0;
  let cur = new Uint8Array(0), nxt = new Uint8Array(0), age = new Uint16Array(0);
  let running = false, visible = true, last = 0, quiet = 0, raf = 0;

  const idx = (x: number, y: number) => ((y + rows) % rows) * cols + ((x + cols) % cols);

  function stamp(shape: number[][], ox: number, oy: number) {
    for (const [dx, dy] of shape) {
      const i = idx(ox + dx, oy + dy);
      cur[i] = 1; age[i] = 0;
    }
  }

  function seed() {
    // tập trung bên phải để chữ bên trái luôn dễ đọc
    const right = Math.floor(cols * 0.55);
    stamp(GLIDER, right + 2, 2);
    stamp(GLIDER, right + 12, Math.floor(rows * 0.5));
    stamp(LWSS, Math.floor(cols * 0.75), Math.floor(rows * 0.25));
    stamp(R_PENTOMINO, Math.floor(cols * 0.82), Math.floor(rows * 0.6));
  }

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    const nc = Math.ceil(w / CELL), nr = Math.ceil(h / CELL);
    if (nc !== cols || nr !== rows) {
      cols = nc; rows = nr;
      cur = new Uint8Array(cols * rows);
      nxt = new Uint8Array(cols * rows);
      age = new Uint16Array(cols * rows);
      seed();
    }
    draw();
  }

  function step() {
    let pop = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let n = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++)
            if (dx || dy) n += cur[idx(x + dx, y + dy)];
        const i = y * cols + x;
        const alive = cur[i] ? (n === 2 || n === 3) : n === 3;
        nxt[i] = alive ? 1 : 0;
        age[i] = alive ? (cur[i] ? Math.min(age[i] + 1, 999) : 0) : 0;
        pop += nxt[i];
      }
    }
    [cur, nxt] = [nxt, cur];
    // lưới chết hoặc quá thưa → thả thêm một glider cho có sự sống
    quiet = pop < 6 ? quiet + 1 : 0;
    if (quiet > 20) {
      stamp(GLIDER, Math.floor(cols * (0.55 + Math.random() * 0.4)), Math.floor(Math.random() * rows));
      quiet = 0;
    }
  }

  function draw() {
    ctx!.clearRect(0, 0, cols * CELL, rows * CELL);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        if (!cur[i]) continue;
        const a = age[i];
        ctx!.fillStyle = COLORS[a < 2 ? 0 : a < 8 ? 1 : 2];
        ctx!.globalAlpha = a < 2 ? 0.5 : 0.32;
        ctx!.fillRect(x * CELL + 3, y * CELL + 3, CELL - 5, CELL - 5);
      }
    }
    ctx!.globalAlpha = 1;
  }

  function loop(t: number) {
    if (!running) return;
    if (t - last >= TICK_MS) { step(); draw(); last = t; }
    raf = requestAnimationFrame(loop);
  }

  function setRunning(on: boolean) {
    if (reduce) return;
    if (on && !running) { running = true; raf = requestAnimationFrame(loop); }
    if (!on && running) { running = false; cancelAnimationFrame(raf); }
  }

  let lastCell = -1;
  function paint(e: PointerEvent) {
    const r = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - r.left) / CELL), y = Math.floor((e.clientY - r.top) / CELL);
    if (x < 0 || y < 0 || x >= cols || y >= rows) return;
    const i = idx(x, y);
    if (i === lastCell) return;
    lastCell = i;
    // vẽ một chữ L nhỏ để tế bào có cơ hội sống sót
    stamp([[0, 0], [1, 0], [0, 1]], x, y);
    draw();
  }

  new ResizeObserver(resize).observe(host);
  resize();

  if (reduce) return; // chỉ hiển thị khung hình tĩnh

  host.addEventListener('pointermove', paint);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; setRunning(visible && !document.hidden); }).observe(host);
  document.addEventListener('visibilitychange', () => setRunning(visible && !document.hidden));
}
