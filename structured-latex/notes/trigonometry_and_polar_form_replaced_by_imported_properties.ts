import { defineNotes, paragraph, math, displayMath, list, ref } from "../schema.ts";
import type { Label } from "../schema.ts";

// 実数の余弦・正弦・円周率を本文で定義も証明もせずに用いるものにしたことで、本文に要らなくなった定義・主張。文書本体ではない。
//
// 2026-12-13 の代表の指示「実数上の cos sin の諸性質については、定理として一通り記述した上で全て証明は省き」
// 「前提、必要のない性質は定義も定理として記述もしない」で、cos・sin・π は本文 real_cos_sin_and_pi_used_without_proof が
// 定義せずに用い、最終定理の証明が使う性質だけを証明せずに持ち込むものにした。
// そのため、弧の長さで arcsin・sin・cos・π を作る段、[-π/2, π/2] の上の sin・cos の値と評価の主張、
// 偏角の切断と極形式、極形式で定める複素数の平方根と、Euler の公式から導いていた cos・sin の偶奇性を、主張と証明ごと移した。
// 複素数の絶対値は def_complex_absolute_value で成分から直接定め、固有値・固有ベクトルは複素数の平方根を経ずに書く。
// 移したブロックどうしの参照は 〔ラベル〕 の文字列に置き換えた。

const REPLACED = paragraph<Label>([
  "【本文から移した。理由: 実数の余弦・正弦・円周率を本文で定義も証明もせずに用いるものにしたので（2026-12-13 の代表の指示）、このブロックは最終定理の証明に要らなくなったため。】",
]);

