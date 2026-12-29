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
    getTodayUTC,
  };
})();
