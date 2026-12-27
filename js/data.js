/* =========================================================
   人教A版高中数学必修第二册 — 游戏关卡、文化图鉴、公式与无尽题库
   ========================================================= */

const GAME_DATA = {
  chapters: [
    {
      id: 'ch6',
      num: '第六章',
      title: '矢量星港',
      mathName: '平面向量及其应用',
      icon: '🧭',
      color: '#38bdf8',
      desc: '操控推进向量合成航线、校准正交激光护盾，并用正余弦定理测绘未知星域。',
      codexId: 'codex-heron',
      levels: [
        {
          id: 'ch6-1',
          code: '6.1–6.3',
          title: '航线合成站：向量与基底',
          kpi: '向量加减 · 平面向量基本定理',
          desc: '在星际坐标网格中调节基底系数与推进向量，让飞船精准抵达星门。',
          steps: [
            {
              engine: 'vector_combine',
              stageLabel: '星际基底导航仪（6.3 平面向量基本定理）',
              story: '领航员！前方陨石带只能用两组固定星门引擎 e₁=(2,1) 与 e₂=(-1,2) 合成推力。调节系数 λ、μ，将合向量精准对准目标星门 T(3,4)！',
              tag: '交互操控 · 基底合成',
              question: '已知基底 <span class="math-vec">e₁</span>=(2, 1)，<span class="math-vec">e₂</span>=(-1, 2)。请拖动滑块调节 λ 与 μ，使合向量 λ<span class="math-vec">e₁</span> + μ<span class="math-vec">e₂</span> = (3, 4)。',
              type: 'sliders',
              params: { e1: [2, 1], e2: [-1, 2], target: [3, 4] },
              sliders: [
                { key: 'lambda', label: '基底系数 λ', min: -3, max: 4, step: 1, value: 0 },
                { key: 'mu', label: '基底系数 μ', min: -3, max: 4, step: 1, value: 0 }
              ],
              hint: '列坐标方程组：2λ - μ = 3 且 λ + 2μ = 4，解出整数 λ 和 μ！',
              check: (val) => val.lambda === 2 && val.mu === 1,
              explain: '太精准了！2(2, 1) + 1(-1, 2) = (4-1, 2+2) = (3, 4)。平面向量基本定理告诉我们：不共线的两个向量就能唯一表示平面内任意向量！'
            },
            {
              engine: 'vector_combine',
              stageLabel: '逆风航行修正（6.2 向量加减法）',
              story: '遭遇强星风 w=(-2, 3)！你需要开启飞船主推力 v=(x, y)，使合位移 v + w 恰好等于目标航向 (3, 1)。',
              tag: '交互操控 · 向量合成',
              question: '星风向量 <span class="math-vec">w</span>=(-2, 3)，请调节推进向量 <span class="math-vec">v</span>=(x, y)，使合向量 <span class="math-vec">v</span> + <span class="math-vec">w</span> = (3, 1)。',
              type: 'sliders',
              params: { mode: 'wind', wind: [-2, 3], target: [3, 1] },
              sliders: [
                { key: 'vx', label: '推进分量 x', min: -4, max: 6, step: 1, value: 1 },
                { key: 'vy', label: '推进分量 y', min: -4, max: 6, step: 1, value: 1 }
              ],
              hint: '由 (x, y) + (-2, 3) = (3, 1) 可得 x - 2 = 3，y + 3 = 1。',
              check: (val) => val.vx === 5 && val.vy === -2,
              explain: '漂亮！v = (3,1) - (-2,3) = (5, -2)。这就是向量减法与平行四边形法则在航行修正中的实战应用！'
            },
            {
              engine: 'vector_combine',
              stageLabel: '矢量法则校验（6.1 概念辨析）',
              story: '进入星门前，系统需要校验一条关于向量的核心公理，千万别掉进零向量的陷阱！',
              tag: '概念快判 · 教材高频易错',
              question: '关于平面向量的概念，下列判断<strong>正确</strong>的是（　）',
              type: 'choice',
              params: { e1: [2, 1], e2: [-1, 2], target: [3, 4], preset: { lambda: 2, mu: 1 } },
              options: [
                '长度相等的向量一定是相等向量',
                '零向量与任意向量都是平行向量',
                '单位向量都相等',
                '若 a ∥ b 且 b ∥ c，则必有 a ∥ c'
              ],
              answer: 1,
              hint: '注意“相等向量”要求大小和方向都相同；零向量的方向是任意的！',
              explain: '选 B！教材 6.1 明确规定：零向量与任意向量平行。A、C 忽略了方向；D 中若 b 为零向量则无法传递平行关系。'
            }
          ]
        },
        {
          id: 'ch6-2',
          code: '6.2–6.3',
          title: '正交护盾：数量积与夹角',
          kpi: '数量积 · 垂直充要条件 · 投影向量',
          desc: '调节激光夹角与坐标，达成垂直正交护盾并计算共鸣能量。',
          steps: [
            {
              engine: 'vector_dot',
              stageLabel: '激光正交校准台（6.3 垂直条件）',
              story: '敌舰能量束沿 a=(2, 4) 袭来！必须让护盾激光 b=(x, 3) 与之严格垂直（夹角 90°）才能偏转冲击！',
              tag: '交互操控 · 向量垂直',
              question: '已知 <span class="math-vec">a</span>=(2, 4)，调节 <span class="math-vec">b</span>=(x, 3) 中的 x，使 <span class="math-vec">a</span> ⊥ <span class="math-vec">b</span>（观察画布夹角变为 90°）。',
              type: 'sliders',
              params: { ax: 2, ay: 4, by: 3 },
              sliders: [
                { key: 'bx', label: '激光横坐标 x', min: -8, max: 6, step: 1, value: 2 }
              ],
              hint: '两非零向量垂直 ⇔ 数量积 x₁x₂ + y₁y₂ = 0，即 2x + 4×3 = 0。',
              check: (val) => val.bx === -6,
              explain: '正交护盾已激活！2×(-6) + 4×3 = 0，夹角恰好 90°，投影向量缩为零向量！'
            },
            {
              engine: 'vector_dot',
              stageLabel: '能量点积计算仪（6.2 数量积定义）',
              story: '护盾稳住了！现在计算主炮充能功率——它等于两束激光的数量积 a·b。',
              tag: '精准计算 · 数量积',
              question: '已知 |<span class="math-vec">a</span>| = 4，|<span class="math-vec">b</span>| = 3，两向量夹角 θ = 60°，则数量积 <span class="math-vec">a</span>·<span class="math-vec">b</span> = ?',
              type: 'number',
              params: { ax: 4, ay: 0, bx: 1.5, by: 2.598 },
              answer: 6,
              tolerance: 0.01,
              hint: '公式：a·b = |a||b|cosθ，且 cos60° = 0.5。',
              explain: '完全正确！a·b = 4 × 3 × cos60° = 12 × 0.5 = 6。'
            },
            {
              engine: 'vector_dot',
              stageLabel: '单位向量归一化（6.3 坐标模长）',
              story: '最后一步：把导航向量 a=(3, 4) 归一化为同向单位向量，锁定跳跃坐标！',
              tag: '概念应用 · 单位向量',
              question: '与向量 <span class="math-vec">a</span> = (3, 4) 方向相同的单位向量是（　）',
              type: 'choice',
              params: { ax: 3, ay: 4, bx: 0.6, by: 0.8 },
              options: [
                '(3/5, 4/5)',
                '(4/5, 3/5)',
                '(-3/5, -4/5)',
                '(1/3, 1/4)'
              ],
              answer: 0,
              hint: '先求模长 |a| = √(3²+4²) = 5，再用 a 除以 |a|。',
              explain: '选 A！|a|=5，同向单位向量为 a/|a| = (3/5, 4/5)。'
            }
          ]
        },
        {
          id: 'ch6-3',
          code: '6.4',
          title: '星海测距仪：正余弦定理',
          kpi: '余弦定理 · 正弦定理 · 三角形面积',
          desc: '跨越无法直飞的黑洞峡谷，用解三角形测算星际距离与外接圆半径。',
          steps: [
            {
              engine: 'triangle_radar',
              stageLabel: '黑洞峡谷测距雷达（6.4.3 余弦定理）',
              story: 'A、B 两座空间站被黑洞隔开无法直测，但主舰 C 测得 CA=5 km，CB=8 km，∠ACB=60°。算出 AB 距离！',
              tag: '实战测距 · 余弦定理',
              question: '在 △ABC 中，a = 8，b = 5，C = 60°，求边 c（即 AB 距离）的长度：',
              type: 'number',
              params: { a: 8, b: 5, C: 60, highlight: 'c' },
              answer: 7,
              tolerance: 0.01,
              hint: '余弦定理：c² = a² + b² - 2ab·cosC = 64 + 25 - 2×8×5×0.5。',
              explain: 'c² = 64 + 25 - 40 = 49，故 c = 7 km！这是高中数学最经典的“5-7-8，60°”黄金三角形！'
            },
            {
              engine: 'triangle_radar',
              stageLabel: '星域外接圆测绘（6.4.3 正弦定理）',
              story: '我们需要构建覆盖 △ABC 三座空间站的圆形通讯网，请用正弦定理求外接圆半径 R！',
              tag: '精准测绘 · 正弦定理',
              question: '在 △ABC 中，已知边 a = 4√3，其对角 A = 60°，则 △ABC 的外接圆半径 R = ?',
              type: 'number',
              params: { a: 6.93, b: 6, C: 60, highlight: 'R' },
              answer: 4,
              tolerance: 0.01,
              hint: '正弦定理：a / sinA = 2R，其中 sin60° = √3 / 2。',
              explain: '2R = (4√3) / (√3/2) = 8，因此外接圆半径 R = 4！'
            },
            {
              engine: 'triangle_radar',
              stageLabel: '星域面积扫描（面积公式）',
              story: '最后扫描这片三角星域的覆盖面积，完成第六章星域修复！',
              tag: '快速计算 · 面积公式',
              question: '在 △ABC 中，a = 6，b = 4，C = 30°，则 △ABC 的面积 S = ?',
              type: 'number',
              params: { a: 6, b: 4, C: 30, highlight: 'area' },
              answer: 6,
              tolerance: 0.01,
              hint: '面积公式 S = ½·a·b·sinC，sin30° = 0.5。',
              explain: 'S = ½ × 6 × 4 × 0.5 = 6！恭喜你彻底修复第六章「矢量星港」，解锁数学文化星典《海伦和秦九韶》！'
            }
          ]
        }
      ]
    },
    {
      id: 'ch7',
      num: '第七章',
      title: '虚空旋涡',
      mathName: '复数',
      icon: '🌀',
      color: '#a78bfa',
      desc: '突破实数轴的枷锁进入复平面，亲眼见证复数乘法带来的旋转缩放跃迁！',
      codexId: 'codex-gauss',
      levels: [
        {
          id: 'ch7-1',
          code: '7.1',
          title: '复平面星图：实部虚部与共轭',
          kpi: '复平面 · 共轭复数 · 复数的模',
          desc: '在复平面雷达上锁定共轭镜像坐标，掌握纯虚数判定法则。',
          steps: [
            {
              engine: 'complex_plane',
              stageLabel: '复平面雷达（7.1.2 复数的几何意义）',
              story: '能源核心位于复数 z₀ = 3 - 4i。我们需要在它的共轭镜像位置 z̄₀ 部署反物质信标！',
              tag: '交互定位 · 共轭复数',
              question: '已知 z₀ = 3 - 4i，请拖动滑块在复平面上定位它的共轭复数 z̄₀ = a + bi。',
              type: 'sliders',
              params: { ref: [3, -4], showConj: true },
              sliders: [
                { key: 're', label: '实部 a', min: -5, max: 5, step: 1, value: 0 },
                { key: 'im', label: '虚部 b', min: -5, max: 5, step: 1, value: 0 }
              ],
              hint: '共轭复数实部相等、虚部互为相反数，几何上关于实轴对称！',
              check: (val) => val.re === 3 && val.im === 4,
              explain: '锁定成功！z̄₀ = 3 + 4i，它与 z₀ = 3 - 4i 关于实轴完美对称！'
            },
            {
              engine: 'complex_plane',
              stageLabel: '模长测距仪（7.1.2 复数的模）',
              story: '现在测算 z₀ = 3 - 4i 到复平面原点的能量半径（模长 |z₀|）。',
              tag: '精准计算 · 复数的模',
              question: '复数 z = 3 - 4i 的模 |z| 等于多少？',
              type: 'number',
              params: { ref: [3, -4], re: 3, im: -4 },
              answer: 5,
              tolerance: 0.01,
              hint: '|a + bi| = √(a² + b²)。',
              explain: '|3 - 4i| = √(3² + (-4)²) = √25 = 5！勾股数 (3,4,5) 在复平面依然好用！'
            },
            {
              engine: 'complex_plane',
              stageLabel: '纯虚数滤波器（7.1.1 复数分类）',
              story: '虚空通道只允许“纯虚数”信号通过，请找出正确的参数 m！',
              tag: '易错排查 · 纯虚数',
              question: '若复数 z = (m² - 4) + (m + 2)i 为<strong>纯虚数</strong>，则实数 m =（　）',
              type: 'choice',
              params: { ref: [0, 4], re: 0, im: 4 },
              options: ['2', '-2', '±2', '0'],
              answer: 0,
              hint: '纯虚数要求：实部 = 0 且 虚部 ≠ 0！别漏掉检验虚部！',
              explain: '选 A（m=2）！由 m²-4=0 得 m=±2，但当 m=-2 时虚部 m+2=0，z=0 是实数而非纯虚数，必须舍去！'
            }
          ]
        },
        {
          id: 'ch7-2',
          code: '7.2–7.3',
          title: '旋涡跃迁：复数运算与旋转',
          kpi: '四则运算 · 乘法的旋转缩放几何意义',
          desc: '体验复数乘法最迷人的几何魔力——“模相乘，辐角相加”！',
          steps: [
            {
              engine: 'complex_rotate',
              stageLabel: '复数旋转引擎（7.3 乘法的几何意义）',
              story: '欧拉号停在复平面 z₁ = 2 处。要绕过暗礁，必须将它逆时针旋转 90° 并把距离放大 2 倍，跃迁到 4i！选对乘数算子！',
              tag: '几何魔法 · 复数旋转',
              question: '将复数 z₁ = 2 乘以哪个数，可使其在复平面上<strong>逆时针旋转 90° 且模长变为 2 倍</strong>（到达 4i）？',
              type: 'choice',
              params: { start: [2, 0], target: [0, 4] },
              options: ['2i', '-2i', '2 + i', '1 + i'],
              answer: 0,
              hint: '乘以虚数单位 i 相当于逆时针旋转 90°，再乘以 2 就是模长放大 2 倍！',
              explain: '炫酷！2 × 2i = 4i。乘以 i 就是旋转 90°，这就是为什么工程师用复数描述交流电与旋转运动！'
            },
            {
              engine: 'complex_rotate',
              stageLabel: '分母实数化解码器（7.2 复数除法）',
              story: '星门坐标被写成了一个分式复数，快用“分子分母同乘共轭复数”把它化成标准形式！',
              tag: '核心运算 · 复数除法',
              question: '计算复数除法：<span class="math-frac"><span class="num">1 + 3i</span><span class="den">1 - i</span></span> =（　）',
              type: 'choice',
              params: { start: [1, 3], target: [-1, 2] },
              options: ['-1 + 2i', '1 + 2i', '-2 + 4i', '2 - i'],
              answer: 0,
              hint: '分子分母同乘 (1+i)：分母 (1-i)(1+i)=2，分子 (1+3i)(1+i)=1+4i+3i²=-2+4i。',
              explain: '选 A！(-2 + 4i) / 2 = -1 + 2i。记住口诀：分母实数化，同乘共轭！'
            },
            {
              engine: 'complex_rotate',
              stageLabel: '三角表示乘法器（7.3* 复数三角表示）',
              story: '用复数三角形式发动二段跃迁：模相乘，辐角相加！',
              tag: '进阶直觉 · 三角表示',
              question: '已知 z₁ = 2(cos30° + i·sin30°)，z₂ = 3(cos60° + i·sin60°)，则 z₁·z₂ =（　）',
              type: 'choice',
              params: { start: [1.732, 1], target: [0, 6] },
              options: ['6i', '6', '-6i', '5i'],
              answer: 0,
              hint: '模相乘：2×3=6；辐角相加：30°+60°=90°；cos90°+i·sin90° = i。',
              explain: '选 A（6i）！模 2×3=6，辐角 30°+60°=90°，即 6(cos90°+i·sin90°) = 6i！'
            }
          ]
        },
        {
          id: 'ch7-3',
          code: '7.3 探究',
          title: '单位圆星阵：1的n次方根',
          kpi: '单位圆正多边形 · 实系数一元二次方程',
          desc: '探索教材「探究与发现」：激活单位圆上的正多边形能量星阵！',
          steps: [
            {
              engine: 'complex_roots',
              stageLabel: '单位圆星阵生成器（教材 P91 探究与发现）',
              story: '方程 zⁿ = 1 的 n 个复数根均匀分布在单位圆上，构成绝美的正 n 边形！请把阶数调到 n=6，激活正六边形星阵！',
              tag: '交互探究 · 1的n次方根',
              question: '请先拖动滑块将阶数调至 <strong>n = 6</strong> 激活正六边形星阵，然后点击验证：此时相邻两个根之间的夹角是 60° 吗？',
              type: 'sliders',
              params: { targetN: 6 },
              sliders: [
                { key: 'n', label: '方根阶数 n（zⁿ = 1）', min: 3, max: 12, step: 1, value: 3 }
              ],
              hint: '将滑块拉到 n = 6，观察单位圆内接正六边形！',
              check: (val) => val.n === 6,
              explain: '正六边形星阵已点亮！360° ÷ 6 = 60°，六个根分别是 1, ω, ω², ω³, ω⁴, ω⁵，代数与几何在这里完美融合！'
            },
            {
              engine: 'complex_roots',
              stageLabel: '复数域方程破解（代数基本定理）',
              story: '实数域中 Δ<0 无解的方程，在复数域里迎刃而解！解出下面这个护盾密码方程！',
              tag: '方程求解 · 复数根',
              question: '在复数范围内，方程 x² + 2x + 5 = 0 的两个根是（　）',
              type: 'choice',
              params: { n: 6 },
              options: ['-1 ± 2i', '1 ± 2i', '-1 ± 4i', '-2 ± i'],
              answer: 0,
              hint: '配方法：(x + 1)² = -4 = (2i)²，或者用求根公式 Δ = 4 - 20 = -16。',
              explain: '选 A（-1 ± 2i）！实系数一元二次方程若有虚根，必成对共轭出现！恭喜修复第七章「虚空旋涡」，解锁《代数基本定理与高斯》！'
            }
          ]
        }
      ]
    },
    {
      id: 'ch8',
      num: '第八章',
      title: '多维圣殿',
      mathName: '立体几何初步',
      icon: '🧊',
      color: '#34d399',
      desc: '鼠标 360° 自由拖拽旋转 3D 立体模型！看穿异面直线、平行垂直与祖暅原理！',
      codexId: 'codex-zugeng',
      levels: [
        {
          id: 'ch8-1',
          code: '8.4–8.6',
          title: '空间侦探：3D正方体大揭秘',
          kpi: '异面直线 · 线面平行 · 线面垂直',
          desc: '拖动旋转 3D 正方体 ABCD-A₁B₁C₁D₁，亲眼看清空间位置关系！',
          steps: [
            {
              engine: 'solid_3d_cube',
              stageLabel: '3D 空间全息台（按住鼠标拖拽 360° 旋转！）',
              story: '在 3D 正方体中，红线 AB 与黄线 CC₁ 既不平行也不相交。拖动旋转从不同角度观察它们！',
              tag: '3D 观察 · 异面直线',
              question: '观察 3D 正方体中红色棱 <strong>AB</strong> 与黄色棱 <strong>CC₁</strong>，它们的位置关系及所成角为（　）',
              type: 'choice',
              params: { mode: 'skew', edges: [['A','B','#fb7185'], ['C','C1','#fbbf24']], aux: [['B','B1','#38bdf8']] },
              options: [
                '异面直线，所成角 90°',
                '相交直线，所成角 90°',
                '平行直线，所成角 0°',
                '异面直线，所成角 45°'
              ],
              answer: 0,
              hint: '把 CC₁ 平移到 BB₁（蓝色辅助线），看看 ∠ABB₁ 是多少度！',
              explain: '选 A！AB 与 CC₁ 异面，平移 CC₁ 至 BB₁，因 AB ⊥ BB₁，故异面直线 AB 与 CC₁ 所成角为 90°（异面垂直）！'
            },
            {
              engine: 'solid_3d_cube',
              stageLabel: '3D 线面平行验证台（拖拽观察底面！）',
              story: '观察顶面对角线 A₁C₁（青色）与底面 ABCD（绿色高亮），用判定定理验证线面平行！',
              tag: '3D 观察 · 线面平行',
              question: '要证明直线 <strong>A₁C₁ ∥ 平面 ABCD</strong>，只需在平面 ABCD 内找到一条与 A₁C₁ 平行的直线，它是（　）',
              type: 'choice',
              params: { mode: 'parallel', edges: [['A1','C1','#38bdf8']], aux: [['A','C','#34d399']], face: ['A','B','C','D'] },
              options: ['AC', 'BD', 'AB', 'BC'],
              answer: 0,
              hint: '看绿色虚线！四边形 ACC₁A₁ 是矩形，对边平行。',
              explain: '选 A（AC）！因为 A₁C₁ ∥ AC，AC ⊂ 平面 ABCD，A₁C₁ ⊄ 平面 ABCD，由线面平行判定定理即得 A₁C₁ ∥ 平面 ABCD！'
            },
            {
              engine: 'solid_3d_cube',
              stageLabel: '3D 线面垂直验证台（拖拽观察垂直关系！）',
              story: '底面对角线 BD（红色）像一把利剑直插对角面 ACC₁A₁！它垂直于平面内的两条相交直线！',
              tag: '3D 观察 · 线面垂直',
              question: '在正方体中，直线 <strong>BD</strong> 垂直于对角面 <strong>ACC₁A₁</strong>，是因为 BD 同时垂直于该平面内的两条相交直线（　）',
              type: 'choice',
              params: { mode: 'perp', edges: [['B','D','#fb7185']], aux: [['A','C','#fbbf24'], ['A','A1','#38bdf8']], face: ['A','C','C1','A1'] },
              options: [
                'AC 与 AA₁',
                'AB 与 AD',
                'A₁B₁ 与 B₁C₁',
                'BC 与 CD'
              ],
              answer: 0,
              hint: '正方形对角线互相垂直（BD⊥AC），侧棱垂直于底面（AA₁⊥BD）。',
              explain: '选 A！BD⊥AC 且 BD⊥AA₁，AC ∩ AA₁ = A，满足线面垂直判定定理（一垂两相交）！'
            }
          ]
        },
        {
          id: 'ch8-2',
          code: '8.2–8.3',
          title: '祖暅能量仓：体积与直观图',
          kpi: '柱锥台球体积 · 祖暅原理 · 斜二测画法',
          desc: '拖动调节 3D 圆锥高度与截面扫描，攻克简单几何体体积公式！',
          steps: [
            {
              engine: 'solid_3d_volume',
              stageLabel: '3D 圆锥能量仓（8.3 锥体体积）',
              story: '能量圆锥仓底面半径固定为 r = 3，请调节圆锥高度 h，使圆锥体积 V = ⅓πr²h 恰好等于 12π！',
              tag: '交互操控 · 圆锥体积',
              question: '已知圆锥底面半径 r = 3，调节高度 h 使圆锥体积 <strong>V = 12π</strong>。',
              type: 'sliders',
              params: { shape: 'cone', r: 3, targetV: 12 },
              sliders: [
                { key: 'h', label: '圆锥高度 h', min: 1, max: 8, step: 1, value: 2 }
              ],
              hint: 'V = ⅓ × π × 3² × h = 3πh，令 3πh = 12π！',
              check: (val) => val.h === 4,
              explain: '充能完成！V = ⅓π × 9 × 4 = 12π。别忘了圆锥体积公式前面一定要乘以 ⅓！'
            },
            {
              engine: 'solid_3d_volume',
              stageLabel: '球体护盾测算（8.3.2 球的体积）',
              story: '主舰外层是一个半径 R = 3 的标准球体护盾，计算它的体积（填 π 的系数即可）！',
              tag: '精准计算 · 球的体积',
              question: '半径 R = 3 的球体，其体积 V = kπ，则系数 <strong>k</strong> = ?',
              type: 'number',
              params: { shape: 'sphere', r: 3 },
              answer: 36,
              tolerance: 0.01,
              hint: '球体体积公式 V = (4/3)πR³，代入 R = 3。',
              explain: 'V = (4/3)π × 3³ = (4/3)π × 27 = 36π，故 k = 36！'
            },
            {
              engine: 'solid_3d_volume',
              stageLabel: '斜二测投影法则（8.2 直观图）',
              story: '设计蓝图采用斜二测画法，横长不变、纵长减半、夹角 45°！算算直观图面积缩水成多少！',
              tag: '高频考点 · 斜二测画法',
              question: '水平放置、边长为 4 的正方形，用斜二测画法画出其直观图，则直观图的面积为（　）',
              type: 'choice',
              params: { shape: 'cone', r: 3, h: 4 },
              options: ['4√2', '8√2', '8', '4'],
              answer: 0,
              hint: '黄金秒杀结论：S直观图 = (√2 / 4) × S原图！原正方形面积为 16。',
              explain: '选 A（4√2）！底不变为 4，斜边减半为 2，高为 2·sin45° = √2，面积 4×√2 = 4√2（也等于 16 × √2/4）！'
            }
          ]
        },
        {
          id: 'ch8-3',
          code: '8.6 进阶',
          title: '多维圣殿试炼：二面角与外接球',
          kpi: '正方体外接球 · 二面角平面角',
          desc: '旋转 3D 正方体，秒杀高考常客——外接球半径与二面角！',
          steps: [
            {
              engine: 'solid_3d_cube',
              stageLabel: '3D 体对角线与外接球（拖拽观察！）',
              story: '正方体的 8 个顶点恰好落在一个外接球面上，体对角线 A₁C（金色）就是外接球的直径！',
              tag: '立体进阶 · 外接球',
              question: '棱长为 2 的正方体，其外接球的半径 R 等于（　）',
              type: 'choice',
              params: { mode: 'diag', edges: [['A1','C','#fbbf24']], aux: [['A','C','#38bdf8']] },
              options: ['√3', '2√3', '√2', '1'],
              answer: 0,
              hint: '体对角线长 = √(2²+2²+2²) = 2√3，而直径 2R = 体对角线！',
              explain: '选 A（√3）！2R = √(a²+a²+a²) = 2√3，所以 R = √3！记住“长方体/正方体外接球直径 = 体对角线”！'
            },
            {
              engine: 'solid_3d_cube',
              stageLabel: '3D 二面角观测台（拖拽查看侧面！）',
              story: '在棱 AB 处，斜面 ABC₁ 与底面 ABC 张开了一个二面角，从右侧看 ∠C₁BC 一目了然！',
              tag: '立体进阶 · 二面角',
              question: '在正方体 ABCD-A₁B₁C₁D₁ 中，二面角 <strong>C₁-AB-C</strong> 的大小为（　）',
              type: 'choice',
              params: { mode: 'dihedral', edges: [['A','B','#fb7185'], ['B','C','#34d399'], ['B','C1','#fbbf24']], face: ['A','B','C1','D1'] },
              options: ['45°', '60°', '30°', '90°'],
              answer: 0,
              hint: '因为 AB⊥BC 且 AB⊥BC₁，所以 ∠C₁BC 就是二面角的平面角，△BCC₁ 是等腰直角三角形！',
              explain: '选 A（45°）！恭喜彻底修复第八章「多维圣殿」，解锁数学文化星典《祖暅原理与欧几里得〈原本〉》！'
            }
          ]
        }
      ]
    },
    {
      id: 'ch9',
      num: '第九章',
      title: '迷雾情报局',
      mathName: '统计',
      icon: '📊',
      color: '#fb923c',
      desc: '用分层抽样调兵遣将、切割频率分布直方图，并亲手破译二战德军坦克总量密码！',
      codexId: 'codex-tank',
      levels: [
        {
          id: 'ch9-1',
          code: '9.1',
          title: '分层抽样指挥官',
          kpi: '按比例分层随机抽样 · 抽样方法选择',
          desc: '按各舰队编制的精确比例分配体检名额，保证样本无偏代表总体！',
          steps: [
            {
              engine: 'stats_stratified',
              stageLabel: '舰队分层抽样调度台（9.1.2 分层随机抽样）',
              story: '星际舰队共有 1000 艘战舰：轻巡舰 600 艘、护卫舰 300 艘、母舰 100 艘。现需抽取 50 艘进行检修，请按比例分配各层名额！',
              tag: '交互操控 · 按比例分配',
              question: '总体 1000 艘（600 / 300 / 100），抽取样本量 n = 50。请调节三类战舰的抽样数使抽样比完全一致！',
              type: 'sliders',
              params: { pop: [600, 300, 100], sample: 50, names: ['轻巡舰(600)', '护卫舰(300)', '母舰(100)'] },
              sliders: [
                { key: 's1', label: '轻巡舰抽取数', min: 0, max: 40, step: 1, value: 20 },
                { key: 's2', label: '护卫舰抽取数', min: 0, max: 30, step: 1, value: 20 },
                { key: 's3', label: '母舰抽取数', min: 0, max: 20, step: 1, value: 10 }
              ],
              hint: '抽样比 = 50 / 1000 = 1/20，把每层总数除以 20 即可！',
              check: (val) => val.s1 === 30 && val.s2 === 15 && val.s3 === 5,
              explain: '调度完美！600×(1/20)=30，300×(1/20)=15，100×(1/20)=5，合计 50 艘，每个个体入样概率均等！'
            },
            {
              engine: 'stats_stratified',
              stageLabel: '抽样策略决策（9.1 概念辨析）',
              story: '情报局需要调查全校高一、高二、高三三个年级学生的平均视力情况，该选哪种抽样方式？',
              tag: '方法辨析 · 抽样选择',
              question: '当总体由<strong>差异明显</strong>的几个部分（如不同年级、不同收入群体）组成时，最适合采用（　）',
              type: 'choice',
              params: { pop: [600, 300, 100], sample: 50, s1: 30, s2: 15, s3: 5, names: ['轻巡舰(600)', '护卫舰(300)', '母舰(100)'] },
              options: [
                '分层随机抽样',
                '抽签法直接全校混抽',
                '只抽离办公室最近的班级',
                '只抽成绩最好的班'
              ],
              answer: 0,
              hint: '“层间差异大、层内差异小”是分层随机抽样的核心适用场景！',
              explain: '选 A！分层随机抽样能显著降低抽样误差，保证各层都有代表进入样本。'
            }
          ]
        },
        {
          id: 'ch9-2',
          code: '9.2',
          title: '直方图与百分位数解码',
          kpi: '频率分布直方图 · 第p百分位数 · 方差',
          desc: '拖动分位扫描线切割直方图面积，精准计算百分位数与稳定性！',
          steps: [
            {
              engine: 'stats_histogram',
              stageLabel: '频率分布直方图分析仪（9.2.1 矩形面积=频率）',
              story: '这是某次星舰演习的得分频率分布直方图（组距 10），注意纵轴是「频率/组距」，不是频率本身！',
              tag: '读图核心 · 纵轴陷阱',
              question: '图中 [70, 80) 这一组的组距为 10，该组频率（矩形面积）为 <strong>0.35</strong>，则该矩形的高（纵坐标：频率/组距）为多少？',
              type: 'number',
              params: { bins: [0.10, 0.20, 0.35, 0.25, 0.10], highlightBin: 2 },
              answer: 0.035,
              tolerance: 0.0005,
              hint: '面积 = 组距 × 高 ⇒ 高 = 频率 ÷ 组距 = 0.35 ÷ 10。',
              explain: '0.035！牢记高考第一大直方图原则：每个小矩形的面积 = 频率，所有矩形面积之和 = 1！'
            },
            {
              engine: 'stats_histogram',
              stageLabel: '百分位数解码器（9.2.2 第 p 百分位数）',
              story: '按人教A版新教材标准，计算 8 个有序数据的第 75 百分位数——特别注意 i = n·p% 是整数时的取法！',
              tag: '新教材必考 · 百分位数',
              question: '已知 8 个已排序数据：<strong>2, 4, 5, 7, 8, 10, 12, 15</strong>，则这组数据的<strong>第 75 百分位数</strong>是：',
              type: 'number',
              params: { bins: [0.10, 0.20, 0.35, 0.25, 0.10], cutoff: 75 },
              answer: 11,
              tolerance: 0.01,
              hint: '计算 i = 8 × 75% = 6（是整数！），教材规定取第 6 项和第 7 项的平均数！',
              explain: '精确！i = 6 为整数，取第 6 个数(10)与第 7 个数(12)的平均数 (10+12)/2 = 11！若 i 非整数则向上取整！'
            },
            {
              engine: 'stats_histogram',
              stageLabel: '编队稳定性评估（9.2.4 方差与标准差）',
              story: '两支编队平均航速完全一致，我们要选派发挥更稳定的编队执行护航任务！',
              tag: '数字特征 · 方差意义',
              question: '甲、乙两编队航速平均数相同，方差分别为 s甲² = 1.2，s乙² = 4.8，则航速更稳定的是（　）',
              type: 'choice',
              params: { bins: [0.10, 0.20, 0.35, 0.25, 0.10] },
              options: ['甲编队（方差更小，波动更小）', '乙编队（方差更大，波动更小）', '两者一样稳定', '无法判断'],
              answer: 0,
              hint: '方差衡量数据偏离平均数的离散程度，越小越稳定！',
              explain: '选 A！方差（标准差）越小，数据越集中于平均数附近，发挥越稳定！'
            }
          ]
        },
        {
          id: 'ch9-3',
          code: '9.2 彩蛋',
          title: '传奇解密：二战德军坦克估测',
          kpi: '教材 P210 真实案例 · 样本估计总体最大值',
          desc: '化身二战盟军统计学家，仅凭截获的 5 个序列号估算敌军总产量！',
          steps: [
            {
              engine: 'stats_tank',
              stageLabel: '盟军统计情报室（教材 P210 阅读与思考）',
              story: '绝密情报！敌舰按 1, 2, ..., N 连续编号。我方随机截获了 k=5 艘敌舰编号：17, 42, 68, 91, 119。用统计学家公式估算敌军总数 N！',
              tag: '历史传奇 · 坦克问题',
              question: '截获 k = 5 个编号，最大编号 m = 119。用经典无偏估计公式 <strong>N̂ = m + m/k - 1</strong> 计算估计总数（四舍五入取整数）：',
              type: 'number',
              params: { samples: [17, 42, 68, 91, 119], trueN: 145 },
              answer: 142,
              tolerance: 1,
              hint: 'm/k = 119 / 5 = 23.8，再算 119 + 23.8 - 1 = 141.8 ≈ 142！',
              explain: '神准破译！估计值 142，而真实总数是 145（误差仅 2%）！历史上盟军统计学家靠此法估出德军月产 246 辆，战后核实实际为 245 辆，完胜估出 1400 辆的传统间谍情报！'
            },
            {
              engine: 'stats_tank',
              stageLabel: '统计思维总结',
              story: '为什么只看 5 个编号就能猜得如此精准？',
              tag: '数学文化 · 统计思维',
              question: '二战德军坦克估测案例最核心地体现了统计学的什么思想？（　）',
              type: 'choice',
              params: { samples: [17, 42, 68, 91, 119], trueN: 145, revealed: true },
              options: [
                '用随机样本的分布规律科学估计未知总体特征',
                '必须把所有坦克都缴获才能知道总数',
                '样本最大值一定等于总体总数',
                '编号越大说明坦克越强'
              ],
              answer: 0,
              hint: '样本最大编号 m 只是下界，加上“平均间隔” m/k - 1 才构成对总体的科学估计！',
              explain: '选 A！恭喜修复第九章「迷雾情报局」，解锁数学文化星典《二战德军坦克总量的估计问题》！'
            }
          ]
        }
      ]
    },
    {
      id: 'ch10',
      num: '第十章',
      title: '概率风暴',
      mathName: '概率',
      icon: '🎲',
      color: '#fb7185',
      desc: '剖析双骰子样本空间、搭建串并联引擎电路，并用千次蒙特卡洛实验亲眼见证大数定律！',
      codexId: 'codex-mendel',
      levels: [
        {
          id: 'ch10-1',
          code: '10.1',
          title: '样本空间矩阵：古典概型',
          kpi: '古典概型 · 概率加法公式',
          desc: '在 6×6 双骰子样本空间矩阵中一眼看清有利事件占比！',
          steps: [
            {
              engine: 'prob_dice_grid',
              stageLabel: '6×6 双骰子样本空间（10.1.3 古典概型）',
              story: '同时掷两枚均匀骰子，一共有 36 个等可能结果。图中高亮的斜对角线就是“点数之和等于 7”的所有格子！',
              tag: '可视化概型 · 双骰子',
              question: '同时抛掷两枚质地均匀的骰子，观察左侧高亮格子，两枚骰子<strong>点数之和等于 7</strong> 的概率是（　）',
              type: 'choice',
              params: { targetSum: 7 },
              options: ['1/6', '1/9', '1/12', '7/36'],
              answer: 0,
              hint: '数一数高亮格子：(1,6),(2,5),(3,4),(4,3),(5,2),(6,1) 共 6 个，除以总数 36！',
              explain: '选 A（6/36 = 1/6）！这也是桌面游戏里“7”最容易掷出的数学原因！'
            },
            {
              engine: 'prob_dice_grid',
              stageLabel: '并事件护盾公式（10.1.4 概率基本性质）',
              story: '两套预警雷达 A 和 B 可能同时触发，计算“至少有一套触发”的概率时别忘了减去重复计算的部分！',
              tag: '性质应用 · 加法公式',
              question: '已知 P(A) = 0.5，P(B) = 0.4，P(A ∩ B) = 0.2，则 P(A ∪ B) = ?',
              type: 'number',
              params: { targetSum: 7 },
              answer: 0.7,
              tolerance: 0.005,
              hint: '公式：P(A ∪ B) = P(A) + P(B) - P(A ∩ B)。',
              explain: '0.5 + 0.4 - 0.2 = 0.7！只有当 A、B 互斥（P(A∩B)=0）时，才直接相加！'
            }
          ]
        },
        {
          id: 'ch10-2',
          code: '10.2',
          title: '星舰引擎：独立事件与串并联',
          kpi: '相互独立事件 · 串并联系统可靠度',
          desc: '亲手对比串联与并联引擎的可靠度，明白航天器为什么要装双备份！',
          steps: [
            {
              engine: 'prob_circuit',
              stageLabel: '引擎串联电路模拟（10.2 相互独立性）',
              story: '两台独立引擎 A（可靠度 0.8）与 B（可靠度 0.9）采用<strong>串联</strong>连接——必须两台同时正常，飞船才能起飞！',
              tag: '独立事件 · 串联系统',
              question: '事件 A、B 相互独立，P(A) = 0.8，P(B) = 0.9。串联系统正常工作的概率 P(AB) = ?',
              type: 'number',
              params: { mode: 'series', p1: 0.8, p2: 0.9 },
              answer: 0.72,
              tolerance: 0.005,
              hint: '相互独立事件同时发生的概率：P(AB) = P(A)·P(B)。',
              explain: '0.8 × 0.9 = 0.72！你会发现串联系统越串越不可靠，甚至低于单个最弱元件！'
            },
            {
              engine: 'prob_circuit',
              stageLabel: '引擎并联冗余模拟（10.2 独立+对立事件）',
              story: '工程师紧急改成了<strong>并联冗余</strong>——只要 A、B 至少有一台正常，飞船就能安全起飞！算算可靠度飙升了多少！',
              tag: '独立+对立 · 并联系统',
              question: '改为并联后（P(A)=0.8, P(B)=0.9 且独立），至少有一台正常工作的概率 = ?',
              type: 'number',
              params: { mode: 'parallel', p1: 0.8, p2: 0.9 },
              answer: 0.98,
              tolerance: 0.005,
              hint: '正难则反！“至少有一台正常”的对立事件是“两台同时故障”，概率为 (1-0.8)(1-0.9)=0.02！',
              explain: '1 - 0.2×0.1 = 0.98！从 0.72 一跃飙升到 0.98，这就是航天双备份冗余设计的数学威力！'
            }
          ]
        },
        {
          id: 'ch10-3',
          code: '10.3 终章',
          title: '大数定律与孟德尔豌豆实验',
          kpi: '频率稳定性 · 蒙特卡洛模拟 · 孟德尔遗传',
          desc: '一键运行千次随机模拟，亲眼见证频率折线收敛于理论概率！',
          steps: [
            {
              engine: 'prob_montecarlo',
              stageLabel: '蒙特卡洛孟德尔实验室（10.3 频率与概率）',
              story: '杂合高茎豌豆 (Dd × Dd) 杂交，后代基因型 DD:Dd:dd = 1:2:1，显性高茎理论概率为 0.75。点击画布上方按钮进行大样本随机实验，观察曲线收敛！',
              tag: '随机模拟 · 大数定律',
              question: '请点击实验舱上方的模拟按钮（推荐点击「+100次」或「+1000次」），观察频率折线最终稳定收敛到的理论概率值是：',
              type: 'number',
              params: { trueP: 0.75, label: '高茎(DD/Dd)频率' },
              answer: 0.75,
              tolerance: 0.01,
              hint: 'DD、Dd、dD 为高茎，dd 为矮茎，高茎占 3/4 = 0.75！',
              explain: '0.75！试验次数很少时频率剧烈震荡，但随着次数增至上千次，频率稳定地贴近理论概率 0.75！'
            },
            {
              engine: 'prob_montecarlo',
              stageLabel: '终极法则认证（10.3 频率与概率）',
              story: '最后一道认证题！通过它，你将彻底修复必修第二册全部五大数学星域！',
              tag: '终章校验 · 概率本质',
              question: '关于频率与概率的关系，下列说法<strong>正确</strong>的是（　）',
              type: 'choice',
              params: { trueP: 0.75, label: '高茎(DD/Dd)频率' },
              options: [
                '频率是随机的，但随试验次数增加会稳定在概率附近',
                '抛硬币 10 次一定恰好出现 5 次正面',
                '频率就是概率，两者完全没有区别',
                '连续出现 10 次正面后，第 11 次出现反面的概率大于 0.5'
              ],
              answer: 0,
              hint: '警惕“赌徒谬误”！均匀硬币每次抛掷都是独立的，频率稳定于概率但不保证小样本精确相等。',
              explain: '选 A！🎉 恭喜你完成《数界纪元·必修二》全部五大星域修复，解锁终极星典《孟德尔遗传规律》！'
            }
          ]
        }
      ]
    }
  ],

  // 教材原生「阅读与思考 / 探究与发现」数学文化星典（紧扣老师省级数学文化课题）
  codex: [
    {
      id: 'codex-heron',
      chapterId: 'ch6',
      title: '海伦与秦九韶：跨越千年的三斜求积术',
      ref: '人教A版 必修第二册 P55 · 第六章 阅读与思考',
      content: '古希腊数学家海伦给出了已知三边求三角形面积的海伦公式 S=√[p(p-a)(p-b)(p-c)]；约一千年后，中国南宋数学家秦九韶在《数书九章》中独立提出“三斜求积术”。两者形式迥异，但经过代数变形完全等价，展现中西数学殊途同归的智慧。'
    },
    {
      id: 'codex-gauss',
      chapterId: 'ch7',
      title: '高斯与代数基本定理：复数补全了方程世界',
      ref: '人教A版 必修第二册 P81 & P91 · 第七章 阅读与思考',
      content: '1799 年，22 岁的高斯在博士论文中首次严格证明了代数基本定理：任何一元 n 次复系数方程在复数域内至少有一个根（计重数恰有 n 个根）。更美妙的是，1 的 n 次方根在复平面单位圆上构成完美的正 n 边形！'
    },
    {
      id: 'codex-zugeng',
      chapterId: 'ch8',
      title: '祖暅原理与欧几里得《原本》',
      ref: '人教A版 必修第二册 P121 & P165 · 第八章 探究与阅读',
      content: '“幂势既同，则积不容异”——中国南北朝数学家祖暅比西方卡瓦列里早一千一百多年提出等高截面面积相等则体积相等的原理，巧妙推导出球体体积公式 V=(4/3)πR³。同章还介绍了欧几里得《原本》用公理化方法构建几何大厦的伟大历程。'
    },
    {
      id: 'codex-tank',
      chapterId: 'ch9',
      title: '二战德军坦克总量的估计问题',
      ref: '人教A版 必修第二册 P210 · 第九章 阅读与思考',
      content: '二战期间，盟军希望掌握德军新型坦克月产量。传统谍报估计高达 1400 辆，而统计学家仅分析缴获坦克齿轮箱上的连续序列号，用无偏估计 N̂ = m + m/k - 1 得出月产 246 辆。战后核对德军档案：真实产量为 245 辆！这是统计学名垂青史的实战奇迹。'
    },
    {
      id: 'codex-mendel',
      chapterId: 'ch10',
      title: '孟德尔遗传规律与概率论的跨学科联姻',
      ref: '人教A版 必修第二册 P262 · 第十章 阅读与思考',
      content: '遗传学之父孟德尔花费八年种植近三万株豌豆，用大量重复试验的频率数据发现显性与隐性性状比例稳定趋近于 3:1，从而用概率模型揭示了基因分离与自由组合定律——数学概率成为了解锁生命密码的钥匙。'
    },
    {
      id: 'codex-vector',
      chapterId: 'ch6',
      title: '向量符号的由来与画法几何',
      ref: '人教A版 必修第二册 P6 & P112 · 跨章隐藏星典',
      content: '牛顿曾用有向线段表示力与速度，19 世纪哈密顿和吉布斯最终确立了现代向量代数体系；而在三维空间表达上，法国数学家蒙日创立了画法几何，成为现代工程制图与 3D 计算机图形学的先驱。'
    }
  ],

  // 必修二核心公式速查手册
  formulas: [
    {
      chapter: '第六章 平面向量及其应用',
      items: [
        { name: '坐标加减与数乘', expr: 'a±b = (x₁±x₂, y₁±y₂)，λa = (λx₁, λy₁)' },
        { name: '数量积与夹角', expr: 'a·b = |a||b|cosθ = x₁x₂ + y₁y₂' },
        { name: '共线与垂直条件', expr: 'a∥b ⇔ x₁y₂ - x₂y₁ = 0； a⊥b ⇔ x₁x₂ + y₁y₂ = 0' },
        { name: '余弦定理', expr: 'c² = a² + b² - 2ab·cosC' },
        { name: '正弦定理', expr: 'a/sinA = b/sinB = c/sinC = 2R' },
        { name: '三角形面积公式', expr: 'S = ½ab·sinC = ½bc·sinA = ½ac·sinB' }
      ]
    },
    {
      chapter: '第七章 复数',
      items: [
        { name: '虚数单位与共轭', expr: 'i² = -1； z = a+bi 的共轭 z̄ = a-bi' },
        { name: '复数的模', expr: '|a+bi| = √(a² + b²)，且 z·z̄ = |z|²' },
        { name: '三角形式乘法', expr: 'r₁(cosθ₁+isinθ₁)·r₂(cosθ₂+isinθ₂) = r₁r₂[cos(θ₁+θ₂)+isin(θ₁+θ₂)]' }
      ]
    },
    {
      chapter: '第八章 立体几何初步',
      items: [
        { name: '柱体 / 锥体体积', expr: 'V柱 = Sh； V锥 = ⅓Sh' },
        { name: '球的表面积与体积', expr: 'S球 = 4πR²； V球 = (4/3)πR³' },
        { name: '斜二测直观图面积', expr: 'S直观图 = (√2 / 4) · S原图' },
        { name: '正方体外接球半径', expr: '2R = √3·a（体对角线 = 直径）' }
      ]
    },
    {
      chapter: '第九章 统计',
      items: [
        { name: '频率分布直方图', expr: '矩形面积 = 组距 × (频率/组距) = 频率，总面积 = 1' },
        { name: '第 p 百分位数', expr: 'i = n·p%：非整数向上取整；整数取第 i 与第 i+1 项均值' },
        { name: '样本方差', expr: 's² = (1/n) Σ(xᵢ - x̄)²（越小越稳定）' }
      ]
    },
    {
      chapter: '第十章 概率',
      items: [
        { name: '古典概型', expr: 'P(A) = n(A) / n(Ω)' },
        { name: '概率加法公式', expr: 'P(A∪B) = P(A) + P(B) - P(A∩B)' },
        { name: '相互独立事件', expr: 'P(AB) = P(A)·P(B)' },
        { name: '对立事件', expr: 'P(Ā) = 1 - P(A)' }
      ]
    }
  ]
};