export default defineNotes([
  {
    id: "note_calc_formulae_009_sqrt_minus_one_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: { tex: "\\sqrt{-1}" },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calc_formulae_009_sqrt_minus_one（labels なし、もとは structured-latex/content/000_calculation_formulae_00_09.ts）。複素数の平方根 〔def_sqrt_cc〕 を本文から移したので、それに依るこの記号も移した。本文のどのブロックもこの記号を使っていない。以下は本文にあったときの定義。"]),
      displayMath("\\sqrt{-1}:=\\sqrt{-1_{\\mathbb{C}}}"),
    ],
  },

  {
    id: "note_calc_formulae_011_definition_unit_circle_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { text: "単位円" },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calc_formulae_011_definition_unit_circle（labels: def_unit_circle、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの定義。"]),
      paragraph([ref("definition_of_cc"), " の台集合上で"]),
      displayMath("C_{\\mathrm{unit}}:=\\{(x,y)\\in\\mathbb{C}\\mid x^2+y^2=1\\}"),
      paragraph([math("C_{\\mathrm{unit}}"), " を単位円と呼ぶ。"]),
    ],
  },

  {
    id: "note_calc_formulae_012_definition_arc_length_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { text: "円弧の定義" },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calc_formulae_012_definition_arc_length（labels: def_arc_length、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの定義。"]),
      paragraph(["〔def_unit_circle〕", " の点について、"]),
      displayMath("P:=(x,y),\\ Q:=(x',y')\\in C_{\\mathrm{unit}}"),
      paragraph([
        "について、齋藤微積分 命題 2.1.3 (1) を満たす実数 ",
        math("l(PQ)"),
        " がただ一つ存在し、それを弧 ",
        math("PQ"),
        " の長さと呼ぶ。",
      ]),
    ],
  },

  {
    id: "note_calc_formulae_014_definition_inverse_trig_functions_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: "\\arcsin\\text{ の定義}" },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calc_formulae_014_definition_inverse_trig_functions（labels: def_arcsin, def_inverse_trig_functions、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの定義。"]),
      paragraph([ref("definition_of_cc"), "、", "〔def_unit_circle〕", "、", "〔def_arc_length〕", "、", ref("definition_of_sqrt_r_positive"), " の記号を用いる。"]),
      displayMath("A:=(1,0)\\in\\mathbb{C}"),
      list([
        [
          paragraph([
            "i) ",
            math("\\arcsin:\\{y\\in\\mathbb{R}\\mid -1\\le y\\le 1\\}\\to\\mathbb{R}"),
            " を以下のように定める。",
          ]),
          paragraph([
            math("y\\in\\mathbb{R},\\ 0\\le y\\le 1"),
            " について、",
            math("P:=(\\sqrt{1-y^2}^{(\\mathbb{R}_{\\ge 0})},y)\\in C_{\\mathrm{unit}}"),
            " とおき、",
          ]),
          displayMath("\\arcsin(y):=l(AP)"),
          paragraph(["と定める。"]),
          paragraph([math("y'\\in\\mathbb{R},\\ -1\\le y'<0"), " について、"]),
          displayMath("\\arcsin(y'):=-\\arcsin(-y')"),
          paragraph(["と定める。"]),
        ],
      ]),
    ],
  },

  {
    id: "note_calc_formulae_014b_claim_arcsin_bijection_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { text: "arcsin の値域・狭義単調増加・全単射・連続" },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック calc_formulae_014b_claim_arcsin_bijection（labels: arcsin_is_bijection、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph(["〔def_arcsin〕", " の ", math(String.raw`\arcsin:[-1,1]\to\mathbb R`), " について次が成り立つ（", math(String.raw`\mathbb R`), " を使うのは、弧の長さ ", math(String.raw`l(AP)`), " と ", math(String.raw`\pi`), " が実数だからである）。"]),
      list([
        [paragraph(["値域: 任意の ", math(String.raw`y\in[-1,1]`), " について ", math(String.raw`-\pi/2\le\arcsin(y)\le\pi/2`), "。"])],
        [paragraph(["狭義単調増加: ", math(String.raw`y_1,y_2\in[-1,1]`), "、", math(String.raw`y_1<y_2`), " ならば ", math(String.raw`\arcsin(y_1)<\arcsin(y_2)`), "。"])],
        [paragraph(["全単射: 任意の ", math(String.raw`\theta\in[-\pi/2,\pi/2]`), " について、", math(String.raw`\arcsin(y)=\theta`), " を満たす ", math(String.raw`y\in[-1,1]`), " がただ一つ存在する。"])],
        [paragraph(["連続: 任意の ", math(String.raw`y_0\in[-1,1]`), " と ", math(String.raw`\varepsilon\in\mathbb R_{>0}`), " に対し、", math(String.raw`\delta\in\mathbb R_{>0}`), " が存在して、", math(String.raw`|y-y_0|<\delta`), " を満たす任意の ", math(String.raw`y\in[-1,1]`), " について ", math(String.raw`|\arcsin(y)-\arcsin(y_0)|<\varepsilon`), "。"])],
      ]),
      paragraph(["証明。"]),
      paragraph([
        "準備。", math(String.raw`f:[0,1]\to\mathbb R`), " を ", "〔def_arcsin〕", " の第一の式 ", math(String.raw`f(y):=l(AP)`), " とおく。",
        "齋藤微積分 命題 2.1.5 を ", math("f"), " に適用すると、", math("f"), " は狭義単調増加で、", math(String.raw`f([0,1])=[0,\pi/2]`), " である（外部文献に委ねるのはこの二点だけである）。",
        "像が ", math(String.raw`[0,\pi/2]`), " なので ", math(String.raw`f(0)\ge0`), " であり、", math(String.raw`f(y_\ast)=0`), " を満たす ", math(String.raw`y_\ast\in[0,1]`), " がある。",
      ]),
      displayMath(String.raw`\begin{aligned}
f(0)
&\le f(y_\ast)
&&(\because\ 0\le y_\ast\ \text{と}\ f\ \text{の単調増加})\\
&= 0
&&(\because\ y_\ast\ \text{の取り方})
\end{aligned}`),
      paragraph(["と ", math(String.raw`f(0)\ge0`), " より ", math(String.raw`f(0)=0`), " である。"]),
      paragraph([
        "値域。", math(String.raw`0\le y\le1`), " なら ", math(String.raw`\arcsin(y)=f(y)\in[0,\pi/2]`), "（", "〔def_arcsin〕", " の第一の式）。",
        math(String.raw`-1\le y'<0`), " なら ", math(String.raw`0<-y'\le1`), " であり、",
      ]),
      displayMath(String.raw`\begin{aligned}
\arcsin(y')
&= -f(-y')
&&(\because\ \text{〔def_arcsin〕}\ \text{の第二の式と第一の式})\\
&< -f(0)
&&(\because\ 0<-y'\ \text{と}\ f\ \text{の狭義単調増加})\\
&= 0
&&(\because\ f(0)=0)
\end{aligned}`),
      paragraph([
        "かつ ", math(String.raw`\arcsin(y')=-f(-y')\ge-\pi/2`), "（", math(String.raw`f(-y')\le\pi/2`), "）。よって ", math(String.raw`\arcsin(y')\in[-\pi/2,0)`), " で、値域の主張を得る。",
      ]),
      paragraph([
        "狭義単調増加。", math(String.raw`y_1<y_2`), " とする。", math(String.raw`0\le y_1`), " なら ", math(String.raw`\arcsin(y_1)=f(y_1)<f(y_2)=\arcsin(y_2)`), "（", math("f"), " の狭義単調増加）。",
        math(String.raw`y_1<0\le y_2`), " なら値域の段落より ", math(String.raw`\arcsin(y_1)<0\le\arcsin(y_2)`), "。",
        math(String.raw`y_1<y_2<0`), " なら ", math(String.raw`0<-y_2<-y_1\le1`), " であり、",
      ]),
      displayMath(String.raw`\begin{aligned}
\arcsin(y_1)
&= -f(-y_1)
&&(\because\ \text{〔def_arcsin〕}\ \text{の第二の式と第一の式})\\
&< -f(-y_2)
&&(\because\ -y_2<-y_1\ \text{と}\ f\ \text{の狭義単調増加})\\
&= \arcsin(y_2)
&&(\because\ \text{〔def_arcsin〕}\ \text{の第二の式と第一の式})
\end{aligned}`),
      paragraph([
        "全単射。存在: ", math(String.raw`\theta\in[0,\pi/2]`), " なら ", math(String.raw`f([0,1])=[0,\pi/2]`), " より ", math(String.raw`f(y)=\theta`), " となる ", math(String.raw`y\in[0,1]`), " があり、", math(String.raw`\arcsin(y)=f(y)=\theta`), "。",
        math(String.raw`\theta\in[-\pi/2,0)`), " なら ", math(String.raw`-\theta\in(0,\pi/2]`), " なので ", math(String.raw`f(y_\theta)=-\theta`), " となる ", math(String.raw`y_\theta\in[0,1]`), " があり、",
        math(String.raw`f(0)=0\ne-\theta`), " より ", math(String.raw`y_\theta\in(0,1]`), "、すなわち ", math(String.raw`y':=-y_\theta\in[-1,0)`), " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\arcsin(y')
&= -f(-y')
&&(\because\ \text{〔def_arcsin〕}\ \text{の第二の式と第一の式})\\
&= -f(y_\theta)
&&(\because\ -y'=y_\theta)\\
&= \theta
&&(\because\ y_\theta\ \text{の取り方})
\end{aligned}`),
      paragraph([
        "一意性: ", math(String.raw`y_1\ne y_2`), " なら、小さい方を ", math(String.raw`y_1`), " とすれば狭義単調増加の段落より ", math(String.raw`\arcsin(y_1)<\arcsin(y_2)`), " なので、値は異なる。",
      ]),
      paragraph([
        "連続。", math(String.raw`\theta_0:=\arcsin(y_0)`), "、", math(String.raw`\theta_-:=\max(\theta_0-\varepsilon/2,-\pi/2)`), "、", math(String.raw`\theta_+:=\min(\theta_0+\varepsilon/2,\pi/2)`), " とおく。",
        "値域の段落より ", math(String.raw`\theta_0\in[-\pi/2,\pi/2]`), " なので、", math(String.raw`\max`), "・", math(String.raw`\min`), " の定義より ", math(String.raw`-\pi/2\le\theta_-\le\theta_0\le\theta_+\le\pi/2`), " である。よって、全単射の段落より ", math(String.raw`\arcsin(y_\pm)=\theta_\pm`), " となる ", math(String.raw`y_\pm\in[-1,1]`), " がある。",
        "この不等式と狭義単調増加の段落（の対偶）より ", math(String.raw`y_-\le y_0\le y_+`), " である。",
        math(String.raw`\delta`), " を、", math(String.raw`y_-<y_0`), " なら ", math(String.raw`y_0-y_-`), "、", math(String.raw`y_0<y_+`), " なら ", math(String.raw`y_+-y_0`), "、および ", math("1"), " のうちの最小値とおくと ", math(String.raw`\delta>0`), " である。",
        math(String.raw`|y-y_0|<\delta`), " とする。下側: ", math(String.raw`y_-<y_0`), " なら ", math(String.raw`y>y_0-\delta\ge y_-`), " なので ", math(String.raw`\arcsin(y)>\theta_-`), "（狭義単調増加）。",
        math(String.raw`y_-=y_0`), " なら ", math(String.raw`\theta_-=\theta_0`), " なので ", math(String.raw`\theta_-=-\pi/2`), "（", math(String.raw`\theta_0-\varepsilon/2<\theta_0`), "）であり、値域の段落より ", math(String.raw`\arcsin(y)\ge\theta_-`), "。",
        "上側: ", math(String.raw`y_0<y_+`), " なら ", math(String.raw`y<y_0+\delta\le y_+`), " なので ", math(String.raw`\arcsin(y)<\theta_+`), "（狭義単調増加）。",
        math(String.raw`y_+=y_0`), " なら ", math(String.raw`\theta_+=\theta_0`), " なので ", math(String.raw`\theta_+=\pi/2`), "（", math(String.raw`\theta_0<\theta_0+\varepsilon/2`), "）であり、値域の段落より ", math(String.raw`\arcsin(y)\le\theta_+`), "。",
        "よって ", math(String.raw`\theta_0-\varepsilon/2\le\theta_-\le\arcsin(y)\le\theta_+\le\theta_0+\varepsilon/2`), " であり、",
      ]),
      displayMath(String.raw`\begin{aligned}
|\arcsin(y)-\arcsin(y_0)|
&= |\arcsin(y)-\theta_0|
&&(\because\ \theta_0\ \text{の定義})\\
&\le \varepsilon/2
&&(\because\ \theta_0-\varepsilon/2\le\arcsin(y)\le\theta_0+\varepsilon/2)\\
&< \varepsilon
&&(\because\ \varepsilon>0)
\end{aligned}`),
    ],
  },

  {
    id: "note_calc_formulae_claim_arcsin_of_one_is_half_pi_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: String.raw`\arcsin(1) = \pi/2` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック calc_formulae_claim_arcsin_of_one_is_half_pi（labels: arcsin_of_one_is_half_pi、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔def_arcsin〕",
        " の ",
        math(String.raw`\arcsin`),
        " と ",
        "〔arcsin_is_bijection〕",
        " の ",
        math(String.raw`\pi \in \mathbb{R}`),
        " について ",
        math(String.raw`\arcsin(1) = \pi/2`),
        " である（",
        math(String.raw`\mathbb{R}`),
        " を使うのは、",
        "〔def_arcsin〕",
        " の弧の長さと ",
        math(String.raw`\pi`),
        " が実数だからである）。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "準備。",
        math(String.raw`f:[0,1]\to\mathbb R`),
        " を ",
        "〔def_arcsin〕",
        " の第一の式 ",
        math(String.raw`f(y):=l(AP)`),
        " とおく。齋藤微積分 命題 2.1.5 を ",
        math("f"),
        " に適用すると、",
        math("f"),
        " は狭義単調増加で、",
        math(String.raw`f([0,1])=[0,\pi/2]`),
        " である（外部文献に委ねるのはこの二点だけである）。",
        math(String.raw`1\in[0,1]`),
        " なので ",
        math(String.raw`f(1)\in f([0,1])=[0,\pi/2]`),
        "、すなわち ",
        math(String.raw`0\le f(1)`),
        " かつ ",
        math(String.raw`f(1)\le\pi/2`),
        " である。",
        math(String.raw`\mathbb R`),
        " の順序の推移律（",
        math(String.raw`\mathbb R`),
        " は順序体 ",
        ref("set_and_algebra_notation"),
        "）より ",
        math(String.raw`0\le\pi/2`),
        " なので ",
        math(String.raw`\pi/2\in[0,\pi/2]=f([0,1])`),
        " であり、",
        math(String.raw`f(y_1)=\pi/2`),
        " を満たす ",
        math(String.raw`y_1\in[0,1]`),
        " がある。",
      ]),
      displayMath(String.raw`\begin{aligned}
\pi/2
&= f(y_1)
&&(\because\ y_1\ \text{の取り方})\\
&\le f(1)
&&(\because\ y_1 \le 1\ \text{と}\ f\ \text{の狭義単調増加（}y_1 = 1\ \text{なら等号、}y_1 < 1\ \text{なら狭義の不等号）})
\end{aligned}`),
      paragraph(["本体。主張の左辺から始める。"]),
      displayMath(String.raw`\begin{aligned}
\arcsin(1)
&= f(1)
&&(\because\ \text{〔def_arcsin〕}\ \text{の第一の式の}\ y \to 1\text{。}0 \le 1 \le 1)\\
&= \pi/2
&&\bigl(\because\ \text{準備の}\ f(1) \le \pi/2\ \text{と}\ \pi/2 \le f(1)\ \text{、}\mathbb{R}\ \text{の順序の反対称律（}\mathbb{R}\ \text{は順序体 }\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`),
    ],
  },

  {
    id: "note_calc_formulae_014c_definition_sin_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { text: "sin の定義" },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calc_formulae_014c_definition_sin（labels: def_sin、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの定義。"]),
    ],
  },

  {
    id: "note_calc_formulae_014c_claim_arctan_argument_in_unit_interval_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: { text: "arctan の引数は arcsin の定義域に入る" },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック calc_formulae_014c_claim_arctan_argument_in_unit_interval（labels: arctan_argument_in_unit_interval、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        ref("definition_of_sqrt_r_positive"), " を用いる。任意の ", math(String.raw`x\in\mathbb R`),
        "（", math(String.raw`\mathbb R`), " を使うのは、この主張を使う arctan の定義域が実数全体であるため）について、",
        math(String.raw`1+x^2\in\mathbb R_{\ge0}`), " であって平方根 ", math(String.raw`\sqrt{1+x^2}^{(\mathbb R_{\ge0})}`), " が定まり、",
      ]),
      displayMath(String.raw`-1\le\frac{x}{\sqrt{1+x^2}^{(\mathbb R_{\ge0})}}\le1`),
      paragraph(["が成り立つ。"]),
      paragraph(["証明。"]),
      paragraph(["まず平方根の中身が平方根の定義域に入ることを示す。"]),
      displayMath(String.raw`\begin{aligned}
1+x^2
&\ge 1
&&(\because\ x^2\ge0\ \text{と両辺への}\ 1\ \text{の加法})\\
&> 0
&&(\because\ 0<1)
\end{aligned}`),
      paragraph([
        "よって ", math(String.raw`1+x^2\in\mathbb R_{\ge0}`), " で、",
        math(String.raw`s:=\sqrt{1+x^2}^{(\mathbb R_{\ge0})}\in\mathbb R`), " が定まり、非負平方根の定義（",
        ref("definition_of_sqrt_r_positive"), "）から ", math(String.raw`s\ge0`), " かつ ",
        math(String.raw`s^2=1+x^2`), " である。次に ", math(String.raw`s>0`), " を示す。",
      ]),
      displayMath(String.raw`\begin{aligned}
s^2
&= 1+x^2
&&(\because\ \text{非負平方根の定義。}\blkref{definition_of_sqrt_r_positive})\\
&> 0
&&(\because\ \text{上の鎖})\\
&= 0^2
\end{aligned}`),
      paragraph([
        "なので ", math(String.raw`s\ne0`), "（", math(String.raw`s=0`), " なら ",
        math(String.raw`s^2=0^2`), " となる）であり、", math(String.raw`s\ge0`), " と合わせて ",
        math(String.raw`s>0`), " である。次に ", math(String.raw`|x|^2\le s^2`), " を示す。",
      ]),
      displayMath(String.raw`\begin{aligned}
|x|^2
&=x^2
&&(\because\ \text{実数の絶対値の二乗})\\
&\le 1+x^2
&&(\because\ 0\le1\ \text{と両辺への}\ x^2\ \text{の加法})\\
&=s^2
&&(\because\ \text{非負平方根の定義。}\blkref{definition_of_sqrt_r_positive})
\end{aligned}`),
      paragraph([
        "これから ", math(String.raw`|x|\le s`), " が従う。仮に ", math(String.raw`s<|x|`),
        " とすると、", math(String.raw`|x|>s\ge0`), " なので",
      ]),
      displayMath(String.raw`\begin{aligned}
s^2
&= s\cdot s\\
&\le s\cdot|x|
&&(\because\ s\ge0\ \text{と}\ s<|x|\ \text{の両辺に}\ s\ \text{を掛ける})\\
&< |x|\cdot|x|
&&(\because\ |x|>0\ \text{と}\ s<|x|\ \text{の両辺に}\ |x|\ \text{を掛ける})\\
&= |x|^2
\end{aligned}`),
      paragraph([
        "となり、", math(String.raw`|x|^2\le s^2`), " に反する。よって ", math(String.raw`|x|\le s`),
        " である。以上を使って、",
      ]),
      displayMath(String.raw`\begin{aligned}
\left|\frac{x}{s}\right|
&= \frac{|x|}{|s|}
&&(\because\ s\ne0\ \text{と実数の絶対値の商})\\
&= \frac{|x|}{s}
&&(\because\ s>0\ \text{なので}\ |s|=s)\\
&\le \frac{s}{s}
&&(\because\ |x|\le s\ \text{の両辺を正の数}\ s\ \text{で割る})\\
&= 1
&&(\because\ s\ne0\ \text{による約分})
\end{aligned}`),
      paragraph(["これを使って主張の二つの不等式を得る。"]),
      displayMath(String.raw`\begin{aligned}
\frac{x}{s}
&\le \left|\frac{x}{s}\right|
&&(\because\ \text{実数の絶対値の定義}\ |q|=\max(q,-q))\\
&\le 1
&&(\because\ \text{上の鎖})\\
-\frac{x}{s}
&\le \left|\frac{x}{s}\right|
&&(\because\ \text{実数の絶対値の定義}\ |q|=\max(q,-q))\\
&\le 1
&&(\because\ \text{上の鎖})
\end{aligned}`),
      paragraph(["二つ目の不等式から次を得る。"]),
      displayMath(String.raw`\begin{aligned}
-1
&\le -\left(-\frac{x}{s}\right)
&&(\because\ -\frac{x}{s}\le1\ \text{の両辺に}\ -1\ \text{を掛けると向きが反転する})\\
&= \frac{x}{s}
&&(\because\ \text{加法の逆元の逆元はもとの元})
\end{aligned}`),
      paragraph(["一つ目の不等式と合わせて ", math(String.raw`-1\le x/s\le1`), " である。"]),
    ],
  },

  {
    id: "note_calc_formulae_014d_definition_arctan_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: { text: "arctan の定義" },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calc_formulae_014d_definition_arctan（labels: def_arctan、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの定義。"]),
    ],
  },

  {
    id: "note_calc_formulae_014e_definition_cos_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { text: "cos の定義" },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calc_formulae_014e_definition_cos（labels: def_cos、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの定義。"]),
    ],
  },

  {
    id: "note_calc_formulae_016_definition_angle_equivalence_class_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: { text: "角度表現の同値類" },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calc_formulae_016_definition_angle_equivalence_class（labels: angle_equivalence_class、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの定義。"]),
      paragraph([
        math("\\mathbb{R}"),
        " の同値関係 ",
        math("\\sim_{\\mathrm{angle}}"),
        " を ",
        math("\\theta,\\theta'\\in\\mathbb{R}"),
        " に対して、",
      ]),
      displayMath(
        "\\theta\\sim_{\\mathrm{angle}}\\theta'\\overset{\\mathrm{def}}{\\Longleftrightarrow}\\exists n\\in\\mathbb{Z}\\ \\text{s.t.}\\ (\\theta-\\theta')=2n\\pi",
      ),
      paragraph(["と定めると、商集合 ", math("\\mathbb{R}/\\sim_{\\mathrm{angle}}"), " が定まる。"]),
      paragraph([math("\\theta\\in\\mathbb{R}"), " の ", math("\\mathbb{R}/\\sim_{\\mathrm{angle}}"), " における同値類を"]),
      displayMath("[\\theta]_{\\sim_{\\mathrm{angle}}}\\in\\mathbb{R}/\\sim_{\\mathrm{angle}}"),
      paragraph(["と書く。"]),
    ],
  },

  {
    id: "note_calc_formulae_016b_claim_angle_section_existence_uniqueness_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: { tex: String.raw`0\le\theta-2n\pi<2\pi \text{ なる } n\in\mathbb{Z} \text{ の存在と一意性}` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック calc_formulae_016b_claim_angle_section_existence_uniqueness（labels: angle_section_existence_uniqueness、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        math(String.raw`\theta\in\mathbb{R}`),
        " について、",
      ]),
      displayMath(String.raw`0\le\theta-2n\pi<2\pi`),
      paragraph([
        "を満たす ",
        math(String.raw`n\in\mathbb{Z}`),
        " がただ一つ存在する。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "以下では非可算集合 ",
        math(String.raw`\mathbb{R}`),
        " の順序体としての構造と、そのアルキメデス性",
      ]),
      displayMath(
        String.raw`\forall a\in\mathbb{R}\ \exists N\in\mathbb{Z}\ \text{s.t.}\ N>a`,
      ),
      paragraph([
        "を使う（アルキメデス性は ",
        math(String.raw`\mathbb{R}`),
        " の完備性から従う。ここが有理数体の代数だけでは閉じない箇所である）。極限・連続性は使わない。",
      ]),
      paragraph([
        "存在。証明の中で使う記号を先に置く。",
        ref("pi_is_positive"),
        " の ",
        math(String.raw`0<\pi`),
        " と ",
        math(String.raw`0<2`),
        " から、",
        math(String.raw`\mathbb{R}`),
        " で正の数どうしの積は正（",
        math(String.raw`\mathbb{R}`),
        " は順序体 ",
        ref("set_and_algebra_notation"),
        "）なので ",
        math(String.raw`0<2\pi`),
        " であるから ",
        math(String.raw`t:=\dfrac{\theta}{2\pi}\in\mathbb{R}`),
        " が定まる。アルキメデス性を ",
        math(String.raw`a=t`),
        " に適用して ",
        math(String.raw`N>t`),
        " なる ",
        math(String.raw`N\in\mathbb{Z}`),
        " を、",
        math(String.raw`a=-t`),
        " に適用して ",
        math(String.raw`M>-t`),
        " なる ",
        math(String.raw`M\in\mathbb{Z}`),
        " をとり、集合",
      ]),
      displayMath(String.raw`S:=\{\,m\in\mathbb{Z} \mid -M\le m\le N \ \wedge\ m\le t\,\}`),
      paragraph([
        "を置く。",
      ]),
      paragraph([
        "準備の第一は ",
        math(String.raw`-M<t`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
-M
&<-(-t)
&&(\because\ M>-t\ \text{の両辺に}\ -1\ \text{を掛けると不等号の向きが変わる})\\
&=t
&&(\because\ -(-t)=t)
\end{aligned}`),
      paragraph([
        "準備の第二は ",
        math(String.raw`n:=\max S\in\mathbb{Z}`),
        " が定まることである。",
        math(String.raw`-M<t`),
        " と ",
        math(String.raw`-M<t<N`),
        " より ",
        math(String.raw`-M\in S`),
        " なので ",
        math(String.raw`S`),
        " は空でなく、",
        math(String.raw`\{m\in\mathbb{Z}\mid -M\le m\le N\}`),
        " の部分集合として有限である。有限かつ空でない整数の集合は最大元をもつ。",
      ]),
      paragraph([
        "準備の第三は ",
        math(String.raw`n\le t`),
        " である。これは ",
        math(String.raw`n\in S`),
        " と ",
        math(String.raw`S`),
        " の定め方から出る。",
      ]),
      paragraph([
        "準備の第四は ",
        math(String.raw`t<n+1`),
        " である。",
        math(String.raw`n+1\le t`),
        " と仮定すると ",
        math(String.raw`n+1\le t<N`),
        " かつ ",
        math(String.raw`-M\le n<n+1`),
        " より ",
        math(String.raw`n+1\in S`),
        " となり、",
        math(String.raw`n=\max S`),
        " に矛盾する。",
      ]),
      paragraph([
        "以上のもとで、下界は",
      ]),
      displayMath(String.raw`\begin{aligned}
0
&=2\pi\cdot0
&&(\because\ 0\ \text{との積は}\ 0)\\
&\le2\pi(t-n)
&&(\because\ \text{準備の第三の}\ n\le t\ \text{より}\ 0\le t-n\ \text{、および準備の}\ 0<2\pi)\\
&=2\pi t-2n\pi
&&(\because\ \text{分配律})\\
&=\theta-2n\pi
&&(\because\ t\ \text{の定め方より}\ \theta=2\pi t)
\end{aligned}`),
      paragraph([
        "であり、上界は",
      ]),
      displayMath(String.raw`\begin{aligned}
\theta-2n\pi
&=2\pi t-2n\pi
&&(\because\ t\ \text{の定め方より}\ \theta=2\pi t)\\
&=2\pi(t-n)
&&(\because\ \text{分配律})\\
&<2\pi\cdot1
&&(\because\ \text{準備の第四の}\ t<n+1\ \text{より}\ t-n<1\ \text{、および準備の}\ 0<2\pi)\\
&=2\pi
&&(\because\ 1\ \text{との積は変わらない})
\end{aligned}`),
      paragraph([
        "である。すなわち ",
        math(String.raw`0\le\theta-2n\pi<2\pi`),
        " を満たす ",
        math(String.raw`n\in\mathbb{Z}`),
        " が存在する。",
      ]),
      paragraph([
        "一意性。",
        math(String.raw`n,n'\in\mathbb{Z}`),
        " がともに ",
        math(String.raw`0\le\theta-2n\pi<2\pi`),
        "、",
        math(String.raw`0\le\theta-2n'\pi<2\pi`),
        " を満たすとする。下から評価すると",
      ]),
      displayMath(String.raw`\begin{aligned}
2(n'-n)\pi
&=(\theta-2n\pi)-(\theta-2n'\pi)
&&(\because\ \text{右辺を展開すると}\ 2n'\pi-2n\pi\ \text{になる})\\
&>0-2\pi
&&(\because\ 0\le\theta-2n\pi\ \text{と}\ \theta-2n'\pi<2\pi)\\
&=-2\pi
&&(\because\ 0\ \text{から引くと符号が変わる})
\end{aligned}`),
      paragraph([
        "であり、上から評価すると",
      ]),
      displayMath(String.raw`\begin{aligned}
2(n'-n)\pi
&=(\theta-2n\pi)-(\theta-2n'\pi)
&&(\because\ \text{右辺を展開すると}\ 2n'\pi-2n\pi\ \text{になる})\\
&<2\pi-0
&&(\because\ \theta-2n\pi<2\pi\ \text{と}\ 0\le\theta-2n'\pi)\\
&=2\pi
&&(\because\ 0\ \text{を引いても変わらない})
\end{aligned}`),
      paragraph([
        "である。各辺を正の数 ",
        math(String.raw`2\pi`),
        "（存在の準備の ",
        math(String.raw`0<2\pi`),
        "）で割って ",
        math(String.raw`-1<n'-n<1`),
        " を得る。",
        math(String.raw`n'-n\in\mathbb{Z}`),
        " であり、この範囲にある整数は ",
        math(String.raw`0`),
        " のみであるから ",
        math(String.raw`n'=n`),
        "。",
      ]),
    ],
  },

  {
    id: "note_calc_formulae_017_definition_section_of_angle_representation_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: { text: "角度表現の切断" },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calc_formulae_017_definition_section_of_angle_representation（labels: section_of_angle_representation、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの定義。"]),
      paragraph([math("s_{[0,2\\pi)}:\\mathbb{R}/\\sim_{\\mathrm{angle}}\\to[0,2\\pi)"), " を以下のように定める。"]),
      paragraph([math("[\\theta]_{\\sim_{\\mathrm{angle}}}\\in\\mathbb{R}/\\sim_{\\mathrm{angle}}"), " に対して、"]),
      paragraph([
        math("n\\in\\mathbb{Z}"),
        " で ",
        math("0\\le\\theta-2n\\pi<2\\pi"),
        " を満たすようなものがただ一つ存在して（",
        "〔angle_section_existence_uniqueness〕",
        "）、",
      ]),
      paragraph(["この ", math("n"), " を用いて、"]),
      displayMath("s_{[0,2\\pi)}([\\theta]_{\\sim_{\\mathrm{angle}}}):=\\theta-2n\\pi"),
      paragraph(["と定める。"]),
    ],
  },

  {
    id: "note_calc_formulae_019_definition_polar_equivalence_class_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: { text: "極座標表現の同値類" },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calc_formulae_019_definition_polar_equivalence_class（labels: polar_equivalence_class、もとは structured-latex/content/000_calculation_formulae_10_19.ts）。以下は本文にあったときの定義。"]),
      paragraph(["角度の同値関係は ", "〔angle_equivalence_class〕", " で定めたものを使う。半径が零の対は角度によらず同じ同値類に属するとし、正の半径の対は半径が等しく角度が同値な場合に同じ同値類に属するとする。"]),
      paragraph([
        math("\\mathbb{R}_{\\ge 0}\\times\\mathbb{R}"),
        " の同値関係 ",
        math("\\sim"),
        " を ",
        math("(r,\\theta),(r',\\theta')\\in\\mathbb{R}_{\\ge 0}\\times\\mathbb{R}"),
        " に対して、",
      ]),
      displayMath(
        "(r,\\theta)\\sim(r',\\theta')\\overset{\\mathrm{def}}{\\Longleftrightarrow}r=r'=0\\lor\\left(r=r'\\land\\theta\\sim_{\\mathrm{angle}}\\theta'\\right)",
      ),
      paragraph(["と定めると、商集合 ", math("(\\mathbb{R}_{\\ge 0}\\times\\mathbb{R})/\\sim"), " が定まる。"]),
      paragraph([
        math("(r,\\theta)\\in\\mathbb{R}_{\\ge 0}\\times\\mathbb{R}"),
        " の ",
        math("(\\mathbb{R}_{\\ge 0}\\times\\mathbb{R})/\\sim"),
        " における同値類を",
      ]),
      displayMath("[(r,\\theta)]_{\\sim}\\in(\\mathbb{R}_{\\ge 0}\\times\\mathbb{R})/\\sim"),
      paragraph(["と書く。"]),
    ],
  },

  {
    id: "note_calculation_formulae_027_definition_phi_polar_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: {
      text: "複素数から極座標同値類への写像",
    },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calculation_formulae_027_definition_phi_polar（labels: def_phi_polar、もとは structured-latex/content/000_calculation_formulae_20_29.ts）。以下は本文にあったときの定義。"]),
      paragraph(["〔polar_equivalence_class〕", " の同値類と、", ref("definition_of_sqrt_r_positive"), "、", "〔def_arctan〕", " を用いる。"]),
      paragraph([
        math(String.raw`\phi_{\mathrm{polar}} : \mathbb{C} \to (\text{極座標表現})`),
        " を次で定める。",
      ]),
      displayMath(
        String.raw`\phi_{\mathrm{polar}}(x,y):=
\begin{cases}
	\left[(\sqrt{x^2+y^2}^{\,\mathbb{R}_{\ge 0}},\arctan(y/x))\right]_{\sim} & (x>0),\\
	\left[(\sqrt{x^2+y^2}^{\,\mathbb{R}_{\ge 0}},\arctan(y/x)+\pi)\right]_{\sim} & (x<0,\ y\ge 0),\\
	\left[(\sqrt{x^2+y^2}^{\,\mathbb{R}_{\ge 0}},\arctan(y/x)-\pi)\right]_{\sim} & (x<0,\ y<0),\\
\left[(y,\pi/2)\right]_{\sim} & (x=0,\ y>0),\\
\left[(-y,-\pi/2)\right]_{\sim} & (x=0,\ y<0),\\
\left[(0,0)\right]_{\sim} & (x=0,\ y=0).
\end{cases}`,
      ),
    ],
  },

  {
    id: "note_calculation_formulae_028_definition_phi_cartesian_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: {
      text: "極座標同値類から複素数への写像",
    },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calculation_formulae_028_definition_phi_cartesian（labels: def_phi_cartesian、もとは structured-latex/content/000_calculation_formulae_20_29.ts）。以下は本文にあったときの定義。"]),
      paragraph(["〔polar_equivalence_class〕", " の商集合と ", "〔angle_equivalence_class〕", " の関係を使う。以下の式に必要な正弦・余弦は、現在の ", "〔def_sin〕", " と ", "〔def_cos〕", " では主値区間に限られている。全実数上への拡張と周期性が未整備のため、以下の写像定義と代表元独立性の説明は未完である。"]),
      paragraph([
        math(String.raw`\phi_{\mathrm{cartesian}} : (\text{極座標表現}) \to \mathbb{C}`),
        " を次で定める。",
      ]),
      displayMath(
        String.raw`\phi_{\mathrm{cartesian}}([(r,\theta)]_{\sim}) := (r\cos\theta,\ r\sin\theta)`,
      ),
      paragraph([
        "この右辺は同値類の代表元の取り方によらないので、",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " は well-defined である。実際、",
      ]),
      displayMath(
        String.raw`[\theta]_{\sim_{\mathrm{angle}}}=[\theta']_{\sim_{\mathrm{angle}}}
\Rightarrow \exists n\in\mathbb{Z}\ \text{s.t.}\ \theta-\theta'=2n\pi
\Rightarrow \cos\theta=\cos\theta',\ \sin\theta=\sin\theta'`,
      ),
    ],
  },

  {
    id: "note_calculation_formulae_030_definition_first_and_second_projections_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: {
      text: "第1座標, 第2座標",
    },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calculation_formulae_030_definition_first_and_second_projections（labels: first_and_second_projections、もとは structured-latex/content/000_calculation_formulae_20_29.ts）。以下は本文にあったときの定義。"]),
      paragraph(["〔polar_equivalence_class〕", " の同値類から、半径と ", "〔angle_equivalence_class〕", " による角度の同値類を取り出す。"]),
      paragraph([math(String.raw`[(r,\theta)]_{\sim}\in(\text{極座標表現})`), " について、"]),
      displayMath(
        String.raw`\operatorname{pr}_1 : (\text{極座標表現})\to\mathbb{R}_{\ge 0},\quad
[(r,\theta)]_{\sim}\mapsto r`,
      ),
      displayMath(
        String.raw`\operatorname{pr}_2 : (\text{極座標表現})\to(\text{角度表現}),\quad
[(r,\theta)]_{\sim}\mapsto
\begin{cases}
[0]_{\sim_{\mathrm{angle}}} & (r=0),\\
[\theta]_{\sim_{\mathrm{angle}}} & (r\ne 0).
\end{cases}`,
      ),
    ],
  },

  {
    id: "note_calculation_formulae_claim_angle_section_integer_of_zero_is_zero_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: { text: "角度 0 に対する切断の整数は 0" },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック calculation_formulae_claim_angle_section_integer_of_zero_is_zero（labels: angle_section_integer_of_zero_is_zero、もとは structured-latex/content/000_calculation_formulae_20_29.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔angle_section_existence_uniqueness〕",
        " を ",
        math(String.raw`\theta \to 0`),
        " に当てて得られる、",
        math(String.raw`0 \leq 0 - 2n\pi < 2\pi`),
        " を満たすただ一つの ",
        math(String.raw`n \in \mathbb{Z}`),
        " は ",
        math(String.raw`n = 0`),
        " である。ここで和・積・順序は ",
        ref("set_and_algebra_notation"),
        " の順序体 ",
        math(String.raw`\mathbb{R}`),
        " のもの、差は ",
        ref("def_real_difference"),
        " のもの、",
        math(String.raw`\pi \in \mathbb{R}`),
        " は ",
        ref("pi_is_positive"),
        " の円周率である。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "証明の中で使う値を先に置く。",
        ref("pi_is_positive"),
        " の ",
        math(String.raw`0<\pi`),
        " と ",
        math(String.raw`0<2`),
        " から、",
        math(String.raw`\mathbb{R}`),
        " で正の数どうしの積は正（",
        math(String.raw`\mathbb{R}`),
        " は順序体 ",
        ref("set_and_algebra_notation"),
        "）なので ",
        math(String.raw`0<2\pi`),
        " である。また",
      ]),
      displayMath(String.raw`\begin{aligned}
0-2\cdot 0\cdot\pi
&= 0-0\cdot\pi
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x\to 2)\bigr)\\
&= 0-0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x\to\pi)\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`0\leq 0`),
        "（",
        math(String.raw`\mathbb{R}`),
        " の順序の反射律。",
        ref("set_and_algebra_notation"),
        "）と ",
        math(String.raw`0<2\pi`),
        " にこの値を当てると ",
        math(String.raw`0\leq 0-2\cdot 0\cdot\pi<2\pi`),
        " であり、",
        math(String.raw`n=0`),
        " は条件を満たす。",
        "〔angle_section_existence_uniqueness〕",
        " の一意性より、",
        math(String.raw`\theta \to 0`),
        " について条件を満たす整数は ",
        math(String.raw`0`),
        " だけである。",
      ]),
    ],
  },

  {
    id: "note_calculation_formulae_claim_angle_section_of_zero_is_zero_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: { text: "角度表現の切断は 0 の同値類を 0 へ送る" },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック calculation_formulae_claim_angle_section_of_zero_is_zero（labels: angle_section_of_zero_is_zero、もとは structured-latex/content/000_calculation_formulae_20_29.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔section_of_angle_representation〕",
        " の切断 ",
        math(String.raw`s_{[0,2\pi)}`),
        " について",
      ]),
      displayMath(String.raw`s_{[0,2\pi)}\!\left([0]_{\sim_{\mathrm{angle}}}\right) = 0`),
      paragraph([
        "が成り立つ。ここで ",
        math(String.raw`[0]_{\sim_{\mathrm{angle}}}`),
        " は ",
        "〔angle_equivalence_class〕",
        " の同値類、右辺の ",
        math(String.raw`0`),
        " は ",
        ref("set_and_algebra_notation"),
        " の順序体 ",
        math(String.raw`\mathbb{R}`),
        " の ",
        math(String.raw`0`),
        " である。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "証明の中で使う記号を先に置く。",
        math(String.raw`n_0 \in \mathbb{Z}`),
        " を、",
        "〔angle_section_existence_uniqueness〕",
        " を ",
        math(String.raw`\theta \to 0`),
        " に当てて得られる ",
        math(String.raw`0 \leq 0 - 2n_0\pi < 2\pi`),
        " を満たすただ一つの整数とする。",
      ]),
      displayMath(String.raw`\begin{aligned}
s_{[0,2\pi)}\!\left([0]_{\sim_{\mathrm{angle}}}\right)
&= 0-2n_0\pi
&&\bigl(\because\ \text{〔section_of_angle_representation〕}\ (\theta \to 0,\ n \to n_0)\bigr)\\
&= 0-2\cdot 0\cdot\pi
&&\bigl(\because\ \text{〔angle_section_integer_of_zero_is_zero〕}\ \text{の}\ n_0 = 0\bigr)\\
&= 0-0\cdot\pi
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x\to 2)\bigr)\\
&= 0-0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x\to\pi)\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)
\end{aligned}`),
    ],
  },

  {
    id: "note_calculation_formulae_claim_angle_section_integer_of_pi_is_zero_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: { text: "角度 π に対する切断の整数は 0" },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック calculation_formulae_claim_angle_section_integer_of_pi_is_zero（labels: angle_section_integer_of_pi_is_zero、もとは structured-latex/content/000_calculation_formulae_20_29.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔angle_section_existence_uniqueness〕",
        " を ",
        math(String.raw`\theta \to \pi`),
        " に当てて得られる、",
        math(String.raw`0 \leq \pi - 2n\pi < 2\pi`),
        " を満たすただ一つの ",
        math(String.raw`n \in \mathbb{Z}`),
        " は ",
        math(String.raw`n = 0`),
        " である。ここで和・積・順序は ",
        ref("set_and_algebra_notation"),
        " の順序体 ",
        math(String.raw`\mathbb{R}`),
        " のもの、差は ",
        ref("def_real_difference"),
        " のもの、",
        math(String.raw`\pi \in \mathbb{R}`),
        " は ",
        ref("pi_is_positive"),
        " の円周率である。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "証明の中で使う値を先に置く。",
        ref("pi_is_positive"),
        " の ",
        math(String.raw`0<\pi`),
        " から、",
      ]),
      displayMath(String.raw`\begin{aligned}
