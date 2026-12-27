/* =========================================================
   星系一：人教A版高中数学 必修第一册（第 1–5 章 · 10 关）
   ========================================================= */
window.BOOK_B1 = {
  id: 'b1',
  name: '必修第一册',
  galaxy: '第一星系 · 起源星云',
  color: '#38bdf8',
  icon: '📘',
  desc: '集合逻辑、不等式、函数家族与三角波动——高中数学的基石引擎。',
  chapters: [
    {
      id: 'b1-ch1',
      bookId: 'b1',
      num: '第一章',
      title: '逻辑矩阵',
      mathName: '集合与常用逻辑用语',
      icon: '⭕',
      color: '#38bdf8',
      desc: '用韦恩图精准切割集合交并补，用充要条件与量词否定筑牢逻辑防线。',
      codexId: 'codex-cantor',
      levels: [
        {
          id: 'b1-ch1-1',
          code: '1.1–1.3',
          title: '韦恩星环：集合交并补',
          kpi: '集合运算 · 子集个数 2ⁿ',
          desc: '在交互式韦恩图中锁定交集、并集与补集区域。',
          steps: [
            {
              engine: 'venn_logic',
              stageLabel: '韦恩图集合扫描仪（1.3 集合的基本运算）',
              story: '空间站雷达扫到两个星群 A={1,2,3,4} 和 B={3,4,5,6}，快定位它们的公共交集区域！',
              tag: '集合运算 · 交集',
              question: '已知集合 A = {1, 2, 3, 4}，B = {3, 4, 5, 6}，则 A ∩ B =（　）',
              type: 'choice',
              params: { op: 'inter', A: '1,2,3,4', B: '3,4,5,6' },
              options: ['{3, 4}', '{1, 2, 3, 4, 5, 6}', '{1, 2}', '{5, 6}'],
              answer: 0,
              hint: '交集 A ∩ B 是同时属于 A 且属于 B 的公共元素！',
              explain: '选 A！3 和 4 同时出现在 A 和 B 中，所以 A ∩ B = {3, 4}。'
            },
            {
              engine: 'venn_logic',
              stageLabel: '子集能量舱（1.2 集合间的基本关系）',
              story: '一个含 n 个元素的集合有多少个子集？记住每个元素都有“选”或“不选”2 种状态！',
              tag: '高频必考 · 子集个数',
              question: '集合 M = {a, b, c} 共有 3 个元素，则 M 的<strong>真子集</strong>个数为：',
              type: 'number',
              params: { op: 'subset', A: 'a,b,c', B: '' },
              answer: 7,
              tolerance: 0.01,
              hint: '子集总数是 2³ = 8 个，真子集要减去集合自身 1 个！',
              explain: '2³ - 1 = 7 个真子集！牢记：n 元集合子集 2ⁿ 个，真子集 2ⁿ - 1 个，非空真子集 2ⁿ - 2 个。'
            }
          ]
        },
        {
          id: 'b1-ch1-2',
          code: '1.4–1.5',
          title: '充要闸门与量词反转',
          kpi: '充分必要条件 · 全称/存在量词否定',
          desc: '分辨谁推谁、小范围推大范围，一键翻转全称与存在命题！',
          steps: [
            {
              engine: 'venn_logic',
              stageLabel: '逻辑蕴含雷达（1.4 充分条件与必要条件）',
              story: '看左侧包含图：集合 P={x|x>3} 完全装在 Q={x|x>1} 里面，小范围可以推出大范围！',
              tag: '逻辑推理 · 充要条件',
              question: '“x > 3” 是 “x > 1” 的（　）',
              type: 'choice',
              params: { op: 'imply', A: 'x>3', B: 'x>1' },
              options: ['充分不必要条件', '必要不充分条件', '充要条件', '既不充分也不必要条件'],
              answer: 0,
              hint: 'x>3 ⇒ x>1 成立（充分），但 x>1 不能推出 x>3（不必要）。',
              explain: '选 A！口诀：“小范围推大范围”，前小后大就是充分不必要条件！'
            },
            {
              engine: 'venn_logic',
              stageLabel: '量词否定转换器（1.5 全称与存在量词）',
              story: '对全称命题取否定时，记住两步走：改量词（∀变∃），否结论！',
              tag: '高频考点 · 命题否定',
              question: '命题 “∀x ∈ R，x² + 1 > 0” 的否定是（　）',
              type: 'choice',
              params: { op: 'neg', A: '∀x∈R', B: '∃x∈R' },
              options: [
                '∃x ∈ R，x² + 1 ≤ 0',
                '∀x ∈ R，x² + 1 ≤ 0',
                '∃x ∈ R，x² + 1 < 0',
                '∃x ∈ R，x² + 1 > 0'
              ],
              answer: 0,
              hint: '∀ 改为 ∃，“>” 的否定是 “≤”！',
              explain: '选 A！全称命题的否定是特称（存在）命题，且结论 “> 0” 否定为 “≤ 0”。'
            }
          ]
        }
      ]
    },
    {
      id: 'b1-ch2',
      bookId: 'b1',
      num: '第二章',
      title: '天平圣域',
      mathName: '一元二次函数、方程和不等式',
      icon: '⚖️',
      color: '#60a5fa',
      desc: '驾驭基本不等式“一正二定三相等”，用抛物线秒解一元二次不等式。',
      codexId: 'codex-zhao',
      levels: [
        {
          id: 'b1-ch2-1',
          code: '2.2',
          title: '赵爽弦图与基本不等式',
          kpi: '基本不等式 (a+b)/2 ≥ √(ab) · 求最值',
          desc: '拖动滑块体验“积定和最小”，找出能源消耗的最低谷！',
          steps: [
            {
              engine: 'ineq_parabola',
              stageLabel: '基本不等式寻优仪（2.2 基本不等式）',
              story: '飞船能耗函数 y = x + 9/x (x > 0)。拖动滑块寻找使能耗最低的 x 值，注意何时取等号！',
              tag: '交互寻优 · 积定和最小',
              question: '已知 x > 0，拖动滑块调节 x，使 y = x + 9/x 取得<strong>最小值</strong>（提示：当 x = 9/x 时取等）。',
              type: 'sliders',
              params: { mode: 'amgm', k: 9 },
              sliders: [{ key: 'x', label: '正数 x', min: 1, max: 9, step: 1, value: 1 }],
              hint: 'x + 9/x ≥ 2√(x · 9/x) = 6，当且仅当 x = 9/x 即 x = 3 时取等号！',
              check: (val) => val.x === 3,
              explain: '精准寻优！x = 3 时最小值 y = 6。牢记基本不等式三字诀：一正、二定、三相等！'
            },
            {
              engine: 'ineq_parabola',
              stageLabel: '和定积最大测算',
              story: '用总长 16 米的激光护栏围一个矩形能量池，怎么围面积最大？',
              tag: '实战最值 · 和定积最大',
              question: '已知正数 a, b 满足 a + b = 8，则乘积 ab 的最大值为：',
              type: 'number',
              params: { mode: 'amgm', k: 9, x: 3 },
              answer: 16,
              tolerance: 0.01,
              hint: 'ab ≤ ((a+b)/2)² = 4² = 16，当 a = b = 4 时取等。',
              explain: '最大值 16！周长一定时，正方形的面积最大！'
            }
          ]
        },
        {
          id: 'b1-ch2-2',
          code: '2.3',
          title: '抛物线解集雷达',
          kpi: '一元二次不等式 · 三个二次关系',
          desc: '观察抛物线与 x 轴的两个交点，一眼读出不等式解集！',
          steps: [
            {
              engine: 'ineq_parabola',
              stageLabel: '二次函数解集雷达（2.3 一元二次不等式）',
              story: '画布已绘出 y = x² - 5x + 6，它与 x 轴交于 2 和 3。小于 0 的部分在 x 轴下方！',
              tag: '数形结合 · 解不等式',
              question: '观察抛物线 y = x² - 5x + 6，不等式 x² - 5x + 6 < 0 的解集是（　）',
              type: 'choice',
              params: { mode: 'quad', a: 1, b: -5, c: 6 },
              options: ['{x | 2 < x < 3}', '{x | x < 2 或 x > 3}', '{x | 2 ≤ x ≤ 3}', '{x | -3 < x < -2}'],
              answer: 0,
              hint: '开口向上，小于 0 取两根之间！',
              explain: '选 A！因式分解 (x-2)(x-3) < 0，开口向上小于取中间，即 (2, 3)！'
            },
            {
              engine: 'ineq_parabola',
              stageLabel: '恒成立护盾判定',
              story: '要让抛物线 y = x² - 4x + m 永远悬浮在 x 轴上方（恒大于 0），判别式 Δ 必须满足什么？',
              tag: '高频综合 · 恒成立',
              question: '若不等式 x² - 4x + m > 0 对一切实数 x 恒成立，则实数 m 的取值范围是（　）',
              type: 'choice',
              params: { mode: 'quad', a: 1, b: -4, c: 5 },
              options: ['m > 4', 'm ≥ 4', 'm < 4', 'm > 0'],
              answer: 0,
              hint: '开口向上且恒大于 0 ⇔ 抛物线与 x 轴无交点 ⇔ Δ = (-4)² - 4m < 0。',
              explain: '选 A（m > 4）！Δ = 16 - 4m < 0 解得 m > 4。'
            }
          ]
        }
      ]
    },
    {
      id: 'b1-ch3',
      bookId: 'b1',
      num: '第三章',
      title: '函数工坊',
      mathName: '函数的概念与性质',
      icon: '📈',
      color: '#818cf8',
      desc: '洞悉定义域、单调性与奇偶对称，把抽象函数变成看得见的动态曲线！',
      codexId: 'codex-function',
      levels: [
        {
          id: 'b1-ch3-1',
          code: '3.1–3.2',
          title: '定义域与奇偶镜像',
          kpi: '定义域 · 奇函数/偶函数对称性',
          desc: '辨别轴对称与中心对称，用奇偶性秒求函数值！',
          steps: [
            {
              engine: 'func_explorer',
              stageLabel: '奇偶对称观测仪（3.2.2 奇偶性）',
              story: '偶函数图像关于 y 轴对称，奇函数图像关于原点中心对称！看看奇函数在原点处的秘密！',
              tag: '核心性质 · 奇偶性',
              question: '已知 f(x) 是定义在 R 上的<strong>奇函数</strong>，且 f(2) = 5，则 f(-2) + f(0) = ?',
              type: 'number',
              params: { mode: 'odd' },
              answer: -5,
              tolerance: 0.01,
              hint: '奇函数满足 f(-x) = -f(x)，且定义在 R 上必有 f(0) = 0！',
              explain: 'f(-2) = -f(2) = -5，f(0) = 0，故 f(-2) + f(0) = -5！'
            },
            {
              engine: 'func_explorer',
              stageLabel: '定义域安检门（3.1 函数的概念）',
              story: '偶次根号下非负，分母不为 0！帮飞船滤出合法输入范围！',
              tag: '基础必拿 · 定义域',
              question: '函数 f(x) = √(x - 1) + 1/(x - 2) 的定义域是（　）',
              type: 'choice',
              params: { mode: 'even' },
              options: ['[1, 2) ∪ (2, +∞)', '[1, +∞)', '(1, 2) ∪ (2, +∞)', '(2, +∞)'],
              answer: 0,
              hint: '同时满足 x - 1 ≥ 0 且 x - 2 ≠ 0。',
              explain: '选 A！x ≥ 1 且 x ≠ 2，写成区间就是 [1, 2) ∪ (2, +∞)。'
            }
          ]
        },
        {
          id: 'b1-ch3-2',
          code: '3.2–3.3',
          title: '单调性与幂函数族',
          kpi: '单调性 · 幂函数 y=xᵅ',
          desc: '掌握增减性比较大小，认识第一象限幂函数的定点 (1, 1)！',
          steps: [
            {
              engine: 'func_explorer',
              stageLabel: '幂函数星族图（3.3 幂函数）',
              story: '无论幂指数 α 取什么实数，幂函数 y = xᵅ 在第一象限的图像永远穿过同一个恒星坐标！',
              tag: '定点性质 · 幂函数',
              question: '所有幂函数 y = xᵅ 的图像在第一象限都必定经过的定点是（　）',
              type: 'choice',
              params: { mode: 'power' },
              options: ['(1, 1)', '(0, 1)', '(1, 0)', '(0, 0)'],
              answer: 0,
              hint: '把 x = 1 代入 y = 1ᵅ，结果永远是多少？',
              explain: '选 A（1, 1）！因为 1 的任何实数次幂都等于 1！'
            }
          ]
        }
      ]
    },
    {
      id: 'b1-ch4',
      bookId: 'b1',
      num: '第四章',
      title: '指对双星',
      mathName: '指数函数与对数函数',
      icon: '🔭',
      color: '#c084fc',
      desc: '见证指数爆炸与对数压缩的镜像反函数之美，用二分法精准锁定函数零点！',
      codexId: 'codex-napier',
      levels: [
        {
          id: 'b1-ch4-1',
          code: '4.1–4.4',
          title: '指对镜像：运算与反函数',
          kpi: '指对互化 · 反函数对称 · 比较大小',
          desc: '观察 y=2ˣ 与 y=log₂x 关于直线 y=x 完美对称！',
          steps: [
            {
              engine: 'func_explorer',
              stageLabel: '指对双星镜像仪（4.3–4.4 对数与反函数）',
              story: '对数发明者纳皮尔把乘除化为加减！用对数运算法则秒算下面这组星际信号！',
              tag: '核心运算 · 对数法则',
              question: '计算对数式：log₂4 + log₂8 - lg10 = ?',
              type: 'number',
              params: { mode: 'explog' },
              answer: 4,
              tolerance: 0.01,
              hint: 'log₂4 = 2，log₂8 = 3，lg10 = 1。',
              explain: '2 + 3 - 1 = 4！记住 logₐ(MN) = logₐM + logₐN，底数与真数相同时对数为 1。'
            },
            {
              engine: 'func_explorer',
              stageLabel: '反函数对称轴检验',
              story: '观察左侧青色曲线 y=2ˣ 与紫色曲线 y=log₂x，它们关于哪条金色虚线对称？',
              tag: '图像直觉 · 反函数',
              question: '指数函数 y = aˣ 与对数函数 y = logₐx（a>0, a≠1）互为反函数，它们的图像关于直线（　）对称',
              type: 'choice',
              params: { mode: 'explog' },
              options: ['y = x', 'y = -x', 'x 轴', 'y 轴'],
              answer: 0,
              hint: '反函数交换了 x 和 y 的位置，点 (x, y) 变成 (y, x)！',
              explain: '选 A（y = x）！交换横纵坐标就是关于直线 y = x 对称！'
            }
          ]
        },
        {
          id: 'b1-ch4-2',
          code: '4.5',
          title: '零点猎手：存在定理与二分法',
          kpi: '零点存在定理 · 二分法求近似解',
          desc: '只要连续曲线在区间两端异号，中间必藏零点！',
          steps: [
            {
              engine: 'func_explorer',
              stageLabel: '零点存在探测仪（4.5.1 函数零点）',
              story: '雷达检测到连续函数 f(x) = ln x + 2x - 6 在整数点上的正负号变化，零点藏在哪个区间？',
              tag: '高频必考 · 零点区间',
              question: '函数 f(x) = ln x + 2x - 6 的零点所在的区间是（　）',
              type: 'choice',
              params: { mode: 'zero' },
              options: ['(2, 3)', '(1, 2)', '(3, 4)', '(0, 1)'],
              answer: 0,
              hint: '算端点符号：f(2) = ln2 - 2 < 0（因为 ln2≈0.69），f(3) = ln3 > 0！',
              explain: '选 A（2, 3）！因为 f(2)·f(3) < 0 且函数连续单调递增，唯一零点必在 (2, 3) 内！'
            }
          ]
        }
      ]
    },
    {
      id: 'b1-ch5',
      bookId: 'b1',
      num: '第五章',
      title: '波动星海',
      mathName: '三角函数',
      icon: '🌊',
      color: '#2dd4bf',
      desc: '亲自调谐振幅 A、频率 ω 与相位 φ，让星舰通讯波与宇宙脉冲完美共振！',
      codexId: 'codex-trig',
      levels: [
        {
          id: 'b1-ch5-1',
          code: '5.1–5.4',
          title: '波形调谐器：A·sin(ωx+φ)',
          kpi: '振幅 A · 周期 T=2π/ω · 图像变换',
          desc: '拖动滑块亲手把正弦波调谐到与目标脉冲完全重合！',
          steps: [
            {
              engine: 'trig_wave',
              stageLabel: '星际正弦波调谐器（5.6 y=Asin(ωx+φ)）',
              story: '收到目标星际脉冲 y = 2sin(2x)！拖动振幅 A 与频率 ω 滑块，让你的青色波形与金色目标波完全重合！',
              tag: '交互调谐 · 振幅与周期',
              question: '调节振幅 A 与角频率 ω，使发射波 y = A·sin(ωx) 与目标波 <strong>y = 2sin(2x)</strong> 完全重合（此时周期 T = π）。',
              type: 'sliders',
              params: { targetA: 2, targetW: 2 },
              sliders: [
                { key: 'A', label: '振幅 A', min: 1, max: 3, step: 0.5, value: 1 },
                { key: 'w', label: '角频率 ω', min: 1, max: 3, step: 0.5, value: 1 }
              ],
              hint: '把振幅 A 调到 2，角频率 ω 调到 2，周期 T = 2π/2 = π！',
              check: (val) => val.A === 2 && val.w === 2,
              explain: '波形完全锁定！振幅 A 决定纵向伸缩，ω 决定最小正周期 T = 2π/|ω|！'
            },
            {
              engine: 'trig_wave',
              stageLabel: '同角三角与诱导校验（5.2–5.3）',
              story: '已知 α 在第二象限，sinα = 3/5，快算出 cosα 校准星舰航向！',
              tag: '基础必拿 · 同角三角关系',
              question: '已知 α 是第二象限角，且 sinα = 3/5，则 cosα =（　）',
              type: 'choice',
              params: { targetA: 2, targetW: 2, A: 2, w: 2 },
              options: ['-4/5', '4/5', '-3/4', '3/4'],
              answer: 0,
              hint: 'sin²α + cos²α = 1，且第二象限余弦值为负！',
              explain: '选 A（-4/5）！千万别忘“一全正、二正弦、三正切、四余弦”符号口诀！'
            }
          ]
        },
        {
          id: 'b1-ch5-2',
          code: '5.5',
          title: '三角恒等变换实战',
          kpi: '两角和差 · 二倍角公式 · 辅助角',
          desc: '掌握二倍角与辅助角公式，一招化简三角函数求最值！',
          steps: [
            {
              engine: 'trig_wave',
              stageLabel: '二倍角能量倍增器（5.5.1 二倍角公式）',
              story: '用二倍角公式 sin2α = 2sinαcosα 秒算特殊角三角值！',
              tag: '核心公式 · 二倍角',
              question: '计算 2·sin15°·cos15° 的值为（　）',
              type: 'choice',
              params: { targetA: 1, targetW: 2, A: 1, w: 2 },
              options: ['1/2', '√3/2', '√2/2', '1'],
              answer: 0,
              hint: '逆用二倍角公式：2sin15°cos15° = sin(2×15°) = sin30°！',
              explain: '选 A（1/2）！逆用公式往往比正用更巧妙！恭喜通关第一星系「必修第一册」！'
            }
          ]
        }
      ]
    }
  ],
  codex: [
    {
      id: 'codex-cantor',
      chapterId: 'b1-ch1',
      title: '康托尔与集合论：无限也有大小之分',
      ref: '人教A版 必修第一册 第一章 阅读与思考',
      content: '19 世纪德国数学家康托尔创立了集合论，证明了自然数集与有理数集“一样多”，但实数集比自然数集“更庞大”。希尔伯特曾赞叹：“没有人能把我们从康托尔为我们创造的乐园中赶出去。”'
    },
    {
      id: 'codex-zhao',
      chapterId: 'b1-ch2',
      title: '赵爽弦图与基本不等式的几何灵魂',
      ref: '人教A版 必修第一册 第二章 探究与发现',
      content: '三国时期中国数学家赵爽用四个全等直角三角形拼成大正方形（弦图），外正方形面积 a²+b² 明显不小于四个直角三角形面积之和 2ab，一眼看穿重要不等式 a²+b² ≥ 2ab 的几何本质！'
    },
    {
      id: 'codex-function',
      chapterId: 'b1-ch3',
      title: '函数概念的三百年演进史',
      ref: '人教A版 必修第一册 第三章 阅读与思考',
      content: '从莱布尼茨提出“函数”一词、欧拉用解析式定义，到狄利克雷提出“任意对应关系”，再到现代集合映射定义，函数概念浓缩了人类抽象思维的巅峰进化。'
    },
    {
      id: 'codex-napier',
      chapterId: 'b1-ch4',
      title: '纳皮尔发明对数：让天文学家寿命倍增',
      ref: '人教A版 必修第一册 第四章 阅读与思考',
      content: '1614 年苏格兰数学家纳皮尔发明对数，把繁琐的多位数乘除变成了简单的加减运算。天文学家拉普拉斯盛赞：“对数的发明，通过减少工作量，使天文学家的寿命延长了一倍！”'
    },
    {
      id: 'codex-trig',
      chapterId: 'b1-ch5',
      title: '三角学与天文学：从弦表到弧度制',
      ref: '人教A版 必修第一册 第五章 阅读与思考',
      content: '三角函数诞生于古代天文学的星体测距，而欧拉大力推广的“弧度制”用弧长与半径之比度量角，使三角函数与实数集建立了一一对应，为微积分铺平了道路。'
    }
  ],
  formulas: [
    {
      chapter: '必修一 · 集合、逻辑与不等式（第1–2章）',
      items: [
        { name: '子集与真子集个数', expr: 'n 元集合：子集 2ⁿ 个，真子集 2ⁿ-1 个' },
        { name: '基本不等式', expr: 'a>0, b>0 时，(a+b)/2 ≥ √(ab)（当且仅当 a=b 取等）' },
        { name: '一元二次恒成立', expr: 'ax²+bx+c > 0 恒成立 ⇔ a > 0 且 Δ = b²-4ac < 0' }
      ]
    },
    {
      chapter: '必修一 · 函数、指对与三角（第3–5章）',
      items: [
        { name: '奇偶性特征', expr: '偶函数 f(-x)=f(x)（关于y轴对称）；奇函数 f(-x)=-f(x)（关于原点对称）' },
        { name: '对数核心运算', expr: 'logₐ(MN)=logₐM+logₐN；换底公式 logₐb = lnb / lna' },
        { name: '三角周期与二倍角', expr: 'T = 2π/|ω|；sin2α = 2sinαcosα；cos2α = cos²α - sin²α' }
      ]
    }
  ]
};
