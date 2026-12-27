/* =========================================================
   数界纪元 v8.0 · 大师典藏版绘本美术与纯矢量视觉引擎 (WorldArt)
   - 零系统 Emoji：22 枚统一美术风格的双色鎏金/青岚矢量 SVG 图标
   - 5 座殿堂级多层绘本奇幻星岛（浪花浅滩 + 明暗双切面礁崖 + 生态林木 + 建筑奇观 + 迎风旗帜）
   - 4 位主角 128px 破框半身船长立绘（船长帽 + 披风 + 望远镜/星盘）
   - 动态矢量星际 BOSS 造型 + 景深悬崖母子双星鲸极光夜海画卷
   ========================================================= */

const WorldArt = (() => {
  // 1. 统一美术风格纯矢量 SVG 图标库（彻底告别廉价系统 Emoji）
  const ICONS = {
    crystal: `<path d="M12 2L20 9L12 22L4 9Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 2L16 9L12 22L8 9Z" fill="#bae6fd" opacity="0.65"/>`,
    star: `<polygon points="12,2 15.1,8.3 22,9.3 17,14.1 18.2,21 12,17.7 5.8,21 7,14.1 2,9.3 8.9,8.3" fill="#ffd15c" stroke="#92400e" stroke-width="1.4" stroke-linejoin="round"/>`,
    bolt: `<polygon points="13,2 4,14 11,14 10,22 20,10 13,10" fill="#fde047" stroke="#92400e" stroke-width="1.4" stroke-linejoin="round"/>`,
    map: `<polygon points="2,6 8,3 16,6 22,3 22,18 16,21 8,18 2,21" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><line x1="8" y1="3" x2="8" y2="18" stroke="currentColor" stroke-width="1.8"/><line x1="16" y1="6" x2="16" y2="21" stroke="currentColor" stroke-width="1.8"/>`,
    whale: `<path d="M3 14C6 14 7 7 15 8C19 8.5 21 12 19 15C16.5 18 10 17 7 15.5L3 18L4.5 14Z" fill="#5eead4" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="16.5" cy="11.5" r="1.2" fill="#0f172a"/>`,
    gacha: `<path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4Z" fill="#fde047" stroke="#fffbeb" stroke-width="1.4" stroke-linejoin="round"/><circle cx="19" cy="5" r="1.6" fill="#f472b6"/>`,
    arena: `<path d="M12 2C16.5 4 19 8 19 13L15 17L12 15L9 17L5 13C5 8 7.5 4 12 2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.3" fill="#ffd15c"/>`,
    book: `<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20V20H6.5A2.5 2.5 0 0 1 4 17.5V5.5Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="8" y1="7.5" x2="16" y2="7.5" stroke="currentColor" stroke-width="1.8"/>`,
    formula: `<polygon points="3,20 20,20 3,4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><line x1="8" y1="20" x2="8" y2="16" stroke="currentColor" stroke-width="1.6"/><line x1="13" y1="20" x2="13" y2="17" stroke="currentColor" stroke-width="1.6"/>`,
    bottle: `<path d="M9 3H15V6L18 10V19A2 2 0 0 1 16 21H8A2 2 0 0 1 6 19V10L9 6V3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 14.5C10.5 13 13.5 16 15.5 14.5" fill="none" stroke="#ffd15c" stroke-width="1.8" stroke-linecap="round"/>`,
    teacher: `<rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="8" y1="20" x2="16" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="16" x2="12" y2="20" stroke="currentColor" stroke-width="2"/><path d="M7 11L10.5 8L13.5 10.5L17 7" fill="none" stroke="#5eead4" stroke-width="1.8" stroke-linecap="round"/>`,
    sound: `<polygon points="4,9 8,9 13,5 13,19 8,15 4,15" fill="currentColor"/><path d="M16.5 8.5A5 5 0 0 1 16.5 15.5M19 6A8.5 8.5 0 0 1 19 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
    mute: `<polygon points="4,9 8,9 13,5 13,19 8,15 4,15" fill="currentColor"/><line x1="16" y1="9" x2="21" y2="15" stroke="#fb7185" stroke-width="2.2" stroke-linecap="round"/><line x1="21" y1="9" x2="16" y2="15" stroke="#fb7185" stroke-width="2.2" stroke-linecap="round"/>`,
    full: `<path d="M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    play: `<polygon points="6,4 20,12 6,20" fill="currentColor"/>`,
    hint: `<path d="M9 18H15M10 21H14M12 3A6 6 0 0 0 8.5 13.9C9.1 14.5 9.5 15.2 9.5 16H14.5C14.5 15.2 14.9 14.5 15.5 13.9A6 6 0 0 0 12 3Z" fill="none" stroke="#ffd15c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    pen: `<path d="M4 20L8.5 19L19 8.5L15.5 5L5 15.5L4 20Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><line x1="13.5" y1="7" x2="17" y2="10.5" stroke="currentColor" stroke-width="1.8"/>`,
    clock: `<circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="12,9 12,13 15,15" fill="none" stroke="#ffd15c" stroke-width="2" stroke-linecap="round"/><line x1="9" y1="2" x2="15" y2="2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
    check: `<polyline points="5,12.5 10,17.5 19,6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
    lock: `<rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V7A4 4 0 0 1 16 7V11" fill="none" stroke="currentColor" stroke-width="2"/>`,
    helm: `<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" stroke-width="1.8"/><line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="1.8"/><line x1="4.9" y1="4.9" x2="19.1" y2="19.1" stroke="currentColor" stroke-width="1.6"/><line x1="19.1" y1="4.9" x2="4.9" y2="19.1" stroke="currentColor" stroke-width="1.6"/>`
  };

  function icon(name, size = 18) {
    return `<svg class="wa-ico" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${ICONS[name] || ICONS.star}</svg>`;
  }

  // 2. 鎏金星海罗盘（品牌主视觉）
  function compassSVG() {
    return `<svg viewBox="-52 -52 104 104" width="44" height="44" aria-hidden="true">
      <defs>
        <linearGradient id="cgGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff9db"/><stop offset="48%" stop-color="#ffd15c"/><stop offset="100%" stop-color="#c26a08"/>
        </linearGradient>
      </defs>
      <circle cx="0" cy="0" r="39" fill="#0b2545" stroke="url(#cgGold)" stroke-width="5"/>
      <circle cx="0" cy="0" r="30" fill="none" stroke="#67e8f9" stroke-width="1.4" stroke-dasharray="4 4"/>
      <polygon points="0,-48 9,-8 0,0 -9,-8" fill="url(#cgGold)" stroke="#081d38" stroke-width="1.6"/>
      <polygon points="0,48 9,8 0,0 -9,8" fill="#5eead4" stroke="#081d38" stroke-width="1.6"/>
      <polygon points="-48,0 -8,-9 0,0 -8,9" fill="#93c5fd" stroke="#081d38" stroke-width="1.6"/>
      <polygon points="48,0 8,-9 0,0 8,9" fill="url(#cgGold)" stroke="#081d38" stroke-width="1.6"/>
      <circle cx="0" cy="0" r="9" fill="#0b2545" stroke="#fff4b8" stroke-width="2.5"/>
      <circle cx="0" cy="0" r="4.2" fill="#5eead4"/>
    </svg>`;
  }

  // 3. 手绘级「欧拉号」星海帆舰 SVG（更饱满的双层风帆、舷窗与浪花）
  function shipSVG() {
    return `<svg viewBox="0 0 170 148" aria-hidden="true">
      <defs>
        <linearGradient id="sailMain" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffef7"/><stop offset="60%" stop-color="#fde68a"/><stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
        <linearGradient id="sailSub" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#67e8f9"/><stop offset="55%" stop-color="#a855f7"/><stop offset="100%" stop-color="#ec4899"/>
        </linearGradient>
        <linearGradient id="hullWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d97742"/><stop offset="100%" stop-color="#4c1d1d"/>
        </linearGradient>
      </defs>
      <ellipse cx="86" cy="128" rx="68" ry="11" fill="rgba(94,234,212,0.28)"/>
      <path d="M84 10 V110" stroke="#0f2540" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M82 12 L34 18 L46 24 L34 30 L82 30 Z" fill="#f43f5e" stroke="#0f2540" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M77 36 Q62 74 22 95 L77 91 Z" fill="url(#sailMain)" stroke="#0f2540" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M89 23 Q129 47 146 95 L89 87 Q103 65 89 23 Z" fill="url(#sailMain)" stroke="#0f2540" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M95 38 Q121 56 133 81 L101 77 Q104 58 95 38 Z" fill="url(#sailSub)" opacity="0.9"/>
      <polygon points="112,58 115,65 122,66 117,70 118,77 112,73 106,77 107,70 102,66 109,65" fill="#fffbeb"/>
      <path d="M16 99 Q80 113 154 96 L132 123 Q86 136 38 123 Z" fill="url(#hullWood)" stroke="#0f2540" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M26 105 Q80 117 142 103" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
      <circle cx="58" cy="117" r="3.6" fill="#fef08a" stroke="#0f2540" stroke-width="1.5"/>
      <circle cx="82" cy="119" r="3.6" fill="#fef08a" stroke="#0f2540" stroke-width="1.5"/>
      <circle cx="106" cy="117" r="3.6" fill="#fef08a" stroke="#0f2540" stroke-width="1.5"/>
      <path d="M14 124 Q44 134 78 127 T152 123" fill="none" stroke="#e0f2fe" stroke-width="3.6" stroke-linecap="round"/>
    </svg>`;
  }

  // 4. 破框半身船长立绘（128px 大尺寸，放置在任务坞左下角破框而出！）
  function pilotBustSVG(avatarId = 'nova') {
    const palettes = {
      nova:    { coat: '#1d4ed8', trim: '#fde047', hair: '#1e293b', hat: '#0f2540', gem: '#38bdf8', skin: '#ffe4cf' },
      lyra:    { coat: '#6d28d9', trim: '#f472b6', hair: '#312e81', hat: '#2e1065', gem: '#e879f9', skin: '#ffedd5' },
      kestrel: { coat: '#c2410c', trim: '#fde047', hair: '#27272a', hat: '#431407', gem: '#38bdf8', skin: '#fed7aa' },
      selene:  { coat: '#047857', trim: '#fde047', hair: '#134e4a', hat: '#064e3b', gem: '#5eead4', skin: '#fef3c7' }
    };
    const p = palettes[avatarId] || palettes.nova;
    return `<svg viewBox="0 0 140 145" aria-hidden="true">
      <defs>
        <radialGradient id="bustGlow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stop-color="${p.gem}" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="${p.gem}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="70" cy="82" r="58" fill="url(#bustGlow)"/>
      <!-- 飞扬船长披风与制服双肩 -->
      <path d="M18 142 C22 102, 42 92, 70 92 C98 92, 118 102, 122 142 Z" fill="${p.hat}" stroke="#09192f" stroke-width="3"/>
      <path d="M28 142 C32 106, 48 96, 70 96 C92 96, 108 106, 112 142 Z" fill="${p.coat}" stroke="#09192f" stroke-width="3"/>
      <!-- 鎏金肩章与领结 -->
      <rect x="26" y="102" width="18" height="8" rx="4" transform="rotate(-18 26 102)" fill="${p.trim}" stroke="#09192f" stroke-width="2"/>
      <rect x="96" y="96" width="18" height="8" rx="4" transform="rotate(18 96 96)" fill="${p.trim}" stroke="#09192f" stroke-width="2"/>
      <polygon points="70,98 58,114 70,126 82,114" fill="#fffbeb" stroke="#09192f" stroke-width="2"/>
      <circle cx="70" cy="111" r="5" fill="${p.gem}" stroke="#09192f" stroke-width="1.8"/>
      <!-- 后发 -->
      <path d="M36 62 C32 82, 34 96, 42 102 C48 92, 48 78, 48 68 Z" fill="${p.hair}"/>
      <path d="M104 62 C108 82, 106 96, 98 102 C92 92, 92 78, 92 68 Z" fill="${p.hair}"/>
      <!-- 脸部轮廓与红晕 -->
      <circle cx="70" cy="67" r="26" fill="${p.skin}" stroke="#09192f" stroke-width="3"/>
      <ellipse cx="53" cy="74" rx="4.5" ry="2.4" fill="#fb7185" opacity="0.45"/>
      <ellipse cx="87" cy="74" rx="4.5" ry="2.4" fill="#fb7185" opacity="0.45"/>
      <!-- 明亮动漫双眸 -->
      <ellipse cx="59" cy="68" rx="4.3" ry="5" fill="#0f172a"/>
      <ellipse cx="81" cy="68" rx="4.3" ry="5" fill="#0f172a"/>
      <circle cx="59" cy="69" r="2.6" fill="${p.gem}"/>
      <circle cx="81" cy="69" r="2.6" fill="${p.gem}"/>
      <circle cx="57.5" cy="66" r="1.5" fill="#ffffff"/>
      <circle cx="79.5" cy="66" r="1.5" fill="#ffffff"/>
      <path d="M65 80 Q70 85 76 80" fill="none" stroke="#9a3412" stroke-width="2.4" stroke-linecap="round"/>
      <!-- 刘海 -->
      <path d="M43 62 C46 44, 94 44, 97 62 C90 53, 81 51, 74 58 C69 50, 56 51, 43 62 Z" fill="${p.hair}" stroke="#09192f" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- 帅气星海船长帽 -->
      <path d="M32 48 Q70 58 108 48 Q98 38 70 38 Q42 38 32 48 Z" fill="#09192f"/>
      <path d="M36 46 C38 20, 54 14, 70 14 C86 14, 102 20, 104 46 Q70 54 36 46 Z" fill="${p.hat}" stroke="#09192f" stroke-width="3" stroke-linejoin="round"/>
      <path d="M41 43 Q70 50 99 43" fill="none" stroke="${p.trim}" stroke-width="4" stroke-linecap="round"/>
      <!-- 帽徽罗盘星 -->
      <circle cx="70" cy="30" r="8.5" fill="${p.trim}" stroke="#09192f" stroke-width="2"/>
      <polygon points="70,23 72,28 77,30 72,32 70,37 68,32 63,30 68,28" fill="#ffffff"/>
      <!-- 右手托举微缩发光星盘 -->
      <g transform="translate(110, 114)">
        <circle cx="0" cy="0" r="15" fill="#0b2545" stroke="${p.trim}" stroke-width="2.8"/>
        <polygon points="0,-11 3,-3 11,0 3,3 0,11 -3,3 -11,0 -3,-3" fill="${p.gem}"/>
      </g>
    </svg>`;
  }

  // 5. 纯矢量星际机甲/幻兽 BOSS 造型（替代 Emoji）
  function bossSVG(chapId = '') {
    let core = '#38bdf8', armor = '#1e293b', horn = '#fde047';
    if (chapId.startsWith('ch')) { core = '#c084fc'; armor = '#2e1065'; horn = '#f472b6'; }
    else if (chapId.startsWith('xb1')) { core = '#fbbf24'; armor = '#451a03'; horn = '#38bdf8'; }
    else if (chapId.startsWith('xb2')) { core = '#fb7185'; armor = '#4c0519'; horn = '#fde047'; }
    else if (chapId.startsWith('xb3')) { core = '#5eead4'; armor = '#083344'; horn = '#a78bfa'; }
    return `<svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true">
      <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" fill="${armor}" stroke="${horn}" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="10,16 2,6 18,12" fill="${horn}"/>
      <polygon points="54,16 62,6 46,12" fill="${horn}"/>
      <polygon points="32,12 48,24 44,46 20,46 16,24" fill="#0f172a" stroke="${core}" stroke-width="1.8"/>
      <circle cx="32" cy="30" r="9" fill="${core}"/>
      <circle cx="32" cy="30" r="4" fill="#ffffff"/>
      <path d="M20 40 H44" stroke="${horn}" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }

  // 6. 殿堂级多层绘本浮岛公共元件：浪花浅滩 + 明暗双切面礁岩 + 苍松/棕榈/灌木/小旗
  function richShore(foamCol, sandCol, grassTop, grassSide, rockDark, rockLight) {
    return `
      <!-- 海面波纹与雪白浪花环 -->
      <ellipse cx="160" cy="188" rx="146" ry="30" fill="${foamCol}" opacity="0.24"/>
      <ellipse cx="160" cy="182" rx="136" ry="26" fill="#e0f2fe" opacity="0.88"/>
      <ellipse cx="160" cy="179" rx="126" ry="23" fill="${sandCol}"/>
      <!-- 底部悬浮晶岩双切面 -->
      <path d="M40 166 L66 202 L102 192 L134 222 L162 232 L196 216 L228 194 L260 198 L280 166 Z" fill="${rockDark}" stroke="#0b2239" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M66 202 L102 192 L134 222 L152 178 L82 172 Z" fill="${rockLight}" opacity="0.62"/>
      <path d="M196 216 L228 194 L260 198 L244 172 L182 178 Z" fill="${rockLight}" opacity="0.46"/>
      <!-- 厚实岛屿草坡侧面与顶面 -->
      <path d="M34 162 Q52 132 160 130 Q268 132 286 162 Q266 184 220 184 Q190 192 160 192 Q130 192 100 184 Q54 184 34 162 Z" fill="${grassSide}" stroke="#0b2239" stroke-width="3" stroke-linejoin="round"/>
      <path d="M44 156 Q68 132 160 130 Q252 132 276 156 Q246 172 160 174 Q74 172 44 156 Z" fill="${grassTop}"/>
      <!-- 前景散落礁石与海面波光线 -->
      <polygon points="24,180 31,170 42,174 44,184" fill="${rockLight}" stroke="#0b2239" stroke-width="1.8"/>
      <polygon points="278,176 286,166 296,171 294,181" fill="${rockLight}" stroke="#0b2239" stroke-width="1.8"/>
      <ellipse cx="64" cy="206" rx="14" ry="2" fill="#ffffff" opacity="0.8"/>
      <ellipse cx="246" cy="204" rx="16" ry="2" fill="#ffffff" opacity="0.8"/>
    `;
  }

  function cragPeak(x, y, w, h, darkCol, lightCol, snow = false) {
    const hw = w / 2;
    return `<g transform="translate(${x},${y})">
      <polygon points="${-hw},0 -6,${-h} 10,${-h * 0.88} ${hw},0" fill="${darkCol}" stroke="#0b2239" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="${-hw},0 -6,${-h} 4,${-h * 0.42} -12,0" fill="${lightCol}"/>
      ${snow ? `<polygon points="-21,${-h * 0.65} -6,${-h} 10,${-h * 0.88} 20,${-h * 0.62} 6,${-h * 0.56} -6,${-h * 0.66}" fill="#f0f9ff" stroke="#0b2239" stroke-width="1.8" stroke-linejoin="round"/>` : ''}
    </g>`;
  }

  function pineTree(x, y, s = 1, snow = false) {
    const c1 = snow ? '#38bdf8' : '#0d9488', c2 = snow ? '#bae6fd' : '#2dd4bf';
    return `<g transform="translate(${x},${y}) scale(${s})">
      <rect x="-3.5" y="-10" width="7" height="11" fill="#5c3a21" stroke="#0b2239" stroke-width="1.8"/>
      <polygon points="-20,-8 0,-34 20,-8" fill="${c1}" stroke="#0b2239" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="-16,-22 0,-46 16,-22" fill="${c2}" stroke="#0b2239" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="-11,-35 0,-56 11,-35" fill="${snow ? '#f0f9ff' : '#5eead4'}" stroke="#0b2239" stroke-width="2" stroke-linejoin="round"/>
    </g>`;
  }

  function flagPin(x, y, col = '#f43f5e', s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})">
      <line x1="0" y1="0" x2="0" y2="-30" stroke="#0b2239" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="0,-29 22,-23 0,-16" fill="${col}" stroke="#0b2239" stroke-width="2" stroke-linejoin="round"/>
    </g>`;
  }

  // 7. 5 座殿堂级多层手绘矢量 SVG 星岛
  const BOOK_ISLANDS = {
    // 01 必修第一册：函数风帆岛（双切面翠崖 + 螺旋红白灯塔 + 木梁四叶风车 + 发光正弦彩虹拱桥）
    b1: () => `<svg viewBox="0 -18 320 256" aria-hidden="true">
      ${richShore('#38bdf8', '#fde68a', '#6ee7b7', '#059669', '#164e63', '#38bdf8')}
      ${cragPeak(86, 150, 92, 86, '#0f766e', '#2dd4bf')}
      ${cragPeak(228, 152, 88, 78, '#115e59', '#14b8a6')}
      ${pineTree(62, 158, 0.85)}${pineTree(252, 156, 0.9)}
      <!-- 正弦函数发光金虹桥 -->
      <path d="M56 134 Q108 62 160 120 T264 102" fill="none" stroke="#0b2239" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M56 134 Q108 62 160 120 T264 102" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M56 134 Q108 62 160 120 T264 102" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-dasharray="6 6"/>
      <!-- 主风车灯塔复合奇观 -->
      <g transform="translate(158, 156)">
        <path d="M-32 0 L-20 -88 H20 L32 0 Z" fill="#fffbeb" stroke="#0b2239" stroke-width="3" stroke-linejoin="round"/>
        <path d="M8 -88 H20 L32 0 H14 Z" fill="#fde68a" opacity="0.65"/>
        <path d="M-26 -24 L23 -40 L26 -20 L-29 -4 Z" fill="#ef4444"/>
        <path d="M-22 -60 L19 -74 L21 -56 L-24 -42 Z" fill="#ef4444"/>
        <rect x="-26" y="-94" width="52" height="8" rx="3" fill="#fbbf24" stroke="#0b2239" stroke-width="2.6"/>
        <rect x="-19" y="-116" width="38" height="22" rx="3" fill="#fef08a" stroke="#0b2239" stroke-width="2.6"/>
        <circle cx="0" cy="-105" r="7" fill="#ffffff"/>
        <path d="M-26 -116 L0 -138 L26 -116 Z" fill="#ef4444" stroke="#0b2239" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="0" cy="-143" r="4.5" fill="#fde047" stroke="#0b2239" stroke-width="2"/>
        <!-- 精细木格风车四翼 -->
        <g transform="translate(0, -62) rotate(24)">
          ${[0, 90, 180, 270].map(deg => `<g transform="rotate(${deg})">
            <line x1="0" y1="0" x2="0" y2="-52" stroke="#78350f" stroke-width="3.2"/>
            <polygon points="2,-12 16,-15 19,-49 2,-46" fill="#fffef5" stroke="#0b2239" stroke-width="2" stroke-linejoin="round"/>
            <polygon points="2,-38 18,-41 19,-49 2,-46" fill="#38bdf8"/>
          </g>`).join('')}
          <circle cx="0" cy="0" r="8" fill="#fbbf24" stroke="#0b2239" stroke-width="2.6"/>
        </g>
        <rect x="-10" y="-25" width="20" height="25" rx="9" fill="#78350f" stroke="#0b2239" stroke-width="2.6"/>
      </g>
      <circle cx="96" cy="158" r="13" fill="#34d399" stroke="#0b2239" stroke-width="2.4"/>
      <circle cx="111" cy="162" r="10" fill="#a7f3d0" stroke="#0b2239" stroke-width="2.2"/>
      <circle cx="218" cy="160" r="12" fill="#34d399" stroke="#0b2239" stroke-width="2.4"/>
      ${flagPin(212, 148, '#f59e0b', 0.85)}
    </svg>`,

    // 02 必修第二册：复空圣殿岛（紫晶山崖 + 星辉飞瀑与水雾泡 + 帕特农鎏金四柱神殿 + 殿顶3D透视魔方与复平面星环）
    b2: () => `<svg viewBox="0 -18 320 256" aria-hidden="true">
      ${richShore('#c084fc', '#fde68a', '#e9d5ff', '#7c3aed', '#2e1065', '#a78bfa')}
      ${cragPeak(76, 152, 88, 92, '#581c87', '#a855f7')}
      ${cragPeak(238, 150, 86, 84, '#4c1d95', '#8b5cf6')}
      <!-- 飞流直下的星海瀑布与浪花泡泡 -->
      <path d="M104 150 Q94 186 104 228 L134 228 Q124 186 132 150 Z" fill="#38bdf8" stroke="#0b2239" stroke-width="2.2"/>
      <path d="M114 152 Q106 186 114 226 M123 154 Q117 188 124 224" fill="none" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round"/>
      <circle cx="102" cy="226" r="6" fill="#f0f9ff"/><circle cx="118" cy="229" r="7.5" fill="#ffffff"/><circle cx="134" cy="226" r="5.5" fill="#f0f9ff"/>
      <!-- 帕特农鎏金立体几何神殿 -->
      <g transform="translate(168, 154)">
        <rect x="-62" y="-12" width="124" height="12" rx="3" fill="#fcd34d" stroke="#0b2239" stroke-width="2.8"/>
        <rect x="-54" y="-21" width="108" height="9" rx="2" fill="#fef3c7" stroke="#0b2239" stroke-width="2.4"/>
        <rect x="-46" y="-72" width="92" height="51" fill="#312e81" stroke="#0b2239" stroke-width="2.4"/>
        ${[-42, -16, 10, 36].map(x => `
          <rect x="${x}" y="-72" width="12" height="51" rx="2" fill="#ffffff" stroke="#0b2239" stroke-width="2.4"/>
          <rect x="${x - 2}" y="-76" width="16" height="6" rx="1.5" fill="#fde68a" stroke="#0b2239" stroke-width="2"/>
        `).join('')}
        <polygon points="-64,-76 0,-110 64,-76" fill="#fbbf24" stroke="#0b2239" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="-44,-81 0,-103 44,-81" fill="#7c3aed" stroke="#0b2239" stroke-width="2"/>
        <!-- 悬浮 3D 欧氏立方体与复平面旋转金环 -->
        <g transform="translate(0, -130)">
          <ellipse cx="0" cy="4" rx="44" ry="12" fill="none" stroke="#fde047" stroke-width="3" transform="rotate(-14)"/>
          <polygon points="0,-22 20,-11 0,0 -20,-11" fill="#67e8f9" stroke="#0b2239" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="-20,-11 0,0 0,22 -20,11" fill="#0284c7" stroke="#0b2239" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="20,-11 0,0 0,22 20,11" fill="#818cf8" stroke="#0b2239" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="38" cy="-6" r="4.5" fill="#fef08a"/>
        </g>
      </g>
      <!-- 金色神殿石阶与浮空晶石 -->
      <rect x="148" y="156" width="40" height="6" rx="2" fill="#fde68a" stroke="#0b2239" stroke-width="1.8"/>
      <rect x="142" y="162" width="52" height="6" rx="2" fill="#fcd34d" stroke="#0b2239" stroke-width="1.8"/>
      <polygon points="50,110 58,96 66,110 58,124" fill="#e879f9" stroke="#0b2239" stroke-width="2"/>
      <polygon points="266,104 274,90 282,104 274,118" fill="#67e8f9" stroke="#0b2239" stroke-width="2"/>
    </svg>`,

    // 03 选择性必修第一册：星轨天穹岛（雪顶奇峰 + 皇家蓝金天文台 + 黄铜巨型望远镜探星光束 + 双焦点圆锥曲线星环）
    xb1: () => `<svg viewBox="0 -18 320 256" aria-hidden="true">
      ${richShore('#fbbf24', '#fef08a', '#fde68a', '#d97706', '#1e3a8a', '#60a5fa')}
      ${cragPeak(74, 152, 96, 102, '#1e40af', '#60a5fa', true)}
      ${cragPeak(240, 150, 90, 92, '#1d4ed8', '#93c5fd', true)}
      ${pineTree(56, 160, 0.92, true)}${pineTree(258, 158, 0.88, true)}
      <!-- 皇家蓝金天文台与巨型折射望远镜 -->
      <g transform="translate(160, 156)">
        <rect x="-56" y="-54" width="112" height="54" rx="6" fill="#f8fafc" stroke="#0b2239" stroke-width="3"/>
        <rect x="18" y="-52" width="36" height="50" fill="#cbd5e1"/>
        <path d="M-56 -58 A56 56 0 0 1 56 -58 Z" fill="#2563eb" stroke="#0b2239" stroke-width="3"/>
        <path d="M-50 -60 Q-42 -102 0 -112 Q-22 -94 -20 -60 Z" fill="#60a5fa"/>
        <rect x="-62" y="-62" width="124" height="11" rx="4" fill="#fbbf24" stroke="#0b2239" stroke-width="2.8"/>
        <rect x="-16" y="-36" width="32" height="36" rx="14" fill="#1e3a8a" stroke="#0b2239" stroke-width="2.8"/>
        <circle cx="-34" cy="-28" r="8" fill="#fde047" stroke="#0b2239" stroke-width="2.4"/>
        <circle cx="34" cy="-28" r="8" fill="#fde047" stroke="#0b2239" stroke-width="2.4"/>
        <!-- 黄铜望远镜筒与探星光锥 -->
        <g transform="translate(10, -88) rotate(-30)">
          <polygon points="58,-14 128,-38 128,38 58,14" fill="#5eead4" opacity="0.28"/>
          <rect x="-8" y="-9" width="46" height="18" rx="3" fill="#fbbf24" stroke="#0b2239" stroke-width="2.6"/>
          <rect x="30" y="-12" width="32" height="24" rx="3" fill="#0284c7" stroke="#0b2239" stroke-width="2.8"/>
          <rect x="56" y="-15" width="9" height="30" rx="2" fill="#fde047" stroke="#0b2239" stroke-width="2.6"/>
        </g>
        <!-- 环绕天文台的圆锥曲线椭圆行星环 -->
        <ellipse cx="0" cy="-70" rx="84" ry="22" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="10 6" transform="rotate(-14)"/>
        <circle cx="-66" cy="-53" r="6.5" fill="#fb7185" stroke="#0b2239" stroke-width="2"/>
        <circle cx="72" cy="-88" r="8" fill="#5eead4" stroke="#0b2239" stroke-width="2"/>
      </g>
    </svg>`,

    // 04 选择性必修第二册：微积分浮空塔（重峦赤岩 + 盛放粉樱古树 + 朱金飞檐三层天守阁 + 朱红鸟居 + 塔尖切线导数光刃）
    xb2: () => `<svg viewBox="0 -18 320 256" aria-hidden="true">
      ${richShore('#fb7185', '#fde68a', '#fbcfe8', '#db2777', '#4c0519', '#f43f5e')}
      ${cragPeak(78, 150, 92, 88, '#881337', '#fb7185')}
      ${cragPeak(236, 152, 84, 80, '#9f1239', '#f43f5e')}
      <!-- 左右盛放樱花古树 -->
      <g transform="translate(68, 156)">
        <path d="M0 0 L-4 -28 L-20 -44 M-4 -20 L16 -44" fill="none" stroke="#4a2532" stroke-width="5" stroke-linecap="round"/>
        <circle cx="-18" cy="-46" r="15" fill="#f9a8d4" stroke="#0b2239" stroke-width="2.2"/>
        <circle cx="14" cy="-45" r="14" fill="#fbcfe8" stroke="#0b2239" stroke-width="2.2"/>
        <circle cx="-2" cy="-56" r="16" fill="#f472b6" stroke="#0b2239" stroke-width="2.2"/>
      </g>
      <g transform="translate(250, 154) scale(0.92)">
        <path d="M0 0 L4 -28 L20 -44 M4 -20 L-16 -44" fill="none" stroke="#4a2532" stroke-width="5" stroke-linecap="round"/>
        <circle cx="18" cy="-46" r="15" fill="#f9a8d4" stroke="#0b2239" stroke-width="2.2"/>
        <circle cx="-14" cy="-45" r="14" fill="#fbcfe8" stroke="#0b2239" stroke-width="2.2"/>
        <circle cx="2" cy="-56" r="16" fill="#f472b6" stroke="#0b2239" stroke-width="2.2"/>
      </g>
      <!-- 三层朱金飞檐微积分天守阁 -->
      <g transform="translate(160, 154)">
        <line x1="0" y1="-112" x2="0" y2="-146" stroke="#0b2239" stroke-width="4" stroke-linecap="round"/>
        ${[0, 1, 2].map(i => {
          const y = -i * 34, s = 1 - i * 0.16;
          return `<g transform="translate(0, ${y}) scale(${s})">
            <rect x="-44" y="-34" width="88" height="34" rx="2" fill="#dc2626" stroke="#0b2239" stroke-width="2.8"/>
            <rect x="-34" y="-29" width="68" height="22" fill="#fef08a" stroke="#0b2239" stroke-width="2"/>
            ${[-22, -7, 8, 23].map(x => `<rect x="${x}" y="-27" width="5" height="18" fill="#78350f"/>`).join('')}
            <path d="M-62 -34 Q-26 -38 0 -56 Q26 -38 62 -34 L46 -26 H-46 Z" fill="#1e293b" stroke="#0b2239" stroke-width="2.8" stroke-linejoin="round"/>
            <path d="M-56 -33 Q0 -43 56 -33" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
          </g>`;
        }).join('')}
        <rect x="-12" y="-24" width="24" height="24" rx="3" fill="#1e293b" stroke="#fbbf24" stroke-width="2.2"/>
        <!-- 塔顶瞬时变化率切线金刃 -->
        <circle cx="0" cy="-146" r="6" fill="#fde047" stroke="#0b2239" stroke-width="2.2"/>
        <line x1="-58" y1="-128" x2="58" y2="-164" stroke="#5eead4" stroke-width="3.2" stroke-dasharray="7 5"/>
      </g>
    </svg>`,

    // 05 选择性必修第三册：高斯极光岛（冰川雪松 + 杨辉三角发光冰晶金字塔 + 正态分布钟形极光护盾穹顶）
    xb3: () => `<svg viewBox="0 -18 320 256" aria-hidden="true">
      ${richShore('#5eead4', '#e0f2fe', '#ccfbf1', '#0d9488', '#083344', '#22d3ee')}
      ${cragPeak(72, 152, 86, 94, '#155e75', '#67e8f9', true)}
      ${cragPeak(246, 152, 86, 90, '#164e63', '#22d3ee', true)}
      ${pineTree(54, 158, 0.9, true)}${pineTree(264, 158, 0.9, true)}
      <!-- 正态分布钟形曲线极光能量护盾 -->
      <path d="M44 148 C88 148, 114 20, 160 20 C206 20, 232 148, 276 148" fill="rgba(94,234,212,0.16)" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
      <path d="M44 148 C88 148, 114 20, 160 20 C206 20, 232 148, 276 148" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="6 6"/>
      <!-- 杨辉三角双切面冰晶金字塔圣殿 -->
      <g transform="translate(160, 156)">
        <polygon points="-64,0 0,-116 64,0" fill="#38bdf8" stroke="#0b2239" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="0,-116 64,0 12,0" fill="#0284c7" opacity="0.68"/>
        <polygon points="-64,0 0,-116 -12,0" fill="#bae6fd" opacity="0.55"/>
        <!-- 杨辉三角排列发光星珠 (1 / 1 1 / 1 2 1 / 1 3 3 1) -->
        ${[[0, -88], [-15, -62], [15, -62], [-30, -36], [0, -36], [30, -36], [-44, -12], [-15, -12], [15, -12], [44, -12]].map(([cx, cy], idx) =>
          `<circle cx="${cx}" cy="${cy}" r="${idx === 4 ? 6.2 : 4.6}" fill="${idx === 4 ? '#fde047' : '#fffbeb'}" stroke="#0b2239" stroke-width="2"/>`
        ).join('')}
        <circle cx="0" cy="-124" r="7" fill="#fde047" stroke="#0b2239" stroke-width="2.4"/>
      </g>
    </svg>`
  };

  // 8. 景深悬崖 + 母子双星鲸 + 极光镜面夜海动态 Canvas 画卷
  function initSkySea(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, stars = [], meteors = [];

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      stars = Array.from({ length: 155 }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H * 0.46,
        r: Math.random() * 1.9 + 0.4,
        phase: Math.random() * Math.PI * 2,
        cross: i % 10 === 0
      }));
    }
    resize();
    window.addEventListener('resize', resize);

    function drawStar(x, y, r, col) {
      ctx.fillStyle = col;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const rad = i % 2 ? r * 0.28 : r;
        const px = x + Math.sin(a) * rad, py = y + Math.cos(a) * rad;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }

    function drawConstellationWhale(x, y, s, t, withConstellation = true) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.rotate(0.05 * Math.cos(t) - 0.05);

      const g = ctx.createRadialGradient(0, -10, 8, 0, -10, 155);
      g.addColorStop(0, 'rgba(94, 234, 212, 0.34)');
      g.addColorStop(1, 'rgba(94, 234, 212, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(-160, -160, 320, 320);

      const bodyGrad = ctx.createLinearGradient(0, -68, 0, 48);
      bodyGrad.addColorStop(0, '#a7f3d0');
      bodyGrad.addColorStop(0.45, '#38bdf8');
      bodyGrad.addColorStop(1, '#1e3a8a');

      // 摆动尾鳍
      ctx.save();
      ctx.translate(-88, -2);
      ctx.rotate(0.16 * Math.sin(t * 1.4));
      const tail = new Path2D('M12 16 Q-22 12 -36 -24 Q-62 -21 -79 -55 Q-46 -55 -31 -37 Q-29 -65 1 -76 Q-2 -40 -21 -24 Q-13 -5 18 -7 Z');
      ctx.fillStyle = bodyGrad; ctx.fill(tail);
      ctx.strokeStyle = '#08254d'; ctx.lineWidth = 2.6; ctx.stroke(tail);
      ctx.restore();

      // 鲸身与腹部浅色条纹
      const body = new Path2D('M-108 -16 C-45 6 -37 -83 60 -61 C110 -52 128 -2 101 27 C69 61 -4 47 -45 30 Q-87 15 -104 12 Z');
      ctx.fillStyle = bodyGrad; ctx.fill(body);
      ctx.strokeStyle = '#08254d'; ctx.lineWidth = 2.8; ctx.stroke(body);

      const belly = new Path2D('M-91 9 Q-18 30 8 19 Q76 36 111 0 Q91 68 -23 35 Q-62 21 -91 9 Z');
      ctx.fillStyle = 'rgba(224, 242, 254, 0.85)'; ctx.fill(belly);

      // 胸鳍
      ctx.save();
      ctx.translate(10, 14);
      ctx.rotate(0.12 * Math.cos(t * 1.6));
      const fin = new Path2D('M-26 -8 Q-36 24 -80 44 Q-32 60 7 8 Z');
      ctx.fillStyle = '#1d4ed8'; ctx.fill(fin);
      ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 1.8; ctx.stroke(fin);
      ctx.restore();

      if (withConstellation) {
        const pts = [[-72, -1], [-42, -13], [-20, -6], [4, -35], [28, -23], [55, -42], [84, -22]];
        ctx.strokeStyle = 'rgba(254, 249, 195, 0.72)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        pts.forEach(([px, py], i) => i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py));
        ctx.stroke();
        pts.forEach(([px, py], i) => drawStar(px, py, i % 2 ? 6.5 : 4.2, '#fef9c3'));
      }

      ctx.fillStyle = '#08254d';
      ctx.beginPath(); ctx.arc(69, -4, 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(71, -6, 2.1, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function drawCliff(x, y, s, dir) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s * dir, s);
      const p1 = new Path2D('M-8 0 L-10 -165 L38 -146 L82 -68 L132 -62 L162 -24 L198 0 Z');
      ctx.fillStyle = '#071c3b'; ctx.fill(p1);
      const p2 = new Path2D('M36 -146 L80 -68 L58 -54 L108 -14 L68 -28 L26 -84 Z');
      ctx.fillStyle = '#113a63'; ctx.fill(p2);
      const p3 = new Path2D('M-2 -156 L38 -146 L70 -78 L34 -90 Z');
      ctx.fillStyle = 'rgba(125, 211, 252, 0.28)'; ctx.fill(p3);
      ctx.restore();
    }

    let t = 0;
    function frame() {
      t += 0.014;
      const hy = H * 0.43;

      // 1. 极光渐变天穹
      const sky = ctx.createLinearGradient(0, 0, 0, hy);
      sky.addColorStop(0, '#061230');
      sky.addColorStop(0.45, '#133b78');
      sky.addColorStop(0.82, '#1c7c93');
      sky.addColorStop(1, '#7ef3e1');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, hy + 2);

      // 2. 丝绸极光光幕
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 4; i++) {
        const g = ctx.createLinearGradient(0, hy * 0.06, 0, hy * 0.95);
        g.addColorStop(0, 'rgba(56,189,248,0)');
        g.addColorStop(0.5, i % 2 ? 'rgba(94, 234, 212, 0.17)' : 'rgba(192, 132, 252, 0.14)');
        g.addColorStop(1, 'rgba(56,189,248,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, hy);
        for (let x = 0; x <= W; x += 56) {
          ctx.lineTo(x, hy * (0.34 + 0.12 * i) + Math.sin(x * 0.004 + t + i * 1.4) * 32);
        }
        ctx.lineTo(W, hy);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 3. 闪烁星野与鎏金弯月
      stars.forEach(s => {
        const a = 0.38 + 0.62 * Math.abs(Math.sin(t * 1.3 + s.phase));
        if (s.cross) drawStar(s.x, s.y, s.r * 3.1, `rgba(254, 249, 195, ${a})`);
        else {
          ctx.fillStyle = `rgba(224, 242, 254, ${a})`;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        }
      });

      const mx = W * 0.83, my = hy * 0.34;
      const mg = ctx.createRadialGradient(mx, my, 4, mx, my, 95);
      mg.addColorStop(0, 'rgba(254, 243, 199, 0.62)');
      mg.addColorStop(1, 'rgba(254, 243, 199, 0)');
      ctx.fillStyle = mg; ctx.fillRect(mx - 95, my - 95, 190, 190);
      ctx.fillStyle = '#fef9c3';
      ctx.beginPath(); ctx.arc(mx, my, 25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#11346a';
      ctx.beginPath(); ctx.arc(mx + 10, my - 7, 22, 0, Math.PI * 2); ctx.fill();

      // 4. 偶发流星
      if (Math.random() < 0.014 && meteors.length < 2) {
        meteors.push({ x: Math.random() * W * 0.75 + W * 0.15, y: Math.random() * hy * 0.38, vx: -9.5, vy: 4, life: 1 });
      }
      meteors.forEach(m => {
        m.x += m.vx; m.y += m.vy; m.life -= 0.028;
        ctx.strokeStyle = `rgba(254, 249, 195, ${Math.max(0, m.life)})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 6, m.y - m.vy * 6); ctx.stroke();
      });
      meteors = meteors.filter(m => m.life > 0);

      // 5. 远山层叠与两侧近景海湾悬崖（强景深透视）
      ctx.fillStyle = 'rgba(13, 42, 82, 0.58)';
      ctx.beginPath(); ctx.moveTo(0, hy);
      for (let x = 0; x <= W; x += 44) {
        ctx.lineTo(x, hy - 14 - Math.abs(Math.sin(x * 0.007)) * 34 - Math.abs(Math.cos(x * 0.018)) * 16);
      }
      ctx.lineTo(W, hy); ctx.closePath(); ctx.fill();

      const cliffScale = Math.min(W / 1250, hy / 250);
      drawCliff(0, hy + 2, cliffScale * 0.78, 1);
      drawCliff(W, hy + 2, cliffScale * 0.92, -1);

      // 6. 镜面深蓝星海 + 月光水路波光
      const sea = ctx.createLinearGradient(0, hy, 0, H);
      sea.addColorStop(0, '#1782a4');
      sea.addColorStop(0.28, '#10537d');
      sea.addColorStop(0.74, '#09294d');
      sea.addColorStop(1, '#05152d');
      ctx.fillStyle = sea;
      ctx.fillRect(0, hy, W, H - hy);

      ctx.fillStyle = 'rgba(167, 243, 208, 0.68)';
      ctx.fillRect(0, hy - 1, W, 2.4);

      for (let i = 0; i < 75; i++) {
        const z = ((i * 0.0135 + t * 0.025) % 1);
        const y = hy + (H - hy) * (z * z);
        const nearMoon = i % 3 === 0;
        const x = nearMoon
          ? mx + Math.sin(i * 4.3 + t) * W * (0.04 + z * 0.14)
          : ((i * 197.3) % W);
        const len = (nearMoon ? 18 : 10) + z * 54;
        ctx.fillStyle = nearMoon
          ? `rgba(254, 243, 199, ${0.14 + (1 - z) * 0.25})`
          : `rgba(153, 246, 228, ${0.08 + (1 - z) * 0.18})`;
        ctx.fillRect(x - len / 2, y, len, 1.4 + z * 1.8);
      }

      // 7. 母子双星鲸在天际伴游 + 星尘尾迹
      const wx = ((t * 36) % (W + 460)) - 230;
      const wy = hy * 0.60 + Math.sin(t * 1.5) * 15;
      const ws = Math.min(0.88, Math.max(0.48, W / 1580));
      for (let j = 0; j < 10; j++) {
        const d = (t * 0.4 + j * 0.1) % 1;
        drawStar(wx - ws * (110 + 140 * d), wy + Math.sin(j * 2.4 + t * 2) * 16, ws * 5 * (1 - d), 'rgba(254,249,195,0.75)');
      }
      drawConstellationWhale(wx, wy, ws, t, true);
      drawConstellationWhale(wx - ws * 135, wy + ws * 44, ws * 0.46, t + 0.9, false);

      requestAnimationFrame(frame);
    }
    frame();
  }

  return { icon, compassSVG, shipSVG, pilotBustSVG, bossSVG, BOOK_ISLANDS, initSkySea };
})();