\pi
&= 0+\pi
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ 0 + x = x\ (x \to \pi)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\text{を右辺から左辺へ}\bigr)\\
&< \pi+\pi
&&\bigl(\because\ 0<\pi\ \text{の両辺に}\ \pi\ \text{を足す。}\mathbb{R}\ \text{は順序体 }\blkref{set_and_algebra_notation}\bigr)\\
&= 1\cdot\pi+1\cdot\pi
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元}\ 1\cdot x = x\ (x \to \pi)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\text{を 2 箇所へ、右辺から左辺へ}\bigr)\\
&= (1+1)\,\pi
&&\bigl(\because\ \mathbb{R}\ \text{の分配律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= 2\pi
&&\bigl(\because\ \blkref{def_real_two}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "である。また",
      ]),
      displayMath(String.raw`\begin{aligned}
\pi-2\cdot 0\cdot\pi
&= \pi-0\cdot\pi
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x\to 2)\bigr)\\
&= \pi-0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x\to\pi)\bigr)\\
&= \pi
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to \pi)\bigr)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`0<\pi`),
        " から ",
        math(String.raw`0\leq\pi`),
        "（",
        math(String.raw`\mathbb{R}`),
        " の順序。",
        ref("set_and_algebra_notation"),
        "）である。",
        math(String.raw`0\leq\pi`),
        " と上の ",
        math(String.raw`\pi<2\pi`),
        " に、上の値 ",
        math(String.raw`\pi-2\cdot 0\cdot\pi=\pi`),
        " を当てると ",
        math(String.raw`0\leq \pi-2\cdot 0\cdot\pi<2\pi`),
        " であり、",
        math(String.raw`n=0`),
        " は条件を満たす。",
        "〔angle_section_existence_uniqueness〕",
        " の一意性より、",
        math(String.raw`\theta \to \pi`),
        " について条件を満たす整数は ",
        math(String.raw`0`),
        " だけである。",
      ]),
    ],
  },

  {
    id: "note_calculation_formulae_038_definition_sqrt_of_complex_number_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: { tex: String.raw`\mathbb{C}\text{の}\sqrt{\cdot}` },
    body: [
      REPLACED,
      paragraph(["本文から移した定義のブロック calculation_formulae_038_definition_sqrt_of_complex_number（labels: def_sqrt_cc、もとは structured-latex/content/000_calculation_formulae_30_44.ts）。以下は本文にあったときの定義。"]),
      paragraph([ref("definition_of_sqrt_r_positive"), "、", "〔def_phi_polar〕", "、", "〔def_phi_cartesian〕", "、", "〔first_and_second_projections〕", "、", "〔section_of_angle_representation〕", "、", "〔polar_equivalence_class〕", " を用いる。半角の値域は ", math(String.raw`[0,\pi)`), " であり、現行の正弦・余弦の定義域を超える。逆方向写像が未完のため、以下の平方根写像の定義も未完である。"]),
      paragraph([
        math(String.raw`\sqrt{\cdot} : \mathbb{C} \to \mathbb{C}`),
        " を以下のように定める。",
      ]),
      paragraph([math(String.raw`z \in \mathbb{C}`), " について、"]),
      displayMath(
        String.raw`\sqrt{z} := \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{\mathrm{pr}_1(\phi_{\mathrm{polar}}(z))}^{\,\mathbb{R}_{\geq 0}},\; \frac{1}{2}\cdot s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z))\right)\right)\right]_{\sim}\right)`,
      ),
    ],
  },

  {
    id: "note_calculation_formulae_039_claim_sqrt_expansion_via_polar_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: null,
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック calculation_formulae_039_claim_sqrt_expansion_via_polar（labels: sqrt_expansion_via_polar、もとは structured-latex/content/000_calculation_formulae_30_44.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph(["〔first_and_second_projections〕", " の射影を用いる。"]),
      paragraph([
        math(String.raw`z \in \mathbb{C}`),
        " とし、",
        math(String.raw`(r,\theta)\in\mathbb{R}_{\ge 0}\times\mathbb{R}`),
        " を ",
        math(String.raw`\phi_{\mathrm{polar}}(z)=[(r,\theta)]_{\sim}`),
        " なる代表元とする（",
        "〔def_phi_polar〕",
        "、",
        "〔polar_equivalence_class〕",
        "）。",
        math(String.raw`n\in\mathbb{Z}`),
        " を ",
        math(String.raw`0\leq\theta-2n\pi<2\pi`),
        " を満たすものとすると（このような ",
        math(String.raw`n`),
        " は各 ",
        math(String.raw`\theta\in\mathbb{R}`),
        " に対してただ一つ存在する。",
        "〔angle_section_existence_uniqueness〕",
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
        "〔def_sqrt_cc〕",
        " の複素数の平方根、",
        math(String.raw`\sqrt{\cdot}^{\,\mathbb{R}_{\ge 0}}:\mathbb{R}_{\ge 0}\to\mathbb{R}_{\ge 0}`),
        " は ",
        ref("definition_of_sqrt_r_positive"),
        " の非負実数の平方根、",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " は ",
        "〔def_phi_cartesian〕",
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
      paragraph(["証明。"]),
      paragraph(["証明の中で使うものを 2 つ先に置く。"]),
      paragraph([
        "第一に、",
        math(String.raw`0\le\theta-2n\pi<2\pi`),
        " を満たす ",
        math(String.raw`n\in\mathbb{Z}`),
        " は各 ",
        math(String.raw`\theta\in\mathbb{R}`),
        " に対してただ一つ存在する（",
        "〔angle_section_existence_uniqueness〕",
        "）。この一意性により ",
        "〔section_of_angle_representation〕",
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
        "〔polar_equivalence_class〕",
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
        "〔polar_equivalence_class〕",
        "（",
        math(String.raw`r=r'=0`),
        " の場合）により同値、すなわち同じ同値類を定める。",
      ]),
      paragraph([
        math(String.raw`r=r'`),
        " かつ ",
        math(String.raw`\theta\sim_{\mathrm{angle}}\theta'`),
        " のとき。",
        "〔angle_equivalence_class〕",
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
&&(\because\ \theta=\theta'+2k\pi\ \text{（}\text{〔angle_equivalence_class〕}\text{）と}\ n=n'+k\ \text{（}\text{〔angle_section_existence_uniqueness〕}\text{）})\\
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
&&(\because\ \mathbb{C}\ \text{の}\ \sqrt{\cdot}\ \text{の定義。}\text{〔def_sqrt_cc〕})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}\!\left(\operatorname{pr}_2(\phi_{\mathrm{polar}}(z))\right)\right)\right]_{\sim}\right)
&&(\because\ \text{第1座標, 第2座標 の}\ \operatorname{pr}_1\ \text{と}\ \phi_{\mathrm{polar}}(z)=[(r,\theta)]_{\sim}\text{。}\text{〔first_and_second_projections〕})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}\!\left([\theta]_{\sim_{\mathrm{angle}}}\right)\right)\right]_{\sim}\right)
&&(\because\ \text{第1座標, 第2座標 の}\ \operatorname{pr}_2\ \text{の}\ r\ne0\ \text{の場合。}\text{〔first_and_second_projections〕})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{1}{2}(\theta-2n\pi)\right)\right]_{\sim}\right)
&&(\because\ \text{準備の第一。}\text{〔angle_section_existence_uniqueness〕})\\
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
&&(\because\ \mathbb{C}\ \text{の}\ \sqrt{\cdot}\ \text{の定義。}\text{〔def_sqrt_cc〕})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{0}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}\!\left([0]_{\sim_{\mathrm{angle}}}\right)\right)\right]_{\sim}\right)
&&(\because\ \text{第1座標, 第2座標 の}\ r=0\ \text{の場合。}\text{〔first_and_second_projections〕})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(0,\ \tfrac{1}{2}\cdot s_{[0,2\pi)}\!\left([0]_{\sim_{\mathrm{angle}}}\right)\right)\right]_{\sim}\right)
&&(\because\ \text{準備の第二。}\blkref{sqrt_of_real_zero_is_zero})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(0,\ \tfrac{1}{2}\cdot 0\right)\right]_{\sim}\right)
&&(\because\ \text{〔angle_section_of_zero_is_zero〕})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[(0,0)\right]_{\sim}\right)
&&(\because\ \blkref{real_times_zero_is_zero}\ (x \to \tfrac{1}{2}))\\
&= (0\cdot\cos 0,\ 0\cdot\sin 0)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\text{〔def_phi_cartesian〕})\\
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
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\text{〔def_phi_cartesian〕})\\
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
  },

  {
    id: "note_calculation_formulae_claim_cos_of_negated_real_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: String.raw`(\cos(-\theta))_{\mathbb C}=(\cos\theta)_{\mathbb C}` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック calculation_formulae_claim_cos_of_negated_real（labels: cos_of_negated_real、もとは structured-latex/content/000_calculation_formulae_30_44.ts）。以下は本文にあったときの主張と証明。"]),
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
      ]),
      paragraph(["証明。"]),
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
        "（",
        ref("def_nonzero_complex_numbers"),
        "）であり、分数は ",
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
  },

  {
    id: "note_calculation_formulae_claim_sin_of_negated_real_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: String.raw`(\sin(-\theta))_{\mathbb C}=-(\sin\theta)_{\mathbb C}` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック calculation_formulae_claim_sin_of_negated_real（labels: sin_of_negated_real、もとは structured-latex/content/000_calculation_formulae_30_44.ts）。以下は本文にあったときの主張と証明。"]),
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
      ]),
      paragraph(["証明。"]),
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
        "（",
        ref("def_nonzero_complex_numbers"),
        "）であり、",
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
  },

  {
    id: "note_critical_claim_zero_in_closed_interval_from_minus_half_pi_to_half_pi_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: String.raw`0 \in [-\pi/2,\pi/2]` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック critical_claim_zero_in_closed_interval_from_minus_half_pi_to_half_pi（labels: zero_in_closed_interval_from_minus_half_pi_to_half_pi、もとは structured-latex/content/020_critical_point.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔arcsin_is_bijection〕",
        " の ",
        math(String.raw`\pi \in \mathbb{R}`),
        "（",
        "〔arcsin_of_one_is_half_pi〕",
        " により ",
        math(String.raw`\arcsin(1) = \pi/2`),
        "）について ",
        math(String.raw`0 \in [-\pi/2,\pi/2]`),
        "、すなわち ",
        math(String.raw`-\pi/2 \leq 0 \leq \pi/2`),
        " である（",
        math(String.raw`\mathbb{R}`),
        " を使うのは、",
        math(String.raw`\pi`),
        " が弧の長さで定まる実数だからである）。ここで ",
        math(String.raw`-\pi/2`),
        " は ",
        math(String.raw`-(\pi/2)`),
        " を表す。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "準備。",
        math(String.raw`2`),
        " は ",
        ref("def_real_two"),
        " の ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " である。",
        math(String.raw`2^{-1} \in \mathbb{R}`),
        " は ",
        math(String.raw`2`),
        " の乗法の逆元（",
        ref("real_two_is_nonzero"),
        " の ",
        math(String.raw`2 \neq 0`),
        " により ",
        ref("set_and_algebra_notation"),
        " の体 ",
        math(String.raw`\mathbb{R}`),
        " に在る）である。",
        ref("real_zero_less_than_two"),
        " の ",
        math(String.raw`0 < 2`),
        " に ",
        ref("real_inverse_of_positive_is_positive"),
        "（",
        math(String.raw`a \to 2`),
        "）を当てて ",
        math(String.raw`0 < 2^{-1}`),
        " である。",
      ]),
      paragraph(["主張の右側の不等号 ", math(String.raw`0 \leq \pi/2`), " を示す。"]),
      displayMath(String.raw`\begin{aligned}
0
&< \pi\cdot 2^{-1}
&&\bigl(\because\ \blkref{pi_is_positive}\ \text{の}\ 0 < \pi\ \text{と準備の}\ 0 < 2^{-1}\ \text{と、}\mathbb{R}\ \text{で正の数どうしの積は正（}\mathbb{R}\ \text{は順序体 }\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \pi/2
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to \pi,\ z \to 2)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph(["主張の左側の不等号 ", math(String.raw`-\pi/2 \leq 0`), " を示す。"]),
      displayMath(String.raw`\begin{aligned}
-\pi/2
&= -\pi/2 + 0
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ x + 0 = x\ (x \to -\pi/2)\ \text{（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}\bigr)\\
&< -\pi/2 + \pi/2
&&\bigl(\because\ \text{上の}\ 0 < \pi/2\ \text{と、}\mathbb{R}\ \text{の順序と加法の両立}\ x < y \Rightarrow c + x < c + y\ \text{（}\mathbb{R}\ \text{は順序体 }\blkref{set_and_algebra_notation}\text{）の}\ x \to 0,\ y \to \pi/2,\ c \to -\pi/2\bigr)\\
&= \pi/2 + (-\pi/2)
&&\bigl(\because\ \mathbb{R}\ \text{の加法の可換律}\ a + b = b + a\ \text{（}\blkref{set_and_algebra_notation}\text{）の}\ a \to -\pi/2,\ b \to \pi/2\bigr)\\
&= 0
&&\bigl(\because\ \blkref{def_real_difference}\ \text{の加法の逆元}\ z + (-z) = 0\ (z \to \pi/2)\bigr)
\end{aligned}`),
      paragraph([
        "狭義の不等号は等号を含まない不等号を含意するので ",
        math(String.raw`-\pi/2 \leq 0`),
        " と ",
        math(String.raw`0 \leq \pi/2`),
        " が成り立ち、",
        math(String.raw`0 \in [-\pi/2,\pi/2]`),
        " である。",
      ]),
    ],
  },

  {
    id: "note_critical_claim_sine_zero_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: String.raw`\sin 0 = 0` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック critical_claim_sine_zero（labels: sine_zero、もとは structured-latex/content/020_critical_point.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔def_sin〕",
        " の ",
        math(String.raw`\sin`),
        " について ",
        math(String.raw`\sin 0 = 0`),
        "。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        math(String.raw`y_0 := \sin 0 \in [-1,1]`),
        " とおく（",
        "〔zero_in_closed_interval_from_minus_half_pi_to_half_pi〕",
        " より ",
        math(String.raw`0`),
        " は ",
        "〔def_sin〕",
        " の ",
        math(String.raw`\sin`),
        " の定義域 ",
        math(String.raw`[-\pi/2,\pi/2]`),
        " に入る）。",
        "〔def_sin〕",
        " より ",
        math(String.raw`\arcsin(y_0) = 0`),
        " である。",
        math(String.raw`y_0 > 0`),
        " と仮定すると ",
        math(String.raw`-y_0 \in [-1,0)`),
        " であり、",
      ]),
      displayMath(String.raw`\begin{aligned}
