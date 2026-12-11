import { defineBlocks, paragraph, math, displayMath, ref } from "../schema.ts";

const SRC = "structured-latex/content/011_max_eigenvalue.ts";

export default defineBlocks([
  {
    id: "heading_max_eigenvalue",
    kind: "heading",
    level: 2,
    origin: { path: SRC, ordinal: 1 },
    title: { text: "Cauchy–Schwarz inequality for positive semidefinite bilinear forms" },
    labels: [],
  },

  {
    id: "maxeig_definition_real_bilinear_value",
    kind: "definition",
    title: { tex: String.raw`\text{The number built from real column vectors and a real matrix: } x^\top Py` },
    labels: ["def_real_bilinear_value"],
    lean: ["Ising2D.realMatrix_conf_bilinear_value_eq_def_real_bilinear_value", "Ising2D.realMatrix_conf_bilinear_value_apply", "Ising2D.realBilinearValue"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ". ",
        math(String.raw`\mathbb{R}^n`),
        " is the set of ",
        math(String.raw`n`),
        "-tuples ",
        math(String.raw`x = (x_1,\dots,x_n)`),
        " of real numbers, and ",
        math(String.raw`\mathrm{Mat}(n,\mathbb{R})`),
        " is the set of matrices with ",
        math(String.raw`n`),
        " rows and ",
        math(String.raw`n`),
        " columns whose entries ",
        math(String.raw`P_{kl}`),
        " (",
        math(String.raw`k,l \in \{1,\dots,n\}`),
        ") are real numbers. For ",
        math(String.raw`x, y \in \mathbb{R}^n`),
        " and ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{R})`),
        ", define",
      ]),
      displayMath(String.raw`x^\top P y := \sum_{k=1}^{n}\sum_{l=1}^{n} x_k\,P_{kl}\,y_l \in \mathbb{R}`),
      paragraph([
        "Here ",
        math(String.raw`x_k\,P_{kl}\,y_l := \bigl(x_k\,P_{kl}\bigr)\,y_l`),
        " is the product in ",
        math(String.raw`\mathbb{R}`),
        ", and ",
        math(String.raw`\sum`),
        " is the finite sum in ",
        math(String.raw`\mathbb{R}`),
        ", added in order from the left as in ",
        ref("def_finite_sum_of_complex_numbers"),
        ". ",
        math(String.raw`x^\top Py`),
        " is a single symbol defined by this formula; it is not read as a combination of the transpose of a column vector and matrix products.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。psd_cauchy_schwarz は x^⊤Px を定めずに使い、根拠を「成分積は mat_mult の式を実数成分について用い」としていた（mat_mult は複素行列についてだけ述べ、数ベクトルを n×1 行列とみなす同一視を含む）。def_conjugate_bilinear_value と同じく、値を成分の和で定める記号として切り出した。",
      ],
    },
  },

  {
    id: "maxeig_definition_real_symmetric_matrix",
    kind: "definition",
    title: { text: "Symmetry of a real matrix" },
    labels: ["def_real_symmetric_matrix"],
    lean: ["Ising2D.RealMatrixIsSymmetric"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{R})`),
        " (notation of ",
        ref("def_real_bilinear_value"),
        "). ",
        math(String.raw`P`),
        " is said to be symmetric if ",
        math(String.raw`P_{kl} = P_{lk}`),
        " for all ",
        math(String.raw`k,l \in \{1,\dots,n\}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。psd_cauchy_schwarz は「対称」を P^⊤ = P と書いていたが、実数の行列の転置は本文に定義が無いので、成分の等式で定めた。",
      ],
    },
  },

  {
    id: "maxeig_claim_real_bilinear_value_of_symmetric_matrix_is_symmetric",
    kind: "claim",
    title: { tex: String.raw`\text{For a symmetric real matrix, }u^\top P v\text{ and }v^\top P u\text{ are equal}` },
    labels: ["real_bilinear_value_of_symmetric_matrix_is_symmetric"],
    lean: ["Ising2D.real_bilinear_value_of_symmetric_matrix_is_symmetric"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and let ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{R})`),
        " be symmetric (",
        ref("def_real_symmetric_matrix"),
        "). For ",
        math(String.raw`u, v \in \mathbb{R}^n`),
        ", ",
        math(String.raw`u^\top Pv,\ v^\top Pu \in \mathbb{R}`),
        " are values of ",
        ref("def_real_bilinear_value"),
        ". Then",
      ]),
      displayMath(String.raw`u^\top P v = v^\top P u`),
      paragraph([
        "holds. ",
        math(String.raw`\mathbb{R}`),
        " is used because this claim is applied, in ",
        ref("psd_cauchy_schwarz"),
        " and in the chapter on the thermodynamic limit, to matrices whose entries take real values. The proof uses only commutativity and associativity of multiplication in ",
        math(String.raw`\mathbb{R}`),
        " and finite sums, and does not use limits or completeness.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
u^\top Pv
&=\sum_{k=1}^{n}\sum_{l=1}^{n} u_k\,P_{kl}\,v_l
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to P,\ x \to u,\ y \to v)\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(u_k\,P_{lk}\bigr)\,v_l
&&\bigl(\because\ P\ \text{is symmetric:}\ \blkref{def_real_symmetric_matrix}\ (k \to k,\ l \to l)\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} v_l\,\bigl(u_k\,P_{lk}\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ (u_k\,P_{lk})\,v_l = v_l\,(u_k\,P_{lk})\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} v_l\,\bigl(P_{lk}\,u_k\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ u_k\,P_{lk} = P_{lk}\,u_k\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(v_l\,P_{lk}\bigr)\,u_k
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication, applied to each term}\bigr)\\
&=\sum_{l=1}^{n}\sum_{k=1}^{n} \bigl(v_l\,P_{lk}\bigr)\,u_k
&&\bigl(\because\ \blkref{finite_double_sum_of_real_numbers_interchange}\ (n_1 \to n,\ n_2 \to n,\ c_{k,l} \to (v_l\,P_{lk})\,u_k)\bigr)\\
&=v^\top Pu
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to P,\ x \to v,\ y \to u.\text{ The summation indices}\ k, l\ \text{are written as}\ l, k\ \text{})\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。psd_cauchy_schwarz の証明の準備に置いていた u^⊤Pv = v^⊤Pu の鎖を、ほかの証明からも引けるよう主張として切り出した（c_between_Lambda_half_and_twice_Lambda_half の Step 2 を W_ℝ・ε_ℝ で書き直すときに引く）。準備の鎖の「ℝ の乗法の結合則・可換則」の一行は、可換則 2 回と結合則 1 回の 3 行に割った。数値検証: sagemath/check/real_bilinear_value_of_symmetric_matrix_is_symmetric/。",
      ],
    },
  },

  {
    id: "maxeig_claim_real_bilinear_value_is_additive_in_right_vector",
    kind: "claim",
    title: { tex: String.raw`\text{If the right vector is an entrywise sum, the real bilinear value }x^\top P w\text{ splits into a sum}` },
    labels: ["real_bilinear_value_is_additive_in_right_vector"],
    lean: ["Ising2D.real_bilinear_value_is_additive_in_right_vector"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{R})`),
        ", ",
        math(String.raw`x, y, z, w \in \mathbb{R}^n`),
        " (notation of ",
        ref("def_real_bilinear_value"),
        "), and assume that ",
        math(String.raw`w_l = y_l + z_l`),
        " (",
        math(String.raw`y_l + z_l`),
        " is the sum in ",
        math(String.raw`\mathbb{R}`),
        ") for all ",
        math(String.raw`l \in \{1,\dots,n\}`),
        ". ",
        math(String.raw`x^\top Pw,\ x^\top Py,\ x^\top Pz \in \mathbb{R}`),
        " are values of ",
        ref("def_real_bilinear_value"),
        ". Then",
      ]),
      displayMath(String.raw`x^\top P w = x^\top P y + x^\top P z`),
      paragraph([
        "holds. The sum in ",
        math(String.raw`x^\top P y + x^\top P z`),
        " is the sum in ",
        math(String.raw`\mathbb{R}`),
        ". Since the sum of elements of ",
        math(String.raw`\mathbb{R}^n`),
        " is not defined in the main text, ",
        math(String.raw`w`),
        " is given by equalities of entries. ",
        math(String.raw`\mathbb{R}`),
        " is used because this claim is applied, in the chapter on the thermodynamic limit, to matrices whose entries take real values. The proof uses only distributivity in ",
        math(String.raw`\mathbb{R}`),
        " and finite sums, and does not use limits or completeness.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
x^\top Pw
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(x_k\,P_{kl}\bigr)\,w_l
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to P,\ x \to x,\ y \to w)\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(x_k\,P_{kl}\bigr)\,\bigl(y_l + z_l\bigr)
&&\bigl(\because\ \text{assumption}\ w_l = y_l + z_l\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \Bigl(\bigl(x_k\,P_{kl}\bigr)\,y_l + \bigl(x_k\,P_{kl}\bigr)\,z_l\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ a\,(b + c) = a\,b + a\,c\ (a \to x_k\,P_{kl},\ b \to y_l,\ c \to z_l)\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\Bigl(\Bigl(\sum_{l=1}^{n} \bigl(x_k\,P_{kl}\bigr)\,y_l\Bigr) + \Bigl(\sum_{l=1}^{n} \bigl(x_k\,P_{kl}\bigr)\,z_l\Bigr)\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_real_sums}\ (m \to n,\ \text{index}\ j \to l,\ a_l \to (x_k\,P_{kl})\,y_l,\ b_l \to (x_k\,P_{kl})\,z_l)\ \text{for each}\ k\ \text{}\bigr)\\
&=\Bigl(\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(x_k\,P_{kl}\bigr)\,y_l\Bigr) + \Bigl(\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(x_k\,P_{kl}\bigr)\,z_l\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_real_sums}\ (m \to n,\ \text{index}\ j \to k,\ a_k \to \textstyle\sum_{l=1}^{n} (x_k\,P_{kl})\,y_l,\ b_k \to \textstyle\sum_{l=1}^{n} (x_k\,P_{kl})\,z_l)\bigr)\\
&=x^\top Py + x^\top Pz
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to P,\ x \to x,\ y \to y\ \text{and}\ y \to z)\ \text{from right to left, applied at 2 places simultaneously}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 を W_ℝ・ε_ℝ で書き直すとき、v := u + ε_ℝu について v^⊤W_ℝv を展開する段で引くために足した。数値検証: sagemath/check/real_bilinear_value_is_additive_in_right_vector/。",
      ],
    },
  },

  {
    id: "maxeig_claim_real_bilinear_value_is_additive_in_left_vector",
    kind: "claim",
    title: { tex: String.raw`\text{If the left vector is an entrywise sum, the real bilinear value }w^\top P x\text{ splits into a sum}` },
    labels: ["real_bilinear_value_is_additive_in_left_vector"],
    lean: ["Ising2D.real_bilinear_value_is_additive_in_left_vector"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{R})`),
        ", ",
        math(String.raw`x, y, z, w \in \mathbb{R}^n`),
        " (notation of ",
        ref("def_real_bilinear_value"),
        "), and assume that ",
        math(String.raw`w_k = y_k + z_k`),
        " (",
        math(String.raw`y_k + z_k`),
        " is the sum in ",
        math(String.raw`\mathbb{R}`),
        ") for all ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ". ",
        math(String.raw`w^\top Px,\ y^\top Px,\ z^\top Px \in \mathbb{R}`),
        " are values of ",
        ref("def_real_bilinear_value"),
        ". Then",
      ]),
      displayMath(String.raw`w^\top P x = y^\top P x + z^\top P x`),
      paragraph([
        "holds. The sum in ",
        math(String.raw`y^\top P x + z^\top P x`),
        " is the sum in ",
        math(String.raw`\mathbb{R}`),
        ". Since the sum of elements of ",
        math(String.raw`\mathbb{R}^n`),
        " is not defined in the main text, ",
        math(String.raw`w`),
        " is given by equalities of entries. ",
        math(String.raw`\mathbb{R}`),
        " is used because this claim is applied, in the chapter on the thermodynamic limit, to matrices whose entries take real values. The proof uses only distributivity in ",
        math(String.raw`\mathbb{R}`),
        " and finite sums, and does not use limits or completeness.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
w^\top Px
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(w_k\,P_{kl}\bigr)\,x_l
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to P,\ x \to w,\ y \to x)\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \Bigl(\bigl(y_k + z_k\bigr)\,P_{kl}\Bigr)\,x_l
&&\bigl(\because\ \text{assumption}\ w_k = y_k + z_k\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(y_k\,P_{kl} + z_k\,P_{kl}\bigr)\,x_l
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (b + c)\,a = b\,a + c\,a\ (a \to P_{kl},\ b \to y_k,\ c \to z_k)\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \Bigl(\bigl(y_k\,P_{kl}\bigr)\,x_l + \bigl(z_k\,P_{kl}\bigr)\,x_l\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (b + c)\,a = b\,a + c\,a\ (a \to x_l,\ b \to y_k\,P_{kl},\ c \to z_k\,P_{kl})\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\Bigl(\Bigl(\sum_{l=1}^{n} \bigl(y_k\,P_{kl}\bigr)\,x_l\Bigr) + \Bigl(\sum_{l=1}^{n} \bigl(z_k\,P_{kl}\bigr)\,x_l\Bigr)\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_real_sums}\ (m \to n,\ \text{index}\ j \to l,\ a_l \to (y_k\,P_{kl})\,x_l,\ b_l \to (z_k\,P_{kl})\,x_l)\ \text{for each}\ k\ \text{}\bigr)\\
&=\Bigl(\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(y_k\,P_{kl}\bigr)\,x_l\Bigr) + \Bigl(\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(z_k\,P_{kl}\bigr)\,x_l\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_real_sums}\ (m \to n,\ \text{index}\ j \to k,\ a_k \to \textstyle\sum_{l=1}^{n} (y_k\,P_{kl})\,x_l,\ b_k \to \textstyle\sum_{l=1}^{n} (z_k\,P_{kl})\,x_l)\bigr)\\
&=y^\top Px + z^\top Px
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to P,\ x \to y,\ y \to x\ \text{and}\ x \to z,\ y \to x)\ \text{from right to left, applied at 2 places simultaneously}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 を W_ℝ・ε_ℝ で書き直すとき、v := u + ε_ℝu について v^⊤W_ℝv を展開する段で引くために足した。右のベクトルについての real_bilinear_value_is_additive_in_right_vector と別のブロックにした（1 ブロック 1 主張）。数値検証: sagemath/check/real_bilinear_value_is_additive_in_left_vector/。",
      ],
    },
  },

  {
    id: "maxeig_claim_real_bilinear_value_with_nonnegative_entries_is_nonnegative",
    kind: "claim",
    title: { tex: String.raw`\text{For a real matrix with nonnegative entries and two real vectors with nonnegative entries, }x^\top P y\text{ is nonnegative}` },
    labels: ["real_bilinear_value_with_nonnegative_entries_is_nonnegative"],
    lean: ["Ising2D.real_bilinear_value_with_nonnegative_entries_is_nonnegative"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{R})`),
        " and ",
        math(String.raw`x, y \in \mathbb{R}^n`),
        " (notation of ",
        ref("def_real_bilinear_value"),
        ") satisfy ",
        math(String.raw`P_{kl} \geq 0`),
        ", ",
        math(String.raw`x_k \geq 0`),
        ", and ",
        math(String.raw`y_l \geq 0`),
        " (the order of ",
        math(String.raw`\mathbb{R}`),
        ") for all ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ". ",
        math(String.raw`x^\top Py \in \mathbb{R}`),
        " is the value of ",
        ref("def_real_bilinear_value"),
        ". Then",
      ]),
      displayMath(String.raw`x^\top P y \geq 0`),
      paragraph([
        "holds. ",
        math(String.raw`\mathbb{R}`),
        " is used because this claim is applied, in the chapter on the thermodynamic limit, to matrices whose entries take real values. The proof uses only the order, the product, and finite sums in ",
        math(String.raw`\mathbb{R}`),
        ", and does not use limits or completeness.",
      ]),
    ],
    proof: [
      paragraph([
        "As a preparation, take ",
        math(String.raw`p, q \in \{1,\dots,n\}`),
        ". Since ",
        math(String.raw`x_p \geq 0`),
        ", ",
        math(String.raw`P_{pq} \geq 0`),
        ", and ",
        math(String.raw`y_q \geq 0`),
        ", we have",
      ]),
      displayMath(String.raw`x_p\,P_{pq} \geq 0
  \qquad\bigl(\because\ \text{the product of nonnegative real numbers is nonnegative}\ (x_p \geq 0,\ P_{pq} \geq 0)\bigr)`),
      displayMath(String.raw`\bigl(x_p\,P_{pq}\bigr)\,y_q \geq 0
  \qquad\bigl(\because\ \text{the product of nonnegative real numbers is nonnegative}\ (x_p\,P_{pq} \geq 0\ \text{(the inequality above)},\ y_q \geq 0)\bigr)`),
      paragraph([
        "(below, we call the second of these inequalities “nonnegativity of the terms”). Using this, for each ",
        math(String.raw`p \in \{1,\dots,n\}`),
        " we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{l=1}^{n} \bigl(x_p\,P_{pl}\bigr)\,y_l
&\geq \bigl(x_p\,P_{p1}\bigr)\,y_1
&&\bigl(\because\ \blkref{finite_sum_of_nonnegative_reals_is_at_least_each_term}\ (m \to n,\ a_j \to (x_p\,P_{pj})\,y_j,\ k \to 1)\text{. The assumption}\ a_j \geq 0\ \text{is the nonnegativity of the terms}\ (q \to j)\bigr)\\
&\geq 0
&&\bigl(\because\ \text{nonnegativity of the terms}\ (q \to 1)\bigr)
\end{aligned}`),
      paragraph(["(below, we call this inequality “nonnegativity of the row sums”). Using these, we have"]),
      displayMath(String.raw`\begin{aligned}
x^\top Py
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(x_k\,P_{kl}\bigr)\,y_l
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to P,\ x \to x,\ y \to y)\bigr)\\
&\geq \sum_{l=1}^{n} \bigl(x_1\,P_{1l}\bigr)\,y_l
&&\bigl(\because\ \blkref{finite_sum_of_nonnegative_reals_is_at_least_each_term}\ (m \to n,\ a_j \to \textstyle\sum_{l=1}^{n} (x_j\,P_{jl})\,y_l,\ k \to 1)\text{. The assumption}\ a_j \geq 0\ \text{is the nonnegativity of the row sums}\ (p \to j)\bigr)\\
&\geq 0
&&\bigl(\because\ \text{nonnegativity of the row sums}\ (p \to 1)\bigr)
\end{aligned}`),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は u^⊤Wεu ≥ 0 と u^⊤Wu ≥ 0 を「u, εu ≥ 0 と W_kl > 0」の名前だけで出していた。W_ℝ・ε_ℝ で書き直すときに引くために足した。使うのは成分の非負性だけなので、仮定は P_kl ≥ 0 にした。引く finite_sum_of_nonnegative_reals_is_at_least_each_term の記号 a_j・k とぶつからないよう、ベクトルを x・y、準備の添字を p・q と書く。数値検証: sagemath/check/real_bilinear_value_with_nonnegative_entries_is_nonnegative/。",
      ],
    },
  },

  {
    id: "maxeig_claim_real_bilinear_value_of_scalar_multiple_vector",
    kind: "claim",
    title: { tex: String.raw`\text{When a vector is multiplied by a real number, the real bilinear value }w^\top P w\text{ is the original value multiplied by the product of that real number with itself}` },
    labels: ["real_bilinear_value_of_scalar_multiple_vector"],
    lean: ["Ising2D.real_bilinear_value_of_scalar_multiple_vector"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{R})`),
        ", ",
        math(String.raw`u, w \in \mathbb{R}^n`),
        " (notation of ",
        ref("def_real_bilinear_value"),
        "), and ",
        math(String.raw`c \in \mathbb{R}`),
        ", and assume that ",
        math(String.raw`w_k = c\,u_k`),
        " (",
        math(String.raw`c\,u_k`),
        " is the product in ",
        math(String.raw`\mathbb{R}`),
        ") for all ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ". ",
        math(String.raw`w^\top Pw,\ u^\top Pu \in \mathbb{R}`),
        " are values of ",
        ref("def_real_bilinear_value"),
        ". Then",
      ]),
      displayMath(String.raw`w^\top P w = (c\,c)\,\bigl(u^\top P u\bigr)`),
      paragraph([
        "holds. ",
        math(String.raw`c\,c`),
        " and its product with ",
        math(String.raw`u^\top Pu`),
        " are products in ",
        math(String.raw`\mathbb{R}`),
        ". Since multiplication of an element of ",
        math(String.raw`\mathbb{R}^n`),
        " by a real number is not defined in the main text, ",
        math(String.raw`w`),
        " is given by equalities of entries. ",
        math(String.raw`\mathbb{R}`),
        " is used because this claim is applied, in the chapter on the thermodynamic limit, to matrices whose entries take real values. The proof uses only associativity and commutativity of multiplication in ",
        math(String.raw`\mathbb{R}`),
        " and finite sums, and does not use limits or completeness.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
w^\top Pw
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(w_k\,P_{kl}\bigr)\,w_l
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to P,\ x \to w,\ y \to w)\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \Bigl(\bigl(c\,u_k\bigr)\,P_{kl}\Bigr)\,\bigl(c\,u_l\bigr)
&&\bigl(\because\ \text{assumption}\ w_k = c\,u_k\ \text{applied simultaneously to}\ w_k\ \text{and}\ w_l\ \text{in each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \Bigl(c\,\bigl(u_k\,P_{kl}\bigr)\Bigr)\,\bigl(c\,u_l\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\ (c\,u_k)\,P_{kl} = c\,(u_k\,P_{kl})\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} c\,\Bigl(\bigl(u_k\,P_{kl}\bigr)\,\bigl(c\,u_l\bigr)\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\ (c\,s)\,t = c\,(s\,t)\ (s \to u_k\,P_{kl},\ t \to c\,u_l)\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} c\,\Bigl(\Bigl(\bigl(u_k\,P_{kl}\bigr)\,c\Bigr)\,u_l\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\ s\,(c\,u_l) = (s\,c)\,u_l\ (s \to u_k\,P_{kl})\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} c\,\Bigl(\Bigl(c\,\bigl(u_k\,P_{kl}\bigr)\Bigr)\,u_l\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ s\,c = c\,s\ (s \to u_k\,P_{kl})\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} c\,\Bigl(c\,\Bigl(\bigl(u_k\,P_{kl}\bigr)\,u_l\Bigr)\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\ (c\,s)\,u_l = c\,(s\,u_l)\ (s \to u_k\,P_{kl})\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n} c\sum_{l=1}^{n} c\,\Bigl(\bigl(u_k\,P_{kl}\bigr)\,u_l\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to n,\ c \to c,\ x_j \to c\,((u_k\,P_{kj})\,u_j))\ \text{for each}\ k\ \text{}\bigr)\\
&=\sum_{k=1}^{n} c\,\Bigl(c\sum_{l=1}^{n} \bigl(u_k\,P_{kl}\bigr)\,u_l\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to n,\ c \to c,\ x_j \to (u_k\,P_{kj})\,u_j)\ \text{for each}\ k\ \text{}\bigr)\\
&=c\sum_{k=1}^{n} c\sum_{l=1}^{n} \bigl(u_k\,P_{kl}\bigr)\,u_l
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to n,\ c \to c,\ x_j \to c\,\textstyle\sum_{l=1}^{n} (u_j\,P_{jl})\,u_l)\bigr)\\
&=c\,\Bigl(c\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(u_k\,P_{kl}\bigr)\,u_l\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to n,\ c \to c,\ x_j \to \textstyle\sum_{l=1}^{n} (u_j\,P_{jl})\,u_l)\bigr)\\
&=c\,\Bigl(c\,\bigl(u^\top Pu\bigr)\Bigr)
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to P,\ x \to u,\ y \to u)\ \text{from right to left}\bigr)\\
&=(c\,c)\,\bigl(u^\top Pu\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\ c\,(c\,t) = (c\,c)\,t\ (t \to u^\top Pu)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は v̂ := v/‖v‖ について v̂^⊤Wv̂ = v^⊤Wv/‖v‖^2 を「v̂ = v/‖v‖ の代入と二次形式の斉次性」の名前だけで出していた。W_ℝ で書き直すときに c → 1/‖v‖ として引くために足した。実数の冪 c^2（def_power_of_real_number）を経ずに積 c c で述べたのは、引く側で 1/‖v‖ どうしの積として使えば足りるためである。引く finite_sum_of_real_scalar_multiples の記号 x_j とぶつからないよう、ベクトルを u・w と書く。数値検証: sagemath/check/real_bilinear_value_of_scalar_multiple_vector/。",
      ],
    },
  },

  {
    id: "maxeig_claim_real_bilinear_value_is_sum_with_real_matrix_vector_product",
    kind: "claim",
    title: { tex: String.raw`\text{The real bilinear value }u^\top P v\text{ is the sum of the products of the entries of }u\text{ and of }Pv\text{ with the same index}` },
    labels: ["real_bilinear_value_is_sum_with_real_matrix_vector_product"],
    lean: ["Ising2D.real_bilinear_value_is_sum_with_real_matrix_vector_product"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{R})`),
        ", and ",
        math(String.raw`u, v \in \mathbb{R}^n`),
        " (notation of ",
        ref("def_real_bilinear_value"),
        "). ",
        math(String.raw`u^\top Pv \in \mathbb{R}`),
        " is the value of ",
        ref("def_real_bilinear_value"),
        ", and ",
        math(String.raw`Pv \in \mathbb{R}^n`),
        " is the product of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m \to n,\ n \to n,\ P \to P,\ x \to v`),
        "). Then",
      ]),
      displayMath(String.raw`u^\top P v = \sum_{k=1}^{n} u_k\,(Pv)_k`),
      paragraph([
        "holds. On the right-hand side, ",
        math(String.raw`u_k\,(Pv)_k`),
        " is the product in ",
        math(String.raw`\mathbb{R}`),
        ", and ",
        math(String.raw`\sum`),
        " is the finite sum of ",
        ref("def_finite_sum_of_real_numbers"),
        ". ",
        math(String.raw`\mathbb{R}`),
        " is used because this claim is applied, in the chapter on the thermodynamic limit, to matrices whose entries take real values. The proof uses only associativity of multiplication and distributivity in ",
        math(String.raw`\mathbb{R}`),
        " and finite sums, and does not use limits or completeness.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
u^\top Pv
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(u_k\,P_{kl}\bigr)\,v_l
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to P,\ x \to u,\ y \to v)\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} u_k\,\bigl(P_{kl}\,v_l\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication, applied to each term}\bigr)\\
&=\sum_{k=1}^{n} u_k\sum_{l=1}^{n} P_{kl}\,v_l
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to n,\ c \to u_k,\ x_j \to P_{kj}\,v_j)\ \text{for each}\ k\ \text{}\bigr)\\
&=\sum_{k=1}^{n} u_k\,(Pv)_k
&&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m \to n,\ n \to n,\ P \to P,\ x \to v,\ i \to k.\text{ The summation index}\ j\ \text{is written as}\ l\ \text{})\ \text{from right to left, for each}\ k\ \text{}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は v^⊤Wv の展開で (εu)^⊤W(εu) = u^⊤Wu を「ε は W と可換で ε^2 = I」の名前だけで出していた。W_ℝ・ε_ℝ で書き直すと、行列とベクトルの積の等式（real_matrix_vector_product_is_associative・real_identity_matrix_is_left_unit_of_real_matrix_vector_product・epsilon_real_commutes_with_W_real・epsilon_real_square_is_identity）を双線型値へ運ぶ段が要るので、その形として足した。実数の行列の積の結合則と右単位の主張は本文に無いので、行列の積ではなく行列とベクトルの積の等式を運ぶ形にした。引く finite_sum_of_real_scalar_multiples・def_real_matrix_vector_product の記号 x とぶつからないよう、ベクトルを u・v と書く。数値検証: sagemath/check/real_bilinear_value_is_sum_with_real_matrix_vector_product/。",
      ],
    },
  },

  {
    id: "maxeig_claim_real_symmetric_matrix_moves_between_factors_of_sum_of_products",
    kind: "claim",
    title: {
      text: "In a sum of products of entries, a symmetric real matrix can be moved from the left factor to the right factor",
    },
    labels: ["real_symmetric_matrix_moves_between_factors_of_sum_of_products"],
    lean: ["Ising2D.real_symmetric_matrix_moves_between_factors_of_sum_of_products"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`Q \in \mathrm{Mat}(n,\mathbb{R})`),
        " be symmetric (",
        ref("def_real_symmetric_matrix"),
        " (",
        math(String.raw`P \to Q`),
        ")), and let ",
        math(String.raw`u, v \in \mathbb{R}^n`),
        ". ",
        math(String.raw`Qu, Qv \in \mathbb{R}^n`),
        " are products of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m \to n,\ n \to n,\ P \to Q`),
        "). Then",
      ]),
      displayMath(String.raw`\sum_{k=1}^{n} (Qu)_k\,v_k = \sum_{k=1}^{n} u_k\,(Qv)_k`),
      paragraph([
        "holds. Each term is a product in ",
        math(String.raw`\mathbb{R}`),
        ", and ",
        math(String.raw`\sum`),
        " is the finite sum of ",
        ref("def_finite_sum_of_real_numbers"),
        ". ",
        math(String.raw`\mathbb{R}`),
        " is used because this claim is applied, in the chapter on the thermodynamic limit, to matrices whose entries take real values. The proof uses only associativity and commutativity of multiplication and distributivity in ",
        math(String.raw`\mathbb{R}`),
        " and finite sums, and does not use limits or completeness.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\sum_{k=1}^{n} (Qu)_k\,v_k
&=\sum_{k=1}^{n} \Bigl(\sum_{l=1}^{n} Q_{kl}\,u_l\Bigr)\,v_k
&&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m \to n,\ n \to n,\ P \to Q,\ x \to u,\ i \to k.\text{ The summation index}\ j\ \text{is written as}\ l\ \text{})\ \text{for each}\ k\ \text{}\bigr)\\
&=\sum_{k=1}^{n} v_k\sum_{l=1}^{n} Q_{kl}\,u_l
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication, for each}\ k\ \text{}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} v_k\,\bigl(Q_{kl}\,u_l\bigr)
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to n,\ c \to v_k,\ x_j \to Q_{kj}\,u_j)\ \text{from right to left, for each}\ k\ \text{}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} v_k\,\bigl(Q_{lk}\,u_l\bigr)
&&\bigl(\because\ Q\ \text{is symmetric:}\ \blkref{def_real_symmetric_matrix}\ (P \to Q,\ k \to k,\ l \to l)\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(Q_{lk}\,u_l\bigr)\,v_k
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication, applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(u_l\,Q_{lk}\bigr)\,v_k
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\ Q_{lk}\,u_l = u_l\,Q_{lk}\ \text{applied to each term}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} u_l\,\bigl(Q_{lk}\,v_k\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication, applied to each term}\bigr)\\
&=\sum_{l=1}^{n}\sum_{k=1}^{n} u_l\,\bigl(Q_{lk}\,v_k\bigr)
&&\bigl(\because\ \blkref{finite_double_sum_of_real_numbers_interchange}\ (n_1 \to n,\ n_2 \to n,\ c_{k,l} \to u_l\,(Q_{lk}\,v_k))\bigr)\\
&=\sum_{l=1}^{n} u_l\sum_{k=1}^{n} Q_{lk}\,v_k
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to n,\ c \to u_l,\ x_j \to Q_{lj}\,v_j)\ \text{for each}\ l\ \text{}\bigr)\\
&=\sum_{k=1}^{n} u_k\,(Qv)_k
&&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m \to n,\ n \to n,\ P \to Q,\ x \to v,\ i \to l.\text{ The summation index}\ j\ \text{is written as}\ k\ \text{})\ \text{from right to left, for each}\ l\ \text{(the outer summation index}\ l\ \text{is written as}\ k\ \text{)}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 の (εu)^⊤W(εu) = u^⊤Wu を W_ℝ・ε_ℝ で書き直すとき、real_bilinear_value_is_sum_with_real_matrix_vector_product で開いた和の左の因子 (ε_ℝu)_k の ε_ℝ を右の因子へ移す段に引くために足した。実数の行列の転置は本文に定義が無いので、対称な行列に限って述べた（引く側の ε_ℝ は epsilon_real_is_symmetric により対称）。数値検証: sagemath/check/real_symmetric_matrix_moves_between_factors_of_sum_of_products/。",
      ],
    },
  },

  {
    id: "maxeig_claim_real_bilinear_value_at_most_value_at_absolute_vector",
    kind: "claim",
    title: { tex: String.raw`\text{For a real matrix with nonnegative entries, }x^\top P x\text{ is at most its value at the vector of the absolute values of the entries}` },
    labels: ["real_bilinear_value_at_most_value_at_absolute_vector"],
    lean: ["Ising2D.real_bilinear_value_at_most_value_at_absolute_vector", "Ising2D.abs_real_bilinear_row_le_row_abs_sum"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and let ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{R})`),
        " satisfy ",
        math(String.raw`P_{kl} \geq 0`),
        " (the order of ",
        math(String.raw`\mathbb{R}`),
        ") for all ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ". For ",
        math(String.raw`x \in \mathbb{R}^n`),
        ", define ",
        math(String.raw`u \in \mathbb{R}^n`),
        " by ",
        math(String.raw`u_k := |x_k|`),
        " (",
        math(String.raw`k \in \{1,\dots,n\}`),
        "; ",
        math(String.raw`|\cdot|`),
        " is the real absolute value of ",
        ref("def_real_absolute_value"),
        "). ",
        math(String.raw`x^\top Px,\ u^\top Pu \in \mathbb{R}`),
        " are values of ",
        ref("def_real_bilinear_value"),
        ". Then",
      ]),
      displayMath(String.raw`x^\top P x \leq u^\top P u`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "As a preparation, take ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ". ",
        math(String.raw`x_k\,P_{kl}\,x_l := \bigl(x_k\,P_{kl}\bigr)\,x_l`),
        " is a term of ",
        ref("def_real_bilinear_value"),
        ". We have",
      ]),
      displayMath(String.raw`\left|\sum_{l=1}^{n} x_k\,P_{kl}\,x_l\right| \leq \sum_{l=1}^{n} \left|x_k\,P_{kl}\,x_l\right|
  \qquad\bigl(\because\ \blkref{finite_sum_of_real_numbers_triangle_inequality}\ (m \to n,\ \text{index}\ j \to l,\ a_l \to x_k\,P_{kl}\,x_l)\bigr)`),
      paragraph([
        "Also, since ",
        math(String.raw`P_{kl} \geq 0`),
        " for ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ", ",
        ref("def_real_absolute_value"),
        " (the case ",
        math(String.raw`q \to P_{kl}`),
        " with ",
        math(String.raw`q \geq 0`),
        ") gives ",
        math(String.raw`|P_{kl}| = P_{kl}`),
        ". Using these, we have",
      ]),
      displayMath(String.raw`\begin{aligned}
x^\top P x
&\leq \left|x^\top P x\right|
  &&\bigl(\because\ \blkref{real_number_is_at_most_its_absolute_value}\ (q \to x^\top P x)\bigr)\\
&= \left|\sum_{k=1}^{n}\sum_{l=1}^{n} x_k\,P_{kl}\,x_l\right|
  &&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to P,\ y \to x)\bigr)\\
