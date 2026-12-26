import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

export default defineBlocks([
  {
    id: "heading_mathematical_tools",
    kind: "heading",
    level: 1,
    title: { text: "Mathematical tools" },
    labels: [],
  },
  {
    id: "heading_calculation_formulae",
    kind: "heading",
    level: 2,
    origin: { path: "_old/typst/main.typ", ordinal: 1 },
    title: { text: "Calculation formulas" },
    labels: [],
  },
  {
    id: "calculation_formulae_definition_set_and_algebra_notation",
    kind: "definition",
    origin: { path: "exact-solution-of-2d-ising-model/main.md", ordinal: 1 },
    title: { text: "Notation for sets and algebraic structures" },
    labels: ["set_and_algebra_notation"],
    lean: ["Ising2D.real_field_axioms", "Ising2D.real_order_axioms", "Ising2D.real_supremum_is_least_upper_bound", "Ising2D.real_sequence_limit_properties"],
    statement: [
      paragraph([
        "This paper does not construct the sets of natural numbers, integers, and real numbers themselves; we take them as known sets and write them as ",
        math(String.raw`\mathbf{N},\ \mathbf{Z},\ \mathbf{R}`),
        ", respectively. We distinguish the symbols for sets without operations from the symbols for algebraic structures with operations.",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathbb{N}&:=\left(\mathbf{N},+_{\mathbb{N}},\cdot_{\mathbb{N}},0_{\mathbb{N}},1_{\mathbb{N}},\le_{\mathbb{N}}\right),\\
\mathbb{Z}&:=\left(\mathbf{Z},+_{\mathbb{Z}},\cdot_{\mathbb{Z}},0_{\mathbb{Z}},1_{\mathbb{Z}},\le_{\mathbb{Z}}\right),\\
\mathbb{R}&:=\left(\mathbf{R},+_{\mathbb{R}},\cdot_{\mathbb{R}},0_{\mathbb{R}},1_{\mathbb{R}},-_{\mathbb{R}},(\cdot)^{-1}_{\mathbb{R}},\le_{\mathbb{R}}\right).
\end{aligned}`),
      paragraph(["The membership of each operation and order is as follows."]),
      displayMath(String.raw`\begin{aligned}
+_{\mathbb{N}},\cdot_{\mathbb{N}}&:\mathbf{N}\times\mathbf{N}\to\mathbf{N},\\
+_{\mathbb{Z}},\cdot_{\mathbb{Z}}&:\mathbf{Z}\times\mathbf{Z}\to\mathbf{Z},\\
+_{\mathbb{R}},\cdot_{\mathbb{R}}&:\mathbf{R}\times\mathbf{R}\to\mathbf{R},\\
-_{\mathbb{R}}&:\mathbf{R}\to\mathbf{R},\qquad
(\cdot)^{-1}_{\mathbb{R}}:\mathbf{R}\setminus\{0_{\mathbb{R}}\}\to\mathbf{R},\\
\le_{\mathbb{N}}&\subset\mathbf{N}\times\mathbf{N},\qquad
\le_{\mathbb{Z}}\subset\mathbf{Z}\times\mathbf{Z},\qquad
\le_{\mathbb{R}}\subset\mathbf{R}\times\mathbf{R}.
\end{aligned}`),
      paragraph([
        math(String.raw`\mathbb{N}`),
        " denotes the semiring of natural numbers, ",
        math(String.raw`\mathbb{Z}`),
        " the ring of integers, and ",
        math(String.raw`\mathbb{R}`),
        " an ordered field. For example, ",
        math(String.raw`n\in\mathbb{Z}`),
        " is, strictly speaking, shorthand for ",
        math(String.raw`n\in\mathbf{Z}`),
        ", and ",
        math(String.raw`a+b`),
        " in a computation is shorthand for ",
        math(String.raw`a+_{\mathbb{Z}}b`),
        " if the membership is ",
        math(String.raw`a,b\in\mathbf{Z}`),
        ", and for ",
        math(String.raw`a+_{\mathbb{R}}b`),
        " if the membership is ",
        math(String.raw`a,b\in\mathbf{R}`),
        ". Likewise, products, zero elements, and identity elements are shorthand with the subscript of the algebraic structure they belong to omitted.",
      ]),
      paragraph([
        "Among the properties satisfied by the operations of ",
        math(String.raw`\mathbb{R}`),
        ", being a field (the field axioms) consists of the following equalities and conditions. For any ",
        math(String.raw`x,y,t\in\mathbf{R}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
&(x+y)+t=x+(y+t)
&&\text{(associativity of addition)},\\
&x+y=y+x
&&\text{(commutativity of addition; also called commutativity of sums)},\\
&x+0_{\mathbb{R}}=x,\qquad 0_{\mathbb{R}}+x=x
&&\text{(}0_{\mathbb{R}}\ \text{is the additive identity)},\\
&x+(-x)=0_{\mathbb{R}},\qquad (-x)+x=0_{\mathbb{R}}
&&\text{(additive inverse)},\\
&(x\cdot y)\cdot t=x\cdot(y\cdot t)
&&\text{(associativity of multiplication; also called associativity of products)},\\
&x\cdot y=y\cdot x
&&\text{(commutativity of multiplication; also called commutativity of products)},\\
&x\cdot 1_{\mathbb{R}}=x,\qquad 1_{\mathbb{R}}\cdot x=x
&&\text{(}1_{\mathbb{R}}\ \text{is the multiplicative identity)},\\
&x\neq 0_{\mathbb{R}}\ \Rightarrow\ \bigl(x\cdot x^{-1}=1_{\mathbb{R}}\ \text{and}\ x^{-1}\cdot x=1_{\mathbb{R}}\bigr)
&&\text{(multiplicative inverse)},\\
&x\cdot(y+t)=x\cdot y+x\cdot t,\qquad (x+y)\cdot t=x\cdot t+y\cdot t
&&\text{(distributivity)},\\
&0_{\mathbb{R}}\neq 1_{\mathbb{R}}
&&\text{(the zero element and the identity element are distinct)}.
\end{aligned}`),
      paragraph([
        "Here ",
        math(String.raw`-x`),
        " is shorthand for ",
        math(String.raw`-_{\mathbb{R}}(x)`),
        ", and ",
        math(String.raw`x^{-1}`),
        " for ",
        math(String.raw`(x)^{-1}_{\mathbb{R}}`),
        " (",
        math(String.raw`-_{\mathbb{R}}`),
        " is negation and ",
        math(String.raw`(\cdot)^{-1}_{\mathbb{R}}`),
        " is the reciprocal). When a proof in this paper cites, for example, \"commutativity of addition in ",
        math(String.raw`\mathbb{R}`),
        "\", it refers to the corresponding line of this list.",
      ]),
      paragraph([
        "Of the statement that ",
        math(String.raw`\mathbb{R}`),
        " is an ordered field, the axioms concerning the order consist of the following conditions. For all ",
        math(String.raw`x,y,t\in\mathbf{R}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
&x\le x
&&\text{(reflexivity of the order)},\\
&x\le y\ \text{ and }\ y\le x\ \Rightarrow\ x=y
&&\text{(antisymmetry of the order)},\\
&x\le y\ \text{ and }\ y\le t\ \Rightarrow\ x\le t
&&\text{(transitivity of the order)},\\
&x\le y\ \text{ or }\ y\le x
&&\text{(totality of the order)},\\
&x\le y\ \Rightarrow\ x+t\le y+t
&&\text{(addition preserves the order; also called compatibility of the order with addition)},\\
&0_{\mathbb{R}}\le x\ \text{ and }\ 0_{\mathbb{R}}\le y\ \Rightarrow\ 0_{\mathbb{R}}\le x\cdot y
&&\text{(the product of nonnegative numbers is nonnegative; also called compatibility of the order with multiplication)}.
\end{aligned}`),
      paragraph([
        "Moreover, ",
        math(String.raw`\mathbb{R}`),
        " is complete; that is, every nonempty subset of ",
        math(String.raw`\mathbb{R}`),
        " that is bounded above has a supremum (least upper bound). We refer to this property as the completeness of ",
        math(String.raw`\mathbb{R}`),
        " or the existence of suprema.",
      ]),
      paragraph([
        "A sequence of real numbers ",
        math(String.raw`(a_N)_{N\in\mathbb{N}}`),
        " converges to ",
        math(String.raw`a\in\mathbb{R}`),
        " (written ",
        math(String.raw`a_N\to a`),
        ") if for every ",
        math(String.raw`\epsilon\in\mathbb{R}_{>0}`),
        " there is ",
        math(String.raw`N_0\in\mathbb{N}`),
        " such that ",
        math(String.raw`|a_N-a|<\epsilon`),
        " whenever ",
        math(String.raw`N\ge N_0`),
        " (here ",
        math(String.raw`|\cdot|`),
        " is the absolute value of real numbers in ",
        ref("def_real_absolute_value"),
        "). The completeness of ",
        math(String.raw`\mathbb{R}`),
        " and the properties of limits listed next are used in this paper without proof, as known facts about the real numbers. Below, ",
        math(String.raw`(a_N)`),
        " and ",
        math(String.raw`(b_N)`),
        " are sequences of real numbers and ",
        math(String.raw`a,b,c\in\mathbb{R}`),
        ".",
      ]),
      list([
        [
          "The Archimedean principle: there is ",
          math(String.raw`N\in\mathbb{N}`),
          " with ",
          math(String.raw`c\le N`),
          ". In particular, ",
          math(String.raw`\tfrac{c}{N}\to0`),
          ".",
        ],
        [
          "Boundedness of convergent sequences: if ",
          math(String.raw`a_N\to a`),
          ", then there is ",
          math(String.raw`R\in\mathbb{R}`),
          " such that ",
          math(String.raw`|a_N|\le R`),
          " for all ",
          math(String.raw`N`),
          ".",
        ],
        [
          "Limits and operations: if ",
          math(String.raw`a_N\to a`),
          " and ",
          math(String.raw`b_N\to b`),
          ", then ",
          math(String.raw`a_N+b_N\to a+b`),
          ", ",
          math(String.raw`a_N-b_N\to a-b`),
          ", and ",
          math(String.raw`a_N\,b_N\to a\,b`),
          ". A constant sequence converges to that constant. Hence the same holds for constant multiples, sums of finitely many sequences, and powers.",
        ],
        [
          "Limits and order: if ",
          math(String.raw`a_N\to a`),
          ", ",
          math(String.raw`b_N\to b`),
          ", and ",
          math(String.raw`a_N\le b_N`),
          " for all sufficiently large ",
          math(String.raw`N`),
          ", then ",
          math(String.raw`a\le b`),
          ".",
        ],
        [
          "Squeeze principle: if ",
          math(String.raw`a_N\le c_N\le b_N`),
          " for all sufficiently large ",
          math(String.raw`N`),
          ", and ",
          math(String.raw`a_N\to a`),
          " and ",
          math(String.raw`b_N\to a`),
          ", then ",
          math(String.raw`c_N\to a`),
          ".",
        ],
        [
          "Convergence of monotone sequences: a nondecreasing sequence that is bounded above converges to the supremum of the set of its terms.",
        ],
        [
          "Convergence of Cauchy sequences: a sequence for which every ",
          math(String.raw`\epsilon\in\mathbb{R}_{>0}`),
          " admits ",
          math(String.raw`N_0`),
          " with ",
          math(String.raw`|a_N-a_{N'}|<\epsilon`),
          " whenever ",
          math(String.raw`N,N'\ge N_0`),
          " converges.",
        ],
        [
          "Convergence of subsequences: if ",
          math(String.raw`a_N\to a`),
          " and the sequence of natural numbers ",
          math(String.raw`(N_j)_{j}`),
          " becomes arbitrarily large, then ",
          math(String.raw`a_{N_j}\to a`),
          ".",
        ],
      ]),
      paragraph([
        math(String.raw`\mathbb{Z}_{\ge k}`),
        ", ",
        math(String.raw`\mathbb{R}_{\ge 0}`),
        ", and the like are not algebraic structures themselves but shorthand for subsets cut out of the underlying sets by order conditions. For example,",
      ]),
      displayMath(String.raw`\mathbb{Z}_{\ge k}:=\{n\in\mathbf{Z}\mid k\le_{\mathbb{Z}}n\},\qquad
\mathbb{R}_{\ge 0}:=\{x\in\mathbf{R}\mid 0_{\mathbb{R}}\le_{\mathbb{R}}x\}.`),
      paragraph([
        "The structure ",
        math(String.raw`\mathbb{C}`),
        " with the underlying set and operations of the complex numbers is not defined here; it is defined later in ",
        ref("definition_of_cc"),
        " by equipping ",
        math(String.raw`\mathbf{R}^{2}`),
        " with addition and multiplication.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "main.md 冒頭の記号方針を、集合と代数構造を混同しない本文定義として追加した。複素数は既存定義と重複させていない。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認）: ℝ を「順序体」とだけ書いて体の等式を並べていなかったので、本文の証明が「ℝ の加法の交換律 p + q = q + p（set_and_algebra_notation）」のように引く等式（加法・乗法の結合律と交換律、単位元と逆元の左右両側、分配律の左右両側、0_ℝ ≠ 1_ℝ）を名前つきで並べた。引く側が使う別名（加法の可換律、和の可換律、積の結合律、乗法の交換律、積の可換律）も挙げた。一覧の −x と x^{-1} が写像の値であることを示すため、組に符号反転 −_ℝ と逆数 (·)^{-1}_ℝ を足して型を宣言した（逆元の一意性の主張に頼らない）。順序の公理の形と < の定義はまだ並べていない。",
        "2026-12-26（Lean の具体版が使う補題の査定）: ℝ の順序の公理、上限の存在（完備性）、実数の列の収束の定義と極限の性質を、証明せずに使うものとしてこのブロックに並べた。それまでは「順序体」「完備」という語だけで、本文の証明と Lean の具体版がどの性質を前提にしているかを引けなかった。",
      ],
    },
  },
  {
    id: "calc_formulae_definition_real_difference",
    kind: "definition",
    title: { text: "Difference of real numbers" },
    labels: ["def_real_difference"],
    lean: ["Ising2D.real_sub_eq_add_neg"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`y, z \in \mathbb{R}`),
        ", we define the difference ",
        math(String.raw`y - z \in \mathbb{R}`),
        " by",
      ]),
      displayMath(String.raw`y - z := y + (-z)`),
      paragraph([
        "where the ",
        math(String.raw`-z`),
        " on the right-hand side is the additive inverse ",
        math(String.raw`-_{\mathbb{R}}(z)`),
        " of ",
        math(String.raw`z`),
        " in the ordered field ",
        math(String.raw`\mathbb{R}`),
        " of ",
        ref("set_and_algebra_notation"),
        " (it satisfies ",
        math(String.raw`z + (-z) = 0_{\mathbb{R}}`),
        "), and the sum is ",
        math(String.raw`+_{\mathbb{R}}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-10（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。ℝ の差は本文全体で使われていたが、set_and_algebra_notation の ℝ の演算は和・積・零元・単位元・順序だけで、差を定めるブロックが無かった（def_A_theta の (1,1)・(2,2) 成分の差、real_inclusion_preserves_difference の右辺など）。ℂ の def_complex_difference と同じ形で足し、ℝ の差を最初に使う definition_of_cc より前（set_and_algebra_notation の直後）に置いた。符号反転は、本文の ℝ の計算（cos_of_negated_real の準備など）が加法の逆元として読んでいるので、ℂ の multiply_by_minus_one のように (-1) 倍で定めず、順序体の加法の逆元とした。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w30)。体の法則の式と名前を並べる件）: set_and_algebra_notation の ℝ の組に符号反転 −_ℝ を足したので、−z をその値 −_ℝ(z) として指す形にし、証明の要る「体の加法の逆元はただ一つに定まる」を消した。定義の式は不変。",
      ],
    },
  },
  {
    id: "calc_formulae_definition_real_strict_order",
    kind: "definition",
    title: { text: "Strict order on the real numbers" },
    labels: ["def_real_strict_order"],
    lean: ["Ising2D.real_lt_iff_le_and_ne"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`x, y \in \mathbb{R}`),
        ", define ",
        math(String.raw`x < y`),
        " by",
      ]),
      displayMath(String.raw`x < y\ :\Leftrightarrow\ \bigl(x \le y\ \wedge\ x \neq y\bigr)`),
      paragraph([
        "The ",
        math(String.raw`\le`),
        " on the right is the order ",
        math(String.raw`\le_{\mathbb{R}}`),
        " of ",
        ref("set_and_algebra_notation"),
        ", and ",
        math(String.raw`\neq`),
        " is the negation of equality in the same block. We use ",
        math(String.raw`x > y`),
        " as an abbreviation for ",
        math(String.raw`y < x`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-22（Lean の点検の直し、未定義の記号）: 原文（Typst）に対応ブロックは無い。< は本文全体で使われ、real_less_than_is_asymmetric が主張の中で「x < y は x ≤ y かつ x ≠ y のこと」と断っていたが、定めるブロックが無かった。def_real_difference と同じ形で、set_and_algebra_notation の直後の def_real_difference の後に置いた。Lean の具体版は Ising2D.real_lt_iff_le_and_ne（MathematicalTools/SetNotationAndComplexCartesianArithmetic/DefinitionRealStrictOrder.lean）。mathlib の ℝ の < は ≤ から定めたものではないので、一致を補題一本で示す。",
      ],
    },
  },
  {
    id: "calc_formulae_definition_real_quotient",
    kind: "definition",
    title: { text: "Quotient of real numbers" },
    labels: ["def_real_quotient"],
    lean: ["Ising2D.real_div_eq_mul_inv"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`y \in \mathbb{R}`),
        ", ",
        math(String.raw`z \in \mathbb{R}`),
        " with ",
        math(String.raw`z \neq 0_{\mathbb{R}}`),
        ", we define the quotient ",
        math(String.raw`\dfrac{y}{z} \in \mathbb{R}`),
        " by",
      ]),
      displayMath(String.raw`\frac{y}{z} := y\,z^{-1}`),
      paragraph([
        "where the ",
        math(String.raw`z^{-1}`),
        " on the right-hand side is the multiplicative inverse ",
        math(String.raw`(z)^{-1}_{\mathbb{R}}`),
        " of ",
        math(String.raw`z`),
        " in the ordered field ",
        math(String.raw`\mathbb{R}`),
        " of ",
        ref("set_and_algebra_notation"),
        " (it satisfies ",
        math(String.raw`z\,z^{-1} = 1_{\mathbb{R}}`),
        "), and the product is ",
        math(String.raw`\cdot_{\mathbb{R}}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。ℝ の分数は本文全体で使われていたが、set_and_algebra_notation の ℝ の演算は和・積・零元・単位元・順序だけで、商を定めるブロックが無く、periodicity_of_check_fermi (2) の θ̃_{μ+kM} の鎖が「(M_col)_ℝ ≠ 0_ℝ を分母とする分数の和」「約分」を名前だけで当てていた。一ステップ一定理に割るために、ℂ の def_complex_quotient と同じ形で def_real_difference の直後に足した。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w30)。体の法則の式と名前を並べる件）: set_and_algebra_notation の ℝ の組に逆数 (·)^{-1}_ℝ を足したので、z^{-1} をその値 (z)^{-1}_ℝ として指す形にし、証明の要る「0_ℝ でない元の乗法の逆元はただ一つに定まる」を消した。定義の式は不変。",
      ],
    },
  },
  {
    id: "calc_formulae_definition_real_two",
    kind: "definition",
    title: { text: "The real number 2" },
    labels: ["def_real_two"],
    lean: ["Ising2D.real_two_eq_one_add_one"],
    statement: [
      paragraph([
        "We define the element ",
        math(String.raw`2 \in \mathbb{R}`),
        ", which the text uses as an element of ",
        math(String.raw`\mathbb{R}`),
        ", by",
      ]),
      displayMath(String.raw`2 := 1 + 1`),
      paragraph([
        "where the ",
        math(String.raw`1`),
        " on the right-hand side is the multiplicative identity ",
        math(String.raw`1_{\mathbb{R}}`),
        " of the ordered field ",
        math(String.raw`\mathbb{R}`),
        " of ",
        ref("set_and_algebra_notation"),
        ", and the sum is ",
        math(String.raw`+_{\mathbb{R}}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。本文は ℝ の 2 を def_real_quotient の分母（π/2 など）や係数に使い、0 < 2・2 ≠ 0・1 + 1 = 2 を名前だけで根拠にしていたが、set_and_algebra_notation は ℝ の元として 0_ℝ・1_ℝ しか挙げず、2 を定めるブロックが無かった。def_real_difference・def_real_quotient と同じく set_and_algebra_notation の直後の定義の並びに置いた。0 < 2 は real_zero_less_than_two で示す。Lean では ℝ の数字 2 を mathlib の one_add_one_eq_two（1 + 1 = 2）で読む。",
      ],
    },
  },
  {
    id: "calc_formulae_000c0_claim_positive_real_square_injective",
    kind: "claim",
    title: { text: "Uniqueness of squares of positive real numbers" },
    labels: ["positive_real_square_injective"],
    lean: ["Ising2D.positive_real_square_injective", "Ising2D.factor_difference_of_squares_eq_zero"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`a, b \in \mathbb{R}_{>0}`),
        ",",
      ]),
      displayMath(String.raw`a^2 = b^2 \iff a = b`),
      paragraph([
        "holds. The squares ",
        math(String.raw`a^2`),
        " and ",
        math(String.raw`b^2`),
        " are the powers of ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        ").",
      ]),
    ],
    proof: [
      paragraph(["Since we show the two directions separately, we do not write this as a single chain of equalities."]),
      displayMath(String.raw`\begin{aligned}
a=b
&\Longrightarrow a^2=b^2
&&(\because\ a^2\ \text{, with}\ a\ \text{rewritten by}\ a = b\ \text{(substitution)})
\end{aligned}`),
      paragraph([
        "Conversely, suppose ",
        math(String.raw`a^2 = b^2`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(a - b)(a + b)
&= (a - b)\,a + (a - b)\,b
&&(\because\ \mathbb{R}\ \text{: distributivity})\\
&= (a\,a - b\,a) + (a\,b - b\,b)
&&(\because\ \mathbb{R}\ \text{: distributivity})\\
&= (a\,a - a\,b) + (a\,b - b\,b)
&&(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ b\,a = a\,b)\\
&= a\,a - b\,b
&&(\because\ -a\,b\ \text{and}\ a\,b\ \text{cancel each other})\\
&= a^2 - b\,b
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to a)\ \text{from right to left}\bigr)\\
&= a^2 - b^2
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to b)\ \text{from right to left}\bigr)\\
&= b^2 - b^2
&&(\because\ a^2 = b^2)\\
&= 0
&&(\because\ b^2\ \text{plus its additive inverse in}\ \mathbb{R}\ \text{is}\ 0)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
a>0\ \land\ b>0
&\Longrightarrow a+b>0
&&(\because\ \text{a sum of positive real numbers is positive})\\
&\Longrightarrow a+b\ne0
&&(\because\ \text{a positive real number is not }0\text{ })\\
(a-b)(a+b)=0\ \land\ a+b\ne0
&\Longrightarrow a-b=0
&&(\because\ \blkref{real_product_of_nonzero_is_nonzero}\text{, by contraposition})\\
&\Longrightarrow a=b
&&(\because\ \text{add }b\text{ to both sides})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "順序体の性質であり双曲線関数とは無関係なので、双曲線関数の基本性質 (4) から独立させた。非負実数の平方根の存在と一意性がこれを引くことで、平方根→行列ノルム→行列の exp→数の exp→双曲線関数→平方根という依存の循環を断つ。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 主張の二乗 a^2・b^2 が def_power_of_real_number の冪（m = 2）か積かを書いていなかったので、冪と明記した。名前だけの根拠「等しい実数を二乗しても等しい」を代入の行に、「2 乗の差の因数分解」の 1 行を、分配法則 2 回・乗法の交換法則・打ち消し・square_of_real_number_is_product（r → a、r → b）の 6 行に割った。a^2 − b^2 = 0 の行も、a^2 = b^2 の代入と b^2 − b^2 = 0 の 2 行に割った。square_of_real_number_is_product と def_power_of_real_number は平方根を使わないので循環しない（どちらも文書の並びでは後に来る）。主張と値は変えていない。",
      ],
    },
  },
  {
    id: "calc_formulae_000c_claim_sqrt_nonnegative_existence_uniqueness",
    kind: "claim",
    origin: { path: "structured-latex/content/000_calculation_formulae_00_09.ts", ordinal: 1 },
    title: { tex: String.raw`\text{Existence and uniqueness of the square root of a nonnegative real number}` },
    labels: ["sqrt_nonnegative_existence_uniqueness"],
    lean: ["Ising2D.sqrt_nonnegative_existence_uniqueness"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`x\in\mathbb{R}_{\ge 0}`),
        ", consider the condition",
      ]),
      displayMath(String.raw`y\in\mathbb{R}_{\ge 0} \ \land\ y^2=x`),
      paragraph([
        "There exists exactly one ", math(String.raw`y`), " satisfying this condition. The square ",
        math(String.raw`y^2`), " is the power of ", ref("def_power_of_real_number"), " (",
        math(String.raw`m = 2`), ").",
      ]),
    ],
    proof: [
      paragraph([
        "Here, for the first time, we move to the completeness (supremum property) of the uncountable set ",
        math(String.raw`\mathbb{R}`),
        ". That is, below we use the property that ",
        math(String.raw`\mathbb{R}`),
        " is \"an ordered field in which every nonempty subset that is bounded above has a supremum (least upper bound)\". ",
        "The field of rational numbers ",
        math(String.raw`\mathbb{Q}`),
        " does not have this property (when ",
        math(String.raw`x=2`),
        ", there is no ",
        math(String.raw`y\in\mathbb{Q}`),
        " with ",
        math(String.raw`y^2=2`),
        "), so the existence claim does not hold without moving to ",
        math(String.raw`\mathbb{R}`),
        ". Uniqueness, on the other hand, can be shown by the algebra of ordered fields alone.",
      ]),
      paragraph([
        "Uniqueness. Suppose ",
        math(String.raw`y_1,y_2\in\mathbb{R}_{\ge 0}`),
        " both satisfy ",
        math(String.raw`y_1^2=x`),
        " and ",
        math(String.raw`y_2^2=x`),
        ".",
      ]),
      paragraph([
        "We distinguish the case ",
        math(String.raw`x=0`),
        " and the case ",
        math(String.raw`x>0`),
        ".",
      ]),
      paragraph([
        "The case ",
        math(String.raw`x=0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
y_1^2
&= x
&&(\because\ y_1\ \text{: assumption})\\
&= 0
&&(\because\ \text{the current case})
\end{aligned}`),
      paragraph([
        "holds, and since ",
        math(String.raw`\mathbb{R}`),
        " is an integral domain, ",
        math(String.raw`y_1=0`),
        ". By the same argument for ",
        math(String.raw`y_2`),
        ", we get ",
        math(String.raw`y_2=0`),
        ", so ",
        math(String.raw`y_1=y_2`),
        ".",
      ]),
      paragraph([
        "The case ",
        math(String.raw`x>0`),
        ". First, ",
        math(String.raw`y_1>0`),
        ". Indeed, if we assume ",
        math(String.raw`y_1=0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
x
&= y_1^2
&&(\because\ y_1\ \text{: assumption})\\
&= 0^2
&&(\because\ \text{assumption}\ y_1=0)\\
&= 0
&&(\because\ 0\ \text{: powers of zero})
\end{aligned}`),
      paragraph([
        "which contradicts ",
        math(String.raw`x>0`),
        ". Since ",
        math(String.raw`y_1\in\mathbb{R}_{\ge0}`),
        ", we have ",
        math(String.raw`y_1>0`),
        ". By the same argument for ",
        math(String.raw`y_2`),
        ", we have ",
        math(String.raw`y_2>0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
y_1^2
&= x
&&(\because\ y_1\ \text{: assumption})\\
&= y_2^2
&&(\because\ y_2\ \text{: assumption})
\end{aligned}`),
      paragraph([
        "and ",
        ref("positive_real_square_injective"),
        " (for ",
        math(String.raw`a,b\in\mathbb{R}_{>0}`),
        ", ",
        math(String.raw`a^2=b^2\iff a=b`),
        ") give ",
        math(String.raw`y_1=y_2`),
        ".",
      ]),
      paragraph([
        "Existence. When ",
        math(String.raw`x=0`),
        ", put ",
        math(String.raw`y:=0`),
        "; then ",
        math(String.raw`y\ge 0`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
y^2
&= 0^2
&&(\because\ y\ \text{as defined})\\
&= 0
&&(\because\ 0\ \text{: powers of zero})\\
&= x
&&(\because\ \text{the current case})
\end{aligned}`),
      paragraph([
        "is satisfied. From now on let ",
        math(String.raw`x>0`),
        ", and put",
      ]),
      displayMath(String.raw`S:=\left\{\,s\in\mathbb{R}_{\ge 0} \;\middle|\; s^2\le x\,\right\}\subset\mathbb{R}`),
      paragraph([
        "Checking ",
        math(String.raw`0\in S`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
0^2
&=0
&&(\because\ 0\ \text{: powers of zero})\\
&\le x
&&(\because\ x\in\mathbb{R}_{\ge0})
\end{aligned}`),
      paragraph([
        "gives ",
        math(String.raw`S\neq\emptyset`),
        ". Moreover, ",
        math(String.raw`1+x`),
        " is an upper bound of ",
        math(String.raw`S`),
        ". Indeed, if we assume ",
        math(String.raw`s\in S`),
        " and ",
        math(String.raw`s>1+x`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
s>1+x\ \land\ 1+x>1
&\Longrightarrow s>1
&&(\because\ \mathbb{R}\ \text{: transitivity of the order;}\ 1+x>1\ \text{follows from}\ x>0\ \text{})
\end{aligned}`),
      paragraph([
        "and",
      ]),
      displayMath(String.raw`\begin{aligned}
s^2
&= s\cdot s
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to s)\bigr)\\
&> (1+x)\cdot 1
&&(\because\ s>1+x>0\ \text{and}\ s>1>0\ (\blkref{real_zero_less_than_one})\text{; monotonicity of multiplication in an ordered field})\\
&= 1+x
&&(\because\ 1\ \text{is the multiplicative identity})\\
&> x
&&(\because\ 1>0)
\end{aligned}`),
      paragraph([
        "which contradicts ",
        math(String.raw`s^2\le x`),
        ". Hence ",
        math(String.raw`S`),
        " is nonempty and bounded above, so by the supremum property of ",
        math(String.raw`\mathbb{R}`),
        " (the completeness in ",
        ref("set_and_algebra_notation"),
        "), ",
        math(String.raw`y:=\sup S\in\mathbb{R}`),
        " is determined. Since ",
        math(String.raw`0\in S`),
        ", ",
        math(String.raw`y\ge 0`),
        ".",
      ]),
      paragraph([
        "We show ",
        math(String.raw`y^2=x`),
        " for this ",
        math(String.raw`y`),
        ". By trichotomy, exactly one of ",
        math(String.raw`y^2<x`),
        ", ",
        math(String.raw`y^2>x`),
        ", ",
        math(String.raw`y^2=x`),
        " holds, so it suffices to show that the first two lead to contradictions.",
      ]),
      paragraph([
        "(a) Assume ",
        math(String.raw`y^2<x`),
        ". Put ",
          math(String.raw`\varepsilon:=\min\left\{1,\ \dfrac{x-y^2}{2y+1}\right\}\in\mathbb{R}`),
          " (since ",
          math(String.raw`2y+1\ge 1>0`),
          " (", ref("real_zero_less_than_one"), ")",
          ", the quotient is defined, and since ",
          math(String.raw`x-y^2>0`),
          ", ",
          math(String.raw`\varepsilon>0`),
          " (", ref("real_zero_less_than_one"), ", ", ref("real_inverse_of_positive_is_positive"), ", ", ref("real_product_of_positives_is_positive"), ")",
          ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon^2
&= \varepsilon\cdot\varepsilon
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to \varepsilon)\bigr)\\
&\le 1\cdot\varepsilon
&&(\because\ \varepsilon\le 1,\ \varepsilon>0\text{; monotonicity of multiplication in an ordered field})\\
&= \varepsilon
&&(\because\ 1\ \text{is the multiplicative identity})
\end{aligned}`),
      paragraph([
        "Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(y+\varepsilon)^2
&= y^2+2y\varepsilon+\varepsilon^2
&&(\because\ \text{distributivity})\\
&\le y^2+2y\varepsilon+\varepsilon
&&(\because\ \varepsilon^2\le\varepsilon)\\
&= y^2+(2y+1)\varepsilon
&&(\because\ \text{distributivity})\\
&\le y^2+(2y+1)\cdot\frac{x-y^2}{2y+1}
&&\left(\because\ \varepsilon\le\frac{x-y^2}{2y+1},\ 2y+1>0\right)\\
&= y^2+(x-y^2)
&&(\because\ 2y+1\ne0\ \text{: cancellation})\\
&= x
&&(\because\ \mathbb{R}\ \text{: associativity of addition and additive inverses})
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`y+\varepsilon\in S`),
        " and ",
        math(String.raw`y+\varepsilon>y=\sup S`),
        ", which contradicts that ",
        math(String.raw`y`),
        " is an upper bound of ",
        math(String.raw`S`),
        ".",
      ]),
      paragraph([
        "(b) Assume ",
        math(String.raw`y^2>x`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
y^2>x\ \land\ x>0
&\Longrightarrow y^2>0
&&(\because\ \mathbb{R}\ \text{: transitivity of the order})\\
&\Longrightarrow y>0
&&(\because\ y\ge0\ \text{and injectivity of squaring on positive real numbers})
\end{aligned}`),
      paragraph([
          "Putting ",
          math(String.raw`\delta:=\dfrac{y^2-x}{2y}\in\mathbb{R}_{>0}`),
          ", we have ",
          math(String.raw`\delta>0`),
          " (", ref("real_inverse_of_positive_is_positive"), ", ", ref("real_product_of_positives_is_positive"), ")",
          ". Moreover,",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta
&= \frac{y^2-x}{2y}
&&(\because\ \delta\ \text{as defined})\\
&< \frac{y^2}{2y}
&&(\because\ y^2-x<y^2\ \text{and}\ 2y>0)\\
&= \frac{y}{2}
&&(\because\ y\ne0\ \text{: cancellation})\\
&< y
&&(\because\ y>0)
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`y-\delta\in\mathbb{R}_{>0}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(y-\delta)^2
&= y^2-2y\delta+\delta^2
&&(\because\ \text{distributivity})\\
&\ge y^2-2y\delta
&&(\because\ \delta^2\ge 0)\\
&= y^2-2y\cdot\frac{y^2-x}{2y}
&&(\because\ \delta\ \text{as defined})\\
&= y^2-(y^2-x)
&&(\because\ 2y\ne0\ \text{: cancellation})\\
&= x
&&(\because\ \mathbb{R}\ \text{: associativity of addition and additive inverses})
\end{aligned}`,
      ),
      paragraph([
        "Therefore, if ",
        math(String.raw`s\in S`),
        ", that is, ",
        math(String.raw`s\ge 0,\ s^2\le x`),
        ", then ",
        math(String.raw`s^2\le x\le(y-\delta)^2`),
        "; since ",
        math(String.raw`s\ge 0`),
        " and ",
        math(String.raw`y-\delta>0`),
        ", assuming ",
        math(String.raw`s>y-\delta`),
        " would give ",
        math(String.raw`s^2>(y-\delta)^2`),
        " (monotonicity of multiplication of positive numbers), a contradiction. Hence ",
        math(String.raw`s\le y-\delta`),
        " holds for all ",
        math(String.raw`s\in S`),
        ", and ",
        math(String.raw`y-\delta`),
        " is an upper bound of ",
        math(String.raw`S`),
        ". But ",
        math(String.raw`y-\delta<y=\sup S`),
        ", which contradicts that ",
        math(String.raw`\sup S`),
        " is the least upper bound.",
      ]),
      paragraph([
        "From the above, ",
        math(String.raw`y^2=x`),
        ", and since ",
        math(String.raw`y\in\mathbb{R}_{\ge 0}`),
        ", existence is shown. Together with uniqueness, we obtain the claim.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）の非負実数の平方根の定義（labels: definition_of_sqrt_r_positive）は" +
          "存在と一意性を「証明略」としていたが、これは定義が well-defined であるために" +
          "必要な事実なので、独立した claim として切り出して証明した。" +
          "存在は R の上限性質（完備性）を使い、一意性は" +
          "labels: cosh_sinh_basic_properties の (4) を使う。" +
          "非可算集合 R の完備性へ移行する箇所を proof の冒頭で明示した。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 主張の二乗 y^2 を def_power_of_real_number の冪（m = 2）と明記した（definition_of_sqrt_r_positive と同じ）。証明の中で積 s·s・ε·ε へ開く 2 行の名前だけの根拠「2 乗の定義」を、square_of_real_number_is_product（r → s、r → ε）の参照にした（square_of_real_number_is_product は def_power_of_real_number だけから示され平方根を使わないので循環しない。どちらも文書の並びでは後に来る）。",
      ],
    },
  },
  {
    id: "calc_formulae_001_sqrt_nonnegative_real",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/001_definition_非負実数のsqrt.typ", ordinal: 2 },
    title: { tex: "\\sqrt{\\cdot}" },
    labels: ["definition_of_sqrt_r_positive"],
    lean: ["Ising2D.real_sqrt_nonneg_and_sq"],
    statement: [
      paragraph([
        "We define ",
        math(String.raw`\sqrt{\cdot}^{(\mathbb{R}_{\ge 0})}:\mathbb{R}_{\ge 0}\to\mathbb{R}_{\ge 0}`),
        " as follows.",
      ]),
      displayMath("x\\in\\mathbb{R}_{\\ge 0}"),
      paragraph(["For such an element, there exists exactly one ", math("y\\in\\mathbb{R}_{\\ge 0}"), " such that"]),
      displayMath("y\\ge 0\\land y^2=x"),
      paragraph([
        "holds (",
        ref("sqrt_nonnegative_existence_uniqueness"),
        "). The square ",
        math(String.raw`y^2`),
        " is the power of ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        ").",
      ]),
      paragraph(["Using this ", math("y"), ", we define"]),
      displayMath(String.raw`\sqrt{x}^{(\mathbb{R}_{\ge 0})}:=y`),
      paragraph(["."]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 二乗 y^2 が def_power_of_real_number の冪か積 yy かを定義の中に書いていなかったので、冪（m = 2）と明記した。積の形が要る行は square_of_real_number_is_product を引く。引く def_power_of_real_number は 020_critical_point.ts にあり、文書の並びでは後に来る（square_of_real_number_is_product と同じ扱い。def_power_of_real_number は平方根を使わないので循環しない）。",
      ],
    },
  },
  {
    id: "calc_formulae_003_matrix_decomposition",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/003_theorem_行列の分解.typ", ordinal: 4 },
    title: { text: "Matrix product defined by entries" },
    labels: ["mat_mult"],
    lean: ["Ising2D.matrix_mul_apply_sum", "Ising2D.mulVec_apply_sum", "Ising2D.mul_two_apply", "Ising2D.tensorPow_mul_apply_eq_mat_mult", "Ising2D.matrix_conf_mul_apply_eq_mat_mult", "Ising2D.tensorPow_mul_apply", "Ising2D.matrix_conf_mul_tensorPow_apply_eq_mat_mult", "Ising2D.tensorPow_mul_matrix_conf_apply_eq_mat_mult", "Ising2D.matrix_conf_mul_tensorPow_apply", "Ising2D.tensorPow_mul_matrix_conf_apply", "Ising2D.tensorPow_mulVec_apply_eq_mat_mult", "Ising2D.tensorPow_mulVec_apply"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n,p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`B \in \mathrm{Mat}(n,p,\mathbb{C})`),
        " (",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        " is the set of all matrices with ",
        math(String.raw`m`),
        " rows and ",
        math(String.raw`n`),
        " columns whose entries are complex numbers of ",
        ref("definition_of_cc"),
        ", and ",
        math(String.raw`\mathrm{Mat}(n,\mathbb{C}) := \mathrm{Mat}(n,n,\mathbb{C})`),
        "). We define the product ",
        math(String.raw`AB \in \mathrm{Mat}(m,p,\mathbb{C})`),
        " entrywise by",
      ]),
      displayMath(String.raw`(AB)_{ik} := \sum_{j=1}^{n} A_{ij}\,B_{jk}
\qquad (i \in \{1,\dots,m\},\ k \in \{1,\dots,p\})`),
      paragraph([
        "Here the right-hand side is a finite sum of ",
        math(String.raw`n`),
        " complex numbers (",
        ref("def_finite_sum_of_complex_numbers"),
        "). A column vector ",
        math(String.raw`a \in \mathbb{C}^n`),
        " is regarded as a matrix with ",
        math(String.raw`n`),
        " rows and 1 column, and ",
        math(String.raw`Aa`),
        " is defined by the same formula.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-05: 原文のこのブロックは Typst の行列構成子 mat(...) を使った「行列の分解」で、記号 mat が本文で定義されておらず証明も無かった。一方このラベル mat_mult は本文の20箇所以上から「行列の積の定義」として引かれていた。引用の意味と一致するよう、成分による積の定義そのものをこのラベルの内容とした。原文が述べていた列ごとの作用は次のブロックへ、記法を定義したうえで移した。",
      ],
    },
  },
  {
    id: "calc_formulae_definition_column_matrix",
    kind: "definition",
    title: { text: "A matrix formed from columns" },
    labels: ["def_column_matrix"],
    lean: ["Ising2D.columnMatrix"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`n,p \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`b_1,\dots,b_p \in \mathbb{C}^n`),
        ", define the matrix formed from columns ",
        math(String.raw`\left[\,b_1\ \cdots\ b_p\,\right] \in \mathrm{Mat}(n,p,\mathbb{C})`),
        " by its entries:",
      ]),
      displayMath(String.raw`\bigl(\left[\,b_1\ \cdots\ b_p\,\right]\bigr)_{jk}:=(b_k)_j\qquad(1\le j\le n,\ 1\le k\le p)`),
    ],
  },
  {
    id: "calc_formulae_004_action_on_matrix_pair",
    kind: "theorem",
    origin: { path: "_old/typst/parts/000_計算公式/004_theorem_行列の組みへの作用.typ", ordinal: 5 },
    title: { text: "The matrix product acts column by column" },
    labels: ["mat_columnwise"],
    lean: ["Ising2D.matrix_mul_columns", "Ising2D.mul_columns_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n,p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`b_1,\dots,b_p \in \mathbb{C}^n`),
        ". Use the notation for the matrix formed from columns in ",
        ref("def_column_matrix"),
        ". Then",
      ]),
      displayMath(String.raw`A\left[\,b_1\ \cdots\ b_p\,\right]
= \left[\,Ab_1\ \cdots\ Ab_p\,\right]`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are matrices of the same size, so it suffices to show that all entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(A\left[\,b_1\ \cdots\ b_p\,\right]\right)_{ik}
&=\sum_{j=1}^{n} A_{ij}\,\left(\left[\,b_1\ \cdots\ b_p\,\right]\right)_{jk}
  &&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&=\sum_{j=1}^{n} A_{ij}\,(b_k)_j
  &&\bigl(\because\ \blkref{def_column_matrix}\text{, definition of its entries}\bigr)\\
&=(Ab_k)_i
  &&\bigl(\because\ \text{applying the definition of the matrix product }\blkref{mat_mult}\ \text{to}\ Ab_k\ \text{}\bigr)\\
&=\left(\left[\,Ab_1\ \cdots\ Ab_p\,\right]\right)_{ik}
  &&\bigl(\because\ \blkref{def_column_matrix}\text{, definition of its entries}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-05: 原文は Typst の行列構成子 mat(...) で「mat(Aa,Ab)=A mat(a,b)」と書いていたが、その記号は本文で定義されておらず証明も無かった。列に並べた行列という記法を主張の中で定義し、成分計算の四段で証明した。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_inverse_of_matrix_is_unique",
    kind: "claim",
    title: { text: "A left inverse and a right inverse of a matrix are equal" },
    labels: ["inverse_of_matrix_is_unique"],
    lean: ["Ising2D.inverse_of_matrix_is_unique"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`g, h, k \in \mathrm{Mat}(n,\mathbb{C})`),
        ", let ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " be the identity matrix of ",
        ref("def_identity_matrix"),
        ", and let the product be that of ",
        ref("mat_mult"),
        ". If ",
        math(String.raw`hg = I`),
        " and ",
        math(String.raw`gk = I`),
        ", then ",
        math(String.raw`h = k`),
        ".",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
h &= hI
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr)\\
&= h(gk)
&&\bigl(\because\ gk = I\bigr)\\
&= (hg)k
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= Ik
&&\bigl(\because\ hg = I\bigr)\\
&= k
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 行列の正則と逆行列を定義のブロック def_invertible_matrix で定めるとき、逆行列がただ一つに定まることの根拠として置いた。" +
          "それまでは、主張 conjugation_is_ring_homomorphism の主張の中と、定義 def_ad_X_matrix の (2) の中で、正則の意味をそれぞれ書いていた。数値検証: sagemath/check/inverse_of_matrix_is_unique/。",
      ],
    },
  },
  {
    id: "calc_formulae_definition_invertible_matrix",
    kind: "definition",
    title: { text: "Definition of invertible matrices and the inverse matrix" },
    labels: ["def_invertible_matrix"],
    lean: ["Ising2D.invertibleMatrix", "Ising2D.invertibleMatricesSet", "Ising2D.inverseMatrix", "Ising2D.inverseMatrix_eq", "Ising2D.unitMatrixInvertible", "Ising2D.inverseMatrix_of_unit"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " be the identity matrix of ",
        ref("def_identity_matrix"),
        ", and let the product be that of ",
        ref("mat_mult"),
        ". A matrix ",
        math(String.raw`g \in \mathrm{Mat}(n,\mathbb{C})`),
        " is said to be invertible when",
      ]),
      displayMath(String.raw`gh = I \ \text{ and } \ hg = I`),
      paragraph([
        "holds for some ",
        math(String.raw`h \in \mathrm{Mat}(n,\mathbb{C})`),
        ". For invertible ",
        math("g"),
        ", this ",
        math("h"),
        " is unique by ",
        ref("inverse_of_matrix_is_unique"),
        ". It is called the inverse matrix of ",
        math("g"),
        " and written ",
        math(String.raw`g^{-1}`),
        ". The set of all invertible matrices is written ",
        math(String.raw`(\mathrm{Mat}(n,\mathbb{C}))^\times`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 正則と逆行列の意味は、主張 conjugation_is_ring_homomorphism の主張の中と定義 def_ad_X_matrix の (2) の中にだけ書かれ、" +
          "def_matrix_conjugation・mat_conj などは出どころを引かずに使っていた。ほかのブロックも使う用語なので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "calc_formulae_005_definition_matrix_conjugation",
    kind: "definition",
    title: { text: "Definition of the conjugation map of matrices" },
    labels: ["def_matrix_conjugation"],
    lean: ["Ising2D.Conjugation.Tmatrix", "Ising2D.Conjugation.Tmatrix_eq_T"],
    statement: [
      paragraph([
        "Let ",
        math("n\\in\\mathbb{Z}_{\\geq 1}"),
        ", ",
        math("B\\in\\operatorname{Mat}(n,\\mathbb{C})"),
        ", and let ",
        math("B"),
        " be invertible in the sense of ",
        ref("def_invertible_matrix"),
        ", with inverse matrix ",
        math("B^{-1}"),
        ".",
      ]),
      paragraph([
        "For each element ",
        math("A"),
        " of ",
        math("\\operatorname{Mat}(n,\\mathbb{C})"),
        ", define ",
        math("T_B(A):=BAB^{-1} \\in \\operatorname{Mat}(n,\\mathbb{C})"),
        " (",
        math("BAB^{-1}"),
        " is read as ",
        math("(BA)B^{-1}"),
        "). This determines a map ",
        math("T_B:\\operatorname{Mat}(n,\\mathbb{C})\\to\\operatorname{Mat}(n,\\mathbb{C})"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: ["2026-12-13: 主張 mat_conj の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。"],
    },
  },
  {
    id: "calc_formulae_005_matrix_conjugation",
    kind: "theorem",
    origin: { path: "_old/typst/parts/000_計算公式/005_theorem_行列の共役.typ", ordinal: 6 },
    title: { text: "Conjugation of matrices" },
    labels: ["mat_conj"],
    lean: ["Ising2D.conj_add_matrix", "Ising2D.conj_smul_matrix", "Ising2D.conj_add_tensorPow", "Ising2D.conj_smul_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math("n\\in\\mathbb{Z}_{\\geq 1}"),
        ", ",
        math("A,B\\in\\operatorname{Mat}(n,\\mathbb{C})"),
        ", let ",
        math("B"),
        " be invertible in the sense of ",
        ref("def_invertible_matrix"),
        ", and let ",
        math("T_B"),
        " be the conjugation map of ",
        ref("def_matrix_conjugation"),
        ". Then ",
        math("T_B"),
        " preserves sums and scalar multiples. That is,",
      ]),
      displayMath(String.raw`T_B(A+C)=T_B(A)+T_B(C),\qquad
T_B(\alpha A)=\alpha\,T_B(A)
\qquad (A,C\in\operatorname{Mat}(n,\mathbb{C}),\ \alpha\in\mathbb{C})`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We show separately that sums are preserved and that scalar multiples are preserved. The 4 claims cited by the chains (the 2 on distributivity of the matrix product and the 2 on taking a scalar multiple out of a product) all use this claim's ",
        math("n"),
        " for all of their ",
        math("m, n, p"),
        ".",
      ]),
      paragraph([
        "First, sums are preserved. For ",
        math("A,C\\in\\operatorname{Mat}(n,\\mathbb{C})"),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
T_B(A+C)
&=\bigl(B(A+C)\bigr)B^{-1}
&&(\because\ \blkref{def_matrix_conjugation}\ \text{:}\ T_B\ \text{as defined there})\\
&=(BA+BC)B^{-1}
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&=(BA)B^{-1}+(BC)B^{-1}
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor})\\
&=T_B(A)+T_B(C)
&&(\because\ \blkref{def_matrix_conjugation}\ \text{:}\ T_B\ \text{as defined there, applied at 2 places simultaneously})
\end{aligned}`),
      paragraph([
        "holds. Second, scalar multiples are preserved. For ",
        math("A\\in\\operatorname{Mat}(n,\\mathbb{C})"),
        " and ",
        math("\\alpha\\in\\mathbb{C}"),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
T_B(\alpha A)
&=\bigl(B(\alpha A)\bigr)B^{-1}
&&(\because\ \blkref{def_matrix_conjugation}\ \text{:}\ T_B\ \text{as defined there})\\
&=\bigl(\alpha(BA)\bigr)B^{-1}
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor})\\
&=\alpha\bigl((BA)B^{-1}\bigr)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&=\alpha\,T_B(A)
&&(\because\ \blkref{def_matrix_conjugation}\ \text{:}\ T_B\ \text{as defined there})
\end{aligned}`),
      paragraph([
        "holds. From the above, ",
        math("T_B"),
        " preserves sums and scalar multiples.",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-11-02: 和の鎖の「行列の積の左からの分配則」「右からの分配則」と、スカラー倍の鎖の「スカラー倍と行列の積の交換」2 か所の名前だけの根拠を、" +
          "mat_mult_distributes_over_sum_in_right_factor・mat_mult_distributes_over_sum_in_left_factor・scalar_multiple_factors_out_of_right_factor・scalar_multiple_factors_out_of_left_factor へのラベル参照にした。" +
          "BAB^{-1} を (BA)B^{-1} と読むことと n ∈ ℤ_{≥1} を主張に書き、鎖の積に括弧を全て書いた。主張の中身は変えていない。" +
          "有限和を保つことは、別の主張 matrix_conjugation_preserves_finite_sum として足した。" +
          "Lean の対応は Ising2D.conj_add_matrix・Ising2D.conj_smul_matrix（同じ行の calc）。数値検証: sagemath/check/122_mat_conj/check_02_chains.sage。",
        "原文（Typst）の証明は等号でつなげてはあったが、各行の根拠が書かれておらず、" +
          "スカラー倍の側では B(αA)B^{-1} = α(BAB^{-1}) が 1 行に詰められていた" +
          "（スカラー倍と行列の積の交換を 2 度使っている）。" +
          "行末の (∵ …) を付け、詰まっていた行を 2 段へ分けた。ステップは減らしていない。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_matrix_conjugation_preserves_finite_sum",
    kind: "claim",
    title: { text: "Matrix conjugation preserves finite sums" },
    labels: ["matrix_conjugation_preserves_finite_sum"],
    lean: ["Ising2D.conj_finite_sum_of_matrices", "Ising2D.conj_finite_sum_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n, r \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`B \in \operatorname{Mat}(n,\mathbb{C})`),
        " be invertible in the sense of ",
        ref("def_invertible_matrix"),
        ", and let ",
        math(String.raw`T_B`),
        " be the conjugation map of ",
        ref("def_matrix_conjugation"),
        ". For ",
        math(String.raw`X_1,\dots,X_r \in \operatorname{Mat}(n,\mathbb{C})`),
        ", the finite sum is that of ",
        ref("def_finite_sum_of_matrices"),
        ". Then",
      ]),
      displayMath(String.raw`T_B\Bigl(\sum_{j=1}^{r} X_j\Bigr) = \sum_{j=1}^{r} T_B(X_j)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We prove this by induction on ", math("r"), ". For ", math("r = 1"), ","]),
      displayMath(String.raw`\begin{aligned}
T_B\Bigl(\sum_{j=1}^{1} X_j\Bigr)
&= T_B(X_1)
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)\\
&= \sum_{j=1}^{1} T_B(X_j)
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ \text{(term }T_B(X_j)\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming the claim for ",
        math("r"),
        ", for ",
        math(String.raw`X_1,\dots,X_{r+1} \in \operatorname{Mat}(n,\mathbb{C})`),
        " we have",
      ]),
      displayMath(String.raw`\begin{aligned}
T_B\Bigl(\sum_{j=1}^{r+1} X_j\Bigr)
&= T_B\Bigl(\Bigl(\sum_{j=1}^{r} X_j\Bigr) + X_{r+1}\Bigr)
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)\\
&= T_B\Bigl(\sum_{j=1}^{r} X_j\Bigr) + T_B(X_{r+1})
&&\bigl(\because\ \blkref{mat_conj}\ \text{preserves sums}\bigr)\\
&= \Bigl(\sum_{j=1}^{r} T_B(X_j)\Bigr) + T_B(X_{r+1})
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \sum_{j=1}^{r+1} T_B(X_j)
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ \text{(term }T_B(X_j)\text{)}\bigr)
\end{aligned}`),
      paragraph(["This completes the induction."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。sign_flip_conjugation Step 3 の「共役の ℂ 線型性」を H_1^{(+)}・H_2 の有限和へ適用する段を引けるよう足した。" +
          "Lean の対応は Ising2D.conj_finite_sum_of_matrices（同じ帰納法の calc）。数値検証: sagemath/check/matrix_conjugation_preserves_finite_sum/。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_matrix_conjugation_preserves_negation",
    kind: "claim",
    title: { text: "Matrix conjugation preserves negation" },
    labels: ["matrix_conjugation_preserves_negation"],
    lean: ["Ising2D.conj_neg_matrix"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`B \in \operatorname{Mat}(n,\mathbb{C})`),
        " be invertible in the sense of ",
        ref("def_invertible_matrix"),
        ", and let ",
        math(String.raw`T_B`),
        " be the conjugation map of ",
        ref("def_matrix_conjugation"),
        ". For ",
        math(String.raw`W \in \operatorname{Mat}(n,\mathbb{C})`),
        ", negation is that of ",
        ref("def_matrix_negation"),
        ". Then",
      ]),
      displayMath(String.raw`T_B(-W) = -\,T_B(W)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "The 2 claims cited by the chain (the 2 claims that move a negation out of a product) are both used with all of their ",
        math("m, n, p"),
        " taken to be the ",
        math("n"),
        " of this claim.",
      ]),
      displayMath(String.raw`\begin{aligned}
T_B(-W)
&=\bigl(B(-W)\bigr)B^{-1}
&&(\because\ \blkref{def_matrix_conjugation}\ \text{, the definition of}\ T_B\ \text{})\\
&=\bigl(-(BW)\bigr)B^{-1}
&&(\because\ \blkref{negation_factors_out_of_right_factor})\\
&=-\bigl((BW)B^{-1}\bigr)
&&(\because\ \blkref{negation_factors_out_of_left_factor})\\
&=-\,T_B(W)
&&(\because\ \blkref{def_matrix_conjugation}\ \text{, the definition of}\ T_B\ \text{})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。sign_flip_conjugation Step 3 の H_1^{(+)} の鎖で、差の項 Y_{M_col}Z_1 の共役を扱う段（matrix_conjugation_preserves_difference）に要るので足した。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_matrix_conjugation_preserves_difference",
    kind: "claim",
    title: { text: "Matrix conjugation preserves differences" },
    labels: ["matrix_conjugation_preserves_difference"],
    lean: ["Ising2D.conj_sub_matrix", "Ising2D.conj_sub_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`B \in \operatorname{Mat}(n,\mathbb{C})`),
        " be invertible in the sense of ",
        ref("def_invertible_matrix"),
        ", and let ",
        math(String.raw`T_B`),
        " be the conjugation map of ",
        ref("def_matrix_conjugation"),
        ". For ",
        math(String.raw`X, W \in \operatorname{Mat}(n,\mathbb{C})`),
        ", the difference is that of ",
        ref("def_matrix_difference"),
        ". Then",
      ]),
      displayMath(String.raw`T_B(X - W) = T_B(X) - T_B(W)`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
T_B(X - W)
&= T_B\bigl(X + (-W)\bigr)
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (A \to X,\ B \to W)\bigr)\\
&= T_B(X) + T_B(-W)
&&\bigl(\because\ \blkref{mat_conj}\ \text{preserves sums}\ (A \to X,\ C \to -W)\bigr)\\
&= T_B(X) + \bigl(-\,T_B(W)\bigr)
&&\bigl(\because\ \blkref{matrix_conjugation_preserves_negation}\bigr)\\
&= T_B(X) - T_B(W)
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (A \to T_B(X),\ B \to T_B(W))\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。sign_flip_conjugation Step 3 の H_1^{(+)} = Σ_{m=1}^{M_col−1} Y_mZ_{m+1} − Y_{M_col}Z_1 の共役を、和の項と差の項に割る段を引けるよう足した。",
      ],
    },
  },
  {
    id: "calc_formulae_006_definition_of_cc",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/006_definition_CCの定義.typ", ordinal: 7 },
    title: { tex: "\\mathbb{C}\\text{}" },
    labels: ["definition_of_cc"],
    lean: ["Ising2D.complex_mk_eq_mk_iff", "Ising2D.complex_mk_add_mk", "Ising2D.complex_mk_mul_mk"],
    statement: [
      paragraph(["We use the underlying set of real numbers and the operations of ", ref("set_and_algebra_notation"), "."]),
      paragraph(["Let ", math(String.raw`\mathbf{C}:=\mathbf{R}^2`), " be the underlying set of complex numbers, and write ", math(String.raw`\mathbb C`), " for the structure obtained by equipping it with the following operations."]),
      paragraph(["Sum (entrywise)"]),
      displayMath(String.raw`+_{\mathbb C}:\mathbf C\times\mathbf C\to\mathbf C,\qquad(a,b)+_{\mathbb C}(c,d):=(a+_{\mathbb R}c,\ b+_{\mathbb R}d)`),
      paragraph(["Product"]),
      displayMath(String.raw`\cdot_{\mathbb C}:\mathbf C\times\mathbf C\to\mathbf C,\qquad(a,b)\cdot_{\mathbb C}(c,d):=(a\cdot_{\mathbb R}c-b\cdot_{\mathbb R}d,\ a\cdot_{\mathbb R}d+b\cdot_{\mathbb R}c)`),
      paragraph([
        "These 2 operations are the only structure on ",
        math("\\mathbb{C}"),
        " that this paper needs. The sum is needed for the series of the exponential function (",
        ref("matrix_exp_series_converges"),
        ") and for the triangle inequality of the absolute value (",
        ref("abs_basic_properties"),
        ").",
      ]),
    ],
  },
  {
    id: "calc_formulae_definition_imaginary_unit",
    kind: "definition",
    title: { tex: String.raw`\text{Imaginary unit}` },
    labels: ["def_imaginary_unit"],
    lean: ["Ising2D.complex_I_eq_mk"],
    statement: [
      paragraph([
        "Using the zero element ",
        math(String.raw`0_{\mathbb{R}}`),
        " and the identity element ",
        math(String.raw`1_{\mathbb{R}}`),
        " of the real numbers of ",
        ref("set_and_algebra_notation"),
        ", we call the element of ",
        ref("definition_of_cc"),
      ]),
      displayMath(String.raw`i := (0_{\mathbb{R}}, 1_{\mathbb{R}}) \in \mathbb{C}`),
      paragraph(["the imaginary unit."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-10（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。虚数単位を定めるブロックが計算公式の章に無く、antiperiodic_exp_sum ほかの主張の前置きが各自で i := (0,1) を置き、conjugate_transpose_of_pauli_y などの前の章の証明が後ろの章の antiperiodic_exp_sum の前置きを根拠に引いていたので足した。",
      ],
    },
  },
  {
    id: "calc_formulae_007_inclusion_rr_to_cc",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/007_definition_RRからCCへの包含写像.typ", ordinal: 8 },
    title: { tex: "\\mathbb{R}\\to\\mathbb{C}\\text{: the inclusion map}" },
    labels: ["inclusion_rr_to_cc"],
    lean: ["Ising2D.complex_ofReal_eq_mk", "Ising2D.complex_zero_eq_ofReal_zero", "Ising2D.complex_one_eq_ofReal_one", "Ising2D.complex_two_eq_ofReal_two"],
    statement: [
      paragraph(["Define ", math("\\iota_{\\mathbb{R}\\to\\mathbb{C}}:\\mathbb{R}\\to\\mathbb{C}"), " by"]),
      displayMath("\\iota_{\\mathbb{R}\\to\\mathbb{C}}(x):=(x,0)"),
      paragraph([". We call this the inclusion map from ", math("\\mathbb{R}"), " to ", math("\\mathbb{C}"), "."]),
      paragraph(["As a shorthand, for ", math("r\\in\\mathbb{R}"), " we write"]),
      displayMath("r_{\\mathbb{C}}:=\\iota_{\\mathbb{R}\\to\\mathbb{C}}(r)"),
      paragraph(["."]),
    ],
  },
  {
    id: "calc_formulae_claim_inclusion_rr_to_cc_is_injective",
    kind: "claim",
    title: { tex: String.raw`\iota_{\mathbb{R}\to\mathbb{C}}\ \text{is injective}` },
    labels: ["inclusion_rr_to_cc_is_injective"],
    lean: ["Ising2D.inclusion_rr_to_cc_is_injective"],
    statement: [
      paragraph([
        "If ",
        math(String.raw`a, b \in \mathbb{R}`),
        " satisfy ",
        math(String.raw`a_{\mathbb{C}} = b_{\mathbb{C}}`),
        ", then ",
        math(String.raw`a = b`),
        ". Here ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(a, 0)
&= a_{\mathbb{C}}
  &&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ (x \to a)\bigr)\\
&= b_{\mathbb{C}}
  &&\bigl(\because\ \text{assumption}\bigr)\\
&= (b, 0)
  &&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ (x \to b)\bigr)
\end{aligned}`),
      paragraph([
        "Two elements of ",
        math(String.raw`\mathbf{C} = \mathbf{R}^2`),
        " (",
        ref("definition_of_cc"),
        ") are equal exactly when their first entries are equal and their second entries are equal, so comparing the first entries gives ",
        math(String.raw`a = b`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。成分がすべて実数の複素行列から実数の行列を定める def_real_matrix_of_real_entry_matrix が、各成分の実数がただ一つに決まることに使うので足した（ε の固有値 +1 の固有空間の上限の章の証明は、同じ事実を「(·)_ℂ の単射性」と呼んで証明の中で示している）。",
      ],
    },
  },
  {
    id: "calc_formulae_definition_inclusion_zz_to_rr",
    kind: "definition",
    title: { tex: String.raw`\mathbb{Z}\to\mathbb{R}\text{: the inclusion map}` },
    labels: ["inclusion_zz_to_rr"],
    lean: ["Ising2D.inclusionZZtoRR", "Ising2D.inclusionZZtoRRNonneg", "Ising2D.inclusionZZtoRR_eq_intCast", "Ising2D.inclusion_zz_to_rr_zero", "Ising2D.inclusion_zz_to_rr_succ", "Ising2D.inclusion_zz_to_rr_neg", "Ising2D.inclusion_zz_to_rr_zero_intCast", "Ising2D.inclusion_zz_to_rr_succ_intCast"],
    statement: [
      paragraph([
        ref("set_and_algebra_notation"),
        " sets up ",
        math(String.raw`\mathbb{Z}`),
        " and ",
        math(String.raw`\mathbb{R}`),
        " as structures on separate underlying sets. Define the map ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}:\mathbb{Z}\to\mathbb{R}`),
        " as follows. For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        ", define it by induction on ",
        math(String.raw`n`),
        " by",
      ]),
      displayMath(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}}) := 0_{\mathbb{R}},
\qquad
\iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}}) := \iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}`),
      paragraph([
        "(each element of ",
        math(String.raw`\mathbb{Z}_{\geq 0}`),
        " is exactly one of the following: it is ",
        math(String.raw`0_{\mathbb{Z}}`),
        ", or it can be written as ",
        math(String.raw`n +_{\mathbb{Z}} 1_{\mathbb{Z}}`),
        " for a unique ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        "). For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", define",
      ]),
      displayMath(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(-n) := -\iota_{\mathbb{Z}\to\mathbb{R}}(n)`),
      paragraph([
        "(the ",
        math(String.raw`-`),
        " on the right-hand side is the negation of ",
        math(String.raw`\mathbb{R}`),
        "). Each element of ",
        math(String.raw`\mathbb{Z}`),
        " is exactly one of the following: an element of ",
        math(String.raw`\mathbb{Z}_{\geq 0}`),
        ", or ",
        math(String.raw`-n`),
        " for some ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " (in the latter case ",
        math(String.raw`n`),
        " is unique); hence a unique value is assigned to each element. We call this the inclusion map from ",
        math(String.raw`\mathbb{Z}`),
        " to ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。trace_power_upper_bound の最後の鎖が、行列の大きさ d := 2^{M_col} ∈ ℤ と ℝ の冪 2^{M_col} を「d := 2^{M_col}」の一行で等号で結び、同じ記号を ℤ と ℝ の元に使い回していた（証明の書き方の「同一視をしない」）。ℤ の元を ℝ の計算に入れる写像に名前を付けるために足した。負の元の節 ι(-n) := -ι(n) はこの時点では使われないが、limit_of_log_Z_in_N_row がアルキメデス性で取る N_0 ∈ ℤ（比べる時点では正と分かっていない）を ℝ の元と比べるのに使うので、ℤ 全体で定める。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_inclusion_zz_to_rr_of_one",
    kind: "claim",
    title: { tex: String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(1_{\mathbb{Z}}) = 1_{\mathbb{R}}` },
    labels: ["inclusion_zz_to_rr_of_one"],
    lean: ["Ising2D.inclusion_zz_to_rr_of_one", "Ising2D.inclusion_zz_to_rr_of_one_intCast"],
    statement: [
      paragraph([
        "For the ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " of ",
        ref("inclusion_zz_to_rr"),
        ", we have ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(1_{\mathbb{Z}}) = 1_{\mathbb{R}}`),
        ".",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(1_{\mathbb{Z}})
&= \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}} +_{\mathbb{Z}} 1_{\mathbb{Z}})
  &&\bigl(\because\ 0_{\mathbb{Z}}\ \text{is the additive identity of}\ \mathbb{Z}\ \text{}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}}) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}}) := \iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}\ (n \to 0_{\mathbb{Z}})\bigr)\\
