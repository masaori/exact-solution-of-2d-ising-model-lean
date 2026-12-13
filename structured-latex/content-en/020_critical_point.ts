import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

const SRC = "structured-latex/content/020_critical_point.ts";

export default defineBlocks([
  {
    id: "heading_critical_point",
    kind: "heading",
    level: 2,
    origin: { path: SRC, ordinal: 1 },
    title: { tex: String.raw`\cosh,\sinh \text{: addition formulas, and estimates of the sine and of integrals containing it}` },
    labels: [],
  },

  {
    id: "critical_remark_real_analysis_facts_R3_R4",
    kind: "remark",
    title: { text: "Facts from real analysis brought in for the estimates of integrals ((R3), (R4), the rules for derivatives, the numerical value of pi)" },
    labels: ["remark_real_analysis_facts_R3_R4"],
    statement: [
      paragraph([
        "The claims on hyperbolic functions below, the estimates of the sine and the cosine (",
        ref("argument_minus_sine_nonnegative"),
        ", ",
        ref("cosine_quadratic_lower_bound"),
        ", ",
        ref("sine_cubic_lower_bound"),
        "), and ",
        ref("log_one_plus_at_most_argument"),
        ", ",
        ref("closed_form_log_integral"),
        ", ",
        ref("log_integral_two_sided_bounds"),
        ", ",
        ref("three_halves_power_integral_bound"),
        ", ",
        ref("sine_integral_two_sided"),
        " deal with derivatives and integrals of functions on intervals of real numbers, so we bring in the following facts from outside. (R3)(R4) and the rules for derivatives are general facts of real analysis, while the derivatives of the sine and the cosine and the numerical estimate of pi are claims about the sine, the cosine, and pi of this paper. The numerical estimate of pi is used by ",
        ref("pi_squared_numerical_bounds"),
        " and ",
        ref("second_derivative_log_divergence"),
        ".",
      ]),
      list([
        [
          "(R3) **Linearity and monotonicity of the integral**: for continuous functions ",
          math(String.raw`g,h`),
          " on ",
          math(String.raw`[a,b]`),
          " and ",
          math(String.raw`\lambda,\nu \in \mathbb{R}`),
          ", ",
          math(String.raw`\int_a^b(\lambda g + \nu h) = \lambda\int_a^b g + \nu\int_a^b h`),
          ", and if ",
          math(String.raw`g \leq h`),
          " (at each point), then ",
          math(String.raw`\int_a^b g \leq \int_a^b h`),
          ".",
        ],
        [
          "(R4) **Fundamental theorem of calculus**: if ",
          math(String.raw`F`),
          " is differentiable on ",
          math(String.raw`[a,b]`),
          " and ",
          math(String.raw`F' = g`),
          " is continuous, then ",
          math(String.raw`\int_a^b g(t)\,dt = F(b)-F(a)`),
          ".",
        ],
        [
          "**Rules for derivatives**: the real exp of ",
          ref("def_scalar_exp"),
          " is differentiable on ",
          math(String.raw`\mathbb{R}`),
          " with ",
          math(String.raw`\exp' = \exp`),
          ". ",
          math(String.raw`\log`),
          " of ",
          ref("def_real_logarithm_positive"),
          " is differentiable on ",
          math(String.raw`\mathbb{R}_{>0}`),
          " with ",
          math(String.raw`\log'(w) = \tfrac1w`),
          ". The square root of ",
          ref("definition_of_sqrt_r_positive"),
          " is differentiable on ",
          math(String.raw`\mathbb{R}_{>0}`),
          " with ",
          math(String.raw`(\sqrt{\ })'(w) = \tfrac{1}{2\sqrt w}`),
          ". Constant functions and the identity function ",
          math(String.raw`u \mapsto u`),
          " are differentiable, with derivatives ",
          math(String.raw`0`),
          " and ",
          math(String.raw`1`),
          ", respectively. Sums, constant multiples, products, quotients (where the denominator is not 0), and compositions of differentiable functions are differentiable, and their derivatives are given by the rules for derivatives of sums, constant multiples, products, quotients, and compositions. A differentiable function is continuous.",
        ],
        [
          "**Derivatives of the sine and the cosine** (claims about the sine and the cosine of this paper, not proved in this paper): ",
          math(String.raw`\sin`),
          " of ",
          ref("def_sin"),
          " (the inverse function of ",
          math(String.raw`\arcsin`),
          " defined by the arc length of ",
          ref("def_arcsin"),
          ") and ",
          math(String.raw`\cos`),
          " of ",
          ref("def_cos"),
          " are differentiable on ",
          math(String.raw`[-\pi/2,\pi/2]`),
          " (with one-sided derivatives at the endpoints), and ",
          math(String.raw`\sin' = \cos`),
          ", ",
          math(String.raw`\cos' = -\sin`),
          ". This presupposes that ",
          math(String.raw`\sin`),
          " and ",
          math(String.raw`\cos`),
          " of this paper agree with the sine and the cosine defined by arc length as treated in Saito's Calculus (the reference cited by ",
          ref("def_arc_length"),
          " and ",
          ref("arcsin_is_bijection"),
          ").",
        ],
        [
          "**Numerical estimate of pi** (a claim about ",
          math(String.raw`\pi`),
          " of this paper, not proved in this paper): for ",
          math(String.raw`\pi \in \mathbb{R}`),
          " brought in from Saito's Calculus by ",
          ref("arcsin_is_bijection"),
          " (the real number with ",
          math(String.raw`\arcsin(1) = \pi/2`),
          " by ",
          ref("arcsin_of_one_is_half_pi"),
          ", that is, twice the length of the arc of the unit circle from ",
          math(String.raw`(1,0)`),
          " to ",
          math(String.raw`(0,1)`),
          "), ",
          math(String.raw`3.141592 \leq \pi \leq 3.141593`),
          ".",
        ],
      ]),
      paragraph(["Which fact is used in which steps is as follows."]),
      list([
        [
          "(R3) is used in ",
          ref("sinh_at_least_argument"),
          ", ",
          ref("sinh_at_most_argument_times_cosh"),
          ", ",
          ref("argument_minus_sine_nonnegative"),
          ", ",
          ref("cosine_quadratic_lower_bound"),
          ", ",
          ref("sine_cubic_lower_bound"),
          ", ",
          ref("log_one_plus_at_most_argument"),
          ", and ",
          ref("sine_integral_two_sided"),
          ", in the steps that lift pointwise estimates of integrands to integrals and in the steps that add integrals.",
        ],
        [
          "(R4) is used in ",
          ref("sinh_at_least_argument"),
          ", ",
          ref("sinh_at_most_argument_times_cosh"),
          ", ",
          ref("argument_minus_sine_nonnegative"),
          ", ",
          ref("cosine_quadratic_lower_bound"),
          ", ",
          ref("sine_cubic_lower_bound"),
          ", ",
          ref("log_one_plus_at_most_argument"),
          ", ",
          ref("closed_form_log_integral"),
          ", ",
          ref("three_halves_power_integral_bound"),
          ", and ",
          ref("sine_integral_two_sided"),
          ", in the steps that compute the integral of a function whose derivative is known.",
        ],
        [
          "The rules for derivatives are used in ",
          ref("sinh_derivative"),
          ", ",
          ref("cosh_derivative"),
          ", ",
          ref("arcsinh_derivative"),
          ", ",
          ref("sinh_at_least_argument"),
          ", ",
          ref("sinh_at_most_argument_times_cosh"),
          ", ",
          ref("argument_minus_sine_nonnegative"),
          ", ",
          ref("cosine_quadratic_lower_bound"),
          ", ",
          ref("sine_cubic_lower_bound"),
          ", ",
          ref("log_one_plus_at_most_argument"),
          ", ",
          ref("closed_form_log_integral"),
          ", ",
          ref("three_halves_power_integral_bound"),
          ", and ",
          ref("sine_integral_two_sided"),
          ", in the steps that compute the derivatives passed to (R4) and in the steps that state the continuity of integrands. The derivatives of the sine and the cosine are used, among these, in ",
          ref("argument_minus_sine_nonnegative"),
          ", ",
          ref("cosine_quadratic_lower_bound"),
          ", ",
          ref("sine_cubic_lower_bound"),
          ", and ",
          ref("sine_integral_two_sided"),
          ".",
        ],
      ]),
      paragraph([
        "**No other analytic tools (improper integrals, uniform convergence, dominated convergence, real analyticity, the mean value theorem) are used.** ",
        "In particular, every integral appearing below is an integral of a continuous function on a bounded closed interval, and no improper integral appears.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-10-31: 章立ての組み直しで、臨界点の章の注記 remark_real_analysis_escape_chapter_E から、数学的道具立ての章に残った 4 項が使う (R3)(R4) の宣言を、その文面のまま分けて置いた。",
        "2026-11-02: elementary_sine_bounds を分けるときに、証明が使っていた sin・cos の導関数と、根拠なしで使っていた π の数値を、外部から持ち込む事実として足した。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 円周率の項の arcsin(1) = π/2 を、数学的道具立てに足した arcsin_of_one_is_half_pi の参照にした（π の正は数学的道具立てへ移した pi_is_positive が持つ）。円周率の数値の評価を使うブロックの一覧を、いま実際に使う pi_squared_numerical_bounds・second_derivative_log_divergence に直した（three_halves_power_integral_bound・sine_integral_two_sided・log_integral_two_sided_bounds は π > 0 だけを使い、それは pi_is_positive から引く）。",
      ],
    },
  },

  {
    id: "critical_claim_cosh_is_even",
    kind: "claim",
    title: { tex: String.raw`\cosh \text{ is an even function}` },
    labels: ["cosh_is_even"],
    lean: ["Ising2D.cosh_is_even"],
    statement: [
      paragraph(["For ", math(String.raw`x \in \mathbb{R}`), " of ", ref("def_cosh_sinh"), ","]),
      displayMath(String.raw`\cosh(-x) = \cosh x`),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\cosh`),
        " and ",
        math(String.raw`\sinh`),
        " are values of the real exp, that is, limits of partial sums.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\cosh(-x)
&= \frac{\exp(-x)+\exp(-(-x))}{2}
&&(\because\ \cosh\ \text{: definition; }\blkref{def_cosh_sinh})\\
&= \frac{\exp(-x)+\exp(x)}{2}
&&\bigl(\because\ \blkref{real_double_negation}\ (a \to x)\bigr)\\
&= \frac{\exp(x)+\exp(-x)}{2}
&&(\because\ \mathbb{R}\ \text{: commutativity of addition})\\
&= \cosh x
&&(\because\ \cosh\ \text{: definition; }\blkref{def_cosh_sinh})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (1) の証明が「cosh(-y) = cosh y は定義から直ちに従う」と書いて省いていた等式を、独立の主張にした。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認）: 2 行目の根拠が式 −(−x) = x だけだったので、主張 real_double_negation（a → x）の参照にした。式は不変。",
      ],
    },
  },

  {
    id: "critical_claim_sinh_is_odd",
    kind: "claim",
    title: { tex: String.raw`\sinh \text{ is an odd function}` },
    labels: ["sinh_is_odd"],
    lean: ["Ising2D.sinh_is_odd"],
    statement: [
      paragraph(["For ", math(String.raw`x \in \mathbb{R}`), " of ", ref("def_cosh_sinh"), ","]),
      displayMath(String.raw`\sinh(-x) = -\sinh x`),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\cosh`),
        " and ",
        math(String.raw`\sinh`),
        " are values of the real exp, that is, limits of partial sums.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\sinh(-x)
&= \frac{\exp(-x)-\exp(-(-x))}{2}
&&(\because\ \sinh\ \text{: definition; }\blkref{def_cosh_sinh})\\
&= \frac{\exp(-x)-\exp(x)}{2}
&&\bigl(\because\ \blkref{real_double_negation}\ (a \to x)\bigr)\\
&= \frac{\exp(-x)+\left(-\exp(x)\right)}{2}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to \exp(-x),\ z \to \exp(x))\bigr)\\
&= \frac{\left(-\exp(x)\right)+\exp(-x)}{2}
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition}\ p + q = q + p\ (p \to \exp(-x),\ q \to -\exp(x))\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \frac{\left(-\exp(x)\right)+\left(-\left(-\exp(-x)\right)\right)}{2}
&&\bigl(\because\ \blkref{real_double_negation}\ (a \to \exp(-x))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \frac{-\left(\exp(x)+\left(-\exp(-x)\right)\right)}{2}
&&\bigl(\because\ \blkref{real_negation_of_sum_is_sum_of_negations}\ (x \to \exp(x),\ y \to -\exp(-x))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \frac{-\left(\exp(x)-\exp(-x)\right)}{2}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to \exp(x),\ z \to \exp(-x))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-\left(\exp(x)-\exp(-x)\right)\right)\cdot 2^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to -(\exp(x)-\exp(-x)),\ z \to 2)\text{; }2 \neq 0\ \text{by}\ \blkref{real_two_is_nonzero}\bigr)\\
&= -\left(\left(\exp(x)-\exp(-x)\right)\cdot 2^{-1}\right)
&&\bigl(\because\ \blkref{real_negation_times_is_negation_of_product}\ (x \to \exp(x)-\exp(-x),\ t \to 2^{-1})\bigr)\\
&= -\frac{\exp(x)-\exp(-x)}{2}
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to \exp(x)-\exp(-x),\ z \to 2)\ \text{from the right-hand side to the left-hand side; }2 \neq 0\ \text{by}\ \blkref{real_two_is_nonzero}\bigr)\\
&= -\sinh x
&&(\because\ \sinh\ \text{: definition, from the right-hand side to the left-hand side; }\blkref{def_cosh_sinh})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (1) の証明が「sinh(-y) = -sinh y は定義から直ちに従う」と書いて省いていた等式を、独立の主張にした。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認）: 2 行目の根拠が式 −(−x) = x だけだったので、主張 real_double_negation（a → x）の参照にした。式は不変。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認）: 3 行目「a−b = −(b−a)」と 4 行目「分子の符号を分数の外へ出す」が名前だけの根拠だったので、3 行目を def_real_difference・加法の交換律（set_and_algebra_notation）・real_double_negation を右辺から左辺へ・real_negation_of_sum_is_sum_of_negations を右辺から左辺へ・def_real_difference を右辺から左辺への 5 行に、4 行目を def_real_quotient（2 ≠ 0 は real_two_is_nonzero）・real_negation_times_is_negation_of_product・def_real_quotient を右辺から左辺への 3 行に割った。最後の行の sinh の定義に「右辺から左辺へ」を足した。鎖の両端は不変、段数は 5 から 11。",
      ],
    },
  },

  {
    id: "critical_claim_cosh_addition_formula",
    kind: "claim",
    origin: { path: SRC, ordinal: 3 },
    title: { tex: String.raw`\cosh \text{: addition formula}` },
    labels: ["cosh_addition_formula"],
    lean: ["Ising2D.cosh_add_formula", "Ising2D.cosh_sub_formula"],
    statement: [
      paragraph(["For ", math(String.raw`x, y \in \mathbb{R}`), " of ", ref("def_cosh_sinh"), " (with the signs taken in the same order),"]),
      displayMath(String.raw`\cosh(x \pm y) = \cosh x\cosh y \pm \sinh x\sinh y`),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\cosh`),
        " and ",
        math(String.raw`\sinh`),
        " are values of the real exp, that is, limits of partial sums.",
      ]),
    ],
    proof: [
      paragraph([
        "Every exp below is the real exp of ",
        ref("def_scalar_exp"),
        ". Introduce the notation ",
        math(String.raw`E_{x} := \exp(x),\ E_{-x} := \exp(-x),\ E_{y} := \exp(y),\ E_{-y} := \exp(-y)`),
        " (",
        math(String.raw`E_{x}, E_{-x}, E_{y}, E_{-y} \in \mathbb{R}`),
        "). The case of the upper sign, ",
        math(String.raw`+`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\cosh(x+y)
&= \frac{\exp(x+y)+\exp(-(x+y))}{2}
&&(\because\ \cosh\ \text{: definition; }\blkref{def_cosh_sinh})\\
&= \frac{\exp(x+y)+\exp((-x)+(-y))}{2}
&&(\because\ \blkref{real_negation_of_sum_is_sum_of_negations})\\
&= \frac{E_{x}E_{y}+E_{-x}E_{-y}}{2}
&&(\because\ \exp(s+t) = \exp(s)\exp(t)\ \text{applied at 2 places; }\blkref{scalar_exp_product})\\
&= \frac{2E_{x}E_{y}+2E_{-x}E_{-y}}{4}
&&(\because\ \text{multiplying the denominator and the numerator by }2\text{})\\
&= \frac{\left(E_{x}E_{y}+E_{x}E_{-y}+E_{-x}E_{y}+E_{-x}E_{-y}\right)
        +\left(E_{x}E_{y}-E_{x}E_{-y}-E_{-x}E_{y}+E_{-x}E_{-y}\right)}{4}
&&(\because\ E_{x}E_{-y}\ \text{and}\ E_{-x}E_{y}\ \text{added and subtracted})\\
&= \frac{\left(E_{x}+E_{-x}\right)\left(E_{y}+E_{-y}\right)
        +\left(E_{x}-E_{-x}\right)\left(E_{y}-E_{-y}\right)}{4}
&&(\because\ \text{distributivity})\\
&= \frac{E_{x}+E_{-x}}{2}\cdot\frac{E_{y}+E_{-y}}{2}
 + \frac{E_{x}-E_{-x}}{2}\cdot\frac{E_{y}-E_{-y}}{2}
&&(\because\ \text{sums and products of fractions})\\
&= \cosh x\cosh y + \sinh x\sinh y
&&(\because\ \cosh,\ \sinh\ \text{: definitions applied at 4 places; }\blkref{def_cosh_sinh})
\end{aligned}`),
      paragraph(["The case of the lower sign, ", math(String.raw`-`), "."]),
      displayMath(String.raw`\begin{aligned}
\cosh(x-y)
&= \cosh(x+(-y))
&&(\because\ \blkref{def_real_difference}\ (y \to x,\ z \to y))\\
&= \cosh x\cosh(-y) + \sinh x\sinh(-y)
&&(\because\ \text{the case of the upper sign }+\text{ applied to }-y \in \mathbb{R}\text{}\ (y \to -y))\\
&= \cosh x\cosh y + \sinh x\sinh(-y)
&&(\because\ \blkref{cosh_is_even}\ (x \to y))\\
&= \cosh x\cosh y + \sinh x\left(-\sinh y\right)
&&(\because\ \blkref{sinh_is_odd}\ (x \to y))\\
&= \cosh x\cosh y + \left(-\left(\sinh x\sinh y\right)\right)
&&(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to \sinh x,\ t \to \sinh y))\\
&= \cosh x\cosh y - \sinh x\sinh y
&&(\because\ \blkref{def_real_difference}\ (y \to \cosh x\cosh y,\ z \to \sinh x\sinh y)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-01 の式変形統一で、(1)(2)(4) の四本の鎖にあった根拠 7 行を行中の \\quad (\\because …) から" +
          "行末の根拠列（aligned の &&）へ揃えた。式変形・根拠・段数・参照は変えていない。",
        "2026-11-02: SageMath の検算を付けるにあたり、5 つの主張と arcsinh の定義を束ねていた cosh_addition_and_half_angle を 1 ブロック 1 主張に分け、" +
          "その cosh の加法定理をこのブロックにした。鎖を主張の左辺から始め、exp の積の法則・分配則・分数の和と積を一行ずつに分け、" +
          "複号が - の場合を cosh_is_even・sinh_is_odd を引く鎖で書いた。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 複号が + の場合の根拠「−(x+y) = (−x)+(−y)」（ℝ を書いていなかった）を、この回に足した主張 real_negation_of_sum_is_sum_of_negations の参照にした。式・鎖の両端・段数は不変。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認）: 複号が - の鎖の名前だけの根拠を割った。1 行目「x−y = x+(−y)」を def_real_difference の参照に、3 行目の cosh_is_even・sinh_is_odd を 1 行ずつに、最後の「ℝ の四則」を real_times_negation_is_negation_of_product と def_real_difference（右辺から左辺へ）の 2 行にし、2 行目に代入 (y → −y) を書いた。鎖の両端は不変、段数は 4 から 6。",
      ],
    },
  },

  {
    id: "critical_claim_sinh_addition_formula",
    kind: "claim",
    title: { tex: String.raw`\sinh \text{: addition formula}` },
    labels: ["sinh_addition_formula"],
    lean: ["Ising2D.sinh_add_formula", "Ising2D.sinh_sub_formula"],
    statement: [
      paragraph(["For ", math(String.raw`x, y \in \mathbb{R}`), " of ", ref("def_cosh_sinh"), " (with the signs taken in the same order),"]),
      displayMath(String.raw`\sinh(x \pm y) = \sinh x\cosh y \pm \cosh x\sinh y`),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\cosh`),
        " and ",
        math(String.raw`\sinh`),
        " are values of the real exp, that is, limits of partial sums.",
      ]),
    ],
    proof: [
      paragraph([
        "The symbols ",
        math(String.raw`E_{x}, E_{-x}, E_{y}, E_{-y} \in \mathbb{R}`),
        " denote the values ",
        math(String.raw`\exp(x), \exp(-x), \exp(y), \exp(-y)`),
        " of the real exp of ",
        ref("def_scalar_exp"),
        ". The case of the upper sign, ",
        math(String.raw`+`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\sinh(x+y)
&= \frac{\exp(x+y)-\exp(-(x+y))}{2}
&&(\because\ \sinh\ \text{: definition; }\blkref{def_cosh_sinh})\\
&= \frac{\exp(x+y)-\exp((-x)+(-y))}{2}
&&(\because\ \blkref{real_negation_of_sum_is_sum_of_negations})\\
&= \frac{E_{x}E_{y}-E_{-x}E_{-y}}{2}
&&(\because\ \exp(s+t) = \exp(s)\exp(t)\ \text{applied at 2 places; }\blkref{scalar_exp_product})\\
&= \frac{2E_{x}E_{y}-2E_{-x}E_{-y}}{4}
&&(\because\ \text{multiplying the denominator and the numerator by }2\text{})\\
&= \frac{\left(E_{x}E_{y}+E_{x}E_{-y}-E_{-x}E_{y}-E_{-x}E_{-y}\right)
        +\left(E_{x}E_{y}-E_{x}E_{-y}+E_{-x}E_{y}-E_{-x}E_{-y}\right)}{4}
&&(\because\ E_{x}E_{-y}\ \text{and}\ E_{-x}E_{y}\ \text{added and subtracted})\\
&= \frac{\left(E_{x}-E_{-x}\right)\left(E_{y}+E_{-y}\right)
        +\left(E_{x}+E_{-x}\right)\left(E_{y}-E_{-y}\right)}{4}
&&(\because\ \text{distributivity})\\
&= \frac{E_{x}-E_{-x}}{2}\cdot\frac{E_{y}+E_{-y}}{2}
 + \frac{E_{x}+E_{-x}}{2}\cdot\frac{E_{y}-E_{-y}}{2}
&&(\because\ \text{sums and products of fractions})\\
&= \sinh x\cosh y + \cosh x\sinh y
&&(\because\ \cosh,\ \sinh\ \text{: definitions applied at 4 places; }\blkref{def_cosh_sinh})
\end{aligned}`),
      paragraph(["The case of the lower sign, ", math(String.raw`-`), "."]),
      displayMath(String.raw`\begin{aligned}
\sinh(x-y)
&= \sinh(x+(-y))
&&(\because\ \blkref{def_real_difference}\ (y \to x,\ z \to y))\\
&= \sinh x\cosh(-y) + \cosh x\sinh(-y)
&&(\because\ \text{the case of the upper sign }+\text{ applied to }-y \in \mathbb{R}\text{}\ (y \to -y))\\
&= \sinh x\cosh y + \cosh x\sinh(-y)
&&(\because\ \blkref{cosh_is_even}\ (x \to y))\\
&= \sinh x\cosh y + \cosh x\left(-\sinh y\right)
&&(\because\ \blkref{sinh_is_odd}\ (x \to y))\\
&= \sinh x\cosh y + \left(-\left(\cosh x\sinh y\right)\right)
&&(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to \cosh x,\ t \to \sinh y))\\
&= \sinh x\cosh y - \cosh x\sinh y
&&(\because\ \blkref{def_real_difference}\ (y \to \sinh x\cosh y,\ z \to \cosh x\sinh y)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (1) の sinh の加法定理を独立の主張にした。旧証明は「sinh についても同じ計算で従う」としか書いていなかったので、鎖を書いた。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 複号が + の場合の根拠「−(x+y) = (−x)+(−y)」（ℝ を書いていなかった）を、この回に足した主張 real_negation_of_sum_is_sum_of_negations の参照にした。式・鎖の両端・段数は不変。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認）: 複号が - の鎖の名前だけの根拠を割った。1 行目「x−y = x+(−y)」を def_real_difference の参照に、3 行目の cosh_is_even・sinh_is_odd を 1 行ずつに、最後の「ℝ の四則」を real_times_negation_is_negation_of_product と def_real_difference（右辺から左辺へ）の 2 行にし、2 行目に代入 (y → −y) を書いた。鎖の両端は不変、段数は 4 から 6。",
      ],
    },
  },

  {
    id: "critical_claim_cosh_half_angle_formula",
    kind: "claim",
    title: { tex: String.raw`\cosh \text{: half-angle formula}` },
    labels: ["cosh_half_angle_formula"],
    lean: ["Ising2D.cosh_eq_one_add_two_sinh_half_sq"],
    statement: [
      paragraph(["For ", math(String.raw`x \in \mathbb{R}`), " of ", ref("def_cosh_sinh"), ","]),
      displayMath(String.raw`\cosh x = 1 + 2\sinh^2\!\left(\tfrac{x}{2}\right)`),
      paragraph(["Here ", math(String.raw`\sinh^2(a) := (\sinh a)^2`), "."]),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\cosh`),
        " and ",
        math(String.raw`\sinh`),
        " are values of the real exp, that is, limits of partial sums.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\cosh x
&= \cosh\!\left(\tfrac{x}{2}+\tfrac{x}{2}\right)
&&(\because\ x = \tfrac{x}{2}+\tfrac{x}{2})\\
&= \cosh\!\left(\tfrac{x}{2}\right)\cosh\!\left(\tfrac{x}{2}\right)
 + \sinh\!\left(\tfrac{x}{2}\right)\sinh\!\left(\tfrac{x}{2}\right)
&&(\because\ \blkref{cosh_addition_formula}\ \text{with the upper sign }+\text{ and }x \to \tfrac{x}{2},\ y \to \tfrac{x}{2}\text{})\\
&= \left(\cosh\tfrac{x}{2}\right)^2 + \left(\sinh\tfrac{x}{2}\right)^2
&&(\because\ \text{notation for squares})\\
&= \left(1 + \left(\sinh\tfrac{x}{2}\right)^2\right) + \left(\sinh\tfrac{x}{2}\right)^2
&&(\because\ \blkref{cosh_sinh_basic_properties}\ \text{(2) at }\tfrac{x}{2}\text{, moving a term to the other side})\\
&= 1 + 2\sinh^2\!\left(\tfrac{x}{2}\right)
&&(\because\ \text{collecting like terms})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (2) の第 1 式を独立の主張にし、鎖を主張の左辺から始めて、x = x/2 + x/2 の段と二乗の記法の段を足した。",
      ],
    },
  },

  {
    id: "critical_claim_sinh_double_angle_formula",
    kind: "claim",
    title: { tex: String.raw`\sinh \text{: double-angle formula}` },
    labels: ["sinh_double_angle_formula"],
    lean: ["Ising2D.sinh_eq_two_sinh_half_mul_cosh_half"],
    statement: [
      paragraph(["For ", math(String.raw`x \in \mathbb{R}`), " of ", ref("def_cosh_sinh"), ","]),
      displayMath(String.raw`\sinh x = 2\sinh\!\left(\tfrac{x}{2}\right)\cosh\!\left(\tfrac{x}{2}\right)`),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\cosh`),
        " and ",
        math(String.raw`\sinh`),
        " are values of the real exp, that is, limits of partial sums.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\sinh x
&= \sinh\!\left(\tfrac{x}{2}+\tfrac{x}{2}\right)
&&(\because\ x = \tfrac{x}{2}+\tfrac{x}{2})\\
&= \sinh\!\left(\tfrac{x}{2}\right)\cosh\!\left(\tfrac{x}{2}\right)
 + \cosh\!\left(\tfrac{x}{2}\right)\sinh\!\left(\tfrac{x}{2}\right)
&&(\because\ \blkref{sinh_addition_formula}\ \text{with the upper sign }+\text{ and }x \to \tfrac{x}{2},\ y \to \tfrac{x}{2}\text{})\\
&= \sinh\!\left(\tfrac{x}{2}\right)\cosh\!\left(\tfrac{x}{2}\right)
 + \sinh\!\left(\tfrac{x}{2}\right)\cosh\!\left(\tfrac{x}{2}\right)
&&(\because\ \mathbb{R}\ \text{: commutativity of multiplication})\\
&= 2\sinh\!\left(\tfrac{x}{2}\right)\cosh\!\left(\tfrac{x}{2}\right)
&&(\because\ \text{collecting like terms})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (2) の第 2 式を独立の主張にした。旧証明は「sinh の加法定理で x = y = x/2 とすれば従う」としか書いていなかったので、鎖を書いた。",
      ],
    },
  },

  {
    id: "critical_claim_sinh_zero",
    kind: "claim",
    title: { tex: String.raw`\sinh 0 = 0` },
    labels: ["sinh_zero"],
    lean: ["Ising2D.real_sinh_zero"],
    statement: [
      paragraph(["For ", math(String.raw`\sinh`), " of ", ref("def_cosh_sinh"), ","]),
      displayMath(String.raw`\sinh 0 = 0`),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\cosh`),
        " and ",
        math(String.raw`\sinh`),
        " are values of the real exp, that is, limits of partial sums.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\sinh 0
&= \frac{\exp(0)-\exp(-0)}{2}
&&(\because\ \sinh\ \text{: definition; }\blkref{def_cosh_sinh})\\
&= \frac{\exp(0)-\exp(0)}{2}
&&(\because\ \blkref{real_negation_of_zero_is_zero})\\
&= \frac{1-1}{2}
&&(\because\ \blkref{scalar_exp_zero}\ \text{applied at 2 places})\\
&= 0
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (5) の証明が使っていた sinh 0 = 0 を、cosh の単調性と (5) の二つの不等式から引けるよう独立の主張にした。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 鎖の 2 行目の名前だけの根拠「−0 = 0」を real_negation_of_zero_is_zero の参照に替えた（exp の引数は ℝ の元）。式は不変。",
      ],
    },
  },

  {
    id: "critical_claim_sinh_strictly_increasing",
    kind: "claim",
    title: { tex: String.raw`\sinh \text{ is strictly increasing}` },
    labels: ["sinh_strictly_increasing"],
    lean: ["Ising2D.sinh_strictly_increasing", "Ising2D.real_neg_lt_neg_of_lt"],
    statement: [
      paragraph([
        "If ",
        math(String.raw`x, y \in \mathbb{R}`),
        " of ",
        ref("def_cosh_sinh"),
        " satisfy ",
        math(String.raw`x < y`),
        ", then ",
        math(String.raw`\sinh x < \sinh y`),
        ".",
      ]),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\cosh`),
        " and ",
        math(String.raw`\sinh`),
        " are values of the real exp, that is, limits of partial sums.",
      ]),
    ],
    proof: [
      paragraph(["As a preparation, we compare two values of exp."]),
      displayMath(String.raw`\begin{aligned}
x < y
&\Longrightarrow \exp(x) < \exp(y)
&&(\because\ \blkref{real_exp_strictly_increasing})\\
x < y
&\Longrightarrow -y < -x
&&(\because\ \text{multiplying both sides by }-1<0\text{ reverses the inequality})\\
&\Longrightarrow \exp(-y) < \exp(-x)
&&(\because\ \blkref{real_exp_strictly_increasing})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\exp(x) < \exp(y)
&\Longrightarrow \exp(y)-\exp(x) > 0
&&(\because\ \text{adding }-\exp(x)\text{ to both sides})\\
\exp(-y) < \exp(-x)
&\Longrightarrow \exp(-x)-\exp(-y) > 0
&&(\because\ \text{adding }-\exp(-y)\text{ to both sides})\\
\exp(y)-\exp(x) > 0\ \land\ \exp(-x)-\exp(-y) > 0
&\Longrightarrow \left(\exp(y)-\exp(x)\right)+\left(\exp(-x)-\exp(-y)\right) > 0
&&(\because\ \text{a sum of positive real numbers is positive})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh y - \sinh x
&= \frac{\exp(y)-\exp(-y)}{2} - \frac{\exp(x)-\exp(-x)}{2}
&&(\because\ \sinh\ \text{: definition applied at 2 places; }\blkref{def_cosh_sinh})\\
&= \frac{\left(\exp(y)-\exp(-y)\right)-\left(\exp(x)-\exp(-x)\right)}{2}
&&(\because\ \text{difference of fractions with equal denominators})\\
&= \frac{\left(\exp(y)-\exp(x)\right)+\left(\exp(-x)-\exp(-y)\right)}{2}
&&(\because\ \text{rearranging the terms of the numerator})\\
&> 0
&&(\because\ \text{positivity of the numerator above, and dividing a positive number by }2>0\text{ gives a positive number})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh y - \sinh x > 0
&\Longrightarrow \sinh x < \sinh y
&&(\because\ \text{adding }\sinh x\text{ to both sides})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (3) を独立の主張にした。旧証明は exp(-x) > exp(-y) を -x > -y を経ずに書き、二つの不等式を一つの < で合わせていたので、準備の鎖と差の鎖に分けた。",
      ],
    },
  },

  {
    id: "critical_claim_sinh_is_injective",
    kind: "claim",
    title: { tex: String.raw`\sinh \text{ is injective}` },
    labels: ["sinh_is_injective"],
    lean: ["Ising2D.sinh_injective_real"],
    statement: [
      paragraph([
        "If ",
        math(String.raw`u, v \in \mathbb{R}`),
        " of ",
        ref("def_cosh_sinh"),
        " satisfy ",
        math(String.raw`\sinh u = \sinh v`),
        ", then ",
        math(String.raw`u = v`),
        ".",
      ]),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\cosh`),
        " and ",
        math(String.raw`\sinh`),
        " are values of the real exp, that is, limits of partial sums.",
      ]),
    ],
    proof: [
      paragraph(["We prove the contrapositive."]),
      displayMath(String.raw`\begin{aligned}
u \neq v
&\Longrightarrow u < v\ \lor\ v < u
&&(\because\ \mathbb{R}\ \text{: the order is a total order})\\
&\Longrightarrow \sinh u < \sinh v\ \lor\ \sinh v < \sinh u
&&(\because\ \blkref{sinh_strictly_increasing}\ \text{applied to each case})\\
&\Longrightarrow \sinh u \neq \sinh v
&&(\because\ a < b\ \text{implies}\ a \neq b)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (4) の証明と下流（kappa_of_K_basic、臨界点の sinh 2K_c = 1 の解）が「(3) より sinh は単射」と書いて使っていた事実を、独立の主張にした。",
      ],
    },
  },

  {
    id: "critical_claim_sinh_derivative",
    kind: "claim",
    title: { tex: String.raw`\sinh' = \cosh` },
    labels: ["sinh_derivative"],
    lean: ["Ising2D.sinh_derivative"],
    statement: [
      paragraph([
        math(String.raw`\sinh : \mathbb{R} \to \mathbb{R}`),
        " of ",
        ref("def_cosh_sinh"),
        " is differentiable, and for ",
        math(String.raw`x \in \mathbb{R}`),
        ", ",
        math(String.raw`\sinh'(x) = \cosh x`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because derivatives are defined by limits of real numbers (the rules for derivatives in ",
        ref("remark_real_analysis_facts_R3_R4"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Setting ",
        math(String.raw`n : \mathbb{R} \to \mathbb{R},\ n(x) := -x`),
        ", we have ",
        math(String.raw`\sinh = \tfrac12\left(\exp - \exp\circ n\right)`),
        " (",
        ref("def_cosh_sinh"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\sinh'(x)
&= \left(\tfrac12\left(\exp - \exp\circ n\right)\right)'(x)
&&(\because\ \sinh = \tfrac12\left(\exp - \exp\circ n\right))\\
&= \tfrac12\left(\exp - \exp\circ n\right)'(x)
&&(\because\ \text{the constant multiple rule for derivatives})\\
&= \tfrac12\left(\exp'(x) - (\exp\circ n)'(x)\right)
&&(\because\ \text{the rule for derivatives for sums (a difference is a sum with }-1\text{ times the subtracted term)})\\
&= \tfrac12\left(\exp'(x) - \exp'(n(x))\cdot n'(x)\right)
&&(\because\ \text{the rule for derivatives for composition})\\
&= \tfrac12\left(\exp(x) - \exp(n(x))\cdot n'(x)\right)
&&(\because\ \text{the rule for derivatives }\exp' = \exp\text{ applied at 2 places})\\
&= \tfrac12\left(\exp(x) - \exp(-x)\cdot n'(x)\right)
&&(\because\ n(x) = -x)\\
&= \tfrac12\left(\exp(x) - \exp(-x)\cdot(-1)\right)
&&(\because\ n = (-1)\cdot\mathrm{id}\text{: the constant multiple rule for derivatives, and the derivative of the identity function, }1)\\
&= \frac{\exp(x)+\exp(-x)}{2}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= \cosh x
&&(\because\ \cosh\ \text{: definition; }\blkref{def_cosh_sinh})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (5) の証明が「sinh' = cosh は定義から直ちに従う」と書いて省いていた等式を、微分の公式から導く独立の主張にした。",
      ],
    },
  },

  {
    id: "critical_claim_cosh_derivative",
    kind: "claim",
    title: { tex: String.raw`\cosh' = \sinh` },
    labels: ["cosh_derivative"],
    lean: ["Ising2D.cosh_derivative"],
    statement: [
      paragraph([
        math(String.raw`\cosh : \mathbb{R} \to \mathbb{R}`),
        " of ",
        ref("def_cosh_sinh"),
        " is differentiable, and for ",
        math(String.raw`x \in \mathbb{R}`),
        ", ",
        math(String.raw`\cosh'(x) = \sinh x`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because derivatives are defined by limits of real numbers (the rules for derivatives in ",
        ref("remark_real_analysis_facts_R3_R4"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Setting ",
        math(String.raw`n : \mathbb{R} \to \mathbb{R},\ n(x) := -x`),
        ", we have ",
        math(String.raw`\cosh = \tfrac12\left(\exp + \exp\circ n\right)`),
        " (",
        ref("def_cosh_sinh"),
        "). Differentiability follows from the rules for derivatives in ",
        ref("remark_real_analysis_facts_R3_R4"),
        " (",
        math(String.raw`\exp`),
        " and the identity function are differentiable, and sums, constant multiples, and compositions are differentiable).",
      ]),
      displayMath(String.raw`\begin{aligned}
\cosh'(x)
&= \left(\tfrac12\left(\exp + \exp\circ n\right)\right)'(x)
&&(\because\ \cosh = \tfrac12\left(\exp + \exp\circ n\right))\\
&= \tfrac12\left(\exp + \exp\circ n\right)'(x)
&&(\because\ \text{the constant multiple rule for derivatives})\\
&= \tfrac12\left(\exp'(x) + (\exp\circ n)'(x)\right)
&&(\because\ \text{the rule for derivatives for sums})\\
&= \tfrac12\left(\exp'(x) + \exp'(n(x))\cdot n'(x)\right)
&&(\because\ \text{the rule for derivatives for composition})\\
&= \tfrac12\left(\exp(x) + \exp(n(x))\cdot n'(x)\right)
&&(\because\ \text{the rule for derivatives }\exp' = \exp\text{ applied at 2 places})\\
&= \tfrac12\left(\exp(x) + \exp(-x)\cdot n'(x)\right)
&&(\because\ n(x) = -x)\\
&= \tfrac12\left(\exp(x) + \exp(-x)\cdot(-1)\right)
&&(\because\ n = (-1)\cdot\mathrm{id}\text{: the constant multiple rule for derivatives, and the derivative of the identity function, }1)\\
&= \frac{\exp(x)-\exp(-x)}{2}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= \sinh x
&&(\because\ \sinh\ \text{: definition; }\blkref{def_cosh_sinh})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（全証明の SageMath 検算）: kappa_of_K_basic の証明が (tanh)' = 1/cosh^2 と cosh t/sinh^2 t の導関数で使う cosh' = sinh が本文に無かったので、sinh_derivative と同じ鎖で示す主張として足した。検算は sagemath/check/cosh_derivative/。",
      ],
    },
  },

  {
    id: "critical_claim_sqrt_of_square_plus_one_is_positive",
    kind: "claim",
    title: { tex: String.raw`\sqrt{y^2+1} > 0` },
    labels: ["sqrt_of_square_plus_one_is_positive"],
    lean: ["Ising2D.sqrt_of_square_plus_one_is_positive"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`y \in \mathbb{R}`),
        ", ",
        math(String.raw`y^2+1 \in \mathbb{R}_{\geq 0}`),
        ", and for the square root of ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`\sqrt{y^2+1} > 0`),
        ".",
      ]),
    ],
    proof: [
      paragraph(["Since the square of a real number is nonnegative, ", math(String.raw`y^2 \geq 0`), "."]),
      displayMath(String.raw`\begin{aligned}
y^2+1
&\geq 0+1
&&(\because\ y^2 \geq 0\ \text{with }1\text{ added to both sides})\\
&= 1
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&> 0
&&(\because\ \mathbb{R}\ \text{: order})
\end{aligned}`),
      paragraph([
        "In particular, since ",
        math(String.raw`y^2+1 \in \mathbb{R}_{\geq 0}`),
        ", ",
        math(String.raw`s := \sqrt{y^2+1}`),
        " is defined, and by ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`s \geq 0`),
        " and ",
        math(String.raw`s^2 = y^2+1`),
        ". Suppose that ",
        math(String.raw`s = 0`),
        ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
s = 0
&\Longrightarrow s^2 = 0
&&(\because\ 0^2 = 0)\\
&\Longrightarrow y^2+1 = 0
&&(\because\ s^2 = y^2+1)
\end{aligned}`),
      paragraph([
        "which contradicts ",
        math(String.raw`y^2+1 \geq 1`),
        ". Hence ",
        math(String.raw`s \neq 0`),
        ", and together with ",
        math(String.raw`s \geq 0`),
        ", ",
        math(String.raw`\sqrt{y^2+1} = s > 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: arcsinh の定義・微分の証明が使う √(y²+1) > 0 を、他のブロックの証明の中身を引かずに済むよう独立の主張にした。",
      ],
    },
  },

  {
    id: "critical_claim_arcsinh_argument_times_conjugate_is_one",
    kind: "claim",
    title: { tex: String.raw`\left(y+\sqrt{y^2+1}\right)\left(\sqrt{y^2+1}-y\right) = 1` },
    labels: ["arcsinh_argument_times_conjugate_is_one"],
    lean: ["Ising2D.arcsinh_argument_times_conjugate_is_one"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`y \in \mathbb{R}`),
        " (the square root is defined by ",
        ref("sqrt_of_square_plus_one_is_positive"),
        "),",
      ]),
      displayMath(String.raw`\left(y+\sqrt{y^2+1}\right)\left(\sqrt{y^2+1}-y\right) = 1`),
    ],
    proof: [
      paragraph([
        "Set ",
        math(String.raw`s := \sqrt{y^2+1} \in \mathbb{R}_{\geq 0}`),
        ". By ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`s^2 = y^2+1`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(y+s\right)\left(s-y\right)
&= ys - y^2 + s^2 - sy
&&(\because\ \text{distributivity})\\
&= s^2 - y^2
&&(\because\ ys = sy\ \text{and rearranging terms})\\
&= (y^2+1) - y^2
&&(\because\ s^2 = y^2+1)\\
&= 1
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: arcsinh_argument_is_positive と sinh_of_arcsinh が使う (y+s)(s-y) = 1 を、証明の中身を引かずに済むよう独立の主張にした。",
      ],
    },
  },

  {
    id: "critical_claim_arcsinh_argument_is_positive",
    kind: "claim",
    title: { tex: String.raw`y + \sqrt{y^2+1} > 0` },
    labels: ["arcsinh_argument_is_positive"],
    lean: ["Ising2D.arcsinh_argument_is_positive"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`y \in \mathbb{R}`),
        " (the square root is defined by ",
        ref("sqrt_of_square_plus_one_is_positive"),
        "),",
      ]),
      displayMath(String.raw`y + \sqrt{y^2+1} > 0`),
    ],
    proof: [
      paragraph([
        "Set ",
        math(String.raw`s := \sqrt{y^2+1}`),
        " and ",
        math(String.raw`p := y + s,\ q := s - y \in \mathbb{R}`),
        ". By ",
        ref("arcsinh_argument_times_conjugate_is_one"),
        ", ",
        math(String.raw`pq = 1`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
p + q
&= (y+s) + (s-y)
&&(\because\ p,\ q\ \text{: as set above})\\
&= 2s
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&> 2\cdot 0
&&(\because\ \blkref{sqrt_of_square_plus_one_is_positive}\text{: }s > 0\text{ with both sides multiplied by }2>0\text{})\\
&= 0
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})
\end{aligned}`),
      paragraph(["We show ", math(String.raw`p > 0`), " by contradiction. Suppose that ", math(String.raw`p \leq 0`), "."]),
      displayMath(String.raw`\begin{aligned}
p \leq 0\ \land\ pq = 1
&\Longrightarrow p < 0
&&(\because\ p = 0\ \text{would give}\ pq = 0 \neq 1)\\
p < 0\ \land\ pq = 1
&\Longrightarrow q < 0
&&(\because\ q \geq 0\ \text{would give}\ pq \leq 0 < 1)\\
p < 0\ \land\ q < 0
&\Longrightarrow p + q < 0
&&(\because\ \text{a sum of negative real numbers is negative})
\end{aligned}`),
      paragraph([
        "This contradicts ",
        math(String.raw`p + q > 0`),
        ". Hence ",
        math(String.raw`y + \sqrt{y^2+1} = p > 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (4) の証明は y + √(y²+1) > 0 を √(y²+1) > √(y²) = |y| ≥ -y で示していたが、実数の絶対値と平方根の単調性を定めるブロックが本文に無い。" +
          "(y+s)(s-y) = 1 と (y+s)+(s-y) = 2s > 0 から示す形に改め、arcsinh の定義の前提として独立の主張にした。",
      ],
    },
  },

  {
    id: "critical_definition_arcsinh",
    kind: "definition",
    title: { tex: String.raw`\mathrm{arcsinh}` },
    labels: ["def_arcsinh"],
    lean: ["Ising2D.arsinh_eq_log_form"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`y \in \mathbb{R}`),
        ", since ",
        math(String.raw`y + \sqrt{y^2+1} \in \mathbb{R}_{>0}`),
        " by ",
        ref("arcsinh_argument_is_positive"),
        ", using the real logarithm of ",
        ref("def_real_logarithm_positive"),
        ", define",
      ]),
      displayMath(String.raw`\mathrm{arcsinh}(y) := \log\left(y + \sqrt{y^2+1}\right) \in \mathbb{R}`),
      paragraph([
        "This defines a map ",
        math(String.raw`\mathrm{arcsinh} : \mathbb{R} \to \mathbb{R}`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of the real logarithm and of the square root are real numbers.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (4) の主張の中にあった arcsinh の定義を、定義のブロックとして分けた。",
      ],
    },
  },

  {
    id: "critical_claim_sinh_of_arcsinh",
    kind: "claim",
    title: { tex: String.raw`\sinh(\mathrm{arcsinh}(y)) = y` },
    labels: ["sinh_of_arcsinh"],
    lean: ["Ising2D.sinh_of_arcsinh_real"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mathrm{arcsinh}`),
        " of ",
        ref("def_arcsinh"),
        " and ",
        math(String.raw`\sinh`),
        " of ",
        ref("def_cosh_sinh"),
        ", if ",
        math(String.raw`y \in \mathbb{R}`),
        ", then",
      ]),
      displayMath(String.raw`\sinh(\mathrm{arcsinh}(y)) = y`),
    ],
    proof: [
      paragraph([
        "Preparation. Set ",
        math(String.raw`s := \sqrt{y^2+1} \in \mathbb{R}_{\geq 0}`),
        " (",
        math(String.raw`s^2 = y^2+1`),
        ") and ",
        math(String.raw`u := \mathrm{arcsinh}(y) = \log(y+s) \in \mathbb{R}`),
        ". By ",
        ref("arcsinh_argument_times_conjugate_is_one"),
        ", ",
        math(String.raw`(y+s)(s-y) = 1`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp(u)
&= \exp(\log(y+s))
&&(\because\ u\ \text{: as set in the Preparation})\\
&= y+s
&&(\because\ \blkref{def_real_logarithm_positive}\ \text{: }\exp(\log w) = w\text{; }y+s>0\ \text{by}\ \blkref{arcsinh_argument_is_positive})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\exp(-u)
&= \exp(-u)\cdot 1
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{in the form}\ x\cdot 1 = x\ (x \to \exp(-u))\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= \exp(-u)\left((y+s)(s-y)\right)
&&(\because\ \blkref{arcsinh_argument_times_conjugate_is_one})\\
&= \left(\exp(-u)\,(y+s)\right)(s-y)
&&(\because\ \mathbb{R}\ \text{: associativity of multiplication})\\
&= \left(\exp(-u)\exp(u)\right)(s-y)
&&(\because\ \exp(u) = y+s)\\
&= \exp((-u)+u)\,(s-y)
&&(\because\ \blkref{scalar_exp_product})\\
&= \exp(0)\,(s-y)
&&(\because\ (-u)+u = 0)\\
&= s-y
&&(\because\ \blkref{scalar_exp_zero})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh(\mathrm{arcsinh}(y))
&= \sinh u
&&(\because\ u\ \text{: as set in the Preparation})\\
&= \frac{\exp(u)-\exp(-u)}{2}
&&(\because\ \sinh\ \text{: definition; }\blkref{def_cosh_sinh})\\
&= \frac{(y+s)-(s-y)}{2}
&&(\because\ \text{the two chains above})\\
&= \frac{2y}{2}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= y
&&(\because\ \text{cancellation})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (4) の sinh(arcsinh(y)) = y を独立の主張にした。旧証明の exp(-u) = 1/(y+√(y²+1)) は exp(u)exp(-u) = 1 を根拠に書いていなかったので、" +
          "(y+s)(s-y) = 1 と exp の積の法則で exp(-u) = s - y を出す鎖に改めた。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: exp(−u) の鎖の 1 行目の根拠「1 は乗法の単位元」は、どの構造の単位元かも参照も形と代入も無い名前だけの根拠だったので、ℝ が順序体であることを述べる set_and_algebra_notation を引き、形 x·1 = x と代入 (x → exp(−u)) と向き（右辺から左辺へ）を書いた。鎖の両端と主張は不変。",
      ],
    },
  },

  {
    id: "critical_claim_sinh_equation_solved_by_arcsinh",
    kind: "claim",
    title: { tex: String.raw`\sinh u = y \iff u = \mathrm{arcsinh}(y)` },
    labels: ["sinh_equation_solved_by_arcsinh"],
    lean: ["Ising2D.sinh_eq_iff_eq_arsinh"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mathrm{arcsinh}`),
        " of ",
        ref("def_arcsinh"),
        " and ",
        math(String.raw`\sinh`),
        " of ",
        ref("def_cosh_sinh"),
        ", if ",
        math(String.raw`u, y \in \mathbb{R}`),
        ", then",
      ]),
      displayMath(String.raw`\sinh u = y \iff u = \mathrm{arcsinh}(y)`),
    ],
    proof: [
      paragraph(["We prove the two directions separately, so we do not write this as a single chain of equalities."]),
      displayMath(String.raw`\begin{aligned}
u = \mathrm{arcsinh}(y)
&\Longrightarrow \sinh u = \sinh(\mathrm{arcsinh}(y))
&&(\because\ \text{equal real numbers have equal values of }\sinh\text{})\\
&\Longrightarrow \sinh u = y
&&(\because\ \blkref{sinh_of_arcsinh})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh u = y
&\Longrightarrow \sinh u = \sinh(\mathrm{arcsinh}(y))
&&(\because\ \blkref{sinh_of_arcsinh})\\
&\Longrightarrow u = \mathrm{arcsinh}(y)
&&(\because\ \blkref{sinh_is_injective})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (4) の「(3) と合わせて sinh u = y ⟺ u = arcsinh(y)」を独立の主張にし、両方向を根拠付きの鎖で書いた。",
      ],
    },
  },

  {
    id: "critical_claim_arcsinh_derivative",
    kind: "claim",
    title: { tex: String.raw`\mathrm{arcsinh}'(y) = \tfrac{1}{\sqrt{y^2+1}}` },
    labels: ["arcsinh_derivative"],
    lean: ["Ising2D.hasDerivAt_arsinh_form"],
    statement: [
      paragraph([
        math(String.raw`\mathrm{arcsinh} : \mathbb{R} \to \mathbb{R}`),
        " of ",
        ref("def_arcsinh"),
        " is differentiable, and for ",
        math(String.raw`y \in \mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`\mathrm{arcsinh}'(y) = \frac{1}{\sqrt{y^2+1}}`),
      paragraph([
        "The denominator on the right-hand side is positive by ",
        ref("sqrt_of_square_plus_one_is_positive"),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because derivatives are defined by limits of real numbers (the rules for derivatives in ",
        ref("remark_real_analysis_facts_R3_R4"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Set ",
        math(String.raw`r : \mathbb{R} \to \mathbb{R}_{>0},\ r(y) := y^2+1`),
        ", ",
        math(String.raw`s : \mathbb{R} \to \mathbb{R}_{>0},\ s(y) := \sqrt{r(y)}`),
        ", and ",
        math(String.raw`p : \mathbb{R} \to \mathbb{R}_{>0},\ p(y) := y + s(y)`),
        " (the values are positive by ",
        ref("sqrt_of_square_plus_one_is_positive"),
        " and ",
        ref("arcsinh_argument_is_positive"),
        "). By ",
        ref("def_arcsinh"),
        ", ",
        math(String.raw`\mathrm{arcsinh} = \log\circ p`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
r'(y)
&= (\mathrm{id}\cdot\mathrm{id})'(y) + 0
&&(\because\ r = \mathrm{id}\cdot\mathrm{id} + 1\text{: the rules for derivatives for sums and constant functions})\\
&= 1\cdot y + y\cdot 1
&&(\because\ \text{the rule for derivatives for products, and the derivative of the identity function, }1)\\
&= 2y
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
s'(y)
&= (\sqrt{\ })'(r(y))\cdot r'(y)
&&(\because\ \text{the rule for derivatives for composition})\\
&= \frac{1}{2\sqrt{r(y)}}\cdot r'(y)
&&(\because\ \text{the rule for derivatives for square roots; }r(y) > 0)\\
&= \frac{1}{2\sqrt{y^2+1}}\cdot 2y
&&(\because\ r\ \text{: as set in the Preparation, and the chain for }r'\text{ above})\\
&= \frac{y}{\sqrt{y^2+1}}
&&(\because\ \text{cancellation})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\mathrm{arcsinh}'(y)
&= \log'(p(y))\cdot p'(y)
&&(\because\ \text{the rule for derivatives for composition; }p(y) > 0)\\
&= \frac{1}{y+\sqrt{y^2+1}}\cdot p'(y)
&&(\because\ \text{the rule for derivatives }\log'(w) = \tfrac1w)\\
&= \frac{1}{y+\sqrt{y^2+1}}\cdot\left(1 + s'(y)\right)
&&(\because\ p = \mathrm{id} + s\text{: the rule for derivatives for sums, and the derivative of the identity function, }1)\\
&= \frac{1}{y+\sqrt{y^2+1}}\cdot\left(1 + \frac{y}{\sqrt{y^2+1}}\right)
&&(\because\ \text{the value above, }s'(y))\\
&= \frac{1}{y+\sqrt{y^2+1}}\cdot\frac{\sqrt{y^2+1}+y}{\sqrt{y^2+1}}
&&(\because\ \text{reduction to a common denominator; }\blkref{sqrt_of_square_plus_one_is_positive})\\
&= \frac{1}{\sqrt{y^2+1}}
&&(\because\ \text{cancellation; }\blkref{arcsinh_argument_is_positive})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (4) の arcsinh の微分を独立の主張にした。旧証明の「log と √ の微分・合成関数の微分」は本文で宣言されていない事実だったので、" +
          "remark_real_analysis_facts_R3_R4 に微分の公式を足して引き、√(y²+1) の微分を別の鎖に分けた。",
      ],
    },
  },

  {
    id: "critical_claim_cosh_at_least_one",
    kind: "claim",
    title: { tex: String.raw`\cosh x \geq 1` },
    labels: ["cosh_at_least_one"],
    lean: ["Ising2D.cosh_at_least_one"],
    statement: [
      paragraph(["For ", math(String.raw`x \in \mathbb{R}`), " of ", ref("def_cosh_sinh"), ", ", math(String.raw`\cosh x \geq 1`), "."]),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\cosh`),
        " and ",
        math(String.raw`\sinh`),
        " are values of the real exp, that is, limits of partial sums.",
      ]),
    ],
    proof: [
      paragraph(["Since the square of a real number is nonnegative, ", math(String.raw`\sinh^2\!\left(\tfrac{x}{2}\right) \geq 0`), "."]),
      displayMath(String.raw`\begin{aligned}
\sinh^2\!\left(\tfrac{x}{2}\right) \geq 0
&\Longrightarrow 2\sinh^2\!\left(\tfrac{x}{2}\right) \geq 2\cdot 0
&&(\because\ \text{multiplying both sides by }2>0\text{})\\
&\Longrightarrow 1 + 2\sinh^2\!\left(\tfrac{x}{2}\right) \geq 1 + 2\cdot 0
&&(\because\ \text{adding }1\text{ to both sides})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\cosh x
&= 1 + 2\sinh^2\!\left(\tfrac{x}{2}\right)
&&(\because\ \blkref{cosh_half_angle_formula})\\
&\geq 1 + 2\cdot 0
&&(\because\ \text{the chain of implications above})\\
&= 1
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (5) の証明が積分の単調性から導いていた cosh u ≥ 1 を、半角公式から導く独立の主張にした。",
      ],
    },
  },

  {
    id: "critical_claim_cosh_monotone_on_nonnegative",
    kind: "claim",
    title: { tex: String.raw`\cosh \text{ is increasing on } \mathbb{R}_{\geq 0} \text{}` },
    labels: ["cosh_monotone_on_nonnegative"],
    lean: ["Ising2D.cosh_monotone_on_nonnegative"],
    statement: [
      paragraph([
        "If ",
        math(String.raw`u, t \in \mathbb{R}`),
        " of ",
        ref("def_cosh_sinh"),
        " satisfy ",
        math(String.raw`0 \leq u \leq t`),
        ", then ",
        math(String.raw`\cosh u \leq \cosh t`),
        ".",
      ]),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\cosh`),
        " and ",
        math(String.raw`\sinh`),
        " are values of the real exp, that is, limits of partial sums.",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Set ",
        math(String.raw`a := \tfrac{t+u}{2},\ b := \tfrac{t-u}{2} \in \mathbb{R}`),
        ". Then ",
        math(String.raw`a + b = t`),
        " and ",
        math(String.raw`a - b = u`),
        ", and from ",
        math(String.raw`t + u \geq 0`),
        " and ",
        math(String.raw`t - u \geq 0`),
        ", ",
        math(String.raw`a \geq 0`),
        " and ",
        math(String.raw`b \geq 0`),
        ". For ",
        math(String.raw`c \in \mathbb{R}_{\geq 0}`),
        ", ",
        math(String.raw`\sinh c \geq 0`),
        ". Indeed, if ",
        math(String.raw`c = 0`),
        ", then ",
        math(String.raw`\sinh c = 0`),
        " by ",
        ref("sinh_zero"),
        ", and if ",
        math(String.raw`c > 0`),
        ", then ",
        math(String.raw`\sinh c > 0`),
        " by ",
        ref("cosh_sinh_basic_properties"),
        " (3).",
      ]),
      displayMath(String.raw`\begin{aligned}
a \geq 0\ \land\ b \geq 0
&\Longrightarrow \sinh a \geq 0\ \land\ \sinh b \geq 0
&&(\because\ \text{the Preparation})\\
&\Longrightarrow \sinh a\sinh b \geq 0
&&(\because\ \text{a product of nonnegative real numbers is nonnegative})\\
&\Longrightarrow 2\sinh a\sinh b \geq 0
&&(\because\ \text{multiplying both sides by }2>0\text{})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\cosh t - \cosh u
&= \cosh(a+b) - \cosh(a-b)
&&(\because\ a+b = t,\ a-b = u)\\
&= \left(\cosh a\cosh b + \sinh a\sinh b\right) - \left(\cosh a\cosh b - \sinh a\sinh b\right)
&&(\because\ \blkref{cosh_addition_formula}\ \text{applied twice, once with the upper sign of }\pm\text{ and once with the lower sign})\\
&= 2\sinh a\sinh b
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&\geq 0
&&(\because\ \text{the chain of implications above})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\cosh t - \cosh u \geq 0
&\Longrightarrow \cosh u \leq \cosh t
&&(\because\ \text{adding }\cosh u\text{ to both sides})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (5) の証明が積分から導いていた cosh の [0,∞) 上の単調性を、加法定理から導く独立の主張にした。" +
          "下流（second_derivative_log_divergence の cosh(κ/2) ≤ cosh(1/4)）が旧 (2)(3) を引いて使っていた事実でもある。",
      ],
    },
  },

  {
    id: "critical_claim_sinh_at_least_argument",
    kind: "claim",
    title: { tex: String.raw`t \leq \sinh t \quad (t \geq 0)` },
    labels: ["sinh_at_least_argument"],
    lean: ["Ising2D.sinh_at_least_argument", "Ising2D.cosh_continuous_by_derivative_formulas"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`t \in \mathbb{R}_{\geq 0}`),
        " of ",
        ref("def_cosh_sinh"),
        ", ",
        math(String.raw`t \leq \sinh t`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because the proof uses the integral over the interval ",
        math(String.raw`[0,t]`),
        " ((R3)(R4) of ",
        ref("remark_real_analysis_facts_R3_R4"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "If ",
        math(String.raw`t = 0`),
        ", then by ",
        ref("sinh_zero"),
        ", ",
        math(String.raw`\sinh t = 0 = t`),
        ". From now on, let ",
        math(String.raw`t > 0`),
        ". By ",
        ref("sinh_derivative"),
        ", ",
        math(String.raw`\sinh`),
        " is differentiable with ",
        math(String.raw`\sinh' = \cosh`),
        ", and ",
        math(String.raw`\cosh`),
        " is differentiable by the rules for derivatives (sums, constant multiples, composition, and ",
        math(String.raw`\exp' = \exp`),
        "), hence continuous.",
      ]),
      displayMath(String.raw`\begin{aligned}
t
&= t - 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to t)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \int_0^t 1\,du
&&(\because\ \text{(R4) applied to }F(u) = u\text{; by the rules for derivatives, }F' = 1)\\
&\leq \int_0^t \cosh u\,du
&&(\because\ \text{monotonicity in (R3), and, for }u \in [0,t]\text{, }1 \leq \cosh u\text{; }\blkref{cosh_at_least_one})\\
&= \sinh t - \sinh 0
&&(\because\ \text{(R4) applied to }F = \sinh\text{; }\blkref{sinh_derivative})\\
&= \sinh t - 0
&&(\because\ \blkref{sinh_zero})\\
&= \sinh t
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to \sinh t)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (5) の前半を独立の主張にし、主張の左辺から始まる一続きの鎖に改めた。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 鎖の 1 行目 t = t − 0 と最後の行 sinh t − 0 = sinh t の名前だけの根拠「ℝ の四則」を、real_minus_zero_is_self（a → t を右辺から左辺へ、a → sinh t）の参照に替えた。式は不変。",
      ],
    },
  },

  {
    id: "critical_claim_sinh_at_most_argument_times_cosh",
    kind: "claim",
    title: { tex: String.raw`\sinh t \leq t\cosh t \quad (t \geq 0)` },
    labels: ["sinh_at_most_argument_times_cosh"],
    lean: ["Ising2D.sinh_at_most_argument_times_cosh"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`t \in \mathbb{R}_{\geq 0}`),
        " of ",
        ref("def_cosh_sinh"),
        ", ",
        math(String.raw`\sinh t \leq t\cosh t`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because the proof uses the integral over the interval ",
        math(String.raw`[0,t]`),
        " ((R3)(R4) of ",
        ref("remark_real_analysis_facts_R3_R4"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "If ",
        math(String.raw`t = 0`),
        ", then by ",
        ref("sinh_zero"),
        ", ",
        math(String.raw`\sinh t = 0 = t\cosh t`),
        ". From now on, let ",
        math(String.raw`t > 0`),
        ". By ",
        ref("cosh_derivative"),
        ", ",
        math(String.raw`\cosh`),
        " is differentiable, so by the differentiation formulas of ",
        ref("remark_real_analysis_facts_R3_R4"),
        " (a differentiable function is continuous), ",
        math(String.raw`\cosh`),
        " is continuous.",
      ]),
      displayMath(String.raw`\begin{aligned}
\sinh t
&= \sinh t - 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to \sinh t)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \sinh t - \sinh 0
&&(\because\ \blkref{sinh_zero})\\
&= \int_0^t \cosh u\,du
&&(\because\ \text{(R4) applied to }F = \sinh\text{; }\blkref{sinh_derivative})\\
&\leq \int_0^t \cosh t\,du
&&(\because\ \text{monotonicity in (R3), and, for }u \in [0,t]\text{, }\cosh u \leq \cosh t\text{; }\blkref{cosh_monotone_on_nonnegative})\\
&= t\cosh t - 0\cdot\cosh t
&&(\because\ \text{(R4) applied to }F(u) = u\cosh t\text{; by the rules for derivatives, }F' = \cosh t)\\
&= t\cosh t - 0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to \cosh t)\bigr)\\
&= t\cosh t
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to t\cosh t)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 cosh_addition_and_half_angle (5) の後半を独立の主張にし、主張の左辺から始まる一続きの鎖に改めた。cosh の単調性は cosh_monotone_on_nonnegative から引く。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 鎖の 1 行目 sinh t = sinh t − 0 の名前だけの根拠「ℝ の四則」を real_minus_zero_is_self（a → sinh t を右辺から左辺へ）の参照に替えた。最後の行 t cosh t − 0·cosh t = t cosh t（0·cosh t = 0 と a − 0 = a の 2 つを「ℝ の四則」1 つで使っていた）を、real_zero_times_is_zero（x → cosh t）の行と real_minus_zero_is_self（a → t cosh t）の行の 2 行に割った。鎖の両端は不変。",
      ],
    },
  },

  {
    id: "critical_claim_zero_in_closed_interval_from_minus_half_pi_to_half_pi",
    kind: "claim",
    title: { tex: String.raw`0 \in [-\pi/2,\pi/2]` },
    labels: ["zero_in_closed_interval_from_minus_half_pi_to_half_pi"],
    lean: ["Ising2D.zero_in_closed_interval_from_minus_half_pi_to_half_pi"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\pi \in \mathbb{R}`),
        " of ",
        ref("arcsin_is_bijection"),
        " (with ",
        math(String.raw`\arcsin(1) = \pi/2`),
        " by ",
        ref("arcsin_of_one_is_half_pi"),
        "), ",
        math(String.raw`0 \in [-\pi/2,\pi/2]`),
        ", that is, ",
        math(String.raw`-\pi/2 \leq 0 \leq \pi/2`),
        " (we use ",
        math(String.raw`\mathbb{R}`),
        " because ",
        math(String.raw`\pi`),
        " is a real number determined by arc length). Here ",
        math(String.raw`-\pi/2`),
        " denotes ",
        math(String.raw`-(\pi/2)`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. ",
        math(String.raw`2`),
        " is ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " of ",
        ref("def_real_two"),
        ". ",
        math(String.raw`2^{-1} \in \mathbb{R}`),
        " is the multiplicative inverse of ",
        math(String.raw`2`),
        " (it exists in the field ",
        math(String.raw`\mathbb{R}`),
        " of ",
        ref("set_and_algebra_notation"),
        " because of ",
        math(String.raw`2 \neq 0`),
        " of ",
        ref("real_two_is_nonzero"),
        "). Applying ",
        ref("real_inverse_of_positive_is_positive"),
        " (",
        math(String.raw`a \to 2`),
        ") to ",
        math(String.raw`0 < 2`),
        " of ",
        ref("real_zero_less_than_two"),
        " gives ",
        math(String.raw`0 < 2^{-1}`),
        ".",
      ]),
      paragraph(["We show the right inequality of the claim, ", math(String.raw`0 \leq \pi/2`), "."]),
      displayMath(String.raw`\begin{aligned}
0
&< \pi\cdot 2^{-1}
&&\bigl(\because\ \blkref{pi_is_positive}\ \text{:}\ 0 < \pi\ \text{, the inequality of the Preparation}\ 0 < 2^{-1}\ \text{, and the fact that in }\mathbb{R}\ \text{a product of positive numbers is positive (}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \pi/2
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to \pi,\ z \to 2)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph(["We show the left inequality of the claim, ", math(String.raw`-\pi/2 \leq 0`), "."]),
      displayMath(String.raw`\begin{aligned}
-\pi/2
&= -\pi/2 + 0
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{in the form}\ x + 0 = x\ (x \to -\pi/2)\ \text{(}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&< -\pi/2 + \pi/2
&&\bigl(\because\ \text{the inequality above}\ 0 < \pi/2\ \text{and, in }\mathbb{R}\ \text{, the compatibility of order and addition}\ x < y \Rightarrow c + x < c + y\ \text{(}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{) with}\ x \to 0,\ y \to \pi/2,\ c \to -\pi/2\bigr)\\
&= \pi/2 + (-\pi/2)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition}\ a + b = b + a\ \text{(}\blkref{set_and_algebra_notation}\text{) with}\ a \to -\pi/2,\ b \to \pi/2\bigr)\\
&= 0
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: additive inverse}\ z + (-z) = 0\ (z \to \pi/2)\bigr)
\end{aligned}`),
      paragraph([
        "Since a strict inequality implies the corresponding non-strict inequality, ",
        math(String.raw`-\pi/2 \leq 0`),
        " and ",
        math(String.raw`0 \leq \pi/2`),
        " hold, and ",
        math(String.raw`0 \in [-\pi/2,\pi/2]`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-08: sine_zero（sin 0 の定義域）・arctan_zero の最後の行・relation_of_gamma_2_theta_tilde の準備の第五の arcsin(0) = 0 の鎖（この鎖は後で外した）が、0 ∈ [−π/2,π/2] を根拠なしに使っていたので足した。arcsin(0) を経ずに arcsin(−1) < arcsin(1) から示すので、sine_zero との循環は無い。cosine_zero の 1 行目（def_cos の定義域）も同じ。",
        "2026-11-08: 証明の準備にあった arcsin(−1) = −π/2・−π/2 < π/2・0 < π の 3 本の鎖を独立の主張 pi_is_positive へ移し、0 < π/2 の鎖の根拠をその参照にした。",
        "2026-11-09: 主張の π の説明を、remark_real_analysis_facts_R3_R4 の円周率の項から、arcsin_is_bijection の π と arcsin_of_one_is_half_pi の参照にした（pi_is_positive と揃えた）。値と主張は不変。",
        "四層のうち記述と SageMath まで。Lean は置かない: 本文の π は弧の長さで定めた実数（arcsin(1) = π/2）で、Lean の Real.pi は定義が違い、本文の arcsin・sin・弧の長さの具体版も Lean に無いので、人手と 1 対 1 の具体版を置けない。",
        "2026-12-06: Lean の具体版 zero_in_closed_interval_from_minus_half_pi_to_half_pi を置いた。π は Lean の Real.pi で読む（pi_squared_numerical_bounds の具体版と同じ読み方）。sine_zero・cosine_zero の具体版がこの主張を引くため。直前の「Lean は置かない」はこの日までの扱いである。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 0 < π/2 の鎖の 1 行目 0 = 0/2 の名前だけの根拠「ℝ で 0/x = 0（x ≠ 0）」を real_zero_divided_is_zero（x → 2）を右辺から左辺へ当てる参照に替えた。式は不変。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 0 < π/2 の鎖の根拠「x < y, c > 0 ⇒ x/c < y/c」は順序体の公理ではなく導いた事実だったので、準備に 0 < 2^{-1}（正の数の逆数は正）を置き、鎖を 0 < π·2^{-1}（正の数どうしの積は正）= π/2（def_real_quotient を右辺から左辺へ）の 2 行に替えた（1 行目の 0 = 0/2 は要らなくなったので外した）。−π/2 < 0 の鎖の a + 0 = a・順序と加法の両立に set_and_algebra_notation の参照を付け、「−a + a = 0」の 1 行を加法の可換則と def_real_difference の加法の逆元の 2 行に割った。鎖の両端と主張は不変。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 準備の 2 ≠ 0・0 < 2 と「ℝ で正の数の逆数は正」の名前だけの根拠を、2 を def_real_two の 1 + 1 と明記したうえで real_two_is_nonzero・real_zero_less_than_two・新しく足した主張 real_inverse_of_positive_is_positive（a → 2）の参照に替えた。準備の結論 0 < 2^{-1} と鎖・主張は不変。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: −π/2 < 0 の鎖の 1 行目で、ℝ の加法の単位元を set_and_algebra_notation で引く根拠が、使った式 −π/2 + 0 = −π/2 を参照の後ろに置き、形と代入を書いていなかったので、000_calculation_formulae_20_29.ts の同じ行と同じ「0 は ℝ の加法の単位元 形 (代入)（参照）」の並びにした（x + 0 = x の x → −π/2 を右辺から左辺へ）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },

  {
    id: "critical_claim_sine_zero",
    kind: "claim",
    title: { tex: String.raw`\sin 0 = 0` },
    labels: ["sine_zero"],
    lean: ["Ising2D.sine_zero"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sin`),
        " of ",
        ref("def_sin"),
        ", ",
        math(String.raw`\sin 0 = 0`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Set ",
        math(String.raw`y_0 := \sin 0 \in [-1,1]`),
        " (by ",
        ref("zero_in_closed_interval_from_minus_half_pi_to_half_pi"),
        ", ",
        math(String.raw`0`),
        " lies in the domain ",
        math(String.raw`[-\pi/2,\pi/2]`),
        " of ",
        math(String.raw`\sin`),
        " in ",
        ref("def_sin"),
        "). By ",
        ref("def_sin"),
        ", ",
        math(String.raw`\arcsin(y_0) = 0`),
        ". Suppose that ",
        math(String.raw`y_0 > 0`),
        ". Then ",
        math(String.raw`-y_0 \in [-1,0)`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\arcsin(-y_0)
&= -\arcsin(-(-y_0))
&&(\because\ \blkref{def_arcsin}\ \text{: the second formula; }-1 \leq -y_0 < 0)\\
&= -\arcsin(y_0)
&&(\because\ -(-y_0) = y_0)\\
&= -0
&&(\because\ \arcsin(y_0) = 0)\\
&= 0
\end{aligned}`),
      paragraph([
        "On the other hand, since ",
        math(String.raw`-y_0 < y_0`),
        ", the strict monotonicity in ",
        ref("arcsin_is_bijection"),
        " gives ",
        math(String.raw`\arcsin(-y_0) < \arcsin(y_0) = 0`),
        ", a contradiction. Suppose that ",
        math(String.raw`y_0 < 0`),
        ". Then ",
        math(String.raw`y_0 \in [-1,0)`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\arcsin(-y_0)
&= -(-\arcsin(-y_0))
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= -\arcsin(y_0)
&&(\because\ \blkref{def_arcsin}\ \text{: the second formula; }-1 \leq y_0 < 0)\\
&= -0
&&(\because\ \arcsin(y_0) = 0)\\
&= 0
\end{aligned}`),
      paragraph([
        "On the other hand, since ",
        math(String.raw`y_0 < -y_0`),
        ", the strict monotonicity in ",
        ref("arcsin_is_bijection"),
        " gives ",
        math(String.raw`0 = \arcsin(y_0) < \arcsin(-y_0)`),
        ", a contradiction. Hence ",
        math(String.raw`y_0 = 0`),
        ", that is, ",
        math(String.raw`\sin 0 = 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: elementary_sine_bounds を分けるときに、積分の端点 0 での値に要るので足した。",
      ],
    },
  },

  {
    id: "critical_claim_arctan_zero",
    kind: "claim",
    title: { tex: String.raw`\arctan 0 = 0` },
    labels: ["arctan_zero"],
    lean: ["Ising2D.arctan_zero"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\arctan`),
        " of ",
        ref("def_arctan"),
        ", its value at ",
        math(String.raw`0 \in \mathbb{R}`),
        " is ",
        math(String.raw`\arctan 0 = 0`),
        " (we use ",
        math(String.raw`\mathbb{R}`),
        " because the domain and range of ",
        math(String.raw`\arctan`),
        " are real).",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\arctan 0
&= \arcsin\!\left(\frac{0}{\sqrt{1+0^2}^{(\mathbb{R}_{\geq 0})}}\right)
&&(\because\ \blkref{def_arctan}\ \text{with}\ x \to 0)\\
&= \arcsin\!\left(\frac{0}{\sqrt{1+0\cdot 0}^{(\mathbb{R}_{\geq 0})}}\right)
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ \text{with}\ r \to 0\bigr)\\
&= \arcsin\!\left(\frac{0}{\sqrt{1+0}^{(\mathbb{R}_{\geq 0})}}\right)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\bigr)\\
&= \arcsin\!\left(\frac{0}{\sqrt{1}^{(\mathbb{R}_{\geq 0})}}\right)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{in the form}\ x + 0 = x\ (x \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \arcsin\!\left(\frac{0}{1}\right)
&&\bigl(\because\ \blkref{sqrt_of_real_one_is_one}\bigr)\\
&= \arcsin(0)
&&\bigl(\because\ \blkref{real_zero_divided_is_zero}\ (x \to 1\text{; }1 \neq 0\ \text{follows from the axiom of the field }\mathbb{R}\ (\blkref{set_and_algebra_notation})\ \text{:}\ 0 \neq 1)\bigr)\\
&= \arcsin(\sin 0)
&&(\because\ \blkref{sine_zero})\\
&= 0
&&\bigl(\because\ \blkref{def_sin}\ \text{applied with}\ 0 \in [-\pi/2,\pi/2]\ (\blkref{zero_in_closed_interval_from_minus_half_pi_to_half_pi})\ \text{}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-08: relation_of_gamma_2_theta_tilde の準備の第五にあった arctan 0 の鎖を独立の主張にした。inverse_of_sqrt_cc の φ_polar(1_C) の鎖と relation_of_gamma_2_theta_tilde の (3)(4) の鎖が引く。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 3 行目 0·0 = 0 の名前だけの根拠「ℝ で 0·x = 0（ℝ は体）」を real_zero_times_is_zero（x → 0）の参照に替えた。式は不変。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 6 行目 0/1 = 0 の名前だけの根拠「ℝ で 0/x = 0（x ≠ 0）（ℝ は体）」を real_zero_divided_is_zero（x → 1）の参照に替えた。式は不変。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 4 行目の名前だけの根拠「ℝ で a + 0 = a」を set_and_algebra_notation の加法の単位元の参照に替え、6 行目の 1 ≠ 0 に体の公理 0 ≠ 1（set_and_algebra_notation）の根拠を付けた。式は不変。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 4 行目で、ℝ の加法の単位元を set_and_algebra_notation で引く根拠が、使った式 1 + 0 = 1 を参照の後ろに置き、形と代入を書いていなかったので、000_calculation_formulae_20_29.ts の同じ行と同じ「0 は ℝ の加法の単位元 形 (代入)（参照）」の並びにした（x + 0 = x の x → 1）。式・鎖の両端・段数は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },

  {
    id: "critical_claim_cosine_zero",
    kind: "claim",
    title: { tex: String.raw`\cos 0 = 1` },
    labels: ["cosine_zero"],
    lean: ["Ising2D.cosine_zero"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\cos`),
        " of ",
        ref("def_cos"),
        ", ",
        math(String.raw`\cos 0 = 1`),
        ".",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\cos 0
&= \sqrt{1-(\sin 0)^2}^{(\mathbb{R}_{\geq 0})}
&&\bigl(\because\ \blkref{def_cos}\ \text{with}\ \theta \to 0\text{; }0 \in [-\pi/2,\pi/2]\ \text{by}\ \blkref{zero_in_closed_interval_from_minus_half_pi_to_half_pi}\bigr)\\
&= \sqrt{1-0^2}^{(\mathbb{R}_{\geq 0})}
&&(\because\ \blkref{sine_zero})\\
&= \sqrt{1-0\cdot 0}^{(\mathbb{R}_{\geq 0})}
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to 0)\bigr)\\
&= \sqrt{1-0}^{(\mathbb{R}_{\geq 0})}
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\bigr)\\
&= \sqrt{1}^{(\mathbb{R}_{\geq 0})}
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 1)\bigr)\\
&= 1
&&(\because\ \blkref{sqrt_of_real_one_is_one})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: elementary_sine_bounds を分けるときに、積分の端点 0 での値に要るので足した。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 鎖の最後の行 √1 = 1 が 1 ≥ 0・1^2 = 1・definition_of_sqrt_r_positive の一意性を 1 行で使っていたので、sqrt_of_real_one_is_one の参照にした。値と主張は不変。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 「ℝ の四則」1 行（0^2 = 0・1 − 0 = 1 を 1 行で使っていた）を、square_of_real_number_is_product（r → 0）、ℝ で 0·x = 0（x → 0）、ℝ で a − 0 = a（a → 1）の 3 行に割った。値と主張は不変。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 4 行目 0·0 = 0 の名前だけの根拠「ℝ で 0·x = 0（ℝ は体）」を real_zero_times_is_zero（x → 0）の参照に替えた。式は不変。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 5 行目 1 − 0 = 1 の名前だけの根拠「ℝ で a − 0 = a（ℝ は体）」を real_minus_zero_is_self（a → 1）の参照に替えた。式は不変。",
      ],
    },
  },

  {
    id: "critical_claim_sine_of_half_pi_is_one",
    kind: "claim",
    title: { tex: String.raw`\sin(\pi/2) = 1` },
    labels: ["sine_of_half_pi_is_one"],
    lean: ["Ising2D.sine_of_half_pi_is_one"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sin`),
        " of ",
        ref("def_sin"),
        " and ",
        math(String.raw`\pi \in \mathbb{R}`),
        " of ",
        ref("arcsin_is_bijection"),
        ", ",
        math(String.raw`\sin(\pi/2) = 1`),
        " (we use ",
        math(String.raw`\mathbb{R}`),
        " because the domain of ",
        math(String.raw`\sin`),
        " and ",
        math(String.raw`\pi`),
        " are real).",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\sin(\pi/2)
&= \sin(\arcsin(1))
&&(\because\ \blkref{arcsin_of_one_is_half_pi}\ \text{from the right-hand side to the left-hand side})\\
&= 1
&&(\because\ \pi/2 = \arcsin(1) \in [-\pi/2,\pi/2]\ (\blkref{arcsin_is_bijection}\ \text{: range})\ \text{, so in}\ \blkref{def_sin}\ \text{the number}\ y\ \text{is unique; }\arcsin(1) = \pi/2\ \text{, so}\ y = 1)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-16（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p23)。cos(π/2)・sin(π/2) を主張にする件）: relation_of_gamma_2_theta_tilde の準備の第五にあった sin(π/2) = 1 の鎖を独立の主張にした。1 行目の根拠に「右辺から左辺へ」を添えた（式は不変）。(5) の主の鎖が引く。",
        "四層のうち記述と SageMath まで。Lean は置かない: 本文の sin は弧の長さで定めた arcsin の逆で、Lean の Real.sin・Real.pi とは定義が違い、本文の弧の長さの具体版も Lean に無いので、人手と 1 対 1 の具体版を置けない（arcsin_of_one_is_half_pi と同じ理由）。",
        "2026-12-06: 直前の注の理由は、この日の扱いと食い違う。この日に sine_zero・cosine_zero・cosine_at_most_one・zero_in_closed_interval_from_minus_half_pi_to_half_pi などの具体版を、本文の sin・cos・π を Lean の Real.sin・Real.cos・Real.pi で、def_sin・def_arcsin・arcsin_is_bijection を mathlib の Real.arcsin の性質（Real.arcsin_sin・Real.arcsin_neg・Real.strictMonoOn_arcsin）で読んで置いた。同じ読み方なら、この主張の鎖も arcsin_of_one_is_half_pi を Real.arcsin_one で、def_sin を Real.sin_arcsin で読んで写せるので、「定義が違うので置けない」はこの主張だけを区別する理由にならない。この主張に具体版が無いことに、数学上の理由は無い。",
      ],
    },
  },

  {
    id: "critical_claim_cosine_of_half_pi_is_zero",
    kind: "claim",
    title: { tex: String.raw`\cos(\pi/2) = 0` },
    labels: ["cosine_of_half_pi_is_zero"],
    lean: ["Ising2D.cosine_of_half_pi_is_zero"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\cos`),
        " of ",
        ref("def_cos"),
        " and ",
        math(String.raw`\pi \in \mathbb{R}`),
        " of ",
        ref("arcsin_is_bijection"),
        ", ",
        math(String.raw`\cos(\pi/2) = 0`),
        " (we use ",
        math(String.raw`\mathbb{R}`),
        " because the domain of ",
        math(String.raw`\cos`),
        " and ",
        math(String.raw`\pi`),
        " are real).",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\cos(\pi/2)
&= \sqrt{1-(\sin(\pi/2))^2}^{(\mathbb{R}_{\geq 0})}
&&\bigl(\because\ \blkref{def_cos}\ \text{with}\ \theta \to \pi/2\text{; }\pi/2 = \arcsin(1) \in [-\pi/2,\pi/2]\ \text{by}\ \blkref{arcsin_of_one_is_half_pi}\ \text{and the range in}\ \blkref{arcsin_is_bijection}\ \text{}\bigr)\\
&= \sqrt{1-1^2}^{(\mathbb{R}_{\geq 0})}
&&(\because\ \blkref{sine_of_half_pi_is_one})\\
&= \sqrt{1-1}^{(\mathbb{R}_{\geq 0})}
&&\bigl(\because\ \blkref{power_of_real_one_is_one}\ \text{with}\ m \to 2\bigr)\\
&= \sqrt{0}^{(\mathbb{R}_{\geq 0})}
&&\bigl(\because\ \mathbb{R}\ \text{:}\ a - a = 0\ \text{(}\mathbb{R}\ \text{is a field, }\blkref{set_and_algebra_notation}\text{) with}\ a \to 1\bigr)\\
&= 0
&&\bigl(\because\ \blkref{sqrt_of_real_zero_is_zero}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-16（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p23)。cos(π/2)・sin(π/2) を主張にする件）: relation_of_gamma_2_theta_tilde の準備の第五にあった cos(π/2) = 0 の鎖を独立の主張にした。1 行目の根拠に、def_cos の定義域に π/2 が入る理由（arcsin_of_one_is_half_pi と arcsin_is_bijection の値域）を足し、2 行目の「上の sin(π/2) = 1」を sine_of_half_pi_is_one の参照にした。値と鎖の式は不変。",
        "四層のうち記述と SageMath まで。Lean は置かない（sine_of_half_pi_is_one と同じ理由）。",
        "2026-12-06: 直前の注の理由は、この日の扱いと食い違う（sine_of_half_pi_is_one の 2026-12-06 の注と同じ）。この主張の鎖も、def_cos を Real.cos_eq_sqrt_one_sub_sin_sq（cosine_at_most_one の具体版と同じ読み方）で読めば写せる。この主張に具体版が無いことに、数学上の理由は無い。",
      ],
    },
  },

  {
    id: "critical_claim_cosine_at_most_one",
    kind: "claim",
    title: { tex: String.raw`\cos v \leq 1` },
    labels: ["cosine_at_most_one"],
    lean: ["Ising2D.cosine_at_most_one"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\cos`),
        " of ",
        ref("def_cos"),
        ", if ",
        math(String.raw`v \in [-\pi/2,\pi/2]`),
        ", then ",
        math(String.raw`\cos v \leq 1`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Set ",
        math(String.raw`c := \cos v \in \mathbb{R}`),
        ". By ",
        ref("def_cos"),
        " and ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`c \geq 0`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
c^2
&= \left(\sqrt{1-(\sin v)^2}^{(\mathbb{R}_{\geq 0})}\right)^2
&&(\because\ \blkref{def_cos})\\
&= 1-(\sin v)^2
&&(\because\ \blkref{definition_of_sqrt_r_positive})\\
&\leq 1
&&(\because\ (\sin v)^2 \geq 0)
\end{aligned}`),
      paragraph([
        "holds. Suppose that ",
        math(String.raw`1 < c`),
        ". Then ",
        math(String.raw`c > 1 > 0`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
c^2
&= c \cdot c\\
&> 1 \cdot c
&&(\because\ 1 < c\ \text{with both sides multiplied by}\ c > 0\ \text{})\\
&> 1 \cdot 1
&&(\because\ 1 < c\ \text{with both sides multiplied by}\ 1 > 0\ \text{})\\
&= 1
\end{aligned}`),
      paragraph([
        "which contradicts ",
        math(String.raw`c^2 \leq 1`),
        ". Hence ",
        math(String.raw`c \leq 1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: elementary_sine_bounds を分けるときに、被積分関数 1 - cos v の符号に要るので足した。",
      ],
    },
  },

  {
    id: "critical_claim_argument_minus_sine_nonnegative",
    kind: "claim",
    title: { tex: String.raw`t - \sin t \geq 0 \quad (0 \leq t \leq \pi/2)` },
    labels: ["argument_minus_sine_nonnegative"],
    lean: ["Ising2D.argument_minus_sine_nonnegative"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sin`),
        " of ",
        ref("def_sin"),
        ", if ",
        math(String.raw`t \in [0,\pi/2]`),
        ", then ",
        math(String.raw`t - \sin t \geq 0`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because the proof uses the integral over the interval ",
        math(String.raw`[0,t]`),
        " ((R3)(R4) of ",
        ref("remark_real_analysis_facts_R3_R4"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "If ",
        math(String.raw`t = 0`),
        ", then by ",
        ref("sine_zero"),
        ", ",
        math(String.raw`t - \sin t = 0 - 0 = 0`),
        ". From now on, let ",
        math(String.raw`t > 0`),
        ". Since ",
        math(String.raw`[0,t] \subset [-\pi/2,\pi/2]`),
        ", by the rules for derivatives and the derivatives of the sine and the cosine in ",
        ref("remark_real_analysis_facts_R3_R4"),
        ", ",
        math(String.raw`F(u) := u - \sin u`),
        " is differentiable on ",
        math(String.raw`[0,t]`),
        " with ",
        math(String.raw`F'(u) = 1 - \cos u`),
        ", and since ",
        math(String.raw`\cos`),
        " is differentiable, ",
        math(String.raw`F'`),
        " is continuous.",
      ]),
      displayMath(String.raw`\begin{aligned}
t - \sin t
&= (t - \sin t) - (0 - \sin 0)
&&(\because\ \blkref{sine_zero}\ \text{gives}\ 0 - \sin 0 = 0)\\
&= \int_0^t (1 - \cos u)\,du
&&(\because\ \text{(R4) applied to}\ F\ \text{})\\
&\geq \int_0^t 0\,du
&&(\because\ \text{monotonicity in (R3), and, for }u \in [0,t]\ \text{,}\ 1 - \cos u \geq 0\text{; }\blkref{cosine_at_most_one})\\
&= 0 - 0
&&(\because\ \text{(R4) applied to the constant function}\ 0\ \text{; by the rules for derivatives, its derivative is}\ 0)\\
&= 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 elementary_sine_bounds の Step 1 を独立の主張にした。sin の定義域が [-π/2, π/2] なので t の範囲を t ≥ 0 から [0, π/2] に改め、端点 0 での値と 1 - cos u ≥ 0 の根拠を足した。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 鎖の最後の行 0 − 0 = 0 に根拠が無かったので、real_minus_zero_is_self（a → 0）の参照を付けた。式は不変。",
      ],
    },
  },

  {
    id: "critical_claim_cosine_quadratic_lower_bound",
    kind: "claim",
    title: { tex: String.raw`\cos t - 1 + \tfrac{t^2}{2} \geq 0 \quad (0 \leq t \leq \pi/2)` },
    labels: ["cosine_quadratic_lower_bound"],
    lean: ["Ising2D.cosine_quadratic_lower_bound"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\cos`),
        " of ",
        ref("def_cos"),
        ", if ",
        math(String.raw`t \in [0,\pi/2]`),
        ", then ",
        math(String.raw`\cos t - 1 + \tfrac{t^2}{2} \geq 0`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because the proof uses the integral over the interval ",
        math(String.raw`[0,t]`),
        " ((R3)(R4) of ",
        ref("remark_real_analysis_facts_R3_R4"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "If ",
        math(String.raw`t = 0`),
        ", then by ",
        ref("cosine_zero"),
        ", ",
        math(String.raw`\cos t - 1 + \tfrac{t^2}{2} = 1 - 1 + 0 = 0`),
        ". From now on, let ",
        math(String.raw`t > 0`),
        ". Since ",
        math(String.raw`[0,t] \subset [-\pi/2,\pi/2]`),
        ", by the rules for derivatives and the derivatives of the sine and the cosine in ",
        ref("remark_real_analysis_facts_R3_R4"),
        ", ",
        math(String.raw`G(u) := \cos u - 1 + \tfrac{u^2}{2}`),
        " is differentiable on ",
        math(String.raw`[0,t]`),
        " with ",
        math(String.raw`G'(u) = -\sin u + u = u - \sin u`),
        ", and since ",
        math(String.raw`\sin`),
        " is differentiable, ",
        math(String.raw`G'`),
        " is continuous.",
      ]),
      displayMath(String.raw`\begin{aligned}
\cos t - 1 + \frac{t^2}{2}
&= \left(\cos t - 1 + \frac{t^2}{2}\right) - \left(\cos 0 - 1 + \frac{0^2}{2}\right)
&&(\because\ \blkref{cosine_zero}\ \text{gives}\ \cos 0 - 1 + \tfrac{0^2}{2} = 0)\\
&= \int_0^t (u - \sin u)\,du
&&(\because\ \text{(R4) applied to}\ G\ \text{})\\
&\geq \int_0^t 0\,du
&&(\because\ \text{monotonicity in (R3), and, for }u \in [0,t]\ \text{,}\ u - \sin u \geq 0\text{; }\blkref{argument_minus_sine_nonnegative})\\
&= 0 - 0
&&(\because\ \text{(R4) applied to the constant function}\ 0\ \text{; by the rules for derivatives, its derivative is}\ 0)\\
&= 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 elementary_sine_bounds の Step 2 の前半を独立の主張にした。t の範囲を [0, π/2] に改め、端点 0 での値と導関数の根拠を足した。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 鎖の最後の行 0 − 0 = 0 に根拠が無かったので、real_minus_zero_is_self（a → 0）の参照を付けた。式は不変。",
      ],
    },
  },

  {
    id: "critical_claim_sine_cubic_lower_bound",
    kind: "claim",
    title: { tex: String.raw`\sin t - t + \tfrac{t^3}{6} \geq 0 \quad (0 \leq t \leq \pi/2)` },
    labels: ["sine_cubic_lower_bound"],
    lean: ["Ising2D.sine_cubic_lower_bound"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sin`),
        " of ",
        ref("def_sin"),
        ", if ",
        math(String.raw`t \in [0,\pi/2]`),
        ", then ",
        math(String.raw`\sin t - t + \tfrac{t^3}{6} \geq 0`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because the proof uses the integral over the interval ",
        math(String.raw`[0,t]`),
        " ((R3)(R4) of ",
        ref("remark_real_analysis_facts_R3_R4"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "If ",
        math(String.raw`t = 0`),
        ", then by ",
        ref("sine_zero"),
        ", ",
        math(String.raw`\sin t - t + \tfrac{t^3}{6} = 0 - 0 + 0 = 0`),
        ". From now on, let ",
        math(String.raw`t > 0`),
        ". Since ",
        math(String.raw`[0,t] \subset [-\pi/2,\pi/2]`),
        ", by the rules for derivatives and the derivatives of the sine and the cosine in ",
        ref("remark_real_analysis_facts_R3_R4"),
        ", ",
        math(String.raw`H(v) := \sin v - v + \tfrac{v^3}{6}`),
        " is differentiable on ",
        math(String.raw`[0,t]`),
        " with ",
        math(String.raw`H'(v) = \cos v - 1 + \tfrac{v^2}{2}`),
        ", and since ",
        math(String.raw`\cos`),
        " is differentiable, ",
        math(String.raw`H'`),
        " is continuous.",
      ]),
      displayMath(String.raw`\begin{aligned}
\sin t - t + \frac{t^3}{6}
&= \left(\sin t - t + \frac{t^3}{6}\right) - \left(\sin 0 - 0 + \frac{0^3}{6}\right)
&&(\because\ \blkref{sine_zero}\ \text{gives}\ \sin 0 - 0 + \tfrac{0^3}{6} = 0)\\
&= \int_0^t \left(\cos v - 1 + \frac{v^2}{2}\right)dv
&&(\because\ \text{(R4) applied to}\ H\ \text{})\\
&\geq \int_0^t 0\,dv
&&(\because\ \text{monotonicity in (R3), and, for }v \in [0,t]\ \text{,}\ \cos v - 1 + \tfrac{v^2}{2} \geq 0\text{; }\blkref{cosine_quadratic_lower_bound})\\
&= 0 - 0
&&(\because\ \text{(R4) applied to the constant function}\ 0\ \text{; by the rules for derivatives, its derivative is}\ 0)\\
&= 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 elementary_sine_bounds の Step 2 の後半を独立の主張にした。t の範囲を [0, π/2] に改め、端点 0 での値と導関数の根拠を足した。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 鎖の最後の行 0 − 0 = 0 に根拠が無かったので、real_minus_zero_is_self（a → 0）の参照を付けた。式は不変。",
      ],
    },
  },

  {
    id: "critical_claim_pi_squared_numerical_bounds",
    kind: "claim",
    title: { tex: String.raw`9.8696 \leq \pi^2 \leq 9.8697` },
    labels: ["pi_squared_numerical_bounds"],
    lean: ["Ising2D.pi_squared_numerical_bounds"],
    statement: [
      paragraph([
        "Under the numerical estimate of pi in ",
        ref("remark_real_analysis_facts_R3_R4"),
        ", ",
        math(String.raw`9.8696 \leq \pi^2 \leq 9.8697`),
        " (",
        math(String.raw`\pi \in \mathbb{R}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "By the numerical estimate of pi in ",
        ref("remark_real_analysis_facts_R3_R4"),
        ", ",
        math(String.raw`0 < 3.141592 \leq \pi \leq 3.141593`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\pi^2
&= \pi \cdot \pi\\
&\geq 3.141592 \cdot \pi
&&(\because\ 3.141592 \leq \pi\ \text{with both sides multiplied by}\ \blkref{pi_is_positive}\ \text{:}\ \pi > 0\ \text{})\\
&\geq 3.141592 \cdot 3.141592
&&(\because\ 3.141592 \leq \pi\ \text{with both sides multiplied by}\ 3.141592 > 0\ \text{})\\
&= 9.869600294464
&&(\because\ \mathbb{Q}\ \text{: product})\\
&\geq 9.8696
&&(\because\ \mathbb{Q}\ \text{: comparison})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\pi^2
&= \pi \cdot \pi\\
&\leq 3.141593 \cdot \pi
&&(\because\ \pi \leq 3.141593\ \text{with both sides multiplied by}\ \blkref{pi_is_positive}\ \text{:}\ \pi > 0\ \text{})\\
&\leq 3.141593 \cdot 3.141593
&&(\because\ \pi \leq 3.141593\ \text{with both sides multiplied by}\ 3.141593 > 0\ \text{})\\
&= 9.869606577649
&&(\because\ \mathbb{Q}\ \text{: product})\\
&\leq 9.8697
&&(\because\ \mathbb{Q}\ \text{: comparison})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明のゴールラインの確認、二回目）: 準備の「円周率の数値の評価より」を remark_real_analysis_facts_R3_R4 の参照にした。値と主張は不変。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 根拠「π > 0」の 2 行を pi_is_positive の参照にした。値と主張は不変。",
        "2026-11-02: 旧 elementary_sine_bounds が根拠なしで使っていた 9.8696 ≤ π² ≤ 9.8697 を、外部から持ち込む円周率の数値の評価から導く主張にした。",
      ],
    },
  },

  {
    id: "critical_definition_sine_bound_constant",
    kind: "definition",
    title: { tex: String.raw`c_0 := 1 - \tfrac{\pi^2}{24}` },
    labels: ["def_sine_bound_constant"],
    lean: ["Ising2D.c0"],
    statement: [
      paragraph([
        "Define ",
        math(String.raw`c_0 := 1 - \dfrac{\pi^2}{24} \in \mathbb{R}`),
        " (we use ",
        math(String.raw`\mathbb{R}`),
        " because ",
        math(String.raw`\pi`),
        " is a real number).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 elementary_sine_bounds の主張の中で置いていた c_0 を独立の定義にした。",
      ],
    },
  },

  {
    id: "critical_claim_sine_bound_constant_numerical_bounds",
    kind: "claim",
    title: { tex: String.raw`0.5887 \leq c_0 \leq 0.5888` },
    labels: ["sine_bound_constant_numerical_bounds"],
    lean: ["Ising2D.c0_bounds"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`c_0`),
        " of ",
        ref("def_sine_bound_constant"),
        ", ",
        math(String.raw`0.5887 \leq c_0 \leq 0.5888`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "From ",
        math(String.raw`9.8696 \leq \pi^2 \leq 9.8697`),
        " of ",
        ref("pi_squared_numerical_bounds"),
        ", we obtain the following.",
      ]),
      displayMath(String.raw`\frac{9.8696}{24} \leq \frac{\pi^2}{24} \leq \frac{9.8697}{24}
\qquad (\because\ \text{dividing each side by}\ 24 > 0\ \text{})`),
      displayMath(String.raw`-\frac{9.8697}{24} \leq -\frac{\pi^2}{24} \leq -\frac{9.8696}{24}
\qquad (\because\ \text{multiplying each side by}\ -1 < 0\ \text{reverses the inequalities})`),
      displayMath(String.raw`1-\frac{9.8697}{24} \leq 1-\frac{\pi^2}{24} \leq 1-\frac{9.8696}{24}
\qquad (\because\ \text{adding}\ 1\ \text{to each side})`),
      displayMath(String.raw`\begin{aligned}
c_0
&= 1-\frac{\pi^2}{24}
&&(\because\ \blkref{def_sine_bound_constant})\\
&\geq 1-\frac{9.8697}{24}
&&(\because\ \text{the left part of the third inequality above})\\
&= \frac{14.1303}{24}
&&(\because\ \mathbb{Q}\ \text{: arithmetic operations})\\
&\geq \frac{14.1288}{24}
&&(\because\ 14.1288 \leq 14.1303\ \text{with both sides divided by}\ 24 > 0\ \text{})\\
&= 0.5887
&&(\because\ \mathbb{Q}\ \text{: arithmetic operations; }0.5887 \cdot 24 = 14.1288)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
c_0
&= 1-\frac{\pi^2}{24}
&&(\because\ \blkref{def_sine_bound_constant})\\
&\leq 1-\frac{9.8696}{24}
&&(\because\ \text{the right part of the third inequality above})\\
&= \frac{14.1304}{24}
&&(\because\ \mathbb{Q}\ \text{: arithmetic operations})\\
&\leq \frac{14.1312}{24}
&&(\because\ 14.1304 \leq 14.1312\ \text{with both sides divided by}\ 24 > 0\ \text{})\\
&= 0.5888
&&(\because\ \mathbb{Q}\ \text{: arithmetic operations; }0.5888 \cdot 24 = 14.1312)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 elementary_sine_bounds の c_0 の数値評価を独立の主張にし、有理数の四則と大小比較の行を分けた。",
      ],
    },
  },

  {
    id: "critical_008_claim_elementary_sine_bounds",
    kind: "claim",
    origin: { path: SRC, ordinal: 10 },
    title: { tex: String.raw`\tfrac{\theta}{2} - \sin\tfrac{\theta}{2} \leq \tfrac{\theta^3}{48} \quad (0 \leq \theta \leq \pi)` },
    labels: ["elementary_sine_bounds"],
    lean: ["Ising2D.elementary_sine_bounds_cube"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sin`),
        " of ",
        ref("def_sin"),
        ", if ",
        math(String.raw`\theta \in [0,\pi]`),
        ", then ",
        math(String.raw`\tfrac{\theta}{2} - \sin\tfrac{\theta}{2} \leq \tfrac{\theta^3}{48}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Dividing each side of ",
        math(String.raw`0 \leq \theta \leq \pi`),
        " by ",
        math(String.raw`2 > 0`),
        " gives ",
        math(String.raw`\tfrac{\theta}{2} \in [0,\tfrac{\pi}{2}]`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\frac{\theta}{2} - \sin\frac{\theta}{2}
&= \frac{1}{6}\left(\frac{\theta}{2}\right)^3 - \left(\sin\frac{\theta}{2} - \frac{\theta}{2} + \frac{1}{6}\left(\frac{\theta}{2}\right)^3\right)
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&\leq \frac{1}{6}\left(\frac{\theta}{2}\right)^3 - 0
&&(\because\ \blkref{sine_cubic_lower_bound}\ \text{applied to}\ t = \tfrac{\theta}{2}\ \text{})\\
&= \frac{1}{6}\left(\frac{\theta}{2}\right)^3
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to \tfrac{1}{6}(\tfrac{\theta}{2})^3)\bigr)\\
&= \frac{\theta^3}{48}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 1 ブロック 1 主張にするため、一般の t の三つの評価（argument_minus_sine_nonnegative・cosine_quadratic_lower_bound・sine_cubic_lower_bound）、c_0 の定義と数値評価、c_0 θ/2 ≤ sin(θ/2) ≤ θ/2（sine_half_angle_linear_bounds）を別のブロックへ分け、このブロックには上側の θ³/48 の評価だけを残した（下側 0 ≤ θ/2 - sin(θ/2) は argument_minus_sine_nonnegative の当てはめなので主張から外した）。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 第 1 式の上からの評価の最後の行 (1/6)(θ/2)³ − 0 = θ³/48（a − 0 = a と (1/6)(θ/2)³ = θ³/48 の 2 つを「ℝ の四則」1 つで使っていた）を、real_minus_zero_is_self（a → (1/6)(θ/2)³）の行と「ℝ の四則」の行の 2 行に割った。鎖の両端は不変。Lean の具体版 elementary_sine_bounds_cube は鎖の行を一つずつ写していない（linarith で閉じる）ので変えていない。",
        "2026-12-06: Lean の具体版 elementary_sine_bounds_cube を、第 1 式の上からの評価の鎖どおりに書き直した（sine_cubic_lower_bound を t = θ/2 に当てる行、real_minus_zero_is_self の行、ℝ の四則の行）。直前の注の「鎖の行を一つずつ写していない」はこの日までの扱いである。本文は変えていない。",
      ],
    },
  },

  {
    id: "critical_claim_sine_half_angle_linear_bounds",
    kind: "claim",
    title: { tex: String.raw`c_0\tfrac{\theta}{2} \leq \sin\tfrac{\theta}{2} \leq \tfrac{\theta}{2} \quad (0 \leq \theta \leq \pi)` },
    labels: ["sine_half_angle_linear_bounds"],
    lean: ["Ising2D.elementary_sine_bounds_linear"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sin`),
        " of ",
        ref("def_sin"),
        " and ",
        math(String.raw`c_0`),
        " of ",
        ref("def_sine_bound_constant"),
        ", if ",
        math(String.raw`\theta \in [0,\pi]`),
        ", then ",
        math(String.raw`c_0\tfrac{\theta}{2} \leq \sin\tfrac{\theta}{2} \leq \tfrac{\theta}{2}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Dividing each side of ",
        math(String.raw`0 \leq \theta \leq \pi`),
        " by ",
        math(String.raw`2 > 0`),
        " gives ",
        math(String.raw`0 \leq \tfrac{\theta}{2} \leq \tfrac{\pi}{2}`),
        ". Moreover, from ",
        math(String.raw`0 < \pi`),
        " of ",
        ref("pi_is_positive"),
        " and ",
        math(String.raw`0 < \tfrac{1}{2}`),
        " (comparison of rational numbers), since in ",
        math(String.raw`\mathbb{R}`),
        " a product of positive numbers is positive (",
        math(String.raw`\mathbb{R}`),
        " is an ordered field, ",
        ref("set_and_algebra_notation"),
        "), we have ",
        math(String.raw`0 < \tfrac{\pi}{2}`),
        ". From these we obtain the following.",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\frac{\theta}{2}\right)^2
&= \frac{\theta}{2}\cdot\frac{\theta}{2}\\
&\leq \frac{\theta}{2}\cdot\frac{\pi}{2}
&&(\because\ \tfrac{\theta}{2} \leq \tfrac{\pi}{2}\ \text{with both sides multiplied by}\ \tfrac{\theta}{2} \geq 0\ \text{})\\
&\leq \frac{\pi}{2}\cdot\frac{\pi}{2}
&&(\because\ \tfrac{\theta}{2} \leq \tfrac{\pi}{2}\ \text{with both sides multiplied by}\ \tfrac{\pi}{2} > 0\ \text{from the preparation above})\\
&= \frac{\pi^2}{4}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})
\end{aligned}`),
      paragraph(["Using this, we obtain the following."]),
      displayMath(String.raw`-\frac{1}{6}\left(\frac{\theta}{2}\right)^2 \geq -\frac{1}{6}\cdot\frac{\pi^2}{4}
\qquad (\because\ (\tfrac{\theta}{2})^2 \leq \tfrac{\pi^2}{4}\ \text{with both sides multiplied by}\ -\tfrac{1}{6} < 0\ \text{, which reverses the inequality})`),
      displayMath(String.raw`1 - \frac{1}{6}\left(\frac{\theta}{2}\right)^2 \geq 1 - \frac{1}{6}\cdot\frac{\pi^2}{4}
\qquad (\because\ \text{the preceding inequality with}\ 1\ \text{added to both sides})`),
      paragraph(["The upper estimate is as follows."]),
      displayMath(String.raw`\begin{aligned}
\sin\frac{\theta}{2}
&= \frac{\theta}{2} - \left(\frac{\theta}{2} - \sin\frac{\theta}{2}\right)
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&\leq \frac{\theta}{2} - 0
&&(\because\ \blkref{argument_minus_sine_nonnegative}\ \text{applied to}\ t = \tfrac{\theta}{2}\ \text{})\\
&= \frac{\theta}{2}
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to \tfrac{\theta}{2})\bigr)
\end{aligned}`),
      paragraph(["The lower estimate is as follows."]),
      displayMath(String.raw`\begin{aligned}
\sin\frac{\theta}{2}
&= \left(\frac{\theta}{2} - \frac{1}{6}\left(\frac{\theta}{2}\right)^3\right) + \left(\sin\frac{\theta}{2} - \frac{\theta}{2} + \frac{1}{6}\left(\frac{\theta}{2}\right)^3\right)
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&\geq \frac{\theta}{2} - \frac{1}{6}\left(\frac{\theta}{2}\right)^3 + 0
&&(\because\ \blkref{sine_cubic_lower_bound}\ \text{applied to}\ t = \tfrac{\theta}{2}\ \text{})\\
&= \frac{\theta}{2}\left(1 - \frac{1}{6}\left(\frac{\theta}{2}\right)^2\right)
&&(\because\ \mathbb{R}\ \text{: distributivity})\\
&\geq \frac{\theta}{2}\left(1 - \frac{1}{6}\cdot\frac{\pi^2}{4}\right)
&&(\because\ \text{the inequality above}\ 1 - \tfrac{1}{6}(\tfrac{\theta}{2})^2 \geq 1 - \tfrac{1}{6}\cdot\tfrac{\pi^2}{4}\ \text{with both sides multiplied by}\ \tfrac{\theta}{2} \geq 0\ \text{})\\
&= \frac{\theta}{2}\left(1 - \frac{\pi^2}{24}\right)
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= c_0\,\frac{\theta}{2}
&&(\because\ \blkref{def_sine_bound_constant}\ \text{and}\ \mathbb{R}\ \text{: commutativity of multiplication})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 準備に pi_is_positive の 0 < π と 0 < 1/2（正の数どうしの積は正。ℝ は順序体 set_and_algebra_notation）から 0 < π/2 を出す文を置き、鎖の根拠「π/2 > 0」をその参照にした。値と主張は不変。",
        "2026-11-02: 旧 elementary_sine_bounds の主張の第二の行を独立の主張にした。(θ/2)² ≤ π²/4 を準備の鎖にした。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 上からの評価の鎖の最後の行 θ/2 − 0 = θ/2 に根拠が無かったので、real_minus_zero_is_self（a → θ/2）の参照を付けた。式は不変。",
      ],
    },
  },

  {
    id: "critical_claim_real_log_of_product",
    kind: "claim",
    title: { tex: String.raw`\log(ab) = \log a + \log b` },
    labels: ["real_log_of_product"],
    lean: ["Ising2D.real_log_of_product"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\log : \mathbb{R}_{>0} \to \mathbb{R}`),
        " of ",
        ref("def_real_logarithm_positive"),
        ", if ",
        math(String.raw`a, b \in \mathbb{R}_{>0}`),
        ", then ",
        math(String.raw`ab \in \mathbb{R}_{>0}`),
        " and",
      ]),
      displayMath(String.raw`\log(ab) = \log a + \log b`),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of the real logarithm are real numbers.",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. From ",
        math(String.raw`a > 0`),
        " and ",
        math(String.raw`b > 0`),
        ", since a product of positive numbers is positive, ",
        math(String.raw`ab > 0`),
        ". Also ",
        math(String.raw`\log a, \log b \in \mathbb{R}`),
        " (",
        ref("def_real_logarithm_positive"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp(\log a + \log b)
&= \exp(\log a)\exp(\log b)
&&(\because\ \blkref{scalar_exp_product}\ \text{from the right-hand side to the left-hand side})\\
&= ab
&&(\because\ \blkref{def_real_logarithm_positive}\ \text{: }\exp(\log y) = y\ \text{applied at 2 places})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\log(ab)
&= \log\left(\exp(\log a + \log b)\right)
&&(\because\ \text{the chain of the Preparation})\\
&= \log a + \log b
&&(\because\ \blkref{def_real_logarithm_positive}\ \text{: }\log(\exp x) = x)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 closed_form_log_integral (2) の証明が根拠「log(ab) = log a + log b」をラベルなしで使っていたので、exp の積の法則から示す主張にした。",
      ],
    },
  },

  {
    id: "critical_definition_power_of_real_number",
    kind: "definition",
    title: { text: "Powers of a real number" },
    labels: ["def_power_of_real_number"],
    lean: ["Ising2D.real_pow_zero_and_succ"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`a \in \mathbb{R}`),
        " and ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        ", define the power ",
        math(String.raw`a^m \in \mathbb{R}`),
        " by induction on ",
        math(String.raw`m`),
        " as",
      ]),
      displayMath(String.raw`a^0 := 1,
\qquad
a^{m+1} := a^m\, a`),
      paragraph([
        "The product is the product of ",
        math(String.raw`\mathbb{R}`),
        ", and ",
        math(String.raw`1`),
        " is the multiplicative identity of ",
        math(String.raw`\mathbb{R}`),
        ". This is a map different from the power of ",
        math(String.raw`\mathbb{C}`),
        " in ",
        ref("def_power_of_complex_number"),
        ", and we do not use the two as the same thing.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05: limit_of_log_Z_in_N_row の証明の c^N・2^M（正の実数の冪）を定めるブロックが本文に無かったので足した。def_power_of_complex_number と同じ形（零乗から始める帰納法）にした。",
      ],
    },
  },

  {
    id: "critical_definition_power_of_integer",
    kind: "definition",
    title: { text: "Powers of an integer" },
    labels: ["def_power_of_integer"],
    lean: ["Ising2D.int_pow_zero_and_succ_and_two", "Ising2D.nat_pow_zero_and_succ_and_two"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`a \in \mathbb{Z}`),
        " and ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        ", define the power ",
        math(String.raw`a^m \in \mathbb{Z}`),
        " by induction on ",
        math(String.raw`m`),
        " as",
      ]),
      displayMath(String.raw`a^0 := 1_{\mathbb{Z}},
\qquad
a^{m+1} := a^m \cdot_{\mathbb{Z}} a`),
      paragraph([
        "This is a map different from the power of ",
        math(String.raw`\mathbb{R}`),
        " in ",
        ref("def_power_of_real_number"),
        ", and we do not use the two as the same thing. We write ",
        math(String.raw`2_{\mathbb{Z}} := 1_{\mathbb{Z}} +_{\mathbb{Z}} 1_{\mathbb{Z}}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。行列の大きさ 2^{M_col} は整数の冪だが、本文に定義が無かった。inclusion_zz_to_rr_of_power_of_two と power_of_two_in_integers_is_at_least_one が引けるよう、def_power_of_real_number と同じ形で足した。",
      ],
    },
  },

  {
    id: "critical_claim_power_of_two_in_integers_is_at_least_one",
    kind: "claim",
    title: { tex: String.raw`2_{\mathbb{Z}}^{\,M} \geq 1_{\mathbb{Z}}` },
    labels: ["power_of_two_in_integers_is_at_least_one"],
    lean: ["Ising2D.power_of_two_in_integers_is_at_least_one"],
    statement: [
      paragraph([
        "For the power of ",
        ref("def_power_of_integer"),
        ", if ",
        math(String.raw`M \in \mathbb{Z}_{\geq 0}`),
        ", then ",
        math(String.raw`2_{\mathbb{Z}}^{\,M} \in \mathbb{Z}_{\geq 1}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We prove this by induction on ",
        math(String.raw`M`),
        ". For ",
        math(String.raw`M = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
2_{\mathbb{Z}}^{\,0}
&= 1_{\mathbb{Z}}
  &&\bigl(\because\ \blkref{def_power_of_integer}\ \text{:}\ a^0 := 1_{\mathbb{Z}}\ (a \to 2_{\mathbb{Z}})\bigr)\\
&\geq 1_{\mathbb{Z}}
  &&\bigl(\because\ \leq_{\mathbb{Z}}\ \text{: reflexivity}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming ",
        math(String.raw`2_{\mathbb{Z}}^{\,M} \geq 1_{\mathbb{Z}}`),
        " for ",
        math(String.raw`M \in \mathbb{Z}_{\geq 0}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
2_{\mathbb{Z}}^{\,M+1}
&= 2_{\mathbb{Z}}^{\,M} \cdot_{\mathbb{Z}} 2_{\mathbb{Z}}
  &&\bigl(\because\ \blkref{def_power_of_integer}\ \text{:}\ a^{m+1} := a^m a\ (a \to 2_{\mathbb{Z}},\ m \to M)\bigr)\\
&= 2_{\mathbb{Z}}^{\,M} \cdot_{\mathbb{Z}} (1_{\mathbb{Z}} +_{\mathbb{Z}} 1_{\mathbb{Z}})
  &&\bigl(\because\ \blkref{def_power_of_integer}\ \text{:}\ 2_{\mathbb{Z}} := 1_{\mathbb{Z}} +_{\mathbb{Z}} 1_{\mathbb{Z}}\bigr)\\
&= 2_{\mathbb{Z}}^{\,M} \cdot_{\mathbb{Z}} 1_{\mathbb{Z}} +_{\mathbb{Z}} 2_{\mathbb{Z}}^{\,M} \cdot_{\mathbb{Z}} 1_{\mathbb{Z}}
  &&\bigl(\because\ \mathbb{Z}\ \text{: distributivity}\bigr)\\
&= 2_{\mathbb{Z}}^{\,M} +_{\mathbb{Z}} 2_{\mathbb{Z}}^{\,M}
  &&\bigl(\because\ 1_{\mathbb{Z}}\ \text{is the multiplicative identity of}\ \mathbb{Z}\ \text{in the form}\ x \cdot_{\mathbb{Z}} 1_{\mathbb{Z}} = x\ (x \to 2_{\mathbb{Z}}^{\,M})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&\geq 1_{\mathbb{Z}} +_{\mathbb{Z}} 2_{\mathbb{Z}}^{\,M}
  &&\bigl(\because\ \text{the induction hypothesis}\ 2_{\mathbb{Z}}^{\,M} \geq 1_{\mathbb{Z}}\ \text{with}\ 2_{\mathbb{Z}}^{\,M}\ \text{added to both sides}\bigr)\\
&\geq 1_{\mathbb{Z}} +_{\mathbb{Z}} 1_{\mathbb{Z}}
  &&\bigl(\because\ \text{the induction hypothesis}\ 2_{\mathbb{Z}}^{\,M} \geq 1_{\mathbb{Z}}\ \text{with}\ 1_{\mathbb{Z}}\ \text{added to both sides}\bigr)\\
&\geq 1_{\mathbb{Z}} +_{\mathbb{Z}} 0_{\mathbb{Z}}
  &&\bigl(\because\ 1_{\mathbb{Z}} \geq 0_{\mathbb{Z}}\ \text{with}\ 1_{\mathbb{Z}}\ \text{added to both sides}\bigr)\\
&= 1_{\mathbb{Z}}
  &&\bigl(\because\ 0_{\mathbb{Z}}\ \text{is the additive identity of}\ \mathbb{Z}\ \text{in the form}\ x +_{\mathbb{Z}} 0_{\mathbb{Z}} = x\ (x \to 1_{\mathbb{Z}})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      paragraph(["so the claim also holds for ", math(String.raw`M+1`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。行列の大きさ d := 2_ℤ^{M_col} が ℤ_{≥1} の元であること（finite_sum_of_constant_real_number の m ∈ ℤ_{≥1}）と、inclusion_zz_to_rr_of_power_of_two の帰納法の段の 2_ℤ^M ∈ ℤ_{≥0} を引けるよう足した。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 帰納段の鎖の 2 つの単位元の行（「1_ℤ は ℤ の乗法の単位元を二か所へ同時に」「0_ℤ は ℤ の和の単位元」）は参照も形と代入も無い名前だけの根拠だったので、ℤ が整数環であることを述べる set_and_algebra_notation を引き、形 x ·_ℤ 1_ℤ = x（x → 2_ℤ^M、2 箇所へ）と x +_ℤ 0_ℤ = x（x → 1_ℤ）を書いた。鎖の両端と主張は不変。",
      ],
    },
  },

  {
    id: "critical_claim_inclusion_zz_to_rr_of_power_of_two",
    kind: "claim",
    title: { tex: String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(2_{\mathbb{Z}}^{\,M}) = 2_{\mathbb{R}}^{\,M}` },
    labels: ["inclusion_zz_to_rr_of_power_of_two"],
    lean: ["Ising2D.inclusion_zz_to_rr_of_power_of_two"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`M \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}\bigl(2_{\mathbb{Z}}^{\,M}\bigr) = 2_{\mathbb{R}}^{\,M}`),
      paragraph([
        "holds. On the left-hand side, ",
        math(String.raw`2_{\mathbb{Z}}^{\,M} \in \mathbb{Z}_{\geq 1}`),
        " is the power of ",
        math(String.raw`2_{\mathbb{Z}}`),
        " in ",
        ref("def_power_of_integer"),
        " (",
        ref("power_of_two_in_integers_is_at_least_one"),
        "); on the right-hand side, ",
        math(String.raw`2_{\mathbb{R}}^{\,M} \in \mathbb{R}`),
        " is the power of ",
        math(String.raw`2_{\mathbb{R}} := 1_{\mathbb{R}} +_{\mathbb{R}} 1_{\mathbb{R}}`),
        " in ",
        ref("def_power_of_real_number"),
        "; and ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " is the map of ",
        ref("inclusion_zz_to_rr"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We prove this by induction on ",
        math(String.raw`M`),
        ". For ",
        math(String.raw`M = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}\bigl(2_{\mathbb{Z}}^{\,0}\bigr)
&= \iota_{\mathbb{Z}\to\mathbb{R}}(1_{\mathbb{Z}})
  &&\bigl(\because\ \blkref{def_power_of_integer}\ \text{:}\ a^0 := 1_{\mathbb{Z}}\ (a \to 2_{\mathbb{Z}})\bigr)\\
&= 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_one}\bigr)\\
&= 2_{\mathbb{R}}^{\,0}
  &&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^0 := 1\ (a \to 2_{\mathbb{R}})\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming that the claim holds for ",
        math(String.raw`M \in \mathbb{Z}_{\geq 0}`),
        ", since ",
        math(String.raw`2_{\mathbb{Z}}^{\,M} \in \mathbb{Z}_{\geq 1} \subset \mathbb{Z}_{\geq 0}`),
        " by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}\bigl(2_{\mathbb{Z}}^{\,M+1}\bigr)
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(2_{\mathbb{Z}}^{\,M} \cdot_{\mathbb{Z}} 2_{\mathbb{Z}}\bigr)
  &&\bigl(\because\ \blkref{def_power_of_integer}\ \text{:}\ a^{m+1} := a^m a\ (a \to 2_{\mathbb{Z}},\ m \to M)\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(2_{\mathbb{Z}}^{\,M} \cdot_{\mathbb{Z}} (1_{\mathbb{Z}} +_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr)
  &&\bigl(\because\ \blkref{def_power_of_integer}\ \text{:}\ 2_{\mathbb{Z}} := 1_{\mathbb{Z}} +_{\mathbb{Z}} 1_{\mathbb{Z}}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(2_{\mathbb{Z}}^{\,M} \cdot_{\mathbb{Z}} 1_{\mathbb{Z}} +_{\mathbb{Z}} 2_{\mathbb{Z}}^{\,M} \cdot_{\mathbb{Z}} 1_{\mathbb{Z}}\bigr)
  &&\bigl(\because\ \mathbb{Z}\ \text{: distributivity}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(2_{\mathbb{Z}}^{\,M} +_{\mathbb{Z}} 2_{\mathbb{Z}}^{\,M}\bigr)
  &&\bigl(\because\ 1_{\mathbb{Z}}\ \text{is the multiplicative identity of}\ \mathbb{Z}\ \text{in the form}\ x \cdot_{\mathbb{Z}} 1_{\mathbb{Z}} = x\ (x \to 2_{\mathbb{Z}}^{\,M})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(2_{\mathbb{Z}}^{\,M}\bigr) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(2_{\mathbb{Z}}^{\,M}\bigr)
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_sum_of_nonnegatives}\ (a, b \to 2_{\mathbb{Z}}^{\,M})\bigr)\\
&= 2_{\mathbb{R}}^{\,M} +_{\mathbb{R}} 2_{\mathbb{R}}^{\,M}
  &&\bigl(\because\ \text{induction hypothesis applied at 2 places simultaneously}\bigr)\\
&= 2_{\mathbb{R}}^{\,M}\, 1_{\mathbb{R}} +_{\mathbb{R}} 2_{\mathbb{R}}^{\,M}\, 1_{\mathbb{R}}
  &&\bigl(\because\ 1_{\mathbb{R}}\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{in the form}\ x\, 1_{\mathbb{R}} = x\ (x \to 2_{\mathbb{R}}^{\,M})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ applied at 2 places from the right-hand side to the left-hand side}\bigr)\\
&= 2_{\mathbb{R}}^{\,M}\,(1_{\mathbb{R}} +_{\mathbb{R}} 1_{\mathbb{R}})
  &&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\bigr)\\
&= 2_{\mathbb{R}}^{\,M}\, 2_{\mathbb{R}}
  &&\bigl(\because\ 2_{\mathbb{R}} := 1_{\mathbb{R}} +_{\mathbb{R}} 1_{\mathbb{R}}\bigr)\\
&= 2_{\mathbb{R}}^{\,M+1}
  &&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m\, a\ (a \to 2_{\mathbb{R}},\ m \to M)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph(["so the claim also holds for ", math(String.raw`M+1`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。trace_power_upper_bound の最後の鎖で、行列の大きさ d = 2^{M_col} ∈ ℤ を ι_{ℤ→ℝ} で送った値が ℝ の冪 2^{M_col} であることを引けるよう足した。ℝ の冪の定義の隣に置く。ℤ の冪は def_power_of_integer。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 帰納段の鎖の 2 つの単位元の行（ℤ と ℝ の「乗法の単位元を二か所へ同時に」）は参照も形と代入も無い名前だけの根拠だったので、set_and_algebra_notation（ℤ は整数環、ℝ は順序体）を引き、形 x ·_ℤ 1_ℤ = x（x → 2_ℤ^M、2 箇所へ）と x 1_ℝ = x（x → 2_ℝ^M、2 箇所へ右辺から左辺へ）を書いた。鎖の両端と主張は不変。",
      ],
    },
  },

  {
    id: "critical_claim_real_inclusion_preserves_power",
    kind: "claim",
    title: { tex: String.raw`(r^m)_{\mathbb{C}} = (r_{\mathbb{C}})^m` },
    labels: ["real_inclusion_preserves_power"],
    lean: ["Ising2D.real_inclusion_of_power"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`r \in \mathbb{R}`),
        " and ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(String.raw`(r^m)_{\mathbb{C}} = (r_{\mathbb{C}})^m`),
      paragraph([
        "holds. On the left-hand side, ",
        math(String.raw`r^m \in \mathbb{R}`),
        " is the power of ",
        ref("def_power_of_real_number"),
        "; on the right-hand side, ",
        math(String.raw`(r_{\mathbb{C}})^m \in \mathbb{C}`),
        " is the power of ",
        ref("def_power_of_complex_number"),
        "; and ",
        math(String.raw`x_{\mathbb{C}}`),
        " (",
        math(String.raw`x \in \mathbb{R}`),
        ") is shorthand for ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We prove this by induction on ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`m = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(r^0)_{\mathbb{C}}
&= (1_{\mathbb{R}})_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^0 := 1\ (a \to r)\bigr)\\
&= 1_{\mathbb{C}}
  &&\bigl(\because\ 1_{\mathbb{C}}\ \text{is, in the notation of}\ \blkref{inclusion_rr_to_cc}\ \text{, shorthand for}\ (1_{\mathbb{R}})_{\mathbb{C}}\bigr)\\
&= (r_{\mathbb{C}})^0
  &&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^0 := 1_{\mathbb{C}}\ (z \to r_{\mathbb{C}})\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming that the claim holds for ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
(r^{m+1})_{\mathbb{C}}
&= (r^m\, r)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m\, a\ (a \to r)\bigr)\\
&= (r^m)_{\mathbb{C}}\, r_{\mathbb{C}}
  &&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to r^m,\ b \to r)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (r_{\mathbb{C}})^m\, r_{\mathbb{C}}
  &&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= (r_{\mathbb{C}})^{m+1}
  &&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^m\, z\ (z \to r_{\mathbb{C}})\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph(["so the claim also holds for ", math(String.raw`m+1`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。trace_of_check_number_operator_product の基底段階の tr(I) = 2^{M_col} の鎖が、ℝ の冪 2_ℝ^{M_col} の包含を ℂ の冪 (2_C)^{M_col} へ移す段を「ℂ の四則」の名前だけで根拠にしていたので足した。",
      ],
    },
  },

  {
    id: "critical_claim_real_log_of_power",
    kind: "claim",
    title: { tex: String.raw`\log(a^n) = \iota_{\mathbb{Z}\to\mathbb{R}}(n)\log a` },
    labels: ["real_log_of_power"],
    lean: ["Ising2D.real_log_of_power"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\log : \mathbb{R}_{>0} \to \mathbb{R}`),
        " of ",
        ref("def_real_logarithm_positive"),
        " and the power of ",
        ref("def_power_of_real_number"),
        ", if ",
        math(String.raw`a \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", then ",
        math(String.raw`a^n \in \mathbb{R}_{>0}`),
        " and",
      ]),
      displayMath(String.raw`\log(a^n) = \iota_{\mathbb{Z}\to\mathbb{R}}(n)\,\log a`),
      paragraph([
        "holds. Here ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " is the map of ",
        ref("inclusion_zz_to_rr"),
        ", and the right-hand side is the product obtained by sending ",
        math(String.raw`n \in \mathbb{Z}`),
        " to an element of ",
        math(String.raw`\mathbb{R}`),
        " and then multiplying it by ",
        math(String.raw`\log a \in \mathbb{R}`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of the real logarithm are real numbers.",
      ]),
    ],
    proof: [
      paragraph([
        "By induction on ",
        math(String.raw`n`),
        ", we show ",
        math(String.raw`a^n \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`\log(a^n) = \iota_{\mathbb{Z}\to\mathbb{R}}(n)\,\log a`),
        " simultaneously. For ",
        math(String.raw`n = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
a^1
&= a^0\, a
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ \text{with}\ m = 0\ \text{})\\
&= 1\cdot a
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^0 := 1)\\
&= a
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{in the form}\ 1\cdot x = x\ (x \to a)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`a^1 \in \mathbb{R}_{>0}`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\log(a^1)
&= \log a
&&(\because\ \text{the equality above}\ a^1 = a)\\
&= 1_{\mathbb{R}}\cdot\log a
&&\bigl(\because\ 1_{\mathbb{R}}\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{in the form}\ 1_{\mathbb{R}}\cdot x = x\ (x \to \log a)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(1_{\mathbb{Z}})\,\log a
&&(\because\ \blkref{inclusion_zz_to_rr_of_one}\ \text{:}\ \iota_{\mathbb{Z}\to\mathbb{R}}(1_{\mathbb{Z}}) = 1_{\mathbb{R}}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "Assume ",
        math(String.raw`a^n \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`\log(a^n) = \iota_{\mathbb{Z}\to\mathbb{R}}(n)\,\log a`),
        " for ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ". Since ",
        math(String.raw`a^{n+1} = a^n a`),
        " (",
        ref("def_power_of_real_number"),
        ") is the product of the positive numbers ",
        math(String.raw`a^n`),
        " and ",
        math(String.raw`a`),
        ", we have ",
        math(String.raw`a^{n+1} \in \mathbb{R}_{>0}`),
        ", and, using ",
        ref("real_log_of_product"),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\log(a^{n+1})
&= \log(a^n\, a)
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{n+1} := a^n\, a)\\
&= \log(a^n) + \log a
&&(\because\ \blkref{real_log_of_product}\ \text{applied to}\ a^n, a \in \mathbb{R}_{>0}\ \text{})\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(n)\,\log a + \log a
&&(\because\ \text{induction hypothesis})\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(n)\,\log a + 1_{\mathbb{R}}\cdot\log a
&&\bigl(\because\ 1_{\mathbb{R}}\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{in the form}\ 1_{\mathbb{R}}\cdot x = x\ (x \to \log a)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{ from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}\bigr)\log a
&&(\because\ \mathbb{R}\ \text{: distributivity})\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}})\,\log a
&&(\because\ \blkref{inclusion_zz_to_rr}\ \text{:}\ \iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}}) := \iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05: limit_of_log_Z_in_N_row の証明が根拠「log(c^N) = N log c」「log(2^M) = M log 2」をラベルなしで使っていたので、real_log_of_product から帰納法で示す主張にした。冪は def_power_of_real_number。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 右辺の n log a は n ∈ ℤ と log a ∈ ℝ の積で、ℤ の元を ℝ の積へ入れる写像が名指されていなかった（証明の書き方の「同一視をしない」）。inclusion_zz_to_rr の ι_{ℤ→ℝ} を通して ι(n) log a と書き、n = 1 の鎖に ι(1) = 1（inclusion_zz_to_rr_of_one）の行、帰納法の段に 1·log a と ι(n) + 1 = ι(n+1)（inclusion_zz_to_rr の定義）の行を足した。値は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: a^1 = a の鎖の最後の行、n = 1 の log の鎖の 2 行目、帰納段の鎖の 4 行目の根拠「ℝ の乗法の単位元」は参照も形と代入も無い名前だけの根拠だったので、ℝ が順序体であることを述べる set_and_algebra_notation を引き、形 1·x = x と代入（x → a、x → log a）と向きを書いた。鎖の両端と主張は不変。",
      ],
    },
  },

  {
    id: "critical_claim_log_one_plus_at_most_argument",
    kind: "claim",
    title: { tex: String.raw`\log(1+x) \leq x \quad (x \geq 0)` },
    labels: ["log_one_plus_at_most_argument"],
    lean: ["Ising2D.log_one_plus_at_most_argument"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\log`),
        " of ",
        ref("def_real_logarithm_positive"),
        ", if ",
        math(String.raw`x \in \mathbb{R}_{\geq 0}`),
        ", then ",
        math(String.raw`1 + x \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`\log(1+x) \leq x`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of the real logarithm are real numbers and the proof uses the integral over the interval ",
        math(String.raw`[0,x]`),
        " ((R3)(R4) of ",
        ref("remark_real_analysis_facts_R3_R4"),
        " and the rules for derivatives).",
      ]),
    ],
    proof: [
      paragraph(["Preparation."]),
      displayMath(String.raw`\begin{aligned}
\log(1+0)
&= \log 1
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= \log(\exp 0)
&&(\because\ \blkref{scalar_exp_zero})\\
&= 0
&&(\because\ \blkref{def_real_logarithm_positive}\ \text{: }\log(\exp x) = x)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`x = 0`),
        ", then ",
        math(String.raw`\log(1+x) = \log(1+0) = 0 = x`),
        ". From now on, let ",
        math(String.raw`x > 0`),
        ". If ",
        math(String.raw`v \in [0,x]`),
        ", then ",
        math(String.raw`1 + v \geq 1 > 0`),
        ", so by the rules for derivatives in ",
        ref("remark_real_analysis_facts_R3_R4"),
        " (the identity function, constant functions, sums, differences, ",
        math(String.raw`\log' (w) = \tfrac1w`),
        ", composition), ",
        math(String.raw`H(v) := v - \log(1+v)`),
        " is differentiable on ",
        math(String.raw`[0,x]`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
H'(v)
&= 1 - \log'(1+v)\cdot(0 + 1)
&&(\because\ \text{the rules for derivatives: differences, composition, sums; the derivative of the identity function is}\ 1\text{, and the derivative of a constant function is}\ 0)\\
&= 1 - \frac{1}{1+v}\cdot 1
&&(\because\ \text{the rule for derivatives }\log'(w) = \tfrac1w\text{; }1+v > 0)\\
&= 1 - \frac{1}{1+v}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})
\end{aligned}`),
      paragraph([
        "and ",
        math(String.raw`H'`),
        " is a difference and quotient of differentiable functions (with denominator ",
        math(String.raw`1+v \neq 0`),
        "), hence differentiable and therefore continuous. Moreover, for ",
        math(String.raw`v \in [0,x]`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
1 - \frac{1}{1+v}
&= \frac{(1+v) - 1}{1+v}
&&(\because\ \text{reduction to a common denominator; }1+v \neq 0)\\
&= \frac{v}{1+v}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&\geq 0
&&(\because\ v \geq 0\ \text{and}\ 1+v > 0)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
x - \log(1+x)
&= \left(x - \log(1+x)\right) - \left(0 - \log(1+0)\right)
&&(\because\ \text{by the chain of the Preparation,}\ 0 - \log(1+0) = 0)\\
&= \int_0^x\left(1 - \frac{1}{1+v}\right)dv
&&(\because\ \text{(R4) applied to}\ H\ \text{})\\
&\geq \int_0^x 0\,dv
&&(\because\ \text{monotonicity in (R3), and the pointwise estimate of the preceding chain})\\
&= 0 - 0
&&(\because\ \text{(R4) applied to the constant function}\ 0\ \text{; by the rules for derivatives, its derivative is}\ 0)\\
&= 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\log(1+x)
&= x - \left(x - \log(1+x)\right)
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&\leq x - 0
&&(\because\ \text{the preceding chain})\\
&= x
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to x)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 closed_form_log_integral (2) の証明が括弧書きで示していた log(1+x) ≤ x を独立の主張にし、x = 0 の場合、H の微分可能性と導関数、被積分関数の符号を (∵) 付きの鎖にした。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 2 本の鎖の最後の行 0 − 0 = 0 と x − 0 = x に根拠が無かったので、real_minus_zero_is_self（a → 0、a → x）の参照を付けた。式は不変。",
      ],
    },
  },

  {
    id: "critical_claim_arcsinh_argument_two_sided_bounds",
    kind: "claim",
    title: { tex: String.raw`2y \leq y + \sqrt{y^2+1} \leq 2y + \tfrac{1}{2y} \quad (y > 0)` },
    labels: ["arcsinh_argument_two_sided_bounds"],
    lean: ["Ising2D.arcsinh_argument_two_sided_bounds"],
    statement: [
      paragraph([
        "The square root of a nonnegative real number is that of ",
        ref("definition_of_sqrt_r_positive"),
        ". If ",
        math(String.raw`y \in \mathbb{R}_{>0}`),
        ", then",
      ]),
      displayMath(String.raw`2y \ \leq\ y + \sqrt{y^2+1} \ \leq\ 2y + \frac{1}{2y}`),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of the square root are real numbers.",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Set ",
        math(String.raw`s := \sqrt{y^2+1} \in \mathbb{R}_{\geq 0}`),
        ". By ",
        ref("arcsinh_argument_is_positive"),
        ", ",
        math(String.raw`y + s > 0`),
        ", and by ",
        ref("arcsinh_argument_times_conjugate_is_one"),
        ", ",
        math(String.raw`(y+s)(s-y) = 1`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
s - y
&= \frac{(y+s)(s-y)}{y+s}
&&(\because\ y + s \neq 0\ \text{: a cancellation read in reverse})\\
&= \frac{1}{y+s}
&&(\because\ \blkref{arcsinh_argument_times_conjugate_is_one})
\end{aligned}`),
      paragraph(["Lower estimate."]),
      displayMath(String.raw`\begin{aligned}
y + s
&= 2y + (s - y)
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= 2y + \frac{1}{y+s}
&&(\because\ \text{the chain of the Preparation})\\
&\geq 2y
&&(\because\ y + s > 0\ \text{gives}\ \tfrac{1}{y+s} > 0)
\end{aligned}`),
      paragraph([
        "Upper estimate. From the lower estimate and ",
        math(String.raw`2y > 0`),
        ", ",
        math(String.raw`y + s \geq 2y > 0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\frac{1}{y+s}
&= 2y\cdot\frac{1}{(y+s)\,2y}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations; }y+s \neq 0,\ 2y \neq 0)\\
&\leq (y+s)\cdot\frac{1}{(y+s)\,2y}
&&(\because\ 2y \leq y+s\ \text{with both sides multiplied by the positive number}\ \tfrac{1}{(y+s)\,2y}\ \text{})\\
&= \frac{1}{2y}
&&(\because\ \text{cancellation})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
y + s
&= 2y + (s - y)
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= 2y + \frac{1}{y+s}
&&(\because\ \text{the chain of the Preparation})\\
&\leq 2y + \frac{1}{2y}
&&(\because\ \tfrac{1}{y+s} \leq \tfrac{1}{2y})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 closed_form_log_integral (2) の証明の 2y ≤ y + √(y²+1) ≤ 2y + 1/(2y) を独立の主張にした。旧証明は √(y²+1) ≥ y と、(y + 1/(2y))² ≥ y²+1 から平方根の単調性で √(y²+1) ≤ y + 1/(2y) を出していたが、平方根の単調性を定めるブロックが本文に無い。" +
          "arcsinh_argument_times_conjugate_is_one の (y+s)(s-y) = 1 から s - y = 1/(y+s) を出し、両側をそこから示す形に改めた。",
      ],
    },
  },

  {
    id: "critical_claim_arcsinh_two_sided_log_bounds",
    kind: "claim",
    title: { tex: String.raw`\log(2y) \leq \mathrm{arcsinh}(y) \leq \log(2y) + \tfrac{1}{4y^2} \quad (y > 0)` },
    labels: ["arcsinh_two_sided_log_bounds"],
    lean: ["Ising2D.arsinh_log_bounds"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mathrm{arcsinh}`),
        " of ",
        ref("def_arcsinh"),
        " and ",
        math(String.raw`\log`),
        " of ",
        ref("def_real_logarithm_positive"),
        ", if ",
        math(String.raw`y \in \mathbb{R}_{>0}`),
        ", then",
      ]),
      displayMath(String.raw`\log(2y) \ \leq\ \mathrm{arcsinh}(y) \ \leq\ \log(2y) + \frac{1}{4y^2}`),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of the real logarithm and of the square root are real numbers.",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Set ",
        math(String.raw`s := \sqrt{y^2+1} \in \mathbb{R}_{\geq 0}`),
        ". Since ",
        math(String.raw`2y > 0`),
        ", ",
        math(String.raw`y + s > 0`),
        " (",
        ref("arcsinh_argument_is_positive"),
        "), ",
        math(String.raw`1 + \tfrac{1}{4y^2} > 0`),
        ", and ",
        math(String.raw`2y + \tfrac{1}{2y} > 0`),
        ", all the arguments of ",
        math(String.raw`\log`),
        " below are positive.",
      ]),
      paragraph(["Lower estimate."]),
      displayMath(String.raw`\begin{aligned}
\mathrm{arcsinh}(y)
&= \log(y + s)
&&(\because\ \blkref{def_arcsinh})\\
&\geq \log(2y)
&&(\because\ \blkref{arcsinh_argument_two_sided_bounds}\ \text{:}\ 2y \leq y+s\text{; if }2y < y+s\ \text{, use the strict monotonicity of}\ \blkref{real_log_strictly_increasing}\ \text{for}\ \log\ \text{; if }2y = y+s\ \text{, equality})
\end{aligned}`),
      paragraph(["Upper estimate."]),
      displayMath(String.raw`\begin{aligned}
\mathrm{arcsinh}(y)
&= \log(y + s)
&&(\because\ \blkref{def_arcsinh})\\
&\leq \log\left(2y + \frac{1}{2y}\right)
&&(\because\ \blkref{arcsinh_argument_two_sided_bounds}\ \text{:}\ y+s \leq 2y + \tfrac{1}{2y}\text{; if strict, use the strict monotonicity of}\ \blkref{real_log_strictly_increasing}\ \text{for}\ \log\ \text{; if equal, equality})\\
&= \log\left(2y + 2y\cdot\frac{1}{4y^2}\right)
&&(\because\ \tfrac{1}{2y} = 2y\cdot\tfrac{1}{4y^2}\text{; }\mathbb{R}\ \text{: arithmetic operations})\\
&= \log\left(2y\left(1 + \frac{1}{4y^2}\right)\right)
&&(\because\ \text{distributivity})\\
&= \log(2y) + \log\left(1 + \frac{1}{4y^2}\right)
&&(\because\ \blkref{real_log_of_product})\\
&\leq \log(2y) + \frac{1}{4y^2}
&&(\because\ \blkref{log_one_plus_at_most_argument}\ \text{applied to}\ x = \tfrac{1}{4y^2} \geq 0\ \text{})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 closed_form_log_integral (2) の前半を独立の主張にした。下からの評価が旧証明では書かれていなかったので鎖を足し、log の積の法則と log(1+x) ≤ x をラベル参照で引いた。",
      ],
    },
  },

  {
    id: "critical_009_claim_closed_form_log_integral",
    kind: "claim",
    origin: { path: SRC, ordinal: 11 },
    title: { tex: String.raw`\int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2+\theta^2/4}} = 2\,\mathrm{arcsinh}\!\left(\frac{\pi}{2\delta}\right)` },
    labels: ["closed_form_log_integral"],
    lean: ["Ising2D.integral_inv_sqrt_pi"],
    statement: [
      paragraph([
        "The square root of a nonnegative real number is that of ",
        ref("definition_of_sqrt_r_positive"),
        ", and ",
        math(String.raw`\mathrm{arcsinh}`),
        " is that of ",
        ref("def_arcsinh"),
        ". If ",
        math(String.raw`\delta \in \mathbb{R}_{>0}`),
        ", then",
      ]),
      displayMath(String.raw`\int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2 + \theta^2/4}}
   = 2\,\mathrm{arcsinh}\!\left(\frac{\pi}{2\delta}\right)`),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because we use the integral and derivatives on the interval ",
        math(String.raw`[0,\pi]`),
        " ((R4) of ",
        ref("remark_real_analysis_facts_R3_R4"),
        " and the rules for derivatives).",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. For ",
        math(String.raw`\theta \in [0,\pi]`),
        ", set ",
        math(String.raw`q(\theta) := \dfrac{\theta}{2\delta} \in \mathbb{R}`),
        ", ",
        math(String.raw`F(\theta) := 2\,\mathrm{arcsinh}(q(\theta)) \in \mathbb{R}`),
        ", and ",
        math(String.raw`W(\theta) := \sqrt{\delta^2 + \theta^2/4} \in \mathbb{R}_{\geq 0}`),
        ". From ",
        math(String.raw`\delta^2 + \theta^2/4 \geq \delta^2 > 0`),
        " and ",
        math(String.raw`W(\theta)^2 = \delta^2 + \theta^2/4`),
        ", we have ",
        math(String.raw`W(\theta) \neq 0`),
        ", hence ",
        math(String.raw`W(\theta) > 0`),
        ". Moreover ",
        math(String.raw`\tfrac{W(\theta)}{\delta} \geq 0`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\frac{W(\theta)}{\delta}\right)^2
&= \frac{W(\theta)^2}{\delta^2}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= \frac{\delta^2 + \theta^2/4}{\delta^2}
&&(\because\ \blkref{definition_of_sqrt_r_positive})\\
&= \left(\frac{\theta}{2\delta}\right)^2 + 1
&&(\because\ \mathbb{R}\ \text{: arithmetic operations; }\delta \neq 0)\\
&= q(\theta)^2 + 1
&&(\because\ q\ \text{: as set in the Preparation})
\end{aligned}`),
      paragraph([
        "so, by the uniqueness in ",
        ref("sqrt_nonnegative_existence_uniqueness"),
        ", ",
        math(String.raw`\sqrt{q(\theta)^2+1} = \tfrac{W(\theta)}{\delta}`),
        ". By the rules for derivatives in ",
        ref("remark_real_analysis_facts_R3_R4"),
        " (constant multiples and the identity function), ",
        math(String.raw`q`),
        " is differentiable with ",
        math(String.raw`q'(\theta) = \tfrac{1}{2\delta}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
F'(\theta)
&= 2\,\mathrm{arcsinh}'(q(\theta))\,q'(\theta)
&&(\because\ \text{the rules for derivatives: constant multiples and composition; by }\blkref{arcsinh_derivative}\ \text{,}\ \mathrm{arcsinh}\ \text{is differentiable})\\
&= 2\cdot\frac{1}{\sqrt{q(\theta)^2+1}}\cdot q'(\theta)
&&(\because\ \blkref{arcsinh_derivative})\\
&= 2\cdot\frac{1}{\sqrt{q(\theta)^2+1}}\cdot\frac{1}{2\delta}
&&(\because\ q'(\theta) = \tfrac{1}{2\delta})\\
&= 2\cdot\frac{1}{W(\theta)/\delta}\cdot\frac{1}{2\delta}
&&(\because\ \sqrt{q(\theta)^2+1} = \tfrac{W(\theta)}{\delta})\\
&= 2\cdot\frac{\delta}{W(\theta)}\cdot\frac{1}{2\delta}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations; }W(\theta) \neq 0)\\
&= \frac{1}{W(\theta)}
&&(\because\ \text{cancellation})
\end{aligned}`),
      paragraph([
        math(String.raw`W`),
        " is the composition of the square root with the differentiable function ",
        math(String.raw`\theta \mapsto \delta^2 + \theta^2/4`),
        " taking values in ",
        math(String.raw`\mathbb{R}_{>0}`),
        ", hence differentiable, and ",
        math(String.raw`F' = \tfrac{1}{W}`),
        " is a quotient with nonzero denominator, hence differentiable and therefore continuous (the rules for derivatives).",
      ]),
      displayMath(String.raw`\begin{aligned}
F(0)
&= 2\,\mathrm{arcsinh}(0)
&&(\because\ q(0) = 0)\\
&= 2\log\left(0 + \sqrt{0^2+1}\right)
&&(\because\ \blkref{def_arcsinh})\\
&= 2\log\left(\sqrt{1}\right)
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= 2\log 1
&&(\because\ \blkref{sqrt_of_real_one_is_one})\\
&= 2\log(\exp 0)
&&(\because\ \blkref{scalar_exp_zero})\\
&= 2\cdot 0
&&(\because\ \blkref{def_real_logarithm_positive}\ \text{: }\log(\exp x) = x)\\
&= 0
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2+\theta^2/4}}
&= \int_0^{\pi}F'(\theta)\,d\theta
&&(\because\ W\ \text{: as set in the Preparation, and}\ F'(\theta) = \tfrac{1}{W(\theta)})\\
&= F(\pi) - F(0)
&&(\because\ \text{(R4) applied to}\ F\ \text{})\\
&= 2\,\mathrm{arcsinh}\!\left(\frac{\pi}{2\delta}\right) - F(0)
&&(\because\ F\ \text{and}\ q\ \text{: as set in the Preparation})\\
&= 2\,\mathrm{arcsinh}\!\left(\frac{\pi}{2\delta}\right) - 0
&&(\because\ F(0) = 0)\\
&= 2\,\mathrm{arcsinh}\!\left(\frac{\pi}{2\delta}\right)
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 2\,\mathrm{arcsinh}(\tfrac{\pi}{2\delta}))\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 closed_form_log_integral は (1) の閉じた形、(2) の arcsinh と積分の log 評価、(3) の 3/2 乗の積分の評価を束ねていたので、1 ブロック 1 主張に分け、このブロックには (1) だけを残した。" +
          "旧証明の √((θ²+4δ²)/(4δ²)) = √(θ²+4δ²)/(2δ) は平方根の商の規則を定めるブロックが本文に無いので、平方根の一意性から √(q²+1) = W/δ を示す形に改め、F(0) = 0 と F' の連続性を書いた。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: F(0) の鎖の √1 = 1 の行の名前だけの根拠を sqrt_of_real_one_is_one の参照にし、準備の文の「同じ一意性と 1 ≥ 0、1^2 = 1 より √1 = 1」を消した（その主張が担う）。値と主張は不変。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 閉形式の鎖の最後の行 2 arcsinh(π/(2δ)) − 0 = 2 arcsinh(π/(2δ)) に根拠が無かったので、real_minus_zero_is_self（a → 2 arcsinh(π/(2δ))）の参照を付けた。式は不変。Lean の具体版 integral_inv_sqrt_pi は鎖の行を一つずつ写していないので変えていない。",
      ],
    },
  },

  {
    id: "critical_claim_log_integral_two_sided_bounds",
    kind: "claim",
    title: { tex: String.raw`2\log\frac{\pi}{\delta} \leq \int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2+\theta^2/4}} \leq 2\log\frac{\pi}{\delta} + \frac{2\delta^2}{\pi^2}` },
    labels: ["log_integral_two_sided_bounds"],
    lean: ["Ising2D.integral_inv_sqrt_pi_bounds"],
    statement: [
      paragraph([
        "The square root of a nonnegative real number is that of ",
        ref("definition_of_sqrt_r_positive"),
        ", and ",
        math(String.raw`\log`),
        " is that of ",
        ref("def_real_logarithm_positive"),
        ". If ",
        math(String.raw`\delta \in \mathbb{R}_{>0}`),
        ", then",
      ]),
      displayMath(String.raw`2\log\frac{\pi}{\delta} \ \leq\ \int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2+\theta^2/4}}
   \ \leq\ 2\log\frac{\pi}{\delta} + \frac{2\delta^2}{\pi^2}`),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because we use the integral over the interval ",
        math(String.raw`[0,\pi]`),
        " and the real logarithm.",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. By ",
        ref("pi_is_positive"),
        ", ",
        math(String.raw`\pi > 0`),
        ". Setting ",
        math(String.raw`y := \dfrac{\pi}{2\delta} \in \mathbb{R}_{>0}`),
        ", the arithmetic operations of ",
        math(String.raw`\mathbb{R}`),
        " give ",
        math(String.raw`2y = \dfrac{\pi}{\delta}`),
        " and ",
        math(String.raw`\dfrac{1}{4y^2} = \dfrac{\delta^2}{\pi^2}`),
        ".",
      ]),
      paragraph(["Lower estimate."]),
      displayMath(String.raw`\begin{aligned}
\int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2+\theta^2/4}}
&= 2\,\mathrm{arcsinh}(y)
&&(\because\ \blkref{closed_form_log_integral}\ \text{and}\ y\ \text{: as set in the Preparation})\\
&\geq 2\log(2y)
&&(\because\ \blkref{arcsinh_two_sided_log_bounds}\ \text{: the lower estimate multiplied by}\ 2 > 0\ \text{})\\
&= 2\log\frac{\pi}{\delta}
&&(\because\ 2y = \tfrac{\pi}{\delta})
\end{aligned}`),
      paragraph(["Upper estimate."]),
      displayMath(String.raw`\begin{aligned}
\int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2+\theta^2/4}}
&= 2\,\mathrm{arcsinh}(y)
&&(\because\ \blkref{closed_form_log_integral}\ \text{and}\ y\ \text{: as set in the Preparation})\\
&\leq 2\left(\log(2y) + \frac{1}{4y^2}\right)
&&(\because\ \blkref{arcsinh_two_sided_log_bounds}\ \text{: the upper estimate multiplied by}\ 2 > 0\ \text{})\\
&= 2\left(\log\frac{\pi}{\delta} + \frac{\delta^2}{\pi^2}\right)
&&(\because\ 2y = \tfrac{\pi}{\delta},\ \tfrac{1}{4y^2} = \tfrac{\delta^2}{\pi^2})\\
&= 2\log\frac{\pi}{\delta} + \frac{2\delta^2}{\pi^2}
&&(\because\ \text{distributivity})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 closed_form_log_integral (2) の後半（「とくに (1) と合わせて」の積分の評価）を独立の主張にし、代入と 2 倍を (∵) 付きの鎖にした。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 準備の「remark_real_analysis_facts_R3_R4 の円周率の数値の評価より π ≥ 3.141592 > 0」を pi_is_positive の参照にした（使うのは π > 0 だけ）。値と主張は不変。",
      ],
    },
  },

  {
    id: "critical_definition_three_halves_power",
    kind: "definition",
    title: { tex: String.raw`w^{3/2} := w\sqrt{w}` },
    labels: ["def_three_halves_power"],
    lean: ["Ising2D.threeHalvesPower"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`w \in \mathbb{R}_{>0}`),
        ", using the square root of ",
        ref("definition_of_sqrt_r_positive"),
        ", define",
      ]),
      displayMath(String.raw`w^{3/2} := w\sqrt{w} \in \mathbb{R}_{>0}`),
      paragraph([
        "The value is positive because ",
        math(String.raw`\sqrt{w} \geq 0`),
        " and ",
        math(String.raw`(\sqrt{w})^2 = w > 0`),
        " give ",
        math(String.raw`\sqrt{w} > 0`),
        ", and a product of positive numbers is positive. We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of the square root are real numbers.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 旧 closed_form_log_integral (3) が定義なしで使っていた 3/2 乗を定義として置いた。second_derivative_log_divergence の Step 5 の 3/2 乗もこの定義を引く。",
      ],
    },
  },

  {
    id: "critical_claim_three_halves_power_integral_bound",
    kind: "claim",
    title: { tex: String.raw`\int_0^{\pi}\frac{d\theta}{\left(\delta^2 + a^2\theta^2/4\right)^{3/2}} \leq \frac{2}{a\,\delta^2}` },
    labels: ["three_halves_power_integral_bound"],
    lean: ["Ising2D.integral_inv_pow_three_half_pi"],
    statement: [
      paragraph([
        "For the power 3/2 of ",
        ref("def_three_halves_power"),
        ", if ",
        math(String.raw`\delta, a \in \mathbb{R}_{>0}`),
        ", then",
      ]),
      displayMath(String.raw`\int_0^{\pi}\frac{d\theta}{\left(\delta^2 + a^2\theta^2/4\right)^{3/2}} \ \leq\ \frac{2}{a\,\delta^2}`),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because we use the integral and derivatives on the interval ",
        math(String.raw`[0,\pi]`),
        " ((R4) of ",
        ref("remark_real_analysis_facts_R3_R4"),
        " and the rules for derivatives).",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. For ",
        math(String.raw`\theta \in [0,\pi]`),
        ", set ",
        math(String.raw`w(\theta) := \delta^2 + a^2\theta^2/4`),
        ", ",
        math(String.raw`r(\theta) := \sqrt{w(\theta)}`),
        ", and ",
        math(String.raw`G(\theta) := \dfrac{\theta}{\delta^2\,r(\theta)}`),
        ". Since ",
        math(String.raw`w(\theta) \geq \delta^2 > 0`),
        ", for the same reason as in ",
        ref("def_three_halves_power"),
        ", ",
        math(String.raw`r(\theta) > 0`),
        ", and ",
        math(String.raw`r(\theta)^2 = w(\theta)`),
        " (",
        ref("definition_of_sqrt_r_positive"),
        "). By the rules for derivatives in ",
        ref("remark_real_analysis_facts_R3_R4"),
        " (constant multiples, products, sums, square roots, composition, quotients), ",
        math(String.raw`w, r, G`),
        " are differentiable, and",
      ]),
      displayMath(String.raw`\begin{aligned}
w'(\theta)
&= 0 + \frac{a^2}{4}\,(1\cdot\theta + \theta\cdot 1)
&&(\because\ \text{the rules for derivatives: sums, constant multiples, products; the derivative of a constant function is}\ 0\text{, and the derivative of the identity function is}\ 1)\\
&= \frac{a^2\theta}{2}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
r'(\theta)
&= \frac{1}{2\sqrt{w(\theta)}}\,w'(\theta)
&&(\because\ \text{the rules for derivatives: square roots and composition; }w(\theta) > 0)\\
&= \frac{1}{2\,r(\theta)}\cdot\frac{a^2\theta}{2}
&&(\because\ r\ \text{: as set in the Preparation, and}\ w'(\theta) = \tfrac{a^2\theta}{2})\\
&= \frac{a^2\theta}{4\,r(\theta)}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
G'(\theta)
&= \frac{1\cdot\delta^2 r(\theta) - \theta\cdot\delta^2 r'(\theta)}{\left(\delta^2 r(\theta)\right)^2}
&&(\because\ \text{the rules for derivatives: quotients and constant multiples; }\delta^2 r(\theta) \neq 0)\\
&= \frac{\delta^2 r(\theta) - \theta\cdot\delta^2\,\dfrac{a^2\theta}{4\,r(\theta)}}{\left(\delta^2 r(\theta)\right)^2}
&&(\because\ r'(\theta) = \tfrac{a^2\theta}{4 r(\theta)})\\
&= \frac{\delta^2 r(\theta) - \delta^2\,\dfrac{a^2\theta^2}{4\,r(\theta)}}{\delta^4\,r(\theta)^2}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= \frac{\delta^2 r(\theta)^2 - \delta^2\,\dfrac{a^2\theta^2}{4}}{\delta^4\,r(\theta)^3}
&&(\because\ \text{multiplying the numerator and the denominator by}\ r(\theta)\ \text{})\\
&= \frac{\delta^2\left(r(\theta)^2 - \dfrac{a^2\theta^2}{4}\right)}{\delta^4\,r(\theta)^3}
&&(\because\ \text{distributivity})\\
&= \frac{\delta^2\cdot\delta^2}{\delta^4\,r(\theta)^3}
&&(\because\ r(\theta)^2 = w(\theta) = \delta^2 + \tfrac{a^2\theta^2}{4})\\
&= \frac{1}{r(\theta)^2\,r(\theta)}
&&(\because\ \text{cancellation})\\
&= \frac{1}{w(\theta)\sqrt{w(\theta)}}
&&(\because\ r(\theta)^2 = w(\theta)\ \text{and}\ r\ \text{: as set in the Preparation})\\
&= \frac{1}{w(\theta)^{3/2}}
&&(\because\ \blkref{def_three_halves_power})
\end{aligned}`),
      paragraph([
        math(String.raw`G'`),
        " is a quotient of differentiable functions with nonzero denominator, hence differentiable and therefore continuous (the rules for derivatives). From ",
        math(String.raw`0 < \pi`),
        " of ",
        ref("pi_is_positive"),
        " and the assumption ",
        math(String.raw`0 < a`),
        ", since in ",
        math(String.raw`\mathbb{R}`),
        " a product of positive numbers is positive (",
        math(String.raw`\mathbb{R}`),
        " is an ordered field, ",
        ref("set_and_algebra_notation"),
        "), we have ",
        math(String.raw`0 < a\pi`),
        ", hence ",
        math(String.raw`a\pi \neq 0`),
        ". From ",
        math(String.raw`0 < a\pi`),
        " and ",
        math(String.raw`0 < \tfrac{1}{2}`),
        " (comparison of rational numbers), for the same reason, ",
        math(String.raw`0 < \tfrac{a\pi}{2}`),
        ". From ",
        math(String.raw`0 < a\pi`),
        " and ",
        math(String.raw`0 < r(\pi)`),
        " of the Preparation, for the same reason, ",
        math(String.raw`0 < a\pi\,r(\pi)`),
        "; since in ",
        math(String.raw`\mathbb{R}`),
        " the reciprocal of a positive number is positive (again because it is an ordered field), ",
        math(String.raw`0 < \tfrac{1}{a\pi\,r(\pi)}`),
        ", and its product with ",
        math(String.raw`0 < 2`),
        " gives ",
        math(String.raw`0 < \tfrac{2}{a\pi\,r(\pi)}`),
        ". From the assumption ",
        math(String.raw`0 < \delta`),
        ", for the same reason, ",
        math(String.raw`0 < \delta^2`),
        "; taking reciprocals, ",
        math(String.raw`0 < \tfrac{1}{\delta^2}`),
        ", and its product with ",
        math(String.raw`0 < \pi`),
        " gives ",
        math(String.raw`0 < \tfrac{\pi}{\delta^2}`),
        ". Suppose that ",
        math(String.raw`r(\pi) \leq \tfrac{a\pi}{2}`),
        ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
r(\pi)^2
&= r(\pi)\cdot r(\pi)\\
&\leq \frac{a\pi}{2}\cdot r(\pi)
&&(\because\ \text{the assumption with both sides multiplied by}\ r(\pi) > 0\ \text{})\\
&\leq \frac{a\pi}{2}\cdot\frac{a\pi}{2}
&&(\because\ \text{the assumption with both sides multiplied by}\ \tfrac{a\pi}{2} > 0\ \text{above})\\
&= \frac{a^2\pi^2}{4}\\
&< \delta^2 + \frac{a^2\pi^2}{4}
&&(\because\ \text{the inequality above,}\ \delta^2 > 0)\\
&= r(\pi)^2
&&(\because\ r(\pi)^2 = w(\pi))
\end{aligned}`),
      paragraph([
        "which is a contradiction. Hence ",
        math(String.raw`r(\pi) > \tfrac{a\pi}{2} > 0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\frac{1}{r(\pi)}
&= \frac{a\pi}{2}\cdot\frac{2}{a\pi\,r(\pi)}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations; the facts above that}\ a\pi \neq 0\ \text{and}\ r(\pi) > 0)\\
&\leq r(\pi)\cdot\frac{2}{a\pi\,r(\pi)}
&&(\because\ \tfrac{a\pi}{2} < r(\pi)\ \text{with both sides multiplied by}\ \tfrac{2}{a\pi\,r(\pi)} > 0\ \text{above})\\
&= \frac{2}{a\pi}
&&(\because\ \text{cancellation})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\int_0^{\pi}\frac{d\theta}{\left(\delta^2+a^2\theta^2/4\right)^{3/2}}
&= \int_0^{\pi}G'(\theta)\,d\theta
&&(\because\ w\ \text{: as set in the Preparation, and}\ G'(\theta) = \tfrac{1}{w(\theta)^{3/2}})\\
&= G(\pi) - G(0)
&&(\because\ \text{(R4) applied to}\ G\ \text{})\\
&= \frac{\pi}{\delta^2\,r(\pi)} - \frac{0}{\delta^2\,r(0)}
&&(\because\ G\ \text{: as set in the Preparation})\\
&= \frac{\pi}{\delta^2}\cdot\frac{1}{r(\pi)}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&\leq \frac{\pi}{\delta^2}\cdot\frac{2}{a\pi}
&&(\because\ \tfrac{1}{r(\pi)} \leq \tfrac{2}{a\pi}\ \text{with both sides multiplied by}\ \tfrac{\pi}{\delta^2} > 0\ \text{above})\\
&= \frac{2}{a\,\delta^2}
&&(\because\ \text{cancellation})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明のゴールラインの確認、二回目）: π > 0 から出す aπ > 0・aπ ≠ 0・aπ/2 > 0・2/(aπ r(π)) > 0・π/δ² > 0 を、正の数どうしの積と正の数の逆数は正（ℝ は順序体 set_and_algebra_notation）の段を書いて G' の連続性の後の段落に置き、鎖の根拠 5 か所（δ² > 0 を含む）を「上の」で引く形にした。値と主張は不変。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 散文の「remark_real_analysis_facts_R3_R4 の円周率の数値の評価より π > 0」を pi_is_positive の参照にした。値と主張は不変。",
        "2026-11-02: 旧 closed_form_log_integral (3) を独立の主張にした。3/2 乗を def_three_halves_power で定め、G' の計算を w'・r' の鎖と 1 行 1 操作の鎖に分け、√(δ² + a²π²/4) ≥ aπ/2 を平方根の単調性ではなく背理法の鎖で示した。",
      ],
    },
  },

  {
    id: "critical_claim_nonnegative_real_order_from_squares",
    kind: "claim",
    title: { tex: String.raw`u^2 \leq v^2 \Longrightarrow u \leq v \quad (u, v \in \mathbb{R}_{\geq 0})` },
    labels: ["nonnegative_real_order_from_squares"],
    lean: ["Ising2D.nonnegative_real_order_from_squares"],
    statement: [
      paragraph([
        "If ",
        math(String.raw`u, v \in \mathbb{R}_{\geq 0}`),
        " satisfy ",
        math(String.raw`u^2 \leq v^2`),
        ", then ",
        math(String.raw`u \leq v`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Suppose that ",
        math(String.raw`v < u`),
        ". Since ",
        math(String.raw`0 \leq v < u`),
        ", we have ",
        math(String.raw`u > 0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
v^2
&= v\cdot v\\
&\leq v\cdot u
&&(\because\ \text{the assumption}\ v < u\ \text{with both sides multiplied by}\ v \geq 0\ \text{})\\
&< u\cdot u
&&(\because\ \text{the assumption}\ v < u\ \text{with both sides multiplied by}\ u > 0\ \text{})\\
&= u^2
\end{aligned}`),
      paragraph([
        "This contradicts ",
        math(String.raw`u^2 \leq v^2`),
        ". Hence ",
        math(String.raw`u \leq v`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: sine_integral_two_sided の証明が平方根どうしの大小（D_2 ≤ D_1、D_1 ≥ p、D_2 ≥ c_0 p、D_1, D_2 ≥ δ）を本文に無い平方根の単調性で済ませていたので、その根拠として足した。",
      ],
    },
  },

  {
    id: "critical_definition_sine_integral_constant",
    kind: "definition",
    title: { tex: String.raw`B := \tfrac{\pi^2}{12\,c_0(1+c_0)}` },
    labels: ["def_sine_integral_constant"],
    lean: ["Ising2D.Bconst"],
    statement: [
      paragraph([
        "Using ",
        math(String.raw`c_0`),
        " of ",
        ref("def_sine_bound_constant"),
        ", define",
      ]),
      displayMath(String.raw`B := \frac{\pi^2}{12\,c_0\left(1+c_0\right)} \in \mathbb{R}`),
      paragraph([
        "By ",
        ref("sine_bound_constant_numerical_bounds"),
        ", ",
        math(String.raw`c_0 \geq 0.5887 > 0`),
        ", hence ",
        math(String.raw`1 + c_0 > 0`),
        ", and the denominator ",
        math(String.raw`12\,c_0(1+c_0)`),
        " is a product of positive real numbers, so it is not 0. We use ",
        math(String.raw`\mathbb{R}`),
        " because ",
        math(String.raw`\pi`),
        " is a real number.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: sine_integral_two_sided の主張の中で置いていた B を独立の定義にし、分母が 0 でないことを書いた。",
      ],
    },
  },

  {
    id: "critical_claim_sine_integral_constant_numerical_bound",
    kind: "claim",
    title: { tex: String.raw`B \leq 0.88` },
    labels: ["sine_integral_constant_numerical_bound"],
    lean: ["Ising2D.Bconst_le"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`B`),
        " of ",
        ref("def_sine_integral_constant"),
        ", ",
        math(String.raw`B \leq 0.88`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Adding ",
        math(String.raw`1`),
        " to both sides of ",
        math(String.raw`c_0 \geq 0.5887`),
        " of ",
        ref("sine_bound_constant_numerical_bounds"),
        " gives ",
        math(String.raw`1 + c_0 \geq 1.5887 > 0`),
        ". From these we obtain the following.",
      ]),
      displayMath(String.raw`\begin{aligned}
12\,c_0\left(1+c_0\right)
&\geq 12\cdot 0.5887\cdot\left(1+c_0\right)
&&(\because\ c_0 \geq 0.5887\ \text{with both sides multiplied by}\ 12\left(1+c_0\right) > 0\ \text{})\\
&\geq 12\cdot 0.5887\cdot 1.5887
&&(\because\ 1 + c_0 \geq 1.5887\ \text{with both sides multiplied by}\ 12\cdot 0.5887 > 0\ \text{})\\
&= 11.22321228
&&(\because\ \mathbb{Q}\ \text{: arithmetic operations})\\
&\geq 11.22
&&(\because\ \mathbb{Q}\ \text{: comparison})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\frac{1}{12\,c_0\left(1+c_0\right)}
&= \frac{11.22}{12\,c_0\left(1+c_0\right)}\cdot\frac{1}{11.22}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&\leq \frac{12\,c_0\left(1+c_0\right)}{12\,c_0\left(1+c_0\right)}\cdot\frac{1}{11.22}
&&(\because\ 11.22 \leq 12\,c_0(1+c_0)\ \text{with both sides multiplied by}\ \tfrac{1}{12c_0(1+c_0)\cdot 11.22} > 0\ \text{})\\
&= \frac{1}{11.22}
&&(\because\ \text{cancellation})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
B
&= \frac{\pi^2}{12\,c_0\left(1+c_0\right)}
&&(\because\ \blkref{def_sine_integral_constant})\\
&\leq \frac{9.8697}{12\,c_0\left(1+c_0\right)}
&&(\because\ \blkref{pi_squared_numerical_bounds}\ \text{:}\ \pi^2 \leq 9.8697\ \text{with both sides divided by}\ 12\,c_0(1+c_0) > 0\ \text{})\\
&\leq \frac{9.8697}{11.22}
&&(\because\ \text{the inequality of the Preparation}\ \tfrac{1}{12c_0(1+c_0)} \leq \tfrac{1}{11.22}\ \text{with both sides multiplied by}\ 9.8697 > 0\ \text{})\\
&= \frac{98697}{112200}
&&(\because\ \mathbb{Q}\ \text{: arithmetic operations})\\
&\leq \frac{98736}{112200}
&&(\because\ 98697 \leq 98736\ \text{with both sides divided by}\ 112200 > 0\ \text{})\\
&= 0.88
&&(\because\ \mathbb{Q}\ \text{: arithmetic operations; }0.88\cdot 112200 = 98736)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: sine_integral_two_sided の主張の括弧書きと証明の末尾にあった B の数値評価を独立の主張にし、積の評価と割り算の評価を 1 行 1 操作の鎖にした。",
      ],
    },
  },

  {
    id: "critical_010_claim_sine_integral_two_sided",
    kind: "claim",
    origin: { path: SRC, ordinal: 12 },
    title: { tex: String.raw`2\log\frac{\pi}{\delta} \leq \int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2+\sin^2(\theta/2)}} \leq 2\log\frac{\pi}{\delta} + \frac{2\delta^2}{\pi^2} + B` },
    labels: ["sine_integral_two_sided"],
    lean: ["Ising2D.sine_integral_two_sided"],
    statement: [
      paragraph([
        "The square root is that of ",
        ref("definition_of_sqrt_r_positive"),
        ", the sine is that of ",
        ref("def_sin"),
        ", ",
        math(String.raw`\log`),
        " is that of ",
        ref("def_real_logarithm_positive"),
        ", and ",
        math(String.raw`B`),
        " is that of ",
        ref("def_sine_integral_constant"),
        ". If ",
        math(String.raw`\delta \in \mathbb{R}_{>0}`),
        ", then",
      ]),
      displayMath(
        String.raw`2\log\frac{\pi}{\delta}
\ \leq\ \int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2+\sin^2\!\left(\frac{\theta}{2}\right)}}
\ \leq\ 2\log\frac{\pi}{\delta} + \frac{2\delta^2}{\pi^2} + B`,
      ),
      paragraph([
        "If ",
        math(String.raw`\theta \in [0,\pi]`),
        ", then ",
        math(String.raw`\tfrac{\theta}{2} \in [0,\tfrac{\pi}{2}]`),
        ", so ",
        math(String.raw`\sin\tfrac{\theta}{2}`),
        " is defined; the expression under the square root is at least ",
        math(String.raw`\delta^2 > 0`),
        ", so the square root is also defined. We use ",
        math(String.raw`\mathbb{R}`),
        " because we use the integral over the interval ",
        math(String.raw`[0,\pi]`),
        " and the real logarithm ((R3)(R4) of ",
        ref("remark_real_analysis_facts_R3_R4"),
        " and the rules for derivatives).",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. By ",
        ref("pi_is_positive"),
        ", ",
        math(String.raw`\pi > 0`),
        ", and by ",
        ref("sine_bound_constant_numerical_bounds"),
        ", ",
        math(String.raw`c_0 \geq 0.5887 > 0`),
        ". For ",
        math(String.raw`\theta \in [0,\pi]`),
        ", set ",
        math(String.raw`p := \tfrac{\theta}{2} \in [0,\tfrac{\pi}{2}]`),
        ", ",
        math(String.raw`s := \sin p`),
        ", ",
        math(String.raw`D_1 := \sqrt{\delta^2+p^2}`),
        ", and ",
        math(String.raw`D_2 := \sqrt{\delta^2+s^2}`),
        " (",
        math(String.raw`p, s, D_1, D_2`),
        " are functions of ",
        math(String.raw`\theta`),
        " with values in ",
        math(String.raw`\mathbb{R}`),
        "). By ",
        ref("sine_half_angle_linear_bounds"),
        ", ",
        math(String.raw`c_0 p \leq s \leq p`),
        "; by ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`D_1, D_2 \geq 0`),
        ", ",
        math(String.raw`D_1^2 = \delta^2+p^2`),
        ", and ",
        math(String.raw`D_2^2 = \delta^2+s^2`),
        ". Moreover, since ",
        math(String.raw`p^2 = \tfrac{\theta^2}{4}`),
        ", we have ",
        math(String.raw`D_1 = \sqrt{\delta^2+\theta^2/4}`),
        ".",
      ]),
      displayMath(String.raw`0 \leq c_0 p \leq s
\qquad (\because\ c_0 > 0,\ p \geq 0\ \text{give}\ c_0 p \geq 0\text{; }\blkref{sine_half_angle_linear_bounds})`),
      displayMath(String.raw`\delta^2 \leq \delta^2 + p^2 = D_1^2,\quad \delta^2 \leq \delta^2 + s^2 = D_2^2
\qquad (\because\ p^2, s^2 \geq 0)`),
      displayMath(String.raw`0 < \delta \leq D_1,\quad 0 < \delta \leq D_2
\qquad (\because\ \blkref{nonnegative_real_order_from_squares}\ \text{applied to}\ (u,v) = (\delta, D_1), (\delta, D_2)\ \text{})`),
      paragraph([
        "By the rules for derivatives in ",
        ref("remark_real_analysis_facts_R3_R4"),
        " (constant functions, the identity function, constant multiples, products, sums, square roots, composition, quotients) and the derivative of the sine, ",
        math(String.raw`\theta \mapsto \tfrac{1}{D_1}`),
        " and ",
        math(String.raw`\theta \mapsto \tfrac{1}{D_2}`),
        " are differentiable on ",
        math(String.raw`[0,\pi]`),
        " (the expression under the square root is at least ",
        math(String.raw`\delta^2 > 0`),
        ", and the denominator is at least ",
        math(String.raw`\delta > 0`),
        "), hence continuous, and their difference is also continuous.",
      ]),
      paragraph(["Pointwise comparison."]),
      displayMath(String.raw`\begin{aligned}
s^2
&= s\cdot s\\
&\leq s\cdot p
&&(\because\ s \leq p\ \text{with both sides multiplied by}\ s \geq 0\ \text{})\\
&\leq p\cdot p
&&(\because\ s \leq p\ \text{with both sides multiplied by}\ p \geq 0\ \text{})\\
&= p^2
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
D_2^2
&= \delta^2 + s^2
&&(\because\ \blkref{definition_of_sqrt_r_positive})\\
&\leq \delta^2 + p^2
&&(\because\ s^2 \leq p^2\ \text{with}\ \delta^2\ \text{added to both sides})\\
&= D_1^2
&&(\because\ \blkref{definition_of_sqrt_r_positive})
\end{aligned}`),
      displayMath(String.raw`D_2 \leq D_1
\qquad (\because\ \blkref{nonnegative_real_order_from_squares}\ \text{applied to}\ (u,v) = (D_2, D_1)\ \text{})`),
      displayMath(String.raw`\begin{aligned}
\frac{1}{D_1}
&= D_2\cdot\frac{1}{D_1D_2}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations; }D_1D_2 \neq 0)\\
&\leq D_1\cdot\frac{1}{D_1D_2}
&&(\because\ D_2 \leq D_1\ \text{with both sides multiplied by}\ \tfrac{1}{D_1D_2} > 0\ \text{})\\
&= \frac{1}{D_2}
&&(\because\ \text{cancellation})
\end{aligned}`),
      paragraph(["Lower estimate."]),
      displayMath(String.raw`\begin{aligned}
\int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2+\sin^2(\theta/2)}}
&= \int_0^{\pi}\frac{d\theta}{D_2}
&&(\because\ p, s, D_2\ \text{: as set in the Preparation})\\
&\geq \int_0^{\pi}\frac{d\theta}{D_1}
&&(\because\ \text{monotonicity in (R3), and, at each point,}\ \tfrac{1}{D_1} \leq \tfrac{1}{D_2})\\
&= \int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2+\theta^2/4}}
&&(\because\ D_1 = \sqrt{\delta^2+\theta^2/4})\\
&\geq 2\log\frac{\pi}{\delta}
&&(\because\ \blkref{log_integral_two_sided_bounds}\ \text{: the lower estimate})
\end{aligned}`),
      paragraph([
        "Preparation for the pointwise estimate of the difference. Since ",
        math(String.raw`\theta^3 = (2p)^3 = 8p^3`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
p - s
&= \frac{\theta}{2} - \sin\frac{\theta}{2}
&&(\because\ p, s\ \text{: as set in the Preparation})\\
&\leq \frac{\theta^3}{48}
&&(\because\ \blkref{elementary_sine_bounds})\\
&= \frac{p^3}{6}
&&(\because\ \theta^3 = 8p^3\ \text{and}\ \mathbb{Q}\ \text{: arithmetic operations})
\end{aligned}`),
      displayMath(String.raw`0 \leq p + s \leq p + p = 2p
\qquad (\because\ 0 \leq s \leq p)`),
      displayMath(String.raw`p \leq D_1
\qquad (\because\ p^2 \leq \delta^2 + p^2 = D_1^2\ \text{and}\ \blkref{nonnegative_real_order_from_squares}\ \text{applied to}\ (u,v) = (p, D_1)\ \text{})`),
      displayMath(String.raw`\begin{aligned}
\left(c_0p\right)^2
&= c_0p\cdot c_0p\\
&\leq c_0p\cdot s
&&(\because\ c_0p \leq s\ \text{with both sides multiplied by}\ c_0p \geq 0\ \text{})\\
&\leq s\cdot s
&&(\because\ c_0p \leq s\ \text{with both sides multiplied by}\ s \geq 0\ \text{})\\
&\leq \delta^2 + s^2
&&(\because\ \delta^2 \geq 0)\\
&= D_2^2
&&(\because\ \blkref{definition_of_sqrt_r_positive})
\end{aligned}`),
      displayMath(String.raw`c_0p \leq D_2
\qquad (\because\ \blkref{nonnegative_real_order_from_squares}\ \text{applied to}\ (u,v) = (c_0p, D_2)\ \text{})`),
      displayMath(String.raw`p + c_0p \leq D_1 + D_2
\qquad (\because\ p \leq D_1\ \text{and}\ c_0p \leq D_2\ \text{added side by side})`),
      displayMath(String.raw`\begin{aligned}
D_1D_2\left(D_1+D_2\right)
&\geq p\cdot D_2\left(D_1+D_2\right)
&&(\because\ p \leq D_1\ \text{with both sides multiplied by}\ D_2(D_1+D_2) > 0\ \text{})\\
&\geq p\cdot c_0p\cdot\left(D_1+D_2\right)
&&(\because\ c_0p \leq D_2\ \text{with both sides multiplied by}\ p(D_1+D_2) \geq 0\ \text{})\\
&\geq p\cdot c_0p\cdot\left(p + c_0p\right)
&&(\because\ p + c_0p \leq D_1 + D_2\ \text{with both sides multiplied by}\ p\cdot c_0p \geq 0\ \text{})\\
&= c_0\left(1+c_0\right)p^3
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})
\end{aligned}`),
      paragraph([
        "Pointwise estimate of the difference. When ",
        math(String.raw`p > 0`),
        ", since ",
        math(String.raw`c_0(1+c_0)p^3 > 0`),
        ", we use the estimate of the reciprocal of the denominator",
      ]),
      displayMath(String.raw`\begin{aligned}
\frac{1}{D_1D_2\left(D_1+D_2\right)}
&= \frac{c_0\left(1+c_0\right)p^3}{D_1D_2\left(D_1+D_2\right)}\cdot\frac{1}{c_0\left(1+c_0\right)p^3}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&\leq \frac{D_1D_2\left(D_1+D_2\right)}{D_1D_2\left(D_1+D_2\right)}\cdot\frac{1}{c_0\left(1+c_0\right)p^3}
&&(\because\ c_0(1+c_0)p^3 \leq D_1D_2(D_1+D_2)\ \text{with both sides multiplied by}\ \tfrac{1}{D_1D_2(D_1+D_2)\,c_0(1+c_0)p^3} > 0\ \text{})\\
&= \frac{1}{c_0\left(1+c_0\right)p^3}
&&(\because\ \text{cancellation})
\end{aligned}`),
      paragraph(["to obtain"]),
      displayMath(String.raw`\begin{aligned}
\frac{1}{D_2} - \frac{1}{D_1}
&= \frac{D_1 - D_2}{D_1D_2}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations; }D_1D_2 \neq 0)\\
&= \frac{\left(D_1 - D_2\right)\left(D_1+D_2\right)}{D_1D_2\left(D_1+D_2\right)}
&&(\because\ \text{multiplying the numerator and the denominator by}\ D_1+D_2 > 0\ \text{})\\
&= \frac{D_1^2 - D_2^2}{D_1D_2\left(D_1+D_2\right)}
&&(\because\ \text{distributivity})\\
&= \frac{\left(\delta^2+p^2\right) - \left(\delta^2+s^2\right)}{D_1D_2\left(D_1+D_2\right)}
&&(\because\ \blkref{definition_of_sqrt_r_positive})\\
&= \frac{p^2 - s^2}{D_1D_2\left(D_1+D_2\right)}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= \frac{\left(p-s\right)\left(p+s\right)}{D_1D_2\left(D_1+D_2\right)}
&&(\because\ \text{distributivity})\\
&\leq \frac{\frac{p^3}{6}\left(p+s\right)}{D_1D_2\left(D_1+D_2\right)}
&&(\because\ p - s \leq \tfrac{p^3}{6}\ \text{with both sides multiplied by}\ \tfrac{p+s}{D_1D_2(D_1+D_2)} \geq 0\ \text{})\\
&\leq \frac{\frac{p^3}{6}\cdot 2p}{D_1D_2\left(D_1+D_2\right)}
&&(\because\ p + s \leq 2p\ \text{with both sides multiplied by}\ \tfrac{p^3/6}{D_1D_2(D_1+D_2)} \geq 0\ \text{})\\
&= \frac{p^4}{3}\cdot\frac{1}{D_1D_2\left(D_1+D_2\right)}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&\leq \frac{p^4}{3}\cdot\frac{1}{c_0\left(1+c_0\right)p^3}
&&(\because\ \text{the estimate of the reciprocal of the denominator with both sides multiplied by}\ \tfrac{p^4}{3} \geq 0\ \text{})\\
&= \frac{p}{3c_0\left(1+c_0\right)}
&&(\because\ \text{cancellation; }p \neq 0)\\
&= \frac{\theta}{6c_0\left(1+c_0\right)}
&&(\because\ p = \tfrac{\theta}{2})
\end{aligned}`),
      paragraph([
        "When ",
        math(String.raw`p = 0`),
        ", by ",
        ref("sine_zero"),
        ", ",
        math(String.raw`s = \sin 0 = 0 = p`),
        ", so ",
        math(String.raw`D_2 = D_1`),
        ", and since ",
        math(String.raw`\theta = 2p = 0`),
        ",",
      ]),
      displayMath(String.raw`\frac{1}{D_2} - \frac{1}{D_1} = 0 = \frac{\theta}{6c_0\left(1+c_0\right)}
\qquad (\because\ D_2 = D_1,\ \theta = 0)`),
      paragraph([
        "Therefore, at each point of ",
        math(String.raw`[0,\pi]`),
        ", ",
        math(String.raw`\tfrac{1}{D_2} - \tfrac{1}{D_1} \leq \tfrac{\theta}{6c_0(1+c_0)}`),
        ". By the rules for derivatives (constant multiples, products, the identity function), ",
        math(String.raw`F(\theta) := \tfrac{\theta^2}{2}`),
        " is differentiable with ",
        math(String.raw`F'(\theta) = \tfrac{1}{2}(1\cdot\theta + \theta\cdot 1) = \theta`),
        ", and ",
        math(String.raw`F'`),
        " is the identity function, hence continuous. ",
        math(String.raw`\theta \mapsto \tfrac{\theta}{6c_0(1+c_0)}`),
        " is also a constant multiple of the identity function, hence differentiable and therefore continuous (the rules for derivatives).",
      ]),
      displayMath(String.raw`\begin{aligned}
\int_0^{\pi}\left(\frac{1}{D_2}-\frac{1}{D_1}\right)d\theta
&\leq \int_0^{\pi}\frac{\theta}{6c_0\left(1+c_0\right)}\,d\theta
&&(\because\ \text{monotonicity in (R3), and the pointwise estimate of the difference})\\
&= \frac{1}{6c_0\left(1+c_0\right)}\int_0^{\pi}\theta\,d\theta
&&(\because\ \text{linearity in (R3) with}\ \lambda = \tfrac{1}{6c_0(1+c_0)},\ \nu = 0\ \text{})\\
&= \frac{1}{6c_0\left(1+c_0\right)}\left(\frac{\pi^2}{2} - \frac{0^2}{2}\right)
&&(\because\ \text{(R4) applied to}\ F\ \text{})\\
&= \frac{\pi^2}{12c_0\left(1+c_0\right)}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations})\\
&= B
&&(\because\ \blkref{def_sine_integral_constant})
\end{aligned}`),
      paragraph(["Upper estimate."]),
      displayMath(String.raw`\begin{aligned}
\int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2+\sin^2(\theta/2)}}
&= \int_0^{\pi}\frac{d\theta}{D_2}
&&(\because\ p, s, D_2\ \text{: as set in the Preparation})\\
&= \int_0^{\pi}\left(\frac{1}{D_1} + \left(\frac{1}{D_2}-\frac{1}{D_1}\right)\right)d\theta
&&(\because\ \mathbb{R}\ \text{: arithmetic operations at each point})\\
&= \int_0^{\pi}\frac{d\theta}{D_1} + \int_0^{\pi}\left(\frac{1}{D_2}-\frac{1}{D_1}\right)d\theta
&&(\because\ \text{linearity in (R3) with}\ \lambda = \nu = 1\ \text{})\\
&= \int_0^{\pi}\frac{d\theta}{\sqrt{\delta^2+\theta^2/4}} + \int_0^{\pi}\left(\frac{1}{D_2}-\frac{1}{D_1}\right)d\theta
&&(\because\ D_1 = \sqrt{\delta^2+\theta^2/4})\\
&\leq \left(2\log\frac{\pi}{\delta} + \frac{2\delta^2}{\pi^2}\right) + \int_0^{\pi}\left(\frac{1}{D_2}-\frac{1}{D_1}\right)d\theta
&&(\because\ \blkref{log_integral_two_sided_bounds}\ \text{: the upper estimate})\\
&\leq \left(2\log\frac{\pi}{\delta} + \frac{2\delta^2}{\pi^2}\right) + B
&&(\because\ \text{the estimate of the integral of the difference}\ \textstyle\int_0^{\pi}(\tfrac{1}{D_2}-\tfrac{1}{D_1})\,d\theta \leq B)\\
&= 2\log\frac{\pi}{\delta} + \frac{2\delta^2}{\pi^2} + B
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 1 ブロック 1 主張にするため、B の定義を def_sine_integral_constant へ、B ≤ 0.88 を sine_integral_constant_numerical_bound へ分けた。平方根どうしの大小を nonnegative_real_order_from_squares から、0 ≤ c_0 p ≤ s・D_1, D_2 ≥ δ > 0・被積分関数の連続性・F(θ) = θ²/2 の導関数を準備に書き、各点の大小と差の各点評価を 1 行 1 操作の鎖にした。「これが対数発散の源である」の段落は解釈なので注記 note_critical_010_claim_sine_integral_two_sided_log_divergence_source へ移した。",
      ],
    },
  },
]);