&\leq \sum_{k=1}^{n}\left|\sum_{l=1}^{n} x_k\,P_{kl}\,x_l\right|
  &&\bigl(\because\ \blkref{finite_sum_of_real_numbers_triangle_inequality}\ (m \to n,\ \text{index}\ j \to k,\ a_k \to \textstyle\sum_{l} x_k\,P_{kl}\,x_l)\bigr)\\
&\leq \sum_{k=1}^{n}\sum_{l=1}^{n} \left|x_k\,P_{kl}\,x_l\right|
  &&\bigl(\because\ \blkref{finite_sum_of_real_numbers_is_monotone}\ (m \to n,\ \text{index}\ j \to k,\ a_k \to \bigl|\textstyle\sum_{l} x_k\,P_{kl}\,x_l\bigr|,\ b_k \to \textstyle\sum_{l}|x_k\,P_{kl}\,x_l|)\text{. The inequality for each}\ k\ \text{is that of the preparation}\bigr)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \left|x_k\,P_{kl}\right|\,|x_l|
  &&\bigl(\because\ \blkref{real_abs_of_product}\ (a \to x_k\,P_{kl},\ b \to x_l)\ \text{applied to each term}\bigr)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} |x_k|\,|P_{kl}|\,|x_l|
  &&\bigl(\because\ \blkref{real_abs_of_product}\ (a \to x_k,\ b \to P_{kl})\ \text{applied to each term}\bigr)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} |x_k|\,P_{kl}\,|x_l|
  &&\bigl(\because\ |P_{kl}| = P_{kl}\ \text{(preparation) applied to each term}\bigr)\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} u_k\,P_{kl}\,u_l
  &&\bigl(\because\ u_k := |x_k|\ \text{applied to each term}\bigr)\\
