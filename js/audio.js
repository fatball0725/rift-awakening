// 《裂隙觉醒录》Web Audio 8-bit 复古合成音效引擎（零外部音频素材）

window.RIFT_AUDIO = (() => {
  let ctx = null;
  let enabled = localStorage.getItem('rift_sound') !== 'off';
  let chargeNodes = null;

  // 背景音乐（BGM）控制器
  const BGM_SRC = 'audio/bgm.aac';
  const BGM_TARGET_VOL = 0.52;
  let bgmEnabled = localStorage.getItem('rift_bgm') !== 'off';
  let bgmEl = null;
  let bgmFadeTimer = null;
  let bgmPlaying = false;
  let bgmBlocked = false;
  let bgmStatusListeners = [];

  function notifyBgm() {
    bgmStatusListeners.forEach((fn) => {
      try { fn({ enabled: bgmEnabled, playing: bgmPlaying, blocked: bgmBlocked }); } catch (_) {}
    });
  }

  function ensureBgmEl() {
    if (bgmEl) return bgmEl;
    bgmEl = new Audio();
    bgmEl.src = BGM_SRC;
    bgmEl.loop = true;
    bgmEl.preload = 'auto';
    bgmEl.volume = BGM_TARGET_VOL;
    bgmEl.addEventListener('playing', () => {
      bgmPlaying = true;
      bgmBlocked = false;
      notifyBgm();
    });
    bgmEl.addEventListener('pause', () => {
      bgmPlaying = false;
      notifyBgm();
    });
    bgmEl.addEventListener('error', () => {
      bgmPlaying = false;
      const err = bgmEl.error;
      console.warn('[RIFT BGM] 音频加载/解码失败:', err ? `${err.code} ${err.message}` : 'unknown');
      notifyBgm();
    });
    return bgmEl;
  }

  function fadeBgm(targetVol, durationMs, onDone) {
    if (bgmFadeTimer) { clearInterval(bgmFadeTimer); bgmFadeTimer = null; }
    const el = ensureBgmEl();
    const startVol = el.volume;
    const steps = Math.max(1, Math.round(durationMs / 30));
    let i = 0;
    bgmFadeTimer = setInterval(() => {
      i += 1;
      const p = Math.min(1, i / steps);
      el.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * p));
      if (p >= 1) {
        clearInterval(bgmFadeTimer);
        bgmFadeTimer = null;
        if (onDone) onDone();
      }
    }, 30);
  }

  function startBgm() {
    if (!bgmEnabled) return Promise.resolve(false);
    const el = ensureBgmEl();
    if (!el.paused) {
      el.volume = BGM_TARGET_VOL;
      bgmPlaying = true;
      bgmBlocked = false;
      notifyBgm();
      return Promise.resolve(true);
    }
    el.volume = 0.08;
    const p = el.play();
    if (p && typeof p.then === 'function') {
      return p.then(() => {
        bgmPlaying = true;
        bgmBlocked = false;
        fadeBgm(BGM_TARGET_VOL, 600);
        notifyBgm();
        return true;
      }).catch((err) => {
        bgmPlaying = false;
        bgmBlocked = true;
        console.info('[RIFT BGM] 等待用户点击以解锁播放:', err && err.name);
        notifyBgm();
        return false;
      });
    }
    bgmPlaying = true;
    bgmBlocked = false;
    fadeBgm(BGM_TARGET_VOL, 600);
    notifyBgm();
    return Promise.resolve(true);
  }

  function stopBgm() {
    bgmBlocked = false;
    if (!bgmEl) { bgmPlaying = false; notifyBgm(); return; }
    const el = bgmEl;
    fadeBgm(0, 220, () => {
      if (!bgmEnabled) {
        el.pause();
        el.volume = BGM_TARGET_VOL;
      }
    });
  }

  function isBgmEnabled() {
    return bgmEnabled;
  }

  function isBgmPlaying() {
    return bgmPlaying;
  }

  function isBgmBlocked() {
    return bgmBlocked;
  }

  function setBgmEnabled(val) {
    bgmEnabled = Boolean(val);
    localStorage.setItem('rift_bgm', bgmEnabled ? 'on' : 'off');
    if (bgmEnabled) {
      startBgm();
    } else {
      stopBgm();
    }
    notifyBgm();
  }

  function toggleBgm() {
    // 如果开关为开但尚未真正播起来，点一下直接强制播放
    if (bgmEnabled && !bgmPlaying) {
      startBgm();
      return true;
    }
    setBgmEnabled(!bgmEnabled);
    return bgmEnabled;
  }

  function onBgmChange(fn) {
    bgmStatusListeners.push(fn);
  }

  function getBgmDebug() {
    if (!bgmEl) return { exists: false };
    return {
      exists: true,
      paused: bgmEl.paused,
      readyState: bgmEl.readyState,
      networkState: bgmEl.networkState,
      currentTime: bgmEl.currentTime,
      duration: bgmEl.duration,
      volume: bgmEl.volume,
      error: bgmEl.error ? bgmEl.error.code : null,
    };
  }

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function isEnabled() {
    return enabled;
  }

  function setEnabled(val) {
    enabled = Boolean(val);
    localStorage.setItem('rift_sound', enabled ? 'on' : 'off');
    if (!enabled) stopCharge();
  }

  function playTone(freq, { type = 'square', start = 0, duration = 0.12, gain = 0.08, slideTo = null } = {}) {
    const c = ensureCtx();
    if (!c) return;
    const t0 = c.currentTime + start;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + duration);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  function playNoise({ start = 0, duration = 0.18, gain = 0.09, filterFreq = 1600 } = {}) {
    const c = ensureCtx();
    if (!c) return;
    const bufferSize = Math.max(1, Math.floor(c.sampleRate * duration));
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    // 阶梯状复古白噪声（模拟 8-bit 噪音通道）
    let held = 0;
    for (let i = 0; i < bufferSize; i++) {
      if (i % 4 === 0) held = Math.random() * 2 - 1;
      data[i] = held;
    }
    const src = c.createBufferSource();
    src.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;
    filter.Q.value = 0.9;

    const g = c.createGain();
    const t0 = c.currentTime + start;
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    src.connect(filter);
    filter.connect(g);
    g.connect(c.destination);
    src.start(t0);
    src.stop(t0 + duration + 0.02);
  }

  // 蓄力持续合成器（按住时随进度拉升音高与震颤）
  function startCharge() {
    stopCharge();
    const c = ensureCtx();
    if (!c) return;
    const osc1 = c.createOscillator();
    const osc2 = c.createOscillator();
    const lfo = c.createOscillator();
    const lfoGain = c.createGain();
    const master = c.createGain();

    osc1.type = 'triangle';
    osc2.type = 'square';
    osc1.frequency.setValueAtTime(110, c.currentTime);
    osc2.frequency.setValueAtTime(165, c.currentTime);

    lfo.type = 'square';
    lfo.frequency.setValueAtTime(7, c.currentTime);
    lfoGain.gain.setValueAtTime(6, c.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(osc2.frequency);

    const g1 = c.createGain();
    const g2 = c.createGain();
    g1.gain.value = 0.08;
    g2.gain.value = 0.032;

    master.gain.setValueAtTime(0.001, c.currentTime);
    master.gain.linearRampToValueAtTime(1, c.currentTime + 0.08);

    osc1.connect(g1);
    osc2.connect(g2);
    g1.connect(master);
    g2.connect(master);
    master.connect(c.destination);

    osc1.start();
    osc2.start();
    lfo.start();
    chargeNodes = { osc1, osc2, lfo, lfoGain, master };
  }

  function updateCharge(progress) {
    if (!chargeNodes || !ctx) return;
    const p = Math.max(0, Math.min(1, progress));
    const now = ctx.currentTime;
    const f1 = 110 + p * p * 330;
    const f2 = f1 * 1.5;
    chargeNodes.osc1.frequency.setTargetAtTime(f1, now, 0.03);
    chargeNodes.osc2.frequency.setTargetAtTime(f2, now, 0.03);
    chargeNodes.lfo.frequency.setTargetAtTime(7 + p * 18, now, 0.03);
  }

  function stopCharge() {
    if (!chargeNodes) return;
    const nodes = chargeNodes;
    chargeNodes = null;
    try {
      if (ctx) {
        const now = ctx.currentTime;
        nodes.master.gain.cancelScheduledValues(now);
        nodes.master.gain.setTargetAtTime(0.0001, now, 0.02);
        setTimeout(() => {
          try {
            nodes.osc1.stop();
            nodes.osc2.stop();
            nodes.lfo.stop();
            nodes.master.disconnect();
          } catch (_) {}
        }, 90);
      }
    } catch (_) {}
  }

  function playClick() {
    playTone(580, { type: 'square', duration: 0.045, gain: 0.045, slideTo: 740 });
  }

  function playError() {
    playTone(220, { type: 'sawtooth', duration: 0.1, gain: 0.06, slideTo: 150 });
    playTone(165, { type: 'sawtooth', start: 0.1, duration: 0.14, gain: 0.06, slideTo: 120 });
  }

  // 三段逐层抽取的专属复古手账/印章音效
  function playStepStamp(stepNum, aspectNote = 330) {
    if (stepNum === 1) {
      // ① 寻访行者：干脆的纸页翻动 + 轻柔木印落纸声
      playNoise({ duration: 0.09, gain: 0.055, filterFreq: 1800 });
      playTone(280, { type: 'triangle', duration: 0.09, gain: 0.075, slideTo: 210 });
      playTone(440, { type: 'square', start: 0.07, duration: 0.11, gain: 0.045 });
    } else if (stepNum === 2) {
      // ② 揭示异能：星象共鸣双音和弦
      playNoise({ duration: 0.11, gain: 0.05, filterFreq: 2400 });
      playTone(aspectNote, { type: 'triangle', duration: 0.14, gain: 0.075 });
      playTone(aspectNote * 1.25, { type: 'square', start: 0.07, duration: 0.16, gain: 0.05 });
      playTone(aspectNote * 1.5, { type: 'square', start: 0.14, duration: 0.22, gain: 0.05 });
    } else {
      // ③ 定格命轨：沉稳落印 + 清脆揭晓音
      playNoise({ duration: 0.15, gain: 0.075, filterFreq: 2100 });
      playTone(180, { type: 'triangle', duration: 0.14, gain: 0.085, slideTo: 120 });
      playTone(aspectNote * 1.5, { type: 'square', start: 0.06, duration: 0.18, gain: 0.055 });
    }
  }

  // 天象预兆音效（高稀有度更宏大，包含升格反转音）
  function playOmen(rarityIdx, aspectNote = 330) {
    stopCharge();
    // 低沉开裂震动
    playTone(95, { type: 'sawtooth', duration: 0.32, gain: 0.08, slideTo: 52 });
    playNoise({ duration: 0.25, gain: 0.07, filterFreq: 900 });

    const steps = 3 + rarityIdx;
    const scale = [1, 1.125, 1.25, 1.5, 1.667, 2, 2.25, 2.5];
    for (let i = 0; i < steps; i++) {
      const freq = aspectNote * scale[i % scale.length];
      playTone(freq, {
        type: i % 2 === 0 ? 'square' : 'triangle',
        start: 0.12 + i * 0.11,
        duration: 0.16,
        gain: 0.055,
      });
    }
  }

  // 升格反转音效（紫变金 / 金变红 / 红变极光！）
  function playUpgradeFlash(level = 1) {
    playNoise({ duration: 0.16, gain: 0.09, filterFreq: 2600 });
    const base = 440 * Math.pow(1.18, level);
    playTone(base, { type: 'square', duration: 0.12, gain: 0.075 });
    playTone(base * 1.25, { type: 'square', start: 0.07, duration: 0.14, gain: 0.075 });
    playTone(base * 1.5, { type: 'square', start: 0.14, duration: 0.28, gain: 0.085 });
  }

  // 封印卡降临
  function playSealDrop() {
    playTone(320, { type: 'triangle', duration: 0.14, gain: 0.08, slideTo: 160 });
    playTone(640, { type: 'square', start: 0.09, duration: 0.12, gain: 0.05 });
  }

  // 破除封印
  function playSealBreak(rarityIdx, aspectNote = 330) {
    playNoise({ duration: 0.24, gain: 0.11, filterFreq: 2200 });
    playTone(140, { type: 'sawtooth', duration: 0.22, gain: 0.09, slideTo: 60 });
    const mults = rarityIdx >= 4 ? [1, 1.25, 1.5, 2, 2.5] : [1, 1.25, 1.5];
    mults.forEach((m, i) => {
      playTone(aspectNote * m, { type: 'square', start: 0.05 + i * 0.045, duration: 0.24, gain: 0.055 });
    });
  }

  // 词条弹出
  function playAffixPop(isRare = false) {
    playTone(isRare ? 784 : 520, { type: 'square', duration: 0.06, gain: 0.04, slideTo: isRare ? 1046 : 620 });
  }

  // 六维雷达逐项点亮
  function playStatTick(idx, isHigh = false) {
    const notes = [330, 392, 440, 523.25, 587.33, 659.25];
    const f = notes[idx % notes.length] * (isHigh ? 1.5 : 1);
    playTone(f, { type: isHigh ? 'square' : 'triangle', duration: isHigh ? 0.14 : 0.075, gain: isHigh ? 0.06 : 0.045 });
  }

  // 揭晓完毕后的 8-bit 胜利号角
  function playFanfare(rarityIdx, aspectNote = 330) {
    const patterns = [
      // N: 轻巧两音
      [[1, 0, 0.1], [1.25, 0.1, 0.18]],
      // R: 明快三连
      [[1, 0, 0.09], [1.25, 0.09, 0.09], [1.5, 0.18, 0.24]],
      // SR: 史诗上行
      [[1, 0, 0.09], [1.25, 0.09, 0.09], [1.5, 0.18, 0.09], [2, 0.27, 0.34]],
      // SSR: 鎏金 RPG 凯旋号角
      [[1, 0, 0.09], [1.25, 0.09, 0.09], [1.5, 0.18, 0.09], [1.5, 0.28, 0.07], [2, 0.36, 0.42]],
      // UR: 神话觉醒重奏
      [[1, 0, 0.08], [1.25, 0.08, 0.08], [1.5, 0.16, 0.08], [1.875, 0.24, 0.08], [2, 0.33, 0.12], [2.5, 0.46, 0.5]],
      // EX: 奇迹虹光交响
      [[1, 0, 0.07], [1.25, 0.07, 0.07], [1.5, 0.14, 0.07], [2, 0.21, 0.07], [2.25, 0.28, 0.07], [2.5, 0.35, 0.1], [3, 0.46, 0.58]],
    ];
    const seq = patterns[Math.min(patterns.length - 1, Math.max(0, rarityIdx))];
    seq.forEach(([mul, st, dur]) => {
      playTone(aspectNote * mul, { type: 'square', start: st, duration: dur, gain: 0.055 });
      playTone((aspectNote * mul) / 2, { type: 'triangle', start: st, duration: dur + 0.04, gain: 0.05 });
    });
  }

  return {
    isEnabled,
    setEnabled,
    isBgmEnabled,
    isBgmPlaying,
    isBgmBlocked,
    setBgmEnabled,
    toggleBgm,
    startBgm,
    onBgmChange,
    getBgmDebug,
    startCharge,
    updateCharge,
    stopCharge,
    playClick,
    playError,
    playStepStamp,
    playOmen,
    playUpgradeFlash,
    playSealDrop,
    playSealBreak,
    playAffixPop,
    playStatTick,
    playFanfare,
  };
})();
