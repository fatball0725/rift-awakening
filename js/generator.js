// 《裂隙觉醒录》卡牌生成、十档精细六维(F~SSS+∞破格)与第③步命轨综合测定引擎

window.RIFT_GEN = (() => {
  const { ASPECTS, TIERS, RARITIES, STAT_LABELS, STAT_GRADES, CORES, TRIGGERS, COSTS, BOOSTS, PHENOMENA, AWAKENINGS, TITLES } = window.RIFT_DATA;
  const { generateTraveler } = window.RIFT_TRAVELERS;
  const { createRNG, hashString, seedToCode, nameToSeed, getTodayUTC } = window.RIFT_PRNG;

  const CORES_BY_TIER = [[], [], [], [], [], []];
  CORES.forEach((c, idx) => {
    CORES_BY_TIER[c[0]].push({ idx, tier: c[0], aspect: c[1], name: c[2], desc: c[3], stats: c[4], tags: c[5] || '', note: c[6] || '' });
  });

  const TOTAL_TIER_WEIGHT = TIERS.reduce((s, t) => s + t.weight, 0);

  function pickCompatibleAffix(rng, list, grade, aspectId, coreTags, tier = 0) {
    const isPassive = coreTags.includes('P');
    const hasTarget = coreTags.includes('O');
    const isEye = coreTags.includes('E');
    const isVoice = coreTags.includes('V') || aspectId === 'resonance';
    const isHighTier = tier >= 3;

    const matches = [];
    const aspectMatches = [];
    const specialMatches = [];

    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      if (item[0] !== grade) continue;
      const req = item[4] || '';
      if (req.includes('A') && isPassive) continue;
      if (req.includes('P') && !isPassive) continue;
      if (req.includes('O') && !hasTarget) continue;
      if (req.includes('E') && !isEye) continue;
      if (req.includes('V') && !isVoice) continue;
      if (req.includes('H') && !isHighTier) continue;

      // 眼睛类(E)、言语类(V)或高阶专属沉重代价(H)优先命中！
      if ((req.includes('E') && isEye) || (req.includes('V') && isVoice) || (req.includes('H') && isHighTier)) {
        specialMatches.push(item);
        continue;
      }

      const aspSpec = item[1];
      if (aspSpec === '*') matches.push(item);
      else if (aspSpec.split(',').includes(aspectId)) aspectMatches.push(item);
    }

    if (specialMatches.length > 0 && (matches.length === 0 || rng.next() < 0.72)) {
      return rng.pick(specialMatches);
    }
    if (aspectMatches.length > 0 && (matches.length === 0 || rng.next() < 0.45)) {
      return rng.pick(aspectMatches);
    }
    if (matches.length > 0) return rng.pick(matches);

    const fallback = list.filter(x => x[0] === grade && !(x[4] || '').match(/[EVH]/));
    return rng.pick(fallback.length ? fallback : list);
  }

  // 十档六维修正（0=F ... 8=SSS, 9=∞破格；按品阶与阶级严格限幅，杜绝普通能力战力膨胀）
  function applyStatMod(statIndices, modStr, cap, allowSJump = false) {
    if (!modStr) return;
    for (let i = 0; i < 6 && i < modStr.length; i++) {
      const ch = modStr[i];
      if (statIndices[i] === 9) continue; // 原生破格由品阶闸门单独决定
      if (ch === '+') statIndices[i] = Math.min(cap, statIndices[i] + 1);
      else if (ch === '-') statIndices[i] = Math.max(0, statIndices[i] - 1);
      else if (ch === 'S') statIndices[i] = allowSJump ? Math.min(cap, Math.max(statIndices[i], 6)) : Math.min(cap, statIndices[i] + 1);
    }
  }

  // 生成第 ③ 步「命轨综合测定笺」（让最后一次短按内容丰富饱满！）
  function buildAssessment(rng, { core, statValues, trigger, cost, boost, purity, rarityIndex }) {
    const overflowAxes = [];
    let maxVal = 0;
    let sumVal = 0;
    for (let i = 0; i < 6; i++) {
      const v = statValues[i];
      sumVal += v;
      if (v > maxVal) maxVal = v;
      if (v >= 9) overflowAxes.push(STAT_LABELS[i]);
    }
    const avgVal = sumVal / 6;

    // 1. 观测站危险度评级（综合破格项、阶级、破坏力与域界，避免仅凭高迅捷误判为天灾）
    const pwrVal = statValues[0], areaVal = statValues[2];
    let threat = { label: '安全 · 奇趣逸闻', cls: 'th-safe' };
    if (overflowAxes.length > 0) {
      threat = { label: `⚠ 破格 · ${overflowAxes[0]}击穿量表`, cls: 'th-break' };
    } else if (core.tier >= 5 || pwrVal >= 8) {
      threat = { label: '终焉 · 观测站最高戒备', cls: 'th-cat' };
    } else if (core.tier === 4 || (core.tier >= 3 && (pwrVal >= 6 || areaVal >= 7))) {
      threat = { label: '天灾 · 足以改写一城气象', cls: 'th-high' };
    } else if (core.tier === 3 || pwrVal >= 4) {
      threat = { label: '警戒 · 战术级核心战力', cls: 'th-mid' };
    } else if (core.tier === 2 || maxVal >= 5) {
      threat = { label: '活跃 · 街头异闻奇兵', cls: 'th-low' };
    }

    // 2. 最佳适用场合（按最高维与能力特点智能判断）
    const pwr = statValues[0], spd = statValues[1], rngStat = statValues[2], dur = statValues[3], pre = statValues[4], pot = statValues[5];
    let scene = '奇遇探索 / 日常整活';
    if (overflowAxes.includes('破坏')) scene = '一击定乾坤 / 掀翻棋盘';
    else if (overflowAxes.includes('域界') || overflowAxes.includes('恒定')) scene = '改写规则 / 执掌一方界域';
    else if (pwr >= 6) scene = '正面强攻 / 压制战局';
    else if (spd >= 5 && pwr <= 3) scene = '先手打断 / 丝滑脱身';
    else if (rngStat >= 6) scene = '远程控场 / 跨界干涉';
    else if (pre >= 5) scene = '心理博弈 / 精密破局';
    else if (dur >= 5) scene = '持久续航 / 稳守阵脚';
    else if (pot >= 5) scene = '绝境翻盘 / 无限成长';
    else if (core.tags.includes('O')) scene = '团战奇袭 / 搞对手心态';

    // 3. 克制与弱点提示
    let weakness;
    if (trigger && trigger.grade === 3) {
      weakness = '发动条件偏刁钻，最怕被对手提前识破并打断前摇';
    } else if (cost && cost.grade === 3) {
      weakness = '单次反噬颇重，不宜恋战，切忌连续透支调用';
    } else if (pwr <= 1 && core.tier <= 2) {
      weakness = '缺乏直接硬伤手段，需要搭配脑洞或队友放大收益';
    } else if (dur <= 2 && pwr >= 5) {
      weakness = '爆发骇人但续航偏短，一旦一击未中极易陷入真空期';
    } else if (pre <= 2 && pwr >= 5) {
      weakness = '威力过猛而精度略糙，在人群中施展容易误伤友军';
    } else if (!trigger && !cost && core.tier >= 3) {
      weakness = '几乎找不到明显破绽——若遇此人，手记建议礼貌绕行';
    } else {
      weakness = rng.pick([
        '面对绝对沉默或同阶反制领域时需留一手后路',
        '信息差是最大优势，切记不要像反派一样提前讲解原理',
        '一旦陷入极度疲劳状态，共鸣精度会明显滑坡',
        '怕遇到毫无章法的纯运气型对手把节奏搅乱',
      ]);
    }

    // 4. 观测员临场总评（趣味 + 文学感）
    let verdict;
    if (overflowAxes.length > 0) {
      verdict = `「警告：${overflowAxes.join('与')}项读数已刺穿六维量表外框！请立刻更换碎裂的观测仪镜片。」`;
    } else if (avgVal >= 6.5) {
      verdict = '「六维几乎全面拉满的怪物级样本，观测站决定将这一页用红蜡单独封存。」';
    } else if (pwr >= 6 && dur <= 2) {
      verdict = '「典型的偏科核弹：平时看着人畜无害，真按下开关那一下谁都接不住。」';
    } else if (core.tier >= 3 && !trigger && !cost) {
      verdict = '「如此高阶的异能竟无条件亦无反噬，堪称命运亲手开出的后门。」';
    } else if (rarityIndex >= 4) {
      verdict = '「历经数千次波动方能一遇的稀世孤本，足以载入星渊年鉴。」';
    } else if (core.tier <= 1 && (boost && boost.grade >= 2)) {
      verdict = '「原本只是不起眼的奇巧异闻，却被罕见增幅点石成金，妙趣横生。」';
    } else if (purity >= 93) {
      verdict = `「共鸣纯度高达 ${purity.toFixed(1)}%，行者与这项能力简直是天作之合。」`;
    } else {
      verdict = rng.pick([
        '「能力本身没有绝对强弱，真正决定上限的，永远是握着它的那个人。」',
        '「结构工整、脾气鲜明，是一页很值得折角收藏的行者手记。」',
        '「或许称不上毁天灭地，却能在某个意想不到的瞬间成为破局关键。」',
        '「在亿万次平行波动里，这份独一无二的组合只属于此时此地的 TA。」',
      ]);
    }

    return {
      threat,
      scene,
      weakness,
      verdict,
      overflowAxes,
      totalScore: Math.round((sumVal / 54) * 100),
    };
  }

  function rollCardCore(rng, forcedCoreName = '') {
    let tierObj, tier, core;
    if (forcedCoreName) {
      const target = String(forcedCoreName).trim();
      for (let t = 0; t < CORES_BY_TIER.length; t++) {
        const found = CORES_BY_TIER[t].find(c => c.name === target);
        if (found) {
          core = found;
          tier = t;
          tierObj = TIERS[t];
          break;
        }
      }
    }
    if (!core) {
      tierObj = rng.weightedPick(TIERS, t => t.weight);
      tier = tierObj.tier;
      core = rng.pick(CORES_BY_TIER[tier]);
    }
    const aspect = ASPECTS[core.aspect];

    // 1. 发动条件
    const triggerNoneProb = [0.68, 0.50, 0.30, 0.16, 0.08, 0.04][tier];
    let trigger = null;
    let triggerMult = 1;
    if (rng.next() < triggerNoneProb) {
      trigger = null;
      triggerMult = [1.0, 1.15, 1.55, 2.5, 4.2, 7.0][tier];
    } else {
      const gRoll = rng.next();
      const p1 = tier >= 3 ? 0.14 : 0.24;
      const p2 = 0.50;
      const grade = gRoll < p1 ? 1 : gRoll < p1 + p2 ? 2 : 3;
      trigger = pickCompatibleAffix(rng, TRIGGERS, grade, core.aspect, core.tags, tier);
      triggerMult = grade === 1 ? (tier >= 2 ? 1.8 : 1.2) : grade === 2 ? 1.0 : 0.88;
    }

    // 2. 共鸣代价（高阶强力能力大幅提高沉重 Grade 3 专属代价比例！）
    const costNoneProb = [0.72, 0.54, 0.34, 0.16, 0.08, 0.04][tier];
    let cost = null;
    let costMult = 1;
    if (rng.next() < costNoneProb) {
      cost = null;
      costMult = [1.0, 1.15, 1.5, 2.5, 4.2, 6.8][tier];
    } else {
      const gRoll = rng.next();
      const p1 = tier >= 3 ? 0.10 : 0.24;
      const p2 = tier >= 3 ? 0.30 : 0.48;
      const grade = gRoll < p1 ? 1 : gRoll < p1 + p2 ? 2 : 3;
      cost = pickCompatibleAffix(rng, COSTS, grade, core.aspect, core.tags, tier);
      costMult = grade === 1 ? (tier >= 2 ? 1.75 : 1.15) : grade === 2 ? 1.0 : 0.88;
    }

    // 3. 星渊增幅
    const boostProb = 0.38 + tier * 0.06;
    let boost = null;
    let boostMult = 1;
    if (rng.next() < boostProb) {
      const gRoll = rng.next();
      const grade = gRoll < 0.58 ? 1 : gRoll < 0.89 ? 2 : 3;
      boost = pickCompatibleAffix(rng, BOOSTS, grade, core.aspect, core.tags, tier);
      boostMult = grade === 1 ? 1.25 : grade === 2 ? 2.1 : 5.4;
    }

    // 4. 伴生异象
    const phenomProb = 0.50 + tier * 0.06;
    let phenomenon = null;
    let phenomMult = 1;
    if (rng.next() < phenomProb) {
      const gRoll = rng.next();
      const grade = gRoll < 0.54 ? 1 : gRoll < 0.88 ? 2 : 3;
      phenomenon = pickCompatibleAffix(rng, PHENOMENA, grade, core.aspect, core.tags, tier);
      phenomMult = grade === 1 ? 1.1 : grade === 2 ? 1.65 : 3.8;
    }

    // 5. 共鸣纯度 (58.0% ~ 99.9%)
    const u1 = rng.next();
    const u2 = rng.next();
    const purityRaw = 58 + Math.pow(u1 * 0.65 + u2 * 0.35, 1.35) * 41.9;
    const purity = Math.min(99.9, Math.round(purityRaw * 10) / 10);
    const purityMult = purity >= 98 ? 2.6 : purity >= 94 ? 1.55 : purity >= 88 ? 1.2 : 1.0;

    // 6. 先核算综合 1 in N 稀有度与最终品阶（让品阶成为 S / SS / SSS / ∞破格 的稀缺闸门！）
    const rawStatIndices = core.stats.split('').map(ch => {
      const n = parseInt(ch, 10);
      return Number.isNaN(n) ? 2 : Math.max(0, Math.min(9, n));
    });
    const hasNativeBreakout = rawStatIndices.some(v => v >= 9);
    const breakoutMult = hasNativeBreakout ? 1.55 : 1.0;
    const tierPowerFactor = [0.7, 1.05, 2.2, 6.2, 18.5, 65.0][tier];
    const combinedOneIn = Math.max(
      1,
      Math.round(tierPowerFactor * triggerMult * costMult * boostMult * phenomMult * purityMult * breakoutMult * (0.9 + rng.next() * 0.25))
    );

    let rarity = RARITIES[0];
    for (let i = RARITIES.length - 1; i >= 0; i--) {
      if (combinedOneIn >= RARITIES[i].minOneIn) {
        rarity = RARITIES[i];
        break;
      }
    }
    const rIdx = RARITIES.indexOf(rarity);

    // 7. 十档精细六维演算（0=F ... 8=SSS, 9=∞破格）
    // 按品阶与能力阶级严格控制上限：N/R 绝不泛滥 S+；SR 极少出 S；SSR/UR/EX 与今日最强方能解锁 SS / SSS / ∞破格！
    let maxCap = 4; // N: B(4)
    if (rIdx === 1) maxCap = 5; // R: A(5)
    else if (rIdx === 2) maxCap = tier >= 2 ? 6 : 5; // SR: 最多 S(6)
    else if (rIdx === 3) maxCap = tier >= 4 ? 9 : tier === 3 ? 7 : 6; // SSR: 四阶起解锁 SSS/∞，三阶最多 SS
    else if (rIdx >= 4) maxCap = tier >= 4 ? 9 : tier === 3 ? 8 : 7;  // UR/EX: 完整顶格与破格

    const statIndices = rawStatIndices.map(v => {
      if (rIdx === 0) return Math.min(v >= 5 ? 5 : 4, v);
      return Math.min(maxCap, v);
    });
    const allowBreakout = rIdx >= 4 && tier >= 5 && boost && boost[0] === 3;
    const modCap = allowBreakout ? 9 : Math.min(maxCap, 8);
    const allowSJump = rIdx >= 3 && tier >= 3;
    if (trigger) applyStatMod(statIndices, trigger[3], Math.min(modCap, maxCap), false);
    if (cost) applyStatMod(statIndices, cost[3], Math.min(modCap, maxCap), false);
    if (boost) applyStatMod(statIndices, boost[3], modCap, allowSJump);
    const stats = statIndices.map(v => STAT_GRADES[v]);

    let title = '';
    if (rIdx >= 3) {
      const list = TITLES[core.aspect] || ['星渊行者', '裂隙主宰', '终焉观测者'];
      title = list[Math.min(list.length - 1, rIdx - 3)];
    }

    const story = rng.pick(AWAKENINGS);
    const triggerObj = trigger ? { grade: trigger[0], text: trigger[2] } : null;
    const costObj = cost ? { grade: cost[0], text: cost[2] } : null;
    const boostObj = boost ? { grade: boost[0], text: boost[2] } : null;
    const phenObj = phenomenon ? { grade: phenomenon[0], text: phenomenon[2] } : null;

    const assessment = buildAssessment(rng, {
      core,
      statValues: statIndices,
      trigger: triggerObj,
      cost: costObj,
      boost: boostObj,
      purity,
      rarityIndex: rIdx,
    });

    return {
      core,
      tierObj,
      aspect,
      trigger: triggerObj,
      cost: costObj,
      boost: boostObj,
      phenomenon: phenObj,
      purity,
      stats,
      statValues: statIndices,
      oneIn: combinedOneIn,
      rarity,
      rarityIndex: rIdx,
      title,
      story,
      assessment,
    };
  }

  // 构建跨界致敬彩蛋人物卡（保留完整三步揭晓与十档六维格式）
  function buildEasterEggCard(egg, { mode = 'random', seed, customName = '', dailyDate = '' }) {
    const rootRng = createRNG(seed);
    const aspect = ASPECTS[egg.aspect] || ASPECTS.void;
    const tierIdx = Math.max(0, Math.min(TIERS.length - 1, egg.tier));
    const tierObj = TIERS[tierIdx];

    const rarityIndex = Math.max(0, RARITIES.findIndex(r => r.id === egg.rarityId));
    const rarity = RARITIES[rarityIndex] || RARITIES[3];

    const statIndices = egg.stats.split('').map(ch => {
      const n = parseInt(ch, 10);
      return Number.isNaN(n) ? 4 : Math.max(0, Math.min(9, n));
    });
    const stats = statIndices.map(v => STAT_GRADES[v]);

    const purity = Math.min(99.9, Math.round((93.5 + rootRng.next() * 6.4) * 10) / 10);
    const overflowAxes = [];
    let sumVal = 0;
    for (let i = 0; i < 6; i++) {
      sumVal += statIndices[i];
      if (statIndices[i] >= 9) overflowAxes.push(STAT_LABELS[i]);
    }

    let threat = { label: '警戒 · 战术级核心战力', cls: 'th-mid' };
    if (overflowAxes.length > 0) {
      threat = { label: `⚠ 破格 · ${overflowAxes[0]}击穿量表`, cls: 'th-break' };
    } else if (tierIdx >= 5 || statIndices[0] >= 8) {
      threat = { label: '终焉 · 观测站最高戒备', cls: 'th-cat' };
    } else if (tierIdx === 4 || statIndices[0] >= 6 || statIndices[2] >= 7) {
      threat = { label: '天灾 · 足以改写一城气象', cls: 'th-high' };
    } else if (tierIdx <= 1 && statIndices[0] <= 2) {
      threat = { label: '奇遇 · 平行次元来客', cls: 'th-low' };
    }

    const serialNum = String((seed % 899999) + 100000);
    const traveler = {
      name: egg.name,
      isCustom: mode === 'name',
      raceId: 'easter',
      raceName: egg.race,
      traitId: 'easter',
      traitName: egg.trait,
      realmId: 'easter',
      realmName: egg.realm,
      realmCode: 'SP',
      job: egg.job || '',
      wakePlace: egg.wakePlace,
      serial: `SP-${serialNum}`,
      easterEggId: egg.id,
      avatar: { raceId: 'easter' },
    };

    const core = {
      idx: -1,
      tier: tierIdx,
      aspect: aspect.id,
      name: egg.powerName,
      desc: egg.powerDesc,
      stats: egg.stats,
      tags: '',
      note: egg.powerNote || '',
    };

    const eggCard = {
      mode,
      seed,
      code: seedToCode(seed),
      customName: mode === 'name' ? window.RIFT_PRNG.normalizeName(customName) : '',
      dailyDate,
      isEasterEgg: true,
      easterEggId: egg.id,
      traveler,
      core,
      tierObj,
      aspect,
      trigger: egg.trigger || null,
      cost: egg.cost || null,
      boost: egg.boost || null,
      phenomenon: egg.phenomenon || null,
      purity,
      stats,
      statValues: statIndices,
      oneIn: Math.max(rarity.minOneIn, Math.round(rarity.minOneIn * (1.1 + rootRng.next() * 0.5))),
      rarity,
      rarityIndex,
      title: egg.title || '',
      story: egg.story,
      assessment: {
        threat,
        scene: egg.scene,
        weakness: egg.weakness,
        verdict: egg.verdict,
        overflowAxes,
        totalScore: Math.round((sumVal / 54) * 100),
      },
    };
    eggCard.charCode = window.RIFT_PRNG.encodeCharCode(eggCard);
    return eggCard;
  }

  function generateCard({ mode = 'random', seed, customName = '', dailyDate = '', easterEggId = '', forcedCoreName = '' } = {}) {
    let finalSeed = seed;
    if (mode === 'name') {
      finalSeed = nameToSeed(customName);
    } else if (finalSeed == null) {
      finalSeed = window.RIFT_PRNG.randomSeed();
    }

    const eggsApi = window.RIFT_EASTER_EGGS;
    if (eggsApi && !forcedCoreName) {
      // 1) 从本地记录或指定 ID 恢复彩蛋卡
      if (easterEggId) {
        const matchedById = eggsApi.findById(easterEggId);
        if (matchedById) {
          return buildEasterEggCard(matchedById, { mode, seed: finalSeed, customName, dailyDate });
        }
      }
      // 2) 「测测我的能力」输入彩蛋角色名/英文名/常用别名精准唤出
      if (mode === 'name') {
        const matched = eggsApi.findByName(customName);
        if (matched) {
          return buildEasterEggCard(matched, { mode: 'name', seed: finalSeed, customName, dailyDate });
        }
      }
      // 3) 「漫游观测」约 7.5% 惊喜偶遇（基于 seed 确定性派生，分享 #code 链接可完美复现！）
      if (mode === 'random') {
        const eggRollRng = createRNG(finalSeed).fork('easter');
        if (eggRollRng.next() < 0.075) {
          const picked = eggsApi.pickRandom(createRNG(finalSeed).fork('easterPick'));
          if (picked) {
            return buildEasterEggCard(picked, { mode: 'random', seed: finalSeed, customName: '', dailyDate });
          }
        }
      }
    }

    const rootRng = createRNG(finalSeed);
    const traveler = generateTraveler(rootRng.fork('traveler'), mode === 'name' ? customName : '');
    const power = rollCardCore(rootRng.fork('power'), forcedCoreName);

    // 特定能力自带专属像素形象、觉醒地或名字约束
    if (power.core.name === '僵尸') {
      traveler.specialAvatar = 'jiangshi';
      traveler.traitName = '清朝官帽与镇尸黄符';
    } else if (power.core.name === '变身恐龙') {
      traveler.specialAvatar = 'dino_fossil';
      traveler.traitName = '渐进化石化的白骨恐龙躯';
    } else if (power.core.name === '变身史莱姆粘液') {
      traveler.specialAvatar = 'green_slime';
      traveler.traitName = '非牛顿流体翠绿粘液';
    } else if (power.core.name === '柔情猫娘') {
      traveler.specialAvatar = 'nekomimi';
      traveler.raceName = '兽耳族（猫娘）';
      traveler.traitName = '粉色长发与柔情猫耳';
    } else if (power.core.name === '大黑天忿怒相') {
      traveler.specialAvatar = 'mahakala';
      traveler.wakePlace = '中国 西藏 冈仁波齐';
      traveler.traitName = '大黑天玛哈嘎拉忿怒法相';
    } else if (power.core.name === '电音rap') {
      traveler.specialAvatar = 'rapper';
      traveler.wakePlace = "美国 芝加哥 O'Block";
      traveler.traitName = '脏辫与金链说唱歌手';
      traveler.job = '地下说唱歌手';
      if (mode !== 'name') {
        const rapNames = ['Lil Volt', 'King Spark', 'Devon Brooks', 'Marcus Cole', 'Treyvon Moss', 'Darius Reed', 'Malik Carter', 'Jaylen Cross', 'Kobe Vance', 'Tyrese Blake'];
        traveler.name = rootRng.fork('rapName').pick(rapNames);
      }
    }

    const card = {
      mode,
      seed: finalSeed,
      code: seedToCode(finalSeed),
      customName: mode === 'name' ? window.RIFT_PRNG.normalizeName(customName) : '',
      dailyDate,
      traveler,
      ...power,
    };
    card.charCode = window.RIFT_PRNG.encodeCharCode(card);
    return card;
  }

  // 解析任意人物码（RF- / SP- / DY- / NM- / 分享链接 / 转发文案）并还原对应人物卡
  function resolveCharCode(raw) {
    const parsed = window.RIFT_PRNG.decodeCharCode(raw);
    if (!parsed) return null;
    if (parsed.type === 'daily') {
      return getDailyStrongest(parsed.dailyDate);
    }
    if (parsed.type === 'egg') {
      const eggsApi = window.RIFT_EASTER_EGGS;
      if (!eggsApi) return null;
      const egg = eggsApi.findById(parsed.easterEggId) || eggsApi.findByName(parsed.easterEggId);
      if (!egg) return null;
      const useSeed = parsed.seed != null ? parsed.seed : nameToSeed(egg.name);
      return buildEasterEggCard(egg, { mode: 'name', seed: useSeed, customName: egg.name });
    }
    if (parsed.type === 'name') {
      return generateCard({ mode: 'name', customName: parsed.customName });
    }
    if (parsed.type === 'random') {
      return generateCard({ mode: 'random', seed: parsed.seed });
    }
    return null;
  }

  const dailyCache = new Map();
  const DAILY_COHORT_SIZE = 10000;

  function getDailyStrongest(dateStr) {
    const targetDate = dateStr || getTodayUTC().dateStr;
    if (dailyCache.has(targetDate)) return dailyCache.get(targetDate);

    let bestSeed = 0;
    let bestScore = -1;
    let bestIndex = 1;

    for (let i = 1; i <= DAILY_COHORT_SIZE; i++) {
      const s = hashString(`RIFT_DAILY_V1::${targetDate}::${i}`);
      const rootRng = createRNG(s);
      const p = rollCardCore(rootRng.fork('power'));
      const score = p.oneIn * 1000 + p.core.tier * 100 + p.purity;
      if (score > bestScore) {
        bestScore = score;
        bestSeed = s;
        bestIndex = i;
      }
    }

    const card = generateCard({ mode: 'daily', seed: bestSeed, dailyDate: targetDate });
    card.dailyCohort = DAILY_COHORT_SIZE;
    card.dailySampleNo = bestIndex;
    dailyCache.set(targetDate, card);
    return card;
  }

  return {
    generateCard,
    resolveCharCode,
    getDailyStrongest,
    DAILY_COHORT_SIZE,
  };
})();
