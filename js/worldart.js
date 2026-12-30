/* =========================================================
   数界纪元 v9.0 · 晨曦海蓝绘本典藏版美术引擎 (WorldArt)
   - 明朗清透白天/晨曦水彩动态海面（天青渐变、丁达尔晨光、水彩白云、白鸥、远山薄雾、水彩蓝鲸）
   - 彻底告别粗黑描边简笔画：无黑线柔和光影切面《纪念碑谷》×水彩绘本五岛
   - 预留 assets/ 高清原画自动挂载槽位（放入 PNG 即可零改码自动替换）
   ========================================================= */

const WorldArt = (() => {
  let svgUid = 0;
  const ICONS = {
    crystal: `<path d="M12 2L20 9L12 22L4 9Z" fill="#0ea5e9" opacity="0.88"/><path d="M12 2L16 9L12 22L8 9Z" fill="#bae6fd" opacity="0.78"/>`,
    star: `<polygon points="12,2 15.1,8.3 22,9.3 17,14.1 18.2,21 12,17.7 5.8,21 7,14.1 2,9.3 8.9,8.3" fill="#f59e0b"/>`,
    bolt: `<polygon points="13,2 4,14 11,14 10,22 20,10 13,10" fill="#f59e0b"/>`,
    map: `<polygon points="2,6 8,3 16,6 22,3 22,18 16,21 8,18 2,21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><line x1="8" y1="3" x2="8" y2="18" stroke="currentColor" stroke-width="1.6"/><line x1="16" y1="6" x2="16" y2="21" stroke="currentColor" stroke-width="1.6"/>`,
    whale: `<path d="M3 14C6 14 7 7 15 8C19 8.5 21 12 19 15C16.5 18 10 17 7 15.5L3 18L4.5 14Z" fill="#0ea5e9" opacity="0.22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="16.2" cy="11.5" r="1.2" fill="currentColor"/>`,
    gacha: `<path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6Z" fill="currentColor"/><circle cx="19" cy="5" r="1.5" fill="#fbbf24"/>`,
    arena: `<path d="M12 2C16.5 4 19 8 19 13L15 17L12 15L9 17L5 13C5 8 7.5 4 12 2Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.2" fill="#f59e0b"/>`,
    book: `<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20V20H6.5A2.5 2.5 0 0 1 4 17.5V5.5Z" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20" fill="none" stroke="currentColor" stroke-width="1.7"/><line x1="8" y1="7.5" x2="16" y2="7.5" stroke="currentColor" stroke-width="1.7"/>`,
    formula: `<polygon points="3,20 20,20 3,4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><line x1="8" y1="20" x2="8" y2="16" stroke="currentColor" stroke-width="1.6"/><line x1="13" y1="20" x2="13" y2="17" stroke="currentColor" stroke-width="1.6"/>`,
    bottle: `<path d="M9 3H15V6L18 10V19A2 2 0 0 1 16 21H8A2 2 0 0 1 6 19V10L9 6V3Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M8.5 14.5C10.5 13 13.5 16 15.5 14.5" fill="none" stroke="#0d9488" stroke-width="1.8" stroke-linecap="round"/>`,
    teacher: `<rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/><line x1="8" y1="20" x2="16" y2="20" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><line x1="12" y1="16" x2="12" y2="20" stroke="currentColor" stroke-width="1.9"/><path d="M7 11L10.5 8L13.5 10.5L17 7" fill="none" stroke="#0d9488" stroke-width="1.8" stroke-linecap="round"/>`,
    sound: `<polygon points="4,9 8,9 13,5 13,19 8,15 4,15" fill="currentColor"/><path d="M16.5 8.5A5 5 0 0 1 16.5 15.5M19 6A8.5 8.5 0 0 1 19 18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>`,
    mute: `<polygon points="4,9 8,9 13,5 13,19 8,15 4,15" fill="currentColor"/><line x1="16" y1="9" x2="21" y2="15" stroke="#e11d48" stroke-width="2" stroke-linecap="round"/><line x1="21" y1="9" x2="16" y2="15" stroke="#e11d48" stroke-width="2" stroke-linecap="round"/>`,
    full: `<path d="M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
    play: `<polygon points="6,4 20,12 6,20" fill="currentColor"/>`,
    hint: `<path d="M9 18H15M10 21H14M12 3A6 6 0 0 0 8.5 13.9C9.1 14.5 9.5 15.2 9.5 16H14.5C14.5 15.2 14.9 14.5 15.5 13.9A6 6 0 0 0 12 3Z" fill="none" stroke="#d97706" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
    pen: `<path d="M4 20L8.5 19L19 8.5L15.5 5L5 15.5L4 20Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><line x1="13.5" y1="7" x2="17" y2="10.5" stroke="currentColor" stroke-width="1.7"/>`,
    clock: `<circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="1.9"/><polyline points="12,9 12,13 15,15" fill="none" stroke="#d97706" stroke-width="1.9" stroke-linecap="round"/><line x1="9" y1="2" x2="15" y2="2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>`,
    check: `<polyline points="5,12.5 10,17.5 19,6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
    lock: `<rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M8 11V7A4 4 0 0 1 16 7V11" fill="none" stroke="currentColor" stroke-width="1.9"/>`,
    helm: `<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" stroke-width="1.6"/><line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="1.6"/>`
  };

  function icon(name, size = 17) {
    return `<svg class="wa-ico" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${ICONS[name] || ICONS.star}</svg>`;
  }

  // 晨曦鎏金星海罗盘（全局唯一渐变ID，避免多实例冲突）
  function compassSVG() {
    const u = ++svgUid;
    return `<svg viewBox="-52 -52 104 104" width="40" height="40" aria-hidden="true">
      <defs>
        <linearGradient id="cgM_${u}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
        <linearGradient id="cgS_${u}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0d9488"/>
        </linearGradient>
      </defs>
      <circle cx="0" cy="0" r="42" fill="#f0fdfa" stroke="url(#cgM_${u})" stroke-width="3.5"/>
      <circle cx="0" cy="0" r="33" fill="none" stroke="#7dd3fc" stroke-width="1.2" stroke-dasharray="3 4"/>
      <polygon points="0,-46 7,-7 0,0 -7,-7" fill="url(#cgM_${u})"/>
      <polygon points="0,46 7,7 0,0 -7,7" fill="url(#cgS_${u})"/>
      <polygon points="-46,0 -7,-7 0,0 -7,7" fill="#93c5fd"/>
      <polygon points="46,0 7,-7 0,0 7,7" fill="url(#cgM_${u})"/>
      <circle cx="0" cy="0" r="7.5" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
      <circle cx="0" cy="0" r="3.2" fill="#0d9488"/>
    </svg>`;
  }

  // 晨曦白帆木舰 SVG（无粗黑线、柔和晨光帆面层次）
  function shipSVG() {
    return `<svg viewBox="0 0 180 150" aria-hidden="true">
      <defs>
        <linearGradient id="mSail1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="70%" stop-color="#fef3c7"/><stop offset="100%" stop-color="#fcd34d"/>
        </linearGradient>
        <linearGradient id="mSail2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#a5f3fc"/><stop offset="100%" stop-color="#0ea5e9"/>
        </linearGradient>
        <linearGradient id="mHull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d9824b"/><stop offset="100%" stop-color="#7c3a1d"/>
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="128" rx="68" ry="10" fill="rgba(255,255,255,0.45)"/>
      <path d="M88 14 V110" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
      <path d="M86 16 L46 23 L86 32 Z" fill="#f97316"/>
      <path d="M82 38 Q68 74 28 96 L82 91 Z" fill="url(#mSail1)"/>
      <path d="M93 26 Q132 48 148 94 L93 87 Q106 66 93 26 Z" fill="url(#mSail1)"/>
      <path d="M98 40 Q122 57 134 81 L104 77 Q108 59 98 40 Z" fill="url(#mSail2)" opacity="0.72"/>
      <path d="M22 99 Q86 112 156 97 L136 122 Q90 134 44 122 Z" fill="url(#mHull)"/>
      <path d="M31 105 Q86 116 146 103" fill="none" stroke="#fef08a" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M18 125 Q50 134 84 128 T156 124" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.88"/>
    </svg>`;
  }

  // 高雅领航员星海徽章（彻底告别幼稚圆脸简笔画！预留 assets/pilot_<id>.png 原画无缝挂载）
  function pilotBustSVG(avatarId = 'nova') {
    const map = {
      nova:    { name: '林澈', c1: '#0ea5e9', c2: '#0369a1', accent: '#fde68a', emblem: 'M0,-28 L7,-7 L28,0 L7,7 L0,28 L-7,7 L-28,0 L-7,-7 Z' },
      lyra:    { name: '苏璃', c1: '#6366f1', c2: '#4338ca', accent: '#f9a8d4', emblem: 'M0,-26 C15,-26 26,-15 26,0 C26,15 15,26 0,26 C-15,26 -26,15 -26,0 C-26,-15 -15,-26 0,-26 Z M0,-14 L12,10 L-12,10 Z' },
      kestrel: { name: '陆燃', c1: '#f59e0b', c2: '#b45309', accent: '#fef08a', emblem: 'M0,-26 L23,-13 L23,13 L0,26 L-23,13 L-23,-13 Z' },
      selene:  { name: '洛汐', c1: '#14b8a6', c2: '#0f766e', accent: '#fde68a', emblem: 'M-24,14 C-10,14 -8,-22 0,-22 C8,-22 10,14 24,14' }
    };
    const p = map[avatarId] || map.nova;
    const gid = `pb_${avatarId}_${++svgUid}`;
    return `<div class="art-slot pilot-slot" data-asset="assets/pilot_${avatarId}.png">
      <svg viewBox="0 0 140 140" aria-hidden="true">
        <defs>
          <radialGradient id="${gid}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="${p.c1}"/>
            <stop offset="100%" stop-color="${p.c2}"/>
          </radialGradient>
        </defs>
        <circle cx="70" cy="70" r="62" fill="#ffffff" opacity="0.92"/>
        <circle cx="70" cy="70" r="56" fill="url(#${gid})"/>
        <circle cx="70" cy="70" r="48" fill="none" stroke="${p.accent}" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.85"/>
        <!-- 优雅领航员披风剪影与几何星徽 -->
        <path d="M36 112 C42 86, 54 78, 70 78 C86 78, 98 86, 104 112 Q70 126 36 112 Z" fill="rgba(255,255,255,0.22)"/>
        <g transform="translate(70, 64)">
          <path d="${p.emblem}" fill="${avatarId === 'selene' ? 'none' : p.accent}" stroke="${p.accent}" stroke-width="${avatarId === 'selene' ? '4.5' : '1.5'}" stroke-linecap="round" opacity="0.95"/>
        </g>
        <circle cx="70" cy="64" r="6" fill="#ffffff"/>
        <text x="70" y="109" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" letter-spacing="2">${p.name}</text>
      </svg>
    </div>`;
  }

  // 优雅几何圣殿守护者（无粗黑边，用于关卡 BOSS 栏）
  function bossSVG(chapId = '') {
    let c1 = '#0ea5e9', c2 = '#0369a1', gold = '#f59e0b';
    if (chapId.startsWith('ch')) { c1 = '#8b5cf6'; c2 = '#5b21b6'; gold = '#fbbf24'; }
    else if (chapId.startsWith('xb1')) { c1 = '#f59e0b'; c2 = '#b45309'; gold = '#38bdf8'; }
    else if (chapId.startsWith('xb2')) { c1 = '#f43f5e'; c2 = '#be123c'; gold = '#fde68a'; }
    else if (chapId.startsWith('xb3')) { c1 = '#14b8a6'; c2 = '#0f766e'; gold = '#fde047'; }
    return `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
      <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" fill="${c2}" opacity="0.92"/>
      <polygon points="32,4 56,18 32,32 8,18" fill="${c1}"/>
      <polygon points="32,14 46,24 42,44 22,44 18,24" fill="#fffdf8" opacity="0.9"/>
      <circle cx="32" cy="31" r="8" fill="${c1}"/>
      <circle cx="32" cy="31" r="3.5" fill="${gold}"/>
    </svg>`;
  }

  // 《纪念碑谷》×水彩绘本风：无粗黑线、柔和晨光体积切面底座
  function watercolorBase(id, waterTint, sandLight, grassLight, grassMid, cliffLight, cliffDark) {
    return `
      <defs>
        <linearGradient id="wb_${id}_g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${grassLight}"/><stop offset="100%" stop-color="${grassMid}"/>
        </linearGradient>
        <linearGradient id="wb_${id}_c" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${cliffLight}"/><stop offset="100%" stop-color="${cliffDark}"/>
        </linearGradient>
      </defs>
      <!-- 翡翠浅滩水晕与柔和白沫 -->
      <ellipse cx="160" cy="186" rx="144" ry="27" fill="${waterTint}" opacity="0.34"/>
      <ellipse cx="160" cy="181" rx="132" ry="22" fill="#ffffff" opacity="0.72"/>
      <ellipse cx="160" cy="178" rx="122" ry="19" fill="${sandLight}"/>
      <!-- 无黑线柔和渐变浮空岩层 -->
      <path d="M42 168 L74 202 L116 196 L156 226 L198 208 L236 196 L276 168 Z" fill="url(#wb_${id}_c)"/>
      <path d="M42 168 L116 196 L156 226 L152 174 Z" fill="#ffffff" opacity="0.24"/>
      <path d="M156 226 L198 208 L276 168 L164 176 Z" fill="#0f2942" opacity="0.14"/>
      <!-- 岛屿温柔草坡 -->
      <path d="M36 162 Q58 134 160 132 Q262 134 284 162 Q256 184 160 186 Q64 184 36 162 Z" fill="url(#wb_${id}_g)"/>
      <ellipse cx="160" cy="154" rx="108" ry="18" fill="#ffffff" opacity="0.22"/>
    `;
  }

  function softTree(x, y, s = 1, cLight = '#6ee7b7', cDark = '#0d9488') {
    return `<g transform="translate(${x},${y}) scale(${s})">
      <rect x="-2.5" y="-10" width="5" height="11" rx="2" fill="#9a6b4c"/>
      <polygon points="0,-54 -16,-14 0,-10" fill="${cLight}"/>
      <polygon points="0,-54 16,-14 0,-10" fill="${cDark}"/>
    </g>`;
  }

  // 全五座高清手绘吉卜力水彩透明底原画（大满贯集齐！）
  const HD_ISLANDS = {
    b1: 'assets/island_b1.png?v=9.3',
    b2: 'assets/island_b2.png?v=9.3',
    xb1: 'assets/island_xb1.png?v=9.3',
    xb2: 'assets/island_xb2.png?v=9.3',
    xb3: 'assets/island_xb3.png?v=9.3'
  };

  function wrapIsland(id, fallbackSvg) {
    if (HD_ISLANDS[id]) {
      return `<div class="art-slot island-slot has-hd"><img class="hd-art" src="${HD_ISLANDS[id]}" alt="" loading="eager" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='block';this.parentElement.classList.remove('has-hd');" /><div class="island-fallback" style="display:none;width:100%;height:100%">${fallbackSvg}</div></div>`;
    }
    return `<div class="art-slot island-slot">${fallbackSvg}</div>`;
  }

  // 5 座「高清手绘水彩原画 / 无黑线晨曦水彩体积」奇幻海岛
  const BOOK_ISLANDS = {
    b1: () => wrapIsland('b1', `<svg viewBox="0 -16 320 250" aria-hidden="true">
        ${watercolorBase('b1', '#5eead4', '#fef3c7', '#86efac', '#10b981', '#cbd5e1', '#64748b')}
        <!-- 晨光远近双切面翠峰 -->
        <polygon points="88,82 48,154 88,154" fill="#34d399"/><polygon points="88,82 132,154 88,154" fill="#0f766e"/>
        <polygon points="228,88 188,154 228,154" fill="#2dd4bf"/><polygon points="228,88 268,154 228,154" fill="#115e59"/>
        ${softTree(62, 160, 0.85)}${softTree(252, 158, 0.9)}
        <!-- 晨曦正弦金虹桥 -->
        <path d="M56 136 Q108 68 160 120 T264 104" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" opacity="0.88"/>
        <path d="M56 136 Q108 68 160 120 T264 104" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        <!-- 无黑线红白风车灯塔 -->
        <g transform="translate(158, 156)">
          <polygon points="-28,0 -17,-86 0,-86 0,0" fill="#fffdf8"/>
          <polygon points="0,-86 17,-86 28,0 0,0" fill="#e2e8f0"/>
          <polygon points="-24,-22 22,-36 25,-20 -26,-6" fill="#fb7185" opacity="0.9"/>
          <polygon points="-20,-58 18,-70 20,-55 -22,-43" fill="#fb7185" opacity="0.9"/>
          <rect x="-22" y="-92" width="44" height="7" rx="3" fill="#fbbf24"/>
          <rect x="-16" y="-114" width="32" height="22" rx="3" fill="#fef08a"/>
          <polygon points="-24,-114 0,-136 0,-114" fill="#f43f5e"/>
          <polygon points="0,-136 24,-114 0,-114" fill="#be123c"/>
          <g transform="translate(0, -60) rotate(22)">
            ${[0, 90, 180, 270].map(d => `<g transform="rotate(${d})">
              <rect x="-1.5" y="-48" width="3" height="48" fill="#b45309"/>
              <polygon points="2,-12 15,-14 17,-46 2,-44" fill="#ffffff" opacity="0.95"/>
              <polygon points="2,-36 16,-38 17,-46 2,-44" fill="#38bdf8"/>
            </g>`).join('')}
            <circle cx="0" cy="0" r="6.5" fill="#f59e0b"/>
          </g>
        </g>
      </svg>`),

    b2: () => wrapIsland('b2', `<svg viewBox="0 -16 320 250" aria-hidden="true">
        ${watercolorBase('b2', '#93c5fd', '#fef9c3', '#c7d2fe', '#6366f1', '#94a3b8', '#475569')}
        <polygon points="78,78 40,154 78,154" fill="#a5b4fc"/><polygon points="78,78 118,154 78,154" fill="#4f46e5"/>
        <polygon points="240,86 202,154 240,154" fill="#818cf8"/><polygon points="240,86 276,154 240,154" fill="#4338ca"/>
        <!-- 晶莹天蓝瀑布 -->
        <path d="M108 152 Q100 186 108 224 L132 224 Q124 186 130 152 Z" fill="#38bdf8" opacity="0.82"/>
        <path d="M116 154 Q110 186 117 222" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        <!-- 象牙白帕特农立体神殿 + 悬浮水晶立方体 -->
        <g transform="translate(166, 154)">
          <rect x="-60" y="-12" width="120" height="12" rx="3" fill="#fef3c7"/>
          <rect x="-52" y="-20" width="104" height="8" rx="2" fill="#ffffff"/>
          <rect x="-44" y="-72" width="88" height="52" fill="#312e81" opacity="0.85"/>
          ${[-40, -15, 10, 35].map(x => `<rect x="${x}" y="-72" width="11" height="52" fill="#ffffff"/><rect x="${x + 6}" y="-72" width="5" height="52" fill="#cbd5e1"/>`).join('')}
          <polygon points="-62,-74 0,-108 0,-74" fill="#fde68a"/>
          <polygon points="0,-108 62,-74 0,-74" fill="#f59e0b"/>
          <g transform="translate(0, -130)">
            <ellipse cx="0" cy="4" rx="44" ry="11" fill="none" stroke="#f59e0b" stroke-width="2.4" transform="rotate(-12)"/>
            <polygon points="0,-22 20,-11 0,0 -20,-11" fill="#bae6fd"/>
            <polygon points="-20,-11 0,0 0,22 -20,11" fill="#38bdf8"/>
            <polygon points="20,-11 0,0 0,22 20,11" fill="#6366f1"/>
          </g>
        </g>
      </svg>`),

    xb1: () => wrapIsland('xb1', `<svg viewBox="0 -16 320 250" aria-hidden="true">
        ${watercolorBase('xb1', '#7dd3fc', '#fef3c7', '#fde68a', '#f59e0b', '#cbd5e1', '#64748b')}
        <polygon points="74,64 36,154 74,154" fill="#bae6fd"/><polygon points="74,64 114,154 74,154" fill="#3b82f6"/>
        <polygon points="74,64 58,98 74,92 89,98" fill="#ffffff"/>
        <polygon points="242,74 206,154 242,154" fill="#93c5fd"/><polygon points="242,74 276,154 242,154" fill="#2563eb"/>
        <polygon points="242,74 228,104 242,98 255,104" fill="#ffffff"/>
        ${softTree(56, 160, 0.85, '#bae6fd', '#0284c7')}${softTree(260, 158, 0.85, '#bae6fd', '#0284c7')}
        <!-- 晴空蓝白皇家天文台 -->
        <g transform="translate(160, 156)">
          <rect x="-54" y="-52" width="54" height="52" fill="#fffdf8"/>
          <rect x="0" y="-52" width="54" height="52" fill="#e2e8f0"/>
          <path d="M-54 -54 A54 54 0 0 1 54 -54 Z" fill="#38bdf8"/>
          <path d="M0 -108 A54 54 0 0 1 54 -54 L0 -54 Z" fill="#0284c7"/>
          <rect x="-60" y="-58" width="120" height="9" rx="4" fill="#f59e0b"/>
          <rect x="-14" y="-34" width="28" height="34" rx="14" fill="#1e3a8a"/>
          <g transform="translate(12, -84) rotate(-28)">
            <polygon points="56,-12 120,-34 120,34 56,12" fill="#38bdf8" opacity="0.22"/>
            <rect x="-6" y="-8" width="44" height="16" rx="3" fill="#fbbf24"/>
            <rect x="28" y="-11" width="32" height="22" rx="3" fill="#0284c7"/>
          </g>
          <ellipse cx="0" cy="-68" rx="84" ry="20" fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="9 6" transform="rotate(-12)"/>
          <circle cx="72" cy="-84" r="7" fill="#0ea5e9"/>
        </g>
      </svg>`),

    xb2: () => wrapIsland('xb2', `<svg viewBox="0 -16 320 250" aria-hidden="true">
        ${watercolorBase('xb2', '#fbcfe8', '#fef3c7', '#fecdd3', '#fb7185', '#cbd5e1', '#64748b')}
        <polygon points="82,78 44,154 82,154" fill="#fda4af"/><polygon points="82,78 122,154 82,154" fill="#e11d48"/>
        <polygon points="236,84 198,154 236,154" fill="#f9a8d4"/><polygon points="236,84 274,154 236,154" fill="#be185d"/>
        <!-- 淡雅水彩粉樱 -->
        <g transform="translate(68, 156)">
          <path d="M0 0 L-3 -26 L-18 -42 M-3 -18 L14 -42" fill="none" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
          <circle cx="-16" cy="-44" r="15" fill="#fbcfe8"/><circle cx="14" cy="-42" r="13" fill="#fce7f3"/><circle cx="-1" cy="-54" r="16" fill="#f9a8d4"/>
        </g>
        <g transform="translate(250, 154) scale(0.9)">
          <path d="M0 0 L3 -26 L18 -42 M3 -18 L-14 -42" fill="none" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
          <circle cx="16" cy="-44" r="15" fill="#fbcfe8"/><circle cx="-14" cy="-42" r="13" fill="#fce7f3"/><circle cx="1" cy="-54" r="16" fill="#f9a8d4"/>
        </g>
        <!-- 朱红暖金三层飞檐塔 -->
        <g transform="translate(160, 154)">
          <line x1="0" y1="-112" x2="0" y2="-144" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>
          ${[0, 1, 2].map(i => {
            const y = -i * 34, s = 1 - i * 0.16;
            return `<g transform="translate(0, ${y}) scale(${s})">
              <rect x="-42" y="-34" width="42" height="34" fill="#f43f5e"/>
              <rect x="0" y="-34" width="42" height="34" fill="#be123c"/>
              <rect x="-30" y="-28" width="60" height="20" fill="#fef3c7"/>
              <path d="M-60 -34 Q-24 -38 0 -55 L0 -26 H-44 Z" fill="#334155"/>
              <path d="M0 -55 Q24 -38 60 -34 L44 -26 H0 Z" fill="#1e293b"/>
              <path d="M-54 -33 Q0 -42 54 -33" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>
            </g>`;
          }).join('')}
          <circle cx="0" cy="-144" r="5.5" fill="#f59e0b"/>
          <line x1="-58" y1="-126" x2="58" y2="-162" stroke="#0d9488" stroke-width="3" stroke-dasharray="7 5"/>
        </g>
      </svg>`),

    xb3: () => wrapIsland('xb3', `<svg viewBox="0 -16 320 250" aria-hidden="true">
        ${watercolorBase('xb3', '#99f6e4', '#f0fdfa', '#ccfbf1', '#14b8a6', '#bae6fd', '#0284c7')}
        <polygon points="74,72 38,154 74,154" fill="#e0f2fe"/><polygon points="74,72 110,154 74,154" fill="#38bdf8"/>
        <polygon points="246,76 210,154 246,154" fill="#bae6fd"/><polygon points="246,76 280,154 246,154" fill="#0ea5e9"/>
        ${softTree(54, 158, 0.85, '#e0f2fe', '#0ea5e9')}${softTree(264, 158, 0.85, '#e0f2fe', '#0ea5e9')}
        <!-- 正态分布晨光虹桥 -->
        <path d="M46 148 C90 148, 114 24, 160 24 C206 24, 230 148, 274 148" fill="rgba(56,189,248,0.12)" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
        <!-- 水晶杨辉三角圣殿 -->
        <g transform="translate(160, 156)">
          <polygon points="-62,0 0,-116 0,0" fill="#bae6fd"/>
          <polygon points="0,-116 62,0 0,0" fill="#38bdf8"/>
          ${[[0, -88], [-15, -62], [15, -62], [-30, -36], [0, -36], [30, -36], [-44, -12], [-15, -12], [15, -12], [44, -12]].map(([cx, cy], idx) =>
            `<circle cx="${cx}" cy="${cy}" r="${idx === 4 ? 5.8 : 4.2}" fill="${idx === 4 ? '#f59e0b' : '#ffffff'}"/>`
          ).join('')}
          <circle cx="0" cy="-124" r="6" fill="#f59e0b"/>
        </g>
      </svg>`)
  };

  // 明朗清透的白天 / 晨曦海蓝水彩动态画卷
  function initSkySea(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, clouds = [], birds = [];

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      clouds = Array.from({ length: 7 }, (_, i) => ({
        x: (i / 7) * (W + 300) - 120,
        y: H * (0.06 + (i % 3) * 0.08),
        s: 0.65 + (i % 4) * 0.22,
        v: 6 + (i % 3) * 4
      }));
      birds = Array.from({ length: 6 }, (_, i) => ({
        x: W * (0.14 + i * 0.14),
        y: H * (0.14 + (i % 3) * 0.06),
        p: i * 1.3
      }));
    }
    resize();
    window.addEventListener('resize', resize);

    function drawCloud(x, y, s) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.arc(0, 0, 36, 0, Math.PI * 2);
      ctx.arc(34, -10, 44, 0, Math.PI * 2);
      ctx.arc(74, -2, 34, 0, Math.PI * 2);
      ctx.arc(100, 10, 24, 0, Math.PI * 2);
      ctx.arc(-28, 10, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawWatercolorWhale(x, y, s, t) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.rotate(0.035 * Math.cos(t));
      const g = ctx.createLinearGradient(0, -50, 0, 40);
      g.addColorStop(0, 'rgba(56, 189, 248, 0.52)');
      g.addColorStop(1, 'rgba(14, 116, 144, 0.38)');
      const body = new Path2D('M-105 -12 C-42 6 -34 -74 56 -54 C104 -44 122 -2 95 24 C64 54 -6 40 -44 26 Q-84 12 -102 10 Z');
      ctx.fillStyle = g; ctx.fill(body);
      ctx.save();
      ctx.translate(-86, -2);
      ctx.rotate(0.14 * Math.sin(t * 1.4));
      const tail = new Path2D('M10 14 Q-20 10 -34 -20 Q-58 -18 -72 -46 Q-42 -46 -28 -30 Q-26 -56 2 -66 Q0 -34 -18 -20 Q-12 -4 14 -6 Z');
      ctx.fillStyle = g; ctx.fill(tail);
      ctx.restore();
      // 柔和白色腹部高光
      const belly = new Path2D('M-84 8 Q-16 26 8 16 Q72 32 104 0 Q84 56 -20 30 Z');
      ctx.fillStyle = 'rgba(255, 255, 255, 0.42)'; ctx.fill(belly);
      ctx.restore();
    }

    let t = 0;
    function frame() {
      t += 0.012;
      const hy = H * 0.36;

      // 1. 清透晨曦天空渐变（天青 -> 薄荷白 -> 暖曦金）
      const sky = ctx.createLinearGradient(0, 0, 0, hy);
      sky.addColorStop(0, '#5ec2eb');
      sky.addColorStop(0.55, '#bdeef2');
      sky.addColorStop(0.88, '#eefcf8');
      sky.addColorStop(1, '#fff6db');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, hy + 2);

      // 2. 晨曦朝阳与柔和丁达尔光芒
      const sx = W * 0.80, sy = hy * 0.62;
      const sg = ctx.createRadialGradient(sx, sy, 12, sx, sy, 220);
      sg.addColorStop(0, 'rgba(255, 250, 214, 0.92)');
      sg.addColorStop(0.35, 'rgba(254, 240, 138, 0.36)');
      sg.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = sg;
      ctx.fillRect(sx - 220, sy - 220, 440, 440);
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath(); ctx.arc(sx, sy, 32, 0, Math.PI * 2); ctx.fill();

      // 3. 飘动水彩白云
      clouds.forEach(c => {
        c.x += c.v * 0.018;
        if (c.x > W + 180) c.x = -180;
        drawCloud(c.x, c.y, c.s);
      });

      // 4. 远山青黛薄雾剪影
      ctx.fillStyle = 'rgba(130, 212, 216, 0.55)';
      ctx.beginPath(); ctx.moveTo(0, hy);
      for (let x = 0; x <= W; x += 48) {
        ctx.lineTo(x, hy - 10 - Math.abs(Math.sin(x * 0.006)) * 28 - Math.abs(Math.cos(x * 0.015)) * 12);
      }
      ctx.lineTo(W, hy); ctx.closePath(); ctx.fill();

      // 飞翔白鸥
      ctx.strokeStyle = 'rgba(20, 78, 108, 0.55)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      birds.forEach(b => {
        const bx = (b.x + t * 14) % (W + 60) - 30;
        const flap = Math.sin(t * 3.8 + b.p) * 4;
        ctx.beginPath();
        ctx.moveTo(bx - 9, b.y + flap);
        ctx.quadraticCurveTo(bx - 4, b.y - 4, bx, b.y);
        ctx.quadraticCurveTo(bx + 4, b.y - 4, bx + 9, b.y + flap);
        ctx.stroke();
      });

      // 5. 明朗清透翡翠-蔚蓝晨曦海面
      const sea = ctx.createLinearGradient(0, hy, 0, H);
      sea.addColorStop(0, '#85ebe5');
      sea.addColorStop(0.26, '#48cde0');
      sea.addColorStop(0.68, '#28a9d6');
      sea.addColorStop(1, '#1a84bd');
      ctx.fillStyle = sea;
      ctx.fillRect(0, hy, W, H - hy);

      // 柔和海平线亮光
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.fillRect(0, hy - 1, W, 2.5);

      // 细腻水彩波光与朝阳倒影金光
      for (let i = 0; i < 82; i++) {
        const z = ((i * 0.0124 + t * 0.018) % 1);
        const y = hy + (H - hy) * (z * z);
        const isSunPath = i % 3 === 0;
        const x = isSunPath
          ? sx + Math.sin(i * 3.7 + t) * W * (0.03 + z * 0.13)
          : ((i * 211.3) % W);
        const len = (isSunPath ? 20 : 12) + z * 54;
        ctx.fillStyle = isSunPath
          ? `rgba(255, 250, 214, ${0.28 + (1 - z) * 0.35})`
          : `rgba(255, 255, 255, ${0.14 + (1 - z) * 0.22})`;
        ctx.fillRect(x - len / 2, y, len, 1.6 + z * 1.8);
      }

      // 优雅水彩蓝鲸剪影游过海面
      const wx = ((t * 28) % (W + 440)) - 220;
      const wy = hy + (H - hy) * 0.56 + Math.sin(t * 1.2) * 8;
      const ws = Math.min(0.75, Math.max(0.45, W / 1650));
      drawWatercolorWhale(wx, wy, ws, t);

      requestAnimationFrame(frame);
    }
    frame();
  }

  return { icon, compassSVG, shipSVG, pilotBustSVG, bossSVG, BOOK_ISLANDS, initSkySea };
})();