\arcsin(-y_0)
&= -\arcsin(-(-y_0))
&&(\because\ \text{〔def_arcsin〕}\ \text{の第二の式。}-1 \leq -y_0 < 0)\\
&= -\arcsin(y_0)
&&(\because\ -(-y_0) = y_0)\\
&= -0
&&(\because\ \arcsin(y_0) = 0)\\
&= 0
\end{aligned}`),
      paragraph([
        "となる。一方 ",
        math(String.raw`-y_0 < y_0`),
        " なので ",
        "〔arcsin_is_bijection〕",
        " の狭義単調増加より ",
        math(String.raw`\arcsin(-y_0) < \arcsin(y_0) = 0`),
        " であり、矛盾する。",
        math(String.raw`y_0 < 0`),
        " と仮定すると ",
        math(String.raw`y_0 \in [-1,0)`),
        " であり、",
      ]),
      displayMath(String.raw`\begin{aligned}
\arcsin(-y_0)
&= -(-\arcsin(-y_0))
&&(\because\ \mathbb{R}\ \text{の四則})\\
&= -\arcsin(y_0)
&&(\because\ \text{〔def_arcsin〕}\ \text{の第二の式。}-1 \leq y_0 < 0)\\
&= -0
&&(\because\ \arcsin(y_0) = 0)\\
&= 0
\end{aligned}`),
      paragraph([
        "となる。一方 ",
        math(String.raw`y_0 < -y_0`),
        " なので ",
        "〔arcsin_is_bijection〕",
        " の狭義単調増加より ",
        math(String.raw`0 = \arcsin(y_0) < \arcsin(-y_0)`),
        " であり、矛盾する。よって ",
        math(String.raw`y_0 = 0`),
        "、すなわち ",
        math(String.raw`\sin 0 = 0`),
        " である。",
      ]),
    ],
  },

  {
    id: "note_critical_claim_arctan_zero_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_absolute_value"],
    title: { tex: String.raw`\arctan 0 = 0` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック critical_claim_arctan_zero（labels: arctan_zero、もとは structured-latex/content/020_critical_point.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔def_arctan〕",
        " の ",
        math(String.raw`\arctan`),
        " について、",
        math(String.raw`0 \in \mathbb{R}`),
        " での値は ",
        math(String.raw`\arctan 0 = 0`),
        " である（",
        math(String.raw`\mathbb{R}`),
        " を使うのは、",
        math(String.raw`\arctan`),
        " の定義域と値域が実数だからである）。",
      ]),
      paragraph(["証明。"]),
      displayMath(String.raw`\begin{aligned}
