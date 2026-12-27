/* =========================================================
   数界纪元 · 必修二星海远征 — 主控状态机与交互系统
   ========================================================= */

const STORAGE_KEY_LEGACY = 'math_odyssey_book2_v1';
const PROFILES_KEY = 'math_odyssey_book2_profiles_v2';

const App = (() => {
  let db = loadDB();
  let currentUser = db.lastUser || '';
  let save = getActiveSave();
  let teacherMode = false;
  let activeBookId = 'all';
  let endlessBookFilter = 'all';

  // 当前关卡上下文
  let curChapter = null;
  let curLevel = null;
  let stepIdx = 0;
  let hearts = 3;
  let combo = 0;
  let stepAnswered = false;
  let sliderState = {};
  let selectedChoice = null;

  // 无尽模式上下文
  let endlessTimerId = null;
  let endlessTime = 60;
  let endlessScore = 0;
  let endlessCombo = 0;
  let endlessCount = 0;
  let endlessRight = 0;
  let curArenaQ = null;

  function createEmptySave() {
    return {
      stars: {},
      xp: 0,
      crystals: 300,   // 新手福利 300 星晶，进游戏就能体验抽卡！
      avatar: 'nova',
      clazz: '',       // 所属班级 / 舰队（选填）
      pinHash: '',     // 可选通行口令哈希（留空则免密）
      souls: [],       // 已收集的数学家星魂 id 列表
      equippedSoul: '',
      codex: [],
      mistakes: [],
      highScore: 0,
      updatedAt: new Date().toLocaleString()
    };
  }

  function hashPin(rawPin) {
    const s = String(rawPin || '').trim();
    if (!s) return '';
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'p_' + (h >>> 0).toString(16);
  }

  function loadDB() {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.users) return parsed;
      }
      // 兼容迁移旧版单人存档
      const oldRaw = localStorage.getItem(STORAGE_KEY_LEGACY);
      if (oldRaw) {
        const oldSave = Object.assign(createEmptySave(), JSON.parse(oldRaw));
        const migrated = { lastUser: '默认领航员', users: { '默认领航员': oldSave } };
        localStorage.setItem(PROFILES_KEY, JSON.stringify(migrated));
        return migrated;
      }
    } catch (_) {}
    return { lastUser: '', users: {} };
  }

  function getActiveSave() {
    if (currentUser && db.users[currentUser]) {
      const u = db.users[currentUser];
      if (u.crystals === undefined) u.crystals = 300;
      if (!u.avatar) u.avatar = 'nova';
      if (!Array.isArray(u.souls)) u.souls = [];
      return u;
    }
    return createEmptySave();
  }

  function persist() {
    if (!currentUser) return;
    save.updatedAt = new Date().toLocaleString();
    db.users[currentUser] = save;
    db.lastUser = currentUser;
    try { localStorage.setItem(PROFILES_KEY, JSON.stringify(db)); } catch (_) {}
  }

  function loginOrCreateUser(rawName, opts = {}) {
    const name = rawName.trim().slice(0, 16);
    if (!name) { toast('请输入有效的领航员代号（1~16字）！'); return { ok: false, msg: '请输入有效的领航员代号（1~16字）！' }; }
    const isNew = !db.users[name];
    const inputPinHash = opts.pin !== undefined ? hashPin(opts.pin) : '';

    if (!isNew) {
      const existing = db.users[name];
      if (existing.pinHash && !opts.bypassPin) {
        if (!inputPinHash) {
          return { ok: false, needPin: true, msg: `账号「${name}」设有通行口令，请在口令栏输入口令后登舰！` };
        }
        if (inputPinHash !== existing.pinHash) {
          return { ok: false, needPin: true, msg: '通行口令不正确，请核对后再试！' };
        }
      } else if (!existing.pinHash && inputPinHash) {
        existing.pinHash = inputPinHash;
      }
      if (opts.avatar) existing.avatar = opts.avatar;
      if (opts.clazz !== undefined && opts.clazz.trim()) existing.clazz = opts.clazz.trim().slice(0, 14);
    } else {
      const pickedAvatar = opts.avatar || save.avatar || 'nova';
      const base = (!currentUser && (save.xp > 0 || Object.keys(save.stars).length > 0))
        ? Object.assign(createEmptySave(), save)
        : createEmptySave();
      base.avatar = pickedAvatar;
      base.clazz = (opts.clazz || '').trim().slice(0, 14);
      base.pinHash = inputPinHash;
      db.users[name] = base;
    }

    currentUser = name;
    save = db.users[name];
    db.lastUser = name;
    persist();
    renderHub();
    toast(isNew ? `欢迎新领航员「${name}」登舰，专属存档已创建！` : `欢迎归队，领航员「${name}」！已载入您的星海存档`);
    return { ok: true, isNew };
  }

  // ---------- 大作级全屏「欧拉号」星海登舰登录界面 ----------
  const RANDOM_CODENAMES = [
    '欧拉领航员', '高斯追光者', '黎曼观测员', '笛卡尔之剑',
    '洛希极限', '傅里叶星弦', '拉普拉斯星舰', '阿基米德支点',
    '斐波那契螺旋', '莫比乌斯环', '希尔伯特星辰', '祖暅星枢'
  ];
  let loginSelectedAvatar = save.avatar || 'nova';

  function renderLoginPilotPreview() {
    const av = RPG.getAvatar(loginSelectedAvatar);
    const bustEl = document.getElementById('login-bust-preview');
    if (bustEl) bustEl.innerHTML = WorldArt.pilotBustSVG(av.id);
    const tagEl = document.getElementById('login-pilot-tag');
    if (tagEl) tagEl.textContent = `${av.name}（${av.tag}）`;

    const strip = document.getElementById('login-avatar-strip');
    if (strip) {
      strip.innerHTML = RPG.AVATARS.map(a => `
        <button type="button" class="login-av-btn ${a.id === loginSelectedAvatar ? 'active' : ''}" data-login-av="${a.id}">
          ${a.svg}
          <span>${a.name.split(' · ')[0]}</span>
        </button>
      `).join('');
      strip.querySelectorAll('[data-login-av]').forEach(btn => {
        btn.onclick = () => {
          SoundFX.click();
          loginSelectedAvatar = btn.dataset.loginAv;
          renderLoginPilotPreview();
        };
      });
    }
  }

  function showLoginError(msg = '') {
    const errEl = document.getElementById('login-error-msg');
    if (!errEl) return;
    if (!msg) {
      errEl.classList.add('hidden');
      errEl.textContent = '';
    } else {
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    }
  }

  function openLoginGate() {
    const gate = document.getElementById('login-gate');
    if (!gate) return;
    closeModal();
    showLoginError('');

    loginSelectedAvatar = (currentUser && db.users[currentUser]?.avatar) || save.avatar || 'nova';
    const lc = document.getElementById('login-compass');
    if (lc) lc.innerHTML = WorldArt.compassSVG();
    renderLoginPilotPreview();

    const uInput = document.getElementById('login-username');
    const cInput = document.getElementById('login-clazz');
    const pInput = document.getElementById('login-pin');
    if (uInput) uInput.value = currentUser || '';
    if (cInput) cInput.value = (currentUser && db.users[currentUser]?.clazz) || '';
    if (pInput) pInput.value = '';

    // 渲染本机已保存的领航员快捷槽
    const names = Object.keys(db.users);
    const wrap = document.getElementById('login-saved-wrap');
    const slotsEl = document.getElementById('login-saved-slots');
    if (wrap && slotsEl) {
      if (names.length === 0) {
        wrap.classList.add('hidden');
      } else {
        wrap.classList.remove('hidden');
        const sorted = names.map(n => {
          const u = db.users[n];
          const st = Object.values(u.stars || {}).reduce((a, b) => a + b, 0);
          return { name: n, stars: st, xp: u.xp || 0, avatar: u.avatar || 'nova', clazz: u.clazz || '', locked: !!u.pinHash };
        }).sort((a, b) => (b.name === currentUser ? 1 : 0) - (a.name === currentUser ? 1 : 0) || b.xp - a.xp);

        slotsEl.innerHTML = sorted.map(u => {
          const avObj = RPG.getAvatar(u.avatar);
          return `<button type="button" class="saved-slot-chip ${u.name === currentUser ? 'selected' : ''}" data-slot-user="${encodeURIComponent(u.name)}">
            <span class="saved-slot-av">${avObj.svg}</span>
            <strong>${u.locked ? '🔒 ' : ''}${u.name}</strong>
            ${u.clazz ? `<small style="color:#99f6e4;">[${u.clazz}]</small>` : ''}
            <span class="saved-slot-stars">★${u.stars}</span>
          </button>`;
        }).join('');

        slotsEl.querySelectorAll('[data-slot-user]').forEach(chip => {
          chip.onclick = () => {
            SoundFX.click();
            const uname = decodeURIComponent(chip.dataset.slotUser);
            const target = db.users[uname];
            if (!target) return;
            slotsEl.querySelectorAll('.saved-slot-chip').forEach(c => c.classList.remove('selected'));
            chip.classList.add('selected');
            loginSelectedAvatar = target.avatar || 'nova';
            renderLoginPilotPreview();
            if (uInput) uInput.value = uname;
            if (cInput) cInput.value = target.clazz || '';
            if (target.pinHash) {
              showLoginError(`已选择「${uname}」，请输入通行口令后点击登舰启航`);
              if (pInput) { pInput.value = ''; pInput.focus(); }
            } else {
              // 免密存档：点击直接秒登！
              const res = loginOrCreateUser(uname, { avatar: loginSelectedAvatar });
              if (res.ok) closeLoginGate();
            }
          };
        });
      }
    }

    document.body.classList.add('login-locked');
    gate.classList.remove('hidden', 'leaving');
    setTimeout(() => { if (uInput && !uInput.value) uInput.focus(); }, 80);
  }

  function closeLoginGate() {
    const gate = document.getElementById('login-gate');
    if (!gate) return;
    SoundFX.scan();
    document.body.classList.remove('login-locked');
    gate.classList.add('leaving');
    setTimeout(() => {
      gate.classList.add('hidden');
      gate.classList.remove('leaving');
    }, 330);
  }

  function submitLoginGate() {
    const uInput = document.getElementById('login-username');
    const cInput = document.getElementById('login-clazz');
    const pInput = document.getElementById('login-pin');
    const rawName = uInput ? uInput.value : '';
    const res = loginOrCreateUser(rawName, {
      avatar: loginSelectedAvatar,
      clazz: cInput ? cInput.value : '',
      pin: pInput ? pInput.value : ''
    });
    if (!res.ok) {
      SoundFX.error();
      showLoginError(res.msg);
      if (res.needPin && pInput) pInput.focus();
      else if (uInput) uInput.focus();
      return;
    }
    showLoginError('');
    closeLoginGate();
  }

  function deleteUserProfile(name) {
    if (!db.users[name]) return;
    delete db.users[name];
    const remaining = Object.keys(db.users);
    if (currentUser === name) {
      currentUser = remaining[0] || '';
      save = getActiveSave();
      db.lastUser = currentUser;
    }
    try { localStorage.setItem(PROFILES_KEY, JSON.stringify(db)); } catch (_) {}
    renderHub();
    showProfileModal();
    toast(`已删除档案「${name}」`);
  }

  function exportCurrentSave() {
    if (!currentUser) { toast('请先创建或选择一个用户名再导出存档！'); return; }
    const payload = { version: 2, username: currentUser, data: save, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `数界纪元存档_${currentUser}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast(`💾 已导出「${currentUser}」的离线存档文件！`);
  }

  function handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const uname = (parsed.username || '导入领航员').trim().slice(0, 16);
        const data = Object.assign(createEmptySave(), parsed.data || {});
        db.users[uname] = data;
        currentUser = uname;
        save = data;
        db.lastUser = uname;
        persist();
        renderHub();
        const gate = document.getElementById('login-gate');
        if (gate && !gate.classList.contains('hidden')) {
          closeLoginGate();
        } else {
          showProfileModal();
        }
        SoundFX.victory();
        toast(`成功导入领航员「${uname}」的存档！`);
      } catch (_) {
        SoundFX.error();
        toast('存档文件格式无效，请选择正确的 .json 存档！');
      }
    };
    reader.readAsText(file);
  }

  function showProfileModal(forceWelcome = false) {
    SoundFX.click();
    const names = Object.keys(db.users);
    const sortedRank = names.map(n => {
      const u = db.users[n];
      const st = Object.values(u.stars || {}).reduce((a, b) => a + b, 0);
      return { name: n, clazz: u.clazz || '-', locked: !!u.pinHash, stars: st, xp: u.xp || 0, highScore: u.highScore || 0, updatedAt: u.updatedAt || '-' };
    }).sort((a, b) => b.xp - a.xp || b.highScore - a.highScore);

    const listHtml = names.length === 0
      ? `<p style="color:#9eb3d6;margin-bottom:14px;">暂无已保存的领航员档案，请输入昵称创建你的专属星海存档！</p>`
      : `<div class="profile-list">${sortedRank.map(u => `
          <div class="profile-item ${u.name === currentUser ? 'active-user' : ''}">
            <div class="profile-info">
              <h4>${u.name === currentUser ? '🟢 ' : ''}${u.locked ? '🔒 ' : ''}${u.name} ${u.clazz !== '-' ? `<small style="color:#5eead4;">[${u.clazz}]</small>` : ''} <small style="color:#a78bfa;font-weight:600;">(${getRank(u.xp)})</small></h4>
              <p>★ ${u.stars} 星 · ⚡ ${u.xp} XP · 无尽最高 ${u.highScore} 分 · 最近存档：${u.updatedAt}</p>
            </div>
            <div class="profile-actions">
              ${u.name === currentUser
                ? `<span style="color:#34d399;font-weight:700;font-size:0.85rem;">当前在线</span>`
                : `<button class="mini-tool-btn active" data-switch="${encodeURIComponent(u.name)}">切换账号</button>`}
              <button class="mini-tool-btn" data-del="${encodeURIComponent(u.name)}" title="删除该存档">删除</button>
            </div>
          </div>`).join('')}
        </div>`;

    const boardHtml = sortedRank.length > 0 ? `
      <h4 style="color:#fbbf24;margin:14px 0 8px;">本机领航员荣耀排行榜</h4>
      <table class="leaderboard-table">
        <thead><tr><th>名次</th><th>领航员</th><th>班级/舰队</th><th>星数</th><th>经验 XP</th><th>极速最高分</th></tr></thead>
        <tbody>
          ${sortedRank.map((u, i) => `
            <tr class="${u.name === currentUser ? 'me-row' : ''}">
              <td>#${i + 1}</td>
              <td>${u.name}</td>
              <td>${u.clazz}</td>
              <td>★ ${u.stars}</td>
              <td>${u.xp}</td>
              <td>${u.highScore}</td>
            </tr>`).join('')}
        </tbody>
      </table>` : '';

    const avatarPickerHtml = `
      <div style="font-size:0.86rem;color:#9eb3d6;margin-bottom:8px;">选择你的动漫领航员形象：</div>
      <div class="avatar-picker">
        ${RPG.AVATARS.map(a => `
          <div class="avatar-opt ${(save.avatar || 'nova') === a.id ? 'selected' : ''}" data-av="${a.id}">
            ${a.svg}
            <div>${a.name}</div>
            <small>${a.tag}</small>
          </div>`).join('')}
      </div>`;

    const body = `
      <p style="color:#9eb3d6;margin-bottom:12px;">${forceWelcome ? '欢迎登舰「欧拉号」！输入你的专属用户名，闯关星数、星晶、SSR星魂与错题本都将自动为你保存：' : '输入新用户名即可创建独立存档，或切换下方已有档案（支持多人各自存档，互不覆盖）：'}</p>
      <div class="profile-create-row">
        <input type="text" id="new-username-input" maxlength="16" placeholder="输入领航员昵称（如：欧拉迷、高一3班-小明）..." />
        <button class="primary-cta" id="btn-do-login">创建 / 登录</button>
      </div>
      ${avatarPickerHtml}
      <div class="profile-transfer-bar">
        <span style="font-size:0.86rem;color:#cbd5e1;">💾 换电脑也能接着玩：支持导出/导入离线 <code>.json</code> 存档文件</span>
        <div style="display:flex;gap:8px;">
          <button class="mini-tool-btn active" id="btn-export-save">⬇ 导出当前存档</button>
          <button class="mini-tool-btn" id="btn-import-save">⬆ 导入存档</button>
        </div>
      </div>
      ${listHtml}
      ${boardHtml}
    `;

    openModal('领航员档案与多用户存档中心', body, `
      <button class="secondary-cta" id="m-go-login-gate">返回登舰登录封面</button>
      <button class="tactile-btn gold-3d" id="m-ok">继续航程</button>
    `);
    document.getElementById('m-go-login-gate').onclick = () => { SoundFX.click(); openLoginGate(); };
    const inp = document.getElementById('new-username-input');
    const doLogin = () => {
      const res = loginOrCreateUser(inp.value);
      if (res.ok) closeModal();
      else if (res.needPin) { closeModal(); openLoginGate(); }
      else toast(res.msg);
    };
    document.getElementById('btn-do-login').onclick = doLogin;
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') doLogin(); });
    document.getElementById('btn-export-save').onclick = exportCurrentSave;
    document.getElementById('btn-import-save').onclick = () => document.getElementById('import-save-input').click();
    document.querySelectorAll('[data-av]').forEach(el => {
      el.onclick = () => {
        SoundFX.click();
        save.avatar = el.dataset.av;
        persist();
        refreshHUD();
        document.querySelectorAll('[data-av]').forEach(x => x.classList.remove('selected'));
        el.classList.add('selected');
        toast('已切换领航员形象！');
      };
    });

    document.querySelectorAll('[data-switch]').forEach(btn => {
      btn.onclick = () => {
        const uname = decodeURIComponent(btn.dataset.switch);
        const res = loginOrCreateUser(uname);
        if (res.ok) closeModal();
        else {
          closeModal();
          openLoginGate();
          const uIn = document.getElementById('login-username');
          if (uIn) uIn.value = uname;
          showLoginError(res.msg);
        }
      };
    });
    document.querySelectorAll('[data-del]').forEach(btn => {
      btn.onclick = () => {
        const target = decodeURIComponent(btn.dataset.del);
        if (confirm(`确定要删除领航员「${target}」的全部存档进度吗？此操作不可恢复。`)) {
          deleteUserProfile(target);
        }
      };
    });
    if (forceWelcome) setTimeout(() => inp.focus(), 80);
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function getRank(xp) {
    if (xp >= 6000) return '数界纪元·五册大宗师';
    if (xp >= 3800) return '微积分大师';
    if (xp >= 2200) return '欧拉号舰长';
    if (xp >= 1000) return '高阶星图师';
    if (xp >= 300) return '矢量领航员';
    return '见习领航员';
  }

  // 课堂模式上下文（四战队计分 + 倒计时 + 全屏手写板书）
  const TEAM_NAMES = ['珊瑚队', '星辰队', '翡翠队', '极光队'];
  let teamScores = [0, 0, 0, 0];
  let classTimerId = null;
  let classRemain = 45;
  let inkActive = false;

  function mountIcons(root = document) {
    root.querySelectorAll('i[data-ico]').forEach(el => {
      el.innerHTML = WorldArt.icon(el.dataset.ico, 17);
    });
  }

  function showView(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.body.classList.toggle('hub-fullscreen', id === 'view-hub');

    // 更新顶部主导航激活态
    document.querySelectorAll('.main-nav .nav-tab[data-nav]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.nav === id || (id === 'view-chapter' && btn.dataset.nav === 'view-hub') || (id === 'view-play' && btn.dataset.nav === 'view-hub'));
    });

    if (id !== 'view-endless' && endlessTimerId) {
      clearInterval(endlessTimerId);
      endlessTimerId = null;
    }
    if (id !== 'view-whale') {
      WhaleRun.stop();
    }
    if (id !== 'view-play' && inkActive) {
      toggleInkPen(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // 五座殿堂级手绘星岛坐标与航线信息
  const ISLAND_META = {
    b1:  { seaIdx: 0, num: '01', shortBook: '必修一', isleName: '函数风帆岛', x: '14%', y: '58%', sx: '24%', sy: '50%', glow: 'rgba(56,189,248,0.85)',  dur: '4.4s', delay: '0s',    tagline: '集合、不等式与初等函数之源，点亮高中数学第一座灯塔' },
    b2:  { seaIdx: 1, num: '02', shortBook: '必修二', isleName: '复空圣殿岛', x: '34%', y: '33%', sx: '43%', sy: '48%', glow: 'rgba(192,132,252,0.85)', dur: '4.8s', delay: '0.4s',  tagline: '平面向量、复数旋转、3D立体几何与统计概率的奇幻神殿' },
    xb1: { seaIdx: 2, num: '03', shortBook: '选必一', isleName: '星轨天穹岛', x: '52%', y: '59%', sx: '61%', sy: '47%', glow: 'rgba(251,191,36,0.85)',  dur: '4.5s', delay: '0.8s',  tagline: '空间向量与圆锥曲线天文台，测绘星海行星轨道' },
    xb2: { seaIdx: 3, num: '04', shortBook: '选必二', isleName: '微积分浮空塔', x: '70%', y: '32%', sx: '78%', sy: '45%', glow: 'rgba(244,63,94,0.85)',   dur: '5.0s', delay: '1.1s',  tagline: '数列递推与一元导数樱花飞阁，驾驭瞬时变化率之刃' },
    xb3: { seaIdx: 4, num: '05', shortBook: '选必三', isleName: '高斯极光岛', x: '86%', y: '57%', sx: '93%', sy: '43%', glow: 'rgba(94,234,212,0.88)',  dur: '4.6s', delay: '0.6s',  tagline: '杨辉三角冰晶与正态钟形极光，登顶高中数学大宗师' }
  };

  function findNextTarget() {
    for (const b of (GAME_DATA.books || [])) {
      for (const ch of b.chapters) {
        for (const lv of ch.levels) {
          if (!save.stars[lv.id]) return { book: b, chap: ch, lv };
        }
      }
    }
    const firstBook = (GAME_DATA.books || [])[0];
    const firstChap = firstBook ? firstBook.chapters[0] : GAME_DATA.chapters[0];
    return { book: firstBook, chap: firstChap, lv: firstChap.levels[0], allCleared: true };
  }

  // ---------- 刷新顶部 HUD 与星图大厅 ----------
  function refreshHUD() {
    const totalStars = Object.values(save.stars).reduce((a, b) => a + b, 0);
    const cleared = Object.keys(save.stars).length;
    const maxLevels = GAME_DATA.chapters.reduce((a, c) => a + c.levels.length, 0);
    const maxStars = maxLevels * 3;
    const pct = Math.round((cleared / maxLevels) * 100);

    const av = RPG.getAvatar(save.avatar);
    const miniAv = document.getElementById('hud-avatar-mini');
    if (miniAv) miniAv.innerHTML = av.svg;
    // 128px 破框半身船长立绘！
    const dockAv = document.getElementById('dock-avatar');
    if (dockAv) dockAv.innerHTML = WorldArt.pilotBustSVG(save.avatar);
    const storyAv = document.getElementById('story-avatar-badge');
    if (storyAv) storyAv.innerHTML = av.svg;

    const soulObj = RPG.getSoul(save.equippedSoul);
    const soulLine = document.getElementById('hero-soul-line');
    if (soulLine) {
      soulLine.textContent = soulObj
        ? `出战星魂：[${soulObj.rarity}] ${soulObj.name}（战力 +${soulObj.atk}）`
        : `现有 ${save.crystals} 星晶 · 点右侧「祈愿SSR」召唤欧拉/高斯助战`;
    }

    const nextT = findNextTarget();
    const dockTag = document.getElementById('dock-mission-tag');
    const dockTitle = document.getElementById('dock-mission-title');
    if (dockTag && dockTitle && nextT.lv) {
      dockTag.textContent = nextT.allCleared ? '全五册大通关' : `${nextT.book.name} · ${nextT.chap.num}`;
      dockTitle.textContent = nextT.allCleared
        ? '五座星岛全部点亮！试试「星鲸追光」用 5 位挑战码与同学一决高下！'
        : `${nextT.lv.code} ${nextT.lv.title} —— ${nextT.lv.desc}`;
    }

    document.getElementById('hud-username').textContent = currentUser || '游客建档';
    document.getElementById('hud-crystals').textContent = save.crystals ?? 300;
    document.getElementById('hud-stars').textContent = totalStars;
    document.getElementById('hud-max-stars').textContent = maxStars;
    document.getElementById('hud-xp').textContent = save.xp;
    document.getElementById('hud-rank').textContent = getRank(save.xp);

    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('hub-percent', pct + '%');
    setText('hub-cleared', cleared);
    setText('hub-total-levels', maxLevels);
    setText('hub-codex-count', save.codex.length);
    setText('hub-total-codex', GAME_DATA.codex.length);
    setText('hub-highscore', save.highScore);

    // 精炼五岛宝石勋章条
    const medalsEl = document.getElementById('hub-medals-bar');
    if (medalsEl && GAME_DATA.books) {
      medalsEl.innerHTML = GAME_DATA.books.map(b => {
        const meta = ISLAND_META[b.id] || {};
        const bLevels = b.chapters.flatMap(c => c.levels);
        const done = bLevels.every(lv => (save.stars[lv.id] || 0) > 0);
        return `<span class="medal-gem ${done ? 'earned' : ''}" title="${b.name}">${done ? '★ ' : ''}${meta.shortBook || b.name}</span>`;
      }).join('');
    }

    const ring = document.getElementById('hub-ring-fg');
    if (ring) ring.style.strokeDashoffset = (314.16 * (1 - pct / 100)).toFixed(2);

    const badge = document.getElementById('mistake-badge');
    if (save.mistakes.length > 0) {
      badge.textContent = save.mistakes.length;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  function renderHub() {
    refreshHUD();
    const layer = document.getElementById('islands-layer');
    if (!layer || !GAME_DATA.books) return;

    const nextT = findNextTarget();
    const currentBookId = nextT.book ? nextT.book.id : 'b1';

    const shipEl = document.getElementById('map-ship');
    const curMeta = ISLAND_META[currentBookId] || ISLAND_META.b1;
    if (shipEl) {
      shipEl.style.setProperty('--sx', curMeta.sx);
      shipEl.style.setProperty('--sy', curMeta.sy);
    }

    layer.innerHTML = '';
    GAME_DATA.books.forEach(book => {
      const meta = ISLAND_META[book.id] || ISLAND_META.b1;
      const bLevels = book.chapters.flatMap(c => c.levels);
      const bDone = bLevels.filter(l => (save.stars[l.id] || 0) > 0).length;
      const isAllDone = bDone === bLevels.length && bLevels.length > 0;
      const isCurrent = book.id === currentBookId && !isAllDone;

      const dotsHtml = book.chapters.map(ch => {
        const chDone = ch.levels.every(lv => (save.stars[lv.id] || 0) > 0);
        const chStarted = ch.levels.some(lv => (save.stars[lv.id] || 0) > 0);
        return `<span class="isle-dot ${chDone || chStarted ? 'lit' : ''}" title="${ch.num} ${ch.title}"></span>`;
      }).join('');

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `island-node ${isCurrent ? 'is-current' : ''} ${isAllDone ? 'is-done' : ''}`;
      btn.style.setProperty('--x', meta.x);
      btn.style.setProperty('--y', meta.y);
      btn.style.setProperty('--isle-glow', meta.glow);
      btn.style.setProperty('--dur', meta.dur);
      btn.style.setProperty('--delay', meta.delay);
      btn.setAttribute('data-book-id', book.id);
      btn.innerHTML = `
        <div class="island-art">${WorldArt.BOOK_ISLANDS[book.id]()}</div>
        <div class="island-sign">
          <span class="isle-num">${isAllDone ? '✓' : meta.num}</span>
          <div class="isle-meta">
            <div class="isle-name">${meta.isleName}</div>
            <div class="isle-sub">${meta.shortBook || book.name} · ${bDone}/${bLevels.length} 关</div>
          </div>
        </div>
        <div class="isle-dots">${dotsHtml}</div>
      `;
      btn.onclick = () => { SoundFX.click(); openBookModal(book.id); };
      layer.appendChild(btn);
    });
  }

  // ---------- 绘本级「星岛远征手账」弹窗 ----------
  function openBookModal(bookId) {
    const book = (GAME_DATA.books || []).find(b => b.id === bookId);
    if (!book) return;
    const meta = ISLAND_META[book.id] || ISLAND_META.b1;
    const bLevels = book.chapters.flatMap(c => c.levels);
    const bDone = bLevels.filter(l => (save.stars[l.id] || 0) > 0).length;
    const bStars = bLevels.reduce((acc, l) => acc + (save.stars[l.id] || 0), 0);
    const pct = Math.round((bDone / bLevels.length) * 100);

    const chapsHtml = book.chapters.map(ch => {
      const lvsHtml = ch.levels.map((lv, idx) => {
        const prevCleared = idx === 0 || (save.stars[ch.levels[idx - 1].id] || 0) > 0;
        const unlocked = teacherMode || prevCleared;
        const st = save.stars[lv.id] || 0;
        const starStr = st > 0 ? '★'.repeat(st) + '☆'.repeat(3 - st) : (unlocked ? '启航 →' : '未解锁');
        return `<button class="book-lv-chip ${st > 0 ? 'cleared' : ''} ${unlocked ? '' : 'locked'}"
                  data-chap="${ch.id}" data-lv="${lv.id}" ${unlocked ? '' : 'data-locked="1"'}>
                  <div>
                    <span class="book-lv-code">${lv.code}</span>
                    <div class="book-lv-name">${lv.title}</div>
                  </div>
                  <span class="book-lv-stars">${starStr}</span>
                </button>`;
      }).join('');
      return `
        <div class="book-chap-block">
          <div class="book-chap-head">
            <div class="book-chap-title">${ch.num} · ${ch.title}<small>${ch.mathName}</small></div>
            <button class="mini-tool-btn" data-open-chap="${ch.id}">章节详情 →</button>
          </div>
          <div class="book-lv-list">${lvsHtml}</div>
        </div>`;
    }).join('');

    const body = `
      <div class="book-modal-banner">
        <div class="book-modal-art">${WorldArt.BOOK_ISLANDS[book.id]()}</div>
        <div class="book-modal-info">
          <h4>${meta.isleName} · ${book.name}</h4>
          <p>${meta.tagline}</p>
          <div class="book-prog-track"><div class="book-prog-fill" style="width:${pct}%"></div></div>
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:6px;">
            <span class="book-prog-text">本册进度：${bDone} / ${bLevels.length} 关（${pct}%） · ★ ${bStars} / ${bLevels.length * 3}</span>
            <button class="tactile-btn cyan-3d" id="btn-book-whale" style="padding:6px 13px;font-size:0.82rem;">✦ 本册星鲸追光 (3D掌舵)</button>
          </div>
        </div>
      </div>
      ${chapsHtml}
    `;

    openModal(`星岛远征手账 · ${meta.isleName}（${book.name}）`, body, `<button class="tactile-btn gold-3d" id="m-ok">返回星海地图</button>`);

    const bwBtn = document.getElementById('btn-book-whale');
    if (bwBtn) {
      bwBtn.onclick = () => {
        SoundFX.click();
        closeModal();
        openWhaleMode(meta.seaIdx ?? 0);
      };
    }

    document.querySelectorAll('[data-open-chap]').forEach(btn => {
      btn.onclick = () => {
        SoundFX.click();
        closeModal();
        openChapter(btn.dataset.openChap);
      };
    });
    document.querySelectorAll('.book-lv-chip').forEach(btn => {
      btn.onclick = () => {
        if (btn.dataset.locked === '1') {
          SoundFX.error();
          toast('请先通关上一关，或点击右上角「教师模式」一键全解锁！');
          return;
        }
        const ch = GAME_DATA.chapters.find(c => c.id === btn.dataset.chap);
        const lv = ch && ch.levels.find(l => l.id === btn.dataset.lv);
        if (!ch || !lv) return;
        SoundFX.click();
        curChapter = ch;
        closeModal();
        startLevel(lv);
      };
    });
  }

  // ---------- 打开章节关卡列表 ----------
  function openChapter(chapId) {
    curChapter = GAME_DATA.chapters.find(c => c.id === chapId);
    if (!curChapter) return;
    document.getElementById('chap-badge').textContent = curChapter.num;
    document.getElementById('chap-name').textContent = `${curChapter.title} · ${curChapter.mathName}`;
    document.getElementById('chap-subtitle').textContent = curChapter.desc;

    const grid = document.getElementById('levels-grid');
    grid.innerHTML = '';
    curChapter.levels.forEach((lv, idx) => {
      const prevCleared = idx === 0 || save.stars[curChapter.levels[idx - 1].id] > 0;
      const unlocked = teacherMode || prevCleared;
      const st = save.stars[lv.id] || 0;
      const starStr = '★'.repeat(st) + '☆'.repeat(3 - st);

      const card = document.createElement('div');
      card.className = 'level-card' + (unlocked ? '' : ' locked');
      card.innerHTML = `
        <div class="level-top">
          <span class="level-code">${lv.code}</span>
          <span class="level-stars-row">${starStr}</span>
        </div>
        <h3>${lv.title}</h3>
        <div class="level-kpi">${lv.kpi}</div>
        <p class="level-desc">${lv.desc}</p>
        <div class="level-cta">${unlocked ? (st > 0 ? '再次挑战 →' : '启动任务 →') : '🔒 通关上一关解锁（或开启教师模式）'}</div>
      `;
      card.onclick = () => {
        if (!unlocked) { SoundFX.error(); toast('请先通关上一关，或点击右上角「教师模式」一键全解锁！'); return; }
        SoundFX.click();
        startLevel(lv);
      };
      grid.appendChild(card);
    });
    showView('view-chapter');
  }

  // ---------- 启动具体关卡 ----------
  function startLevel(lv) {
    curLevel = lv;
    stepIdx = 0;
    hearts = 3;
    combo = 0;
    document.getElementById('play-chap-tag').textContent = `${curChapter.num} ${lv.code}`;
    document.getElementById('play-level-title').textContent = lv.title;
    showView('view-play');
    renderStep();
  }

  function renderStep() {
    const step = curLevel.steps[stepIdx];
    stepAnswered = false;
    selectedChoice = null;
    sliderState = {};

    document.getElementById('play-hearts').textContent = '♥'.repeat(hearts) + '♡'.repeat(3 - hearts);
    document.getElementById('play-combo').textContent = `连击 ×${combo}`;
    document.getElementById('play-step').textContent = `任务 ${stepIdx + 1} / ${curLevel.steps.length}`;
    updateBossBar();
    renderPlayTrail();
    renderTeacherToolbar();
    document.getElementById('story-text').innerHTML = step.story;
    document.getElementById('stage-label').textContent = step.stageLabel;
    document.getElementById('mission-tag').textContent = step.tag;
    document.getElementById('mission-question').innerHTML = step.question;

    const fb = document.getElementById('feedback-box');
    fb.classList.add('hidden');
    fb.classList.remove('success', 'error');

    const btnSub = document.getElementById('btn-submit');
    const btnNext = document.getElementById('btn-next');
    btnSub.classList.remove('hidden');
    btnSub.disabled = false;
    btnNext.classList.add('hidden');

    const area = document.getElementById('interaction-area');
    area.innerHTML = '';

    if (step.type === 'sliders') {
      step.sliders.forEach(sl => {
        sliderState[sl.key] = sl.value;
        const g = document.createElement('div');
        g.className = 'slider-group';
        g.innerHTML = `
          <div class="slider-header">
            <span>${sl.label}</span>
            <strong id="val-${sl.key}">${sl.value}</strong>
          </div>
          <input type="range" id="sl-${sl.key}" min="${sl.min}" max="${sl.max}" step="${sl.step}" value="${sl.value}" />
        `;
        area.appendChild(g);
        g.querySelector('input').addEventListener('input', (e) => {
          const v = Number(e.target.value);
          sliderState[sl.key] = v;
          document.getElementById(`val-${sl.key}`).textContent = v;
          StageEngine.updateValues(sliderState);
        });
      });
    } else if (step.type === 'choice') {
      const list = document.createElement('div');
      list.className = 'options-list';
      const letters = ['A', 'B', 'C', 'D'];
      step.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
        btn.onclick = () => {
          if (stepAnswered) return;
          SoundFX.click();
          selectedChoice = i;
          list.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        };
        list.appendChild(btn);
      });
      area.appendChild(list);
    } else if (step.type === 'number') {
      const row = document.createElement('div');
      row.className = 'num-input-row';
      row.innerHTML = `<input type="number" step="any" id="num-answer" class="num-input" placeholder="请输入你的计算结果（数字）..." />`;
      area.appendChild(row);
      const inp = row.querySelector('input');
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitStep(); });
      setTimeout(() => inp.focus(), 60);
    }

    StageEngine.mount(
      step.engine,
      step.params,
      sliderState,
      document.getElementById('stage-tools'),
      document.getElementById('stage-readout'),
      document.getElementById('canvas-overlay')
    );
  }

  function submitStep() {
    if (stepAnswered) return;
    const step = curLevel.steps[stepIdx];
    let ok = false;

    if (step.type === 'sliders') {
      ok = step.check(sliderState);
    } else if (step.type === 'choice') {
      if (selectedChoice === null) { toast('请先选择一个选项！'); return; }
      ok = selectedChoice === step.answer;
      const btns = document.querySelectorAll('#interaction-area .option-btn');
      btns.forEach((b, i) => {
        if (i === step.answer) b.classList.add('correct');
        else if (i === selectedChoice && !ok) b.classList.add('wrong');
      });
    } else if (step.type === 'number') {
      const raw = document.getElementById('num-answer').value.trim();
      if (raw === '') { toast('请输入数字答案！'); return; }
      const val = Number(raw);
      ok = Math.abs(val - step.answer) <= (step.tolerance || 0.01);
    }

    const fb = document.getElementById('feedback-box');
    const fbTitle = document.getElementById('feedback-title');
    const fbBody = document.getElementById('feedback-body');
    fb.classList.remove('hidden', 'success', 'error');

    if (ok) {
      stepAnswered = true;
      combo++;
      const soulObj = RPG.getSoul(save.equippedSoul);
      const ultReady = combo >= 2;
      const baseDmg = 180 + (soulObj ? soulObj.atk : 0) + combo * 35;
      const dmg = ultReady ? baseDmg * 2 : baseDmg;
      const gainCrystals = 30 + combo * 10;
      save.xp += 40 + combo * 10;
      save.crystals = (save.crystals || 0) + gainCrystals;
      persist();
      refreshHUD();
      SoundFX.success(combo);
      shootLaserToBoss();
      RPG.triggerHitFX(dmg, ultReady, document.getElementById('boss-bar-wrap'));
      updateBossBar(true);
      renderPlayTrail(true);
      fb.classList.add('success');
      fbTitle.textContent = `✅ ${ultReady ? '⚡ 欧拉终结技暴击！' : '命中要害！'}造成 ${dmg} 伤害 · +${gainCrystals} 💎星晶`;
      fbBody.textContent = step.explain;
      document.getElementById('play-combo').textContent = `连击 ×${combo}`;
      document.getElementById('btn-submit').classList.add('hidden');
      const nextBtn = document.getElementById('btn-next');
      nextBtn.textContent = stepIdx === curLevel.steps.length - 1 ? '击破 BOSS · 领取奖励 🏆' : '继续追击 →';
      nextBtn.classList.remove('hidden');
    } else {
      combo = 0;
      hearts = Math.max(1, hearts - 1);
      SoundFX.error();
      document.getElementById('play-hearts').textContent = '♥'.repeat(hearts) + '♡'.repeat(3 - hearts);
      document.getElementById('play-combo').textContent = `连击 ×0`;
      fb.classList.add('error');
      fbTitle.textContent = '❌ 校验未通过，护盾受损！再仔细核对一下吧';
      fbBody.textContent = `💡 领航员提示：${step.hint}`;
      recordMistake(curChapter.num + ' · ' + curLevel.title, stripHtml(step.question), step.explain);
    }
  }

  function nextStep() {
    SoundFX.click();
    if (stepIdx < curLevel.steps.length - 1) {
      stepIdx++;
      renderStep();
    } else {
      finishLevel();
    }
  }

  function finishLevel() {
    SoundFX.victory();
    const earnedStars = hearts; // 3/2/1 星
    const bonusCrystals = earnedStars * 40;
    save.stars[curLevel.id] = Math.max(save.stars[curLevel.id] || 0, earnedStars);
    save.xp += earnedStars * 50;
    save.crystals = (save.crystals || 0) + bonusCrystals;

    // 若整章三关全部通关，解锁数学文化图鉴
    const allChapCleared = curChapter.levels.every(lv => (save.stars[lv.id] || 0) > 0);
    let newlyUnlockedCodex = null;
    if (allChapCleared && curChapter.codexId && !save.codex.includes(curChapter.codexId)) {
      save.codex.push(curChapter.codexId);
      newlyUnlockedCodex = GAME_DATA.codex.find(c => c.id === curChapter.codexId);
    }
    if (curLevel.id === 'ch6-1' && !save.codex.includes('codex-vector')) {
      save.codex.push('codex-vector');
    }

    persist();
    refreshHUD();

    const body = `
      <div style="text-align:center;padding:12px 0;">
        <div style="font-size:2.6rem;color:#fbbf24;letter-spacing:6px;">${'★'.repeat(earnedStars)}${'☆'.repeat(3 - earnedStars)}</div>
        <h3 style="margin:10px 0;font-size:1.4rem;">关卡「${curLevel.title}」修复完成！</h3>
        <p style="color:#9eb3d6;">本关奖励 <strong style="color:#38bdf8;">+${earnedStars * 50} XP</strong> 与 <strong style="color:#fde047;">+${bonusCrystals} 💎星晶</strong>，当前军衔：<strong>${getRank(save.xp)}</strong></p>
        ${newlyUnlockedCodex ? `<div style="margin-top:16px;padding:14px;border-radius:12px;background:rgba(251,191,36,0.14);border:1px solid rgba(251,191,36,0.45);">
          <strong style="color:#fbbf24;">📜 解锁新数学文化星典：《${newlyUnlockedCodex.title}》</strong>
          <p style="font-size:0.86rem;color:#e2e8f0;margin-top:6px;">可在顶部「文化星典」中随时查阅！</p>
        </div>` : ''}
      </div>
    `;
    openModal('🏆 任务结算', body, `
      <button class="secondary-cta" id="m-back-chap">返回星域</button>
      <button class="primary-cta" id="m-next-lv">继续航程 →</button>
    `);
    document.getElementById('m-back-chap').onclick = () => { closeModal(); openChapter(curChapter.id); };
    document.getElementById('m-next-lv').onclick = () => {
      closeModal();
      const idx = curChapter.levels.findIndex(l => l.id === curLevel.id);
      if (idx + 1 < curChapter.levels.length) startLevel(curChapter.levels[idx + 1]);
      else { renderHub(); showView('view-hub'); }
    };
  }

  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  function recordMistake(chap, q, explain) {
    if (save.mistakes.some(m => m.q === q)) return;
    save.mistakes.unshift({ chap, q, explain });
    if (save.mistakes.length > 30) save.mistakes.pop();
    persist();
    refreshHUD();
  }

  // ---------- 无尽星海竞技场 ----------
  function openEndless() {
    document.getElementById('endless-best-preview').textContent = save.highScore;
    document.getElementById('endless-intro').classList.remove('hidden');
    document.getElementById('endless-arena').classList.add('hidden');
    document.getElementById('endless-result').classList.add('hidden');
    document.getElementById('endless-timer').textContent = '60';
    document.getElementById('endless-score').textContent = '0';
    document.getElementById('endless-combo').textContent = '0';
    showView('view-endless');
  }

  function startEndless() {
    SoundFX.scan();
    endlessTime = 60;
    endlessScore = 0;
    endlessCombo = 0;
    endlessCount = 0;
    endlessRight = 0;
    document.getElementById('endless-intro').classList.add('hidden');
    document.getElementById('endless-result').classList.add('hidden');
    document.getElementById('endless-arena').classList.remove('hidden');
    nextArenaQuestion();

    if (endlessTimerId) clearInterval(endlessTimerId);
    endlessTimerId = setInterval(() => {
      endlessTime--;
      document.getElementById('endless-timer').textContent = Math.max(0, endlessTime);
      if (endlessTime <= 0) finishEndless();
    }, 1000);
  }

  function nextArenaQuestion() {
    endlessCount++;
    curArenaQ = generateEndlessQuestion(endlessBookFilter);
    document.getElementById('arena-chap-tag').textContent = curArenaQ.chap;
    document.getElementById('arena-q-index').textContent = `第 ${endlessCount} 题`;
    document.getElementById('arena-question').textContent = curArenaQ.q;
    document.getElementById('arena-feedback').textContent = '';

    const box = document.getElementById('arena-options');
    box.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    curArenaQ.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
      btn.onclick = () => answerArena(i, btn);
      box.appendChild(btn);
    });
  }

  function answerArena(idx, btn) {
    const fb = document.getElementById('arena-feedback');
    const allBtns = document.querySelectorAll('#arena-options .option-btn');
    allBtns.forEach(b => b.disabled = true);

    if (idx === curArenaQ.answer) {
      endlessCombo++;
      endlessRight++;
      const gain = 100 + Math.min(endlessCombo, 8) * 25;
      endlessScore += gain;
      endlessTime += 2;
      btn.classList.add('correct');
      SoundFX.success(endlessCombo);
      fb.style.color = '#34d399';
      fb.textContent = `⚡ 精准命中！+${gain} 分，时间 +2s`;
    } else {
      endlessCombo = 0;
      endlessTime = Math.max(0, endlessTime - 3);
      btn.classList.add('wrong');
      allBtns[curArenaQ.answer].classList.add('correct');
      SoundFX.error();
      fb.style.color = '#fb7185';
      fb.textContent = `💥 失误 -3s！正确答案：${curArenaQ.correctText}`;
      recordMistake(curArenaQ.chap + ' (无尽竞技)', curArenaQ.q, `正确答案：${curArenaQ.correctText}`);
    }
    document.getElementById('endless-score').textContent = endlessScore;
    document.getElementById('endless-combo').textContent = endlessCombo;
    document.getElementById('endless-timer').textContent = endlessTime;

    setTimeout(() => {
      if (endlessTime > 0 && endlessTimerId) nextArenaQuestion();
    }, 550);
  }

  function finishEndless() {
    clearInterval(endlessTimerId);
    endlessTimerId = null;
    SoundFX.victory();
    const isRecord = endlessScore > save.highScore;
    if (isRecord) save.highScore = endlessScore;
    const rewardCrystals = Math.max(20, Math.round(endlessScore / 8));
    save.xp += Math.round(endlessScore / 10);
    save.crystals = (save.crystals || 0) + rewardCrystals;
    persist();
    refreshHUD();

    document.getElementById('endless-arena').classList.add('hidden');
    document.getElementById('endless-result').classList.remove('hidden');
    document.getElementById('endless-final-score').textContent = `${endlessScore} 分`;
    document.getElementById('endless-final-stats').innerHTML = `
      共作答 ${endlessCount} 题，答对 <strong>${endlessRight}</strong> 题，正确率 <strong>${endlessCount ? Math.round(endlessRight / endlessCount * 100) : 0}%</strong><br/>
      ${isRecord ? '<span style="color:#fbbf24;font-weight:700;">🎉 刷新个人最高纪录！</span>' : `个人最高纪录：${save.highScore} 分`}
    `;
  }

  function renderPlayTrail(justClearedCurrent = false) {
    const trail = document.getElementById('play-trail');
    if (!trail || !curLevel) return;
    trail.innerHTML = curLevel.steps.map((_, i) => {
      const isDone = i < stepIdx || (i === stepIdx && justClearedCurrent);
      const isNow = i === stepIdx && !justClearedCurrent;
      return `<span class="trail-dot ${isDone ? 'done' : isNow ? 'now' : ''}">${isDone ? '✓' : i + 1}</span>`;
    }).join('');
  }

  function shootLaserToBoss() {
    const fromEl = document.getElementById('control-panel');
    const toEl = document.getElementById('boss-ico');
    if (!fromEl || !toEl) return;
    const r1 = fromEl.getBoundingClientRect();
    const r2 = toEl.getBoundingClientRect();
    const x1 = r1.left + r1.width * 0.35, y1 = r1.top + 40;
    const x2 = r2.left + r2.width / 2, y2 = r2.top + r2.height / 2;
    const dx = x2 - x1, dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    const ang = Math.atan2(dy, dx) * 180 / Math.PI;
    const beam = document.createElement('div');
    beam.className = 'laser-beam';
    beam.style.left = x1 + 'px';
    beam.style.top = y1 + 'px';
    beam.style.width = dist + 'px';
    beam.style.setProperty('--ang', ang + 'deg');
    document.body.appendChild(beam);
    setTimeout(() => beam.remove(), 420);
  }

  function updateBossBar(justHit = false) {
    if (!curChapter || !curLevel) return;
    const boss = RPG.getBoss(curChapter.id);
    const total = curLevel.steps.length;
    const done = stepIdx + (justHit ? 1 : 0);
    const hpPct = Math.max(0, Math.round(((total - done) / total) * 100));
    const ultPct = Math.min(100, combo * 50);

    document.getElementById('boss-ico').innerHTML = WorldArt.bossSVG(curChapter.id);
    document.getElementById('boss-name').textContent = boss.name;
    document.getElementById('boss-title').textContent = boss.title;
    document.getElementById('boss-hp-text').textContent = hpPct === 0 ? '护盾已击破！' : `HP ${hpPct}%`;
    document.getElementById('boss-hp-fill').style.width = hpPct + '%';
    document.getElementById('ult-pct').textContent = ultPct + '%';
    document.getElementById('ult-fill').style.width = ultPct + '%';
    document.getElementById('ult-box').classList.toggle('ready', ultPct >= 100);
  }

  // ---------- 关卡内随时查阅「本章微知识锦囊卡」 ----------
  function showChapterKnowledgeCard() {
    SoundFX.click();
    if (!curChapter) return;
    const matched = GAME_DATA.formulas.filter(sec =>
      sec.chapter.includes(curChapter.num) || sec.chapter.includes(curChapter.mathName.slice(0, 4))
    );
    const list = matched.length > 0 ? matched : GAME_DATA.formulas.slice(0, 2);
    const html = `
      <div style="padding:12px 14px;border-radius:12px;background:rgba(14,165,233,0.14);border:1px solid rgba(56,189,248,0.35);margin-bottom:14px;">
        <strong style="color:#fde047;">${curChapter.num} · ${curChapter.mathName}</strong>
        <p style="font-size:0.86rem;color:#bae6fd;margin-top:4px;">${curChapter.desc} —— 掌握以下核心定理即可一击破盾：</p>
      </div>
      ${list.map(sec => `
        <div class="formula-section">
          <h4>${sec.chapter}</h4>
          <div class="formula-list">${sec.items.map(it => `
            <div class="formula-card">
              <div class="formula-name">${it.name}</div>
              <div class="formula-expr">${it.expr}</div>
            </div>`).join('')}
          </div>
        </div>`).join('')}
    `;
    openModal(`本章知识锦囊卡 · ${curChapter.mathName}`, html, `<button class="tactile-btn gold-3d" id="m-ok">回到战斗</button>`);
  }

  // ---------- 《星鲸追光》3D 透视掌舵模式接入与 5 位挑战码同桌 PK ----------
  function openWhaleMode(seaIdx = 0, customSeed = null) {
    SoundFX.click();
    showView('view-whale');
    document.querySelectorAll('#whale-sea-tabs .sea-chip').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.sea) === seaIdx);
    });
    setTimeout(() => WhaleRun.startSea(seaIdx, customSeed), 30);
  }

  function showWhaleChallengeModal() {
    SoundFX.click();
    const cur = WhaleRun.getState();
    const curCode = cur ? cur.seed : 52841;
    const seaIdx = cur ? cur.seaIdx : 0;
    const body = `
      <p style="color:#bae6fd;margin-bottom:12px;">把下方的 <strong>5 位数字航线码</strong> 告诉同桌或全班同学，对方输入同一航线码即可在<strong>完全相同的水门法则与星晶布局</strong>下同场竞速 PK！</p>
      <div style="text-align:center;padding:14px;border-radius:14px;background:rgba(15,23,42,0.85);border:1.5px solid #fde047;margin-bottom:16px;">
        <div style="font-size:0.8rem;color:#94a3b8;">当前海域（${WhaleRun.SEAS[seaIdx].name}）航线挑战码</div>
        <div style="font-size:2.1rem;font-weight:900;letter-spacing:8px;color:#fde047;font-family:Consolas,monospace;">${curCode}</div>
      </div>
      <div class="profile-create-row">
        <input type="number" id="whale-code-input" placeholder="输入同学的 5 位航线码 (10000~99999)..." />
        <button class="tactile-btn gold-3d" id="btn-join-whale-code">进入同场 PK</button>
      </div>
    `;
    openModal('星鲸追光 · 同桌航线码挑战赛', body, `<button class="secondary-cta" id="m-ok">继续当前航线</button>`);
    const inp = document.getElementById('whale-code-input');
    const goJoin = () => {
      const val = Number(inp.value.trim());
      if (!Number.isInteger(val) || val < 10000 || val > 99999) {
        toast('请输入有效的 5 位数字航线码（10000 ~ 99999）！');
        return;
      }
      closeModal();
      WhaleRun.startSea(seaIdx, val);
      toast(`已载入挑战航线 #${val}，开始竞速！`);
    };
    document.getElementById('btn-join-whale-code').onclick = goJoin;
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') goJoin(); });
  }

  // ---------- 教师课堂共探系统（四战队记分牌 + 45s 倒计时 + 全屏手写红金板书画笔） ----------
  function renderTeacherToolbar() {
    const bar = document.getElementById('teacher-toolbar');
    if (!bar) return;
    bar.classList.toggle('hidden', !teacherMode);
    const teamsBox = document.getElementById('class-teams-bar');
    if (!teamsBox) return;
    teamsBox.innerHTML = TEAM_NAMES.map((name, i) => `
      <span class="team-pill t${i}">
        <span>${name}</span>
        <button type="button" data-team-dec="${i}">−</button>
        <b>${teamScores[i]}</b>
        <button type="button" data-team-inc="${i}">+</button>
      </span>
    `).join('');
    teamsBox.querySelectorAll('[data-team-inc]').forEach(b => {
      b.onclick = () => { SoundFX.click(); teamScores[+b.dataset.teamInc]++; renderTeacherToolbar(); };
    });
    teamsBox.querySelectorAll('[data-team-dec]').forEach(b => {
      b.onclick = () => { SoundFX.click(); teamScores[+b.dataset.teamDec] = Math.max(0, teamScores[+b.dataset.teamDec] - 1); renderTeacherToolbar(); };
    });
  }

  function toggleClassTimer() {
    const txt = document.getElementById('class-timer-txt');
    if (classTimerId) {
      clearInterval(classTimerId);
      classTimerId = null;
      if (txt) txt.textContent = `继续 ${classRemain}s`;
      return;
    }
    if (classRemain <= 0) classRemain = 45;
    if (txt) txt.textContent = `暂停 ${classRemain}s`;
    classTimerId = setInterval(() => {
      classRemain--;
      if (classRemain <= 0) {
        clearInterval(classTimerId);
        classTimerId = null;
        classRemain = 45;
        SoundFX.victory();
        toast('⏱ 课堂抢答时间到！请各战队亮出答案！');
        if (txt) txt.textContent = '开始 45s';
      } else if (txt) {
        txt.textContent = `暂停 ${classRemain}s`;
      }
    }, 1000);
  }

  function initInkCanvas() {
    const cv = document.getElementById('ink-canvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    let drawing = false;
    function resizeInk() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = window.innerWidth * dpr;
      cv.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 3.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
    resizeInk();
    window.addEventListener('resize', resizeInk);
    cv.addEventListener('pointerdown', e => {
      if (!inkActive) return;
      drawing = true;
      cv.setPointerCapture(e.pointerId);
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.moveTo(e.clientX, e.clientY);
    });
    cv.addEventListener('pointermove', e => {
      if (!drawing || !inkActive) return;
      ctx.lineTo(e.clientX, e.clientY);
      ctx.stroke();
    });
    cv.addEventListener('pointerup', () => { drawing = false; });
    cv.addEventListener('pointercancel', () => { drawing = false; });
    cv._clearInk = () => ctx.clearRect(0, 0, cv.width, cv.height);
  }

  function toggleInkPen(forceState) {
    inkActive = typeof forceState === 'boolean' ? forceState : !inkActive;
    const cv = document.getElementById('ink-canvas');
    const txt = document.getElementById('class-pen-txt');
    if (cv) cv.classList.toggle('painting', inkActive);
    if (txt) txt.textContent = inkActive ? '收起画笔' : '板书批注';
    if (inkActive) toast('🖊 已开启屏幕板书画笔：可直接在图像与题目上手写圈画！');
  }

  // ---------- 星穹祈愿（SSR 数学家星魂抽卡系统） ----------
  function showGachaModal(lastPulled = []) {
    SoundFX.click();
    const mySouls = save.souls || [];
    const pulledHtml = lastPulled.length > 0 ? `
      <div style="margin-bottom:14px;">
        <h4 style="color:#fde047;margin-bottom:8px;">✨ 本次星穹祈愿收获：</h4>
        <div class="gacha-cards-grid">
          ${lastPulled.map(s => `
            <div class="soul-card ${s.rarity}">
              <span class="soul-rarity">${s.rarity}</span>
              <div class="soul-ico">${s.icon}</div>
              <div class="soul-name">${s.name}</div>
              <div class="soul-atk">战力 +${s.atk}</div>
              <div style="font-size:0.74rem;color:#cbd5e1;">${s.title}</div>
            </div>`).join('')}
        </div>
      </div>` : '';

    const ownedObjs = RPG.SOULS.filter(s => mySouls.includes(s.id));
    const deckHtml = ownedObjs.length === 0
      ? `<p style="color:#9eb3d6;font-size:0.88rem;">尚未收集任何星魂，快来消耗星晶进行首次祈愿吧！</p>`
      : `<div class="gacha-cards-grid">${ownedObjs.map(s => {
          const eq = save.equippedSoul === s.id;
          return `<div class="soul-card ${s.rarity}">
            <span class="soul-rarity">${s.rarity}</span>
            <div class="soul-ico">${s.icon}</div>
            <div class="soul-name">${s.name}</div>
            <div class="soul-atk">战力 +${s.atk}</div>
            <button class="mini-tool-btn ${eq ? 'active' : ''}" data-equip="${s.id}">${eq ? '✅ 出战中' : '装配出战'}</button>
          </div>`;
        }).join('')}</div>`;

    const body = `
      <div class="gacha-banner">
        <div>
          <h3 style="color:#fde047;margin-bottom:4px;">✨ 星穹祈愿 · 数学家星魂卡池</h3>
          <p style="font-size:0.86rem;color:#e2e8f0;">当前星晶：<strong style="color:#7dd3fc;font-size:1.1rem;">💎 ${save.crystals ?? 0}</strong> ｜ 已收集 <strong>${mySouls.length} / ${RPG.SOULS.length}</strong> 位数学家</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="primary-cta" id="btn-pull-1">单抽 (100 💎)</button>
          <button class="gacha-cta" id="btn-pull-5">五连抽 (450 💎 · 必出SR+)</button>
        </div>
      </div>
      ${pulledHtml}
      <h4 style="color:#7dd3fc;margin:12px 0 8px;">🏛 我的星魂殿堂（装配后大幅提升打 BOSS 暴击伤害！）</h4>
      ${deckHtml}
    `;
    openModal('✨ 星穹祈愿 · SSR 数学家盲盒', body);

    const doPull = (count, cost) => {
      if ((save.crystals || 0) < cost) {
        SoundFX.error();
        toast(`星晶不足！需要 ${cost} 💎，闯关或玩无尽竞技场即可狂赚星晶！`);
        return;
      }
      save.crystals -= cost;
      const results = [];
      for (let i = 0; i < count; i++) results.push(RPG.rollOneSoul());
      if (count === 5 && !results.some(s => s.rarity === 'SSR' || s.rarity === 'SR')) {
        const srPool = RPG.SOULS.filter(s => s.rarity === 'SR' || s.rarity === 'SSR');
        results[4] = srPool[Math.floor(Math.random() * srPool.length)];
      }
      results.forEach(s => {
        if (!save.souls.includes(s.id)) save.souls.push(s.id);
        if (!save.equippedSoul) save.equippedSoul = s.id;
      });
      persist();
      refreshHUD();
      const hasSSR = results.some(s => s.rarity === 'SSR');
      if (hasSSR) SoundFX.victory(); else SoundFX.success(3);
      RPG.spawnParticles(window.innerWidth * 0.5, window.innerHeight * 0.35, hasSSR ? 36 : 18, hasSSR ? '#fbbf24' : '#c084fc');
      showGachaModal(results);
      if (hasSSR) toast('👑 金光降临！！恭喜抽中 SSR 传奇数学家星魂！');
    };

    document.getElementById('btn-pull-1').onclick = () => doPull(1, 100);
    document.getElementById('btn-pull-5').onclick = () => doPull(5, 450);
    document.querySelectorAll('[data-equip]').forEach(btn => {
      btn.onclick = () => {
        SoundFX.scan();
        save.equippedSoul = btn.dataset.equip;
        persist();
        refreshHUD();
        showGachaModal(lastPulled);
        toast(`⚡ 已装配「${RPG.getSoul(save.equippedSoul).name}」出战！`);
      };
    });
  }

  // ---------- 通用弹窗：文化星典 / 公式手册 / 错题本 ----------
  function openModal(title, bodyHtml, footerHtml = '') {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal-footer').innerHTML = footerHtml || `<button class="primary-cta" id="m-ok">关闭</button>`;
    const okBtn = document.getElementById('m-ok');
    if (okBtn) okBtn.onclick = closeModal;
    document.getElementById('modal-backdrop').classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modal-backdrop').classList.add('hidden');
  }

  function showCodex() {
    SoundFX.click();
    const html = `<p style="color:#9eb3d6;margin-bottom:14px;">通关对应章节全部关卡即可点亮人教A版教材原汁原味的「阅读与思考 / 探究与发现」数学文化星典（教师模式可直接全览）。</p>
      <div class="codex-grid">${GAME_DATA.codex.map(c => {
        const open = teacherMode || save.codex.includes(c.id);
        return `<div class="codex-item ${open ? '' : 'locked'}">
          <h4>${open ? '✦ ' + c.title : '🔒 未解锁文化星典'}</h4>
          <div class="codex-ref">${c.ref}</div>
          <p>${open ? c.content : '完成对应星域的全部关卡后即可解锁阅读这段数学史传奇！'}</p>
        </div>`;
      }).join('')}</div>`;
    openModal('📜 高中数学全五册 · 数学文化星典', html);
  }

  function showFormulas() {
    SoundFX.click();
    const html = GAME_DATA.formulas.map(sec => `
      <div class="formula-section">
        <h4>${sec.chapter}</h4>
        <div class="formula-list">${sec.items.map(it => `
          <div class="formula-card">
            <div class="formula-name">${it.name}</div>
            <div class="formula-expr">${it.expr}</div>
          </div>`).join('')}
        </div>
      </div>`).join('');
    openModal('📐 高中数学全五册 · 核心公式速查手册', html);
  }

  function showMistakes() {
    SoundFX.click();
    if (save.mistakes.length === 0) {
      openModal('🎯 错题雷达', `<div style="text-align:center;padding:30px;color:#34d399;"><h3>太棒了！当前错题本为空 🎉</h3><p style="color:#9eb3d6;margin-top:8px;">探索闯关或无尽挑战中答错的题目会自动收录到这里，方便考前精准复盘。</p></div>`);
      return;
    }
    const html = save.mistakes.map((m, idx) => `
      <div class="mistake-card">
        <h4>#${idx + 1} [${m.chap}]</h4>
        <p><strong>题目：</strong>${m.q}</p>
        <p style="color:#34d399;"><strong>解析：</strong>${m.explain}</p>
      </div>`).join('');
    openModal(`🎯 错题雷达（共 ${save.mistakes.length} 题）`, html, `
      <button class="secondary-cta" id="m-clear-mistakes">清空已掌握错题</button>
      <button class="primary-cta" id="m-ok">关闭</button>
    `);
    document.getElementById('m-ok').onclick = closeModal;
    document.getElementById('m-clear-mistakes').onclick = () => {
      save.mistakes = [];
      persist();
      refreshHUD();
      closeModal();
      toast('错题本已清空！');
    };
  }

  // ---------- 初始化绑定 ----------
  function boot() {
    document.body.classList.add('hub-fullscreen');
    mountIcons();
    initInkCanvas();
    WorldArt.initSkySea(document.getElementById('starfield-canvas'));
    const compassEl = document.getElementById('brand-compass');
    if (compassEl) compassEl.innerHTML = WorldArt.compassSVG();
    const shipEl = document.getElementById('map-ship');
    if (shipEl) shipEl.innerHTML = WorldArt.shipSVG();

    // 初始化《星鲸追光》3D 掌舵动作引擎并连接存档奖励结算
    WhaleRun.init(res => {
      save.crystals = (save.crystals || 0) + res.crystals;
      save.xp = (save.xp || 0) + res.xp;
      persist();
      refreshHUD();
      const body = `
        <div style="text-align:center;padding:12px 0;">
          <div style="font-size:2.2rem;font-weight:900;color:#fde047;">${res.score} 分</div>
          <h3 style="margin:8px 0;color:#5eead4;">成功穿越「${res.seaName}」全部 5 波数学声塔！</h3>
          <p style="color:#bae6fd;">航线挑战码：<strong style="color:#fde047;font-family:Consolas,monospace;">#${res.seed}</strong>（可分享给同桌挑战你的分数！）</p>
          <p style="color:#e2e8f0;margin-top:8px;">获得奖励：<strong style="color:#38bdf8;">+${res.xp} XP</strong> · <strong style="color:#fde047;">+${res.crystals} 星晶</strong></p>
        </div>
      `;
      openModal('星鲸追光 · 航程凯旋', body, `
        <button class="secondary-cta" id="m-whale-map">返回星海地图</button>
        <button class="tactile-btn gold-3d" id="m-whale-again">再航行一局</button>
      `);
      document.getElementById('m-whale-map').onclick = () => { closeModal(); renderHub(); showView('view-hub'); };
      document.getElementById('m-whale-again').onclick = () => {
        const cur = WhaleRun.getState();
        const sIdx = cur ? cur.seaIdx : 0;
        closeModal();
        WhaleRun.startSea(sIdx);
      };
    });

    StageEngine.init(document.getElementById('game-canvas'));
    renderHub();

    document.getElementById('btn-profile').onclick = () => showProfileModal(false);
    const dockAv = document.getElementById('dock-avatar');
    if (dockAv) dockAv.onclick = () => showProfileModal(false);
    document.getElementById('import-save-input').addEventListener('change', (e) => {
      handleImportFile(e.target.files[0]);
      e.target.value = '';
    });

    const goHome = () => { SoundFX.click(); renderHub(); showView('view-hub'); };
    document.getElementById('btn-home').onclick = goHome;
    const navHub = document.getElementById('nav-hub');
    if (navHub) navHub.onclick = goHome;
    document.getElementById('btn-back-hub').onclick = goHome;
    document.getElementById('btn-back-chapter').onclick = () => { SoundFX.click(); openChapter(curChapter.id); };

    // 《星鲸追光》入口与控制绑定
    const launchCurrentWhale = () => {
      const nextT = findNextTarget();
      const meta = nextT.book ? ISLAND_META[nextT.book.id] : ISLAND_META.b1;
      openWhaleMode(meta ? meta.seaIdx : 0);
    };
    const navWhale = document.getElementById('nav-whale');
    if (navWhale) navWhale.onclick = launchCurrentWhale;
    const hubWhale = document.getElementById('btn-hub-whale');
    if (hubWhale) hubWhale.onclick = launchCurrentWhale;
    document.getElementById('btn-whale-back').onclick = goHome;
    document.querySelectorAll('#whale-sea-tabs .sea-chip').forEach(btn => {
      btn.onclick = () => openWhaleMode(Number(btn.dataset.sea));
    });
    document.querySelectorAll('#whale-lanes-bar .w-lane-btn').forEach(btn => {
      btn.onclick = () => WhaleRun.steerTo(Number(btn.dataset.lane));
    });
    document.getElementById('btn-whale-dash').onclick = () => WhaleRun.triggerDashOrRetry();
    document.getElementById('btn-whale-hint').onclick = () => WhaleRun.toggleSonarHint();
    document.getElementById('btn-whale-new').onclick = () => {
      const cur = WhaleRun.getState();
      openWhaleMode(cur ? cur.seaIdx : 0);
    };
    document.getElementById('btn-whale-code').onclick = showWhaleChallengeModal;

    const launchNext = () => {
      SoundFX.click();
      const nextT = findNextTarget();
      if (nextT && nextT.chap && nextT.lv) {
        curChapter = nextT.chap;
        startLevel(nextT.lv);
      } else {
        openChapter('ch6');
      }
    };
    document.getElementById('btn-continue').onclick = launchNext;
    if (shipEl) shipEl.onclick = launchNext;

    const fsBtn = document.getElementById('btn-fullscreen');
    if (fsBtn) {
      fsBtn.onclick = () => {
        SoundFX.click();
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
      };
    }

    document.getElementById('btn-gacha').onclick = () => showGachaModal([]);
    document.getElementById('btn-hub-gacha').onclick = () => showGachaModal([]);
    document.getElementById('btn-endless').onclick = openEndless;
    const hubEnd = document.getElementById('btn-hub-endless');
    if (hubEnd) hubEnd.onclick = openEndless;
    document.getElementById('btn-endless-back').onclick = goHome;
    document.getElementById('btn-endless-home').onclick = goHome;
    document.getElementById('btn-start-endless').onclick = startEndless;
    document.getElementById('btn-retry-endless').onclick = startEndless;
    document.querySelectorAll('#arena-filter-bar .filter-chip').forEach(btn => {
      btn.onclick = () => {
        SoundFX.click();
        endlessBookFilter = btn.dataset.book;
        document.querySelectorAll('#arena-filter-bar .filter-chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      };
    });

    document.getElementById('btn-codex').onclick = showCodex;
    document.getElementById('btn-formulas').onclick = showFormulas;
    document.getElementById('btn-mistakes').onclick = showMistakes;
    document.getElementById('btn-level-knowledge').onclick = showChapterKnowledgeCard;
    document.getElementById('btn-modal-close').onclick = closeModal;
    document.getElementById('modal-backdrop').onclick = (e) => { if (e.target.id === 'modal-backdrop') closeModal(); };

    document.getElementById('btn-submit').onclick = submitStep;
    document.getElementById('btn-next').onclick = nextStep;
    document.getElementById('btn-hint').onclick = () => {
      SoundFX.click();
      const step = curLevel.steps[stepIdx];
      toast('提示锦囊：' + step.hint);
    };

    // 课堂共探工具条事件
    document.getElementById('btn-class-timer').onclick = () => { SoundFX.click(); toggleClassTimer(); };
    document.getElementById('btn-class-pen').onclick = () => { SoundFX.click(); toggleInkPen(); };
    document.getElementById('btn-class-clear').onclick = () => {
      SoundFX.click();
      const cv = document.getElementById('ink-canvas');
      if (cv && cv._clearInk) cv._clearInk();
      toast('已清空屏幕板书');
    };

    document.getElementById('btn-teacher').onclick = (e) => {
      teacherMode = !teacherMode;
      const btn = e.currentTarget;
      btn.classList.toggle('active', teacherMode);
      document.body.classList.toggle('teacher-mode', teacherMode);
      if (!teacherMode && inkActive) toggleInkPen(false);
      SoundFX.scan();
      renderTeacherToolbar();
      toast(teacherMode ? '课堂共探模式已开启：全五册 41 关解锁 + 四战队记分牌 + 屏幕板书画笔！' : '已退出课堂模式');
      if (document.getElementById('view-chapter').classList.contains('active')) openChapter(curChapter.id);
    };

    document.getElementById('btn-sound').onclick = (e) => {
      const on = SoundFX.toggle();
      e.currentTarget.innerHTML = WorldArt.icon(on ? 'sound' : 'mute', 17);
      toast(on ? '音效已开启' : '已静音');
    };

    // 全键盘丝滑流支持（1~4 秒选答案，Enter 提交/下一题，Esc 关闭弹窗）
    document.addEventListener('keydown', (e) => {
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
      const modalOpen = !document.getElementById('modal-backdrop').classList.contains('hidden');
      if (e.key === 'Escape' && modalOpen) {
        e.preventDefault();
        closeModal();
        return;
      }
      if (modalOpen) return;
      if (e.target && e.target.matches('input, textarea, select')) return;

      const inPlay = document.getElementById('view-play').classList.contains('active');
      const inEndless = document.getElementById('view-endless').classList.contains('active') && !document.getElementById('endless-arena').classList.contains('hidden');

      if (inPlay) {
        const k = Number(e.key);
        if (k >= 1 && k <= 4 && !stepAnswered) {
          const opts = document.querySelectorAll('#interaction-area .option-btn');
          if (opts[k - 1]) { e.preventDefault(); opts[k - 1].click(); }
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (stepAnswered) nextStep(); else submitStep();
        }
      } else if (inEndless) {
        const k = Number(e.key);
        if (k >= 1 && k <= 4) {
          const opts = document.querySelectorAll('#arena-options .option-btn');
          if (opts[k - 1] && !opts[k - 1].disabled) { e.preventDefault(); opts[k - 1].click(); }
        }
      }
    });

    // 全屏登舰登录界面事件绑定
    document.getElementById('btn-login-enter').onclick = submitLoginGate;
    ['login-username', 'login-clazz', 'login-pin'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submitLoginGate(); } });
    });
    document.getElementById('btn-rand-name').onclick = () => {
      SoundFX.click();
      const pick = RANDOM_CODENAMES[Math.floor(Math.random() * RANDOM_CODENAMES.length)] + Math.floor(10 + Math.random() * 89);
      const uIn = document.getElementById('login-username');
      if (uIn) uIn.value = pick;
      showLoginError('');
    };
    document.getElementById('btn-login-guest').onclick = () => {
      SoundFX.click();
      currentUser = '';
      save = createEmptySave();
      save.avatar = loginSelectedAvatar;
      renderHub();
      closeLoginGate();
      toast('已进入游客试玩模式（随时可点击左上角档案建档保存进度）');
    };
    document.getElementById('btn-login-import').onclick = () => {
      SoundFX.click();
      document.getElementById('import-save-input').click();
    };
    document.getElementById('btn-login-teacher').onclick = () => {
      teacherMode = true;
      document.getElementById('btn-teacher').classList.add('active');
      document.body.classList.add('teacher-mode');
      renderTeacherToolbar();
      renderHub();
      closeLoginGate();
      toast('教师课堂直通已开启：全五册 41 关解锁 + 四战队记分牌 + 屏幕板书已就绪！');
    };
    const openLoginBtn = document.getElementById('btn-open-login');
    if (openLoginBtn) openLoginBtn.onclick = () => { SoundFX.click(); openLoginGate(); };

    // 每次打开游戏首先展示全屏电影级登舰登录封面
    openLoginGate();
  }

  return { boot };
})();

window.addEventListener('DOMContentLoaded', App.boot);
