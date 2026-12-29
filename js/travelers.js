// 《裂隙觉醒录》14 大童话风平行界域、8 大种族、随机职业与高比例现实觉醒地点生成器

window.RIFT_TRAVELERS = (() => {
  // 14 个童话感与人文气息并存的平行界域（降低单一界域出现频率，每个约 7%）
  const REALMS = [
    {
      id: 'micro',
      name: '人间',
      code: 'R-01',
      bg: '#dad1bc',
      accent: '#7c8ea8',
      jobs: ['深夜拉面摊学徒', '旧书店修补师', '失眠电台主播', '便利店夜班店员', '城市屋顶养蜂人', '胶片暗房冲洗师', '唱片店整理员'],
      surnames: ['林', '陈', '周', '苏', '陆', '沈', '顾', '许', '程', '宋', '温', '江', '谢', '白', '叶', '季', '唐', '方'],
      givenA: ['知', '清', '安', '明', '景', '星', '遥', '云', '南', '北', '书', '听', '禾', '昭', '予', '念', '微', '初'],
      givenB: ['夏', '秋', '川', '野', '舟', '白', '然', '宁', '辞', '言', '声', '风', '雨', '眠', '光', '泽', '岚', '尘'],
    },
    {
      id: 'clockwork',
      name: '钟摆发条街',
      code: 'R-02',
      bg: '#dfd1ba',
      accent: '#a87b4c',
      jobs: ['发条怀表学徒', '铜版印刷排字工', '雾夜巡更提灯人', '古董八音盒修补师', '煤气灯点亮工', '机械信鸟维护员'],
      surnames: ['钟', '陆', '霍', '傅', '闻', '戚', '纪', '穆', '康', '严', '魏', '陶'],
      givenA: ['怀', '衡', '明', '守', '序', '维', '铭', '钧', '修', '朗', '钦', '琢'],
      givenB: ['钟', '度', '恒', '鸣', '章', '礼', '石', '远', '安', '策', '文', '音'],
    },
    {
      id: 'kite',
      name: '风铃谷',
      code: 'R-03',
      bg: '#d7dfd2',
      accent: '#6f9473',
      jobs: ['风铃调音师', '纸鸢扎制学徒', '山谷气象记录员', '蒲公英信使', '竹编灯笼匠', '风车磨坊守望人'],
      surnames: ['风', '青', '柳', '苏', '乔', '叶', '程', '徐', '夏', '秦', '禾', '桑'],
      givenA: ['聆', '舒', '清', '悠', '遥', '轻', '竹', '苇', '风', '栖', '初', '沐'],
      givenB: ['铃', '鸢', '禾', '岚', '音', '语', '羽', '笛', '溪', '歌', '川', '白'],
    },
    {
      id: 'glasshouse',
      name: '玻璃花房',
      code: 'R-04',
      bg: '#d3ded4',
      accent: '#5d8f72',
      jobs: ['温室标本整理师', '夜光花培育员', '玻璃吹制学徒', '种子银行管理员', '露水采集人', '植物图鉴画师'],
      surnames: ['花', '林', '棠', '岑', '温', '许', '杜', '姜', '莫', '谢', '白', '楚'],
      givenA: ['琉', '璃', '露', '芽', '枝', '苔', '兰', '栀', '澄', '素', '青', '映'],
      givenB: ['花', '叶', '露', '蔓', '璃', '庭', '光', '影', '香', '森', '白', '眠'],
    },
    {
      id: 'tealight',
      name: '雾港',
      code: 'R-05',
      bg: '#cdd9d5',
      accent: '#4d8a7c',
      jobs: ['雾港灯塔看守', '深海漂流瓶打捞员', '海图手绘师', '海边茶馆掌柜', '老渔船木匠', '码头手风琴手'],
      surnames: ['海', '潮', '沈', '温', '沙', '江', '谢', '池', '沐', '游', '宁', '顾'],
      givenA: ['沧', '汀', '汐', '蔚', '礁', '浪', '澄', '白', '青', '听', '归', '望'],
      givenB: ['鸥', '鲸', '螺', '帆', '岛', '潮', '灯', '盐', '湾', '波', '澜', '港'],
    },
    {
      id: 'frosttown',
      name: '糖霜镇',
      code: 'R-06',
      bg: '#d4dce3',
      accent: '#6388a6',
      jobs: ['雪镜打磨学徒', '热可可车夫', '冰雕邮筒守卫', '冬日壁炉清扫师', '雪橇地图绘师', '糖霜甜点师'],
      surnames: ['雪', '白', '凛', '齐', '贺', '宁', '冷', '严', '喻', '洛', '寒', '安'],
      givenA: ['霜', '冰', '雪', '冬', '晴', '映', '素', '澄', '银', '凝', '凌', '暖'],
      givenB: ['镜', '霜', '糖', '炉', '灯', '雪', '松', '夜', '星', '羽', '宁', '白'],
    },
    {
      id: 'attic',
      name: '无尽阁楼',
      code: 'R-07',
      bg: '#dad2de',
      accent: '#836f9c',
      jobs: ['古卷装订见习生', '失传辞典编纂员', '书页蠹虫驱赶师', '星墨调配学徒', '借阅室守夜人', '蜡封印章雕刻师'],
      surnames: ['文', '言', '简', '素', '舒', '裴', '晏', '容', '顾', '商', '楚', '南'],
      givenA: ['墨', '笺', '砚', '青', '疏', '竹', '弦', '卷', '兰', '辞', '素', '尘'],
      givenB: ['书', '卷', '词', '韵', '笺', '白', '影', '清', '竹', '心', '言', '墨'],
    },
    {
      id: 'skyport',
      name: '云港',
      code: 'R-08',
      bg: '#cedae0',
      accent: '#598aa3',
      jobs: ['浮空灯塔守望员', '云海气象测绘师', '空艇甲板水手', '星图抄录学徒', '信鸽翼队驯养员', '云雾酿酒师'],
      surnames: ['星', '云', '风', '洛', '伊', '希', '羽', '岚', '月', '澄', '穹', '澜'],
      givenA: ['浮', '遥', '澄', '曦', '羽', '聆', '泊', '栖', '岚', '盈', '舒', '祈'],
      givenB: ['帆', '铃', '翼', '穹', '岚', '舟', '汐', '露', '星', '云', '歌', '羽'],
    },
    {
      id: 'umbrella',
      name: '雨伞巷',
      code: 'R-09',
      bg: '#d1d7db',
      accent: '#5e798c',
      jobs: ['油纸伞修补师', '屋檐雨声记录员', '旧巷灯笼挑夫', '青石板茶摊学徒', '水洼倒影画师', '雨鞋定制匠'],
      surnames: ['雨', '沈', '林', '江', '俞', '何', '宋', '温', '孟', '池', '季', '唐'],
      givenA: ['烟', '雨', '润', '微', '淅', '青', '暮', '听', '檐', '雾', '落', '清'],
      givenB: ['伞', '巷', '雨', '灯', '檐', '桥', '舟', '声', '雾', '苔', '川', '宁'],
    },
    {
      id: 'firefly',
      name: '萤火树海',
      code: 'R-10',
      bg: '#d7ded0',
      accent: '#6a8f54',
      jobs: ['萤火灯笼采集员', '树桥巡林学徒', '蘑菇药铺伙计', '松鼠邮差联络员', '树洞酒馆调酒师', '夜露酿蜜人'],
      surnames: ['木', '林', '森', '柯', '桑', '柏', '杨', '柳', '栗', '苏', '叶', '季'],
      givenA: ['萤', '森', '芽', '栖', '茸', '青', '槐', '松', '桐', '沐', '禾', '星'],
      givenB: ['火', '林', '桥', '树', '苔', '叶', '果', '溪', '灯', '风', '露', '夜'],
    },
    {
      id: 'shellpost',
      name: '贝壳邮局与海',
      code: 'R-11',
      bg: '#dce0d8',
      accent: '#5b8a87',
      jobs: ['贝壳明信片刻字师', '珊瑚礁邮局分拣员', '潮汐电报员', '盐晶灯制作人', '海星气象员', '栈桥卖花童'],
      surnames: ['贝', '沙', '宁', '温', '池', '海', '游', '江', '许', '唐', '方', '安'],
      givenA: ['螺', '贝', '汀', '汐', '珊', '珍珠', '蔚', '浅', '蓝', '晴', '暖', '星'],
      givenB: ['邮', '信', '岸', '贝', '礁', '鸥', '浪', '盐', '舟', '风', '歌', '岛'],
    },
    {
      id: 'neon',
      name: '铁幕霓虹',
      code: 'R-12',
      bg: '#d9ccce',
      accent: '#a86b82',
      jobs: ['义体调试学徒', '霓虹招牌维修工', '地下街机厅老板', '信号走私信使', '废弃AI回收员', '磁带音乐摊主'],
      surnames: ['零', '墨', '夜', '凛', '赛', '影', '岚', '苍', '赫', '洛', '裴', '司'],
      givenA: ['霓', '电', '霜', '曜', '弦', '脉', '影', '澈', '迅', '寂', '琉', '荧'],
      givenB: ['零', '柒', '鸦', '狐', '痕', '光', '波', '刃', '瞳', '歌', '夜', '星'],
    },
    {
      id: 'ambermoon',
      name: '双月牧原',
      code: 'R-13',
      bg: '#e0d6c1',
      accent: '#b08642',
      jobs: ['双月观象学徒', '琥珀化石打磨师', '草原篝火守夜人', '流星拾荒者', '野马驯养师', '长笛牧星人'],
      surnames: ['月', '明', '景', '昭', '晏', '楚', '祁', '萧', '殷', '商', '霍', '白'],
      givenA: ['琥', '月', '曦', '曜', '星', '尘', '旷', '野', '长', '明', '晚', '遥'],
      givenB: ['原', '月', '光', '芒', '笛', '火', '风', '沙', '星', '尘', '影', '歌'],
    },
    {
      id: 'musicbox',
      name: '午夜木偶戏院',
      code: 'R-14',
      bg: '#dfd2cc',
      accent: '#b06c64',
      jobs: ['木偶戏提线学徒', '幕间检票员', '焦糖爆米花小贩', '午夜马戏团乐手', '剧场海报手绘师', '布景机关师'],
      surnames: ['乐', '童', '糖', '乔', '宋', '程', '温', '方', '纪', '唐', '周', '叶'],
      givenA: ['妙', '音', '铃', '戏', '梦', '星', '糖', '欢', '巧', '绒', '彩', '乐'],
      givenB: ['偶', '铃', '幕', '灯', '曲', '糖', '星', '舞', '梦', '剧', '音', '盒'],
    },
  ];

  // 8 大种族
  const RACES = [
    { id: 'human',     name: '人类',       weight: 34 },
    { id: 'elf',       name: '精灵',       weight: 14 },
    { id: 'android',   name: '仿生机器人', weight: 13 },
    { id: 'beastkin',  name: '兽耳族',     weight: 11 },
    { id: 'dragonkin', name: '龙裔',       weight: 8  },
    { id: 'starborn',  name: '星裔',       weight: 8  },
    { id: 'lunarian',  name: '月眠族',     weight: 6  },
    { id: 'automaton', name: '发条偶人',   weight: 6  },
  ];

  // 现实世界地球地点（扩充至 102 处，占比调高至 82%，覆盖全球大城小镇与具体街角）
  const REAL_WORLD_PLACES = [
    // 中国各地
    '中国 北京 鼓楼旧巷',
    '中国 北京 什刹海冬夜冰面',
    '中国 上海 凌晨苏州河畔',
    '中国 上海 愚园路梧桐街角',
    '中国 成都 玉林老街',
    '中国 成都 人民公园鹤鸣茶社',
    '中国 重庆 雾夜轻轨穿楼',
    '中国 重庆 南山一棵树观景台',
    '中国 广州 骑楼茶室',
    '中国 深圳 蛇口海滨长廊',
    '中国 杭州 西湖断桥残雪',
    '中国 苏州 平江路石拱桥',
    '中国 南京 颐和路黄昏',
    '中国 武汉 长江轮渡甲板',
    '中国 长沙 湘江橘子洲头',
    '中国 西安 城墙永宁门下',
    '中国 青岛 红瓦灯塔坡',
    '中国 大连 滨海有轨电车',
    '中国 哈尔滨 中央大街雪夜',
    '中国 厦门 鼓浪屿老洋房坡道',
    '中国 泉州 西街旧钟楼',
    '中国 大理 洱海旧码头',
    '中国 丽江 玉龙雪山脚驿站',
    '中国 拉萨 八廓街转经道',
    '中国 乌鲁木齐 国际大巴扎晚风',
    '中国 敦煌 鸣沙山月牙泉边',
    '中国 香港 维多利亚港渡轮',
    '中国 香港 重庆大厦楼下',
    '中国 澳门 大三巴斜巷',
    '中国 台北 九份雨夜山阶',
    '中国 台北 西门町霓虹路口',
    '中国 垦丁 鹅銮鼻灯塔下',
    // 日本与东亚 / 东南亚
    '日本 东京 涩谷',
    '日本 东京 新宿深夜拉面巷',
    '日本 东京 秋叶原后巷',
    '日本 东京 东京塔下公园',
    '日本 横滨 红砖仓库海风',
    '日本 镰仓 海边平交道',
    '日本 京都 鸭川暮色桥',
    '日本 京都 伏见稻荷千本鸟居',
    '日本 大阪 道顿堀运河边',
    '日本 奈良 东大寺鹿群草坪',
    '日本 札幌 雪夜拉面街',
    '日本 小樽 运河煤气灯旁',
    '日本 冲绳 古宇利海桥',
    '韩国 首尔 弘大夜市街角',
    '韩国 首尔 南山塔索道站',
    '韩国 釜山 甘川彩色山村',
    '新加坡 滨海湾夜雨',
    '马来西亚 槟城 乔治市壁画巷',
    '泰国 曼谷 湄南河渡口',
    '泰国 清迈 古城夜市',
    '越南 河内 老城区火车街',
    '印度尼西亚 巴厘岛 乌鲁瓦图断崖',
    // 北美与拉美
    '美国 纽约',
    '美国 纽约 布鲁克林天台',
    '美国 纽约 曼哈顿旧地铁站',
    '美国 纽约 中央公园长椅',
    '美国 旧金山 金门雾桥',
    '美国 洛杉矶 圣莫尼卡码头',
    '美国 西雅图 派克市场雨夜',
    '美国 芝加哥 高架电车下',
    '美国 波士顿 查尔斯河畔',
    '美国 新奥尔良 爵士乐老街',
    '美国 拉斯维加斯 沙漠公路加油站',
    '美国 夏威夷 威基基海滩',
    '加拿大 温哥华 雾雨海岸',
    '加拿大 多伦多 联合车站大厅',
    '加拿大 蒙特利尔 老港石板路',
    '墨西哥 墨西哥城 罗马区街角',
    '古巴 哈瓦那 海滨大道旧车旁',
    '巴西 里约热内卢 海滨长廊',
    '阿根廷 布宜诺斯艾利斯 旧书店',
    '秘鲁 马丘比丘 云端石阶',
    '智利 阿塔卡马 沙漠星空营地',
    // 欧洲
    '英国 伦敦 雾夜泰晤士河',
    '英国 伦敦 贝克街街角',
    '英国 伦敦 国王十字车站九号半站台外',
    '英国 爱丁堡 老城石梯',
    '英国 牛津 叹息桥下',
    '法国 巴黎 塞纳河旧书摊',
    '法国 巴黎 蒙马特高地',
    '法国 里昂 老城秘密穿廊',
    '德国 柏林 涂鸦高架下',
    '德国 慕尼黑 玛丽亚广场钟楼下',
    '意大利 威尼斯 涨潮石桥',
    '意大利 罗马 午夜许愿池旁',
    '意大利 佛罗伦萨 老桥落日',
    '瑞士 卢塞恩 湖畔慢车',
    '瑞士 少女峰 冰川观景台',
    '荷兰 阿姆斯特丹 运河边',
    '比利时 布鲁日 中世纪石桥',
    '捷克 布拉格 查理大桥晨雾',
    '奥地利 维也纳 旧歌剧院外',
    '西班牙 巴塞罗那 落日海滩',
    '葡萄牙 里斯本 28 路黄色电车',
    '希腊 圣托里尼 白墙阶梯',
    '冰岛 雷克雅未克 极光海岸',
    '挪威 特罗姆瑟 极夜港口',
    '芬兰 赫尔辛基 雪港渡轮',
    '俄罗斯 圣彼得堡 冬夜广场',
    '土耳其 伊斯坦布尔 博斯普鲁斯海峡渡轮',
    // 非洲 / 大洋洲 / 极地
    '埃及 开罗 沙漠边缘天文台',
    '摩洛哥 舍夫沙万 蓝巷尽头',
    '南非 开普敦 好望角风崖',
    '肯尼亚 内罗毕 草原黄昏驿站',
    '澳大利亚 悉尼 港湾渡轮',
    '澳大利亚 墨尔本 涂鸦咖啡巷',
    '新西兰 皇后镇 湖岸星夜',
    '南极洲 冰穹科考站外',
  ];

  // 奇幻与深空宇宙地点（约 32%，作为惊喜点缀）
  const FANTASY_COSMIC_PLACES = [
    '仙女星系',
    '仙女星系 边缘观测站',
    '猎户座悬臂 补给港',
    '月球静海 废弃通讯塔',
    '火星 水手峡谷 尘暴营地',
    '土星光环 冰晶采矿船',
    '木卫二 冰层下深海港',
    '天鹅座 遗弃星舰甲板',
    '人马座 银心灯塔空间站',
    '麦哲伦星云 漂流温室',
    '精灵山丘',
    '银叶森林 树冠集市',
    '浮空群岛 第七风车塔',
    '矮人地底 熔炉回廊',
    '沉没亚特兰蒂斯 珊瑚广场',
    '遗忘图书馆 无尽长廊',
    '蒸汽钟楼 地下十三层',
    '魔女花园 玻璃温室',
    '云海之巅 失落观星台',
    '龙脊雪山 断崖神龛',
    '第 0 号时间夹缝 候车室',
    '梦境边缘 午夜电车车厢',
    '世界尽头 无名小酒馆',
  ];

  // 跨界域混搭的奇趣/帅气/不知所谓职业池（约 1/3 行者无职业）
  const QUIRKY_JOBS = [
    '执行官', '披萨品鉴师', '警探', '海盗',
    '赏金猎人', '退休勇者', '兼职魔王', '前任反派',
    '游吟诗人', '街头魔术师', '时间走私犯', '星际快递员',
    '无业游民', '全职发呆专家', '逃课学生', '怪谈记者',
    '午夜面包师', '流浪猫摄影师', '地下棋手', '密室设计师',
    '见习炼金术士', '塔罗占卜师', '古董黑胶修复师', '旧货拍卖师',
    '冷笑话收集者', '神秘学专栏作家', '职业听众', '雨伞收藏家',
    '天台观星人', '失踪人口',
  ];

  const HUMAN_SKINS = [
    { base: '#ffebd9', shade: '#e8c9ae' },
    { base: '#f7d6ba', shade: '#deb492' },
    { base: '#ecc19c', shade: '#cf9e76' },
    { base: '#d9a477', shade: '#ba8256' },
    { base: '#b87d52', shade: '#966039' },
    { base: '#8c5838', shade: '#6e4126' },
    { base: '#5c3a28', shade: '#42271a' },
    { base: '#38251e', shade: '#241712' },
    { base: '#2b201c', shade: '#1a1210' },
  ];

  const ANDROID_SKINS = [
    { base: '#e6e9ed', shade: '#c4cad4' },
    { base: '#c9cfd8', shade: '#a2aab8' },
    { base: '#3f4552', shade: '#292d38' },
    { base: '#d9cfc1', shade: '#b8aa97' },
    { base: '#5c4638', shade: '#3f2e24' },
    { base: '#f0d4bd', shade: '#d4b296' },
  ];

  const FANTASY_SKINS = [
    { base: '#f7eee4', shade: '#dcccb8' },
    { base: '#e2e6f0', shade: '#c0c7db' },
    { base: '#e8dfec', shade: '#c9bad4' },
    { base: '#dce8dc', shade: '#b8ccb8' },
    { base: '#3d3345', shade: '#271f2e' },
    { base: '#332420', shade: '#1f1512' },
  ];

  const HAIR_COLORS = [
    { base: '#f7f5f0', hi: '#ffffff', lo: '#cfc9be' },
    { base: '#d8dbe3', hi: '#f2f4f8', lo: '#aeb3c2' },
    { base: '#1d1a1f', hi: '#3a3540', lo: '#0e0c10' },
    { base: '#2b3142', hi: '#48526e', lo: '#171b26' },
    { base: '#4f3326', hi: '#734d3b', lo: '#331f16' },
    { base: '#8a5233', hi: '#b0704b', lo: '#633820' },
    { base: '#b84c35', hi: '#db7058', lo: '#873120' },
    { base: '#d9863b', hi: '#f2ac66', lo: '#a65e20' },
    { base: '#e6c56c', hi: '#fadf96', lo: '#ba9741' },
    { base: '#e6a8b8', hi: '#fad0db', lo: '#ba7b8c' },
    { base: '#8b68a8', hi: '#b18fd1', lo: '#61437a' },
    { base: '#4e7ea6', hi: '#76a8d1', lo: '#325878' },
    { base: '#3f7d6e', hi: '#64a897', lo: '#265449' },
    { base: '#6e8c54', hi: '#94b576', lo: '#4a6335' },
    { base: '#8f394c', hi: '#ba596e', lo: '#632130' },
    { base: '#706861', hi: '#968d85', lo: '#4d4641' },
  ];

  const EYE_COLORS = [
    '#241b16', '#8c5328', '#d99a26', '#c43b3b',
    '#3278b8', '#34947a', '#4b9442', '#7d52b0',
    '#cf6590', '#49b8c9', '#cfd6e0', '#d96b27',
  ];

  const OUTFIT_COLORS = [
    { base: '#1f1d21', lo: '#111014' },
    { base: '#383840', lo: '#24242b' },
    { base: '#f0eadc', lo: '#cfc6b4' },
    { base: '#82323c', lo: '#5c1f27' },
    { base: '#355c4b', lo: '#223d31' },
    { base: '#344970', lo: '#21314f' },
    { base: '#8c5a32', lo: '#633d1f' },
    { base: '#5d4778', lo: '#3f2e54' },
    { base: '#9e4c36', lo: '#733322' },
    { base: '#4a6c7a', lo: '#314b57' },
    { base: '#6e7342', lo: '#4d522c' },
    { base: '#b58b43', lo: '#8a6629' },
    { base: '#6b474d', lo: '#4a2e33' },
    { base: '#435e5c', lo: '#2b403e' },
  ];

  const ACCENT_COLORS = [
    '#e3b24c', '#74adc4', '#d46a6a', '#7ab068', '#f5eee0',
    '#d98b54', '#a887c7', '#4ea8a8', '#332a24', '#c95778',
  ];

  // 36 种与 32x32 像素头像真实一一对应的外貌/装饰特征（高多样性、低重复）
  const TRAITS = [
    { id: 'eyepatch',         name: '独眼',           conflictAcc: [1, 2, 3] },
    { id: 'albino',           name: '白化病',         conflictAcc: [] },
    { id: 'heterochromia',    name: '虹膜异色',       conflictAcc: [2, 3] },
    { id: 'scar_eye',         name: '左眼一道旧刀疤', conflictAcc: [2, 3] },
    { id: 'bandaid',          name: '鼻梁贴着创可贴', conflictAcc: [2] },
    { id: 'dark_circles',     name: '黑眼圈很重',     conflictAcc: [2] },
    { id: 'tear_mole',        name: '眼角有颗泪痣',   conflictAcc: [2] },
    { id: 'freckles',         name: '脸颊带点雀斑',   conflictAcc: [] },
    { id: 'silver_hair',      name: '少年白发',       conflictAcc: [] },
    { id: 'white_streak',     name: '额前挑染一缕白发', conflictAcc: [] },
    { id: 'frosted_tips',     name: '发梢泛着霜白',   conflictAcc: [] },
    { id: 'sunglasses',       name: '常年戴着黑墨镜', conflictAcc: [1, 2, 3] },
    { id: 'glasses',          name: '架着圆框旧眼镜', conflictAcc: [1, 2, 3] },
    { id: 'monocle',          name: '右眼戴单片眼镜', conflictAcc: [1, 2, 3] },
    { id: 'headphones',       name: '头戴老式监听耳机', conflictAcc: [4] },
    { id: 'beanie',           name: '总戴着一顶毛线帽', conflictAcc: [] },
    { id: 'scarf',            name: '颈间缠着厚围巾', conflictAcc: [6] },
    { id: 'ahoge',            name: '头顶翘着一撮呆毛', conflictAcc: [] },
    { id: 'earring',          name: '耳畔坠着金耳环', conflictAcc: [7] },
    { id: 'star_pin',         name: '发间别着星芒发卡', conflictAcc: [5] },
    { id: 'headband',         name: '额头系着旧布头带', conflictAcc: [] },
    { id: 'straw',            name: '嘴角叼着一根草茎', conflictAcc: [] },
    { id: 'mask',             name: '戴着素色防尘口罩', conflictAcc: [] },
    { id: 'cheek_gauze',      name: '左颊贴着白色纱布', conflictAcc: [] },
    { id: 'flower_hair',      name: '鬓边别着一朵小花', conflictAcc: [5] },
    { id: 'paper_crane',      name: '头顶停着一只纸鹤', conflictAcc: [] },
    { id: 'gold_eyes',        name: '眼底泛着金色星辉', conflictAcc: [2] },
    { id: 'crimson_eyes',     name: '绯红如玉的双瞳', conflictAcc: [2] },
    { id: 'squint_smile',     name: '总是眯着眼微笑', conflictAcc: [2] },
    { id: 'smirk',            name: '嘴角常带一丝冷笑', conflictAcc: [] },
    { id: 'birthmark',        name: '右颊有一块浅胎记', conflictAcc: [] },
    { id: 'teary_eyes',       name: '眼下泛着微红哭痕', conflictAcc: [2] },
    { id: 'brow_piercing',    name: '眉骨镶着银色眉钉', conflictAcc: [2] },
    { id: 'all_black',        name: '一袭漆黑长衣',   conflictAcc: [] },
    { id: 'all_white',        name: '常年穿着象牙白袍', conflictAcc: [] },
    { id: 'firefly_shoulder', name: '肩头停着微光萤火', conflictAcc: [] },
  ];

  // 文艺感现实人名池（小众姓氏 / 无姓氏单名 / 安静清冷的欧美名 / 仿生人自由代号）
  const CN_RARE_SURNAMES = ['谈', '岑', '闻', '容', '戚', '纪', '阮', '晏', '郁', '舒', '祁', '喻', '池', '简', '黎', '商', '虞', '辛', '颜', '莫', '温', '姜', '谢', '苏'];
  const CN_QUIET_GIVEN = [
    '远', '冬', '迟', '青', '眠', '安', '与', '陆', '溪', '清', '夷', '宁', '秋', '叙', '昼', '白',
    '微', '遥', '深', '言', '声', '禾', '屿', '川', '晴', '和', '昭', '初', '舟', '夏', '雨', '尘',
    '知秋', '念安', '初霁', '晚舟', '南枝', '既明', '未央', '知微', '听雨', '寻真', '见微', '予安',
  ];
  // 无姓氏的清淡单名 / 昵称（更像文艺电影或手记里的称呼）
  const CN_SOLO_NAMES = [
    '阿遥', '小满', '初霁', '知秋', '阿昼', '晚舟', '念安', '商陆', '辛夷',
    '青禾', '听雨', '白露', '霜降', '谷雨', '立冬', '归舟', '南风', '见山',
    '拾光', '旧蝉', '微尘', '阿辞', '竹青', '浅夏',
  ];

  const JP_RARE_SURNAMES = [
    '椎名', '早川', '雨宫', '白石', '橘', '星野', '北原', '朝仓', '夏目', '浅井',
    '黑木', '藤井', '苍井', '水无月', '神崎', '望月', '樱庭', '长谷川', '森川', '雪村',
    '桐生', '远山', '月岛', '相泽', '高杉', '九条', '野原', '宫泽',
  ];
  const JP_GIVEN = [
    '晴', '朔', '律', '怜', '凪', '葵', '透', '凛', '遥', '弦',
    '梢', '杏', '七海', '紬', '栞', '千早', '悠真', '真白', '萤', '奏',
    '莲', '灯', '苍', '汐', '枫', '穗', '雪音', '日和', '结衣', '阳太',
  ];
  const JP_SOLO_NAMES = [
    '凪', '朔', '栞', '紬', '七海', '千早', '真白', '日和', '雪音', '萤', '律', '怜', '奏', '灯', '梢', '杏',
  ];

  const WESTERN_FIRST = [
    'Clara', 'Julian', 'Nora', 'Theo', 'Iris', 'Milo', 'Soren', 'Elena',
    'Lukas', 'Freya', 'Arthur', 'Noelle', 'Caleb', 'Vera', 'Hugo', 'Sylvie',
    'Roman', 'Alma', 'Felix', 'Linnea', 'Maren', 'Oskar', 'Camille', 'Elias',
    'Ansel', 'Margot', 'Rowan', 'Jude', 'Aurelia', 'Sasha', 'Leon', 'celeste'.replace('c', 'C'),
  ];
  const WESTERN_SURNAMES = [
    'Vance', 'Grey', 'Lind', 'Vale', 'Novak', 'Mercer', 'Moreau', 'Klein',
    'Sorensen', 'Ashford', 'Keller', 'Voss', 'Richter', 'Solberg', 'Delacroix', 'Hale',
    'Winters', 'Nolan', 'Bauer', 'Mori', 'Benoit', 'Larson',
  ];

  const ANDROID_CODES = [
    'Unit-09', 'K-42', 'Echo-7', 'Vesper-03', 'A-11 晴', 'Zero-4', 'N-08 汐',
    'M-19', 'Iris-02', 'Lumen-6', '白瓷', '发条七号', '灰鸽', '雨滴-04',
    '旧钟', 'Sora-05', 'Noct-12', 'Halcyon', '阿昼-01', '玻璃窗七号',
  ];

  function genCnLiterary(rng) {
    // 约 28% 无姓氏，72% 小众姓氏 + 1~2 字清淡名
    if (rng.next() < 0.28) return rng.pick(CN_SOLO_NAMES);
    const sur = rng.pick(CN_RARE_SURNAMES);
    const g = rng.pick(CN_QUIET_GIVEN);
    return sur + g;
  }

  function genJpLiterary(rng) {
    // 约 26% 无姓氏单名，74% 小众日本姓氏 + 名字
    if (rng.next() < 0.26) return rng.pick(JP_SOLO_NAMES);
    return `${rng.pick(JP_RARE_SURNAMES)} ${rng.pick(JP_GIVEN)}`;
  }

  function genWesternLiterary(rng) {
    // 约 48% 单名，52% 名+轻盈姓氏
    const first = rng.pick(WESTERN_FIRST);
    if (rng.next() < 0.48) return first;
    return `${first} ${rng.pick(WESTERN_SURNAMES)}`;
  }

  function genRealmFantasyName(rng, realm) {
    const sur = rng.pick(realm.surnames);
    const singleChar = rng.next() < 0.25;
    const g1 = rng.pick(realm.givenA);
    if (singleChar) return sur + g1;
    let g2 = rng.pick(realm.givenB);
    if (g2 === g1) g2 = rng.pick(realm.givenB);
    return sur + g1 + g2;
  }

  function generateName(rng, realm, raceId, wakePlace) {
    // 仿生机器人 & 发条偶人：名字完全不限制（编号、意象名、各国文艺名皆可）
    if (raceId === 'android' || raceId === 'automaton') {
      const r = rng.next();
      if (r < 0.34) return rng.pick(ANDROID_CODES);
      if (r < 0.56) return genWesternLiterary(rng);
      if (r < 0.76) return genJpLiterary(rng);
      if (r < 0.92) return genCnLiterary(rng);
      return genRealmFantasyName(rng, realm);
    }

    // 保留约 12% 原本的童话/网文风界域人名作为点缀
    if (rng.next() < 0.12) {
      return genRealmFantasyName(rng, realm);
    }

    // 其余 ~88% 使用略带忧伤文艺感的现实人名，并与觉醒地自然呼应
    const place = wakePlace || '';
    if (place.startsWith('日本')) {
      // 日本觉醒：约一半日本名，一半其他名字（中文小众名或西洋名）
      if (rng.next() < 0.52) return genJpLiterary(rng);
      return rng.next() < 0.5 ? genCnLiterary(rng) : genWesternLiterary(rng);
    }
    if (place.startsWith('中国')) {
      // 中国觉醒：约一半小众中文名，一半日文/西洋名
      if (rng.next() < 0.54) return genCnLiterary(rng);
      return rng.next() < 0.52 ? genJpLiterary(rng) : genWesternLiterary(rng);
    }
    if (/^(美国|英国|法国|德国|意大利|瑞士|荷兰|比利时|捷克|奥地利|西班牙|葡萄牙|希腊|冰岛|挪威|芬兰|俄罗斯|加拿大|澳大利亚|新西兰|墨西哥|古巴|巴西|阿根廷|秘鲁|智利|南非|土耳其)/.test(place)) {
      // 欧美等地区：约一半西洋文艺名，一半中日小众名
      if (rng.next() < 0.54) return genWesternLiterary(rng);
      return rng.next() < 0.5 ? genCnLiterary(rng) : genJpLiterary(rng);
    }

    // 韩国/东南亚/奇幻/深空地点：中日西三系文艺人名均衡混搭
    const roll = rng.next();
    if (roll < 0.36) return genCnLiterary(rng);
    if (roll < 0.68) return genJpLiterary(rng);
    return genWesternLiterary(rng);
  }

  function pickSkinForRace(rng, raceId) {
    if (raceId === 'android' || raceId === 'automaton') {
      return rng.next() < 0.72 ? rng.pick(ANDROID_SKINS) : rng.pick(HUMAN_SKINS);
    }
    if (raceId === 'elf' || raceId === 'starborn' || raceId === 'lunarian' || raceId === 'dragonkin') {
      return rng.next() < 0.45 ? rng.pick(FANTASY_SKINS) : rng.pick(HUMAN_SKINS);
    }
    return rng.pick(HUMAN_SKINS);
  }

  function generateTraveler(rng, customName) {
    const realm = rng.pick(REALMS);
    const race = rng.weightedPick(RACES, r => r.weight);

    // 约 32% 的行者没有职业；有职业时在奇趣职业池与界域职业间随机
    let job = '';
    if (rng.next() >= 0.32) {
      job = rng.next() < 0.62 ? rng.pick(QUIRKY_JOBS) : rng.pick(realm.jobs);
    }

    // 约 82% 概率为现实地球地点，18% 为奇幻或深空宇宙地点
    const wakePlace = rng.next() < 0.82
      ? rng.pick(REAL_WORLD_PLACES)
      : rng.pick(FANTASY_COSMIC_PLACES);

    const name = customName && customName.trim() ? customName.trim() : generateName(rng, realm, race.id, wakePlace);

    const serialNum = rng.int(100000, 999999);
    const serial = `${realm.code}-${serialNum}`;

    const skinObj = pickSkinForRace(rng, race.id);
    const hairObj = rng.pick(HAIR_COLORS);
    const outfitObj = rng.pick(OUTFIT_COLORS);
    const leftEye = rng.pick(EYE_COLORS);
    const isHeterochromia = rng.next() < 0.08;
    const rightEye = isHeterochromia ? rng.pick(EYE_COLORS) : leftEye;
    const trait = rng.pick(TRAITS);

    // 眼罩(3)专属留给「独眼」特征，普通随机配饰仅在 1/2/4/5/6/7 中偶发
    let accessory = rng.next() < 0.24 ? rng.pick([1, 2, 4, 5, 6, 7]) : 0;
    if (trait.conflictAcc.includes(accessory)) accessory = 0;

    const avatar = {
      raceId: race.id,
      traitId: trait.id,
      bg: realm.bg,
      bgAccent: realm.accent,
      skin: skinObj.base,
      skinShade: skinObj.shade,
      hairColor: hairObj.base,
      hairHi: hairObj.hi,
      hairLo: hairObj.lo,
      hairStyle: rng.int(0, 11),
      eyeStyle: rng.int(0, 4),
      eyeLeft: leftEye,
      eyeRight: rightEye,
      accessory,
      outfitColor: outfitObj.base,
      outfitLo: outfitObj.lo,
      accentColor: rng.pick(ACCENT_COLORS),
      outfitStyle: rng.int(0, 5),
      blush: rng.next() < 0.28,
      hornColor: rng.pick(['#473830', '#d9c8a9', '#8f394c', '#2b2429', '#b88b3b']),
      ledColor: rng.pick(['#5cd6d6', '#ffd24c', '#ff6b6b', '#8ce667', '#c48aff']),
    };

    // 根据抽到的「特征」精确同步像素画外貌，保证图与文 100% 吻合！
    switch (trait.id) {
      case 'eyepatch':
        avatar.accessory = 3;
        break;
      case 'albino':
        avatar.skin = '#fff5ee';
        avatar.skinShade = '#ead9cf';
        avatar.hairColor = '#faf8f5';
        avatar.hairHi = '#ffffff';
        avatar.hairLo = '#dcd8d2';
        avatar.eyeLeft = '#cc5268';
        avatar.eyeRight = '#cc5268';
        if (avatar.eyeStyle === 1) avatar.eyeStyle = 0;
        break;
      case 'heterochromia': {
        const pairs = [
          ['#3278b8', '#e0a224'],
          ['#c43b3b', '#49b8c9'],
          ['#4b9442', '#7d52b0'],
          ['#d96b27', '#3278b8'],
          ['#cf6590', '#34947a'],
        ];
        const [eL, eR] = rng.pick(pairs);
        avatar.eyeLeft = eL;
        avatar.eyeRight = eR;
        if (avatar.eyeStyle === 1) avatar.eyeStyle = 0;
        break;
      }
      case 'silver_hair':
        avatar.hairColor = '#f2f1ed';
        avatar.hairHi = '#ffffff';
        avatar.hairLo = '#c9c6be';
        break;
      case 'white_streak':
        if (avatar.hairColor === '#f7f5f0' || avatar.hairColor === '#d8dbe3') {
          avatar.hairColor = '#282530';
          avatar.hairHi = '#464154';
          avatar.hairLo = '#16141a';
        }
        break;
      case 'frosted_tips':
        if (avatar.hairColor === '#f7f5f0') {
          avatar.hairColor = '#3a4259';
          avatar.hairHi = '#5a6687';
          avatar.hairLo = '#232838';
        }
        break;
      case 'sunglasses':
        avatar.accessory = 2;
        break;
      case 'glasses':
        avatar.accessory = 1;
        break;
      case 'headphones':
        avatar.accessory = 4;
        break;
      case 'beanie':
        avatar.hairStyle = 7;
        break;
      case 'scarf':
        avatar.accessory = 6;
        break;
      case 'earring':
        avatar.accessory = 7;
        break;
      case 'star_pin':
        avatar.accessory = 5;
        break;
      case 'gold_eyes':
        avatar.eyeLeft = '#e6ac2e';
        avatar.eyeRight = '#e6ac2e';
        if (avatar.eyeStyle === 1) avatar.eyeStyle = 0;
        break;
      case 'crimson_eyes':
        avatar.eyeLeft = '#c4353b';
        avatar.eyeRight = '#c4353b';
        if (avatar.eyeStyle === 1) avatar.eyeStyle = 0;
        break;
      case 'squint_smile':
        avatar.eyeStyle = 1;
        avatar.blush = true;
        break;
      case 'dark_circles':
        avatar.eyeStyle = 2;
        avatar.blush = false;
        break;
      case 'all_black':
        avatar.outfitColor = '#1c1a1f';
        avatar.outfitLo = '#0f0e12';
        avatar.accentColor = '#3a3540';
        break;
      case 'all_white':
        avatar.outfitColor = '#f4eee0';
        avatar.outfitLo = '#d9cfba';
        avatar.accentColor = '#d9b566';
        break;
      case 'ahoge':
      case 'paper_crane':
      case 'headband':
        // 避免与毛线帽遮挡
        if (avatar.hairStyle === 7) avatar.hairStyle = rng.pick([0, 1, 2, 3, 6, 9, 11]);
        break;
      default:
        break;
    }

    return {
      name,
      isCustom: Boolean(customName && customName.trim()),
      raceId: race.id,
      raceName: race.name,
      traitId: trait.id,
      traitName: trait.name,
      realmId: realm.id,
      realmName: realm.name,
      realmCode: realm.code,
      job,
      wakePlace,
      serial,
      avatar,
    };
  }

  return {
    REALMS,
    RACES,
    REAL_WORLD_PLACES,
    FANTASY_COSMIC_PLACES,
    generateTraveler,
  };
})();
