import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

export default defineBlocks([
  {
    id: "heading_exp_conjugation_proof",
    kind: "heading",
    level: 2,
    origin: { path: "_old/typst/main.typ", ordinal: 7 },
    title: { tex: String.raw`\exp(X) Y \exp(-X) = \exp(\mathrm{ad}(X))(Y) \text{: proof}` },
    labels: [],
  },
  {
    id: "exp_conjugation_definition_complex_conjugate_and_real_part",
    kind: "definition",
    origin: { path: "structured-latex/content/005_exp_conjugation_proof.ts", ordinal: 2 },
    title: { text: "Complex conjugate" },
    labels: ["def_complex_conjugate"],
    lean: ["Ising2D.complex_star_mk"],
    statement: [
      paragraph(["For ", math(String.raw`z=(x,y)\in\mathbf C=\mathbf R^2`), " as in ", ref("definition_of_cc"), ", define"]),
      displayMath(String.raw`\overline z:=(x,-y)\in\mathbf C`),
      paragraph(["The real part has already been defined in ", ref("def_real_imag_parts"), "."]),
    ],
    conversion: { status: "added", notes: ["行列の定義に混在していた複素数だけの演算を先に分離した。"] },
  },
  {
    id: "exp_conjugation_claim_complex_conjugate_of_sum",
    kind: "claim",
    title: { text: "The complex conjugate preserves finite sums" },
    labels: ["complex_conjugate_of_sum"],
    lean: ["Ising2D.complex_conjugate_of_finite_sum_succ", "Ising2D.complex_conjugate_of_add", "Ising2D.complex_conjugate_of_sum_two"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`z_1,\dots,z_m \in \mathbb{C}`),
        ",",
      ]),
      displayMath(String.raw`\overline{\textstyle\sum_{j=1}^{m} z_j} = \textstyle\sum_{j=1}^{m} \overline{z_j}`),
      paragraph([
        "holds. The complex conjugate is that of ",
        ref("def_complex_conjugate"),
        ", and the finite sum is the finite sum of ",
        ref("def_finite_sum_of_complex_numbers"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation (sum of two terms). For ",
        math(String.raw`z = (x,y),\ w = (u,v) \in \mathbb{C}`),
        " (",
        math(String.raw`x,y,u,v \in \mathbb{R}`),
        "; the entries are real numbers because ",
        ref("definition_of_cc"),
        " defines the underlying set of ",
        math(String.raw`\mathbb{C}`),
        " to be ",
        math(String.raw`\mathbf{R}^2`),
        "),",
      ]),
      displayMath(String.raw`\begin{aligned}
\overline{z + w}
&= \overline{(x+u,\ y+v)}
&&(\because\ \blkref{definition_of_cc}\ \text{ (the sum)})\\
&= \bigl(x+u,\ -(y+v)\bigr)
&&(\because\ \blkref{def_complex_conjugate})\\
&= \bigl(x+u,\ (-y)+(-v)\bigr)
&&(\because\ \blkref{real_negation_of_sum_is_sum_of_negations}\ \text{with its letters renamed to}\ p, q\ \text{:}\ -(p+q) = (-p)+(-q)\ (p \to y,\ q \to v))\\
&= (x,-y) + (u,-v)
&&(\because\ \blkref{definition_of_cc}\ \text{ (the sum)})\\
&= \overline{z} + \overline{w}
&&(\because\ \blkref{def_complex_conjugate})
\end{aligned}`),
      paragraph([
        "We prove the claim by induction on ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`m = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\overline{\textstyle\sum_{j=1}^{1} z_j}
&= \overline{z_1}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers})\\
&= \textstyle\sum_{j=1}^{1} \overline{z_j}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers})
\end{aligned}`),
      paragraph([
        "If it holds for ",
        math(String.raw`m`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\overline{\textstyle\sum_{j=1}^{m+1} z_j}
&= \overline{\bigl(\textstyle\sum_{j=1}^{m} z_j\bigr) + z_{m+1}}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers})\\
&= \overline{\textstyle\sum_{j=1}^{m} z_j} + \overline{z_{m+1}}
&&(\because\ \text{sum of two terms in the Preparation})\\
&= \bigl(\textstyle\sum_{j=1}^{m} \overline{z_j}\bigr) + \overline{z_{m+1}}
&&(\because\ \text{induction hypothesis})\\
&= \textstyle\sum_{j=1}^{m+1} \overline{z_j}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。star_preserves_norm_and_limits の証明は「複素共役は和を保つ」を frobenius_inner_product_axioms の証明冒頭から引いていた。証明の中の計算は主張として引けないので、有限和の形で独立の主張にした。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 3 行目の根拠「ℝ で −(y+v) = (−y)+(−v)」を、この回に足した主張 real_negation_of_sum_is_sum_of_negations（文字を p, q に替え p → y, q → v）の参照にした（文書の並びでは前のファイルのブロック）。式・鎖の両端・段数は不変。",
      ],
    },
  },
  {
    id: "exp_conjugation_claim_complex_conjugate_of_product",
    kind: "claim",
    title: { text: "The complex conjugate preserves products" },
    labels: ["complex_conjugate_of_product"],
    lean: ["Ising2D.complex_conjugate_of_product_eq"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`z, w \in \mathbb{C}`),
        ", ",
        math(String.raw`\overline{z\,w} = \overline{z}\,\overline{w}`),
        " holds. The complex conjugate is that of ",
        ref("def_complex_conjugate"),
        ", and the product is the product of ",
        ref("definition_of_cc"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`z = (x,y),\ w = (u,v)`),
        " (",
        math(String.raw`x,y,u,v \in \mathbb{R}`),
        "; the entries are real numbers because ",
        ref("definition_of_cc"),
        " defines the underlying set of ",
        math(String.raw`\mathbb{C}`),
        " to be ",
        math(String.raw`\mathbf{R}^2`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\overline{z\,w}
&= \overline{(xu - yv,\ xv + yu)}
&&(\because\ \blkref{definition_of_cc}\ \text{ (the product)})\\
&= \bigl(xu - yv,\ -(xv + yu)\bigr)
&&(\because\ \blkref{def_complex_conjugate})\\
&= \bigl(xu - (-y)(-v),\ -(xv + yu)\bigr)
&&(\because\ \mathbb{R}\ \text{satisfies}\ (-y)(-v) = yv\text{. }\blkref{real_negation_times_negation_is_product})\\
&= \bigl(xu - (-y)(-v),\ (-(xv)) + (-(yu))\bigr)
&&(\because\ \blkref{real_negation_of_sum_is_sum_of_negations}\ \text{with its letters renamed to}\ p, q\ \text{:}\ -(p+q) = (-p)+(-q)\ (p \to xv,\ q \to yu))\\
&= \bigl(xu - (-y)(-v),\ x(-v) + (-(yu))\bigr)
&&(\because\ \blkref{real_times_negation_is_negation_of_product}\ \text{:}\ x(-t) = -(xt)\ \text{with its letters renamed to}\ p, q\ \text{:}\ p(-q) = -(pq)\ (p \to x,\ q \to v)\ \text{, from the right-hand side to the left-hand side})\\
&= \bigl(xu - (-y)(-v),\ x(-v) + (-y)u\bigr)
&&(\because\ \blkref{real_negation_times_is_negation_of_product}\ \text{:}\ (-x)t = -(xt)\ \text{with its letters renamed to}\ p, q\ \text{:}\ (-p)q = -(pq)\ (p \to y,\ q \to u)\ \text{, from the right-hand side to the left-hand side})\\
&= (x,-y)\,(u,-v)
&&(\because\ \blkref{definition_of_cc}\ \text{ (the product)})\\
&= \overline{z}\,\overline{w}
&&(\because\ \blkref{def_complex_conjugate})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。star_preserves_norm_and_limits の証明は「複素共役は積を保つ」を frobenius_inner_product_axioms の証明冒頭から引いていた。証明の中の計算は主張として引けないので、独立の主張にした。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: −(yu) = (−y)u の行の根拠「ℝ で −(yu) = (−y)u」を、主張 real_negation_times_is_negation_of_product（証明の x と衝突しないよう文字を p, q に替え、p → y, q → u を右辺から左辺へ）の参照にした。式・鎖の両端・段数は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: −(xv) = x(−v) の行の根拠「ℝ で −(xv) = x(−v)」を、主張 real_times_negation_is_negation_of_product（証明の x と衝突しないよう文字を p, q に替え、p → x, q → v を右辺から左辺へ）の参照にした。式・鎖の両端・段数は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: −(xv + yu) = (−(xv)) + (−(yu)) の行の根拠「ℝ で …」を、この回に足した主張 real_negation_of_sum_is_sum_of_negations（文字を p, q に替え p → xv, q → yu）の参照にした。式・鎖の両端・段数は不変。",
      ],
    },
  },
  {
    id: "exp_conjugation_claim_complex_conjugate_of_difference",
    kind: "claim",
    title: { text: "The complex conjugate preserves differences" },
    labels: ["complex_conjugate_of_difference"],
    lean: ["Ising2D.complex_conjugate_of_difference_eq", "Ising2D.complex_conjugate_of_neg_one"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`z, w \in \mathbb{C}`),
        ", ",
        math(String.raw`\overline{z - w} = \overline{z} - \overline{w}`),
        " holds. The complex conjugate is that of ",
        ref("def_complex_conjugate"),
        ", and the difference is the difference of ",
        ref("def_complex_difference"),
        ".",
      ]),
    ],
    proof: [
      paragraph(["Preparation (the conjugate of ", math(String.raw`-1_{\mathbb{C}}`), ")."]),
      displayMath(String.raw`\begin{aligned}