&= 0_{\mathbb{R}} +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}}) := 0_{\mathbb{R}}\bigr)\\
&= 1_{\mathbb{R}}
  &&\bigl(\because\ 0_{\mathbb{R}}\ \text{is the additive identity of}\ \mathbb{R}\ \text{}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07: 原文（Typst）に対応ブロックは無い。finite_sum_of_constant_real_number と inclusion_zz_to_rr_of_power_of_two の帰納法の出発点で使うので足した。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_inclusion_zz_to_rr_preserves_sum_of_nonnegatives",
    kind: "claim",
    title: { tex: String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(a+b) = \iota_{\mathbb{Z}\to\mathbb{R}}(a)+\iota_{\mathbb{Z}\to\mathbb{R}}(b)\quad(a, b \geq 0)` },
    labels: ["inclusion_zz_to_rr_preserves_sum_of_nonnegatives"],
    lean: ["Ising2D.inclusion_zz_to_rr_preserves_sum_of_nonnegatives", "Ising2D.inclusion_zz_to_rr_preserves_sum_of_nonnegatives_intCast", "Ising2D.inclusion_zz_to_rr_preserves_sum_of_nonnegatives_of_nonneg"],
    statement: [
      paragraph([
        "For the ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " of ",
        ref("inclusion_zz_to_rr"),
        ", if ",
        math(String.raw`a, b \in \mathbb{Z}_{\geq 0}`),
        ", then",
      ]),
      displayMath(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(a +_{\mathbb{Z}} b) = \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Fix ",
        math(String.raw`a \in \mathbb{Z}_{\geq 0}`),
        " and proceed by induction on ",
        math(String.raw`b`),
        ". For ",
        math(String.raw`b = 0_{\mathbb{Z}}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(a +_{\mathbb{Z}} 0_{\mathbb{Z}})
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a)
  &&\bigl(\because\ 0_{\mathbb{Z}}\ \text{is the additive identity of}\ \mathbb{Z}\ \text{}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} 0_{\mathbb{R}}
  &&\bigl(\because\ 0_{\mathbb{R}}\ \text{is the additive identity of}\ \mathbb{R}\ \text{}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}})
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}}) := 0_{\mathbb{R}}\ \text{read from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming the claim for ",
        math(String.raw`b \in \mathbb{Z}_{\geq 0}`),
        ", since ",
        math(String.raw`a +_{\mathbb{Z}} b \in \mathbb{Z}_{\geq 0}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a +_{\mathbb{Z}} (b +_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr)
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl((a +_{\mathbb{Z}} b) +_{\mathbb{Z}} 1_{\mathbb{Z}}\bigr)
  &&\bigl(\because\ \mathbb{Z}\ \text{: associativity of addition}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a +_{\mathbb{Z}} b) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}}) := \iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}\ (n \to a +_{\mathbb{Z}} b)\bigr)\\
&= \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b)\bigr) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(b) +_{\mathbb{R}} 1_{\mathbb{R}}\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b +_{\mathbb{Z}} 1_{\mathbb{Z}})
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}}) := \iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}\ (n \to b)\ \text{read from right to left}\bigr)
\end{aligned}`),
      paragraph(["so the claim also holds for ", math(String.raw`b +_{\mathbb{Z}} 1_{\mathbb{Z}}`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07: 原文（Typst）に対応ブロックは無い。inclusion_zz_to_rr_of_power_of_two の帰納法の段で ι(2^M + 2^M) を分けるのに使うので足した。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_inclusion_zz_to_rr_of_successor",
    kind: "claim",
    title: { tex: String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(n+1) = \iota_{\mathbb{Z}\to\mathbb{R}}(n)+1\quad(n \in \mathbb{Z})` },
    labels: ["inclusion_zz_to_rr_of_successor"],
    lean: ["Ising2D.inclusion_zz_to_rr_of_successor"],
    statement: [
      paragraph([
        "For the ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " of ",
        ref("inclusion_zz_to_rr"),
        ", if ",
        math(String.raw`n \in \mathbb{Z}`),
        ", then",
      ]),
      displayMath(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}}) = \iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}`),
      paragraph([
        "holds (",
        ref("inclusion_zz_to_rr"),
        " defines this equation only for ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "As in ",
        ref("inclusion_zz_to_rr"),
        ", each element of ",
        math(String.raw`\mathbb{Z}`),
        " is exactly one of the following: an element of ",
        math(String.raw`\mathbb{Z}_{\geq 0}`),
        ", or ",
        math(String.raw`-m`),
        " for some ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ". An element ",
        math(String.raw`m`),
        " of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        " is exactly one of the following: ",
        math(String.raw`1_{\mathbb{Z}}`),
        ", or ",
        math(String.raw`p +_{\mathbb{Z}} 1_{\mathbb{Z}}`),
        " for some ",
        math(String.raw`p \in \mathbb{Z}_{\geq 1}`),
        ". We therefore split into the 3 cases ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        ", ",
        math(String.raw`n = -1_{\mathbb{Z}}`),
        ", and ",
        math(String.raw`n = -(p +_{\mathbb{Z}} 1_{\mathbb{Z}})`),
        " (",
        math(String.raw`p \in \mathbb{Z}_{\geq 1}`),
        "). For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}})
&= \iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}}) := \iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}\bigr)
\end{aligned}`),
      paragraph(["holds. For ", math(String.raw`n = -1_{\mathbb{Z}}`), ","]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}\bigl((-1_{\mathbb{Z}}) +_{\mathbb{Z}} 1_{\mathbb{Z}}\bigr)
&= \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}})
  &&\bigl(\because\ \mathbb{Z}\ \text{: additive inverse}\ (-1_{\mathbb{Z}}) +_{\mathbb{Z}} 1_{\mathbb{Z}} = 0_{\mathbb{Z}}\bigr)\\
&= 0_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}}) := 0_{\mathbb{R}}\bigr)\\
&= (-1_{\mathbb{R}}) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \mathbb{R}\ \text{: additive inverse}\ (-1_{\mathbb{R}}) +_{\mathbb{R}} 1_{\mathbb{R}} = 0_{\mathbb{R}}\ \text{read from right to left}\bigr)\\
&= \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(1_{\mathbb{Z}})\bigr) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_one}\ \text{read from right to left}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(-1_{\mathbb{Z}}) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(-n) := -\iota_{\mathbb{Z}\to\mathbb{R}}(n)\ (n \to 1_{\mathbb{Z}})\ \text{read from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "holds. For ",
        math(String.raw`n = -(p +_{\mathbb{Z}} 1_{\mathbb{Z}})`),
        " (",
        math(String.raw`p \in \mathbb{Z}_{\geq 1}`),
        "), since ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        " and ",
        math(String.raw`p +_{\mathbb{Z}} 1_{\mathbb{Z}} \in \mathbb{Z}_{\geq 1}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}\bigl(-(p +_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{Z}} 1_{\mathbb{Z}}\bigr)
