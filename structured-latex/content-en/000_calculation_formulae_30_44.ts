import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

export default defineBlocks([
  {
    id: "calculation_formulae_031_definition_abs_arg",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/030_definition_絶対値と偏角_abs_arg.typ", ordinal: 31 },
    title: { text: "Absolute value" },
    labels: ["def_complex_absolute_value"],
    lean: ["Ising2D.complex_norm_mk_eq_sqrt_sq_add_sq"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`z=(x,y)\in\mathbb{C}`),
        " (",
        ref("definition_of_cc"),
        "; ",
        math(String.raw`x,y\in\mathbb{R}`),
        "). Here ",
        math(String.raw`x^2,y^2`),
        " are powers of ",
        ref("def_power_of_real_number"),
        " (with ",
        math(String.raw`m=2`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
x^2+y^2
&\ge 0+y^2
&&(\because\ \text{the square of a real number is nonnegative (}x^2\ge 0\text{), and addition preserves the order})\\
&\ge 0+0
&&(\because\ \text{the square of a real number is nonnegative (}y^2\ge 0\text{), and addition preserves the order})\\
&= 0
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{in the form}\ 0 + p = p\ (p \to 0)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "Hence ",
        math(String.raw`x^2+y^2\in\mathbb{R}_{\ge 0}`),
        ". We define ",
        math(String.raw`|\cdot| : \mathbb{C} \to \mathbb{R}_{\geq 0}`),
        " by",
      ]),
      displayMath(String.raw`|z| := \sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}`),
      paragraph([
        "and call it the absolute value of ",
        math(String.raw`z`),
        ". The right-hand side is the square root of ",
        ref("definition_of_sqrt_r_positive"),
        ".",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-12-13: 代表の指示で実数の cos・sin・π を real_cos_sin_and_pi_used_without_proof の持ち込みにし、偏角と極形式（def_phi_polar・first_and_second_projections・section_of_angle_representation）を参照用ノートへ移したので、絶対値を成分から |z| := √(x²+y²) と定める形にし、x²+y² ≥ 0 の根拠を書いた。偏角は本文のどこも使わないので定めない（「前提、必要のない性質は定義も定理として記述もしない」）。題を「絶対値」にした。",
      ],
    },
  },
  {
    id: "calculation_formulae_031b_claim_abs_basic_properties",
    kind: "claim",
    origin: { path: "structured-latex/content/000_calculation_formulae_30_44.ts", ordinal: 31 },
    title: { text: "Basic properties of the absolute value" },
    labels: ["abs_basic_properties"],
    lean: ["Ising2D.abs_basic_properties_sq", "Ising2D.abs_basic_properties_sqrt_zero_sq_add_zero_sq", "Ising2D.abs_basic_properties_eq_zero_iff", "Ising2D.abs_basic_properties_nonneg_eq_of_sq_eq", "Ising2D.abs_basic_properties_nonneg_le_of_sq_le", "Ising2D.abs_basic_properties_mul", "Ising2D.abs_basic_properties_lagrange_identity", "Ising2D.abs_basic_properties_cauchy_schwarz", "Ising2D.abs_basic_properties_add_le", "Ising2D.abs_basic_properties_ofReal"],
    statement: [
      paragraph([
        ref("def_complex_absolute_value"),
        " defines the absolute value ",
        math(String.raw`|\cdot| : \mathbb{C}\to\mathbb{R}_{\ge 0}`),
        ", and the following hold for it.",
      ]),
      list([
        [
          "(1) For ",
          math(String.raw`z=(x,y)\in\mathbb{C}`),
          ", ",
          math(String.raw`|z|^2=x^2+y^2`),
          ".",
        ],
        [
          "(2) For ",
          math(String.raw`z\in\mathbb{C}`),
          ", ",
          math(String.raw`|z|=0\iff z=0_{\mathbb{C}}`),
          ".",
        ],
        [
          "(3) For ",
          math(String.raw`z_1,z_2\in\mathbb{C}`),
          ", ",
          math(String.raw`|z_1z_2|=|z_1|\,|z_2|`),
          ".",
        ],
        [
          "(4) For ",
          math(String.raw`z_1,z_2\in\mathbb{C}`),
          ", ",
          math(String.raw`|z_1+z_2|\le|z_1|+|z_2|`),
          ".",
        ],
        [
          "(5) For ",
          math(String.raw`x\in\mathbb{R}`),
          ", ",
          math(String.raw`|\iota_{\mathbb{R}\to\mathbb{C}}(x)|=|x|`),
          " (the right-hand side is the absolute value of a real number of ",
          ref("def_real_absolute_value"),
          ").",
        ],
      ]),
      paragraph([
        "Here the addition of ",
        math(String.raw`\mathbb{C}`),
        " is the sum of ",
        ref("definition_of_cc"),
        " (the componentwise sum in ",
        math(String.raw`\mathbf{R}^2`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "We first set up what is used in the proof. Write ",
        math(String.raw`z=(x,y)\in\mathbb{C}`),
        ", ",
        math(String.raw`z_1=(a,b)\in\mathbb{C}`),
        ", and ",
        math(String.raw`z_2=(c,d)\in\mathbb{C}`),
        " (with ",
        math(String.raw`x,y,a,b,c,d\in\mathbb{R}`),
        ").",
      ]),
      paragraph([
        "Rewriting the square root. To distinguish them from the ",
        math(String.raw`x,y`),
        " of this proof, we write the letters ",
        math(String.raw`x,y`),
        " of ",
        ref("definition_of_sqrt_r_positive"),
        " as ",
        math(String.raw`s,u`),
        ". That is, for ",
        math(String.raw`s\in\mathbb{R}_{\ge 0}`),
        ", ",
        math(String.raw`\sqrt{s}^{(\mathbb{R}_{\ge 0})}`),
        " is the unique ",
        math(String.raw`u`),
        " satisfying ",
        math(String.raw`u\ge 0`),
        " and ",
        math(String.raw`u^2=s`),
        ".",
      ]),
      paragraph([
        "Comparison of squares of nonnegative real numbers. For ",
        math(String.raw`u,v\in\mathbb{R}_{\ge 0}`),
        ", if ",
        math(String.raw`u^2\le v^2`),
        ", then ",
        math(String.raw`u\le v`),
        ". We prove the contrapositive. Suppose ",
        math(String.raw`u>v\ (\ge 0)`),
        "; then ",
        math(String.raw`u>0`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
u^2
&= u\cdot u
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to u))\\
&> v\cdot u
&&(\because\ u>v\ \text{and}\ u>0\text{. Multiplying by a positive element preserves the order})\\
&\ge v\cdot v
&&(\because\ u\ge v\ \text{and}\ v\ge 0\text{. Multiplying by a nonnegative element preserves the order})\\
&= v^2
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to v)\ \text{from right to left})
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`u^2>v^2`),
        ". In particular, if ",
        math(String.raw`u,v\ge 0`),
        " and ",
        math(String.raw`u^2=v^2`),
        ", then ",
        math(String.raw`u\le v`),
        " and ",
        math(String.raw`v\le u`),
        ", so ",
        math(String.raw`u=v`),
        ".",
      ]),
      paragraph([
        "Below we prove the 5 claims in order.",
      ]),
      paragraph([
        "(1) Square of the absolute value.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|z|^2
&= \left(\sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}\right)^2
&&(\because\ \blkref{def_complex_absolute_value})\\
&= x^2+y^2
&&(\because\ x^2+y^2\ge 0\ \text{(}\blkref{def_complex_absolute_value}\text{), so}\ \blkref{definition_of_sqrt_r_positive}\ \text{gives}\ u^2 = s\ (s \to x^2+y^2,\ u \to \sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}))
\end{aligned}`,
      ),
      paragraph([
        "(2) Equivalence of the absolute value being ",
        math(String.raw`0`),
        " and ",
        math(String.raw`z=0_{\mathbb{C}}`),
        ". We prove the two directions separately.",
      ]),
      paragraph([
        "If ", math(String.raw`|z|=0`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x^2+y^2
&= |z|^2
&&(\because\ \text{the square of the absolute value in (1) shown above})\\
&= 0^2
&&(\because\ \text{assumption}\ |z|=0)\\
&= 0\cdot 0
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to 0))\\
&= 0
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to 0))
\end{aligned}`,
      ),
      paragraph([
        "holds. Using this,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x^2
&= x^2+0
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{in the form}\ p + 0 = p\ (p \to x^2)\ \text{(}\blkref{set_and_algebra_notation}\text{), from right to left}\bigr)\\
&\le x^2+y^2
&&(\because\ \text{the square of a real number is nonnegative (}y^2\ge 0\text{), and addition preserves the order})\\
&= 0
&&(\because\ \text{the chain above})
\end{aligned}`,
      ),
      paragraph([
        "and since the square of a real number is nonnegative, also ",
        math(String.raw`0\le x^2`),
        ", so ",
        math(String.raw`x^2=0`),
        ". Now if ",
        math(String.raw`x\neq 0`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x^2
&= x\cdot x
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to x))\\
&\neq 0
&&(\because\ \blkref{real_product_of_nonzero_is_nonzero}\ (a\to x,\ b\to x))
\end{aligned}`,
      ),
      paragraph([
        "which contradicts ",
        math(String.raw`x^2=0`),
        "; hence ",
        math(String.raw`x=0`),
        ". Exchanging the roles of ",
        math(String.raw`x`),
        " and ",
        math(String.raw`y`),
        " in the same argument (using ",
        math(String.raw`y^2=0+y^2\le x^2+y^2`),
        ") gives ",
        math(String.raw`y=0`),
        ". Therefore ",
        math(String.raw`z=(0,0)=0_{\mathbb{C}}`),
        " (",
        ref("inclusion_rr_to_cc"),
        "). Conversely, if ",
        math(String.raw`z=0_{\mathbb{C}}=(0,0)`),
        " (",
        ref("inclusion_rr_to_cc"),
        "), then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|z|
&= \sqrt{0^2+0^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{def_complex_absolute_value}\ \text{and}\ z=(0,0))\\
&= \sqrt{0\cdot 0+0\cdot 0}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to 0)\ \text{applied at 2 places})\\
&= \sqrt{0+0}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to 0)\ \text{applied at 2 places})\\
&= \sqrt{0}^{(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{in the form}\ 0 + p = p\ (p \to 0)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 0
&&(\because\ \blkref{sqrt_of_real_zero_is_zero})
\end{aligned}`,
      ),
      paragraph([
        "(3) Absolute value of a product.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|z_1z_2|^2
&= \left|(ac-bd,\ ad+bc)\right|^2
&&(\because\ \blkref{definition_of_cc}\ \text{(product)})\\
&= (ac-bd)^2+(ad+bc)^2
&&(\because\ \text{the square of the absolute value shown above})\\
&= (a^2+b^2)(c^2+d^2)
&&(\because\ \blkref{product_of_sums_of_two_squares_identity})\\
&= |z_1|^2|z_2|^2
&&(\because\ \text{the square of the absolute value shown above, applied at 2 places})\\
&= \left(|z_1|\,|z_2|\right)^2
&&(\because\ \mathbb{R}\ \text{satisfies commutativity and associativity of multiplication})
\end{aligned}`,
      ),
      paragraph([
        "Since ", math(String.raw`|z_1z_2|\ge 0`),
        " and ",
        math(String.raw`|z_1|\,|z_2|\ge 0`),
        ", by the comparison of squares of nonnegative real numbers shown above, ",
        math(String.raw`|z_1z_2|=|z_1|\,|z_2|`),
        ".",
      ]),
      paragraph([
        "Lagrange's identity. For ",
        math(String.raw`a,b,c,d\in\mathbb{R}`),
        ", the following holds.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(ac+bd)^2+(ad-bc)^2
&= \left(a^2c^2+2abcd+b^2d^2\right)+\left(a^2d^2-2abcd+b^2c^2\right)
&&(\because\ \mathbb{R}\ \text{satisfies distributivity; applied at 2 places})\\
&= \left(a^2c^2+b^2d^2+a^2d^2+b^2c^2\right)+\left(2abcd+(-2abcd)\right)
&&(\because\ \mathbb{R}\ \text{satisfies commutativity and associativity of addition})\\
&= \left(a^2c^2+b^2d^2+a^2d^2+b^2c^2\right)+0
&&(\because\ -2abcd\ \text{is the additive inverse of}\ 2abcd\ \text{})\\
&= a^2c^2+b^2d^2+a^2d^2+b^2c^2
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{in the form}\ p + 0 = p\ (p \to a^2c^2+b^2d^2+a^2d^2+b^2c^2)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (a^2+b^2)(c^2+d^2)
&&(\because\ \mathbb{R}\ \text{satisfies distributivity})
\end{aligned}`,
      ),
      paragraph([
        "Cauchy--Schwarz inequality (the case of 2 components).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(ac+bd)^2
&\le (ac+bd)^2+(ad-bc)^2
&&(\because\ \mathbb{R}\ \text{has nonnegative squares, and addition preserves the order})\\
&= (a^2+b^2)(c^2+d^2)
&&(\because\ \text{Lagrange's identity shown above})\\
&= |z_1|^2|z_2|^2
&&(\because\ \text{the square of the absolute value shown above, applied at 2 places})\\
&= \left(|z_1|\,|z_2|\right)^2
&&(\because\ \mathbb{R}\ \text{satisfies commutativity and associativity of multiplication})
\end{aligned}`,
      ),
      paragraph([
        "If ", math(String.raw`ac+bd\le 0`),
        ", then ",
        math(String.raw`ac+bd\le 0\le|z_1|\,|z_2|`),
        ". If ",
        math(String.raw`ac+bd>0`),
        ", applying the comparison of squares of nonnegative real numbers shown above to ",
        math(String.raw`u=ac+bd`),
        " and ",
        math(String.raw`v=|z_1|\,|z_2|`),
        " gives ",
        math(String.raw`ac+bd\le|z_1|\,|z_2|`),
        ". In either case,",
      ]),
      displayMath(String.raw`ac+bd\le|z_1|\,|z_2|`),
      paragraph([
        "holds.",
      ]),
      paragraph([
        "(4) Triangle inequality.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|z_1+z_2|^2
&= \left|(a+c,\ b+d)\right|^2
&&(\because\ \blkref{definition_of_cc}\ \text{(sum)})\\
&= (a+c)^2+(b+d)^2
&&(\because\ \text{the square of the absolute value shown above})\\
&= \left(a^2+b^2\right)+\left(c^2+d^2\right)+2(ac+bd)
&&(\because\ \mathbb{R}\ \text{satisfies distributivity, and commutativity and associativity of addition})\\
&= |z_1|^2+|z_2|^2+2(ac+bd)
&&(\because\ \text{the square of the absolute value shown above, applied at 2 places})\\
&\le |z_1|^2+|z_2|^2+2|z_1|\,|z_2|
&&(\because\ \text{the Cauchy--Schwarz inequality shown above with both sides multiplied by }2>0\ (\blkref{real_zero_less_than_two})\text{, and addition preserves the order})\\
&= \left(|z_1|+|z_2|\right)^2
&&(\because\ \mathbb{R}\ \text{satisfies distributivity})
\end{aligned}`,
      ),
      paragraph([
        "Since ", math(String.raw`|z_1+z_2|\ge 0`),
        " and ",
        math(String.raw`|z_1|+|z_2|\ge 0`),
        ", by the comparison of squares of nonnegative real numbers shown above, ",
        math(String.raw`|z_1+z_2|\le|z_1|+|z_2|`),
        ".",
      ]),
      paragraph([
        "(5) Agreement with the absolute value of a real number.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|\iota_{\mathbb{R}\to\mathbb{C}}(x)\right|
&= \left|(x,0)\right|
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= \sqrt{x^2+0^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{def_complex_absolute_value})\\
&= \sqrt{x^2+0\cdot 0}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to 0))\\
&= \sqrt{x^2+0}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to 0))\\
&= \sqrt{x^2}^{(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{in the form}\ p + 0 = p\ (p \to x^2)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "It remains to distinguish cases by the sign of ",
        math(String.raw`x`),
        ". If ",
        math(String.raw`x\ge 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sqrt{x^2}^{(\mathbb{R}_{\ge 0})}
&= x
&&(\because\ x\ge 0\ \text{and}\ x^2=x^2\text{; in }\blkref{definition_of_sqrt_r_positive}\ (s \to x^2)\ \text{the unique element}\ u\ \text{is}\ x\ \text{(uniqueness in }\blkref{sqrt_nonnegative_existence_uniqueness}\text{)})\\
&= |x|
&&(\because\ \blkref{def_real_absolute_value}\ \text{in the case}\ x\ge 0\ \text{, from right to left})
\end{aligned}`,
      ),
      paragraph([
        "and if ",
        math(String.raw`x<0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sqrt{x^2}^{(\mathbb{R}_{\ge 0})}
&= \sqrt{x\cdot x}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to x))\\
&= \sqrt{(-x)\cdot(-x)}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{real_negation_times_negation_is_product}\ (a\to x,\ b\to x)\ \text{from right to left})\\
&= \sqrt{(-x)^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to -x)\ \text{from right to left})\\
&= -x
&&(\because\ x<0\ \text{so}\ -x\ge 0\ \text{and}\ (-x)^2=(-x)^2\text{; in }\blkref{definition_of_sqrt_r_positive}\ (s \to (-x)^2)\ \text{the unique element}\ u\ \text{is}\ -x\ \text{(uniqueness in }\blkref{sqrt_nonnegative_existence_uniqueness}\text{)})\\
&= |x|
&&(\because\ \blkref{def_real_absolute_value}\ \text{in the case}\ x<0\ \text{, from right to left})
\end{aligned}`,
      ),
      paragraph([
        "In either case, ",
        math(String.raw`\left|\iota_{\mathbb{R}\to\mathbb{C}}(x)\right|=|x|`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: (1) の x = 0 の三つの場合の鎖・(4) の Lagrange の恒等式の鎖・(6) の鎖で、名前だけの根拠「ℝ では 0 は和の単位元」だった 5 行を、「0 は ℝ の加法の単位元 形 (代入)（set_and_algebra_notation）」の行にした（0 + p = p の p → y^2 を 2 か所、p → 0、p + 0 = p の p → a^2c^2+b^2d^2+a^2d^2+b^2c^2、p → x^2。形の文字は証明の x, y と衝突しないよう p にした）。式は不変。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: (4) の鎖の (ac−bd)²+(ad+bc)² = (a²+b²)(c²+d²) の行は、multiplicative_group_of_cc の証明の中の段（「積について閉じること」の恒等式）を引いていた。その主張は「ℂ^× は群をなす」だけなので、恒等式を独立した主張 product_of_sums_of_two_squares_identity にし、その参照に替えた（a, b, c, d はこの段の z_1 = (a,b), z_2 = (c,d) の成分で、主張の文字と同じ）。式・鎖の両端・段数は不変。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: (1) の x = 0, y < 0 の鎖の √(y^2) = √((−y)^2) と (6) の x < 0 の鎖の √(x^2) = √((−x)^2) の行の根拠が「ℝ では (−y)^2 = y^2」「(−x)^2 = x^2」の名前だけだったので、それぞれを square_of_real_number_is_product（r → y、r → x）・real_negation_times_negation_is_product（a, b → y、a, b → x を右辺から左辺へ。この回に足した主張）・square_of_real_number_is_product（r → −y、r → −x を右辺から左辺へ）の 3 行に割った。鎖の両端と主張は変えていない。数値検証: sagemath/check/103_abs_basic_properties/check_negation_square_rows.sage。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 非負実数の平方の比較の鎖の両端の u^2 = u·u・v·v = v^2 と、(2) の (√(x^2+y^2))^2 = x^2+y^2 の行の根拠が「平方の定め方」「平方根の定義」の名前だけだったので、square_of_real_number_is_product（r → u、r → v を右辺から左辺へ）と definition_of_sqrt_r_positive の u^2 = s（s → x^2+y^2、u → √(x^2+y^2)。証明の中の x, y と衝突しないよう、(1) の前置きと同じく定義の文字を s, u で書いた）の参照に替えた。式の両端と主張は変えていない。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: (1) の x = 0 の三つの場合の鎖・(3) の |z| = 0 の鎖・(6) の鎖が、0^2 から 0 への行を名前だけの根拠「ℝ では 0 を因子にもつ積は 0」で済ませていた（冪を積に開く段も書かれていなかった）ので、square_of_real_number_is_product（r → 0）の行と real_zero_times_is_zero（x → 0）の行に割った（x = y = 0 の場合はどちらも 2 箇所へ）。鎖の両端と主張は不変。Lean の具体版は無い。数値検証: sagemath/check/103_abs_basic_properties/check_03_zero_square_rows.sage。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: (6) の x ≥ 0 の場合の √(x^2) = x と x < 0 の場合の √((−x)^2) = −x の行の根拠が「平方根の一意性」の名前だけだったので、(1) と同じく definition_of_sqrt_r_positive（(1) と同じ s・u の言い換えを (6) の場合分けの前に置き直し、s → x^2、s → (−x)^2）と sqrt_nonnegative_existence_uniqueness の一意性の参照にした（値は不変）。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: (1) の x = 0, y > 0 の場合の √(y^2) = y と x = 0, y < 0 の場合の √((−y)^2) = −y の行の根拠が「平方根の一意性」の名前だけだったので、definition_of_sqrt_r_positive（直前の段落の s・u で書き、s → y^2、s → (−y)^2）と sqrt_nonnegative_existence_uniqueness の一意性の参照にした（値は不変）。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: (1) の x = 0, y = 0 の場合の鎖の √0 = 0 の行の根拠（0 ≥ 0・0^2 = 0・平方根の一意性を 1 行で使っていた）を sqrt_of_real_zero_is_zero の参照にした（値は不変）。",
        "原文（Typst）に対応ブロックは無い。行列ノルムの劣乗法性（labels: matrix_norm_submultiplicativity）の" +
          "証明が K=CC の場合に必要とする絶対値の性質（成分表示・乗法性・三角不等式）を、" +
          "絶対値の定義（labels: def_complex_absolute_value）の直後にまとめて置いた。",
        "2026-08-09: 証明を「一続きの式変形＋行末の (∵ …)」の形へ書き換えた。" +
          "もっとも大きく直したのは 3 点である。第一に、(1) の残り 3 つの場合は" +
          "「x^2+y^2=y^2 であり y>0 すなわち y>=0 かつ y^2=y^2 であるから」のように" +
          "根拠を日本語の地の文へ並べていたので、場合ごとの鎖へ分け、0 を因子にもつ積が 0 であること・" +
          "0 が和の単位元であること・(-y)^2=y^2 であることをそれぞれ別の段にした。" +
          "第二に、Lagrange の恒等式で 2abcd が消える行を、和の逆元と和の単位元の 2 段へ分けた。" +
          "第三に、Cauchy--Schwarz の不等式は原文が (ad-bc)^2>=0 から結論までを日本語で継いでいたので、" +
          "(ac+bd)^2 から (|z_1||z_2|)^2 までの 1 つの鎖にした。" +
          "(4)(5)(6) の各行に欠けていた根拠（積の可換律・結合律、和が順序を保つこと、包含写像の定め方など）も補った。" +
          "段は増えており、減った段は無い。" +
          "あわせて Step 0〜Step 8 の番号を内容の分かる名前へ改め、証明の中の相互参照" +
          "（「Step 2 より」等）も名前で指すようにした（リポジトリの規約「文書・定理を番号や記号で管理しない」）。" +
          "この生成器は \\blkref を定義していないので、(∵ …) の中には引いたブロックの題を書き、" +
          "式の直後に ref で挙げている。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 式変形の後に置いていた、引いたブロックを挙げる段落を削り、その行の (∵ …) で名前だけで書いていた根拠を \\blkref{<ラベル>} に替えた（docs/context/証明の書き方.md の「根拠は式変形の各行から引く。証明の末尾に参照の一覧を置かない」）。式・鎖の両端・段数は不変。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 上の 2026-08-09 の記録にある「この生成器は \\blkref を定義していない」は当時の状態で、いまとは合わない。いまの生成器は \\blkref を定義しており（tools/build-latex.ts は \\cref に、tools/build-html.ts はブロックへのリンクに展開する）、本文のブロックは式の行の (∵ …) の中から \\blkref で引ける。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 主張の最後の段落の「ℂ の加法は complex_numbers_form_a_field で定めた成分ごとの加法」は、その主張が加法を定めておらず（体であることを示すだけ）、加法を定めているのは definition_of_cc の和（成分ごと）なので、definition_of_cc を引く形に直した。加法そのものは同じなので証明・SageMath・Lean は不変。",
        "2026-12-13: 代表の指示で偏角と極形式を参照用ノートへ移し、def_complex_absolute_value を |z| := √(x²+y²) と成分から定める形にしたので、旧 (1)「|z| = √(x²+y²)」は定義そのものになった。旧 (1) を消して旧 (2)〜(6) を (1)〜(5) に振り直し、証明から pr_1 の well-defined 性と φ_polar の場合分けの段を除き、各項を定義から直接示す形にした。(2) の |z| = 0 ⇒ z = 0_ℂ は multiplicative_group_of_cc の証明の中の段（零でないことと平方和が正であることの同値）を引いていたので、x² ≤ x²+y² = 0 と real_product_of_nonzero_is_nonzero から直接示した。逆向きの √(0²+0²) = 0 は旧 (1) の x = y = 0 の場合の計算を引いていたので、その鎖をここへ置いた。(5) の実数の絶対値の行は def_real_absolute_value を引く形にした。",
      ],
    },
  },
  // The former calculation_formulae_037 (tips for computing arg) is advice on how to proceed with a computation, not a claim, so it was
  // moved to notes/000_calculation_formulae.ts (targets: arg_of_product_of_complex_numbers).
  {
    id: "calculation_formulae_claim_double_negation_in_cc",
    kind: "claim",
    title: { tex: String.raw`-(-z)=z` },
    labels: ["double_negation_in_cc"],
    lean: ["Ising2D.complex_double_negation"],
    statement: [
      paragraph([
        "Let ", math(String.raw`z\in\mathbb C`),
        ". Here ",
        math(String.raw`-z`),
        " and ",
        math(String.raw`-(-z)`),
        " are the negations of ",
        ref("multiply_by_minus_one"),
        ". Then",
      ]),
      displayMath(String.raw`-(-z)=z`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        math(String.raw`-1_{\mathbb C},1_{\mathbb C}`),
        " are, in the shorthand of ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " with ",
        math(String.raw`r=-1,1`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
-(-z)
&=(-1_{\mathbb C})(-z)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to-z)\bigr)\\
&=(-1_{\mathbb C})\bigl((-1_{\mathbb C})z\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to z)\bigr)\\
&=\bigl((-1_{\mathbb C})(-1_{\mathbb C})\bigr)z
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication) from right to left}\bigr)\\
&=1_{\mathbb C}z
&&\bigl(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc}\bigr)\\
&=z
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(multiplicative identity)}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明）: 原文（Typst）に対応ブロックは無い。negation_of_i_times_negated_real_is_i_times の 2 行目が「ℂ で -(-z) = z（ℂ は体）」と体であることだけを根拠にしていたので、multiply_by_minus_one・積の結合律・minus_one_times_minus_one_is_one_in_cc・積の単位元を 1 行に 1 つずつ当てる主張にして引けるようにした。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_reversed_difference_is_negation_of_difference_in_cc",
    kind: "claim",
    title: { tex: String.raw`b-a=-(a-b)` },
    labels: ["reversed_difference_is_negation_of_difference_in_cc"],
    lean: ["Ising2D.complex_reversed_difference"],
    statement: [
      paragraph([
        "Let ", math(String.raw`a,b\in\mathbb C`),
        ". The difference is that of ",
        ref("def_complex_difference"),
        ", and ",
        math(String.raw`-(a-b)`),
        " is the negation of ",
        ref("multiply_by_minus_one"),
        ". Then",
      ]),
      displayMath(String.raw`b-a=-(a-b)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        math(String.raw`-1_{\mathbb C},1_{\mathbb C}`),
        " are, in the shorthand of ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " with ",
        math(String.raw`r=-1,1`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
b-a
&=b+(-a)
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to b,\ w\to a)\bigr)\\
&=(-a)+b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(commutativity of addition)}\bigr)\\
&=(-a)+1_{\mathbb C}b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(multiplicative identity) from right to left}\bigr)\\
&=(-a)+\bigl((-1_{\mathbb C})(-1_{\mathbb C})\bigr)b
&&\bigl(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc}\ \text{from right to left}\bigr)\\
&=(-a)+(-1_{\mathbb C})\bigl((-1_{\mathbb C})b\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication)}\bigr)\\
&=(-a)+(-1_{\mathbb C})(-b)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to b)\ \text{from right to left}\bigr)\\
&=(-1_{\mathbb C})a+(-1_{\mathbb C})(-b)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to a)\bigr)\\
&=(-1_{\mathbb C})\bigl(a+(-b)\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(left distributivity) from right to left}\bigr)\\
&=-\bigl(a+(-b)\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to a+(-b))\ \text{from right to left}\bigr)\\
&=-(a-b)
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to a,\ w\to b)\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明）: 原文（Typst）に対応ブロックは無い。sin_of_negated_real の 4 行目が「ℂ で b - a = -(a - b)（ℂ は体）」と体であることだけを根拠にしていたので、def_complex_difference・multiply_by_minus_one・体の公理・minus_one_times_minus_one_is_one_in_cc を 1 行に 1 つずつ当てる主張にして引けるようにした。加法の逆元は使っていない。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_complex_times_negation_is_negation_of_product_in_cc",
    kind: "claim",
    title: { tex: String.raw`z(-w)=-(zw)` },
    labels: ["complex_times_negation_is_negation_of_product_in_cc"],
    lean: ["Ising2D.mul_neg_eq_neg_mul_complex"],
    statement: [
      paragraph([
        "Let ", math(String.raw`z,w\in\mathbb C`),
        ". Here ",
        math(String.raw`-w`),
        " and ",
        math(String.raw`-(zw)`),
        " are the negations of ",
        ref("multiply_by_minus_one"),
        ". Then",
      ]),
      displayMath(String.raw`z(-w)=-(zw)`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
z(-w)
&= z\bigl((-1_{\mathbb{C}})\,w\bigr)
   &&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to w)\bigr)\\