\arctan 0
&= \arcsin\!\left(\frac{0}{\sqrt{1+0^2}^{(\mathbb{R}_{\geq 0})}}\right)
&&(\because\ \text{〔def_arctan〕}\ \text{の}\ x \to 0)\\
&= \arcsin\!\left(\frac{0}{\sqrt{1+0\cdot 0}^{(\mathbb{R}_{\geq 0})}}\right)
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ \text{の}\ r \to 0\bigr)\\
&= \arcsin\!\left(\frac{0}{\sqrt{1+0}^{(\mathbb{R}_{\geq 0})}}\right)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\bigr)\\
&= \arcsin\!\left(\frac{0}{\sqrt{1}^{(\mathbb{R}_{\geq 0})}}\right)
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ x + 0 = x\ (x \to 1)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \arcsin\!\left(\frac{0}{1}\right)
&&\bigl(\because\ \blkref{sqrt_of_real_one_is_one}\bigr)\\
&= \arcsin(0)
&&\bigl(\because\ \text{〔real_zero_divided_is_zero〕}\ (x \to 1\text{。}1 \neq 0\ \text{は体 }\mathbb{R}\ (\blkref{set_and_algebra_notation})\ \text{の公理}\ 0 \neq 1)\bigr)\\
&= \arcsin(\sin 0)
&&(\because\ \text{〔sine_zero〕})\\
&= 0
&&\bigl(\because\ \text{〔def_sin〕}\ \text{を}\ 0 \in [-\pi/2,\pi/2]\ (\text{〔zero_in_closed_interval_from_minus_half_pi_to_half_pi〕})\ \text{で}\bigr)
\end{aligned}`),
    ],
  },

  {
    id: "note_critical_claim_cosine_zero_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: String.raw`\cos 0 = 1` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック critical_claim_cosine_zero（labels: cosine_zero、もとは structured-latex/content/020_critical_point.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔def_cos〕",
        " の ",
        math(String.raw`\cos`),
        " について ",
        math(String.raw`\cos 0 = 1`),
        "。",
      ]),
      paragraph(["証明。"]),
      displayMath(String.raw`\begin{aligned}
