/* ============================================================================
 * 龙悦居三期 · 一房一厅全屋定制实景展厅
 * Mode 1: 360° 实景环绕（六大空间无缝环绕 + 门洞穿行 + 实时方位雷达）
 * Mode 2: 27 视角沉浸漫游（空间箭头穿行 + 细节缩放 + 自动导览）
 * Mode 3: 立体户型沙盘（剖面鸟瞰 + 空间亮点标注 + 一键直达实景）
 * Mode 4: 空间实景画廊（27 张全屋实景精选 + 全屏大图浏览）
 * Drawer: 入住准备与采购清单（可勾选、自定义价格与物件、实时汇总总价、自动本地保存）
 * ============================================================================ */
(function () {
  const BUNDLE = window.__SHOWROOM_BUNDLE__ || null;
  const IS_LOCAL_VIEWER = /\/showroom_3d_viewer\//.test(location.pathname || "");

  const CX = 2.05;
  const CZ = -4.29;
  const b2t = (bx, by, bz) => new THREE.Vector3(bx - CX, bz, -by - CZ);

  function cubeFaceUrl(room, face) {
    const k = `cube/${room}/${face}.jpg`;
    if (BUNDLE && BUNDLE.files && BUNDLE.files[k]) return BUNDLE.files[k];
    return IS_LOCAL_VIEWER ? `../v8_cube_vr/cube_6k/${room}/${face}.jpg` : `assets/cube/${room}/${face}.jpg`;
  }
  function stillUrl(id) {
    const k = `stills/${id}.jpg`;
    if (BUNDLE && BUNDLE.files && BUNDLE.files[k]) return BUNDLE.files[k];
    return IS_LOCAL_VIEWER ? `../v7_walkthrough_stills/hd/${id}.jpg` : `assets/stills/${id}.jpg`;
  }
  function glbUrl() {
    const k = "showroom.glb";
    if (BUNDLE && BUNDLE.files && BUNDLE.files[k]) return BUNDLE.files[k];
    return IS_LOCAL_VIEWER ? "../web_assets/lyj_1b1l_v6_baked.glb" : "assets/showroom.glb";
  }

  // 27 Flagship Interior Views across 6 Spaces
  const WALK_VIEWS = [
    // --- LIVING & DINING (6) ---
    {
      id: "01_living_from_kitchen", room: "living", roomName: "客厅餐厅", shortLabel: "客厅全景",
      title: "客厅全景 · 厨房门口视角",
      sub: "600mm 原装亮面地砖 · 凉感科技布沙发 · 可折叠 XPE 宝宝爬行垫",
      rx: 116.6, ry: 116.7, yawDeg: 202.6,
      hotspots: [
        { target: "02_living_tv_vitrine", label: "电视墙与茶玻柜", x: 18, y: 54, icon: "↙" },
        { target: "05_living_playmat_sofa", label: "亲子沙发区", x: 52, y: 66, icon: "↑" },
        { target: "03_living_dining_fridge", label: "餐厅与水吧", x: 84, y: 56, icon: "↘" },
        { target: "23_corridor_bedroom_hub", label: "前往主/次卧走廊", x: 70, y: 40, icon: "→" },
      ],
    },
    {
      id: "02_living_tv_vitrine", room: "living", roomName: "客厅餐厅", shortLabel: "电视展柜墙",
      title: "定制电视背景墙 + 铝框玻璃展柜",
      sub: "温润木格栅护墙板 · 35cm 超薄悬空电视柜 · 暖光茶玻展示柜与绿植",
      rx: 22.5, ry: 224.2, yawDeg: 35.3,
      hotspots: [
        { target: "14_kitchen_main_counter", label: "进入厨房玄关", x: 54, y: 52, icon: "↑" },
        { target: "03_living_dining_fridge", label: "转向餐厅水吧", x: 84, y: 64, icon: "→" },
        { target: "01_living_from_kitchen", label: "客厅全景", x: 20, y: 74, icon: "↺" },
      ],
    },
    {
      id: "03_living_dining_fridge", room: "living", roomName: "客厅餐厅", shortLabel: "餐厅水吧",
      title: "餐厅水吧区 + 嵌入式冰箱位",
      sub: "1.18m 实木餐桌 · 冲奶水吧发光餐边柜 · 66cm 朝南开门双门冰箱",
      rx: 78.2, ry: 221.4, yawDeg: 64.1,
      hotspots: [
        { target: "28_kitchen_look_to_living", label: "左侧进入厨房", x: 14, y: 54, icon: "↖" },
        { target: "23_corridor_bedroom_hub", label: "前往次卧走廊", x: 84, y: 62, icon: "→" },
        { target: "02_living_tv_vitrine", label: "看电视背景墙", x: 34, y: 74, icon: "←" },
      ],
    },
    {
      id: "04_living_from_corridor", room: "living", roomName: "客厅餐厅", shortLabel: "过道望客厅",
      title: "过道望向客厅与玄关门洞",
      sub: "119cm 宽敞无阻过道 · 开放采光视觉串联客餐厅与厨房",
      rx: 172.2, ry: 266.0, yawDeg: 315.8,
      hotspots: [
        { target: "02_living_tv_vitrine", label: "电视背景墙", x: 46, y: 58, icon: "↑" },
        { target: "16_kitchen_entry_tower", label: "进入玄关厨房", x: 70, y: 52, icon: "↗" },
        { target: "06_master_from_door", label: "左转进入主卧", x: 16, y: 60, icon: "←" },
        { target: "23_corridor_bedroom_hub", label: "转身望向次卧", x: 84, y: 76, icon: "↺" },
      ],
    },
    {
      id: "05_living_playmat_sofa", room: "living", roomName: "客厅餐厅", shortLabel: "亲子沙发",
      title: "亲子沙发与宝宝活动区特写",
      sub: "凉感防抓面料 · 143cm 宽敞亲子活动区 · 一擦即净可折叠爬行垫",
      rx: 107.9, ry: 125.4, yawDeg: 214.3,
      hotspots: [
        { target: "01_living_from_kitchen", label: "退后看客厅全景", x: 50, y: 80, icon: "↓" },
        { target: "02_living_tv_vitrine", label: "转身看电视墙", x: 18, y: 58, icon: "←" },
        { target: "23_corridor_bedroom_hub", label: "走入卧室走廊", x: 82, y: 54, icon: "→" },
      ],
    },
    {
      id: "23_corridor_bedroom_hub", room: "living", roomName: "客厅餐厅", shortLabel: "主次卧枢纽",
      title: "客卧十字枢纽 · 望向主卧与次卧书房",
      sub: "餐厅边柜与主次卧门洞自然衔接 · 采光直通次卧高架床书房",
      rx: 166.5, ry: 177.2, yawDeg: 185.5,
      hotspots: [
        { target: "11_second_from_door", label: "直行进入次卧书房", x: 48, y: 52, icon: "↑" },
        { target: "06_master_from_door", label: "右转进入主卧", x: 76, y: 48, icon: "↗" },
        { target: "04_living_from_corridor", label: "转身回望客厅", x: 22, y: 78, icon: "↺" },
      ],
    },

    // --- MASTER BEDROOM (4) ---
    {
      id: "06_master_from_door", room: "master", roomName: "主卧", shortLabel: "主卧全景",
      title: "主卧全景 · 1.5m 高脚排骨架床",
      sub: "离地 15cm 防潮通风 · 3只带轮防潮收纳箱 · 40cm 超薄推拉衣柜",
      rx: 107.0, ry: 256.9, yawDeg: 220.9,
      hotspots: [
        { target: "24_master_to_balcony_door", label: "走向南向阳台门", x: 30, y: 48, icon: "↑" },
        { target: "08_master_wardrobe_niche", label: "40cm超薄衣柜", x: 16, y: 68, icon: "↙" },
        { target: "07_master_from_balcony", label: "阳台侧回望主卧", x: 74, y: 66, icon: "↘" },
      ],
    },
    {
      id: "07_master_from_balcony", room: "master", roomName: "主卧", shortLabel: "主卧回望",
      title: "主卧回望 · 软包床头与采光窗",
      sub: "96cm 竖纹软包不挡室内采光窗 · 12cm 暖光床头置物台",
      rx: 25.4, ry: 352.9, yawDeg: 41.8,
      hotspots: [
        { target: "04_living_from_corridor", label: "走出主卧到客厅", x: 58, y: 54, icon: "↑" },
        { target: "08_master_wardrobe_niche", label: "近看衣柜发光格", x: 78, y: 52, icon: "→" },
        { target: "24_master_to_balcony_door", label: "转身看阳台门", x: 20, y: 76, icon: "↺" },
      ],
    },
    {
      id: "08_master_wardrobe_niche", room: "master", roomName: "主卧", shortLabel: "40cm薄衣柜",
      title: "40cm 超薄推拉衣柜 + 发光侧边格",
      sub: "严格控深不挡阳台门垛 · 侧边 30cm 开放暖光展示格方便随手置物",
      rx: 90.6, ry: 255.0, yawDeg: 160.6,
      hotspots: [
        { target: "24_master_to_balcony_door", label: "步向阳台推拉门", x: 64, y: 52, icon: "↑" },
        { target: "06_master_from_door", label: "退回主卧全景", x: 24, y: 72, icon: "←" },
        { target: "07_master_from_balcony", label: "回望床头软包", x: 82, y: 72, icon: "→" },
      ],
    },
    {
      id: "24_master_to_balcony_door", room: "master", roomName: "主卧", shortLabel: "望阳台门",
      title: "主卧望南向阳台推拉门",
      sub: "双层白纱与暖咖遮光帘 · 柔和日光与阳台洗烘动线一目了然",
      rx: 84.9, ry: 262.6, yawDeg: 189.2,
      hotspots: [
        { target: "25_balcony_view_outside", label: "推门步入南向阳台", x: 48, y: 52, icon: "↑" },
        { target: "09_balcony_east_laundry", label: "左看东端洗烘机", x: 24, y: 66, icon: "↙" },
        { target: "07_master_from_balcony", label: "转身回望主卧", x: 80, y: 74, icon: "↺" },
      ],
    },

    // --- BALCONY (3) ---
    {
      id: "25_balcony_view_outside", room: "balcony", roomName: "南向阳台", shortLabel: "阳台全景",
      title: "南向阳台开阔山景与隐形防盗网",
      sub: "阳光绿意视野 · 不锈钢竖向隐形儿童安全防盗钢丝",
      rx: 70.5, ry: 370.2, yawDeg: 180.0,
      hotspots: [
        { target: "09_balcony_east_laundry", label: "左看东端洗烘机", x: 18, y: 62, icon: "←" },
        { target: "10_balcony_west_ac", label: "右看西端空调柜", x: 82, y: 62, icon: "→" },
        { target: "07_master_from_balcony", label: "转身返回主卧", x: 50, y: 80, icon: "↓" },
      ],
    },
    {
      id: "09_balcony_east_laundry", room: "balcony", roomName: "南向阳台", shortLabel: "东端洗烘区",
      title: "南向阳台东端 · 10kg 洗烘一体机",
      sub: "85cm 机身低于次卧小窗 · 轻松应对深圳回南天衣物烘干需求",
      rx: 35.9, ry: 375.9, yawDeg: 107.6,
      hotspots: [
        { target: "25_balcony_view_outside", label: "望向阳台外山景", x: 76, y: 48, icon: "→" },
        { target: "10_balcony_west_ac", label: "转身看西端空调柜", x: 20, y: 74, icon: "↺" },
        { target: "07_master_from_balcony", label: "返回主卧", x: 22, y: 50, icon: "↖" },
      ],
    },
    {
      id: "10_balcony_west_ac", room: "balcony", roomName: "南向阳台", shortLabel: "西端空调柜",
      title: "南向阳台西端 · 双外机下全铝矮柜",
      sub: "≤90cm 全铝防水百叶矮柜 · 抗风雨暴晒并预留充足散热空间",
      rx: 115.6, ry: 375.9, yawDeg: 256.0,
      hotspots: [
        { target: "25_balcony_view_outside", label: "望向阳台外山景", x: 24, y: 52, icon: "←" },
        { target: "09_balcony_east_laundry", label: "转身看东端洗烘区", x: 80, y: 74, icon: "↺" },
        { target: "07_master_from_balcony", label: "右转返回主卧", x: 80, y: 50, icon: "↗" },
      ],
    },

    // --- SECOND BEDROOM LOFT (5) ---
    {
      id: "11_second_from_door", room: "second", roomName: "次卧书房", shortLabel: "次卧全景",
      title: "次卧全景 · 1.42m 宽定制高架床书房",
      sub: "实木透气排骨架高架床 · 南窗 4 步抽屉储物梯柜（避柱设计）",
      rx: 169.4, ry: 290.5, yawDeg: 178.3,
      hotspots: [
        { target: "12_second_desk_study", label: "床下 1.78m 书桌", x: 30, y: 62, icon: "↙" },
        { target: "27_second_stairs_detail", label: "4步抽屉梯柜特写", x: 54, y: 54, icon: "↑" },
        { target: "13_second_upper_loft", label: "登上高架床上铺", x: 50, y: 24, icon: "⤴" },
        { target: "26_second_back_to_door", label: "转身回望门外客厅", x: 80, y: 76, icon: "↺" },
      ],
    },
    {
      id: "12_second_desk_study", room: "second", roomName: "次卧书房", shortLabel: "床下书桌",
      title: "床下 1.78m 居家办公书桌",
      sub: "150cm 床底净空 · 隐藏暖光灯带 · 69cm 舒适椅道与 25cm 西墙薄柜",
      rx: 151.1, ry: 303.0, yawDeg: 146.1,
      hotspots: [
        { target: "27_second_stairs_detail", label: "近看4步储物梯柜", x: 64, y: 52, icon: "↗" },
        { target: "13_second_upper_loft", label: "登上高架床上铺", x: 50, y: 22, icon: "⤴" },
        { target: "26_second_back_to_door", label: "转身回望门外餐厅", x: 20, y: 74, icon: "↺" },
      ],
    },
    {
      id: "27_second_stairs_detail", room: "second", roomName: "次卧书房", shortLabel: "4步梯柜",
      title: "南窗 4 步储物梯柜（避柱切口）",
      sub: "每步均为大容量抽屉箱 · 原木踏板防滑静音 · 贴合东南结构柱",
      rx: 159.8, ry: 344.2, yawDeg: 165.6,
      hotspots: [
        { target: "13_second_upper_loft", label: "沿梯登上高架床上铺", x: 46, y: 28, icon: "⤴" },
        { target: "12_second_desk_study", label: "回到床下书桌", x: 22, y: 66, icon: "←" },
        { target: "26_second_back_to_door", label: "转身望向门口餐厅", x: 80, y: 74, icon: "↺" },
      ],
    },
    {
      id: "13_second_upper_loft", room: "second", roomName: "次卧书房", shortLabel: "高架上铺",
      title: "高架上铺睡眠区 · 98cm 舒展坐高",
      sub: "8cm 3D 透气薄床垫 · 实木护栏 · 南窗隔热遮光蜂巢帘",
      rx: 170.3, ry: 301.0, yawDeg: 178.3,
      hotspots: [
        { target: "27_second_stairs_detail", label: "下梯到储物梯柜", x: 50, y: 76, icon: "↓" },
        { target: "12_second_desk_study", label: "切至床下办公书桌", x: 22, y: 66, icon: "↙" },
        { target: "11_second_from_door", label: "返回次卧门口全景", x: 80, y: 66, icon: "↘" },
      ],
    },
    {
      id: "26_second_back_to_door", room: "second", roomName: "次卧书房", shortLabel: "回望门外",
      title: "次卧床下回望门外 · 串联餐厅与玄关",
      sub: "实木排骨条顶棚配合柔和线性暖光 · 抬头即见温馨餐桌与客餐厅",
      rx: 169.4, ry: 381.2, yawDeg: 358.8,
      hotspots: [
        { target: "04_living_from_corridor", label: "走出次卧回到客厅", x: 46, y: 56, icon: "↑" },
        { target: "12_second_desk_study", label: "右看办公书桌", x: 78, y: 62, icon: "→" },
        { target: "27_second_stairs_detail", label: "转身看4步梯柜", x: 20, y: 76, icon: "↺" },
      ],
    },

    // --- KITCHEN & ENTRY (6) ---
    {
      id: "22_entry_door_welcome", room: "kitchen", roomName: "厨房玄关", shortLabel: "入户第一眼",
      title: "入户第一视角 · 玄关望向全屋客餐厅",
      sub: "推门动线清晰：左厨房备餐、右玄关发光家电塔、直通阳光客厅",
      rx: 133.8, ry: 28.4, yawDeg: 182.6,
      hotspots: [
        { target: "01_living_from_kitchen", label: "直行步入客厅", x: 54, y: 52, icon: "↑" },
        { target: "14_kitchen_main_counter", label: "左看厨房主台面", x: 18, y: 62, icon: "←" },
        { target: "16_kitchen_entry_tower", label: "右看发光家电塔", x: 82, y: 60, icon: "→" },
        { target: "29_kitchen_to_bath_door", label: "查看卫生间入口", x: 74, y: 40, icon: "↗" },
      ],
    },
    {
      id: "14_kitchen_main_counter", room: "kitchen", roomName: "厨房玄关", shortLabel: "主台面洗碗机",
      title: "1.50m 厨房主台面 · 嵌入式洗碗机",
      sub: "左 72cm 嵌 8–10 套热风洗碗机 · 12cm 304 调料拉篮 · 燃气表百叶盒",
      rx: 112.7, ry: 68.7, yawDeg: 77.5,
      hotspots: [
        { target: "15_kitchen_13l_heater", label: "右转看 13L 热水器", x: 82, y: 52, icon: "→" },
        { target: "16_kitchen_entry_tower", label: "转身看对面家电塔", x: 20, y: 74, icon: "↺" },
        { target: "28_kitchen_look_to_living", label: "望向客厅通道", x: 80, y: 74, icon: "↘" },
      ],
    },
    {
      id: "15_kitchen_13l_heater", room: "kitchen", roomName: "厨房玄关", shortLabel: "13L平衡式",
      title: "右墙安全位 · 13L 平衡式燃气热水器",
      sub: "同轴烟管直排外墙 · 安装高度精准避让下方双插座",
      rx: 124.2, ry: 32.2, yawDeg: 148.4,
      hotspots: [
        { target: "01_living_from_kitchen", label: "步入客厅餐厅", x: 76, y: 58, icon: "→" },
        { target: "14_kitchen_main_counter", label: "左看主台面洗碗机", x: 20, y: 66, icon: "←" },
        { target: "22_entry_door_welcome", label: "退回入户视角", x: 48, y: 78, icon: "↓" },
      ],
    },
    {
      id: "16_kitchen_entry_tower", room: "kitchen", roomName: "厨房玄关", shortLabel: "玄关家电塔",
      title: "对面凹槽 · 34cm 发光玄关小家电塔",
      sub: "底部悬空拖鞋灯带 · 腰部微波炉与电饭煲区 · 入户左侧完全留空",
      rx: 161.7, ry: 61.0, yawDeg: 286.6,
      hotspots: [
        { target: "29_kitchen_to_bath_door", label: "左转看卫生间门", x: 18, y: 58, icon: "←" },
        { target: "22_entry_door_welcome", label: "入户全景视角", x: 76, y: 64, icon: "→" },
        { target: "14_kitchen_main_counter", label: "转身看主台面", x: 50, y: 80, icon: "↺" },
      ],
    },
    {
      id: "28_kitchen_look_to_living", room: "kitchen", roomName: "厨房玄关", shortLabel: "厨望客厅",
      title: "厨房通道直望客厅沙发区",
      sub: "原木门套与通铺米白地砖自然过渡 · 做饭时随时照看客厅宝宝",
      rx: 131.0, ry: 47.6, yawDeg: 187.4,
      hotspots: [
        { target: "01_living_from_kitchen", label: "向前步入客厅", x: 52, y: 54, icon: "↑" },
        { target: "29_kitchen_to_bath_door", label: "右转看卫生间入口", x: 82, y: 58, icon: "→" },
        { target: "22_entry_door_welcome", label: "后退至入户门口", x: 20, y: 76, icon: "↓" },
      ],
    },
    {
      id: "29_kitchen_to_bath_door", room: "kitchen", roomName: "厨房玄关", shortLabel: "望卫浴门",
      title: "厨房望向长虹玻璃卫浴门与家电塔",
      sub: "长虹玻璃移门隔绝水汽不占通道 · 右侧紧邻玄关小家电收纳区",
      rx: 141.5, ry: 75.4, yawDeg: 263.5,
      hotspots: [
        { target: "17_bath_vanity_shower", label: "推门进入卫生间", x: 56, y: 52, icon: "↑" },
        { target: "01_living_from_kitchen", label: "左转步入客厅", x: 18, y: 58, icon: "←" },
        { target: "16_kitchen_entry_tower", label: "近看玄关家电塔", x: 82, y: 62, icon: "→" },
      ],
    },

    // --- BATHROOM (3) ---
    {
      id: "17_bath_vanity_shower", room: "bathroom", roomName: "卫生间", shortLabel: "悬空浴室柜",
      title: "Z型卫生间 · 55×43cm 全铝悬空浴室柜",
      sub: "贴合东南凹槽离地 34cm 避开总阀 · 搭配上下发光无框 LED 镜柜",
      rx: 52.2, ry: 56.2, yawDeg: 163.5,
      hotspots: [
        { target: "18_bath_toilet_fan", label: "转身看马桶与换气扇", x: 22, y: 72, icon: "↺" },
        { target: "30_bath_shower_and_door", label: "退后看花洒与镜柜", x: 78, y: 62, icon: "↘" },
        { target: "29_kitchen_to_bath_door", label: "走出卫生间", x: 20, y: 46, icon: "↖" },
      ],
    },
    {
      id: "18_bath_toilet_fan", room: "bathroom", roomName: "卫生间", shortLabel: "马桶换气扇",
      title: "西北马桶槽 + 窗式直排换气扇",
      sub: "64cm 无水箱智能马桶 · 全铝防潮吊柜 · 免打孔太空铝双杆毛巾架",
      rx: 52.2, ry: 78.3, yawDeg: 357.3,
      hotspots: [
        { target: "30_bath_shower_and_door", label: "转身回望浴室柜花洒", x: 50, y: 78, icon: "↺" },
        { target: "17_bath_vanity_shower", label: "近看全铝悬空柜", x: 24, y: 62, icon: "←" },
        { target: "29_kitchen_to_bath_door", label: "返回厨房玄关", x: 80, y: 58, icon: "→" },
      ],
    },
    {
      id: "30_bath_shower_and_door", room: "bathroom", roomName: "卫生间", shortLabel: "花洒与镜柜",
      title: "卫生间回望 · 枪灰花洒与发光镜柜",
      sub: "暖米洞石墙砖与深咖马赛克腰线 · 淋浴区与洗手台干湿分区清晰",
      rx: 55.1, ry: 33.2, yawDeg: 179.2,
      hotspots: [
        { target: "17_bath_vanity_shower", label: "近看悬空浴室柜", x: 36, y: 56, icon: "↑" },
        { target: "18_bath_toilet_fan", label: "转身看马桶与高窗扇", x: 78, y: 76, icon: "↺" },
        { target: "29_kitchen_to_bath_door", label: "返回厨房玄关", x: 18, y: 74, icon: "↙" },
      ],
    },
  ];

  const GALLERY_ITEMS = WALK_VIEWS;
  const WALK_BY_ID = Object.fromEntries(WALK_VIEWS.map(v => [v.id, v]));
  const ROOM_DEFAULT_VIEW = {
    living:   "01_living_from_kitchen",
    master:   "06_master_from_door",
    second:   "11_second_from_door",
    kitchen:  "22_entry_door_welcome",
    bathroom: "17_bath_vanity_shower",
    balcony:  "25_balcony_view_outside",
  };

  // 3D Dollhouse Camera Presets
  const CAM_PRESETS = {
    birdseye: { pos: b2t(-3.2, -1.8, 6.2), tgt: b2t(2.05, 4.25, 0.65), cutaway: true },
    topdown:  { pos: b2t(2.05, 4.24, 9.8), tgt: b2t(2.05, 4.25, 0.00), cutaway: true },
    living:   { pos: b2t(0.55, 4.15, 2.55),tgt: b2t(2.35, 5.75, 0.95), cutaway: true },
    master:   { pos: b2t(2.10, 1.35, 2.75),tgt: b2t(1.05, 2.75, 0.72), cutaway: true },
    second:   { pos: b2t(5.15, -0.55, 3.55),tgt: b2t(3.38, 1.35, 1.02), cutaway: true },
    kitchen:  { pos: b2t(1.35, 6.45, 2.75),tgt: b2t(2.75, 7.60, 0.92), cutaway: true },
    bathroom: { pos: b2t(1.75, 6.55, 2.85),tgt: b2t(0.95, 7.60, 0.88), cutaway: true },
    balcony:  { pos: b2t(1.25, -1.65, 2.25),tgt: b2t(1.25, 0.65, 0.85), cutaway: true },
  };

  // 3D Dollhouse Hotspots
  const HOTSPOTS_3D = [
    { id: "hs_tv",   pos: b2t(1.10, 6.25, 1.35), label: "电视墙+茶玻展柜", tag: "客厅全屋定制", walkId: "02_living_tv_vitrine", panoId: "living",
      title: "35cm 超薄电视柜 + 铝框茶玻展示柜",
      desc: "格栅护墙板配合 3000K 隐藏线性灯带，巧藏原有墙面线路，左侧增设 45cm 通顶茶玻收纳展柜，大幅提升客厅质感与收纳力。" },
    { id: "hs_mast", pos: b2t(2.25, 2.15, 1.35), label: "40cm薄衣柜+发光格", tag: "主卧精准控尺", walkId: "06_master_from_door", panoId: "master",
      title: "40cm 超薄推拉衣柜（严避阳台门垛）",
      desc: "实测阳台门东墙垛仅 42cm 含开关，衣柜控深 40cm 并配纵向抽拉挂衣杆，北端 30cm 做暖光开放格，床边保留 54cm 舒适走道。" },
    { id: "hs_loft", pos: b2t(3.40, 1.40, 1.65), label: "高架床书房", tag: "1.42m 极窄空间妙改", walkId: "11_second_from_door", panoId: "second_loft",
      title: "定制透气实木高架床 + 4 步抽屉梯柜",
      desc: "上铺搭配 8cm 3D 薄垫保证 98cm 舒展坐高；南窗 4 步储物梯柜巧妙避让东南结构柱；床下设 1.78m 办公书桌与 25cm 侧墙薄柜。" },
    { id: "hs_kit",  pos: b2t(3.15, 7.55, 1.15), label: "13L平衡式+洗碗机", tag: "厨房安全实用", walkId: "14_kitchen_main_counter", panoId: "kitchen",
      title: "13L 平衡式热水器 + 嵌入式洗碗机",
      desc: "选用紧凑型平衡式燃气热水器（避让下方双插座）；左侧 72cm 地柜内嵌 8–10 套热风洗碗机与 12cm 304 调料拉篮。" },
    { id: "hs_bath", pos: b2t(0.75, 8.15, 1.25), label: "Z型防潮卫浴", tag: "湿区防霉升级", walkId: "17_bath_vanity_shower", panoId: "bathroom",
      title: "全铝悬空浴室柜 + 防霉浴帘分区",
      desc: "东南凹槽配 55×43cm 全铝悬空柜（底高 34cm 避开总阀）；西北马桶吊柜不挡高窗直排换气扇；免打孔太空铝毛巾架退租无痕。" },
    { id: "hs_balc", pos: b2t(1.25, 0.55, 0.85), label: "洗烘+全铝矮柜", tag: "深圳回南天必备", walkId: "25_balcony_view_outside", panoId: "balcony",
      title: "东端 10kg 洗烘一体 + 西端全铝防水矮柜",
      desc: "东端 85cm 洗烘一体机低于次卧小窗，彻底解决回南天晾晒难题；西端空调外机下方放 ≤90cm 全铝防水百叶矮柜，抗风抗晒。" },
  ];

  // 360° VR Room Definitions
  const PANO_ROOMS = {
    living: {
      name: "客厅与餐厅",
      walkRoom: "living",
      initLon: 24, initLat: -6,
      radar: { x: 99, y: 172, baseDeg: 180 },
      links: [
        { target: "master",      label: "进入主卧 →",      yaw: -50, pitch: -8 },
        { target: "second_loft", label: "进入次卧书房 →",  yaw: -74, pitch: -6 },
        { target: "kitchen",     label: "进入厨房玄关 →",  yaw: 158, pitch: -6 },
      ],
    },
    master: {
      name: "主卧 · 亲子卧室",
      walkRoom: "master",
      initLon: 155, initLat: -6,
      radar: { x: 83, y: 300, baseDeg: 270 },
      links: [
        { target: "balcony", label: "前往南向阳台 →", yaw: -90, pitch: -6 },
        { target: "living",  label: "返回客厅餐厅 →", yaw: 138, pitch: -6 },
      ],
    },
    second_loft: {
      name: "次卧 · 高架床书房",
      walkRoom: "second",
      initLon: 180, initLat: -6,
      radar: { x: 170, y: 343, baseDeg: 180 },
      links: [
        { target: "living", label: "返回客厅过道 →", yaw: 180, pitch: -4 },
      ],
    },
    kitchen: {
      name: "厨房与入户玄关",
      walkRoom: "kitchen",
      initLon: 175, initLat: -8,
      radar: { x: 129, y: 60, baseDeg: 90 },
      links: [
        { target: "living",   label: "返回客厅餐厅 →", yaw: 105, pitch: -8 },
        { target: "bathroom", label: "进入卫生间 →",   yaw: 176, pitch: -8 },
      ],
    },
    bathroom: {
      name: "Z型双管井卫生间",
      walkRoom: "bathroom",
      initLon: 12, initLat: -8,
      radar: { x: 54, y: 66, baseDeg: 0 },
      links: [
        { target: "kitchen", label: "返回厨房玄关 →", yaw: 92, pitch: -8 },
      ],
    },
    balcony: {
      name: "南向生活阳台",
      walkRoom: "balcony",
      initLon: 180, initLat: -4,
      radar: { x: 70, y: 390, baseDeg: 180 },
      links: [
        { target: "master", label: "返回主卧 →", yaw: 180, pitch: -6 },
      ],
    },
  };

  // Global State
  let activeMode = "pano";
  let currentPanoId = "living";
  let panoAutoSpin = false;
  let currentWalkId = "01_living_from_kitchen";
  let wtShowHotspots = true;
  let wtZoom = 1.0;
  let wtPanX = 0;
  let wtPanY = 0;
  let wtAutoTimer = null;
  let galleryRoom = "all";

  // ============================================================================
  // MODE 1 (HERO): 360° SEAMLESS CUBEMAP VR
  // ============================================================================
  const canvasPano = document.getElementById("canvasPano");
  const rendererPano = new THREE.WebGLRenderer({ canvas: canvasPano, antialias: true, powerPreference: "high-performance" });
  rendererPano.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  rendererPano.setSize(window.innerWidth, window.innerHeight);
  rendererPano.outputEncoding = THREE.sRGBEncoding;

  const scenePano = new THREE.Scene();
  const camPano = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 100);
  camPano.position.set(0, 0, 0);

  const CUBE_FACES = ["px", "nx", "py", "ny", "pz", "nz"];
  const cubeGeo = new THREE.BoxGeometry(40, 40, 40);
  const cubeMats = CUBE_FACES.map(() => new THREE.MeshBasicMaterial({ color: 0xFFFFFF, side: THREE.BackSide, depthWrite: false }));
  const panoCube = new THREE.Mesh(cubeGeo, cubeMats);
  panoCube.rotation.y = Math.PI;
  panoCube.visible = false;
  scenePano.add(panoCube);

  let panoLoadedOnce = false;
  let panoLon = 24, panoLat = -6, panoTargetLon = 24, panoTargetLat = -6;
  let panoDragging = false, px0 = 0, py0 = 0, lon0 = 0, lat0 = 0;
  const texLoader = new THREE.TextureLoader();
  const panoMaxAniso = Math.min(16, rendererPano.capabilities.getMaxAnisotropy ? rendererPano.capabilities.getMaxAnisotropy() : 4);
  const cubeCache = {};
  const panoHsContainer = document.getElementById("hotspotsPano");
  let currentPanoLinks = [];

  function configureSharpCubeTex(t) {
    t.encoding = THREE.sRGBEncoding;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.anisotropy = panoMaxAniso;
    t.wrapS = THREE.ClampToEdgeWrapping;
    t.wrapT = THREE.ClampToEdgeWrapping;
    t.needsUpdate = true;
    return t;
  }

  function applyCubeFaces(textures) {
    for (let i = 0; i < 6; i++) {
      cubeMats[i].map = textures[i];
      cubeMats[i].needsUpdate = true;
    }
    panoCube.visible = true;
    panoLoadedOnce = true;
    window.__panoReady = true;
  }

  function loadPano(roomId) {
    const room = PANO_ROOMS[roomId];
    if (!room) return;
    currentPanoId = roomId;
    document.getElementById("panoRoomName").textContent = `${room.name} · 360° 实景环绕`;
    document.querySelectorAll("#dockPano .dock-chip").forEach(b => b.classList.toggle("active", b.dataset.pano === roomId));
    document.querySelectorAll("#panoRadarSvg .radar-pin").forEach(c => {
      c.setAttribute("fill", c.dataset.pano === roomId ? "#DAAE7A" : "#FFFFFF");
      c.setAttribute("r", c.dataset.pano === roomId ? "6" : "4.5");
    });

    if (cubeCache[roomId]) {
      applyCubeFaces(cubeCache[roomId]);
    } else {
      window.__panoReady = false;
      let loaded = 0;
      const texArr = new Array(6);
      CUBE_FACES.forEach((face, idx) => {
        texLoader.load(
          cubeFaceUrl(roomId, face),
          (t) => {
            texArr[idx] = configureSharpCubeTex(t);
            loaded++;
            if (loaded === 6) {
              cubeCache[roomId] = texArr;
              if (currentPanoId === roomId) {
                applyCubeFaces(texArr);
              }
            }
          }
        );
      });
    }

    const initLon = typeof room.initLon === "number" ? room.initLon : 180;
    const initLat = typeof room.initLat === "number" ? room.initLat : -4;
    panoLon = initLon; panoTargetLon = initLon; panoLat = initLat; panoTargetLat = initLat;
    rebuildPanoHotspots(room);
    updatePanoRadar();
  }

  function rebuildPanoHotspots(room) {
    panoHsContainer.innerHTML = "";
    currentPanoLinks = (room.links || []).map(lk => {
      const el = document.createElement("div");
      el.className = "pin-vr";
      el.textContent = lk.label;
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        loadPano(lk.target);
      });
      panoHsContainer.appendChild(el);
      const phi = THREE.MathUtils.degToRad(90 - lk.pitch);
      const theta = THREE.MathUtils.degToRad(180 + lk.yaw);
      const pos = new THREE.Vector3(
        10 * Math.sin(phi) * Math.cos(theta),
        10 * Math.cos(phi),
        10 * Math.sin(phi) * Math.sin(theta)
      );
      return { el, pos };
    });
  }

  function updatePanoRadar() {
    const room = PANO_ROOMS[currentPanoId];
    if (!room) return;
    const cone = document.getElementById("radarConeGroup");
    const deg = room.radar.baseDeg + (panoLon - 180);
    cone.setAttribute("transform", `translate(${room.radar.x}, ${room.radar.y}) rotate(${deg.toFixed(1)})`);
  }

  const _panoCamDir = new THREE.Vector3();
  const _panoProj = new THREE.Vector3();
  function updatePanoHotspots() {
    if (activeMode !== "pano") {
      panoHsContainer.style.display = "none";
      return;
    }
    panoHsContainer.style.display = "block";
    camPano.getWorldDirection(_panoCamDir);
    const w = window.innerWidth, h = window.innerHeight;
    currentPanoLinks.forEach(({ el, pos }) => {
      if (_panoCamDir.dot(pos) <= 0.15) {
        el.style.display = "none";
        return;
      }
      _panoProj.copy(pos).project(camPano);
      if (_panoProj.z > 1 || _panoProj.z < -1 || _panoProj.x < -1.05 || _panoProj.x > 1.05 || _panoProj.y < -1.05 || _panoProj.y > 1.05) {
        el.style.display = "none";
      } else {
        el.style.display = "flex";
        el.style.left = ((_panoProj.x * 0.5 + 0.5) * w) + "px";
        el.style.top = ((-_panoProj.y * 0.5 + 0.5) * h) + "px";
      }
    });
  }

  canvasPano.addEventListener("pointerdown", (e) => {
    panoDragging = true;
    panoAutoSpin = false;
    document.getElementById("btnPanoAuto").classList.remove("active");
    px0 = e.clientX; py0 = e.clientY;
    lon0 = panoTargetLon; lat0 = panoTargetLat;
  });
  window.addEventListener("pointermove", (e) => {
    if (!panoDragging || activeMode !== "pano") return;
    panoTargetLon = lon0 + (px0 - e.clientX) * 0.22;
    panoTargetLat = Math.max(-78, Math.min(78, lat0 + (e.clientY - py0) * 0.22));
  });
  window.addEventListener("pointerup", () => { panoDragging = false; });
  canvasPano.addEventListener("wheel", (e) => {
    if (activeMode !== "pano") return;
    e.preventDefault();
    camPano.fov = Math.max(38, Math.min(92, camPano.fov + e.deltaY * 0.04));
    camPano.updateProjectionMatrix();
  }, { passive: false });

  document.getElementById("btnPanoAuto").onclick = () => {
    panoAutoSpin = !panoAutoSpin;
    document.getElementById("btnPanoAuto").classList.toggle("active", panoAutoSpin);
  };
  document.getElementById("btnPanoToWalk").onclick = () => {
    const room = PANO_ROOMS[currentPanoId];
    const targetRoom = room ? room.walkRoom : "living";
    switchMode("walkthrough");
    loadWalkView(ROOM_DEFAULT_VIEW[targetRoom] || "01_living_from_kitchen");
  };
  document.querySelectorAll("#dockPano .dock-chip").forEach(b => b.addEventListener("click", () => loadPano(b.dataset.pano)));
  document.querySelectorAll("#panoRadarSvg .radar-room, #panoRadarSvg .radar-pin").forEach(el => {
    el.addEventListener("click", () => loadPano(el.dataset.pano));
  });

  // ============================================================================
  // MODE 2: 27-VIEWPOINT PHOTO WALKTHROUGH (PURE PHOTOREALISTIC)
  // ============================================================================
  const wtStage = document.getElementById("wtStage");
  const wtBackdrop = document.getElementById("wtBackdrop");
  const wtImgPhoto = document.getElementById("wtImgPhoto");
  const wtHotspotsEl = document.getElementById("wtHotspots");
  const wtFilmstripEl = document.getElementById("wtFilmstrip");
  const wtRadarPinsEl = document.getElementById("wtRadarPins");
  const wtRadarConeEl = document.getElementById("wtRadarCone");

  const SVG_NS = "http://www.w3.org/2000/svg";
  const radarPinNodes = {};
  WALK_VIEWS.forEach((v, idx) => {
    const c = document.createElementNS(SVG_NS, "circle");
    c.setAttribute("class", "wt-radar-pin");
    c.setAttribute("cx", String(v.rx));
    c.setAttribute("cy", String(v.ry));
    c.setAttribute("r", "4.0");
    c.setAttribute("fill", "#FFFFFF");
    c.setAttribute("stroke", "#11151D");
    c.setAttribute("stroke-width", "1.4");
    c.dataset.viewId = v.id;
    const t = document.createElementNS(SVG_NS, "title");
    t.textContent = `${idx + 1}. ${v.roomName} · ${v.shortLabel}`;
    c.appendChild(t);
    c.addEventListener("click", (e) => {
      e.stopPropagation();
      stopAutoTour();
      loadWalkView(v.id);
    });
    wtRadarPinsEl.appendChild(c);
    radarPinNodes[v.id] = c;
  });

  function applyWtTransform() {
    const maxOffset = Math.max(0, (wtZoom - 1) * 44);
    wtPanX = Math.max(-maxOffset, Math.min(maxOffset, wtPanX));
    wtPanY = Math.max(-maxOffset, Math.min(maxOffset, wtPanY));
    wtImgPhoto.style.transform = `translate(${wtPanX.toFixed(2)}%, ${wtPanY.toFixed(2)}%) scale(${wtZoom.toFixed(2)})`;
    wtStage.classList.toggle("zoomed", wtZoom > 1.02);
    document.getElementById("btnWtZoomIn").textContent = `🔍 放大细节 (${wtZoom.toFixed(1)}×)`;
    document.getElementById("btnWtZoomReset").style.display = wtZoom > 1.02 ? "flex" : "none";
  }

  function resetWtZoom() {
    wtZoom = 1.0; wtPanX = 0; wtPanY = 0;
    applyWtTransform();
  }

  function renderWtHotspots(view) {
    wtHotspotsEl.innerHTML = "";
    if (!wtShowHotspots) return;
    (view.hotspots || []).forEach((hs) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wt-hotspot";
      btn.style.left = hs.x + "%";
      btn.style.top = hs.y + "%";
      btn.innerHTML = `<span class="wt-hs-arrow">${hs.icon || "→"}</span><span>${hs.label}</span>`;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        stopAutoTour();
        loadWalkView(hs.target);
      });
      wtHotspotsEl.appendChild(btn);
    });
  }

  function renderWtFilmstrip(roomId, activeId) {
    const roomViews = WALK_VIEWS.filter(v => v.room === roomId);
    wtFilmstripEl.innerHTML = "";
    roomViews.forEach((v) => {
      const chip = document.createElement("div");
      chip.className = "wt-thumb-chip" + (v.id === activeId ? " active" : "");
      chip.innerHTML = `<img src="${stillUrl(v.id)}" loading="lazy" alt="${v.shortLabel}" /><div class="wt-thumb-label">${v.shortLabel}</div>`;
      chip.addEventListener("click", () => {
        stopAutoTour();
        loadWalkView(v.id);
      });
      wtFilmstripEl.appendChild(chip);
    });
  }

  function preloadAdjacent(view) {
    const targets = (view.hotspots || []).map(h => h.target);
    const idx = WALK_VIEWS.findIndex(v => v.id === view.id);
    if (idx >= 0) targets.push(WALK_VIEWS[(idx + 1) % WALK_VIEWS.length].id);
    new Set(targets).forEach(tid => {
      const im = new Image();
      im.src = stillUrl(tid);
    });
  }

  function loadWalkView(viewId) {
    const view = WALK_BY_ID[viewId] || WALK_VIEWS[0];
    if (!view) return;
    currentWalkId = view.id;
    resetWtZoom();

    const photoUrl = stillUrl(view.id);
    wtStage.classList.add("fading");
    wtImgPhoto.src = photoUrl;
    wtBackdrop.src = photoUrl;
    requestAnimationFrame(() => setTimeout(() => wtStage.classList.remove("fading"), 50));

    const idx = WALK_VIEWS.findIndex(v => v.id === view.id) + 1;
    document.getElementById("wtViewTitle").textContent = `[${idx}/27] ${view.title}`;
    document.getElementById("wtViewSub").textContent = view.sub;

    document.querySelectorAll("#dockWtRooms .dock-chip").forEach(b => {
      b.classList.toggle("active", b.dataset.wtRoom === view.room);
    });

    renderWtFilmstrip(view.room, view.id);
    renderWtHotspots(view);

    wtRadarConeEl.setAttribute("transform", `translate(${view.rx}, ${view.ry}) rotate(${view.yawDeg})`);
    WALK_VIEWS.forEach(v => {
      const pin = radarPinNodes[v.id];
      if (!pin) return;
      if (v.id === view.id) {
        pin.setAttribute("r", "5.8"); pin.setAttribute("fill", "#DAAE7A");
      } else if (v.room === view.room) {
        pin.setAttribute("r", "4.4"); pin.setAttribute("fill", "#F8FAFC");
      } else {
        pin.setAttribute("r", "3.4"); pin.setAttribute("fill", "rgba(203, 213, 225, 0.72)");
      }
    });

    preloadAdjacent(view);
  }

  function stepWalkView(delta) {
    const idx = WALK_VIEWS.findIndex(v => v.id === currentWalkId);
    const next = WALK_VIEWS[(idx + delta + WALK_VIEWS.length) % WALK_VIEWS.length];
    loadWalkView(next.id);
  }

  function stopAutoTour() {
    if (wtAutoTimer) {
      clearInterval(wtAutoTimer);
      wtAutoTimer = null;
      document.getElementById("btnWtAutoTour").classList.remove("active");
      document.getElementById("btnWtAutoTour").textContent = "▶️ 自动全屋导览";
    }
  }

  let wtPanDragging = false, wtDragX0 = 0, wtDragY0 = 0, wtPanX0 = 0, wtPanY0 = 0;
  wtStage.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".wt-hotspot")) return;
    if (wtZoom > 1.02) {
      wtPanDragging = true;
      wtStage.classList.add("dragging");
      wtDragX0 = e.clientX; wtDragY0 = e.clientY;
      wtPanX0 = wtPanX; wtPanY0 = wtPanY;
    }
  });
  window.addEventListener("pointermove", (e) => {
    if (!wtPanDragging) return;
    const r = wtStage.getBoundingClientRect();
    wtPanX = wtPanX0 + ((e.clientX - wtDragX0) / r.width) * 100;
    wtPanY = wtPanY0 + ((e.clientY - wtDragY0) / r.height) * 100;
    applyWtTransform();
  });
  window.addEventListener("pointerup", () => {
    wtPanDragging = false;
    wtStage.classList.remove("dragging");
  });

  wtStage.addEventListener("wheel", (e) => {
    if (activeMode !== "walkthrough") return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    wtZoom = Math.max(1.0, Math.min(2.6, wtZoom + delta));
    if (wtZoom <= 1.02) { wtZoom = 1.0; wtPanX = 0; wtPanY = 0; }
    applyWtTransform();
  }, { passive: false });

  document.getElementById("btnWtHotspots").onclick = () => {
    wtShowHotspots = !wtShowHotspots;
    document.getElementById("btnWtHotspots").classList.toggle("active", wtShowHotspots);
    renderWtHotspots(WALK_BY_ID[currentWalkId]);
  };
  document.getElementById("btnWtZoomIn").onclick = () => {
    if (wtZoom < 1.5) wtZoom = 1.75;
    else if (wtZoom < 2.2) wtZoom = 2.4;
    else { wtZoom = 1.0; wtPanX = 0; wtPanY = 0; }
    applyWtTransform();
  };
  document.getElementById("btnWtZoomReset").onclick = resetWtZoom;
  document.getElementById("btnWtAutoTour").onclick = () => {
    if (wtAutoTimer) {
      stopAutoTour();
    } else {
      document.getElementById("btnWtAutoTour").classList.add("active");
      document.getElementById("btnWtAutoTour").textContent = "⏸️ 暂停自动导览";
      wtAutoTimer = setInterval(() => stepWalkView(1), 4000);
    }
  };
  document.getElementById("btnWtPrev").onclick = () => { stopAutoTour(); stepWalkView(-1); };
  document.getElementById("btnWtNext").onclick = () => { stopAutoTour(); stepWalkView(1); };
  document.querySelectorAll("#dockWtRooms .dock-chip").forEach(b => {
    b.addEventListener("click", () => {
      stopAutoTour();
      loadWalkView(ROOM_DEFAULT_VIEW[b.dataset.wtRoom] || "01_living_from_kitchen");
    });
  });
  document.querySelectorAll("#wtRadarSvg .radar-room").forEach(el => {
    el.addEventListener("click", () => {
      stopAutoTour();
      loadWalkView(ROOM_DEFAULT_VIEW[el.dataset.room] || "01_living_from_kitchen");
    });
  });

  // ============================================================================
  // MODE 3: INTERACTIVE 3D DOLLHOUSE (LAZY-LOADED FOR FAST FIRST PAINT)
  // ============================================================================
  const canvas3d = document.getElementById("canvas3d");
  const renderer3d = new THREE.WebGLRenderer({ canvas: canvas3d, antialias: true, powerPreference: "high-performance" });
  renderer3d.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer3d.setSize(window.innerWidth, window.innerHeight);
  renderer3d.outputEncoding = THREE.sRGBEncoding;
  renderer3d.toneMapping = THREE.ACESFilmicToneMapping;
  renderer3d.toneMappingExposure = 1.08;
  renderer3d.shadowMap.enabled = true;
  renderer3d.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene3d = new THREE.Scene();
  scene3d.background = new THREE.Color(0x131722);
  scene3d.fog = new THREE.Fog(0x131722, 16, 36);

  const cam3d = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.05, 80);
  cam3d.position.copy(CAM_PRESETS.birdseye.pos);

  const controls3d = new THREE.OrbitControls(cam3d, canvas3d);
  controls3d.enableDamping = true;
  controls3d.dampingFactor = 0.07;
  controls3d.maxPolarAngle = Math.PI * 0.49;
  controls3d.minDistance = 1.1;
  controls3d.maxDistance = 18.0;
  controls3d.target.copy(CAM_PRESETS.birdseye.tgt);
  controls3d.autoRotate = false;
  controls3d.autoRotateSpeed = 0.85;

  const hemi = new THREE.HemisphereLight(0xFFF9F0, 0x3A4356, 0.95);
  scene3d.add(hemi);

  const sun = new THREE.DirectionalLight(0xFFF3E0, 1.35);
  sun.position.set(-4.5, 9.5, 6.0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 26;
  sun.shadow.camera.left = -7; sun.shadow.camera.right = 7;
  sun.shadow.camera.top = 7; sun.shadow.camera.bottom = -7;
  sun.shadow.bias = -0.0005;
  scene3d.add(sun);

  const fill = new THREE.DirectionalLight(0xC8DCFF, 0.45);
  fill.position.set(6, 5, -6);
  scene3d.add(fill);

  function buildShowroomEnvMap() {
    try {
      const pmrem = new THREE.PMREMGenerator(renderer3d);
      pmrem.compileEquirectangularShader();
      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0x283040);
      const makePanel = (color, w, h, x, y, z, rx, ry) => {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
        );
        m.position.set(x, y, z);
        m.rotation.set(rx, ry, 0);
        envScene.add(m);
      };
      makePanel(0xFFFDF8, 14, 14, 0, 8, 0, Math.PI / 2, 0);
      makePanel(0xDDEEFF, 10, 6, 0, 3, -9, 0, 0);
      makePanel(0xFFE3BD, 10, 4, 8, 2.5, 0, 0, -Math.PI / 2);
      makePanel(0xF5EFE6, 10, 4, -8, 2.5, 0, 0, Math.PI / 2);
      makePanel(0x2A2D34, 18, 18, 0, -4, 0, -Math.PI / 2, 0);
      const rt = pmrem.fromScene(envScene, 0.04);
      pmrem.dispose();
      return rt.texture;
    } catch (e) {
      return null;
    }
  }
  const envTex = buildShowroomEnvMap();
  if (envTex) scene3d.environment = envTex;

  const gridHelper = new THREE.GridHelper(18, 36, 0x2A3244, 0x1D2331);
  gridHelper.position.y = -0.06;
  scene3d.add(gridHelper);

  let modelRoot = null;
  let glbLoaded = false;
  let glbLoading = false;
  let isCutaway = true;
  let showHotspots3d = true;
  const namedGroups = {};

  function applyCutaway(cut) {
    isCutaway = cut;
    document.getElementById("btnCutaway").classList.toggle("active", cut);
    document.getElementById("btnCutaway").textContent = cut ? "✂️ 剖面俯瞰视角" : "🧱 完整屋顶实景";
    if (namedGroups.Group_Ceiling)    namedGroups.Group_Ceiling.visible = !cut;
    if (namedGroups.Group_UpperWalls) namedGroups.Group_UpperWalls.visible = !cut;
    if (namedGroups.Group_CutCaps)    namedGroups.Group_CutCaps.visible = cut;
  }

  let tween3d = null;
  function flyTo3d(presetKey) {
    const p = CAM_PRESETS[presetKey];
    if (!p) return;
    if (typeof p.cutaway === "boolean") applyCutaway(p.cutaway);
    tween3d = {
      t0: performance.now(), dur: 750,
      p0: cam3d.position.clone(), p1: p.pos.clone(),
      tStart: controls3d.target.clone(), tEnd: p.tgt.clone(),
    };
    document.querySelectorAll("#dock3d .dock-chip").forEach(b => b.classList.toggle("active", b.dataset.cam === presetKey));
  }

  const hs3dContainer = document.getElementById("hotspots3d");
  const hs3dEls = HOTSPOTS_3D.map(hs => {
    const el = document.createElement("div");
    el.className = "pin-3d";
    el.innerHTML = `<span class="pin-dot"></span><span>${hs.label}</span>`;
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openHotspotCard(hs);
    });
    hs3dContainer.appendChild(el);
    return { hs, el };
  });

  function openHotspotCard(hs) {
    const card = document.getElementById("hotspotCard");
    document.getElementById("hcTag").textContent = hs.tag;
    document.getElementById("hcTitle").textContent = hs.title;
    document.getElementById("hcDesc").textContent = hs.desc;
    document.getElementById("hcJumpPano").onclick = () => {
      card.classList.remove("open");
      switchMode("pano");
      loadPano(hs.panoId || "living");
    };
    document.getElementById("hcJumpWalk").onclick = () => {
      card.classList.remove("open");
      switchMode("walkthrough");
      loadWalkView(hs.walkId);
    };
    card.classList.add("open");
  }
  document.getElementById("hcClose").onclick = () => document.getElementById("hotspotCard").classList.remove("open");

  function updateHotspots3d() {
    if (activeMode !== "3d" || !showHotspots3d) {
      hs3dContainer.style.display = "none";
      return;
    }
    hs3dContainer.style.display = "block";
    const w = window.innerWidth, h = window.innerHeight;
    hs3dEls.forEach(({ hs, el }) => {
      const v = hs.pos.clone().project(cam3d);
      if (v.z > 1 || v.z < -1) {
        el.style.display = "none";
      } else {
        el.style.display = "flex";
        el.style.left = ((v.x * 0.5 + 0.5) * w) + "px";
        el.style.top = ((-v.y * 0.5 + 0.5) * h) + "px";
      }
    });
  }

  const gltfLoader = new THREE.GLTFLoader();
  const maxAniso = Math.min(8, renderer3d.capabilities.getMaxAnisotropy ? renderer3d.capabilities.getMaxAnisotropy() : 4);

  function onGlbReady(gltf) {
    modelRoot = gltf.scene;
    modelRoot.position.set(-CX, 0, -CZ);
    let hasBakedGI = false;
    modelRoot.traverse((obj) => {
      if (obj.name && obj.name.startsWith("Group_")) namedGroups[obj.name] = obj;
      if (obj.isMesh && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        let isBakedMesh = false;
        mats.forEach((m) => {
          m.side = THREE.DoubleSide;
          if (m.map) { m.map.anisotropy = maxAniso; m.map.needsUpdate = true; }
          if (m.emissiveMap) { m.emissiveMap.anisotropy = maxAniso; m.emissiveMap.needsUpdate = true; }
          if (m.name && m.name.startsWith("Mat_Atlas_")) {
            isBakedMesh = true; hasBakedGI = true;
            m.envMapIntensity = m.name.includes("FloorsWalls") ? 0.45 : 0.22;
            if (typeof m.emissiveIntensity === "number") m.emissiveIntensity = 0.68;
          } else {
            m.envMapIntensity = 0.78;
          }
        });
        obj.castShadow = !isBakedMesh;
        obj.receiveShadow = !isBakedMesh;
      }
    });
    if (hasBakedGI) {
      hemi.intensity = 0.24; sun.intensity = 0.34; fill.intensity = 0.14;
      renderer3d.toneMappingExposure = 0.94;
    }
    scene3d.add(modelRoot);
    applyCutaway(true);
    glbLoaded = true;
    glbLoading = false;
    const ld = document.getElementById("loader");
    ld.classList.add("hidden");
    ld.style.display = "none";
  }

  function loadShowroomGLB() {
    if (glbLoaded || glbLoading) return;
    glbLoading = true;
    const url = glbUrl();
    if (url.startsWith("data:")) {
      try {
        const b64 = url.split(",")[1];
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        gltfLoader.parse(bytes.buffer, "", onGlbReady, (err) => {
          console.error("Model parse error:", err);
          glbLoading = false;
          document.getElementById("loaderText").textContent = "立体沙盘加载失败";
        });
        return;
      } catch (e) {
        console.error("Model decode error:", e);
        glbLoading = false;
        return;
      }
    }
    gltfLoader.load(url, onGlbReady, undefined, (err) => {
      console.error("Model load error:", err);
      glbLoading = false;
      document.getElementById("loaderText").textContent = "立体沙盘加载失败，请刷新重试";
    });
  }

  // ============================================================================
  // MODE 4: PURE PHOTOREALISTIC GALLERY (27 SELECTED VIEWS) + CLEAN LIGHTBOX
  // ============================================================================
  let filteredItems = GALLERY_ITEMS;
  let lbIndex = 0;

  function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    filteredItems = galleryRoom === "all" ? GALLERY_ITEMS : GALLERY_ITEMS.filter(x => x.room === galleryRoom);
    grid.innerHTML = "";
    filteredItems.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "gal-card";
      card.innerHTML = `
        <div class="gal-thumb-wrap">
          <img class="gal-thumb" src="${stillUrl(item.id)}" loading="lazy" alt="${item.title}" />
          <span class="gal-badge">${item.roomName} · ${item.shortLabel}</span>
        </div>
        <div class="gal-meta">
          <div class="gal-title">${item.title}</div>
          <div class="gal-sub">${item.sub}</div>
        </div>
      `;
      card.addEventListener("click", () => openLightbox(idx));
      grid.appendChild(card);
    });
  }

  function openLightbox(idx) {
    lbIndex = (idx + filteredItems.length) % filteredItems.length;
    const item = filteredItems[lbIndex];
    document.getElementById("lbTitle").textContent = `${item.roomName} · ${item.title}`;
    document.getElementById("lbSub").textContent = item.sub;
    document.getElementById("lbCounter").textContent = `${lbIndex + 1} / ${filteredItems.length}`;
    document.getElementById("lbImgMain").src = stillUrl(item.id);
    document.getElementById("lightbox").classList.add("open");
  }

  document.getElementById("lbClose").onclick = () => document.getElementById("lightbox").classList.remove("open");
  document.getElementById("lbPrev").onclick = () => openLightbox(lbIndex - 1);
  document.getElementById("lbNext").onclick = () => openLightbox(lbIndex + 1);
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target === document.getElementById("lightbox")) {
      document.getElementById("lightbox").classList.remove("open");
    }
  });

  // ============================================================================
  // INTERACTIVE PREPARATION & SHOPPING CHECKLIST (LOCALSTORAGE + LIVE TOTALS)
  // ============================================================================
  const CL_STORAGE_KEY = "lyj_showroom_checklist_v1";
  const ROOM_ORDER = ["客厅餐厅", "主卧", "次卧书房", "厨房玄关", "卫生间", "南向阳台", "其他与安装"];

  const DEFAULT_CHECKLIST = [
    // 客厅餐厅 (6)
    { id: "c01", room: "客厅餐厅", name: "35cm 超薄悬空电视柜 + 木格栅背景墙", spec: "控深 350mm，含暖光隐藏灯带", checked: false, price: "" },
    { id: "c02", room: "客厅餐厅", name: "45cm 通顶铝框茶玻展示柜", spec: "宽 450mm，带 3000K 感应层板灯", checked: false, price: "" },
    { id: "c03", room: "客厅餐厅", name: "凉感科技布三人沙发 + 靠枕", spec: "耐抓防污面料，配小圆茶几", checked: false, price: "" },
    { id: "c04", room: "客厅餐厅", name: "可折叠 XPE 宝宝爬行垫", spec: "替代毛绒地毯，防潮易擦洗", checked: false, price: "" },
    { id: "c05", room: "客厅餐厅", name: "1.18m 实木餐桌椅组合", spec: "1180×700mm，配 3–4 张轻巧餐椅", checked: false, price: "" },
    { id: "c06", room: "客厅餐厅", name: "水吧餐边柜 + 双门冰箱", spec: "水吧柜 640×360mm，冰箱宽 ≤660mm", checked: false, price: "" },
    // 主卧 (4)
    { id: "c07", room: "主卧", name: "1.5m 实木高脚排骨架床 + 床垫", spec: "齐边外廓 ≤1540×2020mm，离地 150mm 通风", checked: false, price: "" },
    { id: "c08", room: "主卧", name: "床底带轮密封防潮收纳箱（3只）", spec: "高度 ≤14cm，充分利用床下空间", checked: false, price: "" },
    { id: "c09", room: "主卧", name: "40cm 超薄推拉衣柜（含侧边发光格）", spec: "严格控深 ≤400mm 避让阳台门垛", checked: false, price: "" },
    { id: "c10", room: "主卧", name: "双层白纱 + 暖咖遮光窗帘", spec: "阳台推拉门遮光隔热", checked: false, price: "" },
    // 次卧书房 (4)
    { id: "c11", room: "次卧书房", name: "定制透气实木高架床（带灯带）", spec: "外廓 ≤1380×1980×1980mm，床底净空 145–150cm", checked: false, price: "" },
    { id: "c12", room: "次卧书房", name: "8cm 3D 透气薄床垫", spec: "保证上铺 98cm 舒展坐高，防潮透湿", checked: false, price: "" },
    { id: "c13", room: "次卧书房", name: "南窗 4 步抽屉储物梯柜", spec: "第 4 步 L 型避让东南 160×240mm 结构柱", checked: false, price: "" },
    { id: "c14", room: "次卧书房", name: "1.78m 床下办公书桌 + 人体工学椅 + 西墙薄柜", spec: "书桌 1780×480mm，西墙柜深 250mm", checked: false, price: "" },
    // 厨房玄关 (5)
    { id: "c15", room: "厨房玄关", name: "13L 平衡式燃气热水器", spec: "机身 ≤550×350×158mm，配同轴直排烟管", checked: false, price: "" },
    { id: "c16", room: "厨房玄关", name: "8–10 套嵌入式热风洗碗机", spec: "595×600mm，嵌装于左侧 720mm 地柜位", checked: false, price: "" },
    { id: "c17", room: "厨房玄关", name: "12cm 304 不锈钢调料拉篮", spec: "填补洗碗机旁缝隙收纳瓶罐", checked: false, price: "" },
    { id: "c18", room: "厨房玄关", name: "34cm 通顶玄关鞋柜与发光家电塔", spec: "880×340×2260mm，腰部放微波炉/电饭煲", checked: false, price: "" },
    { id: "c19", room: "厨房玄关", name: "燃气表百叶遮丑盒", spec: "通风可开合，保持厨房立面整洁", checked: false, price: "" },
    // 卫生间 (4)
    { id: "c20", room: "卫生间", name: "55×43cm 全铝悬空浴室柜 + LED 镜柜", spec: "离地 340mm 避让总阀，防潮防变形", checked: false, price: "" },
    { id: "c21", room: "卫生间", name: "64cm 无水箱智能马桶 + 全铝吊柜", spec: "吊柜止于 Z≤1740mm 不挡高窗换气扇", checked: false, price: "" },
    { id: "c22", room: "卫生间", name: "窗式直排换气扇", spec: "装于北侧高窗（Z=182–222cm）快速排湿", checked: false, price: "" },
    { id: "c23", room: "卫生间", name: "防霉浴帘 + 软挡水条 + 太空铝毛巾架", spec: "免打孔安装，退租无痕复原", checked: false, price: "" },
    // 南向阳台 (3)
    { id: "c24", room: "南向阳台", name: "10kg 洗烘一体机", spec: "高度 ≤850mm，低于次卧小窗窗台", checked: false, price: "" },
    { id: "c25", room: "南向阳台", name: "≤90cm 全铝防水百叶矮柜", spec: "放于西端双外机下方，顶留 150mm 散热距", checked: false, price: "" },
    { id: "c26", room: "南向阳台", name: "不锈钢隐形儿童安全防盗网", spec: "竖向钢丝不遮挡山景视野", checked: false, price: "" },
  ];

  let clFilter = "all";
  let checklistItems = loadChecklistState();

  function loadChecklistState() {
    try {
      const raw = localStorage.getItem(CL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) { /* ignore storage restrictions */ }
    return DEFAULT_CHECKLIST.map(x => ({ ...x }));
  }

  function saveChecklistState() {
    try {
      localStorage.setItem(CL_STORAGE_KEY, JSON.stringify(checklistItems));
    } catch (e) { /* ignore */ }
  }

  function parsePrice(val) {
    if (val === "" || val === null || val === undefined) return 0;
    const n = parseFloat(val);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }

  function fmtMoney(n) {
    const rounded = Math.round(n * 100) / 100;
    const str = Number.isInteger(rounded) ? rounded.toLocaleString("zh-CN") : rounded.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return "¥" + str;
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
  }

  function updateChecklistTotals() {
    const totalCount = checklistItems.length;
    const doneCount = checklistItems.filter(x => x.checked).length;
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

    let sumAll = 0, sumDone = 0;
    const groupSums = {};
    checklistItems.forEach(item => {
      const p = parsePrice(item.price);
      sumAll += p;
      if (item.checked) sumDone += p;
      groupSums[item.room] = (groupSums[item.room] || 0) + p;
    });
    const sumRemain = Math.max(0, sumAll - sumDone);

    document.getElementById("topChecklistCount").textContent = `${doneCount}/${totalCount}`;
    document.getElementById("clProgressText").textContent = `已准备 ${doneCount} / ${totalCount} 项`;
    document.getElementById("clProgressPct").textContent = `${pct}%`;
    document.getElementById("clProgressBar").style.width = `${pct}%`;
    document.getElementById("clTotalAll").textContent = fmtMoney(sumAll);
    document.getElementById("clTotalChecked").textContent = fmtMoney(sumDone);
    document.getElementById("clTotalRemain").textContent = fmtMoney(sumRemain);

    document.querySelectorAll("[data-group-sum]").forEach(el => {
      const rm = el.dataset.groupSum;
      const gSum = groupSums[rm] || 0;
      const gItems = checklistItems.filter(x => x.room === rm);
      const gDone = gItems.filter(x => x.checked).length;
      el.textContent = gSum > 0 ? `${gDone}/${gItems.length} · ${fmtMoney(gSum)}` : `${gDone}/${gItems.length}`;
    });
  }

  function renderChecklist() {
    const container = document.getElementById("clList");
    const visible = checklistItems.filter(item => {
      if (clFilter === "todo") return !item.checked;
      if (clFilter === "done") return item.checked;
      return true;
    });

    if (!visible.length) {
      container.innerHTML = `<div class="cl-empty">${clFilter === "done" ? "还没有勾选已准备的物件" : "当前筛选下暂无物件，可在上方添加自定义物件"}</div>`;
      updateChecklistTotals();
      return;
    }

    const grouped = new Map();
    ROOM_ORDER.forEach(r => grouped.set(r, []));
    visible.forEach(item => {
      const rm = item.room || "其他与安装";
      if (!grouped.has(rm)) grouped.set(rm, []);
      grouped.get(rm).push(item);
    });

    container.innerHTML = "";
    grouped.forEach((items, roomName) => {
      if (!items.length) return;
      const grp = document.createElement("div");
      grp.className = "cl-group";

      const head = document.createElement("div");
      head.className = "cl-group-head";
      head.innerHTML = `<span>${escapeHtml(roomName)}</span><span class="cl-group-sub" data-group-sum="${escapeHtml(roomName)}"></span>`;
      grp.appendChild(head);

      items.forEach(item => {
        const row = document.createElement("div");
        row.className = "cl-row" + (item.checked ? " checked" : "");
        row.innerHTML = `
          <input type="checkbox" class="cl-check" ${item.checked ? "checked" : ""} aria-label="勾选 ${escapeHtml(item.name)}" />
          <div class="cl-info">
            <div class="cl-name">${escapeHtml(item.name)}</div>
            ${item.spec ? `<div class="cl-spec">${escapeHtml(item.spec)}</div>` : ""}
          </div>
          <div class="cl-price-wrap cl-row-price">
            <span class="cl-yen">¥</span>
            <input type="number" class="cl-input cl-price-input" min="0" step="any" inputmode="decimal" placeholder="填价格" value="${escapeHtml(item.price)}" aria-label="${escapeHtml(item.name)} 价格" />
          </div>
          <button type="button" class="cl-del" title="删除该项">×</button>
        `;

        const cb = row.querySelector(".cl-check");
        const priceInput = row.querySelector(".cl-price-input");
        const delBtn = row.querySelector(".cl-del");

        cb.addEventListener("change", () => {
          item.checked = cb.checked;
          row.classList.toggle("checked", item.checked);
          saveChecklistState();
          if (clFilter !== "all") renderChecklist();
          else updateChecklistTotals();
        });

        priceInput.addEventListener("input", () => {
          item.price = priceInput.value;
          saveChecklistState();
          updateChecklistTotals();
        });

        delBtn.addEventListener("click", () => {
          checklistItems = checklistItems.filter(x => x.id !== item.id);
          saveChecklistState();
          renderChecklist();
        });

        grp.appendChild(row);
      });

      container.appendChild(grp);
    });

    updateChecklistTotals();
  }

  document.getElementById("clAddForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const room = document.getElementById("clNewRoom").value;
    const nameEl = document.getElementById("clNewName");
    const specEl = document.getElementById("clNewSpec");
    const priceEl = document.getElementById("clNewPrice");
    const name = nameEl.value.trim();
    if (!name) return;
    checklistItems.push({
      id: "u_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      room,
      name,
      spec: specEl.value.trim(),
      checked: false,
      price: priceEl.value.trim(),
    });
    nameEl.value = "";
    specEl.value = "";
    priceEl.value = "";
    if (clFilter === "done") {
      clFilter = "all";
      document.querySelectorAll("#clFilters .cl-filter-btn").forEach(b => b.classList.toggle("active", b.dataset.filter === "all"));
    }
    saveChecklistState();
    renderChecklist();
  });

  document.querySelectorAll("#clFilters .cl-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      clFilter = btn.dataset.filter;
      document.querySelectorAll("#clFilters .cl-filter-btn").forEach(b => b.classList.toggle("active", b === btn));
      renderChecklist();
    });
  });

  document.getElementById("btnClCopy").addEventListener("click", () => {
    let sumAll = 0, sumDone = 0;
    const lines = ["【龙悦居三期 · 一房一厅入住准备清单】"];
    ROOM_ORDER.forEach(rm => {
      const items = checklistItems.filter(x => (x.room || "其他与安装") === rm);
      if (!items.length) return;
      lines.push(`\n■ ${rm}`);
      items.forEach(it => {
        const p = parsePrice(it.price);
        sumAll += p;
        if (it.checked) sumDone += p;
        const mark = it.checked ? "[✓]" : "[ ]";
        const pTxt = p > 0 ? ` —— ${fmtMoney(p)}` : "";
        const sTxt = it.spec ? `（${it.spec}）` : "";
        lines.push(`${mark} ${it.name}${sTxt}${pTxt}`);
      });
    });
    lines.push(`\n合计：${fmtMoney(sumAll)}（已购 ${fmtMoney(sumDone)} / 待购 ${fmtMoney(Math.max(0, sumAll - sumDone))}）`);
    const text = lines.join("\n");
    const btn = document.getElementById("btnClCopy");
    const doneHint = () => {
      const old = btn.textContent;
      btn.textContent = "✓ 已复制";
      setTimeout(() => { btn.textContent = old; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(doneHint).catch(() => {});
    } else {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); doneHint(); } catch (e) {}
      document.body.removeChild(ta);
    }
  });

  let resetArmed = false;
  let resetTimer = null;
  document.getElementById("btnClReset").addEventListener("click", () => {
    const btn = document.getElementById("btnClReset");
    if (!resetArmed) {
      resetArmed = true;
      btn.textContent = "确认重置?";
      resetTimer = setTimeout(() => { resetArmed = false; btn.textContent = "↺ 重置"; }, 3000);
      return;
    }
    clearTimeout(resetTimer);
    resetArmed = false;
    btn.textContent = "↺ 重置";
    checklistItems = DEFAULT_CHECKLIST.map(x => ({ ...x }));
    saveChecklistState();
    renderChecklist();
  });

  // Drawer Sub-tabs
  document.querySelectorAll(".drawer-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.dtab;
      document.querySelectorAll(".drawer-tab").forEach(b => b.classList.toggle("active", b === btn));
      document.getElementById("paneChecklist").classList.toggle("active", tab === "checklist");
      document.getElementById("paneSpecs").classList.toggle("active", tab === "specs");
    });
  });

  // ============================================================================
  // KEYBOARD, MODE SWITCHING & MAIN LOOP
  // ============================================================================
  window.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT")) {
      return;
    }
    if (document.getElementById("lightbox").classList.contains("open")) {
      if (e.key === "Escape") document.getElementById("lightbox").classList.remove("open");
      if (e.key === "ArrowLeft") openLightbox(lbIndex - 1);
      if (e.key === "ArrowRight") openLightbox(lbIndex + 1);
      return;
    }
    if (activeMode === "walkthrough") {
      if (e.key === "ArrowLeft") { stopAutoTour(); stepWalkView(-1); }
      if (e.key === "ArrowRight") { stopAutoTour(); stepWalkView(1); }
      if (e.key === "Escape") resetWtZoom();
    } else if (activeMode === "pano") {
      if (e.key === "ArrowLeft") { panoAutoSpin = false; panoTargetLon -= 25; }
      if (e.key === "ArrowRight") { panoAutoSpin = false; panoTargetLon += 25; }
    }
  });

  function switchMode(mode) {
    activeMode = mode;
    if (mode !== "walkthrough") stopAutoTour();
    document.querySelectorAll(".mode-tab").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
    document.getElementById("viewPano").classList.toggle("active", mode === "pano");
    document.getElementById("viewWalkthrough").classList.toggle("active", mode === "walkthrough");
    document.getElementById("view3d").classList.toggle("active", mode === "3d");
    document.getElementById("viewGallery").classList.toggle("active", mode === "gallery");
    if (mode === "pano") {
      rendererPano.setSize(window.innerWidth, window.innerHeight);
      camPano.aspect = window.innerWidth / window.innerHeight;
      camPano.updateProjectionMatrix();
      if (!panoLoadedOnce) loadPano(currentPanoId);
    }
    if (mode === "3d") {
      if (!glbLoaded) {
        const ld = document.getElementById("loader");
        ld.classList.remove("hidden");
        ld.style.display = "flex";
        loadShowroomGLB();
      }
      renderer3d.setSize(window.innerWidth, window.innerHeight);
      cam3d.aspect = window.innerWidth / window.innerHeight;
      cam3d.updateProjectionMatrix();
    }
    if (mode === "gallery") {
      renderGallery();
    }
  }

  window.__switchShowroomMode = switchMode;
  window.__loadPano = loadPano;
  window.__setPanoView = (lon, lat) => {
    panoLon = panoTargetLon = lon;
    if (typeof lat === "number") panoLat = panoTargetLat = Math.max(-78, Math.min(78, lat));
    updatePanoRadar();
  };
  window.__loadWalkView = loadWalkView;
  window.__flyTo3d = flyTo3d;

  document.querySelectorAll(".mode-tab").forEach(b => b.addEventListener("click", () => switchMode(b.dataset.mode)));
  document.querySelectorAll("#dock3d .dock-chip").forEach(b => b.addEventListener("click", () => flyTo3d(b.dataset.cam)));

  document.getElementById("btnCutaway").onclick = () => applyCutaway(!isCutaway);
  document.getElementById("btnHotspots").onclick = () => {
    showHotspots3d = !showHotspots3d;
    document.getElementById("btnHotspots").classList.toggle("active", showHotspots3d);
  };
  document.getElementById("btnAutoRotate").onclick = () => {
    controls3d.autoRotate = !controls3d.autoRotate;
    document.getElementById("btnAutoRotate").classList.toggle("active", controls3d.autoRotate);
  };
  document.getElementById("btnReset3d").onclick = () => flyTo3d("birdseye");

  document.querySelectorAll("#roomFilters .btn-pill").forEach(b => b.addEventListener("click", () => {
    galleryRoom = b.dataset.room;
    document.querySelectorAll("#roomFilters .btn-pill").forEach(x => x.classList.toggle("active", x === b));
    renderGallery();
  }));

  document.getElementById("btnSpecs").onclick = () => document.getElementById("specsDrawer").classList.add("open");
  document.getElementById("btnCloseSpecs").onclick = () => document.getElementById("specsDrawer").classList.remove("open");

  window.addEventListener("resize", () => {
    const w = window.innerWidth, h = window.innerHeight;
    camPano.aspect = w / h; camPano.updateProjectionMatrix();
    rendererPano.setSize(w, h);
    cam3d.aspect = w / h; cam3d.updateProjectionMatrix();
    renderer3d.setSize(w, h);
  });

  function animate() {
    requestAnimationFrame(animate);
    if (activeMode === "pano") {
      if (panoAutoSpin && !panoDragging) panoTargetLon += 0.10;
      panoLon += (panoTargetLon - panoLon) * 0.14;
      panoLat += (panoTargetLat - panoLat) * 0.14;
      const phi = THREE.MathUtils.degToRad(90 - panoLat);
      const theta = THREE.MathUtils.degToRad(panoLon);
      camPano.lookAt(
        10 * Math.sin(phi) * Math.cos(theta),
        10 * Math.cos(phi),
        10 * Math.sin(phi) * Math.sin(theta)
      );
      rendererPano.render(scenePano, camPano);
      updatePanoHotspots();
      updatePanoRadar();
    } else if (activeMode === "3d") {
      if (tween3d) {
        const u = Math.min(1, (performance.now() - tween3d.t0) / tween3d.dur);
        const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        cam3d.position.lerpVectors(tween3d.p0, tween3d.p1, e);
        controls3d.target.lerpVectors(tween3d.tStart, tween3d.tEnd, e);
        if (u >= 1) tween3d = null;
      }
      controls3d.update();
      renderer3d.render(scene3d, cam3d);
      updateHotspots3d();
    }
  }

  // Initialize Hero 360° VR + Checklist + Walkthrough
  renderChecklist();
  loadPano("living");
  loadWalkView("01_living_from_kitchen");
  renderGallery();

  const hMode = (location.hash || "").replace("#", "");
  if (hMode === "pano" || hMode === "walkthrough" || hMode === "3d" || hMode === "gallery") {
    switchMode(hMode);
  }
  animate();
})();