&= \bigl(z\,(-1_{\mathbb{C}})\bigr)\,w
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication) from right to left})\\
&= \bigl((-1_{\mathbb{C}})\,z\bigr)\,w
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{(commutativity of multiplication)})\\
&= (-1_{\mathbb{C}})\,(zw)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication)})\\
&= -(zw)
   &&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to zw)\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明）: 原文（Typst）に対応ブロックは無い。matrix_times_adjugate_two_by_two の証明の準備 (a) と、anticommutator_of_check_psi の証明の準備 4 (ii)（同じ日の繰り上げで今の (i)）が同じ等式をそれぞれの場で示していたので、1 つの主張にして両方から引くようにした。数値検証: sagemath/check/complex_times_negation_is_negation_of_product_in_cc/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_negation_times_complex_is_negation_of_product_in_cc",
    kind: "claim",
    title: { tex: String.raw`(-z)w=-(zw)` },
    labels: ["negation_times_complex_is_negation_of_product_in_cc"],
    lean: ["Ising2D.neg_mul_eq_neg_mul_complex"],
    statement: [
      paragraph([
        "Let ", math(String.raw`z,w\in\mathbb C`),
        ". Here ",
        math(String.raw`-z`),
        " and ",
        math(String.raw`-(zw)`),
        " are the negations of ",
        ref("multiply_by_minus_one"),
        ". Then",
      ]),
      displayMath(String.raw`(-z)\,w=-(zw)`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(-z)\,w
&= \bigl((-1_{\mathbb{C}})\,z\bigr)\,w
   &&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to z)\bigr)\\
