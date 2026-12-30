// 确定性哈希、Mulberry32 伪随机数、分享码编解码与 UTC 日期工具

window.RIFT_PRNG = (() => {
  const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // 31 chars, 无混淆字符 0/O/1/I/L

  function hashString(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    // Murmur3 混合收尾，保证相邻字符串雪崩分布均匀
    h ^= h >>> 16;
    h = Math.imul(h, 0x85ebca6b);
    h ^= h >>> 13;
    h = Math.imul(h, 0xc2b2ae35);
    h ^= h >>> 16;
    return h >>> 0;
  }

  function createRNG(seed) {
    let state = (seed >>> 0) || 0x9e3779b9;

    function next() {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    function int(min, max) {
      return min + Math.floor(next() * (max - min + 1));
    }

    function pick(arr) {
      return arr[Math.floor(next() * arr.length)];
    }

    function weightedPick(arr, getWeight) {
      let total = 0;
      for (let i = 0; i < arr.length; i++) total += getWeight(arr[i]);
      let r = next() * total;
      for (let i = 0; i < arr.length; i++) {
        r -= getWeight(arr[i]);
        if (r <= 0) return arr[i];
      }
      return arr[arr.length - 1];
    }

    function fork(label) {
      const salt = hashString(`${state}:${label}`);
      return createRNG(salt ^ 0x517cc1b7);
    }

    return { next, int, pick, weightedPick, fork };
  }

  function randomSeed() {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] || 1337;
    }
    return ((Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0) || 1337;
  }

  function seedToCode(seed) {
    let n = seed >>> 0;
    let out = '';
    const base = ALPHABET.length;
    for (let i = 0; i < 7; i++) {
      out = ALPHABET[n % base] + out;
      n = Math.floor(n / base);
    }
    return `RF-${out.slice(0, 3)}${out.slice(3)}`;
  }

  function codeToSeed(raw) {
    if (!raw) return null;
    const cleaned = raw.trim().toUpperCase().replace(/^RF-?/, '').replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 4 || cleaned.length > 9) return null;
    let n = 0;
    const base = ALPHABET.length;
    for (let i = 0; i < cleaned.length; i++) {
      const idx = ALPHABET.indexOf(cleaned[i]);
      if (idx === -1) return null;
      n = n * base + idx;
    }
    if (!Number.isFinite(n) || n > 0xffffffff) return null;
    return n >>> 0;
  }

  function normalizeName(name) {
    return (name || '').trim().replace(/\s+/g, ' ');
  }

  function nameToSeed(name) {
    const norm = normalizeName(name);
    return hashString(`RIFT_NAME_V1::${norm}`);
  }

  // UTF-8 <-> Base64URL（用于将自定义名字编码为紧凑人物码 NM-...）
  function utf8ToBase64Url(str) {
    let bytes;
    if (typeof TextEncoder !== 'undefined') {
      bytes = new TextEncoder().encode(str);
    } else {
      const bin = unescape(encodeURIComponent(str));
      bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    }
    let binStr = '';
    for (let i = 0; i < bytes.length; i++) binStr += String.fromCharCode(bytes[i]);
    return btoa(binStr).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToUtf8(b64) {
    try {
      let std = String(b64 || '').replace(/-/g, '+').replace(/_/g, '/');
      while (std.length % 4) std += '=';
      const binStr = atob(std);
      const bytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
      if (typeof TextDecoder !== 'undefined') {
        return new TextDecoder().decode(bytes);
      }
      return decodeURIComponent(escape(binStr));
    } catch (_) {
      return null;
    }
  }

  // 统一人物码编码（支持漫游卡 RF- / 彩蛋卡 SP- / 每日最强 DY- / 名字专属卡 NM-）
  function encodeCharCode(card) {
    if (!card) return '';
    if (card.mode === 'daily' && card.dailyDate) {
      return `DY-${card.dailyDate.replace(/-/g, '')}`;
    }
    if (card.isEasterEgg && card.easterEggId) {
      // 漫游偶遇彩蛋使用 RF- 码即可确定性复现；名字唤出/专属彩蛋用可读 SP- 人物码
      if (card.mode === 'random') return seedToCode(card.seed);
      const sPart = seedToCode(card.seed).replace(/^RF-/, '');
      return `SP-${String(card.easterEggId).toUpperCase()}-${sPart}`;
    }
    if (card.mode === 'name' && card.customName) {
      return `NM-${utf8ToBase64Url(normalizeName(card.customName))}`;
    }
    return seedToCode(card.seed);
  }

  // 统一人物码解析（容错：支持直接粘贴人物码、分享链接或整段转发文案！）
  function decodeCharCode(raw) {
    if (!raw) return null;
    let text = String(raw).trim();
    if (!text) return null;

    // 1) 若粘贴了完整链接（含 #char= / #code= / #name= / #daily=）
    const hashIdx = text.indexOf('#');
    if (hashIdx !== -1 && /(char|code|name|daily)=/i.test(text.slice(hashIdx + 1))) {
      const frag = text.slice(hashIdx + 1).split(/\s/)[0];
      const params = new URLSearchParams(frag);
      if (params.get('char')) text = params.get('char').trim();
      else if (params.get('code')) text = params.get('code').trim();
      else if (params.get('daily')) {
        const d = params.get('daily').trim();
        return { type: 'daily', dailyDate: d };
      } else if (params.get('name')) {
        const nm = normalizeName(params.get('name'));
        if (nm) return { type: 'name', customName: nm };
      }
    }

    // 2) 若粘贴了整段转发文案，自动从中提取人物码/手记码
    const inlineMatch = text.match(/(?:SP-[A-Za-z0-9_]+(?:-[23456789A-Za-z]{4,9})?|NM-[A-Za-z0-9_-]{2,80}|DY-\d{8}|RF-[23456789A-HJ-NP-Z]{4,9})/i);
    if (inlineMatch) {
      text = inlineMatch[0].trim();
    }

    const upper = text.toUpperCase();

    // A) 每日最强：DY-YYYYMMDD
    const dyMatch = upper.match(/^DY-?(\d{4})(\d{2})(\d{2})$/);
    if (dyMatch) {
      return { type: 'daily', dailyDate: `${dyMatch[1]}-${dyMatch[2]}-${dyMatch[3]}` };
    }

    // B) 跨界彩蛋：SP-<ID>-<SEED> 或简写 SP-<ID>
    const spMatch = upper.match(/^SP-([A-Z0-9_]+)(?:-([23456789A-HJ-NP-Z]{4,9}))?$/);
    if (spMatch) {
      const eggId = spMatch[1].toLowerCase();
      const parsedSeed = spMatch[2] ? codeToSeed(`RF-${spMatch[2]}`) : null;
      return { type: 'egg', easterEggId: eggId, seed: parsedSeed };
    }

    // C) 名字专属：NM-<Base64Url>
    const nmMatch = text.match(/^NM-([A-Za-z0-9_-]{2,120})$/i);
    if (nmMatch) {
      const decoded = base64UrlToUtf8(nmMatch[1]);
      const nm = normalizeName(decoded);
      if (nm) return { type: 'name', customName: nm };
      return null;
    }

    // D) 漫游随机码：RF-XXXXXXX（也允许省略 RF- 前缀）
    const seed = codeToSeed(upper);
    if (seed !== null) {
      return { type: 'random', seed };
    }

    return null;
  }

  function getTodayUTC() {
    const now = new Date();
    const y = now.getUTCFullYear();
    const m = String(now.getUTCMonth() + 1).padStart(2, '0');
    const d = String(now.getUTCDate()).padStart(2, '0');
    const nextUtcMidnight = Date.UTC(y, now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0);
    return {
      dateStr: `${y}-${m}-${d}`,
      key: `${y}${m}${d}`,
      msRemaining: Math.max(0, nextUtcMidnight - now.getTime()),
    };
  }

  return {
    hashString,
    createRNG,
    randomSeed,
    seedToCode,
    codeToSeed,
    normalizeName,
    nameToSeed,
    encodeCharCode,
    decodeCharCode,
    getTodayUTC,
  };
})();
