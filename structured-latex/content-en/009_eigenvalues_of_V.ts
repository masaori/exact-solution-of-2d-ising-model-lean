import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

const SRC = "structured-latex/content/009_eigenvalues_of_V.ts";

export default defineBlocks([
  {
    id: "heading_eigenvalues_of_V",
    kind: "heading",
    level: 2,
    origin: { path: SRC, ordinal: 1 },
    title: { text: "Trace, Hermitian matrices, and positive definiteness" },
    labels: [],
  },

  {
    id: "eigenvalues_of_V_001_definition_trace",
    kind: "definition",
    origin: { path: SRC, ordinal: 3 },
    title: { tex: String.raw`\text{Trace } \mathrm{tr}` },
    labels: ["def_trace"],
    lean: ["Ising2D.trace_eq_sum_diag", "Ising2D.tensorPow_trace_eq_def_trace", "Ising2D.tensorPow_trace_apply", "Ising2D.tensorPowTrace"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ". For ",
        math(String.raw`A = (A_{k l})_{1 \leq k, l \leq n} \in \mathrm{Mat}(n,\mathbb{C})`),
        ", define",
      ]),
      displayMath(String.raw`\mathrm{tr}(A) := \sum_{k=1}^{n} A_{k k} \in \mathbb{C}`),
      paragraph([
        "(since this is a finite sum of diagonal entries, no discussion of convergence is needed).",
      ]),
    ],
    conversion: { status: "added" },
  },

  {
    id: "eigenvalues_of_V_002_claim_trace_properties",
    kind: "claim",
    origin: { path: SRC, ordinal: 4 },
    title: { text: "Basic properties of the trace" },
    labels: ["trace_basic_properties"],
    lean: ["Ising2D.trace_linear", "Ising2D.tensorPow_trace_linear", "Ising2D.trace_cyclic", "Ising2D.tensorPow_trace_cyclic", "Ising2D.trace_similarity_invariant_tensorPow", "Ising2D.trace_identity_eq_sum_one", "Ising2D.tensorPow_trace_identity_eq_sum_one", "Ising2D.trace_similarity_invariant_of_columns"],
    statement: [
      paragraph([
        "The trace is that of ", ref("def_trace"), ", the matrix product is that of ", ref("mat_mult"), ", the matrix sum is that of ", ref("def_matrix_sum"),
        ", the scalar multiple of a matrix is that of ", ref("def_matrix_scalar_multiple"), ", the identity matrix is that of ", ref("def_identity_matrix"),
        ", and the properties of the operations on complex numbers are those of ", ref("complex_numbers_form_a_field"), ".",
      ]),
      paragraph([
        "For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A, B \in \mathrm{Mat}(n,\mathbb{C})`),
        ", and ",
        math(String.raw`\alpha, \beta \in \mathbb{C}`),
        ",",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad \mathrm{tr}(\alpha A + \beta B) = \alpha\,\mathrm{tr}(A) + \beta\,\mathrm{tr}(B)`), " (linearity)"],
        [math(String.raw`\text{(2)}\quad \mathrm{tr}(AB) = \mathrm{tr}(BA)`), " (cyclicity)"],
        [
          math(String.raw`\text{(3)}\quad \mathrm{tr}\bigl(I_{\mathrm{Mat}(n,\mathbb{C})}\bigr) = \sum_{k=1}^{n} 1_{\mathbb{C}}`),
          " (the sum of ",
          math(String.raw`n`),
          " copies of ",
          math(String.raw`1_{\mathbb{C}}`),
          "; ",
          math(String.raw`1_{\mathbb{C}}`),
          " is the shorthand from ",
          ref("inclusion_rr_to_cc"),
          ")",
        ],
        [
          math(String.raw`\text{(4) if}\quad P, P' \in \mathrm{Mat}(n,\mathbb{C})`),
          " satisfy ",
          math(String.raw`P'P = I_{\mathrm{Mat}(n,\mathbb{C})}`),
          ", then ",
          math(String.raw`\mathrm{tr}\bigl(P(AP')\bigr) = \mathrm{tr}(A)`),
          " (invariance under similarity transformations)",
        ],
      ]),
    ],
    proof: [
      paragraph(["(1)"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}(\alpha A + \beta B)
&= \sum_{k=1}^{n} (\alpha A + \beta B)_{kk}
&&(\because \blkref{def_trace}) \\
&= \sum_{k=1}^{n} \bigl((\alpha A)_{kk} + (\beta B)_{kk}\bigr)
&&(\because \blkref{def_matrix_sum}) \\
&= \sum_{k=1}^{n} \bigl(\alpha A_{kk} + \beta B_{kk}\bigr)
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \sum_{k=1}^{n} \alpha A_{kk} + \sum_{k=1}^{n} \beta B_{kk}
&&(\because \mathbb{C}\ \text{: rearranging the finite sum by associativity and commutativity of addition. }\blkref{complex_numbers_form_a_field}\text{. }\blkref{finite_sum_of_complex_sums}) \\
&= \alpha \sum_{k=1}^{n} A_{kk} + \beta \sum_{k=1}^{n} B_{kk}
&&(\because \mathbb{C}\ \text{: distributivity. }\blkref{complex_numbers_form_a_field}) \\
&= \alpha\,\mathrm{tr}(A) + \beta\,\mathrm{tr}(B)
&&(\because \blkref{def_trace})
\end{aligned}`,
      ),
      paragraph(["(2)"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}(AB)
&= \sum_{k=1}^{n} (AB)_{kk}
&&(\because \blkref{def_trace}) \\
&= \sum_{k=1}^{n}\sum_{j=1}^{n} A_{kj}B_{jk}
&&(\because \blkref{mat_mult}) \\
&= \sum_{k=1}^{n}\sum_{j=1}^{n} B_{jk}A_{kj}
&&(\because \mathbb{C}\ \text{: commutativity of multiplication. }\blkref{complex_numbers_form_a_field}) \\
&= \sum_{j=1}^{n}\sum_{k=1}^{n} B_{jk}A_{kj}
&&(\because \mathbb{C}\ \text{: interchanging the order of the finite sums by associativity and commutativity of addition. }\blkref{complex_numbers_form_a_field}) \\
&= \sum_{j=1}^{n} (BA)_{jj}
&&(\because \blkref{mat_mult}) \\
&= \mathrm{tr}(BA)
&&(\because \blkref{def_trace})
\end{aligned}`,
      ),
      paragraph(["(3)"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\bigl(I_{\mathrm{Mat}(n,\mathbb{C})}\bigr)
&= \sum_{k=1}^{n} \bigl(I_{\mathrm{Mat}(n,\mathbb{C})}\bigr)_{kk}
&&(\because \blkref{def_trace}) \\
&= \sum_{k=1}^{n} \delta_{kk}
&&(\because \blkref{def_identity_matrix}) \\
&= \sum_{k=1}^{n} 1_{\mathbb{C}}
&&(\because \blkref{def_kronecker_delta}\ \text{, the case}\ i = j\ \text{})
\end{aligned}`,
      ),
      paragraph(["(4)"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\bigl(P(AP')\bigr)
&= \mathrm{tr}\bigl((PA)P'\bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= \mathrm{tr}\bigl(P'(PA)\bigr)
&&(\because \text{applying (2) with } A \to PA,\ B \to P' \text{}) \\
&= \mathrm{tr}\bigl((P'P)A\bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= \mathrm{tr}\bigl(I_{\mathrm{Mat}(n,\mathbb{C})} A\bigr)
&&(\because P'P = I_{\mathrm{Mat}(n,\mathbb{C})}) \\
&= \mathrm{tr}(A)
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "本文はこれまでトレースを定義せずに使っていなかった（008 章までに tr は現れない）。本章で初めて必要になるため、定義と必要な性質だけをここで書き下した。",
        "2026-08-31 の式変形統一で、二本の鎖に行中の \\quad(\\because …) で置かれていた根拠 10 行を、他の証明と同じ行末の根拠列（aligned の &&）へ揃えた。内容・式変形・参照は変えていない。",
        "2026-11-01: SageMath の検算（sagemath/check/trace_basic_properties/）を付けるにあたり、(1)(3) の散文を根拠付きの鎖に、(2) の「順序交換と積の可換性」を二行に分け、各行へ blkref を足した。" +
          "行列の和の定義が本文に無かったので def_matrix_sum を足した。単位行列の記号を def_identity_matrix の I_{Mat(n,C)} に揃えた。" +
          "(3) の右辺 n は整数 n を ℂ の元として扱う写像が本文に無いので、1_C の n 個の和 Σ_{k=1}^{n} 1_C と書いた。" +
          "(4) の「P が可逆」は Mat(2^M,C) 以外の可逆性の定義が本文に無く、証明が使うのは P^{-1}P = I だけなので、仮定を P'P = I に改め、括弧を省く約束が本文に無いので左辺を tr(P(AP')) と書いた。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_trace_of_sum_over_binary_words",
    kind: "claim",
    title: { tex: String.raw`\{0,1\}^{r}\ \text{: the trace of a sum over this set}` },
    labels: ["trace_of_sum_over_binary_words"],
    lean: ["Ising2D.trace_binaryWordMatrixSum", "Ising2D.trace_add_matrix", "Ising2D.trace_binaryWordMatrixSum_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n, r \in \mathbb{Z}_{\geq 1}`),
        ", and let ",
        math(String.raw`B_\epsilon \in \mathrm{Mat}(n,\mathbb{C})`),
        " be indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ". The trace is that of ",
        ref("def_trace"),
        ", the sum of matrices on the left-hand side is that of ",
        ref("def_sum_over_binary_words"),
        " (",
        math(String.raw`m, n \to n`),
        "), and the sum of complex numbers on the right-hand side is that of ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        ". Then",
      ]),
      displayMath(String.raw`\mathrm{tr}\Bigl(\sum_{\epsilon \in \{0,1\}^{r}} B_\epsilon\Bigr) = \sum_{\epsilon \in \{0,1\}^{r}} \mathrm{tr}\bigl(B_\epsilon\bigr)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "As a preparation, for ",
        math(String.raw`A, B \in \mathrm{Mat}(n,\mathbb{C})`),
        " we obtain the following chain.",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}(A + B)
&= \mathrm{tr}\bigl(1_{\mathbb{C}}A + 1_{\mathbb{C}}B\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\ (m, n \to n)\ \text{applied to the two terms simultaneously, from the right-hand side to the left-hand side}\bigr)\\
&= 1_{\mathbb{C}}\,\mathrm{tr}(A) + 1_{\mathbb{C}}\,\mathrm{tr}(B)
&&\bigl(\because\ \blkref{trace_basic_properties}\ \text{(1)}\ (\alpha, \beta \to 1_{\mathbb{C}})\bigr)\\
&= \mathrm{tr}(A) + \mathrm{tr}(B)
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity. }\blkref{complex_numbers_form_a_field}\ \text{applied to the two terms simultaneously}\bigr)
\end{aligned}`),
      paragraph([
        "We prove the claim for all families of elements of ",
        math(String.raw`\mathrm{Mat}(n,\mathbb{C})`),
        " indexed by ",
        math(String.raw`\{0,1\}^{r}`),
        " by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\Bigl(\sum_{\epsilon \in \{0,1\}^{1}} B_\epsilon\Bigr)
&= \mathrm{tr}\bigl(B_{(1)} + B_{(0)}\bigr)
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (m, n \to n)\bigr)\\
&= \mathrm{tr}\bigl(B_{(1)}\bigr) + \mathrm{tr}\bigl(B_{(0)}\bigr)
&&\bigl(\because\ \text{the chain of the preparation}\ (A \to B_{(1)},\ B \to B_{(0)})\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{1}} \mathrm{tr}\bigl(B_\epsilon\bigr)
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ (z_\epsilon \to \mathrm{tr}(B_\epsilon))\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "Assume that the claim holds for all families for ",
        math(String.raw`r`),
        ". For a family ",
        math(String.raw`B_\epsilon`),
        " indexed by ",
        math(String.raw`\{0,1\}^{r+1}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\Bigl(\sum_{\epsilon \in \{0,1\}^{r+1}} B_\epsilon\Bigr)
&= \mathrm{tr}\Bigl(\sum_{\epsilon' \in \{0,1\}^{r}} \bigl(B_{(\epsilon',1)} + B_{(\epsilon',0)}\bigr)\Bigr)
&&\bigl(\because\ \blkref{def_sum_over_binary_words}\ (m, n \to n)\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \mathrm{tr}\bigl(B_{(\epsilon',1)} + B_{(\epsilon',0)}\bigr)
&&\bigl(\because\ \text{induction hypothesis}\ (B_{\epsilon'} \to B_{(\epsilon',1)} + B_{(\epsilon',0)})\bigr)\\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\mathrm{tr}\bigl(B_{(\epsilon',1)}\bigr) + \mathrm{tr}\bigl(B_{(\epsilon',0)}\bigr)\Bigr)
&&\bigl(\because\ \text{the chain of the preparation}\ (A \to B_{(\epsilon',1)},\ B \to B_{(\epsilon',0)})\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{r+1}} \mathrm{tr}\bigl(B_\epsilon\bigr)
&&\bigl(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ (z_\epsilon \to \mathrm{tr}(B_\epsilon))\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03: 原文（Typst）に対応ブロックは無い。trace_of_check_Vprime の Step 1 が tr(Σ_ε V̌'Q̌_ε) = Σ_ε tr(V̌'Q̌_ε) を「トレースの線型性」と名前だけで根拠にしていたので足した。trace_basic_properties (1) は二項の和についての主張なので、{0,1}^r の上の和へ帰納法で広げる。Lean は具体版 Ising2D.trace_binWordSum（ClaimTraceOfSumOverBinaryWords.lean）。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_trace_of_scalar_multiple",
    kind: "claim",
    title: { text: "Trace of a scalar multiple of a matrix" },
    labels: ["trace_of_scalar_multiple"],
    lean: ["Ising2D.trace_of_scalar_multiple", "Ising2D.trace_smul_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        ", and ",
        math(String.raw`\alpha \in \mathbb{C}`),
        ". The trace is that of ",
        ref("def_trace"),
        ", and the scalar multiple of a matrix is that of ",
        ref("def_matrix_scalar_multiple"),
        ". Then",
      ]),
      displayMath(String.raw`\mathrm{tr}(\alpha A) = \alpha\,\mathrm{tr}(A)`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}(\alpha A)
&= \mathrm{tr}(\alpha A + O)
&&\bigl(\because\ \blkref{matrix_plus_zero_matrix}\ (m, n \to n,\ X \to \alpha A)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \mathrm{tr}(\alpha A + 0_{\mathbb{C}}A)
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m, n \to n)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \alpha\,\mathrm{tr}(A) + 0_{\mathbb{C}}\,\mathrm{tr}(A)
&&\bigl(\because\ \blkref{trace_basic_properties}\ \text{(1)}\ (\beta \to 0_{\mathbb{C}},\ B \to A)\bigr)\\
&= \alpha\,\mathrm{tr}(A) + 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ (z \to \mathrm{tr}(A))\bigr)\\
&= \alpha\,\mathrm{tr}(A)
&&\bigl(\because\ 0_{\mathbb{C}}\ \text{is the additive identity. }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03: 原文（Typst）に対応ブロックは無い。trace_of_check_Vprime の Step 1 が tr(exp(ǧ(ε))Q̌_ε) = exp(ǧ(ε))tr(Q̌_ε) を根拠なしに使っていたので足した。trace_basic_properties (1) の β = 0_ℂ の場合として示す。Lean は具体版 Ising2D.trace_of_scalar_multiple（ClaimTraceOfSumOverBinaryWords.lean）。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_003_definition_matrix_image",
    kind: "definition",
    title: { text: "The image of a matrix" },
    labels: ["def_matrix_image"],
    lean: ["Ising2D.matImage"],
    statement: [
      paragraph([
        "The product of a matrix and a column vector is that of ", ref("mat_mult"), " (a column vector is a matrix with ", math(String.raw`n`), " rows and 1 column).",
      ]),
      paragraph([
        "For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`Q \in \mathrm{Mat}(n,\mathbb{C})`),
        ", we define the image of ",
        math(String.raw`Q`),
        " by",
      ]),
      displayMath(String.raw`\mathrm{im}\,Q := \{Qx \mid x \in \mathbb{C}^n\} \subseteq \mathbb{C}^n`),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 trace_of_idempotent の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_image_and_kernel_are_subspaces",
    kind: "claim",
    title: { text: "The image and kernel of a matrix are subspaces" },
    labels: ["image_and_kernel_are_subspaces"],
    lean: ["Ising2D.image_of_matrix_is_subspace", "Ising2D.kernel_of_matrix_is_subspace"],
    statement: [paragraph([
      "Let ", math(String.raw`n\in\mathbb Z_{\geq1}`), " and ", math(String.raw`Q\in\mathrm{Mat}(n,\mathbb C)`),
      ". The image ", math(String.raw`\mathrm{im}\,Q`), " of ", ref("def_matrix_image"),
      " and ", math(String.raw`\{x\in\mathbb C^n\mid Qx=0\}`),
      " are subspaces of ", math(String.raw`\mathbb C^n`), " in the sense of ", ref("def_subspace"), ".",
    ])],
    proof: [
      paragraph(["The zero vector lies in the image by taking ", math(String.raw`x=0`), " and using ", math(String.raw`Q0=0`), " (", ref("zero_matrix_is_right_zero_of_mat_mult"), "). For any ", math(String.raw`a\in\mathbb C`), " and ", math(String.raw`u=Qx`), ", ", math(String.raw`v=Qy`), ","]),
      displayMath(String.raw`\begin{aligned}
u+v&=Qx+Qy&& (\because\ u=Qx,\ v=Qy)\\
&=Q(x+y)&& (\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
a u&=a(Qx)&& (\because\ u=Qx)\\
&=Q(ax)&& (\because\ \blkref{scalar_multiple_factors_out_of_right_factor})
\end{aligned}`),
      paragraph(["so the image is closed under sums and scalar multiples. The kernel contains zero by ", ref("zero_matrix_is_right_zero_of_mat_mult"), ". If ", math(String.raw`Qx=Qy=0`), " then"]),
      displayMath(String.raw`\begin{aligned}
Q(x+y)&=Qx+Qy&& (\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&=0+0&& (\because\ Qx=Qy=0)\\
&=0&& (\because\ \blkref{matrix_plus_zero_matrix})\\
Q(ax)&=a(Qx)&& (\because\ \blkref{scalar_multiple_factors_out_of_right_factor})\\
&=a0&& (\because\ Qx=0)\\
&=0&& (\because\ \blkref{scalar_multiple_of_zero_matrix})
\end{aligned}`),
      paragraph(["so the kernel is closed under sums and scalar multiples as well. The three conditions of ", ref("def_subspace"), " follow."]),
    ],
    conversion: { status: "added", notes: ["像と核の基底を取る前に要る部分空間の三条件を示した。"] },
  },

  {
    id: "eigenvalues_of_V_003_claim_trace_of_idempotent",
    kind: "claim",
    origin: { path: SRC, ordinal: 5 },
    title: { text: "The trace of an idempotent matrix is the dimension of its image" },
    labels: ["trace_of_idempotent"],
    lean: ["Ising2D.trace_of_idempotent", "Ising2D.idempotentAdaptedBasis_length", "Ising2D.isCompl_range_ker_of_idempotent", "Ising2D.idempotent_sq_eq_mul_self", "Ising2D.idempotent_decomposition_apply", "Ising2D.idempotent_mulVec_of_eq_mulVec", "Ising2D.idempotent_mul_columns_eq", "Ising2D.idempotent_mul_self_of_sq", "Ising2D.idempotent_decomposition", "Ising2D.idempotent_sub_mem_ker", "Ising2D.idempotent_range_inter_ker_eq_zero", "Ising2D.idempotentAdaptedBasis_mem_range", "Ising2D.idempotentAdaptedBasis_mem_ker"],
    statement: [
      paragraph([
        "The trace is that of ", ref("def_trace"), ", the matrix product is that of ", ref("mat_mult"), ", the matrix power ",
        math(String.raw`Q^2`), " is that of ", ref("def_exp"), " (1), the sum of column vectors is that of ", ref("def_matrix_sum"),
        ", the difference is that of ", ref("def_matrix_difference"), ", and the zero vector ", math(String.raw`0`), " is that of ", ref("def_zero_matrix"),
        ".",
      ]),
      paragraph([
        "If ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`Q \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfies ",
        math(String.raw`Q^2 = Q`),
        ", then",
      ]),
      displayMath(String.raw`\mathbb{C}^n = \mathrm{im}\,Q \oplus \ker Q, \qquad
\mathrm{tr}(Q) = \dim_{\mathbb{C}} \mathrm{im}\,Q`),
      paragraph([
        "hold. Here ",
        math(String.raw`\mathrm{im}\,Q`),
        " is the image of ",
        math(String.raw`Q`),
        " from ",
        ref("def_matrix_image"),
        " and ",
        math(String.raw`\ker Q := \{x \in \mathbb{C}^n \mid Qx = 0\}`),
        ". The natural number ",
        math(String.raw`\dim_{\mathbb{C}} \mathrm{im}\,Q`),
        " on the right-hand side is the dimension from ", ref("def_dimension"), ", read as the element of ",
        math(String.raw`\mathbb{C}`),
        " obtained by adding that many copies of ",
        math(String.raw`1_{\mathbb{C}}`),
        " (",
        math(String.raw`1_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "; the sum of zero terms is ",
        math(String.raw`0_{\mathbb{C}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation (",
        math(String.raw`Q^2`),
        " equals the product ",
        math(String.raw`QQ`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
Q^2
&= Q^1 Q
&&(\because\ A^{m+1} := A^m A\ \text{with}\ m = 1\ \text{. }\blkref{def_exp}\ (1))\\
&= (Q^0 Q) Q
&&(\because\ A^{m+1} := A^m A\ \text{with}\ m = 0\ \text{. }\blkref{def_exp}\ (1))\\
&= (I Q) Q
&&(\because\ A^0 := I\ \text{. }\blkref{def_exp}\ (1))\\
&= Q Q
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`),
      paragraph([
        "Hence, from the assumption ",
        math(String.raw`Q^2 = Q`),
        ", we have ",
        math(String.raw`QQ = Q`),
        ".",
      ]),
      paragraph([
        "Step 1 (direct sum decomposition). Take an arbitrary ",
        math(String.raw`x \in \mathbb{C}^n`),
        ". For ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(Qx + (x - Qx)\bigr)_k
&= (Qx)_k + (x - Qx)_k
&&(\because\ \blkref{def_matrix_sum})\\
&= (Qx)_k + \bigl(x_k - (Qx)_k\bigr)
&&(\because\ \blkref{def_matrix_difference})\\
&= (Qx)_k + \bigl(x_k + (-(Qx)_k)\bigr)
&&(\because\ \blkref{def_complex_difference}\ (z \to x_k,\ w \to (Qx)_k))\\
&= (Qx)_k + \bigl((-(Qx)_k) + x_k\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of addition})\\
&= \bigl((Qx)_k + (-(Qx)_k)\bigr) + x_k
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition, from the right-hand side to the left-hand side})\\
&= 0_{\mathbb{C}} + x_k
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: additive inverse})\\
&= x_k
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z \to x_k))
\end{aligned}`),
      paragraph([
        "so, since equality of matrices is entrywise, ",
        math(String.raw`x = Qx + (x - Qx)`),
        ", and ",
        math(String.raw`Qx \in \mathrm{im}\,Q`),
        " (by the definition of ",
        math(String.raw`\mathrm{im}\,Q`),
        " in ",
        ref("def_matrix_image"),
        "). That ",
        math(String.raw`x - Qx \in \ker Q`),
        " follows from the following computation.",
      ]),
      displayMath(String.raw`\begin{aligned}
Q(x - Qx)
&= Qx - Q(Qx)
&&(\because\ \blkref{mat_mult_vector_difference})\\
&= Qx - (QQ)x
&&(\because\ \blkref{mat_mult_associative})\\
&= Qx - Qx
&&(\because\ \text{the preparation:}\ QQ = Q)\\
&= 0
&&(\because\ \blkref{matrix_difference_zero_iff_equal}\ \text{: the direction}\ \Leftarrow\ \text{with}\ A = B = Qx\ \text{})
\end{aligned}`),
      paragraph([
        "Hence ",
        math(String.raw`\mathbb{C}^n = \mathrm{im}\,Q + \ker Q`),
        ". Moreover, if ",
        math(String.raw`y \in \mathrm{im}\,Q \cap \ker Q`),
        ", we can take ",
        math(String.raw`x \in \mathbb{C}^n`),
        " with ",
        math(String.raw`y = Qx`),
        " (by the definition of ",
        math(String.raw`\mathrm{im}\,Q`),
        " in ",
        ref("def_matrix_image"),
        "), and",
      ]),
      displayMath(String.raw`\begin{aligned}
y
&= Qx
&&(\because\ x\ \text{: its choice})\\
&= (QQ)x
&&(\because\ \text{the preparation:}\ QQ = Q)\\
&= Q(Qx)
&&(\because\ \blkref{mat_mult_associative})\\
&= Qy
&&(\because\ Qx = y)\\
&= 0
&&(\because\ y \in \ker Q)
\end{aligned}`),
      paragraph([
        "Hence the intersection is ",
        math(String.raw`\{0\}`),
        ", and the sum is a direct sum.",
      ]),
      paragraph([
        "Step 2 (",
        math(String.raw`QP = PD`),
        " for the matrix ",
        math(String.raw`P`),
        " whose columns are basis vectors). Put ",
        math(String.raw`r := \dim_{\mathbb{C}}\mathrm{im}\,Q \in \mathbb{Z}_{\geq 0}`),
        ", and take a basis ",
        math(String.raw`v_1,\dots,v_r`),
        " of ",
        math(String.raw`\mathrm{im}\,Q`),
        " and put ", math(String.raw`s:=\dim_{\mathbb C}\ker Q`), ". Take a basis ",
        math(String.raw`v_{r+1},\dots,v_{r+s}`),
        " of ",
        math(String.raw`\ker Q`),
        " (the image and kernel are subspaces by ", ref("image_and_kernel_are_subspaces"), ", and bases exist by ", ref("def_dimension"), "; basis in the sense of ", ref("def_basis"), "; by the direct sum decomposition of Step 1, ",
        math(String.raw`v_1,\dots,v_{r+s}`),
        " is a basis of ",
        math(String.raw`\mathbb{C}^n`),
        " (", ref("bases_of_direct_sum_form_basis"), ")). The matrix units of ",
        math(String.raw`\mathbb C^n=\mathrm{Mat}(n,1,\mathbb C)`), " give a basis of ",
        math(String.raw`n`), " vectors by ", ref("matrix_units_form_basis"), ". By ",
        ref("bases_of_subspace_have_same_number_of_elements"), " the basis lengths agree, so ",
        math(String.raw`r+s=n`), ". We henceforth write ", math(String.raw`v_1,\dots,v_n`),
        ". We identify the basis index with the component index by this equality and read ",
        math(String.raw`P,P',D`), " as ", math(String.raw`n\times n`),
        " matrices below. Relabeling the indices does not change any component. For ",
        math(String.raw`j \in \{1,\dots,r\}`),
        ", we can take ",
        math(String.raw`x_j \in \mathbb{C}^n`),
        " with ",
        math(String.raw`v_j = Qx_j`),
        " (by the definition of ",
        math(String.raw`\mathrm{im}\,Q`),
        " in ",
        ref("def_matrix_image"),
        "), and",
      ]),
      displayMath(String.raw`\begin{aligned}
Qv_j
&= Q(Qx_j)
&&(\because\ v_j = Qx_j)\\
&= (QQ)x_j
&&(\because\ \blkref{mat_mult_associative})\\
&= Qx_j
&&(\because\ \text{the preparation:}\ QQ = Q)\\
&= v_j
&&(\because\ v_j = Qx_j)
\end{aligned}`),
      paragraph([
        "holds; for ",
        math(String.raw`j \in \{r+1,\dots,n\}`),
        ", ",
        math(String.raw`Qv_j = 0`),
        " (",
        math(String.raw`v_j \in \ker Q`),
        "). Put ",
        math(String.raw`P := \left[\,v_1\ \cdots\ v_n\,\right] \in \mathrm{Mat}(n,\mathbb{C})`),
        " (the matrix with these columns, as in ",
        ref("mat_columnwise"),
        "), and define ",
        math(String.raw`D \in \mathrm{Mat}(n,\mathbb{C})`),
        " by",
      ]),
      displayMath(String.raw`D_{kl} :=
\begin{cases}
  1_{\mathbb{C}} & (k = l \leq r) \\
  0_{\mathbb{C}} & (\text{otherwise})
\end{cases}
\qquad (k, l \in \{1,\dots,n\})`),
      paragraph([
        ". For ",
        math(String.raw`i, l \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(PD)_{il}
&= \sum_{k=1}^{n} P_{ik}\,D_{kl}
&&(\because\ \blkref{mat_mult})\\
&= P_{il}\,D_{ll} + \sum_{k \neq l} P_{ik}\,D_{kl}
&&(\because\ k = l\ \text{: separating this term; associativity and commutativity of addition. }\blkref{complex_numbers_form_a_field})\\
&= P_{il}\,D_{ll} + \sum_{k \neq l} P_{ik}\,0_{\mathbb{C}}
&&(\because\ k \neq l\ \text{implies, by the definition of}\ D\ \text{, that}\ D_{kl} = 0_{\mathbb{C}})\\
&= P_{il}\,D_{ll} + \sum_{k \neq l} 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero})\\
&= P_{il}\,D_{ll}
&&(\because\ 0_{\mathbb{C}}\ \text{is the additive identity. }\blkref{complex_numbers_form_a_field}\text{. }\blkref{finite_sum_of_complex_zeros})\\
&= (v_l)_i\,D_{ll}
&&(\because\ P\ \text{: its definition})\\
&= \begin{cases}
     (v_l)_i\,1_{\mathbb{C}} & (l \leq r) \\
     (v_l)_i\,0_{\mathbb{C}} & (l > r)
   \end{cases}
&&(\because\ D\ \text{: its definition})\\
&= \begin{cases}
     (v_l)_i & (l \leq r) \\
     0_{\mathbb{C}} & (l > r)
   \end{cases}
&&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity (}\blkref{complex_numbers_form_a_field}\text{), and}\ \blkref{complex_times_zero_is_zero})\\
&= (Qv_l)_i
&&(\because\ l \leq r\ \text{: the above}\ Qv_l = v_l\text{; }l > r\ \text{:}\ Qv_l = 0\ \text{and}\ \blkref{def_zero_matrix})\\
&= \bigl(\left[\,Qv_1\ \cdots\ Qv_n\,\right]\bigr)_{il}
&&(\because\ \blkref{mat_columnwise}\ \text{: the definition of the entries of a matrix with given columns})\\
&= (QP)_{il}
&&(\because\ \blkref{mat_columnwise})
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`QP = PD`),
        ".",
      ]),
      paragraph([
        "Step 3 (computing the trace). Since ",
        math(String.raw`v_1,\dots,v_n`),
        " is a basis of ",
        math(String.raw`\mathbb{C}^n`),
        ", we can take ",
        math(String.raw`P' \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfying ",
        math(String.raw`P'P = PP' = I`),
        " (", ref("matrix_of_basis_columns_has_inverse"), ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}(Q)
&= \mathrm{tr}\bigl(P'(QP)\bigr)
&&(\because\ \blkref{trace_basic_properties}\ (4)\ \text{with}\ P \to P',\ P' \to P,\ A \to Q\ \text{; }PP' = I)\\
&= \mathrm{tr}\bigl(P'(PD)\bigr)
&&(\because\ \text{Step 2:}\ QP = PD)\\
&= \mathrm{tr}\bigl((P'P)D\bigr)
&&(\because\ \blkref{mat_mult_associative})\\
&= \mathrm{tr}(ID)
&&(\because\ P'P = I)\\
&= \mathrm{tr}(D)
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= \sum_{k=1}^{n} D_{kk}
&&(\because\ \blkref{def_trace})\\
&= \sum_{k=1}^{r} 1_{\mathbb{C}} + \sum_{k=r+1}^{n} 0_{\mathbb{C}}
&&(\because\ D\ \text{: its definition})\\
&= \sum_{k=1}^{r} 1_{\mathbb{C}}
&&(\because\ 0_{\mathbb{C}}\ \text{is the additive identity. }\blkref{complex_numbers_form_a_field}\text{. }\blkref{finite_sum_of_complex_zeros})\\
&= \dim_{\mathbb{C}} \mathrm{im}\,Q
&&(\because\ r\ \text{: its definition, and the reading of the right-hand side of the claim})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-08-17 の式変形統一で、Step 1 の二つの計算（x−Qx∈ker Q、交わりが零）、Step 2 の Qv_j=v_j、Step 3 のトレースの計算を、一続きの等号と行末の根拠へ揃えた。内容は変えていない。",
        "2026-09-02: Step 3 の鎖の直後に置いていた参照一覧を削り、相似変換でトレースが不変であることを使う行末の blkref へ移した。内容・式変形・根拠・参照は不変である。",
        "2026-11-01: SageMath の検算（sagemath/check/trace_of_idempotent/）を付けるときに直した。Q^2 = QQ を def_exp (1) の冪から導く準備を足し、Step 1 の分配則・結合則・零の行を mat_mult_vector_difference・mat_mult_associative・matrix_difference_zero_iff_equal で引き、x = Qx + (x − Qx) を成分の鎖にした。Step 2・3 は未定義の「表現行列」「基底変換行列」をやめ、基底を列に並べた P と対角の D を定めて QP = PD を成分の鎖で示し、tr(Q) を trace_basic_properties (4) から tr(D) へ運ぶ鎖にした。主張の右辺の自然数を ℂ の元として読む読み方を書いた。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: Step 1 の (Qx + (x − Qx))_k の鎖の (Qx)_k + (x_k − (Qx)_k) = x_k を、complex_numbers_form_a_field の加法の結合律・交換律・加法逆元・零元を束ねた 1 行で当てていた（左から足す 0_C は体の公理に無い）。def_complex_difference・和の可換律・和の結合律（右辺から左辺へ）・加法逆元・complex_zero_plus_is_original を 1 行に 1 つずつ当てる 5 行に割った（鎖は 3 行から 7 行）。式の両端と主張は不変。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_definition_conjugate_bilinear_value",
    kind: "definition",
    title: { tex: String.raw`\text{The number built from column vectors and a matrix: } x^*Ay` },
    labels: ["def_conjugate_bilinear_value"],
    lean: ["Ising2D.conjugateBilinearValue"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`x = (x_1,\dots,x_n),\ y = (y_1,\dots,y_n) \in \mathbb{C}^n`),
        ", and ",
        math(String.raw`A = (A_{kl}) \in \mathrm{Mat}(n,\mathbb{C})`),
        ", define",
      ]),
      displayMath(String.raw`x^*Ay := \sum_{k=1}^{n}\sum_{l=1}^{n} \overline{x_k}\,A_{kl}\,y_l \in \mathbb{C}`),
      paragraph([
        ". Here ",
        math(String.raw`\overline{\phantom{z}}`),
        " is the complex conjugate of ",
        ref("def_complex_conjugate"),
        ", the product and the sum are the product of ",
        ref("definition_of_cc"),
        " and the finite sum of ",
        ref("def_finite_sum_of_complex_numbers"),
        ", and ",
        math(String.raw`\overline{x_k}\,A_{kl}\,y_l := \bigl(\overline{x_k}\,A_{kl}\bigr)\,y_l`),
        ". ",
        math(String.raw`x^*Ay`),
        " is a single symbol defined by this formula, and is not read as a combination of the conjugate transpose of a column vector and matrix products.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。def_hermitian_positive_definite は x^*Ax を「x を n×1 行列とみなし、1×1 行列を ℂ と同一視する」ことで定めていた。同一視をしない規律に合わせ、同じ値を成分の和で定める記号として切り出した。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_011_definition_hermitian_positive_definite",
    kind: "definition",
    origin: { path: SRC, ordinal: 13 },
    title: { text: "Conjugate transpose, Hermitian matrices, positive definite matrices" },
    labels: ["def_hermitian_positive_definite"],
    lean: ["Ising2D.matrix_fin_conjTranspose_apply", "Ising2D.matrix_conf_conjTranspose_apply", "Ising2D.matrix_fin_isHermitian_iff", "Ising2D.matrix_conf_isHermitian_iff", "Ising2D.IsPositiveDefiniteTensorPow", "Ising2D.isPositiveDefiniteTensorPow_iff_by_kronecker_numbering"],
    statement: [
      paragraph(["The matrix product is that of ", ref("mat_mult"), ", and the inclusion of the real numbers into the complex numbers is that of ", ref("inclusion_rr_to_cc"), "."]),
      paragraph([
        "For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A = (A_{kl}) \in \mathrm{Mat}(n,\mathbb{C})`),
        ", define the conjugate transpose by",
      ]),
      displayMath(String.raw`(A^*)_{kl} := \overline{A_{lk}}`),
      paragraph([
        "(",
        math(String.raw`\overline{\phantom{z}}`),
        " is the complex conjugate of ",
        ref("def_complex_conjugate"),
        "). For ",
        math(String.raw`x \in \mathbb{C}^n`),
        ", ",
        math(String.raw`x^* A x \in \mathbb{C}`),
        " is the value of ",
        ref("def_conjugate_bilinear_value"),
        " with ",
        math(String.raw`y = x`),
        ". For ",
        math(String.raw`z \in \mathbb{C}`),
        ", \"",
        math(String.raw`z \in \mathbb{R}_{>0}`),
        "\" is shorthand for the existence of ",
        math(String.raw`r \in \mathbb{R}_{>0}`),
        " satisfying ",
        math(String.raw`z = r_{\mathbb{C}}`),
        " (the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "). The ",
        math(String.raw`0`),
        " of ",
        math(String.raw`\mathbb{C}^n`),
        " is the zero vector of ",
        ref("def_zero_matrix"),
        ".",
      ]),
      paragraph([
        "When ",
        math(String.raw`A`),
        " satisfies ",
        math(String.raw`A^* = A`),
        ", ",
        math(String.raw`A`),
        " is said to be **Hermitian**. When a Hermitian ",
        math(String.raw`A`),
        " further satisfies",
      ]),
      displayMath(
        String.raw`\forall x \in \mathbb{C}^n \setminus \{0\} : \quad x^* A x \in \mathbb{R}_{>0}`,
      ),
      paragraph([
        ", ",
        math(String.raw`A`),
        " is said to be **positive definite**.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 最後の段落「成分がすべて実数で A^⊤ = A な行列は \\overline{A_{lk}} = A_{lk} = A_{kl} よりエルミートである。以下ではこれを実対称と呼ぶ」は、定義の中で主張を述べていた（1 ブロック 1 主張）。呼び名を定義 def_real_symmetric_complex_matrix へ、エルミートであることを主張 real_symmetric_matrix_is_hermitian へ切り出し、この段落を外した。共役転置・エルミート・正定値の定義は変えていない。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_conjugate_transpose_of_identity_matrix_of_order_two",
    kind: "claim",
    title: { text: "Conjugate transpose of the identity matrix of order 2" },
    labels: ["conjugate_transpose_of_identity_matrix_of_order_two"],
    lean: ["Ising2D.identity_matrix_two_conjTranspose"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        " with ",
        math(String.raw`n = 2`),
        "). The conjugate transpose is that of ",
        ref("def_hermitian_positive_definite"),
        ". Then",
      ]),
      displayMath(String.raw`I^* = I`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
I^*
&= \begin{pmatrix}\overline{I_{11}}&\overline{I_{21}}\\\overline{I_{12}}&\overline{I_{22}}\end{pmatrix}
&&(\because \blkref{def_hermitian_positive_definite} \text{ with } n=2) \\
&= \begin{pmatrix}\overline{\delta_{11}}&\overline{\delta_{21}}\\\overline{\delta_{12}}&\overline{\delta_{22}}\end{pmatrix}
&&(\because \blkref{def_identity_matrix} \text{ with } n=2) \\
&= \begin{pmatrix}\overline{1_{\mathbb{C}}}&\overline{0_{\mathbb{C}}}\\\overline{0_{\mathbb{C}}}&\overline{1_{\mathbb{C}}}\end{pmatrix}
&&(\because \blkref{def_kronecker_delta}) \\
&= \begin{pmatrix}1_{\mathbb{C}}&0_{\mathbb{C}}\\0_{\mathbb{C}}&1_{\mathbb{C}}\end{pmatrix}
&&(\because \blkref{complex_conjugate_of_real_inclusion} \text{ with } r = 1, 0 \text{ applied to the 4 entries simultaneously}) \\
&= \begin{pmatrix}\delta_{11}&\delta_{12}\\\delta_{21}&\delta_{22}\end{pmatrix}
&&(\because \blkref{def_kronecker_delta}) \\
&= I
&&(\because \blkref{def_identity_matrix} \text{ with } n=2)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-10（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。check_number_operator_is_hermitian の (1) の証明が「def_identity_matrix の成分 δ_{kl} は実数で δ_{lk} = δ_{kl}」と文で述べていたので、transpose_of_identity_matrix_of_order_two と同じ成分の鎖で示す主張として足した。",
        "数値検証: sagemath/check/conjugate_transpose_of_identity_matrix_of_order_two/。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_conjugate_transpose_of_pauli_x",
    kind: "claim",
    title: { tex: String.raw`\sigma^x \text{: conjugate transpose}` },
    labels: ["conjugate_transpose_of_pauli_x"],
    lean: ["Ising2D.pauliX_conjTranspose"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sigma^x \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        ", with respect to the conjugate transpose of ",
        ref("def_hermitian_positive_definite"),
        ",",
      ]),
      displayMath(String.raw`(\sigma^x)^* = \sigma^x`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
(\sigma^x)^*
&= \begin{pmatrix}\overline{(\sigma^x)_{11}}&\overline{(\sigma^x)_{21}}\\\overline{(\sigma^x)_{12}}&\overline{(\sigma^x)_{22}}\end{pmatrix}
&&(\because \blkref{def_hermitian_positive_definite} \text{ with } n=2) \\
&= \begin{pmatrix}\overline{0_{\mathbb{C}}}&\overline{1_{\mathbb{C}}}\\\overline{1_{\mathbb{C}}}&\overline{0_{\mathbb{C}}}\end{pmatrix}
&&(\because \blkref{def_pauli_matrices} \text{: the entries of } \sigma^x \text{}) \\
&= \begin{pmatrix}0_{\mathbb{C}}&1_{\mathbb{C}}\\1_{\mathbb{C}}&0_{\mathbb{C}}\end{pmatrix}
&&(\because \blkref{complex_conjugate_of_real_inclusion} \text{ with } r = 0, 1 \text{ applied to the 4 entries simultaneously}) \\
&= \sigma^x
&&(\because \blkref{def_pauli_matrices} \text{: } \sigma^x)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-10（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。check_number_operator_is_hermitian の (1) の証明が「pauli_matrix_products の Pauli 行列の成分より (σ^x)^* = σ^x」と文で述べていたので、transpose_of_pauli_x と同じ成分の鎖で示す主張として足した。",
        "数値検証: sagemath/check/conjugate_transpose_of_pauli_x/。",
        "2026-11-13: σ^x の主張の出典と、鎖の成分の段・最後の段の根拠を、Pauli 行列の積の主張 pauli_matrix_products から、そこから分けた定義 def_pauli_matrices に替えた。式は不変。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_conjugate_transpose_of_pauli_z",
    kind: "claim",
    title: { tex: String.raw`\sigma^z \text{: conjugate transpose}` },
    labels: ["conjugate_transpose_of_pauli_z"],
    lean: ["Ising2D.pauliZ_conjTranspose"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sigma^z \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        ", with respect to the conjugate transpose of ",
        ref("def_hermitian_positive_definite"),
        ",",
      ]),
      displayMath(String.raw`(\sigma^z)^* = \sigma^z`),
      paragraph([
        "holds. The entry ",
        math(String.raw`-1`),
        " of ",
        math(String.raw`\sigma^z`),
        " is ",
        math(String.raw`(-1)_{\mathbb{C}}`),
        " (the shorthand from ",
        ref("inclusion_rr_to_cc"),
        " with ",
        math(String.raw`r = -1`),
        ").",
      ]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
(\sigma^z)^*
&= \begin{pmatrix}\overline{(\sigma^z)_{11}}&\overline{(\sigma^z)_{21}}\\\overline{(\sigma^z)_{12}}&\overline{(\sigma^z)_{22}}\end{pmatrix}
&&(\because \blkref{def_hermitian_positive_definite} \text{ with } n=2) \\
&= \begin{pmatrix}\overline{1_{\mathbb{C}}}&\overline{0_{\mathbb{C}}}\\\overline{0_{\mathbb{C}}}&\overline{(-1)_{\mathbb{C}}}\end{pmatrix}
&&(\because \blkref{def_pauli_matrices} \text{: the entries of } \sigma^z \text{}) \\
&= \begin{pmatrix}1_{\mathbb{C}}&0_{\mathbb{C}}\\0_{\mathbb{C}}&(-1)_{\mathbb{C}}\end{pmatrix}
&&(\because \blkref{complex_conjugate_of_real_inclusion} \text{ with } r = 1, 0, -1 \text{ applied to the 4 entries simultaneously}) \\
&= \sigma^z
&&(\because \blkref{def_pauli_matrices} \text{: } \sigma^z)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-10（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。check_number_operator_is_hermitian の (1) の証明が「pauli_matrix_products の Pauli 行列の成分より (σ^z)^* = σ^z」と文で述べていたので、transpose_of_pauli_z と同じ成分の鎖で示す主張として足した。",
        "数値検証: sagemath/check/conjugate_transpose_of_pauli_z/。",
        "2026-11-13: σ^z の主張の出典と、鎖の成分の段・最後の段の根拠を、Pauli 行列の積の主張 pauli_matrix_products から、そこから分けた定義 def_pauli_matrices に替えた。式は不変。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_conjugate_transpose_of_pauli_y",
    kind: "claim",
    title: { tex: String.raw`\sigma^y \text{: conjugate transpose}` },
    labels: ["conjugate_transpose_of_pauli_y"],
    lean: ["Ising2D.pauliY_conjTranspose", "Ising2D.star_neg_I_eq_I"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\sigma^y \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_pauli_matrices"),
        ", with respect to the conjugate transpose of ",
        ref("def_hermitian_positive_definite"),
        ",",
      ]),
      displayMath(String.raw`(\sigma^y)^* = \sigma^y`),
      paragraph([
        "holds. ",
        math(String.raw`i`),
        " is the imaginary unit of ",
        ref("def_imaginary_unit"),
        ", and ",
        math(String.raw`-i`),
        " is the notation of ",
        ref("multiply_by_minus_one"),
        ".",
      ]),
    ],
    proof: [
      paragraph(["As a preparation, we compute ", math(String.raw`\bar i`), " and ", math(String.raw`\overline{-i}`), "."]),
      displayMath(String.raw`\begin{aligned}
\bar i
&= \overline{(0,1)}
&&(\because\ \blkref{def_imaginary_unit})\\
&= (0,-1)
&&(\because\ \blkref{def_complex_conjugate})\\
&= \bigl(0,\ (-1)\cdot 1\bigr)
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ x\cdot 1 = x\ (x \to -1)\ \text{ (}\blkref{set_and_algebra_notation}\text{), from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(0,\ (-1)\cdot 1 + 0\bigr)
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to (-1)\cdot 1)\ \text{ (}\blkref{set_and_algebra_notation}\text{), from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(0 - 0,\ (-1)\cdot 1 + 0\bigr)
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl((-1)\cdot 0 - 0,\ (-1)\cdot 1 + 0\cdot 0\bigr)
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ \text{applied at 2 places}\ (x \to -1,\ x \to 0)\ \text{, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl((-1)\cdot 0 - 0\cdot 1,\ (-1)\cdot 1 + 0\cdot 0\bigr)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 1)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (-1,0)(0,1)
&&(\because\ \blkref{definition_of_cc}\ \text{ (the product)})\\
&= (-1_{\mathbb{C}})(0,1)
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{:}\ (-1)_{\mathbb{C}} = (-1,0))\\
&= (-1_{\mathbb{C}})\,i
&&(\because\ \blkref{def_imaginary_unit})\\
&= -i
&&(\because\ \blkref{multiply_by_minus_one})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\overline{-i}
&= \overline{(-1_{\mathbb{C}})\,i}
&&(\because\ \blkref{multiply_by_minus_one})\\
&= \overline{(-1_{\mathbb{C}})(0,1)}
&&(\because\ \blkref{def_imaginary_unit})\\
&= \overline{(-1,0)(0,1)}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{:}\ (-1)_{\mathbb{C}} = (-1,0))\\
&= \overline{\bigl((-1)\cdot 0 - 0\cdot 1,\ (-1)\cdot 1 + 0\cdot 0\bigr)}
&&(\because\ \blkref{definition_of_cc}\ \text{ (the product)})\\
&= \overline{\bigl((-1)\cdot 0 - 0,\ (-1)\cdot 1 + 0\cdot 0\bigr)}
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 1)\bigr)\\
&= \overline{\bigl(0 - 0,\ (-1)\cdot 1 + 0\bigr)}
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ \text{applied at 2 places}\ (x \to -1,\ x \to 0)\bigr)\\
&= \overline{\bigl(0,\ (-1)\cdot 1 + 0\bigr)}
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)\\
&= \overline{\bigl(0,\ (-1)\cdot 1\bigr)}
&&\bigl(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{,}\ x + 0 = x\ (x \to (-1)\cdot 1)\ \text{ (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \overline{(0,-1)}
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ x\cdot 1 = x\ (x \to -1)\ \text{ (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (0,-(-1))
&&(\because\ \blkref{def_complex_conjugate})\\
&= (0,1)
&&\bigl(\because\ \blkref{real_double_negation}\ (a \to 1)\bigr)\\
&= i
&&(\because\ \blkref{def_imaginary_unit})
\end{aligned}`),
      displayMath(
        String.raw`\begin{aligned}
(\sigma^y)^*
&= \begin{pmatrix}\overline{(\sigma^y)_{11}}&\overline{(\sigma^y)_{21}}\\\overline{(\sigma^y)_{12}}&\overline{(\sigma^y)_{22}}\end{pmatrix}
&&(\because \blkref{def_hermitian_positive_definite} \text{ with } n=2) \\
&= \begin{pmatrix}\overline{0_{\mathbb{C}}}&\bar i\\\overline{-i}&\overline{0_{\mathbb{C}}}\end{pmatrix}
&&(\because \blkref{def_pauli_matrices} \text{: the entries of } \sigma^y \text{}) \\
&= \begin{pmatrix}0_{\mathbb{C}}&\bar i\\\overline{-i}&0_{\mathbb{C}}\end{pmatrix}
&&(\because \blkref{complex_conjugate_of_real_inclusion} \text{ with } r = 0 \text{ applied to the 2 entries simultaneously}) \\
&= \begin{pmatrix}0_{\mathbb{C}}&-i\\\overline{-i}&0_{\mathbb{C}}\end{pmatrix}
&&(\because \text{the preparation: } \bar i = -i) \\
&= \begin{pmatrix}0_{\mathbb{C}}&-i\\i&0_{\mathbb{C}}\end{pmatrix}
&&(\because \text{the preparation: } \overline{-i} = i) \\
&= \sigma^y
&&(\because \blkref{def_pauli_matrices} \text{: } \sigma^y)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-10（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。check_number_operator_is_hermitian の (1) の証明が「σ^y は転置で (1,2) 成分 -i と (2,1) 成分 i が入れ替わり、複素共役でさらに符号が戻る」と文で述べていたので、transpose_of_pauli_y と同じ成分の鎖で示す主張として足した。準備の \\bar i = -i の 6 行は relation_of_gamma_2_theta_tilde の「第二に」の鎖と同じである。",
        "数値検証: sagemath/check/conjugate_transpose_of_pauli_y/。",
        "2026-11-10（Lean の通しの証明のゴールラインの確認）: 虚数単位 i = (0,1) の根拠を、後ろの章の antiperiodic_exp_sum の前置きから、計算公式の章に足した定義 def_imaginary_unit への参照に替えた。計算と主張は不変。",
        "2026-11-13: σ^y の主張の出典と、鎖の成分の段・最後の段の根拠を、Pauli 行列の積の主張 pauli_matrix_products から、そこから分けた定義 def_pauli_matrices に替えた。式は不変。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 準備の 2 本の鎖で、definition_of_cc の積の 1 行が (−1)·0 = 0・0·1 = 0・0·0 = 0・0 − 0 = 0・(−1)·1 + 0 = (−1)·1・(−1)·1 = −1 を黙って含めていたので、積の行を成分の式で止め、real_times_zero_is_zero（2 箇所へ、x → −1, 0）・real_zero_times_is_zero（x → 1）・real_minus_zero_is_self（a → 0）・ℝ の加法の単位元・ℝ の乗法の単位元の 1 行 1 事実に割った（\\bar i の鎖は 6 行から 11 行、\\overline{-i} の鎖は 7 行から 12 行）。\\bar i の鎖は relation_of_gamma_2_theta_tilde の「第二に」と同じ形に揃えた。両端と主張は不変。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 準備の \\overline{-i} の鎖の 11 行目の根拠「ℝ で −(−1) = 1」（名前だけ）を、計算公式の章の主張 real_double_negation（a → 1）の参照に替えた。式と主張は不変。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: ℝ の加法の単位元を set_and_algebra_notation で引く 2 行に、使った形と代入が書かれていなかったので、000_calculation_formulae_20_29.ts の同じ行と同じ「0 は ℝ の加法の単位元 形 (代入)（参照）」の並びにした: \\bar i の鎖の (−1)·1 = (−1)·1 + 0（x + 0 = x の x → (−1)·1 を右辺から左辺へ）と、\\overline{-i} の鎖の (−1)·1 + 0 = (−1)·1（x + 0 = x の x → (−1)·1）。式・鎖の両端・段数は不変。Lean の具体版 Ising2D.star_neg_I_eq_I は証明が不変で、8・9 段のコメントだけを本文の形に揃えた。conj_I_eq_neg_I は不変。SageMath の検算 check_unit_rows_cite_set_and_algebra_notation.sage を足した。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_definition_real_symmetric_complex_matrix",
    kind: "definition",
    title: { text: "Real symmetric complex matrices" },
    labels: ["def_real_symmetric_complex_matrix"],
    lean: ["Ising2D.MatrixIsRealSymmetric"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " (the notation of ",
        ref("mat_mult"),
        "). When all entries of ",
        math(String.raw`A`),
        " are real (",
        ref("def_matrix_with_real_entries"),
        ") and ",
        math(String.raw`A^{\top} = A`),
        " (the transpose is that of ",
        ref("def_matrix_transpose"),
        "), ",
        math(String.raw`A`),
        " is said to be **real symmetric**.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_hermitian_positive_definite の最後の段落が「以下ではこれを実対称と呼ぶ」と呼び名を定め、同じ段落でエルミートであることを主張していたので、呼び名をこのブロックへ切り出した。def_real_symmetric_matrix（011_max_eigenvalue.ts）は Mat(n,ℝ) の元が対称であること（P_{kl} = P_{lk}）を定め、こちらは Mat(n,ℂ) の元について成分が inclusion_rr_to_cc の像に入ることと転置で不変なことを定める。台集合が違う別の定義であり、互いに引かない。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_real_symmetric_matrix_is_hermitian",
    kind: "claim",
    title: { text: "A real symmetric complex matrix is Hermitian" },
    labels: ["real_symmetric_matrix_is_hermitian"],
    lean: ["Ising2D.real_symmetric_isHermitian", "Ising2D.real_symmetric_isHermitian_tensorPow"],
    statement: [
      paragraph([
        "If ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " is real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        "), then ",
        math(String.raw`A^* = A`),
        "; that is, ",
        math(String.raw`A`),
        " is Hermitian in the sense of ",
        ref("def_hermitian_positive_definite"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(n,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ". Since all entries of ",
        math(String.raw`A`),
        " are real (",
        ref("def_real_symmetric_complex_matrix"),
        "), by ",
        ref("def_matrix_with_real_entries"),
        " (",
        math(String.raw`m, n \to n,\ B \to A,\ p \to l,\ q \to k`),
        ") we can take ",
        math(String.raw`r \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`A_{lk} = r_{\mathbb{C}}`),
        " (",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(A^*\right)_{kl}
&= \overline{A_{lk}}
&&\bigl(\because\ \blkref{def_hermitian_positive_definite}\ \text{: the conjugate transpose}\bigr)\\
&= \overline{r_{\mathbb{C}}}
&&\bigl(\because\ r\ \text{: its choice,}\ A_{lk} = r_{\mathbb{C}}\bigr)\\
&= r_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_conjugate_of_real_inclusion}\bigr)\\
&= A_{lk}
&&\bigl(\because\ r\ \text{: its choice,}\ A_{lk} = r_{\mathbb{C}}\bigr)\\
&= \left(A^{\top}\right)_{kl}
&&\bigl(\because\ \blkref{def_matrix_transpose}\ (m, n \to n,\ B \to A,\ p \to k,\ q \to l)\bigr)\\
&= A_{kl}
&&\bigl(\because\ A^{\top} = A\text{. }\blkref{def_real_symmetric_complex_matrix}\bigr)
\end{aligned}`),
      paragraph([
        "Hence all entries agree, and we obtain ",
        math(String.raw`A^* = A`),
        ". This is exactly the condition for being Hermitian in ",
        ref("def_hermitian_positive_definite"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_hermitian_positive_definite の最後の段落が定義の中で「\\overline{A_{lk}} = A_{lk} = A_{kl} よりエルミートである」と主張し、iH_is_real_symmetric の Step 3・V_plus_is_positive_definite の Step 2・W_is_real_symmetric_positive_definite の Step 2 がそれを「最後の注意」として引いていたので、主張のブロックに切り出した。段落の 2 つの等号（成分が実数なので共役で変わらない、転置で不変）を、共役転置の定義・r の取り方・complex_conjugate_of_real_inclusion・def_matrix_transpose・A^⊤ = A の 1 行 1 根拠に割った。",
      ],
    },
  },
  {
    id: "eigenvalues_of_V_claim_hermitian_and_transpose_invariant_matrix_is_real_symmetric",
    kind: "claim",
    title: { text: "A Hermitian complex matrix invariant under transposition is real symmetric" },
    labels: ["hermitian_and_transpose_invariant_matrix_is_real_symmetric"],
    lean: ["Ising2D.hermitian_and_transpose_invariant_matrix_is_real_symmetric", "Ising2D.exists_real_of_star_eq", "Ising2D.hermitian_and_transpose_invariant_matrix_is_real_symmetric_tensorPow"],
    statement: [
      paragraph([
        "If ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " (the notation of ",
        ref("mat_mult"),
        ") satisfies ",
        math(String.raw`A^* = A`),
        " (the conjugate transpose is that of ",
        ref("def_hermitian_positive_definite"),
        ") and ",
        math(String.raw`A^{\top} = A`),
        " (the transpose is that of ",
        ref("def_matrix_transpose"),
        "), then ",
        math(String.raw`A`),
        " is real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Since ",
        math(String.raw`A^{\top} = A`),
        " is among the assumptions, it suffices to show that all entries of ",
        math(String.raw`A`),
        " are real (",
        ref("def_matrix_with_real_entries"),
        "). Take ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ". By ",
        ref("definition_of_cc"),
        ", we can take ",
        math(String.raw`a, b \in \mathbb{R}`),
        " satisfying ",
        math(String.raw`A_{kl} = (a, b)`),
        ".",
      ]),
      paragraph([
        "In the proof, ",
        math(String.raw`-b`),
        " is the additive inverse of ",
        ref("def_real_difference"),
        " (",
        math(String.raw`z \to b`),
        "), ",
        math(String.raw`2 \in \mathbb{R}`),
        " is ",
        math(String.raw`1 + 1`),
        " of ",
        ref("def_real_two"),
        ", ",
        math(String.raw`2^{-1} \in \mathbb{R}`),
        " is the multiplicative inverse of ",
        math(String.raw`2`),
        " in ",
        math(String.raw`\mathbb{R}`),
        " (the ordered field ",
        math(String.raw`\mathbb{R}`),
        " of ",
        ref("set_and_algebra_notation"),
        "; ",
        math(String.raw`2 \neq 0`),
        " is ",
        ref("real_two_is_nonzero"),
        "), and the sum, the product, ",
        math(String.raw`0`),
        ", and ",
        math(String.raw`1`),
        " are those of the ordered field ",
        math(String.raw`\mathbb{R}`),
        " of ",
        ref("set_and_algebra_notation"),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(a, -b)
&= \overline{(a, b)}
&&\bigl(\because\ \blkref{def_complex_conjugate}\ (x \to a,\ y \to b)\bigr)\\
&= \overline{A_{kl}}
&&\bigl(\because\ a, b\ \text{: their choice,}\ A_{kl} = (a, b)\bigr)\\
&= \left(A^*\right)_{lk}
&&\bigl(\because\ \blkref{def_hermitian_positive_definite}\ \text{: the conjugate transpose}\ (k \to l,\ l \to k)\bigr)\\
&= A_{lk}
&&\bigl(\because\ A^* = A\bigr)\\
&= \left(A^{\top}\right)_{kl}
&&\bigl(\because\ \blkref{def_matrix_transpose}\ (m, n \to n,\ B \to A,\ p \to k,\ q \to l)\bigr)\\
&= A_{kl}
&&\bigl(\because\ A^{\top} = A\bigr)\\
&= (a, b)
&&\bigl(\because\ a, b\ \text{: their choice,}\ A_{kl} = (a, b)\bigr)
\end{aligned}`),
      paragraph([
        "Two elements of ",
        math(String.raw`\mathbf{C} = \mathbf{R}^2`),
        " (",
        ref("definition_of_cc"),
        ") are equal exactly when their first entries are equal and their second entries are equal, so from the second entries we get ",
        math(String.raw`-b = b`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
b
&= 1 \cdot b
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1 \cdot a = a\ (a \to b)\ \text{ (}\blkref{set_and_algebra_notation}\text{), from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(2^{-1} \cdot 2\bigr) \cdot b
&&\bigl(\because\ 2\ \text{: its multiplicative inverse,}\ a^{-1} \cdot a = 1\ (a \to 2\text{; }2 \neq 0\ \text{is}\ \blkref{real_two_is_nonzero})\ \text{ (}\blkref{set_and_algebra_notation}\text{), from the right-hand side to the left-hand side}\bigr)\\
&= 2^{-1} \cdot (2 \cdot b)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 2^{-1} \cdot \bigl((1 + 1) \cdot b\bigr)
&&\bigl(\because\ \blkref{def_real_two}\bigr)\\
&= 2^{-1} \cdot (1 \cdot b + 1 \cdot b)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity}\ (x + y)c = xc + yc\ (x, y \to 1,\ c \to b)\ \text{ (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 2^{-1} \cdot (b + b)
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1 \cdot a = a\ (a \to b)\ \text{ (}\blkref{set_and_algebra_notation}\text{), applied at 2 places simultaneously}\bigr)\\
&= 2^{-1} \cdot \bigl((-b) + b\bigr)
&&\bigl(\because\ -b = b\ \text{from the right-hand side to the left-hand side, in the first term of the sum}\bigr)\\
&= 2^{-1} \cdot \bigl(b + (-b)\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of addition (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 2^{-1} \cdot 0
&&\bigl(\because\ \blkref{def_real_difference}\ \text{: the additive inverse}\ z + (-z) = 0\ (z \to b)\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to 2^{-1})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
A_{kl}
&= (a, b)
&&\bigl(\because\ a, b\ \text{: their choice}\bigr)\\
&= (a, 0)
&&\bigl(\because\ b = 0\bigr)\\
&= a_{\mathbb{C}}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\bigr)
\end{aligned}`),
      paragraph([
        "Hence the condition of ",
        ref("def_matrix_with_real_entries"),
        " (",
        math(String.raw`m, n \to n,\ B \to A,\ p \to k,\ q \to l,\ r \to a`),
        ") holds for all ",
        math(String.raw`k, l`),
        ", and all entries of ",
        math(String.raw`A`),
        " are real. Together with ",
        math(String.raw`A^{\top} = A`),
        ", this is exactly the condition of ",
        ref("def_real_symmetric_complex_matrix"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。W_is_real_symmetric_positive_definite の Step 2 が「実対称行列の冪は実対称で、def_exp の級数の部分和は実対称、star_preserves_norm_and_limits (3) と同じ議論（転置もノルムを保つ）から極限も実対称」と名前だけで述べていた。そのうちエルミート性は exp_of_hermitian_is_hermitian、転置で不変であることは exp_of_symmetric_is_symmetric が運ぶので、二つから成分が実数であることへ戻す段を real_symmetric_matrix_is_hermitian の逆向きの主張として足した。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: b = 0 の鎖の最後の行 ½·0 = 0 の根拠「ℝ の四則」を real_times_zero_is_zero（x → ½）の参照に替えた。式は不変。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: b = 0 の鎖の 1 行目 b = ½(b + b)（根拠「ℝ の四則」）と 3 行目 (−b) + b = 0（名前だけ）を 1 行 1 事実に割った。½ を 2 の ℝ の乗法の逆元 2^{-1} と書き、1 行目を乗法の単位元・逆元 2^{-1}·2 = 1（2 ≠ 0 は real_two_is_nonzero）・乗法の結合則・def_real_two・分配則・乗法の単位元の 6 行に、3 行目を加法の可換則と def_real_difference の加法の逆元の 2 行にした。鎖の両端（b と 0）と主張は不変。",
      ],
    },
  },
  {
    id: "eigenvalues_of_V_claim_power_of_real_symmetric_complex_matrix_is_real_symmetric",
    kind: "claim",
    title: { text: "Powers of a real symmetric complex matrix are real symmetric" },
    labels: ["power_of_real_symmetric_complex_matrix_is_real_symmetric"],
    lean: ["Ising2D.power_of_real_symmetric_complex_matrix_is_real_symmetric", "Ising2D.matrix_pow_one_eq_self_tensorPow", "Ising2D.identity_matrix_entry_cases_tensorPow", "Ising2D.identity_matrix_isRealSymmetric_tensorPow", "Ising2D.matrix_pow_succ_transpose_apply_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and let ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " be real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        "). Then, for every ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        ", ",
        math(String.raw`A^p`),
        " (the power of ",
        ref("def_exp"),
        " (1)) is real symmetric.",
      ]),
    ],
    proof: [
      paragraph([
        "As a preparation, we show ",
        math(String.raw`A^1 = A`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
A^1
&= A^{0+1}
&&(\because \mathbb{Z}\ \text{satisfies}\ 1 = 0 + 1) \\
&= A^0A
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA\ \text{applied with}\ m = 0\ \text{}) \\
&= I_{\mathrm{Mat}(n,\mathbb{C})}\,A
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I) \\
&= A
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`),
      paragraph([
        "We prove the claim by induction on ",
        math(String.raw`p`),
        ". For ",
        math(String.raw`p = 0`),
        ", ",
        math(String.raw`A^0 = I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " (",
        ref("def_exp"),
        " (1)). Taking arbitrary ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(I_{\mathrm{Mat}(n,\mathbb{C})}\bigr)_{kl}
&= \delta_{kl}
&&(\because \blkref{def_identity_matrix}) \\
&= \begin{cases} 1_{\mathbb{C}} & (k = l) \\ 0_{\mathbb{C}} & (k \neq l) \end{cases}
&&(\because \blkref{def_kronecker_delta}) \\
&= \begin{cases} \iota_{\mathbb{R}\to\mathbb{C}}(1) & (k = l) \\ \iota_{\mathbb{R}\to\mathbb{C}}(0) & (k \neq l) \end{cases}
&&(\because \blkref{def_kronecker_delta}\ \text{: the shorthands}\ 1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(1),\ 0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0))
\end{aligned}`),
      paragraph([
        "so all entries of ",
        math(String.raw`I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " are real (",
        ref("def_matrix_with_real_entries"),
        "). Moreover,",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(I_{\mathrm{Mat}(n,\mathbb{C})}^{\top}\bigr)_{kl}
&= \bigl(I_{\mathrm{Mat}(n,\mathbb{C})}\bigr)_{lk}
&&(\because \blkref{def_matrix_transpose}) \\
&= \delta_{lk}
&&(\because \blkref{def_identity_matrix}) \\
&= \delta_{kl}
&&(\because \blkref{def_kronecker_delta}\ \text{: the case distinction is the same for}\ k = l\ \text{and for}\ l = k\ \text{}) \\
&= \bigl(I_{\mathrm{Mat}(n,\mathbb{C})}\bigr)_{kl}
&&(\because \blkref{def_identity_matrix})
\end{aligned}`),
      paragraph([
        "holds, and since ",
        math(String.raw`k, l`),
        " are arbitrary, ",
        math(String.raw`I_{\mathrm{Mat}(n,\mathbb{C})}^{\top} = I_{\mathrm{Mat}(n,\mathbb{C})}`),
        ". Hence ",
        math(String.raw`A^0`),
        " is real symmetric.",
      ]),
      paragraph([
        "Suppose that ",
        math(String.raw`A^p`),
        " is real symmetric. We have ",
        math(String.raw`A^{p+1} = A^pA`),
        " (",
        ref("def_exp"),
        " (1)), and since all entries of ",
        math(String.raw`A^p`),
        " and ",
        math(String.raw`A`),
        " are real, by ",
        ref("product_of_real_entry_matrices_has_real_entries"),
        " (all matrix sizes are ",
        math(String.raw`n`),
        ", ",
        math(String.raw`A \to A^p`),
        ", ",
        math(String.raw`B \to A`),
        ") all entries of ",
        math(String.raw`A^{p+1}`),
        " are real. Taking arbitrary ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((A^{p+1})^{\top}\bigr)_{kl}
&= (A^{p+1})_{lk}
&&(\because \blkref{def_matrix_transpose}) \\
&= (A^pA)_{lk}
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA\ \text{applied with}\ m = p\ \text{}) \\
&= \sum_{j=1}^{n} (A^p)_{lj}\,A_{jk}
&&(\because \blkref{mat_mult}) \\
&= \sum_{j=1}^{n} \bigl((A^p)^{\top}\bigr)_{jl}\,\bigl(A^{\top}\bigr)_{kj}
&&(\because \blkref{def_matrix_transpose}\ \text{applied at 2 places simultaneously}) \\
&= \sum_{j=1}^{n} (A^p)_{jl}\,\bigl(A^{\top}\bigr)_{kj}
&&(\because \text{the induction hypothesis:}\ (A^p)^{\top} = A^p) \\
&= \sum_{j=1}^{n} (A^p)_{jl}\,A_{kj}
&&(\because \text{the assumption:}\ A^{\top} = A) \\
&= \sum_{j=1}^{n} A_{kj}\,(A^p)_{jl}
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication}) \\
&= (AA^p)_{kl}
&&(\because \blkref{mat_mult}) \\
&= (A^1A^p)_{kl}
&&(\because \text{the preparation:}\ A^1 = A) \\
&= (A^{1+p})_{kl}
&&(\because \blkref{matrix_power_exponent_law}\ (p \to 1,\ q \to p)) \\
&= (A^{p+1})_{kl}
&&(\because \mathbb{Z}\ \text{: commutativity of addition})
\end{aligned}`),
      paragraph([
        "holds, and since ",
        math(String.raw`k, l`),
        " are arbitrary, ",
        math(String.raw`(A^{p+1})^{\top} = A^{p+1}`),
        ". Hence ",
        math(String.raw`A^{p+1}`),
        " is real symmetric.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: 原文（Typst）に対応ブロックは無い。trace_power_upper_bound の証明が「W は実対称なので、その冪 W^n も実対称である」と根拠なしに述べていたので足した。def_exp (1) の冪は A^{m+1} := A^mA なので、転置を取ると AA^p が現れ、A^{1+p} = A^1A^p（matrix_power_exponent_law）で戻す。数値検証: sagemath/check/power_of_real_symmetric_complex_matrix_is_real_symmetric/。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_012_claim_star_is_norm_preserving",
    kind: "claim",
    origin: { path: SRC, ordinal: 14 },
    title: { tex: String.raw`\|A^*\| = \|A\| \text{ and the conjugate transpose of limits}` },
    labels: ["star_preserves_norm_and_limits"],
    lean: ["Ising2D.matrix_conjTranspose_mul", "Ising2D.matrix_conjTranspose_add_smul", "Ising2D.matrix_conjTranspose_norm", "Ising2D.matrix_conjTranspose_tendsto", "Ising2D.matrix_conjTranspose_mul_apply", "Ising2D.matrix_conjTranspose_add_smul_apply", "Ising2D.matrix_conjTranspose_sub", "Ising2D.matrix_conjTranspose_sub_apply", "Ising2D.conjTranspose_mul_tensorPow", "Ising2D.conjTranspose_add_smul_tensorPow", "Ising2D.conjTranspose_tendsto_tensorPow"],
    statement: [
      paragraph(["The conjugate transpose is that of ", ref("def_hermitian_positive_definite"), ", the complex conjugate is that of ", ref("def_complex_conjugate"), ", the matrix product is that of ", ref("mat_mult"), ", the sum, scalar multiple, and difference of matrices are those of ", ref("def_matrix_sum"), ", ", ref("def_matrix_scalar_multiple"), ", and ", ref("def_matrix_difference"), ", and the norm and the convergence of sequences of matrices are those of ", ref("def_matrix_norm"), "."]),
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A, B \in \mathrm{Mat}(n,\mathbb{C})`),
        ", ", math(String.raw`\alpha,\beta\in\mathbb C`), ", and let ", math(String.raw`(A_N)_{N\in\mathbb Z_{\ge0}}`), " be a sequence in ", math(String.raw`\mathrm{Mat}(n,\mathbb{C})`), ". Then",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad (AB)^* = B^* A^*, \qquad (\alpha A + \beta B)^* = \overline{\alpha}A^* + \overline{\beta}B^*`)],
        [
          math(String.raw`\text{(2)}\quad \|A^*\| = \|A\|`),
          " (as in ",
          ref("def_matrix_norm"),
          ", both sides are nonnegative square roots of finite sums of nonnegative real numbers, and ",
          math(String.raw`\mathbb{R}`),
          " is used where the square root is taken)",
        ],
        [
          math(String.raw`\text{(3)}\quad A_N \to A \ \Longrightarrow\ A_N^* \to A^*`),
          " (the limit ",
          math(String.raw`N \to \infty`),
          " is the limit of the sequence ",
          math(String.raw`\|A_N - A\|`),
          " in ",
          math(String.raw`\mathbb{R}`),
          ", and here we escape to ",
          math(String.raw`\mathbb{R}`),
          ")",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "The first formula of (1). For ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
((AB)^*)_{kl}
&= \overline{(AB)_{lk}}
&&(\because\ \blkref{def_hermitian_positive_definite})\\
&= \overline{\textstyle\sum_{j=1}^{n} A_{lj}B_{jk}}
&&(\because\ \blkref{mat_mult})\\
&= \textstyle\sum_{j=1}^{n} \overline{A_{lj}B_{jk}}
&&(\because\ \blkref{complex_conjugate_of_sum}\ \text{with}\ m = n)\\
&= \textstyle\sum_{j=1}^{n} \overline{A_{lj}}\;\overline{B_{jk}}
&&(\because\ \blkref{complex_conjugate_of_product}\ \text{applied to each term})\\
&= \textstyle\sum_{j=1}^{n} \overline{B_{jk}}\;\overline{A_{lj}}
&&(\because\ \text{commutativity of multiplication. }\blkref{complex_numbers_form_a_field}\ \text{applied to each term})\\
&= \textstyle\sum_{j=1}^{n} (B^*)_{kj}(A^*)_{jl}
&&(\because\ \blkref{def_hermitian_positive_definite}\ \text{applied to each term})\\
&= (B^*A^*)_{kl}
&&(\because\ \blkref{mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "Since all entries are equal, ",
        math(String.raw`(AB)^* = B^*A^*`),
        ".",
      ]),
      paragraph([
        "The second formula of (1). For ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
((\alpha A + \beta B)^*)_{kl}
&= \overline{(\alpha A + \beta B)_{lk}}
&&(\because\ \blkref{def_hermitian_positive_definite})\\
&= \overline{(\alpha A)_{lk} + (\beta B)_{lk}}
&&(\because\ \blkref{def_matrix_sum})\\
&= \overline{\alpha A_{lk} + \beta B_{lk}}
&&(\because\ \blkref{def_matrix_scalar_multiple})\\
&= \overline{\alpha A_{lk}} + \overline{\beta B_{lk}}
&&(\because\ \blkref{complex_conjugate_of_sum}\ \text{with}\ m = 2)\\
&= \overline{\alpha}\;\overline{A_{lk}} + \overline{\beta}\;\overline{B_{lk}}
&&(\because\ \blkref{complex_conjugate_of_product}\ \text{applied to each term})\\
&= \overline{\alpha}\,(A^*)_{kl} + \overline{\beta}\,(B^*)_{kl}
&&(\because\ \blkref{def_hermitian_positive_definite}\ \text{applied to each term})\\
&= (\overline{\alpha}A^*)_{kl} + (\overline{\beta}B^*)_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple})\\
&= (\overline{\alpha}A^* + \overline{\beta}B^*)_{kl}
&&(\because\ \blkref{def_matrix_sum})
\end{aligned}`,
      ),
      paragraph([
        "Since all entries are equal, ",
        math(String.raw`(\alpha A + \beta B)^* = \overline{\alpha}A^* + \overline{\beta}B^*`),
        ".",
      ]),
      paragraph([
        "(2) For ",
        math(String.raw`A\in\mathrm{Mat}(n,\mathbb{C})`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|A^*\|
&= \sqrt{\textstyle\sum_{k=1}^{n}\sum_{l=1}^{n}|(A^*)_{kl}|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{def_matrix_norm})\\
&= \sqrt{\textstyle\sum_{k=1}^{n}\sum_{l=1}^{n}|\overline{A_{lk}}|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{def_hermitian_positive_definite}\ \text{applied to each term})\\
&= \sqrt{\textstyle\sum_{k=1}^{n}\sum_{l=1}^{n}|A_{lk}|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{abs_of_complex_conjugate}\ \text{applied to each term})\\
&= \sqrt{\textstyle\sum_{l=1}^{n}\sum_{k=1}^{n}|A_{lk}|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \mathbb{R}\ \text{: interchanging the order of finite sums}\text{. }\blkref{finite_double_sum_of_real_numbers_interchange})\\
&= \|A\|
&&(\because\ \blkref{def_matrix_norm}\ \text{with}\ i = l,\ j = k)
\end{aligned}`,
      ),
      paragraph([
        "(3) As a preparation, for ",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        " and ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(A_N^* - A^*)_{kl}
&= (A_N^*)_{kl} - (A^*)_{kl}
&&(\because\ \blkref{def_matrix_difference})\\
&= \overline{(A_N)_{lk}} - \overline{A_{lk}}
&&(\because\ \blkref{def_hermitian_positive_definite}\ \text{applied to each term})\\
&= \overline{(A_N)_{lk} - A_{lk}}
&&(\because\ \blkref{complex_conjugate_of_difference})\\
&= \overline{(A_N - A)_{lk}}
&&(\because\ \blkref{def_matrix_difference})\\
&= ((A_N - A)^*)_{kl}
&&(\because\ \blkref{def_hermitian_positive_definite})
\end{aligned}`,
      ),
      paragraph([
        "so ",
        math(String.raw`A_N^* - A^* = (A_N - A)^*`),
        ". Assume ",
        math(String.raw`A_N\to A`),
        ", that is, ",
        math(String.raw`\|A_N - A\| \to 0`),
        " (",
        ref("def_matrix_norm"),
        "). For each ",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|A_N^*-A^*\|
&= \|(A_N-A)^*\|
&&(\because\ \text{the preparation:}\ A_N^* - A^* = (A_N - A)^*)\\
&= \|A_N-A\|
&&(\because\ \text{(2) with}\ A\ \text{replaced by}\ A_N - A\ \text{})
\end{aligned}`,
      ),
      paragraph([
        "so the sequences ",
        math(String.raw`(\|A_N^*-A^*\|)_{N}`),
        " and ",
        math(String.raw`(\|A_N-A\|)_{N}`),
        " in ",
        math(String.raw`\mathbb{R}`),
        " agree term by term, and by the assumption ",
        math(String.raw`\|A_N^*-A^*\| \to 0`),
        ". By the definition of convergence in ",
        ref("def_matrix_norm"),
        ", ",
        math(String.raw`A_N^* \to A^*`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-05 の式変形統一で、複素共役が和・積・絶対値を保つことと行列ノルムの定義への後置き参照を、実際に適用する各等号の行末へ移した。内容・式変形・根拠・参照は変えていない。",
        "2026-11-01: SageMath の検算（sagemath/check/star_preserves_norm_and_limits/）を付けるときに直した。複素共役が和・積・差・絶対値を保つことを、frobenius_inner_product_axioms の証明冒頭や「未記載の展開」からでなく、新しい主張 complex_conjugate_of_sum・complex_conjugate_of_product・complex_conjugate_of_difference・abs_of_complex_conjugate から引いた。「第 2 式も同様」としていた (1) の第 2 式を成分の鎖に書き下した。(2) の添字の付け替えを有限和の順序の入れ替えにした。(3) の「(1) の共役転置の線型性」を、def_matrix_difference と complex_conjugate_of_difference による成分の鎖 A_N^* − A^* = (A_N − A)^* にし、極限の段で ℝ へ脱出することを主張に書いた。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_transpose_preserves_matrix_norm",
    kind: "claim",
    title: { tex: String.raw`\|A^{\top}\| = \|A\|` },
    labels: ["transpose_preserves_matrix_norm"],
    lean: ["Ising2D.matrix_transpose_norm"],
    statement: [
      paragraph(["The transpose is that of ", ref("def_matrix_transpose"), ", and the norm is that of ", ref("def_matrix_norm"), " (", math(String.raw`K = \mathbb{C}`), ")."]),
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " (the notation of ",
        ref("mat_mult"),
        "). Then",
      ]),
      displayMath(String.raw`\|A^{\top}\| = \|A\|`),
      paragraph([
        "holds. As in ",
        ref("def_matrix_norm"),
        ", both sides are nonnegative square roots of finite sums of nonnegative real numbers, and ",
        math(String.raw`\mathbb{R}`),
        " is used where the square root is taken.",
      ]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
\|A^{\top}\|
&= \sqrt{\textstyle\sum_{k=1}^{n}\sum_{l=1}^{n}|(A^{\top})_{kl}|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{def_matrix_norm}\ (A \to A^{\top}))\\
&= \sqrt{\textstyle\sum_{k=1}^{n}\sum_{l=1}^{n}|A_{lk}|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \blkref{def_matrix_transpose}\ (m, n \to n,\ B \to A,\ p \to k,\ q \to l)\ \text{applied to each term})\\
&= \sqrt{\textstyle\sum_{l=1}^{n}\sum_{k=1}^{n}|A_{lk}|^2}^{\,(\mathbb{R}_{\ge 0})}
&&(\because\ \mathbb{R}\ \text{: interchanging the order of finite sums}\text{. }\blkref{finite_double_sum_of_real_numbers_interchange})\\
&= \|A\|
&&(\because\ \blkref{def_matrix_norm}\ \text{with}\ i = l,\ j = k)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。W_is_real_symmetric_positive_definite の Step 2 が、指数関数の極限が実対称であることを「star_preserves_norm_and_limits (3) と同じ議論（転置もノルムを保つ）」と名前だけで述べていたので、その議論の転置の側を主張に切り出した。鎖は star_preserves_norm_and_limits (2) と同じ並びで、共役転置の 2 行（定義と abs_of_complex_conjugate）が転置の定義の 1 行になる。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_transpose_preserves_matrix_limits",
    kind: "claim",
    title: { text: "The transposes of a convergent sequence of matrices converge to the transpose of the limit" },
    labels: ["transpose_preserves_matrix_limits"],
    lean: ["Ising2D.matrix_transpose_tendsto"],
    statement: [
      paragraph(["The transpose is that of ", ref("def_matrix_transpose"), ", the difference is that of ", ref("def_matrix_difference"), ", and the norm and the convergence of sequences of matrices are those of ", ref("def_matrix_norm"), " (", math(String.raw`K = \mathbb{C}`), ")."]),
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        ", and let ",
        math(String.raw`(A_N)_{N\in\mathbb Z_{\ge0}}`),
        " be a sequence in ",
        math(String.raw`\mathrm{Mat}(n,\mathbb{C})`),
        ". Then",
      ]),
      displayMath(String.raw`A_N \to A \ \Longrightarrow\ A_N^{\top} \to A^{\top}`),
      paragraph([
        "holds. The limit ",
        math(String.raw`N \to \infty`),
        " is the limit of the sequence ",
        math(String.raw`\|A_N - A\|`),
        " in ",
        math(String.raw`\mathbb{R}`),
        ", and here we escape to ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Assume ",
        math(String.raw`A_N\to A`),
        ", that is, ",
        math(String.raw`\|A_N - A\| \to 0`),
        " (",
        ref("def_matrix_norm"),
        "). For each ",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|A_N^{\top}-A^{\top}\|
&= \|(A_N-A)^{\top}\|
&&(\because\ \blkref{transpose_of_matrix_difference}\ (m, p \to n,\ A \to A_N,\ B \to A\ \text{, substituted simultaneously}))\\
&= \|A_N-A\|
&&(\because\ \blkref{transpose_preserves_matrix_norm}\ (A \to A_N - A))
\end{aligned}`,
      ),
      paragraph([
        "so the sequences ",
        math(String.raw`(\|A_N^{\top}-A^{\top}\|)_{N}`),
        " and ",
        math(String.raw`(\|A_N-A\|)_{N}`),
        " in ",
        math(String.raw`\mathbb{R}`),
        " agree term by term, and by the assumption ",
        math(String.raw`\|A_N^{\top}-A^{\top}\| \to 0`),
        ". By the definition of convergence in ",
        ref("def_matrix_norm"),
        ", ",
        math(String.raw`A_N^{\top} \to A^{\top}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。W_is_real_symmetric_positive_definite の Step 2 が「star_preserves_norm_and_limits (3) と同じ議論（転置もノルムを保つ）から極限も実対称」と名前だけで述べていたので、転置の側を主張に切り出した。star_preserves_norm_and_limits (3) では準備の成分の鎖で示した差の等式を、ここでは既存の transpose_of_matrix_difference から引く。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_real_multiple_of_hermitian_is_hermitian",
    kind: "claim",
    title: { text: "A real multiple of a Hermitian matrix is Hermitian" },
    labels: ["real_multiple_of_hermitian_is_hermitian"],
    lean: ["Ising2D.real_multiple_isHermitian", "Ising2D.real_multiple_isHermitian_tensorPow"],
    statement: [
      paragraph(["The conjugate transpose and Hermiticity are those of ", ref("def_hermitian_positive_definite"), ", the scalar multiple is that of ", ref("def_matrix_scalar_multiple"), ", and ", math(String.raw`\alpha_{\mathbb{C}}`), " is the shorthand from ", ref("inclusion_rr_to_cc"), "."]),
      paragraph([
        "If ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`\alpha \in \mathbb{R}`),
        ", and ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfies ",
        math(String.raw`A^* = A`),
        ", then",
      ]),
      displayMath(String.raw`(\alpha_{\mathbb{C}}A)^* = \alpha_{\mathbb{C}}A`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph(["For ", math(String.raw`k, l \in \{1,\dots,n\}`), ","]),
      displayMath(String.raw`\begin{aligned}
((\alpha_{\mathbb{C}}A)^*)_{kl}
&= \overline{(\alpha_{\mathbb{C}}A)_{lk}}
&&(\because\ \blkref{def_hermitian_positive_definite})\\
&= \overline{\alpha_{\mathbb{C}}A_{lk}}
&&(\because\ \blkref{def_matrix_scalar_multiple})\\
&= \overline{\alpha_{\mathbb{C}}}\;\overline{A_{lk}}
&&(\because\ \blkref{complex_conjugate_of_product})\\
&= \alpha_{\mathbb{C}}\,\overline{A_{lk}}
&&(\because\ \blkref{complex_conjugate_of_real_inclusion})\\
&= \alpha_{\mathbb{C}}\,(A^*)_{kl}
&&(\because\ \blkref{def_hermitian_positive_definite})\\
&= \alpha_{\mathbb{C}}\,A_{kl}
&&(\because\ A^* = A)\\
&= (\alpha_{\mathbb{C}}A)_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple})
\end{aligned}`),
      paragraph(["Since all entries are equal, ", math(String.raw`(\alpha_{\mathbb{C}}A)^* = \alpha_{\mathbb{C}}A`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。exp_hermitian_is_positive_definite の (1) の証明の「S/2 もエルミート」と (3) のエルミート性の鎖を、正定値性の主張を分けるときに独立の主張にした。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_conjugate_bilinear_value_of_congruence",
    kind: "claim",
    title: { tex: String.raw`x^*(B^*(AB))y = (Bx)^*A(By)` },
    labels: ["conjugate_bilinear_value_of_congruence"],
    lean: ["Ising2D.conjugate_bilinear_value_of_congruence"],
    statement: [
      paragraph(["The symbol ", math(String.raw`x^*Ay`), " is that of ", ref("def_conjugate_bilinear_value"), ", the conjugate transpose is that of ", ref("def_hermitian_positive_definite"), ", and the product of matrices and the product of a matrix and a column vector are those of ", ref("mat_mult"), "."]),
      paragraph([
        "For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A, B \in \mathrm{Mat}(n,\mathbb{C})`),
        ", and ",
        math(String.raw`x, y \in \mathbb{C}^n`),
        ",",
      ]),
      displayMath(String.raw`x^*\bigl(B^*(AB)\bigr)y = (Bx)^*A(By)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "A product of 5 complex numbers is evaluated by multiplying from left to right.",
      ]),
      displayMath(String.raw`\begin{aligned}
x^*\bigl(B^*(AB)\bigr)y
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \overline{x_k}\,\bigl(B^*(AB)\bigr)_{kl}\,y_l
&&(\because\ \blkref{def_conjugate_bilinear_value})\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \overline{x_k}\,\Bigl(\sum_{j=1}^{n} (B^*)_{kj}\,(AB)_{jl}\Bigr)\,y_l
&&(\because\ \blkref{mat_mult})\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \overline{x_k}\,\Bigl(\sum_{j=1}^{n} \overline{B_{jk}}\,(AB)_{jl}\Bigr)\,y_l
&&(\because\ \blkref{def_hermitian_positive_definite}\ \text{applied to each term})\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \overline{x_k}\,\Bigl(\sum_{j=1}^{n} \overline{B_{jk}}\,\Bigl(\sum_{m=1}^{n} A_{jm}B_{ml}\Bigr)\Bigr)\,y_l
&&(\because\ \blkref{mat_mult}\ \text{applied to each term})\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n}\sum_{j=1}^{n}\sum_{m=1}^{n} \Bigl(\overline{x_k}\,\Bigl(\overline{B_{jk}}\,\bigl(A_{jm}B_{ml}\bigr)\Bigr)\Bigr)\,y_l
&&(\because\ \text{distributivity, repeated as many times as there are terms. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n}\sum_{j=1}^{n}\sum_{m=1}^{n} \overline{x_k}\,\overline{B_{jk}}\,A_{jm}\,B_{ml}\,y_l
&&(\because\ \text{associativity of multiplication applied to each term. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{j=1}^{n}\sum_{m=1}^{n}\sum_{k=1}^{n}\sum_{l=1}^{n} \overline{x_k}\,\overline{B_{jk}}\,A_{jm}\,B_{ml}\,y_l
&&(\because\ \text{interchanging the order of the finite sums by associativity and commutativity of addition. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{j=1}^{n}\sum_{m=1}^{n}\sum_{k=1}^{n}\sum_{l=1}^{n} \overline{B_{jk}}\,\overline{x_k}\,A_{jm}\,B_{ml}\,y_l
&&(\because\ \text{commutativity of multiplication applied to each term. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{j=1}^{n}\sum_{m=1}^{n}\sum_{k=1}^{n}\sum_{l=1}^{n} \Bigl(\bigl(\overline{B_{jk}}\,\overline{x_k}\bigr)A_{jm}\Bigr)\bigl(B_{ml}\,y_l\bigr)
&&(\because\ \text{associativity of multiplication applied to each term. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{j=1}^{n}\sum_{m=1}^{n} \Bigl(\sum_{k=1}^{n}\overline{B_{jk}}\,\overline{x_k}\Bigr)\,A_{jm}\,\Bigl(\sum_{l=1}^{n}B_{ml}\,y_l\Bigr)
&&(\because\ \text{distributivity, repeated as many times as there are terms. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{j=1}^{n}\sum_{m=1}^{n} \Bigl(\sum_{k=1}^{n}\overline{B_{jk}\,x_k}\Bigr)\,A_{jm}\,\Bigl(\sum_{l=1}^{n}B_{ml}\,y_l\Bigr)
&&(\because\ \blkref{complex_conjugate_of_product}\ \text{applied to each term})\\
&= \sum_{j=1}^{n}\sum_{m=1}^{n} \overline{\sum_{k=1}^{n}B_{jk}\,x_k}\,A_{jm}\,\Bigl(\sum_{l=1}^{n}B_{ml}\,y_l\Bigr)
&&(\because\ \blkref{complex_conjugate_of_sum}\ \text{with}\ m = n)\\
&= \sum_{j=1}^{n}\sum_{m=1}^{n} \overline{(Bx)_j}\,A_{jm}\,(By)_m
&&(\because\ \blkref{mat_mult})\\
&= (Bx)^*A(By)
&&(\because\ \blkref{def_conjugate_bilinear_value})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。exp_hermitian_is_positive_definite の (1)(2) の証明は x^*(B^*AB)x = (Bx)^*A(Bx) を「積の共役転置を n×1 行列 x へ適用」で得ていた。共役転置は正方行列についてだけ定義されているので、def_conjugate_bilinear_value の成分の和から示す独立の主張にした。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_congruence_preserves_positive_definite",
    kind: "claim",
    title: { tex: String.raw`\text{For } B \text{ with a left inverse, } B^*(AB) \text{ is positive definite}` },
    labels: ["congruence_preserves_positive_definite"],
    lean: ["Ising2D.congruence_preserves_positive_definite", "Ising2D.conjTranspose_conjTranspose_apply", "Ising2D.conjTranspose_conjTranspose_eq", "Ising2D.mulVec_zero_apply", "Ising2D.mulVec_zero_eq", "Ising2D.congruence_isHermitian", "Ising2D.mulVec_ne_zero_of_left_inverse", "Ising2D.congruence_preserves_positive_definite_tensorPow"],
    statement: [
      paragraph(["The conjugate transpose, Hermiticity, and positive definiteness are those of ", ref("def_hermitian_positive_definite"), ", the matrix product is that of ", ref("mat_mult"), ", and the identity matrix ", math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`), " is that of ", ref("def_identity_matrix"), "."]),
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A, B, B' \in \mathrm{Mat}(n,\mathbb{C})`),
        ", and suppose that ",
        math(String.raw`A`),
        " is positive definite and ",
        math(String.raw`B'B = I`),
        ". Then ",
        math(String.raw`B^*(AB)`),
        " is positive definite.",
      ]),
    ],
    proof: [
      paragraph([
        "As a preparation, for ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ", writing ",
        math(String.raw`B_{kl} = (a,b)`),
        " (",
        math(String.raw`a, b \in \mathbb{R}`),
        "),",
      ]),
      displayMath(String.raw`\begin{aligned}
((B^*)^*)_{kl}
&= \overline{(B^*)_{lk}}
&&(\because\ \blkref{def_hermitian_positive_definite})\\
&= \overline{\overline{B_{kl}}}
&&(\because\ \blkref{def_hermitian_positive_definite})\\
&= \overline{(a,-b)}
&&(\because\ \blkref{def_complex_conjugate})\\
&= (a,-(-b))
&&(\because\ \blkref{def_complex_conjugate})\\
&= (a,b)
&&(\because\ \mathbb{R}\ \text{satisfies}\ -(-b) = b\text{. }\blkref{real_double_negation})\\
&= B_{kl}
&&(\because\ B_{kl} = (a,b)\ \text{as written above})
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`(B^*)^* = B`),
        ". Moreover, for ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(B'0)_k
&= \sum_{j=1}^{n} B'_{kj}\,0_j
&&(\because\ \blkref{mat_mult})\\
&= \sum_{j=1}^{n} B'_{kj}\,0_{\mathbb{C}}
&&(\because\ \blkref{def_zero_matrix}\ \text{applied to each term})\\
&= \sum_{j=1}^{n} 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero}\ \text{applied to each term})\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{finite_sum_of_complex_zeros})\\
&= 0_k
&&(\because\ \blkref{def_zero_matrix})
\end{aligned}`),
      paragraph(["so ", math(String.raw`B'0 = 0`), "."]),
      paragraph(["Hermiticity."]),
      displayMath(String.raw`\begin{aligned}
\bigl(B^*(AB)\bigr)^*
&= (AB)^*\,(B^*)^*
&&(\because\ \blkref{star_preserves_norm_and_limits}\ (1)\ \text{, the first formula})\\
&= (B^*A^*)\,(B^*)^*
&&(\because\ \blkref{star_preserves_norm_and_limits}\ (1)\ \text{, the first formula})\\
&= (B^*A)\,(B^*)^*
&&(\because\ A\ \text{is positive definite and hence Hermitian, }A^* = A)\\
&= (B^*A)\,B
&&(\because\ \text{the preparation:}\ (B^*)^* = B)\\
&= B^*(AB)
&&(\because\ \blkref{mat_mult_associative})
\end{aligned}`),
      paragraph([
        "Positivity. Let ",
        math(String.raw`x \in \mathbb{C}^n \setminus \{0\}`),
        ". If we assume ",
        math(String.raw`Bx = 0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
x
&= Ix
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= (B'B)\,x
&&(\because\ B'B = I)\\
&= B'(Bx)
&&(\because\ \blkref{mat_mult_associative})\\
&= B'0
&&(\because\ Bx = 0\ \text{by the assumption})\\
&= 0
&&(\because\ \text{the preparation:}\ B'0 = 0)
\end{aligned}`),
      paragraph([
        ", which contradicts ",
        math(String.raw`x \ne 0`),
        ". Hence ",
        math(String.raw`Bx \ne 0`),
        ", and since ",
        math(String.raw`A`),
        " is positive definite, there is ",
        math(String.raw`r \in \mathbb{R}_{>0}`),
        " satisfying ",
        math(String.raw`(Bx)^*A(Bx) = r_{\mathbb{C}}`),
        " (",
        ref("def_hermitian_positive_definite"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
x^*\bigl(B^*(AB)\bigr)x
&= (Bx)^*A(Bx)
&&(\because\ \blkref{conjugate_bilinear_value_of_congruence}\ \text{with}\ y = x)\\
&= r_{\mathbb{C}}
&&(\because\ r\ \text{: its choice})
\end{aligned}`),
      paragraph(["Therefore ", math(String.raw`x^*\bigl(B^*(AB)\bigr)x \in \mathbb{R}_{>0}`), ", and ", math(String.raw`B^*(AB)`), " is positive definite."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: exp_hermitian_is_positive_definite の (2)（A が正定値、B が可逆なら B^*AB は正定値）を、1 ブロック 1 主張に合わせて独立の主張にした。本文の可逆の定義は Mat(2^M, ℂ) についてのもの（def_invertible_elements_of_R）だけで、証明が使うのは Bx = 0 ⇒ x = 0 だけなので、仮定を左逆行列 B' の存在 B'B = I にした。(B^*)^* = B、B'0 = 0、x^*(B^*(AB))x = (Bx)^*A(Bx) を根拠付きで示した。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_identity_matrix_is_positive_definite",
    kind: "claim",
    title: { text: "The identity matrix is positive definite" },
    labels: ["identity_matrix_is_positive_definite"],
    lean: ["Ising2D.identity_matrix_is_positive_definite", "Ising2D.identity_matrix_is_positive_definite_tensorPow"],
    statement: [
      paragraph(["The conjugate transpose, Hermiticity, and positive definiteness are those of ", ref("def_hermitian_positive_definite"), ", and the identity matrix is that of ", ref("def_identity_matrix"), "."]),
      paragraph([
        "For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " is positive definite.",
      ]),
    ],
    proof: [
      paragraph([
        "Hermiticity. For ",
        math(String.raw`i, j \in \{1,\dots,n\}`),
        ", by ",
        ref("def_kronecker_delta"),
        " ",
        math(String.raw`\delta_{ij}`),
        " is ",
        math(String.raw`1_{\mathbb{C}}`),
        " or ",
        math(String.raw`0_{\mathbb{C}}`),
        ", so by ",
        ref("complex_conjugate_of_real_inclusion"),
        " ",
        math(String.raw`\overline{\delta_{ij}} = \delta_{ij}`),
        "; moreover, since ",
        math(String.raw`i = j \iff j = i`),
        ", ",
        math(String.raw`\delta_{ij} = \delta_{ji}`),
        ". For ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(I^*)_{kl}
&= \overline{I_{lk}}
&&(\because\ \blkref{def_hermitian_positive_definite})\\
&= \overline{\delta_{lk}}
&&(\because\ \blkref{def_identity_matrix})\\
&= \delta_{lk}
&&(\because\ \overline{\delta_{lk}} = \delta_{lk})\\
&= \delta_{kl}
&&(\because\ \delta_{lk} = \delta_{kl})\\
&= I_{kl}
&&(\because\ \blkref{def_identity_matrix})
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`I^* = I`),
        ". Positivity. Let ",
        math(String.raw`x = (x_1,\dots,x_n) \in \mathbb{C}^n \setminus \{0\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
x^*Ix
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \overline{x_k}\,I_{kl}\,x_l
&&(\because\ \blkref{def_conjugate_bilinear_value})\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \overline{x_k}\,\bigl(I_{kl}\,x_l\bigr)
&&(\because\ \text{associativity of multiplication applied to each term. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{k=1}^{n} \overline{x_k}\,\Bigl(\sum_{l=1}^{n} I_{kl}\,x_l\Bigr)
&&(\because\ \text{distributivity, repeated as many times as there are terms. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{k=1}^{n} \overline{x_k}\,(Ix)_k
&&(\because\ \blkref{mat_mult})\\
&= \sum_{k=1}^{n} \overline{x_k}\,x_k
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= \sum_{k=1}^{n} \bigl(|x_k|^2\bigr)_{\mathbb{C}}
&&(\because\ \blkref{complex_conjugate_times_self}\ \text{applied to each term})\\
&= \Bigl(\sum_{k=1}^{n} |x_k|^2\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_finite_sum})
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`x \ne 0`),
        ", by ",
        ref("def_zero_matrix"),
        " there is ",
        math(String.raw`k_0 \in \{1,\dots,n\}`),
        " satisfying ",
        math(String.raw`x_{k_0} \ne 0_{\mathbb{C}}`),
        ". By ",
        ref("abs_basic_properties"),
        " (2), ",
        math(String.raw`|x_{k_0}| \ne 0`),
        ", and since ",
        math(String.raw`|x_k| \in \mathbb{R}_{\ge 0}`),
        " (",
        ref("def_complex_absolute_value"),
        "),",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{k=1}^{n} |x_k|^2
&\ge |x_{k_0}|^2
&&(\because\ k \ne k_0\ \text{: these terms are squares of real numbers and hence}\ \ge 0\text{. }\blkref{finite_sum_of_nonnegative_reals_is_at_least_each_term})\\
&> 0
&&(\because\ \text{the square of a nonzero real number is positive})
\end{aligned}`),
      paragraph(["holds. Therefore ", math(String.raw`x^*Ix \in \mathbb{R}_{>0}`), ", and ", math(String.raw`I`), " is positive definite."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。exp_hermitian_is_positive_definite の (1) の証明は w^*w = ‖w‖^2 > 0 を直接計算していた。正定値性の主張を分けるときに、exp(S) = T^*(IT) と書いて congruence_preserves_positive_definite を A = I に当てはめる形にしたので、I が正定値であることを独立の主張にした。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_positive_real_multiple_preserves_positive_definite",
    kind: "claim",
    title: { text: "A positive real multiple of a positive definite matrix is positive definite" },
    labels: ["positive_real_multiple_preserves_positive_definite"],
    lean: ["Ising2D.positive_real_multiple_preserves_positive_definite", "Ising2D.conjugate_bilinear_value_of_positive_real_multiple", "Ising2D.positive_real_multiple_preserves_positive_definite_tensorPow"],
    statement: [
      paragraph(["Positive definiteness is that of ", ref("def_hermitian_positive_definite"), ", the scalar multiple is that of ", ref("def_matrix_scalar_multiple"), ", and ", math(String.raw`\alpha_{\mathbb{C}}`), " is the shorthand from ", ref("inclusion_rr_to_cc"), "."]),
      paragraph([
        "If ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " is positive definite, and ",
        math(String.raw`\alpha \in \mathbb{R}_{>0}`),
        ", then ",
        math(String.raw`\alpha_{\mathbb{C}}A`),
        " is positive definite.",
      ]),
    ],
    proof: [
      paragraph([
        "Hermiticity. Since ",
        math(String.raw`A`),
        " is positive definite, it is Hermitian, and by ",
        ref("real_multiple_of_hermitian_is_hermitian"),
        ", ",
        math(String.raw`(\alpha_{\mathbb{C}}A)^* = \alpha_{\mathbb{C}}A`),
        ".",
      ]),
      paragraph([
        "Positivity. Let ",
        math(String.raw`x \in \mathbb{C}^n \setminus \{0\}`),
        ". Since ",
        math(String.raw`A`),
        " is positive definite, there is ",
        math(String.raw`r \in \mathbb{R}_{>0}`),
        " satisfying ",
        math(String.raw`x^*Ax = r_{\mathbb{C}}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
x^*(\alpha_{\mathbb{C}}A)x
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \overline{x_k}\,(\alpha_{\mathbb{C}}A)_{kl}\,x_l
&&(\because\ \blkref{def_conjugate_bilinear_value})\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \overline{x_k}\,\bigl(\alpha_{\mathbb{C}}A_{kl}\bigr)\,x_l
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{applied to each term})\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(\bigl(\overline{x_k}\,\alpha_{\mathbb{C}}\bigr)A_{kl}\bigr)\,x_l
&&(\because\ \text{associativity of multiplication applied to each term. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(\bigl(\alpha_{\mathbb{C}}\,\overline{x_k}\bigr)A_{kl}\bigr)\,x_l
&&(\because\ \text{commutativity of multiplication applied to each term. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \bigl(\alpha_{\mathbb{C}}\bigl(\overline{x_k}\,A_{kl}\bigr)\bigr)\,x_l
&&(\because\ \text{associativity of multiplication applied to each term. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{k=1}^{n}\sum_{l=1}^{n} \alpha_{\mathbb{C}}\,\bigl(\overline{x_k}\,A_{kl}\,x_l\bigr)
&&(\because\ \text{associativity of multiplication applied to each term. }\blkref{complex_numbers_form_a_field})\\
&= \alpha_{\mathbb{C}}\sum_{k=1}^{n}\sum_{l=1}^{n} \overline{x_k}\,A_{kl}\,x_l
&&(\because\ \text{distributivity, repeated as many times as there are terms. }\blkref{complex_numbers_form_a_field})\\
&= \alpha_{\mathbb{C}}\,\bigl(x^*Ax\bigr)
&&(\because\ \blkref{def_conjugate_bilinear_value})\\
&= \alpha_{\mathbb{C}}\,r_{\mathbb{C}}
&&(\because\ r\ \text{: its choice})\\
&= (\alpha,0)\,(r,0)
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= (\alpha r - 0\cdot 0,\ \alpha\cdot 0 + 0\cdot r)
&&(\because\ \blkref{definition_of_cc}\ \text{ (the product)})\\
&= (\alpha r,\ 0)
&&(\because\ \mathbb{R}\ \text{: the arithmetic operations}\text{. }\blkref{real_times_zero_is_zero}\text{, }\blkref{real_zero_times_is_zero}\text{, }\blkref{real_minus_zero_is_self})\\
&= (\alpha r)_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc})
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`\alpha, r \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`\alpha r \in \mathbb{R}_{>0}`),
        " (", ref("real_product_of_positives_is_positive"), ")",
        " (a product of positive real numbers is positive), and ",
        math(String.raw`x^*(\alpha_{\mathbb{C}}A)x \in \mathbb{R}_{>0}`),
        ". Hence ",
        math(String.raw`\alpha_{\mathbb{C}}A`),
        " is positive definite.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: exp_hermitian_is_positive_definite の (3) を、1 ブロック 1 主張に合わせて独立の主張にした。「共役転置の線型性」「スカラー倍と行列積の結合則」と書いていた行を、real_multiple_of_hermitian_is_hermitian と def_conjugate_bilinear_value の成分の和の鎖にした。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_trace_of_positive_definite_is_positive",
    kind: "claim",
    title: { text: "The trace of a positive definite matrix is positive" },
    labels: ["trace_of_positive_definite_is_positive"],
    lean: ["Ising2D.trace_of_positive_definite_is_positive", "Ising2D.conjugate_bilinear_value_basis_eq_diag", "Ising2D.standardBasisVec_ne_zero", "Ising2D.kroneckerDelta_comm", "Ising2D.trace_of_positive_definite_is_positive_tensorPow"],
    statement: [
      paragraph(["Positive definiteness is that of ", ref("def_hermitian_positive_definite"), ", and the trace is that of ", ref("def_trace"), "."]),
      paragraph([
        "If ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " is positive definite, then ",
        math(String.raw`\mathrm{tr}(A) \in \mathbb{R}_{>0}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "For ",
        math(String.raw`k \in \{1,\dots,n\}`),
        ", define ",
        math(String.raw`b^{(k)} \in \mathbb{C}^n`),
        " by ",
        math(String.raw`b^{(k)}_i := \delta_{ik}`),
        " (",
        ref("def_kronecker_delta"),
        "). Since ",
        math(String.raw`b^{(k)}_k = 1_{\mathbb{C}} = (1,0) \ne (0,0) = 0_{\mathbb{C}}`),
        ", ",
        math(String.raw`b^{(k)} \ne 0`),
        ". Moreover, for ",
        math(String.raw`i, j \in \{1,\dots,n\}`),
        ", ",
        math(String.raw`\delta_{ij}`),
        " is ",
        math(String.raw`1_{\mathbb{C}}`),
        " or ",
        math(String.raw`0_{\mathbb{C}}`),
        ", so by ",
        ref("complex_conjugate_of_real_inclusion"),
        " ",
        math(String.raw`\overline{\delta_{ij}} = \delta_{ij}`),
        ", and since ",
        math(String.raw`i = j \iff j = i`),
        ", ",
        math(String.raw`\delta_{ij} = \delta_{ji}`),
        ". The identity matrix ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " is that of ",
        ref("def_identity_matrix"),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
b^{(k)*}Ab^{(k)}
&= \sum_{i=1}^{n}\sum_{l=1}^{n} \overline{\delta_{ik}}\,A_{il}\,\delta_{lk}
&&(\because\ \blkref{def_conjugate_bilinear_value}\ \text{and the definition of}\ b^{(k)}\ \text{})\\
&= \sum_{i=1}^{n}\sum_{l=1}^{n} \delta_{ik}\,A_{il}\,\delta_{lk}
&&(\because\ \overline{\delta_{ik}} = \delta_{ik}\ \text{applied to each term})\\
&= \sum_{i=1}^{n}\sum_{l=1}^{n} \delta_{ik}\,\bigl(A_{il}\,\delta_{lk}\bigr)
&&(\because\ \text{associativity of multiplication applied to each term. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{i=1}^{n} \delta_{ik}\,\Bigl(\sum_{l=1}^{n} A_{il}\,\delta_{lk}\Bigr)
&&(\because\ \text{distributivity, repeated as many times as there are terms. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{i=1}^{n} \delta_{ik}\,\Bigl(\sum_{l=1}^{n} A_{il}\,I_{lk}\Bigr)
&&(\because\ \blkref{def_identity_matrix}\ \text{applied to each term})\\
&= \sum_{i=1}^{n} \delta_{ik}\,(AI)_{ik}
&&(\because\ \blkref{mat_mult})\\
&= \sum_{i=1}^{n} \delta_{ik}\,A_{ik}
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= \sum_{i=1}^{n} \delta_{ki}\,A_{ik}
&&(\because\ \delta_{ik} = \delta_{ki}\ \text{applied to each term})\\
&= \sum_{i=1}^{n} I_{ki}\,A_{ik}
&&(\because\ \blkref{def_identity_matrix}\ \text{applied to each term})\\
&= (IA)_{kk}
&&(\because\ \blkref{mat_mult})\\
&= A_{kk}
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`A`),
        " is positive definite and ",
        math(String.raw`b^{(k)} \ne 0`),
        ", there is ",
        math(String.raw`r_k \in \mathbb{R}_{>0}`),
        " satisfying ",
        math(String.raw`A_{kk} = b^{(k)*}Ab^{(k)} = (r_k)_{\mathbb{C}}`),
        " (",
        ref("def_hermitian_positive_definite"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}(A)
&= \sum_{k=1}^{n} A_{kk}
&&(\because\ \blkref{def_trace})\\
&= \sum_{k=1}^{n} (r_k)_{\mathbb{C}}
&&(\because\ r_k\ \text{: its choice, applied to each term})\\
&= \Bigl(\sum_{k=1}^{n} r_k\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_finite_sum})
\end{aligned}`),
      paragraph(["Since ", math(String.raw`n \ge 1`), ", ", math(String.raw`r_1`), " exists, and"]),
      displayMath(String.raw`\begin{aligned}
\sum_{k=1}^{n} r_k
&\ge r_1
&&\bigl(\because\ \blkref{finite_sum_of_nonnegative_reals_is_at_least_each_term}\ \text{with}\ m = n,\ a_j = r_j,\ k = 1\ \text{; since each}\ r_j \in \mathbb{R}_{>0}\ \text{, we have}\ r_j \ge 0\bigr)\\
&> 0
&&(\because\ r_1 \in \mathbb{R}_{>0})
\end{aligned}`),
      paragraph(["holds, so ", math(String.raw`\mathrm{tr}(A) \in \mathbb{R}_{>0}`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: exp_hermitian_is_positive_definite の (4) を、1 ブロック 1 主張に合わせて独立の主張にした。「標準基底ベクトルによる対角成分の表示」と書いていた行を、δ の性質と単位行列の左右の単位元への参照による成分の鎖にし、トレースが正の実数の包含であることを real_inclusion_preserves_finite_sum から示した。",
        "2026-11-04（Lean の通しの証明のゴールラインの確認）: 最後の鎖の「Σ r_k ≥ r_1」の根拠「k ≠ 1 の項は r_k > 0」は名前だけの根拠だったので、finite_sum_of_nonnegative_reals_is_at_least_each_term（m = n、a_j = r_j、k = 1）を引く形にした（主張と値は不変）。Lean の具体版は Ising2D.trace_of_positive_definite_is_positive（MathematicalTools/TraceConjugateTransposeAndPositiveDefiniteness/ClaimTraceOfPositiveDefiniteIsPositive.lean）。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_exp_of_negative_is_left_inverse",
    kind: "claim",
    title: { tex: String.raw`\exp(-A)\exp(A) = I` },
    labels: ["exp_of_negative_is_left_inverse"],
    lean: ["Ising2D.matrixExp_neg_mul_matrixExp", "Ising2D.neg_matrix_add_self_apply", "Ising2D.neg_matrix_mul_self_apply", "Ising2D.neg_matrix_add_self", "Ising2D.neg_matrix_mul_self_comm", "Ising2D.matExp_neg_mul_matExp_tensorPow"],
    statement: [
      paragraph(["The exponential is that of ", ref("def_exp"), ", the negation is that of ", ref("def_matrix_negation"), ", the matrix product is that of ", ref("mat_mult"), ", and the identity matrix ", math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`), " is that of ", ref("def_identity_matrix"), "."]),
      paragraph([
        "For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`\exp(-A)\exp(A) = I`),
      paragraph([
        "holds. ",
        math(String.raw`\exp`),
        " is the limit of the series of ",
        ref("def_exp"),
        " (the limit of the sequence in ",
        math(String.raw`\mathbb{R}`),
        " given by the norms of the differences between the partial sums and the value of ",
        math(String.raw`\exp`),
        "), and here we escape to ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      paragraph(["As a preparation, for ", math(String.raw`k, l \in \{1,\dots,n\}`), ","]),
      displayMath(String.raw`\begin{aligned}
((-A)A)_{kl}
&= \sum_{j=1}^{n} (-A)_{kj}\,A_{jl}
&&(\because\ \blkref{mat_mult})\\
&= \sum_{j=1}^{n} (-A_{kj})\,A_{jl}
&&(\because\ \blkref{def_matrix_negation}\ \text{applied to each term})\\
&= \sum_{j=1}^{n} \bigl((-1_{\mathbb{C}})A_{kj}\bigr)\,A_{jl}
&&(\because\ \blkref{multiply_by_minus_one}\ \text{applied to each term})\\
&= \sum_{j=1}^{n} \bigl(A_{kj}(-1_{\mathbb{C}})\bigr)\,A_{jl}
&&(\because\ \text{commutativity of multiplication applied to each term. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{j=1}^{n} A_{kj}\,\bigl((-1_{\mathbb{C}})A_{jl}\bigr)
&&(\because\ \text{associativity of multiplication applied to each term. }\blkref{complex_numbers_form_a_field})\\
&= \sum_{j=1}^{n} A_{kj}\,(-A_{jl})
&&(\because\ \blkref{multiply_by_minus_one}\ \text{applied to each term})\\
&= \sum_{j=1}^{n} A_{kj}\,(-A)_{jl}
&&(\because\ \blkref{def_matrix_negation}\ \text{applied to each term})\\
&= (A(-A))_{kl}
&&(\because\ \blkref{mat_mult})
\end{aligned}`),
      paragraph(["so ", math(String.raw`(-A)A = A(-A)`), "; moreover,"]),
      displayMath(String.raw`\begin{aligned}
((-A)+A)_{kl}
&= (-A)_{kl} + A_{kl}
&&(\because\ \blkref{def_matrix_sum})\\
&= (-A_{kl}) + A_{kl}
&&(\because\ \blkref{def_matrix_negation})\\
&= (-1_{\mathbb{C}})A_{kl} + A_{kl}
&&(\because\ \blkref{multiply_by_minus_one})\\
&= (-1_{\mathbb{C}})A_{kl} + 1_{\mathbb{C}}A_{kl}
&&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity. }\blkref{complex_numbers_form_a_field})\\
&= \bigl((-1_{\mathbb{C}}) + 1_{\mathbb{C}}\bigr)A_{kl}
&&(\because\ \text{distributivity. }\blkref{complex_numbers_form_a_field})\\
&= \bigl((-1,0) + (1,0)\bigr)A_{kl}
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= (-1+1,\ 0+0)\,A_{kl}
&&(\because\ \blkref{definition_of_cc}\ \text{ (the sum)})\\
&= (0,0)\,A_{kl}
&&(\because\ \mathbb{R}\ \text{: the arithmetic operations})\\
&= 0_{\mathbb{C}}\,A_{kl}
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero})\\
&= O_{kl}
&&(\because\ \blkref{def_zero_matrix})
\end{aligned}`),
      paragraph(["so ", math(String.raw`(-A)+A = O`), "."]),
      displayMath(String.raw`\begin{aligned}
\exp(-A)\exp(A)
&= \exp\bigl((-A)+A\bigr)
&&(\because\ \blkref{theorem_exp_product}\ \text{with}\ K = \mathbb{C}\ \text{, and the preparation:}\ (-A)A = A(-A))\\
&= \exp(O)
&&(\because\ \text{the preparation:}\ (-A)+A = O)\\
&= I
&&(\because\ \blkref{theorem_exp_zero})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 原文（Typst）に対応ブロックは無い。exp_hermitian_is_positive_definite の (1) の証明は exp(S/2)exp(-S/2) = I（右逆元）から可逆性を述べていたが、Bx = 0 ⇒ x = 0 に要るのは左逆元である。正定値性の主張を分けるときに、左逆元を与える独立の主張にした。下流（V^{(+)} と対称化した転送行列の正定値性）も B' := exp(-½S) をこれで得る。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_exp_of_hermitian_is_hermitian",
    kind: "claim",
    title: { text: "The exp of a Hermitian matrix is Hermitian" },
    labels: ["exp_of_hermitian_is_hermitian"],
    lean: ["Ising2D.matExp_conjTranspose_of_conjTranspose_eq", "Ising2D.tensorPow_pow_conjTranspose_of_conjTranspose_eq", "Ising2D.star_inv_factorial", "Ising2D.expPartialSum_conjTranspose_apply", "Ising2D.expPartialSum_conjTranspose"],
    statement: [
      paragraph(["The exponential and powers are those of ", ref("def_exp"), ", the conjugate transpose is that of ", ref("def_hermitian_positive_definite"), ", the matrix product is that of ", ref("mat_mult"), ", the sum and the scalar multiple are those of ", ref("def_matrix_sum"), " and ", ref("def_matrix_scalar_multiple"), ", and the norm and the convergence of sequences of matrices are those of ", ref("def_matrix_norm"), "."]),
      paragraph([
        "If ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`S \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfies ",
        math(String.raw`S^* = S`),
        ", then",
      ]),
      displayMath(String.raw`\exp(S)^* = \exp(S)`),
      paragraph([
        "holds. ",
        math(String.raw`\exp(S)`),
        " is the limit of the partial sums of ",
        ref("def_exp"),
        " (the limit of the sequence in ",
        math(String.raw`\mathbb{R}`),
        " given by the norms of the differences between the partial sums and ",
        math(String.raw`\exp(S)`),
        "), and here we escape to ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Write the identity matrix as ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        "). By ",
        ref("identity_matrix_is_positive_definite"),
        ", ",
        math(String.raw`I`),
        " is positive definite and hence Hermitian, so ",
        math(String.raw`I^* = I`),
        ".",
      ]),
      paragraph([
        "As a preparation, we show ",
        math(String.raw`SS^m = S^mS`),
        " for all ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        " by induction on ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`m = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
SS^0
&= SI
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I)\\
&= S
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= IS
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= S^0S
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I)
\end{aligned}`),
      paragraph(["Assuming that it holds for ", math(String.raw`m`), ","]),
      displayMath(String.raw`\begin{aligned}
SS^{m+1}
&= S(S^mS)
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA)\\
&= (SS^m)S
&&(\because\ \blkref{mat_mult_associative})\\
&= (S^mS)S
&&(\because\ \text{induction hypothesis})\\
&= S^{m+1}S
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA)
\end{aligned}`),
      paragraph([
        "Next, we show ",
        math(String.raw`(S^m)^* = S^m`),
        " for all ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        " by induction on ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`m = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(S^0)^*
&= I^*
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I)\\
&= I
&&(\because\ I^* = I)\\
&= S^0
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I)
\end{aligned}`),
      paragraph(["Assuming that it holds for ", math(String.raw`m`), ","]),
      displayMath(String.raw`\begin{aligned}
(S^{m+1})^*
&= (S^mS)^*
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA)\\
&= S^*(S^m)^*
&&(\because\ \blkref{star_preserves_norm_and_limits}\ (1)\ \text{, the first formula})\\
&= S(S^m)^*
&&(\because\ S^* = S)\\
&= SS^m
&&(\because\ \text{induction hypothesis})\\
&= S^mS
&&(\because\ \text{the preparation:}\ SS^m = S^mS)\\
&= S^{m+1}
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA)
\end{aligned}`),
      paragraph([
        "For ",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        ", put the partial sum ",
        math(String.raw`E_N := \sum_{m=0}^{N}\frac{1}{m!}S^m`),
        " (the partial sum of ",
        ref("def_exp"),
        " (1); the coefficients are ",
        math(String.raw`(1/m!)_{\mathbb{C}}`),
        ", ",
        ref("inclusion_rr_to_cc"),
        "). Applying ",
        ref("finite_sum_of_matrices_entrywise"),
        " and ",
        ref("def_matrix_scalar_multiple"),
        " to each term, we have ",
        math(String.raw`(E_N)_{kl} = \sum_{m=0}^{N}(1/m!)_{\mathbb{C}}\,(S^m)_{kl}`),
        " for ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
((E_N)^*)_{kl}
&= \overline{(E_N)_{lk}}
&&(\because\ \blkref{def_hermitian_positive_definite})\\
&= \overline{\textstyle\sum_{m=0}^{N}(1/m!)_{\mathbb{C}}\,(S^m)_{lk}}
&&(\because\ (E_N)_{lk}\ \text{: the formula for its entries})\\
&= \textstyle\sum_{m=0}^{N}\overline{(1/m!)_{\mathbb{C}}\,(S^m)_{lk}}
&&(\because\ \blkref{complex_conjugate_of_sum}\ \text{with}\ m = N+1)\\
&= \textstyle\sum_{m=0}^{N}\overline{(1/m!)_{\mathbb{C}}}\;\overline{(S^m)_{lk}}
&&(\because\ \blkref{complex_conjugate_of_product}\ \text{applied to each term})\\
&= \textstyle\sum_{m=0}^{N}(1/m!)_{\mathbb{C}}\,\overline{(S^m)_{lk}}
&&(\because\ \blkref{complex_conjugate_of_real_inclusion}\ \text{applied to each term})\\
&= \textstyle\sum_{m=0}^{N}(1/m!)_{\mathbb{C}}\,((S^m)^*)_{kl}
&&(\because\ \blkref{def_hermitian_positive_definite}\ \text{applied to each term})\\
&= \textstyle\sum_{m=0}^{N}(1/m!)_{\mathbb{C}}\,(S^m)_{kl}
&&(\because\ \text{the identity shown above,}\ (S^m)^* = S^m\ \text{, applied to each term})\\
&= (E_N)_{kl}
&&(\because\ (E_N)_{kl}\ \text{: the formula for its entries})
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`E_N^* = E_N`),
        " for all ",
        math(String.raw`N`),
        ". By ",
        ref("def_exp"),
        " (1), ",
        math(String.raw`E_N \to \exp(S)`),
        ", and by ",
        ref("star_preserves_norm_and_limits"),
        " (3), ",
        math(String.raw`E_N^* \to \exp(S)^*`),
        ". Since ",
        math(String.raw`E_N^* = E_N`),
        ", also ",
        math(String.raw`E_N \to \exp(S)^*`),
        ", and by ",
        ref("matrix_norm_triangle_inequality"),
        " (4) (uniqueness of limits), ",
        math(String.raw`\exp(S)^* = \exp(S)`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: exp_hermitian_is_positive_definite の (1) のエルミート性の段を、1 ブロック 1 主張に合わせて独立の主張にした。「積の共役転置を k 回繰り返す」を SS^m = S^mS と (S^m)^* = S^m の二つの帰納法に、「共役転置の線型性を和の各項へ」を部分和の成分の鎖にした。部分和の記号は def_exp に合わせて添字を N にした。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_exp_of_symmetric_is_symmetric",
    kind: "claim",
    title: { text: "The exp of a matrix invariant under transposition is invariant under transposition" },
    labels: ["exp_of_symmetric_is_symmetric"],
    lean: ["Ising2D.matExp_transpose_of_transpose_eq", "Ising2D.tensorPow_pow_transpose_of_transpose_eq", "Ising2D.expPartialSum_transpose_apply", "Ising2D.expPartialSum_transpose"],
    statement: [
      paragraph(["The exponential and powers are those of ", ref("def_exp"), ", the transpose is that of ", ref("def_matrix_transpose"), ", the matrix product is that of ", ref("mat_mult"), ", the sum and the scalar multiple are those of ", ref("def_matrix_sum"), " and ", ref("def_matrix_scalar_multiple"), ", and the norm and the convergence of sequences of matrices are those of ", ref("def_matrix_norm"), "."]),
      paragraph([
        "If ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`S \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfies ",
        math(String.raw`S^{\top} = S`),
        ", then",
      ]),
      displayMath(String.raw`\exp(S)^{\top} = \exp(S)`),
      paragraph([
        "holds. ",
        math(String.raw`\exp(S)`),
        " is the limit of the partial sums of ",
        ref("def_exp"),
        " (the limit of the sequence in ",
        math(String.raw`\mathbb{R}`),
        " given by the norms of the differences between the partial sums and ",
        math(String.raw`\exp(S)`),
        "), and here we escape to ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Write the identity matrix as ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        "). For ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(I^{\top})_{kl}
&= I_{lk}
&&(\because\ \blkref{def_matrix_transpose}\ (m \to n,\ B \to I,\ p \to k,\ q \to l\ \text{, substituted simultaneously}))\\
&= \delta_{lk}
&&(\because\ \blkref{def_identity_matrix}\ (i \to l,\ j \to k))\\
&= \delta_{kl}
&&(\because\ \blkref{def_kronecker_delta}\ \text{: the conditions}\ l = k\ \text{and}\ k = l\ \text{are the same})\\
&= I_{kl}
&&(\because\ \blkref{def_identity_matrix}\ (i \to k,\ j \to l))
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`I^{\top} = I`),
        ".",
      ]),
      paragraph([
        "As a preparation, we show ",
        math(String.raw`SS^m = S^mS`),
        " for all ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        " by induction on ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`m = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
SS^0
&= SI
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I)\\
&= S
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= IS
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= S^0S
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I)
\end{aligned}`),
      paragraph(["Assuming that it holds for ", math(String.raw`m`), ","]),
      displayMath(String.raw`\begin{aligned}
SS^{m+1}
&= S(S^mS)
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA)\\
&= (SS^m)S
&&(\because\ \blkref{mat_mult_associative})\\
&= (S^mS)S
&&(\because\ \text{induction hypothesis})\\
&= S^{m+1}S
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA)
\end{aligned}`),
      paragraph([
        "Next, we show ",
        math(String.raw`(S^m)^{\top} = S^m`),
        " for all ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        " by induction on ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`m = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(S^0)^{\top}
&= I^{\top}
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I)\\
&= I
&&(\because\ I^{\top} = I)\\
&= S^0
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I)
\end{aligned}`),
      paragraph(["Assuming that it holds for ", math(String.raw`m`), ","]),
      displayMath(String.raw`\begin{aligned}
(S^{m+1})^{\top}
&= (S^mS)^{\top}
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA)\\
&= S^{\top}(S^m)^{\top}
&&(\because\ \blkref{transpose_of_matrix_product}\ (m, n, p \to n,\ A \to S^m,\ B \to S\ \text{, substituted simultaneously}))\\
&= S(S^m)^{\top}
&&(\because\ S^{\top} = S)\\
&= SS^m
&&(\because\ \text{induction hypothesis})\\
&= S^mS
&&(\because\ \text{the preparation:}\ SS^m = S^mS)\\
&= S^{m+1}
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA)
\end{aligned}`),
      paragraph([
        "For ",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        ", put the partial sum ",
        math(String.raw`E_N := \sum_{m=0}^{N}\frac{1}{m!}S^m`),
        " (the partial sum of ",
        ref("def_exp"),
        " (1); the coefficients are ",
        math(String.raw`(1/m!)_{\mathbb{C}}`),
        ", ",
        ref("inclusion_rr_to_cc"),
        "). Applying ",
        ref("finite_sum_of_matrices_entrywise"),
        " and ",
        ref("def_matrix_scalar_multiple"),
        " to each term, we have ",
        math(String.raw`(E_N)_{kl} = \sum_{m=0}^{N}(1/m!)_{\mathbb{C}}\,(S^m)_{kl}`),
        " for ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
((E_N)^{\top})_{kl}
&= (E_N)_{lk}
&&(\because\ \blkref{def_matrix_transpose}\ (m \to n,\ B \to E_N,\ p \to k,\ q \to l\ \text{, substituted simultaneously}))\\
&= \textstyle\sum_{m=0}^{N}(1/m!)_{\mathbb{C}}\,(S^m)_{lk}
&&(\because\ (E_N)_{lk}\ \text{: the formula for its entries})\\
&= \textstyle\sum_{m=0}^{N}(1/m!)_{\mathbb{C}}\,((S^m)^{\top})_{kl}
&&(\because\ \blkref{def_matrix_transpose}\ (m \to n,\ B \to S^m,\ p \to k,\ q \to l)\ \text{applied to each term})\\
&= \textstyle\sum_{m=0}^{N}(1/m!)_{\mathbb{C}}\,(S^m)_{kl}
&&(\because\ \text{the identity shown above,}\ (S^m)^{\top} = S^m\ \text{, applied to each term})\\
&= (E_N)_{kl}
&&(\because\ (E_N)_{kl}\ \text{: the formula for its entries})
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`E_N^{\top} = E_N`),
        " for all ",
        math(String.raw`N`),
        ". By ",
        ref("def_exp"),
        " (1), ",
        math(String.raw`E_N \to \exp(S)`),
        ", and by ",
        ref("transpose_preserves_matrix_limits"),
        " (replacing ",
        math(String.raw`A_N`),
        " by ",
        math(String.raw`E_N`),
        " and ",
        math(String.raw`A`),
        " by ",
        math(String.raw`\exp(S)`),
        " simultaneously), ",
        math(String.raw`E_N^{\top} \to \exp(S)^{\top}`),
        ". Since ",
        math(String.raw`E_N^{\top} = E_N`),
        ", also ",
        math(String.raw`E_N \to \exp(S)^{\top}`),
        ", and by ",
        ref("matrix_norm_triangle_inequality"),
        " (4) (uniqueness of limits), ",
        math(String.raw`\exp(S)^{\top} = \exp(S)`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。W_is_real_symmetric_positive_definite の Step 2 が「実対称行列の冪は実対称で、def_exp の級数の部分和は実対称、star_preserves_norm_and_limits (3) と同じ議論（転置もノルムを保つ）から極限も実対称」と名前だけで述べていたので、そのうち転置で不変であることの側を主張に切り出した。手順は exp_of_hermitian_is_hermitian と同じで、共役転置の積の法則を transpose_of_matrix_product に替え、部分和の成分の 8 行の鎖からは複素共役の 3 行（complex_conjugate_of_sum・complex_conjugate_of_product・complex_conjugate_of_real_inclusion）を落とし、def_hermitian_positive_definite の 2 行を def_matrix_transpose に替えて 5 行にし、極限の段を transpose_preserves_matrix_limits に替えた。I^⊤ = I は本文に主張が無いので、証明の冒頭で成分の鎖として示した。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_claim_exp_of_real_symmetric_is_real_symmetric",
    kind: "claim",
    title: { text: "The exp of a real symmetric complex matrix is real symmetric" },
    labels: ["exp_of_real_symmetric_is_real_symmetric"],
    lean: ["Ising2D.exp_of_real_symmetric_is_real_symmetric"],
    statement: [
      paragraph([
        "If ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " is real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        "), then ",
        math(String.raw`\exp(A)`),
        " (",
        ref("def_exp"),
        ") is also real symmetric. ",
        math(String.raw`\exp(A)`),
        " is the limit of the partial sums of ",
        ref("def_exp"),
        " (the limit of the sequence in ",
        math(String.raw`\mathbb{R}`),
        " given by the norms of the differences between the partial sums and ",
        math(String.raw`\exp(A)`),
        "), and here we escape to ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
&A^* = A
&&\bigl(\because\ \blkref{real_symmetric_matrix_is_hermitian}\ (n \to n,\ A \to A)\bigr)\\
&A^{\top} = A
&&\bigl(\because\ \blkref{def_real_symmetric_complex_matrix}\bigr)\\
&\exp(A)^* = \exp(A)
&&\bigl(\because\ A^* = A,\ \blkref{exp_of_hermitian_is_hermitian}\ (n \to n,\ S \to A)\bigr)\\
&\exp(A)^{\top} = \exp(A)
&&\bigl(\because\ A^{\top} = A,\ \blkref{exp_of_symmetric_is_symmetric}\ (n \to n,\ S \to A)\bigr)
\end{aligned}`),
      paragraph([
        "From the last two equalities, by ",
        ref("hermitian_and_transpose_invariant_matrix_is_real_symmetric"),
        " (",
        math(String.raw`n \to n,\ A \to \exp(A)`),
        "), ",
        math(String.raw`\exp(A)`),
        " is real symmetric.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-05（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。W_is_real_symmetric_positive_definite の Step 2 が「実対称行列の冪は実対称で、def_exp の級数の部分和は実対称、star_preserves_norm_and_limits (3) と同じ議論（転置もノルムを保つ）から極限も実対称」と名前だけで述べていたので、主張に切り出した。極限で成分の実性が保たれることを ℝ の閉性から示す代わりに、実対称 ⟹ エルミートかつ転置で不変（real_symmetric_matrix_is_hermitian と定義）、エルミート性と転置での不変性を exp へ運ぶ（exp_of_hermitian_is_hermitian・exp_of_symmetric_is_symmetric）、エルミートかつ転置で不変 ⟹ 実対称（hermitian_and_transpose_invariant_matrix_is_real_symmetric）の順に引く。",
      ],
    },
  },

  {
    id: "eigenvalues_of_V_013_claim_exp_hermitian_positive_definite",
    kind: "claim",
    origin: { path: SRC, ordinal: 15 },
    title: { tex: String.raw`\text{The } \exp \text{ of a Hermitian matrix is positive definite}` },
    labels: ["exp_hermitian_is_positive_definite"],
    lean: ["Ising2D.posDef_exp_of_isHermitian"],
    statement: [
      paragraph(["The exponential is that of ", ref("def_exp"), ", the conjugate transpose and positive definiteness are those of ", ref("def_hermitian_positive_definite"), ", and the scalar multiple is that of ", ref("def_matrix_scalar_multiple"), "."]),
      paragraph([
        "If ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`S \in \mathrm{Mat}(n,\mathbb{C})`),
        " satisfies ",
        math(String.raw`S^* = S`),
        ", then ",
        math(String.raw`\exp(S)`),
        " is positive definite (by the definition of positive definiteness, it is in particular Hermitian). ",
        math(String.raw`\exp`),
        " is the limit of the series of ",
        ref("def_exp"),
        ", and here we escape to ",
        math(String.raw`\mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Put ",
        math(String.raw`H := (1/2)_{\mathbb{C}}\,S`),
        " (",
        ref("inclusion_rr_to_cc"),
        "), ",
        math(String.raw`T := \exp(H)`),
        ", ",
        math(String.raw`T' := \exp(-H)`),
        ", and ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        ". By ",
        ref("real_multiple_of_hermitian_is_hermitian"),
        " with ",
        math(String.raw`\alpha = 1/2`),
        ", ",
        math(String.raw`H^* = H`),
        "; applying ",
        ref("exp_of_hermitian_is_hermitian"),
        " to ",
        math(String.raw`H`),
        ", ",
        math(String.raw`T^* = T`),
        "; and applying ",
        ref("exp_of_negative_is_left_inverse"),
        " to ",
        math(String.raw`H`),
        ", ",
        math(String.raw`T'T = I`),
        ". Moreover, for ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(H+H)_{kl}
&= H_{kl} + H_{kl}
&&(\because\ \blkref{def_matrix_sum})\\
&= (1/2)_{\mathbb{C}}S_{kl} + (1/2)_{\mathbb{C}}S_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple})\\
&= \bigl((1/2)_{\mathbb{C}} + (1/2)_{\mathbb{C}}\bigr)S_{kl}
&&(\because\ \text{distributivity. }\blkref{complex_numbers_form_a_field})\\
&= \bigl((1/2,0) + (1/2,0)\bigr)S_{kl}
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= (1/2+1/2,\ 0+0)\,S_{kl}
&&(\because\ \blkref{definition_of_cc}\ \text{ (the sum)})\\
&= (1,0)\,S_{kl}
&&(\because\ \mathbb{R}\ \text{: the arithmetic operations})\\
&= 1_{\mathbb{C}}S_{kl}
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= S_{kl}
&&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity. }\blkref{complex_numbers_form_a_field})
\end{aligned}`),
      paragraph(["so ", math(String.raw`H+H = S`), "."]),
      displayMath(String.raw`\begin{aligned}
\exp(S)
&= \exp(H+H)
&&(\because\ H+H = S)\\
&= \exp(H)\exp(H)
&&(\because\ \blkref{theorem_exp_product}\ \text{with}\ K = \mathbb{C}\ \text{, and}\ HH = HH)\\
&= TT
&&(\because\ T\ \text{: its definition})\\
&= T^*T
&&(\because\ T^* = T)\\
&= T^*(IT)
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`),
      paragraph([
        "By ",
        ref("identity_matrix_is_positive_definite"),
        ", ",
        math(String.raw`I`),
        " is positive definite, and since ",
        math(String.raw`T'T = I`),
        ", by ",
        ref("congruence_preserves_positive_definite"),
        " with ",
        math(String.raw`A = I`),
        ", ",
        math(String.raw`B = T`),
        ", ",
        math(String.raw`B' = T'`),
        ", ",
        math(String.raw`T^*(IT)`),
        " is positive definite. By the chain above, ",
        math(String.raw`\exp(S) = T^*(IT)`),
        ", so ",
        math(String.raw`\exp(S)`),
        " is positive definite.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-05 の式変形統一で、共役転置・可換な行列指数の積・零行列の指数への後置き参照を、実際に適用する各等号の行末へ移した。内容・式変形・根拠・参照は変えていない。",
        "2026-11-01: SageMath の検算（sagemath/check/exp_hermitian_is_positive_definite/ ほか）を付けるときに、四つの主張を束ねていたブロックを 1 ブロック 1 主張に分けた。(2) は congruence_preserves_positive_definite、(3) は positive_real_multiple_preserves_positive_definite、(4) は trace_of_positive_definite_is_positive、(1) のエルミート性は exp_of_hermitian_is_hermitian へ移し、このブロックは (1) の正定値性だけを述べる。証明は exp(S) = T^*(IT) と書いて congruence_preserves_positive_definite を A = I に当てはめる形にした。x^*Ax の「n×1 行列へ積の共役転置を適用」と、右逆元からの可逆性を、def_conjugate_bilinear_value の成分の和と左逆元（exp_of_negative_is_left_inverse）に直した。",
      ],
    },
  },
]);