/* 动态随机出题器：全五册 18 章综合变式题库（支持按册筛选或全册混合） */
function generateEndlessQuestion(bookFilter = 'all') {
  const pool = {
    b1: [
      () => {
        const n = randInt(3, 6);
        const ans = Math.pow(2, n) - 1;
        return buildMC('必修一 · 集合', `含有 ${n} 个元素的集合，其真子集的个数是？`, ans, [Math.pow(2, n), Math.pow(2, n) - 2, n * n]);
      },
      () => {
        const a = randInt(2, 5);
        const k = a * a;
        return buildMC('必修一 · 基本不等式', `已知 x > 0，则 y = x + ${k}/x 的最小值为？`, 2 * a, [a, k, 2 * a + 2]);
      },
      () => {
        const k = randInt(2, 5);
        return buildMC('必修一 · 对数运算', `计算 log₂${Math.pow(2, k)} + lg10 = ?`, k + 1, [k, k + 2, Math.pow(2, k)]);
      },
      () => {
        const w = [2, 4, 6][randInt(0, 2)];
        const ans = w === 2 ? 'π' : (w === 4 ? 'π/2' : 'π/3');
        return buildMC('必修一 · 三角函数', `函数 y = 3sin(${w}x + π/4) 的最小正周期 T = ?`, ans, ['2π', 'π/4', '2π/3']);
      }
    ],
    b2: [
      () => {
        const x1 = randInt(-4, 5), y1 = randInt(-4, 5);
        const x2 = randInt(-4, 5), y2 = randInt(-4, 5);
        const ans = x1 * x2 + y1 * y2;
        return buildMC('必修二 · 平面向量', `已知向量 a=(${x1}, ${y1})，b=(${x2}, ${y2})，则数量积 a·b = ?`, ans, [ans + 2, ans - 3, x1 * y2 - x2 * y1]);
      },
      () => {
        const triples = [[3,4,5],[6,8,10],[5,12,13],[8,15,17]];
        const [a, b, c] = triples[randInt(0, triples.length - 1)];
        const sb = Math.random() > 0.5 ? '+' : '-';
        return buildMC('必修二 · 复数', `复数 z = ${a} ${sb} ${b}i 的模 |z| 等于多少？`, c, [a + b, c + 2, Math.abs(a - b)]);
      },
      () => {
        const r = randInt(2, 5);
        return buildMC('必修二 · 立体几何', `半径为 ${r} 的球体，其表面积 S = ?`, `${4 * r * r}π`, [`${2 * r * r}π`, `${r * r}π`, `${8 * r * r}π`]);
      },
      () => {
        const p1 = [0.5, 0.6, 0.8, 0.9][randInt(0, 3)];
        const p2 = [0.5, 0.7, 0.8][randInt(0, 2)];
        return buildMC('必修二 · 概率', `两台独立设备可靠度分别为 ${p1} 和 ${p2}，同时正常工作的概率是？`, +(p1 * p2).toFixed(2), [+(1 - (1 - p1) * (1 - p2)).toFixed(2), +((p1 + p2) / 2).toFixed(2), 0.99]);
      }
    ],
    xb1: [
      () => {
        const triples = [[1,2,2,3],[2,3,6,7],[1,4,8,9]];
        const [x,y,z,m] = triples[randInt(0, triples.length - 1)];
        return buildMC('选必一 · 空间向量', `空间向量 a=(${x}, ${y}, ${z}) 的模长 |a| = ?`, m, [x+y+z, m+1, m*m]);
      },
      () => {
        const p = [2, 4, 6, 8][randInt(0, 3)];
        return buildMC('选必一 · 抛物线', `抛物线 y² = ${2 * p}x 的焦点坐标是？`, `(${p / 2}, 0)`, [`(${p}, 0)`, `(0, ${p / 2})`, `(-${p / 2}, 0)`]);
      },
      () => {
        const a = [3, 4, 5][randInt(0, 2)], b = [2, 3, 5][randInt(0, 2)];
        return buildMC('选必一 · 双曲线', `双曲线 x²/${a*a} - y²/${b*b} = 1 的渐近线方程是？`, `y = ±(${b}/${a})x`, [`y = ±(${a}/${b})x`, `y = ±(${b*b}/${a*a})x`, `y = ±${a+b}x`]);
      }
    ],
    xb2: [
      () => {
        const a1 = randInt(1, 5), d = randInt(2, 5), n = randInt(4, 7);
        const ans = a1 + (n - 1) * d;
        return buildMC('选必二 · 等差数列', `等差数列中 a₁ = ${a1}，公差 d = ${d}，则第 ${n} 项 a_${n} = ?`, ans, [ans + d, ans - d, a1 + n * d]);
      },
      () => {
        const k = randInt(2, 5), x0 = randInt(1, 3);
        const ans = 2 * k * x0;
        return buildMC('选必二 · 导数切线', `曲线 y = ${k}x² 在 x = ${x0} 处的切线斜率 y′(${x0}) = ?`, ans, [k * x0 * x0, k * x0, ans + k]);
      }
    ],
    xb3: [
      () => {
        const pairs = [[5,2,10],[6,2,15],[5,3,10],[6,3,20],[4,2,6]];
        const [n, m, ans] = pairs[randInt(0, pairs.length - 1)];
        return buildMC('选必三 · 组合数', `计算组合数 C_${n}^${m} = ?`, ans, [ans * 2, ans + 5, n * m]);
      },
      () => {
        const n = [10, 20, 50][randInt(0, 2)];
        const p = [0.2, 0.4, 0.5, 0.8][randInt(0, 3)];
        const ans = +(n * p).toFixed(1);
        return buildMC('选必三 · 二项分布', `若随机变量 X ~ B(${n}, ${p})，则数学期望 E(X) = ?`, ans, [+(n * p * (1 - p)).toFixed(1), ans + 2, n]);
      },
      () => {
        const b = randInt(2, 4), xb = randInt(2, 5), yb = randInt(10, 20);
        const a = yb - b * xb;
        return buildMC('选必三 · 线性回归', `回归方程 ŷ = ${b}x + â 过样本中心点 (${xb}, ${yb})，则 â = ?`, a, [a + 2, -a, yb + b * xb]);
      }
    ]
  };
  const list = bookFilter === 'all'
    ? [...pool.b1, ...pool.b2, ...pool.xb1, ...pool.xb2, ...pool.xb3]
    : (pool[bookFilter] || pool.b2);
  return list[randInt(0, list.length - 1)]();
}

