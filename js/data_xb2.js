/* =========================================================
   星系四：人教A版高中数学 选择性必修第二册（第 4–5 章 · 4 关）
   ========================================================= */
window.BOOK_XB2 = {
  id: 'xb2',
  name: '选择性必修第二册',
  galaxy: '第四星系 · 流变纪元',
  color: '#ec4899',
  icon: '📕',
  desc: '攀登离散数列的无限阶梯，启动牛顿与莱布尼茨的微积分切线引擎！',
  chapters: [
    {
      id: 'xb2-ch4',
      bookId: 'xb2',
      num: '第四章',
      title: '无限阶梯',
      mathName: '数列',
      icon: '🪜',
      color: '#ec4899',
      desc: '洞察等差数列的等距阶梯与等比数列的指数爆发，探索斐波那契与棋盘麦粒传奇！',
      codexId: 'codex-fib',
      levels: [
        {
          id: 'xb2-ch4-1',
          code: '4.1–4.2',
          title: '等差阶梯与高斯求和',
          kpi: '等差通项 aₙ · 前n项和 Sₙ · 等差中项',
          desc: '调节首项与公差观察阶梯高度，用高斯倒序相加法秒算前 n 项和！',
          steps: [
            {
              engine: 'sequence_stairs',
              stageLabel: '等差数列阶梯舱（4.2 等差数列）',
              story: '能量阶梯首项 a₁ = 2，请拖动公差 d 滑块，使第 5 级阶梯高度 a₅ 恰好达到 14！',
              tag: '交互操控 · 等差通项',
              question: '等差数列首项 a₁ = 2，拖动公差 d，使第 5 项 <strong>a₅ = 14</strong>。',
              type: 'sliders',
              params: { mode: 'arith', a1: 2, targetN: 5, targetVal: 14 },
              sliders: [{ key: 'd', label: '公差 d', min: 1, max: 6, step: 1, value: 1 }],
              hint: 'a₅ = a₁ + 4d ⇒ 2 + 4d = 14 ⇒ d = 3！',
              check: (val) => val.d === 3,
              explain: '阶梯对齐！aₙ = 2 + 3(n-1) = 3n - 1，前 5 项和 S₅ = 5(2+14)/2 = 40！'
            },
            {
              engine: 'sequence_stairs',
              stageLabel: '等差前 n 项和测算',
              story: '已知等差数列中 a₂ + a₈ = 10，用下标和性质秒杀前 9 项和 S₉！',
              tag: '性质秒杀 · 下标和',
              question: '在等差数列 {aₙ} 中，已知 a₂ + a₈ = 10，则前 9 项和 S₉ = ?',
              type: 'number',
              params: { mode: 'arith', a1: 2, d: 3 },
              answer: 45,
              tolerance: 0.01,
              hint: 'S₉ = 9(a₁ + a₉)/2 = 9(a₂ + a₈)/2！',
              explain: '9 × 10 / 2 = 45！若 m + n = p + q，则 aₘ + aₙ = aₚ + a_q，超实用！'
            }
          ]
        },
        {
          id: 'xb2-ch4-2',
          code: '4.3–4.4',
          title: '等比爆发与棋盘传奇',
          kpi: '等比通项 · 前n项和 · 错位相减/归纳法',
          desc: '直观感受公比 q=2 时的指数级增长震撼！',
          steps: [
            {
              engine: 'sequence_stairs',
              stageLabel: '等比数列指数塔（4.3 等比数列）',
              story: '古印度棋盘放麦粒：第 1 格放 1 粒，往后每格翻倍（q=2）。算出前 5 格一共放了多少粒！',
              tag: '等比求和 · 指数增长',
              question: '等比数列 {aₙ} 中，a₁ = 1，公比 q = 2，则前 5 项和 S₅ = ?',
              type: 'number',
              params: { mode: 'geom', a1: 1, q: 2 },
              answer: 31,
              tolerance: 0.01,
              hint: 'S₅ = 1×(2⁵ - 1)/(2 - 1) = 32 - 1 = 31！',
              explain: '1 + 2 + 4 + 8 + 16 = 31！放满 64 格需要 2⁶⁴ - 1 粒麦子，全人类几千年也产不完！'
            }
          ]
        }
      ]
    },
    {
      id: 'xb2-ch5',
      bookId: 'xb2',
      num: '第五章',
      title: '微积分引擎',
      mathName: '一元函数的导数及其应用',
      icon: '⚡',
      color: '#f43f5e',
      desc: '滑动切线追踪瞬时变化率，寻找 f′(x)=0 的山峰与山谷，解锁高中数学终极武器！',
      codexId: 'codex-calculus',
      levels: [
        {
          id: 'xb2-ch5-1',
          code: '5.1–5.2',
          title: '切线追踪器：导数几何意义',
          kpi: '导数即切线斜率 · 基本求导公式',
          desc: '拖动切点滑块，亲眼看到切线变水平（斜率 = 0）的瞬间！',
          steps: [
            {
              engine: 'calculus_tangent',
              stageLabel: '实时切线追踪仪（5.1 导数的几何意义）',
              story: '曲线 f(x) = x³ - 3x 上有一束激光切线。拖动切点 x₀ 滑块，找到位于 x > 0 处的<strong>极小值点</strong>（切线变水平，斜率 f′(x₀) = 0）！',
              tag: '交互操控 · 导数为零找极值',
              question: '已知 f(x) = x³ - 3x，拖动滑块移动切点 x₀，找到 x > 0 处使切线斜率 <strong>f′(x₀) = 0</strong> 的极小值点！',
              type: 'sliders',
              params: { mode: 'cubic' },
              sliders: [{ key: 'x0', label: '切点横坐标 x₀', min: -2, max: 2, step: 0.5, value: -1.5 }],
              hint: '求导 f′(x) = 3x² - 3 = 0 ⇒ x = ±1，x > 0 处为 x₀ = 1！',
              check: (val) => val.x0 === 1,
              explain: '精准捕捉山谷！在 x₀ = 1 处切线完全水平（f′(1)=0），左侧 f′<0 递减、右侧 f′>0 递增，正是极小值点！'
            },
            {
              engine: 'calculus_tangent',
              stageLabel: '基本求导法则校验（5.2 导数运算）',
              story: '用求导法则算出曲线 y = eˣ + 2x 在 x = 0 处的切线斜率！',
              tag: '高频必考 · 切线斜率',
              question: '曲线 y = eˣ + 2x 在点 (0, 1) 处的切线斜率为：',
              type: 'number',
              params: { mode: 'cubic', x0: 0 },
              answer: 3,
              tolerance: 0.01,
              hint: 'y′ = eˣ + 2，代入 x = 0，注意 e⁰ = 1！',
              explain: 'y′(0) = e⁰ + 2 = 1 + 2 = 3！记住 (eˣ)′ = eˣ 是微积分里最优雅的不动点！'
            }
          ]
        },
        {
          id: 'xb2-ch5-2',
          code: '5.3',
          title: '单调性与极值 Boss 战',
          kpi: 'f′(x)>0 递增 · 极值与最值',
          desc: '利用导数符号表秒判函数单调区间与最大值！',
          steps: [
            {
              engine: 'calculus_tangent',
              stageLabel: '单调区间探测仪（5.3 导数研究函数）',
              story: '观察 f(x) = x³ - 3x 的图像，在 (-1, 1) 区间内曲线一路向下，因为导数 f′(x) < 0！',
              tag: '核心方法 · 导数判单调',
              question: '函数 f(x) = x - ln x（x > 0）的单调递减区间是（　）',
              type: 'choice',
              params: { mode: 'cubic', x0: 0.5 },
              options: ['(0, 1)', '(1, +∞)', '(-∞, 1)', '(0, e)'],
              answer: 0,
              hint: '先看定义域 x > 0！再求导 f′(x) = 1 - 1/x = (x-1)/x < 0 ⇒ 0 < x < 1。',
              explain: '选 A（0, 1）！求单调区间永远先看定义域！恭喜通关第四星系「选择性必修第二册」！'
            }
          ]
        }
      ]
    }
  ],
  codex: [
    {
      id: 'codex-fib',
      chapterId: 'xb2-ch4',
      title: '斐波那契数列与自然界的黄金螺旋',
      ref: '人教A版 选择性必修第二册 第四章 阅读与思考',
      content: '1, 1, 2, 3, 5, 8, 13, 21… 向日葵花盘的螺旋数、松果鳞片排列、鹦鹉螺贝壳生长竟然都藏着斐波那契数列，且相邻两项之比无限逼近黄金分割比 0.618！'
    },
    {
      id: 'codex-calculus',
      chapterId: 'xb2-ch5',
      title: '牛顿与莱布尼茨：微积分开启现代科学纪元',
      ref: '人教A版 选择性必修第二册 第五章 文献阅读与数学写作',
      content: '17 世纪牛顿从瞬时速度出发、莱布尼茨从曲线切线出发，各自独立创立了微积分。导数让人类首次能够用精确的数学语言描述运动与变化！'
    }
  ],
  formulas: [
    {
      chapter: '选必二 · 数列与导数（第4–5章）',
      items: [
        { name: '等差数列', expr: 'aₙ = a₁+(n-1)d；Sₙ = n(a₁+aₙ)/2 = na₁ + n(n-1)d/2' },
        { name: '等比数列 (q≠1)', expr: 'aₙ = a₁qⁿ⁻¹；Sₙ = a₁(1-qⁿ)/(1-q)' },
        { name: '常用求导公式', expr: '(xⁿ)′=nxⁿ⁻¹；(eˣ)′=eˣ；(lnx)′=1/x；(sinx)′=cosx' },
        { name: '导数与单调性', expr: 'f′(x)>0 递增，f′(x)<0 递减；极值点必满足 f′(x₀)=0' }
      ]
    }
  ]
};
