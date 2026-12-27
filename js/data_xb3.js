/* =========================================================
   星系五：人教A版高中数学 选择性必修第三册（第 6–8 章 · 6 关）
   ========================================================= */
window.BOOK_XB3 = {
  id: 'xb3',
  name: '选择性必修第三册',
  galaxy: '第五星系 · 量子数理殿',
  color: '#10b981',
  icon: '📓',
  desc: '排列组合与杨辉三角、贝叶斯三门问题与正态钟形曲线、线性回归与卡方独立性检验！',
  chapters: [
    {
      id: 'xb3-ch6',
      bookId: 'xb3',
      num: '第六章',
      title: '杨辉金字塔',
      mathName: '计数原理',
      icon: '🔺',
      color: '#10b981',
      desc: '分类相加、分步相乘，用排列组合破解密码锁，点亮早于欧洲 500 年的杨辉三角！',
      codexId: 'codex-yanghui',
      levels: [
        {
          id: 'xb3-ch6-1',
          code: '6.1–6.2',
          title: '排列组合密码锁',
          kpi: '两个计数原理 · 排列 Aₙᵐ 与组合 Cₙᵐ',
          desc: '看清“有序用排列，无序用组合”，破解星舰密码与编队方案！',
          steps: [
            {
              engine: 'yanghui_triangle',
              stageLabel: '杨辉三角与组合数能量塔（6.2 组合数）',
              story: '从 5 名精锐领航员中选出 2 名组成搭档（不区分职位顺序），共有多少种组合方案？',
              tag: '无序选人 · 组合数',
              question: '计算组合数 C₅²（从 5 人中选 2 人组成搭档，不计顺序）= ?',
              type: 'number',
              params: { n: 5, highlightK: 2 },
              answer: 10,
              tolerance: 0.01,
              hint: 'C₅² = (5 × 4) / (2 × 1) = 10，也可以直接在左侧杨辉三角第 5 行找到！',
              explain: 'C₅² = 10！牢记区别：选正副队长（有顺序）用排列 A₅² = 20；选 2 名代表（无顺序）用组合 C₅² = 10！'
            },
            {
              engine: 'yanghui_triangle',
              stageLabel: '全排列密码校验（6.2.2 排列数）',
              story: '用数字 1, 2, 3, 4 排成没有重复数字的四位密码，一共有多少种？',
              tag: '有序排列 · 阶乘',
              question: '用 1, 2, 3, 4 四个数字排成没有重复数字的四位数，共有多少个（即 A₄⁴ = 4!）？',
              type: 'number',
              params: { n: 4, highlightK: 2 },
              answer: 24,
              tolerance: 0.01,
              hint: '4! = 4 × 3 × 2 × 1。',
              explain: '24 个！Aₙⁿ = n!，且教材规定 0! = 1。'
            }
          ]
        },
        {
          id: 'xb3-ch6-2',
          code: '6.3',
          title: '杨辉三角与二项式定理',
          kpi: '二项展开式通项 · 二项式系数和 2ⁿ',
          desc: '拖动滑块展开杨辉三角，用赋值法秒杀二项式系数之和！',
          steps: [
            {
              engine: 'yanghui_triangle',
              stageLabel: '交互杨辉三角金字塔（教材 P39 数学探究）',
              story: '拖动阶数 n 滑块到 n = 6，观察第 6 行二项式系数 1, 6, 15, 20, 15, 6, 1 的完美对称与最大值！',
              tag: '交互探究 · 杨辉三角',
              question: '拖动滑块展开杨辉三角至 <strong>n = 6</strong> 行，观察 (a+b)⁶ 展开式的中间最大二项式系数 C₆³ = 20！',
              type: 'sliders',
              params: { targetN: 6 },
              sliders: [{ key: 'n', label: '杨辉三角行数 n', min: 2, max: 7, step: 1, value: 3 }],
              hint: '将滑块调到 n = 6，第 6 行数字之和恰好等于 2⁶ = 64！',
              check: (val) => val.n === 6,
              explain: '杨辉三角第 6 行已点亮！每一行两腰都是 1，中间每个数等于肩上两数之和（Cₙʳ = Cₙ₋₁ʳ⁻¹ + Cₙ₋₁ʳ），行和为 2ⁿ！'
            }
          ]
        }
      ]
    },
    {
      id: 'xb3-ch7',
      bookId: 'xb3',
      num: '第七章',
      title: '高斯钟形塔',
      mathName: '随机变量及其分布',
      icon: '🔔',
      color: '#14b8a6',
      desc: '破解贝叶斯三门问题、秒算二项分布期望方差，亲手操控高斯正态分布钟形曲线！',
      codexId: 'codex-bayes',
      levels: [
        {
          id: 'xb3-ch7-1',
          code: '7.1–7.4',
          title: '贝叶斯决策与二项分布',
          kpi: '条件概率/三门问题 · 二项分布 E(X)=np, D(X)=np(1-p)',
          desc: '用教材 P54 著名的“三门问题”与二项分布期望公式制胜概率决策！',
          steps: [
            {
              engine: 'normal_bell',
              stageLabel: '贝叶斯人工智能决策台（教材 P54 三门问题）',
              story: '3 个箱子只有 1 个有奖品。你选了 1 号箱后，主持人打开了空的 3 号箱并问你：换不换 2 号箱？',
              tag: '教材经典 · 贝叶斯后验',
              question: '在教材 P54 “三门抽奖”问题中，主持人打开 3 号空箱后，改选 2 号箱的中奖概率变为（　）',
              type: 'choice',
              params: { mu: 0, sigma: 1 },
              options: ['2/3（应该改选！）', '1/2（换不换一样）', '1/3（不必换）', '3/4'],
              answer: 0,
              hint: '初始选 1 号中奖率 1/3、没中奖率 2/3；只要初始没选对（概率 2/3），换箱必中！',
              explain: '选 A（2/3）！主持人开空箱提供了新信息，用贝叶斯公式更新后验概率，换箱胜率直接翻倍！'
            },
            {
              engine: 'normal_bell',
              stageLabel: '二项分布数字特征（7.4.1 二项分布）',
              story: '星舰主炮每次命中率 p = 0.8，连续独立齐射 n = 10 发（X ~ B(10, 0.8)），求命中次数的数学期望 E(X)！',
              tag: '高频秒杀 · 二项分布期望',
              question: '已知随机变量 X ~ B(10, 0.8)，则数学期望 E(X) = ?',
              type: 'number',
              params: { mu: 0, sigma: 1 },
              answer: 8,
              tolerance: 0.01,
              hint: '若 X ~ B(n, p)，则 E(X) = np，D(X) = np(1 - p)！',
              explain: 'E(X) = 10 × 0.8 = 8！方差 D(X) = 10 × 0.8 × 0.2 = 1.6！'
            }
          ]
        },
        {
          id: 'xb3-ch7-2',
          code: '7.5',
          title: '正态钟形曲线与 3σ 原则',
          kpi: '正态曲线对称轴 μ · 胖瘦 σ · 3σ 原则',
          desc: '拖动 μ 和 σ 亲手雕塑高斯钟形曲线，牢记 68.27% / 95.45% / 99.73%！',
          steps: [
            {
              engine: 'normal_bell',
              stageLabel: '正态分布钟形雕塑仪（7.5 正态分布）',
              story: '拖动均值 μ（左右平移）与标准差 σ（瘦高/矮胖），把钟形曲线校准到标准正态分布 N(0, 1)！',
              tag: '交互操控 · 标准正态分布',
              question: '拖动滑块将正态分布 N(μ, σ²) 校准为<strong>标准正态分布 N(0, 1)</strong>（即 μ = 0，σ = 1）。',
              type: 'sliders',
              params: { targetMu: 0, targetSigma: 1 },
              sliders: [
                { key: 'mu', label: '均值 μ（对称轴）', min: -2, max: 2, step: 0.5, value: 1.5 },
                { key: 'sigma', label: '标准差 σ（离散度）', min: 0.5, max: 2, step: 0.5, value: 2 }
              ],
              hint: 'μ 调到 0，σ 调到 1，观察曲线变得对称居中且峰值约 0.4！',
              check: (val) => val.mu === 0 && val.sigma === 1,
              explain: '校准完成！σ 越小曲线越“瘦高”（数据越集中），且 P(μ-σ ≤ X ≤ μ+σ) ≈ 0.6827！'
            },
            {
              engine: 'normal_bell',
              stageLabel: '正态对称概率计算',
              story: '全年级数学成绩服从正态分布 N(100, 10²)，若 90 分以下占 16%，那 110 分以上占多少？',
              tag: '对称秒杀 · 正态概率',
              question: '已知 X ~ N(100, 10²)，且 P(X < 90) = 0.16，则 P(90 ≤ X ≤ 110) = ?',
              type: 'number',
              params: { mu: 0, sigma: 1 },
              answer: 0.68,
              tolerance: 0.01,
              hint: '曲线关于 μ = 100 对称，所以 P(X > 110) = P(X < 90) = 0.16，中间部分 = 1 - 2×0.16！',
              explain: '1 - 0.16 - 0.16 = 0.68！画草图用对称性是正态分布第一解题法宝！'
            }
          ]
        }
      ]
    },
    {
      id: 'xb3-ch8',
      bookId: 'xb3',
      num: '第八章',
      title: '数据先知局',
      mathName: '成对数据的统计分析',
      icon: '🔮',
      color: '#06b6d4',
      desc: '用最小二乘法穿透散点迷雾预测未来，用卡方 χ² 独立性检验科学判别关联性！',
      codexId: 'codex-galton',
      levels: [
        {
          id: 'xb3-ch8-1',
          code: '8.1–8.2',
          title: '最小二乘回归预测舱',
          kpi: '相关系数 r · 经验回归直线必过样本中心点',
          desc: '观察散点图、拟合直线与残差线段，用样本中心点秒求截距！',
          steps: [
            {
              engine: 'regression_scatter',
              stageLabel: '最小二乘拟合仪（8.2 一元线性回归）',
              story: '经验回归直线 ŷ = b̂x + â 有一条神级铁律：它必定穿过样本中心点 (x̄, ȳ)！',
              tag: '必考铁律 · 样本中心点',
              question: '已知经验回归方程为 ŷ = 2x + â，且样本中心点为 (x̄, ȳ) = (3, 10)，则截距 â = ?',
              type: 'number',
              params: { mode: 'reg' },
              answer: 4,
              tolerance: 0.01,
              hint: '把 (3, 10) 直接代入 10 = 2×3 + â 即可！',
              explain: 'â = 10 - 6 = 4！记住回归方程 ŷ = 2x + 4 一定过样本中心点 (x̄, ȳ)！'
            },
            {
              engine: 'regression_scatter',
              stageLabel: '样本相关系数判断（8.1.2 相关系数 r）',
              story: '样本相关系数 r 的取值在 [-1, 1] 之间，|r| 越接近 1，散点越紧密贴在一条直线上！',
              tag: '概念必考 · 相关系数 r',
              question: '下列四个样本相关系数 r 中，表示两个变量<strong>线性相关程度最强</strong>的是（　）',
              type: 'choice',
              params: { mode: 'reg' },
              options: ['r = -0.96', 'r = 0.85', 'r = 0.24', 'r = -0.05'],
              answer: 0,
              hint: '看绝对值 |r| 的大小！负号只代表负相关，不代表相关性弱！',
              explain: '选 A（r = -0.96）！|-0.96| = 0.96 最接近 1，说明负线性相关程度极强！'
            }
          ]
        },
        {
          id: 'xb3-ch8-2',
          code: '8.3',
          title: '终局试炼：χ² 独立性检验',
          kpi: '2×2 列联表 · 卡方临界值 · 小概率反证思想',
          desc: '依据临界值表科学判断两个分类变量是否有关联，完成全五册大通关！',
          steps: [
            {
              engine: 'regression_scatter',
              stageLabel: '卡方独立性检验台（8.3.2 独立性检验）',
              story: '科研团队测算某新药疗效得到 χ² = 8.52，对照教材临界值表（α=0.01 临界值 6.635），该怎么下结论？',
              tag: '终极试炼 · 独立性检验',
              question: '依据小概率值 α = 0.01（临界值 x₀.₀₁ = 6.635）的独立性检验，算得 <strong>χ² = 8.52 > 6.635</strong>，则结论为（　）',
              type: 'choice',
              params: { mode: 'chi2' },
              options: [
                '推断零假设 H₀ 不成立，认为两变量有关联，犯错概率不超过 0.01',
                '可以 100% 绝对确定两变量有关联',
                '没有充分证据推断两变量有关联',
                '样本容量太小无法检验'
              ],
              answer: 0,
              hint: 'χ² ≥ x_α 时拒绝零假设 H₀，且统计学推断永远伴随不超过 α 的犯错风险！',
              explain: '选 A！🎉 恭喜通关第五星系「选择性必修第三册」！你已站在高中数学全五册之巅！'
            }
          ]
        }
      ]
    }
  ],
  codex: [
    {
      id: 'codex-yanghui',
      chapterId: 'xb3-ch6',
      title: '杨辉三角（贾宪三角）：领先欧洲五百年',
      ref: '人教A版 选择性必修第三册 P39 数学探究',
      content: '中国北宋数学家贾宪（约 11 世纪）创立、南宋杨辉在 1261 年《详解九章算法》中详载的“开方作法本源图”，比法国帕斯卡早了整整约 500 年！'
    },
    {
      id: 'codex-bayes',
      chapterId: 'xb3-ch7',
      title: '贝叶斯公式与人工智能 AlphaGo',
      ref: '人教A版 选择性必修第三册 P53 阅读与思考',
      content: '贝叶斯方法通过不断吸收新信息将“先验概率”更新为“后验概率”，正是这种自我校正的推理机制，成为现代机器学习与人工智能决策的重要基石。'
    },
    {
      id: 'codex-galton',
      chapterId: 'xb3-ch8',
      title: '高尔顿与“回归”的由来',
      ref: '人教A版 选择性必修第三册 P122 阅读与思考',
      content: '1885 年英国科学家高尔顿研究 205 对夫妇与 928 名子女身高，发现高个父母的子女平均身高会向人群平均值“回归”，由此正式命名了统计学最重要的工具——回归分析！'
    }
  ],
  formulas: [
    {
      chapter: '选必三 · 计数、随机变量与成对统计（第6–8章）',
      items: [
        { name: '排列与组合', expr: 'Aₙᵐ = n!/(n-m)!；Cₙᵐ = n!/[m!(n-m)!]；二项式系数和 = 2ⁿ' },
        { name: '条件概率与二项分布', expr: 'P(B|A)=P(AB)/P(A)；X~B(n,p) ⇒ E(X)=np, D(X)=np(1-p)' },
        { name: '正态分布 3σ 原则', expr: 'μ±σ: 68.27%；μ±2σ: 95.45%；μ±3σ: 99.73%' },
        { name: '线性回归与卡方', expr: 'ŷ=b̂x+â 必过 (x̄, ȳ)；χ² = n(ad-bc)² / [(a+b)(c+d)(a+c)(b+d)]' }
      ]
    }
  ]
};