&= (-1_{\mathbb{C}})\,(zw)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication)})\\
&= -(zw)
   &&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to zw)\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明）: 原文（Typst）に対応ブロックは無い。adjugate_times_matrix_two_by_two の証明の準備 (b) と、anticommutator_of_check_psi の証明の準備 4 (iii)（同じ日の繰り上げで今の (ii)）が同じ等式をそれぞれの場で示していたので、1 つの主張にして両方から引くようにした。数値検証: sagemath/check/negation_times_complex_is_negation_of_product_in_cc/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_negation_plus_self_is_zero_in_cc",
    kind: "claim",
    title: { tex: String.raw`(-x)+x=0_{\mathbb C}` },
    labels: ["negation_plus_self_is_zero_in_cc"],
    lean: ["Ising2D.neg_add_self_complex"],
    statement: [
      paragraph([
        "Let ", math(String.raw`x\in\mathbb C`),
        ". Here ",
        math(String.raw`-x`),
        " is the negation of ",
        ref("multiply_by_minus_one"),
        ", and ",
        math(String.raw`0_{\mathbb C}`),
        " is the image under ",
        ref("inclusion_rr_to_cc"),
        ", namely ",
        math(String.raw`(0,0)`),
        ". Then",
      ]),
      displayMath(String.raw`(-x)+x=0_{\mathbb C}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        math(String.raw`-1_{\mathbb C},1_{\mathbb C}`),
        " are, in the shorthand of ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " with ",
        math(String.raw`r=-1,1`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(-x) + x
&= (-1_{\mathbb{C}})\,x + x
   &&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to x)\bigr)\\
&= (-1_{\mathbb{C}})\,x + 1_{\mathbb{C}}\,x
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{(multiplicative identity) from right to left})\\
&= \bigl((-1_{\mathbb{C}}) + 1_{\mathbb{C}}\bigr)\,x
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{(right distributivity) from right to left})\\
&= \bigl((-1,0) + (1,0)\bigr)\,x
   &&(\because\ \blkref{inclusion_rr_to_cc}\ \text{applied at 2 places simultaneously}\text{. }\blkref{real_negation_of_zero_is_zero})\\
&= (-1+1,\ 0+0)\,x
   &&(\because\ \blkref{definition_of_cc}\ \text{(sum)})\\
&= (0,0)\,x
   &&(\because\ \mathbb{R}\ \text{(the arithmetic operations)})\\
&= 0_{\mathbb{C}}\,x
   &&(\because\ \blkref{inclusion_rr_to_cc}\ \text{from right to left})\\
&= 0_{\mathbb{C}}
   &&(\because\ \blkref{complex_zero_times_is_zero})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明）: 原文（Typst）に対応ブロックは無い。matrix_times_adjugate_two_by_two の証明の準備 (c) にあり、adjugate_times_matrix_two_by_two がその準備を引いていたので、1 つの主張にして両方から引くようにした。数値検証: sagemath/check/negation_plus_self_is_zero_in_cc/。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_i_times_negated_real_is_negation_of_i_times",
    kind: "claim",
    title: { tex: String.raw`i(-\theta)_{\mathbb C}=-(i\theta_{\mathbb C})` },
    labels: ["i_times_negated_real_is_negation_of_i_times"],
    lean: ["Ising2D.I_mul_real_neg_eq_neg_I_mul"],
    statement: [
      paragraph([
        "Let ", math(String.raw`\theta\in\mathbb R`),
        ", and let ",
        math(String.raw`i \in \mathbb{C}`),
        " be the imaginary unit of ",
        ref("def_imaginary_unit"),
        ". Here ",
        math(String.raw`-\theta\in\mathbb R`),
        " is the negation in ",
        math(String.raw`\mathbb R`),
        ", for ",
        math(String.raw`r\in\mathbb R`),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " is the image under ",
        ref("inclusion_rr_to_cc"),
        ", and ",
        math(String.raw`-(i\theta_{\mathbb C})`),
        " is the negation of ",
        ref("multiply_by_minus_one"),
        ". Then",
      ]),
      displayMath(String.raw`i(-\theta)_{\mathbb C}=-(i\theta_{\mathbb C})`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "The ",
        math(String.raw`-1_{\mathbb C}`),
        " in the chain is the image under ",
        ref("inclusion_rr_to_cc"),
        ", namely ",
        math(String.raw`(-1)_{\mathbb C}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
i(-\theta)_{\mathbb C}
&= i\bigl((-1)\theta\bigr)_{\mathbb C}
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ -a = (-1)a\ \text{(}\mathbb{R}\ \text{is a field }\blkref{set_and_algebra_notation}\text{)}\text{ with}\ a \to \theta\text{. }\blkref{real_minus_one_times_is_negation}\bigr)\\
&= i\bigl((-1_{\mathbb{C}})\theta_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to -1,\ b \to \theta)\ \text{from right to left}\bigr)\\
&= \bigl(i(-1_{\mathbb{C}})\bigr)\theta_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication)})\\
&= \bigl((-1_{\mathbb{C}})i\bigr)\theta_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{(commutativity of multiplication)})\\
&= (-1_{\mathbb{C}})(i\theta_{\mathbb C})
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication)})\\
&= -(i\theta_{\mathbb C})
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to i\theta_{\mathbb C})\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明）: def_gamma1_gamma2_of_theta の (2,1) 成分の鎖が、後ろのブロック relation_of_gamma_2_theta_tilde の証明の中で作る i(-θ) = -iθ を参照なしに根拠にしていた。" +
          "relation_of_gamma_2_theta_tilde の準備の第一の 6 行の鎖を、実数の包含の像を明示してこの主張へ移し、両方のブロックから引く。鎖の中身は変えていない。",
        "2026-11-09（Lean の通しの証明）: euler_formula_cos_sin の証明の準備にも同じ鎖（逆向き）があったので、このブロックを euler_formula_cos_sin の前へ移し、そこからも引く。主張と証明は変えていない。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_sum_plus_difference_is_twice_first_in_cc",
    kind: "claim",
    title: { tex: String.raw`(a+b)+(a-b)=2_{\mathbb C}a` },
    labels: ["sum_plus_difference_is_twice_first_in_cc"],
    lean: ["Ising2D.complex_sum_add_difference"],
    statement: [
      paragraph([
        "Let ", math(String.raw`a,b\in\mathbb C`),
        ". The difference is that of ",
        ref("def_complex_difference"),
        ", and ",
        math(String.raw`2_{\mathbb C}`),
        " is, in the shorthand of ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " with ",
        math(String.raw`r=2`),
        ". Then",
      ]),
      displayMath(String.raw`(a+b)+(a-b)=2_{\mathbb C}a`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        math(String.raw`1_{\mathbb C}`),
        " is, in the shorthand of ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " with ",
        math(String.raw`r=1`),
        "; ",
        math(String.raw`-b`),
        " is the negation of ",
        ref("multiply_by_minus_one"),
        "; and ",
        math(String.raw`0_{\mathbb C}=(0,0)\in\mathbb C`),
        " is the additive identity of ",
        ref("complex_numbers_form_a_field"),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(a+b)+(a-b)
&=(a+b)+\bigl(a+(-b)\bigr)
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to a,\ w\to b)\bigr)\\
&=\bigl((a+b)+a\bigr)+(-b)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of addition) from right to left}\bigr)\\
&=\bigl(a+(b+a)\bigr)+(-b)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of addition)}\bigr)\\
&=\bigl(a+(a+b)\bigr)+(-b)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(commutativity of addition)}\bigr)\\
&=\bigl((a+a)+b\bigr)+(-b)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of addition) from right to left}\bigr)\\
&=(a+a)+\bigl(b+(-b)\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of addition)}\bigr)\\
&=(a+a)+0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(additive inverse; the paragraph right after it shows that}\ -b=(-1_{\mathbb C})b\ \text{agrees with the additive inverse)}\bigr)\\
&=a+a
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(additive identity)}\bigr)\\
&=1_{\mathbb C}a+1_{\mathbb C}a
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(multiplicative identity) at 2 places from right to left}\bigr)\\
&=(1_{\mathbb C}+1_{\mathbb C})a
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(right distributivity) from right to left}\bigr)\\
&=2_{\mathbb C}a
&&\bigl(\because\ \blkref{one_plus_one_is_two_in_cc}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明）: 原文（Typst）に対応ブロックは無い。euler_formula_cos_sin の第 1 の等式の鎖が 2_ℂ cos θ = (cos θ + i sin θ) + (cos θ - i sin θ) を「i sin θ を足して引いた」の 1 行で当てていたので、def_complex_difference・体の公理・one_plus_one_is_two_in_cc を 1 行に 1 つずつ当てる主張にして引けるようにした。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_sum_minus_difference_is_twice_second_in_cc",
    kind: "claim",
    title: { tex: String.raw`(a+b)-(a-b)=2_{\mathbb C}b` },
    labels: ["sum_minus_difference_is_twice_second_in_cc"],
    lean: ["Ising2D.complex_sum_sub_difference"],
    statement: [
      paragraph([
        "Let ", math(String.raw`a,b\in\mathbb C`),
        ". The difference is that of ",
        ref("def_complex_difference"),
        ", and ",
        math(String.raw`2_{\mathbb C}`),
        " is, in the shorthand of ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " with ",
        math(String.raw`r=2`),
        ". Then",
      ]),
      displayMath(String.raw`(a+b)-(a-b)=2_{\mathbb C}b`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        math(String.raw`1_{\mathbb C},-1_{\mathbb C}`),
        " are, in the shorthand of ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " with ",
        math(String.raw`r=1,-1`),
        "; ",
        math(String.raw`-(a-b)`),
        ", ",
        math(String.raw`-(a+(-b))`),
        ", ",
        math(String.raw`-a`),
        ", and ",
        math(String.raw`-b`),
        " are the negations of ",
        ref("multiply_by_minus_one"),
        "; and ",
        math(String.raw`0_{\mathbb C}=(0,0)\in\mathbb C`),
        " is the additive identity of ",
        ref("complex_numbers_form_a_field"),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(a+b)-(a-b)
&=(a+b)+\bigl(-(a-b)\bigr)
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to a+b,\ w\to a-b)\bigr)\\
&=(a+b)+\Bigl(-\bigl(a+(-b)\bigr)\Bigr)
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to a,\ w\to b)\bigr)\\
&=(a+b)+(-1_{\mathbb C})\bigl(a+(-b)\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to a+(-b))\bigr)\\
&=(a+b)+\bigl((-1_{\mathbb C})a+(-1_{\mathbb C})(-b)\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(left distributivity)}\bigr)\\
&=(a+b)+\Bigl((-1_{\mathbb C})a+(-1_{\mathbb C})\bigl((-1_{\mathbb C})b\bigr)\Bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to b)\bigr)\\
&=(a+b)+\Bigl((-1_{\mathbb C})a+\bigl((-1_{\mathbb C})(-1_{\mathbb C})\bigr)b\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication) from right to left}\bigr)\\
&=(a+b)+\bigl((-1_{\mathbb C})a+1_{\mathbb C}b\bigr)
&&\bigl(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc}\bigr)\\
&=(a+b)+\bigl((-1_{\mathbb C})a+b\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(multiplicative identity)}\bigr)\\
&=(a+b)+\bigl((-a)+b\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to a)\ \text{from right to left}\bigr)\\
&=\bigl((a+b)+(-a)\bigr)+b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of addition) from right to left}\bigr)\\
&=\bigl((b+a)+(-a)\bigr)+b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(commutativity of addition)}\bigr)\\
&=\Bigl(b+\bigl(a+(-a)\bigr)\Bigr)+b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of addition)}\bigr)\\
&=(b+0_{\mathbb C})+b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(additive inverse; the paragraph right after it shows that}\ -a=(-1_{\mathbb C})a\ \text{agrees with the additive inverse)}\bigr)\\
&=b+b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(additive identity)}\bigr)\\
&=1_{\mathbb C}b+1_{\mathbb C}b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(multiplicative identity) at 2 places from right to left}\bigr)\\
&=(1_{\mathbb C}+1_{\mathbb C})b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(right distributivity) from right to left}\bigr)\\
&=2_{\mathbb C}b
&&\bigl(\because\ \blkref{one_plus_one_is_two_in_cc}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明）: 原文（Typst）に対応ブロックは無い。euler_formula_cos_sin の第 2 の等式の鎖が 2_ℂ(i sin θ) = (cos θ + i sin θ) - (cos θ - i sin θ) を「cos θ を足して引いた」の 1 行で当てていた。" +
          "同じ等式は exp_of_negative_i_real_as_cos_minus_i_sin の準備の第一の鎖（17 行）が示していたので、その鎖をこの主張へ移し、両方のブロックから引く。" +
          "鎖の式は変えていない。6 行目と 10 行目は積・加法の結合律を右辺から左辺へ当てているので、根拠にその向きを書き添えた。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_twice_times_inverse_of_two_is_original_in_cc",
    kind: "claim",
    title: { tex: String.raw`(2_{\mathbb C}z)\,2_{\mathbb C}^{-1}=z` },
    labels: ["twice_times_inverse_of_two_is_original_in_cc"],
    lean: ["Ising2D.complex_two_mul_mul_inv_two"],
    statement: [
      paragraph([
        "Let ", math(String.raw`z\in\mathbb C`),
        ". Here ",
        math(String.raw`2_{\mathbb C}`),
        " is, in the shorthand of ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " with ",
        math(String.raw`r=2`),
        "; since ",
        math(String.raw`2_{\mathbb{C}}=(2,0)\neq(0,0)=0_{\mathbb{C}}`),
        " (",
        ref("real_two_is_nonzero"),
        "), we have ",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        " (",
        ref("def_nonzero_complex_numbers"),
        "), and ",
        math(String.raw`2_{\mathbb C}^{-1}`),
        " is, in the group of ",
        ref("multiplicative_group_of_cc"),
        ", namely ",
        math(String.raw`\mathbb{C}^{\times}`),
        ", the inverse of ",
        math(String.raw`2_{\mathbb C}`),
        ". The product is that of ",
        ref("definition_of_cc"),
        ". Then",
      ]),
      displayMath(String.raw`(2_{\mathbb C}z)\,2_{\mathbb C}^{-1}=z`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(2_{\mathbb{C}}z)\,2_{\mathbb{C}}^{-1}
&= (z\,2_{\mathbb{C}})\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(commutativity of multiplication)}\bigr)\\
&= z\,(2_{\mathbb{C}}\,2_{\mathbb{C}}^{-1})
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication)}\bigr)\\
&= z\,1_{\mathbb{C}}
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{(inverse)}\ (2_{\mathbb{C}}\in\mathbb{C}^{\times})\bigr)\\
&= z
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(multiplicative identity)}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。Z_Y_linearly_independent の Step 1 の係数が零になる鎖が Z_Y_generate_algebra の証明の中の準備 (a) を引いていて、ラベルで引けなかったので主張にした。鎖は Z_Y_generate_algebra の準備 (a) と同じ 4 行である。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_exp_of_negative_i_real_as_cos_minus_i_sin",
    kind: "claim",
    title: { tex: String.raw`\exp(-i\theta_{\mathbb C})=(\cos\theta)_{\mathbb C}-i(\sin\theta)_{\mathbb C}` },
    labels: ["exp_of_negative_i_real_as_cos_minus_i_sin"],
    lean: ["Ising2D.exp_neg_I_mul_real_eq_cos_sub_I_mul_sin"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`\theta\in\mathbb R`),
        ". Here ",
        math(String.raw`\cos,\sin`),
        " are the cosine and sine of ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        "; for ",
        math(String.raw`r\in\mathbb R`),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " is the image under ",
        ref("inclusion_rr_to_cc"),
        "; ",
        math(String.raw`i`),
        " is the imaginary unit of ",
        ref("def_imaginary_unit"),
        "; ",
        math(String.raw`\exp`),
        " is the exp of a complex number of ",
        ref("def_scalar_exp"),
        "; ",
        math(String.raw`-i\theta_{\mathbb C}`),
        " is ",
        ref("multiply_by_minus_one"),
        "'s ",
        math(String.raw`-(i\theta_{\mathbb C})`),
        "; and the difference on the right-hand side is the difference of ",
        ref("def_complex_difference"),
        ". Then",
      ]),
      displayMath(String.raw`\exp(-i\theta_{\mathbb C})=(\cos\theta)_{\mathbb C}-i(\sin\theta)_{\mathbb C}`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\exp(-i\theta_{\mathbb C})
&=\exp\bigl(i(-\theta)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{i_times_negated_real_is_negation_of_i_times}\ \text{from right to left}\bigr)\\
&=\bigl(\cos(-\theta)\bigr)_{\mathbb C}+i\bigl(\sin(-\theta)\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{: Euler's formula}\ (\theta\to-\theta)\bigr)\\
&=(\cos\theta)_{\mathbb C}+i\bigl(\sin(-\theta)\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{: parity}\ \cos(-\theta)=\cos\theta\bigr)\\
&=(\cos\theta)_{\mathbb C}+i(-\sin\theta)_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{: parity}\ \sin(-\theta)=-\sin\theta\bigr)\\
&=(\cos\theta)_{\mathbb C}+\bigl(-\bigl(i(\sin\theta)_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \blkref{i_times_negated_real_is_negation_of_i_times}\ (\theta\to\sin\theta)\bigr)\\
&=(\cos\theta)_{\mathbb C}-i(\sin\theta)_{\mathbb C}
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to(\cos\theta)_{\mathbb C},\ w\to i(\sin\theta)_{\mathbb C})\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算）: 半整数運動量の位相の主張が「euler_formula_cos_sin の証明冒頭で導いた exp(-ix) = cos x - i sin x」を根拠にしていた。証明の中の式はラベルで引けないので、euler_formula_cos_sin の主張から導く形で独立した主張にした。",
        "2026-11-10（Lean の通しの証明）: 2 行目の根拠「ℂ の四則」は 2_ℂb = (a+b)-(a-b) を 1 行で述べていたので、一ステップ一定理により準備の二つの鎖（1_ℂ+1_ℂ = 2_ℂ の 4 行、(a+b)-(a-b) = 2_ℂb の 17 行）に割り、主鎖の 2 行目はその参照にした。主鎖のほかの行は変えていない。",
        "2026-11-10（Lean の通しの証明）: 主鎖の 1 行目（2_C ≠ 0_C による分数）・3 行目（分配法則）・5 行目（i ≠ 0_C による分数）が複数の操作を 1 行で当てていたので、一ステップ一定理により、商の定義 def_complex_quotient（このとき足した）・乗法群の逆元・体の公理を 1 行に 1 つずつ当てる行に割った（主鎖は 22 行）。5 行目の i(2_C i)^{-1} = 2_C^{-1} は準備の第三の鎖（6 行）にした。前置きの 2_C, i ≠ 0_C に理由を書いた。",
        "2026-11-10（Lean の通しの証明）: 準備の第一の鎖（1_ℂ+1_ℂ = 2_ℂ の 4 行）をほかの証明の準備と同じ鎖なので主張 one_plus_one_is_two_in_cc にし、ここではその参照にした。準備の鎖はこれで二つになり、(a+b)-(a-b) = 2_ℂb を第一の鎖、i(2_ℂi)^{-1} = 2_ℂ^{-1} を第二の鎖と呼ぶ。",
        "2026-11-11（Lean の通しの証明）: 準備の第一の鎖（(a+b)-(a-b) = 2_ℂb の 17 行）を、euler_formula_cos_sin の第 2 の等式の鎖も同じ等式を要るので主張 sum_minus_difference_is_twice_second_in_cc へ移し、主鎖の 6 行目をその参照（右辺から左辺へ）にした。準備の鎖は i(2_ℂi)^{-1} = 2_ℂ^{-1} の一つになり、前置きから 0_ℂ の文を除いた。主鎖のほかの行は変えていない。準備の鎖の 4 行目と主鎖の 18 行目は積の結合律を右辺から左辺へ当てているので、根拠にその向きを書き添えた。",
        "2026-11-11（Lean の通しの証明）: 前置きの 2_ℂ = (2,0) に、inclusion_rr_to_cc の像 (2_ℝ)_ℂ であることとその参照を書き添えた（euler_formula_cos_sin・cos_of_negated_real・sin_of_negated_real と揃えた）。",
        "2026-11-11（Lean の通しの証明のゴールラインの確認）: 準備の鎖 i(2_ℂi)^{-1} = 2_ℂ^{-1}（6 行）を、relation_of_gamma_2_theta_tilde・periodicity_of_check_fermi の準備の第一にも同じ鎖があるので主張 i_times_inverse_of_two_i_is_inverse_of_two_in_cc へ移し、主鎖の 17 行目の根拠をその参照（右辺から左辺へ）にした。主鎖の式は変えていない。",
        "2026-12-13: 代表の指示で実数の cos・sin を real_cos_sin_and_pi_used_without_proof の持ち込みにし、複素数の exp の性質を Euler の公式・偶奇性から代数的に導く形に組み直したので、この主張を Euler の公式（θ → −θ）と偶奇性から直接示す 6 行の鎖にした（euler_formula_cos_sin の二つの等式を逆にたどる 22 行の鎖をやめた）。euler_formula_cos_sin がこの主張を引くので、euler_formula_cos_sin の前へ移した。主張の「未整備」の断りを消し、記号の出どころを書いた。証明の前置き（2_ℂ・2_ℂ i ∈ ℂ^×）は使わなくなったので消した。",
      ],
    },
  },
  {
    id: "calculation_formulae_045_theorem_euler_formula_cos_sin",
    kind: "theorem",
    origin: { path: "_old/typst/parts/000_計算公式/044_theorem_cos_sinのEuler表示.typ", ordinal: 45 },
    title: { tex: String.raw`\cos,\sin\text{ in Euler form}` },
    labels: ["euler_formula_cos_sin"],
    lean: ["Ising2D.euler_formula_cos_sin", "Ising2D.euler_cos_real_inclusion", "Ising2D.euler_sin_real_inclusion"],
    statement: [
      paragraph([
        "Here ",
        math(String.raw`\cos,\sin`),
        " are the cosine and sine of ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        ", and ",
        math(String.raw`\exp`),
        " is the exp of a complex number of ",
        ref("def_scalar_exp"),
        ".",
      ]),
      paragraph([math(String.raw`\forall \theta \in \mathbb{R}`)]),
      displayMath(
        String.raw`\cos\theta = \frac{\exp(i\theta) + \exp(-i\theta)}{2}`,
      ),
      displayMath(
        String.raw`\sin\theta = \frac{\exp(i\theta) - \exp(-i\theta)}{2i}`,
      ),
      paragraph([
        "The two equalities are equalities in ",
        math(String.raw`\mathbb{C}`),
        ". The real numbers ",
        math(String.raw`\theta, \cos\theta, \sin\theta`),
        " are read as the images ",
        math(String.raw`\theta_{\mathbb{C}}, (\cos\theta)_{\mathbb{C}}, (\sin\theta)_{\mathbb{C}}`),
        " under ",
        ref("inclusion_rr_to_cc"),
        ", and the symbol for the image is omitted. ",
        math(String.raw`i\theta`),
        " is the product of the imaginary unit ",
        math(String.raw`i`),
        " of ",
        ref("def_imaginary_unit"),
        " and ",
        math(String.raw`\theta_{\mathbb{C}}`),
        "; ",
        math(String.raw`-i\theta`),
        " is, in the sense of ",
        ref("multiply_by_minus_one"),
        ", ",
        math(String.raw`-(i\theta)`),
        "; the ",
        math(String.raw`2`),
        " in the denominator is ",
        math(String.raw`2_{\mathbb{C}}`),
        "; and the ",
        math(String.raw`2i`),
        " in the denominator is the product of ",
        math(String.raw`2_{\mathbb{C}}`),
        " and ",
        math(String.raw`i`),
        ", namely ",
        math(String.raw`2_{\mathbb{C}}i`),
        ". ",
        math(String.raw`2_{\mathbb C}=(2_{\mathbb R})_{\mathbb C}=(2,0)\neq(0,0)=0_{\mathbb C}`),
        " (",
        ref("inclusion_rr_to_cc"),
        "; the first component is ",
        math(String.raw`2\neq0`),
        " (",
        ref("real_two_is_nonzero"),
        ")), and ",
        math(String.raw`i=(0,1)\neq0_{\mathbb C}`),
        " (",
        ref("def_imaginary_unit"),
        "; the second component is ",
        math(String.raw`1\neq0`),
        "), so ",
        math(String.raw`2_{\mathbb C},i\in\mathbb C^{\times}`),
        " (",
        ref("def_nonzero_complex_numbers"),
        "), and by the group product of ",
        ref("multiplicative_group_of_cc"),
        ", ",
        math(String.raw`2_{\mathbb C}i\in\mathbb C^{\times}`),
        ". The two fractions are the quotients of ",
        ref("def_complex_quotient"),
        " (",
        math(String.raw`w\to2_{\mathbb C}`),
        " and ",
        math(String.raw`w\to2_{\mathbb C}i`),
        ", respectively).",
      ]),
    ],
    proof: [
      paragraph(["We prove the first equality."]),
      displayMath(String.raw`\begin{aligned}
\cos\theta
&=1_{\mathbb C}\cos\theta
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(multiplicative identity) from right to left}\bigr)\\
&=\bigl(2_{\mathbb C}^{-1}2_{\mathbb C}\bigr)\cos\theta
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{(inverse)}\ (2_{\mathbb C}\in\mathbb C^{\times})\ \text{from right to left}\bigr)\\
&=2_{\mathbb C}^{-1}\bigl(2_{\mathbb C}\cos\theta\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication)}\bigr)\\
&=\bigl(2_{\mathbb C}\cos\theta\bigr)2_{\mathbb C}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(commutativity of multiplication)}\bigr)\\
&=\frac{2_{\mathbb C}\cos\theta}{2_{\mathbb C}}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to2_{\mathbb C}\cos\theta,\ w\to2_{\mathbb C})\ \text{from right to left}\bigr)\\
&=\frac{(\cos\theta + i\sin\theta) + (\cos\theta - i\sin\theta)}{2_{\mathbb C}}
&&\bigl(\because\ \blkref{sum_plus_difference_is_twice_first_in_cc}\ (a\to\cos\theta,\ b\to i\sin\theta)\ \text{from right to left}\bigr)\\
&=\frac{\exp(i\theta) + (\cos\theta - i\sin\theta)}{2_{\mathbb C}}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{: Euler's formula, from right to left}\bigr)\\
&=\frac{\exp(i\theta) + \exp(-i\theta)}{2_{\mathbb C}}
&&\bigl(\because\ \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph(["We prove the second equality."]),
      displayMath(String.raw`\begin{aligned}
\sin\theta
&=1_{\mathbb C}\sin\theta
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(multiplicative identity) from right to left}\bigr)\\
&=\bigl((2_{\mathbb C}i)^{-1}(2_{\mathbb C}i)\bigr)\sin\theta
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{(inverse)}\ (2_{\mathbb C}i\in\mathbb C^{\times})\ \text{from right to left}\bigr)\\
&=(2_{\mathbb C}i)^{-1}\bigl((2_{\mathbb C}i)\sin\theta\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication)}\bigr)\\
&=\bigl((2_{\mathbb C}i)\sin\theta\bigr)(2_{\mathbb C}i)^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(commutativity of multiplication)}\bigr)\\
&=\frac{(2_{\mathbb C}i)\sin\theta}{2_{\mathbb C}i}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to(2_{\mathbb C}i)\sin\theta,\ w\to2_{\mathbb C}i)\ \text{from right to left}\bigr)\\
&=\frac{2_{\mathbb C}(i\sin\theta)}{2_{\mathbb C}i}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication)}\bigr)\\
&=\frac{(\cos\theta + i\sin\theta) - (\cos\theta - i\sin\theta)}{2_{\mathbb C}i}
&&\bigl(\because\ \blkref{sum_minus_difference_is_twice_second_in_cc}\ (a\to\cos\theta,\ b\to i\sin\theta)\ \text{from right to left}\bigr)\\
&=\frac{\exp(i\theta) - (\cos\theta - i\sin\theta)}{2_{\mathbb C}i}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{: Euler's formula, from right to left}\bigr)\\
&=\frac{\exp(i\theta) - \exp(-i\theta)}{2_{\mathbb C}i}
&&\bigl(\because\ \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "converted",
      notes: [
        "式変形の書き方の統一（2026-08-09）。原文は「辺々加えると／辺々引くと」の 1 文で" +
        "主張の左辺から始まる式変形が 1 行も無かったので、cos θ と sin θ のそれぞれから始まる" +
        "一続きの鎖（各 4 段）にし、行末へ (∵ …) を付けた。" +
        "原文が黙って使っていた 2 つ——e^{-iθ} を cos θ - i sin θ に書き換えるのに要る" +
        "cos の偶性と sin の奇性、および 2i ≠ 0——を明示した。段は増えており、減った段は無い。",
        "2026-11-09（Lean の通しの証明）: 主張の -iθ が -(iθ) と (-i)θ のどちらかが書かれておらず、Lean に 2 通りの読みがあった。" +
        "引く側の relation_of_gamma_2_theta_tilde が -(iθ) と読んでいるので、主張の読み（実数は包含の像、-iθ は multiply_by_minus_one の -(iθ)、分母の 2 は 2_ℂ）を主張に書いた。" +
        "(-i)θ の形で引く factorization_of_A_theta_general は、negative_i_times_complex_is_negation_of_i_times で -(iθ) へ書き換えてから引く。主張の中身は変えていない。" +
        "証明の準備は Eulerの公式を φ = -θ で使うので、-(iθ) を i(-θ)_ℂ へ書き換える 6 行の鎖と、それを使う 1 行を足した（読みを書いたことで要るようになった段）。",
        "2026-11-09（Lean の通しの証明）: 準備の -(iθ_ℂ) = i(-θ)_ℂ の 6 行の鎖は、主張 i_times_negated_real_is_negation_of_i_times の鎖を逆向きにたどったものと同じだった。" +
        "その主張をこのブロックの前へ移し、6 行の鎖と前置きの文を消して、exp(-iθ) の鎖の 1 行目の根拠をその主張（右辺から左辺へ）への参照にした。ほかの行は変えていない。",
        "2026-11-11（Lean の通しの証明）: 主張の分母 2・2i を def_complex_quotient の商（w → 2_ℂ、w → 2_ℂ i）と読むこと、2_ℂ（inclusion_rr_to_cc の像 (2_ℝ)_ℂ）・i・2_ℂ i が ℂ^× の元であることを主張に書いた（証明の「2i ≠ 0 なので割ってよい」の文はこれに替えて消した）。" +
        "根拠の無かった cos θ = (2cos θ)/2・sin θ = (2i sin θ)/(2i) の 1 行ずつを、積の単位元・multiplicative_group_of_cc の逆元・積の結合律・可換律・def_complex_quotient（右辺から左辺へ）の 5 行ずつに割り、証明の分母を 2_ℂ・2_ℂ i と書いた。ほかの行は変えていない。",
        "2026-11-11（Lean の通しの証明）: 準備の鎖の最後の行 cos θ + i(-sin θ) = cos θ - i sin θ に根拠が無かったので、i_times_negated_real_is_negation_of_i_times（θ → sin θ）と def_complex_difference（右辺から左辺へ）の 2 行に割った。" +
          "第 1 の等式の鎖の「i sin θ を足して引いた」の行を主張 sum_plus_difference_is_twice_first_in_cc（a → cos θ、b → i sin θ）を右辺から左辺へ引く行にし、" +
          "第 2 の等式の鎖の「cos θ を足して引いた」の行を、積の結合律で (2_ℂ i)sin θ を 2_ℂ(i sin θ) にする行と、主張 sum_minus_difference_is_twice_second_in_cc（同じ置き換え）を右辺から左辺へ引く行の 2 行に割った。" +
          "cos の偶性・sin の奇性と Euler の公式を名前だけで引く行は、全実数上の cos・sin が未整備なので変えていない。",
        "2026-12-13: 代表の指示で実数の cos・sin を real_cos_sin_and_pi_used_without_proof の持ち込みにしたので、主張の前置き（def_sin・def_cos の [−π/2, π/2] の上の定義と「全実数上への拡張と Euler 公式の導出は未整備」の断り）を、cos・sin・exp の出どころを書く文に替えた。証明の準備（exp(−iθ) を Euler の公式と偶奇性で cos θ − i sin θ にする鎖）を消し、その事実は exp_of_negative_i_real_as_cos_minus_i_sin（このブロックの前へ移した）を引く形にした。名前だけで引いていた「Eulerの公式」は持ち込みのブロックの Euler の公式を引く形にした。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_negative_i_times_complex_is_negation_of_i_times",
    kind: "claim",
    title: { tex: String.raw`(-i)z=-(iz)` },
    labels: ["negative_i_times_complex_is_negation_of_i_times"],
    lean: ["Ising2D.neg_I_mul_eq_neg_of_I_mul"],
    statement: [
      paragraph([
        "Let ", math(String.raw`z\in\mathbb C`),
        ", and let ",
        math(String.raw`i \in \mathbb{C}`),
        " be the imaginary unit of ",
        ref("def_imaginary_unit"),
        ". Here ",
        math(String.raw`-i`),
        " and ",
        math(String.raw`-(iz)`),
        " are the negations of ",
        ref("multiply_by_minus_one"),
        ". Then",
      ]),
      displayMath(String.raw`(-i)z=-(iz)`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(-i)z
&=\bigl((-1_{\mathbb C})i\bigr)z
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to i)\bigr)\\
&=(-1_{\mathbb C})(iz)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{(associativity of multiplication)})\\
&=-(iz)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to iz)\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明）: factorization_of_A_theta_general は e_- := exp((-i)(θ)_ℂ) と置き、-iθ を -(iθ) と読む euler_formula_cos_sin を引いていた。その間をつなぐ主張として足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_i_times_i_is_minus_one_in_cc",
    kind: "claim",
    title: { tex: String.raw`i\,i=-1_{\mathbb C}` },
    labels: ["i_times_i_is_minus_one_in_cc"],
    lean: ["Ising2D.complex_I_mul_I"],
    statement: [
      paragraph([
        math(String.raw`i \in \mathbb{C}`),
        " is the imaginary unit of ",
        ref("def_imaginary_unit"),
        ", and ",
        math(String.raw`-1_{\mathbb C}`),
        " is, in the shorthand of ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " with ",
        math(String.raw`r=-1`),
        ". The product on the left-hand side is that of ",
        ref("definition_of_cc"),
        ". Then",
      ]),
      displayMath(String.raw`i\,i=-1_{\mathbb C}`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
i\,i
&= (0,1)(0,1)
&&\bigl(\because\ \blkref{def_imaginary_unit}\ \text{at 2 places}\bigr)\\
&= (0\cdot0-1\cdot1,\ 0\cdot1+1\cdot0)
&&\bigl(\because\ \blkref{definition_of_cc}\ \text{(product)}\bigr)\\
&= (0-1\cdot1,\ 0\cdot1+1\cdot0)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\bigr)\\
&= (0-1,\ 0\cdot1+1\cdot0)
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{in the form}\ 1\cdot x = x\ (x \to 1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (0-1,\ 0+1\cdot0)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 1)\bigr)\\
&= (0-1,\ 0+0)
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to 1)\bigr)\\
&= (0-1,\ 0)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{in the form}\ x + 0 = x\ (x \to 0)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (0+(-1),\ 0)
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 0,\ z \to 1)\bigr)\\
&= (-1,0)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{in the form}\ 0 + x = x\ (x \to -1)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= -1_{\mathbb{C}}
&&\bigl(\because\ -1_{\mathbb{C}}\ \text{is, in the shorthand of}\ \blkref{inclusion_rr_to_cc}\ \text{,}\ r_{\mathbb{C}}\ \text{with}\ r = -1\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。Z_Y_linearly_independent の Step 1 が Z_Y_generate_algebra の証明の中の準備 (g) を引いていて、ラベルで引けなかった。(g) を主張 negative_i_times_i_is_one_in_cc にするため、その鎖が使う準備 (f) をこの主張にした。鎖は Z_Y_generate_algebra の準備 (f) と同じ 4 行である。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 3 行目の根拠「ℝ の四則」は 0·0 = 0・1·1 = 1・0·1 = 0・1·0 = 0・0 + 0 = 0・0 − 1 = −1 を名前を挙げずに含んでいたので、real_zero_times_is_zero・ℝ の乗法の単位元・real_zero_times_is_zero・real_times_zero_is_zero・ℝ の加法の単位元・def_real_difference・ℝ の加法の単位元の 7 行に割った。鎖の両端と主張は不変。Lean の具体版 Ising2D.complex_I_mul_I（MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimITimesIAndNegativeITimesIInCC.lean）の 3 段目（norm_num）も同じ 7 段に割った。数値検証: sagemath/check/i_times_i_is_minus_one_in_cc/。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の単位元を set_and_algebra_notation で引く 3 行に、使った形と代入が書かれていない、または代入が参照の後ろに置かれていたので、000_calculation_formulae_20_29.ts の同じ行と同じ「0（1）は ℝ の加法（乗法）の単位元 形 (代入)（参照）」の並びにした: 1·1 = 1（1·x = x の x → 1）、0 + 0 = 0（x + 0 = x の x → 0）、0 + (−1) = −1（0 + x = x の x → −1）。式・鎖の両端・段数は不変。Lean の具体版 Ising2D.complex_I_mul_I は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_negative_i_times_i_is_one_in_cc",
    kind: "claim",
    title: { tex: String.raw`(-i)\,i=1_{\mathbb C}` },
    labels: ["negative_i_times_i_is_one_in_cc"],
    lean: ["Ising2D.complex_neg_I_mul_I"],
    statement: [
      paragraph([
        math(String.raw`i \in \mathbb{C}`),
        " is the imaginary unit of ",
        ref("def_imaginary_unit"),
        "; ",
        math(String.raw`-i`),
        " is the negation of ",
        ref("multiply_by_minus_one"),
        ", namely ",
        math(String.raw`(-1_{\mathbb C})i`),
        "; and ",
        math(String.raw`1_{\mathbb C}`),
        " is, in the shorthand of ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " with ",
        math(String.raw`r=1`),
        ". The product on the left-hand side is that of ",
        ref("definition_of_cc"),
        ". Then",
      ]),
      displayMath(String.raw`(-i)\,i=1_{\mathbb C}`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(-i)\,i
&= -(i\,i)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to i)\bigr)\\
&= -(-1_{\mathbb{C}})
&&\bigl(\because\ \blkref{i_times_i_is_minus_one_in_cc}\bigr)\\
&= (-1_{\mathbb{C}})(-1_{\mathbb{C}})
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to -1_{\mathbb{C}})\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。Z_Y_linearly_independent の Step 1 の c_y = 0_ℂ の鎖が Z_Y_generate_algebra の証明の中の準備 (g) を引いていて、ラベルで引けなかったので主張にした。鎖は Z_Y_generate_algebra の準備 (g) と同じ 4 行で、(f) の段を主張 i_times_i_is_minus_one_in_cc の参照にした。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_negation_of_i_times_negated_real_is_i_times",
    kind: "claim",
    title: { tex: String.raw`-\bigl(i(-\theta)_{\mathbb C}\bigr)=i\theta_{\mathbb C}` },
    labels: ["negation_of_i_times_negated_real_is_i_times"],
    lean: ["Ising2D.neg_I_mul_real_neg_eq_I_mul"],
    statement: [
      paragraph([
        "Let ", math(String.raw`\theta\in\mathbb R`),
        ", with the notation as in ",
        ref("i_times_negated_real_is_negation_of_i_times"),
        ". Then",
      ]),
      displayMath(String.raw`-\bigl(i(-\theta)_{\mathbb C}\bigr)=i\theta_{\mathbb C}`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
-\bigl(i(-\theta)_{\mathbb C}\bigr)
&= -\bigl(-(i\theta_{\mathbb C})\bigr)
&&(\because\ \blkref{i_times_negated_real_is_negation_of_i_times})\\
&= i\theta_{\mathbb C}
&&\bigl(\because\ \blkref{double_negation_in_cc}\ (z \to i\theta_{\mathbb C})\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明）: relation_of_gamma_2_theta_tilde の準備の第一の -i(-θ) = iθ の 2 行の鎖を、i_times_negated_real_is_negation_of_i_times と同じ理由でこの主張へ移した。鎖の中身は変えていない。",
        "2026-11-11（Lean の通しの証明）: 2 行目の根拠「ℂ で -(-z) = z（ℂ は体）」を主張 double_negation_in_cc（z → iθ_ℂ）の参照に替えた。鎖の式は変えていない。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_complex_exp_of_natural_number_multiple_is_power",
    kind: "claim",
    title: { tex: String.raw`\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\,z\bigr)=\exp(z)^n` },
    labels: ["complex_exp_of_natural_number_multiple_is_power"],
    lean: ["Ising2D.complex_exp_of_natural_number_multiple_is_power"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`z\in\mathbb C`),
        " and ",
        math(String.raw`n\in\mathbb Z_{\ge 0}`),
        ". Here ",
        math(String.raw`\iota_{\mathbb Z\to\mathbb R}`),
        " is the inclusion of ",
        ref("inclusion_zz_to_rr"),
        "; for ",
        math(String.raw`r\in\mathbb R`),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " is the image under ",
        ref("inclusion_rr_to_cc"),
        "; ",
        math(String.raw`\exp`),
        " is the exp of a complex number of ",
        ref("def_scalar_exp"),
        "; the power on the right-hand side is the power of ",
        ref("def_power_of_complex_number"),
        "; and the product is the product of ",
        ref("definition_of_cc"),
        ". Then",
      ]),
      displayMath(String.raw`\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\,z\bigr)=\exp(z)^n`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove this by induction on ",
        math(String.raw`n`),
        ". For ",
        math(String.raw`n=0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(0))_{\mathbb C}\,z\bigr)
&=\exp\bigl((0_{\mathbb R})_{\mathbb C}\,z\bigr)
&&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{:}\ \iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}):=0_{\mathbb R}\bigr)\\
&=\exp(0_{\mathbb C}\,z)
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{: the shorthand}\ 0_{\mathbb C}=(0_{\mathbb R})_{\mathbb C}\bigr)\\
&=\exp(0_{\mathbb C})
&&(\because\ \blkref{complex_zero_times_is_zero})\\
&=1_{\mathbb C}
&&(\because\ \blkref{scalar_exp_zero}\ (K\to\mathbb C))\\
&=\exp(z)^0
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^0:=1_{\mathbb C}\ (z\to\exp(z))\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "Assuming the claim for ",
        math(String.raw`n\in\mathbb Z_{\ge 0}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n+1))_{\mathbb C}\,z\bigr)
