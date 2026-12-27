/* =========================================================
   星系三：人教A版高中数学 选择性必修第一册（第 1–3 章 · 6 关）
   ========================================================= */
window.BOOK_XB1 = {
  id: 'xb1',
  name: '选择性必修第一册',
  galaxy: '第三星系 · 轨道穹顶',
  color: '#f59e0b',
  icon: '📙',
  desc: '用空间向量建系破立体几何，用方程驾驭直线、圆与椭圆双曲线抛物线星轨！',
  chapters: [
    {
      id: 'xb1-ch1',
      bookId: 'xb1',
      num: '第一章',
      title: '三维坐标舰桥',
      mathName: '空间向量与立体几何',
      icon: '🛰️',
      color: '#f59e0b',
      desc: '把立体几何装进三维坐标系 (x, y, z)，用法向量一键算出线面角与点面距！',
      codexId: 'codex-descartes',
      levels: [
        {
          id: 'xb1-ch1-1',
          code: '1.1–1.3',
          title: '空间向量三维导航',
          kpi: '空间向量坐标 · 数量积 · 垂直与模长',
          desc: '旋转 3D 空间坐标系，计算三维向量的模长与正交法向量！',
          steps: [
            {
              engine: 'space_vec_3d',
              stageLabel: '3D 空间直角坐标系（可鼠标拖拽旋转！）',
              story: '三维星图坐标已上线！向量 a=(1, 2, 2) 指向星际信标，快算出它到原点的距离（模长 |a|）！',
              tag: '三维计算 · 空间模长',
              question: '已知空间向量 <span class="math-vec">a</span> = (1, 2, 2)，则其模长 |<span class="math-vec">a</span>| = ?',
              type: 'number',
              params: { a: [1, 2, 2], b: [2, -1, 0] },
              answer: 3,
              tolerance: 0.01,
              hint: '|a| = √(x² + y² + z²) = √(1² + 2² + 2²)。',
              explain: '√(1 + 4 + 4) = √9 = 3！三维空间勾股数组 (1, 2, 2 → 3) 非常实用！'
            },
            {
              engine: 'space_vec_3d',
              stageLabel: '平面法向量校准（1.4 空间向量应用）',
              story: '找一个与平面内两个不共线向量 u=(1,0,0) 和 v=(0,1,0) 都垂直的法向量 n！',
              tag: '建系核心 · 法向量',
              question: '若空间向量 <span class="math-vec">a</span> = (2, -1, 3) 与 <span class="math-vec">b</span> = (1, k, -1) 垂直，则 k = ?',
              type: 'number',
              params: { a: [2, -1, 3], b: [1, -1, -1] },
              answer: -1,
              tolerance: 0.01,
              hint: 'a·b = 2×1 + (-1)×k + 3×(-1) = 0 ⇒ 2 - k - 3 = 0。',
              explain: 'k = -1！空间向量垂直充要条件依然是对应坐标乘积之和为 0！'
            }
          ]
        },
        {
          id: 'xb1-ch1-2',
          code: '1.4',
          title: '法向量与线面角',
          kpi: '线面角 sinθ=|cos⟨u,n⟩| · 点到平面距离',
          desc: '掌握高考立体几何解答题的王牌公式：sinθ = |u·n| / (|u||n|)！',
          steps: [
            {
              engine: 'space_vec_3d',
              stageLabel: '线面角激光测角仪（1.4.2 空间夹角）',
              story: '激光方向向量 u 与护盾法向量 n 的夹角余弦绝对值，就是直线与平面所成角的正弦值！',
              tag: '高考必考 · 线面角',
              question: '直线 l 的方向向量为 u=(0, 1, 1)，平面 α 的法向量为 n=(0, 0, 1)，则直线 l 与平面 α 所成角为（　）',
              type: 'choice',
              params: { a: [0, 1, 1], b: [0, 0, 1] },
              options: ['45°', '30°', '60°', '90°'],
              answer: 0,
              hint: 'sinθ = |u·n| / (|u||n|) = 1 / (√2 × 1) = √2/2！',
              explain: '选 A（45°）！注意线面角 θ 满足 sinθ = |cos⟨u, n⟩|，千万别直接当成 cosθ！'
            }
          ]
        }
      ]
    },
    {
      id: 'xb1-ch2',
      bookId: 'xb1',
      num: '第二章',
      title: '直线与圆环',
      mathName: '直线和圆的方程',
      icon: '⭕',
      color: '#fbbf24',
      desc: '计算斜率与点线距离，精准控制星舰切入圆环轨道（d = r 相切）！',
      codexId: 'codex-descartes',
      levels: [
        {
          id: 'xb1-ch2-1',
          code: '2.1–2.3',
          title: '航道斜率与点线距离',
          kpi: '斜率 · 垂直 k₁k₂=-1 · 点到直线距离',
          desc: '用点到直线距离公式判断飞船离危险激光线的安全距离！',
          steps: [
            {
              engine: 'conic_lab',
              stageLabel: '圆环切线轨道仪（2.5 直线与圆的位置关系）',
              story: '空间站护盾圆为 x² + y² = r²（圆心在原点），激光航道为 3x + 4y - 10 = 0。调节半径 r，使圆与直线恰好<strong>相切</strong>！',
              tag: '交互操控 · 相切条件 d=r',
              question: '圆心 (0, 0) 到直线 3x + 4y - 10 = 0 的距离 d = 2。请拖动滑块调节圆半径 r，使圆与直线恰好相切！',
              type: 'sliders',
              params: { mode: 'circle_line', d: 2 },
              sliders: [{ key: 'r', label: '护盾半径 r', min: 1, max: 4, step: 0.5, value: 1 }],
              hint: '点 (0,0) 到直线 3x+4y-10=0 的距离 d = |0+0-10|/√(3²+4²) = 10/5 = 2，令 r = d！',
              check: (val) => val.r === 2,
              explain: '完美切入！当圆心到直线距离 d = r 时恰好相切；d < r 相交，d > r 相离！'
            }
          ]
        },
        {
          id: 'xb1-ch2-2',
          code: '2.4–2.5',
          title: '圆的方程与弦长',
          kpi: '圆的标准方程 · 垂径定理求弦长',
          desc: '用垂径定理 L = 2√(r² - d²) 秒算直线截圆弦长！',
          steps: [
            {
              engine: 'conic_lab',
              stageLabel: '垂径定理弦长仪',
              story: '圆半径 r = 5，圆心到割线的距离 d = 3，用勾股定理秒算弦长！',
              tag: '高频秒杀 · 弦长公式',
              question: '已知圆的半径 r = 5，圆心到直线 l 的距离 d = 3，则直线 l 被圆截得的弦长为：',
              type: 'number',
              params: { mode: 'circle_line', d: 3, r: 5 },
              answer: 8,
              tolerance: 0.01,
              hint: '半弦长 = √(r² - d²) = √(25 - 9) = 4，全弦长乘以 2！',
              explain: '弦长 = 2 × 4 = 8！圆的弦长问题永远优先画“半径-弦心距-半弦长”直角三角形！'
            }
          ]
        }
      ]
    },
    {
      id: 'xb1-ch3',
      bookId: 'xb1',
      num: '第三章',
      title: '天体轨道殿',
      mathName: '圆锥曲线的方程',
      icon: '🪐',
      color: '#f97316',
      desc: '椭圆行星轨、双曲线引力弹弓、抛物线星际灯塔——探索开普勒与阿波罗尼奥斯的宇宙曲线！',
      codexId: 'codex-conic',
      levels: [
        {
          id: 'xb1-ch3-1',
          code: '3.1',
          title: '椭圆星轨与离心率',
          kpi: '椭圆定义 |PF₁|+|PF₂|=2a · 离心率 e=c/a',
          desc: '拖动焦距 c 亲眼观察椭圆离心率 e 如何决定轨道的“扁平度”！',
          steps: [
            {
              engine: 'conic_lab',
              stageLabel: '椭圆离心率调谐仪（3.1 椭圆的几何性质）',
              story: '行星轨道长半轴固定 a = 5。拖动半焦距 c，使轨道离心率 e = c/a 恰好达到 0.6！',
              tag: '交互操控 · 椭圆离心率',
              question: '已知椭圆长半轴 a = 5，拖动半焦距 c 使离心率 <strong>e = c/a = 0.6</strong>（此时短半轴 b = 4）。',
              type: 'sliders',
              params: { mode: 'ellipse', a: 5 },
              sliders: [{ key: 'c', label: '半焦距 c', min: 1, max: 4.5, step: 0.5, value: 1 }],
              hint: '由 c / 5 = 0.6 得 c = 3！观察 c 越大椭圆越扁！',
              check: (val) => val.c === 3,
              explain: '轨道校准成功！c=3, a=5 ⇒ b=√(a²-c²)=4，e=0.6。记住椭圆中 a 最大：a² = b² + c²！'
            },
            {
              engine: 'conic_lab',
              stageLabel: '焦点三角形周长测算',
              story: '卫星 P 沿椭圆 x²/25 + y²/16 = 1 运行，F₁、F₂ 是两个焦点，求 △PF₁F₂ 的周长！',
              tag: '定义秒杀 · 焦点三角形',
              question: '椭圆 x²/25 + y²/16 = 1 上任意一点 P 与两焦点 F₁, F₂ 构成的 △PF₁F₂ 周长为：',
              type: 'number',
              params: { mode: 'ellipse', a: 5, c: 3 },
              answer: 16,
              tolerance: 0.01,
              hint: '周长 = |PF₁| + |PF₂| + |F₁F₂| = 2a + 2c，这里 a=5, c=3！',
              explain: '2a + 2c = 10 + 6 = 16！遇到焦点距离，第一时间回归圆锥曲线第一定义！'
            }
          ]
        },
        {
          id: 'xb1-ch3-2',
          code: '3.2–3.3',
          title: '双曲线弹弓与抛物线灯塔',
          kpi: '双曲线渐近线 · 抛物线焦点与准线',
          desc: '一眼写出双曲线渐近线方程，用抛物线焦半径公式秒算星际距离！',
          steps: [
            {
              engine: 'conic_lab',
              stageLabel: '双曲线渐近线导航（3.2 双曲线）',
              story: '彗星沿双曲线 x²/9 - y²/16 = 1 掠过太阳，渐近线就是它的逃逸航道！',
              tag: '必考核心 · 渐近线',
              question: '双曲线 x²/9 - y²/16 = 1 的渐近线方程是（　）',
              type: 'choice',
              params: { mode: 'hyperbola', a: 3, b: 4 },
              options: ['y = ±(4/3)x', 'y = ±(3/4)x', 'y = ±(16/9)x', 'y = ±(9/16)x'],
              answer: 0,
              hint: '把右边常数 1 换成 0：x²/9 - y²/16 = 0 ⇒ y = ±(4/3)x！',
              explain: '选 A！神级口诀：“求渐近线，把 1 改 0”！且双曲线中 c 最大：c² = a² + b²！'
            },
            {
              engine: 'conic_lab',
              stageLabel: '抛物线光学聚焦器（3.3 抛物线）',
              story: '抛物线 y² = 8x 的焦点处装有射电望远镜接收器，求焦点坐标！',
              tag: '必考基础 · 抛物线焦点',
              question: '抛物线 y² = 8x 的焦点坐标为（　）',
              type: 'choice',
              params: { mode: 'parabola', p: 4 },
              options: ['(2, 0)', '(4, 0)', '(0, 2)', '(-2, 0)'],
              answer: 0,
              hint: '标准形式 y² = 2px 中 2p = 8 ⇒ p = 4，焦点在 (p/2, 0)！',
              explain: '选 A（2, 0），准线为 x = -2！恭喜通关第三星系「选择性必修第一册」！'
            }
          ]
        }
      ]
    }
  ],
  codex: [
    {
      id: 'codex-descartes',
      chapterId: 'xb1-ch2',
      title: '笛卡尔与解析几何：让代数与几何联姻',
      ref: '人教A版 选择性必修第一册 第二章 阅读与思考',
      content: '1637 年法国哲学家、数学家笛卡尔发表《几何学》，创立直角坐标系，使几何图形化为代数方程，让人类首次能用精确计算解决复杂曲线与轨道问题。'
    },
    {
      id: 'codex-conic',
      chapterId: 'xb1-ch3',
      title: '圆锥曲线的光学性质与行星轨道',
      ref: '人教A版 选择性必修第一册 第三章 探究与发现',
      content: '从椭圆一个焦点发出的光线必反射到另一个焦点（医用碎石机原理）；抛物线平行光必汇聚于焦点（“中国天眼”FAST 射电望远镜原理）；开普勒更发现行星公转轨道正是椭圆！'
    }
  ],
  formulas: [
    {
      chapter: '选必一 · 空间向量与直线圆（第1–2章）',
      items: [
        { name: '线面角公式', expr: 'sinθ = |u·n| / (|u||n|)（u为方向向量，n为法向量）' },
        { name: '点到直线距离', expr: 'd = |Ax₀ + By₀ + C| / √(A² + B²)' },
        { name: '圆的弦长', expr: 'L = 2√(r² - d²)' }
      ]
    },
    {
      chapter: '选必一 · 圆锥曲线（第3章）',
      items: [
        { name: '椭圆核心关系', expr: 'x²/a² + y²/b² = 1，a²=b²+c²，e=c/a ∈ (0,1)' },
        { name: '双曲线渐近线', expr: 'x²/a² - y²/b² = 1，c²=a²+b²，渐近线 y = ±(b/a)x' },
        { name: '抛物线焦点准线', expr: 'y² = 2px：焦点 (p/2, 0)，准线 x = -p/2' }
      ]
    }
  ]
};
