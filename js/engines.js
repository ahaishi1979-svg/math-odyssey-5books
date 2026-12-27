/* =========================================================
   五大星域专属 Canvas 实时交互与 3D 渲染引擎
   ========================================================= */

const StageEngine = (() => {
  let canvas = null;
  let ctx = null;
  let currentType = null;
  let state = {};
  let rafId = null;

  // 3D 交互旋转状态
  let rotX = 0.48;
  let rotY = -0.62;
  let isDragging = false;
  let lastMouse = { x: 0, y: 0 };
  let autoSpin = true;

  // 蒙特卡洛实验状态
  let mcHistory = [];
  let mcSuccess = 0;
  let mcTotal = 0;

  function init(canvasEl) {
    canvas = canvasEl;
    ctx = canvas.getContext('2d');
    bindPointerEvents();
  }

  function bindPointerEvents() {
    canvas.addEventListener('pointerdown', (e) => {
      if (currentType === 'solid_3d_cube' || currentType === 'solid_3d_volume' || currentType === 'space_vec_3d') {
        isDragging = true;
        autoSpin = false;
        lastMouse = { x: e.clientX, y: e.clientY };
        canvas.setPointerCapture(e.pointerId);
      }
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastMouse.x;
      const dy = e.clientY - lastMouse.y;
      rotY += dx * 0.01;
      rotX += dy * 0.01;
      rotX = Math.max(-1.3, Math.min(1.3, rotX));
      lastMouse = { x: e.clientX, y: e.clientY };
    });
    canvas.addEventListener('pointerup', () => { isDragging = false; });
    canvas.addEventListener('pointercancel', () => { isDragging = false; });
  }

  function mount(type, params, values, toolsEl, readoutEl, overlayEl) {
    if (rafId) cancelAnimationFrame(rafId);
    currentType = type;
    state = { params: params || {}, values: Object.assign({}, values || {}), toolsEl, readoutEl, overlayEl, t: 0 };
    toolsEl.innerHTML = '';
    overlayEl.innerHTML = '';

    if (type === 'solid_3d_cube' || type === 'solid_3d_volume' || type === 'space_vec_3d') {
      autoSpin = true;
      rotX = 0.45;
      rotY = -0.65;
      toolsEl.innerHTML = `
        <button class="mini-tool-btn active" id="tool-spin">🔄 自动旋转</button>
        <button class="mini-tool-btn" id="tool-reset3d">🎯 重置视角</button>
      `;
      overlayEl.innerHTML = '<span>🖱️ 按住画面拖拽可 360° 自由旋转 3D 模型</span><span>3D 实时透视渲染引擎</span>';
      document.getElementById('tool-spin').onclick = (e) => {
        autoSpin = !autoSpin;
        e.target.classList.toggle('active', autoSpin);
      };
      document.getElementById('tool-reset3d').onclick = () => { rotX = 0.45; rotY = -0.65; };
    }

    if (type === 'prob_montecarlo') {
      mcHistory = [];
      mcSuccess = 0;
      mcTotal = 0;
      toolsEl.innerHTML = `
        <button class="mini-tool-btn" id="mc-10">+10次</button>
        <button class="mini-tool-btn" id="mc-100">+100次</button>
        <button class="mini-tool-btn active" id="mc-1000">+1000次</button>
        <button class="mini-tool-btn" id="mc-reset">重置</button>
      `;
      const runBatch = (n) => {
        SoundFX.scan();
        const p = state.params.trueP || 0.75;
        for (let i = 0; i < n; i++) {
          mcTotal++;
          if (Math.random() < p) mcSuccess++;
          if (mcTotal <= 60 || mcTotal % Math.max(1, Math.floor(mcTotal / 120)) === 0 || i === n - 1) {
            mcHistory.push({ n: mcTotal, f: mcSuccess / mcTotal });
          }
        }
        if (mcHistory.length > 260) {
          mcHistory = mcHistory.filter((_, idx) => idx % 2 === 0 || idx === mcHistory.length - 1);
        }
        updateReadout();
      };
      document.getElementById('mc-10').onclick = () => runBatch(10);
      document.getElementById('mc-100').onclick = () => runBatch(100);
      document.getElementById('mc-1000').onclick = () => runBatch(1000);
      document.getElementById('mc-reset').onclick = () => { mcHistory = []; mcSuccess = 0; mcTotal = 0; updateReadout(); };
      runBatch(20);
    }

    updateReadout();
    loop();
  }

  function updateValues(newValues) {
    state.values = Object.assign({}, state.values, newValues);
    updateReadout();
  }

  function loop() {
    state.t += 0.025;
    render();
    rafId = requestAnimationFrame(loop);
  }

  function clearBg() {
    const W = canvas.width, H = canvas.height;
    const grad = ctx.createRadialGradient(W * 0.5, H * 0.45, 20, W * 0.5, H * 0.5, W * 0.7);
    grad.addColorStop(0, '#0f1b38');
    grad.addColorStop(1, '#060b18');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  function drawGrid(cx, cy, scale) {
    const W = canvas.width, H = canvas.height;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 1;
    for (let x = cx % scale; x < W; x += scale) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = cy % scale; y < H; y += scale) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    // 坐标轴
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
  }

  function drawArrow(x1, y1, x2, y2, color, width = 3, label = '') {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const len = Math.hypot(x2 - x1, y2 - y1);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    if (len > 8) {
      const head = 11;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(angle - 0.42), y2 - head * Math.sin(angle - 0.42));
      ctx.lineTo(x2 - head * Math.cos(angle + 0.42), y2 - head * Math.sin(angle + 0.42));
      ctx.closePath();
      ctx.fill();
    }
    if (label) {
      ctx.font = 'bold 14px "Segoe UI", sans-serif';
      ctx.fillText(label, (x1 + x2) / 2 + 8, (y1 + y2) / 2 - 8);
    }
    ctx.restore();
  }

  function render() {
    clearBg();
    switch (currentType) {
      case 'vector_combine': renderVectorCombine(); break;
      case 'vector_dot': renderVectorDot(); break;
      case 'triangle_radar': renderTriangleRadar(); break;
      case 'complex_plane': renderComplexPlane(); break;
      case 'complex_rotate': renderComplexRotate(); break;
      case 'complex_roots': renderComplexRoots(); break;
      case 'solid_3d_cube': render3DCube(); break;
      case 'solid_3d_volume': render3DVolume(); break;
      case 'stats_stratified': renderStatsStratified(); break;
      case 'stats_histogram': renderStatsHistogram(); break;
      case 'stats_tank': renderStatsTank(); break;
      case 'prob_dice_grid': renderProbDiceGrid(); break;
      case 'prob_circuit': renderProbCircuit(); break;
      case 'prob_montecarlo': renderProbMonteCarlo(); break;
      // 必修一 & 选必一二三 新增 11 大交互引擎
      case 'venn_logic': renderVennLogic(); break;
      case 'ineq_parabola': renderIneqParabola(); break;
      case 'func_explorer': renderFuncExplorer(); break;
      case 'trig_wave': renderTrigWave(); break;
      case 'space_vec_3d': renderSpaceVec3D(); break;
      case 'conic_lab': renderConicLab(); break;
      case 'sequence_stairs': renderSequenceStairs(); break;
      case 'calculus_tangent': renderCalculusTangent(); break;
      case 'yanghui_triangle': renderYanghuiTriangle(); break;
      case 'normal_bell': renderNormalBell(); break;
      case 'regression_scatter': renderRegressionScatter(); break;
      default: break;
    }
  }

  // ---------- 第六章：向量合成 ----------
  function renderVectorCombine() {
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.45, cy = H * 0.58, s = 38;
    drawGrid(cx, cy, s);
    const p = state.params;
    const v = state.values;
    const toX = x => cx + x * s, toY = y => cy - y * s;

    let v1, v2, res, l1, l2;
    if (p.mode === 'wind') {
      v1 = p.wind;
      v2 = [v.vx ?? 1, v.vy ?? 1];
      res = [v1[0] + v2[0], v1[1] + v2[1]];
      l1 = `星风 w(${v1[0]},${v1[1]})`;
      l2 = `推进 v(${v2[0]},${v2[1]})`;
    } else {
      const lam = v.lambda ?? (p.preset ? p.preset.lambda : 0);
      const mu = v.mu ?? (p.preset ? p.preset.mu : 0);
      v1 = [p.e1[0] * lam, p.e1[1] * lam];
      v2 = [p.e2[0] * mu, p.e2[1] * mu];
      res = [v1[0] + v2[0], v1[1] + v2[1]];
      l1 = `λe₁(${v1[0]},${v1[1]})`;
      l2 = `μe₂(${v2[0]},${v2[1]})`;
      // 基底参考
      drawArrow(cx, cy, toX(p.e1[0]), toY(p.e1[1]), 'rgba(56,189,248,0.35)', 2, 'e₁');
      drawArrow(cx, cy, toX(p.e2[0]), toY(p.e2[1]), 'rgba(167,139,250,0.35)', 2, 'e₂');
    }

    // 目标星门（呼吸光环）
    const tx = toX(p.target[0]), ty = toY(p.target[1]);
    const pulse = 14 + Math.sin(state.t * 3) * 4;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(tx, ty, pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath(); ctx.arc(tx, ty, 5, 0, Math.PI * 2); ctx.fill();
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`目标星门 T(${p.target[0]},${p.target[1]})`, tx + 16, ty - 6);

    // 平行四边形虚线
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.beginPath();
    ctx.moveTo(toX(v1[0]), toY(v1[1])); ctx.lineTo(toX(res[0]), toY(res[1]));
    ctx.moveTo(toX(v2[0]), toY(v2[1])); ctx.lineTo(toX(res[0]), toY(res[1]));
    ctx.stroke();
    ctx.restore();

    drawArrow(cx, cy, toX(v1[0]), toY(v1[1]), '#38bdf8', 3, (v1[0] || v1[1]) ? l1 : '');
    drawArrow(cx, cy, toX(v2[0]), toY(v2[1]), '#a78bfa', 3, (v2[0] || v2[1]) ? l2 : '');

    const hit = res[0] === p.target[0] && res[1] === p.target[1];
    drawArrow(cx, cy, toX(res[0]), toY(res[1]), hit ? '#34d399' : '#fb7185', 4, (res[0] || res[1]) ? `合向量 (${res[0]},${res[1]})` : '');
  }

  // ---------- 第六章：数量积与垂直 ----------
  function renderVectorDot() {
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.5, cy = H * 0.62, s = 36;
    drawGrid(cx, cy, s);
    const p = state.params;
    const ax = p.ax, ay = p.ay;
    const bx = state.values.bx !== undefined ? state.values.bx : p.bx;
    const by = p.by;
    const toX = x => cx + x * s, toY = y => cy - y * s;

    const dot = ax * bx + ay * by;
    const ma = Math.hypot(ax, ay), mb = Math.hypot(bx, by);
    const cosT = (ma && mb) ? Math.max(-1, Math.min(1, dot / (ma * mb))) : 0;
    const deg = Math.round(Math.acos(cosT) * 180 / Math.PI);
    const isPerp = Math.abs(dot) < 0.01;

    // 夹角扇形
    const angA = Math.atan2(-ay, ax);
    const angB = Math.atan2(-by, bx);
    ctx.save();
    ctx.strokeStyle = isPerp ? '#34d399' : '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 34, Math.min(angA, angB), Math.max(angA, angB));
    ctx.stroke();
    ctx.fillStyle = isPerp ? '#34d399' : '#fbbf24';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(`θ = ${deg}°`, cx + 38, cy - 34);
    ctx.restore();

    drawArrow(cx, cy, toX(ax), toY(ay), '#38bdf8', 3.5, `a(${ax},${ay})`);
    drawArrow(cx, cy, toX(bx), toY(by), isPerp ? '#34d399' : '#fb7185', 3.5, `b(${bx.toFixed(1)},${by.toFixed(1)})`);

    if (isPerp) {
      ctx.fillStyle = 'rgba(52,211,153,0.18)';
      ctx.beginPath(); ctx.arc(cx, cy, 70 + Math.sin(state.t * 4) * 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('✦ 正交护盾已激活 (a·b = 0) ✦', 20, 34);
    }
  }

  // ---------- 第六章：正余弦定理测距雷达 ----------
  function renderTriangleRadar() {
    const W = canvas.width, H = canvas.height;
    const p = state.params;
    // 雷达同心圆
    const cx = W * 0.5, cy = H * 0.52;
    for (let r = 50; r <= 180; r += 45) {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    }
    // 扫描线
    const sweep = state.t * 1.1;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(sweep) * 180, cy + Math.sin(sweep) * 180); ctx.stroke();

    const scale = 28;
    const C = { x: 170, y: 340 };
    const B = { x: C.x + p.a * scale, y: C.y };
    const rad = p.C * Math.PI / 180;
    const A = { x: C.x + p.b * scale * Math.cos(rad), y: C.y - p.b * scale * Math.sin(rad) };

    // 填充面积
    ctx.fillStyle = p.highlight === 'area' ? 'rgba(52, 211, 153, 0.22)' : 'rgba(56, 189, 248, 0.12)';
    ctx.beginPath(); ctx.moveTo(C.x, C.y); ctx.lineTo(B.x, B.y); ctx.lineTo(A.x, A.y); ctx.closePath(); ctx.fill();

    // 三边
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath(); ctx.moveTo(C.x, C.y); ctx.lineTo(B.x, B.y); ctx.lineTo(A.x, A.y); ctx.closePath(); ctx.stroke();

    if (p.highlight === 'c') {
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 4;
      ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
      ctx.setLineDash([]);
    }

    // 顶点与标注
    [[A, 'A'], [B, 'B'], [C, 'C']].forEach(([pt, name]) => {
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(name, pt.x - 18, pt.y - 10);
    });
    ctx.fillStyle = '#7dd3fc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(`a = ${p.a}`, (C.x + B.x) / 2 - 15, C.y + 24);
    ctx.fillText(`b = ${p.b}`, (C.x + A.x) / 2 - 52, (C.y + A.y) / 2);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`∠C = ${p.C}°`, C.x + 28, C.y - 14);
    ctx.fillText(p.highlight === 'c' ? 'c = ?' : '目标星域 △ABC', (A.x + B.x) / 2 + 12, (A.y + B.y) / 2);
  }

  // ---------- 第七章：复平面定位 ----------
  function renderComplexPlane() {
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.5, cy = H * 0.5, s = 36;
    drawGrid(cx, cy, s);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('实轴 Re (x)', W - 82, cy - 8);
    ctx.fillText('虚轴 Im (y)', cx + 10, 22);

    const p = state.params;
    const toX = x => cx + x * s, toY = y => cy - y * s;
    const [rx, ry] = p.ref || [3, -4];
    drawArrow(cx, cy, toX(rx), toY(ry), '#a78bfa', 3, `z₀ = ${rx}${ry >= 0 ? '+' : ''}${ry}i`);

    const re = state.values.re !== undefined ? state.values.re : (p.re ?? 0);
    const im = state.values.im !== undefined ? state.values.im : (p.im ?? 0);
    const match = p.showConj && re === rx && im === -ry;

    // 模长圆
    const mod = Math.hypot(rx, ry);
    ctx.strokeStyle = 'rgba(167,139,250,0.25)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(cx, cy, mod * s, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    if (p.showConj) {
      drawArrow(cx, cy, toX(re), toY(im), match ? '#34d399' : '#fbbf24', 3.5, `信标 (${re}${im >= 0 ? '+' : ''}${im}i)`);
      if (match) {
        ctx.strokeStyle = '#34d399';
        ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(toX(rx), toY(ry)); ctx.lineTo(toX(re), toY(im)); ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }

  // ---------- 第七章：复数旋转跃迁 ----------
  function renderComplexRotate() {
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.5, cy = H * 0.56, s = 34;
    drawGrid(cx, cy, s);
    const p = state.params;
    const toX = x => cx + x * s, toY = y => cy - y * s;
    const [sx, sy] = p.start, [tx, ty] = p.target;

    drawArrow(cx, cy, toX(sx), toY(sy), '#38bdf8', 3, `起点 z₁`);
    drawArrow(cx, cy, toX(tx), toY(ty), '#fbbf24', 3.5, `目标跃迁点`);

    // 动态旋转螺旋演示弧线
    const r1 = Math.hypot(sx, sy), r2 = Math.hypot(tx, ty);
    const a1 = Math.atan2(sy, sx), a2 = Math.atan2(ty, tx);
    const prog = (Math.sin(state.t * 1.4) + 1) / 2;
    const curR = r1 + (r2 - r1) * prog;
    let dA = a2 - a1;
    if (dA < 0) dA += Math.PI * 2;
    const curA = a1 + dA * prog;
    const px = toX(curR * Math.cos(curA)), py = toY(curR * Math.sin(curA));

    ctx.strokeStyle = 'rgba(167, 139, 250, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let k = 0; k <= 30; k++) {
      const f = k / 30;
      const rr = r1 + (r2 - r1) * f;
      const aa = a1 + dA * f;
      const x = toX(rr * Math.cos(aa)), y = toY(rr * Math.sin(aa));
      if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = '#34d399';
    ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('复数乘法几何意义：模相乘，辐角相加', 18, 28);
  }

  // ---------- 第七章：1 的 n 次方根 ----------
  function renderComplexRoots() {
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.5, cy = H * 0.52, R = 145;
    drawGrid(cx, cy, 48);
    const n = state.values.n || state.params.n || 3;

    // 单位圆
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

    const pts = [];
    for (let k = 0; k < n; k++) {
      const ang = (2 * Math.PI * k) / n;
      pts.push({ x: cx + R * Math.cos(ang), y: cy - R * Math.sin(ang) });
    }
    // 正 n 边形
    ctx.fillStyle = n === 6 ? 'rgba(52, 211, 153, 0.16)' : 'rgba(167, 139, 250, 0.16)';
    ctx.strokeStyle = n === 6 ? '#34d399' : '#a78bfa';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    pts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    pts.forEach((pt, k) => {
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(pt.x, pt.y); ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`ω^${k}`, pt.x + 8, pt.y - 6);
    });

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(`z^${n} = 1 的 ${n} 个单位根（相邻辐角差 ${(360 / n).toFixed(1)}°）`, 18, 28);
  }

  // ---------- 第八章：纯 JS 3D 正方体引擎 ----------
  function project3D(x, y, z, scale = 125) {
    const cy = Math.cos(rotY), sy = Math.sin(rotY);
    const cx = Math.cos(rotX), sx = Math.sin(rotX);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    const y2 = y * cx - z1 * sx;
    const z2 = y * sx + z1 * cx;
    const fov = 4.2;
    const p = fov / (fov + z2);
    return { x: canvas.width * 0.5 + x1 * scale * p, y: canvas.height * 0.52 - y2 * scale * p, z: z2 };
  }

  function render3DCube() {
    if (autoSpin) rotY += 0.008;
    const verts = {
      A: [-1, -1, 1], B: [1, -1, 1], C: [1, -1, -1], D: [-1, -1, -1],
      A1: [-1, 1, 1], B1: [1, 1, 1], C1: [1, 1, -1], D1: [-1, 1, -1]
    };
    const proj = {};
    for (const k in verts) proj[k] = project3D(...verts[k]);

    const p = state.params;
    // 高亮面
    if (p.face) {
      ctx.fillStyle = 'rgba(52, 211, 153, 0.22)';
      ctx.beginPath();
      p.face.forEach((v, i) => i === 0 ? ctx.moveTo(proj[v].x, proj[v].y) : ctx.lineTo(proj[v].x, proj[v].y));
      ctx.closePath();
      ctx.fill();
    }

    // 12 条棱
    const edges = [
      ['A','B'],['B','C'],['C','D'],['D','A'],
      ['A1','B1'],['B1','C1'],['C1','D1'],['D1','A1'],
      ['A','A1'],['B','B1'],['C','C1'],['D','D1']
    ];
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
    ctx.lineWidth = 2;
    edges.forEach(([u, v]) => {
      ctx.beginPath(); ctx.moveTo(proj[u].x, proj[u].y); ctx.lineTo(proj[v].x, proj[v].y); ctx.stroke();
    });

    // 辅助线
    if (p.aux) {
      ctx.save();
      ctx.setLineDash([6, 5]);
      p.aux.forEach(([u, v, col]) => {
        ctx.strokeStyle = col; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(proj[u].x, proj[u].y); ctx.lineTo(proj[v].x, proj[v].y); ctx.stroke();
      });
      ctx.restore();
    }

    // 重点高亮线
    if (p.edges) {
      p.edges.forEach(([u, v, col]) => {
        ctx.strokeStyle = col; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(proj[u].x, proj[u].y); ctx.lineTo(proj[v].x, proj[v].y); ctx.stroke();
      });
    }

    // 顶点标签
    for (const k in proj) {
      const pt = proj[k];
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 14px sans-serif';
      ctx.fillStyle = '#e0f2fe';
      ctx.fillText(k, pt.x + 8, pt.y - 6);
    }
  }

  // ---------- 第八章：3D 圆锥 / 球体体积 ----------
  function render3DVolume() {
    if (autoSpin) rotY += 0.01;
    const p = state.params;
    if (p.shape === 'sphere') {
      const R = 1.2;
      for (let lat = -60; lat <= 60; lat += 30) {
        const rad = lat * Math.PI / 180;
        const r = R * Math.cos(rad), y = R * Math.sin(rad);
        ctx.strokeStyle = lat === 0 ? '#38bdf8' : 'rgba(56,189,248,0.35)';
        ctx.lineWidth = lat === 0 ? 2.5 : 1.5;
        ctx.beginPath();
        for (let i = 0; i <= 36; i++) {
          const a = i * Math.PI * 2 / 36;
          const pt = project3D(r * Math.cos(a), y, r * Math.sin(a), 120);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      for (let lon = 0; lon < 180; lon += 30) {
        const a = lon * Math.PI / 180;
        ctx.strokeStyle = 'rgba(167,139,250,0.35)';
        ctx.beginPath();
        for (let i = 0; i <= 36; i++) {
          const b = i * Math.PI * 2 / 36;
          const pt = project3D(R * Math.sin(b) * Math.cos(a), R * Math.cos(b), R * Math.sin(b) * Math.sin(a), 120);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(`球体护盾半径 R = ${p.r}，体积 V = (4/3)πR³`, 20, 32);
    } else {
      // 3D 圆锥 + 祖暅扫描截面
      const hVal = state.values.h ?? p.h ?? 2;
      const hNorm = hVal * 0.34;
      const rNorm = 1.05;
      const apex = project3D(0, hNorm - 0.6, 0, 125);
      const basePts = [];
      for (let i = 0; i <= 32; i++) {
        const a = i * Math.PI * 2 / 32;
        basePts.push(project3D(rNorm * Math.cos(a), -0.6, rNorm * Math.sin(a), 125));
      }
      // 侧面母线
      ctx.strokeStyle = 'rgba(56,189,248,0.45)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 32; i += 4) {
        ctx.beginPath(); ctx.moveTo(apex.x, apex.y); ctx.lineTo(basePts[i].x, basePts[i].y); ctx.stroke();
      }
      // 底面圆
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      basePts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.stroke();

      // 祖暅原理扫描截面圆
      const scan = (Math.sin(state.t * 1.5) + 1) / 2;
      const sy = -0.6 + hNorm * scan;
      const sr = rNorm * (1 - scan);
      ctx.strokeStyle = '#34d399';
      ctx.fillStyle = 'rgba(52,211,153,0.2)';
      ctx.beginPath();
      for (let i = 0; i <= 32; i++) {
        const a = i * Math.PI * 2 / 32;
        const pt = project3D(sr * Math.cos(a), sy, sr * Math.sin(a), 125);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();

      const vol = (p.r * p.r * hVal) / 3;
      ctx.fillStyle = vol === p.targetV ? '#34d399' : '#fbbf24';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(`当前圆锥：r = ${p.r}, h = ${hVal}  ⇒  V = ${vol.toFixed(1)}π`, 20, 32);
    }
  }

  // ---------- 第九章：分层抽样条形图 ----------
  function renderStatsStratified() {
    const W = canvas.width, H = canvas.height;
    const p = state.params;
    const sVals = [state.values.s1 ?? p.s1 ?? 20, state.values.s2 ?? p.s2 ?? 20, state.values.s3 ?? p.s3 ?? 10];
    const colors = ['#38bdf8', '#a78bfa', '#fb923c'];

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(`目标样本总量：${p.sample} 艘   |   当前已分配：${sVals[0]+sVals[1]+sVals[2]} 艘`, 24, 34);

    p.pop.forEach((popN, i) => {
      const x = 90 + i * 190;
      const baseY = 365;
      const popH = (popN / 600) * 240;
      const ratio = sVals[i] / popN;
      const idealRatio = p.sample / 1000;
      const ok = Math.abs(ratio - idealRatio) < 0.001;

      // 总体柱
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(x, baseY - popH, 100, popH);
      ctx.strokeStyle = colors[i];
      ctx.strokeRect(x, baseY - popH, 100, popH);

      // 抽样占比柱
      const sH = Math.min(popH, (sVals[i] / 40) * 220);
      ctx.fillStyle = ok ? 'rgba(52,211,153,0.75)' : colors[i];
      ctx.fillRect(x + 18, baseY - sH, 64, sH);

      ctx.fillStyle = '#fff';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(p.names[i], x + 2, baseY + 24);
      ctx.fillStyle = ok ? '#34d399' : '#fbbf24';
      ctx.fillText(`抽 ${sVals[i]} 艘 (${(ratio * 100).toFixed(1)}%)`, x + 4, baseY - sH - 10);
    });
  }

  // ---------- 第九章：频率分布直方图 ----------
  function renderStatsHistogram() {
    const W = canvas.width, H = canvas.height;
    const bins = state.params.bins || [0.1, 0.2, 0.35, 0.25, 0.1];
    const ox = 85, oy = 370, bw = 96, maxH = 260;

    // 坐标轴
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(ox, 60); ctx.lineTo(ox, oy); ctx.lineTo(ox + bw * 5 + 30, oy); ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('频率 / 组距', 14, 52);
    ctx.fillText('演习得分', ox + bw * 5 - 10, oy + 38);

    bins.forEach((f, i) => {
      const h = (f / 0.4) * maxH;
      const x = ox + i * bw;
      const isHL = state.params.highlightBin === i;
      ctx.fillStyle = isHL ? 'rgba(251, 146, 60, 0.72)' : 'rgba(56, 189, 248, 0.45)';
      ctx.fillRect(x, oy - h, bw - 3, h);
      ctx.strokeStyle = isHL ? '#fbbf24' : '#38bdf8';
      ctx.lineWidth = isHL ? 3 : 1.5;
      ctx.strokeRect(x, oy - h, bw - 3, h);

      ctx.fillStyle = '#fff';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(`面积=${f.toFixed(2)}`, x + 12, oy - h - 10);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(`${50 + i * 10}`, x - 8, oy + 22);
    });
    ctx.fillText('100', ox + bw * 5 - 12, oy + 22);
  }

  // ---------- 第九章：二战德军坦克估测 ----------
  function renderStatsTank() {
    const W = canvas.width, H = canvas.height;
    const p = state.params;
    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('📡 绝密截获样本：5 艘连续编号敌舰', 24, 38);

    // 绘制数轴 0 ~ 160
    const x0 = 50, x1 = W - 50, y = 215;
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();

    const mapX = n => x0 + (n / 160) * (x1 - x0);
    p.samples.forEach((num, idx) => {
      const px = mapX(num);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(px, y, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(`#${num}`, px - 16, y - 22 - (idx % 2) * 18);
    });

    // 最大值 m 与间隔推算区
    const m = Math.max(...p.samples);
    const est = Math.round(m + m / p.samples.length - 1);
    ctx.strokeStyle = '#fbbf24';
    ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(mapX(m), y - 70); ctx.lineTo(mapX(m), y + 55); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`最大样本 m = ${m}`, mapX(m) - 55, y + 75);

    // 推算扩展段
    ctx.fillStyle = 'rgba(52, 211, 153, 0.28)';
    ctx.fillRect(mapX(m), y - 14, mapX(est) - mapX(m), 28);
    ctx.fillStyle = '#34d399';
    ctx.fillText(`+ 平均间隔 (m/k - 1)`, mapX(m) + 6, y - 24);

    if (p.revealed) {
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(`✅ 统计估计 N̂ = ${est}   |   真实敌舰总数 N = ${p.trueN}（误差仅 2%）`, 24, 360);
    } else {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '14px sans-serif';
      ctx.fillText('提示：样本在 [1, N] 内均匀分布，最大值 m 距离真实终点 N 大约还差一个平均间隔！', 24, 360);
    }
  }

  // ---------- 第十章：6x6 双骰子矩阵 ----------
  function renderProbDiceGrid() {
    const startX = 155, startY = 58, cell = 56;
    const targetSum = state.params.targetSum || 7;
    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('骰子 2（列）→', startX + 115, 28);

    for (let r = 1; r <= 6; r++) {
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`(${r})`, startX - 36, startY + (r - 1) * cell + 34);
      for (let c = 1; c <= 6; c++) {
        if (r === 1) ctx.fillText(`(${c})`, startX + (c - 1) * cell + 18, startY - 12);
        const x = startX + (c - 1) * cell, y = startY + (r - 1) * cell;
        const hit = (r + c) === targetSum;
        ctx.fillStyle = hit ? 'rgba(251, 113, 133, 0.72)' : 'rgba(30, 41, 59, 0.85)';
        ctx.fillRect(x + 2, y + 2, cell - 4, cell - 4);
        ctx.strokeStyle = hit ? '#fbbf24' : 'rgba(148, 163, 184, 0.25)';
        ctx.strokeRect(x + 2, y + 2, cell - 4, cell - 4);
        ctx.fillStyle = hit ? '#fff' : '#94a3b8';
        ctx.font = hit ? 'bold 14px sans-serif' : '12px sans-serif';
        ctx.fillText(`${r},${c}`, x + 15, y + 25);
        ctx.fillStyle = hit ? '#fef08a' : '#64748b';
        ctx.fillText(`和=${r + c}`, x + 12, y + 44);
      }
    }
  }

  // ---------- 第十章：串并联引擎电路 ----------
  function renderProbCircuit() {
    const W = canvas.width, H = canvas.height;
    const { mode, p1, p2 } = state.params;
    const cy = H * 0.5;

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    if (mode === 'series') {
      ctx.beginPath(); ctx.moveTo(60, cy); ctx.lineTo(W - 60, cy); ctx.stroke();
      drawEngineBox(210, cy, `引擎 A`, `P(A) = ${p1}`, '#38bdf8');
      drawEngineBox(470, cy, `引擎 B`, `P(B) = ${p2}`, '#a78bfa');
      // 流动能量点
      const fx = 60 + ((state.t * 110) % (W - 120));
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.arc(fx, cy, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('串联电路：必须 A、B 同时正常才能通电！', 24, 42);
    } else {
      ctx.beginPath();
      ctx.moveTo(60, cy); ctx.lineTo(170, cy);
      ctx.moveTo(170, cy - 85); ctx.lineTo(170, cy + 85);
      ctx.moveTo(170, cy - 85); ctx.lineTo(510, cy - 85);
      ctx.moveTo(170, cy + 85); ctx.lineTo(510, cy + 85);
      ctx.moveTo(510, cy - 85); ctx.lineTo(510, cy + 85);
      ctx.moveTo(510, cy); ctx.lineTo(W - 60, cy);
      ctx.stroke();
      drawEngineBox(340, cy - 85, `主引擎 A`, `P(A) = ${p1}`, '#34d399');
      drawEngineBox(340, cy + 85, `备份引擎 B`, `P(B) = ${p2}`, '#a78bfa');
      const fx = 170 + ((state.t * 110) % 340);
      ctx.fillStyle = '#34d399';
      ctx.beginPath(); ctx.arc(fx, cy - 85, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(fx, cy + 85, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('并联冗余电路：A、B 至少有一台正常即可通电！', 24, 42);
    }
  }

  function drawEngineBox(cx, cy, title, sub, color) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(cx - 72, cy - 34, 144, 68);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.strokeRect(cx - 72, cy - 34, 144, 68);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(title, cx - 36, cy - 4);
    ctx.fillStyle = color;
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(sub, cx - 38, cy + 18);
  }

  // ---------- 第十章：蒙特卡洛大数定律折线图 ----------
  function renderProbMonteCarlo() {
    const W = canvas.width, H = canvas.height;
    const ox = 64, oy = 375, gw = W - 100, gh = 290;
    const trueP = state.params.trueP || 0.75;

    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(ox, oy - gh); ctx.lineTo(ox, oy); ctx.lineTo(ox + gw, oy); ctx.stroke();

    // 刻度 0, 0.5, 0.75, 1.0
    [0, 0.25, 0.5, 0.75, 1].forEach(v => {
      const y = oy - v * gh;
      ctx.fillStyle = '#94a3b8';
      ctx.font = '12px sans-serif';
      ctx.fillText(v.toFixed(2), 18, y + 4);
    });

    // 理论概率参考线
    const ty = oy - trueP * gh;
    ctx.save();
    ctx.setLineDash([7, 5]);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(ox, ty); ctx.lineTo(ox + gw, ty); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`理论概率 P = ${trueP}`, ox + gw - 125, ty - 8);

    // 频率收敛折线
    if (mcHistory.length > 1) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      mcHistory.forEach((pt, idx) => {
        const x = ox + (idx / (mcHistory.length - 1)) * gw;
        const y = oy - pt.f * gh;
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }

    const curF = mcTotal ? (mcSuccess / mcTotal).toFixed(4) : '0.0000';
    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(`已模拟试验 n = ${mcTotal} 次   |   当前频率 = ${curF}`, ox, 44);
  }

  // =========================================================
  // 新增 11 大全五册交互引擎（必修一 / 选必一 / 选必二 / 选必三）
  // =========================================================

  // 1. 必修一第1章：韦恩图与逻辑集合
  function renderVennLogic() {
    const W = canvas.width, H = canvas.height, cy = H * 0.54;
    const p = state.params;
    if (p.op === 'imply') {
      ctx.fillStyle = 'rgba(56,189,248,0.16)';
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(W * 0.5, cy, 140, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(52,211,153,0.32)';
      ctx.strokeStyle = '#34d399';
      ctx.beginPath(); ctx.arc(W * 0.5, cy + 16, 72, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 16px sans-serif';
      ctx.fillText(`大集合 Q: ${p.B}`, W * 0.5 - 60, cy - 95);
      ctx.fillText(`小集合 P: ${p.A}`, W * 0.5 - 56, cy + 20);
      ctx.fillStyle = '#fbbf24';
      ctx.fillText('小范围 P ⊂ 大范围 Q  ⇒  P 是 Q 的充分不必要条件', 135, 42);
    } else if (p.op === 'neg') {
      ctx.fillStyle = 'rgba(167,139,250,0.18)';
      ctx.fillRect(70, 120, 230, 170); ctx.strokeStyle = '#a78bfa'; ctx.strokeRect(70, 120, 230, 170);
      ctx.fillStyle = 'rgba(52,211,153,0.18)';
      ctx.fillRect(380, 120, 230, 170); ctx.strokeStyle = '#34d399'; ctx.strokeRect(380, 120, 230, 170);
      drawArrow(308, 205, 372, 205, '#fbbf24', 4, '否定');
      ctx.fillStyle = '#fff'; ctx.font = 'bold 18px sans-serif';
      ctx.fillText('原命题：∀ (任意)', 108, 180);
      ctx.fillText('结论：> 0', 138, 230);
      ctx.fillText('否定：∃ (存在)', 420, 180);
      ctx.fillText('结论：≤ 0', 448, 230);
    } else {
      const r = 110, x1 = W * 0.4, x2 = W * 0.6;
      ctx.fillStyle = 'rgba(56,189,248,0.22)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x1, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(167,139,250,0.22)'; ctx.strokeStyle = '#a78bfa';
      ctx.beginPath(); ctx.arc(x2, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 17px sans-serif';
      ctx.fillText(`A = {${p.A}}`, x1 - 75, cy - 126);
      if (p.B) ctx.fillText(`B = {${p.B}}`, x2 - 20, cy - 126);
      ctx.fillStyle = '#fbbf24';
      ctx.fillText(p.op === 'inter' ? 'A ∩ B' : '2ⁿ 子集', W * 0.5 - 28, cy + 6);
    }
  }

  // 2. 必修一第2章：基本不等式与抛物线
  function renderIneqParabola() {
    const W = canvas.width, H = canvas.height;
    const p = state.params;
    if (p.mode === 'amgm') {
      const ox = 75, oy = 370, sx = 58, sy = 26;
      drawGrid(ox, oy, 50);
      const k = p.k || 9;
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 0.8; x <= 9.5; x += 0.1) {
        const y = x + k / x;
        const px = ox + x * sx, py = oy - y * sy;
        if (x === 0.8) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      const xv = state.values.x ?? p.x ?? 1;
      const yv = xv + k / xv;
      const hit = xv === Math.sqrt(k);
      ctx.fillStyle = hit ? '#34d399' : '#fbbf24';
      ctx.beginPath(); ctx.arc(ox + xv * sx, oy - yv * sy, 8, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(`对勾函数 y = x + ${k}/x   |   当前 x = ${xv}, y = ${yv.toFixed(2)}${hit ? '  ✦ 最低谷！' : ''}`, 24, 34);
    } else {
      const cx = W * 0.35, cy = H * 0.62, s = 46;
      drawGrid(cx, cy, s);
      const { a, b, c } = p;
      ctx.strokeStyle = '#60a5fa'; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = -2; x <= 7; x += 0.08) {
        const y = a * x * x + b * x + c;
        const px = cx + x * s, py = cy - y * s;
        if (x === -2) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 15px sans-serif';
      ctx.fillText(`y = x² ${b >= 0 ? '+' : ''}${b}x + ${c}`, 24, 34);
    }
  }

  // 3. 必修一第3-4章：函数对称、指对反函数与零点
  function renderFuncExplorer() {
    const W = canvas.width, H = canvas.height, cx = W * 0.5, cy = H * 0.55, s = 44;
    drawGrid(cx, cy, s);
    const mode = state.params.mode;
    const plot = (fn, col, xMin, xMax) => {
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
      let started = false;
      for (let x = xMin; x <= xMax; x += 0.05) {
        const y = fn(x);
        if (!isFinite(y) || Math.abs(y) > 8) { started = false; continue; }
        const px = cx + x * s, py = cy - y * s;
        if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      }
      ctx.stroke();
    };
    if (mode === 'explog') {
      ctx.setLineDash([6, 5]); plot(x => x, '#fbbf24', -5, 5); ctx.setLineDash([]);
      plot(x => Math.pow(2, x), '#38bdf8', -5, 3);
      plot(x => Math.log2(x), '#c084fc', 0.08, 6);
      ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 14px sans-serif';
      ctx.fillText('青色：y = 2ˣ   |   紫色：y = log₂x   |   金色对称轴：y = x', 24, 30);
    } else if (mode === 'zero') {
      plot(x => Math.log(x) + 2 * x - 6, '#34d399', 0.15, 5);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.arc(cx + 2.53 * s, cy, 7, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('f(x) = ln x + 2x - 6，f(2)<0, f(3)>0 ⇒ 零点落于 (2, 3)', 24, 30);
    } else if (mode === 'power') {
      plot(x => x * x, '#38bdf8', 0, 3);
      plot(x => Math.sqrt(x), '#a78bfa', 0, 5);
      plot(x => 1 / x, '#fb923c', 0.2, 5);
      ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(cx + s, cy - s, 7, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 14px sans-serif'; ctx.fillText('幂函数族定点 (1, 1)', cx + s + 12, cy - s - 6);
    } else {
      plot(x => mode === 'odd' ? x * x * x * 0.25 : x * x * 0.35, '#818cf8', -4, 4);
      ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 14px sans-serif';
      ctx.fillText(mode === 'odd' ? '奇函数：关于原点中心对称，f(-x) = -f(x)' : '偶函数：关于 y 轴对称，f(-x) = f(x)', 24, 30);
    }
  }

  // 4. 必修一第5章：三角波形调谐器
  function renderTrigWave() {
    const W = canvas.width, H = canvas.height, cy = H * 0.54, sx = 72, sy = 55;
    drawGrid(60, cy, 55);
    const tA = state.params.targetA || 2, tW = state.params.targetW || 2;
    const A = state.values.A ?? state.params.A ?? 1;
    const w = state.values.w ?? state.params.w ?? 1;
    const drawWave = (amp, freq, col, dashed) => {
      ctx.save();
      if (dashed) ctx.setLineDash([7, 5]);
      ctx.strokeStyle = col; ctx.lineWidth = dashed ? 2.5 : 3.5;
      ctx.beginPath();
      for (let px = 60; px <= W - 20; px += 3) {
        const x = (px - 60) / sx;
        const y = amp * Math.sin(freq * x);
        const py = cy - y * sy;
        if (px === 60) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };
    drawWave(tA, tW, '#fbbf24', true);
    const hit = A === tA && w === tW;
    drawWave(A, w, hit ? '#34d399' : '#38bdf8', false);
    ctx.fillStyle = hit ? '#34d399' : '#e0f2fe';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(`发射波 y = ${A}sin(${w}x)   |   目标波(虚线) y = ${tA}sin(${tW}x)${hit ? '  ✦ 共振锁定！' : ''}`, 22, 32);
  }

  // 5. 选必一第1章：3D 空间向量坐标系
  function renderSpaceVec3D() {
    if (autoSpin) rotY += 0.008;
    const O = project3D(0, 0, 0, 110);
    const X = project3D(1.5, 0, 0, 110), Y = project3D(0, 1.5, 0, 110), Z = project3D(0, 0, 1.5, 110);
    drawArrow(O.x, O.y, X.x, X.y, 'rgba(251,113,133,0.6)', 2, 'x');
    drawArrow(O.x, O.y, Y.x, Y.y, 'rgba(52,211,153,0.6)', 2, 'z');
    drawArrow(O.x, O.y, Z.x, Z.y, 'rgba(56,189,248,0.6)', 2, 'y');
    const a = state.params.a || [1, 2, 2], b = state.params.b || [0, 0, 1];
    const pa = project3D(a[0] * 0.55, a[2] * 0.55, a[1] * 0.55, 110);
    const pb = project3D(b[0] * 0.55, b[2] * 0.55, b[1] * 0.55, 110);
    drawArrow(O.x, O.y, pa.x, pa.y, '#fbbf24', 4, `a(${a.join(',')})`);
    drawArrow(O.x, O.y, pb.x, pb.y, '#38bdf8', 3.5, `b(${b.join(',')})`);
  }

  // 6. 选必一第2-3章：直线圆与圆锥曲线
  function renderConicLab() {
    const W = canvas.width, H = canvas.height, cx = W * 0.5, cy = H * 0.54, s = 34;
    drawGrid(cx, cy, s);
    const p = state.params;
    if (p.mode === 'circle_line') {
      const r = state.values.r ?? p.r ?? 1;
      const d = p.d || 2;
      const hit = Math.abs(r - d) < 0.01;
      ctx.strokeStyle = hit ? '#34d399' : '#38bdf8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, r * s, 0, Math.PI * 2); ctx.stroke();
      // 直线 x = d (旋转视角示意，清晰直观)
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx + d * s, 40); ctx.lineTo(cx + d * s, H - 30); ctx.stroke();
      ctx.fillStyle = hit ? '#34d399' : '#e0f2fe'; ctx.font = 'bold 15px sans-serif';
      ctx.fillText(`圆半径 r = ${r}   |   圆心到直线距离 d = ${d}   ⇒   ${hit ? '✦ 恰好相切！' : (r < d ? '相离 (r < d)' : '相交 (r > d)')}`, 22, 32);
    } else if (p.mode === 'ellipse') {
      const a = p.a || 5;
      const c = state.values.c ?? p.c ?? 3;
      const b = Math.sqrt(Math.max(0.2, a * a - c * c));
      ctx.strokeStyle = '#f97316'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.ellipse(cx, cy, a * s, b * s, 0, 0, Math.PI * 2); ctx.stroke();
      [-c, c].forEach((fx, i) => {
        ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(cx + fx * s, cy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillText(i === 0 ? 'F₁' : 'F₂', cx + fx * s - 8, cy + 22);
      });
      ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 15px sans-serif';
      ctx.fillText(`椭圆：a=${a}, c=${c}, b=${b.toFixed(2)}   |   离心率 e = c/a = ${(c / a).toFixed(2)}`, 22, 32);
    } else if (p.mode === 'hyperbola') {
      const a = p.a || 3, b = p.b || 4;
      ctx.setLineDash([6, 5]); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - 260, cy + 260 * (b / a)); ctx.lineTo(cx + 260, cy - 260 * (b / a));
      ctx.moveTo(cx - 260, cy - 260 * (b / a)); ctx.lineTo(cx + 260, cy + 260 * (b / a)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = '#f97316'; ctx.lineWidth = 3;
      [-1, 1].forEach(sign => {
        ctx.beginPath();
        for (let t = -1.6; t <= 1.6; t += 0.08) {
          const x = sign * a * Math.cosh(t), y = b * Math.sinh(t);
          const px = cx + x * s * 0.7, py = cy - y * s * 0.7;
          if (t === -1.6) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      });
      ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 15px sans-serif';
      ctx.fillText(`双曲线 x²/${a*a} - y²/${b*b} = 1   |   金色渐近线 y = ±(${b}/${a})x`, 22, 32);
    } else {
      const pVal = p.p || 4;
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let y = -5; y <= 5; y += 0.1) {
        const x = (y * y) / (2 * pVal);
        const px = cx - 40 + x * s, py = cy - y * s;
        if (y === -5) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(cx - 40 + (pVal / 2) * s, cy, 6, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 14px sans-serif'; ctx.fillText(`焦点 F(${pVal / 2}, 0)`, cx - 40 + (pVal / 2) * s + 10, cy - 10);
    }
  }

  // 7. 选必二第4章：数列阶梯可视化
  function renderSequenceStairs() {
    const p = state.params;
    const isGeom = p.mode === 'geom';
    const d = state.values.d ?? p.d ?? 3;
    const a1 = p.a1 || 1;
    const vals = [];
    for (let n = 1; n <= 5; n++) {
      vals.push(isGeom ? a1 * Math.pow(p.q || 2, n - 1) : a1 + (n - 1) * d);
    }
    const maxV = Math.max(20, ...vals);
    vals.forEach((v, i) => {
      const x = 95 + i * 105, h = (v / maxV) * 260, y = 370 - h;
      const isTarget = !isGeom && (i + 1 === p.targetN) && v === p.targetVal;
      ctx.fillStyle = isTarget ? 'rgba(52,211,153,0.75)' : (isGeom ? 'rgba(236,72,153,0.6)' : 'rgba(56,189,248,0.6)');
      ctx.fillRect(x, y, 68, h);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, 68, h);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif';
      ctx.fillText(`a${i + 1}=${v}`, x + 8, y - 10);
    });
    const sum = vals.reduce((a, b) => a + b, 0);
    ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 16px sans-serif';
    ctx.fillText(`${isGeom ? '等比数列 (q=2)' : `等差数列 (d=${d})`}   |   前 5 项和 S₅ = ${sum}`, 24, 34);
  }

  // 8. 选必二第5章：微积分切线追踪器
  function renderCalculusTangent() {
    const W = canvas.width, H = canvas.height, cx = W * 0.5, cy = H * 0.54, sx = 95, sy = 55;
    drawGrid(cx, cy, 55);
    const f = x => x * x * x - 3 * x;
    const df = x => 3 * x * x - 3;
    ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 3.5;
    ctx.beginPath();
    for (let x = -2.3; x <= 2.3; x += 0.05) {
      const px = cx + x * sx, py = cy - f(x) * sy;
      if (x === -2.3) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const x0 = state.values.x0 ?? state.params.x0 ?? -1.5;
    const y0 = f(x0), k = df(x0);
    const isZero = Math.abs(k) < 0.01;
    // 切线
    ctx.strokeStyle = isZero ? '#34d399' : '#fbbf24'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + (x0 - 1.2) * sx, cy - (y0 + k * (-1.2)) * sy);
    ctx.lineTo(cx + (x0 + 1.2) * sx, cy - (y0 + k * 1.2) * sy);
    ctx.stroke();
    ctx.fillStyle = isZero ? '#34d399' : '#fff';
    ctx.beginPath(); ctx.arc(cx + x0 * sx, cy - y0 * sy, 7, 0, Math.PI * 2); ctx.fill();
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(`f(x) = x³ - 3x   |   切点 x₀ = ${x0}，导数斜率 f′(x₀) = ${k.toFixed(2)}${isZero ? '  ✦ 极值点！' : ''}`, 20, 32);
  }

  // 9. 选必三第6章：杨辉三角金字塔
  function renderYanghuiTriangle() {
    const nMax = state.values.n ?? state.params.n ?? 5;
    const W = canvas.width;
    const rows = [[1]];
    for (let r = 1; r <= nMax; r++) {
      const prev = rows[r - 1], cur = [1];
      for (let k = 1; k < r; k++) cur.push(prev[k - 1] + prev[k]);
      cur.push(1);
      rows.push(cur);
    }
    rows.forEach((row, r) => {
      const y = 78 + r * 46;
      const gap = 64;
      const startX = W * 0.5 - ((row.length - 1) * gap) / 2;
      row.forEach((val, k) => {
        const x = startX + k * gap;
        const isLast = r === nMax;
        ctx.fillStyle = isLast ? 'rgba(16,185,129,0.35)' : 'rgba(56,189,248,0.18)';
        ctx.strokeStyle = isLast ? '#34d399' : '#38bdf8';
        ctx.lineWidth = isLast ? 2.5 : 1.5;
        ctx.beginPath(); ctx.arc(x, y, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif';
        const txt = String(val);
        ctx.fillText(txt, x - txt.length * 4.5, y + 5);
      });
    });
    ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 15px sans-serif';
    ctx.fillText(`杨辉三角第 ${nMax} 行   |   二项式系数之和 = 2^${nMax} = ${Math.pow(2, nMax)}`, 24, 34);
  }

  // 10. 选必三第7章：正态分布高斯钟形曲线
  function renderNormalBell() {
    const W = canvas.width, H = canvas.height, cx = W * 0.5, oy = 365, sx = 72, sy = 520;
    drawGrid(cx, oy, 72);
    const mu = state.values.mu ?? state.params.mu ?? 0;
    const sigma = state.values.sigma ?? state.params.sigma ?? 1;
    const pdf = x => Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2)) / (sigma * Math.sqrt(2 * Math.PI));

    // 高亮 μ±σ 区域 (68.27%)
    ctx.fillStyle = 'rgba(20, 184, 166, 0.28)';
    ctx.beginPath();
    ctx.moveTo(cx + (mu - sigma) * sx, oy);
    for (let x = mu - sigma; x <= mu + sigma; x += 0.05) {
      ctx.lineTo(cx + x * sx, oy - pdf(x) * sy);
    }
    ctx.lineTo(cx + (mu + sigma) * sx, oy);
    ctx.closePath(); ctx.fill();

    // 钟形曲线
    ctx.strokeStyle = '#2dd4bf'; ctx.lineWidth = 3.5;
    ctx.beginPath();
    for (let x = -4.2; x <= 4.2; x += 0.05) {
      const px = cx + x * sx, py = oy - pdf(x) * sy;
      if (x === -4.2) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const isStd = mu === 0 && sigma === 1;
    ctx.fillStyle = isStd ? '#34d399' : '#fbbf24';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(`正态分布 N(${mu}, ${sigma}²)   |   绿色阴影 P(μ-σ ≤ X ≤ μ+σ) ≈ 68.27%${isStd ? '  ✦ 标准正态！' : ''}`, 22, 34);
  }

  // 11. 选必三第8章：最小二乘回归散点 & 卡方表
  function renderRegressionScatter() {
    const W = canvas.width, H = canvas.height;
    if (state.params.mode === 'chi2') {
      ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 17px sans-serif';
      ctx.fillText('χ² 独立性检验临界值标尺（教材 P131 表 8.3-4）', 24, 42);
      const ticks = [['α=0.1', 2.706], ['α=0.05', 3.841], ['α=0.01', 6.635], ['α=0.005', 7.879], ['α=0.001', 10.828]];
      const x0 = 55, x1 = W - 55, y = 230;
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
      const mapX = v => x0 + (v / 12) * (x1 - x0);
      ticks.forEach(([lb, v]) => {
        const px = mapX(v);
        ctx.strokeStyle = '#38bdf8'; ctx.beginPath(); ctx.moveTo(px, y - 16); ctx.lineTo(px, y + 16); ctx.stroke();
        ctx.fillStyle = '#94a3b8'; ctx.font = '12px sans-serif';
        ctx.fillText(lb, px - 18, y - 24); ctx.fillText(String(v), px - 16, y + 34);
      });
      const obsX = mapX(8.52);
      ctx.fillStyle = '#34d399'; ctx.beginPath(); ctx.arc(obsX, y, 9, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 15px sans-serif'; ctx.fillText('观测 χ² = 8.52 > 6.635', obsX - 75, y - 54);
    } else {
      const ox = 75, oy = 370, sx = 95, sy = 22;
      drawGrid(ox, oy, 60);
      const pts = [[1, 6.2], [2, 7.8], [3, 10.1], [4, 12.2], [5, 13.7]];
      // 回归直线 y = 2x + 4
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ox + 0.5 * sx, oy - 5 * sy); ctx.lineTo(ox + 5.5 * sx, oy - 15 * sy); ctx.stroke();
      pts.forEach(([x, y]) => {
        const px = ox + x * sx, py = oy - y * sy, pyHat = oy - (2 * x + 4) * sy;
        ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, pyHat); ctx.stroke();
        ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
      });
      // 样本中心点 (3, 10)
      ctx.fillStyle = '#34d399'; ctx.beginPath(); ctx.arc(ox + 3 * sx, oy - 10 * sy, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 15px sans-serif';
      ctx.fillText('最小二乘回归直线 ŷ = 2x + 4  必过样本中心点 (3, 10)（绿点）', 24, 34);
    }
  }

  // ---------- 更新底部实时读数条 ----------
  function updateReadout() {
    const el = state.readoutEl;
    if (!el) return;
    let chips = [];
    if (currentType === 'vector_combine') {
      const p = state.params, v = state.values;
      if (p.mode === 'wind') {
        const rx = p.wind[0] + (v.vx ?? 1), ry = p.wind[1] + (v.vy ?? 1);
        chips = [`推进 v=(${v.vx ?? 1}, ${v.vy ?? 1})`, `合向量=(${rx}, ${ry})`, `目标=(${p.target[0]}, ${p.target[1]})`];
      } else {
        const lam = v.lambda ?? (p.preset ? p.preset.lambda : 0);
        const mu = v.mu ?? (p.preset ? p.preset.mu : 0);
        const rx = p.e1[0] * lam + p.e2[0] * mu;
        const ry = p.e1[1] * lam + p.e2[1] * mu;
        chips = [`λ = ${lam}`, `μ = ${mu}`, `合向量 = (${rx}, ${ry})`];
      }
    } else if (currentType === 'vector_dot') {
      const p = state.params;
      const bx = state.values.bx !== undefined ? state.values.bx : p.bx;
      const dot = p.ax * bx + p.ay * p.by;
      chips = [`a = (${p.ax}, ${p.ay})`, `b = (${bx}, ${p.by})`, `数量积 a·b = ${dot.toFixed(1)}`];
    } else if (currentType === 'complex_plane') {
      const re = state.values.re ?? state.params.re ?? 0;
      const im = state.values.im ?? state.params.im ?? 0;
      chips = [`当前信标 z = ${re} ${im >= 0 ? '+' : '-'} ${Math.abs(im)}i`, `模长 |z| = ${Math.hypot(re, im).toFixed(2)}`];
    } else if (currentType === 'complex_roots') {
      const n = state.values.n || state.params.n || 3;
      chips = [`阶数 n = ${n}`, `正 ${n} 边形`, `相邻辐角差 = ${(360 / n).toFixed(1)}°`];
    } else if (currentType === 'solid_3d_cube') {
      chips = [`鼠标拖拽旋转`, `正方体 ABCD-A₁B₁C₁D₁`, `立体几何直观洞察`];
    } else if (currentType === 'solid_3d_volume') {
      const h = state.values.h ?? state.params.h ?? 2;
      chips = state.params.shape === 'sphere'
        ? [`半径 R = ${state.params.r}`, `公式 V = (4/3)πR³`]
        : [`底面半径 r = ${state.params.r}`, `当前高度 h = ${h}`, `体积 V = ${((state.params.r ** 2 * h) / 3).toFixed(1)}π`];
    } else if (currentType === 'stats_stratified') {
      const s1 = state.values.s1 ?? 20, s2 = state.values.s2 ?? 20, s3 = state.values.s3 ?? 10;
      chips = [`轻巡舰 ${s1}`, `护卫舰 ${s2}`, `母舰 ${s3}`, `总抽取 ${s1 + s2 + s3} / ${state.params.sample}`];
    } else if (currentType === 'prob_montecarlo') {
      chips = [`模拟次数 n = ${mcTotal}`, `显性高茎次数 = ${mcSuccess}`, `当前频率 = ${mcTotal ? (mcSuccess / mcTotal).toFixed(4) : '0'}`];
    } else {
      chips = [`实时交互实验舱已就绪`];
    }
    el.innerHTML = chips.map(c => `<div class="readout-chip">${c}</div>`).join('');
  }

  return { init, mount, updateValues };
})();