/* 汇总全部五本教材为统一宇宙结构 GAME_DATA.books */
(function assembleAllBooks() {
  // 把原本就在 GAME_DATA 中的必修第二册包装为 BOOK_B2
  GAME_DATA.chapters.forEach(c => { c.bookId = 'b2'; });
  const BOOK_B2 = {
    id: 'b2',
    name: '必修第二册',
    galaxy: '第二星系 · 矢量复空',
    color: '#a78bfa',
    icon: '📗',
    desc: '平面向量、复数旋转、3D立体几何、德军坦克统计与大数定律概率风暴。',
    chapters: GAME_DATA.chapters,
    codex: GAME_DATA.codex,
    formulas: GAME_DATA.formulas
  };

  const ordered = [window.BOOK_B1, BOOK_B2, window.BOOK_XB1, window.BOOK_XB2, window.BOOK_XB3].filter(Boolean);
  GAME_DATA.books = ordered;
  GAME_DATA.chapters = ordered.flatMap(b => b.chapters);
  GAME_DATA.codex = ordered.flatMap(b => b.codex || []);
  GAME_DATA.formulas = ordered.flatMap(b => b.formulas || []);
})();

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildMC(chap, q, correct, distractors) {
  const set = [String(correct)];
  for (const d of distractors) {
    const s = String(d);
    if (!set.includes(s)) set.push(s);
  }
  while (set.length < 4) set.push(String(randInt(1, 20)));
  // 洗牌
  for (let i = set.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [set[i], set[j]] = [set[j], set[i]];
  }
  return { chap, q, options: set, answer: set.indexOf(String(correct)), correctText: String(correct) };
}