&=\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n)+1)_{\mathbb C}\,z\bigr)
&&(\because\ \blkref{inclusion_zz_to_rr_of_successor})\\
&=\exp\bigl(\bigl((\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}+1_{\mathbb C}\bigr)z\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a\to\iota_{\mathbb Z\to\mathbb R}(n),\ b\to 1)\ \text{from right to left}\bigr)\\
&=\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\,z+1_{\mathbb C}\,z\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: right distributivity})\\
&=\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\,z+z\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})\\
&=\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\,z\bigr)\exp(z)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K\to\mathbb C,\ x\to(\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\,z,\ y\to z)\ \text{from right to left}\bigr)\\
&=\exp(z)^n\exp(z)
&&(\because\ \text{the induction hypothesis})\\
&=\exp(z)^{n+1}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1}:=z^m\,z\ (z\to\exp(z),\ m\to n)\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "so the claim also holds for ",
        math(String.raw`n+1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 代表の指示「上記のような複素数のexpの性質は代数的性質とした方が流れとして自然なイメージなのでちょっと整理し直して」で置いた。exp_sum の r^j = exp(…) の段が、根拠を書かずに exp(a)^j = exp(ja) を使っていたので、scalar_exp_zero・scalar_exp_product と冪の定義から帰納法で示す主張にした。",
        "2026-12-13: n = 0 の鎖の ι_{ℤ→ℝ}(0) を 0_ℂ に書き換える行が inclusion_zz_to_rr と inclusion_rr_to_cc の二つの根拠を一行で使っていたので、(0_ℝ)_ℂ を経る二行に分けた。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_exp_of_i_pi_is_minus_one",
    kind: "claim",
    title: { tex: String.raw`\exp(i\pi_{\mathbb C})=-1_{\mathbb C}` },
    labels: ["exp_of_i_pi_is_minus_one"],
    lean: ["Ising2D.exp_of_i_pi_is_minus_one"],
    statement: [
      paragraph([
        "Here ",
        math(String.raw`\pi`),
        " is the pi of ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        "; ",
        math(String.raw`\pi_{\mathbb C}`),
        " and ",
        math(String.raw`-1_{\mathbb C}`),
        " are the abbreviation of ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " with ",
        math(String.raw`r=\pi`),
        " and ",
        math(String.raw`r=-1`),
        "; ",
        math(String.raw`i`),
        " is the imaginary unit of ",
        ref("def_imaginary_unit"),
        "; and ",
        math(String.raw`\exp`),
        " is the exp of a complex number of ",
        ref("def_scalar_exp"),
        ". Then",
      ]),
      displayMath(String.raw`\exp(i\pi_{\mathbb C})=-1_{\mathbb C}`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\exp(i\pi_{\mathbb C})
&=(\cos\pi)_{\mathbb C}+i(\sin\pi)_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{: Euler's formula}\ (\theta\to\pi)\bigr)\\
&=-1_{\mathbb C}+i(\sin\pi)_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{: values at $0$ and $\pi$}\ \cos\pi=-1\bigr)\\
&=-1_{\mathbb C}+i\,0_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{: values at $0$ and $\pi$}\ \sin\pi=0\bigr)\\
&=-1_{\mathbb C}+0_{\mathbb C}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z\to i))\\
&=-1_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: additive identity})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 代表の指示「上記のような複素数のexpの性質は代数的性質とした方が流れとして自然なイメージなのでちょっと整理し直して」で置いた。運動量の係数の exp(−iMθ̃_μ) = −1 を、cos・sin の周期性ではなく exp の積の公式とこの値から導けるようにするため、Euler の公式と cos π = −1・sin π = 0 から示す主張にした。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_exp_of_i_two_pi_integer_is_one",
    kind: "claim",
    title: { tex: String.raw`\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\bigr)=1_{\mathbb C}` },
    labels: ["exp_of_i_two_pi_integer_is_one"],
    lean: ["Ising2D.exp_of_i_two_pi_integer_is_one"],
    symbolUses: [{ from: "real_cos_sin_and_pi_used_without_proof", tex: String.raw`\pi`, lean: "Real.pi" }],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n\in\mathbb Z`),
        ". Here ",
        math(String.raw`\pi`),
        " is the pi of ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        "; ",
        math(String.raw`\iota_{\mathbb Z\to\mathbb R}`),
        " is the inclusion of ",
        ref("inclusion_zz_to_rr"),
        "; ",
        math(String.raw`2`),
        " is ",
        ref("def_real_two"),
        "'s ",
        math(String.raw`2\in\mathbb R`),
        "; ",
        math(String.raw`2\pi\,\iota_{\mathbb Z\to\mathbb R}(n)\in\mathbb R`),
        " is the product in ",
        math(String.raw`\mathbb R`),
        ", ",
        math(String.raw`(2\cdot\pi)\cdot\iota_{\mathbb Z\to\mathbb R}(n)`),
        "; for ",
        math(String.raw`r\in\mathbb R`),
        ", ",
        math(String.raw`r_{\mathbb C}`),
        " is the image under ",
        ref("inclusion_rr_to_cc"),
        "; ",
        math(String.raw`i`),
        " is the imaginary unit of ",
        ref("def_imaginary_unit"),
        "; and ",
        math(String.raw`\exp`),
        " is the exp of a complex number of ",
        ref("def_scalar_exp"),
        ". Then",
      ]),
      displayMath(String.raw`\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\bigr)=1_{\mathbb C}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "As a preparation, we show ",
        math(String.raw`\exp\bigl(i(2\pi)_{\mathbb C}\bigr)=1_{\mathbb C}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl(i(2\pi)_{\mathbb C}\bigr)
&=\exp\bigl(i(\pi+\pi)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{real_sum_of_two_equal_terms_is_twice}\ (a\to\pi)\ \text{from right to left}\bigr)\\
&=\exp\bigl(i(\pi_{\mathbb C}+\pi_{\mathbb C})\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a\to\pi,\ b\to\pi)\ \text{from right to left}\bigr)\\
&=\exp(i\pi_{\mathbb C}+i\pi_{\mathbb C})
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity})\\
&=\exp(i\pi_{\mathbb C})\exp(i\pi_{\mathbb C})
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K\to\mathbb C,\ x\to i\pi_{\mathbb C},\ y\to i\pi_{\mathbb C})\ \text{from right to left}\bigr)\\
&=(-1_{\mathbb C})(-1_{\mathbb C})
&&(\because\ \blkref{exp_of_i_pi_is_minus_one}\ \text{applied at 2 places})\\
&=1_{\mathbb C}
&&(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc})
\end{aligned}`),
      paragraph([
        "First we prove the case ",
        math(String.raw`n\in\mathbb Z_{\ge 0}`),
        " by induction on ",
        math(String.raw`n`),
        ". For ",
        math(String.raw`n=0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(0))_{\mathbb C}\bigr)
