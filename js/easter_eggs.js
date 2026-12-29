// 《裂隙觉醒录》26 位跨次元致敬彩蛋人物库 + 专属手绘 32x32 像素肖像绘制器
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
      stats: '575575',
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
      stats: '886747',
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
      stats: '776687',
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
      stats: '454695',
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
      stats: '883596',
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
      stats: '566666',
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
      stats: '664676',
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
      stats: '655586',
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
      aliases: ['电次', '淀治', 'denji', 'chainsaw man', 'chainsawman', '电锯人'],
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
      stats: '763725',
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
      stats: '246696',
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
      stats: '785684',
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
      stats: '668796',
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
      stats: '243694',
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
      stats: '785686',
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
      stats: '039865',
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
      stats: '664674',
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
      stats: '795485',
      trigger: { grade: 1, text: '脊椎神经脉冲一瞬激活，整个霓虹街区立刻陷入缓慢凝滞' },
      cost: { grade: 3, text: '脑海里刻着一块不断改写记忆的生物芯片，每一天都在与倒计时赛跑' },
      boost: { grade: 2, text: '「军用级超频」：迅捷维度直接击穿量表，连飞射的霰弹都在你身侧静止' },
      phenomenon: { grade: 2, text: '身后拉出一长串翡翠与琥珀色的残像幻影，雨滴悬停在发光夹克领口之外' },
      story: '在那场改写命运的绀碧大厦委托之后，你的名字注定要留在夜之城来生酒吧的酒单上。',
      scene: '高速潜杀 / 赛博骇入',
      weakness: '过度堆叠军用义体会带来剧烈的神经负荷与芯片排异',
      verdict: '「迅捷 ∞破格！愿来生酒吧永远有一杯以他命名的特调。」',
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
  // 26 位彩蛋人物专属手绘 32x32 像素肖像绘制器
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