&= \iota_{\mathbb{Z}\to\mathbb{R}}(-p)
  &&\bigl(\because\ \mathbb{Z}\ \text{: arithmetic operations}\ -(p +_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{Z}} 1_{\mathbb{Z}} = -p\bigr)\\
&= -\iota_{\mathbb{Z}\to\mathbb{R}}(p)
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(-n) := -\iota_{\mathbb{Z}\to\mathbb{R}}(n)\ (n \to p)\bigr)\\
&= \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(p)\bigr) +_{\mathbb{R}} 0_{\mathbb{R}}
  &&\bigl(\because\ 0_{\mathbb{R}}\ \text{is the additive identity of}\ \mathbb{R}\ \text{}\bigr)\\
&= \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(p)\bigr) +_{\mathbb{R}} \bigl((-1_{\mathbb{R}}) +_{\mathbb{R}} 1_{\mathbb{R}}\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: additive inverse}\ (-1_{\mathbb{R}}) +_{\mathbb{R}} 1_{\mathbb{R}} = 0_{\mathbb{R}}\ \text{read from right to left}\bigr)\\
&= \Bigl(\bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(p)\bigr) +_{\mathbb{R}} (-1_{\mathbb{R}})\Bigr) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition, read from right to left}\bigr)\\
&= -\bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(p) +_{\mathbb{R}} 1_{\mathbb{R}}\bigr) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{real_negation_of_sum_is_sum_of_negations}\ (x \to \iota_{\mathbb{Z}\to\mathbb{R}}(p),\ y \to 1_{\mathbb{R}})\ \text{read from right to left}\bigr)\\
&= -\iota_{\mathbb{Z}\to\mathbb{R}}(p +_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}}) := \iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}\ (n \to p)\ \text{read from right to left}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(-(p +_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(-n) := -\iota_{\mathbb{Z}\to\mathbb{R}}(n)\ (n \to p +_{\mathbb{Z}} 1_{\mathbb{Z}})\ \text{read from right to left}\bigr)
\end{aligned}`),
      paragraph(["This covers all cases."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-20（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w49b2)）: 原文（Typst）に対応ブロックは無い。inclusion_zz_to_rr は ι(n + 1) := ι(n) + 1 を n ∈ ℤ_{≥0} についてだけ定めるので、ℤ 全体で和を保つ主張 inclusion_zz_to_rr_preserves_sum の帰納法の段で引けるよう、ℤ 全体の場合を示す主張として足した。Lean の具体版は Ising2D.inclusion_zz_to_rr_of_successor、必要十分版は Ising2D.NecSuf.int_cast_succ'。数値検証: sagemath/check/inclusion_zz_to_rr_of_successor/。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_inclusion_zz_to_rr_preserves_sum",
    kind: "claim",
    title: { tex: String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(a+b) = \iota_{\mathbb{Z}\to\mathbb{R}}(a)+\iota_{\mathbb{Z}\to\mathbb{R}}(b)\quad(a, b \in \mathbb{Z})` },
    labels: ["inclusion_zz_to_rr_preserves_sum"],
    lean: ["Ising2D.inclusion_zz_to_rr_preserves_sum"],
    statement: [
      paragraph([
        "For the ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " of ",
        ref("inclusion_zz_to_rr"),
        ", if ",
        math(String.raw`a, b \in \mathbb{Z}`),
        ", then",
      ]),
      displayMath(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(a +_{\mathbb{Z}} b) = \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Fix ",
        math(String.raw`a \in \mathbb{Z}`),
        ". Each element of ",
        math(String.raw`\mathbb{Z}`),
        " is an element of ",
        math(String.raw`\mathbb{Z}_{\geq 0}`),
        " or of ",
        math(String.raw`\mathbb{Z}_{\leq 0}`),
        "; an element of ",
        math(String.raw`\mathbb{Z}_{\geq 0}`),
        " is obtained from ",
        math(String.raw`0_{\mathbb{Z}}`),
        " by adding ",
        math(String.raw`1_{\mathbb{Z}}`),
        " finitely many times, and an element of ",
        math(String.raw`\mathbb{Z}_{\leq 0}`),
        " is obtained from ",
        math(String.raw`0_{\mathbb{Z}}`),
        " by subtracting ",
        math(String.raw`1_{\mathbb{Z}}`),
        " finitely many times. We therefore prove the claim for ",
        math(String.raw`b = 0_{\mathbb{Z}}`),
        ", and show that if it holds for ",
        math(String.raw`b`),
        ", then it holds for ",
        math(String.raw`b +_{\mathbb{Z}} 1_{\mathbb{Z}}`),
        " when ",
        math(String.raw`b \in \mathbb{Z}_{\geq 0}`),
        " and for ",
        math(String.raw`b -_{\mathbb{Z}} 1_{\mathbb{Z}}`),
        " when ",
        math(String.raw`b \in \mathbb{Z}_{\leq 0}`),
        ". For ",
        math(String.raw`b = 0_{\mathbb{Z}}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(a +_{\mathbb{Z}} 0_{\mathbb{Z}})
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a)
  &&\bigl(\because\ 0_{\mathbb{Z}}\ \text{is the additive identity of}\ \mathbb{Z}\ \text{}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} 0_{\mathbb{R}}
  &&\bigl(\because\ 0_{\mathbb{R}}\ \text{is the additive identity of}\ \mathbb{R}\ \text{}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}})
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}}) := 0_{\mathbb{R}}\ \text{read from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming the claim for ",
        math(String.raw`b \in \mathbb{Z}_{\geq 0}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a +_{\mathbb{Z}} (b +_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr)
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl((a +_{\mathbb{Z}} b) +_{\mathbb{Z}} 1_{\mathbb{Z}}\bigr)
  &&\bigl(\because\ \mathbb{Z}\ \text{: associativity of addition}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a +_{\mathbb{Z}} b) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_successor}\ (n \to a +_{\mathbb{Z}} b)\bigr)\\
&= \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b)\bigr) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(b) +_{\mathbb{R}} 1_{\mathbb{R}}\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b +_{\mathbb{Z}} 1_{\mathbb{Z}})
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_successor}\ (n \to b)\ \text{read from right to left}\bigr)
\end{aligned}`),
      paragraph([
        ", and assuming the claim for ",
        math(String.raw`b \in \mathbb{Z}_{\leq 0}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a +_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr)
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a +_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr) +_{\mathbb{R}} 0_{\mathbb{R}}
  &&\bigl(\because\ 0_{\mathbb{R}}\ \text{is the additive identity of}\ \mathbb{R}\ \text{}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a +_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr) +_{\mathbb{R}} \bigl(1_{\mathbb{R}} +_{\mathbb{R}} (-1_{\mathbb{R}})\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: additive inverse}\ 1_{\mathbb{R}} +_{\mathbb{R}} (-1_{\mathbb{R}}) = 0_{\mathbb{R}}\ \text{read from right to left}\bigr)\\
