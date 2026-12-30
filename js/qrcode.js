// 《裂隙觉醒录》纯前端零依赖标准 QR Code (ISO/IEC 18004, Level M, V1~V10) 像素编码与渲染器

window.RIFT_QR = (() => {
  // GF(256) 对数/指数表（本原多项式 x^8 + x^4 + x^3 + x^2 + 1 = 0x11d）
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  (() => {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const rem = new Uint8Array(ecCount);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecCount - 1; j++) rem[j] = rem[j + 1];
      rem[ecCount - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecCount; j++) {
          rem[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return rem;
  }

  // ISO/IEC 18004 Level M (EC bits = 00) 版本 1~10 参数表
  // [ecPerBlock, [[count, dataBytes], ...], alignCoords]
  const VERSION_SPECS = [
    null,
    [10, [[1, 16]], []],                     // V1  (21x21, 16B)
    [16, [[1, 28]], [6, 18]],                // V2  (25x25, 28B)
    [26, [[1, 44]], [6, 22]],                // V3  (29x29, 44B)
    [18, [[2, 32]], [6, 26]],                // V4  (33x33, 64B)
    [24, [[2, 43]], [6, 30]],                // V5  (37x37, 86B)
    [16, [[4, 27]], [6, 34]],                // V6  (41x41, 108B)
    [18, [[4, 31]], [6, 22, 38]],            // V7  (45x45, 124B)
    [22, [[2, 38], [2, 39]], [6, 24, 42]],   // V8  (49x49, 154B)
    [22, [[3, 36], [2, 37]], [6, 26, 46]],   // V9  (53x53, 182B)
    [26, [[4, 43], [1, 44]], [6, 28, 50]],   // V10 (57x57, 216B)
  ];

  function toUtf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return bytes;
  }

  function pickVersion(byteLen) {
    for (let v = 1; v < VERSION_SPECS.length; v++) {
      const blocks = VERSION_SPECS[v][1];
      const totalDataBytes = blocks.reduce((s, b) => s + b[0] * b[1], 0);
      const headerBits = 4 + (v <= 9 ? 8 : 16);
      const neededBytes = Math.ceil((headerBits + byteLen * 8) / 8);
      if (neededBytes <= totalDataBytes) return v;
    }
    return -1;
  }

  function buildCodewords(bytes, version) {
    const [ecPerBlock, blockGroups] = VERSION_SPECS[version];
    const totalDataBytes = blockGroups.reduce((s, b) => s + b[0] * b[1], 0);
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    // Byte mode (0100) + length + payload
    pushBits(0x4, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    // Terminator (最多 4 个 0) + 补齐字节边界
    const maxBits = totalDataBytes * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < termLen; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    // 填充 0xEC / 0x11
    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      data.push(b);
    }
    let padToggle = 0;
    while (data.length < totalDataBytes) {
      data.push(padToggle === 0 ? 0xec : 0x11);
      padToggle ^= 1;
    }

    // 分块并计算 RS 纠错码字
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let g = 0; g < blockGroups.length; g++) {
      const [count, len] = blockGroups[g];
      for (let k = 0; k < count; k++) {
        const blk = data.slice(offset, offset + len);
        offset += len;
        dataBlocks.push(blk);
        ecBlocks.push(rsComputeRemainder(blk, ecPerBlock));
      }
    }

    // 交错拼接数据块与纠错块
    const out = [];
    const maxDataLen = Math.max(...dataBlocks.map(b => b.length));
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) out.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        out.push(ecBlocks[b][i]);
      }
    }
    return out;
  }

  function bchFormatBits(maskId) {
    // Level M = 00 (0), 拼接 3-bit maskId
    const data = (0 << 3) | (maskId & 7);
    let rem = data << 10;
    for (let i = 14; i >= 10; i--) {
      if ((rem >>> i) & 1) rem ^= 0x537 << (i - 10);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function bchVersionBits(version) {
    let rem = version << 12;
    for (let i = 17; i >= 12; i--) {
      if ((rem >>> i) & 1) rem ^= 0x1f25 << (i - 12);
    }
    return (version << 12) | rem;
  }

  function createMatrix(version) {
    const size = version * 4 + 17;
    const mod = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, dark) => {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      mod[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    };

    // 1. 三个定位角 Finder Pattern + 分隔白边
    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr, c = c0 + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
          const dark = dist !== 2 && dist !== 4;
          setFunc(r, c, dark);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // 2. 校正图形 Alignment Patterns (V2+)
    const coords = VERSION_SPECS[version][2];
    for (let i = 0; i < coords.length; i++) {
      for (let j = 0; j < coords.length; j++) {
        const cr = coords[i], cc = coords[j];
        if ((i === 0 && j === 0) || (i === 0 && j === coords.length - 1) || (i === coords.length - 1 && j === 0)) {
          continue;
        }
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(cr + dr, cc + dc, dist !== 1);
          }
        }
      }
    }

    // 3. 时序线 Timing Patterns
    for (let i = 8; i < size - 8; i++) {
      if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
      if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
    }

    // 4. 占位格式信息区 + 暗模块 (4*version + 9, 8)
    for (let i = 0; i < 9; i++) {
      if (i !== 6) { setFunc(8, i, false); setFunc(i, 8, false); }
    }
    for (let i = 0; i < 8; i++) {
      setFunc(8, size - 1 - i, false);
      setFunc(size - 1 - i, 8, false);
    }
    setFunc(size - 8, 8, true); // Dark module

    // 5. 版本信息区 (V7+)
    if (version >= 7) {
      const vBits = bchVersionBits(version);
      for (let i = 0; i < 18; i++) {
        const dark = ((vBits >>> i) & 1) === 1;
        const a = Math.floor(i / 3);
        const b = size - 11 + (i % 3);
        setFunc(a, b, dark);
        setFunc(b, a, dark);
      }
    }

    return { size, mod, isFunc };
  }

  function writeFormatBits(mod, size, maskId) {
    const bits = bchFormatBits(maskId);
    const bit = (pos) => (bits >>> pos) & 1; // pos=14 为最高位 MSB，pos=0 为最低位 LSB
    // 副本 1（左上定位角周边：横排从左到右 bit14..7，竖排从下到上 bit6..0）
    mod[8][0] = bit(14);
    mod[8][1] = bit(13);
    mod[8][2] = bit(12);
    mod[8][3] = bit(11);
    mod[8][4] = bit(10);
    mod[8][5] = bit(9);
    mod[8][7] = bit(8);
    mod[8][8] = bit(7);
    mod[7][8] = bit(6);
    mod[5][8] = bit(5);
    mod[4][8] = bit(4);
    mod[3][8] = bit(3);
    mod[2][8] = bit(2);
    mod[1][8] = bit(1);
    mod[0][8] = bit(0);
    // 副本 2（左下竖排自底向上 bit14..8；右上横排自左向右 bit7..0）
    for (let i = 0; i < 7; i++) {
      mod[size - 1 - i][8] = bit(14 - i);
    }
    mod[size - 8][8] = 1; // 固定暗模块
    for (let i = 0; i < 8; i++) {
      mod[8][size - 8 + i] = bit(7 - i);
    }
  }

  function placeData(mod, isFunc, size, codewords) {
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5; // 跳过第 6 列时序线
      for (let step = 0; step < size; step++) {
        const r = upward ? (size - 1 - step) : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (!isFunc[r][c]) {
            let dark = 0;
            if (bitIdx < totalBits) {
              dark = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            mod[r][c] = dark;
          }
        }
      }
      upward = !upward;
    }
  }

  const MASK_FNS = [
    (r, c) => (r + c) % 2 === 0,
    (r)    => r % 2 === 0,
    (_, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ];

  function evaluatePenalty(mod, size) {
    let score = 0;
    // Rule 1: 同色连续 >= 5
    for (let r = 0; r < size; r++) {
      let run = 1;
      for (let c = 1; c < size; c++) {
        if (mod[r][c] === mod[r][c - 1]) run++;
        else { if (run >= 5) score += 3 + (run - 5); run = 1; }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    for (let c = 0; c < size; c++) {
      let run = 1;
      for (let r = 1; r < size; r++) {
        if (mod[r][c] === mod[r - 1][c]) run++;
        else { if (run >= 5) score += 3 + (run - 5); run = 1; }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    // Rule 2: 2x2 同色块
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = mod[r][c];
        if (v === mod[r][c + 1] && v === mod[r + 1][c] && v === mod[r + 1][c + 1]) score += 3;
      }
    }
    // Rule 3: 类似定位图形的 1:1:3:1:1 序列
    const checkPat = (arr) => {
      for (let i = 0; i <= arr.length - 11; i++) {
        const a = arr[i], b = arr[i+1], c = arr[i+2], d = arr[i+3], e = arr[i+4], f = arr[i+5],
              g = arr[i+6], h = arr[i+7], k = arr[i+8], m = arr[i+9], n = arr[i+10];
        if ((a&&!b&&c&&d&&e&&!f&&g&&!h&&!k&&!m&&!n) || (!a&&!b&&!c&&!d&&e&&!f&&g&&h&&k&&!m&&n)) {
          score += 40;
        }
      }
    };
    for (let r = 0; r < size; r++) checkPat(mod[r]);
    const colBuf = new Uint8Array(size);
    for (let c = 0; c < size; c++) {
      for (let r = 0; r < size; r++) colBuf[r] = mod[r][c];
      checkPat(colBuf);
    }
    // Rule 4: 黑白比例偏差
    let darkCount = 0;
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) darkCount += mod[r][c];
    const pct = (darkCount * 100) / (size * size);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  function encode(text) {
    const bytes = toUtf8Bytes(String(text || ''));
    const version = pickVersion(bytes.length);
    if (version < 0) return null;

    const codewords = buildCodewords(bytes, version);
    const { size, mod: baseMod, isFunc } = createMatrix(version);
    placeData(baseMod, isFunc, size, codewords);

    let bestMask = 0;
    let bestScore = Infinity;
    let bestMod = null;

    for (let m = 0; m < 8; m++) {
      const fn = MASK_FNS[m];
      const trial = baseMod.map(row => new Uint8Array(row));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!isFunc[r][c] && fn(r, c)) trial[r][c] ^= 1;
        }
      }
      writeFormatBits(trial, size, m);
      const sc = evaluatePenalty(trial, size);
      if (sc < bestScore) {
        bestScore = sc;
        bestMask = m;
        bestMod = trial;
      }
    }

    return { version, size, mask: bestMask, modules: bestMod };
  }

  function drawToCanvas(canvas, text, opts = {}) {
    const qr = encode(text);
    if (!qr) return false;
    const quiet = opts.quiet != null ? opts.quiet : 4;
    const total = qr.size + quiet * 2;
    const targetPx = opts.size || 220;
    const scale = Math.max(2, Math.floor(targetPx / total));
    const dim = total * scale;

    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = opts.bg || '#fffdf7';
    ctx.fillRect(0, 0, dim, dim);

    ctx.fillStyle = opts.fg || '#3b2d22';
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
    return true;
  }

  return { encode, drawToCanvas };
})();
