import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

export default defineBlocks([
  {
    id: "calculation_formulae_031_definition_abs_arg",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/030_definition_絶対値と偏角_abs_arg.typ", ordinal: 31 },
    title: { text: "絶対値" },
    labels: ["def_complex_absolute_value"],
    lean: ["Ising2D.complex_norm_mk_eq_sqrt_sq_add_sq"],
    statement: [
      paragraph([
        math(String.raw`z=(x,y)\in\mathbb{C}`),
        "（",
        ref("definition_of_cc"),
        "。",
        math(String.raw`x,y\in\mathbb{R}`),
        "）とする。",
        math(String.raw`x^2,y^2`),
        " は ",
        ref("def_power_of_real_number"),
        " の冪（",
        math(String.raw`m=2`),
        "）である。",
      ]),
      displayMath(String.raw`\begin{aligned}
x^2+y^2
&\ge 0+y^2
&&(\because\ \text{実数の平方は非負（}x^2\ge 0\text{）であることと、和が順序を保つこと})\\
&\ge 0+0
&&(\because\ \text{実数の平方は非負（}y^2\ge 0\text{）であることと、和が順序を保つこと})\\
&= 0
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ 0 + p = p\ (p \to 0)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`),
      paragraph([
        "なので ",
        math(String.raw`x^2+y^2\in\mathbb{R}_{\ge 0}`),
        " である。",
        math(String.raw`|\cdot| : \mathbb{C} \to \mathbb{R}_{\geq 0}`),
        " を",
      ]),
      displayMath(String.raw`|z| := \sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}`),
      paragraph([
        "と定め、",
        math(String.raw`z`),
        " の絶対値と呼ぶ。右辺は ",
        ref("definition_of_sqrt_r_positive"),
        " の平方根である。",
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
    title: { text: "絶対値の基本性質" },
    labels: ["abs_basic_properties"],
    lean: ["Ising2D.abs_basic_properties_sq", "Ising2D.abs_basic_properties_sqrt_zero_sq_add_zero_sq", "Ising2D.abs_basic_properties_eq_zero_iff", "Ising2D.abs_basic_properties_nonneg_eq_of_sq_eq", "Ising2D.abs_basic_properties_nonneg_le_of_sq_le", "Ising2D.abs_basic_properties_mul", "Ising2D.abs_basic_properties_lagrange_identity", "Ising2D.abs_basic_properties_cauchy_schwarz", "Ising2D.abs_basic_properties_add_le", "Ising2D.abs_basic_properties_ofReal"],
    statement: [
      paragraph([
        ref("def_complex_absolute_value"),
        " の絶対値 ",
        math(String.raw`|\cdot| : \mathbb{C}\to\mathbb{R}_{\ge 0}`),
        " について、次が成り立つ。",
      ]),
      list([
        [
          "(1) ",
          math(String.raw`z=(x,y)\in\mathbb{C}`),
          " について ",
          math(String.raw`|z|^2=x^2+y^2`),
          "。",
        ],
        [
          "(2) ",
          math(String.raw`z\in\mathbb{C}`),
          " について ",
          math(String.raw`|z|=0\iff z=0_{\mathbb{C}}`),
          "。",
        ],
        [
          "(3) ",
          math(String.raw`z_1,z_2\in\mathbb{C}`),
          " について ",
          math(String.raw`|z_1z_2|=|z_1|\,|z_2|`),
          "。",
        ],
        [
          "(4) ",
          math(String.raw`z_1,z_2\in\mathbb{C}`),
          " について ",
          math(String.raw`|z_1+z_2|\le|z_1|+|z_2|`),
          "。",
        ],
        [
          "(5) ",
          math(String.raw`x\in\mathbb{R}`),
          " について ",
          math(String.raw`|\iota_{\mathbb{R}\to\mathbb{C}}(x)|=|x|`),
          "（右辺は ",
          ref("def_real_absolute_value"),
          " の実数の絶対値）。",
        ],
      ]),
      paragraph([
        "ここで ",
        math(String.raw`\mathbb{C}`),
        " の加法は ",
        ref("definition_of_cc"),
        " の和（",
        math(String.raw`\mathbf{R}^2`),
        " の成分ごとの和）である。",
      ]),
    ],
    proof: [
      paragraph([
        "証明の中で使うものを先に置く。",
        math(String.raw`z=(x,y)\in\mathbb{C}`),
        "、",
        math(String.raw`z_1=(a,b)\in\mathbb{C}`),
        "、",
        math(String.raw`z_2=(c,d)\in\mathbb{C}`),
        " と書く（",
        math(String.raw`x,y,a,b,c,d\in\mathbb{R}`),
        "）。",
      ]),
      paragraph([
        "平方根の言い換え。",
        ref("definition_of_sqrt_r_positive"),
        " の文字 ",
        math(String.raw`x,y`),
        " を、この証明の ",
        math(String.raw`x,y`),
        " と区別するため ",
        math(String.raw`s,u`),
        " と書く。すなわち ",
        math(String.raw`s\in\mathbb{R}_{\ge 0}`),
        " について、",
        math(String.raw`\sqrt{s}^{(\mathbb{R}_{\ge 0})}`),
        " は ",
        math(String.raw`u\ge 0`),
        " かつ ",
        math(String.raw`u^2=s`),
        " を満たす唯一の ",
        math(String.raw`u`),
        " である。",
      ]),
      paragraph([
        "非負実数の平方の比較。",
        math(String.raw`u,v\in\mathbb{R}_{\ge 0}`),
        " について ",
        math(String.raw`u^2\le v^2`),
        " ならば ",
        math(String.raw`u\le v`),
        " である。対偶を示す。",
        math(String.raw`u>v\ (\ge 0)`),
        " とすると ",
        math(String.raw`u>0`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
u^2
&= u\cdot u
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to u))\\
&> v\cdot u
&&(\because\ u>v\ \text{と}\ u>0\text{。正の元を掛けても大小は保たれる})\\
&\ge v\cdot v
&&(\because\ u\ge v\ \text{と}\ v\ge 0\text{。非負の元を掛けても大小は保たれる})\\
&= v^2
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to v)\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "であるから ",
        math(String.raw`u^2>v^2`),
        " である。とくに ",
        math(String.raw`u,v\ge 0`),
        " かつ ",
        math(String.raw`u^2=v^2`),
        " ならば ",
        math(String.raw`u\le v`),
        " かつ ",
        math(String.raw`v\le u`),
        " より ",
        math(String.raw`u=v`),
        " である。",
      ]),
      paragraph([
        "以下、5 つの主張を順に示す。",
      ]),
      paragraph([
        "(1) 絶対値の平方。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|z|^2
&= \left(\sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}\right)^2
&&(\because\ \blkref{def_complex_absolute_value})\\
&= x^2+y^2
&&(\because\ x^2+y^2\ge 0\ \text{（}\blkref{def_complex_absolute_value}\text{）なので}\ \blkref{definition_of_sqrt_r_positive}\ \text{の}\ u^2 = s\ (s \to x^2+y^2,\ u \to \sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}))
\end{aligned}`,
      ),
      paragraph([
        "(2) 絶対値が ",
        math(String.raw`0`),
        " であることと ",
        math(String.raw`z=0_{\mathbb{C}}`),
        " であることの同値。2 つの向きを別々に示す。",
      ]),
      paragraph([
        math(String.raw`|z|=0`),
        " とすると、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x^2+y^2
&= |z|^2
&&(\because\ \text{上で示した (1) の絶対値の平方})\\
&= 0^2
&&(\because\ \text{仮定}\ |z|=0)\\
&= 0\cdot 0
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to 0))\\
&= 0
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to 0))
\end{aligned}`,
      ),
      paragraph([
        "である。これを使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x^2
&= x^2+0
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ p + 0 = p\ (p \to x^2)\ \text{（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}\bigr)\\
&\le x^2+y^2
&&(\because\ \text{実数の平方は非負（}y^2\ge 0\text{）であることと、和が順序を保つこと})\\
&= 0
&&(\because\ \text{上の鎖})
\end{aligned}`,
      ),
      paragraph([
        "であり、実数の平方は非負なので ",
        math(String.raw`0\le x^2`),
        " でもあるから ",
        math(String.raw`x^2=0`),
        " である。ここで ",
        math(String.raw`x\neq 0`),
        " とすると",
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
        "となり ",
        math(String.raw`x^2=0`),
        " に反するので、",
        math(String.raw`x=0`),
        " である。",
        math(String.raw`x`),
        " と ",
        math(String.raw`y`),
        " の役割を入れ替えて同じ議論を行うと（",
        math(String.raw`y^2=0+y^2\le x^2+y^2`),
        " を使う）",
        math(String.raw`y=0`),
        " である。よって ",
        math(String.raw`z=(0,0)=0_{\mathbb{C}}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）である。逆に ",
        math(String.raw`z=0_{\mathbb{C}}=(0,0)`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）とすると、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|z|
&= \sqrt{0^2+0^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{def_complex_absolute_value}\ \text{と}\ z=(0,0))\\
&= \sqrt{0\cdot 0+0\cdot 0}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to 0)\ \text{を 2 箇所へ適用})\\
&= \sqrt{0+0}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to 0)\ \text{を 2 箇所へ適用})\\
&= \sqrt{0}^{(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ 0 + p = p\ (p \to 0)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= 0
&&(\because\ \blkref{sqrt_of_real_zero_is_zero})
\end{aligned}`,
      ),
      paragraph([
        "(3) 積の絶対値。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|z_1z_2|^2
&= \left|(ac-bd,\ ad+bc)\right|^2
&&(\because\ \blkref{definition_of_cc}\ \text{の積})\\
&= (ac-bd)^2+(ad+bc)^2
&&(\because\ \text{上で示した絶対値の平方})\\
&= (a^2+b^2)(c^2+d^2)
&&(\because\ \blkref{product_of_sums_of_two_squares_identity})\\
&= |z_1|^2|z_2|^2
&&(\because\ \text{上で示した絶対値の平方。2 箇所へ適用})\\
&= \left(|z_1|\,|z_2|\right)^2
&&(\because\ \mathbb{R}\ \text{の積の可換律と結合律})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`|z_1z_2|\ge 0`),
        " かつ ",
        math(String.raw`|z_1|\,|z_2|\ge 0`),
        " であるから、上で示した非負実数の平方の比較より ",
        math(String.raw`|z_1z_2|=|z_1|\,|z_2|`),
        " である。",
      ]),
      paragraph([
        "Lagrange の恒等式。",
        math(String.raw`a,b,c,d\in\mathbb{R}`),
        " について次が成り立つ。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(ac+bd)^2+(ad-bc)^2
&= \left(a^2c^2+2abcd+b^2d^2\right)+\left(a^2d^2-2abcd+b^2c^2\right)
&&(\because\ \mathbb{R}\ \text{の分配律。2 箇所へ適用})\\
&= \left(a^2c^2+b^2d^2+a^2d^2+b^2c^2\right)+\left(2abcd+(-2abcd)\right)
&&(\because\ \mathbb{R}\ \text{の和の可換律と結合律})\\
&= \left(a^2c^2+b^2d^2+a^2d^2+b^2c^2\right)+0
&&(\because\ -2abcd\ \text{は}\ 2abcd\ \text{の和の逆元})\\
&= a^2c^2+b^2d^2+a^2d^2+b^2c^2
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ p + 0 = p\ (p \to a^2c^2+b^2d^2+a^2d^2+b^2c^2)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= (a^2+b^2)(c^2+d^2)
&&(\because\ \mathbb{R}\ \text{の分配律})
\end{aligned}`,
      ),
      paragraph([
        "Cauchy--Schwarz の不等式（2 成分の場合）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(ac+bd)^2
&\le (ac+bd)^2+(ad-bc)^2
&&(\because\ \mathbb{R}\ \text{では平方は非負であることと、和が順序を保つこと})\\
&= (a^2+b^2)(c^2+d^2)
&&(\because\ \text{上で示した Lagrange の恒等式})\\
&= |z_1|^2|z_2|^2
&&(\because\ \text{上で示した絶対値の平方。2 箇所へ適用})\\
&= \left(|z_1|\,|z_2|\right)^2
&&(\because\ \mathbb{R}\ \text{の積の可換律と結合律})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`ac+bd\le 0`),
        " のときは ",
        math(String.raw`ac+bd\le 0\le|z_1|\,|z_2|`),
        " である。",
        math(String.raw`ac+bd>0`),
        " のときは、上で示した非負実数の平方の比較を ",
        math(String.raw`u=ac+bd`),
        "、",
        math(String.raw`v=|z_1|\,|z_2|`),
        " に適用して ",
        math(String.raw`ac+bd\le|z_1|\,|z_2|`),
        " である。いずれの場合も",
      ]),
      displayMath(String.raw`ac+bd\le|z_1|\,|z_2|`),
      paragraph([
        "が成り立つ。",
      ]),
      paragraph([
        "(4) 三角不等式。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|z_1+z_2|^2
&= \left|(a+c,\ b+d)\right|^2
&&(\because\ \blkref{definition_of_cc}\ \text{の和})\\
&= (a+c)^2+(b+d)^2
&&(\because\ \text{上で示した絶対値の平方})\\
&= \left(a^2+b^2\right)+\left(c^2+d^2\right)+2(ac+bd)
&&(\because\ \mathbb{R}\ \text{の分配律と、和の可換律・結合律})\\
&= |z_1|^2+|z_2|^2+2(ac+bd)
&&(\because\ \text{上で示した絶対値の平方。2 箇所へ適用})\\
&\le |z_1|^2+|z_2|^2+2|z_1|\,|z_2|
&&(\because\ \text{上で示した Cauchy--Schwarz の不等式の両辺に }2>0\ (\blkref{real_zero_less_than_two})\text{ を掛けることと、和が順序を保つこと})\\
&= \left(|z_1|+|z_2|\right)^2
&&(\because\ \mathbb{R}\ \text{の分配律})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`|z_1+z_2|\ge 0`),
        " かつ ",
        math(String.raw`|z_1|+|z_2|\ge 0`),
        " であるから、上で示した非負実数の平方の比較より ",
        math(String.raw`|z_1+z_2|\le|z_1|+|z_2|`),
        " である。",
      ]),
      paragraph([
        "(5) 実数の絶対値との一致。",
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
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ p + 0 = p\ (p \to x^2)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "あとは ",
        math(String.raw`x`),
        " の符号で場合を分ける。",
        math(String.raw`x\ge 0`),
        " のときは",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sqrt{x^2}^{(\mathbb{R}_{\ge 0})}
&= x
&&(\because\ x\ge 0\ \text{であり}\ x^2=x^2\text{。}\blkref{definition_of_sqrt_r_positive}\ (s \to x^2)\ \text{のただ一つの元}\ u\ \text{は}\ x\ \text{（}\blkref{sqrt_nonnegative_existence_uniqueness}\text{ の一意性）})\\
&= |x|
&&(\because\ \blkref{def_real_absolute_value}\ \text{の}\ x\ge 0\ \text{の場合を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`x<0`),
        " のときは",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sqrt{x^2}^{(\mathbb{R}_{\ge 0})}
&= \sqrt{x\cdot x}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to x))\\
&= \sqrt{(-x)\cdot(-x)}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{real_negation_times_negation_is_product}\ (a\to x,\ b\to x)\ \text{を右辺から左辺へ})\\
&= \sqrt{(-x)^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to -x)\ \text{を右辺から左辺へ})\\
&= -x
&&(\because\ x<0\ \text{なので}\ -x\ge 0\ \text{であり}\ (-x)^2=(-x)^2\text{。}\blkref{definition_of_sqrt_r_positive}\ (s \to (-x)^2)\ \text{のただ一つの元}\ u\ \text{は}\ -x\ \text{（}\blkref{sqrt_nonnegative_existence_uniqueness}\text{ の一意性）})\\
&= |x|
&&(\because\ \blkref{def_real_absolute_value}\ \text{の}\ x<0\ \text{の場合を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "である。いずれの場合も ",
        math(String.raw`\left|\iota_{\mathbb{R}\to\mathbb{C}}(x)\right|=|x|`),
        " である。",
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
  // 旧 calculation_formulae_037（arg 計算のコツ）は計算の進め方の助言であって主張ではないため、
  // notes/000_calculation_formulae.ts（targets: arg_of_product_of_complex_numbers）へ移設した。
  {
    id: "calculation_formulae_claim_double_negation_in_cc",
    kind: "claim",
    title: { tex: String.raw`-(-z)=z` },
    labels: ["double_negation_in_cc"],
    lean: ["Ising2D.complex_double_negation"],
    statement: [
      paragraph([
        math(String.raw`z\in\mathbb C`),
        " とする。",
        math(String.raw`-z`),
        "・",
        math(String.raw`-(-z)`),
        " は ",
        ref("multiply_by_minus_one"),
        " の符号反転である。このとき",
      ]),
      displayMath(String.raw`-(-z)=z`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`-1_{\mathbb C},1_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=-1,1`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
-(-z)
&=(-1_{\mathbb C})(-z)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to-z)\bigr)\\
&=(-1_{\mathbb C})\bigl((-1_{\mathbb C})z\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to z)\bigr)\\
&=\bigl((-1_{\mathbb C})(-1_{\mathbb C})\bigr)z
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ}\bigr)\\
&=1_{\mathbb C}z
&&\bigl(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc}\bigr)\\
&=z
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元}\bigr)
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
        math(String.raw`a,b\in\mathbb C`),
        " とする。差は ",
        ref("def_complex_difference"),
        " の差、",
        math(String.raw`-(a-b)`),
        " は ",
        ref("multiply_by_minus_one"),
        " の符号反転である。このとき",
      ]),
      displayMath(String.raw`b-a=-(a-b)`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`-1_{\mathbb C},1_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=-1,1`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
b-a
&=b+(-a)
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to b,\ w\to a)\bigr)\\
&=(-a)+b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の可換律}\bigr)\\
&=(-a)+1_{\mathbb C}b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ}\bigr)\\
&=(-a)+\bigl((-1_{\mathbb C})(-1_{\mathbb C})\bigr)b
&&\bigl(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc}\ \text{を右辺から左辺へ}\bigr)\\
&=(-a)+(-1_{\mathbb C})\bigl((-1_{\mathbb C})b\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}\bigr)\\
&=(-a)+(-1_{\mathbb C})(-b)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to b)\ \text{を右辺から左辺へ}\bigr)\\
&=(-1_{\mathbb C})a+(-1_{\mathbb C})(-b)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to a)\bigr)\\
&=(-1_{\mathbb C})\bigl(a+(-b)\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の左からの分配律を右辺から左辺へ}\bigr)\\
&=-\bigl(a+(-b)\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to a+(-b))\ \text{を右辺から左辺へ}\bigr)\\
&=-(a-b)
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to a,\ w\to b)\ \text{を右辺から左辺へ}\bigr)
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
        math(String.raw`z,w\in\mathbb C`),
        " とする。",
        math(String.raw`-w`),
        "・",
        math(String.raw`-(zw)`),
        " は ",
        ref("multiply_by_minus_one"),
        " の符号反転である。このとき",
      ]),
      displayMath(String.raw`z(-w)=-(zw)`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
z(-w)
&= z\bigl((-1_{\mathbb{C}})\,w\bigr)
   &&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to w)\bigr)\\