&= \Bigl(\iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a +_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr) +_{\mathbb{R}} 1_{\mathbb{R}}\Bigr) +_{\mathbb{R}} (-1_{\mathbb{R}})
  &&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition, read from right to left}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\Bigl(\bigl(a +_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr) +_{\mathbb{Z}} 1_{\mathbb{Z}}\Bigr) +_{\mathbb{R}} (-1_{\mathbb{R}})
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_successor}\ (n \to a +_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}}))\ \text{read from right to left}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a +_{\mathbb{Z}} b) +_{\mathbb{R}} (-1_{\mathbb{R}})
  &&\bigl(\because\ \mathbb{Z}\ \text{: arithmetic operations}\ \bigl(a +_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr) +_{\mathbb{Z}} 1_{\mathbb{Z}} = a +_{\mathbb{Z}} b\bigr)\\
&= \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b)\bigr) +_{\mathbb{R}} (-1_{\mathbb{R}})
  &&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(b) +_{\mathbb{R}} (-1_{\mathbb{R}})\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \Bigl(\iota_{\mathbb{Z}\to\mathbb{R}}\bigl((b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{Z}} 1_{\mathbb{Z}}\bigr) +_{\mathbb{R}} (-1_{\mathbb{R}})\Bigr)
  &&\bigl(\because\ \mathbb{Z}\ \text{: arithmetic operations}\ b = (b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{Z}} 1_{\mathbb{Z}}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \Bigl(\bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{R}} 1_{\mathbb{R}}\bigr) +_{\mathbb{R}} (-1_{\mathbb{R}})\Bigr)
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_successor}\ (n \to b -_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \Bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{R}} \bigl(1_{\mathbb{R}} +_{\mathbb{R}} (-1_{\mathbb{R}})\bigr)\Bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{R}} 0_{\mathbb{R}}\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: additive inverse}\ 1_{\mathbb{R}} +_{\mathbb{R}} (-1_{\mathbb{R}}) = 0_{\mathbb{R}}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b -_{\mathbb{Z}} 1_{\mathbb{Z}})
  &&\bigl(\because\ 0_{\mathbb{R}}\ \text{is the additive identity of}\ \mathbb{R}\ \text{}\bigr)
\end{aligned}`),
      paragraph(["This completes the proof."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-20（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w49b2)）: 原文（Typst）に対応ブロックは無い。periodicity_of_check_fermi の準備の第二と (2) の θ̃_{μ+kM_col} の鎖、half_integer_phase_periodicity の準備の鎖が、符号の決まっていない ℤ の元の和について「ι_{ℤ→ℝ} は和を保つ」を名前だけで使っていた（inclusion_zz_to_rr_preserves_sum_of_nonnegatives は a, b ∈ ℤ_{≥0} だけ）ので、ℤ 全体の主張として足した。Lean の具体版は Ising2D.inclusion_zz_to_rr_preserves_sum、必要十分版は Ising2D.NecSuf.int_cast_add'。数値検証: sagemath/check/inclusion_zz_to_rr_preserves_sum/。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_inclusion_zz_to_rr_preserves_product",
    kind: "claim",
    title: { tex: String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(ab) = \iota_{\mathbb{Z}\to\mathbb{R}}(a)\,\iota_{\mathbb{Z}\to\mathbb{R}}(b)\quad(a, b \in \mathbb{Z})` },
    labels: ["inclusion_zz_to_rr_preserves_product"],
    lean: ["Ising2D.inclusion_zz_to_rr_preserves_product"],
    statement: [
      paragraph([
        "For the ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " of ",
        ref("inclusion_zz_to_rr"),
        ", if ",
        math(String.raw`a, b \in \mathbb{Z}`),
        ", then",
      ]),
      displayMath(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(a \cdot_{\mathbb{Z}} b) = \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Fix ",
        math(String.raw`a \in \mathbb{Z}`),
        ". We prove the claim for ",
        math(String.raw`b = 0_{\mathbb{Z}}`),
        ", and show that if it holds for ",
        math(String.raw`b`),
        ", then it holds for ",
        math(String.raw`b +_{\mathbb{Z}} 1_{\mathbb{Z}}`),
        " when ",
        math(String.raw`b \in \mathbb{Z}_{\geq 0}`),
        " and for ",
        math(String.raw`b -_{\mathbb{Z}} 1_{\mathbb{Z}}`),
        " when ",
        math(String.raw`b \in \mathbb{Z}_{\leq 0}`),
        " (an element of ",
        math(String.raw`\mathbb{Z}_{\geq 0}`),
        " is obtained from ",
        math(String.raw`0_{\mathbb{Z}}`),
        " by adding ",
        math(String.raw`1_{\mathbb{Z}}`),
        " finitely many times, and an element of ",
        math(String.raw`\mathbb{Z}_{\leq 0}`),
        " is obtained from ",
        math(String.raw`0_{\mathbb{Z}}`),
        " by subtracting ",
        math(String.raw`1_{\mathbb{Z}}`),
        " finitely many times). For ",
        math(String.raw`b = 0_{\mathbb{Z}}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(a \cdot_{\mathbb{Z}} 0_{\mathbb{Z}})
&= \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}})
  &&\bigl(\because\ \mathbb{Z}\ \text{:}\ a \cdot_{\mathbb{Z}} 0_{\mathbb{Z}} = 0_{\mathbb{Z}}\bigr)\\
&= 0_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}}) := 0_{\mathbb{R}}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} 0_{\mathbb{R}}
  &&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to \iota_{\mathbb{Z}\to\mathbb{R}}(a))\ \text{read from right to left}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}})
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}}) := 0_{\mathbb{R}}\ \text{read from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming the claim for ",
        math(String.raw`b \in \mathbb{Z}_{\geq 0}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a \cdot_{\mathbb{Z}} (b +_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr)
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a \cdot_{\mathbb{Z}} b +_{\mathbb{Z}} a \cdot_{\mathbb{Z}} 1_{\mathbb{Z}}\bigr)
  &&\bigl(\because\ \mathbb{Z}\ \text{: distributivity}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a \cdot_{\mathbb{Z}} b +_{\mathbb{Z}} a\bigr)
  &&\bigl(\because\ 1_{\mathbb{Z}}\ \text{is the multiplicative identity of}\ \mathbb{Z}\ \text{}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a \cdot_{\mathbb{Z}} b) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(a)
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_sum}\ (a \to a \cdot_{\mathbb{Z}} b,\ b \to a)\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(a)
  &&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ 1_{\mathbb{R}}\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(b) +_{\mathbb{R}} 1_{\mathbb{R}}\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: distributivity, read from right to left}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b +_{\mathbb{Z}} 1_{\mathbb{Z}})
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_successor}\ (n \to b)\ \text{read from right to left}\bigr)
\end{aligned}`),
      paragraph([
        ", and assuming the claim for ",
        math(String.raw`b \in \mathbb{Z}_{\leq 0}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a \cdot_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr)
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a \cdot_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr) +_{\mathbb{R}} 0_{\mathbb{R}}
  &&\bigl(\because\ 0_{\mathbb{R}}\ \text{is the additive identity of}\ \mathbb{R}\ \text{}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a \cdot_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr) +_{\mathbb{R}} \Bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(a)\bigr)\Bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: additive inverse}\ x +_{\mathbb{R}} (-x) = 0_{\mathbb{R}}\ (x \to \iota_{\mathbb{Z}\to\mathbb{R}}(a))\ \text{read from right to left}\bigr)\\
&= \Bigl(\iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a \cdot_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(a)\Bigr) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(a)\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition, read from right to left}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl(a \cdot_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{Z}} a\bigr) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(a)\bigr)
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_sum}\ (a \to a \cdot_{\mathbb{Z}} (b -_{\mathbb{Z}} 1_{\mathbb{Z}}),\ b \to a)\ \text{read from right to left}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl((a \cdot_{\mathbb{Z}} b -_{\mathbb{Z}} a \cdot_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{Z}} a\bigr) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(a)\bigr)
  &&\bigl(\because\ \mathbb{Z}\ \text{: distributivity}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl((a \cdot_{\mathbb{Z}} b -_{\mathbb{Z}} a) +_{\mathbb{Z}} a\bigr) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(a)\bigr)
  &&\bigl(\because\ 1_{\mathbb{Z}}\ \text{is the multiplicative identity of}\ \mathbb{Z}\ \text{}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a \cdot_{\mathbb{Z}} b) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(a)\bigr)
  &&\bigl(\because\ \mathbb{Z}\ \text{: arithmetic operations}\ (x -_{\mathbb{Z}} a) +_{\mathbb{Z}} a = x\ (x \to a \cdot_{\mathbb{Z}} b)\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(a)\bigr)
  &&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}\bigl((b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{Z}} 1_{\mathbb{Z}}\bigr) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(a)\bigr)
  &&\bigl(\because\ \mathbb{Z}\ \text{: arithmetic operations}\ b = (b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{Z}} 1_{\mathbb{Z}}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{R}} 1_{\mathbb{R}}\bigr) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(a)\bigr)
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_successor}\ (n \to b -_{\mathbb{Z}} 1_{\mathbb{Z}})\bigr)\\
&= \Bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} 1_{\mathbb{R}}\Bigr) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(a)\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\bigr)\\
&= \Bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(a)\Bigr) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(a)\bigr)
  &&\bigl(\because\ 1_{\mathbb{R}}\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{R}} \Bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(a)\bigr)\Bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b -_{\mathbb{Z}} 1_{\mathbb{Z}}) +_{\mathbb{R}} 0_{\mathbb{R}}
  &&\bigl(\because\ \mathbb{R}\ \text{: additive inverse}\ x +_{\mathbb{R}} (-x) = 0_{\mathbb{R}}\ (x \to \iota_{\mathbb{Z}\to\mathbb{R}}(a))\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) \cdot_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b -_{\mathbb{Z}} 1_{\mathbb{Z}})
  &&\bigl(\because\ 0_{\mathbb{R}}\ \text{is the additive identity of}\ \mathbb{R}\ \text{}\bigr)
\end{aligned}`),
      paragraph(["This completes the proof."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-20（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w49b3)）: 原文（Typst）に対応ブロックは無い。periodicity_of_check_fermi (2) の θ̃_{μ+kM_col} の鎖の 3 行目が、符号の決まっていない k ∈ ℤ と M_col の積について「ι_{ℤ→ℝ} は積を保つ」を名前だけで使っていたので、ℤ 全体の主張として足した。証明は inclusion_zz_to_rr_preserves_sum と同じ 2 方向の帰納法で、和の保存と後者の主張だけを引く。b = 0 の行が引く real_times_zero_is_zero は後ろのファイル 000_calculation_formulae_20_29.ts にあり、前方参照になる（状態台帳の定義より前の参照の件で扱う）。Lean の具体版は Ising2D.inclusion_zz_to_rr_preserves_product、必要十分版は Ising2D.NecSuf.int_cast_mul'。数値検証: sagemath/check/inclusion_zz_to_rr_preserves_product/。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_inclusion_zz_to_rr_preserves_difference",
    kind: "claim",
    title: { tex: String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(a - b) = \iota_{\mathbb{Z}\to\mathbb{R}}(a) - \iota_{\mathbb{Z}\to\mathbb{R}}(b)\quad(a, b \in \mathbb{Z})` },
    labels: ["inclusion_zz_to_rr_preserves_difference"],
    lean: ["Ising2D.inclusion_zz_to_rr_preserves_difference"],
    statement: [
      paragraph([
        "For the ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " of ",
        ref("inclusion_zz_to_rr"),
        ", if ",
        math(String.raw`a, b \in \mathbb{Z}`),
        ", then",
      ]),
      displayMath(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(a -_{\mathbb{Z}} b) = \iota_{\mathbb{Z}\to\mathbb{R}}(a) -_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b)`),
      paragraph([
        "holds. The ",
        math(String.raw`-_{\mathbb{R}}`),
        " on the right-hand side is the difference of ",
        ref("def_real_difference"),
        ".",
      ]),
    ],
    proof: [
      paragraph(["Starting from the left-hand side of the claim,"]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(a -_{\mathbb{Z}} b)
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a -_{\mathbb{Z}} b) +_{\mathbb{R}} 0_{\mathbb{R}}
  &&\bigl(\because\ 0_{\mathbb{R}}\ \text{is the additive identity of}\ \mathbb{R}\ \text{}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a -_{\mathbb{Z}} b) +_{\mathbb{R}} \Bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(b) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(b)\bigr)\Bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: additive inverse}\ x +_{\mathbb{R}} (-x) = 0_{\mathbb{R}}\ (x \to \iota_{\mathbb{Z}\to\mathbb{R}}(b))\ \text{read from right to left}\bigr)\\
&= \Bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(a -_{\mathbb{Z}} b) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b)\Bigr) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(b)\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition, read from right to left}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}\bigl((a -_{\mathbb{Z}} b) +_{\mathbb{Z}} b\bigr) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(b)\bigr)
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_sum}\ (a \to a -_{\mathbb{Z}} b,\ b \to b)\ \text{read from right to left}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \bigl(-\iota_{\mathbb{Z}\to\mathbb{R}}(b)\bigr)
  &&\bigl(\because\ \mathbb{Z}\ \text{: arithmetic operations}\ (x -_{\mathbb{Z}} b) +_{\mathbb{Z}} b = x\ (x \to a)\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) -_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(b)
  &&\bigl(\because\ \blkref{def_real_difference}\ (y \to \iota_{\mathbb{Z}\to\mathbb{R}}(a),\ z \to \iota_{\mathbb{Z}\to\mathbb{R}}(b))\ \text{read from right to left}\bigr)
\end{aligned}`),
      paragraph(["This completes the proof."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-20（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w49b4)）: 原文（Typst）に対応ブロックは無い。def_half_integer_modes (3)・conjugate_index_of_check_Z_Y (1) の鎖の 2 行目と recover_Z_Y_from_check_Z_Y の準備 2 の実数の鎖の 4 行目（いずれも eigenvalue_problem_diagonalization_and_exponential_form.ts）が「ι_{ℤ→ℝ} は和と零を保つので差を保つ」を名前だけで使っていたので、ℤ 全体の主張として足した。証明は inclusion_zz_to_rr_preserves_sum だけを引く 6 行の鎖である。Lean の具体版は Ising2D.inclusion_zz_to_rr_preserves_difference、必要十分版は Ising2D.NecSuf.int_cast_sub'。数値検証: sagemath/check/inclusion_zz_to_rr_preserves_difference/。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_inclusion_zz_to_rr_of_positive_is_at_least_one",
    kind: "claim",
    title: { tex: String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(n) \geq 1_{\mathbb{R}}\quad(n \geq 1)` },
    labels: ["inclusion_zz_to_rr_of_positive_is_at_least_one"],
    lean: ["Ising2D.inclusion_zz_to_rr_of_positive_is_at_least_one"],
    statement: [
      paragraph([
        "For the ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " of ",
        ref("inclusion_zz_to_rr"),
        ", if ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", then ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(n) \geq 1_{\mathbb{R}}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We prove this by induction on ",
        math(String.raw`n`),
        ". For ",
        math(String.raw`n = 1_{\mathbb{Z}}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(1_{\mathbb{Z}})
&= 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_one}\bigr)\\
&\geq 1_{\mathbb{R}}
  &&\bigl(\because\ \leq_{\mathbb{R}}\ \text{: reflexivity}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming the claim for ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", since ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}})
&= \iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}}) := \iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}\bigr)\\
&\geq 1_{\mathbb{R}} +_{\mathbb{R}} 1_{\mathbb{R}}
  &&\bigl(\because\ \text{induction hypothesis}\ \iota_{\mathbb{Z}\to\mathbb{R}}(n) \geq 1_{\mathbb{R}}\ \text{, adding}\ 1_{\mathbb{R}}\ \text{to both sides}\bigr)\\
&\geq 1_{\mathbb{R}} +_{\mathbb{R}} 0_{\mathbb{R}}
  &&\bigl(\because\ 1_{\mathbb{R}} \geq 0_{\mathbb{R}}\ (\blkref{real_zero_less_than_one})\ \text{, adding}\ 1_{\mathbb{R}}\ \text{to both sides}\bigr)\\
&= 1_{\mathbb{R}}
  &&\bigl(\because\ 0_{\mathbb{R}}\ \text{is the additive identity of}\ \mathbb{R}\ \text{}\bigr)
\end{aligned}`),
      paragraph(["so the claim also holds for ", math(String.raw`n +_{\mathbb{Z}} 1_{\mathbb{Z}}`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。limit_of_log_Z_in_N_row で ℤ_{≥1} の元 M_col・N_row を ι_{ℤ→ℝ} で送った値が ℝ_{>0} に住むこと（割る数が正であること）を引けるよう足した。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_inclusion_zz_to_rr_of_nonpositive_is_nonpositive",
    kind: "claim",
    title: { tex: String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(n) \leq 0_{\mathbb{R}}\quad(n \leq 0)` },
    labels: ["inclusion_zz_to_rr_of_nonpositive_is_nonpositive"],
    lean: ["Ising2D.inclusion_zz_to_rr_of_nonpositive_is_nonpositive"],
    statement: [
      paragraph([
        "For the ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " of ",
        ref("inclusion_zz_to_rr"),
        ", if ",
        math(String.raw`n \in \mathbb{Z}_{\leq 0}`),
        ", then ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(n) \leq 0_{\mathbb{R}}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "An element of ",
        math(String.raw`\mathbb{Z}_{\leq 0}`),
        " is exactly one of the following: ",
        math(String.raw`0_{\mathbb{Z}}`),
        ", or ",
        math(String.raw`-m`),
        " for some ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ". For ",
        math(String.raw`n = 0_{\mathbb{Z}}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}})
&= 0_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}}) := 0_{\mathbb{R}}\bigr)\\
&\leq 0_{\mathbb{R}}
  &&\bigl(\because\ \leq_{\mathbb{R}}\ \text{: reflexivity}\bigr)
\end{aligned}`),
      paragraph([
        "holds. For ",
        math(String.raw`n = -m`),
        " (",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        "),",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(-m)
&= -\iota_{\mathbb{Z}\to\mathbb{R}}(m)
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, clause}\ \iota_{\mathbb{Z}\to\mathbb{R}}(-n) := -\iota_{\mathbb{Z}\to\mathbb{R}}(n)\ (n \to m)\bigr)\\
&\leq -1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_positive_is_at_least_one}\ (n \to m)\ \text{gives}\ \iota_{\mathbb{Z}\to\mathbb{R}}(m) \geq 1_{\mathbb{R}}\ \text{; negating both sides reverses the direction of the inequality}\bigr)\\
&\leq -0_{\mathbb{R}}
  &&\bigl(\because\ 1_{\mathbb{R}} \geq 0_{\mathbb{R}}\ (\blkref{real_zero_less_than_one})\ \text{, negating both sides}\bigr)\\
&= 0_{\mathbb{R}}
  &&\bigl(\because\ \blkref{real_negation_of_zero_is_zero}\bigr)
\end{aligned}`),
      paragraph(["This completes the proof."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。limit_of_log_Z_in_N_row がアルキメデス性で取る N_0 ∈ ℤ について、0_ℝ < ι_{ℤ→ℝ}(N_0) から N_0 ∈ ℤ_{≥1} を導く段（この主張の対偶）で引けるよう足した。inclusion_zz_to_rr の負の元の節を使う最初の主張である。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: n = -m の鎖の最後の行 −0_ℝ = 0_ℝ の根拠が式そのものの名前だけだったので、real_negation_of_zero_is_zero の参照に替えた（式と主張は不変）。Lean の具体版の同じ段も mathlib の neg_zero から Ising2D.real_negation_of_zero_is_zero に替えた。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_inclusion_zz_to_rr_is_monotone_on_nonnegatives",
    kind: "claim",
    title: { tex: String.raw`a \leq b \Rightarrow \iota_{\mathbb{Z}\to\mathbb{R}}(a) \leq \iota_{\mathbb{Z}\to\mathbb{R}}(b)\quad(a, b \geq 0)` },
    labels: ["inclusion_zz_to_rr_is_monotone_on_nonnegatives"],
    lean: ["Ising2D.inclusion_zz_to_rr_is_monotone_on_nonnegatives"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " of ",
        ref("inclusion_zz_to_rr"),
        ", if ",
        math(String.raw`a, b \in \mathbb{Z}_{\geq 0}`),
        " satisfy ",
        math(String.raw`a \leq b`),
        ", then ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(a) \leq \iota_{\mathbb{Z}\to\mathbb{R}}(b)`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Put ",
        math(String.raw`k := b -_{\mathbb{Z}} a`),
        ". From ",
        math(String.raw`a \leq b`),
        " we have ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        ", and by the arithmetic operations of ",
        math(String.raw`\mathbb{Z}`),
        " we have ",
        math(String.raw`b = a +_{\mathbb{Z}} k`),
        ". We show ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(k) \geq 0_{\mathbb{R}}`),
        " separately for ",
        math(String.raw`k = 0_{\mathbb{Z}}`),
        " and for ",
        math(String.raw`k \in \mathbb{Z}_{\geq 1}`),
        ". When ",
        math(String.raw`k = 0_{\mathbb{Z}}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}})
&= 0_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, namely}\ \iota_{\mathbb{Z}\to\mathbb{R}}(0_{\mathbb{Z}}) := 0_{\mathbb{R}}\bigr)\\
&\geq 0_{\mathbb{R}}
  &&\bigl(\because\ \leq_{\mathbb{R}}\ \text{is reflexive}\bigr)
\end{aligned}`),
      paragraph([
        "and when ",
        math(String.raw`k \in \mathbb{Z}_{\geq 1}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(k)
&\geq 1_{\mathbb{R}}
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_positive_is_at_least_one}\ (n \to k)\bigr)\\
&\geq 0_{\mathbb{R}}
  &&\bigl(\because\ 1_{\mathbb{R}} \geq 0_{\mathbb{R}}\text{; }\blkref{real_zero_less_than_one}\bigr)
\end{aligned}`),
      paragraph(["Hence"]),
      displayMath(String.raw`\begin{aligned}
\iota_{\mathbb{Z}\to\mathbb{R}}(b)
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a +_{\mathbb{Z}} k)
  &&\bigl(\because\ b = a +_{\mathbb{Z}} k\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} \iota_{\mathbb{Z}\to\mathbb{R}}(k)
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_sum_of_nonnegatives}\ (b \to k)\bigr)\\
&\geq \iota_{\mathbb{Z}\to\mathbb{R}}(a) +_{\mathbb{R}} 0_{\mathbb{R}}
  &&\bigl(\because\ \text{the above}\ \iota_{\mathbb{Z}\to\mathbb{R}}(k) \geq 0_{\mathbb{R}}\ \text{with}\ \iota_{\mathbb{Z}\to\mathbb{R}}(a)\ \text{added to both sides}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(a)
  &&\bigl(\because\ 0_{\mathbb{R}}\ \text{is the identity element in}\ \mathbb{R}\ \text{for addition}\bigr)
\end{aligned}`),
      paragraph(["This completes the proof."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。limit_of_log_Z_in_N_row の最後の評価で、1 ≤ N_0 ≤ N_row（ℤ）から ι_{ℤ→ℝ}(N_0) ≤ ι_{ℤ→ℝ}(N_row)（ℝ）を引けるよう足した。",
      ],
    },
  },
  {
    id: "calc_formulae_008_multiply_by_minus_one",
    kind: "definition",
    origin: { path: "_old/typst/parts/000_計算公式/008_definition_マイナス1倍.typ", ordinal: 9 },
    title: { tex: "-1\\text{ times}" },
    labels: ["multiply_by_minus_one"],
    lean: ["Ising2D.complex_neg_eq_ofReal_neg_one_mul"],
    statement: [
      paragraph(["For ", math("z\\in\\mathbb{C}"), ","]),
      displayMath("-z:=(-1_{\\mathbb{C}})\\cdot z"),
    ],
  },
  {
    id: "calc_formulae_008b_definition_complex_difference",
    kind: "definition",
    title: { text: "Difference of complex numbers" },
    labels: ["def_complex_difference"],
    lean: ["Ising2D.complex_sub_eq_add_neg"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`z, w \in \mathbb{C}`),
        ", the difference ",
        math(String.raw`z - w \in \mathbb{C}`),
        " is defined by",
      ]),
      displayMath(String.raw`z - w := z + (-w)`),
      paragraph([
        "The ",
        math(String.raw`-w`),
        " on the right-hand side is that of ",
        ref("multiply_by_minus_one"),
        ", and the sum is the sum of ",
        ref("definition_of_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。ℂ の差は本文全体で使われていたが、定めるブロックが無く、行列の差の定義（def_matrix_difference）も「複素数の差」を根拠にしていた。star_preserves_norm_and_limits の検算で、複素共役が差を保つことを示すのに要るので足した。",
      ],
    },
  },
  {
    id: "calc_formulae_008c_definition_finite_sum_of_complex_numbers",
    kind: "definition",
    title: { text: "Finite sum of complex numbers" },
    labels: ["def_finite_sum_of_complex_numbers"],
    lean: ["Ising2D.finset_sum_fin_complex_eq_finite_sum_of_complex_numbers"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`z_1,\dots,z_m \in \mathbb{C}`),
        ", the finite sum ",
        math(String.raw`\sum_{j=1}^{m} z_j \in \mathbb{C}`),
        " is defined by induction on ",
        math(String.raw`m`),
        " as",
      ]),
      displayMath(String.raw`\sum_{j=1}^{1} z_j := z_1,
\qquad
\sum_{j=1}^{m+1} z_j := \Bigl(\sum_{j=1}^{m} z_j\Bigr) + z_{m+1}`),
      paragraph([
        "(adding from the left in order). The sum is the sum of ",
        ref("definition_of_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。行列の積（mat_mult）をはじめ本文全体が有限和を使っていたが、定めるブロックが無かった。complex_conjugate_of_sum の帰納法の各行が引けるよう足した。",
      ],
    },
  },

  {
    id: "calc_formulae_008d_definition_finite_sum_of_complex_numbers_from_index_zero",
    kind: "definition",
    title: { text: "Finite sum of complex numbers with indices starting at 0" },
    labels: ["def_finite_sum_of_complex_numbers_from_index_zero"],
    lean: ["Ising2D.finset_sum_range_complex_eq_finite_sum_of_complex_numbers_from_index_zero"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`K \in \mathbb{Z}_{\geq 0}`),
        " and ",
        math(String.raw`z_0,\dots,z_K \in \mathbb{C}`),
        ", the finite sum ",
        math(String.raw`\sum_{k=0}^{K} z_k \in \mathbb{C}`),
        " is defined by",
      ]),
      displayMath(String.raw`\sum_{k=0}^{K} z_k := \sum_{j=1}^{K+1} z_{j-1}`),
      paragraph([
        "The right-hand side is the finite sum of ",
        ref("def_finite_sum_of_complex_numbers"),
        " (with ",
        math(String.raw`m \to K+1`),
        " and the ",
        math(String.raw`j`),
        "-th term taken to be ",
        math(String.raw`z_{j-1}`),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。eigenvalues_of_check_Vprime の Step 3・Step 3' の部分和 Σ_{k=0}^{K} は添字が 0 から始まり、" +
          "def_finite_sum_of_complex_numbers（添字 1..m）が覆わなかったので、その和へ添字をずらして定めた。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_sum_of_complex_zeros",
    kind: "claim",
    title: { text: "A finite sum of complex zeros is zero" },
    labels: ["finite_sum_of_complex_zeros"],
    lean: ["Ising2D.finite_sum_of_complex_zeros", "Ising2D.finite_sum_of_complex_zeros_fintype"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`\sum_{j=1}^{m} 0_{\mathbb{C}} = 0_{\mathbb{C}}`),
        " holds. The finite sum is that of ",
        ref("def_finite_sum_of_complex_numbers"),
        ", and ",
        math(String.raw`0_{\mathbb{C}}`),
        " is shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    proof: [
      paragraph(["We use induction on ", math(String.raw`m`), ". When ", math(String.raw`m = 1`), ","]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} 0_{\mathbb{C}}
&= 0_{\mathbb{C}}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers})
\end{aligned}`),
      paragraph(["Assuming the claim holds for ", math(String.raw`m`), ","]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} 0_{\mathbb{C}}
&= \Bigl(\sum_{j=1}^{m} 0_{\mathbb{C}}\Bigr) + 0_{\mathbb{C}}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers})\\
&= 0_{\mathbb{C}} + 0_{\mathbb{C}}
&&(\because\ \text{induction hypothesis})\\
&= (0,0) + (0,0)
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= (0+0,\ 0+0)
&&(\because\ \blkref{definition_of_cc}\ \text{(the sum)})\\
&= (0,0)
&&(\because\ \mathbb{R}\ \text{satisfies}\ 0 + 0 = 0)\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。congruence_preserves_positive_definite の B'0 = 0 の証明が使うので足した。",
      ],
    },
  },

  {
    id: "calc_formulae_definition_finite_sum_of_real_numbers",
    kind: "definition",
    title: { text: "Finite sum of real numbers" },
    labels: ["def_finite_sum_of_real_numbers"],
    lean: ["Ising2D.finset_sum_fin_real_eq_finite_sum_of_real_numbers"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`r_1,\dots,r_m \in \mathbb{R}`),
        ", the finite sum ",
        math(String.raw`\sum_{j=1}^{m} r_j \in \mathbb{R}`),
        " is defined by induction on ",
        math(String.raw`m`),
        " as",
      ]),
      displayMath(String.raw`\sum_{j=1}^{1} r_j := r_1,