&=\exp\bigl(i(2\pi\cdot 0)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{:}\ \iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}):=0_{\mathbb R}\bigr)\\
&=\exp\bigl(i(0)_{\mathbb C}\bigr)
&&(\because\ \blkref{real_times_zero_is_zero}\ (x\to 2\pi))\\
&=\exp(i\,0_{\mathbb C})
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{: the shorthand}\ 0_{\mathbb C}=(0)_{\mathbb C}\bigr)\\
&=\exp(0_{\mathbb C})
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z\to i))\\
&=1_{\mathbb C}
&&(\because\ \blkref{scalar_exp_zero}\ (K\to\mathbb C))
\end{aligned}`),
      paragraph([
        "Assuming the claim for ",
        math(String.raw`n\in\mathbb Z_{\ge 0}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n+1))_{\mathbb C}\bigr)
&=\exp\bigl(i\bigl(2\pi\,(\iota_{\mathbb Z\to\mathbb R}(n)+1)\bigr)_{\mathbb C}\bigr)
&&(\because\ \blkref{inclusion_zz_to_rr_of_successor})\\
&=\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n)+2\pi\cdot 1)_{\mathbb C}\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&=\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n)+2\pi)_{\mathbb C}\bigr)
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{in the form}\ x\cdot 1 = x\ (x \to 2\pi)\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&=\exp\bigl(i\bigl((2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}+(2\pi)_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a\to 2\pi\,\iota_{\mathbb Z\to\mathbb R}(n),\ b\to 2\pi)\ \text{from right to left}\bigr)\\
&=\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}+i(2\pi)_{\mathbb C}\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity})\\
&=\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\bigr)\exp\bigl(i(2\pi)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K\to\mathbb C,\ x\to i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C},\ y\to i(2\pi)_{\mathbb C})\ \text{from right to left}\bigr)\\
&=1_{\mathbb C}\exp\bigl(i(2\pi)_{\mathbb C}\bigr)
&&(\because\ \text{the induction hypothesis})\\
&=1_{\mathbb C}\,1_{\mathbb C}
&&(\because\ \text{the preparation above})\\
&=1_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})
\end{aligned}`),
      paragraph([
        "so the claim also holds for ",
        math(String.raw`n+1`),
        ".",
      ]),
      paragraph([
        "Next we prove the case ",
        math(String.raw`n<0`),
        ". Take ",
        math(String.raw`n=-m`),
        " with ",
        math(String.raw`m\in\mathbb Z_{\ge 1}`),
        ", and set ",
        math(String.raw`u:=i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\in\mathbb C`),
        " and ",
        math(String.raw`v:=i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(m))_{\mathbb C}\in\mathbb C`),
        ". Since ",
        math(String.raw`m\in\mathbb Z_{\ge 0}`),
        ", the case shown above gives ",
        math(String.raw`\exp(v)=1_{\mathbb C}`),
        ". Moreover,",
      ]),
      displayMath(String.raw`\begin{aligned}
