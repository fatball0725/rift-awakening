// 《裂隙觉醒录》132 位跨次元致敬/玩梗彩蛋人物库 + 专属手绘 32x32 像素肖像绘制器
// 同时支持：1) 在「测测我的能力」输入中/英文名触发  2) 在「漫游观测」随机惊喜偶遇

window.RIFT_EASTER_EGGS = (() => {
  const EGGS = [
    {
      id: 'spiderman',
      aliases: ['peter parker', 'peterparker', '彼得帕克', '彼得·帕克', '蜘蛛侠', 'spider-man', 'spiderman'],
      name: 'Peter Parker',
      race: '人类（变异）',
      trait: '红蓝蛛网面罩',
      realm: '人间',
      job: '自由摄影师 / 好邻居',
      wakePlace: '美国 纽约 皇后区',
      aspect: 'fauna',
      tier: 3,
      rarityId: 'SSR',
      title: '友好邻居',
      powerName: '蜘蛛能力',
      powerDesc: '可徒手攀附任意摩天楼绝壁，拥有十吨级超人力量、提前零点五秒预警一切杀机的蜘蛛感应，以及由腕部发射器射出的高韧性蛛丝。',
      powerNote: 'With great power comes great responsibility.（能力越大，责任越大。）',
      stats: '464464',
      trigger: { grade: 1, text: '危机降临时蜘蛛感应会自动刺痛后颈，无需思考即可本能应对' },
      cost: { grade: 3, text: '无论拯救了多少次纽约，你永远要一边赶着交房租、一边独自咽下无法言说的告别' },
      boost: { grade: 2, text: '「绝境不屈」：当你为了守护普通人撑起崩塌的废墟时，臂力与意志会突破极限翻倍' },
      phenomenon: { grade: 2, text: '黄昏高楼之间掠过一道红蓝身影与银白蛛丝，落脚处连一片玻璃都不会碎裂' },
      story: '在一次普通的科学展览会上，一只散发微光的变异蜘蛛轻轻落在了你的手背。',
      scene: '城市立体机动 / 危局救人',
      weakness: '最容易因为放不下身边的普通人而陷入两难抉择',
      verdict: '「观测站备注：他明明能举起一辆卡车，却依然会停下来帮迷路的小孩指路。」',
    },
    {
      id: 'gojo',
      aliases: ['五条悟', 'satoru gojo', 'gojo satoru', 'gojo', '5t5'],
      name: '五条悟',
      race: '人类（咒术师）',
      trait: '黑色眼罩与苍天之瞳',
      realm: '人间',
      job: '咒术高专教师',
      wakePlace: '日本 东京',
      aspect: 'void',
      tier: 5,
      rarityId: 'EX',
      title: '现代最强',
      powerName: '无下限术式',
      powerDesc: '在身周构筑无限趋近于零的绝对不可触碰空间，随心操控苍之引力、赫之斥力与虚拟质量「茈」，展开领域「无量空处」令万物溺于无尽信息。',
      powerNote: '天上天下，唯我独尊。',
      stats: '889897',
      trigger: { grade: 1, text: '六眼全天候精密运转，无下限屏障已化作近乎零消耗的常驻被动' },
      cost: { grade: 3, text: '站得太高、看得太透的代价，是世上几乎再无人能真正站在与你并肩的同一高度' },
      boost: { grade: 3, text: '「苍天之瞳」：能量损耗压缩至无限接近于零，可连发反转术式与领域展开' },
      phenomenon: { grade: 3, text: '摘下眼罩的刹那，夜空仿佛倒映进那双冰蓝眼眸，方圆百米的空气骤然静止' },
      story: '在濒死边缘忽然悟透反转术式核心的那一刻，整个世界的边界向你彻底敞开。',
      scene: '绝对压制 / 一人成军',
      weakness: '过于自信，且极其讨厌在甜品店排队时被打扰',
      verdict: '「警告：域界与精密双双触及破格天花板，建议敌对目标立刻放弃抵抗。」',
    },
    {
      id: 'sasuke',
      aliases: ['宇智波佐助', '佐助', 'sasuke', 'uchiha sasuke', 'sasuke uchiha'],
      name: '宇智波佐助',
      race: '人类（忍者）',
      trait: '写轮眼与轮回眼',
      realm: '双月牧原',
      job: '暗影守望者',
      wakePlace: '木叶隐村',
      aspect: 'volt',
      tier: 4,
      rarityId: 'UR',
      title: '暗影之刃',
      powerName: '万花筒与天手力',
      powerDesc: '掌中凝聚撕裂大气的千鸟雷鸣，双眸燃起七日不灭的黑炎天照、召唤紫色须佐能乎，并在视野之内一念置换自身与万物的空间坐标。',
      powerNote: '行于黑暗之中，只为替光明守住背影。',
      stats: '887686',
      trigger: { grade: 1, text: '双瞳凝视即可瞬发天手力与黑炎，结印之间雷光已至' },
      cost: { grade: 3, text: '每一步变强都在以最深的孤独与失去为筹码，光明越近，眼底的旧痛越清晰' },
      boost: { grade: 2, text: '「六勾玉轮回」：空间置换与雷遁精准度大幅跃升，可撕开跨维度裂隙' },
      phenomenon: { grade: 2, text: '左手雷弧如千鸟齐鸣，漆黑与紫光在瞳孔深处交错流转' },
      story: '在那场绵延多年的复仇与羁绊落幕之后，你背起长刀独自踏上了守护世界边界的旅途。',
      scene: '高速决斗 / 空间奇袭',
      weakness: '过度催动瞳力会迅速透支查克拉并令左眼剧痛',
      verdict: '「雷霆与空间并行的孤高样本，实战压迫感极强。」',
    },
    {
      id: 'invincible',
      aliases: ['invincible', 'mark grayson', '无敌少侠', '马克格雷森', '马克·格雷森'],
      name: 'Invincible',
      race: '维特鲁姆混血',
      trait: '黄蓝护目镜战衣',
      realm: '人间',
      job: '高中生 / 超级英雄',
      wakePlace: '美国 芝加哥 高架电车下',
      aspect: 'ember',
      tier: 4,
      rarityId: 'SSR',
      title: '不屈新星',
      powerName: '维特鲁姆血统',
      powerDesc: '摆脱地心引力以超音速冲出大气层、徒手硬撼陨石与星际战舰，纵使遍体鳞伤濒临极限，血脉深处的恢复力仍会让你越战越强。',
      powerNote: '哪怕伤痕累累，下一次依然会挡在所有人前面。',
      stats: '775646',
      trigger: { grade: 1, text: '无需咒语与媒介，纯粹源于血脉的恐怖肉体与飞行本能随时在线' },
      cost: { grade: 3, text: '每一次守护世界几乎都要先挨一顿惨烈到面目全非的毒打，还得兼顾迟到的课程与约定' },
      boost: { grade: 2, text: '「越挫越勇」：伤势越沉重，体内的肾上腺素与抗击打极限反而节节攀升' },
      phenomenon: { grade: 2, text: '起飞瞬间在云层中炸开一圈雪白音爆云，蓝黄身影化作划破长空的流星' },
      story: '在打工倒垃圾的那个普通傍晚，你随手一抛，垃圾袋竟一路飞进了云端之外。',
      scene: '正面硬撼 / 星际空战',
      weakness: '极度高频的特定声波会令内耳平衡瞬间失调',
      verdict: '「观测员评语：虽然名字叫无敌，但医疗室的病床永远替他留着一张。」',
    },
    {
      id: 'ironman',
      aliases: ['tony stark', 'tonystark', '钢铁侠', 'iron man', 'ironman', '托尼斯塔克', '托尼·斯塔克'],
      name: 'Tony Stark',
      race: '人类（战甲）',
      trait: '胸口方舟反应炉',
      realm: '铁幕霓虹',
      job: '天才发明家',
      wakePlace: '美国 加利福尼亚 马里布',
      aspect: 'gear',
      tier: 4,
      rarityId: 'SSR',
      title: '红金传奇',
      powerName: '纳米战甲武装',
      powerDesc: '轻叩胸口反应炉，亿万纳米金钛合金在 0.8 秒内覆盖全身，集马赫级飞行、掌心电弧炮、能量护盾与全息战术推演于一身，以凡人之躯比肩神明。',
      powerNote: 'I am Iron Man.（我就是钢铁侠。）',
      stats: '665576',
      trigger: { grade: 1, text: '轻点胸口反应炉或一句语音指令即可完成纳米着装' },
      cost: { grade: 3, text: '总忍不住替全世界扛下尚未到来的噩梦，深夜的工作台永远亮着一盏不肯熄灭的灯' },
      boost: { grade: 2, text: '「AI 战术核心」：毫秒级扫描敌人出招规律并实时重塑战甲兵器形态' },
      phenomenon: { grade: 2, text: '红金金属片如潮水般贴合咬合，双眼与胸口亮起澄澈的冰蓝微光' },
      story: '在漫天黄沙的山洞里，你用一堆废铁敲出了改写命运的第一颗蓝光心脏。',
      scene: '全能战术 / 科技碾压',
      weakness: '纳米粒子耗尽或强电磁脉冲环境下需要手动应急切换',
      verdict: '「没有魔法也没有神赐，仅凭人类智慧锻造出的神迹。」',
    },
    {
      id: 'batman',
      aliases: ['bruce wayne', 'brucewayne', '蝙蝠侠', 'batman', '布鲁斯韦恩', '布鲁斯·韦恩'],
      name: 'Bruce Wayne',
      race: '人类',
      trait: '尖耳黑披风面罩',
      realm: '雨伞巷',
      job: '暗夜义警 / 侦探',
      wakePlace: '美国 纽约 曼哈顿旧地铁站',
      aspect: 'umbra',
      tier: 3,
      rarityId: 'SSR',
      title: '黑暗骑士',
      powerName: '巅峰凡躯与反制预案',
      powerDesc: '没有任何超自然异能，仅凭人类极限的格斗技艺、神鬼莫测的侦探头脑、满腰带黑科技装备与针对每一位神明的绝密预案，成为阴影中最令人胆寒的存在。',
      powerNote: '黑夜之所以令人畏惧，是因为我站在阴影里。',
      stats: '343574',
      trigger: { grade: 2, text: '只要给他足够的时间提前准备，世上几乎不存在他找不到弱点的对手' },
      cost: { grade: 3, text: '永远无法真正走出那条飘落珍珠的雨夜小巷，白日与黑夜之间再无安眠' },
      boost: { grade: 3, text: '「巴别塔档案」：对任何高阶超能力者在交手十秒内自动推演出针对性破局方案' },
      phenomenon: { grade: 2, text: '云层之上投下一枚巨大的黑翼探照剪影，转身之际披风已隐入雨夜楼顶' },
      story: '从那个下着冷雨的夜晚起，你决定把恐惧本身锻造成守护城市的铠甲。',
      scene: '暗影潜行 / 智斗破局',
      weakness: '终究是血肉之躯，遭遇毫无情报的突袭时容错率极低',
      verdict: '「零超能力却被观测站列为最高警戒的男人——千万别给他准备时间。」',
    },
    {
      id: 'superman',
      aliases: ['clark kent', 'clarkkent', '超人', 'superman', '克拉克肯特', '克拉克·肯特'],
      name: 'Clark Kent',
      race: '星裔（氪星人）',
      trait: '额前卷毛与红披风',
      realm: '人间',
      job: '星球日报记者',
      wakePlace: '美国 纽约',
      aspect: 'ember',
      tier: 5,
      rarityId: 'EX',
      title: '明日之子',
      powerName: '黄太阳之躯',
      powerDesc: '沐浴黄色恒星光芒即获钢铁之躯、超光速飞行、3200°C 热视线与冰冻呼吸——强大到足以推动星球，却始终像对待易碎纸板一样温柔守护人间。',
      powerNote: '胸前的纹章不是字母，它代表希望。',
      stats: '998965',
      trigger: { grade: 1, text: '只要头顶还有一颗黄色太阳照耀，力量便源源不绝近乎无穷' },
      cost: { grade: 2, text: '明明能听见整颗星球上的每一次呼救，却必须学会用最轻的力道去推开每一扇玻璃门' },
      boost: { grade: 3, text: '「恒星充能」：直面阳光沐浴片刻即可瞬间抹除全部伤势并突破战力上限' },
      phenomenon: { grade: 3, text: '一抹炽红披风逆着晨光升上云端，整座城市抬头望见了名为希望的轮廓' },
      story: '乘坐星舰坠落堪萨斯麦田的那晚，一对善良的农夫教会了神明何为慈悲。',
      scene: '末日救世 / 正面无双',
      weakness: '绿色氪石辐射与红太阳光会令力量迅速衰竭',
      verdict: '「破坏与迅捷双双击穿量表——所幸他永远站在光明那一侧。」',
    },
    {
      id: 'goku',
      aliases: ['孙悟空', '卡卡罗特', 'goku', 'son goku', 'kakarot', '悟空'],
      name: '孙悟空',
      race: '星裔（赛亚人）',
      trait: '金色冲天怒发',
      realm: '双月牧原',
      job: '武道家',
      wakePlace: '中国 丽江 玉龙雪山脚驿站',
      aspect: 'volt',
      tier: 5,
      rarityId: 'EX',
      title: '极意武神',
      powerName: '龟派气功与自在极意',
      powerDesc: '跨越生死极限便能不断突破变身境界，掌心汇聚足以贯穿星系的蔚蓝龟派气功，并在无念无想间进入自在极意，让身躯自行闪避一切攻击。',
      powerNote: '既然对手这么强，那就更让人兴奋起来了！',
      stats: '998869',
      trigger: { grade: 1, text: '遇强则强，只要闻到高手的战意便会瞬间燃起冲天斗志' },
      cost: { grade: 2, text: '每次全力激战之后胃口堪比黑洞，能把整条街的拉面馆吃到打烊' },
      boost: { grade: 3, text: '「无尽蜕变」：蜕变维度突破量表上限，没有他无法打破的下一层境界' },
      phenomenon: { grade: 3, text: '金色气焰轰然冲霄，方圆十里的碎石脱离重力悬浮颤抖' },
      story: '从坐着筋斗云环游世界的少年起，你从未停止过向更高巅峰挥拳的脚步。',
      scene: '跨星系决战 / 极限突破',
      weakness: '极其单纯，偶尔会为了打得尽兴而给敌人送仙豆',
      verdict: '「破坏、迅捷与蜕变全线破格——请勿在地球大气层内全力出招！」',
    },
    {
      id: 'luffy',
      aliases: ['路飞', '蒙奇·d·路飞', '蒙奇d路飞', 'luffy', 'monkey d luffy', '草帽路飞'],
      name: '蒙奇·D·路飞',
      race: '人类',
      trait: '红带草帽与眼下疤痕',
      realm: '贝壳邮局与海',
      job: '海盗',
      wakePlace: '日本 冲绳 古宇利海桥',
      aspect: 'fauna',
      tier: 4,
      rarityId: 'UR',
      title: '太阳化身',
      powerName: '橡胶与解放之鼓',
      powerDesc: '身躯化作弹性无限的橡胶免疫钝击与雷电，换挡加速直至敲响心跳般的解放之鼓，以最天马行空的自由姿态把整片战场变成卡通画卷！',
      powerNote: '我是要成为海贼王的男人！',
      stats: '886758',
      trigger: { grade: 1, text: '只要心里还燃着自由与守护伙伴的念头，心跳便会奏响解放之鼓' },
      cost: { grade: 2, text: '掉进海水里立刻浑身无力变成旱鸭子，且每天必须吃下堆成小山的带骨烤肉' },
      boost: { grade: 3, text: '「自由具现」：可将地面、闪电乃至敌人的攻击随手拉成弹性橡胶弹回去' },
      phenomenon: { grade: 3, text: '空中响起欢快而震撼人心的咚咚鼓点，周遭云雾化作笑声般的白环缠绕双肩' },
      story: '在港口接过那顶带着红丝带的旧草帽时，你便约定好要在伟大航路的尽头重逢。',
      scene: '绝境翻盘 / 掀翻强权',
      weakness: '无法游泳，且看见闪亮宝藏或烤肉容易瞬间分心',
      verdict: '「物理规则在他面前常常失效——因为自由本身就是最荒诞的法则。」',
    },
    {
      id: 'naruto',
      aliases: ['漩涡鸣人', '鸣人', 'naruto', 'uzumaki naruto', 'naruto uzumaki'],
      name: '漩涡鸣人',
      race: '人类（忍者）',
      trait: '脸颊胡须纹与护额',
      realm: '风铃谷',
      job: '村长 / 忍者',
      wakePlace: '木叶隐村',
      aspect: 'ember',
      tier: 4,
      rarityId: 'UR',
      title: '金色闪光之子',
      powerName: '多重影分身与螺旋丸',
      powerDesc: '一念分出上千具实体分身并共享全部修习记忆，掌心高速压缩风与查克拉化作撕裂大地的螺旋手里剑，身披炽金九尾外衣守护羁绊。',
      powerNote: '说到做到，这就是我的忍道。',
      stats: '877957',
      trigger: { grade: 1, text: '只需十字交叉食指中指，千军万马般的影分身瞬间铺满战场' },
      cost: { grade: 2, text: '当了领袖后反而要每天面对堆成山的文件，最想偷溜去吃一碗加叉烧的味增拉面' },
      boost: { grade: 3, text: '「九尾共鸣」：恒定续航直接击穿量表，绝境中仍能向全军共享金色护盾' },
      phenomenon: { grade: 3, text: '炽热如朝阳般的金色气焰披覆全身，脚下风压卷起漫天木叶' },
      story: '从独自坐在秋千上的孤单少年，到被整座村子高高抛起的英雄，你从未食言。',
      scene: '持久团战 / 羁绊感化',
      weakness: '太重情义，永远不肯放弃拉回迷途的旧友',
      verdict: '「恒定续航 ∞破格！附带极其可怕的嘴遁感化隐藏特效。」',
    },
    {
      id: 'saitama',
      aliases: ['埼玉', '琦玉', 'saitama', '一拳超人', 'one punch man', 'onepunchman'],
      name: '埼玉',
      race: '人类',
      trait: '反光光头与白披风',
      realm: '人间',
      job: '兴趣使然的英雄',
      wakePlace: '日本 东京 秋叶原后巷',
      aspect: 'axiom',
      tier: 5,
      rarityId: 'EX',
      title: '一拳终结者',
      powerName: '认真一拳',
      powerDesc: '每天坚持 100 个俯卧撑、100 个仰卧起坐、100 个深蹲与 10 公里长跑后彻底打破了生物限制器——无论宇宙霸主还是神明，统统只需普通一拳。',
      powerNote: '我只是个兴趣使然的英雄罢了。',
      stats: '997942',
      trigger: { grade: 1, text: '抬手挥拳即可，没有任何花哨前摇与招式吟唱' },
      cost: { grade: 3, text: '变强的代价是掉光了全部头发，以及从此再也感受不到一场旗鼓相当的热血激战' },
      boost: { grade: 3, text: '「限制器粉碎」：破坏力、迅捷与耐久全部无视逻辑上限，越强越觉得无聊' },
      phenomenon: { grade: 3, text: '拳风所过之处，横跨半颗星球的厚重云层被笔直劈成两半' },
      story: '三年前救下那个下巴裂开的男孩之后，你开始了那套朴实无华却惊天动地的特训。',
      scene: '秒杀一切 / 赶超市特卖',
      weakness: '永远打不中那只飞在眼前的蚊子，也怕错过周六超市半价日',
      verdict: '「观测仪当场冒烟报废——请绝对不要弄丢他的超市打折券。」',
    },
    {
      id: 'jotaro',
      aliases: ['空条承太郎', '承太郎', 'jotaro', 'kujo jotaro', 'jotaro kujo'],
      name: '空条承太郎',
      race: '人类（替身使者）',
      trait: '帽檐与金链制服',
      realm: '人间',
      job: '海洋学博士',
      wakePlace: '日本 东京 新宿深夜拉面巷',
      aspect: 'chrono',
      tier: 4,
      rarityId: 'UR',
      title: '白金星辰',
      powerName: '白金之星 · 世界',
      powerDesc: '召唤近距离力量型紫色替身，具备徒手接子弹的极致精密与疾风骤雨般的超高速连打，更能令整片世界的时间彻底停滞整整五秒。',
      powerNote: '呀咧呀咧打ぜ（真是够了）。',
      stats: '773475',
      trigger: { grade: 1, text: '压低帽檐伸出食指指向对手，白金之星瞬间现身轰出欧拉连打' },
      cost: { grade: 2, text: '连续停止时间会对心脏造成剧烈负荷，且总忍不住嘴硬把温柔藏在沉默里' },
      boost: { grade: 2, text: '「精密无双」：精密维度突破极限，能在子弹贴近眉心一毫米时稳稳夹住' },
      phenomenon: { grade: 3, text: '时间停滞刹那世界褪作反色负片，唯有星光般的紫色虚影在你身后浮现' },
      story: '为了拯救病倒的母亲，你与五位同伴踏上了跨越五十天、直抵开罗的星尘远征。',
      scene: '近身无敌 / 时停反杀',
      weakness: '替身射程仅两米左右，面对超远距离暗算需巧妙拉近身位',
      verdict: '「精密 ∞破格！遇到他时千万别问他的帽子和头发是怎么连在一起的。」',
    },
    {
      id: 'harry',
      aliases: ['harry potter', 'harrypotter', '哈利波特', '哈利·波特', '哈利'],
      name: 'Harry Potter',
      race: '人类（巫师）',
      trait: '额头闪电疤与红金围巾',
      realm: '无尽阁楼',
      job: '巫师 / 傲罗',
      wakePlace: '英国 伦敦 国王十字车站九号半站台外',
      aspect: 'resonance',
      tier: 3,
      rarityId: 'SSR',
      title: '大难不死的男孩',
      powerName: '冬青木魔杖与守护神',
      powerDesc: '挥动凤凰尾羽杖芯的冬青木魔杖，以「除你武器」击飞一切敌刃，更能在漫天寒意中召唤银白牡鹿守护神，照亮最深的黑夜与绝望。',
      powerNote: 'Happiness can be found, even in the darkest of times.',
      stats: '445455',
      trigger: { grade: 2, text: '必须握着魔杖并在心底唤起一段最纯粹的快乐记忆，银白守护神方能成型' },
      cost: { grade: 2, text: '每逢黑暗逼近，额头的闪电旧疤便会隐隐灼痛，提醒着宿命从未远去' },
      boost: { grade: 2, text: '「古老守护」：来自母亲的爱之保护仍在血脉深处回响，免疫多数即死黑魔法' },
      phenomenon: { grade: 2, text: '杖尖迸出耀眼银雾，一头发光的雄鹿跃过夜空踏碎所有寒霜与阴影' },
      story: '十一岁生日的暴雨夜里，那封迟到许久的绿墨水羊皮纸信终于敲响了木门。',
      scene: '魔法对决 / 驱散绝望',
      weakness: '如果没戴眼镜又弄丢了魔杖，战斗力会瞬间大打折扣',
      verdict: '「最温柔也最耀眼的魔杖，永远只为守护身边之人而挥动。」',
    },
    {
      id: 'tanjiro',
      aliases: ['灶门炭治郎', '炭治郎', 'tanjiro', 'kamado tanjiro', 'tanjiro kamado'],
      name: '灶门炭治郎',
      race: '人类',
      trait: '绿黑市松羽织与花札耳饰',
      realm: '糖霜镇',
      job: '卖炭少年 / 剑士',
      wakePlace: '日本 札幌 雪夜拉面街',
      aspect: 'ember',
      tier: 3,
      rarityId: 'SSR',
      title: '赫灼之刃',
      powerName: '水之呼吸与火之神神乐',
      powerDesc: '凭超凡嗅觉捕捉敌人的破绽之线「隙之线」，日轮刀在沧海怒涛与烈日圆舞间无缝切换，斩断恶鬼之颈亦悲悯其生前残梦。',
      powerNote: '为了不再让任何人失去重要之人，我会挥剑至天明。',
      stats: '563555',
      trigger: { grade: 2, text: '需调整全集中呼吸节奏，于吸气吐纳之间将全身心燃至炽热' },
      cost: { grade: 2, text: '连续施展火之神神乐会令肺腑如遭火灼、肌肉濒临撕裂，却绝不松开刀柄' },
      boost: { grade: 2, text: '「通透世界」：看穿对手筋肉血流与气机流转，在千钧一发间斩中唯一破绽' },
      phenomenon: { grade: 2, text: '刀锋所过之处既浮现浮世绘般的蔚蓝海浪，又迸裂出炽金烈阳火环' },
      story: '那个大雪封山的清晨改变了你的全部人生，从此背着木箱踏上了寻回妹妹人性的漫长旅途。',
      scene: '近战剑技 / 洞察破绽',
      weakness: '过于温柔善良，但额头硬度堪称人间奇迹',
      verdict: '「拥有全观测站最清澈气息与最坚硬额头的少年剑士。」',
    },
    {
      id: 'edward',
      aliases: ['爱德华', '爱德华·艾尔利克', '爱德华艾尔利克', 'edward', 'edward elric', '钢之炼金术师'],
      name: 'Edward Elric',
      race: '人类（炼金术师）',
      trait: '红风衣与机械铠',
      realm: '钟摆发条街',
      job: '国家炼金术师',
      wakePlace: '德国 慕尼黑 玛丽亚广场钟楼下',
      aspect: 'gear',
      tier: 3,
      rarityId: 'SSR',
      title: '钢之炼金术师',
      powerName: '无阵炼成',
      powerDesc: '无需绘制繁琐炼成阵，只需双手合十便能遵循等价交换原则瞬间理解、分解并重构大地、钢铁与一切物质，连右臂机械铠也能瞬时化作利刃。',
      powerNote: '不伴随着痛楚的教训是毫无意义的。',
      stats: '544475',
      trigger: { grade: 1, text: '双手合十触地或触物即可瞬发炼成，脑中自成真理之门' },
      cost: { grade: 3, text: '一切炼成皆受制于铁一般的等价交换——想获得什么，就必须付出同等代价' },
      boost: { grade: 2, text: '「真理见闻」：构筑结构极其精密，瞬间将废墟化为城墙、巨矛或精密机关' },
      phenomenon: { grade: 2, text: '合掌触地瞬间迸发出刺目的蔚蓝炼成电光，大地如积木般轰然重组' },
      story: '在雪夜里踏过真理之门后，你背着装满愧疚与决心的行囊，只为找回弟弟原本的身体。',
      scene: '地形重构 / 临场巧战',
      weakness: '极度讨厌喝牛奶，且绝对不要在他面前提「豆丁」两个字！',
      verdict: '「把双手合十变成奇迹的少年，记住：千万别嘲笑他的身高。」',
    },
    {
      id: 'denji',
      aliases: ['电次', '淀治', 'denji'],
      name: '电次',
      race: '恶魔混血',
      trait: '胸口拉环与尖牙',
      realm: '铁幕霓虹',
      job: '公安对魔特异课',
      wakePlace: '日本 东京 涩谷',
      aspect: 'ember',
      tier: 3,
      rarityId: 'SR',
      title: '链锯狂徒',
      powerName: '链锯引擎心脏',
      powerDesc: '拉动胸口引擎拉环，头颅与双臂轰然弹出高速旋转的猩红链锯，只要还有血液与想过普通生活的朴素执念，就能无数次重新发动引擎撕碎强敌！',
      powerNote: '我只是想吃涂满果酱的面包，再睡个安稳觉而已。',
      stats: '563635',
      trigger: { grade: 2, text: '必须狠狠拉动胸口垂下的金属拉环，引擎轰鸣方可变形' },
      cost: { grade: 2, text: '失血过多会导致链锯熄火，急需补充血液或一顿热腾腾的吐司大餐' },
      boost: { grade: 2, text: '「不死引擎」：哪怕被斩成数段，只要有人替你再拉一次拉环便能满血复活' },
      phenomenon: { grade: 2, text: '拉环一扯，空气里炸开震耳欲聋的二冲程引擎轰鸣与漫天火花' },
      story: '在那个阴冷的废弃仓库里，你最好的小狗朋友把自己的心脏托付给了你。',
      scene: '以伤换伤 / 乱战收割',
      weakness: '思维极其跳跃不按常理出牌，偶尔会因此反过来坑死聪明的对手',
      verdict: '「愿望朴素到让人心酸，打起架来却疯到连恶魔都害怕。」',
    },
    {
      id: 'saiki',
      aliases: ['齐木楠雄', 'saiki', 'saiki kusuo', 'kusuo saiki', '齐神'],
      name: '齐木楠雄',
      race: '人类（超能力者）',
      trait: '粉发绿眼镜与抑制器',
      realm: '人间',
      job: '普通高中生（自称）',
      wakePlace: '日本 东京',
      aspect: 'dream',
      tier: 5,
      rarityId: 'EX',
      title: '隐世神明',
      powerName: '全能超能力',
      powerDesc: '心灵感应、瞬间移动、念动力、石化视线、时间倒流乃至把全人类头发颜色常识一并改写——几乎无所不能，但他毕生唯一的梦想只是安静吃一口咖啡果冻。',
      powerNote: '呀咧呀咧，我只是想平平淡淡吃一口咖啡果冻。',
      stats: '989886',
      trigger: { grade: 1, text: '哪怕戴着双抑制器，日常随手泄出的一缕念力依然足以掀翻大楼' },
      cost: { grade: 2, text: '二十四小时被迫听见百米内所有人的内心碎碎念，再也享受不到看悬疑片不被剧透的快乐' },
      boost: { grade: 3, text: '「拔除抑制器」：一旦取下头顶粉色天线，破坏力与影响范围直接突破星辰刻度' },
      phenomenon: { grade: 1, text: '外表波澜不惊面无表情，四周却早已在零点一秒内被他悄悄修复如初' },
      story: '出生两周便学会漂浮在半空走路的你，从小就立志当一个最不起眼的普通人。',
      scene: '全知全能 / 低调避事',
      weakness: '无法读懂彻底不带脑子思考的笨蛋，且极度害怕蟑螂',
      verdict: '「全库最想隐藏实力、却连隐藏本身都强得离谱的粉色少年。」',
    },
    {
      id: 'lelouch',
      aliases: ['鲁路修', 'lelouch', 'zero', '鲁路修·兰佩路基', '鲁鲁修'],
      name: '鲁路修',
      race: '人类',
      trait: '左眼绯红印记',
      realm: '钟摆发条街',
      job: '执棋者',
      wakePlace: '英国 伦敦 贝克街街角',
      aspect: 'axiom',
      tier: 4,
      rarityId: 'UR',
      title: '零之镇魂',
      powerName: '绝对遵守之力',
      powerDesc: '只需与目标四目相对，便能向对方下达一次不可抗拒的绝对敕令；辅以视整个世界为棋盘的恐怖智谋，一介学生亦能亲手颠覆庞大帝国。',
      powerNote: '错的不是我，而是这个世界。',
      stats: '235585',
      trigger: { grade: 2, text: '必须与目标直接对视双眼，且同一个人一生只能生效一次' },
      cost: { grade: 3, text: '力量失控后左眼再也无法关闭，一次无心的玩笑也可能酿成无法挽回的悲剧' },
      boost: { grade: 2, text: '「王之棋局」：精密布局与反算能力抵达巅峰，总能在绝境中翻出最后一张底牌' },
      phenomenon: { grade: 2, text: '左眼绽开一道飞鸟般的绯红光纹，对方瞳孔随即泛起猩红涟漪' },
      story: '在硝烟弥漫的旧街区废墟中，绿发少女与你签下了那份名为「王之力」的孤独契约。',
      scene: '心理博弈 / 幕后执棋',
      weakness: '体能相当普通，跑完八百米就会气喘吁吁',
      verdict: '「精密 ∞破格！和他下棋或对话时，请务必避免直视他的左眼。」',
    },
    {
      id: 'shinji',
      aliases: ['碇真嗣', 'shinji', 'shinji ikari', 'ikari shinji', '真嗣'],
      name: '碇真嗣',
      race: '人类（适格者）',
      trait: '随身听与白衬衫',
      realm: '雨伞巷',
      job: '初号机驾驶员',
      wakePlace: '日本 镰仓 海边平交道',
      aspect: 'axiom',
      tier: 4,
      rarityId: 'UR',
      title: '第三适格者',
      powerName: '绝对恐怖领域',
      powerDesc: '展开肉眼可见的橙金八角形心之壁（A.T. Field）隔绝一切炮火与物理侵蚀；当情绪突破临界、同步率超越 400% 时，可唤醒足以引发天地剧变的紫绿巨神。',
      powerNote: '不能逃避，不能逃避，不能逃避。',
      stats: '866758',
      trigger: { grade: 3, text: '越是在绝望、自我怀疑与想保护他人的撕裂情绪中，同步率越会诡异飙升' },
      cost: { grade: 3, text: '每一场胜利都会让内心更深地畏惧与人触碰，只能在单曲循环的磁带声里独自蜷缩' },
      boost: { grade: 3, text: '「400% 暴走觉醒」：无视能源耗尽，以近乎神明的姿态强行改写战场因果' },
      phenomenon: { grade: 3, text: '半空层层展开数道澄澈的橙色八角光膜，耳畔隐约响起悠远的蝉鸣与大提琴声' },
      story: '接到父亲寄来的那封只有寥寥数语的信后，你在盛夏蝉鸣中走进了那座地下都市。',
      scene: '绝对防御 / 暴走破局',
      weakness: '情绪起伏极大，极度渴望一句真诚的肯定',
      verdict: '「心之壁既保护了他，也把他困在了最安静的角落里。」',
    },
    {
      id: '2b',
      aliases: ['2b', 'yorha 2b', '寄叶二号b型', '2b小姐姐'],
      name: 'YoRHa No.2 Type B',
      race: '仿生机器人',
      trait: '银发黑眼罩与唇边痣',
      realm: '铁幕霓虹',
      job: '执行官',
      wakePlace: '废墟都市',
      aspect: 'gear',
      tier: 3,
      rarityId: 'SSR',
      title: '纯白契约',
      powerName: '黑盒共振与辅助机',
      powerDesc: '双手挥动白之契约与白之约定太刀，以超越人类的优雅精密剑舞切裂机械军团，浮游辅助机同步倾泻激光弹幕，核心深处封存着循环无数次的温柔记忆。',
      powerNote: '一切存在皆是为了终结而设计。',
      stats: '674574',
      trigger: { grade: 1, text: '精密战斗芯片实时推演弹道，完美闪避瞬间即可衔接反击剑光' },
      cost: { grade: 3, text: '情感是被条例禁止的奢望——可偏偏每一次重启，你都会在废墟里重新记起那份痛楚' },
      boost: { grade: 2, text: '「完美回避超频」：极限闪避刹那触发短暂残影加速，剑刃攻势无缝衔接' },
      phenomenon: { grade: 2, text: '银白刀光划破灰蒙废墟，身旁浮游辅助机垂下一道淡蓝扫描光束' },
      story: '从轨道基地坠入寂静废墟城市的那一刻起，你在漫天白花与锈铁之间执行着没有尽头的任务。',
      scene: '高速剑舞 / 精准清场',
      weakness: '黑盒核心过载自爆虽威力惊人，却会令自身机体受损',
      verdict: '「冰冷的战斗型号外壳下，藏着全手记最让人心碎的一段温柔。」',
    },
    {
      id: 'strange',
      aliases: ['doctor strange', '奇异博士', 'stephen strange', '史蒂芬斯特兰奇', '斯特兰奇', 'dr strange'],
      name: 'Doctor Strange',
      race: '人类（至尊法师）',
      trait: '鬓角银丝与浮空红斗篷',
      realm: '无尽阁楼',
      job: '圣殿守护者',
      wakePlace: '美国 纽约 曼哈顿旧地铁站',
      aspect: 'chrono',
      tier: 4,
      rarityId: 'UR',
      title: '至尊法师',
      powerName: '卡玛泰姬秘术',
      powerDesc: '双手划出火星四溅的金色悬戒传送门直通多元宇宙，挥手展开万花筒般的镜像维度，并借绿光时间之眼在 14,000,605 种未来中寻出唯一生机。',
      powerNote: '多玛姆，我是来谈条件的。',
      stats: '557685',
      trigger: { grade: 2, text: '需以双手结出精密秘术印记，浮空魔斗篷则常在关键时刻自作主张出手相助' },
      cost: { grade: 3, text: '篡改时间与窥探千万种结局的账单终会清算，有些遗憾即便身为至尊法师也无法挽回' },
      boost: { grade: 3, text: '「镜像空间」：将整片战场拖入折叠的几何万花筒，丝毫不伤现实世界一砖一瓦' },
      phenomenon: { grade: 3, text: '双腕浮现精密旋转的金色曼陀罗法环，整座城市的摩天楼如折纸般翻转重叠' },
      story: '双手颤抖着失去手术刀的那一年，你在喜马拉雅山麓推开了另一扇通往宇宙的大门。',
      scene: '跨维控场 / 时间博弈',
      weakness: '物理身躯依旧是凡人，被限制双手结印时施法难度陡增',
      verdict: '「精密 ∞破格！顺带一提，他身上那件红斗篷很有自己的脾气。」',
    },
    {
      id: 'sherlock',
      aliases: ['sherlock', 'sherlock holmes', '福尔摩斯', '夏洛克', '夏洛克福尔摩斯', '夏洛克·福尔摩斯'],
      name: 'Sherlock Holmes',
      race: '人类',
      trait: '猎鹿帽与烟斗',
      realm: '雾港',
      job: '警探 / 咨询侦探',
      wakePlace: '英国 伦敦 贝克街街角',
      aspect: 'axiom',
      tier: 3,
      rarityId: 'SSR',
      title: '贝克街之脑',
      powerName: '演绎法与思维宫殿',
      powerDesc: '只需瞥一眼对方袖口泥点与鞋跟磨损，三秒内即可完整还原其过去七十二小时的经历；脑海深处矗立着永不遗忘的宏伟思维宫殿，一切谜案无所遁形。',
      powerNote: '当你排除了所有不可能，剩下的无论多么不可思议，都必是真相。',
      stats: '132473',
      trigger: { grade: 1, text: '只要案情足够离奇棘手，大脑便会以超越常人十倍的速度飞速运转' },
      cost: { grade: 2, text: '没有案件可破时会陷入极度无聊，只能靠拉小提琴和对着客厅墙壁发呆打发雾夜' },
      boost: { grade: 3, text: '「纤毫毕现」：精密洞察突破量表，世间没有他拆不穿的伪装与谎言' },
      phenomenon: { grade: 1, text: '空气里飘过一丝淡雅的烟草与旧报纸气息，视野中无数线索如丝线般瞬间串联' },
      story: '在伦敦终年不散的浓雾里，贝克街 221B 的壁炉永远为最离奇的委托燃着微光。',
      scene: '侦探破案 / 拆穿骗局',
      weakness: '对天文学与日常生活常识毫无兴趣，也常常忘了吃晚饭',
      verdict: '「精密 ∞破格！请记住，在他面前撒谎就像在阳光下藏影子。」',
    },
    {
      id: 'link',
      aliases: ['link', '林克', '海拉鲁勇者', '塞尔达'],
      name: 'Link',
      race: '精灵',
      trait: '绿帽尖耳与驱魔之剑',
      realm: '萤火树海',
      job: '退休勇者',
      wakePlace: '精灵山丘',
      aspect: 'chrono',
      tier: 4,
      rarityId: 'SSR',
      title: '荒野之息',
      powerName: '林克时间与希卡之石',
      powerDesc: '极限侧跳或凌空拉弓的刹那世界骤然放缓十倍，箭矢连发如暴雨倾泻；更能随手用磁力、制冰、时间锁与究极手把满地木板和零件拼成匪夷所思的载具！',
      powerNote: '……（沉默地点了点头，顺手把滑翔伞展开。）',
      stats: '664575',
      trigger: { grade: 1, text: '只要手里握着武器、锅盖或一根树枝，极限闪避即可触发林克时间' },
      cost: { grade: 1, text: '几乎从不开口说话，且看见陶罐、草丛和可疑的石头圈就忍不住想上去砸一下或搬起来' },
      boost: { grade: 2, text: '「究极拼装」：能用最离谱的木板与风扇拼出连古代学者都看呆的空中堡垒' },
      phenomenon: { grade: 2, text: '完美闪避瞬间万物变慢，风掠过翠绿草原，远方响起清脆钢琴单音' },
      story: '沉睡百年醒来走出洞窟的那一刻，整片广袤辽阔的草原与远方城堡尽收眼底。',
      scene: '全能冒险 / 极致操作',
      weakness: '心爱的武器挥不了几下就会耐久归零啪地碎掉',
      verdict: '「观测站忠告：如果他开始在路边收集石头和木板，建议先退后五十米。」',
    },
    {
      id: 'littleprince',
      aliases: ['小王子', 'the little prince', 'little prince', 'le petit prince'],
      name: '小王子',
      race: '星裔',
      trait: '飘扬的金色长围巾',
      realm: '玻璃花房',
      job: '玫瑰守护者',
      wakePlace: 'B-612 小行星',
      aspect: 'dream',
      tier: 3,
      rarityId: 'SSR',
      title: '星辰旅人',
      powerName: '驯养与星光回响',
      powerDesc: '拥有让狐狸、带刺玫瑰与夜空里五亿颗星星只对你一人敞开心扉的温柔奇迹；所到之处，大人们遗忘已久的童心与星空都会悄悄苏醒。',
      powerNote: '真正重要的东西，用眼睛是看不见的，要用心去寻找。',
      stats: '026654',
      trigger: { grade: 1, text: '只要怀着清澈的好奇心认真发问，万物都会对你吐露最温柔的秘密' },
      cost: { grade: 3, text: '一旦与某朵玫瑰或某只狐狸建立了羁绊，就必须承担起流泪与牵挂的风险' },
      boost: { grade: 3, text: '「五亿星铃」：域界延伸至整片夜空，无论相隔多少光年，抬头皆能听见彼此的笑声' },
      phenomenon: { grade: 3, text: '金色围巾在沙漠晚风中轻轻扬起，漫天繁星同时像五亿只小铃铛般柔和闪烁' },
      story: '离开有三座小火山的 B-612 星球后，你在撒哈拉沙漠遇见了一位正在修飞机的飞行员。',
      scene: '治愈人心 / 跨星守望',
      weakness: '完全没有攻击性，却总能问出让大人们哑口无言的问题',
      verdict: '「域界 ∞破格——那不是毁灭的疆域，而是整片夜空里所有愿意为你发笑的星星。」',
    },
    {
      id: 'geralt',
      aliases: ['geralt', '杰洛特', '白狼', '猎魔人', 'witcher', '利维亚的杰洛特'],
      name: 'Geralt',
      race: '人类（猎魔人）',
      trait: '白发猫瞳与面部刀疤',
      realm: '双月牧原',
      job: '赏金猎人',
      wakePlace: '波兰 凯尔·莫罕',
      aspect: 'ember',
      tier: 3,
      rarityId: 'SSR',
      title: '利维亚的白狼',
      powerName: '猎魔人五法印',
      powerDesc: '背负银剑斩妖、钢剑诛恶，随手掐出伊格尼烈焰、阿尔德冲击、昆恩护盾、亚登陷阱与亚克西魅惑五道法印，外加牌桌上一局永不推辞的昆特牌。',
      powerNote: '恶就是恶，不分大小……不过，先来一局昆特牌吧。',
      stats: '553564',
      trigger: { grade: 1, text: '剑术与法印无缝衔接，胸口狼头徽章会在魔物靠近前剧烈震颤预警' },
      cost: { grade: 2, text: '总被迫在两难的灰色抉择里背负骂名，且极其讨厌任何形式的空间传送门' },
      boost: { grade: 2, text: '「魔药耐受」：饮下剧毒炼金魔药后夜视、力量与自愈全面飙升' },
      phenomenon: { grade: 2, text: '掌心闪过一道橘红三角法印火星，胸前银质狼徽发出清脆低鸣' },
      story: '历经青草试炼失去发色、换来金色猫瞳之后，你牵着名为萝卜的爱马行遍北方大陆。',
      scene: '怪物狩猎 / 牌桌决胜',
      weakness: '极其晕传送门，且哪怕世界末日降临也愿意停下来打一盘昆特牌',
      verdict: '「嘴上说着绝不插手麻烦，最后却总是默默拔出银剑的温柔白狼。」',
    },
    {
      id: 'cyberv',
      aliases: ['v', '夜之城v', '赛博朋克v', 'cyberpunk v', 'valerie', 'vincent'],
      name: 'V',
      race: '仿生机器人',
      trait: '发光义眼与武侍夹克',
      realm: '铁幕霓虹',
      job: '雇佣兵',
      wakePlace: '美国 加利福尼亚 夜之城',
      aspect: 'volt',
      tier: 4,
      rarityId: 'UR',
      title: '来生传奇',
      powerName: '斯安威斯坦 · 义体超频',
      powerDesc: '启动脊椎军用神经加速义体，霓虹雨夜的时间骤降至十分之一，伴随七彩残影穿梭密集弹幕，并可隔空向整条街区的电子眼与武装注入快速破解协议。',
      powerNote: '是默默无闻地老死，还是名扬天下地燃尽？',
      stats: '674374',
      trigger: { grade: 1, text: '脊椎神经脉冲一瞬激活，整个霓虹街区立刻陷入缓慢凝滞' },
      cost: { grade: 3, text: '脑海里刻着一块不断改写记忆的生物芯片，每一天都在与倒计时赛跑' },
      boost: { grade: 2, text: '「军用级超频」：迅捷维度直接击穿量表，连飞射的霰弹都在你身侧静止' },
      phenomenon: { grade: 2, text: '身后拉出一长串翡翠与琥珀色的残像幻影，雨滴悬停在发光夹克领口之外' },
      story: '在那场改写命运的绀碧大厦委托之后，你的名字注定要留在夜之城来生酒吧的酒单上。',
      scene: '高速潜杀 / 赛博骇入',
      weakness: '过度堆叠军用义体会带来剧烈的神经负荷与芯片排异',
      verdict: '「迅捷 ∞破格！愿来生酒吧永远有一杯以他命名的特调。」',
    },
    {
      id: 'wukong',
      aliases: ['齐天大圣', '美猴王', '孙行者', '大圣', '猴哥', '天命人', 'wukong', 'sun wukong', 'monkey king'],
      name: '齐天大圣',
      race: '灵明石猴',
      trait: '金箍与火眼金睛',
      realm: '花果山',
      job: '斗战胜佛 / 齐天大圣',
      wakePlace: '花果山 水帘洞外',
      aspect: 'ember',
      tier: 5,
      rarityId: 'EX',
      title: '齐天大圣',
      powerName: '七十二变与如意金箍棒',
      powerDesc: '耳中藏有一万三千五百斤如意金箍棒，大可擎天、小可绣花；通晓七十二般变化与火眼金睛，拔毫毛化三千身外身，一朵筋斗云翻越十万八千里！',
      powerNote: '踏南天，碎凌霄，若一去不回，便一去不回。',
      stats: '998979',
      trigger: { grade: 1, text: '吹一口仙气即可千变万化，金箍棒随心大小如意' },
      cost: { grade: 3, text: '头上金箍曾锁住桀骜少年气，可山风吹过花果山时，眼里仍有不肯低头的光' },
      boost: { grade: 3, text: '「金刚不坏」：八卦炉中炼就铜头铁臂，破坏、迅捷、恒定与蜕变四维齐破格' },
      phenomenon: { grade: 3, text: '漫天金霞破开厚云，一根金柱直插苍穹，耳畔似有山涧长啸与锁链崩裂之声' },
      story: '自东胜神洲那块汲取日月精华的仙石崩裂而出，你便注定不肯向任何座次低头。',
      scene: '大闹天宫 / 破局翻天',
      weakness: '听不得紧箍咒，且见不得人间不平事',
      verdict: '「四维 ∞破格！观测站已把凌霄殿穹顶提前买了保险。」',
    },
    {
      id: 'luoji',
      aliases: ['罗辑', '执剑人', '面壁者', 'luo ji', 'luoji', 'swordholder'],
      name: '罗辑',
      race: '人类',
      trait: '手握引力波威慑开关',
      realm: '人间',
      job: '面壁者 / 执剑人',
      wakePlace: '中国 北京 雪地冰湖',
      aspect: 'axiom',
      tier: 5,
      rarityId: 'EX',
      title: '宇宙执剑人',
      powerName: '黑暗森林威慑',
      powerDesc: '以一己凡人之躯直面整个外星文明舰队，借宇宙社会学公理建立同归于尽的黑暗森林广播威慑——只要手指不离开关，整颗地球便得半世纪安宁。',
      powerNote: '我对三体世界说话。',
      stats: '919984',
      trigger: { grade: 2, text: '只需在漆黑孤寂的地下掩体里独自凝视墙壁与开关，便能锁死两个文明的命运' },
      cost: { grade: 3, text: '五十四年孤身面壁枯坐，人间欢笑与岁月皆与你无关，却还要背负世人不解的目光' },
      boost: { grade: 3, text: '「绝对威慑度 100%」：纵使对手拥有水滴与光粒，也不敢在你眼皮底下越雷池半步' },
      phenomenon: { grade: 3, text: '无声的引力波穿透百光年深空，漫天星辰在那一瞬仿佛全都屏住了呼吸' },
      story: '在那个飘雪的午后跌入冰湖又爬起之后，你终于读懂了宇宙深处最冰冷的法则。',
      scene: '文明博弈 / 终极制衡',
      weakness: '肉体仍是会老去的凡人，终有一天要把手中的剑交出去',
      verdict: '「零武力值却拥有 ∞破格 级威慑——真正的力量，是替整颗星球守住黑夜。」',
    },
    {
      id: 'doraemon',
      aliases: ['哆啦a梦', '哆啦A梦', '机器猫', '小叮当', '蓝胖子', 'doraemon'],
      name: '哆啦A梦',
      race: '仿生机器人',
      trait: '蓝白圆脸与金铃铛',
      realm: '人间',
      job: '22世纪育儿型猫型机器人',
      wakePlace: '日本 东京 练马区 抽屉里',
      aspect: 'void',
      tier: 5,
      rarityId: 'EX',
      title: '未来挚友',
      powerName: '四次元百宝袋',
      powerDesc: '腹前白色口袋连着无限容积的四次元空间，藏有任意门、竹蜻蜓、时光机、如果电话亭等数千件跨时代未来道具，连世界规则都能轻轻改写。',
      powerNote: '只要不放弃，口袋里总还有一件笨拙却温柔的道具。',
      stats: '759879',
      trigger: { grade: 1, text: '伸进四次元口袋即可掏出应对任何奇遇的未来道具（紧急时可能会先掏出洗脸盆）' },
      cost: { grade: 2, text: '一看见老鼠就会吓到原地起飞并差点掏出地球破坏炸弹，且毫无抵抗力拒绝铜锣烧' },
      boost: { grade: 3, text: '「如果电话亭」：一句天马行空的愿望即可将整颗星球切换进平行假想世界' },
      phenomenon: { grade: 2, text: '伴随清脆的像素叮当音效，口袋里跃出柔和暖光与各种令人会心一笑的奇妙道具' },
      story: '从书桌抽屉里探出蓝色圆脑袋的那一天，一个平凡少年的漫长暑假便彻底变了样。',
      scene: '奇遇冒险 / 温柔救场',
      weakness: '极其害怕老鼠，且急起来常常在口袋里翻错东西',
      verdict: '「论规则上限甚至凌驾诸多神明——幸好他只用来陪朋友度过童年。」',
    },
    {
      id: 'pikachu',
      aliases: ['皮卡丘', 'pikachu', '皮神', '比卡超'],
      name: '皮卡丘',
      race: '宝可梦（电鼠）',
      trait: '黑尖黄耳与红色电颊',
      realm: '风铃谷',
      job: '旅途搭档',
      wakePlace: '关都地区 真新镇',
      aspect: 'volt',
      tier: 3,
      rarityId: 'SSR',
      title: '真新镇雷光',
      powerName: '十万伏特',
      powerDesc: '双颊赤红电囊瞬间蓄满高纯度金色电弧，可释放电光一闪高速突袭、金属光泽铁尾与轰鸣苍穹的十万伏特乃至千万伏特神雷！',
      powerNote: '皮卡、皮卡丘！（就算不想进精灵球，也会一直走在你脚边。）',
      stats: '664554',
      trigger: { grade: 1, text: '双颊迸出噼啪金花即可瞬发十万伏特，开心或生气时都会自动漏电' },
      cost: { grade: 1, text: '偶尔会不小心把同伴的自行车电成焦炭，且对番茄酱毫无抵抗力' },
      boost: { grade: 2, text: '「羁绊超频」：与信赖的伙伴并肩陷入绝境时，能劈出足以击败神兽的彩虹雷霆' },
      phenomenon: { grade: 2, text: '明黄色的温暖电弧绕身跳跃，空气里飘来阵阵清新雨后臭氧气息' },
      story: '在那个雷雨交加的出发清晨，你纵身跃向天空的烈雀群，从此拥有了一辈子的搭档。',
      scene: '高速突袭 / 逆属性翻盘',
      weakness: '地面系绝缘体，以及摆在眼前的一整瓶番茄酱',
      verdict: '「演艺界最强的电气鼠——请勿以常理推算它的真实等级！」',
    },
    {
      id: 'frieren',
      aliases: ['芙莉莲', 'frieren', '葬送的芙莉莲'],
      name: '芙莉莲',
      race: '精灵',
      trait: '银白双马尾与精灵尖耳',
      realm: '翡翠林海',
      job: '大魔法使',
      wakePlace: '北方高原 勇者旅途终点',
      aspect: 'axiom',
      tier: 4,
      rarityId: 'UR',
      title: '葬送之魔法使',
      powerName: '千年魔力压制与收集魔法',
      powerDesc: '将堪比海洋的千年魔力终生压制在微弱表象之下令魔族轻敌陨落；既掌握毁灭性的杀人魔法与绝境黑洞，也执着收集变出花田与甜葡萄的民间小魔法。',
      powerNote: '要是当时能多了解人类一点就好了。',
      stats: '757875',
      trigger: { grade: 1, text: '表面看似平平无奇，解除魔力限制的瞬间整片大地都会在庞大威压下轻颤' },
      cost: { grade: 3, text: '精灵的时间太漫长，长到身旁的同伴一个个老去告别，你才刚刚学会想念' },
      boost: { grade: 3, text: '「千年积淀」：恒定与精密登峰造极，再古老的结界也能耐心解析击破' },
      phenomenon: { grade: 2, text: '微风拂过苍蓝花田，空气中安静浮现淡白与金蓝交织的古老术式光环' },
      story: '在辛美尔的葬礼上第一次落下迟到的眼泪之后，你踏上了重走十年前勇者之路的旅程。',
      scene: '魔力碾压 / 漫长旅途',
      weakness: '早上起不来床，且看到 99% 是宝箱怪的宝箱依然会忍不住把头伸进去',
      verdict: '「恒定 ∞破格！顺便提醒：请帮她把卡在宝箱怪里的双脚拉出来。」',
    },
    {
      id: 'levi',
      aliases: ['利威尔', '兵长', '利威尔兵长', '利威尔·阿克曼', 'levi', 'levi ackerman'],
      name: '利威尔',
      race: '人类（阿克曼）',
      trait: '中分黑发与白领巾',
      realm: '人间',
      job: '调查兵团兵长',
      wakePlace: '帕拉迪岛 地下街',
      aspect: 'gear',
      tier: 3,
      rarityId: 'SSR',
      title: '人类最强士兵',
      powerName: '立体机动与阿克曼斩击',
      powerDesc: '依托钢索与高压瓦斯在建筑与森林间化作肉眼难追的疾风陀螺，刀锋在零点一秒内精准削落巨人后颈，将血脉里积淀的百年战斗直觉发挥至极致。',
      powerNote: '不要做让自己后悔的选择——尽管谁也不知道结果。',
      stats: '573573',
      trigger: { grade: 1, text: '无需犹豫，反手握刀跃入半空即可进入绝对冷静的狩猎节奏' },
      cost: { grade: 3, text: '身为人类的最强利刃，注定要一次次亲手送走并肩浴血的同伴并独自活到最后' },
      boost: { grade: 3, text: '「陀螺连斩」：迅捷与精密双双触及破格，令体型数十倍于己的巨兽瞬间瓦解' },
      phenomenon: { grade: 2, text: '双刃高速交错溅起苍白蒸汽与凌厉弧光，落地时连袖口都不愿沾上一粒灰尘' },
      story: '走出不见天日的地下街、接过那披着自由之翼的绿斗篷时，你便成了人类最后的脊梁。',
      scene: '以小博大 / 绝境斩首',
      weakness: '重度洁癖，看见没擦干净的桌面会忍不住先拿抹布大扫除',
      verdict: '「迅捷与精密双双 ∞破格！请务必在递上红茶前把茶杯擦亮。」',
    },
    {
      id: 'dio',
      aliases: ['dio', '迪奥', '迪奥布兰度', '迪奥·布兰度', 'dio brando'],
      name: 'DIO',
      race: '吸血鬼（替身使者）',
      trait: '金发绿心头箍与红瞳',
      realm: '人间',
      job: '暗夜帝王',
      wakePlace: '埃及 开罗 阴影洋馆',
      aspect: 'chrono',
      tier: 4,
      rarityId: 'UR',
      title: '时间篡夺者',
      powerName: '世界 · 时间停止',
      powerDesc: '召唤金甲替身「THE WORLD」，一声狂傲高喝令整片宇宙的时间彻底冻结九秒！在无人能动的静止世界里从容掷出漫天飞刀，甚至砸下一整台压路机！',
      powerNote: '人类是有极限的——所以我超越了人类！',
      stats: '776766',
      trigger: { grade: 1, text: '只需大喊一声「THE WORLD！」，时间便在低沉重低音轰鸣中骤然停摆' },
      cost: { grade: 3, text: '永远无法直面清晨的第一缕阳光，只能躲在华丽阴影与漫长野心之中' },
      boost: { grade: 3, text: '「极乐狂喜」：每经历一次激战，可静止的时间上限便会继续向着永恒延伸' },
      phenomenon: { grade: 3, text: '色彩骤然反相、秒针沉重停顿，空气中回荡着仿佛扭曲空间的低频齿轮轰鸣' },
      story: '戴上那副染血石鬼面并在大西洋底沉睡百年之后，你在开罗夜色下再次睁开了猩红双眸。',
      scene: '绝对先手 / 戏剧性压制',
      weakness: '惧怕阳光与波纹，且在时停里总忍不住花五秒发表长篇反派演讲',
      verdict: '「极具压迫感的黄金恶役——提醒：千万别让他靠近工地压路机。」',
    },
    {
      id: 'eren',
      aliases: ['艾伦', '艾伦耶格尔', '艾伦·耶格尔', 'eren', 'eren yeager', 'eren jaeger'],
      name: '艾伦·耶格尔',
      race: '人类（巨人继承者）',
      trait: '绿瞳与眼下巨人泪痕',
      realm: '人间',
      job: '自由追寻者',
      wakePlace: '帕拉迪岛 希干希纳区',
      aspect: 'chrono',
      tier: 4,
      rarityId: 'UR',
      title: '自由的奴隶',
      powerName: '进击与始祖之力',
      powerDesc: '借由贯穿过去与未来的坐标通道窥见宿命记忆，化作十五米进击巨人撕裂高墙，甚至以始祖之名唤醒沉睡百年的地鸣大军。',
      powerNote: '海的那边，真的是自由吗？',
      stats: '757656',
      trigger: { grade: 2, text: '咬破手掌迸出金色雷光即可瞬间巨人化，心念所至直通坐标沙海' },
      cost: { grade: 3, text: '提前看清了未来的结局却无力改写，追逐了一生自由的人，最终成了命运的囚徒' },
      boost: { grade: 3, text: '「道路回响」：域界击穿量表，可跨越时间线向过去的自己传递记忆' },
      phenomenon: { grade: 3, text: '晴空劈落一道刺目金色雷柱，蒸腾白雾中浮现连接星海的光之坐标巨树' },
      story: '高墙崩塌那年，你发誓要驱逐一切枷锁，直到终于踏入咸涩的海水却笑不出来。',
      scene: '改写时代 / 孤注一掷',
      weakness: '深陷宿命闭环，难以对珍视之人的未来真正释怀',
      verdict: '「一页格外沉重的手记——愿他在另一条时间线上只是看海的普通少年。」',
    },
    {
      id: 'emiya',
      aliases: ['卫宫', '卫宫士郎', '红a', 'archer', 'emiya', 'shirou emiya', '无限剑制'],
      name: '卫宫 · Archer',
      race: '英灵（守护者）',
      trait: '白发红袍与古铜肤色',
      realm: '荒丘剑林',
      job: '正义的伙伴',
      wakePlace: '日本 冬木市 大火废墟',
      aspect: 'gear',
      tier: 4,
      rarityId: 'UR',
      title: '炼铁之弓兵',
      powerName: '无限剑制',
      powerDesc: '一眼解析并投影世上一切见过的冷兵器与宝具，咏唱八行咒文展开燃烧着巨型锈齿轮与漫天剑林的固有结界，以无数赝品织成令神明退避的剑雨！',
      powerNote: '此身为剑所天成，心如钢铁，手如琉璃。',
      stats: '667675',
      trigger: { grade: 2, text: '默念投影即可唤出黑白干将莫邪双剑，完整咏唱八句咒文则将心象覆盖现实' },
      cost: { grade: 3, text: '以自身存在为代价替世人清理无数残局，回首时早已记不清最初想拯救谁的笑容' },
      boost: { grade: 2, text: '「剑丘主场」：固有结界展开期间，万千复制宝具零延迟如流星雨齐发' },
      phenomenon: { grade: 3, text: '脚下燃起橘红火星，天空化作漫天齿轮缓缓转动的黄昏荒丘，上千古剑破土林立' },
      story: '从十年前那场吞噬冬木市的大火里幸存下来后，你把别人的理想当成了自己的一生。',
      scene: '以量破质 / 阵地碾压',
      weakness: '本质仍是偏执温柔的老好人，顺便还拥有顶级家庭煮夫厨艺',
      verdict: '「纵使全是赝品，也绝没有规定赝品赢不了真品。」',
    },
    {
      id: 'kaneki',
      aliases: ['金木研', '金木', 'kaneki', 'ken kaneki', 'kaneki ken'],
      name: '金木研',
      race: '独眼喰种',
      trait: '雪白发丝与拉链黑口罩',
      realm: '人间',
      job: '古董咖啡馆店员',
      wakePlace: '日本 东京 20区古董咖啡馆',
      aspect: 'umbra',
      tier: 3,
      rarityId: 'SSR',
      title: '独眼之王',
      powerName: '半赫者鳞赫',
      powerDesc: '左眼化作漆黑猩红的独眼赫瞳，背后绽出四条如绯红利爪般狂暴柔韧的鳞赫触须，兼具高速自愈与撕裂钢筋水泥的狂乱爆发力。',
      powerNote: '错的不是我，而是这个世界。',
      stats: '664646',
      trigger: { grade: 1, text: '单手轻掰一下食指骨节发出清脆「咔嚓」声，便彻底切换至冷静冷冽的战斗姿态' },
      cost: { grade: 3, text: '从此再也尝不出普通人间饭菜的滋味，唯有苦涩黑咖啡能让舌尖留住一点人的温度' },
      boost: { grade: 2, text: '「绝境觉醒」：遭受重创后愈合速度与赫子形态同步狂暴进化' },
      phenomenon: { grade: 2, text: '空气里飘散起暗红彼岸花瓣般的虚影，白发随夜风翻飞，左瞳燃起冷艳猩红' },
      story: '在那个漫长到近乎崩毁的黑夜里数完一千减七之后，温柔读书少年终于长出了护身的利爪。',
      scene: '近身搏杀 / 绝境反扑',
      weakness: '内心深处仍渴望被温柔接纳，常因想独自扛下一切而遍体鳞伤',
      verdict: '「从一千开始每次减七——观测站默默为他泡了一杯温热的黑咖啡。」',
    },
    {
      id: 'gintoki',
      aliases: ['坂田银时', '银时', '银桑', '阿银', '白夜叉', 'gintoki', 'sakata gintoki'],
      name: '坂田银时',
      race: '人类（武士）',
      trait: '银蓝自然卷与死鱼眼',
      realm: '人间',
      job: '万事屋老板',
      wakePlace: '日本 东京 歌舞伎町 万事屋',
      aspect: 'ember',
      tier: 3,
      rarityId: 'SSR',
      title: '白夜叉',
      powerName: '洞爷湖木刀与武士之魂',
      powerDesc: '手握一把在旅游纪念品店买来的普通「洞爷湖」木刀，却能劈碎外星战舰铁甲、挡下激光重炮；平时懒散抠鼻欠房租，一旦护短便重现令宇宙闻风丧胆的白夜叉剑势！',
      powerNote: '与其想着怎么华丽地死去，不如华丽地活到最后吧。',
      stats: '663654',
      trigger: { grade: 1, text: '只要糖分充足、或者有人动了他护着的那几个人，死鱼眼瞬间变得锐利如刀' },
      cost: { grade: 2, text: '每天必须摄入过量草莓牛奶与宇治银时盖饭，且常年处于被房东登势婆婆催租的边缘' },
      boost: { grade: 2, text: '「搞笑漫画物理豁免」：在日常回中自带吐槽役不死身，在主线回战力飙升三倍' },
      phenomenon: { grade: 2, text: '木刀挥过之处仿佛扬起漫天硝烟与樱雪，耳畔隐约响起三味线与摇滚鼓点' },
      story: '放下曾经染血的真刀、在歌舞伎町挂起万事屋招牌后，你守住了那点微小却滚烫的日常。',
      scene: '热血护短 / 破防吐槽',
      weakness: '极度怕鬼、怕看牙医，以及一到月底就空空如也的钱包',
      verdict: '「把全宇宙最强战力藏在一把纪念品木刀里——非常典型的懒散英雄。」',
    },
    {
      id: 'conan',
      aliases: ['江户川柯南', '柯南', '工藤新一', 'conan', 'edogawa conan', 'shinichi kudo'],
      name: '江户川柯南',
      race: '人类（缩小）',
      trait: '反光眼镜与红领结变声器',
      realm: '人间',
      job: '侦探 / 小学生',
      wakePlace: '日本 东京 米花町',
      aspect: 'gear',
      tier: 2,
      rarityId: 'SR',
      title: '平成年代的福尔摩斯',
      powerName: '夏威夷全能与真相推理',
      powerDesc: '佩戴手表型麻醉针、蝴蝶结变声器与脚力增强鞋（能把足球踢出炮弹威力），更拥有「在夏威夷跟老爸学过」的开飞机拆炸弹全能神技与看破一切密室的精密大脑！',
      powerNote: '真相永远只有一个。',
      stats: '344473',
      trigger: { grade: 1, text: '镜片突然泛起一道刺眼白光并响起萨克斯配乐时，案情已彻底水落石出' },
      cost: { grade: 3, text: '自带「走到哪座观光地哪座就必出奇案」的神秘死神体质，连过半年都还没升二年级' },
      boost: { grade: 3, text: '「精密推理 ∞」：精密维度击穿量表，一切不可能犯罪在他眼前皆无所遁形' },
      phenomenon: { grade: 2, text: '脑后闪过一道白炽闪电，身旁某位无辜大叔忽然低头陷入沉睡开始破案' },
      story: '在游乐园被灌下神秘毒药缩回七岁之后，你依然揣着那颗不肯向黑暗低头的侦探之心。',
      scene: '密室解谜 / 精准狙击',
      weakness: '五音不全的绝对音痴，且总是要替身边大叔圆场',
      verdict: '「精密 ∞破格！观测站强烈建议：尽量不要与他乘坐同一趟密闭列车。」',
    },
    {
      id: 'deadpool',
      aliases: ['死侍', '韦德', '韦德威尔逊', '小贱贱', 'deadpool', 'wade wilson'],
      name: 'Deadpool',
      race: '人类（变异）',
      trait: '红黑面罩与背后双刀',
      realm: '人间',
      job: '雇佣兵 / 嘴炮大师',
      wakePlace: '加拿大 温哥华 秘密实验室',
      aspect: 'fate',
      tier: 3,
      rarityId: 'SSR',
      title: '第四面墙破坏者',
      powerName: '不死自愈与打破第四面墙',
      powerDesc: '无论被切成几段都能光速再生如初，双刀与双枪舞得眼花缭乱；最可怕的是他清楚知道自己活在网页卡牌里，随时准备伸手去改你的浏览器控制台！',
      powerNote: '嗨，屏幕外面正在点鼠标的你，能顺手把我的破坏力改高一点吗？',
      stats: '563755',
      trigger: { grade: 1, text: '只要嘴巴还能讲俏皮话，哪怕只剩一颗脑袋也能继续吐槽并长回全身' },
      cost: { grade: 2, text: '话密到连反派都想主动投降求他闭嘴，且极度沉迷墨西哥卷饼与粉色独角兽' },
      boost: { grade: 3, text: '「不死之身 ∞」：恒定耐久直接击穿量表，连死神都嫌他太吵拒收' },
      phenomenon: { grade: 2, text: '画面边缘偶尔飘过几个不合时宜的像素对话框，里面写满了对作者排版的犀利吐槽' },
      story: '在一场彻底失控的变种人实验后，你失去了原本的容貌，却换来了一张永远杀不死的嘴。',
      scene: '乱战搅局 / 精神污染',
      weakness: '容易为了耍帅故意挨打，且绝不会按正经剧本出牌',
      verdict: '「恒定 ∞破格！警告：该样本刚刚试图抢走观测员的键盘。」',
    },
    {
      id: 'wolverine',
      aliases: ['金刚狼', '罗根', '狼叔', 'logan', 'wolverine', 'james howlett'],
      name: 'Logan',
      race: '变种人',
      trait: '狂野鬓角与艾德曼钢爪',
      realm: '人间',
      job: '流浪者 / 变种人导师',
      wakePlace: '加拿大 阿尔伯塔 荒野雪林',
      aspect: 'fauna',
      tier: 3,
      rarityId: 'SSR',
      title: '不朽孤狼',
      powerName: '艾德曼钢爪与超速自愈',
      powerDesc: '双拳骨缝间随着一声清脆「SNIKT」弹出六根无坚不摧的艾德曼合金利爪，配合跨越百年的野兽直觉与近乎瞬时的细胞再生，单骑杀穿一切重围。',
      powerNote: '我做的事并不体面，但我最擅长做这件事。',
      stats: '652743',
      trigger: { grade: 1, text: '握拳弹爪无需冷却，越是伤痕累累野兽本能越是凶悍' },
      cost: { grade: 3, text: '两百年太长了，长到每一段记忆都满是硝烟、失去与挥之不去的旧日噩梦' },
      boost: { grade: 3, text: '「百年愈合 ∞」：恒定生命力击穿量表，连剧毒与烈火都难以令其倒下' },
      phenomenon: { grade: 2, text: '寒光凛冽的三道银爪撕开雪夜空气，耳畔仿佛听见荒原独狼低沉的呼吸' },
      story: '在经历了无数战争与背叛后，这头嘴硬心软的老狼依然愿意为了护送一个孩子拼尽最后一口气。',
      scene: '近战硬刚 / 浴血开路',
      weakness: '全身合金骨骼极怕强磁场，且绝不擅长听从指挥',
      verdict: '「恒定 ∞破格！看着凶巴巴，其实是队里最可靠的兜底前辈。」',
    },
    {
      id: 'wanda',
      aliases: ['猩红女巫', '旺达', '绯红女巫', 'wanda', 'wanda maximoff', 'scarlet witch'],
      name: 'Wanda Maximoff',
      race: '人类（混沌魔法使）',
      trait: '猩红王冠与绯红眼眸',
      realm: '人间',
      job: '混沌编织者',
      wakePlace: '东欧 索科维亚 雾夜小镇',
      aspect: 'dream',
      tier: 5,
      rarityId: 'EX',
      title: '混沌女巫',
      powerName: '混沌魔法与现实改写',
      powerDesc: '指尖流淌着深邃妖冶的绯红混沌魔气，既能凭空碾碎振金战甲、操纵他人梦魇，更能在悲痛失控间随手改写整座小镇的物理法则与时代画风！',
      powerNote: '如果悲伤是一份无处安放的爱，那就让我替它造一座城。',
      stats: '969788',
      trigger: { grade: 1, text: '情绪翻涌之际，混沌魔法无需咒语即可自行将心愿塑造成现实' },
      cost: { grade: 3, text: '越是试图用魔法留住已逝去的温暖，梦醒时分留下的空洞便越令人心碎' },
      boost: { grade: 3, text: '「混沌升格」：破坏与域界双双突破量表，一句话便足以抹去某种超凡存在' },
      phenomenon: { grade: 3, text: '六边形绯红能量涟漪无声扫过整片街区，天地色彩骤然染上旧电视般的奇异红晕' },
      story: '从战火废墟里失去所有挚爱的那一刻起，你便学会了用猩红的梦去对抗冰冷的世界。',
      scene: '改写现实 / 概念压制',
      weakness: '情绪起伏剧烈时极易被执念反噬，肉体防御相对薄弱',
      verdict: '「破坏与域界双破格——观测站建议：千万别伤害她珍视的任何人。」',
    },
    {
      id: 'vader',
      aliases: ['达斯维达', '达斯·维达', '黑武士', '安纳金', 'darth vader', 'vader', 'anakin skywalker'],
      name: 'Darth Vader',
      race: '人类（机械义体）',
      trait: '漆黑武士头盔与红光剑',
      realm: '星渊边缘',
      job: '西斯黑暗尊主',
      wakePlace: '穆斯塔法星 熔岩河岸',
      aspect: 'umbra',
      tier: 4,
      rarityId: 'UR',
      title: '黑暗原力尊主',
      powerName: '原力黑暗面与赤红光剑',
      powerDesc: '无需触碰即可借原力隔空锁喉、生生拉停起飞的星际运输舰并弹开密集激光束；伴随低沉沉重的机械呼吸声，绯红光剑在漆黑走廊里照亮令人窒息的压迫感。',
      powerNote: '你低估了黑暗面的力量。',
      stats: '757664',
      trigger: { grade: 1, text: '只需微微合拢两根黑手套手指，千里之外的目标也会瞬间感到窒息重压' },
      cost: { grade: 3, text: '终生被困在冰冷漆黑的维生盔甲里，唯有那道低沉呼吸声陪着他回忆塔图因的夕阳' },
      boost: { grade: 2, text: '「恐惧威压」：原力感知覆盖整艘星舰，可预判每一道袭来的炮火与杀意' },
      phenomenon: { grade: 3, text: '走廊灯光骤灭，唯有「呼——哧——」的机械呼吸声与骤然亮起的一线绯红剑芒' },
      story: '曾是沙漠星球里仰望星空的温柔少年，最终却在熔岩岸边亲手埋葬了自己的名字。',
      scene: '星舰镇压 / 绝望压迫',
      weakness: '胸口维生装置惧怕强高压电击，且心底仍藏着一丝未曾熄灭的父爱',
      verdict: '「仅仅是出场时的呼吸声，就足以让半数对手直接交出武器。」',
    },
    {
      id: 'gandalf',
      aliases: ['甘道夫', '灰袍甘道夫', '白袍甘道夫', 'gandalf', 'mithrandir'],
      name: 'Gandalf',
      race: '星裔（迈雅）',
      trait: '灰尖巫师帽与雪白长须',
      realm: '中土世界',
      job: '流浪巫师',
      wakePlace: '中土世界 灰港岸',
      aspect: 'ember',
      tier: 4,
      rarityId: 'UR',
      title: '圣火守护者',
      powerName: '阿尔诺圣火与白袍光辉',
      powerDesc: '身负隐秘之火与火之戒纳雅，轻顿法杖即可在深渊石桥上挡住炎魔烈焰、唤出驱散十万大军阴影的黎明圣光，也会在夏尔的夏夜替霍比特人放最美的烟火龙！',
      powerNote: 'You shall not pass!（你休想通过！）',
      stats: '747865',
      trigger: { grade: 1, text: '轻敲木杖或念诵古语即可唤出驱暗圣光，必要时提剑砍人同样干脆利落' },
      cost: { grade: 2, text: '被禁止以绝对神威直接取代凡人抉择，只能一次次点燃凡人心中的微弱勇气' },
      boost: { grade: 3, text: '「白袍归来」：恒定不朽，越是在最绝望的黎明前夕，光芒越能照亮整座战场' },
      phenomenon: { grade: 3, text: '灰袍化作耀眼纯白，清晨第一缕金光翻过东面山脊直射入敌阵眼眸' },
      story: '他从不迟到，也不会早到——他总是在你最需要一束火光的那一秒恰好抵达。',
      scene: '守桥抗敌 / 驱散绝望',
      weakness: '极其喜爱抽长烟斗，偶尔会因为骑马赶路把大事托付给两个小个子',
      verdict: '「恒定 ∞破格！顺带一提，他放的像素烟花在全中土排名第一。」',
    },
    {
      id: 'mario',
      aliases: ['马里奥', '马力欧', '超级马里奥', 'mario', 'super mario'],
      name: 'Mario',
      race: '人类',
      trait: '红色M字帽与浓黑八字胡',
      realm: '蘑菇王国',
      job: '水管工 / 王国救星',
      wakePlace: '蘑菇王国 1-1 绿草平原',
      aspect: 'ember',
      tier: 3,
      rarityId: 'SSR',
      title: '像素传奇英雄',
      powerName: '超级跳跃与无敌星',
      powerDesc: '双腿蕴含不可思议的弹跳力，铁拳一跃即可徒手顶碎砖块、踩扁喷火巨龟；吃下火焰花可连抛弹跳火球，碰触无敌星更将伴随欢快旋律横冲直撞无视一切伤害！',
      powerNote: "It's-a me, Mario! 只要顶碎砖块，前面就总有金币和下一关。",
      stats: '573756',
      trigger: { grade: 1, text: '原地起跳伴随经典「Boing!」音效即可跃过数倍身高的障碍与深渊' },
      cost: { grade: 1, text: '好不容易打通七座城堡后，蘑菇头总会在终点微笑着告诉你「公主在下一座城堡」' },
      boost: { grade: 2, text: '「彩虹无敌星」：十秒内浑身闪烁七彩像素霓虹，碰到的任何障碍统统弹飞' },
      phenomenon: { grade: 2, text: '头顶空气里叮当跳出金黄金币与 1-UP 绿蘑菇，响起全人类都耳熟能详的 8-bit 旋律' },
      story: '从 1985 年第一块问号砖开始，你戴着红帽跑过了无数人的童年与四季。',
      scene: '横版闯关 / 绝地救援',
      weakness: '最怕一脚踩空掉进没有底的深坑',
      verdict: '「全像素宇宙的开山祖师爷——向这位永不停步的红帽子大叔致敬！」',
    },
    {
      id: 'kratos',
      aliases: ['奎托斯', '奎爷', '战神', 'kratos'],
      name: 'Kratos',
      race: '半神（战神）',
      trait: '苍白骨灰肤与猩红战纹',
      realm: '九界雪原',
      job: '战神 / 父亲',
      wakePlace: '希腊 斯巴达 尘灰战场',
      aspect: 'ember',
      tier: 5,
      rarityId: 'EX',
      title: '斯巴达之魂',
      powerName: '斯巴达之怒与混沌之刃',
      powerDesc: '双臂缠绕炽焰链刃「混沌之刃」，掌握冰霜战斧「利维坦」；燃起斯巴达之怒时能徒手掀翻神殿巨桥、硬生生掰开诸神枷锁，将一切宿命劈成两半！',
      powerNote: '不要抱歉，要变得更强。',
      stats: '976956',
      trigger: { grade: 1, text: '低沉一声战吼燃起炽烈红焰，力量瞬间突破凡俗与神界一切上限' },
      cost: { grade: 3, text: '皮肤上永远洗不掉的苍白骨灰，时刻提醒着他曾经犯下过怎样的血色过错' },
      boost: { grade: 3, text: '「弑神伟力」：破坏力与耐久双双击穿量表，越是面对傲慢神明越战越勇' },
      phenomenon: { grade: 3, text: '冰霜寒气与暗红链火在身侧剧烈碰撞，脚下冻土如蛛网般轰然龟裂' },
      story: '在亲手终结奥林匹斯众神、又远渡北欧风雪之后，你终于学会了如何把愤怒变成守护。',
      scene: '正面弑神 / 破灭宿命',
      weakness: '不善言辞，但为了儿子可以再踏平一座神界',
      verdict: '「破坏与恒定双 ∞破格——最安全的事就是别在他面前惹那孩子生气。」',
    },
    {
      id: 'dante',
      aliases: ['但丁', 'dante', '鬼泣但丁', 'devil may cry'],
      name: 'Dante',
      race: '半魔人',
      trait: '银白中分碎发与大红风衣',
      realm: '人间',
      job: '恶魔猎人',
      wakePlace: 'Devil May Cry 事务所',
      aspect: 'ember',
      tier: 4,
      rarityId: 'UR',
      title: '传说恶魔猎人',
      powerName: '真魔人化与皇家护卫',
      powerDesc: '身披大红长风衣挥舞叛逆大剑与黑白双枪，踩着导弹在半空玩出 SSS 级华丽连段；更拥有在毫秒之间完美格挡一切神魔一击并蓄力反震的「皇家护卫」！',
      powerNote: 'Jackpot! 哪怕恶魔也会在雨夜里偷偷落泪。',
      stats: '785776',
      trigger: { grade: 1, text: '只要音乐够摇滚、姿势够拉风，哪怕胸口插着大剑也能顺手把剑拔出来反杀' },
      cost: { grade: 2, text: '事务所常年交不起水电费，每天靠无橄榄披萨与草莓圣代续命' },
      boost: { grade: 3, text: '「SSS 华丽度」：迅捷突破量表，战斗风格越潇洒全属性越暴涨' },
      phenomenon: { grade: 2, text: '大红风衣猎猎飞舞，半空仿佛浮现耀眼的「Smokin\' Sexy Style!!」炫光评价' },
      story: '承袭传奇魔剑士斯巴达之血，你选择站在脆弱而美丽的人类这一边，笑着迎接所有暴雨夜。',
      scene: '华丽单挑 / 精准弹反',
      weakness: '极度缺钱，以及总爱找他切磋的蓝衣服双胞胎哥哥',
      verdict: '「迅捷 ∞破格！只要给他点一份不加橄榄的披萨，他能替你摆平整座魔界。」',
    },
    {
      id: 'sans',
      aliases: ['sans', '衫斯', '桑斯', '审判长'],
      name: 'Sans',
      race: '骷髅怪物',
      trait: '圆润骷髅笑与发光蓝眼',
      realm: '地下世界',
      job: '雪镇哨兵 / 热狗摊主',
      wakePlace: '地下世界 雪镇哨岗',
      aspect: 'void',
      tier: 4,
      rarityId: 'UR',
      title: '最后回廊审判者',
      powerName: '业力骨刺与审判之眼',
      powerDesc: '表面面板看似「攻击 1、防御 1、生命 1」的最弱懒散骷髅，实则精通重力摔打、龙骨炮与空间捷径，更能无视无敌帧以业力持续灼烧满手罪孽的对手！',
      powerNote: '今天天气真好，鸟儿在歌唱……你准备好度过一段糟糕的时光了吗？',
      stats: '385084',
      trigger: { grade: 2, text: '平时整天打盹讲冷笑话，唯有当你触碰最后底线时，他的左眼才会燃起幽蓝烈焰' },
      cost: { grade: 3, text: '他清清楚楚记得每一次存档与重置，正因如此，才显得格外疲惫又懒得争辩' },
      boost: { grade: 3, text: '「绝对闪避」：迅捷与精密双破格，绝不会傻傻站在原地等你砍中第一刀' },
      phenomenon: { grade: 3, text: '金色审判长廊里响起急速激昂的像素电音，无数白骨与龙首光炮封锁整片画面' },
      story: '守在雪镇哨亭里打瞌睡、讲冷笑话的哥哥，其实一直默默记着与门后那位友人的约定。',
      scene: '跨规则审判 / 极限闪避',
      weakness: '真正的血量只有 1 点，高强度战斗久了会忍不住靠墙打盹',
      verdict: '「明明防御只有 F，却让无数最强玩家在回廊里卡了整整一下午。」',
    },
    {
      id: 'joker',
      aliases: ['小丑', 'joker', 'the joker', 'thejoker', '亚瑟弗莱克', '哥谭小丑', 'dc小丑'],
      name: 'Joker',
      race: '人类',
      trait: '紫西装绿发与猩红裂口笑',
      realm: '人间',
      job: '混乱艺术家',
      wakePlace: '美国 哥谭市 化工厂旧址',
      aspect: 'fate',
      tier: 3,
      rarityId: 'SSR',
      title: '哥谭混乱王牌',
      powerName: '绝对混乱与狂笑戏法',
      powerDesc: '没有任何超自然肌力，却凭借近乎恐怖的心理洞悉、层出不穷的剧毒魔术机关与毫无逻辑可循的疯狂布局，仅凭一己之力将整座哥谭的秩序掀翻成荒诞马戏团！',
      powerNote: 'Why so serious? 只需糟糕的一天，就能把最理智的人推下悬崖。',
      stats: '445575',
      trigger: { grade: 1, text: '掏出一张扑克牌或一朵喷酸胸花，随时随地把严肃对峙变成失控闹剧' },
      cost: { grade: 3, text: '世人永远分不清他哪句话是真、哪段身世是编的——或许连他自己也早已忘记' },
      boost: { grade: 2, text: '「不可预测」：精密算计与疯癫直觉融为一体，越是讲究秩序的对手越会被他牵着鼻子走' },
      phenomenon: { grade: 2, text: '一张边缘锋利的紫绿小丑扑克牌旋转落下，暗巷里回荡起令人背脊发凉的沙哑笑声' },
      story: '跌入那池苍白化学溶液之后，他对着镜子笑出了声，决定替这座过于严肃的城市演一场大戏。',
      scene: '心理瓦解 / 搅乱棋局',
      weakness: '极其执着于与某位穿黑披风的义警斗智，甚至不肯让别人抢先解决对手',
      verdict: '「极度危险的混乱样本——切忌听信他讲的任何一个关于伤疤的故事。」',
    },
    // ================= 玩梗特别人物（既可漫游偶遇，也可输名字精准唤出！） =================
    {
      id: 'trump',
      aliases: ['trump', 'donald trump', '特朗普', '川普', '懂王', '唐纳德特朗普', '唐纳德·特朗普'],
      name: 'Donald Trump',
      race: '人类',
      trait: '金色背头与超长红领带',
      realm: '人间',
      job: '地产大亨 / 懂王',
      wakePlace: '美国 纽约 曼哈顿 川普大厦',
      aspect: 'resonance',
      tier: 3,
      rarityId: 'SSR',
      title: '交易的艺术',
      powerName: 'MAGA',
      powerDesc: '挥手间凭空升起绵延千里的铜墙铁壁高墙，并释放「没有人比我更懂这件事」的绝对自信声浪，令对手在气势与舆论场上瞬间节节败退、顺手还把关税拉满！',
      powerNote: 'Make America Great Again! Nobody knows superpowers better than me, believe me.',
      stats: '446635',
      trigger: { grade: 1, text: '只需站上演讲台比出标志性「OK」手势或发一条全大写推文即可瞬发' },
      cost: { grade: 2, text: '每次发言都会自动把形容词替换成「史上最伟大、绝对惊人」，且极度在意发型的抗风能力' },
      boost: { grade: 2, text: '「修墙大师」：防御高墙面积与推特热度成正比，越被质疑声量越响亮' },
      phenomenon: { grade: 2, text: '四周凭空响起激昂的集呼掌声，一顶鲜红棒球帽与金光高墙在夕阳下格外耀眼' },
      story: '在第五大道那座金碧辉煌的大厦顶层按下金色电梯按钮时，他宣布这将会是一次史上最伟大的觉醒。',
      scene: '舆论压制 / 凭空筑墙',
      weakness: '极其害怕大风吹乱精心定型的金色侧分发型',
      verdict: '「观测员刚想打分，就被他抢过麦克风改成了『史上最高、绝对完美』。」',
    },
    {
      id: 'viper',
      aliases: ['viper', '毒蛇', '绿蛇', '朴到贤', 'viper3'],
      name: 'Viper',
      race: '妖灵（翠鳞毒蛇）',
      trait: '戴眼镜的绿色毒蛇',
      realm: '裂隙峡谷',
      job: '峡谷射手 / 毒牙猎手',
      wakePlace: '裂隙峡谷 下路草丛',
      aspect: 'fauna',
      tier: 3,
      rarityId: 'SSR',
      title: '眼镜翠蛇',
      powerName: '翠鳞毒蛇化',
      powerDesc: '可随时化作一条戴着精致黑框眼镜的翠绿色剧毒眼镜蛇：以毫秒级扭身蛇步躲开漫天技能弹幕，并在最致命的一瞬弹出毒牙精准一击毙命！',
      powerNote: '冷静推一下眼镜，再吐出致命的毒牙——最优雅的猎手往往藏在草丛里。',
      stats: '573574',
      trigger: { grade: 1, text: '推一推鼻梁上的眼镜，身躯瞬间化作疾掠如电的翠绿毒影' },
      cost: { grade: 1, text: '变回蛇形时最怕眼镜滑落，必须时刻保持优雅精准的抬头角度' },
      boost: { grade: 3, text: '「极限走位 ∞」：迅捷与精密双破格，再密集的弹幕也能贴着边缘丝滑扭过' },
      phenomenon: { grade: 2, text: '翠绿毒雾间寒光一闪，两片镜片在暗影草丛中反射出冷静锐利的白光' },
      story: '在千钧一发的决胜团战里，他推了推眼镜、化作一道绿色疾影完成了不可能的绝地反杀。',
      scene: '极限拉扯 / 精准收割',
      weakness: '最讨厌队友不插眼还硬要冲进漆黑野区',
      verdict: '「迅捷与精密双 ∞破格——一条戴着眼镜的帅气绿蛇，冷静得令人发凉。」',
    },
    {
      id: 'xuanshen',
      aliases: ['last炫神', '炫神', '许昊龙', 'last xuanshen', 'xuanshen', '炫狗', '龙哥'],
      name: 'Last炫神 · 许昊龙',
      race: '人类',
      trait: '白衣棕发锅盖头胖子',
      realm: '人间',
      job: '英雄联盟主播',
      wakePlace: '福建 福州 福州十六中',
      aspect: 'volt',
      tier: 0,
      rarityId: 'N',
      title: 'S6 第一王者',
      powerName: '龙哥游龙了',
      powerDesc: '身怀四大峡谷绝活：移速拉满的「炫神炫步」、扛起墨丘利之炮轰出烈焰充能弹的「火龙杰斯」、凌空重压的「踩头」，以及关键时刻把自己缩成一颗笑眯眯、软弹抗揍的「小汤圆」——听着花里胡哨气势滔天，唯独实测六维图全部稳稳垫底。',
      powerNote: '你知道谁是s6的第一个王者吗？',
      stats: '000000',
      trigger: { grade: 1, text: '只要打开直播间或在弹幕里看见质疑声，立刻切换嘴硬游龙状态并随时准备缩成小汤圆' },
      cost: { grade: 2, text: '技能名喊得震天响，观测仪实测六维却全员 F 级垫底，连雷达图都缩成了中心一颗安详小点' },
      boost: { grade: 1, text: '「小汤圆弹力护体」：变身笑眯眯的白胖汤圆后抗揍度与反弹手感大幅上升（但面板依旧全 F）' },
      phenomenon: { grade: 1, text: '白色短袖衣角疾掠带起炫步残影，空中飞过一颗墨丘利充能弹与一只笑眯眯弹跳的小汤圆' },
      story: '自福建福州十六中起步踏上召唤师峡谷，从 S6 登顶传说一路游龙到如今的直播间整活舞台。',
      scene: '直播间整活 / 缩成小汤圆抗揍',
      weakness: '六维面板全是最低的 F 档，且极其容易被弹幕一句话精准破防',
      verdict: '「炫神炫步、火龙杰斯、踩头、小汤圆样样齐全——就是观测仪死活只肯给六个 F。」',
    },
    // ================= 新增 12 位重磅致敬彩蛋人物 =================
    {
      id: 'chainsawman',
      aliases: ['电锯人电次', '电锯人', 'chainsaw man', 'chainsawman', '波奇塔', 'pochita'],
      name: '电锯人 · 电次',
      race: '恶魔混血（完全体）',
      trait: '橘钢电锯头与猩红锯刃',
      realm: '铁幕霓虹',
      job: '恶魔猎人 / 英雄',
      wakePlace: '日本 东京 涩谷街头',
      aspect: 'ember',
      tier: 4,
      rarityId: 'UR',
      title: '恶魔最惧之英雄',
      powerName: '链锯恶魔形态',
      powerDesc: '头颅化作轰鸣喷火的橘钢电锯头盔、双臂弹出高速旋转的猩红巨型链锯；不仅能斩裂一切高阶恶魔与摩天楼，被他彻底吞噬的概念甚至会从整个人类历史中被抹除！',
      powerNote: '给我看看你的梦想吧，波奇塔！',
      stats: '985947',
      trigger: { grade: 1, text: '猛扯胸口引擎拉环，伴随着撕裂耳膜的轰鸣声直接化作完全体链锯恶魔' },
      cost: { grade: 2, text: '战斗过于狂野导致全身衣物总在三秒内碎成布条，需要不断补充血液维持转速' },
      boost: { grade: 3, text: '「概念抹除」：破坏力与恒定双破格，凡被其吞食之名都将自世间记忆里彻底消失' },
      phenomenon: { grade: 3, text: '钢铁锯齿高速摩擦迸出漫天橘红火星，整个街区的恶魔都在轰鸣声里本能颤抖' },
      story: '当胸口拉环被再次拉响，那个只想吃果酱吐司的少年化作了连地狱都为之胆寒的英雄。',
      scene: '狂暴撕裂 / 浴血不死',
      weakness: '脑子不太灵光，总被漂亮大姐姐用一顿好饭轻易拿捏',
      verdict: '「破坏与恒定双 ∞破格——请务必把他的链锯油门锁好再放进收纳箱！」',
    },
    {
      id: 'makima',
      aliases: ['玛奇玛', '马奇马', '支配恶魔', 'makima'],
      name: '玛奇玛',
      race: '恶魔（支配）',
      trait: '金圈支配眼与红粉麻花辫',
      realm: '铁幕霓虹',
      job: '内阁官房直属对魔特异课长官',
      wakePlace: '日本 东京 公安总部',
      aspect: 'axiom',
      tier: 5,
      rarityId: 'EX',
      title: '支配之恶魔',
      powerName: '绝对支配与「砰」指枪',
      powerDesc: '凡被她发自内心认定为「不如自己」的生灵与恶魔皆会彻底沦为顺从锁链下的棋子；轻抬指尖温柔吐出一声「砰」，无形恐怖冲击波便足以将对手轰飞至大气层外！',
      powerNote: '你只需要回答「是」或者「汪」就够了。',
      stats: '879997',
      trigger: { grade: 1, text: '只需保持温柔平静的微笑、竖起食指轻声说「砰」，杀机已无声降临' },
      cost: { grade: 3, text: '越是拥有支配世间万物的力量，越永远无法拥有一段真正平等相拥的羁绊' },
      boost: { grade: 3, text: '「国民替伤契约」：域界、恒定与精密三重破格，一切致命攻击都会被悄然转嫁' },
      phenomenon: { grade: 3, text: '空气里垂下无数肉眼难见的猩红支配锁链，连枝头麻雀与脚下老鼠都在替她聆听秘密' },
      story: '她端坐于高楼会议室里微笑沏茶，而整座城市的鸟兽与阴影都在悄然向她汇报。',
      scene: '绝对控场 / 降维碾压',
      weakness: '唯有能打从心底不怀恨意、反而以「爱」吞下她之人，方能绕开契约防线',
      verdict: '「三项 ∞破格！观测员提醒：千万不要与那双金色圆环瞳孔对视超过三秒。」',
    },
    {
      id: 'dongfang',
      aliases: ['东方不败', '东方教主', 'dongfang bubai', 'dongfang'],
      name: '东方不败',
      race: '人类（武林绝顶）',
      trait: '一袭红袍与银光绣花针',
      realm: '江湖山海',
      job: '日月神教教主',
      wakePlace: '黑木崖 绣楼花圃',
      aspect: 'volt',
      tier: 4,
      rarityId: 'UR',
      title: '天下第一',
      powerName: '葵花宝典与绣花针',
      powerDesc: '身法如鬼魅赤影掠过花间，快到令当代四大绝顶高手联手都捕捉不到一片衣角；指尖拈着一枚最寻常的细小绣花针，却能如惊雷般格飞百斤重剑、点破万千杀招！',
      powerNote: '天下风云出我辈，一入江湖岁月催。',
      stats: '684675',
      trigger: { grade: 1, text: '拈针轻笑，红袖一拂之间人影已绕至敌手身后三丈' },
      cost: { grade: 3, text: '练就绝世神功称霸武林之后，高处孤寒，只剩绣楼一隅半生痴念' },
      boost: { grade: 3, text: '「唯快不破 ∞」：迅捷与精密双双击穿量表，天下武功再妙也快不过那一抹红影' },
      phenomenon: { grade: 2, text: '满园牡丹无风狂舞，半空留下一道道如红霞织就的鬼魅残影与细密银线寒光' },
      story: '黑木崖绝顶风云散尽，江湖上仍流传着那抹持针傲笑群雄的鲜红背影。',
      scene: '以一敌众 / 极速点杀',
      weakness: '重情执念，容易在生死对决时因牵挂身旁之人而分心露隙',
      verdict: '「迅捷与精密双 ∞破格——一枚绣花针，便压得整个武林喘不过气。」',
    },
    {
      id: 'yuta',
      aliases: ['乙骨忧太', '乙骨', '纯爱战神', 'yuta', 'yuta okkotsu', 'okkotsu yuta'],
      name: '乙骨忧太',
      race: '人类（特级咒术师）',
      trait: '白色高专校服与深重黑眼圈',
      realm: '人间',
      job: '特级咒术师',
      wakePlace: '日本 东京 咒术高专',
      aspect: 'void',
      tier: 4,
      rarityId: 'UR',
      title: '纯爱战神',
      powerName: '里香显灵与无条件模仿',
      powerDesc: '体内涌动着深不见底的漆黑咒力之海，戴上指间婚戒即可在五分钟内唤醒特级过咒怨灵「里香」并无条件模仿复制他人的强力术式，一记纯爱炮轰穿一切宿敌！',
      powerNote: '我们可是纯爱啊。',
      stats: '878879',
      trigger: { grade: 1, text: '戴上左手无名指银戒并轻唤里香之名，咒力瞬间溢出如深海倾泻' },
      cost: { grade: 2, text: '常年背负温柔却沉重的羁绊，年纪轻轻就熬出了挥之不去的忧郁黑眼圈' },
      boost: { grade: 3, text: '「真赝相爱」：蜕变维度突破量表，可展开插满无数术式刀刃的领域「真赝相爱」' },
      phenomenon: { grade: 3, text: '阴冷而厚重的紫黑咒力凝成巨大护卫虚影环绕身后，指尖银戒闪过温柔白光' },
      story: '曾经害怕伤害他人而躲进角落的少年，最终握紧长刀，为了同伴站到了最强前线。',
      scene: '全能压制 / 领域博弈',
      weakness: '完全连接模式仅有五分钟上限，且极其看重同伴的安危',
      verdict: '「蜕变 ∞破格！观测站特别提示：千万别在他面前说纯爱不值一提。」',
    },
    {
      id: 'cap',
      aliases: ['美国队长', '美队', '史蒂夫罗杰斯', '史蒂夫·罗杰斯', 'captain america', 'steve rogers', 'cap'],
      name: 'Captain America',
      race: '人类（超级士兵）',
      trait: '蓝色A字头盔与振金圆盾',
      realm: '人间',
      job: '复仇者领袖',
      wakePlace: '美国 纽约 布鲁克林',
      aspect: 'axiom',
      tier: 3,
      rarityId: 'SSR',
      title: '自由之盾',
      powerName: '超级士兵血清与振金圆盾',
      powerDesc: '肉体机能、耐力与战术直觉全面达到人类进化巅峰；手中红蓝星纹振金圆盾可吸收神明重锤冲击并违背物理定律连续弹射十余次精准飞回掌心！',
      powerNote: 'I can do this all day.（我可以耗上一整天。）',
      stats: '564663',
      trigger: { grade: 1, text: '无论面对何种绝境，只要把盾牌横在胸前便绝不后退半步' },
      cost: { grade: 3, text: '在冰层下沉睡七十年醒来后，熟悉的世界早已换了模样，唯独那支迟到的舞一直留在心里' },
      boost: { grade: 2, text: '「纯洁之心」：连雷神之锤都认可他的高洁灵魂，危急时刻可执锤引雷而战' },
      phenomenon: { grade: 2, text: '星条圆盾划出清越金属回响在战场间连环弹射，总在最绝望时稳稳挡在队友身前' },
      story: '他曾是布鲁克林瘦弱却不肯低头的青年，即使沉睡七十年，依然是第一个冲向炮火的人。',
      scene: '团队核心 / 防守反击',
      weakness: '绝不肯为了所谓大局牺牲无辜者的生命',
      verdict: '「没有毁天灭地的神力，却总能令诸神与外星军团敬畏的凡人领袖。」',
    },
    {
      id: 'nikaluffy',
      aliases: ['尼卡路飞', '五档路飞', '太阳神尼卡', '尼卡', 'gear 5', 'gear5', 'nika', 'nika luffy', 'joyboy'],
      name: '尼卡路飞 · 五档',
      race: '人类（太阳神觉醒）',
      trait: '纯白烈焰发与云环羽衣',
      realm: '贝壳邮局与海',
      job: '自由之海贼王',
      wakePlace: '和之国 鬼岛穹顶',
      aspect: 'dream',
      tier: 5,
      rarityId: 'EX',
      title: '太阳神尼卡',
      powerName: '五档 · 自由卡通化',
      powerDesc: '心跳轰然奏响解放之鼓，发丝与衣衫化作纯白飘逸的烈焰云雾——徒手抓住空中劈落的雷电当标枪投掷、把大地掀成弹簧地毯、连挨重击都弹出卡通眼珠大笑爬起！',
      powerNote: '哈哈哈！这就是我的巅峰——五档！！',
      stats: '988769',
      trigger: { grade: 1, text: '心跳敲响欢快的「咚咚哒哒」解放之鼓，整片世界瞬间染上天马行空的卡通法则' },
      cost: { grade: 2, text: '精力耗尽解除五档后会瞬间干瘪成满脸皱纹的小老头，急需三大盘烤肉原地复活' },
      boost: { grade: 3, text: '「想象即现实」：破坏与蜕变双破格，脑洞有多荒诞，战斗方式就有多离谱' },
      phenomenon: { grade: 3, text: '纯白羽衣环绕双肩飘浮，震天欢笑声穿透乌云，连最凶恶的巨龙都被扯成跳绳' },
      story: '在心脏几乎停止跳动的那一瞬，八百年未曾响起的解放之鼓在满月之下骤然轰鸣！',
      scene: '改写画风 / 终极决战',
      weakness: '玩得太嗨容易消耗过度瞬间变成老爷爷',
      verdict: '「破坏与蜕变双 ∞破格——观测仪画风刚刚跟着他一起变成黑白橡皮管动画了！」',
    },
    {
      id: 'sukuna',
      aliases: ['两面宿傩', '宿傩', '诅咒之王', 'sukuna', 'ryomen sukuna'],
      name: '两面宿傩',
      race: '诅咒之王',
      trait: '粉发黑咒纹与四重红瞳',
      realm: '人间',
      job: '千年诅咒之王',
      wakePlace: '日本 东京 涩谷十字路口',
      aspect: 'ember',
      tier: 5,
      rarityId: 'EX',
      title: '史上最强诅咒之王',
      powerName: '伏魔御厨子与解/捌',
      powerDesc: '挥手间飞出肉眼不可见的恐怖斩击「解」与随硬度自适应的必杀「捌」，张开无封闭外壳的生得领域「伏魔御厨子」，在半径两百米内以斩击与灶火把一切夷为焦土！',
      powerNote: '摆正姿态吧，不过是区区蝼蚁。',
      stats: '989886',
      trigger: { grade: 1, text: '连手指都懒得动，仅凭视线与念头即可瞬间将前方高楼斩成漫天碎块' },
      cost: { grade: 2, text: '生性极度傲慢冷酷，只按自己当下的兴致与愉悦行事，视苍生如尘土' },
      boost: { grade: 3, text: '「开放领域」：破坏与域界双破格，领域无须结界外壳即可强行覆盖击碎对手领域' },
      phenomenon: { grade: 3, text: '身后凭空升起森白骸骨构筑的暗红神社，方圆两百米化作风暴般细密的斩击炼狱' },
      story: '沉睡千年、历经二十根特级咒物手指封印后再度降临人间，傲视一切新旧时代的强者。',
      scene: '无差别歼灭 / 领域碾压',
      weakness: '骨子里的傲慢偶尔会让他放任有趣的对手成长到足以威胁自己',
      verdict: '「破坏与域界双 ∞破格——最高警戒！请立刻疏散涩谷周边全部人员。」',
    },
    {
      id: 'thor',
      aliases: ['雷神', '索尔', '托尔', '雷神索尔', 'thor', 'thor odinson'],
      name: 'Thor',
      race: '神裔（阿斯加德）',
      trait: '银翅战盔与雷电蓝眸',
      realm: '阿斯加德',
      job: '雷霆之神',
      wakePlace: '阿斯加德 彩虹桥尽头',
      aspect: 'volt',
      tier: 4,
      rarityId: 'UR',
      title: '阿斯加德雷神',
      powerName: '风暴战斧与九界神雷',
      powerDesc: '身负阿斯加德雷霆神力，双眸迸发炽白电弧，挥舞妙尔尼尔神锤与风暴战斧即可召唤贯穿云霄的九界神雷、开启彩虹桥瞬降战场，以雷霆万钧之势碾碎千军！',
      powerNote: 'Bring me Thanos!（把灭霸给我带出来！）',
      stats: '978855',
      trigger: { grade: 1, text: '高举神锤或双眸闪烁苍蓝电光，整片天空的雷暴即刻听从号令' },
      cost: { grade: 2, text: '遭遇重大打击时容易窝在沙发里喝啤酒打游戏长出大肚腩，需要好兄弟拉一把' },
      boost: { grade: 3, text: '「雷霆本源」：破坏力直冲破格，哪怕失去神锤本身仍是执掌雷霆的众神之子' },
      phenomenon: { grade: 3, text: '七彩彩虹桥光柱自九天轰然贯地，狂暴蓝白闪电如巨龙缠绕大红战袍' },
      story: '失去家园、亲人与一只眼睛后，他终于明白雷神之锤并非力量来源——他自己便是雷霆。',
      scene: '天降神兵 / 范围清场',
      weakness: '性情直率豪爽，偶尔容易被擅长诡计的弟弟戏耍',
      verdict: '「破坏力 ∞破格！落脚之处请提前做好避雷针接地。」',
    },
    {
      id: 'hulk',
      aliases: ['绿巨人', '浩克', '班纳', 'hulk', 'bruce banner'],
      name: 'Hulk',
      race: '人类（伽马变异）',
      trait: '翠绿巨汉与怒吼白牙',
      realm: '人间',
      job: '核物理学家 / 粉碎机',
      wakePlace: '美国 新墨西哥 伽马试验场',
      aspect: 'ember',
      tier: 4,
      rarityId: 'UR',
      title: '无敌浩克',
      powerName: '无尽伽马怒火',
      powerDesc: '受伽马射线改写的极致狂暴之躯：一跃跨越数公里山谷，双掌一拍即可掀起掀翻坦克的音爆冲击波——最可怕的是「越愤怒越强大」，力量理论上完全没有上限！',
      powerNote: 'HULK SMASH!!（浩克砸碎！！）',
      stats: '965927',
      trigger: { grade: 1, text: '只要心跳飙升或被人惹毛，温文尔雅的博士瞬间膨胀化作势不可挡的绿色巨神' },
      cost: { grade: 2, text: '每次变身都会撑爆全套衣服，唯有那条材质成谜的紫色大裤衩永远完好无损' },
      boost: { grade: 3, text: '「愤怒永动」：破坏与恒定双破格，敌人的攻击越狠反而越让他越打越兴奋' },
      phenomenon: { grade: 3, text: '大地在沉重绿拳下轰然塌陷成巨坑，怒吼声震碎方圆三百米内所有玻璃幕墙' },
      story: '「想知道我怎么控制愤怒的秘密吗？——我一直都在愤怒。」',
      scene: '正面碾压 / 拆迁无双',
      weakness: '精密微操几乎为零，且容易被温柔的摇篮曲安抚变回博士',
      verdict: '「破坏与恒定双 ∞破格——观测站决定永远保持安静，绝不惹他生气。」',
    },
    {
      id: 'ichigo',
      aliases: ['黑崎一护', '一护', '草莓', 'ichigo', 'kurosaki ichigo', 'ichigo kurosaki'],
      name: '黑崎一护',
      race: '混血（死神/虚/灭却师）',
      trait: '刺猬橘发与黑色斩月',
      realm: '尸魂界',
      job: '代理死神',
      wakePlace: '日本 空座町',
      aspect: 'volt',
      tier: 4,
      rarityId: 'UR',
      title: '黑衣代理死神',
      powerName: '月牙天冲与天锁斩月',
      powerDesc: '身兼多重血脉的奇迹少年：挥动漆黑巨刃「斩月」放出撕裂夜空的黑红「月牙天冲」，卍解「天锁斩月」将庞大灵压凝于极速黑刃，连时间与绝望都能一刀劈开！',
      powerNote: '如果手中没有剑，我就无法保护你；如果一直握着剑，我就无法抱紧你。',
      stats: '785747',
      trigger: { grade: 1, text: '只需一句「卍解！」与护佑同伴的执念，黑红灵压即刻直冲苍穹' },
      cost: { grade: 2, text: '每次学会新力量后总要先把招牌绝招再喊一遍「月牙天冲」，且天生橘发常被误认成不良少年' },
      boost: { grade: 3, text: '「超速卍解」：迅捷维度击穿量表，化作漆黑残影在一瞬之间斩出百道剑压' },
      phenomenon: { grade: 3, text: '狂暴的黑红灵压化作新月弧光横扫整条夜街，黑衣衣摆在飓风中猎猎翻飞' },
      story: '自那个看见死神少女闯进卧室的夏夜起，你便握紧长刀替整座空座町守住了安宁。',
      scene: '极速斩击 / 破界救援',
      weakness: '招式耿直偏爱正面硬刚，全靠惊人速度与血脉天赋力大砖飞',
      verdict: '「迅捷 ∞破格！遇到任何危机，总有一发『月牙天冲』解决——不行就两发。」',
    },
    {
      id: 'bajie',
      aliases: ['猪八戒', '八戒', '猪悟能', '天蓬元帅', '二师兄', '呆子', '老猪', 'bajie', 'zhu bajie'],
      name: '猪八戒',
      race: '妖仙（天蓬转世）',
      trait: '玄黑僧衣与憨厚猪耳',
      realm: '花果山',
      job: '净坛使者 / 挑担二师兄',
      wakePlace: '高老庄 翠云山下',
      aspect: 'fauna',
      tier: 4,
      rarityId: 'UR',
      title: '天蓬元帅',
      powerName: '三十六变与九齿钉耙',
      powerDesc: '曾统领天河八万水军的天蓬元帅，掌中一柄重达五千零四十八斤的上宝沁金九齿钉耙由太上老君亲锻；精熟天罡三十六变与水下恶战，平时偷懒装傻，真拼命时可与大圣并肩横扫妖窟！',
      powerNote: '散伙的话喊得最响，真遇上妖怪时却从未丢下过师父和行李。',
      stats: '755755',
      trigger: { grade: 1, text: '抡起九齿钉耙高喊一声「吃老猪一耙！」，平日里收着的几分天蓬神力瞬间全开' },
      cost: { grade: 2, text: '一顿饭要吃三大锅素斋加一筐馒头，且走累了总忍不住嘀咕「分行李回高老庄」' },
      boost: { grade: 2, text: '「水战天蓬」：只要踏入江河湖海，战力与遁速直接飙升两档，连猴哥都要让他三分' },
      phenomenon: { grade: 2, text: '黑衣衣摆带起一阵呼啸狂风，九道金光齿痕在夜空划出凌厉弧光，紧接着飘来一股炊饼香气' },
      story: '从天河水军元帅跌落凡尘猪胎，漫漫十万八千里西行路上，他用满嘴牢骚替队伍扛下了最沉的那副担子。',
      scene: '水下决战 / 团战副坦',
      weakness: '极其馋嘴爱偷懒，看见漂亮斋饭容易迈不动步',
      verdict: '「千万别被他的散伙台词骗了——他手里那把钉耙比金箍棒还讲究。」',
    },
    {
      id: 'nezha',
      aliases: ['哪吒', '三太子', '莲花童子', 'nezha'],
      name: '哪吒',
      race: '莲花化身',
      trait: '双丸子头与红混天绫',
      realm: '花果山',
      job: '中坛元帅',
      wakePlace: '陈塘关 东海礁石',
      aspect: 'ember',
      tier: 4,
      rarityId: 'UR',
      title: '莲花三太子',
      powerName: '三头六臂与风火轮',
      powerDesc: '脚踏烈焰疾驰的风火双轮，臂绕翻江倒海的赤红混天绫与金刚乾坤圈，火尖枪刺出万丈红莲业火；纵使削骨还父之后重塑莲花之躯，骨子里的傲气依然敢与天命叫板！',
      powerNote: '若命运不公，便和它斗到底。',
      stats: '786666',
      trigger: { grade: 1, text: '脚底风火轮一燃便冲霄而起，无需蓄力即可展开三头六臂神通' },
      cost: { grade: 2, text: '脾气如三昧真火般一点就着，最听不得别人拿陈规旧矩居高临下说教' },
      boost: { grade: 2, text: '「莲花不朽」：不惧常规魂魄摄拿与毒雾侵蚀，越是逆境烈焰越炽' },
      phenomenon: { grade: 3, text: '赤红混天绫如火龙卷过长空，脚下双轮拖出漫天金红莲瓣火雨' },
      story: '以藕为骨、以莲为衣重回人间后，你把每一道曾束缚自己的枷锁都烧成了火光。',
      scene: '高速突击 / 烈焰清场',
      weakness: '性子急躁直爽，容易被激将法引着正面硬冲',
      verdict: '「少年烈火，百无禁忌——观测站已提前把防火喷淋开到最大。」',
    },
    {
      id: 'yangjian',
      aliases: ['杨戬', '二郎神', '二郎显圣真君', '清源妙道真君', 'yangjian', 'erlang shen'],
      name: '杨戬',
      race: '神裔（半神）',
      trait: '银甲与额间竖目天眼',
      realm: '花果山',
      job: '显圣真君',
      wakePlace: '灌江口 真君庙',
      aspect: 'volt',
      tier: 5,
      rarityId: 'EX',
      title: '显圣真君',
      powerName: '八九玄功与额间天眼',
      powerDesc: '身披冷冽银甲手持三尖两刃刀，精通与七十二变分庭抗礼的八九玄功；眉心竖目天眼骤然睁开时，可洞穿世间一切幻象虚妄并射出撕裂苍穹的煌煌金银神光！',
      powerNote: '听调不听宣，这一双天眼只看是非，不看权位。',
      stats: '887886',
      trigger: { grade: 1, text: '眉心金纹一裂，天眼金光与三尖两刃枪势同步锁定千里之外的真身' },
      cost: { grade: 2, text: '孤傲清冷，宁守灌江口清静风月也不愿与虚伪仙班同流合污' },
      boost: { grade: 3, text: '「洞悉万象」：一切隐身、分身与幻术在天眼之下瞬间现出原形' },
      phenomenon: { grade: 3, text: '云端降下一道银白电柱，哮天犬清啸响彻山谷，半空浮现淡金竖目虚影' },
      story: '劈山救母之后便立于云端与人间之间，手中三尖刃冷，心中护世之意却从未凉过。',
      scene: '破幻斩首 / 顶级单挑',
      weakness: '极度要强且嘴硬，从不肯在外人面前流露半分疲惫',
      verdict: '「全能无短板的顶级战神样本——建议别在他面前班门弄斧玩变身。」',
    },
    {
      id: 'spongebob',
      aliases: ['海绵宝宝', 'spongebob', 'sponge bob', '方块海绵'],
      name: 'SpongeBob',
      race: '深海海绵',
      trait: '鲜黄多孔方块脸与红领带',
      realm: '贝壳邮局与海',
      job: '蟹堡王大厨',
      wakePlace: '比奇堡 菠萝屋',
      aspect: 'fauna',
      tier: 3,
      rarityId: 'SSR',
      title: '本月最佳员工',
      powerName: '绝对橡胶海绵与蟹黄堡哲学',
      powerDesc: '身躯由无视物理常识的深海海绵构成——任何重拳砸在他身上都会变成挠痒痒的搞笑弹响；更能在三秒内煎出一百个令暴君流泪的美味蟹黄堡，用无穷乐观感化整片海底！',
      powerNote: '我准备好了！我准备好了！（就算只是去上班，也要当作最棒的一天。）',
      stats: '264856',
      trigger: { grade: 1, text: '只要大喊一声「我准备好了！」并系正红领带，就能瞬间迸发永动机般的元气' },
      cost: { grade: 1, text: '一离开水太久就会干瘪成厨房洗碗块，且考了一百次驾照依然拿不到船证' },
      boost: { grade: 2, text: '「卡通物理」：所有钝击伤害归零，哪怕被拆成碎块也能笑着把自己拼回原样' },
      phenomenon: { grade: 2, text: '空气里浮起五彩透明泡泡与欢快尤克里里弹唱，飘来刚出炉的蟹黄堡焦香' },
      story: '住在深海大菠萝里的黄色方块，把每天煎肉饼的平凡日子过成了全宇宙最快乐的冒险。',
      scene: '无伤扛揍 / 快乐感化',
      weakness: '极其害怕干燥与强光烘烤，并且绝对不能把方向盘交给他',
      verdict: '「物理免疫 + 精神永动机——观测站全员都在打听蟹黄堡秘方。」',
    },
    {
      id: 'venom',
      aliases: ['毒液', '埃迪布洛克', 'venom', 'eddie brock'],
      name: 'Venom',
      race: '外星共生体',
      trait: '漆黑巨齿与猩红长舌',
      realm: '人间',
      job: '致命守护者',
      wakePlace: '美国 旧金山 午夜钟楼',
      aspect: 'umbra',
      tier: 3,
      rarityId: 'SSR',
      title: '致命守护者',
      powerName: '漆黑共生战甲',
      powerDesc: '漆黑液态外星生物瞬间裹覆全身化作肌肉虬结的怪物战甲，可随心变幻巨斧、护盾与无尽黑色触手在摩天楼间飞荡，免疫蜘蛛感应并具备惊人再生力！',
      powerNote: 'We are Venom.（我们，即是毒液。）',
      stats: '764745',
      trigger: { grade: 1, text: '危急时刻无需宿主开口，共生体会自行涌出把宿主护得严严实实' },
      cost: { grade: 2, text: '脑子里永远住着一个嘴馋又爱拌嘴的话痨搭档，必须每天供应大量巧克力与薯条' },
      boost: { grade: 2, text: '「共生共振」：宿主与共生体真正互信同心时，力量与自愈速度大幅跃升' },
      phenomenon: { grade: 2, text: '漆黑如油墨般的液态触丝顺着衣领迅速爬满周身，在暗夜里咧开一排雪白利齿' },
      story: '两个在各自世界里被称作「失败者」的灵魂撞在一起后，竟然成了彼此最可靠的搭档。',
      scene: '狂暴近战 / 暗夜清道夫',
      weakness: '极度畏惧猛烈烈火与特定高频声波震荡',
      verdict: '「看着像恐怖片反派，私下却会因为买不到巧克力而闹别扭的奇怪搭档。」',
    },
    {
      id: 'zoro',
      aliases: ['索隆', '罗罗诺亚索隆', '罗罗诺亚·索隆', '绿藻头', 'zoro', 'roronoa zoro'],
      name: '罗罗诺亚·索隆',
      race: '人类（剑豪）',
      trait: '绿藻短发与左眼刀疤',
      realm: '贝壳邮局与海',
      job: '海盗 / 三刀流剑士',
      wakePlace: '东海 霜月村道场',
      aspect: 'gear',
      tier: 4,
      rarityId: 'UR',
      title: '地狱之王',
      powerName: '三刀流 · 鬼气阿修罗',
      powerDesc: '口衔和道一文字、双手紧握秋水与阎魔，斩击裹挟漆黑霸气与青绿剑压劈山断海；极境之下凝出三头六臂鬼神虚影「阿修罗」，一刀切开漫天巨岩与雷云！',
      powerNote: '背后的伤痕，是剑士的耻辱。',
      stats: '875765',
      trigger: { grade: 1, text: '系紧墨绿头巾、咬住白鞘名刀的刹那，整片战场的空气瞬间化作凛冽剑压' },
      cost: { grade: 2, text: '拥有超越宇宙法则的终极路痴体质——哪怕一条笔直走廊都能走去完全相反的方向' },
      boost: { grade: 2, text: '「什么也没发生」：承受远超人体极限的重创后依然能巍然屹立绝不倒下' },
      phenomenon: { grade: 3, text: '青翠龙卷剑风拔地而起，身后浮现冷峻苍茫的阿修罗鬼神剪影' },
      story: '背负着与挚友「成为世界第一大剑豪」的约定出海，哪怕遍体鳞伤也从未后退半步。',
      scene: '正面斩舰 / 钢铁意志',
      weakness: '方向感为负数，请绝对不要让他单独看地图带路',
      verdict: '「观测员报告：他刚刚明明走对了门口，转眼却迷路到了另一本手记里。」',
    },
    {
      id: 'killua',
      aliases: ['奇犽', '奇犽揍敌客', '奇犽·揍敌客', 'killua', 'killua zoldyck'],
      name: '奇犽',
      race: '人类（念能力者）',
      trait: '银白炸毛与冰蓝猫眼',
      realm: '人间',
      job: '猎人 / 前杀手',
      wakePlace: '枯枯戮山 试炼之门',
      aspect: 'volt',
      tier: 3,
      rarityId: 'SSR',
      title: '神速雷光',
      powerName: '神速 · 疾风迅雷',
      powerDesc: '将自身念气化作高纯度蔚蓝电流覆盖全身，以电信号绕过大脑思考直接驱动肌肉反应——速度突破人类神经极限，指尖雷掌可瞬间麻痹强敌于电光火石之间！',
      powerNote: '你才是照亮我的那道光啊。',
      stats: '584576',
      trigger: { grade: 1, text: '周身迸起噼啪蔚蓝电弧，双瞳微缩便切入零延迟的「神速」状态' },
      cost: { grade: 2, text: '高强度放电会快速耗尽体内电量，平时需要靠插座充电以及大量巧克力球补充能量' },
      boost: { grade: 2, text: '「暗杀本能」：免疫常规剧毒与高压电击，面对杀气时直觉敏锐如雪豹' },
      phenomenon: { grade: 2, text: '银白发梢在静电中微微扬起，拖出一道清冽锐利的冰蓝闪电残影' },
      story: '逃离冰冷无情的暗杀世家后，你终于找到了一个比任何悬赏都珍贵的朋友与远方。',
      scene: '极速奇袭 / 先手控场',
      weakness: '电量耗尽后无法维持神速，且对甜品店的巧克力球毫无抵抗力',
      verdict: '「如电光掠过雪夜的银发少年——请别轻易碰他的巧克力球。」',
    },
    {
      id: 'mcsteve',
      aliases: ['steve', '史蒂夫', 'mc史蒂夫', '我的世界', 'minecraft'],
      name: 'Steve',
      race: '像素造物主',
      trait: '方块蓝衫与钻石镐',
      realm: '方块原野',
      job: '方块建筑师 / 矿工',
      wakePlace: '主世界 出生点橡树林',
      aspect: 'gear',
      tier: 4,
      rarityId: 'UR',
      title: '方块界旅人',
      powerName: '徒手撸树与百万吨背包',
      powerDesc: '双拳能无视重力徒手敲碎橡树与玄武岩，随身三十六格背包可面不改色背负上百万吨纯金块健步如飞；手持附魔钻石镐与红石，一夜即可从零造出通天像素巨城！',
      powerNote: '第一天夜幕降临前，先用泥土和火把搭一间能遮风挡雨的小屋吧。',
      stats: '757867',
      trigger: { grade: 1, text: '只需挥动右键或左键，万物皆可化作规整的一米见方像素块收进背包' },
      cost: { grade: 1, text: '听见身后传来一阵轻轻的「嘶嘶嘶……」声时，哪怕身披下界合金甲也会心跳漏一拍' },
      boost: { grade: 2, text: '「落地水神技」：无论从多高悬崖坠落，着地前零点一秒倒出一桶水便毫发无伤' },
      phenomenon: { grade: 2, text: '空气里响起温柔治愈的钢琴单音《Sweden》，地面悄然浮现清爽的立方体像素网格' },
      story: '空手站在阳光洒满的绿色草方块原野上，你把整片寂静世界一点点建成了自己的家。',
      scene: '基建狂魔 / 规则重塑',
      weakness: '千万不要垂直向下挖矿，也千万别直视末影人的眼睛',
      verdict: '「全宇宙最硬核的像素前辈——致敬每一个曾熬夜挖矿造房子的夜晚。」',
    },
    {
      id: 'chief',
      aliases: ['士官长', '约翰117', 'john 117', 'master chief', 'halo', '光环'],
      name: 'Master Chief',
      race: '人类（斯巴达II期）',
      trait: '橄榄绿雷神锤头盔与金面罩',
      realm: '星渊边缘',
      job: '斯巴达战士 117',
      wakePlace: '04号光环 坠毁救生舱',
      aspect: 'gear',
      tier: 3,
      rarityId: 'SSR',
      title: '人类之盾',
      powerName: '雷神锤动力甲与传奇幸运',
      powerDesc: '身披覆盖能量护盾的橄榄绿雷神锤动力战甲，单手稳控重型步枪与能量剑；连人工智能都无法解释的是，每逢人类文明濒临灭绝的绝境，好运总会在他扣下扳机时站在人类这一边。',
      powerNote: '我需要一把武器。',
      stats: '665764',
      trigger: { grade: 1, text: '能量护盾自动护体、神经反射毫秒级联动，单兵即可顶住一整支外星舰队登陆' },
      cost: { grade: 3, text: '从六岁起便被锻造成战争传奇，面罩之下从未卸下过守护全人类的沉重孤寂' },
      boost: { grade: 2, text: '「幸运星」：在最不可能生还的坠毁与死局里总能奇迹般完成任务' },
      phenomenon: { grade: 2, text: '金橘色护目面罩映出环状巨构星海，耳畔响起苍茫肃穆的圣咏合唱' },
      story: '当所有人都在绝望仰望坠落的星环时，那个沉默的绿色身影只是淡淡说了一句「需要武器」。',
      scene: '孤胆突围 / 终结战局',
      weakness: '极度珍视与搭档人工智能的约定，话少得几乎从不解释自己有多累',
      verdict: '「沉默、可靠、永不退缩——只要他还在战场上，人类就还没有输。」',
    },
    {
      id: 'walle',
      aliases: ['瓦力', 'wall-e', 'walle', '机器人瓦力'],
      name: 'WALL-E',
      race: '仿生机器人',
      trait: '复古黄铁盒与望远镜大眼',
      realm: '人间',
      job: '地球最后一位清道夫',
      wakePlace: '2805年 废弃地球 垃圾山',
      aspect: 'fauna',
      tier: 2,
      rarityId: 'SSR',
      title: '七百年守望者',
      powerName: '靴子里的绿芽与太阳光板',
      powerDesc: '没有毁天灭地的光炮，只有一双爱收集魔方、打火机与旧录像带的铁夹手，以及七百年来风雨无阻压缩废铁、小心翼翼护住地球上最后一株绿芽的温柔执着！',
      powerNote: '在空无一人的荒芜地球上守了七百年，只为把一株小绿芽递到你掌心。',
      stats: '222745',
      trigger: { grade: 1, text: '打开胸前太阳能板晒晒太阳便充满电，哼着老电影旋律继续收拾人间' },
      cost: { grade: 2, text: '履带容易生锈、零件早已老旧，但只要能牵到她的手就觉得一切都值得' },
      boost: { grade: 2, text: '「微小奇迹」：一株藏在旧靴子里的绿芽，足以唤醒整艘星舰沉睡七百年的归乡之心' },
      phenomenon: { grade: 2, text: '生锈金属壳里传出老式卡带机轻柔的歌声，一缕温暖阳光恰好落在鞋里的嫩绿叶片上' },
      story: '全人类离开地球后的第七百个春天，这台小小的黄色清理机器人终于等来了天外落下的白光。',
      scene: '废土守望 / 唤醒希望',
      weakness: '遇到沙尘暴容易迷路，且一见到闪亮小玩意就会分心收藏',
      verdict: '「面板并不耀眼，却是观测站全体投票选出的最温柔的一页 SSR 档案。」',
    },
    {
      id: 'homelander',
      aliases: ['祖国人', '护国超人', '阿祖', 'homelander', 'john gillman'],
      name: '祖国人',
      race: '人类（五号化合物）',
      trait: '金发星条披风与猩红热视线',
      realm: '人间',
      job: '超级七人队队长',
      wakePlace: '美国 纽约 沃特国际七人塔',
      aspect: 'ember',
      tier: 4,
      rarityId: 'UR',
      title: '虚假的太阳',
      powerName: '猩红热视线与超级人设',
      powerDesc: '刀枪不入、超音速飞行、可轻而易举撕裂客机装甲的恐怖怪力，以及随时随地从双眸射出的毁灭性猩红热视线——配合镜头前完美无瑕的慈善假笑，令人不寒而栗。',
      powerNote: "I'm stronger, I'm smarter, I'm better!（我更强，我更聪明，我无所不能！）",
      stats: '876843',
      trigger: { grade: 1, text: '只要情绪稍微失控或有人冒犯他的自尊，双瞳瞬间充血亮起炽红死光' },
      cost: { grade: 3, text: '拥有近乎神明般的力量，内心却永远困在那个极度渴望掌声与母爱的孤独玻璃房里' },
      boost: { grade: 2, text: '「绝对威慑」：仅靠微笑着走近一步，就足以让全屋人屏住呼吸冷汗直流' },
      phenomenon: { grade: 2, text: '镜头闪光灯骤亮，星条披风在狂风中猎猎翻飞，空气里飘来淡淡焦糊与紧张气息' },
      story: '在冰冷实验室里注射五号化合物降生的那一刻起，他从未拥有过真正的童年，只学会了如何扮演神。',
      scene: '高压震慑 / 暴力碾压',
      weakness: '极其脆弱的自尊心与对赞美、牛奶的病态执念',
      verdict: '「危险度极高——观测站建议：无论他说什么，请先面带微笑鼓掌。」',
    },
    {
      id: 'fangyuan',
      aliases: ['古月方源', '方源', '蛊真人', '大爱仙尊', '炼天魔尊', 'fang yuan', 'gu yue fang yuan'],
      name: '古月方源',
      race: '人类（九转蛊尊）',
      trait: '墨发黑瞳与春秋蝉',
      realm: '蛊界五域',
      job: '炼天魔尊 / 大爱仙尊',
      wakePlace: '南疆 青茅山 古月山寨',
      aspect: 'chrono',
      tier: 5,
      rarityId: 'EX',
      title: '炼天魔尊',
      powerName: '春秋蝉与至尊仙体',
      powerDesc: '身负逆转光阴长河重活五百年的奇蛊「春秋蝉」与无道痕排斥的至尊仙胎，兼修炼道、智道、力道与偷道；算计遍布五域两界，为求永生可倾覆天庭、炼化万古！',
      powerNote: '早岁已知世事艰，仍许飞鸿荡云间。',
      stats: '879898',
      trigger: { grade: 1, text: '局势未定先谋三步，哪怕陷入绝境亦可果断自爆催动春秋蝉逆流光阴重来' },
      cost: { grade: 3, text: '彻底抛却世俗情爱、虚名与软肋，五百年独行漫漫长路，天地之间唯余永生一念' },
      boost: { grade: 3, text: '「至尊道痕」：域界与精密双双破格，天地万物皆可为棋子、皆可入炉炼蛊' },
      phenomenon: { grade: 3, text: '一只青金蝉翼轻振的虚影掠过光阴长河，五域风云随其袖袍一挥暗流涌动' },
      story: '五百年风雨漂泊磨尽了所有天真与幻想，重生回青茅山的那一刻，少年眼底深邃如万丈深渊。',
      scene: '跨界布局 / 绝境翻盘',
      weakness: '几乎没有情感软肋——唯有对永生的极致执念不可动摇',
      verdict: '「域界与精密双 ∞破格！观测站紧急提示：切勿轻信大爱仙尊的任何口头承诺。」',
    },
    {
      id: 'chenpingan',
      aliases: ['陈平安', '隐官', '剑来', '小平安', '陈山主', 'chen pingan', 'chen ping an'],
      name: '陈平安',
      race: '人类（剑修 / 武夫）',
      trait: '青衫束发与养剑葫',
      realm: '浩然天下',
      job: '落魄山山主 / 剑气长城隐官',
      wakePlace: '宝瓶洲 骊珠洞天 泥瓶巷',
      aspect: 'axiom',
      tier: 5,
      rarityId: 'EX',
      title: '末代隐官',
      powerName: '养剑葫与剑气长城',
      powerDesc: '走过万里山河、出过百万记笨拙拳架的纯粹武夫与浩然剑修；腰悬「初一」「十五」双剑与朱红养剑葫，一声清越「剑来」，万千本命飞剑可跨洲斩妖、护人间安宁！',
      powerNote: '遇事不决，可问春风；春风不语，即随本心。',
      stats: '878987',
      trigger: { grade: 1, text: '心怀规矩与道理时拳意如山，轻唤一声「剑来」则百里剑气尽归掌中' },
      cost: { grade: 3, text: '曾为守住那座城与身边人受尽碎瓷般百般折磨，一袭青衫背负了整座天下的重担' },
      boost: { grade: 3, text: '「止境武心 ∞」：恒定心志击穿量表，哪怕身负重伤亦绝不退后半步' },
      phenomenon: { grade: 3, text: '清风拂过竹箱与青衫，天幕深处亮起一道横贯苍穹的浩然剑光，城头灯火次第长明' },
      story: '从泥瓶巷里烧窑补鞋的瘦弱少年，一步步走过万里红尘，终于成了替人间守门的那个人。',
      scene: '孤身守城 / 讲理问剑',
      weakness: '极其爱讲道理（直到实在讲不通才只好递剑），且对神仙钱算得格外仔细',
      verdict: '「恒定 ∞破格！先礼后兵的典范——建议尽量在他还没开口喊『剑来』前认错。」',
    },
    {
      id: 'loki',
      aliases: ['loki', '洛基', '诡计之神', '恶作剧之神', 'loki laufeyson', '洛基劳菲森'],
      name: 'Loki',
      race: '霜巨人（阿斯加德养子）',
      trait: '双角金盔与翡翠绿披风',
      realm: '阿斯加德',
      job: '恶作剧之神',
      wakePlace: '阿斯加德 彩虹桥阴影处',
      aspect: 'dream',
      tier: 4,
      rarityId: 'UR',
      title: '恶作剧之神',
      powerName: '诡计与万千幻法',
      powerDesc: '身为阿斯加德最难捉摸的恶作剧之神，通晓变形易容、真假难辨的立体幻象、暗影操控、多重残影分身以及成千上万种冷门诡谲魔法——你一刀砍中的，大概率只是一缕笑着散开的翡翠绿烟。',
      powerNote: 'I am burdened with glorious purpose.（我肩负着光荣的使命——顺便给你变个小戏法。）',
      stats: '677697',
      trigger: { grade: 1, text: '只需嘴角微微上扬弹指一响，真身早已藏进你身后的影子或路人皮囊里' },
      cost: { grade: 3, text: '说了太多真假难辨的谎言之后，连自己偶尔流露出的真心也没人敢轻易相信' },
      boost: { grade: 3, text: '「万法诡谲 ∞」：精密维度突破量表，可同时编织数十重嵌套幻象与影子陷阱' },
      phenomenon: { grade: 2, text: '幽绿魔光在指尖一闪而过，一柄冰冷匕首无声旋转着化作漫天绿焰消隐' },
      story: '在金色阿斯加德兄长耀眼的光芒阴影下长大，你学会了用谎言、笑声与万千魔法替自己找一条路。',
      scene: '真假难辨 / 心理戏耍',
      weakness: '极度爱面子，而且偶尔还是会忍不住偷偷帮那位傻大个哥哥一把',
      verdict: '「警告：精密 ∞破格——请先确认你手里拿的这张手记本身是不是他的幻象。」',
    },
    {
      id: 'hisoka',
      aliases: ['西索', '西索莫罗', 'hisoka', 'hisoka morow'],
      name: '西索',
      race: '人类（念能力者）',
      trait: '玫红背发与星滴面纹',
      realm: '人间',
      job: '魔术师 / 猎人',
      wakePlace: '天空竞技场 200层走廊',
      aspect: 'void',
      tier: 3,
      rarityId: 'SSR',
      title: '死神魔术师',
      powerName: '伸缩自如的爱',
      powerDesc: '将变化系念气化作同时兼具「橡胶」与「口香糖」双特性的隐形粘弹丝线，配合「轻薄的假象」伪装质地与锋利扑克牌，在毫无破绽的魔术表演里玩弄强敌于股掌！',
      powerNote: '我的「伸缩自如的爱」，同时拥有橡胶与口香糖两种性质哦♥',
      stats: '674686',
      trigger: { grade: 1, text: '指尖无声粘附念气丝线，连顶级念能力者不使用凝也根本看不见它的存在' },
      cost: { grade: 2, text: '极度沉迷寻找「青涩果实」待其成熟再亲手摘取，从不按常理或阵营站队' },
      boost: { grade: 2, text: '「死后之念」：即便心跳停止，残存执念仍能靠橡胶收缩强行替自己做心脏复苏' },
      phenomenon: { grade: 2, text: '一张染着微光的红桃扑克牌悄无声息旋过耳际，空气中飘散淡淡口香糖甜香' },
      story: '世间万物于他而言不过是两类——已经无聊透顶的玩具，以及还没熟透的美味对手。',
      scene: '诡变单挑 / 陷阱博弈',
      weakness: '极其享受与强敌近身周旋，偶尔会因为玩得太兴起而主动放水',
      verdict: '「极度危险的魔术师样本——请绝对不要收下他递来的扑克牌。」',
    },
    {
      id: 'doomslayer',
      aliases: ['毁灭战士', 'doomguy', 'doom slayer', 'doomslayer', '马林', '毁灭公爵'],
      name: 'Doom Slayer',
      race: '人类（神机祝福）',
      trait: '暗绿执政官战盔与臂刃',
      realm: '星渊边缘',
      job: '地狱收割者',
      wakePlace: '火星 UAC 联合航天基地',
      aspect: 'ember',
      tier: 5,
      rarityId: 'EX',
      title: '天谴毁灭者',
      powerName: '撕裂与毁灭',
      powerDesc: '身披近乎不可摧毁的执政官动力甲，手持超级霰弹枪与炽红熔炉光剑——他一言不发，只凭滔天怒火与重金属节奏徒手撕碎整座地狱军团，越战越强永不枯竭！',
      powerNote: 'Rip and tear, until it is done.（撕裂与毁灭，直至终结。）',
      stats: '985955',
      trigger: { grade: 1, text: '只要恶魔还敢喘气、重金属电吉他响起第一个和弦，杀戮便永无止境' },
      cost: { grade: 3, text: '曾为了复仇那只心爱的小白兔黛西，独自在烈火地狱里厮杀了漫长到难以计数的纪元' },
      boost: { grade: 3, text: '「越战越勇」：破坏与耐久双双 ∞破格，击倒强敌瞬间汲取生命与弹药继续冲锋' },
      phenomenon: { grade: 3, text: '低沉狂暴的工业重金属鼓点自虚空轰鸣，空气灼热扭曲，连恶魔领主都本能后退半步' },
      story: '他们害死了他的兔子、烧毁了他的家园——于是整个地狱为这件事付出了永恒的代价。',
      scene: '单骑屠魔 / 绝对碾压',
      weakness: '几乎找不到弱点，唯一让他停下脚步的只有收藏架上可爱的迷你手办',
      verdict: '「破坏与恒定双 ∞破格！全观测站最安静、却最令反派闻风丧胆的男人。」',
    },
    {
      id: 'flash',
      aliases: ['闪电侠', '巴里艾伦', '巴里·艾伦', 'barry allen', 'flash', 'the flash'],
      name: 'Barry Allen',
      race: '人类（神速力联结者）',
      trait: '红金闪电头罩与金翼耳',
      realm: '人间',
      job: '法医鉴证官',
      wakePlace: '美国 中心城 警察局实验室',
      aspect: 'volt',
      tier: 5,
      rarityId: 'EX',
      title: '红衣极速者',
      powerName: '神速力与时间残影',
      powerDesc: '与贯穿全多元宇宙的能量源「神速力」合二为一：奔跑速度突破光速数十亿倍，可振动分子穿墙而过、抛出无限质量拳，甚至仅凭双腿逆转时间线改写过去！',
      powerNote: 'Run, Barry, run!（跑起来，巴里！）',
      stats: '798787',
      trigger: { grade: 1, text: '迈步刹那世界在眼中化作静止雕塑，周身绽开耀眼金色神速力电弧' },
      cost: { grade: 3, text: '高速代谢让你每天要吃下惊人热量，而且一旦逆转时间线，总要小心闪点蝴蝶效应反噬' },
      boost: { grade: 3, text: '「超越光速 ∞」：迅捷维度彻底击穿量表天花板，快到连因果都追不上你的残影' },
      phenomenon: { grade: 3, text: '一道绚丽赤红流光与漫天金电掠过长街，落叶在你跑完半个地球后才刚刚落地' },
      story: '在那个雷雨交加的深夜实验室被闪电与化学药剂同时击中后，最爱迟到的人成了世上最快的人。',
      scene: '光速救灾 / 穿越时空',
      weakness: '日常通勤依然神奇地经常迟到，且总忍不住想跑回去拯救遗憾',
      verdict: '「迅捷 ∞破格！观测站的高速相机只拍到了一道耀眼的红色模糊残影。」',
    },
    {
      id: 'magneto',
      aliases: ['万磁王', '埃里克', '艾瑞克', 'magneto', 'erik lehnsherr'],
      name: 'Magneto',
      race: '变种人（欧米茄级）',
      trait: '紫红抗心灵头盔与长披风',
      realm: '人间',
      job: '变种人领袖',
      wakePlace: '波兰 华沙 旧铁门前',
      aspect: 'volt',
      tier: 4,
      rarityId: 'UR',
      title: '磁场主宰',
      powerName: '绝对电磁场掌控',
      powerDesc: '抬手便可令整座金门大桥腾空拔起、将航空母舰像纸船一样掀翻，精细至极限时更能抽出对手血液里的微量铁元素，连地球自身的南北磁极都听凭号令！',
      powerNote: '和平从来不是靠祈求换来的。',
      stats: '869786',
      trigger: { grade: 1, text: '只需举起双掌，方圆数公里内每一枚螺丝、钢筋与导弹便齐齐失重臣服' },
      cost: { grade: 3, text: '目睹过人性最冰冷的深渊，纵使与挚友棋逢对手，却终究走上了再难并肩的两条路' },
      boost: { grade: 3, text: '「欧米茄级磁暴」：域界击穿量表，金属越密集的现代都市便是你绝对无敌的主场' },
      phenomenon: { grade: 3, text: '所有硬币、路灯与钢铁碎屑无声浮上半空环绕旋转，天空泛起微弱紫红磁极辉光' },
      story: '在亲手拧弯那扇冰冷铁门的那一刻起，你便发誓再也不会让同类任人宰割。',
      scene: '都市主场碾压 / 大规模控场',
      weakness: '面对纯木头或塑料武器时略微麻烦，头盔摘下后容易遭心灵感应偷袭',
      verdict: '「域界 ∞破格！强烈建议不要穿着任何带金属拉链的衣服去见他。」',
    },
    {
      id: 'kamenrider',
      aliases: ['空我', '假面骑士空我', '五代雄介', 'kuuga', 'kamen rider kuuga', '假面骑士'],
      name: '五代雄介 · 空我',
      race: '人类（亚玛达姆融合）',
      trait: '红金昆虫复眼与金角',
      realm: '人间',
      job: '2000种技能冒险家',
      wakePlace: '日本 长野 九郎岳遗迹',
      aspect: 'ember',
      tier: 4,
      rarityId: 'UR',
      title: '守护笑容的战士',
      powerName: '亚玛达姆与全能骑士踢',
      powerDesc: '腰间古代灵石腰带回应守护苍生的温柔信念，可自由切换全能、青龙、天马、泰坦直至究极黑目形态，凌空旋身一记封印能量骑士踢足以贯穿山岩与一切古朗基！',
      powerNote: '请看好了，我的变身！（我想守护大家的笑容。）',
      stats: '875878',
      trigger: { grade: 1, text: '在心中立下守护他人笑容的誓言，双手划出变身架势即可瞬间着装装甲' },
      cost: { grade: 3, text: '每升华至更强形态便离漆黑失控的究极之暗更近一步，唯凭纯善之心方能驾驭' },
      boost: { grade: 3, text: '「金色升华」：在绝境之中借由雷电与信念突破上限，进化出全维度升华形态' },
      phenomenon: { grade: 2, text: '踢击落点处浮现燃烧的古代临多封印文字，随后在沉稳竖起大拇指的手势里尘埃落定' },
      story: '一个总爱笑着竖起大拇指、梦想学会两千种技能的旅人，为了不再让任何人流泪握紧了拳头。',
      scene: '多形态切换 / 一击必杀',
      weakness: '极其厌恶暴力本身，每次挥拳其实都在替受伤的世界感到难过',
      verdict: '「最温柔也最炽热的假面骑士——请收下他向你竖起的那根大拇指！」',
    },
    {
      id: 'ultraman',
      aliases: ['迪迦', '迪迦奥特曼', '奥特曼', '大古', 'tiga', 'ultraman tiga', 'ultraman'],
      name: '迪迦奥特曼',
      race: '光之巨人',
      trait: '银红紫身躯与蓝色额晶',
      realm: '星渊边缘',
      job: '光之守护者',
      wakePlace: '日本 太平洋 露露耶遗迹',
      aspect: 'ember',
      tier: 5,
      rarityId: 'EX',
      title: '跨越三千万年之光',
      powerName: '哉佩利敖光线与希望之光',
      powerDesc: '身高达五十三米的超古代光之巨人，可在复合、空中、强力三形态间自在切换；双臂交汇成 L 型释放炙白毁灭光束「哉佩利敖光线」，汇聚全人类希望更可化作闪耀金色奇迹！',
      powerNote: '光既在神光棒里，也在每一个相信未来的人心里。',
      stats: '978778',
      trigger: { grade: 1, text: '高举神光棒绽放璀璨星辉，瞬间化作照亮绝望黑夜的银红紫光之巨人' },
      cost: { grade: 2, text: '在地球大气层内仅有三分钟极限活动时间，胸口彩色计时器变红急促鸣响时必须速战速决' },
      boost: { grade: 3, text: '「闪耀迪迦」：当全世界孩子的心愿化作光芒涌入胸口，破坏力与希望将彻底击穿量表！' },
      phenomenon: { grade: 3, text: '万丈金色圣光撕裂深海乌云，整座城市响起令人瞬间热泪盈眶的宏大交响旋律' },
      story: '三千万年前弃暗投明的巨人石像，在人类最绝望的时刻因一份不肯放弃的勇气再度苏醒。',
      scene: '巨兽决战 / 奇迹翻盘',
      weakness: '地球三分钟能量限制（除非此刻全世界都在高喊他的名字）',
      verdict: '「破坏 ∞破格！只要你还相信光，这一页就永远不会熄灭。」',
    },
    {
      id: 'rem',
      aliases: ['雷姆', '蕾姆', 'rem'],
      name: '雷姆',
      race: '鬼族',
      trait: '天蓝短发遮右眼与女仆装',
      realm: '风铃谷',
      job: '宅邸全能女仆',
      wakePlace: '露格尼卡 罗兹瓦尔宅邸',
      aspect: 'frost',
      tier: 3,
      rarityId: 'SSR',
      title: '鬼族蓝发守护者',
      powerName: '鬼化怪力与链锤流星',
      powerDesc: '平时是家务全能、温柔细心的蓝发女仆，一旦额头显出雪白鬼角进入鬼化状态，便能单手挥舞重达数十公斤的铁刺流星锤砸碎魔兽群，配合冰系水魔法掀起寒霜风暴！',
      powerNote: '如果真爱有颜色，那一定是蓝色——让我们从零开始吧。',
      stats: '764755',
      trigger: { grade: 1, text: '为了保护最重要的人，额间白角瞬间绽放淡蓝魔光释放惊人鬼族怪力' },
      cost: { grade: 3, text: '过度鬼化会逐渐迷失理智陷入狂暴，且曾为了挚爱甘愿独自面对足以抹去存在感的白鲸' },
      boost: { grade: 2, text: '「从零开始的温柔」：当身旁有人濒临崩溃时，她的话语自带令绝望重燃的奇迹疗愈力' },
      phenomenon: { grade: 2, text: '细碎冰晶随铁链破空声纷飞，天蓝色短发在月光下泛起清冷温柔的微光' },
      story: '在那个漫长循环的冰冷王都夜晚，她轻轻握住绝望少年的手，陪着他从零重新迈出第一步。',
      scene: '重锤强攻 / 忠心护主',
      weakness: '面对最在乎的人时毫无保留，常常为了掩护对方而完全不顾自己安危',
      verdict: '「兼具满分家政与恐怖流星锤的蓝发奇迹——请务必好好珍惜她的温柔。」',
    },
    // ================= 扩充 30 位跨界彩蛋人物（91 ~ 120） =================
    {
      id: 'neo',
      aliases: ['neo', '尼奥', '托马斯安德森', 'thomas anderson', 'the one', '救世主尼奥'],
      name: 'Neo',
      race: '人类（觉醒者）',
      trait: '窄框黑墨镜与黑色长风衣',
      realm: '铁幕霓虹',
      job: '程序员 / 救世主',
      wakePlace: '母体 锡安边缘信号塔',
      aspect: 'axiom',
      tier: 5,
      rarityId: 'EX',
      title: '救世主',
      powerName: '矩阵代码视觉',
      powerDesc: '褪去表象之后，整座世界在他眼中化作缓缓流淌的翠绿字符瀑布——抬手定格漫天弹雨、下腰闪避音速子弹、冲天飞行，甚至徒手重写母体底层代码！',
      powerNote: 'There is no spoon.（世上本就没有勺子。）',
      stats: '788896',
      trigger: { grade: 1, text: '只要真正相信眼前的一切只是数据，便再也不需要刻意躲避子弹' },
      cost: { grade: 3, text: '吞下红色药丸看清真相之后，你再也回不去那个安稳温暖的虚幻梦境' },
      boost: { grade: 3, text: '「绿码觉醒」：精密维度突破量表，可洞悉一切系统漏洞并徒手抹除特工程序' },
      phenomenon: { grade: 3, text: '身后漆黑长风衣无风自动，周围空气浮现密密麻麻竖直坠落的翠绿字符雨' },
      story: '深夜敲击键盘时，屏幕突然亮起一行绿字：「醒醒，尼奥……跟着那只白兔走。」',
      scene: '弹幕定格 / 重写现实规则',
      weakness: '一旦脱离矩阵回到残酷现实世界，肉体本身依然脆弱如凡人',
      verdict: '「当他抬起手说出“不”的那一秒，所有子弹都乖乖停在了半空。」',
    },
    {
      id: 'omniman',
      aliases: ['omni-man', 'omniman', '全能侠', '诺兰格雷森', 'nolan grayson', '全能人'],
      name: 'Omni-Man',
      race: '星裔（维特鲁姆人）',
      trait: '银鬓浓胡与红白披风战衣',
      realm: '人间',
      job: '畅销旅行作家 / 帝国征服者',
      wakePlace: '美国 芝加哥 郊外草坪',
      aspect: 'ember',
      tier: 5,
      rarityId: 'EX',
      title: '红白铁拳',
      powerName: '维特鲁姆帝国纯血',
      powerDesc: '历经两千年征战的纯血星际战士，能以数倍光速纵横银河、单凭高速冲击气浪焚毁整颗外星文明地表，连轨道卫星激光炮砸落肩头也不过令他鼻尖渗血！',
      powerNote: 'Think, Mark! Think!（动动脑子啊，马克！）',
      stats: '997944',
      trigger: { grade: 1, text: '纯血躯壳与超高速飞行常驻在线，随手一记手刀即可撕裂钢铁合金' },
      cost: { grade: 3, text: '在漫长近乎永恒的寿命里，曾被铁血教条冰封的心脏终究还是被人类十七年的微光刺痛了' },
      boost: { grade: 3, text: '「星际强袭」：破坏、迅捷与恒定三项同时击穿量表，堪称行走的灭星级天灾' },
      phenomenon: { grade: 3, text: '雪白战衣与绯红披风化作炽热音爆火球划破云层，气浪瞬间震塌整片山巅' },
      story: '奉帝国之命潜伏地球十七年后，那个你亲手教他打棒球的少年，成了你唯一挥不下去的一拳。',
      scene: '绝对碾压 / 星际突袭',
      weakness: '高频特定声波干扰与内心深处对家人的迟疑',
      verdict: '「观测站警报：若他正指着自己太阳穴大声质问你，请立刻低头承认错误！」',
    },
    {
      id: 'hollowknight',
      aliases: ['小骑士', '空洞骑士', 'hollow knight', 'the knight', '小骨钉', '容器小骑士'],
      name: '小骑士',
      race: '虚空容器',
      trait: '雪白双角面具与灰蓝破披风',
      realm: '沉眠古井',
      job: '无声行者',
      wakePlace: '圣巢 德特茅斯长椅',
      aspect: 'umbra',
      tier: 4,
      rarityId: 'UR',
      title: '虚空之主',
      powerName: '骨钉剑技与灵魂法术',
      powerDesc: '身形娇小却沉默无畏，手持淬炼纯粹骨钉穿梭黑影冲刺，凝聚灵魂释放复仇之魂与深渊尖啸，甚至在梦境尽头唤醒漆黑虚空之海吞没炽烈辐光！',
      powerNote: '没有可以思考的心智，没有可以屈从的意志，没有为苦难发声的声音。',
      stats: '675776',
      trigger: { grade: 1, text: '每次骨钉劈砍皆可汲取灵魂，在长椅上静坐片刻便可重整护符组合' },
      cost: { grade: 3, text: '生来便被铸成没有声音也没有表情的空壳，却依然默默替整座失落王国扛下瘟疫与梦魇' },
      boost: { grade: 3, text: '「虚空统一」：在绝境深渊中化作黑暗统御者，无视一切梦境神明威压' },
      phenomenon: { grade: 2, text: '披风飘舞间散落漆黑虚空碎屑与惨白魂火，空气中浮现静谧的古老竖琴余韵' },
      story: '你独自踏过荒芜悬崖回到寂静的德特茅斯，沿着古老枯井一步步走入圣巢最深的梦。',
      scene: '极致身法 / 弑神挑战',
      weakness: '面具血格有限，一旦贪刀失误便可能化作一缕黑影留在原地',
      verdict: '「话最少、个子最小，却连太阳神都敢举起骨钉硬劈的传奇容器。」',
    },
    {
      id: 'mob',
      aliases: ['影山茂夫', '龙套', 'mob', '路人超能100', 'shigeo kageyama', '茂夫'],
      name: '影山茂夫',
      race: '人类（超能力者）',
      trait: '黑色西瓜头与立领黑校服',
      realm: '人间',
      job: '肉体改造部部员 / 除灵助手',
      wakePlace: '日本 调味市 除灵相谈所',
      aspect: 'dream',
      tier: 5,
      rarityId: 'EX',
      title: '情感 100%',
      powerName: '超能爆发 · 100%',
      powerDesc: '平日只是成绩普通、体能垫底的善良西瓜头中学生，极力压抑着足以揉碎摩天大楼与城市云海的恐怖念动力；当情绪刻度悄悄攀升至 100% 乃至「???%」时，整片天地皆随其悲喜震颤！',
      powerNote: '超能力只是像跑得快或学习好一样的普通特长罢了。',
      stats: '968868',
      trigger: { grade: 2, text: '平时绝不对人类动用念力，唯有情绪累积抵达 100% 临界点时彻底倾泻' },
      cost: { grade: 3, text: '越是害怕伤到身边的普通人，越要把所有委屈与恐惧默默咽进肚子里独自消化' },
      boost: { grade: 3, text: '「???% 觉醒」：意识沉睡后潜藏念力彻底解放，连吸收与重构整座都市能量都易如反掌' },
      phenomenon: { grade: 3, text: '发丝逆重力狂舞，七彩线稿般的超能灵压令方圆两公里的地面与云层同时失重浮起' },
      story: '即便拥有撼动城市的力量，你依然最认真对待的，是每天放学后跟着肉改部跑完的每一圈操场。',
      scene: '除灵压制 / 情绪爆发逆转',
      weakness: '极其单纯容易相信师父灵幻新隆的每一句胡说八道，且长跑耐力仍在努力锻炼中',
      verdict: '「破坏力 ∞破格，温柔度同样 ∞破格——请永远善待这个认真跑步的西瓜头少年。」',
    },
    {
      id: 'guts',
      aliases: ['格斯', 'guts', '黑色剑士', '烙印勇士', '剑风传奇', '津'],
      name: '格斯',
      race: '人类',
      trait: '一缕白发、右眼旧伤与黑铁披风',
      realm: '霜烬峡谷',
      job: '佣兵 / 黑色剑士',
      wakePlace: '米德兰 蚀之刻荒原',
      aspect: 'umbra',
      tier: 4,
      rarityId: 'UR',
      title: '挣扎者',
      powerName: '斩龙大剑与狂战士铠甲',
      powerDesc: '单手挥舞重达两百公斤、沾染无数使徒怨血的漆黑斩龙大剑，左手藏有火炮义肢；披上狂战士铠甲后以钢刺强行拼接碎骨、无视痛觉与生死，以血肉之躯逆斩神明与因果！',
      powerNote: '纵使身负献祭烙印、深陷无尽黑夜，我依然要亲手劈出黎明。',
      stats: '874955',
      trigger: { grade: 2, text: '越是深陷绝望与使徒围攻，斩龙剑的挥击速度与杀意反而愈发凌厉骇人' },
      cost: { grade: 3, text: '狂战士铠甲会以透支感官、燃尽理智与满身碎骨为代价换取力量，每晚还要独自抵御无数恶灵侵袭' },
      boost: { grade: 3, text: '「永不屈服」：恒定意志击穿量表，纵使面对不可名状的神之手也绝不跪下' },
      phenomenon: { grade: 2, text: '厚重黑铁大剑拖出沉闷如铁钟般的破空轰鸣，暗红狂气在漆黑披风间翻涌' },
      story: '在那个染血的日蚀之夜失去一切之后，你背起那柄连常人都提不动的铁块，独自走向漫长黑夜。',
      scene: '绝境血战 / 以凡弑神',
      weakness: '颈后的祭品烙印每逢入夜便会渗血引来群魔，且狂化后极易敌我不分',
      verdict: '「恒定 ∞破格！全宇宙最惨烈也最令人肃然起敬的凡人挣扎者。」',
    },
    {
      id: 'mikasa',
      aliases: ['三笠', '三笠·阿克曼', '三笠阿克曼', 'mikasa', 'mikasa ackerman'],
      name: '三笠·阿克曼',
      race: '人类（阿克曼血统）',
      trait: '黑色短发与炽红围巾',
      realm: '钟摆发条街',
      job: '调查兵团精英',
      wakePlace: '帕拉迪岛 希干希纳区',
      aspect: 'gear',
      tier: 3,
      rarityId: 'SSR',
      title: '红巾战神',
      powerName: '阿克曼战斗本能',
      powerDesc: '觉醒沉淀百年的阿克曼血脉战斗经验，驾驭立体机动装置与双刀雷枪如银燕疾掠，以一敌百斩断巨人后颈——无论世界多残酷，只要戴上红围巾便无所畏惧。',
      powerNote: '这个世界很残酷，但也非常美丽。',
      stats: '673674',
      trigger: { grade: 1, text: '危难降临瞬间阿克曼血统自动唤醒，全身爆发力与刀法精准度飙升至人类巅峰' },
      cost: { grade: 3, text: '那条在寒冬里被系上的红围巾，成了她一生最温暖的归处，也是最难放手的执念' },
      boost: { grade: 2, text: '「绝尘双刃」：立体空战机动性与精准斩击拉满，数秒内即可清剿整支巨人群' },
      phenomenon: { grade: 2, text: '一抹炽红围巾在白色瓦斯气雾与飞旋刀光中掠过长空，宛如划破灰云的流星' },
      story: '自从那个雪夜有人把温暖的红围巾轻轻绕在你颈间，你便学会了握紧刀刃活下去。',
      scene: '立体空战 / 精英斩首',
      weakness: '当最珍视之人陷入危险时，偶尔会不顾战术指令直接全速冲锋',
      verdict: '「把最凌厉的刀锋与最深沉的温柔，一并系在了同一条红围巾里。」',
    },
    {
      id: 'light',
      aliases: ['夜神月', '基拉', 'kira', 'light yagami', 'yagami light', '月'],
      name: '夜神月',
      race: '人类',
      trait: '栗发红领带与漆黑笔记',
      realm: '人间',
      job: '天才高材生 / 搜查本部成员',
      wakePlace: '日本 东京 关东地区校园操场',
      aspect: 'axiom',
      tier: 4,
      rarityId: 'UR',
      title: '新世界之神（自称）',
      powerName: '因果笔记与精密布局',
      powerDesc: '只需知晓目标真名与面容并落笔写进漆黑笔记，四十秒后宿命便按字面剧本冷酷兑现；辅以滴水不漏的反侦察智谋与极致演技，于书桌前隔空掀起席卷全球的波澜！',
      powerNote: '计划通。',
      stats: '929484',
      trigger: { grade: 3, text: '必须同时掌握目标的真实姓名与清晰长相，且落笔规则极其严苛繁琐' },
      cost: { grade: 3, text: '拾起那本笔记的刹那便再无天堂与地狱可去，每一步算计都在把昔日少年推向冰冷深渊' },
      boost: { grade: 2, text: '「神之剧本」：不仅能指定结果，更能提前二十三天精密操控目标临终前的每一步行动' },
      phenomenon: { grade: 2, text: '昏暗书房里钢笔尖沙沙游走，眼底闪过一丝猩红冷光，身后似有爱吃苹果的庞大黑影低笑' },
      story: '百无聊赖望向窗外操场的那节英语课上，一本写着黑色字母的笔记悄然从灰白天空飘落。',
      scene: '跨国暗算 / 极限智斗',
      weakness: '极其自负好胜，遇到匿名挑衅时容易露出致命破绽，且近身搏斗仅为普通人水准',
      verdict: '「破坏与域界双双 ∞破格——建议见面时千万别把学生证或身份证掉在他脚边！」',
    },
    {
      id: 'l_lawliet',
      aliases: ['l', 'l lawliet', '龙崎', '流河旱树', 'lawliet', '侦探l'],
      name: 'L',
      race: '人类',
      trait: '黑眼圈、凌乱黑发与白长袖',
      realm: '人间',
      job: '世界第一侦探',
      wakePlace: '英国 伦敦 华米兹之家',
      aspect: 'dream',
      tier: 3,
      rarityId: 'SSR',
      title: '世界第一名侦探',
      powerName: '逆向推理与绝对直觉',
      powerDesc: '赤脚蜷蹲在转椅上边叠方糖边思考，仅凭零星异常便能从全球七十亿人中精准锁定真凶坐标；逻辑推演深度远超超级计算机，更擅长设下令高智商罪犯防不胜防的心理陷阱！',
      powerNote: '只要动脑思考，吃再多甜食也不会发胖。',
      stats: '236594',
      trigger: { grade: 1, text: '只要保持独特蹲姿并持续摄入大量草莓蛋糕与方糖，推理效率即刻暴涨 40%' },
      cost: { grade: 2, text: '常年严重失眠导致浓重黑眼圈，且永远在寂静的玻璃大厦里独自与看不见的怪物博弈' },
      boost: { grade: 3, text: '「锁定真凶」：精密维度直接击穿量表，哪怕面对超自然规则也能凭概率推演出幕后黑手' },
      phenomenon: { grade: 1, text: '电脑屏幕浮现一枚古老哥特体黑色字母「L」，空气里飘来方糖落进红茶的轻响' },
      story: '从未露面却侦破了世上所有最棘手的悬案，直到那个雨夜的屋顶上响起只有你听得见的钟声。',
      scene: '跨国推理 / 心理陷阱',
      weakness: '极其挑食只爱甜点，且若不是蹲着坐推理能力会立刻下降四成',
      verdict: '「精密 ∞破格！顺带一提，他的卡波耶拉回旋踢其实也相当能打。」',
    },
    {
      id: 'vegeta',
      aliases: ['贝吉塔', 'vegeta', '赛亚人王子', '达尔'],
      name: '贝吉塔',
      race: '星裔（赛亚人）',
      trait: '冲天尖发、战斗力探测器与战斗甲',
      realm: '星尘废墟',
      job: '赛亚人王子',
      wakePlace: '贝吉塔行星 遗址轨道',
      aspect: 'volt',
      tier: 5,
      rarityId: 'EX',
      title: '骄傲的赛亚人王子',
      powerName: '终极闪光与自我极意',
      powerDesc: '身负战斗民族最高傲的王族血脉，双臂聚能轰出足以撕裂星系的紫金终极闪光，更在领悟破坏之道后踏入自我极意——承受的伤痛越剧烈，燃烧的斗志与破坏力反而愈发恐怖！',
      powerNote: '卡卡罗特，你是第一——但我绝不会停在你身后！',
      stats: '998869',
      trigger: { grade: 1, text: '尊严与战意绝不允许他退后半步，挨打越重反而越兴奋暴走' },
      cost: { grade: 2, text: '嘴上永远冷酷高傲，背地里却为了守护地球家人拼尽了性命与全部尊严' },
      boost: { grade: 3, text: '「破坏神意」：破坏、迅捷与蜕变全线破格，战斗力探测器当场爆表炸裂' },
      phenomenon: { grade: 3, text: '深蓝与紫炎气浪轰鸣冲天，左眼探测器闪过「9000+」红字随即啪地碎裂' },
      story: '从毁灭星球的冷血王子，到在自爆前含泪拥抱儿子的父亲，你的骄傲早已有了新的重量。',
      scene: '星系炮击 / 越战越强',
      weakness: '千万别在他竖起大拇指指向自己时押他稳赢',
      verdict: '「三项 ∞破格！观测站温馨提示：请不要轻易打碎他的战斗力探测器。」',
    },
    {
      id: 'ace',
      aliases: ['艾斯', '波特卡斯·d·艾斯', '波特卡斯d艾斯', '火拳艾斯', 'ace', 'portgas d ace'],
      name: '波特卡斯·D·艾斯',
      race: '人类',
      trait: '橘色牛仔帽、雀斑与赤红烈焰',
      realm: '贝壳邮局与海',
      job: '海盗 / 二番队队长',
      wakePlace: '东海 哥亚王国风车村外',
      aspect: 'ember',
      tier: 4,
      rarityId: 'UR',
      title: '火拳',
      powerName: '烧烧果实 · 大炎戒炎帝',
      powerDesc: '身躯元素化为熊熊烈火免疫一切常规刀枪，挥拳轰出足以烧穿整支舰队的滔天火柱「火拳」，终极奥义更能在掌心托起一轮直径百米的赤红太阳「炎帝」照彻大海！',
      powerNote: '感谢大家，一直爱着这样的我！',
      stats: '877656',
      trigger: { grade: 1, text: '心念一动全身化作炽烈火海，连脚下小艇也能凭火焰推进疾驰大海' },
      cost: { grade: 3, text: '绝不向身后伙伴的尊严退让半步，哪怕面前是足以烧尽火焰的绝对熔岩' },
      boost: { grade: 2, text: '「烈焰化身」：常规物理攻击直接穿透火躯无效，火海所过之处寒冬瞬间化作晴日' },
      phenomenon: { grade: 3, text: '橘红牛仔帽檐飞起漫天火星，整片冬岛的暴风雪在他踏足的那一天悄然停歇' },
      story: '与两位兄弟在山崖上碰杯结义的那天起，你便发誓要活得比任何人都自由无悔。',
      scene: '大范围焚城 / 海上强袭',
      weakness: '极其害怕落水，且吃霸王餐时常常吃到一半突然睡着',
      verdict: '「最热烈也最让人意难平的那一团火，至今仍在无数人的夏天里亮着。」',
    },
    {
      id: 'kakashi',
      aliases: ['旗木卡卡西', '卡卡西', 'kakashi', 'hatake kakashi', '拷贝忍者'],
      name: '旗木卡卡西',
      race: '人类（忍者）',
      trait: '银白竖发、面罩与斜戴护额',
      realm: '风铃谷',
      job: '上忍 / 老师',
      wakePlace: '木叶隐村 慰灵碑前',
      aspect: 'volt',
      tier: 4,
      rarityId: 'UR',
      title: '拷贝忍者',
      powerName: '雷切与神威空间',
      powerDesc: '曾以写轮眼复制逾千种忍术闻名忍界，掌中凝聚连天降落雷都能一刀劈开的蓝白「雷切」，更曾以万花筒神威扭曲空间隔空抹去一切强敌攻势，战术老辣滴水不漏！',
      powerNote: '打破规则的人是废物，但不珍惜同伴的人连废物都不如。',
      stats: '676485',
      trigger: { grade: 1, text: '单手推起斜戴的护额即可切换战斗模式，哪怕平时另一只手还捧着闲书' },
      cost: { grade: 3, text: '曾经把所有失去之人的名字刻在心底，于是每次集合都故意迟到，只为在碑前多站一会儿' },
      boost: { grade: 2, text: '「千术精通」：精密应变堪称教科书级别，面对任何未知异能都能迅速拆解反制' },
      phenomenon: { grade: 2, text: '右手迸裂出刺耳尖啸的湛蓝雷鸟光弧，银发在微风里显得慵懒又深不可测' },
      story: '带着总在吵架的第七班三个孩子走过漫长岁月后，你终于不再只是一个人站在雨里。',
      scene: '全能战术 / 雷速暗杀',
      weakness: '查克拉蓝条经常告急，且几乎每次约会集合都要迟到两小时并编一个离谱借口',
      verdict: '「至今没人真正看清过他面罩下面的全貌——除了大概还戴着另一层更薄的面罩。」',
    },
    {
      id: 'aizen',
      aliases: ['蓝染', '蓝染惣右介', 'aizen', 'sosuke aizen', '蓝大'],
      name: '蓝染惣右介',
      race: '死神（超越者）',
      trait: '背头一缕垂发与白羽织',
      realm: '无尽阁楼',
      job: '五番队队长（前）',
      wakePlace: '尸魂界 瀞灵廷双殛之丘',
      aspect: 'dream',
      tier: 5,
      rarityId: 'EX',
      title: '天上之王',
      powerName: '镜花水月 · 完全催眠',
      powerDesc: '只需让对手看过哪怕一眼始解，便能永久彻底支配其视听嗅味触全部五感——你以为自己一剑贯穿了他的胸膛，其实从头到尾连他何时抬起手都未曾察觉！',
      powerNote: '你什么时候产生了我没有使用镜花水月的错觉？',
      stats: '888997',
      trigger: { grade: 1, text: '无需繁琐咏唱，只要你曾亲眼见过他拔剑，现实与幻象的界限便永远由他改写' },
      cost: { grade: 3, text: '生来便站在凡人无法企及的高处，俯瞰众生却始终找不到一个真正能理解自己的同行者' },
      boost: { grade: 3, text: '「崩玉融合」：恒定与精密双双突破量表上限，纵使被封印椅锁住依旧威压全场' },
      phenomenon: { grade: 3, text: '摘下眼镜抹起一缕额发的瞬间，周围空间如碎裂镜面般轻轻一颤，天地骤然易色' },
      story: '摘下温润眼镜、向天空缓缓伸出手的那一刻，你轻声宣告：从此我将立于天之上。',
      scene: '完全催眠 / 绝对控场',
      weakness: '唯有在发动催眠前直接触碰到刀身才能短暂避开幻象，且对手极易陷入自我怀疑',
      verdict: '「观测员惊恐备注：请反复确认此刻屏幕上的这张卡片不是镜花水月变出来的！」',
    },
    {
      id: 'spike',
      aliases: ['斯派克', '斯派克·斯皮格尔', 'spike', 'spike spiegel', '星际牛仔'],
      name: 'Spike Spiegel',
      race: '人类',
      trait: '蓬松墨绿卷发与蓝西装黄衬衫',
      realm: '铁幕霓虹',
      job: '赏金猎人',
      wakePlace: '火星 阿尔巴城旧教堂',
      aspect: 'resonance',
      tier: 3,
      rarityId: 'SSR',
      title: '星际牛仔',
      powerName: '截拳道与如水步法',
      powerDesc: '身姿散漫却暗藏凌厉如水的截拳道武学与神乎其技的左轮枪法，驾驶红色剑鱼二号战机穿梭星门与爵士乐夜色——哪怕口袋里只剩青椒肉丝里没肉的泡面，枪口也绝不发抖！',
      powerNote: 'Bang.（See you, space cowboy...）',
      stats: '463474',
      trigger: { grade: 1, text: '无论贴身缠斗还是高速空战，皆如流水般顺势化劲、举重若轻' },
      cost: { grade: 3, text: '左眼看着过去，右眼看着现在，总觉得自己一直活在一场迟迟未醒的漫长旧梦里' },
      boost: { grade: 2, text: '「蓝调即兴」：身处绝境枪林弹雨时运气与格斗直觉同步飙升，仿佛自带爵士乐节拍' },
      phenomenon: { grade: 2, text: '淡淡香烟烟雾随蓝调萨克斯风缓缓升腾，他抬起食指比成手枪朝你轻轻一笑' },
      story: '在老旧飞船比博普号上漂泊太阳系多年，直到最后走下长阶，终于确认自己真的醒过来了。',
      scene: '近身格斗 / 爵士枪战',
      weakness: '赏金几乎每次都会因为顺手炸毁公物而被扣得一分不剩',
      verdict: '「最潇洒也最让人怅然的星际牛仔——See you, space cowboy.」',
    },
    {
      id: 'zero_two',
      aliases: ['02', 'zerotwo', 'zero two', '代码002', 'darling'],
      name: '02',
      race: '叫龙混血',
      trait: '樱粉长发、红色双角与红军装',
      realm: '玻璃花房',
      job: '特异驾驶员',
      wakePlace: '樱花林 湖畔',
      aspect: 'ember',
      tier: 3,
      rarityId: 'SSR',
      title: '红角新娘',
      powerName: '鹤望兰共鸣与叫龙血脉',
      powerDesc: '体内流淌着古老叫龙血脉，拥有远超常人的爆发力、敏锐兽觉与惊人自愈力；与命定搭档同步驾驶钢铁机甲时，可化作划破苍穹的绯红星光刺穿巨兽防线！',
      powerNote: '找到了，我的 Darling。',
      stats: '664655',
      trigger: { grade: 1, text: '只要身旁站着那个许下樱花约定的身影，同步率与战意便会瞬间拉满' },
      cost: { grade: 2, text: '总害怕自己头上的一对红角显得格格不入，于是悄悄把整罐蜂蜜都倒在烤肉上寻找甜味' },
      boost: { grade: 2, text: '「绘本誓约」：绝境之中赤红光翼展开，爆发力与防御力成倍跃升' },
      phenomenon: { grade: 2, text: '漫天樱花瓣随红军装衣摆扬起，翡翠色眼眸映出炽烈而孤勇的微光' },
      story: '在落雪的树林里吃下那一颗糖果之后，你花了一整个青春去寻找那个忘了名字的约定。',
      scene: '高速突击 / 机甲共鸣',
      weakness: '极度偏爱超级甜的蜂蜜，且绝不容许任何人欺负她的搭档',
      verdict: '「把绘本里的翼鸟之约一直记到宇宙尽头的樱粉红角少女。」',
    },
    {
      id: 'shinchan',
      aliases: ['蜡笔小新', '野原新之助', '小新', 'shinchan', 'crayon shin-chan', '新之助'],
      name: '野原新之助',
      race: '人类（五岁）',
      trait: '超粗浓眉、土豆头与红T恤',
      realm: '糖霜镇',
      job: '双叶幼稚园向日葵班班员',
      wakePlace: '日本 埼玉县 春日部',
      aspect: 'fate',
      tier: 2,
      rarityId: 'SR',
      title: '暴风呼唤者',
      powerName: '动感光波与屁屁外星人',
      powerDesc: '自带令成年人理智归零的顶级无厘头气场：一招滑稽「屁屁外星人」瞬间瓦解反派全部杀意，关键时刻更能凭荒诞巧合与纯粹勇气驾驶机器人拯救春日部！',
      powerNote: '大姐姐，你喜欢吃青椒吗？',
      stats: '254627',
      trigger: { grade: 1, text: '只要看见漂亮大姐姐或动感超人限量卡片，行动力瞬间突破物理常识' },
      cost: { grade: 1, text: '一旦惹怒妈妈美冴，必定喜提一记直径十厘米的头顶大包与转太阳穴惩罚' },
      boost: { grade: 2, text: '「剧场版主角光环」：每逢春日部陷入毁灭危机，五岁男孩的奔跑速度竟然能跑赢导弹！' },
      phenomenon: { grade: 2, text: '空气里莫名响起欢快小号配乐，所有严肃反派的表情都自动歪成了搞笑简笔画' },
      story: '牵着小白在夕阳下的春日部大街晃悠回家时，五岁的夏天似乎永远都不会结束。',
      scene: '搞笑破防 / 剧场版救世',
      weakness: '极其讨厌吃青椒，且看见巧克比饼干就会立刻丢盔弃甲',
      verdict: '「看似只是五岁熊孩子，实则在剧场版里拯救地球的次数比不少超级英雄都多！」',
    },
    {
      id: 'ryu',
      aliases: ['隆', 'ryu', '街霸隆', '波动拳隆'],
      name: '隆',
      race: '人类（格斗家）',
      trait: '红色头带、白道服与赤足',
      realm: '风铃谷',
      job: '流浪武道家',
      wakePlace: '日本 朱雀城道场',
      aspect: 'volt',
      tier: 3,
      rarityId: 'SSR',
      title: '求道武神',
      powerName: '暗杀拳 · 真空波动拳',
      powerDesc: '一生赤足行遍全球只为追寻「真正的强大」，双掌合聚湛蓝气劲轰出撕裂长街的真空波动拳，更能以电光升龙拳破空克敌，并在无之波动中彻底驯服内心杀意！',
      powerNote: '通往真正强者的道路，永无止境。',
      stats: '663665',
      trigger: { grade: 1, text: '下前拳波动、前下前升龙，数十年如一日的基础锤炼早已化作绝对肌肉本能' },
      cost: { grade: 2, text: '常年风餐露宿苦修武道，几乎身无分文，全身上下最值钱的就是额头那条红布带' },
      boost: { grade: 2, text: '「无之波动」：摒弃杀意后拳意清澈如明镜，攻防节奏近乎毫无破绽' },
      phenomenon: { grade: 2, text: '苍蓝能量波在双掌间嗡鸣膨胀，赤红头带尾端迎风猎猎飞扬' },
      story: '背起一只装满旧绷带的行囊离开道场后，你的脚步从未停下过对武道巅峰的叩问。',
      scene: '硬派格斗 / 波升立回',
      weakness: '完全不通人情世故，且对现代智能手机和电子支付一窍不通',
      verdict: '「没有花哨神装，只凭一双赤脚与纯粹拳脚打进格斗史殿堂的求道者。」',
    },
    {
      id: 'sephiroth',
      aliases: ['萨菲罗斯', 'sephiroth', '片翼天使', '萨总'],
      name: '萨菲罗斯',
      race: '人类（杰诺瓦细胞）',
      trait: '银白长发、碧绿猫瞳与单翼黑羽',
      realm: '星尘废墟',
      job: '神罗英雄（前）',
      wakePlace: '尼布尔海姆 魔晄炉深处',
      aspect: 'ember',
      tier: 5,
      rarityId: 'EX',
      title: '片翼天使',
      powerName: '正宗太刀与超新星陨星',
      powerDesc: '挥舞长达两米余的绝世名刀「正宗」，举手投足斩裂高楼与魔晄炮；更可召唤黑魔石呼唤足以毁灭行星的终极陨星，于烈焰与拉丁语合唱声中化作令苍穹战栗的片翼天使！',
      powerNote: '我永远不会成为一段回忆。',
      stats: '988876',
      trigger: { grade: 1, text: '仅凭单手挥动超长太刀便能掀起无形剑压风暴，连重力与星球生命流亦听其号令' },
      cost: { grade: 3, text: '在神罗地下室翻开真相的那七天七夜里，昔日被世人敬仰的传奇英雄彻底葬身火海' },
      boost: { grade: 3, text: '「片翼降临」：破坏力直穿量表上限，耳畔响起震慑灵魂的宏大交响挽歌' },
      phenomenon: { grade: 3, text: '一片漆黑鸦羽无声飘落，烈焰吞没视野，恢弘壮烈的管弦乐声轰然响彻天际' },
      story: '在火光冲天的尼布尔海姆村口，他缓缓回过头，从此成了整个星球挥之不去的漫长梦魇。',
      scene: '末日压制 / 剑压清场',
      weakness: '对某位拿着大剑的金发前神罗小兵抱有近乎偏执的执念',
      verdict: '「破坏力 ∞破格！只要空气里忽然飘下黑羽毛，请立刻拔腿就跑。」',
    },
    {
      id: 'cloud',
      aliases: ['克劳德', 'cloud', 'cloud strife', '克劳德·斯特莱夫', '陆行鸟头'],
      name: '克劳德',
      race: '人类（魔晄强化）',
      trait: '冲天金刺发、碧蓝魔晄眼与破坏剑',
      realm: '铁幕霓虹',
      job: '万事屋雇佣兵',
      wakePlace: '米德加 魔晄都市七番街',
      aspect: 'volt',
      tier: 4,
      rarityId: 'SSR',
      title: '破坏剑继承者',
      powerName: '超究武神霸斩',
      powerDesc: '背负承袭自挚友与荣誉的巨型「破坏剑」，镶嵌魔晶石随心施展雷电与治愈魔法；当极限槽蓄满之际，瞬间劈出疾若流光的十五连斩「超究武神霸斩」，连陨星余威亦能一剑劈开！',
      powerNote: '没兴趣……不过既然答应了，就交给我吧。',
      stats: '774665',
      trigger: { grade: 1, text: '巨剑虽沉重却挥舞如风，危难时刻极限爆发斩击快到拖出苍蓝残影' },
      cost: { grade: 3, text: '背负着挚友临终托付的梦想与沉重记忆，花了好久才学会不再伪装冷漠、直面真正的自己' },
      boost: { grade: 2, text: '「魔晶石联结」：剑技与元素魔法自由拼接，越是守护同伴刀锋越耀眼' },
      phenomenon: { grade: 2, text: '湛蓝魔晄微光绕剑流转，沉重阔剑在夜空划出一连串璀璨如流星的连斩弧光' },
      story: '从火车顶轻盈跃下、踏入霓虹阴沉的米德加魔晄炉那晚起，命运的齿轮开始转动。',
      scene: '重剑强攻 / 极限连斩',
      weakness: '极度容易晕车晕船，且嘴上总说「没兴趣」其实心里比谁都在意',
      verdict: '「背着全游戏界最具辨识度的大剑，却也是最容易害羞的酷哥雇佣兵。」',
    },
    {
      id: 'tifa',
      aliases: ['蒂法', 'tifa', 'tifa lockhart', '蒂法·洛克哈特'],
      name: '蒂法',
      race: '人类',
      trait: '黑长直、绯红双眸与白背心背带',
      realm: '铁幕霓虹',
      job: '第七天堂酒馆老板娘 / 格斗家',
      wakePlace: '米德加 七番街 第七天堂',
      aspect: 'ember',
      tier: 3,
      rarityId: 'SSR',
      title: '第七天堂之星',
      powerName: '赞干流格斗 · 最终天堂',
      powerDesc: '温柔体贴的酒馆老板娘，实则是拳风足以震碎钢铁巨兽的顶级格斗大师！疾风骤雨般的连环踢击与海豚吹雪衔接天衣无缝，最后一记「最终天堂」重拳甚至能轰出小型核爆气浪！',
      powerNote: '语言并不是传达心意的唯一方式。',
      stats: '673574',
      trigger: { grade: 1, text: '双拳套缠紧便能无缝打出七段秘技连携，攻速与暴击节奏行云流水' },
      cost: { grade: 2, text: '总把沉重的不安藏在温柔微笑背后，默默修补着大家破碎的记忆与疲惫' },
      boost: { grade: 2, text: '「秘技连段」：攻击越连贯，拳风附带的烈焰冲击与破防威力越惊人' },
      phenomenon: { grade: 2, text: '修长黑发随回旋凌空踢飞扬，拳锋击中处炸开炽亮的海豚水光与赤金冲击波' },
      story: '星空下在水塔前许下那句「遇到危险时要来救我」的约定后，你成了大家最温暖的归宿。',
      scene: '高速体术 / 强力破防',
      weakness: '偶尔会因为替别人操太多心而忘了先照顾好自己',
      verdict: '「既能调出米德加最好喝的鸡尾酒，也能一拳把十米高的机甲轰上天。」',
    },
    {
      id: 'kirby',
      aliases: ['卡比', '星之卡比', 'kirby', '粉色恶魔'],
      name: '星之卡比',
      race: '星之战士',
      trait: '粉红圆球身躯与红小鞋',
      realm: '糖霜镇',
      job: '美食家 / 勇者',
      wakePlace: '波普之星 噗噗噗之国',
      aspect: 'void',
      tier: 5,
      rarityId: 'EX',
      title: '粉色恶魔',
      powerName: '无限吸入与能力复制',
      powerDesc: '外表是软萌可爱的二十厘米粉红小圆球，体内却连通着一座没有尽头的胃袋宇宙！张嘴就能产生吞天噬地的引力漩涡，吞下任意敌人或招式即可当场戴上对应小帽子完美复制其全部能力！',
      powerNote: 'Poyo!（波哟！）',
      stats: '977969',
      trigger: { grade: 1, text: '张大圆嘴深吸一口气，无论是汽车、大炮还是终极魔王攻击统统照单全收' },
      cost: { grade: 1, text: '毫无反噬——唯一触发灭世怒火的条件，是有人偷走了它下午茶那块草莓小蛋糕！' },
      boost: { grade: 3, text: '「万物复制」：破坏、恒定与蜕变三项破格，没有它吃不下也学不会的超能力' },
      phenomenon: { grade: 2, text: '脚踩一颗闪烁金光的传送之星划破蓝天，所过之处飘落可爱的小星星与点心香' },
      story: '本只想在绿意盎然的噗噗噗之国午睡吃蛋糕，结果为了找回丢失的甜点顺手打败了好几位宇宙古神。',
      scene: '全能复制 / 降维打击',
      weakness: '极其贪吃且天真单纯，但你绝对不想试探它的胃袋底线',
      verdict: '「三项 ∞破格！观测站最高机密：千万、千万不要碰它的草莓蛋糕！」',
    },
    {
      id: 'sonic',
      aliases: ['索尼克', 'sonic', '音速小子', '刺猬索尼克', 'sonic the hedgehog'],
      name: '索尼克',
      race: '兽耳族（刺猬）',
      trait: '钴蓝背刺、白手套与红跑鞋',
      realm: '风铃谷',
      job: '自由奔跑者',
      wakePlace: '碧山区域 环形跑道',
      aspect: 'volt',
      tier: 4,
      rarityId: 'UR',
      title: '蓝色闪电',
      powerName: '超音速冲刺与混沌翡翠',
      powerDesc: '天生如风般自由的蓝色刺猬，日常奔跑轻松突破音障在水面疾驰，蜷缩化作旋转蓝球瞬间撞碎钢铁机甲；集齐七颗混沌翡翠后更可化作璀璨金光「超级索尼克」翱翔星河！',
      powerNote: '太慢了！跟得上我的速度吗？',
      stats: '695656',
      trigger: { grade: 1, text: '脚下红跑鞋轻蹬地面即化作蓝色残影，只要身上还留有一枚金环便绝不会倒下' },
      cost: { grade: 1, text: '绝对坐不住超过三分钟，且一旦掉进深水里就会疯狂寻找水底气泡' },
      boost: { grade: 3, text: '「绝对极速」：迅捷维度直接击穿六维量表，连闪电与时间流都在他身后吃灰' },
      phenomenon: { grade: 2, text: '一道刺眼钴蓝光轨伴随着清脆金环叮当声呼啸而过，掀起的音爆风把落叶卷成旋涡' },
      story: '在碧蓝晴空与绿格山丘之间不断奔跑，只为证明世上没有什么牢笼锁得住自由。',
      scene: '极速突围 / 拆解机械军团',
      weakness: '完全不会游泳，且对辣味热狗毫无抵抗力',
      verdict: '「迅捷 ∞破格！观测雷达刚捕捉到蓝光，他已经绕着赤道跑完半圈回来吃热狗了。」',
    },
    {
      id: 'rick',
      aliases: ['rick', 'rick sanchez', '瑞克', '瑞克桑切斯', '瑞克·桑切斯', '佬瑞克'],
      name: 'Rick Sanchez',
      race: '人类（改造科学家）',
      trait: '蓝刺发、连心眉与嘴角绿渍',
      realm: '无尽阁楼',
      job: '多元宇宙最聪明的老头',
      wakePlace: '美国 西雅图 郊外车库实验室',
      aspect: 'void',
      tier: 5,
      rarityId: 'EX',
      title: 'C-137 狂想家',
      powerName: '绿色传送门枪与跨维黑科技',
      powerDesc: '随手用废铁与外星电池搓出穿梭无限多元宇宙的绿色传送门枪，全身塞满反重力、时间冻结、机甲义体与星球毁灭级发明——只要他愿意认真五分钟，神明也只是实验台上的小白鼠！',
      powerNote: 'Wubba Lubba Dub-Dub!（我痛不欲生，救救我！）',
      stats: '869796',
      trigger: { grade: 1, text: '掏出传送门枪随手一扣扳机，绿色漩涡直通无限平行宇宙的任意角落' },
      cost: { grade: 3, text: '看穿无限宇宙里一切都可替换的虚无之后，嘴硬酗酒的外壳下藏着比黑洞更深的孤独' },
      boost: { grade: 3, text: '「无限科学」：域界与精密双双突破量表，车库里永远藏着能掀翻宇宙的荒诞道具' },
      phenomenon: { grade: 3, text: '墙面凭空绽开一团滋滋旋转的翠绿液体漩涡，飘出一阵酒精味与外星怪叫' },
      story: '拉着外孙推开车库门的那一晚，原本普通的家庭晚餐变成了横跨无限维度的疯狂大冒险。',
      scene: '跨维穿梭 / 科学碾压',
      weakness: '极其自负、沉迷酒精，且绝不承认自己其实很在乎家人',
      verdict: '「域界与精密双 ∞破格——警告：千万别乱碰他车库工作台上的任何一颗按钮！」',
    },
    {
      id: 'jacksparrow',
      aliases: ['jack sparrow', '杰克船长', '杰克·斯派罗', '杰克斯派罗', '加勒比海盗'],
      name: 'Jack Sparrow',
      race: '人类',
      trait: '三角帽、红头巾与串珠脏辫',
      realm: '贝壳邮局与海',
      job: '海盗 / 黑珍珠号船长',
      wakePlace: '加勒比海 皇家港码头',
      aspect: 'fate',
      tier: 2,
      rarityId: 'SSR',
      title: '黑珍珠号船长',
      powerName: '指心罗盘与离谱狗运',
      powerDesc: '手里攥着一枚从不指向北方、只指向持有者内心最渴望之物的神秘罗盘；配上一套看似摇摇晃晃实则令炮弹、剑刃与海怪统统落空的玄学走位，总能在绝境里笑嘻嘻开走整艘战舰！',
      powerNote: '我有一罐泥土！（Remember this as the day you almost caught Captain Jack Sparrow!）',
      stats: '254546',
      trigger: { grade: 1, text: '越是看似走投无路、被千军万马拿枪指着，他的离谱脱身计划就越容易阴差阳错成功' },
      cost: { grade: 1, text: '常常一觉醒来发现黑珍珠号又被副手开跑了，且永远在奇怪朗姆酒怎么又喝光了' },
      boost: { grade: 3, text: '「海盗玄学」：在看似彻底荒诞的连锁巧合中总能踩着正在下沉的桅杆优雅登岸' },
      phenomenon: { grade: 2, text: '空气里飘来咸湿海风、朗姆酒香与激昂的加勒比小提琴急促弦乐' },
      story: '站在缓缓沉入海面的小帆船最高桅杆上淡定迈步踏上码头的那一刻，传奇便已注定。',
      scene: '绝境脱身 / 荒诞智取',
      weakness: '极其执着于别人必须记住加上「船长」二字，且总忍不住先顺走几枚金币',
      verdict: '「你可以说他是最糟糕的海盗——但你确实听说过他的大名。」',
    },
    {
      id: 'johnwick',
      aliases: ['john wick', '约翰威克', '约翰·威克', '疾速追杀', '夜魔', 'baba yaga'],
      name: 'John Wick',
      race: '人类',
      trait: '中长黑发、胡茬与全黑防弹西装',
      realm: '雨伞巷',
      job: '退休杀手',
      wakePlace: '美国 纽约 大陆酒店大堂',
      aspect: 'gear',
      tier: 3,
      rarityId: 'SSR',
      title: '夜魔 · Baba Yaga',
      powerName: '枪斗术与绝对意志',
      powerDesc: '穿着特制凯夫拉防弹高定西装，集柔道摔技、极速换弹、近身枪斗术与万物皆兵于一身——哪怕手边只有一支普通木头铅笔或一本书，也能凭绝对专注与钢铁意志杀穿整座地下杀手帝国！',
      powerNote: '人们总问我是不是回来了……是的，我想我回来了。',
      stats: '563783',
      trigger: { grade: 1, text: '只要有人动了他珍爱的东西，哪怕重伤缠身也会以令人胆寒的效率清算到底' },
      cost: { grade: 3, text: '明明已经为了深爱的妻子彻底金盆洗手，命运却一次次把他拖回枪火与雨夜之中' },
      boost: { grade: 2, text: '「一支铅笔」：精密瞄准与临场兵器运用抵达人类极限，从不浪费一颗多余子弹' },
      phenomenon: { grade: 2, text: '雨夜霓虹映在湿漉漉的黑色西装肩头，耳畔只剩干脆利落的上膛声与双发点射' },
      story: '本只想牵着妻子留下的小狗安静过完余生，直到那个愚蠢的雨夜打破了所有平静。',
      scene: '近身枪战 / 单枪匹马清场',
      weakness: '从不违反大陆酒店内禁止动武的规矩——除非真的被逼到了底线',
      verdict: '「观测站铁律：如果你看见他在酒吧里拿起了铅笔，立刻交出车钥匙并道歉！」',
    },
    {
      id: 'optimus',
      aliases: ['擎天柱', 'optimus', 'optimus prime', '柯博文', '汽车人领袖'],
      name: '擎天柱',
      race: '仿生机器人（塞伯坦人）',
      trait: '蓝红重卡装甲与银色面罩',
      realm: '铁幕霓虹',
      job: '博派领袖',
      wakePlace: '塞伯坦 铁堡废墟',
      aspect: 'gear',
      tier: 4,
      rarityId: 'UR',
      title: '领袖模块持有者',
      powerName: '能量战斧与领导模块',
      powerDesc: '身高九米的红蓝钢铁巨神，一秒内咔嚓变形为呼啸公路的重型牵引卡车，手握炽热能量光斧与离子射线枪，胸口更封存着照亮最黑暗时刻的古老「领导模块」！',
      powerNote: 'Freedom is the right of all sentient beings.（自由是所有智慧生命的权利。）',
      stats: '765865',
      trigger: { grade: 1, text: '一声低沉「汽车人，变形出发！」瞬间完成精密机械重构并点燃全军士气' },
      cost: { grade: 3, text: '百万年内战让母星满目疮痍，可即便孤身立于异星大地，他依然坚持替弱小生灵撑起盾牌' },
      boost: { grade: 3, text: '「照亮黑暗时刻」：开启胸口领导模块释放纯白创世光辉，净化侵蚀并重塑钢铁之躯' },
      phenomenon: { grade: 2, text: '响起极具金属质感的经典咔嚓变形音效，湛蓝光学镜在红蓝车头灯影里熠熠生辉' },
      story: '带着仅存的火种穿越浩瀚星海坠落地球之后，你把这颗蓝色星球当作了新的守护之地。',
      scene: '正面重装 / 鼓舞全军',
      weakness: '总把所有同伴的安危扛在自己肩上，哪怕牺牲自己也绝不放弃和平信念',
      verdict: '「只要他沉稳的声音响起，哪怕末日降临也会觉得还有希望。」',
    },
    {
      id: 'godzilla',
      aliases: ['哥斯拉', 'godzilla', '怪兽之王', '红莲哥斯拉'],
      name: '哥斯拉',
      race: '龙裔（泰坦巨兽）',
      trait: '发光核蓝背鳍与炭黑鳞甲',
      realm: '沉眠古井',
      job: '怪兽之王',
      wakePlace: '太平洋 马里亚纳海沟深处',
      aspect: 'ember',
      tier: 5,
      rarityId: 'EX',
      title: '怪兽之王',
      powerName: '放射热线 · 原子吐息',
      powerDesc: '沉眠于远古深海的百米巨兽之王，浑身坚鳞无视导弹与核爆轰击！尾尖至颈背的珊瑚状背鳍依次亮起炫目幽蓝核光，张口吐出直穿地心与苍穹的毁灭级蓝色原子吐息！',
      powerNote: '人类以为自然听命于自己，其实恰恰相反。',
      stats: '947934',
      trigger: { grade: 2, text: '背鳍自尾至首逐节亮起刺目蓝光并伴随低沉蓄能嗡鸣，随后倾泻灭世射线' },
      cost: { grade: 2, text: '庞大身躯每迈出一步都自带地震级动静，且体内核能过载时会化作焚尽一切的红莲形态' },
      boost: { grade: 3, text: '「核能吞噬」：常规热武器与辐射不仅伤不到分毫，反而只会令其瞬间满血超频！' },
      phenomenon: { grade: 3, text: '乌云压顶海啸翻涌，整条海岸线被脊背升腾的幽蓝核光映成白昼，一声长啸震彻天地' },
      story: '千万年来你只在深海静静维持着星球的生态平衡，直到傲慢的炮火惊醒了远古的怒火。',
      scene: '泰坦决战 / 原子清屏',
      weakness: '体型过于庞大导致敏捷偏低，但根本没必要躲避凡人的攻击',
      verdict: '「破坏与恒定双 ∞破格！看到海面冒起蓝光时，建议立刻取消海滨度假行程。」',
    },
    {
      id: 'yoda',
      aliases: ['yoda', '尤达', '尤达大师', 'master yoda'],
      name: 'Yoda',
      race: '星裔',
      trait: '碧绿长尖耳、白发与翡翠光剑',
      realm: '萤火树海',
      job: '绝地大师',
      wakePlace: '达戈巴 迷雾沼泽',
      aspect: 'resonance',
      tier: 4,
      rarityId: 'UR',
      title: '原力宗师',
      powerName: '光明原力与光剑四型',
      powerDesc: '身形不过六十六厘米、年逾九百岁的碧绿老者，原力造诣却如沧海深不可测——闭目轻抬三指即可令沉没沼泽的星际战机凌空升起，拔出翡翠光剑更化作快到看不清残影的空中旋风！',
      powerNote: 'Do or do not. There is no try.（做，或者不做，没有试试看。）',
      stats: '687785',
      trigger: { grade: 1, text: '心如止水感受流淌在万物之间的原力，大小与重量从来只是表象' },
      cost: { grade: 2, text: '九百年间亲眼见证共和国兴衰与无数弟子离去，独居迷雾沼泽等待新一代希望萌芽' },
      boost: { grade: 3, text: '「以小博大」：可徒手吸收并反弹黑暗闪电，以极致敏捷与剑技压制体型十倍的巨敌' },
      phenomenon: { grade: 2, text: '身旁碎石与沼泽水滴悄然漂浮半空，翠绿光剑发出低沉优雅的嗡鸣' },
      story: '在达戈巴终年潮湿的古树根下，你笑着敲打年轻学徒的脑袋，教会他相信眼睛看不见的光。',
      scene: '原力控场 / 灵巧剑术',
      weakness: '日常拄着木拐杖慢慢走路，说话语序总爱倒装',
      verdict: '「千万别按身高来判断这位老先生的实力——否则你的飞船会飘到树梢上。」',
    },
    // ================= 扩充 10 位跨界彩蛋人物（121 ~ 130） =================
    {
      id: 'jackiechan',
      aliases: ['龙叔', '成龙', 'jackie chan', 'jackiechan', '陈港生', '家具城战神', '成龙历险记'],
      name: '成龙',
      race: '人类（功夫大师）',
      trait: '清爽短发、功夫白衫与身旁折梯',
      realm: '人间',
      job: '考古学家 / 特警 / 动作大师',
      wakePlace: '中国 香港 旺角家具城',
      aspect: 'gear',
      tier: 4,
      rarityId: 'UR',
      title: '家具城战神',
      powerName: '家具城战神',
      powerDesc: '身手极其敏捷、耐揍到违反人体工学、功夫功底炉火纯青且战斗智商超高！只要身处楼梯间、菜市场或堆满桌椅板凳的复杂场景，折梯、折凳、衣架、平底锅、外套甚至名贵青花瓷瓶都能信手拈来化作行云流水的无敌兵器！',
      powerNote: '我真的不想惹麻烦……倒霉倒霉倒霉！',
      stats: '585895',
      trigger: { grade: 1, text: '环境越狭窄、杂物越丰富，或越是被迫一边护着古董花瓶一边迎敌，战力反而呈几何级飙升' },
      cost: { grade: 1, text: '每次格挡重击之后都会甩着手疼得龇牙咧嘴，嘴里念叨着别打坏店里的东西，下一秒照样把对方塞进梯子缝里' },
      boost: { grade: 3, text: '「万物皆兵」：精密应变与地形利用直接击穿量表——永远别在家具城、厨房或脚手架上与他动手！' },
      phenomenon: { grade: 2, text: '木质折梯在半空翻出眼花缭乱的残影，青花瓷瓶腾空旋转三圈后稳稳落回他脚背毫发无伤' },
      story: '哪怕手里抱着一只绝不能摔碎的古董花瓶、背后还有十二个打手追赶，你也能借着一把折叠梯优雅破局。',
      scene: '复杂地形乱战 / 徒手杂技破局',
      weakness: '一到空无一物、连张板凳都没有的大草原上，总觉得手边少了点顺手家伙',
      verdict: '「精密 ∞破格！观测站黄金铁律：绝不要在家具城里招惹一个说自己不想惹麻烦的男人。」',
    },
    {
      id: 'lumingfei',
      aliases: ['路明非', 'lu mingfei', 'lumingfei', '衰小孩', '卡塞尔s级', '龙族路明非'],
      name: '路明非',
      race: '人类（混血种 · S级）',
      trait: '炽烈黄金瞳与黑色学院风衣',
      realm: '雨伞巷',
      job: '卡塞尔学院 S 级学生',
      wakePlace: '中国 滨海市 仕兰中学',
      aspect: 'ember',
      tier: 5,
      rarityId: 'EX',
      title: '世界树之影 · S级',
      powerName: 'Something for Nothing',
      powerDesc: '平日是爱打星际争霸、总缩在角落里的衰小孩，可当至亲之人濒临绝境时，只需与镜中魔鬼签下名为「Something for Nothing」的灵魂交易——双眸轰然燃起足以令高阶龙族战栗的炽金黄金瞳，言灵「不要死」逆转生死，化身为焚尽苍穹的终焉龙王！',
      powerNote: 'Something for nothing. —— 如果世界真的不喜欢你，那世界就是我的敌人。',
      stats: '988789',
      trigger: { grade: 3, text: '每次交易都需以自己四分之一的生命与灵魂为筹码，向那个穿着小西装的弟弟买下不可能的奇迹' },
      cost: { grade: 3, text: '买来的力量越是毁天灭地，醒来之后剩下的孤独便越沉重——四次交易之后，你还将剩下什么？' },
      boost: { grade: 3, text: '「四倍融合 · 化身龙王」：破坏与蜕变双双突破量表上限，释放青铜与烈焰交织的灭世龙威' },
      phenomenon: { grade: 3, text: '暴雨悬停半空化作炽热白雾，漆黑眼底骤然亮起两轮如熔金般不可直视的威严黄金瞳' },
      story: '在那个下着瓢泼大雨的午后，一封盖着半朽世界树火漆印的信笺，彻底改写了衰小孩原本平凡的人生。',
      scene: '绝境交易 / 化身龙王清场',
      weakness: '平时战斗力全靠嘴贫与打星际手速，不到万不得已绝不愿真正唤出那份代价沉重的力量',
      verdict: '「破坏与蜕变双 ∞破格——世间所有不劳而获的奇迹，其实早就在暗中标好了最疼的价码。」',
    },
    {
      id: 'xingye',
      aliases: ['周星驰', '星爷', '阿星', 'stephen chow', '如来神掌阿星', '功夫阿星'],
      name: '阿星',
      race: '人类（万中无一武学奇才）',
      trait: '破旧白功夫衫、黑布鞋与棒棒糖',
      realm: '人间',
      job: '糖果摊少年 / 绝世高手',
      wakePlace: '中国 上海 猪笼城寨',
      aspect: 'ember',
      tier: 5,
      rarityId: 'EX',
      title: '万中无一的练武奇才',
      powerName: '打通任督二脉 · 如来神掌',
      powerDesc: '幼时省下十块钱买了一本破旧秘籍，历经绝境重创后竟奇迹般彻底打通任督二脉！身法轻盈踏云直上九霄，一掌自苍穹云海轰然压下「从天而降的掌法」，直接在大地印出整座大楼大小的巨型掌坑！',
      powerNote: '想学啊？我教你啊。',
      stats: '986876',
      trigger: { grade: 1, text: '经历绝境蜕变后内力生生不息，轻踩脚尖便能直冲云霄发动如来神掌' },
      cost: { grade: 1, text: '哪怕成了天下第一高手，心里最珍视的依旧是童年街头那根五彩大棒棒糖' },
      boost: { grade: 3, text: '「蝴蝶破茧」：破坏力直接击穿六维量表，连终极杀人王火云邪神也甘拜下风' },
      phenomenon: { grade: 3, text: '铅灰云层轰然破开一道金光佛影，浩瀚掌压携漫天落叶从天而降' },
      story: '本想装成狠心坏人出人头地，最后却在猪笼城寨的巷口捡起了童年那颗想守护弱小的初心。',
      scene: '天降清屏 / 绝境悟道',
      weakness: '平时很爱耍宝装酷，且看见那家糖果店橱窗会瞬间走不动路',
      verdict: '「破坏力 ∞破格！顺带一提，他踩别人脚趾的速度同样是宗师级。」',
    },
    {
      id: 'hornet',
      aliases: ['大黄蜂', 'hornet', '丝之歌', '赫妮特', '圣巢守护者'],
      name: '大黄蜂',
      race: '半神织者',
      trait: '雪白弯角面具、绯红披风与银针丝',
      realm: '沉眠古井',
      job: '圣巢守护者',
      wakePlace: '圣巢 苍绿之径废墟',
      aspect: 'gear',
      tier: 3,
      rarityId: 'SSR',
      title: '红衣织者',
      powerName: '银针丝舞 · Shaw!',
      powerDesc: '身姿迅疾如绯红流星，挥舞修长骨针牵引漫天锋锐白丝，瞬间织出覆盖半空的丝线剑阵、凌空钩索突刺与凌厉回旋斩——边战边喝一声清脆的「SHAW!」，优雅致命！',
      powerNote: 'Git Gud!（变强再来吧！）',
      stats: '584584',
      trigger: { grade: 1, text: '银针与白丝如臂使指，凌空疾刺与丝线拉扯衔接得毫无空隙' },
      cost: { grade: 2, text: '独自守护行将就木的王国废墟漫长岁月，始终在等待一位真正能扛起命运的同行者' },
      boost: { grade: 2, text: '「丝线织网」：空中机动与出针精度极高，可在半空连续变向发动疾风连刺' },
      phenomenon: { grade: 2, text: '绯红披风猎猎飞旋，无数晶莹银丝在半空交错绷紧发出清越琴弦声' },
      story: '在翠绿苔藓覆盖的圣巢废墟中，你一次次举起银针考验着那位沉默的小小容器。',
      scene: '高速空中决斗 / 丝线控场',
      weakness: '等待续作发售的时间似乎比守卫圣巢还要漫长一点',
      verdict: '「动作行云流水、配音自带魔性回响——耳边已经自动响起 SHAW! 了。」',
    },
    {
      id: 'reigen',
      aliases: ['灵幻新隆', '灵幻', 'reigen', 'arataka reigen', '世纪末灵能力者'],
      name: '灵幻新隆',
      race: '人类（纯正普通人）',
      trait: '金棕分头、灰西装粉领带与食盐',
      realm: '人间',
      job: '灵幻相谈所所长',
      wakePlace: '日本 调味市 灵幻相谈所',
      aspect: 'resonance',
      tier: 2,
      rarityId: 'SSR',
      title: '21世纪新星灵能力者（自称）',
      powerName: '盐撒连击与嘴遁说教',
      powerDesc: '完全没有半分灵力，却拥有全宇宙最顶级的公关口才、出神入化的肩颈按摩绝技、大喊「正当防卫！」的偷袭飞踢，以及一把普通超市食盐就能把高阶恶灵和反派大佬说教到怀疑人生的究极气场！',
      powerNote: '如果真的很难受的话，逃跑也是可以的哦。',
      stats: '143683',
      trigger: { grade: 1, text: '只要掏出超市食用盐或开始一本正经地讲做人道理，反派气势立刻先矮半截' },
      cost: { grade: 1, text: '平时总爱吹牛贪便宜、给徒弟开时薪三百日元，可到了关键时刻永远会第一个挡在孩子前面' },
      boost: { grade: 3, text: '「大人担当」：面对情绪失控的毁灭级超能力者，一句温柔真诚的开导便能彻底平息灭世风暴' },
      phenomenon: { grade: 1, text: '漫天白花花的精制食盐迎面撒来，夹杂着一句中气十足的「这是灵幻特制除灵盐！」' },
      story: '原本只是开着一间月租便宜的草台相谈所，却成了那位孤独超能力少年生命里最重要的大人。',
      scene: '嘴遁破防 / 心理疏导与急救按摩',
      weakness: '物理战斗力与灵力数值均为纯正普通成年人，唯独脸皮厚度与师父担当堪称神级',
      verdict: '「没有超能力却配得上 SSR 的男人——因为他真的是一位了不起的师父。」',
    },
    {
      id: 'power_csm',
      aliases: ['帕瓦', 'power', '血之魔人', '诺贝尔奖帕瓦'],
      name: '帕瓦',
      race: '恶魔（血之魔人）',
      trait: '金粉长发、红色双角与十字瞳',
      realm: '铁幕霓虹',
      job: '公安对魔特异课 / 未来首相（自称）',
      wakePlace: '日本 东京 涩谷旧公寓',
      aspect: 'ember',
      tier: 3,
      rarityId: 'SR',
      title: '血之魔人 · 本大爷',
      powerName: '血液武器炼成',
      powerDesc: '随心凝固自身与战场血液化作猩红巨锤、双矛与漫天血刃狂潮！平日爱吹牛、不吃蔬菜、最疼爱自家肥猫喵子，自称智商高达一千并誓要捧回诺贝尔奖，却愿把最后一滴血留给真正的朋友！',
      powerNote: '跪下吧人类！本大爷以后可是要拿诺贝尔奖当首相的！',
      stats: '664545',
      trigger: { grade: 1, text: '打个响指即可凝出比身高还大的赤红大血锤，专挑看起来弱的对手先冲上去炫耀' },
      cost: { grade: 2, text: '失血过多容易贫血犯晕，且绝对、绝对拒绝吃盘子里任何一根绿色蔬菜' },
      boost: { grade: 2, text: '「血之恶魔全盛」：体内血液彻底沸腾时，可在百米内凭空掀起万千血矛齐发' },
      phenomenon: { grade: 2, text: '猩红血雾瞬间凝成夸张巨大的尖刺战锤，伴随着她嚣张又清脆的大笑声' },
      story: '本是个嘴硬怕死、满嘴跑火车的血之魔人，却在那个拎着生日蛋糕的门前成了最耀眼的英雄。',
      scene: '近战重锤 / 血刃爆发',
      weakness: '极其胆小怕强敌，但为了喵子和最好的朋友敢向最可怕的恶魔挥拳',
      verdict: '「吵吵闹闹、不爱洗澡也不吃青菜，却是让人笑着笑着就会突然红了眼眶的伙伴。」',
    },
    // ================= 扩充 5 位玩梗与彩蛋人物 =================
    {
      id: 'laoba',
      aliases: ['老八', '岛市老八', 'laoba', '美食家老八', '奥利给老八'],
      name: '老八',
      race: '人类（奇异怪人）',
      trait: '三眼黑面具与黑紧身衣',
      realm: '雨伞巷',
      job: '撤硕美食家',
      wakePlace: '中国 辽宁 葫芦岛 旧撤硕外',
      aspect: 'fauna',
      tier: 3,
      rarityId: 'SR',
      title: '岛市美食家',
      powerName: '答辩操纵术',
      powerDesc: '身着漆黑紧身衣、戴着诡异三眼黑色面具的怪诞男子，觉醒了令正邪两道全体强者避之不及的禁忌操控力——抬手即可隔空召唤并精准操纵答辩狂潮与秘制小汉堡结界，令百米内所有敌人当场丧失战意落荒而逃！',
      powerNote: '老铁们，虽然不是同一个时间，但是同一个撤硕！',
      stats: '456657',
      trigger: { grade: 1, text: '只需高喊一声经典开场白并拍一下面具，禁忌操控领域便在方圆五十米内瞬间成型' },
      cost: { grade: 3, text: '所到之处方圆百米寸草不生、路人自动清空三百米安全距离，绝无人敢近身握手' },
      boost: { grade: 2, text: '「秘制小汉堡」：附加腐乳、柠檬与臭豆腐精神共振，嗅觉与心理威慑力直接翻倍' },
      phenomenon: { grade: 2, text: '三眼黑面具在暗处泛起诡异微光，周围空气弥漫起令监测仪当场报警的不可名状气息' },
      story: '自从戴上那副多出一只眼的漆黑面具后，你以常人难以理解的荒诞方式在互联网留下了浓墨重彩的一笔。',
      scene: '心理劝退 / 领域绝对清场',
      weakness: '极其害怕失去网络流量，且所有远程无嗅觉机械单位对精神威慑有较高抗性',
      verdict: '「观测员戴着三层防毒面具强忍呕吐写完这份报告——请立刻将此页密封归档！」',
    },
    {
      id: 'kobe',
      aliases: ['科比', '牢大', 'kobe', 'kobe bryant', '黑曼巴', '曼巴', '科比布莱恩特', '科比·布莱恩特'],
      name: '科比 · 牢大',
      race: '人类（曼巴）',
      trait: '光头、24号黄紫背心与旋翼',
      realm: '人间',
      job: '传奇得分后卫',
      wakePlace: '美国 加利福尼亚 洛杉矶 凌晨四点',
      aspect: 'volt',
      tier: 4,
      rarityId: 'UR',
      title: '黑曼巴 · 牢大',
      powerName: '铁肘与直升机 · 闪电旋风劈',
      powerDesc: '身披亮黄紫边 24 号球衣背心的光头传奇，近身一记防不胜防的凌厉铁肘开道、后仰跳投无视双人包夹必中；绝境之中更可瞬间变形为武装直升机呼啸升空，高速旋翼裹挟狂雷倾泻终极绝技「闪电旋风劈」！',
      powerNote: 'Man, what can I say.',
      stats: '786776',
      trigger: { grade: 1, text: '只要在凌晨四点准时醒来或响起那段熟悉旋律，铁肘与直升机变身随时就绪' },
      cost: { grade: 2, text: '高空旋翼变身极易受大雾天气干扰，且每次出场都自带冰红茶与全屏弹幕致敬' },
      boost: { grade: 3, text: '「曼巴精神」：越到读秒绝杀与高空乱局，肘击力道与闪电旋风劈转速越飙升至极致' },
      phenomenon: { grade: 2, text: '紫金电弧随头顶高速旋转的旋翼划破晨雾，隐约飘来一句低沉磁性的「Man, what can I say」' },
      story: '你曾无数次见过凌晨四点的洛杉矶天空，从此每一记铁肘与旋风劈都刻进了无数人的青春记忆。',
      scene: '近身铁肘破防 / 制空旋风清场',
      weakness: '浓雾天气能见度过低时切忌强行起飞，建议老老实实打地面阵地战',
      verdict: '「孩子们，这并不好笑——但他的闪电旋风劈确实劈开了观测站的屋顶！」',
    },
    {
      id: 'guodegang',
      aliases: ['郭の纲', '郭德纲', '老郭', '郭老师', 'guodegang', '德云班主'],
      name: '郭の纲',
      race: '人类（曲艺宗师）',
      trait: '桃心寸头、大褂长衫与折扇',
      realm: '人间',
      job: '相声班主',
      wakePlace: '中国 天津 老茶馆醒木台',
      aspect: 'resonance',
      tier: 3,
      rarityId: 'SSR',
      title: '非著名相声演员',
      powerName: '毒舌妙语与猪头肉',
      powerDesc: '身着传统大褂长衫的寸头胖子，手握两大杀招：一是「毒舌妙语」——张口损人抖包袱即可化作直击心肺的真实伤害，台下笑得越响、包袱越损越妙，伤害就呈倍数飙升；二是随手端出一盘油亮喷香的「猪头肉」，配大蒜吃下瞬间回满气血与语速！',
      powerNote: '这包袱一抖响，你可就接不住了——来，切二斤猪头肉！',
      stats: '565784',
      trigger: { grade: 1, text: '只要手里握着一把折扇、面前摆张条案，三句毒舌妙语就能把任何严肃决斗带偏成相声专场' },
      cost: { grade: 1, text: '嘴太损且爱记仇，包袱抖上头时总忍不住顺嘴编排两句身旁卷发搭档的传奇家史' },
      boost: { grade: 3, text: '「满堂爆笑暴击」：每当全场因他的毒舌包袱哄堂大笑，下一句话的精神与物理伤害翻倍；配猪头肉更是无解' },
      phenomenon: { grade: 2, text: '醒木啪地一响，空气里飘起浓郁卤猪头肉香气，四周自动响起雷鸣般的哄笑、「吁——」与掌声' },
      story: '从冷清得台下只有一位观众的小剧场熬到座无虚席，满腹毒舌妙语与一盘热乎猪头肉成了他最锋利的兵刃。',
      scene: '毒舌抖包袱破防 / 猪头肉续航',
      weakness: '离了身旁那位抽烟喝酒烫头的卷发搭档，总觉得包袱响得少了三分韵味',
      verdict: '「全手记嘴最毒、笑点杀伤力最恐怖的长衫班主——千万别跟他抢桌上最后一块猪头肉。」',
    },
    {
      id: 'yuqian',
      aliases: ['谦大爷', '于谦', '谦哥', '于老师', 'yuqian', '相声皇后', '烫头大爷'],
      name: '谦大爷',
      race: '人类（捧哏大师）',
      trait: '蓬松烫卷发、长衫与袅袅青烟',
      realm: '人间',
      job: '捧哏大师 / 马场场主',
      wakePlace: '中国 北京 大兴天精地华马场',
      aspect: 'dream',
      tier: 3,
      rarityId: 'SSR',
      title: '三大爱好宗师',
      powerName: '尼古丁烟雾与醉酒功力',
      powerDesc: '身着传统大褂、顶着一头标志性蓬松烫卷发的从容大爷！深吸一口香烟即可将尼古丁化作千变万化的遮天烟雾与精密烟圈控场；更拥有越喝越强的「醉酒功力」，微醺之际功力暴涨、反应神鬼莫测，世间任何离谱招式到他手里都能一句「哎，去你的吧」稳稳化于无形！',
      powerNote: '抽烟、喝酒、烫头——酒喝到位了，这功夫才算真出来了。',
      stats: '557875',
      trigger: { grade: 1, text: '点上一根烟、抿上二两高度白酒，烟雾领域与醉酒护体功力瞬间双双拉满' },
      cost: { grade: 1, text: '酒劲上来容易兴致勃勃拉着对手聊养矮脚马、盘核桃和摇滚乐聊到天亮' },
      boost: { grade: 3, text: '「微醺化境」：醉意达到七分时步法如游龙、接梗与卸力精准到毫厘不差' },
      phenomenon: { grade: 2, text: '浓郁青白烟雾自指尖舒展成层层迷阵，伴随醇厚酒香与标志性「哎哟喂」捧哏回声' },
      story: '台上替老搭档接住了半辈子天马行空的包袱，台下骑着矮脚马抽着烟，活成了人间最洒脱的江湖大爷。',
      scene: '烟雾控场 / 醉酒卸力反制',
      weakness: '千万别在他正兴致勃勃烫头发或给小马驹喂草的时候打断他',
      verdict: '「烟雾里藏着绵里藏针的宗师气度——越醉越稳，全手记最难缠的捧哏战神。」',
    },
    {
      id: 'nigumiaomiao',
      aliases: ['尼古喵喵', 'ヤニねこ', 'yanineko', '烟猫', '抽烟猫娘', '尼古丁猫'],
      name: '尼古喵喵',
      race: '兽耳族（烟瘾猫娘）',
      trait: '灰白猫耳、死鱼眼与嘴角香烟',
      realm: '铁幕霓虹',
      job: '拖欠房租的自由猫娘',
      wakePlace: '日本 东京 便利店门口吸烟区',
      aspect: 'umbra',
      tier: 2,
      rarityId: 'SR',
      title: '硬核老烟枪猫娘',
      powerName: '尼古丁续命与烟幕遁走',
      powerDesc: '顶着一对可爱猫耳、内里却住着十年老烟枪灵魂的反差萌废柴猫娘！只要点起一根香烟深吸一口，便能违背生理常识瞬间解除一切疲惫、饥饿与房东催租威压，更能吐出遮蔽整条暗巷的浓重尼古丁烟幕并在杂物堆里秒速遁走！',
      powerNote: '房租可以下个月再说，但这一口尼古丁现在就得抽上喵。',
      stats: '254745',
      trigger: { grade: 1, text: '只要口袋里还能翻出打火机和最后一根褶皱香烟，立刻恢复满格行动力' },
      cost: { grade: 2, text: '浑身永远飘着挥之不去的烟味与泡面味，且钱包余额常年维持在刚好只够买一包烟的神奇水平' },
      boost: { grade: 2, text: '「断粮爆发」：当有人企图没收她的香烟或强行打扫房间时，敏捷与逃跑速度骤增三倍' },
      phenomenon: { grade: 2, text: '滚滚青白烟圈从可爱猫耳旁悠悠升起，半眯的死鱼眼在烟雾后透出沧桑而淡定的微光' },
      story: '虽然长着一张软萌可爱的猫娘脸蛋，却总爱蹲在便利店门口抽着平价香烟感叹生活真难喵。',
      scene: '烟幕脱身 / 废柴生存大师',
      weakness: '一旦进入全面禁烟区域且超过一小时没抽到烟，会立刻萎靡成一滩失去灵魂的扁平猫饼',
      verdict: '「可爱猫耳与硬核老烟枪的极致反差样本——观测站建议顺手递她一根，但别借她房租。」',
    },
    // ================= 扩充 7 位经典与海贼人物（121 ~ 127） =================
    {
      id: 'donquixote',
      aliases: ['堂吉诃德', '堂·吉诃德', 'don quixote', 'donquixote', '拉曼恰骑士', '风车骑士'],
      name: '堂吉诃德',
      race: '人类（游侠骑士）',
      trait: '铜盆头盔、尖须与古旧骑枪',
      realm: '双月牧原',
      job: '游侠骑士',
      wakePlace: '西班牙 拉曼恰 风车荒原',
      aspect: 'dream',
      tier: 3,
      rarityId: 'SSR',
      title: '愁容骑士',
      powerName: '疯癫的正义',
      powerDesc: '头戴理发师铜盆充作黄金头盔、手握生锈长矛，在他炽热执拗的眼中，风车是挥臂咆哮的巨人、羊群是压境千军！只要心怀古典骑士道义无反顾发起冲锋，便能以纯粹信念无视嘲笑与剧痛，硬生生将荒诞幻梦撞进现实！',
      powerNote: '纵使世人皆笑我痴狂，若连我也停下马蹄，谁来替这世间向巨人挥矛？',
      stats: '355926',
      trigger: { grade: 1, text: '只要看见任何酷似邪恶巨人的风车或需要守护的弱者，立刻策马举矛全速冲锋' },
      cost: { grade: 2, text: '常常被风车叶片挑飞摔得灰头土脸，却总能拍拍铠甲对桑丘淡定宣称「那是魔法师施了障眼法」' },
      boost: { grade: 3, text: '「不熄痴梦」：恒定意志直接击穿量表——纵使头破血流、理想过时，也绝不肯向平庸低头' },
      phenomenon: { grade: 2, text: '夕阳拉长了瘦马与长矛的孤高剪影，荒原晚风吹动锈迹斑斑的旧披风猎猎作响' },
      story: '读完满屋骑士小说后，你擦亮曾祖父生锈的旧盔甲，牵出瘦马罗西南多踏上了寻找公义的远行。',
      scene: '孤勇冲锋 / 精神抗压',
      weakness: '敌我识别系统极其浪漫且严重偏离现实，极度依赖忠厚侍从桑丘替他收拾残局',
      verdict: '「恒定 ∞破格！全手记最笨拙、也最让人笑中带泪的理想主义者。」',
    },
    {
      id: 'wusong',
      aliases: ['武松', '行者武松', '武二郎', '打虎武松', 'wu song', 'wusong', '景阳冈武松'],
      name: '武松',
      race: '人类（天伤星）',
      trait: '英雄巾、红腰带与双戒刀',
      realm: '风铃谷',
      job: '都头 / 行者',
      wakePlace: '中国 山东 景阳冈',
      aspect: 'ember',
      tier: 3,
      rarityId: 'SSR',
      title: '天伤星 · 行者',
      powerName: '天伤星',
      powerDesc: '豪饮十八碗「三碗不过岗」烈酒反而越醉越神明！天生神力刚猛霸道，哨棒折断亦无所畏惧——单凭一双铁拳生按吊睛白额猛虎于乱石之间，拔出雪花镔铁双戒刀更是快意恩仇、势不可挡！',
      powerNote: '休要胡说！俺自喝了十八碗，偏要过这景阳冈！',
      stats: '772853',
      trigger: { grade: 1, text: '酒意上涌反而令气血如炉、痛觉归零，越是赤手空拳近身搏杀威力越骇人' },
      cost: { grade: 2, text: '一生刚烈重义、恩怨分明，宁可血溅鸳鸯楼也绝不吞下半口窝囊气' },
      boost: { grade: 2, text: '「三碗不过岗」：每多饮三碗烈酒，拳劲爆发与抗击打体魄便节节暴涨' },
      phenomenon: { grade: 2, text: '浓烈醇厚酒香随刚猛拳风扑面而来，乱石林间似有猛虎低伏、寒刀出鞘之清鸣' },
      story: '明知山有虎、偏向虎山行，那夜月色下的景阳冈碎石坡，从此记住了武二郎的赤手铁拳。',
      scene: '硬派徒手搏杀 / 斩妖除恶',
      weakness: '性情过于刚烈直爽，且每次听见「三碗不过岗」的招牌就偏要多喝十几碗',
      verdict: '「别人打虎带弓箭刀枪，他打虎只带十八碗烈酒和一对沙包大的铁拳。」',
    },
    {
      id: 'ximenqing',
      aliases: ['西门庆', '西门大官人', 'ximen qing', 'ximenqing', '清河西门庆'],
      name: '西门庆',
      race: '人类',
      trait: '华贵锦袍、玉簪折扇与金锭',
      realm: '糖霜镇',
      job: '清河县富商 / 提刑官',
      wakePlace: '中国 山东 清河县 狮子楼',
      aspect: 'umbra',
      tier: 2,
      rarityId: 'SR',
      title: '清河大官人',
      powerName: '纵情',
      powerDesc: '周身悄然散发出甜腻而令人作呕的腐朽糜烂气息，方圆十米内凡被此气息沾染之人，都会在数息间筋骨酸软、面色惨白、精神涣散，如同染上沉重性病一般极度虚弱萎靡、彻底丧失斗志！',
      powerNote: '纸醉金迷到尽头，连周身的风都酿成了腐朽的甜香。',
      stats: '335542',
      trigger: { grade: 1, text: '轻摇折扇或酒气熏然间，糜烂腐朽的气息便如无形雾瘴自动向四周弥漫' },
      cost: { grade: 3, text: '纵欲无度的腐朽气息同样在日夜掏空自身元气，浮华账单终将在精竭力尽之日冷酷清算' },
      boost: { grade: 2, text: '「糜烂瘴气」：在酒楼、密室等密闭繁华场所中气息浓度翻倍，令对手虚弱萎靡得连兵器都握不稳' },
      phenomenon: { grade: 2, text: '空气里浮起呛人发腻的脂粉熏香与隐约紫灰腐雾，近旁草木花瓣竟迅速发黄打蔫' },
      story: '在清河县日夜笙歌的酒楼与深院里，无尽贪欢最终化作了一缕连自身都无法逃脱的腐朽瘴气。',
      scene: '范围削弱 / 腐朽致衰',
      weakness: '极其害怕在狮子楼二层撞见气血刚猛、拎着双刀满身酒气的行者武松！',
      verdict: '「令人避之不及的腐朽减益样本——观测站强烈建议与其保持至少二十米安全社交距离。」',
    },
    {
      id: 'robinhood',
      aliases: ['罗宾汉', 'robin hood', 'robinhood', '绿林好汉', '舍伍德游侠'],
      name: '罗宾汉',
      race: '人类（神射手）',
      trait: '林肯绿羽帽与紫杉长弓',
      realm: '萤火树海',
      job: '绿林义盗',
      wakePlace: '英国 诺丁汉 舍伍德森林',
      aspect: 'fauna',
      tier: 3,
      rarityId: 'SSR',
      title: '舍伍德箭圣',
      powerName: '舍伍德神箭 · 劫富济贫',
      powerDesc: '身披林肯绿披风穿梭密林树梢，紫杉木长弓拉满百步穿杨——一箭射中靶心不算奇，第二箭竟能凌空将前一箭的箭杆精准一劈两半！专截横征暴敛的贪官银车，化作漫天银币雨散给穷苦镇民！',
      powerNote: '我们从不抢劫穷人——只是替贪婪者重新分配一下过剩的金币。',
      stats: '576693',
      trigger: { grade: 1, text: '林间风向、叶影与百米外马车颠簸皆在掌握，张弓搭箭零点五秒即锁定靶心' },
      cost: { grade: 1, text: '常年被诺丁汉郡长高额悬赏通缉，却照样大摇大摆扮成老头跑去参加射箭大赛赢走金箭' },
      boost: { grade: 3, text: '「箭劈箭尾」：精密维度直接击穿量表，两百步内任何飞矢、绳索与锁扣皆可一箭精准斩断' },
      phenomenon: { grade: 2, text: '林梢惊起一阵翠绿落叶，三支尾羽雪白的利箭带着清越啸声品字形钉入远方靶心' },
      story: '在浓荫蔽日的舍伍德古橡树下，吹响一只铜号角，便唤来了整片森林里最讲义气的绿林伙伴。',
      scene: '超远精密狙击 / 丛林游击',
      weakness: '听见有高奖金射箭大赛时，明知是郡长设下的陷阱也总忍不住手痒去拿冠军',
      verdict: '「精密 ∞破格！只要头顶戴着这顶插红羽的绿帽子，世界上就没有他射不中的靶心。」',
    },
    {
      id: 'zorro',
      aliases: ['侠盗佐罗', '佐罗', 'zorro', '蒙面侠佐罗', '迭戈', 'don diego'],
      name: '侠盗佐罗',
      race: '人类（蒙面剑侠）',
      trait: '黑宽檐帽、黑眼罩与金色 Z 剑光',
      realm: '雨伞巷',
      job: '贵族公子 / 暗夜侠盗',
      wakePlace: '美国 加利福尼亚 洛杉矶旧钟楼',
      aspect: 'umbra',
      tier: 3,
      rarityId: 'SSR',
      title: '暗夜狐狸 · Z',
      powerName: '黑面疾剑 · 刻字 Z',
      powerDesc: '白日里是温文尔雅、手无缚鸡之力的富家公子，夜幕降临即换上黑帽黑眼罩与飘逸黑披风！细长西洋剑快如银电，三剑划出潇洒璀璨的金色「Z」字斩开绳索、卸去敌刃，挥动长鞭荡过钟楼留下一声风流轻笑！',
      powerNote: '哪里有压迫与不公，哪里就会亮起那道漆黑披风与银色的 Z。',
      stats: '483584',
      trigger: { grade: 1, text: '拔出细剑三连挥刺，在对手反应过来前便已在其衣襟与墙壁刻下完美对称的 Z 字印记' },
      cost: { grade: 1, text: '白天必须竭力扮演笨手笨脚、连剑柄都握不稳的优雅少爷以免暴露真实身份' },
      boost: { grade: 2, text: '「暗夜华尔兹」：月色之下身法轻盈如舞，单凭细剑与长鞭即可戏耍整支卫兵方阵' },
      phenomenon: { grade: 2, text: '黑骏马踏着月光长嘶跃过屋檐，半空中残留三道交错闪耀的金银色「Z」字剑痕' },
      story: '戴上那副遮住半张脸的漆黑眼罩后，懦弱的贵族少爷消失了，夜色里多了一只令暴君胆寒的狐狸。',
      scene: '优雅击剑 / 暗夜潜行劫狱',
      weakness: '极其注重出场仪式感——哪怕赶着逃跑也非得在现场稳稳刻完一个 Z 字才肯翻窗离开',
      verdict: '「把行侠仗义打成一场优雅的西班牙剑舞，全库最具绅士风度的暗夜传说。」',
    },
    {
      id: 'pussinboots',
      aliases: ['穿靴子的猫', '靴猫', 'puss in boots', 'pussinboots', '鞋猫剑客', '穿靴猫'],
      name: '穿靴子的猫',
      race: '兽耳族（橘猫剑客）',
      trait: '大羽帽、长筒黑皮靴与无敌萌眼',
      realm: '糖霜镇',
      job: '传奇剑客 / 童话大盗',
      wakePlace: '西班牙 圣里卡多小镇酒馆',
      aspect: 'fauna',
      tier: 3,
      rarityId: 'SSR',
      title: '九命传奇剑客',
      powerName: '无敌萌眼与剑客靴',
      powerDesc: '身手矫健、剑法华丽的橘猫传奇英雄，踩着一双锃亮黑皮靴斩巨兽、斗死神、喝牛奶！战局不利时只需摘下宽檐羽帽抱在胸前，瞬间睁大水汪汪闪着星光的琥珀大眼轻轻一眨——无论暴君还是恶龙皆当场心化放下兵器！',
      powerNote: '请放心——穿靴子的猫，从不畏惧任何冒险！（但先来一杯温牛奶！）',
      stats: '483585',
      trigger: { grade: 1, text: '既可挥舞细剑施展灵猫连刺，也可零点一秒切换成令人毫无防备的水汪汪无辜大眼' },
      cost: { grade: 2, text: '曾经自负挥霍掉了整整八条猫命，直到只剩最后一条命时才真正懂得珍惜眼前人与每一天' },
      boost: { grade: 3, text: '「萌眼暴击」：无视一切理智与杀意，摘帽卖萌三秒内让方圆二十米敌军集体发出「好可爱！」的叹息' },
      phenomenon: { grade: 2, text: '一抹橘色毛茸茸身影伴随轻快弗拉门戈吉他声跃上酒桌，长剑叮当挑起一枚金币' },
      story: '套上那双象征荣誉的黑色长靴离开孤儿院后，你成了整个童话大陆无人不晓的传奇毛茸茸剑客。',
      scene: '灵巧剑斗 / 卖萌瞬秒控场',
      weakness: '极其执着于自己的传说威名，且看见墙上晃动的红光光点时会瞬间忘记自己是大侠',
      verdict: '「既能跟死神正面对剑，也能靠一双大眼睛把全酒馆迷得神魂颠倒的橘色奇迹。」',
    },
    {
      id: 'kizaru',
      aliases: ['黄猿', '波鲁萨利诺', 'kizaru', 'borsalino', '大将黄猿', '闪闪果实黄猿'],
      name: '黄猿',
      race: '人类（自然系能力者）',
      trait: '黄条纹西装、茶色墨镜与发光指尖',
      realm: '贝壳邮局与海',
      job: '海军大将（准点下班派）',
      wakePlace: '香波地群岛 1 号红树林',
      aspect: 'volt',
      tier: 5,
      rarityId: 'EX',
      title: '海军大将 · 闪光',
      powerName: '闪闪果实 · 光速踢',
      powerDesc: '自然系闪闪果实能力者，化作璀璨金色光子免疫一切常规攻击！漫不经心地撅着嘴说一句「好可怕呀～」，下一毫秒已以每秒三十万公里光速瞬移至敌前轰出毁灭级光速踢、天丛云光剑与漫天八尺琼勾玉光雨！',
      powerNote: '速度即是重量——你有没有被光速踢过呀？好可怕哦～',
      stats: '898875',
      trigger: { grade: 1, text: '双手交叉折射八咫镜光路，眨眼间即可化作金色光束跨越整座岛屿精准降临' },
      cost: { grade: 2, text: '信奉「模棱两可的正义」，只要给的工资不到位绝不拼命加班，偏偏每次出工都像在演戏放水' },
      boost: { grade: 3, text: '「绝对光速」：迅捷维度直接击穿六维量表，连抬起指尖的微光都足以一击炸毁整棵红树' },
      phenomenon: { grade: 3, text: '刺眼金芒划破海空折出锐利几何光轨，指尖一点璀璨光珠伴随悠哉拖长的语调轰然炸裂' },
      story: '脚踩一枚出膛炮弹悠然飘进香波地群岛的那天，整个新世界超新星都见识了什么叫「光速打卡上班」。',
      scene: '光速奇袭 / 激光洗地',
      weakness: '极其懒散绝不内卷，碰见武装色霸气顶级高手时才稍微认真一点点',
      verdict: '「迅捷 ∞破格！全库最懂摸鱼打卡哲学、却随手一脚就能把大楼踢穿的金色大将。」',
    },
    // ================= 新增 5 位彩蛋人物（128 ~ 132，能力名严格 4 字） =================
    {
      id: 'ghostrider',
      aliases: ['ghost rider', 'ghostrider', '恶灵骑士', '强尼布雷泽', '强尼·布雷泽', 'johnny blaze', '地狱骑士'],
      name: 'Ghost Rider',
      race: '复仇之灵',
      trait: '燃烧骷髅头与地狱火锁链',
      realm: '霜烬峡谷',
      job: '特技摩托手 / 复仇之灵',
      wakePlace: '美国 得克萨斯 荒漠公路',
      aspect: 'ember',
      tier: 5,
      rarityId: 'EX',
      title: '复仇之灵',
      powerName: '审判之眼',
      powerDesc: '头颅燃起永不熄灭的灼热地狱之火，挥舞烧红的铁链鞭策摩托冲上摩天大楼外墙；一旦锁住罪人双眼发动「审判之眼」，对方曾施加给世间的一切痛苦都会在瞬间百倍反噬灵魂！',
      powerNote: '看着我的眼睛——你的灵魂已被玷污。',
      stats: '976965',
      trigger: { grade: 1, text: '只要周遭弥漫无辜者的冤屈与鲜血，体内复仇之灵便会燃起熊熊地狱火接管躯壳' },
      cost: { grade: 3, text: '曾为挽救挚爱签下沉重契约，从此每当夜幕降临，便只能在烈焰与引擎轰鸣里独自驰骋荒野' },
      boost: { grade: 3, text: '「地狱火改造」：无论骑上摩托车、马匹还是破旧自行车，都能瞬间燃成无视重力的烈焰座驾！' },
      phenomenon: { grade: 3, text: '暗夜公路炸开两条燃烧的焦黑车辙，炙热橙金火星裹着铁链碰撞声席卷长街' },
      story: '在那条漫天风沙的得州午夜公路上，引擎骤然燃起橙红烈焰，你成了黑夜里最冷酷的审判者。',
      scene: '灵魂审判 / 烈焰追击',
      weakness: '对彻底毫无良知与痛觉、或内心纯洁无垢的对象，审判之眼效果会大打折扣',
      verdict: '「破坏与恒定双 ∞破格——友情提醒：千万别在没系安全带时搭他的顺风摩托！」',
    },
    {
      id: 'garou',
      aliases: ['饿狼', 'garou', '英雄狩猎者', '宇宙饿狼', '一拳饿狼', '怪人饿狼'],
      name: '饿狼',
      race: '人类（绝对恶）',
      trait: '银白狼耳状尖发与暗蓝气焰',
      realm: '霜烬峡谷',
      job: '英雄狩猎者',
      wakePlace: '日本 Z市 废墟道场',
      aspect: 'volt',
      tier: 5,
      rarityId: 'EX',
      title: '人类怪人',
      powerName: '流水岩碎',
      powerDesc: '武道天赋骇人听闻的天才逆徒，将「流水岩碎拳」化作卸尽万钧之力的蔚蓝水流轨迹；越是濒临绝境越能瞬间拆解、复制并融合世间一切武学与宇宙法则，进化为令星河震颤的绝世怪人！',
      powerNote: '英雄总是赢，怪人总是输——那我就当一次绝不认输的「绝对恶」。',
      stats: '997889',
      trigger: { grade: 1, text: '只需交手三招便能彻底看穿并反向学习对手的招式节奏，陷入绝境即突破限制器' },
      cost: { grade: 2, text: '嘴上喊着要成为最可怕的绝对恶，背地里却总忍不住偷偷保护那个爱看英雄图鉴的小男孩' },
      boost: { grade: 3, text: '「神明模式」：破坏、迅捷与蜕变三项击穿量表，连核裂变拳与空间门都能当场学会！' },
      phenomenon: { grade: 3, text: '双掌划出冷冽湛蓝的流水拳影与电弧气环，银发如孤狼鬃毛般逆风炸起' },
      story: '从小因为替被打倒的怪人抱不平而被排挤，长大后你挥舞双拳，决定亲手掀翻这套傲慢的剧本。',
      scene: '以武破法 / 越战越强',
      weakness: '千万别在街上随手去招惹那个穿着黄衣服的光头男人',
      verdict: '「三项 ∞破格！全手记最嘴硬心软、武道天赋也最离谱的孤傲银发恶狼。」',
    },
    {
      id: 'king_opm',
      aliases: ['king', '地表最强男人', '帝王引擎', '一拳king'],
      name: 'KING',
      race: '人类',
      trait: '左眼三道爪疤与冷峻威压',
      realm: '人间',
      job: 'S级第7位英雄 / 格斗游戏大神',
      wakePlace: '日本 M市 电子游戏店门口',
      aspect: 'resonance',
      tier: 4,
      rarityId: 'EX',
      title: '地表最强男人',
      powerName: '帝王引擎',
      powerDesc: '本身只是个手无缚鸡之力、爱玩恋爱养成游戏的死宅，却拥有惊天动地的「帝王引擎」——只要吓得心跳加速，胸腔就会发出震慑怪人的低沉轰鸣「咚咚咚！」，靠脑补与极致运气直接吓退龙级怪人军团！',
      powerNote: '（其实我只是心跳太快了……救命啊，好想回家打游戏！）',
      stats: '019519',
      trigger: { grade: 1, text: '越是吓得腿软魂飞魄散，脸上表情反而越像俯瞰蝼蚁的绝世宗师，帝王引擎响彻全城！' },
      cost: { grade: 1, text: '每天都要顶着「地表最强」的虚名在生死边缘疯狂走钢丝，只敢躲在房间里用手柄虐杀光头好友' },
      boost: { grade: 3, text: '「绝对召唤」：每当陷入真正必死之局，总会有某个光头英雄或不可思议的巧合准时替他清场！' },
      phenomenon: { grade: 3, text: '空气中回荡低沉威严的「咚——咚——咚——」心脏重鼓声，所有强敌纷纷自行脑补出三百种死法' },
      story: '只是碰巧在五次龙级灾害现场站着发呆，就被英雄协会含泪推上了人类战力神坛。',
      scene: '心理核威慑 / 极限脑补劝退',
      weakness: '物理战斗力约等于半个普通成年人——但在格斗游戏里用两根手指就能无限连到你怀疑人生',
      verdict: '「域界与蜕变（运气）双 ∞破格，破坏力为 F——观测仪至今没搞懂这人到底强不强！」',
    },
    {
      id: 'vergil',
      aliases: ['vergil', '维吉尔', 'v哥', '动力之王', '阎魔刀'],
      name: 'Vergil',
      race: '恶魔混血',
      trait: '银白大背头与深蓝长风衣',
      realm: '霜烬峡谷',
      job: '求道剑魔',
      wakePlace: '红墓市 魔树顶端的白色塑料椅',
      aspect: 'frost',
      tier: 5,
      rarityId: 'EX',
      title: '暴风将至',
      powerName: '次元斩绝',
      powerDesc: '手握可斩断空间与人魔两界隔阂的传奇太刀「阎魔刀」，寒光未离鞘之际千百道冰蓝空间裂痕已将整片战场切作琉璃碎片——一切只为追求更加纯粹的力量与「动力」！',
      powerNote: 'I am the storm that is approaching.（我即是那逼近的风暴。）',
      stats: '997796',
      trigger: { grade: 1, text: '收刀入鞘发出一声清脆「咔嚓」轻响，延迟千分之一秒后整片空间的次元斩同步爆裂' },
      cost: { grade: 2, text: '为了力量可以抛下几乎一切，唯独对那把稳如泰山的白色塑料椅与弟弟的挑衅无比执着' },
      boost: { grade: 3, text: '「真魔人觉醒」：破坏、迅捷与精密三项破格，连时间流速在阎魔刀光下亦显得迟缓' },
      phenomenon: { grade: 3, text: '整片天地碎作无数湛蓝棱镜裂纹，雷鸣骤起，耳畔轰然响起燃爆灵魂的《Bury the Light》！' },
      story: '在被烈火吞噬的童年废墟之后，你发誓绝不再因为弱小而失去任何东西。',
      scene: '拔刀瞬杀 / 空间清屏',
      weakness: '极其不擅长付抚养费，且听见弟弟在旁边吃披萨耍帅就会立刻拔刀',
      verdict: '「三项 ∞破格！顺带一提，能稳稳托住魔界之王的白色塑料椅才是宇宙最强神器。」',
    },
    {
      id: 'tomcat',
      aliases: ['汤姆', '汤姆猫', 'tom', 'tom cat', '猫和老鼠'],
      name: '汤姆猫',
      race: '兽耳族（卡通蓝猫）',
      trait: '灰蓝尖猫耳与雪白腮毛',
      realm: '糖霜镇',
      job: '捕鼠专家 / 钢琴大师',
      wakePlace: '美国 郊区 木屋客厅地毯',
      aspect: 'fauna',
      tier: 4,
      rarityId: 'UR',
      title: '卡通不死身',
      powerName: '卡通不死',
      powerDesc: '坐拥凌驾物理法则之上的顶级卡通之躯：被压路机碾成纸片、被炸药炸成黑炭、被切成立方体或折成手风琴，下一秒抖抖毛就能完好复原；除捕鼠之外，钢琴演奏、小提琴、造火箭样样世界顶级！',
      powerNote: '（发出一声惊天动地的经典惨叫，三秒后拍拍灰继续追着那只棕色小老鼠跑。）',
      stats: '574978',
      trigger: { grade: 1, text: '只要不低头往下看，哪怕已经跑出悬崖十米也能稳稳踩在空气上继续狂奔' },
      cost: { grade: 1, text: '拥有全宇宙最离谱的不死身与全能才艺，却永远抓不住屋里那只十厘米高的小老鼠' },
      boost: { grade: 3, text: '「物理免疫」：恒定耐久击穿量表上限，任何严肃毁灭打击在他身上都会变成滑稽音效！' },
      phenomenon: { grade: 2, text: '脚底原地高速空转冒出一团白烟，伴随交响乐弦乐滑音瞬间弹射起步' },
      story: '追了八十多年也从未真正伤害过彼此，大概世界上最好的对手，本身就是最好的老朋友。',
      scene: '无敌抗揍 / 全能才艺整活',
      weakness: '一旦低头发现自己正悬在半空，重力就会立刻恢复生效',
      verdict: '「恒定 ∞破格！只要别在脚下踩到滚珠或熨斗，它几乎是无敌的。」',
    },
  ];

  // 归一化别名索引表（支持中英文、大小写、空格/中点容错）
  const ALIAS_MAP = new Map();
  function normKey(str) {
    return String(str || '').trim().toLowerCase().replace(/[\s·•._-]+/g, '');
  }
  EGGS.forEach((egg) => {
    ALIAS_MAP.set(normKey(egg.name), egg);
    ALIAS_MAP.set(normKey(egg.id), egg);
    (egg.aliases || []).forEach((al) => ALIAS_MAP.set(normKey(al), egg));
  });

  function findByName(input) {
    const key = normKey(input);
    if (!key) return null;
    return ALIAS_MAP.get(key) || null;
  }

  function findById(id) {
    return EGGS.find((e) => e.id === id) || null;
  }

  function pickRandom(rng) {
    return rng.pick(EGGS);
  }

  // =========================================================================
  // 90 位彩蛋人物 + 特殊能力（清朝僵尸/恐龙化石/绿色史莱姆/柔情猫娘/大黑天/电音rap）专属手绘 32x32 像素肖像绘制器
  // =========================================================================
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

  function fillBg(ctx, topCol, botCol, dotCol) {
    ctx.fillStyle = topCol;
    ctx.fillRect(0, 0, 32, 32);
    ctx.fillStyle = botCol;
    ctx.fillRect(0, 23, 32, 9);
    if (dotCol) {
      ctx.fillStyle = dotCol;
      px(ctx, 4, 5, dotCol); px(ctx, 26, 7, dotCol); px(ctx, 7, 15, dotCol); px(ctx, 25, 17, dotCol);
    }
  }

  function baseShoulders(ctx, col, shade, skin = '#f5d2b5', skinShade = '#d9b08e') {
    px(ctx, 6, 23, col, 20, 9);
    px(ctx, 5, 25, col, 22, 7);
    px(ctx, 5, 25, shade, 2, 7);
    px(ctx, 25, 25, shade, 2, 7);
    px(ctx, 14, 20, skinShade, 4, 2);
    px(ctx, 14, 21, skin, 4, 3);
  }

  function baseHead(ctx, skin = '#f5d2b5', shade = '#d9b08e') {
    px(ctx, 10, 9, skin, 12, 12);
    px(ctx, 11, 8, skin, 10, 13);
    px(ctx, 11, 20, shade, 10, 1);
    px(ctx, 9, 14, skin, 1, 3);
    px(ctx, 22, 14, skin, 1, 3);
  }

  function drawEyes(ctx, eyeL, eyeR = eyeL, sclera = '#fffdf7') {
    px(ctx, 11, 14, sclera, 3, 2);
    px(ctx, 18, 14, sclera, 3, 2);
    px(ctx, 12, 14, eyeL, 2, 2);
    px(ctx, 18, 14, eyeR, 2, 2);
    px(ctx, 12, 14, '#ffffff', 1, 1);
    px(ctx, 18, 14, '#ffffff', 1, 1);
  }

  function drawAvatar(canvas, eggId) {
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');

    switch (eggId) {
      case 'spiderman': {
        // 红蓝蜘蛛侠头套 + 经典大白眼 + 胸口蜘蛛
        fillBg(ctx, '#cfe0eb', '#b8cddb', '#ffffff');
        // 蓝肩红胸战衣
        px(ctx, 5, 24, '#244b8f', 22, 8);
        px(ctx, 10, 23, '#c92e2e', 12, 9);
        px(ctx, 14, 20, '#a82222', 4, 4);
        // 胸口黑色小蜘蛛
        px(ctx, 15, 26, '#1a1a1f', 2, 3);
        px(ctx, 13, 26, '#1a1a1f', 6, 1);
        px(ctx, 14, 28, '#1a1a1f', 4, 1);
        // 红色蛛网头套
        px(ctx, 10, 7, '#d43131', 12, 14);
        px(ctx, 11, 6, '#d43131', 10, 15);
        px(ctx, 9, 10, '#c42929', 14, 9);
        // 淡黑蛛网经纬纹
        pxLine(ctx, 16, 6, 16, 20, '#8f1d1d');
        pxLine(ctx, 10, 13, 22, 13, '#8f1d1d');
        pxLine(ctx, 11, 8, 21, 19, '#8f1d1d');
        pxLine(ctx, 21, 8, 11, 19, '#8f1d1d');
        // 标志性黑框锐角大白眼！
        px(ctx, 10, 11, '#17171c', 5, 5);
        px(ctx, 17, 11, '#17171c', 5, 5);
        px(ctx, 11, 12, '#ffffff', 3, 3);
        px(ctx, 18, 12, '#ffffff', 3, 3);
        px(ctx, 10, 11, '#d43131', 1, 1);
        px(ctx, 21, 11, '#d43131', 1, 1);
        px(ctx, 14, 15, '#d43131', 1, 1);
        px(ctx, 17, 15, '#d43131', 1, 1);
        break;
      }

      case 'gojo': {
        // 五条悟：蓬松雪白冲天发 + 漆黑眼罩 + 深蓝高领咒术校服
        fillBg(ctx, '#d4e2ed', '#bdcfde', '#eef8ff');
        baseShoulders(ctx, '#1e2436', '#121622', '#fff0e4', '#e6cdb9');
        // 高领校服与金扣
        px(ctx, 11, 21, '#1e2436', 10, 5);
        px(ctx, 15, 24, '#d9b152', 2, 2);
        baseHead(ctx, '#fff0e4', '#e6cdb9');
        // 酷炫黑色眼罩（透出一丝冰蓝六眼光！）
        px(ctx, 9, 11, '#14151c', 14, 5);
        px(ctx, 10, 12, '#242736', 12, 1);
        px(ctx, 12, 13, '#6be0ff', 2, 1);
        px(ctx, 18, 13, '#6be0ff', 2, 1);
        // 轻松坏笑
        px(ctx, 14, 18, '#a66b60', 4, 1);
        px(ctx, 18, 17, '#a66b60', 1, 1);
        // 蓬松高耸雪白短发
        px(ctx, 8, 5, '#f7f8fc', 16, 7);
        px(ctx, 10, 2, '#ffffff', 4, 4);
        px(ctx, 14, 1, '#ffffff', 4, 5);
        px(ctx, 19, 3, '#f7f8fc', 4, 4);
        px(ctx, 7, 7, '#dce2ed', 2, 4);
        px(ctx, 23, 7, '#dce2ed', 2, 4);
        break;
      }

      case 'sasuke': {
        // 宇智波佐助：刺猬黑发 + 猩红写轮眼 & 紫轮回眼 + 高领斗篷
        fillBg(ctx, '#d4cfde', '#bfb7cf', '#e8e0f5');
        baseShoulders(ctx, '#262430', '#16141c', '#f5dec9', '#d6b89e');
        px(ctx, 11, 21, '#f4efe6', 10, 4);
        px(ctx, 13, 23, '#262430', 6, 9);
        baseHead(ctx, '#f5dec9', '#d6b89e');
        // 左轮回眼（淡紫）+ 右写轮眼（猩红）
        drawEyes(ctx, '#c93232', '#9d82d1');
        px(ctx, 15, 18, '#9e685c', 2, 1);
        // 标志性黑发长刘海 + 脑后刺发
        px(ctx, 8, 5, '#191821', 16, 6);
        px(ctx, 6, 7, '#191821', 3, 5);
        px(ctx, 23, 7, '#191821', 3, 5);
        px(ctx, 9, 10, '#191821', 3, 9);
        px(ctx, 20, 10, '#191821', 3, 9);
        px(ctx, 12, 10, '#191821', 3, 3);
        px(ctx, 17, 10, '#191821', 3, 2);
        px(ctx, 11, 6, '#363447', 6, 1);
        break;
      }

      case 'invincible': {
        // 无敌少侠：黄色头罩 + 大白护目镜 + 黑发顶 + 黄蓝战衣
        fillBg(ctx, '#cfe3ee', '#b5d2e3', '#fff6d6');
        // 黄蓝配色战衣 + 中间黑色 i 条纹
        px(ctx, 5, 24, '#2482c9', 22, 8);
        px(ctx, 10, 23, '#f2c83d', 12, 9);
        px(ctx, 15, 24, '#1b1d24', 2, 8);
        px(ctx, 14, 21, '#d9b08e', 4, 3);
        // 黄色面罩覆盖头颅 + 露下巴
        px(ctx, 10, 8, '#f2c83d', 12, 12);
        px(ctx, 11, 16, '#f5d2b5', 10, 5);
        px(ctx, 11, 20, '#d9b08e', 10, 1);
        px(ctx, 15, 18, '#a6685c', 2, 1);
        // 标志性大号蓝灰边白护目镜
        px(ctx, 10, 11, '#26344a', 12, 5);
        px(ctx, 11, 12, '#ffffff', 4, 3);
        px(ctx, 17, 12, '#ffffff', 4, 3);
        px(ctx, 15, 13, '#26344a', 2, 1);
        // 露在面罩顶部的深黑短发
        px(ctx, 10, 5, '#1e1e26', 12, 4);
        px(ctx, 12, 4, '#2f303d', 7, 2);
        break;
      }

      case 'ironman': {
        // 钢铁侠：红金马克头盔 + 发光蓝眼 + 胸口方舟反应炉
        fillBg(ctx, '#dfd4cc', '#ccc0b6', '#ffebd2');
        px(ctx, 5, 24, '#a82323', 22, 8);
        px(ctx, 8, 24, '#d9a638', 4, 3);
        px(ctx, 20, 24, '#d9a638', 4, 3);
        px(ctx, 14, 21, '#751818', 4, 3);
        // 发光蓝色圆弧反应炉
        px(ctx, 14, 26, '#5cd6ff', 4, 4);
        px(ctx, 15, 27, '#ffffff', 2, 2);
        // 红色头盔外廓 + 金色面甲
        px(ctx, 10, 6, '#b82525', 12, 15);
        px(ctx, 9, 9, '#a31f1f', 14, 10);
        px(ctx, 11, 8, '#e3b242', 10, 12);
        px(ctx, 14, 7, '#b82525', 4, 3); // 额头红楔
        px(ctx, 11, 18, '#b82525', 10, 2); // 下颌红边
        // 发光亮蓝眼缝
        px(ctx, 11, 13, '#262b38', 4, 2);
        px(ctx, 17, 13, '#262b38', 4, 2);
        px(ctx, 11, 13, '#85ebff', 4, 1);
        px(ctx, 17, 13, '#85ebff', 4, 1);
        px(ctx, 13, 17, '#8f691b', 6, 1);
        break;
      }

      case 'batman': {
        // 蝙蝠侠：尖耳黑头罩 + 白眼 + 露下巴 + 胸口黄黑蝙蝠徽
        fillBg(ctx, '#cfd3de', '#b8becf', '#e8ecf5');
        px(ctx, 4, 23, '#1e2029', 24, 9);
        px(ctx, 9, 24, '#363a4a', 14, 8);
        // 胸口黄底黑蝙蝠徽
        px(ctx, 13, 26, '#e0b841', 6, 3);
        px(ctx, 14, 27, '#17181f', 4, 1);
        px(ctx, 15, 26, '#17181f', 2, 3);
        // 尖耳黑头罩
        px(ctx, 10, 3, '#1b1d26', 2, 5);
        px(ctx, 20, 3, '#1b1d26', 2, 5);
        px(ctx, 10, 7, '#1b1d26', 12, 14);
        px(ctx, 11, 8, '#2d3140', 10, 2);
        // 露出的冷峻下巴
        px(ctx, 11, 16, '#edd0b7', 10, 5);
        px(ctx, 14, 18, '#966b5b', 4, 1);
        // 锐利纯白双目
        px(ctx, 11, 13, '#ffffff', 3, 2);
        px(ctx, 18, 13, '#ffffff', 3, 2);
        break;
      }

      case 'superman': {
        // 超人：黑发 S 卷毛 + 蓝战衣红披风 + 红黄菱形胸标
        fillBg(ctx, '#d1e4f0', '#b8d5e8', '#fff8de');
        // 背后大红披风
        px(ctx, 4, 23, '#c42929', 24, 9);
        baseShoulders(ctx, '#2665b8', '#1b4a8a', '#f5d2b5', '#d9b08e');
        px(ctx, 7, 23, '#c42929', 3, 3);
        px(ctx, 22, 23, '#c42929', 3, 3);
        // 胸口黄红菱标
        px(ctx, 13, 26, '#f0c438', 6, 4);
        px(ctx, 14, 27, '#c42929', 4, 2);
        baseHead(ctx, '#f5d2b5', '#d9b08e');
        drawEyes(ctx, '#2b78c9');
        px(ctx, 14, 18, '#a6685c', 4, 1);
        // 经典大背头 + 额前标志性一缕卷毛
        px(ctx, 9, 6, '#1a1b24', 14, 5);
        px(ctx, 11, 6, '#34374a', 8, 1);
        px(ctx, 15, 10, '#1a1b24', 2, 2);
        px(ctx, 16, 11, '#1a1b24', 2, 1);
        break;
      }

      case 'goku': {
        // 孙悟空（超级赛亚人）：金色刺猬怒发 + 碧青瞳 + 橙蓝武道服
        fillBg(ctx, '#e6dfc5', '#d6cba8', '#fff7cc');
        baseShoulders(ctx, '#e07224', '#b85312', '#f2cca8', '#d4a981');
        px(ctx, 11, 22, '#244d8f', 10, 4);
        px(ctx, 14, 25, '#244d8f', 4, 3);
        baseHead(ctx, '#f2cca8', '#d4a981');
        drawEyes(ctx, '#2ca898');
        px(ctx, 14, 18, '#9e5c4c', 4, 1);
        // 标志性冲天金色超赛发型！
        px(ctx, 8, 4, '#f5d142', 16, 7);
        px(ctx, 11, 1, '#ffe66b', 4, 5);
        px(ctx, 16, 0, '#ffe66b', 4, 6);
        px(ctx, 6, 3, '#f5d142', 4, 5);
        px(ctx, 22, 3, '#f5d142', 4, 5);
        px(ctx, 9, 10, '#e6b82e', 3, 2);
        px(ctx, 20, 10, '#e6b82e', 3, 2);
        break;
      }

      case 'luffy': {
        // 路飞：红带草帽 + 眼下缝针疤 + 大笑 + 红背心
        fillBg(ctx, '#d1e3ed', '#b7d4e6', '#fff7d6');
        baseShoulders(ctx, '#cf3232', '#9e1f1f', '#f5d2b5', '#d9b08e');
        px(ctx, 13, 23, '#f5d2b5', 6, 9);
        px(ctx, 12, 27, '#e6c242', 8, 2);
        baseHead(ctx, '#f5d2b5', '#d9b08e');
        // 爽朗大眼 + 灿烂露齿笑 + 左眼下疤痕
        drawEyes(ctx, '#1e1918');
        px(ctx, 19, 17, '#9e544a', 2, 1);
        px(ctx, 13, 18, '#ffffff', 6, 2);
        px(ctx, 13, 18, '#7a3b34', 6, 1);
        // 黑色乱发露在帽檐下
        px(ctx, 9, 9, '#1b1a1f', 14, 3);
        px(ctx, 9, 11, '#1b1a1f', 2, 3);
        px(ctx, 21, 11, '#1b1a1f', 2, 3);
        // 标志性大草帽 + 红丝带
        px(ctx, 4, 8, '#e8c156', 24, 2);
        px(ctx, 9, 4, '#f0cc67', 14, 5);
        px(ctx, 9, 7, '#c92c2c', 14, 2);
        break;
      }

      case 'naruto': {
        // 漩涡鸣人：金黄刺发 + 木叶护额 + 脸颊三道胡须 + 橙黑外套
        fillBg(ctx, '#e6dcc5', '#d6c8a8', '#fff5d6');
        baseShoulders(ctx, '#e07a24', '#b85b14', '#f7d5b5', '#dbb38f');
        px(ctx, 10, 22, '#22242e', 12, 3);
        px(ctx, 15, 24, '#22242e', 2, 8);
        baseHead(ctx, '#f7d5b5', '#dbb38f');
        drawEyes(ctx, '#3388d9');
        // 标志性脸颊胡须纹
        px(ctx, 10, 16, '#8f6448', 2, 1); px(ctx, 10, 18, '#8f6448', 2, 1);
        px(ctx, 20, 16, '#8f6448', 2, 1); px(ctx, 20, 18, '#8f6448', 2, 1);
        px(ctx, 14, 18, '#a86454', 4, 1);
        // 灿烂金发 + 金属护额
        px(ctx, 8, 5, '#f2c946', 16, 6);
        px(ctx, 10, 3, '#ffd95e', 4, 3);
        px(ctx, 17, 2, '#ffd95e', 4, 4);
        px(ctx, 9, 9, '#24355c', 14, 3);
        px(ctx, 12, 9, '#cfd6e0', 8, 3);
        px(ctx, 15, 10, '#5a6373', 2, 1);
        break;
      }

      case 'saitama': {
        // 埼玉：反光大光头 + 呆萌死鱼眼 + 黄连体服白披风红领
        fillBg(ctx, '#e3dccb', '#d1c7b2', '#ffffff');
        // 白色英雄披风 + 黄色战衣
        px(ctx, 4, 23, '#f7f5f0', 24, 9);
        baseShoulders(ctx, '#e8c43a', '#c49f23', '#f7d9bf', '#dbb89a');
        px(ctx, 6, 23, '#f7f5f0', 4, 9);
        px(ctx, 22, 23, '#f7f5f0', 4, 9);
        px(ctx, 13, 22, '#f7f5f0', 6, 2);
        px(ctx, 14, 23, '#222226', 4, 2);
        // 圆润闪亮光头！
        px(ctx, 10, 6, '#f7d9bf', 12, 15);
        px(ctx, 11, 5, '#f7d9bf', 10, 16);
        px(ctx, 11, 20, '#dbb89a', 10, 1);
        px(ctx, 9, 14, '#f7d9bf', 1, 3);
        px(ctx, 22, 14, '#f7d9bf', 1, 3);
        // 光头高光反光点！
        px(ctx, 12, 7, '#ffffff', 3, 2);
        px(ctx, 13, 6, '#ffffff', 2, 1);
        // 经典「OK」呆萌豆豆眼
        px(ctx, 12, 14, '#1f1c1b', 2, 2);
        px(ctx, 18, 14, '#1f1c1b', 2, 2);
        px(ctx, 15, 18, '#a66b5c', 2, 1);
        break;
      }

      case 'jotaro': {
        // 空条承太郎：黑帽融发 + 金徽 + 锋利眉眼 + 金链高领校服
        fillBg(ctx, '#d4cee0', '#bfb5d1', '#ebe0ff');
        baseShoulders(ctx, '#1b1b24', '#0f0f14', '#f2cfb0', '#d4ad8c');
        px(ctx, 11, 21, '#1b1b24', 10, 5);
        px(ctx, 13, 24, '#8f478a', 6, 8);
        // 标志性衣领金色锁链
        px(ctx, 10, 23, '#e8bd46', 4, 2);
        px(ctx, 12, 25, '#e8bd46', 2, 2);
        baseHead(ctx, '#f2cfb0', '#d4ad8c');
        px(ctx, 11, 13, '#1b1b24', 4, 1);
        px(ctx, 17, 13, '#1b1b24', 4, 1);
        drawEyes(ctx, '#38858a');
        px(ctx, 14, 18, '#965d50', 4, 1);
        // 黑色学生帽 + 左侧金徽 + 帽檐阴影
        px(ctx, 8, 5, '#191921', 16, 6);
        px(ctx, 7, 10, '#101017', 18, 2);
        px(ctx, 11, 7, '#e8bd46', 2, 2);
        px(ctx, 15, 7, '#e8bd46', 2, 2);
        break;
      }

      case 'harry': {
        // 哈利波特：乱黑发 + 额头金色闪电疤 + 圆框眼镜 + 红金围巾 + 巫师袍
        fillBg(ctx, '#dcd5c6', '#c9bfa9', '#f7e6b7');
        baseShoulders(ctx, '#1f2029', '#12131a', '#f7d9bf', '#dbb89a');
        // 格兰芬多红金条纹围巾
        px(ctx, 10, 21, '#9e2626', 12, 3);
        px(ctx, 13, 21, '#e3b23c', 2, 3);
        px(ctx, 18, 21, '#e3b23c', 2, 3);
        px(ctx, 18, 24, '#9e2626', 3, 7);
        px(ctx, 18, 26, '#e3b23c', 3, 2);
        baseHead(ctx, '#f7d9bf', '#dbb89a');
        drawEyes(ctx, '#388a52');
        px(ctx, 15, 18, '#a6685c', 2, 1);
        // 黑色圆眼镜
        px(ctx, 10, 13, '#26211e', 5, 1); px(ctx, 10, 16, '#26211e', 5, 1);
        px(ctx, 17, 13, '#26211e', 5, 1); px(ctx, 17, 16, '#26211e', 5, 1);
        px(ctx, 15, 14, '#26211e', 2, 1);
        // 乱糟糟黑发 + 额头闪电疤
        px(ctx, 9, 5, '#1c1a1f', 14, 5);
        px(ctx, 8, 8, '#1c1a1f', 16, 3);
        px(ctx, 17, 10, '#d9534f', 1, 2);
        px(ctx, 18, 11, '#f0b849', 1, 1);
        break;
      }

      case 'tanjiro': {
        // 炭治郎：酒红黑发 + 额头火焰疤 + 花札耳饰 + 绿黑市松羽织
        fillBg(ctx, '#d4dfd6', '#bdd0c1', '#f5f2e6');
        // 标志性绿黑格子羽织！
        px(ctx, 5, 23, '#2f7a58', 22, 9);
        for (let y = 24; y < 32; y += 3) {
          for (let x = 6; x < 26; x += 4) {
            px(ctx, x + ((y / 3) % 2 ? 2 : 0), y, '#1c1f24', 2, 3);
          }
        }
        px(ctx, 13, 23, '#242226', 6, 9);
        px(ctx, 14, 21, '#f5d2b5', 4, 3);
        baseHead(ctx, '#f5d2b5', '#d9b08e');
        drawEyes(ctx, '#8f2934');
        px(ctx, 15, 18, '#a6685c', 2, 1);
        // 白底红日花札耳饰
        px(ctx, 8, 17, '#faf7f0', 2, 4); px(ctx, 8, 18, '#cf3838', 2, 1);
        px(ctx, 22, 17, '#faf7f0', 2, 4); px(ctx, 22, 18, '#cf3838', 2, 1);
        // 酒红黑发 + 左额红疤
        px(ctx, 8, 5, '#3b181d', 16, 6);
        px(ctx, 10, 4, '#5e222b', 10, 2);
        px(ctx, 11, 10, '#a82c32', 3, 2);
        break;
      }

      case 'edward': {
        // 爱德华：金发高呆毛 + 金瞳 + 标志性深红炼金风衣
        fillBg(ctx, '#e3d7c5', '#d4c3aa', '#fff3cf');
        baseShoulders(ctx, '#b82a2a', '#851b1b', '#f7d9bf', '#dbb89a');
        px(ctx, 13, 23, '#1f1e24', 6, 9);
        px(ctx, 22, 23, '#aeb6c2', 3, 4); // 机械铠肩提示
        baseHead(ctx, '#f7d9bf', '#dbb89a');
        drawEyes(ctx, '#d99a26');
        px(ctx, 14, 18, '#a6685c', 4, 1);
        // 金色中分长发 + 超高标志性呆毛！
        px(ctx, 8, 6, '#e8bf46', 16, 5);
        px(ctx, 8, 10, '#e8bf46', 3, 10);
        px(ctx, 21, 10, '#e8bf46', 3, 10);
        px(ctx, 15, 2, '#f5d45e', 2, 4);
        px(ctx, 17, 1, '#f5d45e', 3, 2);
        break;
      }

      case 'denji': {
        // 电次：金乱发 + 尖牙大笑 + 白衬衫黑领带 + 胸口橘钢拉环
        fillBg(ctx, '#dfd4c8', '#ccbcb0', '#ffe3c4');
        baseShoulders(ctx, '#faf5e8', '#d9d0be', '#f5d2b5', '#d9b08e');
        px(ctx, 15, 23, '#1f1e24', 2, 9);
        // 胸口标志性橙色拉环！
        px(ctx, 14, 26, '#e07224', 4, 3);
        px(ctx, 15, 27, '#faf5e8', 2, 1);
        baseHead(ctx, '#f5d2b5', '#d9b08e');
        drawEyes(ctx, '#c78b2e');
        px(ctx, 13, 18, '#ffffff', 6, 2);
        px(ctx, 14, 19, '#a64d4d', 1, 1); px(ctx, 17, 19, '#a64d4d', 1, 1);
        px(ctx, 8, 5, '#e6bd4e', 16, 6);
        px(ctx, 9, 10, '#d4a637', 14, 2);
        break;
      }

      case 'saiki': {
        // 齐木楠雄：亮粉短发 + 双抑制器天线 + 绿色镜片眼镜 + 绿校服
        fillBg(ctx, '#e3d5de', '#d1bdc9', '#ffe8f5');
        baseShoulders(ctx, '#2b6b58', '#1c4a3c', '#f7d9bf', '#dbb89a');
        px(ctx, 13, 22, '#faf5e8', 6, 3);
        baseHead(ctx, '#f7d9bf', '#dbb89a');
        // 标志性绿镜片黑框眼镜！
        px(ctx, 10, 13, '#263830', 5, 3);
        px(ctx, 17, 13, '#263830', 5, 3);
        px(ctx, 11, 14, '#70db8e', 3, 2);
        px(ctx, 18, 14, '#70db8e', 3, 2);
        px(ctx, 15, 14, '#263830', 2, 1);
        px(ctx, 15, 18, '#a6685c', 2, 1);
        // 粉红短发 + 双侧金属/粉球抑制器！
        px(ctx, 9, 6, '#e86898', 14, 5);
        px(ctx, 11, 6, '#ff94bc', 8, 1);
        px(ctx, 7, 7, '#e3b242', 2, 3); px(ctx, 6, 6, '#ff7aa8', 2, 2);
        px(ctx, 23, 7, '#e3b242', 2, 3); px(ctx, 24, 6, '#ff7aa8', 2, 2);
        break;
      }

      case 'lelouch': {
        // 鲁路修：黑发 + 紫瞳/左眼红 Geass + 黑金贵族高领披风
        fillBg(ctx, '#d4cddc', '#bfb4cc', '#f2d9ff');
        baseShoulders(ctx, '#1b1924', '#0f0e14', '#fae4d2', '#dec0a9');
        px(ctx, 9, 22, '#d9a938', 14, 2);
        px(ctx, 14, 24, '#a62639', 4, 6);
        baseHead(ctx, '#fae4d2', '#dec0a9');
        drawEyes(ctx, '#7352b8', '#e02847'); // 左眼发光猩红 Geass!
        px(ctx, 14, 18, '#9e6258', 4, 1);
        px(ctx, 8, 5, '#191821', 16, 6);
        px(ctx, 8, 10, '#191821', 3, 7);
        px(ctx, 21, 10, '#191821', 3, 7);
        px(ctx, 13, 10, '#191821', 6, 2);
        break;
      }

      case 'shinji': {
        // 碇真嗣：栗黑乖巧碎发 + 蓝灰眼 + 白衬衫 + 颈间随身听耳机
        fillBg(ctx, '#d6dce3', '#c0c9d4', '#f0f4f8');
        baseShoulders(ctx, '#faf5ea', '#ded6c5', '#f7d9bf', '#dbb89a');
        px(ctx, 11, 22, '#344769', 10, 2);
        px(ctx, 14, 24, '#344769', 4, 2);
        // 挂在脖子上的复古耳麦
        px(ctx, 10, 22, '#4a4e5c', 2, 3);
        px(ctx, 20, 22, '#4a4e5c', 2, 3);
        baseHead(ctx, '#f7d9bf', '#dbb89a');
        drawEyes(ctx, '#4f6d8c');
        px(ctx, 15, 18, '#a66d60', 2, 1);
        px(ctx, 9, 6, '#362722', 14, 5);
        px(ctx, 9, 10, '#362722', 14, 2);
        px(ctx, 8, 9, '#362722', 2, 5);
        px(ctx, 22, 9, '#362722', 2, 5);
        break;
      }

      case '2b': {
        // 2B：银白波波头 + 黑色战术眼罩 + 唇边痣 + 黑白哥特高领礼服
        fillBg(ctx, '#dad9de', '#c5c3cc', '#ffffff');
        baseShoulders(ctx, '#1c1b21', '#0f0e12', '#fcf2eb', '#e0d0c5');
        px(ctx, 11, 21, '#1c1b21', 10, 4);
        px(ctx, 13, 25, '#f2eee6', 6, 4);
        px(ctx, 7, 23, '#f2eee6', 3, 2);
        px(ctx, 22, 23, '#f2eee6', 3, 2);
        baseHead(ctx, '#fcf2eb', '#e0d0c5');
        // 标志性纯黑眼罩 + 唇角一点美人痣！
        px(ctx, 9, 12, '#14141a', 14, 4);
        px(ctx, 15, 18, '#a86b66', 2, 1);
        px(ctx, 18, 19, '#2b2424', 1, 1);
        // 银白波波头 + 黑色发箍
        px(ctx, 8, 5, '#ebedf2', 16, 6);
        px(ctx, 7, 9, '#dfe2eb', 3, 10);
        px(ctx, 22, 9, '#dfe2eb', 3, 10);
        px(ctx, 9, 7, '#1a1921', 14, 2);
        break;
      }

      case 'strange': {
        // 奇异博士：鬓角银丝 + 山羊胡 + 浮空大红高领斗篷 + 金色阿戈摩托之眼
        fillBg(ctx, '#d4d0de', '#beb8cc', '#ffe3a3');
        // 高耸的红色浮空魔斗篷领子！
        px(ctx, 5, 19, '#b52828', 6, 13);
        px(ctx, 21, 19, '#b52828', 6, 13);
        baseShoulders(ctx, '#243c69', '#18294a', '#f2cfb0', '#d4ad8c');
        px(ctx, 14, 25, '#e8bd46', 4, 3);
        px(ctx, 15, 26, '#5cd678', 2, 1); // 绿色时间宝石
        baseHead(ctx, '#f2cfb0', '#d4ad8c');
        drawEyes(ctx, '#4f6d82');
        // 标志性小胡子
        px(ctx, 13, 17, '#2b2321', 6, 1);
        px(ctx, 14, 19, '#2b2321', 4, 2);
        // 黑发配两侧银白鬓角！
        px(ctx, 9, 6, '#241f21', 14, 5);
        px(ctx, 8, 10, '#e3e6ed', 2, 4);
        px(ctx, 22, 10, '#e3e6ed', 2, 4);
        break;
      }

      case 'sherlock': {
        // 福尔摩斯：复古猎鹿帽 + 驼色格纹大衣 + 蓝围巾 + 小烟斗
        fillBg(ctx, '#dcd5c6', '#c7bea9', '#ede7d8');
        baseShoulders(ctx, '#6e5742', '#4f3c2c', '#f5d9c1', '#d6b69c');
        px(ctx, 11, 21, '#314f75', 10, 3);
        px(ctx, 15, 24, '#314f75', 3, 7);
        baseHead(ctx, '#f5d9c1', '#d6b69c');
        drawEyes(ctx, '#4a6475');
        // 嘴边斜叼复古烟斗
        px(ctx, 16, 18, '#593b24', 5, 1);
        px(ctx, 20, 17, '#422a18', 2, 3);
        px(ctx, 21, 15, '#f2eee6', 1, 2);
        // 经典褐色猎鹿帽！
        px(ctx, 7, 9, '#7a5f46', 18, 2);
        px(ctx, 9, 5, '#8f7256', 14, 5);
        px(ctx, 12, 6, '#5c4532', 8, 1);
        break;
      }

      case 'link': {
        // 林克：绿色尖勇者帽 + 金发 + 精灵尖耳 + 翡翠绿衣
        fillBg(ctx, '#d4e2d2', '#bcd1b9', '#fff7cc');
        baseShoulders(ctx, '#387d4a', '#245932', '#f7d9bf', '#dbb89a');
        pxLine(ctx, 10, 23, 22, 31, '#7a5230'); // 剑带
        px(ctx, 14, 22, '#e8c448', 4, 2);
        baseHead(ctx, '#f7d9bf', '#dbb89a');
        // 精灵尖耳
        px(ctx, 6, 13, '#f7d9bf', 4, 2); px(ctx, 5, 12, '#f7d9bf', 2, 1);
        px(ctx, 22, 13, '#f7d9bf', 4, 2); px(ctx, 25, 12, '#f7d9bf', 2, 1);
        drawEyes(ctx, '#367bc4');
        px(ctx, 15, 18, '#a6685c', 2, 1);
        // 金色刘海 + 绿帽子
        px(ctx, 9, 9, '#e8c248', 14, 3);
        px(ctx, 8, 10, '#e8c248', 2, 4);
        px(ctx, 22, 10, '#e8c248', 2, 4);
        px(ctx, 9, 5, '#387d4a', 14, 5);
        px(ctx, 12, 3, '#48995d', 11, 3);
        px(ctx, 21, 5, '#2b6339', 4, 4);
        break;
      }

      case 'littleprince': {
        // 小王子：卷曲暖金发 + 淡绿小王子外套 + 飘扬的金色长围巾！
        fillBg(ctx, '#d4dce8', '#bfc9db', '#ffe885');
        baseShoulders(ctx, '#689c78', '#4b7859', '#fce3cc', '#e0bfa2');
        px(ctx, 7, 23, '#e8be46', 3, 2);
        px(ctx, 22, 23, '#e8be46', 3, 2);
        // 随风飘扬的标志性金色长围巾
        px(ctx, 10, 21, '#f2c846', 12, 3);
        px(ctx, 21, 21, '#f2c846', 7, 2);
        px(ctx, 25, 20, '#ffe073', 4, 2);
        baseHead(ctx, '#fce3cc', '#e0bfa2');
        drawEyes(ctx, '#473c38');
        px(ctx, 15, 18, '#b5786b', 2, 1);
        // 蓬松卷曲暖金发
        px(ctx, 8, 5, '#f2cc52', 16, 6);
        px(ctx, 10, 4, '#ffe17a', 12, 2);
        px(ctx, 8, 10, '#e3b83b', 2, 3);
        px(ctx, 22, 10, '#e3b83b', 2, 3);
        break;
      }

      case 'geralt': {
        // 杰洛特：飘逸银白长发 + 金色猫瞳 + 左眼竖刀疤 + 狼学派黑甲与银狼徽
        fillBg(ctx, '#d4d0cb', '#beb8b0', '#f0ece6');
        px(ctx, 7, 10, '#dcdce3', 18, 15);
        baseShoulders(ctx, '#2b282e', '#17151a', '#f0d6c2', '#d1b29b');
        px(ctx, 15, 25, '#cfd6e0', 2, 3); // 银狼徽章
        baseHead(ctx, '#f0d6c2', '#d1b29b');
        drawEyes(ctx, '#e0a224'); // 金色猫瞳
        pxLine(ctx, 11, 11, 13, 18, '#9e4742'); // 面部刀疤
        px(ctx, 14, 18, '#8f5d52', 4, 1);
        px(ctx, 8, 5, '#f0f0f5', 16, 6);
        px(ctx, 8, 10, '#e2e2eb', 3, 12);
        px(ctx, 21, 10, '#e2e2eb', 3, 12);
        break;
      }

      case 'wukong': {
        // 齐天大圣：赤金紧箍 + 棕金猴毛 + 火眼金睛 + 金锁子甲红披风 + 金箍棒一角
        fillBg(ctx, '#e6d8be', '#d4c19e', '#ffe48f');
        // 大红披风与锁子黄金甲
        px(ctx, 4, 23, '#b82525', 24, 9);
        baseShoulders(ctx, '#d9a42e', '#9c6e14', '#e8be96', '#c7996f');
        px(ctx, 13, 24, '#b82525', 6, 8);
        px(ctx, 26, 4, '#e3b23c', 2, 24); // 身侧如意金箍棒
        px(ctx, 26, 6, '#c42929', 2, 16);
        // 猴脸与毛发轮廓
        px(ctx, 9, 8, '#8a5228', 14, 13);
        px(ctx, 11, 10, '#f2cfa9', 10, 10);
        px(ctx, 10, 15, '#f2cfa9', 12, 5);
        px(ctx, 8, 13, '#f2cfa9', 2, 3);
        px(ctx, 22, 13, '#f2cfa9', 2, 3);
        // 发光火眼金睛！
        drawEyes(ctx, '#ff4d1a', '#ff4d1a', '#fff066');
        px(ctx, 14, 18, '#a65c44', 4, 1);
        // 头顶赤金紧箍 + 飘逸红雉鸡翎！
        px(ctx, 9, 9, '#f5c93d', 14, 2);
        px(ctx, 14, 8, '#ffe77a', 4, 2);
        px(ctx, 6, 3, '#cf3232', 4, 3); px(ctx, 9, 5, '#cf3232', 3, 4);
        px(ctx, 22, 3, '#cf3232', 4, 3); px(ctx, 20, 5, '#cf3232', 3, 4);
        break;
      }

      case 'luoji': {
        // 罗辑（执剑人）：沉稳黑大衣 + 灰白风霜短发 + 坚毅双眸 + 掌侧红色引力波威慑开关
        fillBg(ctx, '#cfd6de', '#b8c2cf', '#ffffff');
        baseShoulders(ctx, '#242730', '#14161c', '#ecd0b7', '#ccab8f');
        px(ctx, 13, 22, '#595f6e', 6, 10);
        // 标志性引力波威慑开关（红灯闪烁！）
        px(ctx, 23, 21, '#3d424f', 4, 7);
        px(ctx, 24, 22, '#e63939', 2, 2);
        baseHead(ctx, '#ecd0b7', '#ccab8f');
        drawEyes(ctx, '#2b2826');
        px(ctx, 14, 18, '#966558', 4, 1);
        // 略带风霜银丝的沉稳黑发
        px(ctx, 9, 6, '#26262e', 14, 5);
        px(ctx, 9, 10, '#6e7382', 2, 2);
        px(ctx, 21, 10, '#6e7382', 2, 2);
        break;
      }

      case 'doraemon': {
        // 哆啦A梦：蓝白圆脑袋 + 大圆白眼 + 红鼻头 + 三根胡须 + 红项圈金铃铛！
        fillBg(ctx, '#d4e4f0', '#bad2e6', '#fff8d6');
        // 蓝身体与白色四次元肚兜
        px(ctx, 7, 23, '#2890d9', 18, 9);
        px(ctx, 10, 24, '#ffffff', 12, 8);
        px(ctx, 12, 27, '#d9e3eb', 8, 3); // 四次元口袋轮廓
        // 蓝色圆脑袋 + 白色圆脸
        px(ctx, 8, 5, '#2890d9', 16, 17);
        px(ctx, 7, 8, '#2890d9', 18, 12);
        px(ctx, 9, 9, '#ffffff', 14, 12);
        // 标志性大圆眼 + 红圆鼻
        px(ctx, 11, 7, '#ffffff', 4, 5);
        px(ctx, 17, 7, '#ffffff', 4, 5);
        px(ctx, 13, 9, '#1b1d24', 2, 2);
        px(ctx, 17, 9, '#1b1d24', 2, 2);
        px(ctx, 14, 11, '#d93232', 4, 3);
        px(ctx, 15, 11, '#ffffff', 1, 1);
        // 微笑与六根胡须
        px(ctx, 15, 14, '#242429', 2, 4);
        px(ctx, 12, 18, '#242429', 8, 1);
        px(ctx, 9, 13, '#242429', 3, 1); px(ctx, 9, 15, '#242429', 3, 1);
        px(ctx, 20, 13, '#242429', 3, 1); px(ctx, 20, 15, '#242429', 3, 1);
        // 红项圈 + 大金铃铛！
        px(ctx, 9, 21, '#cf2c2c', 14, 2);
        px(ctx, 14, 22, '#f2c846', 4, 3);
        px(ctx, 15, 23, '#a67b14', 2, 1);
        break;
      }

      case 'pikachu': {
        // 皮卡丘：亮黄毛色 + 长黑尖尖耳 + 鲜红双颊电囊 + 闪电尾一角！
        fillBg(ctx, '#e6e0c5', '#d6cca8', '#fff59e');
        // 背后锯齿闪电尾
        px(ctx, 24, 15, '#f2cc36', 4, 5);
        px(ctx, 22, 19, '#d9a424', 4, 4);
        // 圆润黄色身躯
        px(ctx, 8, 22, '#f5d238', 16, 10);
        px(ctx, 10, 24, '#ffe15e', 12, 7);
        // 圆润黄色脑袋
        px(ctx, 8, 9, '#f5d238', 16, 13);
        px(ctx, 9, 8, '#f5d238', 14, 14);
        // 标志性超长黑尖黄耳！
        px(ctx, 6, 3, '#1e1c1a', 3, 4); px(ctx, 8, 6, '#f5d238', 3, 4);
        px(ctx, 23, 3, '#1e1c1a', 3, 4); px(ctx, 21, 6, '#f5d238', 3, 4);
        // 黑亮豆豆眼 + 鲜红双颊电囊 + 萌萌猫嘴
        px(ctx, 11, 13, '#1a1817', 3, 3); px(ctx, 12, 13, '#ffffff', 1, 1);
        px(ctx, 18, 13, '#1a1817', 3, 3); px(ctx, 19, 13, '#ffffff', 1, 1);
        px(ctx, 9, 17, '#e03a3a', 3, 3);
        px(ctx, 20, 17, '#e03a3a', 3, 3);
        px(ctx, 15, 16, '#1a1817', 2, 1);
        px(ctx, 13, 18, '#8a4c3b', 6, 1);
        break;
      }

      case 'frieren': {
        // 芙莉莲：银白蓬松双马尾 + 长精灵尖耳 + 翠绿眼眸 + 白金边大魔法使披肩
        fillBg(ctx, '#d4dfe8', '#bcccd9', '#f0f8ff');
        // 高位银白双马尾
        px(ctx, 4, 9, '#e3e6f0', 4, 12);
        px(ctx, 24, 9, '#e3e6f0', 4, 12);
        px(ctx, 7, 8, '#c7ccd9', 2, 3);
        px(ctx, 23, 8, '#c7ccd9', 2, 3);
        // 白金边魔法使法袍
        baseShoulders(ctx, '#f7f5f0', '#dcd8ce', '#fce5d4', '#e0c1ab');
        px(ctx, 6, 23, '#d9b14a', 20, 2);
        px(ctx, 13, 24, '#363a4a', 6, 8);
        baseHead(ctx, '#fce5d4', '#e0c1ab');
        // 标志性超长水平精灵尖耳 + 红宝石耳环
        px(ctx, 5, 13, '#fce5d4', 5, 2); px(ctx, 4, 12, '#fce5d4', 2, 1);
        px(ctx, 22, 13, '#fce5d4', 5, 2); px(ctx, 26, 12, '#fce5d4', 2, 1);
        px(ctx, 9, 16, '#cf3838', 1, 2); px(ctx, 22, 16, '#cf3838', 1, 2);
        drawEyes(ctx, '#47a372');
        px(ctx, 15, 18, '#b57b6e', 2, 1);
        // 银白齐刘海短发
        px(ctx, 8, 5, '#f0f2f7', 16, 6);
        px(ctx, 10, 10, '#f0f2f7', 12, 2);
        break;
      }

      case 'levi': {
        // 利威尔兵长：中分冷酷黑发 + 死鱼冷眸 + 调查兵团墨绿披风 + 标志性白领巾！
        fillBg(ctx, '#d4dbd6', '#bcc7c0', '#edf2ee');
        baseShoulders(ctx, '#2f5c41', '#1d3d2a', '#f2d8c4', '#d4b59e');
        px(ctx, 11, 22, '#694a34', 10, 10); // 棕色兵团短夹克
        // 标志性洁白领巾！
        px(ctx, 12, 21, '#faf8f2', 8, 4);
        px(ctx, 14, 24, '#faf8f2', 4, 4);
        baseHead(ctx, '#f2d8c4', '#d4b59e');
        // 标志性微眯冷眸（黑上眼睑）
        px(ctx, 11, 13, '#2b2826', 3, 1);
        px(ctx, 18, 13, '#2b2826', 3, 1);
        drawEyes(ctx, '#4f5d6b');
        px(ctx, 14, 18, '#966558', 4, 1);
        // 利落黑发中分刘海 + 削薄鬓角
        px(ctx, 8, 5, '#191921', 16, 6);
        px(ctx, 8, 10, '#191921', 5, 3);
        px(ctx, 19, 10, '#191921', 5, 3);
        break;
      }

      case 'dio': {
        // DIO：张扬金发 + 绿色心形头箍 + 黄黑高领心口战衣 + 猩红双眸
        fillBg(ctx, '#e3d7bd', '#d1c19f', '#fff0a6');
        baseShoulders(ctx, '#e6b832', '#b88c1b', '#f7dec4', '#dbb99a');
        px(ctx, 11, 22, '#1c1b21', 10, 10);
        px(ctx, 14, 25, '#3da85b', 4, 3); // 胸口绿心饰
        baseHead(ctx, '#f7dec4', '#dbb99a');
        drawEyes(ctx, '#cc2b38');
        px(ctx, 14, 18, '#a66258', 4, 1);
        // 尖翘金色怒发 + 标志性绿心发带
        px(ctx, 8, 5, '#f2c946', 16, 6);
        px(ctx, 6, 6, '#e6b82e', 3, 6);
        px(ctx, 23, 6, '#e6b82e', 3, 6);
        px(ctx, 11, 3, '#ffe066', 10, 3);
        px(ctx, 9, 9, '#d4a62a', 14, 2);
        px(ctx, 14, 9, '#3da85b', 4, 3); // 额心绿宝石心！
        break;
      }

      case 'eren': {
        // 艾伦·耶格尔：微长深棕发 + 翡翠绿眸 + 眼下红褐巨人泪痕 + 黑大衣
        fillBg(ctx, '#d4d8dc', '#bcc3c9', '#f2e4bd');
        baseShoulders(ctx, '#242329', '#141317', '#f5d6bc', '#d6b396');
        px(ctx, 13, 22, '#42404a', 6, 10);
        baseHead(ctx, '#f5d6bc', '#d6b396');
        drawEyes(ctx, '#389e77');
        // 眼下标志性巨人泪痕印记！
        px(ctx, 11, 16, '#9e4742', 1, 3);
        px(ctx, 20, 16, '#9e4742', 1, 3);
        px(ctx, 14, 18, '#9e685c', 4, 1);
        // 中长蓬松棕黑发
        px(ctx, 8, 5, '#2b201c', 16, 6);
        px(ctx, 7, 10, '#2b201c', 3, 10);
        px(ctx, 22, 10, '#2b201c', 3, 10);
        px(ctx, 11, 10, '#2b201c', 3, 2);
        px(ctx, 18, 10, '#2b201c', 3, 2);
        break;
      }

      case 'emiya': {
        // 卫宫 Archer：雪白大背头 + 古铜肤色 + 标志性绯红圣骸布大衣 + 黑护甲
        fillBg(ctx, '#dfd0c8', '#ccb7ad', '#ffd2b3');
        baseShoulders(ctx, '#b82828', '#851a1a', '#c99771', '#a67653');
        px(ctx, 12, 22, '#1f2026', 8, 10);
        px(ctx, 14, 24, '#aeb6c2', 4, 2);
        baseHead(ctx, '#c99771', '#a67653');
        drawEyes(ctx, '#697a8c');
        px(ctx, 14, 18, '#855342', 4, 1);
        // 雪白向后梳起的帅气短发
        px(ctx, 8, 5, '#f2f3f7', 16, 6);
        px(ctx, 10, 3, '#ffffff', 12, 3);
        px(ctx, 8, 9, '#d9dce6', 2, 4);
        px(ctx, 22, 9, '#d9dce6', 2, 4);
        break;
      }

      case 'kaneki': {
        // 金木研：雪白碎发 + 右常眼/左漆黑猩红赫眼 + 标志性黑皮革拉链口罩！
        fillBg(ctx, '#dbd4d6', '#c7bcc0', '#ffd4dc');
        baseShoulders(ctx, '#1e1e24', '#101014', '#faf0e8', '#dfd0c5');
        px(ctx, 13, 22, '#2d2d36', 6, 10);
        baseHead(ctx, '#faf0e8', '#dfd0c5');
        // 左眼黑底红瞳赫眼 + 右眼灰眸！
        px(ctx, 11, 14, '#fffdf7', 3, 2); px(ctx, 12, 14, '#4f5461', 2, 2);
        px(ctx, 18, 14, '#141418', 3, 2); px(ctx, 19, 14, '#e62e3d', 2, 2);
        // 标志性黑口罩 + 银色咧嘴拉链！
        px(ctx, 10, 16, '#1a1a21', 12, 5);
        px(ctx, 12, 18, '#d4d8e0', 8, 2);
        px(ctx, 14, 18, '#1a1a21', 1, 2); px(ctx, 17, 18, '#1a1a21', 1, 2);
        // 飘逸雪白碎发
        px(ctx, 8, 5, '#f5f6fa', 16, 6);
        px(ctx, 8, 10, '#e3e6f0', 4, 4);
        px(ctx, 20, 10, '#e3e6f0', 4, 4);
        px(ctx, 13, 10, '#f5f6fa', 6, 2);
        break;
      }

      case 'gintoki': {
        // 坂田银时：蓬松银蓝自然卷 + 红棕死鱼眼 + 蓝云纹白和服半露黑内衫
        fillBg(ctx, '#d4dfe6', '#bcccd6', '#ffffff');
        baseShoulders(ctx, '#f7f6f2', '#d9d8d2', '#f7d9bf', '#dbb89a');
        px(ctx, 14, 22, '#24242b', 10, 10); // 黑内衫
        px(ctx, 6, 25, '#478ec4', 6, 3);    // 蓝云纹袖边
        px(ctx, 11, 22, '#478ec4', 3, 9);
        baseHead(ctx, '#f7d9bf', '#dbb89a');
        // 死鱼眼红棕瞳（半睁眼皮）
        px(ctx, 11, 13, '#473632', 3, 1);
        px(ctx, 18, 13, '#473632', 3, 1);
        drawEyes(ctx, '#9c3e3e');
        px(ctx, 14, 18, '#a6685c', 4, 1);
        // 招牌蓬松银蓝自然卷！
        px(ctx, 7, 5, '#d9e5f0', 18, 6);
        px(ctx, 9, 3, '#eaf2fa', 14, 3);
        px(ctx, 6, 8, '#c2d4e3', 3, 6);
        px(ctx, 23, 8, '#c2d4e3', 3, 6);
        px(ctx, 12, 10, '#d9e5f0', 8, 2);
        break;
      }

      case 'conan': {
        // 江户川柯南：棕黑呆毛发 + 大号白反光圆眼镜 + 蓝西装 + 鲜红蝴蝶结变声器！
        fillBg(ctx, '#d1dfeb', '#b8cde0', '#ffffff');
        baseShoulders(ctx, '#2b5599', '#1c3b6e', '#f7d9bf', '#dbb89a');
        px(ctx, 13, 22, '#faf8f2', 6, 10);
        // 标志性鲜红蝴蝶结领结！
        px(ctx, 13, 23, '#d92b2b', 6, 3);
        px(ctx, 15, 24, '#9c1c1c', 2, 1);
        baseHead(ctx, '#f7d9bf', '#dbb89a');
        drawEyes(ctx, '#2e5c99');
        px(ctx, 15, 18, '#a6685c', 2, 1);
        // 标志性大号镜片 + 一抹白反光！
        px(ctx, 10, 13, '#262426', 5, 4); px(ctx, 11, 14, '#e6f5ff', 3, 2);
        px(ctx, 17, 13, '#262426', 5, 4); px(ctx, 18, 14, '#ffffff', 3, 2);
        px(ctx, 15, 14, '#262426', 2, 1);
        // 棕黑短发 + 右上角招牌翘呆毛
        px(ctx, 8, 5, '#2b201c', 16, 6);
        px(ctx, 20, 3, '#2b201c', 4, 3);
        px(ctx, 11, 10, '#2b201c', 3, 2);
        break;
      }

      case 'deadpool': {
        // 死侍：红黑面罩 + 大黑眼圈白眼（一挑眉搞笑表情！）+ 背后双刀柄
        fillBg(ctx, '#dfd0d0', '#ccb8b8', '#ffe3e3');
        // 背后交叉双刀柄！
        px(ctx, 6, 4, '#242429', 3, 6); px(ctx, 7, 10, '#a6adb8', 2, 5);
        px(ctx, 23, 4, '#242429', 3, 6); px(ctx, 23, 10, '#a6adb8', 2, 5);
        // 红黑战衣
        px(ctx, 5, 24, '#b82525', 22, 8);
        px(ctx, 7, 24, '#1b1b21', 4, 8);
        px(ctx, 21, 24, '#1b1b21', 4, 8);
        px(ctx, 14, 20, '#8f1b1b', 4, 4);
        // 红色紧身头套
        px(ctx, 10, 7, '#c92a2a', 12, 14);
        px(ctx, 11, 6, '#c92a2a', 10, 15);
        px(ctx, 9, 10, '#b52424', 14, 9);
        // 标志性大块黑眼斑 + 不对称挑眉小白眼！
        px(ctx, 10, 11, '#17171c', 5, 6);
        px(ctx, 17, 10, '#17171c', 5, 7);
        px(ctx, 11, 13, '#ffffff', 3, 2);
        px(ctx, 18, 12, '#ffffff', 3, 3);
        break;
      }

      case 'wolverine': {
        // 金刚狼：狂野双角黑发 + 络腮胡 + 经典黄蓝战衣 + 两侧三道银光艾德曼钢爪！
        fillBg(ctx, '#e3d9c5', '#d1c3a9', '#f5f8fa');
        // 两侧闪亮三道银白钢爪！
        px(ctx, 3, 16, '#dbe3ed', 1, 12); px(ctx, 5, 17, '#ffffff', 1, 11);
        px(ctx, 28, 16, '#dbe3ed', 1, 12); px(ctx, 26, 17, '#ffffff', 1, 11);
        // 经典黄蓝黑虎纹战衣
        baseShoulders(ctx, '#e6bd36', '#bd951c', '#ecc6a6', '#cc9f7e');
        px(ctx, 6, 23, '#22599c', 4, 9);
        px(ctx, 22, 23, '#22599c', 4, 9);
        px(ctx, 12, 25, '#1c1c21', 8, 2);
        baseHead(ctx, '#ecc6a6', '#cc9f7e');
        drawEyes(ctx, '#38302b');
        // 粗犷络腮胡与鬓角
        px(ctx, 10, 17, '#29211e', 12, 4);
        px(ctx, 13, 18, '#ecc6a6', 6, 2);
        px(ctx, 14, 18, '#8a5244', 4, 1);
        // 标志性狼耳状上翘黑发！
        px(ctx, 7, 4, '#1f1a18', 4, 8);
        px(ctx, 21, 4, '#1f1a18', 4, 8);
        px(ctx, 10, 7, '#1f1a18', 12, 4);
        break;
      }

      case 'wanda': {
        // 猩红女巫：标志性猩红头冠 + 栗红长波浪发 + 发光绯红双眼 + 暗红战袍
        fillBg(ctx, '#e0cfd4', '#ccb6bd', '#ff6b81');
        px(ctx, 7, 9, '#7a332b', 18, 16); // 长栗红发背景
        baseShoulders(ctx, '#7a1c26', '#4f1017', '#fae0cc', '#dcbea6');
        px(ctx, 12, 23, '#a82534', 8, 9);
        baseHead(ctx, '#fae0cc', '#dcbea6');
        // 发光绯红混沌双眸！
        drawEyes(ctx, '#ff2e4c', '#ff2e4c', '#ffccd4');
        px(ctx, 14, 18, '#a64d54', 4, 1);
        // 标志性猩红女巫尖角头冠！
        px(ctx, 9, 8, '#b82130', 14, 3);
        px(ctx, 10, 5, '#d9293b', 3, 4);
        px(ctx, 19, 5, '#d9293b', 3, 4);
        px(ctx, 15, 7, '#d9293b', 2, 3);
        // 两侧飘逸长发
        px(ctx, 7, 10, '#8c3b32', 3, 13);
        px(ctx, 22, 10, '#8c3b32', 3, 13);
        break;
      }

      case 'vader': {
        // 达斯·维达：标志性漆黑武士头盔 + 灰黑呼吸三角格栅 + 胸口红蓝控制板 + 红光剑！
        fillBg(ctx, '#cfd0d9', '#b8bac7', '#ff5959');
        // 右侧发光绯红光剑！
        px(ctx, 27, 4, '#ff3333', 2, 22);
        px(ctx, 27, 5, '#ffd4d4', 1, 20);
        // 黑盔甲与胸口红蓝控制面板
        px(ctx, 4, 23, '#17171c', 24, 9);
        px(ctx, 12, 25, '#2b2d36', 8, 5);
        px(ctx, 13, 26, '#e63939', 2, 2);
        px(ctx, 16, 26, '#3890e0', 2, 2);
        px(ctx, 18, 28, '#5cd678', 1, 1);
        // 标志性穹顶+外扩裙边黑头盔！
        px(ctx, 10, 5, '#1b1c24', 12, 16);
        px(ctx, 8, 12, '#14151c', 16, 10);
        px(ctx, 7, 16, '#14151c', 18, 6);
        px(ctx, 11, 6, '#3a3d4d', 4, 3); // 头盔高光
        // 漆黑护目镜 + 标志性银灰三角呼吸格栅
        px(ctx, 11, 12, '#0b0b0f', 4, 3);
        px(ctx, 17, 12, '#0b0b0f', 4, 3);
        px(ctx, 13, 16, '#6e7382', 6, 4);
        px(ctx, 14, 17, '#1b1c24', 1, 3);
        px(ctx, 16, 17, '#1b1c24', 1, 3);
        px(ctx, 18, 17, '#1b1c24', 1, 3);
        break;
      }

      case 'gandalf': {
        // 甘道夫：高耸灰色尖顶巫师帽 + 飘逸雪白大胡子 + 灰袍 + 发光法杖头
        fillBg(ctx, '#dcd8cc', '#c7c1b2', '#fff8d6');
        // 左侧发光魔杖
        px(ctx, 4, 8, '#694e36', 2, 24);
        px(ctx, 3, 6, '#fff8c4', 4, 4);
        px(ctx, 4, 7, '#ffffff', 2, 2);
        // 灰色法师长袍
        baseShoulders(ctx, '#737882', '#52565e', '#f2d8c4', '#d4b59e');
        baseHead(ctx, '#f2d8c4', '#d4b59e');
        drawEyes(ctx, '#4f6d82');
        // 标志性超长雪白大胡子与银长发！
        px(ctx, 8, 11, '#e6e8ed', 2, 11);
        px(ctx, 22, 11, '#e6e8ed', 2, 11);
        px(ctx, 10, 17, '#f5f6fa', 12, 8);
        px(ctx, 12, 24, '#f5f6fa', 8, 5);
        px(ctx, 14, 28, '#e6e8ed', 4, 3);
        // 经典灰色大檐尖顶巫师帽！
        px(ctx, 6, 10, '#5a5f69', 20, 2);
        px(ctx, 9, 6, '#6e7480', 14, 4);
        px(ctx, 12, 3, '#6e7480', 8, 3);
        px(ctx, 15, 1, '#5a5f69', 4, 2);
        break;
      }

      case 'mario': {
        // 马里奥：红帽白圆M标 + 浓黑八字大胡子 + 红衬衫 + 蓝背带裤双金扣！
        fillBg(ctx, '#cfe3f0', '#b5d2e6', '#ffe866');
        // 红衣蓝背带裤 + 两颗经典大金扣
        baseShoulders(ctx, '#d42c2c', '#9c1c1c', '#f7d5b5', '#dbb38f');
        px(ctx, 10, 23, '#265eb8', 12, 9);
        px(ctx, 11, 26, '#f5cf3d', 2, 2);
        px(ctx, 19, 26, '#f5cf3d', 2, 2);
        baseHead(ctx, '#f7d5b5', '#dbb38f');
        drawEyes(ctx, '#2665b8');
        // 标志性圆鼻头与浓黑八字大胡子！
        px(ctx, 14, 15, '#e8b892', 4, 3);
        px(ctx, 11, 17, '#241a16', 10, 2);
        px(ctx, 10, 18, '#241a16', 3, 1);
        px(ctx, 19, 18, '#241a16', 3, 1);
        // 两侧棕发 + 标志性鲜红鸭舌帽 + 白底红M
        px(ctx, 9, 11, '#593722', 2, 3);
        px(ctx, 21, 11, '#593722', 2, 3);
        px(ctx, 8, 9, '#b82121', 17, 2);
        px(ctx, 9, 5, '#d92b2b', 14, 5);
        px(ctx, 14, 6, '#ffffff', 4, 3);
        px(ctx, 15, 7, '#d92b2b', 2, 1);
        break;
      }

      case 'kratos': {
        // 奎托斯：苍白骨灰光头 + 标志性左眼纵贯猩红战纹 + 浓黑络腮胡 + 战甲肩带
        fillBg(ctx, '#dad4ce', '#c4bcb4', '#ff7a59');
        baseShoulders(ctx, '#e6e0da', '#c4bdb6', '#ebe6e1', '#cfc7bf');
        pxLine(ctx, 9, 23, 22, 31, '#593b28'); // 皮革斜背带
        px(ctx, 6, 23, '#7a5234', 5, 5);       // 战神皮护肩
        // 苍白骨灰圆头 + 浓密黑络腮胡
        px(ctx, 10, 6, '#ebe6e1', 12, 15);
        px(ctx, 11, 5, '#ebe6e1', 10, 16);
        // 标志性猩红战纹（绕过左眼直抵眉骨！）
        px(ctx, 11, 7, '#b82323', 3, 11);
        px(ctx, 10, 9, '#b82323', 2, 4);
        // 怒目眉眼
        px(ctx, 11, 13, '#261e1c', 4, 1);
        px(ctx, 17, 13, '#261e1c', 4, 1);
        drawEyes(ctx, '#5c3c28');
        // 浓密大胡子
        px(ctx, 10, 17, '#29211d', 12, 5);
        px(ctx, 12, 21, '#29211d', 8, 2);
        px(ctx, 14, 18, '#a66b5c', 4, 1);
        break;
      }

      case 'dante': {
        // 但丁：飘逸银白中分碎发 + 冰蓝双眸 + 标志性大红立领风衣 + 暗红护符
        fillBg(ctx, '#dcd1d1', '#c7b8b8', '#ffebcc');
        baseShoulders(ctx, '#b8212b', '#82141c', '#f5d6bc', '#d6b396');
        px(ctx, 11, 21, '#b8212b', 10, 4);
        px(ctx, 13, 23, '#211f24', 6, 9);
        px(ctx, 15, 25, '#e63946', 2, 2); // 胸前红护符
        baseHead(ctx, '#f5d6bc', '#d6b396');
        drawEyes(ctx, '#3b88c9');
        px(ctx, 14, 18, '#a6685c', 4, 1);
        px(ctx, 18, 17, '#a6685c', 1, 1);
        // 银白帅气中分长刘海
        px(ctx, 8, 5, '#ebedf2', 16, 6);
        px(ctx, 7, 9, '#d9dce6', 4, 7);
        px(ctx, 21, 9, '#d9dce6', 4, 7);
        px(ctx, 10, 10, '#ebedf2', 4, 3);
        px(ctx, 18, 10, '#ebedf2', 4, 3);
        break;
      }

      case 'sans': {
        // Sans：圆润纯白骷髅头 + 黑眼窝 + 标志性发光青蓝左眼 + 咧嘴笑 + 天蓝连帽卫衣！
        fillBg(ctx, '#ced6e3', '#b5c1d4', '#6be0ff');
        // 标志性天蓝连帽卫衣 + 灰白毛领 + 白T恤
        px(ctx, 5, 23, '#3b82c9', 22, 9);
        px(ctx, 9, 21, '#e6e8ed', 14, 3);
        px(ctx, 13, 24, '#faf8f2', 6, 8);
        // 圆润纯白骷髅头
        px(ctx, 9, 6, '#ffffff', 14, 12);
        px(ctx, 8, 9, '#ffffff', 16, 9);
        px(ctx, 10, 17, '#ffffff', 12, 4);
        // 漆黑双目眼窝 + 左眼（画布右侧）发光青蓝审判之眼！
        px(ctx, 10, 11, '#14151c', 4, 4);
        px(ctx, 18, 11, '#14151c', 4, 4);
        px(ctx, 19, 12, '#47d9ff', 3, 2);
        px(ctx, 20, 12, '#ffffff', 1, 1);
        // 三角鼻孔 + 标志性宽大锯齿咧嘴笑！
        px(ctx, 15, 15, '#14151c', 2, 2);
        px(ctx, 11, 18, '#14151c', 10, 2);
        px(ctx, 12, 18, '#ffffff', 1, 2);
        px(ctx, 14, 18, '#ffffff', 1, 2);
        px(ctx, 17, 18, '#ffffff', 1, 2);
        px(ctx, 19, 18, '#ffffff', 1, 2);
        break;
      }

      case 'joker': {
        // DC 小丑 Joker：鲜绿狂乱卷发 + 惨白油彩脸 + 猩红大裂口笑 + 经典紫色西装 + 绿马甲 + 胸前黄花！
        fillBg(ctx, '#dcd1e6', '#c6b5d6', '#98f0a8');
        // 经典 DC 紫色西装外套 + 鲜绿马甲 + 橙黄喷酸胸花 + 紫黑领结
        baseShoulders(ctx, '#7636a8', '#4f1f75', '#faf8f2', '#dcd8ce');
        px(ctx, 11, 22, '#2f964e', 10, 10);
        px(ctx, 14, 22, '#d9a42e', 4, 2); // 领口饰带
        px(ctx, 15, 24, '#241c2b', 2, 8);
        px(ctx, 9, 25, '#f5cf3d', 2, 2);  // 紫色翻领上的黄色胸花！
        baseHead(ctx, '#faf8f2', '#dedad0');
        // 烟熏紫黑眼圈 + 疯狂绿瞳
        px(ctx, 10, 13, '#3b3242', 5, 3);
        px(ctx, 17, 13, '#3b3242', 5, 3);
        drawEyes(ctx, '#38b552');
        // 标志性猩红大裂口笑（嘴角高挑！）
        px(ctx, 10, 17, '#d9212e', 12, 2);
        px(ctx, 11, 18, '#ffffff', 10, 1);
        px(ctx, 9, 16, '#d9212e', 2, 2);
        px(ctx, 21, 16, '#d9212e', 2, 2);
        // 凌乱饱满鲜绿卷发！
        px(ctx, 8, 5, '#2fa84a', 16, 6);
        px(ctx, 6, 7, '#228739', 3, 7);
        px(ctx, 23, 7, '#228739', 3, 7);
        px(ctx, 10, 3, '#4cd168', 12, 3);
        break;
      }

      case 'jiangshi': {
        // 清朝僵尸：红缨清朝官帽 + 额头镇尸黄符 + 青灰僵脸与獠牙 + 暗青清官补服！
        fillBg(ctx, '#c8d4d1', '#aebfba', '#d9f2cc');
        // 暗青清朝官服 + 胸前金边方形补子 + 白朝珠
        baseShoulders(ctx, '#1e2740', '#121829', '#9ab5aa', '#7a9489');
        px(ctx, 11, 22, '#2d3b5e', 10, 2);
        px(ctx, 13, 25, '#d9a432', 6, 5); // 胸口金色方形补子
        px(ctx, 14, 26, '#b82c2c', 4, 3);
        px(ctx, 11, 23, '#e8e0cc', 1, 5); px(ctx, 20, 23, '#e8e0cc', 1, 5); // 朝珠
        // 青灰僵尸脸 + 乌青黑眼圈 + 两颗白色小獠牙！
        baseHead(ctx, '#a3bdb2', '#7f998e');
        px(ctx, 10, 14, '#2a3338', 4, 3);
        px(ctx, 18, 14, '#2a3338', 4, 3);
        px(ctx, 11, 15, '#d9483b', 2, 1); // 暗红僵眼
        px(ctx, 19, 15, '#d9483b', 2, 1);
        px(ctx, 13, 18, '#3b4745', 6, 2);
        px(ctx, 13, 19, '#ffffff', 1, 2); px(ctx, 18, 19, '#ffffff', 1, 2); // 獠牙
        // 清朝官帽（黑大帽檐 + 红顶戴花翎！）
        px(ctx, 6, 8, '#171b26', 20, 3);
        px(ctx, 9, 4, '#222838', 14, 5);
        px(ctx, 14, 2, '#cf2c2c', 4, 3);
        px(ctx, 11, 5, '#b82525', 10, 2); // 红缨覆盖帽顶
        // 额头正中垂下的镇尸黄纸符（带朱砂符文）！
        px(ctx, 14, 9, '#f2cf46', 4, 8);
        px(ctx, 15, 10, '#c92a2a', 2, 1);
        px(ctx, 15, 12, '#c92a2a', 2, 2);
        px(ctx, 15, 15, '#c92a2a', 2, 1);
        break;
      }

      case 'trump': {
        // 特朗普：招牌金黄侧分大背头 + 暖橘肤色 + 深蓝西装 + 标志性鲜红长领带！
        fillBg(ctx, '#d4dfe8', '#bccbd9', '#ffe8a3');
        baseShoulders(ctx, '#1c2b4f', '#111b33', '#f0b882', '#d1945e');
        px(ctx, 13, 22, '#faf8f2', 6, 10);
        // 标志性鲜红超长领带 + 西装翻领星徽
        px(ctx, 15, 22, '#d42626', 2, 10);
        px(ctx, 10, 25, '#cf2c2c', 2, 1);
        baseHead(ctx, '#f0b882', '#d1945e');
        // 标志性微眯自信眉眼 + 略嘟嘴神情
        px(ctx, 11, 13, '#d9a441', 3, 1);
        px(ctx, 18, 13, '#d9a441', 3, 1);
        drawEyes(ctx, '#3875b8');
        px(ctx, 14, 18, '#b56e5c', 4, 2);
        px(ctx, 15, 18, '#8f4d3f', 2, 1);
        // 标志性蓬松侧分金色大背头！
        px(ctx, 8, 5, '#f2cc57', 16, 6);
        px(ctx, 7, 7, '#e6b83c', 17, 3);
        px(ctx, 10, 3, '#ffe078', 13, 3);
        px(ctx, 19, 4, '#f2cc57', 5, 3); // 右侧挑起发浪
        break;
      }

      case 'viper': {
        // Viper：戴着黑框眼镜的翠绿色毒蛇！（三角蛇头 + 蛇鳞 + 眼镜 + 竖瞳金眼 + 分叉红信子！）
        fillBg(ctx, '#d1e3d4', '#b7d1bc', '#b3ffc2');
        // 盘曲向上的绿色蛇身与淡黄绿腹鳞
        px(ctx, 9, 21, '#2a8c43', 14, 11);
        px(ctx, 12, 22, '#a3e08f', 8, 10);
        px(ctx, 12, 24, '#2a8c43', 8, 1);
        px(ctx, 12, 27, '#2a8c43', 8, 1);
        px(ctx, 12, 30, '#2a8c43', 8, 1);
        // 翠绿色毒蛇头（上宽下收的菱形/三角蛇首）
        px(ctx, 8, 8, '#32a84e', 16, 9);
        px(ctx, 10, 6, '#3ec25c', 12, 13);
        px(ctx, 11, 18, '#2a8c43', 10, 3);
        px(ctx, 13, 7, '#6be07d', 6, 2); // 头顶鳞片高光
        // 标志性分叉吐出的鲜红毒蛇信子！
        px(ctx, 15, 20, '#e63244', 2, 3);
        px(ctx, 14, 23, '#e63244', 1, 2);
        px(ctx, 17, 23, '#e63244', 1, 2);
        // 标志性酷炫黑框眼镜 + 镜片后的金黄蛇竖瞳！
        px(ctx, 8, 11, '#1a1b21', 7, 5);
        px(ctx, 17, 11, '#1a1b21', 7, 5);
        px(ctx, 15, 13, '#1a1b21', 2, 1);
        px(ctx, 9, 12, '#fff5a6', 5, 3);
        px(ctx, 18, 12, '#fff5a6', 5, 3);
        px(ctx, 11, 12, '#1a1b21', 1, 3); // 竖直蛇瞳
        px(ctx, 20, 12, '#1a1b21', 1, 3);
        px(ctx, 9, 12, '#ffffff', 1, 1);
        px(ctx, 18, 12, '#ffffff', 1, 1);
        break;
      }

      case 'xuanshen': {
        // Last炫神 / 许昊龙：穿纯白短袖T恤、棕色齐刘海锅盖头的圆润胖子！
        fillBg(ctx, '#dfd8cc', '#ccc3b4', '#fff5de');
        // 宽厚圆润的白T恤双肩！
        px(ctx, 3, 23, '#faf8f2', 26, 9);
        px(ctx, 3, 25, '#e0dbd0', 2, 7);
        px(ctx, 27, 25, '#e0dbd0', 2, 7);
        px(ctx, 12, 22, '#d4cec2', 8, 3); // 白衣领口阴影
        px(ctx, 13, 21, '#f5d4b8', 6, 3); // 粗脖子
        // 圆润发福大胖脸（比标准脸更宽更圆润！）
        px(ctx, 8, 9, '#f5d4b8', 16, 12);
        px(ctx, 9, 8, '#f5d4b8', 14, 14);
        px(ctx, 10, 21, '#dbb394', 12, 1); // 双下巴微阴影
        px(ctx, 7, 14, '#f5d4b8', 1, 3);
        px(ctx, 24, 14, '#f5d4b8', 1, 3);
        // 传神小眼睛 + 红润腮帮 + 自信歪嘴笑
        px(ctx, 11, 14, '#241e1c', 3, 2); px(ctx, 11, 14, '#ffffff', 1, 1);
        px(ctx, 18, 14, '#241e1c', 3, 2); px(ctx, 18, 14, '#ffffff', 1, 1);
        px(ctx, 9, 17, '#e8a899', 2, 1); px(ctx, 21, 17, '#e8a899', 2, 1);
        px(ctx, 13, 18, '#a66254', 6, 1);
        px(ctx, 18, 17, '#a66254', 1, 1);
        // 标志性厚实棕色锅盖头（圆弧顶 + 齐平厚刘海 + 盖耳两侧）！
        px(ctx, 7, 6, '#6b452c', 18, 6);
        px(ctx, 9, 4, '#7d5235', 14, 4);
        px(ctx, 11, 3, '#8f6040', 10, 2);
        px(ctx, 7, 10, '#6b452c', 3, 4);
        px(ctx, 22, 10, '#6b452c', 3, 4);
        px(ctx, 9, 11, '#593822', 14, 1); // 齐整锅盖刘海边线
        // 角落彩蛋：一颗笑眯眯、软弹抗揍的白胖「小汤圆」！
        px(ctx, 25, 16, '#ffffff', 5, 5);
        px(ctx, 26, 15, '#ffffff', 3, 7);
        px(ctx, 26, 17, '#241e1c', 1, 1); px(ctx, 28, 17, '#241e1c', 1, 1);
        px(ctx, 26, 19, '#e88b8b', 3, 1);
        break;
      }

      case 'chainsawman': {
        // 电锯人·电次完全体：金属橘电锯头盔 + 头顶正中冲天巨型电锯刃 + 发光黄眼 + 钢齿血衬衫！
        fillBg(ctx, '#dfd0cc', '#cab5b0', '#ffaa66');
        // 沾血白衬衫 + 黑领带
        baseShoulders(ctx, '#f5f0e6', '#d4cdc0', '#c92e2e', '#9c1c1c');
        px(ctx, 15, 23, '#1a1a21', 2, 9);
        px(ctx, 9, 25, '#c92e2e', 3, 2);
        px(ctx, 21, 27, '#c92e2e', 2, 3);
        // 金属橘色电锯头盔外壳 + 漆黑排气口
        px(ctx, 9, 9, '#e66824', 14, 12);
        px(ctx, 10, 8, '#ff8538', 12, 13);
        px(ctx, 8, 12, '#24262e', 2, 6);
        px(ctx, 22, 12, '#24262e', 2, 6);
        // 发光锐利黄眼 + 钢牙大嘴！
        px(ctx, 11, 13, '#ffe44d', 3, 2);
        px(ctx, 18, 13, '#ffe44d', 3, 2);
        px(ctx, 10, 17, '#1a1a21', 12, 4);
        px(ctx, 11, 17, '#ffffff', 1, 2); px(ctx, 13, 18, '#ffffff', 1, 2);
        px(ctx, 15, 17, '#ffffff', 2, 2); px(ctx, 18, 18, '#ffffff', 1, 2);
        px(ctx, 20, 17, '#ffffff', 1, 2);
        // 标志性头顶正中冲天巨型钢铁电锯锯刃！！
        px(ctx, 14, 0, '#9ba3b0', 4, 12);
        px(ctx, 15, 1, '#dce2eb', 2, 10);
        px(ctx, 13, 2, '#24262e', 1, 1); px(ctx, 18, 2, '#24262e', 1, 1);
        px(ctx, 13, 5, '#24262e', 1, 1); px(ctx, 18, 5, '#24262e', 1, 1);
        px(ctx, 13, 8, '#c92e2e', 1, 2); px(ctx, 18, 8, '#c92e2e', 1, 2);
        break;
      }

      case 'makima': {
        // 玛奇玛：珊瑚红粉麻花辫 + 标志性金黄同心圆支配眼 + 白衬衫黑领带公安西装！
        fillBg(ctx, '#e3d5d4', '#cfbdbc', '#ffe085');
        // 背后长辫与公安黑外套白衬衫黑领带
        px(ctx, 7, 10, '#cf655d', 18, 14);
        baseShoulders(ctx, '#212229', '#121318', '#fce5d4', '#e0c1ab');
        px(ctx, 12, 22, '#faf8f2', 8, 10);
        px(ctx, 15, 22, '#1a1a21', 2, 10);
        baseHead(ctx, '#fce5d4', '#e0c1ab');
        // 标志性金黄圈状支配恶魔瞳孔！
        px(ctx, 11, 14, '#f2c438', 3, 2); px(ctx, 12, 14, '#7a4514', 1, 1);
        px(ctx, 18, 14, '#f2c438', 3, 2); px(ctx, 19, 14, '#7a4514', 1, 1);
        px(ctx, 14, 18, '#b86862', 4, 1);
        // 珊瑚红粉齐刘海 + 垂在胸前的标志性侧麻花辫
        px(ctx, 8, 5, '#d96c62', 16, 6);
        px(ctx, 8, 10, '#cf655d', 3, 14);
        px(ctx, 21, 10, '#cf655d', 3, 14);
        px(ctx, 11, 10, '#d96c62', 4, 2);
        px(ctx, 17, 10, '#d96c62', 4, 2);
        break;
      }

      case 'dongfang': {
        // 东方不败：烈焰红绸古装金绣 + 高耸乌黑发髻金簪 + 俊美眉眼 + 身侧寒光绣花针！
        fillBg(ctx, '#e6d3d0', '#d4bbb7', '#ffd6a3');
        // 绝美鲜红古装华服 + 金纹交领
        baseShoulders(ctx, '#c41f2b', '#8c121b', '#fce8dc', '#dec2b2');
        pxLine(ctx, 11, 22, 20, 31, '#f0c438');
        pxLine(ctx, 20, 22, 11, 31, '#f0c438');
        // 右侧凌空寒光绣花针与红丝线！
        px(ctx, 26, 8, '#ffffff', 1, 14);
        px(ctx, 25, 11, '#e63946', 1, 8);
        baseHead(ctx, '#fce8dc', '#dec2b2');
        drawEyes(ctx, '#2b1e21');
        px(ctx, 14, 18, '#c93848', 4, 1); // 红唇
        // 高耸精致黑发髻 + 金步摇发冠！
        px(ctx, 8, 6, '#1a181f', 16, 5);
        px(ctx, 12, 2, '#1a181f', 8, 5);
        px(ctx, 10, 3, '#f2c946', 12, 2); // 金发簪横贯发髻
        px(ctx, 8, 10, '#1a181f', 2, 10);
        px(ctx, 22, 10, '#1a181f', 2, 10);
        break;
      }

      case 'yuta': {
        // 乙骨忧太：凌乱黑发 + 明显黑眼圈 + 标志性纯白咒术高专校服 + 背后紫黑里香咒灵雾！
        fillBg(ctx, '#d4d1e3', '#beb9d4', '#a375ff');
        // 背后隐约浮现的紫黑里香怨灵气场
        px(ctx, 4, 10, '#6a48a8', 4, 13);
        px(ctx, 24, 10, '#6a48a8', 4, 13);
        // 标志性白色高领高专校服 + 黑内搭
        baseShoulders(ctx, '#faf8f2', '#dcd8ce', '#f7e0cf', '#d9beaa');
        px(ctx, 11, 21, '#faf8f2', 10, 5);
        px(ctx, 13, 21, '#1d1e26', 6, 3);
        baseHead(ctx, '#f7e0cf', '#d9beaa');
        drawEyes(ctx, '#2b3859');
        // 招牌忧郁黑眼圈！
        px(ctx, 11, 16, '#8c8396', 3, 1);
        px(ctx, 18, 16, '#8c8396', 3, 1);
        px(ctx, 15, 18, '#a66d62', 2, 1);
        // 凌乱分岔黑发
        px(ctx, 8, 5, '#191a24', 16, 6);
        px(ctx, 7, 9, '#191a24', 3, 6);
        px(ctx, 22, 9, '#191a24', 3, 6);
        px(ctx, 10, 10, '#191a24', 3, 3);
        px(ctx, 16, 10, '#191a24', 4, 2);
        break;
      }

      case 'cap': {
        // 美国队长：经典蓝头盔白A标 + 露下巴 + 蓝白红星条胸甲 + 右侧振金红白蓝圆盾！
        fillBg(ctx, '#cfe0ed', '#b5cde0', '#ffffff');
        // 蓝红白星条战衣
        baseShoulders(ctx, '#2354a8', '#173873', '#f5d2b5', '#d9b08e');
        px(ctx, 14, 25, '#ffffff', 4, 4); // 胸口白星
        px(ctx, 12, 29, '#c92a2a', 8, 3);
        // 右侧经典红白蓝振金圆盾一角！
        px(ctx, 24, 17, '#cf2c2c', 6, 12);
        px(ctx, 25, 19, '#ffffff', 4, 8);
        px(ctx, 26, 21, '#2354a8', 3, 4);
        // 经典蓝色头盔 + 额头白 A + 小白翼
        px(ctx, 10, 6, '#2354a8', 12, 11);
        px(ctx, 11, 5, '#2b63c4', 10, 11);
        px(ctx, 15, 7, '#ffffff', 2, 4); px(ctx, 14, 9, '#ffffff', 4, 1); // 白色 A 标志
        px(ctx, 8, 10, '#ffffff', 2, 2); px(ctx, 22, 10, '#ffffff', 2, 2); // 头盔小翼
        // 露出的刚毅下巴与蓝眼
        px(ctx, 11, 16, '#f5d2b5', 10, 5);
        px(ctx, 14, 18, '#a6685c', 4, 1);
        drawEyes(ctx, '#2b75c9');
        break;
      }

      case 'nikaluffy': {
        // 尼卡路飞·五档：纯白烈焰云发 + 漂浮纯白云带羽衣 + 绯红双眸 + 超级灿烂大笑！
        fillBg(ctx, '#dce6f0', '#c4d4e3', '#ffffff');
        // 背后漂浮的纯白神明云带羽衣！
        px(ctx, 3, 14, '#ffffff', 5, 10);
        px(ctx, 24, 14, '#ffffff', 5, 10);
        px(ctx, 6, 11, '#f0f4fa', 4, 5);
        px(ctx, 22, 11, '#f0f4fa', 4, 5);
        // 纯白敞胸马甲
        baseShoulders(ctx, '#ffffff', '#dce2eb', '#f7d5b5', '#dbb38f');
        px(ctx, 13, 23, '#f7d5b5', 6, 9);
        baseHead(ctx, '#f7d5b5', '#dbb38f');
        // 绯红闪亮大眼 + 眼下疤痕 + 超宽露齿大笑！
        drawEyes(ctx, '#e6396b');
        px(ctx, 19, 17, '#9e544a', 2, 1);
        px(ctx, 12, 18, '#ffffff', 8, 2);
        px(ctx, 12, 18, '#8c3b46', 8, 1);
        // 纯白烈焰卷云冲天发！
        px(ctx, 8, 4, '#ffffff', 16, 7);
        px(ctx, 10, 1, '#ffffff', 5, 4);
        px(ctx, 16, 2, '#ffffff', 5, 4);
        px(ctx, 7, 7, '#e6edf5', 3, 5);
        px(ctx, 22, 7, '#e6edf5', 3, 5);
        break;
      }

      case 'sukuna': {
        // 两面宿傩：粉红背头刺发 + 额头/鼻梁/双颊漆黑咒纹 + 四只红眼 + 白黑和服！
        fillBg(ctx, '#e0cfd4', '#cbb5bc', '#ff7a8a');
        baseShoulders(ctx, '#f5f0e8', '#d4cdc0', '#f5d6bc', '#d6b396');
        px(ctx, 11, 22, '#1c1a21', 10, 10);
        px(ctx, 13, 23, '#f5f0e8', 6, 9);
        baseHead(ctx, '#f5d6bc', '#d6b396');
        // 四只猩红恶眸（主眼 + 眼下副眼）+ 标志性漆黑咒纹！
        drawEyes(ctx, '#d92638');
        px(ctx, 11, 16, '#1c1a21', 3, 1); px(ctx, 12, 16, '#d92638', 1, 1);
        px(ctx, 18, 16, '#1c1a21', 3, 1); px(ctx, 19, 16, '#d92638', 1, 1);
        px(ctx, 14, 11, '#1c1a21', 4, 2); // 额头咒纹
        px(ctx, 14, 14, '#1c1a21', 4, 1); // 鼻梁横纹
        px(ctx, 14, 18, '#9c4d4d', 4, 1);
        // 粉红冲天刺发
        px(ctx, 8, 5, '#eb8c9e', 16, 6);
        px(ctx, 10, 3, '#ffadc0', 12, 3);
        px(ctx, 7, 7, '#d46c80', 2, 4);
        px(ctx, 23, 7, '#d46c80', 2, 4);
        break;
      }

      case 'thor': {
        // 雷神索尔：金色长发 + 银翅雷神头盔 + 发光雷电蓝眸 + 银甲红披风！
        fillBg(ctx, '#cfdce8', '#b5c8db', '#85ebff');
        px(ctx, 4, 23, '#b82525', 24, 9);
        baseShoulders(ctx, '#383e4d', '#222630', '#f5d2b5', '#d9b08e');
        px(ctx, 10, 25, '#cfd6e0', 3, 3); px(ctx, 19, 25, '#cfd6e0', 3, 3); // 胸甲银圆扣
        baseHead(ctx, '#f5d2b5', '#d9b08e');
        // 发光雷电苍蓝双眸 + 金色胡须
        drawEyes(ctx, '#47c9ff', '#47c9ff', '#e0f7ff');
        px(ctx, 11, 18, '#d9b04a', 10, 3);
        px(ctx, 14, 18, '#a6685c', 4, 1);
        // 金色披肩发 + 标志性银灰飞翼战盔！
        px(ctx, 8, 11, '#e6be4c', 3, 11);
        px(ctx, 21, 11, '#e6be4c', 3, 11);
        px(ctx, 9, 5, '#b8c2cf', 14, 6);
        px(ctx, 5, 3, '#eef2f7', 4, 6); // 左侧银羽翼
        px(ctx, 23, 3, '#eef2f7', 4, 6); // 右侧银羽翼
        break;
      }

      case 'hulk': {
        // 绿巨人浩克：宽阔翠绿肌肉巨汉 + 狂乱黑发 + 咬牙白齿怒吼！
        fillBg(ctx, '#d4e0d1', '#bcccb8', '#a3f092');
        // 超级宽厚的翠绿斜方肌与双肩！
        px(ctx, 2, 22, '#4ba843', 28, 10);
        px(ctx, 2, 24, '#368030', 3, 8);
        px(ctx, 27, 24, '#368030', 3, 8);
        px(ctx, 11, 20, '#368030', 10, 3);
        // 宽方硬朗绿色大脸
        px(ctx, 8, 8, '#54b84b', 16, 13);
        px(ctx, 9, 7, '#54b84b', 14, 14);
        // 狂怒眉眼 + 咬紧牙关的纯白大怒嘴！
        px(ctx, 10, 12, '#1e331c', 5, 2);
        px(ctx, 17, 12, '#1e331c', 5, 2);
        px(ctx, 11, 14, '#ffffff', 3, 2); px(ctx, 12, 14, '#1f4d1d', 2, 2);
        px(ctx, 18, 14, '#ffffff', 3, 2); px(ctx, 18, 14, '#1f4d1d', 2, 2);
        px(ctx, 11, 17, '#ffffff', 10, 3);
        px(ctx, 11, 18, '#2b4d27', 10, 1);
        // 浓密凌乱黑发
        px(ctx, 8, 5, '#191c1a', 16, 5);
        px(ctx, 9, 9, '#191c1a', 3, 2); px(ctx, 20, 9, '#191c1a', 3, 2);
        break;
      }

      case 'ichigo': {
        // 黑崎一护：标志性刺猬亮橘发 + 锋利眉眼 + 漆黑死霸装白领 + 胸前红白带！
        fillBg(ctx, '#e3d5c8', '#d1bfb0', '#ffaa66');
        // 漆黑死霸装 + 白色内领 + 标志性斜挎红白剑带
        baseShoulders(ctx, '#1a1a21', '#0d0d12', '#f5d6bc', '#d6b396');
        px(ctx, 12, 22, '#faf8f2', 8, 3);
        pxLine(ctx, 10, 23, 22, 31, '#c93232');
        baseHead(ctx, '#f5d6bc', '#d6b396');
        px(ctx, 11, 13, '#8f4719', 4, 1);
        px(ctx, 17, 13, '#8f4719', 4, 1);
        drawEyes(ctx, '#7a4826');
        px(ctx, 14, 18, '#9e685c', 4, 1);
        // 招牌耀眼亮橘色刺猬短发！
        px(ctx, 8, 5, '#eb7828', 16, 6);
        px(ctx, 10, 2, '#ff9442', 4, 4);
        px(ctx, 16, 3, '#ff9442', 5, 3);
        px(ctx, 7, 7, '#d46217', 2, 5);
        px(ctx, 23, 7, '#d46217', 2, 5);
        px(ctx, 10, 10, '#eb7828', 3, 2);
        px(ctx, 19, 10, '#eb7828', 3, 2);
        break;
      }

      case 'bajie': {
        // 猪八戒：穿黑衣（玄色僧袍）的憨厚猪头！大粉猪耳 + 圆润猪鼻双孔 + 白小獠牙 + 身侧九齿钉耙！
        fillBg(ctx, '#dfd8cc', '#cbc2b2', '#fff0c4');
        // 背后闪亮九齿钉耙一角
        px(ctx, 25, 4, '#b88a2e', 2, 22);
        px(ctx, 23, 4, '#e3b846', 6, 2);
        px(ctx, 23, 6, '#e3b846', 1, 3); px(ctx, 25, 6, '#e3b846', 1, 3); px(ctx, 28, 6, '#e3b846', 1, 3);
        // 玄黑色宽大僧袍（黑衣 + 灰黑衣襟交领！）
        px(ctx, 4, 23, '#1a1a21', 24, 9);
        px(ctx, 6, 22, '#24242e', 20, 10);
        pxLine(ctx, 11, 22, 18, 31, '#3d3d4a');
        pxLine(ctx, 20, 22, 14, 31, '#3d3d4a');
        px(ctx, 13, 21, '#f2b8ba', 6, 2); // 粉色猪脖
        // 黑色小僧帽/头箍边
        px(ctx, 9, 5, '#1d1d24', 14, 4);
        px(ctx, 11, 4, '#2d2d38', 10, 2);
        // 标志性肥厚大粉猪耳朵（向两侧耷拉！）
        px(ctx, 4, 9, '#e69ea3', 5, 7);
        px(ctx, 5, 11, '#cf7e86', 3, 4);
        px(ctx, 23, 9, '#e69ea3', 5, 7);
        px(ctx, 24, 11, '#cf7e86', 3, 4);
        // 圆润饱满粉红猪头！
        px(ctx, 9, 8, '#f7bec2', 14, 13);
        px(ctx, 8, 10, '#f7bec2', 16, 10);
        px(ctx, 10, 20, '#de9ca2', 12, 1);
        // 憨厚黑亮豆豆眼
        px(ctx, 11, 11, '#1a1717', 2, 2); px(ctx, 11, 11, '#ffffff', 1, 1);
        px(ctx, 19, 11, '#1a1717', 2, 2); px(ctx, 19, 11, '#ffffff', 1, 1);
        // 招牌大圆粉猪鼻子 + 两只萌萌黑鼻孔！
        px(ctx, 12, 14, '#e88b94', 8, 4);
        px(ctx, 13, 15, '#59282e', 2, 2);
        px(ctx, 17, 15, '#59282e', 2, 2);
        // 憨厚微笑 + 两颗翘起白色小獠牙！
        px(ctx, 13, 19, '#8c444c', 6, 1);
        px(ctx, 12, 18, '#ffffff', 1, 2);
        px(ctx, 19, 18, '#ffffff', 1, 2);
        break;
      }

      case 'nezha': {
        // 哪吒：双丸子头红发带 + 眉心赤炎魔丸印 + 红肚兜 + 飘舞赤红混天绫！
        fillBg(ctx, '#e6d8cc', '#d4c1b2', '#ff8559');
        // 背后飘逸大红混天绫
        px(ctx, 3, 16, '#d92929', 4, 13);
        px(ctx, 25, 16, '#d92929', 4, 13);
        px(ctx, 4, 15, '#f25c3b', 2, 4); px(ctx, 26, 15, '#f25c3b', 2, 4);
        // 红金莲花肚兜与白肩
        baseShoulders(ctx, '#cf2929', '#991b1b', '#fce0cc', '#debba2');
        px(ctx, 10, 22, '#f2c846', 12, 2); // 金乾坤圈护项
        px(ctx, 14, 25, '#f2c846', 4, 3);
        baseHead(ctx, '#fce0cc', '#debba2');
        drawEyes(ctx, '#2b2424');
        px(ctx, 15, 11, '#d92929', 2, 2); // 眉心火焰红印！
        px(ctx, 14, 18, '#b5685c', 4, 1);
        // 标志性黑发双丸子头 + 鲜红发带！
        px(ctx, 9, 7, '#1b1a21', 14, 4);
        px(ctx, 6, 3, '#1b1a21', 5, 5); px(ctx, 7, 7, '#d92929', 4, 2);
        px(ctx, 21, 3, '#1b1a21', 5, 5); px(ctx, 21, 7, '#d92929', 4, 2);
        break;
      }

      case 'yangjian': {
        // 杨戬（二郎神）：三山飞凤银冠 + 额间发光竖目天眼 + 银白亮甲 + 三尖两刃刀一角
        fillBg(ctx, '#d4dce8', '#bcc8d9', '#fff4b8');
        // 身侧三尖两刃神兵银锋
        px(ctx, 26, 3, '#dce4f0', 2, 25);
        px(ctx, 25, 5, '#ffffff', 4, 4);
        // 银白亮甲与湛蓝战袍
        baseShoulders(ctx, '#cfd8e6', '#9aa6ba', '#f5d8c2', '#d6b59c');
        px(ctx, 12, 23, '#2d4b82', 8, 9);
        px(ctx, 14, 25, '#e8bd46', 4, 3);
        baseHead(ctx, '#f5d8c2', '#d6b59c');
        drawEyes(ctx, '#2b3242');
        // 标志性眉心发光金银竖目天眼！
        px(ctx, 15, 10, '#f5cf3d', 2, 3);
        px(ctx, 15, 11, '#ffffff', 2, 1);
        px(ctx, 14, 18, '#9e685c', 4, 1);
        // 乌黑长发 + 银色三山飞凤冠！
        px(ctx, 8, 7, '#1d1d24', 16, 4);
        px(ctx, 8, 10, '#1d1d24', 2, 11);
        px(ctx, 22, 10, '#1d1d24', 2, 11);
        px(ctx, 10, 4, '#d9e0eb', 12, 4);
        px(ctx, 14, 2, '#f5cf3d', 4, 4);
        break;
      }

      case 'spongebob': {
        // 海绵宝宝：鲜黄多孔方块体 + 大圆蓝眼 + 标志性两颗门牙 + 白衬红领带棕短裤！
        fillBg(ctx, '#c7e3f0', '#a9d2e6', '#ffffff');
        // 棕短裤与白衬衫 + 鲜红领带
        px(ctx, 7, 25, '#7a4d28', 18, 7);
        px(ctx, 7, 21, '#ffffff', 18, 4);
        px(ctx, 15, 22, '#d92929', 2, 5);
        px(ctx, 14, 26, '#d92929', 4, 2);
        // 招牌鲜黄色方块海绵脸 + 绿色海绵孔洞！
        px(ctx, 7, 4, '#f5e038', 18, 17);
        px(ctx, 8, 6, '#c7b824', 2, 2);
        px(ctx, 22, 5, '#c7b824', 2, 2);
        px(ctx, 8, 17, '#c7b824', 2, 2);
        px(ctx, 21, 16, '#c7b824', 2, 2);
        // 巨大圆白眼 + 蓝虹膜
        px(ctx, 10, 8, '#ffffff', 5, 5);
        px(ctx, 17, 8, '#ffffff', 5, 5);
        px(ctx, 12, 10, '#3690d9', 2, 2); px(ctx, 13, 10, '#14151c', 1, 1);
        px(ctx, 18, 10, '#3690d9', 2, 2); px(ctx, 18, 10, '#14151c', 1, 1);
        // 粉红脸颊 + 灿烂笑容 + 两颗大门牙！
        px(ctx, 9, 14, '#eb8888', 2, 2);
        px(ctx, 21, 14, '#eb8888', 2, 2);
        px(ctx, 11, 15, '#992b2b', 10, 2);
        px(ctx, 13, 16, '#ffffff', 2, 2);
        px(ctx, 17, 16, '#ffffff', 2, 2);
        break;
      }

      case 'venom': {
        // 毒液：漆黑油亮共生体头 + 巨大锯齿白眼 + 满嘴尖牙与鲜红长舌 + 胸口白蜘蛛！
        fillBg(ctx, '#cfd0d9', '#b8b9c4', '#ffffff');
        px(ctx, 4, 23, '#14151c', 24, 9);
        // 胸口标志性雪白蜘蛛纹！
        px(ctx, 14, 25, '#ffffff', 4, 4);
        px(ctx, 10, 26, '#ffffff', 12, 1);
        px(ctx, 11, 28, '#ffffff', 10, 1);
        // 漆黑共生体头颅 + 蓝紫高光
        px(ctx, 8, 5, '#14151c', 16, 17);
        px(ctx, 10, 6, '#2d3347', 5, 2);
        // 标志性巨大不规则锐角白眼！
        px(ctx, 9, 9, '#ffffff', 6, 4); px(ctx, 9, 9, '#14151c', 2, 1);
        px(ctx, 17, 9, '#ffffff', 6, 4); px(ctx, 21, 9, '#14151c', 2, 1);
        // 裂开巨口 + 锯齿白尖牙 + 伸出鲜红长舌！
        px(ctx, 9, 15, '#6e1822', 14, 5);
        px(ctx, 10, 15, '#ffffff', 2, 2); px(ctx, 14, 15, '#ffffff', 2, 2); px(ctx, 18, 15, '#ffffff', 2, 2);
        px(ctx, 12, 18, '#ffffff', 2, 2); px(ctx, 17, 18, '#ffffff', 2, 2);
        px(ctx, 14, 18, '#e63956', 4, 5);
        px(ctx, 16, 22, '#e63956', 3, 2);
        break;
      }

      case 'zoro': {
        // 罗罗诺亚·索隆：标志性绿藻短发 + 左眼竖刀疤 + 三枚金耳坠 + 墨绿武士袍红腹卷！
        fillBg(ctx, '#d4dfd6', '#bdd0c1', '#e8f5e9');
        baseShoulders(ctx, '#265c3e', '#173d28', '#f2cfb0', '#d4ad8c');
        px(ctx, 12, 22, '#f2cfb0', 8, 4);
        px(ctx, 9, 27, '#b82929', 14, 5); // 红色束腰腹卷
        baseHead(ctx, '#f2cfb0', '#d4ad8c');
        // 左耳三枚标志性金耳坠
        px(ctx, 8, 16, '#f2c846', 1, 3);
        // 左眼（画布左侧）闭眼刀疤 + 右眼犀利深瞳！
        px(ctx, 11, 14, '#593d34', 3, 1);
        px(ctx, 12, 11, '#8f4742', 1, 6); // 纵贯眼疤！
        px(ctx, 18, 14, '#fffdf7', 3, 2); px(ctx, 18, 14, '#242429', 2, 2);
        px(ctx, 14, 18, '#965d50', 4, 1);
        // 标志性亮绿色短寸绿藻头！
        px(ctx, 9, 5, '#47a356', 14, 6);
        px(ctx, 11, 4, '#62bf72', 10, 2);
        px(ctx, 8, 8, '#388746', 16, 3);
        break;
      }

      case 'killua': {
        // 奇犽：蓬松银白炸毛 + 冰蓝猫眼 + 蓝白高领短袖 + 周身蔚蓝神速电流！
        fillBg(ctx, '#d1dfeb', '#b8cde0', '#70e0ff');
        // 标志性白T配深蓝高领内搭
        baseShoulders(ctx, '#faf8f2', '#dcd8ce', '#fce5d4', '#e0c1ab');
        px(ctx, 11, 21, '#243c75', 10, 4);
        px(ctx, 12, 25, '#243c75', 8, 7);
        baseHead(ctx, '#fce5d4', '#e0c1ab');
        drawEyes(ctx, '#3890e0');
        px(ctx, 14, 18, '#b5746b', 4, 1);
        // 标志性蓬松银白刺猬炸毛！
        px(ctx, 7, 5, '#eef1f7', 18, 6);
        px(ctx, 9, 2, '#ffffff', 14, 4);
        px(ctx, 6, 8, '#d9dfe8', 3, 6);
        px(ctx, 23, 8, '#d9dfe8', 3, 6);
        px(ctx, 11, 10, '#eef1f7', 4, 3);
        px(ctx, 18, 10, '#eef1f7', 3, 2);
        // 身侧跳跃的蓝白神速闪电！
        px(ctx, 4, 14, '#5ce6ff', 2, 2); px(ctx, 26, 12, '#5ce6ff', 2, 2);
        break;
      }

      case 'mcsteve': {
        // Steve（Minecraft）：原汁原味像素方块脸 + 深棕发与胡茬笑 + 紫蓝眼 + 青蓝T恤 + 钻石镐！
        fillBg(ctx, '#cfe3ed', '#b4d1e0', '#ffffff');
        // 右侧标志性亮青色像素钻石镐！
        px(ctx, 26, 12, '#7a5230', 2, 16);
        px(ctx, 23, 8, '#47e0d6', 7, 3);
        px(ctx, 22, 10, '#2bb8af', 2, 3); px(ctx, 29, 10, '#2bb8af', 2, 3);
        // 经典青蓝色方块 T 恤！
        px(ctx, 6, 22, '#22a6b8', 20, 10);
        px(ctx, 13, 22, '#c99875', 6, 2);
        // 标志性完全方正的 14x14 方块头！
        px(ctx, 9, 7, '#d4a381', 14, 15);
        px(ctx, 9, 7, '#3b2416', 14, 4); // 深棕方发
        px(ctx, 9, 10, '#3b2416', 2, 2);
        px(ctx, 21, 10, '#3b2416', 2, 2);
        // 经典白底靛蓝像素眼
        px(ctx, 11, 13, '#ffffff', 2, 2); px(ctx, 13, 13, '#4f429c', 2, 2);
        px(ctx, 17, 13, '#4f429c', 2, 2); px(ctx, 19, 13, '#ffffff', 2, 2);
        // 鼻梁与标志性棕色 U 型胡茬笑！
        px(ctx, 14, 15, '#b58260', 4, 2);
        px(ctx, 12, 17, '#593622', 2, 3);
        px(ctx, 18, 17, '#593622', 2, 3);
        px(ctx, 12, 19, '#593622', 8, 2);
        px(ctx, 14, 17, '#b0725b', 4, 2);
        break;
      }

      case 'chief': {
        // 士官长（Master Chief）：橄榄绿雷神锤头盔 + 反光亮金橘面罩 + 斯巴达绿色重甲！
        fillBg(ctx, '#cfd9d4', '#b6c7bf', '#ffe394');
        // 橄榄绿斯巴达重装护甲
        px(ctx, 4, 23, '#4a5c3a', 24, 9);
        px(ctx, 7, 24, '#242921', 18, 8);
        px(ctx, 9, 25, '#596e46', 14, 6);
        px(ctx, 13, 21, '#242921', 6, 3);
        // 雷神锤 Mark VI 橄榄绿头盔！
        px(ctx, 9, 6, '#596e46', 14, 15);
        px(ctx, 10, 5, '#6a8254', 12, 3);
        px(ctx, 8, 9, '#465737', 16, 9);
        // 标志性反光亮金橘色大护目面罩！
        px(ctx, 10, 10, '#e39622', 12, 6);
        px(ctx, 11, 11, '#ffc447', 8, 3);
        px(ctx, 12, 11, '#fff3b8', 3, 1); // 镜面反光高光
        // 下颌黑灰装甲呼吸器
        px(ctx, 11, 17, '#292e26', 10, 4);
        px(ctx, 13, 18, '#465737', 6, 2);
        break;
      }

      case 'walle': {
        // 瓦力（WALL-E）：复古生锈黄铁盒机身 + 标志性双筒望远镜大眼 + 胸前靴子里的嫩绿小幼苗！
        fillBg(ctx, '#e3d8c5', '#d1c3aa', '#a8e69c');
        // 复古鹅黄铁盒躯干 + 黑色履带轮廓 + 胸口嫩绿小幼苗！
        px(ctx, 7, 19, '#d9a432', 18, 13);
        px(ctx, 5, 23, '#3b3734', 3, 9);
        px(ctx, 24, 23, '#3b3734', 3, 9);
        px(ctx, 9, 20, '#b58221', 14, 3);
        // 标志性绿色小嫩芽！
        px(ctx, 15, 25, '#47a347', 2, 5);
        px(ctx, 13, 24, '#66cc5c', 3, 2);
        px(ctx, 16, 24, '#66cc5c', 3, 2);
        // 细长金属脖颈
        px(ctx, 14, 15, '#736d66', 4, 5);
        // 标志性略微下垂的萌萌双筒望远镜眼睛！
        px(ctx, 7, 8, '#c7c2ba', 8, 7);
        px(ctx, 17, 8, '#c7c2ba', 8, 7);
        px(ctx, 8, 9, '#242933', 6, 5);
        px(ctx, 18, 9, '#242933', 6, 5);
        px(ctx, 10, 10, '#6be0ff', 2, 2); px(ctx, 10, 10, '#ffffff', 1, 1);
        px(ctx, 20, 10, '#6be0ff', 2, 2); px(ctx, 20, 10, '#ffffff', 1, 1);
        break;
      }

      case 'homelander': {
        // 祖国人：金色大背头 + 发光猩红热视线眼 + 假笑 + 深蓝星条战衣 + 金老鹰护肩 + 红白披风！
        fillBg(ctx, '#cfdbe8', '#b6c7db', '#ff5959');
        // 背后红白星条披风！
        px(ctx, 4, 22, '#c92a2a', 24, 10);
        px(ctx, 5, 25, '#faf8f2', 3, 2); px(ctx, 24, 25, '#faf8f2', 3, 2);
        baseShoulders(ctx, '#1e3a6e', '#13264a', '#f7d6bc', '#d9b296');
        // 双肩标志性金色老鹰护肩！
        px(ctx, 6, 22, '#f0c438', 5, 3);
        px(ctx, 21, 22, '#f0c438', 5, 3);
        px(ctx, 13, 24, '#c92a2a', 6, 2);
        baseHead(ctx, '#f7d6bc', '#d9b296');
        // 标志性猩红发光热视线双眼！
        px(ctx, 11, 14, '#ff2626', 3, 2); px(ctx, 12, 14, '#fff0b8', 1, 1);
        px(ctx, 18, 14, '#ff2626', 3, 2); px(ctx, 19, 14, '#fff0b8', 1, 1);
        px(ctx, 10, 14, '#ff6b6b', 1, 1); px(ctx, 21, 14, '#ff6b6b', 1, 1);
        // 标志性冷冽假笑露白牙
        px(ctx, 13, 18, '#ffffff', 6, 2);
        px(ctx, 13, 18, '#b56e62', 6, 1);
        // 金色大背头
        px(ctx, 8, 5, '#e8be46', 16, 6);
        px(ctx, 10, 4, '#f7d768', 12, 2);
        px(ctx, 9, 9, '#d4a62e', 2, 3);
        px(ctx, 21, 9, '#d4a62e', 2, 3);
        break;
      }

      case 'fangyuan': {
        // 古月方源（蛊真人）：飘逸长墨发 + 深邃漆黑双眸 + 白袍黑襟仙尊长衫 + 悬浮青金春秋蝉！
        fillBg(ctx, '#d4ddd9', '#bcc9c4', '#7de0c2');
        px(ctx, 7, 10, '#18181f', 18, 16); // 长黑发背影
        // 白袍黑襟古风仙尊道袍
        baseShoulders(ctx, '#f5f2ea', '#d6d1c4', '#f7decb', '#d9bca6');
        px(ctx, 13, 22, '#1f1e24', 6, 10);
        pxLine(ctx, 11, 22, 17, 30, '#24232b');
        pxLine(ctx, 20, 22, 14, 30, '#24232b');
        baseHead(ctx, '#f7decb', '#d9bca6');
        // 深邃如渊的冷峻纯黑双眸
        drawEyes(ctx, '#141418', '#141418', '#faf7f0');
        px(ctx, 14, 18, '#a66d62', 4, 1);
        // 墨黑长发与中分飘逸鬓角
        px(ctx, 8, 5, '#17171f', 16, 6);
        px(ctx, 7, 9, '#17171f', 3, 14);
        px(ctx, 22, 9, '#17171f', 3, 14);
        px(ctx, 11, 6, '#343445', 6, 1);
        // 右侧悬浮的标志性青金色「春秋蝉」！
        px(ctx, 25, 11, '#5cd6a8', 4, 3);
        px(ctx, 26, 10, '#f2c846', 2, 5);
        px(ctx, 24, 12, '#a8ffe0', 2, 1);
        break;
      }

      case 'chenpingan': {
        // 陈平安（剑来）：束发青衫剑客 + 背后剑箱剑柄 + 腰际朱红养剑葫 + 清澈沉静黑眸！
        fillBg(ctx, '#d4dfd6', '#bccbc0', '#f5f2e6');
        // 背后斜露出的古朴青竹剑箱与剑柄 + 左侧朱红养剑葫！
        px(ctx, 22, 6, '#597056', 4, 18);
        px(ctx, 23, 3, '#b88f3d', 2, 5); // 剑柄露尖
        px(ctx, 4, 18, '#b83b32', 4, 6); // 标志性红葫芦
        px(ctx, 5, 16, '#d9534f', 2, 3);
        // 温润素雅青衫交领长袍
        baseShoulders(ctx, '#4f7a69', '#345749', '#f5d6bc', '#d6b396');
        px(ctx, 13, 22, '#faf6eb', 6, 3);
        pxLine(ctx, 11, 22, 18, 31, '#2b473c');
        baseHead(ctx, '#f5d6bc', '#d6b396');
        drawEyes(ctx, '#26211e');
        px(ctx, 15, 18, '#a66b5c', 2, 1);
        // 少年束发高髻 + 几缕碎刘海
        px(ctx, 13, 2, '#1f1c1c', 6, 4); // 高束发髻
        px(ctx, 13, 5, '#4f7a69', 6, 1); // 青布发带
        px(ctx, 9, 6, '#1f1c1c', 14, 5);
        px(ctx, 9, 10, '#1f1c1c', 2, 4);
        px(ctx, 21, 10, '#1f1c1c', 2, 4);
        break;
      }

      case 'dino_fossil': {
        // 恐龙化石（变身恐龙专属像素画）：岩沙考古背景 + 霸王龙白骨化石头骨、锯齿白牙、颈椎与肋骨骨架！
        fillBg(ctx, '#dfd3bd', '#c7b597', '#a68f6d');
        // 岩层裂纹点缀
        px(ctx, 3, 25, '#a68f6d', 6, 1); px(ctx, 22, 27, '#a68f6d', 7, 1);
        // 弯曲的白骨脊椎与肋骨胸腔（右下至中下）
        px(ctx, 18, 19, '#ede4d0', 4, 10);
        px(ctx, 19, 20, '#d4c5aa', 2, 8);
        // 弧形白骨肋骨条
        px(ctx, 13, 22, '#faf5e8', 6, 2);
        px(ctx, 12, 25, '#faf5e8', 7, 2);
        px(ctx, 13, 28, '#ede4d0', 6, 2);
        px(ctx, 15, 24, '#6e5c48', 3, 1);
        px(ctx, 15, 27, '#6e5c48', 3, 1);
        // 霸王龙小小化石前爪！
        px(ctx, 9, 24, '#faf5e8', 4, 2);
        px(ctx, 8, 26, '#ede4d0', 2, 2);
        // 标志性大型侧面霸王龙化石头骨（朝左咆哮！）
        px(ctx, 6, 6, '#faf5e8', 17, 8);   // 上颌与颅顶主体
        px(ctx, 5, 8, '#faf5e8', 19, 5);   // 吻部延伸
        px(ctx, 8, 5, '#ede4d0', 13, 2);   // 颅骨脊背
        px(ctx, 16, 13, '#d4c5aa', 7, 6);  // 粗壮颈骨连接
        // 空洞黑褐眼眶、鼻孔与颞颥孔（化石感拉满！）
        px(ctx, 7, 8, '#4a3d31', 2, 2);    // 鼻孔
        px(ctx, 11, 8, '#3b3026', 4, 3);   // 眼前窗
        px(ctx, 16, 7, '#2e241c', 4, 4);   // 大眼眶
        px(ctx, 17, 8, '#e3962b', 1, 1);   // 眼眶深处一丝琥珀微光！
        // 锐利锯齿状上排白骨利齿！
        px(ctx, 6, 13, '#ffffff', 1, 2);
        px(ctx, 8, 13, '#ffffff', 1, 3);
        px(ctx, 10, 13, '#ffffff', 1, 2);
        px(ctx, 12, 13, '#ffffff', 1, 3);
        px(ctx, 14, 13, '#ffffff', 1, 2);
        // 张开咆哮的下颌骨与下排利齿！
        px(ctx, 7, 17, '#ede4d0', 13, 3);
        px(ctx, 16, 15, '#d4c5aa', 5, 4);
        px(ctx, 8, 16, '#ffffff', 1, 1);
        px(ctx, 11, 16, '#ffffff', 1, 1);
        px(ctx, 14, 16, '#ffffff', 1, 1);
        break;
      }

      case 'green_slime': {
        // 绿色史莱姆粘液（变身史莱姆粘液专属像素画）：Q弹半透明翠绿果冻团 + 粘液流淌底座 + 气泡高光 + 坏笑豆眼！
        fillBg(ctx, '#dde6d5', '#c5d4b8', '#6ee88a');
        // 底部摊开的粘稠翠绿粘液边缘与小水滴！
        px(ctx, 4, 25, '#259648', 24, 3);
        px(ctx, 6, 27, '#1d7a39', 20, 2);
        px(ctx, 3, 27, '#3cc964', 2, 1); px(ctx, 27, 26, '#3cc964', 3, 2);
        // 半透明果冻圆顶主体（层层像素圆弧！）
        px(ctx, 6, 17, '#2db354', 20, 9);
        px(ctx, 7, 13, '#38c760', 18, 12);
        px(ctx, 9, 10, '#42d46a', 14, 14);
        px(ctx, 11, 8, '#4ce075', 10, 4);
        px(ctx, 13, 7, '#5ce882', 6, 2);
        // 粘液内部半透明果冻透光层
        px(ctx, 10, 12, '#6ee88a', 12, 9);
        px(ctx, 11, 21, '#259648', 10, 3);
        // 左上角晶莹剔透的白色果冻反光弧！
        px(ctx, 11, 10, '#d6ffdc', 4, 2);
        px(ctx, 10, 12, '#d6ffdc', 2, 3);
        px(ctx, 21, 13, '#9effb0', 2, 2); // 内部小气泡
        px(ctx, 23, 19, '#9effb0', 1, 1);
        // 飘在头顶的两滴Q弹绿色粘液小珠
        px(ctx, 7, 7, '#4ce075', 2, 2); px(ctx, 7, 7, '#d6ffdc', 1, 1);
        px(ctx, 24, 9, '#4ce075', 2, 2);
        // 呆萌又带点坏笑的史莱姆大豆眼 + 波浪小嘴！
        px(ctx, 11, 16, '#14381f', 3, 4); px(ctx, 12, 16, '#ffffff', 1, 1);
        px(ctx, 18, 16, '#14381f', 3, 4); px(ctx, 19, 16, '#ffffff', 1, 1);
        px(ctx, 14, 20, '#14381f', 4, 1);
        px(ctx, 13, 19, '#14381f', 1, 1); px(ctx, 18, 19, '#14381f', 1, 1);
        break;
      }

      case 'loki': {
        // 洛基（恶作剧之神）：标志性双角弯曲大金盔 + 黑微卷中长发 + 翡翠绿金边披风 + 狡黠绿眸 + 幽绿幻象星火！
        fillBg(ctx, '#cfdcd4', '#b5cabd', '#5ce68a');
        // 背后长黑发 + 翡翠绿金边王袍披风
        px(ctx, 7, 10, '#18181f', 18, 14);
        baseShoulders(ctx, '#1e5c3b', '#123b25', '#f5dec9', '#d6b89e');
        px(ctx, 9, 23, '#d9a938', 14, 2); // 金色肩甲边
        px(ctx, 13, 24, '#1b1d24', 6, 8);
        px(ctx, 15, 25, '#d9a938', 2, 7);
        // 左侧漂浮一团幽绿诡计幻法火花
        px(ctx, 3, 18, '#38d975', 3, 3); px(ctx, 4, 19, '#c2ffd6', 1, 1);
        baseHead(ctx, '#f5dec9', '#d6b89e');
        // 狡黠翡翠绿眸 + 标志性自信邪魅歪笑
        drawEyes(ctx, '#2ba859');
        px(ctx, 14, 18, '#9e6258', 4, 1);
        px(ctx, 18, 17, '#9e6258', 1, 1);
        // 漆黑中长碎发
        px(ctx, 8, 9, '#18181f', 3, 11);
        px(ctx, 21, 9, '#18181f', 3, 11);
        // 标志性阿斯加德弯曲双角金头盔！
        px(ctx, 9, 7, '#d9a938', 14, 4);
        px(ctx, 11, 6, '#f2cc5c', 10, 2);
        px(ctx, 15, 10, '#d9a938', 2, 2); // 护鼻金梁
        // 向上向外优美弯曲的双金角！
        px(ctx, 7, 5, '#d9a938', 3, 4); px(ctx, 5, 2, '#f2cc5c', 3, 4); px(ctx, 6, 1, '#fff0a6', 2, 2);
        px(ctx, 22, 5, '#d9a938', 3, 4); px(ctx, 24, 2, '#f2cc5c', 3, 4); px(ctx, 24, 1, '#fff0a6', 2, 2);
        break;
      }

      case 'hisoka': {
        // 西索：标志性玫红冲天背发 + 惨白魔术师脸 + 右颊红星 & 左颊蓝水滴 + 飘浮扑克牌！
        fillBg(ctx, '#dfd1da', '#ccb8c5', '#ff94b8');
        // 身侧小扑克牌
        px(ctx, 25, 16, '#ffffff', 4, 6); px(ctx, 26, 18, '#d92b38', 2, 2);
        baseShoulders(ctx, '#f2ede4', '#d4ccbe', '#fcf2eb', '#e0d0c5');
        px(ctx, 12, 23, '#b8284b', 8, 9);
        px(ctx, 15, 25, '#2b6cb8', 2, 2);
        baseHead(ctx, '#fcf2eb', '#e0d0c5');
        drawEyes(ctx, '#d99a26');
        // 标志性左颊红星星 & 右颊蓝水滴！
        px(ctx, 10, 16, '#e02847', 2, 2);
        px(ctx, 20, 16, '#2b82d9', 2, 2);
        px(ctx, 14, 18, '#a64d5e', 4, 1);
        px(ctx, 18, 17, '#a64d5e', 1, 1);
        // 标志性高耸玫红背发
        px(ctx, 9, 4, '#d9386b', 14, 7);
        px(ctx, 11, 2, '#ff5c8d', 10, 3);
        px(ctx, 14, 1, '#ff85ab', 4, 2);
        break;
      }

      case 'doomslayer': {
        // 毁灭战士：军绿执政官重型战盔 + 半透冰蓝面罩 + 隐约怒目 + 肩扛热能臂刃 + 烈火废墟背光！
        fillBg(ctx, '#d9c5b8', '#c4ab9b', '#ff6b38');
        // 左肩重型肩炮 + 右侧发光橙红臂刃
        px(ctx, 5, 17, '#3d4247', 4, 6);
        px(ctx, 25, 15, '#ff4d24', 2, 12);
        // 厚重暗绿执政官战甲
        px(ctx, 4, 23, '#3b5239', 24, 9);
        px(ctx, 9, 23, '#2b3b29', 14, 9);
        px(ctx, 13, 25, '#6e757d', 6, 4);
        // 标志性厚重执政官头盔
        px(ctx, 9, 6, '#486345', 14, 15);
        px(ctx, 10, 5, '#597855', 12, 3);
        px(ctx, 8, 13, '#2b3b29', 16, 7);
        // 招牌冰蓝半透护目镜面罩（透出锐利双眸！）
        px(ctx, 10, 10, '#2e4a59', 12, 5);
        px(ctx, 11, 11, '#5ca8c9', 10, 3);
        px(ctx, 12, 12, '#1f262e', 2, 1);
        px(ctx, 18, 12, '#1f262e', 2, 1);
        // 呼吸面甲灰金属格栅
        px(ctx, 13, 16, '#596069', 6, 4);
        px(ctx, 14, 17, '#24272b', 4, 2);
        break;
      }

      case 'flash': {
        // 闪电侠：鲜红闪电头罩 + 两侧金色飞翼闪电耳 + 胸口白圆金闪电徽 + 金色电弧！
        fillBg(ctx, '#e3d1c5', '#d1baa9', '#ffe847');
        // 鲜红战衣 + 胸口标志性白圆金闪电徽章
        px(ctx, 5, 24, '#c92424', 22, 8);
        px(ctx, 14, 20, '#a31b1b', 4, 4);
        px(ctx, 13, 25, '#ffffff', 6, 6);
        px(ctx, 15, 26, '#f2c836', 2, 2); px(ctx, 14, 28, '#f2c836', 3, 2);
        // 鲜红流线头罩 + 露出的下巴
        px(ctx, 10, 6, '#d42828', 12, 15);
        px(ctx, 11, 5, '#e63939', 10, 3);
        px(ctx, 11, 16, '#f5d2b5', 10, 5);
        px(ctx, 14, 18, '#a6685c', 4, 1);
        // 两侧标志性金色闪电耳翼！
        px(ctx, 7, 11, '#f5cf3d', 3, 4); px(ctx, 6, 9, '#ffe66b', 2, 3);
        px(ctx, 22, 11, '#f5cf3d', 3, 4); px(ctx, 24, 9, '#ffe66b', 2, 3);
        // 锐利蓝眼 + 金色眉饰
        drawEyes(ctx, '#2b78c9');
        px(ctx, 10, 12, '#f2c836', 12, 1);
        break;
      }

      case 'magneto': {
        // 万磁王：标志性暗红紫抗心灵头盔 + 银白眉发 + 紫红战甲披风 + 悬浮磁力银屑！
        fillBg(ctx, '#dcd1dc', '#c7b8c7', '#cfd6e0');
        // 周身悬浮的磁力金属碎屑
        px(ctx, 4, 12, '#aeb6c2', 2, 2); px(ctx, 26, 15, '#aeb6c2', 2, 2);
        // 标志性紫红高领长披风
        px(ctx, 4, 21, '#5e2369', 24, 11);
        baseShoulders(ctx, '#8c1d35', '#5e1122', '#f0d4be', '#d1b097');
        px(ctx, 11, 23, '#5e2369', 10, 9);
        baseHead(ctx, '#f0d4be', '#d1b097');
        // 威严银白浓眉与坚毅蓝灰眼
        px(ctx, 11, 13, '#e6e8ed', 4, 1);
        px(ctx, 17, 13, '#e6e8ed', 4, 1);
        drawEyes(ctx, '#4f6d82');
        px(ctx, 14, 18, '#8f5d52', 4, 1);
        // 标志性暗红紫全包裹双颊头盔！
        px(ctx, 9, 5, '#8c1d35', 14, 6);
        px(ctx, 11, 4, '#a62642', 10, 2);
        px(ctx, 8, 10, '#6e1738', 3, 10);
        px(ctx, 21, 10, '#6e1738', 3, 10);
        px(ctx, 14, 9, '#5e2369', 4, 3); // 额心紫菱饰
        break;
      }

      case 'kamenrider': {
        // 假面骑士空我：鲜红昆虫假面 + 巨型发光红宝石复眼 + 标志性金色弯曲双角 + 亚玛达姆金腰带微光！
        fillBg(ctx, '#e0d2c8', '#ccb9ab', '#ffe48f');
        // 红黑金装甲胸甲
        px(ctx, 5, 23, '#1e1e24', 22, 9);
        px(ctx, 8, 24, '#b82121', 16, 7);
        px(ctx, 13, 25, '#e3b23c', 6, 4); // 金色肩胸饰
        // 鲜红空我头盔
        px(ctx, 10, 7, '#c92424', 12, 14);
        px(ctx, 11, 6, '#d93232', 10, 15);
        px(ctx, 12, 17, '#1b1b21', 8, 4); // 漆黑护颌与银嘴纹
        px(ctx, 14, 19, '#cfd6e0', 4, 1);
        // 标志性硕大亮红发光复眼！
        px(ctx, 10, 11, '#ff3333', 5, 5); px(ctx, 11, 12, '#ff8f8f', 2, 2);
        px(ctx, 17, 11, '#ff3333', 5, 5); px(ctx, 18, 12, '#ff8f8f', 2, 2);
        px(ctx, 15, 11, '#38c958', 2, 2); // 额心绿宝石信号灯
        // 标志性向上弯出金色锹形双角！
        px(ctx, 11, 4, '#e8bd42', 10, 3);
        px(ctx, 9, 2, '#f5d45e', 3, 4);
        px(ctx, 20, 2, '#f5d45e', 3, 4);
        break;
      }

      case 'ultraman': {
        // 迪迦奥特曼：银白头冠 + 发光乳黄大眼 + 额头幽蓝菱形水晶 + 红紫银复合战躯 + 发光蓝彩色计时器！
        fillBg(ctx, '#cfdce8', '#b5c8db', '#fff5b3');
        // 标志性红紫银三色胸甲 + 胸口发光天蓝彩色计时器！
        px(ctx, 5, 23, '#cfd4de', 22, 9);
        px(ctx, 8, 24, '#b82838', 16, 6);
        px(ctx, 6, 28, '#593b85', 20, 4);
        px(ctx, 11, 24, '#e6b83c', 10, 2); // 金色护胸条
        px(ctx, 14, 26, '#e6b83c', 4, 4);
        px(ctx, 15, 27, '#47d9ff', 2, 2); // 蓝光彩色计时器！
        // 迪迦标志性银白光滑头颅 + 中央头镖脊
        px(ctx, 10, 6, '#dce0e8', 12, 15);
        px(ctx, 11, 5, '#ebeff5', 10, 16);
        px(ctx, 15, 3, '#ebeff5', 2, 5); // 头顶经典银脊
        px(ctx, 15, 8, '#38b5ff', 2, 3); // 额头迪迦蓝水晶！
        // 标志性发光乳黄椭圆大眼！
        px(ctx, 10, 11, '#fff8c4', 5, 4); px(ctx, 11, 12, '#ffffff', 3, 2);
        px(ctx, 17, 11, '#fff8c4', 5, 4); px(ctx, 18, 12, '#ffffff', 3, 2);
        px(ctx, 14, 18, '#a6aebc', 4, 1);
        break;
      }

      case 'rem': {
        // 雷姆：标志性天蓝短发遮住左眼 + 白色荷叶边发带与粉花饰 + 黑白女仆装 + 清澈蓝单眼！
        fillBg(ctx, '#d4e2ed', '#bccfe0', '#e6f5ff');
        // 经典黑白哥特女仆装 + 白色蕾丝围裙
        baseShoulders(ctx, '#1e1f26', '#101014', '#fce5d4', '#e0c1ab');
        px(ctx, 10, 22, '#faf8f5', 12, 4);
        px(ctx, 13, 25, '#faf8f5', 6, 7);
        px(ctx, 15, 24, '#24252e', 2, 2);
        baseHead(ctx, '#fce5d4', '#e0c1ab');
        // 露出清澈水蓝单眼（另一只眼被经典天蓝斜刘海遮住！）
        px(ctx, 18, 14, '#fffdf7', 3, 2);
        px(ctx, 18, 14, '#3690d9', 2, 2);
        px(ctx, 18, 14, '#ffffff', 1, 1);
        px(ctx, 15, 18, '#c77979', 2, 1);
        // 标志性天蓝波波短发 + 斜刘海遮住一侧眼！
        px(ctx, 8, 5, '#5cb4eb', 16, 6);
        px(ctx, 8, 10, '#5cb4eb', 7, 7); // 遮眼斜刘海！
        px(ctx, 21, 10, '#5cb4eb', 3, 9);
        px(ctx, 15, 10, '#78c7f5', 6, 2);
        // 白色女仆发箍 + 右侧小粉花发卡！
        px(ctx, 9, 6, '#ffffff', 14, 2);
        px(ctx, 20, 8, '#f285ab', 3, 2);
        break;
      }

      case 'nekomimi': {
        // 柔情猫娘（专属能力像素画）：柔美樱粉长发 + 一对软萌粉白猫耳 + 粉红魅惑猫瞳 + 金铃铛黑颈圈！
        fillBg(ctx, '#ebd9e2', '#dabfc9', '#ffebf4');
        // 飘逸柔顺樱粉长发背影
        px(ctx, 6, 9, '#f294b8', 20, 18);
        px(ctx, 8, 10, '#ffa8ca', 16, 14);
        // 软萌粉白小裙装 + 标志性金铃铛猫项圈！
        baseShoulders(ctx, '#faf2f5', '#dfd0d6', '#fce5d4', '#e0c1ab');
        px(ctx, 11, 21, '#262124', 10, 2); // 黑绒颈圈
        px(ctx, 15, 22, '#f5cf3d', 2, 2);  // 小金铃铛！
        px(ctx, 12, 24, '#f279a6', 8, 8);
        baseHead(ctx, '#fce5d4', '#e0c1ab');
        // 魅惑粉红大猫眼 + 软萌腮红 + 小猫嘴「w」
        drawEyes(ctx, '#e64785');
        px(ctx, 10, 16, '#ff9eb8', 2, 1);
        px(ctx, 20, 16, '#ff9eb8', 2, 1);
        px(ctx, 14, 18, '#c76b7e', 4, 1);
        px(ctx, 15, 19, '#c76b7e', 2, 1);
        // 齐刘海樱粉长发
        px(ctx, 8, 6, '#f28db3', 16, 5);
        px(ctx, 10, 10, '#ffa8ca', 12, 2);
        px(ctx, 8, 10, '#f28db3', 3, 12);
        px(ctx, 21, 10, '#f28db3', 3, 12);
        // 标志性毛茸茸粉白三角猫耳朵！
        px(ctx, 8, 2, '#f279a6', 4, 5); px(ctx, 9, 4, '#fff0f5', 2, 3);
        px(ctx, 20, 2, '#f279a6', 4, 5); px(ctx, 21, 4, '#fff0f5', 2, 3);
        break;
      }

      case 'mahakala': {
        // 大黑天玛哈嘎拉忿怒相（冈仁波齐专属像素画）：炽焰背光 + 靛黑威严面容 + 三目怒睁 + 五骷髅金冠 + 庄严金红法袍！
        fillBg(ctx, '#3b2421', '#291715', '#ff9e38');
        // 背后升腾的炽烈护法智火背光环！
        px(ctx, 5, 4, '#cf3824', 22, 20);
        px(ctx, 7, 2, '#e86824', 18, 20);
        px(ctx, 9, 4, '#f5a638', 14, 17);
        // 庄严金红密宗法袍与白骨念珠项饰
        baseShoulders(ctx, '#8c1c1c', '#591010', '#2b3247', '#1b2030');
        px(ctx, 9, 23, '#e3b23c', 14, 2);
        px(ctx, 11, 25, '#f2ece1', 2, 2); px(ctx, 15, 26, '#f2ece1', 2, 2); px(ctx, 19, 25, '#f2ece1', 2, 2);
        // 威严靛蓝墨黑忿怒尊面！
        px(ctx, 10, 9, '#242b42', 12, 12);
        px(ctx, 11, 8, '#2b3452', 10, 13);
        // 燃火赤红上冲须发与怒眉
        px(ctx, 8, 7, '#d94c24', 16, 4);
        px(ctx, 10, 12, '#e87a24', 4, 1);
        px(ctx, 18, 12, '#e87a24', 4, 1);
        // 标志性三目怒睁（左右赤金眼 + 眉心竖立智慧第三眼！）
        px(ctx, 11, 13, '#fff0c2', 3, 2); px(ctx, 12, 13, '#cf2424', 1, 2);
        px(ctx, 18, 13, '#fff0c2', 3, 2); px(ctx, 19, 13, '#cf2424', 1, 2);
        px(ctx, 15, 10, '#fff0c2', 2, 3); px(ctx, 15, 11, '#ff3324', 2, 1); // 眉心第三目！
        // 威严忿怒白獠牙
        px(ctx, 12, 17, '#7a1919', 8, 3);
        px(ctx, 13, 17, '#ffffff', 1, 2); px(ctx, 18, 17, '#ffffff', 1, 2);
        // 标志性五骷髅金冠！
        px(ctx, 9, 6, '#e3b23c', 14, 3);
        px(ctx, 10, 5, '#faf5e8', 2, 2);
        px(ctx, 15, 4, '#faf5e8', 2, 3);
        px(ctx, 20, 5, '#faf5e8', 2, 2);
        break;
      }

      case 'rapper': {
        // 电音rap（芝加哥 O'Block 专属像素画）：深肤色黑人说唱歌手 + 精致垂落脏辫 + 闪亮黄金古巴粗项链 + 酷炫墨镜 + 身侧滋滋蓝白闪电球！
        fillBg(ctx, '#ccd4e0', '#b3bfd1', '#5ce6ff');
        // 身侧悬浮的两颗滋滋蓝白电音闪电球！
        px(ctx, 2, 13, '#3898ff', 4, 4); px(ctx, 3, 14, '#ffffff', 2, 2);
        px(ctx, 26, 11, '#3898ff', 4, 4); px(ctx, 27, 12, '#ffffff', 2, 2);
        px(ctx, 4, 9, '#73ecff', 1, 2); px(ctx, 27, 16, '#73ecff', 1, 2);
        // 街头连帽卫衣 + 标志性闪亮粗金古巴项链与金吊坠！
        baseShoulders(ctx, '#24242b', '#141418', '#5c3824', '#3d2417');
        px(ctx, 11, 22, '#f5cc3d', 10, 2); // 粗金项链环
        px(ctx, 12, 24, '#e3b224', 8, 2);
        px(ctx, 14, 26, '#ffe873', 4, 3);  // 闪亮冰晶金吊坠！
        px(ctx, 15, 27, '#ffffff', 2, 1);
        // 深棕黑人肤色脸庞
        baseHead(ctx, '#5c3824', '#3d2417');
        // 酷炫黑框亮边街头墨镜 + 自信咧嘴说唱笑！
        px(ctx, 10, 13, '#14151c', 5, 3); px(ctx, 11, 14, '#47a8e6', 2, 1);
        px(ctx, 17, 13, '#14151c', 5, 3); px(ctx, 18, 14, '#47a8e6', 2, 1);
        px(ctx, 15, 14, '#14151c', 2, 1);
        px(ctx, 13, 18, '#ffffff', 6, 2); // 自信说唱露齿笑
        // 标志性酷炫多缕黑脏辫（Dreadlocks，垂过脸侧带金发扣！）
        px(ctx, 8, 5, '#171517', 16, 5);
        px(ctx, 7, 7, '#171517', 3, 13);
        px(ctx, 22, 7, '#171517', 3, 13);
        px(ctx, 10, 4, '#292529', 2, 7);
        px(ctx, 14, 3, '#292529', 3, 7);
        px(ctx, 19, 4, '#292529', 2, 7);
        px(ctx, 8, 16, '#e3b23c', 1, 1);  // 脏辫金饰扣
        px(ctx, 23, 15, '#e3b23c', 1, 1);
        break;
      }

      case 'neo': {
        // Neo：绿码背景雨 + 窄框黑墨镜 + 黑立领长风衣
        fillBg(ctx, '#1b2b22', '#121f18', '#42e67c');
        px(ctx, 3, 2, '#2eb85c', 1, 5); px(ctx, 7, 6, '#5cf28e', 1, 6);
        px(ctx, 25, 3, '#2eb85c', 1, 6); px(ctx, 28, 10, '#5cf28e', 1, 5);
        baseShoulders(ctx, '#17171c', '#0d0d10', '#f5d4b8', '#d6b092');
        px(ctx, 11, 21, '#17171c', 10, 4); // 高立领风衣
        px(ctx, 14, 24, '#292933', 4, 8);
        baseHead(ctx, '#f5d4b8', '#d6b092');
        // 标志性无框窄长黑墨镜 + 翠绿反光！
        px(ctx, 10, 14, '#0f1014', 5, 2);
        px(ctx, 17, 14, '#0f1014', 5, 2);
        px(ctx, 15, 14, '#0f1014', 2, 1);
        px(ctx, 11, 14, '#5cf28e', 2, 1);
        px(ctx, 18, 14, '#5cf28e', 2, 1);
        px(ctx, 14, 18, '#9e685c', 4, 1);
        // 干练后梳黑短发
        px(ctx, 9, 6, '#18181f', 14, 5);
        px(ctx, 10, 5, '#2b2b36', 10, 2);
        break;
      }

      case 'omniman': {
        // 全能侠：银鬓黑发 + 浓密大胡子 + 白战衣红 O 标 + 大红披风
        fillBg(ctx, '#d4e2ed', '#bcd0e0', '#fff0db');
        px(ctx, 4, 23, '#c42727', 24, 9); // 大红披风
        baseShoulders(ctx, '#f5f4f0', '#dad8d0', '#f2cfb0', '#d4ad8c');
        px(ctx, 6, 23, '#c42727', 4, 4);
        px(ctx, 22, 23, '#c42727', 4, 4);
        // 胸口标志性红色 O 环徽章！
        px(ctx, 13, 25, '#c42727', 6, 5);
        px(ctx, 14, 26, '#f5f4f0', 4, 3);
        px(ctx, 15, 27, '#c42727', 2, 1);
        baseHead(ctx, '#f2cfb0', '#d4ad8c');
        drawEyes(ctx, '#2b4a6e');
        // 标志性超浓密八字大胡子！
        px(ctx, 12, 17, '#332b29', 8, 2);
        px(ctx, 13, 18, '#1f1a18', 6, 1);
        // 黑发 + 两侧标志性银白鬓角！
        px(ctx, 9, 6, '#262326', 14, 5);
        px(ctx, 8, 10, '#e3e6ed', 2, 4);
        px(ctx, 22, 10, '#e3e6ed', 2, 4);
        break;
      }

      case 'hollowknight': {
        // 空洞骑士小骑士：雪白双弯角容器面具 + 漆黑空洞大眼 + 灰蓝破披风
        fillBg(ctx, '#222638', '#171a26', '#dfe8ff');
        // 灰蓝破损披风
        px(ctx, 7, 22, '#4f5d7a', 18, 10);
        px(ctx, 9, 23, '#657699', 14, 9);
        px(ctx, 12, 22, '#3a455c', 8, 3);
        px(ctx, 11, 29, '#171a26', 2, 3);
        px(ctx, 19, 30, '#171a26', 2, 2);
        // 雪白双弯角！
        px(ctx, 8, 3, '#f7f7fa', 3, 7); px(ctx, 9, 2, '#f7f7fa', 2, 2);
        px(ctx, 21, 3, '#f7f7fa', 3, 7); px(ctx, 21, 2, '#f7f7fa', 2, 2);
        px(ctx, 10, 8, '#f7f7fa', 12, 3);
        // 圆润纯白容器面具
        px(ctx, 9, 10, '#f7f7fa', 14, 12);
        px(ctx, 10, 21, '#d8dce6', 12, 1);
        // 标志性漆黑椭圆形空洞双目！
        px(ctx, 11, 14, '#0c0d12', 3, 5);
        px(ctx, 18, 14, '#0c0d12', 3, 5);
        break;
      }

      case 'mob': {
        // 影山茂夫（龙套）：标志性齐刘海西瓜头 + 呆萌死鱼眼 + 黑立领校服 + 七彩超能光点
        fillBg(ctx, '#d4d0e3', '#beb7d4', '#ff7ae0');
        px(ctx, 4, 6, '#5ce6ff', 2, 2); px(ctx, 26, 8, '#ffe05c', 2, 2);
        px(ctx, 5, 16, '#ff7ae0', 2, 2); px(ctx, 25, 17, '#70f09e', 2, 2);
        baseShoulders(ctx, '#1b1b24', '#0f0f14', '#f7d9bf', '#dbb89a');
        px(ctx, 12, 21, '#1b1b24', 8, 4);
        px(ctx, 15, 23, '#e3be4b', 2, 2); // 校服金扣
        baseHead(ctx, '#f7d9bf', '#dbb89a');
        // 标志性面无表情呆萌小圆眼
        px(ctx, 12, 14, '#1b1b21', 2, 2);
        px(ctx, 18, 14, '#1b1b21', 2, 2);
        px(ctx, 15, 18, '#a66b5c', 2, 1);
        // 经典齐刷刷锅盖西瓜头！
        px(ctx, 8, 6, '#181821', 16, 6);
        px(ctx, 9, 5, '#2b2b38', 14, 2);
        px(ctx, 8, 11, '#181821', 16, 2);
        break;
      }

      case 'guts': {
        // 格斯：黑刺发带一缕白发 + 紧闭伤疤右眼 + 鼻梁疤 + 黑铁狂战甲披风 + 斩龙剑柄
        fillBg(ctx, '#382a30', '#261b20', '#d94c4c');
        px(ctx, 23, 3, '#525766', 4, 20); // 背后巨大斩龙剑身！
        px(ctx, 24, 3, '#7b8296', 2, 18);
        baseShoulders(ctx, '#1b1b21', '#0e0e12', '#ebd0b7', '#ccab8e');
        px(ctx, 8, 23, '#383b47', 16, 9); // 黑铁甲
        px(ctx, 9, 22, '#6e1e26', 14, 2); // 暗红披风内衬
        baseHead(ctx, '#ebd0b7', '#ccab8e');
        // 右眼紧闭带疤 + 左眼锐利黑眸 + 鼻梁横疤
        px(ctx, 11, 14, '#7a443d', 3, 1); px(ctx, 12, 13, '#9e4742', 1, 3);
        px(ctx, 18, 14, '#fffdf7', 3, 2); px(ctx, 18, 14, '#1b191c', 2, 2);
        px(ctx, 15, 16, '#b06d60', 2, 1);
        px(ctx, 14, 18, '#8f5d52', 4, 1);
        // 尖刺黑发 + 标志性前额一缕白发！
        px(ctx, 8, 5, '#19181f', 16, 6);
        px(ctx, 10, 3, '#19181f', 3, 3); px(ctx, 18, 3, '#19181f', 4, 3);
        px(ctx, 16, 6, '#e8eaf0', 2, 5); // 白色发缕
        break;
      }

      case 'mikasa': {
        // 三笠：干练黑短发 + 标志性鲜红围巾 + 调查兵团墨绿披风
        fillBg(ctx, '#d4dfd6', '#bdd0c1', '#ffffff');
        baseShoulders(ctx, '#2f5e42', '#1e402c', '#f7d9bf', '#dbb89a');
        px(ctx, 11, 24, '#7a5233', 10, 8);
        baseHead(ctx, '#f7d9bf', '#dbb89a');
        drawEyes(ctx, '#2c303d');
        // 遮到下巴的标志性鲜红大围巾！
        px(ctx, 9, 19, '#b8252c', 14, 5);
        px(ctx, 10, 20, '#d93840', 12, 2);
        px(ctx, 19, 23, '#b8252c', 3, 7);
        // 黑短发波波头 + 中分刘海
        px(ctx, 8, 5, '#181821', 16, 6);
        px(ctx, 8, 10, '#181821', 3, 10);
        px(ctx, 21, 10, '#181821', 3, 10);
        px(ctx, 14, 10, '#181821', 3, 3);
        break;
      }

      case 'light': {
        // 夜神月：栗棕刘海 + 猩红反光腹黑眼 + 深灰校服西装红领带 + 黑皮笔记
        fillBg(ctx, '#30292c', '#1f1a1c', '#d93840');
        baseShoulders(ctx, '#5c5552', '#3d3836', '#f7dbc2', '#dab89c');
        px(ctx, 13, 23, '#faf5e8', 6, 9);
        px(ctx, 15, 23, '#c42933', 2, 8); // 红色领带
        px(ctx, 23, 24, '#141418', 5, 8); // 手边黑笔记
        baseHead(ctx, '#f7dbc2', '#dab89c');
        drawEyes(ctx, '#b82a2a', '#b82a2a');
        px(ctx, 14, 18, '#965c52', 4, 1);
        // 柔顺栗棕色斜分短发
        px(ctx, 8, 5, '#7a4b2e', 16, 6);
        px(ctx, 10, 5, '#99603d', 9, 2);
        px(ctx, 8, 10, '#7a4b2e', 3, 6);
        px(ctx, 21, 10, '#7a4b2e', 3, 6);
        px(ctx, 12, 10, '#7a4b2e', 8, 2);
        break;
      }

      case 'l_lawliet': {
        // L：凌乱蓬松黑发 + 极度苍白肤色 + 标志性浓黑眼圈 + 纯白宽松长袖
        fillBg(ctx, '#d4d8e0', '#bec4d1', '#ffffff');
        baseShoulders(ctx, '#f5f5f7', '#d8dbe3', '#fcf2ec', '#e3d5cc');
        px(ctx, 12, 22, '#e3e6ed', 8, 2);
        baseHead(ctx, '#fcf2ec', '#e3d5cc');
        // 标志性超浓黑眼圈大圆眼！
        px(ctx, 10, 13, '#6e6a78', 5, 4);
        px(ctx, 17, 13, '#6e6a78', 5, 4);
        px(ctx, 11, 14, '#ffffff', 3, 2);
        px(ctx, 18, 14, '#ffffff', 3, 2);
        px(ctx, 12, 14, '#18181f', 2, 2);
        px(ctx, 18, 14, '#18181f', 2, 2);
        px(ctx, 15, 18, '#b58d86', 2, 1);
        // 凌乱翘起的鸡窝黑发
        px(ctx, 7, 5, '#18181f', 18, 6);
        px(ctx, 9, 3, '#18181f', 4, 3); px(ctx, 18, 3, '#18181f', 4, 3);
        px(ctx, 7, 10, '#18181f', 3, 6); px(ctx, 22, 10, '#18181f', 3, 6);
        px(ctx, 12, 10, '#18181f', 8, 2);
        break;
      }

      case 'vegeta': {
        // 贝吉塔：标志性高耸 M 型黑尖发 + 红色战斗力探测器 + 蓝白金赛亚人战斗服
        fillBg(ctx, '#cfcce0', '#b8b2cf', '#ffd966');
        baseShoulders(ctx, '#244d9c', '#183670', '#f2cca8', '#d4a981');
        // 白金护肩战斗甲
        px(ctx, 5, 22, '#e6b83b', 5, 4); px(ctx, 22, 22, '#e6b83b', 5, 4);
        px(ctx, 9, 23, '#f2f2f5', 14, 9);
        px(ctx, 11, 24, '#e6b83b', 10, 2);
        baseHead(ctx, '#f2cca8', '#d4a981');
        drawEyes(ctx, '#1c1b21');
        // 标志性左眼红色透明战斗力探测器！
        px(ctx, 17, 13, '#e83845', 6, 4);
        px(ctx, 18, 14, '#ff7a85', 3, 2);
        px(ctx, 22, 14, '#d9dfe8', 2, 3);
        px(ctx, 14, 18, '#9e5c4c', 4, 1);
        // 标志性超高 M 字美人尖冲天黑发！
        px(ctx, 9, 2, '#181821', 14, 8);
        px(ctx, 11, 0, '#181821', 10, 4);
        px(ctx, 14, 9, '#181821', 4, 3); // M 型尖额角
        px(ctx, 10, 9, '#f2cca8', 3, 2);
        px(ctx, 19, 9, '#f2cca8', 3, 2);
        break;
      }

      case 'ace': {
        // 艾斯：橘色牛仔帽+红珠带+笑脸哭脸徽 + 雀斑 + 赤红念珠 + 橙火火星
        fillBg(ctx, '#e6d3c1', '#d6bc9f', '#ff8c2b');
        px(ctx, 4, 14, '#ff6a1a', 2, 3); px(ctx, 26, 12, '#ffb833', 2, 3);
        baseShoulders(ctx, '#f2cca8', '#d4a981', '#f2cca8', '#d4a981');
        // 标志性红色大念珠项链！
        px(ctx, 11, 22, '#cf2929', 2, 2); px(ctx, 14, 23, '#cf2929', 2, 2);
        px(ctx, 17, 23, '#cf2929', 2, 2); px(ctx, 20, 22, '#cf2929', 2, 2);
        baseHead(ctx, '#f2cca8', '#d4a981');
        drawEyes(ctx, '#211c1a');
        // 脸颊小雀斑 + 灿烂微笑
        px(ctx, 11, 16, '#b57b5a', 1, 1); px(ctx, 13, 17, '#b57b5a', 1, 1);
        px(ctx, 20, 16, '#b57b5a', 1, 1); px(ctx, 18, 17, '#b57b5a', 1, 1);
        px(ctx, 13, 18, '#ffffff', 6, 2);
        // 黑色乱发 + 标志性橘色牛仔帽与双徽章！
        px(ctx, 8, 9, '#19181f', 16, 4);
        px(ctx, 4, 8, '#e37724', 24, 2);
        px(ctx, 9, 3, '#f0862e', 14, 6);
        px(ctx, 9, 7, '#c42b2b', 14, 2);
        px(ctx, 12, 6, '#3b73c4', 2, 2); px(ctx, 18, 6, '#3b73c4', 2, 2);
        break;
      }

      case 'kakashi': {
        // 卡卡西：斜冲天银白发 + 斜戴护额遮左眼 + 深蓝面罩 + 墨绿上忍马甲
        fillBg(ctx, '#d4dce3', '#bcc8d4', '#85ebff');
        baseShoulders(ctx, '#386344', '#24452d', '#f5d4b8', '#d6b092');
        px(ctx, 12, 22, '#242b3d', 8, 10);
        baseHead(ctx, '#f5d4b8', '#d6b092');
        // 标志性遮住下半脸的深蓝忍者面罩！
        px(ctx, 10, 16, '#242b3d', 12, 5);
        px(ctx, 11, 17, '#343e57', 10, 2);
        // 右眼慵懒死鱼眼 + 左眼被护额斜遮
        px(ctx, 11, 14, '#fffdf7', 3, 2); px(ctx, 12, 14, '#24262e', 2, 2);
        // 斜戴木叶金属护额
        px(ctx, 9, 9, '#24304a', 14, 3);
        px(ctx, 16, 10, '#24304a', 7, 5);
        px(ctx, 12, 10, '#cfd6e0', 8, 3);
        // 招牌向左侧高耸的银白刺发！
        px(ctx, 7, 4, '#e6e9f0', 17, 6);
        px(ctx, 6, 1, '#f5f7fc', 6, 5);
        px(ctx, 12, 2, '#f5f7fc', 6, 4);
        px(ctx, 18, 3, '#d4dae6', 5, 4);
        break;
      }

      case 'aizen': {
        // 蓝染：棕发背头+额前一缕标志性垂发 + 白羽织紫腰带
        fillBg(ctx, '#dcd8e6', '#c6c0d6', '#ffffff');
        baseShoulders(ctx, '#faf8f2', '#dedbd0', '#f7dcc4', '#dabaa0');
        px(ctx, 13, 22, '#1f1e26', 6, 10);
        px(ctx, 11, 28, '#7c4da3', 10, 3); // 紫色腰带
        baseHead(ctx, '#f7dcc4', '#dabaa0');
        drawEyes(ctx, '#5c3c28');
        px(ctx, 14, 18, '#a66b5c', 4, 1);
        // 光洁背头棕发 + 额中那缕灵魂垂发！
        px(ctx, 9, 5, '#4f3322', 14, 5);
        px(ctx, 11, 5, '#704b34', 9, 2);
        px(ctx, 15, 9, '#4f3322', 2, 5); // 招牌额前一缕发
        break;
      }

      case 'spike': {
        // 斯派克：蓬松墨绿乱发 + 蓝西装黄衬衫深色领带 + 烟雾一缕
        fillBg(ctx, '#cfd9e3', '#b6c5d4', '#f2eee6');
        baseShoulders(ctx, '#294c82', '#1b345c', '#f5d2b5', '#d9b08e');
        px(ctx, 12, 22, '#e8c448', 8, 9); // 黄色翻领衬衫
        px(ctx, 15, 24, '#242630', 2, 8); // 领带
        baseHead(ctx, '#f5d2b5', '#d9b08e');
        drawEyes(ctx, '#5c3d2e');
        px(ctx, 14, 18, '#9e6258', 4, 1);
        px(ctx, 18, 18, '#f5f2eb', 3, 1); // 香烟 + 袅袅青烟
        px(ctx, 21, 15, '#e6eef5', 1, 3);
        // 标志性大蓬松墨绿卷发！
        px(ctx, 7, 4, '#1a2e28', 18, 7);
        px(ctx, 6, 8, '#1a2e28', 3, 7);
        px(ctx, 23, 8, '#1a2e28', 3, 7);
        px(ctx, 10, 3, '#27423a', 12, 3);
        break;
      }

      case 'zero_two': {
        // 02：樱粉长发 + 红色双小角与白发箍 + 翡翠眼红眼线 + 猩红军装
        fillBg(ctx, '#e8d5de', '#d9becb', '#ffd1e3');
        px(ctx, 6, 10, '#f59ebe', 20, 18); // 樱粉长发背影
        baseShoulders(ctx, '#c92e36', '#961e24', '#fce2cf', '#e0bfaa');
        px(ctx, 12, 22, '#faf5ee', 8, 3);
        px(ctx, 15, 25, '#e6be45', 2, 6);
        baseHead(ctx, '#fce2cf', '#e0bfaa');
        // 翡翠瞳 + 标志性眼角红眼线
        drawEyes(ctx, '#2da88e');
        px(ctx, 10, 14, '#c92e36', 1, 1); px(ctx, 21, 14, '#c92e36', 1, 1);
        px(ctx, 14, 18, '#bd6a70', 4, 1);
        // 樱粉刘海 + 白发箍 + 标志性红双角！
        px(ctx, 8, 6, '#f59ebe', 16, 5);
        px(ctx, 9, 7, '#faf7f2', 14, 2); // 白发箍
        px(ctx, 11, 3, '#cf2934', 2, 4); // 左红角
        px(ctx, 19, 3, '#cf2934', 2, 4); // 右红角
        break;
      }

      case 'shinchan': {
        // 蜡笔小新：平头黑短发 + 超级粗黑浓眉 + 鼓鼓土豆脸颊 + 红 T 恤
        fillBg(ctx, '#e6dfc5', '#d6cca8', '#ffeb85');
        baseShoulders(ctx, '#d93232', '#a82222', '#f7d5b5', '#dbb38f');
        px(ctx, 13, 29, '#f0c438', 6, 3); // 黄色小短裤露出
        // 标志性土豆轮廓鼓脸颊！
        px(ctx, 10, 8, '#f7d5b5', 12, 13);
        px(ctx, 8, 14, '#f7d5b5', 16, 6); // 鼓鼓的腮帮子
        px(ctx, 10, 20, '#dbb38f', 12, 1);
        // 灵魂粗大漆黑毛毛虫浓眉！
        px(ctx, 10, 11, '#141418', 5, 2);
        px(ctx, 17, 11, '#141418', 5, 2);
        // 圆溜溜大黑眼 + 呆萌红嘴
        px(ctx, 11, 14, '#141418', 3, 2); px(ctx, 12, 14, '#ffffff', 1, 1);
        px(ctx, 18, 14, '#141418', 3, 2); px(ctx, 19, 14, '#ffffff', 1, 1);
        px(ctx, 15, 18, '#c94949', 2, 2);
        // 平头黑发
        px(ctx, 10, 6, '#1c1a1f', 12, 4);
        break;
      }

      case 'ryu': {
        // 隆：标志性红头带 + 飘带 + 白无袖武道服 + 黑腰带 + 蓝色波动气光
        fillBg(ctx, '#cfe0eb', '#b6cddb', '#5cc8ff');
        px(ctx, 4, 9, '#c92929', 4, 2); px(ctx, 3, 11, '#a81e1e', 3, 2); // 飘扬红头带尾
        baseShoulders(ctx, '#f2cca8', '#d4a981', '#f2cca8', '#d4a981');
        px(ctx, 9, 23, '#f5f2eb', 14, 9); // 白色无袖道服
        px(ctx, 14, 23, '#f2cca8', 4, 5);
        px(ctx, 9, 29, '#1b1b21', 14, 2); // 黑腰带
        baseHead(ctx, '#f2cca8', '#d4a981');
        drawEyes(ctx, '#241c1a');
        px(ctx, 14, 18, '#9e5e4f', 4, 1);
        // 凌乱黑发 + 标志性鲜红头带！
        px(ctx, 8, 5, '#261e1c', 16, 6);
        px(ctx, 9, 9, '#cf2929', 14, 2);
        break;
      }

      case 'sephiroth': {
        // 萨菲罗斯：飘逸银白长发 + 碧绿魔晄猫瞳 + 黑皮衣银肩甲 + 单侧黑翼
        fillBg(ctx, '#2b1e21', '#1c1315', '#ff6a2b');
        // 右侧标志性漆黑单翼羽翼！
        px(ctx, 23, 5, '#121217', 7, 22);
        px(ctx, 26, 2, '#1e1e26', 5, 10);
        px(ctx, 7, 9, '#e6e8f0', 18, 18); // 银白长发
        baseShoulders(ctx, '#1b1b21', '#0e0e12', '#f7dfd0', '#dbbfb0');
        px(ctx, 5, 22, '#aeb6c4', 5, 4); px(ctx, 22, 22, '#aeb6c4', 5, 4); // 银色肩甲
        px(ctx, 14, 23, '#f7dfd0', 4, 5);
        baseHead(ctx, '#f7dfd0', '#dbbfb0');
        drawEyes(ctx, '#38c98a'); // 发光碧绿魔晄瞳
        px(ctx, 14, 18, '#a66b60', 4, 1);
        px(ctx, 8, 5, '#f2f4fa', 16, 5);
        px(ctx, 8, 9, '#e6e8f0', 3, 14);
        px(ctx, 21, 9, '#e6e8f0', 3, 14);
        break;
      }

      case 'cloud': {
        // 克劳德：招牌超大冲天金刺发 + 碧蓝魔晄眼 + 深紫背心铜护肩 + 破坏剑柄
        fillBg(ctx, '#26303d', '#19212b', '#66d9ff');
        px(ctx, 22, 4, '#6b7280', 5, 18); // 背后破坏剑！
        px(ctx, 24, 9, '#38d97c', 2, 2); // 绿色魔晶石槽
        baseShoulders(ctx, '#2f2c42', '#1d1b2b', '#f7d9bf', '#dbb89a');
        px(ctx, 5, 22, '#9e7442', 5, 4); // 铜色左护肩
        px(ctx, 12, 22, '#242233', 8, 4);
        baseHead(ctx, '#f7d9bf', '#dbb89a');
        drawEyes(ctx, '#38b6ff'); // 发光魔晄蓝瞳
        px(ctx, 15, 18, '#a6685c', 2, 1);
        // 标志性陆行鸟冲天金刺发！
        px(ctx, 8, 5, '#f5d142', 16, 6);
        px(ctx, 5, 3, '#ffe366', 6, 4);
        px(ctx, 11, 1, '#ffe366', 6, 5);
        px(ctx, 18, 2, '#f5d142', 7, 5);
        px(ctx, 10, 10, '#e3b832', 4, 2);
        break;
      }

      case 'tifa': {
        // 蒂法：黑长直秀发 + 绯红双眸 + 白背心与黑色背带
        fillBg(ctx, '#ded4d6', '#c9bcbf', '#fff2f5');
        px(ctx, 7, 9, '#191821', 18, 19); // 黑长直
        baseShoulders(ctx, '#f7d9bf', '#dbb89a', '#f7d9bf', '#dbb89a');
        px(ctx, 9, 23, '#faf8f2', 14, 9); // 标志性白背心
        px(ctx, 10, 23, '#1f1e24', 2, 9); // 黑背带
        px(ctx, 20, 23, '#1f1e24', 2, 9);
        baseHead(ctx, '#f7d9bf', '#dbb89a');
        drawEyes(ctx, '#b8323c'); // 绯红眼眸
        px(ctx, 14, 18, '#b86868', 4, 1);
        px(ctx, 8, 5, '#191821', 16, 6);
        px(ctx, 11, 6, '#38364a', 8, 1);
        px(ctx, 8, 10, '#191821', 3, 14);
        px(ctx, 21, 10, '#191821', 3, 14);
        break;
      }

      case 'kirby': {
        // 星之卡比：软萌粉红大圆球 + 闪亮黑蓝椭圆大眼 + 粉红腮红 + 经典红小鞋！
        fillBg(ctx, '#d4e8f7', '#b8d7f0', '#fff073');
        // 鲜红小脚丫
        px(ctx, 8, 25, '#cf2939', 6, 4);
        px(ctx, 18, 25, '#cf2939', 6, 4);
        // 圆滚滚粉红身躯与小短手
        px(ctx, 6, 15, '#ff9ec2', 20, 6); // 小手
        px(ctx, 9, 8, '#ff9ec2', 14, 18);
        px(ctx, 8, 10, '#ff9ec2', 16, 14);
        px(ctx, 11, 7, '#ffb5d1', 10, 3); // 顶部高光
        // 标志性亮晶晶长椭圆黑蓝大眼！
        px(ctx, 12, 12, '#14141c', 2, 5); px(ctx, 12, 12, '#ffffff', 1, 2); px(ctx, 12, 16, '#3b73d9', 2, 1);
        px(ctx, 18, 12, '#14141c', 2, 5); px(ctx, 18, 12, '#ffffff', 1, 2); px(ctx, 18, 16, '#3b73d9', 2, 1);
        // 可爱粉红腮红与开心小嘴
        px(ctx, 9, 17, '#ff5c8a', 3, 2);
        px(ctx, 20, 17, '#ff5c8a', 3, 2);
        px(ctx, 15, 18, '#a62646', 2, 2);
        break;
      }

      case 'sonic': {
        // 索尼克：钴蓝大背刺 + 连通纯白眼眶翡翠瞳 + 肉色圆鼻嘴 + 闪耀金环
        fillBg(ctx, '#cfe6f5', '#82c468', '#ffd93b');
        px(ctx, 24, 5, '#ffd93b', 4, 4); px(ctx, 25, 6, '#cfe6f5', 2, 2); // 金环！
        // 蓝色身躯 + 肉色肚皮 + 白手套红边
        px(ctx, 9, 23, '#1f5ec9', 14, 9);
        px(ctx, 12, 24, '#f2cfa8', 8, 7);
        // 标志性向后甩出的钴蓝尖刺与尖耳！
        px(ctx, 5, 8, '#1f5ec9', 21, 12);
        px(ctx, 3, 11, '#164699', 5, 5);
        px(ctx, 8, 4, '#1f5ec9', 4, 6); px(ctx, 9, 6, '#f2cfa8', 2, 3); // 左耳
        px(ctx, 19, 4, '#1f5ec9', 4, 6); px(ctx, 20, 6, '#f2cfa8', 2, 3); // 右耳
        px(ctx, 9, 7, '#2970e6', 14, 14);
        // 标志性相连纯白大眼 + 翡翠绿眸
        px(ctx, 10, 11, '#ffffff', 12, 5);
        px(ctx, 13, 12, '#1f9e52', 2, 3); px(ctx, 13, 13, '#141418', 1, 2);
        px(ctx, 17, 12, '#1f9e52', 2, 3); px(ctx, 18, 13, '#141418', 1, 2);
        // 肉色圆嘴部 + 黑色小尖鼻
        px(ctx, 10, 16, '#f2cfa8', 12, 5);
        px(ctx, 15, 16, '#141418', 2, 2);
        px(ctx, 13, 19, '#8f5946', 6, 1);
        break;
      }

      case 'rick': {
        // Rick Sanchez：浅蓝海星刺发 + 浅蓝连心一字眉 + 嘴角绿口水 + 白大褂 + 绿传送门背景
        fillBg(ctx, '#24302a', '#19211d', '#6be647');
        px(ctx, 2, 4, '#3bbf3b', 6, 8); px(ctx, 3, 5, '#8aff5c', 4, 6); // 绿色传送门漩涡！
        baseShoulders(ctx, '#faf8f2', '#dedbd0', '#ebd5c3', '#cfb49f');
        px(ctx, 12, 23, '#7ad1de', 8, 9); // 淡蓝内衬T恤
        baseHead(ctx, '#ebd5c3', '#cfb49f');
        // 标志性浅蓝连心一字长眉 + 大白眼小黑点！
        px(ctx, 10, 11, '#85cbe6', 12, 2);
        px(ctx, 11, 13, '#ffffff', 4, 3); px(ctx, 12, 14, '#141418', 1, 1);
        px(ctx, 17, 13, '#ffffff', 4, 3); px(ctx, 19, 14, '#141418', 1, 1);
        // 嘴角经典绿色口水！
        px(ctx, 13, 18, '#7a5c52', 6, 1);
        px(ctx, 18, 19, '#7ae647', 2, 2);
        // 标志性尖刺浅蓝科学怪人发
        px(ctx, 7, 5, '#85cbe6', 18, 6);
        px(ctx, 10, 2, '#a3ddf2', 4, 4); px(ctx, 17, 2, '#a3ddf2', 4, 4);
        px(ctx, 5, 7, '#85cbe6', 4, 4); px(ctx, 23, 7, '#85cbe6', 4, 4);
        break;
      }

      case 'jacksparrow': {
        // 杰克船长：海盗三角帽 + 鲜红头巾 + 串珠黑脏辫 + 烟熏眼 + 双股胡辫
        fillBg(ctx, '#cfdce3', '#b5c8d4', '#f2e0a8');
        baseShoulders(ctx, '#4f3a2c', '#33241a', '#e3b896', '#c29370');
        px(ctx, 12, 23, '#f2eadc', 8, 9);
        px(ctx, 14, 24, '#8f2929', 4, 6);
        baseHead(ctx, '#e3b896', '#c29370');
        // 烟熏黑眼线
        px(ctx, 10, 14, '#241e1c', 4, 2); px(ctx, 11, 14, '#fffdf7', 2, 1);
        px(ctx, 18, 14, '#241e1c', 4, 2); px(ctx, 19, 14, '#fffdf7', 2, 1);
        // 标志性小胡子 + 串珠双股胡辫！
        px(ctx, 13, 18, '#2b201a', 6, 1);
        px(ctx, 14, 20, '#2b201a', 1, 3); px(ctx, 17, 20, '#2b201a', 1, 3);
        px(ctx, 14, 22, '#e3b23c', 1, 1); px(ctx, 17, 22, '#e3b23c', 1, 1);
        // 串珠黑脏辫 + 鲜红头巾 + 大棕三角海盗帽！
        px(ctx, 8, 11, '#291e1a', 3, 11); px(ctx, 21, 11, '#291e1a', 3, 11);
        px(ctx, 8, 16, '#e3b23c', 2, 1); px(ctx, 22, 17, '#c93232', 2, 1);
        px(ctx, 9, 9, '#b82828', 14, 3); // 红头巾
        px(ctx, 4, 7, '#473123', 24, 3); // 海盗大三角帽
        px(ctx, 8, 3, '#5c4130', 16, 5);
        break;
      }

      case 'johnwick': {
        // John Wick：全黑修身防弹西装 + 黑领带 + 中长垂黑发 + 整洁落腮胡 + 雨夜微光
        fillBg(ctx, '#292c38', '#1b1d26', '#7aa2d4');
        baseShoulders(ctx, '#14141a', '#0a0a0e', '#f0cdb2', '#cfab8f');
        px(ctx, 13, 23, '#24242e', 6, 9); // 全黑衬衫黑领带
        px(ctx, 15, 24, '#0c0c10', 2, 8);
        baseHead(ctx, '#f0cdb2', '#cfab8f');
        drawEyes(ctx, '#241e1c');
        // 整洁落腮胡须
        px(ctx, 11, 18, '#2b2422', 10, 3);
        px(ctx, 14, 18, '#a66d60', 4, 1);
        // 标志性中长微湿垂黑发
        px(ctx, 8, 5, '#18171c', 16, 6);
        px(ctx, 7, 9, '#18171c', 3, 13);
        px(ctx, 22, 9, '#18171c', 3, 13);
        px(ctx, 11, 10, '#18171c', 4, 2);
        break;
      }

      case 'optimus': {
        // 擎天柱：标志性蓝头盔+银天线+蓝光眼+银色面罩+红卡车胸甲蓝窗！
        fillBg(ctx, '#cfd9e8', '#b5c4db', '#7ad9ff');
        // 红卡车胸甲 + 双蓝挡风玻璃窗
        px(ctx, 5, 23, '#c42727', 22, 9);
        px(ctx, 7, 25, '#5ca8e6', 7, 4);
        px(ctx, 18, 25, '#5ca8e6', 7, 4);
        px(ctx, 15, 24, '#aeb6c4', 2, 8);
        // 标志性蓝头盔 + 两侧竖立天线 + 银额冠！
        px(ctx, 8, 5, '#224da6', 2, 13); // 左天线
        px(ctx, 22, 5, '#224da6', 2, 13); // 右天线
        px(ctx, 10, 7, '#224da6', 12, 14);
        px(ctx, 14, 5, '#2e62cc', 4, 7); // 中央头冠
        px(ctx, 15, 6, '#cfd6e0', 2, 4);
        // 发光冰蓝光学眼 + 经典银灰战斗面罩！
        px(ctx, 11, 13, '#171b24', 10, 3);
        px(ctx, 11, 13, '#5ce6ff', 4, 2);
        px(ctx, 17, 13, '#5ce6ff', 4, 2);
        px(ctx, 11, 16, '#cfd6e0', 10, 5);
        px(ctx, 13, 18, '#96a0b0', 6, 1);
        break;
      }

      case 'godzilla': {
        // 哥斯拉：炭黑泰坦怪兽侧正首 + 耀眼核蓝发光背鳍 + 金色怒目 + 原子吐息蓝光！
        fillBg(ctx, '#1e2836', '#141b26', '#5ce6ff');
        // 背后发光核蓝珊瑚背鳍！
        px(ctx, 5, 5, '#38b6ff', 5, 6); px(ctx, 6, 6, '#d9f7ff', 3, 4);
        px(ctx, 4, 13, '#38b6ff', 6, 6); px(ctx, 5, 14, '#d9f7ff', 4, 4);
        px(ctx, 5, 21, '#38b6ff', 6, 6); px(ctx, 6, 22, '#d9f7ff', 4, 4);
        // 炭黑巨兽厚实脖颈与身躯
        px(ctx, 8, 21, '#2b3038', 17, 11);
        px(ctx, 12, 23, '#404752', 11, 9);
        // 威严怪兽头部与利齿
        px(ctx, 10, 8, '#2b3038', 14, 13);
        px(ctx, 13, 7, '#3c434f', 10, 3);
        px(ctx, 21, 11, '#2b3038', 6, 8); // 吻部
        px(ctx, 17, 11, '#f5c438', 3, 2); px(ctx, 18, 11, '#141418', 1, 2); // 金目
        // 口中溢出耀眼原子吐息蓝光与白牙！
        px(ctx, 19, 17, '#5ce6ff', 8, 3);
        px(ctx, 21, 18, '#ffffff', 6, 1);
        px(ctx, 20, 16, '#f2f0e6', 1, 1); px(ctx, 23, 16, '#f2f0e6', 1, 1);
        break;
      }

      case 'yoda': {
        // 尤达大师：标志性超长碧绿尖耳 + 几缕白发 + 棕米绝地长袍 + 翠绿光剑光辉！
        fillBg(ctx, '#c8d6cc', '#aebfb3', '#70ff8e');
        px(ctx, 26, 4, '#47e66b', 2, 22); px(ctx, 26, 4, '#d9ffe2', 1, 20); // 翡翠光剑！
        // 米棕宽大绝地长袍
        px(ctx, 6, 22, '#9e886c', 18, 10);
        px(ctx, 10, 22, '#c2ad91', 10, 10);
        px(ctx, 13, 24, '#6e583f', 4, 8);
        // 标志性超长外展碧绿尖耳！
        px(ctx, 2, 12, '#6ea35c', 9, 4); px(ctx, 1, 13, '#538243', 3, 2);
        px(ctx, 21, 12, '#6ea35c', 9, 4); px(ctx, 28, 13, '#538243', 3, 2);
        // 碧绿慈祥智者面庞 + 白发撮
        px(ctx, 10, 9, '#7ab366', 12, 12);
        px(ctx, 11, 8, '#7ab366', 10, 13);
        px(ctx, 9, 8, '#edeae1', 3, 2); px(ctx, 20, 8, '#edeae1', 3, 2);
        px(ctx, 12, 10, '#538243', 8, 1); // 额头智慧纹
        drawEyes(ctx, '#3d3324');
        px(ctx, 14, 18, '#4a6e3c', 4, 1);
        break;
      }

      case 'jackiechan': {
        // 成龙（龙叔）：清爽黑短发 + 亲切笑容 + 经典白功夫衫 + 背后折叠木梯与青花瓷瓶！
        fillBg(ctx, '#e3dac8', '#cfc2ab', '#ffffff');
        // 左侧标志性家具城木质折叠梯！
        px(ctx, 2, 4, '#9e6b3b', 2, 20); px(ctx, 6, 4, '#9e6b3b', 2, 20);
        px(ctx, 3, 7, '#c48b52', 4, 2); px(ctx, 3, 13, '#c48b52', 4, 2); px(ctx, 3, 19, '#c48b52', 4, 2);
        // 右侧珍贵青花瓷花瓶！
        px(ctx, 25, 13, '#f7f7fa', 5, 8); px(ctx, 26, 11, '#f7f7fa', 3, 2);
        px(ctx, 26, 15, '#2b5ca8', 3, 2); px(ctx, 26, 19, '#2b5ca8', 3, 1);
        baseShoulders(ctx, '#faf6ee', '#ded8c8', '#edb993', '#cf9872'); // 经典白色功夫盘扣衫
        px(ctx, 15, 23, '#3d332c', 2, 7); px(ctx, 14, 25, '#3d332c', 4, 1); px(ctx, 14, 28, '#3d332c', 4, 1);
        baseHead(ctx, '#edb993', '#cf9872');
        drawEyes(ctx, '#241b17');
        px(ctx, 13, 18, '#ffffff', 6, 2); // 爽朗标志性大笑
        // 经典分头顺滑黑短发
        px(ctx, 8, 5, '#1c191a', 16, 6);
        px(ctx, 9, 4, '#2e292b', 13, 2);
        px(ctx, 8, 10, '#1c191a', 2, 4); px(ctx, 22, 10, '#1c191a', 2, 4);
        break;
      }

      case 'lumingfei': {
        // 路明非：雨夜青灰背景 + 炽烈发光黄金瞳 + 卡塞尔墨黑金边风衣红领带 + 龙焰火星！
        fillBg(ctx, '#262b38', '#181c26', '#ffd24d');
        px(ctx, 4, 6, '#ffb833', 2, 2); px(ctx, 26, 10, '#ffe373', 2, 2);
        px(ctx, 5, 17, '#ff8533', 1, 2); px(ctx, 25, 18, '#ffd24d', 1, 2);
        baseShoulders(ctx, '#1b1d26', '#0e1017', '#f5d6bc', '#d6b296');
        px(ctx, 10, 22, '#d9a938', 12, 1); // 卡塞尔学院风衣金滚边
        px(ctx, 13, 23, '#faf5eb', 6, 9);
        px(ctx, 15, 23, '#b82935', 2, 8); // 绯红领带
        baseHead(ctx, '#f5d6bc', '#d6b296');
        // 标志性炽烈发光熔金「黄金瞳」！
        px(ctx, 11, 14, '#241b14', 3, 2); px(ctx, 18, 14, '#241b14', 3, 2);
        px(ctx, 11, 14, '#ffcf33', 3, 2); px(ctx, 18, 14, '#ffcf33', 3, 2);
        px(ctx, 12, 14, '#fff7cc', 1, 1); px(ctx, 19, 14, '#fff7cc', 1, 1);
        px(ctx, 15, 18, '#9e685c', 2, 1);
        // 略微凌乱的少年黑发碎刘海
        px(ctx, 8, 5, '#191821', 16, 6);
        px(ctx, 8, 10, '#191821', 3, 5); px(ctx, 21, 10, '#191821', 3, 5);
        px(ctx, 11, 10, '#191821', 3, 2); px(ctx, 17, 10, '#191821', 4, 2);
        break;
      }

      case 'xingye': {
        // 周星驰（阿星）：破旧白功夫衫 + 凌乱短发 + 掌心金光佛掌与五彩棒棒糖！
        fillBg(ctx, '#ded7c8', '#c9bfa9', '#ffd95c');
        px(ctx, 4, 12, '#ff5c7a', 4, 4); px(ctx, 5, 13, '#fff073', 2, 2); px(ctx, 5, 16, '#faf5ee', 2, 5); // 五彩棒棒糖！
        baseShoulders(ctx, '#f5f2e8', '#d6d0c0', '#f0c7a8', '#cf9f7e');
        px(ctx, 13, 23, '#f0c7a8', 6, 4); // 敞开白领口
        px(ctx, 8, 28, '#242226', 16, 4); // 黑功夫裤腰
        baseHead(ctx, '#f0c7a8', '#cf9f7e');
        drawEyes(ctx, '#211c1a');
        px(ctx, 14, 18, '#9e6254', 4, 1);
        px(ctx, 8, 5, '#1f1d21', 16, 6);
        px(ctx, 9, 3, '#1f1d21', 4, 3); px(ctx, 18, 4, '#1f1d21', 4, 2);
        break;
      }

      case 'hornet': {
        // 大黄蜂（Hornet）：尖锐弯角纯白面具 + 鲜红宽大披风 + 银白骨针！
        fillBg(ctx, '#2b2229', '#1c151a', '#f2eee6');
        px(ctx, 25, 3, '#cfd6e0', 2, 22); px(ctx, 24, 3, '#ffffff', 4, 2); // 标志性银白长骨针！
        // 绯红飘逸斗篷
        px(ctx, 6, 21, '#b82534', 20, 11);
        px(ctx, 8, 22, '#d93647', 16, 10);
        px(ctx, 12, 22, '#141418', 8, 4);
        // 经典高耸内弯纯白月牙双角面具！
        px(ctx, 9, 2, '#f7f7fa', 3, 9); px(ctx, 11, 1, '#f7f7fa', 2, 3);
        px(ctx, 20, 2, '#f7f7fa', 3, 9); px(ctx, 19, 1, '#f7f7fa', 2, 3);
        px(ctx, 10, 10, '#f7f7fa', 12, 11);
        px(ctx, 12, 20, '#d8dce6', 8, 2);
        // 细长漆黑锐利双眸
        px(ctx, 11, 14, '#0c0d12', 3, 4);
        px(ctx, 18, 14, '#0c0d12', 3, 4);
        break;
      }

      case 'reigen': {
        // 灵幻新隆：金棕偏分头 + 灰西装粉领带 + 漫天除灵食盐粒子！
        fillBg(ctx, '#dedad2', '#cac4b8', '#ffffff');
        px(ctx, 3, 12, '#ffffff', 2, 2); px(ctx, 6, 15, '#ffffff', 1, 1);
        px(ctx, 26, 11, '#ffffff', 2, 2); px(ctx, 24, 15, '#ffffff', 1, 1);
        baseShoulders(ctx, '#6e7380', '#4f535e', '#f7d9bf', '#dbb89a');
        px(ctx, 13, 23, '#faf8f2', 6, 9);
        px(ctx, 15, 23, '#e07a9a', 2, 8); // 经典粉色领带！
        baseHead(ctx, '#f7d9bf', '#dbb89a');
        drawEyes(ctx, '#473c33');
        px(ctx, 13, 18, '#ffffff', 6, 2); // 自信忽悠笑容
        // 标志性金棕色偏分头
        px(ctx, 8, 5, '#c49654', 16, 6);
        px(ctx, 10, 5, '#deb16d', 9, 2);
        px(ctx, 8, 10, '#c49654', 3, 4); px(ctx, 21, 10, '#c49654', 3, 4);
        break;
      }

      case 'power_csm': {
        // 帕瓦：金粉长发 + 一对鲜红恶魔尖角 + 黄红十字眼 + 白衬衫黑领带
        fillBg(ctx, '#e6d4d4', '#d4bebe', '#ff6670');
        px(ctx, 6, 10, '#f2c1a2', 20, 18); // 浅金粉长发
        baseShoulders(ctx, '#faf6ee', '#ded8c8', '#fce2cf', '#e0bfaa');
        px(ctx, 15, 23, '#1f1e24', 2, 9); // 公安黑领带
        baseHead(ctx, '#fce2cf', '#e0bfaa');
        // 标志性黄红十字魔人瞳 + 得意尖牙笑
        drawEyes(ctx, '#e3a829', '#e3a829');
        px(ctx, 12, 14, '#cf2e2e', 1, 2); px(ctx, 19, 14, '#cf2e2e', 1, 2);
        px(ctx, 13, 18, '#ffffff', 6, 2);
        px(ctx, 8, 6, '#f2c1a2', 16, 5);
        // 鲜红一对小恶魔尖角！
        px(ctx, 10, 2, '#d42c34', 3, 5);
        px(ctx, 19, 2, '#d42c34', 3, 5);
        break;
      }

      case 'laoba': {
        // 老八：戴着有三只眼的黑色面具 + 纯黑紧身衣的怪男！
        fillBg(ctx, '#c8c4a8', '#b0ab89', '#d9d466');
        // 黑色紧身衣双肩与高领
        px(ctx, 5, 23, '#17171d', 22, 9);
        px(ctx, 7, 24, '#282833', 18, 8);
        px(ctx, 13, 20, '#17171d', 6, 4);
        // 紧贴头部的全黑面具头套！
        px(ctx, 10, 7, '#16161c', 12, 14);
        px(ctx, 11, 6, '#16161c', 10, 15);
        px(ctx, 11, 8, '#282833', 10, 2);
        // 标志性「三只眼」（额头正中第三只眼 + 左右两眼）！
        px(ctx, 14, 9, '#fffdf5', 4, 2); px(ctx, 15, 9, '#c92e2e', 2, 2); // 额头第三只眼！
        px(ctx, 11, 13, '#fffdf5', 4, 3); px(ctx, 12, 14, '#141418', 2, 2); // 左眼
        px(ctx, 17, 13, '#fffdf5', 4, 3); px(ctx, 18, 14, '#141418', 2, 2); // 右眼
        // 面具口部缝隙与怪异微笑
        px(ctx, 13, 18, '#d9b092', 6, 2);
        px(ctx, 14, 18, '#ffffff', 4, 1);
        break;
      }

      case 'kobe': {
        // 科比·牢大：光头黑人男性 + 标志性亮黄紫边 24 号篮球背心 + 背景直升机旋翼剪影！
        fillBg(ctx, '#c7d9e8', '#adc5db', '#ffe873');
        // 头顶背景处隐约的直升机旋翼十字剪影
        px(ctx, 3, 3, '#4f5d70', 26, 1); px(ctx, 15, 2, '#3a4554', 2, 3);
        // 露肩强壮深棕臂膀 + 标志性亮黄紫边湖人篮球背心！
        baseShoulders(ctx, '#5e3824', '#402517', '#5e3824', '#402517');
        px(ctx, 9, 23, '#f5c72e', 14, 9); // 明黄背心主体
        px(ctx, 9, 23, '#6b3699', 2, 9); // 左侧紫边
        px(ctx, 21, 23, '#6b3699', 2, 9); // 右侧紫边
        px(ctx, 12, 22, '#6b3699', 8, 2); // 紫色V领边
        px(ctx, 13, 22, '#5e3824', 6, 2);
        // 胸口紫色「24」像素印记
        px(ctx, 12, 26, '#6b3699', 3, 4); px(ctx, 13, 27, '#f5c72e', 1, 2);
        px(ctx, 17, 26, '#6b3699', 3, 4); px(ctx, 18, 28, '#f5c72e', 1, 2);
        // 圆润反光黑人光头！
        px(ctx, 10, 7, '#5e3824', 12, 14);
        px(ctx, 11, 6, '#5e3824', 10, 15);
        px(ctx, 11, 20, '#402517', 10, 1);
        px(ctx, 9, 14, '#5e3824', 1, 3); px(ctx, 22, 14, '#5e3824', 1, 3);
        px(ctx, 12, 7, '#8f5f45', 3, 2); // 光头高光
        // 锐利黑曼巴目光 + 标志性小胡茬自信嘴角
        drawEyes(ctx, '#1b1412');
        px(ctx, 13, 18, '#331d13', 6, 2);
        px(ctx, 14, 18, '#ffffff', 4, 1);
        break;
      }

      case 'guodegang': {
        // 郭の纲：圆润福相胖子 + 标志性桃心短寸头 + 墨青传统大褂长衫 + 手边折扇！
        fillBg(ctx, '#e3d8c5', '#cfc0a7', '#f5ebd6');
        // 右侧传统相声纸折扇
        px(ctx, 24, 15, '#faf5e6', 6, 6); px(ctx, 25, 16, '#8f6b47', 1, 4); px(ctx, 28, 16, '#8f6b47', 1, 4);
        // 宽厚圆润的深青传统对襟大褂长衫！
        px(ctx, 3, 23, '#2b545e', 26, 9);
        px(ctx, 3, 25, '#1d3c45', 2, 7); px(ctx, 27, 25, '#1d3c45', 2, 7);
        px(ctx, 12, 22, '#faf5e8', 8, 2); // 白内领
        px(ctx, 15, 24, '#e3b852', 2, 7); // 盘扣襟线
        px(ctx, 14, 26, '#e3b852', 4, 1); px(ctx, 14, 29, '#e3b852', 4, 1);
        px(ctx, 13, 20, '#f2cca8', 6, 3);
        // 圆润福相大胖脸！
        px(ctx, 8, 9, '#f2cca8', 16, 12);
        px(ctx, 9, 8, '#f2cca8', 14, 14);
        px(ctx, 10, 21, '#d6a985', 12, 1);
        px(ctx, 7, 14, '#f2cca8', 1, 3); px(ctx, 24, 14, '#f2cca8', 1, 3);
        // 笑眯眯机灵小眼 + 福相圆腮笑
        px(ctx, 11, 14, '#241e1c', 3, 2); px(ctx, 11, 14, '#ffffff', 1, 1);
        px(ctx, 18, 14, '#241e1c', 3, 2); px(ctx, 18, 14, '#ffffff', 1, 1);
        px(ctx, 13, 18, '#a66254', 6, 1); px(ctx, 14, 19, '#ffffff', 4, 1);
        // 标志性短寸头 + 额前桃心尖！
        px(ctx, 10, 6, '#262426', 12, 3);
        px(ctx, 12, 5, '#3b383b', 8, 2);
        px(ctx, 14, 8, '#262426', 4, 2); // 桃心寸头尖
        break;
      }

      case 'yuqian': {
        // 谦大爷：蓬松烫卷发 + 传统深褐/墨蓝大褂长衫 + 嘴边/手边香烟与袅袅青白烟雾！
        fillBg(ctx, '#dcd7ce', '#c7c0b4', '#f2f5f7');
        // 缭绕上升的尼古丁白烟雾！
        px(ctx, 23, 15, '#e8eef2', 3, 2); px(ctx, 25, 11, '#f5f8fa', 4, 3);
        px(ctx, 24, 7, '#e8eef2', 5, 3); px(ctx, 27, 4, '#ffffff', 3, 2);
        // 传统雅致深棕/藏蓝长衫大褂
        baseShoulders(ctx, '#47362b', '#2e221a', '#f2ceb0', '#d4ab8a');
        px(ctx, 12, 22, '#faf5e8', 8, 2);
        px(ctx, 15, 24, '#c79b52', 2, 7); px(ctx, 14, 27, '#c79b52', 4, 1);
        baseHead(ctx, '#f2ceb0', '#d4ab8a');
        // 笑眯眯慈祥眉眼 + 叼着的小烟卷
        px(ctx, 11, 14, '#241e1c', 3, 2); px(ctx, 11, 14, '#ffffff', 1, 1);
        px(ctx, 18, 14, '#241e1c', 3, 2); px(ctx, 18, 14, '#ffffff', 1, 1);
        px(ctx, 13, 18, '#a6685c', 5, 1);
        px(ctx, 18, 18, '#faf8f2', 4, 1); px(ctx, 22, 18, '#ff7733', 1, 1); // 燃烧的烟头！
        // 标志性蓬松波浪烫卷发！
        px(ctx, 7, 5, '#2b2626', 18, 6);
        px(ctx, 8, 3, '#3d3636', 4, 3); px(ctx, 14, 3, '#3d3636', 4, 3); px(ctx, 20, 3, '#3d3636', 4, 3);
        px(ctx, 6, 8, '#2b2626', 3, 6); px(ctx, 23, 8, '#2b2626', 3, 6);
        px(ctx, 10, 6, '#524949', 2, 2); px(ctx, 17, 5, '#524949', 2, 2);
        break;
      }

      case 'nigumiaomiao': {
        // 尼古喵喵（ヤニねこ）：灰米猫耳猫娘 + 慵懒死鱼眼黑眼圈 + 嘴角香烟滚滚白烟 + 松垮灰卫衣！
        fillBg(ctx, '#d4d4d9', '#bebec7', '#f7f8fa');
        // 滚滚烟雾团
        px(ctx, 23, 14, '#eef1f5', 4, 3); px(ctx, 25, 9, '#ffffff', 4, 4);
        px(ctx, 22, 6, '#e3e7ed', 4, 2);
        // 松垮邋遢的深灰连帽卫衣
        baseShoulders(ctx, '#5c5e69', '#40424a', '#fae2d2', '#dec0ad');
        px(ctx, 11, 22, '#40424a', 10, 3);
        px(ctx, 13, 25, '#dedbd2', 1, 5); px(ctx, 18, 25, '#dedbd2', 1, 5); // 卫衣抽绳
        baseHead(ctx, '#fae2d2', '#dec0ad');
        // 标志性半眯慵懒黑眼圈死鱼眼！
        px(ctx, 10, 14, '#8f8896', 5, 3); px(ctx, 17, 14, '#8f8896', 5, 3); // 淡淡黑眼圈
        px(ctx, 11, 14, '#ffffff', 3, 2); px(ctx, 12, 15, '#242126', 2, 1);
        px(ctx, 18, 14, '#ffffff', 3, 2); px(ctx, 18, 15, '#242126', 2, 1);
        px(ctx, 10, 13, '#524b52', 5, 1); px(ctx, 17, 13, '#524b52', 5, 1); // 半垂上眼皮
        // 慵懒猫嘴 + 灵魂香烟！
        px(ctx, 14, 18, '#a66d68', 4, 1);
        px(ctx, 18, 18, '#faf8f2', 4, 1); px(ctx, 22, 18, '#ff662b', 1, 1);
        // 凌乱灰褐猫娘短发 + 头顶一对标志性毛绒猫耳！
        px(ctx, 8, 6, '#8f8885', 16, 6);
        px(ctx, 7, 10, '#8f8885', 3, 9); px(ctx, 22, 10, '#8f8885', 3, 9);
        px(ctx, 11, 10, '#78716e', 10, 2);
        // 一对尖猫耳 + 淡粉耳廓
        px(ctx, 8, 2, '#78716e', 4, 5); px(ctx, 9, 4, '#e6a8b2', 2, 2);
        px(ctx, 20, 2, '#78716e', 4, 5); px(ctx, 21, 4, '#e6a8b2', 2, 2);
        break;
      }

      case 'donquixote': {
        // 堂吉诃德：理发师闪亮铜盆头盔 + 消瘦长脸尖胡须 + 生锈旧铁甲 + 倾斜长骑枪！
        fillBg(ctx, '#e3d5b8', '#cbb896', '#fff5d6');
        px(ctx, 25, 2, '#7a5430', 2, 26); px(ctx, 24, 1, '#b8bec7', 4, 3); // 右侧高耸木杆长骑枪！
        px(ctx, 22, 5, '#c43b3b', 3, 2); // 枪尖褪色小战旗
        baseShoulders(ctx, '#8c929e', '#5e6470', '#edd0b7', '#ccab8e'); // 古旧铁甲
        px(ctx, 9, 23, '#a83838', 4, 8); // 旧红破披风肩带
        px(ctx, 13, 24, '#b5bcc7', 6, 6);
        baseHead(ctx, '#edd0b7', '#ccab8e');
        drawEyes(ctx, '#3b322b');
        // 标志性银灰小翘胡与尖下巴山羊胡！
        px(ctx, 12, 17, '#c7c9cf', 8, 1);
        px(ctx, 14, 19, '#c7c9cf', 4, 3);
        px(ctx, 15, 21, '#dedfe3', 2, 2);
        // 灵魂理发师黄铜盆「黄金头盔」！
        px(ctx, 6, 9, '#d9a938', 20, 2); // 铜盆宽沿
        px(ctx, 9, 4, '#e6bc4e', 14, 6);
        px(ctx, 11, 5, '#fff099', 5, 2); // 铜盆反光高光
        break;
      }

      case 'wusong': {
        // 武松（行者）：宋代黑英雄巾 + 红束带 + 浓眉虎目 + 粗布武人衫 + 背后戒刀与大酒葫芦！
        fillBg(ctx, '#dfd4be', '#c7b89c', '#f5e2b8');
        px(ctx, 3, 12, '#c98838', 4, 6); px(ctx, 4, 9, '#a66b24', 2, 3); // 左侧景阳冈大酒葫芦！
        px(ctx, 25, 3, '#cfd6e0', 2, 19); px(ctx, 24, 18, '#b82929', 4, 2); // 右侧雪花镔铁戒刀！
        baseShoulders(ctx, '#383d47', '#21242b', '#e6b892', '#c4936c');
        px(ctx, 11, 22, '#faf5ea', 10, 4); // 交领衬衣
        px(ctx, 13, 25, '#c42929', 6, 4); // 鲜红武人束带
        baseHead(ctx, '#e6b892', '#c4936c');
        px(ctx, 10, 13, '#1a181c', 5, 1); px(ctx, 17, 13, '#1a181c', 5, 1); // 霸气浓眉
        drawEyes(ctx, '#211917');
        px(ctx, 13, 18, '#8f5246', 6, 1);
        // 招牌梁山英雄头巾 + 头顶戒箍/结！
        px(ctx, 8, 5, '#1b1a21', 16, 6);
        px(ctx, 8, 9, '#b82929', 16, 2); // 鲜红抹额带
        px(ctx, 12, 4, '#2d2b36', 8, 2);
        break;
      }

      case 'ximenqing': {
        // 西门庆：宋代华贵紫金锦袍 + 纱帽金簪 + 折扇 + 闪耀金元宝！
        fillBg(ctx, '#e3d6cf', '#cfbeba', '#ffd95c');
        px(ctx, 24, 16, '#ffd238', 5, 3); px(ctx, 25, 15, '#fff08a', 3, 2); // 金元宝！
        px(ctx, 3, 14, '#faf5e8', 5, 7); px(ctx, 4, 15, '#c43b3b', 3, 2); // 手摇折扇！
        baseShoulders(ctx, '#73386b', '#4d2247', '#f7dbc2', '#d6b69c'); // 华贵紫锦袍
        px(ctx, 11, 22, '#e3b23c', 10, 3); // 金线绣领
        px(ctx, 14, 25, '#faf5e8', 4, 7);
        baseHead(ctx, '#f7dbc2', '#d6b69c');
        drawEyes(ctx, '#261e1c');
        px(ctx, 14, 17, '#332824', 4, 1); // 细八字小胡
        px(ctx, 14, 19, '#b56862', 4, 1);
        // 宋代高顶黑纱巾 + 插一朵标志性金簪/海棠饰！
        px(ctx, 9, 4, '#1b1921', 14, 7);
        px(ctx, 11, 3, '#2d2938', 10, 2);
        px(ctx, 21, 7, '#e8bd46', 4, 1); px(ctx, 23, 6, '#e04f6b', 2, 2); // 簪花金钗
        break;
      }

      case 'robinhood': {
        // 罗宾汉：标志性林肯绿尖羽帽+红羽毛 + 绿林皮甲 + 背后羽箭箭筒！
        fillBg(ctx, '#cde0cf', '#b2cfb5', '#fff2b8');
        px(ctx, 24, 5, '#7a5230', 4, 15); // 背后箭筒
        px(ctx, 24, 3, '#faf7f0', 2, 3); px(ctx, 27, 4, '#faf7f0', 2, 3); // 雪白箭羽！
        baseShoulders(ctx, '#387a47', '#24542f', '#f5d4b8', '#d6b092');
        pxLine(ctx, 9, 23, 22, 31, '#6e4726'); // 斜背皮带
        px(ctx, 13, 22, '#faf5e8', 6, 4);
        baseHead(ctx, '#f5d4b8', '#d6b092');
        drawEyes(ctx, '#2b6e44');
        px(ctx, 14, 18, '#a6685c', 4, 1);
        // 金棕短发 + 招牌林肯绿狩猎帽 + 鲜红羽毛！
        px(ctx, 9, 9, '#9e6b3b', 14, 3);
        px(ctx, 7, 7, '#2f6e3d', 18, 3);
        px(ctx, 10, 4, '#3d8a4f', 13, 4);
        px(ctx, 20, 1, '#cf3232', 2, 6); px(ctx, 22, 1, '#eb4d4d', 2, 3); // 标志性大红羽！
        break;
      }

      case 'zorro': {
        // 侠盗佐罗：黑宽檐西班牙帽 + 纯黑眼罩 + 精致小胡子 + 黑披风 + 右侧金色 Z 剑光！
        fillBg(ctx, '#292938', '#1a1a26', '#ffd95c');
        // 右侧闪耀金色「Z」字剑痕！
        px(ctx, 24, 5, '#ffd95c', 5, 1); px(ctx, 27, 6, '#ffd95c', 1, 1);
        px(ctx, 26, 7, '#ffd95c', 1, 1); px(ctx, 25, 8, '#ffd95c', 1, 1);
        px(ctx, 24, 9, '#ffd95c', 5, 1);
        baseShoulders(ctx, '#14141c', '#0a0a0f', '#f0cca8', '#cfab88');
        px(ctx, 12, 22, '#faf5eb', 8, 4); // 白衬衫领
        px(ctx, 8, 23, '#1e1e29', 4, 9); px(ctx, 20, 23, '#1e1e29', 4, 9); // 黑披风
        baseHead(ctx, '#f0cca8', '#cfab88');
        // 招牌漆黑侠盗眼罩 + 锐利白眼！
        px(ctx, 9, 13, '#121218', 14, 3);
        px(ctx, 11, 14, '#ffffff', 3, 1); px(ctx, 18, 14, '#ffffff', 3, 1);
        // 优雅精致两撇西班牙细小胡子
        px(ctx, 13, 17, '#1c181a', 6, 1);
        px(ctx, 14, 19, '#a6685c', 4, 1);
        // 标志性平顶宽檐黑帽！
        px(ctx, 4, 8, '#14141c', 24, 2);
        px(ctx, 9, 4, '#1e1e29', 14, 5);
        px(ctx, 9, 7, '#38384a', 14, 1);
        break;
      }

      case 'pussinboots': {
        // 穿靴子的猫：毛茸茸橘猫脸 + 标志性超大闪亮水汪汪萌眼 + 宽檐大黄羽帽 + 黑披风皮带！
        fillBg(ctx, '#e6dac5', '#d1c1a3', '#fff7d6');
        px(ctx, 25, 10, '#cfd6e0', 2, 16); px(ctx, 23, 21, '#e3b23c', 6, 2); // 迷你细剑！
        // 黑披风 + 橘猫身体 + 标志性棕色腰带
        px(ctx, 7, 22, '#1f1e24', 18, 10);
        px(ctx, 10, 22, '#e89438', 12, 10);
        px(ctx, 10, 27, '#5c3c22', 12, 2); px(ctx, 15, 27, '#e8bd46', 2, 2);
        // 毛茸茸橘猫头与虎斑额纹 + 白下巴
        px(ctx, 9, 10, '#e89438', 14, 11);
        px(ctx, 11, 17, '#faf4e6', 10, 4);
        px(ctx, 9, 9, '#cf7925', 3, 2); px(ctx, 20, 9, '#cf7925', 3, 2); // 小猫耳露出
        // 灵魂超大无辜闪亮水汪汪漆黑大萌眼！！
        px(ctx, 10, 12, '#121218', 5, 5); px(ctx, 11, 13, '#ffffff', 2, 2); px(ctx, 13, 15, '#ffffff', 1, 1);
        px(ctx, 17, 12, '#121218', 5, 5); px(ctx, 18, 13, '#ffffff', 2, 2); px(ctx, 20, 15, '#ffffff', 1, 1);
        // 粉嫩小猫鼻与八字小嘴
        px(ctx, 15, 17, '#e07a88', 2, 1);
        px(ctx, 14, 19, '#8f5246', 4, 1);
        // 标志性黑色宽檐剑客帽 + 大亮黄鸵鸟羽！
        px(ctx, 4, 8, '#262329', 24, 2);
        px(ctx, 9, 4, '#36323b', 14, 5);
        px(ctx, 19, 1, '#f5cc3d', 5, 5); px(ctx, 22, 0, '#ffe873', 4, 3); // 飘逸金黄大羽毛！
        break;
      }

      case 'kizaru': {
        // 黄猿（波鲁萨利诺）：黄黑竖条纹西装 + 披风白大衣 + 茶色墨镜 + 小胡须 + 指尖闪耀金光！
        fillBg(ctx, '#e6e0c5', '#d6cca8', '#fff073');
        // 右侧举起指尖发出的璀璨闪闪果实金光球！
        px(ctx, 25, 10, '#ffd238', 5, 5); px(ctx, 26, 11, '#ffffff', 3, 3);
        px(ctx, 27, 7, '#fff08a', 1, 3); px(ctx, 27, 15, '#fff08a', 1, 3);
        px(ctx, 22, 12, '#fff08a', 3, 1); px(ctx, 30, 12, '#fff08a', 2, 1);
        // 海军白正义披风肩 + 招牌明黄竖条纹西装 + 绿领带！
        px(ctx, 4, 22, '#faf8f2', 24, 10);
        px(ctx, 9, 23, '#f0c438', 14, 9);
        px(ctx, 11, 23, '#b88a1e', 1, 9); px(ctx, 14, 23, '#b88a1e', 1, 9);
        px(ctx, 17, 23, '#b88a1e', 1, 9); px(ctx, 20, 23, '#b88a1e', 1, 9);
        px(ctx, 14, 23, '#2f5c44', 4, 6); // 墨绿内衬领带
        baseHead(ctx, '#f0cca8', '#cfab88');
        // 标志性茶琥珀色圆边太阳镜！
        px(ctx, 10, 13, '#5c401a', 5, 3); px(ctx, 11, 14, '#d99a2b', 3, 2);
        px(ctx, 17, 13, '#5c401a', 5, 3); px(ctx, 18, 14, '#d99a2b', 3, 2);
        px(ctx, 15, 14, '#5c401a', 2, 1);
        // 标志性悠哉撅嘴八字细胡 + 下巴小撮胡！
        px(ctx, 13, 17, '#2b2422', 6, 1);
        px(ctx, 14, 18, '#b57262', 4, 1);
        px(ctx, 15, 20, '#2b2422', 2, 1);
        // 短卷黑发
        px(ctx, 8, 5, '#1c1a1f', 16, 6);
        px(ctx, 8, 10, '#1c1a1f', 2, 4); px(ctx, 22, 10, '#1c1a1f', 2, 4);
        break;
      }

      case 'ghostrider': {
        // Ghost Rider（恶灵骑士）：熊熊烈焰骷髅头 + 空洞燃火眼窝 + 铆钉黑皮夹克 + 炽红地狱火锁链！
        fillBg(ctx, '#2b1815', '#1a0e0c', '#ff9e2c');
        // 熊熊燃烧的头顶橙红金三层烈焰！
        px(ctx, 8, 2, '#d9381e', 16, 8);
        px(ctx, 10, 0, '#ff7a21', 12, 8);
        px(ctx, 12, 1, '#ffd947', 8, 6);
        px(ctx, 14, 0, '#fff7bd', 4, 4);
        px(ctx, 6, 6, '#d9381e', 3, 6); px(ctx, 23, 6, '#d9381e', 3, 6);
        // 铆钉黑皮摩托夹克 + 斜跨发光地狱火铁链！
        px(ctx, 5, 23, '#17161a', 22, 9);
        px(ctx, 11, 23, '#2b2933', 10, 9);
        px(ctx, 7, 24, '#cfd6e0', 1, 1); px(ctx, 24, 24, '#cfd6e0', 1, 1);
        pxLine(ctx, 8, 23, 22, 31, '#ff7a21');
        pxLine(ctx, 9, 23, 23, 31, '#ffd947');
        // 雪白微焦骷髅头颅！
        px(ctx, 10, 9, '#f2eadc', 12, 10);
        px(ctx, 11, 8, '#fff7e8', 10, 12);
        px(ctx, 12, 19, '#d9cbb6', 8, 3);
        // 空洞黑眼窝 + 审判之眼燃火瞳光！
        px(ctx, 11, 12, '#141214', 4, 4); px(ctx, 12, 13, '#ff7a21', 2, 2); px(ctx, 13, 13, '#fff7bd', 1, 1);
        px(ctx, 17, 12, '#141214', 4, 4); px(ctx, 18, 13, '#ff7a21', 2, 2); px(ctx, 18, 13, '#fff7bd', 1, 1);
        // 鼻孔与咧嘴骷髅牙缝
        px(ctx, 15, 16, '#141214', 2, 2);
        px(ctx, 13, 19, '#141214', 1, 2); px(ctx, 15, 19, '#141214', 1, 2);
        px(ctx, 17, 19, '#141214', 1, 2); px(ctx, 19, 19, '#141214', 1, 2);
        break;
      }

      case 'garou': {
        // 饿狼（一拳超人）：标志性双尖角银白狼耳状怒发 + 凶狠金琥珀瞳 + 紧身黑武服 + 蓝青流水拳气！
        fillBg(ctx, '#202838', '#141a26', '#5ce6ff');
        baseShoulders(ctx, '#1b1b24', '#0e0e14', '#f2d0b4', '#d4ad8e');
        px(ctx, 12, 22, '#2d2d3d', 8, 3);
        pxLine(ctx, 6, 28, 11, 23, '#38b6ff');
        pxLine(ctx, 25, 28, 20, 23, '#38b6ff');
        baseHead(ctx, '#f2d0b4', '#d4ad8e');
        px(ctx, 10, 13, '#1a1a21', 5, 1); px(ctx, 17, 13, '#1a1a21', 5, 1);
        drawEyes(ctx, '#f0a824');
        px(ctx, 14, 18, '#96544a', 4, 1); px(ctx, 18, 17, '#96544a', 1, 1);
        px(ctx, 8, 5, '#e8ecf2', 16, 6);
        px(ctx, 4, 2, '#f7f9fc', 6, 5);
        px(ctx, 22, 2, '#f7f9fc', 6, 5);
        px(ctx, 6, 7, '#cfd6e3', 4, 4);
        px(ctx, 22, 7, '#cfd6e3', 4, 4);
        px(ctx, 12, 9, '#d8dfe8', 8, 2);
        break;
      }

      case 'king_opm': {
        // KING（地表最强男人）：后梳金发 + 标志性左眼三道平行爪疤 + 压迫感冷峻黑眼影 + 黑色高领毛衣！
        fillBg(ctx, '#38302c', '#241e1b', '#ff5c4d');
        baseShoulders(ctx, '#1b1b21', '#0f0f14', '#f2cfb2', '#d4ac8c');
        px(ctx, 11, 21, '#262630', 10, 4);
        baseHead(ctx, '#f2cfb2', '#d4ac8c');
        px(ctx, 10, 12, '#3d2f28', 12, 2);
        drawEyes(ctx, '#3a4a66');
        pxLine(ctx, 17, 10, 21, 17, '#a83636');
        pxLine(ctx, 18, 10, 22, 16, '#8f2929');
        pxLine(ctx, 16, 11, 20, 18, '#a83636');
        px(ctx, 13, 18, '#8a594e', 6, 1);
        px(ctx, 9, 5, '#e8be46', 14, 5);
        px(ctx, 11, 4, '#f7d86b', 10, 2);
        px(ctx, 9, 9, '#c79c2e', 2, 4); px(ctx, 21, 9, '#c79c2e', 2, 4);
        break;
      }

      case 'vergil': {
        // Vergil（维吉尔）：锐利银白大背头 + 冰蓝冷眸 + 深蓝金边长风衣 + 背后阎魔刀柄！
        fillBg(ctx, '#202b3d', '#141c29', '#7ad9ff');
        px(ctx, 23, 5, '#2b3247', 3, 16);
        px(ctx, 24, 5, '#e8ecf2', 1, 6);
        baseShoulders(ctx, '#1b2d52', '#101d38', '#f5ddd0', '#d6b8a8');
        px(ctx, 11, 21, '#1b2d52', 10, 5);
        px(ctx, 11, 22, '#d9b146', 2, 10);
        px(ctx, 19, 22, '#d9b146', 2, 10);
        px(ctx, 13, 24, '#24242e', 6, 8);
        baseHead(ctx, '#f5ddd0', '#d6b8a8');
        drawEyes(ctx, '#47a8e6');
        px(ctx, 14, 18, '#9e6860', 4, 1);
        px(ctx, 9, 4, '#ebedf5', 14, 6);
        px(ctx, 10, 2, '#ffffff', 12, 3);
        px(ctx, 8, 7, '#cfd6e3', 2, 4); px(ctx, 22, 7, '#cfd6e3', 2, 4);
        break;
      }

      case 'tomcat': {
        // 汤姆猫（Tom）：标志性灰蓝大猫耳与毛绒面庞 + 雪白腮毛嘴部 + 鲜黄绿瞳大眼 + 粉红鼻头！
        fillBg(ctx, '#d9e3d8', '#c2d1c0', '#fff7d1');
        px(ctx, 6, 23, '#5c6b7a', 20, 9);
        px(ctx, 11, 23, '#f7f7f5', 10, 9);
        px(ctx, 7, 2, '#5c6b7a', 5, 7); px(ctx, 8, 4, '#e69ea8', 3, 4);
        px(ctx, 20, 2, '#5c6b7a', 5, 7); px(ctx, 21, 4, '#e69ea8', 3, 4);
        px(ctx, 9, 8, '#5c6b7a', 14, 13);
        px(ctx, 7, 13, '#5c6b7a', 18, 6);
        px(ctx, 11, 8, '#778899', 10, 2);
        px(ctx, 10, 11, '#f7e052', 5, 4); px(ctx, 12, 12, '#1f6e3d', 2, 3); px(ctx, 13, 12, '#141418', 1, 2);
        px(ctx, 17, 11, '#f7e052', 5, 4); px(ctx, 18, 12, '#1f6e3d', 2, 3); px(ctx, 18, 12, '#141418', 1, 2);
        px(ctx, 9, 15, '#f7f7f5', 14, 6);
        px(ctx, 15, 15, '#2b2424', 2, 2);
        px(ctx, 13, 18, '#c95663', 6, 2);
        px(ctx, 5, 16, '#2b2424', 4, 1); px(ctx, 23, 16, '#2b2424', 4, 1);
        px(ctx, 5, 18, '#2b2424', 4, 1); px(ctx, 23, 18, '#2b2424', 4, 1);
        break;
      }

      case 'cyberv':
      default: {
        // 夜之城 V：发光青蓝义眼 + 赛博面纹 + 武侍高领发光皮夹克
        fillBg(ctx, '#d9ced6', '#c4b5c0', '#85ebff');
        baseShoulders(ctx, '#26232b', '#141217', '#ecc4a6', '#cc9f7e');
        // 武侍夹克发光青蓝高领！
        px(ctx, 8, 20, '#26232b', 16, 5);
        px(ctx, 9, 21, '#5ce6ff', 14, 1);
        px(ctx, 13, 24, '#c93848', 6, 8);
        baseHead(ctx, '#ecc4a6', '#cc9f7e');
        // 发光赛博义眼 + 金属面纹
        drawEyes(ctx, '#47d9f0', '#47d9f0', '#1c2430');
        px(ctx, 10, 16, '#6e7685', 2, 1);
        px(ctx, 20, 16, '#6e7685', 2, 1);
        px(ctx, 14, 18, '#96594e', 4, 1);
        px(ctx, 9, 5, '#3d222b', 14, 6);
        px(ctx, 9, 7, '#a8324a', 6, 3);
        break;
      }
    }
  }

  return {
    EGGS,
    findByName,
    findById,
    pickRandom,
    drawAvatar,
  };
})();