\qquad
\sum_{j=1}^{m+1} r_j := \Bigl(\sum_{j=1}^{m} r_j\Bigr) + r_{m+1}`),
      paragraph([
        "(adding from the left in order; this is the same induction as in ",
        ref("def_finite_sum_of_complex_numbers"),
        "). The sum is the sum of ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03: 原文（Typst）に対応ブロックは無い。real_inclusion_preserves_finite_sum と max_eigenvalue_of_V_plus_simple (2) の ǧ の差の鎖が ℝ の有限和を名前だけで使っていたので、引けるよう足した。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_sum_of_constant_real_number",
    kind: "claim",
    title: { tex: String.raw`\sum_{j=1}^{m} r = \iota_{\mathbb{Z}\to\mathbb{R}}(m)\, r` },
    labels: ["finite_sum_of_constant_real_number"],
    lean: ["Ising2D.finite_sum_of_constant_real_number", "Ising2D.finite_sum_of_constant_real_number_succ"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`r \in \mathbb{R}`),
        ", the finite sum all of whose terms are ",
        math(String.raw`r`),
        " (the sum of ",
        ref("def_finite_sum_of_real_numbers"),
        " with ",
        math(String.raw`r_1 = \dots = r_m = r`),
        ") is",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m} r = \iota_{\mathbb{Z}\to\mathbb{R}}(m)\, r`),
      paragraph([
        "Here ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " is the map of ",
        ref("inclusion_zz_to_rr"),
        ", and the product on the right-hand side is the product of ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We use induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} r
&= r
  &&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{, namely}\ \textstyle\sum_{j=1}^{1} r_j := r_1\ (r_1 \to r)\bigr)\\
&= 1_{\mathbb{R}}\, r
  &&\bigl(\because\ 1_{\mathbb{R}}\ \text{is the identity element in}\ \mathbb{R}\ \text{for multiplication}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(1_{\mathbb{Z}})\, r
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_one}\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "Assuming the claim holds for ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} r
&= \Bigl(\sum_{j=1}^{m} r\Bigr) + r
  &&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{, namely}\ \textstyle\sum_{j=1}^{m+1} r_j := \bigl(\sum_{j=1}^{m} r_j\bigr) + r_{m+1}\ (r_j \to r)\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(m)\, r + r
  &&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(m)\, r + 1_{\mathbb{R}}\, r
  &&\bigl(\because\ 1_{\mathbb{R}}\ \text{is the identity element in}\ \mathbb{R}\ \text{for multiplication}\bigr)\\
&= \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(m) + 1_{\mathbb{R}}\bigr)\, r
  &&\bigl(\because\ \mathbb{R}\ \text{satisfies distributivity}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(m +_{\mathbb{Z}} 1_{\mathbb{Z}})\, r
  &&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{, namely}\ \iota_{\mathbb{Z}\to\mathbb{R}}(n +_{\mathbb{Z}} 1_{\mathbb{Z}}) := \iota_{\mathbb{Z}\to\mathbb{R}}(n) +_{\mathbb{R}} 1_{\mathbb{R}}\ (n \to m)\ \text{, from right to left}\bigr)
\end{aligned}`),
      paragraph(["so the claim also holds for ", math(String.raw`m+1`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。trace_power_upper_bound の最後の鎖の「同じ項 c^n を d 個足した和」を引けるよう足した。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_sum_of_real_numbers_with_single_nonzero_term",
    kind: "claim",
    title: { text: "A finite sum of real numbers whose terms other than one are 0 equals that term" },
    labels: ["finite_sum_of_real_numbers_with_single_nonzero_term"],
    lean: ["Ising2D.finite_sum_of_real_numbers_with_single_nonzero_term_succ"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`r_1,\dots,r_m \in \mathbb{R}`),
        ", and ",
        math(String.raw`k \in \{1,\dots,m\}`),
        ", and assume ",
        math(String.raw`r_j = 0`),
        " for all ",
        math(String.raw`j \in \{1,\dots,m\}`),
        " with ",
        math(String.raw`j \neq k`),
        " (",
        math(String.raw`0`),
        " is the 0 of ",
        math(String.raw`\mathbb{R}`),
        "). The finite sum is that of ",
        ref("def_finite_sum_of_real_numbers"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m} r_j = r_k`),
      paragraph([
        "holds.",
      ]),
    ],
    proof: [
      paragraph([
        "We use induction on ",
        math(String.raw`m`),
        " (for each ",
        math(String.raw`m`),
        ", we show the claim for all ",
        math(String.raw`r_1,\dots,r_m \in \mathbb{R}`),
        " and ",
        math(String.raw`k \in \{1,\dots,m\}`),
        " satisfying the assumption). When ",
        math(String.raw`m = 1`),
        ", we have ",
        math(String.raw`k = 1`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} r_j
&= r_1
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{, namely}\ \textstyle\sum_{j=1}^{1} r_j := r_1\bigr)\\
&= r_k
&&(\because\ k = 1)
\end{aligned}`),
      paragraph([
        "Assume the claim holds for ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`r_1,\dots,r_{m+1} \in \mathbb{R}`),
        " and ",
        math(String.raw`k \in \{1,\dots,m+1\}`),
        " satisfy the assumption. When ",
        math(String.raw`k = m+1`),
        ", every ",
        math(String.raw`j \in \{2,\dots,m\}`),
        " has ",
        math(String.raw`j \neq k`),
        ", so ",
        math(String.raw`r_j = 0`),
        "; hence ",
        math(String.raw`r_1,\dots,r_m`),
        " and ",
        math(String.raw`1 \in \{1,\dots,m\}`),
        " satisfy the assumption of the induction hypothesis, and since ",
        math(String.raw`1 \neq m+1 = k`),
        ", we have ",
        math(String.raw`r_1 = 0`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} r_j
&= \Bigl(\sum_{j=1}^{m} r_j\Bigr) + r_{m+1}
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{, namely}\ \textstyle\sum_{j=1}^{m+1} r_j := \bigl(\sum_{j=1}^{m} r_j\bigr) + r_{m+1}\bigr)\\
&= r_1 + r_{m+1}
&&(\because\ \text{applying to}\ r_1,\dots,r_m\ \text{and}\ k \to 1\ \text{the induction hypothesis})\\
&= 0 + r_{m+1}
&&(\because\ r_1 = 0)\\
&= r_{m+1}
&&\bigl(\because\ 0\ \text{is the identity element in}\ \mathbb{R}\ \text{for addition}\bigr)\\
&= r_k
&&(\because\ k = m+1)
\end{aligned}`),
      paragraph([
        "When ",
        math(String.raw`k \in \{1,\dots,m\}`),
        ", we have ",
        math(String.raw`r_j = 0`),
        " whenever ",
        math(String.raw`j \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`j \neq k`),
        ", so ",
        math(String.raw`r_1,\dots,r_m`),
        " and ",
        math(String.raw`k`),
        " satisfy the assumption of the induction hypothesis, and since ",
        math(String.raw`m+1 \neq k`),
        ", we have ",
        math(String.raw`r_{m+1} = 0`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} r_j
&= \Bigl(\sum_{j=1}^{m} r_j\Bigr) + r_{m+1}
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{, namely}\ \textstyle\sum_{j=1}^{m+1} r_j := \bigl(\sum_{j=1}^{m} r_j\bigr) + r_{m+1}\bigr)\\
&= r_k + r_{m+1}
&&(\because\ \text{applying to}\ r_1,\dots,r_m\ \text{and}\ k\ \text{the induction hypothesis})\\
&= r_k + 0
&&(\because\ r_{m+1} = 0)\\
&= r_k
&&\bigl(\because\ 0\ \text{is the identity element in}\ \mathbb{R}\ \text{for addition}\bigr)
\end{aligned}`),
      paragraph(["so the claim also holds for ", math(String.raw`m+1`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。matrix_norm_vector_bound の ‖AW‖ と ‖W‖ の鎖の「第 2 列以降は平方和に寄与しない」（ℝ の有限和で 0 の項を落とす）を引けるよう足した。複素数版 finite_sum_with_single_nonzero_term と違い、k = m+1 の場合は零の有限和を経ず、帰納法の仮定を k → 1 へ当てて残りの項を r_1 = 0 にまとめる（ℝ の零の有限和には専用の主張が無く、finite_sum_of_constant_real_number と real_times_zero_is_zero の 2 行で示すと乗法を経るが、この形なら 0 が和の単位元であることだけで済むため）。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_real_inclusion_preserves_finite_sum",
    kind: "claim",
    title: { text: "The inclusion of a finite sum of real numbers equals the finite sum of the inclusions" },
    labels: ["real_inclusion_preserves_finite_sum"],
    lean: ["Ising2D.real_inclusion_of_finite_sum", "Ising2D.real_inclusion_of_finite_sum_succ", "Ising2D.real_inclusion_of_finite_sum_fintype", "Ising2D.real_inclusion_of_finite_sum_fintype_or_empty"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`r_1,\dots,r_m \in \mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m} (r_j)_{\mathbb{C}} = \Bigl(\sum_{j=1}^{m} r_j\Bigr)_{\mathbb{C}}`),
      paragraph([
        "holds. Here ",
        math(String.raw`r_{\mathbb{C}}`),
        " is shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", the sum on the left-hand side is the finite sum of ",
        ref("def_finite_sum_of_complex_numbers"),
        ", and the sum on the right-hand side is the finite sum of ",
        ref("def_finite_sum_of_real_numbers"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We use induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} (r_j)_{\mathbb{C}}
&= (r_1)_{\mathbb{C}}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers})\\
&= \Bigl(\sum_{j=1}^{1} r_j\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{def_finite_sum_of_real_numbers})
\end{aligned}`),
      paragraph([
        "Assume the claim holds for ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`r_1,\dots,r_{m+1} \in \mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} (r_j)_{\mathbb{C}}
&= \Bigl(\sum_{j=1}^{m} (r_j)_{\mathbb{C}}\Bigr) + (r_{m+1})_{\mathbb{C}}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers})\\
&= \Bigl(\sum_{j=1}^{m} r_j\Bigr)_{\mathbb{C}} + (r_{m+1})_{\mathbb{C}}
&&(\because\ \text{induction hypothesis})\\
&= \Bigl(\sum_{j=1}^{m} r_j,\ 0\Bigr) + (r_{m+1},\ 0)
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{applied to each term})\\
&= \Bigl(\sum_{j=1}^{m} r_j + r_{m+1},\ 0 + 0\Bigr)
&&(\because\ \blkref{definition_of_cc}\ \text{(the sum)})\\
&= \Bigl(\sum_{j=1}^{m+1} r_j,\ 0 + 0\Bigr)
&&(\because\ \blkref{def_finite_sum_of_real_numbers})\\
&= \Bigl(\sum_{j=1}^{m+1} r_j,\ 0\Bigr)
&&(\because\ \mathbb{R}\ \text{satisfies}\ 0 + 0 = 0)\\
&= \Bigl(\sum_{j=1}^{m+1} r_j\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。正定値性の主張（identity_matrix_is_positive_definite、trace_of_positive_definite_is_positive）が、ℂ の元が正の実数の包含であることを示すのに使うので足した。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_real_inclusion_preserves_sum",
    kind: "claim",
    title: { text: "The inclusion of a sum of real numbers equals the sum of the inclusions" },
    labels: ["real_inclusion_preserves_sum"],
    lean: ["Ising2D.real_inclusion_add"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`a, b \in \mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`a_{\mathbb{C}} + b_{\mathbb{C}} = (a + b)_{\mathbb{C}}`),
      paragraph([
        "holds. Here ",
        math(String.raw`r_{\mathbb{C}}`),
        " is shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", the sum on the left-hand side is the sum of ",
        ref("definition_of_cc"),
        ", and the sum on the right-hand side is the sum of ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
a_{\mathbb{C}} + b_{\mathbb{C}}
&= (a,\ 0) + (b,\ 0)
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{applied at 2 places simultaneously})\\
&= (a + b,\ 0 + 0)
&&(\because\ \blkref{definition_of_cc}\ \text{(the sum)})\\
&= (a + b,\ 0)
&&(\because\ \mathbb{R}\ \text{satisfies}\ 0 + 0 = 0)\\
&= (a + b)_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03: 原文（Typst）に対応ブロックは無い。real_inclusion_preserves_sum_over_binary_words の帰納法の各段が二つの実数の和の包含を使うので足した。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_sum_of_real_differences",
    kind: "claim",
    title: { text: "A finite sum of differences of real numbers is the difference of the finite sums" },
    labels: ["finite_sum_of_real_differences"],
    lean: ["Ising2D.finite_sum_of_real_differences_succ", "Ising2D.finite_sum_of_real_differences_step"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`a_1,\dots,a_m, b_1,\dots,b_m \in \mathbb{R}`),
        ". Finite sums are those of ",
        ref("def_finite_sum_of_real_numbers"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m} (a_j - b_j) = \Bigl(\sum_{j=1}^{m} a_j\Bigr) - \Bigl(\sum_{j=1}^{m} b_j\Bigr)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We use induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} (a_j - b_j)
&= a_1 - b_1
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to a_j - b_j)\bigr)\\
&= \Bigl(\sum_{j=1}^{1} a_j\Bigr) - \Bigl(\sum_{j=1}^{1} b_j\Bigr)
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to a_j;\ r_j \to b_j)\ \text{from right to left, applied at 2 places simultaneously}\bigr)
\end{aligned}`),
      paragraph([
        "Assume the claim holds for ",
        math(String.raw`m`),
        ", and take ",
        math(String.raw`a_1,\dots,a_{m+1}, b_1,\dots,b_{m+1} \in \mathbb{R}`),
        ". Put ",
        math(String.raw`\alpha := \sum_{j=1}^{m} a_j`),
        " and ",
        math(String.raw`\beta := \sum_{j=1}^{m} b_j`),
        " (",
        math(String.raw`\alpha, \beta \in \mathbb{R}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} (a_j - b_j)
&= \Bigl(\sum_{j=1}^{m} (a_j - b_j)\Bigr) + (a_{m+1} - b_{m+1})
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to a_j - b_j)\bigr)\\
&= (\alpha - \beta) + (a_{m+1} - b_{m+1})
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \bigl(\alpha + (-\beta)\bigr) + \bigl(a_{m+1} + (-b_{m+1})\bigr)
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to \alpha,\ z \to \beta;\ y \to a_{m+1},\ z \to b_{m+1})\ \text{applied at 2 places simultaneously}\bigr)\\
&= \alpha + \Bigl((-\beta) + \bigl(a_{m+1} + (-b_{m+1})\bigr)\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies associativity of addition}\ (p + q) + s = p + (q + s)\ (p \to \alpha,\ q \to -\beta,\ s \to a_{m+1} + (-b_{m+1}))\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \alpha + \Bigl(\bigl((-\beta) + a_{m+1}\bigr) + (-b_{m+1})\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies associativity of addition}\ (p + q) + s = p + (q + s)\ (p \to -\beta,\ q \to a_{m+1},\ s \to -b_{m+1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{, from right to left}\bigr)\\
&= \alpha + \Bigl(\bigl(a_{m+1} + (-\beta)\bigr) + (-b_{m+1})\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies commutativity of addition}\ p + q = q + p\ (p \to -\beta,\ q \to a_{m+1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \alpha + \Bigl(a_{m+1} + \bigl((-\beta) + (-b_{m+1})\bigr)\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies associativity of addition}\ (p + q) + s = p + (q + s)\ (p \to a_{m+1},\ q \to -\beta,\ s \to -b_{m+1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (\alpha + a_{m+1}) + \bigl((-\beta) + (-b_{m+1})\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies associativity of addition}\ (p + q) + s = p + (q + s)\ (p \to \alpha,\ q \to a_{m+1},\ s \to (-\beta) + (-b_{m+1}))\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{, from right to left}\bigr)\\
&= (\alpha + a_{m+1}) + \bigl(-(\beta + b_{m+1})\bigr)
&&\bigl(\because\ \blkref{real_negation_of_sum_is_sum_of_negations}\ (x \to \beta,\ y \to b_{m+1})\ \text{from right to left}\bigr)\\
&= (\alpha + a_{m+1}) - (\beta + b_{m+1})
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to \alpha + a_{m+1},\ z \to \beta + b_{m+1})\ \text{from right to left}\bigr)\\
&= \Bigl(\Bigl(\sum_{j=1}^{m} a_j\Bigr) + a_{m+1}\Bigr) - \Bigl(\Bigl(\sum_{j=1}^{m} b_j\Bigr) + b_{m+1}\Bigr)
&&\bigl(\because\ \alpha, \beta\ \text{as defined}\bigr)\\
&= \Bigl(\sum_{j=1}^{m+1} a_j\Bigr) - \Bigl(\sum_{j=1}^{m+1} b_j\Bigr)
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to a_j;\ r_j \to b_j)\ \text{from right to left, applied at 2 places simultaneously}\bigr)
\end{aligned}`),
      paragraph(["This completes the induction step."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03: 原文（Typst）に対応ブロックは無い。max_eigenvalue_of_V_plus_simple (2) の ǧ(1,…,1) − ǧ(ε) の鎖が「ǧ の定義と分配法則」の名前だけで二つの有限和の差を項ごとの差の有限和にしていたので、引けるよう足した。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w7)。和と差の計算の行を割る件）: 帰納法の段の 1 行「ℝ の和と差の計算」（(α − β) + (a − b) = (α + a) − (β + b)）が複数の法則をまとめていたので、def_real_difference の 2 か所同時適用・加法の結合則・結合則・交換則・結合則・結合則（finite_sum_of_real_sums の帰納法の段と同じ 5 行）・real_negation_of_sum_is_sum_of_negations（右辺から左辺へ）・def_real_difference（右辺から左辺へ）の 8 行に割った（鎖の両端と主張は不変）。Lean の Ising2D.finite_sum_of_real_differences_step は同じ 8 段の calc。数値検証: sagemath/check/finite_sum_of_real_differences/。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w14)。有限和の定義の代入と、結合則・交換則の形を揃える件）: m = 1 の 2 行と帰納法の段の最初と最後の行の def_finite_sum_of_real_numbers に代入（r_j → a_j − b_j、r_j → a_j; r_j → b_j）と向き（右辺から左辺へ）を書き、帰納法の段の加法の結合則・交換則の 5 行を形 (p + q) + s = p + (q + s)・p + q = q + p と代入を添えた set_and_algebra_notation の参照にした（兄弟の finite_sum_of_real_sums と揃えた。文字 p, q, s は同じ鎖の def_finite_sum_of_real_numbers の r_j、def_real_difference の y, z、real_negation_of_sum_is_sum_of_negations の x, y と衝突しないよう選んだ。def_finite_sum_of_real_numbers の 2 か所同時適用の代入は「;」で区切った。主張・鎖・段数は不変）。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_sum_of_real_sums",
    kind: "claim",
    title: { text: "A finite sum of sums of real numbers is the sum of the finite sums" },
    labels: ["finite_sum_of_real_sums"],
    lean: ["Ising2D.finite_sum_of_real_sums", "Ising2D.finite_sum_of_real_sums_succ", "Ising2D.finite_sum_of_real_sums_step", "Ising2D.finite_sum_of_real_sums_fintype"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`a_1,\dots,a_m, b_1,\dots,b_m \in \mathbb{R}`),
        ". Finite sums are those of ",
        ref("def_finite_sum_of_real_numbers"),
        ", and sums are sums of ",
        math(String.raw`\mathbb{R}`),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m} (a_j + b_j) = \Bigl(\sum_{j=1}^{m} a_j\Bigr) + \Bigl(\sum_{j=1}^{m} b_j\Bigr)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We use induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} (a_j + b_j)
&= a_1 + b_1
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to a_j + b_j)\bigr)\\
&= \Bigl(\sum_{j=1}^{1} a_j\Bigr) + \Bigl(\sum_{j=1}^{1} b_j\Bigr)
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to a_j;\ r_j \to b_j)\ \text{from right to left, applied at 2 places simultaneously}\bigr)
\end{aligned}`),
      paragraph([
        "Assume the claim holds for ",
        math(String.raw`m`),
        ", and take ",
        math(String.raw`a_1,\dots,a_{m+1}, b_1,\dots,b_{m+1} \in \mathbb{R}`),
        ". Put ",
        math(String.raw`\alpha := \sum_{j=1}^{m} a_j`),
        " and ",
        math(String.raw`\beta := \sum_{j=1}^{m} b_j`),
        " (",
        math(String.raw`\alpha, \beta \in \mathbb{R}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} (a_j + b_j)
