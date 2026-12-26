import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

export default defineBlocks([
  {
    id: "heading_linear_space_general",
    kind: "heading",
    level: 2,
    origin: { path: "_old/typst/main.typ", ordinal: 3 },
    title: { text: "General facts on linear spaces" },
    labels: [],
  },
  {
    id: "linear_space_general_definition_kronecker_delta",
    kind: "definition",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Kronecker delta" },
    labels: ["def_kronecker_delta"],
    lean: ["Ising2D.kroneckerDelta"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ". For ",
        math(String.raw`i, j \in \{1,\dots,n\}`),
        ", we define ",
        math(String.raw`\delta_{ij} \in \mathbb{C}`),
        " by",
      ]),
      displayMath(String.raw`\delta_{ij} := \begin{cases} 1_{\mathbb{C}} & (i = j) \\ 0_{\mathbb{C}} & (i \neq j) \end{cases}`),
      paragraph([
        "Here ",
        math(String.raw`1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(1)`),
        " and ",
        math(String.raw`0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0)`),
        " are the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。記号 δ_{ij}は本文全体で使われていたが、定めるブロックが無かった。" +
          "可逆元の定義（def_invertible_elements_of_R）の検算のレビューで欠けが見つかり、足した。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_identity_matrix",
    kind: "definition",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Identity matrix" },
    labels: ["def_identity_matrix"],
    lean: ["Ising2D.identity_matrix_apply", "Ising2D.tensorPow_one_apply_eq_identity_matrix", "Ising2D.matrix_conf_one_apply_eq_identity_matrix"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ". We define the identity matrix ",
        math(String.raw`I_{\mathrm{Mat}(n,\mathbb{C})} \in \mathrm{Mat}(n,\mathbb{C})`),
        " (notation of ",
        ref("mat_mult"),
        ") entrywise, using ",
        math(String.raw`\delta_{ij}`),
        " of ",
        ref("def_kronecker_delta"),
        ", by",
      ]),
      displayMath(String.raw`\left(I_{\mathrm{Mat}(n,\mathbb{C})}\right)_{ij} := \delta_{ij}
\qquad (i, j \in \{1,\dots,n\})`),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。単位行列は本文全体で使われていたが、定めるブロックが無かった。" +
          "可逆元の定義（def_invertible_elements_of_R）の検算のレビューで欠けが見つかり、足した。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_matrix_scalar_multiple",
    kind: "definition",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Scalar multiple of a matrix" },
    labels: ["def_matrix_scalar_multiple"],
    lean: ["Ising2D.matrix_smul_apply", "Ising2D.vec_smul_apply", "Ising2D.matrix_conf_smul_apply", "Ising2D.tensorPow_smul_apply", "Ising2D.confVec_smul_apply"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`a \in \mathbb{C}`),
        ", and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (notation of ",
        ref("mat_mult"),
        "). We define the scalar multiple ",
        math(String.raw`aA \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " of ",
        math(String.raw`A`),
        " (also written ",
        math(String.raw`a \cdot A`),
        ") entrywise by",
      ]),
      displayMath(String.raw`(aA)_{ij} := a\,A_{ij}
\qquad (i \in \{1,\dots,m\},\ j \in \{1,\dots,n\})`),
      paragraph([
        "The right-hand side is the product of complex numbers of ",
        ref("definition_of_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。行列のスカラー倍は本文全体で使われていたが、定めるブロックが無かった。" +
          "可逆元の定義（def_invertible_elements_of_R）の検算のレビューで欠けが見つかり、足した。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_matrix_sum",
    kind: "definition",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Sum of matrices" },
    labels: ["def_matrix_sum"],
    lean: ["Ising2D.matrix_sum_apply", "Ising2D.matrix_conf_add_apply", "Ising2D.tensorPow_add_matrix_conf_apply", "Ising2D.tensorPow_add_apply"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A, B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (notation of ",
        ref("mat_mult"),
        "). We define the sum ",
        math(String.raw`A + B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " entrywise by",
      ]),
      displayMath(String.raw`(A + B)_{ij} := A_{ij} + B_{ij}
\qquad (i \in \{1,\dots,m\},\ j \in \{1,\dots,n\})`),
      paragraph([
        "The right-hand side is the sum of complex numbers of ",
        ref("definition_of_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。行列の和は本文全体で使われていたが、定めるブロックが無かった。" +
          "トレースの基本性質（trace_basic_properties）の検算で、線型性の行の根拠として欠けが見つかり、足した。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_finite_sum_of_matrices",
    kind: "definition",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Finite sum of matrices" },
    labels: ["def_finite_sum_of_matrices"],
    lean: ["Ising2D.finset_sum_fin_matrix_eq_finite_sum_of_matrices"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, n, r \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`X_1,\dots,X_r \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (notation of ",
        ref("mat_mult"),
        "), we define the finite sum ",
        math(String.raw`\sum_{j=1}^{r} X_j \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " by induction on ",
        math(String.raw`r`),
        " as",
      ]),
      displayMath(String.raw`\sum_{j=1}^{1} X_j := X_1,
\qquad
\sum_{j=1}^{r+1} X_j := \Bigl(\sum_{j=1}^{r} X_j\Bigr) + X_{r+1}`),
      paragraph([
        "Here the terms are added from the left in order, and the sum is the sum of matrices of ",
        ref("def_matrix_sum"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。行列の有限和は本文全体（指数級数の部分和、基底による展開など）で使われていたが、定めるブロックが無かった。" +
          "複素数の有限和（def_finite_sum_of_complex_numbers）と同じ形で定めた。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_finite_sum_of_matrices_from_index_zero",
    kind: "definition",
    title: { text: "Finite sum of matrices with indices starting at 0" },
    labels: ["def_finite_sum_of_matrices_from_index_zero"],
    lean: ["Ising2D.finset_sum_range_matrix_eq_finite_sum_of_matrices_from_index_zero", "Ising2D.finset_sum_range_tensorPow_eq_finite_sum_of_matrices_from_index_zero"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`K \in \mathbb{Z}_{\geq 0}`),
        ", and ",
        math(String.raw`X_0,\dots,X_K \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (notation of ",
        ref("mat_mult"),
        "), we define the finite sum ",
        math(String.raw`\sum_{k=0}^{K} X_k \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " by",
      ]),
      displayMath(String.raw`\sum_{k=0}^{K} X_k := \sum_{j=1}^{K+1} X_{j-1}`),
      paragraph([
        "The right-hand side is the finite sum of ",
        ref("def_finite_sum_of_matrices"),
        " (with ",
        math(String.raw`r \to K+1`),
        " and the ",
        math(String.raw`j`),
        "-th term taken to be ",
        math(String.raw`X_{j-1}`),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。eigenvalues_of_check_Vprime の Step 3・Step 3' の部分和 E_K = Σ_{k=0}^{K}(1/k!)X̌^k は添字が 0 から始まり、" +
          "def_finite_sum_of_matrices（添字 1..r）が覆わなかったので、その和へ添字をずらして定めた。def_finite_sum_of_complex_numbers_from_index_zero と同じ形である。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_finite_sum_of_matrices_entrywise",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "An entry of a finite sum of matrices is the finite sum of the entries" },
    labels: ["finite_sum_of_matrices_entrywise"],
    lean: ["Ising2D.finite_sum_of_matrices_entrywise"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, r \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`X_1,\dots,X_r \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". The finite sum of matrices is given by ",
        ref("def_finite_sum_of_matrices"),
        ", and the finite sum of complex numbers on the right-hand side by ",
        ref("def_finite_sum_of_complex_numbers"),
        ". Then, for ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\Bigl(\sum_{j=1}^{r} X_j\Bigr)_{ik} = \sum_{j=1}^{r} (X_j)_{ik}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We fix ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        " and prove the claim by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{j=1}^{1} X_j\Bigr)_{ik}
&= (X_1)_{ik}
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)\\
&= \sum_{j=1}^{1} (X_j)_{ik}
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assume that the claim holds for ",
        math(String.raw`r`),
        ". Then, for ",
        math(String.raw`X_1,\dots,X_{r+1} \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{j=1}^{r+1} X_j\Bigr)_{ik}
&= \Bigl(\Bigl(\sum_{j=1}^{r} X_j\Bigr) + X_{r+1}\Bigr)_{ik}
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)\\
&= \Bigl(\sum_{j=1}^{r} X_j\Bigr)_{ik} + (X_{r+1})_{ik}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)\\
&= \Bigl(\sum_{j=1}^{r} (X_j)_{ik}\Bigr) + (X_{r+1})_{ik}
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \sum_{j=1}^{r+1} (X_j)_{ik}
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。対角行列の指数関数（exp_of_diagonal_matrix）と線型写像表示の値（end_agrees_with_matrix_vector_product）の証明が、" +
          "行列の有限和の成分を「行列の和とスカラー倍は成分ごと」と名前だけで根拠にしていたので、引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_matrix_plus_zero_matrix",
    kind: "claim",
    title: { text: "Adding the zero matrix from the right does not change a matrix" },
    labels: ["matrix_plus_zero_matrix"],
    lean: ["Ising2D.matrix_add_zero_matrix", "Ising2D.matrix_add_zero_matrix_apply", "Ising2D.matrix_add_zero_matrix_tensorPow"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`X \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`X + O = X`),
      paragraph([
        "holds. The sum is that of ",
        ref("def_matrix_sum"),
        ", and ",
        math(String.raw`O \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " is the zero matrix of ",
        ref("def_zero_matrix"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Fix ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ", and take ",
        math(String.raw`a, b \in \mathbb{R}`),
        " such that ",
        math(String.raw`X_{ik} = (a,b)`),
        " (as an element of the underlying set ",
        math(String.raw`\mathbf{C} = \mathbf{R}^2`),
        " of ",
        ref("definition_of_cc"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
(X + O)_{ik}
&= X_{ik} + O_{ik}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)\\
&= X_{ik} + 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)\\
&= (a,b) + 0_{\mathbb{C}}
&&\bigl(\because\ a, b\ \text{as chosen}\bigr)\\
&= (a,b) + (0,0)
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= (a+0,\ b+0)
&&\bigl(\because\ \blkref{definition_of_cc}\ \text{(sum)}\bigr)\\
&= (a,b)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ a + 0 = a,\ b + 0 = b\bigr)\\
&= X_{ik}
&&\bigl(\because\ a, b\ \text{as chosen}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Since all entries are equal, ",
        math(String.raw`X + O = X`),
        " (equality of matrices is entrywise).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。commutator_of_H_and_check_Z_Y Step 1 が「零行列の和は零行列」と名前だけで根拠にしていた段を、" +
          "有限和を O にする段と O を足して消す段に分け、後者を引けるよう足した（前者は 4 か所で添字の集合の上の和のため名前の根拠のまま）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_zero_matrix_plus_matrix",
    kind: "claim",
    title: { text: "Adding the zero matrix from the left does not change a matrix" },
    labels: ["zero_matrix_plus_matrix"],
    lean: ["Ising2D.zero_matrix_add_matrix", "Ising2D.zero_matrix_add_matrix_apply", "Ising2D.zero_matrix_plus_matrix_tensorPow"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`X \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`O + X = X`),
      paragraph([
        "holds. The sum is that of ",
        ref("def_matrix_sum"),
        ", and ",
        math(String.raw`O \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " is the zero matrix of ",
        ref("def_zero_matrix"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Fix ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ", and take ",
        math(String.raw`a, b \in \mathbb{R}`),
        " such that ",
        math(String.raw`X_{ik} = (a,b)`),
        " (as an element of the underlying set ",
        math(String.raw`\mathbf{C} = \mathbf{R}^2`),
        " of ",
        ref("definition_of_cc"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
(O + X)_{ik}
&= O_{ik} + X_{ik}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)\\
&= 0_{\mathbb{C}} + X_{ik}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)\\
&= 0_{\mathbb{C}} + (a,b)
&&\bigl(\because\ a, b\ \text{as chosen}\bigr)\\
&= (0,0) + (a,b)
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= (0+a,\ 0+b)
&&\bigl(\because\ \blkref{definition_of_cc}\ \text{(sum)}\bigr)\\
&= (a,b)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ 0 + a = a,\ 0 + b = b\bigr)\\
&= X_{ik}
&&\bigl(\because\ a, b\ \text{as chosen}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Since all entries are equal, ",
        math(String.raw`O + X = X`),
        " (equality of matrices is entrywise).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。commutator_of_H_and_check_Z_Y Step 1 の j = 1・j = M_col の鎖が、" +
          "零行列の有限和を左に持つ和を「零行列の和は零行列」と名前だけで根拠にしていたので、引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_matrix_minus_zero_matrix",
    kind: "claim",
    title: { text: "Subtracting the zero matrix does not change a matrix" },
    labels: ["matrix_minus_zero_matrix"],
    lean: ["Ising2D.matrix_sub_zero_matrix", "Ising2D.matrix_sub_zero_matrix_apply", "Ising2D.matrix_sub_zero_matrix_tensorPow"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`X \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`X - O = X`),
      paragraph([
        "holds. The difference is that of ",
        ref("def_matrix_difference"),
        ", and ",
        math(String.raw`O \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " is the zero matrix of ",
        ref("def_zero_matrix"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Fix ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
(X - O)_{ik}
&= X_{ik} - O_{ik}
&&\bigl(\because\ \blkref{def_matrix_difference}\bigr)\\
&= X_{ik} - 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)\\
&= X_{ik} + (-0_{\mathbb{C}})
&&\bigl(\because\ \blkref{def_complex_difference}\bigr)\\
&= X_{ik} + (-1_{\mathbb{C}}) \cdot 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= X_{ik} + (-1,0) \cdot (0,0)
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= X_{ik} + \bigl((-1)\cdot 0 - 0 \cdot 0,\ (-1)\cdot 0 + 0 \cdot 0\bigr)
&&\bigl(\because\ \blkref{definition_of_cc}\ \text{(product)}\bigr)\\
&= X_{ik} + \bigl(0 - 0 \cdot 0,\ 0 + 0 \cdot 0\bigr)
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ \text{applied at 2 places}\ (x \to -1,\ x \to -1)\bigr)\\
&= X_{ik} + (0 - 0,\ 0 + 0)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ \text{applied at 2 places}\ (x \to 0,\ x \to 0)\bigr)\\
&= X_{ik} + (0,\ 0 + 0)
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)\\
&= X_{ik} + (0,0)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ 0 + 0 = 0\bigr)\\
&= X_{ik} + 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= X_{ik} + O_{ik}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)\\
&= (X + O)_{ik}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Since all entries are equal, ",
        math(String.raw`X - O = X + O`),
        " (equality of matrices is entrywise). Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
X - O
&= X + O
&&\bigl(\because\ \text{the entrywise equality above}\bigr)\\
&= X
&&\bigl(\because\ \blkref{matrix_plus_zero_matrix}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。commutator_of_H_and_check_Z_Y Step 1 が「零行列を引いても変わらない」と名前だけで根拠にしていたので、引けるよう足した。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 成分の鎖の 7 行目の名前だけの根拠「ℝ の四則」（0 を掛けると 0・0 − 0 = 0・0 + 0 = 0 の 3 つの事実を 1 行で使っていた）を、real_times_zero_is_zero を 2 箇所へ（x → −1, −1）・real_zero_times_is_zero を 2 箇所へ（x → 0, 0）・real_minus_zero_is_self（a → 0）・「ℝ で 0 + 0 = 0」の 4 行に割った（鎖の両端と主張は不変）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_finite_sum_of_zero_matrices",
    kind: "claim",
    title: { text: "A finite sum of zero matrices is the zero matrix" },
    labels: ["finite_sum_of_zero_matrices"],
    lean: ["Ising2D.finite_sum_of_zero_matrices", "Ising2D.finite_sum_of_zero_matrices_tensorPow"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, n, r \in \mathbb{Z}_{\geq 1}`),
        ", consider the finite sum of ",
        math(String.raw`r`),
        " copies of ",
        math(String.raw`O \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (",
        ref("def_zero_matrix"),
        ") (that is, ",
        ref("def_finite_sum_of_matrices"),
        " with ",
        math(String.raw`X_1 = \dots = X_r = O`),
        "). Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{r} O = O`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We prove this by induction on ", math(String.raw`r`), ". For ", math(String.raw`r = 1`), ","]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} O
&= O
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)
\end{aligned}`),
      paragraph(["holds. Assume that the claim holds for ", math(String.raw`r`), ". Then"]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{r+1} O
&= \Bigl(\sum_{j=1}^{r} O\Bigr) + O
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)\\
&= O + O
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= O
&&\bigl(\because\ \blkref{matrix_plus_zero_matrix}\ (X = O)\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。commutator_of_H_and_check_Z_Y Step 1 が「零行列の和は零行列」と名前だけで根拠にしていた段を引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_scalar_multiple_of_zero_matrix",
    kind: "claim",
    title: { text: "A scalar multiple of the zero matrix is the zero matrix" },
    labels: ["scalar_multiple_of_zero_matrix"],
    lean: ["Ising2D.matrix_smul_zero_matrix", "Ising2D.matrix_smul_zero_matrix_apply"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`a \in \mathbb{C}`),
        ",",
      ]),
      displayMath(String.raw`aO = O`),
      paragraph([
        "holds. The scalar multiple is that of ",
        ref("def_matrix_scalar_multiple"),
        ", and ",
        math(String.raw`O \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " is the zero matrix of ",
        ref("def_zero_matrix"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Fix ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(aO)_{ik}
&= a\,O_{ik}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\bigr)\\
&= a\,0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z = a)\bigr)\\
&= O_{ik}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Since all entries are equal, ",
        math(String.raw`aO = O`),
        " (equality of matrices is entrywise).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。theorem_exp_zero の証明が「零行列のスカラー倍は零行列である」と名前だけで根拠にしていた段を引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_zero_scalar_multiple_is_zero_matrix",
    kind: "claim",
    title: { text: "0 times a matrix is the zero matrix" },
    labels: ["zero_scalar_multiple_is_zero_matrix"],
    lean: ["Ising2D.matrix_zero_smul", "Ising2D.matrix_zero_smul_apply", "Ising2D.zero_smul_tensorPow"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`0_{\mathbb{C}}\,A = O`),
      paragraph([
        "holds. The scalar multiple is that of ",
        ref("def_matrix_scalar_multiple"),
        ", and ",
        math(String.raw`O \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " is the zero matrix of ",
        ref("def_zero_matrix"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Fix ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(0_{\mathbb{C}}\,A)_{ik}
&= 0_{\mathbb{C}}\,A_{ik}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ (z \to A_{ik})\bigr)\\
&= O_{ik}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Since all entries are equal, ",
        math(String.raw`0_{\mathbb{C}}\,A = O`),
        " (equality of matrices is entrywise).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_number_operators_commute の Step 1 の δ_{M+1-ν, M+1-μ} I = O が「δ = 0 を代入する」と「0_ℂ I = O」の 2 段を 1 行で済ませていたので、後者を引けるよう足した。scalar_multiple_of_zero_matrix（aO = O）とは向きが逆である。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_matrix_sum_is_commutative",
    kind: "claim",
    title: { text: "Commutativity of the sum of matrices" },
    labels: ["matrix_sum_is_commutative"],
    lean: ["Ising2D.matrix_add_comm", "Ising2D.matrix_add_comm_apply", "Ising2D.add_comm_tensorPow"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A, B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`A + B = B + A`),
      paragraph([
        "holds. The sum is given by ",
        ref("def_matrix_sum"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Fix ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(A + B)_{ik}
&= A_{ik} + B_{ik}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)\\
&= B_{ik} + A_{ik}
&&\bigl(\because\ \mathbb{C}\ \text{: commutativity of addition; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (B + A)_{ik}
&&\bigl(\because\ \blkref{def_matrix_sum}\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Since all entries are equal, ",
        math(String.raw`A + B = B + A`),
        " (equality of matrices is entrywise).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_number_operators_commute の Step 1 の第 3 式が、反交換子が引数の順序に依らないことを行列の和の交換で示す段を、主張を置かずに使っていたので足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_mat_mult_associative",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Associativity of the matrix product" },
    labels: ["mat_mult_associative"],
    lean: ["Ising2D.mat_mult_associative", "Ising2D.mat_mult_associative_apply", "Ising2D.mat_mult_associative_mulVec", "Ising2D.mat_mult_associative_tensorPow", "Ising2D.mat_mult_associative_mulVec_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p, q \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", ",
        math(String.raw`B \in \mathrm{Mat}(n,p,\mathbb{C})`),
        ", and ",
        math(String.raw`C \in \mathrm{Mat}(p,q,\mathbb{C})`),
        ". The product is given by ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`(AB)C = A(BC)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,q,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,q\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((AB)C\bigr)_{ik}
&= \sum_{l=1}^{p} (AB)_{il}\,C_{lk}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= \sum_{l=1}^{p} \Bigl(\sum_{j=1}^{n} A_{ij}\,B_{jl}\Bigr) C_{lk}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\ \text{applied to}\ (AB)_{il}\ \text{}\bigr)\\
&= \sum_{l=1}^{p} \sum_{j=1}^{n} (A_{ij}\,B_{jl})\,C_{lk}
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity, repeated as many times as there are terms in the finite sum; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \sum_{l=1}^{p} \sum_{j=1}^{n} A_{ij}\,(B_{jl}\,C_{lk})
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \sum_{j=1}^{n} \sum_{l=1}^{p} A_{ij}\,(B_{jl}\,C_{lk})
&&\bigl(\because\ \text{reordering a sum of finitely many terms (}\mathbb{C}\ \text{: associativity and commutativity of addition; }\blkref{complex_numbers_form_a_field}\text{)}\bigr)\\
&= \sum_{j=1}^{n} A_{ij} \Bigl(\sum_{l=1}^{p} B_{jl}\,C_{lk}\Bigr)
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity, repeated as many times as there are terms in the finite sum; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \sum_{j=1}^{n} A_{ij}\,(BC)_{jk}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\ \text{applied to}\ (BC)_{jk}\ \text{}\bigr)\\
&= \bigl(A(BC)\bigr)_{ik}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。行列の積の結合律は本文全体で根拠として使われていたが、述べるブロックが無かった。" +
          "可逆元の定義（def_invertible_elements_of_R）の検算のレビューで欠けが見つかり、成分計算の鎖で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_identity_matrix_is_left_unit_of_mat_mult",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Multiplying by the identity matrix from the left does not change a matrix" },
    labels: ["identity_matrix_is_left_unit_of_mat_mult"],
    lean: ["Ising2D.identity_matrix_mul", "Ising2D.identity_matrix_mulVec", "Ising2D.identity_matrix_mulVec_apply", "Ising2D.identity_matrix_mul_apply", "Ising2D.identity_matrix_mul_tensorPow", "Ising2D.identity_matrix_mulVec_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". The identity matrix is given by ",
        ref("def_identity_matrix"),
        ", and the product by ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`I_{\mathrm{Mat}(m,\mathbb{C})}\,A = A`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(I_{\mathrm{Mat}(m,\mathbb{C})}\,A\bigr)_{ik}
&= \sum_{j=1}^{m} \bigl(I_{\mathrm{Mat}(m,\mathbb{C})}\bigr)_{ij}\,A_{jk}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= \sum_{j=1}^{m} \delta_{ij}\,A_{jk}
&&\bigl(\because\ \text{definition of the identity matrix }\blkref{def_identity_matrix}\bigr)\\
&= \delta_{ii}\,A_{ik} + \sum_{\substack{1 \leq j \leq m \\ j \neq i}} \delta_{ij}\,A_{jk}
&&\bigl(\because\ j = i\ \text{: the term with this index is separated off (}\mathbb{C}\ \text{: associativity and commutativity of addition; }\blkref{complex_numbers_form_a_field}\text{)}\bigr)\\
&= 1_{\mathbb{C}}\,A_{ik} + \sum_{\substack{1 \leq j \leq m \\ j \neq i}} 0_{\mathbb{C}}\,A_{jk}
&&\bigl(\because\ \delta\ \text{: its values given by }\blkref{def_kronecker_delta}\bigr)\\
&= A_{ik} + \sum_{\substack{1 \leq j \leq m \\ j \neq i}} 0_{\mathbb{C}}\,A_{jk}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity of}\ \mathbb{C}\ \text{; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= A_{ik} + \sum_{\substack{1 \leq j \leq m \\ j \neq i}} 0_{\mathbb{C}}
&&\bigl(\because\ 0_{\mathbb{C}} z = 0_{\mathbb{C}}\ \blkref{complex_zero_times_is_zero}\ \text{applied to each term}\bigr)\\
&= A_{ik}
&&\bigl(\because\ 0_{\mathbb{C}}\ \text{is the additive identity of}\ \mathbb{C}\ \text{, used as many times as there are terms; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。単位行列を左から掛けても行列が変わらないことは本文全体で根拠として使われていたが、述べるブロックが無かった。" +
          "可逆元の定義（def_invertible_elements_of_R）の検算のレビューで欠けが見つかり、成分計算の鎖で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_identity_matrix_is_right_unit_of_mat_mult",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Multiplying by the identity matrix from the right does not change a matrix" },
    labels: ["identity_matrix_is_right_unit_of_mat_mult"],
    lean: ["Ising2D.mul_identity_matrix", "Ising2D.mul_identity_matrix_apply", "Ising2D.mul_identity_matrix_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". The identity matrix is given by ",
        ref("def_identity_matrix"),
        ", and the product by ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`A\,I_{\mathrm{Mat}(n,\mathbb{C})} = A`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(A\,I_{\mathrm{Mat}(n,\mathbb{C})}\bigr)_{ik}
&= \sum_{j=1}^{n} A_{ij}\,\bigl(I_{\mathrm{Mat}(n,\mathbb{C})}\bigr)_{jk}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= \sum_{j=1}^{n} A_{ij}\,\delta_{jk}
&&\bigl(\because\ \text{definition of the identity matrix }\blkref{def_identity_matrix}\bigr)\\
&= A_{ik}\,\delta_{kk} + \sum_{\substack{1 \leq j \leq n \\ j \neq k}} A_{ij}\,\delta_{jk}
&&\bigl(\because\ j = k\ \text{: the term with this index is separated off (}\mathbb{C}\ \text{: associativity and commutativity of addition; }\blkref{complex_numbers_form_a_field}\text{)}\bigr)\\
&= A_{ik}\,1_{\mathbb{C}} + \sum_{\substack{1 \leq j \leq n \\ j \neq k}} A_{ij}\,0_{\mathbb{C}}
&&\bigl(\because\ \delta\ \text{: its values given by }\blkref{def_kronecker_delta}\bigr)\\
&= A_{ik} + \sum_{\substack{1 \leq j \leq n \\ j \neq k}} A_{ij}\,0_{\mathbb{C}}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity of}\ \mathbb{C}\ \text{; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= A_{ik} + \sum_{\substack{1 \leq j \leq n \\ j \neq k}} 0_{\mathbb{C}}
&&\bigl(\because\ z\,0_{\mathbb{C}} = 0_{\mathbb{C}}\ \blkref{complex_times_zero_is_zero}\ \text{applied to each term}\bigr)\\
&= A_{ik}
&&\bigl(\because\ 0_{\mathbb{C}}\ \text{is the additive identity of}\ \mathbb{C}\ \text{, used as many times as there are terms; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。単位行列を右から掛けても行列が変わらないことは本文全体で根拠として使われていたが、述べるブロックが無かった。" +
          "可逆元の定義（def_invertible_elements_of_R）の検算のレビューで欠けが見つかり、成分計算の鎖で示した。",
        "2026-11-01: 右から 0 を掛けた項を、積の交換律で左から掛ける形にしてから complex_zero_times_is_zero を使う 2 段を、" +
          "complex_times_zero_is_zero を引く 1 段にした（この主張に乗法の可換則は効いていない）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_scalar_multiple_factors_out_of_left_factor",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "A scalar multiple in the left factor can be taken out of the matrix product" },
    labels: ["scalar_multiple_factors_out_of_left_factor"],
    lean: ["Ising2D.smul_mul_matrix", "Ising2D.smul_mul_matrix_apply", "Ising2D.smul_mulVec_eq", "Ising2D.smul_mulVec_eq_apply", "Ising2D.smul_mul_matrix_tensorPow", "Ising2D.smul_mulVec_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`a \in \mathbb{C}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`B \in \mathrm{Mat}(n,p,\mathbb{C})`),
        ". The scalar multiple is given by ",
        ref("def_matrix_scalar_multiple"),
        ", and the product by ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`(aA)B = a(AB)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((aA)B\bigr)_{ik}
&= \sum_{j=1}^{n} (aA)_{ij}\,B_{jk}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= \sum_{j=1}^{n} (a\,A_{ij})\,B_{jk}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)\\
&= \sum_{j=1}^{n} a\,(A_{ij}\,B_{jk})
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= a \sum_{j=1}^{n} A_{ij}\,B_{jk}
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity, repeated as many times as there are terms in the finite sum; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= a\,(AB)_{ik}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= \bigl(a(AB)\bigr)_{ik}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。左の因子のスカラー倍を行列の積の外へ出すことは本文全体で根拠として使われていたが、述べるブロックが無かった。" +
          "可逆元の定義（def_invertible_elements_of_R）の検算のレビューで欠けが見つかり、成分計算の鎖で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_scalar_multiple_factors_out_of_right_factor",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "A scalar multiple in the right factor can be taken out of the matrix product" },
    labels: ["scalar_multiple_factors_out_of_right_factor"],
    lean: ["Ising2D.mul_smul_matrix", "Ising2D.mul_smul_matrix_apply", "Ising2D.mul_smul_matrix_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`a \in \mathbb{C}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`B \in \mathrm{Mat}(n,p,\mathbb{C})`),
        ". The scalar multiple is given by ",
        ref("def_matrix_scalar_multiple"),
        ", and the product by ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`A(aB) = a(AB)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(A(aB)\bigr)_{ik}
&= \sum_{j=1}^{n} A_{ij}\,(aB)_{jk}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= \sum_{j=1}^{n} A_{ij}\,(a\,B_{jk})
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)\\
&= \sum_{j=1}^{n} (A_{ij}\,a)\,B_{jk}
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \sum_{j=1}^{n} (a\,A_{ij})\,B_{jk}
&&\bigl(\because\ \mathbb{C}\ \text{: commutativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \sum_{j=1}^{n} a\,(A_{ij}\,B_{jk})
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= a \sum_{j=1}^{n} A_{ij}\,B_{jk}
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity, repeated as many times as there are terms in the finite sum; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= a\,(AB)_{ik}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= \bigl(a(AB)\bigr)_{ik}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。右の因子のスカラー倍を行列の積の外へ出すことは本文全体で根拠として使われていたが、述べるブロックが無かった。" +
          "可逆元の定義（def_invertible_elements_of_R）の検算のレビューで欠けが見つかり、成分計算の鎖で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_negation_factors_out_of_left_factor",
    kind: "claim",
    title: { text: "A negation in the left factor comes out of the matrix product" },
    labels: ["negation_factors_out_of_left_factor"],
    lean: ["Ising2D.neg_mul_matrix", "Ising2D.neg_mul_matrix_apply", "Ising2D.neg_mul_matrix_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`B \in \mathrm{Mat}(n,p,\mathbb{C})`),
        ". The negation is given by ",
        ref("def_matrix_negation"),
        ", and the product by ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`(-A)B = -(AB)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((-A)B\bigr)_{ik}
&= \sum_{j=1}^{n} (-A)_{ij}\,B_{jk}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= \sum_{j=1}^{n} (-A_{ij})\,B_{jk}
&&\bigl(\because\ \text{definition of the negation }\blkref{def_matrix_negation}\bigr)\\
&= \sum_{j=1}^{n} \bigl((-1_{\mathbb{C}})\,A_{ij}\bigr)\,B_{jk}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= \sum_{j=1}^{n} (-1_{\mathbb{C}})\,(A_{ij}\,B_{jk})
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (-1_{\mathbb{C}}) \sum_{j=1}^{n} A_{ij}\,B_{jk}
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity, repeated as many times as there are terms in the finite sum; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (-1_{\mathbb{C}})\,(AB)_{ik}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= -(AB)_{ik}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= \bigl(-(AB)\bigr)_{ik}
&&\bigl(\because\ \text{definition of the negation }\blkref{def_matrix_negation}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。matrix_exp_conjugation の Step 7 が「行列のスカラー倍と積の両立を c=−1 に取ること」と名前だけで根拠にしていた段を引けるよう足した。" +
          "−A は def_matrix_negation の成分ごとの符号反転であって (−1)A ではないので、スカラー倍の主張の特殊化としてではなく、成分計算の鎖で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_negation_factors_out_of_right_factor",
    kind: "claim",
    title: { text: "A negation in the right factor comes out of the matrix product" },
    labels: ["negation_factors_out_of_right_factor"],
    lean: ["Ising2D.mul_neg_matrix", "Ising2D.mul_neg_matrix_apply", "Ising2D.mul_neg_matrix_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`B \in \mathrm{Mat}(n,p,\mathbb{C})`),
        ". The negation is given by ",
        ref("def_matrix_negation"),
        ", and the product by ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`A(-B) = -(AB)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(A(-B)\bigr)_{ik}
&= \sum_{j=1}^{n} A_{ij}\,(-B)_{jk}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= \sum_{j=1}^{n} A_{ij}\,(-B_{jk})
&&\bigl(\because\ \text{definition of the negation }\blkref{def_matrix_negation}\bigr)\\
&= \sum_{j=1}^{n} A_{ij}\,\bigl((-1_{\mathbb{C}})\,B_{jk}\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= \sum_{j=1}^{n} \bigl(A_{ij}\,(-1_{\mathbb{C}})\bigr)\,B_{jk}
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \sum_{j=1}^{n} \bigl((-1_{\mathbb{C}})\,A_{ij}\bigr)\,B_{jk}
&&\bigl(\because\ \mathbb{C}\ \text{: commutativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \sum_{j=1}^{n} (-1_{\mathbb{C}})\,(A_{ij}\,B_{jk})
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (-1_{\mathbb{C}}) \sum_{j=1}^{n} A_{ij}\,B_{jk}
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity, repeated as many times as there are terms in the finite sum; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (-1_{\mathbb{C}})\,(AB)_{ik}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= -(AB)_{ik}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= \bigl(-(AB)\bigr)_{ik}
&&\bigl(\because\ \text{definition of the negation }\blkref{def_matrix_negation}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。matrix_exp_conjugation の Step 7 が「行列のスカラー倍と積の両立を c=−1 に取ること」と名前だけで根拠にしていた段を引けるよう足した。" +
          "−B は def_matrix_negation の成分ごとの符号反転であって (−1)B ではないので、スカラー倍の主張の特殊化としてではなく、成分計算の鎖で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_finite_sum_of_complex_sums",
    kind: "claim",
    title: { text: "The finite sum of sums of complex numbers is the sum of the finite sums" },
    labels: ["finite_sum_of_complex_sums"],
    lean: ["Ising2D.finite_sum_of_complex_sums", "Ising2D.finite_sum_of_complex_sums_succ", "Ising2D.finite_sum_of_complex_sums_step"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`a_1,\dots,a_n, b_1,\dots,b_n \in \mathbb{C}`),
        ". The finite sum is given by ",
        ref("def_finite_sum_of_complex_numbers"),
        ", and the sum is that of ",
        ref("definition_of_cc"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{n} (a_j + b_j) = \Bigl(\sum_{j=1}^{n} a_j\Bigr) + \Bigl(\sum_{j=1}^{n} b_j\Bigr)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove this by induction on ",
        math(String.raw`n`),
        ". For ",
        math(String.raw`n = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} (a_j + b_j)
&= a_1 + b_1
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\bigr)\\
&= \Bigl(\sum_{j=1}^{1} a_j\Bigr) + \Bigl(\sum_{j=1}^{1} b_j\Bigr)
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\text{ applied at 2 places simultaneously}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assume that the claim holds for ",
        math(String.raw`n`),
        ", and take ",
        math(String.raw`a_1,\dots,a_{n+1}, b_1,\dots,b_{n+1} \in \mathbb{C}`),
        ". Set ",
        math(String.raw`\alpha := \sum_{j=1}^{n} a_j`),
        " and ",
        math(String.raw`\beta := \sum_{j=1}^{n} b_j`),
        " (",
        math(String.raw`\alpha, \beta \in \mathbb{C}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{n+1} (a_j + b_j)
&= \Bigl(\sum_{j=1}^{n} (a_j + b_j)\Bigr) + (a_{n+1} + b_{n+1})
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\bigr)\\
&= (\alpha + \beta) + (a_{n+1} + b_{n+1})
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \alpha + \bigl(\beta + (a_{n+1} + b_{n+1})\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of addition; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \alpha + \bigl((\beta + a_{n+1}) + b_{n+1}\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of addition; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \alpha + \bigl((a_{n+1} + \beta) + b_{n+1}\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{: commutativity of addition; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \alpha + \bigl(a_{n+1} + (\beta + b_{n+1})\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of addition; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (\alpha + a_{n+1}) + (\beta + b_{n+1})
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of addition; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(\sum_{j=1}^{n+1} a_j\Bigr) + \Bigl(\sum_{j=1}^{n+1} b_j\Bigr)
&&\bigl(\because\ \alpha, \beta\ \text{as defined, and }\blkref{def_finite_sum_of_complex_numbers}\text{ applied at 2 places simultaneously}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。行列の積が右の因子の和・左の因子の和に分配すること（mat_mult_distributes_over_sum_in_right_factor・mat_mult_distributes_over_sum_in_left_factor）の成分の鎖で、" +
          "項ごとの和の有限和を二つの有限和に分ける段を引けるよう足した。和の結合律・交換律の適用を、帰納法の 1 段ずつに割った。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_mat_mult_distributes_over_sum_in_right_factor",
    kind: "claim",
    title: { text: "The matrix product distributes over a sum in the right factor" },
    labels: ["mat_mult_distributes_over_sum_in_right_factor"],
    lean: ["Ising2D.mul_add_matrix", "Ising2D.mul_add_matrix_apply", "Ising2D.mul_add_matrix_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`B, C \in \mathrm{Mat}(n,p,\mathbb{C})`),
        ". The sum is given by ",
        ref("def_matrix_sum"),
        ", and the product by ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`A(B + C) = AB + AC`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(A(B + C)\bigr)_{ik}
&= \sum_{j=1}^{n} A_{ij}\,(B + C)_{jk}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= \sum_{j=1}^{n} A_{ij}\,(B_{jk} + C_{jk})
&&\bigl(\because\ \text{definition of the matrix sum }\blkref{def_matrix_sum}\bigr)\\
&= \sum_{j=1}^{n} \bigl(A_{ij}\,B_{jk} + A_{ij}\,C_{jk}\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity; }\blkref{complex_numbers_form_a_field}\text{ applied to each term simultaneously}\bigr)\\
&= \Bigl(\sum_{j=1}^{n} A_{ij}\,B_{jk}\Bigr) + \Bigl(\sum_{j=1}^{n} A_{ij}\,C_{jk}\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_complex_sums}\bigr)\\
&= (AB)_{ik} + (AC)_{ik}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\text{ applied at 2 places simultaneously}\bigr)\\
&= (AB + AC)_{ik}
&&\bigl(\because\ \text{definition of the matrix sum }\blkref{def_matrix_sum}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。linearity_of_T の証明が「左からの行列積の分配法則」と名前だけで根拠にしていた段を引けるよう足した。" +
          "sign_flip_conjugation の Step 3 の「共役の ℂ 線型性」（有限和への適用）は、いまは名前だけの根拠であり、共役が和を保つことを示す主張を経てこの主張を引くよう直す予定である。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_mat_mult_distributes_over_sum_in_left_factor",
    kind: "claim",
    title: { text: "The matrix product distributes over a sum in the left factor" },
    labels: ["mat_mult_distributes_over_sum_in_left_factor"],
    lean: ["Ising2D.add_mul_matrix", "Ising2D.add_mul_matrix_apply", "Ising2D.add_mul_matrix_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A, B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`C \in \mathrm{Mat}(n,p,\mathbb{C})`),
        ". The sum is given by ",
        ref("def_matrix_sum"),
        ", and the product by ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`(A + B)C = AC + BC`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((A + B)C\bigr)_{ik}
&= \sum_{j=1}^{n} (A + B)_{ij}\,C_{jk}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\bigr)\\
&= \sum_{j=1}^{n} (A_{ij} + B_{ij})\,C_{jk}
&&\bigl(\because\ \text{definition of the matrix sum }\blkref{def_matrix_sum}\bigr)\\
&= \sum_{j=1}^{n} \bigl(A_{ij}\,C_{jk} + B_{ij}\,C_{jk}\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity; }\blkref{complex_numbers_form_a_field}\text{ applied to each term simultaneously}\bigr)\\
&= \Bigl(\sum_{j=1}^{n} A_{ij}\,C_{jk}\Bigr) + \Bigl(\sum_{j=1}^{n} B_{ij}\,C_{jk}\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_complex_sums}\bigr)\\
&= (AC)_{ik} + (BC)_{ik}
&&\bigl(\because\ \text{definition of the matrix product }\blkref{mat_mult}\text{ applied at 2 places simultaneously}\bigr)\\
&= (AC + BC)_{ik}
&&\bigl(\because\ \text{definition of the matrix sum }\blkref{def_matrix_sum}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。linearity_of_T の証明が「右からの行列積の分配法則」と名前だけで根拠にしていた段を引けるよう足した。" +
          "sign_flip_conjugation の Step 3 の「共役の ℂ 線型性」（有限和への適用）は、いまは名前だけの根拠であり、共役が和を保つことを示す主張を経てこの主張を引くよう直す予定である。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_negation_is_scalar_multiple_by_minus_one",
    kind: "claim",
    title: { text: "The negation of a matrix equals −1 times the matrix" },
    labels: ["negation_is_scalar_multiple_by_minus_one"],
    lean: ["Ising2D.neg_eq_neg_one_smul_matrix", "Ising2D.neg_eq_neg_one_smul_matrix_apply", "Ising2D.neg_eq_neg_one_smul_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". The negation is given by ",
        ref("def_matrix_negation"),
        ", and the scalar multiple by ",
        ref("def_matrix_scalar_multiple"),
        ". Then",
      ]),
      displayMath(String.raw`-A = (-1_{\mathbb{C}})\,A`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`j \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(-A)_{ij}
&= -A_{ij}
&&\bigl(\because\ \text{definition of the negation }\blkref{def_matrix_negation}\bigr)\\
&= (-1_{\mathbb{C}})\,A_{ij}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= \bigl((-1_{\mathbb{C}})\,A\bigr)_{ij}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。sign_flip_conjugation の Step 1 が「パウリ行列の積」と名前だけで根拠にしていた σ_k^zσ_k^x = −(σ_k^xσ_k^z) を一ステップ一定理に割ると、" +
          "サイト k の因子の符号反転をクロネッカー積の外へ出す段で kronecker_multilinear（スカラー倍についての線型性）を使うために、−C を (−1)C に書き直す段が要るので足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_scalar_multiple_of_negated_matrix",
    kind: "claim",
    title: { text: "A scalar multiple of a negated matrix equals the negation of the scalar multiple" },
    labels: ["scalar_multiple_of_negated_matrix"],
    lean: ["Ising2D.smul_neg_matrix", "Ising2D.smul_neg_matrix_apply", "Ising2D.smul_neg_matrix_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`a \in \mathbb{C}`),
        ", and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". The scalar multiple is given by ",
        ref("def_matrix_scalar_multiple"),
        ", and the negation by ",
        ref("def_matrix_negation"),
        ". Then",
      ]),
      displayMath(String.raw`a(-A) = -(aA)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`j \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(a(-A)\bigr)_{ij}
&= a\,(-A)_{ij}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)\\
&= a\,(-A_{ij})
&&\bigl(\because\ \text{definition of the negation }\blkref{def_matrix_negation}\bigr)\\
&= a\,\bigl((-1_{\mathbb{C}})\,A_{ij}\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= \bigl(a\,(-1_{\mathbb{C}})\bigr)\,A_{ij}
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl((-1_{\mathbb{C}})\,a\bigr)\,A_{ij}
&&\bigl(\because\ \mathbb{C}\ \text{: commutativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (-1_{\mathbb{C}})\,(a\,A_{ij})
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= -(a\,A_{ij})
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= -(aA)_{ij}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)\\
&= \bigl(-(aA)\bigr)_{ij}
&&\bigl(\because\ \text{definition of the negation }\blkref{def_matrix_negation}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。sign_flip_conjugation の Step 4 が「共役はスカラー倍を保つ」と名前だけで根拠にしていた鎖を一ステップ一定理に割ると、" +
          "iK_1(−H_1^{(+)}) = −(iK_1H_1^{(+)}) の段が要るので足した。−A は def_matrix_negation の成分ごとの符号反転であって (−1)A ではないので、スカラー倍の結合律の特殊化としてではなく、成分計算の鎖で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_matrix_double_negation",
    kind: "claim",
    title: { text: "Applying the negation of a matrix twice gives back the original matrix" },
    labels: ["matrix_double_negation"],
    lean: ["Ising2D.neg_neg_matrix", "Ising2D.neg_neg_matrix_apply", "Ising2D.neg_neg_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". The negation is given by ",
        ref("def_matrix_negation"),
        ". Then",
      ]),
      displayMath(String.raw`-(-A) = A`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`j \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(-(-A)\bigr)_{ij}
&= -\bigl((-A)_{ij}\bigr)
&&\bigl(\because\ \text{definition of the negation }\blkref{def_matrix_negation}\bigr)\\
&= -(-A_{ij})
&&\bigl(\because\ \text{definition of the negation }\blkref{def_matrix_negation}\bigr)\\
&= (-1_{\mathbb{C}})\,\bigl((-1_{\mathbb{C}})\,A_{ij}\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\text{ applied at 2 places simultaneously}\bigr)\\
&= \bigl((-1_{\mathbb{C}})\,(-1_{\mathbb{C}})\bigr)\,A_{ij}
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= 1_{\mathbb{C}}\,A_{ij}
&&\bigl(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc}\bigr)\\
&= A_{ij}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity of}\ \mathbb{C}\ \text{; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。sign_flip_conjugation の Step 1 の合成の段で、k が奇数のときの Uσ_k^yU^{-1} が −(−σ_k^y) になり、" +
          "σ_k^y へ戻す段を引けるよう足した。−A は def_matrix_negation の成分ごとの符号反転なので、成分計算の鎖で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_negation_distributes_over_matrix_sum",
    kind: "claim",
    title: { text: "The negation of a sum of matrices equals the sum of the negations" },
    labels: ["negation_distributes_over_matrix_sum"],
    lean: ["Ising2D.neg_add_matrix", "Ising2D.neg_add_matrix_apply", "Ising2D.neg_add_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A, B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". The negation is given by ",
        ref("def_matrix_negation"),
        ", and the sum by ",
        ref("def_matrix_sum"),
        ". Then",
      ]),
      displayMath(String.raw`-(A + B) = (-A) + (-B)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`j \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(-(A + B)\bigr)_{ij}
&= -\bigl((A + B)_{ij}\bigr)
&&\bigl(\because\ \text{definition of the negation }\blkref{def_matrix_negation}\bigr)\\
&= -(A_{ij} + B_{ij})
&&\bigl(\because\ \text{definition of the sum }\blkref{def_matrix_sum}\bigr)\\
&= (-1_{\mathbb{C}})\,(A_{ij} + B_{ij})
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= (-1_{\mathbb{C}})\,A_{ij} + (-1_{\mathbb{C}})\,B_{ij}
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (-A_{ij}) + (-B_{ij})
&&\bigl(\because\ \blkref{multiply_by_minus_one}\text{ applied at 2 places simultaneously}\bigr)\\
&= (-A)_{ij} + (-B)_{ij}
&&\bigl(\because\ \text{definition of the negation }\blkref{def_matrix_negation}\text{ applied at 2 places simultaneously}\bigr)\\
&= \bigl((-A) + (-B)\bigr)_{ij}
&&\bigl(\because\ \text{definition of the sum }\blkref{def_matrix_sum}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。sign_flip_conjugation の Step 3 の H_2 の鎖で、符号反転した項の有限和 Σ(−(Z_mY_m)) を −Σ Z_mY_m にまとめる段（finite_sum_of_negated_matrices）の帰納法の段に要るので足した。" +
          "−A は def_matrix_negation の成分ごとの符号反転なので、成分計算の鎖で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_finite_sum_of_negated_matrices",
    kind: "claim",
    title: { text: "The finite sum of negated matrices equals the negation of the finite sum" },
    labels: ["finite_sum_of_negated_matrices"],
    lean: ["Ising2D.neg_finite_sum_of_matrices", "Ising2D.neg_finite_sum_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, r \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`X_1,\dots,X_r \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". The finite sum is given by ",
        ref("def_finite_sum_of_matrices"),
        ", and the negation by ",
        ref("def_matrix_negation"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{r} (-X_j) = -\sum_{j=1}^{r} X_j`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We prove this by induction on ", math(String.raw`r`), ". For ", math(String.raw`r = 1`), ","]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} (-X_j)
&= -X_1
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ \text{(with terms } -X_j\text{)}\bigr)\\
&= -\sum_{j=1}^{1} X_j
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assume that the claim holds for ",
        math(String.raw`r`),
        ". Then, for ",
        math(String.raw`X_1,\dots,X_{r+1} \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{r+1} (-X_j)
&= \Bigl(\sum_{j=1}^{r} (-X_j)\Bigr) + (-X_{r+1})
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ \text{(with terms } -X_j\text{)}\bigr)\\
&= \Bigl(-\sum_{j=1}^{r} X_j\Bigr) + (-X_{r+1})
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= -\Bigl(\Bigl(\sum_{j=1}^{r} X_j\Bigr) + X_{r+1}\Bigr)
&&\bigl(\because\ \blkref{negation_distributes_over_matrix_sum}\ \bigl(A = \textstyle\sum_{j=1}^{r} X_j,\ B = X_{r+1}\bigr)\bigr)\\
&= -\sum_{j=1}^{r+1} X_j
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。sign_flip_conjugation の Step 3 の H_2 の鎖 UH_2U^{-1} = Σ T_U(Z_mY_m) = Σ(−(Z_mY_m)) = −Σ Z_mY_m の最後の段を引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_matrix_difference_is_sum_with_negation",
    kind: "claim",
    title: { text: "The difference of matrices equals the sum with the negated matrix" },
    labels: ["matrix_difference_is_sum_with_negation"],
    lean: ["Ising2D.matrix_sub_eq_add_neg", "Ising2D.matrix_sub_eq_add_neg_apply", "Ising2D.sub_eq_add_neg_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A, B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". The difference is given by ",
        ref("def_matrix_difference"),
        ", the negation by ",
        ref("def_matrix_negation"),
        ", and the sum by ",
        ref("def_matrix_sum"),
        ". Then",
      ]),
      displayMath(String.raw`A - B = A + (-B)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`j \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(A - B)_{ij}
&= A_{ij} - B_{ij}
&&\bigl(\because\ \text{definition of the difference }\blkref{def_matrix_difference}\bigr)\\
&= A_{ij} + (-B_{ij})
&&\bigl(\because\ \text{definition of the difference of complex numbers }\blkref{def_complex_difference}\bigr)\\
&= A_{ij} + (-B)_{ij}
&&\bigl(\because\ \text{definition of the negation }\blkref{def_matrix_negation}\bigr)\\
&= \bigl(A + (-B)\bigr)_{ij}
&&\bigl(\because\ \text{definition of the sum }\blkref{def_matrix_sum}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。sign_flip_conjugation の Step 3 の H_1^{(+)} の鎖は差 Σ Y_mZ_{m+1} − Y_{M_col}Z_1 を含むので、差を和と符号反転へ戻す段（difference_of_negated_matrices・matrix_conjugation_preserves_difference）に要る。" +
          "行列の差 def_matrix_difference は成分の複素数の差で定まり、和と符号反転とは別に定義されているので、成分計算の鎖で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_difference_of_negated_matrices",
    kind: "claim",
    title: { text: "The difference of negated matrices equals the negation of the difference" },
    labels: ["difference_of_negated_matrices"],
    lean: ["Ising2D.neg_sub_neg_matrix", "Ising2D.neg_sub_neg_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A, B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". The difference is given by ",
        ref("def_matrix_difference"),
        ", and the negation by ",
        ref("def_matrix_negation"),
        ". Then",
      ]),
      displayMath(String.raw`(-A) - (-B) = -(A - B)`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
(-A) - (-B)
&= (-A) + \bigl(-(-B)\bigr)
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (A \to -A,\ B \to -B)\bigr)\\
&= -\bigl(A + (-B)\bigr)
&&\bigl(\because\ \blkref{negation_distributes_over_matrix_sum}\ (A \to A,\ B \to -B)\bigr)\\
&= -(A - B)
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\ \text{applied inside}\ -(\cdot)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。sign_flip_conjugation の Step 3 の H_1^{(+)} の鎖で、Σ(−(Y_mZ_{m+1})) − (−(Y_{M_col}Z_1)) を −H_1^{(+)} にまとめる段を引けるよう足した。" +
          "行列の等号の 3 行の鎖で、二重の符号反転 −(−B) は B へ戻さずに negation_distributes_over_matrix_sum の右辺として読む。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_scalar_multiple_distributes_over_matrix_difference",
    kind: "claim",
    title: { text: "Scalar multiplication distributes over the difference of matrices" },
    labels: ["scalar_multiple_distributes_over_matrix_difference"],
    lean: ["Ising2D.matrix_smul_sub", "Ising2D.matrix_smul_sub_apply", "Ising2D.smul_sub_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`c \in \mathbb{C}`),
        ", and ",
        math(String.raw`A, B \in \mathrm{Mat}(m,p,\mathbb{C})`),
        ". The scalar multiple is given by ",
        ref("def_matrix_scalar_multiple"),
        ", and the difference by ",
        ref("def_matrix_difference"),
        ". Then",
      ]),
      displayMath(String.raw`c(A - B) = cA - cB`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(c(A - B)\bigr)_{ik}
&= c\,(A - B)_{ik}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)\\
&= c\,(A_{ik} - B_{ik})
&&\bigl(\because\ \text{definition of the difference }\blkref{def_matrix_difference}\bigr)\\
&= c\,\bigl(A_{ik} + (-B_{ik})\bigr)
&&\bigl(\because\ \blkref{def_complex_difference}\bigr)\\
&= c\,A_{ik} + c\,(-B_{ik})
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= c\,A_{ik} + c\,\bigl((-1_{\mathbb{C}})\,B_{ik}\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= c\,A_{ik} + \bigl(c\,(-1_{\mathbb{C}})\bigr)\,B_{ik}
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= c\,A_{ik} + \bigl((-1_{\mathbb{C}})\,c\bigr)\,B_{ik}
&&\bigl(\because\ \mathbb{C}\ \text{: commutativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= c\,A_{ik} + (-1_{\mathbb{C}})\,(c\,B_{ik})
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= c\,A_{ik} + \bigl(-(c\,B_{ik})\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= c\,A_{ik} - c\,B_{ik}
&&\bigl(\because\ \blkref{def_complex_difference}\bigr)\\
&= (cA)_{ik} - (cB)_{ik}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\ \text{applied at 2 places}\bigr)\\
&= (cA - cB)_{ik}
&&\bigl(\because\ \text{definition of the difference }\blkref{def_matrix_difference}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。matrix_exp_conjugation の Step 1 の ad_X(cZ) の鎖が「スカラー倍の分配律」と名前だけで根拠にしていた段を引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_scalar_multiple_distributes_over_matrix_sum",
    kind: "claim",
    title: { text: "Scalar multiplication distributes over the sum of matrices" },
    labels: ["scalar_multiple_distributes_over_matrix_sum"],
    lean: ["Ising2D.matrix_smul_add", "Ising2D.matrix_smul_add_apply", "Ising2D.smul_add_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`c \in \mathbb{C}`),
        ", and ",
        math(String.raw`A, B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". The scalar multiple is given by ",
        ref("def_matrix_scalar_multiple"),
        ", and the sum by ",
        ref("def_matrix_sum"),
        ". Then",
      ]),
      displayMath(String.raw`c(A + B) = cA + cB`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`j \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(c(A + B)\bigr)_{ij}
&= c\,(A + B)_{ij}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)\\
&= c\,(A_{ij} + B_{ij})
&&\bigl(\because\ \text{definition of the sum }\blkref{def_matrix_sum}\bigr)\\
&= c\,A_{ij} + c\,B_{ij}
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (cA)_{ij} + (cB)_{ij}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\ \text{applied at 2 places}\bigr)\\
&= (cA + cB)_{ij}
&&\bigl(\because\ \text{definition of the sum }\blkref{def_matrix_sum}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。スカラー倍を有限和の外へ出す finite_sum_of_scalar_multiples の帰納法の段に要るので足した。" +
          "iH_is_real_symmetric の Step 1・Step 2 の鎖が「スカラー倍の和の分配」と名前だけで根拠にしていた段を、その主張で引けるようにするためである。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_finite_sum_of_scalar_multiples",
    kind: "claim",
    title: { text: "The finite sum of scalar multiples of matrices equals the scalar multiple of the finite sum" },
    labels: ["finite_sum_of_scalar_multiples"],
    lean: ["Ising2D.finite_sum_smul_of_matrices"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, r \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`c \in \mathbb{C}`),
        ", and ",
        math(String.raw`X_1,\dots,X_r \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". The finite sum is given by ",
        ref("def_finite_sum_of_matrices"),
        ", and the scalar multiple by ",
        ref("def_matrix_scalar_multiple"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{r} (cX_j) = c\sum_{j=1}^{r} X_j`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We prove this by induction on ", math(String.raw`r`), ". For ", math(String.raw`r = 1`), ","]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} (cX_j)
&= cX_1
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ \text{(with terms } cX_j\text{)}\bigr)\\
&= c\sum_{j=1}^{1} X_j
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assume that the claim holds for ",
        math(String.raw`r`),
        ". Then, for ",
        math(String.raw`X_1,\dots,X_{r+1} \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{r+1} (cX_j)
&= \Bigl(\sum_{j=1}^{r} (cX_j)\Bigr) + cX_{r+1}
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ \text{(with terms } cX_j\text{)}\bigr)\\
&= \Bigl(c\sum_{j=1}^{r} X_j\Bigr) + cX_{r+1}
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= c\Bigl(\Bigl(\sum_{j=1}^{r} X_j\Bigr) + X_{r+1}\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_distributes_over_matrix_sum}\ \bigl(A \to \textstyle\sum_{j=1}^{r} X_j,\ B \to X_{r+1}\bigr)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= c\sum_{j=1}^{r+1} X_j
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 1 の Σ(−iσ_m^x) = −iΣσ_m^x と、Step 2 の Σ(−iσ_m^zσ_{m+1}^z) = −iΣσ_m^zσ_{m+1}^z が" +
          "「スカラー倍の和の分配」と名前だけで根拠にしていた段を引けるよう足した。finite_sum_of_negated_matrices と同じ帰納法の形で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_finite_sum_of_scalar_multiples_of_one_matrix",
    kind: "claim",
    title: { text: "A finite sum of scalar multiples of one matrix equals the scalar multiple by the finite sum of the coefficients" },
    labels: ["finite_sum_of_scalar_multiples_of_one_matrix"],
    lean: ["Ising2D.finite_sum_smul_one_matrix", "Ising2D.finite_sum_smul_one_matrix_apply", "Ising2D.finite_sum_smul_one_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, r \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`c_1,\dots,c_r \in \mathbb{C}`),
        ", and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". Finite sums of matrices are those of ",
        ref("def_finite_sum_of_matrices"),
        ", finite sums of complex numbers are those of ",
        ref("def_finite_sum_of_complex_numbers"),
        ", and scalar multiples are those of ",
        ref("def_matrix_scalar_multiple"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{r} (c_jA) = \Bigl(\sum_{j=1}^{r} c_j\Bigr)A`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{j=1}^{r} (c_jA)\Bigr)_{ik}
&= \sum_{j=1}^{r} (c_jA)_{ik}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\bigr)\\
&= \sum_{j=1}^{r} c_j\,A_{ik}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\text{ applied to the }r\text{ terms simultaneously}\bigr)\\
&= \Bigl(\sum_{j=1}^{r} c_j\Bigr)A_{ik}
&&\bigl(\because\ \mathbb{C}\text{: distributivity, repeated over the }r\text{ terms. }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(\Bigl(\sum_{j=1}^{r} c_j\Bigr)A\Bigr)_{ik}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（全証明の SageMath 検算 anticommutator_of_check_Z_Y）: 原文（Typst）に対応ブロックは無い。anticommutator_of_check_Z_Y の証明が二重和の係数をまとめる段を「反交換子の ℂ 双線型性」と名前だけで根拠にしていたので、その段を引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_finite_sum_of_matrices_distributes_in_left_factor",
    kind: "claim",
    title: { text: "The product with a finite sum of matrices as the left factor equals the finite sum of the products of the terms" },
    labels: ["finite_sum_of_matrices_distributes_in_left_factor"],
    lean: ["Ising2D.finite_sum_mul_of_matrices", "Ising2D.finite_sum_mul_of_matrices_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p, r \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`X_1,\dots,X_r \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`C \in \mathrm{Mat}(n,p,\mathbb{C})`),
        ". Finite sums are those of ",
        ref("def_finite_sum_of_matrices"),
        " and products are those of ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`\Bigl(\sum_{j=1}^{r} X_j\Bigr)C = \sum_{j=1}^{r} (X_jC)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We prove this by induction on ", math(String.raw`r`), ". For ", math(String.raw`r = 1`), ","]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{j=1}^{1} X_j\Bigr)C
&= X_1C
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)\\
&= \sum_{j=1}^{1} (X_jC)
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ \text{(with the term } X_jC\text{) from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assume that it holds for ",
        math(String.raw`r`),
        ". Then for ",
        math(String.raw`X_1,\dots,X_{r+1} \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{j=1}^{r+1} X_j\Bigr)C
&= \Bigl(\Bigl(\sum_{j=1}^{r} X_j\Bigr) + X_{r+1}\Bigr)C
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)\\
&= \Bigl(\sum_{j=1}^{r} X_j\Bigr)C + X_{r+1}C
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ \bigl(A \to \textstyle\sum_{j=1}^{r} X_j,\ B \to X_{r+1}\bigr)\bigr)\\
&= \Bigl(\sum_{j=1}^{r} (X_jC)\Bigr) + X_{r+1}C
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \sum_{j=1}^{r+1} (X_jC)
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ \text{(with the term } X_jC\text{) from right to left}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。eigenvalues_of_check_Vprime の Step 1 が X̌Q̌_ε の展開を「行列の積の分配法則」と名前だけで根拠にしていた段のうち、有限和を左の因子とする積を各項へ配る段を引けるよう足した。finite_sum_of_scalar_multiples と同じ帰納法の形で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_finite_sum_of_matrices_distributes_in_right_factor",
    kind: "claim",
    title: { text: "The product with a finite sum of matrices as the right factor equals the finite sum of the products of the terms" },
    labels: ["finite_sum_of_matrices_distributes_in_right_factor"],
    lean: ["Ising2D.mul_finite_sum_of_matrices", "Ising2D.mul_finite_sum_of_matrices_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p, r \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`C \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`X_1,\dots,X_r \in \mathrm{Mat}(n,p,\mathbb{C})`),
        ". Finite sums are those of ",
        ref("def_finite_sum_of_matrices"),
        " and products are those of ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`C\Bigl(\sum_{j=1}^{r} X_j\Bigr) = \sum_{j=1}^{r} (CX_j)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["We prove this by induction on ", math(String.raw`r`), ". For ", math(String.raw`r = 1`), ","]),
      displayMath(String.raw`\begin{aligned}
C\Bigl(\sum_{j=1}^{1} X_j\Bigr)
&= CX_1
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)\\
&= \sum_{j=1}^{1} (CX_j)
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ \text{(with the term } CX_j\text{) from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assume that it holds for ",
        math(String.raw`r`),
        ". Then for ",
        math(String.raw`X_1,\dots,X_{r+1} \in \mathrm{Mat}(n,p,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
C\Bigl(\sum_{j=1}^{r+1} X_j\Bigr)
&= C\Bigl(\Bigl(\sum_{j=1}^{r} X_j\Bigr) + X_{r+1}\Bigr)
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)\\
&= C\Bigl(\sum_{j=1}^{r} X_j\Bigr) + CX_{r+1}
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ \bigl(A \to C,\ B \to \textstyle\sum_{j=1}^{r} X_j,\ C \to X_{r+1}\ \text{substituted simultaneously}\bigr)\bigr)\\
&= \Bigl(\sum_{j=1}^{r} (CX_j)\Bigr) + CX_{r+1}
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \sum_{j=1}^{r+1} (CX_j)
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ \text{(with the term } CX_j\text{) from right to left}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。eigenvalues_of_check_Vprime の Step 1 の右から掛ける形（Q̌_εX̌）を「同じ計算を (3) の右から掛ける形に対して行えば」と名前だけで済ませていた段のうち、有限和を右の因子とする積を各項へ配る段を引けるよう足した。finite_sum_of_matrices_distributes_in_left_factor と同じ帰納法の形で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_difference_of_scalar_multiples_of_one_matrix",
    kind: "claim",
    title: { text: "The difference of scalar multiples of one matrix equals the scalar multiple by the difference of the coefficients" },
    labels: ["difference_of_scalar_multiples_of_one_matrix"],
    lean: ["Ising2D.smul_sub_smul_matrix", "Ising2D.smul_sub_smul_matrix_apply", "Ising2D.smul_sub_smul_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`a, b \in \mathbb{C}`),
        ", and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". Scalar multiples are those of ",
        ref("def_matrix_scalar_multiple"),
        ", the difference of matrices is that of ",
        ref("def_matrix_difference"),
        ", and the difference of complex numbers is that of ",
        ref("def_complex_difference"),
        ". Then",
      ]),
      displayMath(String.raw`aA - bA = (a - b)A`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(aA - bA)_{ik}
&= (aA)_{ik} - (bA)_{ik}
&&\bigl(\because\ \text{definition of the difference }\blkref{def_matrix_difference}\bigr)\\
&= a\,A_{ik} - b\,A_{ik}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\ \text{applied at 2 places}\bigr)\\
&= a\,A_{ik} + \bigl(-(b\,A_{ik})\bigr)
&&\bigl(\because\ \blkref{def_complex_difference}\bigr)\\
&= a\,A_{ik} + (-1_{\mathbb{C}})\,(b\,A_{ik})
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= a\,A_{ik} + \bigl((-1_{\mathbb{C}})\,b\bigr)\,A_{ik}
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication, }\blkref{complex_numbers_form_a_field}\bigr)\\
&= a\,A_{ik} + (-b)\,A_{ik}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ \text{from right to left}\bigr)\\
&= \bigl(a + (-b)\bigr)\,A_{ik}
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity, }\blkref{complex_numbers_form_a_field}\ \text{from right to left}\bigr)\\
&= (a - b)\,A_{ik}
&&\bigl(\because\ \blkref{def_complex_difference}\ \text{from right to left}\bigr)\\
&= \bigl((a - b)A\bigr)_{ik}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。eigenvalues_of_check_Vprime の Step 1 が γ(θ̃_μ)(ε_μQ̌_ε − ½Q̌_ε) を (γ(θ̃_μ)(ε_μ − ½))Q̌_ε へまとめる段を「有限和のくくり出し」と名前だけで根拠にしていたので、係数の差をくくり出す段を引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_finite_double_sum_of_matrices_interchange",
    kind: "claim",
    title: { text: "A double finite sum of matrices is unchanged when the order of summation is interchanged" },
    labels: ["finite_double_sum_of_matrices_interchange"],
    lean: ["Ising2D.finite_double_sum_of_matrices_interchange", "Ising2D.finite_double_sum_of_matrices_interchange_apply"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, r, s \in \mathbb{Z}_{\geq 1}`),
        ", and for ",
        math(String.raw`a \in \{1,\dots,r\}`),
        " and ",
        math(String.raw`b \in \{1,\dots,s\}`),
        " let ",
        math(String.raw`X_{a,b} \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". Finite sums of matrices are those of ",
        ref("def_finite_sum_of_matrices"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{a=1}^{r}\sum_{b=1}^{s} X_{a,b} = \sum_{b=1}^{s}\sum_{a=1}^{r} X_{a,b}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{a=1}^{r}\sum_{b=1}^{s} X_{a,b}\Bigr)_{ik}
&= \sum_{a=1}^{r}\Bigl(\sum_{b=1}^{s} X_{a,b}\Bigr)_{ik}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\bigr)\\
&= \sum_{a=1}^{r}\sum_{b=1}^{s} (X_{a,b})_{ik}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\text{ applied to each }a\text{ simultaneously}\bigr)\\
&= \sum_{b=1}^{s}\sum_{a=1}^{r} (X_{a,b})_{ik}
&&\bigl(\because\ \mathbb{C}\ \text{: interchange of the order of finite sums by associativity and commutativity of addition; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \sum_{b=1}^{s}\Bigl(\sum_{a=1}^{r} X_{a,b}\Bigr)_{ik}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\text{ from right to left, applied to each }b\text{ simultaneously}\bigr)\\
&= \Bigl(\sum_{b=1}^{s}\sum_{a=1}^{r} X_{a,b}\Bigr)_{ik}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\text{ from right to left}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（全証明の SageMath 検算 recover_Z_Y_from_check_Z_Y）: 原文（Typst）に対応ブロックは無い。recover_Z_Y_from_check_Z_Y の証明が行列の二重和の順序を「有限和の順序交換」と名前だけで入れ替えていたので、その段を引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_finite_sum_of_matrices_with_single_nonzero_term",
    kind: "claim",
    title: { text: "A finite sum of matrices in which all terms but one are zero matrices equals that one term" },
    labels: ["finite_sum_of_matrices_with_single_nonzero_term"],
    lean: ["Ising2D.finite_sum_of_matrices_with_single_nonzero_term", "Ising2D.finite_sum_of_matrices_with_single_nonzero_term_apply"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, r \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`X_1,\dots,X_r \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`q \in \{1,\dots,r\}`),
        ". Assume that ",
        math(String.raw`X_a = O`),
        " (the zero matrix of ",
        ref("def_zero_matrix"),
        ") for all ",
        math(String.raw`a \in \{1,\dots,r\}`),
        " with ",
        math(String.raw`a \neq q`),
        ". Finite sums of matrices are those of ",
        ref("def_finite_sum_of_matrices"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{a=1}^{r} X_a = X_q`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ". If ",
        math(String.raw`a \neq q`),
        ", then ",
        math(String.raw`(X_a)_{ik} = O_{ik} = 0_{\mathbb C}`),
        " (",
        ref("def_zero_matrix"),
        "), so",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{a=1}^{r} X_a\Bigr)_{ik}
&= \sum_{a=1}^{r} (X_a)_{ik}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\bigr)\\
&= (X_q)_{ik}
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (m \to r,\ z_a \to (X_a)_{ik},\ n \to q)\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（全証明の SageMath 検算 recover_Z_Y_from_check_Z_Y）: 原文（Typst）に対応ブロックは無い。recover_Z_Y_from_check_Z_Y の証明が行列の有限和で「k = j の項だけが残る」と名前だけで述べていたので、その段を引けるよう、複素数の finite_sum_with_single_nonzero_term の行列版を足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_scalar_multiple_is_associative",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Applying scalar multiplication in succession equals scalar multiplication by the product" },
    labels: ["scalar_multiple_is_associative"],
    lean: ["Ising2D.scalar_multiple_is_associative", "Ising2D.scalar_multiple_is_associative_apply", "Ising2D.scalar_multiple_is_associative_tensorPow", "Ising2D.scalar_multiple_is_associative_confVec"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`a, b \in \mathbb{C}`),
        ", and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". Scalar multiples are those of ",
        ref("def_matrix_scalar_multiple"),
        ". Then",
      ]),
      displayMath(String.raw`a(bA) = (ab)A`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`j \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(a(bA)\bigr)_{ij}
&= a\,(bA)_{ij}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)\\
&= a\,(b\,A_{ij})
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)\\
&= (ab)\,A_{ij}
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication, }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl((ab)A\bigr)_{ij}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。スカラー倍を続けて施すことが積のスカラー倍に等しいことは本文全体で根拠として使われていたが、述べるブロックが無かった。" +
          "可逆元の定義（def_invertible_elements_of_R）の検算のレビューで欠けが見つかり、成分計算の鎖で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_scalar_multiple_by_one",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Multiplying a matrix by 1 does not change it" },
    labels: ["scalar_multiple_by_one"],
    lean: ["Ising2D.matrix_one_smul", "Ising2D.matrix_one_smul_apply", "Ising2D.one_smul_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". Scalar multiples are those of ",
        ref("def_matrix_scalar_multiple"),
        ", and ",
        math(String.raw`1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(1)`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ". Then",
      ]),
      displayMath(String.raw`1_{\mathbb{C}}\,A = A`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`j \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(1_{\mathbb{C}}\,A\bigr)_{ij}
&= 1_{\mathbb{C}}\,A_{ij}
&&\bigl(\because\ \text{definition of the scalar multiple }\blkref{def_matrix_scalar_multiple}\bigr)\\
&= A_{ij}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity of}\ \mathbb{C}\ \text{by }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。1 倍しても行列が変わらないことは本文全体で根拠として使われていたが、述べるブロックが無かった。" +
          "可逆元の定義（def_invertible_elements_of_R）の検算のレビューで欠けが見つかり、成分計算の鎖で示した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_matrix_equals_negation_if_sum_is_zero",
    kind: "claim",
    title: { text: "If the sum is the zero matrix, one is the negation of the other" },
    labels: ["matrix_equals_negation_if_sum_is_zero"],
    lean: ["Ising2D.matrix_eq_neg_of_add_eq_zero", "Ising2D.matrix_sub_neg_eq_zero_of_add_eq_zero", "Ising2D.eq_neg_of_add_eq_zero_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, p \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`X, Y \in \mathrm{Mat}(m,p,\mathbb{C})`),
        " satisfy ",
        math(String.raw`X + Y = O`),
        ". Sums are those of ",
        ref("def_matrix_sum"),
        ", negation is that of ",
        ref("def_matrix_negation"),
        ", and ",
        math(String.raw`O`),
        " is that of ",
        ref("def_zero_matrix"),
        ". Then",
      ]),
      displayMath(String.raw`X = -Y`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
X - (-Y)
&= X + \bigl(-(-Y)\bigr)
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (A \to X,\ B \to -Y)\bigr)\\
&= X + Y
&&(\because\ \blkref{matrix_double_negation})\\
&= O
&&(\because\ \text{assumption}\ X + Y = O)
\end{aligned}`),
      paragraph([
        "holds, so by ",
        ref("matrix_difference_zero_iff_equal"),
        " with ",
        math(String.raw`A \to X`),
        " and ",
        math(String.raw`B \to -Y`),
        " we obtain ",
        math(String.raw`X = -Y`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。tensor_anticommutation_from_single_site の結論 XY + YX = O から XY = -(YX) を引くために足した。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_matrix_commutator",
    kind: "definition",
    title: { text: "Commutator of matrices" },
    labels: ["def_matrix_commutator"],
    lean: ["Ising2D.matrixCommutatorComplex", "Ising2D.matrixCommutatorComplex_def"],
    statement: [
      paragraph([
        "Let ", math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ", math(String.raw`P,Q \in \mathrm{Mat}(n,\mathbb{C})`), ".",
      ]),
      displayMath(String.raw`[P,Q] := PQ-QP \in \mathrm{Mat}(n,\mathbb{C})`),
      paragraph(["We define the commutator by this formula, using the product of ", ref("mat_mult"), " and the difference of ", ref("def_matrix_difference"), "."]),
    ],
  },
  {
    id: "linear_space_general_definition_matrix_anticommutator",
    kind: "definition",
    title: { text: "Anticommutator of matrices" },
    labels: ["def_matrix_anticommutator"],
    lean: ["Ising2D.matAcomm", "Ising2D.matAnticomm"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`X, W \in \mathrm{Mat}(n,\mathbb{C})`),
        ", we define the anticommutator ",
        math(String.raw`[X, W]_+ \in \mathrm{Mat}(n,\mathbb{C})`),
        " by",
      ]),
      displayMath(String.raw`[X, W]_+ := XW + WX`),
      paragraph([
        "The product is that of ",
        ref("mat_mult"),
        " and the sum is that of ",
        ref("def_matrix_sum"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_number_operator_idempotent の (1)(2) が「反交換子の定義」を定義のブロックを置かずに根拠にしていたので足した。Lean は Ising2D.matAnticomm（DefinitionMatrixAnticommutator.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_anticommutator_of_finite_sums_of_scalar_multiples",
    kind: "claim",
    title: { text: "The anticommutator of two finite sums of scalar multiples equals the double sum of the anticommutators" },
    labels: ["anticommutator_of_finite_sums_of_scalar_multiples"],
    lean: ["Ising2D.matAcomm_sum_smul"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n, r, s \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`a_1,\dots,a_r,\ b_1,\dots,b_s \in \mathbb{C}`),
        ", and ",
        math(String.raw`X_1,\dots,X_r,\ W_1,\dots,W_s \in \mathrm{Mat}(n,\mathbb{C})`),
        ". Anticommutators are those of ",
        ref("def_matrix_anticommutator"),
        ", finite sums of matrices are those of ",
        ref("def_finite_sum_of_matrices"),
        ", and scalar multiples are those of ",
        ref("def_matrix_scalar_multiple"),
        ". Double sums are defined from the inside: ",
        math(String.raw`\sum_{j=1}^{r}\sum_{k=1}^{s} B_{jk} := \sum_{j=1}^{r}\Bigl(\sum_{k=1}^{s} B_{jk}\Bigr)`),
        ". Then",
      ]),
      displayMath(String.raw`\Bigl[\sum_{j=1}^{r} a_jX_j,\ \sum_{k=1}^{s} b_kW_k\Bigr]_+
= \sum_{j=1}^{r}\sum_{k=1}^{s} (a_jb_k)\,[X_j, W_k]_+`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`p, q \in \{1,\dots,n\}`),
        ". Set ",
        math(String.raw`S := \sum_{j=1}^{r} a_jX_j`),
        " and ",
        math(String.raw`T := \sum_{k=1}^{s} b_kW_k`),
        ". Double sums of complex numbers are also defined from the inside.",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl([S, T]_+\bigr)_{pq}
&= (ST + TS)_{pq}
&&\bigl(\because\ \blkref{def_matrix_anticommutator}\bigr)\\
&= (ST)_{pq} + (TS)_{pq}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)\\
&= \sum_{l=1}^{n} S_{pl}\,T_{lq} + \sum_{l=1}^{n} T_{pl}\,S_{lq}
&&\bigl(\because\ \blkref{mat_mult}\text{ applied at 2 places simultaneously}\bigr)\\
&= \sum_{l=1}^{n} \Bigl(\sum_{j=1}^{r} (a_jX_j)_{pl}\Bigr)\Bigl(\sum_{k=1}^{s} (b_kW_k)_{lq}\Bigr)
 + \sum_{l=1}^{n} \Bigl(\sum_{k=1}^{s} (b_kW_k)_{pl}\Bigr)\Bigl(\sum_{j=1}^{r} (a_jX_j)_{lq}\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\text{ applied at 4 places simultaneously}\bigr)\\
&= \sum_{l=1}^{n} \Bigl(\sum_{j=1}^{r} a_j(X_j)_{pl}\Bigr)\Bigl(\sum_{k=1}^{s} b_k(W_k)_{lq}\Bigr)
 + \sum_{l=1}^{n} \Bigl(\sum_{k=1}^{s} b_k(W_k)_{pl}\Bigr)\Bigl(\sum_{j=1}^{r} a_j(X_j)_{lq}\Bigr)
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\text{ applied to all terms simultaneously}\bigr)\\
&= \sum_{l=1}^{n} \Bigl(\sum_{j=1}^{r} a_j(X_j)_{pl}\Bigr)\Bigl(\sum_{k=1}^{s} b_k(W_k)_{lq}\Bigr)
 + \sum_{l=1}^{n} \Bigl(\sum_{j=1}^{r} a_j(X_j)_{lq}\Bigr)\Bigl(\sum_{k=1}^{s} b_k(W_k)_{pl}\Bigr)
&&\bigl(\because\ \mathbb{C}\text{: commutativity of multiplication applied to each }l\text{ in the second term simultaneously; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \sum_{l=1}^{n}\sum_{j=1}^{r} \bigl(a_j(X_j)_{pl}\bigr)\Bigl(\sum_{k=1}^{s} b_k(W_k)_{lq}\Bigr)
 + \sum_{l=1}^{n}\sum_{j=1}^{r} \bigl(a_j(X_j)_{lq}\bigr)\Bigl(\sum_{k=1}^{s} b_k(W_k)_{pl}\Bigr)
&&\bigl(\because\ \mathbb{C}\text{: distributivity for finite sums }\bigl(\textstyle\sum_j x_j\bigr)y=\sum_j x_jy\text{ applied to all }l\text{ simultaneously}\bigr)\\
&= \sum_{l=1}^{n}\sum_{j=1}^{r}\sum_{k=1}^{s} \bigl(a_j(X_j)_{pl}\bigr)\bigl(b_k(W_k)_{lq}\bigr)
 + \sum_{l=1}^{n}\sum_{j=1}^{r}\sum_{k=1}^{s} \bigl(a_j(X_j)_{lq}\bigr)\bigl(b_k(W_k)_{pl}\bigr)
&&\bigl(\because\ \mathbb{C}\text{: distributivity for finite sums }x\textstyle\sum_k y_k=\sum_k xy_k\text{ applied to all }(l,j)\text{ simultaneously}\bigr)\\
&= \sum_{l=1}^{n}\sum_{j=1}^{r}\sum_{k=1}^{s} (a_jb_k)\bigl((X_j)_{pl}(W_k)_{lq}\bigr)
 + \sum_{l=1}^{n}\sum_{j=1}^{r}\sum_{k=1}^{s} (a_jb_k)\bigl((W_k)_{pl}(X_j)_{lq}\bigr)
&&\bigl(\because\ \mathbb{C}\text{: associativity and commutativity of multiplication applied to all terms simultaneously; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \sum_{j=1}^{r}\sum_{l=1}^{n}\sum_{k=1}^{s} (a_jb_k)\bigl((X_j)_{pl}(W_k)_{lq}\bigr)
 + \sum_{j=1}^{r}\sum_{l=1}^{n}\sum_{k=1}^{s} (a_jb_k)\bigl((W_k)_{pl}(X_j)_{lq}\bigr)
&&\bigl(\because\ \mathbb{C}\text{: interchange of the order of finite sums (}l\text{ and }j\text{) applied at 2 places simultaneously}\bigr)\\
&= \sum_{j=1}^{r}\sum_{k=1}^{s}\sum_{l=1}^{n} (a_jb_k)\bigl((X_j)_{pl}(W_k)_{lq}\bigr)
 + \sum_{j=1}^{r}\sum_{k=1}^{s}\sum_{l=1}^{n} (a_jb_k)\bigl((W_k)_{pl}(X_j)_{lq}\bigr)
&&\bigl(\because\ \mathbb{C}\text{: interchange of the order of finite sums (}l\text{ and }k\text{) applied at the 2 places for each }j\text{ simultaneously}\bigr)\\
&= \sum_{j=1}^{r}\Bigl(\sum_{k=1}^{s}\sum_{l=1}^{n} (a_jb_k)\bigl((X_j)_{pl}(W_k)_{lq}\bigr)
 + \sum_{k=1}^{s}\sum_{l=1}^{n} (a_jb_k)\bigl((W_k)_{pl}(X_j)_{lq}\bigr)\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_complex_sums}\text{ from right to left (the outer }j\text{)}\bigr)\\
&= \sum_{j=1}^{r}\sum_{k=1}^{s}\Bigl(\sum_{l=1}^{n} (a_jb_k)\bigl((X_j)_{pl}(W_k)_{lq}\bigr)
 + \sum_{l=1}^{n} (a_jb_k)\bigl((W_k)_{pl}(X_j)_{lq}\bigr)\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_complex_sums}\text{ from right to left, applied for each }j\text{ to the inner }k\text{ simultaneously}\bigr)\\
&= \sum_{j=1}^{r}\sum_{k=1}^{s}\Bigl((a_jb_k)\sum_{l=1}^{n} (X_j)_{pl}(W_k)_{lq}
 + (a_jb_k)\sum_{l=1}^{n} (W_k)_{pl}(X_j)_{lq}\Bigr)
&&\bigl(\because\ \mathbb{C}\text{: distributivity for finite sums }\textstyle\sum_l cx_l=c\sum_l x_l\text{ applied at the 2 places for all }(j,k)\text{ simultaneously}\bigr)\\
&= \sum_{j=1}^{r}\sum_{k=1}^{s}(a_jb_k)\Bigl(\sum_{l=1}^{n} (X_j)_{pl}(W_k)_{lq}
 + \sum_{l=1}^{n} (W_k)_{pl}(X_j)_{lq}\Bigr)
&&\bigl(\because\ \mathbb{C}\text{: distributivity }ca+cb=c(a+b)\text{; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \sum_{j=1}^{r}\sum_{k=1}^{s}(a_jb_k)\bigl((X_jW_k)_{pq} + (W_kX_j)_{pq}\bigr)
&&\bigl(\because\ \blkref{mat_mult}\text{ applied to all terms simultaneously}\bigr)\\
&= \sum_{j=1}^{r}\sum_{k=1}^{s}(a_jb_k)\,(X_jW_k + W_kX_j)_{pq}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)\\
&= \sum_{j=1}^{r}\sum_{k=1}^{s}(a_jb_k)\,\bigl([X_j, W_k]_+\bigr)_{pq}
&&\bigl(\because\ \blkref{def_matrix_anticommutator}\bigr)\\
&= \sum_{j=1}^{r}\sum_{k=1}^{s}\bigl((a_jb_k)[X_j, W_k]_+\bigr)_{pq}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\bigr)\\
&= \sum_{j=1}^{r}\Bigl(\sum_{k=1}^{s}(a_jb_k)[X_j, W_k]_+\Bigr)_{pq}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\text{ applied to each }j\text{ simultaneously}\bigr)\\
&= \Bigl(\sum_{j=1}^{r}\sum_{k=1}^{s}(a_jb_k)[X_j, W_k]_+\Bigr)_{pq}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（全証明の SageMath 検算 anticommutator_of_check_Z_Y）: 原文（Typst）に対応ブロックは無い。anticommutator_of_check_Z_Y の証明が「反交換子の ℂ 双線型性」と名前だけで根拠にしていた二重和への展開を、引けるよう足した。Lean は Ising2D.acomm_sum_smul（ClaimCommutatorViaAnticommutators.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_zero_matrix_is_left_zero_of_mat_mult",
    kind: "claim",
    title: { text: "Multiplying by the zero matrix from the left gives the zero matrix" },
    labels: ["zero_matrix_is_left_zero_of_mat_mult"],
    lean: ["Ising2D.zero_matrix_mul", "Ising2D.zero_matrix_mul_apply", "Ising2D.zero_matrix_mul_tensorPow", "Ising2D.zero_matrix_mulVec"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`B \in \mathrm{Mat}(n,p,\mathbb{C})`),
        ". ",
        math(String.raw`O_{m,n} \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " and ",
        math(String.raw`O_{m,p} \in \mathrm{Mat}(m,p,\mathbb{C})`),
        " are the zero matrices of ",
        ref("def_zero_matrix"),
        ", and products are those of ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`O_{m,n}\,B = O_{m,p}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(O_{m,n}\,B\bigr)_{ik}
&= \sum_{j=1}^{n} \bigl(O_{m,n}\bigr)_{ij}\,B_{jk}
&&\bigl(\because\ \blkref{mat_mult}\bigr)\\
&= \sum_{j=1}^{n} 0_{\mathbb{C}}\,B_{jk}
&&\bigl(\because\ \blkref{def_zero_matrix}\ \text{applied to each term}\bigr)\\
&= \sum_{j=1}^{n} 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ (z \to B_{jk})\ \text{applied to each term}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{finite_sum_of_complex_zeros}\ (m \to n)\bigr)\\
&= \bigl(O_{m,p}\bigr)_{ik}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_number_operator_idempotent (3) の末尾が「零元との積」を名前だけで根拠にしていたので足した。Lean は具体版 Ising2D.zero_matrix_mul（ClaimZeroMatrixProductAndSumEquations.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_zero_matrix_is_right_zero_of_mat_mult",
    kind: "claim",
    title: { text: "Multiplying by the zero matrix from the right gives the zero matrix" },
    labels: ["zero_matrix_is_right_zero_of_mat_mult"],
    lean: ["Ising2D.matrix_mul_zero_matrix", "Ising2D.matrix_mul_zero_matrix_apply", "Ising2D.zero_matrix_is_right_zero_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". ",
        math(String.raw`O_{n,p} \in \mathrm{Mat}(n,p,\mathbb{C})`),
        " and ",
        math(String.raw`O_{m,p} \in \mathrm{Mat}(m,p,\mathbb{C})`),
        " are the zero matrices of ",
        ref("def_zero_matrix"),
        ", and products are those of ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`A\,O_{n,p} = O_{m,p}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(A\,O_{n,p}\bigr)_{ik}
&= \sum_{j=1}^{n} A_{ij}\,\bigl(O_{n,p}\bigr)_{jk}
&&\bigl(\because\ \blkref{mat_mult}\bigr)\\
&= \sum_{j=1}^{n} A_{ij}\,0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\ \text{applied to each term}\bigr)\\
&= \sum_{j=1}^{n} 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to A_{ij})\ \text{applied to each term}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{finite_sum_of_complex_zeros}\ (m \to n)\bigr)\\
&= \bigl(O_{m,p}\bigr)_{ik}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の Step 1 の最後の行が「零行列は行列積の零元」を名前だけで根拠にしていたので足した。Lean は具体版 Ising2D.matrix_mul_zero_matrix（ClaimZeroMatrixIsRightZeroOfMatMult.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_finite_product_of_matrices",
    kind: "definition",
    title: { text: "Finite product of matrices" },
    labels: ["def_finite_product_of_matrices"],
    lean: ["Ising2D.finiteMatrixProduct", "Ising2D.finiteMatrixProduct_zero", "Ising2D.finiteMatrixProduct_succ"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`n, r \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A_1,\dots,A_r \in \mathrm{Mat}(n,\mathbb{C})`),
        " (notation of ",
        ref("mat_mult"),
        "), we define the finite product ",
        math(String.raw`\prod_{j=1}^{r} A_j \in \mathrm{Mat}(n,\mathbb{C})`),
        " by induction on ",
        math(String.raw`r`),
        " as",
      ]),
      displayMath(String.raw`\prod_{j=1}^{1} A_j := A_1,
\qquad
\prod_{j=1}^{r+1} A_j := \Bigl(\prod_{j=1}^{r} A_j\Bigr)\, A_{r+1}`),
      paragraph([
        "(multiplying in order from the left). The product is the matrix product of ",
        ref("mat_mult"),
        " (with ",
        math(String.raw`m, n, p \to n`),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の Q̌_ε をはじめ本文が行列の有限積を使っていたが、定めるブロックが無かった。" +
          "複素数の有限積（def_finite_product_of_complex_numbers）・行列の有限和（def_finite_sum_of_matrices）と同じ形で定めた。Lean は Ising2D.finiteMatrixProduct（DefinitionFiniteProductOfMatrices.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_finite_product_of_identity_matrices",
    kind: "claim",
    title: { text: "A finite product of identity matrices is the identity matrix" },
    labels: ["finite_product_of_identity_matrices"],
    lean: ["Ising2D.finite_product_of_identity_matrices", "Ising2D.tensorPow_finite_product_of_identity_matrices"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`n, r \in \mathbb{Z}_{\geq 1}`),
        ",",
      ]),
      displayMath(String.raw`\prod_{j=1}^{r} I_{\mathrm{Mat}(n,\mathbb{C})} = I_{\mathrm{Mat}(n,\mathbb{C})}`),
      paragraph([
        "holds. The finite product is that of ",
        ref("def_finite_product_of_matrices"),
        " (with ",
        math(String.raw`A_1 = \dots = A_r = I_{\mathrm{Mat}(n,\mathbb{C})}`),
        "), and the identity matrix is that of ",
        ref("def_identity_matrix"),
        ".",
      ]),
    ],
    proof: [
      paragraph(["We prove this by induction on ", math(String.raw`r`), ". For ", math(String.raw`r = 1`), ","]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} I_{\mathrm{Mat}(n,\mathbb{C})}
&= I_{\mathrm{Mat}(n,\mathbb{C})}
&&(\because\ \blkref{def_finite_product_of_matrices})
\end{aligned}`),
      paragraph(["Assume that it holds for ", math(String.raw`r`), "; then"]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{r+1} I_{\mathrm{Mat}(n,\mathbb{C})}
&= \Bigl(\prod_{j=1}^{r} I_{\mathrm{Mat}(n,\mathbb{C})}\Bigr)\, I_{\mathrm{Mat}(n,\mathbb{C})}
&&(\because\ \blkref{def_finite_product_of_matrices})\\
&= I_{\mathrm{Mat}(n,\mathbb{C})}\, I_{\mathrm{Mat}(n,\mathbb{C})}
&&(\because\ \text{induction hypothesis})\\
&= I_{\mathrm{Mat}(n,\mathbb{C})}
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to n,\ A \to I_{\mathrm{Mat}(n,\mathbb{C})})\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の Step 2 の最後の行が「単位行列の有限積は単位行列」を名前だけで根拠にしていたので足した。Lean は具体版 Ising2D.finite_product_of_identity_matrices（DefinitionFiniteProductOfMatrices.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_sum_over_binary_words",
    kind: "definition",
    title: { tex: String.raw`\{0,1\}^{r}\ \text{: sum of matrices over it}` },
    labels: ["def_sum_over_binary_words"],
    lean: ["Ising2D.binaryWordMatrixSum", "Ising2D.binaryWordMatrixSum_zero", "Ising2D.binaryWordMatrixSum_succ", "Ising2D.binaryWordMatrixSum_tensorPow", "Ising2D.binaryWordMatrixSum_zero_tensorPow", "Ising2D.binaryWordMatrixSum_succ_tensorPow"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`\{0,1\} \subset \mathbb{Z}`),
        ", let ",
        math(String.raw`\{0,1\}^{r}`),
        " be the set of all maps ",
        math(String.raw`\epsilon : \{1,\dots,r\} \to \{0,1\}`),
        ", and write ",
        math(String.raw`\epsilon`),
        " as ",
        math(String.raw`(\epsilon_1,\dots,\epsilon_r)`),
        " (",
        math(String.raw`\epsilon_j := \epsilon(j)`),
        "). For ",
        math(String.raw`\epsilon' \in \{0,1\}^{r}`),
        " and ",
        math(String.raw`e \in \{0,1\}`),
        ", we define ",
        math(String.raw`(\epsilon', e) \in \{0,1\}^{r+1}`),
        " by",
      ]),
      displayMath(String.raw`(\epsilon', e)_j := \epsilon'_j \quad (j \in \{1,\dots,r\}),
\qquad
(\epsilon', e)_{r+1} := e`),
      paragraph([
        "The elements of ",
        math(String.raw`\{0,1\}^{1}`),
        " are the two elements ",
        math(String.raw`(1)`),
        " (",
        math(String.raw`(1)_1 = 1`),
        ") and ",
        math(String.raw`(0)`),
        " (",
        math(String.raw`(0)_1 = 0`),
        ").",
      ]),
      paragraph([
        "For ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`B_\epsilon \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (notation of ",
        ref("mat_mult"),
        ") indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ", we define the sum ",
        math(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} B_\epsilon \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " by induction on ",
        math(String.raw`r`),
        " as",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{1}} B_\epsilon := B_{(1)} + B_{(0)},
\qquad
\sum_{\epsilon \in \{0,1\}^{r+1}} B_\epsilon := \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(B_{(\epsilon',1)} + B_{(\epsilon',0)}\Bigr)`),
      paragraph([
        "(the sum on the right-hand side is the sum of ",
        math(String.raw`B_{(\epsilon',1)} + B_{(\epsilon',0)}`),
        " indexed by ",
        math(String.raw`\epsilon' \in \{0,1\}^{r}`),
        "). The sum ",
        math(String.raw`+`),
        " is the sum of matrices of ",
        ref("def_matrix_sum"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の (2) の Σ_{ε∈{0,1}^𝓜̌} Q̌_ε と Step 2 の「可換な有限個の因子の積の分配法則による展開」が、{0,1}^𝓜̌ の上の和の足す順序を定めずに使っていたので足した。" +
          "最後の成分で 1 を 0 より先に置くのは、展開する因子 R_μ^{(1)} + R_μ^{(0)} の並びに合わせたためである。Lean は Ising2D.binaryWordMatrixSum（DefinitionSumOverBinaryWords.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_sum_over_binary_words_of_complex_numbers",
    kind: "definition",
    title: { tex: String.raw`\{0,1\}^{r}\ \text{: sum of complex numbers over it}` },
    labels: ["def_sum_over_binary_words_of_complex_numbers"],
    lean: ["Ising2D.binaryWordComplexSum", "Ising2D.binaryWordComplexSum_zero", "Ising2D.binaryWordComplexSum_succ"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`\{0,1\}^{r}`),
        " and ",
        math(String.raw`(\epsilon', e) \in \{0,1\}^{r+1}`),
        " (",
        math(String.raw`\epsilon' \in \{0,1\}^{r}`),
        ", ",
        math(String.raw`e \in \{0,1\}`),
        ") be as in ",
        ref("def_sum_over_binary_words"),
        ". For ",
        math(String.raw`z_\epsilon \in \mathbb{C}`),
        " indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ", we define the sum ",
        math(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} z_\epsilon \in \mathbb{C}`),
        " by induction on ",
        math(String.raw`r`),
        " as",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{1}} z_\epsilon := z_{(1)} + z_{(0)},
\qquad
\sum_{\epsilon \in \{0,1\}^{r+1}} z_\epsilon := \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(z_{(\epsilon',1)} + z_{(\epsilon',0)}\Bigr)`),
      paragraph([
        "(the sum on the right-hand side is the sum of ",
        math(String.raw`z_{(\epsilon',1)} + z_{(\epsilon',0)}`),
        " indexed by ",
        math(String.raw`\epsilon' \in \{0,1\}^{r}`),
        "). The sum ",
        math(String.raw`+`),
        " is the sum of complex numbers of ",
        ref("definition_of_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03: 原文（Typst）に対応ブロックは無い。trace_of_check_Vprime の Step 1 が {0,1}^𝓜̌ で添字付けられた複素数 tr(V̌'Q̌_ε) を足していたが、def_sum_over_binary_words は行列の和しか定めないので足した。足す順序は def_sum_over_binary_words と同じ（最後の成分で 1 を 0 より先に足す）。Lean の具体版は Ising2D.binaryWordComplexSum（DefinitionSumOverBinaryWords.lean）で、TensorPow M の鎖では同じ 2 つの節を持つ必要十分版 Ising2D.NecSuf.binWordSum（α := ℂ）を使う（一致は binaryWordComplexSum_eq_binWordSum）。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_sum_over_binary_words_of_real_numbers",
    kind: "definition",
    title: { tex: String.raw`\{0,1\}^{r}\ \text{: sum of real numbers over it}` },
    labels: ["def_sum_over_binary_words_of_real_numbers"],
    lean: ["Ising2D.binaryWordRealSum", "Ising2D.binaryWordRealSum_zero", "Ising2D.binaryWordRealSum_succ"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`\{0,1\}^{r}`),
        " and ",
        math(String.raw`(\epsilon', e) \in \{0,1\}^{r+1}`),
        " (",
        math(String.raw`\epsilon' \in \{0,1\}^{r}`),
        ", ",
        math(String.raw`e \in \{0,1\}`),
        ") be as in ",
        ref("def_sum_over_binary_words"),
        ". For ",
        math(String.raw`x_\epsilon \in \mathbb{R}`),
        " indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ", we define the sum ",
        math(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} x_\epsilon \in \mathbb{R}`),
        " by induction on ",
        math(String.raw`r`),
        " as",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{1}} x_\epsilon := x_{(1)} + x_{(0)},
\qquad
\sum_{\epsilon \in \{0,1\}^{r+1}} x_\epsilon := \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(x_{(\epsilon',1)} + x_{(\epsilon',0)}\Bigr)`),
      paragraph([
        "(the sum on the right-hand side is the sum of ",
        math(String.raw`x_{(\epsilon',1)} + x_{(\epsilon',0)}`),
        " indexed by ",
        math(String.raw`\epsilon' \in \{0,1\}^{r}`),
        "). The sum ",
        math(String.raw`+`),
        " is the sum in ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03: 原文（Typst）に対応ブロックは無い。trace_of_check_Vprime の Step 2 が {0,1}^𝓜̌ で添字付けられた実数 exp(ǧ(ε)) を足していたが、本文は ℂ の和（def_sum_over_binary_words_of_complex_numbers）しか定めていなかったので足した。足す順序は def_sum_over_binary_words と同じ（最後の成分で 1 を 0 より先に足す）。Lean の具体版は Ising2D.binaryWordRealSum（DefinitionSumOverBinaryWords.lean）で、必要十分版 Ising2D.NecSuf.binWordSum（α := ℝ）との一致は binaryWordRealSum_eq_binWordSum。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_real_inclusion_preserves_sum_over_binary_words",
    kind: "claim",
    title: { tex: String.raw`\{0,1\}^{r}\ \text{: the inclusion of a sum of real numbers over it equals the sum of the inclusions}` },
    labels: ["real_inclusion_preserves_sum_over_binary_words"],
    lean: ["Ising2D.binaryWordComplexSum_ofReal"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        " and let ",
        math(String.raw`x_\epsilon \in \mathbb{R}`),
        " be indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ". ",
        math(String.raw`s_{\mathbb{C}}`),
        " (",
        math(String.raw`s \in \mathbb{R}`),
        ") is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} (x_\epsilon)_{\mathbb{C}} = \Bigl(\sum_{\epsilon \in \{0,1\}^{r}} x_\epsilon\Bigr)_{\mathbb{C}}`),
      paragraph([
        "holds. The sum on the left-hand side is that of ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        " and the sum on the right-hand side is that of ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We prove the claim by induction on ",
        math(String.raw`r`),
        " for all families of real numbers indexed by ",
        math(String.raw`\{0,1\}^{r}`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{1}} (x_\epsilon)_{\mathbb{C}}
&= (x_{(1)})_{\mathbb{C}} + (x_{(0)})_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\bigr)\\
&= \bigl(x_{(1)} + x_{(0)}\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a \to x_{(1)},\ b \to x_{(0)})\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{1}} x_\epsilon\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_real_numbers}\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`r`),
        " for all families of real numbers indexed by ",
        math(String.raw`\{0,1\}^{r}`),
        ". For ",
        math(String.raw`x_\epsilon \in \mathbb{R}`),
        " indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{r+1}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{r+1}} (x_\epsilon)_{\mathbb{C}}
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl((x_{(\epsilon',1)})_{\mathbb{C}} + (x_{(\epsilon',0)})_{\mathbb{C}}\Bigr)
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \bigl(x_{(\epsilon',1)} + x_{(\epsilon',0)}\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a \to x_{(\epsilon',1)},\ b \to x_{(\epsilon',0)})\ \text{applied to each term simultaneously}\bigr)\\
&= \Bigl(\sum_{\epsilon' \in \{0,1\}^{r}} \bigl(x_{(\epsilon',1)} + x_{(\epsilon',0)}\bigr)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{induction hypothesis}\ (x_{\epsilon'} \to x_{(\epsilon',1)} + x_{(\epsilon',0)})\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{r+1}} x_\epsilon\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_real_numbers}\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03: 原文（Typst）に対応ブロックは無い。trace_of_check_Vprime の Step 1 は ℂ の和 Σ_ε (exp(ǧ(ε)))_ℂ で終わり、Step 2 は ℝ の和 Σ_ε exp(ǧ(ε)) から始まっていて、二つをつなぐ行が無かったので足した。real_inclusion_preserves_finite_sum の {0,1}^r 版である。Lean の具体版は Ising2D.binaryWordComplexSum_ofReal（ClaimRealInclusionPreservesSumOverBinaryWords.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_real_sum_over_binary_words_distributes_in_left_factor",
    kind: "claim",
    title: { tex: String.raw`\{0,1\}^{r}\ \text{: multiplying a sum of real numbers over it from the right by a real number gives the sum of the terms multiplied by that number}` },
    labels: ["real_sum_over_binary_words_distributes_in_left_factor"],
    lean: ["Ising2D.binaryWordRealSum_mul"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`x_\epsilon \in \mathbb{R}`),
        " be indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ", and let ",
        math(String.raw`c \in \mathbb{R}`),
        ". Sums are those of ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        ", and products are those of ",
        math(String.raw`\mathbb{R}`),
        ". Then",
      ]),
      displayMath(String.raw`\Bigl(\sum_{\epsilon \in \{0,1\}^{r}} x_\epsilon\Bigr) c = \sum_{\epsilon \in \{0,1\}^{r}} x_\epsilon c`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove the claim by induction on ",
        math(String.raw`r`),
        " for all families of real numbers indexed by ",
        math(String.raw`\{0,1\}^{r}`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{\epsilon \in \{0,1\}^{1}} x_\epsilon\Bigr) c
&= \bigl(x_{(1)} + x_{(0)}\bigr) c
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_real_numbers}\bigr)\\
&= x_{(1)} c + x_{(0)} c
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (a + b)c = ac + bc\ (a \to x_{(1)},\ b \to x_{(0)})\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{1}} x_\epsilon c
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_real_numbers}\ (x_\epsilon \to x_\epsilon c)\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`r`),
        " and all families. For a family ",
        math(String.raw`x_\epsilon`),
        " indexed by ",
        math(String.raw`\{0,1\}^{r+1}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{\epsilon \in \{0,1\}^{r+1}} x_\epsilon\Bigr) c
&= \Bigl(\sum_{\epsilon' \in \{0,1\}^{r}} \bigl(x_{(\epsilon',1)} + x_{(\epsilon',0)}\bigr)\Bigr) c
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_real_numbers}\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \bigl(x_{(\epsilon',1)} + x_{(\epsilon',0)}\bigr) c
&&\bigl(\because\ \text{induction hypothesis}\ (x_{\epsilon'} \to x_{(\epsilon',1)} + x_{(\epsilon',0)})\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \bigl(x_{(\epsilon',1)} c + x_{(\epsilon',0)} c\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (a + b)c = ac + bc\ (a \to x_{(\epsilon',1)},\ b \to x_{(\epsilon',0)})\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{r+1}} x_\epsilon c
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_real_numbers}\ (x_\epsilon \to x_\epsilon c)\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: 原文（Typst）に対応ブロックは無い。expansion_of_finite_product_of_two_term_sums_of_real_numbers の帰納法の段が使うので足した。sum_over_binary_words_distributes_in_left_factor（行列）と同じ帰納法で、項と掛ける数を実数にしたもの。Lean は具体版 Ising2D.binaryWordRealSum_mul（ClaimExpansionOfFiniteProductOfTwoTermSumsOfRealNumbers.lean）。数値検証: sagemath/check/real_sum_over_binary_words_distributes_in_left_factor/。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_expansion_of_finite_product_of_two_term_sums_of_real_numbers",
    kind: "claim",
    title: { text: "Expansion of a finite product of two-term sums of real numbers" },
    labels: ["expansion_of_finite_product_of_two_term_sums_of_real_numbers"],
    lean: ["Ising2D.expansion_of_finite_product_of_two_term_sums_of_real"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`a_j^{(e)} \in \mathbb{R}`),
        " be indexed by ",
        math(String.raw`j \in \{1,\dots,r\}`),
        " and ",
        math(String.raw`e \in \{0,1\}`),
        ". The finite product is that of ",
        ref("def_finite_product_of_real_numbers"),
        ", the sum over ",
        math(String.raw`\{0,1\}^{r}`),
        " is that of ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        ", and the sum ",
        math(String.raw`a_j^{(1)} + a_j^{(0)}`),
        " is the sum in ",
        math(String.raw`\mathbb{R}`),
        ". Then",
      ]),
      displayMath(String.raw`\prod_{j=1}^{r} \Bigl(a_j^{(1)} + a_j^{(0)}\Bigr) = \sum_{\epsilon \in \{0,1\}^{r}} \prod_{j=1}^{r} a_j^{(\epsilon_j)}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove the claim by induction on ",
        math(String.raw`r`),
        " for all families ",
        math(String.raw`(a_j^{(e)})`),
        " of real numbers. For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} \Bigl(a_j^{(1)} + a_j^{(0)}\Bigr)
&= a_1^{(1)} + a_1^{(0)}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ (m \to 1,\ r_j \to a_j^{(1)} + a_j^{(0)})\bigr)\\
&= a_1^{((1)_1)} + a_1^{((0)_1)}
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ \text{gives}\ (1)_1 = 1,\ (0)_1 = 0\bigr)\\
&= \prod_{j=1}^{1} a_j^{((1)_j)} + \prod_{j=1}^{1} a_j^{((0)_j)}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ (m \to 1,\ r_j \to a_j^{((1)_j)},\ r_j \to a_j^{((0)_j)})\ \text{from right to left at 2 places}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{1}} \prod_{j=1}^{1} a_j^{(\epsilon_j)}
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_real_numbers}\ (x_\epsilon \to \textstyle\prod_{j=1}^{1} a_j^{(\epsilon_j)})\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`r`),
        " and all families. For a family ",
        math(String.raw`(a_j^{(e)})`),
        " indexed by ",
        math(String.raw`j \in \{1,\dots,r+1\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{r+1} \Bigl(a_j^{(1)} + a_j^{(0)}\Bigr)
&= \Bigl(\prod_{j=1}^{r} \Bigl(a_j^{(1)} + a_j^{(0)}\Bigr)\Bigr)\Bigl(a_{r+1}^{(1)} + a_{r+1}^{(0)}\Bigr)
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ (m \to r,\ r_j \to a_j^{(1)} + a_j^{(0)})\bigr)\\
&= \Bigl(\sum_{\epsilon' \in \{0,1\}^{r}} \prod_{j=1}^{r} a_j^{(\epsilon'_j)}\Bigr)\Bigl(a_{r+1}^{(1)} + a_{r+1}^{(0)}\Bigr)
&&\bigl(\because\ \text{induction hypothesis}\ (a_j^{(e)} \to a_j^{(e)}\ (j \in \{1,\dots,r\}))\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\prod_{j=1}^{r} a_j^{(\epsilon'_j)}\Bigr)\Bigl(a_{r+1}^{(1)} + a_{r+1}^{(0)}\Bigr)
&&\bigl(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ (x_{\epsilon'} \to \textstyle\prod_{j=1}^{r} a_j^{(\epsilon'_j)},\ c \to a_{r+1}^{(1)} + a_{r+1}^{(0)})\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\Bigl(\prod_{j=1}^{r} a_j^{(\epsilon'_j)}\Bigr) a_{r+1}^{(1)} + \Bigl(\prod_{j=1}^{r} a_j^{(\epsilon'_j)}\Bigr) a_{r+1}^{(0)}\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ a(b + c) = ab + ac\ (a \to \textstyle\prod_{j=1}^{r} a_j^{(\epsilon'_j)},\ b \to a_{r+1}^{(1)},\ c \to a_{r+1}^{(0)})\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\Bigl(\prod_{j=1}^{r} a_j^{((\epsilon',1)_j)}\Bigr) a_{r+1}^{((\epsilon',1)_{r+1})} + \Bigl(\prod_{j=1}^{r} a_j^{((\epsilon',0)_j)}\Bigr) a_{r+1}^{((\epsilon',0)_{r+1})}\Bigr)
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ \text{gives}\ (\epsilon', e)_j = \epsilon'_j\ (j \leq r),\ (\epsilon', e)_{r+1} = e\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\prod_{j=1}^{r+1} a_j^{((\epsilon',1)_j)} + \prod_{j=1}^{r+1} a_j^{((\epsilon',0)_j)}\Bigr)
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ (m \to r,\ r_j \to a_j^{((\epsilon',e)_j)})\ \text{from right to left, at the 2 places in each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{r+1}} \prod_{j=1}^{r+1} a_j^{(\epsilon_j)}
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_real_numbers}\ (x_\epsilon \to \textstyle\prod_{j=1}^{r+1} a_j^{(\epsilon_j)})\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: 原文（Typst）に対応ブロックは無い。trace_of_check_Vprime の Step 2 が Σ_ε exp(ǧ(ε)) = Π_μ(exp(−γ/2) + exp(γ/2)) を「有限個の因子の積の展開」と名前だけで根拠にしていた。本文の展開の主張 expansion_of_finite_product_of_two_term_sums は行列の主張なので、因子を実数にした同じ帰納法を足した。Lean は具体版 Ising2D.expansion_of_finite_product_of_two_term_sums_of_real（ClaimExpansionOfFiniteProductOfTwoTermSumsOfRealNumbers.lean）、必要十分版は行列の場合と同じ Ising2D.NecSuf.finProdLeft_add_eq_binWordSum（R := ℝ）。数値検証: sagemath/check/expansion_of_finite_product_of_two_term_sums_of_real_numbers/。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_sum_over_binary_words_distributes_in_left_factor",
    kind: "claim",
    title: { tex: String.raw`\{0,1\}^{r}\ \text{: multiplying a sum over it from the right by a matrix gives the sum of the terms multiplied by that matrix}` },
    labels: ["sum_over_binary_words_distributes_in_left_factor"],
    lean: ["Ising2D.binaryWordMatrixSum_mul"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p, r \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`X_\epsilon \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " be indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ", and let ",
        math(String.raw`C \in \mathrm{Mat}(n,p,\mathbb{C})`),
        ". Sums are those of ",
        ref("def_sum_over_binary_words"),
        " and products are those of ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`\Bigl(\sum_{\epsilon \in \{0,1\}^{r}} X_\epsilon\Bigr) C = \sum_{\epsilon \in \{0,1\}^{r}} X_\epsilon C`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove the claim by induction on ",
        math(String.raw`r`),
        " for all families of elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        " indexed by ",
        math(String.raw`\{0,1\}^{r}`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{\epsilon \in \{0,1\}^{1}} X_\epsilon\Bigr) C
&= \bigl(X_{(1)} + X_{(0)}\bigr) C
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (B_\epsilon \to X_\epsilon)\bigr)\\
&= X_{(1)} C + X_{(0)} C
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ (A \to X_{(1)},\ B \to X_{(0)})\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{1}} X_\epsilon C
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (B_\epsilon \to X_\epsilon C)\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`r`),
        " and all families. For a family ",
        math(String.raw`X_\epsilon`),
        " indexed by ",
        math(String.raw`\{0,1\}^{r+1}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{\epsilon \in \{0,1\}^{r+1}} X_\epsilon\Bigr) C
&= \Bigl(\sum_{\epsilon' \in \{0,1\}^{r}} \bigl(X_{(\epsilon',1)} + X_{(\epsilon',0)}\bigr)\Bigr) C
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (B_\epsilon \to X_\epsilon)\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \bigl(X_{(\epsilon',1)} + X_{(\epsilon',0)}\bigr) C
&&\bigl(\because\ \text{induction hypothesis}\ (X_{\epsilon'} \to X_{(\epsilon',1)} + X_{(\epsilon',0)})\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \bigl(X_{(\epsilon',1)} C + X_{(\epsilon',0)} C\bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ (A \to X_{(\epsilon',1)},\ B \to X_{(\epsilon',0)})\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{r+1}} X_\epsilon C
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (B_\epsilon \to X_\epsilon C)\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。expansion_of_finite_product_of_two_term_sums の帰納法の段が使うので足した。Lean は具体版 Ising2D.binaryWordMatrixSum_mul（DefinitionSumOverBinaryWords.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_sum_over_binary_words_distributes_in_right_factor",
    kind: "claim",
    title: { tex: String.raw`\{0,1\}^{r}\ \text{: multiplying a sum over it from the left by a matrix gives the sum of the terms multiplied by that matrix}` },
    labels: ["sum_over_binary_words_distributes_in_right_factor"],
    lean: ["Ising2D.mul_binaryWordMatrixSum", "Ising2D.mul_binaryWordMatrixSum_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p, r \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`C \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and let ",
        math(String.raw`X_\epsilon \in \mathrm{Mat}(n,p,\mathbb{C})`),
        " be indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ". Sums are those of ",
        ref("def_sum_over_binary_words"),
        " and products are those of ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`C \Bigl(\sum_{\epsilon \in \{0,1\}^{r}} X_\epsilon\Bigr) = \sum_{\epsilon \in \{0,1\}^{r}} C X_\epsilon`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove the claim by induction on ",
        math(String.raw`r`),
        " for all families of elements of ",
        math(String.raw`\mathrm{Mat}(n,p,\mathbb{C})`),
        " indexed by ",
        math(String.raw`\{0,1\}^{r}`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
C \Bigl(\sum_{\epsilon \in \{0,1\}^{1}} X_\epsilon\Bigr)
&= C \bigl(X_{(1)} + X_{(0)}\bigr)
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (m \to n,\ n \to p,\ B_\epsilon \to X_\epsilon)\bigr)\\
&= C X_{(1)} + C X_{(0)}
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (A \to C,\ B \to X_{(1)},\ C \to X_{(0)})\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{1}} C X_\epsilon
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (n \to p,\ B_\epsilon \to C X_\epsilon)\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`r`),
        " and all families. For a family ",
        math(String.raw`X_\epsilon`),
        " indexed by ",
        math(String.raw`\{0,1\}^{r+1}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
C \Bigl(\sum_{\epsilon \in \{0,1\}^{r+1}} X_\epsilon\Bigr)
&= C \Bigl(\sum_{\epsilon' \in \{0,1\}^{r}} \bigl(X_{(\epsilon',1)} + X_{(\epsilon',0)}\bigr)\Bigr)
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (m \to n,\ n \to p,\ B_\epsilon \to X_\epsilon)\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} C \bigl(X_{(\epsilon',1)} + X_{(\epsilon',0)}\bigr)
&&\bigl(\because\ \text{induction hypothesis}\ (X_{\epsilon'} \to X_{(\epsilon',1)} + X_{(\epsilon',0)})\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \bigl(C X_{(\epsilon',1)} + C X_{(\epsilon',0)}\bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (A \to C,\ B \to X_{(\epsilon',1)},\ C \to X_{(\epsilon',0)})\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{r+1}} C X_\epsilon
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (n \to p,\ B_\epsilon \to C X_\epsilon)\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の Step 5 の Q̌_{ε'}(Σ_ε y_ε) = Σ_ε Q̌_{ε'}y_ε が「行列の作用の分配法則」を名前だけで根拠にしていたので足した。" +
          "sum_over_binary_words_distributes_in_left_factor と同じ帰納法で、分配を右の因子の側にしたもの。Lean は具体版 Ising2D.mul_binaryWordMatrixSum（DefinitionSumOverBinaryWords.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_sum_over_binary_words_entrywise",
    kind: "claim",
    title: { tex: String.raw`\{0,1\}^{r}\ \text{: an entry of a sum of matrices over it equals the sum of the entries}` },
    labels: ["sum_over_binary_words_entrywise"],
    lean: ["Ising2D.binaryWordMatrixSum_apply"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, r \in \mathbb{Z}_{\geq 1}`),
        " and let ",
        math(String.raw`X_\epsilon \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " be indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ". The sum of matrices is that of ",
        ref("def_sum_over_binary_words"),
        ", and the sum of complex numbers on the right-hand side is that of ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        ". Then, for ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\Bigl(\sum_{\epsilon \in \{0,1\}^{r}} X_\epsilon\Bigr)_{ik} = \sum_{\epsilon \in \{0,1\}^{r}} (X_\epsilon)_{ik}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove the claim by induction on ",
        math(String.raw`r`),
        " for all families of elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        " indexed by ",
        math(String.raw`\{0,1\}^{r}`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{\epsilon \in \{0,1\}^{1}} X_\epsilon\Bigr)_{ik}
&= \bigl(X_{(1)} + X_{(0)}\bigr)_{ik}
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (B_\epsilon \to X_\epsilon)\bigr)\\
&= (X_{(1)})_{ik} + (X_{(0)})_{ik}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{1}} (X_\epsilon)_{ik}
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ (z_\epsilon \to (X_\epsilon)_{ik})\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`r`),
        " and all families. For a family ",
        math(String.raw`X_\epsilon`),
        " indexed by ",
        math(String.raw`\{0,1\}^{r+1}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{\epsilon \in \{0,1\}^{r+1}} X_\epsilon\Bigr)_{ik}
&= \Bigl(\sum_{\epsilon' \in \{0,1\}^{r}} \bigl(X_{(\epsilon',1)} + X_{(\epsilon',0)}\bigr)\Bigr)_{ik}
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (B_\epsilon \to X_\epsilon)\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \bigl(X_{(\epsilon',1)} + X_{(\epsilon',0)}\bigr)_{ik}
&&\bigl(\because\ \text{induction hypothesis}\ (X_{\epsilon'} \to X_{(\epsilon',1)} + X_{(\epsilon',0)})\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \bigl((X_{(\epsilon',1)})_{ik} + (X_{(\epsilon',0)})_{ik}\bigr)
&&\bigl(\because\ \blkref{def_matrix_sum}\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{r+1}} (X_\epsilon)_{ik}
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ (z_\epsilon \to (X_\epsilon)_{ik})\ \text{from right to left}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05: 原文（Typst）に対応ブロックは無い。c_plus_equals_Lambda_half_integer の証明の Step 1 が、u = Σ_ε w_ε と V^{(+)}u = Σ_ε (Λ̌_ε)_ℂ w_ε の第 k 成分を成分の和として読むところを、主張の無い帰納法の散文で済ませていたので足した。" +
          "{1,…,r} の上の和の finite_sum_of_matrices_entrywise に当たる。sum_over_binary_words_distributes_in_right_factor と同じ帰納法。Lean は具体版 Ising2D.binaryWordMatrixSum_apply（ClaimSumOverBinaryWordsEntrywise.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_sum_over_binary_words_with_one_nonzero_term",
    kind: "claim",
    title: { tex: String.raw`\{0,1\}^{r}\ \text{: if all terms but one of a sum over it are zero matrices, the sum equals that term}` },
    labels: ["sum_over_binary_words_with_one_nonzero_term"],
    lean: ["Ising2D.binaryWordMatrixSum_eq_of_eq_zero"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, r \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`\epsilon' \in \{0,1\}^{r}`),
        ", and let ",
        math(String.raw`B_\epsilon \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " be indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ". Assume that ",
        math(String.raw`B_\epsilon = O`),
        " for all ",
        math(String.raw`\epsilon`),
        " satisfying ",
        math(String.raw`\epsilon \neq \epsilon'`),
        ". The sum is that of ",
        ref("def_sum_over_binary_words"),
        ", and ",
        math(String.raw`O \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " is the zero matrix of ",
        ref("def_zero_matrix"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} B_\epsilon = B_{\epsilon'}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Since the elements of ",
        math(String.raw`\{0,1\}^{r}`),
        " are maps, ",
        math(String.raw`\epsilon = \epsilon'`),
        " means that ",
        math(String.raw`\epsilon_j = \epsilon'_j`),
        " for all ",
        math(String.raw`j \in \{1,\dots,r\}`),
        ", and ",
        math(String.raw`\epsilon \neq \epsilon'`),
        " means that ",
        math(String.raw`\epsilon_j \neq \epsilon'_j`),
        " for some ",
        math(String.raw`j`),
        ". We prove the claim by induction on ",
        math(String.raw`r`),
        " for all ",
        math(String.raw`\epsilon' \in \{0,1\}^{r}`),
        " and all families of elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        " satisfying the assumption.",
      ]),
      paragraph([
        "For ",
        math(String.raw`r = 1`),
        ", the elements of ",
        math(String.raw`\{0,1\}^{1}`),
        " are ",
        math(String.raw`(1)`),
        " and ",
        math(String.raw`(0)`),
        " (",
        ref("def_sum_over_binary_words"),
        "). If ",
        math(String.raw`\epsilon' = (1)`),
        ", then ",
        math(String.raw`(0)_1 = 0 \neq 1 = (1)_1`),
        ", so ",
        math(String.raw`B_{(0)} = O`),
        " by the assumption, and",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{1}} B_\epsilon
&= B_{(1)} + B_{(0)}
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\bigr)\\
&= B_{(1)} + O
&&\bigl(\because\ B_{(0)} = O\bigr)\\
&= B_{(1)}
&&\bigl(\because\ \blkref{matrix_plus_zero_matrix}\ (X \to B_{(1)})\bigr)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`\epsilon' = (0)`),
        ", then ",
        math(String.raw`(1)_1 = 1 \neq 0 = (0)_1`),
        ", so ",
        math(String.raw`B_{(1)} = O`),
        " by the assumption, and",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{1}} B_\epsilon
&= B_{(1)} + B_{(0)}
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\bigr)\\
&= O + B_{(0)}
&&\bigl(\because\ B_{(1)} = O\bigr)\\
&= B_{(0)}
&&\bigl(\because\ \blkref{zero_matrix_plus_matrix}\ (X \to B_{(0)})\bigr)
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`r`),
        ". Take ",
        math(String.raw`\epsilon' \in \{0,1\}^{r+1}`),
        " and a family ",
        math(String.raw`B_\epsilon`),
        " indexed by ",
        math(String.raw`\{0,1\}^{r+1}`),
        " satisfying the assumption. Define ",
        math(String.raw`\delta \in \{0,1\}^{r}`),
        " by ",
        math(String.raw`\delta_j := \epsilon'_j\ (j \in \{1,\dots,r\})`),
        " and set ",
        math(String.raw`e := \epsilon'_{r+1} \in \{0,1\}`),
        "; then ",
        math(String.raw`(\delta, e)_j = \delta_j = \epsilon'_j\ (j \leq r)`),
        " and ",
        math(String.raw`(\delta, e)_{r+1} = e = \epsilon'_{r+1}`),
        ", so ",
        math(String.raw`(\delta, e) = \epsilon'`),
        " (",
        math(String.raw`(\cdot,\cdot)`),
        " is that of ",
        ref("def_sum_over_binary_words"),
        "). If ",
        math(String.raw`\delta' \in \{0,1\}^{r}`),
        " satisfies ",
        math(String.raw`\delta' \neq \delta`),
        ", then ",
        math(String.raw`\delta'_j \neq \delta_j`),
        " for some ",
        math(String.raw`j \leq r`),
        ", and for either ",
        math(String.raw`e'' \in \{0,1\}`),
        " we have ",
        math(String.raw`(\delta', e'')_j = \delta'_j \neq \delta_j = \epsilon'_j`),
        ", so ",
        math(String.raw`(\delta', e'') \neq \epsilon'`),
        " and, by the assumption, ",
        math(String.raw`B_{(\delta', e'')} = O`),
        ". For all ",
        math(String.raw`\delta' \in \{0,1\}^{r}`),
        ", set ",
        math(String.raw`C_{\delta'} := B_{(\delta',1)} + B_{(\delta',0)} \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". If ",
        math(String.raw`\delta' \neq \delta`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
C_{\delta'}
&= B_{(\delta',1)} + B_{(\delta',0)}
&&\bigl(\because\ C_{\delta'}\ \text{: definition}\bigr)\\
&= O + O
&&\bigl(\because\ B_{(\delta',1)} = O,\ B_{(\delta',0)} = O\bigr)\\
&= O
&&\bigl(\because\ \blkref{matrix_plus_zero_matrix}\ (X \to O)\bigr)
\end{aligned}`),
      paragraph([
        "holds, and the family ",
        math(String.raw`C_{\delta'}`),
        " indexed by ",
        math(String.raw`\delta' \in \{0,1\}^{r}`),
        " satisfies the premise of the induction hypothesis for ",
        math(String.raw`\epsilon' \to \delta`),
        ". Therefore",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{r+1}} B_\epsilon
&= \sum_{\delta' \in \{0,1\}^{r}} \Bigl(B_{(\delta',1)} + B_{(\delta',0)}\Bigr)
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\bigr)\\
&= \sum_{\delta' \in \{0,1\}^{r}} C_{\delta'}
&&\bigl(\because\ C_{\delta'}\ \text{: definition, applied to each term simultaneously}\bigr)\\
&= C_\delta
&&\bigl(\because\ \text{induction hypothesis}\ (\epsilon' \to \delta,\ B_\epsilon \to C_\epsilon)\bigr)\\
&= B_{(\delta,1)} + B_{(\delta,0)}
&&\bigl(\because\ C_\delta\ \text{: definition}\bigr)
\end{aligned}`),
      paragraph([
        "holds. If ",
        math(String.raw`e = 1`),
        ", then ",
        math(String.raw`(\delta,0)_{r+1} = 0 \neq 1 = \epsilon'_{r+1}`),
        ", so ",
        math(String.raw`(\delta,0) \neq \epsilon'`),
        " and, by the assumption, ",
        math(String.raw`B_{(\delta,0)} = O`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
B_{(\delta,1)} + B_{(\delta,0)}
&= B_{(\delta,1)} + O
&&\bigl(\because\ B_{(\delta,0)} = O\bigr)\\
&= B_{(\delta,1)}
&&\bigl(\because\ \blkref{matrix_plus_zero_matrix}\ (X \to B_{(\delta,1)})\bigr)\\
&= B_{\epsilon'}
&&\bigl(\because\ (\delta,1) = (\delta,e) = \epsilon'\bigr)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`e = 0`),
        ", then ",
        math(String.raw`(\delta,1)_{r+1} = 1 \neq 0 = \epsilon'_{r+1}`),
        ", so ",
        math(String.raw`(\delta,1) \neq \epsilon'`),
        " and, by the assumption, ",
        math(String.raw`B_{(\delta,1)} = O`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
B_{(\delta,1)} + B_{(\delta,0)}
&= O + B_{(\delta,0)}
&&\bigl(\because\ B_{(\delta,1)} = O\bigr)\\
&= B_{(\delta,0)}
&&\bigl(\because\ \blkref{zero_matrix_plus_matrix}\ (X \to B_{(\delta,0)})\bigr)\\
&= B_{\epsilon'}
&&\bigl(\because\ (\delta,0) = (\delta,e) = \epsilon'\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の Step 5 の直和の鎖の 1 行目 y_{ε'} = Σ_ε Q̌_{ε'}y_ε が「Step 1 の直交性と冪等性」を名前だけで根拠にしており、" +
          "ε' 以外の項が零の和がその項に等しいことを引ける主張が無かったので足した。Lean は具体版 Ising2D.binaryWordMatrixSum_eq_of_eq_zero（DefinitionSumOverBinaryWords.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_expansion_of_finite_product_of_two_term_sums",
    kind: "claim",
    title: { text: "Expansion of a finite product of two-term sums" },
    labels: ["expansion_of_finite_product_of_two_term_sums"],
    lean: ["Ising2D.expansion_of_finite_product_of_two_term_sums", "Ising2D.tensorPow_expansion_of_finite_product_of_two_term_sums"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n, r \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`A_j^{(e)} \in \mathrm{Mat}(n,\mathbb{C})`),
        " be indexed by ",
        math(String.raw`j \in \{1,\dots,r\}`),
        " and ",
        math(String.raw`e \in \{0,1\}`),
        ". The finite product is that of ",
        ref("def_finite_product_of_matrices"),
        ", the sum over ",
        math(String.raw`\{0,1\}^{r}`),
        " is that of ",
        ref("def_sum_over_binary_words"),
        ", and the sum ",
        math(String.raw`A_j^{(1)} + A_j^{(0)}`),
        " is that of ",
        ref("def_matrix_sum"),
        ". Then the equality",
      ]),
      displayMath(String.raw`\prod_{j=1}^{r} \Bigl(A_j^{(1)} + A_j^{(0)}\Bigr) = \sum_{\epsilon \in \{0,1\}^{r}} \prod_{j=1}^{r} A_j^{(\epsilon_j)}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove the claim for all families ",
        math(String.raw`(A_j^{(e)})`),
        " of elements of ",
        math(String.raw`\mathrm{Mat}(n,\mathbb{C})`),
        " by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} \Bigl(A_j^{(1)} + A_j^{(0)}\Bigr)
&= A_1^{(1)} + A_1^{(0)}
&&\bigl(\because\ \blkref{def_finite_product_of_matrices}\ (A_j \to A_j^{(1)} + A_j^{(0)})\bigr)\\
&= A_1^{((1)_1)} + A_1^{((0)_1)}
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ \text{with}\ (1)_1 = 1,\ (0)_1 = 0\bigr)\\
&= \prod_{j=1}^{1} A_j^{((1)_j)} + \prod_{j=1}^{1} A_j^{((0)_j)}
&&\bigl(\because\ \blkref{def_finite_product_of_matrices}\ (A_j \to A_j^{((1)_j)},\ A_j \to A_j^{((0)_j)})\ \text{applied at 2 places from the right-hand side to the left-hand side}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{1}} \prod_{j=1}^{1} A_j^{(\epsilon_j)}
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (B_\epsilon \to \textstyle\prod_{j=1}^{1} A_j^{(\epsilon_j)})\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`r`),
        " and all families. For a family ",
        math(String.raw`(A_j^{(e)})`),
        " indexed by ",
        math(String.raw`j \in \{1,\dots,r+1\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{r+1} \Bigl(A_j^{(1)} + A_j^{(0)}\Bigr)
&= \Bigl(\prod_{j=1}^{r} \Bigl(A_j^{(1)} + A_j^{(0)}\Bigr)\Bigr)\Bigl(A_{r+1}^{(1)} + A_{r+1}^{(0)}\Bigr)
&&\bigl(\because\ \blkref{def_finite_product_of_matrices}\ (A_j \to A_j^{(1)} + A_j^{(0)})\bigr)\\
&= \Bigl(\sum_{\epsilon' \in \{0,1\}^{r}} \prod_{j=1}^{r} A_j^{(\epsilon'_j)}\Bigr)\Bigl(A_{r+1}^{(1)} + A_{r+1}^{(0)}\Bigr)
&&\bigl(\because\ \text{induction hypothesis}\ (A_j^{(e)} \to A_j^{(e)}\ (j \in \{1,\dots,r\}))\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\prod_{j=1}^{r} A_j^{(\epsilon'_j)}\Bigr)\Bigl(A_{r+1}^{(1)} + A_{r+1}^{(0)}\Bigr)
&&\bigl(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ (m, n, p \to n,\ X_{\epsilon'} \to \textstyle\prod_{j=1}^{r} A_j^{(\epsilon'_j)},\ C \to A_{r+1}^{(1)} + A_{r+1}^{(0)})\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\Bigl(\prod_{j=1}^{r} A_j^{(\epsilon'_j)}\Bigr) A_{r+1}^{(1)} + \Bigl(\prod_{j=1}^{r} A_j^{(\epsilon'_j)}\Bigr) A_{r+1}^{(0)}\Bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (m, n, p \to n,\ A \to \textstyle\prod_{j=1}^{r} A_j^{(\epsilon'_j)},\ B \to A_{r+1}^{(1)},\ C \to A_{r+1}^{(0)})\ \text{applied simultaneously to each term}\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\Bigl(\prod_{j=1}^{r} A_j^{((\epsilon',1)_j)}\Bigr) A_{r+1}^{((\epsilon',1)_{r+1})} + \Bigl(\prod_{j=1}^{r} A_j^{((\epsilon',0)_j)}\Bigr) A_{r+1}^{((\epsilon',0)_{r+1})}\Bigr)
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ \text{with}\ (\epsilon', e)_j = \epsilon'_j\ (j \leq r),\ (\epsilon', e)_{r+1} = e\ \text{applied simultaneously to each term}\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\prod_{j=1}^{r+1} A_j^{((\epsilon',1)_j)} + \prod_{j=1}^{r+1} A_j^{((\epsilon',0)_j)}\Bigr)
&&\bigl(\because\ \blkref{def_finite_product_of_matrices}\ (A_j \to A_j^{((\epsilon',e)_j)})\ \text{from the right-hand side to the left-hand side, applied simultaneously at the 2 places in each term}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{r+1}} \prod_{j=1}^{r+1} A_j^{(\epsilon_j)}
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (B_\epsilon \to \textstyle\prod_{j=1}^{r+1} A_j^{(\epsilon_j)})\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の Step 2 が「可換な有限個の因子の積の分配法則による展開」を名前だけで根拠にしていたので足した。" +
          "積は左から掛ける（def_finite_product_of_matrices）ので、因子の可換性は要らない。Lean は具体版 Ising2D.expansion_of_finite_product_of_two_term_sums（ClaimExpansionOfFiniteProductOfTwoTermSums.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_matrix_commuting_with_each_factor_commutes_with_finite_product",
    kind: "claim",
    title: { text: "A matrix commuting with each factor commutes with the finite product" },
    labels: ["matrix_commuting_with_each_factor_commutes_with_finite_product"],
    lean: ["Ising2D.matrix_commuting_with_each_factor_commutes_with_finite_product", "Ising2D.matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n, r \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`X, A_1,\dots,A_r \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfy ",
        math(String.raw`XA_j = A_jX`),
        " for all ",
        math(String.raw`j \in \{1,\dots,r\}`),
        ". The finite product is that of ",
        ref("def_finite_product_of_matrices"),
        ", and the product is that of ",
        ref("mat_mult"),
        ". Then the equality",
      ]),
      displayMath(String.raw`X\prod_{j=1}^{r} A_j = \Bigl(\prod_{j=1}^{r} A_j\Bigr)X`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove the claim for all ",
        math(String.raw`X`),
        " and all families ",
        math(String.raw`(A_j)`),
        " satisfying the assumption, by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
X\prod_{j=1}^{1} A_j
&= XA_1
&&(\because\ \blkref{def_finite_product_of_matrices})\\
&= A_1X
&&(\because\ \text{assumption}\ XA_j = A_jX\ (j \to 1))\\
&= \Bigl(\prod_{j=1}^{1} A_j\Bigr)X
&&(\because\ \blkref{def_finite_product_of_matrices}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`r`),
        ". If ",
        math(String.raw`X, A_1,\dots,A_{r+1}`),
        " satisfy ",
        math(String.raw`XA_j = A_jX`),
        " for all ",
        math(String.raw`j \in \{1,\dots,r+1\}`),
        ", then ",
        math(String.raw`X, A_1,\dots,A_r`),
        " satisfy the premise of the induction hypothesis, so",
      ]),
      displayMath(String.raw`\begin{aligned}
X\prod_{j=1}^{r+1} A_j
&= X\Bigl(\Bigl(\prod_{j=1}^{r} A_j\Bigr)A_{r+1}\Bigr)
&&(\because\ \blkref{def_finite_product_of_matrices})\\
&= \Bigl(X\prod_{j=1}^{r} A_j\Bigr)A_{r+1}
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to n,\ A \to X,\ B \to \textstyle\prod_{j=1}^{r} A_j,\ C \to A_{r+1})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\Bigl(\prod_{j=1}^{r} A_j\Bigr)X\Bigr)A_{r+1}
&&(\because\ \text{induction hypothesis})\\
&= \Bigl(\prod_{j=1}^{r} A_j\Bigr)\bigl(XA_{r+1}\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to n,\ A \to \textstyle\prod_{j=1}^{r} A_j,\ B \to X,\ C \to A_{r+1})\bigr)\\
&= \Bigl(\prod_{j=1}^{r} A_j\Bigr)\bigl(A_{r+1}X\bigr)
&&(\because\ \text{assumption}\ XA_j = A_jX\ (j \to r+1))\\
&= \Bigl(\Bigl(\prod_{j=1}^{r} A_j\Bigr)A_{r+1}\Bigr)X
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to n,\ A \to \textstyle\prod_{j=1}^{r} A_j,\ B \to A_{r+1},\ C \to X)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\prod_{j=1}^{r+1} A_j\Bigr)X
&&(\because\ \blkref{def_finite_product_of_matrices}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の Step 3 の Q̌_εň_ν = ň_νQ̌_ε が「ň_ν と Q̌_ε の全因子の可換性」を名前だけで根拠にしていたので足した。" +
          "Lean は具体版 Ising2D.matrix_commuting_with_each_factor_commutes_with_finite_product（ClaimFiniteProductsOfCommutingMatrices.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_product_of_two_finite_products_of_matrices",
    kind: "claim",
    title: { text: "The product of two finite products is the finite product of the factorwise products" },
    labels: ["product_of_two_finite_products_of_matrices"],
    lean: ["Ising2D.product_of_two_finite_products_of_matrices", "Ising2D.product_of_two_finite_products_of_matrices_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n, r \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`A_1,\dots,A_r, B_1,\dots,B_r \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfy ",
        math(String.raw`A_iB_j = B_jA_i`),
        " for all ",
        math(String.raw`i, j \in \{1,\dots,r\}`),
        " with ",
        math(String.raw`1 \leq j < i \leq r`),
        ". The finite product is that of ",
        ref("def_finite_product_of_matrices"),
        ", and the product is that of ",
        ref("mat_mult"),
        ". Then the equality",
      ]),
      displayMath(String.raw`\Bigl(\prod_{j=1}^{r} A_j\Bigr)\Bigl(\prod_{j=1}^{r} B_j\Bigr) = \prod_{j=1}^{r} \bigl(A_jB_j\bigr)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove the claim for all families ",
        math(String.raw`(A_j), (B_j)`),
        " satisfying the assumption, by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\prod_{j=1}^{1} A_j\Bigr)\Bigl(\prod_{j=1}^{1} B_j\Bigr)
&= A_1B_1
&&(\because\ \blkref{def_finite_product_of_matrices}\ \text{applied at 2 places})\\
&= \prod_{j=1}^{1} \bigl(A_jB_j\bigr)
&&\bigl(\because\ \blkref{def_finite_product_of_matrices}\ (A_j \to A_jB_j)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`r`),
        ". If ",
        math(String.raw`A_1,\dots,A_{r+1}, B_1,\dots,B_{r+1}`),
        " satisfy ",
        math(String.raw`A_iB_j = B_jA_i`),
        " for ",
        math(String.raw`1 \leq j < i \leq r+1`),
        ", then ",
        math(String.raw`A_1,\dots,A_r, B_1,\dots,B_r`),
        " satisfy the premise of the induction hypothesis. Moreover, if ",
        math(String.raw`j \in \{1,\dots,r\}`),
        ", then ",
        math(String.raw`j < r+1`),
        ", so ",
        math(String.raw`A_{r+1}B_j = B_jA_{r+1}`),
        ", and hence ",
        math(String.raw`X := A_{r+1}`),
        " and ",
        math(String.raw`B_1,\dots,B_r`),
        " satisfy the premise of ",
        ref("matrix_commuting_with_each_factor_commutes_with_finite_product"),
        ". Therefore",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\prod_{j=1}^{r+1} A_j\Bigr)\Bigl(\prod_{j=1}^{r+1} B_j\Bigr)
&= \Bigl(\Bigl(\prod_{j=1}^{r} A_j\Bigr)A_{r+1}\Bigr)\Bigl(\Bigl(\prod_{j=1}^{r} B_j\Bigr)B_{r+1}\Bigr)
&&(\because\ \blkref{def_finite_product_of_matrices}\ \text{applied at 2 places})\\
&= \Bigl(\Bigl(\Bigl(\prod_{j=1}^{r} A_j\Bigr)A_{r+1}\Bigr)\prod_{j=1}^{r} B_j\Bigr)B_{r+1}
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to n,\ A \to (\textstyle\prod_{j=1}^{r} A_j)A_{r+1},\ B \to \textstyle\prod_{j=1}^{r} B_j,\ C \to B_{r+1})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\Bigl(\prod_{j=1}^{r} A_j\Bigr)\Bigl(A_{r+1}\prod_{j=1}^{r} B_j\Bigr)\Bigr)B_{r+1}
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to n,\ A \to \textstyle\prod_{j=1}^{r} A_j,\ B \to A_{r+1},\ C \to \textstyle\prod_{j=1}^{r} B_j)\bigr)\\
&= \Bigl(\Bigl(\prod_{j=1}^{r} A_j\Bigr)\Bigl(\Bigl(\prod_{j=1}^{r} B_j\Bigr)A_{r+1}\Bigr)\Bigr)B_{r+1}
&&\bigl(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (r \to r,\ X \to A_{r+1},\ A_j \to B_j)\bigr)\\
&= \Bigl(\Bigl(\Bigl(\prod_{j=1}^{r} A_j\Bigr)\prod_{j=1}^{r} B_j\Bigr)A_{r+1}\Bigr)B_{r+1}
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to n,\ A \to \textstyle\prod_{j=1}^{r} A_j,\ B \to \textstyle\prod_{j=1}^{r} B_j,\ C \to A_{r+1})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\Bigl(\prod_{j=1}^{r} \bigl(A_jB_j\bigr)\Bigr)A_{r+1}\Bigr)B_{r+1}
&&(\because\ \text{induction hypothesis})\\
&= \Bigl(\prod_{j=1}^{r} \bigl(A_jB_j\bigr)\Bigr)\bigl(A_{r+1}B_{r+1}\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to n,\ A \to \textstyle\prod_{j=1}^{r} (A_jB_j),\ B \to A_{r+1},\ C \to B_{r+1})\bigr)\\
&= \prod_{j=1}^{r+1} \bigl(A_jB_j\bigr)
&&\bigl(\because\ \blkref{def_finite_product_of_matrices}\ (A_j \to A_jB_j)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の Step 1 の Q̌_ε^2 の鎖が「異なる添字の因子の可換性」を名前だけで根拠にしていたので足した。" +
          "要るのは j < i の組の可換性だけで、A_i どうし・B_j どうしの可換性は使わない。Lean は具体版 Ising2D.product_of_two_finite_products_of_matrices（ClaimFiniteProductsOfCommutingMatrices.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_finite_product_of_matrices_omitting_one_index",
    kind: "definition",
    title: { text: "Finite product of matrices omitting one index" },
    labels: ["def_finite_product_of_matrices_omitting_one_index"],
    lean: ["Ising2D.finiteMatrixProductOmitting", "Ising2D.finiteMatrixProductOmitting_def", "Ising2D.finiteMatrixProductOmitting_tensorPow", "Ising2D.finiteMatrixProductOmitting_def_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`r \in \mathbb{Z}_{\geq 2}`),
        ", ",
        math(String.raw`\nu \in \{1,\dots,r\}`),
        ", and ",
        math(String.raw`A_1,\dots,A_r \in \mathrm{Mat}(n,\mathbb{C})`),
        ". We define the map ",
        math(String.raw`s_{r,\nu} : \{1,\dots,r-1\} \to \{1,\dots,r\}`),
        " by",
      ]),
      displayMath(String.raw`s_{r,\nu}(j) := \begin{cases} j & (j < \nu) \\ j + 1 & (\nu \leq j) \end{cases}`),
      paragraph([
        "(if ",
        math(String.raw`j < \nu`),
        ", then ",
        math(String.raw`j \leq r`),
        ", and if ",
        math(String.raw`\nu \leq j \leq r-1`),
        ", then ",
        math(String.raw`j+1 \leq r`),
        ", so the values lie in ",
        math(String.raw`\{1,\dots,r\}`),
        "). We then define",
      ]),
      displayMath(String.raw`\prod_{j=1,\ j\neq\nu}^{r} A_j := \prod_{j=1}^{r-1} A_{s_{r,\nu}(j)} \ \in\ \mathrm{Mat}(n,\mathbb{C})`),
      paragraph([
        "The finite product on the right-hand side is that of ",
        ref("def_finite_product_of_matrices"),
        " (",
        math(String.raw`n \to n,\ r \to r-1,\ A_j \to A_{s_{r,\nu}(j)}`),
        "), which is defined since ",
        math(String.raw`r - 1 \geq 1`),
        ". Since ",
        math(String.raw`s_{r,\nu}`),
        " lists the indices in ",
        math(String.raw`\{1,\dots,r\}`),
        " other than ",
        math(String.raw`\nu`),
        " in increasing order, the left-hand side is the product of the factors other than ",
        math(String.raw`A_\nu`),
        ", multiplied from the left in increasing order of their indices.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の Step 1・Step 3 が ∏_{μ≠ν} を、添字が {1,…,r} の形でないのに def_finite_product_of_matrices の積として使っていたので足した。" +
          "Lean は Ising2D.finiteMatrixProductOmitting（DefinitionFiniteProductOfMatricesOmittingOneIndex.lean）。s_{r,ν} は Fin.succAbove。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_moving_one_factor_of_finite_product_to_the_end",
    kind: "claim",
    title: { text: "Moving one factor of a finite product to the end" },
    labels: ["moving_one_factor_of_finite_product_to_the_end"],
    lean: ["Ising2D.moving_one_factor_of_finite_product_to_the_end", "Ising2D.moving_one_factor_of_finite_product_to_the_end_two_first", "Ising2D.moving_one_factor_of_finite_product_to_the_end_two_second", "Ising2D.moving_one_factor_of_finite_product_to_the_end_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`r \in \mathbb{Z}_{\geq 2}`),
        ", ",
        math(String.raw`\nu \in \{1,\dots,r\}`),
        ", and let ",
        math(String.raw`A_1,\dots,A_r \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfy ",
        math(String.raw`A_\nu A_j = A_j A_\nu`),
        " for all ",
        math(String.raw`j \in \{1,\dots,r\}`),
        " with ",
        math(String.raw`\nu < j \leq r`),
        ". The finite products are those of ",
        ref("def_finite_product_of_matrices"),
        " and ",
        ref("def_finite_product_of_matrices_omitting_one_index"),
        ", and the product is that of ",
        ref("mat_mult"),
        ". Then the equality",
      ]),
      displayMath(String.raw`\prod_{j=1}^{r} A_j = \Bigl(\prod_{j=1,\ j\neq\nu}^{r} A_j\Bigr)A_\nu`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove the claim for all ",
        math(String.raw`\nu \in \{1,\dots,r\}`),
        " and all families ",
        math(String.raw`(A_j)`),
        " satisfying the assumption, by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 2`),
        " and ",
        math(String.raw`\nu = 1`),
        ", we have ",
        math(String.raw`s_{2,1}(1) = 2`),
        " (the case ",
        math(String.raw`\nu \leq j`),
        " in the definition of ",
        math(String.raw`s_{2,1}`),
        "), so",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{2} A_j
&= \Bigl(\prod_{j=1}^{1} A_j\Bigr)A_2
&&(\because\ \blkref{def_finite_product_of_matrices})\\
&= A_1A_2
&&(\because\ \blkref{def_finite_product_of_matrices})\\
&= A_2A_1
&&(\because\ \text{assumption}\ A_\nu A_j = A_jA_\nu\ (\nu \to 1,\ j \to 2))\\
&= A_{s_{2,1}(1)}A_1
&&(\because\ s_{2,1}(1) = 2)\\
&= \Bigl(\prod_{j=1}^{1} A_{s_{2,1}(j)}\Bigr)A_1
&&\bigl(\because\ \blkref{def_finite_product_of_matrices}\ (r \to 1,\ A_j \to A_{s_{2,1}(j)})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\prod_{j=1,\ j\neq 1}^{2} A_j\Bigr)A_1
&&\bigl(\because\ \blkref{def_finite_product_of_matrices_omitting_one_index}\ (r \to 2,\ \nu \to 1)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "For ",
        math(String.raw`r = 2`),
        " and ",
        math(String.raw`\nu = 2`),
        ", we have ",
        math(String.raw`s_{2,2}(1) = 1`),
        " (the case ",
        math(String.raw`j < \nu`),
        " in the definition of ",
        math(String.raw`s_{2,2}`),
        "), so",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{2} A_j
&= \Bigl(\prod_{j=1}^{1} A_j\Bigr)A_2
&&(\because\ \blkref{def_finite_product_of_matrices})\\
&= A_1A_2
&&(\because\ \blkref{def_finite_product_of_matrices})\\
&= A_{s_{2,2}(1)}A_2
&&(\because\ s_{2,2}(1) = 1)\\
&= \Bigl(\prod_{j=1}^{1} A_{s_{2,2}(j)}\Bigr)A_2
&&\bigl(\because\ \blkref{def_finite_product_of_matrices}\ (r \to 1,\ A_j \to A_{s_{2,2}(j)})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\prod_{j=1,\ j\neq 2}^{2} A_j\Bigr)A_2
&&\bigl(\because\ \blkref{def_finite_product_of_matrices_omitting_one_index}\ (r \to 2,\ \nu \to 2)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`r \geq 2`),
        ", and take ",
        math(String.raw`\nu \in \{1,\dots,r+1\}`),
        " and ",
        math(String.raw`A_1,\dots,A_{r+1}`),
        " satisfying ",
        math(String.raw`A_\nu A_j = A_jA_\nu`),
        " for ",
        math(String.raw`\nu < j \leq r+1`),
        ". If ",
        math(String.raw`\nu = r+1`),
        ", then ",
        math(String.raw`j < \nu`),
        " for all ",
        math(String.raw`j \in \{1,\dots,r\}`),
        ", so ",
        math(String.raw`s_{r+1,r+1}(j) = j`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{r+1} A_j
&= \Bigl(\prod_{j=1}^{r} A_j\Bigr)A_{r+1}
&&(\because\ \blkref{def_finite_product_of_matrices})\\
&= \Bigl(\prod_{j=1}^{r} A_{s_{r+1,r+1}(j)}\Bigr)A_{r+1}
&&(\because\ s_{r+1,r+1}(j) = j\ (j \in \{1,\dots,r\}))\\
&= \Bigl(\prod_{j=1,\ j\neq r+1}^{r+1} A_j\Bigr)A_{r+1}
&&\bigl(\because\ \blkref{def_finite_product_of_matrices_omitting_one_index}\ (r \to r+1,\ \nu \to r+1)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`\nu \leq r`),
        ", then ",
        math(String.raw`\nu \in \{1,\dots,r\}`),
        " and ",
        math(String.raw`A_1,\dots,A_r`),
        " satisfy the premise of the induction hypothesis (",
        math(String.raw`A_\nu A_j = A_jA_\nu`),
        " for ",
        math(String.raw`\nu < j \leq r`),
        "). Moreover, since ",
        math(String.raw`\nu \leq r`),
        ", we have ",
        math(String.raw`s_{r+1,\nu}(r) = r+1`),
        " (the case ",
        math(String.raw`\nu \leq j`),
        "), and since ",
        math(String.raw`s_{r+1,\nu}`),
        " and ",
        math(String.raw`s_{r,\nu}`),
        " are defined by the same formula, ",
        math(String.raw`s_{r+1,\nu}(j) = s_{r,\nu}(j)`),
        " for ",
        math(String.raw`j \in \{1,\dots,r-1\}`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{r+1} A_j
&= \Bigl(\prod_{j=1}^{r} A_j\Bigr)A_{r+1}
&&(\because\ \blkref{def_finite_product_of_matrices})\\
&= \Bigl(\Bigl(\prod_{j=1,\ j\neq\nu}^{r} A_j\Bigr)A_\nu\Bigr)A_{r+1}
&&(\because\ \text{induction hypothesis}\ (\nu \to \nu,\ A_1,\dots,A_r \to A_1,\dots,A_r))\\
&= \Bigl(\prod_{j=1,\ j\neq\nu}^{r} A_j\Bigr)\bigl(A_\nu A_{r+1}\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to n,\ A \to \textstyle\prod_{j=1,\ j\neq\nu}^{r} A_j,\ B \to A_\nu,\ C \to A_{r+1})\bigr)\\
&= \Bigl(\prod_{j=1,\ j\neq\nu}^{r} A_j\Bigr)\bigl(A_{r+1}A_\nu\bigr)
&&(\because\ \text{assumption}\ A_\nu A_j = A_jA_\nu\ (j \to r+1)\text{, since }\nu \leq r < r+1)\\
&= \Bigl(\Bigl(\prod_{j=1,\ j\neq\nu}^{r} A_j\Bigr)A_{r+1}\Bigr)A_\nu
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to n,\ A \to \textstyle\prod_{j=1,\ j\neq\nu}^{r} A_j,\ B \to A_{r+1},\ C \to A_\nu)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\Bigl(\prod_{j=1}^{r-1} A_{s_{r,\nu}(j)}\Bigr)A_{r+1}\Bigr)A_\nu
&&\bigl(\because\ \blkref{def_finite_product_of_matrices_omitting_one_index}\ (r \to r)\bigr)\\
&= \Bigl(\Bigl(\prod_{j=1}^{r-1} A_{s_{r,\nu}(j)}\Bigr)A_{s_{r+1,\nu}(r)}\Bigr)A_\nu
&&(\because\ s_{r+1,\nu}(r) = r+1)\\
&= \Bigl(\Bigl(\prod_{j=1}^{r-1} A_{s_{r+1,\nu}(j)}\Bigr)A_{s_{r+1,\nu}(r)}\Bigr)A_\nu
&&(\because\ s_{r+1,\nu}(j) = s_{r,\nu}(j)\ (j \in \{1,\dots,r-1\}))\\
&= \Bigl(\prod_{j=1}^{r} A_{s_{r+1,\nu}(j)}\Bigr)A_\nu
&&\bigl(\because\ \blkref{def_finite_product_of_matrices}\ (r \to r-1,\ A_j \to A_{s_{r+1,\nu}(j)})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\prod_{j=1,\ j\neq\nu}^{r+1} A_j\Bigr)A_\nu
&&\bigl(\because\ \blkref{def_finite_product_of_matrices_omitting_one_index}\ (r \to r+1)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の Step 1・Step 3 が「因子の可換性により添字 ν の因子を末尾へ寄せる」「異なる添字の因子の可換性」を名前だけで根拠にしていたので足した。" +
          "要るのは ν < j の組の可換性だけである。Lean は具体版 Ising2D.moving_one_factor_of_finite_product_to_the_end（DefinitionFiniteProductOfMatricesOmittingOneIndex.lean）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_matrix_sum_with_itself_zero_implies_zero",
    kind: "claim",
    title: { text: "A matrix whose sum with itself is the zero matrix is the zero matrix" },
    labels: ["matrix_sum_with_itself_zero_implies_zero"],
    lean: ["Ising2D.matrix_eq_zero_of_add_self_eq_zero", "Ising2D.matrix_eq_zero_of_add_self_eq_zero_apply", "Ising2D.eq_zero_of_add_self_eq_zero_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, p \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`X \in \mathrm{Mat}(m,p,\mathbb{C})`),
        " satisfy ",
        math(String.raw`X + X = O`),
        ". The sum is that of ",
        ref("def_matrix_sum"),
        ", and ",
        math(String.raw`O \in \mathrm{Mat}(m,p,\mathbb{C})`),
        " is the zero matrix of ",
        ref("def_zero_matrix"),
        ". Then the equality",
      ]),
      displayMath(String.raw`X = O`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        math(String.raw`2_{\mathbb{C}} := \iota_{\mathbb{R}\to\mathbb{C}}(2)`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
2_{\mathbb{C}}
&= (2,0)
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\bigr)\\
&\neq (0,0)
&&(\because\ \text{the first entry is}\ 2 \neq 0\ (\mathbb{R}))\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\bigr)
\end{aligned}`),
      paragraph([
        "Hence ",
        math(String.raw`2_{\mathbb{C}} \neq 0_{\mathbb{C}}`),
        ", so by the existence of inverses in ",
        ref("complex_numbers_form_a_field"),
        ", we can take ",
        math(String.raw`2_{\mathbb{C}}^{-1} \in \mathbb{C}`),
        " with ",
        math(String.raw`2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}} = 1_{\mathbb{C}}`),
        ". Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
X_{ik}
&= 1_{\mathbb{C}}\,X_{ik}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity of}\ \mathbb{C}\ \text{by }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}}\bigr)\,X_{ik}
&&\bigl(\because\ 2_{\mathbb{C}}^{-1}\ \text{as chosen}\bigr)\\
&= 2_{\mathbb{C}}^{-1}\bigl(2_{\mathbb{C}}\,X_{ik}\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of multiplication, by }\blkref{complex_numbers_form_a_field}\bigr)\\
&= 2_{\mathbb{C}}^{-1}\bigl((1_{\mathbb{C}} + 1_{\mathbb{C}})\,X_{ik}\bigr)
&&\bigl(\because\ \blkref{one_plus_one_is_two_in_cc}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 2_{\mathbb{C}}^{-1}\bigl(1_{\mathbb{C}}\,X_{ik} + 1_{\mathbb{C}}\,X_{ik}\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{: distributivity, by }\blkref{complex_numbers_form_a_field}\bigr)\\
&= 2_{\mathbb{C}}^{-1}\bigl(X_{ik} + X_{ik}\bigr)
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity of}\ \mathbb{C}\ \text{by }\blkref{complex_numbers_form_a_field}\ \text{, applied at 2 places}\bigr)\\
&= 2_{\mathbb{C}}^{-1}\,(X + X)_{ik}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)\\
&= 2_{\mathbb{C}}^{-1}\,O_{ik}
&&(\because\ \text{assumption}\ X + X = O)\\
&= 2_{\mathbb{C}}^{-1}\,0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to 2_{\mathbb{C}}^{-1})\bigr)\\
&= O_{ik}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_number_operator_idempotent (1) が「同じ項の和」で X + X を 2X とし、行列に「ℂ の四則」を当てて ½ を掛けていたので、成分の鎖で示すこの主張に置き換えた。Lean は具体版 Ising2D.matrix_eq_zero_of_add_self_eq_zero（ClaimZeroMatrixProductAndSumEquations.lean）。",
        "2026-11-10（Lean の通しの証明）: 準備の 1_ℂ+1_ℂ = 2_ℂ の 4 行の鎖を、同じ鎖を置いていたほかの証明と合わせて主張 one_plus_one_is_two_in_cc にし、ここではその参照にした。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_matrix_summand_from_sum_equation",
    kind: "claim",
    title: { text: "Expressing the right summand as a difference from an equality of sums" },
    labels: ["matrix_summand_from_sum_equation"],
    lean: ["Ising2D.matrix_eq_sub_of_add_eq", "Ising2D.matrix_eq_sub_of_add_eq_apply", "Ising2D.eq_sub_of_add_eq_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, p \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`A, B, C \in \mathrm{Mat}(m,p,\mathbb{C})`),
        " satisfy ",
        math(String.raw`A + B = C`),
        ". The sum is that of ",
        ref("def_matrix_sum"),
        ", and the difference is that of ",
        ref("def_matrix_difference"),
        ". Then the equality",
      ]),
      displayMath(String.raw`B = C - A`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
B_{ik}
&= 0_{\mathbb{C}} + B_{ik}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to B_{ik})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl((-A_{ik}) + A_{ik}\bigr) + B_{ik}
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to A_{ik})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (-A_{ik}) + \bigl(A_{ik} + B_{ik}\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of addition, by }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (-A_{ik}) + (A + B)_{ik}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)\\
&= (-A_{ik}) + C_{ik}
&&(\because\ \text{assumption}\ A + B = C)\\
&= C_{ik} + (-A_{ik})
&&\bigl(\because\ \mathbb{C}\ \text{: commutativity of addition, by }\blkref{complex_numbers_form_a_field}\bigr)\\
&= C_{ik} - A_{ik}
&&\bigl(\because\ \blkref{def_complex_difference}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (C - A)_{ik}
&&\bigl(\because\ \blkref{def_matrix_difference}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_number_operator_idempotent (2) が行列の等式に「ℂ の四則」を当てて ψ̌ψ̌^† = (ψ̌^†ψ̌ + ψ̌ψ̌^†) - ψ̌^†ψ̌ としていたので、成分の鎖で示すこの主張に置き換えた。Lean は具体版 Ising2D.matrix_eq_sub_of_add_eq（ClaimZeroMatrixProductAndSumEquations.lean）。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 左から 0_C を足す行（右辺から左辺へ）の根拠を、complex_numbers_form_a_field の「加法の単位元」（右から足す z + 0_C = z しか示していない）から complex_zero_plus_is_original に替えた。式は不変。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 0_C を (-A_{ik}) + A_{ik}（逆元を左から足した和）に開く行（右辺から左辺へ）の根拠を、complex_numbers_form_a_field の加法の逆元（右から足す z + (-z) = 0_C しか示していない）から negation_plus_self_is_zero_in_cc (x → A_{ik}) に替えた。式は不変。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_matrix_plus_difference_cancels",
    kind: "claim",
    title: { text: "The sum of a matrix A and the difference B − A is B" },
    labels: ["matrix_plus_difference_cancels"],
    lean: ["Ising2D.matrix_add_sub_cancel", "Ising2D.matrix_add_sub_cancel_apply", "Ising2D.add_sub_cancel_tensorPow"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, p \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A, B \in \mathrm{Mat}(m,p,\mathbb{C})`),
        ", the equality",
      ]),
      displayMath(String.raw`A + (B - A) = B`),
      paragraph([
        "holds. The sum is that of ",
        ref("def_matrix_sum"),
        ", and the difference is that of ",
        ref("def_matrix_difference"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(A + (B - A)\bigr)_{ik}
&= A_{ik} + (B - A)_{ik}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)\\
&= A_{ik} + \bigl(B_{ik} - A_{ik}\bigr)
&&\bigl(\because\ \blkref{def_matrix_difference}\bigr)\\
&= A_{ik} + \bigl(B_{ik} + (-A_{ik})\bigr)
&&\bigl(\because\ \blkref{def_complex_difference}\bigr)\\
&= A_{ik} + \bigl((-A_{ik}) + B_{ik}\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{: commutativity of addition, by }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(A_{ik} + (-A_{ik})\bigr) + B_{ik}
&&\bigl(\because\ \mathbb{C}\ \text{: associativity of addition, by }\blkref{complex_numbers_form_a_field}\bigr)\\
&= 0_{\mathbb{C}} + B_{ik}
&&\bigl(\because\ -A_{ik}\ \text{is the additive inverse of}\ A_{ik}\ \text{by }\blkref{complex_numbers_form_a_field}\bigr)\\
&= B_{ik}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to B_{ik})\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。check_joint_eigenspace_decomposition の Step 0 が R_μ^{(1)} + R_μ^{(0)} = ň_μ + (I − ň_μ) = I を「行列の加法（加法逆元と単位元）」とだけ書いて主張を置かずに使っていたので足した。Lean は具体版 Ising2D.matrix_add_sub_cancel（ClaimMatrixPlusDifferenceCancels.lean）。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 左から足した 0_C を消す行の根拠を、complex_numbers_form_a_field の「加法の単位元」（右から足す z + 0_C = z しか示していない）から complex_zero_plus_is_original に替えた。式は不変。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_product_of_anticommuting_matrices_commutes",
    kind: "claim",
    title: { text: "The product of two anticommuting matrices commutes" },
    labels: ["product_of_anticommuting_matrices_commutes"],
    lean: ["Ising2D.matrix_mul_comm_of_anticomm_pair", "Ising2D.mul_comm_of_anticomm_pair_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`G, X, Y \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfy ",
        math(String.raw`GX = -(XG)`),
        " and ",
        math(String.raw`GY = -(YG)`),
        ". The product is that of ",
        ref("mat_mult"),
        ", and the negation is that of ",
        ref("def_matrix_negation"),
        ". Then the equality",
      ]),
      displayMath(String.raw`G(XY) = (XY)G`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
G(XY)
&= (GX)Y
&&(\because\ \blkref{mat_mult_associative})\\
&= \bigl(-(XG)\bigr)Y
&&(\because\ \text{assumption}\ GX = -(XG))\\
&= -\bigl((XG)Y\bigr)
&&(\because\ \blkref{negation_factors_out_of_left_factor})\\
&= -\bigl(X(GY)\bigr)
&&(\because\ \blkref{mat_mult_associative})\\
&= -\Bigl(X\bigl(-(YG)\bigr)\Bigr)
&&(\because\ \text{assumption}\ GY = -(YG))\\
&= -\Bigl(-\bigl(X(YG)\bigr)\Bigr)
&&(\because\ \blkref{negation_factors_out_of_right_factor})\\
&= X(YG)
&&(\because\ \blkref{matrix_double_negation})\\
&= (XY)G
&&(\because\ \blkref{mat_mult_associative})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。ε と σ_m^zσ_{m+1}^z、ε と Y_mZ_{m'} の可換性を「反可換性を二回使う」の散文で済ませていたので、一つの主張として切り出した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_commuting_with_scalar_multiple",
    kind: "claim",
    title: { text: "Commuting also with a scalar multiple of a commuting matrix" },
    labels: ["commuting_with_scalar_multiple"],
    lean: ["Ising2D.matrix_mul_smul_comm_of_commute", "Ising2D.mul_smul_comm_of_commute_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`c \in \mathbb{C}`),
        ", and let ",
        math(String.raw`G, X \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfy ",
        math(String.raw`GX = XG`),
        ". The scalar multiple is that of ",
        ref("def_matrix_scalar_multiple"),
        ", and the product is that of ",
        ref("mat_mult"),
        ". Then the equality",
      ]),
      displayMath(String.raw`G(cX) = (cX)G`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
G(cX)
&= c(GX)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor})\\
&= c(XG)
&&(\because\ \text{assumption}\ GX = XG)\\
&= (cX)G
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。ε と転送行列の可換性の証明が「スカラー倍との可換性」を根拠なしで使っていたので足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_commuting_with_finite_sum",
    kind: "claim",
    title: { text: "Commuting also with a finite sum of commuting matrices" },
    labels: ["commuting_with_finite_sum"],
    lean: ["Ising2D.commuting_with_finite_sum", "Ising2D.commuting_with_finite_sum_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n, r \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`G, X_1, \dots, X_r \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfy ",
        math(String.raw`GX_j = X_jG`),
        " for all ",
        math(String.raw`j \in \{1,\dots,r\}`),
        ". The finite sum is that of ",
        ref("def_finite_sum_of_matrices"),
        ", and the product is that of ",
        ref("mat_mult"),
        ". Then the equality",
      ]),
      displayMath(String.raw`G\Bigl(\sum_{j=1}^{r} X_j\Bigr) = \Bigl(\sum_{j=1}^{r} X_j\Bigr)G`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove the claim by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
G\Bigl(\sum_{j=1}^{1} X_j\Bigr)
&= GX_1
&&(\because\ \blkref{def_finite_sum_of_matrices})\\
&= X_1G
&&(\because\ \text{assumption}\ GX_1 = X_1G)\\
&= \Bigl(\sum_{j=1}^{1} X_j\Bigr)G
&&(\because\ \blkref{def_finite_sum_of_matrices})
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`r`),
        ", and that ",
        math(String.raw`X_1,\dots,X_{r+1}`),
        " all commute with ",
        math(String.raw`G`),
        ". Applying the induction hypothesis to ",
        math(String.raw`X_1,\dots,X_r`),
        ", we obtain",
      ]),
      displayMath(String.raw`\begin{aligned}
G\Bigl(\sum_{j=1}^{r+1} X_j\Bigr)
&= G\Bigl(\Bigl(\sum_{j=1}^{r} X_j\Bigr) + X_{r+1}\Bigr)
&&(\because\ \blkref{def_finite_sum_of_matrices})\\
&= G\Bigl(\sum_{j=1}^{r} X_j\Bigr) + GX_{r+1}
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&= \Bigl(\sum_{j=1}^{r} X_j\Bigr)G + GX_{r+1}
&&(\because\ \text{induction hypothesis})\\
&= \Bigl(\sum_{j=1}^{r} X_j\Bigr)G + X_{r+1}G
&&(\because\ \text{assumption}\ GX_{r+1} = X_{r+1}G)\\
&= \Bigl(\Bigl(\sum_{j=1}^{r} X_j\Bigr) + X_{r+1}\Bigr)G
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor})\\
&= \Bigl(\sum_{j=1}^{r+1} X_j\Bigr)G
&&(\because\ \blkref{def_finite_sum_of_matrices})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。ε と転送行列の可換性の証明が「行列積の有限和への分配」で済ませていた段を、有限和の定義による帰納法として足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_commuting_with_difference",
    kind: "claim",
    title: { text: "Commuting also with the difference of two commuting matrices" },
    labels: ["commuting_with_difference"],
    lean: ["Ising2D.matrix_mul_sub_eq_sub_mul_of_commute", "Ising2D.mul_sub_eq_sub_mul_of_commute_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`G, X, W \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfy ",
        math(String.raw`GX = XG`),
        " and ",
        math(String.raw`GW = WG`),
        ". The difference is that of ",
        ref("def_matrix_difference"),
        ", and the product is that of ",
        ref("mat_mult"),
        ". Then the equality",
      ]),
      displayMath(String.raw`G(X - W) = (X - W)G`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
G(X - W)
&= G\bigl(X + (-W)\bigr)
&&(\because\ \blkref{matrix_difference_is_sum_with_negation})\\
&= GX + G(-W)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&= XG + G(-W)
&&(\because\ \text{assumption}\ GX = XG)\\
&= XG + \bigl(-(GW)\bigr)
&&(\because\ \blkref{negation_factors_out_of_right_factor})\\
&= XG + \bigl(-(WG)\bigr)
&&(\because\ \text{assumption}\ GW = WG)\\
&= XG + (-W)G
&&(\because\ \blkref{negation_factors_out_of_left_factor})\\
&= \bigl(X + (-W)\bigr)G
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor})\\
&= (X - W)G
&&(\because\ \blkref{matrix_difference_is_sum_with_negation})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。H_1^{(+)} = Σ Y_mZ_{m+1} - Y_{M_col}Z_1 の差の項と ε の可換性を引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_000_definition_kronecker_product",
    kind: "definition",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Kronecker product (a product of M complex matrices of order 2 or of M two-dimensional column vectors)" },
    labels: ["def_kronecker"],
    lean: ["Ising2D.vecKron", "Ising2D.siteProd", "Ising2D.vecKron_apply", "Ising2D.siteProd_apply", "Ising2D.kroneckerNumbering", "Ising2D.kronecker_numbering_injective"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ". The set of all ",
        math(String.raw`M`),
        "-tuples each of whose entries is ",
        math(String.raw`1`),
        " or ",
        math(String.raw`2`),
        ",",
      ]),
      displayMath(
        String.raw`\mathcal{I}_M := \{1,2\}^M
= \left\{\,(i_1,\dots,i_M) \;\middle|\; i_1,\dots,i_M \in \{1,2\}\,\right\}`,
      ),
      paragraph([
        "is taken as the index set. We have ",
        math(String.raw`\#\mathcal{I}_M = 2^M`),
        " (Step 1 below). The map",
      ]),
      displayMath(
        String.raw`\nu : \mathcal{I}_M \to \{1,2,\dots,2^M\},\qquad
\nu(I) := 1 + \sum_{k=1}^{M} (i_k - 1)\,2^{M-k}
\quad (I = (i_1,\dots,i_M))`,
      ),
      paragraph([
        "is a bijection (Step 2 and Step 3 below). From now on, an element ",
        math(String.raw`I`),
        " of ",
        math(String.raw`\mathcal{I}_M`),
        " is identified with, and used as, the row and column index ",
        math(String.raw`\nu(I) \in \{1,\dots,2^M\}`),
        ".",
      ]),
      paragraph([
        "(1) Kronecker product of column vectors. For ",
        math(String.raw`v_1,\dots,v_M \in \mathbb{C}^2`),
        ", we define ",
        math(String.raw`v_1 \boxtimes \cdots \boxtimes v_M \in \mathbb{C}^{2^M}`),
        " entrywise by",
      ]),
      displayMath(
        String.raw`\left(v_1 \boxtimes \cdots \boxtimes v_M\right)_{\nu(I)}
:= \prod_{k=1}^{M} (v_k)_{i_k}
\qquad (I = (i_1,\dots,i_M) \in \mathcal{I}_M)`,
      ),
      paragraph([
        "(the right-hand side is the finite product of complex numbers of ",
        ref("def_finite_product_of_complex_numbers"),
        ", and ",
        math(String.raw`(v_k)_{i_k}\in\mathbb{C}`),
        " is the ",
        math(String.raw`i_k`),
        "-th entry of ",
        math(String.raw`v_k`),
        "). Since ",
        math(String.raw`\nu`),
        " is a bijection, this determines exactly 1 element of ",
        math(String.raw`\mathbb{C}^{2^M}`),
        ".",
      ]),
      paragraph([
        "(2) Kronecker product of matrices. For ",
        math(String.raw`A_1,\dots,A_M \in \mathrm{Mat}(2,\mathbb{C})`),
        ", we define ",
        math(String.raw`A_1 \boxtimes \cdots \boxtimes A_M \in \mathrm{Mat}(2^M,\mathbb{C})`),
        " entrywise by",
      ]),
      displayMath(
        String.raw`\left(A_1 \boxtimes \cdots \boxtimes A_M\right)_{\nu(I),\,\nu(J)}
:= \prod_{k=1}^{M} (A_k)_{i_k j_k}
\qquad (I = (i_1,\dots,i_M),\ J = (j_1,\dots,j_M) \in \mathcal{I}_M)`,
      ),
      paragraph([
        "(the right-hand side is the finite product of ",
        ref("def_finite_product_of_complex_numbers"),
        "). This is a complex matrix with ",
        math(String.raw`2^M`),
        " rows and ",
        math(String.raw`2^M`),
        " columns, not an abstract tensor product.",
      ]),
      paragraph([
        "(3) The spaces in which these live. ",
        math(String.raw`A_1 \boxtimes \cdots \boxtimes A_M`),
        " is an element of the set ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " of all complex square matrices of order ",
        math(String.raw`2^M`),
        ", and ",
        math(String.raw`v_1 \boxtimes \cdots \boxtimes v_M`),
        " is an element of the set ",
        math(String.raw`\mathbb{C}^{2^M}`),
        " of all ",
        math(String.raw`2^M`),
        "-dimensional column vectors. The consequences concerning bases and the identity matrix are shown separately by entry computations after the definition.",
      ]),
    ],
    proof: [
      paragraph([
        "We verify that ",
        math(String.raw`\nu`),
        " is a map as defined and is a bijection (which is required for the definition to make sense).",
      ]),
      paragraph([
        "Step 1: ",
        math(String.raw`\#\mathcal{I}_M = 2^M`),
        ". We use induction on ",
        math(String.raw`M`),
        ". For ",
        math(String.raw`M=1`),
        ", ",
        math(String.raw`\mathcal{I}_1=\{(1),(2)\}`),
        ", whose number of elements is ",
        math(String.raw`2=2^1`),
        ". Assuming ",
        math(String.raw`\#\mathcal{I}_M=2^M`),
        " for ",
        math(String.raw`M`),
        ", the elements of ",
        math(String.raw`\mathcal{I}_{M+1}`),
        " correspond one-to-one to the pairs ",
        math(String.raw`(I, i_{M+1})`),
        " (",
        math(String.raw`I\in\mathcal{I}_M`),
        ", ",
        math(String.raw`i_{M+1}\in\{1,2\}`),
        "), so the following chain shows that it also holds for ",
        math(String.raw`M+1`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\#\mathcal{I}_{M+1}
&=\#\mathcal{I}_M\cdot 2
   &&(\because \text{by the one-to-one correspondence, }I\text{ takes }\#\mathcal{I}_M\text{ values and }i_{M+1}\text{ takes }2\text{ values}) \\
&=2^M\cdot 2
   &&(\because \text{induction hypothesis}\ \#\mathcal{I}_M=2^M) \\
&=2^{M+1}
   &&(\because \text{law of exponents}\ 2^M\cdot 2=2^{M+1})
\end{aligned}`,
      ),
      paragraph([
        "Step 2: The range. First, for ",
        math(String.raw`n\in\mathbb{Z}_{\ge 0}`),
        ", we have ",
        math(String.raw`\sum_{t=0}^{n-1}2^{t}=2^{n}-1`),
        " (for ",
        math(String.raw`n=0`),
        ", it is the empty sum and ",
        math(String.raw`0=2^0-1`),
        "; if it holds for ",
        math(String.raw`n`),
        ", the following chain shows that it also holds for ",
        math(String.raw`n+1`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{t=0}^{n}2^t
&=\sum_{t=0}^{n-1}2^t+2^n
   &&(\because \text{splitting off the last term of the finite sum}) \\
&=(2^n-1)+2^n
   &&(\because \text{induction hypothesis}\ \textstyle\sum_{t=0}^{n-1}2^{t}=2^{n}-1) \\
&=2\cdot 2^n-1
   &&(\because \text{associativity of addition and }2^n+2^n=2\cdot 2^n) \\
&=2^{n+1}-1
   &&(\because \text{law of exponents}\ 2\cdot 2^n=2^{n+1})
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`i_k-1\in\{0,1\}`),
        " for each ",
        math(String.raw`k`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&\le \sum_{k=1}^{M}(i_k-1)2^{M-k}
   &&(\because \text{each term is the product of }0\le i_k-1\text{ and }2^{M-k}>0\text{, hence nonnegative}) \\
&\le \sum_{k=1}^{M}2^{M-k}
   &&(\because \text{in each term, }i_k-1\le 1\text{ and }2^{M-k}>0) \\
&= \sum_{t=0}^{M-1}2^{t}
   &&(\because \text{change of index }t:=M-k) \\
&= 2^{M}-1
   &&(\because \text{the above formula }\textstyle\sum_{t=0}^{n-1}2^{t}=2^{n}-1\text{ with }n:=M\text{})
\end{aligned}`,
      ),
      paragraph([
        "so ",
        math(String.raw`1\le\nu(I)\le 2^M`),
        ". Hence ",
        math(String.raw`\nu`),
        " is a map from ",
        math(String.raw`\mathcal{I}_M`),
        " to ",
        math(String.raw`\{1,\dots,2^M\}`),
        ".",
      ]),
      paragraph([
        "Step 3: Injectivity, and bijectivity. Let ",
        math(String.raw`I=(i_1,\dots,i_M)\neq J=(j_1,\dots,j_M)`),
        ", and take the smallest ",
        math(String.raw`k`),
        " with ",
        math(String.raw`i_k\neq j_k`),
        ". Interchanging ",
        math(String.raw`I`),
        " and ",
        math(String.raw`J`),
        " if necessary, we may assume ",
        math(String.raw`i_k=2,\ j_k=1`),
        ". For ",
        math(String.raw`l<k`),
        ", we have ",
        math(String.raw`i_l=j_l`),
        ", so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\nu(I)-\nu(J)
&= \Bigl(1+\sum_{l=1}^{M}(i_l-1)2^{M-l}\Bigr)-\Bigl(1+\sum_{l=1}^{M}(j_l-1)2^{M-l}\Bigr)
   &&(\because \nu\text{: definition}) \\
&= \sum_{l=1}^{M}(i_l-j_l)2^{M-l}
   &&(\because \text{taking the difference of the sums term by term; }(i_l-1)-(j_l-1)=i_l-j_l) \\
&= \sum_{l=k}^{M}(i_l-j_l)2^{M-l}
   &&(\because l<k\text{ implies }i_l=j_l\text{, so the term is }0) \\
&= 2^{M-k} + \sum_{l=k+1}^{M}(i_l-j_l)2^{M-l}
   &&(\because l=k\text{: splitting off this term; }i_k-j_k=2-1=1)
\end{aligned}`,
      ),
      paragraph([
        "and since ",
        math(String.raw`i_l-j_l\in\{-1,0,1\}`),
        ", the following chain holds.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|\sum_{l=k+1}^{M}(i_l-j_l)2^{M-l}\right|
&\le \sum_{l=k+1}^{M}\left|i_l-j_l\right|2^{M-l}
   &&(\because \text{triangle inequality and }2^{M-l}>0) \\
&\le \sum_{l=k+1}^{M}2^{M-l}
   &&(\because \text{in each term, }|i_l-j_l|\le 1\text{ and }2^{M-l}>0) \\
&= \sum_{t=0}^{M-k-1}2^{t}
   &&(\because \text{change of index }t:=M-l) \\
&= 2^{M-k}-1
   &&(\because \text{the formula of Step 2, }\textstyle\sum_{t=0}^{n-1}2^{t}=2^{n}-1\text{, with }n:=M-k\text{}) \\
&< 2^{M-k}
   &&(\because 2^{M-k}-1<2^{M-k})
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`\nu(I)-\nu(J)\neq 0`),
        ", that is, ",
        math(String.raw`\nu`),
        " is injective. By Step 1, ",
        math(String.raw`\#\mathcal{I}_M=2^M=\#\{1,\dots,2^M\}`),
        ", and an injection between finite sets with the same number of elements is also a surjection (its image, a subset of ",
        math(String.raw`\{1,\dots,2^M\}`),
        ", has ",
        math(String.raw`2^M`),
        " elements and is therefore the whole set), so ",
        math(String.raw`\nu`),
        " is a bijection.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。I_{(Mat(2,C))^{⊗M}} を 2^M 次の単位行列 I_{Mat(2^M,C)} へ、Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ、(C^2)^{⊗M} を数ベクトル空間 C^{2^M} へ、A_1⊗⋯⊗A_M 型の積を <def_kronecker> のクロネッカー積 A_1⊠⋯⊠A_M へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "2026-09-01 の式変形統一で、全五本の aligned 鎖にある根拠 20 行を" +
          "行中の \\quad (\\because …) から行末の根拠列（aligned の &&）へ揃えた。" +
          "式変形・根拠・段数・参照は変えていない。",
        "2026-08-17: 式変形の書き方の統一。Step 3（単射性）の二つの式（ν(I)−ν(J) の分解と、残りの和の絶対値の評価）を、" +
          "1 行 1 等号の一続きの鎖と行末の (∵ …) へ揃えた（ν の定義から始め、和の差・l<k の項の消去・l=k の項の分離、" +
          "三角不等式・各項の評価・添字の置き換え・Step 2 の等比和・最後の狭義不等号）。内容は不変で、段は増えており減った段は無い。",
        "2026-08-09: 式変形の書き方の統一。Step 0〜3 という番号での区切りを、" +
          "それぞれの中間目標の名前（多重添字の和を各因子ごとの和の積へ直すこと・" +
          "(1) の証明・(2) の証明・(3) の証明）へ変えた（リポジトリの規約「番号や記号で管理しない」）。" +
          "(2) は式のあとに置かれていた日本語の説明（積が 1 になる条件、ν の単射性）を、" +
          "3 段の一続きの鎖の各行末の (∵ …) へ移した。段は増えており、減った段は無い。",
        "原文（Typst）に対応ブロックは無い。原文および旧構造化テキストは ⊗ を抽象テンソル積の記号として" +
          "定義せずに使っていたため、README のゴール設定（M 個の 2×2 行列の積は具体的な 2^M × 2^M の" +
          "複素行列として専用記号で定義する）に従い、成分の式によるクロネッカー積 ⊠ を本文に置いた。" +
          "移行期には既存章の ⊗ をこの ⊠ の別記法として同一視する注記を置いていたが、" +
          "本文全章の書き換えが完了したので同一視の注記は削除した（本文に ⊗ はもう現れない）。",
      ],
    },
  },
  {
    id: "linear_space_general_000b_claim_kronecker_product_rule",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Multiplication rule for Kronecker products (the product is taken factor by factor)" },
    labels: ["kronecker_product_rule"],
    lean: ["Ising2D.siteProd_mul_positive", "Ising2D.siteProd_one_positive", "Ising2D.kronecker_product_rule_mulVec", "Ising2D.sum_over_multi_index_of_product_eq_product_of_sums"],
    statement: [
      paragraph([
        "With the notation of ",
        ref("def_kronecker"),
        ", the following hold for ",
        math(String.raw`A_1,\dots,A_M,B_1,\dots,B_M \in \mathrm{Mat}(2,\mathbb{C})`),
        " and ",
        math(String.raw`v_1,\dots,v_M \in \mathbb{C}^2`),
        ".",
      ]),
      list([
        [
          "(1) ",
          math(
            String.raw`\left(A_1\boxtimes\cdots\boxtimes A_M\right)\left(B_1\boxtimes\cdots\boxtimes B_M\right)
= (A_1B_1)\boxtimes\cdots\boxtimes(A_MB_M)`,
          ),
          " (the left-hand side is a product of matrices of order ",
          math(String.raw`2^M`),
          ", and each ",
          math(String.raw`A_kB_k`),
          " on the right-hand side is a product of matrices of order ",
          math(String.raw`2`),
          ").",
        ],
        [
          "(2) ",
          math(
            String.raw`I_{\mathrm{Mat}(2,\mathbb{C})}\boxtimes\cdots\boxtimes I_{\mathrm{Mat}(2,\mathbb{C})}
= I_{\mathrm{Mat}(2^M,\mathbb{C})}`,
          ),
          ".",
        ],
        [
          "(3) ",
          math(
            String.raw`\left(A_1\boxtimes\cdots\boxtimes A_M\right)\left(v_1\boxtimes\cdots\boxtimes v_M\right)
= (A_1v_1)\boxtimes\cdots\boxtimes(A_Mv_M)`,
          ),
          ".",
        ],
      ]),
    ],
    proof: [
      paragraph(["Matrix products and the action on column vectors follow ", ref("mat_mult"), ", and for associativity, commutativity, and distributivity of complex numbers we use ", ref("complex_numbers_form_a_field"), "."]),
      paragraph([
        "Rewriting a sum over multi-indices as a product of sums over the individual factors. For ",
        math(String.raw`M\in\mathbb{Z}_{\ge 1}`),
        " and complex numbers ",
        math(String.raw`c_k(1),c_k(2)\in\mathbb{C}`),
        " given for each ",
        math(String.raw`k\in\{1,\dots,M\}`),
        ", the equality",
      ]),
      displayMath(
        String.raw`\sum_{K\in\mathcal{I}_M}\ \prod_{k=1}^{M}c_k(t_k)
= \prod_{k=1}^{M}\left(\sum_{t=1}^{2}c_k(t)\right)
\qquad (K=(t_1,\dots,t_M))`,
      ),
      paragraph([
        "holds. We prove it by induction on ",
        math(String.raw`M`),
        ". For ",
        math(String.raw`M=1`),
        ", both sides equal ",
        math(String.raw`c_1(1)+c_1(2)`),
        ". Assuming that it holds for ",
        math(String.raw`M`),
        ", the elements of ",
        math(String.raw`\mathcal{I}_{M+1}`),
        " correspond one-to-one to the pairs ",
        math(String.raw`(K,t)`),
        " (",
        math(String.raw`K\in\mathcal{I}_M,\ t\in\{1,2\}`),
        "), so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{(t_1,\dots,t_{M+1})\in\mathcal{I}_{M+1}}\prod_{k=1}^{M+1}c_k(t_k)
&= \sum_{t=1}^{2}\sum_{K\in\mathcal{I}_M}\left(\prod_{k=1}^{M}c_k(t_k)\right)c_{M+1}(t)
   &&(\because \text{splitting the finite sum by cases according to the last entry } t_{M+1}=t \text{}) \\
&= \left(\sum_{K\in\mathcal{I}_M}\prod_{k=1}^{M}c_k(t_k)\right)\left(\sum_{t=1}^{2}c_{M+1}(t)\right)
   &&(\because \text{distributivity}\text{. }\blkref{complex_numbers_form_a_field}) \\
&= \left(\prod_{k=1}^{M}\left(\sum_{s=1}^{2}c_k(s)\right)\right)\left(\sum_{t=1}^{2}c_{M+1}(t)\right)
   &&(\because \text{induction hypothesis}) \\
&= \prod_{k=1}^{M+1}\left(\sum_{t=1}^{2}c_k(t)\right)
   &&(\because \text{putting the last factor back into the finite product (definition of the product)})
\end{aligned}`,
      ),
      paragraph([
        "Proof of (1). Take arbitrary ",
        math(String.raw`I=(i_1,\dots,i_M),\ L=(l_1,\dots,l_M)\in\mathcal{I}_M`),
        ". By the definition of the matrix product and the fact that ",
        math(String.raw`\nu`),
        " of ",
        ref("def_kronecker"),
        " is a bijection (so that the summation variable ",
        math(String.raw`p\in\{1,\dots,2^M\}`),
        " may be rewritten as ",
        math(String.raw`p=\nu(K),\ K=(t_1,\dots,t_M)\in\mathcal{I}_M`),
        "), we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\left(A_1\boxtimes\cdots\boxtimes A_M\right)\left(B_1\boxtimes\cdots\boxtimes B_M\right)\right)_{\nu(I),\nu(L)}
&= \sum_{p=1}^{2^M}
\left(A_1\boxtimes\cdots\boxtimes A_M\right)_{\nu(I),p}
\left(B_1\boxtimes\cdots\boxtimes B_M\right)_{p,\nu(L)}
   &&(\because \text{definition of the matrix product}) \\
&= \sum_{K\in\mathcal{I}_M}
\left(\prod_{k=1}^{M}(A_k)_{i_kt_k}\right)\left(\prod_{k=1}^{M}(B_k)_{t_kl_k}\right)
   &&(\because \nu \text{ is a bijection; } \boxtimes \text{: definition}) \\
&= \sum_{K\in\mathcal{I}_M}\prod_{k=1}^{M}\left((A_k)_{i_kt_k}(B_k)_{t_kl_k}\right)
   &&(\because \text{commutativity and associativity of multiplication of complex numbers}) \\
&= \prod_{k=1}^{M}\left(\sum_{t=1}^{2}(A_k)_{i_kt}(B_k)_{tl_k}\right)
   &&(\because \text{applying the step that rewrites a sum over multi-indices as a product of sums over the individual factors to } c_k(t)=(A_k)_{i_kt}(B_k)_{tl_k} \text{}) \\
&= \prod_{k=1}^{M}(A_kB_k)_{i_kl_k}
   &&(\because \text{definition of the matrix product}) \\
&= \left((A_1B_1)\boxtimes\cdots\boxtimes(A_MB_M)\right)_{\nu(I),\nu(L)}
   &&(\because \boxtimes \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\nu`),
        " is a bijection, so this shows that all entries of both sides agree.",
      ]),
      paragraph([
        "Proof of (2). Take arbitrary ",
        math(String.raw`I=(i_1,\dots,i_M),\ J=(j_1,\dots,j_M)\in\mathcal{I}_M`),
        ". The entries of the identity matrix are ",
        math(String.raw`\left(I_{\mathrm{Mat}(2,\mathbb{C})}\right)_{ij}=\delta_{ij}`),
        " (",
        math(String.raw`1`),
        " if ",
        math(String.raw`i=j`),
        ", and ",
        math(String.raw`0`),
        " otherwise).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(I_{\mathrm{Mat}(2,\mathbb{C})}\boxtimes\cdots\boxtimes I_{\mathrm{Mat}(2,\mathbb{C})}\right)_{\nu(I),\nu(J)}
&= \prod_{k=1}^{M}\delta_{i_kj_k}
   &&(\because \boxtimes \text{: definition, and the entries of the identity matrix}) \\
&= \begin{cases}1 & (I=J)\\ 0 & (I\neq J)\end{cases}
   &&(\because I=J \text{: every factor is } 1 \text{, so }\blkref{finite_product_of_complex_ones}\text{; }I\neq J \text{: } i_k\neq j_k \text{ for some } k \text{, whose factor is } 0 \text{, so }\blkref{finite_product_with_zero_factor_is_zero}) \\
&= \left(I_{\mathrm{Mat}(2^M,\mathbb{C})}\right)_{\nu(I),\nu(J)}
   &&(\because \nu \text{ is injective, so } I=J \iff \nu(I)=\nu(J) \text{; and the entries of the identity matrix})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\nu`),
        " is a bijection, so this shows that all entries of both sides agree.",
      ]),
      paragraph([
        "Proof of (3). We carry out the same computation as in (1), with the second factor replaced by a column vector.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\left(A_1\boxtimes\cdots\boxtimes A_M\right)\left(v_1\boxtimes\cdots\boxtimes v_M\right)\right)_{\nu(I)}
&= \sum_{p=1}^{2^M}\left(A_1\boxtimes\cdots\boxtimes A_M\right)_{\nu(I),p}
\left(v_1\boxtimes\cdots\boxtimes v_M\right)_{p}
   &&(\because \text{definition of the product of a matrix and a column vector}) \\
&= \sum_{K\in\mathcal{I}_M}
\left(\prod_{k=1}^{M}(A_k)_{i_kt_k}\right)\left(\prod_{k=1}^{M}(v_k)_{t_k}\right)
   &&(\because \nu \text{ is a bijection; } \boxtimes \text{: definition}) \\
&= \sum_{K\in\mathcal{I}_M}\prod_{k=1}^{M}\left((A_k)_{i_kt_k}(v_k)_{t_k}\right)
   &&(\because \text{commutativity and associativity of multiplication of complex numbers}) \\
&= \prod_{k=1}^{M}\left(\sum_{t=1}^{2}(A_k)_{i_kt}(v_k)_{t}\right)
   &&(\because \text{applying the step that rewrites a sum over multi-indices as a product of sums over the individual factors to } c_k(t)=(A_k)_{i_kt}(v_k)_{t} \text{}) \\
&= \prod_{k=1}^{M}(A_kv_k)_{i_k}
   &&(\because \text{definition of the product of a matrix and a column vector}) \\
&= \left((A_1v_1)\boxtimes\cdots\boxtimes(A_Mv_M)\right)_{\nu(I)}
   &&(\because \boxtimes \text{: definition})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）に対応ブロックは無い。「テンソル積上の積は各因子ごとの積」という規則は" +
          "004 章以降の証明で繰り返し根拠として使われているのに、定義も証明も本文に無かった" +
          "（goal-alignment-audit の A-3）。クロネッカー積として定義したことで、成分計算で証明できる" +
          "主張になったのでここに置いた。",
        "2026-08-10: 式変形の書き方の統一。2 箇所を直した。準備（多重添字の和を各因子ごとの" +
          "和の積へ直す段）の鎖の最終行に根拠が無かったので (∵ …) を付けた。" +
          "(3) の鎖は、1 行で 2 つの定理を同時に適用していた段（ν が全単射であることと ⊠ の定義で" +
          "書き換える段に、複素数の積の可換律・結合律による並べ替えを混ぜていた）を 2 段へ割り、" +
          "さらに最後の行が 1 行に 2 つの等号を並べて根拠を 1 つも書いていなかったので" +
          "2 段へ割って各行に (∵ …) を置いた（(1) の鎖と同じ形になった）。" +
          "段は増えており、減った段は無い。主張も証明の筋も変えていない。",
      ],
    },
  },
  {
    id: "linear_space_general_000c_claim_kronecker_multilinear",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Linearity of the Kronecker product in each factor" },
    labels: ["kronecker_multilinear"],
    lean: ["Ising2D.siteProd_update_sum_smul", "Ising2D.siteProd_update_sum_smul_apply", "Ising2D.siteProd_update_smul", "Ising2D.vecKron_update_sum_smul", "Ising2D.vecKron_update_sum_smul_apply", "Ising2D.vecKron_update_smul"],
    statement: [
      paragraph([
        "With the notation of ",
        ref("def_kronecker"),
        ", fix ",
        math(String.raw`j\in\{1,\dots,M\}`),
        ", and let ",
        math(String.raw`A_1,\dots,A_M \in \mathrm{Mat}(2,\mathbb{C})`),
        ", ",
        math(String.raw`r\in\mathbb{Z}_{\ge 1}`),
        ", ",
        math(String.raw`c_1,\dots,c_r\in\mathbb{C}`),
        ", and ",
        math(String.raw`B_1,\dots,B_r\in\mathrm{Mat}(2,\mathbb{C})`),
        ". If the ",
        math(String.raw`j`),
        "-th factor is written as ",
        math(String.raw`A_j=\sum_{a=1}^{r}c_aB_a`),
        ", then the equality",
      ]),
      displayMath(
        String.raw`A_1\boxtimes\cdots\boxtimes\overbrace{\left(\sum_{a=1}^{r}c_aB_a\right)}^{j\text{-th}}\boxtimes\cdots\boxtimes A_M
= \sum_{a=1}^{r}c_a\left(A_1\boxtimes\cdots\boxtimes\overbrace{B_a}^{j\text{-th}}\boxtimes\cdots\boxtimes A_M\right)`,
      ),
      paragraph([
        "holds. In particular, taking ",
        math(String.raw`r=1`),
        ", for ",
        math(String.raw`c\in\mathbb{C}`),
        " the equality",
      ]),
      displayMath(
        String.raw`A_1\boxtimes\cdots\boxtimes\overbrace{(c\,A_j)}^{j\text{-th}}\boxtimes\cdots\boxtimes A_M
= c\left(A_1\boxtimes\cdots\boxtimes A_M\right)`,
      ),
      paragraph([
        "holds. The same equalities also hold for Kronecker products of column vectors when an element of ",
        math(String.raw`\mathbb{C}^2`),
        " is decomposed in the same form.",
      ]),
    ],
    proof: [
      paragraph(["For the operations on the complex entries, we use associativity, commutativity, and distributivity from ", ref("complex_numbers_form_a_field"), "."]),
      paragraph([
        "Preparation. Take arbitrary ",
        math(String.raw`I=(i_1,\dots,i_M),\ J=(j_1,\dots,j_M)\in\mathcal{I}_M`),
        " and compare the ",
        math(String.raw`(\nu(I),\nu(J))`),
        " entries of both sides. Below, ",
        math(String.raw`\prod_{k\neq j}(A_k)_{i_kj_k}`),
        " denotes the product over ",
        math(String.raw`k\in\{1,\dots,M\}\setminus\{j\}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(A_1\boxtimes\cdots\boxtimes\left(\sum_{a=1}^{r}c_aB_a\right)\boxtimes\cdots\boxtimes A_M\right)_{\nu(I),\nu(J)}
&= \left(\prod_{k\neq j}(A_k)_{i_kj_k}\right)\left(\sum_{a=1}^{r}c_aB_a\right)_{i_jj_j}
&&(\because \boxtimes \text{: definition}) \\
&= \left(\prod_{k\neq j}(A_k)_{i_kj_k}\right)\sum_{a=1}^{r}(c_aB_a)_{i_jj_j}
&&(\because \blkref{finite_sum_of_matrices_entrywise}) \\
&= \left(\prod_{k\neq j}(A_k)_{i_kj_k}\right)\left(\sum_{a=1}^{r}c_a(B_a)_{i_jj_j}\right)
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \sum_{a=1}^{r}\left(\prod_{k\neq j}(A_k)_{i_kj_k}\right)\left(c_a(B_a)_{i_jj_j}\right)
&&(\because \blkref{complex_numbers_form_a_field}\text{: distributivity}) \\
&= \sum_{a=1}^{r}\left(\left(\prod_{k\neq j}(A_k)_{i_kj_k}\right)c_a\right)(B_a)_{i_jj_j}
&&(\because \blkref{complex_numbers_form_a_field}\text{: associativity}) \\
&= \sum_{a=1}^{r}\left(c_a\left(\prod_{k\neq j}(A_k)_{i_kj_k}\right)\right)(B_a)_{i_jj_j}
&&(\because \blkref{complex_numbers_form_a_field}\text{: commutativity}) \\
&= \sum_{a=1}^{r}c_a\left(\prod_{k\neq j}(A_k)_{i_kj_k}\right)(B_a)_{i_jj_j}
&&(\because \blkref{complex_numbers_form_a_field}\text{: associativity}) \\
&= \sum_{a=1}^{r}c_a\left(A_1\boxtimes\cdots\boxtimes B_a\boxtimes\cdots\boxtimes A_M\right)_{\nu(I),\nu(J)}
&&(\because \boxtimes \text{: definition}) \\
&= \sum_{a=1}^{r}\left(c_a\left(A_1\boxtimes\cdots\boxtimes B_a\boxtimes\cdots\boxtimes A_M\right)\right)_{\nu(I),\nu(J)}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \left(\sum_{a=1}^{r}c_a\left(A_1\boxtimes\cdots\boxtimes B_a\boxtimes\cdots\boxtimes A_M\right)\right)_{\nu(I),\nu(J)}
&&(\because \blkref{finite_sum_of_matrices_entrywise})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\nu`),
        " is a bijection, so all entries agree and both sides are equal. Setting ",
        math(String.raw`r=1,\ c_1=c,\ B_1=A_j`),
        " gives the formula that pulls the scalar out to the front. In the case of column vectors, the same argument works as it is if ",
        math(String.raw`(A_k)_{i_kj_k}`),
        " is replaced by ",
        math(String.raw`(v_k)_{i_k}`),
        " in the computation above.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）に対応ブロックは無い。「テンソル積の各因子についての C-線型性」" +
          "（スカラーを前に出す・和で展開する）は 004 章以降で繰り返し根拠として使われているのに、" +
          "定義も証明も本文に無かった（goal-alignment-audit の A-3）。",
        "2026-08-10: 式変形の書き方の統一。第 1 段が「⊠ の定義」と「行列の和・スカラー倍は" +
          "成分ごとの演算」の 2 つを同時に適用していたので 2 段に割った（一ステップ一定理）。" +
          "式変形の前に置かれていた成分の分解の式は、鎖の中の 1 段になったので準備から外し、" +
          "式変形の後ろにあった記法の断り（∏_{k≠j} の意味）は準備へ移した。" +
          "段は増えており、減った段は無い。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_matrix_transpose",
    kind: "definition",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Transpose of a matrix" },
    labels: ["def_matrix_transpose"],
    lean: ["Ising2D.matrix_transpose_apply", "Ising2D.matrix_conf_transpose_apply"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (the notation of ",
        ref("mat_mult"),
        "). We define the transpose ",
        math(String.raw`B^\top \in \mathrm{Mat}(n,m,\mathbb{C})`),
        " of ",
        math(String.raw`B`),
        " entrywise by",
      ]),
      displayMath(String.raw`\left(B^\top\right)_{pq} := B_{qp}
\qquad (p \in \{1,\dots,n\},\ q \in \{1,\dots,m\})`),
      paragraph([
        "The right-hand side is the ",
        math(String.raw`(q,p)`),
        " entry of ",
        math(String.raw`B`),
        ", which is defined since ",
        math(String.raw`q \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`p \in \{1,\dots,n\}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。クロネッカー積の転置の主張（kronecker_transpose）が" +
          "主張の中で 2^M 次の行列の転置を定め、証明では 2 次の行列の転置の定義を根拠にしていたが、" +
          "転置を定めるブロックが本文に無かった。1 ブロック 1 主張に従い、定義をこのブロックへ切り出した。",
      ],
    },
  },
  {
    id: "linear_space_general_000d_claim_kronecker_transpose",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "Transpose of a Kronecker product (it is taken factor by factor)" },
    labels: ["kronecker_transpose"],
    lean: ["Ising2D.siteProd_transpose", "Ising2D.siteProd_transpose_apply"],
    statement: [
      paragraph([
        "With the notation of ",
        ref("def_kronecker"),
        ", for ",
        math(String.raw`A_1,\dots,A_M \in \mathrm{Mat}(2,\mathbb{C})`),
        ", with respect to the transpose of ",
        ref("def_matrix_transpose"),
        ", the equality",
      ]),
      displayMath(
        String.raw`\left(A_1\boxtimes\cdots\boxtimes A_M\right)^\top
= A_1^\top\boxtimes\cdots\boxtimes A_M^\top`,
      ),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Take arbitrary ",
        math(String.raw`I=(i_1,\dots,i_M),\ J=(j_1,\dots,j_M)\in\mathcal{I}_M`),
        " and compare the ",
        math(String.raw`(\nu(I),\nu(J))`),
        " entries of both sides.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\left(A_1\boxtimes\cdots\boxtimes A_M\right)^\top\right)_{\nu(I),\nu(J)}
&= \left(A_1\boxtimes\cdots\boxtimes A_M\right)_{\nu(J),\nu(I)}
&&(\because \blkref{def_matrix_transpose} \text{ with } m=n=2^M) \\
&= \prod_{k=1}^{M}(A_k)_{j_ki_k}
&&(\because \blkref{def_kronecker} \text{ applied to } A_1,\dots,A_M \text{}) \\
&= \prod_{k=1}^{M}\left(A_k^\top\right)_{i_kj_k}
&&(\because \blkref{def_matrix_transpose} \text{ with } m=n=2 \text{, applied to each } k \text{}) \\
&= \left(A_1^\top\boxtimes\cdots\boxtimes A_M^\top\right)_{\nu(I),\nu(J)}
&&(\because \blkref{def_kronecker} \text{ applied to } A_1^\top,\dots,A_M^\top \text{ (which, by } \blkref{def_matrix_transpose} \text{, are elements of } \mathrm{Mat}(2,\mathbb{C}) \text{)})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\nu`),
        " is a bijection by ",
        ref("def_kronecker"),
        ", and every entry index in ",
        math(String.raw`\{1,\dots,2^M\}`),
        " can be written in the form ",
        math(String.raw`\nu(I)`),
        ", so this shows that all entries of both sides agree.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）に対応ブロックは無い。009 章（V の固有値）の実対称性の議論が" +
          "「テンソル積の転置は因子ごとの転置になる」を根拠なしに使っていたので、" +
          "クロネッカー積の成分の定義から証明できる主張としてここに置いた。",
        "式変形の書き方の統一（2026-08-10）。鎖と行末の (∵ …) は既にあったが、" +
          "引いたブロックへのラベル参照が無く、(∵ ⊠ の定義) がどのブロックを指すかが" +
          "式の中からは辿れなかった。式の直後に参照を置いた。" +
          "あわせて、最後の段が「ν は全単射だから」とだけ述べていたところを、" +
          "全単射性がどこで定めたものかと、そこから成分の番号がすべて尽くされることを書いた。" +
          "式変形の段は 1 つも増減しておらず、主張と証明の中身は変えていない。",
        "2026-09-01 の式変形統一で、四段の根拠を行中の \\quad (\\because …) から" +
          "行末の根拠列（aligned の &&）へ揃えた。式変形・根拠・段数・参照は変えていない。",
        "2026-11-01: 主張の中で定めていた 2^M 次の行列の転置と、証明が根拠にしていた 2 次の行列の転置を、" +
          "新しい定義 def_matrix_transpose（m 行 n 列の行列の転置）へ切り出し、第一行と第三行の根拠をそれへの参照にした。第二行と第四行の根拠に、定義をどの行列へ適用したかを書いた。" +
          "式変形の段と主張の中身は変えていない。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_transpose_of_matrix_sum",
    kind: "claim",
    title: { text: "The transpose of a sum of matrices is the sum of the transposes" },
    labels: ["transpose_of_matrix_sum"],
    lean: ["Ising2D.matrix_transpose_add", "Ising2D.matrix_transpose_add_apply"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`A, B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (the notation of ",
        ref("mat_mult"),
        "). The sum is that of ",
        ref("def_matrix_sum"),
        ", and the transpose is that of ",
        ref("def_matrix_transpose"),
        ". Then the equality",
      ]),
      displayMath(String.raw`(A + B)^\top = A^\top + B^\top`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(n,m,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`p \in \{1,\dots,n\}`),
        " and ",
        math(String.raw`q \in \{1,\dots,m\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((A + B)^\top\bigr)_{pq}
&= (A + B)_{qp}
&&\bigl(\because\ \blkref{def_matrix_transpose}\ (B \to A + B)\bigr)\\
&= A_{qp} + B_{qp}
&&\bigl(\because\ \blkref{def_matrix_sum}\ (i \to q,\ j \to p)\bigr)\\
&= \left(A^\top\right)_{pq} + \left(B^\top\right)_{pq}
&&\bigl(\because\ \blkref{def_matrix_transpose}\ (B \to A \text{ and } B \to B)\ \text{applied at 2 places}\bigr)\\
&= \left(A^\top + B^\top\right)_{pq}
&&\bigl(\because\ \blkref{def_matrix_sum}\ (m \to n,\ n \to m,\ A \to A^\top,\ B \to B^\top,\ i \to p,\ j \to q)\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 の結論が、S_1^{(+)}・S_2 の転置での対称性を「実係数の有限和」と名前だけで述べていたので、S_1^{(+)}・S_2 の転置の鎖が引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_transpose_of_matrix_scalar_multiple",
    kind: "claim",
    title: { text: "The transpose of a scalar multiple of a matrix is the scalar multiple of the transpose" },
    labels: ["transpose_of_matrix_scalar_multiple"],
    lean: ["Ising2D.matrix_transpose_smul", "Ising2D.matrix_transpose_smul_apply", "Ising2D.transpose_smul_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`c \in \mathbb{C}`),
        ", and ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (the notation of ",
        ref("mat_mult"),
        "). The scalar multiple is that of ",
        ref("def_matrix_scalar_multiple"),
        ", and the transpose is that of ",
        ref("def_matrix_transpose"),
        ". Then the equality",
      ]),
      displayMath(String.raw`(cA)^\top = c\,A^\top`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(n,m,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`p \in \{1,\dots,n\}`),
        " and ",
        math(String.raw`q \in \{1,\dots,m\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((cA)^\top\bigr)_{pq}
&= (cA)_{qp}
&&\bigl(\because\ \blkref{def_matrix_transpose}\ (B \to cA)\bigr)\\
&= c\,A_{qp}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ (a \to c,\ i \to q,\ j \to p)\bigr)\\
&= c\,\left(A^\top\right)_{pq}
&&\bigl(\because\ \blkref{def_matrix_transpose}\ (B \to A)\bigr)\\
&= \left(c\,A^\top\right)_{pq}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ (m \to n,\ n \to m,\ a \to c,\ A \to A^\top,\ i \to p,\ j \to q)\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 の S_1^{(+)}・S_2 の転置の鎖が、係数 K_1・K_2^* を転置の外へ出す段を引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_transpose_of_matrix_difference",
    kind: "claim",
    title: { text: "The transpose of a difference of matrices is the difference of the transposes" },
    labels: ["transpose_of_matrix_difference"],
    lean: ["Ising2D.matrix_transpose_sub", "Ising2D.matrix_transpose_sub_apply"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, p \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A, B \in \mathrm{Mat}(m,p,\mathbb{C})`),
        " (the notation of ",
        ref("mat_mult"),
        "). The difference is that of ",
        ref("def_matrix_difference"),
        ", and the transpose is that of ",
        ref("def_matrix_transpose"),
        ". Then",
      ]),
      displayMath(String.raw`(A - B)^\top = A^\top - B^\top`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(p,m,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`k \in \{1,\dots,p\}`),
        " and ",
        math(String.raw`i \in \{1,\dots,m\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((A - B)^\top\bigr)_{ki}
&= (A - B)_{ik}
&&\bigl(\because\ \blkref{def_matrix_transpose}\ (n \to p,\ B \to A - B,\ p \to k,\ q \to i\ \text{, substituted simultaneously})\bigr)\\
&= A_{ik} - B_{ik}
&&\bigl(\because\ \blkref{def_matrix_difference}\bigr)\\
&= \left(A^\top\right)_{ki} - \left(B^\top\right)_{ki}
&&\bigl(\because\ \blkref{def_matrix_transpose}\ (n \to p,\ B \to A \text{ and } B \to B,\ p \to k,\ q \to i\ \text{, substituted simultaneously})\ \text{applied at 2 places}\bigr)\\
&= \left(A^\top - B^\top\right)_{ki}
&&\bigl(\because\ \blkref{def_matrix_difference}\ (m \to p,\ p \to m,\ A \to A^\top,\ B \to B^\top,\ i \to k,\ k \to i)\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and the claim follows."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 の S_1^{(+)} = K_1Σσ^z_mσ^z_{m+1} − K_1G の転置の鎖が、差の転置を引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_transpose_of_finite_sum_of_matrices",
    kind: "claim",
    title: { text: "The transpose of a finite sum of matrices is the finite sum of the transposes" },
    labels: ["transpose_of_finite_sum_of_matrices"],
    lean: ["Ising2D.finite_sum_transpose_of_matrices", "Ising2D.finite_sum_transpose_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, r \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`X_1,\dots,X_r \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (the notation of ",
        ref("mat_mult"),
        "). The finite sum on the left-hand side is that of ",
        ref("def_finite_sum_of_matrices"),
        " (in ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        "), the finite sum on the right-hand side is that of ",
        ref("def_finite_sum_of_matrices"),
        " (in ",
        math(String.raw`\mathrm{Mat}(n,m,\mathbb{C})`),
        "), and the transpose is that of ",
        ref("def_matrix_transpose"),
        ". Then",
      ]),
      displayMath(String.raw`\Bigl(\sum_{j=1}^{r} X_j\Bigr)^\top = \sum_{j=1}^{r} X_j^\top`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We prove the claim by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{j=1}^{1} X_j\Bigr)^\top
&= X_1^\top
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)\\
&= \sum_{j=1}^{1} X_j^\top
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (m \to n,\ n \to m,\ X_j \to X_j^\top)\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming that the claim holds for ",
        math(String.raw`r`),
        ", for ",
        math(String.raw`X_1,\dots,X_{r+1} \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{j=1}^{r+1} X_j\Bigr)^\top
&= \Bigl(\Bigl(\sum_{j=1}^{r} X_j\Bigr) + X_{r+1}\Bigr)^\top
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\bigr)\\
&= \Bigl(\sum_{j=1}^{r} X_j\Bigr)^\top + X_{r+1}^\top
&&\bigl(\because\ \blkref{transpose_of_matrix_sum}\ (A \to \textstyle\sum_{j=1}^{r} X_j,\ B \to X_{r+1})\bigr)\\
&= \Bigl(\sum_{j=1}^{r} X_j^\top\Bigr) + X_{r+1}^\top
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \sum_{j=1}^{r+1} X_j^\top
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (m \to n,\ n \to m,\ X_j \to X_j^\top)\bigr)
\end{aligned}`),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 の S_1^{(+)}・S_2 の転置の鎖が、Σσ^x_m・Σσ^z_mσ^z_{m+1} の転置を各項の転置の和にする段を引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_transpose_of_matrix_product",
    kind: "claim",
    title: { text: "The transpose of a product of matrices is the product of the transposes in reverse order" },
    labels: ["transpose_of_matrix_product"],
    lean: ["Ising2D.matrix_transpose_mul", "Ising2D.matrix_transpose_mul_apply", "Ising2D.transpose_mul_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n, p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`B \in \mathrm{Mat}(n,p,\mathbb{C})`),
        " (the notation of ",
        ref("mat_mult"),
        "). The product is that of ",
        ref("mat_mult"),
        ", and the transpose is that of ",
        ref("def_matrix_transpose"),
        ". Then",
      ]),
      displayMath(String.raw`(AB)^\top = B^\top A^\top`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(p,m,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`k \in \{1,\dots,p\}`),
        " and ",
        math(String.raw`l \in \{1,\dots,m\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((AB)^\top\bigr)_{kl}
&= (AB)_{lk}
&&\bigl(\because\ \blkref{def_matrix_transpose}\ (n \to p,\ B \to AB,\ p \to k,\ q \to l\ \text{, substituted simultaneously})\bigr)\\
&= \sum_{j=1}^{n} A_{lj}\,B_{jk}
&&\bigl(\because\ \blkref{mat_mult}\ (i \to l)\bigr)\\
&= \sum_{j=1}^{n} \left(A^\top\right)_{jl}\left(B^\top\right)_{kj}
&&\bigl(\because\ \blkref{def_matrix_transpose}\ \text{applied simultaneously at 2 places in each term: to }A_{lj}\ \text{with}\ (B \to A,\ p \to j,\ q \to l)\text{, to }B_{jk}\ \text{with}\ (m \to n,\ n \to p,\ B \to B,\ p \to k,\ q \to j)\text{ (each substituted simultaneously)}\bigr)\\
&= \sum_{j=1}^{n} \left(B^\top\right)_{kj}\left(A^\top\right)_{jl}
&&\bigl(\because\ \mathbb{C}\ \text{: commutativity of multiplication }\blkref{complex_numbers_form_a_field}\ \text{applied to each term simultaneously}\bigr)\\
&= \left(B^\top A^\top\right)_{kl}
&&\bigl(\because\ \blkref{mat_mult}\ (m \to p,\ p \to m,\ A \to B^\top,\ B \to A^\top,\ i \to k,\ k \to l)\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and the claim follows."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。W_is_real_symmetric_positive_definite の実対称性の鎖が「転置の積の法則 (ABC)^⊤ = C^⊤B^⊤A^⊤」を名前だけで引いていたので、それを 2 つの因子の積について述べた主張として足した。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_matrix_with_real_entries",
    kind: "definition",
    title: { text: "Matrices with all entries real" },
    labels: ["def_matrix_with_real_entries"],
    lean: ["Ising2D.MatrixHasRealEntries"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (the notation of ",
        ref("mat_mult"),
        "). We say that ",
        math(String.raw`B`),
        " **has all entries real** if for all ",
        math(String.raw`p \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`q \in \{1,\dots,n\}`),
        " the equality",
      ]),
      displayMath(String.raw`B_{pq} = r_{\mathbb{C}}`),
      paragraph([
        "holds for some ",
        math(String.raw`r \in \mathbb{R}`),
        ". Here ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric・def_hermitian_positive_definite の最後の注意・epsilon_is_real_symmetric が「成分がすべて実数」を定義なしに使っていたので、inclusion_rr_to_cc の像に入ることとして定めた（def_hermitian_positive_definite の「z ∈ ℝ_{>0}」の略記と同じ読み方）。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_real_matrix_of_real_entry_matrix",
    kind: "definition",
    title: { text: "Map from complex matrices with all entries real to real matrices" },
    labels: ["def_real_matrix_of_real_entry_matrix"],
    lean: ["Ising2D.realMatrixOfRealEntries", "Ising2D.ofReal_realMatrixOfRealEntries_apply", "Ising2D.realMatrixOfRealEntries_apply_eq"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n \in \mathbb{Z}_{\geq 1}`),
        ". ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{R})`),
        " is the set of matrices with ",
        math(String.raw`m`),
        " rows and ",
        math(String.raw`n`),
        " columns whose entries ",
        math(String.raw`P_{pq}`),
        " (",
        math(String.raw`p \in \{1,\dots,m\}`),
        ", ",
        math(String.raw`q \in \{1,\dots,n\}`),
        ") are real numbers, and ",
        math(String.raw`\mathrm{Mat}(n,\mathbb{R}) := \mathrm{Mat}(n,n,\mathbb{R})`),
        ". The set of elements of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        " (the notation of ",
        ref("mat_mult"),
        ") that have all entries real in the sense of ",
        ref("def_matrix_with_real_entries"),
        " is denoted by",
      ]),
      displayMath(String.raw`\mathrm{Mat}^{\mathrm{re}}(m,n,\mathbb{C}) := \left\{\, B \in \mathrm{Mat}(m,n,\mathbb{C}) \ \middle|\ B\ \text{has all entries real} \,\right\}`),
      paragraph([
        ". For ",
        math(String.raw`B \in \mathrm{Mat}^{\mathrm{re}}(m,n,\mathbb{C})`),
        " and ",
        math(String.raw`p \in \{1,\dots,m\}`),
        ", ",
        math(String.raw`q \in \{1,\dots,n\}`),
        ", an ",
        math(String.raw`r \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`B_{pq} = r_{\mathbb{C}}`),
        " exists by ",
        ref("def_matrix_with_real_entries"),
        ", and if ",
        math(String.raw`r, r' \in \mathbb{R}`),
        " both satisfy it, then ",
        math(String.raw`r_{\mathbb{C}} = B_{pq} = r'_{\mathbb{C}}`),
        ", so ",
        math(String.raw`r = r'`),
        " by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to r,\ b \to r'`),
        "). We write this ",
        math(String.raw`r`),
        " as ",
        math(String.raw`w_{pq}(B) \in \mathbb{R}`),
        " and define the map",
      ]),
      displayMath(String.raw`\varrho^{m,n}_{\mathbb{C}\to\mathbb{R}} : \mathrm{Mat}^{\mathrm{re}}(m,n,\mathbb{C}) \to \mathrm{Mat}(m,n,\mathbb{R}), \qquad
\bigl(\varrho^{m,n}_{\mathbb{C}\to\mathbb{R}}(B)\bigr)_{pq} := w_{pq}(B)`),
      paragraph([
        ". As shorthand we write ",
        math(String.raw`B_{\mathbb{R}} := \varrho^{m,n}_{\mathbb{C}\to\mathbb{R}}(B)`),
        ". By the choice of ",
        math(String.raw`w_{pq}(B)`),
        ", for all ",
        math(String.raw`p, q`),
        " we have",
      ]),
      displayMath(String.raw`\bigl((B_{\mathbb{R}})_{pq}\bigr)_{\mathbb{C}} = B_{pq}`),
      paragraph([
        ". Here ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06: 原文（Typst）に対応ブロックは無い。def_rayleigh_sup が「W は実行列とみなせる」と、成分がすべて実数の複素行列 W を実数の行列として扱っていた（同一視）。証明の書き方の「同一視は写像を定義してからでないとできない」に従い、その行き来の写像に名前を付けて定めた。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_kronecker_of_real_entry_matrices_has_real_entries",
    kind: "claim",
    title: { text: "A Kronecker product of matrices with all entries real has all entries real" },
    labels: ["kronecker_of_real_entry_matrices_has_real_entries"],
    lean: ["Ising2D.siteProd_hasRealEntries"],
    statement: [
      paragraph([
        "With the notation of ",
        ref("def_kronecker"),
        ", if ",
        math(String.raw`A_1,\dots,A_M \in \mathrm{Mat}(2,\mathbb{C})`),
        " have all entries real (",
        ref("def_matrix_with_real_entries"),
        " with ",
        math(String.raw`m = n = 2`),
        "), then ",
        math(String.raw`A_1\boxtimes\cdots\boxtimes A_M \in \mathrm{Mat}(2^M,\mathbb{C})`),
        " also has all entries real (",
        ref("def_matrix_with_real_entries"),
        " with ",
        math(String.raw`m = n = 2^M`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Take arbitrary ",
        math(String.raw`I=(i_1,\dots,i_M),\ J=(j_1,\dots,j_M)\in\mathcal{I}_M`),
        ". For each ",
        math(String.raw`k \in \{1,\dots,M\}`),
        ", by the assumption (",
        ref("def_matrix_with_real_entries"),
        " with ",
        math(String.raw`B \to A_k,\ p \to i_k,\ q \to j_k`),
        ") there is an ",
        math(String.raw`r_k \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`(A_k)_{i_kj_k} = (r_k)_{\mathbb{C}}`),
        ". By ",
        ref("finite_product_of_real_inclusions_is_real"),
        " (",
        math(String.raw`m \to M,\ j \to k,\ z_j \to (A_k)_{i_kj_k},\ r_j \to r_k`),
        "), taking an ",
        math(String.raw`r \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`\prod_{k=1}^{M}(A_k)_{i_kj_k} = r_{\mathbb{C}}`),
        ", we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(A_1\boxtimes\cdots\boxtimes A_M\right)_{\nu(I),\nu(J)}
&= \prod_{k=1}^{M}(A_k)_{i_kj_k}
&&(\because \blkref{def_kronecker} \text{ applied to } A_1,\dots,A_M \text{}) \\
&= r_{\mathbb{C}}
&&(\because r \text{: its choice})
\end{aligned}`,
      ),
      paragraph([
        ". Since ",
        math(String.raw`\nu`),
        " is a bijection by ",
        ref("def_kronecker"),
        " and every entry index in ",
        math(String.raw`\{1,\dots,2^M\}`),
        " can be written in the form ",
        math(String.raw`\nu(I)`),
        ", the condition of ",
        ref("def_matrix_with_real_entries"),
        " has been shown for all entries of ",
        math(String.raw`A_1\boxtimes\cdots\boxtimes A_M`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 と epsilon_is_real_symmetric の証明が「クロネッカー積の成分は各因子の成分の積だから実」を名前だけで述べていたので、引けるよう足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_real_scalar_multiple_of_real_entry_matrix_has_real_entries",
    kind: "claim",
    title: { text: "A real multiple of a matrix with all entries real has all entries real" },
    labels: ["real_scalar_multiple_of_real_entry_matrix_has_real_entries"],
    lean: ["Ising2D.real_smul_hasRealEntries", "Ising2D.real_smul_hasRealEntries_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`c \in \mathbb{R}`),
        ", and let ",
        math(String.raw`B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " have all entries real (",
        ref("def_matrix_with_real_entries"),
        "). Then ",
        math(String.raw`c_{\mathbb{C}}B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (the scalar multiple of ",
        ref("def_matrix_scalar_multiple"),
        "; ",
        math(String.raw`c_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ") also has all entries real.",
      ]),
    ],
    proof: [
      paragraph([
        "Take arbitrary ",
        math(String.raw`p \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`q \in \{1,\dots,n\}`),
        ". By the assumption (",
        ref("def_matrix_with_real_entries"),
        ") there is an ",
        math(String.raw`s \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`B_{pq} = s_{\mathbb{C}}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(c_{\mathbb{C}}B)_{pq}
&= c_{\mathbb{C}}\,B_{pq}
&&(\because \blkref{def_matrix_scalar_multiple}\ (a \to c_{\mathbb{C}},\ A \to B,\ i \to p,\ j \to q)) \\
&= c_{\mathbb{C}}\,s_{\mathbb{C}}
&&(\because s \text{: its choice}) \\
&= (cs)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}\ (a \to c,\ b \to s))
\end{aligned}`,
      ),
      paragraph([
        "Taking ",
        math(String.raw`r := cs \in \mathbb{R}`),
        ", we have ",
        math(String.raw`(c_{\mathbb{C}}B)_{pq} = r_{\mathbb{C}}`),
        ", and since ",
        math(String.raw`p, q`),
        " are arbitrary, the condition of ",
        ref("def_matrix_with_real_entries"),
        " holds.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 の G の成分の実性の鎖が、G = (-1)_ℂ(R^y⊠σ^x⊠⋯⊠σ^x⊠R^y) から G の成分が実であることを引くために足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_sum_of_real_entry_matrices_has_real_entries",
    kind: "claim",
    title: { text: "A sum of matrices with all entries real has all entries real" },
    labels: ["sum_of_real_entry_matrices_has_real_entries"],
    lean: ["Ising2D.matrix_add_hasRealEntries"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`A, B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " have all entries real (",
        ref("def_matrix_with_real_entries"),
        "). Then ",
        math(String.raw`A + B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (the sum of ",
        ref("def_matrix_sum"),
        ") also has all entries real.",
      ]),
    ],
    proof: [
      paragraph([
        "Take arbitrary ",
        math(String.raw`p \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`q \in \{1,\dots,n\}`),
        ". By the assumption (",
        ref("def_matrix_with_real_entries"),
        ") there are an ",
        math(String.raw`s \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`A_{pq} = s_{\mathbb{C}}`),
        " and a ",
        math(String.raw`t \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`B_{pq} = t_{\mathbb{C}}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(A + B)_{pq}
&= A_{pq} + B_{pq}
&&(\because \blkref{def_matrix_sum}\ (i \to p,\ j \to q)) \\
&= s_{\mathbb{C}} + t_{\mathbb{C}}
&&(\because s, t \text{: their choice}) \\
&= (s, 0) + (t, 0)
&&(\because \blkref{inclusion_rr_to_cc}\ \text{applied at 2 places simultaneously}) \\
&= (s + t,\ 0 + 0)
&&(\because \blkref{definition_of_cc}\ \text{: sum}) \\
&= (s + t,\ 0)
&&(\because \mathbb{R}\ \text{:}\ 0 + 0 = 0) \\
&= (s + t)_{\mathbb{C}}
&&(\because \blkref{inclusion_rr_to_cc})
\end{aligned}`,
      ),
      paragraph([
        "Taking ",
        math(String.raw`r := s + t \in \mathbb{R}`),
        ", we have ",
        math(String.raw`(A + B)_{pq} = r_{\mathbb{C}}`),
        ", and since ",
        math(String.raw`p, q`),
        " are arbitrary, the condition of ",
        ref("def_matrix_with_real_entries"),
        " holds.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 の結論が「実係数の有限和なので成分がすべて実数」と名前だけで述べていたのを、成分が実の行列の和・差・有限和の主張を引く形にするために足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_difference_of_real_entry_matrices_has_real_entries",
    kind: "claim",
    title: { text: "A difference of matrices with all entries real has all entries real" },
    labels: ["difference_of_real_entry_matrices_has_real_entries"],
    lean: ["Ising2D.matrix_sub_hasRealEntries", "Ising2D.matrix_sub_eq_add_real_neg_one_smul", "Ising2D.sub_hasRealEntries_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`A, B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " have all entries real (",
        ref("def_matrix_with_real_entries"),
        "). Then ",
        math(String.raw`A - B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (the difference of ",
        ref("def_matrix_difference"),
        ") also has all entries real.",
      ]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
A - B
&= A + (-B)
&&(\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= A + (-1_{\mathbb{C}})B
&&(\because \blkref{negation_is_scalar_multiple_by_minus_one}\ (A \to B)) \\
&= A + (-1)_{\mathbb{C}}B
&&(\because \blkref{inclusion_rr_to_cc} \text{: the shorthand } -1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(-1))
\end{aligned}`,
      ),
      paragraph([
        "holds. Since all entries of ",
        math(String.raw`B`),
        " are real, all entries of ",
        math(String.raw`(-1)_{\mathbb{C}}B`),
        " are real by ",
        ref("real_scalar_multiple_of_real_entry_matrix_has_real_entries"),
        " (",
        math(String.raw`c \to -1`),
        "). Since all entries of ",
        math(String.raw`A`),
        " are also real, all entries of ",
        math(String.raw`A + (-1)_{\mathbb{C}}B`),
        " are real by ",
        ref("sum_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`B \to (-1)_{\mathbb{C}}B`),
        "). By the chain above, all entries of ",
        math(String.raw`A - B`),
        " are real.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 の結論で、S_1^{(+)} = (K_1)_ℂΣσ^zσ^z − (K_1)_ℂG の成分が実であることを引くために足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_finite_sum_of_real_entry_matrices_has_real_entries",
    kind: "claim",
    title: { text: "A finite sum of matrices with all entries real has all entries real" },
    labels: ["finite_sum_of_real_entry_matrices_has_real_entries"],
    lean: ["Ising2D.finite_sum_hasRealEntries"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n,r \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`X_1,\dots,X_r \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " have all entries real (",
        ref("def_matrix_with_real_entries"),
        "). Then ",
        math(String.raw`\sum_{j=1}^{r} X_j \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " (the finite sum of ",
        ref("def_finite_sum_of_matrices"),
        ") also has all entries real.",
      ]),
    ],
    proof: [
      paragraph([
        "We prove the claim by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(
        String.raw`\sum_{j=1}^{1} X_j = X_1
\qquad (\because \blkref{def_finite_sum_of_matrices})`,
      ),
      paragraph([
        "holds, and all entries of ",
        math(String.raw`X_1`),
        " are real (assumption). Assume that the claim holds for ",
        math(String.raw`r`),
        ", and take ",
        math(String.raw`X_1,\dots,X_{r+1} \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " with all entries real.",
      ]),
      displayMath(
        String.raw`\sum_{j=1}^{r+1} X_j = \Bigl(\sum_{j=1}^{r} X_j\Bigr) + X_{r+1}
\qquad (\because \blkref{def_finite_sum_of_matrices})`,
      ),
      paragraph([
        "holds. By the induction hypothesis all entries of ",
        math(String.raw`\sum_{j=1}^{r} X_j`),
        " are real, and all entries of ",
        math(String.raw`X_{r+1}`),
        " are also real (assumption), so all entries of ",
        math(String.raw`\sum_{j=1}^{r+1} X_j`),
        " are real by ",
        ref("sum_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`A \to \sum_{j=1}^{r} X_j,\ B \to X_{r+1}`),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 3 の結論で、Σσ_m^x・Σσ_m^zσ_{m+1}^z の成分が実であることを引くために足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_product_of_real_entry_matrices_has_real_entries",
    kind: "claim",
    title: { text: "A product of matrices with all entries real has all entries real" },
    labels: ["product_of_real_entry_matrices_has_real_entries"],
    lean: ["Ising2D.matrix_mul_hasRealEntries", "Ising2D.matrix_mul_hasRealEntries_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n,p \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " and ",
        math(String.raw`B \in \mathrm{Mat}(n,p,\mathbb{C})`),
        " have all entries real (",
        ref("def_matrix_with_real_entries"),
        "). Then ",
        math(String.raw`AB \in \mathrm{Mat}(m,p,\mathbb{C})`),
        " (the product of ",
        ref("mat_mult"),
        ") also has all entries real.",
      ]),
    ],
    proof: [
      paragraph([
        "Take arbitrary ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ". By the assumption (",
        ref("def_matrix_with_real_entries"),
        "), for each ",
        math(String.raw`j \in \{1,\dots,n\}`),
        " there are an ",
        math(String.raw`s_j \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`A_{ij} = (s_j)_{\mathbb{C}}`),
        " and a ",
        math(String.raw`t_j \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`B_{jk} = (t_j)_{\mathbb{C}}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(AB)_{ik}
&= \sum_{j=1}^{n} A_{ij}B_{jk}
&&(\because \blkref{mat_mult}) \\
&= \sum_{j=1}^{n} (s_j)_{\mathbb{C}}\,(t_j)_{\mathbb{C}}
&&(\because s_j, t_j \text{: their choice}) \\
&= \sum_{j=1}^{n} (s_jt_j)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}\ (a \to s_j,\ b \to t_j)\ \text{applied simultaneously to the}\ n\ \text{terms}) \\
&= \Bigl(\sum_{j=1}^{n} s_jt_j\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_finite_sum}\ (m \to n,\ r_j \to s_jt_j))
\end{aligned}`),
      paragraph([
        "holds, and ",
        math(String.raw`\sum_{j=1}^{n} s_jt_j \in \mathbb{R}`),
        " (",
        ref("def_finite_sum_of_real_numbers"),
        "). Since ",
        math(String.raw`i, k`),
        " are arbitrary, the condition of ",
        ref("def_matrix_with_real_entries"),
        " holds.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: 原文（Typst）に対応ブロックは無い。trace_power_upper_bound の証明が W の冪の成分を実数として読むのに、成分が実の行列の積の成分が実であることを述べる主張が本文に無かったので足した（power_of_real_symmetric_complex_matrix_is_real_symmetric から引く）。数値検証: sagemath/check/product_of_real_entry_matrices_has_real_entries/。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_real_matrix_product",
    kind: "definition",
    title: { text: "Product of real matrices" },
    labels: ["def_real_matrix_product"],
    lean: ["Ising2D.realMatrix_fin_mul_apply", "Ising2D.realMatrix_conf_mul_apply_eq_def_real_matrix_product", "Ising2D.realMatrix_conf_mul_apply"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n,p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`P \in \mathrm{Mat}(m,n,\mathbb{R})`),
        ", and ",
        math(String.raw`Q \in \mathrm{Mat}(n,p,\mathbb{R})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "). We define the product ",
        math(String.raw`PQ \in \mathrm{Mat}(m,p,\mathbb{R})`),
        " entrywise by",
      ]),
      displayMath(String.raw`(PQ)_{ik} := \sum_{j=1}^{n} P_{ij}\,Q_{jk}
\qquad (i \in \{1,\dots,m\},\ k \in \{1,\dots,p\})`),
      paragraph([
        ". The right-hand side is a finite sum of ",
        math(String.raw`n`),
        " real numbers (",
        ref("def_finite_sum_of_real_numbers"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。mat_mult は係数が ℂ の行列の積だけを定めており、W_ℝ のような実数の行列の積と、def_exp (1) の K = ℝ の冪の積を定めるブロックが無かったので足した。式は mat_mult と同じで、和が実数の有限和である。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_real_matrix_vector_product",
    kind: "definition",
    title: { text: "Product of a real matrix and a real vector" },
    labels: ["def_real_matrix_vector_product"],
    lean: ["Ising2D.realMatrix_conf_mulVec_apply_eq_def_real_matrix_vector_product", "Ising2D.realMatrix_conf_mulVec_apply"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`P \in \mathrm{Mat}(m,n,\mathbb{R})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "), and ",
        math(String.raw`x = (x_1,\dots,x_n) \in \mathbb{R}^n`),
        " (an ",
        math(String.raw`n`),
        "-tuple of real numbers). We define the product ",
        math(String.raw`Px \in \mathbb{R}^m`),
        " entrywise by",
      ]),
      displayMath(String.raw`(Px)_{i} := \sum_{j=1}^{n} P_{ij}\,x_{j}
\qquad (i \in \{1,\dots,m\})`),
      paragraph([
        ". The right-hand side is a finite sum of ",
        math(String.raw`n`),
        " real numbers (",
        ref("def_finite_sum_of_real_numbers"),
        "). We do not treat ",
        math(String.raw`x`),
        " as a matrix; the product is a single map defined by this formula.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。trace_power_upper_bound の (W_ℝ)^a e_k は、係数が ℂ の行列の積 mat_mult（数ベクトルを n 行 1 列の行列とみなす）の成分の式で読んでいた。実数の行列と実数のベクトルの積を定めるブロックが無かったので足した。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_real_vector_inclusion",
    kind: "definition",
    title: { text: "Inclusion of real vectors into complex vectors" },
    labels: ["def_real_vector_inclusion"],
    lean: ["Ising2D.cvec", "Ising2D.cvec_apply"],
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
        math(String.raw`\mathbb{C}^n`),
        " is the set of ",
        math(String.raw`n`),
        "-tuples of complex numbers. We define the map that applies ",
        math(String.raw`\iota_{\mathbb{R}\to\mathbb{C}}`),
        " of ",
        ref("inclusion_rr_to_cc"),
        " entrywise,",
      ]),
      displayMath(String.raw`\iota^{n}_{\mathbb{R}\to\mathbb{C}} : \mathbb{R}^n \to \mathbb{C}^n, \qquad
\bigl(\iota^{n}_{\mathbb{R}\to\mathbb{C}}(x)\bigr)_i := (x_i)_{\mathbb{C}}
\qquad (i \in \{1,\dots,n\})`),
      paragraph([
        ". Here ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_sector_rayleigh_sup は実数のベクトルを 𝓕^{(+)}（複素数のベクトルの集合）の元として扱い（𝓕^{(+)} ∩ ℝ^{2^{M_col}}）、c_plus_equals_Lambda_half_integer は証明の準備で同じ写像 ι^n を置いていた。実数のベクトルと複素数のベクトルを行き来する写像に名前を付けるために足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_real_vector_inclusion_is_injective",
    kind: "claim",
    title: { tex: String.raw`\iota^{n}_{\mathbb{R}\to\mathbb{C}}\ \text{is injective}` },
    labels: ["real_vector_inclusion_is_injective"],
    lean: ["Ising2D.real_vector_inclusion_is_injective"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ". If ",
        math(String.raw`x, y \in \mathbb{R}^n`),
        " satisfy ",
        math(String.raw`\iota^{n}_{\mathbb{R}\to\mathbb{C}}(x) = \iota^{n}_{\mathbb{R}\to\mathbb{C}}(y)`),
        " for ",
        math(String.raw`\iota^{n}_{\mathbb{R}\to\mathbb{C}}`),
        " of ",
        ref("def_real_vector_inclusion"),
        ", then ",
        math(String.raw`x = y`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`i \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(x_i)_{\mathbb{C}}
&= \bigl(\iota^{n}_{\mathbb{R}\to\mathbb{C}}(x)\bigr)_i
  &&\bigl(\because\ \blkref{def_real_vector_inclusion}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\iota^{n}_{\mathbb{R}\to\mathbb{C}}(y)\bigr)_i
  &&\bigl(\because\ \text{assumption}\bigr)\\
&= (y_i)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_real_vector_inclusion}\ (x \to y)\bigr)
\end{aligned}`),
      paragraph([
        "Hence ",
        math(String.raw`x_i = y_i`),
        " by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to x_i,\ b \to y_i`),
        "). Since ",
        math(String.raw`i`),
        " is arbitrary, ",
        math(String.raw`x = y`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_real_vector_inclusion とともに足した（c_plus_equals_Lambda_half_integer の証明の準備は、同じ事実を「(·)_ℂ の単射性」と呼んで使っている）。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_real_vector_inclusion_intertwines_matrix_vector_product",
    kind: "claim",
    title: { tex: String.raw`\iota^{m}_{\mathbb{R}\to\mathbb{C}}(B_{\mathbb{R}}x) = B\,\iota^{n}_{\mathbb{R}\to\mathbb{C}}(x)` },
    labels: ["real_vector_inclusion_intertwines_matrix_vector_product"],
    lean: ["Ising2D.real_vector_inclusion_intertwines_matrix_vector_product"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`B \in \mathrm{Mat}^{\mathrm{re}}(m,n,\mathbb{C})`),
        ", ",
        math(String.raw`B_{\mathbb{R}} := \varrho^{m,n}_{\mathbb{C}\to\mathbb{R}}(B) \in \mathrm{Mat}(m,n,\mathbb{R})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "), and ",
        math(String.raw`x \in \mathbb{R}^n`),
        ". For the product ",
        math(String.raw`B_{\mathbb{R}}x \in \mathbb{R}^m`),
        " of ",
        ref("def_real_matrix_vector_product"),
        " and the product ",
        math(String.raw`B\,\iota^{n}_{\mathbb{R}\to\mathbb{C}}(x) \in \mathbb{C}^m`),
        " of ",
        ref("mat_mult"),
        ",",
      ]),
      displayMath(String.raw`\iota^{m}_{\mathbb{R}\to\mathbb{C}}(B_{\mathbb{R}}x) = B\,\iota^{n}_{\mathbb{R}\to\mathbb{C}}(x)`),
      paragraph([
        "holds. Here ",
        math(String.raw`\iota^{m}_{\mathbb{R}\to\mathbb{C}}`),
        " and ",
        math(String.raw`\iota^{n}_{\mathbb{R}\to\mathbb{C}}`),
        " are the maps of ",
        ref("def_real_vector_inclusion"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(\iota^{m}_{\mathbb{R}\to\mathbb{C}}(B_{\mathbb{R}}x)\bigr)_i
&= \bigl((B_{\mathbb{R}}x)_i\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_real_vector_inclusion}\ (n \to m,\ x \to B_{\mathbb{R}}x)\bigr)\\
&= \Bigl(\sum_{j=1}^{n} (B_{\mathbb{R}})_{ij}\,x_j\Bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (P \to B_{\mathbb{R}})\bigr)\\
&= \sum_{j=1}^{n} \bigl((B_{\mathbb{R}})_{ij}\,x_j\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m \to n,\ r_j \to (B_{\mathbb{R}})_{ij}\,x_j)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \sum_{j=1}^{n} \bigl((B_{\mathbb{R}})_{ij}\bigr)_{\mathbb{C}}\,(x_j)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to (B_{\mathbb{R}})_{ij},\ b \to x_j)\ \text{from the right-hand side to the left-hand side, applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sum_{j=1}^{n} B_{ij}\,(x_j)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_real_matrix_of_real_entry_matrix}\ \text{:}\ \bigl((B_{\mathbb{R}})_{pq}\bigr)_{\mathbb{C}} = B_{pq}\ (p \to i,\ q \to j)\ \text{applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sum_{j=1}^{n} B_{ij}\,\bigl(\iota^{n}_{\mathbb{R}\to\mathbb{C}}(x)\bigr)_j
  &&\bigl(\because\ \blkref{def_real_vector_inclusion}\ (i \to j)\ \text{from the right-hand side to the left-hand side, applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \bigl(B\,\iota^{n}_{\mathbb{R}\to\mathbb{C}}(x)\bigr)_i
  &&\bigl(\because\ \blkref{mat_mult}\ (A \to B,\ a \to \iota^{n}_{\mathbb{R}\to\mathbb{C}}(x))\ \text{from the right-hand side to the left-hand side}\bigr)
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
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。成分がすべて実数の複素行列 ε の固有値 +1 の固有ベクトルのうち実数のもの（def_sector_rayleigh_sup の 𝓕^{(+)} ∩ ℝ^{2^{M_col}}）を、実数の行列 ε_ℝ := ϱ(ε) の式 ε_ℝx = x へ言い換えるために足した。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_real_identity_matrix",
    kind: "definition",
    title: { text: "Real identity matrix" },
    labels: ["def_real_identity_matrix"],
    lean: ["Ising2D.realMatrix_fin_one_apply", "Ising2D.realMatrix_conf_one_apply_eq_def_real_identity_matrix", "Ising2D.realMatrix_conf_one_apply"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ". We define ",
        math(String.raw`I_{\mathrm{Mat}(n,\mathbb{R})} \in \mathrm{Mat}(n,\mathbb{R})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        ") by setting, for ",
        math(String.raw`s, t \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\left(I_{\mathrm{Mat}(n,\mathbb{R})}\right)_{st} := \begin{cases} 1 & (s = t) \\ 0 & (s \neq t) \end{cases} \in \mathbb{R}`),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_identity_matrix は係数が ℂ の単位行列だけを定めており、def_exp (1) の K = ℝ の A^0 := I を定めるブロックが無かったので足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_real_matrix_vector_product_is_associative",
    kind: "claim",
    title: { text: "Associativity of the product of real matrices and the product with a real vector" },
    labels: ["real_matrix_vector_product_is_associative"],
    lean: ["Ising2D.real_matrix_vector_product_is_associative"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n,p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`P \in \mathrm{Mat}(m,n,\mathbb{R})`),
        ", ",
        math(String.raw`Q \in \mathrm{Mat}(n,p,\mathbb{R})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "), and ",
        math(String.raw`x \in \mathbb{R}^p`),
        ". Then",
      ]),
      displayMath(String.raw`(PQ)\,x = P\,(Qx)`),
      paragraph([
        "holds. Here ",
        math(String.raw`PQ \in \mathrm{Mat}(m,p,\mathbb{R})`),
        " is the product of ",
        ref("def_real_matrix_product"),
        ", and the products of a matrix and a vector ",
        math(String.raw`(PQ)x \in \mathbb{R}^m`),
        ", ",
        math(String.raw`Qx \in \mathbb{R}^n`),
        ", and ",
        math(String.raw`P(Qx) \in \mathbb{R}^m`),
        " are those of ",
        ref("def_real_matrix_vector_product"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathbb{R}^m`),
        " (",
        math(String.raw`m`),
        "-tuples of real numbers), so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((PQ)x\bigr)_i
&= \sum_{k=1}^{p} (PQ)_{ik}\,x_k
&&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m \to m,\ n \to p,\ P \to PQ,\ x \to x)\bigr)\\
&= \sum_{k=1}^{p} \Bigl(\sum_{j=1}^{n} P_{ij}\,Q_{jk}\Bigr) x_k
&&\bigl(\because\ \blkref{def_real_matrix_product}\ (P \to P,\ Q \to Q)\ \text{applied to}\ (PQ)_{ik}\ \text{in each of the }p\ \text{terms simultaneously}\bigr)\\
&= \sum_{k=1}^{p} x_k \Bigl(\sum_{j=1}^{n} P_{ij}\,Q_{jk}\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication, applied simultaneously to the}\ p\ \text{terms}\bigr)\\
&= \sum_{k=1}^{p} \sum_{j=1}^{n} x_k\,(P_{ij}\,Q_{jk})
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to n,\ c \to x_k,\ (x_1,\dots,x_n) \to (P_{i1}Q_{1k},\dots,P_{in}Q_{nk}))\ \text{from the right-hand side to the left-hand side, applied simultaneously to the }p\ \text{terms}\bigr)\\
&= \sum_{k=1}^{p} \sum_{j=1}^{n} (P_{ij}\,Q_{jk})\,x_k
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication, applied simultaneously to the}\ np\ \text{terms}\bigr)\\
&= \sum_{k=1}^{p} \sum_{j=1}^{n} P_{ij}\,(Q_{jk}\,x_k)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication, applied simultaneously to the}\ np\ \text{terms}\bigr)\\
&= \sum_{j=1}^{n} \sum_{k=1}^{p} P_{ij}\,(Q_{jk}\,x_k)
&&\bigl(\because\ \blkref{finite_double_sum_of_real_numbers_interchange}\ (n_1 \to p,\ n_2 \to n,\ c_{k,l} \to P_{il}\,(Q_{lk}\,x_k))\bigr)\\
&= \sum_{j=1}^{n} P_{ij} \Bigl(\sum_{k=1}^{p} Q_{jk}\,x_k\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to p,\ c \to P_{ij},\ (x_1,\dots,x_p) \to (Q_{j1}x_1,\dots,Q_{jp}x_p))\ \text{applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sum_{j=1}^{n} P_{ij}\,(Qx)_j
&&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m \to n,\ n \to p,\ P \to Q,\ x \to x)\ \text{from the right-hand side to the left-hand side, applied simultaneously to the }n\ \text{terms}\bigr)\\
&= \bigl(P(Qx)\bigr)_i
&&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m \to m,\ n \to n,\ P \to P,\ x \to Qx)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`i`),
        " is arbitrary, all entries of the two elements of ",
        math(String.raw`\mathbb{R}^m`),
        " are equal, and ",
        math(String.raw`(PQ)x = P(Qx)`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。rayleigh_bounds_operator_norm の帰納法の段 ((W_ℝ)^kW_ℝ)x = (W_ℝ)^k(W_ℝx) が、係数が ℂ の行列の積の結合律 mat_mult_associative（数ベクトルを n 行 1 列の行列とみなす）を実数の行列とベクトルへ当てていたので、def_real_matrix_product と def_real_matrix_vector_product の積について足した。有限和の順序の入れ替えは finite_double_sum_of_real_numbers_interchange を引く（2026-11-06 に足した主張）。数値検証: sagemath/check/real_matrix_vector_product_is_associative/。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_real_identity_matrix_is_left_unit_of_real_matrix_vector_product",
    kind: "claim",
    title: { text: "Multiplying a real vector by the real identity matrix does not change it" },
    labels: ["real_identity_matrix_is_left_unit_of_real_matrix_vector_product"],
    lean: ["Ising2D.real_identity_matrix_is_left_unit_of_real_matrix_vector_product"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`x \in \mathbb{R}^n`),
        ". With ",
        math(String.raw`I_{\mathrm{Mat}(n,\mathbb{R})}`),
        " the identity matrix of ",
        ref("def_real_identity_matrix"),
        ",",
      ]),
      displayMath(String.raw`I_{\mathrm{Mat}(n,\mathbb{R})}\,x = x`),
      paragraph([
        "holds. The product on the left-hand side is that of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m \to n,\ n \to n,\ P \to I_{\mathrm{Mat}(n,\mathbb{R})}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{R})}`),
        ", and let ",
        math(String.raw`r_{\mathbb{C}}`),
        " be the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ". Both sides are elements of ",
        math(String.raw`\mathbb{R}^n`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,n\}`),
        ". For ",
        math(String.raw`j \in \{1,\dots,n\}`),
        " put ",
        math(String.raw`r_j := I_{ij}\,x_j \in \mathbb{R}`),
        ". For ",
        math(String.raw`j \neq i`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(r_j)_{\mathbb{C}}
&= (I_{ij}\,x_j)_{\mathbb{C}}
&&\bigl(\because\ r_j := I_{ij}\,x_j\bigr)\\
&= (0\cdot x_j)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_real_identity_matrix}\ (s \to i,\ t \to j,\ i \neq j)\bigr)\\
&= (0)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to x_j)\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{: the shorthand}\ 0_{\mathbb{C}} = (0)_{\mathbb{C}}\bigr)
\end{aligned}`),
      paragraph([
        "holds, and for ",
        math(String.raw`j = i`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
r_i
&= I_{ii}\,x_i
&&\bigl(\because\ r_j := I_{ij}\,x_j\ (j \to i)\bigr)\\
&= 1\cdot x_i
&&\bigl(\because\ \blkref{def_real_identity_matrix}\ (s, t \to i)\bigr)\\
&= x_i
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{}\bigr)
\end{aligned}`),
      paragraph(["holds. Hence"]),
      displayMath(String.raw`\begin{aligned}
\bigl((Ix)_i\bigr)_{\mathbb{C}}
&= \Bigl(\sum_{j=1}^{n} I_{ij}\,x_j\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m \to n,\ n \to n,\ P \to I,\ x \to x)\bigr)\\
&= \Bigl(\sum_{j=1}^{n} r_j\Bigr)_{\mathbb{C}}
&&\bigl(\because\ r_j := I_{ij}\,x_j\ \text{applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sum_{j=1}^{n} (r_j)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m \to n,\ r_j \to r_j)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (r_i)_{\mathbb{C}}
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (m \to n,\ z_j \to (r_j)_{\mathbb{C}},\ n \to i)\ \text{and the equality shown above for}\ j \neq i\ \text{:}\ (r_j)_{\mathbb{C}} = 0_{\mathbb{C}}\bigr)\\
&= (x_i)_{\mathbb{C}}
&&\bigl(\because\ \text{as shown above,}\ r_i = x_i\bigr)
\end{aligned}`),
      paragraph([
        "By ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to (Ix)_i,\ b \to x_i`),
        "), ",
        math(String.raw`(Ix)_i = x_i`),
        ". Since ",
        math(String.raw`i`),
        " is arbitrary, all entries of the two elements of ",
        math(String.raw`\mathbb{R}^n`),
        " are equal, and ",
        math(String.raw`Ix = x`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。rayleigh_bounds_operator_norm の k = 0 の段 ‖(W_ℝ)^0x‖ = ‖Ix‖ = ‖x‖ が、係数が ℂ の行列の積の左単位 identity_matrix_is_left_unit_of_mat_mult を実数の単位行列と実数のベクトルへ当てていたので、def_real_identity_matrix と def_real_matrix_vector_product について足した。実数の有限和のうち一つの項のほかが 0 のものを述べるブロックが本文に無いので、和を ℂ へ包含して finite_sum_with_single_nonzero_term を当て、単射性で戻す（n = 1 のときも空の和を使わない）。数値検証: sagemath/check/real_identity_matrix_is_left_unit_of_real_matrix_vector_product/。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: j ≠ i の鎖の 3 行目 0·x_j = 0 の名前だけの根拠「ℝ で 0·a = 0（a → x_j）」を real_zero_times_is_zero（x → x_j）の参照に替えた。式は不変。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_real_matrix_vector_product_commutes_with_real_scalar_multiple",
    kind: "claim",
    title: { text: "Multiplying a real vector by a real number and then by a real matrix multiplies each entry of the product by the same real number" },
    labels: ["real_matrix_vector_product_commutes_with_real_scalar_multiple"],
    lean: ["Ising2D.real_matrix_vector_product_commutes_with_real_scalar_multiple"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`P \in \mathrm{Mat}(m,n,\mathbb{R})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "), ",
        math(String.raw`c \in \mathbb{R}`),
        ", and ",
        math(String.raw`u, w \in \mathbb{R}^n`),
        " satisfy, for all ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`w_k = c\,u_k`),
      paragraph([
        "(the product in ",
        math(String.raw`\mathbb{R}`),
        "). Then, for all ",
        math(String.raw`i \in \{1,\dots,m\}`),
        ",",
      ]),
      displayMath(String.raw`(Pw)_i = c\,(Pu)_i`),
      paragraph([
        "holds. The products ",
        math(String.raw`Pw,\ Pu \in \mathbb{R}^m`),
        " are those of ",
        ref("def_real_matrix_vector_product"),
        ", and ",
        math(String.raw`c\,(Pu)_i`),
        " on the right-hand side is the product in ",
        math(String.raw`\mathbb{R}`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because this claim is applied, in the chapter on the thermodynamic limit, to matrices and vectors whose entries take real values.",
        " The proof uses only associativity and commutativity of multiplication in ",
        math(String.raw`\mathbb{R}`),
        " and finite sums, and uses neither limits nor completeness.",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(Pw)_i
&= \sum_{j=1}^{n} P_{ij}\,w_j
&&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m \to m,\ n \to n,\ P \to P,\ x \to w)\bigr)\\
&= \sum_{j=1}^{n} P_{ij}\,(c\,u_j)
&&\bigl(\because\ \text{the assumption}\ w_k = c\,u_k\ (k \to j)\ \text{applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sum_{j=1}^{n} (P_{ij}\,c)\,u_j
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication, applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sum_{j=1}^{n} (c\,P_{ij})\,u_j
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication, applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= \sum_{j=1}^{n} c\,(P_{ij}\,u_j)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication, applied simultaneously to the}\ n\ \text{terms}\bigr)\\
&= c\sum_{j=1}^{n} P_{ij}\,u_j
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to n,\ c \to c,\ x_j \to P_{ij}\,u_j)\bigr)\\
&= c\,(Pu)_i
&&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m \to m,\ n \to n,\ P \to P,\ x \to u)\ \text{from the right-hand side to the left-hand side}\bigr)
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
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。c_between_Lambda_half_and_twice_Lambda_half の Step 2 は、v̂_k := v_k/‖v‖ について ε_ℝv = v から ε_ℝv̂ = v̂ が従うことを書いていなかった。実数の行列とベクトルの積が実数倍と交換することを述べるブロックが本文に無いので、その行を参照に替えるために足した。ℝ^n の元の実数倍は本文で定めていないので、w を成分の等式で与える（real_bilinear_value_of_scalar_multiple_vector と同じ）。引く def_real_matrix_vector_product の記号 x とぶつからないよう、ベクトルを u・w と書く。数値検証: sagemath/check/real_matrix_vector_product_commutes_with_real_scalar_multiple/。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_real_matrix_of_real_entry_matrix_preserves_product",
    kind: "claim",
    title: { tex: String.raw`\varrho_{\mathbb{C}\to\mathbb{R}} \text{ preserves products}` },
    labels: ["real_matrix_of_real_entry_matrix_preserves_product"],
    lean: ["Ising2D.real_matrix_of_real_entry_matrix_preserves_product", "Ising2D.real_matrix_of_real_entry_matrix_preserves_product_tensorPow", "Ising2D.realMatrixOfRealEntries_tensorPow_apply_eq_fin"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`m,n,p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}^{\mathrm{re}}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`B \in \mathrm{Mat}^{\mathrm{re}}(n,p,\mathbb{C})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "). By ",
        ref("product_of_real_entry_matrices_has_real_entries"),
        ", ",
        math(String.raw`AB \in \mathrm{Mat}^{\mathrm{re}}(m,p,\mathbb{C})`),
        " (the product of ",
        ref("mat_mult"),
        "), and",
      ]),
      displayMath(String.raw`(AB)_{\mathbb{R}} = A_{\mathbb{R}}\,B_{\mathbb{R}}`),
      paragraph([
        "holds. The left-hand side is the shorthand for ",
        ref("def_real_matrix_of_real_entry_matrix"),
        " (",
        math(String.raw`m \to m,\ n \to p,\ B \to AB`),
        "), and on the right-hand side the product of ",
        math(String.raw`A_{\mathbb{R}} \in \mathrm{Mat}(m,n,\mathbb{R})`),
        " and ",
        math(String.raw`B_{\mathbb{R}} \in \mathrm{Mat}(n,p,\mathbb{R})`),
        " is that of ",
        ref("def_real_matrix_product"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Take arbitrary ",
        math(String.raw`i \in \{1,\dots,m\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ". Here ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(((AB)_{\mathbb{R}})_{ik}\bigr)_{\mathbb{C}}
&= (AB)_{ik}
&&(\because \blkref{def_real_matrix_of_real_entry_matrix}\ (m \to m,\ n \to p,\ B \to AB)) \\
&= \sum_{j=1}^{n} A_{ij}B_{jk}
&&(\because \blkref{mat_mult}) \\
&= \sum_{j=1}^{n} \bigl((A_{\mathbb{R}})_{ij}\bigr)_{\mathbb{C}}\,\bigl((B_{\mathbb{R}})_{jk}\bigr)_{\mathbb{C}}
&&(\because \blkref{def_real_matrix_of_real_entry_matrix}\ (m \to m,\ n \to n,\ B \to A\ \text{and}\ m \to n,\ n \to p,\ B \to B)\ \text{applied simultaneously to the}\ n\ \text{terms}) \\
&= \sum_{j=1}^{n} \bigl((A_{\mathbb{R}})_{ij}(B_{\mathbb{R}})_{jk}\bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}\ (a \to (A_{\mathbb{R}})_{ij},\ b \to (B_{\mathbb{R}})_{jk})\ \text{applied simultaneously to the}\ n\ \text{terms}) \\
&= \Bigl(\sum_{j=1}^{n} (A_{\mathbb{R}})_{ij}(B_{\mathbb{R}})_{jk}\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_finite_sum}\ (m \to n,\ r_j \to (A_{\mathbb{R}})_{ij}(B_{\mathbb{R}})_{jk})) \\
&= \bigl((A_{\mathbb{R}}B_{\mathbb{R}})_{ik}\bigr)_{\mathbb{C}}
&&(\because \blkref{def_real_matrix_product}\ (P \to A_{\mathbb{R}},\ Q \to B_{\mathbb{R}}))
\end{aligned}`),
      paragraph([
        "By ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to ((AB)_{\mathbb{R}})_{ik},\ b \to (A_{\mathbb{R}}B_{\mathbb{R}})_{ik}`),
        "), ",
        math(String.raw`((AB)_{\mathbb{R}})_{ik} = (A_{\mathbb{R}}B_{\mathbb{R}})_{ik}`),
        ". Since ",
        math(String.raw`i, k`),
        " are arbitrary, all entries of the two elements of ",
        math(String.raw`\mathrm{Mat}(m,p,\mathbb{R})`),
        " are equal, and ",
        math(String.raw`(AB)_{\mathbb{R}} = A_{\mathbb{R}}B_{\mathbb{R}}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。W の冪のトレースを W_ℝ の冪のトレースとして読む（trace_of_W_power_via_W_real）のに、ϱ が積を保つことを述べる主張が本文に無かったので足した。数値検証: sagemath/check/real_matrix_of_real_entry_matrix_preserves_product/。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_real_matrix_of_real_entry_matrix_preserves_power",
    kind: "claim",
    title: { tex: String.raw`\varrho_{\mathbb{C}\to\mathbb{R}} \text{ preserves powers}` },
    labels: ["real_matrix_of_real_entry_matrix_preserves_power"],
    lean: ["Ising2D.real_matrix_of_real_entry_matrix_preserves_power", "Ising2D.matrix_pow_hasRealEntries", "Ising2D.identity_matrix_hasRealEntries", "Ising2D.identity_matrix_entry_eq_real_identity_entry", "Ising2D.real_matrix_of_real_entry_matrix_preserves_power_tensorPow", "Ising2D.matrix_pow_hasRealEntries_tensorPow", "Ising2D.identity_matrix_tensorPow_hasRealEntries"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}^{\mathrm{re}}(n,n,\mathbb{C})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "). For all ",
        math(String.raw`q \in \mathbb{Z}_{\geq 0}`),
        ", ",
        math(String.raw`A^q`),
        " (the power of ",
        ref("def_exp"),
        " (1) with ",
        math(String.raw`K = \mathbb{C}`),
        ") has all entries real (",
        ref("def_matrix_with_real_entries"),
        "), and",
      ]),
      displayMath(String.raw`(A^q)_{\mathbb{R}} = (A_{\mathbb{R}})^q`),
      paragraph([
        "holds. The left-hand side is the shorthand for ",
        ref("def_real_matrix_of_real_entry_matrix"),
        " (",
        math(String.raw`m \to n,\ n \to n,\ B \to A^q`),
        "), and the right-hand side is the power of ",
        ref("def_exp"),
        " (1) with ",
        math(String.raw`K = \mathbb{R}`),
        " (the product is that of ",
        ref("def_real_matrix_product"),
        ", and ",
        math(String.raw`(A_{\mathbb{R}})^0`),
        " is ",
        math(String.raw`I_{\mathrm{Mat}(n,\mathbb{R})}`),
        " of ",
        ref("def_real_identity_matrix"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "We prove the claim by induction on ",
        math(String.raw`q`),
        ". Here ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", and we write ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        ").",
      ]),
      paragraph([
        "For ",
        math(String.raw`q = 0`),
        ", ",
        math(String.raw`A^0 = I`),
        " (",
        ref("def_exp"),
        " (1), ",
        math(String.raw`K = \mathbb{C}`),
        "). Taking arbitrary ",
        math(String.raw`s, t \in \{1,\dots,n\}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
I_{st}
&= \delta_{st}
&&(\because \blkref{def_identity_matrix}) \\
&= \begin{cases} 1_{\mathbb{C}} & (s = t) \\ 0_{\mathbb{C}} & (s \neq t) \end{cases}
&&(\because \blkref{def_kronecker_delta}) \\
&= \begin{cases} (1)_{\mathbb{C}} & (s = t) \\ (0)_{\mathbb{C}} & (s \neq t) \end{cases}
&&(\because \blkref{def_kronecker_delta}\ \text{: the shorthands}\ 1_{\mathbb{C}} = (1)_{\mathbb{C}},\ 0_{\mathbb{C}} = (0)_{\mathbb{C}}) \\
&= \bigl((I_{\mathrm{Mat}(n,\mathbb{R})})_{st}\bigr)_{\mathbb{C}}
&&(\because \blkref{def_real_identity_matrix})
\end{aligned}`),
      paragraph([
        ", so ",
        math(String.raw`(I_{\mathrm{Mat}(n,\mathbb{R})})_{st} \in \mathbb{R}`),
        " serves as the ",
        math(String.raw`r`),
        " of ",
        ref("def_matrix_with_real_entries"),
        ", and all entries of ",
        math(String.raw`A^0 = I`),
        " are real. Moreover,",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(((A^0)_{\mathbb{R}})_{st}\bigr)_{\mathbb{C}}
&= (A^0)_{st}
&&(\because \blkref{def_real_matrix_of_real_entry_matrix}\ (m \to n,\ n \to n,\ B \to A^0)) \\
&= I_{st}
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\ (K = \mathbb{C})) \\
&= \bigl((I_{\mathrm{Mat}(n,\mathbb{R})})_{st}\bigr)_{\mathbb{C}}
&&(\because \text{the chain above}) \\
&= \bigl(((A_{\mathbb{R}})^0)_{st}\bigr)_{\mathbb{C}}
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ (A_{\mathbb{R}})^0 := I\ (K = \mathbb{R}\text{, where }I = I_{\mathrm{Mat}(n,\mathbb{R})}\ \text{is that of}\ \blkref{def_real_identity_matrix}))
\end{aligned}`),
      paragraph([
        "holds, and by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to ((A^0)_{\mathbb{R}})_{st},\ b \to ((A_{\mathbb{R}})^0)_{st}`),
        "), ",
        math(String.raw`((A^0)_{\mathbb{R}})_{st} = ((A_{\mathbb{R}})^0)_{st}`),
        ". Since ",
        math(String.raw`s, t`),
        " are arbitrary, ",
        math(String.raw`(A^0)_{\mathbb{R}} = (A_{\mathbb{R}})^0`),
        ".",
      ]),
      paragraph([
        "Assume that the claim holds for ",
        math(String.raw`q`),
        ". We have ",
        math(String.raw`A^{q+1} = A^qA`),
        " (",
        ref("def_exp"),
        " (1), ",
        math(String.raw`K = \mathbb{C}`),
        "); all entries of ",
        math(String.raw`A^q`),
        " are real by the induction hypothesis, and all entries of ",
        math(String.raw`A`),
        " are real by assumption, so all entries of ",
        math(String.raw`A^{q+1}`),
        " are real by ",
        ref("product_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`m, n, p \to n,\ A \to A^q,\ B \to A`),
        "). Moreover,",
      ]),
      displayMath(String.raw`\begin{aligned}
(A^{q+1})_{\mathbb{R}}
&= (A^qA)_{\mathbb{R}}
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ A^{q+1} := A^qA\ (K = \mathbb{C})) \\
&= (A^q)_{\mathbb{R}}\,A_{\mathbb{R}}
&&(\because \blkref{real_matrix_of_real_entry_matrix_preserves_product}\ (m, n, p \to n,\ A \to A^q,\ B \to A)) \\
&= (A_{\mathbb{R}})^q\,A_{\mathbb{R}}
&&(\because \text{induction hypothesis}) \\
&= (A_{\mathbb{R}})^{q+1}
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ (A_{\mathbb{R}})^{q+1} := (A_{\mathbb{R}})^qA_{\mathbb{R}}\ (K = \mathbb{R}\text{, the product being that of}\ \blkref{def_real_matrix_product}))
\end{aligned}`),
      paragraph([
        "holds. Hence the claim also holds for ",
        math(String.raw`q + 1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。W の冪のトレースを W_ℝ の冪のトレースとして読む（trace_of_W_power_via_W_real）のに、ϱ が冪を保つことを述べる主張が本文に無かったので足した。数値検証: sagemath/check/real_matrix_of_real_entry_matrix_preserves_power/。",
      ],
    },
  },
  {
    id: "linear_space_general_001_definition_kronecker_matrix_units",
    kind: "definition",
    title: { text: "Kronecker products of matrix units" },
    labels: ["def_kronecker_matrix_units"],
    lean: ["Ising2D.kroneckerMatrixUnits"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ", with the notation of ",
        ref("def_kronecker"),
        ". Let ",
        math(String.raw`E_{ij}`),
        " be the matrix units of ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " (the ",
        math(String.raw`(i,j)`),
        " entry is ",
        math(String.raw`1`),
        " and the other entries are ",
        math(String.raw`0`),
        "; ",
        math(String.raw`i,j\in\{1,2\}`),
        "). For ",
        math(String.raw`I=(i_1,\dots,i_M),\ J=(j_1,\dots,j_M)\in\mathcal{I}_M`),
        " define",
      ]),
      displayMath(
        String.raw`E_{I,J} := E_{i_1j_1}\boxtimes\cdots\boxtimes E_{i_Mj_M} \in \mathrm{Mat}(2^M,\mathbb{C})`,
      ),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 tensor_basis の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "linear_space_general_001_theorem_tensor_product_basis",
    kind: "theorem",
    origin: { path: "_old/typst/parts/002_線型空間の一般論/000_theorem_テンソル積の基底は基底のテンソル積.typ", ordinal: 1 },
    title: { text: "Bases formed by Kronecker products" },
    labels: ["tensor_basis"],
    lean: ["Ising2D.tensor_basis", "Ising2D.vecKron_single_apply", "Ising2D.E_eq_siteProd_single"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ", with the notation of ",
        ref("def_kronecker"),
        ". Use ",
        math(String.raw`E_{I,J} \in \mathrm{Mat}(2^M,\mathbb{C})`),
        " (",
        math(String.raw`I,J\in\mathcal{I}_M`),
        ") of ",
        ref("def_kronecker_matrix_units"),
        ". Let ",
        math(String.raw`e_1=(1,0),\ e_2=(0,1)`),
        " be the standard basis of ",
        math(String.raw`\mathbb{C}^2`),
        ". For ",
        math(String.raw`I=(i_1,\dots,i_M)\in\mathcal{I}_M`),
        " put",
      ]),
      displayMath(
        String.raw`f_I := e_{i_1}\boxtimes\cdots\boxtimes e_{i_M} \in \mathbb{C}^{2^M}`,
      ),
      paragraph([". Then the following hold."]),
      list([
        [
          "(1) The family ",
          math(String.raw`\left(E_{I,J}\right)_{I,J\in\mathcal{I}_M}`),
          " is a ",
          math(String.raw`\mathbb{C}`),
          "-basis of ",
          math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
          ". In particular, ",
          math(String.raw`\dim_{\mathbb{C}}\mathrm{Mat}(2^M,\mathbb{C}) = 4^M`),
          ".",
        ],
        [
          "(2) The family ",
          math(String.raw`\left(f_I\right)_{I\in\mathcal{I}_M}`),
          " is a ",
          math(String.raw`\mathbb{C}`),
          "-basis of ",
          math(String.raw`\mathbb{C}^{2^M}`),
          ". In particular, ",
          math(String.raw`\dim_{\mathbb{C}}\mathbb{C}^{2^M}=2^M`),
          ".",
        ],
      ]),
      paragraph([
        "(1) is a claim about a basis of the set ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " of all complex square matrices of order ",
        math(String.raw`2^M`),
        ", and (2) is a claim about a basis of the ",
        math(String.raw`2^M`),
        "-dimensional space ",
        math(String.raw`\mathbb{C}^{2^M}`),
        " of column vectors.",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1: (2). Since ",
        math(String.raw`(e_i)_t=\delta_{it}`),
        ", for ",
        math(String.raw`K=(k_1,\dots,k_M)\in\mathcal{I}_M`),
        " we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(f_I)_{\nu(K)}
&= \prod_{k=1}^{M}(e_{i_k})_{k_k}
&&(\because \blkref{def_kronecker} \text{: how the entries of the Kronecker product are defined}) \\
&= \prod_{k=1}^{M}\delta_{i_kk_k}
&&(\because (e_i)_t=\delta_{it}) \\
&= \begin{cases}1 & (I=K)\\ 0 & (I\neq K)\end{cases}
&&(\because I=K \text{ makes every factor } 1\text{; }
I\neq K \text{ gives } i_k\neq k_k \text{ for some } k \text{, and that factor is } 0)
\end{aligned}`,
      ),
      paragraph([
        "That is, ",
        math(String.raw`f_I`),
        " is the column vector whose ",
        math(String.raw`\nu(I)`),
        "th entry alone is ",
        math(String.raw`1`),
        " and whose other entries are ",
        math(String.raw`0`),
        ", namely a standard basis vector of ",
        math(String.raw`\mathbb{C}^{2^M}`),
        ". Since ",
        math(String.raw`\nu`),
        " is a bijection, ",
        math(String.raw`(f_I)_{I\in\mathcal{I}_M}`),
        " coincides with the whole standard basis, which is a basis of ",
        math(String.raw`\mathbb{C}^{2^M}`),
        " (every ",
        math(String.raw`w=(w_1,\dots,w_{2^M})`),
        " can be written uniquely as ",
        math(String.raw`w=\sum_{p=1}^{2^M}w_p\,(\text{the } p \text{th standard basis vector})`),
        " by comparing entries). In particular, ",
        math(String.raw`\dim_{\mathbb{C}}\mathbb{C}^{2^M}=2^M`),
        ".",
      ]),
      paragraph([
        "Step 2: (1). Similarly, since ",
        math(String.raw`(E_{ij})_{st}=\delta_{is}\delta_{jt}`),
        ", for ",
        math(String.raw`K,L\in\mathcal{I}_M`),
        " we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(E_{I,J}\right)_{\nu(K),\nu(L)}
&= \prod_{k=1}^{M}(E_{i_kj_k})_{k_kl_k}
&&(\because \blkref{def_kronecker_matrix_units} \text{: definition of } E_{I,J} \text{, and } \blkref{def_kronecker} \text{: how the entries of the Kronecker product are defined}) \\
&= \prod_{k=1}^{M}\delta_{i_kk_k}\delta_{j_kl_k}
&&(\because (E_{ij})_{st}=\delta_{is}\delta_{jt}\text{, by }\blkref{def_kronecker_matrix_units} \text{: definition of } E_{ij} \text{ there}) \\
&= \begin{cases}1 & (I=K \text{ and } J=L)\\ 0 & (\text{otherwise})\end{cases}
&&(\because I=K \text{ and } J=L \text{ make every factor } 1\text{; }
\text{otherwise some factor equals } 0 \text{})
\end{aligned}`,
      ),
      paragraph([
        "That is, ",
        math(String.raw`E_{I,J}`),
        " is the matrix of order ",
        math(String.raw`2^M`),
        " whose ",
        math(String.raw`(\nu(I),\nu(J))`),
        " entry alone is ",
        math(String.raw`1`),
        " and whose other entries are ",
        math(String.raw`0`),
        " (a matrix unit of ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        "). Since ",
        math(String.raw`\nu`),
        " is a bijection, ",
        math(String.raw`(E_{I,J})_{I,J\in\mathcal{I}_M}`),
        " coincides with the set of all matrix units of order ",
        math(String.raw`2^M`),
        ". Every ",
        math(String.raw`A=(a_{pq})\in\mathrm{Mat}(2^M,\mathbb{C})`),
        " can be written uniquely as ",
        math(String.raw`A=\sum_{p,q=1}^{2^M}a_{pq}\,(\text{the }(p,q)\text{ matrix unit})`),
        " by comparing entries (the entries of the right-hand side follow from ",
        ref("finite_sum_of_matrices_entrywise"),
        ", ",
        ref("finite_sum_with_single_nonzero_term"),
        ", ",
        ref("complex_times_zero_is_zero"),
        ", ",
        ref("complex_numbers_form_a_field"),
        "), so this is a basis, and the number of its elements is ",
        math(String.raw`2^M\cdot 2^M=4^M`),
        ". Hence ",
        math(String.raw`\dim_{\mathbb{C}}\mathrm{Mat}(2^M,\mathbb{C})=4^M`),
        ".",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ、(C^2)^{⊗M} を数ベクトル空間 C^{2^M} へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "原文(Typst)のステートメントは「単一のテンソル積が基底である」と読め、" +
          "かつ V の次元とテンソル冪の階数に同じ記号 m を二重使用していた。" +
          "Lean 形式化(lean/Ising2D/MathematicalTools/KroneckerProductAndMultiFactorBasis/TheoremTensorBasis.lean)で判明したため、" +
          "原文側を修正し本ブロックも同期済み。",
        "さらに本ブロックは「任意の体 K 上の任意の n 次元線型空間のテンソル冪の基底」という" +
          "抽象テンソル積の一般論だった。README 2 節がまさにこの主張（基底のテンソル積が基底）を" +
          "本文に置くことを禁じているため、クロネッカー積（<def_kronecker>）についての具体的な主張" +
          "（行列単位のクロネッカー積が Mat(2^M,C) の基底、次元は 4^M）へ置き換えた。" +
          "ラベル <tensor_basis> は参照元（<centralizer_is_scalar>, <Z_Y_linearly_independent>, " +
          "<def_end_iso>, <Z_Y_generate_algebra>, 008 章）を保つためそのままにしている。" +
          "抽象的な見方は notes/002_linear_space_general.ts へ退避した。",
        "参照元が必要とする形はそれぞれ、(1) 行列単位（<centralizer_is_scalar>, <def_end_iso>）、" +
          "(2) 一般の基底 {I,σ^x,σ^y,σ^z}（<Z_Y_linearly_independent>, <Z_Y_generate_algebra>, 008 章）、" +
          "(3) 数ベクトルの標準基底（<def_end_iso> の F の基底）であるため、3 つの形を並べた。",
        "式変形の書き方の統一（2026-08-10）。Step 1 と Step 2 の式が、3 つの等号を 1 行へ潰したうえで" +
          "行末の (∵ ⊠ の定義) を式全体へ 1 つだけ付けていた。どの等号がその根拠によるのかが" +
          "式から読み取れないので、1 行 1 等号の鎖へ分け、各行の末尾に根拠を置いた" +
          "（クロネッカー積の成分の定め方・成分の定義・添字の一致による場合分けの 3 つが" +
          "別々の根拠であることが、これで式の上に現れる）。あわせて、クロネッカー積の成分を" +
          "取り出す段を明示的な 1 段として書き（Step 2 では (E_{i_k j_k})_{k_k l_k} の積を経由する）、" +
          "引いたブロック <def_kronecker> への参照を式の直後に置いた。" +
          "主張と証明の中身、および Step の分け方は変えていない。",
        "2026-09-02 の式変形統一で、Step 1 と Step 2 の二本の鎖の根拠 6 行を行中の \\quad (\\because …) から" +
          "他の証明と同じ行末の根拠列（aligned の &&）へ揃えた。内容・式変形・根拠・参照は変えていない。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: Step 4（(2)）は、行列単位を 𝓑 で展開して張ることを示したうえで、元数 4^M と次元 4^M の一致から Step 3 (b) で基底としていた。Step 3 (b) の前提の (a)「張る有限族の元数は次元以上」は本文で証明していない一般論なので、張ることを kronecker_family_of_spanning_family_spans、線型独立であることを kronecker_family_of_independent_family_is_independent で示し、張りかつ線型独立なので基底とする形に書き直した。主張は変えていない。Step 5 は「Step 4 とまったく同じ議論を行えばよい」と書いていたので、書き直す前の Step 4 の議論（展開の代入、j についての帰納法、f_I の展開の表示式、元数と次元の一致と Step 3 (b)）を数ベクトルについて自分で述べる形にした（Step 5 の論法は変えていない）。数値検証: sagemath/check/172_tensor_basis/check_02_kronecker_family_of_basis.sage。Step 3 は Step 5 がまだ使う。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: (3) の一般の基底 {u_1,u_2} についての前半と、その証明の Step 5、Step 5 だけが使っていた Step 3（張る有限族の元数は次元以上、という本文で証明していない一般論）を参照用ノート notes/claims_unused_by_chapter_goals_not_adopted.ts へ退避した。理由: 本文で tensor_basis (3) を引く箇所（004 章の f_I が F の基底であること）は標準基底の場合だけを使い、一般の基底の側はどこからも使われない。(3) は (f_I) が基底で次元が 2^M という主張にし、その証明は旧 Step 1 のまま。旧 Step 4（(2)）を Step 3 とした。数値検証: sagemath/check/172_tensor_basis/ から Step 5 の検算を外した。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: (2)（Mat(2,C) の任意の基底のクロネッカー積の族は Mat(2^M,C) の基底）とその証明の Step 3 を参照用ノート notes/claims_unused_by_chapter_goals_not_adopted.ts へ退避した。理由: Z_Y_generate_algebra は kronecker_family_of_spanning_family_spans を、Z_Y_linearly_independent は kronecker_family_of_independent_family_is_independent を直接引くようになり、(2) は本文のどこからも引かれない。旧 (3)（(f_I) が基底で次元が 2^M）を (2) とし、引く側（004 章の def_end_iso）の「(3) と (1)」を「(2) と (1)」に直した。証明は Step 1（いまの (2)）と Step 2（(1)）のまま。数値検証: sagemath/check/172_tensor_basis/ から (2) の検算 check_02 を外した。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_kronecker_family_of_four_matrices",
    kind: "definition",
    title: { text: "The family of Kronecker products made from four matrices of order 2" },
    labels: ["def_kronecker_family_of_four_matrices"],
    lean: ["Ising2D.kroneckerFamilyOfFourMatrices"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ", with the notation of ",
        ref("def_kronecker"),
        ". Let ",
        math(String.raw`b_1,b_2,b_3,b_4 \in \mathrm{Mat}(2,\mathbb{C})`),
        ". Let ",
        math(String.raw`\mathcal{P} := \{1,2,3,4\}^M`),
        " and ",
        math(String.raw`N := 4^M`),
        ", and let ",
        math(String.raw`\pi : \{1,\dots,N\} \to \mathcal{P}`),
        " be a bijection (it exists since ",
        math(String.raw`\#\mathcal{P} = 4^M`),
        "; ",
        math(String.raw`\#\mathcal{P} = 4^M`),
        " holds because each element of ",
        math(String.raw`\mathcal{P}`),
        " is an ",
        math(String.raw`M`),
        "-tuple with 4 choices for each entry). For ",
        math(String.raw`q \in \{1,\dots,N\}`),
        " write ",
        math(String.raw`\pi(q) = (\pi(q)_1,\dots,\pi(q)_M)`),
        " and define",
      ]),
      displayMath(
        String.raw`F_q := b_{\pi(q)_1}\boxtimes\cdots\boxtimes b_{\pi(q)_M} \in \mathrm{Mat}(2^M,\mathbb{C})`,
      ),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 kronecker_family_of_spanning_family_spans の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_kronecker_family_of_spanning_family_spans",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 1 },
    title: { text: "The family of Kronecker products of a spanning family spans the whole space" },
    labels: ["kronecker_family_of_spanning_family_spans"],
    lean: [
      "Ising2D.kronecker_family_of_spanning_family_spans",
      "Ising2D.kronecker_family_of_spanning_family_spans_indexed_by_patterns",
    ],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ", with the notation of ",
        ref("def_kronecker"),
        ". Suppose that ",
        math(String.raw`b_1,b_2,b_3,b_4 \in \mathrm{Mat}(2,\mathbb{C})`),
        " span ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " over ",
        math(String.raw`\mathbb{C}`),
        ", that is, for every ",
        math(String.raw`A \in \mathrm{Mat}(2,\mathbb{C})`),
        " there are ",
        math(String.raw`c_1,c_2,c_3,c_4 \in \mathbb{C}`),
        " such that ",
        math(String.raw`A = \sum_{a=1}^{4} c_a b_a`),
        ". For this ",
        math(String.raw`M`),
        " and ",
        math(String.raw`b_1,b_2,b_3,b_4`),
        ", use ",
        math(String.raw`\mathcal{P}`),
        ", ",
        math(String.raw`N`),
        ", ",
        math(String.raw`\pi`),
        " and ",
        math(String.raw`F_q \in \mathrm{Mat}(2^M,\mathbb{C})`),
        " (",
        math(String.raw`q \in \{1,\dots,N\}`),
        ") of ",
        ref("def_kronecker_family_of_four_matrices"),
        ".",
      ]),
      paragraph([
        "Then the family ",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " (",
        math(String.raw`\left(b_{a_1}\boxtimes\cdots\boxtimes b_{a_M}\right)_{(a_1,\dots,a_M)\in\mathcal{P}}`),
        " arranged by ",
        math(String.raw`\pi`),
        ") spans ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " over ",
        math(String.raw`\mathbb{C}`),
        ". That is, for every ",
        math(String.raw`X \in \mathrm{Mat}(2^M,\mathbb{C})`),
        " there are ",
        math(String.raw`d_1,\dots,d_N \in \mathbb{C}`),
        " such that ",
        math(String.raw`X = \sum_{q=1}^{N} d_q F_q`),
        ". The finite sum is that of ",
        ref("def_finite_sum_of_matrices"),
        ", and the scalar multiple is that of ",
        ref("def_matrix_scalar_multiple"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Put ",
        math(String.raw`\mathcal{S} := \left\{\sum_{q=1}^{N} d_q F_q : d_1,\dots,d_N \in \mathbb{C}\right\} \subseteq \mathrm{Mat}(2^M,\mathbb{C})`),
        ". What we must show is ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C}) \subseteq \mathcal{S}`),
        ".",
      ]),
      paragraph([
        "Step 1: ",
        math(String.raw`\mathcal{S}`),
        " is closed under ",
        math(String.raw`\mathbb{C}`),
        "-linear combinations. That is, for ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`X_1,\dots,X_r \in \mathcal{S}`),
        ", and ",
        math(String.raw`\kappa_1,\dots,\kappa_r \in \mathbb{C}`),
        ", we have ",
        math(String.raw`\sum_{a=1}^{r}\kappa_a X_a \in \mathcal{S}`),
        ". Indeed, for each ",
        math(String.raw`a`),
        " we can write ",
        math(String.raw`X_a = \sum_{q=1}^{N} d^{(a)}_q F_q`),
        " (",
        math(String.raw`d^{(a)}_1,\dots,d^{(a)}_N \in \mathbb{C}`),
        "), so",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{a=1}^{r}\kappa_a X_a
&= \sum_{a=1}^{r}\kappa_a\Bigl(\sum_{q=1}^{N} d^{(a)}_q F_q\Bigr)
&&(\because\ X_a\ \text{: its expression})\\
&= \sum_{a=1}^{r}\sum_{q=1}^{N}\kappa_a\bigl(d^{(a)}_q F_q\bigr)
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples}\ \text{from the right-hand side to the left-hand side, applied simultaneously to each}\ a\ \text{}\bigr)\\
&= \sum_{a=1}^{r}\sum_{q=1}^{N}\bigl(\kappa_a d^{(a)}_q\bigr) F_q
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{q=1}^{N}\sum_{a=1}^{r}\bigl(\kappa_a d^{(a)}_q\bigr) F_q
&&(\because\ \blkref{finite_double_sum_of_matrices_interchange})\\
&= \sum_{q=1}^{N}\Bigl(\sum_{a=1}^{r}\kappa_a d^{(a)}_q\Bigr) F_q
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ \text{applied simultaneously to each}\ q\ \text{}\bigr)
\end{aligned}`),
      paragraph([
        "holds, and since ",
        math(String.raw`\sum_{a=1}^{r}\kappa_a d^{(a)}_q \in \mathbb{C}`),
        " (",
        ref("def_finite_sum_of_complex_numbers"),
        "), the right-hand side belongs to ",
        math(String.raw`\mathcal{S}`),
        ".",
      ]),
      paragraph([
        "Step 2: For ",
        math(String.raw`s \in \{0,1,\dots,M\}`),
        " we prove the following statement ",
        math(String.raw`C(s)`),
        " by induction on ",
        math(String.raw`s`),
        ".",
      ]),
      list([
        [
          math(String.raw`C(s)`),
          ": If ",
          math(String.raw`A_1,\dots,A_M \in \mathrm{Mat}(2,\mathbb{C})`),
          " satisfy ",
          math(String.raw`A_k \in \{b_1,b_2,b_3,b_4\}`),
          " for all ",
          math(String.raw`k`),
          " with ",
          math(String.raw`s < k \leq M`),
          ", then ",
          math(String.raw`A_1\boxtimes\cdots\boxtimes A_M \in \mathcal{S}`),
          ".",
        ],
      ]),
      paragraph([
        "The case ",
        math(String.raw`s = 0`),
        ". For all ",
        math(String.raw`k`),
        " we can write ",
        math(String.raw`A_k = b_{a_k}`),
        " (",
        math(String.raw`a_k \in \{1,2,3,4\}`),
        "). Put ",
        math(String.raw`q_0 := \pi^{-1}(a_1,\dots,a_M) \in \{1,\dots,N\}`),
        ". For all ",
        math(String.raw`q \in \{1,\dots,N\}`),
        " with ",
        math(String.raw`q \neq q_0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta_{qq_0}F_q
&= 0_{\mathbb{C}}F_q
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to N)\bigr)\\
&= O
&&(\because\ \blkref{zero_scalar_multiple_is_zero_matrix})
\end{aligned}`),
      paragraph(["holds, and"]),
      displayMath(String.raw`\begin{aligned}
A_1\boxtimes\cdots\boxtimes A_M
&= b_{a_1}\boxtimes\cdots\boxtimes b_{a_M}
&&(\because\ A_k = b_{a_k})\\
&= F_{q_0}
&&(\because\ q_0\ \text{as chosen, and }\blkref{def_kronecker_family_of_four_matrices}\ \text{:}\ F_{q_0}\ \text{by definition})\\
&= 1_{\mathbb{C}}F_{q_0}
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \delta_{q_0q_0}F_{q_0}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to N)\bigr)\\
&= \sum_{q=1}^{N}\delta_{qq_0}F_q
&&\bigl(\because\ \blkref{finite_sum_of_matrices_with_single_nonzero_term}\ (r \to N,\ X_a \to \delta_{aq_0}F_a,\ q \to q_0)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "holds (the premise of the last line, \"",
        math(String.raw`\delta_{aq_0}F_a = O`),
        " if ",
        math(String.raw`a \neq q_0`),
        "\", is the equality ",
        math(String.raw`\delta_{qq_0}F_q = O`),
        " placed before this chain). The right-hand side belongs to ",
        math(String.raw`\mathcal{S}`),
        " with ",
        math(String.raw`d_q := \delta_{qq_0}`),
        ".",
      ]),
      paragraph([
        "Suppose that ",
        math(String.raw`C(s)`),
        " holds for ",
        math(String.raw`0 \leq s < M`),
        ". Let ",
        math(String.raw`A_1,\dots,A_M`),
        " satisfy ",
        math(String.raw`A_k \in \{b_1,b_2,b_3,b_4\}`),
        " for all ",
        math(String.raw`k`),
        " with ",
        math(String.raw`s+1 < k \leq M`),
        ". By assumption we can write ",
        math(String.raw`A_{s+1} = \sum_{a=1}^{4} c_a b_a`),
        " (",
        math(String.raw`c_1,\dots,c_4 \in \mathbb{C}`),
        "), so",
      ]),
      displayMath(String.raw`\begin{aligned}
A_1\boxtimes\cdots\boxtimes A_M
&= A_1\boxtimes\cdots\boxtimes\overbrace{\Bigl(\sum_{a=1}^{4} c_a b_a\Bigr)}^{(s+1)\text{th}}\boxtimes\cdots\boxtimes A_M
&&(\because\ A_{s+1}\ \text{: its expression})\\
&= \sum_{a=1}^{4} c_a\Bigl(A_1\boxtimes\cdots\boxtimes\overbrace{b_a}^{(s+1)\text{th}}\boxtimes\cdots\boxtimes A_M\Bigr)
&&\bigl(\because\ \blkref{kronecker_multilinear}\ (j \to s+1,\ r \to 4,\ B_a \to b_a)\bigr)
\end{aligned}`),
      paragraph([
        "holds. In the term for each ",
        math(String.raw`a`),
        " on the right-hand side, the ",
        math(String.raw`s+1`),
        "th factor is ",
        math(String.raw`b_a`),
        " and the factors from the ",
        math(String.raw`s+2`),
        "th on are ",
        math(String.raw`A_k \in \{b_1,b_2,b_3,b_4\}`),
        ", so for all ",
        math(String.raw`k`),
        " with ",
        math(String.raw`s < k \leq M`),
        " the factors belong to ",
        math(String.raw`\{b_1,b_2,b_3,b_4\}`),
        ". Hence, by the induction hypothesis ",
        math(String.raw`C(s)`),
        ", the Kronecker product in each term belongs to ",
        math(String.raw`\mathcal{S}`),
        ", and by Step 1 (",
        math(String.raw`r \to 4,\ \kappa_a \to c_a,\ X_a \to A_1\boxtimes\cdots\boxtimes b_a\boxtimes\cdots\boxtimes A_M`),
        ") the left-hand side belongs to ",
        math(String.raw`\mathcal{S}`),
        ". That is, ",
        math(String.raw`C(s+1)`),
        " holds.",
      ]),
      paragraph([
        "Step 3: Conclusion. Take an arbitrary ",
        math(String.raw`X \in \mathrm{Mat}(2^M,\mathbb{C})`),
        ". By ",
        ref("tensor_basis"),
        " (1), the family ",
        math(String.raw`(E_{I,J})_{I,J\in\mathcal{I}_M}`),
        " is a basis of ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        ", so, arranging the elements of ",
        math(String.raw`\mathcal{I}_M\times\mathcal{I}_M`),
        " as ",
        math(String.raw`(I_1,J_1),\dots,(I_{N},J_{N})`),
        " (",
        math(String.raw`\#(\mathcal{I}_M\times\mathcal{I}_M) = 2^M\cdot2^M = N`),
        "), we can write ",
        math(String.raw`X = \sum_{t=1}^{N}\kappa_t E_{I_t,J_t}`),
        " (",
        math(String.raw`\kappa_1,\dots,\kappa_N \in \mathbb{C}`),
        "). By the definition in ",
        ref("def_kronecker_matrix_units"),
        ", each ",
        math(String.raw`E_{I_t,J_t}`),
        " is a Kronecker product of ",
        math(String.raw`M`),
        " matrix units of ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        ", so ",
        math(String.raw`E_{I_t,J_t} \in \mathcal{S}`),
        " by ",
        math(String.raw`C(M)`),
        " (there is no ",
        math(String.raw`k`),
        " with ",
        math(String.raw`s < k \leq M`),
        ", so the condition is vacuous). By Step 1 (",
        math(String.raw`r \to N,\ a \to t,\ X_a \to E_{I_t,J_t},\ \kappa_a \to \kappa_t`),
        "), ",
        math(String.raw`X \in \mathcal{S}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-12（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。Z_Y_generate_algebra の Step 3 は {I, σ^x, σ^y, σ^z} のクロネッカー積の族が Mat(2^M,C) を張ることだけを使うのに、" +
          "「dim Mat(2,C) = 4 = #𝓑 より基底」と tensor_basis (2) を経由していた。tensor_basis (2) は張る族の元数が次元に等しければ基底であること（その証明の Step 3 (b)）に依り、その前提の (a)「張る有限族の元数は次元以上」は本文で証明されていない。" +
          "張ることだけを仮定して張ることを結ぶ主張として足し、Z_Y_generate_algebra はこれを引くようにした。数値検証: sagemath/check/kronecker_family_of_spanning_family_spans/。",
      ],
    },
  },
  {
    id: "linear_space_general_002_claim_scalar_identity_commutes",
    kind: "claim",
    origin: { path: "_old/typst/parts/002_線型空間の一般論/001_lemma_スカラー倍の恒等行列は全行列と可換.typ", ordinal: 2 },
    title: { tex: String.raw`c \cdot I \text{ commutes with all matrices}` },
    labels: ["scalar_identity_commutes"],
    lean: ["Ising2D.scalar_identity_commutes", "Ising2D.scalar_identity_commutes_tensorPow"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`c \in \mathbb{C}`),
        ", and ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`[c \cdot I_{\mathrm{Mat}(n,\mathbb{C})},\, A] = O`),
      paragraph([
        "We use the definitions of the matrix product in ", ref("mat_mult"),
        ", the commutator in ", ref("def_matrix_commutator"),
        ", the identity matrix ", math(String.raw`I_{\mathrm{Mat}(n,\mathbb{C})}`), " in ", ref("def_identity_matrix"),
        ", the scalar multiple in ", ref("def_matrix_scalar_multiple"),
        ", the difference in ", ref("def_matrix_difference"),
        ", and the zero matrix ", math(String.raw`O \in \mathrm{Mat}(n,\mathbb{C})`), " in ", ref("def_zero_matrix"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Below we write ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[c \cdot I,\, A]
&= (c \cdot I)A - A(c \cdot I)
&&\bigl(\because\ \blkref{def_matrix_commutator}\bigr) \\
&= c(IA) - A(c \cdot I)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\bigr) \\
&= c(IA) - c(AI)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\bigr) \\
&= cA - c(AI)
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr) \\
&= cA - cA
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr) \\
&= O
&&\bigl(\because\ \blkref{matrix_difference_zero_iff_equal}\ \text{: applying the direction}\ \Leftarrow\ \text{to}\ cA = cA\ \text{}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "式変形の書き方の統一（2026-08-10）。もとの鎖はどの行にも根拠が書かれておらず、" +
          "さらに第 2 段が 2 つの定理を同時に適用していた" +
          "（スカラー倍を積の外へ出すことと、単位行列を消すこと）。" +
          "この 2 つを別々の段に割り、全 4 段のそれぞれに行末の (∵ …) を付けた。" +
          "段は増えており、減った段は無い。主張と証明の中身は変えていない。",
        "2026-09-01 の式変形統一で、四段の根拠を行中の \\quad (\\because …) から" +
          "他の証明と同じ行末の根拠列（aligned の &&）へ揃えた。内容・式変形・根拠は変えていない。",
        "2026-11-01: 根拠を名前だけで書いていた段（「スカラー倍は行列の積の外へ出せる」「単位行列の性質 IA=A, AI=A」「同じ元の差は零行列」）を、" +
          "左右の因子それぞれの主張と単位元の左右それぞれの主張への参照に替え、二つの主張を同時に使っていた二段を四段に割った。" +
          "右辺の 0 を def_zero_matrix の零行列 O に、I を def_identity_matrix の I_{Mat(n,C)} にした。",
      ],
    },
  },
  {
    id: "linear_space_general_004_lemma_centralizer_is_scalar",
    kind: "claim",
    origin: { path: "_old/typst/parts/002_線型空間の一般論/003_lemma_全行列と可換な行列はスカラー.typ", ordinal: 4 },
    title: { tex: String.raw`\mathrm{Mat}(2^M,\mathbb{C}) \text{: an element that commutes with every element is a scalar}` },
    labels: ["centralizer_is_scalar"],
    lean: ["Ising2D.centralizer_is_scalar"],
    statement: [
      paragraph(["The entrywise products of matrix units are as in ", ref("mat_mult"), ", and the operations on complex coefficients are as in ", ref("complex_numbers_form_a_field"), "."]),
      paragraph([
        "Let ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ". If ",
        math(String.raw`W \in \mathrm{Mat}(2^M,\mathbb{C})`),
        " satisfies ",
        math(String.raw`Wx = xW`),
        " for all ",
        math(String.raw`x \in \mathrm{Mat}(2^M,\mathbb{C})`),
        ", then there exists ",
        math(String.raw`c \in \mathbb{C}`),
        " such that ",
        math(String.raw`W = c\cdot I_{\mathrm{Mat}(2^M,\mathbb{C})}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1: matrix units of ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        ". Let the matrix units of ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " be",
      ]),
      displayMath(
        String.raw`E_{11}=\begin{pmatrix}1&0\\0&0\end{pmatrix},\quad
E_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix},\quad
E_{21}=\begin{pmatrix}0&0\\1&0\end{pmatrix},\quad
E_{22}=\begin{pmatrix}0&0\\0&1\end{pmatrix}`,
      ),
      paragraph([
        "For any ",
        math(String.raw`A=\begin{pmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{pmatrix}\in\mathrm{Mat}(2,\mathbb{C})`),
        ", we have",
      ]),
      displayMath(
        String.raw`A = a_{11}E_{11} + a_{12}E_{12} + a_{21}E_{21} + a_{22}E_{22} \quad (\because \text{comparison of entries})`,
      ),
      paragraph([
        "Since this holds, ",
        math(String.raw`\mathcal{E}_0 := \{E_{11},E_{12},E_{21},E_{22}\}`),
        " spans ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        ", and since ",
        math(String.raw`\dim_{\mathbb{C}}\mathrm{Mat}(2,\mathbb{C})=4=\#\mathcal{E}_0`),
        ", ",
        math(String.raw`\mathcal{E}_0`),
        " is a basis. By computing entries, for ",
        math(String.raw`i,j,k,l\in\{1,2\}`),
        " we have",
      ]),
      displayMath(
        String.raw`E_{ij}E_{kl} = \delta_{jk}E_{il} \quad (\because \text{entrywise computation of the matrix product})`,
      ),
      paragraph([
        "(where ",
        math(String.raw`\delta_{jk}`),
        " is the Kronecker delta). In particular, ",
        math(String.raw`E_{11}+E_{22}=\begin{pmatrix}1&0\\0&1\end{pmatrix}=I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ". For multi-indices ",
        math(String.raw`I=(i_1,\dots,i_M),\ J=(j_1,\dots,j_M)\in\{1,2\}^M`),
        " we set ",
        math(String.raw`E_{IJ}:=E_{i_1 j_1}\boxtimes E_{i_2 j_2}\boxtimes\cdots\boxtimes E_{i_M j_M}\in\mathrm{Mat}(2^M,\mathbb{C})`),
        " (the Kronecker product of ",
        ref("def_kronecker"),
        "; this is a complex matrix of order ",
        math(String.raw`2^M`),
        "). The set ",
        math(String.raw`\mathcal{E}:=\{E_{IJ}:I,J\in\{1,2\}^M\}`),
        " is a basis of ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " (",
        ref("tensor_basis"),
        " (1)). Its number of elements is ",
        math(String.raw`\#\mathcal{E}=(2^M)^2=4^M`),
        ".",
      ]),
      paragraph([
        "Step 2: the product formula for the matrix units ",
        math(String.raw`E_{IJ}`),
        ". For ",
        math(String.raw`I,J,K,L\in\{1,2\}^M`),
        ", in a single chain,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
E_{IJ} E_{KL}
&= (E_{i_1 j_1}\boxtimes\cdots\boxtimes E_{i_M j_M})(E_{k_1 l_1}\boxtimes\cdots\boxtimes E_{k_M l_M})
&&(\because E_{IJ} \text{: definition}) \\
&= (E_{i_1 j_1}E_{k_1 l_1})\boxtimes\cdots\boxtimes(E_{i_M j_M}E_{k_M l_M})
&&(\because \blkref{kronecker_product_rule}\ (1)) \\
&= (\delta_{j_1 k_1}E_{i_1 l_1})\boxtimes\cdots\boxtimes(\delta_{j_M k_M}E_{i_M l_M})
&&(\because \text{by Step 1, } E_{ij}E_{kl}=\delta_{jk}E_{il}\text{. }\blkref{scalar_multiple_by_one}\text{, }\blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= \left(\prod_{r=1}^M \delta_{j_r k_r}\right)E_{IL}
&&(\because \blkref{kronecker_multilinear}\ \text{applied to each factor, } M \text{ times}\text{. }\blkref{scalar_multiple_is_associative})
\end{aligned}`,
      ),
      paragraph([
        "Setting ",
        math(String.raw`\delta_{JK}:=\prod_{r=1}^M \delta_{j_r k_r}`),
        ", this equals ",
        math(String.raw`1`),
        " if ",
        math(String.raw`J=K`),
        " and ",
        math(String.raw`0`),
        " otherwise, so ",
        math(String.raw`E_{IJ}E_{KL}=\delta_{JK}E_{IL}`),
        ". Also, in a single chain,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
I_{\mathrm{Mat}(2^M,\mathbb{C})}
&= I_{\mathrm{Mat}(2,\mathbb{C})}\boxtimes\cdots\boxtimes I_{\mathrm{Mat}(2,\mathbb{C})}
&&(\because \blkref{kronecker_product_rule}\ (2)\ \text{read from right to left}) \\
&= (E_{11}+E_{22})\boxtimes\cdots\boxtimes(E_{11}+E_{22})
&&(\because \text{by Step 1, } I_{\mathrm{Mat}(2,\mathbb{C})}=E_{11}+E_{22}) \\
&= \sum_{P=(p_1,\dots,p_M)\in\{1,2\}^M}
   E_{p_1 p_1}\boxtimes\cdots\boxtimes E_{p_M p_M}
&&(\because \blkref{kronecker_multilinear}\ \text{applied to each factor, } M \text{ times}) \\
&= \sum_{P\in\{1,2\}^M} E_{PP}
&&(\because E_{PP} \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "Step 3: expand ",
        math(String.raw`W`),
        " in the matrix units and determine the coefficients from commutativity. Since ",
        math(String.raw`\mathcal{E}`),
        " is a basis, ",
        math(String.raw`W`),
        " has a unique expansion ",
        math(String.raw`W=\sum_{I,J\in\{1,2\}^M} w_{IJ}E_{IJ}`),
        " (",
        math(String.raw`w_{IJ}\in\mathbb{C}`),
        "). By assumption, ",
        math(String.raw`W E_{KL}=E_{KL} W`),
        " for each ",
        math(String.raw`E_{KL}`),
        ". The left-hand side is",
      ]),
      displayMath(
        String.raw`\begin{aligned}
W E_{KL}
&= \left(\sum_{I,J} w_{IJ}E_{IJ}\right)E_{KL}
&&(\because W \text{: expansion in the basis } \mathcal{E} \text{}) \\
&= \sum_{I,J} w_{IJ}(E_{IJ}E_{KL})
&&(\because \text{bilinearity of the product}\text{. }\blkref{finite_sum_of_matrices_distributes_in_left_factor}\text{, }\blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \sum_{I,J} w_{IJ}\delta_{JK}E_{IL}
&&(\because \text{the product formula of Step 2}) \\
&= \sum_{I\in\{1,2\}^M} w_{IK}E_{IL}
&&(\because \delta_{JK} \text{ is nonzero only for } J=K \text{}\text{. }\blkref{finite_sum_of_matrices_with_single_nonzero_term})
\end{aligned}`,
      ),
      paragraph(["The right-hand side is"]),
      displayMath(
        String.raw`\begin{aligned}
E_{KL} W
&= E_{KL}\left(\sum_{I,J} w_{IJ}E_{IJ}\right)
&&(\because W \text{: expansion in the basis } \mathcal{E} \text{}) \\
&= \sum_{I,J} w_{IJ}(E_{KL}E_{IJ})
&&(\because \text{bilinearity of the product}\text{. }\blkref{finite_sum_of_matrices_distributes_in_right_factor}\text{, }\blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \sum_{I,J} w_{IJ}\delta_{LI}E_{KJ}
&&(\because \text{the product formula of Step 2}) \\
&= \sum_{J\in\{1,2\}^M} w_{LJ}E_{KJ}
&&(\because \delta_{LI} \text{ is nonzero only for } I=L \text{, and the terms with }I \neq L\text{ are sums of zero matrices, hence }O\text{ (}\blkref{finite_sum_of_zero_matrices}\text{). }\blkref{finite_sum_of_matrices_with_single_nonzero_term})
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`\mathcal{E}`),
        " is a basis, the coefficients on both sides agree (compare the entries of both sides: ", ref("finite_sum_of_matrices_entrywise"), ", ", ref("finite_sum_with_single_nonzero_term"), ", ", ref("complex_times_zero_is_zero"), "). Fix arbitrary ",
        math(String.raw`P,Q\in\{1,2\}^M`),
        " and compare the coefficients of ",
        math(String.raw`E_{PQ}`),
        ".",
      ]),
      paragraph([
        "Case 1: ",
        math(String.raw`Q=L`),
        " and ",
        math(String.raw`P=K`),
        ". On the left-hand side the coefficient of ",
        math(String.raw`E_{PL}`),
        " is ",
        math(String.raw`w_{PK}=w_{KK}`),
        ", and on the right-hand side the coefficient of ",
        math(String.raw`E_{KQ}`),
        " is ",
        math(String.raw`w_{LQ}=w_{LL}`),
        ", so ",
        math(String.raw`w_{KK}=w_{LL}`),
        ". Since this holds for arbitrary ",
        math(String.raw`K,L`),
        ", the diagonal coefficients are a constant ",
        math(String.raw`c:=w_{KK}`),
        " independent of ",
        math(String.raw`K`),
        ".",
      ]),
      paragraph([
        "Case 2: ",
        math(String.raw`K\neq L`),
        " and ",
        math(String.raw`P=K,\ Q=K`),
        " (comparison of the coefficients of ",
        math(String.raw`E_{KK}`),
        "). Since the second index of this matrix unit satisfies ",
        math(String.raw`K\neq L`),
        ", ",
        math(String.raw`E_{KK}`),
        " does not appear on the left-hand side and its coefficient is ",
        math(String.raw`0`),
        "; on the right-hand side the coefficient of ",
        math(String.raw`E_{KK}`),
        " is ",
        math(String.raw`w_{LK}`),
        ", so ",
        math(String.raw`w_{LK}=0`),
        ". That is, all off-diagonal coefficients ",
        math(String.raw`w_{IJ}`),
        " with ",
        math(String.raw`I\neq J`),
        " are ",
        math(String.raw`0`),
        ".",
      ]),
      paragraph(["Step 4: conclusion."]),
      displayMath(
        String.raw`\begin{aligned}
W
&= \sum_{I,J\in\{1,2\}^M} w_{IJ}E_{IJ}
&&(\because \text{the expansion of } W \text{ in the basis } \mathcal{E} \text{ from Step 3}) \\
&= \sum_{P\in\{1,2\}^M} w_{PP}E_{PP}
&&(\because \text{Step 3: the off-diagonal coefficients are } 0\text{. }\blkref{zero_scalar_multiple_is_zero_matrix}\text{, }\blkref{finite_sum_of_matrices_with_single_nonzero_term}) \\
&= \sum_{P\in\{1,2\}^M} c\,E_{PP}
&&(\because \text{Step 3: the diagonal coefficients are the common } c) \\
&= c\sum_{P\in\{1,2\}^M} E_{PP}
&&(\because \text{scalar multiple of a sum}\text{. }\blkref{finite_sum_of_scalar_multiples}) \\
&= c\cdot I_{\mathrm{Mat}(2^M,\mathbb{C})}
&&(\because I_{\mathrm{Mat}(2^M,\mathbb{C})}=\sum_{P\in\{1,2\}^M} E_{PP})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。I_{(Mat(2,C))^{⊗M}} を 2^M 次の単位行列 I_{Mat(2^M,C)} へ、Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "抽象テンソル積の記法を廃した。Mat(2,C)^{⊗M}（抽象テンソル冪）を <def_kronecker> の" +
          "クロネッカー積が住む具体的な空間 Mat(2^M,C) へ、I_{(Mat(2,C))^{⊗M}} を 2^M 次の" +
          "単位行列 I_{Mat(2^M,C)} へ置き換えた（README のゴール設定 2 節に従う）。",
        "2026-08-17: 式変形の書き方の統一。Step 3 の二本の鎖の第 1 段（W E_{KL}・E_{KL} W を展開で書く行）と" +
          "Step 4 の鎖の第 1 段（W の展開）に根拠が無かったので、行末に (∵ W の基底 𝓔 による展開) を置いた。" +
          "段は増減せず、主張も証明の筋も変えていない。",
        "2026-09-01 の式変形統一で、Step 3 の二本の鎖と Step 4 の鎖に行中の \\quad(\\because …) で" +
          "置かれていた根拠 13 行を、他の証明と同じ行末の根拠列（aligned の &&）へ揃えた。" +
          "内容・式変形・根拠・参照は変えていない。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: Step 2 の I_{Mat(2^M,ℂ)} の展開の鎖の後に置いていた「（引いたのは kronecker_product_rule (2) と kronecker_multilinear である）」を削り、その鎖の 1 行目の根拠を \\blkref{kronecker_product_rule} (2)、3 行目を \\blkref{kronecker_multilinear} にした（docs/context/証明の書き方.md の「根拠は式変形の各行から引く。証明の末尾に参照の一覧を置かない」）。同じ Step の E_{IJ}E_{KL} の鎖で名前だけで書いていた「クロネッカー積の積の規則」「各因子についての線型性を M 回」も \\blkref{kronecker_product_rule} (1)・\\blkref{kronecker_multilinear} にした。式・鎖の両端・段数は不変。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: Step 2 の E_{IJ}E_{KL} の鎖の前の導入の文が、鎖の行の \\blkref と同じ参照（kronecker_product_rule (1)・kronecker_multilinear）と「Step 1 より」を並べていたので、導入の文から削り、Step 1 を引く行の根拠を「Step 1 の E_{ij}E_{kl}=δ_{jk}E_{il}」と書いた。I_{Mat(2^M,ℂ)} の展開の鎖の前の「各因子に I_{Mat(2,ℂ)}=E_{11}+E_{22} を代入して展開すると」も行の根拠と重なるので「また、一続きに」とし、その行の根拠を「Step 1 の I_{Mat(2,ℂ)}=E_{11}+E_{22}」と書いた。E_{IJ}E_{KL} の鎖の 1 行目に欠けていた根拠「E_{IJ} の定め方」を足した。式・鎖の両端・段数は不変。",
      ],
    },
  },
  {
    id: "linear_space_general_002b_definition_matrix_norm",
    kind: "definition",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 3 },
    title: { text: "Norms of column vectors and matrices, and convergence" },
    labels: ["def_matrix_norm"],
    lean: ["Ising2D.matrix_frobenius_norm_eq_sqrt_sum_sq", "Ising2D.vecNorm_eq_sqrt_sum_abs_sq", "Ising2D.vecNormSq_eq_sum", "Ising2D.real_sequence_tendsto_iff", "Ising2D.complex_sequence_tendsto_iff", "Ising2D.matrix_sequence_tendsto_iff", "Ising2D.tensorPow_sequence_tendsto_iff", "Ising2D.limUnder_matrix_eq_of_tendsto"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", and let ",
        math(String.raw`d, n \in \mathbb{Z}_{\geq 1}`),
        ".",
      ]),
      paragraph([
        "Let ",
        math(String.raw`|\cdot| : K \to \mathbb{R}_{\geq 0}`),
        " be the absolute value of real numbers when ",
        math(String.raw`K=\mathbb{R}`),
        ", and the absolute value of ",
        ref("def_complex_absolute_value"),
        " when ",
        math(String.raw`K=\mathbb{C}`),
        " (by ",
        ref("abs_basic_properties"),
        " (5), the two agree when ",
        math(String.raw`\mathbb{R}`),
        " is embedded in ",
        math(String.raw`\mathbb{C}`),
        " by ",
        math(String.raw`\iota_{\mathbb{R}\to\mathbb{C}}`),
        " (", ref("inclusion_rr_to_cc"), ")).",
      ]),
      paragraph([
        "We define the norm of ",
        math(String.raw`w = (w_1,\dots,w_d) \in K^d`),
        " by",
      ]),
      displayMath(
        String.raw`\|w\| := \sqrt{\sum_{i=1}^{d} |w_i|^2}^{\,(\mathbb{R}_{\ge 0})} \in \mathbb{R}_{\ge 0}`,
      ),
      paragraph([
        "Also, we define the norm of ",
        math(String.raw`A = (a_{ij})_{1\le i,j\le n} \in \mathrm{Mat}(n,K)`),
        " by",
      ]),
      displayMath(
        String.raw`\|A\| := \sqrt{\sum_{i=1}^{n}\sum_{j=1}^{n} |a_{ij}|^2}^{\,(\mathbb{R}_{\ge 0})} \in \mathbb{R}_{\ge 0}`,
      ),
      paragraph([
        "(in both cases the expression under the square root is a finite sum of nonnegative real numbers, so it is determined by ",
        ref("definition_of_sqrt_r_positive"),
        ").",
      ]),
      paragraph([
        "For a sequence ",
        math(String.raw`(A_N)_{N \in \mathbb{Z}_{\ge 0}}`),
        " in ",
        math(String.raw`\mathrm{Mat}(n,K)`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(n,K)`),
        ", we define",
      ]),
      displayMath(
        String.raw`A_N \to A \overset{\mathrm{def}}{\Longleftrightarrow}
\|A_N - A\| \to 0 \ (N\to\infty)`,
      ),
      paragraph([
        "(the right-hand side is the convergence of the sequence of real numbers ",
        math(String.raw`(\|A_N-A\|)_N`),
        " to ",
        math(String.raw`0`),
        "). In this case ",
        math(String.raw`A`),
        " is called the limit of ",
        math(String.raw`(A_N)`),
        ", and we write ",
        math(String.raw`A = \lim_{N\to\infty} A_N`),
        ". Furthermore, for ",
        math(String.raw`B_0, B_1, \dots \in \mathrm{Mat}(n,K)`),
        ", if the partial sums ",
        math(String.raw`S_N := \sum_{m=0}^{N} B_m`),
        " converge to ",
        math(String.raw`S`),
        ", we write",
      ]),
      displayMath(String.raw`\sum_{m=0}^{\infty} B_m := S`),
      paragraph(["."]),
      paragraph([
        "Convergence of sequences in ",
        math(String.raw`K^d`),
        " is likewise defined by ",
        math(String.raw`\|w_N - w\| \to 0`),
        ". For a sequence ",
        math(String.raw`(a_N)_{N \in \mathbb{Z}_{\ge 0}}`),
        " in ",
        math(String.raw`K`),
        " and ",
        math(String.raw`a \in K`),
        " as well, we define ",
        math(String.raw`a_N \to a`),
        " by the convergence of the sequence of real numbers ",
        math(String.raw`|a_N - a| \to 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）に対応ブロックは無い。原文は行列ノルムの劣乗法性" +
          "（labels: matrix_norm_submultiplicativity）や exp 級数の収束（labels: exp_converges）で" +
          "ノルム記号を使うが、ノルムそのものの定義がどこにも無かったため、" +
          "初出の直前に置いた。採用したのは Frobenius ノルム（成分の平方和の平方根）で、" +
          "これは 005 章の M(n;C) の内積・ノルムの定義（原文では TODO）が意図する" +
          "Hilbert--Schmidt 内積 ⟨A,B⟩ = tr(A^* B) から定まるノルムと同一である。",
          "K の列の収束 a_N → a :⇔ |a_N − a| → 0 は、数の exp が指数級数の部分和の極限であること（labels: scalar_exp_is_limit_of_partial_sums）の主張の収束の意味を定めるために、K^d の列の収束と並べて足した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_nonnegative_real_square_is_monotone",
    kind: "claim",
    title: { text: "Monotonicity of squaring on nonnegative real numbers" },
    labels: ["nonnegative_real_square_is_monotone"],
    lean: ["Ising2D.nonnegative_real_square_is_monotone"],
    statement: [
      paragraph([
        "If ",
        math(String.raw`u,v\in\mathbb{R}_{\ge 0}`),
        " satisfy ",
        math(String.raw`u\le v`),
        ", then ",
        math(String.raw`u^2\le v^2`),
        ".",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
u^2&=u\cdot u &&(\because\ \blkref{square_of_real_number_is_product})\\
&\le v\cdot u &&(\because\ u\le v,\ u\ge0)\\
&\le v\cdot v &&(\because\ u\le v,\ v\ge0)\\
&=v^2 &&(\because\ \blkref{square_of_real_number_is_product})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: matrix_norm_triangle_inequality の証明の中の Step 0 の前半（u ≤ v ⇒ u² ≤ v²）を、matrix_norm_triangle_inequality・matrix_norm_submultiplicativity・matrix_completeness が使うので主張にした。逆向き（u² ≤ v² ⇒ u ≤ v）は既存の主張 nonnegative_real_order_from_squares が持つ。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_absolute_value_of_real_or_complex_basic_properties",
    kind: "claim",
    title: { text: "Multiplicativity, triangle inequality, and nondegeneracy of the absolute value on real and complex numbers" },
    labels: ["absolute_value_of_real_or_complex_basic_properties"],
    lean: ["Ising2D.absolute_value_of_real_or_complex_basic_properties"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", and let ",
        math(String.raw`|\cdot| : K \to \mathbb{R}_{\geq 0}`),
        " be the absolute value of ",
        ref("def_matrix_norm"),
        " (the one of ",
        ref("def_real_absolute_value"),
        " when ",
        math(String.raw`K=\mathbb{R}`),
        ", and the one of ",
        ref("def_complex_absolute_value"),
        " when ",
        math(String.raw`K=\mathbb{C}`),
        "). For ",
        math(String.raw`z,w\in K`),
        ", the following hold.",
      ]),
      list([
        ["(1) ", math(String.raw`|zw|=|z|\,|w|`), "."],
        ["(2) ", math(String.raw`|z+w|\le|z|+|w|`), "."],
        ["(3) ", math(String.raw`|z|=0\iff z=0`), "."],
      ]),
    ],
    proof: [
      paragraph([
        "The case ",
        math(String.raw`K=\mathbb{R}`),
        ". (1) follows from ",
        ref("real_abs_of_product"),
        " (",
        math(String.raw`a \to z,\ b \to w`),
        "), and (2) from ",
        ref("real_abs_triangle_inequality"),
        " (",
        math(String.raw`a \to z,\ b \to w`),
        "). For (3) we split into cases by the sign of ",
        math(String.raw`z`),
        ". When ",
        math(String.raw`z\ge 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
|z|&=z &&\bigl(\because\ \blkref{def_real_absolute_value}\ (z \geq 0)\bigr)
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`|z|=0`),
        " and ",
        math(String.raw`z=0`),
        " are equivalent. When ",
        math(String.raw`z<0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
|z|&=-z &&\bigl(\because\ \blkref{def_real_absolute_value}\ (z < 0)\bigr)\\
&>0 &&\bigl(\because\ z<0\ \text{: reversing the signs of both sides}\bigr)
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`|z|\ne 0`),
        ", and also ",
        math(String.raw`z\ne 0`),
        " since ",
        math(String.raw`z<0`),
        ". Hence neither ",
        math(String.raw`|z|=0`),
        " nor ",
        math(String.raw`z=0`),
        " holds, and they are equivalent.",
      ]),
      paragraph([
        "The case ",
        math(String.raw`K=\mathbb{C}`),
        ". (1), (2), (3) follow from ",
        ref("abs_basic_properties"),
        " (3), (5), (3) respectively (",
        math(String.raw`z_1 \to z,\ z_2 \to w`),
        "; the ",
        math(String.raw`0`),
        " in (3) is ",
        math(String.raw`0_{\mathbb{C}}`),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: matrix_norm_triangle_inequality の証明の中の Step 1（K = ℝ・ℂ の絶対値の性質）を、matrix_norm_triangle_inequality・matrix_norm_submultiplicativity が使うので主張にした。もとの Step 1 は K = ℝ の場合を ι_{ℝ→ℂ} で ℂ へ送って abs_basic_properties (6) から導いていたが、ここでは K = ℝ の場合を本文の実数の絶対値の主張（real_abs_of_product・real_abs_triangle_inequality・def_real_absolute_value）で示した。数学の内容（四つの性質が K = ℝ・ℂ で成り立つこと）は同じである。もとの Step 1 の非負性 |z| ≥ 0 は、引く箇所が無く、def_matrix_norm の |·| : K → ℝ_{≥0} が与えるので主張に入れなかった。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_real_finite_sequence_cauchy_schwarz",
    kind: "claim",
    title: { text: "The Cauchy--Schwarz inequality for finite sequences" },
    labels: ["real_finite_sequence_cauchy_schwarz"],
    lean: ["Ising2D.real_finite_sum_cauchy_schwarz"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m\in\mathbb{Z}_{\ge 1}`),
        " and ",
        math(String.raw`u_1,\dots,u_m,v_1,\dots,v_m\in\mathbb{R}`),
        ",",
      ]),
      displayMath(
        String.raw`\left(\sum_{k=1}^{m}u_kv_k\right)^2
\le \left(\sum_{k=1}^{m}u_k^2\right)\left(\sum_{k=1}^{m}v_k^2\right)`,
      ),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Set ",
        math(String.raw`P:=\sum_k u_k^2,\ Q:=\sum_k v_k^2,\ R:=\sum_k u_kv_k`),
        ". When ",
        math(String.raw`Q=0`),
        ", since a finite sum of nonnegative numbers is ",
        math(String.raw`0`),
        ", each ",
        math(String.raw`v_k^2=0`),
        ", that is, ",
        math(String.raw`v_k=0`),
        ", so ",
        math(String.raw`R=0`),
        " (", ref("real_times_zero_is_zero"), ")",
        " and hence ",
        math(String.raw`R^2=0=PQ`),
        " (", ref("square_of_real_number_is_product"), ", ", ref("real_times_zero_is_zero"), ")",
        ". When ",
        math(String.raw`Q>0`),
        ", for any ",
        math(String.raw`t\in\mathbb{R}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&\le\sum_{k=1}^{m}(u_k-tv_k)^2
&&(\because \text{the square of a real number is nonnegative, and a finite sum of nonnegative numbers is nonnegative}) \\
&= \sum_{k=1}^{m}\left(u_k^2-2tu_kv_k+t^2v_k^2\right)
&&(\because \text{distributivity}) \\
&= P-2tR+t^2Q
&&(\because P,\ Q,\ R \text{: their definitions, and splitting of the finite sum}\text{. }\blkref{finite_sum_of_real_sums}\text{, }\blkref{finite_sum_of_real_differences}\text{, }\blkref{finite_sum_of_real_scalar_multiples})
\end{aligned}`,
      ),
      paragraph([
        "so, setting ",
        math(String.raw`t:=R/Q`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&\le P-2\frac{R}{Q}R+\left(\frac{R}{Q}\right)^2Q
&&(\because \text{substituting } t=R/Q \text{ into the inequality above}) \\
&= P-2\frac{R^2}{Q}+\frac{R^2}{Q}
&&(\because Q>0 \text{ permits the cancellation}) \\
&= P-\frac{R^2}{Q}
&&(\because \text{collecting like terms})
\end{aligned}`,
      ),
      paragraph(["Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
R^2
&= \frac{R^2}{Q}\cdot Q
&&(\because Q>0 \text{ and the arithmetic operations of } \mathbb{R} \text{}) \\
&\le P\cdot Q
&&(\because \text{the preceding } 0\le P-R^2/Q \text{ gives, by moving a term to the other side, } R^2/Q\le P \text{; and multiplying both sides by the positive number } Q \text{ preserves the order})
\end{aligned}`,
      ),
      paragraph([
        "That is, ",
        math(String.raw`R^2\le PQ`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: matrix_norm_triangle_inequality の証明の中の Step 4（有限列に対する Cauchy--Schwarz の不等式）を、matrix_norm_triangle_inequality・matrix_norm_submultiplicativity・exp_converges が使うので主張にした。証明は Step 4 の段をそのまま写した。",
      ],
    },
  },
  {
    id: "linear_space_general_002c_claim_matrix_norm_triangle_inequality",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 3 },
    title: { text: "Basic properties of the norm (nondegeneracy, homogeneity, triangle inequality)" },
    labels: ["matrix_norm_triangle_inequality"],
    lean: ["Ising2D.matrix_norm_add_le", "Ising2D.matrix_norm_nonneg_and_eq_zero_iff", "Ising2D.matrix_norm_smul", "Ising2D.matrix_limit_unique", "Ising2D.matrix_limit_unique_of_tendsto", "Ising2D.nonneg_real_le_iff_sq_le", "Ising2D.vector_norm_nonneg_and_eq_zero_iff", "Ising2D.vector_norm_smul", "Ising2D.vector_norm_add_le"],
    statement: [
      paragraph([
        "For the norm of ",
        ref("def_matrix_norm"),
        ", the following hold for ",
        math(String.raw`A, B \in \mathrm{Mat}(n,K)`),
        " and ",
        math(String.raw`c \in K`),
        ".",
      ]),
      list([
        [
          "(1) ",
          math(String.raw`\|A\| \ge 0`),
          ", and ",
          math(String.raw`\|A\| = 0 \iff A = O`),
          " (",
          math(String.raw`O`),
          " is the zero matrix).",
        ],
        ["(2) ", math(String.raw`\|cA\| = |c|\,\|A\|`), "."],
        ["(3) ", math(String.raw`\|A+B\| \le \|A\| + \|B\|`), "."],
        [
          "(4) The limit in the sense of ",
          ref("def_matrix_norm"),
          " is unique if it exists. That is, if ",
          math(String.raw`A_N \to A`),
          " and ",
          math(String.raw`A_N \to A'`),
          ", then ",
          math(String.raw`A = A'`),
          ".",
        ],
      ]),
      paragraph([
        "The same 4 properties hold for the norm of ",
        math(String.raw`K^d`),
        " (the proof is identical, with the double index of the entries replaced by a single index).",
      ]),
    ],
    proof: [
      paragraph([
        "Below we set ",
        math(String.raw`A=(a_{ij})`),
        " and ",
        math(String.raw`B=(b_{ij})`),
        ", and sums run over all ",
        math(String.raw`1\le i,j\le n`),
        ".",
      ]),
      paragraph([
        "Step 0: monotonicity of squaring on nonnegative real numbers. For ",
        math(String.raw`u,v\in\mathbb{R}_{\ge 0}`),
        ", ",
        math(String.raw`u\le v\Rightarrow u^2\le v^2`),
        " is ",
        ref("nonnegative_real_square_is_monotone"),
        ", and ",
        math(String.raw`u^2\le v^2\Rightarrow u\le v`),
        " is ",
        ref("nonnegative_real_order_from_squares"),
        ". In particular, if ",
        math(String.raw`u^2=v^2`),
        ", applying ",
        ref("nonnegative_real_order_from_squares"),
        " to ",
        math(String.raw`u^2\le v^2`),
        " and to ",
        math(String.raw`v^2\le u^2`),
        " gives ",
        math(String.raw`u\le v`),
        " and ",
        math(String.raw`v\le u`),
        ", that is, ",
        math(String.raw`u=v`),
        ".",
      ]),
      paragraph([
        "Step 1: properties of the absolute value. For ",
        math(String.raw`z,w\in K`),
        ",",
      ]),
      displayMath(
        String.raw`|zw|=|z|\,|w|, \qquad |z+w|\le|z|+|w|,
\qquad \left(|z|=0\iff z=0\right)`,
      ),
      paragraph([
        "hold (",
        ref("absolute_value_of_real_or_complex_basic_properties"),
        " (1)(2)(3)).",
      ]),
      paragraph([
        "Step 2: (1). By ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`\|A\|\ge 0`),
        ". Also, by Step 0, ",
        math(String.raw`\|A\|=0`),
        " and ",
        math(String.raw`\|A\|^2=0`),
        " are equivalent, and",
      ]),
      displayMath(
        String.raw`\|A\|^2=\sum_{i,j}|a_{ij}|^2`,
      ),
      paragraph([
        "is a finite sum of nonnegative real numbers, so ",
        math(String.raw`\|A\|^2=0`),
        " is equivalent to “",
        math(String.raw`|a_{ij}|^2=0`),
        " for all ",
        math(String.raw`i,j`),
        "” (if a finite sum of nonnegative numbers is ",
        math(String.raw`0`),
        ", then each term is ",
        math(String.raw`0`),
        "; the converse is clear). By Step 1, ",
        math(String.raw`|a_{ij}|=0\iff a_{ij}=0`),
        ", so ",
        math(String.raw`\|A\|=0\iff A=O`),
        ".",
      ]),
      paragraph(["Step 3: (2). By the multiplicativity in Step 1,"]),
      displayMath(
        String.raw`\begin{aligned}
\|cA\|^2
&= \sum_{i,j}|c\,a_{ij}|^2
&&(\because \text{definition of the norm and } (cA)_{ij}=c\,a_{ij}) \\
&= \sum_{i,j}\left(|c|\,|a_{ij}|\right)^2
&&(\because \text{multiplicativity in Step 1, } |zw|=|z||w|) \\
&= \sum_{i,j}|c|^2\,|a_{ij}|^2
&&(\because \text{the square of a product is the product of the squares}\text{. }\blkref{product_of_real_powers_is_power_of_product}) \\
&= |c|^2\sum_{i,j}|a_{ij}|^2
&&(\because \text{distributivity for finite sums}\text{. }\blkref{finite_sum_of_real_scalar_multiples}) \\
&= |c|^2\,\|A\|^2
&&(\because \text{definition of the norm}) \\
&= \left(|c|\,\|A\|\right)^2
&&(\because \text{the square of a product is the product of the squares}\text{. }\blkref{product_of_real_powers_is_power_of_product})
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`\|cA\|\ge 0`),
        " and ",
        math(String.raw`|c|\,\|A\|\ge 0`),
        ", Step 0 gives ",
        math(String.raw`\|cA\|=|c|\,\|A\|`),
        ".",
      ]),
      paragraph([
        "Step 4: the Cauchy--Schwarz inequality for finite sequences. For ",
        math(String.raw`m\in\mathbb{Z}_{\ge 1}`),
        " and ",
        math(String.raw`u_1,\dots,u_m,v_1,\dots,v_m\in\mathbb{R}`),
        ",",
      ]),
      displayMath(
        String.raw`\left(\sum_{k=1}^{m}u_kv_k\right)^2
\le \left(\sum_{k=1}^{m}u_k^2\right)\left(\sum_{k=1}^{m}v_k^2\right)`,
      ),
      paragraph([
        "holds (",
        ref("real_finite_sequence_cauchy_schwarz"),
        ").",
      ]),
      paragraph([
        "Step 5: (3). We use the triangle inequality in Step 1 and Step 0. For each ",
        math(String.raw`i,j`),
        " we have ",
        math(String.raw`|a_{ij}+b_{ij}|\le|a_{ij}|+|b_{ij}|`),
        ", and since both sides are nonnegative,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|a_{ij}+b_{ij}|^2
&\le\left(|a_{ij}|+|b_{ij}|\right)^2
&&(\because \text{applying Step 0 to } u=|a_{ij}+b_{ij}|,\ v=|a_{ij}|+|b_{ij}| \text{}) \\
&= |a_{ij}|^2+2|a_{ij}||b_{ij}|+|b_{ij}|^2
&&(\because \text{distributivity})
\end{aligned}`,
      ),
      paragraph(["Adding these over ", math(String.raw`i,j`), ","]),
      displayMath(
        String.raw`\begin{aligned}
\|A+B\|^2
&= \sum_{i,j}|a_{ij}+b_{ij}|^2
&&(\because \text{definition of the norm and } (A+B)_{ij}=a_{ij}+b_{ij}) \\
&\le \sum_{i,j}\left(|a_{ij}|^2+2|a_{ij}||b_{ij}|+|b_{ij}|^2\right)
&&(\because \text{adding the termwise inequalities above over } i,j \text{}\text{. }\blkref{finite_sum_of_real_numbers_is_monotone}) \\
&= \sum_{i,j}|a_{ij}|^2+2\sum_{i,j}|a_{ij}||b_{ij}|+\sum_{i,j}|b_{ij}|^2
&&(\because \text{splitting of finite sums and distributivity}\text{. }\blkref{finite_sum_of_real_sums}\text{, }\blkref{finite_sum_of_real_scalar_multiples}) \\
&= \|A\|^2+2\sum_{i,j}|a_{ij}||b_{ij}|+\|B\|^2
&&(\because \text{definition of the norm})
\end{aligned}`,
      ),
      paragraph([
        "Here, applying Step 4 to the ",
        math(String.raw`m=n^2`),
        " indices ",
        math(String.raw`(i,j)`),
        " with ",
        math(String.raw`u_{(i,j)}=|a_{ij}|,\ v_{(i,j)}=|b_{ij}|`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sum_{i,j}|a_{ij}||b_{ij}|\right)^2
&\le\left(\sum_{i,j}|a_{ij}|^2\right)\left(\sum_{i,j}|b_{ij}|^2\right)
&&(\because \text{Step 4}) \\
&= \|A\|^2\|B\|^2
&&(\because \text{definition of the norm}) \\
&= \left(\|A\|\,\|B\|\right)^2
&&(\because \text{the square of a product is the product of the squares}\text{. }\blkref{product_of_real_powers_is_power_of_product})
\end{aligned}`,
      ),
      paragraph(["Also,"]),
      displayMath(
        String.raw`\begin{aligned}
0
&\le \sum_{i,j}|a_{ij}||b_{ij}|
&&(\because\ \text{a finite sum of nonnegative real numbers is nonnegative}) \\
0
&\le \|A\|\,\|B\|
&&(\because\ \text{norms are nonnegative, and a product of nonnegative real numbers is nonnegative}) \\
\sum_{i,j}|a_{ij}||b_{ij}|
&\le \|A\|\,\|B\|
&&(\because\ \text{the preceding inequality of squares and Step 0})
\end{aligned}`,
      ),
      paragraph(["Hence"]),
      displayMath(
        String.raw`\begin{aligned}
\|A+B\|^2
&\le\|A\|^2+2\sum_{i,j}|a_{ij}||b_{ij}|+\|B\|^2
&&(\because \text{the computation above}) \\
&\le\|A\|^2+2\|A\|\,\|B\|+\|B\|^2
&&(\because \sum_{i,j}|a_{ij}||b_{ij}|\le\|A\|\,\|B\|) \\
&=\left(\|A\|+\|B\|\right)^2
&&(\because \text{distributivity})
\end{aligned}`,
      ),
      paragraph([
        "and taking square roots of both sides (Step 0, ",
        math(String.raw`\|A+B\|\ge 0`),
        ", ",
        math(String.raw`\|A\|+\|B\|\ge 0`),
        "), we obtain ",
        math(String.raw`\|A+B\|\le\|A\|+\|B\|`),
        ".",
      ]),
      paragraph([
        "Step 6: (4). Suppose ",
        math(String.raw`A_N\to A`),
        " and ",
        math(String.raw`A_N\to A'`),
        ". For each ",
        math(String.raw`N`),
        ", ",
        math(String.raw`A-A'=(A-A_N)+(A_N-A')`),
        ", so by Step 5",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&\le\|A-A'\|
&&(\because \text{(1)}) \\
&\le\|A-A_N\|+\|A_N-A'\|
&&(\because \text{applying Step 5 to } A-A'=(A-A_N)+(A_N-A') \text{}) \\
&= \|A_N-A\|+\|A_N-A'\|
&&(\because\ A-A_N=(-1)(A_N-A) \text{ and Step 3 (} c=-1 \text{), and } |-1|=1 \text{ (when } K=\mathbb{C} \text{, } \blkref{abs_basic_properties} \text{ (5) gives } |-1_{\mathbb{C}}|=|-1|=1 \text{)}\text{. }\blkref{real_minus_one_times_is_negation}\text{, }\blkref{reversed_difference_is_negation_of_difference_in_cc})
\end{aligned}`,
      ),
      paragraph([
        "The right-hand side is a sequence of real numbers converging to ",
        math(String.raw`0`),
        " as ",
        math(String.raw`N\to\infty`),
        ", and the left-hand side ",
        math(String.raw`\|A-A'\|`),
        " is a constant independent of ",
        math(String.raw`N`),
        ". If a nonnegative constant is bounded above by a sequence converging to ",
        math(String.raw`0`),
        ", then the constant is ",
        math(String.raw`0`),
        ", so ",
        math(String.raw`\|A-A'\|=0`),
        ", and by Step 2 ",
        math(String.raw`A-A'=O`),
        ", that is, ",
        math(String.raw`A=A'`),
        " (", ref("matrix_difference_zero_iff_equal"), ")",
        ".",
      ]),
      paragraph([
        "Step 7: the case of ",
        math(String.raw`K^d`),
        ". Replacing the pair of indices ",
        math(String.raw`(i,j)`),
        " in Step 2, Step 3, Step 5, and Step 6 above by a single index ",
        math(String.raw`i`),
        ", the same argument goes through unchanged.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）に対応ブロックは無い。ノルムの定義（labels: def_matrix_norm）を置いた以上、" +
          "極限の一意性や行列乗算の連続性（labels: matrix_multiplication_continuity）の議論が" +
          "前提としている非退化性・斉次性・三角不等式を明示的に証明しておく必要があるため追加した。",
        "2026-08-10: 式変形の書き方の統一。証明の中の 8 つの式が、1 行に 2 つ以上の等号・不等号を" +
          "並べたうえで根拠を 1 つだけ（あるいは 1 つも）付けていなかったので、" +
          "1 行 1 関係の鎖へ分け、各行の末尾に (∵ …) を置いた。" +
          "対象は、実数を複素数へ送る写像が和と積を保つことの 2 式、斉次性の式、" +
          "Cauchy--Schwarz の証明の 2 式、三角不等式の 4 式、極限の一意性の式である。" +
          "段は増えており、減った段は無い。主張も証明の筋も変えていない。",
        "2026-09-04: 式変形の書き方の統一。Cauchy--Schwarz の結びで散文に埋まっていた" +
          "「両辺に Q>0 を掛けて R^2≤PQ」を、R^2 から始まり PQ へ至る二段の式変形と" +
          "行末の根拠（移項と、正の数を掛けても順序が保たれること）へ開いた。内容と根拠は変えていない。",
        "2026-09-04: 式変形の書き方の統一。Step 5 で平方の不等式から平方根側の" +
          "不等式を得る推論が散文に埋まっていたので、両辺の非負性と Step 0 の適用を" +
          "三行の表示へ開いた。内容と根拠は変えていない。",
        "2026-09-04: 式変形の書き方の統一。Step 6 の最後の等号の根拠が式変形の後の" +
          "散文段落に置かれていたので、その行の末尾の (∵ …) へ移した" +
          "（Step 3 の c=-1 と |-1|=1 の参照を含む）。内容と根拠は変えていない。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: Step 1 の ι_{ℝ→ℂ} が積を保つ鎖の 3 行目の名前だけの根拠「0 を掛けた項が消えること」（0 を掛けると 0・xy − 0 = xy・0 + 0 = 0 を 1 行で使っていた）を、real_times_zero_is_zero（x → x）・real_zero_times_is_zero を 2 箇所へ（x → 0, y）・real_minus_zero_is_self（a → xy）・「ℝ で 0 + 0 = 0」の 4 行に割った（鎖の両端は不変）。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: Step 1 の ι_{ℝ→ℂ} が和と積を保つ 2 つの鎖は、根拠が「ι_{ℝ→ℂ} の定め方」「複素数の和（積）の定め方」の名前だけで、和の鎖は (x,0)+(y,0) = (x+y,0) の行で definition_of_cc の和と ℝ の 0 + 0 = 0 の 2 つの事実を使っていた。2 つの鎖は本文で証明済みの real_inclusion_preserves_sum・real_inclusion_preserves_product（いずれも a → x, b → y）の証明と同じ計算なので、鎖を外して 1 行ずつその参照にした（2 つの等式と Step 1 の結論は不変）。",
      ],
    },
  },
  {
    id: "linear_space_general_003_claim_matrix_norm_submultiplicativity",
    kind: "claim",
    origin: { path: "_old/typst/parts/002_線型空間の一般論/002_claim_行列ノルムの劣乗法性.typ", ordinal: 3 },
    title: { text: "Submultiplicativity of the matrix norm" },
    labels: ["matrix_norm_submultiplicativity"],
    lean: ["Ising2D.matrix_norm_submultiplicativity", "Ising2D.norm_finite_sum_le", "Ising2D.matrix_mul_entry_norm_sq_le"],
    statement: [
      paragraph(["We use ", ref("mat_mult"), " for the entry formula of the matrix product and ", ref("definition_of_sqrt_r_positive"), " for square roots of nonnegative real numbers."]),
      paragraph([
        "For ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", and ",
        math(String.raw`A, B \in \mathrm{Mat}(n, K)`),
        ",",
      ]),
      displayMath(String.raw`\|AB\| \leq \|A\| \cdot \|B\|`),
      paragraph([
        "Here ",
        math(String.raw`\|\cdot\|`),
        " is the norm of ",
        ref("def_matrix_norm"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Let ",
        math(String.raw`A=(a_{ij})_{1\le i,j\le n}`),
        " and ",
        math(String.raw`B=(b_{ij})_{1\le i,j\le n}`),
        ". By the definition of the matrix product, ",
        math(String.raw`(AB)_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj}`),
        ".",
      ]),
      paragraph([
        "Step 1: the triangle inequality for finite sums. For ",
        math(String.raw`m\in\mathbb{Z}_{\ge 1}`),
        " and ",
        math(String.raw`z_1,\dots,z_m\in K`),
        ",",
      ]),
      displayMath(
        String.raw`\left|\sum_{k=1}^{m}z_k\right|\le\sum_{k=1}^{m}|z_k|`,
      ),
      paragraph([
        "holds. We prove it by induction on ",
        math(String.raw`m`),
        ". When ",
        math(String.raw`m=1`),
        ", both sides are ",
        math(String.raw`|z_1|`),
        " and equality holds. Assuming it holds for ",
        math(String.raw`m`),
        ", by ",
        ref("absolute_value_of_real_or_complex_basic_properties"),
        " (2) (the triangle inequality for the absolute value),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|\sum_{k=1}^{m+1}z_k\right|
&= \left|\left(\sum_{k=1}^{m}z_k\right)+z_{m+1}\right| \\
&\le \left|\sum_{k=1}^{m}z_k\right|+|z_{m+1}| &&(\because\ \blkref{absolute_value_of_real_or_complex_basic_properties}\ (2)) \\
&\le \sum_{k=1}^{m}|z_k|+|z_{m+1}| &&(\because\ \text{induction hypothesis}) \\
&= \sum_{k=1}^{m+1}|z_k| &&(\because\ \text{absorbing the last term into the finite sum})
\end{aligned}`,
      ),
      paragraph([
        "Step 2: estimate of each entry. Fix ",
        math(String.raw`1\le i,j\le n`),
        ". By Step 1 and the multiplicativity of the absolute value (",
        ref("absolute_value_of_real_or_complex_basic_properties"),
        " (1)),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|(AB)_{ij}\right|
&= \left|\sum_{k=1}^{n}a_{ik}b_{kj}\right| &&(\because\ \text{definition of the matrix product}) \\
&\le \sum_{k=1}^{n}\left|a_{ik}b_{kj}\right| &&(\because\ \text{Step 1}) \\
&= \sum_{k=1}^{n}|a_{ik}|\,|b_{kj}| &&(\because\ \text{multiplicativity of the absolute value})
\end{aligned}`,
      ),
      paragraph([
        "From this, by ",
        ref("nonnegative_real_square_is_monotone"),
        " (monotonicity of squaring on nonnegative real numbers) and ",
        ref("real_finite_sequence_cauchy_schwarz"),
        " (the Cauchy--Schwarz inequality),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|(AB)_{ij}\right|^2
&\le \left(\sum_{k=1}^{n}|a_{ik}|\,|b_{kj}|\right)^2 &&(\because\ \text{the preceding estimate and }\blkref{nonnegative_real_square_is_monotone}) \\
&\le \left(\sum_{k=1}^{n}|a_{ik}|^2\right)\left(\sum_{k=1}^{n}|b_{kj}|^2\right) &&(\because\ \blkref{real_finite_sequence_cauchy_schwarz}\text{ applied with } u_k=|a_{ik}|,\ v_k=|b_{kj}| \text{}) \\
&= \left(\sum_{k=1}^{n}|a_{ik}|^2\right)\left(\sum_{l=1}^{n}|b_{lj}|^2\right) &&(\because\ \text{renaming the summation index of the second factor})
\end{aligned}`,
      ),
      paragraph([
        "Step 3: sum over all entries. Adding the inequality of Step 2 over ",
        math(String.raw`1\le i,j\le n`),
        ", since the first factor on the right-hand side depends only on ",
        math(String.raw`i`),
        " and the second factor only on ",
        math(String.raw`j`),
        ", the double sum factors into a product:",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|AB\|^2
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\left|(AB)_{ij}\right|^2 &&(\because\ \|\cdot\| \text{: definition, and } \left(\sqrt{a}^{(\mathbb{R}_{\ge 0})}\right)^2=a) \\
&\le \sum_{i=1}^{n}\sum_{j=1}^{n}
\left(\sum_{k=1}^{n}|a_{ik}|^2\right)\left(\sum_{l=1}^{n}|b_{lj}|^2\right) &&(\because\ \text{Step 2}\text{. }\blkref{finite_sum_of_real_numbers_is_monotone}) \\
&= \left(\sum_{i=1}^{n}\sum_{k=1}^{n}|a_{ik}|^2\right)
   \left(\sum_{j=1}^{n}\sum_{l=1}^{n}|b_{lj}|^2\right) &&(\because\ \text{distributivity of finite sums. }\blkref{finite_sum_of_real_scalar_multiples}) \\
&= \|A\|^2\,\|B\|^2 &&(\because\ \|\cdot\| \text{: definition, and } \left(\sqrt{a}^{(\mathbb{R}_{\ge 0})}\right)^2=a\text{. }\blkref{finite_double_sum_of_real_numbers_interchange}) \\
&= \left(\|A\|\cdot\|B\|\right)^2 &&(\because\ \text{square of a product of nonnegative real numbers, } (xy)^2=x^2y^2\text{. }\blkref{product_of_real_powers_is_power_of_product})
\end{aligned}`,
      ),
      paragraph([
        "Step 4: conclusion. The inequalities ",
        math(String.raw`\|AB\|\ge 0`),
        " and ",
        math(String.raw`\|A\|\cdot\|B\|\ge 0`),
        " follow from the nonnegativity in ",
        ref("matrix_norm_triangle_inequality"),
        " (1). Applying ",
        ref("nonnegative_real_order_from_squares"),
        " to the inequality of squares in Step 3 gives",
      ]),
      displayMath(String.raw`\|AB\|\le\|A\|\cdot\|B\|
\qquad(\because\ \blkref{nonnegative_real_order_from_squares}\text{ applied to the inequality of squares in Step 3})`),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-08-10: Step 2（各成分の評価）が、3 つの式を別々の displayMath に置き、" +
          "その間に「両辺は非負であるから」「さらに…適用すると」「よって」という日本語を" +
          "挟んでいた。どの不等号がどの根拠によるのかが式から読み取れないので、" +
          "平方以降を 1 行 1 関係の 3 段の鎖へまとめ、各行の末尾に (∵ …) を置いた" +
          "（平方の単調性・Cauchy--Schwarz・和の添字の付け替えが別々の根拠であることが式の上に現れる）。" +
          "あわせて、鎖の第 1 段（絶対値を行列の積の定義で書き下す段）に根拠が無かったので付けた。" +
          "段は増えており、減った段は無い。主張も証明の筋も変えていない。",
        "2026-08-31: 根拠の無い行が四つ残っていた（Step 1 の末項の吸収の段、Step 2 の" +
          "行列の積の定義で書き下す段、Step 3 のノルムの定義へ戻す段と積の平方へまとめる段）。" +
          "それぞれの行末に (∵ …) を付けた。式・段数・主張・証明の筋は変えていない。",
        "2026-09-02 の式変形統一で、四本の鎖の根拠 14 行を行中の \\quad (\\because …) から" +
          "行末の根拠列（aligned の &&）へ揃えた。式変形・根拠・段数・参照は変えていない。",
        "2026-09-04: 式変形の書き方の統一。Step 4 の結論式の根拠が直前の散文だけに" +
          "置かれていたので、式の行末へ Step 0 と Step 3 の平方の不等式を明記した。" +
          "内容・式変形・根拠は変えていない。",
        "2026-09-04: 式変形の書き方の統一。行列ノルムの基本性質を使う四つの行で、" +
          "根拠名だけを書いていた箇所へ対応ラベルを行末から直接付けた。" +
          "内容・式変形・根拠は変えていない。",
        "原文の proof は TODO のみ。ここで証明を与えた。" +
          "原文にはノルムの定義そのものが無かったため、Frobenius ノルムを定義するブロック" +
          "（labels: def_matrix_norm）とその基本性質のブロック（labels: matrix_norm_triangle_inequality）を" +
          "本ブロックの直前に追加している。",
      ],
    },
  },
  {
    id: "linear_space_general_003c_claim_matrix_norm_vector_bound",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 3 },
    title: { text: "Estimate of column vectors by the matrix norm" },
    labels: ["matrix_norm_vector_bound"],
    lean: ["Ising2D.matrix_norm_vector_bound", "Ising2D.mul_vectorAsFirstColumn_apply", "Ising2D.norm_mul_vectorAsFirstColumn", "Ising2D.norm_vectorAsFirstColumn"],
    statement: [
      paragraph(["The product of a matrix and a column vector is as in ", ref("mat_mult"), ", the absolute value of a zero entry is as in ", ref("def_real_absolute_value"), " (", math(String.raw`K=\mathbb{R}`), ") and ", ref("abs_basic_properties"), " (2) (", math(String.raw`K=\mathbb{C}`), "), finite sums of real numbers with the terms equal to 0 dropped are as in ", ref("finite_sum_of_real_numbers_with_single_nonzero_term"), ", and the estimate of the norm of a product is as in ", ref("matrix_norm_submultiplicativity"), "."]),
      paragraph([
        "For ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(n,K)`),
        ", and ",
        math(String.raw`w \in K^n`),
        ",",
      ]),
      displayMath(String.raw`\|Aw\| \le \|A\| \cdot \|w\|`),
      paragraph([
        "Here ",
        math(String.raw`\|\cdot\|`),
        " is the norm of ",
        ref("def_matrix_norm"),
        " (the left-hand side and the second factor on the right-hand side are the norm on ",
        math(String.raw`K^n`),
        ", and the first factor on the right-hand side is the norm on ",
        math(String.raw`\mathrm{Mat}(n,K)`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "For ",
        math(String.raw`w=(w_1,\dots,w_n)`),
        ", define the matrix ",
        math(String.raw`W\in\mathrm{Mat}(n,K)`),
        " whose first column is ",
        math(String.raw`w`),
        " and whose second and later columns are ",
        math(String.raw`0`),
        " by",
      ]),
      displayMath(
        String.raw`W_{i1} := w_i \quad (1\le i\le n), \qquad
W_{ij} := 0 \quad (1\le i\le n,\ 2\le j\le n)`,
      ),
      paragraph(["The entries of the first column are"]),
      displayMath(String.raw`\begin{aligned}
(AW)_{i1}
&=\sum_{k=1}^{n}a_{ik}W_{k1}
&&(\because\ \text{definition of the matrix product})\\
&=\sum_{k=1}^{n}a_{ik}w_k
&&(\because\ W\ \text{: definition of the first column})\\
&=(Aw)_i
&&(\because\ \text{definition of the product of a matrix and a column vector})
\end{aligned}`),
      paragraph([
        "and, for ",
        math(String.raw`2\le j\le n`),
        ", the entries of column ",
        math(String.raw`j`),
        " are",
      ]),
      displayMath(String.raw`\begin{aligned}
(AW)_{ij}
&=\sum_{k=1}^{n}a_{ik}W_{kj}
&&(\because\ \text{definition of the matrix product})\\
&=\sum_{k=1}^{n}a_{ik}\cdot 0
&&(\because\ W\ \text{: definition of the second and later columns})\\
&=\sum_{k=1}^{n}0
&&(\because\ K=\mathbb{R}\ \text{: by}\ \blkref{real_times_zero_is_zero}\text{; }K=\mathbb{C}\ \text{: by}\ \blkref{complex_times_zero_is_zero}\ \text{; each applied to every term}\ (x \to a_{ik},\ z \to a_{ik}))
\end{aligned}`),
      paragraph([
        "(the entries of ",
        math(String.raw`W`),
        " and the ",
        math(String.raw`0`),
        " in each term are the 0 of ",
        math(String.raw`K`),
        ", which is ",
        math(String.raw`0_{\mathbb{C}}`),
        " when ",
        math(String.raw`K=\mathbb{C}`),
        "). The finite sum on the right-hand side is, when ",
        math(String.raw`K=\mathbb{C}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{k=1}^{n}0_{\mathbb{C}}
&=0_{\mathbb{C}}
&&(\because\ \blkref{finite_sum_of_complex_zeros}\ (m \to n))
\end{aligned}`),
      paragraph([
        "and, when ",
        math(String.raw`K=\mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{k=1}^{n}0
&=\iota_{\mathbb{Z}\to\mathbb{R}}(n)\cdot 0
&&(\because\ \blkref{finite_sum_of_constant_real_number}\ (m \to n,\ r \to 0))\\
&=0
&&(\because\ \blkref{real_times_zero_is_zero}\ (x \to \iota_{\mathbb{Z}\to\mathbb{R}}(n)))
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`(AW)_{ij}=0`),
        ". Furthermore, for ",
        math(String.raw`1\le i\le n`),
        " and ",
        math(String.raw`2\le j\le n`),
        " (the ",
        math(String.raw`0`),
        " inside the absolute value is the 0 of ",
        math(String.raw`K`),
        ", and every other ",
        math(String.raw`0`),
        " is the 0 of ",
        math(String.raw`\mathbb{R}`),
        "),",
      ]),
      displayMath(String.raw`\begin{aligned}
\left|(AW)_{ij}\right|^2
&=\left|0\right|^2
&&(\because\ \text{the above}\ (AW)_{ij}=0)\\
&=0^2
&&(\because\ K=\mathbb{R}\ \text{: }\ \blkref{def_real_absolute_value}\ \text{, the case}\ q \geq 0\ \text{}\ (q \to 0)\text{; }K=\mathbb{C}\ \text{: }\ \blkref{abs_basic_properties}\ (2)\ (z \to 0_{\mathbb{C}}))\\
&=0\cdot 0
&&(\because\ \blkref{square_of_real_number_is_product}\ (r \to 0))\\
&=0
&&(\because\ \blkref{real_times_zero_is_zero}\ (x \to 0))
\end{aligned}`),
      paragraph(["and"]),
      displayMath(String.raw`\begin{aligned}
\left|W_{ij}\right|^2
&=\left|0\right|^2
&&(\because\ W\ \text{: definition of the second and later columns})\\
&=0^2
&&(\because\ K=\mathbb{R}\ \text{: }\ \blkref{def_real_absolute_value}\ \text{, the case}\ q \geq 0\ \text{}\ (q \to 0)\text{; }K=\mathbb{C}\ \text{: }\ \blkref{abs_basic_properties}\ (2)\ (z \to 0_{\mathbb{C}}))\\
&=0\cdot 0
&&(\because\ \blkref{square_of_real_number_is_product}\ (r \to 0))\\
&=0
&&(\because\ \blkref{real_times_zero_is_zero}\ (x \to 0))
\end{aligned}`),
      paragraph([
        "hold. Therefore, for ",
        math(String.raw`1\le i\le n`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{n}\left|(AW)_{ij}\right|^2
&=\left|(AW)_{i1}\right|^2
&&(\because\ \blkref{finite_sum_of_real_numbers_with_single_nonzero_term}\ (m \to n,\ r_j \to \left|(AW)_{ij}\right|^2,\ k \to 1)\text{; the terms with }j \ne 1\ \text{are, by the equalities above,}\ 0)
\end{aligned}`),
      paragraph(["and"]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{n}\left|W_{ij}\right|^2
&=\left|W_{i1}\right|^2
&&(\because\ \blkref{finite_sum_of_real_numbers_with_single_nonzero_term}\ (m \to n,\ r_j \to \left|W_{ij}\right|^2,\ k \to 1)\text{; the terms with }j \ne 1\ \text{are, by the equalities above,}\ 0)
\end{aligned}`),
      paragraph([
        "hold. Using these, we obtain",
      ]),
      displayMath(String.raw`\begin{aligned}
\|AW\|
&=\sqrt{\sum_{i=1}^{n}\sum_{j=1}^{n}\left|(AW)_{ij}\right|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \text{definition of the norm, }\blkref{def_matrix_norm})\\
&=\sqrt{\sum_{i=1}^{n}\left|(AW)_{i1}\right|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \text{the above}\ \textstyle\sum_{j=1}^{n}\left|(AW)_{ij}\right|^2=\left|(AW)_{i1}\right|^2\ \text{for each}\ i\ \text{})\\
&=\sqrt{\sum_{i=1}^{n}\left|(Aw)_i\right|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \text{the equality for the entries of the first column above})\\
&=\|Aw\|
&&(\because\ \text{definition of the norm, }\blkref{def_matrix_norm})
\end{aligned}`),
      paragraph([
        "and",
      ]),
      displayMath(String.raw`\begin{aligned}
\|W\|
&=\sqrt{\sum_{i=1}^{n}\sum_{j=1}^{n}\left|W_{ij}\right|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \text{definition of the norm, }\blkref{def_matrix_norm})\\
&=\sqrt{\sum_{i=1}^{n}\left|W_{i1}\right|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \text{the above}\ \textstyle\sum_{j=1}^{n}\left|W_{ij}\right|^2=\left|W_{i1}\right|^2\ \text{for each}\ i\ \text{})\\
&=\sqrt{\sum_{i=1}^{n}\left|w_i\right|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ W\ \text{: definition of the first column})\\
&=\|w\|
&&(\because\ \text{definition of the norm, }\blkref{def_matrix_norm})
\end{aligned}`),
      paragraph([
        "Therefore",
      ]),
      displayMath(String.raw`\begin{aligned}
\|Aw\|
&=\|AW\|
&&(\because\ \text{the first equality above})\\
&\le\|A\|\cdot\|W\|
&&(\because\ \text{submultiplicativity of the matrix norm, }\blkref{matrix_norm_submultiplicativity})\\
&=\|A\|\cdot\|w\|
&&(\because\ \text{the second equality above})
\end{aligned}`),
      paragraph([
        "holds.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）に対応ブロックは無い。exp 級数の各点収束（labels: exp_converges）の証明で" +
          "行列ノルムから数ベクトルの評価へ移る箇所が必要になるため、劣乗法性の直後に置いた。",
        "2026-08-10: 式変形の書き方を統一した。もとは 4 つの式を別々に置き、その間に" +
          "「行列の積の定義より」「である。|0|=0 より第 2 列以降は平方和に寄与しないので」" +
          "「したがって …より」という日本語を挟んだうえ、1 つの式に 2 つ以上の等号を並べて" +
          "根拠を 1 つも書いていなかった。どの等号がどの根拠によるのかが式から読み取れないので、" +
          "1 行 1 関係の 4 つの鎖へ分け（第 1 列の成分・第 2 列以降の成分・‖AW‖=‖Aw‖ と ‖W‖=‖w‖・" +
          "結論）、各行の末尾に (∵ …) を置いた。この生成器は blkref を定義していないので、" +
          "(∵ …) には引いたブロックの題を書き、ラベル参照は式の直後に置いた。" +
          "段は増えており、減った段は無い（‖W‖=‖w‖ の側はもとが 2 つの等号を 1 行に並べていたので" +
          "4 段へ開いた）。主張も証明の筋も変えていない。",
        "2026-09-02: 三つの鎖の直後に置いていた参照一覧（ノルムの定義・ノルムの基本性質の Step 1・" +
          "劣乗法性）を削り、それらを実際に使う各行末の (∵ …) の \\blkref へ移した" +
          "（blkref が使えるようになったため）。内容・式変形・根拠・参照は不変である。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 第 2 列以降の成分の鎖の最後の行「Σ a_{ik}·0 = 0」の根拠「0 を掛けた項だけの有限和は 0」（右から 0 を掛けると 0 と、0 だけの有限和は 0 の 2 つの事実を 1 行で使っていた）を割った。鎖は Σ 0 で止め、各項を 0 にする行を K = ℝ なら real_times_zero_is_zero、K = ℂ なら complex_times_zero_is_zero の参照にし、Σ 0 = 0 を K = ℂ は finite_sum_of_complex_zeros、K = ℝ は finite_sum_of_constant_real_number と real_times_zero_is_zero の鎖で示した（(AW)_{ij} = 0 という結論は不変）。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: ‖AW‖ と ‖W‖ の鎖の 2 行目の根拠「|0| = 0（ノルムの基本性質の Step 1）なので第 2 列以降は平方和に寄与しない」（|0| = 0、0 の平方は 0、0 の項を落とした ℝ の有限和の 3 つの事実を 1 つの根拠で使っていた）を割った。鎖の前に、2 ≤ j ≤ n の |(AW)_{ij}|^2 と |W_{ij}|^2 を |0|^2 = 0^2 = 0·0 = 0（matrix_norm_triangle_inequality の Step 1・square_of_real_number_is_product・real_times_zero_is_zero）とする鎖と、内側の和を新しく足した finite_sum_of_real_numbers_with_single_nonzero_term で第 1 列の項に縮める等式を置き、2 行目の根拠をその等式の参照にした（鎖の両端と主張は不変）。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 上の 2026-08-10 の記録にある「この生成器は \\blkref を定義していない」は当時の状態で、いまとは合わない。いまの生成器は \\blkref を定義しており（tools/build-latex.ts は \\cref に、tools/build-html.ts はブロックへのリンクに展開する）、本文のブロックは式の行の (∵ …) の中から \\blkref で引ける。",
      ],
    },
  },
  {
    id: "linear_space_general_003d_claim_matrix_completeness",
    kind: "claim",
    origin: { path: "structured-latex/content/002_linear_space_general.ts", ordinal: 3 },
    title: { tex: String.raw`\mathrm{Mat}(n,K) \text{: completeness and the absolute convergence test}` },
    labels: ["matrix_completeness"],
    lean: ["Ising2D.matrix_completeness", "Ising2D.matrix_completeness_entry_le", "Ising2D.matrix_completeness_abs_re_le_norm", "Ising2D.matrix_completeness_abs_im_le_norm", "Ising2D.matrix_completeness_scalar", "Ising2D.matrix_completeness_tendsto_zero_of_sq", "Ising2D.matrix_completeness_cauchy", "Ising2D.matrix_completeness_series"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", and let the norm and convergence be those of ",
        ref("def_matrix_norm"),
        ".",
      ]),
      list([
        [
          "(1) (Completeness) Let ",
          math(String.raw`(A_N)_{N\ge 0}`),
          " be a sequence in ",
          math(String.raw`\mathrm{Mat}(n,K)`),
          " that is a Cauchy sequence, that is,",
          math(
            String.raw`\ \forall\varepsilon\in\mathbb{R}_{>0},\ \exists N_0\in\mathbb{Z}_{\ge 0}\ \text{s.t.}\ \forall N,M\ge N_0,\ \|A_N-A_M\|<\varepsilon\ `,
          ),
          ". Then there exists ",
          math(String.raw`A\in\mathrm{Mat}(n,K)`),
          " such that ",
          math(String.raw`A_N\to A`),
          ".",
        ],
        [
          "(2) (Absolute convergence test) For ",
          math(String.raw`B_0,B_1,\dots\in\mathrm{Mat}(n,K)`),
          ", if the series of real numbers ",
          math(String.raw`\sum_{m=0}^{\infty}\|B_m\|`),
          " converges, then ",
          math(String.raw`\sum_{m=0}^{\infty}B_m`),
          " converges in ",
          math(String.raw`\mathrm{Mat}(n,K)`),
          ", and ",
          math(String.raw`\left\|\sum_{m=0}^{\infty}B_m\right\|\le\sum_{m=0}^{\infty}\|B_m\|`),
          ".",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "Step 1: the entries are bounded by the norm. For ",
        math(String.raw`A=(a_{ij})\in\mathrm{Mat}(n,K)`),
        " and ",
        math(String.raw`1\le i,j\le n`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|a_{ij}|^2
&\le\sum_{k=1}^{n}\sum_{l=1}^{n}|a_{kl}|^2
&& (\because \text{a finite sum of nonnegative terms is at least each of its terms}\text{. }\blkref{finite_sum_of_nonnegative_reals_is_at_least_each_term})\\
&=\|A\|^2
&& (\because \text{definition of the matrix norm})
\end{aligned}`,
      ),
      paragraph([
        "and since ",
        math(String.raw`|a_{ij}|\ge 0`),
        " and ",
        math(String.raw`\|A\|\ge 0`),
        ", ",
        ref("nonnegative_real_order_from_squares"),
        " ",
        "gives the following single step.",
      ]),
      displayMath(String.raw`|a_{ij}|\le\|A\|
\quad (\because \text{the preceding estimate of squares and the monotonicity of squaring on nonnegative real numbers})`),
      paragraph([
        "Step 2: Cauchy sequences in ",
        math(String.raw`K`),
        " converge. When ",
        math(String.raw`K=\mathbb{R}`),
        ", this is the completeness of ",
        math(String.raw`\mathbb{R}`),
        " itself (convergence of Cauchy sequences, ",
        ref("set_and_algebra_notation"),
        "). When ",
        math(String.raw`K=\mathbb{C}`),
        ", for ",
        math(String.raw`z=(x,y)\in\mathbb{C}`),
        ", ",
        ref("abs_basic_properties"),
        " (1) gives the following single chain of estimates.",
      ]),
      displayMath(String.raw`\begin{aligned}
|z|^2
&=x^2+y^2
&& (\because \text{square of the absolute value of a complex number})\\
&\ge x^2
&& (\because y^2\ge0)\\
&=|x|^2
&& (\because \text{definition of the absolute value of a real number}\text{. }\blkref{square_of_real_absolute_value})
\end{aligned}`),
      paragraph([
        "The last equality follows from the definition of the absolute value of a real number, ",
        math(String.raw`|x|\in\{x,-x\}`),
        ". By ",
        ref("nonnegative_real_order_from_squares"),
        ", ",
        math(String.raw`|x|\le|z|`),
        ", and likewise ",
        math(String.raw`|y|\le|z|`),
        ". By ",
        ref("complex_numbers_form_a_field"),
        ", addition in ",
        math(String.raw`\mathbb{C}`),
        " and its inverse are componentwise. Applying the estimate just shown to ",
        math(String.raw`z=z_N-z_M`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
z_N-z_M&=(x_N-x_M,\ y_N-y_M)
&& (\because \mathbb C\text{: subtraction is componentwise})\\
|x_N-x_M|&\le|z_N-z_M|
&& (\because \text{the preceding estimate for the first component})\\
|y_N-y_M|&\le|z_N-z_M|
&& (\because \text{the same estimate for the second component})
\end{aligned}`),
      paragraph([
        "Hence, for a Cauchy sequence ",
        math(String.raw`(z_N)=((x_N,y_N))`),
        " in ",
        math(String.raw`\mathbb{C}`),
        ", ",
        math(String.raw`(x_N),(y_N)`),
        " are Cauchy sequences in ",
        math(String.raw`\mathbb{R}`),
        ", and by the completeness of ",
        math(String.raw`\mathbb{R}`),
        " there exist ",
        math(String.raw`x,y\in\mathbb{R}`),
        " with ",
        math(String.raw`x_N\to x`),
        " and ",
        math(String.raw`y_N\to y`),
        ". Then, by ",
        ref("abs_basic_properties"),
        " (1),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|z_N-(x,y)|^2
&=(x_N-x)^2+(y_N-y)^2
&& (\because \text{square of the absolute value of a complex number})\\
&\longrightarrow 0
&& (\because x_N\to x\text{ and }y_N\to y\text{. }\blkref{square_of_real_number_is_product}\text{, }\blkref{real_times_zero_is_zero})
\end{aligned}`,
      ),
      paragraph([
        "so ",
        math(String.raw`|z_N-(x,y)|\to 0`),
        " (for nonnegative real numbers, ",
        math(String.raw`u_N^2\to 0\Rightarrow u_N\to 0`),
        ". Indeed, given ",
        math(String.raw`\varepsilon>0`),
        ", for all indices from an ",
        math(String.raw`N`),
        " with ",
        math(String.raw`u_N^2<\varepsilon^2`),
        " (", ref("real_minus_zero_is_self"), ")",
        " onward, the contrapositive of ",
        ref("nonnegative_real_square_is_monotone"),
        " (",
        math(String.raw`u \to \varepsilon,\ v \to u_N`),
        ") gives ",
        math(String.raw`u_N<\varepsilon`),
        ").",
      ]),
      paragraph([
        "Step 3: proof of (1). Let ",
        math(String.raw`(A_N)`),
        " be a Cauchy sequence; by Step 1, for each entry,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|(A_N)_{ij}-(A_M)_{ij}\right|
&=\left|(A_N-A_M)_{ij}\right|
&&(\because\ \text{the difference of matrices is taken entrywise})\\
&\le\|A_N-A_M\|
&&(\because\ \text{Step 1})
\end{aligned}`,
      ),
      paragraph([
        "so ",
        math(String.raw`((A_N)_{ij})_N`),
        " is a Cauchy sequence in ",
        math(String.raw`K`),
        ". By Step 2 its limit ",
        math(String.raw`a_{ij}\in K`),
        " exists. Setting ",
        math(String.raw`A:=(a_{ij})\in\mathrm{Mat}(n,K)`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|A_N-A\|^2
&=\sum_{i=1}^{n}\sum_{j=1}^{n}\left|(A_N)_{ij}-a_{ij}\right|^2
&& (\because \text{definition of the matrix norm})\\
&\longrightarrow 0
&& (\because \text{sum of finitely many sequences of real numbers converging to }0\text{})
\end{aligned}`,
      ),
      paragraph([
        "and for the same reason as at the end of Step 2, ",
        math(String.raw`\|A_N-A\|\to 0`),
        ", that is, ",
        math(String.raw`A_N\to A`),
        ".",
      ]),
      paragraph([
        "Step 4: proof of (2). Set ",
        math(String.raw`S_N:=\sum_{m=0}^{N}B_m`),
        " and ",
        math(String.raw`T_N:=\sum_{m=0}^{N}\|B_m\|`),
        ". By assumption ",
        math(String.raw`(T_N)`),
        " converges, so it is a Cauchy sequence. For ",
        math(String.raw`N>M`),
        ", using ",
        ref("matrix_norm_triangle_inequality"),
        " (3) repeatedly,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|S_N-S_M\|
&=\left\|\sum_{m=M+1}^{N}B_m\right\|
&&(\because\ S_N\ \text{and}\ S_M\ \text{: their definitions, and the difference of finite sums})\\
&\le\sum_{m=M+1}^{N}\|B_m\|
&&(\because\ \text{using the triangle inequality for the matrix norm repeatedly})\\
&=T_N-T_M
&&(\because\ T_N\ \text{and}\ T_M\ \text{: their definitions, and the difference of finite sums})
\end{aligned}`,
      ),
      paragraph([
        "so ",
        math(String.raw`(S_N)`),
        " (", ref("real_number_is_at_most_its_absolute_value"), ")",
        " is a Cauchy sequence, and by (1) ",
        math(String.raw`S:=\lim_{N\to\infty}S_N`),
        " exists. That is, ",
        math(String.raw`\sum_{m=0}^{\infty}B_m=S`),
        ".",
      ]),
      paragraph([
        "Step 5: estimate of the norm. By ",
        ref("matrix_norm_triangle_inequality"),
        " (3),",
      ]),
      displayMath(String.raw`\begin{aligned}
\|S_N\|
&\le T_N
&& (\because \text{applying the triangle inequality for the matrix norm finitely many times})\\
&\le T
&& (\because \text{a partial sum of a series of nonnegative terms is at most its limit})
\end{aligned}`),
      paragraph([
        "Here ", math(String.raw`T:=\sum_{m=0}^{\infty}\|B_m\|`), ". Since ",
        math(String.raw`(T_N)`),
        " consists of the partial sums of a series of nonnegative terms, it is monotonically nondecreasing, and ",
        math(String.raw`T_N\le T`),
        ". Also, by ",
        ref("matrix_norm_triangle_inequality"),
        " (3),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|S\|
&\le\|S-S_N\|+\|S_N\|
&&(\because\ S=(S-S_N)+S_N\ \text{and the triangle inequality for the matrix norm})\\
&\le\|S-S_N\|+T
&&(\because\ \|S_N\|\le T)
\end{aligned}`,
      ),
      paragraph([
        "and the first term on the right-hand side converges to ",
        math(String.raw`0`),
        " as ",
        math(String.raw`N\to\infty`),
        ". Since ",
        math(String.raw`\|S\|`),
        " is a constant independent of ",
        math(String.raw`N`),
        ", ",
        math(String.raw`\|S\|\le T`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文（Typst）に対応ブロックは無い。exp 級数の収束（labels: exp_converges）と" +
          "可換行列の exp 積公式（labels: theorem_exp_product）が前提とする" +
          "「Mat(n,K) が完備であること」「絶対収束すれば収束すること」を明示するために追加した。",
        "式変形の書き方の統一（2026-08-10）。3 箇所の式が 1 行に 2 つ以上の関係を並べ、" +
          "根拠を 1 つも書いていなかった（Step 3 の成分の評価、Step 4 の部分和の差の評価、" +
          "Step 5 のノルムの評価）。どの関係がどの根拠によるのかが式から読み取れないので、" +
          "それぞれ 1 行 1 関係の鎖へ分け、各行の末尾に (∵ …) を置いた。" +
        "段は増えており、減った段は無い。主張も証明の筋も変えていない。",
        "2026-08-31: 完備性と絶対収束判定の証明に残っていた一行複数関係を開いた。" +
          "成分平方の評価、複素数の成分評価、複素差の二成分評価、極限二箇所、部分和ノルムの二段を、" +
          "一行一関係と行末根拠へ直した。既存の参照・段・主張・証明の筋は変えていない。",
      ],
    },
  },
  {
    id: "linear_space_general_003b_claim_matrix_multiplication_continuity",
    kind: "claim",
    origin: { path: "_old/typst/parts/002_線型空間の一般論/002_claim_行列ノルムの劣乗法性.typ", ordinal: 3 },
    title: { text: "Continuity of matrix multiplication" },
    labels: ["matrix_multiplication_continuity"],
    lean: ["Ising2D.matrix_mul_right_tendsto", "Ising2D.mul_right_tendsto_tensorPow"],
    statement: [
      paragraph(["The norm and convergence are as in ", ref("def_matrix_norm"), ", the matrix product is as in ", ref("mat_mult"), ", and the estimate of the norm of a product is as in ", ref("matrix_norm_submultiplicativity"), ". ", math(String.raw`(A_N)_{N\in\mathbb Z_{\ge0}}`), " is a sequence in the matrix space below."]),
      paragraph([
        "For ",
        math(String.raw`K := \mathbb{R}`),
        " or ",
        math(String.raw`K := \mathbb{C}`),
        ", ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", and ",
        math(String.raw`A_N, A, B \in \mathrm{Mat}(n, K)`),
        ", if ",
        math(String.raw`\|A_N - A\| \to 0`),
        ", then",
      ]),
      displayMath(String.raw`\|A_N B - AB\| \to 0`),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
\|A_N B - AB\|
&= \|(A_N - A)B\|
&&(\because\ \text{right distributivity of the matrix product}\text{. }\blkref{matrix_difference_mul_vector})\\
&\leq \|A_N - A\| \cdot \|B\|
&&(\because\ \text{submultiplicativity of the matrix norm, }\blkref{matrix_norm_submultiplicativity})\\
&\to 0
&&(\because\ \|A_N - A\| \to 0\ \text{and the limit of a convergent sequence of real numbers multiplied by a constant; since the left-hand side is nonnegative, by squeezing with the estimate above}\text{. }\blkref{real_zero_times_is_zero}\text{, }\blkref{matrix_norm_triangle_inequality}\ (1))
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "式変形の書き方の統一（2026-08-10）。3 段の鎖はもとから 1 行 1 関係になっていたが、" +
          "どの関係がどの根拠によるのかが式の上に無く、引いたブロックの参照が式の後ろに" +
          "1 つだけ置かれていた。各行の末尾に (∵ …) を置いた（右分配則・劣乗法性・" +
          "収束する実数列に定数を掛けた列の極限が別々の根拠であることが、これで式の上に現れる）。" +
          "段は増えておらず減ってもおらず、主張も証明の筋も変えていない。",
        "2026-09-03 の式変形統一で、証明末尾の参照一覧を削除し、行列ノルムの劣乗法性を" +
          "使う不等式行の行末へラベル参照を移した。内容・式変形・根拠は変えていない。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_matrix_multiplication_continuity_in_right_factor",
    kind: "claim",
    title: { text: "Continuity of matrix multiplication in the right factor" },
    labels: ["matrix_multiplication_continuity_in_right_factor"],
    lean: ["Ising2D.matrix_mul_left_tendsto", "Ising2D.mul_left_tendsto_tensorPow"],
    statement: [
      paragraph(["The norm and convergence are as in ", ref("def_matrix_norm"), ", the matrix product is as in ", ref("mat_mult"), ", and the estimate of the norm of a product is as in ", ref("matrix_norm_submultiplicativity"), ". ", math(String.raw`(A_N)_{N\in\mathbb Z_{\ge0}}`), " is a sequence in the matrix space below."]),
      paragraph([
        "For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A_N, A, B \in \mathrm{Mat}(n, \mathbb{C})`),
        ", if ",
        math(String.raw`\|A_N - A\| \to 0`),
        ", then",
      ]),
      displayMath(String.raw`\|B A_N - BA\| \to 0`),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
\|B A_N - BA\|
&= \|B(A_N - A)\|
&&(\because\ \text{left distributivity of the matrix product}\text{. }\blkref{mat_mult_vector_difference})\\
&\leq \|B\| \cdot \|A_N - A\|
&&(\because\ \blkref{matrix_norm_submultiplicativity}\ (K \to \mathbb{C},\ A \to B,\ B \to A_N - A))\\
&\to 0
&&(\because\ \|A_N - A\| \to 0\ \text{and the limit of a convergent sequence of real numbers multiplied by a constant; since the left-hand side is nonnegative, by squeezing with the estimate above}\text{. }\blkref{real_times_zero_is_zero}\text{, }\blkref{matrix_norm_triangle_inequality}\ (1))
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。eigenvalues_of_check_Vprime の Step 3' が Q̌_ε(lim E_K) = lim(Q̌_εE_K) を「行列積の連続性」で済ませていたが、matrix_multiplication_continuity は左の因子が動く形 A_NB → AB しか述べていないので、右の因子が動く形を足した。証明は matrix_multiplication_continuity と同じ 3 行で、根拠の名前の付け方も揃えた（分配則の根拠は同じく名前だけ）。係数は使う箇所に合わせて ℂ に固定した。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_scalar_sequence_times_matrix_converges",
    kind: "claim",
    title: { text: "A scalar multiple of a matrix by a convergent sequence of complex numbers converges" },
    labels: ["scalar_sequence_times_matrix_converges"],
    lean: ["Ising2D.smul_matrix_tendsto", "Ising2D.smul_tendsto_tensorPow"],
    statement: [
      paragraph([
        "The norm and convergence are as in ",
        ref("def_matrix_norm"),
        ", the scalar multiple is as in ",
        ref("def_matrix_scalar_multiple"),
        ", the difference of matrices is as in ",
        ref("def_matrix_difference"),
        ", and the difference of complex numbers is as in ",
        ref("def_complex_difference"),
        ". Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`(c_N)_{N\in\mathbb Z_{\ge0}}`),
        " be a sequence in ",
        math(String.raw`\mathbb{C}`),
        ", let ",
        math(String.raw`c \in \mathbb{C}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(n, \mathbb{C})`),
        ", and suppose ",
        math(String.raw`c_N \to c`),
        " in the sense of the convergence of sequences in ",
        math(String.raw`\mathbb{C}`),
        " defined in ",
        ref("def_matrix_norm"),
        " (that is, ",
        math(String.raw`|c_N - c| \to 0`),
        "). Then",
      ]),
      displayMath(String.raw`\|c_N A - cA\| \to 0`),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
\|c_N A - cA\|
&= \|(c_N - c)A\|
&&(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (m \to n,\ a \to c_N,\ b \to c))\\
&= |c_N - c| \cdot \|A\|
&&(\because\ \blkref{matrix_norm_triangle_inequality}\ (2)\ (K \to \mathbb{C},\ c \to c_N - c))\\
&\to 0
&&(\because\ |c_N - c| \to 0\ \text{and the limit of a convergent sequence of real numbers multiplied by a constant}\text{. }\blkref{real_zero_times_is_zero})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。eigenvalues_of_check_Vprime の Step 3・Step 3' の極限の鎖の最後の行が「実指数級数の収束と極限の一意性」で lim((Σ(1/k!)ǧ(ε)^k)Q̌_ε) = exp(ǧ(ε))Q̌_ε を出していた。引いていた real_exp_series_converges は a ∈ ℝ_{≥0} についての主張で、ǧ(ε) < 0 を覆わず、数の列の収束から行列のスカラー倍の列の収束へ移る段も無かった。数の列の極限（scalar_exp_is_limit_of_partial_sums）を行列のスカラー倍の列の極限へ移すために足した。係数は使う箇所に合わせて ℂ に固定した（difference_of_scalar_multiples_of_one_matrix が ℂ だけを述べるため）。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_subspace",
    kind: "definition",
    title: { text: "Subspaces of complex matrices" },
    labels: ["def_subspace"],
    lean: ["Ising2D.IsSubspaceMat"],
    statement: [
      paragraph([
        "Let ", math(String.raw`m,n\in\mathbb Z_{\geq1}`), " and ",
        math(String.raw`U\subseteq\mathrm{Mat}(m,n,\mathbb C)`),
        ". We call ", math(String.raw`U`), " a subspace if the following three conditions hold.",
      ]),
      list([
        [math(String.raw`O_{m,n}\in U`), " (zero matrix from ", ref("def_zero_matrix"), ")."],
        [math(String.raw`A,B\in U\Rightarrow A+B\in U`), " (sum from ", ref("def_matrix_sum"), ")."],
        [math(String.raw`a\in\mathbb C,\ A\in U\Rightarrow aA\in U`), " (scalar multiple from ", ref("def_matrix_scalar_multiple"), ")."],
      ]),
    ],
    conversion: { status: "added", notes: ["像と核の基底を取る段で、部分空間の意味が本文に無かったため補った。"] },
  },
  {
    id: "linear_space_general_definition_linear_combination",
    kind: "definition",
    title: { text: "Linear combinations of complex matrices" },
    labels: ["def_linear_combination"],
    lean: ["Ising2D.matLinComb"],
    statement: [
      paragraph(["Let ", math(String.raw`m,n\in\mathbb Z_{\geq1}`), ", ", math(String.raw`p\in\mathbb Z_{\geq0}`), ", ",
        math(String.raw`u_1,\dots,u_p\in\mathrm{Mat}(m,n,\mathbb C)`), ", and ",
        math(String.raw`c_1,\dots,c_p\in\mathbb C`), ". Define their linear combination by"]),
      displayMath(String.raw`\sum_{t=1}^{p}c_tu_t\in\mathrm{Mat}(m,n,\mathbb C),\qquad
\sum_{t=1}^{0}c_tu_t:=O_{m,n}.`),
      paragraph(["The finite sum is from ", ref("def_finite_sum_of_matrices"), " and scalar multiplication from ", ref("def_matrix_scalar_multiple"), "."]),
    ],
    conversion: { status: "added", notes: ["基底存在の証明が使う線型結合の値を定めた。"] },
  },
  {
    id: "linear_space_general_definition_is_linear_combination",
    kind: "definition",
    title: { text: "A matrix that is a linear combination of a family" },
    labels: ["def_is_linear_combination"],
    lean: ["Ising2D.MatIsLinComb"],
    statement: [
      paragraph(["Let ", math(String.raw`m,n\in\mathbb Z_{\geq1}`), ", ", math(String.raw`p\in\mathbb Z_{\geq0}`), ", and ",
        math(String.raw`A,u_1,\dots,u_p\in\mathrm{Mat}(m,n,\mathbb C)`), ". We say that ", math(String.raw`A`),
        " is a linear combination of ", math(String.raw`(u_t)_{t=1}^{p}`), " if there are ",
        math(String.raw`c_1,\dots,c_p\in\mathbb C`), " such that ", math(String.raw`A=\sum_{t=1}^{p}c_tu_t`),
        " (sum from ", ref("def_linear_combination"), ")."]),
    ],
    conversion: { status: "added", notes: ["線型結合の値と、その値で表せるという性質を分けて定めた。"] },
  },
  {
    id: "linear_space_general_definition_spanning_family",
    kind: "definition",
    title: { text: "Family spanning a subspace" },
    labels: ["def_spanning_family"],
    lean: ["Ising2D.MatSpansSubspace"],
    statement: [
      paragraph(["Let ", math(String.raw`m,n\in\mathbb Z_{\geq1}`), ", ", math(String.raw`p\in\mathbb Z_{\geq0}`),
        ", a subspace ", math(String.raw`U\subseteq\mathrm{Mat}(m,n,\mathbb C)`), " (", ref("def_subspace"), "), and ",
        math(String.raw`u_1,\dots,u_p\in U`), ". The family spans ", math(String.raw`U`),
        " if every ", math(String.raw`A\in U`), " is its linear combination (", ref("def_is_linear_combination"), ")."]),
    ],
    conversion: { status: "added", notes: ["基底の張る条件を独立に定めた。"] },
  },
  {
    id: "linear_space_general_definition_linearly_independent",
    kind: "definition",
    title: { text: "Linearly independent family of complex matrices" },
    labels: ["def_linearly_independent"],
    lean: ["Ising2D.MatLinIndep"],
    statement: [
      paragraph(["Let ", math(String.raw`m,n\in\mathbb Z_{\geq1}`), ", ", math(String.raw`p\in\mathbb Z_{\geq0}`), ", and ",
        math(String.raw`u_1,\dots,u_p\in\mathrm{Mat}(m,n,\mathbb C)`), ". The family is linearly independent if, for ",
        math(String.raw`c_1,\dots,c_p\in\mathbb C`), ", the equation ",
        math(String.raw`\sum_{t=1}^{p}c_tu_t=O_{m,n}`), " implies ",
        math(String.raw`c_t=0_{\mathbb C}`), " for every index (", ref("def_linear_combination"), ")."]),
    ],
    conversion: { status: "added", notes: ["基底の線型独立条件を独立に定めた。"] },
  },
  {
    id: "linear_space_general_definition_basis",
    kind: "definition",
    title: { text: "Basis of a subspace of complex matrices" },
    labels: ["def_basis"],
    lean: ["Ising2D.MatIsBasisSubspace"],
    statement: [
      paragraph(["Let ", math(String.raw`m,n\in\mathbb Z_{\geq1}`), ", ", math(String.raw`p\in\mathbb Z_{\geq0}`),
        ", a subspace ", math(String.raw`U\subseteq\mathrm{Mat}(m,n,\mathbb C)`), " (", ref("def_subspace"), "), and ",
        math(String.raw`u_1,\dots,u_p\in U`), ". The family is a basis of ", math(String.raw`U`),
        " if it spans ", math(String.raw`U`), " as in ", ref("def_spanning_family"),
        " and is linearly independent as in ", ref("def_linearly_independent"), "."]),
    ],
    conversion: { status: "added", notes: ["張ることと線型独立を引用して基底を定めた。"] },
  },
  {
    id: "linear_space_general_definition_matrix_unit",
    kind: "definition",
    title: { text: "Matrix units of rectangular complex matrices" },
    labels: ["def_matrix_unit"],
    lean: ["Ising2D.matUnit"],
    statement: [
      paragraph(["Let ", math(String.raw`m,n\in\mathbb Z_{\geq1}`), ", ",
        math(String.raw`i,k\in\{1,\dots,m\}`), ", and ",
        math(String.raw`j,l\in\{1,\dots,n\}`), ". Define ",
        math(String.raw`E_{ij}^{(m,n)}\in\mathrm{Mat}(m,n,\mathbb C)`), " entrywise by"]),
      displayMath(String.raw`(E_{ij}^{(m,n)})_{kl}:=\delta_{ik}\delta_{jl}.`),
      paragraph(["The deltas are from ", ref("def_kronecker_delta"), "."]),
    ],
    conversion: { status: "added", notes: ["有限次元の上界に使う行列単位の記号を定義した。"] },
  },
  {
    id: "linear_space_general_claim_matrix_units_form_basis",
    kind: "claim",
    title: { text: "Matrix units form a basis of rectangular complex matrices" },
    labels: ["matrix_units_form_basis"],
    lean: ["Ising2D.matrix_units_form_basis", "Ising2D.matUnit_linComb_apply", "Ising2D.matUnit_spans"],
    statement: [
      paragraph(["Let ", math(String.raw`m,n\in\mathbb Z_{\geq1}`), " and put ",
        math(String.raw`N:=mn`), ". For any bijection ", math(String.raw`\pi`), " from ",
        math(String.raw`\{1,\dots,N\}`), " onto ",
        math(String.raw`\{1,\dots,m\}\times\{1,\dots,n\}`),
        ", the family ", math(String.raw`(E_{\pi(t)}^{(m,n)})_{t=1}^{N}`),
        " is a basis (", ref("def_basis"), ") of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb C)`), "."]),
    ],
    proof: [
      paragraph(["Take arbitrary coefficients ", math(String.raw`b_t\in\mathbb C`), " and ",
        math(String.raw`(k,l)\in\{1,\dots,m\}\times\{1,\dots,n\}`),
        ". Put ", math(String.raw`t_0:=\pi^{-1}(k,l)`),
        ". The entrywise finite sum and ", ref("def_matrix_unit"), " give"]),
      paragraph(["For ", math(String.raw`t\ne t_0`), ", we have ", math(String.raw`\pi(t)\ne(k,l)`),
        ", so at least one of the deltas is zero (", ref("def_kronecker_delta"), ").",
        "Their product, also multiplied by ", math(String.raw`b_t`), ", is zero (",
        ref("complex_times_zero_is_zero"), " and commutativity of multiplication in ", ref("complex_numbers_form_a_field"), ")."]),
      displayMath(String.raw`\begin{aligned}
\left(\sum_{t=1}^{N}b_tE_{\pi(t)}^{(m,n)}\right)_{kl}
&=\sum_{t=1}^{N}b_t\delta_{\pi_1(t),k}\delta_{\pi_2(t),l}
&& (\because\ \blkref{finite_sum_of_matrices_entrywise},\ \blkref{def_matrix_scalar_multiple},\ \blkref{def_matrix_unit})\\
&=b_{t_0}\delta_{k,k}\delta_{l,l}
&& (\because\ \blkref{finite_sum_with_single_nonzero_term},\ t\ne t_0\ \text{terms vanish as shown above})\\
&=b_{t_0}1_{\mathbb C}1_{\mathbb C}
&& (\because\ \blkref{def_kronecker_delta})\\
&=b_{t_0}
&& (\because\ \blkref{complex_numbers_form_a_field}\ \text{multiplicative identity}).
\end{aligned}`),
      paragraph(["For arbitrary ", math(String.raw`A\in\mathrm{Mat}(m,n,\mathbb C)`),
        ", set ", math(String.raw`b_t:=A_{\pi(t)}`),
        ". The entry identity gives ",
        math(String.raw`A=\sum_{t=1}^{N}b_tE_{\pi(t)}^{(m,n)}`),
        ", so the family spans the whole matrix space (", ref("def_basis"), ").",
        "If this sum is zero, its ", math(String.raw`(k,l)=\pi(t)`),
        " entry shows that each ", math(String.raw`b_t`),
        " is zero. Hence the family is linearly independent and is a basis (", ref("def_basis"), ")."]),
    ],
    conversion: { status: "added", notes: ["部分空間の基底存在で使う全空間の有限基底を成分ごとに示した。"] },
  },
  {
    id: "linear_space_general_claim_finite_sum_of_complex_numbers_times_complex_number",
    kind: "claim",
    title: { text: "Right multiplication distributes over a finite sum of complex numbers" },
    labels: ["finite_sum_of_complex_numbers_times_complex_number"],
    lean: ["Ising2D.finite_sum_of_complex_numbers_times_complex_number"],
    statement: [
      paragraph([
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`y_1,\dots,y_m, w \in \mathbb{C}`),
        ". The finite sum is from ",
        ref("def_finite_sum_of_complex_numbers"),
        ", and multiplication from ",
        ref("definition_of_cc"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{j=1}^{m} (y_j w) = \Bigl(\sum_{j=1}^{m} y_j\Bigr) w`),
      paragraph(["."]),
    ],
    proof: [
      paragraph([
        math(String.raw`m`),
        " by induction. For ",
        math(String.raw`m = 1`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1} (y_j w)
&= y_1 w
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (z_j \to y_j w)\bigr)\\
&= \Bigl(\sum_{j=1}^{1} y_j\Bigr) w
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\ \text{in reverse}\bigr)
\end{aligned}`),
      paragraph([
        "This proves the base case. Assume the assertion for ",
        math(String.raw`m`),
        ", and take ",
        math(String.raw`y_1,\dots,y_{m+1} \in \mathbb{C}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{m+1} (y_j w)
&= \Bigl(\sum_{j=1}^{m} (y_j w)\Bigr) + y_{m+1} w
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (z_j \to y_j w)\bigr)\\
&= \Bigl(\sum_{j=1}^{m} y_j\Bigr) w + y_{m+1} w
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \Bigl(\Bigl(\sum_{j=1}^{m} y_j\Bigr) + y_{m+1}\Bigr) w
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{distributive law}\ (a + b)c = ac + bc\ \text{in reverse}\bigr)\\
&= \Bigl(\sum_{j=1}^{m+1} y_j\Bigr) w
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\ \text{in reverse}\bigr)
\end{aligned}`),
      paragraph(["This completes the induction step."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-21: 原文（Typst）に対応ブロックは無い。homogeneous_linear_equations_with_more_unknowns_have_nonzero_solution の証明で、係数の有限和に共通の因子を掛けた形を各項へ配るのに要る。実数の版 finite_sum_of_real_scalar_multiples と同じ帰納法で示した。数値検証: sagemath/check/finite_sum_of_complex_numbers_times_complex_number/。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_linear_combination_splits_off_last_term",
    kind: "claim",
    title: { text: "Splitting off the last term of a linear combination" },
    labels: ["linear_combination_splits_off_last_term"],
    lean: ["Ising2D.linear_combination_splits_off_last_term"],
    statement: [
      paragraph([
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        ", ",
        math(String.raw`u_1,\dots,u_{p+1} \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", ",
        math(String.raw`c_1,\dots,c_{p+1} \in \mathbb{C}`),
        ". Linear combinations are from ",
        ref("def_linear_combination"),
        ", and matrix sums from ",
        ref("def_matrix_sum"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{t=1}^{p+1} c_t u_t = \Bigl(\sum_{t=1}^{p} c_t u_t\Bigr) + c_{p+1} u_{p+1}`),
      paragraph(["."]),
    ],
    proof: [
      paragraph(["If ", math(String.raw`p = 0`), ", then"]),
      displayMath(String.raw`\begin{aligned}
\sum_{t=1}^{1} c_t u_t
&= \sum_{t=1}^{1} (c_t u_t)
&&\bigl(\because\ \blkref{def_linear_combination}\ \text{for }\ p \geq 1\ \text{case}\ (p \to 1)\bigr)\\
&= c_1 u_1
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (r \to 1)\bigr)\\
&= O + c_1 u_1
&&\bigl(\because\ \blkref{zero_matrix_plus_matrix}\ (X \to c_1 u_1)\ \text{in reverse}\bigr)\\
&= \Bigl(\sum_{t=1}^{0} c_t u_t\Bigr) + c_1 u_1
&&\bigl(\because\ \blkref{def_linear_combination}\ \text{for }\ p = 0\ \text{case, in reverse}\bigr)
\end{aligned}`),
      paragraph(["This proves the first case. If ", math(String.raw`p \geq 1`), ", then"]),
      displayMath(String.raw`\begin{aligned}
\sum_{t=1}^{p+1} c_t u_t
&= \sum_{t=1}^{p+1} (c_t u_t)
&&\bigl(\because\ \blkref{def_linear_combination}\ (p \to p+1)\bigr)\\
&= \Bigl(\sum_{t=1}^{p} (c_t u_t)\Bigr) + c_{p+1} u_{p+1}
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (r \to p,\ X_t \to c_t u_t)\bigr)\\
&= \Bigl(\sum_{t=1}^{p} c_t u_t\Bigr) + c_{p+1} u_{p+1}
&&\bigl(\because\ \blkref{def_linear_combination}\ \text{in reverse; }p \geq 1\bigr)
\end{aligned}`),
      paragraph(["This proves the case."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-21: 原文（Typst）に対応ブロックは無い。def_linear_combination は元を持たない族（p = 0）の線型結合を零行列と定めたので、def_finite_sum_of_matrices の漸化式を p = 0 から使える形にした。数値検証: sagemath/check/linear_combination_splits_off_last_term/。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_linear_combination_splits_into_two_blocks",
    kind: "claim",
    title: { text: "Splitting a linear combination into two consecutive families" },
    labels: ["linear_combination_splits_into_two_blocks"],
    lean: ["Ising2D.linear_combination_splits_into_two_blocks", "Ising2D.matrix_sum_is_associative"],
    statement: [
      paragraph([
        "Let ", math(String.raw`m,n\in\mathbb Z_{\geq1}`), ", ",
        math(String.raw`r,s\in\mathbb Z_{\geq0}`), ", ",
        math(String.raw`u_1,\dots,u_{r+s}\in\mathrm{Mat}(m,n,\mathbb C)`), ", and ",
        math(String.raw`c_1,\dots,c_{r+s}\in\mathbb C`), ". The linear combination (",
        ref("def_linear_combination"), ") satisfies",
      ]),
      displayMath(String.raw`\sum_{t=1}^{r+s}c_tu_t
=\Bigl(\sum_{t=1}^{r}c_tu_t\Bigr)+\Bigl(\sum_{t=r+1}^{r+s}c_tu_t\Bigr)`),
      paragraph(["where an empty sum is the zero matrix."]),
    ],
    proof: [
      paragraph([
        "Fix ", math(String.raw`r,s\in\mathbb Z_{\geq0}`), ". Put ",
        math(String.raw`A:=\sum_{t=1}^{r}c_tu_t`), " and ",
        math(String.raw`B_s:=\sum_{t=r+1}^{r+s}c_tu_t`), ". If ",
        math(String.raw`s=0`), " then",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{t=1}^{r}c_tu_t
&=A+O_{m,n}
&&(\because\ \blkref{matrix_plus_zero_matrix}\ \text{in reverse})\\
&=A+B_0
&&(\because\ \blkref{def_linear_combination}\ \text{for the empty sum})
\end{aligned}`),
      paragraph(["Assume the identity for ", math(String.raw`s\geq0`), ". Then"]),
      displayMath(String.raw`\begin{aligned}
\sum_{t=1}^{r+(s+1)}c_tu_t
&=\Bigl(\sum_{t=1}^{r+s}c_tu_t\Bigr)+c_{r+s+1}u_{r+s+1}
&&(\because\ \blkref{linear_combination_splits_off_last_term})\\
&=(A+B_s)+c_{r+s+1}u_{r+s+1}
&&(\because\ \text{induction hypothesis})\\
&=A+(B_s+c_{r+s+1}u_{r+s+1})
&&(\because\ \blkref{def_matrix_sum}\ \text{and additive associativity in}\ \blkref{complex_numbers_form_a_field}\ \text{componentwise})\\
&=A+B_{s+1}
&&(\because\ \blkref{linear_combination_splits_off_last_term}\ \text{applied to the second family in reverse})
\end{aligned}`),
      paragraph(["The induction proves the identity for every ", math(String.raw`s\in\mathbb Z_{\geq0}`), "."]),
    ],
    conversion: { status: "added", notes: ["trace_of_idempotent の基底連結で使う線型結合の分割を、末項分離から帰納法で示した。"] },
  },
  {
    id: "linear_space_general_claim_bases_of_direct_sum_form_basis",
    kind: "claim",
    title: { text: "Concatenating bases of a direct sum gives a basis" },
    labels: ["bases_of_direct_sum_form_basis"],
    lean: ["Ising2D.concatenated_bases_of_direct_sum_form_basis", "Ising2D.linear_combination_of_subspace_elements_stays_in_subspace"],
    statement: [
      paragraph([
        "Let ", math(String.raw`m,n\in\mathbb Z_{\geq1}`), ", ",
        math(String.raw`r,s\in\mathbb Z_{\geq0}`), ", and ",
        math(String.raw`U,W\subseteq V\subseteq\mathrm{Mat}(m,n,\mathbb C)`), ". Assume ",
        math(String.raw`U,W,V`), " are subspaces (", ref("def_subspace"), "), every ",
        math(String.raw`x\in V`), " has a decomposition ",
        math(String.raw`x=a+b`), " with ", math(String.raw`a\in U,\ b\in W`),
        ", and ", math(String.raw`U\cap W=\{O_{m,n}\}`), ". If ",
        math(String.raw`u_1,\dots,u_r`), " is a basis of ",
        math(String.raw`U`), " and ", math(String.raw`w_1,\dots,w_s`),
        " is a basis of ", math(String.raw`W`), " (", ref("def_basis"), "), then ",
        math(String.raw`u_1,\dots,u_r,w_1,\dots,w_s`), " is a basis of ",
        math(String.raw`V`), ".",
      ]),
    ],
    proof: [
      paragraph([
        "First, let ", math(String.raw`U`), " be a subspace containing ",
        math(String.raw`u_1,\dots,u_p`), ". Every linear combination lies in ", math(String.raw`U`), ". For ",
        math(String.raw`p=0`), " the empty sum is the zero matrix, contained in the subspace by condition (1) (", ref("def_linear_combination"),
        ", ", ref("def_subspace"), "). With ", math(String.raw`p+1`), " terms,",
      ]),
      displayMath(String.raw`\sum_{t=1}^{p+1}c_tu_t
=\Bigl(\sum_{t=1}^{p}c_tu_t\Bigr)+c_{p+1}u_{p+1}
\quad(\because\ \blkref{linear_combination_splits_off_last_term})`),
      paragraph([
        "and the first term belongs to ", math(String.raw`U`), " by induction, the second by scalar closure (3),",
        " and their sum belongs to ", math(String.raw`U`), " by additive closure (2) (", ref("def_subspace"), "). The same proof applies to ",
        math(String.raw`W`), ".",
      ]),
      paragraph([
        "To prove spanning, take ", math(String.raw`x\in V`), " and write ",
        math(String.raw`x=a+b`), " with ", math(String.raw`a\in U,\ b\in W`),
        ". Since each family is a basis (", ref("def_basis"), "), choose complex coefficients with ",
        math(String.raw`a=\sum_{j=1}^{r}\alpha_j u_j`), " and ",
        math(String.raw`b=\sum_{k=1}^{s}\beta_k w_k`), ". Let ",
        math(String.raw`v_1,\dots,v_{r+s}`), " be the concatenated family and set ",
        math(String.raw`c_j:=\alpha_j`), " for ", math(String.raw`j\leq r`),
        " and ", math(String.raw`c_{r+k}:=\beta_k`), " for ",
        math(String.raw`k\leq s`), ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
x
&=a+b
&&(\because\ \text{direct-sum assumption})\\
&=\Bigl(\sum_{j=1}^{r}\alpha_ju_j\Bigr)+\Bigl(\sum_{k=1}^{s}\beta_kw_k\Bigr)
&&(\because\ \blkref{def_basis}\ \text{spanning})\\
&=\sum_{t=1}^{r+s}c_tv_t
&&(\because\ \blkref{linear_combination_splits_into_two_blocks}\ \text{in reverse})
\end{aligned}`),
      paragraph([
        "To prove independence, suppose ", math(String.raw`\sum_{t=1}^{r+s}c_tv_t=O_{m,n}`),
        " and put ", math(String.raw`A:=\sum_{j=1}^{r}c_ju_j\in U`), " and ",
        math(String.raw`B:=\sum_{k=1}^{s}c_{r+k}w_k\in W`),
        ". Membership follows from the induction above.",
      ]),
      displayMath(String.raw`\begin{aligned}
A+B
&=\sum_{t=1}^{r+s}c_tv_t
&&(\because\ \blkref{linear_combination_splits_into_two_blocks}\ \text{in reverse})\\
&=O_{m,n}
&&(\because\ \text{independence assumption})
\end{aligned}`),
      paragraph([
        "Hence ", math(String.raw`A=(-1_{\mathbb C})B`), " (",
        ref("matrix_equals_negation_if_sum_is_zero"), ", ",
        ref("negation_is_scalar_multiple_by_minus_one"), "). As ",
        math(String.raw`B\in W`), " scalar closure (3) gives ",
        math(String.raw`A\in W`), ". Thus ", math(String.raw`A\in U\cap W=\{O_{m,n}\}`),
        " and ", math(String.raw`A=O_{m,n}`), ". Substitute into ",
        math(String.raw`A+B=O_{m,n}`), "; ", ref("zero_matrix_plus_matrix"),
        " gives ", math(String.raw`B=O_{m,n}`), ". Independence of the two bases (",
        ref("def_basis"), ") implies every ", math(String.raw`c_t=0_{\mathbb C}`), ".",
      ]),
    ],
    conversion: { status: "added", notes: ["trace_of_idempotent の直和から連結基底を得る段の根拠を、線型結合の分割と部分空間の三条件から補った。"] },
  },
  {
    id: "linear_space_general_claim_matrix_of_basis_columns_has_inverse",
    kind: "claim",
    title: { text: "The column matrix of a basis has a two-sided inverse" },
    labels: ["matrix_of_basis_columns_has_inverse"],
    lean: ["Ising2D.matrix_of_basis_columns_has_inverse"],
    statement: [
      paragraph([
        "Let ", math(String.raw`n,N\in\mathbb Z_{\geq1}`), " and let ",
        math(String.raw`v_1,\dots,v_N\in\mathbb C^n`), " be a basis of ",
        math(String.raw`\mathbb C^n`), " (", ref("def_basis"), "). For ",
        math(String.raw`P:=[v_1\ \cdots\ v_N]\in\mathrm{Mat}(n,N,\mathbb C)`),
        " (", ref("def_column_matrix"), "), there exists ",
        math(String.raw`C\in\mathrm{Mat}(N,n,\mathbb C)`), " such that ",
        math(String.raw`CP=I_N,\ PC=I_n`), ". The product is that of ",
        ref("mat_mult"), " and the identity is that of ", ref("def_identity_matrix"), ".",
      ]),
    ],
    proof: [
      paragraph(["For ", math(String.raw`y\in\mathbb C^N`), " and ",
        math(String.raw`i\in\{1,\dots,n\}`), ","]),
      displayMath(String.raw`\begin{aligned}
(Py)_i
&=\sum_{j=1}^{N}P_{ij}y_j
&&(\because\ \blkref{mat_mult})\\
&=\sum_{j=1}^{N}(v_j)_iy_j
&&(\because\ \blkref{def_column_matrix})\\
&=\sum_{j=1}^{N}y_j(v_j)_i
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{multiplicative commutativity})\\
&=\Bigl(\sum_{j=1}^{N}y_jv_j\Bigr)_i
&&(\because\ \blkref{finite_sum_of_matrices_entrywise}\ \text{and}\ \blkref{def_matrix_scalar_multiple})
\end{aligned}`),
      paragraph([
        "For each ", math(String.raw`k\in\{1,\dots,n\}`),
        " define the standard column ", math(String.raw`e_k\in\mathbb C^n`),
        " by ", math(String.raw`(e_k)_i:=\delta_{ik}`),
        " (", ref("def_kronecker_delta"), "). By spanning (",
        ref("def_basis"), "), for each ", math(String.raw`k`), " choose ",
        math(String.raw`e_k=\sum_{j=1}^{N}c_{jk}v_j`),
        " with ", math(String.raw`c_{1k},\dots,c_{Nk}\in\mathbb C`),
        ". Define ", math(String.raw`C:=(c_{jk})\in\mathrm{Mat}(N,n,\mathbb C)`), ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
(PC)_{ik}
&=\sum_{j=1}^{N}P_{ij}C_{jk}
&&(\because\ \blkref{mat_mult})\\
&=\sum_{j=1}^{N}(v_j)_ic_{jk}
&&(\because\ P,C\ \text{: their definitions})\\
&=\sum_{j=1}^{N}c_{jk}(v_j)_i
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{multiplicative commutativity})\\
&=\Bigl(\sum_{j=1}^{N}c_{jk}v_j\Bigr)_i
&&(\because\ \blkref{finite_sum_of_matrices_entrywise}\ \text{and}\ \blkref{def_matrix_scalar_multiple})\\
&=(e_k)_i
&&(\because\ c_{jk}\ \text{: their choice})\\
&=\delta_{ik}
&&(\because\ e_k\ \text{: its definition})\\
&=(I_n)_{ik}
&&(\because\ \blkref{def_identity_matrix})
\end{aligned}`),
      paragraph([
        "Thus ", math(String.raw`PC=I_n`), ". For each ",
        math(String.raw`l\in\{1,\dots,N\}`), " define ",
        math(String.raw`e'_l\in\mathbb C^N`), " by ",
        math(String.raw`(e'_l)_j:=\delta_{jl}`), ". Put ",
        math(String.raw`y:=(CP)e'_l-e'_l\in\mathbb C^N`), ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
Py
&=P\bigl((CP)e'_l-e'_l\bigr)
&&(\because\ y\ \text{: its definition})\\
&=P((CP)e'_l)-Pe'_l
&&(\because\ \blkref{mat_mult_vector_difference})\\
&=(P(CP))e'_l-Pe'_l
&&(\because\ \blkref{mat_mult_associative})\\
&=((PC)P)e'_l-Pe'_l
&&(\because\ \blkref{mat_mult_associative})\\
&=(I_nP)e'_l-Pe'_l
&&(\because\ PC=I_n)\\
&=Pe'_l-Pe'_l
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&=O_{n,1}
&&(\because\ \blkref{matrix_difference_zero_iff_equal})
\end{aligned}`),
      paragraph([
        "The first calculation ", math(String.raw`(Py)_i=(\sum_j y_jv_j)_i`), " gives ",
        math(String.raw`\sum_j y_jv_j=O_{n,1}`),
        ". Linear independence (", ref("def_basis"), ") forces every ",
        math(String.raw`y_j=0_{\mathbb C}`), ". Componentwise equality and ", ref("def_zero_matrix"),
        " give ", math(String.raw`y=O_{N,1}`), ". The definition ",
        math(String.raw`y=(CP)e'_l-e'_l`), " then gives ", math(String.raw`(CP)e'_l-e'_l=O_{N,1}`), ", so ",
        ref("matrix_difference_zero_iff_equal"), " gives ", math(String.raw`(CP)e'_l=e'_l`), ". For each ", math(String.raw`j`), ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((CP)e'_l\bigr)_j
&=\sum_{k=1}^{N}(CP)_{jk}(e'_l)_k
&&(\because\ \blkref{mat_mult})\\
&=(CP)_{jl}(e'_l)_l
&&(\because\ \blkref{finite_sum_with_single_nonzero_term};\ k\ne l\ \text{terms vanish by}\ \blkref{complex_times_zero_is_zero})\\
&=(CP)_{jl}1_{\mathbb C}
&&(\because\ e'_l\ \text{: its definition and}\ \blkref{def_kronecker_delta})\\
&=(CP)_{jl}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{multiplicative identity})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
(CP)_{jl}
&=\bigl((CP)e'_l\bigr)_j
&&(\because\ \text{the above component calculation})\\
&=(e'_l)_j
&&(\because\ (CP)e'_l=e'_l)\\
&=\delta_{jl}
&&(\because\ e'_l\ \text{: its definition})\\
&=(I_N)_{jl}
&&(\because\ \blkref{def_identity_matrix})
\end{aligned}`),
      paragraph(["Thus ", math(String.raw`CP=I_N`), "."]),
    ],
    conversion: { status: "added", notes: ["trace_of_idempotent の基底列行列の逆行列存在に欠けていた成分ごとの証明を補った。"] },
  },
  {
    id: "linear_space_general_claim_linearly_independent_family_has_no_zero_element",
    kind: "claim",
    title: { text: "No element of a linearly independent family is zero" },
    labels: ["linearly_independent_family_has_no_zero_element"],
    lean: ["Ising2D.linearly_independent_family_has_no_zero_element"],
    statement: [
      paragraph([
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`u_1,\dots,u_p \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " and suppose the family ",
        math(String.raw`(u_1,\dots,u_p)`),
        " is linearly independent (",
        ref("def_linearly_independent"),
        "). Then for every ",
        math(String.raw`s \in \{1,\dots,p\}`),
        " we have ",
        math(String.raw`u_s \neq O`),
        " (",
        ref("def_zero_matrix"),
        " is the zero matrix).",
      ]),
    ],
    proof: [
      paragraph([
        "Assume ", math(String.raw`u_s = O`),
        " for some ",
        math(String.raw`s \in \{1,\dots,p\}`),
        " and derive a contradiction. For ",
        math(String.raw`t \in \{1,\dots,p\}`),
        " put ",
        math(String.raw`c_t := \delta_{ts}`),
        " (",
        ref("def_kronecker_delta"),
        ", ",
        math(String.raw`n \to p`),
        "). If ",
        math(String.raw`t \neq s`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
c_t u_t
&= 0_{\mathbb{C}}\,u_t
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to p),\ t \neq s\bigr)\\
&= O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (A \to u_t)\bigr)
\end{aligned}`),
      paragraph([". Also"]),
      displayMath(String.raw`\begin{aligned}
c_s u_s
&= c_s\,O
&&(\because\ u_s = O\ \text{by assumption})\\
&= O
&&\bigl(\because\ \blkref{scalar_multiple_of_zero_matrix}\ (a \to c_s)\bigr)
\end{aligned}`),
      paragraph([". Therefore"]),
      displayMath(String.raw`\begin{aligned}
\sum_{t=1}^{p} c_t u_t
&= \sum_{t=1}^{p} (c_t u_t)
&&\bigl(\because\ \blkref{def_linear_combination}\ \text{for }\ p \geq 1\ \text{case}\bigr)\\
&= \sum_{t=1}^{p} O
&&\bigl(\because\ \text{the two calculations above for each}\ t\ \text{}\bigr)\\
&= O
&&\bigl(\because\ \blkref{finite_sum_of_zero_matrices}\ (r \to p)\bigr)
\end{aligned}`),
      paragraph([
        ". Linear independence gives ",
        math(String.raw`c_s = 0_{\mathbb{C}}`),
        ". On the other hand, ",
        math(String.raw`c_s = \delta_{ss} = 1_{\mathbb{C}}`),
        " (",
        ref("def_kronecker_delta"),
        "), and ",
        math(String.raw`1_{\mathbb{C}} = (1,0) \neq (0,0) = 0_{\mathbb{C}}`),
        " (",
        ref("inclusion_rr_to_cc"),
        ", since ",
        math(String.raw`1 \neq 0`),
        " in ",
        math(String.raw`\mathbb{R}`),
        "), a contradiction.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-21: 原文（Typst）に対応ブロックは無い。bases_of_subspace_have_same_number_of_elements（零部分空間の基底は元を持たない族だけ）と one_dimensional_subspace_is_multiples_of_nonzero_element（1 次元の部分空間の基底の元は 0 でない）で要る。数値検証: sagemath/check/linearly_independent_family_has_no_zero_element/。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_homogeneous_linear_equations_with_more_unknowns_have_nonzero_solution",
    kind: "claim",
    title: { text: "A homogeneous linear system with more unknowns than equations has a nonzero solution" },
    labels: ["homogeneous_linear_equations_with_more_unknowns_have_nonzero_solution"],
    lean: ["Ising2D.homogeneous_linear_equations_with_more_unknowns_have_nonzero_solution"],
    statement: [
      paragraph([
        math(String.raw`q \in \mathbb{Z}_{\geq 0}`),
        ", and let ",
        math(String.raw`p \in \mathbb{Z}_{\geq 1}`),
        " satisfy ",
        math(String.raw`p > q`),
        ". For ",
        math(String.raw`i \in \{1,\dots,p\}`),
        " and ",
        math(String.raw`j \in \{1,\dots,q\}`),
        " let ",
        math(String.raw`a_{ij} \in \mathbb{C}`),
        ". Then there are coefficients ",
        math(String.raw`c_1,\dots,c_p \in \mathbb{C}`),
        " such that for some ",
        math(String.raw`i_0 \in \{1,\dots,p\}`),
        " we have ",
        math(String.raw`c_{i_0} \neq 0_{\mathbb{C}}`),
        ", and for every ",
        math(String.raw`j \in \{1,\dots,q\}`),
        " we have",
      ]),
      displayMath(String.raw`\sum_{i=1}^{p} c_i a_{ij} = 0_{\mathbb{C}}`),
      paragraph([
        "When ",
        math(String.raw`q = 0`),
        ", the equation condition is vacuous. Finite sums are as in ",
        ref("def_finite_sum_of_complex_numbers"),
        ", and ",
        math(String.raw`0_{\mathbb{C}}, 1_{\mathbb{C}}`),
        " denote the elements from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`q`),
        " is the induction parameter. We prove the claim simultaneously for all ",
        math(String.raw`p > q`),
        " and coefficient arrays ",
        math(String.raw`(a_{ij})`),
        ".",
      ]),
      paragraph([
        math(String.raw`q = 0`),
        ". Choose ",
        math(String.raw`c_1 := 1_{\mathbb{C}}`),
        ", and ",
        math(String.raw`c_i := 0_{\mathbb{C}}\ (2 \leq i \leq p)`),
        ". We have ",
        math(String.raw`c_1 = 1_{\mathbb{C}} = (1,0) \neq (0,0) = 0_{\mathbb{C}}`),
        " (",
        ref("inclusion_rr_to_cc"),
        "), so the solution is nonzero; there are no equations to check.",
      ]),
      paragraph([
        math(String.raw`q`),
        " is the induction hypothesis. Now take ",
        math(String.raw`p > q+1`),
        " and ",
        math(String.raw`a_{ij} \in \mathbb{C}\ (i \in \{1,\dots,p\},\ j \in \{1,\dots,q+1\})`),
        ". Since ",
        math(String.raw`p \geq 2`),
        ", we have ",
        math(String.raw`p-1 \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`p - 1 > q`),
        ".",
      ]),
      paragraph([
        "Case 1. Suppose for every ",
        math(String.raw`j \in \{1,\dots,q+1\}`),
        " we have ",
        math(String.raw`a_{pj} = 0_{\mathbb{C}}`),
        ". Choose ",
        math(String.raw`c_i := 0_{\mathbb{C}}\ (1 \leq i \leq p-1)`),
        ", and ",
        math(String.raw`c_p := 1_{\mathbb{C}}`),
        ". Then ",
        math(String.raw`c_p \neq 0_{\mathbb{C}}`),
        ", and for each ",
        math(String.raw`j \in \{1,\dots,q+1\}`),
        " we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{i=1}^{p} c_i a_{ij}
&= \Bigl(\sum_{i=1}^{p-1} c_i a_{ij}\Bigr) + c_p a_{pj}
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (m \to p-1)\bigr)\\
&= \Bigl(\sum_{i=1}^{p-1} 0_{\mathbb{C}}\,a_{ij}\Bigr) + 1_{\mathbb{C}}\,a_{pj}
&&(\because\ c_i\ \text{by the chosen definition})\\
&= \Bigl(\sum_{i=1}^{p-1} 0_{\mathbb{C}}\Bigr) + 1_{\mathbb{C}}\,a_{pj}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ \text{applied to each}\ i\ \text{ simultaneously}\bigr)\\
&= 0_{\mathbb{C}} + 1_{\mathbb{C}}\,a_{pj}
&&\bigl(\because\ \blkref{finite_sum_of_complex_zeros}\ (m \to p-1)\bigr)\\
&= 1_{\mathbb{C}}\,a_{pj}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\bigr)\\
&= a_{pj}
&&\bigl(\because\ \blkref{complex_one_is_multiplicative_identity}\bigr)\\
&= 0_{\mathbb{C}}
&&(\because\ \text{the assumption of Case 1})
\end{aligned}`),
      paragraph(["Thus the equation holds."]),
      paragraph([
        "Case 2. Suppose ",
        math(String.raw`a_{pj_0} \neq 0_{\mathbb{C}}`),
        " for some ",
        math(String.raw`j_0 \in \{1,\dots,q+1\}`),
        ". Define ",
        math(String.raw`\alpha := a_{pj_0}^{-1} \in \mathbb{C}`),
        " (",
        ref("complex_numbers_form_a_field"),
        " gives a multiplicative inverse satisfying ",
        math(String.raw`\alpha a_{pj_0} = 1_{\mathbb{C}}`),
        "). For ",
        math(String.raw`j \in \{1,\dots,q+1\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p-1\}`),
        " define",
      ]),
      displayMath(String.raw`\tau_j := -(\alpha a_{pj}) \in \mathbb{C},
\qquad
g_{kj} := a_{kj} + a_{kj_0}\tau_j \in \mathbb{C}`),
      paragraph([
        "For ",
        math(String.raw`k \in \{1,\dots,p-1\}`),
        " we have",
      ]),
      displayMath(String.raw`\begin{aligned}
g_{kj_0}
&= a_{kj_0} + a_{kj_0}\bigl(-(\alpha a_{pj_0})\bigr)
&&(\because\ g_{kj_0},\ \tau_{j_0}\ \text{by the chosen definition})\\
&= a_{kj_0} + a_{kj_0}(-1_{\mathbb{C}})
&&(\because\ \alpha a_{pj_0} = 1_{\mathbb{C}})\\
&= a_{kj_0} + \bigl(-(a_{kj_0}1_{\mathbb{C}})\bigr)
&&\bigl(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to a_{kj_0},\ w \to 1_{\mathbb{C}})\bigr)\\
&= a_{kj_0} + (-a_{kj_0})
&&\bigl(\because\ \blkref{complex_one_is_multiplicative_identity}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{additive inverse law}\bigr)
\end{aligned}`),
      paragraph([
        "Thus the pivot column vanishes. If ",
        math(String.raw`q \geq 1`),
        ", use ",
        math(String.raw`\delta^{q}_{j_0} : \{1,\dots,q\} \to \{1,\dots,q+1\}`),
        " (",
        ref("def_index_skipping_map"),
        " with ",
        math(String.raw`m \to q,\ k \to j_0`),
        ") and set ",
        math(String.raw`b_{kl} := g_{k\,\delta^{q}_{j_0}(l)}\ (k \in \{1,\dots,p-1\},\ l \in \{1,\dots,q\})`),
        "; when ",
        math(String.raw`q = 0`),
        " we omit ",
        math(String.raw`b`),
        ". The induction hypothesis with ",
        math(String.raw`p \to p-1,\ a_{ij} \to b_{ij}`),
        " yields coefficients ",
        math(String.raw`c'_1,\dots,c'_{p-1} \in \mathbb{C}`),
        " and an index ",
        math(String.raw`k_0`),
        " with ",
        math(String.raw`c'_{k_0} \neq 0_{\mathbb{C}}`),
        ", such that for every ",
        math(String.raw`l \in \{1,\dots,q\}`),
        " we have ",
        math(String.raw`\sum_{k=1}^{p-1} c'_k b_{kl} = 0_{\mathbb{C}}`),
        ".",
      ]),
      displayMath(String.raw`S := \sum_{k=1}^{p-1} c'_k a_{kj_0} \in \mathbb{C},
\qquad
c_i := c'_i\ (1 \leq i \leq p-1),
\qquad
c_p := -(S\alpha)`),
      paragraph([
        "With this choice, ",
        math(String.raw`c_{k_0} = c'_{k_0} \neq 0_{\mathbb{C}}`),
        ". For every ",
        math(String.raw`j \in \{1,\dots,q+1\}`),
        " we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{i=1}^{p} c_i a_{ij}
&= \Bigl(\sum_{i=1}^{p-1} c_i a_{ij}\Bigr) + c_p a_{pj}
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (m \to p-1)\bigr)\\
&= \Bigl(\sum_{k=1}^{p-1} c'_k a_{kj}\Bigr) + \bigl(-(S\alpha)\bigr)a_{pj}
&&(\because\ c_i\ \text{by the chosen definition})\\
&= \Bigl(\sum_{k=1}^{p-1} c'_k a_{kj}\Bigr) + \bigl(-((S\alpha)a_{pj})\bigr)
&&\bigl(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to S\alpha,\ w \to a_{pj})\bigr)\\
&= \Bigl(\sum_{k=1}^{p-1} c'_k a_{kj}\Bigr) + \bigl(-(S(\alpha a_{pj}))\bigr)
&&\bigl(\because\ \blkref{complex_multiplication_is_associative}\bigr)\\
&= \Bigl(\sum_{k=1}^{p-1} c'_k a_{kj}\Bigr) + S\bigl(-(\alpha a_{pj})\bigr)
&&\bigl(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to S,\ w \to \alpha a_{pj})\ \text{from right to left}\bigr)\\
&= \Bigl(\sum_{k=1}^{p-1} c'_k a_{kj}\Bigr) + S\tau_j
&&(\because\ \tau_j\ \text{by the chosen definition})\\
&= \Bigl(\sum_{k=1}^{p-1} c'_k a_{kj}\Bigr) + \sum_{k=1}^{p-1} \bigl((c'_k a_{kj_0})\tau_j\bigr)
&&\bigl(\because\ S\ \text{by the definition and}\ \blkref{finite_sum_of_complex_numbers_times_complex_number}\ (m \to p-1,\ y_k \to c'_k a_{kj_0},\ w \to \tau_j)\ \text{from right to left}\bigr)\\
&= \sum_{k=1}^{p-1} \bigl(c'_k a_{kj} + (c'_k a_{kj_0})\tau_j\bigr)
&&\bigl(\because\ \blkref{finite_sum_of_complex_sums}\ (n \to p-1)\ \text{from right to left}\bigr)\\
&= \sum_{k=1}^{p-1} \bigl(c'_k a_{kj} + c'_k (a_{kj_0}\tau_j)\bigr)
&&\bigl(\because\ \blkref{complex_multiplication_is_associative}\ \text{applied to each}\ k\ \text{ simultaneously}\bigr)\\
&= \sum_{k=1}^{p-1} c'_k \bigl(a_{kj} + a_{kj_0}\tau_j\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{distributive law from right to left, applied to each}\ k\ \text{ simultaneously}\bigr)\\
&= \sum_{k=1}^{p-1} c'_k g_{kj}
&&(\because\ g_{kj}\ \text{by the chosen definition})
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`j = j_0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{k=1}^{p-1} c'_k g_{kj_0}
&= \sum_{k=1}^{p-1} c'_k\,0_{\mathbb{C}}
&&\bigl(\because\ \text{the equality above}\ g_{kj_0} = 0_{\mathbb{C}}\ \text{applied to each}\ k\ \text{ simultaneously}\bigr)\\
&= \sum_{k=1}^{p-1} 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{applied to each}\ k\ \text{ simultaneously}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{finite_sum_of_complex_zeros}\ (m \to p-1)\bigr)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`j \neq j_0`),
        ", then the set ",
        math(String.raw`\{1,\dots,q+1\}`),
        " contains an element ",
        math(String.raw`j_0`),
        " distinct from ",
        math(String.raw`q \geq 1`),
        ". By ",
        ref("index_skipping_map_reaches_every_other_index"),
        " (",
        math(String.raw`m \to q,\ k \to j_0,\ i \to j`),
        ") there is an index ",
        math(String.raw`\delta^{q}_{j_0}(l) = j`),
        " satisfying ",
        math(String.raw`l \in \{1,\dots,q\}`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{k=1}^{p-1} c'_k g_{kj}
&= \sum_{k=1}^{p-1} c'_k g_{k\,\delta^{q}_{j_0}(l)}
&&\bigl(\because\ \delta^{q}_{j_0}(l) = j\bigr)\\
&= \sum_{k=1}^{p-1} c'_k b_{kl}
&&(\because\ b_{kl}\ \text{by the chosen definition})\\
&= 0_{\mathbb{C}}
&&(\because\ c'\ \text{by the choice of})
\end{aligned}`),
      paragraph(["Thus the equations hold."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-21: 原文（Typst）に対応ブロックは無い。基底の元の個数が基底の取り方によらないこと（bases_of_subspace_have_same_number_of_elements）を示すための、交換の議論の中身である。" +
          "消去する未知数を最後の c_p に固定し、c_p の係数が 0 でない式 j_0 を使って消去するので、和の添字を並べ替える議論が要らない（式の番号 j は和の添字ではないので、j_0 を飛ばす写像 δ^q_{j_0} は値を選び直すだけに使う）。" +
          "数値検証: sagemath/check/homogeneous_linear_equations_with_more_unknowns_have_nonzero_solution/。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_linearly_independent_family_is_no_longer_than_spanning_family",
    kind: "claim",
    title: { text: "An independent family has no more members than a family spanning its members" },
    labels: ["linearly_independent_family_is_no_longer_than_spanning_family"],
    lean: ["Ising2D.linearly_independent_family_is_no_longer_than_spanning_family"],
    statement: [
      paragraph([
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        ", and ",
        math(String.raw`q \in \mathbb{Z}_{\geq 1}`),
        ", with families ",
        math(String.raw`u_1,\dots,u_p, w_1,\dots,w_q \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". Assume that every ",
        math(String.raw`u_i`),
        " is a linear combination of ",
        math(String.raw`(w_1,\dots,w_q)`),
        " (",
        ref("def_linear_combination"),
        ") and that ",
        math(String.raw`(u_1,\dots,u_p)`),
        " is linearly independent (",
        ref("def_linearly_independent"),
        "). Then ",
        math(String.raw`p \leq q`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`p = 0`),
        " implies ",
        math(String.raw`p \leq q`),
        ". Otherwise suppose ",
        math(String.raw`p \geq 1`),
        " and ",
        math(String.raw`p > q`),
        " and seek a contradiction. For each ",
        math(String.raw`i \in \{1,\dots,p\}`),
        " write ",
        math(String.raw`u_i = \sum_{j=1}^{q} a_{ij} w_j`),
        " with ",
        math(String.raw`a_{i1},\dots,a_{iq} \in \mathbb{C}`),
        ". Since ",
        math(String.raw`q \geq 1`),
        ", ",
        ref("def_linear_combination"),
        " says that ",
        math(String.raw`u_i = \sum_{j=1}^{q} (a_{ij} w_j)`),
        " is a finite sum of matrices (",
        ref("def_finite_sum_of_matrices"),
        "). By ",
        ref("homogeneous_linear_equations_with_more_unknowns_have_nonzero_solution"),
        " there are coefficients ",
        math(String.raw`c_1,\dots,c_p \in \mathbb{C}`),
        " and an index ",
        math(String.raw`i_0`),
        " with ",
        math(String.raw`c_{i_0} \neq 0_{\mathbb{C}}`),
        ", and for every ",
        math(String.raw`j \in \{1,\dots,q\}`),
        " we have ",
        math(String.raw`\sum_{i=1}^{p} c_i a_{ij} = 0_{\mathbb{C}}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{i=1}^{p} c_i u_i
&= \sum_{i=1}^{p} (c_i u_i)
&&\bigl(\because\ \blkref{def_linear_combination}\ \text{of}\ p \geq 1\ \text{case}\bigr)\\
&= \sum_{i=1}^{p} \Bigl(c_i \sum_{j=1}^{q} (a_{ij} w_j)\Bigr)
&&(\because\ u_i\ \text{the representation ofapplied to each}\ i\ \text{ simultaneously})\\
&= \sum_{i=1}^{p} \sum_{j=1}^{q} \bigl(c_i (a_{ij} w_j)\bigr)
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples}\ (r \to q,\ c \to c_i,\ X_j \to a_{ij} w_j)\ \text{from right to left, applied to each}\ i\ \text{ simultaneously}\bigr)\\
&= \sum_{i=1}^{p} \sum_{j=1}^{q} \bigl((c_i a_{ij}) w_j\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a \to c_i,\ b \to a_{ij},\ A \to w_j)\ \text{applied to every term}\bigr)\\
&= \sum_{j=1}^{q} \sum_{i=1}^{p} \bigl((c_i a_{ij}) w_j\bigr)
&&\bigl(\because\ \blkref{finite_double_sum_of_matrices_interchange}\ (r \to p,\ s \to q)\bigr)\\
&= \sum_{j=1}^{q} \Bigl(\Bigl(\sum_{i=1}^{p} c_i a_{ij}\Bigr) w_j\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (r \to p,\ c_i \to c_i a_{ij},\ A \to w_j)\ \text{applied to each}\ j\ \text{ simultaneously}\bigr)\\
&= \sum_{j=1}^{q} (0_{\mathbb{C}}\,w_j)
&&(\because\ c\ \text{by the choice ofapplied to each}\ j\ \text{ simultaneously})\\
&= \sum_{j=1}^{q} O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ \text{applied to each}\ j\ \text{ simultaneously}\bigr)\\
&= O
&&\bigl(\because\ \blkref{finite_sum_of_zero_matrices}\ (r \to q)\bigr)
\end{aligned}`),
      paragraph([
        "The displayed sum is zero. Since ",
        math(String.raw`(u_1,\dots,u_p)`),
        " is linearly independent, ",
        math(String.raw`c_{i_0} = 0_{\mathbb{C}}`),
        ", contradicting ",
        math(String.raw`c_{i_0} \neq 0_{\mathbb{C}}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-21: 原文（Typst）に対応ブロックは無い。基底の存在（subspace_has_basis）と、基底の元の個数が取り方によらないこと（bases_of_subspace_have_same_number_of_elements）の両方の根拠である。" +
          "q ≥ 1 に限ったのは、q = 0 の場合（元を持たない族の線型結合は O）を使う箇所が bases_of_subspace_have_same_number_of_elements の一か所だけで、そこでは linearly_independent_family_has_no_zero_element で直接済むからである。" +
          "数値検証: sagemath/check/linearly_independent_family_is_no_longer_than_spanning_family/。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_extending_independent_family_by_element_outside_span",
    kind: "claim",
    title: { text: "Adding an element outside the span preserves linear independence" },
    labels: ["extending_independent_family_by_element_outside_span"],
    lean: ["Ising2D.extending_independent_family_by_element_outside_span"],
    statement: [
      paragraph([
        "Let ", math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`), ", ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`), ", and ",
        math(String.raw`u_1,\dots,u_p, x \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ". Suppose that the family ", math(String.raw`(u_1,\dots,u_p)`),
        " is linearly independent (", ref("def_linearly_independent"),
        ") and that ", math(String.raw`x`), " is not a linear combination (",
        ref("def_linear_combination"), ") of ", math(String.raw`(u_1,\dots,u_p)`),
        ". Set ", math(String.raw`u_{p+1} := x`),
        ". Then ", math(String.raw`(u_1,\dots,u_{p+1})`), " is linearly independent.",
      ]),
    ],
    proof: [
      paragraph([
        "Suppose that ", math(String.raw`c_1,\dots,c_{p+1} \in \mathbb{C}`),
        " satisfy ", math(String.raw`\sum_{t=1}^{p+1} c_t u_t = O`),
        ". By ", ref("linear_combination_splits_off_last_term"), ", we have ",
        math(String.raw`\bigl(\sum_{t=1}^{p} c_t u_t\bigr) + c_{p+1}x = O`),
        ". Put ", math(String.raw`L := \sum_{t=1}^{p} c_t u_t`),
        ". By ", ref("matrix_sum_is_commutative"), ", ",
        math(String.raw`c_{p+1}x + L = O`), "; hence by ",
        ref("matrix_equals_negation_if_sum_is_zero"), " (",
        math(String.raw`X \to c_{p+1}x,\ Y \to L`), "), ",
        math(String.raw`c_{p+1}x = -L`), ".",
      ]),
      paragraph([
        "Step 1: ", math(String.raw`c_{p+1} = 0_{\mathbb{C}}`),
        ". Suppose instead that ", math(String.raw`c_{p+1} \neq 0_{\mathbb{C}}`),
        ", and put ", math(String.raw`\beta := c_{p+1}^{-1}`),
        " (the multiplicative inverse from ", ref("complex_numbers_form_a_field"),
        ", so ", math(String.raw`\beta c_{p+1} = 1_{\mathbb{C}}`),
        ") and ", math(String.raw`\gamma := -\beta`), ".",
      ]),
      displayMath(String.raw`\begin{aligned}
x
&= 1_{\mathbb{C}}\,x
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\ \text{from right to left}\bigr)\\
&= (\beta c_{p+1})\,x
&&(\because\ \beta c_{p+1} = 1_{\mathbb{C}})\\
&= \beta\,(c_{p+1}x)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ \text{from right to left}\bigr)\\
&= \beta\,(-L)
&&(\because\ c_{p+1}x = -L)\\
&= \beta\bigl((-1_{\mathbb{C}})L\bigr)
&&\bigl(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\ (A \to L)\bigr)\\
&= \bigl(\beta(-1_{\mathbb{C}})\bigr)L
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(-(\beta 1_{\mathbb{C}})\bigr)L
&&\bigl(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to \beta,\ w \to 1_{\mathbb{C}})\bigr)\\
&= \gamma L
&&\bigl(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{and}\ \gamma\ \text{was defined}\bigr)
\end{aligned}`),
      paragraph([
        "If ", math(String.raw`p = 0`), ", then ", math(String.raw`L = O`),
        " (", ref("def_linear_combination"), "), so ",
        math(String.raw`x = \gamma O = O`), " (", ref("scalar_multiple_of_zero_matrix"),
        ") ", math(String.raw`= \sum_{t=1}^{0} c_t u_t`),
        ". Thus ", math(String.raw`x`),
        " is a linear combination of the empty family. If ",
        math(String.raw`p \geq 1`), ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\gamma L
&= \gamma \sum_{t=1}^{p} (c_t u_t)
&&\bigl(\because\ L\ \text{was defined and}\ \blkref{def_linear_combination}\ \text{the}\ p \geq 1\ \text{case}\bigr)\\
&= \sum_{t=1}^{p} \bigl(\gamma (c_t u_t)\bigr)
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples}\ (r \to p,\ c \to \gamma,\ X_t \to c_t u_t)\ \text{from right to left}\bigr)\\
&= \sum_{t=1}^{p} \bigl((\gamma c_t) u_t\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ \text{applied to every}\ t\ \text{simultaneously}\bigr)\\
&= \sum_{t=1}^{p} (\gamma c_t) u_t
&&\bigl(\because\ \blkref{def_linear_combination}\ \text{from right to left}\bigr)
\end{aligned}`),
      paragraph([
        "so ", math(String.raw`x`), " is a linear combination of ",
        math(String.raw`(u_1,\dots,u_p)`), " with coefficients ",
        math(String.raw`\gamma c_1,\dots,\gamma c_p`),
        ". Both cases contradict the hypothesis.",
      ]),
      paragraph([
        "Step 2: the coefficients with ", math(String.raw`t \leq p`),
        ". By Step 1,",
      ]),
      displayMath(String.raw`\begin{aligned}
L
&= L + O
&&\bigl(\because\ \blkref{matrix_plus_zero_matrix}\ \text{from right to left}\bigr)\\
&= L + 0_{\mathbb{C}}\,x
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (A \to x)\ \text{from right to left}\bigr)\\
&= L + c_{p+1}x
&&(\because\ \text{Step 1})\\
&= O
&&(\because\ \text{from the opening assumption}\ L + c_{p+1}x = O)
\end{aligned}`),
      paragraph([
        "and linear independence of ", math(String.raw`(u_1,\dots,u_p)`),
        " gives ", math(String.raw`c_1 = \dots = c_p = 0_{\mathbb{C}}`), ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-21: 原文（Typst）に対応ブロックは無い。subspace_has_basis（極大な線型独立な族は張る）と linearly_independent_family_of_n_vectors_is_basis で要る。数値検証: sagemath/check/extending_independent_family_by_element_outside_span/。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_subspace_has_basis",
    kind: "claim",
    title: { text: "Every subspace has a basis" },
    labels: ["subspace_has_basis"],
    lean: ["Ising2D.subspace_has_basis"],
    statement: [
      paragraph([
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        " and let ",
        math(String.raw`U`),
        " be a subspace of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        " (",
        ref("def_subspace"),
        "). Then ",
        math(String.raw`U`),
        " has a basis (",
        ref("def_basis"),
        ") ",
        math(String.raw`(u_1,\dots,u_p)`),
        " with ",
        math(String.raw`p \leq mn`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`N := mn`),
        ". Choose a bijection as in ",
        ref("matrix_units_form_basis"),
        " and denote it by ",
        math(String.raw`\pi`),
        ". Write its matrix unit family as ",
        math(String.raw`(F_1,\dots,F_N)`),
        ". Let ",
        math(String.raw`\mathcal{S} \subseteq \mathbb{Z}_{\geq 0}`),
        " be the set of all lengths for which there are members ",
        math(String.raw`u_1,\dots,u_p \in U`),
        " forming a family ",
        math(String.raw`(u_1,\dots,u_p)`),
        " that is linearly independent (",
        ref("def_linearly_independent"),
        "). Its length is ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        ".",
      ]),
      paragraph([
        "Step 1: ",
        math(String.raw`0 \in \mathcal{S}`),
        ". The empty family is independent by ",
        ref("def_linearly_independent"),
        ").",
      ]),
      paragraph([
        "Step 2: ",
        math(String.raw`p \in \mathcal{S}`),
        " implies ",
        math(String.raw`p \leq N`),
        ". Let ",
        math(String.raw`u_1,\dots,u_p \in U`),
        " be an independent family. Each ",
        math(String.raw`u_t \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " is a linear combination of the family in ",
        ref("matrix_units_form_basis"),
        ", because ",
        math(String.raw`(F_1,\dots,F_N)`),
        " spans ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ". Since ",
        math(String.raw`N \geq 1`),
        ", applying ",
        ref("linearly_independent_family_is_no_longer_than_spanning_family"),
        " (",
        math(String.raw`q \to N,\ w_j \to F_j`),
        ") gives ",
        math(String.raw`p \leq N`),
        ".",
      ]),
      paragraph([
        "Step 3: Conclusion. Steps 1 and 2 show that ",
        math(String.raw`\mathcal{S}`),
        " is a nonempty subset of ",
        math(String.raw`\{0,1,\dots,N\}`),
        ". It therefore has a largest element ",
        math(String.raw`p_0`),
        ". Choose members ",
        math(String.raw`u_1,\dots,u_{p_0} \in U`),
        " forming the family ",
        math(String.raw`(u_1,\dots,u_{p_0})`),
        ", which is independent. We show that it spans ",
        math(String.raw`U`),
        " (",
        ref("def_spanning_family"),
        "). If some ",
        math(String.raw`x \in U`),
        " is not a linear combination of ",
        math(String.raw`(u_1,\dots,u_{p_0})`),
        ", then ",
        ref("extending_independent_family_by_element_outside_span"),
        " (",
        math(String.raw`p \to p_0`),
        ") shows that ",
        math(String.raw`(u_1,\dots,u_{p_0},x)`),
        " is independent. All its members lie in ",
        math(String.raw`U`),
        ", hence ",
        math(String.raw`p_0 + 1 \in \mathcal{S}`),
        ", contradicting the maximality of ",
        math(String.raw`p_0`),
        ". Therefore every member of ",
        math(String.raw`U`),
        " is a linear combination of ",
        math(String.raw`(u_1,\dots,u_{p_0})`),
        ". This family is a basis of ",
        math(String.raw`U`),
        " and ",
        math(String.raw`p_0 \leq N = mn`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-21: 原文（Typst）に対応ブロックは無い。次元（def_dimension）が意味を持つための一つ目の主張（基底の存在）である。trace_of_idempotent の Step 2 が im Q と ker Q の基底を取るところ、def_simple_eigenvalue の dim_ℂ E_λ(A) などが使う。" +
          "線型独立な族の元の個数が mn 以下であることから、元の個数が最大の線型独立な族を取り、それが張ることを示した（有限集合の最大元しか使わない）。数値検証: sagemath/check/subspace_has_basis/。",
      ],
    },
  },
  {
    id: "linear_space_general_claim_bases_of_subspace_have_same_number_of_elements",
    kind: "claim",
    title: { text: "Two bases of the same subspace have the same number of elements" },
    labels: ["bases_of_subspace_have_same_number_of_elements"],
    lean: ["Ising2D.bases_of_subspace_have_same_number_of_elements", "Ising2D.linearly_independent_family_is_no_longer_than_spanning_family_of_zero"],
    statement: [
      paragraph([
        "Let ", math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`), ", and let ",
        math(String.raw`U`), " be a subspace (", ref("def_subspace"), ") of ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ". Let ", math(String.raw`(u_1,\dots,u_p)`), " and ",
        math(String.raw`(w_1,\dots,w_q)`), " (",
        math(String.raw`p, q \in \mathbb{Z}_{\geq 0}`),
        ") both be bases (", ref("def_basis"), ") of ", math(String.raw`U`),
        ". Then ", math(String.raw`p = q`), ".",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1: if ", math(String.raw`q = 0`), ", then ",
        math(String.raw`p = 0`), ". Suppose ", math(String.raw`q = 0`),
        " and ", math(String.raw`p \geq 1`),
        ". Since ", math(String.raw`u_1 \in U`), " and the empty family ",
        math(String.raw`(w_1,\dots,w_q)`), " spans ", math(String.raw`U`),
        ", we have ", math(String.raw`u_1 = \sum_{t=1}^{0} c_t w_t = O`),
        " (", ref("def_spanning_family"), " and ", ref("def_linear_combination"),
        "). On the other hand, ", math(String.raw`(u_1,\dots,u_p)`),
        " is linearly independent, so ", ref("linearly_independent_family_has_no_zero_element"),
        " gives ", math(String.raw`u_1 \neq O`), ", a contradiction. Interchanging ",
        math(String.raw`(u_t)`), " and ", math(String.raw`(w_t)`),
        " also shows that ", math(String.raw`p = 0`), " implies ",
        math(String.raw`q = 0`), ".",
      ]),
      paragraph([
        "Step 2: suppose ", math(String.raw`p, q \geq 1`),
        ". Every ", math(String.raw`u_s \in U`),
        " is a linear combination of ", math(String.raw`(w_1,\dots,w_q)`),
        " because that family spans ", math(String.raw`U`), " (",
        ref("def_basis"), " and ", ref("def_spanning_family"),
        "). Since ", math(String.raw`(u_1,\dots,u_p)`),
        " is linearly independent, ",
        ref("linearly_independent_family_is_no_longer_than_spanning_family"),
        " gives ", math(String.raw`p \leq q`),
        ". Interchanging the families also gives ", math(String.raw`q \leq p`),
        ", hence ", math(String.raw`p = q`), ".",
      ]),
      paragraph(["Steps 1 and 2 exhaust all cases for ", math(String.raw`p, q`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-21: 原文（Typst）に対応ブロックは無い。次元（def_dimension）が意味を持つための二つ目の主張（基底の元の個数が基底の取り方によらないこと）である。交換の議論の中身は homogeneous_linear_equations_with_more_unknowns_have_nonzero_solution と linearly_independent_family_is_no_longer_than_spanning_family に置いた。数値検証: sagemath/check/bases_of_subspace_have_same_number_of_elements/。",
      ],
    },
  },
  {
    id: "linear_space_general_definition_dimension",
    kind: "definition",
    title: { text: "Dimension" },
    labels: ["def_dimension"],
    lean: ["Ising2D.matDim", "Ising2D.matDim_eq_of_isBasis", "Ising2D.matDim_spec"],
    statement: [
      paragraph([
        "Let ", math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", and let ", math(String.raw`U`), " be a subspace (",
        ref("def_subspace"), ") of ", math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        ". By ", ref("subspace_has_basis"), ", ", math(String.raw`U`),
        " has a basis (", ref("def_basis"), ") ",
        math(String.raw`(u_1,\dots,u_p)`),
        ". By ", ref("bases_of_subspace_have_same_number_of_elements"),
        ", its number of elements ", math(String.raw`p`),
        " is independent of the choice of basis. This ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        " is called the dimension of ", math(String.raw`U`),
        " and is written ", math(String.raw`\dim_{\mathbb{C}} U`),
        ". When ", math(String.raw`\dim_{\mathbb{C}} U = d`),
        ", we also call ", math(String.raw`U`), " a ", math(String.raw`d`),
        "-dimensional subspace.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-21: 原文（Typst）に対応ブロックは無い。dim_ℂ は tensor_basis・trace_of_idempotent・check_joint_eigenspace_decomposition・def_simple_eigenvalue などで定義されずに使われていた。" +
          "well-defined であるための二つの主張（subspace_has_basis、bases_of_subspace_have_same_number_of_elements）を定義の前に置き、定義の中で引いた。",
      ],
    },
  },
]);
