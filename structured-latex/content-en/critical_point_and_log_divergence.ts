import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * Part "Critical point", chapter "The critical point K_c and the logarithmic divergence of d²f/dK²". The items that the chapter plan (`tools/chapter-plan.ts`)
 * assigns to this chapter are arranged in dependency order within the chapter. The last block of the chapter claims the goal formula of this chapter.
 */

export default defineBlocks([
  {
    id: "heading_part_critical_point",
    kind: "heading",
    level: 1,
    title: { text: "Critical point" },
    labels: [],
  },
  {
    id: "heading_chapter_critical_point_and_log_divergence",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`\text{The critical point }K_c\text{ and the logarithmic divergence of }\frac{d^2f}{dK^2}\text{}` },
    labels: [],
  },
  {
    id: "critical_000_remark_escape_to_real_analysis_chapter_E",
    kind: "remark",
    origin: { path: "structured-latex/content/020_critical_point.ts", ordinal: 2 },
    title: { text: "Facts from real analysis newly brought into this chapter ((R5), (R6), numerical estimates)" },
    labels: ["remark_real_analysis_escape_chapter_E"],
    statement: [
      paragraph([
        ref("remark_real_analysis_escape_point"),
        " stated that, up to obtaining the expression ",
        ref("onsager_exact_solution"),
        " for the free energy, the only place where we move to real analysis is ",
        ref("riemann_sum_to_integral"),
        ", and that the only facts brought in from outside are the 2 facts (R1) Heine–Cantor and ",
        "(R2) Riemann integrability of continuous functions.",
      ]),
      paragraph([
        "**This chapter takes that expression as its starting point and deals with derivatives of integrals, so it brings in additional external facts.**",
        " Linearity and monotonicity of the integral (R3) and the fundamental theorem of calculus (R4) are used as brought in by ",
        ref("remark_real_analysis_facts_R3_R4"),
        ". What this chapter newly adds is only the following 2 facts and the numerical estimates listed at the end of this remark, and they are not used elsewhere.",
      ]),
      list([
        [
          "(R5) **Differentiation under the integral sign (Leibniz's rule)**: if ",
          math(String.raw`g(t,x)`),
          " and ",
          math(String.raw`\dfrac{\partial g}{\partial x}(t,x)`),
          " are continuous on ",
          math(String.raw`[a,b]\times[x_1,x_2]`),
          " (as functions of 2 variables), then ",
          math(String.raw`x \mapsto \int_a^b g(t,x)\,dt`),
          " is differentiable on ",
          math(String.raw`[x_1,x_2]`),
          " and ",
          math(String.raw`\dfrac{d}{dx}\int_a^b g(t,x)\,dt = \int_a^b \dfrac{\partial g}{\partial x}(t,x)\,dt`),
          ".",
        ],
        [
          "(R6) **Integration by substitution**: if ",
          math(String.raw`u : [a,b] \to \mathbb{R}`),
          " is differentiable, ",
          math(String.raw`u'`),
          " is continuous, and ",
          math(String.raw`g`),
          " is continuous on an interval containing ",
          math(String.raw`u([a,b])`),
          ", then ",
          math(String.raw`\int_a^b g(u(t))u'(t)\,dt = \int_{u(a)}^{u(b)} g(s)\,ds`),
          ".",
        ],
      ]),
      paragraph(["Which fact is used at which step is as follows."]),
      list([
        [
          "(R3) is used in ",
          ref("kappa_of_K_basic"),
          " (the estimate of the increment) and in each inequality of ",
          ref("second_derivative_log_divergence"),
          " (the steps that lift a pointwise estimate of the integrand to the integral).",
        ],
        [
          "(R4) is used in ",
          ref("kappa_of_K_basic"),
          " (the estimate of the increment) and in ",
          ref("second_derivative_log_divergence"),
          " (the integral of a constant function, and the estimate of the increment of ",
          math(String.raw`F(s) = -s^2\log s`),
          ").",
        ],
        [
          "(R5) is used only in the step of ",
          ref("second_derivative_log_divergence"),
          " that sets ",
          math(String.raw`\dfrac{d^2}{d\kappa^2}\int_0^{2\pi}\gamma\,d\theta = \int_0^{2\pi}\dfrac{\partial^2\gamma}{\partial\kappa^2}\,d\theta`),
          " (applied twice).",
        ],
        [
          "(R6) is used only in the step of the proof of ",
          ref("second_derivative_log_divergence"),
          " that sets ",
          math(String.raw`\int_0^{2\pi} = 2\int_0^{\pi}`),
          " (the reflection by ",
          math(String.raw`\theta \mapsto 2\pi-\theta`),
          ").",
        ],
        [
          "The differentiation rules from ",
          ref("remark_real_analysis_facts_R3_R4"),
          " are used in ",
          ref("kappa_of_K_basic"),
          " as well, in the steps that compute the derivatives of ",
          math(String.raw`\tanh`),
          ", ",
          math(String.raw`K^*`),
          ", ",
          math(String.raw`\kappa`),
          ", ",
          math(String.raw`\kappa'`),
          ", and ",
          math(String.raw`\cosh t/\sinh^2 t`),
          ", and in the steps that state the continuity of ",
          math(String.raw`\kappa'`),
          " and others. They are also used in ",
          ref("second_derivative_log_divergence"),
          ", in the step that states the parity of ",
          math(String.raw`G'`),
          " and ",
          math(String.raw`G''`),
          " by the chain rule, and in the steps that state the derivative of ",
          math(String.raw`F(s) = -s^2\log s`),
          " and its continuity.",
        ],
      ]),
      paragraph([
        "**No other analytic tools (improper integrals, uniform convergence, dominated convergence, real analyticity, the mean value theorem) are used.**",
        " In particular, every integral appearing in this chapter is an integral of a continuous function over a bounded closed interval, and no improper integral appears",
        " (the integrand diverges only when ",
        math(String.raw`\kappa = 0`),
        ", and every estimate in this chapter is made under ",
        math(String.raw`\kappa \neq 0`),
        ").",
      ]),
      paragraph([
        "Also, ",
        ref("kappa_of_K_basic"),
        " brings in the following numerical estimates of values of elementary functions without proving them in the text: ",
        math(String.raw`1.02006 \leq \cosh\tfrac15 \leq 1.020067`),
        ", ",
        math(String.raw`0.201336 \leq \sinh\tfrac15 \leq 0.2013361`),
        ". They are used only as inequalities up to the digits shown (the numerical check is placed in ",
        "sagemath/check/kappa_of_K_basic/).",
      ]),
      paragraph([
        ref("second_derivative_log_divergence"),
        " also brings in the following numerical estimates without proving them in the text: ",
        math(String.raw`\sinh\tfrac14 \leq 0.2527`),
        ", ",
        math(String.raw`\cosh\tfrac14 \leq 1.0315`),
        ", ",
        math(String.raw`\log\cosh\tfrac14 \leq 0.0310`),
        ", ",
        math(String.raw`\cosh\tfrac12 \leq 1.1277`),
        ", ",
        math(String.raw`0.6931 \leq \log 2 \leq 0.6932`),
        ", ",
        math(String.raw`\log(2\pi) \leq 1.8380`),
        ". They are used only as inequalities up to the digits shown (the numerical check is placed in ",
        "sagemath/check/second_derivative_log_divergence/).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-10-31: 章立ての組み直しで、臨界点の章の冒頭へ移した。(R3)(R4) は数学的道具立ての章に残った積分の評価（cosh_addition_and_half_angle・elementary_sine_bounds・closed_form_log_integral・sine_integral_two_sided）も使うので、その宣言を数学的道具立ての章の注記 remark_real_analysis_facts_R3_R4 へ移し、ここはそれを引いて (R5)(R6) を足す形にした。使い道の一覧から数学的道具立ての項を外し、kappa_of_K_basic・second_derivative_log_divergence が (R3)(R4) を使う箇所を補った。数学の中身は変えていない。",
      ],
    },
  },
  {
    id: "TV1_hatZ_hatY_044_claim_critical_condition",
    kind: "claim",
    origin: {
      path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/043_claim_臨界条件_c1_eq_s1c2.typ",
      ordinal: 44,
    },
    title: { tex: String.raw`c_1 = s_1 c_2 \text{ is equivalent to the critical condition } s_1 s_2 = 1 \text{}` },
    labels: ["critical_condition_c1_eq_s1_c2"],
    lean: ["Ising2D.critical_condition_c1_eq_s1_c2"],
    statement: [
      paragraph([
        "For the symbols ",
        math(String.raw`c_1 = \cosh 2K_1`),
        ", ",
        math(String.raw`s_1 = \sinh 2K_1`),
        ", ",
        math(String.raw`c_2 = \cosh 2K_2`),
        ", ",
        math(String.raw`s_2 = \sinh 2K_2`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ", let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ". Then",
      ]),
      displayMath(String.raw`c_1 = s_1 c_2 \iff s_1 s_2 = 1`),
      paragraph([
        "That is, ",
        math(String.raw`\cosh 2K_1 = \sinh 2K_1 \cosh 2K_2`),
        " holds if and only if the critical condition ",
        math(String.raw`\sinh 2K_1 \sinh 2K_2 = 1`),
        " of the Ising model holds.",
      ]),
    ],
    proof: [
      paragraph([
        "Step 0: membership and positivity. ",
        "Since ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", we have ",
        math(String.raw`2K_1, 2K_2 \in \mathbb{R}_{>0}`),
        ", and applying ",
        ref("cosh_sinh_basic_properties"),
        " (3) to ",
        math(String.raw`x = 2K_1`),
        " and ",
        math(String.raw`x = 2K_2`),
        " gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c_1
&= \cosh 2K_1
&& (\because\ \text{definition of the symbols})\\
&> \sinh 2K_1
&& (\because\ 2K_1>0\ \text{, at which}\ \cosh x>\sinh x,\ \blkref{cosh_sinh_basic_properties})\\
&= s_1
&& (\because\ \text{definition of the symbols})\\
&> 0
&& (\because\ 2K_1>0\ \text{, at which}\ \sinh x>0,\ \blkref{cosh_sinh_basic_properties})\\[3pt]
c_2
&= \cosh 2K_2
&& (\because\ \text{definition of the symbols})\\
&> \sinh 2K_2
&& (\because\ 2K_2>0\ \text{, at which}\ \cosh x>\sinh x,\ \blkref{cosh_sinh_basic_properties})\\
&= s_2
&& (\because\ \text{definition of the symbols})\\
&> 0
&& (\because\ 2K_2>0\ \text{, at which}\ \sinh x>0,\ \blkref{cosh_sinh_basic_properties})
\end{aligned}`,
      ),
      paragraph([
        "In particular, ",
        math(String.raw`c_1, s_1, c_2, s_2 \in \mathbb{R}_{>0}`),
        ". Also, by (2) of the same block,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c_1^2
&= 1+s_1^2
&& (\because\ \cosh^2 x-\sinh^2 x=1\ \text{with}\ x=2K_1\ \text{substituted},\ \blkref{cosh_sinh_basic_properties})\\
c_2^2
&= 1+s_2^2
&& (\because\ \cosh^2 x-\sinh^2 x=1\ \text{with}\ x=2K_2\ \text{substituted},\ \blkref{cosh_sinh_basic_properties})
\end{aligned}`,
      ),
      paragraph([
        "Step 1: proof of ",
        math(String.raw`(\Rightarrow)`),
        ". ",
        "Assume ",
        math(String.raw`c_1 = s_1 c_2`),
        ". Both sides are positive real numbers (",
        math(String.raw`s_1 c_2 > 0`),
        "). First, squaring both sides and substituting the 2 equalities of Step 0, we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c_1^2
&= (s_1 c_2)^2
   \quad (\because\ c_1 = s_1 c_2\ \text{(assumption)}) \\
&= s_1^2 c_2^2
   \quad (\because\ \text{the square of a product is the product of the squares}) \\
&= s_1^2 (1 + s_2^2)
   \quad (\because\ \text{Step 0: } c_2^2 = 1 + s_2^2) \\
&= s_1^2 + s_1^2 s_2^2
   \quad (\because\ \text{distributivity})
\end{aligned}`,
      ),
      paragraph(["Subtracting ", math(String.raw`s_1^2`), " from both sides of this, we get"]),
      displayMath(
        String.raw`\begin{aligned}
(s_1 s_2)^2
&= s_1^2 s_2^2
   \quad (\because\ \text{the square of a product is the product of the squares}) \\
&= c_1^2 - s_1^2
   \quad (\because\ \text{subtracting } s_1^2 \text{ from both sides of the equality above}) \\
&= (1 + s_1^2) - s_1^2
   \quad (\because\ \text{Step 0: } c_1^2 = 1 + s_1^2) \\
&= 1
   \quad (\because\ \text{cancellation of the additive inverse})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
s_1s_2>0\ \land\ 1>0\ \land\ (s_1s_2)^2=1^2
&\Longrightarrow s_1s_2=1
&& (\because\ \text{uniqueness of positive real numbers with a given square, }\blkref{cosh_sinh_basic_properties}\text{ (4)})
\end{aligned}`,
      ),
      paragraph([
        "Step 2: proof of ",
        math(String.raw`(\Leftarrow)`),
        ". ",
        "Assume ",
        math(String.raw`s_1 s_2 = 1`),
        ". By the 2 equalities of Step 0,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(s_1 c_2)^2
&= s_1^2 c_2^2
   \quad (\because\ \text{the square of a product is the product of the squares}) \\
&= s_1^2 (1 + s_2^2)
   \quad (\because\ \text{Step 0: } c_2^2 = 1 + s_2^2) \\
&= s_1^2 + s_1^2 s_2^2
   \quad (\because\ \text{distributivity}) \\
&= s_1^2 + (s_1 s_2)^2
   \quad (\because\ \text{the square of a product is the product of the squares}) \\
&= s_1^2 + 1
   \quad (\because\ s_1 s_2 = 1\ \text{(assumption) and } 1^2 = 1) \\
&= c_1^2
   \quad (\because\ \text{Step 0: } c_1^2 = 1 + s_1^2)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
s_1c_2>0\ \land\ c_1>0\ \land\ (s_1c_2)^2=c_1^2
&\Longrightarrow s_1c_2=c_1
&& (\because\ \text{uniqueness of positive real numbers with a given square, }\blkref{cosh_sinh_basic_properties}\text{ (4)})
\end{aligned}`,
      ),
      paragraph([
        "This proves ",
        math(String.raw`c_1 = s_1 c_2 \iff s_1 s_2 = 1`),
        ".",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "原文（043_claim_臨界条件_c1_eq_s1c2.typ）の proof は TODO（未完成）であり、証明は本リポジトリで新規に構成した。",
        "証明は cosh^2 - sinh^2 = 1 と正値性のみを使う初等的なもので、平方根を経由せずに" +
          "「正の実数について a^2 = b^2 ⟺ a = b」（labels: cosh_sinh_basic_properties (4)）で符号を確定させている。",
        "γ2 の零点と Ising 臨界点の対応（この claim の帰結）は数学的内容なので note ではなく statement に置いた。" +
          "その導出（gamma_2_theta_is_0 との接続）は proof の Step 3 に書いた。",
        "2026-08-13 の式変形統一で、Step 1 の積み重ねた等式列（根拠なし・最終行に等号 2 つ）を、" +
          "2 乗の代入の鎖と s_1^2 を引く鎖の二本の一行一等号の鎖へ分け、Step 2 の鎖の各行へ行末根拠を付けた。" +
          "内容は変えていない。",
        "2026-08-15 の式変形統一で、Step 0 の正値性と双曲線恒等式、および Step 3 の臨界条件への同値鎖を、一行一関係と行末根拠を持つ整列式へ開いた。内容は変えていない。",
        "2026-09-05 の式変形統一で、Step 1 と Step 2 の正の実数の二乗の一意性の適用を散文から含意式へ移し、適用行の末尾から根拠を参照する形へ揃えた。内容は変えていない。",
        "2026-09-26: 整数運動量の経路を本文から外したため、statement 後半（γ2(θ_μ) の零点と臨界点の対応）と proof の Step 3 を参照用ノート（本文不採用の整数運動量の経路）へ移した。",
      ],
    },
  },
  {
    id: "critical_002_definition_kappa",
    kind: "definition",
    origin: { path: "structured-latex/content/020_critical_point.ts", ordinal: 4 },
    title: { tex: String.raw`\kappa := 2K_1 - 2K_2^*` },
    labels: ["def_kappa"],
    lean: ["Ising2D.kappaP"],
    statement: [
      paragraph([
        "With the notation of ",
        ref("def_transfer_matrix_symbols"),
        ", for ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " we define",
      ]),
      displayMath(String.raw`\kappa := 2K_1 - 2K_2^* \in \mathbb{R}`),
      paragraph(["."]),
    ],
    conversion: { status: "added" },
  },
  {
    id: "critical_002a_definition_critical_sinh_product_A",
    kind: "definition",
    origin: { path: "structured-latex/content/020_critical_point.ts", ordinal: 4 },
    title: { tex: String.raw`A := \sinh 2K_1\sinh 2K_2^*` },
    labels: ["def_critical_sinh_product_A"],
    lean: ["Ising2D.AP"],
    statement: [
      paragraph([
        "With the notation of ",
        ref("def_transfer_matrix_symbols"),
        ", for ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " we define",
      ]),
      displayMath(String.raw`A := s_1 s_2^*`),
      paragraph([
        ". Substituting the definitions of the symbols gives a single chain of equalities.",
      ]),
      displayMath(String.raw`\begin{aligned}
A &= s_1 s_2^*
&&(\because\ A \text{: definition}) \\
  &= \sinh 2K_1\,\sinh 2K_2^*
&&(\because\ \text{def\_transfer\_matrix\_symbols: } s_1 = \sinh 2K_1,\ s_2^* = \sinh 2K_2^*)
\end{aligned}`),
      paragraph([
        "Moreover, ",
        math(String.raw`A \in \mathbb{R}_{>0}`),
        ". This is because ",
        math(String.raw`K_1, K_2^* > 0`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        " and ",
        ref("cosh_sinh_basic_properties"),
        " (3) give ",
        math(String.raw`s_1 > 0`),
        " and ",
        math(String.raw`s_2^* > 0`),
        ", and a product of positive real numbers is positive.",
      ]),
    ],
    conversion: { status: "added" },
  },
  {
    id: "critical_003_claim_gamma_kappa_identity",
    kind: "claim",
    origin: { path: "structured-latex/content/020_critical_point.ts", ordinal: 5 },
    title: { tex: String.raw`\sinh^2\!\left(\tfrac{\gamma(\theta)}{2}\right) = \sinh^2\!\left(\tfrac{\kappa}{2}\right) + A\sin^2\!\left(\tfrac{\theta}{2}\right)` },
    labels: ["gamma_kappa_identity"],
    lean: ["Ising2D.sinh_half_gammaFn_sq", "Ising2D.gamma1R_eq_cosh_kappa_add", "Ising2D.gammaFn_eq_two_arsinh", "Ising2D.Sparam_even"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\kappa`),
        " of ",
        ref("def_kappa"),
        ", ",
        math(String.raw`A`),
        " of ",
        ref("def_critical_sinh_product_A"),
        ", ",
        math(String.raw`\gamma_1`),
        " of ",
        ref("def_gamma1_gamma2_of_theta"),
        ", and ",
        math(String.raw`\gamma`),
        " of ",
        ref("def_gamma_theta"),
        ", the following 3 formulas hold for **every real number** ",
        math(String.raw`\theta`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\gamma_1(\theta) &= \cosh\gamma(\theta) = \cosh\kappa + 2A\sin^2\!\left(\frac{\theta}{2}\right) \\
\sinh^2\!\left(\frac{\gamma(\theta)}{2}\right)
&= \sinh^2\!\left(\frac{\kappa}{2}\right) + A\sin^2\!\left(\frac{\theta}{2}\right) \\
\gamma(\theta)
&= 2\,\mathrm{arcsinh}\!\left(
     \sqrt{\sinh^2\!\left(\frac{\kappa}{2}\right) + A\sin^2\!\left(\frac{\theta}{2}\right)}^{(\mathbb{R}_{\ge 0})}
   \right)
\end{aligned}`,
      ),
      paragraph([
        "In particular, ",
        math(String.raw`\gamma(\theta)`),
        " is determined by ",
        math(String.raw`\kappa`),
        " and ",
        math(String.raw`A`),
        " alone, and it is an even function of ",
        math(String.raw`\kappa`),
        " (replacing ",
        math(String.raw`\kappa`),
        " by ",
        math(String.raw`-\kappa`),
        " does not change its value).",
      ]),
    ],
    proof: [
      paragraph([
        "Membership of the symbols. ",
        math(String.raw`K_1, K_2, K_2^*, \kappa, A, \theta \in \mathbb{R}`),
        ", ",
        math(String.raw`c_1, s_1, c_2^*, s_2^* \in \mathbb{R}`),
        " (",
        ref("def_indexed_hyperbolic_abbreviations"),
        "), and ",
        math(String.raw`\gamma_1(\theta), \gamma(\theta) \in \mathbb{R}`),
        ". ",
        math(String.raw`\mathbb{R}`),
        " is used because the values of cosh, sinh, cos, sin, arccosh, and arcsinh are real numbers determined as limits of partial sums, square roots, and real logarithms.",
        " Below we write ",
        math(String.raw`\sinh^2(a) := (\sinh a)^2`),
        " and ",
        math(String.raw`\sin^2(a) := (\sin a)^2`),
        " (the square is the power of ",
        ref("def_power_of_real_number"),
        ").",
      ]),
      paragraph([
        "Step 1 (rewriting ",
        math(String.raw`\gamma_1`),
        " and the first formula).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\gamma_1(\theta)
&= c_1c_2^* - s_1s_2^*\cos\theta
   &&(\because \blkref{def_gamma1_gamma2_of_theta}) \\
&= \left(c_1c_2^* - s_1s_2^*\right) + s_1s_2^*\left(1 - \cos\theta\right)
   &&(\because \mathbb R\text{: distributivity}) \\
&= \left(\cosh 2K_1\cosh 2K_2^* - \sinh 2K_1\sinh 2K_2^*\right) + s_1s_2^*\left(1 - \cos\theta\right)
   &&(\because \blkref{def_indexed_hyperbolic_abbreviations}) \\
&= \cosh\left(2K_1 - 2K_2^*\right) + s_1s_2^*\left(1-\cos\theta\right)
   &&(\because \blkref{cosh_addition_formula}\text{ with the lower sign }-\text{ applied to } x = 2K_1,\ y = 2K_2^* \text{}) \\
&= \cosh\kappa + s_1s_2^*\left(1-\cos\theta\right)
   &&(\because \blkref{def_kappa}) \\
&= \cosh\kappa + A\left(1-\cos\theta\right)
   &&(\because \blkref{def_critical_sinh_product_A}) \\
&= \cosh\kappa + 2A\sin^2\!\left(\frac{\theta}{2}\right)
   &&(\because \text{double-angle formula } \cos 2t = 1 - 2\sin^2 t \text{ applied to } t = \tfrac{\theta}{2} \text{})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\gamma_1(\theta)
&= \cosh\left(\mathrm{arccosh}\left(\gamma_1(\theta)\right)\right)
   &&(\because \blkref{arccosh_properties}\text{ (2) applied to }y = \gamma_1(\theta)\text{. }\gamma_1(\theta) \ge 1\text{ is }\blkref{gamma1_lower_bound_all_theta}) \\
&= \cosh\gamma(\theta)
   &&(\because \blkref{def_gamma_theta})
\end{aligned}`,
      ),
      paragraph([
        "The left-hand sides of the two chains are both ",
        math(String.raw`\gamma_1(\theta)`),
        ", and the two together give the first formula.",
      ]),
      paragraph([
        "Step 2 (the second formula).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sinh^2\!\left(\frac{\gamma(\theta)}{2}\right)
&= \frac{\left(1 + 2\sinh^2\!\left(\frac{\gamma(\theta)}{2}\right)\right) - 1}{2}
   &&(\because \mathbb R\text{: the arithmetic operations}) \\
&= \frac{\cosh\gamma(\theta) - 1}{2}
   &&(\because \blkref{cosh_half_angle_formula}\text{ applied to }x = \gamma(\theta)\text{}) \\
&= \frac{\left(\cosh\kappa + 2A\sin^2\!\left(\frac{\theta}{2}\right)\right) - 1}{2}
   &&(\because \text{the first formula of Step 1}) \\
&= \frac{\left(1 + 2\sinh^2\!\left(\frac{\kappa}{2}\right) + 2A\sin^2\!\left(\frac{\theta}{2}\right)\right) - 1}{2}
   &&(\because \blkref{cosh_half_angle_formula}\text{ applied to }x = \kappa\text{}) \\
&= \sinh^2\!\left(\frac{\kappa}{2}\right) + A\sin^2\!\left(\frac{\theta}{2}\right)
   &&(\because \mathbb R\text{: the arithmetic operations})
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (the third formula). As a preparation, set ",
        math(String.raw`S := \sinh^2(\tfrac{\kappa}{2}) + A\sin^2(\tfrac{\theta}{2}) \in \mathbb{R}`),
        " and show ",
        math(String.raw`S \ge 0`),
        " and ",
        math(String.raw`\sinh(\tfrac{\gamma(\theta)}{2}) \ge 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S
&= \sinh^2\!\left(\frac{\gamma(\theta)}{2}\right)
   &&(\because \text{Step 2}) \\
&= \left(\sinh\frac{\gamma(\theta)}{2}\right)^2
   &&(\because \sinh^2 \text{ notation}) \\
&\ge 0
   &&(\because \text{the square of a real number is nonnegative})
\end{aligned}`,
      ),
      paragraph([
        "By ",
        ref("arccosh_properties"),
        " (1), ",
        math(String.raw`\gamma(\theta) = \mathrm{arccosh}(\gamma_1(\theta)) \ge 0`),
        " (",
        ref("def_gamma_theta"),
        "; ",
        math(String.raw`\gamma_1(\theta) \ge 1`),
        " is ",
        ref("gamma1_lower_bound_all_theta"),
        ")",
        ", hence ",
        math(String.raw`\tfrac{\gamma(\theta)}{2} \ge 0`),
        ". If ",
        math(String.raw`\tfrac{\gamma(\theta)}{2} > 0`),
        ", then ",
        math(String.raw`\sinh(\tfrac{\gamma(\theta)}{2}) > 0`),
        " by ",
        ref("cosh_sinh_basic_properties"),
        " (3); if ",
        math(String.raw`\tfrac{\gamma(\theta)}{2} = 0`),
        ", then ",
        math(String.raw`\sinh(\tfrac{\gamma(\theta)}{2}) = 0`),
        " by ",
        ref("sinh_zero"),
        "; in either case ",
        math(String.raw`\sinh(\tfrac{\gamma(\theta)}{2}) \ge 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\gamma(\theta)
&= 2\cdot\frac{\gamma(\theta)}{2}
   &&(\because \mathbb R\text{: the arithmetic operations}) \\
&= 2\,\mathrm{arcsinh}\!\left(\sinh\frac{\gamma(\theta)}{2}\right)
   &&(\because \blkref{sinh_equation_solved_by_arcsinh}\text{ applied to }u = \tfrac{\gamma(\theta)}{2},\ y = \sinh\tfrac{\gamma(\theta)}{2}\text{}) \\
&= 2\,\mathrm{arcsinh}\!\left(\sqrt{S}^{(\mathbb{R}_{\ge 0})}\right)
   &&(\because \blkref{sqrt_nonnegative_existence_uniqueness}\text{: uniqueness, with }\sinh\tfrac{\gamma(\theta)}{2} \ge 0\text{ and, from the chain above, }\left(\sinh\tfrac{\gamma(\theta)}{2}\right)^2 = S) \\
&= 2\,\mathrm{arcsinh}\!\left(
     \sqrt{\sinh^2\!\left(\frac{\kappa}{2}\right) + A\sin^2\!\left(\frac{\theta}{2}\right)}^{(\mathbb{R}_{\ge 0})}
   \right)
   &&(\because S \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "Evenness. The right-hand side of the third formula contains ",
        math(String.raw`\kappa`),
        " only through ",
        math(String.raw`\sinh^2(\tfrac{\kappa}{2})`),
        ", and replacing ",
        math(String.raw`\kappa`),
        " by ",
        math(String.raw`-\kappa`),
        " does not change its value, by the following chain.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sinh^2\!\left(\frac{-\kappa}{2}\right)
&= \left(\sinh\frac{-\kappa}{2}\right)^2
   &&(\because \sinh^2 \text{ notation}) \\
&= \left(\sinh\left(-\frac{\kappa}{2}\right)\right)^2
   &&(\because \mathbb R\text{: the arithmetic operations, }\tfrac{-\kappa}{2} = -\tfrac{\kappa}{2}) \\
&= \left(-\sinh\frac{\kappa}{2}\right)^2
   &&(\because \blkref{sinh_is_odd}\text{ applied to }x = \tfrac{\kappa}{2}\text{}) \\
&= \left(\sinh\frac{\kappa}{2}\right)^2
   &&(\because \mathbb R\text{: the arithmetic operations, }(-a)^2 = a^2) \\
&= \sinh^2\!\left(\frac{\kappa}{2}\right)
   &&(\because \sinh^2 \text{ notation})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（全証明の SageMath 検算）: Step 2 の「両辺から 1 を引いて 2 で割る」を、主張の左辺 sinh^2(γ/2) から始まる一続きの鎖にした。Step 1 の記号の代入・加法定理・κ と A の定義を一行ずつに分け、cosh γ = γ_1 を def_gamma_theta と arccosh_properties (2) の鎖にした。γ_1 ≥ 1 の根拠に gamma1_lower_bound_all_theta を引いた。Step 3 で S ≥ 0 を Step 2 から導き、sinh(γ/2) ≥ 0 の根拠に sinh_zero を引き、散文の平方根の一意性と arcsinh の適用を γ(θ) から始まる鎖の行にし、平方根を本文の実数の平方根の記法 √·^(ℝ≥0) にした。偶関数性に sinh_is_odd を引いた。主張の中身は不変。倍角公式 cos 2t = 1 − 2 sin^2 t は全実数上の cos・sin とともに本文に未整備のまま引いている。検算は sagemath/check/gamma_kappa_identity/。",
      ],
    },
  },
  {
    id: "critical_004_claim_critical_point_iff_kappa_zero",
    kind: "claim",
    origin: { path: "structured-latex/content/020_critical_point.ts", ordinal: 6 },
    title: { tex: String.raw`\sinh 2K_1\sinh 2K_2 = 1 \iff K_1 = K_2^* \iff \kappa = 0` },
    labels: ["critical_point_iff_kappa_zero"],
    lean: ["Ising2D.critical_point_iff_kappa_zero"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", the following 3 conditions are equivalent.",
      ]),
      list([
        ["(1) ", math(String.raw`s_1 s_2 = \sinh 2K_1\,\sinh 2K_2 = 1`), " (the critical condition of the Ising model)"],
        ["(2) ", math(String.raw`K_1 = K_2^*`)],
        ["(3) ", math(String.raw`\kappa = 2K_1 - 2K_2^*`), " of ", ref("def_kappa"), " is equal to ", math(String.raw`0`)],
      ]),
      paragraph([
        ref("critical_condition_c1_eq_s1_c2"),
        " shows that the same condition (1) is equivalent to ",
        math(String.raw`c_1 = s_1c_2`),
        ". Therefore, combined with this claim, ",
        math(String.raw`\kappa = 0`),
        " and ",
        math(String.raw`c_1 = s_1c_2`),
        " are also equivalent.",
      ]),
    ],
    proof: [
      paragraph([
        "Membership of the symbols. ",
        math(String.raw`K_1, K_2, K_2^*, \kappa \in \mathbb{R}`),
        " (",
        math(String.raw`K_2^* \in \mathbb{R}_{>0}`),
        " is ",
        ref("def_second_dual_coupling_constant"),
        "), and ",
        math(String.raw`c_1, s_1, c_2, s_2, s_2^* \in \mathbb{R}`),
        " (",
        ref("def_indexed_hyperbolic_abbreviations"),
        "). ",
        math(String.raw`\mathbb{R}`),
        " is used because the values of cosh and sinh are values of the real exp, that is, limits of partial sums, and ",
        math(String.raw`K_2^*`),
        " is a value of the real logarithm.",
      ]),
      paragraph([
        "Preparation. We show ",
        math(String.raw`s_2 \ne 0`),
        " and ",
        math(String.raw`s_2^* = \dfrac{1}{s_2}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
s_2 &> 0
&&\bigl(\because\ \blkref{indexed_hyperbolic_abbreviations_positive}\text{ applied to }i = 2\text{. }K_2 > 0\text{ is the assumption, and }K_2^* > 0\text{ is }\blkref{def_second_dual_coupling_constant}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
s_2 &\ne 0
&&\bigl(\because\ s_2 > 0\text{ and the order of }\mathbb{R}\text{}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
s_2^*
&= \frac{s_2\,s_2^*}{s_2}
&&\bigl(\because\ s_2 \ne 0\text{, so by the arithmetic operations of }\mathbb{R}\text{}\bigr) \\
&= \frac{\sinh(2K_2)\sinh(2K_2^*)}{s_2}
&&\bigl(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\bigr) \\
&= \frac{1}{s_2}
&&\bigl(\because\ \blkref{second_dual_coupling_relation}\bigr)
\end{aligned}`),
      paragraph([
        "Proof of (1) ",
        math(String.raw`\iff`),
        " (2).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
s_1 s_2 = 1
&\iff s_1 = \frac{1}{s_2}
&&\bigl(\because\ s_2 \ne 0\text{, so for }\Rightarrow\text{ divide both sides by }s_2\text{, and for }\Leftarrow\text{ multiply both sides by }s_2\text{}\bigr) \\
&\iff s_1 = s_2^*
&&\bigl(\because\ \text{the Preparation: }s_2^* = \tfrac{1}{s_2}\bigr) \\
&\iff \sinh 2K_1 = \sinh 2K_2^*
&&\bigl(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\bigr) \\
&\iff 2K_1 = 2K_2^*
&&\bigl(\because\ \Rightarrow\text{ is }\blkref{sinh_is_injective}\text{ applied to }u = 2K_1,\ v = 2K_2^*\text{. }\Leftarrow\text{ applies }\sinh\text{ to both sides}\bigr) \\
&\iff K_1 = K_2^*
&&\bigl(\because\ 2 \ne 0\text{, so for }\Rightarrow\text{ divide both sides by }2\text{, and for }\Leftarrow\text{ multiply both sides by }2\text{}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Proof of (2) ",
        math(String.raw`\iff`),
        " (3).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\kappa = 0
&\iff 2K_1 - 2K_2^* = 0
&&\bigl(\because\ \blkref{def_kappa}\bigr) \\
&\iff 2\left(K_1 - K_2^*\right) = 0
&&\bigl(\because\ \mathbb{R}\text{: distributivity}\bigr) \\
&\iff K_1 - K_2^* = 0
&&\bigl(\because\ 2 \ne 0\text{, so for }\Rightarrow\text{ divide both sides by }2\text{, and for }\Leftarrow\text{ multiply both sides by }2\text{}\bigr) \\
&\iff K_1 = K_2^*
&&\bigl(\because\ \mathbb{R}\text{: moving a term to the other side}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Proof of the equivalence of ",
        math(String.raw`\kappa = 0`),
        " and ",
        math(String.raw`c_1 = s_1c_2`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c_1 = s_1c_2
&\iff s_1s_2 = 1
&&\bigl(\because\ \blkref{critical_condition_c1_eq_s1_c2}\bigr) \\
&\iff K_1 = K_2^*
&&\bigl(\because\ \text{(1) }\iff\text{ (2) above}\bigr) \\
&\iff \kappa = 0
&&\bigl(\because\ \text{(2) }\iff\text{ (3) above}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（全証明の SageMath 検算）: 根拠を引き直した。sinh(2K_2)sinh(2K_2^*) = 1 は def_transfer_matrix_symbols ではなく second_dual_coupling_relation、s_2 > 0 は cosh_sinh_basic_properties (3) ではなく indexed_hyperbolic_abbreviations_positive から引く。準備の s_2^* = 1/s_2 を一続きの鎖にし、(1)⟺(2) の鎖の各行に ⇒ と ⇐ の根拠を書いた。(2)⟺(3) の「明らか」と、主張の文にある κ = 0 ⟺ c_1 = s_1c_2 を同値の鎖にした。記号の帰属と ℝ を使う理由を書いた。主張の中身は不変。検算は sagemath/check/critical_point_iff_kappa_zero/。",
      ],
    },
  },
  {
    id: "critical_point_definition_isotropic_dual_coupling",
    kind: "definition",
    title: { tex: String.raw`\text{Dual coupling constant in the isotropic case } K^*` },
    labels: ["def_isotropic_dual_coupling"],
    lean: ["Ising2D.isoParam_K2star"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`K \in \mathbb{R}_{>0}`),
        " (used in the isotropic case ",
        math(String.raw`K_1 = K_2 = K`),
        "), using the hyperbolic tangent of ",
        ref("def_positive_coupling_tanh"),
        " and the real logarithm of ",
        ref("def_real_logarithm_positive"),
        ", we define",
      ]),
      displayMath(String.raw`K^* := -\frac{1}{2}\log(\tanh K) \in \mathbb{R}_{>0}`),
      paragraph([
        ". The right-hand side is the right-hand side of ",
        ref("def_second_dual_coupling_constant"),
        " with ",
        math(String.raw`K_2 \in \mathbb{R}_{>0}`),
        " replaced by ",
        math(String.raw`K \in \mathbb{R}_{>0}`),
        ", so it is determined by the verification in the same block and belongs to ",
        math(String.raw`\mathbb{R}_{>0}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（全証明の SageMath 検算）: isotropic_A_equals_one の主張の文に置かれていた K^* を独立の定義にした（1 ブロック 1 主張）。旧い本文は K^* を def_transfer_matrix_symbols から引いていたが、そこには K^* の定義が無い。",
      ],
    },
  },
  {
    id: "critical_point_definition_isotropic_kappa_of_K",
    kind: "definition",
    title: { tex: String.raw`\kappa(K) := 2K - 2K^*` },
    labels: ["def_isotropic_kappa_of_K"],
    lean: ["Ising2D.kappaK"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`K \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`K^* \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_isotropic_dual_coupling"),
        ", we define",
      ]),
      displayMath(String.raw`\kappa(K) := 2K - 2K^* \in \mathbb{R}`),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（全証明の SageMath 検算）: isotropic_A_equals_one の主張の文に置かれていた κ(K) を独立の定義にした（1 ブロック 1 主張）。",
      ],
    },
  },
  {
    id: "critical_005_claim_isotropic_setting",
    kind: "claim",
    origin: { path: "structured-latex/content/020_critical_point.ts", ordinal: 7 },
    title: { tex: String.raw`\text{In the isotropic case } K_1 = K_2 = K \text{, } A = 1` },
    labels: ["isotropic_A_equals_one"],
    lean: ["Ising2D.AP_isoParam"],
    statement: [
      paragraph([
        "**In the isotropic case** ",
        math(String.raw`K_1 = K_2 = K \in \mathbb{R}_{>0}`),
        ", for ",
        math(String.raw`A`),
        " of ",
        ref("def_critical_sinh_product_A"),
        " we have",
      ]),
      displayMath(String.raw`A = 1`),
      paragraph(["."]),
    ],
    proof: [
      paragraph([
        "Membership of the symbols. ",
        math(String.raw`K, K_1, K_2, K_2^*, A \in \mathbb{R}`),
        " and ",
        math(String.raw`s_1, s_2^* \in \mathbb{R}`),
        " (",
        ref("def_indexed_hyperbolic_abbreviations"),
        "). ",
        math(String.raw`\mathbb{R}`),
        " is used because ",
        math(String.raw`K_2^*`),
        " is a value of the real logarithm, and the value of sinh is a value of the real exp, that is, a limit of partial sums.",
      ]),
      displayMath(String.raw`\begin{aligned}
A
&= s_1s_2^*
&&\bigl(\because\ \blkref{def_critical_sinh_product_A}\bigr)\\
&= \sinh 2K_1\,\sinh 2K_2^*
&&\bigl(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\text{: }s_1 = \sinh 2K_1,\ s_2^* = \sinh 2K_2^*\bigr)\\
&= \sinh 2K_2\,\sinh 2K_2^*
&&\bigl(\because\ K_1 = K = K_2\text{ (assumption)}\bigr)\\
&= 1
&&\bigl(\because\ \blkref{second_dual_coupling_relation}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（全証明の SageMath 検算）: 根拠を引き直した。旧い証明は「def_transfer_matrix_symbols の K^* の定義そのものが sinh(2K)sinh(2K^*) = 1」と書いていたが、def_transfer_matrix_symbols は K^* を定めておらず、sinh(2K_2)sinh(2K_2^*) = 1 は second_dual_coupling_relation が示す。s_1・s_2^* の展開は def_indexed_hyperbolic_abbreviations から引く。旧い主張の文が持っていた K^* と κ(K) の定義、γ の式を、def_isotropic_dual_coupling・def_isotropic_kappa_of_K・isotropic_kappa_equals_kappa_of_K・isotropic_gamma_in_kappa へ分けた（1 ブロック 1 主張）。A = 1 の中身は不変。検算は sagemath/check/isotropic_A_equals_one/。",
      ],
    },
  },
  {
    id: "critical_point_claim_isotropic_kappa_equals_kappa_of_K",
    kind: "claim",
    title: { tex: String.raw`\text{In the isotropic case, } \kappa = \kappa(K)` },
    labels: ["isotropic_kappa_equals_kappa_of_K"],
    lean: ["Ising2D.kappaP_isoParam"],
    statement: [
      paragraph([
        "**In the isotropic case** ",
        math(String.raw`K_1 = K_2 = K \in \mathbb{R}_{>0}`),
        ", for ",
        math(String.raw`\kappa`),
        " of ",
        ref("def_kappa"),
        " and ",
        math(String.raw`\kappa(K)`),
        " of ",
        ref("def_isotropic_kappa_of_K"),
        " we have",
      ]),
      displayMath(String.raw`\kappa = \kappa(K)`),
      paragraph(["."]),
    ],
    proof: [
      paragraph([
        "Membership of the symbols. ",
        math(String.raw`K, K_1, K_2, K_2^*, K^*, \kappa, \kappa(K) \in \mathbb{R}`),
        ". ",
        math(String.raw`\mathbb{R}`),
        " is used because ",
        math(String.raw`K_2^*`),
        " and ",
        math(String.raw`K^*`),
        " are values of the real logarithm.",
      ]),
      paragraph([
        "Preparation. We show ",
        math(String.raw`K_2^* = K^*`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
K_2^*
&= -\frac{1}{2}\log(\tanh K_2)
&&\bigl(\because\ \blkref{def_second_dual_coupling_constant}\bigr)\\
&= -\frac{1}{2}\log(\tanh K)
&&\bigl(\because\ K_2 = K\text{ (assumption)}\bigr)\\
&= K^*
&&\bigl(\because\ \blkref{def_isotropic_dual_coupling}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\kappa
&= 2K_1 - 2K_2^*
&&\bigl(\because\ \blkref{def_kappa}\bigr)\\
&= 2K - 2K_2^*
&&\bigl(\because\ K_1 = K\text{ (assumption)}\bigr)\\
&= 2K - 2K^*
&&\bigl(\because\ \text{the Preparation: }K_2^* = K^*\bigr)\\
&= \kappa(K)
&&\bigl(\because\ \blkref{def_isotropic_kappa_of_K}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（全証明の SageMath 検算）: 旧い isotropic_A_equals_one の主張の文が κ = κ(K) := 2K − 2K^* と書くだけで示していなかった等式を、独立の主張にして鎖で示した。検算は sagemath/check/isotropic_kappa_equals_kappa_of_K/。",
      ],
    },
  },
  {
    id: "critical_point_claim_isotropic_gamma_in_kappa",
    kind: "claim",
    title: { tex: String.raw`\text{In the isotropic case, } \gamma(\theta) = 2\,\mathrm{arcsinh}\sqrt{\sinh^2(\kappa(K)/2) + \sin^2(\theta/2)}` },
    labels: ["isotropic_gamma_in_kappa"],
    lean: ["Ising2D.gammaFn_isoParam"],
    statement: [
      paragraph([
        "**In the isotropic case** ",
        math(String.raw`K_1 = K_2 = K \in \mathbb{R}_{>0}`),
        ", for ",
        math(String.raw`\gamma`),
        " of ",
        ref("def_gamma_theta"),
        " and ",
        math(String.raw`\kappa(K)`),
        " of ",
        ref("def_isotropic_kappa_of_K"),
        ", for every real number ",
        math(String.raw`\theta`),
        " we have",
      ]),
      displayMath(
        String.raw`\gamma(\theta) = 2\,\mathrm{arcsinh}\!\left(
  \sqrt{\sinh^2\!\left(\frac{\kappa(K)}{2}\right) + \sin^2\!\left(\frac{\theta}{2}\right)}^{(\mathbb{R}_{\ge 0})}
\right)`),
      paragraph([
        ". That is, **in the isotropic case, ",
        math(String.raw`\gamma`),
        " depends on ",
        math(String.raw`K`),
        " only through the single quantity ",
        math(String.raw`\kappa(K)`),
        ".**",
      ]),
    ],
    proof: [
      paragraph([
        "Membership of the symbols. ",
        math(String.raw`K, \kappa, \kappa(K), A, \theta, \gamma(\theta) \in \mathbb{R}`),
        ". ",
        math(String.raw`\mathbb{R}`),
        " is used because the values of sinh, sin, and arcsinh are real numbers determined as limits of partial sums, square roots, and real logarithms.",
        " Take an arbitrary ",
        math(String.raw`\theta \in \mathbb{R}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\gamma(\theta)
&= 2\,\mathrm{arcsinh}\!\left(
  \sqrt{\sinh^2\!\left(\frac{\kappa}{2}\right)+A\sin^2\!\left(\frac{\theta}{2}\right)}^{(\mathbb{R}_{\ge 0})}
\right)
&&\bigl(\because\ \blkref{gamma_kappa_identity}\text{: the third formula}\bigr)\\
&= 2\,\mathrm{arcsinh}\!\left(
  \sqrt{\sinh^2\!\left(\frac{\kappa}{2}\right)+1\cdot\sin^2\!\left(\frac{\theta}{2}\right)}^{(\mathbb{R}_{\ge 0})}
\right)
&&\bigl(\because\ \blkref{isotropic_A_equals_one}\bigr)\\
&= 2\,\mathrm{arcsinh}\!\left(
  \sqrt{\sinh^2\!\left(\frac{\kappa}{2}\right)+\sin^2\!\left(\frac{\theta}{2}\right)}^{(\mathbb{R}_{\ge 0})}
\right)
&&\bigl(\because\ \mathbb{R}\text{: multiplicative identity element }1\cdot x = x\bigr)\\
&= 2\,\mathrm{arcsinh}\!\left(
  \sqrt{\sinh^2\!\left(\frac{\kappa(K)}{2}\right)+\sin^2\!\left(\frac{\theta}{2}\right)}^{(\mathbb{R}_{\ge 0})}
\right)
&&\bigl(\because\ \blkref{isotropic_kappa_equals_kappa_of_K}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（全証明の SageMath 検算）: 旧い isotropic_A_equals_one の主張の後半（γ の式）を独立の主張にした（1 ブロック 1 主張）。平方根を gamma_kappa_identity と同じ √·^(ℝ≥0) の記法にし、κ = κ(K) を isotropic_kappa_equals_kappa_of_K から引いて κ(K) の形で述べた。検算は sagemath/check/isotropic_gamma_in_kappa/。",
      ],
    },
  },
  {
    id: "critical_006_claim_kappa_of_K_basic",
    kind: "claim",
    origin: { path: "structured-latex/content/020_critical_point.ts", ordinal: 8 },
    title: { tex: String.raw`\kappa(K) \text{: basic properties and the critical point } K_c` },
    labels: ["kappa_of_K_basic"],
    lean: ["Ising2D.hasDerivAt_kappaK", "Ising2D.kappaK_Kc", "Ising2D.kappaK_eq_zero_iff", "Ising2D.hasDerivAt_kappaDeriv", "Ising2D.sinh_two_K_bounds", "Ising2D.kappaDeriv_bounds", "Ising2D.abs_kappaSecond_le", "Ising2D.abs_kappaK_bounds", "Ising2D.abs_kappaDerivSq_sub_le", "Ising2D.abs_deriv_kappaDerivSq_le", "Ising2D.pos_of_mem_Dnbhd", "Ising2D.Kc_pos", "Ising2D.sinh_two_Kc"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\kappa(K) = 2K - 2K^*`),
        " of ",
        ref("def_isotropic_kappa_of_K"),
        " (",
        math(String.raw`K \in \mathbb{R}_{>0}`),
        "), the following hold. Here the **critical point** ",
        math(String.raw`K_c \in \mathbb{R}`),
        " is defined by ",
        math(String.raw`\sinh 2K_c = 1`),
        " (by ",
        ref("sinh_equation_solved_by_arcsinh"),
        " and ",
        ref("def_arcsinh"),
        ", it is uniquely determined as ",
        math(String.raw`2K_c = \mathrm{arcsinh}(1) = \log\left(1+\sqrt{2}^{(\mathbb{R}_{\ge 0})}\right)`),
        "). We have ",
        math(String.raw`K_c \in \mathbb{R}_{>0}`),
        ".",
      ]),
      list([
        [
          "(1) ",
          math(String.raw`\kappa`),
          " is differentiable on ",
          math(String.raw`\mathbb{R}_{>0}`),
          " with ",
          math(String.raw`\kappa'(K) = 2 + \dfrac{2}{\sinh 2K} > 0`),
          ", ",
          math(String.raw`\kappa'`),
          " is continuous, and ",
          math(String.raw`\kappa`),
          " is strictly increasing.",
        ],
        [
          "(2) ",
          math(String.raw`\kappa(K_c) = 0`),
          ", and for ",
          math(String.raw`K \in \mathbb{R}_{>0}`),
          ", ",
          math(String.raw`\kappa(K) = 0 \iff K = K_c \iff \sinh^2 2K = 1`),
          " (the critical condition in the isotropic case).",
        ],
        [
          "(3) ",
          math(String.raw`\kappa'`),
          " is differentiable on ",
          math(String.raw`\mathbb{R}_{>0}`),
          " with ",
          math(String.raw`\kappa''(K) = -\dfrac{4\cosh 2K}{\sinh^2 2K}`),
          ".",
        ],
        [
          "(4) If ",
          math(String.raw`K \in \mathbb{R}`),
          " satisfies ",
          math(String.raw`|K - K_c| \leq \tfrac{1}{10}`),
          ", then ",
          math(String.raw`K \in \mathbb{R}_{>0}`),
          ", and ",
          math(String.raw`\ 0.7353 \leq \sinh 2K \leq 1.3048`),
          ", ",
          math(String.raw`\ 3.53 \leq \kappa'(K) \leq 4.72`),
          ", ",
          math(String.raw`\ |\kappa''(K)| \leq 9.19`),
          ", ",
          math(String.raw`\ \left|\left(\kappa'^2\right)'(K)\right| \leq 87`),
          ".",
        ],
        [
          "(5) If ",
          math(String.raw`K \in \mathbb{R}`),
          " satisfies ",
          math(String.raw`|K - K_c| \leq \tfrac{1}{10}`),
          ", then ",
          math(String.raw`3.53\,|K-K_c| \leq |\kappa(K)| \leq 4.72\,|K-K_c| \leq 0.472`),
          ", and ",
          math(String.raw`\left|\kappa'(K)^2 - 16\right| \leq 24.7\,|\kappa(K)|`),
          ".",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "Membership of the symbols. ",
        math(String.raw`K, K^*, \kappa(K), \kappa'(K), \kappa''(K), K_c \in \mathbb{R}`),
        ", and numbers written as decimals are elements of ",
        math(String.raw`\mathbb{Q}`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\sinh`),
        " and ",
        math(String.raw`\cosh`),
        " are values of the real exp (limits of partial sums), ",
        math(String.raw`K^*`),
        " and ",
        math(String.raw`K_c`),
        " are values of the real logarithm, and derivatives and integrals are defined by limits of real numbers. Derivatives are handled by the rules for derivatives in ",
        ref("remark_real_analysis_facts_R3_R4"),
        ", and integrals by (R3) and (R4) of the same remark (",
        ref("remark_real_analysis_escape_chapter_E"),
        ").",
      ]),
      paragraph([
        "Preparation. We show ",
        math(String.raw`K_c \in \mathbb{R}_{>0}`),
        ". Assuming ",
        math(String.raw`2K_c \leq 0`),
        ", we get",
      ]),
      displayMath(String.raw`\begin{aligned}
1
&= \sinh 2K_c
&&\bigl(\because\ K_c\text{: definition}\bigr)\\
&\leq \sinh 0
&&\bigl(\because\ 2K_c \leq 0\text{ and }\blkref{sinh_strictly_increasing}\text{ (in the case of equality, the values are equal)}\bigr)\\
&= 0
&&\bigl(\because\ \blkref{sinh_zero}\bigr)
\end{aligned}`),
      paragraph([
        "which is a contradiction. Hence ",
        math(String.raw`2K_c > 0`),
        ", that is, ",
        math(String.raw`K_c \in \mathbb{R}_{>0}`),
        ".",
      ]),
      paragraph([
        "Preparation. We show ",
        math(String.raw`\cosh 2K_c = \sqrt{2}^{(\mathbb{R}_{\ge 0})}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(\cosh 2K_c)^2
&= 1 + (\sinh 2K_c)^2
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\text{ (2)}\bigr)\\
&= 1 + 1^2
&&\bigl(\because\ K_c\text{: definition}\bigr)\\
&= 2
&&\bigl(\because\ \mathbb{Q}\text{: arithmetic operations}\bigr)\\
&= \left(\sqrt{2}^{(\mathbb{R}_{\ge 0})}\right)^2
&&\bigl(\because\ \blkref{definition_of_sqrt_r_positive}\bigr)
\end{aligned}`),
      paragraph([
        "Applying (4) of ",
        ref("cosh_sinh_basic_properties"),
        " to ",
        math(String.raw`\cosh 2K_c > 0`),
        " (",
        ref("cosh_sinh_basic_properties"),
        " (1)) and ",
        math(String.raw`\sqrt{2}^{(\mathbb{R}_{\ge 0})} > 0`),
        " (by ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`\sqrt{2}^{(\mathbb{R}_{\ge 0})} \geq 0`),
        ", and its square is ",
        math(String.raw`2 \neq 0`),
        "), we get ",
        math(String.raw`\cosh 2K_c = \sqrt{2}^{(\mathbb{R}_{\ge 0})}`),
        ".",
      ]),
      paragraph([
        "Preparation. We show ",
        math(String.raw`1.414213 \leq \sqrt{2}^{(\mathbb{R}_{\ge 0})} \leq 1.414214`),
        ". For ",
        math(String.raw`1.414213, 1.414214, \sqrt{2}^{(\mathbb{R}_{\ge 0})} \in \mathbb{R}_{\geq 0}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
1.414213^2
&= 1.999998409369
&&\bigl(\because\ \mathbb{Q}\text{: arithmetic operations}\bigr)\\
&\leq 2
&&\bigl(\because\ \mathbb{Q}\text{: comparison}\bigr)\\
&= \left(\sqrt{2}^{(\mathbb{R}_{\ge 0})}\right)^2
&&\bigl(\because\ \blkref{definition_of_sqrt_r_positive}\bigr)\\
&\leq 2.000001237796
&&\bigl(\because\ \mathbb{Q}\text{: comparison}\bigr)\\
&= 1.414214^2
&&\bigl(\because\ \mathbb{Q}\text{: arithmetic operations}\bigr)
\end{aligned}`),
      paragraph([
        "and we apply ",
        ref("nonnegative_real_order_from_squares"),
        " to the two inequalities of this chain.",
      ]),
      paragraph([
        "Preparation. The numerical estimates ",
        math(String.raw`1.02006 \leq \cosh\tfrac15 \leq 1.020067`),
        " and ",
        math(String.raw`0.201336 \leq \sinh\tfrac15 \leq 0.2013361`),
        " are numerical estimates brought in by ",
        ref("remark_real_analysis_escape_chapter_E"),
        ".",
      ]),
      paragraph(["Proof of (1). Let ", math(String.raw`K \in \mathbb{R}_{>0}`), ". First we compute the derivative of ", math(String.raw`\tanh = \sinh/\cosh`), " of ", ref("def_positive_coupling_tanh"), " (",
        math(String.raw`\cosh K > 0`), " is ", ref("cosh_sinh_basic_properties"), " (1))."]),
      displayMath(
        String.raw`\begin{aligned}
(\tanh)'(K)
&= \left(\frac{\sinh}{\cosh}\right)'(K)
&&\bigl(\because\ \blkref{def_positive_coupling_tanh}\bigr) \\
&= \frac{\sinh'(K)\cosh K - \sinh K\cosh'(K)}{\cosh^2 K}
&&\bigl(\because\ \text{the rule for derivatives for quotients; }\cosh K \neq 0\bigr) \\
&= \frac{\cosh K\cosh K - \sinh K\sinh K}{\cosh^2 K}
&&\bigl(\because\ \blkref{sinh_derivative}\text{ and }\blkref{cosh_derivative}\bigr) \\
&= \frac{1}{\cosh^2 K}
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\text{ (2)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "By ",
        ref("def_isotropic_dual_coupling"),
        ", ",
        math(String.raw`K^* = -\tfrac12\log(\tanh K)`),
        ", and since ",
        math(String.raw`\tanh K \in \mathbb{R}_{>0}`),
        " (",
        ref("def_positive_coupling_tanh"),
        "),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{dK^*}{dK}
&= \left(-\frac{1}{2}\,\log\circ\tanh\right)'(K)
&&\bigl(\because\ \blkref{def_isotropic_dual_coupling}\bigr) \\
&= -\frac{1}{2}\left(\log\circ\tanh\right)'(K)
&&\bigl(\because\ \text{the constant multiple rule for derivatives}\bigr) \\
&= -\frac{1}{2}\cdot\log'(\tanh K)\cdot(\tanh)'(K)
&&\bigl(\because\ \text{the rule for derivatives for composition}\bigr) \\
&= -\frac{1}{2}\cdot\frac{1}{\tanh K}\cdot(\tanh)'(K)
&&\bigl(\because\ \text{the rule for derivatives }\log'(w) = \tfrac1w\bigr) \\
&= -\frac{1}{2}\cdot\frac{\cosh K}{\sinh K}\cdot\frac{1}{\cosh^2 K}
&&\bigl(\because\ \blkref{def_positive_coupling_tanh}\text{ and the above }(\tanh)'(K)\bigr) \\
&= -\frac{1}{2\sinh K\cosh K}
&&\bigl(\because\ \mathbb R\text{: arithmetic operations}\bigr) \\
&= -\frac{1}{\sinh 2K}
&&\bigl(\because\ \blkref{sinh_double_angle_formula}\text{ with }x = 2K\text{}\bigr)
\end{aligned}`,
      ),
      displayMath(String.raw`\begin{aligned}
\kappa'(K)
&=\left(2\,\mathrm{id} - 2K^*\right)'(K)
&&\bigl(\because\ \blkref{def_isotropic_kappa_of_K}\text{; we read }K^*\text{ as a function of }K\text{}\bigr) \\
&=(2\,\mathrm{id})'(K) - (2K^*)'(K)
&&\bigl(\because\ \text{the rule for derivatives for sums (a difference is a sum with }-1\text{ times the subtracted term)}\bigr) \\
&=2\,\mathrm{id}'(K) - 2\frac{dK^*}{dK}
&&\bigl(\because\ \text{the constant multiple rule for derivatives applied at 2 places}\bigr) \\
&=2-2\frac{dK^*}{dK}
&&\bigl(\because\ \text{the derivative of the identity function is }1\bigr) \\
&=2+\frac{2}{\sinh 2K}
&&\bigl(\because\ \text{the above expression for }dK^*/dK\text{}\bigr).
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\kappa'(K)
&= 2+\frac{2}{\sinh 2K}
&&\bigl(\because\ \text{the above expression for }\kappa'(K)\text{}\bigr) \\
&> 2
&&\bigl(\because\ \sinh 2K > 0\text{; }\blkref{cosh_sinh_basic_properties}\text{ (3) with }x = 2K > 0\text{}\bigr) \\
&> 0
&&\bigl(\because\ \mathbb{Q}\text{: comparison}\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`\kappa' = 2 + 2/(\sinh\circ(2\,\mathrm{id}))`),
        " is differentiable on ",
        math(String.raw`\mathbb{R}_{>0}`),
        " (",
        ref("sinh_derivative"),
        " and the rules for derivatives for sums, constant multiples, quotients, and composition; the denominator is ",
        math(String.raw`\sinh 2K > 0`),
        "), so it is continuous by the rule for derivatives \"differentiable functions are continuous\". If ",
        math(String.raw`0 < a < b`),
        ", applying (R4) to ",
        math(String.raw`F = \kappa`),
        " and ",
        math(String.raw`F(t) = 2t`),
        ", we get",
      ]),
      displayMath(String.raw`\begin{aligned}
\kappa(b) - \kappa(a)
&= \int_a^b \kappa'(t)\,dt
&&\bigl(\because\ \text{(R4)}\bigr)\\
&\geq \int_a^b 2\,dt
&&\bigl(\because\ \text{monotonicity in (R3), and the above }\kappa'(t) > 2\bigr)\\
&= 2b - 2a
&&\bigl(\because\ \text{(R4) applied to }F(t) = 2t\text{}\bigr)\\
&> 0
&&\bigl(\because\ a < b\bigr)
\end{aligned}`),
      paragraph(["so ", math(String.raw`\kappa`), " is strictly increasing."]),
      paragraph([
        "Proof of (2). Let ",
        math(String.raw`K \in \mathbb{R}_{>0}`),
        " and set ",
        math(String.raw`K_1 = K_2 = K`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\kappa(K) = 0
&\iff \kappa = 0
&&\bigl(\because\ \blkref{isotropic_kappa_equals_kappa_of_K}\text{; the }\kappa\text{ on the left-hand side here is the one of }\blkref{def_kappa}\text{}\bigr)\\
&\iff s_1s_2 = 1
&&\bigl(\because\ \blkref{critical_point_iff_kappa_zero}\text{: (1)}\iff\text{(3)}\bigr)\\
&\iff \sinh^2 2K = 1
&&\bigl(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\text{: }s_i = \sinh 2K_i\text{, and }K_1 = K_2 = K\bigr)\\
&\iff \sinh 2K = 1
&&\bigl(\because\ \sinh 2K > 0\text{ (}\blkref{cosh_sinh_basic_properties}\text{ (3))}\text{, }1 > 0\text{, and }\blkref{cosh_sinh_basic_properties}\text{ (4)}\bigr)\\
&\iff \sinh 2K = \sinh 2K_c
&&\bigl(\because\ K_c\text{: definition}\bigr)\\
&\iff 2K = 2K_c
&&\bigl(\because\ \Rightarrow\text{ by }\blkref{sinh_is_injective}\text{; }\Leftarrow\text{ since equal real numbers have equal }\sinh\text{}\bigr)\\
&\iff K = K_c
&&\bigl(\because\ \mathbb{R}\text{: arithmetic operations}\bigr)
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`K_c \in \mathbb{R}_{>0}`),
        " by the Preparation, applying this chain of equivalences to ",
        math(String.raw`K = K_c`),
        ", the last condition holds, so ",
        math(String.raw`\kappa(K_c) = 0`),
        ". Since the conditions ",
        math(String.raw`\kappa(K) = 0`),
        ", ",
        math(String.raw`\sinh^2 2K = 1`),
        ", and ",
        math(String.raw`K = K_c`),
        " in the chain are mutually equivalent, ",
        math(String.raw`\kappa(K) = 0 \iff K = K_c \iff \sinh^2 2K = 1`),
        ".",
      ]),
      paragraph([
        "Proof of (3). Let ",
        math(String.raw`K \in \mathbb{R}_{>0}`),
        ". The ",
        math(String.raw`\kappa' = 2 + 2/(\sinh\circ(2\,\mathrm{id}))`),
        " of (1) is differentiable (the proof of (1)), and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\kappa''(K)
&= \left(2 + \frac{2}{\sinh\circ(2\,\mathrm{id})}\right)'(K)
&&\bigl(\because\ \text{the expression for }\kappa'\text{ in (1)}\bigr) \\
&= 2'(K) + \left(\frac{2}{\sinh\circ(2\,\mathrm{id})}\right)'(K)
&&\bigl(\because\ \text{the rule for derivatives for sums}\bigr) \\
&= 0 + \left(\frac{2}{\sinh\circ(2\,\mathrm{id})}\right)'(K)
&&\bigl(\because\ \text{the derivative of a constant function is }0\bigr) \\
&= -\frac{2\,(\sinh\circ(2\,\mathrm{id}))'(K)}{\sinh^2 2K}
&&\bigl(\because\ \text{the rule for derivatives for quotients (the numerator is constant, with derivative }0\text{), and }\mathbb{R}\text{: arithmetic operations}\bigr) \\
&= -\frac{2\cdot\sinh'(2K)\cdot(2\,\mathrm{id})'(K)}{\sinh^2 2K}
&&\bigl(\because\ \text{the rule for derivatives for composition}\bigr) \\
&= -\frac{2\cdot\sinh'(2K)\cdot 2\,\mathrm{id}'(K)}{\sinh^2 2K}
&&\bigl(\because\ \text{the constant multiple rule for derivatives}\bigr) \\
&= -\frac{2\cdot\sinh'(2K)\cdot 2}{\sinh^2 2K}
&&\bigl(\because\ \text{the derivative of the identity function is }1\bigr) \\
&= -\frac{2\cdot\cosh 2K\cdot 2}{\sinh^2 2K}
&&\bigl(\because\ \blkref{sinh_derivative}\bigr) \\
&= -\frac{4\cosh 2K}{\sinh^2 2K}
&&\bigl(\because\ \mathbb R\text{: arithmetic operations}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Proof of (4). Let ",
        math(String.raw`K \in \mathbb{R}`),
        " with ",
        math(String.raw`|K-K_c| \leq \tfrac1{10}`),
        "; then by the definition of the absolute value, ",
        math(String.raw`2K_c - \tfrac15 \leq 2K \leq 2K_c + \tfrac15`),
        ". Applying ",
        ref("sinh_addition_formula"),
        " to ",
        math(String.raw`x = 2K_c`),
        " and ",
        math(String.raw`y = \tfrac15`),
        " (with the signs taken in the same order), we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sinh\left(2K_c \pm \tfrac15\right)
&= \sinh 2K_c\cosh\tfrac15 \pm \cosh 2K_c\sinh\tfrac15
&&(\because\ \blkref{sinh_addition_formula}) \\
&= \cosh\tfrac15 \pm \sqrt{2}^{(\mathbb{R}_{\ge 0})}\,\sinh\tfrac15
&&(\because\ K_c\text{: definition, and, from the Preparation, }\cosh 2K_c = \sqrt{2}^{(\mathbb{R}_{\ge 0})})
\end{aligned}`,
      ),
      paragraph([
        "From the numerical estimates of the Preparation, ",
        math(String.raw`\sinh\tfrac15 > 0`),
        " and ",
        math(String.raw`\cosh\tfrac15 > 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sinh 2K
&\geq \sinh\left(2K_c-\tfrac15\right)
&&(\because\ 2K_c-\tfrac15 \leq 2K\text{ and }\blkref{sinh_strictly_increasing}\text{ (in the case of equality, the values are equal)}) \\
&= \cosh\tfrac15-\sqrt{2}^{(\mathbb{R}_{\ge 0})}\,\sinh\tfrac15
&&(\because\ \text{the endpoint formula above with the lower sign }-) \\
&\geq 1.02006-\sqrt{2}^{(\mathbb{R}_{\ge 0})}\,\sinh\tfrac15
&&(\because\ \cosh\tfrac15 \geq 1.02006) \\
&\geq 1.02006-1.414214\,\sinh\tfrac15
&&(\because\ \sqrt{2}^{(\mathbb{R}_{\ge 0})} \leq 1.414214\text{ and }\sinh\tfrac15 > 0) \\
&\geq 1.02006-1.414214\cdot0.2013361
&&(\because\ \sinh\tfrac15 \leq 0.2013361) \\
&\geq 0.7353
&&(\because\ \mathbb Q\text{: arithmetic operations and comparison}).
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sinh 2K
&\leq \sinh\left(2K_c+\tfrac15\right)
&&(\because\ 2K \leq 2K_c+\tfrac15\text{ and }\blkref{sinh_strictly_increasing}\text{ (in the case of equality, the values are equal)}) \\
&= \cosh\tfrac15+\sqrt{2}^{(\mathbb{R}_{\ge 0})}\,\sinh\tfrac15
&&(\because\ \text{the endpoint formula above with the upper sign }+) \\
&\leq 1.020067+\sqrt{2}^{(\mathbb{R}_{\ge 0})}\,\sinh\tfrac15
&&(\because\ \cosh\tfrac15 \leq 1.020067) \\
&\leq 1.020067+1.414214\,\sinh\tfrac15
&&(\because\ \sqrt{2}^{(\mathbb{R}_{\ge 0})} \leq 1.414214\text{ and }\sinh\tfrac15 > 0) \\
&\leq 1.020067+1.414214\cdot0.2013361
&&(\because\ \sinh\tfrac15 \leq 0.2013361) \\
&\leq 1.3048
&&(\because\ \mathbb Q\text{: arithmetic operations and comparison}).
\end{aligned}`,
      ),
      paragraph([
        "Since the second and subsequent lines of the first chain do not depend on ",
        math(String.raw`K`),
        ", we also have ",
        math(String.raw`\sinh(2K_c - \tfrac15) \geq 0.7353`),
        ". If ",
        math(String.raw`2K \leq 0`),
        ", then by ",
        ref("sinh_strictly_increasing"),
        " (in the case of equality, the values are equal) and ",
        ref("sinh_zero"),
        ", ",
        math(String.raw`\sinh 2K \leq 0 < 0.7353`),
        ", which contradicts the first chain; hence ",
        math(String.raw`2K > 0`),
        ", that is, ",
        math(String.raw`K \in \mathbb{R}_{>0}`),
        ". For the same reason, ",
        math(String.raw`2K_c - \tfrac15 > 0`),
        ". Therefore (1) and (3) can be used at ",
        math(String.raw`K`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\kappa'(K)
&= 2 + \frac{2}{\sinh 2K}
&&(\because\ \text{(1)}) \\
&\geq 2 + \frac{2}{1.3048}
&&(\because\ 0 < \sinh 2K \leq 1.3048) \\
&\geq 3.53
&&(\because\ \mathbb Q\text{: arithmetic operations and comparison}). \\
\kappa'(K)
&= 2 + \frac{2}{\sinh 2K}
&&(\because\ \text{(1)}) \\
&\leq 2 + \frac{2}{0.7353}
&&(\because\ \sinh 2K \geq 0.7353 > 0) \\
&\leq 4.72
&&(\because\ \mathbb Q\text{: arithmetic operations and comparison}).
\end{aligned}`,
      ),
      paragraph([
        "To estimate ",
        math(String.raw`\kappa''`),
        ", set ",
        math(String.raw`h : \mathbb{R}_{>0} \to \mathbb{R},\ h(t) := \dfrac{\cosh t}{\sinh^2 t}`),
        " (for ",
        math(String.raw`t > 0`),
        ", ",
        math(String.raw`\sinh t > 0`),
        "; ",
        ref("cosh_sinh_basic_properties"),
        " (3)). ",
        math(String.raw`h`),
        " is differentiable, and for ",
        math(String.raw`t \in \mathbb{R}_{>0}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
h'(t)
&= \frac{\cosh'(t)\sinh^2 t - \cosh t\,(\sinh\cdot\sinh)'(t)}{\sinh^4 t}
&&(\because\ \text{the rule for derivatives for quotients}) \\
&= \frac{\cosh'(t)\sinh^2 t - \cosh t\cdot 2\sinh t\,\sinh'(t)}{\sinh^4 t}
&&(\because\ \text{the rule for derivatives for products, and }\mathbb{R}\text{: commutativity of multiplication}) \\
&= \frac{\sinh t\cdot\sinh^2 t - \cosh t\cdot 2\sinh t\cosh t}{\sinh^4 t}
&&(\because\ \blkref{cosh_derivative}\text{ and }\blkref{sinh_derivative}) \\
&= \frac{\sinh^2 t - 2\cosh^2 t}{\sinh^3 t}
&&(\because\ \mathbb R\text{: arithmetic operations; }\sinh t \neq 0) \\
&= \frac{-1 - \cosh^2 t}{\sinh^3 t}
&&(\because\ \blkref{cosh_sinh_basic_properties}\text{ (2): }\sinh^2 t = \cosh^2 t - 1) \\
&< 0
&&(\because\ -1-\cosh^2 t \leq -1 < 0,\ \sinh^3 t > 0).
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`h'`),
        " is differentiable as a quotient of differentiable functions, hence continuous, and if ",
        math(String.raw`0 < a < b`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
h(b) - h(a)
&= \int_a^b h'(t)\,dt
&&(\because\ \text{(R4) applied to }F = h\text{})\\
&\leq \int_a^b 0\,dt
&&(\because\ \text{monotonicity in (R3), and the above }h'(t) < 0)\\
&= 0
&&(\because\ \text{(R4) applied to the constant function }F = 0\text{})
\end{aligned}`),
      paragraph([
        "holds. Hence if ",
        math(String.raw`0 < a \leq b`),
        ", then ",
        math(String.raw`h(b) \leq h(a)`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\cosh\left(2K_c-\tfrac15\right)
&= \cosh 2K_c\cosh\tfrac15 - \sinh 2K_c\sinh\tfrac15
&&(\because\ \blkref{cosh_addition_formula}\text{ with the lower sign }-) \\
&= \sqrt{2}^{(\mathbb{R}_{\ge 0})}\cosh\tfrac15 - \sinh\tfrac15
&&(\because\ \text{the Preparation's }\cosh 2K_c = \sqrt{2}^{(\mathbb{R}_{\ge 0})}\text{ and the definition of }K_c\text{}) \\
&\leq 1.414214\cosh\tfrac15 - \sinh\tfrac15
&&(\because\ \sqrt{2}^{(\mathbb{R}_{\ge 0})} \leq 1.414214\text{ and }\cosh\tfrac15 > 0) \\
&\leq 1.414214\cdot1.020067 - \sinh\tfrac15
&&(\because\ \cosh\tfrac15 \leq 1.020067) \\
&\leq 1.414214\cdot1.020067 - 0.201336
&&(\because\ \sinh\tfrac15 \geq 0.201336) \\
&\leq 1.2413
&&(\because\ \mathbb Q\text{: arithmetic operations and comparison}).
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\left|\kappa''(K)\right|
&=\left|-\frac{4\cosh 2K}{\sinh^2 2K}\right|
&&(\because\ \text{(3)}) \\
&=\frac{4\cosh 2K}{\sinh^2 2K}
&&(\because\ \cosh 2K > 0\text{ (}\blkref{cosh_sinh_basic_properties}\text{ (1)), }\sinh^2 2K > 0) \\
&=4h(2K)
&&(\because\ h\text{: definition}) \\
&\leq4h\left(2K_c-\tfrac15\right)
&&(\because\ 0 < 2K_c-\tfrac15 \leq 2K\text{ and the monotone decrease of }h\text{ shown above}) \\
&=\frac{4\cosh(2K_c-\frac15)}{\sinh^2(2K_c-\frac15)}
&&(\because\ h\text{: definition}) \\
&\leq\frac{4\cdot1.2413}{\sinh^2(2K_c-\frac15)}
&&(\because\ \text{the above }\cosh(2K_c-\tfrac15) \leq 1.2413) \\
&\leq\frac{4\cdot1.2413}{0.7353^2}
&&(\because\ \sinh(2K_c-\tfrac15) \geq 0.7353 > 0) \\
&\leq9.19
&&(\because\ \mathbb Q\text{: arithmetic operations and comparison}).
\end{aligned}`,
      ),
      displayMath(String.raw`\begin{aligned}
\left|\left(\kappa'^2\right)'(K)\right|
&=\left|2\kappa'(K)\kappa''(K)\right|
&&(\because\ \text{the rule for derivatives for products (by (1) and (3), }\kappa'\text{ is differentiable)}) \\
&=2\,\kappa'(K)\left|\kappa''(K)\right|
&&(\because\ \text{the absolute value of a product, and }\kappa'(K) > 0) \\
&\leq2\cdot4.72\cdot9.19
&&(\because\ \text{the above upper bounds on }\kappa'(K)\text{ and }|\kappa''(K)|\text{}) \\
&\leq87
&&(\because\ \mathbb Q\text{: arithmetic operations and comparison}).
\end{aligned}`),
      paragraph([
        "Proof of (5). Let ",
        math(String.raw`K \in \mathbb{R}`),
        " with ",
        math(String.raw`|K-K_c| \leq \tfrac1{10}`),
        ", and set ",
        math(String.raw`a := \min\{K, K_c\}`),
        " and ",
        math(String.raw`b := \max\{K, K_c\}`),
        ". Then ",
        math(String.raw`\{a, b\} = \{K, K_c\}`),
        " and ",
        math(String.raw`b - a = |K - K_c|`),
        ", and every ",
        math(String.raw`t \in [a, b]`),
        " satisfies ",
        math(String.raw`|t - K_c| \leq |K - K_c| \leq \tfrac1{10}`),
        ", so (4) can be used at ",
        math(String.raw`t`),
        " (in particular ",
        math(String.raw`a > 0`),
        "). By (1), ",
        math(String.raw`\kappa`),
        " is monotonically increasing, so ",
        math(String.raw`\kappa(b) - \kappa(a) = |\kappa(K) - \kappa(K_c)|`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
3.53\,|K-K_c|
&= 3.53\,(b-a)
&&(\because\ b - a = |K-K_c|) \\
&= \int_a^b 3.53\,dt
&&(\because\ \text{(R4) applied to }F(t) = 3.53\,t\text{}) \\
&\leq \int_a^b \kappa'(t)\,dt
&&(\because\ \text{monotonicity in (R3), and (4): }\kappa'(t)\geq3.53) \\
&= \kappa(b) - \kappa(a)
&&(\because\ \text{(R4) applied to }F = \kappa\text{; by (1), }\kappa'\text{ is continuous}) \\
&= |\kappa(K) - \kappa(K_c)|
&&(\because\ \text{the above expression for }\kappa(b) - \kappa(a)\text{}) \\
&= |\kappa(K)|
&&(\because\ \text{(2): }\kappa(K_c) = 0) \\
&= \kappa(b) - \kappa(a)
&&(\because\ \text{(2): }\kappa(K_c) = 0\text{, and the above expression for }\kappa(b) - \kappa(a)\text{}) \\
&= \int_a^b \kappa'(t)\,dt
&&(\because\ \text{(R4) applied to }F = \kappa\text{}) \\
&\leq \int_a^b 4.72\,dt
&&(\because\ \text{monotonicity in (R3), and (4): }\kappa'(t)\leq4.72) \\
&= 4.72\,(b-a)
&&(\because\ \text{(R4) applied to }F(t) = 4.72\,t\text{}) \\
&= 4.72\,|K-K_c|
&&(\because\ b - a = |K-K_c|) \\
&\leq 4.72\cdot\frac{1}{10}
&&(\because\ |K-K_c|\leq\tfrac{1}{10}) \\
&=0.472
&&(\because\ \mathbb Q\text{: arithmetic operations}).
\end{aligned}`,
      ),
      paragraph([
        "Next, set ",
        math(String.raw`G := \kappa'^2 : \mathbb{R}_{>0} \to \mathbb{R}`),
        ". By (1), (3), and the rule for derivatives for products, ",
        math(String.raw`G`),
        " is differentiable with ",
        math(String.raw`G' = 2\kappa'\kappa''`),
        "; ",
        math(String.raw`\kappa'' = -4\cosh(2\,\cdot)/\sinh^2(2\,\cdot)`),
        " is continuous as a quotient of differentiable functions, and hence ",
        math(String.raw`G'`),
        " is continuous.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\kappa'(K_c)
&= 2 + \frac{2}{\sinh 2K_c}
&&(\because \text{the expression for } \kappa' \text{ in (1), read at } K = K_c \in \mathbb{R}_{>0} \text{}) \\
&= 2 + \frac{2}{1}
&&(\because K_c \text{: definition}) \\
&= 4
&&(\because \mathbb{R} \text{: arithmetic operations})
\end{aligned}`,
      ),
      paragraph([
        "By (4), for ",
        math(String.raw`t \in [a, b]`),
        ", ",
        math(String.raw`-87 \leq G'(t) \leq 87`),
        ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
-87\,(b-a)
&= \int_a^b (-87)\,dt
&&(\because\ \text{(R4) applied to }F(t) = -87\,t\text{})\\
&\leq \int_a^b G'(t)\,dt
&&(\because\ \text{monotonicity in (R3), and }-87 \leq G'(t))\\
&\leq \int_a^b 87\,dt
&&(\because\ \text{monotonicity in (R3), and }G'(t) \leq 87)\\
&= 87\,(b-a)
&&(\because\ \text{(R4) applied to }F(t) = 87\,t\text{})
\end{aligned}`),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
\left|\kappa'(K)^2-16\right|
&=\left|G(K) - G(K_c)\right|
&&(\because\ G\text{: definition, and }\kappa'(K_c)=4) \\
&=\left|G(b) - G(a)\right|
&&(\because\ \{a,b\} = \{K, K_c\}\text{ and }|{-x}| = |x|) \\
&=\left|\int_a^b G'(t)\,dt\right|
&&(\because\ \text{(R4) applied to }F = G\text{}) \\
&\leq 87\,(b-a)
&&(\because\ \text{the above two-sided bounds on }\textstyle\int_a^b G'\text{, and the definition of the absolute value}) \\
&= 87\,|K-K_c|
&&(\because\ b - a = |K-K_c|) \\
&\leq 87\cdot\frac{|\kappa(K)|}{3.53}
&&(\because\ \text{the above }3.53|K-K_c|\leq|\kappa(K)|) \\
&\leq 24.7\,|\kappa(K)|
&&(\because\ \mathbb Q\text{: arithmetic operations and comparison}).
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-02 の式変形統一で、(4)(5) の三本の鎖に行中の \\quad (\\because …) で置かれていた根拠 7 行を、" +
          "行末の根拠列（aligned の &&）へ揃えた。式変形・根拠・段数・参照は変えていない。",
        "2026-11-05（全証明の SageMath 検算）: K_c ∈ ℝ_{>0} を示していなかった（(2) で critical_point_iff_kappa_zero と isotropic_kappa_equals_kappa_of_K を K_c に使うのに要る）ので、sinh_strictly_increasing と sinh_zero による準備を足し、主張に書いた。cosh 2K_c = √2 と √2 の小数の評価を根拠付きの準備にし、cosh(1/5)・sinh(1/5) の数値の評価を remark_real_analysis_escape_chapter_E が持ち込むものとして引いた。(tanh)' = 1/cosh^2 を商の微分と新しい主張 cosh_derivative で示した。κ の狭義単調増加と h(t) = cosh t/sinh^2 t の単調減少を、平均値の定理を使わず (R3)・(R4) で示した。(2) を同値の鎖にした。(4) の端点の式は加法定理の複号を直接使い（偶奇性を経ない）、K ∈ ℝ_{>0} と 2K_c − 1/5 > 0 を示した。(5) は K < K_c の場合に向きの逆の積分を使っていたので、a = min{K, K_c}、b = max{K, K_c} で書き、|∫G'| の評価を (R3) の定数による挟み込みにした。主張の数値は不変。検算は sagemath/check/kappa_of_K_basic/。",
      ],
    },
  },
  {
    id: "critical_007_definition_S_and_gamma_of_theta_kappa",
    kind: "definition",
    title: { tex: String.raw`S(\theta,\kappa) \text{ and } \gamma(\theta,\kappa)` },
    labels: ["def_S_and_gamma_of_theta_kappa"],
    statement: [
      paragraph([
        "Define the following functions of ",
        math(String.raw`(\theta,\kappa) \in \mathbb{R}\times\mathbb{R}`),
        ":",
      ]),
      displayMath(
        String.raw`S(\theta,\kappa) := \sinh^2\!\left(\frac{\kappa}{2}\right) + \sin^2\!\left(\frac{\theta}{2}\right),
\qquad
\gamma(\theta,\kappa) := 2\,\mathrm{arcsinh}\!\left(\sqrt{S(\theta,\kappa)}^{(\mathbb{R}_{\ge 0})}\right)`,
      ),
      paragraph([
        "Since ",
        math(String.raw`S(\theta,\kappa)`),
        " is a sum of squares of real numbers, it belongs to ",
        math(String.raw`\mathbb{R}_{\ge 0}`),
        ", and ",
        math(String.raw`\sqrt{\cdot}^{(\mathbb{R}_{\ge 0})}`),
        " is the square root of ",
        ref("definition_of_sqrt_r_positive"),
        ". When ",
        math(String.raw`\theta`),
        " is fixed, we write ",
        math(String.raw`S := S(\theta,\kappa)`),
        " and ",
        math(String.raw`\gamma := \gamma(\theta,\kappa)`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 gamma_derivatives_in_kappa の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "critical_007_claim_gamma_derivatives_in_kappa",
    kind: "claim",
    origin: { path: "structured-latex/content/020_critical_point.ts", ordinal: 9 },
    title: { tex: String.raw`\frac{\partial\gamma}{\partial\kappa} = \frac{\sinh\kappa}{\sinh\gamma},\quad \left|\frac{\partial\gamma}{\partial\kappa}\right| \leq 1` },
    labels: ["gamma_derivatives_in_kappa"],
    lean: ["Ising2D.hasDerivAt_gammaK", "Ising2D.hasDerivAt_dgammaK", "Ising2D.abs_dgammaK_le_one", "Ising2D.continuousOn_dgammaK", "Ising2D.continuousOn_d2gammaK", "Ising2D.sinh_half_gammaK", "Ising2D.cosh_half_gammaK", "Ising2D.sinh_gammaK", "Ising2D.cosh_gammaK", "Ising2D.Sfun_pos_of_ne_zero", "Ising2D.continuous_gammaK", "Ising2D.gammaK_def"],
    statement: [
      paragraph([
        "Use the functions ",
        math(String.raw`S(\theta,\kappa)`),
        " and ",
        math(String.raw`\gamma(\theta,\kappa)`),
        " of ",
        math(String.raw`(\theta,\kappa) \in \mathbb{R}\times\mathbb{R}`),
        " of ",
        ref("def_S_and_gamma_of_theta_kappa"),
        ", and the abbreviations ",
        math(String.raw`S`),
        " and ",
        math(String.raw`\gamma`),
        " when ",
        math(String.raw`\theta`),
        " is fixed. Then the following hold.",
      ]),
      list([
        [
          "(1) ",
          math(String.raw`\sinh\!\left(\tfrac{\gamma}{2}\right) = \sqrt{S}^{(\mathbb{R}_{\ge 0})}`),
          ", ",
          math(String.raw`\cosh\!\left(\tfrac{\gamma}{2}\right) = \sqrt{1+S}^{(\mathbb{R}_{\ge 0})}`),
          ", ",
          math(String.raw`\sinh\gamma = 2\sqrt{S(1+S)}^{(\mathbb{R}_{\ge 0})}`),
          ", ",
          math(String.raw`\cosh\gamma = 1+2S`),
          ".",
        ],
        [
          "(2) If ",
          math(String.raw`\kappa \neq 0`),
          ", then ",
          math(String.raw`S > 0`),
          " and ",
          math(String.raw`\sinh\gamma > 0`),
          ", and ",
          math(String.raw`\gamma`),
          " is twice differentiable with respect to ",
          math(String.raw`\kappa`),
          ", with",
          math(String.raw`\quad \dfrac{\partial\gamma}{\partial\kappa} = \dfrac{\sinh\kappa}{\sinh\gamma}`),
          ", ",
          math(String.raw`\quad \dfrac{\partial^2\gamma}{\partial\kappa^2}
             = \dfrac{\cosh\kappa}{\sinh\gamma} - \dfrac{\sinh^2\kappa\,\cosh\gamma}{\sinh^3\gamma}`),
          ".",
        ],
        [
          "(3) If ",
          math(String.raw`\kappa \neq 0`),
          ", then ",
          math(String.raw`\left|\dfrac{\partial\gamma}{\partial\kappa}\right| \leq 1`),
          ".",
        ],
        [
          "(4) If ",
          math(String.raw`0 < \kappa_1 \leq \kappa_2`),
          ", then ",
          math(String.raw`\gamma`),
          ", ",
          math(String.raw`\dfrac{\partial\gamma}{\partial\kappa}`),
          ", and ",
          math(String.raw`\dfrac{\partial^2\gamma}{\partial\kappa^2}`),
          " are all continuous functions on ",
          math(String.raw`[0,2\pi]\times[\kappa_1,\kappa_2]`),
          ".",
        ],
      ]),
      paragraph([
        "We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of sinh, cosh, and arcsinh are real numbers determined as limits of partial sums, square roots, and real logarithms, the values of sin are real numbers determined as values of the inverse function of arcsin, which is defined by arc length, and derivatives are defined by limits of real numbers (the rules for derivatives in ",
        ref("remark_real_analysis_facts_R3_R4"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Membership of the symbols. ",
        math(String.raw`\theta, \kappa, S, \gamma \in \mathbb{R}`),
        ". Fix ",
        math(String.raw`\theta`),
        ". Set ",
        math(String.raw`r := \sqrt{S}^{(\mathbb{R}_{\ge 0})}`),
        " and ",
        math(String.raw`t := \sqrt{1+S}^{(\mathbb{R}_{\ge 0})}`),
        " (",
        math(String.raw`1+S \geq 1 > 0`),
        "). By ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`r, t \in \mathbb{R}_{\ge 0}`),
        ", ",
        math(String.raw`r^2 = S`),
        ", and ",
        math(String.raw`t^2 = 1+S`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
t < 1
&\Longrightarrow t^2 < 1
   &&(\because\ t \geq 0\text{ gives }t\cdot t \leq t\cdot 1 = t < 1) \\
&\Longrightarrow 1+S < 1
   &&(\because\ t^2 = 1+S) \\
&\Longrightarrow S < 0
   &&(\because\ \text{subtracting }1\text{ from both sides})
\end{aligned}`,
      ),
      paragraph([
        "This contradicts ",
        math(String.raw`S \geq 0`),
        ", so ",
        math(String.raw`t \geq 1`),
        ".",
      ]),
      paragraph(["Proof of (1)."]),
      displayMath(
        String.raw`\begin{aligned}
\sinh\!\left(\frac{\gamma}{2}\right)
&= \sinh\!\left(\frac{2\,\mathrm{arcsinh}(r)}{2}\right)
   &&(\because\ \gamma\text{ (}\blkref{def_S_and_gamma_of_theta_kappa}\text{) and }r\text{: definitions}) \\
&= \sinh\bigl(\mathrm{arcsinh}(r)\bigr)
   &&(\because\ \mathbb R\text{: arithmetic operations}) \\
&= r
   &&(\because\ \blkref{sinh_of_arcsinh})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\cosh\!\left(\frac{\gamma}{2}\right)
&= \sqrt{\left(\cosh\tfrac{\gamma}{2}\right)^2}^{(\mathbb{R}_{\ge 0})}
   &&(\because\ \cosh\tfrac{\gamma}{2} > 0\ (\blkref{cosh_sinh_basic_properties}\text{ (1)}),\ \blkref{sqrt_nonnegative_existence_uniqueness}\text{: uniqueness}) \\
&= \sqrt{1+\left(\sinh\tfrac{\gamma}{2}\right)^2}^{(\mathbb{R}_{\ge 0})}
   &&(\because\ \blkref{cosh_sinh_basic_properties}\text{ (2) at }\tfrac{\gamma}{2}\text{, moving a term to the other side}) \\
&= \sqrt{1+r^2}^{(\mathbb{R}_{\ge 0})}
   &&(\because\ \sinh\tfrac{\gamma}{2} = r) \\
&= \sqrt{1+S}^{(\mathbb{R}_{\ge 0})}
   &&(\because\ r^2 = S) \\
&= t
   &&(\because\ t\text{: definition})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sinh\gamma
&= 2\sinh\!\left(\frac{\gamma}{2}\right)\cosh\!\left(\frac{\gamma}{2}\right)
   &&(\because\ \blkref{sinh_double_angle_formula}) \\
&= 2rt &&(\because\ \sinh\tfrac{\gamma}{2} = r,\ \cosh\tfrac{\gamma}{2} = t) \\
&= 2\sqrt{(rt)^2}^{(\mathbb{R}_{\ge 0})}
   &&(\because\ rt \geq 0,\ \blkref{sqrt_nonnegative_existence_uniqueness}\text{: uniqueness}) \\
&= 2\sqrt{r^2t^2}^{(\mathbb{R}_{\ge 0})}
   &&(\because\ \mathbb R\text{: commutativity and associativity of multiplication}) \\
&= 2\sqrt{S\,t^2}^{(\mathbb{R}_{\ge 0})}
   &&(\because\ r^2 = S) \\
&= 2\sqrt{S(1+S)}^{(\mathbb{R}_{\ge 0})}
   &&(\because\ t^2 = 1+S)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\cosh\gamma
&= 1 + 2\sinh^2\!\left(\frac{\gamma}{2}\right)
   &&(\because\ \blkref{cosh_half_angle_formula}) \\
&= 1 + 2r^2
   &&(\because\ \sinh\tfrac{\gamma}{2} = r) \\
&= 1 + 2S
   &&(\because\ r^2 = S)
\end{aligned}`,
      ),
      paragraph([
        "Proof of (2). Let ",
        math(String.raw`\kappa \neq 0`),
        ". First we show ",
        math(String.raw`S > 0`),
        " and ",
        math(String.raw`\sinh\gamma > 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\kappa \neq 0
&\Longrightarrow \frac{\kappa}{2} \neq 0
   &&(\because\ \mathbb R\text{: arithmetic operations}) \\
&\Longrightarrow \sinh\frac{\kappa}{2} \neq \sinh 0
   &&(\because\ \blkref{sinh_is_injective}\text{: contrapositive}) \\
&\Longrightarrow \sinh\frac{\kappa}{2} \neq 0
   &&(\because\ \blkref{sinh_zero}) \\
&\Longrightarrow \sinh^2\frac{\kappa}{2} > 0
   &&(\because\ 0\text{ aside, the square of any real number is positive})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
S
&= \sinh^2\!\left(\frac{\kappa}{2}\right) + \sin^2\!\left(\frac{\theta}{2}\right)
   &&(\because\ \blkref{def_S_and_gamma_of_theta_kappa}\text{: }S\text{ by definition}) \\
&\geq \sinh^2\!\left(\frac{\kappa}{2}\right)
   &&(\because\ \text{the square of a real number is nonnegative}) \\
&> 0
   &&(\because\ \text{the preceding implication})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
S > 0
&\Longrightarrow r \neq 0
   &&(\because\ r^2 = S) \\
&\Longrightarrow r > 0
   &&(\because\ r \geq 0) \\
&\Longrightarrow 2rt > 0
   &&(\because\ t \geq 1 > 0\ (\text{the paragraph on the membership of the symbols})) \\
&\Longrightarrow \sinh\gamma > 0
   &&(\because\ \text{the proof of (1) of this claim: }\sinh\gamma = 2rt)
\end{aligned}`,
      ),
      paragraph([
        "Differentiability. ",
        math(String.raw`\kappa \mapsto S`),
        " is differentiable since it is built from the ",
        math(String.raw`\sinh`),
        " of ",
        ref("sinh_derivative"),
        ", constant multiples, the identity function, products, and sums with constant functions, and for ",
        math(String.raw`\kappa \neq 0`),
        " its values lie in ",
        math(String.raw`\mathbb{R}_{>0}`),
        ". The square root is differentiable on ",
        math(String.raw`\mathbb{R}_{>0}`),
        ", and ",
        math(String.raw`\mathrm{arcsinh}`),
        " is differentiable (",
        ref("arcsinh_derivative"),
        "), so by the rule for derivatives for composition (",
        ref("remark_real_analysis_facts_R3_R4"),
        "), ",
        math(String.raw`\gamma`),
        " is differentiable with respect to ",
        math(String.raw`\kappa`),
        " at ",
        math(String.raw`\kappa \neq 0`),
        ". Fix ",
        math(String.raw`\theta`),
        " and differentiate with respect to ",
        math(String.raw`\kappa`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{\partial S}{\partial\kappa}
&= \frac{d}{d\kappa}\left(\sinh^2\!\left(\frac{\kappa}{2}\right) + \sin^2\!\left(\frac{\theta}{2}\right)\right)
   &&(\because\ \blkref{def_S_and_gamma_of_theta_kappa}\text{: }S\text{ by definition}) \\
&= \frac{d}{d\kappa}\sinh^2\!\left(\frac{\kappa}{2}\right) + \frac{d}{d\kappa}\sin^2\!\left(\frac{\theta}{2}\right)
   &&(\because\ \text{the rule for derivatives for sums}) \\
&= \frac{d}{d\kappa}\sinh^2\!\left(\frac{\kappa}{2}\right) + 0
   &&(\because\ \theta\text{ is fixed; the derivative of a constant function is }0) \\
&= \frac{d}{d\kappa}\sinh\!\left(\frac{\kappa}{2}\right)\cdot\sinh\!\left(\frac{\kappa}{2}\right)
 + \sinh\!\left(\frac{\kappa}{2}\right)\cdot\frac{d}{d\kappa}\sinh\!\left(\frac{\kappa}{2}\right)
   &&(\because\ \text{the rule for derivatives for products}) \\
&= 2\sinh\!\left(\frac{\kappa}{2}\right)\cdot\frac{d}{d\kappa}\sinh\!\left(\frac{\kappa}{2}\right)
   &&(\because\ \mathbb R\text{: commutativity of multiplication, and like terms}) \\
&= 2\sinh\!\left(\frac{\kappa}{2}\right)\cdot\sinh'\!\left(\frac{\kappa}{2}\right)\cdot\frac{d}{d\kappa}\frac{\kappa}{2}
   &&(\because\ \text{the rule for derivatives for composition}) \\
&= 2\sinh\!\left(\frac{\kappa}{2}\right)\cdot\sinh'\!\left(\frac{\kappa}{2}\right)\cdot\frac{1}{2}
   &&(\because\ \text{the constant multiple rule for derivatives, and the derivative of the identity function is }1) \\
&= 2\sinh\!\left(\frac{\kappa}{2}\right)\cosh\!\left(\frac{\kappa}{2}\right)\cdot\frac{1}{2}
   &&(\because\ \blkref{sinh_derivative}) \\
&= \frac{1}{2}\cdot 2\sinh\!\left(\frac{\kappa}{2}\right)\cosh\!\left(\frac{\kappa}{2}\right)
   &&(\because\ \mathbb R\text{: commutativity of multiplication}) \\
&= \frac{1}{2}\sinh\kappa
   &&(\because\ \blkref{sinh_double_angle_formula})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\frac{\partial\gamma}{\partial\kappa}
&= \frac{d}{d\kappa}\Bigl(2\,\mathrm{arcsinh}\bigl(r\bigr)\Bigr)
   &&(\because\ \gamma\text{ (}\blkref{def_S_and_gamma_of_theta_kappa}\text{) and }r\text{: definitions}) \\
&= 2\cdot\frac{d}{d\kappa}\mathrm{arcsinh}\bigl(r\bigr)
   &&(\because\ \text{the constant multiple rule for derivatives}) \\
&= 2\cdot\mathrm{arcsinh}'(r)\cdot\frac{d}{d\kappa}\sqrt{S}^{(\mathbb{R}_{\ge 0})}
   &&(\because\ \text{the rule for derivatives for composition}) \\
&= 2\cdot\mathrm{arcsinh}'(r)\cdot\left(\sqrt{\ }\right)'(S)\cdot\frac{\partial S}{\partial\kappa}
   &&(\because\ \text{the rule for derivatives for composition}) \\
&= 2\cdot\mathrm{arcsinh}'(r)\cdot\frac{1}{2r}\cdot\frac{\partial S}{\partial\kappa}
   &&(\because\ \text{the rule for derivatives }(\sqrt{\ })'(w) = \tfrac{1}{2\sqrt w},\ S > 0) \\
&= 2\cdot\frac{1}{\sqrt{r^2+1}^{(\mathbb{R}_{\ge 0})}}\cdot\frac{1}{2r}\cdot\frac{\partial S}{\partial\kappa}
   &&(\because\ \blkref{arcsinh_derivative}) \\
&= 2\cdot\frac{1}{\sqrt{S+1}^{(\mathbb{R}_{\ge 0})}}\cdot\frac{1}{2r}\cdot\frac{\partial S}{\partial\kappa}
   &&(\because\ r^2 = S) \\
&= 2\cdot\frac{1}{\sqrt{1+S}^{(\mathbb{R}_{\ge 0})}}\cdot\frac{1}{2r}\cdot\frac{\partial S}{\partial\kappa}
   &&(\because\ \mathbb R\text{: commutativity of addition}) \\
&= 2\cdot\frac{1}{t}\cdot\frac{1}{2r}\cdot\frac{\partial S}{\partial\kappa}
   &&(\because\ t\text{: definition}) \\
&= 2\cdot\frac{1}{t}\cdot\frac{1}{2r}\cdot\frac{1}{2}\sinh\kappa
   &&(\because\ \text{the above }\tfrac{\partial S}{\partial\kappa}) \\
&= \frac{\sinh\kappa}{2rt}
   &&(\because\ \mathbb R\text{: arithmetic operations}) \\
&= \frac{\sinh\kappa}{\sinh\gamma}
   &&(\because\ \text{the proof of (1) of this claim: }\sinh\gamma = 2rt)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\kappa \mapsto \sinh\gamma`),
        " is differentiable as the composition of ",
        math(String.raw`\sinh`),
        " and the differentiable ",
        math(String.raw`\gamma`),
        ", and since ",
        math(String.raw`\sinh\gamma > 0`),
        ", ",
        math(String.raw`\dfrac{\partial\gamma}{\partial\kappa} = \dfrac{\sinh\kappa}{\sinh\gamma}`),
        " is differentiable with respect to ",
        math(String.raw`\kappa`),
        " by the rule for derivatives for quotients. That is, ",
        math(String.raw`\gamma`),
        " is twice differentiable, and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{\partial^2\gamma}{\partial\kappa^2}
&= \frac{d}{d\kappa}\left(\frac{\sinh\kappa}{\sinh\gamma}\right)
   &&(\because\ \text{the above }\tfrac{\partial\gamma}{\partial\kappa}) \\
&= \frac{\dfrac{d}{d\kappa}\sinh\kappa\cdot\sinh\gamma - \sinh\kappa\cdot\dfrac{d}{d\kappa}\sinh\gamma}{\sinh^2\gamma}
   &&(\because\ \text{the rule for derivatives for quotients},\ \sinh\gamma > 0) \\
&= \frac{\cosh\kappa\cdot\sinh\gamma - \sinh\kappa\cdot\dfrac{d}{d\kappa}\sinh\gamma}{\sinh^2\gamma}
   &&(\because\ \blkref{sinh_derivative}) \\
&= \frac{\cosh\kappa\cdot\sinh\gamma - \sinh\kappa\cdot\sinh'(\gamma)\cdot\dfrac{\partial\gamma}{\partial\kappa}}{\sinh^2\gamma}
   &&(\because\ \text{the rule for derivatives for composition}) \\
&= \frac{\cosh\kappa\cdot\sinh\gamma - \sinh\kappa\cdot\cosh\gamma\cdot\dfrac{\partial\gamma}{\partial\kappa}}{\sinh^2\gamma}
   &&(\because\ \blkref{sinh_derivative}) \\
&= \frac{\cosh\kappa\cdot\sinh\gamma - \sinh\kappa\cdot\cosh\gamma\cdot\dfrac{\sinh\kappa}{\sinh\gamma}}{\sinh^2\gamma}
   &&(\because\ \text{the above }\tfrac{\partial\gamma}{\partial\kappa}) \\
&= \frac{\cosh\kappa\cdot\sinh\gamma}{\sinh^2\gamma}
 - \frac{\sinh\kappa\cdot\cosh\gamma\cdot\dfrac{\sinh\kappa}{\sinh\gamma}}{\sinh^2\gamma}
   &&(\because\ \text{difference of fractions with equal denominators}) \\
&= \frac{\cosh\kappa\cdot\sinh\gamma}{\sinh^2\gamma}
 - \frac{\sinh\kappa\cdot\cosh\gamma\cdot\sinh\kappa}{\sinh\gamma\cdot\sinh^2\gamma}
   &&(\because\ \text{product of fractions}) \\
&= \frac{\cosh\kappa}{\sinh\gamma}
 - \frac{\sinh\kappa\cdot\cosh\gamma\cdot\sinh\kappa}{\sinh\gamma\cdot\sinh^2\gamma}
   &&(\because\ \text{cancellation}) \\
&= \frac{\cosh\kappa}{\sinh\gamma} - \frac{\sinh^2\kappa\,\cosh\gamma}{\sinh^3\gamma}
   &&(\because\ \mathbb R\text{: commutativity of multiplication, and the notation for powers})
\end{aligned}`,
      ),
      paragraph([
        "Proof of (3). Let ",
        math(String.raw`\kappa \neq 0`),
        ". First we show ",
        math(String.raw`\sinh^2\gamma - \sinh^2\kappa \geq 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sinh^2\gamma - \sinh^2\kappa
&= \left(2\sinh\tfrac{\gamma}{2}\cosh\tfrac{\gamma}{2}\right)^2 - \left(2\sinh\tfrac{\kappa}{2}\cosh\tfrac{\kappa}{2}\right)^2
   &&(\because\ \blkref{sinh_double_angle_formula}\text{ applied to }\gamma\text{ and }\kappa\text{}) \\
&= 4\sinh^2\tfrac{\gamma}{2}\cosh^2\tfrac{\gamma}{2} - 4\sinh^2\tfrac{\kappa}{2}\cosh^2\tfrac{\kappa}{2}
   &&(\because\ \text{square of a product}) \\
&= 4\sinh^2\tfrac{\gamma}{2}\left(1+\sinh^2\tfrac{\gamma}{2}\right) - 4\sinh^2\tfrac{\kappa}{2}\left(1+\sinh^2\tfrac{\kappa}{2}\right)
   &&(\because\ \blkref{cosh_sinh_basic_properties}\text{ (2) at }\tfrac{\gamma}{2}\text{ and }\tfrac{\kappa}{2}\text{, moving a term to the other side}) \\
&= 4r^2(1+r^2) - 4\sinh^2\tfrac{\kappa}{2}\left(1+\sinh^2\tfrac{\kappa}{2}\right)
   &&(\because\ \sinh\tfrac{\gamma}{2} = r) \\
&= 4S(1+S) - 4\sinh^2\tfrac{\kappa}{2}\left(1+\sinh^2\tfrac{\kappa}{2}\right)
   &&(\because\ r^2 = S) \\
&= 4\left(S - \sinh^2\tfrac{\kappa}{2}\right)\left(1 + S + \sinh^2\tfrac{\kappa}{2}\right)
   &&(\because\ \text{factorization }S(1+S) - a(1+a) = (S-a)(1+S+a)) \\
&= 4\sin^2\tfrac{\theta}{2}\left(1 + S + \sinh^2\tfrac{\kappa}{2}\right)
   &&(\because\ \blkref{def_S_and_gamma_of_theta_kappa}\text{: }S\text{ by definition}) \\
&\geq 0
   &&(\because\ \text{the square of a real number is nonnegative},\ S \geq 0)
\end{aligned}`,
      ),
      paragraph([
        "This shows ",
        math(String.raw`\sinh^2\kappa \leq \sinh^2\gamma`),
        ". Next we show ",
        math(String.raw`|\sinh\kappa| \leq \sinh\gamma`),
        " by contradiction. Assuming ",
        math(String.raw`|\sinh\kappa| > \sinh\gamma`),
        ", by ",
        math(String.raw`\sinh\gamma > 0`),
        " of (2) we have ",
        math(String.raw`|\sinh\kappa| > 0`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sinh^2\kappa
&= |\sinh\kappa|^2
   &&(\because\ \text{the square of the absolute value of a real number equals its square}) \\
&= |\sinh\kappa|\cdot|\sinh\kappa|
   &&(\because\ \text{the notation for powers}) \\
&> |\sinh\kappa|\cdot\sinh\gamma
   &&(\because\ |\sinh\kappa| > \sinh\gamma\text{ with both sides multiplied by the positive }|\sinh\kappa|\text{}) \\
&> \sinh\gamma\cdot\sinh\gamma
   &&(\because\ |\sinh\kappa| > \sinh\gamma\text{ with both sides multiplied by the positive }\sinh\gamma\text{}) \\
&= \sinh^2\gamma
   &&(\because\ \text{the notation for powers})
\end{aligned}`,
      ),
      paragraph([
        "which contradicts ",
        math(String.raw`\sinh^2\kappa \leq \sinh^2\gamma`),
        ". Hence ",
        math(String.raw`|\sinh\kappa| \leq \sinh\gamma`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|\frac{\partial\gamma}{\partial\kappa}\right|
&= \left|\frac{\sinh\kappa}{\sinh\gamma}\right|
   &&(\because\ \text{(2) of this claim}) \\
&= \frac{|\sinh\kappa|}{\sinh\gamma}
   &&(\because\ |a/b| = |a|/|b|,\ \sinh\gamma > 0) \\
&\leq \frac{\sinh\gamma}{\sinh\gamma}
   &&(\because\ |\sinh\kappa| \leq \sinh\gamma,\ \sinh\gamma > 0) \\
&= 1
   &&(\because\ \mathbb R\text{: arithmetic operations})
\end{aligned}`,
      ),
      paragraph([
        "Proof of (4). On ",
        math(String.raw`(\theta,\kappa) \in [0,2\pi]\times[\kappa_1,\kappa_2]`),
        ", by ",
        math(String.raw`\tfrac{\kappa}{2} \geq \tfrac{\kappa_1}{2} > 0`),
        ", ",
        ref("sinh_strictly_increasing"),
        ", and ",
        ref("cosh_sinh_basic_properties"),
        " (3), we have ",
        math(String.raw`\sinh\tfrac{\kappa}{2} \geq \sinh\tfrac{\kappa_1}{2} > 0`),
        ", so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S
&\geq \sinh^2\!\left(\frac{\kappa}{2}\right)
   &&(\because\ \blkref{def_S_and_gamma_of_theta_kappa}\text{: }S\text{ by definition, and the square of a real number is nonnegative}) \\
&\geq \sinh^2\!\left(\frac{\kappa_1}{2}\right)
   &&(\because\ \sinh\tfrac{\kappa}{2} \geq \sinh\tfrac{\kappa_1}{2} > 0) \\
&> 0
   &&(\because\ \sinh\tfrac{\kappa_1}{2} > 0)
\end{aligned}`,
      ),
      paragraph([
        "holds. ",
        math(String.raw`S`),
        " is continuous as sums and products of the continuous functions ",
        math(String.raw`\sinh, \sin`),
        "; ",
        math(String.raw`\sqrt{\cdot}^{(\mathbb{R}_{\ge 0})}`),
        " is continuous on ",
        math(String.raw`[\sinh^2(\tfrac{\kappa_1}{2}),\infty)`),
        "; and ",
        math(String.raw`\mathrm{arcsinh}`),
        " is continuous; hence ",
        math(String.raw`\gamma`),
        " is continuous. The two expressions of (2) are built from continuous functions by the arithmetic operations, with the denominator ",
        math(String.raw`\sinh\gamma = 2rt \geq 2r > 0`),
        " (",
        math(String.raw`t \geq 1`),
        "), so they are continuous.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（全証明の SageMath 検算）: 平方根を isotropic_gamma_in_kappa と同じ √·^(ℝ≥0) の記法にし、S ≥ 0（√S が定まること）を主張に書いた。(1) の sinh(γ/2) = √S を gamma_kappa_identity の Step 3 の流用から sinh_of_arcsinh の 3 行の鎖に、cosh(γ/2) = √(1+S) を平方根の一意性の鎖にした（r := √S、t := √(1+S) と置いた）。(2) の S > 0 を、κ > 0 にしか使えない cosh_sinh_basic_properties (3) から sinh_is_injective・sinh_zero の含意の鎖にし、sinh γ > 0 を主張に足した。∂S/∂κ・∂γ/∂κ・∂²γ/∂κ² の鎖を微分の公式 1 行 1 つにし、∂γ/∂κ の最後は平方根の積を経ず sinh γ = 2rt で結んだ。(3) を平方根の単調性を使わず sinh²γ − sinh²κ = 4 sin²(θ/2)(1 + S + sinh²(κ/2)) ≥ 0 の鎖にした。(4) の S ≥ sinh²(κ_1/2) に sinh_strictly_increasing を引いた。主張の式は不変。検算は sagemath/check/gamma_derivatives_in_kappa/。",
      ],
    },
  },
  {
    id: "critical_011_definition_integral_of_gamma_G",
    kind: "definition",
    title: { tex: String.raw`\gamma \text{: its integral } G(\kappa)` },
    labels: ["def_integral_of_gamma_G"],
    statement: [
      paragraph([
        "For the ",
        math(String.raw`\gamma(\theta,\kappa)`),
        " of ",
        ref("def_S_and_gamma_of_theta_kappa"),
        ", the function",
      ]),
      displayMath(
        String.raw`G(\kappa) := \frac{1}{4\pi}\int_0^{2\pi}\gamma(\theta,\kappa)\,d\theta`,
      ),
      paragraph(["is defined."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 second_derivative_log_divergence の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "critical_011_theorem_second_derivative_log_divergence",
    kind: "theorem",
    origin: { path: "structured-latex/content/020_critical_point.ts", ordinal: 13 },
    title: { tex: String.raw`\left|G''(\kappa) - \frac{1}{2\pi}\log\frac{1}{|\kappa|}\right| \leq \frac{6}{5} \quad \left(0 < |\kappa| \leq \tfrac12\right)` },
    labels: ["second_derivative_log_divergence"],
    lean: ["Ising2D.second_derivative_log_divergence", "Ising2D.second_derivative_log_divergence_pos", "Ising2D.abs_Gfirst_le", "Ising2D.Gfun_eq_integral_gammaK", "Ising2D.Gfun_kappaK_is_integral_term_of_free_energy", "Ising2D.hasDerivAt_Gfun", "Ising2D.hasDerivAt_Gfirst"],
    statement: [
      paragraph([
        "Use ",
        math(String.raw`G`),
        " of ",
        ref("def_integral_of_gamma_G"),
        " (this is exactly the integral term of the free energy of ",
        ref("onsager_exact_solution"),
        ", and in the isotropic case, by ",
        ref("isotropic_gamma_in_kappa"),
        ", it becomes a function of ",
        math(String.raw`\kappa`),
        " alone). Then for ",
        math(String.raw`\kappa`),
        " with ",
        math(String.raw`0 < |\kappa| \leq \tfrac12`),
        ", ",
        math(String.raw`G`),
        " is twice differentiable, and",
      ]),
      displayMath(
        String.raw`\left|G'(\kappa)\right| \leq \frac12,
\qquad
\left|G''(\kappa) - \frac{1}{2\pi}\log\frac{1}{|\kappa|}\right| \ \leq\ \frac{6}{5}`,
      ),
      paragraph([
        "hold. In particular, ",
        math(String.raw`G''(\kappa) \to +\infty`),
        " (",
        math(String.raw`\kappa \to 0`),
        "), and this divergence is a **logarithmic divergence**, which differs from ",
        math(String.raw`\dfrac{1}{2\pi}\log\dfrac{1}{|\kappa|}`),
        " only by a bounded amount.",
      ]),
    ],
    proof: [
      paragraph([
        "Numerical estimates. This proof brings in the following numerical estimates of values of elementary functions from ",
        ref("remark_real_analysis_escape_chapter_E"),
        ", and uses them only as inequalities to the digits shown: ",
        math(String.raw`\sinh\tfrac14 \leq 0.2527`),
        ", ",
        math(String.raw`\cosh\tfrac14 \leq 1.0315`),
        ", ",
        math(String.raw`\log\cosh\tfrac14 \leq 0.0310`),
        ", ",
        math(String.raw`\cosh\tfrac12 \leq 1.1277`),
        ", ",
        math(String.raw`0.6931 \leq \log 2 \leq 0.6932`),
        ", ",
        math(String.raw`\log(2\pi) \leq 1.8380`),
        ". For pi, we use ",
        math(String.raw`3.141592 \leq \pi \leq 3.141593`),
        " of ",
        ref("remark_real_analysis_facts_R3_R4"),
        ", and comparison of rational numbers gives ",
        math(String.raw`\pi \leq 3.1416`),
        " and ",
        math(String.raw`2\pi \geq 6.283184 \geq 6.2831`),
        ". From ",
        math(String.raw`0 < \pi`),
        " of ",
        ref("pi_is_positive"),
        " and ",
        math(String.raw`0 < 2`),
        ", since the product of positive numbers is positive in ",
        math(String.raw`\mathbb{R}`),
        " (",
        math(String.raw`\mathbb{R}`),
        " is an ordered field, ",
        ref("set_and_algebra_notation"),
        "), we get ",
        math(String.raw`0 < 2\pi`),
        ". From this and the fact that the reciprocal of a positive number is positive in ",
        math(String.raw`\mathbb{R}`),
        " (",
        math(String.raw`\mathbb{R}`),
        " is an ordered field, ",
        ref("set_and_algebra_notation"),
        "), we get ",
        math(String.raw`0 < \tfrac{1}{2\pi}`),
        ". Likewise, the product of ",
        math(String.raw`0 < \pi`),
        " and ",
        math(String.raw`0 < 4`),
        " gives ",
        math(String.raw`0 < 4\pi`),
        ", and its reciprocal gives ",
        math(String.raw`0 < \tfrac{1}{4\pi}`),
        ". ",
        math(String.raw`9.8696 \leq \pi^2`),
        " is the one from ",
        ref("pi_squared_numerical_bounds"),
        ". Applying ",
        ref("real_log_of_product"),
        " to ",
        math(String.raw`1\cdot1 = 1`),
        " gives ",
        math(String.raw`\log 1 = \log 1 + \log 1`),
        ", that is, ",
        math(String.raw`\log 1 = 0`),
        ". From the above ",
        math(String.raw`2\pi \geq 6.2831`),
        " and the comparison of rational numbers ",
        math(String.raw`6.2831 > 1`),
        ", we get ",
        math(String.raw`2\pi > 1`),
        ", and by this and ",
        ref("real_log_strictly_increasing"),
        ", ",
        math(String.raw`\log(2\pi) > \log 1 = 0`),
        ".",
      ]),
      paragraph([
        "Step 0 (we may assume ",
        math(String.raw`\kappa > 0`),
        "). ",
        "For every real number ",
        math(String.raw`\kappa`),
        ", ",
        ref("gamma_kappa_identity"),
        " gives the following.",
      ]),
      displayMath(String.raw`\begin{aligned}
G(-\kappa)
&=\frac{1}{4\pi}\int_0^{2\pi}\gamma(\theta,-\kappa)\,d\theta
&& (\because\ \blkref{def_integral_of_gamma_G}\ \text{:}\ G\text{ by definition})\\
&=\frac{1}{4\pi}\int_0^{2\pi}\gamma(\theta,\kappa)\,d\theta
&& (\because\ \blkref{gamma_kappa_identity})\\
&=G(\kappa)
&& (\because\ \blkref{def_integral_of_gamma_G}\ \text{:}\ G\text{ by definition}).
\end{aligned}`),
      paragraph([
        "From this, we make explicit, by the chain rule, that the case ",
        math(String.raw`\kappa < 0`),
        " reduces to the case ",
        math(String.raw`\kappa > 0`),
        ". If ",
        math(String.raw`\kappa < 0`),
        ", then ",
        math(String.raw`-\kappa > 0`),
        ", so by Step 1 below, ",
        math(String.raw`G`),
        " is twice differentiable at ",
        math(String.raw`-\kappa`),
        ". The right-hand side of ",
        math(String.raw`G(\kappa) = G(-\kappa)`),
        " is the composition of ",
        math(String.raw`\kappa \mapsto -\kappa`),
        " and ",
        math(String.raw`G`),
        ", so by the chain rule, ",
        math(String.raw`G`),
        " is also differentiable at ",
        math(String.raw`\kappa`),
        ", with ",
        math(String.raw`G'(\kappa) = -G'(-\kappa)`),
        ". Differentiating the right-hand side of this equality once more with respect to ",
        math(String.raw`\kappa`),
        ", again by the chain rule, we get ",
        math(String.raw`-(-1)G''(-\kappa) = G''(-\kappa)`),
        ", so ",
        math(String.raw`G''(\kappa) = G''(-\kappa)`),
        ". Therefore ",
        math(String.raw`G''(-\kappa) = G''(\kappa)`),
        " and ",
        math(String.raw`|G'(-\kappa)| = |G'(\kappa)|`),
        ". Since ",
        math(String.raw`\log\frac{1}{|\kappa|}`),
        " is also an even function, we assume ",
        math(String.raw`0 < \kappa \leq \tfrac12`),
        " below. Setting ",
        math(String.raw`\delta := \sinh\!\left(\tfrac{\kappa}{2}\right) > 0`),
        ", by ",
        ref("cosh_sinh_basic_properties"),
        " (3) and ", ref("sinh_strictly_increasing"), ", we have ",
        math(String.raw`0 < \delta \leq \sinh\tfrac14 \leq 0.2527`),
        ".",
      ]),
      paragraph([
        "Step 1 (interchanging differentiation and integration). By ",
        ref("gamma_derivatives_in_kappa"),
        " (4), ",
        math(String.raw`\gamma`),
        ", ",
        math(String.raw`\partial_\kappa\gamma`),
        ", and ",
        math(String.raw`\partial_\kappa^2\gamma`),
        " are continuous on ",
        math(String.raw`[0,2\pi]\times[\kappa_1,\kappa_2]`),
        " (",
        math(String.raw`0<\kappa_1\leq\kappa\leq\kappa_2`),
        "), so applying (R5) twice, we get",
      ]),
      displayMath(
        String.raw`G'(\kappa) = \frac{1}{4\pi}\int_0^{2\pi}\frac{\partial\gamma}{\partial\kappa}\,d\theta,
\qquad
G''(\kappa) = \frac{1}{4\pi}\int_0^{2\pi}\frac{\partial^2\gamma}{\partial\kappa^2}\,d\theta`,
      ),
      paragraph([
        "By ",
        math(String.raw`|\partial_\kappa\gamma| \leq 1`),
        " of ",
        ref("gamma_derivatives_in_kappa"),
        " (3) and (R3), we get the following chain.",
      ]),
      displayMath(String.raw`\begin{aligned}
|G'(\kappa)|
&=\left|\frac{1}{4\pi}\int_0^{2\pi}\frac{\partial\gamma}{\partial\kappa}\,d\theta\right|
&& (\because\ \blkref{gamma_derivatives_in_kappa}\text{ and the interchange of differentiation and integration (R5)})\\
&\leq\frac{1}{4\pi}\int_0^{2\pi}\left|\frac{\partial\gamma}{\partial\kappa}\right|\,d\theta
&& (\because\ \text{the triangle inequality for integrals (R3), and the Preparation's}\ 0<\tfrac{1}{4\pi})\\
&\leq\frac{1}{4\pi}\int_0^{2\pi}1\,d\theta
&& (\because\ \blkref{gamma_derivatives_in_kappa}\ \text{and the Preparation's}\ 0<\tfrac{1}{4\pi})\\
&=\frac{1}{4\pi}\cdot 2\pi
&& (\because\ \text{the integral of a constant function (R4)})\\
&=\frac12
&& (\because\ \mathbb R\text{: arithmetic operations}).
\end{aligned}`),
      paragraph([
        "Step 2 (folding onto the half interval). Since ",
        math(String.raw`\sin\!\left(\tfrac{2\pi-\theta}{2}\right) = \sin\!\left(\pi - \tfrac\theta2\right) = \sin\tfrac\theta2`),
        ", ",
        math(String.raw`\partial_\kappa^2\gamma`),
        " is invariant under ",
        math(String.raw`\theta \mapsto 2\pi-\theta`),
        ". Applying (R6) to ",
        math(String.raw`u(s) = 2\pi - s`),
        " gives ",
        math(String.raw`\int_\pi^{2\pi} = \int_0^{\pi}`),
        ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
G''(\kappa)
&=\frac{1}{4\pi}\int_0^{2\pi}\frac{\partial^2\gamma}{\partial\kappa^2}\,d\theta
&& (\because\ \blkref{gamma_derivatives_in_kappa}\text{ and the interchange of differentiation and integration (R5)})\\
&=\frac{1}{4\pi}\left(\int_0^{\pi}+\int_{\pi}^{2\pi}\right)
  \frac{\partial^2\gamma}{\partial\kappa^2}\,d\theta
&& (\because\ \text{splitting the interval of integration (R3)})\\
&=\frac{1}{4\pi}\left(\int_0^{\pi}+\int_0^{\pi}\right)
  \frac{\partial^2\gamma}{\partial\kappa^2}\,d\theta
&& (\because\ \theta\mapsto2\pi-\theta\text{: integration by substitution (R6)})\\
&=\frac{1}{2\pi}\int_0^{\pi}\frac{\partial^2\gamma}{\partial\kappa^2}\,d\theta
&& (\because\ \mathbb R\text{: arithmetic operations, and linearity of the integral (R3)}).
\end{aligned}`),
      paragraph([
        "Step 3 (splitting into two terms). ",
        "In the rest of this proof, every square root is the ",
        math(String.raw`\sqrt{\cdot}^{(\mathbb{R}_{\ge 0})}`),
        " of ",
        ref("definition_of_sqrt_r_positive"),
        ". By ",
        ref("gamma_derivatives_in_kappa"),
        " (1)(2), ",
        math(String.raw`\sinh\gamma = 2\sqrt{S(1+S)}^{(\mathbb{R}_{\ge 0})}`),
        ", ",
        math(String.raw`\cosh\gamma = 1+2S`),
        ", and ",
        math(String.raw`S > 0`),
        ", and ",
        math(String.raw`S = \delta^2 + \sin^2\!\left(\tfrac\theta2\right)`),
        " (the definition of ",
        math(String.raw`S`),
        " in ",
        ref("def_S_and_gamma_of_theta_kappa"),
        " and the definition of ",
        math(String.raw`\delta`),
        "). Setting ",
        math(String.raw`r := \sqrt{S}^{(\mathbb{R}_{\ge 0})}`),
        " and ",
        math(String.raw`t := \sqrt{1+S}^{(\mathbb{R}_{\ge 0})}`),
        ", by ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`r, t \geq 0`),
        ", ",
        math(String.raw`r^2 = S`),
        ", and ",
        math(String.raw`t^2 = 1+S`),
        ". If ",
        math(String.raw`r = 0`),
        ", then ",
        math(String.raw`S = r^2 = 0`),
        ", contradicting ",
        math(String.raw`S > 0`),
        ", so ",
        math(String.raw`r > 0`),
        ". If ",
        math(String.raw`t < 1`),
        ", then ",
        math(String.raw`1 + S = t^2 < 1`),
        ", contradicting ",
        math(String.raw`S > 0`),
        ", so ",
        math(String.raw`t \geq 1`),
        ". By ",
        ref("sinh_double_angle_formula"),
        " and ",
        math(String.raw`\sinh(\tfrac\gamma2) = r`),
        " and ",
        math(String.raw`\cosh(\tfrac\gamma2) = t`),
        " of ",
        ref("gamma_derivatives_in_kappa"),
        " (1), ",
        math(String.raw`\sinh\gamma = 2\sinh(\tfrac\gamma2)\cosh(\tfrac\gamma2) = 2rt`),
        ". Further, set ",
        math(String.raw`J := \int_0^{\pi}\frac{d\theta}{rt}`),
        " and ",
        math(String.raw`T := \int_0^{\pi}\frac{\sinh^2\kappa\,\cosh\gamma}{\sinh^3\gamma}\,d\theta`),
        " (",
        math(String.raw`r, t`),
        " are functions of ",
        math(String.raw`\theta`),
        "). Then",
      ]),
      displayMath(String.raw`\begin{aligned}
\int_0^{\pi}\frac{\partial^2\gamma}{\partial\kappa^2}\,d\theta
&= \int_0^{\pi}\left(\frac{\cosh\kappa}{\sinh\gamma}
   - \frac{\sinh^2\kappa\,\cosh\gamma}{\sinh^3\gamma}\right)d\theta
&& (\because\ \blkref{gamma_derivatives_in_kappa}) \\
&= \int_0^{\pi}\left(\frac{\cosh\kappa}{2rt}
   - \frac{\sinh^2\kappa\,\cosh\gamma}{\sinh^3\gamma}\right)d\theta
&& (\because\ \sinh\gamma = 2rt) \\
&= \frac{\cosh\kappa}{2}\int_0^{\pi}\frac{d\theta}{rt}
   - \int_0^{\pi}\frac{\sinh^2\kappa\,\cosh\gamma}{\sinh^3\gamma}\,d\theta
&& (\because\ \text{linearity of the integral (R3)}) \\
&= \frac{\cosh\kappa}{2}\,J - T
&& (\because\ J,T\text{: definitions}).
\end{aligned}`),
      paragraph([
        "Step 4 (estimate of ",
        math(String.raw`J`),
        "). As a preparation, if ",
        math(String.raw`\theta \in [0,\pi]`),
        ", then ",
        math(String.raw`\tfrac\theta2 \in [0,\tfrac\pi2]`),
        ", so by ",
        ref("def_sin"),
        " and ",
        ref("arcsin_is_bijection"),
        ", ",
        math(String.raw`0 \leq \sin\tfrac\theta2 \leq 1`),
        ", and hence ",
        math(String.raw`\sin^2\tfrac\theta2 \leq 1`),
        ". We use this and ",
        ref("cosh_sinh_basic_properties"),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
r^2
&= \delta^2 + \sin^2\!\left(\tfrac\theta2\right)
&& (\because\ r^2 = S\text{ and the expression for }S\text{})\\
&\leq \delta^2 + 1
&& (\because\ \sin^2\tfrac\theta2 \leq 1)\\
&= \cosh^2\!\left(\tfrac\kappa2\right)
&& (\because\ \blkref{cosh_sinh_basic_properties}\ \text{(2)}).
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`r > \cosh(\tfrac\kappa2)`),
        ", then since both sides are positive by ",
        math(String.raw`\cosh(\tfrac\kappa2) > 0`),
        " of ",
        ref("cosh_sinh_basic_properties"),
        " (1), ",
        math(String.raw`r^2 > \cosh^2(\tfrac\kappa2)`),
        ", contradicting the preceding estimate. Hence ",
        math(String.raw`r \leq \cosh(\tfrac\kappa2)`),
        ". Also ",
        math(String.raw`t+1 \geq 2 > 0`),
        " and ",
        math(String.raw`t(t+1) \geq 1\cdot 2 = 2`),
        " (",
        math(String.raw`t \geq 1`),
        "). At each point,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{1}{r} - \frac{1}{rt}
&= \frac{1}{r}\left(1 - \frac{1}{t}\right)
&& (\because \mathbb R\text{: distributivity}) \\
&= \frac{1}{r}\cdot\frac{t-1}{t}
&& (\because \mathbb R\text{: arithmetic operations}) \\
&= \frac{1}{r}\cdot\frac{(t-1)(t+1)}{t(t+1)}
&& (\because t+1 \geq 2 > 0) \\
&= \frac{1}{r}\cdot\frac{t^2-1}{t(t+1)}
&& (\because \mathbb R\text{: distributivity}) \\
&= \frac{1}{r}\cdot\frac{S}{t(t+1)}
&& (\because t^2 = 1+S) \\
&\leq \frac{1}{r}\cdot\frac{S}{2}
&& (\because t(t+1)\geq2,\ \tfrac{S}{r} > 0) \\
&= \frac{r^2}{2r}
&& (\because S = r^2) \\
&= \frac{r}{2}
&& (\because r>0) \\
&\leq \frac{\cosh\!\left(\frac{\kappa}{2}\right)}{2}
&& (\because r \leq \cosh(\tfrac\kappa2)).
\end{aligned}`,
      ),
      paragraph([
        "The ",
        math(String.raw`\frac{1}{r}\cdot\frac{S}{t(t+1)}`),
        " in the chain is positive since ",
        math(String.raw`r > 0`),
        ", ",
        math(String.raw`S > 0`),
        ", and ",
        math(String.raw`t(t+1) > 0`),
        ", so we also have ",
        math(String.raw`0 \leq \frac1r - \frac1{rt}`),
        ". This pointwise estimate is **a signed one-sided estimate**. Using the monotonicity in (R3) on ",
        math(String.raw`[0,\pi]`),
        ", we get",
      ]),
      displayMath(String.raw`\begin{aligned}
0
&\leq \int_0^{\pi}\left(\frac{1}{r}-\frac{1}{rt}\right)d\theta
&& (\because\ \text{the preceding pointwise estimate, and monotonicity of the integral (R3)})\\
&=\int_0^{\pi}\frac{d\theta}{r}-J
&& (\because\ J\text{: definition, and linearity of the integral (R3)})\\
&\leq\int_0^{\pi}\frac{\cosh(\kappa/2)}{2}\,d\theta
&& (\because\ \text{the preceding pointwise estimate, and monotonicity of the integral (R3)})\\
&=\frac{\pi}{2}\cosh\!\left(\frac{\kappa}{2}\right)
&& (\because\ \text{the integral of a constant function (R4)}).
\end{aligned}`),
      paragraph([
        "Apply ",
        ref("sine_integral_two_sided"),
        " to ",
        math(String.raw`\delta = \sinh(\tfrac\kappa2)`),
        ", and set ",
        math(String.raw`R_0 := \displaystyle\int_0^{\pi}\frac{d\theta}{r}-2\log\frac{\pi}{\delta}`),
        ". Then ",
        math(String.raw`0 \leq R_0 \leq \frac{2\delta^2}{\pi^2} + B`),
        " (",
        math(String.raw`B`),
        " is the one of ",
        ref("def_sine_integral_constant"),
        "). Set ",
        math(String.raw`R := J - 2\log\frac{\pi}{\delta}`),
        ". We use the estimate of the difference obtained above.",
      ]),
      displayMath(String.raw`\begin{aligned}
R
&=J-2\log\frac{\pi}{\delta}
&& (\because\ R\text{: definition})\\
&=R_0-\left(\int_0^{\pi}\frac{d\theta}{r}-J\right)
&& (\because\ R_0\text{: definition, and }\mathbb R\text{: arithmetic operations}).
\end{aligned}`),
      paragraph(["We obtain the lower bound from the preceding estimate of the difference, and the upper bound from ", ref("sine_integral_two_sided"), "."]),
      displayMath(String.raw`\begin{aligned}
R
&\geq-\left(\int_0^{\pi}\frac{d\theta}{r}-J\right)
&& (\because\ R_0\geq0)\\
&\geq-\frac{\pi}{2}\cosh\!\left(\frac{\kappa}{2}\right)
&& (\because\ \text{the preceding estimate of the difference}),\\[2pt]
R
&\leq R_0
&& (\because\ \int_0^{\pi}\frac{d\theta}{r}-J\geq0)\\
&\leq\frac{2\delta^2}{\pi^2}+B
&& (\because\ \blkref{sine_integral_two_sided}).
\end{aligned}`),
      displayMath(String.raw`J=2\log\frac{\pi}{\delta}+R\qquad(\because\ R\text{: definition}).`),
      paragraph([
        "Therefore ",
        math(String.raw`|R| \leq \max\left\{\frac{2\delta^2}{\pi^2} + B,\ \frac{\pi}{2}\cosh\!\left(\frac{\kappa}{2}\right)\right\}`),
        ". When ",
        math(String.raw`\kappa \leq \tfrac12`),
        ", we have ",
        math(String.raw`\cosh(\tfrac\kappa2) \leq \cosh\tfrac14 \leq 1.0315`),
        " (",
        ref("cosh_monotone_on_nonnegative"),
        "), ",
        math(String.raw`\delta \leq 0.2527`),
        ", ",
        math(String.raw`9.8696 \leq \pi^2`),
        ", and ",
        math(String.raw`\pi \leq 3.1416`),
        ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
|R|
&\leq\max\left\{\frac{2\cdot 0.2527^2}{9.8696}+0.88,\ \frac{3.1416}{2}\cdot1.0315\right\}
&&\bigl(\because\ \text{the preceding estimate of }|R|\text{ and the numerical upper and lower bounds; }B \leq 0.88\ \text{is from}\ \blkref{sine_integral_constant_numerical_bound}\bigr)\\
&\leq\max\left\{0.0130+0.88,\ 1.6203\right\}
&&\bigl(\because\ \text{arithmetic operations on rational numbers}\bigr)\\
&\leq1.621
&&\bigl(\because\ \text{comparison of rational numbers}\bigr).
\end{aligned}`),
      paragraph([
        "Step 5 (estimate of ",
        math(String.raw`T`),
        "). The 3/2 power is the one of ",
        ref("def_three_halves_power"),
        ". We use the ",
        math(String.raw`r, t`),
        " of Step 3. ",
        math(String.raw`S^{3/2} = S\,r = r^3`),
        " (",
        ref("def_three_halves_power"),
        " and ",
        math(String.raw`r^2 = S`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{\cosh\gamma}{\sinh^3\gamma}
&= \frac{1+2S}{(2rt)^3}
&& (\because\ \blkref{gamma_derivatives_in_kappa}\text{ and }\sinh\gamma = 2rt) \\
&= \frac{1+2S}{8\,r^3t^3}
&& (\because\ \text{power of a product}) \\
&\leq \frac{2(1+S)}{8\,r^3t^3}
&& (\because\ 1+2S\leq2+2S,\ 8r^3t^3>0) \\
&= \frac{2t^2}{8\,r^3t^3}
&& (\because\ t^2 = 1+S) \\
&= \frac{1}{4\,r^3t}
&& (\because\ \mathbb R\text{: arithmetic operations}) \\
&\leq \frac{1}{4\,r^3}
&& (\because\ t\geq1,\ r>0) \\
&= \frac{1}{4\,S^{3/2}}
&& (\because\ S^{3/2} = r^3).
\end{aligned}`,
      ),
      paragraph([
        "Also, the value in the second line is positive since ",
        math(String.raw`1+2S > 0`),
        " and ",
        math(String.raw`8r^3t^3 > 0`),
        ", and together with ",
        math(String.raw`\sinh^2\kappa \geq 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
T
&=\int_0^{\pi}\frac{\sinh^2\kappa\,\cosh\gamma}{\sinh^3\gamma}\,d\theta
&& (\because\ T\text{: definition})\\
&\geq\int_0^{\pi}0\,d\theta
&& (\because\ \text{the integrand}\geq0\text{, and monotonicity of the integral (R3)})\\
&=0
&& (\because\ \text{the integral of a constant function (R4)}).
\end{aligned}`),
      paragraph([
        "By ",
        ref("sine_half_angle_linear_bounds"),
        ", ",
        math(String.raw`\sin\!\left(\tfrac\theta2\right) \geq c_0\tfrac\theta2 \geq 0`),
        ", so squaring both sides gives ",
        math(String.raw`S \geq w := \delta^2 + \dfrac{c_0^2\theta^2}{4} \geq \delta^2 > 0`),
        ". From ",
        math(String.raw`\sqrt{w}^{(\mathbb{R}_{\ge 0})} \leq r`),
        " (otherwise, since both sides are at least 0, ",
        math(String.raw`w > r^2 = S`),
        ", a contradiction), we get ",
        math(String.raw`w^{3/2} = w\sqrt{w}^{(\mathbb{R}_{\ge 0})} \leq S\,r = S^{3/2}`),
        ", and hence ",
        math(String.raw`\dfrac{1}{S^{3/2}} \leq \dfrac{1}{w^{3/2}}`),
        ". By (R3) and ",
        ref("three_halves_power_integral_bound"),
        " (",
        math(String.raw`a = c_0`),
        "),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
T
&= \int_0^{\pi}\sinh^2\kappa\cdot\frac{\cosh\gamma}{\sinh^3\gamma}\,d\theta
&& (\because T\text{: definition}) \\
&\leq \int_0^{\pi}\sinh^2\kappa\cdot\frac{1}{4S^{3/2}}\,d\theta
&& (\because \text{the preceding pointwise estimate multiplied by }\sinh^2\kappa\geq0\text{, and monotonicity in (R3)}) \\
&= \frac{\sinh^2\kappa}{4}\int_0^{\pi}\frac{d\theta}{S^{3/2}}
&& (\because \text{linearity in (R3)}) \\
&\leq \frac{\sinh^2\kappa}{4}\int_0^{\pi}\frac{d\theta}{\left(\delta^2+\frac{c_0^2\theta^2}{4}\right)^{3/2}}
&& (\because \tfrac{1}{S^{3/2}}\leq\tfrac{1}{w^{3/2}}\text{ and monotonicity in (R3)}) \\
&\leq \frac{\sinh^2\kappa}{4}\cdot\frac{2}{c_0\delta^2}
&& (\because \blkref{three_halves_power_integral_bound}) \\
&= \frac{4\delta^2\cosh^2\!\left(\frac{\kappa}{2}\right)}{4}\cdot\frac{2}{c_0\delta^2}
&& (\because \blkref{sinh_double_angle_formula}:\ \sinh\kappa=2\delta\cosh(\tfrac\kappa2)) \\
&= \frac{2\cosh^2\!\left(\frac{\kappa}{2}\right)}{c_0}
&& (\because \delta>0\text{ and }\mathbb R\text{: arithmetic operations}) \\
&\leq \frac{2\cdot 1.0315^2}{0.5887}
&& (\because \kappa \leq \tfrac12,\ \cosh(\tfrac\kappa2)\leq\cosh\tfrac14\leq1.0315\ (\blkref{cosh_monotone_on_nonnegative}),\ \blkref{sine_bound_constant_numerical_bounds}:c_0\geq0.5887) \\
&\leq 3.615
&& (\because \text{comparison of rational numbers})
\end{aligned}`,
      ),
      paragraph([
        "Step 6 (rewriting ",
        math(String.raw`\log\frac{\pi}{\delta}`),
        " in terms of ",
        math(String.raw`\log\frac1\kappa`),
        "). Applying ",
        ref("sinh_at_least_argument"),
        " and ", ref("sinh_at_most_argument_times_cosh"), " to ",
        math(String.raw`\tfrac\kappa2 \in \mathbb{R}_{\geq 0}`),
        " gives ",
        math(String.raw`\tfrac\kappa2 \leq \delta \leq \tfrac\kappa2\cosh\tfrac\kappa2`),
        ". We use, in this order, the order of reciprocals of positive numbers and the monotonicity of the logarithm.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{2}{\cosh\!\left(\frac{\kappa}{2}\right)}
&\leq\frac{\kappa}{\delta}
&& (\because\ \delta\leq\frac\kappa2\cosh\!\left(\frac\kappa2\right),\ \kappa,\delta>0)\\
&\leq 2
&& (\because\ \frac\kappa2\leq\delta),\\[2pt]
-\log\cosh\!\left(\frac{\kappa}{2}\right)
&=\log\frac{2}{\cosh\!\left(\frac{\kappa}{2}\right)}-\log 2
&& (\because\ \blkref{real_log_of_product})\\
&\leq\log\frac{\kappa}{\delta}-\log 2
&& (\because\ \text{the left inequality of the preceding estimate, and }\blkref{real_log_strictly_increasing})\\
&\leq\log 2-\log 2
&& (\because\ \text{the right inequality of the preceding estimate, and }\blkref{real_log_strictly_increasing})\\
&=0
&& (\because\ \mathbb R\text{: arithmetic operations}).
\end{aligned}`,
      ),
      paragraph([
        "Set ",
        math(String.raw`\rho := \log\frac{\kappa}{\delta} - \log 2`),
        ". Using the preceding estimate and ", ref("cosh_monotone_on_nonnegative"),
        ", we get",
      ]),
      displayMath(String.raw`\cosh\!\left(\frac\kappa2\right)\leq\cosh\tfrac14
\quad(\because\ 0<\kappa\leq\tfrac12\text{ and }\blkref{cosh_monotone_on_nonnegative}).`),
      displayMath(String.raw`\begin{aligned}
\log\frac{\pi}{\delta}
&=\log\frac1\kappa+\log\pi+\log\frac\kappa\delta
&& (\because\ \blkref{real_log_of_product}\ \text{and the Preparation's}\ 0<\pi)\\
&=\log\frac1\kappa+\log(2\pi)+\left(\log\frac\kappa\delta-\log2\right)
&& (\because\ \blkref{real_log_of_product}\ \text{and the Preparation's}\ 0<2\pi)\\
&=\log\frac1\kappa+\log(2\pi)+\rho
&& (\because\ \rho\text{: definition}),\\[2pt]
|\rho|
&\leq\log\cosh\!\left(\frac\kappa2\right)
&& (\because\ -\log\cosh\!\left(\frac\kappa2\right)\leq\rho\leq0)\\
&\leq\log\cosh\tfrac14
&& (\because\ \text{the preceding estimate, and }\blkref{real_log_strictly_increasing})\\
&\leq0.0310
&& (\because\ \text{the numerical estimate }\log\cosh\tfrac14\leq0.0310).
\end{aligned}`),
      paragraph(["Hence"]),
      displayMath(
        String.raw`\begin{aligned}
\cosh\kappa\,\log\frac{\pi}{\delta} - \log\frac{1}{\kappa}
&= \cosh\kappa\left(\log\frac1\kappa+\log(2\pi)+\rho\right) - \log\frac{1}{\kappa}
&& (\because\ \text{the preceding expression for }\log\tfrac\pi\delta\text{})\\
&= \left(\cosh\kappa - 1\right)\log\frac{1}{\kappa}
 + \cosh\kappa\left(\log(2\pi) + \rho\right)
&& (\because\ \mathbb R\text{: distributivity}).
\end{aligned}`,
      ),
      paragraph(["For the first term on the right-hand side, by ", ref("cosh_half_angle_formula"), " and ", ref("sinh_at_most_argument_times_cosh"), ","]),
      displayMath(String.raw`\begin{aligned}
\cosh\kappa-1
&=2\sinh^2\!\left(\frac\kappa2\right)
&&\bigl(\because\ \blkref{cosh_half_angle_formula}\bigr)\\
&\leq2\left(\frac\kappa2\cosh\frac\kappa2\right)^2
&&\bigl(\because\ \blkref{sinh_at_most_argument_times_cosh}\text{ applied to }\tfrac\kappa2\text{; both sides are at least }0\text{, so squaring preserves the direction}\bigr)\\
&\leq2\left(\frac\kappa2\cosh\frac14\right)^2
&&\bigl(\because\ \blkref{cosh_monotone_on_nonnegative}\text{ and }0<\kappa\leq\tfrac12\bigr)\\
&\leq0.532\,\kappa^2
&&\bigl(\because\ \cosh\tfrac14\text{: numerical upper bound}\bigr).
\end{aligned}`),
      paragraph([
        "Next, set ",
        math(String.raw`F(s) := -s^2\log s`),
        " (",
        math(String.raw`s \in [\kappa, \tfrac12]`),
        "). By the rules for derivatives in ",
        ref("remark_real_analysis_facts_R3_R4"),
        " (products, the identity function, ",
        math(String.raw`\log'(x) = 1/x`),
        "), ",
        math(String.raw`F`),
        " is differentiable with ",
        math(String.raw`F'(s) = -2s\log s - s^2\cdot\tfrac1s = s\left(-2\log s - 1\right)`),
        ". ",
        math(String.raw`F'`),
        " is also differentiable by the same rules, so it is continuous by \"differentiable functions are continuous\". If ",
        math(String.raw`0 < s \leq \tfrac12`),
        ", then by ",
        ref("real_log_strictly_increasing"),
        " and ",
        ref("real_log_of_product"),
        " (",
        math(String.raw`\log\tfrac12 + \log 2 = \log 1 = 0`),
        "), ",
        math(String.raw`\log s \leq \log\tfrac12 = -\log 2 \leq -0.6931`),
        ", hence ",
        math(String.raw`-2\log s - 1 \geq 0.3862 > 0`),
        " and ",
        math(String.raw`F'(s) > 0`),
        ". Also ",
        math(String.raw`\log\tfrac1\kappa = -\log\kappa`),
        " (",
        ref("real_log_of_product"),
        " applied to ",
        math(String.raw`\kappa\cdot\tfrac1\kappa = 1`),
        "), so ",
        math(String.raw`\kappa^2\log\tfrac1\kappa = F(\kappa)`),
        ". By ",
        math(String.raw`\tfrac1\kappa \geq 2 > 1`),
        " and ",
        ref("real_log_strictly_increasing"),
        ", ",
        math(String.raw`\log\tfrac1\kappa > \log 1 = 0`),
        " (",
        math(String.raw`\log 1 = 0`),
        " is from the paragraph on numerical estimates), and by ",
        ref("cosh_at_least_one"),
        ", ",
        math(String.raw`\cosh\kappa - 1 \geq 0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\kappa^2\log\frac1\kappa
&=F(\kappa)
&&\bigl(\because\ \text{the preceding equation}\bigr)\\
&=F\!\left(\tfrac12\right)-\int_\kappa^{1/2}F'(s)\,ds
&&\bigl(\because\ \text{(R4) applied to }F\text{}\bigr)\\
&\leq F\!\left(\tfrac12\right)-\int_\kappa^{1/2}0\,ds
&&\bigl(\because\ F'\geq0\text{, and monotonicity of the integral (R3)}\bigr)\\
&=F\!\left(\tfrac12\right)
&&\bigl(\because\ \text{(R4) applied to the constant function }0\text{}\bigr)\\
&=\tfrac14\log2
&&\bigl(\because\ F\text{: definition, and }-\log\tfrac12=\log2\bigr)\\
&\leq0.1733
&&\bigl(\because\ \log2\leq0.6932\bigr).
\end{aligned}`),
      paragraph(["Using this,"]),
      displayMath(String.raw`\begin{aligned}
0&\leq(\cosh\kappa-1)\log\frac1\kappa
&&\bigl(\because\ \cosh\kappa-1\geq0,\ \log\tfrac1\kappa>0\bigr)\\
&\leq0.532\,\kappa^2\log\frac1\kappa
&&\bigl(\because\ \text{the preceding upper bound on }\cosh\kappa-1\text{, and }\log\tfrac1\kappa>0\bigr)\\
&\leq0.532\cdot0.1733
&&\bigl(\because\ \kappa^2\log(1/\kappa)\leq0.1733\bigr)\\
&\leq0.093
&&\bigl(\because\ \text{comparison of rational numbers}\bigr).
\end{aligned}`),
      paragraph([
        "For the second term, by ",
        math(String.raw`\cosh\kappa \leq \cosh\tfrac12 \leq 1.1277`),
        " (",
        ref("cosh_monotone_on_nonnegative"),
        ") and ",
        math(String.raw`\log(2\pi) \leq 1.8380`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\left|\cosh\kappa\left(\log(2\pi)+\rho\right)\right|
&\leq\cosh\kappa\left(\left|\log(2\pi)\right|+|\rho|\right)
&&\bigl(\because\ \cosh\kappa>0\text{ and the triangle inequality}\bigr)\\
&\leq1.1277\left(1.8380+0.0310\right)
&&\bigl(\because\ 0<\log(2\pi)\leq1.8380,\ \cosh\kappa\leq1.1277,\ |\rho|\leq0.0310\bigr)\\
&\leq2.108
&&\bigl(\because\ \text{comparison of rational numbers}\bigr).
\end{aligned}`),
      paragraph(["Combining the above,"]),
      displayMath(
        String.raw`\begin{aligned}
\left|\cosh\kappa\,\log\frac{\pi}{\delta} - \log\frac{1}{\kappa}\right|
&\leq 0.093+2.108
&&\bigl(\because\ \text{the preceding upper bounds on the two terms, and the triangle inequality}\bigr)\\
&=2.201
&&\bigl(\because\ \text{addition of rational numbers}\bigr).
\end{aligned}`,
      ),
      paragraph(["Step 7 (combining). By Steps 2 to 6,"]),
      displayMath(
        String.raw`\begin{aligned}
2\pi\,G''(\kappa)
&= \frac{\cosh\kappa}{2}J - T
&&\bigl(\because\ \text{Step 2 and Step 3}\bigr) \\
&= \frac{\cosh\kappa}{2}\left(2\log\frac{\pi}{\delta} + R\right) - T
&&\bigl(\because\ \text{the expression for }J\text{ in Step 4}\bigr) \\
&= \cosh\kappa\,\log\frac{\pi}{\delta} + \frac{\cosh\kappa}{2}R - T
&&\bigl(\because\ \mathbb R\text{: distributivity}\bigr)
\end{aligned}`,
      ),
      paragraph(["Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\left|2\pi\,G''(\kappa) - \log\frac{1}{\kappa}\right|
&\leq \left|\cosh\kappa\,\log\frac{\pi}{\delta} - \log\frac{1}{\kappa}\right|
 + \frac{\cosh\kappa}{2}|R| + |T|
&&\bigl(\because\ \text{the preceding expression for }G''\text{, and the triangle inequality}\bigr) \\
&\leq 2.201 + \frac{1.1277}{2}\cdot 1.621 + 3.615
&&\bigl(\because\ \text{the upper bounds of Step 4, Step 5 (}T\geq0\text{ gives }|T|=T\text{), and Step 6}\bigr) \\
&\leq 2.201 + 0.915 + 3.615
&&\bigl(\because\ \tfrac{1.1277}{2}\cdot1.621\leq0.915\bigr) \\
&= 6.731
&&\bigl(\because\ \text{addition of rational numbers}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Dividing by ",
        math(String.raw`2\pi \geq 6.2831`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|G''(\kappa)-\frac{1}{2\pi}\log\frac{1}{\kappa}\right|
&=\frac{1}{2\pi}\left|2\pi G''(\kappa)-\log\frac{1}{\kappa}\right|
&&\bigl(\because\ \text{the Preparation's}\ 0<2\pi\ \text{and}\ 0<\tfrac{1}{2\pi}\bigr)\\
&\leq\frac{6.731}{2\pi}
&&\bigl(\because\ \text{the preceding combined estimate}\bigr)\\
&\leq\frac{6.731}{6.2831}
&&\bigl(\because\ 2\pi\geq6.2831\bigr)\\
&\leq1.08
&&\bigl(\because\ \text{comparison of rational numbers}\bigr)\\
&\leq\frac65
&&\bigl(\because\ \text{comparison of rational numbers}\bigr).
\end{aligned}`,
      ),
      paragraph(["From the above estimate and ", math(String.raw`\log(1/|\kappa|)\to+\infty`), " (", math(String.raw`\kappa\to0`), "),"]),
      displayMath(String.raw`\begin{aligned}
G''(\kappa)
&\geq\frac{1}{2\pi}\log\frac{1}{|\kappa|}-\frac65
&&\bigl(\because\ \text{the preceding estimate of the absolute value}\bigr),\\
\frac{1}{2\pi}\log\frac{1}{|\kappa|}-\frac65
&\longrightarrow+\infty
&&\bigl(\because\ \log(1/|\kappa|)\to+\infty,\ \text{the Preparation's}\ 0<\tfrac{1}{2\pi}\bigr).
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明のゴールラインの確認、二回目）: 準備に、正の数の逆数は正・正の数どうしの積は正（ℝ は順序体 set_and_algebra_notation）を使い、0 < 2π の逆数で 0 < 1/(2π)、0 < π と 0 < 4 の積 0 < 4π の逆数で 0 < 1/(4π) を出す文と、2π ≥ 6.2831 と 6.2831 > 1 から 2π > 1 を出す文を置き、Step 1 の |G'| の鎖の 2 行、Step 6 の log(π/δ) の鎖の 2 行（real_log_of_product の引数の正）、Step 7 の 1/(2π) を外へ出す行と極限の行の根拠をその参照にした。値と主張は不変。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 準備に pi_is_positive の 0 < π と 0 < 2（ℝ は順序体で、正の数どうしの積は正）から 0 < 2π を出す文を置き、根拠「2π > 0」の 2 か所をその参照にした。値と主張は不変。",
        "定数 6/5 は最適化していない（証明中の各段の評価をそのまま足した結果 1.08 以下）。数値では実際の |G'' - (1/2π)log(1/|κ|)| の上限は 0.13 程度である（sagemath/check/055_claim_critical_point/check_04）。",
        "2026-11-05（全証明の SageMath 検算）: 平方根を √·^(ℝ≥0) の記法にそろえ、Step 3 で r := √S、t := √(1+S) と置いて r > 0・t ≥ 1 を示し、sinh γ = 2rt（sinh_double_angle_formula と gamma_derivatives_in_kappa (1)）で書き直した（以前の Step 4 は 1/√(S(1+S)) = (1/√S)(1/√(1+S)) を「ℝ の四則」としていた）。Step 4 の各点評価を r, t の鎖に、Step 5 の (S(1+S))^{3/2} = S^{3/2}(1+S)^{3/2}（本文に無い冪法則）を r³t³ の鎖にし、w^{3/2} ≤ S^{3/2} の理由を書いた。T ≥ 0 を示していなかった（Step 7 で |T| ≤ 3.615 に使う）ので足した。Step 6 の κ² log(1/κ) の単調増加は導関数の正から言っており平均値の定理（remark_real_analysis_escape_chapter_E が使わないとした道具）に当たるので、F(s) := −s² log s に (R4)・(R3) を当てる鎖にした。初等関数の値の数値の評価（sinh(1/4)・cosh(1/4)・log cosh(1/4)・cosh(1/2)・log 2・log(2π) の上界）を remark_real_analysis_escape_chapter_E が持ち込むものとして明記し（π ≤ 3.1416・2π ≥ 6.2831 は remark_real_analysis_facts_R3_R4 の π の評価から、log(2π) > 0 は対数の単調性から導いた）、Step 4 の r ≤ cosh(κ/2) と sin²(θ/2) ≤ 1 を根拠付きの準備にし、Step 5・6 の複数の根拠を 1 行で使っていた行を割り、F' の連続性・log(1/κ) > 0・cosh κ ≥ 1 の根拠を書き、cosh の単調性・対数の積の法則・対数の単調性をラベルで引いた。主張と定数は不変。検算は sagemath/check/second_derivative_log_divergence/。",
      ],
    },
  },
  {
    id: "critical_012_theorem_specific_heat_log_divergence",
    kind: "theorem",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/020_critical_point.ts", ordinal: 14 },
    title: { tex: String.raw`\left|\frac{d^2f}{dK^2} - \frac{8}{\pi}\log\frac{1}{|\kappa(K)|}\right| \leq 45` },
    labels: ["specific_heat_log_divergence"],
    lean: ["Ising2D.specific_heat_log_divergence", "Ising2D.abs_fSecond_sub_le", "Ising2D.specific_heat_log_divergence_dist"],
    statement: [
      paragraph([
        "Write the free energy of ",
        ref("onsager_exact_solution"),
        ", in the isotropic case ",
        math(String.raw`K_1 = K_2 = K \in \mathbb{R}_{>0}`),
        ", as",
      ]),
      displayMath(
        String.raw`f(K) := \frac{1}{2}\log\left(2\sinh 2K\right) + G\!\left(\kappa(K)\right)`,
      ),
      paragraph([
        "(the ",
        math(String.raw`G`),
        " of ",
        ref("def_integral_of_gamma_G"),
        " and the ",
        math(String.raw`\kappa(K)`),
        " of ",
        ref("kappa_of_K_basic"),
        "). Then for ",
        math(String.raw`K`),
        " with ",
        math(String.raw`0 < |K-K_c| \leq \tfrac{1}{10}`),
        ", ",
        math(String.raw`f`),
        " is twice differentiable, and",
      ]),
      displayMath(
        String.raw`\left|\frac{d^2f}{dK^2}(K) - \frac{8}{\pi}\log\frac{1}{\left|\kappa(K)\right|}\right| \ \leq\ 45`,
      ),
      paragraph([
        "holds. Moreover, by ",
        ref("kappa_of_K_basic"),
        " (5), ",
        math(String.raw`3.53|K-K_c| \leq |\kappa(K)| \leq 4.72|K-K_c|`),
        ", so",
      ]),
      displayMath(
        String.raw`\left|\frac{d^2f}{dK^2}(K) - \frac{8}{\pi}\log\frac{1}{\left|K-K_c\right|}\right| \ \leq\ 49`,
      ),
      paragraph([
        "also holds. In particular,",
      ]),
      displayMath(
        String.raw`\frac{8}{\pi}\log\frac{1}{\left|K-K_c\right|} - 49
\ \leq\ \frac{d^2f}{dK^2}(K)
\ \leq\ \frac{8}{\pi}\log\frac{1}{\left|K-K_c\right|} + 49`,
      ),
      paragraph([
        "and **at the critical point, as ",
        math(String.raw`K \to K_c`),
        " (",
        math(String.raw`\sinh 2K_1\sinh 2K_2 = 1`),
        ", ",
        ref("critical_point_iff_kappa_zero"),
        "), the divergence ",
        math(String.raw`\dfrac{d^2f}{dK^2} \to +\infty`),
        " occurs as a logarithmic divergence with coefficient ",
        math(String.raw`\dfrac{8}{\pi}`),
        "**:",
      ]),
      displayMath(
        String.raw`\lim_{K\to K_c}\ \frac{\dfrac{d^2f}{dK^2}(K)}{\log\dfrac{1}{\left|K-K_c\right|}} = \frac{8}{\pi}`,
      ),
    ],
    proof: [
      paragraph([
        "Step 1 (",
        math(String.raw`f`),
        " can be written in the form of the claim). The free energy of ",
        ref("onsager_exact_solution"),
        " is ",
        math(String.raw`\frac12\log(2\sinh 2K_2) + \frac1{4\pi}\int_0^{2\pi}\gamma(\theta)\,d\theta`),
        ", and when ",
        math(String.raw`K_1=K_2=K`),
        ", by ",
        ref("isotropic_gamma_in_kappa"),
        ", ",
        math(String.raw`\gamma(\theta) = \gamma(\theta,\kappa(K))`),
        " (the notation of ",
        ref("def_S_and_gamma_of_theta_kappa"),
        "), so the integral term equals ",
        math(String.raw`G(\kappa(K))`),
        ".",
      ]),
      paragraph([
        "Step 2 (second derivative of the first term). By ",
        math(String.raw`K > 0`),
        " and (3) of ",
        ref("cosh_sinh_basic_properties"),
        ", ",
        math(String.raw`\sinh 2K > 0`),
        ", so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{d}{dK}\left(\frac12\log\left(2\sinh 2K\right)\right)
&= \frac12\cdot\frac{2\cosh 2K}{\sinh 2K}
   \quad (\because \log \text{: derivative, and } (\sinh)'=\cosh) \\
&= \frac{\cosh 2K}{\sinh 2K}
   \quad (\because \mathbb R\text{: arithmetic operations}) \\
\frac{d^2}{dK^2}\left(\frac12\log\left(2\sinh 2K\right)\right)
&= \frac{2\sinh 2K\cdot\sinh 2K - \cosh 2K\cdot 2\cosh 2K}{\sinh^2 2K}
   \quad (\because \text{the derivative of a quotient}) \\
&= \frac{2\left(\sinh^2 2K - \cosh^2 2K\right)}{\sinh^2 2K}
   \quad (\because \mathbb R\text{: distributivity}) \\
&= -\frac{2}{\sinh^2 2K}
   \quad (\because \blkref{cosh_sinh_basic_properties}\text{ (2)})
\end{aligned}`,
      ),
      paragraph([
        "By ",
        math(String.raw`\sinh 2K \geq 0.7353`),
        " of ",
        ref("kappa_of_K_basic"),
        " (4),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|\frac{d^2}{dK^2}\left(\frac12\log\left(2\sinh 2K\right)\right)\right|
&=\left|-\frac{2}{\sinh^2 2K}\right|
   \quad (\because \text{the preceding equality for the second derivative}) \\
&=\frac{2}{\sinh^2 2K}
   \quad (\because \sinh 2K>0) \\
&\leq\frac{2}{0.7353^2}
   \quad (\because \sinh 2K\geq 0.7353\text{ and the monotonicity of reciprocals of positive numbers}) \\
&\leq 3.70
   \quad (\because \mathbb R\text{: computation with rational numbers})
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (second derivative of the second term). When ",
        math(String.raw`0<|K-K_c|\leq\tfrac1{10}`),
        ", by ",
        ref("kappa_of_K_basic"),
        " (2)(5), ",
        math(String.raw`0 < |\kappa(K)| \leq 0.472 \leq \tfrac12`),
        ", so ",
        ref("second_derivative_log_divergence"),
        " applies. By the chain rule,",
      ]),
      displayMath(
        String.raw`\frac{d^2}{dK^2}G\!\left(\kappa(K)\right)
= G''\!\left(\kappa(K)\right)\kappa'(K)^2 + G'\!\left(\kappa(K)\right)\kappa''(K)
\qquad(\because\ \text{the chain rule, applied twice})`,
      ),
      paragraph([
        "For the second term, by ",
        math(String.raw`|G'| \leq \tfrac12`),
        " of ",
        ref("second_derivative_log_divergence"),
        " and ",
        math(String.raw`|\kappa''| \leq 9.19`),
        " of ",
        ref("kappa_of_K_basic"),
        " (4),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|G'\!\left(\kappa(K)\right)\kappa''(K)\right|
&=\left|G'\!\left(\kappa(K)\right)\right|\left|\kappa''(K)\right|
   \qquad(\because\ \text{the absolute value of a product})\\
&\leq\frac12\cdot9.19
   \qquad(\because\ \text{second\_derivative\_log\_divergence and kappa\_of\_K\_basic (4)})\\
&\leq4.60
   \qquad(\because\ \mathbb R\text{: computation with rational numbers}).
\end{aligned}`,
      ),
      paragraph([
        "Step 4 (error from replacing ",
        math(String.raw`\kappa'^2`),
        " by ",
        math(String.raw`16`),
        "). By ",
        math(String.raw`\left|\kappa'(K)^2-16\right| \leq 24.7|\kappa|`),
        " of ",
        ref("kappa_of_K_basic"),
        " (5) and ",
        ref("second_derivative_log_divergence"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|\left(\kappa'(K)^2 - 16\right)G''\!\left(\kappa\right)\right|
&\leq 24.7\,|\kappa|\left(\frac{1}{2\pi}\log\frac{1}{|\kappa|} + \frac65\right)
   \quad (\because \blkref{kappa_of_K_basic}\text{ (5) and }\blkref{second_derivative_log_divergence}) \\
&= 24.7\left(\frac{1}{2\pi}\,|\kappa|\log\frac{1}{|\kappa|} + \frac65|\kappa|\right)
   \quad (\because \mathbb R\text{: distributivity}) \\
&\leq 24.7\left(\frac{1}{2\pi}\cdot\frac1e + \frac65\cdot 0.472\right)
   \quad (\because |\kappa| \leq 0.472\text{ and, as shown below, } |\kappa|\log\tfrac1{|\kappa|}\leq \tfrac1e) \\
&\leq 24.7\left(0.0586 + 0.5664\right)
   \quad (\because \mathbb R\text{: estimates with rational numbers}) \\
&\leq 15.44
   \quad (\because \mathbb R\text{: computation with rational numbers})
\end{aligned}`,
      ),
      paragraph([
        "Here, ",
        math(String.raw`x\log\frac1x`),
        " attains on ",
        math(String.raw`(0,1]`),
        " its maximum value ",
        math(String.raw`\tfrac1e`),
        " at ",
        math(String.raw`x = \tfrac1e`),
        " (from the sign of the derivative ",
        math(String.raw`\log\frac1x - 1`),
        "; the sign is determined by ",
        ref("real_exp_positive"),
        " and ",
        ref("real_log_strictly_increasing"),
        ").",
      ]),
      paragraph([
        "Step 5 (main term). By ",
        ref("second_derivative_log_divergence"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|16\,G''(\kappa) - \frac{8}{\pi}\log\frac{1}{|\kappa|}\right|
&=16\left|G''(\kappa) - \frac{1}{2\pi}\log\frac{1}{|\kappa|}\right|
&&\bigl(\because\ \mathbb R\text{: distributivity, and the absolute value of a product}\bigr)\\
&\leq16\cdot\frac65
&&\bigl(\because\ \blkref{second_derivative_log_divergence}\bigr)\\
&=19.2
&&\bigl(\because\ \mathbb R\text{: computation with rational numbers}\bigr).
\end{aligned}`,
      ),
      paragraph(["Step 6 (combining). By Steps 2 to 5 and the triangle inequality,"]),
      displayMath(
        String.raw`\begin{aligned}
\left|\frac{d^2f}{dK^2} - \frac{8}{\pi}\log\frac{1}{|\kappa|}\right|
&=\left|\frac{d^2}{dK^2}\left(\tfrac12\log(2\sinh 2K)\right)
 +G'\kappa''+(\kappa'^2-16)G''+16G''-\frac{8}{\pi}\log\frac{1}{|\kappa|}\right|
&&\bigl(\because\ \text{the expression of Step 1, the chain rule in Step 3, and distributivity}\bigr)\\
&\leq \left|\frac{d^2}{dK^2}\left(\tfrac12\log(2\sinh 2K)\right)\right|
 + \left|G'\kappa''\right|
 + \left|\left(\kappa'^2-16\right)G''\right|
 + \left|16G'' - \frac{8}{\pi}\log\frac{1}{|\kappa|}\right|
&&\bigl(\because\ \mathbb R\text{: triangle inequality}\bigr)\\
&\leq 3.70 + 4.60 + 15.44 + 19.2
&&\bigl(\because\ \text{the estimates of Step 2, Step 3, Step 4, and Step 5}\bigr)\\
&= 42.94
&&\bigl(\because\ \mathbb R\text{: computation with rational numbers}\bigr)\\
&\leq 45
&&\bigl(\because\ \mathbb R\text{: order of rational numbers}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 7 (expression in terms of ",
        math(String.raw`|K-K_c|`),
        "). By ",
        ref("kappa_of_K_basic"),
        " (5), ",
        math(String.raw`3.53 \leq \dfrac{|\kappa|}{|K-K_c|} \leq 4.72`),
        ", so by the monotonicity of ",
        math(String.raw`\log`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|\log\frac{1}{|\kappa|} - \log\frac{1}{|K-K_c|}\right|
&= \left|\log\frac{|K-K_c|}{|\kappa|}\right|
&&\bigl(\because\ \log A-\log B=\log(A/B)\bigr)\\
&= \left|\log\frac{|\kappa|}{|K-K_c|}\right|
&&\bigl(\because\ \log(1/r)=-\log r\bigr)\\
&= \log\frac{|\kappa|}{|K-K_c|}
&&\bigl(\because\ 3.53\leq |\kappa|/|K-K_c|\bigr)\\
&\leq \log 4.72
&&\bigl(\because\ \blkref{kappa_of_K_basic}\text{ (5) and the monotonicity of the logarithm}\bigr)\\
&\leq 1.5519
&&\bigl(\because\ \log 4.72\leq1.5519\bigr).
\end{aligned}`,
      ),
      paragraph(["Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\left|\frac{d^2f}{dK^2} - \frac{8}{\pi}\log\frac{1}{|K-K_c|}\right|
&\leq \left|\frac{d^2f}{dK^2} - \frac{8}{\pi}\log\frac{1}{|\kappa|}\right|
+\frac{8}{\pi}\left|\log\frac{1}{|\kappa|}-\log\frac{1}{|K-K_c|}\right|
&&\bigl(\because\ \mathbb R\text{: triangle inequality}\bigr)\\
&\leq 45+\frac{8}{\pi}\cdot1.5519
&&\bigl(\because\ \text{Step 6 and the preceding estimate}\bigr)\\
&\leq 45+3.96
&&\bigl(\because\ 8\cdot1.5519/\pi\leq3.96\bigr)\\
&\leq49
&&\bigl(\because\ \mathbb R\text{: order of rational numbers}\bigr).
\end{aligned}`,
      ),
      paragraph([
        "Step 8 (limit). As ",
        math(String.raw`K \to K_c`),
        ", ",
        math(String.raw`\log\frac{1}{|K-K_c|} \to +\infty`),
        ", so dividing each side of the estimate of Step 7 by ",
        math(String.raw`\log\frac{1}{|K-K_c|} > 0`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&\leq\left|\frac{\dfrac{d^2f}{dK^2}}{\log\dfrac{1}{|K-K_c|}} - \frac{8}{\pi}\right|
&&\bigl(\because\ \text{nonnegativity of the absolute value}\bigr)\\
&\leq\frac{49}{\log\dfrac{1}{|K-K_c|}}
&&\bigl(\because\ \text{the estimate of Step 7 divided by the positive denominator}\bigr),\\
\frac{49}{\log\dfrac{1}{|K-K_c|}}
&\xrightarrow[K\to K_c]{}0
&&\bigl(\because\ \log(1/|K-K_c|)\to+\infty\bigr).
\end{aligned}`,
      ),
      paragraph([
        "(If ",
        math(String.raw`|K-K_c| < \exp(-1)`),
        ", the denominator is positive.) This is the limit in the claim, and it also gives ",
        math(String.raw`\dfrac{d^2f}{dK^2} \to +\infty`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-07（Lean の点検の直し）: Step 4 の x log(1/x) ≤ 1/e の「導関数 log(1/x) − 1 の符号」が実指数関数の正値性と実対数の狭義単調増加を使うのに根拠を書いていなかったので、real_exp_positive と real_log_strictly_increasing を引いた。式と主張は不変。",
        "定数 45 / 49 は最適化していない（証明の各段の評価をそのまま足した結果 42.94 以下）。数値では実際の |f'' − (8/π)log(1/|κ|)| の上限は 1.6 程度である（sagemath/check/055_claim_critical_point/check_05）。",
      ],
    },
  },
  {
    id: "critical_point_claim_sinh_K_c_and_second_derivative_log_divergence",
    kind: "claim",
    standing: "mainTheorem",
    title: {
      tex: String.raw`\sinh 2K_c = 1\text{ and }\left|\frac{d^2f}{dK^2}(K) - \frac{8}{\pi}\log\frac{1}{|K-K_c|}\right| \leq 49`,
    },
    labels: ["critical_point_sinh_K_c_and_second_derivative_log_divergence"],
    lean: ["Ising2D.critical_point_sinh_K_c_and_second_derivative_log_divergence", "Ising2D.Kc_eq_half_log_and_unique", "Ising2D.onsager_exact_solution_end_to_end"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`K \in \mathbb{R}_{>0}`),
        " (because the domain of ",
        ref("def_partition_function_2d_ising"),
        " is ",
        math(String.raw`\mathbb{R}_{>0}\times\mathbb{R}_{>0}`),
        "), write the right-hand side of ",
        ref("c_plus_value_c_sandwich_and_double_limit_of_log_Z"),
        " (3), taken at ",
        math(String.raw`K_1 = K_2 = K`),
        ", as",
      ]),
      displayMath(
        String.raw`f(K) := \frac{1}{2}\log\left(2\sinh 2K\right) + \frac{1}{4\pi}\int_0^{2\pi}\gamma(\theta)\,d\theta`,
      ),
      paragraph([
        "(",
        math(String.raw`\gamma(\theta)`),
        " is the one of ",
        ref("def_gamma_theta"),
        ". ",
        math(String.raw`\log`),
        " is the real logarithm on the positive real numbers, and ",
        math(String.raw`f(K)`),
        " lives in ",
        math(String.raw`\mathbb{R}`),
        "; this is an escape via the real logarithm and the Riemann integral). Then the following hold.",
      ]),
      list([
        [
          "(1) The critical point ",
          math(String.raw`K_c`),
          " of ",
          ref("kappa_of_K_basic"),
          " (defined by ",
          math(String.raw`\sinh 2K_c = 1`),
          ") satisfies ",
          math(String.raw`K_c = \tfrac{1}{2}\log\left(1+\sqrt{2}\right) \in \mathbb{R}_{>0}`),
          " (it lives in ",
          math(String.raw`\mathbb{R}`),
          " because it is a value of the real logarithm; an escape via the real logarithm), and ",
          math(String.raw`K_c`),
          " is the only ",
          math(String.raw`K \in \mathbb{R}_{>0}`),
          " satisfying ",
          math(String.raw`\sinh 2K = 1`),
          ".",
        ],
        [
          "(2) For ",
          math(String.raw`K \in \mathbb{R}_{>0}`),
          " with ",
          math(String.raw`0 < |K-K_c| \leq \tfrac{1}{10}`),
          ", ",
          math(String.raw`f`),
          " is twice differentiable at ",
          math(String.raw`K`),
          ", and ",
          math(String.raw`\displaystyle\left|\frac{d^2f}{dK^2}(K) - \frac{8}{\pi}\log\frac{1}{\left|K-K_c\right|}\right| \leq 49`),
          ".",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "(1) Let ",
        math(String.raw`u \in \mathbb{R}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sinh u = 1
&\iff u = \mathrm{arcsinh}(1)
&&\bigl(\because\ \blkref{sinh_equation_solved_by_arcsinh}\bigr)\\
&\iff u = \log\left(1+\sqrt{1^2+1}\right)
&&\bigl(\because\ \blkref{def_arcsinh}\bigr)\\
&\iff u = \log\left(1+\sqrt{2}\right)
&&\bigl(\because\ \mathbb R\text{: arithmetic operations}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Since the ",
        math(String.raw`K_c`),
        " of ",
        ref("kappa_of_K_basic"),
        " satisfies ",
        math(String.raw`\sinh 2K_c = 1`),
        ", applying this to ",
        math(String.raw`u = 2K_c`),
        " and ",
        math(String.raw`u = 2K`),
        " gives the following.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
K_c
&= \frac{1}{2}\log\left(1+\sqrt{2}\right)
&&\bigl(\because\ \sinh 2K_c = 1\text{ and the preceding equivalence}\bigr)\\
&> \frac{1}{2}\log 1
&&\bigl(\because\ 1+\sqrt2 > 1\text{ and the strict monotonicity of the real logarithm}\bigr)\\
&= 0
&&\bigl(\because\ \log 1 = 0\bigr),\\
\sinh 2K = 1
&\iff 2K = \log\left(1+\sqrt{2}\right)
&&\bigl(\because\ \text{the preceding equivalence}\bigr)\\
&\iff K = K_c
&&\bigl(\because\ K_c = \tfrac12\log(1+\sqrt2)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(2) Let ",
        math(String.raw`\kappa(K)`),
        " be the one of ",
        ref("def_isotropic_kappa_of_K"),
        ", and ",
        math(String.raw`G`),
        " the one of ",
        ref("def_integral_of_gamma_G"),
        ". ",
        math(String.raw`f`),
        " coincides with the ",
        math(String.raw`f`),
        " of ",
        ref("specific_heat_log_divergence"),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
f(K)
&= \frac{1}{2}\log\left(2\sinh 2K\right) + \frac{1}{4\pi}\int_0^{2\pi}\gamma(\theta)\,d\theta
&&\bigl(\because\ f\text{: definition}\bigr)\\
&= \frac{1}{2}\log\left(2\sinh 2K\right) + \frac{1}{4\pi}\int_0^{2\pi}\gamma\!\left(\theta,\kappa(K)\right)d\theta
&&\bigl(\because\ \blkref{isotropic_gamma_in_kappa}\text{ and the notation of }\blkref{def_S_and_gamma_of_theta_kappa}\text{}\bigr)\\
&= \frac{1}{2}\log\left(2\sinh 2K\right) + G\!\left(\kappa(K)\right)
&&\bigl(\because\ \blkref{def_integral_of_gamma_G}\text{: the definition of }G\text{}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "The right-hand side is exactly the definition of the ",
        math(String.raw`f(K)`),
        " of ",
        ref("specific_heat_log_divergence"),
        ". Therefore the second inequality of ",
        ref("specific_heat_log_divergence"),
        " is the inequality of the claim (the same theorem also states that the function is twice differentiable).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-10-31: 章立ての組み直しで、臨界点の章のゴールの式（sinh 2K_c = 1 と |f''(K) − (8/π)log(1/|K−K_c|)| ≤ 49）を一つの主張として立てた。既存の主張 kappa_of_K_basic・specific_heat_log_divergence を並べ、f を M→∞ の極限と閉形式の章のゴールの主張の右辺で書き直しただけで、新しい評価は無い。",
      ],
    },
  },
]);