\overline{-1_{\mathbb{C}}}
&= \overline{(-1,\ 0)}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{: the shorthand}\ r_{\mathbb{C}}\ \text{with}\ r = -1)\\
&= (-1,\ -0)
&&(\because\ \blkref{def_complex_conjugate})\\
&= (-1,\ 0)
&&(\because\ \blkref{real_negation_of_zero_is_zero})\\
&= -1_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{: the shorthand}\ r_{\mathbb{C}}\ \text{with}\ r = -1)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\overline{z - w}
&= \overline{z + (-w)}
&&(\because\ \blkref{def_complex_difference})\\
&= \overline{z} + \overline{-w}
&&(\because\ \blkref{complex_conjugate_of_sum}\ \text{with}\ m = 2)\\
&= \overline{z} + \overline{(-1_{\mathbb{C}})\,w}
&&(\because\ \blkref{multiply_by_minus_one})\\
&= \overline{z} + \overline{-1_{\mathbb{C}}}\;\overline{w}
&&(\because\ \blkref{complex_conjugate_of_product})\\
&= \overline{z} + (-1_{\mathbb{C}})\,\overline{w}
&&(\because\ \text{from the Preparation,}\ \overline{-1_{\mathbb{C}}} = -1_{\mathbb{C}})\\
&= \overline{z} + \bigl(-\overline{w}\bigr)
&&(\because\ \blkref{multiply_by_minus_one})\\
&= \overline{z} - \overline{w}
&&(\because\ \blkref{def_complex_difference})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。star_preserves_norm_and_limits (3) の (A_N − A)^* = A_N^* − A^* を成分で示すのに要るので足した。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 準備の −1_C の共役の鎖の 3 行目の名前だけの根拠「ℝ で −0 = 0」を real_negation_of_zero_is_zero の参照に替えた。式は不変。",
      ],
    },
  },
  {
    id: "exp_conjugation_claim_abs_of_complex_conjugate",
    kind: "claim",
    title: { text: "Absolute value of the complex conjugate" },
    labels: ["abs_of_complex_conjugate"],
    lean: ["Ising2D.abs_of_complex_conjugate"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`z \in \mathbb{C}`),
        ", ",
        math(String.raw`|\overline{z}| = |z|`),
        " holds. The complex conjugate is that of ",
        ref("def_complex_conjugate"),
        ", and the absolute value is the absolute value of ",
        ref("def_complex_absolute_value"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`z = (x,y)`),
        " (",
        math(String.raw`x,y \in \mathbb{R}`),
        "; the entries are real numbers because ",
        ref("definition_of_cc"),
        " defines the underlying set of ",
        math(String.raw`\mathbb{C}`),
        " to be ",
        math(String.raw`\mathbf{R}^2`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
|\overline{z}|
&= |(x,-y)|
&&(\because\ \blkref{def_complex_conjugate})\\
&= \sqrt{x^2 + (-y)^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{def_complex_absolute_value})\\
&= \sqrt{x^2 + y^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \mathbb{R}\ \text{satisfies}\ (-y)^2 = y^2)\\
&= |z|
&&(\because\ \blkref{def_complex_absolute_value})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。star_preserves_norm_and_limits (2) は |\\overline{A_{lk}}| = |A_{lk}| を「この代入の展開は未記載」として使っていたので、独立の主張にした。",
      ],
    },
  },

  {
    id: "exp_conjugation_claim_complex_conjugate_of_real_inclusion",
    kind: "claim",
    title: { text: "The complex conjugate of the inclusion of a real number is itself" },
    labels: ["complex_conjugate_of_real_inclusion"],
    lean: ["Ising2D.complex_conjugate_of_real_inclusion"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`r \in \mathbb{R}`),
        ", ",
        math(String.raw`\overline{r_{\mathbb{C}}} = r_{\mathbb{C}}`),
        " holds. The complex conjugate is that of ",
        ref("def_complex_conjugate"),
        ", and ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        " (",
        math(String.raw`1_{\mathbb{C}}`),
        " and ",
        math(String.raw`0_{\mathbb{C}}`),
        " are this shorthand with ",
        math(String.raw`r = 1, 0`),
        ").",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\overline{r_{\mathbb{C}}}
&= \overline{(r,0)}
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= (r,-0)
&&(\because\ \blkref{def_complex_conjugate})\\
&= (r,0)
&&(\because\ \blkref{real_negation_of_zero_is_zero})\\
&= r_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。exp_hermitian_is_positive_definite の証明が「1/k! ∈ ℝ なので共役を取っても変わらない」と書いていたのを、正定値性の主張を分けるときに独立の主張にした。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 鎖の 3 行目の名前だけの根拠「ℝ で −0 = 0」を real_negation_of_zero_is_zero の参照に替えた。式は不変。",
      ],
    },
  },

  {
    id: "exp_conjugation_claim_complex_conjugate_of_inverse",
    kind: "claim",
    title: { text: "The complex conjugate of the inverse is the inverse of the complex conjugate" },
    labels: ["complex_conjugate_of_inverse"],
    lean: ["Ising2D.complex_conjugate_of_inverse", "Ising2D.complex_conjugate_ne_zero", "Ising2D.complex_conjugate_mul_complex_conjugate_inv"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`w \in \mathbb{C}^{\times}`),
        " (",
        ref("def_nonzero_complex_numbers"),
        "), we have ",
        math(String.raw`\overline{w} \in \mathbb{C}^{\times}`),
        " (hence the inverse on the right-hand side is defined), and",
      ]),
      displayMath(String.raw`\overline{w^{-1}} = \bigl(\overline{w}\bigr)^{-1}`),
      paragraph([
        "holds. The complex conjugate is that of ",
        ref("def_complex_conjugate"),
        ", the inverse is the inverse of ",
        ref("multiplicative_group_of_cc"),
        ", and the product is the product of ",
        ref("definition_of_cc"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation (",
        math(String.raw`\overline{w} \in \mathbb{C}^{\times}`),
        "). Writing ",
        math(String.raw`w = (x,y)`),
        " (",
        math(String.raw`x,y \in \mathbb{R}`),
        "), we have ",
        math(String.raw`\overline{w} = (x,-y)`),
        " by ",
        ref("def_complex_conjugate"),
        ". Assume ",
        math(String.raw`\overline{w} = (0,0)`),
        ". Since equality of elements of ",
        math(String.raw`\mathbb{R}^2`),
        " in ",
        ref("definition_of_cc"),
        " is entrywise, ",
        math(String.raw`x = 0`),
        " and ",
        math(String.raw`-y = 0`),
        ". In ",
        math(String.raw`\mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
y
&= -(-y)
&&\bigl(\because\ \blkref{real_double_negation}\ (a \to y)\ \text{, from the right-hand side to the left-hand side}\bigr)\\
&= -0
&&(\because\ \text{from the assumption,}\ -y = 0)\\
&= 0
&&(\because\ \blkref{real_negation_of_zero_is_zero})
\end{aligned}`),
      paragraph([
        "and hence ",
        math(String.raw`w = (0,0)`),
        ". This contradicts ",
        math(String.raw`w \in \mathbb{C}^{\times} = \mathbb{C}\setminus\{(0,0)\}`),
        " (",
        ref("def_nonzero_complex_numbers"),
        "). Therefore ",
        math(String.raw`\overline{w} \in \mathbb{C}^{\times}`),
        ", and the inverse ",
        math(String.raw`\bigl(\overline{w}\bigr)^{-1}`),
        " of ",
        ref("multiplicative_group_of_cc"),
        " is defined.",
      ]),
      paragraph([
        "Preparation (",
        math(String.raw`\overline{w}\;\overline{w^{-1}} = 1_{\mathbb{C}}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\overline{w}\;\overline{w^{-1}}
&= \overline{w\,w^{-1}}
&&\bigl(\because\ \blkref{complex_conjugate_of_product}\ (z \to w,\ w \to w^{-1}\ \text{simultaneously})\ \text{, from the right-hand side to the left-hand side}\bigr)\\
&= \overline{1_{\mathbb{C}}}
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{: inverse}\ (w \in \mathbb{C}^{\times})\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_conjugate_of_real_inclusion}\ (r \to 1)\bigr)
\end{aligned}`),
      paragraph(["Using this,"]),
      displayMath(String.raw`\begin{aligned}
\overline{w^{-1}}
&= 1_{\mathbb{C}}\,\overline{w^{-1}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, from the right-hand side to the left-hand side})\\
&= \Bigl(\bigl(\overline{w}\bigr)^{-1}\,\overline{w}\Bigr)\,\overline{w^{-1}}
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{: inverse}\ (\overline{w} \in \mathbb{C}^{\times})\ \text{, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\overline{w}\bigr)^{-1}\Bigl(\overline{w}\;\overline{w^{-1}}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication})\\
&= \bigl(\overline{w}\bigr)^{-1}\,1_{\mathbb{C}}
&&(\because\ \text{from the Preparation,}\ \overline{w}\;\overline{w^{-1}} = 1_{\mathbb{C}})\\
&= \bigl(\overline{w}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。check_number_operator_is_hermitian (3) の conj(α_μ) の鎖が「\\overline{z^{-1}} = (\\bar z)^{-1}」を根拠なしに使っていたので、主張のブロックに切り出した。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 準備（\\overline{w} ∈ ℂ^×）の文中の y = -(-y) = -0 = 0 が -(-y) = y と -0 = 0 を根拠なしに使っていたので、1 行 1 等号の鎖にし、real_double_negation（a → y）と real_negation_of_zero_is_zero の参照にした（準備の結論と主張は不変）。",
      ],
    },
  },

  {
    id: "exp_conjugation_claim_complex_conjugate_times_self",
    kind: "claim",
    title: { text: "The product of the complex conjugate of a number and the number itself is the inclusion of the square of the absolute value" },
    labels: ["complex_conjugate_times_self"],
    lean: ["Ising2D.complex_conjugate_times_self"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`z \in \mathbb{C}`),
        ", ",
        math(String.raw`\overline{z}\,z = \bigl(|z|^2\bigr)_{\mathbb{C}}`),
        " holds. The complex conjugate is that of ",
        ref("def_complex_conjugate"),
        ", the absolute value is that of ",
        ref("def_complex_absolute_value"),
        ", the product is that of ",
        ref("definition_of_cc"),
        ", and ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`z = (x,y)`),
        " (",
        math(String.raw`x,y \in \mathbb{R}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\overline{z}\,z
&= (x,-y)\,(x,y)
&&(\because\ \blkref{def_complex_conjugate})\\
&= \bigl(x x - (-y) y,\ x y + (-y) x\bigr)
&&(\because\ \blkref{definition_of_cc}\ \text{ (the product)})\\
&= \bigl(x^2 + y^2,\ 0\bigr)
&&(\because\ \mathbb{R}\ \text{: the arithmetic operations})\\
&= \bigl(|z|^2,\ 0\bigr)
&&(\because\ \blkref{abs_basic_properties}\ (1))\\
&= \bigl(|z|^2\bigr)_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。identity_matrix_is_positive_definite の証明が「\\overline{z}z = |z|^2」を使うので、独立の主張にした。",
      ],
    },
  },
  {
    id: "exp_conjugation_proof_004_definition_iterated_commutator",
    kind: "definition",
    title: { text: "The m-fold nested commutator" },
    labels: ["def_iterated_commutator"],
    lean: ["Ising2D.iteratedMatrixCommutator"],
    statement: [
      paragraph(["The commutator is defined in ", ref("def_matrix_commutator"), "."]),
      paragraph([
        "Let ",
        math(String.raw`d \in \mathbb{Z}_{\geq 1}`),
        ", and ",
        math(String.raw`X, Y \in M(\mathbb{C},d) := \mathrm{Mat}(d,\mathbb{C})`),
        ". Define the ",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        "-fold nested commutator ",
        math(String.raw`\mathrm{ad}_X^{m}(Y)\in\mathrm{Mat}(d,\mathbb{C})`),
        " by recursion on ",
        math(String.raw`m`),
        " as",
      ]),
      displayMath(
        String.raw`\mathrm{ad}_X^{0}(Y) := Y,
\qquad
\mathrm{ad}_X^{m+1}(Y) := \left[X,\ \mathrm{ad}_X^{m}(Y)\right]
\quad (m\in\mathbb{Z}_{\ge 0})`,
      ),
      paragraph([
        "(that is, ",
        math(String.raw`\mathrm{ad}_X^{m}(Y)=\underbrace{[X,[X,\dots,[X,Y]\dots]]}_{m\text{ times}}`),
        ", and for ",
        math(String.raw`m=0`),
        " the convention is that it is ",
        math(String.raw`Y`),
        " itself, without brackets).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 ad_binomial の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "exp_conjugation_proof_004_definition_binomial_coefficient",
    kind: "definition",
    title: { text: "Binomial coefficients" },
    labels: ["def_binomial_coefficient"],
    lean: ["Ising2D.ad_binomial_choose_eq_factorial_div", "Ising2D.ad_binomial_choose_eq_zero_of_lt"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        " and ",
        math(String.raw`k\in\mathbb{Z}`),
        ", we adopt the conventions ",
        math(String.raw`\binom{m}{k} := \dfrac{m!}{k!\,(m-k)!}\in\mathbb{Z}_{\ge 1}`),
        " (",
        math(String.raw`0\le k\le m`),
        "), and ",
        math(String.raw`\binom{m}{k} := 0`),
        " for ",
        math(String.raw`k<0`),
        " or ",
        math(String.raw`k>m`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 ad_binomial の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "exp_conjugation_proof_claim_binomial_coefficient_pascal_rule",
    kind: "claim",
    title: { text: "Pascal's rule for binomial coefficients" },
    labels: ["binomial_coefficient_pascal_rule"],
    lean: ["Ising2D.ad_binomial_pascal", "Ising2D.ad_binomial_pascal_zero"],
    statement: [
      paragraph([
        "For the binomial coefficients of ",
        ref("def_binomial_coefficient"),
        ", if ",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        " and ",
        math(String.raw`k\in\mathbb{Z}`),
        ", then",
      ]),
      displayMath(
        String.raw`\binom{m}{k-1}+\binom{m}{k}=\binom{m+1}{k}`,
      ),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "For ",
        math(String.raw`1\le k\le m`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\binom{m}{k-1}+\binom{m}{k}
&= \frac{m!}{(k-1)!\,(m-k+1)!}+\frac{m!}{k!\,(m-k)!}
   \quad (\because \blkref{def_binomial_coefficient}) \\
&= \frac{m!\cdot k}{k!\,(m+1-k)!}+\frac{m!\cdot (m+1-k)}{k!\,(m+1-k)!}
   \quad \left(\because k!=k\cdot(k-1)!,\ (m+1-k)!=(m+1-k)\cdot(m-k)!\right) \\
&= \frac{m!\left(k+(m+1-k)\right)}{k!\,(m+1-k)!}
   \quad (\because \text{distributivity}) \\
&= \frac{m!\,(m+1)}{k!\,(m+1-k)!}
   \quad (\because k+(m+1-k)=m+1) \\
&= \frac{(m+1)!}{k!\,(m+1-k)!}
   \quad (\because (m+1)!=(m+1)\cdot m!) \\
&= \binom{m+1}{k}
   \quad (\because \blkref{def_binomial_coefficient})
\end{aligned}`,
      ),
      paragraph([
        "For ",
        math(String.raw`k=0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\binom{m}{-1}+\binom{m}{0}
&= 0+\binom{m}{0}
   \quad (\because k<0 \text{, and by convention } \binom{m}{k}:=0 \text{ in that case; }\blkref{def_binomial_coefficient}) \\
&= \binom{m}{0}
   \quad (\because \text{sum with the zero element}) \\
&= 1
   \quad (\because \blkref{def_binomial_coefficient}\text{ and } 0!=1) \\
&= \binom{m+1}{0}
   \quad (\because \blkref{def_binomial_coefficient}\text{ and } 0!=1)
\end{aligned}`,
      ),
      paragraph([
        "For ",
        math(String.raw`k=m+1`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\binom{m}{m}+\binom{m}{m+1}
&= \binom{m}{m}+0
   \quad (\because k>m \text{, and by convention } \binom{m}{k}:=0 \text{ in that case; }\blkref{def_binomial_coefficient}) \\
&= \binom{m}{m}
   \quad (\because \text{sum with the zero element}) \\
&= 1
   \quad (\because \blkref{def_binomial_coefficient}\text{ and } 0!=1) \\
&= \binom{m+1}{m+1}
   \quad (\because \blkref{def_binomial_coefficient}\text{ and } 0!=1)
\end{aligned}`,
      ),
      paragraph([
        "For ",
        math(String.raw`k<0`),
        " or ",
        math(String.raw`k>m+1`),
        ", each of ",
        math(String.raw`\binom{m}{k-1}`),
        ", ",
        math(String.raw`\binom{m}{k}`),
        ", and ",
        math(String.raw`\binom{m+1}{k}`),
        " is ",
        math(String.raw`0`),
        " by the conventions of ",
        ref("def_binomial_coefficient"),
        ", so both sides are ",
        math(String.raw`0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: ad_binomial の証明の中の Pascal の法則（Step 1）を、theorem_exp_product が使うので主張にした。",
      ],
    },
  },
  {
    id: "exp_conjugation_proof_004_theorem_ad_binomial",
    kind: "theorem",
    origin: {
      path: "_old/typst/parts/005_exp(X)Yexp(-X)=exp(ad(X))(Y)の証明/003_theorem_ad展開の二項定理的公式_BrianHall_exercise14.typ",
      ordinal: 4,
    },
    title: { text: "Binomial-theorem-type formula for the ad expansion (Brian Hall, Exercise 14)" },
    labels: ["ad_binomial"],
    lean: ["Ising2D.adPow_eq_sum_choose", "Ising2D.nestedComm_eq_adPow"],
    statement: [
      paragraph(["The product of matrices is given by the entrywise computation of ", ref("mat_mult"), "."]),
      paragraph([
        "Let ",
        math(String.raw`d \in \mathbb{Z}_{\geq 1}`),
        ", and ",
        math(String.raw`X, Y \in M(\mathbb{C},d) := \mathrm{Mat}(d,\mathbb{C})`),
        ", and let the commutator ",
        math(String.raw`[P,Q]`),
        " and the ",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        "-fold nested commutator ",
        math(String.raw`\mathrm{ad}_X^{m}(Y)\in\mathrm{Mat}(d,\mathbb{C})`),
        " be those of ",
        ref("def_iterated_commutator"),
        ". Also put ",
        math(String.raw`P^0 := I`),
        " (the identity matrix), and let the binomial coefficients ",
        math(String.raw`\binom{m}{k}`),
        " be those of ",
        ref("def_binomial_coefficient"),
        ". Then the following holds.",
      ]),
      displayMath(
        String.raw`\underbrace{[X,[X,\dots,[X,Y]\dots]]}_{m\text{ times}}
= \mathrm{ad}_X^{m}(Y)
= \sum_{k=0}^{m} \binom{m}{k} X^k Y (-X)^{m-k}
\qquad (m\in\mathbb{Z}_{\ge 0})`,
      ),
    ],
    proof: [
      paragraph([
        "This claim is purely algebraic: it uses only the ring structure of ",
        math(String.raw`\mathrm{Mat}(d,\mathbb{C})`),
        " (addition, multiplication, distributivity, associativity) and scalar multiples by ",
        math(String.raw`\mathbb{C}`),
        ", and uses no convergence or limits at all. We prove it by induction on ",
        math(String.raw`m`),
        ".",
      ]),
      paragraph([
        "Step 0: Preparation (handling of signs). For ",
        math(String.raw`l\in\mathbb{Z}_{\ge 0}`),
        ", ",
        math(String.raw`(-X)^l=(-1)^l X^l`),
        " holds (by induction on ",
        math(String.raw`l`),
        " using ",
        math(String.raw`-X=(-1)X`),
        " and the fact that the scalar ",
        math(String.raw`(-1)\in \mathbb{C}`),
        " commutes with matrices), and since ",
        math(String.raw`X`),
        " commutes with itself,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-X)^{l}\,X
&= (-1)^{l}X^{l}X
   \quad (\because (-X)^{l}=(-1)^{l}X^{l}) \\
&= (-1)^{l}X^{l+1}
   \quad (\because \text{definition of powers}) \\
&= -\left((-1)^{l+1}X^{l+1}\right)
   \quad (\because (-1)^{l}=-(-1)^{l+1}) \\
&= -(-X)^{l+1}
   \quad (\because (-X)^{l+1}=(-1)^{l+1}X^{l+1})
\end{aligned}`,
      ),
      paragraph([
        "Step 1: the case ",
        math(String.raw`m=0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{k=0}^{0}\binom{0}{k}X^{k}Y(-X)^{0-k}
&= \binom{0}{0}X^{0}Y(-X)^{0}
   \quad (\because \text{the sum consists of the term } k=0 \text{ alone}) \\
&= 1\cdot X^{0}Y(-X)^{0}
   \quad (\because \binom{0}{0}=1\text{ and }\blkref{inclusion_zz_to_rr_of_one}) \\
&= 1\cdot I\,Y\,I
   \quad (\because P^{0}:=I \text{ by convention}) \\
&= 1\cdot Y\,I
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= 1\cdot Y
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= Y
   \quad (\because \blkref{scalar_multiple_by_one}) \\
&= \mathrm{ad}_X^{0}(Y)
   \quad (\because \mathrm{ad}_X^{0} \text{: definition; }\blkref{def_iterated_commutator})
\end{aligned}`,
      ),
      paragraph([
        "Step 2: induction step. Assume that for some ",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        ",",
      ]),
      displayMath(
        String.raw`\mathrm{ad}_X^{m}(Y)=\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}`,
      ),
      paragraph([
        "holds (induction hypothesis). By the definition of ",
        ref("def_iterated_commutator"),
        " and distributivity,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}_X^{m+1}(Y)
&= \left[X,\ \mathrm{ad}_X^{m}(Y)\right]
   \quad (\because \mathrm{ad}_X^{m+1} \text{: definition; }\blkref{def_iterated_commutator}) \\
&= X\,\mathrm{ad}_X^{m}(Y)-\mathrm{ad}_X^{m}(Y)\,X
   \quad (\because [P,Q]=PQ-QP\text{; }\blkref{def_matrix_commutator}) \\
&= X\left(\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}\right)
   -\left(\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}\right)X
   \quad (\because \text{induction hypothesis}) \\
&= \sum_{k=0}^{m}X\left(\binom{m}{k}X^{k}Y(-X)^{m-k}\right)
   -\left(\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}\right)X
   \quad (\because \blkref{finite_sum_of_matrices_distributes_in_right_factor}) \\
&= \sum_{k=0}^{m}X\left(\binom{m}{k}X^{k}Y(-X)^{m-k}\right)
   -\sum_{k=0}^{m}\left(\binom{m}{k}X^{k}Y(-X)^{m-k}\right)X
   \quad (\because \blkref{finite_sum_of_matrices_distributes_in_left_factor}) \\
&= \sum_{k=0}^{m}\binom{m}{k}\,X\left(X^{k}Y(-X)^{m-k}\right)
   -\sum_{k=0}^{m}\binom{m}{k}\left(X^{k}Y(-X)^{m-k}\right)X
   \quad (\because \text{taking the scalar } \binom{m}{k} \text{ out of the matrix products; }\blkref{scalar_multiple_factors_out_of_right_factor}\text{, }\blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \sum_{k=0}^{m}\binom{m}{k}\,(X\,X^{k})Y(-X)^{m-k}
   -\sum_{k=0}^{m}\binom{m}{k}X^{k}Y\left((-X)^{m-k}X\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \sum_{k=0}^{m}\binom{m}{k}X^{k+1}Y(-X)^{m-k}
   -\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}X
   \quad (\because \text{definition of powers})
\end{aligned}`,
      ),
      paragraph(["Applying Step 0 with ", math(String.raw`l=m-k`), " to the second term,"]),
      displayMath(
        String.raw`\begin{aligned}
-\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}X
&= -\sum_{k=0}^{m}\binom{m}{k}X^{k}Y\left(-(-X)^{m+1-k}\right)
   \quad (\because \text{Step 0}) \\
&= -\sum_{k=0}^{m}\binom{m}{k}\left(-\left(X^{k}Y(-X)^{m+1-k}\right)\right)
   \quad (\because \blkref{negation_factors_out_of_right_factor}) \\
&= -\sum_{k=0}^{m}\left(-\left(\binom{m}{k}X^{k}Y(-X)^{m+1-k}\right)\right)
   \quad (\because \blkref{scalar_multiple_of_negated_matrix}) \\
&= -\left(-\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m+1-k}\right)
   \quad (\because \text{taking the sign out of the finite sum}) \\
&= \sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m+1-k}
   \quad (\because \blkref{matrix_double_negation})
\end{aligned}`,
      ),
      paragraph([
        "For the first term, reindexing by ",
        math(String.raw`j:=k+1`),
        " (",
        math(String.raw`k=0,\dots,m`),
        " corresponds to ",
        math(String.raw`j=1,\dots,m+1`),
        "),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{k=0}^{m}\binom{m}{k}X^{k+1}Y(-X)^{m-k}
&= \sum_{j=1}^{m+1}\binom{m}{j-1}X^{j}Y(-X)^{m+1-j}
   \quad (\because \text{reindexing } j:=k+1 \text{ (it is a bijection, so the value of the sum does not change)})
\end{aligned}`,
      ),
      paragraph([
        "Rewriting the index of the second term as ",
        math(String.raw`j:=k`),
        " and, by the conventions ",
        math(String.raw`\binom{m}{-1}=0`),
        " and ",
        math(String.raw`\binom{m}{m+1}=0`),
        " (of ",
        ref("def_binomial_coefficient"),
        "), aligning the ranges of both sums to ",
        math(String.raw`j=0,\dots,m+1`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}_X^{m+1}(Y)
&= \sum_{j=1}^{m+1}\binom{m}{j-1}X^{j}Y(-X)^{m+1-j}
   +\sum_{j=0}^{m}\binom{m}{j}X^{j}Y(-X)^{m+1-j}
   \quad (\because \text{writing the difference as a sum (}\blkref{matrix_difference_is_sum_with_negation}\text{), and the two formulas above for the first and second terms}) \\
&= \left(\sum_{j=1}^{m+1}\binom{m}{j-1}X^{j}Y(-X)^{m+1-j}+O\right)
   +\left(\sum_{j=0}^{m}\binom{m}{j}X^{j}Y(-X)^{m+1-j}+O\right)
   \quad (\because \blkref{matrix_plus_zero_matrix}) \\
&= \left(\sum_{j=1}^{m+1}\binom{m}{j-1}X^{j}Y(-X)^{m+1-j}+0\cdot X^{0}Y(-X)^{m+1}\right)
   +\left(\sum_{j=0}^{m}\binom{m}{j}X^{j}Y(-X)^{m+1-j}+0\cdot X^{m+1}Y(-X)^{0}\right)
   \quad (\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= \sum_{j=0}^{m+1}\binom{m}{j-1}X^{j}Y(-X)^{m+1-j}
   +\sum_{j=0}^{m+1}\binom{m}{j}X^{j}Y(-X)^{m+1-j}
   \quad (\because \binom{m}{-1}=0,\ \binom{m}{m+1}=0 \text{ by convention; }\blkref{def_binomial_coefficient}) \\
&= \sum_{j=0}^{m+1}\left(\binom{m}{j-1}+\binom{m}{j}\right)X^{j}Y(-X)^{m+1-j}
   \quad (\because \text{distributivity}) \\
&= \sum_{j=0}^{m+1}\binom{m+1}{j}X^{j}Y(-X)^{m+1-j}
   \quad (\because \text{Pascal's rule; }\blkref{binomial_coefficient_pascal_rule}\ (k \to j)\text{ and }\blkref{inclusion_zz_to_rr_preserves_sum_of_nonnegatives})
\end{aligned}`,
      ),
      paragraph([
        "This is the claim for ",
        math(String.raw`m+1`),
        ". Hence, by induction, the claim holds for all ",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        ".",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "原文（Typst）の proof は「TODO: 帰納法で行ける」だけで、原文 note に" +
          "「このリポジトリでは未証明。証明の根拠として使用することは禁止する」とあった。" +
          "本ブロックで m についての帰納法（Pascal の法則を明示）により証明を完成させたので、" +
          "その使用禁止の注記は撤回した。labels: ad_binomial を付け、" +
          "labels: matrix_exp_conjugation の証明から参照している。",
        "2026-12-13: 証明の Step 1（Pascal の法則）を、theorem_exp_product も使うので主張 binomial_coefficient_pascal_rule へ移し、帰納段階はその主張を引く形にした。残りの段を Step 1（m = 0 の場合）・Step 2（帰納段階）と呼び直した。",
      ],
    },
  },
  {
    id: "exp_conjugation_proof_005_definition_ad_X_Ad_g_matrix",
    kind: "definition",
    origin: { path: "structured-latex/content/005_exp_conjugation_proof.ts", ordinal: 7 },
    title: { tex: String.raw`\mathrm{ad}_X \text{ and } \mathrm{Ad}_g \text{ (complex matrices)}` },
    labels: ["def_ad_X_matrix"],
    lean: ["Ising2D.adPow", "Ising2D.adConj"],
    statement: [
      paragraph(["The product of matrices is given by ", ref("mat_mult"), "."]),
      paragraph([
        "Let ",
        math(String.raw`n\in\mathbb{Z}_{\ge 1}`),
        ", and let ",
        math(String.raw`\mathrm{M}(n,\mathbb{C}) := \mathrm{Mat}(n,\mathbb{C})`),
        " (",
        math(String.raw`\mathrm{Mat}(n,\mathbb{C})`),
        " is the notation of ",
        ref("mat_mult"),
        ", the set of all ",
        math(String.raw`n\times n`),
        " matrices whose entries belong to ",
        math(String.raw`\mathbb{C}`),
        " of ",
        ref("definition_of_cc"),
        "). The commutator is defined in ",
        ref("def_matrix_commutator"),
        " (",
        math(String.raw`d \to n`),
        ").",
      ]),
      paragraph([
        "(1) For ",
        math(String.raw`X\in\mathrm{M}(n,\mathbb{C})`),
        ", define the map ",
        math(String.raw`\mathrm{ad}_X`),
        " by",
      ]),
      displayMath(
        String.raw`\mathrm{ad}_X : \mathrm{M}(n,\mathbb{C}) \to \mathrm{M}(n,\mathbb{C}),
\quad Y \mapsto [X, Y] = XY - YX`,
      ),
      paragraph([
        "(the right-hand side is determined only by the product and the difference in ",
        math(String.raw`\mathrm{M}(n,\mathbb{C})`),
        ", so ",
        math(String.raw`\mathrm{ad}_X`),
        " is well-defined). The ",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        "-fold iterate ",
        math(String.raw`\mathrm{ad}_X^{m}`),
        " is given by the recursion ",
        math(String.raw`\mathrm{ad}_X^{0}(Y)=Y,\ \mathrm{ad}_X^{m+1}(Y)=[X,\mathrm{ad}_X^{m}(Y)]`),
        " of ",
        ref("def_iterated_commutator"),
        ".",
      ]),
      paragraph([
        "(2) When ",
        math(String.raw`g\in\mathrm{M}(n,\mathbb{C})`),
        " is invertible in the sense of ",
        ref("def_invertible_matrix"),
        ", using its inverse matrix ",
        math(String.raw`g^{-1}`),
        ", define the map ",
        math(String.raw`\mathrm{Ad}_g`),
        " by",
      ]),
      displayMath(
        String.raw`\mathrm{Ad}_g : \mathrm{M}(n,\mathbb{C}) \to \mathrm{M}(n,\mathbb{C}),
\quad Y \mapsto g\,Y\,g^{-1}`,
      ),
      paragraph(["This defines the map."]),
      paragraph([
        "No Lie groups or Lie algebras appear in this definition. All that is needed is the sum and product in ",
        math(String.raw`\mathrm{M}(n,\mathbb{C})`),
        " and the existence of inverse matrices.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "もとは Brian Hall Definition 3.32 に沿って Matrix Lie群 G 上の Ad_g : G→G として" +
          "定義していた（旧ブロック exp_conjugation_proof_007_definition_Ad_g_ad_X_matrix）。" +
          "README のゴール設定によりリー群の経路を本文から外したので、同じ labels: def_ad_X_matrix で" +
          "複素行列だけを使う具体版へ置き換えた。旧ブロックは " +
          "structured-latex/notes/005_exp_conjugation_lie_route.ts に原文のまま退避してある。",
        "2026-11-02: 逆行列の一意性の鎖で、名前だけの根拠「単位行列との右からの積」「単位行列との左からの積」を identity_matrix_is_right_unit_of_mat_mult・identity_matrix_is_left_unit_of_mat_mult へのラベル参照に、「行列積の結合律」を mat_mult_associative へのラベル参照に替え、正則の定義の I が I_{Mat(n,C)}（def_identity_matrix）であることを書いた。",
        "2026-12-13: (2) の中で書いていた正則の意味と逆行列の一意性の鎖を、ほかのブロックも使うので定義 def_invertible_matrix と主張 inverse_of_matrix_is_unique へ移し、ここはそれを引く形にした。",
      ],
    },
  },
  {
    id: "exp_conjugation_proof_claim_commutator_of_scalar_multiples",
    kind: "claim",
    title: { text: "The commutator of two scalar multiples equals the scalar multiple by the product of the coefficients" },
    labels: ["commutator_of_scalar_multiples"],
    lean: ["Ising2D.commutator_of_scalar_multiples", "Ising2D.commutator_of_scalar_multiples_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n\in\mathbb{Z}_{\ge 1}`),
        ", ",
        math(String.raw`\alpha, \beta \in \mathbb{C}`),
        ", and ",
        math(String.raw`X, W \in \mathrm{Mat}(n,\mathbb{C})`),
        ". The commutator ",
        math(String.raw`[P, Q] := PQ - QP`),
        " is that of ",
        ref("def_ad_X_matrix"),
        ", and the scalar multiple is that of ",
        ref("def_matrix_scalar_multiple"),
        ". Then",
      ]),
      displayMath(String.raw`[\alpha X, \beta W] = (\alpha\beta)[X, W]`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
[\alpha X, \beta W]
&= (\alpha X)(\beta W) - (\beta W)(\alpha X)
&&\bigl(\because\ \text{definition of the commutator; }\blkref{def_matrix_commutator}\bigr)\\
&= \alpha\bigl(X(\beta W)\bigr) - (\beta W)(\alpha X)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\bigr)\\
&= \alpha\bigl(\beta(XW)\bigr) - (\beta W)(\alpha X)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\bigr)\\
&= (\alpha\beta)(XW) - (\beta W)(\alpha X)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= (\alpha\beta)(XW) - \beta\bigl(W(\alpha X)\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\bigr)\\
&= (\alpha\beta)(XW) - \beta\bigl(\alpha(WX)\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\bigr)\\
&= (\alpha\beta)(XW) - (\beta\alpha)(WX)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= (\alpha\beta)(XW) - (\alpha\beta)(WX)
&&\bigl(\because\ \mathbb{C}\text{: commutativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (\alpha\beta)(XW - WX)
&&\bigl(\because\ \blkref{scalar_multiple_distributes_over_matrix_difference}\bigr)\\
&= (\alpha\beta)[X, W]
&&\bigl(\because\ \text{definition of the commutator; }\blkref{def_matrix_commutator}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。nesting_of_commutator_of_H_and_check_Z の証明の冒頭の準備（交換子の双線型性）と同じ事実を cosh_sinh_coefficient_conversion_for_check の証明も使うので、全証明の SageMath 検算の単位で独立の主張に切り出し、二つの証明から引く形にした（鎖の中身は準備のものと同じ）。",
      ],
    },
  },
  {
    id: "exp_conjugation_proof_010_theorem_matrix_exp_conjugation",
    kind: "theorem",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/005_exp_conjugation_proof.ts", ordinal: 9 },
    title: {
      tex: String.raw`\text{Matrix version: } \exp(X) Y \exp(-X) = \exp(\mathrm{ad}_X)(Y)`,
    },
    labels: ["matrix_exp_conjugation"],
    lean: ["Ising2D.matrix_exp_conjugation", "Ising2D.matExp_mul_matExp_neg"],
    statement: [
      paragraph(["We use ", ref("mat_mult"), " for matrix products, ", ref("complex_numbers_form_a_field"), " for operations on complex entries, ", ref("inclusion_rr_to_cc"), " for the inclusion of real coefficients, and ", ref("matrix_norm_submultiplicativity"), " for estimates of the norm of products."]),
      paragraph([
        "Let ",
        math(String.raw`n\in\mathbb{Z}_{\ge 1}`),
        " and ",
        math(String.raw`X, Y\in\mathrm{Mat}(n,\mathbb{C})`),
        ". The norm ",
        math(String.raw`\|\cdot\|`),
        " and convergence are those of ",
        ref("def_matrix_norm"),
        ", ",
        math(String.raw`\exp`),
        " is that of ",
        ref("def_exp"),
        ", ",
        math(String.raw`\mathrm{ad}_X`),
        " is that of ",
        ref("def_ad_X_matrix"),
        " (",
        math(String.raw`\mathrm{ad}_X(Z)=[X,Z]=XZ-ZX`),
        "), and ",
        math(String.raw`\mathrm{ad}_X^{m}`),
        " is the ",
        math(String.raw`m`),
        "-fold nested commutator of ",
        ref("def_iterated_commutator"),
        ". Then the following hold.",
      ]),
      list([
        [
          "(1) The series ",
          math(String.raw`\displaystyle\sum_{m=0}^{\infty}\frac{1}{m!}\,\mathrm{ad}_X^{m}(Y)`),
          " converges in ",
          math(String.raw`\mathrm{Mat}(n,\mathbb{C})`),
          ", and",
        ],
        [
          "(2) ",
          math(String.raw`\displaystyle \exp(X)\,Y\,\exp(-X)
= \sum_{m=0}^{\infty}\frac{1}{m!}\,\mathrm{ad}_X^{m}(Y)
= \exp\!\left(\mathrm{ad}_X\right)(Y)`),
          ".",
        ],
        [
          "(3) Moreover, since ",
          math(String.raw`\exp(X)`),
          " is invertible (",
          ref("def_invertible_matrix"),
          ") with ",
          math(String.raw`\exp(X)^{-1}=\exp(-X)`),
          ", and for ",
          math(String.raw`\mathrm{Ad}`),
          " of ",
          ref("def_ad_X_matrix"),
          ", ",
          math(String.raw`\mathrm{Ad}_{\exp(X)}(Y)=\exp(X)\,Y\,\exp(X)^{-1}=\exp(\mathrm{ad}_X)(Y)`),
          ".",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "In what follows, set ",
        math(String.raw`a:=\|X\|\in\mathbb{R}_{\ge 0}`),
        " and use the notation ",
        math(String.raw`E_N(a)=\sum_{m=0}^{N}a^m/m!`),
        ", ",
        math(String.raw`E(a)=\lim_{N\to\infty}E_N(a)`),
        ", ",
        math(String.raw`R_N(a)=E(a)-E_N(a)`),
        " of ",
        ref("def_real_exp_series"),
        ". Also, for ",
        math(String.raw`N\in\mathbb{Z}_{\ge 0}`),
        " and ",
        math(String.raw`A\in\mathrm{Mat}(n,\mathbb{C})`),
        ", set ",
        math(String.raw`S_N(A):=\sum_{p=0}^{N}\frac{1}{p!}A^{p}\in\mathrm{Mat}(n,\mathbb{C})`),
        " (",
        math(String.raw`A^0:=I`),
        "). By ",
        ref("matrix_exp_series_converges"),
        ", ",
        math(String.raw`S_N(X)\to\exp(X)`),
        " and ",
        math(String.raw`S_N(-X)\to\exp(-X)`),
        ". Step 2 uses the boundedness of convergent sequences of real numbers, the product of a bounded sequence and a sequence converging to 0, and finite sums of sequences converging to 0. Step 5 uses convergence to 0 along ",
        math(String.raw`\lfloor N/2\rfloor\to\infty`),
        ", nonnegative constant multiples of a sequence converging to 0, and the squeeze theorem. Step 6 uses sums of sequences converging to 0 and the uniqueness of limits in ",
        ref("matrix_norm_triangle_inequality"),
        " (4). Therefore the places where we move to analysis on the uncountable sets ",
        math(String.raw`\mathbb{R}/\mathbb{C}`),
        " are these limit operations on sequences of real numbers and sequences of matrices; everything else is algebraic computation with finite sums.",
      ]),
      paragraph([
        "Step 1: ",
        math(String.raw`\mathrm{ad}_X`),
        " is ",
        math(String.raw`\mathbb{C}`),
        "-linear. For ",
        math(String.raw`Z,W\in\mathrm{Mat}(n,\mathbb{C})`),
        " and ",
        math(String.raw`c\in\mathbb{C}`),
        ", by distributivity,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}_X(Z+W)
&= X(Z+W)-(Z+W)X
&&(\because\ \mathrm{ad}_X \text{: definition})\\
&= (XZ+XW)-(ZX+WX)
&&(\because\ \text{distributivity of matrix multiplication; }\blkref{mat_mult_distributes_over_sum_in_right_factor}\text{, }\blkref{mat_mult_distributes_over_sum_in_left_factor})\\
&= (XZ-ZX)+(XW-WX)
&&(\because\ \text{commutativity and associativity of matrix addition})\\
&= \mathrm{ad}_X(Z)+\mathrm{ad}_X(W)
&&(\because\ \mathrm{ad}_X \text{: definition})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}_X(cZ)
&= X(cZ)-(cZ)X
&&(\because\ \mathrm{ad}_X \text{: definition})\\
&= c(XZ)-(cZ)X
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor})\\
&= c(XZ)-c(ZX)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&= c(XZ-ZX)
&&(\because\ \blkref{scalar_multiple_distributes_over_matrix_difference}\ (A = XZ,\ B = ZX))\\
&= c\,\mathrm{ad}_X(Z)
&&(\because\ \mathrm{ad}_X \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`\mathrm{ad}_X\in\mathrm{End}\!\left(\mathrm{Mat}(n,\mathbb{C})\right)`),
        ", and since ",
        math(String.raw`\mathrm{Mat}(n,\mathbb{C})`),
        " is a finite-dimensional ",
        math(String.raw`\mathbb{C}`),
        "-linear space (of dimension ",
        math(String.raw`n^2`),
        ") with the norm of ",
        ref("def_matrix_norm"),
        ", the ",
        math(String.raw`\exp(\mathrm{ad}_X)`),
        " of ",
        ref("def_exp"),
        " is defined, and by ",
        ref("exp_converges"),
        ",",
      ]),
      displayMath(
        String.raw`\exp(\mathrm{ad}_X)(Y)
= \sum_{m=0}^{\infty}\frac{1}{m!}\,\mathrm{ad}_X^{m}(Y)
= \lim_{N\to\infty}P_N,
\qquad
P_N := \sum_{m=0}^{N}\frac{1}{m!}\,\mathrm{ad}_X^{m}(Y)`,
      ),
      paragraph([
        "holds (the convergence of the right-hand side is shown independently in Step 6, so the argument is not circular).",
      ]),
      paragraph([
        "Step 2: simultaneous convergence of products. If ",
        math(String.raw`C_N\to C`),
        " and ",
        math(String.raw`D_N\to D`),
        ", then ",
        math(String.raw`C_N D_N\to CD`),
        ". Indeed,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|C_N D_N-CD\right\|
&= \left\|C_N D_N-C_N D+C_N D-CD\right\|
   \quad (\because \text{the intermediate term } C_N D \text{ is subtracted and added}) \\
&= \left\|C_N(D_N-D)+(C_N-C)D\right\|
   \quad (\because \text{distributivity of matrix multiplication; }\blkref{mat_mult_distributes_over_sum_in_right_factor}\text{, }\blkref{mat_mult_distributes_over_sum_in_left_factor}\text{. Differences are written as sums by }\blkref{matrix_difference_is_sum_with_negation}\text{, }\blkref{negation_factors_out_of_right_factor}\text{, }\blkref{negation_factors_out_of_left_factor}) \\
&\le \left\|C_N(D_N-D)\right\|+\left\|(C_N-C)D\right\|
   \quad (\because \text{triangle inequality; }\blkref{matrix_norm_triangle_inequality}) \\
&\le \left\|C_N\right\|\left\|D_N-D\right\|+\left\|C_N-C\right\|\left\|D\right\|
   \quad (\because \text{submultiplicativity of the matrix norm; }\blkref{matrix_norm_submultiplicativity})
\end{aligned}`,
      ),
      paragraph([
        "and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|C_N\right\|
&= \left\|C+(C_N-C)\right\|
   \quad (\because \blkref{matrix_plus_difference_cancels}\ (A=C,\ B=C_N)) \\
&\le \left\|C\right\|+\left\|C_N-C\right\|
   \quad (\because \text{triangle inequality; }\blkref{matrix_norm_triangle_inequality})
\end{aligned}`,
      ),
      paragraph([
        "is bounded because ",
        math(String.raw`\|C_N-C\|\to 0`),
        " (for sufficiently large ",
        math(String.raw`N`),
        ", ",
        math(String.raw`\|C_N-C\|\le 1`),
        ", so ",
        math(String.raw`\|C_N\|\le\|C\|+1`),
        "), and hence the right-hand side is bounded above by ",
        math(String.raw`(\|C\|+1)\|D_N-D\|+\|C_N-C\|\|D\|`),
        ", whose limit is",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\|C\|+1)\cdot 0+0\cdot\|D\|
&= 0+0\cdot\|D\|
   \quad (\because \blkref{real_times_zero_is_zero}) \\
&= 0+0
   \quad (\because \blkref{real_zero_times_is_zero}) \\
&= 0
   \quad (\because \text{additive identity of the real numbers})
\end{aligned}`,
      ),
      paragraph([
        "Hence the right-hand side converges to ",
        math(String.raw`0`),
        ". Using this twice,",
      ]),
      displayMath(
        String.raw`Q_N := S_N(X)\,Y\,S_N(-X) \longrightarrow \exp(X)\,Y\,\exp(-X)
\qquad (N\to\infty)`,
      ),
      paragraph([
        "(the first time with ",
        math(String.raw`C_N=S_N(X),\ D_N=Y`),
        " (a constant sequence; ",
        math(String.raw`Y-Y=O`),
        " by ",
        ref("matrix_difference_zero_iff_equal"),
        "), giving ",
        math(String.raw`S_N(X)Y\to\exp(X)Y`),
        ", and the second time with ",
        math(String.raw`C_N=S_N(X)Y,\ D_N=S_N(-X)`),
        ").",
      ]),
      paragraph([
        "Step 3: finite-sum expressions for ",
        math(String.raw`Q_N`),
        " and ",
        math(String.raw`P_N`),
        ". By distributivity of finite sums,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Q_N
&= S_N(X)\,Y\,S_N(-X)
   \quad (\because Q_N \text{: definition (Step 2)}) \\
&= \left(\sum_{p=0}^{N}\frac{1}{p!}X^{p}\right)Y\left(\sum_{q=0}^{N}\frac{1}{q!}(-X)^{q}\right)
   \quad (\because \text{the partial sum } S_N \text{: definition}) \\
&= \sum_{p=0}^{N}\sum_{q=0}^{N}\frac{1}{p!}\,\frac{1}{q!}\,X^{p}\,Y\,(-X)^{q}
   \quad (\because \text{distributivity of finite sums, twice; }\blkref{finite_sum_of_matrices_distributes_in_left_factor}\text{, }\blkref{finite_sum_of_matrices_distributes_in_right_factor}) \\
&= \sum_{p=0}^{N}\sum_{q=0}^{N}\frac{1}{p!\,q!}\,X^{p}\,Y\,(-X)^{q}
   \quad (\because \text{product of scalars})
\end{aligned}`,
      ),
      paragraph([
        "On the other hand, ",
        math(String.raw`\mathrm{ad}_X^{m}(Y)=\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}`),
        ", and for each ",
        math(String.raw`0\le k\le m`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\dfrac{1}{m!}\binom{m}{k}
&= \dfrac{1}{m!}\cdot\dfrac{m!}{k!\,(m-k)!}
   \quad (\because \blkref{def_binomial_coefficient}) \\
&= \dfrac{1}{k!\,(m-k)!}
   \quad (\because \text{cancellation (}m!\ne0\text{)})
\end{aligned}`,
      ),
      paragraph([
        "hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P_N
&= \sum_{m=0}^{N}\frac{1}{m!}\,\mathrm{ad}_X^{m}(Y)
   \quad (\because P_N \text{: definition (Step 1)}) \\
&= \sum_{m=0}^{N}\frac{1}{m!}\sum_{k=0}^{m}\binom{m}{k}X^{k}Y(-X)^{m-k}
   \quad (\because \text{binomial expansion of ad; }\blkref{ad_binomial}) \\
&= \sum_{m=0}^{N}\sum_{k=0}^{m}\frac{1}{m!}\left(\binom{m}{k}\,X^{k}\,Y\,(-X)^{m-k}\right)
   \quad (\because \blkref{finite_sum_of_scalar_multiples}) \\
&= \sum_{m=0}^{N}\sum_{k=0}^{m}\left(\frac{1}{m!}\binom{m}{k}\right)X^{k}\,Y\,(-X)^{m-k}
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \sum_{m=0}^{N}\sum_{k=0}^{m}\frac{1}{k!\,(m-k)!}\,X^{k}\,Y\,(-X)^{m-k}
   \quad (\because \tfrac{1}{m!}\tbinom{m}{k}=\tfrac{1}{k!\,(m-k)!}\text{. }\blkref{real_inclusion_preserves_product}) \\
&= \sum_{(p,q)\in T_N}\frac{1}{p!\,q!}\,X^{p}\,Y\,(-X)^{q},
\qquad T_N:=\left\{(p,q)\in\mathbb{Z}_{\ge 0}^{2} \;\middle|\; p+q\le N\right\}
   \quad (\because \text{bijection of indices } (m,k)\mapsto(k,\ m-k))
\end{aligned}`,
      ),
      paragraph([
        "(the last equality holds because ",
        math(String.raw`(m,k)\mapsto(p,q):=(k,\ m-k)`),
        " is a bijection from ",
        math(String.raw`\{(m,k)\mid 0\le m\le N,\ 0\le k\le m\}`),
        " to ",
        math(String.raw`T_N`),
        "; its inverse map is ",
        math(String.raw`(p,q)\mapsto(p+q,\ p)`),
        "). Since ",
        math(String.raw`T_N\subset\{0,\dots,N\}^2`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Q_N-P_N
&= \sum_{(p,q)\in\{0,\dots,N\}^{2}}\frac{1}{p!\,q!}\,X^{p}\,Y\,(-X)^{q}
   -\sum_{(p,q)\in T_N}\frac{1}{p!\,q!}\,X^{p}\,Y\,(-X)^{q}
   \quad (\because \text{the two finite-sum expressions above}) \\
&= \sum_{(p,q)\in\{0,\dots,N\}^{2}\setminus T_N}\frac{1}{p!\,q!}\,X^{p}\,Y\,(-X)^{q}
   \quad (\because T_N\subset\{0,\dots,N\}^{2} \text{, so the second finite sum can be subtracted from the first termwise}) \\
&= \sum_{(p,q)\in D_N}\frac{1}{p!\,q!}\,X^{p}\,Y\,(-X)^{q},
\qquad
D_N := \left\{(p,q) \;\middle|\; 0\le p,q\le N,\ p+q>N\right\}
   \quad (\because D_N \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "Step 4: termwise norm estimate. For ",
        math(String.raw`p,q\in\mathbb{Z}_{\ge 0}`),
        ",",
      ]),
      displayMath(
        String.raw`\left\|X^{p}\,Y\,(-X)^{q}\right\| \le a^{p+q}\,\|Y\|`,
      ),
      paragraph([
        "holds. As a preparation, we show ",
        math(String.raw`\|X^{l}\|\le a^{l}`),
        " and ",
        math(String.raw`\|(-X)^{l}\|\le a^{l}`),
        " for ",
        math(String.raw`l\in\mathbb{Z}_{\ge 1}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|X^{l}\right\|
&\le \|X\|^{l}
   \quad (\because \blkref{matrix_power_norm_bound}\ (A=X)) \\
&= a^{l}
   \quad (\because a \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "holds. With the sign attached, using ",
        math(String.raw`-X=(-1)X`),
        " (",
        ref("negation_is_scalar_multiple_by_minus_one"),
        "),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|(-X)^{l}\right\|
&\le \|-X\|^{l}
   \quad (\because \blkref{matrix_power_norm_bound}\ (A=-X)) \\
&= \|(-1)X\|^{l}
   \quad (\because \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= \left(|-1|\,\|X\|\right)^{l}
   \quad (\because \blkref{matrix_norm_triangle_inequality}\ \text{(2)}\ (c=-1)) \\
&= a^{l}
   \quad (\because |-1|=1\ \text{(by}\ \blkref{abs_basic_properties}\ \text{(5),}\ |-1_{\mathbb{C}}|=|-1|=1\text{) and}\ a \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "Using the above, we estimate the 4 cases of ",
        math(String.raw`p,q`),
        ".",
      ]),
      list([
        [
          "In the case ",
          math(String.raw`p\ge 1,\ q\ge 1`),
          ",",
          displayMath(
            String.raw`\begin{aligned}
\left\|X^{p}\,Y\,(-X)^{q}\right\|
&\le \left\|X^{p}\right\|\,\left\|Y\,(-X)^{q}\right\|
   \quad (\because \text{submultiplicativity of the norm; }\blkref{matrix_norm_submultiplicativity}) \\
&\le \left\|X^{p}\right\|\,\|Y\|\,\left\|(-X)^{q}\right\|
   \quad (\because \text{submultiplicativity of the norm; }\blkref{matrix_norm_submultiplicativity}) \\
&\le a^{p}\,\|Y\|\,\left\|(-X)^{q}\right\|
   \quad (\because \|X^{p}\|\le a^{p}) \\
&\le a^{p}\,\|Y\|\,a^{q}
   \quad (\because \|(-X)^{q}\|\le a^{q})
\end{aligned}`,
          ),
        ],
        [
          "In the case ",
          math(String.raw`p=0,\ q\ge 1`),
          ",",
          displayMath(
            String.raw`\begin{aligned}
\left\|X^{0}\,Y\,(-X)^{q}\right\|
&= \left\|Y\,(-X)^{q}\right\|
   \quad (\because X^{0}=I \text{ and } IY=Y\text{; }\blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&\le \|Y\|\,\left\|(-X)^{q}\right\|
   \quad (\because \text{submultiplicativity of the norm; }\blkref{matrix_norm_submultiplicativity}) \\
&\le \|Y\|\,a^{q}
   \quad (\because \|(-X)^{q}\|\le a^{q}) \\
&= a^{0}\,\|Y\|\,a^{q}
   \quad (\because a^{0}=1)
\end{aligned}`,
          ),
        ],
        [
          "In the case ",
          math(String.raw`p\ge 1,\ q=0`),
          ",",
          displayMath(
            String.raw`\begin{aligned}
\left\|X^{p}\,Y\,(-X)^{0}\right\|
&= \left\|X^{p}\,Y\right\|
   \quad (\because (-X)^{0}=I \text{ and } YI=Y\text{; }\blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&\le \left\|X^{p}\right\|\,\|Y\|
   \quad (\because \text{submultiplicativity of the norm; }\blkref{matrix_norm_submultiplicativity}) \\
&\le a^{p}\,\|Y\|
   \quad (\because \|X^{p}\|\le a^{p}) \\
&= a^{p}\,\|Y\|\,a^{0}
   \quad (\because a^{0}=1)
\end{aligned}`,
          ),
        ],
        [
          "In the case ",
          math(String.raw`p=q=0`),
          ",",
          displayMath(
            String.raw`\begin{aligned}
\left\|X^{0}\,Y\,(-X)^{0}\right\|
&= \left\|Y\,(-X)^{0}\right\|
   \quad (\because X^{0}=I \text{ and } IY=Y\text{; }\blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \|Y\|
   \quad (\because (-X)^{0}=I \text{ and } YI=Y\text{; }\blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= a^{0}\,\|Y\|\,a^{0}
   \quad (\because a^{0}=1)
\end{aligned}`,
          ),
        ],
      ]),
      paragraph([
        "In every case the following holds.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|X^{p}\,Y\,(-X)^{q}\right\|
&\le a^{p}\,\|Y\|\,a^{q}
   \quad (\because \text{the 4 cases above}) \\
&= a^{p}\,a^{q}\,\|Y\|
   \quad (\because \text{commutativity of multiplication of real numbers}) \\
&= a^{p+q}\,\|Y\|
   \quad (\because \text{law of exponents})
\end{aligned}`,
      ),
      paragraph([
        "Step 5: ",
        math(String.raw`\|Q_N-P_N\|\to 0`),
        ". Let ",
        math(String.raw`N\in\mathbb{Z}_{\ge 1}`),
        " and set ",
        math(String.raw`L:=\left\lfloor N/2\right\rfloor`),
        " (the largest nonnegative integer satisfying ",
        math(String.raw`2L\le N`),
        "). If ",
        math(String.raw`(p,q)\in D_N`),
        ", then ",
        math(String.raw`p\ge L+1`),
        " or ",
        math(String.raw`q\ge L+1`),
        " (if ",
        math(String.raw`p\le L`),
        " and ",
        math(String.raw`q\le L`),
        ", then ",
        math(String.raw`p+q\le 2L\le N`),
        ", contradicting ",
        math(String.raw`p+q>N`),
        "). Therefore",
      ]),
      displayMath(
        String.raw`D_N \subset
\underbrace{\left\{(p,q) \mid L+1\le p\le N,\ 0\le q\le N\right\}}_{=:A_N}
\cup
\underbrace{\left\{(p,q) \mid 0\le p\le N,\ L+1\le q\le N\right\}}_{=:B_N}`,
      ),
      paragraph([
        "holds (since ",
        math(String.raw`N\ge 1`),
        " gives ",
        math(String.raw`L\le N/2<N`),
        ", that is, ",
        math(String.raw`L+1\le N`),
        ", the sets ",
        math(String.raw`A_N,B_N`),
        " are nonempty).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|Q_N-P_N\right\|
&\le \sum_{(p,q)\in D_N}\frac{1}{p!\,q!}\left\|X^{p}Y(-X)^{q}\right\|
   \quad (\because \text{triangle inequality and homogeneity; }\blkref{matrix_norm_triangle_inequality}\text{. }\tfrac{1}{p!\,q!}>0\text{. }\blkref{real_inverse_of_positive_is_positive}) \\
&\le \sum_{(p,q)\in D_N}\|Y\|\left(\frac{a^{p}}{p!}\cdot\frac{a^{q}}{q!}\right)
   \quad (\because \text{the termwise estimate of Step 4, and }\blkref{finite_sum_of_real_numbers_is_monotone}) \\
&= \|Y\|\sum_{(p,q)\in D_N}\frac{a^{p}}{p!}\cdot\frac{a^{q}}{q!}
   \quad (\because \blkref{finite_sum_of_real_scalar_multiples}) \\
&\le \|Y\|\left(\sum_{(p,q)\in A_N}\frac{a^{p}}{p!}\frac{a^{q}}{q!}
   +\sum_{(p,q)\in B_N}\frac{a^{p}}{p!}\frac{a^{q}}{q!}\right)
   \quad (\because D_N\subset A_N\cup B_N,\ \text{each term} \ge 0\text{. }\blkref{inclusion_zz_to_rr_is_monotone_on_nonnegatives})
\end{aligned}`,
      ),
      paragraph([
        "Here ",
        math(String.raw`\sum_{q=0}^{N}\frac{a^{q}}{q!}=E_N(a)\le E(a)`),
        " and ",
        math(String.raw`\sum_{p=L+1}^{N}\frac{a^{p}}{p!}\le R_{L}(a)`),
        " (applying the latter part of (3) with ",
        math(String.raw`p=L+1\ge 1,\ q=N`),
        "), so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{(p,q)\in A_N}\frac{a^{p}}{p!}\frac{a^{q}}{q!}
&= \left(\sum_{p=L+1}^{N}\frac{a^{p}}{p!}\right)\left(\sum_{q=0}^{N}\frac{a^{q}}{q!}\right)
   &&(\because\ \text{decomposition of a finite sum over a rectangular index set into a product (distributivity). }\blkref{finite_sum_of_real_scalar_multiples}) \\
&\le R_{L}(a)\left(\sum_{q=0}^{N}\frac{a^{q}}{q!}\right)
   &&(\because\ \sum_{p=L+1}^{N}\tfrac{a^{p}}{p!}\le R_{L}(a)\ \text{and}\ \sum_{q=0}^{N}\tfrac{a^{q}}{q!}\ge 0\text{; }\blkref{real_exp_series_converges}) \\
&= R_{L}(a)\,E_N(a)
   &&(\because\ \blkref{def_real_exp_series}\ \text{:}\ E_N(a)\ \text{: definition}) \\
&\le R_{L}(a)\,E(a)
   &&(\because\ E_N(a)\le E(a)\ \text{and}\ R_{L}(a)\ge 0\text{; }\blkref{real_exp_series_converges})
\end{aligned}`,
      ),
      paragraph(["Repeating the same 4 lines for ", math(String.raw`B_N`), ","]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{(p,q)\in B_N}\frac{a^{p}}{p!}\frac{a^{q}}{q!}
&= \left(\sum_{p=0}^{N}\frac{a^{p}}{p!}\right)\left(\sum_{q=L+1}^{N}\frac{a^{q}}{q!}\right)
   &&(\because\ \text{decomposition of a finite sum over a rectangular index set into a product (distributivity). }\blkref{finite_sum_of_real_scalar_multiples}) \\
&\le \left(\sum_{p=0}^{N}\frac{a^{p}}{p!}\right)R_{L}(a)
   &&(\because\ \sum_{q=L+1}^{N}\tfrac{a^{q}}{q!}\le R_{L}(a)\ \text{and}\ \sum_{p=0}^{N}\tfrac{a^{p}}{p!}\ge 0\text{; }\blkref{real_exp_series_converges}) \\
&= E_N(a)\,R_{L}(a)
   &&(\because\ \blkref{def_real_exp_series}\ \text{:}\ E_N(a)\ \text{: definition}) \\
&\le E(a)\,R_{L}(a)
   &&(\because\ E_N(a)\le E(a)\ \text{and}\ R_{L}(a)\ge 0\text{; }\blkref{real_exp_series_converges})
\end{aligned}`,
      ),
      paragraph(["Hence"]),
      displayMath(
        String.raw`\begin{aligned}
\left\|Q_N-P_N\right\|
&\le \|Y\|\left(\sum_{(p,q)\in A_N}\frac{a^{p}}{p!}\frac{a^{q}}{q!}
   +\sum_{(p,q)\in B_N}\frac{a^{p}}{p!}\frac{a^{q}}{q!}\right)
   &&(\because\ \text{the last line of the estimate of}\ \left\|Q_N-P_N\right\|\ \text{above}) \\
&\le \|Y\|\bigl(R_{L}(a)\,E(a)+E(a)\,R_{L}(a)\bigr)
   &&(\because\ \text{the preceding 2 estimates and}\ \|Y\|\ge 0) \\
&= 2\,\|Y\|\,E(a)\,R_{L}(a)
   &&(\because\ \text{commutativity of multiplication of real numbers and}\ c+c=2c)
\end{aligned}`,
      ),
      paragraph([
        "holds (",
        math(String.raw`L=\left\lfloor N/2\right\rfloor`),
        ").",
      ]),
      paragraph([
        "As ",
        math(String.raw`N\to\infty`),
        ", ",
        math(String.raw`L=\lfloor N/2\rfloor\to\infty`),
        ", and by ",
        ref("real_exp_series_converges"),
        " (3), ",
        math(String.raw`R_{L}(a)\to 0`),
        ". Since ",
        math(String.raw`2\|Y\|E(a)`),
        " is a constant independent of ",
        math(String.raw`N`),
        ", ",
        math(String.raw`\|Q_N-P_N\|\to 0`),
        ".",
      ]),
      paragraph([
        "Step 6: conclusion. By Step 2, ",
        math(String.raw`\|Q_N-\exp(X)Y\exp(-X)\|\to 0`),
        ", and by Step 5, ",
        math(String.raw`\|Q_N-P_N\|\to 0`),
        ". By the basic properties of the norm ((2)(3) of ",
        ref("matrix_norm_triangle_inequality"),
        ") and estimates of sequences of real numbers,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\|P_N-\exp(X)\,Y\,\exp(-X)\right\|
&= \left\|\left(P_N-Q_N\right)+\left(Q_N-\exp(X)\,Y\,\exp(-X)\right)\right\|
   &&(\because\ \text{associativity of matrix addition and}\ (-Q_N)+Q_N=O) \\
&\le \left\|P_N-Q_N\right\|+\left\|Q_N-\exp(X)\,Y\,\exp(-X)\right\|
   &&(\because\ \text{triangle inequality of the norm; }\blkref{matrix_norm_triangle_inequality}) \\
&= \left\|Q_N-P_N\right\|+\left\|Q_N-\exp(X)\,Y\,\exp(-X)\right\|
   &&(\because\ \text{homogeneity of the norm with}\ c=-1\ \text{; }\blkref{matrix_norm_triangle_inequality}) \\
&\longrightarrow 0+0
   &&(\because\ \text{Step 5 and Step 2}) \\
&= 0
   &&(\because\ \text{additive identity of the real numbers})
\end{aligned}`,
      ),
      paragraph([
        "and since the left-hand side is nonnegative ((1) of ",
        ref("matrix_norm_triangle_inequality"),
        "), ",
        math(String.raw`\left\|P_N-\exp(X)\,Y\,\exp(-X)\right\|\to 0`),
        ". That is, ",
        math(String.raw`P_N\to\exp(X)Y\exp(-X)`),
        ". This gives Claim (1) (convergence of the series) and the first equality ",
        math(String.raw`\exp(X)Y\exp(-X)=\sum_{m=0}^{\infty}\frac{1}{m!}\mathrm{ad}_X^{m}(Y)`),
        " of (2). The second equality follows from ",
        math(String.raw`\exp(\mathrm{ad}_X)(Y)=\lim_{N\to\infty}P_N`),
        " in Step 1 and the uniqueness of limits (",
        ref("matrix_norm_triangle_inequality"),
        " (4)).",
      ]),
      paragraph([
        "Step 7: (3). First we observe that ",
        math(String.raw`X`),
        " and ",
        math(String.raw`-X`),
        " commute.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
X(-X)
&= -\left(XX\right)
   &&(\because\ \blkref{negation_factors_out_of_right_factor}\ (A = X,\ B = X)) \\
&= -X^2
   &&(\because\ \text{definition of matrix powers}) \\
&= -\left(XX\right)
   &&(\because\ \text{definition of matrix powers}) \\
&= (-X)X
   &&(\because\ \blkref{negation_factors_out_of_left_factor}\ (A = X,\ B = X))
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\exp(X)\exp(-X)
&= \exp\!\left(X+(-X)\right)
   &&(\because\ \text{product of the exponentials of 2 commuting matrices}\ \blkref{theorem_exp_product}\ \text{and, as shown just above,}\ X(-X)=(-X)X) \\
&= \exp(O)
   &&(\because\ \text{additive inverse for matrices}\ X+(-X)=O) \\
&= I
   &&(\because\ \text{the exponential of the zero matrix is the identity matrix}\ \blkref{theorem_exp_zero})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\exp(-X)\exp(X)
&= \exp\!\left((-X)+X\right)
   &&(\because\ \text{product of the exponentials of 2 commuting matrices}\ \blkref{theorem_exp_product}\ \text{and, as shown just above,}\ (-X)X=X(-X)) \\
&= \exp(O)
   &&(\because\ \text{additive inverse for matrices}\ (-X)+X=O) \\
&= I
   &&(\because\ \text{the exponential of the zero matrix is the identity matrix}\ \blkref{theorem_exp_zero})
\end{aligned}`,
      ),
      paragraph([
        "Since both products are ",
        math(String.raw`I`),
        ", by ",
        ref("def_invertible_matrix"),
        " ",
        math(String.raw`\exp(X)`),
        " is invertible and ",
        math(String.raw`\exp(X)^{-1}=\exp(-X)`),
        ". Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{Ad}_{\exp(X)}(Y)
&= \exp(X)\,Y\,\exp(X)^{-1}
   &&(\because\ \mathrm{Ad}\ \text{: definition}) \\
&= \exp(X)\,Y\,\exp(-X)
   &&(\because\ \text{as shown just above,}\ \exp(X)^{-1}=\exp(-X)) \\
&= \exp(\mathrm{ad}_X)(Y)
   &&(\because\ \text{(2) shown in Step 6; }\ \mathrm{ad}_X\ \text{is defined in}\ \blkref{def_ad_X_matrix})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）に対応ブロックは無い。原文は一般の Lie 群に対する " +
          "Ad(exp X)=exp(ad X) と Brian Hall Prop 3.35（Matrix Lie群版）を未証明のまま置いていたが、" +
          "本プロジェクトで実際に必要なのは複素行列環 Mat(n,C) 上の版だけである。" +
          "そちらは labels: ad_binomial / def_ad_X_matrix（交換子の純代数）、labels: def_matrix_norm / " +
          "matrix_norm_triangle_inequality / matrix_norm_submultiplicativity / matrix_completeness（ノルムと完備性）、" +
          "labels: real_exp_series_converges / matrix_exp_series_converges / exp_converges / def_exp（指数級数とその定義）、" +
          "labels: theorem_exp_product / theorem_exp_zero（可逆性）を使って完全に証明できるので、" +
        "Lie 群論を経由せずここで証明した。",
        "2026-09-04 の式変形統一で、指数の積・零行列の指数・ad_X の定義への後置き参照を削り、それぞれを使う行末の (∵ …) へ \\blkref を移した。内容・式変形・根拠は変えていない。",
        "2026-09-04 の式変形統一で、Step 4 の冪と項別ノルム評価に後置きしていた劣乗法性・斉次性の参照を、各適用行の末尾へ移した。内容・式変形・根拠は変えていない。",
        "2026-09-04 の式変形統一で、Step 5 の三角不等式・斉次性と指数級数の尾部評価に後置きしていた参照を、各適用行の末尾へ移した。内容・式変形・根拠は変えていない。",
        "2026-09-04 の式変形統一で、Step 6 の三角不等式と斉次性に前置きしていた参照を、各適用行の末尾へ移した。内容・式変形・根拠は変えていない。",
        "2026-09-04 の式変形統一で、Step 7 の指数の積の定理に前置きしていた参照段落を削った（各適用行の末尾に同じ \\blkref が既にある）。内容・式変形・根拠は変えていない。",
        "2026-11-02: Step 1 の ad_X(cZ) の鎖で、名前だけの根拠「スカラー倍と行列の積の両立」で 2 つの項を同時に変えていた 1 行を、scalar_multiple_factors_out_of_right_factor（X(cZ)=c(XZ)）と scalar_multiple_factors_out_of_left_factor（(cZ)X=c(ZX)）の 2 行に割ってラベル参照に替えた。",
        "2026-11-02: Step 1 の ad_X(cZ) の鎖の名前だけの根拠「スカラー倍の分配律」を scalar_multiple_distributes_over_matrix_difference へ、Step 7 の X(−X)=(−X)X の鎖の「行列のスカラー倍と積の両立を c=−1 に取ること」2 か所を negation_factors_out_of_right_factor・negation_factors_out_of_left_factor へのラベル参照に替えた（−X は def_matrix_negation の成分ごとの符号反転なので、(−1)X のスカラー倍としてではなく符号反転の主張として引く）。",
      ],
    },
  },
]);