\cos 0
&= \sqrt{1-(\sin 0)^2}^{(\mathbb{R}_{\geq 0})}
&&\bigl(\because\ \text{〔def_cos〕}\ \text{の}\ \theta \to 0\text{。}0 \in [-\pi/2,\pi/2]\ \text{は}\ \text{〔zero_in_closed_interval_from_minus_half_pi_to_half_pi〕}\bigr)\\
&= \sqrt{1-0^2}^{(\mathbb{R}_{\geq 0})}
&&(\because\ \text{〔sine_zero〕})\\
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
  },

  {
    id: "note_critical_claim_sine_of_half_pi_is_one_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: String.raw`\sin(\pi/2) = 1` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック critical_claim_sine_of_half_pi_is_one（labels: sine_of_half_pi_is_one、もとは structured-latex/content/020_critical_point.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔def_sin〕",
        " の ",
        math(String.raw`\sin`),
        " と ",
        "〔arcsin_is_bijection〕",
        " の ",
        math(String.raw`\pi \in \mathbb{R}`),
        " について ",
        math(String.raw`\sin(\pi/2) = 1`),
        " である（",
        math(String.raw`\mathbb{R}`),
        " を使うのは、",
        math(String.raw`\sin`),
        " の定義域と ",
        math(String.raw`\pi`),
        " が実数だからである）。",
      ]),
      paragraph(["証明。"]),
      displayMath(String.raw`\begin{aligned}
\sin(\pi/2)
&= \sin(\arcsin(1))
&&(\because\ \text{〔arcsin_of_one_is_half_pi〕}\ \text{を右辺から左辺へ})\\
&= 1
&&(\because\ \pi/2 = \arcsin(1) \in [-\pi/2,\pi/2]\ (\text{〔arcsin_is_bijection〕}\ \text{の値域})\ \text{で}\ \text{〔def_sin〕}\ \text{の}\ y\ \text{はただ一つ。}\arcsin(1) = \pi/2\ \text{なので}\ y = 1)
\end{aligned}`),
    ],
  },

  {
    id: "note_critical_claim_cosine_of_half_pi_is_zero_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: String.raw`\cos(\pi/2) = 0` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック critical_claim_cosine_of_half_pi_is_zero（labels: cosine_of_half_pi_is_zero、もとは structured-latex/content/020_critical_point.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔def_cos〕",
        " の ",
        math(String.raw`\cos`),
        " と ",
        "〔arcsin_is_bijection〕",
        " の ",
        math(String.raw`\pi \in \mathbb{R}`),
        " について ",
        math(String.raw`\cos(\pi/2) = 0`),
        " である（",
        math(String.raw`\mathbb{R}`),
        " を使うのは、",
        math(String.raw`\cos`),
        " の定義域と ",
        math(String.raw`\pi`),
        " が実数だからである）。",
      ]),
      paragraph(["証明。"]),
      displayMath(String.raw`\begin{aligned}
\cos(\pi/2)
&= \sqrt{1-(\sin(\pi/2))^2}^{(\mathbb{R}_{\geq 0})}
&&\bigl(\because\ \text{〔def_cos〕}\ \text{の}\ \theta \to \pi/2\text{。}\pi/2 = \arcsin(1) \in [-\pi/2,\pi/2]\ \text{は}\ \text{〔arcsin_of_one_is_half_pi〕}\ \text{と}\ \text{〔arcsin_is_bijection〕}\ \text{の値域}\bigr)\\
&= \sqrt{1-1^2}^{(\mathbb{R}_{\geq 0})}
&&(\because\ \text{〔sine_of_half_pi_is_one〕})\\
&= \sqrt{1-1}^{(\mathbb{R}_{\geq 0})}
&&\bigl(\because\ \blkref{power_of_real_one_is_one}\ \text{の}\ m \to 2\bigr)\\
&= \sqrt{0}^{(\mathbb{R}_{\geq 0})}
&&\bigl(\because\ \mathbb{R}\ \text{で}\ a - a = 0\ \text{（}\mathbb{R}\ \text{は体 }\blkref{set_and_algebra_notation}\text{）の}\ a \to 1\bigr)\\
&= 0
&&\bigl(\because\ \blkref{sqrt_of_real_zero_is_zero}\bigr)
\end{aligned}`),
    ],
  },

  {
    id: "note_critical_claim_cosine_at_most_one_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: String.raw`\cos v \leq 1` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック critical_claim_cosine_at_most_one（labels: cosine_at_most_one、もとは structured-latex/content/020_critical_point.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔def_cos〕",
        " の ",
        math(String.raw`\cos`),
        " について、",
        math(String.raw`v \in [-\pi/2,\pi/2]`),
        " ならば ",
        math(String.raw`\cos v \leq 1`),
        "。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        math(String.raw`c := \cos v \in \mathbb{R}`),
        " とおく。",
        "〔def_cos〕",
        " と ",
        ref("definition_of_sqrt_r_positive"),
        " より ",
        math(String.raw`c \geq 0`),
        " であり、",
      ]),
      displayMath(String.raw`\begin{aligned}
c^2
&= \left(\sqrt{1-(\sin v)^2}^{(\mathbb{R}_{\geq 0})}\right)^2
&&(\because\ \text{〔def_cos〕})\\
&= 1-(\sin v)^2
&&(\because\ \blkref{definition_of_sqrt_r_positive})\\
&\leq 1
&&(\because\ (\sin v)^2 \geq 0)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`1 < c`),
        " と仮定すると ",
        math(String.raw`c > 1 > 0`),
        " であり、",
      ]),
      displayMath(String.raw`\begin{aligned}
c^2
&= c \cdot c\\
&> 1 \cdot c
&&(\because\ 1 < c\ \text{の両辺に}\ c > 0\ \text{を掛ける})\\
&> 1 \cdot 1
&&(\because\ 1 < c\ \text{の両辺に}\ 1 > 0\ \text{を掛ける})\\
&= 1
\end{aligned}`),
      paragraph([
        "となって ",
        math(String.raw`c^2 \leq 1`),
        " に反する。よって ",
        math(String.raw`c \leq 1`),
        " である。",
      ]),
    ],
  },

  {
    id: "note_critical_claim_argument_minus_sine_nonnegative_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: String.raw`t - \sin t \geq 0 \quad (0 \leq t \leq \pi/2)` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック critical_claim_argument_minus_sine_nonnegative（labels: argument_minus_sine_nonnegative、もとは structured-latex/content/020_critical_point.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔def_sin〕",
        " の ",
        math(String.raw`\sin`),
        " について、",
        math(String.raw`t \in [0,\pi/2]`),
        " ならば ",
        math(String.raw`t - \sin t \geq 0`),
        "。",
        math(String.raw`\mathbb{R}`),
        " を使うのは、証明で区間 ",
        math(String.raw`[0,t]`),
        " 上の積分を使うからである（",
        ref("remark_real_analysis_facts_R3_R4"),
        " の (R3)(R4)）。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        math(String.raw`t = 0`),
        " なら ",
        "〔sine_zero〕",
        " より ",
        math(String.raw`t - \sin t = 0 - 0 = 0`),
        "。以下 ",
        math(String.raw`t > 0`),
        " とする。",
        math(String.raw`[0,t] \subset [-\pi/2,\pi/2]`),
        " なので、",
        ref("remark_real_analysis_facts_R3_R4"),
        " の微分の公式と正弦・余弦の導関数より ",
        math(String.raw`F(u) := u - \sin u`),
        " は ",
        math(String.raw`[0,t]`),
        " 上微分可能で ",
        math(String.raw`F'(u) = 1 - \cos u`),
        " であり、",
        math(String.raw`\cos`),
        " は微分可能なので ",
        math(String.raw`F'`),
        " は連続である。",
      ]),
      displayMath(String.raw`\begin{aligned}
t - \sin t
&= (t - \sin t) - (0 - \sin 0)
&&(\because\ \text{〔sine_zero〕}\ \text{より}\ 0 - \sin 0 = 0)\\
&= \int_0^t (1 - \cos u)\,du
&&(\because\ \text{(R4) を}\ F\ \text{に})\\
&\geq \int_0^t 0\,du
&&(\because\ \text{(R3) の単調性と、}u \in [0,t]\ \text{で}\ 1 - \cos u \geq 0\text{。}\text{〔cosine_at_most_one〕})\\
&= 0 - 0
&&(\because\ \text{(R4) を定数関数}\ 0\ \text{に。微分の公式で導関数は}\ 0)\\
&= 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)
\end{aligned}`),
    ],
  },

  {
    id: "note_critical_claim_cosine_quadratic_lower_bound_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: String.raw`\cos t - 1 + \tfrac{t^2}{2} \geq 0 \quad (0 \leq t \leq \pi/2)` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック critical_claim_cosine_quadratic_lower_bound（labels: cosine_quadratic_lower_bound、もとは structured-latex/content/020_critical_point.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔def_cos〕",
        " の ",
        math(String.raw`\cos`),
        " について、",
        math(String.raw`t \in [0,\pi/2]`),
        " ならば ",
        math(String.raw`\cos t - 1 + \tfrac{t^2}{2} \geq 0`),
        "。",
        math(String.raw`\mathbb{R}`),
        " を使うのは、証明で区間 ",
        math(String.raw`[0,t]`),
        " 上の積分を使うからである（",
        ref("remark_real_analysis_facts_R3_R4"),
        " の (R3)(R4)）。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        math(String.raw`t = 0`),
        " なら ",
        "〔cosine_zero〕",
        " より ",
        math(String.raw`\cos t - 1 + \tfrac{t^2}{2} = 1 - 1 + 0 = 0`),
        "。以下 ",
        math(String.raw`t > 0`),
        " とする。",
        math(String.raw`[0,t] \subset [-\pi/2,\pi/2]`),
        " なので、",
        ref("remark_real_analysis_facts_R3_R4"),
        " の微分の公式と正弦・余弦の導関数より ",
        math(String.raw`G(u) := \cos u - 1 + \tfrac{u^2}{2}`),
        " は ",
        math(String.raw`[0,t]`),
        " 上微分可能で ",
        math(String.raw`G'(u) = -\sin u + u = u - \sin u`),
        " であり、",
        math(String.raw`\sin`),
        " は微分可能なので ",
        math(String.raw`G'`),
        " は連続である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\cos t - 1 + \frac{t^2}{2}
&= \left(\cos t - 1 + \frac{t^2}{2}\right) - \left(\cos 0 - 1 + \frac{0^2}{2}\right)
&&(\because\ \text{〔cosine_zero〕}\ \text{より}\ \cos 0 - 1 + \tfrac{0^2}{2} = 0)\\
&= \int_0^t (u - \sin u)\,du
&&(\because\ \text{(R4) を}\ G\ \text{に})\\
&\geq \int_0^t 0\,du
&&(\because\ \text{(R3) の単調性と、}u \in [0,t]\ \text{で}\ u - \sin u \geq 0\text{。}\text{〔argument_minus_sine_nonnegative〕})\\
&= 0 - 0
&&(\because\ \text{(R4) を定数関数}\ 0\ \text{に。微分の公式で導関数は}\ 0)\\
&= 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)
\end{aligned}`),
    ],
  },

  {
    id: "note_critical_claim_sine_cubic_lower_bound_replaced_by_imported_trigonometric_properties",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { tex: String.raw`\sin t - t + \tfrac{t^3}{6} \geq 0 \quad (0 \leq t \leq \pi/2)` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック critical_claim_sine_cubic_lower_bound（labels: sine_cubic_lower_bound、もとは structured-latex/content/020_critical_point.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        "〔def_sin〕",
        " の ",
        math(String.raw`\sin`),
        " について、",
        math(String.raw`t \in [0,\pi/2]`),
        " ならば ",
        math(String.raw`\sin t - t + \tfrac{t^3}{6} \geq 0`),
        "。",
        math(String.raw`\mathbb{R}`),
        " を使うのは、証明で区間 ",
        math(String.raw`[0,t]`),
        " 上の積分を使うからである（",
        ref("remark_real_analysis_facts_R3_R4"),
        " の (R3)(R4)）。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        math(String.raw`t = 0`),
        " なら ",
        "〔sine_zero〕",
        " より ",
        math(String.raw`\sin t - t + \tfrac{t^3}{6} = 0 - 0 + 0 = 0`),
        "。以下 ",
        math(String.raw`t > 0`),
        " とする。",
        math(String.raw`[0,t] \subset [-\pi/2,\pi/2]`),
        " なので、",
        ref("remark_real_analysis_facts_R3_R4"),
        " の微分の公式と正弦・余弦の導関数より ",
        math(String.raw`H(v) := \sin v - v + \tfrac{v^3}{6}`),
        " は ",
        math(String.raw`[0,t]`),
        " 上微分可能で ",
        math(String.raw`H'(v) = \cos v - 1 + \tfrac{v^2}{2}`),
        " であり、",
        math(String.raw`\cos`),
        " は微分可能なので ",
        math(String.raw`H'`),
        " は連続である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\sin t - t + \frac{t^3}{6}
