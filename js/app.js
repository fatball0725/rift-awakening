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
  const charCodeInput = $('charCodeInput');
  const dailyBanner = $('dailyBanner');
  const bgmBtn = $('bgmBtn');
  const soundBtn = $('soundBtn');
  const topShareBtn = $('topShareBtn');
  const ratesBtn = $('ratesBtn');
  const ratesModal = $('ratesModal');
  const closeRatesBtn = $('closeRatesBtn');
  const shareModal = $('shareModal');
  const closeShareBtn = $('closeShareBtn');
  const shareScopeBar = $('shareScopeBar');
  const shareQrCanvas = $('shareQrCanvas');
  const shareQrCaption = $('shareQrCaption');
  const shareCodeSection = $('shareCodeSection');
  const shareCharCodeText = $('shareCharCodeText');
  const copyCharCodeBtn = $('copyCharCodeBtn');
  const savePosterBtn = $('savePosterBtn');
  const copyShareTextBtn = $('copyShareTextBtn');
  const copyShareLinkBtn = $('copyShareLinkBtn');
  const shareDomainWrap = $('shareDomainWrap');
  const shareBaseInput = $('shareBaseInput');
  const resetShareBaseBtn = $('resetShareBaseBtn');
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
    } else if (nextMode === 'code') {
      drawLabel.textContent = '⌗ 查验人物档案';
      statusLine.textContent = '输入好友发来的人物码（支持粘贴链接或文案），直接查看该角色人物卡';
      setTimeout(() => charCodeInput && charCodeInput.focus(), 40);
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

    window.RIFT_RENDER.drawAvatar(avatarCanvas, card.traveler, card);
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
    cardCode.textContent = '人物码 待定格';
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
    cardCode.textContent = `人物码 ${card.charCode || card.code}`;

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
    if (mode === 'code') {
      const raw = (charCodeInput ? charCodeInput.value : '').trim();
      if (!raw) {
        statusLine.textContent = '请先输入或粘贴人物码（例如 RF-XXXX 或 SP-GOJO）！';
        statusLine.classList.add('err');
        window.RIFT_AUDIO.playError();
        if (charCodeInput) charCodeInput.focus();
        return;
      }
      const found = window.RIFT_GEN.resolveCharCode(raw);
      if (!found) {
        statusLine.textContent = '未识别到有效的人物码，请检查是否完整复制（支持 RF- / SP- / DY- / NM-）';
        statusLine.classList.add('err');
        window.RIFT_AUDIO.playError();
        if (charCodeInput) charCodeInput.focus();
        return;
      }
      statusLine.classList.remove('err');
      window.RIFT_AUDIO.playStepStamp(3, found.aspect.note);
      inspectCardImmediately(found);
      showToast(`已查验人物卡：${found.traveler.name} · 「${found.core.name}」`);
      return;
    }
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
  // 转发扫码、人物码分享、离线二维码与扫码海报 PNG 导出
  // =========================================================================
  const SHARE_BASE_KEY = 'rift_share_base_v1';
  let shareScope = 'card'; // 'card' | 'game'

  function isLocalAddress(urlStr) {
    return /^file:|\/\/(127\.0\.0\.1|localhost)(:|\/|$)/i.test(urlStr || '');
  }

  function getShareBaseUrl() {
    try {
      const saved = (localStorage.getItem(SHARE_BASE_KEY) || '').trim();
      if (saved && /^https?:\/\//i.test(saved)) {
        return saved.split('#')[0];
      }
    } catch (_) {}
    return window.location.href.split('#')[0];
  }

  function buildShareUrl(scope = shareScope) {
    const base = getShareBaseUrl();
    if (scope === 'card' && currentCard) {
      const cc = currentCard.charCode || currentCard.code;
      return `${base}#char=${encodeURIComponent(cc)}`;
    }
    return base;
  }

  function buildShareCopyText(scope = shareScope) {
    const url = buildShareUrl(scope);
    if (scope === 'card' && currentCard) {
      const c = currentCard;
      const cc = c.charCode || c.code;
      const roleMeta = c.traveler.job ? `${c.traveler.raceName} · ${c.traveler.job}` : c.traveler.raceName;
      const lines = [
        `【裂隙觉醒录】${c.rarity.code} ${c.rarity.name} · 「${c.core.name}」（${c.aspect.name}·${c.tierObj.short}）`,
        `行者：${c.traveler.name}（${roleMeta} ｜ 特征：${c.traveler.traitName}）`,
        `觉醒地：${c.traveler.wakePlace}`,
        `能力：${c.core.desc}`,
      ];
      if (c.core.note) lines.push(`批注：“${c.core.note}”`);
      lines.push(`六维：${c.stats.join(' ')}`);
      lines.push(`人物码：${cc}（打开网页→「人物码查卡」输入即可看卡）`);
      if (/^https?:\/\//i.test(url)) lines.push(`扫码/直达：${url}`);
      return lines.join('\n');
    }
    return [
      '【裂隙觉醒录 · 异能观测手记】',
      '490 项原创与致敬脑洞超能力 + 120 位跨次元隐藏彩蛋人物，三步翻开你在平行界域的觉醒档案！',
      /^https?:\/\//i.test(url) ? `点击或扫码开玩：${url}` : '快来看看你觉醒了什么奇异超能力！',
    ].join('\n');
  }

  function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg = '已复制到剪贴板！') {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (_) {
      showToast('复制失败，请手动选中复制');
    }
    document.body.removeChild(ta);
  }

  function renderShareModalState() {
    const hasCard = Boolean(currentCard && state === 'done');
    if (!hasCard) shareScope = 'game';
    shareScopeBar.hidden = !hasCard;

    shareScopeBar.querySelectorAll('.share-tab').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.scope === shareScope));
    });

    const isCardMode = hasCard && shareScope === 'card';
    shareCodeSection.hidden = !isCardMode;
    if (isCardMode) {
      shareCharCodeText.textContent = currentCard.charCode || currentCard.code;
      shareQrCaption.textContent = `手机 / 微信扫一扫，直达「${currentCard.traveler.name}」的完整人物卡`;
      savePosterBtn.textContent = '保存人物卡扫码海报 PNG';
    } else {
      shareQrCaption.textContent = '手机 / 微信扫一扫，直接打开《裂隙觉醒录》测测超能力';
      savePosterBtn.textContent = '保存邀请扫码海报 PNG';
    }

    const url = buildShareUrl(shareScope);
    if (window.RIFT_QR) {
      window.RIFT_QR.drawToCanvas(shareQrCanvas, url, { size: 220, fg: '#3b2d22', bg: '#fffdf7' });
    }

    // 本机预览或已设置自定义地址时，展示可实时编辑的分享网址框
    const rawPageUrl = window.location.href.split('#')[0];
    let savedBase = '';
    try { savedBase = (localStorage.getItem(SHARE_BASE_KEY) || '').trim(); } catch (_) {}
    shareDomainWrap.hidden = !isLocalAddress(rawPageUrl) && !savedBase;
    if (document.activeElement !== shareBaseInput) {
      shareBaseInput.value = savedBase || rawPageUrl;
    }
  }

  function openShareModal(preferScope) {
    window.RIFT_AUDIO.playClick();
    const hasCard = Boolean(currentCard && state === 'done');
    shareScope = (preferScope === 'game' || !hasCard) ? 'game' : 'card';
    renderShareModalState();
    shareModal.hidden = false;
  }

  function wrapCanvasText(ctx, text, maxWidth, maxLines) {
    const lines = [];
    let cur = '';
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === '\n') {
        lines.push(cur);
        cur = '';
        if (lines.length >= maxLines) return lines;
        continue;
      }
      const next = cur + ch;
      if (ctx.measureText(next).width > maxWidth && cur) {
        lines.push(cur);
        cur = ch;
        if (lines.length >= maxLines) {
          lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + '…';
          return lines;
        }
      } else {
        cur = next;
      }
    }
    if (cur && lines.length < maxLines) lines.push(cur);
    return lines;
  }

  function exportSharePoster() {
    window.RIFT_AUDIO.playClick();
    const isCardMode = Boolean(currentCard && state === 'done' && shareScope === 'card');
    const url = buildShareUrl(shareScope);

    const W = 720;
    const H = isCardMode ? 1040 : 780;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // 1. 米棕羊皮纸底 + 像素点阵纹理 + 双层手账框
    ctx.fillStyle = '#f5eedf';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#e5dac4';
    for (let y = 24; y < H; y += 24) {
      for (let x = 24; x < W; x += 24) ctx.fillRect(x, y, 2, 2);
    }
    ctx.fillStyle = '#faf5e8';
    ctx.fillRect(28, 28, W - 56, H - 56);
    ctx.strokeStyle = '#594534';
    ctx.lineWidth = 6;
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.strokeStyle = '#d4c4a8';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    // 顶部栏
    ctx.fillStyle = '#6b5340';
    ctx.fillRect(42, 42, W - 84, 62);
    ctx.fillStyle = '#faf5e8';
    ctx.font = 'bold 28px "Fusion Pixel 12px", "Microsoft YaHei", monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText('裂隙觉醒录 · 异能观测手记', 68, 73);
    ctx.font = '18px "Fusion Pixel 10px", "Microsoft YaHei", monospace';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#e6d8be';
    ctx.fillText(isCardMode ? '平行界域行者档案' : '490 项异能 · 120 彩蛋', W - 68, 73);
    ctx.textAlign = 'left';

    // 生成离屏二维码 Canvas
    const qrCanvas = document.createElement('canvas');
    if (window.RIFT_QR) {
      window.RIFT_QR.drawToCanvas(qrCanvas, url, { size: 220, fg: '#3b2d22', bg: '#fffdf7' });
    }

    if (isCardMode) {
      const c = currentCard;
      const cc = c.charCode || c.code;

      // 角色肖像区
      const avX = 68, avY = 132, avS = 168;
      ctx.fillStyle = '#594534';
      ctx.fillRect(avX - 4, avY - 4, avS + 8, avS + 8);
      ctx.drawImage(avatarCanvas, avX, avY, avS, avS);

      // 右侧角色档案
      const infoX = 262;
      ctx.fillStyle = c.isEasterEgg ? '#a8712a' : c.rarity.color;
      ctx.fillRect(infoX, 132, 162, 34);
      ctx.fillStyle = '#fffdf7';
      ctx.font = 'bold 20px "Fusion Pixel 12px", "Microsoft YaHei", monospace';
      ctx.fillText(c.isEasterEgg ? '✦ 跨界彩蛋' : `${c.rarity.code} ${c.rarity.name}`, infoX + 14, 149);

      ctx.fillStyle = '#735c47';
      ctx.font = '18px "Fusion Pixel 10px", "Microsoft YaHei", monospace';
      ctx.fillText(`${c.aspect.name} · ${c.tierObj.short} · 共鸣 ${c.purity.toFixed(1)}%`, infoX + 174, 149);

      ctx.fillStyle = '#3b2d22';
      ctx.font = 'bold 34px "Fusion Pixel 12px", "Microsoft YaHei", monospace';
      ctx.fillText(c.traveler.name, infoX, 198);

      ctx.font = '19px "Fusion Pixel 10px", "Microsoft YaHei", monospace';
      ctx.fillStyle = '#594534';
      const meta1 = `种族：${c.traveler.raceName}  ｜  特征：${c.traveler.traitName || '—'}`;
      const meta2 = `觉醒地：${c.traveler.wakePlace}`;
      ctx.fillText(wrapCanvasText(ctx, meta1, W - infoX - 66, 1)[0] || '', infoX, 240);
      ctx.fillText(wrapCanvasText(ctx, meta2, W - infoX - 66, 1)[0] || '', infoX, 272);

      // 虚线分隔
      ctx.strokeStyle = '#cbbba0';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(68, 326);
      ctx.lineTo(W - 68, 326);
      ctx.stroke();
      ctx.setLineDash([]);

      // 能力主体区
      ctx.fillStyle = '#3b2d22';
      ctx.font = 'bold 36px "Fusion Pixel 12px", "Microsoft YaHei", monospace';
      ctx.fillText(`「${c.core.name}」`, 64, 368);

      let cursorY = 412;
      ctx.font = '21px "Fusion Pixel 10px", "Microsoft YaHei", monospace';
      ctx.fillStyle = '#473629';
      const descLines = wrapCanvasText(ctx, c.core.desc, W - 136, 4);
      descLines.forEach((ln) => {
        ctx.fillText(ln, 68, cursorY);
        cursorY += 32;
      });

      if (c.core.note) {
        cursorY += 6;
        const noteLines = wrapCanvasText(ctx, `“${c.core.note}”`, W - 176, 2);
        const boxH = noteLines.length * 28 + 20;
        ctx.fillStyle = '#efe5d0';
        ctx.fillRect(68, cursorY - 12, W - 136, boxH);
        ctx.fillStyle = '#a66332';
        ctx.fillRect(68, cursorY - 12, 6, boxH);
        ctx.fillStyle = '#6b5340';
        ctx.font = '19px "Fusion Pixel 10px", "Microsoft YaHei", monospace';
        noteLines.forEach((ln, idx) => {
          ctx.fillText(ln, 88, cursorY + 12 + idx * 28);
        });
        cursorY += boxH + 14;
      }

      // 六维数据条
      const statY = Math.max(cursorY + 10, 628);
      ctx.fillStyle = '#f2ead9';
      ctx.fillRect(68, statY, W - 136, 86);
      ctx.strokeStyle = '#d4c4a8';
      ctx.lineWidth = 2;
      ctx.strokeRect(68, statY, W - 136, 86);
      const labels = window.RIFT_DATA.STAT_LABELS;
      const colW = (W - 136) / 6;
      for (let i = 0; i < 6; i++) {
        const cx = 68 + colW * i + colW / 2;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#7d6854';
        ctx.font = '17px "Fusion Pixel 10px", "Microsoft YaHei", monospace';
        ctx.fillText(labels[i], cx, statY + 26);
        const val = c.statValues[i];
        ctx.fillStyle = val >= 9 ? '#b83232' : val >= 6 ? '#b8681f' : '#3b2d22';
        ctx.font = 'bold 24px "Fusion Pixel 12px", "Microsoft YaHei", monospace';
        ctx.fillText(val >= 9 ? '∞破格' : c.stats[i], cx, statY + 60);
      }
      ctx.textAlign = 'left';

      // 底部扫码与人物码区
      const footY = 754;
      ctx.fillStyle = '#efe5d0';
      ctx.fillRect(68, footY, W - 136, 220);
      ctx.strokeStyle = '#8a7560';
      ctx.lineWidth = 3;
      ctx.strokeRect(68, footY, W - 136, 220);

      // 左侧人物码与指引
      ctx.fillStyle = '#594534';
      ctx.font = 'bold 22px "Fusion Pixel 12px", "Microsoft YaHei", monospace';
      ctx.fillText('✦ 扫右侧二维码直达此人物卡', 94, footY + 46);

      ctx.fillStyle = '#7d6854';
      ctx.font = '17px "Fusion Pixel 10px", "Microsoft YaHei", monospace';
      ctx.fillText('也可打开游戏 →「人物码查卡」输入下方编码：', 94, footY + 84);

      ctx.fillStyle = '#fffdf7';
      ctx.fillRect(94, footY + 106, 336, 48);
      ctx.strokeStyle = '#a66332';
      ctx.lineWidth = 2;
      ctx.strokeRect(94, footY + 106, 336, 48);
      ctx.fillStyle = '#a64d24';
      ctx.font = 'bold 22px "Fusion Pixel 12px", "Microsoft YaHei", monospace';
      ctx.fillText(cc, 108, footY + 130);

      ctx.fillStyle = '#7d6854';
      ctx.font = '16px "Fusion Pixel 10px", "Microsoft YaHei", monospace';
      ctx.fillText('测测你在平行界域觉醒了什么超能力', 94, footY + 184);

      // 右侧二维码
      const qx = W - 68 - 196, qy = footY + 16;
      ctx.fillStyle = '#594534';
      ctx.fillRect(qx - 4, qy - 4, 184 + 8, 184 + 8);
      ctx.drawImage(qrCanvas, qx, qy, 184, 184);
    } else {
      // 游戏邀请海报
      ctx.textAlign = 'center';
      ctx.fillStyle = '#3b2d22';
      ctx.font = 'bold 40px "Fusion Pixel 12px", "Microsoft YaHei", monospace';
      ctx.fillText('测测你在平行界域的超能力', W / 2, 162);

      ctx.fillStyle = '#6b5340';
      ctx.font = '20px "Fusion Pixel 10px", "Microsoft YaHei", monospace';
      ctx.fillText('490 项奇趣原创与致敬异能 · 120 位跨次元彩蛋人物', W / 2, 208);
      ctx.fillText('支持输入名字专属测试、每日最强与人物码互查', W / 2, 240);

      const qSize = 290;
      const qx = Math.floor((W - qSize) / 2);
      const qy = 286;
      ctx.fillStyle = '#594534';
      ctx.fillRect(qx - 6, qy - 6, qSize + 12, qSize + 12);
      ctx.drawImage(qrCanvas, qx, qy, qSize, qSize);

      ctx.fillStyle = '#594534';
      ctx.font = 'bold 24px "Fusion Pixel 12px", "Microsoft YaHei", monospace';
      ctx.fillText('微信 / 手机扫一扫 · 即刻翻开手记', W / 2, 636);

      ctx.fillStyle = '#8a7560';
      ctx.font = '16px "Fusion Pixel 10px", "Microsoft YaHei", monospace';
      ctx.fillText('星渊观测手记 #042 · 记述多重界域里的寻常与奇迹', W / 2, 682);
      ctx.textAlign = 'left';
    }

    const link = document.createElement('a');
    const safeName = isCardMode ? currentCard.traveler.name.replace(/[\\/:*?"<>|\s]+/g, '_') : '扫码邀请';
    link.download = `裂隙觉醒录-${safeName}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('已生成并保存复古像素扫码海报 PNG！');
  }

  function checkUrlHash() {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    const params = new URLSearchParams(hash);
    if (params.has('char')) {
      const card = window.RIFT_GEN.resolveCharCode(params.get('char'));
      if (card) {
        inspectCardImmediately(card);
        return;
      }
    }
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
      const card = window.RIFT_GEN.resolveCharCode(params.get('code'));
      if (card) {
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
    if (e.target === nameInput || e.target === charCodeInput || e.target === shareBaseInput) {
      if (e.key === 'Enter' && (e.target === nameInput || e.target === charCodeInput) && state === 'idle') {
        e.preventDefault();
        startStep1();
      }
      return;
    }
    if (!shareModal.hidden) {
      if (e.key === 'Escape') shareModal.hidden = true;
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
  shareBtn.addEventListener('click', () => openShareModal('card'));
  topShareBtn.addEventListener('click', () => openShareModal(state === 'done' && currentCard ? 'card' : 'game'));
  tryMineBtn.addEventListener('click', () => returnToIdle('name'));

  // 卡面底部点击人物码直接复制
  cardCode.addEventListener('click', () => {
    if (!currentCard || state !== 'done') return;
    window.RIFT_AUDIO.playClick();
    const cc = currentCard.charCode || currentCard.code;
    copyTextToClipboard(cc, `已复制人物码：${cc}`);
  });

  // 转发扫码弹窗交互
  closeShareBtn.addEventListener('click', () => {
    window.RIFT_AUDIO.playClick();
    shareModal.hidden = true;
  });
  shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) shareModal.hidden = true;
  });
  shareScopeBar.querySelectorAll('.share-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.RIFT_AUDIO.playClick();
      shareScope = btn.dataset.scope === 'game' ? 'game' : 'card';
      renderShareModalState();
    });
  });
  copyCharCodeBtn.addEventListener('click', () => {
    if (!currentCard) return;
    window.RIFT_AUDIO.playClick();
    const cc = currentCard.charCode || currentCard.code;
    copyTextToClipboard(cc, `已复制人物码：${cc}`);
  });
  copyShareTextBtn.addEventListener('click', () => {
    window.RIFT_AUDIO.playClick();
    copyTextToClipboard(buildShareCopyText(shareScope), '已复制转发文案与人物码！');
  });
  copyShareLinkBtn.addEventListener('click', () => {
    window.RIFT_AUDIO.playClick();
    copyTextToClipboard(buildShareUrl(shareScope), '已复制扫码直达链接！');
  });
  savePosterBtn.addEventListener('click', exportSharePoster);
  shareBaseInput.addEventListener('input', () => {
    const val = shareBaseInput.value.trim();
    try {
      if (val && /^https?:\/\//i.test(val)) localStorage.setItem(SHARE_BASE_KEY, val);
      else if (!val) localStorage.removeItem(SHARE_BASE_KEY);
    } catch (_) {}
    renderShareModalState();
  });
  resetShareBaseBtn.addEventListener('click', () => {
    window.RIFT_AUDIO.playClick();
    try { localStorage.removeItem(SHARE_BASE_KEY); } catch (_) {}
    shareBaseInput.value = window.location.href.split('#')[0];
    renderShareModalState();
    showToast('已恢复为当前页面地址');
  });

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