&= u^\top P u
  &&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to n,\ P \to P,\ x \to u,\ y \to u)\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は u^⊤Wu ≥ |Σ x_kx_lW_kl| ≥ x^⊤Wx を「三角不等式と W_kl > 0」の一行で、実数のベクトルと複素行列 W の二次形式として出していた。def_W_real の W_ℝ で書き直すために、成分が非負の実数の行列についての主張として切り出した。使うのは成分の非負性だけなので、仮定は P_kl ≥ 0 にした（W_real_has_positive_entries の正値性から従う）。鎖の形は def_rayleigh_sup の上に有界であることの段と同じである。数値検証: sagemath/check/real_bilinear_value_at_most_value_at_absolute_vector/。",
      ],
    },
  },

  {
    id: "maxeig_claim_norm_of_vector_of_absolute_values_equals_norm",
    kind: "claim",
    title: {
      text: "The norm of the vector of the absolute values of the entries equals the norm of the original vector",
    },
    labels: ["norm_of_vector_of_absolute_values_equals_norm"],
    lean: ["Ising2D.norm_of_vector_of_absolute_values_equals_norm"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`x \in \mathbb{R}^n`),
        ". Define ",
        math(String.raw`u \in \mathbb{R}^n`),
        " by ",
        math(String.raw`u_k := |x_k|`),
        " (",
        math(String.raw`k \in \{1,\dots,n\}`),
        "; ",
        math(String.raw`|\cdot|`),
        " is the real absolute value of ",
        ref("def_real_absolute_value"),
        "). With the norms on both sides taken as the norm of column vectors in ",
        ref("def_matrix_norm"),
        " (",
        math(String.raw`K = \mathbb{R}`),
        ", ",
        math(String.raw`d \to n`),
        "),",
      ]),
      displayMath(String.raw`\|u\| = \|x\|`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\|u\|
&= \sqrt{\sum_{k=1}^{n} |u_k|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{def_matrix_norm}\ (K = \mathbb{R},\ d \to n,\ i \to k,\ w \to u)\bigr)\\
&= \sqrt{\sum_{k=1}^{n} \bigl|\,|x_k|\,\bigr|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ u_k := |x_k|\ \text{applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sqrt{\sum_{k=1}^{n} |x_k|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{square_of_real_absolute_value}\ (q \to |x_k|)\ \text{applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \|x\|
  &&\bigl(\because\ \blkref{def_matrix_norm}\ (K = \mathbb{R},\ d \to n,\ i \to k,\ w \to x)\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は ‖u‖ = ‖x‖（u_k = |x_k|）を「ノルムは成分の絶対値だけで決まる」の散文で出していた。この行を参照に替えるために、real_bilinear_value_at_most_value_at_absolute_vector と同じ u について足した。数値検証: sagemath/check/norm_of_vector_of_absolute_values_equals_norm/。",
      ],
    },
  },

  {
    id: "maxeig_claim_norm_of_normalized_real_vector_is_one",
    kind: "claim",
    title: {
      text: "The vector obtained by dividing each entry of a nonzero real vector by its norm has norm 1",
    },
    labels: ["norm_of_normalized_real_vector_is_one"],
    lean: ["Ising2D.norm_of_normalized_real_vector_is_one", "Ising2D.vecNorm_pos_of_ne_zero"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and let ",
        math(String.raw`v \in \mathbb{R}^n`),
        " satisfy ",
        math(String.raw`v \neq 0`),
        " (for an element ",
        math(String.raw`x`),
        " of ",
        math(String.raw`\mathbb{R}^{n}`),
        ", ",
        math(String.raw`x = 0`),
        " means that ",
        math(String.raw`x_k = 0`),
        " for all ",
        math(String.raw`k \in \{1,\dots,n\}`),
        "). The norm is the norm of column vectors in ",
        ref("def_matrix_norm"),
        " (",
        math(String.raw`K = \mathbb{R}`),
        ", ",
        math(String.raw`d \to n`),
        "). Then ",
        math(String.raw`\|v\| \in \mathbb{R}_{>0}`),
        " (shown in the preparation of the proof), and if ",
        math(String.raw`\hat{v} \in \mathbb{R}^n`),
        " is defined entrywise by",
      ]),
      displayMath(String.raw`\hat{v}_k := \frac{v_k}{\|v\|} \qquad (k \in \{1,\dots,n\})`),
      paragraph([
        "(the quotient in ",
        math(String.raw`\mathbb{R}`),
        "), then",
      ]),
      displayMath(String.raw`\|\hat{v}\| = 1`),
      paragraph([
        "holds. ",
        math(String.raw`\mathbb{R}`),
        " is used because this claim is applied, in the chapter on the thermodynamic limit, to vectors whose entries take real values. ",
        "The square root in the norm is that of ",
        ref("definition_of_sqrt_r_positive"),
        ", and its existence uses the completeness of ",
        math(String.raw`\mathbb{R}`),
        " (",
        ref("sqrt_nonnegative_existence_uniqueness"),
        "). Apart from this, the proof uses only the arithmetic operations, the order, and finite sums in ",
        math(String.raw`\mathbb{R}`),
        ", and ",
        ref("square_of_real_number_is_product"),
        " and ",
        ref("power_of_real_one_is_one"),
        ", which follow from the definition of powers in ",
        ref("def_power_of_real_number"),
        "; it does not use limits.",
      ]),
    ],
    proof: [
      paragraph([
        "Here ",
        math(String.raw`|\cdot|`),
        " is the real absolute value of ",
        ref("def_real_absolute_value"),
        ", and the square is the power of ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        "). First, by ",
        ref("matrix_norm_triangle_inequality"),
        " (1) (the norm on ",
        math(String.raw`K^{d}`),
        " with ",
        math(String.raw`K = \mathbb{R}`),
        ", ",
        math(String.raw`d \to n,\ A \to v`),
        "), ",
        math(String.raw`\|v\| \geq 0`),
        "; if ",
        math(String.raw`\|v\| = 0`),
        ", then ",
        math(String.raw`v = 0`),
        ", contradicting the assumption ",
        math(String.raw`v \neq 0`),
        ", so ",
        math(String.raw`\|v\| \neq 0`),
        "; hence ",
        math(String.raw`\|v\| > 0`),
        ", and in particular ",
        math(String.raw`\|v\|^2 = \|v\|\,\|v\|`),
        " (",
        ref("square_of_real_number_is_product"),
        " (",
        math(String.raw`r \to \|v\|`),
        ")) ",
        math(String.raw`> 0`),
        " (the product of positive real numbers is positive), hence ",
        math(String.raw`\|v\|^2 \neq 0`),
        ". Next, for ",
        math(String.raw`x \in \mathbb{R}^{n}`),
        ", ",
        math(String.raw`\sum_{k=1}^{n} |x_k|^2 \geq 0`),
        " (the expression under the square root in ",
        ref("def_matrix_norm"),
        "), and",
      ]),
      displayMath(String.raw`\begin{aligned}
\|x\|^2
&= \Bigl(\sqrt{\textstyle\sum_{k=1}^{n} |x_k|^2}^{\,(\mathbb{R}_{\ge 0})}\Bigr)^2
  &&\bigl(\because\ \blkref{def_matrix_norm}\ (K = \mathbb{R},\ d \to n,\ i \to k,\ w \to x)\bigr)\\
&= \sum_{k=1}^{n} |x_k|^2
  &&\bigl(\because\ \blkref{definition_of_sqrt_r_positive}\ \text{: the condition}\ y^2 = x\ (x \to \textstyle\sum_{k=1}^{n} |x_k|^2)\bigr)
\end{aligned}`),
      paragraph(["holds. Hence"]),
      displayMath(String.raw`\begin{aligned}
\|\hat{v}\|
&= \sqrt{\sum_{k=1}^{n} |\hat{v}_k|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{def_matrix_norm}\ (K = \mathbb{R},\ d \to n,\ i \to k,\ w \to \hat{v})\bigr)\\
&= \sqrt{\sum_{k=1}^{n} \Bigl|\frac{v_k}{\|v\|}\Bigr|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \hat{v}\ \text{: definition, applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sqrt{\sum_{k=1}^{n} \Bigl(\frac{v_k}{\|v\|}\Bigr)^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{square_of_real_absolute_value}\ (q \to v_k/\|v\|)\ \text{applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sqrt{\sum_{k=1}^{n} \frac{v_k}{\|v\|}\,\frac{v_k}{\|v\|}}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to v_k/\|v\|)\ \text{applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sqrt{\sum_{k=1}^{n} \frac{1}{\|v\|\,\|v\|}\,(v_k\,v_k)}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \mathbb{R}\ \text{: arithmetic operations}\ (a/b)\,(a/b) = \bigl(1/(b\,b)\bigr)\,(a\,a)\ (a \to v_k,\ b \to \|v\| \neq 0)\ \text{applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sqrt{\sum_{k=1}^{n} \frac{1}{\|v\|^2}\,v_k^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to \|v\|,\ r \to v_k)\ \text{from right to left, applied simultaneously at}\ 2n\ \text{places}\bigr)\\
&= \sqrt{\frac{1}{\|v\|^2}\sum_{k=1}^{n} v_k^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to n,\ c \to 1/\|v\|^2,\ \text{index}\ j \to k,\ x_j \to v_k^2)\bigr)\\
&= \sqrt{\frac{1}{\|v\|^2}\sum_{k=1}^{n} |v_k|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{square_of_real_absolute_value}\ (q \to v_k)\ \text{from right to left, applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sqrt{\frac{1}{\|v\|^2}\,\|v\|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \text{the equality shown above,}\ \|x\|^2 = \textstyle\sum_{k=1}^{n} |x_k|^2\ (x \to v)\ \text{from right to left}\bigr)\\
&= \sqrt{1}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \mathbb{R}\ \text{: arithmetic operations}\ (1/b)\,b = 1\ (b \to \|v\|^2 \neq 0)\bigr)\\
&= 1
  &&\bigl(\because\ \blkref{sqrt_of_real_one_is_one}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は v̂ := v/‖v‖ を「𝓕^{(+)} ∩ ℝ^{2^{M_col}} の単位ベクトル」とだけ書き、‖v̂‖ = 1 を示していなかった。この行を参照に替えるために足した。ℝ^n の元の実数倍は本文で定めていないので、v̂ を成分の等式で与える（real_bilinear_value_of_scalar_multiple_vector と同じ）。数値検証: sagemath/check/norm_of_normalized_real_vector_is_one/。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 二乗をその場の r^2 := rr から def_power_of_real_number の冪に替え、積の形との行き来を square_of_real_number_is_product で引く行にした（記号の濫用の解消）。鎖の 4 行目の (a/b)^2 = (1/b^2)a^2 は冪を含むので、積へ開く行・ℝ の四則演算の行・冪へ戻す行の 3 行に割った。最後の行の 1^2 = 1 は power_of_real_one_is_one から引く。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 鎖の最後の行 √1 = 1 が definition_of_sqrt_r_positive（x → 1）と 1^2 = 1 の 2 つの事実を 1 行で使っていたので、sqrt_of_real_one_is_one の参照にした。値と主張は不変。",
      ],
    },
  },

  {
    id: "maxeig_claim_real_matrix_fixed_vector_stays_fixed_after_normalization",
    kind: "claim",
    title: {
      text: "A nonzero real vector fixed by a real matrix remains fixed by that matrix after each of its entries is divided by its norm",
    },
    labels: ["real_matrix_fixed_vector_stays_fixed_after_normalization"],
    lean: ["Ising2D.real_matrix_fixed_vector_stays_fixed_after_normalization"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{R})`),
        " (notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "), let ",
        math(String.raw`v \in \mathbb{R}^n`),
        " satisfy ",
        math(String.raw`v \neq 0`),
        " (in the same sense as in ",
        ref("norm_of_normalized_real_vector_is_one"),
        "), and define ",
        math(String.raw`\hat{v} \in \mathbb{R}^n`),
        ", as in ",
        ref("norm_of_normalized_real_vector_is_one"),
        ", entrywise by",
      ]),
      displayMath(String.raw`\hat{v}_k := \frac{v_k}{\|v\|} \qquad (k \in \{1,\dots,n\})`),
      paragraph([
        "(the quotient in ",
        math(String.raw`\mathbb{R}`),
        "). The norm is the norm of column vectors in ",
        ref("def_matrix_norm"),
        " (",
        math(String.raw`K = \mathbb{R}`),
        ", ",
        math(String.raw`d \to n`),
        "), and ",
        math(String.raw`\|v\| \in \mathbb{R}_{>0}`),
        " by ",
        ref("norm_of_normalized_real_vector_is_one"),
        ". The products ",
        math(String.raw`Pv,\ P\hat{v} \in \mathbb{R}^n`),
        " are products of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m \to n,\ n \to n`),
        "). If ",
        math(String.raw`(Pv)_i = v_i`),
        " for all ",
        math(String.raw`i \in \{1,\dots,n\}`),
        ", then for all ",
        math(String.raw`i \in \{1,\dots,n\}`),
      ]),
      displayMath(String.raw`(P\hat{v})_i = \hat{v}_i`),
      paragraph([
        "holds. ",
        math(String.raw`\mathbb{R}`),
        " is used because this claim is applied, in the chapter on the thermodynamic limit, to matrices and vectors whose entries take real values. ",
        "The existence of ",
        math(String.raw`\|v\|`),
        " uses the completeness of ",
        math(String.raw`\mathbb{R}`),
        " (",
        ref("sqrt_nonnegative_existence_uniqueness"),
        "). Apart from this, the proof uses only the arithmetic operations in ",
        math(String.raw`\mathbb{R}`),
        " and does not use limits.",
      ]),
    ],
    proof: [
      paragraph([
        "From ",
        math(String.raw`\|v\| \in \mathbb{R}_{>0}`),
        " in ",
        ref("norm_of_normalized_real_vector_is_one"),
        ", we have ",
        math(String.raw`\|v\| \neq 0`),
        ". First, for all ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat{v}_k
&= \frac{v_k}{\|v\|}
  &&\bigl(\because\ \hat{v}\ \text{: definition}\bigr)\\
&= \frac{1}{\|v\|}\,v_k
  &&\bigl(\because\ \mathbb{R}\ \text{: arithmetic operations}\ a/b = (1/b)\,a\ (a \to v_k,\ b \to \|v\| \neq 0)\bigr)
\end{aligned}`),
      paragraph([
        "holds. Take ",
        math(String.raw`i \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(P\hat{v})_i
&= \frac{1}{\|v\|}\,(Pv)_i
  &&\bigl(\because\ \blkref{real_matrix_vector_product_commutes_with_real_scalar_multiple}\ (m \to n,\ n \to n,\ P \to P,\ c \to 1/\|v\|,\ u \to v,\ w \to \hat{v}.\ \text{The assumption}\ w_k = c\,u_k\ \text{is the equality above})\bigr)\\
&= \frac{1}{\|v\|}\,v_i
  &&\bigl(\because\ \text{assumption}\ (Pv)_i = v_i\bigr)\\
&= \frac{v_i}{\|v\|}
  &&\bigl(\because\ \mathbb{R}\ \text{: arithmetic operations}\ (1/b)\,a = a/b\ (a \to v_i,\ b \to \|v\| \neq 0)\bigr)\\
&= \hat{v}_i
  &&\bigl(\because\ \hat{v}\ \text{: definition}\ (k \to i)\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`i`),
        " is arbitrary, the claim holds.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は v̂ := v/‖v‖ について ε v̂ = v̂ を「𝓕^{(+)} が複素スカラー倍で閉じる」で出していた。def_sector_rayleigh_sup のいまの集合の条件 ε_ℝx = x に合わせて実数の側で引くために、P → ε_ℝ として使う形で足した。ε_ℝ に固有の性質を使わないので、一般の P ∈ Mat(n,ℝ) について述べる。ℝ^n の元の実数倍は本文で定めていないので、v̂ を成分の等式で与える（norm_of_normalized_real_vector_is_one と同じ）。数値検証: sagemath/check/real_matrix_fixed_vector_stays_fixed_after_normalization/。",
      ],
    },
  },

  {
    id: "maxeig_claim_real_bilinear_value_of_normalized_vector",
    kind: "claim",
    title: {
      text: "Dividing each entry of a nonzero real vector by its norm divides the real bilinear value by the square of the norm",
    },
    labels: ["real_bilinear_value_of_normalized_vector"],
    lean: ["Ising2D.real_bilinear_value_of_normalized_vector"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{R})`),
        " (notation of ",
        ref("def_real_bilinear_value"),
        "), let ",
        math(String.raw`v \in \mathbb{R}^n`),
        " satisfy ",
        math(String.raw`v \neq 0`),
        " (in the same sense as in ",
        ref("norm_of_normalized_real_vector_is_one"),
        "), and define ",
        math(String.raw`\hat{v} \in \mathbb{R}^n`),
        ", as in ",
        ref("norm_of_normalized_real_vector_is_one"),
        ", entrywise by",
      ]),
      displayMath(String.raw`\hat{v}_k := \frac{v_k}{\|v\|} \qquad (k \in \{1,\dots,n\})`),
      paragraph([
        "(the quotient in ",
        math(String.raw`\mathbb{R}`),
        "). The norm is the norm of column vectors in ",
        ref("def_matrix_norm"),
        " (",
        math(String.raw`K = \mathbb{R}`),
        ", ",
        math(String.raw`d \to n`),
        "), and ",
        math(String.raw`\|v\| \in \mathbb{R}_{>0}`),
        " by ",
        ref("norm_of_normalized_real_vector_is_one"),
        ". The square ",
        math(String.raw`\|v\|^2`),
        " is the power of ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        "). ",
        math(String.raw`\hat{v}^\top P\hat{v},\ v^\top Pv \in \mathbb{R}`),
        " are values of ",
        ref("def_real_bilinear_value"),
        ". Then",
      ]),
      displayMath(String.raw`\hat{v}^\top P\hat{v} = \frac{v^\top Pv}{\|v\|^2}`),
      paragraph([
        "(the right-hand side is the quotient in ",
        math(String.raw`\mathbb{R}`),
        ") holds. ",
        math(String.raw`\mathbb{R}`),
        " is used because this claim is applied, in the chapter on the thermodynamic limit, to matrices and vectors whose entries take real values. ",
        "The existence of ",
        math(String.raw`\|v\|`),
        " uses the completeness of ",
        math(String.raw`\mathbb{R}`),
        " (",
        ref("sqrt_nonnegative_existence_uniqueness"),
        "). Apart from this, the proof uses only the arithmetic operations in ",
        math(String.raw`\mathbb{R}`),
        " and ",
        ref("square_of_real_number_is_product"),
        ", which follows from the definition of powers in ",
        ref("def_power_of_real_number"),
        "; it does not use limits.",
      ]),
    ],
    proof: [
      paragraph([
        "From ",
        math(String.raw`\|v\| \in \mathbb{R}_{>0}`),
        " in ",
        ref("norm_of_normalized_real_vector_is_one"),
        ", we have ",
        math(String.raw`\|v\| \neq 0`),
        ", and from ",
        math(String.raw`\|v\|^2 = \|v\|\,\|v\|`),
        " (",
        ref("square_of_real_number_is_product"),
        " (",
        math(String.raw`r \to \|v\|`),
        ")) ",
        math(String.raw`> 0`),
        " (the product of positive real numbers is positive), we have ",
        math(String.raw`\|v\|^2 \neq 0`),
        ". First, for all ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat{v}_k
&= \frac{v_k}{\|v\|}
  &&\bigl(\because\ \hat{v}\ \text{: definition}\bigr)\\
&= \frac{1}{\|v\|}\,v_k
  &&\bigl(\because\ \mathbb{R}\ \text{: arithmetic operations}\ a/b = (1/b)\,a\ (a \to v_k,\ b \to \|v\| \neq 0)\bigr)
\end{aligned}`),
      paragraph(["holds. Hence"]),
      displayMath(String.raw`\begin{aligned}
\hat{v}^\top P\hat{v}
&= \Bigl(\frac{1}{\|v\|}\,\frac{1}{\|v\|}\Bigr)\,\bigl(v^\top Pv\bigr)
  &&\bigl(\because\ \blkref{real_bilinear_value_of_scalar_multiple_vector}\ (n \to n,\ P \to P,\ c \to 1/\|v\|,\ u \to v,\ w \to \hat{v}.\ \text{The assumption}\ w_k = c\,u_k\ \text{is the equality above})\bigr)\\
&= \frac{1}{\|v\|\,\|v\|}\,\bigl(v^\top Pv\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{: arithmetic operations}\ (1/b)\,(1/b) = 1/(b\,b)\ (b \to \|v\| \neq 0)\bigr)\\
&= \frac{1}{\|v\|^2}\,\bigl(v^\top Pv\bigr)
  &&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to \|v\|)\ \text{from right to left}\bigr)\\
&= \frac{v^\top Pv}{\|v\|^2}
  &&\bigl(\because\ \mathbb{R}\ \text{: arithmetic operations}\ (1/c)\,a = a/c\ (a \to v^\top Pv,\ c \to \|v\|^2 \neq 0)\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は v̂^⊤Wv̂ = v^⊤Wv/‖v‖^2 を「v̂ = v/‖v‖ の代入と二次形式の斉次性」の名前だけで出していた。この行を参照に替えるために、P → W_ℝ として使う形で足した。W_ℝ に固有の性質を使わないので、一般の P ∈ Mat(n,ℝ) について述べる。ℝ^n の元の実数倍は本文で定めていないので、v̂ を成分の等式で与える（norm_of_normalized_real_vector_is_one と同じ）。数値検証: sagemath/check/real_bilinear_value_of_normalized_vector/。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 二乗をその場の ‖v‖^2 := ‖v‖‖v‖ から def_power_of_real_number の冪に替え、鎖の 3 行目の書き戻しと準備の ‖v‖^2 = ‖v‖‖v‖ を square_of_real_number_is_product で引く行にした（記号の濫用の解消）。",
      ],
    },
  },

  {
    id: "maxeig_005_claim_psd_cauchy_schwarz",
    kind: "claim",
    origin: { path: SRC, ordinal: 7 },
    title: { text: "Cauchy–Schwarz inequality for positive semidefinite bilinear forms" },
    labels: ["psd_cauchy_schwarz"],
    lean: ["Ising2D.psd_cauchy_schwarz", "Ising2D.psd_cauchy_schwarz_q_expand"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and let ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{R})`),
        " be symmetric (",
        ref("def_real_symmetric_matrix"),
        ") and positive semidefinite (",
        math(String.raw`\forall x \in \mathbb{R}^n : x^\top P x \geq 0`),
        "; ",
        math(String.raw`x^\top Px`),
        " is the value of ",
        ref("def_real_bilinear_value"),
        " with ",
        math(String.raw`y = x`),
        "). Then for any ",
        math(String.raw`x, y \in \mathbb{R}^n`),
        ",",
      ]),
      displayMath(
        String.raw`\left(y^\top P x\right)^2 \leq \left(x^\top P x\right)\left(y^\top P y\right)`,
      ),
      paragraph([
        "holds. ",
        math(String.raw`\mathbb{R}`),
        " is used because this claim is applied, in the chapter on the thermodynamic limit, to matrices whose entries take real values. The proof uses only the arithmetic operations and the order relation in ",
        math(String.raw`\mathbb{R}`),
        ", and does not use limits or completeness.",
      ]),
    ],
    proof: [
      paragraph([
        "For ",
        math(String.raw`t \in \mathbb{R}`),
        ", define ",
        math(String.raw`w(t) \in \mathbb{R}^n`),
        " by ",
        math(String.raw`w(t)_k := y_k + t\,x_k`),
        " (",
        math(String.raw`k \in \{1,\dots,n\}`),
        "), and put ",
        math(String.raw`q(t) := w(t)^\top P\,w(t) \in \mathbb{R}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
q(t)
&=\sum_{k=1}^{n}\sum_{l=1}^{n} (y_k+t\,x_k)\,P_{kl}\,(y_l+t\,x_l)
&&\bigl(\because\ q(t),\ w(t)\ \text{: definitions, and}\ \blkref{def_real_bilinear_value}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(y_kP_{kl}y_l+t\,y_kP_{kl}x_l+t\,x_kP_{kl}y_l+t^2\,x_kP_{kl}x_l\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity, and associativity and commutativity of multiplication}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} y_kP_{kl}y_l
+\sum_{k=1}^{n}\sum_{l=1}^{n} t\,y_kP_{kl}x_l\\
&\qquad+\sum_{k=1}^{n}\sum_{l=1}^{n} t\,x_kP_{kl}y_l
+\sum_{k=1}^{n}\sum_{l=1}^{n} t^2\,x_kP_{kl}x_l
&&\bigl(\because\ \mathbb{R}\ \text{: rearranging the terms of the finite sums by associativity and commutativity of addition}\bigr)\\
&=\sum_{k=1}^{n}\sum_{l=1}^{n} y_kP_{kl}y_l
+t\sum_{k=1}^{n}\sum_{l=1}^{n} y_kP_{kl}x_l\\
&\qquad+t\sum_{k=1}^{n}\sum_{l=1}^{n} x_kP_{kl}y_l
+t^2\sum_{k=1}^{n}\sum_{l=1}^{n} x_kP_{kl}x_l
&&\bigl(\because\ \mathbb{R}\ \text{: by distributivity, moving}\ t,\ t^2\ \text{out of the finite sums}\bigr)\\
&=y^\top Py+t\,y^\top Px+t\,x^\top Py+t^2\,x^\top Px
&&\bigl(\because\ \blkref{def_real_bilinear_value}\bigr)\\
&=y^\top Py+t\,y^\top Px+t\,y^\top Px+t^2\,x^\top Px
&&\bigl(\because\ \blkref{real_bilinear_value_of_symmetric_matrix_is_symmetric}\ (n \to n,\ P \to P,\ u \to x,\ v \to y)\bigr)\\
&=(x^\top Px)\,t^2+2\,(y^\top Px)\,t+y^\top Py
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition and multiplication, and distributivity}\bigr)
\end{aligned}`),
      paragraph([
        "Applying the assumed positive semidefiniteness to ",
        math(String.raw`w(t)`),
        " gives ",
        math(String.raw`0\leq q(t)`),
        " for all ",
        math(String.raw`t\in\mathbb{R}`),
        ". Put ",
        math(String.raw`a := x^\top Px \in \mathbb{R}`),
        ", ",
        math(String.raw`b := y^\top Px \in \mathbb{R}`),
        ", and ",
        math(String.raw`c := y^\top Py \in \mathbb{R}`),
        ". Applying positive semidefiniteness to ",
        math(String.raw`x`),
        " gives ",
        math(String.raw`0 \leq a`),
        ", and applying it to ",
        math(String.raw`y`),
        " gives ",
        math(String.raw`0 \leq c`),
        "; since ",
        math(String.raw`0 \leq a`),
        ", either ",
        math(String.raw`a > 0`),
        " or ",
        math(String.raw`a = 0`),
        ".",
      ]),
      paragraph(["(i) The case ", math(String.raw`a > 0`), "."]),
      displayMath(String.raw`\begin{aligned}
0
&\leq q(-b/a)
&&\bigl(\because\ P\ \text{: positive semidefiniteness applied to}\ w(-b/a)\ \text{where}\ a\neq0\ \text{ensures that}\ -b/a\in\mathbb{R}\ \text{is defined}\bigr)\\
&=a\left(-\frac{b}{a}\right)^2+2b\left(-\frac{b}{a}\right)+c
&&\bigl(\because\ \text{the expression for}\ q(t)\ \text{above with}\ t=-b/a\ \text{substituted}\bigr)\\
&=\frac{b^2}{a}-\frac{2b^2}{a}+c
&&\bigl(\because\ a\neq0\ \text{and the arithmetic operations of}\ \mathbb{R}\ \text{under it}\bigr)\\
&=c-\frac{b^2}{a}
&&\bigl(\because\ \mathbb{R}\ \text{: arithmetic operations}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
(y^\top Px)^2
&=b^2
&&\bigl(\because\ b=y^\top Px\bigr)\\
&=a\cdot\frac{b^2}{a}
&&\bigl(\because\ a\neq0\bigr)\\
&\leq a\,c
&&\bigl(\because\ 0\leq c-b^2/a\ \text{: move a term to the other side to get}\ b^2/a\leq c\ \text{and multiply both sides by}\ a>0\ \text{}\bigr)\\
&=(x^\top Px)(y^\top Py)
&&\bigl(\because\ a=x^\top Px,\ c=y^\top Py\bigr)
\end{aligned}`),
      paragraph(["(ii) The case ", math(String.raw`a = 0`), ". For all ", math(String.raw`t\in\mathbb{R}`), ","]),
      displayMath(String.raw`\begin{aligned}
q(t)
&=0\cdot t^2+2bt+c
&&\bigl(\because\ \text{the expression for}\ q(t)\ \text{above, and}\ a=0\bigr)\\
&=2bt+c
&&\bigl(\because\ \mathbb{R}\ \text{: arithmetic operations}\bigr)
\end{aligned}`),
      paragraph(["Assume ", math(String.raw`b\neq0`), " and put ", math(String.raw`t_0:=-(c+1)/(2b) \in \mathbb{R}`), "; then"]),
      displayMath(String.raw`\begin{aligned}
q(t_0)
&=2b\left(-\frac{c+1}{2b}\right)+c
&&\bigl(\because\ q(t)=2bt+c\ \text{with}\ t=t_0\ \text{substituted}\bigr)\\
&=-(c+1)+c
&&\bigl(\because\ b\neq0\ \text{and the arithmetic operations of}\ \mathbb{R}\ \text{under it}\bigr)\\
&=-1
&&\bigl(\because\ \mathbb{R}\ \text{: arithmetic operations}\bigr)\\
&<0
&&\bigl(\because\ -1<0\bigr)
\end{aligned}`),
      paragraph(["This contradicts ", math(String.raw`0\leq q(t_0)`), ", so ", math(String.raw`b=0`), ". Therefore"]),
      displayMath(String.raw`\begin{aligned}
(y^\top Px)^2
&=b^2
&&\bigl(\because\ b=y^\top Px\bigr)\\
&=0
&&\bigl(\because\ b=0\bigr)\\
&=0\cdot c
&&\bigl(\because\ \mathbb{R}\ \text{: arithmetic operations}\bigr)\\
&=(x^\top Px)(y^\top Py)
&&\bigl(\because\ a=x^\top Px=0,\ c=y^\top Py\bigr)
\end{aligned}`),
      paragraph(["In either case (i) or (ii), ", math(String.raw`\left(y^\top P x\right)^2 \leq \left(x^\top P x\right)\left(y^\top P y\right)`), " holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: SageMath の検算（sagemath/check/psd_cauchy_schwarz/）を付けるときに直した。未定義だった x^⊤Py を def_real_bilinear_value の成分の和で定め、対称性を def_real_symmetric_matrix の P_kl = P_lk とした。原文の冒頭の「成分積は mat_mult の式を実数成分について用い、複素数への包含は inclusion_rr_to_cc による」は外した（mat_mult は複素行列の積で、証明は ℂ を使わないので inclusion_rr_to_cc も要らない）。「転置・行列積の分配法則」の一行を、成分の和の展開・項の並べ替え・t と t^2 を和の外へ出す段に、「P^⊤ = P より x^⊤Py = y^⊤Px」を準備の成分の鎖に割った。a ≥ 0 から a > 0 か a = 0 に分かれること（原文は a < 0 の場合を除く理由を書いていなかった）、(i) の結論を主張の左辺から始まる鎖にすること、(ii) の 0·t^2 の行と最後の 0 = 0·c の行を足した。計算の誤りは無かった。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 証明の準備の u^⊤Pv = v^⊤Pu の鎖を主張 real_bilinear_value_of_symmetric_matrix_is_symmetric に切り出し、q(t) の展開の行はその参照で引くようにした。",
      ],
    },
  },

]);