&= \left(\sin t - t + \frac{t^3}{6}\right) - \left(\sin 0 - 0 + \frac{0^3}{6}\right)
&&(\because\ \text{〔sine_zero〕}\ \text{より}\ \sin 0 - 0 + \tfrac{0^3}{6} = 0)\\
&= \int_0^t \left(\cos v - 1 + \frac{v^2}{2}\right)dv
&&(\because\ \text{(R4) を}\ H\ \text{に})\\
&\geq \int_0^t 0\,dv
&&(\because\ \text{(R3) の単調性と、}v \in [0,t]\ \text{で}\ \cos v - 1 + \tfrac{v^2}{2} \geq 0\text{。}\text{〔cosine_quadratic_lower_bound〕})\\
&= 0 - 0
&&(\because\ \text{(R4) を定数関数}\ 0\ \text{に。微分の公式で導関数は}\ 0)\\
&= 0
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)
\end{aligned}`),
    ],
  },

  {
    id: "note_calculation_formulae_claim_real_zero_divided_is_zero_replaced_by_imported_trigonometric_properties",
    targets: ["def_real_quotient"],
    title: { text: "0 を 0 でない実数で割ると 0 になる" },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック calculation_formulae_claim_real_zero_divided_is_zero（labels: real_zero_divided_is_zero、もとは structured-latex/content/000_calculation_formulae_20_29.ts）。以下は本文にあったときの主張と証明。"]),
      paragraph([
        math(String.raw`x \in \mathbb{R}`),
        "、",
        math(String.raw`x \neq 0`),
        " とする。商は ",
        ref("def_real_quotient"),
        " のもの、積・",
        math(String.raw`0`),
        "・",
        math(String.raw`x^{-1} \in \mathbb{R}`),
        "（",
        math(String.raw`x`),
        " の乗法の逆元）は ",
        ref("set_and_algebra_notation"),
        " の順序体 ",
        math(String.raw`\mathbb{R}`),
        " のものである。このとき",
      ]),
      displayMath(String.raw`\frac{0}{x} = 0`),
      paragraph(["が成り立つ。"]),
      paragraph(["証明。"]),
      displayMath(String.raw`\begin{aligned}
\frac{0}{x}
&= 0\cdot x^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to 0,\ z \to x)\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to x^{-1})\bigr)
\end{aligned}`),
    ],
  },

  {
    id: "note_calculation_formulae_claim_i_times_inverse_of_two_i_is_inverse_of_two_in_cc_replaced_by_imported_trigonometric_properties",
    targets: ["def_complex_quotient"],
    title: { tex: String.raw`i\,(2_{\mathbb C}i)^{-1}=2_{\mathbb C}^{-1}` },
    body: [
      REPLACED,
      paragraph(["本文から移した主張のブロック calculation_formulae_claim_i_times_inverse_of_two_i_is_inverse_of_two_in_cc（labels: i_times_inverse_of_two_i_is_inverse_of_two_in_cc、もとは structured-latex/content/000_calculation_formulae_30_44.ts）。以下は本文にあったときの主張と証明。"]),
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
        "（",
        ref("def_nonzero_complex_numbers"),
        "）であり、",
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
      paragraph(["証明。"]),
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
  },
]);