u+v
&=i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}+i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(m))_{\mathbb C}
&&(\because\ u,\ v\ \text{by definition})\\
&=i\bigl((2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}+(2\pi\,\iota_{\mathbb Z\to\mathbb R}(m))_{\mathbb C}\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity, from right to left})\\
&=i\bigl(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n)+2\pi\,\iota_{\mathbb Z\to\mathbb R}(m)\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a\to 2\pi\,\iota_{\mathbb Z\to\mathbb R}(n),\ b\to 2\pi\,\iota_{\mathbb Z\to\mathbb R}(m))\bigr)\\
&=i\bigl(2\pi\,(\iota_{\mathbb Z\to\mathbb R}(n)+\iota_{\mathbb Z\to\mathbb R}(m))\bigr)_{\mathbb C}
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity (}\blkref{set_and_algebra_notation}\text{), from right to left}\bigr)\\
&=i\bigl(2\pi\,(-\iota_{\mathbb Z\to\mathbb R}(m)+\iota_{\mathbb Z\to\mathbb R}(m))\bigr)_{\mathbb C}
&&\bigl(\because\ n=-m\ \text{and}\ \blkref{inclusion_zz_to_rr}\ \text{:}\ \iota_{\mathbb Z\to\mathbb R}(-m):=-\iota_{\mathbb Z\to\mathbb R}(m)\bigr)\\
&=i(2\pi\cdot 0)_{\mathbb C}
&&\bigl(\because\ \mathbb{R}\ \text{: additive inverse}\ (-x)+x=0\ (x\to\iota_{\mathbb Z\to\mathbb R}(m))\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&=i(0)_{\mathbb C}
&&(\because\ \blkref{real_times_zero_is_zero}\ (x\to 2\pi))\\
&=i\,0_{\mathbb C}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{: the shorthand}\ 0_{\mathbb C}=(0)_{\mathbb C}\bigr)\\
&=0_{\mathbb C}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z\to i))
\end{aligned}`),
      paragraph(["holds. Using these,"]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\bigr)
&=\exp(u)
&&(\because\ u\ \text{by definition})\\
&=\exp(u)\,1_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, from right to left})\\
&=\exp(u)\exp(v)
&&(\because\ \text{the above}\ \exp(v)=1_{\mathbb C}\ \text{from right to left})\\
&=\exp(u+v)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K\to\mathbb C,\ x\to u,\ y\to v)\bigr)\\
&=\exp(0_{\mathbb C})
&&(\because\ \text{the chain above})\\
&=1_{\mathbb C}
&&(\because\ \blkref{scalar_exp_zero}\ (K\to\mathbb C))
\end{aligned}`),
      paragraph([
        "holds. Since each element of ",
        math(String.raw`\mathbb Z`),
        " either lies in ",
        math(String.raw`\mathbb Z_{\ge 0}`),
        " or satisfies ",
        math(String.raw`n<0`),
        ", the claim holds for all ",
        math(String.raw`n\in\mathbb Z`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 代表の指示「上記のような複素数のexpの性質は代数的性質とした方が流れとして自然なイメージなのでちょっと整理し直して」で置いた。exp(2πin) = 1 を、cos・sin の周期性ではなく、exp(iπ) = −1 と exp の積の公式 scalar_exp_product から示す主張にした。n ≥ 0 は n についての帰納法、n < 0 は exp(u)exp(v) = exp(u+v) = exp(0) で n ≥ 0 の場合へ帰着させた。",
        "2026-12-13: n = 0 の鎖と n < 0 の u + v の鎖で、real_times_zero_is_zero と (0)_ℂ = 0_ℂ（inclusion_rr_to_cc）を一行で使っていた行を、(0)_ℂ を経る二行に分けた。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_finite_geometric_sum_in_cc",
    kind: "claim",
    title: { tex: String.raw`\sum_{j=1}^{n}r^j=\frac{r\,(1_{\mathbb C}-r^n)}{1_{\mathbb C}-r}` },
    labels: ["finite_geometric_sum_in_cc"],
    lean: ["Ising2D.finite_geometric_sum_in_cc"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`r\in\mathbb C`),
        " with ",
        math(String.raw`r\neq 1_{\mathbb C}`),
        ", and let ",
        math(String.raw`n\in\mathbb Z_{\ge 1}`),
        ". Here ",
        math(String.raw`1_{\mathbb C}=(1,0)`),
        " and ",
        math(String.raw`0_{\mathbb C}=(0,0)`),
        " are the images under ",
        ref("inclusion_rr_to_cc"),
        " of ",
        math(String.raw`1,0\in\mathbb R`),
        "; the powers ",
        math(String.raw`r^j`),
        " and ",
        math(String.raw`r^n`),
        " are powers of ",
        ref("def_power_of_complex_number"),
        "; the sum on the left-hand side is the finite sum of ",
        ref("def_finite_sum_of_complex_numbers"),
        "; the difference is the difference of ",
        ref("def_complex_difference"),
        "; and the product is the product of ",
        ref("definition_of_cc"),
        ". Then ",
        math(String.raw`1_{\mathbb C}-r\in\mathbb C^{\times}`),
        " (",
        ref("def_nonzero_complex_numbers"),
        "), and",
      ]),
      displayMath(String.raw`\sum_{j=1}^{n}r^j=\frac{r\,(1_{\mathbb C}-r^n)}{1_{\mathbb C}-r}`),
      paragraph([
        "holds. The right-hand side is the quotient of ",
        ref("def_complex_quotient"),
        " (",
        math(String.raw`z\to r\,(1_{\mathbb C}-r^n)`),
        ", ",
        math(String.raw`w\to 1_{\mathbb C}-r`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "First we show ",
        math(String.raw`1_{\mathbb C}-r\in\mathbb C^{\times}`),
        ". Suppose ",
        math(String.raw`1_{\mathbb C}-r=0_{\mathbb C}`),
        "; then",
      ]),
      displayMath(String.raw`\begin{aligned}
r
&=0_{\mathbb C}+r
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z\to r)\ \text{from right to left})\\
&=(1_{\mathbb C}-r)+r
&&(\because\ \text{assumption}\ 1_{\mathbb C}-r=0_{\mathbb C})\\
&=\bigl(1_{\mathbb C}+(-r)\bigr)+r
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to 1_{\mathbb C},\ w\to r)\bigr)\\
&=1_{\mathbb C}+\bigl((-r)+r\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition})\\
&=1_{\mathbb C}+0_{\mathbb C}
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x\to r))\\
&=1_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: additive identity})
\end{aligned}`),
      paragraph([
        "which contradicts ",
        math(String.raw`r\neq 1_{\mathbb C}`),
        ". Hence ",
        math(String.raw`1_{\mathbb C}-r\neq 0_{\mathbb C}=(0,0)`),
        " (",
        ref("inclusion_rr_to_cc"),
        "), and by ",
        ref("def_nonzero_complex_numbers"),
        ", ",
        math(String.raw`1_{\mathbb C}-r\in\mathbb C^{\times}`),
        ". In particular, the inverse in ",
        ref("multiplicative_group_of_cc"),
        ", ",
        math(String.raw`(1_{\mathbb C}-r)^{-1}`),
        ", and the quotient on the right-hand side of the claim are defined.",
      ]),
      paragraph([
        "Next we note ",
        math(String.raw`r^1=r`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
r^1
&=r^0\,r
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1}:=z^m\,z\ (z\to r,\ m\to 0)\bigr)\\
&=1_{\mathbb C}\,r
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^0:=1_{\mathbb C}\ (z\to r)\bigr)\\
&=r
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})
\end{aligned}`),
      paragraph([
        "We prove the equality of the claim by induction on ",
        math(String.raw`n`),
        ". For ",
        math(String.raw`n=1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1}r^j
