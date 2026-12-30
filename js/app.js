// 《裂隙觉醒录》三段短按逐层抽取状态机、URL 分享与本地记录

(() => {
  const $ = (id) => document.getElementById(id);

  const stageEl = $('stage');
  const sceneCanvas = $('scene');
  const fxCanvas = $('fx');
  const avatarCanvas = $('avatar');
  const emblemCanvas = $('emblem');
  const radarCanvas = $('radar');

  const drawBtn = $('drawBtn');
  const drawLabel = $('drawLabel');
  const nextStepBtn = $('nextStepBtn');
  const revealAllBtn = $('revealAllBtn');
  const cancelFlowBtn = $('cancelFlowBtn');
  const powerPlaceholder = $('powerPlaceholder');
  const statsPlaceholder = $('statsPlaceholder');
  const statsPlaceholderDesc = $('statsPlaceholderDesc');
  const affixVeil = $('affixVeil');

  const statusLine = $('statusLine');
  const nameInput = $('nameInput');
  const dailyBanner = $('dailyBanner');
  const bgmBtn = $('bgmBtn');
  const soundBtn = $('soundBtn');
  const ratesBtn = $('ratesBtn');
  const ratesModal = $('ratesModal');
  const closeRatesBtn = $('closeRatesBtn');
  const jumpArchiveBtn = $('jumpArchiveBtn');
  const againBtn = $('againBtn');
  const shareBtn = $('shareBtn');
  const tryMineBtn = $('tryMineBtn');
  const clearHistBtn = $('clearHistBtn');
  const toastEl = $('toast');

  const dossierEl = document.querySelector('.dossier');
  const abilityCard = $('abilityCard');
  const statsColEl = document.querySelector('.stats-col');

  const rarityBadge = $('rarityBadge');
  const aspectChip = $('aspectChip');
  const purityTag = $('purityTag');
  const powerName = $('powerName');
  const powerTitle = $('powerTitle');
  const powerDesc = $('powerDesc');
  const powerNote = $('powerNote');
  const affixList = $('affixList');
  const storyQuote = $('storyQuote');
  const cardCode = $('cardCode');
  const cardModeTag = $('cardModeTag');
  const dossierSerial = $('dossierSerial');
  const dossierStamp = $('dossierStamp');
  const travelerName = $('travelerName');
  const rowRace = $('rowRace');
  const rowTrait = $('rowTrait');
  const rowRealm = $('rowRealm');
  const rowJobWrap = $('rowJobWrap');
  const rowJob = $('rowJob');
  const rowPlace = $('rowPlace');
  const assessThreat = $('assessThreat');
  const assessScene = $('assessScene');
  const assessWeakness = $('assessWeakness');
  const assessVerdict = $('assessVerdict');

  const stageRenderer = window.RIFT_RENDER.createStageRenderer(sceneCanvas, fxCanvas);

  let mode = 'random'; // random | name | daily
  let state = 'idle';  // idle | step1 | step2 | done
  let currentCard = null;
  let emblemRaf = null;
  let emblemTick = 0;
  let radarRaf = null;

  // 本地档案存储
  const STORAGE_KEY = 'rift_archive_v1';
  let archive = loadArchive();

  function loadArchive() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        total: Number(raw.total) || 0,
        cores: Array.isArray(raw.cores) ? raw.cores : [],
        bestOneIn: Number(raw.bestOneIn) || 0,
        bestRarity: raw.bestRarity || '',
        history: Array.isArray(raw.history) ? raw.history : [],
      };
    } catch (_) {
      return { total: 0, cores: [], bestOneIn: 0, bestRarity: '', history: [] };
    }
  }

  function saveArchive() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(archive));
    } catch (_) {}
  }

  function recordCard(card) {
    archive.total += 1;
    if (card.core.idx >= 0 && !archive.cores.includes(card.core.idx)) {
      archive.cores.push(card.core.idx);
    }
    if (card.oneIn > archive.bestOneIn) {
      archive.bestOneIn = card.oneIn;
      archive.bestRarity = `${card.rarity.code} ${card.rarity.name}`;
    }

    const entry = {
      mode: card.mode,
      seed: card.seed,
      customName: card.customName,
      dailyDate: card.dailyDate,
      easterEggId: card.easterEggId || '',
      code: card.code,
      powerName: card.core.name,
      travelerName: card.traveler.name,
      realmName: card.traveler.realmName,
      rarityCode: card.rarity.code,
      rarityName: card.rarity.name,
      rarityColor: card.rarity.color,
      aspectName: card.aspect.name,
      tierShort: card.tierObj.short,
      oneIn: card.oneIn,
    };

    archive.history = archive.history.filter(h => !(h.seed === entry.seed && h.mode === entry.mode));
    archive.history.unshift(entry);
    if (archive.history.length > 24) archive.history.length = 24;
    saveArchive();
    renderArchive();
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function renderArchive() {
    $('statTotal').textContent = String(archive.total);
    $('statUnique').textContent = String(archive.cores.length);
    $('statPool').textContent = String(window.RIFT_DATA.CORES.length);
    $('statBest').textContent = archive.bestRarity ? archive.bestRarity : '—';

    const grid = $('historyGrid');
    grid.innerHTML = '';
    if (!archive.history.length) {
      grid.innerHTML = '<p class="empty-hint px-box" style="grid-column:1/-1;">尚未记下任何手记——点按上方按钮开启第一页吧！</p>';
      return;
    }

    archive.history.forEach((item) => {
      const el = document.createElement('div');
      el.className = 'mini-card px-box';
      el.style.setProperty('--mc-col', item.rarityColor);
      el.tabIndex = 0;
      el.innerHTML = `
        <div class="mini-top">
          <span class="mini-rarity">${item.rarityCode} ${item.rarityName}</span>
          <span>${escapeHtml(item.aspectName)} · ${escapeHtml(item.tierShort)}</span>
        </div>
        <div class="mini-name">「${escapeHtml(item.powerName)}」</div>
        <div class="mini-meta">${item.easterEggId ? '✦ ' : ''}${escapeHtml(item.travelerName)} · ${escapeHtml(item.realmName)}</div>
      `;
      const openItem = () => {
        window.RIFT_AUDIO.playClick();
        const restored = item.mode === 'daily'
          ? window.RIFT_GEN.getDailyStrongest(item.dailyDate)
          : window.RIFT_GEN.generateCard({ mode: item.mode, seed: item.seed, customName: item.customName, easterEggId: item.easterEggId || '' });
        inspectCardImmediately(restored);
        stageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      el.addEventListener('click', openItem);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openItem(); }
      });
      grid.appendChild(el);
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function updateStepper(stepNum) {
    document.querySelectorAll('.st-node').forEach((el) => {
      const n = Number(el.dataset.step);
      el.classList.toggle('done', n < stepNum || (state === 'done' && n <= 3));
      el.classList.toggle('current', state !== 'done' && n === stepNum);
    });
  }

  function triggerAnim(el, cls = 'stamp-in') {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function setState(nextState) {
    state = nextState;
    stageEl.dataset.state = nextState;
    if (nextState === 'step1') updateStepper(1);
    else if (nextState === 'step2') updateStepper(2);
    else if (nextState === 'done') updateStepper(3);
  }

  function setMode(nextMode) {
    if (state !== 'idle') return;
    mode = nextMode;
    stageEl.dataset.mode = nextMode;
    document.querySelectorAll('.mode-tab').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.mode === nextMode));
    });
    statusLine.classList.remove('err');
    if (nextMode === 'random') {
      drawLabel.textContent = '① 寻访异界行者';
      statusLine.textContent = '点按下方按钮（或按空格），分三步翻开一页平行界域手记';
    } else if (nextMode === 'name') {
      drawLabel.textContent = '① 翻阅专属行者';
      statusLine.textContent = '写下名字，分三步揭晓你在平行界域的专属形象与超能力';
      setTimeout(() => nameInput.focus(), 40);
    } else if (nextMode === 'daily') {
      drawLabel.textContent = '① 启封今日最强';
      statusLine.textContent = '今日最耀眼的一页已备好，点按逐层翻阅';
      updateDailyBanner();
    }
  }

  function updateDailyBanner() {
    const info = window.RIFT_PRNG.getTodayUTC();
    const totalSec = Math.floor(info.msRemaining / 1000);
    const hh = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const mm = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const ss = String(totalSec % 60).padStart(2, '0');
    dailyBanner.textContent = `今日 UTC ${info.dateStr} · 距下次刷新 ${hh}:${mm}:${ss}`;
  }
  setInterval(updateDailyBanner, 1000);
  updateDailyBanner();

  function startEmblemLoop(card) {
    stopEmblemLoop();
    emblemTick = 0;
    const tick = () => {
      if (state !== 'step2' && state !== 'done') return;
      emblemTick += 0.024;
      window.RIFT_RENDER.drawEmblemCanvas(emblemCanvas, card, emblemTick);
      emblemRaf = requestAnimationFrame(tick);
    };
    emblemRaf = requestAnimationFrame(tick);
  }

  function stopEmblemLoop() {
    if (emblemRaf) {
      cancelAnimationFrame(emblemRaf);
      emblemRaf = null;
    }
    if (radarRaf) {
      cancelAnimationFrame(radarRaf);
      radarRaf = null;
    }
  }

  function animateRadar(card, instant = false) {
    if (radarRaf) cancelAnimationFrame(radarRaf);
    if (instant) {
      window.RIFT_RENDER.drawRadar(radarCanvas, card.statValues, card.aspect.color, 1);
      return;
    }
    const startTs = performance.now();
    const dur = 360;
    const tick = (now) => {
      const p = Math.min(1, (now - startTs) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      window.RIFT_RENDER.drawRadar(radarCanvas, card.statValues, card.aspect.color, 0.15 + 0.85 * eased);
      if (p < 1) radarRaf = requestAnimationFrame(tick);
      else radarRaf = null;
    };
    radarRaf = requestAnimationFrame(tick);
  }

  // =========================================================================
  // 三段逐层抽取逻辑：Step 1 (行者) -> Step 2 (异能与批注) -> Step 3 (词条、六维与品阶)
  // =========================================================================

  function populateStep1(card) {
    dossierSerial.textContent = `观测编号 ${card.traveler.serial}`;
    travelerName.textContent = card.traveler.name;
    rowRace.textContent = card.traveler.raceName;
    rowTrait.textContent = card.traveler.traitName || '—';
    rowRealm.textContent = card.traveler.realmName;
    if (card.traveler.job) {
      rowJobWrap.hidden = false;
      rowJob.textContent = card.traveler.job;
    } else {
      rowJobWrap.hidden = true;
      rowJob.textContent = '';
    }
    rowPlace.textContent = card.traveler.wakePlace;

    dossierStamp.classList.remove('is-easter');
    if (card.isEasterEgg) {
      dossierStamp.textContent = '✦ 跨界彩蛋档案 ✦';
      dossierStamp.classList.add('show', 'is-easter');
    } else if (card.mode === 'daily') {
      dossierStamp.textContent = `今日最强 · #1 / ${window.RIFT_GEN.DAILY_COHORT_SIZE.toLocaleString()}`;
      dossierStamp.classList.add('show');
    } else if (card.mode === 'name') {
      dossierStamp.textContent = '专属名字共鸣档案';
      dossierStamp.classList.add('show');
    } else {
      dossierStamp.classList.remove('show');
    }

    window.RIFT_RENDER.drawAvatar(avatarCanvas, card.traveler);
  }

  function populateStep2(card) {
    stageEl.style.setProperty('--ac', card.aspect.color);
    rarityBadge.className = 'rarity-badge pending';
    rarityBadge.innerHTML = '<span>?</span><span>品阶待定</span>';
    aspectChip.textContent = `${card.aspect.name} · ${card.tierObj.short}`;
    purityTag.textContent = '共鸣度 待测';
    powerName.textContent = `「${card.core.name}」`;
    powerTitle.textContent = '';
    powerDesc.textContent = card.core.desc;
    powerNote.textContent = card.core.note ? `“${card.core.note}”` : '';
    cardCode.textContent = '手记码 待定格';
    cardModeTag.textContent = card.isEasterEgg
      ? (card.mode === 'name' ? '跨界彩蛋 · 专属唤出' : '跨界彩蛋 · 随机偶遇')
      : card.mode === 'daily' ? `UTC ${card.dailyDate}` : card.mode === 'name' ? '专属共鸣' : '漫游观测';
  }

  function populateStep3(card) {
    const isEX = card.rarity.id === 'EX';
    stageEl.style.setProperty('--rc', card.rarity.color);
    stageEl.style.setProperty('--ac', card.aspect.color);
    abilityCard.classList.toggle('is-ex', isEX);

    rarityBadge.className = 'rarity-badge pop';
    rarityBadge.innerHTML = `<span>${card.rarity.code}</span><span>${card.rarity.name}</span>`;
    purityTag.textContent = `共鸣度 ${card.purity.toFixed(1)}%`;
    powerTitle.textContent = card.title || '';
    storyQuote.textContent = card.story;
    cardCode.textContent = `手记码 ${card.code}`;

    affixList.innerHTML = '';
    const rows = [];
    if (card.trigger) {
      rows.push({ tag: '条件', cls: 'tag-trig', text: card.trigger.text });
    } else if (card.core.tier >= 2) {
      rows.push({ tag: '条件', cls: 'tag-none', text: '无条件 · 随时随心发动' });
    }
    if (card.cost) {
      rows.push({ tag: '代价', cls: 'tag-cost', text: card.cost.text });
    } else if (card.core.tier >= 2) {
      rows.push({ tag: '代价', cls: 'tag-none', text: '无反噬 · 零代价调用' });
    }
    if (card.boost) {
      rows.push({ tag: '增幅', cls: 'tag-boost', text: card.boost.text });
    }
    if (card.phenomenon) {
      rows.push({ tag: '异象', cls: 'tag-phen', text: card.phenomenon.text });
    }
    if (!rows.length) {
      rows.push({ tag: '特性', cls: 'tag-none', text: '纯粹常驻微光，无须额外条件与代价' });
    }

    rows.forEach((rItem) => {
      const li = document.createElement('li');
      li.className = 'pop';
      li.innerHTML = `<span class="afx-tag ${rItem.cls}">${rItem.tag}</span><span>${escapeHtml(rItem.text)}</span>`;
      affixList.appendChild(li);
    });

    for (let i = 0; i < 6; i++) {
      const el = $(`st${i}`);
      const val = card.statValues[i];
      el.textContent = val >= 9 ? '∞破格' : card.stats[i];
      el.classList.toggle('breakout', val >= 9);
      el.classList.toggle('high', val >= 6 && val < 9);
    }

    // 填充第 ③ 印「命轨综合测定笺」
    if (card.assessment) {
      assessThreat.className = `assess-threat ${card.assessment.threat.cls}`;
      assessThreat.textContent = card.assessment.threat.label;
      assessScene.textContent = card.assessment.scene;
      assessWeakness.textContent = card.assessment.weakness;
      assessVerdict.textContent = card.assessment.verdict;
    }

    tryMineBtn.hidden = card.mode === 'name';
  }

  // 第 ① 步：抽出行者（种族、像素小人、身份、觉醒地）
  function startStep1() {
    if (state !== 'idle') return;
    if (mode === 'name') {
      const val = window.RIFT_PRNG.normalizeName(nameInput.value);
      if (!val) {
        statusLine.textContent = '请先写下名字或代号再翻阅专属手记！';
        statusLine.classList.add('err');
        window.RIFT_AUDIO.playError();
        nameInput.focus();
        return;
      }
    }

    let card;
    if (mode === 'daily') {
      card = window.RIFT_GEN.getDailyStrongest();
    } else if (mode === 'name') {
      card = window.RIFT_GEN.generateCard({ mode: 'name', customName: nameInput.value });
    } else {
      card = window.RIFT_GEN.generateCard({ mode: 'random' });
    }
    currentCard = card;

    populateStep1(card);
    setState('step1');
    nextStepBtn.textContent = '② 揭示觉醒异能';
    statsPlaceholderDesc.textContent = '待揭示异能后，测定六维雷达、综合危险度与观测员评语';

    triggerAnim(dossierEl, 'stamp-in');
    stageRenderer.setState('step1', { step: 1, auraColor: '#a66332', isRainbow: false });
    stageRenderer.spawnBurst(22, '#a66332', false, 0.24, 0.45);
    window.RIFT_AUDIO.playStepStamp(1, card.aspect.note);
  }

  // 第 ② 步：揭示超能力主体、星象徽章与文艺批注
  function advanceToStep2() {
    if (state !== 'step1' || !currentCard) return;
    const card = currentCard;

    populateStep2(card);
    setState('step2');
    nextStepBtn.textContent = '③ 定格词条与品阶';
    statsPlaceholderDesc.textContent = '点按定格条件/代价、六维雷达与最终品阶！';

    triggerAnim(abilityCard, 'stamp-in');
    startEmblemLoop(card);
    stageRenderer.setState('step2', { step: 2, auraColor: card.aspect.color, isRainbow: false });
    stageRenderer.spawnBurst(28, card.aspect.color, false, 0.5, 0.44);
    window.RIFT_AUDIO.playStepStamp(2, card.aspect.note);
  }

  // 第 ③ 步：定格条件/代价/增幅/异象、觉醒故事、最终品阶与六维雷达
  function advanceToStep3({ skipRecord = false, instant = false } = {}) {
    if (!currentCard) return;
    const card = currentCard;
    const isEX = card.rarity.id === 'EX';

    populateStep1(card);
    populateStep2(card);
    populateStep3(card);
    setState('done');
    startEmblemLoop(card);
    animateRadar(card, instant);

    stageRenderer.setState('done', { step: 3, auraColor: card.rarity.color, isRainbow: isEX });

    if (!instant) {
      triggerAnim(statsColEl, 'stamp-in');
      window.RIFT_AUDIO.playStepStamp(3, card.aspect.note);
      if (card.rarityIndex >= 3) {
        stageRenderer.triggerFlash(0.6, 3);
        stageRenderer.spawnBurst(48, card.rarity.color, isEX, 0.55, 0.45);
      } else {
        stageRenderer.spawnBurst(26, card.rarity.color, false, 0.78, 0.45);
      }
      setTimeout(() => {
        if (state === 'done' && currentCard === card) {
          window.RIFT_AUDIO.playFanfare(card.rarityIndex, card.aspect.note);
        }
      }, 180);
    }

    if (!skipRecord) {
      recordCard(card);
    }
  }

  function inspectCardImmediately(card) {
    stopEmblemLoop();
    currentCard = card;
    advanceToStep3({ skipRecord: true, instant: true });
  }

  function returnToIdle(targetMode = mode) {
    stopEmblemLoop();
    window.RIFT_AUDIO.playClick();
    setState('idle');
    stageRenderer.setState('idle', { step: 0, auraColor: '#a66332', isRainbow: false });
    setMode(targetMode);
  }

  // =========================================================================
  // 分享摘录与 URL Hash 解析
  // =========================================================================
  function copyShare() {
    if (!currentCard) return;
    window.RIFT_AUDIO.playClick();
    const c = currentCard;
    const baseUrl = window.location.href.split('#')[0];
    let shareUrl = baseUrl;
    if (c.mode === 'name') {
      shareUrl = `${baseUrl}#name=${encodeURIComponent(c.customName)}`;
    } else if (c.mode === 'daily') {
      shareUrl = `${baseUrl}#daily=${c.dailyDate}`;
    } else {
      shareUrl = `${baseUrl}#code=${c.code}`;
    }

    const roleMeta = c.traveler.job ? `${c.traveler.raceName} · ${c.traveler.job}` : c.traveler.raceName;
    const lines = [
      `【裂隙觉醒录】${c.rarity.code} ${c.rarity.name} · 「${c.core.name}」（${c.aspect.name}·${c.tierObj.short}）`,
      `行者：${c.traveler.name}（${roleMeta} ｜ 特征：${c.traveler.traitName}）`,
      `觉醒地：${c.traveler.wakePlace}`,
      `能力：${c.core.desc}`,
    ];
    if (c.core.note) lines.push(`批注：“${c.core.note}”`);
    lines.push(`六维：${c.stats.join(' ')}`);
    lines.push(`手记码：${c.code}`);
    if (baseUrl.startsWith('http')) lines.push(`直达链接：${shareUrl}`);

    const text = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast('已复制手记摘录与分享链接！'),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('已复制手记摘录！');
    } catch (_) {
      showToast('复制失败，请手动选中复制');
    }
    document.body.removeChild(ta);
  }

  function checkUrlHash() {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    const params = new URLSearchParams(hash);
    if (params.has('name')) {
      const nm = window.RIFT_PRNG.normalizeName(params.get('name'));
      if (nm) {
        nameInput.value = nm;
        setMode('name');
        const card = window.RIFT_GEN.generateCard({ mode: 'name', customName: nm });
        inspectCardImmediately(card);
        return;
      }
    }
    if (params.has('daily')) {
      const d = params.get('daily');
      setMode('daily');
      const card = window.RIFT_GEN.getDailyStrongest(d || undefined);
      inspectCardImmediately(card);
      return;
    }
    if (params.has('power')) {
      const pName = String(params.get('power') || '').trim();
      if (pName) {
        const card = window.RIFT_GEN.generateCard({ mode: 'random', forcedCoreName: pName });
        inspectCardImmediately(card);
        return;
      }
    }
    if (params.has('code')) {
      const seed = window.RIFT_PRNG.codeToSeed(params.get('code'));
      if (seed !== null) {
        const card = window.RIFT_GEN.generateCard({ mode: 'random', seed });
        inspectCardImmediately(card);
      }
    }
  }

  // =========================================================================
  // 交互事件绑定（全部为干脆利落的短按交互！）
  // =========================================================================
  drawBtn.addEventListener('click', startStep1);

  nextStepBtn.addEventListener('click', () => {
    if (state === 'step1') advanceToStep2();
    else if (state === 'step2') advanceToStep3();
  });

  revealAllBtn.addEventListener('click', () => {
    if (state === 'step1' || state === 'step2') advanceToStep3();
  });

  cancelFlowBtn.addEventListener('click', () => returnToIdle(mode));

  // 点击未揭晓的占位页或遮罩也能顺手推进下一步
  powerPlaceholder.addEventListener('click', () => {
    if (state === 'step1') advanceToStep2();
  });
  powerPlaceholder.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && state === 'step1') { e.preventDefault(); advanceToStep2(); }
  });

  statsPlaceholder.addEventListener('click', () => {
    if (state === 'step2') advanceToStep3();
  });
  statsPlaceholder.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && state === 'step2') { e.preventDefault(); advanceToStep3(); }
  });

  affixVeil.addEventListener('click', () => {
    if (state === 'step2') advanceToStep3();
  });

  // 键盘空格 / 回车一步步推进
  window.addEventListener('keydown', (e) => {
    if (e.target === nameInput) {
      if (e.key === 'Enter' && state === 'idle') {
        e.preventDefault();
        startStep1();
      }
      return;
    }
    if (!ratesModal.hidden) {
      if (e.key === 'Escape') ratesModal.hidden = true;
      return;
    }
    if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) {
      // 如果当前焦点在特定按钮上，让原生 click 触发避免重复
      if (e.target && e.target.tagName === 'BUTTON') return;
      if (state === 'idle') {
        e.preventDefault();
        startStep1();
      } else if (state === 'step1') {
        e.preventDefault();
        advanceToStep2();
      } else if (state === 'step2') {
        e.preventDefault();
        advanceToStep3();
      } else if (state === 'done') {
        e.preventDefault();
        returnToIdle(mode);
      }
    }
  });

  document.querySelectorAll('.mode-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.RIFT_AUDIO.playClick();
      setMode(btn.dataset.mode);
    });
  });

  // 背景音乐开关与首次交互自动唤醒
  function syncBgmBtn() {
    const on = window.RIFT_AUDIO.isBgmEnabled();
    const playing = window.RIFT_AUDIO.isBgmPlaying();
    const blocked = window.RIFT_AUDIO.isBgmBlocked();
    bgmBtn.setAttribute('aria-pressed', String(on && !blocked));
    if (!on) {
      bgmBtn.textContent = '♪ 背景音乐：关';
    } else if (playing) {
      bgmBtn.textContent = '♪ 背景音乐：开';
    } else {
      bgmBtn.textContent = '♪ 点此播放音乐';
    }
  }
  window.RIFT_AUDIO.onBgmChange(syncBgmBtn);
  syncBgmBtn();

  bgmBtn.addEventListener('click', () => {
    window.RIFT_AUDIO.playClick();
    window.RIFT_AUDIO.toggleBgm();
    syncBgmBtn();
  });

  if (window.RIFT_AUDIO.isBgmEnabled()) {
    window.RIFT_AUDIO.startBgm();
    const unlockBgm = (ev) => {
      if (ev && ev.target === bgmBtn) return;
      if (!window.RIFT_AUDIO.isBgmEnabled()) return;
      if (window.RIFT_AUDIO.isBgmPlaying()) {
        window.removeEventListener('click', unlockBgm, true);
        window.removeEventListener('keydown', unlockBgm, true);
        return;
      }
      window.RIFT_AUDIO.startBgm().then((ok) => {
        if (ok) {
          window.removeEventListener('click', unlockBgm, true);
          window.removeEventListener('keydown', unlockBgm, true);
        }
      });
    };
    window.addEventListener('click', unlockBgm, true);
    window.addEventListener('keydown', unlockBgm, true);
  }

  // 音效开关
  function syncSoundBtn() {
    const on = window.RIFT_AUDIO.isEnabled();
    soundBtn.setAttribute('aria-pressed', String(on));
    soundBtn.textContent = on ? '音效：开' : '音效：关';
  }
  syncSoundBtn();
  soundBtn.addEventListener('click', () => {
    const next = !window.RIFT_AUDIO.isEnabled();
    window.RIFT_AUDIO.setEnabled(next);
    syncSoundBtn();
    if (next) window.RIFT_AUDIO.playClick();
  });

  // 规则弹窗与底部按钮
  ratesBtn.addEventListener('click', () => {
    window.RIFT_AUDIO.playClick();
    ratesModal.hidden = false;
  });
  closeRatesBtn.addEventListener('click', () => {
    window.RIFT_AUDIO.playClick();
    ratesModal.hidden = true;
  });
  ratesModal.addEventListener('click', (e) => {
    if (e.target === ratesModal) ratesModal.hidden = true;
  });

  jumpArchiveBtn.addEventListener('click', () => {
    window.RIFT_AUDIO.playClick();
    $('archiveSec').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  againBtn.addEventListener('click', () => returnToIdle(mode));
  shareBtn.addEventListener('click', copyShare);
  tryMineBtn.addEventListener('click', () => returnToIdle('name'));

  clearHistBtn.addEventListener('click', () => {
    if (!archive.history.length && archive.total === 0) return;
    window.RIFT_AUDIO.playClick();
    archive = { total: 0, cores: [], bestOneIn: 0, bestRarity: '', history: [] };
    saveArchive();
    renderArchive();
    showToast('已清空本地观测手记');
  });

  // 初始化
  const modalPoolEl = $('modalPoolCount');
  if (modalPoolEl) modalPoolEl.textContent = String(window.RIFT_DATA.CORES.length);
  const modalEggEl = $('modalEggCount');
  if (modalEggEl && window.RIFT_EASTER_EGGS) modalEggEl.textContent = String(window.RIFT_EASTER_EGGS.EGGS.length);
  renderArchive();
  checkUrlHash();
  window.addEventListener('hashchange', checkUrlHash);
})();
