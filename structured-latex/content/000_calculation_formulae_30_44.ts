import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

export default defineBlocks([
  {
    id: "calculation_formulae_031_definition_abs_arg",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/030_definition_絶対値と偏角_abs_arg.typ", ordinal: 31 },
    title: { text: "絶対値, 偏角" },
    labels: ["def_abs_arg"],
    lean: ["Ising2D.complex_norm_mk_eq_first_component_of_phi_polar"],
    statement: [
      paragraph([ref("def_phi_polar"), "、", ref("first_and_second_projections"), "、", ref("section_of_angle_representation"), " を用いる。"]),
      paragraph([math(String.raw`z \in \mathbb{C}`), " について、"]),
      paragraph([
        math(String.raw`|\cdot| : \mathbb{C} \to \mathbb{R}_{\geq 0}`),
        " を",
      ]),
      displayMath(String.raw`|z| := \mathrm{pr}_1(\phi_{\mathrm{polar}}(z))`),
      paragraph(["と定め、", math(String.raw`z`), " の絶対値と呼ぶ。"]),
      paragraph([
        math(String.raw`\arg^{[0,2\pi)} : \mathbb{C} \to \mathbb{R}`),
        " を",
      ]),
      displayMath(
        String.raw`\arg^{[0,2\pi)}(z) := s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z))\right)`,
      ),
      paragraph(["と定め、", math(String.raw`z`), " の偏角と呼ぶ。"]),
    ],
    conversion: { status: "converted" },
  },
  {
    id: "calculation_formulae_031b_claim_abs_basic_properties",
    kind: "claim",
    origin: { path: "structured-latex/content/000_calculation_formulae_30_44.ts", ordinal: 31 },
    title: { text: "絶対値の基本性質" },
    labels: ["abs_basic_properties"],
    lean: ["Ising2D.abs_basic_properties", "Ising2D.abs_basic_properties_sqrt_zero_sq_add_zero_sq", "Ising2D.abs_basic_properties_component", "Ising2D.abs_basic_properties_sq", "Ising2D.abs_basic_properties_eq_zero_iff", "Ising2D.abs_basic_properties_nonneg_eq_of_sq_eq", "Ising2D.abs_basic_properties_nonneg_le_of_sq_le", "Ising2D.abs_basic_properties_mul", "Ising2D.abs_basic_properties_lagrange_identity", "Ising2D.abs_basic_properties_cauchy_schwarz", "Ising2D.abs_basic_properties_add_le", "Ising2D.abs_basic_properties_ofReal"],
    statement: [
      paragraph([
        ref("def_abs_arg"),
        " の絶対値 ",
        math(String.raw`|\cdot| : \mathbb{C}\to\mathbb{R}_{\ge 0}`),
        " について、次が成り立つ。",
      ]),
      list([
        [
          "(1) ",
          math(String.raw`z=(x,y)\in\mathbb{C}`),
          " について ",
          math(String.raw`|z|=\sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}`),
          "。",
        ],
        [
          "(2) ",
          math(String.raw`z=(x,y)\in\mathbb{C}`),
          " について ",
          math(String.raw`|z|^2=x^2+y^2`),
          "。",
        ],
        [
          "(3) ",
          math(String.raw`|z|=0\iff z=0_{\mathbb{C}}`),
          "。",
        ],
        [
          "(4) ",
          math(String.raw`z_1,z_2\in\mathbb{C}`),
          " について ",
          math(String.raw`|z_1z_2|=|z_1|\,|z_2|`),
          "。",
        ],
        [
          "(5) ",
          math(String.raw`z_1,z_2\in\mathbb{C}`),
          " について ",
          math(String.raw`|z_1+z_2|\le|z_1|+|z_2|`),
          "。",
        ],
        [
          "(6) ",
          math(String.raw`x\in\mathbb{R}`),
          " について ",
          math(String.raw`|\iota_{\mathbb{R}\to\mathbb{C}}(x)|=|x|`),
          "（右辺は実数の絶対値）。",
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
        math(String.raw`\operatorname{pr}_1`),
        " が well-defined であること。",
        ref("first_and_second_projections"),
        " は ",
        math(String.raw`\operatorname{pr}_1([(r,\theta)]_{\sim}):=r`),
        " と代表元を用いて定めている。",
        math(String.raw`(r,\theta)\sim(r',\theta')`),
        " とすると ",
        ref("polar_equivalence_class"),
        " より ",
        math(String.raw`r=r'=0`),
        " または ",
        math(String.raw`r=r'`),
        " であり、いずれの場合も ",
        math(String.raw`r=r'`),
        " である。よって値は代表元によらない。",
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
        "以下、6 つの主張を順に示す。",
      ]),
      paragraph([
        "(1) 成分による表示。",
        ref("def_abs_arg"),
        " より ",
        math(String.raw`|z|=\operatorname{pr}_1(\phi_{\mathrm{polar}}(z))`),
        " であるから、",
        ref("def_phi_polar"),
        " の場合分けに従って計算する。",
      ]),
      displayMath(
        String.raw`\operatorname{pr}_1(\phi_{\mathrm{polar}}(x,y))=
\begin{cases}
\sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})} & (x>0),\\
\sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})} & (x<0,\ y\ge 0),\\
\sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})} & (x<0,\ y<0),\\
y & (x=0,\ y>0),\\
-y & (x=0,\ y<0),\\
0 & (x=0,\ y=0).
\end{cases}`,
      ),
      paragraph([
        "上 3 つの場合は主張の形をしている。残りの 3 つの場合を確かめる。以下、",
        ref("definition_of_sqrt_r_positive"),
        " より ",
        math(String.raw`\sqrt{s}^{(\mathbb{R}_{\ge 0})}`),
        " は ",
        math(String.raw`u\ge 0`),
        " かつ ",
        math(String.raw`u^2=s`),
        " を満たす唯一の ",
        math(String.raw`u`),
        " であることを使う。",
      ]),
      paragraph([
        math(String.raw`x=0,\ y>0`),
        " のとき、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}
&= \sqrt{0^2+y^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ x=0)\\
&= \sqrt{0\cdot 0+y^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to 0))\\
&= \sqrt{0+y^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to 0))\\
&= \sqrt{y^2}^{(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ 0 + p = p\ (p \to y^2)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= y
&&(\because\ y>0\ \text{なので}\ y\ge 0\ \text{であり}\ y^2=y^2\text{。}\blkref{definition_of_sqrt_r_positive}\ (s \to y^2)\ \text{のただ一つの元}\ u\ \text{は}\ y\ \text{（}\blkref{sqrt_nonnegative_existence_uniqueness}\text{ の一意性）})\\
&= \operatorname{pr}_1(\phi_{\mathrm{polar}}(x,y))
&&(\because\ \phi_{\mathrm{polar}}\ \text{の定義の}\ x=0,\ y>0\ \text{の場合})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`x=0,\ y<0`),
        " のとき、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}
&= \sqrt{0^2+y^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ x=0)\\
&= \sqrt{0\cdot 0+y^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to 0))\\
&= \sqrt{0+y^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to 0))\\
&= \sqrt{y^2}^{(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ 0 + p = p\ (p \to y^2)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \sqrt{y\cdot y}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to y))\\
&= \sqrt{(-y)\cdot(-y)}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{real_negation_times_negation_is_product}\ (a\to y,\ b\to y)\ \text{を右辺から左辺へ})\\
&= \sqrt{(-y)^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to -y)\ \text{を右辺から左辺へ})\\
&= -y
&&(\because\ y<0\ \text{なので}\ -y\ge 0\ \text{であり}\ (-y)^2=(-y)^2\text{。}\blkref{definition_of_sqrt_r_positive}\ (s \to (-y)^2)\ \text{のただ一つの元}\ u\ \text{は}\ -y\ \text{（}\blkref{sqrt_nonnegative_existence_uniqueness}\text{ の一意性）})\\
&= \operatorname{pr}_1(\phi_{\mathrm{polar}}(x,y))
&&(\because\ \phi_{\mathrm{polar}}\ \text{の定義の}\ x=0,\ y<0\ \text{の場合})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`x=0,\ y=0`),
        " のとき、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}
&= \sqrt{0^2+0^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ x=0\ \text{かつ}\ y=0)\\
&= \sqrt{0\cdot 0+0\cdot 0}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to 0)\ \text{を 2 箇所へ適用})\\
&= \sqrt{0+0}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to 0)\ \text{を 2 箇所へ適用})\\
&= \sqrt{0}^{(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ 0 + p = p\ (p \to 0)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= 0
&&(\because\ \blkref{sqrt_of_real_zero_is_zero})\\
&= \operatorname{pr}_1(\phi_{\mathrm{polar}}(x,y))
&&(\because\ \phi_{\mathrm{polar}}\ \text{の定義の}\ x=0,\ y=0\ \text{の場合})
\end{aligned}`,
      ),
      paragraph([
        "以上より、すべての場合で ",
        math(String.raw`|z|=\sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}`),
        " である。",
      ]),
      paragraph([
        "(2) 絶対値の平方。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|z|^2
&= \left(\sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}\right)^2
&&(\because\ \text{上で示した成分による表示})\\
&= x^2+y^2
&&(\because\ x^2+y^2\ge 0\ \text{なので}\ \blkref{definition_of_sqrt_r_positive}\ \text{の}\ u^2 = s\ (s \to x^2+y^2,\ u \to \sqrt{x^2+y^2}^{(\mathbb{R}_{\ge 0})}))
\end{aligned}`,
      ),
      paragraph([
        "(3) 絶対値が ",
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
&&(\because\ \text{上で示した絶対値の平方})\\
&= 0^2
&&(\because\ \text{仮定}\ |z|=0)\\
&= 0\cdot 0
&&(\because\ \blkref{square_of_real_number_is_product}\ (r\to 0))\\
&= 0
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to 0))
\end{aligned}`,
      ),
      paragraph([
        "である。",
        ref("multiplicative_group_of_cc"),
        " の「零でないことと平方和が正であることの同値」で示したとおり ",
        math(String.raw`x^2+y^2=0\iff(x,y)=(0,0)`),
        " であるから ",
        math(String.raw`z=0_{\mathbb{C}}`),
        " である。逆に ",
        math(String.raw`z=0_{\mathbb{C}}=(0,0)`),
        " とすると、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|z|
&= \sqrt{0^2+0^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \text{上で示した成分による表示と}\ z=(0,0))\\
&= 0
&&(\because\ \text{上の}\ x=0,\ y=0\ \text{の場合の計算})
\end{aligned}`,
      ),
      paragraph([
        "(4) 積の絶対値。",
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
        "(5) 三角不等式。",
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
&&(\because\ \text{上で示した Cauchy--Schwarz の不等式と、和が順序を保つこと})\\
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
        "(6) 実数の絶対値との一致。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|\iota_{\mathbb{R}\to\mathbb{C}}(x)\right|
&= \left|(x,0)\right|
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= \sqrt{x^2+0^2}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \text{上で示した成分による表示})\\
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
        " の符号で場合を分ける。(1) と同じく、",
        ref("definition_of_sqrt_r_positive"),
        " より ",
        math(String.raw`\sqrt{s}^{(\mathbb{R}_{\ge 0})}`),
        " は ",
        math(String.raw`u\ge 0`),
        " かつ ",
        math(String.raw`u^2=s`),
        " を満たす唯一の ",
        math(String.raw`u`),
        " であることを使う。",
        math(String.raw`x\ge 0`),
        " のときは",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sqrt{x^2}^{(\mathbb{R}_{\ge 0})}
&= x
&&(\because\ x\ge 0\ \text{であり}\ x^2=x^2\text{。}\blkref{definition_of_sqrt_r_positive}\ (s \to x^2)\ \text{のただ一つの元}\ u\ \text{は}\ x\ \text{（}\blkref{sqrt_nonnegative_existence_uniqueness}\text{ の一意性）})\\
&= |x|
&&(\because\ x\ge 0\ \text{における実数の絶対値の定め方})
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
&&(\because\ x<0\ \text{における実数の絶対値の定め方})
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
          "絶対値の定義（labels: def_abs_arg）の直後にまとめて置いた。",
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
      ],
    },
  },
  // 旧 calculation_formulae_037（arg 計算のコツ）は計算の進め方の助言であって主張ではないため、
  // notes/000_calculation_formulae.ts（targets: arg_of_product_of_complex_numbers）へ移設した。
  {
    id: "calculation_formulae_038_definition_sqrt_of_complex_number",
    kind: "definition",
    origin: {
      path: "_old/typst/parts/000_計算公式/037_definition_CCのsqrt_複素数の平方根の定義.typ",
      ordinal: 38,
    },
    title: { tex: String.raw`\mathbb{C}\text{の}\sqrt{\cdot}` },
    labels: ["def_sqrt_cc"],
    lean: ["Ising2D.sqrtCC"],
    statement: [
      paragraph([ref("definition_of_sqrt_r_positive"), "、", ref("def_phi_polar"), "、", ref("def_phi_cartesian"), "、", ref("first_and_second_projections"), "、", ref("section_of_angle_representation"), "、", ref("polar_equivalence_class"), " を用いる。半角の値域は ", math(String.raw`[0,\pi)`), " であり、現行の正弦・余弦の定義域を超える。逆方向写像が未完のため、以下の平方根写像の定義も未完である。"]),
      paragraph([
        math(String.raw`\sqrt{\cdot} : \mathbb{C} \to \mathbb{C}`),
        " を以下のように定める。",
      ]),
      paragraph([math(String.raw`z \in \mathbb{C}`), " について、"]),
      displayMath(
        String.raw`\sqrt{z} := \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{\mathrm{pr}_1(\phi_{\mathrm{polar}}(z))}^{\,\mathbb{R}_{\geq 0}},\; \frac{1}{2}\cdot s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z))\right)\right)\right]_{\sim}\right)`,
      ),
    ],
    conversion: { status: "converted" },
  },
  {
    id: "calculation_formulae_039_claim_sqrt_expansion_via_polar",
    kind: "claim",
    origin: { path: "_old/typst/parts/000_計算公式/038_claim_CCのsqrtの極座標表現による展開.typ", ordinal: 39 },
    title: null,
    labels: ["sqrt_expansion_via_polar"],
    lean: ["Ising2D.sqrt_expansion_via_polar"],
    statement: [
      paragraph([ref("first_and_second_projections"), " の射影を用いる。"]),
      paragraph([
        math(String.raw`z \in \mathbb{C}`),
        " とし、",
        math(String.raw`(r,\theta)\in\mathbb{R}_{\ge 0}\times\mathbb{R}`),
        " を ",
        math(String.raw`\phi_{\mathrm{polar}}(z)=[(r,\theta)]_{\sim}`),
        " なる代表元とする（",
        ref("def_phi_polar"),
        "、",
        ref("polar_equivalence_class"),
        "）。",
        math(String.raw`n\in\mathbb{Z}`),
        " を ",
        math(String.raw`0\leq\theta-2n\pi<2\pi`),
        " を満たすものとすると（このような ",
        math(String.raw`n`),
        " は各 ",
        math(String.raw`\theta\in\mathbb{R}`),
        " に対してただ一つ存在する。",
        ref("angle_section_existence_uniqueness"),
        "）、",
      ]),
      displayMath(
        String.raw`\sqrt{z}
= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\geq 0}},\; \frac{\theta}{2}-n\pi\right)\right]_{\sim}\right)`,
      ),
      paragraph([
        "ここで ",
        math(String.raw`\sqrt{\cdot}:\mathbb{C}\to\mathbb{C}`),
        " は ",
        ref("def_sqrt_cc"),
        " の複素数の平方根、",
        math(String.raw`\sqrt{\cdot}^{\,\mathbb{R}_{\ge 0}}:\mathbb{R}_{\ge 0}\to\mathbb{R}_{\ge 0}`),
        " は ",
        ref("definition_of_sqrt_r_positive"),
        " の非負実数の平方根、",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " は ",
        ref("def_phi_cartesian"),
        " の写像である。右辺の ",
        math(String.raw`\theta/2-n\pi`),
        " は実数体 ",
        math(String.raw`\mathbb{R}`),
        " 内の演算（",
        math(String.raw`\theta`),
        " と ",
        math(String.raw`1/2`),
        " の積、および ",
        math(String.raw`n\pi`),
        " との差）である。",
      ]),
    ],
    proof: [
      paragraph(["証明の中で使うものを 2 つ先に置く。"]),
      paragraph([
        "第一に、",
        math(String.raw`0\le\theta-2n\pi<2\pi`),
        " を満たす ",
        math(String.raw`n\in\mathbb{Z}`),
        " は各 ",
        math(String.raw`\theta\in\mathbb{R}`),
        " に対してただ一つ存在する（",
        ref("angle_section_existence_uniqueness"),
        "）。この一意性により ",
        ref("section_of_angle_representation"),
        " の ",
        math(String.raw`s_{[0,2\pi)}`),
        " について",
      ]),
      displayMath(
        String.raw`s_{[0,2\pi)}\!\left([\theta]_{\sim_{\mathrm{angle}}}\right)=\theta-2n\pi`,
      ),
      paragraph(["が成り立つ。"]),
      paragraph([
        "第二に、",
        ref("sqrt_of_real_zero_is_zero"),
        " より ",
        math(String.raw`\sqrt{0}^{\,\mathbb{R}_{\ge 0}}=0`),
        " である。",
      ]),
      paragraph([
        "主張の右辺が代表元 ",
        math(String.raw`(r,\theta)`),
        " の取り方によらないことを先に見る。",
        math(String.raw`(r,\theta)\sim(r',\theta')`),
        " とし、",
        math(String.raw`n,n'\in\mathbb{Z}`),
        " をそれぞれ ",
        math(String.raw`0\le\theta-2n\pi<2\pi`),
        "、",
        math(String.raw`0\le\theta'-2n'\pi<2\pi`),
        " を満たすもの（準備の第一により一意）とする。",
        ref("polar_equivalence_class"),
        " より次の 2 つの場合がある。",
      ]),
      paragraph([
        math(String.raw`r=r'=0`),
        " のとき。準備の第二より両辺の内側の対はそれぞれ ",
        math(String.raw`(0,\theta/2-n\pi)`),
        " と ",
        math(String.raw`(0,\theta'/2-n'\pi)`),
        " であり、第 1 成分がともに ",
        math(String.raw`0`),
        " なので ",
        ref("polar_equivalence_class"),
        "（",
        math(String.raw`r=r'=0`),
        " の場合）により同値、すなわち同じ同値類を定める。",
      ]),
      paragraph([
        math(String.raw`r=r'`),
        " かつ ",
        math(String.raw`\theta\sim_{\mathrm{angle}}\theta'`),
        " のとき。",
        ref("angle_equivalence_class"),
        " より ",
        math(String.raw`\theta-\theta'=2k\pi`),
        " なる ",
        math(String.raw`k\in\mathbb{Z}`),
        " が存在する。このとき ",
        math(String.raw`\theta-2(n'+k)\pi=\theta'-2n'\pi\in[0,2\pi)`),
        " かつ ",
        math(String.raw`n'+k\in\mathbb{Z}`),
        " なので、準備の第一の一意性より ",
        math(String.raw`n=n'+k`),
        " である。したがって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{\theta}{2}-n\pi
&= \frac{\theta'+2k\pi}{2}-(n'+k)\pi
&&(\because\ \theta=\theta'+2k\pi\ \text{（}\blkref{angle_equivalence_class}\text{）と}\ n=n'+k\ \text{（}\blkref{angle_section_existence_uniqueness}\text{）})\\
&= \frac{\theta'}{2}+k\pi-(n'+k)\pi
&&(\because\ \mathbb{R}\ \text{の分配律})\\
&= \frac{\theta'}{2}+k\pi-n'\pi-k\pi
&&(\because\ \mathbb{R}\ \text{の分配律})\\
&= \frac{\theta'}{2}-n'\pi
&&(\because\ \mathbb{R}\ \text{の加法の結合律・交換律})
\end{aligned}`,
      ),
      paragraph([
        "であり、第 1 成分も ",
        math(String.raw`\sqrt{r}^{\,\mathbb{R}_{\ge 0}}=\sqrt{r'}^{\,\mathbb{R}_{\ge 0}}`),
        " で一致するから、両者は同じ対であり同じ同値類を定める。いずれの場合も右辺は代表元によらない。",
      ]),
      paragraph([
        "ここから先は ",
        math(String.raw`r`),
        " の値で 2 つに分かれる。",
      ]),
      paragraph([
        math(String.raw`r\ne 0`),
        " のとき。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sqrt{z}
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{\operatorname{pr}_1(\phi_{\mathrm{polar}}(z))}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}\!\left(\operatorname{pr}_2(\phi_{\mathrm{polar}}(z))\right)\right)\right]_{\sim}\right)
&&(\because\ \mathbb{C}\ \text{の}\ \sqrt{\cdot}\ \text{の定義。}\blkref{def_sqrt_cc})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}\!\left(\operatorname{pr}_2(\phi_{\mathrm{polar}}(z))\right)\right)\right]_{\sim}\right)
&&(\because\ \text{第1座標, 第2座標 の}\ \operatorname{pr}_1\ \text{と}\ \phi_{\mathrm{polar}}(z)=[(r,\theta)]_{\sim}\text{。}\blkref{first_and_second_projections})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}\!\left([\theta]_{\sim_{\mathrm{angle}}}\right)\right)\right]_{\sim}\right)
&&(\because\ \text{第1座標, 第2座標 の}\ \operatorname{pr}_2\ \text{の}\ r\ne0\ \text{の場合。}\blkref{first_and_second_projections})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{1}{2}(\theta-2n\pi)\right)\right]_{\sim}\right)
&&(\because\ \text{準備の第一。}\blkref{angle_section_existence_uniqueness})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{\theta}{2}-n\pi\right)\right]_{\sim}\right)
&&(\because\ \mathbb{R}\ \text{の分配律})
\end{aligned}`,
      ),
      paragraph([
        "であり、これは主張の右辺そのものである。",
      ]),
      paragraph([
        math(String.raw`r=0`),
        " のとき。まず左辺を計算する。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sqrt{z}
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{\operatorname{pr}_1(\phi_{\mathrm{polar}}(z))}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}\!\left(\operatorname{pr}_2(\phi_{\mathrm{polar}}(z))\right)\right)\right]_{\sim}\right)
&&(\because\ \mathbb{C}\ \text{の}\ \sqrt{\cdot}\ \text{の定義。}\blkref{def_sqrt_cc})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{0}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}\!\left([0]_{\sim_{\mathrm{angle}}}\right)\right)\right]_{\sim}\right)
&&(\because\ \text{第1座標, 第2座標 の}\ r=0\ \text{の場合。}\blkref{first_and_second_projections})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(0,\ \tfrac{1}{2}\cdot s_{[0,2\pi)}\!\left([0]_{\sim_{\mathrm{angle}}}\right)\right)\right]_{\sim}\right)
&&(\because\ \text{準備の第二。}\blkref{sqrt_of_real_zero_is_zero})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(0,\ \tfrac{1}{2}\cdot 0\right)\right]_{\sim}\right)
&&(\because\ \blkref{angle_section_of_zero_is_zero})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[(0,0)\right]_{\sim}\right)
&&(\because\ \blkref{real_times_zero_is_zero}\ (x \to \tfrac{1}{2}))\\
&= (0\cdot\cos 0,\ 0\cdot\sin 0)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})\\
&= (0,0)
&&(\because\ \blkref{real_zero_times_is_zero}\ \text{を 2 箇所へ}\ (x \to \cos 0,\ x \to \sin 0))\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の}\ 0_{\mathbb{C}}=\iota_{\mathbb{R}\to\mathbb{C}}(0)=(0,0)\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph(["次に右辺を計算する。"]),
      displayMath(
        String.raw`\begin{aligned}
\phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{\theta}{2}-n\pi\right)\right]_{\sim}\right)
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{0}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{\theta}{2}-n\pi\right)\right]_{\sim}\right)
&&(\because\ r=0\ \text{という、この場合の条件})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(0,\ \tfrac{\theta}{2}-n\pi\right)\right]_{\sim}\right)
&&(\because\ \text{準備の第二。}\blkref{sqrt_of_real_zero_is_zero})\\
&= \left(0\cdot\cos\!\left(\tfrac{\theta}{2}-n\pi\right),\ 0\cdot\sin\!\left(\tfrac{\theta}{2}-n\pi\right)\right)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})\\
&= (0,0)
&&(\because\ \blkref{real_zero_times_is_zero}\ \text{を 2 箇所へ}\ (x \to \cos\!\left(\tfrac{\theta}{2}-n\pi\right),\ x \to \sin\!\left(\tfrac{\theta}{2}-n\pi\right)))\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の}\ 0_{\mathbb{C}}=\iota_{\mathbb{R}\to\mathbb{C}}(0)=(0,0)\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "であり、両辺は一致する。",
        math(String.raw`\cos,\sin`),
        " の値は ",
        math(String.raw`\mathbb{R}`),
        " の元なので、",
        math(String.raw`0`),
        " を掛けて ",
        math(String.raw`(0,0)`),
        " へ移る段は ",
        math(String.raw`\mathbb{R}`),
        " の中の計算である。",
      ]),
      paragraph([
        "以上より、",
        math(String.raw`r\ne 0`),
        " と ",
        math(String.raw`r=0`),
        " のいずれの場合も主張の等式が成り立つ。右辺は代表元の取り方によらないので、主張は ",
        math(String.raw`\phi_{\mathrm{polar}}(z)=[(r,\theta)]_{\sim}`),
        " なる任意の代表元 ",
        math(String.raw`(r,\theta)`),
        " について成り立つ。",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 準備の第二の √0 = 0 の根拠と、それを使う r = 0 の場合の左辺・右辺の鎖の 2 行の参照を、definition_of_sqrt_r_positive から sqrt_of_real_zero_is_zero に替えた（値は不変）。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: r = 0 の場合の左辺・右辺の鎖の最後の行「(0,0) = 0_ℂ」は、名前だけの根拠「ℝ で 0·a = 0」に 0_ℂ = (0,0) を黙って束ねていたので、real_zero_times_is_zero を 2 箇所へ（左辺は x → cos 0・x → sin 0、右辺は x → cos(θ/2 − nπ)・x → sin(θ/2 − nπ)）当てて (0,0) へ移る行と、inclusion_rr_to_cc の 0_ℂ = ι(0) = (0,0) を右辺から左辺へ使う行の 2 行に割った（左辺 8 段・右辺 5 段になった）。式の両端は変えていない。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: r = 0 の場合の左辺の鎖の (0, ½·0) から (0,0) への行の名前だけの根拠「ℝ で a·0 = 0」を、足した主張 real_times_zero_is_zero（x → ½）の参照に替えた（式は不変）。",
        "式変形を一続きにし、根拠を行末の (∵ …) へ移した。原文は Step 1 から Step 5 までの " +
          "5 段構成で、式と式の間に日本語の説明が挟まっていた。準備（n の一意性から出る " +
          "s_{[0,2π)}([θ]) = θ-2nπ と、√0 = 0）を冒頭にまとめ、そのうえで代表元によらないこと・" +
          "r ≠ 0 の場合・r = 0 の場合の計算をそれぞれ一続きの鎖にした。" +
          "段は増えており、減った段は無い（r = 0 の場合は左辺 7 段・右辺 4 段へ、" +
          "代表元によらないことの計算は 4 段へ、それぞれ書き下した）。",
        "原文が Step 番号で並べていた「準備」と「本体」を分けた。Step 1（n の一意性）と " +
          "√0 = 0 は式変形ではなく準備なので冒頭へ移し、Step 2（代表元によらないこと）・" +
          "Step 3（r ≠ 0）・Step 4（r = 0）・Step 5（結論）は、独立した中間目標なので " +
          "そのまま順に置いた（番号は外し、条件で呼ぶ形にした）。",
        "原文が 1 本の式に 3 つの等号を並べていた θ/2 - nπ の計算を、1 行 1 等号の 4 段へ割った。" +
          "原文は θ = θ'+2kπ と n = n'+k をどちらの段で使ったのかが式に書かれていなかった。",
        "主張と仮定は変えていない（r ≠ 0 の仮定を足す必要はない。r = 0 でも主張は成り立ち、" +
          "原文もその場合を Step 4 で扱っている）。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: r = 0 の場合の左辺の鎖の 4 行目の根拠「0 ≤ 0 − 2·0·π < 2π と準備の第一」が、2·0 = 0・0·π = 0・0 − 0 = 0 を書かずに s_{[0,2π)}([0]) から 0 へ移っていた。" +
          "そこで 0 − 2·0·π = 0 の 3 行の鎖（real_times_zero_is_zero（x → 2）・real_zero_times_is_zero（x → π）・ℝ で a − 0 = a）と 0 ≤ 0 < 2π（0 < 2π は pi_is_positive と順序体の正の数どうしの積）を r = 0 の場合の冒頭に置いて s_{[0,2π)}([0]) = 0 − 2·0·π を先に述べ、左辺の鎖の 4 行目をその値の代入とその計算の 2 行に割った（左辺は 9 段になった）。鎖の両端と主張は不変。" +
          "数値検証: sagemath/check/108_sqrt_expansion_via_polar/check_02_zero_radius_rows.sage。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: r = 0 の場合の準備の 0 − 2·0·π = 0 の鎖の 3 行目 0 − 0 = 0 の名前だけの根拠「ℝ で a − 0 = a」を real_minus_zero_is_self（a → 0）の参照に替えた。式は不変。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: r = 0 の場合の冒頭の準備（0 − 2·0·π = 0 の 3 行の鎖、0 ≤ 0 < 2π、準備の第一の整数を 0 と定めて s([0]) = 0 − 2·0·π とする地の文）を、000_calculation_formulae_20_29.ts に足した主張 angle_section_integer_of_zero_is_zero・angle_section_of_zero_is_zero へ移した。左辺の鎖の s([0]) を 0 − 2·0·π に替える行とそれを 0 にする行の 2 行を、angle_section_of_zero_is_zero を引く 1 行にした。鎖の両端と主張は不変。",
      ],
    },
  },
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
   &&(\because\ \blkref{inclusion_rr_to_cc}\ \text{を 2 箇所へ同時適用})\\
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
&&\bigl(\because\ \mathbb{R}\ \text{で}\ -a = (-1)a\ \text{（}\mathbb{R}\ \text{は体 }\blkref{set_and_algebra_notation}\text{）}\text{の}\ a \to \theta\bigr)\\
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
        " なので ",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        " であり、",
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
    id: "calculation_formulae_045_theorem_euler_formula_cos_sin",
    kind: "theorem",
    origin: { path: "_old/typst/parts/000_計算公式/044_theorem_cos_sinのEuler表示.typ", ordinal: 45 },
    title: { tex: String.raw`\cos,\sin\text{のEuler表示}` },
    labels: ["euler_formula_cos_sin"],
    lean: ["Ising2D.euler_formula_cos_sin", "Ising2D.euler_cos_real_inclusion", "Ising2D.euler_sin_real_inclusion"],
    statement: [
      paragraph(["現行の正弦・余弦は ", ref("def_sin"), "、", ref("def_cos"), "、複素数は ", ref("definition_of_cc"), " で定めている。複素数の exp は行列の exp の章で 1 行 1 列の行列の exp として定める。全実数上への拡張と、以下で使うEuler公式の導出は未整備である。"]),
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
        "）、",
        math(String.raw`i=(0,1)\neq0_{\mathbb C}`),
        "（",
        ref("def_imaginary_unit"),
        "。第 2 成分が ",
        math(String.raw`1\neq0`),
        "）なので ",
        math(String.raw`2_{\mathbb C},i\in\mathbb C^{\times}`),
        " であり、",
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
      paragraph([
        "準備として、Eulerの公式 ",
        math(String.raw`\exp(i\varphi) = \cos\varphi + i\sin\varphi`),
        " を ",
        math(String.raw`\varphi=-\theta`),
        " で使う形を書いておく。",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp(-i\theta)
&=\exp\bigl(i(-\theta)_{\mathbb{C}}\bigr)
&&\bigl(\because\ \blkref{i_times_negated_real_is_negation_of_i_times}\ \text{を右辺から左辺へ}\bigr)\\
&=\cos(-\theta) + i\sin(-\theta)
&&(\because\ \text{Eulerの公式})\\
&=\cos\theta + i\,(-\sin\theta)
&&(\because\ \cos\ \text{は偶関数、}\sin\ \text{は奇関数})\\
&=\cos\theta + \bigl(-(i\sin\theta)\bigr)
&&\bigl(\because\ \blkref{i_times_negated_real_is_negation_of_i_times}\ (\theta\to\sin\theta)\bigr)\\
&=\cos\theta - i\sin\theta
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to\cos\theta,\ w\to i\sin\theta)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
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
&&(\because\ \text{Eulerの公式})\\
&=\frac{\exp(i\theta) + \exp(-i\theta)}{2_{\mathbb C}}
&&(\because\ \text{上の準備})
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
&&(\because\ \text{Eulerの公式})\\
&=\frac{\exp(i\theta) - \exp(-i\theta)}{2_{\mathbb C}i}
&&(\because\ \text{上の準備})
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
    id: "calculation_formulae_claim_cos_of_negated_real",
    kind: "claim",
    title: { tex: String.raw`(\cos(-\theta))_{\mathbb C}=(\cos\theta)_{\mathbb C}` },
    labels: ["cos_of_negated_real"],
    lean: ["Ising2D.real_inclusion_cos_neg"],
    statement: [
      paragraph([
        math(String.raw`\theta\in\mathbb R`),
        " とする。",
        math(String.raw`\cos(-\theta),\cos\theta\in\mathbb R`),
        " は ",
        ref("euler_formula_cos_sin"),
        " の前置きのとおり全実数上の ",
        math(String.raw`\cos`),
        " の値で、",
        math(String.raw`r_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像である。このとき",
      ]),
      displayMath(String.raw`(\cos(-\theta))_{\mathbb C}=(\cos\theta)_{\mathbb C}`),
      paragraph([
        "が成り立つ。この主張は ",
        ref("euler_formula_cos_sin"),
        " を前提とし、したがって全実数上の ",
        math(String.raw`\cos,\sin`),
        " の拡張（未整備）に依る。",
        ref("euler_formula_cos_sin"),
        " の証明は ",
        math(String.raw`\cos`),
        " の偶性と ",
        math(String.raw`\sin`),
        " の奇性を名前だけで使っており、この主張はそれを ",
        ref("euler_formula_cos_sin"),
        " の主張から導き直したものである（偶性・奇性を前提から外すものではない）。",
      ]),
    ],
    proof: [
      paragraph([
        "分母の ",
        math(String.raw`2`),
        " は ",
        ref("euler_formula_cos_sin"),
        " の読みのとおり ",
        math(String.raw`2_{\mathbb C}`),
        " である。",
        math(String.raw`2_{\mathbb C}=(2_{\mathbb R})_{\mathbb C}=(2,0)\neq(0,0)=0_{\mathbb C}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "。第 1 成分が ",
        math(String.raw`2\neq0`),
        "）なので ",
        math(String.raw`2_{\mathbb C}\in\mathbb C^{\times}`),
        " であり、分数は ",
        ref("def_complex_quotient"),
        " の商（",
        math(String.raw`w\to2_{\mathbb C}`),
        "）として定まる。",
        math(String.raw`-\theta\in\mathbb R`),
        " なので ",
        ref("euler_formula_cos_sin"),
        " を ",
        math(String.raw`-\theta`),
        " にも適用できる。",
      ]),
      displayMath(String.raw`\begin{aligned}
(\cos(-\theta))_{\mathbb C}
&= \frac{\exp\bigl(i(-\theta)_{\mathbb C}\bigr) + \exp\bigl(-(i(-\theta)_{\mathbb C})\bigr)}{2}
&&(\because\ \blkref{euler_formula_cos_sin}\ \text{を}\ -\theta\ \text{に適用})\\
&= \frac{\exp\bigl(-(i\theta_{\mathbb C})\bigr) + \exp\bigl(-(i(-\theta)_{\mathbb C})\bigr)}{2}
&&(\because\ \blkref{i_times_negated_real_is_negation_of_i_times})\\
&= \frac{\exp\bigl(-(i\theta_{\mathbb C})\bigr) + \exp(i\theta_{\mathbb C})}{2}
&&(\because\ \blkref{negation_of_i_times_negated_real_is_i_times})\\
&= \frac{\exp(i\theta_{\mathbb C}) + \exp\bigl(-(i\theta_{\mathbb C})\bigr)}{2}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の可換律})\\
&= (\cos\theta)_{\mathbb C}
&&(\because\ \blkref{euler_formula_cos_sin})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明）: relation_of_gamma_2_theta_tilde の準備の第一の cos(-θ) の 5 行の鎖を、i_times_negated_real_is_negation_of_i_times と同じ理由でこの主張へ移した。鎖の中身は変えていない（実数の包含の像と -(iθ) の括弧を明示した）。",
        "2026-11-11（Lean の通しの証明）: 前置きの「体で 2_ℂ ≠ 0_ℂ なので分数は定まる」を、2_ℂ = (2_ℝ)_ℂ = (2,0) ≠ (0,0)（inclusion_rr_to_cc）の成分の比較と def_complex_quotient の商（w → 2_ℂ）の参照に替えた。鎖は変えていない。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_sin_of_negated_real",
    kind: "claim",
    title: { tex: String.raw`(\sin(-\theta))_{\mathbb C}=-(\sin\theta)_{\mathbb C}` },
    labels: ["sin_of_negated_real"],
    lean: ["Ising2D.real_inclusion_sin_neg"],
    statement: [
      paragraph([
        math(String.raw`\theta\in\mathbb R`),
        " とする。",
        math(String.raw`\sin(-\theta),\sin\theta\in\mathbb R`),
        " は ",
        ref("euler_formula_cos_sin"),
        " の前置きのとおり全実数上の ",
        math(String.raw`\sin`),
        " の値、",
        math(String.raw`r_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像、",
        math(String.raw`-(\sin\theta)_{\mathbb C}`),
        " は ",
        ref("multiply_by_minus_one"),
        " の符号反転である。このとき",
      ]),
      displayMath(String.raw`(\sin(-\theta))_{\mathbb C}=-(\sin\theta)_{\mathbb C}`),
      paragraph([
        "が成り立つ。この主張は ",
        ref("euler_formula_cos_sin"),
        " を前提とし、したがって全実数上の ",
        math(String.raw`\cos,\sin`),
        " の拡張（未整備）に依る。",
        ref("euler_formula_cos_sin"),
        " の証明は ",
        math(String.raw`\cos`),
        " の偶性と ",
        math(String.raw`\sin`),
        " の奇性を名前だけで使っており、この主張はそれを ",
        ref("euler_formula_cos_sin"),
        " の主張から導き直したものである（偶性・奇性を前提から外すものではない）。",
      ]),
    ],
    proof: [
      paragraph([
        "分母の ",
        math(String.raw`2`),
        " は ",
        ref("euler_formula_cos_sin"),
        " の読みのとおり ",
        math(String.raw`2_{\mathbb C}`),
        " である。",
        math(String.raw`2_{\mathbb C}=(2_{\mathbb R})_{\mathbb C}=(2,0)\neq(0,0)=0_{\mathbb C}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "。第 1 成分が ",
        math(String.raw`2\neq0`),
        "）、",
        math(String.raw`i=(0,1)\neq0_{\mathbb C}`),
        "（",
        ref("def_imaginary_unit"),
        "。第 2 成分が ",
        math(String.raw`1\neq0`),
        "）なので ",
        math(String.raw`2_{\mathbb C},i\in\mathbb C^{\times}`),
        " であり、",
        ref("multiplicative_group_of_cc"),
        " の群の積で ",
        math(String.raw`2_{\mathbb C}i\in\mathbb C^{\times}`),
        "、すなわち ",
        math(String.raw`2_{\mathbb C}i\neq0_{\mathbb C}`),
        " である。したがって分数は ",
        ref("def_complex_quotient"),
        " の商（",
        math(String.raw`w\to2_{\mathbb C}i`),
        "）として定まる。",
        math(String.raw`-\theta\in\mathbb R`),
        " なので ",
        ref("euler_formula_cos_sin"),
        " を ",
        math(String.raw`-\theta`),
        " にも適用できる。",
      ]),
      displayMath(String.raw`\begin{aligned}
(\sin(-\theta))_{\mathbb C}
&= \frac{\exp\bigl(i(-\theta)_{\mathbb C}\bigr) - \exp\bigl(-(i(-\theta)_{\mathbb C})\bigr)}{2i}
&&(\because\ \blkref{euler_formula_cos_sin}\ \text{を}\ -\theta\ \text{に適用})\\
&= \frac{\exp\bigl(-(i\theta_{\mathbb C})\bigr) - \exp\bigl(-(i(-\theta)_{\mathbb C})\bigr)}{2i}
&&(\because\ \blkref{i_times_negated_real_is_negation_of_i_times})\\
&= \frac{\exp\bigl(-(i\theta_{\mathbb C})\bigr) - \exp(i\theta_{\mathbb C})}{2i}
&&(\because\ \blkref{negation_of_i_times_negated_real_is_i_times})\\
&= \frac{-\Bigl(\exp(i\theta_{\mathbb C}) - \exp\bigl(-(i\theta_{\mathbb C})\bigr)\Bigr)}{2i}
&&\bigl(\because\ \blkref{reversed_difference_is_negation_of_difference_in_cc}\ (a \to \exp(i\theta_{\mathbb C}),\ b \to \exp(-(i\theta_{\mathbb C})))\bigr)\\
&= \Bigl(-\Bigl(\exp(i\theta_{\mathbb C}) - \exp\bigl(-(i\theta_{\mathbb C})\bigr)\Bigr)\Bigr)(2i)^{-1}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to-(\exp(i\theta_{\mathbb C}) - \exp(-(i\theta_{\mathbb C}))),\ w\to2i)\bigr)\\
&= \Bigl((-1_{\mathbb C})\Bigl(\exp(i\theta_{\mathbb C}) - \exp\bigl(-(i\theta_{\mathbb C})\bigr)\Bigr)\Bigr)(2i)^{-1}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to\exp(i\theta_{\mathbb C}) - \exp(-(i\theta_{\mathbb C})))\bigr)\\
&= (-1_{\mathbb C})\Bigl(\Bigl(\exp(i\theta_{\mathbb C}) - \exp\bigl(-(i\theta_{\mathbb C})\bigr)\Bigr)(2i)^{-1}\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}\bigr)\\
&= -\Bigl(\Bigl(\exp(i\theta_{\mathbb C}) - \exp\bigl(-(i\theta_{\mathbb C})\bigr)\Bigr)(2i)^{-1}\Bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to(\exp(i\theta_{\mathbb C}) - \exp(-(i\theta_{\mathbb C})))(2i)^{-1})\ \text{を右辺から左辺へ}\bigr)\\
&= -\frac{\exp(i\theta_{\mathbb C}) - \exp\bigl(-(i\theta_{\mathbb C})\bigr)}{2i}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to\exp(i\theta_{\mathbb C}) - \exp(-(i\theta_{\mathbb C})),\ w\to2i)\ \text{を右辺から左辺へ}\bigr)\\
&= -(\sin\theta)_{\mathbb C}
&&(\because\ \blkref{euler_formula_cos_sin})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明）: relation_of_gamma_2_theta_tilde の準備の第一の sin(-θ) の 6 行の鎖を、i_times_negated_real_is_negation_of_i_times と同じ理由でこの主張へ移した。鎖の中身は変えていない（実数の包含の像と -(iθ) の括弧を明示した）。",
        "2026-11-11（Lean の通しの証明）: 前置きの「分数は定まる」に def_complex_quotient の商（w → 2_ℂ i）の参照を足した。鎖の 5 行目「ℂ は体なので (-x)/y = -(x/y)」を、def_complex_quotient・multiply_by_minus_one・積の結合律・multiply_by_minus_one（右辺から左辺へ）・def_complex_quotient（右辺から左辺へ）の 5 行に割った（鎖は 10 行になった）。前置きの 2_ℂ = (2,0) に inclusion_rr_to_cc の像であることを書き添えた。ほかの行は変えていない。",
        "2026-11-11（Lean の通しの証明）: 4 行目の根拠「ℂ で b - a = -(a - b)（ℂ は体）」を主張 reversed_difference_is_negation_of_difference_in_cc（a → exp(iθ_ℂ)、b → exp(-(iθ_ℂ))）の参照に替えた。鎖の式は変えていない。",
      ],
    },
  },
  {
    id: "calculation_formulae_claim_i_times_inverse_of_two_i_is_inverse_of_two_in_cc",
    kind: "claim",
    title: { tex: String.raw`i\,(2_{\mathbb C}i)^{-1}=2_{\mathbb C}^{-1}` },
    labels: ["i_times_inverse_of_two_i_is_inverse_of_two_in_cc"],
    lean: ["Ising2D.complex_I_mul_inv_two_mul_I", "Ising2D.complex_I_ne_zero_by_im", "Ising2D.complex_two_mul_I_ne_zero"],
    statement: [
      paragraph([
        math(String.raw`i`),
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位、",
        math(String.raw`2_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=2`),
        " である。",
        math(String.raw`2_{\mathbb C}=(2_{\mathbb R})_{\mathbb C}=(2,0)\neq(0,0)=0_{\mathbb C}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "。第 1 成分が ",
        math(String.raw`2\neq0`),
        "）、",
        math(String.raw`i=(0,1)\neq0_{\mathbb C}`),
        "（",
        ref("def_imaginary_unit"),
        "。第 2 成分が ",
        math(String.raw`1\neq0`),
        "）なので ",
        math(String.raw`2_{\mathbb C},i\in\mathbb C^{\times}`),
        " であり、",
        ref("multiplicative_group_of_cc"),
        " の群の積で ",
        math(String.raw`2_{\mathbb C}i\in\mathbb C^{\times}`),
        " である。",
        math(String.raw`2_{\mathbb C}^{-1},(2_{\mathbb C}i)^{-1}\in\mathbb C`),
        " は ",
        ref("multiplicative_group_of_cc"),
        " の逆元である。このとき",
      ]),
      displayMath(String.raw`i\,(2_{\mathbb C}i)^{-1}=2_{\mathbb C}^{-1}`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`1_{\mathbb C}`),
        " は ",
        ref("complex_numbers_form_a_field"),
        " の積の単位元である。主張の左辺から",
      ]),
      displayMath(String.raw`\begin{aligned}
i\,(2_{\mathbb C}i)^{-1}
&=1_{\mathbb C}\bigl(i\,(2_{\mathbb C}i)^{-1}\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ}\bigr)\\
&=\bigl(2_{\mathbb C}^{-1}2_{\mathbb C}\bigr)\bigl(i\,(2_{\mathbb C}i)^{-1}\bigr)
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (2_{\mathbb C}\in\mathbb C^{\times})\ \text{を右辺から左辺へ}\bigr)\\
&=2_{\mathbb C}^{-1}\Bigl(2_{\mathbb C}\bigl(i\,(2_{\mathbb C}i)^{-1}\bigr)\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}\bigr)\\
&=2_{\mathbb C}^{-1}\bigl((2_{\mathbb C}i)(2_{\mathbb C}i)^{-1}\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ}\bigr)\\
&=2_{\mathbb C}^{-1}1_{\mathbb C}
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (2_{\mathbb C}i\in\mathbb C^{\times})\bigr)\\
&=2_{\mathbb C}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元}\bigr)
\end{aligned}`),
      paragraph(["となる。"]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。同じ 6 行の鎖が exp_of_negative_i_real_as_cos_minus_i_sin の準備の鎖と、relation_of_gamma_2_theta_tilde・periodicity_of_check_fermi の準備の第一の cos + i sin の鎖の中に重複していたので、主張にして 3 か所から引くようにした（one_plus_one_is_two_in_cc・sum_minus_difference_is_twice_second_in_cc と同じ扱い）。鎖の行と根拠は exp_of_negative_i_real_as_cos_minus_i_sin の準備の鎖のまま運んだ。",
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
        ref("euler_formula_cos_sin"),
        " と同じく、実数 ",
        math(String.raw`\cos\theta,\sin\theta`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の包含で ",
        math(String.raw`\mathbb C`),
        " の元 ",
        math(String.raw`(\cos\theta)_{\mathbb C},(\sin\theta)_{\mathbb C}`),
        " として読み、",
        ref("euler_formula_cos_sin"),
        " の ",
        math(String.raw`\exp(\pm i\theta)`),
        " を ",
        math(String.raw`\exp(\pm i\theta_{\mathbb C})`),
        " と書く。このとき",
      ]),
      displayMath(String.raw`\exp(-i\theta_{\mathbb C})=(\cos\theta)_{\mathbb C}-i(\sin\theta)_{\mathbb C}`),
      paragraph([
        "が成り立つ。全実数上の ",
        math(String.raw`\cos,\sin`),
        " は ",
        ref("euler_formula_cos_sin"),
        " の前置きのとおり未整備である。この主張は ",
        ref("euler_formula_cos_sin"),
        " を前提とし、したがって全実数上の ",
        math(String.raw`\cos,\sin`),
        " の拡張（未整備）に依る。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`a:=\exp(i\theta_{\mathbb C})\in\mathbb C`),
        "、",
        math(String.raw`b:=\exp(-i\theta_{\mathbb C})\in\mathbb C`),
        " とおく。",
        math(String.raw`2_{\mathbb C}=(2_{\mathbb R})_{\mathbb C}=(2,0)\neq(0,0)=0_{\mathbb C}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "。第 1 成分が ",
        math(String.raw`2\neq0`),
        "）、",
        math(String.raw`i=(0,1)\neq0_{\mathbb C}`),
        "（",
        ref("def_imaginary_unit"),
        "。第 2 成分が ",
        math(String.raw`1\neq0`),
        "）なので ",
        math(String.raw`2_{\mathbb C},i\in\mathbb C^{\times}`),
        " であり、",
        ref("multiplicative_group_of_cc"),
        " の群の積で ",
        math(String.raw`2_{\mathbb C}i\in\mathbb C^{\times}`),
        " である。したがって逆元 ",
        math(String.raw`2_{\mathbb C}^{-1},(2_{\mathbb C}i)^{-1}\in\mathbb C`),
        " と、以下の ",
        ref("def_complex_quotient"),
        " の商は定まる。",
        math(String.raw`1_{\mathbb C},2_{\mathbb C},-1_{\mathbb C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb C}`),
        " の ",
        math(String.raw`r=1,2,-1`),
        " である。",
      ]),
      paragraph(["主張の左辺から"]),
      displayMath(String.raw`\begin{aligned}
b
&=1_{\mathbb C}b
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ}\bigr)\\
&=\bigl(2_{\mathbb C}^{-1}2_{\mathbb C}\bigr)b
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (2_{\mathbb C}\in\mathbb C^{\times})\ \text{を右辺から左辺へ}\bigr)\\
&=2_{\mathbb C}^{-1}\bigl(2_{\mathbb C}b\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}\bigr)\\
&=\bigl(2_{\mathbb C}b\bigr)2_{\mathbb C}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律}\bigr)\\
&=\frac{2_{\mathbb C}b}{2_{\mathbb C}}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to2_{\mathbb C}b,\ w\to2_{\mathbb C})\ \text{を右辺から左辺へ}\bigr)\\
&=\frac{(a+b)-(a-b)}{2_{\mathbb C}}
&&\bigl(\because\ \blkref{sum_minus_difference_is_twice_second_in_cc}\ \text{を右辺から左辺へ}\bigr)\\
&=\bigl((a+b)-(a-b)\bigr)2_{\mathbb C}^{-1}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to(a+b)-(a-b),\ w\to2_{\mathbb C})\bigr)\\
&=\Bigl((a+b)+\bigl(-(a-b)\bigr)\Bigr)2_{\mathbb C}^{-1}
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to a+b,\ w\to a-b)\bigr)\\
&=(a+b)\,2_{\mathbb C}^{-1}+\bigl(-(a-b)\bigr)2_{\mathbb C}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の右からの分配律}\bigr)\\
&=(a+b)\,2_{\mathbb C}^{-1}+\bigl((-1_{\mathbb C})(a-b)\bigr)2_{\mathbb C}^{-1}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to a-b)\bigr)\\
&=(a+b)\,2_{\mathbb C}^{-1}+(-1_{\mathbb C})\bigl((a-b)\,2_{\mathbb C}^{-1}\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}\bigr)\\
&=(a+b)\,2_{\mathbb C}^{-1}+\Bigl(-\bigl((a-b)\,2_{\mathbb C}^{-1}\bigr)\Bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z\to(a-b)\,2_{\mathbb C}^{-1})\ \text{を右辺から左辺へ}\bigr)\\
&=(a+b)\,2_{\mathbb C}^{-1}-(a-b)\,2_{\mathbb C}^{-1}
&&\bigl(\because\ \blkref{def_complex_difference}\ (z\to(a+b)\,2_{\mathbb C}^{-1},\ w\to(a-b)\,2_{\mathbb C}^{-1})\ \text{を右辺から左辺へ}\bigr)\\
&=\frac{a+b}{2_{\mathbb C}}-\frac{a-b}{2_{\mathbb C}}
&&\bigl(\because\ \blkref{def_complex_quotient}\ \text{を 2 か所へ右辺から左辺へ}\bigr)\\
&=(\cos\theta)_{\mathbb C}-\frac{a-b}{2_{\mathbb C}}
&&\bigl(\because\ \blkref{euler_formula_cos_sin}\text{ の第 1 の等式を右辺から左辺へ}\bigr)\\
&=(\cos\theta)_{\mathbb C}-(a-b)\,2_{\mathbb C}^{-1}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to a-b,\ w\to2_{\mathbb C})\bigr)\\
&=(\cos\theta)_{\mathbb C}-(a-b)\bigl(i\,(2_{\mathbb C}i)^{-1}\bigr)
&&\bigl(\because\ \blkref{i_times_inverse_of_two_i_is_inverse_of_two_in_cc}\ \text{を右辺から左辺へ}\bigr)\\
&=(\cos\theta)_{\mathbb C}-\bigl((a-b)\,i\bigr)(2_{\mathbb C}i)^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ}\bigr)\\
&=(\cos\theta)_{\mathbb C}-\bigl(i\,(a-b)\bigr)(2_{\mathbb C}i)^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律}\bigr)\\
&=(\cos\theta)_{\mathbb C}-i\bigl((a-b)(2_{\mathbb C}i)^{-1}\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}\bigr)\\
&=(\cos\theta)_{\mathbb C}-i\cdot\frac{a-b}{2_{\mathbb C}i}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to a-b,\ w\to2_{\mathbb C}i)\ \text{を右辺から左辺へ}\bigr)\\
&=(\cos\theta)_{\mathbb C}-i(\sin\theta)_{\mathbb C}
&&\bigl(\because\ \blkref{euler_formula_cos_sin}\text{ の第 2 の等式を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph(["となる。"]),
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
      ],
    },
  },
]);