&= \Bigl(\sum_{j=1}^{m} (a_j + b_j)\Bigr) + (a_{m+1} + b_{m+1})
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to a_j + b_j)\bigr)\\
&= (\alpha + \beta) + (a_{m+1} + b_{m+1})
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \alpha + \bigl(\beta + (a_{m+1} + b_{m+1})\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies associativity of addition}\ (p + q) + s = p + (q + s)\ (p \to \alpha,\ q \to \beta,\ s \to a_{m+1} + b_{m+1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \alpha + \bigl((\beta + a_{m+1}) + b_{m+1}\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies associativity of addition}\ (p + q) + s = p + (q + s)\ (p \to \beta,\ q \to a_{m+1},\ s \to b_{m+1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{, from right to left}\bigr)\\
&= \alpha + \bigl((a_{m+1} + \beta) + b_{m+1}\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies commutativity of addition}\ p + q = q + p\ (p \to \beta,\ q \to a_{m+1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \alpha + \bigl(a_{m+1} + (\beta + b_{m+1})\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies associativity of addition}\ (p + q) + s = p + (q + s)\ (p \to a_{m+1},\ q \to \beta,\ s \to b_{m+1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (\alpha + a_{m+1}) + (\beta + b_{m+1})
&&\bigl(\because\ \mathbb{R}\ \text{satisfies associativity of addition}\ (p + q) + s = p + (q + s)\ (p \to \alpha,\ q \to a_{m+1},\ s \to \beta + b_{m+1})\ \text{(}\blkref{set_and_algebra_notation}\text{)}\text{, from right to left}\bigr)\\
&= \Bigl(\Bigl(\sum_{j=1}^{m} a_j\Bigr) + a_{m+1}\Bigr) + \Bigl(\Bigl(\sum_{j=1}^{m} b_j\Bigr) + b_{m+1}\Bigr)
&&\bigl(\because\ \alpha, \beta\ \text{as defined}\bigr)\\
&= \Bigl(\sum_{j=1}^{m+1} a_j\Bigr) + \Bigl(\sum_{j=1}^{m+1} b_j\Bigr)
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to a_j;\ r_j \to b_j)\ \text{from right to left, applied at 2 places simultaneously}\bigr)
\end{aligned}`),
      paragraph(["This completes the induction step."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 を W_ℝ・ε_ℝ で書き直すとき、実数の双線型値 (a+b)^⊤P(a+b) を 4 項へ展開する段（def_real_bilinear_value の二重の有限和を項ごとの和の有限和から二つの有限和へ分ける）から引けるよう足した。psd_cauchy_schwarz の q(t) の展開も同じ段を「有限和の項の並べ替え」の名前だけで使っている。複素数の兄弟の主張 finite_sum_of_complex_sums と同じ帰納法で、和の結合則・交換則の適用を 1 段ずつに割った。数値検証: sagemath/check/finite_sum_of_real_sums/。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w14)。有限和の定義の代入と、結合則・交換則の形を揃える件）: 帰納法の段の加法の結合則・交換則の 5 行を、形 (p + q) + s = p + (q + s)・p + q = q + p と代入を添えた set_and_algebra_notation の参照にした（finite_sum_of_real_differences と揃えた。m = 1 の 2 行目と帰納法の段の最後の行の def_finite_sum_of_real_numbers の 2 か所同時適用の代入の区切りを「,」から「;」にし、「を右辺から左辺へ 2 か所へ同時適用」の「へ」の重なりを「を右辺から左辺へ 2 か所同時適用」にした。主張・鎖・段数は不変）。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_double_sum_of_real_numbers_interchange",
    kind: "claim",
    title: { text: "A double finite sum of real numbers is unchanged when the order of summation is interchanged" },
    labels: ["finite_double_sum_of_real_numbers_interchange"],
    lean: ["Ising2D.finite_double_sum_of_real_numbers_interchange", "Ising2D.finite_double_sum_of_real_numbers_interchange_succ", "Ising2D.finite_double_sum_of_real_numbers_interchange_fintype"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n_1, n_2 \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`c_{k,l} \in \mathbb{R}`),
        " for ",
        math(String.raw`k \in \{1,\dots,n_1\}`),
        " and ",
        math(String.raw`l \in \{1,\dots,n_2\}`),
        ". Finite sums are those of ",
        ref("def_finite_sum_of_real_numbers"),
        " (the inner sums ",
        math(String.raw`\sum_{l=1}^{n_2} c_{k,l}`),
        " and ",
        math(String.raw`\sum_{k=1}^{n_1} c_{k,l}`),
        " are also elements of ",
        math(String.raw`\mathbb{R}`),
        ", and the outer sum is their finite sum). Then",
      ]),
      displayMath(String.raw`\sum_{k=1}^{n_1}\sum_{l=1}^{n_2} c_{k,l} = \sum_{l=1}^{n_2}\sum_{k=1}^{n_1} c_{k,l}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We use induction on ",
        math(String.raw`n_1`),
        " (with ",
        math(String.raw`n_2`),
        " fixed). When ",
        math(String.raw`n_1 = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{k=1}^{1}\sum_{l=1}^{n_2} c_{k,l}
&= \sum_{l=1}^{n_2} c_{1,l}
&&\Bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \Bigl(r_j \to \sum_{l=1}^{n_2} c_{j,l}\Bigr)\Bigr)\\
&= \sum_{l=1}^{n_2}\sum_{k=1}^{1} c_{k,l}
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to c_{j,l})\ \text{from right to left, applied for every}\ l\ \text{simultaneously}\bigr)
\end{aligned}`),
      paragraph([
        "Assume the claim holds for ",
        math(String.raw`n_1`),
        ", and take ",
        math(String.raw`c_{k,l} \in \mathbb{R}`),
        " for ",
        math(String.raw`k \in \{1,\dots,n_1+1\}`),
        " and ",
        math(String.raw`l \in \{1,\dots,n_2\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{k=1}^{n_1+1}\sum_{l=1}^{n_2} c_{k,l}
&= \Bigl(\sum_{k=1}^{n_1}\sum_{l=1}^{n_2} c_{k,l}\Bigr) + \sum_{l=1}^{n_2} c_{n_1+1,l}
&&\Bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \Bigl(m \to n_1,\ r_j \to \sum_{l=1}^{n_2} c_{j,l}\Bigr)\Bigr)\\
&= \Bigl(\sum_{l=1}^{n_2}\sum_{k=1}^{n_1} c_{k,l}\Bigr) + \sum_{l=1}^{n_2} c_{n_1+1,l}
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \sum_{l=1}^{n_2}\Bigl(\Bigl(\sum_{k=1}^{n_1} c_{k,l}\Bigr) + c_{n_1+1,l}\Bigr)
&&\Bigl(\because\ \blkref{finite_sum_of_real_sums}\ \Bigl(m \to n_2,\ a_j \to \sum_{k=1}^{n_1} c_{k,j},\ b_j \to c_{n_1+1,j}\Bigr)\ \text{from right to left}\Bigr)\\
&= \sum_{l=1}^{n_2}\sum_{k=1}^{n_1+1} c_{k,l}
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (m \to n_1,\ r_j \to c_{j,l})\ \text{from right to left, applied for every}\ l\ \text{simultaneously}\bigr)
\end{aligned}`),
      paragraph(["This completes the induction step."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。psd_cauchy_schwarz の準備の鎖が実数の二重の有限和の順序を「ℝ の加法の結合則・可換則による有限和の順序の入れ替え」と名前だけで入れ替えていたので、その段を引けるよう足した。c_between_Lambda_half_and_twice_Lambda_half の Step 2 を W_ℝ・ε_ℝ で書き直すときの双線型値の対称性の段も同じ入れ替えを使う。外側の和の項の数 n_1 についての帰納法で、帰納法の段は finite_sum_of_real_sums を引く。数値検証: sagemath/check/finite_double_sum_of_real_numbers_interchange/。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_sum_of_negated_real_numbers",
    kind: "claim",
    title: { text: "A finite sum of negations of real numbers is the negation of the finite sum" },
    labels: ["finite_sum_of_negated_real_numbers"],
    lean: ["Ising2D.finite_sum_of_negated_real_numbers_succ"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`x_1,\dots,x_m \in \mathbb{R}`),
        ". Finite sums are those of ",
        ref("def_finite_sum_of_real_numbers"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m} (-x_j) = -\sum_{j=1}^{m} x_j`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We use induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} (-x_j)
&= -x_1
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to -x_j)\bigr)\\
&= -\sum_{j=1}^{1} x_j
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "Assume the claim holds for ",
        math(String.raw`m`),
        ", and take ",
        math(String.raw`x_1,\dots,x_{m+1} \in \mathbb{R}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} (-x_j)
&= \Bigl(\sum_{j=1}^{m} (-x_j)\Bigr) + (-x_{m+1})
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to -x_j)\bigr)\\
&= \Bigl(-\sum_{j=1}^{m} x_j\Bigr) + (-x_{m+1})
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= -\Bigl(\Bigl(\sum_{j=1}^{m} x_j\Bigr) + x_{m+1}\Bigr)
&&\bigl(\because\ \blkref{real_negation_of_sum_is_sum_of_negations}\ \text{with the letters renamed to}\ p, q\ \text{, i.e.}\ -(p+q) = (-p)+(-q)\ \bigl(p \to \textstyle\sum_{j=1}^{m} x_j,\ q \to x_{m+1}\bigr)\ \text{, from right to left}\bigr)\\
&= -\sum_{j=1}^{m+1} x_j
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph(["This completes the induction step."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: 原文（Typst）に対応ブロックは無い。trace_of_check_Vprime の Step 3 が −ǧ(ε) = −Σ_μ γ(θ̃_μ)(ε_μ − 1/2) の符号反転を有限和の各項へ入れるのに引くので足した（それまでは「Step 2 を γ → −γ として適用」と名前だけで根拠にしていた）。Lean は Ising2D.finite_sum_of_negated_real_numbers（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimFiniteSumsOfRealNumbers.lean）。数値検証: sagemath/check/finite_sum_of_negated_real_numbers/。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 帰納法の段の根拠「ℝ で (−a)+(−b) = −(a+b)」を、この回に足した主張 real_negation_of_sum_is_sum_of_negations（文字を p, q に替え p → Σ_{j=1}^{m} x_j, q → x_{m+1}）を右辺から左辺へ当てる参照にした（文書の並びでは後ろのファイルのブロック。依存先にこの主張は無く循環しない）。式・鎖の両端・段数は不変。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_sum_of_real_scalar_multiples",
    kind: "claim",
    title: { text: "A common real factor can be taken out of a finite sum" },
    labels: ["finite_sum_of_real_scalar_multiples"],
    lean: ["Ising2D.finite_sum_of_real_scalar_multiples_succ"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`c \in \mathbb{R}`),
        ", and ",
        math(String.raw`x_1,\dots,x_m \in \mathbb{R}`),
        ". Finite sums are as in ",
        ref("def_finite_sum_of_real_numbers"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m} c\,x_j = c\sum_{j=1}^{m} x_j`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove this by induction on ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} c\,x_j
&= c\,x_1
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to c\,x_j)\bigr)\\
&= c\sum_{j=1}^{1} x_j
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "Assume the claim holds for ",
        math(String.raw`m`),
        ", and take ",
        math(String.raw`x_1,\dots,x_{m+1} \in \mathbb{R}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} c\,x_j
&= \Bigl(\sum_{j=1}^{m} c\,x_j\Bigr) + c\,x_{m+1}
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to c\,x_j)\bigr)\\
&= c\Bigl(\sum_{j=1}^{m} x_j\Bigr) + c\,x_{m+1}
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= c\Bigl(\Bigl(\sum_{j=1}^{m} x_j\Bigr) + x_{m+1}\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ ca + cb = c(a + b)\ \bigl(a \to \textstyle\sum_{j=1}^{m} x_j,\ b \to x_{m+1}\bigr)\bigr)\\
&= c\sum_{j=1}^{m+1} x_j
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph(["This completes the induction."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: 原文（Typst）に対応ブロックは無い。eigenvalues_of_V_plus (2) の ǧ(1,…,1) = ½Σγ(θ~_μ)・ǧ(0,…,0) = −½Σγ(θ~_μ) の鎖が、共通の因子 ½・−½ を有限和の外へ出すのに引くので足した。Lean は Ising2D.finite_sum_of_real_scalar_multiples（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimFiniteSumsOfRealNumbers.lean）、必要十分版は Ising2D.NecSuf.finite_sum_mul_left_fin'。数値検証: sagemath/check/finite_sum_of_real_scalar_multiples/。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_sum_of_nonnegative_reals_is_at_least_each_term",
    kind: "claim",
    title: { text: "A finite sum of nonnegative real numbers is at least each term" },
    labels: ["finite_sum_of_nonnegative_reals_is_at_least_each_term"],
    lean: ["Ising2D.finite_sum_of_nonnegative_reals_ge_term_succ", "Ising2D.finite_sum_of_nonnegative_reals_ge_term", "Ising2D.finite_sum_of_nonnegative_reals_ge_term_fintype"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`a_1,\dots,a_m \in \mathbb{R}`),
        " satisfy ",
        math(String.raw`a_j \geq 0`),
        " for all ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ". Finite sums are as in ",
        ref("def_finite_sum_of_real_numbers"),
        ". Then for all ",
        math(String.raw`k \in \{1,\dots,m\}`),
        ",",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m} a_j \geq a_k`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove this by induction on ",
        math(String.raw`m`),
        " (for each ",
        math(String.raw`m`),
        ", we prove the claim for all ",
        math(String.raw`k \in \{1,\dots,m\}`),
        "). For ",
        math(String.raw`m = 1`),
        " we have ",
        math(String.raw`k = 1`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} a_j
&= a_1
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&= a_k
&&\bigl(\because\ k = 1\bigr)
\end{aligned}`),
      paragraph([
        "Thus ",
        math(String.raw`\sum_{j=1}^{1} a_j \geq a_k`),
        ". Assume the claim holds for ",
        math(String.raw`m`),
        ", let ",
        math(String.raw`a_1,\dots,a_{m+1} \in \mathbb{R}`),
        " all be at least ",
        math(String.raw`0`),
        ", and take ",
        math(String.raw`k \in \{1,\dots,m+1\}`),
        ". If ",
        math(String.raw`k \leq m`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} a_j
&= \Bigl(\sum_{j=1}^{m} a_j\Bigr) + a_{m+1}
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&\geq \Bigl(\sum_{j=1}^{m} a_j\Bigr) + 0
&&\bigl(\because\ a_{m+1} \geq 0\ \text{: add the same real number to both sides}\bigr)\\
&= \sum_{j=1}^{m} a_j
&&\bigl(\because\ 0\ \text{is the identity element of}\ \mathbb{R}\ \text{for addition}\bigr)\\
&\geq a_k
&&\bigl(\because\ \text{induction hypothesis (}k \leq m\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`k = m+1`),
        ", then ",
        math(String.raw`a_1,\dots,a_m`),
        " are all at least ",
        math(String.raw`0`),
        ", and since ",
        math(String.raw`m \geq 1`),
        ", we have ",
        math(String.raw`1 \in \{1,\dots,m\}`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m} a_j
&\geq a_1
&&\bigl(\because\ \text{induction hypothesis (for }a_1,\dots,a_m\text{, }k \to 1\text{)}\bigr)\\
&\geq 0
&&\bigl(\because\ \text{assumption }a_1 \geq 0\bigr)
\end{aligned}`),
      paragraph([
        "and",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} a_j
&= \Bigl(\sum_{j=1}^{m} a_j\Bigr) + a_{m+1}
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&\geq 0 + a_{m+1}
&&\bigl(\because\ \textstyle\sum_{j=1}^{m} a_j \geq 0\ \text{: add the same real number to both sides}\bigr)\\
&= a_{m+1}
&&\bigl(\because\ 0\ \text{is the identity element of}\ \mathbb{R}\ \text{for addition}\bigr)\\
&= a_k
&&\bigl(\because\ k = m+1\bigr)
\end{aligned}`),
      paragraph(["This completes the induction."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03: 原文（Typst）に対応ブロックは無い。max_eigenvalue_of_V_plus_simple (2) の ǧ(1,…,1) − ǧ(ε) の鎖が「各項は 0 以上。μ = μ_0 の項だけを残す」の名前だけで有限和を一つの項で下から抑えていたので、引けるよう足した。",
      ],
    },
  },

  {
    id: "calc_formulae_definition_index_skipping_map",
    kind: "definition",
    title: { text: "Map skipping one index" },
    labels: ["def_index_skipping_map"],
    lean: ["Ising2D.skipIndex"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`k \in \{1,\dots,m+1\}`),
        ", define the map ",
        math(String.raw`\delta^{m}_{k} : \{1,\dots,m\} \to \{1,\dots,m+1\}`),
        " by",
      ]),
      displayMath(String.raw`\delta^{m}_{k}(j) :=
\begin{cases}
  j & (j < k) \\
  j + 1 & (j \geq k)
\end{cases}`),
      paragraph([
        "(It skips only ",
        math(String.raw`k`),
        " in ",
        math(String.raw`\{1,\dots,m+1\}`),
        "; it is the map sending ",
        math(String.raw`1,\dots,m`),
        ", preserving their increasing order, to the set obtained from ",
        math(String.raw`\{1,\dots,m+1\}`),
        " by removing ",
        math(String.raw`k`),
        "). Its values lie in ",
        math(String.raw`\{1,\dots,m+1\}`),
        ": if ",
        math(String.raw`j < k`),
        " then ",
        math(String.raw`1 \leq j \leq m`),
        ", and if ",
        math(String.raw`j \geq k`),
        " then ",
        math(String.raw`2 \leq j + 1 \leq m + 1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。実数の有限和が添字の全単射による付け替えで変わらないことを示す準備として、有限和の一つの項を末尾へ移す主張 finite_sum_of_real_numbers_moves_one_term_to_end が、残りの項の添字の付け方に使うので足した。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_sum_of_real_numbers_moves_one_term_to_end",
    kind: "claim",
    title: { text: "One term of a finite sum of real numbers can be moved to the end" },
    labels: ["finite_sum_of_real_numbers_moves_one_term_to_end"],
    lean: ["Ising2D.finite_sum_of_real_numbers_moves_one_term_to_end"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`b_1,\dots,b_{m+1} \in \mathbb{R}`),
        ", and ",
        math(String.raw`k \in \{1,\dots,m+1\}`),
        ". Finite sums are as in ",
        ref("def_finite_sum_of_real_numbers"),
        ", and ",
        math(String.raw`\delta^{m}_{k}`),
        " is as in ",
        ref("def_index_skipping_map"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m+1} b_j = \Bigl(\sum_{j=1}^{m} b_{\delta^{m}_{k}(j)}\Bigr) + b_k`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove this by induction on ",
        math(String.raw`m`),
        " (for each ",
        math(String.raw`m`),
        ", we prove the claim for all ",
        math(String.raw`b_1,\dots,b_{m+1} \in \mathbb{R}`),
        " and ",
        math(String.raw`k \in \{1,\dots,m+1\}`),
        "). For ",
        math(String.raw`m = 1`),
        " we have ",
        math(String.raw`k \in \{1, 2\}`),
        ". If ",
        math(String.raw`k = 1`),
        ", then since ",
        math(String.raw`1 \geq 1`),
        ", we have ",
        math(String.raw`\delta^{1}_{1}(1) = 2`),
        " by ",
        ref("def_index_skipping_map"),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{2} b_j
&= \Bigl(\sum_{j=1}^{1} b_j\Bigr) + b_2
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&= b_1 + b_2
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&= b_2 + b_1
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition}\bigr)\\
&= b_{\delta^{1}_{1}(1)} + b_1
&&\bigl(\because\ \delta^{1}_{1}(1) = 2\bigr)\\
&= \Bigl(\sum_{j=1}^{1} b_{\delta^{1}_{1}(j)}\Bigr) + b_1
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{from right to left}\bigr)\\
&= \Bigl(\sum_{j=1}^{1} b_{\delta^{1}_{k}(j)}\Bigr) + b_k
&&\bigl(\because\ k = 1\bigr)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`k = 2`),
        ", then since ",
        math(String.raw`1 < 2`),
        ", we have ",
        math(String.raw`\delta^{1}_{2}(1) = 1`),
        " by ",
        ref("def_index_skipping_map"),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{2} b_j
&= \Bigl(\sum_{j=1}^{1} b_j\Bigr) + b_2
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&= \Bigl(\sum_{j=1}^{1} b_{\delta^{1}_{2}(j)}\Bigr) + b_2
&&\bigl(\because\ \delta^{1}_{2}(1) = 1\bigr)\\
&= \Bigl(\sum_{j=1}^{1} b_{\delta^{1}_{k}(j)}\Bigr) + b_k
&&\bigl(\because\ k = 2\bigr)
\end{aligned}`),
      paragraph([
        "Assume the claim holds for ",
        math(String.raw`m`),
        ", and take ",
        math(String.raw`b_1,\dots,b_{m+2} \in \mathbb{R}`),
        " and ",
        math(String.raw`k \in \{1,\dots,m+2\}`),
        ". If ",
        math(String.raw`k = m+2`),
        ", then ",
        math(String.raw`j < m+2`),
        " for all ",
        math(String.raw`j \in \{1,\dots,m+1\}`),
        ", so ",
        math(String.raw`\delta^{m+1}_{m+2}(j) = j`),
        " by ",
        ref("def_index_skipping_map"),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+2} b_j
&= \Bigl(\sum_{j=1}^{m+1} b_j\Bigr) + b_{m+2}
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&= \Bigl(\sum_{j=1}^{m+1} b_{\delta^{m+1}_{m+2}(j)}\Bigr) + b_{m+2}
&&\bigl(\because\ \delta^{m+1}_{m+2}(j) = j\ \text{applied to each term}\bigr)\\
&= \Bigl(\sum_{j=1}^{m+1} b_{\delta^{m+1}_{k}(j)}\Bigr) + b_k
&&\bigl(\because\ k = m+2\bigr)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`k \leq m+1`),
        ", take ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ". If ",
        math(String.raw`j < k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta^{m+1}_{k}(j)
&= j
&&\bigl(\because\ \blkref{def_index_skipping_map}\ (m \to m+1),\ j < k\bigr)\\
&= \delta^{m}_{k}(j)
&&\bigl(\because\ \blkref{def_index_skipping_map}\ \text{from right to left},\ j < k\bigr)
\end{aligned}`),
      paragraph([
        "and if ",
        math(String.raw`j \geq k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta^{m+1}_{k}(j)
&= j + 1
&&\bigl(\because\ \blkref{def_index_skipping_map}\ (m \to m+1),\ j \geq k\bigr)\\
&= \delta^{m}_{k}(j)
&&\bigl(\because\ \blkref{def_index_skipping_map}\ \text{from right to left},\ j \geq k\bigr)
\end{aligned}`),
      paragraph([
        "Hence ",
        math(String.raw`\delta^{m+1}_{k}(j) = \delta^{m}_{k}(j)`),
        " for all ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ". Also, since ",
        math(String.raw`m+1 \geq k`),
        ", we have ",
        math(String.raw`\delta^{m+1}_{k}(m+1) = m+2`),
        " by ",
        ref("def_index_skipping_map"),
        ". Put ",
        math(String.raw`s := \sum_{j=1}^{m} b_{\delta^{m}_{k}(j)}`),
        " (",
        math(String.raw`s \in \mathbb{R}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+2} b_j
&= \Bigl(\sum_{j=1}^{m+1} b_j\Bigr) + b_{m+2}
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&= \Bigl(\Bigl(\sum_{j=1}^{m} b_{\delta^{m}_{k}(j)}\Bigr) + b_k\Bigr) + b_{m+2}
&&\bigl(\because\ \text{induction hypothesis (for }b_1,\dots,b_{m+1}\ \text{and}\ k \in \{1,\dots,m+1\}\ \text{)}\bigr)\\
&= (s + b_k) + b_{m+2}
&&\bigl(\because\ s\ \text{as defined above}\bigr)\\
&= s + (b_k + b_{m+2})
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\bigr)\\
&= s + (b_{m+2} + b_k)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition}\bigr)\\
&= (s + b_{m+2}) + b_k
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of addition}\bigr)\\
&= \Bigl(\Bigl(\sum_{j=1}^{m} b_{\delta^{m}_{k}(j)}\Bigr) + b_{m+2}\Bigr) + b_k
&&\bigl(\because\ s\ \text{as defined above}\bigr)\\
&= \Bigl(\Bigl(\sum_{j=1}^{m} b_{\delta^{m+1}_{k}(j)}\Bigr) + b_{m+2}\Bigr) + b_k
&&\bigl(\because\ j \in \{1,\dots,m\}\ \text{: apply}\ \delta^{m}_{k}(j) = \delta^{m+1}_{k}(j)\ \text{to each term}\bigr)\\
&= \Bigl(\Bigl(\sum_{j=1}^{m} b_{\delta^{m+1}_{k}(j)}\Bigr) + b_{\delta^{m+1}_{k}(m+1)}\Bigr) + b_k
&&\bigl(\because\ \delta^{m+1}_{k}(m+1) = m+2\bigr)\\
&= \Bigl(\sum_{j=1}^{m+1} b_{\delta^{m+1}_{k}(j)}\Bigr) + b_k
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph(["This completes the induction."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。実数の有限和が添字の全単射による付け替えで変わらないこと（c_between_Lambda_half_and_twice_Lambda_half の Step 2 を ε_ℝ で書き直すときに ‖ε_ℝu‖ = ‖u‖ を示すのに要る）を帰納法で示す段で、π(k) = m+1 の項を末尾へ移すのに使うので足した。Lean は Ising2D.finite_sum_of_real_numbers_moves_one_term_to_end（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimFiniteSumsOfRealNumbers.lean）、必要十分版は Ising2D.NecSuf.finite_sum_skip_index_succ'（NecSuf/FiniteSumMovesOneTermToEnd.lean）。数値検証: sagemath/check/finite_sum_of_real_numbers_moves_one_term_to_end/。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_index_skipping_map_never_takes_skipped_index",
    kind: "claim",
    title: { text: "The map skipping one index never takes the skipped index as a value" },
    labels: ["index_skipping_map_never_takes_skipped_index"],
    lean: ["Ising2D.skipIndex_ne"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`k \in \{1,\dots,m+1\}`),
        ", and let ",
        math(String.raw`\delta^{m}_{k}`),
        " be as in ",
        ref("def_index_skipping_map"),
        ". Then ",
        math(String.raw`\delta^{m}_{k}(j) \neq k`),
        " for all ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ". If ",
        math(String.raw`j < k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta^{m}_{k}(j)
&= j
&&\bigl(\because\ \blkref{def_index_skipping_map},\ j < k\bigr)\\
&< k
&&\bigl(\because\ j < k\bigr)
\end{aligned}`),
      paragraph([
        "and if ",
        math(String.raw`j \geq k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta^{m}_{k}(j)
&= j + 1
&&\bigl(\because\ \blkref{def_index_skipping_map},\ j \geq k\bigr)\\
&> j
&&\bigl(\because\ 1 > 0\bigr)\\
&\geq k
&&\bigl(\because\ j \geq k\bigr)
\end{aligned}`),
      paragraph([
        "In either case ",
        math(String.raw`\delta^{m}_{k}(j) \neq k`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。実数の有限和が添字の全単射による付け替えで変わらないことを示す準備として、bijection_composed_with_index_skipping_map_stays_in_lower_indices が使うので足した。Lean は Ising2D.skipIndex_ne（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimIndexSkippingMapProperties.lean）。数値検証: sagemath/check/index_skipping_map_never_takes_skipped_index/。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_index_skipping_map_is_injective",
    kind: "claim",
    title: { text: "The map skipping one index is injective" },
    labels: ["index_skipping_map_is_injective"],
    lean: ["Ising2D.skipIndex_injective"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`k \in \{1,\dots,m+1\}`),
        ", and let ",
        math(String.raw`\delta^{m}_{k}`),
        " be as in ",
        ref("def_index_skipping_map"),
        ". Then, if ",
        math(String.raw`j, j' \in \{1,\dots,m\}`),
        " satisfy ",
        math(String.raw`\delta^{m}_{k}(j) = \delta^{m}_{k}(j')`),
        ", we have ",
        math(String.raw`j = j'`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Suppose ",
        math(String.raw`j, j' \in \{1,\dots,m\}`),
        " satisfy ",
        math(String.raw`\delta^{m}_{k}(j) = \delta^{m}_{k}(j')`),
        ". If ",
        math(String.raw`j < k`),
        " and ",
        math(String.raw`j' < k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
j
&= \delta^{m}_{k}(j)
&&\bigl(\because\ \blkref{def_index_skipping_map}\ \text{from right to left},\ j < k\bigr)\\
&= \delta^{m}_{k}(j')
&&\bigl(\because\ \text{assumption}\bigr)\\
&= j'
&&\bigl(\because\ \blkref{def_index_skipping_map},\ j' < k\bigr)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`j \geq k`),
        " and ",
        math(String.raw`j' \geq k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
j
&= (j + 1) - 1
&&\bigl(\because\ 1 - 1 = 0\bigr)\\
&= \delta^{m}_{k}(j) - 1
&&\bigl(\because\ \blkref{def_index_skipping_map}\ \text{from right to left},\ j \geq k\bigr)\\
&= \delta^{m}_{k}(j') - 1
&&\bigl(\because\ \text{assumption}\bigr)\\
&= (j' + 1) - 1
&&\bigl(\because\ \blkref{def_index_skipping_map},\ j' \geq k\bigr)\\
&= j'
&&\bigl(\because\ 1 - 1 = 0\bigr)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`j < k \leq j'`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta^{m}_{k}(j)
&= j
&&\bigl(\because\ \blkref{def_index_skipping_map},\ j < k\bigr)\\
&< k
&&\bigl(\because\ j < k\bigr)\\
&\leq j'
&&\bigl(\because\ k \leq j'\bigr)\\
&< j' + 1
&&\bigl(\because\ 1 > 0\bigr)\\
&= \delta^{m}_{k}(j')
&&\bigl(\because\ \blkref{def_index_skipping_map}\ \text{from right to left},\ j' \geq k\bigr)
\end{aligned}`),
      paragraph([
        "which contradicts the assumption, so this case does not occur. If ",
        math(String.raw`j' < k \leq j`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta^{m}_{k}(j')
&= j'
&&\bigl(\because\ \blkref{def_index_skipping_map},\ j' < k\bigr)\\
&< k
&&\bigl(\because\ j' < k\bigr)\\
&\leq j
&&\bigl(\because\ k \leq j\bigr)\\
&< j + 1
&&\bigl(\because\ 1 > 0\bigr)\\
&= \delta^{m}_{k}(j)
&&\bigl(\because\ \blkref{def_index_skipping_map}\ \text{from right to left},\ j \geq k\bigr)
\end{aligned}`),
      paragraph([
        "which contradicts the assumption, so this case does not occur either. Hence ",
        math(String.raw`j = j'`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。実数の有限和が添字の全単射による付け替えで変わらないことを示す準備として、bijection_composed_with_index_skipping_map_is_bijective の単射性の段が使うので足した。Lean は Ising2D.skipIndex_injective（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimIndexSkippingMapProperties.lean）。数値検証: sagemath/check/index_skipping_map_is_injective/。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_index_skipping_map_reaches_every_other_index",
    kind: "claim",
    title: { text: "The map skipping one index takes every index other than the skipped one as a value" },
    labels: ["index_skipping_map_reaches_every_other_index"],
    lean: ["Ising2D.skipIndex_reaches_every_other_index"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`k \in \{1,\dots,m+1\}`),
        ", and let ",
        math(String.raw`\delta^{m}_{k}`),
        " be as in ",
        ref("def_index_skipping_map"),
        ". Then for every ",
        math(String.raw`i \in \{1,\dots,m+1\}`),
        " with ",
        math(String.raw`i \neq k`),
        ", there exists ",
        math(String.raw`j \in \{1,\dots,m\}`),
        " with ",
        math(String.raw`\delta^{m}_{k}(j) = i`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`i \in \{1,\dots,m+1\}`),
        " with ",
        math(String.raw`i \neq k`),
        ". If ",
        math(String.raw`i < k`),
        ", put ",
        math(String.raw`j := i`),
        ". We have ",
        math(String.raw`1 \leq i`),
        ", and ",
        math(String.raw`i \leq m`),
        " follows from ",
        math(String.raw`i < k \leq m+1`),
        " and ",
        math(String.raw`i \in \mathbb{Z}`),
        ", so ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta^{m}_{k}(j)
&= \delta^{m}_{k}(i)
&&\bigl(\because\ j\ \text{as defined above}\bigr)\\
&= i
&&\bigl(\because\ \blkref{def_index_skipping_map},\ i < k\bigr)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`i > k`),
        " (since ",
        math(String.raw`i \neq k`),
        ", this is the case whenever ",
        math(String.raw`i < k`),
        " fails), put ",
        math(String.raw`j := i - 1`),
        ". From ",
        math(String.raw`i > k \geq 1`),
        " and ",
        math(String.raw`i \in \mathbb{Z}`),
        " we get ",
        math(String.raw`i - 1 \geq 1`),
        ", and from ",
        math(String.raw`i \leq m+1`),
        " we get ",
        math(String.raw`i - 1 \leq m`),
        ", so ",
        math(String.raw`j \in \{1,\dots,m\}`),
        "; and from ",
        math(String.raw`i > k`),
        " and ",
        math(String.raw`i, k \in \mathbb{Z}`),
        " we get ",
        math(String.raw`j = i - 1 \geq k`),
        ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta^{m}_{k}(j)
&= j + 1
&&\bigl(\because\ \blkref{def_index_skipping_map},\ j \geq k\bigr)\\
&= (i - 1) + 1
&&\bigl(\because\ j\ \text{as defined above}\bigr)\\
&= i
&&\bigl(\because\ -1 + 1 = 0\bigr)
\end{aligned}`),
      paragraph(["This completes the proof."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。実数の有限和が添字の全単射による付け替えで変わらないことを示す準備として、bijection_composed_with_index_skipping_map_is_bijective の全射性の段が使うので足した。Lean は Ising2D.skipIndex_reaches_every_other_index（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimIndexSkippingMapProperties.lean）。数値検証: sagemath/check/index_skipping_map_reaches_every_other_index/。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_bijection_composed_with_index_skipping_map_stays_in_lower_indices",
    kind: "claim",
    title: { text: "Skipping the index sent to the last index and then applying the bijection never reaches the last index" },
    labels: ["bijection_composed_with_index_skipping_map_stays_in_lower_indices"],
    lean: ["Ising2D.bijection_comp_skipIndex_ne_last"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`\pi : \{1,\dots,m+1\} \to \{1,\dots,m+1\}`),
        " be a bijection, let ",
        math(String.raw`k \in \{1,\dots,m+1\}`),
        " be the index with ",
        math(String.raw`\pi(k) = m+1`),
        ", and let ",
        math(String.raw`\delta^{m}_{k}`),
        " be as in ",
        ref("def_index_skipping_map"),
        ". Then ",
        math(String.raw`\pi(\delta^{m}_{k}(j)) \in \{1,\dots,m\}`),
        " for all ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ". Suppose ",
        math(String.raw`\pi(\delta^{m}_{k}(j)) = m+1`),
        ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
\pi(\delta^{m}_{k}(j))
&= m+1
&&\bigl(\because\ \text{assumption}\bigr)\\
&= \pi(k)
&&\bigl(\because\ \pi(k) = m+1\bigr)
\end{aligned}`),
      paragraph([
        ", and since ",
        math(String.raw`\pi`),
        " is injective, ",
        math(String.raw`\delta^{m}_{k}(j) = k`),
        ", contradicting ",
        ref("index_skipping_map_never_takes_skipped_index"),
        ". Hence ",
        math(String.raw`\pi(\delta^{m}_{k}(j)) \neq m+1`),
        ". Since ",
        math(String.raw`\pi(\delta^{m}_{k}(j)) \in \{1,\dots,m+1\}`),
        ", we have ",
        math(String.raw`\pi(\delta^{m}_{k}(j)) \in \{1,\dots,m\}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。実数の有限和が添字の全単射による付け替えで変わらないことを m についての帰納法で示すとき、m → m+1 の段で残りの m 項の添字の付け替えを {1,…,m} の上の写像として定める def_bijection_composed_with_index_skipping_map が、値が {1,…,m} に入ることに使うので足した。Lean は Ising2D.bijection_comp_skipIndex_ne_last（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimBijectionComposedWithIndexSkippingMap.lean）。数値検証: sagemath/check/bijection_composed_with_index_skipping_map_stays_in_lower_indices/。",
      ],
    },
  },

  {
    id: "calc_formulae_definition_bijection_composed_with_index_skipping_map",
    kind: "definition",
    title: { text: "Map that skips the index sent to the last index and then applies the bijection" },
    labels: ["def_bijection_composed_with_index_skipping_map"],
    lean: ["Ising2D.bijectionCompSkipIndex", "Ising2D.bijectionCompSkipIndex_castSucc"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`\pi : \{1,\dots,m+1\} \to \{1,\dots,m+1\}`),
        " be a bijection, let ",
        math(String.raw`k \in \{1,\dots,m+1\}`),
        " be the index with ",
        math(String.raw`\pi(k) = m+1`),
        ", and let ",
        math(String.raw`\delta^{m}_{k}`),
        " be as in ",
        ref("def_index_skipping_map"),
        ". Define the map ",
        math(String.raw`\tau^{\pi}_{k} : \{1,\dots,m\} \to \{1,\dots,m\}`),
        " by",
      ]),
      displayMath(String.raw`\tau^{\pi}_{k}(j) := \pi(\delta^{m}_{k}(j))`),
      paragraph([
        "That its values lie in ",
        math(String.raw`\{1,\dots,m\}`),
        " follows from ",
        ref("bijection_composed_with_index_skipping_map_stays_in_lower_indices"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。実数の有限和が添字の全単射による付け替えで変わらないことを m についての帰納法で示すとき、m → m+1 の段で、π(k) = m+1 の項を末尾へ移した残りの m 項の添字の付け替えとして帰納法の仮定に渡すので足した。Lean は Ising2D.bijectionCompSkipIndex（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimBijectionComposedWithIndexSkippingMap.lean）。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_bijection_composed_with_index_skipping_map_is_bijective",
    kind: "claim",
    title: { text: "The map that skips the index sent to the last index and then applies the bijection is a bijection" },
    labels: ["bijection_composed_with_index_skipping_map_is_bijective"],
    lean: ["Ising2D.bijectionCompSkipIndex_bijective"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`\pi : \{1,\dots,m+1\} \to \{1,\dots,m+1\}`),
        " be a bijection, let ",
        math(String.raw`k \in \{1,\dots,m+1\}`),
        " be the index with ",
        math(String.raw`\pi(k) = m+1`),
        ", let ",
        math(String.raw`\delta^{m}_{k}`),
        " be as in ",
        ref("def_index_skipping_map"),
        ", and let ",
        math(String.raw`\tau^{\pi}_{k}`),
        " be as in ",
        ref("def_bijection_composed_with_index_skipping_map"),
        ". Then ",
        math(String.raw`\tau^{\pi}_{k} : \{1,\dots,m\} \to \{1,\dots,m\}`),
        " is a bijection.",
      ]),
    ],
    proof: [
      paragraph([
        "We show injectivity. Suppose ",
        math(String.raw`j, j' \in \{1,\dots,m\}`),
        " satisfy ",
        math(String.raw`\tau^{\pi}_{k}(j) = \tau^{\pi}_{k}(j')`),
        ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
\pi(\delta^{m}_{k}(j))
&= \tau^{\pi}_{k}(j)
&&\bigl(\because\ \blkref{def_bijection_composed_with_index_skipping_map}\ \text{from right to left}\bigr)\\
&= \tau^{\pi}_{k}(j')
&&\bigl(\because\ \text{assumption}\bigr)\\
&= \pi(\delta^{m}_{k}(j'))
&&\bigl(\because\ \blkref{def_bijection_composed_with_index_skipping_map}\bigr)
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`\pi`),
        " is injective, ",
        math(String.raw`\delta^{m}_{k}(j) = \delta^{m}_{k}(j')`),
        ", and by ",
        ref("index_skipping_map_is_injective"),
        ", ",
        math(String.raw`j = j'`),
        ".",
      ]),
      paragraph([
        "We show surjectivity. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        ". Since ",
        math(String.raw`\pi`),
        " is surjective, there exists ",
        math(String.raw`p \in \{1,\dots,m+1\}`),
        " with ",
        math(String.raw`\pi(p) = i`),
        ". Suppose ",
        math(String.raw`p = k`),
        ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
i
&= \pi(p)
&&\bigl(\because\ \pi(p) = i\bigr)\\
&= \pi(k)
&&\bigl(\because\ p = k\bigr)\\
&= m+1
&&\bigl(\because\ \pi(k) = m+1\bigr)
\end{aligned}`),
      paragraph([
        ", which contradicts ",
        math(String.raw`i \leq m`),
        "; hence ",
        math(String.raw`p \neq k`),
        ". By ",
        ref("index_skipping_map_reaches_every_other_index"),
        ", there exists ",
        math(String.raw`j \in \{1,\dots,m\}`),
        " with ",
        math(String.raw`\delta^{m}_{k}(j) = p`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\tau^{\pi}_{k}(j)
&= \pi(\delta^{m}_{k}(j))
&&\bigl(\because\ \blkref{def_bijection_composed_with_index_skipping_map}\bigr)\\
&= \pi(p)
&&\bigl(\because\ \delta^{m}_{k}(j) = p\bigr)\\
&= i
&&\bigl(\because\ \pi(p) = i\bigr)
\end{aligned}`),
      paragraph(["This completes the proof."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。実数の有限和が添字の全単射による付け替えで変わらないことを m についての帰納法で示すとき、m → m+1 の段で帰納法の仮定を τ^π_k に当てるので足した。Lean は Ising2D.bijectionCompSkipIndex_bijective（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimBijectionComposedWithIndexSkippingMap.lean）。数値検証: sagemath/check/bijection_composed_with_index_skipping_map_is_bijective/。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_sum_of_real_numbers_is_invariant_under_bijective_reindexing",
    kind: "claim",
    title: { text: "A finite sum of real numbers does not change under reindexing by a bijection of the indices" },
    labels: ["finite_sum_of_real_numbers_is_invariant_under_bijective_reindexing"],
    lean: ["Ising2D.finite_sum_of_real_numbers_is_invariant_under_bijective_reindexing"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`a_1,\dots,a_m \in \mathbb{R}`),
        ", and let ",
        math(String.raw`\pi : \{1,\dots,m\} \to \{1,\dots,m\}`),
        " be a bijection. Finite sums are as in ",
        ref("def_finite_sum_of_real_numbers"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m} a_{\pi(j)} = \sum_{j=1}^{m} a_j`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove this by induction on ",
        math(String.raw`m`),
        " (for each ",
        math(String.raw`m`),
        ", we prove the claim for all ",
        math(String.raw`a_1,\dots,a_m \in \mathbb{R}`),
        " and all bijections ",
        math(String.raw`\pi : \{1,\dots,m\} \to \{1,\dots,m\}`),
        "). For ",
        math(String.raw`m = 1`),
        ", since ",
        math(String.raw`\pi(1) \in \{1\}`),
        ", we have ",
        math(String.raw`\pi(1) = 1`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} a_{\pi(j)}
&= a_{\pi(1)}
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&= a_1
&&\bigl(\because\ \pi(1) = 1\bigr)\\
&= \sum_{j=1}^{1} a_j
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "Assume the claim holds for ",
        math(String.raw`m`),
        ", and take ",
        math(String.raw`a_1,\dots,a_{m+1} \in \mathbb{R}`),
        " and a bijection ",
        math(String.raw`\pi : \{1,\dots,m+1\} \to \{1,\dots,m+1\}`),
        ". Since ",
        math(String.raw`\pi`),
        " is surjective, there exists ",
        math(String.raw`k \in \{1,\dots,m+1\}`),
        " with ",
        math(String.raw`\pi(k) = m+1`),
        ". Let ",
        math(String.raw`\delta^{m}_{k}`),
        " be as in ",
        ref("def_index_skipping_map"),
        " and ",
        math(String.raw`\tau^{\pi}_{k} : \{1,\dots,m\} \to \{1,\dots,m\}`),
        " as in ",
        ref("def_bijection_composed_with_index_skipping_map"),
        ". For ",
        math(String.raw`j \in \{1,\dots,m+1\}`),
        ", put ",
        math(String.raw`b_j := a_{\pi(j)}`),
        " (",
        math(String.raw`b_j \in \mathbb{R}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} a_{\pi(j)}
&= \sum_{j=1}^{m+1} b_j
&&\bigl(\because\ b_j\ \text{as defined above}\bigr)\\
&= \Bigl(\sum_{j=1}^{m} b_{\delta^{m}_{k}(j)}\Bigr) + b_k
&&\bigl(\because\ \blkref{finite_sum_of_real_numbers_moves_one_term_to_end}\bigr)\\
&= \Bigl(\sum_{j=1}^{m} a_{\pi(\delta^{m}_{k}(j))}\Bigr) + a_{\pi(k)}
&&\bigl(\because\ b_j\ \text{as defined above}\bigr)\\
&= \Bigl(\sum_{j=1}^{m} a_{\tau^{\pi}_{k}(j)}\Bigr) + a_{\pi(k)}
&&\bigl(\because\ \blkref{def_bijection_composed_with_index_skipping_map}\ \text{from right to left, applied to each term}\bigr)\\
&= \Bigl(\sum_{j=1}^{m} a_{\tau^{\pi}_{k}(j)}\Bigr) + a_{m+1}
&&\bigl(\because\ \pi(k) = m+1\bigr)\\
&= \Bigl(\sum_{j=1}^{m} a_j\Bigr) + a_{m+1}
&&\bigl(\because\ \text{induction hypothesis (for }a_1,\dots,a_m\ \text{and, by }\blkref{bijection_composed_with_index_skipping_map_is_bijective}\ \text{, the bijection}\ \tau^{\pi}_{k}\ \text{)}\bigr)\\
&= \sum_{j=1}^{m+1} a_j
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph(["This completes the induction."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 を ε_ℝ で書き直すときに ‖ε_ℝu‖ = ‖u‖ を示すのに、二乗の和の添字を π(k) := ord(-ord^{-1}(k)) で付け替えるので足した。Lean は Ising2D.finite_sum_of_real_numbers_is_invariant_under_bijective_reindexing（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimFiniteSumOfRealNumbersReindexedByBijection.lean）、必要十分版は Ising2D.NecSuf.finite_sum_reindex_bijective'（NecSuf/FiniteSumReindexedByBijection.lean）。数値検証: sagemath/check/finite_sum_of_real_numbers_is_invariant_under_bijective_reindexing/。",
      ],
    },
  },

  {
    id: "calc_formulae_definition_real_absolute_value",
    kind: "definition",
    title: { text: "Absolute value of a real number" },
    labels: ["def_real_absolute_value"],
    lean: ["Ising2D.real_abs_of_nonneg_and_of_neg"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`q \in \mathbb{R}`),
        ", we define the absolute value of a real number ",
        math(String.raw`|q| \in \mathbb{R}`),
        " by",
      ]),
      displayMath(String.raw`|q| :=
\begin{cases}
q & (q \geq 0),\\
-q & (q < 0)
\end{cases}`),
      paragraph([
        "(",
        math(String.raw`-q`),
        " is the negation in ",
        math(String.raw`\mathbb{R}`),
        "). If ",
        math(String.raw`q \geq 0`),
        ", then ",
        math(String.raw`|q| = q \geq 0`),
        ", and if ",
        math(String.raw`q < 0`),
        ", then ",
        math(String.raw`|q| = -q > 0`),
        ", so ",
        math(String.raw`|q| \in \mathbb{R}_{\geq 0}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。本文の各所が「実数の絶対値の定め方」を名前だけで使っていたが、引ける定義のブロックが無かった。def_rayleigh_sup の上に有界であることの鎖を引ける形にするために足した主張（real_number_is_at_most_its_absolute_value ほか）が引けるよう、先に置いた。既存の名前だけの箇所は、それぞれのブロックを扱うときに参照へ替える。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_real_number_is_at_most_its_absolute_value",
    kind: "claim",
    title: { text: "A real number is at most its absolute value" },
    labels: ["real_number_is_at_most_its_absolute_value"],
    lean: ["Ising2D.real_number_is_at_most_its_absolute_value"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`q \in \mathbb{R}`),
        ", and let ",
        math(String.raw`|\cdot|`),
        " be the absolute value of a real number in ",
        ref("def_real_absolute_value"),
        ". Then",
      ]),
      displayMath(String.raw`q \leq |q|`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "If ",
        math(String.raw`q \geq 0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
q
&= |q|
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (q \geq 0)\bigr)
\end{aligned}`),
      paragraph([
        "holds. If ",
        math(String.raw`q < 0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
q
&< 0
&&\bigl(\because\ q < 0\bigr)\\
&< -q
&&\bigl(\because\ q < 0\ \text{with both sides negated}\bigr)\\
&= |q|
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (q < 0)\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。def_rayleigh_sup の上に有界であることの鎖が、𝓡 の元 x^⊤Wx をその絶対値で上から抑える段を書いていなかったので、その段と real_abs_triangle_inequality の証明から引けるよう足した。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_negative_absolute_value_is_at_most_real_number",
    kind: "claim",
    title: { text: "The negation of the absolute value is at most the real number" },
    labels: ["negative_absolute_value_is_at_most_real_number"],
    lean: ["Ising2D.negative_absolute_value_is_at_most_real_number"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`q \in \mathbb{R}`),
        ", and let ",
        math(String.raw`|\cdot|`),
        " be the absolute value of a real number in ",
        ref("def_real_absolute_value"),
        ". Then",
      ]),
      displayMath(String.raw`-|q| \leq q`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "If ",
        math(String.raw`q \geq 0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
-|q|
&= -q
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (q \geq 0)\bigr)\\
&\leq 0
&&\bigl(\because\ q \geq 0\ \text{with both sides negated}\bigr)\\
&\leq q
&&\bigl(\because\ q \geq 0\bigr)
\end{aligned}`),
      paragraph([
        "holds. If ",
        math(String.raw`q < 0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
-|q|
&= -(-q)
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (q < 0)\bigr)\\
&= q
&&\bigl(\because\ \mathbb{R}\ \text{:}\ -(-q) = q\text{. }\blkref{real_double_negation}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。real_abs_triangle_inequality の証明（a + b < 0 の場合）から引けるよう足した。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_real_absolute_value_of_nonpositive",
    kind: "claim",
    title: { text: "The absolute value of a real number at most 0 is its negation" },
    labels: ["real_absolute_value_of_nonpositive"],
    lean: ["Ising2D.real_absolute_value_of_nonpositive"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`q \in \mathbb{R}`),
        " satisfy ",
        math(String.raw`q \leq 0`),
        ", and let ",
        math(String.raw`|\cdot|`),
        " be the absolute value of a real number in ",
        ref("def_real_absolute_value"),
        ". Then",
      ]),
      displayMath(String.raw`|q| = -q`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "If ",
        math(String.raw`q < 0`),
        ", this is exactly ",
        ref("def_real_absolute_value"),
        " (",
        math(String.raw`q < 0`),
        "). If ",
        math(String.raw`q = 0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
|q|
&= q
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (q \geq 0)\bigr)\\
&= 0
&&\bigl(\because\ q = 0\bigr)\\
&= -0
&&\bigl(\because\ \blkref{real_negation_of_zero_is_zero}\ \text{from right to left}\bigr)\\
&= -q
&&\bigl(\because\ q = 0\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。real_abs_of_product の証明で ab ≤ 0 の場合の絶対値を出す段から引けるよう足した。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: q = 0 の鎖の 3 行目の名前だけの根拠「ℝ で −0 = 0」を real_negation_of_zero_is_zero を右辺から左辺へ当てる参照に替えた。式は不変。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_real_abs_triangle_inequality",
    kind: "claim",
    title: { text: "Triangle inequality for the absolute value of real numbers" },
    labels: ["real_abs_triangle_inequality"],
    lean: ["Ising2D.real_abs_triangle_inequality"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`a, b \in \mathbb{R}`),
        ", and let ",
        math(String.raw`|\cdot|`),
        " be the absolute value of a real number in ",
        ref("def_real_absolute_value"),
        ". Then",
      ]),
      displayMath(String.raw`|a + b| \leq |a| + |b|`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "By ",
        ref("real_number_is_at_most_its_absolute_value"),
        " (",
        math(String.raw`q \to a`),
        ", ",
        math(String.raw`q \to b`),
        "), ",
        math(String.raw`a \leq |a|`),
        " and ",
        math(String.raw`b \leq |b|`),
        ". Also,",
      ]),
      displayMath(String.raw`\begin{aligned}
-a
&\leq -(-|a|)
&&\bigl(\because\ \blkref{negative_absolute_value_is_at_most_real_number}\ (q \to a)\ \text{:}\ -|a| \leq a\ \text{with both sides negated}\bigr)\\
&= |a|
&&\bigl(\because\ \mathbb{R}\ \text{:}\ -(-|a|) = |a|\text{. }\blkref{real_double_negation}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-b
&\leq -(-|b|)
&&\bigl(\because\ \blkref{negative_absolute_value_is_at_most_real_number}\ (q \to b)\ \text{:}\ -|b| \leq b\ \text{with both sides negated}\bigr)\\
&= |b|
&&\bigl(\because\ \mathbb{R}\ \text{:}\ -(-|b|) = |b|\text{. }\blkref{real_double_negation}\bigr)
\end{aligned}`),
      paragraph([
        "hold. If ",
        math(String.raw`a + b \geq 0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
|a + b|
&= a + b
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (a + b \geq 0)\bigr)\\
&\leq |a| + b
&&\bigl(\because\ a \leq |a|\ \text{with}\ b\ \text{added to both sides}\bigr)\\
&\leq |a| + |b|
&&\bigl(\because\ b \leq |b|\ \text{with}\ |a|\ \text{added to both sides}\bigr)
\end{aligned}`),
      paragraph([
        "holds. If ",
        math(String.raw`a + b < 0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
|a + b|
&= -(a + b)
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (a + b < 0)\bigr)\\
&= (-a) + (-b)
&&\bigl(\because\ \blkref{real_negation_of_sum_is_sum_of_negations}\ (x \to a,\ y \to b)\bigr)\\
&\leq |a| + (-b)
&&\bigl(\because\ -a \leq |a|\ \text{with}\ -b\ \text{added to both sides}\bigr)\\
&\leq |a| + |b|
&&\bigl(\because\ -b \leq |b|\ \text{with}\ |a|\ \text{added to both sides}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。finite_sum_of_real_numbers_triangle_inequality の帰納法の段から引けるよう足した（def_rayleigh_sup の上に有界であることの鎖が「有限和の三角不等式」を名前だけで使っていた）。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: a + b < 0 の場合の根拠「ℝ で −(a+b) = (−a)+(−b)」を、この回に足した主張 real_negation_of_sum_is_sum_of_negations（x → a, y → b）の参照にした（文書の並びでは後ろのファイルのブロック。依存先にこの主張は無く循環しない）。式・鎖の両端・段数は不変。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_real_abs_of_product",
    kind: "claim",
    title: { text: "The absolute value of a product of real numbers is the product of the absolute values" },
    labels: ["real_abs_of_product"],
    lean: ["Ising2D.real_abs_of_product"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`a, b \in \mathbb{R}`),
        ", and let ",
        math(String.raw`|\cdot|`),
        " be the absolute value of a real number in ",
        ref("def_real_absolute_value"),
        ". Then",
      ]),
      displayMath(String.raw`|ab| = |a|\,|b|`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We distinguish 4 cases by the signs of ",
        math(String.raw`a`),
        " and ",
        math(String.raw`b`),
        ". The case ",
        math(String.raw`a \geq 0`),
        " and ",
        math(String.raw`b \geq 0`),
        ": since a product of nonnegative real numbers is nonnegative, ",
        math(String.raw`ab \geq 0`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
|ab|
&= ab
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (ab \geq 0)\bigr)\\
&= |a|\,b
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (a \geq 0)\bigr)\\
&= |a|\,|b|
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (b \geq 0)\bigr)
\end{aligned}`),
      paragraph([
        "The case ",
        math(String.raw`a \geq 0`),
        " and ",
        math(String.raw`b < 0`),
        ": since ",
        math(String.raw`-b > 0`),
        ", we have ",
        math(String.raw`a(-b) \geq 0`),
        " as a product of nonnegative real numbers.",
      ]),
      displayMath(String.raw`\begin{aligned}
ab
&= -(-(ab))
&&\bigl(\because\ \blkref{real_double_negation}\ \text{:}\ -(-a) = a\ \text{with its letter renamed to}\ p\ \text{, that is,}\ -(-p) = p\ (p \to ab)\ \text{, from right to left}\bigr)\\
&= -(a(-b))
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to a,\ t \to b)\ \text{from right to left}\bigr)\\
&\leq 0
&&\bigl(\because\ a(-b) \geq 0\ \text{with both sides negated}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
|ab|
&= -(ab)
&&\bigl(\because\ \blkref{real_absolute_value_of_nonpositive}\ (q \to ab)\bigr)\\
&= a(-b)
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to a,\ t \to b)\ \text{from right to left}\bigr)\\
&= |a|\,(-b)
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (a \geq 0)\bigr)\\
&= |a|\,|b|
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (b < 0)\bigr)
\end{aligned}`),
      paragraph([
        "The case ",
        math(String.raw`a < 0`),
        " and ",
        math(String.raw`b \geq 0`),
        ": since ",
        math(String.raw`-a > 0`),
        ", we have ",
        math(String.raw`(-a)b \geq 0`),
        " as a product of nonnegative real numbers.",
      ]),
      displayMath(String.raw`\begin{aligned}
ab
&= -(-(ab))
&&\bigl(\because\ \blkref{real_double_negation}\ \text{:}\ -(-a) = a\ \text{with its letter renamed to}\ p\ \text{, that is,}\ -(-p) = p\ (p \to ab)\ \text{, from right to left}\bigr)\\
&= -((-a)b)
&&\bigl(\because\ \blkref{real_negation_times_is_negation_of_product}\ (x \to a,\ t \to b)\ \text{from right to left}\bigr)\\
&\leq 0
&&\bigl(\because\ (-a)b \geq 0\ \text{with both sides negated}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
|ab|
&= -(ab)
&&\bigl(\because\ \blkref{real_absolute_value_of_nonpositive}\ (q \to ab)\bigr)\\
&= (-a)\,b
&&\bigl(\because\ \blkref{real_negation_times_is_negation_of_product}\ (x \to a,\ t \to b)\ \text{from right to left}\bigr)\\
&= |a|\,b
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (a < 0)\bigr)\\
&= |a|\,|b|
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (b \geq 0)\bigr)
\end{aligned}`),
      paragraph([
        "The case ",
        math(String.raw`a < 0`),
        " and ",
        math(String.raw`b < 0`),
        ": we have ",
        math(String.raw`-a > 0`),
        " and ",
        math(String.raw`-b > 0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
ab
&= (-a)(-b)
&&\bigl(\because\ \blkref{real_negation_times_negation_is_product}\ (a \to a,\ b \to b)\ \text{from right to left}\bigr)\\
&\geq 0
&&\bigl(\because\ -a > 0,\ -b > 0\ \text{, so it is a product of nonnegative real numbers}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
|ab|
&= ab
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (ab \geq 0)\bigr)\\
&= (-a)(-b)
&&\bigl(\because\ \blkref{real_negation_times_negation_is_product}\ (a \to a,\ b \to b)\ \text{from right to left}\bigr)\\
&= |a|\,(-b)
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (a < 0)\bigr)\\
&= |a|\,|b|
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (b < 0)\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。def_rayleigh_sup の上に有界であることの鎖が「積の絶対値」を名前だけで使っていたので、引けるよう足した。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: −(ab) = (−a)b の行の根拠「ℝ で −(ab) = (−a)b」を、主張 real_negation_times_is_negation_of_product（x → a, t → b を右辺から左辺へ。文書の並びでは後ろのブロック。依存先にこの主張は無く循環しない）の参照にした。式・鎖の両端・段数は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: a ≥ 0 かつ b < 0 の鎖の −(ab) = a(−b) の行の根拠「ℝ で −(ab) = a(−b)」を、主張 real_times_negation_is_negation_of_product（x → a, t → b を右辺から左辺へ）の参照にした（文書の並びでは後ろのブロック。依存先にこの主張は無く循環しない）。式・鎖の両端・段数は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: a ≥ 0 かつ b < 0、a < 0 かつ b ≥ 0 の前置きが ab = −(a(−b))・ab = −((−a)b) を根拠なしに書いていた（(−x)t = −(xt) または x(−t) = −(xt) と −(−y) = y を一度に使う）ので、それぞれ ab から始めて ≤ 0 に着く 3 行の鎖（real_double_negation の文字を p に替えた −(−p) = p を右辺から左辺へ、real_times_negation_is_negation_of_product または real_negation_times_is_negation_of_product を右辺から左辺へ、両辺の符号の反転）に割った。a < 0 かつ b < 0 の前置きを ab = (−a)(−b) ≥ 0 の 2 行の鎖にし、その 1 行目と |ab| の鎖の 2 行目の「ℝ で ab = (−a)(−b)」を real_negation_times_negation_is_product（右辺から左辺へ）の参照にした。いずれも文書の並びでは後ろのブロックで、依存先にこの主張は無く循環しない。主張・各場合の |ab| の鎖は不変。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_square_of_real_number_is_product",
    kind: "claim",
    title: { text: "The square of a real number equals the product of two copies of that real number" },
    labels: ["square_of_real_number_is_product"],
    lean: ["Ising2D.square_of_real_number_is_product"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`r \in \mathbb{R}`),
        ". The square ",
        math(String.raw`r^2`),
        " is the power in ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        "), and the product is the product in ",
        math(String.raw`\mathbb{R}`),
        ". Then",
      ]),
      displayMath(String.raw`r^2 = r\,r`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
r^2
&= r^1\,r
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ (a \to r,\ m \to 1)\bigr)\\
&= (r^0\,r)\,r
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ (a \to r,\ m \to 0)\bigr)\\
&= (1\,r)\,r
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^0 := 1\ (a \to r)\bigr)\\
&= r\,r
&&\bigl(\because\ 1\ \text{in}\ \mathbb{R}\ \text{is the multiplicative identity}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。本文の実数の二乗が、ブロックごとにその場で置く r^2 := rr と def_power_of_real_number の冪の 2 つの意味で同じ記号を使っていた（記号の濫用）ので、二乗を def_power_of_real_number の冪に一本化し、積の形はこの主張から引くようにした。Lean は Ising2D.square_of_real_number_is_product（MathematicalTools/TrigonometricEstimatesFiniteSumsAndIntegrals/ClaimSquareOfRealNumberIsProduct.lean）。数値検証: sagemath/check/square_of_real_number_is_product/。引く def_power_of_real_number は 020_critical_point.ts にあり、文書の並びでは後に来る（power_of_real_one_is_one と同じ扱い）。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_square_of_real_absolute_value",
    kind: "claim",
    title: { text: "The square of the absolute value of a real number equals the square of the real number" },
    labels: ["square_of_real_absolute_value"],
    lean: ["Ising2D.square_of_real_absolute_value"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`q \in \mathbb{R}`),
        ", and let ",
        math(String.raw`|\cdot|`),
        " be the absolute value of a real number in ",
        ref("def_real_absolute_value"),
        "; the square is the power in ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        "). Then",
      ]),
      displayMath(String.raw`|q|^2 = q^2`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "The case ",
        math(String.raw`q \geq 0`),
        ":",
      ]),
      displayMath(String.raw`\begin{aligned}
|q|^2
&= q^2
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (q \geq 0)\bigr)
\end{aligned}`),
      paragraph([
        "The case ",
        math(String.raw`q < 0`),
        ":",
      ]),
      displayMath(String.raw`\begin{aligned}
|q|^2
&= (-q)^2
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (q < 0)\bigr)\\
&= (-q)(-q)
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to -q)\bigr)\\
&= q\,q
&&\bigl(\because\ \mathbb{R}\ \text{:}\ (-a)(-b) = ab\ (a, b \to q)\text{. }\blkref{real_negation_times_negation_is_product}\bigr)\\
&= q^2
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to q)\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_matrix_norm（K = ℝ）のノルムの二乗は成分の絶対値の二乗の和なので、成分の二乗の評価（square_of_real_sum_is_at_most_twice_sum_of_squares）へ渡すために足した。norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four が引く。数値検証: sagemath/check/square_of_real_absolute_value/。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 二乗をその場の r^2 := rr から def_power_of_real_number の冪に替え、積の形へ開く行を square_of_real_number_is_product で引く行として足した（記号の濫用の解消）。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_square_of_real_sum_is_at_most_twice_sum_of_squares",
    kind: "claim",
    title: { text: "The square of the sum of two real numbers is at most twice the sum of their squares" },
    labels: ["square_of_real_sum_is_at_most_twice_sum_of_squares"],
    lean: ["Ising2D.square_of_real_sum_is_at_most_twice_sum_of_squares"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`a, b \in \mathbb{R}`),
        ". The square is the power in ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        "). Then",
      ]),
      displayMath(String.raw`(a + b)^2 \leq 2a^2 + 2b^2`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "First, we prove ",
        math(String.raw`0 \leq (a - b)^2`),
        ".",
      ]),
      paragraph([
        "If ",
        math(String.raw`0 \leq a-b`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
0 &\leq (a-b)(a-b)
&&\bigl(\because\ \mathbb{R}\ \text{has multiplication compatible with its order}\bigr)\\
&= (a-b)^2
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`a-b<0`),
        ", then the total order on the reals gives ",
        math(String.raw`a-b\leq 0`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
0 &= (a-b) + (-(a-b))
&&\bigl(\because\ \mathbb{R}\ \text{has additive inverses, from right to left}\bigr)\\
&\leq 0 + (-(a-b))
&&\bigl(\because\ a-b\leq 0\ \text{and}\ \mathbb{R}\ \text{has addition compatible with its order}\bigr)\\
&= -(a-b)
&&\bigl(\because\ \mathbb{R}\ \text{has an additive identity}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
0 &\leq (-(a-b))(-(a-b))
&&\bigl(\because\ \mathbb{R}\ \text{has multiplication compatible with its order}\bigr)\\
&= (a-b)(a-b)
&&\bigl(\because\ \blkref{real_negation_times_negation_is_product}\ (r,s\to a-b)\bigr)\\
&= (a-b)^2
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ \text{from right to left}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
(a + b)^2
&= (a + b)^2 + 0
&&\bigl(\because\ 0\ \text{in}\ \mathbb{R}\ \text{is the additive identity}\bigr)\\
&\leq (a + b)^2 + (a - b)^2
&&\bigl(\because\ \text{the above}\ 0 \leq (a - b)^2\ \text{and, in}\ \mathbb{R}\ \text{, the compatibility of the order with addition}\ (x \leq y \Rightarrow c + x \leq c + y)\ (c \to (a + b)^2)\bigr)\\
&= (a + b)(a + b) + (a - b)(a - b)
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to a + b,\ r \to a - b)\ \text{applied at 2 places simultaneously}\bigr)\\
&= \bigl(aa + ab + ba + bb\bigr) + \bigl(aa - ab - ba + bb\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: expansion by distributivity, applied at 2 places simultaneously}\bigr)\\
&= \bigl(a^2 + ab + ba + b^2\bigr) + \bigl(a^2 - ab - ba + b^2\bigr)
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to a,\ r \to b)\ \text{from right to left, applied at 4 places simultaneously}\bigr)\\
&= 2a^2 + 2b^2
&&\bigl(\because\ \mathbb{R}\ \text{: computation with addition and subtraction}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 の ‖v‖^2 ≤ 4 を、成分ごとの評価 |v_k|^2 ≤ 2|u_k|^2 + 2|(ε_ℝu)_k|^2 から示すために足した。norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four が引く。数値検証: sagemath/check/square_of_real_sum_is_at_most_twice_sum_of_squares/。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 二乗をその場の r^2 := rr から def_power_of_real_number の冪に替え、積の形へ開く行を square_of_real_number_is_product で引く行として足した（記号の濫用の解消）。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_sum_of_real_numbers_triangle_inequality",
    kind: "claim",
    title: { text: "Triangle inequality for finite sums of real numbers" },
    labels: ["finite_sum_of_real_numbers_triangle_inequality"],
    lean: ["Ising2D.finite_sum_of_real_numbers_triangle_inequality", "Ising2D.finite_sum_of_real_numbers_triangle_inequality_succ", "Ising2D.finite_sum_of_real_numbers_triangle_inequality_fintype"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`a_1,\dots,a_m \in \mathbb{R}`),
        ". Finite sums are those of ",
        ref("def_finite_sum_of_real_numbers"),
        ", and ",
        math(String.raw`|\cdot|`),
        " is the absolute value of a real number in ",
        ref("def_real_absolute_value"),
        ". Then",
      ]),
      displayMath(String.raw`\left|\sum_{j=1}^{m} a_j\right| \leq \sum_{j=1}^{m} |a_j|`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We use induction on ",
        math(String.raw`m`),
        ". If ",
        math(String.raw`m = 1`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\left|\sum_{j=1}^{1} a_j\right|
&= |a_1|
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&= \sum_{j=1}^{1} |a_j|
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to |a_j|)\bigr)
\end{aligned}`),
      paragraph([
        ", so the claim holds. Assume that it holds for ",
        math(String.raw`m`),
        ", and take ",
        math(String.raw`a_1,\dots,a_{m+1} \in \mathbb{R}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\left|\sum_{j=1}^{m+1} a_j\right|
&= \left|\Bigl(\sum_{j=1}^{m} a_j\Bigr) + a_{m+1}\right|
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&\leq \left|\sum_{j=1}^{m} a_j\right| + |a_{m+1}|
&&\bigl(\because\ \blkref{real_abs_triangle_inequality}\ (a \to \textstyle\sum_{j=1}^{m} a_j,\ b \to a_{m+1})\bigr)\\
&\leq \Bigl(\sum_{j=1}^{m} |a_j|\Bigr) + |a_{m+1}|
&&\bigl(\because\ \text{adding}\ |a_{m+1}|\ \text{to both sides of the induction hypothesis}\bigr)\\
&= \sum_{j=1}^{m+1} |a_j|
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ (r_j \to |a_j|)\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。def_rayleigh_sup の上に有界であることの鎖が「有限和の三角不等式」を名前だけで使っていたので、引けるよう足した。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_finite_sum_of_real_numbers_is_monotone",
    kind: "claim",
    title: { text: "Termwise inequalities carry over to finite sums of real numbers" },
    labels: ["finite_sum_of_real_numbers_is_monotone"],
    lean: ["Ising2D.finite_sum_of_real_numbers_is_monotone", "Ising2D.finite_sum_of_real_numbers_is_monotone_succ", "Ising2D.finite_sum_of_real_numbers_is_monotone_fintype"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`a_1,\dots,a_m, b_1,\dots,b_m \in \mathbb{R}`),
        " satisfy ",
        math(String.raw`a_j \leq b_j`),
        " for all ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ". Finite sums are those of ",
        ref("def_finite_sum_of_real_numbers"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m} a_j \leq \sum_{j=1}^{m} b_j`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We use induction on ",
        math(String.raw`m`),
        ". If ",
        math(String.raw`m = 1`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} a_j
&= a_1
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&\leq b_1
&&\bigl(\because\ \text{the assumption}\ a_1 \leq b_1\bigr)\\
&= \sum_{j=1}^{1} b_j
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assume that the claim holds for ",
        math(String.raw`m`),
        ", and let ",
        math(String.raw`a_1,\dots,a_{m+1}, b_1,\dots,b_{m+1} \in \mathbb{R}`),
        " satisfy ",
        math(String.raw`a_j \leq b_j`),
        " for all ",
        math(String.raw`j \in \{1,\dots,m+1\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} a_j
&= \Bigl(\sum_{j=1}^{m} a_j\Bigr) + a_{m+1}
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)\\
&\leq \Bigl(\sum_{j=1}^{m} b_j\Bigr) + a_{m+1}
&&\bigl(\because\ \text{the induction hypothesis (for }a_1,\dots,a_m\ \text{and}\ b_1,\dots,b_m\text{) with}\ a_{m+1}\ \text{added to both sides}\bigr)\\
&\leq \Bigl(\sum_{j=1}^{m} b_j\Bigr) + b_{m+1}
&&\bigl(\because\ a_{m+1} \leq b_{m+1}\ \text{with}\ \textstyle\sum_{j=1}^{m} b_j\ \text{added to both sides}\bigr)\\
&= \sum_{j=1}^{m+1} b_j
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。def_rayleigh_sup の上に有界であることの鎖が「|x_i| ≤ 1, |x_j| ≤ 1」の名前だけで項ごとの評価を有限和へ移していたので、引けるよう足した。",
      ],
    },
  },

  {
    id: "calc_formulae_claim_real_inclusion_preserves_product",
    kind: "claim",
    title: { text: "The inclusion of a product of real numbers equals the product of the inclusions" },
    labels: ["real_inclusion_preserves_product"],
    lean: ["Ising2D.real_inclusion_mul"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`a, b \in \mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`a_{\mathbb{C}}\, b_{\mathbb{C}} = (ab)_{\mathbb{C}}`),
      paragraph([
        "holds. Here ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", and the product on the left-hand side is the product of ",
        ref("definition_of_cc"),
        ".",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
a_{\mathbb{C}}\, b_{\mathbb{C}}
&= (a, 0)\,(b, 0)
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= (a b - 0\cdot 0,\ a\cdot 0 + 0\cdot b)
&&(\because\ \blkref{definition_of_cc}\ \text{(the product)})\\
&= (a b - 0\cdot 0,\ 0 + 0\cdot b)
&&(\because\ \blkref{real_times_zero_is_zero}\ (x \to a))\\
&= (a b - 0,\ 0 + 0)
&&(\because\ \blkref{real_zero_times_is_zero}\ \text{at 2 places}\ (x \to 0,\ x \to b))\\
&= (a b,\ 0 + 0)
&&(\because\ \blkref{real_minus_zero_is_self}\ (a \to a b))\\
&= (a b,\ 0)
&&(\because\ \mathbb{R}\ \text{:}\ 0 + 0 = 0)\\
&= (ab)_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。first_transfer_matrix_pauli_form の証明の D の対角成分と成分の一致の鎖が、包含と ℂ の積の定義を開いて計算する段を一行で使っていたので、主張にして引けるようにした。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 3 行目の名前だけの根拠「ℝ で x·0 = 0 と 0·x = 0（ℝ は体）を 3 箇所へ適用」（2 つの事実を 1 行で使っていた）を、real_times_zero_is_zero（x → a）の行と real_zero_times_is_zero を 2 箇所へ（x → 0, x → b）の行に割った（鎖の両端は不変）。2 つの主張は後ろのファイル 000_calculation_formulae_20_29.ts にあり、ここからは前方参照になる（検査は落とさない。置き場は状態台帳の定義より前の参照の件で扱う）。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 5 行目の名前だけの根拠「ℝ で x − 0 = x と 0 + 0 = 0」（2 つの事実を 1 行で使っていた）を、real_minus_zero_is_self（a → ab）の行と「ℝ で 0 + 0 = 0」の行に割った（鎖の両端は不変）。real_minus_zero_is_self も後ろのファイル 000_calculation_formulae_20_29.ts にあり、前方参照になる。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_real_inclusion_preserves_difference",
    kind: "claim",
    title: { text: "The inclusion of a difference of real numbers equals the difference of the inclusions" },
    labels: ["real_inclusion_preserves_difference"],
    lean: ["Ising2D.real_inclusion_sub"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`y, z \in \mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`y_{\mathbb{C}} - z_{\mathbb{C}} = (y - z)_{\mathbb{C}}`),
      paragraph([
        "holds. Here ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", the difference on the left-hand side is the difference of ",
        ref("def_complex_difference"),
        ", and the difference on the right-hand side is the difference of ",
        ref("def_real_difference"),
        ".",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
y_{\mathbb{C}} - z_{\mathbb{C}}
&= y_{\mathbb{C}} + \bigl(-z_{\mathbb{C}}\bigr)
&&(\because\ \blkref{def_complex_difference})\\
&= y_{\mathbb{C}} + (-1_{\mathbb{C}})\,z_{\mathbb{C}}
&&(\because\ \blkref{multiply_by_minus_one})\\
&= y_{\mathbb{C}} + (-1)_{\mathbb{C}}\,z_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{:}\ -1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(-1) = (-1)_{\mathbb{C}})\\
&= y_{\mathbb{C}} + \bigl((-1)\,z\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product})\\
&= \bigl(y + (-1)\,z\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum})\\
&= \bigl(y + (-z)\bigr)_{\mathbb{C}}
&&(\because\ \text{the arithmetic operations on real numbers (in the ordered field}\ \mathbb{R}\ \text{,}\ (-1)\,z\ \text{is the additive inverse of}\ z\ \text{, written}\ -z\text{)}\text{. }\blkref{real_minus_one_times_is_negation})\\
&= (y - z)_{\mathbb{C}}
&&(\because\ \blkref{def_real_difference}\ \text{from right to left})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-10（Lean の通しの証明）: 原文（Typst）に対応ブロックは無い。exponential_series_of_even_odd_power_terms の証明の準備にあった同じ 6 行の鎖を主張にし、factorization_of_A_theta_general の Step 2・3 の末尾（ℂ の式を def_A_theta の (1,1)・(2,2) 成分の実数の像へ移す段）からも引けるようにした。準備の 5 行目の根拠「real_inclusion_preserves_finite_sum を 2 項へ当てた」は、2 項の場合そのものの real_inclusion_preserves_sum にした。",
        "2026-11-10（Lean の通しの証明のゴールラインの確認）: 右辺の差を def_real_difference の差と書き、最後の行「実数の四則」（y + (-1)z = y - z）を、(-1)z を加法の逆元 -z にする行と def_real_difference を右辺から左辺へ当てる行に割った（6 等号から 7 等号）。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_minus_one_times_minus_one_is_one_in_cc",
    kind: "claim",
    title: { tex: String.raw`(-1_{\mathbb{C}})(-1_{\mathbb{C}})=1_{\mathbb{C}}` },
    labels: ["minus_one_times_minus_one_is_one_in_cc"],
    lean: ["Ising2D.complex_minus_one_mul_minus_one"],
    statement: [
      paragraph([
        math(String.raw`-1_{\mathbb{C}}`),
        " is the shorthand ",
        math(String.raw`r_{\mathbb{C}}`),
        " of ",
        ref("inclusion_rr_to_cc"),
        " with ",
        math(String.raw`r = -1`),
        ", and ",
        math(String.raw`1_{\mathbb{C}}`),
        " is the same shorthand with ",
        math(String.raw`r = 1`),
        ". The product on the left-hand side is the product of ",
        ref("definition_of_cc"),
        ". Then",
      ]),
      displayMath(String.raw`(-1_{\mathbb{C}})(-1_{\mathbb{C}}) = 1_{\mathbb{C}}`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(-1_{\mathbb{C}})(-1_{\mathbb{C}})
&= (-1)_{\mathbb{C}}\,(-1)_{\mathbb{C}}
&&\bigl(\because\ -1_{\mathbb{C}}\ \text{is, in}\ \blkref{inclusion_rr_to_cc}\ \text{, the shorthand}\ r_{\mathbb{C}}\ \text{with}\ r = -1\bigr)\\
&= \bigl((-1)(-1)\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to -1,\ b \to -1)\bigr)\\
&= (1)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{:}\ (-1)(-1) = 1\ \text{(}\mathbb{R}\ \text{is a field, }\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is, in}\ \blkref{inclusion_rr_to_cc}\ \text{, the shorthand}\ r_{\mathbb{C}}\ \text{with}\ r = 1\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-10（Lean の通しの証明）: 原文（Typst）に対応ブロックは無い。matrix_double_negation の鎖と V1_in_Z_Y_epsilon の Step 0 が ℂ の (-1_ℂ)(-1_ℂ) = 1_ℂ を definition_of_cc の積の名前で根拠にしており、exp_of_negative_i_real_as_cos_minus_i_sin の 2 行目を割るにも -(-b) = b に要るので、主張にして引けるようにした。",
      ],
    },
  },
  {
    id: "calc_formulae_claim_one_plus_one_is_two_in_cc",
    kind: "claim",
    title: { tex: String.raw`1_{\mathbb{C}}+1_{\mathbb{C}}=2_{\mathbb{C}}` },
    labels: ["one_plus_one_is_two_in_cc"],
    lean: ["Ising2D.complex_one_add_one", "Ising2D.complex_one_add_one_eq_ofReal_two"],
    statement: [
      paragraph([
        math(String.raw`1_{\mathbb{C}}`),
        " and ",
        math(String.raw`2_{\mathbb{C}}`),
        " are the shorthand ",
        math(String.raw`r_{\mathbb{C}}`),
        " of ",
        ref("inclusion_rr_to_cc"),
        " with ",
        math(String.raw`r = 1`),
        " and ",
        math(String.raw`r = 2`),
        ", respectively. The sum on the left-hand side is the sum of ",
        ref("definition_of_cc"),
        ". Then",
      ]),
      displayMath(String.raw`1_{\mathbb{C}} + 1_{\mathbb{C}} = 2_{\mathbb{C}}`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
1_{\mathbb{C}} + 1_{\mathbb{C}}
&= (1)_{\mathbb{C}} + (1)_{\mathbb{C}}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is, in}\ \blkref{inclusion_rr_to_cc}\ \text{, the shorthand}\ r_{\mathbb{C}}\ \text{with}\ r = 1\ \text{, at 2 places}\bigr)\\
&= (1 + 1)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a \to 1,\ b \to 1)\bigr)\\
&= (2)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_real_two}\ \text{from right to left}\bigr)\\
&= 2_{\mathbb{C}}
&&\bigl(\because\ 2_{\mathbb{C}}\ \text{is, in}\ \blkref{inclusion_rr_to_cc}\ \text{, the shorthand}\ r_{\mathbb{C}}\ \text{with}\ r = 2\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-10（Lean の通しの証明）: 原文（Typst）に対応ブロックは無い。matrix_sum_with_itself_zero_implies_zero・V1_plus_square_root_property・trace_of_check_number_operator_product・exp_of_negative_i_real_as_cos_minus_i_sin の証明の準備が同じ 4 行の鎖をそれぞれ置いていたので、minus_one_times_minus_one_is_one_in_cc と同じく主張にして引けるようにした。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p51d)。「ℝ で 1 + 1 = 2」の名前だけの根拠の件）: 3 行目 (1 + 1)_ℂ = (2)_ℂ の根拠「ℝ で 1 + 1 = 2」は名前だけだったので、ℝ の 2 を定める def_real_two を右辺から左辺へ当てる参照に替えた（式の両端と主張は不変）。",
      ],
    },
  },
]);