&=r^1
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\ \text{:}\ \textstyle\sum_{j=1}^{1}z_j:=z_1\ (z_j\to r^j)\bigr)\\
&=r
&&(\because\ \text{the above}\ r^1=r)\\
&=r\,1_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, from right to left})\\
&=r\bigl((1_{\mathbb C}-r)(1_{\mathbb C}-r)^{-1}\bigr)
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{: inverse}\ (1_{\mathbb C}-r\in\mathbb C^{\times})\ \text{from right to left}\bigr)\\
&=\bigl(r\,(1_{\mathbb C}-r)\bigr)(1_{\mathbb C}-r)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication, from right to left})\\
&=\bigl(r\,(1_{\mathbb C}-r^1)\bigr)(1_{\mathbb C}-r)^{-1}
&&(\because\ \text{the above}\ r^1=r\ \text{applied inside}\ 1_{\mathbb C}-r\ \text{to its}\ r\ \text{, from right to left})\\
&=\frac{r\,(1_{\mathbb C}-r^1)}{1_{\mathbb C}-r}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to r\,(1_{\mathbb C}-r^1),\ w\to 1_{\mathbb C}-r)\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assume the equality of the claim for ",
        math(String.raw`n\in\mathbb Z_{\ge 1}`),
        ". First we simplify the numerator.",
      ]),
      displayMath(String.raw`\begin{aligned}
r\,(1_{\mathbb C}-r^n)+r^{n+1}(1_{\mathbb C}-r)
&=r\bigl(1_{\mathbb C}+(-r^n)\bigr)+r^{n+1}\bigl(1_{\mathbb C}+(-r)\bigr)
&&\bigl(\because\ \blkref{def_complex_difference}\ \text{applied at 2 places}\bigr)\\
&=\bigl(r\,1_{\mathbb C}+r(-r^n)\bigr)+\bigl(r^{n+1}1_{\mathbb C}+r^{n+1}(-r)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity, applied at 2 places})\\
&=\bigl(r+r(-r^n)\bigr)+\bigl(r^{n+1}+r^{n+1}(-r)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, applied at 2 places})\\
&=\bigl(r+(-(r\,r^n))\bigr)+\bigl(r^{n+1}+(-(r^{n+1}r))\bigr)
&&(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ \text{applied at 2 places})\\
&=\bigl(r+(-(r^n\,r))\bigr)+\bigl(r^{n+1}+(-(r^{n+1}r))\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication})\\
&=\bigl(r+(-r^{n+1})\bigr)+\bigl(r^{n+1}+(-(r^{n+1}r))\bigr)
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1}:=z^m\,z\ (z\to r,\ m\to n)\ \text{from right to left}\bigr)\\
&=r+\Bigl((-r^{n+1})+\bigl(r^{n+1}+(-(r^{n+1}r))\bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition})\\
&=r+\Bigl(\bigl((-r^{n+1})+r^{n+1}\bigr)+(-(r^{n+1}r))\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition, from right to left})\\
&=r+\bigl(0_{\mathbb C}+(-(r^{n+1}r))\bigr)
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x\to r^{n+1}))\\
&=r+(-(r^{n+1}r))
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z\to-(r^{n+1}r)))\\
&=r+(-(r\,r^{n+1}))
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication})\\
&=r\,1_{\mathbb C}+(-(r\,r^{n+1}))
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, from right to left})\\
&=r\,1_{\mathbb C}+r(-r^{n+1})
&&\bigl(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z\to r,\ w\to r^{n+1})\ \text{from right to left}\bigr)\\
&=r\bigl(1_{\mathbb C}+(-r^{n+1})\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity, from right to left})\\
&=r\,(1_{\mathbb C}-r^{n+1})
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to 1_{\mathbb C},\ w\to r^{n+1})\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph(["Using this,"]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{n+1}r^j
&=\Bigl(\sum_{j=1}^{n}r^j\Bigr)+r^{n+1}
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (z_j\to r^j,\ m\to n)\bigr)\\
&=\frac{r\,(1_{\mathbb C}-r^n)}{1_{\mathbb C}-r}+r^{n+1}
&&(\because\ \text{the induction hypothesis})\\
&=\bigl(r\,(1_{\mathbb C}-r^n)\bigr)(1_{\mathbb C}-r)^{-1}+r^{n+1}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to r\,(1_{\mathbb C}-r^n),\ w\to 1_{\mathbb C}-r)\bigr)\\
&=\bigl(r\,(1_{\mathbb C}-r^n)\bigr)(1_{\mathbb C}-r)^{-1}+r^{n+1}1_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, from right to left})\\
&=\bigl(r\,(1_{\mathbb C}-r^n)\bigr)(1_{\mathbb C}-r)^{-1}+r^{n+1}\bigl((1_{\mathbb C}-r)(1_{\mathbb C}-r)^{-1}\bigr)
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{: inverse}\ (1_{\mathbb C}-r\in\mathbb C^{\times})\ \text{from right to left}\bigr)\\
&=\bigl(r\,(1_{\mathbb C}-r^n)\bigr)(1_{\mathbb C}-r)^{-1}+\bigl(r^{n+1}(1_{\mathbb C}-r)\bigr)(1_{\mathbb C}-r)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication, from right to left})\\
&=\bigl(r\,(1_{\mathbb C}-r^n)+r^{n+1}(1_{\mathbb C}-r)\bigr)(1_{\mathbb C}-r)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: right distributivity, from right to left})\\
&=\bigl(r\,(1_{\mathbb C}-r^{n+1})\bigr)(1_{\mathbb C}-r)^{-1}
&&(\because\ \text{the simplification of the numerator above})\\
&=\frac{r\,(1_{\mathbb C}-r^{n+1})}{1_{\mathbb C}-r}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to r\,(1_{\mathbb C}-r^{n+1}),\ w\to 1_{\mathbb C}-r)\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "so the claim also holds for ",
        math(String.raw`n+1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 代表の指示「上記のような複素数のexpの性質は代数的性質とした方が流れとして自然なイメージなのでちょっと整理し直して」で置いた。exp_sum の (b) が「等比数列の和の公式（r ≠ 1）」を根拠のブロック無しに使っていたので、ℂ の有限和・冪・商の定義と体の公理から帰納法で示す主張にした。商が定まるための 1_ℂ − r ∈ ℂ^× も主張に含め、証明の最初に示した。",
      ],
    },
  },
]);
