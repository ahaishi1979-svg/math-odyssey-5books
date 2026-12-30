/* =========================================================
   数界纪元 v8.0 · 核心动作玩法引擎：《星鲸追光 · 3D透视星海掌舵》
   - 覆盖全五册（必修一、必修二、选必一、选必二、选必三）5 大主题海域
   - 60fps 3D 透视 7 航道 (-3..3) 海面航行、发光拱门、漂浮星晶与漩涡走位
   - 确定性 5 位数字航线挑战码：支持同桌/全班输入同一挑战码同题竞速 PK
   ========================================================= */

const WhaleRun = (() => {
  const LANES = [-3, -2, -1, 0, 1, 2, 3];
  const SEAS = [
    { id: 'b1',  name: '晴空海峡', sub: '必修一 · 集合/不等式/函数', palette: ['#58bce8', '#a8e6f0', '#fff6dc', '#fde68a', '#35b8d4', '#167db3', '#ffffff'] },
    { id: 'b2',  name: '晨雾紫湾', sub: '必修二 · 向量/复数/统计概率', palette: ['#6fa5e8', '#b8ccf6', '#fef3dc', '#fde68a', '#4d8fd6', '#265fa3', '#f5f3ff'] },
    { id: 'xb1', name: '金曦星轨', sub: '选必一 · 空间向量/圆锥曲线', palette: ['#4fb3d9', '#9be2e6', '#fff5d1', '#fcd34d', '#2aa5bd', '#136c8c', '#fef9c3'] },
    { id: 'xb2', name: '绯樱晨流', sub: '选必二 · 数列递推/导数极值', palette: ['#7aaae0', '#f3c6d8', '#fff3dc', '#fda4af', '#4a98c4', '#236694', '#fff1f2'] },
    { id: 'xb3', name: '冰川碧湾', sub: '选必三 · 计数/二项分布/正态', palette: ['#52c4d9', '#b5f2ec', '#f0fdfa', '#99f6e4', '#26b0b8', '#0e7490', '#ffffff'] }
  ];

  const fmt = n => String(n).replace('-', '−');
  const sp = n => (n === 0 ? '' : n < 0 ? ' − ' + (-n) : ' + ' + n);

  // 确定性伪随机生成器（保证同一 5 位挑战码在任何设备上生成完全相同的航线与星晶）
  function makeRng(seed) {
    let s = (seed >>> 0) || 52841;
    return () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // 生成全五册各海域第 wave (0..4) 波的精确数学水门法则
  function buildWave(seed, seaIdx, waveIdx) {
    const rng = makeRng((seed * 19391 + seaIdx * 88117 + waveIdx * 7919) >>> 0);
    const pick = arr => arr[Math.floor(rng() * arr.length)];
    const shuffle = arr => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    let rule = '', sub = '', tip = '', fn = () => false, explain = () => '';

    if (seaIdx === 0) {
      // 必修一：集合、二次不等式、函数与三角
      if (waveIdx === 0) {
        const A = shuffle(LANES).slice(0, 4).sort((a, b) => a - b);
        const B = shuffle(LANES).slice(0, 4).sort((a, b) => a - b);
        if (!A.some(x => B.includes(x))) B[0] = A[1];
        B.sort((a, b) => a - b);
        rule = '穿交集水门：x ∈ A ∩ B';
        sub = `A = {${A.map(fmt).join(', ')}}　　B = {${B.map(fmt).join(', ')}}`;
        fn = x => A.includes(x) && B.includes(x);
        tip = '交集 A ∩ B 要求门号同时出现在集合 A 和集合 B 中。';
        explain = x => `${fmt(x)} ${A.includes(x) ? '∈ A' : '∉ A'} 且 ${B.includes(x) ? '∈ B' : '∉ B'}。${tip}`;
      } else if (waveIdx === 1) {
        const c = pick([-1, 0, 1]), r = pick([1, 2]);
        const lo = c - r, hi = c + r;
        rule = `解二次不等式：(x${sp(-lo)})(x${sp(-hi)}) < 0`;
        sub = '注意严格小于号不含端点零点';
        fn = x => (x - lo) * (x - hi) < 0;
        tip = `开口向上，小于 0 取两根 ${fmt(lo)} 与 ${fmt(hi)} 之间的整数门。`;
        explain = x => `代入 x = ${fmt(x)} 得 ${(x - lo) * (x - hi)}。${tip}`;
      } else if (waveIdx === 2) {
        const b = pick([1, 2]);
        rule = `找出反例：推翻「若 x² ≥ ${b * b}，则 x ≥ ${b}」`;
        sub = '反例须满足前提 x² ≥ ' + (b * b) + '，但结论 x ≥ ' + b + ' 不成立';
        fn = x => x * x >= b * b && x < b;
        tip = `负数的平方也可以大于等于 ${b * b}！试试 x ≤ −${b} 的航道。`;
        explain = x => `x = ${fmt(x)} 时 x² = ${x * x}（${x * x >= b * b ? '满足前提' : '不满足前提'}），且 x ${x < b ? '<' : '≥'} ${b}。`;
      } else if (waveIdx === 3) {
        const k = pick([0, 1, 2]);
        rule = `指数信号门：2ˣ ≥ ${2 ** k}`;
        sub = '底数 2 > 1，指数函数严格单调递增';
        fn = x => x >= k;
        tip = `2ˣ ≥ 2^${k} 等价于 x ≥ ${k}。`;
        explain = x => `x = ${fmt(x)} 时 2ˣ = ${x >= 0 ? 2 ** x : '1/' + (2 ** (-x))}。${tip}`;
      } else {
        const s = pick([2, 3]);
        rule = '三角潮汐门：sin(xπ/' + s + ') > 0';
        sub = '门号 x 对应弧度角 θ = xπ/' + s;
        fn = x => Math.sin((x * Math.PI) / s) > 1e-7;
        tip = '正弦大于 0 对应终边在 x 轴上方（第一、二象限，不含 0 与 π）。';
        explain = x => `θ = ${fmt(x)}π/${s}，sin θ ≈ ${Math.round(Math.sin((x * Math.PI) / s) * 100) / 100}。${tip}`;
      }
    } else if (seaIdx === 1) {
      // 必修二：平面向量、复数、统计与古典概型
      if (waveIdx === 0) {
        const k = pick([-1, 1]);
        rule = `向量共线门：a = (1, ${fmt(k)}) 与 b = (x, ${fmt(2 * k)}) 平行`;
        sub = 'a ∥ b ⇔ x₁y₂ − x₂y₁ = 0';
        fn = x => 1 * (2 * k) - x * k === 0;
        tip = '横纵坐标成比例，b 的纵坐标是 a 的 2 倍，故 x = 2。';
        explain = x => `交叉相乘差为 ${2 * k - x * k}。${tip}`;
      } else if (waveIdx === 1) {
        const k = pick([-2, -1, 1, 2]);
        rule = `向量垂直门：a = (x, ${fmt(k)}) ⊥ b = (${fmt(k)}, −1)`;
        sub = '非零向量垂直 ⇔ 数量积 a · b = 0';
        fn = x => x * k + k * (-1) === 0;
        tip = `a · b = ${fmt(k)}x − (${fmt(k)}) = 0，解得 x = 1。`;
        explain = x => `代入 x = ${fmt(x)} 得 a · b = ${x * k - k}。${tip}`;
      } else if (waveIdx === 2) {
        const a = pick([1, 2]);
        rule = `复数陷阱门：z = (x² − ${a * a}) + (x${sp(-a)})i 为纯虚数`;
        sub = '纯虚数要求：实部 = 0 且 虚部 ≠ 0！';
        fn = x => (x * x - a * a === 0) && (x - a !== 0);
        tip = `x = ${a} 会使虚部也为 0（变成实数 0）！唯一正解是 x = −${a}。`;
        explain = x => `x = ${fmt(x)} 时 z = ${x * x - a * a} + (${x - a})i。${tip}`;
      } else if (waveIdx === 3) {
        rule = '复数模长门：|x + √3 i| = 2';
        sub = '复数的模 |a + bi| = √(a² + b²)';
        fn = x => x * x + 3 === 4;
        tip = '√(x² + 3) = 2 ⇒ x² = 1，所以 −1 和 1 两扇门都能通过！';
        explain = x => `|${fmt(x)} + √3 i| = √(${x * x + 3})。${tip}`;
      } else {
        const m = pick([0, 1]);
        rule = `样本均值门：数据 {−2, 0, x, ${2 + 4 * m}} 的平均数为 ${m}`;
        sub = '四数之和等于 4 × 平均数';
        fn = x => (-2 + 0 + x + (2 + 4 * m)) === 4 * m;
        tip = `四数之和为 x + ${4 * m} = ${4 * m}，故 x = 0。`;
        explain = x => `代入 x = ${fmt(x)}，四数平均为 ${(-2 + x + 2 + 4 * m) / 4}。${tip}`;
      }
    } else if (seaIdx === 2) {
      // 选必一：空间向量、直线与圆、圆锥曲线
      if (waveIdx === 0) {
        const a = pick([-2, -1, 1, 2]);
        rule = `空间向量垂直：n = (1, x, 2) ⊥ m = (${fmt(-a)}, 1, 0)`;
        sub = '空间数量积 n · m = x₁x₂ + y₁y₂ + z₁z₂ = 0';
        fn = x => (-a) + x === 0;
        tip = `n · m = ${fmt(-a)} + x + 0 = 0 ⇒ x = ${fmt(a)}。`;
        explain = x => `代入得 n · m = ${-a + x}。${tip}`;
      } else if (waveIdx === 1) {
        rule = '圆内安全航道：点 P(x, 1) 在圆 X² + Y² = 5 内部';
        sub = '点在圆内 ⇔ x₀² + y₀² < r²';
        fn = x => x * x + 1 < 5;
        tip = 'x² + 1 < 5 ⇒ x² < 4，所以 −1、0、1 三扇门全部畅通！';
        explain = x => `x = ${fmt(x)} 时 x² + 1 = ${x * x + 1} ${x * x + 1 < 5 ? '< 5' : '≥ 5'}。${tip}`;
      } else if (waveIdx === 2) {
        const c = pick([1, 2]);
        rule = `椭圆焦点门：X²/${c * c + 3} + Y²/3 = 1 的焦点横坐标 x`;
        sub = '椭圆中 c² = a² − b²，焦点在 X 轴上 (±c, 0)';
        fn = x => x * x === c * c;
        tip = `c² = ${c * c + 3} − 3 = ${c * c}，左右焦点横坐标为 ±${c}！`;
        explain = x => `c = ${c}，焦点为 (−${c}, 0) 与 (${c}, 0)。`;
      } else if (waveIdx === 3) {
        const k = pick([1, 2]);
        rule = `双曲线渐近线斜率：X² − Y²/${k * k} = 1 的渐近线斜率 x`;
        sub = '焦点在 X 轴的双曲线渐近线为 Y = ±(b/a)X';
        fn = x => Math.abs(x) === k;
        tip = `a = 1, b = ${k}，渐近线斜率为 ±${k}，两扇门均可过！`;
        explain = x => `渐近线方程为 Y = ±${k}X，斜率为 −${k} 或 ${k}。`;
      } else {
        const p = pick([2, 4]);
        rule = `抛物线准线门：Y² = ${4 * p > 12 ? 8 : 4 * p}X 的准线方程 X = x`;
        const real4p = p === 4 ? 8 : 4;
        const halfP = real4p / 4;
        rule = `抛物线准线门：Y² = ${real4p}X 的准线位置 X = x`;
        sub = '开口向右的抛物线 Y² = 2pX，准线在负半轴 X = −p/2';
        fn = x => x === -halfP;
        tip = `2p = ${real4p} ⇒ p/2 = ${halfP}，开口向右故准线为 X = −${halfP}！`;
        explain = x => `准线与焦点 (${halfP}, 0) 关于原点对称，应选 x = −${halfP}。`;
      }
    } else if (seaIdx === 3) {
      // 选必二：数列与一元函数导数
      if (waveIdx === 0) {
        const a = pick([-2, -1, 0]), d = pick([1, 2]);
        rule = `等差中项门：${fmt(a)}，x，${fmt(a + 2 * d)} 成等差数列`;
        sub = '2x = a + b';
        fn = x => 2 * x === 2 * a + 2 * d;
        tip = `等差中项 x = (${fmt(a)} + ${fmt(a + 2 * d)}) / 2 = ${fmt(a + d)}。`;
        explain = x => `前后两项平均值为 ${fmt(a + d)}。`;
      } else if (waveIdx === 1) {
        const r = pick([1, 2]);
        rule = `等比中项双解门：1，x，${r * r} 成等比数列`;
        sub = '等比中项满足 x² = ac（注意正负皆可！）';
        fn = x => x * x === r * r;
        tip = `x² = ${r * r} ⇒ x = −${r} 或 x = ${r} 均成立！`;
        explain = x => `代入 x = ${fmt(x)} 得 x² = ${x * x}。${tip}`;
      } else if (waveIdx === 2) {
        const k = pick([-2, -1, 1, 2]);
        rule = `导数切线门：曲线 f(t) = t² 在 t = x 处切线斜率为 ${fmt(2 * k)}`;
        sub = "切线斜率即导数值 f'(x) = 2x";
        fn = x => 2 * x === 2 * k;
        tip = `f'(x) = 2x = ${fmt(2 * k)} ⇒ x = ${fmt(k)}。`;
        explain = x => `在 t = ${fmt(x)} 处导数为 2×(${fmt(x)}) = ${fmt(2 * x)}。`;
      } else if (waveIdx === 3) {
        rule = '三次函数极值门：f(t) = t³ − 3t 的极值点 x';
        sub = "求导 f'(t) = 3t² − 3，令导数为 0 且左右变号";
        fn = x => 3 * x * x - 3 === 0;
        tip = "f'(x) = 3(x² − 1) = 0 ⇒ x = −1（极大值点）或 x = 1（极小值点）！";
        explain = x => `f'(${fmt(x)}) = ${3 * x * x - 3}。${tip}`;
      } else {
        const a = pick([-1, 1, 2]);
        rule = `极小值驻点门：f(t) = ½t²${sp(-a)}t 的极小值点 x`;
        sub = "f'(t) = t" + sp(-a) + ' = 0';
        fn = x => x === a;
        tip = `令导数 f'(x) = x${sp(-a)} = 0，唯一极小值点为 x = ${fmt(a)}。`;
        explain = x => `f'(${fmt(x)}) = ${fmt(x - a)}。${tip}`;
      }
    } else {
      // 选必三：计数原理、杨辉三角、二项分布与正态分布
      if (waveIdx === 0) {
        rule = '杨辉对称组合门：C(4, |x|) = 6';
        sub = '杨辉三角第 4 行系数依次为 1, 4, 6, 4, 1';
        fn = x => Math.abs(x) === 2;
        tip = 'C(4, 2) = 6，且门号取绝对值 |x| = 2，故 −2 与 2 两门全开！';
        explain = x => `|${fmt(x)}| = ${Math.abs(x)}。${tip}`;
      } else if (waveIdx === 1) {
        rule = '组合性质门：C(3, x) = 3（规定 x ∈ ℕ）';
        sub = '注意组合数下标上标须为非负整数且 C(n, k) = C(n, n−k)';
        fn = x => x === 1 || x === 2;
        tip = '负数无定义！C(3, 1) = C(3, 2) = 3，故 1 号与 2 号门可通行。';
        explain = x => (x < 0 ? '组合数上标不能为负数！' : `C(3, ${x}) = ${[1, 3, 3, 1][x] || 0}。`) + tip;
      } else if (waveIdx === 2) {
        const pNum = pick([1, 2]); // B(6, 1/3) -> 2 or B(6, 1/2) -> 3
        const denom = pNum === 1 ? 3 : 2;
        const ans = 6 / denom;
        rule = `二项分布期望门：X ~ B(6, 1/${denom}) 的均值 E(X) = x`;
        sub = '二项分布 X ~ B(n, p) 的数学期望 E(X) = np';
        fn = x => x === ans;
        tip = `E(X) = 6 × (1/${denom}) = ${ans}。`;
        explain = x => `公式 E(X) = np = ${ans}，应穿 ${ans} 号水门。`;
      } else if (waveIdx === 3) {
        const mu = pick([-1, 0, 1, 2]);
        rule = `正态钟形对称门：X ~ N(μ, σ²) 且 P(X < ${fmt(mu - 2)}) = P(X > ${fmt(mu + 2)})，求对称轴 x = μ`;
        sub = '正态曲线关于直线 X = μ 对称，尾部等概率点中点即 μ';
        fn = x => x === mu;
        tip = `对称点 ${fmt(mu - 2)} 与 ${fmt(mu + 2)} 的中点为 μ = ${fmt(mu)}！`;
        explain = x => `中点 (${fmt(mu - 2)} + ${fmt(mu + 2)}) / 2 = ${fmt(mu)}。`;
      } else {
        rule = '二项式系数和门：(1 − 2t)³ 展开式各项系数之和 x';
        sub = '求各项系数之和：令变量 t = 1 代入即可';
        fn = x => x === -1;
        tip = '令 t = 1，得 (1 − 2)³ = (−1)³ = −1！';
        explain = x => '注意区别“二项式系数和 2³=8”与“各项系数和 (令 t=1 得 −1)”！';
      }
    }

    const safeLanes = LANES.filter(fn);
    // 生成海面上的星晶菱钻(+1)与时空漩涡(-1)
    const loot = [];
    let last = 0;
    for (let k = 0; k < 3; k++) {
      const opts = LANES.filter(x => Math.abs(x - last) <= 2 && x !== last);
      last = pick(opts);
      loot.push({ at: [0.24, 0.48, 0.72][k], x: last, val: 1, gone: false });
      const badOpts = LANES.filter(x => Math.abs(x - last) >= 2);
      loot.push({ at: [0.24, 0.48, 0.72][k], x: pick(badOpts), val: -1, gone: false });
    }

    return { rule, sub, tip, fn, explain, safeLanes, loot, prizeLane: pick(safeLanes) };
  }

  // 运行时状态
  let state = null;
  let rafId = null;
  let onRewardCallback = null;

  function init(rewardCb) {
    onRewardCallback = rewardCb;
    bindEvents();
  }

  function startSea(seaIdx = 0, customCode = null) {
    stop();
    const seed = customCode || (Math.floor(10000 + Math.random() * 89999));
    const canvas = document.getElementById('whale-canvas');
    if (!canvas) return;

    state = {
      seaIdx,
      seed,
      waveIdx: 0,
      score: 0,
      crystals: 0,
      streak: 0,
      shipX: 0,
      targetLane: 0,
      prog: 0,        // 0 -> 1 水门推进进度
      waterOff: 0,
      age: 0,
      phase: 'sail',  // 'sail' | 'reveal' | 'done'
      revealHint: false,
      dashing: false,
      sparks: [],
      flashMsg: '',
      flashCol: '#fde047',
      flashLife: 0,
      canvas,
      ctx: canvas.getContext('2d')
    };

    loadWave(0);
    resizeCanvas();
    updateUI();
    let lastT = performance.now();

    function loop(now) {
      if (!state) return;
      const dt = Math.min(0.06, (now - lastT) / 1000);
      lastT = now;
      tick(dt);
      render();
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    state = null;
  }

  function loadWave(idx) {
    if (!state) return;
    state.waveIdx = idx;
    state.wave = buildWave(state.seed, state.seaIdx, idx);
    state.prog = 0;
    state.phase = 'sail';
    state.dashing = false;
    state.revealHint = false;
    updateUI();
    setMsg(`掌舵提示：点击下方 -3 ~ 3 航道键（或按 ← → 方向键）对准满足条件的水门，按空格键破浪冲刺！`);
  }

  function setMsg(txt, col = '#10324f') {
    const el = document.getElementById('whale-msg');
    if (el) { el.textContent = txt; el.style.color = col; }
  }

  function updateUI() {
    if (!state) return;
    const sea = SEAS[state.seaIdx];
    const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    setTxt('whale-sea-title', `${sea.name} · 航线码 #${state.seed}`);
    setTxt('whale-sea-sub', sea.sub);
    setTxt('whale-score', state.score);
    setTxt('whale-wave-txt', `第 ${state.waveIdx + 1} / 5 波水门`);

    const ruleEl = document.getElementById('whale-rule-main');
    const subEl = document.getElementById('whale-rule-sub');
    if (ruleEl && state.wave) ruleEl.textContent = state.wave.rule;
    if (subEl && state.wave) subEl.textContent = state.wave.sub;

    // 5 段波次灯
    const dots = document.getElementById('whale-wave-dots');
    if (dots) {
      dots.innerHTML = [0, 1, 2, 3, 4].map(i =>
        `<i class="${i < state.waveIdx ? 'got' : i === state.waveIdx ? 'now' : ''}"></i>`
      ).join('');
    }

    // 7 颗数字航道按钮高亮
    document.querySelectorAll('.w-lane-btn').forEach(btn => {
      const ln = Number(btn.dataset.lane);
      btn.classList.toggle('chosen', ln === state.targetLane);
      btn.classList.toggle('prize', state.wave && ln === state.wave.prizeLane);
      btn.classList.toggle('safe-hint', (state.revealHint || state.phase === 'reveal') && state.wave && state.wave.fn(ln));
    });

    const actBtn = document.getElementById('btn-whale-dash');
    if (actBtn) {
      actBtn.innerHTML = state.phase === 'reveal'
        ? '↻ 重新掌舵本波 (Space)'
        : `${WorldArt.icon('bolt', 18)} 破浪冲刺 (Space)`;
    }
  }

  function resizeCanvas() {
    if (!state || !state.canvas) return;
    const rect = state.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.w = Math.max(320, rect.width);
    state.h = Math.max(260, rect.height);
    state.dpr = dpr;
    state.canvas.width = Math.round(state.w * dpr);
    state.canvas.height = Math.round(state.h * dpr);
  }

  function spawnSparks(x, y, color, count = 20) {
    if (!state) return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 40 + Math.random() * 130;
      state.sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 50, life: 0.85, color });
    }
  }

  function flashBanner(msg, col = '#fde047') {
    if (!state) return;
    state.flashMsg = msg;
    state.flashCol = col;
    state.flashLife = 1.35;
  }

  function tick(dt) {
    if (!state) return;
    state.age += dt;
    state.waterOff += dt * (state.dashing ? 3.4 : 1.2);

    // 平滑转向插值
    const diff = state.targetLane - state.shipX;
    state.shipX += diff * Math.min(1, dt * 11);
    state.turnTilt = Math.max(-1, Math.min(1, diff * 1.3));

    if (state.flashLife > 0) state.flashLife = Math.max(0, state.flashLife - dt);

    state.sparks.forEach(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 180 * dt;
      p.life -= dt;
    });
    state.sparks = state.sparks.filter(p => p.life > 0);

    if (state.phase !== 'sail') return;

    // 推进水门（默认 11.5 秒从海平线驶抵船头，给足心算时间；按冲刺则 4.5 倍速破浪直冲）
    const speed = state.dashing ? 0.52 : 0.088;
    state.prog = Math.min(1, state.prog + dt * speed);

    // 更新顶部进度细光条
    const bar = document.getElementById('whale-prog-fill');
    if (bar) bar.style.width = (state.prog * 100).toFixed(1) + '%';

    // 检测沿途海面星晶与暗影漩涡碰撞
    state.wave.loot.forEach(item => {
      if (item.gone) return;
      if (Math.abs(state.prog - item.at) < 0.045 && Math.abs(state.shipX - item.x) < 0.48) {
        item.gone = true;
        if (item.val > 0) {
          state.score += 35;
          state.crystals += 8;
          SoundFX.click();
          flashBanner('💎 拾取海面星晶 +35', '#5eead4');
          updateUI();
        } else {
          state.score = Math.max(0, state.score - 20);
          SoundFX.error();
          flashBanner('🌀 擦碰时空漩涡 −20', '#fb7185');
          updateUI();
        }
      }
    });

    // 抵达水门判定！
    if (state.prog >= 1) {
      const lane = state.targetLane;
      const ok = state.wave.fn(lane);
      const hy = state.h * 0.38, endY = hy + (state.h - hy) * 0.80;
      const shipPx = state.w / 2 + lane * (Math.min(state.w * 0.94, 1060) / 7);

      if (ok) {
        state.streak++;
        const isPrize = lane === state.wave.prizeLane;
        const pts = 120 + state.streak * 25 + (isPrize ? 50 : 0);
        const crys = 20 + (isPrize ? 15 : 0);
        state.score += pts;
        state.crystals += crys;
        SoundFX.success(state.streak);
        spawnSparks(shipPx, endY - 30, '#fde047', 32);
        flashBanner(isPrize ? `✦ 完美穿过星晶门！+${pts} 分` : `✓ 声塔共鸣通过！+${pts} 分`, '#fde047');

        if (state.waveIdx < 4) {
          state.phase = 'waitNext';
          setTimeout(() => { if (state) loadWave(state.waveIdx + 1); }, 850);
        } else {
          finishSeaRun();
        }
      } else {
        // 穿错水门：声呐展开高亮所有正确水门，给出数学解析，允许立刻重闯本波！
        state.streak = 0;
        state.phase = 'reveal';
        state.dashing = false;
        SoundFX.error();
        flashBanner(`✕ ${fmt(lane)} 号门未共鸣 · 看绿光正确门`, '#fb7185');
        setMsg(`领航复盘：${state.wave.explain(lane)}（点「重新掌舵本波」再冲一次！）`, '#be123c');
        updateUI();
      }
    }
  }

  function finishSeaRun() {
    if (!state) return;
    state.phase = 'done';
    SoundFX.victory();
    const earnedCrystals = Math.max(40, state.crystals + 50);
    const earnedXP = Math.round(state.score * 0.4);
    if (onRewardCallback) {
      onRewardCallback({
        seaName: SEAS[state.seaIdx].name,
        seed: state.seed,
        score: state.score,
        crystals: earnedCrystals,
        xp: earnedXP
      });
    }
  }

  // 3D 透视夜海、星鲸、7 座水门与欧拉号实时绘制
  function render() {
    if (!state) return;
    const { ctx, w, h, dpr, age: t, prog: p, targetLane, wave } = state;
    const P = SEAS[state.seaIdx].palette;
    const hy = h * 0.37;
    const deck = Math.min(w * 0.94, 1080);
    const unit = deck / 7;
    const endY = hy + (h - hy) * 0.80;
    const xAt = (laneX, depth) => w / 2 + laneX * unit * (0.48 + 0.52 * depth);
    const yAt = depth => hy + (endY - hy) * depth;

    ctx.save();
    ctx.scale(dpr, dpr);

    // 1. 主题海域渐变极光夜空
    const sky = ctx.createLinearGradient(0, 0, 0, hy);
    sky.addColorStop(0, P[0]);
    sky.addColorStop(0.55, P[1]);
    sky.addColorStop(1, P[2]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, hy + 2);

    // 星点与伴飞领航星鲸
    for (let i = 0; i < 45; i++) {
      const sx = (i * 173.7) % w, sy = (i * 61.3) % (hy * 0.82);
      ctx.fillStyle = `rgba(255,255,255,${0.35 + 0.5 * Math.abs(Math.sin(t + i))})`;
      ctx.beginPath(); ctx.arc(sx, sy, (i % 3) * 0.7 + 0.8, 0, Math.PI * 2); ctx.fill();
    }
    // 天际飞翔的守护星鲸剪影
    const wx = w * 0.18 + Math.sin(t * 0.6) * 24, wy = hy * 0.64 + Math.sin(t * 1.6) * 8;
    ctx.save();
    ctx.translate(wx, wy);
    ctx.scale(0.55, 0.55);
    const wBody = new Path2D('M-105 -15 C-45 6 -35 -80 58 -58 C108 -48 126 -2 98 26 C66 58 -6 44 -46 28 Q-86 14 -105 -15 Z');
    ctx.fillStyle = P[6]; ctx.globalAlpha = 0.75; ctx.fill(wBody);
    ctx.restore();
    ctx.globalAlpha = 1;

    // 2. 3D 透视深海与发光目标航道走廊
    const sea = ctx.createLinearGradient(0, hy, 0, h);
    sea.addColorStop(0, P[4]);
    sea.addColorStop(0.7, P[5]);
    sea.addColorStop(1, '#030b1c');
    ctx.fillStyle = sea;
    ctx.fillRect(0, hy, w, h - hy);
    ctx.fillStyle = P[6];
    ctx.fillRect(0, hy - 1, w, 2);

    // 高亮当前选中航道光毯
    ctx.beginPath();
    ctx.moveTo(xAt(targetLane - 0.46, 0), hy);
    ctx.lineTo(xAt(targetLane + 0.46, 0), hy);
    ctx.lineTo(xAt(targetLane + 0.46, 1.25), yAt(1.25));
    ctx.lineTo(xAt(targetLane - 0.46, 1.25), yAt(1.25));
    const laneGlow = ctx.createLinearGradient(0, hy, 0, h);
    laneGlow.addColorStop(0, 'rgba(126, 252, 232, 0.03)');
    laneGlow.addColorStop(1, 'rgba(126, 252, 232, 0.26)');
    ctx.fillStyle = laneGlow;
    ctx.fill();

    // 7 条透视航道分隔流动虚线
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.32)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([6, 10]);
    ctx.lineDashOffset = -state.waterOff * 60;
    for (let k = -3.5; k <= 3.5; k += 1) {
      ctx.beginPath();
      ctx.moveTo(xAt(k, 0), hy);
      ctx.lineTo(xAt(k, 1.25), yAt(1.25));
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // 3. 远近逼近的星晶菱钻与暗影漩涡
    if (wave) {
      wave.loot.forEach(item => {
        if (item.gone) return;
        const f = 1 - (item.at - p) * 1.35;
        if (f < 0.06 || f > 1.15) return;
        const lx = xAt(item.x, f), ly = yAt(f);
        const sc = (0.45 + 0.55 * f) * Math.min(1.1, unit / 62);
        ctx.save();
        ctx.translate(lx, ly);
        ctx.scale(sc, sc);
        if (item.val > 0) {
          ctx.rotate(Math.sin(t * 5) * 0.12);
          ctx.fillStyle = '#fde047';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, -16); ctx.lineTo(12, 0); ctx.lineTo(0, 16); ctx.lineTo(-12, 0);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        } else {
          ctx.rotate(t * 3);
          ctx.fillStyle = 'rgba(244, 63, 94, 0.78)';
          ctx.beginPath(); ctx.ellipse(0, 0, 18, 9, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#4c0519';
          ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      });

      // 4. 7 座发光数学拱门（随 prog 从海平线逼近放大）
      const gf = 0.16 + 0.84 * (0.45 * p + 0.55 * p * p);
      const gy = yAt(gf);
      const gs = Math.min(1.18, unit / 86) * (0.58 + 0.44 * gf);
      const revealAll = state.phase === 'reveal' || state.revealHint;

      LANES.forEach(ln => {
        const gx = xAt(ln, gf);
        const isTarget = ln === targetLane;
        const isSafe = wave.fn(ln);
        const isPrize = ln === wave.prizeLane;

        ctx.save();
        ctx.translate(gx, gy);
        ctx.scale(gs, gs);
        if (state.phase === 'reveal' && !isSafe) ctx.globalAlpha = 0.42;

        const archCol = (revealAll && isSafe) ? '#34d399' : isTarget ? '#fde047' : '#7dd3fc';
        // 水门拱顶
        ctx.fillStyle = isTarget ? 'rgba(146, 64, 14, 0.72)' : 'rgba(15, 37, 68, 0.78)';
        ctx.strokeStyle = archCol;
        ctx.lineWidth = isTarget || (revealAll && isSafe) ? 4.5 : 2.6;
        ctx.beginPath();
        ctx.moveTo(-30, 0);
        ctx.lineTo(-30, -28);
        ctx.arc(0, -28, 30, Math.PI, 0, false);
        ctx.lineTo(30, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // 星晶奖励门顶部皇冠菱钻标记
        if (isPrize) {
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.moveTo(0, -72); ctx.lineTo(8, -62); ctx.lineTo(0, -52); ctx.lineTo(-8, -62);
          ctx.closePath(); ctx.fill();
        }

        // 门号大字
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 26px "Microsoft YaHei", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(fmt(ln), 0, -25);
        ctx.restore();
      });
    }

    // 5. 前景玩家掌舵的「欧拉号」星舰背影与劈波尾浪
    const sx = xAt(state.shipX, 1);
    const sy = endY + 14;
    const shipScale = Math.min(1.05, Math.max(0.62, unit / 96));

    // 船尾浪花粒子线
    for (let k = 0; k < 14; k++) {
      const wf = (k * 0.07 + state.waterOff * 0.5) % 1;
      const side = k % 2 ? 1 : -1;
      ctx.fillStyle = `rgba(224, 242, 254, ${(1 - wf) * 0.55})`;
      ctx.beginPath();
      ctx.arc(sx + side * (12 + wf * 34), sy + 12 + wf * 32, 2 + wf * 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(shipScale, shipScale);
    ctx.rotate(state.turnTilt * 0.16 + Math.sin(t * 3.0) * 0.022);
    // 柔和海面投影
    ctx.fillStyle = 'rgba(10, 56, 88, 0.28)';
    ctx.beginPath(); ctx.ellipse(0, 26, 44, 12, 0, 0, Math.PI * 2); ctx.fill();
    // 船尾甲板与温润红木船体（无粗黑线）
    const hullG = ctx.createLinearGradient(0, -40, 0, 34);
    hullG.addColorStop(0, '#d97b43'); hullG.addColorStop(1, '#7c3419');
    ctx.fillStyle = hullG;
    ctx.beginPath();
    ctx.moveTo(0, -44);
    ctx.quadraticCurveTo(35, -20, 38, 12);
    ctx.lineTo(28, 28);
    ctx.quadraticCurveTo(0, 38, -28, 28);
    ctx.lineTo(-38, 12);
    ctx.quadraticCurveTo(-35, -20, 0, -44);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 2.4; ctx.stroke();
    // 桅杆与小三角旗
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, -96); ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.moveTo(0, -94); ctx.lineTo(-26, -88); ctx.lineTo(0, -80); ctx.closePath(); ctx.fill();
    // 双层晨光鼓风象牙白帆
    const sailG = ctx.createLinearGradient(-30, -82, 30, -8);
    sailG.addColorStop(0, '#ffffff'); sailG.addColorStop(1, '#fef3c7');
    ctx.fillStyle = sailG;
    ctx.beginPath();
    ctx.moveTo(0, -82);
    ctx.quadraticCurveTo(-22, -48, -46, -8);
    ctx.quadraticCurveTo(0, -18, 46, -8);
    ctx.quadraticCurveTo(22, -48, 0, -82);
    ctx.closePath();
    ctx.fill();
    // 帆心海青纹饰与暖金星标
    ctx.fillStyle = 'rgba(14, 165, 233, 0.22)';
    ctx.beginPath();
    ctx.moveTo(0, -68); ctx.quadraticCurveTo(-14, -42, -30, -15); ctx.quadraticCurveTo(0, -22, 30, -15); ctx.quadraticCurveTo(14, -42, 0, -68);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.arc(0, -37, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 6. 爆炸星尘粒子与中央状态横幅
    state.sparks.forEach(sp => {
      ctx.fillStyle = sp.color;
      ctx.globalAlpha = Math.max(0, sp.life);
      ctx.beginPath(); ctx.arc(sp.x, sp.y, 3.6, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;

    if (state.flashLife > 0 && state.flashMsg) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, state.flashLife * 1.4);
      ctx.font = '800 18px "Microsoft YaHei", sans-serif';
      const tw = ctx.measureText(state.flashMsg).width + 36;
      const bx = (w - tw) / 2, by = hy + 18;
      ctx.fillStyle = 'rgba(8, 22, 52, 0.88)';
      ctx.strokeStyle = state.flashCol;
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx, by, tw, 38, 19);
      else ctx.rect(bx, by, tw, 38);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = state.flashCol;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(state.flashMsg, w / 2, by + 19);
      ctx.restore();
    }

    ctx.restore();
  }

  function steerTo(lane) {
    if (!state) return;
    state.targetLane = Math.max(-3, Math.min(3, lane));
    SoundFX.click();
    updateUI();
  }

  function triggerDashOrRetry() {
    if (!state) return;
    if (state.phase === 'reveal') {
      SoundFX.click();
      loadWave(state.waveIdx);
      return;
    }
    if (state.phase === 'sail') {
      state.dashing = true;
      SoundFX.scan();
    }
  }

  function toggleSonarHint() {
    if (!state || !state.wave) return;
    state.revealHint = !state.revealHint;
    SoundFX.click();
    setMsg(`声呐线索：${state.wave.tip}`, '#b45309');
    updateUI();
  }

  function bindEvents() {
    window.addEventListener('resize', () => { if (state) resizeCanvas(); });

    document.addEventListener('keydown', e => {
      if (!state) return;
      const view = document.getElementById('view-whale');
      if (!view || !view.classList.contains('active')) return;
      if (!document.getElementById('modal-backdrop').classList.contains('hidden')) return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        steerTo(state.targetLane - 1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        steerTo(state.targetLane + 1);
      } else if (e.key === ' ') {
        e.preventDefault();
        triggerDashOrRetry();
      }
    });
  }

  return { SEAS, init, startSea, stop, steerTo, triggerDashOrRetry, toggleSonarHint, getState: () => state };
})();