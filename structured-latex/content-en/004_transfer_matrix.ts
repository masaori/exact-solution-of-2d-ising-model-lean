import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

export default defineBlocks([
  {
    id: "heading_transfer_matrix",
    kind: "heading",
    level: 2,
    origin: { path: "_old/typst/main.typ", ordinal: 6 },
    title: { text: "Correspondence between matrices and linear maps, and the exponential of diagonal matrices" },
    labels: [],
  },

  {
    id: "transfer_matrix_005_definition_end_isomorphism",
    kind: "definition",
    origin: {
      path: "_old/typst/parts/004_転送行列/004_definition_EndFとMat2Cテンソル積Mの同型.typ",
      ordinal: 5,
    },
    title: { tex: String.raw`\mathbf{end}: \mathrm{Mat}(2^M,\mathbb{C}) \to \mathrm{End}(\mathcal{F})` },
    labels: ["def_end_iso"],
    lean: ["Ising2D.endMap", "Ising2D.endTheta", "Ising2D.endBasisVec", "Ising2D.endBasisMat"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ", and set",
      ]),
      displayMath(String.raw`\mathcal{F} := \mathbb{C}^{2^M}`),
      paragraph([
        "(the set of all ",
        math(String.raw`2^M`),
        "-dimensional column vectors; it is the space in which the Kronecker product ",
        math(String.raw`v_1\boxtimes\cdots\boxtimes v_M`),
        " of ",
        ref("def_kronecker"),
        " lives). Let the standard basis of ",
        math(String.raw`\mathbb{C}^2`),
        " be ",
        math(String.raw`e_1 := (1,0),\ e_2 := (0,1)`),
        ", and let the matrix units of ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " be ",
        math(String.raw`E_{ij}`),
        " (the ",
        math(String.raw`(i,j)`),
        " entry is ",
        math(String.raw`1`),
        " and the other entries are ",
        math(String.raw`0`),
        "; ",
        math(String.raw`i,j\in\{1,2\}`),
        "). For elements ",
        math(String.raw`I=(i_1,\dots,i_M),\ J=(j_1,\dots,j_M)`),
        " of the multi-index set ",
        math(String.raw`\mathcal{I} := \{1,2\}^M`),
        ", set",
      ]),
      displayMath(
        String.raw`f_I := e_{i_1}\boxtimes\cdots\boxtimes e_{i_M} \in \mathcal{F}, \qquad
E_{I,J} := E_{i_1j_1}\boxtimes\cdots\boxtimes E_{i_Mj_M} \in \mathrm{Mat}(2^M,\mathbb{C})`,
      ),
      paragraph([
        "(the Kronecker products of ",
        ref("def_kronecker"),
        "; ",
        math(String.raw`f_I \in \mathbb{C}^{2^M}`),
        " is a column vector, and ",
        math(String.raw`E_{I,J} \in \mathrm{Mat}(2^M,\mathbb{C})`),
        " is a complex matrix of order ",
        math(String.raw`2^M`),
        "). By ",
        ref("tensor_basis"),
        " (2) and (1), ",
        math(String.raw`(f_I)_{I\in\mathcal{I}}`),
        " is a ",
        math(String.raw`\mathbb{C}`),
        "-basis of ",
        math(String.raw`\mathcal{F}`),
        " (",
        math(String.raw`\dim_{\mathbb{C}}\mathcal{F} = 2^M`),
        "), and ",
        math(String.raw`(E_{I,J})_{I,J\in\mathcal{I}}`),
        " is a ",
        math(String.raw`\mathbb{C}`),
        "-basis of ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " (",
        math(String.raw`\dim_{\mathbb{C}} = 4^M`),
        "). Further, let ",
        math(String.raw`\Theta_{I,J} \in \mathrm{End}(\mathcal{F})`),
        " be determined by its values on the basis ",
        math(String.raw`(f_K)_{K\in\mathcal{I}}`),
      ]),
      displayMath(
        String.raw`\Theta_{I,J}(f_K) := \begin{cases} f_I & (K=J) \\ 0 & (K\neq J)\end{cases}`,
      ),
      paragraph([
        "as a ",
        math(String.raw`\mathbb{C}`),
        "-linear map (giving the values on a basis determines a linear map uniquely). Then let ",
        math(String.raw`\mathbf{end}`),
        " be the map obtained by setting, on the basis ",
        math(String.raw`(E_{I,J})`),
        ",",
      ]),
      displayMath(
        String.raw`\mathbf{end}(E_{I,J}) := \Theta_{I,J} \qquad (I,J\in\mathcal{I})`,
      ),
      paragraph([
        "and extending ",
        math(String.raw`\mathbb{C}`),
        "-linearly:",
      ]),
      displayMath(
        String.raw`\mathbf{end}: \mathrm{Mat}(2^M,\mathbb{C}) \to \mathrm{End}(\mathcal{F})`,
      ),
      paragraph([
        "(",
        "that this map is a bijection preserving products and the identity matrix is shown by an entrywise computation in the claim immediately following). The action ",
        math(String.raw`Af`),
        " (",
        math(String.raw`f\in\mathcal{F}`),
        ") of ",
        math(String.raw`A \in \mathrm{Mat}(2^M,\mathbb{C})`),
        " on ",
        math(String.raw`\mathcal{F}`),
        " always means ",
        math(String.raw`(\mathbf{end}(A))(f)`),
        " from now on.",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ、(C^2)^{⊗M} を数ベクトル空間 C^{2^M} へ、A_1⊗⋯⊗A_M 型の積を <def_kronecker> のクロネッカー積 A_1⊠⋯⊠A_M へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "原文は「End(F) と Mat(2,C)^{⊗M} の線型同型写像を一つ取る」としか書いていないが、" +
          "任意に取った線型同型では積・単位元が保たれず、<V1_restriction_to_eigenspaces> の証明" +
          "（ε の作用と exp の級数を交換する）が成立しない。そこで、正準な単位的 C-代数同型を" +
          "具体的に構成する形に書き換えた（正しさに必要な事項なので statement に置く）。",
        "写像の向きも原文は End(F) → Mat(2,C)^{⊗M} だが、原文の <V1_restriction_to_eigenspaces> は " +
          "end(V_1)|_{F^{(±)}} と、Mat(2,C)^{⊗M} の元 V_1 に end を適用して F 上の写像として制限している。" +
          "向きが逆でなければ型が合わないため、Mat(2,C)^{⊗M} → End(F) に訂正した。",
        "Mat(2,C)^{⊗M} 上の exp（<def_transfer_matrix_symbols> の V_1, V_2 で使われている）は、" +
          "どの位相での級数か原文に書かれていない。ここで end による移送として定義を与えた。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。V_1, V_2 のパウリ行列表示の証明が基底 f_I と行列の作用を使うため、転送行列の章の冒頭（サイトごとの Pauli 行列族の直後）へ移した。内容は変えていない。",
      ],
    },
  },

  {
    id: "transfer_matrix_definition_diagonal_matrix",
    kind: "definition",
    title: { text: "Diagonal matrix" },
    labels: ["def_diagonal_matrix"],
    lean: ["Ising2D.eq_diagonal_of_offDiag_eq_zero"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`D \in \mathrm{Mat}(n,\mathbb{C})`),
        " (notation of ",
        ref("mat_mult"),
        "). If for all ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
      ]),
      displayMath(String.raw`k \neq l \ \Longrightarrow\ D_{kl} = 0_{\mathbb{C}}`),
      paragraph([
        "holds, we call ",
        math(String.raw`D`),
        " a diagonal matrix. We call ",
        math(String.raw`D_{kk}`),
        " (",
        math(String.raw`k \in \{1,\dots,n\}`),
        ") the diagonal entries of ",
        math(String.raw`D`),
        ". Here ",
        math(String.raw`0_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。対角行列の意味は exp_of_diagonal_matrix の主張の括弧書きにしかなく、sigma_z_diagonal_action と下流の三か所が同じ語を使っていたので、定義のブロックにした。",
      ],
    },
  },

  {
    id: "transfer_matrix_claim_column_matrix_times_diagonal_matrix_scales_columns",
    kind: "claim",
    title: { text: "Multiplying a matrix formed from columns by a diagonal matrix on the right multiplies each column by the corresponding diagonal entry" },
    labels: ["column_matrix_times_diagonal_matrix_scales_columns"],
    lean: ["Ising2D.cols_mul_diagonal_matrix", "Ising2D.column_entry_mul_offdiag_eq_zero"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n, p \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`b_1,\dots,b_p \in \mathbb{C}^n`),
        ", and let ",
        math(String.raw`D \in \mathrm{Mat}(p,\mathbb{C})`),
        " be a diagonal matrix (",
        ref("def_diagonal_matrix"),
        "). Here ",
        math(String.raw`\left[\,b_1\ \cdots\ b_p\,\right] \in \mathrm{Mat}(n,p,\mathbb{C})`),
        " is the matrix formed from columns of ",
        ref("def_column_matrix"),
        " (the ",
        math(String.raw`j`),
        "-th entry of the ",
        math(String.raw`k`),
        "-th column is ",
        math(String.raw`(b_k)_j`),
        "), the product is that of ",
        ref("mat_mult"),
        ", and ",
        math(String.raw`D_{kk}\,b_k \in \mathbb{C}^n`),
        " is the scalar multiple of ",
        ref("def_matrix_scalar_multiple"),
        ". Then",
      ]),
      displayMath(String.raw`\left[\,b_1\ \cdots\ b_p\,\right] D
= \left[\,D_{11}\,b_1\ \cdots\ D_{pp}\,b_p\,\right]`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(n,p,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`i \in \{1,\dots,n\}`),
        " and ",
        math(String.raw`k \in \{1,\dots,p\}`),
        ". First, for ",
        math(String.raw`j \in \{1,\dots,p\}`),
        " with ",
        math(String.raw`j \neq k`),
        ", we establish the following.",
      ]),
      displayMath(String.raw`\begin{aligned}
(b_j)_i\,D_{jk}
&= (b_j)_i\,0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_diagonal_matrix}\ (n \to p,\ k \to j,\ l \to k)\ \text{, the implication}\ j \neq k \Rightarrow D_{jk} = 0_{\mathbb{C}}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to (b_j)_i)\bigr)
\end{aligned}`),
      paragraph(["Using this,"]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\left[\,b_1\ \cdots\ b_p\,\right] D\Bigr)_{ik}
&= \sum_{j=1}^{p} \Bigl(\left[\,b_1\ \cdots\ b_p\,\right]\Bigr)_{ij}\,D_{jk}
&&\bigl(\because\ \blkref{mat_mult}\ (m \to n,\ n \to p,\ p \to p,\ A \to \left[\,b_1\ \cdots\ b_p\,\right],\ B \to D)\ \text{, entries of the product}\bigr)\\
&= \sum_{j=1}^{p} (b_j)_i\,D_{jk}
&&\bigl(\because\ \blkref{def_column_matrix}\ \text{, the definition of the entries of the matrix formed from columns, applied to each term}\bigr)\\
&= (b_k)_i\,D_{kk}
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (m \to p,\ n \to k,\ z_j \to (b_j)_i\,D_{jk})\ \text{and the terms with}\ j \neq k\ \text{above}\bigr)\\
&= D_{kk}\,(b_k)_i
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{, commutativity of multiplication})\\
&= \bigl(D_{kk}\,b_k\bigr)_i
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ (m \to n,\ n \to 1,\ a \to D_{kk},\ A \to b_k,\ (i, j) \to (i, 1))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\left[\,D_{11}\,b_1\ \cdots\ D_{pp}\,b_p\,\right]\Bigr)_{ik}
&&\bigl(\because\ \blkref{def_column_matrix}\ \text{, the definition of the entries of the matrix formed from columns, from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11: 原文（Typst）に対応ブロックは無い。diagonalization_check_P_D の Step 2 の最後の行が「Ď の右乗が列ごとのスカラー倍」を名前だけで根拠にしていたので、引けるように足した。",
      ],
    },
  },

  {
    id: "bridge_003_claim_exp_of_diagonal",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 5 },
    title: { text: "Exponential of a diagonal matrix" },
    labels: ["exp_of_diagonal_matrix"],
    lean: ["Ising2D.matrixExp_diagonal_apply", "Ising2D.matrixExp_diagonal"],
    statement: [
      paragraph(["The matrix product is that of ", ref("mat_mult"), ", the operations on complex entries are those of ", ref("complex_numbers_form_a_field"), ", and the real coefficients ", math(String.raw`1/p!`), " (", math(String.raw`p \in \mathbb{Z}_{\ge 0}`), ") of the partial sums of the exponential series are included into the complex numbers by ", ref("inclusion_rr_to_cc"), "."]),
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`D \in \mathrm{Mat}(n,\mathbb{C})`),
        " be a diagonal matrix (",
        ref("def_diagonal_matrix"),
        "), and for ",
        math(String.raw`k \in \{1,\dots,n\}`),
        " denote its diagonal entries by ",
        math(String.raw`d_k := D_{kk}`),
        ". Then for all ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
      ]),
      displayMath(
        String.raw`\exp(D)_{kl} = \begin{cases} \exp(d_k) & (k = l) \\ 0 & (k \neq l)\end{cases}`,
      ),
      paragraph([
        "that is, ",
        math(String.raw`\exp(D)`),
        " is also a diagonal matrix, with diagonal entries ",
        math(String.raw`\exp(d_k)`),
        ". The ",
        math(String.raw`\exp`),
        " on the left-hand side is the matrix exp of ",
        ref("def_exp"),
        " (1), and the ",
        math(String.raw`\exp`),
        " on the right-hand side is the exp of complex numbers of ",
        ref("def_scalar_exp"),
        "; both are quantities determined by limits. Moreover, the values of the absolute values in the proof lie in ",
        math(String.raw`\mathbb{R}_{\ge 0}`),
        " (",
        ref("def_complex_absolute_value"),
        "), and convergence of sequences in ",
        math(String.raw`\mathbb{C}`),
        " is convergence of sequences of real numbers. For these reasons (limits), we escape to ",
        math(String.raw`\mathbb{R}`),
        " here.",
      ]),
    ],
    proof: [
      paragraph([
        "In the proof, ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        " are as in the claim, ",
        math(String.raw`p, N \in \mathbb{Z}_{\ge 0}`),
        ", powers of numbers are given by ",
        math(String.raw`d_k^{\,0} := 1_{\mathbb{C}}`),
        " and ",
        math(String.raw`d_k^{\,p+1} := d_k^{\,p}\,d_k`),
        ", and powers of matrices by ",
        math(String.raw`D^0 := I`),
        " and ",
        math(String.raw`D^{p+1} := D^p D`),
        " of ",
        ref("def_exp"),
        ". Since we use ",
        ref("def_exp"),
        " with ",
        math(String.raw`K := \mathbb{C}`),
        ", its identity matrix ",
        math(String.raw`I`),
        " is ",
        math(String.raw`I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " of ",
        ref("def_identity_matrix"),
        ", and ",
        math(String.raw`\delta_{kl}`),
        " is that of ",
        ref("def_kronecker_delta"),
        ". Set",
      ]),
      displayMath(String.raw`S_N := \sum_{p=0}^{N}\frac{1}{p!}D^p \in \mathrm{Mat}(n,\mathbb{C})`),
      paragraph(["for the partial sums."]),
      paragraph([
        "Intermediate goal: products of diagonal matrices. Let ",
        math(String.raw`P, Q \in \mathrm{Mat}(n,\mathbb{C})`),
        " be diagonal matrices. When ",
        math(String.raw`k \neq l`),
      ]),
      displayMath(
        String.raw`\begin{aligned}
(PQ)_{kl}
&= \sum_{j=1}^{n} P_{kj}Q_{jl}
   \quad (\because \blkref{mat_mult}) \\
&= P_{kk}Q_{kl}
   \quad (\because j \neq k \text{ in the other terms, where } P_{kj} = 0\text{. }\blkref{complex_zero_times_is_zero}\text{, }\blkref{finite_sum_with_single_nonzero_term}) \\
&= 0
   \quad (\because k \neq l \text{ gives } Q_{kl} = 0\text{. }\blkref{complex_times_zero_is_zero})
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
(PQ)_{kk}
&= \sum_{j=1}^{n} P_{kj}Q_{jk}
   \quad (\because \blkref{mat_mult}) \\
&= P_{kk}Q_{kk}
   \quad (\because j \neq k \text{ in the other terms, where } P_{kj} = 0\text{. }\blkref{complex_zero_times_is_zero}\text{, }\blkref{finite_sum_with_single_nonzero_term})
\end{aligned}`,
      ),
      paragraph(["hold. That is, a product of diagonal matrices is a diagonal matrix, and its diagonal entries are the products of the diagonal entries."]),
      paragraph([
        "Intermediate goal: powers of a diagonal matrix. We show \"",
        math(String.raw`D^p`),
        " is a diagonal matrix and ",
        math(String.raw`(D^p)_{kk} = d_k^{\,p}`),
        "\" by induction on ",
        math(String.raw`p`),
        ". For ",
        math(String.raw`p = 0`),
        ", when ",
        math(String.raw`k \neq l`),
      ]),
      displayMath(
        String.raw`\begin{aligned}
(D^0)_{kl}
&= \left(I_{\mathrm{Mat}(n,\mathbb{C})}\right)_{kl}
   \quad (\because D^0 := I\text{; }\blkref{def_exp}) \\
&= \delta_{kl}
   \quad (\because \blkref{def_identity_matrix}) \\
&= 0_{\mathbb{C}}
   \quad (\because k \neq l\text{; }\blkref{def_kronecker_delta})
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
(D^0)_{kk}
&= \left(I_{\mathrm{Mat}(n,\mathbb{C})}\right)_{kk}
   \quad (\because D^0 := I\text{; }\blkref{def_exp}) \\
&= \delta_{kk}
   \quad (\because \blkref{def_identity_matrix}) \\
&= 1_{\mathbb{C}}
   \quad (\because k = k\text{; }\blkref{def_kronecker_delta}) \\
&= d_k^{\,0}
   \quad (\because d_k^{\,0} := 1_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph([
        "hold. Assume that it holds for ",
        math(String.raw`p`),
        ". When ",
        math(String.raw`k \neq l`),
      ]),
      displayMath(
        String.raw`\begin{aligned}
(D^{p+1})_{kl}
&= (D^p D)_{kl}
   \quad (\because D^{p+1} := D^p D\text{; }\blkref{def_exp}) \\
&= 0
   \quad (\because D^p \text{ is a diagonal matrix (induction hypothesis), and we apply the product of diagonal matrices above with } P := D^p,\ Q := D \text{ })
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
(D^{p+1})_{kk}
&= (D^p D)_{kk}
   \quad (\because D^{p+1} := D^p D\text{; }\blkref{def_exp}) \\
&= (D^p)_{kk}\,D_{kk}
   \quad (\because D^p \text{ is a diagonal matrix (induction hypothesis), and we apply the product of diagonal matrices above with } P := D^p,\ Q := D \text{ }) \\
&= d_k^{\,p}\,D_{kk}
   \quad (\because \text{induction hypothesis}) \\
&= d_k^{\,p}\,d_k
   \quad (\because d_k := D_{kk}) \\
&= d_k^{\,p+1}
   \quad (\because d_k^{\,p+1} := d_k^{\,p}\,d_k)
\end{aligned}`,
      ),
      paragraph(["hold."]),
      paragraph([
        "Intermediate goal: entries of the partial sums of the exponential series.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(S_N)_{kk}
&= \left(\sum_{p=0}^{N}\frac{1}{p!}D^p\right)_{kk}
   \quad (\because S_N\ \text{as defined}) \\
&= \sum_{p=0}^{N}\left(\frac{1}{p!}D^p\right)_{kk}
   \quad (\because \blkref{finite_sum_of_matrices_entrywise}) \\
&= \sum_{p=0}^{N}\frac{1}{p!}(D^p)_{kk}
   \quad (\because \blkref{def_matrix_scalar_multiple}\ \text{applied to each term simultaneously}) \\
&= \sum_{p=0}^{N}\frac{d_k^{\,p}}{p!}
   \quad (\because \text{applying the powers of a diagonal matrix above to each term})
\end{aligned}`,
      ),
      paragraph(["When ", math(String.raw`k \neq l`), ","]),
      displayMath(
        String.raw`\begin{aligned}
(S_N)_{kl}
&= \left(\sum_{p=0}^{N}\frac{1}{p!}D^p\right)_{kl}
   \quad (\because S_N\ \text{as defined}) \\
&= \sum_{p=0}^{N}\left(\frac{1}{p!}D^p\right)_{kl}
   \quad (\because \blkref{finite_sum_of_matrices_entrywise}) \\
&= \sum_{p=0}^{N}\frac{1}{p!}(D^p)_{kl}
   \quad (\because \blkref{def_matrix_scalar_multiple}\ \text{applied to each term simultaneously}) \\
&= \sum_{p=0}^{N}\frac{1}{p!}\cdot 0
   \quad (\because \text{by the powers of a diagonal matrix above, } D^p \text{ is a diagonal matrix}) \\
&= 0
   \quad (\because \blkref{complex_times_zero_is_zero}\ \text{applied to each term. }\blkref{finite_sum_of_complex_zeros})
\end{aligned}`,
      ),
      paragraph([
        "Intermediate goal: the limit. By ",
        ref("def_exp"),
        " (1), ",
        math(String.raw`\exp(D) = \sum_{p=0}^{\infty}\frac{1}{p!}D^p`),
        ", so applying ",
        ref("exp_converges"),
        " (1b) to ",
        math(String.raw`A = D`),
        " shows that, for all ",
        math(String.raw`(k,l)`),
        ", in the sense of convergence of sequences in ",
        math(String.raw`\mathbb{C}`),
        " of ",
        ref("def_matrix_norm"),
        ",",
      ]),
      displayMath(String.raw`(S_N)_{kl} \to \exp(D)_{kl} \quad (N \to \infty)`),
      paragraph([
        "holds. When ",
        math(String.raw`k \neq l`),
        ", for ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|(S_N)_{kl} - 0\right|
&= |0 - 0|
   \quad (\because \text{entries of the partial sums above: } (S_N)_{kl} = 0) \\
&= |0|
   \quad (\because \blkref{complex_minus_zero_is_self}\ (z \to 0_{\mathbb{C}})) \\
&= 0
   \quad (\because \blkref{abs_basic_properties}\text{ (2)}) \\
&\to 0 \quad (N \to \infty)
   \quad (\because \text{a sequence of real numbers each of whose terms is } 0 \text{ })
\end{aligned}`,
      ),
      paragraph([
        "and this is ",
        math(String.raw`(S_N)_{kl} \to 0`),
        " in the sense of convergence of sequences in ",
        math(String.raw`\mathbb{C}`),
        " of ",
        ref("def_matrix_norm"),
        ". Hence",
      ]),
      displayMath(
        String.raw`\exp(D)_{kl} = 0
   \quad (\because \blkref{scalar_limit_is_unique}\text{ with the field } \mathbb{C}\text{, the sequence } \bigl((S_N)_{kl}\bigr)_{N}\text{, }a := \exp(D)_{kl}\text{, }a' := 0 \text{; the two convergences above})`,
      ),
      paragraph([
        "holds. When ",
        math(String.raw`k = l`),
        ", for ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|(S_N)_{kk} - \exp(d_k)\right|
&= \left|\sum_{p=0}^{N}\frac{d_k^{\,p}}{p!} - \exp(d_k)\right|
   \quad (\because \text{entries of the partial sums above}) \\
&\to 0 \quad (N \to \infty)
   \quad (\because \blkref{scalar_exp_is_limit_of_partial_sums}\text{ with the field } \mathbb{C}\text{ and }x := d_k \text{ })
\end{aligned}`,
      ),
      paragraph([
        "and this is ",
        math(String.raw`(S_N)_{kk} \to \exp(d_k)`),
        " in the sense of convergence of sequences in ",
        math(String.raw`\mathbb{C}`),
        " of ",
        ref("def_matrix_norm"),
        ". Hence",
      ]),
      displayMath(
        String.raw`\exp(D)_{kk} = \exp(d_k)
   \quad (\because \blkref{scalar_limit_is_unique}\text{ with the field } \mathbb{C}\text{, the sequence } \bigl((S_N)_{kk}\bigr)_{N}\text{, }a := \exp(D)_{kk}\text{, }a' := \exp(d_k) \text{; the two convergences above})`,
      ),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。分配関数の転送行列の章から転送行列の章へ移した。Step 1〜3 の番号を中間目標の名前（対角行列の積と冪・指数級数の部分和・極限）へ変えた。",
        "2026-11-01: SageMath の検算（sagemath/check/exp_of_diagonal_matrix/）を付けるにあたり、証明を書き直した。冪の帰納法（基底と帰納の段）と、極限から成分を決める段を、根拠付きの鎖にした。対角成分の極限の根拠を、実数の級数の収束（labels: real_exp_series_converges）を複素数へ流用する書き方から、数の exp が部分和の極限であること（labels: scalar_exp_is_limit_of_partial_sums）と数の列の極限の一意性（labels: scalar_limit_is_unique。このとき足した）へ替えた。部分和の記号を E_K から S_N へ替えた（行列単位 E_{I,J} との衝突と、体 K との衝突を避けるため）。両辺の exp が極限で定まり、ℝ へ脱出していることを主張に書いた。",
        "2026-11-02: 冪の帰納法の基底の 2 本の鎖で、名前だけの根拠「単位行列の非対角成分」「単位行列の対角成分」を、def_identity_matrix（I_{Mat(n,C)} の成分は δ）と def_kronecker_delta（δ の値）の 2 段に割ってラベル参照に替えた。def_exp の I がこの I_{Mat(n,C)} であることと、d_k^0 := 1_C を証明の冒頭に書いた。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 非対角成分の極限の鎖の 2 行目の名前だけの根拠「0 − 0 = 0」（ℂ の 0_C − 0_C = 0_C）を、足した主張 complex_minus_zero_is_self（z → 0_C）の参照に替えた（式と主張は不変）。",
      ],
    },
  },
  {
    id: "transfer_matrix_005b_claim_end_is_algebra_isomorphism",
    kind: "claim",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 5 },
    title: { tex: String.raw`\mathbf{end} \text{ is an isomorphism of unital } \mathbb{C}\text{-algebras}` },
    labels: ["end_is_algebra_isomorphism"],
    lean: ["Ising2D.end_is_algebra_isomorphism"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mathbf{end}`),
        " of ",
        ref("def_end_iso"),
        ", the following hold.",
      ]),
      list([
        [
          "(1) ",
          math(String.raw`\mathbf{end}`),
          " is a ",
          math(String.raw`\mathbb{C}`),
          "-linear isomorphism (a bijection).",
        ],
        [
          "(2) ",
          math(String.raw`\mathbf{end}(AB) = \mathbf{end}(A)\circ\mathbf{end}(B)`),
          " (",
          math(String.raw`A,B\in\mathrm{Mat}(2^M,\mathbb{C})`),
          ").",
        ],
        [
          "(3) ",
          math(String.raw`\mathbf{end}\!\left(I_{\mathrm{Mat}(2^M,\mathbb{C})}\right) = \mathrm{id}_{\mathcal{F}}`),
          ".",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "The notation is that of ",
        ref("def_end_iso"),
        ". For multi-indices ",
        math(String.raw`I,J\in\mathcal{I}=\{1,2\}^M`),
        ", set ",
        math(String.raw`\delta_{I,J} := 1`),
        " (",
        math(String.raw`I=J`),
        ") and ",
        math(String.raw`0`),
        " (",
        math(String.raw`I\neq J`),
        "). Define ",
        math(String.raw`\delta_{i,j}`),
        " for the components in the same way; then, since ",
        math(String.raw`I=J \iff \forall m,\ i_m=j_m`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta_{I,J}
&=\prod_{m=1}^{M}\delta_{i_m,j_m}
&&(\because\ I=J\iff\forall m,\ i_m=j_m\text{ and }\delta\text{ as defined}).
\end{aligned}`),
      paragraph([
        "Step 1: ",
        math(String.raw`(\Theta_{I,J})_{I,J\in\mathcal{I}}`),
        " is a ",
        math(String.raw`\mathbb{C}`),
        "-basis of ",
        math(String.raw`\mathrm{End}(\mathcal{F})`),
        ". First, spanning: take an arbitrary ",
        math(String.raw`T\in\mathrm{End}(\mathcal{F})`),
        " and its representation ",
        math(String.raw`T(f_J) = \sum_{I\in\mathcal{I}} t_{I,J} f_I`),
        " in the basis ",
        math(String.raw`(f_I)`),
        " (",
        math(String.raw`t_{I,J}\in\mathbb{C}`),
        " are unique); then for any ",
        math(String.raw`K\in\mathcal{I}`),
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sum_{I,J\in\mathcal{I}} t_{I,J}\Theta_{I,J}\right)(f_K)
&= \sum_{I,J\in\mathcal{I}} t_{I,J}\,\Theta_{I,J}(f_K)
&&(\because\ \text{definition of the values of sums and scalar multiples of linear maps})\\
&= \sum_{I,J\in\mathcal{I}} t_{I,J}\,\delta_{J,K} f_I
&&(\because\ \Theta_{I,J}(f_K)=\delta_{J,K}f_I\ \text{(definition of }\Theta_{I,J}\ \text{)})\\
&= \sum_{I\in\mathcal{I}} t_{I,K} f_I
&&(\because\ \delta_{J,K}\ \text{is nonzero only when}\ J=K\ \text{, where it equals}\ 1\ \text{; otherwise it is}\ 0)\\
&= T(f_K)
&&(\because\ T(f_K)=\sum_{I\in\mathcal{I}} t_{I,K} f_I\ \text{(choice of the representation)})
\end{aligned}`,
      ),
      paragraph([
        "holds, and linear maps that agree on a basis are equal, so ",
        math(String.raw`T = \sum_{I,J} t_{I,J}\Theta_{I,J}`),
        ". Next, linear independence: suppose ",
        math(String.raw`c_{I,J}\in\mathbb{C}`),
        " satisfy ",
        math(String.raw`\sum_{I,J} c_{I,J}\Theta_{I,J} = 0`),
        "; then for each ",
        math(String.raw`K`),
        " we obtain the following chain.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&=\left(\sum_{I,J\in\mathcal I}c_{I,J}\Theta_{I,J}\right)(f_K)
&&(\because\ \sum_{I,J}c_{I,J}\Theta_{I,J}=0)\\
&=\sum_{I,J\in\mathcal I}c_{I,J}\delta_{J,K}f_I
&&(\because\ \Theta_{I,J}(f_K)=\delta_{J,K}f_I\ \text{and the definition of the value of a sum of linear maps})\\
&=\sum_{I\in\mathcal I}c_{I,K}f_I
&&(\because\ \delta_{J,K}\ \text{is nonzero only when}\ J=K\ \text{, where it equals}\ 1\ \text{; otherwise it is}\ 0)
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`(f_I)`),
        " is a basis (reading off the ", math(String.raw`I`), "-th entry by ", ref("finite_sum_of_matrices_entrywise"), ", ", ref("finite_sum_with_single_nonzero_term"), ", ", ref("finite_sum_of_complex_zeros"), " and ", ref("complex_numbers_form_a_field"), "), ",
        math(String.raw`c_{I,K}=0`),
        " for all ",
        math(String.raw`I`),
        ". Since ",
        math(String.raw`K`),
        " is arbitrary, all coefficients are ",
        math(String.raw`0`),
        ".",
      ]),
      paragraph([
        "Step 2: (1). ",
        math(String.raw`\mathbf{end}`),
        " is a linear map that sends the basis ",
        math(String.raw`(E_{I,J})`),
        " one-to-one onto the basis ",
        math(String.raw`(\Theta_{I,J})`),
        ", preserving the indices. A linear map sending a basis to a basis is a bijection " +
          "(it is surjective because the image of the basis spans, and injective because the image of the basis is linearly independent).",
      ]),
      paragraph([
        "Step 3: (2). Both sides are ",
        math(String.raw`\mathbb{C}`),
        "-bilinear in ",
        math(String.raw`(A,B)`),
        " (the left-hand side by the bilinearity of the product (", ref("finite_sum_of_matrices_distributes_in_left_factor"), ", ", ref("finite_sum_of_matrices_distributes_in_right_factor"), ") and the linearity of ",
        math(String.raw`\mathbf{end}`),
        ", the right-hand side by the bilinearity of composition of maps), so it suffices to show it for basis elements ",
        math(String.raw`A=E_{I,J},\ B=E_{K,L}`),
        ". The product of matrix units of ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " is ",
        math(String.raw`E_{ij}E_{kl} = \delta_{j,k}E_{il}`),
        " (entrywise computation: ", ref("complex_numbers_form_a_field"), ", ", ref("scalar_multiple_by_one"), ", ", ref("zero_scalar_multiple_is_zero_matrix"), "), so by the multiplication rule for Kronecker products (",
        ref("kronecker_product_rule"),
        " (1)) and the ",
        math(String.raw`\mathbb{C}`),
        "-linearity in each factor (",
        ref("kronecker_multilinear"),
        "),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
E_{I,J}E_{K,L}
&= (E_{i_1j_1}E_{k_1l_1})\boxtimes\cdots\boxtimes(E_{i_Mj_M}E_{k_Ml_M})
&&(\because\ \text{multiplication rule for Kronecker products})\\
&= (\delta_{j_1,k_1}E_{i_1l_1})\boxtimes\cdots\boxtimes(\delta_{j_M,k_M}E_{i_Ml_M})
&&(\because\ E_{ij}E_{kl}=\delta_{j,k}E_{il}\ \text{applied to each factor simultaneously})\\
&= \left(\prod_{m=1}^{M}\delta_{j_m,k_m}\right)
   \bigl(E_{i_1l_1}\boxtimes\cdots\boxtimes E_{i_Ml_M}\bigr)
&&(\because\ \text{the}\ \mathbb{C}\text{-linearity in each factor}\text{. }\blkref{scalar_multiple_is_associative})\\
&= \left(\prod_{m=1}^{M}\delta_{j_m,k_m}\right) E_{I,L}
&&(\because\ E_{I,L}\ \text{as defined})\\
&= \delta_{J,K}E_{I,L}
&&(\because\ \delta_{J,K}=\prod_{m=1}^{M}\delta_{j_m,k_m})
\end{aligned}`,
      ),
      paragraph(["On the other hand, for any ", math(String.raw`P\in\mathcal{I}`), ","]),
      displayMath(
        String.raw`\begin{aligned}
\left(\Theta_{I,J}\circ\Theta_{K,L}\right)(f_P)
&= \Theta_{I,J}\!\left(\Theta_{K,L}(f_P)\right)
&&(\because\ \text{definition of composition of maps})\\
&= \Theta_{I,J}\!\left(\delta_{L,P}f_K\right)
&&(\because\ \Theta_{K,L}(f_P)=\delta_{L,P}f_K\ \text{(definition of }\Theta_{K,L}\ \text{)})\\
&= \delta_{L,P}\,\Theta_{I,J}(f_K)
&&(\because\ \Theta_{I,J}\ \text{is}\ \mathbb{C}\text{-linear})\\
&= \delta_{L,P}\,\delta_{J,K}\,f_I
&&(\because\ \Theta_{I,J}(f_K)=\delta_{J,K}f_I\ \text{(definition of }\Theta_{I,J}\ \text{)})\\
&= \delta_{J,K}\,\delta_{L,P}\,f_I
&&(\because\ \mathbb{C}\ \text{: commutativity of multiplication})\\
&= \delta_{J,K}\,\Theta_{I,L}(f_P)
&&(\because\ \Theta_{I,L}(f_P)=\delta_{L,P}f_I\ \text{(definition of }\Theta_{I,L}\ \text{)})
\end{aligned}`,
      ),
      paragraph([
        "holds, and they agree on a basis, so ",
        math(String.raw`\Theta_{I,J}\circ\Theta_{K,L} = \delta_{J,K}\Theta_{I,L}`),
        ". Hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathbf{end}(E_{I,J}E_{K,L})
&= \mathbf{end}\!\left(\delta_{J,K}E_{I,L}\right)
&&(\because\ \text{shown above:}\ E_{I,J}E_{K,L}=\delta_{J,K}E_{I,L})\\
&= \delta_{J,K}\,\mathbf{end}(E_{I,L})
&&(\because\ \mathbf{end}\ \text{is}\ \mathbb{C}\text{-linear})\\
&= \delta_{J,K}\,\Theta_{I,L}
&&(\because\ \mathbf{end}(E_{I,L})=\Theta_{I,L}\ \text{(definition of }\mathbf{end}\ \text{)})\\
&= \Theta_{I,J}\circ\Theta_{K,L}
&&(\because\ \text{shown above:}\ \Theta_{I,J}\circ\Theta_{K,L}=\delta_{J,K}\Theta_{I,L})\\
&= \mathbf{end}(E_{I,J})\circ\mathbf{end}(E_{K,L})
&&(\because\ \mathbf{end}\ \text{: its definition applied at 2 places simultaneously})
\end{aligned}`,
      ),
      paragraph([
        "Step 4: (3). By ",
        math(String.raw`I_{\mathrm{Mat}(2,\mathbb{C})} = E_{11}+E_{22}`),
        ", ",
        ref("kronecker_product_rule"),
        " (2), and the ",
        math(String.raw`\mathbb{C}`),
        "-linearity of the Kronecker product in each factor (",
        ref("kronecker_multilinear"),
        "; we expand the sums),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
I_{\mathrm{Mat}(2^M,\mathbb{C})}
&= \underbrace{I_{\mathrm{Mat}(2,\mathbb{C})}\boxtimes\cdots\boxtimes I_{\mathrm{Mat}(2,\mathbb{C})}}_{M}
&&(\because\ \text{identity rule for Kronecker products})\\
&= \underbrace{(E_{11}+E_{22})\boxtimes\cdots\boxtimes(E_{11}+E_{22})}_{M}
&&(\because\ I_{\mathrm{Mat}(2,\mathbb{C})}=E_{11}+E_{22}\ \text{applied to each factor simultaneously})\\
&= \sum_{I\in\mathcal{I}} E_{i_1i_1}\boxtimes\cdots\boxtimes E_{i_Mi_M}
&&(\because\ \text{expanding the sums by the}\ \mathbb{C}\text{-linearity in each factor})\\
&= \sum_{I\in\mathcal{I}} E_{I,I}
&&(\because\ E_{I,I}\ \text{as defined})
\end{aligned}`,
      ),
      paragraph([
        "and for each ",
        math(String.raw`K\in\mathcal{I}`),
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sum_{I\in\mathcal{I}}\Theta_{I,I}\right)(f_K)
&= \sum_{I\in\mathcal{I}}\Theta_{I,I}(f_K)
&&(\because\ \text{definition of the value of a sum of linear maps})\\
&= \sum_{I\in\mathcal{I}}\delta_{I,K}f_I
&&(\because\ \Theta_{I,J}(f_K)=\delta_{J,K}f_I\ \text{(definition of }\Theta_{I,J}\ \text{) with}\ J=I\ \text{substituted})\\
&= f_K
&&(\because\ \delta_{I,K}\ \text{is nonzero only when}\ I=K\ \text{, where it equals}\ 1\ \text{; otherwise it is}\ 0)\\
&= \mathrm{id}_{\mathcal{F}}(f_K)
&&(\because\ \text{definition of the identity map})
\end{aligned}`,
      ),
      paragraph([
        "holds, and linear maps that agree on a basis are equal, so ",
        math(String.raw`\sum_{I}\Theta_{I,I} = \mathrm{id}_{\mathcal{F}}`),
        ". Therefore we obtain the following single chain of equalities.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathbf{end}\!\left(I_{\mathrm{Mat}(2^M,\mathbb{C})}\right)
&=\mathbf{end}\!\left(\sum_{I\in\mathcal I}E_{I,I}\right)
&&(\because\ I_{\mathrm{Mat}(2^M,\mathbb C)}=\sum_{I\in\mathcal I}E_{I,I}\ \text{, shown above})\\
&=\sum_{I\in\mathcal I}\mathbf{end}(E_{I,I})
&&(\because\ \mathbf{end}\ \text{is}\ \mathbb C\text{-linear})\\
&=\sum_{I\in\mathcal I}\Theta_{I,I}
&&(\because\ \mathbf{end}(E_{I,I})=\Theta_{I,I}\ \text{(definition of }\mathbf{end}\ \text{)})\\
&=\mathrm{id}_{\mathcal F}
&&(\because\ \sum_{I\in\mathcal I}\Theta_{I,I}=\mathrm{id}_{\mathcal F}\ \text{, shown above})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。I_{(Mat(2,C))^{⊗M}} を 2^M 次の単位行列 I_{Mat(2^M,C)} へ、Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "原文（Typst）に対応ブロックは無い。原文が「線型同型を一つ取る」で済ませていた end を" +
          "正準な単位的代数同型として構成したため、その性質（<V1_restriction_to_eigenspaces> の証明で" +
          "実際に使うのは線型性・乗法性・単位元の保存）をここで証明した。",
        "クロネッカー積で作る行列の作用公式は代数同型性とは独立した出力なので、別の主張へ分離した。",
      ],
    },
  },
  {
    id: "transfer_matrix_claim_end_agrees_with_matrix_vector_product",
    kind: "claim",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 5 },
    title: { text: "The value of the linear-map representation equals the product of the matrix and the column vector" },
    labels: ["end_agrees_with_matrix_vector_product"],
    lean: ["Ising2D.end_agrees_with_matrix_vector_product", "Ising2D.endMap_eq_mulVec"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A\in\mathrm{Mat}(2^M,\mathbb{C})`),
        ", and ",
        math(String.raw`v\in\mathcal{F}=\mathbb{C}^{2^M}`),
        ". For the map of ",
        ref("def_end_iso"),
        ", for all ",
        math(String.raw`k\in\{1,\dots,2^M\}`),
      ]),
      displayMath(
        String.raw`\left(\left(\mathbf{end}(A)\right)(v)\right)_k = \sum_{l=1}^{2^M} A_{kl}\,v_l`,
      ),
      paragraph([
        "holds. The right-hand side is the ",
        math(String.raw`k`),
        "-th entry of the product of a matrix and a column vector defined by ",
        ref("mat_mult"),
        ". Therefore the notation ",
        math(String.raw`Av := (\mathbf{end}(A))(v)`),
        " for the action of ",
        ref("def_end_iso"),
        " and the product ",
        math(String.raw`Av`),
        " of ",
        ref("mat_mult"),
        " denote the same column vector.",
      ]),
    ],
    proof: [
      paragraph([
        "The notation is that of ",
        ref("def_end_iso"),
        " and ",
        ref("def_kronecker"),
        ", and ",
        math(String.raw`\nu:\mathcal{I}\to\{1,\dots,2^M\}`),
        " is the bijection of ",
        ref("def_kronecker"),
        ". For ",
        math(String.raw`i,j\in\{1,2\}`),
        ", set ",
        math(String.raw`\delta_{i,j}:=1`),
        " (",
        math(String.raw`i=j`),
        ") and ",
        math(String.raw`0`),
        " (",
        math(String.raw`i\neq j`),
        "), and for ",
        math(String.raw`I,J\in\mathcal{I}`),
        ", set ",
        math(String.raw`\delta_{I,J}:=1`),
        " (",
        math(String.raw`I=J`),
        ") and ",
        math(String.raw`0`),
        " (",
        math(String.raw`I\neq J`),
        "). Since ",
        math(String.raw`I=J \iff \forall m,\ i_m=j_m`),
        ", we have ",
        math(String.raw`\delta_{I,J}=\prod_{m=1}^{M}\delta_{i_m,j_m}`),
        ". The ",
        math(String.raw`j`),
        "-th entry of ",
        math(String.raw`e_i`),
        " is ",
        math(String.raw`(e_i)_j=\delta_{i,j}`),
        ", and the ",
        math(String.raw`(k,l)`),
        " entry of ",
        math(String.raw`E_{ij}`),
        " is ",
        math(String.raw`(E_{ij})_{kl}=\delta_{i,k}\delta_{j,l}`),
        " (the definitions of the standard basis and the matrix units in ",
        ref("def_end_iso"),
        "). Sums and scalar multiples of column vectors in ",
        math(String.raw`\mathcal{F}=\mathbb{C}^{2^M}`),
        " are those of ",
        ref("def_finite_sum_of_matrices"),
        ", ",
        ref("def_matrix_sum"),
        ", and ",
        ref("def_matrix_scalar_multiple"),
        ", regarding a column vector as a matrix with ",
        math(String.raw`2^M`),
        " rows and 1 column, following the convention of ",
        ref("mat_mult"),
        ".",
      ]),
      paragraph([
        "Preparation: entries of the bases. For ",
        math(String.raw`I=(i_1,\dots,i_M),\ J=(j_1,\dots,j_M),\ K=(k_1,\dots,k_M),\ L=(l_1,\dots,l_M)\in\mathcal{I}`),
      ]),
      displayMath(
        String.raw`\begin{aligned}
(f_K)_{\nu(L)}
&= \left(e_{k_1}\boxtimes\cdots\boxtimes e_{k_M}\right)_{\nu(L)}
&&(\because\ f_K\ \text{as defined; }\blkref{def_end_iso})\\
&= \prod_{m=1}^{M}(e_{k_m})_{l_m}
&&(\because\ \blkref{def_kronecker}\ (1))\\
&= \prod_{m=1}^{M}\delta_{k_m,l_m}
&&(\because\ (e_i)_j=\delta_{i,j}\ \text{applied to each factor simultaneously})\\
&= \delta_{K,L}
&&(\because\ \delta_{K,L}=\prod_{m=1}^{M}\delta_{k_m,l_m})
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
(E_{I,J})_{\nu(K),\nu(L)}
&= \left(E_{i_1j_1}\boxtimes\cdots\boxtimes E_{i_Mj_M}\right)_{\nu(K),\nu(L)}
&&(\because\ E_{I,J}\ \text{as defined; }\blkref{def_end_iso})\\
&= \prod_{m=1}^{M}(E_{i_mj_m})_{k_ml_m}
&&(\because\ \blkref{def_kronecker}\ (2))\\
&= \prod_{m=1}^{M}\delta_{i_m,k_m}\delta_{j_m,l_m}
&&(\because\ (E_{ij})_{kl}=\delta_{i,k}\delta_{j,l}\ \text{applied to each factor simultaneously})\\
&= \left(\prod_{m=1}^{M}\delta_{i_m,k_m}\right)\left(\prod_{m=1}^{M}\delta_{j_m,l_m}\right)
&&(\because\ \text{commutativity and associativity of multiplication of complex numbers})\\
&= \delta_{I,K}\,\delta_{J,L}
&&(\because\ \delta_{I,K}=\prod_{m=1}^{M}\delta_{i_m,k_m},\ \delta_{J,L}=\prod_{m=1}^{M}\delta_{j_m,l_m})
\end{aligned}`,
      ),
      paragraph([
        "hold. Preparation: expansion in the bases. For ",
        math(String.raw`K,L\in\mathcal{I}`),
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sum_{I,J\in\mathcal{I}}A_{\nu(I),\nu(J)}E_{I,J}\right)_{\nu(K),\nu(L)}
&= \sum_{I,J\in\mathcal{I}}\left(A_{\nu(I),\nu(J)}E_{I,J}\right)_{\nu(K),\nu(L)}
&&(\because\ \blkref{finite_sum_of_matrices_entrywise})\\
&= \sum_{I,J\in\mathcal{I}}A_{\nu(I),\nu(J)}(E_{I,J})_{\nu(K),\nu(L)}
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{applied to each term simultaneously})\\
&= \sum_{I,J\in\mathcal{I}}A_{\nu(I),\nu(J)}\,\delta_{I,K}\,\delta_{J,L}
&&(\because\ \text{above:}\ (E_{I,J})_{\nu(K),\nu(L)}=\delta_{I,K}\delta_{J,L})\\
&= A_{\nu(K),\nu(L)}
&&(\because\ \delta_{I,K}\delta_{J,L}\ \text{is nonzero only when}\ (I,J)=(K,L)\ \text{, where it equals}\ 1\ \text{; otherwise it is}\ 0\text{. }\blkref{finite_sum_with_single_nonzero_term}\text{, }\blkref{finite_sum_of_complex_zeros}\text{, }\blkref{complex_times_zero_is_zero}\text{, }\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      paragraph([
        "holds, and since ",
        math(String.raw`\nu`),
        " is a bijection, ",
        math(String.raw`(\nu(K),\nu(L))`),
        " runs over all elements of ",
        math(String.raw`\{1,\dots,2^M\}^2`),
        ". Hence ",
        math(String.raw`A=\sum_{I,J\in\mathcal{I}}A_{\nu(I),\nu(J)}E_{I,J}`),
        ". Similarly, for ",
        math(String.raw`L\in\mathcal{I}`),
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sum_{K\in\mathcal{I}}v_{\nu(K)}f_K\right)_{\nu(L)}
&= \sum_{K\in\mathcal{I}}\left(v_{\nu(K)}f_K\right)_{\nu(L)}
&&(\because\ \blkref{finite_sum_of_matrices_entrywise})\\
&= \sum_{K\in\mathcal{I}}v_{\nu(K)}(f_K)_{\nu(L)}
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{applied to each term simultaneously})\\
&= \sum_{K\in\mathcal{I}}v_{\nu(K)}\,\delta_{K,L}
&&(\because\ \text{above:}\ (f_K)_{\nu(L)}=\delta_{K,L})\\
&= v_{\nu(L)}
&&(\because\ \delta_{K,L}\ \text{is nonzero only when}\ K=L\ \text{, where it equals}\ 1\ \text{; otherwise it is}\ 0\text{. }\blkref{finite_sum_with_single_nonzero_term}\text{, }\blkref{complex_times_zero_is_zero}\text{, }\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      paragraph([
        "holds, and since ",
        math(String.raw`\nu`),
        " is a bijection, ",
        math(String.raw`v=\sum_{K\in\mathcal{I}}v_{\nu(K)}f_K`),
        ".",
      ]),
      paragraph([
        "Computation for the claim. Since ",
        math(String.raw`\nu`),
        " is a bijection, it suffices to show it for those of the form ",
        math(String.raw`k=\nu(L)`),
        " (",
        math(String.raw`L\in\mathcal{I}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\left(\mathbf{end}(A)\right)(v)\right)_{\nu(L)}
&= \left(\left(\mathbf{end}\!\left(\sum_{I,J\in\mathcal{I}}A_{\nu(I),\nu(J)}E_{I,J}\right)\right)(v)\right)_{\nu(L)}
&&(\because\ \text{expansion in the bases above})\\
&= \left(\left(\sum_{I,J\in\mathcal{I}}A_{\nu(I),\nu(J)}\Theta_{I,J}\right)(v)\right)_{\nu(L)}
&&(\because\ \mathbf{end}\ \text{is the linear extension of}\ \mathbf{end}(E_{I,J})=\Theta_{I,J}\ \text{; }\blkref{def_end_iso})\\
&= \left(\sum_{I,J\in\mathcal{I}}A_{\nu(I),\nu(J)}\Theta_{I,J}(v)\right)_{\nu(L)}
&&(\because\ \text{definition of the values of sums and scalar multiples of linear maps})\\
&= \left(\sum_{I,J\in\mathcal{I}}A_{\nu(I),\nu(J)}\Theta_{I,J}\!\left(\sum_{K\in\mathcal{I}}v_{\nu(K)}f_K\right)\right)_{\nu(L)}
&&(\because\ \text{expansion in the bases above})\\
&= \left(\sum_{I,J\in\mathcal{I}}A_{\nu(I),\nu(J)}\sum_{K\in\mathcal{I}}v_{\nu(K)}\Theta_{I,J}(f_K)\right)_{\nu(L)}
&&(\because\ \Theta_{I,J}\ \text{is}\ \mathbb{C}\text{-linear; }\blkref{def_end_iso})\\
&= \left(\sum_{I,J\in\mathcal{I}}A_{\nu(I),\nu(J)}\sum_{K\in\mathcal{I}}v_{\nu(K)}\,\delta_{J,K}f_I\right)_{\nu(L)}
&&(\because\ \Theta_{I,J}(f_K)=\delta_{J,K}f_I\ \text{(definition of }\Theta_{I,J}\ \text{; }\blkref{def_end_iso}\text{)})\\
&= \left(\sum_{I,J\in\mathcal{I}}\left(A_{\nu(I),\nu(J)}v_{\nu(J)}\right)f_I\right)_{\nu(L)}
&&(\because\ \delta_{J,K}\ \text{is nonzero only when}\ K=J\ \text{, where it equals}\ 1\ \text{; otherwise it is}\ 0)\\
&= \sum_{I,J\in\mathcal{I}}\left(\left(A_{\nu(I),\nu(J)}v_{\nu(J)}\right)f_I\right)_{\nu(L)}
&&(\because\ \blkref{finite_sum_of_matrices_entrywise})\\
&= \sum_{I,J\in\mathcal{I}}\left(A_{\nu(I),\nu(J)}v_{\nu(J)}\right)(f_I)_{\nu(L)}
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{applied to each term simultaneously})\\
&= \sum_{I,J\in\mathcal{I}}A_{\nu(I),\nu(J)}v_{\nu(J)}\,\delta_{I,L}
&&(\because\ \text{above:}\ (f_I)_{\nu(L)}=\delta_{I,L})\\
&= \sum_{J\in\mathcal{I}}A_{\nu(L),\nu(J)}v_{\nu(J)}
&&(\because\ \delta_{I,L}\ \text{is nonzero only when}\ I=L\ \text{, where it equals}\ 1\ \text{; otherwise it is}\ 0\text{. }\blkref{finite_sum_with_single_nonzero_term}\text{, }\blkref{complex_times_zero_is_zero}\text{, }\blkref{complex_numbers_form_a_field})\\
&= \sum_{l=1}^{2^M}A_{\nu(L),l}\,v_l
&&(\because\ \nu\ \text{is a bijection, so we rename the summation index as}\ l=\nu(J)\ \text{ })
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: SageMath の検算（sagemath/check/end_preserves_matrix_exponential/）を付けるにあたり足した。行列表示と線型写像表示は指数関数を保つこと（labels: end_preserves_matrix_exponential）の証明は、exp 級数の各点収束（labels: exp_converges (1a)。行列と数ベクトルの積は mat_mult のもの）を、end の作用の記法 Av := (end(A))(v) で書いた数ベクトルの収束として使っていた。二つの積が一致することを示すブロックが無かったので、ここで成分計算から示した。",
      ],
    },
  },
  {
    id: "transfer_matrix_005c_claim_end_preserves_matrix_exponential",
    kind: "claim",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 5 },
    title: { text: "The matrix representation and the linear-map representation preserve the exponential function" },
    labels: ["end_preserves_matrix_exponential"],
    lean: ["Ising2D.end_preserves_matrix_exponential"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A\in\mathrm{Mat}(2^M,\mathbb{C})`),
        ", and ",
        math(String.raw`f\in\mathcal{F}=\mathbb{C}^{2^M}`),
        ". We consider the map of ",
        ref("def_end_iso"),
        " and the matrix exponential of ",
        ref("def_exp"),
        ".",
      ]),
      paragraph([
        "Define ",
        math(String.raw`\mathbf{end}(A)^0:=\mathrm{id}_{\mathcal{F}}`),
        " and ",
        math(String.raw`\mathbf{end}(A)^{n+1}:=\mathbf{end}(A)^n\circ\mathbf{end}(A)`),
        " (",
        math(String.raw`n\in\mathbb{Z}_{\geq 0}`),
        "). Then",
      ]),
      displayMath(
        String.raw`\left(\mathbf{end}(\exp(A))\right)(f)
= \lim_{N\to\infty}\sum_{n=0}^{N}\frac{1}{n!}\left(\mathbf{end}(A)^{n}\right)(f)
\qquad\left(\mathcal{F}\ \text{: convergence with respect to its norm}\right)`,
      ),
      paragraph(["holds. The right-hand side does not use an exponential function of linear maps, a symbol that has not been defined; it is defined as a limit of column vectors."]),
    ],
    proof: [
      paragraph([
        "The notation is as in the claim, and the powers of ",
        math(String.raw`A`),
        " are ",
        math(String.raw`A^0:=I_{\mathrm{Mat}(2^M,\mathbb{C})}`),
        " and ",
        math(String.raw`A^{n+1}:=A^nA`),
        " of ",
        ref("def_exp"),
        " (1). In this proof, to distinguish it from the notation for the action of ",
        ref("def_end_iso"),
        ", we write the product of a matrix ",
        math(String.raw`B\in\mathrm{Mat}(2^M,\mathbb{C})`),
        " and a column vector ",
        math(String.raw`f`),
        " defined by ",
        ref("mat_mult"),
        " as ",
        math(String.raw`B\bullet f\in\mathcal{F}`),
        " (",
        math(String.raw`(B\bullet f)_k := \sum_{l=1}^{2^M}B_{kl}\,(f)_l`),
        "; ",
        math(String.raw`(f)_l\in\mathbb{C}`),
        " is the ",
        math(String.raw`l`),
        "-th entry of ",
        math(String.raw`f`),
        ", with parentheses to distinguish it from the basis column vectors ",
        math(String.raw`f_J`),
        " (",
        math(String.raw`J\in\mathcal{I}`),
        ") of ",
        ref("def_end_iso"),
        "). For ",
        math(String.raw`N\in\mathbb{Z}_{\geq 0}`),
        ", set",
      ]),
      displayMath(
        String.raw`S_N:=\sum_{n=0}^{N}\frac{1}{n!}A^n\in\mathrm{Mat}(2^M,\mathbb{C}),\qquad S:=\exp(A)\in\mathrm{Mat}(2^M,\mathbb{C})`,
      ),
      paragraph([
        "The coefficients ",
        math(String.raw`1/n!\in\mathbb{R}`),
        " are real numbers, used as complex numbers via ",
        ref("inclusion_rr_to_cc"),
        ". When a sequence ",
        math(String.raw`(w_N)_{N\in\mathbb{Z}_{\geq 0}}`),
        " in ",
        math(String.raw`\mathcal{F}`),
        " converges to ",
        math(String.raw`w\in\mathcal{F}`),
        " in the sense of sequences in ",
        math(String.raw`K^d`),
        " of ",
        ref("def_matrix_norm"),
        " (",
        math(String.raw`K:=\mathbb{C}`),
        ", ",
        math(String.raw`d:=2^M`),
        "), its limit is unique by ",
        ref("matrix_norm_triangle_inequality"),
        " (4), so we write ",
        math(String.raw`w=\lim_{N\to\infty}w_N`),
        ". This limit is determined by values of the norm (",
        math(String.raw`\mathbb{R}_{\geq 0}`),
        "), so here we escape to ",
        math(String.raw`\mathbb{R}`),
        " for the limit.",
      ]),
      paragraph([
        "Intermediate goal: preservation of powers. We show by induction on ",
        math(String.raw`n`),
        " that ",
        math(String.raw`\mathbf{end}(A^n)=\mathbf{end}(A)^n`),
        " for all ",
        math(String.raw`n\in\mathbb{Z}_{\geq 0}`),
        ". For ",
        math(String.raw`n=0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathbf{end}(A^0)
&= \mathbf{end}\!\left(I_{\mathrm{Mat}(2^M,\mathbb{C})}\right)
&&\left(\because\ A^0:=I_{\mathrm{Mat}(2^M,\mathbb{C})}\text{; }\blkref{def_exp}\ (1)\right)\\
&= \mathrm{id}_{\mathcal{F}}
&&\left(\because\ \blkref{end_is_algebra_isomorphism}\ (3)\right)\\
&= \mathbf{end}(A)^0
&&\left(\because\ \mathbf{end}(A)^0:=\mathrm{id}_{\mathcal{F}}\ \text{(convention in the claim)}\right)
\end{aligned}`,
      ),
      paragraph([
        "holds. Assuming that it holds for ",
        math(String.raw`n`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathbf{end}(A^{n+1})
&= \mathbf{end}(A^nA)
&&\left(\because\ A^{n+1}:=A^nA\text{; }\blkref{def_exp}\ (1)\right)\\
&= \mathbf{end}(A^n)\circ\mathbf{end}(A)
&&\left(\because\ \blkref{end_is_algebra_isomorphism}\ (2)\right)\\
&= \mathbf{end}(A)^n\circ\mathbf{end}(A)
&&\left(\because\ \text{induction hypothesis}\right)\\
&= \mathbf{end}(A)^{n+1}
&&\left(\because\ \mathbf{end}(A)^{n+1}:=\mathbf{end}(A)^n\circ\mathbf{end}(A)\ \text{(convention in the claim)}\right)
\end{aligned}`,
      ),
      paragraph([
        "holds. Intermediate goal: rewriting the partial sums. For each ",
        math(String.raw`N\in\mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S_N\bullet f
&= \left(\mathbf{end}(S_N)\right)(f)
&&\left(\because\ \blkref{end_agrees_with_matrix_vector_product}\right)\\
&= \left(\mathbf{end}\!\left(\sum_{n=0}^{N}\frac{1}{n!}A^n\right)\right)(f)
&&\left(\because\ S_N\ \text{as defined}\right)\\
&= \left(\sum_{n=0}^{N}\frac{1}{n!}\mathbf{end}(A^n)\right)(f)
&&\left(\because\ \mathbf{end}\ \text{is}\ \mathbb{C}\text{-linear; }\blkref{end_is_algebra_isomorphism}\ (1)\right)\\
&= \left(\sum_{n=0}^{N}\frac{1}{n!}\mathbf{end}(A)^n\right)(f)
&&\left(\because\ \text{applying the preservation of powers above to each}\ n\in\{0,\dots,N\}\ \text{ }\right)\\
&= \sum_{n=0}^{N}\frac{1}{n!}\left(\mathbf{end}(A)^n\right)(f)
&&\left(\because\ \text{definition of the values of finite sums and scalar multiples of linear maps}\right)
\end{aligned}`,
      ),
      paragraph(["holds. Computation for the claim."]),
      displayMath(
        String.raw`\begin{aligned}
\left(\mathbf{end}(\exp(A))\right)(f)
&= \left(\mathbf{end}(S)\right)(f)
&&\left(\because\ S:=\exp(A)\right)\\
&= S\bullet f
&&\left(\because\ \blkref{end_agrees_with_matrix_vector_product}\right)\\
&= \left(\sum_{m=0}^{\infty}\frac{1}{m!}A^m\right)\bullet f
&&\left(\because\ S=\exp(A)=\sum_{m=0}^{\infty}\frac{1}{m!}A^m\text{; }\blkref{def_exp}\ (1)\right)\\
&= \lim_{N\to\infty}S_N\bullet f
&&\left(\because\ \blkref{exp_converges}\ (1a)\ \text{applied with the order of the matrices}\ 2^M\text{, }K:=\mathbb{C}\text{, }v:=f\ \text{; escape to }\mathbb{R}\ \text{(limit)}\right)\\
&= \lim_{N\to\infty}\sum_{n=0}^{N}\frac{1}{n!}\left(\mathbf{end}(A)^{n}\right)(f)
&&\left(\because\ \text{by the rewriting of the partial sums above, the two sequences are equal for each}\ N\ \text{ }\right)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "代数同型の有限積に関する主張と、級数極限を使う指数関数保存を依存境界で分離した。",
        "End(F) 上の指数関数は現行本文で定義していないため、数ベクトルごとの具体的な部分和の極限として記述した。",
        "2026-11-01: SageMath の検算（sagemath/check/end_preserves_matrix_exponential/）を付けるにあたり、証明を書き直した。exp 級数の各点収束（labels: exp_converges (1a)）は mat_mult の積の収束なのに、それを end の作用の記法 Af := (end(A))(f) の収束として断りなく使っていたので、二つの積の一致を新しい主張（labels: end_agrees_with_matrix_vector_product）として示して引き、mat_mult の積をこの証明の中では B•f と書いて区別した。冪の保存の各行に def_exp (1) と end_is_algebra_isomorphism の (1)〜(3) への参照を付け、最後の散文の推論を根拠付きの鎖にした（exp(A) を級数に書く行を def_exp (1) から足し、数ベクトルの列の極限の記法・一意性と ℝ への脱出を証明の冒頭に書いた）。Step 1・Step 2 を中間目標の名前（冪の保存・部分和の書き換え）にした。",
      ],
    },
  },
]);