&= \bigl(z\,(-1_{\mathbb{C}})\bigr)\,w
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ})\\
&= \bigl((-1_{\mathbb{C}})\,z\bigr)\,w
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (-1_{\mathbb{C}})\,(zw)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= -(zw)
   &&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to zw)\ \text{を右辺から左辺へ}\bigr)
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
        math(String.raw`z,w\in\mathbb C`),
        " とする。",
        math(String.raw`-z`),
        "・",
        math(String.raw`-(zw)`),
        " は ",
        ref("multiply_by_minus_one"),
        " の符号反転である。このとき",
      ]),
      displayMath(String.raw`(-z)\,w=-(zw)`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(-z)\,w
&= \bigl((-1_{\mathbb{C}})\,z\bigr)\,w
   &&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to z)\bigr)\\
&= (-1_{\mathbb{C}})\,(zw)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= -(zw)
   &&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to zw)\ \text{を右辺から左辺へ}\bigr)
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
        math(String.raw`x\in\mathbb C`),
        " とする。",
        math(String.raw`-x`),
        " は ",
        ref("multiply_by_minus_one"),
        " の符号反転、",
        math(String.raw`0_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像 ",
        math(String.raw`(0,0)`),
        " である。このとき",
      ]),
      displayMath(String.raw`(-x)+x=0_{\mathbb C}`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`-1_{\mathbb C},1_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=-1,1`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
(-x) + x
&= (-1_{\mathbb{C}})\,x + x
   &&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to x)\bigr)\\
&= (-1_{\mathbb{C}})\,x + 1_{\mathbb{C}}\,x
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ})\\
&= \bigl((-1_{\mathbb{C}}) + 1_{\mathbb{C}}\bigr)\,x
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の右からの分配律を右辺から左辺へ})\\
&= \bigl((-1,0) + (1,0)\bigr)\,x
   &&(\because\ \blkref{inclusion_rr_to_cc}\ \text{を 2 箇所へ同時適用}\text{。}\blkref{real_negation_of_zero_is_zero})\\
&= (-1+1,\ 0+0)\,x
   &&(\because\ \blkref{definition_of_cc}\ \text{の和})\\
&= (0,0)\,x
   &&(\because\ \mathbb{R}\ \text{の四則})\\
&= 0_{\mathbb{C}}\,x
   &&(\because\ \blkref{inclusion_rr_to_cc}\ \text{を右辺から左辺へ})\\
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
        math(String.raw`\theta\in\mathbb R`),
        " とし、",
        math(String.raw`i \in \mathbb{C}`),
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位とする。",
        math(String.raw`-\theta\in\mathbb R`),
        " は ",
        math(String.raw`\mathbb R`),
        " の符号反転、",
        math(String.raw`r\in\mathbb R`),
        " に対し ",
        math(String.raw`r_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像、",
        math(String.raw`-(i\theta_{\mathbb C})`),
        " は ",
        ref("multiply_by_minus_one"),
        " の符号反転である。このとき",
      ]),
      displayMath(String.raw`i(-\theta)_{\mathbb C}=-(i\theta_{\mathbb C})`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        "鎖の ",
        math(String.raw`-1_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像 ",
        math(String.raw`(-1)_{\mathbb C}`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
i(-\theta)_{\mathbb C}
&= i\bigl((-1)\theta\bigr)_{\mathbb C}
&&\bigl(\because\ \mathbb{R}\ \text{で}\ -a = (-1)a\ \text{（}\mathbb{R}\ \text{は体 }\blkref{set_and_algebra_notation}\text{）}\text{の}\ a \to \theta\text{。}\blkref{real_minus_one_times_is_negation}\bigr)\\
&= i\bigl((-1_{\mathbb{C}})\theta_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to -1,\ b \to \theta)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(i(-1_{\mathbb{C}})\bigr)\theta_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \bigl((-1_{\mathbb{C}})i\bigr)\theta_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (-1_{\mathbb{C}})(i\theta_{\mathbb C})
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= -(i\theta_{\mathbb C})
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to i\theta_{\mathbb C})\ \text{を右辺から左辺へ}\bigr)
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
        math(String.raw`a,b\in\mathbb C`),
        " とする。差は ",
        ref("def_complex_difference"),
        " の差、",
        math(String.raw`2_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=2`),
        " である。このとき",
      ]),
      displayMath(String.raw`(a+b)+(a-b)=2_{\mathbb C}a`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`1_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=1`),
        "、",
        math(String.raw`-b`),
        " は ",
        ref("multiply_by_minus_one"),
        " の符号反転、",
        math(String.raw`0_{\mathbb C}=(0,0)\in\mathbb C`),
        " は ",
        ref("complex_numbers_form_a_field"),
        " の加法の単位元である。",
      ]),
      displayMath(String.raw`\begin{aligned}
(a+b)+(a-b)
&=(a+b)+\bigl(a+(-b)\bigr)
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to a,\ w\to b)\bigr)\\
&=\bigl((a+b)+a\bigr)+(-b)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の結合律を右辺から左辺へ}\bigr)\\
&=\bigl(a+(b+a)\bigr)+(-b)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の結合律}\bigr)\\
&=\bigl(a+(a+b)\bigr)+(-b)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の可換律}\bigr)\\
&=\bigl((a+a)+b\bigr)+(-b)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の結合律を右辺から左辺へ}\bigr)\\
&=(a+a)+\bigl(b+(-b)\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の結合律}\bigr)\\
&=(a+a)+0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の逆元（その直後の段落で}\ -b=(-1_{\mathbb C})b\ \text{が加法の逆元と一致すると示してある）}\bigr)\\
&=a+a
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\bigr)\\
&=1_{\mathbb C}a+1_{\mathbb C}a
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を 2 か所へ右辺から左辺へ}\bigr)\\
&=(1_{\mathbb C}+1_{\mathbb C})a
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の右からの分配律を右辺から左辺へ}\bigr)\\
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
        math(String.raw`a,b\in\mathbb C`),
        " とする。差は ",
        ref("def_complex_difference"),
        " の差、",
        math(String.raw`2_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=2`),
        " である。このとき",
      ]),
      displayMath(String.raw`(a+b)-(a-b)=2_{\mathbb C}b`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`1_{\mathbb C},-1_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=1,-1`),
        "、",
        math(String.raw`-(a-b)`),
        "・",
        math(String.raw`-(a+(-b))`),
        "・",
        math(String.raw`-a`),
        "・",
        math(String.raw`-b`),
        " は ",
        ref("multiply_by_minus_one"),
        " の符号反転、",
        math(String.raw`0_{\mathbb C}=(0,0)\in\mathbb C`),
        " は ",
        ref("complex_numbers_form_a_field"),
        " の加法の単位元である。",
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
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の左からの分配律}\bigr)\\
&=(a+b)+\Bigl((-1_{\mathbb C})a+(-1_{\mathbb C})\bigl((-1_{\mathbb C})b\bigr)\Bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to b)\bigr)\\
&=(a+b)+\Bigl((-1_{\mathbb C})a+\bigl((-1_{\mathbb C})(-1_{\mathbb C})\bigr)b\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ}\bigr)\\
&=(a+b)+\bigl((-1_{\mathbb C})a+1_{\mathbb C}b\bigr)
&&\bigl(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc}\bigr)\\
&=(a+b)+\bigl((-1_{\mathbb C})a+b\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元}\bigr)\\
&=(a+b)+\bigl((-a)+b\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to a)\ \text{を右辺から左辺へ}\bigr)\\
&=\bigl((a+b)+(-a)\bigr)+b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の結合律を右辺から左辺へ}\bigr)\\
&=\bigl((b+a)+(-a)\bigr)+b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の可換律}\bigr)\\
&=\Bigl(b+\bigl(a+(-a)\bigr)\Bigr)+b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の結合律}\bigr)\\
&=(b+0_{\mathbb C})+b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の逆元（その直後の段落で}\ -a=(-1_{\mathbb C})a\ \text{が加法の逆元と一致すると示してある）}\bigr)\\
&=b+b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\bigr)\\
&=1_{\mathbb C}b+1_{\mathbb C}b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を 2 か所へ右辺から左辺へ}\bigr)\\
&=(1_{\mathbb C}+1_{\mathbb C})b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の右からの分配律を右辺から左辺へ}\bigr)\\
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
        math(String.raw`z\in\mathbb C`),
        " とする。",
        math(String.raw`2_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=2`),
        " で、",
        math(String.raw`2_{\mathbb{C}}=(2,0)\neq(0,0)=0_{\mathbb{C}}`),
        "（",
        ref("real_two_is_nonzero"),
        "）なので ",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        "（",
        ref("def_nonzero_complex_numbers"),
        "）であり、",
        math(String.raw`2_{\mathbb C}^{-1}`),
        " は ",
        ref("multiplicative_group_of_cc"),
        " の群 ",
        math(String.raw`\mathbb{C}^{\times}`),
        " での ",
        math(String.raw`2_{\mathbb C}`),
        " の逆元である。積は ",
        ref("definition_of_cc"),
        " の積である。このとき",
      ]),
      displayMath(String.raw`(2_{\mathbb C}z)\,2_{\mathbb C}^{-1}=z`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(2_{\mathbb{C}}z)\,2_{\mathbb{C}}^{-1}
&= (z\,2_{\mathbb{C}})\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律}\bigr)\\
&= z\,(2_{\mathbb{C}}\,2_{\mathbb{C}}^{-1})
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}\bigr)\\
&= z\,1_{\mathbb{C}}
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (2_{\mathbb{C}}\in\mathbb{C}^{\times})\bigr)\\
&= z
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元}\bigr)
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
        math(String.raw`\theta\in\mathbb R`),
        " とする。",
        math(String.raw`\cos,\sin`),
        " は ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " の余弦・正弦、",
        math(String.raw`r\in\mathbb R`),
        " について ",
        math(String.raw`r_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像、",
        math(String.raw`i`),
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位、",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の複素数の exp、",
        math(String.raw`-i\theta_{\mathbb C}`),
        " は ",
        ref("multiply_by_minus_one"),
        " の ",
        math(String.raw`-(i\theta_{\mathbb C})`),
        "、右辺の差は ",
        ref("def_complex_difference"),
        " の差である。このとき",
      ]),
      displayMath(String.raw`\exp(-i\theta_{\mathbb C})=(\cos\theta)_{\mathbb C}-i(\sin\theta)_{\mathbb C}`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\exp(-i\theta_{\mathbb C})
&=\exp\bigl(i(-\theta)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{i_times_negated_real_is_negation_of_i_times}\ \text{を右辺から左辺へ}\bigr)\\
&=\bigl(\cos(-\theta)\bigr)_{\mathbb C}+i\bigl(\sin(-\theta)\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の Euler の公式}\ (\theta\to-\theta)\bigr)\\
&=(\cos\theta)_{\mathbb C}+i\bigl(\sin(-\theta)\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の偶奇性}\ \cos(-\theta)=\cos\theta\bigr)\\
&=(\cos\theta)_{\mathbb C}+i(-\sin\theta)_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の偶奇性}\ \sin(-\theta)=-\sin\theta\bigr)\\
&=(\cos\theta)_{\mathbb C}+\bigl(-\bigl(i(\sin\theta)_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \blkref{i_times_negated_real_is_negation_of_i_times}\ (\theta\to\sin\theta)\bigr)\\
&=(\cos\theta)_{\mathbb C}-i(\sin\theta)_{\mathbb C}
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to(\cos\theta)_{\mathbb C},\ w\to i(\sin\theta)_{\mathbb C})\ \text{を右辺から左辺へ}\bigr)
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
    title: { tex: String.raw`\cos,\sin\text{のEuler表示}` },
    labels: ["euler_formula_cos_sin"],
    lean: ["Ising2D.euler_formula_cos_sin", "Ising2D.euler_cos_real_inclusion", "Ising2D.euler_sin_real_inclusion"],
    statement: [
      paragraph([
        math(String.raw`\cos,\sin`),
        " は ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " の余弦・正弦、",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の複素数の exp である。",
      ]),
      paragraph([math(String.raw`\forall \theta \in \mathbb{R}`)]),
      displayMath(
        String.raw`\cos\theta = \frac{\exp(i\theta) + \exp(-i\theta)}{2}`,
      ),
      displayMath(
        String.raw`\sin\theta = \frac{\exp(i\theta) - \exp(-i\theta)}{2i}`,
      ),
      paragraph([
        "二つの等式は ",
        math(String.raw`\mathbb{C}`),
        " の等式である。実数 ",
        math(String.raw`\theta, \cos\theta, \sin\theta`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像 ",
        math(String.raw`\theta_{\mathbb{C}}, (\cos\theta)_{\mathbb{C}}, (\sin\theta)_{\mathbb{C}}`),
        " として読み、像の記号を省く。",
        math(String.raw`i\theta`),
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位 ",
        math(String.raw`i`),
        " と ",
        math(String.raw`\theta_{\mathbb{C}}`),
        " の積、",
        math(String.raw`-i\theta`),
        " は ",
        ref("multiply_by_minus_one"),
        " の ",
        math(String.raw`-(i\theta)`),
        "、分母の ",
        math(String.raw`2`),
        " は ",
        math(String.raw`2_{\mathbb{C}}`),
        "、分母の ",
        math(String.raw`2i`),
        " は ",
        math(String.raw`2_{\mathbb{C}}`),
        " と ",
        math(String.raw`i`),
        " の積 ",
        math(String.raw`2_{\mathbb{C}}i`),
        " である。",
        math(String.raw`2_{\mathbb C}=(2_{\mathbb R})_{\mathbb C}=(2,0)\neq(0,0)=0_{\mathbb C}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "。第 1 成分が ",
        math(String.raw`2\neq0`),
        "（",
        ref("real_two_is_nonzero"),
        "））、",
        math(String.raw`i=(0,1)\neq0_{\mathbb C}`),
        "（",
        ref("def_imaginary_unit"),
        "。第 2 成分が ",
        math(String.raw`1\neq0`),
        "）なので ",
        math(String.raw`2_{\mathbb C},i\in\mathbb C^{\times}`),
        "（",
        ref("def_nonzero_complex_numbers"),
        "）であり、",
        ref("multiplicative_group_of_cc"),
        " の群の積で ",
        math(String.raw`2_{\mathbb C}i\in\mathbb C^{\times}`),
        " である。二つの分数は ",
        ref("def_complex_quotient"),
        " の商（",
        math(String.raw`w\to2_{\mathbb C}`),
        "、",
        math(String.raw`w\to2_{\mathbb C}i`),
        "）である。",
      ]),
    ],
    proof: [
      paragraph(["第 1 の等式を示す。"]),
      displayMath(String.raw`\begin{aligned}
\cos\theta
&=1_{\mathbb C}\cos\theta
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ}\bigr)\\
&=\bigl(2_{\mathbb C}^{-1}2_{\mathbb C}\bigr)\cos\theta
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (2_{\mathbb C}\in\mathbb C^{\times})\ \text{を右辺から左辺へ}\bigr)\\
&=2_{\mathbb C}^{-1}\bigl(2_{\mathbb C}\cos\theta\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}\bigr)\\
&=\bigl(2_{\mathbb C}\cos\theta\bigr)2_{\mathbb C}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律}\bigr)\\
&=\frac{2_{\mathbb C}\cos\theta}{2_{\mathbb C}}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to2_{\mathbb C}\cos\theta,\ w\to2_{\mathbb C})\ \text{を右辺から左辺へ}\bigr)\\
&=\frac{(\cos\theta + i\sin\theta) + (\cos\theta - i\sin\theta)}{2_{\mathbb C}}
&&\bigl(\because\ \blkref{sum_plus_difference_is_twice_first_in_cc}\ (a\to\cos\theta,\ b\to i\sin\theta)\ \text{を右辺から左辺へ}\bigr)\\
&=\frac{\exp(i\theta) + (\cos\theta - i\sin\theta)}{2_{\mathbb C}}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の Euler の公式を右辺から左辺へ}\bigr)\\
&=\frac{\exp(i\theta) + \exp(-i\theta)}{2_{\mathbb C}}
&&\bigl(\because\ \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph(["第 2 の等式を示す。"]),
      displayMath(String.raw`\begin{aligned}
\sin\theta
&=1_{\mathbb C}\sin\theta
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ}\bigr)\\
&=\bigl((2_{\mathbb C}i)^{-1}(2_{\mathbb C}i)\bigr)\sin\theta
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (2_{\mathbb C}i\in\mathbb C^{\times})\ \text{を右辺から左辺へ}\bigr)\\
&=(2_{\mathbb C}i)^{-1}\bigl((2_{\mathbb C}i)\sin\theta\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}\bigr)\\
&=\bigl((2_{\mathbb C}i)\sin\theta\bigr)(2_{\mathbb C}i)^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律}\bigr)\\
&=\frac{(2_{\mathbb C}i)\sin\theta}{2_{\mathbb C}i}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to(2_{\mathbb C}i)\sin\theta,\ w\to2_{\mathbb C}i)\ \text{を右辺から左辺へ}\bigr)\\
&=\frac{2_{\mathbb C}(i\sin\theta)}{2_{\mathbb C}i}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}\bigr)\\
&=\frac{(\cos\theta + i\sin\theta) - (\cos\theta - i\sin\theta)}{2_{\mathbb C}i}
&&\bigl(\because\ \blkref{sum_minus_difference_is_twice_second_in_cc}\ (a\to\cos\theta,\ b\to i\sin\theta)\ \text{を右辺から左辺へ}\bigr)\\
&=\frac{\exp(i\theta) - (\cos\theta - i\sin\theta)}{2_{\mathbb C}i}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の Euler の公式を右辺から左辺へ}\bigr)\\
&=\frac{\exp(i\theta) - \exp(-i\theta)}{2_{\mathbb C}i}
&&\bigl(\because\ \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\ \text{を右辺から左辺へ}\bigr)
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
        math(String.raw`z\in\mathbb C`),
        " とし、",
        math(String.raw`i \in \mathbb{C}`),
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位とする。",
        math(String.raw`-i`),
        "・",
        math(String.raw`-(iz)`),
        " は ",
        ref("multiply_by_minus_one"),
        " の符号反転である。このとき",
      ]),
      displayMath(String.raw`(-i)z=-(iz)`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(-i)z
&=\bigl((-1_{\mathbb C})i\bigr)z
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to i)\bigr)\\
&=(-1_{\mathbb C})(iz)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&=-(iz)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to iz)\ \text{を右辺から左辺へ}\bigr)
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
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位、",
        math(String.raw`-1_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=-1`),
        " である。左辺の積は ",
        ref("definition_of_cc"),
        " の積である。このとき",
      ]),
      displayMath(String.raw`i\,i=-1_{\mathbb C}`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
i\,i
&= (0,1)(0,1)
&&\bigl(\because\ \blkref{def_imaginary_unit}\ \text{を 2 か所へ}\bigr)\\
&= (0\cdot0-1\cdot1,\ 0\cdot1+1\cdot0)
&&\bigl(\because\ \blkref{definition_of_cc}\ \text{の積}\bigr)\\
&= (0-1\cdot1,\ 0\cdot1+1\cdot0)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\bigr)\\
&= (0-1,\ 0\cdot1+1\cdot0)
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元}\ 1\cdot x = x\ (x \to 1)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= (0-1,\ 0+1\cdot0)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 1)\bigr)\\
&= (0-1,\ 0+0)
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to 1)\bigr)\\
&= (0-1,\ 0)
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ x + 0 = x\ (x \to 0)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= (0+(-1),\ 0)
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 0,\ z \to 1)\bigr)\\
&= (-1,0)
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ 0 + x = x\ (x \to -1)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= -1_{\mathbb{C}}
&&\bigl(\because\ -1_{\mathbb{C}}\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ r_{\mathbb{C}}\ \text{の}\ r = -1\bigr)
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
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位、",
        math(String.raw`-i`),
        " は ",
        ref("multiply_by_minus_one"),
        " の符号反転 ",
        math(String.raw`(-1_{\mathbb C})i`),
        "、",
        math(String.raw`1_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=1`),
        " である。左辺の積は ",
        ref("definition_of_cc"),
        " の積である。このとき",
      ]),
      displayMath(String.raw`(-i)\,i=1_{\mathbb C}`),
      paragraph(["が成り立つ。"]),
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
        math(String.raw`\theta\in\mathbb R`),
        " とし、記号は ",
        ref("i_times_negated_real_is_negation_of_i_times"),
        " のとおりとする。このとき",
      ]),
      displayMath(String.raw`-\bigl(i(-\theta)_{\mathbb C}\bigr)=i\theta_{\mathbb C}`),
      paragraph(["が成り立つ。"]),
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
        math(String.raw`z\in\mathbb C`),
        "、",
        math(String.raw`n\in\mathbb Z_{\ge 0}`),
        " とする。",
        math(String.raw`\iota_{\mathbb Z\to\mathbb R}`),
        " は ",
        ref("inclusion_zz_to_rr"),
        " の包含、",
        math(String.raw`r\in\mathbb R`),
        " について ",
        math(String.raw`r_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像、",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の複素数の exp、右辺の冪は ",
        ref("def_power_of_complex_number"),
        " の冪、積は ",
        ref("definition_of_cc"),
        " の積である。このとき",
      ]),
      displayMath(String.raw`\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\,z\bigr)=\exp(z)^n`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`n`),
        " についての帰納法で示す。",
        math(String.raw`n=0`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(0))_{\mathbb C}\,z\bigr)
&=\exp\bigl((0_{\mathbb R})_{\mathbb C}\,z\bigr)
&&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{の}\ \iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}):=0_{\mathbb R}\bigr)\\
&=\exp(0_{\mathbb C}\,z)
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ 0_{\mathbb C}=(0_{\mathbb R})_{\mathbb C}\bigr)\\
&=\exp(0_{\mathbb C})
&&(\because\ \blkref{complex_zero_times_is_zero})\\
&=1_{\mathbb C}
&&(\because\ \blkref{scalar_exp_zero}\ (K\to\mathbb C))\\
&=\exp(z)^0
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^0:=1_{\mathbb C}\ (z\to\exp(z))\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`n\in\mathbb Z_{\ge 0}`),
        " について主張が成り立つと仮定すると",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n+1))_{\mathbb C}\,z\bigr)
&=\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n)+1)_{\mathbb C}\,z\bigr)
&&(\because\ \blkref{inclusion_zz_to_rr_of_successor})\\
&=\exp\bigl(\bigl((\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}+1_{\mathbb C}\bigr)z\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a\to\iota_{\mathbb Z\to\mathbb R}(n),\ b\to 1)\ \text{を右辺から左辺へ}\bigr)\\
&=\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\,z+1_{\mathbb C}\,z\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の右からの分配律})\\
&=\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\,z+z\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&=\exp\bigl((\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\,z\bigr)\exp(z)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K\to\mathbb C,\ x\to(\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\,z,\ y\to z)\ \text{を右辺から左辺へ}\bigr)\\
&=\exp(z)^n\exp(z)
&&(\because\ \text{帰納法の仮定})\\
&=\exp(z)^{n+1}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{m+1}:=z^m\,z\ (z\to\exp(z),\ m\to n)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`n+1`),
        " についても成り立つ。",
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
        math(String.raw`\pi`),
        " は ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " の円周率、",
        math(String.raw`\pi_{\mathbb C}`),
        "・",
        math(String.raw`-1_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=\pi`),
        "・",
        math(String.raw`r=-1`),
        "、",
        math(String.raw`i`),
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位、",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の複素数の exp である。このとき",
      ]),
      displayMath(String.raw`\exp(i\pi_{\mathbb C})=-1_{\mathbb C}`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\exp(i\pi_{\mathbb C})
&=(\cos\pi)_{\mathbb C}+i(\sin\pi)_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の Euler の公式}\ (\theta\to\pi)\bigr)\\
&=-1_{\mathbb C}+i(\sin\pi)_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の $0$ と $\pi$ での値}\ \cos\pi=-1\bigr)\\
&=-1_{\mathbb C}+i\,0_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の $0$ と $\pi$ での値}\ \sin\pi=0\bigr)\\
&=-1_{\mathbb C}+0_{\mathbb C}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z\to i))\\
&=-1_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元})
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
        math(String.raw`n\in\mathbb Z`),
        " とする。",
        math(String.raw`\pi`),
        " は ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " の円周率、",
        math(String.raw`\iota_{\mathbb Z\to\mathbb R}`),
        " は ",
        ref("inclusion_zz_to_rr"),
        " の包含、",
        math(String.raw`2`),
        " は ",
        ref("def_real_two"),
        " の ",
        math(String.raw`2\in\mathbb R`),
        "、",
        math(String.raw`2\pi\,\iota_{\mathbb Z\to\mathbb R}(n)\in\mathbb R`),
        " は ",
        math(String.raw`\mathbb R`),
        " の積 ",
        math(String.raw`(2\cdot\pi)\cdot\iota_{\mathbb Z\to\mathbb R}(n)`),
        "、",
        math(String.raw`r\in\mathbb R`),
        " について ",
        math(String.raw`r_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像、",
        math(String.raw`i`),
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位、",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の複素数の exp である。このとき",
      ]),
      displayMath(String.raw`\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\bigr)=1_{\mathbb C}`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        "準備として ",
        math(String.raw`\exp\bigl(i(2\pi)_{\mathbb C}\bigr)=1_{\mathbb C}`),
        " を示す。",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl(i(2\pi)_{\mathbb C}\bigr)
&=\exp\bigl(i(\pi+\pi)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{real_sum_of_two_equal_terms_is_twice}\ (a\to\pi)\ \text{を右辺から左辺へ}\bigr)\\
&=\exp\bigl(i(\pi_{\mathbb C}+\pi_{\mathbb C})\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a\to\pi,\ b\to\pi)\ \text{を右辺から左辺へ}\bigr)\\
&=\exp(i\pi_{\mathbb C}+i\pi_{\mathbb C})
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律})\\
&=\exp(i\pi_{\mathbb C})\exp(i\pi_{\mathbb C})
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K\to\mathbb C,\ x\to i\pi_{\mathbb C},\ y\to i\pi_{\mathbb C})\ \text{を右辺から左辺へ}\bigr)\\
&=(-1_{\mathbb C})(-1_{\mathbb C})
&&(\because\ \blkref{exp_of_i_pi_is_minus_one}\ \text{を 2 箇所へ適用})\\
&=1_{\mathbb C}
&&(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc})
\end{aligned}`),
      paragraph([
        "まず ",
        math(String.raw`n\in\mathbb Z_{\ge 0}`),
        " の場合を ",
        math(String.raw`n`),
        " についての帰納法で示す。",
        math(String.raw`n=0`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(0))_{\mathbb C}\bigr)
&=\exp\bigl(i(2\pi\cdot 0)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{の}\ \iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}):=0_{\mathbb R}\bigr)\\
&=\exp\bigl(i(0)_{\mathbb C}\bigr)
&&(\because\ \blkref{real_times_zero_is_zero}\ (x\to 2\pi))\\
&=\exp(i\,0_{\mathbb C})
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ 0_{\mathbb C}=(0)_{\mathbb C}\bigr)\\
&=\exp(0_{\mathbb C})
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z\to i))\\
&=1_{\mathbb C}
&&(\because\ \blkref{scalar_exp_zero}\ (K\to\mathbb C))
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`n\in\mathbb Z_{\ge 0}`),
        " について主張が成り立つと仮定すると",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n+1))_{\mathbb C}\bigr)
&=\exp\bigl(i\bigl(2\pi\,(\iota_{\mathbb Z\to\mathbb R}(n)+1)\bigr)_{\mathbb C}\bigr)
&&(\because\ \blkref{inclusion_zz_to_rr_of_successor})\\
&=\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n)+2\pi\cdot 1)_{\mathbb C}\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{の分配律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&=\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n)+2\pi)_{\mathbb C}\bigr)
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元}\ x\cdot 1 = x\ (x \to 2\pi)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&=\exp\bigl(i\bigl((2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}+(2\pi)_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a\to 2\pi\,\iota_{\mathbb Z\to\mathbb R}(n),\ b\to 2\pi)\ \text{を右辺から左辺へ}\bigr)\\
&=\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}+i(2\pi)_{\mathbb C}\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律})\\
&=\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\bigr)\exp\bigl(i(2\pi)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K\to\mathbb C,\ x\to i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C},\ y\to i(2\pi)_{\mathbb C})\ \text{を右辺から左辺へ}\bigr)\\
&=1_{\mathbb C}\exp\bigl(i(2\pi)_{\mathbb C}\bigr)
&&(\because\ \text{帰納法の仮定})\\
&=1_{\mathbb C}\,1_{\mathbb C}
&&(\because\ \text{上の準備})\\
&=1_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`n+1`),
        " についても成り立つ。",
      ]),
      paragraph([
        "次に ",
        math(String.raw`n<0`),
        " の場合を示す。",
        math(String.raw`n=-m`),
        " となる ",
        math(String.raw`m\in\mathbb Z_{\ge 1}`),
        " を取り、",
        math(String.raw`u:=i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\in\mathbb C`),
        "、",
        math(String.raw`v:=i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(m))_{\mathbb C}\in\mathbb C`),
        " とおく。",
        math(String.raw`m\in\mathbb Z_{\ge 0}`),
        " なので、上で示した場合から ",
        math(String.raw`\exp(v)=1_{\mathbb C}`),
        " である。また",
      ]),
      displayMath(String.raw`\begin{aligned}
