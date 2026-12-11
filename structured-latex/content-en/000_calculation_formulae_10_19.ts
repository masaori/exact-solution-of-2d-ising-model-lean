import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

export default defineBlocks([
  {
    id: "calc_formulae_010_definition_real_imag_parts_of_cc",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/010_definition_CCの実部虚部.typ", ordinal: 11 },
    title: { tex: "\\mathbb{C}\\text{: real and imaginary parts}" },
    labels: ["def_real_imag_parts"],
    lean: ["Ising2D.complex_re_mk"],
    statement: [
      displayMath("x,y\\in\\mathbb{R},\\ (x,y)\\in\\mathbb{C}"),
      displayMath("Re:\\mathbb{C}\\to\\mathbb{R},\\quad (x,y)\\mapsto x"),
      displayMath("Im:\\mathbb{C}\\to\\mathbb{R},\\quad (x,y)\\mapsto y"),
      paragraph([
        "We define these maps, and call ",
        math("Re(z)"),
        " and ",
        math("Im(z)"),
        " the real part and the imaginary part of ",
        math("z"),
        ", respectively.",
      ]),
    ],
    conversion: {
      status: "converted",
    },
  },
  {
    id: "calc_formulae_011_definition_unit_circle",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/011_definition_単位円.typ", ordinal: 12 },
    title: { text: "Unit circle" },
    labels: ["def_unit_circle"],
    lean: ["Ising2D.unitCircleSet"],
    statement: [
      paragraph(["On the underlying set of ", ref("definition_of_cc"), ", let"]),
      displayMath("C_{\\mathrm{unit}}:=\\{(x,y)\\in\\mathbb{C}\\mid x^2+y^2=1\\}"),
      paragraph(["We call ", math("C_{\\mathrm{unit}}"), " the unit circle."]),
    ],
    conversion: {
      status: "converted",
    },
  },
  {
    id: "calc_formulae_012_definition_arc_length",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/012_definition_円弧の定義.typ", ordinal: 13 },
    title: { text: "Arc" },
    labels: ["def_arc_length"],
    lean: ["Ising2D.arcLength"],
    statement: [
      paragraph(["For points of ", ref("def_unit_circle"), ","]),
      displayMath("P:=(x,y),\\ Q:=(x',y')\\in C_{\\mathrm{unit}}"),
      paragraph([
        "there exists a unique real number ",
        math("l(PQ)"),
        " satisfying Proposition 2.1.3 (1) of Saito's Calculus, and we call it the length of the arc ",
        math("PQ"),
        ".",
      ]),
    ],
    conversion: {
      status: "converted",
    },
  },
  {
    id: "calc_formulae_014_definition_inverse_trig_functions",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/014_definition_CCの逆三角関数の定義.typ", ordinal: 15 },
    title: { tex: "\\arcsin\\text{}" },
    labels: ["def_arcsin", "def_inverse_trig_functions"],
    lean: ["Ising2D.arcsinPoint", "Ising2D.real_arcsin_eq_arcLength", "Ising2D.real_arcsin_of_negative"],
    statement: [
      paragraph(["We use the notation of ", ref("definition_of_cc"), ", ", ref("def_unit_circle"), ", ", ref("def_arc_length"), ", and ", ref("definition_of_sqrt_r_positive"), "."]),
      displayMath("A:=(1,0)\\in\\mathbb{C}"),
      list([
        [
          paragraph([
            "i) We define ",
            math("\\arcsin:\\{y\\in\\mathbb{R}\\mid -1\\le y\\le 1\\}\\to\\mathbb{R}"),
            " as follows.",
          ]),
          paragraph([
            "For ",
            math("y\\in\\mathbb{R},\\ 0\\le y\\le 1"),
            ", we set ",
            math("P:=(\\sqrt{1-y^2}^{(\\mathbb{R}_{\\ge 0})},y)\\in C_{\\mathrm{unit}}"),
            " and define",
          ]),
          displayMath("\\arcsin(y):=l(AP)"),
          paragraph(["in this case."]),
          paragraph(["For ", math("y'\\in\\mathbb{R},\\ -1\\le y'<0"), ", we define"]),
          displayMath("\\arcsin(y'):=-\\arcsin(-y')"),
          paragraph(["in this case."]),
        ],
      ]),
    ],
    conversion: {
      status: "converted",
    },
  },
  {
    id: "calc_formulae_014b_claim_arcsin_bijection",
    kind: "claim",
    origin: { path: "structured-latex/content/000_calculation_formulae_10_19.ts", ordinal: 15 },
    title: { text: "Range of arcsin; arcsin is strictly increasing, bijective, and continuous" },
    labels: ["arcsin_is_bijection"],
    lean: ["Ising2D.arcsin_is_bijection"],
    statement: [
      paragraph(["For ", math(String.raw`\arcsin:[-1,1]\to\mathbb R`), " of ", ref("def_arcsin"), ", the following hold (we use ", math(String.raw`\mathbb R`), " because the arc length ", math(String.raw`l(AP)`), " and ", math(String.raw`\pi`), " are real numbers)."]),
      list([
        [paragraph(["Range: for every ", math(String.raw`y\in[-1,1]`), ", ", math(String.raw`-\pi/2\le\arcsin(y)\le\pi/2`), "."])],
        [paragraph(["Strictly increasing: if ", math(String.raw`y_1,y_2\in[-1,1]`), " and ", math(String.raw`y_1<y_2`), ", then ", math(String.raw`\arcsin(y_1)<\arcsin(y_2)`), "."])],
        [paragraph(["Bijection: for every ", math(String.raw`\theta\in[-\pi/2,\pi/2]`), ", there exists a unique ", math(String.raw`y\in[-1,1]`), " satisfying ", math(String.raw`\arcsin(y)=\theta`), "."])],
        [paragraph(["Continuity: for every ", math(String.raw`y_0\in[-1,1]`), " and ", math(String.raw`\varepsilon\in\mathbb R_{>0}`), ", there exists ", math(String.raw`\delta\in\mathbb R_{>0}`), " such that ", math(String.raw`|\arcsin(y)-\arcsin(y_0)|<\varepsilon`), " for every ", math(String.raw`y\in[-1,1]`), " satisfying ", math(String.raw`|y-y_0|<\delta`), "."])],
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Let ", math(String.raw`f:[0,1]\to\mathbb R`), " be given by the first formula ", math(String.raw`f(y):=l(AP)`), " of ", ref("def_arcsin"), ". ",
        "Applying Proposition 2.1.5 of Saito's Calculus to ", math("f"), ", we find that ", math("f"), " is strictly increasing and that ", math(String.raw`f([0,1])=[0,\pi/2]`), " (these two points are the only ones we leave to an external reference). ",
        "Since the image is ", math(String.raw`[0,\pi/2]`), ", we have ", math(String.raw`f(0)\ge0`), ", and there is ", math(String.raw`y_\ast\in[0,1]`), " satisfying ", math(String.raw`f(y_\ast)=0`), ".",
      ]),
      displayMath(String.raw`\begin{aligned}
f(0)
&\le f(y_\ast)
&&(\because\ 0\le y_\ast\ \text{and}\ f\ \text{being increasing})\\
&= 0
&&(\because\ y_\ast\ \text{is chosen so})
\end{aligned}`),
      paragraph(["Together with ", math(String.raw`f(0)\ge0`), ", this gives ", math(String.raw`f(0)=0`), "."]),
      paragraph([
        "Range. If ", math(String.raw`0\le y\le1`), ", then ", math(String.raw`\arcsin(y)=f(y)\in[0,\pi/2]`), " (the first formula of ", ref("def_arcsin"), "). ",
        "If ", math(String.raw`-1\le y'<0`), ", then ", math(String.raw`0<-y'\le1`), ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\arcsin(y')
&= -f(-y')
&&(\because\ \blkref{def_arcsin}\ \text{(second formula, then first formula)})\\
&< -f(0)
&&(\because\ 0<-y'\ \text{and}\ f\ \text{being strictly increasing})\\
&= 0
&&(\because\ f(0)=0)
\end{aligned}`),
      paragraph([
        "and ", math(String.raw`\arcsin(y')=-f(-y')\ge-\pi/2`), " (since ", math(String.raw`f(-y')\le\pi/2`), "). Hence ", math(String.raw`\arcsin(y')\in[-\pi/2,0)`), ", which gives the claim on the range.",
      ]),
      paragraph([
        "Strictly increasing. Let ", math(String.raw`y_1<y_2`), ". If ", math(String.raw`0\le y_1`), ", then ", math(String.raw`\arcsin(y_1)=f(y_1)<f(y_2)=\arcsin(y_2)`), " (", math("f"), " is strictly increasing). ",
        "If ", math(String.raw`y_1<0\le y_2`), ", then ", math(String.raw`\arcsin(y_1)<0\le\arcsin(y_2)`), " by the paragraph on the range. ",
        "If ", math(String.raw`y_1<y_2<0`), ", then ", math(String.raw`0<-y_2<-y_1\le1`), ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\arcsin(y_1)
&= -f(-y_1)
&&(\because\ \blkref{def_arcsin}\ \text{(second formula, then first formula)})\\
&< -f(-y_2)
&&(\because\ -y_2<-y_1\ \text{and}\ f\ \text{being strictly increasing})\\
&= \arcsin(y_2)
&&(\because\ \blkref{def_arcsin}\ \text{(second formula, then first formula)})
\end{aligned}`),
      paragraph([
        "Bijection. Existence: if ", math(String.raw`\theta\in[0,\pi/2]`), ", then since ", math(String.raw`f([0,1])=[0,\pi/2]`), ", there is ", math(String.raw`y\in[0,1]`), " with ", math(String.raw`f(y)=\theta`), ", and ", math(String.raw`\arcsin(y)=f(y)=\theta`), ". ",
        "If ", math(String.raw`\theta\in[-\pi/2,0)`), ", then ", math(String.raw`-\theta\in(0,\pi/2]`), ", so there is ", math(String.raw`y_\theta\in[0,1]`), " with ", math(String.raw`f(y_\theta)=-\theta`), "; ",
        "since ", math(String.raw`f(0)=0\ne-\theta`), ", we have ", math(String.raw`y_\theta\in(0,1]`), ", that is, ", math(String.raw`y':=-y_\theta\in[-1,0)`), ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\arcsin(y')
&= -f(-y')
&&(\because\ \blkref{def_arcsin}\ \text{(second formula, then first formula)})\\
&= -f(y_\theta)
&&(\because\ -y'=y_\theta)\\
&= \theta
&&(\because\ y_\theta\ \text{is chosen so})
\end{aligned}`),
      paragraph([
        "Uniqueness: if ", math(String.raw`y_1\ne y_2`), ", then, letting ", math(String.raw`y_1`), " be the smaller one, the paragraph on strict increase gives ", math(String.raw`\arcsin(y_1)<\arcsin(y_2)`), ", so the values differ.",
      ]),
      paragraph([
        "Continuity. Set ", math(String.raw`\theta_0:=\arcsin(y_0)`), ", ", math(String.raw`\theta_-:=\max(\theta_0-\varepsilon/2,-\pi/2)`), ", and ", math(String.raw`\theta_+:=\min(\theta_0+\varepsilon/2,\pi/2)`), ". ",
        "Since ", math(String.raw`\theta_0\in[-\pi/2,\pi/2]`), " by the paragraph on the range, the definitions of ", math(String.raw`\max`), " and ", math(String.raw`\min`), " give ", math(String.raw`-\pi/2\le\theta_-\le\theta_0\le\theta_+\le\pi/2`), ". Hence, by the paragraph on bijectivity, there are ", math(String.raw`y_\pm\in[-1,1]`), " with ", math(String.raw`\arcsin(y_\pm)=\theta_\pm`), ". ",
        "These inequalities and (the contrapositive of) the paragraph on strict increase give ", math(String.raw`y_-\le y_0\le y_+`), ". ",
        "Let ", math(String.raw`\delta`), " be the minimum of the following numbers: ", math(String.raw`y_0-y_-`), " (if ", math(String.raw`y_-<y_0`), "), ", math(String.raw`y_+-y_0`), " (if ", math(String.raw`y_0<y_+`), "), and ", math("1"), "; then ", math(String.raw`\delta>0`), ". ",
        "Let ", math(String.raw`|y-y_0|<\delta`), ". Lower side: if ", math(String.raw`y_-<y_0`), ", then ", math(String.raw`y>y_0-\delta\ge y_-`), ", so ", math(String.raw`\arcsin(y)>\theta_-`), " (strictly increasing). ",
        "If ", math(String.raw`y_-=y_0`), ", then ", math(String.raw`\theta_-=\theta_0`), ", so ", math(String.raw`\theta_-=-\pi/2`), " (as ", math(String.raw`\theta_0-\varepsilon/2<\theta_0`), "), and ", math(String.raw`\arcsin(y)\ge\theta_-`), " by the paragraph on the range. ",
        "Upper side: if ", math(String.raw`y_0<y_+`), ", then ", math(String.raw`y<y_0+\delta\le y_+`), ", so ", math(String.raw`\arcsin(y)<\theta_+`), " (strictly increasing). ",
        "If ", math(String.raw`y_+=y_0`), ", then ", math(String.raw`\theta_+=\theta_0`), ", so ", math(String.raw`\theta_+=\pi/2`), " (as ", math(String.raw`\theta_0<\theta_0+\varepsilon/2`), "), and ", math(String.raw`\arcsin(y)\le\theta_+`), " by the paragraph on the range. ",
        "Hence ", math(String.raw`\theta_0-\varepsilon/2\le\theta_-\le\arcsin(y)\le\theta_+\le\theta_0+\varepsilon/2`), ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
|\arcsin(y)-\arcsin(y_0)|
&= |\arcsin(y)-\theta_0|
&&(\because\ \theta_0\ \text{as defined})\\
&\le \varepsilon/2
&&(\because\ \theta_0-\varepsilon/2\le\arcsin(y)\le\theta_0+\varepsilon/2)\\
&< \varepsilon
&&(\because\ \varepsilon>0)
\end{aligned}`),
    ],
    conversion: { status: "added", notes: ["sin の定義に混在していた外部主張を独立させた。"] },
  },
  {
    id: "calc_formulae_claim_arcsin_of_one_is_half_pi",
    kind: "claim",
    title: { tex: String.raw`\arcsin(1) = \pi/2` },
    labels: ["arcsin_of_one_is_half_pi"],
    lean: ["Ising2D.arcsin_of_one_is_half_pi"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\arcsin`),
        " of ",
        ref("def_arcsin"),
        " and ",
        math(String.raw`\pi \in \mathbb{R}`),
        " of ",
        ref("arcsin_is_bijection"),
        ", we have ",
        math(String.raw`\arcsin(1) = \pi/2`),
        " (we use ",
        math(String.raw`\mathbb{R}`),
        " because the arc length in ",
        ref("def_arcsin"),
        " and ",
        math(String.raw`\pi`),
        " are real numbers).",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Let ",
        math(String.raw`f:[0,1]\to\mathbb R`),
        " be given by the first formula ",
        math(String.raw`f(y):=l(AP)`),
        " of ",
        ref("def_arcsin"),
        ". Applying Proposition 2.1.5 of Saito's Calculus to ",
        math("f"),
        ", we find that ",
        math("f"),
        " is strictly increasing and that ",
        math(String.raw`f([0,1])=[0,\pi/2]`),
        " (these two points are the only ones we leave to an external reference, and they are the same as in the preparation of the proof of ",
        ref("arcsin_is_bijection"),
        "). Since ",
        math(String.raw`1\in[0,1]`),
        ", we have ",
        math(String.raw`f(1)\in f([0,1])=[0,\pi/2]`),
        ", that is, ",
        math(String.raw`0\le f(1)`),
        " and ",
        math(String.raw`f(1)\le\pi/2`),
        ". By the transitivity of the order of ",
        math(String.raw`\mathbb R`),
        " (",
        math(String.raw`\mathbb R`),
        " is an ordered field ",
        ref("set_and_algebra_notation"),
        "), we have ",
        math(String.raw`0\le\pi/2`),
        ", so ",
        math(String.raw`\pi/2\in[0,\pi/2]=f([0,1])`),
        ", and there is ",
        math(String.raw`y_1\in[0,1]`),
        " satisfying ",
        math(String.raw`f(y_1)=\pi/2`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\pi/2
&= f(y_1)
&&(\because\ y_1\ \text{is chosen so})\\
&\le f(1)
&&(\because\ y_1 \le 1\ \text{and}\ f\ \text{being strictly increasing (}y_1 = 1\ \text{gives equality, }y_1 < 1\ \text{gives the strict inequality)})
\end{aligned}`),
      paragraph(["Main computation. We start from the left-hand side of the claim."]),
      displayMath(String.raw`\begin{aligned}
\arcsin(1)
&= f(1)
&&(\because\ \blkref{def_arcsin}\ \text{(first formula) with}\ y \to 1\text{; }0 \le 1 \le 1)\\
&= \pi/2
&&\bigl(\because\ \text{from the preparation,}\ f(1) \le \pi/2\ \text{and}\ \pi/2 \le f(1)\ \text{, and the antisymmetry of the order of }\mathbb{R}\ \text{(}\mathbb{R}\ \text{is an ordered field }\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09: remark_real_analysis_facts_R3_R4 の円周率の項が「arcsin(1) = π/2 となる実数」として前提にしていた事実を、arcsin_is_bijection と同じ齋藤微積分 命題 2.1.5 から示す主張として数学的道具立てに置いた。pi_is_positive を数学的道具立てへ移すために要る。",
        "四層のうち記述と SageMath まで。Lean は置かない: 本文の arcsin は弧の長さで定めた関数で、Lean の Real.arcsin・Real.pi とは定義が違い、本文の弧の長さの具体版も Lean に無いので、人手と 1 対 1 の具体版を置けない。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_pi_is_positive",
    kind: "claim",
    title: { tex: String.raw`0 < \pi` },
    labels: ["pi_is_positive"],
    lean: ["Ising2D.pi_is_positive"],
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
        "), we have ",
        math(String.raw`0 < \pi`),
        " (we use ",
        math(String.raw`\mathbb{R}`),
        " because ",
        math(String.raw`\pi`),
        " is a real number determined by an arc length).",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. In what follows, ",
        math(String.raw`-\pi/2`),
        " denotes ",
        math(String.raw`-(\pi/2)`),
        ". Since ",
        math(String.raw`-1 \in [-1,0)`),
        ", the second formula of ",
        ref("def_arcsin"),
        " applies, and",
      ]),
      displayMath(String.raw`\begin{aligned}
\arcsin(-1)
&= -\arcsin(-(-1))
&&(\because\ \blkref{def_arcsin}\ \text{(second formula) with}\ y' \to -1\text{; }-1 \leq -1 < 0)\\
&= -\arcsin(1)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ -(-a) = a\ \text{(}\mathbb{R}\ \text{is a field }\blkref{set_and_algebra_notation}\text{), with}\ a \to 1\bigr)\\
&= -\pi/2
&&(\because\ \blkref{arcsin_of_one_is_half_pi})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-\pi/2
&= \arcsin(-1)
&&(\because\ \text{the chain for}\ \arcsin(-1)\ \text{above})\\
&< \arcsin(1)
&&(\because\ -1 < 1\ \text{and}\ \blkref{arcsin_is_bijection}\ \text{(strictly increasing) with}\ y_1 \to -1,\ y_2 \to 1)\\
&= \pi/2
&&(\because\ \blkref{arcsin_of_one_is_half_pi})
\end{aligned}`),
      paragraph(["Main computation. We start from the left-hand side of the claim."]),
      displayMath(String.raw`\begin{aligned}
0
&= -\pi/2 + \pi/2
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ -a + a = 0\ \text{(}\mathbb{R}\ \text{is a field }\blkref{set_and_algebra_notation}\text{), with}\ a \to \pi/2\bigr)\\
&< \pi/2 + \pi/2
&&\bigl(\because\ \text{the above}\ -\pi/2 < \pi/2\ \text{and the compatibility of the order of }\mathbb{R}\ \text{with addition}\ x < y \Rightarrow x + c < y + c\ \text{(}\mathbb{R}\ \text{is an ordered field }\blkref{set_and_algebra_notation}\text{), with}\ c \to \pi/2\bigr)\\
&= \pi
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ a/2 + a/2 = a\ \text{, with}\ a \to \pi\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-08: zero_in_closed_interval_from_minus_half_pi_to_half_pi の証明の中の 0 < π の鎖と、relation_of_gamma_2_theta_tilde の準備の第五の 0 < π の鎖（arcsin(0) = 0 を経ていた）が同じ事実を別の道筋で示していたので、前者の鎖を独立の主張にして両方から引く。arcsin(0) を経ずに arcsin(−1) < arcsin(1) から示すので、sine_zero との循環は無い。",
        "2026-11-09: 数学的道具立ての angle_section_existence_uniqueness・sine_integral_two_sided から引けるよう、臨界点の章の冒頭（020_critical_point.ts）から arcsin_is_bijection の直後へ移した。arcsin(1) = π/2 の根拠を remark_real_analysis_facts_R3_R4 の円周率の項から、齋藤微積分 命題 2.1.5 で示す arcsin_of_one_is_half_pi に替えた。鎖の式は不変。",
        "四層のうち記述と SageMath まで。Lean は置かない: 本文の π は弧の長さで定めた実数（arcsin(1) = π/2）で、Lean の Real.pi は定義が違い、本文の arcsin・弧の長さの具体版も Lean に無いので、人手と 1 対 1 の具体版を置けない。",
      ],
    },
  },
  {
    id: "calc_formulae_014c_definition_sin",
    kind: "definition",
    origin: { path: "structured-latex/content/000_calculation_formulae_10_19.ts", ordinal: 15 },
    title: { text: "sin" },
    labels: ["def_sin"],
    lean: ["Ising2D.real_sin_mem_and_arcsin_sin"],
    statement: [paragraph(["By the bijection item of ", ref("arcsin_is_bijection"), ", for each ", math(String.raw`\theta\in[-\pi/2,\pi/2]`), " there exists a unique ", math(String.raw`y\in[-1,1]`), " satisfying ", math(String.raw`\arcsin(y)=\theta`), ". We write that ", math("y"), " as ", math(String.raw`\sin(\theta)`), ", and call ", math(String.raw`\sin:[-\pi/2,\pi/2]\to[-1,1]`), " the inverse function of ", ref("def_arcsin"), "."])],
    conversion: { status: "added" },
  },
  {
    id: "calc_formulae_014c_claim_arctan_argument_in_unit_interval",
    kind: "claim",
    origin: { path: "structured-latex/content/000_calculation_formulae_10_19.ts", ordinal: 15 },
    title: { text: "The input that arctan passes to arcsin lies in the domain of arcsin" },
    labels: ["arctan_argument_in_unit_interval"],
    lean: ["Ising2D.arctan_argument_in_unit_interval"],
    statement: [
      paragraph([
        "We use ", ref("definition_of_sqrt_r_positive"), ". For every ", math(String.raw`x\in\mathbb R`),
        " (we use ", math(String.raw`\mathbb R`), " because arctan, which uses this claim, has all real numbers as its domain), we have ",
        math(String.raw`1+x^2\in\mathbb R_{\ge0}`), ", so the square root ", math(String.raw`\sqrt{1+x^2}^{(\mathbb R_{\ge0})}`), " is defined, and",
      ]),
      displayMath(String.raw`-1\le\frac{x}{\sqrt{1+x^2}^{(\mathbb R_{\ge0})}}\le1`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["First we show that the quantity under the square root lies in the domain of the square root."]),
      displayMath(String.raw`\begin{aligned}
1+x^2
&\ge 1
&&(\because\ x^2\ge0\ \text{and adding}\ 1\ \text{to both sides})\\
&> 0
&&(\because\ 0<1)
\end{aligned}`),
      paragraph([
        "Hence ", math(String.raw`1+x^2\in\mathbb R_{\ge0}`), ", so ",
        math(String.raw`s:=\sqrt{1+x^2}^{(\mathbb R_{\ge0})}\in\mathbb R`), " is defined, and the definition of the nonnegative square root (",
        ref("definition_of_sqrt_r_positive"), ") gives ", math(String.raw`s\ge0`), " and ",
        math(String.raw`s^2=1+x^2`), ". Next we show ", math(String.raw`s>0`), ".",
      ]),
      displayMath(String.raw`\begin{aligned}
s^2
&= 1+x^2
&&(\because\ \text{definition of the nonnegative square root; }\blkref{definition_of_sqrt_r_positive})\\
&> 0
&&(\because\ \text{the chain above})\\
&= 0^2
\end{aligned}`),
      paragraph([
        "Hence ", math(String.raw`s\ne0`), " (if ", math(String.raw`s=0`), ", then ",
        math(String.raw`s^2=0^2`), "), and together with ", math(String.raw`s\ge0`), " we get ",
        math(String.raw`s>0`), ". Next we show ", math(String.raw`|x|^2\le s^2`), ".",
      ]),
      displayMath(String.raw`\begin{aligned}
|x|^2
&=x^2
&&(\because\ \text{square of the absolute value of a real number})\\
&\le 1+x^2
&&(\because\ 0\le1\ \text{and adding}\ x^2\ \text{to both sides})\\
&=s^2
&&(\because\ \text{definition of the nonnegative square root; }\blkref{definition_of_sqrt_r_positive})
\end{aligned}`),
      paragraph([
        "From this, ", math(String.raw`|x|\le s`), " follows. Suppose ", math(String.raw`s<|x|`),
        "; then ", math(String.raw`|x|>s\ge0`), ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
s^2
&= s\cdot s\\
&\le s\cdot|x|
&&(\because\ s\ge0\ \text{and}\ s<|x|\ \text{, multiplying both sides by}\ s\ \text{on the left})\\
&< |x|\cdot|x|
&&(\because\ |x|>0\ \text{and}\ s<|x|\ \text{, multiplying both sides by}\ |x|\ \text{on the right})\\
&= |x|^2
\end{aligned}`),
      paragraph([
        "which contradicts ", math(String.raw`|x|^2\le s^2`), ". Hence ", math(String.raw`|x|\le s`),
        ". Using the above, we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\left|\frac{x}{s}\right|
&= \frac{|x|}{|s|}
&&(\because\ s\ne0\ \text{and the absolute value of a quotient of real numbers})\\
&= \frac{|x|}{s}
&&(\because\ s>0\ \text{gives}\ |s|=s)\\
&\le \frac{s}{s}
&&(\because\ |x|\le s\ \text{with both sides divided by}\ s\ \text{, which is positive})\\
&= 1
&&(\because\ s\ne0\ \text{allows cancellation})
\end{aligned}`),
      paragraph(["Using this, we obtain the two inequalities of the claim."]),
      displayMath(String.raw`\begin{aligned}
\frac{x}{s}
&\le \left|\frac{x}{s}\right|
&&(\because\ \text{definition of the absolute value of a real number}\ |q|=\max(q,-q))\\
&\le 1
&&(\because\ \text{the chain above})\\
-\frac{x}{s}
&\le \left|\frac{x}{s}\right|
&&(\because\ \text{definition of the absolute value of a real number}\ |q|=\max(q,-q))\\
&\le 1
&&(\because\ \text{the chain above})
\end{aligned}`),
      paragraph(["From the second inequality we obtain the following."]),
      displayMath(String.raw`\begin{aligned}
-1
&\le -\left(-\frac{x}{s}\right)
&&(\because\ -\frac{x}{s}\le1\ \text{multiplied on both sides by}\ -1\ \text{, which reverses the inequality})\\
&= \frac{x}{s}
&&(\because\ \text{the additive inverse of the additive inverse is the original element})
\end{aligned}`),
      paragraph(["Together with the first inequality, ", math(String.raw`-1\le x/s\le1`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01、SageMath の検算を付けるときのレビューで直した: 平方根を取る前に 1+x^2 ≥ 1 > 0 を 1+x^2 起点の鎖で示し（以前は s を定めた後に s^2 起点で導いていた）、主張にも平方根が定まることを書いた。s>0 の推論、|x|≤s を背理法の鎖で示す段、絶対値の商と |s|=s の二行への分割、最後の同値を必要な向きの二つの鎖にした。x∈ℝ の理由を書いた。",
        "式変形の書き方の統一（2026-09-03）。散文で述べていた証明を、分母の正値性の鎖と" +
          "絶対値の商の鎖の 2 本＋行末の (∵ …) へ書き換えた。非負平方根の定義への参照は" +
          "実際に使う行の行末 blkref へ置いた。根拠（分母の正値性・x²≤1+x² と単調性・" +
          "正の分母で割る・二つの不等式との同値）は全て残し、中身は変えていない。",
        "2026-09-03 の次の作業の前進前レビューで、x²≤1+x²=s² と分母の非零性を散文の中で" +
          "まとめていた箇所を、一行一操作の鎖へ開いた。s>0 を直接得て後続の約分根拠も揃えた。",
      ],
    },
  },
  {
    id: "calc_formulae_014d_definition_arctan",
    kind: "definition",
    origin: { path: "structured-latex/content/000_calculation_formulae_10_19.ts", ordinal: 15 },
    title: { text: "arctan" },
    labels: ["def_arctan"],
    lean: ["Ising2D.real_arctan_eq_arcsin_div_sqrt"],
    statement: [paragraph(["Using ", ref("def_arcsin"), ", ", ref("definition_of_sqrt_r_positive"), ", and ", ref("arctan_argument_in_unit_interval"), ", for ", math(String.raw`x\in\mathbb R`), " we define"]), displayMath(String.raw`\arctan(x):=\arcsin\!\left(\frac{x}{\sqrt{1+x^2}^{(\mathbb R_{\ge0})}}\right)`), paragraph(["This defines arctan."])],
    conversion: { status: "added" },
  },
  {
    id: "calc_formulae_014e_definition_cos",
    kind: "definition",
    origin: { path: "structured-latex/content/000_calculation_formulae_10_19.ts", ordinal: 15 },
    title: { text: "cos" },
    labels: ["def_cos"],
    lean: ["Ising2D.real_cos_eq_sqrt_one_sub_sin_sq"],
    statement: [paragraph(["Using ", ref("def_sin"), " and ", ref("definition_of_sqrt_r_positive"), ", for ", math(String.raw`-\pi/2\le\theta\le\pi/2`), " we define"]), displayMath(String.raw`\cos(\theta):=\sqrt{1-(\sin\theta)^2}^{(\mathbb R_{\ge0})}`), paragraph(["This defines cos."])],
    conversion: { status: "added" },
  },
  {
    id: "calc_formulae_016_definition_angle_equivalence_class",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/016_definition_角度表現の同値類.typ", ordinal: 17 },
    title: { text: "Equivalence classes of angle representations" },
    labels: ["angle_equivalence_class"],
    lean: ["Ising2D.angleRel", "Ising2D.angleRel_equivalence", "Ising2D.angleSetoid", "Ising2D.AngleRep", "Ising2D.angleClass"],
    statement: [
      paragraph([
        "We define an equivalence relation ",
        math("\\sim_{\\mathrm{angle}}"),
        " on ",
        math("\\mathbb{R}"),
        " by setting, for ",
        math("\\theta,\\theta'\\in\\mathbb{R}"),
        ",",
      ]),
      displayMath(
        "\\theta\\sim_{\\mathrm{angle}}\\theta'\\overset{\\mathrm{def}}{\\Longleftrightarrow}\\exists n\\in\\mathbb{Z}\\ \\text{s.t.}\\ (\\theta-\\theta')=2n\\pi",
      ),
      paragraph(["and this determines the quotient set ", math("\\mathbb{R}/\\sim_{\\mathrm{angle}}"), "."]),
      paragraph(["For ", math("\\theta\\in\\mathbb{R}"), ", its equivalence class in ", math("\\mathbb{R}/\\sim_{\\mathrm{angle}}"), " is denoted"]),
      displayMath("[\\theta]_{\\sim_{\\mathrm{angle}}}\\in\\mathbb{R}/\\sim_{\\mathrm{angle}}"),
      paragraph(["in what follows."]),
    ],
    conversion: {
      status: "converted",
    },
  },
  {
    id: "calc_formulae_016b_claim_angle_section_existence_uniqueness",
    kind: "claim",
    origin: { path: "structured-latex/content/000_calculation_formulae_10_19.ts", ordinal: 17 },
    title: { tex: String.raw`0\le\theta-2n\pi<2\pi \text{ for a unique } n\in\mathbb{Z} \text{ (existence and uniqueness)}` },
    labels: ["angle_section_existence_uniqueness"],
    lean: ["Ising2D.angle_section_existence_uniqueness"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\theta\in\mathbb{R}`),
        ", the inequality",
      ]),
      displayMath(String.raw`0\le\theta-2n\pi<2\pi`),
      paragraph([
        "holds for exactly one ",
        math(String.raw`n\in\mathbb{Z}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Below we use the structure of the uncountable set ",
        math(String.raw`\mathbb{R}`),
        " as an ordered field and its Archimedean property",
      ]),
      displayMath(
        String.raw`\forall a\in\mathbb{R}\ \exists N\in\mathbb{Z}\ \text{s.t.}\ N>a`,
      ),
      paragraph([
        "(the Archimedean property follows from the completeness of ",
        math(String.raw`\mathbb{R}`),
        "; this is the place where the algebra of the field of rational numbers alone does not suffice). We use neither limits nor continuity.",
      ]),
      paragraph([
        "Existence. We first set up the symbols used in the proof. From ",
        math(String.raw`0<\pi`),
        " of ",
        ref("pi_is_positive"),
        " and ",
        math(String.raw`0<2`),
        ", since a product of positive numbers in ",
        math(String.raw`\mathbb{R}`),
        " is positive (",
        math(String.raw`\mathbb{R}`),
        " is an ordered field ",
        ref("set_and_algebra_notation"),
        "), we have ",
        math(String.raw`0<2\pi`),
        ", so ",
        math(String.raw`t:=\dfrac{\theta}{2\pi}\in\mathbb{R}`),
        " is defined. Applying the Archimedean property to ",
        math(String.raw`a=t`),
        ", we take ",
        math(String.raw`N\in\mathbb{Z}`),
        " with ",
        math(String.raw`N>t`),
        ", and applying it to ",
        math(String.raw`a=-t`),
        ", we take ",
        math(String.raw`M\in\mathbb{Z}`),
        " with ",
        math(String.raw`M>-t`),
        "; we then consider the set",
      ]),
      displayMath(String.raw`S:=\{\,m\in\mathbb{Z} \mid -M\le m\le N \ \wedge\ m\le t\,\}`),
      paragraph([
        "for use below.",
      ]),
      paragraph([
        "The first preparatory fact is ",
        math(String.raw`-M<t`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
-M
&<-(-t)
&&(\because\ M>-t\ \text{multiplied on both sides by}\ -1\ \text{, which reverses the inequality})\\
&=t
&&(\because\ -(-t)=t)
\end{aligned}`),
      paragraph([
        "The second preparatory fact is that ",
        math(String.raw`n:=\max S\in\mathbb{Z}`),
        " is defined. Since ",
        math(String.raw`-M<t`),
        " and ",
        math(String.raw`-M<t<N`),
        ", we have ",
        math(String.raw`-M\in S`),
        ", so ",
        math(String.raw`S`),
        " is nonempty, and it is finite as a subset of ",
        math(String.raw`\{m\in\mathbb{Z}\mid -M\le m\le N\}`),
        ". A finite nonempty set of integers has a maximum element.",
      ]),
      paragraph([
        "The third preparatory fact is ",
        math(String.raw`n\le t`),
        ". It follows from ",
        math(String.raw`n\in S`),
        " and the definition of ",
        math(String.raw`S`),
        ".",
      ]),
      paragraph([
        "The fourth preparatory fact is ",
        math(String.raw`t<n+1`),
        ". If we assume ",
        math(String.raw`n+1\le t`),
        ", then ",
        math(String.raw`n+1\le t<N`),
        " and ",
        math(String.raw`-M\le n<n+1`),
        " give ",
        math(String.raw`n+1\in S`),
        ", which contradicts ",
        math(String.raw`n=\max S`),
        ".",
      ]),
      paragraph([
        "With these, the lower bound is",
      ]),
      displayMath(String.raw`\begin{aligned}
0
&=2\pi\cdot0
&&(\because\ 0\ \text{times any number is}\ 0)\\
&\le2\pi(t-n)
&&(\because\ \text{the third preparatory fact}\ n\le t\ \text{gives}\ 0\le t-n\ \text{, and the preparatory}\ 0<2\pi)\\
&=2\pi t-2n\pi
&&(\because\ \text{distributivity})\\
&=\theta-2n\pi
&&(\because\ t\ \text{is defined so that}\ \theta=2\pi t)
\end{aligned}`),
      paragraph([
        "and the upper bound is",
      ]),
      displayMath(String.raw`\begin{aligned}
\theta-2n\pi
&=2\pi t-2n\pi
&&(\because\ t\ \text{is defined so that}\ \theta=2\pi t)\\
&=2\pi(t-n)
&&(\because\ \text{distributivity})\\
&<2\pi\cdot1
&&(\because\ \text{the fourth preparatory fact}\ t<n+1\ \text{gives}\ t-n<1\ \text{, and the preparatory}\ 0<2\pi)\\
&=2\pi
&&(\because\ 1\ \text{is the multiplicative identity})
\end{aligned}`),
      paragraph([
        "That is, there exists ",
        math(String.raw`n\in\mathbb{Z}`),
        " satisfying ",
        math(String.raw`0\le\theta-2n\pi<2\pi`),
        ".",
      ]),
      paragraph([
        "Uniqueness. Suppose that ",
        math(String.raw`n,n'\in\mathbb{Z}`),
        " satisfy ",
        math(String.raw`0\le\theta-2n\pi<2\pi`),
        " and ",
        math(String.raw`0\le\theta-2n'\pi<2\pi`),
        ", respectively. Estimating from below, we have",
      ]),
      displayMath(String.raw`\begin{aligned}
2(n'-n)\pi
&=(\theta-2n\pi)-(\theta-2n'\pi)
&&(\because\ \text{the right-hand side expands to}\ 2n'\pi-2n\pi\ \text{as well})\\
&>0-2\pi
&&(\because\ 0\le\theta-2n\pi\ \text{and}\ \theta-2n'\pi<2\pi)\\
&=-2\pi
&&(\because\ 0\ \text{minus a number is its negation})
\end{aligned}`),
      paragraph([
        "and estimating from above, we have",
      ]),
      displayMath(String.raw`\begin{aligned}
2(n'-n)\pi
&=(\theta-2n\pi)-(\theta-2n'\pi)
&&(\because\ \text{the right-hand side expands to}\ 2n'\pi-2n\pi\ \text{as well})\\
&<2\pi-0
&&(\because\ \theta-2n\pi<2\pi\ \text{and}\ 0\le\theta-2n'\pi)\\
&=2\pi
&&(\because\ 0\ \text{subtracted from a number leaves it unchanged})
\end{aligned}`),
      paragraph([
        "Dividing each side by the positive number ",
        math(String.raw`2\pi`),
        " (",
        math(String.raw`0<2\pi`),
        " from the preparation for existence), we obtain ",
        math(String.raw`-1<n'-n<1`),
        ". Since ",
        math(String.raw`n'-n\in\mathbb{Z}`),
        " and the only integer in this range is ",
        math(String.raw`0`),
        ", we get ",
        math(String.raw`n'=n`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）の角度表現の切断の定義（labels: section_of_angle_representation）は" +
          "この存在と一意性を「証明略」としており、実際の証明は" +
          "labels: sqrt_expansion_via_polar の proof の Step 1 に書かれていた" +
          "（定義が依存する事実を、その定義を使う側の主張の中で証明するという依存の逆転）。" +
          "これを解消するため、独立した claim として切り出し、文書順で" +
          "section_of_angle_representation より前に置いた。証明内容は Step 1 と同一である。",
        "2026-08-08: 式変形の書き方の統一。存在の側は、記号を置く部分（t・N・M・S）を冒頭にまとめ、" +
          "そこから使う 4 つの事実（-M<t、max S が定まること、n≤t、t<n+1）を準備として名前で並べ、" +
          "そのうえで下界と上界をそれぞれ一続きの式にした。原文は 0≤t-n<1 を出してから" +
          "「2π>0 を掛けて」と日本語で継いで結論の不等式を 1 行で置いており、" +
          "分配則と θ=2πt の代入がどこで効いたのかが式に書かれていなかった。" +
          "一意性の側は、原文が 2 つの不等式を辺々引いて -2π<…<2π を 1 行で書いていたのを、" +
          "下からの評価と上からの評価の 2 つの鎖へ分けた（1 行では、どちらの端がどちらの仮定から" +
          "出たのかが書かれない）。各行の末尾へ (∵ …) を付けた。ステップは減らしていない。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 存在の準備の「π>0 より 2π>0」を pi_is_positive の 0<π と ℝ の正の数どうしの積は正（set_and_algebra_notation）から 0<2π を出す形にし、下界・上界の鎖の根拠「2π>0」の 2 か所を「準備の 0<2π」に、一意性の「2π>0 で割って」を存在の準備の 0<2π を引く形にした。値と主張は不変。",
      ],
    },
  },
  {
    id: "calc_formulae_017_definition_section_of_angle_representation",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/017_definition_角度表現の切断.typ", ordinal: 18 },
    title: { text: "Section of the angle representation" },
    labels: ["section_of_angle_representation"],
    lean: ["Ising2D.angleSection", "Ising2D.angleSectionInt", "Ising2D.angleSectionInt_spec", "Ising2D.angleSectionInt_eq", "Ising2D.angleSection_wd", "Ising2D.angleSection_mk"],
    statement: [
      paragraph(["We define ", math("s_{[0,2\\pi)}:\\mathbb{R}/\\sim_{\\mathrm{angle}}\\to[0,2\\pi)"), " as follows."]),
      paragraph(["For ", math("[\\theta]_{\\sim_{\\mathrm{angle}}}\\in\\mathbb{R}/\\sim_{\\mathrm{angle}}"), ","]),
      paragraph([
        "there exists a unique ",
        math("n\\in\\mathbb{Z}"),
        " satisfying ",
        math("0\\le\\theta-2n\\pi<2\\pi"),
        " (",
        ref("angle_section_existence_uniqueness"),
        "),",
      ]),
      paragraph(["and using this ", math("n"), ", we define"]),
      displayMath("s_{[0,2\\pi)}([\\theta]_{\\sim_{\\mathrm{angle}}}):=\\theta-2n\\pi"),
      paragraph(["This defines the section."]),
    ],
    conversion: {
      status: "converted",
    },
  },
  {
    id: "calc_formulae_019_definition_polar_equivalence_class",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/019_definition_極座標表現の同値類.typ", ordinal: 20 },
    title: { text: "Equivalence classes of polar representations" },
    labels: ["polar_equivalence_class"],
    lean: ["Ising2D.polarRel", "Ising2D.PolarPair", "Ising2D.polarRel_equivalence", "Ising2D.polarSetoid", "Ising2D.PolarRep", "Ising2D.polarClass"],
    statement: [
      paragraph(["For the equivalence relation on angles we use the one defined in ", ref("angle_equivalence_class"), ". Pairs with radius zero belong to the same equivalence class regardless of the angle, and pairs with positive radius belong to the same equivalence class when their radii are equal and their angles are equivalent."]),
      paragraph([
        "We define an equivalence relation ",
        math("\\sim"),
        " on ",
        math("\\mathbb{R}_{\\ge 0}\\times\\mathbb{R}"),
        " by setting, for ",
        math("(r,\\theta),(r',\\theta')\\in\\mathbb{R}_{\\ge 0}\\times\\mathbb{R}"),
        ",",
      ]),
      displayMath(
        "(r,\\theta)\\sim(r',\\theta')\\overset{\\mathrm{def}}{\\Longleftrightarrow}r=r'=0\\lor\\left(r=r'\\land\\theta\\sim_{\\mathrm{angle}}\\theta'\\right)",
      ),
      paragraph(["and this determines the quotient set ", math("(\\mathbb{R}_{\\ge 0}\\times\\mathbb{R})/\\sim"), "."]),
      paragraph([
        "For ",
        math("(r,\\theta)\\in\\mathbb{R}_{\\ge 0}\\times\\mathbb{R}"),
        ", its equivalence class in ",
        math("(\\mathbb{R}_{\\ge 0}\\times\\mathbb{R})/\\sim"),
        " is denoted",
      ]),
      displayMath("[(r,\\theta)]_{\\sim}\\in(\\mathbb{R}_{\\ge 0}\\times\\mathbb{R})/\\sim"),
      paragraph(["in what follows."]),
    ],
    conversion: {
      status: "converted",
    },
  },
]);
