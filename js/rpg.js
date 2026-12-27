/* =========================================================
   星穹 RPG 视觉与养成核心引擎：
   - 4 款原创高清矢量领航员立绘（零外网依赖）
   - 12 位数学家 SSR/SR/R 星魂卡池 + 星穹祈愿抽卡系统
   - 18 章专属星际 BOSS 档案 + 暴击飘字/震屏/粒子烟花特效
   ========================================================= */

const RPG = (() => {
  // 4 位原创动漫科幻领航员头像（纯内联 SVG，高清无损离线可用）
  const AVATARS = [
    {
      id: 'nova',
      name: '林澈 · 星穹领航',
      tag: '全能指挥',
      color: '#38bdf8',
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs>
        <rect width="80" height="80" rx="20" fill="url(#g1)"/>
        <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.5" stroke-dasharray="5 4"/>
        <path d="M16 74 C18 56, 62 56, 64 74 Z" fill="#0f172a"/>
        <path d="M26 59 L40 69 L54 59" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
        <circle cx="40" cy="36" r="16" fill="#fde6d2"/>
        <path d="M22 36 C22 18, 58 18, 58 36 C55 26, 46 23, 40 24 C32 23, 25 27, 22 36 Z" fill="#1e293b"/>
        <path d="M24 31 L34 25 L40 30 L48 24 L56 32" fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.85"/>
        <circle cx="34" cy="37" r="2.3" fill="#0284c7"/><circle cx="46" cy="37" r="2.3" fill="#0284c7"/>
        <path d="M36 44 Q40 47 44 44" fill="none" stroke="#b45309" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'lyra',
      name: '苏璃 · 量子策士',
      tag: '解析洞察',
      color: '#c084fc',
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs>
        <rect width="80" height="80" rx="20" fill="url(#g2)"/>
        <path d="M18 74 C20 55, 60 55, 62 74 Z" fill="#1e1b4b"/>
        <path d="M20 34 C18 16, 62 16, 60 34 L63 56 C56 50, 54 44, 54 38 L26 38 C26 44, 24 50, 17 56 Z" fill="#312e81"/>
        <circle cx="40" cy="37" r="15" fill="#ffedd5"/>
        <path d="M24 34 C28 22, 52 22, 56 34 C49 28, 31 28, 24 34 Z" fill="#4338ca"/>
        <circle cx="34" cy="38" r="2.4" fill="#a855f7"/><circle cx="46" cy="38" r="2.4" fill="#a855f7"/>
        <path d="M36 44 Q40 47 44 44" fill="none" stroke="#be185d" stroke-width="1.8" stroke-linecap="round"/>
        <polygon points="56,16 59,22 65,23 60,27 61,33 56,30 51,33 52,27 47,23 53,22" fill="#fde047" opacity="0.9"/>
      </svg>`
    },
    {
      id: 'kestrel',
      name: '陆燃 · 几何铁壁',
      tag: '空间主宰',
      color: '#fb923c',
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ea580c"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs>
        <rect width="80" height="80" rx="20" fill="url(#g3)"/>
        <path d="M15 74 C17 55, 63 55, 65 74 Z" fill="#18181b"/>
        <circle cx="40" cy="37" r="16" fill="#fed7aa"/>
        <path d="M22 33 L28 19 L38 24 L46 17 L56 26 L58 35 C50 27, 30 27, 22 33 Z" fill="#27272a"/>
        <rect x="27" y="33" width="26" height="8" rx="4" fill="rgba(15,23,42,0.85)" stroke="#38bdf8" stroke-width="1.6"/>
        <line x1="31" y1="37" x2="49" y2="37" stroke="#38bdf8" stroke-width="2"/>
        <path d="M35 45 L45 45" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'selene',
      name: '洛汐 · 概率魔女',
      tag: '幸运爆表',
      color: '#10b981',
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#059669"/><stop offset="100%" stop-color="#0ea5e9"/></linearGradient></defs>
        <rect width="80" height="80" rx="20" fill="url(#g4)"/>
        <path d="M18 74 C20 56, 60 56, 62 74 Z" fill="#064e3b"/>
        <circle cx="40" cy="37" r="15.5" fill="#fef3c7"/>
        <path d="M22 37 C20 18, 60 18, 58 37 C52 27, 28 27, 22 37 Z" fill="#0f766e"/>
        <circle cx="34" cy="38" r="2.4" fill="#10b981"/><circle cx="46" cy="38" r="2.4" fill="#10b981"/>
        <path d="M36 44 Q40 48 44 44" fill="none" stroke="#047857" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="22" cy="22" r="5" fill="#fbbf24"/><circle cx="58" cy="22" r="5" fill="#fbbf24"/>
      </svg>`
    }
  ];

  // 12 位数学家星魂抽卡池（SSR 15% / SR 35% / R 50%）
  const SOULS = [
    { id: 'euler', name: '莱昂哈德·欧拉', rarity: 'SSR', icon: '👑', atk: 180, title: '数学英雄 · e^(iπ)+1=0', quote: '读读欧拉，他是我们所有人的老师。' },
    { id: 'gauss', name: '卡尔·高斯', rarity: 'SSR', icon: '⚡', atk: 175, title: '数学王子 · 正态与复数之主', quote: '数学是科学的女王，数论是数学的女王。' },
    { id: 'newton', name: '艾萨克·牛顿', rarity: 'SSR', icon: '🍎', atk: 170, title: '微积分与天体轨道缔造者', quote: '如果我看得比别人更远，那是因为我站在巨人的肩上。' },
    { id: 'ramanujan', name: '拉马努金', rarity: 'SSR', icon: '🌌', atk: 165, title: '无穷级数直觉之神', quote: '一个方程对我没有意义，除非它代表宇宙的某种思想。' },
    { id: 'zugeng', name: '祖暅', rarity: 'SR', icon: '🧊', atk: 120, title: '幂势既同，则积不容异', quote: '比西方早一千一百年的立体几何切片大师。' },
    { id: 'qinjiushao', name: '秦九韶', rarity: 'SR', icon: '🧭', atk: 118, title: '南宋算学宗师 · 三斜求积', quote: '《数书九章》让中华算法闪耀千年。' },
    { id: 'yanghui', name: '杨辉', rarity: 'SR', icon: '🔺', atk: 115, title: '杨辉三角 · 组合先驱', quote: '左袤乃积数，右袤乃隅算，中藏者皆廉。' },
    { id: 'descartes', name: '勒内·笛卡尔', rarity: 'SR', icon: '🛰️', atk: 115, title: '解析几何之父', quote: '一切问题都可以转化为数学问题。' },
    { id: 'bayes', name: '托马斯·贝叶斯', rarity: 'SR', icon: '🤖', atk: 112, title: '人工智能后验推理先驱', quote: '用新证据不断修正对世界的认知。' },
    { id: 'euclid', name: '欧几里得', rarity: 'R', icon: '📐', atk: 85, title: '《原本》公理化之父', quote: '几何无王者之道。' },
    { id: 'galton', name: '高尔顿', rarity: 'R', icon: '📊', atk: 82, title: '回归与高尔顿板发明者', quote: '随机混乱之中隐藏着惊人的秩序。' },
    { id: 'mendel', name: '孟德尔', rarity: 'R', icon: '🌱', atk: 80, title: '用概率破解遗传密码', quote: '三万株豌豆的数据，见证了大数定律的奇迹。' }
  ];

  // 各章专属星际 BOSS 名字与造型图标
  const BOSS_MAP = {
    'b1-ch1': { name: '混沌集合体 · 悖论之眼', icon: '👁️‍🗨️', title: '逻辑守卫' },
    'b1-ch2': { name: '失衡天平 · 二次魔像', icon: '⚖️', title: '不等式守卫' },
    'b1-ch3': { name: '镜像幻影 · 奇偶双子', icon: '🎭', title: '函数守卫' },
    'b1-ch4': { name: '指数裂变兽 · 纳皮尔核', icon: '☄️', title: '指对守卫' },
    'b1-ch5': { name: '潮汐共振龙 · 正弦风暴', icon: '🐉', title: '波动守卫' },
    'ch6':    { name: '矢量巨像 · 哈密顿号', icon: '🤖', title: '矢量领主' },
    'ch7':    { name: '虚空旋涡 · 虚数利维坦', icon: '🌀', title: '复平面领主' },
    'ch8':    { name: '多维泰坦 · 欧氏立方', icon: '🧊', title: '立体圣殿领主' },
    'ch9':    { name: '迷雾装甲 · 铁甲密码兽', icon: '🛡️', title: '统计情报领主' },
    'ch10':   { name: '混沌骰王 · 拉普拉斯妖', icon: '🎲', title: '概率风暴领主' },
    'xb1-ch1':{ name: '三维哨兵 · 法向量使徒', icon: '🛰️', title: '空间守卫' },
    'xb1-ch2':{ name: '激光圆环 · 切线守望者', icon: '⭕', title: '解析守卫' },
    'xb1-ch3':{ name: '星轨吞噬者 · 离心巨鲸', icon: '🪐', title: '圆锥曲线领主' },
    'xb2-ch4':{ name: '无限阶梯 · 斐波那契王', icon: '🪜', title: '数列领主' },
    'xb2-ch5':{ name: '瞬变主宰 · 切线裁决者', icon: '⚡', title: '微积分领主' },
    'xb3-ch6':{ name: '金字塔魔方 · 杨辉战神', icon: '🔺', title: '计数领主' },
    'xb3-ch7':{ name: '钟形天穹 · 高斯巨像', icon: '🔔', title: '随机变量领主' },
    'xb3-ch8':{ name: '命运先知 · 卡方裁决官', icon: '🔮', title: '终局星海领主' }
  };

  function getAvatar(id) {
    return AVATARS.find(a => a.id === id) || AVATARS[0];
  }

  function getSoul(id) {
    return SOULS.find(s => s.id === id) || null;
  }

  function getBoss(chapId) {
    return BOSS_MAP[chapId] || { name: '星海守卫者', icon: '👾', title: '未知实体' };
  }

  function rollOneSoul() {
    const r = Math.random();
    const tier = r < 0.16 ? 'SSR' : (r < 0.52 ? 'SR' : 'R');
    const pool = SOULS.filter(s => s.rarity === tier);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // 视觉爆发特效：全屏星辉粒子烟花 + 浮动暴击伤害数字 + 震屏
  function triggerHitFX(damage, isCrit, targetEl) {
    // 1. 震屏
    const stage = document.getElementById('view-play');
    if (stage) {
      stage.classList.remove('fx-shake');
      void stage.offsetWidth;
      stage.classList.add('fx-shake');
    }
    // 2. 浮动伤害数字
    const anchor = targetEl || document.getElementById('boss-bar-wrap') || document.body;
    const rect = anchor.getBoundingClientRect();
    const num = document.createElement('div');
    num.className = 'float-dmg' + (isCrit ? ' crit' : '');
    num.innerHTML = isCrit ? `⚡ CRIT! -${damage}` : `-${damage}`;
    num.style.left = (rect.left + rect.width * (0.45 + Math.random() * 0.2)) + 'px';
    num.style.top = (rect.top + 10) + 'px';
    document.body.appendChild(num);
    setTimeout(() => num.remove(), 1100);

    // 3. 粒子烟花爆散
    spawnParticles(rect.left + rect.width * 0.5, rect.top + 25, isCrit ? 26 : 14, isCrit ? '#fbbf24' : '#38bdf8');
  }

  function spawnParticles(cx, cy, count = 22, color = '#38bdf8') {
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'fx-particle';
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 45 + Math.random() * 95;
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';
      p.style.background = i % 3 === 0 ? '#fde047' : (i % 3 === 1 ? color : '#c084fc');
      p.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      p.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 750);
    }
  }

  return { AVATARS, SOULS, getAvatar, getSoul, getBoss, rollOneSoul, triggerHitFX, spawnParticles };
})();