u+v
&=i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}+i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(m))_{\mathbb C}
&&(\because\ u,\ v\ \text{の置き方})\\
&=i\bigl((2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}+(2\pi\,\iota_{\mathbb Z\to\mathbb R}(m))_{\mathbb C}\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を右辺から左辺へ})\\
&=i\bigl(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n)+2\pi\,\iota_{\mathbb Z\to\mathbb R}(m)\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a\to 2\pi\,\iota_{\mathbb Z\to\mathbb R}(n),\ b\to 2\pi\,\iota_{\mathbb Z\to\mathbb R}(m))\bigr)\\
&=i\bigl(2\pi\,(\iota_{\mathbb Z\to\mathbb R}(n)+\iota_{\mathbb Z\to\mathbb R}(m))\bigr)_{\mathbb C}
&&\bigl(\because\ \mathbb{R}\ \text{の分配律（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}\bigr)\\
&=i\bigl(2\pi\,(-\iota_{\mathbb Z\to\mathbb R}(m)+\iota_{\mathbb Z\to\mathbb R}(m))\bigr)_{\mathbb C}
&&\bigl(\because\ n=-m\ \text{と}\ \blkref{inclusion_zz_to_rr}\ \text{の}\ \iota_{\mathbb Z\to\mathbb R}(-m):=-\iota_{\mathbb Z\to\mathbb R}(m)\bigr)\\
&=i(2\pi\cdot 0)_{\mathbb C}
&&\bigl(\because\ \mathbb{R}\ \text{の加法の逆元}\ (-x)+x=0\ (x\to\iota_{\mathbb Z\to\mathbb R}(m))\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&=i(0)_{\mathbb C}
&&(\because\ \blkref{real_times_zero_is_zero}\ (x\to 2\pi))\\
&=i\,0_{\mathbb C}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ 0_{\mathbb C}=(0)_{\mathbb C}\bigr)\\
&=0_{\mathbb C}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z\to i))
\end{aligned}`),
      paragraph(["である。これらを使うと"]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\bigr)
&=\exp(u)
&&(\because\ u\ \text{の置き方})\\
&=\exp(u)\,1_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ})\\
&=\exp(u)\exp(v)
&&(\because\ \text{上の}\ \exp(v)=1_{\mathbb C}\ \text{を右辺から左辺へ})\\
&=\exp(u+v)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K\to\mathbb C,\ x\to u,\ y\to v)\bigr)\\
&=\exp(0_{\mathbb C})
&&(\because\ \text{上の鎖})\\
&=1_{\mathbb C}
&&(\because\ \blkref{scalar_exp_zero}\ (K\to\mathbb C))
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\mathbb Z`),
        " の各元は ",
        math(String.raw`\mathbb Z_{\ge 0}`),
        " の元であるか ",
        math(String.raw`n<0`),
        " であるかのどちらかなので、全ての ",
        math(String.raw`n\in\mathbb Z`),
        " について主張が成り立つ。",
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
        math(String.raw`r\in\mathbb C`),
        "、",
        math(String.raw`r\neq 1_{\mathbb C}`),
        "、",
        math(String.raw`n\in\mathbb Z_{\ge 1}`),
        " とする。",
        math(String.raw`1_{\mathbb C}=(1,0)`),
        "・",
        math(String.raw`0_{\mathbb C}=(0,0)`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の ",
        math(String.raw`1,0\in\mathbb R`),
        " の像、冪 ",
        math(String.raw`r^j`),
        "・",
        math(String.raw`r^n`),
        " は ",
        ref("def_power_of_complex_number"),
        " の冪、左辺の和は ",
        ref("def_finite_sum_of_complex_numbers"),
        " の有限和、差は ",
        ref("def_complex_difference"),
        " の差、積は ",
        ref("definition_of_cc"),
        " の積である。このとき ",
        math(String.raw`1_{\mathbb C}-r\in\mathbb C^{\times}`),
        "（",
        ref("def_nonzero_complex_numbers"),
        "）であり、",
      ]),
      displayMath(String.raw`\sum_{j=1}^{n}r^j=\frac{r\,(1_{\mathbb C}-r^n)}{1_{\mathbb C}-r}`),
      paragraph([
        "が成り立つ。右辺は ",
        ref("def_complex_quotient"),
        " の商（",
        math(String.raw`z\to r\,(1_{\mathbb C}-r^n)`),
        "、",
        math(String.raw`w\to 1_{\mathbb C}-r`),
        "）である。",
      ]),
    ],
    proof: [
      paragraph([
        "はじめに ",
        math(String.raw`1_{\mathbb C}-r\in\mathbb C^{\times}`),
        " を示す。",
        math(String.raw`1_{\mathbb C}-r=0_{\mathbb C}`),
        " と仮定すると",
      ]),
      displayMath(String.raw`\begin{aligned}
r
&=0_{\mathbb C}+r
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z\to r)\ \text{を右辺から左辺へ})\\
&=(1_{\mathbb C}-r)+r
&&(\because\ \text{仮定}\ 1_{\mathbb C}-r=0_{\mathbb C})\\
&=\bigl(1_{\mathbb C}+(-r)\bigr)+r
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to 1_{\mathbb C},\ w\to r)\bigr)\\
&=1_{\mathbb C}+\bigl((-r)+r\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&=1_{\mathbb C}+0_{\mathbb C}
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x\to r))\\
&=1_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元})
\end{aligned}`),
      paragraph([
        "となり ",
        math(String.raw`r\neq 1_{\mathbb C}`),
        " に反する。よって ",
        math(String.raw`1_{\mathbb C}-r\neq 0_{\mathbb C}=(0,0)`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）であり、",
        ref("def_nonzero_complex_numbers"),
        " より ",
        math(String.raw`1_{\mathbb C}-r\in\mathbb C^{\times}`),
        " である。とくに ",
        ref("multiplicative_group_of_cc"),
        " の逆元 ",
        math(String.raw`(1_{\mathbb C}-r)^{-1}`),
        " と、主張の右辺の商は定まる。",
      ]),
      paragraph([
        "次に、",
        math(String.raw`r^1=r`),
        " を示しておく。",
      ]),
      displayMath(String.raw`\begin{aligned}
r^1
&=r^0\,r
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{m+1}:=z^m\,z\ (z\to r,\ m\to 0)\bigr)\\
&=1_{\mathbb C}\,r
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^0:=1_{\mathbb C}\ (z\to r)\bigr)\\
&=r
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})
\end{aligned}`),
      paragraph([
        "主張の等式を ",
        math(String.raw`n`),
        " についての帰納法で示す。",
        math(String.raw`n=1`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1}r^j
&=r^1
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\ \text{の}\ \textstyle\sum_{j=1}^{1}z_j:=z_1\ (z_j\to r^j)\bigr)\\
&=r
&&(\because\ \text{上の}\ r^1=r)\\
&=r\,1_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ})\\
&=r\bigl((1_{\mathbb C}-r)(1_{\mathbb C}-r)^{-1}\bigr)
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (1_{\mathbb C}-r\in\mathbb C^{\times})\ \text{を右辺から左辺へ}\bigr)\\
&=\bigl(r\,(1_{\mathbb C}-r)\bigr)(1_{\mathbb C}-r)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ})\\
&=\bigl(r\,(1_{\mathbb C}-r^1)\bigr)(1_{\mathbb C}-r)^{-1}
&&(\because\ \text{上の}\ r^1=r\ \text{を}\ 1_{\mathbb C}-r\ \text{の}\ r\ \text{へ右辺から左辺へ})\\
&=\frac{r\,(1_{\mathbb C}-r^1)}{1_{\mathbb C}-r}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to r\,(1_{\mathbb C}-r^1),\ w\to 1_{\mathbb C}-r)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`n\in\mathbb Z_{\ge 1}`),
        " について主張の等式が成り立つと仮定する。まず分子を整理する。",
      ]),
      displayMath(String.raw`\begin{aligned}
r\,(1_{\mathbb C}-r^n)+r^{n+1}(1_{\mathbb C}-r)
&=r\bigl(1_{\mathbb C}+(-r^n)\bigr)+r^{n+1}\bigl(1_{\mathbb C}+(-r)\bigr)
&&\bigl(\because\ \blkref{def_complex_difference}\ \text{を 2 箇所へ適用}\bigr)\\
&=\bigl(r\,1_{\mathbb C}+r(-r^n)\bigr)+\bigl(r^{n+1}1_{\mathbb C}+r^{n+1}(-r)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を 2 箇所へ適用})\\
&=\bigl(r+r(-r^n)\bigr)+\bigl(r^{n+1}+r^{n+1}(-r)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を 2 箇所へ適用})\\
&=\bigl(r+(-(r\,r^n))\bigr)+\bigl(r^{n+1}+(-(r^{n+1}r))\bigr)
&&(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ \text{を 2 箇所へ適用})\\
&=\bigl(r+(-(r^n\,r))\bigr)+\bigl(r^{n+1}+(-(r^{n+1}r))\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&=\bigl(r+(-r^{n+1})\bigr)+\bigl(r^{n+1}+(-(r^{n+1}r))\bigr)
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{m+1}:=z^m\,z\ (z\to r,\ m\to n)\ \text{を右辺から左辺へ}\bigr)\\
&=r+\Bigl((-r^{n+1})+\bigl(r^{n+1}+(-(r^{n+1}r))\bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&=r+\Bigl(\bigl((-r^{n+1})+r^{n+1}\bigr)+(-(r^{n+1}r))\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ})\\
&=r+\bigl(0_{\mathbb C}+(-(r^{n+1}r))\bigr)
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x\to r^{n+1}))\\
&=r+(-(r^{n+1}r))
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z\to-(r^{n+1}r)))\\
&=r+(-(r\,r^{n+1}))
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&=r\,1_{\mathbb C}+(-(r\,r^{n+1}))
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ})\\
&=r\,1_{\mathbb C}+r(-r^{n+1})
&&\bigl(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z\to r,\ w\to r^{n+1})\ \text{を右辺から左辺へ}\bigr)\\
&=r\bigl(1_{\mathbb C}+(-r^{n+1})\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を右辺から左辺へ})\\
&=r\,(1_{\mathbb C}-r^{n+1})
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to 1_{\mathbb C},\ w\to r^{n+1})\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph(["これを使うと"]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{n+1}r^j
&=\Bigl(\sum_{j=1}^{n}r^j\Bigr)+r^{n+1}
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (z_j\to r^j,\ m\to n)\bigr)\\
&=\frac{r\,(1_{\mathbb C}-r^n)}{1_{\mathbb C}-r}+r^{n+1}
&&(\because\ \text{帰納法の仮定})\\
&=\bigl(r\,(1_{\mathbb C}-r^n)\bigr)(1_{\mathbb C}-r)^{-1}+r^{n+1}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to r\,(1_{\mathbb C}-r^n),\ w\to 1_{\mathbb C}-r)\bigr)\\
&=\bigl(r\,(1_{\mathbb C}-r^n)\bigr)(1_{\mathbb C}-r)^{-1}+r^{n+1}1_{\mathbb C}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ})\\
&=\bigl(r\,(1_{\mathbb C}-r^n)\bigr)(1_{\mathbb C}-r)^{-1}+r^{n+1}\bigl((1_{\mathbb C}-r)(1_{\mathbb C}-r)^{-1}\bigr)
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (1_{\mathbb C}-r\in\mathbb C^{\times})\ \text{を右辺から左辺へ}\bigr)\\
&=\bigl(r\,(1_{\mathbb C}-r^n)\bigr)(1_{\mathbb C}-r)^{-1}+\bigl(r^{n+1}(1_{\mathbb C}-r)\bigr)(1_{\mathbb C}-r)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ})\\
&=\bigl(r\,(1_{\mathbb C}-r^n)+r^{n+1}(1_{\mathbb C}-r)\bigr)(1_{\mathbb C}-r)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の右からの分配律を右辺から左辺へ})\\
&=\bigl(r\,(1_{\mathbb C}-r^{n+1})\bigr)(1_{\mathbb C}-r)^{-1}
&&(\because\ \text{上の分子の整理})\\
&=\frac{r\,(1_{\mathbb C}-r^{n+1})}{1_{\mathbb C}-r}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to r\,(1_{\mathbb C}-r^{n+1}),\ w\to 1_{\mathbb C}-r)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`n+1`),
        " についても成り立つ。",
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
