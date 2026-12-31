// 《裂隙觉醒录》暖米羊皮纸像素手账风 Canvas 渲染器（零外部图片）

window.RIFT_RENDER = (() => {
  // 柔和复古手彩七色（专供 EX 奇迹卡，在米纸底上典雅不刺眼）
  const PASTEL_PRISM = ['#b8534b', '#c78b36', '#6b8f56', '#468291', '#7c5d99', '#b06482'];

  function px(ctx, x, y, color, w = 1, h = 1) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.floor(x), Math.floor(y), w, h);
  }

  function pxLine(ctx, x0, y0, x1, y1, color) {
    x0 = Math.round(x0); y0 = Math.round(y0);
    x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1;
    const dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    ctx.fillStyle = color;
    while (true) {
      ctx.fillRect(x0, y0, 1, 1);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }

  function pxCircle(ctx, cx, cy, r, color) {
    cx = Math.round(cx); cy = Math.round(cy); r = Math.round(r);
    if (r <= 0) return;
    let x = r, y = 0, err = 1 - r;
    ctx.fillStyle = color;
    while (x >= y) {
      ctx.fillRect(cx + x, cy + y, 1, 1);
      ctx.fillRect(cx + y, cy + x, 1, 1);
      ctx.fillRect(cx - y, cy + x, 1, 1);
      ctx.fillRect(cx - x, cy + y, 1, 1);
      ctx.fillRect(cx - x, cy - y, 1, 1);
      ctx.fillRect(cx - y, cy - x, 1, 1);
      ctx.fillRect(cx + y, cy - x, 1, 1);
      ctx.fillRect(cx + x, cy - y, 1, 1);
      y++;
      if (err < 0) err += 2 * y + 1;
      else { x--; err += 2 * (y - x + 1); }
    }
  }

  function pxEllipse(ctx, cx, cy, rx, ry, color, stepDeg = 4) {
    ctx.fillStyle = color;
    for (let deg = 0; deg < 360; deg += stepDeg) {
      const a = (deg * Math.PI) / 180;
      ctx.fillRect(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry), 1, 1);
    }
  }

  // =========================================================================
  // 1. 原创像素「复古手账印刻桌台」舞台（完全告别法阵与罗盘！）
  // =========================================================================
  function createStageRenderer(sceneCanvas, fxCanvas) {
    const sCtx = sceneCanvas.getContext('2d');
    const fCtx = fxCanvas.getContext('2d');
    const PIXEL_SCALE = 4;

    let W = 240, H = 160;
    let state = 'idle'; // idle | step1 | step2 | done
    let activeStep = 0; // 0..3
    let auraColor = '#a66332';
    let isRainbow = false;
    let flashAlpha = 0;
    let shakeAmt = 0;
    let t = 0;

    // 阳光中缓缓飘浮的温暖微尘
    const motes = [];
    for (let i = 0; i < 38; i++) {
      motes.push({
        x: Math.random(),
        y: Math.random(),
        phase: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 1.1,
        big: Math.random() < 0.2,
      });
    }

    const particles = [];

    function resize() {
      const rect = sceneCanvas.parentElement.getBoundingClientRect();
      const cw = Math.max(300, Math.floor(rect.width));
      const ch = Math.max(420, Math.floor(rect.height));
      W = Math.max(80, Math.floor(cw / PIXEL_SCALE));
      H = Math.max(120, Math.floor(ch / PIXEL_SCALE));

      sceneCanvas.width = W;
      sceneCanvas.height = H;
      sceneCanvas.style.width = `${cw}px`;
      sceneCanvas.style.height = `${ch}px`;

      fxCanvas.width = W;
      fxCanvas.height = H;
      fxCanvas.style.width = `${cw}px`;
      fxCanvas.style.height = `${ch}px`;
    }

    function setState(newState, opts = {}) {
      state = newState;
      if (opts.step !== undefined) activeStep = opts.step;
      if (opts.auraColor) auraColor = opts.auraColor;
      if (opts.isRainbow !== undefined) isRainbow = opts.isRainbow;
    }

    function triggerFlash(strength = 0.45, shake = 2) {
      flashAlpha = Math.max(flashAlpha, strength);
      shakeAmt = Math.max(shakeAmt, shake);
    }

    function spawnBurst(count = 28, color = auraColor, rainbow = false, originXRatio = 0.5, originYRatio = 0.45) {
      const cx = W * originXRatio;
      const cy = H * originYRatio;
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 0.5 + Math.random() * 2.4;
        particles.push({
          x: cx + (Math.random() - 0.5) * 10,
          y: cy + (Math.random() - 0.5) * 10,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.3,
          life: 22 + Math.floor(Math.random() * 26),
          maxLife: 48,
          color: rainbow ? PASTEL_PRISM[i % PASTEL_PRISM.length] : (i % 4 === 0 ? '#d9a441' : color),
          size: Math.random() < 0.28 ? 2 : 1,
        });
      }
    }

    function getActiveColor(offset = 0) {
      if (isRainbow) {
        const idx = Math.floor(t * 4.5 + offset) % PASTEL_PRISM.length;
        return PASTEL_PRISM[(idx + PASTEL_PRISM.length) % PASTEL_PRISM.length];
      }
      return auraColor;
    }

    function drawDeskBase() {
      // 柔和温暖的米纸桌面底色
      sCtx.fillStyle = '#f5eedf';
      sCtx.fillRect(0, 0, W, H);

      // 窗边斜洒进来的柔和日光光带（极具午后书房文艺氛围）
      sCtx.save();
      sCtx.fillStyle = '#fbf7ec';
      sCtx.globalAlpha = 0.65;
      for (let k = 0; k < 3; k++) {
        const sx = Math.floor(W * (0.06 + k * 0.24));
        sCtx.beginPath();
        sCtx.moveTo(sx, 0);
        sCtx.lineTo(sx + Math.floor(W * 0.12), 0);
        sCtx.lineTo(sx - Math.floor(W * 0.08), H);
        sCtx.lineTo(sx - Math.floor(W * 0.20), H);
        sCtx.closePath();
        sCtx.fill();
      }
      sCtx.restore();

      // 细微淡棕手账横格暗纹（笔记本内页感）
      sCtx.fillStyle = '#e7ddc8';
      for (let y = 18; y < H - 12; y += 12) {
        for (let x = 14; x < W - 14; x += 6) {
          sCtx.fillRect(x, y, 2, 1);
        }
      }

      // 简约手账边框与四角书角
      sCtx.strokeStyle = '#d7c8ac';
      sCtx.lineWidth = 1;
      sCtx.strokeRect(7.5, 7.5, W - 15, H - 15);
      [[10, 10], [W - 14, 10], [10, H - 14], [W - 14, H - 14]].forEach(([cx, cy]) => {
        px(sCtx, cx, cy, '#bfa98a', 4, 1);
        px(sCtx, cx, cy, '#bfa98a', 1, 4);
      });

      // 漂浮的淡金光尘
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const blink = Math.sin(t * m.speed + m.phase);
        if (blink < -0.25) continue;
        const driftX = Math.sin(t * 0.35 + m.phase) * 2;
        const mx = Math.floor(m.x * (W - 24) + 12 + driftX);
        const my = Math.floor(m.y * (H - 24) + 12);
        px(sCtx, mx, my, blink > 0.55 ? '#c99b4f' : '#d6c5a7');
      }
    }

    // 待机态：摊开在木桌上的「像素复古手账本 + 墨水瓶 + 羽毛笔 + 三盏黄铜指示灯」
    function drawOpenLedgerDesk() {
      const cx = Math.floor(W * 0.5);
      const cy = Math.floor(H * 0.36);

      // 1. 摊开的复古精装手账本（棕色皮封 + 奶油双页）
      const bw = Math.min(112, Math.floor(W * 0.54));
      const bh = 54;
      const bx = cx - Math.floor(bw / 2);
      const by = cy - Math.floor(bh / 2) + 4;

      // 书本投影
      px(sCtx, bx + 2, by + bh, '#dfd3bc', bw, 3);
      // 深棕皮质硬壳封面
      px(sCtx, bx - 3, by - 2, '#6b4e38', bw + 6, bh + 4);
      px(sCtx, bx - 2, by - 1, '#856246', bw + 4, bh + 2);
      // 左侧 & 右侧奶油书页
      const half = Math.floor(bw / 2);
      px(sCtx, bx, by, '#fcf7ea', half - 1, bh);
      px(sCtx, cx + 1, by, '#f8f1e0', bw - half - 1, bh);
      // 书页厚度层次线
      px(sCtx, bx, by + bh - 2, '#e3d6bc', half - 1, 2);
      px(sCtx, cx + 1, by + bh - 2, '#ddd0b4', bw - half - 1, 2);
      // 中缝书脊阴影
      px(sCtx, cx - 1, by, '#cfc0a5', 2, bh);
      px(sCtx, cx, by, '#b5a284', 1, bh);

      // 左页：像素人像框草图 + 几行手写笔记线
      const lx = bx + 8;
      const ly = by + 7;
      sCtx.strokeStyle = '#c4b293';
      sCtx.lineWidth = 1;
      sCtx.strokeRect(lx + 0.5, ly + 0.5, 16, 16);
      // 简笔像素小人剪影
      px(sCtx, lx + 6, ly + 4, '#b8a382', 5, 5);
      px(sCtx, lx + 4, ly + 10, '#c7b597', 9, 5);
      // 左页文字横线
      for (let i = 0; i < 4; i++) {
        const lineW = i === 3 ? 18 : 28;
        px(sCtx, lx, ly + 21 + i * 5, '#cbbba0', Math.min(lineW, half - 14), 1);
      }

      // 右页：缓缓逐字浮现的像素手记笔迹 + 蜡封印记
      const rx = cx + 8;
      const ry = by + 8;
      const animLines = 5;
      const progress = (t * 0.45) % (animLines + 1.5);
      for (let i = 0; i < animLines; i++) {
        const fullW = Math.max(12, half - 18 - (i === 4 ? 10 : 0));
        const fill = Math.max(0, Math.min(1, progress - i));
        px(sCtx, rx, ry + i * 6, '#e3d7c0', fullW, 1);
        if (fill > 0) {
          px(sCtx, rx, ry + i * 6, '#8c6d52', Math.floor(fullW * fill), 1);
        }
      }
      // 右页底部红色火漆印章
      const sealX = cx + half - 14;
      const sealY = by + bh - 12;
      pxCircle(sCtx, sealX, sealY, 4, '#b54a3f');
      px(sCtx, sealX - 2, sealY - 2, '#c95c50', 5, 5);
      px(sCtx, sealX, sealY, '#f7d98c', 1, 1);

      // 飘动的一抹枣红色书签丝带
      const sway = Math.round(Math.sin(t * 2.2) * 1.2);
      px(sCtx, cx - 1, by + bh, '#a6483e', 3, 7);
      px(sCtx, cx - 1 + sway, by + bh + 6, '#a6483e', 3, 5);
      px(sCtx, cx - 1 + sway, by + bh + 11, '#a6483e', 1, 2);
      px(sCtx, cx + 1 + sway, by + bh + 11, '#a6483e', 1, 2);

      // 2. 右侧桌角：老式玻璃墨水瓶 + 羽毛笔
      const inkX = bx + bw + 12;
      const inkY = by + bh - 16;
      if (inkX + 12 < W - 12) {
        // 墨水瓶身
        px(sCtx, inkX, inkY + 6, '#594534', 10, 10);
        px(sCtx, inkX + 1, inkY + 7, '#3d2f24', 8, 8);
        px(sCtx, inkX + 2, inkY + 8, '#7d6652', 2, 4); // 瓶身反光
        px(sCtx, inkX + 2, inkY + 4, '#8c7258', 6, 2); // 瓶颈
        // 斜插的奶油羽毛笔
        pxLine(sCtx, inkX + 5, inkY + 4, inkX + 12, inkY - 12, '#735842');
        pxLine(sCtx, inkX + 7, inkY - 1, inkX + 13, inkY - 13, '#faf5e8');
        pxLine(sCtx, inkX + 8, inkY - 2, inkX + 14, inkY - 11, '#e6dac0');
      }

      // 3. 左侧桌角：复古黄铜三灯观测盒（对应 ① 寻访 · ② 异能 · ③ 命轨）
      const boxX = bx - 24;
      const boxY = by + 12;
      if (boxX > 12) {
        px(sCtx, boxX, boxY, '#6e523a', 12, 32);
        px(sCtx, boxX + 1, boxY + 1, '#8c694b', 10, 30);
        const pulseIdx = Math.floor(t * 1.4) % 3;
        for (let i = 0; i < 3; i++) {
          const ly2 = boxY + 5 + i * 9;
          px(sCtx, boxX + 3, ly2, '#3d2b1e', 6, 5);
          const lit = i === pulseIdx;
          px(sCtx, boxX + 4, ly2 + 1, lit ? '#f2c15a' : '#5c4635', 4, 3);
        }
      }
    }

    // 完成态高稀有度柔和暖光纹（非常淡雅，不喧宾夺主）
    function drawCompletionGlow() {
      if (state !== 'done') return;
      const cx = W * 0.5;
      const cy = H * 0.48;
      const col = getActiveColor();
      sCtx.save();
      sCtx.globalAlpha = 0.08;
      for (let i = 0; i < 10; i++) {
        const a1 = (i / 10) * Math.PI * 2 + t * 0.14;
        const a2 = a1 + (Math.PI / 10) * 0.65;
        sCtx.fillStyle = isRainbow ? PASTEL_PRISM[i % PASTEL_PRISM.length] : col;
        sCtx.beginPath();
        sCtx.moveTo(cx, cy);
        sCtx.lineTo(cx + Math.cos(a1) * W * 1.2, cy + Math.sin(a1) * W * 1.2);
        sCtx.lineTo(cx + Math.cos(a2) * W * 1.2, cy + Math.sin(a2) * W * 1.2);
        sCtx.closePath();
        sCtx.fill();
      }
      sCtx.restore();
    }

    function updateAndDrawParticles() {
      fCtx.clearRect(0, 0, W, H);

      if ((state === 'step1' || state === 'step2' || state === 'done') && particles.length < 18 && Math.random() < 0.14) {
        particles.push({
          x: Math.random() * W,
          y: H + 2,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -(0.28 + Math.random() * 0.42),
          life: 85,
          maxLife: 85,
          color: getActiveColor(Math.random() * 6),
          size: Math.random() < 0.2 ? 2 : 1,
        });
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        fCtx.globalAlpha = Math.min(0.88, p.life / (p.maxLife * 0.45));
        px(fCtx, p.x, p.y, p.color, p.size, p.size);
      }
      fCtx.globalAlpha = 1;

      if (flashAlpha > 0.01) {
        fCtx.fillStyle = `rgba(255,250,238,${flashAlpha.toFixed(2)})`;
        fCtx.fillRect(0, 0, W, H);
        flashAlpha *= 0.84;
      }
    }

    function loop() {
      t += 0.016;
      sCtx.save();
      if (shakeAmt > 0.2) {
        const sx = Math.round((Math.random() - 0.5) * shakeAmt * 2);
        const sy = Math.round((Math.random() - 0.5) * shakeAmt * 2);
        sCtx.translate(sx, sy);
        shakeAmt *= 0.84;
      } else {
        shakeAmt = 0;
      }

      drawDeskBase();
      if (state === 'idle') {
        drawOpenLedgerDesk();
      } else if (state === 'done') {
        drawCompletionGlow();
      }
      sCtx.restore();

      updateAndDrawParticles();
      requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener('resize', resize);
    if (typeof ResizeObserver !== 'undefined' && sceneCanvas.parentElement) {
      const ro = new ResizeObserver(() => resize());
      ro.observe(sceneCanvas.parentElement);
    }
    requestAnimationFrame(loop);

    return {
      resize,
      setState,
      triggerFlash,
      spawnBurst,
    };
  }

  // =========================================================================
  // 2. 12 星象专属像素徽章（浅米纸墨线版）
  // =========================================================================
  function drawAspectSymbol(ctx, aspectId, cx, cy, color, accent, tick = 0) {
    const pulse = Math.sin(tick * 3) * 1.2;
    const highlight = '#fffbf0';
    switch (aspectId) {
      case 'ember': {
        const pts = [[0,-11],[-3,-6],[-6,-2],[-7,4],[-4,9],[0,11],[4,9],[7,4],[6,-2],[3,-6]];
        for (let i = 0; i < pts.length; i++) {
          const a = pts[i], b = pts[(i + 1) % pts.length];
          pxLine(ctx, cx + a[0], cy + a[1], cx + b[0], cy + b[1], color);
        }
        pxLine(ctx, cx, cy - 6, cx - 3, cy + 4, accent);
        pxLine(ctx, cx, cy - 6, cx + 3, cy + 4, accent);
        px(ctx, cx - 1, cy + 2, color, 3, 4);
        px(ctx, cx, cy + 3, highlight, 1, 2);
        break;
      }
      case 'frost': {
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3 + tick * 0.18;
          const ex = cx + Math.cos(a) * 12;
          const ey = cy + Math.sin(a) * 12;
          pxLine(ctx, cx, cy, ex, ey, color);
          const bx = cx + Math.cos(a) * 7;
          const by = cy + Math.sin(a) * 7;
          pxLine(ctx, bx, by, bx + Math.cos(a + 0.7) * 4, by + Math.sin(a + 0.7) * 4, accent);
          pxLine(ctx, bx, by, bx + Math.cos(a - 0.7) * 4, by + Math.sin(a - 0.7) * 4, accent);
        }
        px(ctx, cx - 1, cy - 1, color, 3, 3);
        break;
      }
      case 'volt': {
        pxLine(ctx, cx + 3, cy - 12, cx - 5, cy, color);
        pxLine(ctx, cx - 5, cy, cx + 2, cy, color);
        pxLine(ctx, cx + 2, cy, cx - 4, cy + 12, color);
        pxLine(ctx, cx + 2, cy - 11, cx - 4, cy - 1, accent);
        pxCircle(ctx, cx, cy, 13 + Math.round(pulse * 0.4), accent);
        break;
      }
      case 'chrono': {
        pxLine(ctx, cx - 8, cy - 11, cx + 8, cy - 11, color);
        pxLine(ctx, cx - 8, cy + 11, cx + 8, cy + 11, color);
        pxLine(ctx, cx - 7, cy - 11, cx + 7, cy + 11, color);
        pxLine(ctx, cx + 7, cy - 11, cx - 7, cy + 11, color);
        px(ctx, cx - 2, cy - 7, accent, 5, 2);
        px(ctx, cx, cy - 2 + (Math.floor(tick * 5) % 8), color, 1, 2);
        px(ctx, cx - 3, cy + 8, accent, 7, 2);
        break;
      }
      case 'void': {
        pxEllipse(ctx, cx, cy, 14, 5, color, 8);
        pxEllipse(ctx, cx, cy, 5, 14, accent, 8);
        pxCircle(ctx, cx, cy, 5, color);
        px(ctx, cx - 2, cy - 2, '#f2ead9', 5, 5);
        px(ctx, cx, cy, color, 1, 1);
        break;
      }
      case 'dream': {
        for (let y = -10; y <= 10; y++) {
          for (let x = -10; x <= 10; x++) {
            const d1 = x * x + y * y;
            const d2 = (x - 5) * (x - 5) + (y + 2) * (y + 2);
            if (d1 <= 85 && d2 > 64) px(ctx, cx + x, cy + y, color);
          }
        }
        pxLine(ctx, cx + 7, cy - 9, cx + 7, cy - 3, color);
        pxLine(ctx, cx + 4, cy - 6, cx + 10, cy - 6, color);
        px(ctx, cx + 9, cy + 5, accent, 2, 2);
        break;
      }
      case 'resonance': {
        const r1 = 4 + (Math.floor(tick * 4) % 4);
        pxCircle(ctx, cx, cy, r1, color);
        pxCircle(ctx, cx, cy, r1 + 5, color);
        pxCircle(ctx, cx, cy, r1 + 9, accent);
        pxLine(ctx, cx - 12, cy, cx + 12, cy, accent);
        break;
      }
      case 'gear': {
        pxCircle(ctx, cx, cy, 9, color);
        pxCircle(ctx, cx, cy, 4, accent);
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4 + tick * 0.35;
          const gx = Math.round(cx + Math.cos(a) * 11);
          const gy = Math.round(cy + Math.sin(a) * 11);
          px(ctx, gx - 1, gy - 1, color, 3, 3);
        }
        px(ctx, cx - 1, cy - 1, color, 3, 3);
        break;
      }
      case 'fauna': {
        pxLine(ctx, cx, cy + 11, cx, cy - 8, color);
        pxEllipse(ctx, cx - 5, cy - 2, 5, 3, color, 10);
        pxEllipse(ctx, cx + 5, cy - 5, 5, 3, accent, 10);
        pxEllipse(ctx, cx + 4, cy + 3, 4, 2, color, 12);
        px(ctx, cx, cy - 10, accent, 2, 2);
        break;
      }
      case 'umbra': {
        pxCircle(ctx, cx, cy, 10, color);
        pxCircle(ctx, cx, cy, 11, accent);
        for (let y = -7; y <= 7; y++) {
          for (let x = -7; x <= 7; x++) {
            if (x * x + y * y <= 49) px(ctx, cx + x, cy + y, '#594534');
          }
        }
        pxLine(ctx, cx - 15, cy, cx - 11, cy, color);
        pxLine(ctx, cx + 11, cy, cx + 15, cy, color);
        break;
      }
      case 'fate': {
        pxCircle(ctx, cx, cy, 11, accent);
        pxLine(ctx, cx, cy - 14, cx, cy + 14, color);
        pxLine(ctx, cx - 14, cy, cx + 14, cy, color);
        pxLine(ctx, cx - 6, cy - 6, cx + 6, cy + 6, accent);
        pxLine(ctx, cx + 6, cy - 6, cx - 6, cy + 6, accent);
        px(ctx, cx - 1, cy - 1, color, 3, 3);
        break;
      }
      default: {
        pxLine(ctx, cx, cy - 13, cx + 13, cy, color);
        pxLine(ctx, cx + 13, cy, cx, cy + 13, color);
        pxLine(ctx, cx, cy + 13, cx - 13, cy, color);
        pxLine(ctx, cx - 13, cy, cx, cy - 13, color);
        pxCircle(ctx, cx, cy, 6, accent);
        px(ctx, cx - 1, cy - 1, color, 3, 3);
        break;
      }
    }
  }

  // 待启封蜡封信笺卡背（75x105 像素）
  function drawCardBack(canvas, card, tick = 0) {
    const W = 75, H = 105;
    if (canvas.width !== W) { canvas.width = W; canvas.height = H; }
    const ctx = canvas.getContext('2d');
    const isEX = card.rarity.id === 'EX';
    const borderCol = isEX ? PASTEL_PRISM[Math.floor(tick * 4) % PASTEL_PRISM.length] : card.rarity.color;

    // 暖米信封纸底
    ctx.fillStyle = '#f8f1e1';
    ctx.fillRect(0, 0, W, H);

    // 信封双细线边框
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1;
    ctx.strokeRect(3.5, 3.5, W - 7, H - 7);
    ctx.strokeStyle = '#d4c4a8';
    ctx.strokeRect(6.5, 6.5, W - 13, H - 13);

    // 四角复古印点
    [[9, 9], [W - 11, 9], [9, H - 11], [W - 11, H - 11]].forEach(([x, y]) => {
      px(ctx, x, y, borderCol, 2, 2);
    });

    // 中央星象火漆印环
    const cx = Math.floor(W / 2), cy = Math.floor(H / 2);
    pxCircle(ctx, cx, cy, 24, '#dfd2b8');
    pxCircle(ctx, cx, cy, 21, borderCol);

    for (let i = 0; i < 8; i++) {
      const a = tick * 0.7 + (i * Math.PI) / 4;
      px(ctx, cx + Math.cos(a) * 24, cy + Math.sin(a) * 24, i % 2 === 0 ? '#594534' : borderCol);
    }

    drawAspectSymbol(ctx, card.aspect.id, cx, cy, card.aspect.color, card.aspect.accent, tick);
  }

  // 卡面星象手绘插画（100x45 像素）
  function drawEmblemCanvas(canvas, card, tick = 0) {
    const W = 100, H = 45;
    if (canvas.width !== W) { canvas.width = W; canvas.height = H; }
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#f2ead9';
    ctx.fillRect(0, 0, W, H);

    // 极淡的四角准星线
    px(ctx, 4, 4, '#d4c4a8', 4, 1); px(ctx, 4, 4, '#d4c4a8', 1, 4);
    px(ctx, W - 8, 4, '#d4c4a8', 4, 1); px(ctx, W - 5, 4, '#d4c4a8', 1, 4);
    px(ctx, 4, H - 5, '#d4c4a8', 4, 1); px(ctx, 4, H - 8, '#d4c4a8', 1, 4);

    const cx = 50, cy = 22;
    const { color, accent, motion } = card.aspect;

    for (let i = 0; i < 16; i++) {
      const seed = i * 19.37;
      let x, y;
      if (motion === 'rise') {
        x = (seed * 7.3) % W;
        y = H - ((tick * 10 + seed * 5) % H);
      } else if (motion === 'fall') {
        x = (seed * 9.1 + Math.sin(tick + i) * 3) % W;
        y = (tick * 8 + seed * 4) % H;
      } else if (motion === 'orbit') {
        const a = tick * (0.5 + (i % 3) * 0.2) + seed;
        const r = 16 + (i % 4) * 7;
        x = cx + Math.cos(a) * r * 1.35;
        y = cy + Math.sin(a) * r * 0.52;
      } else if (motion === 'spark') {
        x = cx + Math.cos(seed + Math.floor(tick * 6)) * (12 + (i % 5) * 6);
        y = cy + Math.sin(seed * 1.7 + Math.floor(tick * 6)) * (6 + (i % 4) * 3);
      } else {
        x = (seed * 11 + Math.sin(tick + i) * 5 + W) % W;
        y = (seed * 6.3 + Math.cos(tick + i) * 3 + H) % H;
      }
      px(ctx, x, y, i % 2 === 0 ? accent : '#cbbba0');
    }

    pxCircle(ctx, cx, cy, 18, '#dcd0b8');
    pxCircle(ctx, cx, cy, 16, color);

    drawAspectSymbol(ctx, card.aspect.id, cx, cy, color, accent, tick);
  }

  // =========================================================================
  // 3. 32x32 高多样化像素 RPG 角色头像（8 种族 + 十二星象元素像素特效 + 生灵动物特征）
  // =========================================================================
  function drawFaunaAnimalFeatures(ctx, a, seed) {
    const race = a.raceId || 'human';
    // 已有兽耳或龙角则不重复叠画，改为补充灵动细节
    if (race === 'beastkin' || race === 'dragonkin') return;
    const hc = a.hairColor || '#6e4e38';
    const hHi = a.hairHi || hc;
    const variant = Math.abs(seed || 0) % 4;

    if (variant === 0) {
      // 灵巧狐耳 / 猫耳
      px(ctx, 8, 3, hc, 4, 4);
      px(ctx, 9, 2, hc, 2, 2);
      px(ctx, 9, 4, '#f0a8b4', 2, 2);
      px(ctx, 20, 3, hc, 4, 4);
      px(ctx, 21, 2, hc, 2, 2);
      px(ctx, 21, 4, '#f0a8b4', 2, 2);
    } else if (variant === 1) {
      // 竖起的长兔耳
      px(ctx, 10, 1, hc, 3, 6);
      px(ctx, 11, 2, '#f2b3bf', 1, 4);
      px(ctx, 19, 1, hc, 3, 6);
      px(ctx, 20, 2, '#f2b3bf', 1, 4);
    } else if (variant === 2) {
      // 森林小鹿角 + 一片嫩绿小叶
      px(ctx, 8, 2, '#7d5638', 1, 5);
      px(ctx, 6, 3, '#7d5638', 2, 1);
      px(ctx, 7, 1, '#9e704b', 1, 2);
      px(ctx, 23, 2, '#7d5638', 1, 5);
      px(ctx, 24, 3, '#7d5638', 2, 1);
      px(ctx, 24, 1, '#9e704b', 1, 2);
      px(ctx, 25, 1, '#68cf5d', 2, 2);
    } else {
      // 圆润小熊耳 + 可爱浅胡须
      px(ctx, 7, 4, hc, 4, 4);
      px(ctx, 8, 5, '#e6b09c', 2, 2);
      px(ctx, 21, 4, hc, 4, 4);
      px(ctx, 22, 5, '#e6b09c', 2, 2);
      px(ctx, 9, 17, hHi, 2, 1);
      px(ctx, 21, 17, hHi, 2, 1);
    }
  }

  function drawAspectAvatarOverlay(ctx, card, isCustom) {
    if (!card || !card.aspect) return;
    const aspId = card.aspect.id;
    const tier = card.core ? card.core.tier : 1;
    const coreName = card.core ? String(card.core.name || '') : '';
    const strong = tier >= 3 || coreName.includes('惊雷') || coreName.includes('烈焰');

    switch (aspId) {
      case 'volt': {
        // 掣电象（雷电）：人物两侧跃动明黄与天蓝电弧（如「惊雷」更密集！）
        // 左侧黄色折线电弧
        px(ctx, 3, 5, '#ffe033', 2, 1);
        px(ctx, 2, 6, '#ffe033', 2, 2);
        px(ctx, 4, 8, '#fff8a6', 2, 2);
        px(ctx, 2, 10, '#ffe033', 2, 2);
        px(ctx, 3, 12, '#ffffff', 1, 1);
        // 左侧蓝色辅电弧
        px(ctx, 1, 17, '#38b6ff', 2, 2);
        px(ctx, 3, 19, '#99e6ff', 2, 2);
        px(ctx, 2, 21, '#38b6ff', 2, 1);
        // 右侧蓝黄交错电弧
        px(ctx, 27, 4, '#38b6ff', 2, 2);
        px(ctx, 26, 6, '#99e6ff', 2, 2);
        px(ctx, 28, 8, '#38b6ff', 2, 2);
        px(ctx, 26, 10, '#ffffff', 1, 1);
        px(ctx, 28, 15, '#ffe033', 2, 2);
        px(ctx, 26, 17, '#fff8a6', 2, 2);
        px(ctx, 28, 19, '#ffe033', 2, 2);
        if (strong) {
          // 高阶雷电强化双弧与顶部火花
          px(ctx, 5, 2, '#ffe033', 2, 1); px(ctx, 4, 3, '#38b6ff', 2, 1);
          px(ctx, 25, 2, '#ffe033', 2, 1); px(ctx, 26, 13, '#38b6ff', 2, 1);
          px(ctx, 4, 15, '#ffe033', 1, 2); px(ctx, 29, 12, '#ffffff', 1, 1);
        }
        break;
      }
      case 'ember': {
        // 烬火象（火焰）：左右肩侧升腾红橙金三层像素烈焰 + 漂浮火星
        // 左下火舌
        px(ctx, 1, 23, '#d9381e', 4, 6);
        px(ctx, 2, 20, '#ff7a21', 3, 5);
        px(ctx, 3, 18, '#ffd947', 2, 4);
        px(ctx, 3, 24, '#fff7bd', 1, 2);
        // 右下火舌
        px(ctx, 27, 23, '#d9381e', 4, 6);
        px(ctx, 27, 20, '#ff7a21', 3, 5);
        px(ctx, 27, 18, '#ffd947', 2, 4);
        px(ctx, 28, 24, '#fff7bd', 1, 2);
        // 上空火星
        px(ctx, 4, 11, '#ff7a21', 1, 2); px(ctx, 3, 7, '#ffd947', 1, 1);
        px(ctx, 27, 10, '#ff7a21', 1, 2); px(ctx, 28, 6, '#ffd947', 1, 1);
        if (strong) {
          px(ctx, 5, 15, '#ffd947', 1, 2); px(ctx, 26, 14, '#ff7a21', 1, 2);
          px(ctx, 2, 14, '#fff7bd', 1, 1); px(ctx, 29, 13, '#fff7bd', 1, 1);
        }
        break;
      }
      case 'frost': {
        // 霜镜像（冰雪）：左右浮动菱形冰晶与像素雪花
        // 左上雪花
        px(ctx, 3, 6, '#ffffff', 1, 3); px(ctx, 2, 7, '#8be4ff', 3, 1);
        // 右上冰晶
        px(ctx, 27, 5, '#42a8d9', 2, 4); px(ctx, 28, 6, '#d9f8ff', 1, 2);
        // 左右下冰凌棱柱
        px(ctx, 2, 18, '#42a8d9', 2, 5); px(ctx, 3, 17, '#ffffff', 1, 4);
        px(ctx, 27, 19, '#8be4ff', 3, 1); px(ctx, 28, 18, '#ffffff', 1, 3);
        px(ctx, 5, 13, '#d9f8ff', 1, 1); px(ctx, 26, 13, '#8be4ff', 1, 1);
        break;
      }
      case 'fauna': {
        // 万灵象（草木与生灵）：角落萌发翠绿嫩叶藤蔓 + 灵动小彩蝶/光点
        // 左下绿叶藤蔓
        px(ctx, 2, 23, '#3b8c42', 2, 5);
        px(ctx, 1, 21, '#68cf5d', 3, 2);
        px(ctx, 4, 24, '#8ee87b', 2, 2);
        // 右下绿叶 + 小花蕾
        px(ctx, 28, 22, '#3b8c42', 2, 6);
        px(ctx, 27, 20, '#68cf5d', 3, 2);
        px(ctx, 26, 23, '#8ee87b', 2, 2);
        // 右上角像素小彩蝶（两翼+身躯）
        px(ctx, 26, 6, '#ffe066', 2, 2);
        px(ctx, 29, 6, '#ffe066', 2, 2);
        px(ctx, 28, 6, '#6e4c2e', 1, 3);
        px(ctx, 27, 8, '#ff9ec2', 1, 1);
        px(ctx, 29, 8, '#ff9ec2', 1, 1);
        // 左上悬浮微光嫩芽点
        px(ctx, 3, 9, '#8ee87b', 2, 1); px(ctx, 4, 8, '#d9ffb8', 1, 1);
        break;
      }
      case 'chrono': {
        // 时砂象（时间）：右上角迷你金色沙漏 + 左侧漂浮金砂与指针刻度
        px(ctx, 26, 4, '#c7922e', 5, 1);
        px(ctx, 27, 5, '#ffe585', 3, 2);
        px(ctx, 28, 7, '#fff7cc', 1, 1);
        px(ctx, 27, 8, '#5eb59f', 3, 2);
        px(ctx, 26, 10, '#c7922e', 5, 1);
        // 左侧流逝金砂颗粒
        px(ctx, 3, 7, '#ffe585', 2, 2);
        px(ctx, 2, 13, '#5eb59f', 1, 2);
        px(ctx, 4, 18, '#e8be46', 2, 1);
        px(ctx, 27, 17, '#ffe585', 1, 2);
        break;
      }
      case 'void': {
        // 折空象（空间）：紫蓝裂隙折纹 + 悬浮异次元小方块
        px(ctx, 2, 6, '#7952c7', 3, 3); px(ctx, 3, 7, '#e2d1ff', 1, 1);
        px(ctx, 3, 15, '#4c2e85', 1, 5); px(ctx, 4, 16, '#b594ff', 1, 3);
        px(ctx, 27, 7, '#4c2e85', 1, 5); px(ctx, 28, 8, '#b594ff', 1, 3);
        px(ctx, 26, 18, '#7952c7', 3, 3); px(ctx, 27, 19, '#e2d1ff', 1, 1);
        break;
      }
      case 'dream': {
        // 织梦象（梦境）：左上弯月 + 右侧粉紫梦境气泡与星光
        px(ctx, 3, 4, '#ffe585', 2, 4); px(ctx, 2, 5, '#ffe585', 1, 2); px(ctx, 4, 5, '#ffffff', 1, 1);
        px(ctx, 27, 6, '#f294bd', 3, 3); px(ctx, 28, 7, '#fff0f7', 1, 1);
        px(ctx, 26, 14, '#b894ff', 2, 2);
        px(ctx, 3, 17, '#f294bd', 2, 2);
        px(ctx, 28, 20, '#ffd1e8', 1, 1);
        break;
      }
      case 'resonance': {
        // 灵律象（音律声波）：右上八分音符 ♪ + 左侧碧青声波弧
        px(ctx, 28, 5, '#3b8282', 1, 5);
        px(ctx, 29, 5, '#68d4d4', 2, 2);
        px(ctx, 26, 9, '#3b8282', 3, 2);
        px(ctx, 27, 9, '#a8f5f5', 1, 1);
        // 左侧音波脉动
        px(ctx, 2, 10, '#47c9c9', 1, 5);
        px(ctx, 4, 11, '#a8f5f5', 1, 3);
        px(ctx, 27, 17, '#47c9c9', 1, 4);
        px(ctx, 29, 16, '#ffe073', 1, 2);
        break;
      }
      case 'gear': {
        // 机巧象（机械齿轮）：左上与右下精致黄铜小齿轮
        px(ctx, 2, 6, '#c78c38', 3, 3);
        px(ctx, 3, 5, '#f2cc73', 1, 5);
        px(ctx, 1, 7, '#f2cc73', 5, 1);
        px(ctx, 3, 7, '#5c3b16', 1, 1);
        // 右下齿轮
        px(ctx, 27, 18, '#c78c38', 3, 3);
        px(ctx, 28, 17, '#f2cc73', 1, 5);
        px(ctx, 26, 19, '#f2cc73', 5, 1);
        px(ctx, 28, 19, '#5c3b16', 1, 1);
        px(ctx, 27, 8, '#ebe6dc', 2, 1); // 蒸汽微烟
        break;
      }
      case 'umbra': {
        // 渊印象（暗影）：左右底部升腾紫黑影丝 + 幽微魂火
        px(ctx, 1, 22, '#2b223b', 3, 8);
        px(ctx, 2, 18, '#5b4b7a', 2, 5);
        px(ctx, 3, 15, '#b8a6e6', 1, 2);
        px(ctx, 28, 22, '#2b223b', 3, 8);
        px(ctx, 28, 18, '#5b4b7a', 2, 5);
        px(ctx, 28, 15, '#b8a6e6', 1, 2);
        px(ctx, 4, 8, '#d4c4ff', 1, 1); px(ctx, 27, 7, '#d4c4ff', 1, 1);
        break;
      }
      case 'fate': {
        // 天命象（命运）：四角金芒星辉 + 角落绯红命运丝线
        px(ctx, 3, 5, '#f5c438', 1, 3); px(ctx, 2, 6, '#f5c438', 3, 1); px(ctx, 3, 6, '#ffffff', 1, 1);
        px(ctx, 28, 6, '#f5c438', 1, 3); px(ctx, 27, 7, '#f5c438', 3, 1); px(ctx, 28, 7, '#ffffff', 1, 1);
        pxLine(ctx, 1, 21, 5, 18, '#d94545');
        pxLine(ctx, 26, 20, 30, 17, '#d94545');
        break;
      }
      case 'axiom': {
        // 界律象（公理几何）：边角金棕法阵准星与悬浮菱晶
        px(ctx, 2, 3, '#c99c38', 3, 1); px(ctx, 2, 3, '#c99c38', 1, 3);
        px(ctx, 27, 3, '#c99c38', 3, 1); px(ctx, 29, 3, '#c99c38', 1, 3);
        px(ctx, 3, 16, '#e0b84c', 1, 3); px(ctx, 2, 17, '#fff3cc', 3, 1);
        px(ctx, 28, 16, '#e0b84c', 1, 3); px(ctx, 27, 17, '#fff3cc', 3, 1);
        break;
      }
    }

    // 避免未使用参数警告
    void isCustom;
  }

  function hasRarityAura(card) {
    if (!card || !card.aspect) return false;
    // 仅 R 级及以上（R / SR / SSR / UR / EX）显示元素特效与生灵动物特征；R 以下（N 寻常）保持纯粹头像
    if (typeof card.rarityIndex === 'number') return card.rarityIndex >= 1;
    return Boolean(card.rarity && card.rarity.id !== 'N');
  }

  function drawAvatar(canvas, traveler, card = null) {
    const customArt = traveler && (traveler.easterEggId || traveler.specialAvatar);
    if (customArt && window.RIFT_EASTER_EGGS) {
      window.RIFT_EASTER_EGGS.drawAvatar(canvas, customArt);
      if (hasRarityAura(card)) drawAspectAvatarOverlay(canvas.getContext('2d'), card, true);
      return;
    }
    const W = 32, H = 32;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const a = traveler.avatar;
    const race = a.raceId || 'human';

    // 界域柔和背景 + 细微点阵
    ctx.fillStyle = a.bg;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = a.bgAccent;
    ctx.globalAlpha = 0.22;
    for (let i = 0; i < 7; i++) {
      ctx.fillRect((i * 7 + 3) % 28, (i * 5 + 2) % 15, 1, 1);
    }
    ctx.fillRect(0, 24, W, 8);
    ctx.globalAlpha = 1;

    // 机关偶：脑后探出的黄铜发条钥匙
    if (race === 'automaton') {
      px(ctx, 22, 10, '#a67b32', 4, 2);
      px(ctx, 25, 8, '#d9ab52', 3, 2);
      px(ctx, 25, 12, '#d9ab52', 3, 2);
      px(ctx, 27, 9, '#a67b32', 1, 4);
    }

    // 脑后长发 / 双马尾底层
    if (a.hairStyle === 2 || a.hairStyle === 4 || a.hairStyle === 6 || a.hairStyle === 10) {
      px(ctx, 7, 10, a.hairLo, 18, 16);
      px(ctx, 8, 10, a.hairColor, 16, 15);
    } else if (a.hairStyle === 8) {
      // 双马尾
      px(ctx, 4, 11, a.hairLo, 4, 14);
      px(ctx, 5, 11, a.hairColor, 3, 13);
      px(ctx, 24, 11, a.hairLo, 4, 14);
      px(ctx, 24, 11, a.hairColor, 3, 13);
    }

    // 肩膀与衣服底色 + 阴影层次
    px(ctx, 6, 23, a.outfitColor, 20, 9);
    px(ctx, 5, 25, a.outfitColor, 22, 7);
    px(ctx, 5, 25, a.outfitLo, 2, 7);
    px(ctx, 25, 25, a.outfitLo, 2, 7);
    px(ctx, 7, 29, a.outfitLo, 18, 3);

    // 6 种服饰领口款式
    if (a.outfitStyle === 0) {
      // V 领毛衣 + 内搭
      px(ctx, 13, 23, a.accentColor, 6, 4);
      px(ctx, 14, 26, a.accentColor, 4, 3);
    } else if (a.outfitStyle === 1) {
      // 帅气高领立领风衣
      px(ctx, 10, 21, a.outfitLo, 12, 4);
      px(ctx, 11, 22, a.accentColor, 10, 2);
      px(ctx, 15, 25, a.accentColor, 2, 7);
    } else if (a.outfitStyle === 2) {
      // 旅人斗篷 + 金属扣
      px(ctx, 7, 23, a.outfitLo, 18, 3);
      px(ctx, 8, 24, a.accentColor, 16, 2);
      px(ctx, 15, 25, '#e3b854', 2, 2);
    } else if (a.outfitStyle === 3) {
      // 学院衬衫领带
      px(ctx, 12, 23, '#faf5e8', 8, 4);
      px(ctx, 15, 24, a.accentColor, 2, 7);
    } else if (a.outfitStyle === 4) {
      // 交领和风 / 长袍
      pxLine(ctx, 11, 23, 19, 31, a.accentColor);
      pxLine(ctx, 20, 23, 14, 29, a.accentColor);
      pxLine(ctx, 12, 23, 20, 31, '#faf5e8');
    } else {
      // 科幻/工装肩章夹克
      px(ctx, 6, 23, a.accentColor, 4, 2);
      px(ctx, 22, 23, a.accentColor, 4, 2);
      px(ctx, 14, 23, a.outfitLo, 4, 9);
      px(ctx, 15, 24, a.accentColor, 2, 2);
    }

    // 脖子与下巴阴影
    px(ctx, 14, 20, a.skinShade, 4, 2);
    px(ctx, 14, 21, a.skin, 4, 3);

    // 脸型轮廓与柔和立体阴影
    px(ctx, 10, 9, a.skin, 12, 12);
    px(ctx, 11, 8, a.skin, 10, 13);
    px(ctx, 11, 20, a.skinShade, 10, 1); // 下巴微影
    px(ctx, 10, 18, a.skinShade, 1, 2);
    px(ctx, 21, 18, a.skinShade, 1, 2);

    // 耳朵（精灵为标志性长尖耳！）
    if (race === 'elf') {
      px(ctx, 6, 13, a.skin, 4, 2);
      px(ctx, 5, 12, a.skin, 2, 1);
      px(ctx, 7, 15, a.skinShade, 3, 1);
      px(ctx, 22, 13, a.skin, 4, 2);
      px(ctx, 25, 12, a.skin, 2, 1);
      px(ctx, 22, 15, a.skinShade, 3, 1);
    } else if (race === 'android') {
      // 仿生人金属耳麦模块
      px(ctx, 9, 13, '#677282', 1, 4);
      px(ctx, 22, 13, '#677282', 1, 4);
      px(ctx, 9, 14, a.ledColor, 1, 2);
      px(ctx, 22, 14, a.ledColor, 1, 2);
    } else {
      px(ctx, 9, 14, a.skin, 1, 3);
      px(ctx, 22, 14, a.skin, 1, 3);
      px(ctx, 9, 16, a.skinShade, 1, 1);
      px(ctx, 22, 16, a.skinShade, 1, 1);
    }

    // 种族面部细节（仿生缝线/光点、月眠族月牙、发条偶人铆钉）
    if (race === 'android') {
      px(ctx, 11, 17, a.skinShade, 2, 1);
      px(ctx, 19, 17, a.skinShade, 2, 1);
      px(ctx, 20, 16, a.ledColor, 1, 1);
    } else if (race === 'automaton') {
      px(ctx, 11, 17, '#a88340', 1, 1);
      px(ctx, 20, 17, '#a88340', 1, 1);
    } else if (a.blush) {
      px(ctx, 11, 17, '#e08b90', 2, 1);
      px(ctx, 19, 17, '#e08b90', 2, 1);
    }

    // 清晰可见的独立瞳色（含异色瞳 + 眼白高光，深黑肤色也极清晰）
    const eyeL = a.eyeLeft || '#241b16';
    const eyeR = a.eyeRight || eyeL;
    const sclera = race === 'android' ? '#202633' : '#fffdf7';

    if (a.eyeStyle === 0) {
      // 明亮大眼（清晰可见瞳色）
      px(ctx, 11, 13, sclera, 3, 3);
      px(ctx, 18, 13, sclera, 3, 3);
      px(ctx, 12, 13, eyeL, 2, 3);
      px(ctx, 18, 13, eyeR, 2, 3);
      px(ctx, 12, 13, '#ffffff', 1, 1);
      px(ctx, 18, 13, '#ffffff', 1, 1);
    } else if (a.eyeStyle === 1) {
      // 温和眯眼微露瞳光
      px(ctx, 11, 14, '#241b16', 3, 1);
      px(ctx, 18, 14, '#241b16', 3, 1);
      px(ctx, 12, 15, eyeL, 2, 1);
      px(ctx, 18, 15, eyeR, 2, 1);
    } else if (a.eyeStyle === 2) {
      // 冷静半睁眼（带眉影与彩色瞳孔）
      px(ctx, 11, 13, '#2b221c', 3, 1);
      px(ctx, 18, 13, '#2b221c', 3, 1);
      px(ctx, 11, 14, sclera, 3, 2);
      px(ctx, 18, 14, sclera, 3, 2);
      px(ctx, 12, 14, eyeL, 2, 2);
      px(ctx, 18, 14, eyeR, 2, 2);
    } else if (a.eyeStyle === 3) {
      // 锐利星瞳（纯色发光感）
      px(ctx, 11, 13, '#1f1814', 3, 3);
      px(ctx, 18, 13, '#1f1814', 3, 3);
      px(ctx, 12, 14, eyeL, 2, 2);
      px(ctx, 18, 14, eyeR, 2, 2);
      px(ctx, 12, 13, '#ffffff', 1, 1);
      px(ctx, 19, 13, '#ffffff', 1, 1);
    } else {
      // 经典灵动双眸
      px(ctx, 11, 14, sclera, 3, 2);
      px(ctx, 18, 14, sclera, 3, 2);
      px(ctx, 12, 14, eyeL, 2, 2);
      px(ctx, 18, 14, eyeR, 2, 2);
      px(ctx, 12, 14, '#ffffff', 1, 1);
      px(ctx, 18, 14, '#ffffff', 1, 1);
    }

    // 嘴巴（smirk 特征为不对称冷笑）
    if (a.traitId === 'smirk') {
      px(ctx, 14, 18, '#874c45', 3, 1);
      px(ctx, 17, 17, '#874c45', 1, 1);
    } else {
      px(ctx, 15, 18, '#9e5c52', 2, 1);
    }

    // 特征面部微细节（刀疤、黑眼圈、泪痣、雀斑、胎记、哭痕、眉钉）
    if (a.traitId === 'dark_circles') {
      px(ctx, 11, 16, '#6e6478', 3, 1);
      px(ctx, 18, 16, '#6e6478', 3, 1);
    } else if (a.traitId === 'teary_eyes') {
      px(ctx, 11, 16, '#e08b96', 3, 1);
      px(ctx, 18, 16, '#e08b96', 3, 1);
      px(ctx, 11, 17, '#9cd4e8', 1, 1);
      px(ctx, 20, 17, '#9cd4e8', 1, 1);
    } else if (a.traitId === 'tear_mole') {
      px(ctx, 20, 16, '#362720', 1, 1);
    } else if (a.traitId === 'freckles') {
      px(ctx, 11, 16, '#9c6848', 1, 1);
      px(ctx, 13, 17, '#9c6848', 1, 1);
      px(ctx, 18, 17, '#9c6848', 1, 1);
      px(ctx, 20, 16, '#9c6848', 1, 1);
      px(ctx, 15, 16, '#9c6848', 1, 1);
    } else if (a.traitId === 'birthmark') {
      px(ctx, 19, 16, '#b57b78', 2, 2);
      px(ctx, 20, 18, '#b57b78', 1, 1);
    } else if (a.traitId === 'scar_eye') {
      pxLine(ctx, 11, 11, 14, 18, '#9e4742');
      px(ctx, 12, 12, '#c96b65', 1, 1);
    } else if (a.traitId === 'brow_piercing') {
      px(ctx, 19, 11, '#e6edf2', 1, 1);
      px(ctx, 21, 11, '#c4cfd9', 1, 1);
    }

    // 12 种带层次与高光的像素发型
    const hc = a.hairColor;
    const hHi = a.hairHi || hc;
    const hLo = a.hairLo || hc;

    px(ctx, 10, 6, hc, 12, 4);
    px(ctx, 9, 8, hc, 14, 3);
    px(ctx, 11, 7, hHi, 8, 1); // 顶部自然发丝高光

    if (a.hairStyle === 0) {
      // 刺猬活力短发
      px(ctx, 10, 4, hc, 2, 2);
      px(ctx, 14, 3, hc, 3, 3);
      px(ctx, 19, 5, hc, 2, 2);
      px(ctx, 10, 10, hc, 2, 3);
      px(ctx, 20, 10, hc, 2, 3);
    } else if (a.hairStyle === 1) {
      // 齐刘海波波头
      px(ctx, 8, 10, hc, 2, 8);
      px(ctx, 22, 10, hc, 2, 8);
      px(ctx, 10, 10, hc, 12, 2);
      px(ctx, 11, 11, hLo, 10, 1);
    } else if (a.hairStyle === 2) {
      // 中分长直发
      px(ctx, 8, 9, hc, 3, 14);
      px(ctx, 21, 9, hc, 3, 14);
      px(ctx, 11, 10, hc, 3, 2);
      px(ctx, 18, 10, hc, 3, 2);
    } else if (a.hairStyle === 3) {
      // 斜分碎发
      px(ctx, 10, 10, hc, 8, 2);
      px(ctx, 9, 10, hc, 2, 6);
      px(ctx, 21, 10, hc, 2, 4);
      px(ctx, 12, 11, hLo, 5, 1);
    } else if (a.hairStyle === 4) {
      // 双丸子头
      px(ctx, 6, 4, hc, 4, 4);
      px(ctx, 22, 4, hc, 4, 4);
      px(ctx, 7, 5, hHi, 2, 1);
      px(ctx, 23, 5, hHi, 2, 1);
      px(ctx, 11, 10, hc, 10, 1);
    } else if (a.hairStyle === 5) {
      // 蓬松卷发 / 自然爆炸头
      px(ctx, 7, 5, hc, 18, 5);
      px(ctx, 7, 10, hc, 3, 5);
      px(ctx, 22, 10, hc, 3, 5);
      px(ctx, 10, 4, hc, 12, 2);
      px(ctx, 11, 6, hHi, 3, 1);
      px(ctx, 18, 6, hHi, 3, 1);
    } else if (a.hairStyle === 6) {
      // 飒爽高马尾 + 呆毛
      px(ctx, 14, 3, hc, 4, 3);
      px(ctx, 17, 2, hHi, 2, 2);
      px(ctx, 9, 10, hc, 2, 7);
      px(ctx, 21, 10, hc, 2, 7);
    } else if (a.hairStyle === 7) {
      // 复古毛线帽
      px(ctx, 9, 4, a.accentColor, 14, 5);
      px(ctx, 8, 8, a.outfitColor, 16, 2);
      px(ctx, 15, 3, '#faf5e8', 2, 1);
      px(ctx, 9, 10, hc, 2, 4);
      px(ctx, 21, 10, hc, 2, 4);
    } else if (a.hairStyle === 8) {
      // 活泼双马尾刘海
      px(ctx, 10, 10, hc, 12, 2);
      px(ctx, 8, 10, a.accentColor, 2, 1);
      px(ctx, 22, 10, a.accentColor, 2, 1);
    } else if (a.hairStyle === 9) {
      // 酷感背头 / 短寸
      px(ctx, 10, 5, hc, 12, 4);
      px(ctx, 12, 5, hHi, 8, 1);
      px(ctx, 9, 8, hLo, 1, 4);
      px(ctx, 22, 8, hLo, 1, 4);
    } else if (a.hairStyle === 10) {
      // 侧编长辫
      px(ctx, 9, 10, hc, 3, 14);
      px(ctx, 10, 15, a.accentColor, 2, 1);
      px(ctx, 10, 20, a.accentColor, 2, 1);
      px(ctx, 21, 10, hc, 2, 6);
    } else {
      // 慵懒遮额碎刘海
      px(ctx, 9, 10, hc, 14, 2);
      px(ctx, 10, 12, hc, 3, 1);
      px(ctx, 15, 12, hc, 2, 1);
      px(ctx, 19, 12, hc, 3, 1);
      px(ctx, 8, 10, hc, 2, 6);
      px(ctx, 22, 10, hc, 2, 6);
    }

    // 额头/头顶种族标志（兽耳、龙角、星环、月牙、仿生天线）
    if (race === 'beastkin') {
      // 萌系猫耳 / 狐耳
      px(ctx, 8, 3, hc, 4, 4);
      px(ctx, 9, 2, hc, 2, 2);
      px(ctx, 9, 4, '#e6a8a8', 2, 2);
      px(ctx, 20, 3, hc, 4, 4);
      px(ctx, 21, 2, hc, 2, 2);
      px(ctx, 21, 4, '#e6a8a8', 2, 2);
    } else if (race === 'dragonkin') {
      // 弯曲双龙角
      const hCol = a.hornColor || '#473830';
      px(ctx, 8, 4, hCol, 2, 4);
      px(ctx, 7, 2, hCol, 2, 3);
      px(ctx, 6, 1, hCol, 1, 2);
      px(ctx, 22, 4, hCol, 2, 4);
      px(ctx, 23, 2, hCol, 2, 3);
      px(ctx, 25, 1, hCol, 1, 2);
    } else if (race === 'starborn') {
      // 头顶悬浮星环 + 额间星印
      px(ctx, 11, 2, '#e3b24c', 10, 1);
      px(ctx, 10, 3, '#f7d983', 2, 1);
      px(ctx, 20, 3, '#f7d983', 2, 1);
      px(ctx, 15, 10, '#e3b24c', 2, 2);
    } else if (race === 'lunarian') {
      // 额前弯月印记
      px(ctx, 15, 10, '#d6c8f0', 2, 1);
      px(ctx, 14, 11, '#d6c8f0', 1, 1);
      px(ctx, 15, 12, '#d6c8f0', 2, 1);
    } else if (race === 'android') {
      // 微型头顶信号天线
      px(ctx, 21, 3, '#7b8799', 1, 4);
      px(ctx, 21, 2, a.ledColor, 2, 1);
    }

    // 7 种配饰
    if (a.accessory === 1) {
      // 细框眼镜
      px(ctx, 10, 12, '#594534', 5, 1);
      px(ctx, 17, 12, '#594534', 5, 1);
      px(ctx, 10, 16, '#594534', 5, 1);
      px(ctx, 17, 16, '#594534', 5, 1);
      px(ctx, 15, 14, '#594534', 2, 1);
    } else if (a.accessory === 2) {
      // 酷黑像素墨镜
      px(ctx, 10, 13, '#1f1b1a', 5, 3);
      px(ctx, 17, 13, '#1f1b1a', 5, 3);
      px(ctx, 15, 14, '#1f1b1a', 2, 1);
      px(ctx, 11, 14, '#d9c59a', 1, 1);
      px(ctx, 18, 14, '#d9c59a', 1, 1);
    } else if (a.accessory === 3) {
      // 神秘单眼眼罩
      px(ctx, 17, 13, '#2b221c', 5, 3);
      pxLine(ctx, 10, 10, 21, 14, '#2b221c');
    } else if (a.accessory === 4) {
      // 复古头戴耳机
      px(ctx, 7, 12, '#c48f3e', 2, 5);
      px(ctx, 23, 12, '#c48f3e', 2, 5);
      px(ctx, 9, 5, '#c48f3e', 14, 1);
    } else if (a.accessory === 5) {
      // 星芒发卡
      px(ctx, 19, 8, '#e3b24c', 3, 1);
      px(ctx, 20, 7, '#e3b24c', 1, 3);
    } else if (a.accessory === 6) {
      // 暖色围巾
      px(ctx, 10, 21, a.accentColor, 12, 3);
      px(ctx, 18, 24, a.accentColor, 3, 6);
    } else if (a.accessory === 7) {
      // 金色小耳环
      px(ctx, 9, 17, '#e3b24c', 1, 2);
      px(ctx, 22, 17, '#e3b24c', 1, 2);
    }

    // 专属特征顶层像素覆盖（确保清晰醒目不被头发或衣领遮挡）
    const tid = a.traitId;
    if (tid === 'white_streak') {
      // 左额一缕醒目白发挑染
      px(ctx, 11, 7, '#ffffff', 2, 5);
      px(ctx, 10, 11, '#f0eee9', 2, 2);
    } else if (tid === 'frosted_tips') {
      // 发梢点缀霜白
      px(ctx, 8, 15, '#f2f5fa', 2, 2);
      px(ctx, 22, 15, '#f2f5fa', 2, 2);
      px(ctx, 10, 11, '#e8eff7', 2, 1);
      px(ctx, 20, 11, '#e8eff7', 2, 1);
    } else if (tid === 'bandaid') {
      // 鼻梁创可贴
      px(ctx, 13, 15, '#e8cfa9', 6, 2);
      px(ctx, 15, 15, '#faf3e3', 2, 2);
    } else if (tid === 'cheek_gauze') {
      // 左颊白色纱布
      px(ctx, 10, 16, '#f7f5f0', 4, 3);
      px(ctx, 11, 17, '#d9d3c7', 2, 1);
    } else if (tid === 'mask') {
      // 素色防尘口罩
      px(ctx, 11, 16, '#f2eee4', 10, 4);
      px(ctx, 12, 19, '#dfd8c8', 8, 1);
      px(ctx, 10, 16, '#c7bfb0', 1, 2);
      px(ctx, 21, 16, '#c7bfb0', 1, 2);
    } else if (tid === 'monocle') {
      // 右眼黄铜单片眼镜 + 细链
      px(ctx, 17, 12, '#d4a13c', 5, 1);
      px(ctx, 17, 16, '#d4a13c', 5, 1);
      px(ctx, 17, 13, '#d4a13c', 1, 3);
      px(ctx, 21, 13, '#d4a13c', 1, 3);
      px(ctx, 22, 16, '#b5842a', 1, 5);
    } else if (tid === 'ahoge') {
      // 头顶翘起一撮呆毛
      px(ctx, 15, 4, hc, 2, 2);
      px(ctx, 16, 2, hc, 2, 2);
      px(ctx, 18, 2, hHi, 2, 1);
    } else if (tid === 'headband') {
      // 额头旧布头带
      px(ctx, 9, 9, a.accentColor, 14, 2);
      px(ctx, 22, 10, a.accentColor, 2, 3);
    } else if (tid === 'straw') {
      // 嘴角斜叼一根青草茎
      pxLine(ctx, 16, 18, 22, 20, '#6fa352');
      px(ctx, 22, 19, '#9cd474', 2, 1);
    } else if (tid === 'flower_hair') {
      // 鬓边一朵像素小花
      px(ctx, 20, 8, '#f29eb0', 3, 1);
      px(ctx, 21, 7, '#f29eb0', 1, 3);
      px(ctx, 21, 8, '#f5d45e', 1, 1);
    } else if (tid === 'paper_crane') {
      // 头顶停着一只小白纸鹤
      px(ctx, 13, 3, '#faf8f2', 6, 2);
      px(ctx, 15, 1, '#ffffff', 2, 3);
      px(ctx, 18, 2, '#e3ddd0', 2, 1);
      px(ctx, 12, 2, '#e3ddd0', 2, 1);
    } else if (tid === 'firefly_shoulder') {
      // 肩头微光萤火
      px(ctx, 5, 20, '#f7d968', 2, 2);
      px(ctx, 6, 20, '#ffffff', 1, 1);
      px(ctx, 25, 18, '#d9f27e', 2, 2);
      px(ctx, 26, 18, '#ffffff', 1, 1);
      px(ctx, 8, 17, '#f7d968', 1, 1);
    }

    // 仅 R 级及以上按超能力星象叠加动物特征（万灵象）与元素氛围特效（雷/火/冰/木/时/空/梦/音/机/影/命/律）
    if (hasRarityAura(card)) {
      if (card.aspect.id === 'fauna') {
        drawFaunaAnimalFeatures(ctx, a, card.seed || 0);
      }
      drawAspectAvatarOverlay(ctx, card, false);
    }
  }

  // =========================================================================
  // 4. 放大版五圈精细六维雷达图（110x110 像素 · 支持 ∞ 破格刺穿外框！）
  // =========================================================================
  const RADAR_RADII = [0.08, 0.17, 0.27, 0.38, 0.50, 0.62, 0.74, 0.86, 0.98, 1.28];

  function drawRadar(canvas, statValues, color, progress = 1) {
    const W = 110, H = 110;
    if (canvas.width !== W) { canvas.width = W; canvas.height = H; }
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);

    const cx = 55, cy = 55, maxR = 34;
    const angles = [];
    for (let i = 0; i < 6; i++) {
      angles.push((-90 + i * 60) * (Math.PI / 180));
    }

    // 五圈精细同心六边形（对应 E / C / A / SS / SSS 五级量尺）
    [0.2, 0.4, 0.6, 0.8, 1.0].forEach((scale, idx) => {
      const col = idx === 4 ? '#8c775c' : idx === 2 ? '#c2b297' : '#ded2bc';
      for (let i = 0; i < 6; i++) {
        const a1 = angles[i], a2 = angles[(i + 1) % 6];
        pxLine(ctx, cx + Math.cos(a1) * maxR * scale, cy + Math.sin(a1) * maxR * scale,
                    cx + Math.cos(a2) * maxR * scale, cy + Math.sin(a2) * maxR * scale, col);
      }
    });

    // 6 条轴线与外框刻度点
    for (let i = 0; i < 6; i++) {
      const ex = cx + Math.cos(angles[i]) * maxR;
      const ey = cy + Math.sin(angles[i]) * maxR;
      pxLine(ctx, cx, cy, ex, ey, '#d2c4aa');
      px(ctx, Math.round(ex), Math.round(ey), '#8c775c', 1, 1);
    }

    if (!statValues || !statValues.length) return;

    const pts = statValues.map((v, i) => {
      const baseRatio = RADAR_RADII[Math.max(0, Math.min(9, v))];
      const ratio = baseRatio * progress;
      return [cx + Math.cos(angles[i]) * maxR * ratio, cy + Math.sin(angles[i]) * maxR * ratio, v >= 9];
    });

    // 柔和填充多边形
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = color;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 多边形描边与顶点
    for (let i = 0; i < 6; i++) {
      const p1 = pts[i], p2 = pts[(i + 1) % 6];
      const segColor = (p1[2] || p2[2]) ? '#b83b35' : color;
      pxLine(ctx, p1[0], p1[1], p2[0], p2[1], segColor);
    }

    // 顶点与「∞ 破格击穿外框」特效
    for (let i = 0; i < 6; i++) {
      const [vx, vy, isBreakout] = pts[i];
      const val = statValues[i];
      if (isBreakout && progress > 0.72) {
        // 在外框被刺穿的边界点画裂纹火星！
        const bx = Math.round(cx + Math.cos(angles[i]) * maxR);
        const by = Math.round(cy + Math.sin(angles[i]) * maxR);
        px(ctx, bx - 2, by - 1, '#c94a38', 5, 1);
        px(ctx, bx - 1, by - 2, '#e3a634', 3, 5);
        // 加粗突破轴线与绯红鎏金爆表尖峰
        pxLine(ctx, bx, by, vx, vy, '#b83b35');
        px(ctx, Math.round(vx) - 2, Math.round(vy) - 2, '#b83b35', 5, 5);
        px(ctx, Math.round(vx) - 1, Math.round(vy) - 1, '#f7d372', 3, 3);
        px(ctx, Math.round(vx), Math.round(vy), '#fffdf7', 1, 1);
      } else {
        const dotCol = val >= 7 ? '#b83b35' : val >= 6 ? '#bf8522' : '#594534';
        px(ctx, Math.round(vx) - 1, Math.round(vy) - 1, dotCol, 3, 3);
      }
    }
  }

  return {
    createStageRenderer,
    drawCardBack,
    drawEmblemCanvas,
    drawAvatar,
    drawRadar,
  };
})();
