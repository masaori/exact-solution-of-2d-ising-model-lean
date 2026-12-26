import { defineBlocks, paragraph, math, displayMath, ref } from "../schema.ts";

/**
 * Part "Thermodynamic limit", chapter "N→∞: the limit and the largest eigenvalue c(M)". The items that the chapter plan (`tools/chapter-plan.ts`)
 * assigns to this chapter are arranged in dependency order within the chapter. The last block of the chapter claims the goal formula of this chapter.
 */

export default defineBlocks([
  {
    id: "heading_part_thermodynamic_limit",
    kind: "heading",
    level: 1,
    title: { text: "Thermodynamic limit" },
    labels: [],
  },
  {
    id: "heading_chapter_row_limit_and_max_eigenvalue",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`N\to\infty\text{: the limit and the largest eigenvalue }c(M)` },
    labels: [],
  },
  {
    id: "maxeig_000_remark_overview",
    kind: "remark",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 2 },
    title: { tex: String.raw`Z \text{: outline of bounding it from both sides by } c(M_{\mathrm{col}}) \text{ and taking the limit } N_{\mathrm{row}}\to\infty \text{}` },
    labels: [],
    statement: [
      paragraph([
        "By ",
        ref("partition_function_via_transfer_matrix"),
        ", ",
        math(String.raw`\bigl(Z(K_1,K_2)\bigr)_{\mathbb{C}} = \mathrm{tr}\!\left((V_1V_2)^{N_{\mathrm{row}}}\right)`),
        ". To take the thermodynamic limit, we want sandwich bounds on this trace of the ",
        math(String.raw`N_{\mathrm{row}}`),
        "-th power by **the largest eigenvalue alone**. We do this below.",
      ]),
      paragraph([
        "With ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " (a power from ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "), ",
        math(String.raw`W := V_1^{1/2}V_2V_1^{1/2}`),
        ", the matrix ",
        math(String.raw`W_{\mathbb{R}}`),
        " obtained by arranging its entries as real numbers (",
        ref("def_W_real"),
        "), and ",
        math(String.raw`c(M_{\mathrm{col}}) := \sup\{\,x^{\top}W_{\mathbb{R}}x \mid x \in \mathbb{R}^{d},\ \|x\| = 1\,\}`),
        ", the estimate we obtain is",
      ]),
      displayMath(
        String.raw`c(M_{\mathrm{col}})^{N_{\mathrm{row}}} \ \leq\ Z(K_1,K_2)\ \leq\ 2^{M_{\mathrm{col}}}\,c(M_{\mathrm{col}})^{N_{\mathrm{row}}}`,
      ),
      paragraph([
        "The ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " on the right-hand side is shorthand for the power ",
        math(String.raw`2_{\mathbb{R}}^{\,M_{\mathrm{col}}} \in \mathbb{R}`),
        " of ",
        math(String.raw`2_{\mathbb{R}} := 1_{\mathbb{R}} +_{\mathbb{R}} 1_{\mathbb{R}}`),
        " in ",
        ref("def_power_of_real_number"),
        ", and it is an element different from the element ",
        math(String.raw`d`),
        " of ",
        math(String.raw`\mathbb{Z}`),
        ". ",
        "**Below we never use the existence of eigenvalues (diagonalizability, the spectral theorem).** ",
        math(String.raw`c(M_{\mathrm{col}})`),
        " is defined as a supremum, and all the inequalities we need follow from the Cauchy–Schwarz inequality for positive semidefinite bilinear forms. ",
        "The reason is that, although a finite-dimensional real symmetric matrix can indeed be diagonalized, its proof is not yet in this paper, ",
        "and diagonalization is not needed for the sandwich bounds.",
      ]),
      paragraph([
        "Dividing the logarithms of both sides of these sandwich bounds by ",
        math(String.raw`M_{\mathrm{col}}N_{\mathrm{row}}`),
        " shows that, with ",
        math(String.raw`M_{\mathrm{col}}`),
        " fixed, the limit as ",
        math(String.raw`N_{\mathrm{row}}\to\infty`),
        " equals ",
        math(String.raw`\frac{1}{M_{\mathrm{col}}}\log c(M_{\mathrm{col}})`),
        " (",
        ref("limit_of_log_Z_in_N_row"),
        "). The divisor ",
        math(String.raw`M_{\mathrm{col}}N_{\mathrm{row}}`),
        " and the ",
        math(String.raw`M_{\mathrm{col}}`),
        " on the right-hand side are shorthand for ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}}) \in \mathbb{R}`),
        " and ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}}) \in \mathbb{R}`),
        " of ",
        ref("inclusion_zz_to_rr"),
        ", respectively.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。参照を新しいラベル（<partition_function_via_transfer_matrix>・<def_transfer_matrix>・<config_numbering_equals_kronecker_numbering>・<def_row_configurations>）へ付け替え、Z(J,J') を Z(K_1,K_2) にし、読み替えの断り書きを除いた。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-10-31: 章立ての組み直しで、N→∞ の極限と最大固有値 c(M) の章の冒頭へ移した。c_+(M) と ε の性質を述べる段落は 011 の案内文 maxeig_remark_overview_c_plus_and_epsilon に残し、N_row→∞ の極限（limit_of_log_Z_in_N_row）を述べる段落を足した。「この章」を「以下」に直した。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 冒頭の引用を (Z(K_1,K_2))_ℂ = tr(…)（partition_function_via_transfer_matrix の新しい形）に、c(M_col) の式を W_ℝ（def_W_real）の二次形式に直した。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: M_col ∈ ℤ_{≥2} を書き、ベクトルの次元に使っていた添字なしの 2^{M_col}（ℝ^{2^{M_col}}）を、d := 2_ℤ^{M_col}（def_power_of_integer の ℤ の冪、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元）と置いて ℝ^d にした。挟み撃ちの右辺の 2^{M_col} は ℝ の元 2_ℝ^{M_col}（def_power_of_real_number）の略記で d とは別の元であることを書いた（partition_function_sandwich の主張と同じ断り）。最後の段落の M_col N_row・M_col が inclusion_zz_to_rr の ι で送った ℝ の元の略記であること（limit_of_log_Z_in_N_row と同じ断り）を書いた。値は変えていない。",
      ],
    },
  },
  {
    id: "maxeig_003_claim_W_is_positive_definite",
    kind: "claim",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 5 },
    title: { tex: String.raw`W \text{ is real symmetric positive definite}` },
    labels: ["W_is_real_symmetric_positive_definite"],
    lean: ["Ising2D.physicalSymTransferC_isRealSymmetric_posDef_isUnit", "Ising2D.physicalSymTransferC_isRealSymmetric", "Ising2D.physicalSymTransferC_posDef", "Ising2D.physicalSymTransferC_isUnit", "Ising2D.physicalSymTransferC_hasRealEntries", "Ising2D.physicalSymTransferC_transpose", "Ising2D.physicalSymTransferC_eq_smul_congruence"],
    statement: [
      paragraph([
        math(String.raw`W`),
        " has all entries real and is symmetric under transposition, and it is positive definite in the sense of ",
        ref("def_hermitian_positive_definite"),
        ". Moreover, ",
        math(String.raw`W`),
        " is invertible in the sense of ",
        ref("def_invertible_elements_of_R"),
        " (",
        math(String.raw`M \to M_{\mathrm{col}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (a power from ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "). By ",
        ref("def_symmetrized_transfer_matrix"),
        ", ",
        math(String.raw`W \in \mathrm{Mat}(d,\mathbb{C})`),
        ".",
      ]),
      paragraph([
        "Step 1 (",
        math(String.raw`K_1D`),
        " and ",
        math(String.raw`S_2`),
        " are real symmetric). We write ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ". Here ",
        math(String.raw`D`),
        " is the matrix ",
        math(String.raw`D := \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z`),
        " (",
        math(String.raw`\sigma_{M_{\mathrm{col}}+1}^z := \sigma_1^z`),
        ", ",
        ref("def_site_pauli_periodic_extension"),
        ") of ",
        ref("def_transfer_matrix_square_root"),
        ", and ",
        math(String.raw`K_1D`),
        " for ",
        math(String.raw`K_1 \in \mathbb{R}`),
        " denotes ",
        math(String.raw`(K_1)_{\mathbb{C}}D`),
        " (",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", and the scalar multiple is that of ",
        ref("def_matrix_scalar_multiple"),
        "). For ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", set ",
        math(String.raw`m^{+} := m+1`),
        " (",
        math(String.raw`m \leq M_{\mathrm{col}}-1`),
        ") and ",
        math(String.raw`m^{+} := 1`),
        " (",
        math(String.raw`m = M_{\mathrm{col}}`),
        "). Then ",
        math(String.raw`m^{+} \in \{1,\dots,M_{\mathrm{col}}\}`),
        ". We have ",
        math(String.raw`\sigma_{m+1}^z = \sigma_{m^{+}}^z`),
        ": when ",
        math(String.raw`m \leq M_{\mathrm{col}}-1`),
        ", this is the definition of ",
        math(String.raw`m^{+}`),
        " itself, and when ",
        math(String.raw`m = M_{\mathrm{col}}`),
        ", we have ",
        math(String.raw`\sigma_{M_{\mathrm{col}}+1}^z = \sigma_1^z`),
        " by ",
        ref("def_site_pauli_periodic_extension"),
        ". We also have ",
        math(String.raw`\sigma_{m^{+}}^z\sigma_m^z = \sigma_m^z\sigma_{m^{+}}^z`),
        ": when ",
        math(String.raw`m^{+} \neq m`),
        ", this follows from ",
        ref("distinct_site_pauli_matrices_commute"),
        " (",
        math(String.raw`j \to m^{+},\ k \to m,\ a, b \to z`),
        "); ",
        math(String.raw`m^{+} = m`),
        " happens only when ",
        math(String.raw`M_{\mathrm{col}} = 1`),
        ", and in that case both sides are the same matrix ",
        math(String.raw`\sigma_1^z\sigma_1^z`),
        ".",
      ]),
      paragraph([
        "First we compute the transpose (",
        ref("def_matrix_transpose"),
        "). For ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        " (when ",
        math(String.raw`k = 1`),
        " there is no factor before the ",
        math(String.raw`k`),
        "-th factor, and when ",
        math(String.raw`k = M_{\mathrm{col}}`),
        " there is no factor after the ",
        math(String.raw`k`),
        "-th factor),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sigma_k^z\right)^\top
&= \Bigl(I\boxtimes\cdots\boxtimes\overbrace{\sigma^{z}}^{k\text{th}}\boxtimes\cdots\boxtimes I\Bigr)^\top
   \quad (\because \blkref{def_site_pauli_matrices}\ (k \to k,\ a \to z)) \\
&= I^\top\boxtimes\cdots\boxtimes\overbrace{\left(\sigma^{z}\right)^\top}^{k\text{th}}\boxtimes\cdots\boxtimes I^\top
   \quad (\because \blkref{kronecker_transpose}\ (M \to M_{\mathrm{col}},\ A_k \to \sigma^z,\ A_j \to I\ (j \neq k))) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\left(\sigma^{z}\right)^\top}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because \blkref{transpose_of_identity_matrix_of_order_two}\ \text{applied simultaneously to the factors other than the}\ k\ \text{-th}) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\sigma^{z}}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because \blkref{transpose_of_pauli_z}\ \text{applied to the}\ k\ \text{-th factor}) \\
&= \sigma_k^z
   \quad (\because \blkref{def_site_pauli_matrices}\ (k \to k,\ a \to z))
\end{aligned}`,
      ),
      paragraph([
        "and, for ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sigma_m^z\sigma_{m+1}^z\right)^\top
&= \left(\sigma_m^z\sigma_{m^{+}}^z\right)^\top
   \quad (\because \text{from the Preparation, } \sigma_{m+1}^z = \sigma_{m^{+}}^z) \\
&= \left(\sigma_{m^{+}}^z\right)^\top\left(\sigma_m^z\right)^\top
   \quad (\because \blkref{transpose_of_matrix_product}\ (\text{the numbers of rows and columns of the claim } m, n, p \to d,\ A \to \sigma_m^z,\ B \to \sigma_{m^{+}}^z)) \\
&= \sigma_{m^{+}}^z\sigma_m^z
   \quad (\because \text{the } \left(\sigma_k^z\right)^\top = \sigma_k^z \text{ obtained above, applied simultaneously with } k \to m^{+} \text{ and } k \to m \text{}) \\
&= \sigma_m^z\sigma_{m^{+}}^z
   \quad (\because \text{from the Preparation, } \sigma_{m^{+}}^z\sigma_m^z = \sigma_m^z\sigma_{m^{+}}^z) \\
&= \sigma_m^z\sigma_{m+1}^z
   \quad (\because \text{from the Preparation, } \sigma_{m+1}^z = \sigma_{m^{+}}^z)
\end{aligned}`,
      ),
      paragraph([
        "Using this, we compute the transpose of ",
        math(String.raw`K_1D`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(K_1D\right)^\top
&= \Bigl((K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z\Bigr)^\top
   \quad (\because \blkref{def_transfer_matrix_square_root}\ \text{: the definition of}\ D\ \text{}) \\
&= (K_1)_{\mathbb{C}}\Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z\Bigr)^\top
   \quad \left(\because\ \blkref{transpose_of_matrix_scalar_multiple}\ (\text{the numbers of rows and columns of the claim } m, n \to d,\ c \to (K_1)_{\mathbb{C}},\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}}\sigma_\ell^z\sigma_{\ell+1}^z)\right) \\
&= (K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}}\left(\sigma_m^z\sigma_{m+1}^z\right)^\top
   \quad \left(\because\ \blkref{transpose_of_finite_sum_of_matrices}\ (\text{the numbers of rows and columns of the claim } m, n \to d,\ r \to M_{\mathrm{col}},\ X_\ell \to \sigma_\ell^z\sigma_{\ell+1}^z\ (1 \leq \ell \leq M_{\mathrm{col}}))\right) \\
&= (K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z
   \quad (\because \text{the } \left(\sigma_m^z\sigma_{m+1}^z\right)^\top = \sigma_m^z\sigma_{m+1}^z \text{ obtained above, applied to each term}) \\
&= K_1D
   \quad (\because \blkref{def_transfer_matrix_square_root}\ \text{: the definition of}\ D\ \text{})
\end{aligned}`,
      ),
      paragraph([
        "Next we check that the entries are real (",
        ref("def_matrix_with_real_entries"),
        "). For ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", by ",
        ref("def_site_pauli_matrices"),
        " (",
        math(String.raw`k \to k,\ a \to z`),
        "), ",
        math(String.raw`\sigma_k^z = I\boxtimes\cdots\boxtimes\overbrace{\sigma^{z}}^{k\text{th}}\boxtimes\cdots\boxtimes I`),
        ". The entries of the factor ",
        math(String.raw`I`),
        " are all real (",
        ref("identity_matrix_of_order_two_has_real_entries"),
        "), and the entries of the factor ",
        math(String.raw`\sigma^z`),
        " are also all real (",
        ref("pauli_z_has_real_entries"),
        "), so by ",
        ref("kronecker_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`M \to M_{\mathrm{col}},\ A_k \to \sigma^z,\ A_j \to I\ (j \neq k)`),
        "), the entries of ",
        math(String.raw`\sigma_k^z`),
        " are all real.",
      ]),
      paragraph([
        "For ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", the entries of ",
        math(String.raw`\sigma_m^z`),
        " and ",
        math(String.raw`\sigma_{m^{+}}^z`),
        " are all real, so by ",
        ref("product_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`\text{the numbers of rows and columns of the claim } m, n, p \to d,\ A \to \sigma_m^z,\ B \to \sigma_{m^{+}}^z`),
        "), the entries of ",
        math(String.raw`\sigma_m^z\sigma_{m^{+}}^z`),
        " are all real, ",
        "and by ",
        math(String.raw`\sigma_{m+1}^z = \sigma_{m^{+}}^z`),
        " from the Preparation, the entries of ",
        math(String.raw`\sigma_m^z\sigma_{m+1}^z`),
        " are also all real. By ",
        ref("finite_sum_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`\text{the numbers of rows and columns of the claim } m, n \to d,\ r \to M_{\mathrm{col}},\ X_\ell \to \sigma_\ell^z\sigma_{\ell+1}^z\ (1 \leq \ell \leq M_{\mathrm{col}})`),
        "), the entries of ",
        math(String.raw`D`),
        " are all real, and by ",
        ref("real_scalar_multiple_of_real_entry_matrix_has_real_entries"),
        " (",
        math(String.raw`\text{the numbers of rows and columns of the claim } m, n \to d,\ c \to K_1,\ B \to D`),
        "), the entries of ",
        math(String.raw`K_1D = (K_1)_{\mathbb{C}}D`),
        " are also all real. Together with the symmetry under transposition, ",
        math(String.raw`K_1D`),
        " is real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        "). By ",
        ref("iH_is_real_symmetric"),
        ", ",
        math(String.raw`S_2`),
        " is also real symmetric. Its expression is",
      ]),
      displayMath(String.raw`\begin{aligned}
S_2
&=iK_2^*H_2
  &&\bigl(\because\ \blkref{def_S2}\bigr)\\
&=K_2^*\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x
  &&\bigl(\because\ \blkref{iH_is_real_symmetric}\bigr)
\end{aligned}`),
      paragraph([
        "Step 2 (the exponential function). Since ",
        math(String.raw`K_1D`),
        " and ",
        math(String.raw`S_2`),
        " are real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        "), they are Hermitian by ",
        ref("real_symmetric_matrix_is_hermitian"),
        " (",
        math(String.raw`n \to d,\ A \to K_1D`),
        " and ",
        math(String.raw`A \to S_2`),
        "), and by ",
        ref("real_multiple_of_hermitian_is_hermitian"),
        " (",
        math(String.raw`n \to d,\ \alpha \to \tfrac12,\ A \to K_1D`),
        "), ",
        math(String.raw`\tfrac12 K_1D`),
        " is also Hermitian. By ",
        ref("exp_hermitian_is_positive_definite"),
        " (",
        math(String.raw`n \to d,\ S \to \tfrac12 K_1D`),
        " and ",
        math(String.raw`n \to d,\ S \to S_2`),
        "), both ",
        math(String.raw`B := \exp(\tfrac12 K_1D)`),
        " and ",
        math(String.raw`A := \exp(S_2)`),
        " are positive definite (in particular Hermitian), and by ",
        ref("exp_of_negative_is_left_inverse"),
        " (",
        math(String.raw`n \to d,\ A \to \tfrac12 K_1D`),
        "), ",
        math(String.raw`B' := \exp(-\tfrac12 K_1D)`),
        " satisfies ",
        math(String.raw`B'B = I`),
        ". This ",
        math(String.raw`B`),
        " is exactly the ",
        math(String.raw`V_1^{1/2}`),
        " defined in ",
        ref("def_transfer_matrix_square_root"),
        ", because ",
        ref("scalar_multiple_is_associative"),
        ", ",
        math(String.raw`(\tfrac12)_{\mathbb{C}}((K_1)_{\mathbb{C}}D)=((\tfrac12)_{\mathbb{C}}(K_1)_{\mathbb{C}})D`),
        ", ",
        ref("real_inclusion_preserves_product"),
        " gives ",
        math(String.raw`(\tfrac12)_{\mathbb{C}}(K_1)_{\mathbb{C}}=((\tfrac12)K_1)_{\mathbb{C}}`),
        ", and real arithmetic gives the coefficient ",
        math(String.raw`(K_1/2)_{\mathbb{C}}`),
        ". ",
        math(String.raw`\tfrac12 K_1D`),
        " (shorthand for ",
        math(String.raw`(\tfrac12)_{\mathbb{C}}(K_1D)`),
        "; ",
        math(String.raw`(\tfrac12)_{\mathbb{C}}`),
        " is from ",
        ref("inclusion_rr_to_cc"),
        ", and the scalar multiple is that of ",
        ref("def_matrix_scalar_multiple"),
        ") is real symmetric. That its entries are all real follows from the fact that the entries of ",
        math(String.raw`K_1D`),
        " are all real (Step 1) and ",
        ref("real_scalar_multiple_of_real_entry_matrix_has_real_entries"),
        " (",
        math(String.raw`\text{the numbers of rows and columns of the claim } m, n \to d,\ c \to \tfrac12,\ B \to K_1D`),
        "). That it is invariant under transposition follows from the following chain.",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(\tfrac12 K_1D\bigr)^{\top}
&= (\tfrac12)_{\mathbb{C}}\bigl(K_1D\bigr)^{\top}
  &&\bigl(\because\ \blkref{transpose_of_matrix_scalar_multiple}\ (\text{the numbers of rows and columns of the claim } m, n \to d,\ c \to (\tfrac12)_{\mathbb{C}},\ A \to K_1D)\bigr)\\
&= (\tfrac12)_{\mathbb{C}}\bigl(K_1D\bigr)
  &&\bigl(\because\ \text{Step 1:}\ (K_1D)^{\top} = K_1D\bigr)\\
&= \tfrac12 K_1D
  &&\bigl(\because\ \tfrac12 K_1D\ \text{as shorthand}\bigr)
\end{aligned}`),
      paragraph([
        "Hence, by ",
        ref("exp_of_real_symmetric_is_real_symmetric"),
        " (",
        math(String.raw`n \to d,\ A \to \tfrac12 K_1D`),
        " and ",
        math(String.raw`A \to S_2`),
        "; the real symmetry of ",
        math(String.raw`S_2`),
        " is from Step 1), ",
        math(String.raw`B = \exp(\tfrac12 K_1D)`),
        " and ",
        math(String.raw`A = \exp(S_2)`),
        " are real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        "). Together with the positive definiteness above, ",
        math(String.raw`B, A`),
        " are **real** symmetric positive definite.",
      ]),
      paragraph([
        "Step 3 (congruence transformation). By ",
        ref("V2_exponential_representation"),
        ", ",
        math(String.raw`V_2 = (2s_2)^{M_{\mathrm{col}}/2}\exp(iK_2^*H_2) = (2s_2)^{M_{\mathrm{col}}/2}A`),
        " (with ",
        math(String.raw`S_2 := iK_2^*H_2`),
        " as set in ",
        ref("def_S2"),
        " and ",
        math(String.raw`A := \exp(S_2)`),
        " as set in Step 2), and for ",
        math(String.raw`X \in \mathrm{Mat}(d,\mathbb{C})`),
        ", ",
        math(String.raw`(2s_2)^{M_{\mathrm{col}}/2}X`),
        " denotes ",
        math(String.raw`\bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}X`),
        " (",
        math(String.raw`\bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", and the scalar multiple is that of ",
        ref("def_matrix_scalar_multiple"),
        "). Since ",
        math(String.raw`B`),
        " is Hermitian, ",
        math(String.raw`B^* = B`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
W
&=\bigl(B V_2\bigr)B
  &&\bigl(\because\ \blkref{def_symmetrized_transfer_matrix},\ B = V_1^{1/2}\ \blkref{def_transfer_matrix_square_root}\bigr)\\
&=\Bigl(B\bigl((2s_2)^{M_{\mathrm{col}}/2}A\bigr)\Bigr)B
  &&\bigl(\because\ \text{from the beginning of Step 3,}\ V_2=(2s_2)^{M_{\mathrm{col}}/2}A\bigr)\\
&=\Bigl((2s_2)^{M_{\mathrm{col}}/2}\bigl(BA\bigr)\Bigr)B
  &&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (\text{the numbers of rows and columns of the claim } m, n, p \to d,\ a \to \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}},\ A \to B,\ B \to A)\bigr)\\
&=(2s_2)^{M_{\mathrm{col}}/2}\Bigl(\bigl(BA\bigr)B\Bigr)
  &&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (\text{the numbers of rows and columns of the claim } m, n, p \to d,\ a \to \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}},\ A \to BA,\ B \to B)\bigr)\\
&=(2s_2)^{M_{\mathrm{col}}/2}\Bigl(\bigl(B^{*}A\bigr)B\Bigr)
  &&\bigl(\because\ B^*=B\bigr)
\end{aligned}`),
      paragraph([
        "By ",
        ref("congruence_preserves_positive_definite"),
        " (",
        math(String.raw`n \to d,\ A \to A,\ B \to B,\ B' \to B'`),
        "), ",
        math(String.raw`B^*(AB)`),
        " is positive definite; since ",
        math(String.raw`(B^*A)B = B^*(AB)`),
        " (",
        ref("mat_mult_associative"),
        " (",
        math(String.raw`\text{the numbers of rows and columns of the claim } m, n, p, q \to d,\ A \to B^*,\ B \to A,\ C \to B`),
        ")), ",
        math(String.raw`(B^*A)B`),
        " is also positive definite; and since ",
        math(String.raw`(2s_2)^{M_{\mathrm{col}}/2} > 0`),
        " by ",
        math(String.raw`K_2 > 0`),
        " and (3) of ",
        ref("cosh_sinh_basic_properties"),
        ", ",
        math(String.raw`W`),
        " is positive definite by ",
        ref("positive_real_multiple_preserves_positive_definite"),
        " (",
        math(String.raw`n \to d,\ \alpha \to (2s_2)^{M_{\mathrm{col}}/2},\ A \to (B^*A)B`),
        ").",
      ]),
      paragraph([
        "Next we show real symmetry. By Step 2, ",
        math(String.raw`B`),
        " and ",
        math(String.raw`A`),
        " are real symmetric, so by ",
        ref("def_real_symmetric_complex_matrix"),
        ", ",
        math(String.raw`B^\top = B`),
        ", ",
        math(String.raw`A^\top = A`),
        ", and the entries of ",
        math(String.raw`B`),
        " and ",
        math(String.raw`A`),
        " are all real. First we compute the transpose of ",
        math(String.raw`V_2`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
V_2^\top
&=\bigl((2s_2)^{M_{\mathrm{col}}/2}A\bigr)^\top
  &&\bigl(\because\ \text{from the beginning of Step 3,}\ V_2=(2s_2)^{M_{\mathrm{col}}/2}A\bigr)\\
&=(2s_2)^{M_{\mathrm{col}}/2}A^\top
  &&\bigl(\because\ \blkref{transpose_of_matrix_scalar_multiple}\ (\text{the numbers of rows and columns of the claim } m, n \to d,\ c \to \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}},\ A \to A)\bigr)\\
&=(2s_2)^{M_{\mathrm{col}}/2}A
  &&\bigl(\because\ \text{Step 2:}\ A^\top = A\bigr)\\
&=V_2
  &&\bigl(\because\ \text{from the beginning of Step 3,}\ V_2=(2s_2)^{M_{\mathrm{col}}/2}A\bigr)
\end{aligned}`),
      paragraph([
        "Using this, we compute the transpose of ",
        math(String.raw`W`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
W^\top
&=\bigl((B V_2) B\bigr)^\top
  &&\bigl(\because\ \blkref{def_symmetrized_transfer_matrix},\ B = V_1^{1/2}\ \blkref{def_transfer_matrix_square_root}\bigr)\\
&=B^\top\bigl(B V_2\bigr)^\top
  &&\bigl(\because\ \blkref{transpose_of_matrix_product}\ (\text{the numbers of rows and columns of the claim } m, n, p \to d,\ A \to BV_2,\ B \to B)\bigr)\\
&=B^\top\bigl(V_2^\top B^\top\bigr)
  &&\bigl(\because\ \blkref{transpose_of_matrix_product}\ (\text{the numbers of rows and columns of the claim } m, n, p \to d,\ A \to B,\ B \to V_2)\bigr)\\
&=B\bigl(V_2^\top B\bigr)
  &&\bigl(\because\ \text{Step 2:}\ B^\top = B\ \text{applied at 2 places simultaneously}\bigr)\\
&=B\bigl(V_2 B\bigr)
  &&\bigl(\because\ \text{obtained above:}\ V_2^\top = V_2\bigr)\\
&=\bigl(B V_2\bigr)B
  &&\bigl(\because\ \blkref{mat_mult_associative}\ (\text{the numbers of rows and columns of the claim } m, n, p, q \to d,\ A \to B,\ B \to V_2,\ C \to B)\bigr)\\
&=W
  &&\bigl(\because\ \blkref{def_symmetrized_transfer_matrix},\ B = V_1^{1/2}\ \blkref{def_transfer_matrix_square_root}\bigr)
\end{aligned}`),
      paragraph([
        "We check that the entries are real (",
        ref("def_matrix_with_real_entries"),
        "). The entries of ",
        math(String.raw`A`),
        " are all real, so by ",
        ref("real_scalar_multiple_of_real_entry_matrix_has_real_entries"),
        " (",
        math(String.raw`\text{the numbers of rows and columns of the claim } m, n \to d,\ c \to (2s_2)^{M_{\mathrm{col}}/2},\ B \to A`),
        "), the entries of ",
        math(String.raw`V_2 = (2s_2)^{M_{\mathrm{col}}/2}A`),
        " are all real. The entries of ",
        math(String.raw`B`),
        " and ",
        math(String.raw`V_2`),
        " are all real, so by ",
        ref("product_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`\text{the numbers of rows and columns of the claim } m, n, p \to d,\ A \to B,\ B \to V_2`),
        "), the entries of ",
        math(String.raw`BV_2`),
        " are all real, and by ",
        ref("product_of_real_entry_matrices_has_real_entries"),
        " once more (",
        math(String.raw`\text{the numbers of rows and columns of the claim } m, n, p \to d,\ A \to BV_2,\ B \to B`),
        "), the entries of ",
        math(String.raw`W = (BV_2)B`),
        " are all real. Together with the symmetry under transposition, ",
        math(String.raw`W`),
        " is real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        ").",
      ]),
      paragraph([
        "Invertibility. We use ",
        math(String.raw`R=\mathrm{Mat}(d,\mathbb{C})`),
        ", obtained by taking ",
        math(String.raw`M`),
        " in ",
        ref("def_invertible_elements_of_R"),
        " to be ",
        math(String.raw`M_{\mathrm{col}}`),
        ", together with its identity matrix ",
        math(String.raw`I`),
        " and its set of invertible elements ",
        math(String.raw`R^\times`),
        " (",
        math(String.raw`-\tfrac12 K_1D := -\bigl(\tfrac12 K_1D\bigr)`),
        " is the negation from ",
        ref("def_matrix_negation"),
        "). From ",
        math(String.raw`B'B = I`),
        " in Step 2 and the following chain, ",
        math(String.raw`B \in R^\times`),
        " (",
        ref("def_invertible_elements_of_R"),
        " with ",
        math(String.raw`g \to B,\ h \to B'`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
BB'
&=\exp\!\left(\tfrac12 K_1D\right)\exp\!\left(-\tfrac12 K_1D\right)
  &&\bigl(\because\ B,\ B'\ \text{as set}\bigr)\\
&=\exp\!\left(-\left(-\tfrac12 K_1D\right)\right)\exp\!\left(-\tfrac12 K_1D\right)
  &&\bigl(\because\ \blkref{matrix_double_negation}\ (m\to d,\ n\to d,\ A\to \tfrac12 K_1D)\bigr)\\
&=I
  &&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to d,\ A\to -\tfrac12 K_1D)\bigr)
\end{aligned}`),
      displayMath(String.raw`BV_2\in R^\times
\qquad\bigl(\because\ B \in R^\times,\ \blkref{V2_invertible},\ \blkref{def_invertible_elements_of_R}\text{ (ii)}\ (g_1\to B,\ g_2\to V_2)\bigr)`),
      displayMath(String.raw`\begin{aligned}
W
&=\left(BV_2\right)B
  &&\bigl(\because\ \blkref{def_symmetrized_transfer_matrix},\ B = V_1^{1/2}\ \blkref{def_transfer_matrix_square_root}\bigr)\\
&\in R^\times
  &&\bigl(\because\ \text{from the previous formula,}\ BV_2\in R^\times,\ B \in R^\times,\ \blkref{def_invertible_elements_of_R}\text{ (ii)}\ (g_1\to BV_2,\ g_2\to B)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: Step 2 が「def_hermitian_positive_definite の最後の注意より実対称行列はエルミート」と定義の中の主張を引いていたのを、それを切り出した主張 real_symmetric_matrix_is_hermitian と定義 def_real_symmetric_complex_matrix を引く形にし、当てはめ（n → 2^{M_col}、A → K_1D と A → S_2）を書いた。exp_hermitian_is_positive_definite を当てはめる ½K_1D がエルミートであることの根拠が無かったので、real_multiple_of_hermitian_is_hermitian（α → ½、A → K_1D）を足した。Step 1 の K_1D・S_2 の実対称性の論証（名前だけの根拠が残る）は変えていない。主張は変えていない。",
        "2026-11-05（Lean の通しの証明のゴールラインの確認）: Step 2 の最後の散文「実対称行列の冪は実対称で、def_exp の級数の部分和は実対称、star_preserves_norm_and_limits (3) と同じ議論（転置もノルムを保つ）から極限も実対称」を、新しい主張 exp_of_real_symmetric_is_real_symmetric を A → ½K_1D・A → S_2 で引く形にした。½K_1D が実対称であることを、成分の実性（real_scalar_multiple_of_real_entry_matrix_has_real_entries）と転置の 3 行の鎖（transpose_of_matrix_scalar_multiple と Step 1）で書いた。主張は変えていない。",
        "2026-11-04: SageMath の検算（sagemath/check/W_is_real_symmetric_positive_definite/）を付けるにあたり、可逆性の段を直した。旧い段は Wx = 0 から x^⊤Wx = 0 を作って正定値性で x = 0 としていたが、正定値性（def_hermitian_positive_definite）は x ∈ ℂ^n の x^*Wx についての条件で、複素の x では x^⊤Wx = 0 から x = 0 は従わない（検算で、実対称正定値な W と x = u + iv（u^⊤Wu = v^⊤Wv、u^⊤Wv = 0）で x^⊤Wx = 0 となる例を作った）。また核が {0} であることから可逆を導く主張は本文に無かった。可逆性を、BB' = I の 3 行の鎖（matrix_double_negation・exp_of_negative_is_left_inverse）と Step 2 の B'B = I による B ∈ R^×、V2_invertible、def_invertible_elements_of_R (ii) の 2 回の適用で示す形にした。主張の「とくに W は可逆」を、def_invertible_elements_of_R の意味で可逆と書いた（内容は不変）。",
        "2026-11-05（Lean の通しの証明のゴールラインの確認）: Step 1 の K_1D の実対称性が「iH_is_real_symmetric の Step 3 で見たとおり」と散文で済ませていた（その Step 3 は 1 ≤ m ≤ M_col−1 の σ_m^zσ_{m+1}^z しか扱わず、周期端 σ_{M_col}^zσ_1^z を覆わない）のを、(σ_k^z)^⊤ = σ_k^z の 5 行、(σ_m^zσ_{m+1}^z)^⊤ の 5 行（m^+ を置き、transpose_of_matrix_product と distinct_site_pauli_matrices_commute で。M_col = 1 は同じ行列）、(K_1D)^⊤ の 5 行と、成分の実性の 2 段落（kronecker_of_real_entry_matrices_has_real_entries・product_of_real_entry_matrices_has_real_entries・finite_sum_of_real_entry_matrices_has_real_entries・real_scalar_multiple_of_real_entry_matrix_has_real_entries）に書き直した。主張は不変。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: Step 3 の転置の鎖 4 行が「転置の積の法則 (ABC)^⊤ = C^⊤B^⊤A^⊤」と「B^⊤ = B, V_2^⊤ = V_2」を名前だけで引いていたのを、V_2^⊤ = V_2 の 4 行（Step 3 冒頭の V_2 = (2s_2)^{M_col/2}A・transpose_of_matrix_scalar_multiple・Step 2 の A^⊤ = A）と W^⊤ の 7 行（transpose_of_matrix_product を 2 回、Step 2 の B^⊤ = B、V_2^⊤ = V_2、mat_mult_associative）に書き直した。主張の「W は成分がすべて実数」を示す段が無かったので、real_scalar_multiple_of_real_entry_matrix_has_real_entries と product_of_real_entry_matrices_has_real_entries を 2 回引く段を足した。Step 1 の「iH_is_real_symmetric の Step 1 より S_2 も実対称」と S_2 の表示の根拠を、主張そのものを引く形に直した（実対称性を示すのはその Step 3）。Step 3 冒頭の V_2 = (2s_2)^{M_col/2}A の根拠を、V2_exponential_representation の exp(iK_2^*H_2) と S_2・A の置き方に直した。主張は不変。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: Step 3 の W の鎖の「スカラー倍と行列積の結合則」（名前だけの根拠）を、scalar_multiple_factors_out_of_right_factor（B(cA) = c(BA)）と scalar_multiple_factors_out_of_left_factor（(c(BA))B = c((BA)B)）を引く 2 行に割り、鎖の各行の括弧を def_symmetrized_transfer_matrix の W = (BV_2)B に合わせた（4 行 → 5 行）。c = (2s_2)^{M_col/2} を ℂ の元として使うこと（inclusion_rr_to_cc）の断りを Step 3 の冒頭へ移した。続く段落の B^*AB = B^*(AB) を、鎖の終わりの (B^*A)B と mat_mult_associative で結ぶ形にした。主張は不変。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 証明の中で行列の大きさを添字なしの 2^{M_col} で書いていた 24 行 25 か所（当てはめの「主張の行数・列数 m, n, p → 2^{M_col}」、X ∈ Mat(2^{M_col},ℂ)、R = Mat(2^{M_col},ℂ) ほか）を、証明の冒頭で d := 2_ℤ^{M_col}（def_power_of_integer の ℤ の冪、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元）と置いて d で書いた（同じ章の def_W_real・trace_of_W_power_via_W_real と同じ書き方。ℝ の元 2_ℝ^{M_col} と同じ記号を使わないため）。W ∈ Mat(d,ℂ) の出典として def_symmetrized_transfer_matrix を引いた。当てはめが書かれていなかった real_multiple_of_hermitian_is_hermitian・exp_hermitian_is_positive_definite・exp_of_negative_is_left_inverse（Step 2）・congruence_preserves_positive_definite・positive_real_multiple_preserves_positive_definite に n → d ほかの当てはめを書いた。主張・値・手順は変えていない。",
      ],
    },
  },
  {
    id: "maxeig_definition_W_real",
    kind: "definition",
    title: { tex: String.raw`W \text{: the real matrix } W_{\mathbb{R}}` },
    labels: ["def_W_real"],
    lean: ["Ising2D.physicalSymTransferR", "Ising2D.physicalSymTransferR_eq_realMatrixOfRealEntries", "Ising2D.ofReal_physicalSymTransferR_apply"],
    statement: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (a power from ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "). Since the matrix ",
        math(String.raw`W \in \mathrm{Mat}(d,\mathbb{C})`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        " has all entries real (",
        ref("def_matrix_with_real_entries"),
        ") by ",
        ref("W_is_real_symmetric_positive_definite"),
        ", ",
        ref("def_real_matrix_of_real_entry_matrix"),
        " (",
        math(String.raw`m \to d,\ n \to d,\ B \to W`),
        ") determines",
      ]),
      displayMath(String.raw`W_{\mathbb{R}} := \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(W) \in \mathrm{Mat}(d,\mathbb{R})`),
      paragraph([
        "By ",
        ref("def_real_matrix_of_real_entry_matrix"),
        ", for all ",
        math(String.raw`k, l \in \{1,\dots,d\}`),
        " we have ",
        math(String.raw`\bigl((W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}} = W_{kl}`),
        " (",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_rayleigh_sup の中で定めていた W_ℝ := ϱ(W) を、W_ℝ の対称性（W_real_is_symmetric）と正定値性（W_real_is_positive_definite）が def_rayleigh_sup より前に引けるよう、独立の定義ブロックに切り出した。中身は変えていない。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 行列の大きさを添字なしの 2^{M_col} で書いていたのを、主張の冒頭で d := 2_ℤ^{M_col}（def_power_of_integer の ℤ の冪、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元）と置いて d で書いた（同じ章の trace_of_W_power_via_W_real と同じ書き方。ℝ の元 2_ℝ^{M_col} と同じ記号を使わないため）。W が Mat(d,ℂ) の元であることの出典として def_symmetrized_transfer_matrix を引いた。値と手順は変えていない。",
      ],
    },
  },
  {
    id: "maxeig_claim_W_real_is_symmetric",
    kind: "claim",
    title: { tex: String.raw`W_{\mathbb{R}} \text{ is symmetric}` },
    labels: ["W_real_is_symmetric"],
    lean: ["Ising2D.W_real_is_symmetric", "Ising2D.W_real_entry_symm"],
    statement: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (a power from ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "). The matrix ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " of ",
        ref("def_W_real"),
        " is symmetric in the sense of ",
        ref("def_real_symmetric_matrix"),
        " (",
        math(String.raw`n \to d,\ P \to W_{\mathbb{R}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`k, l \in \{1,\dots,d\}`),
        ". By ",
        ref("W_is_real_symmetric_positive_definite"),
        ", ",
        math(String.raw`W^{\top} = W`),
        " (the transpose is that of ",
        ref("def_matrix_transpose"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}}
&= W_{kl}
  &&\bigl(\because\ \blkref{def_W_real}\bigr)\\
&= \bigl(W^{\top}\bigr)_{kl}
  &&\bigl(\because\ W^{\top} = W\ \text{(}\blkref{W_is_real_symmetric_positive_definite}\text{)}\bigr)\\
&= W_{lk}
  &&\bigl(\because\ \blkref{def_matrix_transpose}\bigr)\\
&= \bigl((W_{\mathbb{R}})_{lk}\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_W_real}\bigr)
\end{aligned}`),
      paragraph([
        "Hence, by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to (W_{\mathbb{R}})_{kl},\ b \to (W_{\mathbb{R}})_{lk}`),
        "), ",
        math(String.raw`(W_{\mathbb{R}})_{kl} = (W_{\mathbb{R}})_{lk}`),
        ". Since ",
        math(String.raw`k, l`),
        " are arbitrary, ",
        math(String.raw`W_{\mathbb{R}}`),
        " is symmetric in the sense of ",
        ref("def_real_symmetric_matrix"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。rayleigh_bounds_operator_norm などが psd_cauchy_schwarz を W に当てるとき、psd_cauchy_schwarz が求める「実数の行列で対称」を W について示す主張が本文に無かった（W_is_real_symmetric_positive_definite は複素行列 W の W^⊤ = W を述べる）。W_ℝ について示す主張として足した。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 行列の大きさを添字なしの 2^{M_col} で書いていたのを、主張の冒頭で d := 2_ℤ^{M_col}（def_power_of_integer の ℤ の冪、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元）と置いて d で書いた（同じ章の trace_of_W_power_via_W_real と同じ書き方。ℝ の元 2_ℝ^{M_col} と同じ記号を使わないため）。値と手順は変えていない。",
      ],
    },
  },
  {
    id: "maxeig_claim_W_real_is_positive_definite",
    kind: "claim",
    title: { tex: String.raw`x \neq 0 \text{ implies } x^\top W_{\mathbb{R}} x > 0` },
    labels: ["W_real_is_positive_definite"],
    lean: ["Ising2D.W_real_is_positive_definite", "Ising2D.conjugate_bilinear_value_of_real_vector_W", "Ising2D.physicalSymTransferR_posDef"],
    statement: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (a power from ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "). For the matrix ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " of ",
        ref("def_W_real"),
        ", if ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        " satisfies ",
        math(String.raw`x \neq 0`),
        " (",
        math(String.raw`x_k \neq 0`),
        " for some ",
        math(String.raw`k`),
        "), then ",
        math(String.raw`x^\top W_{\mathbb{R}} x > 0`),
        ". Here ",
        math(String.raw`x^\top W_{\mathbb{R}} x`),
        " is the value of ",
        ref("def_real_bilinear_value"),
        " (",
        math(String.raw`n \to d,\ P \to W_{\mathbb{R}},\ y \to x`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Define ",
        math(String.raw`\xi \in \mathbb{C}^{d}`),
        " by ",
        math(String.raw`\xi_k := (x_k)_{\mathbb{C}}`),
        " (",
        math(String.raw`k \in \{1,\dots,d\}`),
        ", ",
        ref("inclusion_rr_to_cc"),
        "). Take ",
        math(String.raw`k`),
        " with ",
        math(String.raw`x_k \neq 0`),
        "; if ",
        math(String.raw`\xi_k = 0_{\mathbb{C}} = (0)_{\mathbb{C}}`),
        ", then by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to x_k,\ b \to 0`),
        ") we would have ",
        math(String.raw`x_k = 0`),
        ", a contradiction, so ",
        math(String.raw`\xi_k \neq 0_{\mathbb{C}}`),
        ", that is, ",
        math(String.raw`\xi \neq 0`),
        " (the zero vector of ",
        ref("def_zero_matrix"),
        "). By ",
        ref("W_is_real_symmetric_positive_definite"),
        ", ",
        math(String.raw`W`),
        " is positive definite in the sense of ",
        ref("def_hermitian_positive_definite"),
        ", so there exists ",
        math(String.raw`\rho \in \mathbb{R}_{>0}`),
        " satisfying ",
        math(String.raw`\xi^* W \xi = \rho_{\mathbb{C}}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\rho_{\mathbb{C}}
&= \xi^* W \xi
  &&\bigl(\because\ \rho\ \text{as chosen}\bigr)\\
&= \sum_{k=1}^{d}\sum_{l=1}^{d} \overline{\xi_k}\,W_{kl}\,\xi_l
  &&\bigl(\because\ \blkref{def_conjugate_bilinear_value}\ (n \to d,\ A \to W,\ \text{the variables of the definition}\ x, y \to \xi)\bigr)\\
&= \sum_{k=1}^{d}\sum_{l=1}^{d} \overline{(x_k)_{\mathbb{C}}}\,W_{kl}\,(x_l)_{\mathbb{C}}
  &&\bigl(\because\ \xi\ \text{as set}\bigr)\\
&= \sum_{k=1}^{d}\sum_{l=1}^{d} (x_k)_{\mathbb{C}}\,W_{kl}\,(x_l)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{complex_conjugate_of_real_inclusion}\ (r \to x_k)\ \text{applied to each term}\bigr)\\
&= \sum_{k=1}^{d}\sum_{l=1}^{d} (x_k)_{\mathbb{C}}\,\bigl((W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}}\,(x_l)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_W_real}\ \text{:}\ \bigl((W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}} = W_{kl}\ \text{applied to each term}\bigr)\\
&= \sum_{k=1}^{d}\sum_{l=1}^{d} \bigl(x_k\,(W_{\mathbb{R}})_{kl}\bigr)_{\mathbb{C}}\,(x_l)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to x_k,\ b \to (W_{\mathbb{R}})_{kl})\ \text{applied to each term}\bigr)\\
&= \sum_{k=1}^{d}\sum_{l=1}^{d} \bigl(x_k\,(W_{\mathbb{R}})_{kl}\,x_l\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to x_k\,(W_{\mathbb{R}})_{kl},\ b \to x_l)\ \text{applied to each term}\bigr)\\
&= \sum_{k=1}^{d}\Bigl(\sum_{l=1}^{d} x_k\,(W_{\mathbb{R}})_{kl}\,x_l\Bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m \to d,\ r_j \to x_k\,(W_{\mathbb{R}})_{kj}\,x_j)\ \text{applied to each}\ k\ \text{}\bigr)\\
&= \Bigl(\sum_{k=1}^{d}\sum_{l=1}^{d} x_k\,(W_{\mathbb{R}})_{kl}\,x_l\Bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m \to d,\ r_j \to \textstyle\sum_{l} x_j\,(W_{\mathbb{R}})_{jl}\,x_l)\bigr)\\
&= \bigl(x^\top W_{\mathbb{R}} x\bigr)_{\mathbb{C}}
  &&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to d,\ P \to W_{\mathbb{R}},\ y \to x)\bigr)
\end{aligned}`),
      paragraph([
        "Hence, by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to \rho,\ b \to x^\top W_{\mathbb{R}} x`),
        "), ",
        math(String.raw`x^\top W_{\mathbb{R}} x = \rho > 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_rayleigh_sup の 𝓡 ⊆ ℝ_{>0} と、rayleigh_bounds_operator_norm などが psd_cauchy_schwarz を W に当てるときの半正定値性（x^⊤Wx ≥ 0）を、複素行列 W の正定値性（x ∈ ℂ^n の x^*Wx についての条件）から実数の x の x^⊤W_ℝx へ移す段が本文に無かった。x を ℂ^n へ成分ごとに包含した ξ について ξ^*Wξ = (x^⊤W_ℝx)_ℂ を示す主張として足した。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 行列の大きさ d := 2^{M_col} を def_power_of_integer の ℤ の冪 2_ℤ^{M_col} と書き、d ∈ ℤ_{≥1} を power_of_two_in_integers_is_at_least_one で示した（同じ記号 2^{M_col} を ℤ の元と ℝ の元に使い回さないため）。値と手順は変えていない。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 主張が行列の大きさを添字なしの 2^{M_col} で書き、証明が d := 2_ℤ^{M_col} を置いていた（ブロックの中で書き方が二通り）のを、d の置き方を主張の冒頭へ移し、主張も d := 2_ℤ^{M_col}（def_power_of_integer の ℤ の冪、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元）の d で書いた（同じ章の trace_of_W_power_via_W_real と同じ書き方。ℝ の元 2_ℝ^{M_col} と同じ記号を使わないため）。値と手順は変えていない。",
      ],
    },
  },
  {
    id: "maxeig_claim_W_real_is_positive_semidefinite",
    kind: "claim",
    title: { tex: String.raw`u^\top W_{\mathbb{R}} u \geq 0` },
    labels: ["W_real_is_positive_semidefinite"],
    lean: ["Ising2D.W_real_is_positive_semidefinite"],
    statement: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (a power from ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "). For the matrix ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " of ",
        ref("def_W_real"),
        ", ",
        math(String.raw`u^\top W_{\mathbb{R}} u \geq 0`),
        " for all ",
        math(String.raw`u \in \mathbb{R}^{d}`),
        ". Here ",
        math(String.raw`u^\top W_{\mathbb{R}} u`),
        " is the value of ",
        ref("def_real_bilinear_value"),
        " (",
        math(String.raw`n \to d,\ P \to W_{\mathbb{R}},\ x \to u,\ y \to u`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`u \in \mathbb{R}^{d}`),
        ". If ",
        math(String.raw`u \neq 0`),
        ", then ",
        math(String.raw`u^\top W_{\mathbb{R}} u > 0`),
        " by ",
        ref("W_real_is_positive_definite"),
        " (",
        math(String.raw`x \to u`),
        "). If ",
        math(String.raw`u = 0`),
        " (",
        math(String.raw`u_k = 0`),
        " for all ",
        math(String.raw`k`),
        "), then",
      ]),
      displayMath(String.raw`\begin{aligned}
u^\top W_{\mathbb{R}} u
&= \sum_{k=1}^{d}\sum_{l=1}^{d} \bigl(u_k\,(W_{\mathbb{R}})_{kl}\bigr)\,u_l
  &&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to d,\ P \to W_{\mathbb{R}},\ x \to u,\ y \to u)\bigr)\\
&= \sum_{k=1}^{d}\sum_{l=1}^{d} \bigl(0\cdot(W_{\mathbb{R}})_{kl}\bigr)\cdot 0
  &&\bigl(\because\ u_k = 0,\ u_l = 0\ \text{applied to each term}\bigr)\\
&= \sum_{k=1}^{d}\sum_{l=1}^{d} 0\cdot 0
  &&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to (W_{\mathbb{R}})_{kl})\ \text{applied to each term}\bigr)\\
&= \sum_{k=1}^{d}\sum_{l=1}^{d} 0
  &&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\ \text{applied to each term}\bigr)\\
&= 0
  &&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{: adding its sum from the left, and in}\ \mathbb{R}\ \text{,}\ 0 + 0 = 0\bigr)
\end{aligned}`),
      paragraph([
        "In either case, ",
        math(String.raw`u^\top W_{\mathbb{R}} u \geq 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。rayleigh_bounds_operator_norm と moment_log_convexity は psd_cauchy_schwarz を W に当てるとき、その仮定の半正定値性を W_is_real_symmetric_positive_definite（複素行列 W の正定値性）から「とくに半正定値」として名前だけで取っていた。実数の行列 W_ℝ について、正定値性（W_real_is_positive_definite）と u = 0 の 5 行の鎖から示す主張として足した。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 行列の大きさを添字なしの 2^{M_col} で書いていたのを、主張の冒頭で d := 2_ℤ^{M_col}（def_power_of_integer の ℤ の冪、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元）と置いて d で書いた（同じ章の trace_of_W_power_via_W_real と同じ書き方。ℝ の元 2_ℝ^{M_col} と同じ記号を使わないため）。値と手順は変えていない。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: u = 0 の鎖の 3 行目と 4 行目の根拠が名前だけの「ℝ で 0·a = 0（a → (W_ℝ)_kl）」「同（a → 0）」だった（0 を掛けると 0 になることは体の公理に含まれない）ので、real_zero_times_is_zero（x → (W_ℝ)_kl）・同（x → 0）の参照に替えた（式は不変）。",
      ],
    },
  },
  {
    id: "maxeig_claim_trace_of_W_power_via_W_real",
    kind: "claim",
    title: { tex: String.raw`\mathrm{tr}(W^q) = \Bigl(\sum_k ((W_{\mathbb{R}})^q)_{kk}\Bigr)_{\mathbb{C}}` },
    labels: ["trace_of_W_power_via_W_real"],
    lean: ["Ising2D.trace_of_W_power_via_W_real"],
    statement: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (a power from ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "), and let ",
        math(String.raw`W \in \mathrm{Mat}(d,\mathbb{C})`),
        " be the matrix of ",
        ref("def_symmetrized_transfer_matrix"),
        " and ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " the matrix of ",
        ref("def_W_real"),
        ". For all ",
        math(String.raw`q \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(String.raw`\mathrm{tr}\!\left(W^q\right) = \Bigl(\sum_{k=1}^{d} \bigl((W_{\mathbb{R}})^q\bigr)_{kk}\Bigr)_{\mathbb{C}}`),
      paragraph([
        "holds. The trace on the left-hand side is that of ",
        ref("def_trace"),
        ", the sum on the right-hand side is the finite sum of ",
        ref("def_finite_sum_of_real_numbers"),
        ", ",
        math(String.raw`W^q`),
        " is the power in (1) of ",
        ref("def_exp"),
        " with ",
        math(String.raw`K = \mathbb{C}`),
        ", ",
        math(String.raw`(W_{\mathbb{R}})^q`),
        " is the power in the same (1) with ",
        math(String.raw`K = \mathbb{R}`),
        ", and ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "By ",
        ref("W_is_real_symmetric_positive_definite"),
        ", the entries of ",
        math(String.raw`W`),
        " are all real, so ",
        math(String.raw`W \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "), and by ",
        ref("def_W_real"),
        ", ",
        math(String.raw`W_{\mathbb{R}} = \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(W)`),
        ". By ",
        ref("real_matrix_of_real_entry_matrix_preserves_power"),
        " (",
        math(String.raw`n \to d,\ A \to W`),
        "), the entries of ",
        math(String.raw`W^q`),
        " are all real and ",
        math(String.raw`(W^q)_{\mathbb{R}} = (W_{\mathbb{R}})^q`),
        ". Using this,",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\!\left(W^q\right)
&= \sum_{k=1}^{d} (W^q)_{kk}
&&(\because \blkref{def_trace}\ (n \to d,\ A \to W^q)) \\
&= \sum_{k=1}^{d} \bigl(((W^q)_{\mathbb{R}})_{kk}\bigr)_{\mathbb{C}}
&&(\because \blkref{def_real_matrix_of_real_entry_matrix}\ (m, n \to d,\ B \to W^q)\ \text{applied simultaneously to the}\ d\ \text{terms}) \\
&= \sum_{k=1}^{d} \Bigl(\bigl((W_{\mathbb{R}})^q\bigr)_{kk}\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_matrix_of_real_entry_matrix_preserves_power}\ (n \to d,\ A \to W)\ \text{:}\ (W^q)_{\mathbb{R}} = (W_{\mathbb{R}})^q) \\
&= \Bigl(\sum_{k=1}^{d} \bigl((W_{\mathbb{R}})^q\bigr)_{kk}\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_finite_sum}\ (m \to d,\ r_k \to ((W_{\mathbb{R}})^q)_{kk}))
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。W^q のトレースを W_ℝ の冪の対角成分の実数の和で言う主張が本文に無かったので足した。いまは Lean の partitionFunction_eq_trace_physicalSymTransferR_pow が使い、本文の trace_power_upper_bound・trace_power_sandwich・partition_function_sandwich を W_ℝ で書き直すときに引く予定である。数値検証: sagemath/check/trace_of_W_power_via_W_real/。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 3 つの書き直しは済んだ。本文でこの主張を引くのは partition_function_sandwich の準備（(Z(K_1,K_2))_ℂ = tr(W^{N_row}) = T_ℂ）だけで、trace_power_upper_bound・trace_power_sandwich は Σ_k ((W_ℝ)^n)_kk を直接述べるので引かない。Lean で引くのは partition_function_eq_sum_diag_W_real_pow（旧名 partitionFunction_eq_trace_physicalSymTransferR_pow）である。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 行列の大きさ d := 2^{M_col} を def_power_of_integer の ℤ の冪 2_ℤ^{M_col} と書き、d ∈ ℤ_{≥1} を power_of_two_in_integers_is_at_least_one で示した（同じ記号 2^{M_col} を ℤ の元と ℝ の元に使い回さないため）。値と手順は変えていない。",
      ],
    },
  },
  {
    id: "maxeig_claim_unit_norm_vector_is_nonzero",
    kind: "claim",
    title: { tex: String.raw`\|x\| = 1 \text{ implies } x \neq 0` },
    labels: ["unit_norm_vector_is_nonzero"],
    lean: ["Ising2D.ne_zero_of_unit_norm"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`d \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        ", and let ",
        math(String.raw`\|\cdot\|`),
        " be the norm of ",
        ref("def_matrix_norm"),
        " (",
        math(String.raw`K = \mathbb{R}`),
        "). If ",
        math(String.raw`\|x\| = 1`),
        ", then ",
        math(String.raw`x \neq 0`),
        " (",
        math(String.raw`x_j \neq 0`),
        " for some ",
        math(String.raw`j \in \{1,\dots,d\}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Assume ",
        math(String.raw`x = 0`),
        " (",
        math(String.raw`x_j = 0`),
        " for all ",
        math(String.raw`j \in \{1,\dots,d\}`),
        "). Then",
      ]),
      displayMath(String.raw`\begin{aligned}
\|x\|
&= \sqrt{\textstyle\sum_{j=1}^{d}|x_j|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{def_matrix_norm}\ (K = \mathbb{R},\ d \to d,\ w \to x)\bigr)\\
&= \sqrt{\textstyle\sum_{j=1}^{d}|0|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ x_j = 0\ \text{applied to each term}\bigr)\\
&= \sqrt{\textstyle\sum_{j=1}^{d}0^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{def_real_absolute_value}\ \text{: in the case}\ 0 \geq 0\ \text{,}\ |0| = 0\ \text{applied to each term}\bigr)\\
&= \sqrt{\textstyle\sum_{j=1}^{d}0}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \mathbb{R}\ \text{:}\ 0^2 = 0\ \text{applied to each term}\bigr)\\
&= \sqrt{0}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{: adding its sum from the left, and in}\ \mathbb{R}\ \text{,}\ 0 + 0 = 0\bigr)\\
&= 0
  &&\bigl(\because\ \blkref{sqrt_of_real_zero_is_zero}\bigr)
\end{aligned}`),
      paragraph([
        "In ",
        math(String.raw`\mathbb{R}`),
        " we have ",
        math(String.raw`0 \neq 1`),
        " (",
        math(String.raw`\mathbb{R}`),
        " is a field, ",
        ref("set_and_algebra_notation"),
        "), so ",
        math(String.raw`\|x\| = 0`),
        " contradicts ",
        math(String.raw`\|x\| = 1`),
        ". Hence ",
        math(String.raw`x \neq 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。def_rayleigh_sup の 𝓡 ⊆ ℝ_{>0} の段にあった「x = 0 と仮定して ‖x‖ = 0 に着く 6 行の鎖」を、そのまま独立した主張として切り出した（値と鎖は不変）。moment_log_convexity の【(W_ℝ)^a x は零でない】が定義のブロックの中の鎖を散文で指していたので、主張として引けるようにするためである。def_rayleigh_sup・moment_log_convexity・c_between_Lambda_half_and_twice_Lambda_half（Step 2 の準備の u ≠ 0）はこの主張を引く。trace_power_sandwich は 𝓡 ⊆ ℝ_{>0}（def_rayleigh_sup）を引くので、この主張を直接は引かない。Lean は Ising2D.ne_zero_of_unit_norm（ThermodynamicLimit/RowLimitAndMaxEigenvalue/ClaimUnitNormVectorIsNonzero.lean）。数値検証: sagemath/check/unit_norm_vector_is_nonzero/。",
      ],
    },
  },
  {
    id: "maxeig_006_definition_rayleigh_sup",
    kind: "definition",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 8 },
    title: { tex: String.raw`c(M_{\mathrm{col}}) := \sup_{\|x\|=1} x^\top W_{\mathbb{R}} x` },
    labels: ["def_rayleigh_sup"],
    lean: ["Ising2D.rayleighSup", "Ising2D.physicalRayleighSup", "Ising2D.rayleighSet", "Ising2D.rayleighSet_bddAbove", "Ising2D.vecNorm_single", "Ising2D.rayleighSet_nonempty", "Ising2D.rayleighSup_pos", "Ising2D.rayleighSup_physicalSymTransferR_pos", "Ising2D.rayleighSet_physicalSymTransferR_pos", "Ising2D.quad_smul", "Ising2D.quad_le_rayleighSup_mul"],
    statement: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (a power from ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "), let ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " be the matrix of ",
        ref("def_W_real"),
        ", and set",
      ]),
      displayMath(
        String.raw`\mathcal{R} := \left\{\, x^\top W_{\mathbb{R}} x \ \middle|\ x \in \mathbb{R}^{d},\ \|x\| = 1 \,\right\} \subseteq \mathbb{R}_{>0}`,
      ),
      paragraph([
        "We show ",
        math(String.raw`\mathcal{R} \subseteq \mathbb{R}_{>0}`),
        ". Suppose ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        " satisfies ",
        math(String.raw`\|x\| = 1`),
        ". By ",
        ref("unit_norm_vector_is_nonzero"),
        " (",
        math(String.raw`d \to d,\ x \to x`),
        "), ",
        math(String.raw`x \neq 0`),
        ". Hence, by ",
        ref("W_real_is_positive_definite"),
        " (",
        math(String.raw`x \to x`),
        "), ",
        math(String.raw`x^\top W_{\mathbb{R}} x > 0`),
        ", and ",
        math(String.raw`\mathcal{R} \subseteq \mathbb{R}_{>0}`),
        ". ",
        math(String.raw`\mathcal{R}`),
        " is nonempty (by ",
        math(String.raw`\|e_1\| = 1`),
        ", shown below, we can take ",
        math(String.raw`e_1`),
        "). That it is bounded above follows from the following estimate via finite sums of entries. ",
        "Suppose ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        " satisfies ",
        math(String.raw`\|x\| = 1`),
        ", and take ",
        math(String.raw`i \in \{1,\dots,d\}`),
        ". Here ",
        math(String.raw`|\cdot|`),
        " is the absolute value of a real number from ",
        ref("def_real_absolute_value"),
        " (",
        math(String.raw`K = \mathbb{R}`),
        " in ",
        ref("def_matrix_norm"),
        "), and for each ",
        math(String.raw`k`),
        ", ",
        math(String.raw`|x_k| \geq 0`),
        ", so ",
        math(String.raw`|x_k|^2 = |x_k|\,|x_k| \geq 0`),
        ". Hence, by ",
        ref("finite_sum_of_nonnegative_reals_is_at_least_each_term"),
        " (",
        math(String.raw`m \to d,\ a_j \to |x_j|^2\ (j \in \{1,\dots,d\}),\ k \to i`),
        "), ",
        math(String.raw`\sum_{j=1}^{d}|x_j|^2 \geq |x_i|^2 \geq 0`),
        ", and ",
        math(String.raw`\sum_{j=1}^{d}|x_j|^2 \in \mathbb{R}_{\geq 0}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
|x_i|^2
&\leq \sum_{j=1}^{d}|x_j|^2
  &&\bigl(\because\ \blkref{finite_sum_of_nonnegative_reals_is_at_least_each_term}\ (m \to d,\ a_j \to |x_j|^2\ (j \in \{1,\dots,d\}),\ k \to i)\bigr)\\
&= \Bigl(\sqrt{\textstyle\sum_{j=1}^{d}|x_j|^2}^{\,(\mathbb{R}_{\ge 0})}\Bigr)^2
  &&\bigl(\because\ \blkref{definition_of_sqrt_r_positive}\ \text{:}\ y^2 = x\ \bigl(x \to \textstyle\sum_{j}|x_j|^2 \in \mathbb{R}_{\geq 0}\bigr)\bigr)\\
&= \|x\|^2
  &&\bigl(\because\ \blkref{def_matrix_norm}\ \text{:}\ \|w\|\ (K = \mathbb{R},\ d \to d,\ w \to x)\bigr)\\
&= 1^2
  &&\bigl(\because\ \|x\| = 1\bigr)
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`|x_i| \geq 0`),
        " and ",
        math(String.raw`1 \geq 0`),
        ", by ",
        ref("nonnegative_real_order_from_squares"),
        " (",
        math(String.raw`u \to |x_i|`),
        ", ",
        math(String.raw`v \to 1`),
        "), ",
        math(String.raw`|x_i| \leq 1`),
        ". Since ",
        math(String.raw`i`),
        " is arbitrary, ",
        math(String.raw`|x_k| \leq 1`),
        " for all ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ". Next, take ",
        math(String.raw`i, j \in \{1,\dots,d\}`),
        ". ",
        math(String.raw`(W_{\mathbb{R}})_{ij} \in \mathbb{R}`),
        " is an entry of ",
        math(String.raw`W_{\mathbb{R}}`),
        ", ",
        math(String.raw`x_i\,(W_{\mathbb{R}})_{ij}\,x_j := \bigl(x_i\,(W_{\mathbb{R}})_{ij}\bigr)\,x_j`),
        " is a term of ",
        ref("def_real_bilinear_value"),
        ", and ",
        math(String.raw`|x_i|\,|(W_{\mathbb{R}})_{ij}| \geq 0`),
        " (a product of nonnegative real numbers).",
      ]),
      displayMath(String.raw`\begin{aligned}
\left|x_i\,(W_{\mathbb{R}})_{ij}\,x_j\right|
&= \left|x_i\,(W_{\mathbb{R}})_{ij}\right|\,|x_j|
  &&\bigl(\because\ \blkref{real_abs_of_product}\ (a \to x_i\,(W_{\mathbb{R}})_{ij},\ b \to x_j)\bigr)\\
&= |x_i|\,|(W_{\mathbb{R}})_{ij}|\,|x_j|
  &&\bigl(\because\ \blkref{real_abs_of_product}\ (a \to x_i,\ b \to (W_{\mathbb{R}})_{ij})\bigr)\\
&\leq |x_i|\,|(W_{\mathbb{R}})_{ij}| \cdot 1
  &&\bigl(\because\ |x_j| \leq 1\ \text{: multiplying both sides from the left by the nonnegative real number}\ |x_i|\,|(W_{\mathbb{R}})_{ij}|\ \text{}\bigr)\\
&= |x_i|\,|(W_{\mathbb{R}})_{ij}|
  &&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{}\bigr)\\
&\leq 1 \cdot |(W_{\mathbb{R}})_{ij}|
  &&\bigl(\because\ |x_i| \leq 1\ \text{: multiplying both sides from the right by the nonnegative real number}\ |(W_{\mathbb{R}})_{ij}|\ \text{}\bigr)\\
&= |(W_{\mathbb{R}})_{ij}|
  &&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{}\bigr)
\end{aligned}`),
      paragraph([
        "Hence, for each ",
        math(String.raw`i`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\left|\sum_{j=1}^{d} x_i\,(W_{\mathbb{R}})_{ij}\,x_j\right|
&\leq \sum_{j=1}^{d} \left|x_i\,(W_{\mathbb{R}})_{ij}\,x_j\right|
  &&\bigl(\because\ \blkref{finite_sum_of_real_numbers_triangle_inequality}\ (m \to d,\ a_j \to x_i\,(W_{\mathbb{R}})_{ij}\,x_j)\bigr)\\
&\leq \sum_{j=1}^{d} |(W_{\mathbb{R}})_{ij}|
  &&\bigl(\because\ \blkref{finite_sum_of_real_numbers_is_monotone}\ (m \to d,\ a_j \to |x_i\,(W_{\mathbb{R}})_{ij}\,x_j|,\ b_j \to |(W_{\mathbb{R}})_{ij}|)\text{; the inequality for each}\ j\ \text{is the chain above}\bigr)
\end{aligned}`),
      paragraph([
        "and",
      ]),
      displayMath(String.raw`\begin{aligned}
x^\top W_{\mathbb{R}} x
&\leq \left|x^\top W_{\mathbb{R}} x\right|
  &&\bigl(\because\ \blkref{real_number_is_at_most_its_absolute_value}\ (q \to x^\top W_{\mathbb{R}} x)\bigr)\\
&= \left|\sum_{i=1}^{d}\sum_{j=1}^{d} x_i\,(W_{\mathbb{R}})_{ij}\,x_j\right|
  &&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to d,\ P \to W_{\mathbb{R}},\ y \to x)\bigr)\\
&\leq \sum_{i=1}^{d}\left|\sum_{j=1}^{d} x_i\,(W_{\mathbb{R}})_{ij}\,x_j\right|
  &&\bigl(\because\ \blkref{finite_sum_of_real_numbers_triangle_inequality}\ (m \to d,\ \text{index}\ j \to i,\ a_i \to \textstyle\sum_{j} x_i\,(W_{\mathbb{R}})_{ij}\,x_j)\bigr)\\
&\leq \sum_{i=1}^{d}\sum_{j=1}^{d} |(W_{\mathbb{R}})_{ij}|
  &&\bigl(\because\ \blkref{finite_sum_of_real_numbers_is_monotone}\ (m \to d,\ \text{index}\ j \to i,\ a_i \to \bigl|\textstyle\sum_{j} x_i\,(W_{\mathbb{R}})_{ij}\,x_j\bigr|,\ b_i \to \textstyle\sum_{j}|(W_{\mathbb{R}})_{ij}|)\text{; the inequality for each}\ i\ \text{is the chain above}\bigr)
\end{aligned}`),
      paragraph([
        "The right-hand side is a sum of finitely many real numbers that does not depend on ",
        math(String.raw`x`),
        ". Hence ",
        math(String.raw`\mathcal{R}`),
        " is bounded above. Here the real supremum",
      ]),
      displayMath(String.raw`c(M_{\mathrm{col}}) := \sup \mathcal{R} \in \mathbb{R}_{>0}`),
      paragraph([
        "is defined. **This is where we escape to the real numbers.** ",
        math(String.raw`\mathcal{R}`),
        " is in general neither a finite set nor a countable set, and the existence of the supremum relies on the property of ",
        math(String.raw`\mathbb{R}`),
        " that “every nonempty set of real numbers that is bounded above has a supremum”. Within the rational numbers, the same statement does not hold. ",
        "We show ",
        math(String.raw`c(M_{\mathrm{col}}) > 0`),
        ". Define ",
        math(String.raw`e_1 \in \mathbb{R}^{d}`),
        " by ",
        math(String.raw`(e_1)_1 := 1`),
        " and, if ",
        math(String.raw`i \neq 1`),
        ", ",
        math(String.raw`(e_1)_i := 0`),
        ". For ",
        math(String.raw`i \in \{2,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
|(e_1)_i|^2
&= |0|^2
  &&\bigl(\because\ i \neq 1\ \text{, so}\ (e_1)_i = 0\bigr)\\
&= 0^2
  &&\bigl(\because\ \blkref{def_real_absolute_value}\ \text{: in the case}\ 0 \geq 0\ \text{,}\ |0| = 0\bigr)\\
&= 0
  &&\bigl(\because\ \mathbb{R}\ \text{:}\ 0^2 = 0\bigr)
\end{aligned}`),
      paragraph(["and"]),
      displayMath(String.raw`\begin{aligned}
|(e_1)_1|^2
&= |1|^2
  &&\bigl(\because\ (e_1)_1 = 1\bigr)\\
&= 1^2
  &&\bigl(\because\ \blkref{def_real_absolute_value}\ \text{: in the case}\ 1 \geq 0\ \text{,}\ |1| = 1\bigr)\\
&= 1
  &&\bigl(\because\ \blkref{power_of_real_one_is_one}\ (m \to 2)\bigr)
\end{aligned}`),
      paragraph(["so"]),
      displayMath(String.raw`\begin{aligned}
\|e_1\|
&= \sqrt{\textstyle\sum_{i=1}^{d}|(e_1)_i|^2}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \blkref{def_matrix_norm}\ (K = \mathbb{R},\ d \to d,\ w \to e_1)\bigr)\\
&= \sqrt{1 + 0 + \cdots + 0}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \text{the above}\ |(e_1)_1|^2 = 1\ \text{and}\ |(e_1)_i|^2 = 0\ (i \geq 2)\ \text{applied to each term; the sum is that of}\ \blkref{def_finite_sum_of_real_numbers}\ \text{, added from the left}\bigr)\\
&= \sqrt{1}^{\,(\mathbb{R}_{\ge 0})}
  &&\bigl(\because\ \mathbb{R}\ \text{:}\ 1 + 0 = 1\ \text{applied from the left}\bigr)\\
&= 1
  &&\bigl(\because\ \blkref{sqrt_of_real_one_is_one}\bigr)
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`e_1^\top W_{\mathbb{R}} e_1 \in \mathcal{R}`),
        " (this is also the reason why ",
        math(String.raw`\mathcal{R}`),
        " is nonempty).",
      ]),
      displayMath(String.raw`\begin{aligned}
c(M_{\mathrm{col}})
&= \sup \mathcal{R}
  &&\bigl(\because\ c(M_{\mathrm{col}})\ \text{: its definition}\bigr)\\
&\geq e_1^\top W_{\mathbb{R}} e_1
  &&\bigl(\because\ \text{the supremum is an upper bound of}\ \mathcal{R}\ \text{, and}\ e_1^\top W_{\mathbb{R}} e_1 \in \mathcal{R}\bigr)\\
&> 0
  &&\bigl(\because\ e_1^\top W_{\mathbb{R}} e_1 \in \mathcal{R} \subseteq \mathbb{R}_{>0}\bigr)
\end{aligned}`),
      paragraph(["For any ", math(String.raw`t \in \mathbb{R}`), " and ", math(String.raw`x \in \mathbb{R}^{d}`), ","]),
      displayMath(String.raw`\begin{aligned}
(tx)^\top W_{\mathbb{R}}(tx)
&= \sum_{i=1}^{d}\sum_{j=1}^{d}(tx_i)(W_{\mathbb{R}})_{ij}(tx_j)
  &&\bigl(\because\ \blkref{def_real_bilinear_value}\bigr)\\
&= \sum_{i=1}^{d}\sum_{j=1}^{d}t^2\bigl(x_i(W_{\mathbb{R}})_{ij}x_j\bigr)
  &&\bigl(\because\ \mathbb{R}\ \text{has commutative and associative multiplication}\bigr)\\
&= t^2\sum_{i=1}^{d}\sum_{j=1}^{d}x_i(W_{\mathbb{R}})_{ij}x_j
  &&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ \text{applied to the inner and outer sums}\bigr)\\
&= t^2 x^\top W_{\mathbb{R}}x
  &&\bigl(\because\ \blkref{def_real_bilinear_value}\bigr)
\end{aligned}`),
      paragraph([
        "Let ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        " be nonzero, and set ",
        math(String.raw`a:=\sum_{i=1}^{d}x_i^2`),
        ". For each ", math(String.raw`i`), ", ", math(String.raw`|x_i|^2\geq0`), "; hence ",
        ref("finite_sum_of_nonnegative_reals_is_at_least_each_term"),
        " gives ", math(String.raw`\sum_i|x_i|^2\geq0`), "; the square root is therefore defined. Then",
      ]),
      displayMath(String.raw`\begin{aligned}
a
&= \sum_{i=1}^{d}|x_i|^2
  &&\bigl(\because\ \blkref{square_of_real_absolute_value}\ \text{applied to each term}\bigr)\\
&= \left(\sqrt{\sum_{i=1}^{d}|x_i|^2}\right)^2
  &&\bigl(\because\ \blkref{definition_of_sqrt_r_positive}\ \text{gives the square of the square root}\bigr)\\
&= \|x\|^2
  &&\bigl(\because\ \blkref{def_matrix_norm}\ (K=\mathbb{R})\bigr)
\end{aligned}`),
      paragraph([
        "The claim ",
        ref("norm_of_normalized_real_vector_is_one"),
        " gives ",
        math(String.raw`\|x\|>0`),
        "; by ",
        ref("square_of_real_number_is_product"),
        " and positivity of a product of positive reals (",
        ref("real_product_of_positives_is_positive"),
        "), ",
        math(String.raw`a=\|x\|^2>0`),
        ". Since ",
        math(String.raw`\|x\|>0`),
        " and ",
        math(String.raw`\|x\|^2=a`),
        ", uniqueness of the square root in ",
        ref("definition_of_sqrt_r_positive"),
        " gives ",
        math(String.raw`\sqrt a=\|x\|`),
        ". Set ",
        math(String.raw`t := (\sqrt{a})^{-1} = \|x\|^{-1}`),
        ", and ",
        math(String.raw`y := tx`),
        ". Since ",
        math(String.raw`y_i=x_i/\|x\|`),
        ", ",
        ref("norm_of_normalized_real_vector_is_one"),
        " gives ",
        math(String.raw`\|y\|=1`),
        ". The definition of the square root gives ",
        math(String.raw`(\sqrt a)^2=a`),
        ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
t^2
&= ((\sqrt a)^{-1})^2
  &&\bigl(\because\ t\ \text{is defined this way}\bigr)\\
&= ((\sqrt a)^2)^{-1}
  &&\bigl(\because\ \mathbb{R}\ \text{has inverse and product laws}\bigr)\\
&= a^{-1}
  &&\bigl(\because\ \blkref{definition_of_sqrt_r_positive}\ \text{gives}\ (\sqrt a)^2=a\bigr)
\end{aligned}`),
      paragraph([
        ". Since ",
        math(String.raw`\|y\|=1`),
        " we have ",
        math(String.raw`y^\top W_{\mathbb{R}}y \in \mathcal{R}`),
        ", and the definition of the supremum gives ",
        math(String.raw`y^\top W_{\mathbb{R}}y \leq c(M_{\mathrm{col}})`),
        ". Thus",
      ]),
      displayMath(String.raw`\begin{aligned}
x^\top W_{\mathbb{R}}x
&= a\bigl(a^{-1}x^\top W_{\mathbb{R}}x\bigr)
  &&\bigl(\because\ a>0\ \text{implies}\ aa^{-1}=1\bigr)\\
&= a\bigl(y^\top W_{\mathbb{R}}y\bigr)
  &&\bigl(\because\ y=tx,\ (tx)^\top W_{\mathbb{R}}(tx)=t^2x^\top W_{\mathbb{R}}x,\ t^2=a^{-1}\bigr)\\
&\leq a\,c(M_{\mathrm{col}})
  &&\bigl(\because\ y^\top W_{\mathbb{R}}y\leq c(M_{\mathrm{col}})\ \text{and multiplying by}\ a>0\ \text{preserves the inequality}\bigr)\\
&= c(M_{\mathrm{col}})\,\|x\|^2
  &&\bigl(\because\ a=\|x\|^2\ \text{and}\ \mathbb{R}\ \text{has commutative multiplication}\bigr)
\end{aligned}`),
      paragraph([
        ". If ",
        math(String.raw`x=0`),
        ", then ",
        math(String.raw`x=0\cdot x`),
        ". Using ",
        math(String.raw`(sx)^\top W_{\mathbb{R}}(sx)=s^2x^\top W_{\mathbb{R}}x`),
        " and ",
        math(String.raw`\|sx\|^2=s^2\|x\|^2`),
        " (",
        math(String.raw`s\in\mathbb{R}`),
        "; by the same entrywise computation as above) with ",
        math(String.raw`s=0`),
        ", and substituting ",
        math(String.raw`0^2=0\cdot 0=0`),
        " (",
        ref("square_of_real_number_is_product"),
        ", ",
        ref("real_times_zero_is_zero"),
        "), commutativity of multiplication and ",
        ref("real_times_zero_is_zero"),
        " give ",
        math(String.raw`0\cdot a=a\cdot 0=0`),
        " (",
        math(String.raw`a\in\mathbb{R}`),
        "), so we obtain ",
        math(String.raw`x^\top W_{\mathbb{R}}x=0`),
        " and ",
        math(String.raw`\|x\|^2=0`),
        ". Hence both sides are zero. Therefore, for every ", math(String.raw`x \in \mathbb{R}^{d}`), ","]),
      displayMath(
        String.raw`x^\top W_{\mathbb{R}} x \leq c(M_{\mathrm{col}})\,\|x\|^2 \qquad (\forall x \in \mathbb{R}^{d})`,
      ),
      paragraph(["holds."]),
      paragraph([
        "**We do not claim here that the supremum is attained (the existence of a largest eigenvalue).** ",
        "The estimates below need only ",
        math(String.raw`c(M_{\mathrm{col}})`),
        " as a supremum.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 𝓡 ⊆ ℝ_{>0} の段の「x = 0 と仮定して ‖x‖ = 0 に着く 6 行の鎖」を、独立した主張 unit_norm_vector_is_nonzero（このブロックの直前）へ切り出し、ここではそれを引く形にした（値と鎖は不変）。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 「‖x‖ = 1 なら x ≠ 0」の鎖の最後の行 √0 = 0 が definition_of_sqrt_r_positive（y → 0）と 0 ≥ 0・0^2 = 0 を 1 行で使っていたので、sqrt_of_real_zero_is_zero の参照にした（値は不変）。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: ‖e_1‖ の鎖の |1|^2 = 1^2 = 1 の 2 行目を power_of_real_one_is_one（m → 2）の参照にし、最後の行 √1 = 1 を sqrt_of_real_one_is_one の参照にした（値は不変）。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: |x_i| ≤ 1 を示す鎖の名前だけの根拠を直した。「非負の項の有限和は各項以上」を finite_sum_of_nonnegative_reals_is_at_least_each_term（m → 2^{M_col}、a_j → |x_j|^2、k → i）の参照に、「ノルムの定義」の 1 行を definition_of_sqrt_r_positive の y^2 = x の行と def_matrix_norm の行の 2 行に割り、最後の行を 1^2 で止めた。|x_i|^2 ≤ 1^2 から |x_i| ≤ 1 へ移る段を nonnegative_real_order_from_squares（u → |x_i|、v → 1）の参照にした。x と i の取り方、|x_k|^2 ≥ 0、根号の中身 Σ_j|x_j|^2 が非負であること（同じ主張と推移律）を鎖の前に書いた。主張は不変。",
        "2026-11-06（同じ確認の続き）: |x^⊤Wx| ≤ ΣΣ|W_ij| の鎖の名前だけの根拠を直した。𝓡 の元 x^⊤Wx を |x^⊤Wx| で上から抑える行（real_number_is_at_most_its_absolute_value）を鎖の先頭に足し、「行列積の成分表示」を def_real_bilinear_value の参照に、「有限和の三角不等式と積の絶対値」と「|x_i| ≤ 1, |x_j| ≤ 1」を、項ごとの 6 行の鎖（real_abs_of_product を 2 回、|x_j| ≤ 1 と |x_i| ≤ 1 に非負の実数を掛ける行）、各 i の 2 行の鎖（finite_sum_of_real_numbers_triangle_inequality・finite_sum_of_real_numbers_is_monotone）、外側の和の 2 行（同じ 2 つの主張）に割った。上界 ΣΣ|W_ij| と主張は不変。",
        "2026-11-06（同じ確認の続き）: 冒頭で定めていた W_ℝ := ϱ(W) を独立の定義 def_W_real へ切り出して引く形にした。𝓡 ⊆ ℝ_{>0} と c(M_col) > 0 の根拠が書かれていなかったので、x = 0 なら ‖x‖ = 0 の 6 行の鎖と W_real_is_positive_definite、項ごとの値の 3 行の鎖 2 本・‖e_1‖ = 1 の 4 行の鎖と c = sup 𝓡 ≥ e_1^⊤W_ℝe_1 > 0 の 3 行の鎖を足した（𝓡 が空でないことの ‖e_1‖ = 1 もこの鎖で示す）。主張は変えていない。",
        "2026-11-06（同じ確認の続き）: 冒頭の「W は W_is_real_symmetric_positive_definite より実行列とみなせる」（同一視）を、W の成分がすべて実数であること（def_matrix_with_real_entries）と、新しく足した def_real_matrix_of_real_entry_matrix の写像 ϱ で定める W_ℝ := ϱ(W) ∈ Mat(2^{M_col},ℝ) に替え、𝓡・c(M_col)・上に有界であることの鎖・x^⊤Wx ≤ c‖x‖^2 の W を W_ℝ（成分 (W_ℝ)_{ij}）にした。値は変わらない。このブロックを引くほかのブロックの x^⊤Wx は、まだ W のまま書いてある。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 行列の大きさ・ベクトルの次元・添字の範囲・有限和の上端を添字なしの 2^{M_col} で書いていた 40 か所を、主張の冒頭で d := 2_ℤ^{M_col}（def_power_of_integer の ℤ の冪、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元）と置いて d で書いた（同じ章の def_W_real・trace_of_W_power_via_W_real と同じ書き方。ℝ の元 2_ℝ^{M_col} と同じ記号を使わないため）。def_matrix_norm の当てはめは K = ℝ, d → d と書いた（K の当てはめの抜けも合わせて直した）。値と手順は変えていない。",
      ],
    },
  },
  {
    id: "maxeig_007_claim_operator_bound",
    kind: "claim",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 9 },
    title: { tex: String.raw`\|W_{\mathbb{R}}x\| \leq c(M_{\mathrm{col}})\,\|x\|` },
    labels: ["rayleigh_bounds_operator_norm"],
    lean: ["Ising2D.rayleigh_bounds_operator_norm", "Ising2D.vecNorm_mulVec_sq_eq_bilinear", "Ising2D.rayleigh_bounds_operator_norm_pow", "Ising2D.rayleigh_bounds_operator_norm_pow_physical"],
    statement: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (a power from ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "), let ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " be the matrix of ",
        ref("def_W_real"),
        ", and let ",
        math(String.raw`c(M_{\mathrm{col}})`),
        " be the number of ",
        ref("def_rayleigh_sup"),
        ". We have ",
        math(String.raw`\|W_{\mathbb{R}}x\| \leq c(M_{\mathrm{col}})\,\|x\|`),
        " ",
        math(String.raw`\forall x \in \mathbb{R}^{d}`),
        ". Consequently, for ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        ", ",
        math(String.raw`\|(W_{\mathbb{R}})^k x\| \leq c(M_{\mathrm{col}})^k\|x\|`),
        ". The products of a matrix and a vector ",
        math(String.raw`W_{\mathbb{R}}x`),
        ", ",
        math(String.raw`(W_{\mathbb{R}})^kx`),
        " are those of ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m, n \to d`),
        "), the power ",
        math(String.raw`(W_{\mathbb{R}})^k`),
        " is that in (1) of ",
        ref("def_exp"),
        " with ",
        math(String.raw`K = \mathbb{R}`),
        " (the product is that of ",
        ref("def_real_matrix_product"),
        ", and ",
        math(String.raw`(W_{\mathbb{R}})^0`),
        " is the ",
        math(String.raw`I_{\mathrm{Mat}(d,\mathbb{R})}`),
        " of ",
        ref("def_real_identity_matrix"),
        "), and the norm is that of ",
        ref("def_matrix_norm"),
        " with ",
        math(String.raw`K = \mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`c := c(M_{\mathrm{col}}) \in \mathbb{R}_{>0}`),
        " for short (",
        ref("def_rayleigh_sup"),
        ").",
      ]),
      paragraph([
        "Take ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        " and set ",
        math(String.raw`y := W_{\mathbb{R}}x`),
        " (its entries are ",
        math(String.raw`y_k = \sum_{l=1}^{d} (W_{\mathbb{R}})_{kl}\,x_l`),
        " (",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m, n \to d,\ P \to W_{\mathbb{R}},\ x \to x`),
        ")). Since ",
        math(String.raw`(W_{\mathbb{R}})_{kl}`),
        " and ",
        math(String.raw`x_l`),
        " are real, ",
        math(String.raw`y \in \mathbb{R}^{d}`),
        "). First,",
      ]),
      displayMath(String.raw`\begin{aligned}
\|W_{\mathbb{R}}x\|^2
&=\|y\|^2
&&\bigl(\because\ y:=W_{\mathbb{R}}x\bigr)\\
&=\sum_{k=1}^{d}|y_k|^2
&&\bigl(\because\ \text{the definition of the norm }\blkref{def_matrix_norm}\ (K = \mathbb{R},\ d \to d,\ w \to y)\ \text{and}\ \blkref{definition_of_sqrt_r_positive}\ \text{:}\ \bigl(\sqrt{a}\bigr)^2=a\bigr)\\
&=\sum_{k=1}^{d}y_k\,y_k
&&\bigl(\because\ y_k\in\mathbb{R}\ \text{, so}\ |y_k|^2=y_ky_k\text{; }\blkref{square_of_real_number_is_product}\bigr)\\
&=\sum_{k=1}^{d}y_k\sum_{l=1}^{d}(W_{\mathbb{R}})_{kl}\,x_l
&&\bigl(\because\ y=W_{\mathbb{R}}x\ \text{: its entries, }\blkref{def_real_matrix_vector_product}\ (m, n \to d,\ P \to W_{\mathbb{R}},\ x \to x)\bigr)\\
&=\sum_{k=1}^{d}\sum_{l=1}^{d}y_k\,(W_{\mathbb{R}})_{kl}\,x_l
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity and associativity of multiplication,}\ y_k((W_{\mathbb{R}})_{kl}x_l)=(y_k(W_{\mathbb{R}})_{kl})x_l\text{. }\blkref{finite_sum_of_real_scalar_multiples}\bigr)\\
&=y^\top W_{\mathbb{R}}x
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to d,\ P \to W_{\mathbb{R}},\ x \to y,\ y \to x)\bigr)
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`W_{\mathbb{R}}`),
        " is symmetric (",
        ref("W_real_is_symmetric"),
        ") and positive semidefinite (",
        ref("W_real_is_positive_semidefinite"),
        "),",
      ]),
      displayMath(String.raw`\begin{aligned}
\|W_{\mathbb{R}}x\|^4
&=\left(\|W_{\mathbb{R}}x\|^2\right)^2
&&\bigl(\because\ \text{law of exponents}\bigr)\\
&=\left(y^\top W_{\mathbb{R}}x\right)^2
&&\bigl(\because\ \text{the computation above}\bigr)\\
&\leq\left(x^\top W_{\mathbb{R}}x\right)\left(y^\top W_{\mathbb{R}}y\right)
&&\bigl(\because\ \blkref{psd_cauchy_schwarz}\ (n \to d,\ P \to W_{\mathbb{R}},\ x \to x,\ y \to y)\bigr)\\
&\leq\left(c\|x\|^2\right)\left(y^\top W_{\mathbb{R}}y\right)
&&\bigl(\because\ \blkref{def_rayleigh_sup}\ \text{:}\ x^\top W_{\mathbb{R}}x\leq c\|x\|^2\ \text{and}\ \blkref{W_real_is_positive_semidefinite}\ (u \to y)\ \text{:}\ 0\leq y^\top W_{\mathbb{R}}y\bigr)\\
&\leq\left(c\|x\|^2\right)\left(c\|y\|^2\right)
&&\bigl(\because\ \blkref{def_rayleigh_sup}\ \text{:}\ y^\top W_{\mathbb{R}}y\leq c\|y\|^2\ (x \to y)\ \text{and}\ 0\leq c\|x\|^2\ \text{ (}c>0\text{)}\bigr)\\
&=c^2\|x\|^2\|W_{\mathbb{R}}x\|^2
&&\bigl(\because\ y=W_{\mathbb{R}}x\ \text{and}\ \mathbb{R}\ \text{: commutativity and associativity of multiplication}\bigr)
\end{aligned}`),
      paragraph([
        "When ",
        math(String.raw`\|W_{\mathbb{R}}x\| = 0`),
        ", the left-hand side is ",
        math(String.raw`0`),
        " and the right-hand side is ",
        math(String.raw`c\|x\| \geq 0`),
        ", so the claim holds. Below we assume ",
        math(String.raw`\|W_{\mathbb{R}}x\| > 0`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\|W_{\mathbb{R}}x\|^4 \leq c^2\|x\|^2\|W_{\mathbb{R}}x\|^2
&\Longrightarrow \|W_{\mathbb{R}}x\|^2 \leq c^2\|x\|^2
  &&\bigl(\because\ \text{dividing both sides by}\ \|W_{\mathbb{R}}x\|^2>0\ \text{}\bigr)\\
&\Longrightarrow \|W_{\mathbb{R}}x\|^2 \leq \bigl(c\|x\|\bigr)^2
  &&\bigl(\because\ \blkref{product_of_real_powers_is_power_of_product}\ (m \to 2,\ a \to c,\ b \to \|x\|)\ \text{gives}\ c^2\|x\|^2=\bigl(c\|x\|\bigr)^2\bigr)\\
&\Longrightarrow \|W_{\mathbb{R}}x\| \leq c\|x\|
  &&\bigl(\because\ \blkref{nonnegative_real_order_from_squares}\ (u \to \|W_{\mathbb{R}}x\|,\ v \to c\|x\|)\ \text{and}\ \|W_{\mathbb{R}}x\| \geq 0,\ c\|x\| \geq 0\bigr)
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`x`),
        " was taken arbitrarily, ",
        math(String.raw`\|W_{\mathbb{R}}x\| \leq c\|x\|`),
        " for all ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        ".",
      ]),
      paragraph([
        "We prove the claim about powers by induction on ",
        math(String.raw`k`),
        ". When ",
        math(String.raw`k=0`),
        ", for ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\|(W_{\mathbb{R}})^0x\|
&=\|I_{\mathrm{Mat}(d,\mathbb{R})}\,x\|
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0:=I\ (K = \mathbb{R}\text{; }I\ \text{is that of}\ \blkref{def_real_identity_matrix})\bigr)\\
&=\|x\|
  &&\bigl(\because\ \blkref{real_identity_matrix_is_left_unit_of_real_matrix_vector_product}\ (n \to d,\ x \to x)\bigr)\\
&=c^0\|x\|
  &&\bigl(\because\ c^0=1\bigr)
\end{aligned}`),
      paragraph([
        "Assume the claim holds for ",
        math(String.raw`k`),
        " (",
        math(String.raw`\|(W_{\mathbb{R}})^kx\| \leq c^k\|x\|`),
        " for all ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        "), and take ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
\|(W_{\mathbb{R}})^{k+1}x\|
&=\|((W_{\mathbb{R}})^kW_{\mathbb{R}})x\|
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1}:=A^mA\ (K = \mathbb{R}\text{; the product is that of}\ \blkref{def_real_matrix_product})\bigr)\\
&=\|(W_{\mathbb{R}})^k(W_{\mathbb{R}}x)\|
  &&\bigl(\because\ \blkref{real_matrix_vector_product_is_associative}\ (m, n, p \to d,\ P \to (W_{\mathbb{R}})^k,\ Q \to W_{\mathbb{R}},\ x \to x)\bigr)\\
&\leq c^k\|W_{\mathbb{R}}x\|
  &&\bigl(\because\ \text{the induction hypothesis applied to}\ W_{\mathbb{R}}x\in\mathbb{R}^{d}\ \text{}\bigr)\\
&\leq c^k\bigl(c\|x\|\bigr)
  &&\bigl(\because\ \text{the estimate just shown,}\ \|W_{\mathbb{R}}x\|\leq c\|x\|\ \text{, and}\ c^k\geq 0\ \text{ (}c>0\text{)}\bigr)\\
&=c^{k+1}\|x\|
  &&\bigl(\because\ \text{law of exponents and associativity of multiplication in}\ \mathbb{R}\ \text{}\bigr)
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`x`),
        " was taken arbitrarily, the claim also holds for ",
        math(String.raw`k+1`),
        " for all ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: SageMath の検算（sagemath/check/rayleigh_bounds_operator_norm/）を付けるにあたり、二か所を直した（主張は不変）。(1) 一つ目の鎖は ‖Wx‖^2 = (Wx)^⊤(Wx) = y^⊤(Wx) で止まり、続く鎖が使う y^⊤Wx（def_real_bilinear_value の二重和）との等号が書かれていなかった。def_matrix_norm・definition_of_sqrt_r_positive・y の成分・分配則・def_real_bilinear_value の 5 行（‖Wx‖^2 = ‖y‖^2 の置き換えと合わせて 6 行）で ‖Wx‖^2 = y^⊤Wx まで一続きにし、y ∈ ℝ^n であることを置き方に書いた（y の成分と鎖の 4 行目に mat_mult を引き、‖Wx‖^2 = ‖y‖^2 の置き換えを独立の行にした）。k = 0 の行に def_exp (1) の A^0 := I・identity_matrix_is_left_unit_of_mat_mult・c^0 = 1 の 3 行の鎖を置いた。(2) 帰納法の段の 1 行目 ‖W^{k+1}x‖ = ‖W(W^kx)‖ は「行列の冪の定義と結合則」としていたが、def_exp (1) の冪は W^{k+1} := W^kW で、W(W^kx) にするには W^kW = WW^k が要り、その主張は本文に無い。W^{k+1}x = (W^kW)x = W^k(Wx) とし、帰納法の仮定（すべての x について）を Wx に当て、前半の評価を後に使う順にした。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: psd_cauchy_schwarz は実数の行列 P を取るのに、複素行列 W を当てていた。主張と証明の W を def_W_real の W_ℝ に替え（冪は (W_ℝ)^k）、psd_cauchy_schwarz の仮定を W_real_is_symmetric と、新しく足した主張 W_real_is_positive_semidefinite で満たす形にした。旧い根拠「W_is_real_symmetric_positive_definite より実対称かつ正定値、とくに半正定値」はこれに替わる。y の成分が実数である理由を (W_ℝ)_{kl} が実数であることにした。最後の段の「平方の単調性」を c^2‖x‖^2 = (c‖x‖)^2 の行と nonnegative_real_order_from_squares（u → ‖W_ℝx‖、v → c‖x‖）に割り、c > 0 の根拠に def_rayleigh_sup を引いた。実数の行列の積・冪・単位行列は、ほかの K = ℝ の箇所と同じく mat_mult・def_exp (1)・identity_matrix_is_left_unit_of_mat_mult を引いている（これらは ℂ の行列についてだけ述べる。状態台帳の「mat_mult を K について述べる件」）。主張の値は変わらない。",
        "2026-11-06（同じ確認の続き）: 主張と証明の行列とベクトルの積を、係数が ℂ の行列の積 mat_mult の成分の式（数ベクトルを 1 列の行列とみなす）から def_real_matrix_vector_product に替え、冪の積と (W_ℝ)^0 を def_real_matrix_product・def_real_identity_matrix で読むと書いた。k = 0 の段の identity_matrix_is_left_unit_of_mat_mult を、新しく足した real_identity_matrix_is_left_unit_of_real_matrix_vector_product に、帰納法の段の mat_mult_associative を、新しく足した real_matrix_vector_product_is_associative に替えた。主張の値は変わらない。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 行列の大きさ・ベクトルの次元・有限和の上端・当てはめ（m, n, p → ·）を添字なしの 2^{M_col} で書いていた 26 か所（単位行列 I_{Mat(·,ℝ)} を含む）を、主張の冒頭で d := 2_ℤ^{M_col}（def_power_of_integer の ℤ の冪、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元）と置いて d で書いた（同じ章の def_W_real・def_rayleigh_sup・trace_power_upper_bound と同じ書き方。ℝ の元 2_ℝ^{M_col} と同じ記号を使わないため）。一つ目の鎖の def_matrix_norm に当てはめ K = ℝ, d → d, w → y を書いた。主張・値・手順は不変。",
      ],
    },
  },
  {
    id: "maxeig_008a_claim_trace_power_upper_bound",
    kind: "claim",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 10 },
    title: { tex: String.raw`\sum_{k} ((W_{\mathbb{R}})^{n})_{kk} \leq 2^{M_{\mathrm{col}}} c(M_{\mathrm{col}})^{n}` },
    labels: ["trace_power_upper_bound"],
    lean: ["Ising2D.trace_power_upper_bound_physical"],
    statement: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (a power from ",
        ref("def_power_of_integer"),
        "; by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        "), let ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " be the matrix of ",
        ref("def_W_real"),
        ", and let ",
        math(String.raw`c(M_{\mathrm{col}})`),
        " be the number of ",
        ref("def_rayleigh_sup"),
        ". For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ",",
      ]),
      displayMath(String.raw`\sum_{k=1}^{d} \bigl((W_{\mathbb{R}})^{n}\bigr)_{kk}\ \leq\ 2^{M_{\mathrm{col}}}\,c(M_{\mathrm{col}})^{n}`),
      paragraph([
        "holds. The ",
        math(String.raw`(W_{\mathbb{R}})^{n}`),
        " on the left-hand side is the power in (1) of ",
        ref("def_exp"),
        " with ",
        math(String.raw`K = \mathbb{R}`),
        ", and the sum is the finite sum of ",
        ref("def_finite_sum_of_real_numbers"),
        ". The ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " on the right-hand side is shorthand for the power ",
        math(String.raw`2_{\mathbb{R}}^{\,M_{\mathrm{col}}} \in \mathbb{R}`),
        " of ",
        math(String.raw`2_{\mathbb{R}} := 1_{\mathbb{R}} +_{\mathbb{R}} 1_{\mathbb{R}}`),
        " in ",
        ref("def_power_of_real_number"),
        ", and it is an element different from the element ",
        math(String.raw`d`),
        " of ",
        math(String.raw`\mathbb{Z}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`c := c(M_{\mathrm{col}}) \in \mathbb{R}_{>0}`),
        " for short (",
        ref("def_rayleigh_sup"),
        "). ",
        math(String.raw`W \in \mathrm{Mat}(d,\mathbb{C})`),
        " is the matrix of ",
        ref("def_symmetrized_transfer_matrix"),
        ", and by ",
        ref("def_W_real"),
        ", ",
        math(String.raw`W \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        ") and ",
        math(String.raw`W_{\mathbb{R}} = \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(W)`),
        ". For ",
        math(String.raw`B \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        ", we write ",
        math(String.raw`B_{\mathbb{R}} := \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(B)`),
        " (the shorthand from ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "). ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ". For ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ", define ",
        math(String.raw`e_k \in \mathbb{R}^{d}`),
        " by setting, for ",
        math(String.raw`i \in \{1,\dots,d\}`),
        ", ",
        math(String.raw`(e_k)_i := 1`),
        " if ",
        math(String.raw`i = k`),
        " and ",
        math(String.raw`(e_k)_i := 0`),
        " if ",
        math(String.raw`i \neq k`),
        ". The product of a real matrix and a vector ",
        math(String.raw`(W_{\mathbb{R}})^{a}e_k \in \mathbb{R}^{d}`),
        " is the product of ",
        ref("def_real_matrix_vector_product"),
        ".",
      ]),
      paragraph([
        "[Norm of ",
        math(String.raw`e_k`),
        "] For ",
        math(String.raw`i \in \{1,\dots,d\}`),
        " with ",
        math(String.raw`i \neq k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
|(e_k)_i|^2
&= |0|^2
&&\bigl(\because\ i \neq k\ \text{, so}\ (e_k)_i = 0\bigr)\\
&= 0^2
&&\bigl(\because\ \blkref{def_real_absolute_value}\ \text{: in the case}\ 0 \geq 0\ \text{,}\ |0| = 0\bigr)\\
&= 0
&&\bigl(\because\ \mathbb{R}\ \text{:}\ 0^2 = 0\bigr)
\end{aligned}`),
      paragraph(["so"]),
      displayMath(String.raw`\begin{aligned}
\|e_k\|
&=\sqrt{\sum_{i=1}^{d}|(e_k)_i|^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{def_matrix_norm}\ (K = \mathbb{R},\ d \to d,\ w \to e_k)\bigr)\\
&=\sqrt{0 + \cdots + 0 + |(e_k)_k|^2 + 0 + \cdots + 0}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \text{the above}\ |(e_k)_i|^2 = 0\ (i \neq k)\ \text{applied to each term other than the}\ k\ \text{-th; the sum is that of}\ \blkref{def_finite_sum_of_real_numbers}\ \text{, added from the left; around}\ |(e_k)_k|^2\ \text{the number of terms equal to}\ 0\ \text{is}\ k-1\ \text{before it and}\ d-k\ \text{after it (none is written when the count is }0\ \text{)}\bigr)\\
&=\sqrt{|(e_k)_k|^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \mathbb{R}\ \text{:}\ 0 + a = a\ \text{and}\ a + 0 = a\ (a \in \mathbb{R})\ \text{applied from the left}\bigr)\\
&=\sqrt{|1|^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ (e_k)_k = 1\bigr)\\
&=\sqrt{1^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{def_real_absolute_value}\ \text{: in the case}\ 1 \geq 0\ \text{,}\ |1| = 1\bigr)\\
&=\sqrt{1}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{power_of_real_one_is_one}\ (m \to 2)\bigr)\\
&=1
&&\bigl(\because\ \blkref{sqrt_of_real_one_is_one}\bigr)
\end{aligned}`),
      paragraph([
        "[Real matrices of powers] By ",
        ref("real_matrix_of_real_entry_matrix_preserves_power"),
        " (",
        math(String.raw`n \to d,\ A \to W,\ q \to p`),
        "), for all ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        ", ",
        math(String.raw`W^p \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " (",
        math(String.raw`W^p`),
        " is the power in (1) of ",
        ref("def_exp"),
        " with ",
        math(String.raw`K = \mathbb{C}`),
        "), and",
      ]),
      displayMath(String.raw`(W^p)_{\mathbb{R}} = (W_{\mathbb{R}})^p`),
      paragraph(["holds."]),
      paragraph([
        "[Symmetry of powers] Since ",
        math(String.raw`W`),
        " is real symmetric (",
        ref("W_is_real_symmetric_positive_definite"),
        "), for all ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        ", ",
        math(String.raw`W^p`),
        " is real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        ") (",
        ref("power_of_real_symmetric_complex_matrix_is_real_symmetric"),
        ", ",
        math(String.raw`n \to d,\ A \to W`),
        "), and in particular ",
        math(String.raw`(W^p)^\top = W^p`),
        " (the transpose is that of ",
        ref("def_matrix_transpose"),
        "). For all ",
        math(String.raw`k, l \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\bigl((W_{\mathbb{R}})^p\bigr)_{kl}\Bigr)_{\mathbb{C}}
&=\Bigl(\bigl((W^p)_{\mathbb{R}}\bigr)_{kl}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{[Real matrices of powers]:}\ (W^p)_{\mathbb{R}} = (W_{\mathbb{R}})^p\bigr)\\
&=(W^p)_{kl}
&&\bigl(\because\ \blkref{def_real_matrix_of_real_entry_matrix}\ (m, n \to d,\ B \to W^p)\bigr)\\
&=\bigl((W^p)^\top\bigr)_{kl}
&&\bigl(\because\ (W^p)^\top = W^p\bigr)\\
&=(W^p)_{lk}
&&\bigl(\because\ \blkref{def_matrix_transpose}\bigr)\\
&=\Bigl(\bigl((W^p)_{\mathbb{R}}\bigr)_{lk}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_real_matrix_of_real_entry_matrix}\ (m, n \to d,\ B \to W^p)\bigr)\\
&=\Bigl(\bigl((W_{\mathbb{R}})^p\bigr)_{lk}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{[Real matrices of powers]:}\ (W^p)_{\mathbb{R}} = (W_{\mathbb{R}})^p\bigr)
\end{aligned}`),
      paragraph([
        "Hence, by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to ((W_{\mathbb{R}})^p)_{kl},\ b \to ((W_{\mathbb{R}})^p)_{lk}`),
        "), ",
        math(String.raw`((W_{\mathbb{R}})^p)_{kl} = ((W_{\mathbb{R}})^p)_{lk}`),
        ".",
      ]),
      paragraph([
        "[Expression of the diagonal entries] Let ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        " and ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ". For ",
        math(String.raw`i \in \{1,\dots,d\}`),
        " with ",
        math(String.raw`i \neq k`),
        " and for ",
        math(String.raw`j \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((e_k)_i\,((W_{\mathbb{R}})^p)_{ij}\bigr)\,(e_k)_j
&=\bigl(0\cdot((W_{\mathbb{R}})^p)_{ij}\bigr)\cdot(e_k)_j
&&\bigl(\because\ i \neq k\ \text{, so}\ (e_k)_i = 0\bigr)\\
&=0\cdot(e_k)_j
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to ((W_{\mathbb{R}})^p)_{ij})\bigr)\\
&=0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to (e_k)_j)\bigr)
\end{aligned}`),
      paragraph([
        "and, for ",
        math(String.raw`i \in \{1,\dots,d\}`),
        " with ",
        math(String.raw`i \neq k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{d}(e_k)_i\,\bigl((W_{\mathbb{R}})^p\bigr)_{ij}\,(e_k)_j
&=\sum_{j=1}^{d}0
&&\bigl(\because\ \text{the above}\ \bigl((e_k)_i\,((W_{\mathbb{R}})^p)_{ij}\bigr)(e_k)_j = 0\ \text{applied to each term}\bigr)\\
&=0
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{: adding its sum from the left, and in}\ \mathbb{R}\ \text{,}\ 0 + 0 = 0\bigr)
\end{aligned}`),
      paragraph([
        "Moreover, for ",
        math(String.raw`j \in \{1,\dots,d\}`),
        " with ",
        math(String.raw`j \neq k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((W_{\mathbb{R}})^p\bigr)_{kj}\,(e_k)_j
&=\bigl((W_{\mathbb{R}})^p\bigr)_{kj}\cdot 0
&&\bigl(\because\ j \neq k\ \text{, so}\ (e_k)_j = 0\bigr)\\
&=0
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to ((W_{\mathbb{R}})^p)_{kj})\bigr)
\end{aligned}`),
      paragraph(["Hence"]),
      displayMath(String.raw`\begin{aligned}
e_k^\top (W_{\mathbb{R}})^p e_k
&=\sum_{i=1}^{d}\sum_{j=1}^{d}(e_k)_i\,\bigl((W_{\mathbb{R}})^p\bigr)_{ij}\,(e_k)_j
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to d,\ P \to (W_{\mathbb{R}})^p,\ x, y \to e_k)\bigr)\\
&=0 + \cdots + 0 + \sum_{j=1}^{d}(e_k)_k\,\bigl((W_{\mathbb{R}})^p\bigr)_{kj}\,(e_k)_j + 0 + \cdots + 0
&&\bigl(\because\ \text{the above fact that, for}\ i \neq k\ \text{, the inner sum is}\ 0\ \text{, applied to each term other than the}\ k\ \text{-th; the sum is that of}\ \blkref{def_finite_sum_of_real_numbers}\ \text{, added from the left; around the term with}\ i = k\ \text{the number of terms equal to}\ 0\ \text{is}\ k-1\ \text{before it and}\ d-k\ \text{after it (none is written when the count is }0\ \text{)}\bigr)\\
&=\sum_{j=1}^{d}(e_k)_k\,\bigl((W_{\mathbb{R}})^p\bigr)_{kj}\,(e_k)_j
&&\bigl(\because\ \mathbb{R}\ \text{:}\ 0 + r = r\ \text{and}\ r + 0 = r\ (r \in \mathbb{R})\ \text{applied from the left}\bigr)\\
&=\sum_{j=1}^{d}1\cdot\bigl((W_{\mathbb{R}})^p\bigr)_{kj}\,(e_k)_j
&&\bigl(\because\ (e_k)_k = 1\bigr)\\
&=\sum_{j=1}^{d}\bigl((W_{\mathbb{R}})^p\bigr)_{kj}\,(e_k)_j
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ 1\cdot x = x\ (x \to ((W_{\mathbb{R}})^p)_{kj})\ \text{ (}\blkref{set_and_algebra_notation}\text{), applied to each of the terms}\ j = 1,\dots,d\ \text{}\bigr)\\
&=0 + \cdots + 0 + \bigl((W_{\mathbb{R}})^p\bigr)_{kk}\,(e_k)_k + 0 + \cdots + 0
&&\bigl(\because\ \text{the above, for}\ j \neq k\ \text{,}\ \bigl((W_{\mathbb{R}})^p\bigr)_{kj}(e_k)_j = 0\ \text{applied to each term other than the}\ k\ \text{-th; the number of terms equal to}\ 0\ \text{is}\ k-1\ \text{before it and}\ d-k\ \text{after it}\bigr)\\
&=\bigl((W_{\mathbb{R}})^p\bigr)_{kk}\,(e_k)_k
&&\bigl(\because\ \mathbb{R}\ \text{:}\ 0 + r = r\ \text{and}\ r + 0 = r\ (r \in \mathbb{R})\ \text{applied from the left}\bigr)\\
&=\bigl((W_{\mathbb{R}})^p\bigr)_{kk}\cdot 1
&&\bigl(\because\ (e_k)_k = 1\bigr)\\
&=\bigl((W_{\mathbb{R}})^p\bigr)_{kk}
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ x\cdot 1 = x\ (x \to ((W_{\mathbb{R}})^p)_{kk})\ \text{ (}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "[Entries and norm of ",
        math(String.raw`(W_{\mathbb{R}})^ae_k`),
        "] For ",
        math(String.raw`a \in \mathbb{Z}_{\geq 0}`),
        " and ",
        math(String.raw`k \in \{1,\dots,d\}`),
        ", set ",
        math(String.raw`u := (W_{\mathbb{R}})^ae_k \in \mathbb{R}^d`),
        ". For ",
        math(String.raw`l \in \{1,\dots,d\}`),
        " and for ",
        math(String.raw`j \in \{1,\dots,d\}`),
        " with ",
        math(String.raw`j \neq k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((W_{\mathbb{R}})^a\bigr)_{lj}\,(e_k)_j
&=\bigl((W_{\mathbb{R}})^a\bigr)_{lj}\cdot 0
&&\bigl(\because\ j \neq k\ \text{, so}\ (e_k)_j = 0\bigr)\\
&=0
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to ((W_{\mathbb{R}})^a)_{lj})\bigr)
\end{aligned}`),
      paragraph(["so"]),
      displayMath(String.raw`\begin{aligned}
u_l
&=\sum_{j=1}^{d}\bigl((W_{\mathbb{R}})^a\bigr)_{lj}\,(e_k)_j
&&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m, n \to d,\ P \to (W_{\mathbb{R}})^a,\ x \to e_k,\ i \to l)\bigr)\\
&=0 + \cdots + 0 + \bigl((W_{\mathbb{R}})^a\bigr)_{lk}\,(e_k)_k + 0 + \cdots + 0
&&\bigl(\because\ \text{the above, for}\ j \neq k\ \text{,}\ \bigl((W_{\mathbb{R}})^a\bigr)_{lj}(e_k)_j = 0\ \text{applied to each term other than the}\ k\ \text{-th; the sum is that of}\ \blkref{def_finite_sum_of_real_numbers}\ \text{, added from the left; the number of terms equal to}\ 0\ \text{is}\ k-1\ \text{before it and}\ d-k\ \text{after it}\bigr)\\
&=\bigl((W_{\mathbb{R}})^a\bigr)_{lk}\,(e_k)_k
&&\bigl(\because\ \mathbb{R}\ \text{:}\ 0 + r = r\ \text{and}\ r + 0 = r\ (r \in \mathbb{R})\ \text{applied from the left}\bigr)\\
&=\bigl((W_{\mathbb{R}})^a\bigr)_{lk}\cdot 1
&&\bigl(\because\ (e_k)_k = 1\bigr)\\
&=\bigl((W_{\mathbb{R}})^a\bigr)_{lk}
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{,}\ x\cdot 1 = x\ (x \to ((W_{\mathbb{R}})^a)_{lk})\ \text{ (}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`),
      paragraph(["and"]),
      displayMath(String.raw`\begin{aligned}
\|u\|
&=\bigl\|(W_{\mathbb{R}})^ae_k\bigr\|
&&\bigl(\because\ u := (W_{\mathbb{R}})^ae_k\bigr)\\
&\leq c^a\,\|e_k\|
&&\bigl(\because\ \blkref{rayleigh_bounds_operator_norm}\ \text{: the claim about powers}\ (\text{exponent}\ k \to a,\ x \to e_k)\bigr)\\
&=c^a
&&\bigl(\because\ \text{[Norm of }e_k\text{]}\bigr)
\end{aligned}`),
      paragraph(["and"]),
      displayMath(String.raw`\begin{aligned}
\|u\|^2
&\leq \bigl(c^a\bigr)^2
&&\bigl(\because\ 0 \leq \|u\| \leq c^a\ \text{ (the computation above, and the values of}\ \blkref{def_matrix_norm}\ \text{lie in}\ \mathbb{R}_{\geq 0}\text{), and}\ \blkref{nonnegative_real_square_is_monotone}\bigr)\\
&=c^{2a}
&&\bigl(\because\ \mathbb{R}\ \text{: law of exponents}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
      paragraph([
        "The case where ",
        math(String.raw`n = 2a`),
        " (",
        math(String.raw`a \in \mathbb{Z}_{\geq 1}`),
        ") is even. First,",
      ]),
      displayMath(String.raw`\begin{aligned}
(W_{\mathbb{R}})^{2a}
&=(W^{2a})_{\mathbb{R}}
&&\bigl(\because\ \text{[Real matrices of powers]}\ (p \to 2a)\bigr)\\
&=(W^{a+a})_{\mathbb{R}}
&&\bigl(\because\ \mathbb{Z}\ \text{:}\ 2a = a+a\bigr)\\
&=(W^aW^a)_{\mathbb{R}}
&&\bigl(\because\ \blkref{matrix_power_exponent_law}\ (n \to d,\ A \to W,\ p, q \to a)\bigr)\\
&=(W^a)_{\mathbb{R}}\,(W^a)_{\mathbb{R}}
&&\bigl(\because\ \blkref{real_matrix_of_real_entry_matrix_preserves_product}\ (m, n, p \to d,\ A, B \to W^a)\bigr)\\
&=(W_{\mathbb{R}})^a\,(W_{\mathbb{R}})^a
&&\bigl(\because\ \text{[Real matrices of powers]}\ (p \to a)\ \text{applied simultaneously to the two factors}\bigr)
\end{aligned}`),
      paragraph([
        "(",
        math(String.raw`W^a \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " by [Real matrices of powers], and the product on the right-hand side is that of ",
        ref("def_real_matrix_product"),
        "). For ",
        math(String.raw`k \in \{1,\dots,d\}`),
        " and the ",
        math(String.raw`u = (W_{\mathbb{R}})^ae_k`),
        " of [Entries and norm of ",
        math(String.raw`(W_{\mathbb{R}})^ae_k`),
        "],",
      ]),
      displayMath(String.raw`\begin{aligned}
e_k^\top (W_{\mathbb{R}})^{2a}e_k
&=\bigl((W_{\mathbb{R}})^{2a}\bigr)_{kk}
&&\bigl(\because\ \text{[Expression of the diagonal entries]}\ (p \to 2a)\bigr)\\
&=\bigl((W_{\mathbb{R}})^a(W_{\mathbb{R}})^a\bigr)_{kk}
&&\bigl(\because\ \text{the computation above}\bigr)\\
&=\sum_{l=1}^{d}\bigl((W_{\mathbb{R}})^a\bigr)_{kl}\,\bigl((W_{\mathbb{R}})^a\bigr)_{lk}
&&\bigl(\because\ \blkref{def_real_matrix_product}\ (m, n, p \to d,\ P, Q \to (W_{\mathbb{R}})^a)\bigr)\\
&=\sum_{l=1}^{d}\bigl((W_{\mathbb{R}})^a\bigr)_{lk}\,\bigl((W_{\mathbb{R}})^a\bigr)_{lk}
&&\bigl(\because\ \text{[Symmetry of powers]:}\ ((W_{\mathbb{R}})^a)_{kl} = ((W_{\mathbb{R}})^a)_{lk}\bigr)\\
&=\sum_{l=1}^{d}u_l\,u_l
&&\bigl(\because\ \text{[Entries and norm of }(W_{\mathbb{R}})^ae_k\text{]:}\ u_l = ((W_{\mathbb{R}})^a)_{lk}\bigr)\\
&=\sum_{l=1}^{d}|u_l|^2
&&\bigl(\because\ u_l \in \mathbb{R}\ \text{, so by}\ \blkref{square_of_real_absolute_value}\ (q \to u_l)\ \text{and}\ \blkref{square_of_real_number_is_product}\ (r \to u_l)\ \text{,}\ u_lu_l = |u_l|^2\bigr)\\
&=\|u\|^2
&&\bigl(\because\ \blkref{def_matrix_norm}\ \text{and}\ \blkref{definition_of_sqrt_r_positive}\ \text{:}\ \bigl(\sqrt{b}\bigr)^2 = b\bigr)\\
&\leq c^{2a}
&&\bigl(\because\ \text{[Entries and norm of }(W_{\mathbb{R}})^ae_k\text{]:}\ \|u\|^2 \leq c^{2a}\bigr)\\
&=c^n
&&\bigl(\because\ n = 2a\bigr)
\end{aligned}`),
      paragraph([
        "The case where ",
        math(String.raw`n = 2a+1`),
        " (",
        math(String.raw`a \in \mathbb{Z}_{\geq 0}`),
        ") is odd. First, in ",
        math(String.raw`\mathrm{Mat}(d,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
W^{2a+1}
&=W^{a+(1+a)}
&&\bigl(\because\ \mathbb{Z}\ \text{:}\ 2a+1 = a+(1+a)\bigr)\\
&=W^aW^{1+a}
&&\bigl(\because\ \blkref{matrix_power_exponent_law}\ (n \to d,\ A \to W,\ p \to a,\ q \to 1+a)\bigr)\\
&=W^a\bigl(W^1W^a\bigr)
&&\bigl(\because\ \blkref{matrix_power_exponent_law}\ (n \to d,\ A \to W,\ p \to 1,\ q \to a)\bigr)\\
&=W^a\bigl(W^{0+1}W^a\bigr)
&&\bigl(\because\ \mathbb{Z}\ \text{:}\ 1 = 0+1\bigr)\\
&=W^a\bigl((W^0W)W^a\bigr)
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA\ \text{applied with}\ m = 0\ \text{}\bigr)\\
&=W^a\bigl((I_{\mathrm{Mat}(d,\mathbb{C})}W)W^a\bigr)
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\bigr)\\
&=W^a\bigl(WW^a\bigr)
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)
\end{aligned}`),
      paragraph([
        "By ",
        ref("product_of_real_entry_matrices_has_real_entries"),
        ", ",
        math(String.raw`WW^a \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        ". By ",
        ref("real_matrix_of_real_entry_matrix_preserves_product"),
        " (",
        math(String.raw`m, n, p \to d,\ A \to W,\ B \to W^a`),
        "), ",
        math(String.raw`(WW^a)_{\mathbb{R}} = W_{\mathbb{R}}(W^a)_{\mathbb{R}}`),
        ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
(W_{\mathbb{R}})^{2a+1}
&=(W^{2a+1})_{\mathbb{R}}
&&\bigl(\because\ \text{[Real matrices of powers]}\ (p \to 2a+1)\bigr)\\
&=\bigl(W^a(WW^a)\bigr)_{\mathbb{R}}
&&\bigl(\because\ \text{the computation above}\bigr)\\
&=(W^a)_{\mathbb{R}}\,(WW^a)_{\mathbb{R}}
&&\bigl(\because\ \blkref{real_matrix_of_real_entry_matrix_preserves_product}\ (m, n, p \to d,\ A \to W^a,\ B \to WW^a)\bigr)\\
&=(W^a)_{\mathbb{R}}\bigl(W_{\mathbb{R}}(W^a)_{\mathbb{R}}\bigr)
&&\bigl(\because\ \blkref{real_matrix_of_real_entry_matrix_preserves_product}\ (m, n, p \to d,\ A \to W,\ B \to W^a)\bigr)\\
&=(W_{\mathbb{R}})^a\bigl(W_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)
&&\bigl(\because\ \text{[Real matrices of powers]}\ (p \to a)\ \text{applied at 2 places simultaneously}\bigr)
\end{aligned}`),
      paragraph([
        "(the product on the right-hand side is that of ",
        ref("def_real_matrix_product"),
        "). For ",
        math(String.raw`k \in \{1,\dots,d\}`),
        " and the ",
        math(String.raw`u = (W_{\mathbb{R}})^ae_k`),
        " of [Entries and norm of ",
        math(String.raw`(W_{\mathbb{R}})^ae_k`),
        "],",
      ]),
      displayMath(String.raw`\begin{aligned}
e_k^\top (W_{\mathbb{R}})^{2a+1}e_k
&=\bigl((W_{\mathbb{R}})^{2a+1}\bigr)_{kk}
&&\bigl(\because\ \text{[Expression of the diagonal entries]}\ (p \to 2a+1)\bigr)\\
&=\Bigl((W_{\mathbb{R}})^a\bigl(W_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)\Bigr)_{kk}
&&\bigl(\because\ \text{the computation above}\bigr)\\
&=\sum_{l=1}^{d}\bigl((W_{\mathbb{R}})^a\bigr)_{kl}\,\bigl(W_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)_{lk}
&&\bigl(\because\ \blkref{def_real_matrix_product}\ (m, n, p \to d,\ P \to (W_{\mathbb{R}})^a,\ Q \to W_{\mathbb{R}}(W_{\mathbb{R}})^a)\bigr)\\
&=\sum_{l=1}^{d}\bigl((W_{\mathbb{R}})^a\bigr)_{kl}\sum_{r=1}^{d}(W_{\mathbb{R}})_{lr}\,\bigl((W_{\mathbb{R}})^a\bigr)_{rk}
&&\bigl(\because\ \blkref{def_real_matrix_product}\ (m, n, p \to d,\ P \to W_{\mathbb{R}},\ Q \to (W_{\mathbb{R}})^a,\ i \to l,\ j \to r,\ k \to k)\bigr)\\
&=\sum_{l=1}^{d}\sum_{r=1}^{d}\bigl((W_{\mathbb{R}})^a\bigr)_{kl}\,(W_{\mathbb{R}})_{lr}\,\bigl((W_{\mathbb{R}})^a\bigr)_{rk}
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ \text{in the inner sum for each}\ l\ \text{and associativity of multiplication}\bigr)\\
&=\sum_{l=1}^{d}\sum_{r=1}^{d}\bigl((W_{\mathbb{R}})^a\bigr)_{lk}\,(W_{\mathbb{R}})_{lr}\,\bigl((W_{\mathbb{R}})^a\bigr)_{rk}
&&\bigl(\because\ \text{[Symmetry of powers]:}\ ((W_{\mathbb{R}})^a)_{kl} = ((W_{\mathbb{R}})^a)_{lk}\bigr)\\
&=\sum_{l=1}^{d}\sum_{r=1}^{d}u_l\,(W_{\mathbb{R}})_{lr}\,u_r
&&\bigl(\because\ \text{[Entries and norm of }(W_{\mathbb{R}})^ae_k\text{]:}\ u_l = ((W_{\mathbb{R}})^a)_{lk},\ u_r = ((W_{\mathbb{R}})^a)_{rk}\bigr)\\
&=u^\top W_{\mathbb{R}}u
&&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to d,\ P \to W_{\mathbb{R}},\ x, y \to u,\ (k, l) \to (l, r))\bigr)\\
&\leq c\,\|u\|^2
&&\bigl(\because\ \blkref{def_rayleigh_sup}\ \text{:}\ x^\top W_{\mathbb{R}}x \leq c\|x\|^2\ (x \to u)\bigr)\\
&\leq c\,c^{2a}
&&\bigl(\because\ \text{[Entries and norm of }(W_{\mathbb{R}})^ae_k\text{]:}\ \|u\|^2 \leq c^{2a}\ \text{and}\ c > 0\bigr)\\
&=c^{2a+1}
&&\bigl(\because\ \mathbb{R}\ \text{: law of exponents}\bigr)\\
&=c^n
&&\bigl(\because\ n = 2a+1\bigr)
\end{aligned}`),
      paragraph([
        "In either case, ",
        math(String.raw`e_k^\top (W_{\mathbb{R}})^ne_k \leq c^n`),
        " for all ",
        math(String.raw`k`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{k=1}^{d}\bigl((W_{\mathbb{R}})^n\bigr)_{kk}
&=\sum_{k=1}^{d} e_k^\top (W_{\mathbb{R}})^n e_k
&&\bigl(\because\ \text{[Expression of the diagonal entries]}\ (p \to n)\ \text{applied simultaneously to the}\ d\ \text{terms}\bigr)\\
&\leq \sum_{k=1}^{d} c^n
&&\bigl(\because\ \blkref{finite_sum_of_real_numbers_is_monotone}\ (m \to d,\ \text{index}\ j \to k,\ a_k \to e_k^\top (W_{\mathbb{R}})^ne_k,\ b_k \to c^n\text{; for each}\ k\ \text{,}\ a_k \leq b_k\ \text{is the even or odd chain above})\bigr)\\
&=\iota_{\mathbb{Z}\to\mathbb{R}}(d)\,c^n
&&\bigl(\because\ \blkref{finite_sum_of_constant_real_number}\ (m \to d \in \mathbb{Z}_{\geq 1},\ r \to c^n)\bigr)\\
&=\iota_{\mathbb{Z}\to\mathbb{R}}\bigl(2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}\bigr)\,c^n
&&\bigl(\because\ d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}\bigr)\\
&=2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\,c^n
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_power_of_two}\ (M \to M_{\mathrm{col}})\bigr)
\end{aligned}`),
      paragraph([
        "(here ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " is the map of ",
        ref("inclusion_zz_to_rr"),
        "), and since ",
        math(String.raw`2_{\mathbb{R}}^{\,M_{\mathrm{col}}}`),
        " is the ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " on the right-hand side of the claim, the claim follows.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 【e_k のノルム】の 2 行目「i ≠ k の項は |(e_k)_i|^2 = |0|^2 = 0」（(e_k)_i = 0・|0| = 0・0^2 = 0・0 の項を和から落とすことを 1 行で使っていた）を、i ≠ k の |(e_k)_i|^2 の 3 行の鎖（def_rayleigh_sup の |(e_1)_i|^2 の鎖と同じ書き方）と、ノルムの鎖の「各項へ当てる」「0 の項を落とす」の 2 行に割った（値は不変）。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 【e_k のノルム】の最後の行 √1 = 1 を sqrt_of_real_one_is_one の参照にした（値は不変）。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 【e_k のノルム】の 4 行目 √(|1|^2) = √1（根拠 |1|^2 = 1 が |1| = 1 と 1^2 = 1 の 2 つの事実を 1 行で使っていた）を、def_real_absolute_value の 1 ≥ 0 の場合 |1| = 1 の行と power_of_real_one_is_one（m → 2）の行の 2 行に割った（def_rayleigh_sup の |(e_1)_1|^2 の鎖と同じ書き方。値は不変）。",
        "2026-09-05 の分割で、トレースの挟み込みを上からの評価・モーメントの対数凸性・下からの評価の三主張へ分けた。この主張は上からの評価だけを扱う。式変形と根拠は分割前と同じで、後置きしていた作用素評価の参照を適用行の末尾へ移した。",
        "2026-11-04: SageMath の検算（sagemath/check/trace_power_upper_bound/）を付けるにあたり、根拠の欠けを直した（主張は不変）。(1)「W は実対称なので W^n も実対称」と「冪の指数法則（W^{2a} = W^aW^a、W^{2a+1} = W^aWW^a）」は本文に主張が無かったので、power_of_real_symmetric_complex_matrix_is_real_symmetric・matrix_power_exponent_law・product_of_real_entry_matrices_has_real_entries を足して引いた。(2) 旧い鎖は (W^a e_k)^⊤(W^a e_k) と (W^a)^⊤ = W^a を使っていたが、行列の積の転置の主張は本文に無い。対角成分を mat_mult で開き、W^a の成分の対称性と u_l = (W^a)_{lk} で ‖u‖^2・u^⊤Wu に着く形にした。(3) (W^n)_{kk} = e_k^⊤W^ne_k・‖e_k‖ = 1 を def_real_bilinear_value・def_matrix_norm から示す準備を置き、e_k を定めた。(4)「作用素ノルムのレイリー上限評価の a 回の適用」は rayleigh_bounds_operator_norm の冪の主張（k → a）を一度当てるものなので、そう書いた。(5) W^{2a+1} = W^a(WW^a) を def_exp (1) と matrix_power_exponent_law の鎖にした。def_trace・def_rayleigh_sup への blkref を足した。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 証明は W の冪の成分を「def_rayleigh_sup が W を読むのと同じく実数として読む」としてから def_real_bilinear_value（実数の行列を取る）に当てていた。主張を def_W_real の W_ℝ の冪の対角成分の実数の和 Σ_k ((W_ℝ)^n)_kk で述べ直し（tr(W^n) はその r_ℂ であることは trace_of_W_power_via_W_real が述べる。下流の trace_power_sandwich・partition_function_sandwich はそれを引く形に書き直す予定）、証明の中の冪をすべて (W_ℝ)^p にした。【冪の実数の行列】で real_matrix_of_real_entry_matrix_preserves_power を引き、【冪の対称性】を W^p の実対称性から ϱ を通す 6 行の鎖と単射性に、W^{2a} = W^aW^a・W^{2a+1} = W^a(WW^a) を ϱ で運ぶ 5 行の鎖二本（real_matrix_of_real_entry_matrix_preserves_product）にし、成分の積を def_real_matrix_product で開き、(W_ℝ)^a e_k を新しく足した def_real_matrix_vector_product で開いた（旧い版は mat_mult の成分の式で「読んで」いた）。rayleigh_bounds_operator_norm の主張の積はまだ mat_mult の成分の式で、同じ式だが別の定義である（状態台帳の (r3b2e)。W の冪を W_ℝ で書き直す件で def_real_matrix_vector_product にそろえる）。最後のトレースの鎖の「項ごとの不等式の有限和は順序を保つ」を finite_sum_of_real_numbers_is_monotone の参照にした。値は変わらない。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 最後の鎖の「d c^n = 2^{M_col} c^n（∵ d := 2^{M_col}）」は、行列の大きさ d ∈ ℤ と ℝ の冪 2^{M_col} を同じ記号で等号で結んでいた。新しく足した inclusion_zz_to_rr の写像 ι_{ℤ→ℝ} を通し、「同じ項 c^n を d 個足した和 = ι(d)c^n」を finite_sum_of_constant_real_number、「ι(2_ℤ^{M_col}) = 2_ℝ^{M_col}」を inclusion_zz_to_rr_of_power_of_two の参照にした。d を def_power_of_integer の 2_ℤ^{M_col} と書き、d ∈ ℤ_{≥1} を power_of_two_in_integers_is_at_least_one で示した。主張の 2^{M_col} が ℝ の冪であることを主張の文に書いた。値は変わらない。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 【対角成分の表示】の i ≠ k・j ≠ k の項と【(W_ℝ)^ae_k の成分とノルム】の m ≠ k の項を、0 を掛けると 0 を書かずに「(e_k)_i = 0 なので 0」で和から落としていた。準備に、左から 0 の項の 3 行の鎖（(e_k)_i = 0 の代入、real_zero_times_is_zero を 2 回）、i ≠ k の内側の和が 0 の 2 行の鎖、右から 0 の項の 2 行の鎖（(e_k)_j = 0 の代入、real_times_zero_is_zero）を置き、主の鎖の落とす段を、各項へ 0 を当てる行と 0 + r = r・r + 0 = r を左から順に当てる行の 2 行に割った（【e_k のノルム】と同じ書き方。【対角成分の表示】は 5 行から 7 行、成分の鎖は 3 行から 4 行。式の両端と主張は不変）。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 【対角成分の表示】の主の鎖の (e_k)_k = 1 の 2 行と【(W_ℝ)^ae_k の成分とノルム】の成分の鎖の最後の行が、(e_k)_k = 1 の代入と 1·x = x（または x·1 = x）を 1 行に束ね、根拠に代入しか書いていなかった。代入の行（1·((W_ℝ)^p)_{kj}(e_k)_j、((W_ℝ)^p)_{kk}·1、((W_ℝ)^a)_{lk}·1）と、1 は ℝ の乗法の単位元（set_and_algebra_notation）の行に分けた。主張と式の両端は不変。数値検証: sagemath/check/trace_power_upper_bound/。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 【(W_ℝ)^ae_k の成分とノルム】の和の添字を m から j に替えた。引く def_real_matrix_vector_product の当てはめ (m, n → d, …) の m（行列の行の数）と同じ文字だったため。当てはめに i → l を書き足した（定義の和の添字 j はそのまま）。奇数の場合の成分の鎖の和の添字 m も、def_real_matrix_product の当てはめ (m, n, p → d, …) の m と同じ文字だったので r に替え、当てはめに i → l, j → r, k → k を、続く def_real_bilinear_value の当てはめに (k, l) → (l, r)（同時の置き換え）を書き足した。主張・式の値・手順は不変。",
      ],
    },
  },
  {
    id: "maxeig_008b_claim_moment_log_convexity",
    kind: "claim",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 10 },
    title: { text: "Positivity and log-convexity of the moment sequence" },
    labels: ["moment_log_convexity"],
    lean: ["Ising2D.moment_log_convexity_physical", "Ising2D.moment_log_convexity"],
    statement: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (the power of ",
        ref("def_power_of_integer"),
        "; an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        " by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        "), and let ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " be the matrix of ",
        ref("def_W_real"),
        " (symmetric by ",
        ref("W_real_is_symmetric"),
        ", positive definite by ",
        ref("W_real_is_positive_definite"),
        "). Fix a unit vector ",
        math(String.raw`x \in \mathbb{R}^{d}`),
        " (",
        math(String.raw`\|x\| = 1`),
        "; the norm is that of ",
        ref("def_matrix_norm"),
        " with ",
        math(String.raw`K = \mathbb{R}`),
        "), and for ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " set ",
        math(String.raw`m_k := x^\top (W_{\mathbb{R}})^k x \in \mathbb{R}`),
        " (",
        math(String.raw`(W_{\mathbb{R}})^k`),
        " is the power of ",
        ref("def_exp"),
        " (1) with ",
        math(String.raw`K = \mathbb{R}`),
        ", the product is that of ",
        ref("def_real_matrix_product"),
        ", and the value is that of ",
        ref("def_real_bilinear_value"),
        "). Then for all ",
        math(String.raw`k`),
        " we have ",
        math(String.raw`m_k > 0`),
        ", and",
      ]),
      displayMath(String.raw`m_k^{\,2} \leq m_{k-1}\,m_{k+1} \qquad (k \in \mathbb{Z}_{\geq 1})`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        math(String.raw`W \in \mathrm{Mat}(d,\mathbb{C})`),
        " is the matrix of ",
        ref("def_symmetrized_transfer_matrix"),
        ", and by ",
        ref("def_W_real"),
        " we have ",
        math(String.raw`W \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        ") and ",
        math(String.raw`W_{\mathbb{R}} = \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(W)`),
        ". For ",
        math(String.raw`B \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " we write ",
        math(String.raw`B_{\mathbb{R}} := \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(B)`),
        " (the shorthand from ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "). ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ". We write ",
        math(String.raw`I := I_{\mathrm{Mat}(d,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        ") and ",
        math(String.raw`I_{\mathbb{R}} := I_{\mathrm{Mat}(d,\mathbb{R})}`),
        " (",
        ref("def_real_identity_matrix"),
        "). ",
        math(String.raw`W^p`),
        " is the power of ",
        ref("def_exp"),
        " (1) with ",
        math(String.raw`K = \mathbb{C}`),
        " and the product is that of ",
        ref("mat_mult"),
        "; ",
        math(String.raw`(W_{\mathbb{R}})^p`),
        " is the power of the same (1) with ",
        math(String.raw`K = \mathbb{R}`),
        ", the product of real matrices is that of ",
        ref("def_real_matrix_product"),
        ", and the product of a real matrix and a real vector is that of ",
        ref("def_real_matrix_vector_product"),
        ".",
      ]),
      paragraph([
        "[Real matrices of powers] By ",
        ref("real_matrix_of_real_entry_matrix_preserves_power"),
        " (",
        math(String.raw`n \to d,\ A \to W,\ q \to p`),
        "), for all ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        " we have ",
        math(String.raw`W^p \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " and",
      ]),
      displayMath(String.raw`(W^p)_{\mathbb{R}} = (W_{\mathbb{R}})^p`),
      paragraph([
        "holds. In particular, since ",
        math(String.raw`I = W^0`),
        " (",
        math(String.raw`A^0 := I`),
        " of ",
        ref("def_exp"),
        " (1), ",
        math(String.raw`K = \mathbb{C}`),
        "), we have ",
        math(String.raw`I \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " and",
      ]),
      displayMath(String.raw`\begin{aligned}
I_{\mathbb{R}}
&=(W_{\mathbb{R}})^0
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\ (K = \mathbb{R}\text{, }I = I_{\mathrm{Mat}(d,\mathbb{R})}\ \text{is}\ \blkref{def_real_identity_matrix})\bigr)\\
&=(W^0)_{\mathbb{R}}
&&\bigl(\because\ \text{[Real matrices of powers]}\ (p \to 0)\bigr)\\
&=\varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(I)
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\ (K = \mathbb{C})\bigr)
\end{aligned}`),
      paragraph([
        "holds. Let ",
        math(String.raw`C = I`),
        " or ",
        math(String.raw`C = W`),
        ". Then ",
        math(String.raw`C \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        ", and ",
        math(String.raw`C_{\mathbb{R}}`),
        " is, if ",
        math(String.raw`C = I`),
        ", equal to ",
        math(String.raw`I_{\mathbb{R}}`),
        " by the chain above, and if ",
        math(String.raw`C = W`),
        ", equal to ",
        math(String.raw`W_{\mathbb{R}}`),
        " by ",
        ref("def_W_real"),
        ". By applying ",
        ref("product_of_real_entry_matrices_has_real_entries"),
        " first to ",
        math(String.raw`C W^a`),
        " and then to ",
        math(String.raw`W^b(CW^a)`),
        ", both products have real entries.",
      ]),
      paragraph([
        "[Symmetry of powers] Since ",
        math(String.raw`W`),
        " is real symmetric (",
        ref("W_is_real_symmetric_positive_definite"),
        "), for all ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        " the matrix ",
        math(String.raw`W^p`),
        " is real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        ") (",
        ref("power_of_real_symmetric_complex_matrix_is_real_symmetric"),
        ", ",
        math(String.raw`n \to d,\ A \to W`),
        "); in particular ",
        math(String.raw`(W^p)^\top = W^p`),
        " (the transpose is that of ",
        ref("def_matrix_transpose"),
        "). For all ",
        math(String.raw`k, l \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\bigl((W_{\mathbb{R}})^p\bigr)_{kl}\Bigr)_{\mathbb{C}}
&=\Bigl(\bigl((W^p)_{\mathbb{R}}\bigr)_{kl}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{[Real matrices of powers]:}\ (W^p)_{\mathbb{R}} = (W_{\mathbb{R}})^p\bigr)\\
&=(W^p)_{kl}
&&\bigl(\because\ \blkref{def_real_matrix_of_real_entry_matrix}\ (m, n \to d,\ B \to W^p)\bigr)\\
&=\bigl((W^p)^\top\bigr)_{kl}
&&\bigl(\because\ (W^p)^\top = W^p\bigr)\\
&=(W^p)_{lk}
&&\bigl(\because\ \blkref{def_matrix_transpose}\bigr)\\
&=\Bigl(\bigl((W^p)_{\mathbb{R}}\bigr)_{lk}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_real_matrix_of_real_entry_matrix}\ (m, n \to d,\ B \to W^p)\bigr)\\
&=\Bigl(\bigl((W_{\mathbb{R}})^p\bigr)_{lk}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{[Real matrices of powers]:}\ (W^p)_{\mathbb{R}} = (W_{\mathbb{R}})^p\bigr)
\end{aligned}`),
      paragraph([
        "holds, so by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to ((W_{\mathbb{R}})^p)_{kl},\ b \to ((W_{\mathbb{R}})^p)_{lk}`),
        ") we have ",
        math(String.raw`((W_{\mathbb{R}})^p)_{kl} = ((W_{\mathbb{R}})^p)_{lk}`),
        ".",
      ]),
      paragraph([
        "[Entries of ",
        math(String.raw`(W_{\mathbb{R}})^ax`),
        "] For ",
        math(String.raw`a \in \mathbb{Z}_{\geq 0}`),
        " set ",
        math(String.raw`u^{(a)} := (W_{\mathbb{R}})^ax \in \mathbb{R}^d`),
        ". By ",
        ref("def_real_matrix_vector_product"),
        " (",
        math(String.raw`m, n \to d,\ P \to (W_{\mathbb{R}})^a`),
        "), for ",
        math(String.raw`l \in \{1,\dots,d\}`),
        " we have ",
        math(String.raw`u^{(a)}_l = \sum_{m=1}^{d}\bigl((W_{\mathbb{R}})^a\bigr)_{lm}\,x_m`),
        ".",
      ]),
      paragraph([
        "[Splitting of powers] For ",
        math(String.raw`a, b \in \mathbb{Z}_{\geq 0}`),
        ", in ",
        math(String.raw`\mathrm{Mat}(d,\mathbb{C})`),
        " we have",
      ]),
      displayMath(String.raw`\begin{aligned}
W^{a+b}
&=W^{b+a}
&&\bigl(\because\ \mathbb{Z}\ \text{: commutativity of addition}\bigr)\\
&=W^bW^a
&&\bigl(\because\ \blkref{matrix_power_exponent_law}\ (n \to d,\ A \to W,\ p \to b,\ q \to a)\bigr)\\
&=W^b\bigl(IW^a\bigr)
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)
\end{aligned}`),
      paragraph(["and"]),
      displayMath(String.raw`\begin{aligned}
W^{a+b+1}
&=W^{b+(1+a)}
&&\bigl(\because\ \mathbb{Z}\ \text{:}\ a+b+1 = b+(1+a)\bigr)\\
&=W^bW^{1+a}
&&\bigl(\because\ \blkref{matrix_power_exponent_law}\ (n \to d,\ A \to W,\ p \to b,\ q \to 1+a)\bigr)\\
&=W^b\bigl(W^1W^a\bigr)
&&\bigl(\because\ \blkref{matrix_power_exponent_law}\ (n \to d,\ A \to W,\ p \to 1,\ q \to a)\bigr)\\
&=W^b\bigl(W^{0+1}W^a\bigr)
&&\bigl(\because\ \mathbb{Z}\ \text{:}\ 1 = 0+1\bigr)\\
&=W^b\bigl((W^0W)W^a\bigr)
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA\ \text{applied to}\ m = 0\ \text{}\bigr)\\
&=W^b\bigl((IW)W^a\bigr)
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\bigr)\\
&=W^b\bigl(WW^a\bigr)
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)
\end{aligned}`),
      paragraph([
        "hold. Set ",
        math(String.raw`s := a+b`),
        " if ",
        math(String.raw`C = I`),
        ", and ",
        math(String.raw`s := a+b+1`),
        " if ",
        math(String.raw`C = W`),
        "; then the two chains above say ",
        math(String.raw`W^{s} = W^b(CW^a)`),
        ". By ",
        ref("real_matrix_of_real_entry_matrix_preserves_product"),
        " (",
        math(String.raw`m, n, p \to d,\ A \to C,\ B \to W^a`),
        ") we have ",
        math(String.raw`CW^a \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " and ",
        math(String.raw`(CW^a)_{\mathbb{R}} = C_{\mathbb{R}}(W^a)_{\mathbb{R}}`),
        ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
(W_{\mathbb{R}})^{s}
&=(W^{s})_{\mathbb{R}}
&&\bigl(\because\ \text{[Real matrices of powers]}\ (p \to s)\bigr)\\
&=\bigl(W^b(CW^a)\bigr)_{\mathbb{R}}
&&\bigl(\because\ \text{the two chains above}\bigr)\\
&=(W^b)_{\mathbb{R}}\,(CW^a)_{\mathbb{R}}
&&\bigl(\because\ \blkref{real_matrix_of_real_entry_matrix_preserves_product}\ (m, n, p \to d,\ A \to W^b,\ B \to CW^a)\bigr)\\
&=(W^b)_{\mathbb{R}}\bigl(C_{\mathbb{R}}(W^a)_{\mathbb{R}}\bigr)
&&\bigl(\because\ \blkref{real_matrix_of_real_entry_matrix_preserves_product}\ (m, n, p \to d,\ A \to C,\ B \to W^a)\bigr)\\
&=(W_{\mathbb{R}})^b\bigl(C_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)
&&\bigl(\because\ \text{[Real matrices of powers]}\ (p \to b)\ \text{and}\ (p \to a)\ \text{applied simultaneously at 2 places}\bigr)
\end{aligned}`),
      paragraph([
        "holds. That is, ",
        math(String.raw`(W_{\mathbb{R}})^{a+b} = (W_{\mathbb{R}})^b\bigl(I_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)`),
        " (the first one) and ",
        math(String.raw`(W_{\mathbb{R}})^{a+b+1} = (W_{\mathbb{R}})^b\bigl(W_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)`),
        " (the second one).",
      ]),
      paragraph([
        "[Value sandwiched between two powers] For ",
        math(String.raw`a, b \in \mathbb{Z}_{\geq 0}`),
        " and ",
        math(String.raw`C_{\mathbb{R}} = I_{\mathbb{R}}`),
        " or ",
        math(String.raw`C_{\mathbb{R}} = W_{\mathbb{R}}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
x^\top\Bigl((W_{\mathbb{R}})^b\bigl(C_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)\Bigr)x
&=\sum_{i=1}^{d}\sum_{j=1}^{d}x_i\,\Bigl((W_{\mathbb{R}})^b\bigl(C_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)\Bigr)_{ij}\,x_j
&&\bigl(\because\ \blkref{def_real_bilinear_value}\bigr)\\
&=\sum_{i=1}^{d}\sum_{j=1}^{d}x_i\Bigl(\sum_{l=1}^{d}\bigl((W_{\mathbb{R}})^b\bigr)_{il}\,\bigl(C_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)_{lj}\Bigr)x_j
&&\bigl(\because\ \blkref{def_real_matrix_product}\bigr)\\
&=\sum_{i=1}^{d}\sum_{j=1}^{d}x_i\Bigl(\sum_{l=1}^{d}\bigl((W_{\mathbb{R}})^b\bigr)_{il}\sum_{m=1}^{d}(C_{\mathbb{R}})_{lm}\,\bigl((W_{\mathbb{R}})^a\bigr)_{mj}\Bigr)x_j
&&\bigl(\because\ \blkref{def_real_matrix_product}\bigr)\\
&=\sum_{i=1}^{d}\sum_{j=1}^{d}\sum_{l=1}^{d}\sum_{m=1}^{d}x_i\,\bigl((W_{\mathbb{R}})^b\bigr)_{il}\,(C_{\mathbb{R}})_{lm}\,\bigl((W_{\mathbb{R}})^a\bigr)_{mj}\,x_j
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity and associativity of multiplication}\bigr)\\
&=\sum_{l=1}^{d}\sum_{m=1}^{d}\sum_{i=1}^{d}\sum_{j=1}^{d}x_i\,\bigl((W_{\mathbb{R}})^b\bigr)_{il}\,(C_{\mathbb{R}})_{lm}\,\bigl((W_{\mathbb{R}})^a\bigr)_{mj}\,x_j
&&\bigl(\because\ \blkref{finite_double_sum_of_real_numbers_interchange}\ \text{applied to the double sums}\bigr)\\
&=\sum_{l=1}^{d}\sum_{m=1}^{d}\Bigl(\sum_{i=1}^{d}x_i\,\bigl((W_{\mathbb{R}})^b\bigr)_{il}\Bigr)(C_{\mathbb{R}})_{lm}\Bigl(\sum_{j=1}^{d}\bigl((W_{\mathbb{R}})^a\bigr)_{mj}\,x_j\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity, and commutativity and associativity of multiplication; }\blkref{finite_sum_of_real_scalar_multiples}\ \text{applied to the inner and outer sums}\bigr)\\
&=\sum_{l=1}^{d}\sum_{m=1}^{d}\Bigl(\sum_{i=1}^{d}x_i\,\bigl((W_{\mathbb{R}})^b\bigr)_{li}\Bigr)(C_{\mathbb{R}})_{lm}\Bigl(\sum_{j=1}^{d}\bigl((W_{\mathbb{R}})^a\bigr)_{mj}\,x_j\Bigr)
&&\bigl(\because\ \text{[Symmetry of powers]:}\ ((W_{\mathbb{R}})^b)_{il} = ((W_{\mathbb{R}})^b)_{li}\bigr)\\
&=\sum_{l=1}^{d}\sum_{m=1}^{d}\Bigl(\sum_{i=1}^{d}\bigl((W_{\mathbb{R}})^b\bigr)_{li}\,x_i\Bigr)(C_{\mathbb{R}})_{lm}\Bigl(\sum_{j=1}^{d}\bigl((W_{\mathbb{R}})^a\bigr)_{mj}\,x_j\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\bigr)\\
&=\sum_{l=1}^{d}\sum_{m=1}^{d}u^{(b)}_l\,(C_{\mathbb{R}})_{lm}\,u^{(a)}_m
&&\bigl(\because\ \text{[Entries of }(W_{\mathbb{R}})^ax\text{] applied simultaneously to}\ a\ \text{and}\ b\ \text{}\bigr)\\
&=\bigl(u^{(b)}\bigr)^\top C_{\mathbb{R}}\,u^{(a)}
&&\bigl(\because\ \blkref{def_real_bilinear_value}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
      paragraph([
        "[Positivity of ",
        math(String.raw`I_{\mathbb{R}}`),
        " and ",
        math(String.raw`W_{\mathbb{R}}`),
        "] Let ",
        math(String.raw`y \in \mathbb{R}^d`),
        ". For ",
        math(String.raw`k \in \{1,\dots,d\}`),
        " and ",
        math(String.raw`l \in \{1,\dots,d\}`),
        " with ",
        math(String.raw`l \neq k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(y_k\,(I_{\mathbb{R}})_{kl}\bigr)\,y_l
&=(y_k\cdot 0)\cdot y_l
&&\bigl(\because\ l \neq k\ \text{, so by}\ \blkref{def_real_identity_matrix}\ \text{,}\ (I_{\mathbb{R}})_{kl} = 0\bigr)\\
&=0\cdot y_l
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to y_k)\bigr)\\
&=0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to y_l)\bigr)
\end{aligned}`),
      paragraph(["so"]),
      displayMath(String.raw`\begin{aligned}
y^\top I_{\mathbb{R}}y
&=\sum_{k=1}^{d}\sum_{l=1}^{d}y_k\,(I_{\mathbb{R}})_{kl}\,y_l
&&\bigl(\because\ \blkref{def_real_bilinear_value}\bigr)\\
&=\sum_{k=1}^{d}\bigl(0 + \cdots + 0 + y_k\,(I_{\mathbb{R}})_{kk}\,y_k + 0 + \cdots + 0\bigr)
&&\bigl(\because\ \text{the above}\ l \neq k\ \text{case}\ \bigl(y_k(I_{\mathbb{R}})_{kl}\bigr)y_l = 0\ \text{applied, for each}\ k\ \text{, to each term with}\ l \neq k\ \text{of the inner sum. The sum is that of}\ \blkref{def_finite_sum_of_real_numbers}\ \text{, added from the left. Before the term}\ l = k\ \text{the summand}\ 0\ \text{appears}\ k-1\ \text{times, and after it}\ d-k\ \text{times (when there are }0\ \text{such terms, none is written)}\bigr)\\
&=\sum_{k=1}^{d}y_k\,(I_{\mathbb{R}})_{kk}\,y_k
&&\bigl(\because\ \mathbb{R}\ \text{:}\ 0 + r = r\ \text{and}\ r + 0 = r\ (r \in \mathbb{R})\ \text{applied from the left, for each}\ k\ \text{simultaneously}\bigr)\\
&=\sum_{k=1}^{d}y_k\,y_k
&&\bigl(\because\ (I_{\mathbb{R}})_{kk} = 1\ \text{(}\blkref{def_real_identity_matrix}\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "holds; since each term ",
        math(String.raw`y_ky_k`),
        " is at least ",
        math(String.raw`0`),
        ", we get ",
        math(String.raw`y^\top I_{\mathbb{R}}y \geq 0`),
        ", and if ",
        math(String.raw`y \neq 0`),
        ", then the term with ",
        math(String.raw`y_{k_0} \neq 0`),
        " for some ",
        math(String.raw`k_0`),
        " is positive, so ",
        math(String.raw`y^\top I_{\mathbb{R}}y > 0`),
        ". Also, by ",
        ref("W_real_is_positive_definite"),
        " (",
        math(String.raw`x \to y`),
        "), ",
        math(String.raw`y \neq 0`),
        " implies ",
        math(String.raw`y^\top W_{\mathbb{R}}y > 0`),
        ", and by ",
        ref("W_real_is_positive_semidefinite"),
        " (",
        math(String.raw`u \to y`),
        "), for all ",
        math(String.raw`y`),
        " we have ",
        math(String.raw`y^\top W_{\mathbb{R}}y \geq 0`),
        ". Moreover, for all ",
        math(String.raw`k, l \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(I_{\mathbb{R}})_{kl}
&=\begin{cases} 1 & (k = l) \\ 0 & (k \neq l) \end{cases}
&&\bigl(\because\ \blkref{def_real_identity_matrix}\bigr)\\
&=\begin{cases} 1 & (l = k) \\ 0 & (l \neq k) \end{cases}
&&\bigl(\because\ \text{the case conditions}\ k = l\ \text{and}\ l = k\ \text{are the same}\bigr)\\
&=(I_{\mathbb{R}})_{lk}
&&\bigl(\because\ \blkref{def_real_identity_matrix}\bigr)
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`I_{\mathbb{R}}`),
        " is symmetric in the sense of ",
        ref("def_real_symmetric_matrix"),
        ", and ",
        math(String.raw`W_{\mathbb{R}}`),
        " is also symmetric by ",
        ref("W_real_is_symmetric"),
        ". Together with the estimates above, ",
        math(String.raw`I_{\mathbb{R}}`),
        " and ",
        math(String.raw`W_{\mathbb{R}}`),
        " both satisfy the premises of ",
        ref("psd_cauchy_schwarz"),
        " (symmetric and positive semidefinite).",
      ]),
      paragraph([
        "[",
        math(String.raw`(W_{\mathbb{R}})^ax`),
        " is nonzero] Since ",
        math(String.raw`\|x\| = 1`),
        ", we have ",
        math(String.raw`x \neq 0`),
        " by ",
        ref("unit_norm_vector_is_nonzero"),
        " (",
        math(String.raw`d \to d,\ x \to x`),
        "). We show ",
        math(String.raw`u^{(a)} \neq 0`),
        " by induction on ",
        math(String.raw`a`),
        ". For ",
        math(String.raw`a = 0`),
        ": for ",
        math(String.raw`l \in \{1,\dots,d\}`),
        " and ",
        math(String.raw`m \in \{1,\dots,d\}`),
        " with ",
        math(String.raw`m \neq l`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(I_{\mathbb{R}})_{lm}\,x_m
&=0\cdot x_m
&&\bigl(\because\ m \neq l\ \text{, so by}\ \blkref{def_real_identity_matrix}\ \text{,}\ (I_{\mathbb{R}})_{lm} = 0\bigr)\\
&=0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to x_m)\bigr)
\end{aligned}`),
      paragraph(["so"]),
      displayMath(String.raw`\begin{aligned}
u^{(0)}_l
&=\sum_{m=1}^{d}\bigl((W_{\mathbb{R}})^0\bigr)_{lm}\,x_m
&&\bigl(\because\ \text{[Entries of }(W_{\mathbb{R}})^ax\text{]}\ (a \to 0)\bigr)\\
&=\sum_{m=1}^{d}(I_{\mathbb{R}})_{lm}\,x_m
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\ (K = \mathbb{R})\bigr)\\
&=0 + \cdots + 0 + (I_{\mathbb{R}})_{ll}\,x_l + 0 + \cdots + 0
&&\bigl(\because\ \text{the above}\ m \neq l\ \text{case}\ (I_{\mathbb{R}})_{lm}x_m = 0\ \text{applied to each term other than term}\ l\ \text{. The sum is that of}\ \blkref{def_finite_sum_of_real_numbers}\ \text{, added from the left. Before it the summand}\ 0\ \text{appears}\ l-1\ \text{times, and after it}\ d-l\ \text{times (when there are }0\ \text{such terms, none is written)}\bigr)\\
&=(I_{\mathbb{R}})_{ll}\,x_l
&&\bigl(\because\ \mathbb{R}\ \text{:}\ 0 + r = r\ \text{and}\ r + 0 = r\ (r \in \mathbb{R})\ \text{applied from the left}\bigr)\\
&=x_l
&&\bigl(\because\ (I_{\mathbb{R}})_{ll} = 1\ \text{(}\blkref{def_real_identity_matrix}\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`u^{(0)} = x \neq 0`),
        ". Assume ",
        math(String.raw`u^{(a)} \neq 0`),
        ". First,",
      ]),
      displayMath(String.raw`\begin{aligned}
(W_{\mathbb{R}})^{a+1}
&=(W^{a+1})_{\mathbb{R}}
&&\bigl(\because\ \text{[Real matrices of powers]}\ (p \to a+1)\bigr)\\
&=(W^{a+0+1})_{\mathbb{R}}
&&\bigl(\because\ \mathbb{Z}\ \text{:}\ a+1 = a+0+1\bigr)\\
&=\bigl(W^0(WW^a)\bigr)_{\mathbb{R}}
&&\bigl(\because\ \text{[Splitting of powers]: the second chain in}\ \mathrm{Mat}(d,\mathbb{C})\ \text{}\ (b \to 0)\bigr)\\
&=\bigl(I(WW^a)\bigr)_{\mathbb{R}}
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\ (K = \mathbb{C})\bigr)\\
&=(WW^a)_{\mathbb{R}}
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)\\
&=W_{\mathbb{R}}\,(W^a)_{\mathbb{R}}
&&\bigl(\because\ \blkref{real_matrix_of_real_entry_matrix_preserves_product}\ (m, n, p \to d,\ A \to W,\ B \to W^a)\bigr)\\
&=W_{\mathbb{R}}\,(W_{\mathbb{R}})^a
&&\bigl(\because\ \text{[Real matrices of powers]}\ (p \to a)\bigr)
\end{aligned}`),
      paragraph([
        "holds, and for ",
        math(String.raw`l \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
u^{(a+1)}_l
&=\sum_{m=1}^{d}\bigl((W_{\mathbb{R}})^{a+1}\bigr)_{lm}\,x_m
&&\bigl(\because\ \text{[Entries of }(W_{\mathbb{R}})^ax\text{]}\ (a \to a+1)\bigr)\\
&=\sum_{m=1}^{d}\bigl(W_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)_{lm}\,x_m
&&\bigl(\because\ \text{the computation above}\bigr)\\
&=\sum_{m=1}^{d}\Bigl(\sum_{n=1}^{d}(W_{\mathbb{R}})_{ln}\,\bigl((W_{\mathbb{R}})^a\bigr)_{nm}\Bigr)x_m
&&\bigl(\because\ \blkref{def_real_matrix_product}\bigr)\\
&=\sum_{m=1}^{d}\sum_{n=1}^{d}(W_{\mathbb{R}})_{ln}\,\bigl((W_{\mathbb{R}})^a\bigr)_{nm}\,x_m
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity and associativity of multiplication}\bigr)\\
&=\sum_{n=1}^{d}\sum_{m=1}^{d}(W_{\mathbb{R}})_{ln}\,\bigl((W_{\mathbb{R}})^a\bigr)_{nm}\,x_m
&&\bigl(\because\ \blkref{finite_double_sum_of_real_numbers_interchange}\ \text{applied to the double sums}\bigr)\\
&=\sum_{n=1}^{d}(W_{\mathbb{R}})_{ln}\sum_{m=1}^{d}\bigl((W_{\mathbb{R}})^a\bigr)_{nm}\,x_m
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity and associativity of multiplication}\bigr)\\
&=\sum_{n=1}^{d}(W_{\mathbb{R}})_{ln}\,u^{(a)}_n
&&\bigl(\because\ \text{[Entries of }(W_{\mathbb{R}})^ax\text{]}\bigr)\\
&=\bigl(W_{\mathbb{R}}u^{(a)}\bigr)_l
&&\bigl(\because\ \blkref{def_real_matrix_vector_product}\ (m, n \to d,\ P \to W_{\mathbb{R}},\ x \to u^{(a)})\bigr)
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`u^{(a+1)} = W_{\mathbb{R}}u^{(a)}`),
        ". Suppose ",
        math(String.raw`W_{\mathbb{R}}u^{(a)} = 0`),
        "; then",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(u^{(a)}\bigr)^\top W_{\mathbb{R}}u^{(a)}
&=\sum_{k=1}^{d}\sum_{l=1}^{d}u^{(a)}_k\,(W_{\mathbb{R}})_{kl}\,u^{(a)}_l
&&\bigl(\because\ \blkref{def_real_bilinear_value}\bigr)\\
&=\sum_{k=1}^{d}u^{(a)}_k\sum_{l=1}^{d}(W_{\mathbb{R}})_{kl}\,u^{(a)}_l
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity and associativity of multiplication}\bigr)\\
&=\sum_{k=1}^{d}u^{(a)}_k\,\bigl(W_{\mathbb{R}}u^{(a)}\bigr)_k
&&\bigl(\because\ \blkref{def_real_matrix_vector_product}\bigr)\\
&=\sum_{k=1}^{d}u^{(a)}_k\cdot 0
&&\bigl(\because\ W_{\mathbb{R}}u^{(a)} = 0\ \text{(the assumption)}\bigr)\\
&=\sum_{k=1}^{d}0
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to u^{(a)}_k)\ \text{applied simultaneously to the}\ d\ \text{terms}\bigr)\\
&=\iota_{\mathbb{Z}\to\mathbb{R}}(d)\cdot 0
&&\bigl(\because\ \blkref{finite_sum_of_constant_real_number}\ (m \to d \in \mathbb{Z}_{\geq 1},\ r \to 0)\bigr)\\
&=0
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to \iota_{\mathbb{Z}\to\mathbb{R}}(d))\bigr)
\end{aligned}`),
      paragraph([
        "follows, which contradicts ",
        math(String.raw`\bigl(u^{(a)}\bigr)^\top W_{\mathbb{R}}u^{(a)} > 0`),
        " from [Positivity of ",
        math(String.raw`I_{\mathbb{R}}`),
        " and ",
        math(String.raw`W_{\mathbb{R}}`),
        "] together with the induction hypothesis ",
        math(String.raw`u^{(a)} \neq 0`),
        ". Hence ",
        math(String.raw`u^{(a+1)} = W_{\mathbb{R}}u^{(a)} \neq 0`),
        ".",
      ]),
      paragraph([
        "[Positivity] Each ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " satisfies ",
        math(String.raw`k = 2a`),
        " or ",
        math(String.raw`k = 2a+1`),
        " for some ",
        math(String.raw`a \in \mathbb{Z}_{\geq 0}`),
        ". If ",
        math(String.raw`k = 2a`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
m_{2a}
&=x^\top (W_{\mathbb{R}})^{2a}x
&&\bigl(\because\ m_k := x^\top (W_{\mathbb{R}})^kx\bigr)\\
&=x^\top (W_{\mathbb{R}})^{a+a}x
&&\bigl(\because\ \mathbb{Z}\ \text{:}\ 2a = a+a\bigr)\\
&=x^\top\Bigl((W_{\mathbb{R}})^a\bigl(I_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)\Bigr)x
&&\bigl(\because\ \text{[Splitting of powers], the first one}\ (b \to a)\bigr)\\
&=\bigl(u^{(a)}\bigr)^\top I_{\mathbb{R}}\,u^{(a)}
&&\bigl(\because\ \text{[Value sandwiched between two powers]}\ (b \to a,\ C_{\mathbb{R}} = I_{\mathbb{R}})\bigr)\\
&>0
&&\bigl(\because\ \text{[}(W_{\mathbb{R}})^ax\text{ is nonzero] and [Positivity of }I_{\mathbb{R}}\text{ and }W_{\mathbb{R}}\text{]}\bigr)
\end{aligned}`),
      paragraph([
        "holds, and if ",
        math(String.raw`k = 2a+1`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
m_{2a+1}
&=x^\top (W_{\mathbb{R}})^{2a+1}x
&&\bigl(\because\ m_k := x^\top (W_{\mathbb{R}})^kx\bigr)\\
&=x^\top (W_{\mathbb{R}})^{a+a+1}x
&&\bigl(\because\ \mathbb{Z}\ \text{:}\ 2a+1 = a+a+1\bigr)\\
&=x^\top\Bigl((W_{\mathbb{R}})^a\bigl(W_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)\Bigr)x
&&\bigl(\because\ \text{[Splitting of powers], the second one}\ (b \to a)\bigr)\\
&=\bigl(u^{(a)}\bigr)^\top W_{\mathbb{R}}\,u^{(a)}
&&\bigl(\because\ \text{[Value sandwiched between two powers]}\ (b \to a,\ C_{\mathbb{R}} = W_{\mathbb{R}})\bigr)\\
&>0
&&\bigl(\because\ \text{[}(W_{\mathbb{R}})^ax\text{ is nonzero] and [Positivity of }I_{\mathbb{R}}\text{ and }W_{\mathbb{R}}\text{]}\bigr)
\end{aligned}`),
      paragraph([
        "holds.",
      ]),
      paragraph([
        "[Inequality for ",
        math(String.raw`P = W_{\mathbb{R}}`),
        "] For ",
        math(String.raw`a, b \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(m_{a+b+1}\right)^2
&=\left(x^\top (W_{\mathbb{R}})^{a+b+1}x\right)^2
&&\bigl(\because\ m_k := x^\top (W_{\mathbb{R}})^kx\bigr)\\
&=\left(x^\top\Bigl((W_{\mathbb{R}})^b\bigl(W_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)\Bigr)x\right)^2
&&\bigl(\because\ \text{[Splitting of powers], the second one}\bigr)\\
&=\left(\bigl(u^{(b)}\bigr)^\top W_{\mathbb{R}}\,u^{(a)}\right)^2
&&\bigl(\because\ \text{[Value sandwiched between two powers]}\ (C_{\mathbb{R}} = W_{\mathbb{R}})\bigr)\\
&\leq\left(\bigl(u^{(a)}\bigr)^\top W_{\mathbb{R}}\,u^{(a)}\right)\left(\bigl(u^{(b)}\bigr)^\top W_{\mathbb{R}}\,u^{(b)}\right)
&&\bigl(\because\ \blkref{psd_cauchy_schwarz}\ (n \to d,\ P \to W_{\mathbb{R}},\ x \to u^{(a)},\ y \to u^{(b)})\bigr)\\
&=\left(x^\top\Bigl((W_{\mathbb{R}})^a\bigl(W_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)\Bigr)x\right)\left(x^\top\Bigl((W_{\mathbb{R}})^b\bigl(W_{\mathbb{R}}(W_{\mathbb{R}})^b\bigr)\Bigr)x\right)
&&\bigl(\because\ \text{[Value sandwiched between two powers] with}\ (a,b) \to (a,a),\ (b,b),\ C_{\mathbb{R}} = W_{\mathbb{R}}\ \text{applied simultaneously to both factors}\bigr)\\
&=\left(x^\top (W_{\mathbb{R}})^{a+a+1}x\right)\left(x^\top (W_{\mathbb{R}})^{b+b+1}x\right)
&&\bigl(\because\ \text{[Splitting of powers], the second one, applied simultaneously to both factors}\bigr)\\
&=\left(x^\top (W_{\mathbb{R}})^{2a+1}x\right)\left(x^\top (W_{\mathbb{R}})^{2b+1}x\right)
&&\bigl(\because\ \mathbb{Z}\ \text{:}\ a+a+1 = 2a+1,\ b+b+1 = 2b+1\bigr)\\
&=m_{2a+1}\,m_{2b+1}
&&\bigl(\because\ m_k := x^\top (W_{\mathbb{R}})^kx\ \text{applied simultaneously to both factors}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
      paragraph([
        "[Inequality for ",
        math(String.raw`P = I_{\mathbb{R}}`),
        "] For ",
        math(String.raw`a, b \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(m_{a+b}\right)^2
&=\left(x^\top (W_{\mathbb{R}})^{a+b}x\right)^2
&&\bigl(\because\ m_k := x^\top (W_{\mathbb{R}})^kx\bigr)\\
&=\left(x^\top\Bigl((W_{\mathbb{R}})^b\bigl(I_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)\Bigr)x\right)^2
&&\bigl(\because\ \text{[Splitting of powers], the first one}\bigr)\\
&=\left(\bigl(u^{(b)}\bigr)^\top I_{\mathbb{R}}\,u^{(a)}\right)^2
&&\bigl(\because\ \text{[Value sandwiched between two powers]}\ (C_{\mathbb{R}} = I_{\mathbb{R}})\bigr)\\
&\leq\left(\bigl(u^{(a)}\bigr)^\top I_{\mathbb{R}}\,u^{(a)}\right)\left(\bigl(u^{(b)}\bigr)^\top I_{\mathbb{R}}\,u^{(b)}\right)
&&\bigl(\because\ \blkref{psd_cauchy_schwarz}\ (n \to d,\ P \to I_{\mathbb{R}},\ x \to u^{(a)},\ y \to u^{(b)})\bigr)\\
&=\left(x^\top\Bigl((W_{\mathbb{R}})^a\bigl(I_{\mathbb{R}}(W_{\mathbb{R}})^a\bigr)\Bigr)x\right)\left(x^\top\Bigl((W_{\mathbb{R}})^b\bigl(I_{\mathbb{R}}(W_{\mathbb{R}})^b\bigr)\Bigr)x\right)
&&\bigl(\because\ \text{[Value sandwiched between two powers] with}\ (a,b) \to (a,a),\ (b,b),\ C_{\mathbb{R}} = I_{\mathbb{R}}\ \text{applied simultaneously to both factors}\bigr)\\
&=\left(x^\top (W_{\mathbb{R}})^{a+a}x\right)\left(x^\top (W_{\mathbb{R}})^{b+b}x\right)
&&\bigl(\because\ \text{[Splitting of powers], the first one, applied simultaneously to both factors}\bigr)\\
&=\left(x^\top (W_{\mathbb{R}})^{2a}x\right)\left(x^\top (W_{\mathbb{R}})^{2b}x\right)
&&\bigl(\because\ \mathbb{Z}\ \text{:}\ a+a = 2a,\ b+b = 2b\bigr)\\
&=m_{2a}\,m_{2b}
&&\bigl(\because\ m_k := x^\top (W_{\mathbb{R}})^kx\ \text{applied simultaneously to both factors}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
      paragraph([
        "From [Inequality for ",
        math(String.raw`P = I_{\mathbb{R}}`),
        "] and [Inequality for ",
        math(String.raw`P = W_{\mathbb{R}}`),
        "], for every ",
        math(String.raw`k \in \mathbb{Z}_{\geq 1}`),
        ",",
      ]),
      displayMath(String.raw`m_k^{\,2} \leq m_{k-1}\,m_{k+1} \qquad (k \in \mathbb{Z}_{\geq 1})`),
      paragraph([
        "follows. Which inequality to use is decided by the parity of ",
        math(String.raw`k`),
        ", and in either case we take ",
        math(String.raw`a := \left\lfloor (k-1)/2 \right\rfloor`),
        " and ",
        math(String.raw`b := a+1`),
        ".",
      ]),
      paragraph([
        "In the case ",
        math(String.raw`k=2p+1`),
        " (odd, ",
        math(String.raw`p\in\mathbb{Z}_{\geq0}`),
        ") we take ",
        math(String.raw`(a,b)=(p,p+1)`),
        ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
m_k^{\,2}
&=\left(m_{a+b}\right)^2
&&(\because\ k=2p+1=a+b)\\
&\leq m_{2a}\,m_{2b}
&&(\because\ \text{[Inequality for }P = I_{\mathbb{R}}\text{]})\\
&=m_{2p}\,m_{2p+2}
&&(\because\ a=p,\ b=p+1)\\
&=m_{k-1}\,m_{k+1}
&&(\because\ k=2p+1)
\end{aligned}`),
      paragraph([
        "In the case ",
        math(String.raw`k=2p+2`),
        " (even, ",
        math(String.raw`p\in\mathbb{Z}_{\geq0}`),
        ") we also take ",
        math(String.raw`(a,b)=(p,p+1)`),
        ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
m_k^{\,2}
&=\left(m_{a+b+1}\right)^2
&&(\because\ k=2p+2=a+b+1)\\
&\leq m_{2a+1}\,m_{2b+1}
&&(\because\ \text{[Inequality for }P = W_{\mathbb{R}}\text{]})\\
&=m_{2p+1}\,m_{2p+3}
&&(\because\ a=p,\ b=p+1)\\
&=m_{k-1}\,m_{k+1}
&&(\because\ k=2p+2)
\end{aligned}`),
      paragraph(["(Checking the indices. In the odd case,"]),
      displayMath(String.raw`\begin{aligned}
a+b &= p+(p+1)
&&(\because\ a=p,\ b=p+1)\\
&= 2p+1
&&(\because\ \mathbb{Z}\text{: addition})\\
&= k
&&(\because\ k=2p+1)\\
2a &= 2p
&&(\because\ a=p)\\
&= k-1
&&(\because\ k=2p+1\ \text{, subtracting }1\text{ from both sides})\\
2b &= 2(p+1)
&&(\because\ b=p+1)\\
&= 2p+2
&&(\because\ \mathbb{Z}\text{: distributivity})\\
&= k+1
&&(\because\ k=2p+1\ \text{, adding }1\text{ to both sides})
\end{aligned}`),
      paragraph(["and in the even case,"]),
      displayMath(String.raw`\begin{aligned}
a+b+1 &= p+(p+1)+1
&&(\because\ a=p,\ b=p+1)\\
&= 2p+2
&&(\because\ \mathbb{Z}\text{: addition})\\
&= k
&&(\because\ k=2p+2)\\
2a+1 &= 2p+1
&&(\because\ a=p)\\
&= k-1
&&(\because\ k=2p+2\ \text{, subtracting }1\text{ from both sides})\\
2b+1 &= 2(p+1)+1
&&(\because\ b=p+1)\\
&= 2p+3
&&(\because\ \mathbb{Z}\text{: distributivity and addition})\\
&= k+1
&&(\because\ k=2p+2\ \text{, adding }1\text{ to both sides})
\end{aligned}`),
      paragraph([
        "hold. Also, since ",
        math(String.raw`k \geq 1`),
        ", in the odd case ",
        math(String.raw`p = (k-1)/2 \in \mathbb{Z}_{\geq 0}`),
        ", and in the even case ",
        math(String.raw`k \geq 2`),
        ", so ",
        math(String.raw`p = (k-2)/2 \in \mathbb{Z}_{\geq 0}`),
        "; in both cases ",
        math(String.raw`p = \left\lfloor (k-1)/2 \right\rfloor = a`),
        ". All exponents that appear lie in ",
        math(String.raw`\mathbb{Z}_{\geq 0}`),
        ", so every ",
        math(String.raw`m_j`),
        " is defined.)",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 【(W_ℝ)^a x は零でない】の x ≠ 0 を、def_rayleigh_sup の中の 6 行の鎖を散文で指す書き方から、主張 unit_norm_vector_is_nonzero（d → d、x → x）を引く形にした（値は不変）。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 【(W_ℝ)^a x は零でない】の √0 = 0 の根拠（definition_of_sqrt_r_positive の 0 ≥ 0, 0^2 = 0）を sqrt_of_real_zero_is_zero の参照にした（値は不変）。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 【(W_ℝ)^a x は零でない】の x ≠ 0 は「def_matrix_norm より ‖x‖ = √0 = 0」の 1 文で |0| = 0・0^2 = 0・和の計算をまとめて使っていたので、def_rayleigh_sup の同じ段（x = 0 と仮定して ‖x‖ = 0 に着く 6 行の鎖）を引く形にした（値は不変）。",
        "2026-09-05 の分割で、トレースの挟み込みから独立した主張として切り出した。式変形と根拠は分割前と同じである。",
        "2026-11-05: SageMath の検算（sagemath/check/moment_log_convexity/）を付けるにあたり、根拠の欠けを直した（主張の不等式は不変。主張文に m_k の読み方を足した）。(1) 旧い鎖は (W^bx)^⊤W(W^ax) と x^⊤W^{a+b+1}x の等号を「冪の指数法則と (W^b)^⊤ = W^b」としていたが、行列の積の転置の主張は本文に無い。【二つの冪で挟んだ値】x^⊤(W^b(BW^a))x = (W^bx)^⊤B(W^ax)（B = I, W）を def_real_bilinear_value・mat_mult・W^b の成分の対称性で示し、二つの不等式の鎖をこれで書いた。P = I の鎖はユークリッドノルムを経ずに (u^{(a)})^⊤Iu^{(a)} で閉じた。(2)「冪の指数法則」を matrix_power_exponent_law の行に、「W は実対称」を power_of_real_symmetric_complex_matrix_is_real_symmetric の【冪の実対称性】にした。(3) 正値性の「W が可逆なので W^ax ≠ 0」は、可逆から核の自明性を導く主張が本文に無い。W の正定値性から Wu ≠ 0（u ≠ 0）を示し、a の帰納法で W^ax ≠ 0 とした。m_{2a}・m_{2a+1} > 0 を【二つの冪で挟んだ値】の鎖にした。I と W が psd_cauchy_schwarz の前提（def_real_symmetric_matrix の対称と半正定値）を満たすことを鎖で示した。積の行列 W^b(BW^a) の成分が実数であることを product_of_real_entry_matrices_has_real_entries で示して def_real_bilinear_value で読んだ。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 主張と証明は W の冪の成分を「def_rayleigh_sup が W を読むのと同じく実数として読む」としてから def_real_bilinear_value（実数の行列を取る）に当てていた。主張を def_W_real の W_ℝ で m_k := x^⊤(W_ℝ)^kx と述べ直し、証明の冪をすべて (W_ℝ)^p、単位行列を I_ℝ（def_real_identity_matrix）にした。trace_power_upper_bound と同じく【冪の実数の行列】（real_matrix_of_real_entry_matrix_preserves_power。I_ℝ = ϱ(I) もここから出した）と【冪の対称性】（W^p の実対称性から ϱ を通す 6 行の鎖と単射性）を置き、【冪の分け方】は Mat(d,ℂ) の二つの鎖を ϱ で運ぶ 5 行の鎖（real_matrix_of_real_entry_matrix_preserves_product）にした。成分の積は def_real_matrix_product、(W_ℝ)^ax は def_real_matrix_vector_product で開いた（旧い版は mat_mult の成分の式で読んでいた）。u^(a+1) = W_ℝu^(a) は、(W_ℝ)^{a+1} = W_ℝ(W_ℝ)^a を ϱ で運ぶ 7 行の鎖と成分の 8 行の鎖にした（実数の行列とベクトルの積の結合則の主張が本文に無いため、mat_mult_associative の行を成分の計算に替えた）。W_ℝ の対称性・正定値性・半正定値性は W_real_is_symmetric・W_real_is_positive_definite・W_real_is_positive_semidefinite を引いた。主張の不等式は不変である。下流の trace_power_sandwich はまだこの主張を旧い形（m_k := x^⊤W^kx、w^⊤W^nw > 0）で引いており、主張と食い違っている（状態台帳の (r3b2e2)。trace_power_sandwich を W_ℝ で書き直す件）。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 行列の大きさ d := 2^{M_col} を def_power_of_integer の ℤ の冪 2_ℤ^{M_col} と書き、d ∈ ℤ_{≥1} を power_of_two_in_integers_is_at_least_one で示した（同じ記号 2^{M_col} を ℤ の元と ℝ の元に使い回さないため）。値と手順は変えていない。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 【I_ℝ と W_ℝ の正値性】の y^⊤I_ℝy の鎖と【(W_ℝ)^ax は零でない】の u^{(0)}_l の鎖で、単位行列の非対角成分の項を 0 を掛けると 0 を書かずに「(I_ℝ)_kl = 0 なので 0」で和から落としていた。準備に l ≠ k の項の 3 行の鎖（def_real_identity_matrix の (I_ℝ)_kl = 0 の代入、real_times_zero_is_zero（x → y_k）、real_zero_times_is_zero（x → y_l））と m ≠ l の項の 2 行の鎖（(I_ℝ)_lm = 0 の代入、real_zero_times_is_zero（x → x_m））を置き、主の鎖の落とす段を、各項へ 0 を当てる行と 0 + r = r・r + 0 = r を左から順に当てる行の 2 行に割った（y^⊤I_ℝy の鎖は 3 行から 4 行、u^{(0)}_l の鎖は 4 行から 5 行。式の両端と主張は不変）。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 【(W_ℝ)^ax は零でない】の背理法の鎖の最後の行は根拠「ℝ で r·0 = 0 と 0 の有限和」で、右から 0 を掛けると 0 と、0 だけの有限和は 0 の 2 つの事実を名前だけの 1 行で使っていた。鎖を Σ_k 0 で一度止め、各項を 0 にする行を real_times_zero_is_zero（x → u^{(a)}_k）、Σ_k 0 = 0 を finite_sum_of_constant_real_number（m → d、r → 0）と real_times_zero_is_zero（x → ι_{ℤ→ℝ}(d)）の 2 行にした（鎖の両端と主張は不変）。Lean の具体版 real_bilinear_value_eq_zero_of_mulVec_eq_zero の最後の段も同じ 3 段にした。",
      ],
    },
  },
  {
    id: "maxeig_008_claim_trace_power_sandwich",
    kind: "claim",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 10 },
    title: { tex: String.raw`c(M_{\mathrm{col}})^{n} \leq \sum_{k} ((W_{\mathbb{R}})^{n})_{kk} \leq 2^{M_{\mathrm{col}}} c(M_{\mathrm{col}})^{n}` },
    labels: ["trace_power_sandwich"],
    lean: ["Ising2D.trace_power_sandwich_physical"],
    statement: [
      paragraph([
        "We write ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " for short (the power of ",
        ref("def_power_of_integer"),
        "; an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        " by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        "), let ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " be the matrix of ",
        ref("def_W_real"),
        ", and let ",
        math(String.raw`c(M_{\mathrm{col}})`),
        " be the number of ",
        ref("def_rayleigh_sup"),
        ". For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ",",
      ]),
      displayMath(
        String.raw`c(M_{\mathrm{col}})^{n} \ \leq\ \sum_{k=1}^{d} \bigl((W_{\mathbb{R}})^{n}\bigr)_{kk}\ \leq\ 2^{M_{\mathrm{col}}}\,c(M_{\mathrm{col}})^{n}`,
      ),
      paragraph([
        "holds. ",
        math(String.raw`(W_{\mathbb{R}})^{n}`),
        " is the power of ",
        ref("def_exp"),
        " (1) with ",
        math(String.raw`K = \mathbb{R}`),
        ", the sum is the finite sum of ",
        ref("def_finite_sum_of_real_numbers"),
        ", and powers of elements of ",
        math(String.raw`\mathbb{R}`),
        " are the powers of ",
        ref("def_power_of_real_number"),
        ". The ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " on the right-hand side is shorthand for the power ",
        math(String.raw`2_{\mathbb{R}}^{\,M_{\mathrm{col}}} \in \mathbb{R}`),
        " of ",
        math(String.raw`2_{\mathbb{R}} := 1_{\mathbb{R}} +_{\mathbb{R}} 1_{\mathbb{R}}`),
        " in the sense of ",
        ref("def_power_of_real_number"),
        ", and is an element different from the element ",
        math(String.raw`d`),
        " of ",
        math(String.raw`\mathbb{Z}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`c := c(M_{\mathrm{col}}) \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`\mathcal{R} := \{x^\top W_{\mathbb{R}}x \mid x \in \mathbb{R}^d,\ \|x\| = 1\} \subseteq \mathbb{R}_{>0}`),
        " (both from ",
        ref("def_rayleigh_sup"),
        "), and ",
        math(String.raw`T := \sum_{k=1}^{d}\bigl((W_{\mathbb{R}})^{n}\bigr)_{kk} \in \mathbb{R}`),
        " for short. ",
        math(String.raw`W \in \mathrm{Mat}(d,\mathbb{C})`),
        " is the matrix of ",
        ref("def_symmetrized_transfer_matrix"),
        ", and by ",
        ref("def_W_real"),
        " we have ",
        math(String.raw`W \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " (the notation of ",
        ref("def_real_matrix_of_real_entry_matrix"),
        ") and ",
        math(String.raw`W_{\mathbb{R}} = \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(W)`),
        ". For ",
        math(String.raw`B \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " we write ",
        math(String.raw`B_{\mathbb{R}} := \varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(B)`),
        " (the shorthand from ",
        ref("def_real_matrix_of_real_entry_matrix"),
        "). ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ". We write ",
        math(String.raw`I := I_{\mathrm{Mat}(d,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        ") and ",
        math(String.raw`I_{\mathbb{R}} := I_{\mathrm{Mat}(d,\mathbb{R})}`),
        " (",
        ref("def_real_identity_matrix"),
        "). ",
        math(String.raw`W^p`),
        " is the power of ",
        ref("def_exp"),
        " (1) with ",
        math(String.raw`K = \mathbb{C}`),
        " and the product is that of ",
        ref("mat_mult"),
        "; ",
        math(String.raw`(W_{\mathbb{R}})^p`),
        " is the power of the same (1) with ",
        math(String.raw`K = \mathbb{R}`),
        " and the product is that of ",
        ref("def_real_matrix_product"),
        ". The upper estimate ",
        math(String.raw`T \leq 2^{M_{\mathrm{col}}}c^n`),
        " is ",
        ref("trace_power_upper_bound"),
        ", so below we prove the lower estimate ",
        math(String.raw`c^n \leq T`),
        ".",
      ]),
      paragraph([
        "[Real matrices of powers] By ",
        ref("real_matrix_of_real_entry_matrix_preserves_power"),
        " (",
        math(String.raw`n \to d,\ A \to W,\ q \to p`),
        "), for all ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        " we have ",
        math(String.raw`W^p \in \mathrm{Mat}^{\mathrm{re}}(d,d,\mathbb{C})`),
        " and",
      ]),
      displayMath(String.raw`(W^p)_{\mathbb{R}} = (W_{\mathbb{R}})^p`),
      paragraph([
        "This holds. In particular, ",
        ref("product_of_real_entry_matrices_has_real_entries"),
        " applies to ",
        math(String.raw`W^0 W`),
        " since both ",
        math(String.raw`W^0`),
        " (above) and ",
        math(String.raw`W`),
        " have real entries.",
      ]),
      displayMath(String.raw`\begin{aligned}
(W_{\mathbb{R}})^1
&=(W^1)_{\mathbb{R}}
&&\bigl(\because\ \text{[Real matrices of powers]}\ (p \to 1)\bigr)\\
&=(W^{0+1})_{\mathbb{R}}
&&\bigl(\because\ \mathbb{Z}\ \text{:}\ 1 = 0+1\bigr)\\
&=(W^0W)_{\mathbb{R}}
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^mA\ (K = \mathbb{C},\ m = 0)\bigr)\\
&=(IW)_{\mathbb{R}}
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\ (K = \mathbb{C})\bigr)\\
&=\varrho^{d,d}_{\mathbb{C}\to\mathbb{R}}(W)
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{:}\ IW = W\bigr)\\
&=W_{\mathbb{R}}
&&\bigl(\because\ \blkref{def_W_real}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
      paragraph([
        "[Symmetry of the entries of ",
        math(String.raw`(W_{\mathbb{R}})^n`),
        "] Since ",
        math(String.raw`W`),
        " is real symmetric (",
        ref("W_is_real_symmetric_positive_definite"),
        "), ",
        math(String.raw`W^n`),
        " is real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        ") (",
        ref("power_of_real_symmetric_complex_matrix_is_real_symmetric"),
        ", ",
        math(String.raw`n \to d,\ A \to W`),
        ", exponent ",
        math(String.raw`n`),
        "); in particular ",
        math(String.raw`(W^n)^\top = W^n`),
        " (the transpose is that of ",
        ref("def_matrix_transpose"),
        "). For all ",
        math(String.raw`k, l \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\bigl((W_{\mathbb{R}})^n\bigr)_{lk}\Bigr)_{\mathbb{C}}
&=\Bigl(\bigl((W^n)_{\mathbb{R}}\bigr)_{lk}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{[Real matrices of powers]:}\ (W^n)_{\mathbb{R}} = (W_{\mathbb{R}})^n\ (p \to n)\bigr)\\
&=(W^n)_{lk}
&&\bigl(\because\ \blkref{def_real_matrix_of_real_entry_matrix}\ (m, n \to d,\ B \to W^n)\bigr)\\
&=\bigl((W^n)^\top\bigr)_{kl}
&&\bigl(\because\ \blkref{def_matrix_transpose}\bigr)\\
&=(W^n)_{kl}
&&\bigl(\because\ (W^n)^\top = W^n\bigr)\\
&=\Bigl(\bigl((W^n)_{\mathbb{R}}\bigr)_{kl}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_real_matrix_of_real_entry_matrix}\ (m, n \to d,\ B \to W^n)\bigr)\\
&=\Bigl(\bigl((W_{\mathbb{R}})^n\bigr)_{kl}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{[Real matrices of powers]:}\ (W^n)_{\mathbb{R}} = (W_{\mathbb{R}})^n\ (p \to n)\bigr)
\end{aligned}`),
      paragraph([
        "holds, so by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to ((W_{\mathbb{R}})^n)_{lk},\ b \to ((W_{\mathbb{R}})^n)_{kl}`),
        ") we have ",
        math(String.raw`((W_{\mathbb{R}})^n)_{lk} = ((W_{\mathbb{R}})^n)_{kl}`),
        ".",
      ]),
      paragraph([
        "[Positive semidefiniteness of ",
        math(String.raw`(W_{\mathbb{R}})^n`),
        "] We show ",
        math(String.raw`z^\top (W_{\mathbb{R}})^nz \geq 0`),
        " for ",
        math(String.raw`z \in \mathbb{R}^d`),
        ". If ",
        math(String.raw`z = 0`),
        " (",
        math(String.raw`z_i = 0`),
        " for all ",
        math(String.raw`i`),
        "), then",
      ]),
      displayMath(String.raw`\begin{aligned}
z^\top (W_{\mathbb{R}})^nz
&= \sum_{i=1}^{d}\sum_{j=1}^{d} \bigl(z_i\,((W_{\mathbb{R}})^n)_{ij}\bigr)\,z_j
  &&\bigl(\because\ \blkref{def_real_bilinear_value}\ (n \to d,\ P \to (W_{\mathbb{R}})^n,\ x \to z,\ y \to z)\bigr)\\
&= \sum_{i=1}^{d}\sum_{j=1}^{d} \bigl(0\cdot((W_{\mathbb{R}})^n)_{ij}\bigr)\cdot 0
  &&\bigl(\because\ z_i = 0,\ z_j = 0\ \text{substituted into each term}\bigr)\\
&= \sum_{i=1}^{d}\sum_{j=1}^{d} 0\cdot 0
  &&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to ((W_{\mathbb{R}})^n)_{ij})\ \text{applied to each term}\bigr)\\
&= \sum_{i=1}^{d}\sum_{j=1}^{d} 0
  &&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\ \text{applied to each term}\bigr)\\
&= 0
  &&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{: the sum added from the left, and}\ \mathbb{R}\ \text{:}\ 0 + 0 = 0\bigr)
\end{aligned}`),
      paragraph([
        "holds. If ",
        math(String.raw`z \neq 0`),
        ", there is ",
        math(String.raw`j_0`),
        " with ",
        math(String.raw`z_{j_0} \neq 0`),
        ". For ",
        math(String.raw`j \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
|z_j|^2
&=|z_j|\,|z_j|
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to |z_j|)\bigr)\\
&\geq 0
&&\bigl(\because\ \blkref{def_real_absolute_value}\ (q \to z_j)\ \text{:}\ |q| \geq 0\ \text{, and in the order of }\mathbb{R}\ \text{a product of nonnegative numbers is nonnegative}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Since ",
        math(String.raw`z_{j_0} \neq 0`),
        ", in the order of ",
        math(String.raw`\mathbb{R}`),
        " either ",
        math(String.raw`z_{j_0} > 0`),
        " or ",
        math(String.raw`z_{j_0} < 0`),
        "; in the former case ",
        math(String.raw`z_{j_0} \geq 0`),
        ", so ",
        math(String.raw`|z_{j_0}| = z_{j_0} > 0`),
        ", and in the latter case ",
        math(String.raw`|z_{j_0}| = -z_{j_0} > 0`),
        " (",
        ref("def_real_absolute_value"),
        " (",
        math(String.raw`q \to z_{j_0}`),
        ")); hence ",
        math(String.raw`|z_{j_0}| > 0`),
        ". Therefore",
      ]),
      displayMath(String.raw`\begin{aligned}
\|z\|^2
&=\sum_{j=1}^{d}|z_j|^2
&&\bigl(\because\ \blkref{def_matrix_norm}\ \text{and}\ \blkref{definition_of_sqrt_r_positive}\ \text{:}\ \bigl(\sqrt{b}\bigr)^2 = b\bigr)\\
&\geq |z_{j_0}|^2
&&\bigl(\because\ \blkref{finite_sum_of_nonnegative_reals_is_at_least_each_term}\ (a_j \to |z_j|^2,\ k \to j_0)\ \text{. Each term is nonnegative by the above}\ |z_j|^2 \geq 0\bigr)\\
&=|z_{j_0}|\,|z_{j_0}|
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to |z_{j_0}|)\bigr)\\
&>0
&&\bigl(\because\ \text{the above}\ |z_{j_0}| > 0\ \text{and }\mathbb{R}\ \text{as an ordered field: a product of positive reals is positive (}\blkref{real_product_of_positives_is_positive}\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Assuming ",
        math(String.raw`\|z\| = 0`),
        ", we get",
      ]),
      displayMath(String.raw`\begin{aligned}
\|z\|^2
&=0^2
&&\bigl(\because\ \|z\| = 0\ \text{substituted}\bigr)\\
&=0\cdot 0
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to 0)\bigr)\\
&=0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\bigr)
\end{aligned}`),
      paragraph([
        ", which contradicts the above ",
        math(String.raw`\|z\|^2 > 0`),
        ". Hence ",
        math(String.raw`\|z\| \neq 0`),
        ", and together with ",
        math(String.raw`\|z\| \geq 0`),
        " (",
        ref("def_matrix_norm"),
        ") we get ",
        math(String.raw`\|z\| > 0`),
        " (in the order of ",
        math(String.raw`\mathbb{R}`),
        ", ",
        math(String.raw`x \geq 0`),
        " and ",
        math(String.raw`x \neq 0`),
        " imply ",
        math(String.raw`x > 0`),
        "; ",
        math(String.raw`x \to \|z\|`),
        "). Define ",
        math(String.raw`w \in \mathbb{R}^d`),
        " by ",
        math(String.raw`w_i := \|z\|^{-1}z_i`),
        "; then for ",
        math(String.raw`i \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
z_i
&=1\,z_i
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{}\bigr)\\
&=\bigl(\|z\|\,\|z\|^{-1}\bigr)z_i
&&\bigl(\because\ \|z\| \neq 0\ \text{, so}\ \|z\|\,\|z\|^{-1} = 1\bigr)\\
&=\|z\|\bigl(\|z\|^{-1}z_i\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication}\bigr)\\
&=\|z\|\,w_i
&&\bigl(\because\ w_i := \|z\|^{-1}z_i\bigr)
\end{aligned}`),
      paragraph(["holds, and"]),
      displayMath(String.raw`\begin{aligned}
\|w\|
&=\sqrt{\sum_{i=1}^{d}|w_i|^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{def_matrix_norm}\bigr)\\
&=\sqrt{\sum_{i=1}^{d}\bigl|\|z\|^{-1}z_i\bigr|^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ w_i := \|z\|^{-1}z_i\ \text{substituted simultaneously into each term}\bigr)\\
&=\sqrt{\sum_{i=1}^{d}\bigl(\|z\|^{-1}z_i\bigr)^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{square_of_real_absolute_value}\ (q \to \|z\|^{-1}z_i)\ \text{:}\ |q|^2 = q^2\ \text{applied simultaneously to each term}\bigr)\\
&=\sqrt{\sum_{i=1}^{d}\bigl(\|z\|^{-1}z_i\bigr)\bigl(\|z\|^{-1}z_i\bigr)}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to \|z\|^{-1}z_i)\ \text{applied simultaneously to each term}\bigr)\\
&=\sqrt{\sum_{i=1}^{d}\bigl(\|z\|^{-1}\|z\|^{-1}\bigr)(z_iz_i)}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of multiplication applied simultaneously to each term}\bigr)\\
&=\sqrt{\sum_{i=1}^{d}\bigl(\|z\|^{-1}\bigr)^2z_i^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to \|z\|^{-1},\ z_i)\ \text{from right to left, applied simultaneously to each term}\bigr)\\
&=\sqrt{\bigl(\|z\|^{-1}\bigr)^2\sum_{i=1}^{d}z_i^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (c \to (\|z\|^{-1})^2)\bigr)\\
&=\sqrt{\bigl(\|z\|^{-1}\bigr)^2\sum_{i=1}^{d}|z_i|^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{square_of_real_absolute_value}\ \text{:}\ |q|^2 = q^2\ \text{applied simultaneously to each term}\bigr)\\
&=\sqrt{\bigl(\|z\|^{-1}\bigr)^2\|z\|^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \text{the above}\ \|z\|^2 = \sum_{j}|z_j|^2\bigr)\\
&=\sqrt{\bigl(\|z\|^{-1}\|z\|^{-1}\bigr)\bigl(\|z\|\,\|z\|\bigr)}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to \|z\|^{-1},\ \|z\|)\bigr)\\
&=\sqrt{\bigl(\|z\|^{-1}\|z\|\bigr)\bigl(\|z\|^{-1}\|z\|\bigr)}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of multiplication}\bigr)\\
&=\sqrt{\bigl(\|z\|^{-1}\|z\|\bigr)^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to \|z\|^{-1}\|z\|)\ \text{from right to left}\bigr)\\
&=\sqrt{1^2}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \|z\| \neq 0\ \text{, so}\ \|z\|^{-1}\|z\| = 1\bigr)\\
&=\sqrt{1}^{\,(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{power_of_real_one_is_one}\ (m \to 2)\bigr)\\
&=1
&&\bigl(\because\ \blkref{sqrt_of_real_one_is_one}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Applying the positivity in ",
        ref("moment_log_convexity"),
        " with the unit vector ",
        math(String.raw`x \to w`),
        " and ",
        math(String.raw`k \to n`),
        " gives ",
        math(String.raw`w^\top (W_{\mathbb{R}})^nw > 0`),
        ". Therefore",
      ]),
      displayMath(String.raw`\begin{aligned}
z^\top (W_{\mathbb{R}})^nz
&=\sum_{i=1}^{d}\sum_{j=1}^{d}z_i\,((W_{\mathbb{R}})^n)_{ij}\,z_j
&&\bigl(\because\ \blkref{def_real_bilinear_value}\bigr)\\
&=\sum_{i=1}^{d}\sum_{j=1}^{d}\bigl(\|z\|\,w_i\bigr)((W_{\mathbb{R}})^n)_{ij}\bigl(\|z\|\,w_j\bigr)
&&\bigl(\because\ z_i = \|z\|\,w_i\ \text{applied simultaneously to each term}\bigr)\\
&=\sum_{i=1}^{d}\sum_{j=1}^{d}\bigl(\|z\|\,\|z\|\bigr)\bigl(w_i\,((W_{\mathbb{R}})^n)_{ij}\,w_j\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of multiplication applied simultaneously to each term}\bigr)\\
&=\sum_{i=1}^{d}\sum_{j=1}^{d}\|z\|^2\bigl(w_i\,((W_{\mathbb{R}})^n)_{ij}\,w_j\bigr)
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to \|z\|)\ \text{from right to left, applied simultaneously to each term}\bigr)\\
&=\sum_{i=1}^{d}\|z\|^2\sum_{j=1}^{d}w_i\,((W_{\mathbb{R}})^n)_{ij}\,w_j
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (c \to \|z\|^2,\ x_j \to w_i\,((W_{\mathbb{R}})^n)_{ij}\,w_j)\ \text{applied simultaneously to the inner sum for each}\ i\ \text{}\bigr)\\
&=\|z\|^2\sum_{i=1}^{d}\sum_{j=1}^{d}w_i\,((W_{\mathbb{R}})^n)_{ij}\,w_j
&&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (c \to \|z\|^2,\ x_i \to \sum_{j=1}^{d}w_i\,((W_{\mathbb{R}})^n)_{ij}\,w_j)\ \text{applied to the outer sum}\bigr)\\
&=\|z\|^2\,\bigl(w^\top (W_{\mathbb{R}})^nw\bigr)
&&\bigl(\because\ \blkref{def_real_bilinear_value}\bigr)\\
&>0
&&\bigl(\because\ \text{the above}\ \|z\|^2 > 0\ \text{and}\ w^\top (W_{\mathbb{R}})^nw > 0\ \text{and }\mathbb{R}\ \text{as an ordered field: a product of positive reals is positive (}\blkref{real_product_of_positives_is_positive}\text{)}\bigr)
\end{aligned}`),
      paragraph([
        "holds. In either case ",
        math(String.raw`z^\top (W_{\mathbb{R}})^nz \geq 0`),
        ".",
      ]),
      paragraph([
        "[Estimate of the entries of ",
        math(String.raw`(W_{\mathbb{R}})^n`),
        "] For ",
        math(String.raw`x \in \mathbb{R}^d`),
        " and ",
        math(String.raw`k, l \in \{1,\dots,d\}`),
        ", define ",
        math(String.raw`v \in \mathbb{R}^d`),
        " by ",
        math(String.raw`v_i := x_l\,(e_k)_i - x_k\,(e_l)_i`),
        ". Here, for ",
        math(String.raw`q \in \{1,\dots,d\}`),
        ", ",
        math(String.raw`e_q \in \mathbb{R}^d`),
        " is the tuple of real numbers defined by ",
        math(String.raw`(e_q)_i := 1`),
        " if ",
        math(String.raw`i = q`),
        " and ",
        math(String.raw`(e_q)_i := 0`),
        " if ",
        math(String.raw`i \neq q`),
        ". Let ",
        math(String.raw`g, h \in \{1,\dots,d\}`),
        ". For ",
        math(String.raw`i \in \{1,\dots,d\}`),
        " with ",
        math(String.raw`i \neq g`),
        " and ",
        math(String.raw`j \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((e_g)_i\,((W_{\mathbb{R}})^n)_{ij}\bigr)\,(e_h)_j
&=\bigl(0\cdot((W_{\mathbb{R}})^n)_{ij}\bigr)\cdot(e_h)_j
&&\bigl(\because\ i \neq g\ \text{, so}\ (e_g)_i = 0\bigr)\\
&=0\cdot(e_h)_j
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to ((W_{\mathbb{R}})^n)_{ij})\bigr)\\
&=0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to (e_h)_j)\bigr)
\end{aligned}`),
      paragraph([
        "holds, and for ",
        math(String.raw`i \in \{1,\dots,d\}`),
        " with ",
        math(String.raw`i \neq g`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{d}(e_g)_i\,\bigl((W_{\mathbb{R}})^n\bigr)_{ij}\,(e_h)_j
&=\sum_{j=1}^{d}0
&&\bigl(\because\ \text{the above}\ \bigl((e_g)_i\,((W_{\mathbb{R}})^n)_{ij}\bigr)(e_h)_j = 0\ \text{applied to each term}\bigr)\\
&=0
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{: the sum added from the left, and}\ \mathbb{R}\ \text{:}\ 0 + 0 = 0\bigr)
\end{aligned}`),
      paragraph([
        "holds. For ",
        math(String.raw`j \in \{1,\dots,d\}`),
        " with ",
        math(String.raw`j \neq h`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((W_{\mathbb{R}})^n\bigr)_{gj}\,(e_h)_j
&=\bigl((W_{\mathbb{R}})^n\bigr)_{gj}\cdot 0
&&\bigl(\because\ j \neq h\ \text{, so}\ (e_h)_j = 0\bigr)\\
&=0
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to ((W_{\mathbb{R}})^n)_{gj})\bigr)
\end{aligned}`),
      paragraph(["holds. Hence"]),
      displayMath(String.raw`\begin{aligned}
\sum_{i=1}^{d}\sum_{j=1}^{d}(e_g)_i\,\bigl((W_{\mathbb{R}})^n\bigr)_{ij}\,(e_h)_j
&=0 + \cdots + 0 + \sum_{j=1}^{d}(e_g)_g\,\bigl((W_{\mathbb{R}})^n\bigr)_{gj}\,(e_h)_j + 0 + \cdots + 0
&&\bigl(\because\ \text{the above fact that for}\ i \neq g\ \text{the inner sum is}\ 0\ \text{, applied to each term other than term}\ g\ \text{. The sum is that of}\ \blkref{def_finite_sum_of_real_numbers}\ \text{, added from the left. Before the term}\ i = g\ \text{the summand}\ 0\ \text{appears}\ g-1\ \text{times, and after it}\ d-g\ \text{times (when there are }0\ \text{such terms, none is written)}\bigr)\\
&=\sum_{j=1}^{d}(e_g)_g\,\bigl((W_{\mathbb{R}})^n\bigr)_{gj}\,(e_h)_j
&&\bigl(\because\ \mathbb{R}\ \text{:}\ 0 + r = r\ \text{and}\ r + 0 = r\ (r \in \mathbb{R})\ \text{applied from the left}\bigr)\\
&=\sum_{j=1}^{d}\bigl((W_{\mathbb{R}})^n\bigr)_{gj}\,(e_h)_j
&&\bigl(\because\ (e_g)_g = 1\bigr)\\
&=0 + \cdots + 0 + \bigl((W_{\mathbb{R}})^n\bigr)_{gh}\,(e_h)_h + 0 + \cdots + 0
&&\bigl(\because\ \text{the above}\ j \neq h\ \text{case}\ \bigl((W_{\mathbb{R}})^n\bigr)_{gj}(e_h)_j = 0\ \text{applied to each term other than}\ h\ \text{. Before it the summand}\ 0\ \text{appears}\ h-1\ \text{times, and after it}\ d-h\ \text{times}\bigr)\\
&=\bigl((W_{\mathbb{R}})^n\bigr)_{gh}\,(e_h)_h
&&\bigl(\because\ \mathbb{R}\ \text{:}\ 0 + r = r\ \text{and}\ r + 0 = r\ (r \in \mathbb{R})\ \text{applied from the left}\bigr)\\
&=\bigl((W_{\mathbb{R}})^n\bigr)_{gh}
&&\bigl(\because\ (e_h)_h = 1\bigr)
\end{aligned}`),
      paragraph(["holds."]),
      displayMath(String.raw`\begin{aligned}
0
&\leq v^\top (W_{\mathbb{R}})^nv
&&\bigl(\because\ \text{[Positive semidefiniteness of }(W_{\mathbb{R}})^n\text{]}\ (z \to v)\bigr)\\
&=\sum_{i=1}^{d}\sum_{j=1}^{d}v_i\,((W_{\mathbb{R}})^n)_{ij}\,v_j
&&\bigl(\because\ \blkref{def_real_bilinear_value}\bigr)\\
&=\sum_{i=1}^{d}\sum_{j=1}^{d}\bigl(x_l(e_k)_i - x_k(e_l)_i\bigr)((W_{\mathbb{R}})^n)_{ij}\bigl(x_l(e_k)_j - x_k(e_l)_j\bigr)
&&\bigl(\because\ v\ \text{: definition}\bigr)\\
&=(x_lx_l)\sum_{i=1}^{d}\sum_{j=1}^{d}(e_k)_i((W_{\mathbb{R}})^n)_{ij}(e_k)_j
 - x_lx_k\sum_{i=1}^{d}\sum_{j=1}^{d}(e_k)_i((W_{\mathbb{R}})^n)_{ij}(e_l)_j\\
&\qquad - x_kx_l\sum_{i=1}^{d}\sum_{j=1}^{d}(e_l)_i((W_{\mathbb{R}})^n)_{ij}(e_k)_j
 + (x_kx_k)\sum_{i=1}^{d}\sum_{j=1}^{d}(e_l)_i((W_{\mathbb{R}})^n)_{ij}(e_l)_j
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity, and commutativity and associativity of multiplication; }\blkref{finite_sum_of_real_scalar_multiples}\ \text{, }\blkref{finite_sum_of_real_differences}\ \text{, and }\blkref{finite_sum_of_real_sums}\ \text{applied to the inner and outer sums}\bigr)\\
&=x_l^2\sum_{i=1}^{d}\sum_{j=1}^{d}(e_k)_i((W_{\mathbb{R}})^n)_{ij}(e_k)_j
 - x_lx_k\sum_{i=1}^{d}\sum_{j=1}^{d}(e_k)_i((W_{\mathbb{R}})^n)_{ij}(e_l)_j\\
&\qquad - x_kx_l\sum_{i=1}^{d}\sum_{j=1}^{d}(e_l)_i((W_{\mathbb{R}})^n)_{ij}(e_k)_j
 + x_k^2\sum_{i=1}^{d}\sum_{j=1}^{d}(e_l)_i((W_{\mathbb{R}})^n)_{ij}(e_l)_j
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to x_l,\ x_k)\ \text{from right to left}\bigr)\\
&=x_l^2\,((W_{\mathbb{R}})^n)_{kk} - x_lx_k\,((W_{\mathbb{R}})^n)_{kl} - x_kx_l\,((W_{\mathbb{R}})^n)_{lk} + x_k^2\,((W_{\mathbb{R}})^n)_{ll}
&&\bigl(\because\ \text{the above}\ \sum_{i=1}^{d}\sum_{j=1}^{d}(e_g)_i\,((W_{\mathbb{R}})^n)_{ij}\,(e_h)_j = ((W_{\mathbb{R}})^n)_{gh}\ \text{applied simultaneously to the four double sums with}\ (g, h) \to (k, k),\ (k, l),\ (l, k),\ (l, l)\ \text{}\bigr)\\
&=x_l^2\,((W_{\mathbb{R}})^n)_{kk} - x_lx_k\,((W_{\mathbb{R}})^n)_{kl} - x_kx_l\,((W_{\mathbb{R}})^n)_{kl} + x_k^2\,((W_{\mathbb{R}})^n)_{ll}
&&\bigl(\because\ \text{[Symmetry of the entries of }(W_{\mathbb{R}})^n\text{]:}\ ((W_{\mathbb{R}})^n)_{lk} = ((W_{\mathbb{R}})^n)_{kl}\bigr)\\
&=x_l^2\,((W_{\mathbb{R}})^n)_{kk} - 2\,x_k\,((W_{\mathbb{R}})^n)_{kl}\,x_l + x_k^2\,((W_{\mathbb{R}})^n)_{ll}
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication and adding like terms}\bigr)
\end{aligned}`),
      paragraph(["holds, and moving a term to the other side,"]),
      displayMath(String.raw`2\,x_k\,((W_{\mathbb{R}})^n)_{kl}\,x_l \ \leq\ x_l^2\,((W_{\mathbb{R}})^n)_{kk} + x_k^2\,((W_{\mathbb{R}})^n)_{ll}`),
      paragraph(["holds."]),
      paragraph([
        "[Estimate at a unit vector] Let ",
        math(String.raw`x \in \mathbb{R}^d`),
        " with ",
        math(String.raw`\|x\| = 1`),
        ", and for ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " set ",
        math(String.raw`m_k := x^\top (W_{\mathbb{R}})^kx`),
        " as in ",
        ref("moment_log_convexity"),
        ". By ",
        ref("moment_log_convexity"),
        ", ",
        math(String.raw`m_k > 0`),
        " for all ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " and ",
        math(String.raw`m_k^{\,2} \leq m_{k-1}m_{k+1}`),
        " for all ",
        math(String.raw`k \in \mathbb{Z}_{\geq 1}`),
        ". First,",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{k=1}^{d}x_k^2
&=\sum_{k=1}^{d}|x_k|^2
&&\bigl(\because\ x_k \in \mathbb{R}\ \text{, so by}\ \blkref{square_of_real_absolute_value}\ \text{,}\ |q|^2 = q^2\ (q \to x_k)\bigr)\\
&=\|x\|^2
&&\bigl(\because\ \blkref{def_matrix_norm}\ \text{and}\ \blkref{definition_of_sqrt_r_positive}\ \text{:}\ \bigl(\sqrt{b}\bigr)^2 = b\bigr)\\
&=1^2
&&\bigl(\because\ \|x\| = 1\bigr)\\
&=1
&&\bigl(\because\ \blkref{power_of_real_one_is_one}\ (m \to 2)\bigr)
\end{aligned}`),
      paragraph([
        "holds. For ",
        math(String.raw`k \in \{1,\dots,d\}`),
        " and ",
        math(String.raw`l \in \{1,\dots,d\}`),
        " with ",
        math(String.raw`l \neq k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(x_k\,(I_{\mathbb{R}})_{kl}\bigr)\,x_l
&=(x_k\cdot 0)\cdot x_l
&&\bigl(\because\ l \neq k\ \text{, so by}\ \blkref{def_real_identity_matrix}\ \text{,}\ (I_{\mathbb{R}})_{kl} = 0\bigr)\\
&=0\cdot x_l
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to x_k)\bigr)\\
&=0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to x_l)\bigr)
\end{aligned}`),
      paragraph(["holds, and"]),
      displayMath(String.raw`\begin{aligned}
m_0
&=x^\top (W_{\mathbb{R}})^0x
&&\bigl(\because\ m_0 := x^\top (W_{\mathbb{R}})^0x\bigr)\\
&=x^\top I_{\mathbb{R}}x
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\ (K = \mathbb{R}\text{, }I = I_{\mathbb{R}}\ \text{is}\ \blkref{def_real_identity_matrix})\bigr)\\
&=\sum_{k=1}^{d}\sum_{l=1}^{d}x_k\,(I_{\mathbb{R}})_{kl}\,x_l
&&\bigl(\because\ \blkref{def_real_bilinear_value}\bigr)\\
&=\sum_{k=1}^{d}\bigl(0 + \cdots + 0 + x_k\,(I_{\mathbb{R}})_{kk}\,x_k + 0 + \cdots + 0\bigr)
&&\bigl(\because\ \text{the above}\ l \neq k\ \text{case}\ \bigl(x_k(I_{\mathbb{R}})_{kl}\bigr)x_l = 0\ \text{applied, for each}\ k\ \text{, to each term with}\ l \neq k\ \text{of the inner sum. The sum is that of}\ \blkref{def_finite_sum_of_real_numbers}\ \text{, added from the left. Before the term}\ l = k\ \text{the summand}\ 0\ \text{appears}\ k-1\ \text{times, and after it}\ d-k\ \text{times (when there are }0\ \text{such terms, none is written)}\bigr)\\
&=\sum_{k=1}^{d}x_k\,(I_{\mathbb{R}})_{kk}\,x_k
&&\bigl(\because\ \mathbb{R}\ \text{:}\ 0 + r = r\ \text{and}\ r + 0 = r\ (r \in \mathbb{R})\ \text{applied from the left, for each}\ k\ \text{simultaneously}\bigr)\\
&=\sum_{k=1}^{d}x_kx_k
&&\bigl(\because\ (I_{\mathbb{R}})_{kk} = 1\ \text{(}\blkref{def_real_identity_matrix}\text{)}\bigr)\\
&=\sum_{k=1}^{d}x_k^2
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to x_k)\ \text{from right to left, applied simultaneously to each term}\bigr)\\
&=1
&&\bigl(\because\ \text{the computation above}\bigr)
\end{aligned}`),
      paragraph(["holds, and"]),
      displayMath(String.raw`\begin{aligned}
m_1
&=x^\top (W_{\mathbb{R}})^1x
&&\bigl(\because\ m_1 := x^\top (W_{\mathbb{R}})^1x\bigr)\\
&=x^\top W_{\mathbb{R}}x
&&\bigl(\because\ \text{[Real matrices of powers]:}\ (W_{\mathbb{R}})^1 = W_{\mathbb{R}}\bigr)
\end{aligned}`),
      paragraph([
        "holds. Next, we show ",
        math(String.raw`m_k \geq m_1m_{k-1}`),
        " for ",
        math(String.raw`k \in \mathbb{Z}_{\geq 1}`),
        " by induction on ",
        math(String.raw`k`),
        ". For ",
        math(String.raw`k = 1`),
        " we have ",
        math(String.raw`m_1 = m_1\cdot 1 = m_1m_0`),
        " (",
        math(String.raw`m_0 = 1`),
        "). If ",
        math(String.raw`m_k \geq m_1m_{k-1}`),
        " for ",
        math(String.raw`k \geq 1`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\frac{m_k}{m_{k-1}}
&\geq\frac{m_1m_{k-1}}{m_{k-1}}
&&\bigl(\because\ \text{the induction hypothesis, and division by the positive}\ m_{k-1}\ \text{preserves the order}\bigr)\\
&=m_1
&&\bigl(\because\ m_{k-1} > 0\ \text{: cancellation}\bigr)
\end{aligned}`),
      paragraph(["holds, and"]),
      displayMath(String.raw`\begin{aligned}
m_{k+1}
&=\frac{m_{k-1}m_{k+1}}{m_{k-1}}
&&\bigl(\because\ m_{k-1} > 0\ \text{: cancellation}\bigr)\\
&\geq\frac{m_k^{\,2}}{m_{k-1}}
&&\bigl(\because\ \blkref{moment_log_convexity}\ \text{:}\ m_k^{\,2} \leq m_{k-1}m_{k+1}\ \text{, and division by the positive}\ m_{k-1}\ \text{preserves the order}\bigr)\\
&=\frac{m_km_k}{m_{k-1}}
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to m_k)\bigr)\\
&=m_k\,\frac{m_k}{m_{k-1}}
&&\bigl(\because\ \text{associativity of multiplication}\bigr)\\
&\geq m_k\,m_1
&&\bigl(\because\ \text{the above}\ \tfrac{m_k}{m_{k-1}} \geq m_1\ \text{, and multiplying by the positive}\ m_k\ \text{preserves the order}\bigr)\\
&=m_1m_{(k+1)-1}
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication, and in}\ \mathbb{Z}\ \text{,}\ k = (k+1)-1\bigr)
\end{aligned}`),
      paragraph([
        "holds. Furthermore, we show ",
        math(String.raw`m_p \geq m_1^{\,p}`),
        " for ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        " by induction on ",
        math(String.raw`p`),
        ". For ",
        math(String.raw`p = 0`),
        " we have ",
        math(String.raw`m_0 = 1 = m_1^{\,0}`),
        " (",
        math(String.raw`m_1^{\,0} = 1`),
        " by ",
        ref("def_power_of_real_number"),
        "). If ",
        math(String.raw`m_p \geq m_1^{\,p}`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
m_{p+1}
&\geq m_1m_{(p+1)-1}
&&\bigl(\because\ \text{the above}\ m_k \geq m_1m_{k-1}\ (k \to p+1)\bigr)\\
&=m_1m_p
&&\bigl(\because\ \mathbb{Z}\ \text{:}\ (p+1)-1 = p\bigr)\\
&\geq m_1m_1^{\,p}
&&\bigl(\because\ \text{the induction hypothesis, and multiplying by the positive}\ m_1\ \text{preserves the order}\bigr)\\
&=m_1^{\,p+1}
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication, and by}\ \blkref{def_power_of_real_number}\ \text{,}\ m_1^{\,p+1} = m_1^{\,p}m_1\bigr)
\end{aligned}`),
      paragraph([
        "holds. Finally, applying [Estimate of the entries of ",
        math(String.raw`(W_{\mathbb{R}})^n`),
        "] to all ",
        math(String.raw`k, l`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
m_n
&=\sum_{k=1}^{d}\sum_{l=1}^{d}x_k\,((W_{\mathbb{R}})^n)_{kl}\,x_l
&&\bigl(\because\ m_n := x^\top (W_{\mathbb{R}})^nx\ \text{and}\ \blkref{def_real_bilinear_value}\bigr)\\
&=2^{-1}\sum_{k=1}^{d}\sum_{l=1}^{d}2\,x_k\,((W_{\mathbb{R}})^n)_{kl}\,x_l
&&\bigl(\because\ 2^{-1}\cdot 2 = 1\ \text{and}\ \blkref{finite_sum_of_real_scalar_multiples}\ (c \to 2^{-1})\ \text{applied to the inner and outer sums}\bigr)\\
&\leq 2^{-1}\sum_{k=1}^{d}\sum_{l=1}^{d}\bigl(x_l^2\,((W_{\mathbb{R}})^n)_{kk} + x_k^2\,((W_{\mathbb{R}})^n)_{ll}\bigr)
&&\bigl(\because\ \text{[Estimate of the entries of }(W_{\mathbb{R}})^n\text{] applied to every}\ k, l \in \{1,\dots,d\}\ \text{pair}\ (k,l)\ \text{; apply }\blkref{finite_sum_of_real_numbers_is_monotone}\ \text{to the inner and outer sums, while multiplication by}\ 2^{-1} > 0\ \text{preserves the order}\bigr)\\
&=2^{-1}\Bigl(\sum_{k=1}^{d}\sum_{l=1}^{d}x_l^2\,((W_{\mathbb{R}})^n)_{kk} + \sum_{k=1}^{d}\sum_{l=1}^{d}x_k^2\,((W_{\mathbb{R}})^n)_{ll}\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_real_sums}\ \text{applied to the inner and outer sums}\bigr)\\
&=2^{-1}\Bigl(\sum_{k=1}^{d}((W_{\mathbb{R}})^n)_{kk}\sum_{l=1}^{d}x_l^2 + \sum_{k=1}^{d}x_k^2\sum_{l=1}^{d}((W_{\mathbb{R}})^n)_{ll}\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication, and }\blkref{finite_sum_of_real_scalar_multiples}\ \text{applied to the inner sums}\bigr)\\
&=2^{-1}\Bigl(\Bigl(\sum_{k=1}^{d}((W_{\mathbb{R}})^n)_{kk}\Bigr)\Bigl(\sum_{l=1}^{d}x_l^2\Bigr) + \Bigl(\sum_{k=1}^{d}x_k^2\Bigr)\Bigl(\sum_{l=1}^{d}((W_{\mathbb{R}})^n)_{ll}\Bigr)\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication, and }\blkref{finite_sum_of_real_scalar_multiples}\ \text{applied to the outer sums}\bigr)\\
&=2^{-1}\bigl(T\cdot 1 + 1\cdot T\bigr)
&&\bigl(\because\ T := \textstyle\sum_{k}((W_{\mathbb{R}})^n)_{kk}\ \text{and the above}\ \textstyle\sum_{k}x_k^2 = 1\bigr)\\
&=T
&&\bigl(\because\ \mathbb{R}\ \text{: the arithmetic operations}\bigr)
\end{aligned}`),
      paragraph(["holds. Putting these together, for the unit vector ", math(String.raw`x`), ","]),
      displayMath(String.raw`\begin{aligned}
\bigl(x^\top W_{\mathbb{R}}x\bigr)^n
&=m_1^{\,n}
&&\bigl(\because\ \text{the above}\ m_1 = x^\top W_{\mathbb{R}}x\bigr)\\
&\leq m_n
&&\bigl(\because\ \text{the above}\ m_p \geq m_1^{\,p}\ (p \to n)\bigr)\\
&\leq T
&&\bigl(\because\ \text{the computation above}\bigr)
\end{aligned}`),
      paragraph(["holds."]),
      paragraph([
        "[Comparison of powers of positive real numbers] Let ",
        math(String.raw`r, s \in \mathbb{R}_{>0}`),
        " with ",
        math(String.raw`r < s`),
        ". We show (a) ",
        math(String.raw`0 < r^p < s^p`),
        " and (b) ",
        math(String.raw`s^p - r^p \leq p\,s^{p-1}(s - r)`),
        " for ",
        math(String.raw`p \in \mathbb{Z}_{\geq 1}`),
        " by induction on ",
        math(String.raw`p`),
        ". For ",
        math(String.raw`p = 1`),
        ", we have ",
        math(String.raw`r^1 = r^0r = r`),
        " and ",
        math(String.raw`s^1 = s`),
        " (",
        ref("def_power_of_real_number"),
        "), so (a) is ",
        math(String.raw`0 < r < s`),
        " and (b) is ",
        math(String.raw`s - r = 1\cdot s^0(s - r)`),
        " (",
        math(String.raw`s^0 = 1`),
        " by ",
        ref("def_power_of_real_number"),
        ", and the coefficient 1 is by ",
        ref("inclusion_zz_to_rr_of_one"),
        "). If (a) and (b) hold for ",
        math(String.raw`p`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
r^{p+1}
&=r^pr
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ r^{p+1} = r^pr\bigr)\\
&<s^pr
&&\bigl(\because\ \text{(a):}\ r^p < s^p\ \text{and}\ r > 0\bigr)\\
&<s^ps
&&\bigl(\because\ r < s\ \text{and, by (a),}\ s^p > r^p > 0\bigr)\\
&=s^{p+1}
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ s^{p+1} = s^ps\bigr)
\end{aligned}`),
      paragraph([
        "and ",
        math(String.raw`r^{p+1} = r^pr > 0`),
        " (",
        ref("def_power_of_real_number"),
        ", ",
        math(String.raw`r^p > 0`),
        ", ",
        math(String.raw`r > 0`),
        ", ",
        ref("real_product_of_positives_is_positive"),
        "), so (a) holds for ",
        math(String.raw`p+1`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
s^{p+1} - r^{p+1}
&=s\bigl(s^p - r^p\bigr) + r^p(s - r)
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ s^{p+1} = s^ps,\ r^{p+1} = r^pr\ \text{and}\ \mathbb{R}\ \text{: distributivity and commutativity of multiplication (}-sr^p + r^ps = 0\text{)}\bigr)\\
&\leq s\bigl(p\,s^{p-1}(s - r)\bigr) + r^p(s - r)
&&\bigl(\because\ \text{(b) and}\ s > 0\bigr)\\
&\leq s\bigl(p\,s^{p-1}(s - r)\bigr) + s^p(s - r)
&&\bigl(\because\ \text{(a):}\ r^p < s^p\ \text{and}\ s - r > 0\bigr)\\
&=p\,s^p(s - r) + s^p(s - r)
&&\bigl(\because\ s\,s^{p-1} = s^{p-1}s = s^p\ \text{(commutativity of multiplication; by }\blkref{def_power_of_real_number}\ \text{,}\ s^{(p-1)+1} = s^{p-1}s\ \text{; in }\mathbb{Z}\ \text{,}\ (p-1)+1 = p\text{) and associativity of multiplication}\bigr)\\
&=(p+1)\,s^{(p+1)-1}(s - r)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity, and in}\ \mathbb{Z}\ \text{,}\ p = (p+1)-1\bigr)
\end{aligned}`),
      paragraph(["holds, so (b) holds for ", math(String.raw`p+1`), "."]),
      paragraph([
        "[Passing to the supremum] Applying [Estimate at a unit vector] to ",
        math(String.raw`e_1`),
        " with ",
        math(String.raw`\|e_1\| = 1`),
        " (",
        ref("def_rayleigh_sup"),
        ") gives ",
        math(String.raw`T \geq m_n > 0`),
        " (",
        math(String.raw`m_n`),
        " is the one for ",
        math(String.raw`x = e_1`),
        "). We prove ",
        math(String.raw`c^n \leq T`),
        " by contradiction. Assume ",
        math(String.raw`c^n > T`),
        ", and set ",
        math(String.raw`\delta := (c^n - T)\,(n\,c^{n-1})^{-1}`),
        " and ",
        math(String.raw`r := c - \delta`),
        " (since ",
        math(String.raw`c^{n-1} > 0`),
        " (if ",
        math(String.raw`n = 1`),
        ", then ",
        math(String.raw`c^0 = 1 > 0`),
        " (",
        ref("def_power_of_real_number"),
        ", ",
        ref("real_zero_less_than_one"),
        "); if ",
        math(String.raw`n \geq 2`),
        ", apply [Comparison of powers of positive real numbers] (a) with ",
        math(String.raw`r \to c,\ s \to c+1,\ p \to n-1`),
        "), we have ",
        math(String.raw`n\,c^{n-1} > 0`),
        " (",
        ref("real_product_of_positives_is_positive"),
        ")",
        ", ",
        "by ",
        ref("real_inverse_of_positive_is_positive"),
        " (",
        math(String.raw`a \to n\,c^{n-1}`),
        ") we have ",
        math(String.raw`(n\,c^{n-1})^{-1} > 0`),
        ", ",
        math(String.raw`\delta \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`r \in \mathbb{R}`),
        ", and ",
        math(String.raw`r < c`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta
&=(c^n - T)\,(n\,c^{n-1})^{-1}
&&\bigl(\because\ \delta\ \text{: definition}\bigr)\\
&<c^n\,(n\,c^{n-1})^{-1}
&&\bigl(\because\ T > 0\ \text{, and multiplying by the positive}\ (n\,c^{n-1})^{-1}\ \text{preserves the order}\bigr)\\
&=c^{n-1}c\,(n\,c^{n-1})^{-1}
&&\bigl(\because\ \blkref{def_power_of_real_number}\ \text{:}\ c^{(n-1)+1} = c^{n-1}c\ \text{and}\ \mathbb{Z}\ \text{:}\ n = (n-1)+1\bigr)\\
&=c^{n-1}c\,\bigl(n^{-1}(c^{n-1})^{-1}\bigr)
&&\bigl(\because\ n \neq 0,\ c^{n-1} \neq 0\ \text{, so}\ (n\,c^{n-1})^{-1} = n^{-1}(c^{n-1})^{-1}\text{; }\blkref{real_product_of_inverses_is_inverse_of_product}\bigr)\\
&=c\,n^{-1}\bigl(c^{n-1}(c^{n-1})^{-1}\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of multiplication}\bigr)\\
&=c\,n^{-1}
&&\bigl(\because\ c^{n-1}(c^{n-1})^{-1} = 1\bigr)\\
&\leq c
&&\bigl(\because\ n \geq 1\ \text{, so}\ 0 < n^{-1} \leq 1\ \text{and}\ c > 0\text{; }\blkref{inclusion_zz_to_rr_of_positive_is_at_least_one}\bigr)
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`r = c - \delta > 0`),
        ". Since ",
        math(String.raw`r < c = \sup\mathcal{R}`),
        " and the supremum is the least upper bound, ",
        math(String.raw`r`),
        " is not an upper bound of ",
        math(String.raw`\mathcal{R}`),
        ". That is, there is ",
        math(String.raw`x \in \mathbb{R}^d`),
        " with ",
        math(String.raw`\|x\| = 1`),
        " and ",
        math(String.raw`t := x^\top W_{\mathbb{R}}x > r`),
        ", and ",
        math(String.raw`t \in \mathcal{R} \subseteq \mathbb{R}_{>0}`),
        ". For this ",
        math(String.raw`x`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
T
&\geq t^n
&&\bigl(\because\ \text{[Estimate at a unit vector]:}\ \bigl(x^\top W_{\mathbb{R}}x\bigr)^n \leq T\bigr)\\
&>r^n
&&\bigl(\because\ \text{[Comparison of powers of positive real numbers] (a)}\ (r \to r,\ s \to t,\ p \to n)\bigr)\\
&\geq c^n - n\,c^{n-1}(c - r)
&&\bigl(\because\ \text{[Comparison of powers of positive real numbers] (b)}\ (r \to r,\ s \to c,\ p \to n)\ \text{, moving a term to the other side}\bigr)\\
&=c^n - n\,c^{n-1}\delta
&&\bigl(\because\ r := c - \delta\ \text{, so}\ c - r = \delta\bigr)\\
&=c^n - (c^n - T)
&&\bigl(\because\ \delta\ \text{: definition, and}\ n\,c^{n-1}\,(n\,c^{n-1})^{-1} = 1\bigr)\\
&=T
&&\bigl(\because\ \mathbb{R}\ \text{: addition}\bigr)
\end{aligned}`),
      paragraph([
        "follows, and ",
        math(String.raw`T > T`),
        " is a contradiction. Hence ",
        math(String.raw`c^n \leq T`),
        ". Combining this with the upper estimate ",
        math(String.raw`T \leq 2^{M_{\mathrm{col}}}c^n`),
        " of ",
        ref("trace_power_upper_bound"),
        ", we obtain the claim.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 【(W_ℝ)^n の半正定値性】の ‖w‖ の鎖の最後の行 √1 = 1 を sqrt_of_real_one_is_one の参照にした（値は不変）。",
        "この証明はスペクトル定理（実対称行列の対角化可能性）を使っていない。c(M) は上限として定義され、上からの評価は rayleigh_bounds_operator_norm、下からの評価はモーメント列の対数凸性による。対角化可能性は正しいが本文にまだ無く、挟み撃ちには不要である。",
        "2026-08-14 の式変形統一で、Step 2 の対数凸性を任意の k へ移す奇数・偶数の場合分けを、それぞれ四段の一続きの不等式鎖へ開き、各行末に根拠を置いた。内容は変えていない。",
        "2026-08-14 の式変形統一で、Step 3 冒頭の比の単調性（三段）と望遠鏡積からの下からの評価（四段）を、それぞれ一続きの根拠付きの鎖へ開いた。内容は変えていない。",
        "2026-08-14 の式変形統一で、半正定値行列の二次形式をトレースで上から評価する計算を、成分表示・二つの Cauchy--Schwarz・有限和の分配則を行末根拠にした八段の一続きの鎖へ開いた。内容は変えていない。",
        "2026-08-14 の式変形統一で、トレース評価の A = W^n への適用（三段）と、単位ベクトル上の上限を取って c^n ≤ tr(W^n) を得る圧縮（三段）を、それぞれ行末根拠付きの鎖へ開いた。内容は変えていない。",
        "2026-08-14 の式変形統一で、モーメントの対数凸性に使う P = W 版の Cauchy--Schwarz の一行圧縮を、定義・冪の指数法則・実対称性・不等式・定義への復帰の五段へ開いた。内容は変えていない。",
        "2026-11-05: SageMath の検算（sagemath/check/trace_power_sandwich/）を付けるにあたり、根拠の欠けを直した（主張は不変）。(1) 「…」で書いた望遠鏡積と「単調非減少を j−1 回適用」を、m_k ≥ m_1m_{k−1}（k の帰納法）と m_p ≥ m_1^p（p の帰納法）の鎖にし、m_0 = 1・m_1 = x^⊤Wx を def_exp (1)・def_real_bilinear_value・def_matrix_norm の鎖で示した。m_k は moment_log_convexity の置き方で読むと書いた。(2) 半正定値行列の二次形式をトレースで抑える八段の鎖は、実数の絶対値・有限和の三角不等式・平方根の積の法則という本文にラベルの無い道具と psd_cauchy_schwarz の二回の適用を使っていた。W^n の半正定値性を v_i := x_l(e_k)_i − x_k(e_l)_i に当てた 2x_k(W^n)_{kl}x_l ≤ x_l^2(W^n)_{kk} + x_k^2(W^n)_{ll} を足し合わせる鎖に替え、絶対値と平方根を使わない形にした。旧い鎖は誤りではないが、より初等的に書けるのでこちらを採った（README の新しい道具を導入するときの判断基準）。(3) 「W^n は正定値」の散文を、z = 0 と z ≠ 0 に分け、z ≠ 0 では w := ‖z‖^{-1}z が単位ベクトルであることを示して moment_log_convexity の正値性を当てる鎖にした。(4) 「t ↦ t^n は単調増加なので上限と可換」は t^n の連続性を暗に使っていた。正の実数の冪の比較 0 < r^p < s^p・s^p − r^p ≤ p s^{p−1}(s − r)（p の帰納法）を示し、c^n > tr(W^n) を仮定して δ := (c^n − T)(nc^{n−1})^{−1}、r := c − δ が R の上界でないことから矛盾を導く背理法にした。極限・連続性を使わず、上限の性質は最小の上界であることだけを使う。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 旧い主張 c^n ≤ tr(W^n) ≤ 2^{M_col}c^n は ℂ の元 tr(W^n) に順序を使っており、証明は W^n の成分を「def_rayleigh_sup が W を読むのと同じく実数として読む」としてから def_real_bilinear_value（実数の行列を取る）に当てていた。上流の trace_power_upper_bound・moment_log_convexity は既に def_W_real の W_ℝ で述べ直されており、この証明は旧い形（tr(W^n) ≤ …、m_k := x^⊤W^kx）で引いて食い違っていた。主張を T := Σ_k ((W_ℝ)^n)_kk について c^n ≤ T ≤ 2^{M_col}c^n と述べ直し（tr(W^n) = (T)_ℂ は trace_of_W_power_via_W_real が述べる）、証明の冪をすべて (W_ℝ)^n にした。【冪の実数の行列】（real_matrix_of_real_entry_matrix_preserves_power）を置き、(W_ℝ)^1 = W_ℝ を ϱ で運ぶ 5 行の鎖（実数の行列の左単位の主張が本文に無いため、Mat(d,ℂ) の identity_matrix_is_left_unit_of_mat_mult を ϱ の中で使う）にした。成分の対称性は W^n の実対称性から ϱ を通す 6 行の鎖と inclusion_rr_to_cc_is_injective にした。m_0 = 1 は I_ℝ（def_real_identity_matrix）で読んだ。上からの評価は trace_power_upper_bound をそのまま引く。値は変えていない。下流の partition_function_sandwich はまだ Z = tr(W^{N_row}) に旧い形で当てている（状態台帳の (r3b2e3)。partition_function_sandwich を W_ℝ で書き直す件で、trace_of_W_power_via_W_real を引く）。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 正の実数の冪を名前だけの根拠「冪の定義」で引いていた 7 行と、実数の冪の定義を根拠なしに使っていた箇所（m_1^0 = 1、r^1 = r^0r = r と s^1 = s、s^0 = 1、r^{p+1} = r^pr、c^0 = 1、m_k^2 = m_km_k、|z_{j_0}|^2 > 0、0^2 = 0、(st)^2 = s^2t^2、(‖z‖^{-1})^2‖z‖^2 = (‖z‖^{-1}‖z‖)^2、1^2 = 1 の 2 か所、‖z‖‖z‖ = ‖z‖^2）を def_power_of_real_number の参照にし、各行で定義を当てた等式を書き添えた。主張の段落が t^0 := 1, t^{p+1} := t^pt と冪を定義し直していたのを def_power_of_real_number の参照にした。|t|^2 = t^2 の 3 か所を square_of_real_absolute_value の参照にした。s^{p+1} − r^{p+1} の行の根拠に乗法の交換則を足した。値と手順は変えていない。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 【(W_ℝ)^n の半正定値性】の z ≠ 0 の段で、|z_{j_0}|^2 > 0 の行が |z_{j_0}| > 0・square_of_real_number_is_product・正の数の積は正の 3 つを 1 行で使っていたので、|z_{j_0}|^2 = |z_{j_0}||z_{j_0}| の行と > 0 の行に割り、|z_{j_0}| > 0 を def_real_absolute_value の場合分けで示した。finite_sum_of_nonnegative_reals_is_at_least_each_term が要る各項の非負性 |z_j|^2 ≥ 0 に根拠が無かったので、square_of_real_number_is_product と def_real_absolute_value の |q| ≥ 0 の 2 行の鎖を置いた。z^⊤(W_ℝ)^nz の鎖の 3 行目（交換則・結合則・square_of_real_number_is_product・finite_sum_of_real_scalar_multiples を 1 行で使っていた）を 4 行に割り（5 行 → 8 行）、最後の行の w^⊤(W_ℝ)^nw > 0 を鎖の前に出した。z_i = ‖z‖w_i を 4 行の鎖にし（‖z‖‖z‖^{-1} = 1・結合則・単位元に根拠が無かった）、‖w‖ の鎖の 2 行目（代入と square_of_real_absolute_value）を 2 行に割った（14 行 → 15 行）。値と主張は変えていない。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 行列の大きさ d := 2^{M_col} を def_power_of_integer の ℤ の冪 2_ℤ^{M_col} と書き、d ∈ ℤ_{≥1} を power_of_two_in_integers_is_at_least_one で示した（同じ記号 2^{M_col} を ℤ の元と ℝ の元に使い回さないため）。主張の右辺の 2^{M_col} は 2_ℝ := 1_ℝ + 1_ℝ の def_power_of_real_number の冪 2_ℝ^{M_col} の略記で、ℤ の元 d とは別の元であることを主張の文に書いた（trace_power_upper_bound と同じ書き方）。値と手順は変えていない。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 上からの評価の鎖の根拠の文「d^2 個の項へ同時に適用」の d^2 は、d ∈ ℤ なので def_power_of_integer の冪としか読めないが、項の数は論証に使わないので数を書かず、「k, l ∈ {1,…,d} の組 (k,l) ごとの項へ同時に適用」とした。値と手順は変えていない。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 二乗と積の行き来を def_power_of_real_number の冪をその場で開く書き方（x^2 = (x^0x)x = xx、t^2 = tt）から square_of_real_number_is_product を引く行に替え、1^2 = 1 を power_of_real_one_is_one（m → 2）から引いた。1 行に複数の事実をまとめていた行を割った: ‖w‖ の鎖の (‖z‖^{-1}z_i)^2 の行を積へ開く・並べ替える・冪へ戻すの 3 行に、(‖z‖^{-1})^2‖z‖^2 の行を同じく 3 行に、√1 の行を ‖z‖^{-1}‖z‖ = 1 の行と 1^2 = 1 の行に（9 行 → 14 行）、Σx_k^2 の鎖の最後の行を ‖x‖ = 1 の行と 1^2 = 1 の行に（3 行 → 4 行）、m_{k+1} の鎖の m_k^2/m_{k-1} = m_k(m_k/m_{k-1}) を square_of_real_number_is_product の行と結合則の行に（5 行 → 6 行）、【(W_ℝ)^n の成分の評価】の展開の行を、x_lx_l・x_kx_k の積で展開する行と square_of_real_number_is_product で冪へ戻す行に（7 行 → 8 行）。‖z‖ = 0 の場合の ‖z‖^2 = 0^2 = 0 を 0^2 = 0·0 = 0 にし、√1 = 1 の行の 1^2 = 1 を power_of_real_one_is_one から引いた。値と主張は変えていない。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 【(W_ℝ)^n の半正定値性】の z ≠ 0 の段で、‖z‖ ≠ 0 の背理（‖z‖ = 0 なら ‖z‖^2 = 0^2 = 0·0 = 0 を文の中の鎖と括弧 1 つの根拠で書いていた）を、‖z‖ = 0 の代入・square_of_real_number_is_product（r → 0）・ℝ で 0·x = 0（x → 0）の 3 行の鎖に開き、‖z‖^2 > 0 との矛盾と ‖z‖ ≥ 0 から ‖z‖ > 0（ℝ の順序で x ≥ 0 かつ x ≠ 0 なら x > 0 の根拠を添えた）を続く文に置いた。値と主張は変えていない。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 【(W_ℝ)^n の半正定値性】の z ≠ 0 の段の ‖z‖ ≠ 0 の背理の鎖の最後の行 0·0 = 0 の根拠が名前だけの「ℝ で 0·x = 0（ℝ は体）の x → 0」だった（0 を掛けると 0 になることは体の公理に含まれない）ので、real_zero_times_is_zero（x → 0）の参照に替えた（式は不変）。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 【(W_ℝ)^n の半正定値性】の z = 0 の段は地の文「def_real_bilinear_value の和の各項が 0·((W_ℝ)^n)_ij·0 = 0 なので」で、左から 0・右から 0 の 2 つの事実を根拠なしに束ねていた。W_real_is_positive_semidefinite の u = 0 の鎖と同じ 5 行の鎖（def_real_bilinear_value、z_i = z_j = 0 の代入、real_zero_times_is_zero（x → ((W_ℝ)^n)_ij）、同（x → 0）、0 の有限和）に開いた（式の両端と主張は不変）。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 【単位ベクトルでの評価】の m_0 の鎖で、l ≠ k の項を 0 を掛けると 0 を書かずに「(I_ℝ)_kl = 0 なので 0」で和から落としていた。準備に l ≠ k の項の 3 行の鎖（def_real_identity_matrix の (I_ℝ)_kl = 0 の代入、real_times_zero_is_zero（x → x_k）、real_zero_times_is_zero（x → x_l））を置き、主の鎖の落とす段を、各 k の内側の和の各項へ 0 を当てる行と 0 + r = r・r + 0 = r を左から順に当てる行の 2 行に割った（m_0 の鎖は 7 行から 8 行。式の両端と主張は不変）。",
        "2026-11-15（Lean の通しの証明のゴールラインの確認）: 【(W_ℝ)^n の成分の評価】で、4 つの二重和 Σ_iΣ_j(e_k)_i((W_ℝ)^n)_ij(e_k)_j ほかを「(e_q)_i は i = q でだけ 1 でほかは 0 なので、各二重和で 0 でない項は一つだけ」の 1 行で値へ落としていた。準備に、g, h ∈ {1,…,d} についての Σ_iΣ_j(e_g)_i((W_ℝ)^n)_ij(e_h)_j = ((W_ℝ)^n)_gh の鎖（i ≠ g の項の 3 行（(e_g)_i = 0 の代入、real_zero_times_is_zero を 2 回）、i ≠ g の内側の和が 0 の 2 行、j ≠ h の項の 2 行（(e_h)_j = 0 の代入、real_times_zero_is_zero）、主の 6 行。trace_power_upper_bound の【対角成分の表示】と同じ書き方）を置き、主の鎖の行の根拠を、この準備を (g, h) → (k, k), (k, l), (l, k), (l, l) の 4 つの二重和へ同時に適用する形にした（式の両端と主張は不変）。",
      ],
    },
  },
  {
    id: "maxeig_009_claim_partition_function_sandwich",
    kind: "claim",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 11 },
    title: { text: "Sandwich bounds for the partition function" },
    labels: ["partition_function_sandwich"],
    lean: ["Ising2D.partition_function_sandwich_physical", "Ising2D.partition_function_eq_sum_diag_W_real_pow"],
    statement: [
      paragraph([
        "Fix ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", and the number of columns ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and the number of rows ",
        math(String.raw`N_{\mathrm{row}} \in \mathbb{Z}_{\geq 1}`),
        " of ",
        ref("def_lattice_size"),
        ". The ",
        math(String.raw`Z(K_1,K_2) \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_partition_function_2d_ising"),
        " (the one with ",
        math(String.raw`M_{\mathrm{col}}`),
        " columns and ",
        math(String.raw`N_{\mathrm{row}}`),
        " rows) and the ",
        math(String.raw`c(M_{\mathrm{col}}) \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_rayleigh_sup"),
        " satisfy",
      ]),
      displayMath(
        String.raw`c(M_{\mathrm{col}})^{N_{\mathrm{row}}} \ \leq\ Z(K_1,K_2)\ \leq\ 2^{M_{\mathrm{col}}}\,c(M_{\mathrm{col}})^{N_{\mathrm{row}}}`,
      ),
      paragraph([
        "All three quantities are elements of ",
        math(String.raw`\mathbb{R}`),
        ", and the inequalities are in the order of ",
        math(String.raw`\mathbb{R}`),
        ". The power ",
        math(String.raw`c(M_{\mathrm{col}})^{N_{\mathrm{row}}}`),
        " is the power of ",
        ref("def_power_of_real_number"),
        ". ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is shorthand for the power ",
        math(String.raw`2_{\mathbb{R}}^{\,M_{\mathrm{col}}} \in \mathbb{R}`),
        " of ",
        math(String.raw`2_{\mathbb{R}} := 1_{\mathbb{R}} +_{\mathbb{R}} 1_{\mathbb{R}}`),
        " in the sense of ",
        ref("def_power_of_real_number"),
        ", and is an element different from the element ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " of ",
        math(String.raw`\mathbb{Z}`),
        " given by ",
        ref("def_power_of_integer"),
        " (the ",
        math(String.raw`d`),
        " of the proof).",
      ]),
    ],
    proof: [
      paragraph([
        "Let ",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " (the power of ",
        ref("def_power_of_integer"),
        "; an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        " by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ")",
        ", let ",
        math(String.raw`W \in \mathrm{Mat}(d,\mathbb{C})`),
        " be the matrix of ",
        ref("def_symmetrized_transfer_matrix"),
        ", let ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        " be the matrix of ",
        ref("def_W_real"),
        ", and write ",
        math(String.raw`c := c(M_{\mathrm{col}}) \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`T := \sum_{k=1}^{d}\bigl((W_{\mathbb{R}})^{N_{\mathrm{row}}}\bigr)_{kk} \in \mathbb{R}`),
        " (",
        math(String.raw`(W_{\mathbb{R}})^{N_{\mathrm{row}}}`),
        " is the power of ",
        ref("def_exp"),
        " (1) with ",
        math(String.raw`K = \mathbb{R}`),
        ", and the sum is the finite sum of ",
        ref("def_finite_sum_of_real_numbers"),
        ") for short. ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
      paragraph(["Preparation (", math(String.raw`Z(K_1,K_2) = T`), ")."]),
      displayMath(String.raw`\begin{aligned}
\bigl(Z(K_1,K_2)\bigr)_{\mathbb{C}}
&=\mathrm{tr}\!\left(W^{N_{\mathrm{row}}}\right)
  &&\bigl(\because\ \blkref{Z_equals_trace_of_W}\ \text{, the “in particular” part}\bigr)\\
&=T_{\mathbb{C}}
  &&\bigl(\because\ \blkref{trace_of_W_power_via_W_real}\ (q \to N_{\mathrm{row}})\bigr)
\end{aligned}`),
      paragraph([
        "holds, so by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to Z(K_1,K_2),\ b \to T`),
        ") we have ",
        math(String.raw`Z(K_1,K_2) = T`),
        ". Using this,",
      ]),
      displayMath(String.raw`\begin{aligned}
Z(K_1,K_2)
&=T
  &&\bigl(\because\ \text{Preparation}\bigr)\\
&\geq c^{N_{\mathrm{row}}}
  &&\bigl(\because\ \blkref{trace_power_sandwich}\ (n \to N_{\mathrm{row}})\ \text{, the left inequality}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Z(K_1,K_2)
&=T
  &&\bigl(\because\ \text{Preparation}\bigr)\\
&\leq 2^{M_{\mathrm{col}}}\,c^{N_{\mathrm{row}}}
  &&\bigl(\because\ \blkref{trace_power_sandwich}\ (n \to N_{\mathrm{row}})\ \text{, the right inequality}\bigr)
\end{aligned}`),
      paragraph(["hold."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-05 の式変形統一で、一文にまとめていた二段の適用を、下からの評価と上からの評価の二つの鎖へ開いた。内容と根拠は変えていない。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。参照を新しいラベル（<partition_function_via_transfer_matrix>・<def_transfer_matrix>・<config_numbering_equals_kronecker_numbering>・<def_row_configurations>）へ付け替え、Z(J,J') を Z(K_1,K_2) にし、読み替えの断り書きを除いた。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 旧い証明は Z(K_1,K_2) = tr(W^{N_row}) と書き、trace_power_sandwich の旧い主張 c^n ≤ tr(W^n) ≤ 2^{M_col}c^n（ℂ の元に順序を使っていた）を当てていた。trace_power_sandwich は T := Σ_k ((W_ℝ)^n)_kk ∈ ℝ について述べ直されたので、(Z(K_1,K_2))_ℂ = tr(W^{N_row}) = T_ℂ（Z_equals_trace_of_W の「とくに」と trace_of_W_power_via_W_real）と inclusion_rr_to_cc_is_injective で Z(K_1,K_2) = T を示し、T に新しい主張を当てる形にした。主張に Z(K_1,K_2)・c(M_col) の帰属と、不等号が ℝ の順序であることを書いた。値は変えていない。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 主張の段落が冪を「trace_power_sandwich がその場で定める t^0 := 1, t^{p+1} := t^pt と同じもの」と書いていたが、trace_power_sandwich は冪を定め直さず def_power_of_real_number を引く形に改められたので、この括弧を除いた。冪の帰属を ℝ_{>0} と書いていたが、def_power_of_real_number が与えるのは ℝ の元であることだけで、正であることはこのブロックで使わないので ℝ にした。値と手順は変えていない。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 行列の大きさ d := 2^{M_col} を def_power_of_integer の ℤ の冪 2_ℤ^{M_col} と書き、d ∈ ℤ_{≥1} を power_of_two_in_integers_is_at_least_one で示した（同じ記号 2^{M_col} を ℤ の元と ℝ の元に使い回さないため）。主張の 2^{M_col} ∈ ℝ が 2_ℝ^{M_col} の略記で、証明に出る ℤ の元 d とは別の元であることを主張の文に書いた。上からの評価の鎖の 2^{M_col}c^{N_row} は trace_power_sandwich の右の不等式の右辺そのもので、d を ℝ の元として使う行は無いので、inclusion_zz_to_rr_of_power_of_two を通す行は要らない。値と手順は変えていない。",
        "2026-12-11: 主張の冒頭の「partition_function_via_transfer_matrix と同じ設定のもと」をやめ、設定（K_1, K_2 ∈ ℝ_{>0}、def_lattice_size の列数 M_col ∈ ℤ_{≥1} と行数 N_row ∈ ℤ_{≥1}）を直接書いた。主張の値と証明は変えていない。",
      ],
    },
  },
  {
    id: "freeenergy_003_claim_limit_in_N_row",
    kind: "claim",
    origin: { path: "structured-latex/content/012_free_energy.ts", ordinal: 5 },
    title: { tex: String.raw`N_{\mathrm{row}} \to \infty \text{: the limit}` },
    labels: ["limit_of_log_Z_in_N_row"],
    lean: ["Ising2D.onsager_limit_in_N_row_physical"],
    statement: [
      paragraph([
        "Fix ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For the ",
        math(String.raw`c(M_{\mathrm{col}}) \in \mathbb{R}_{>0}`),
        " of ",
        ref("partition_function_sandwich"),
        " and the ",
        math(String.raw`Z(K_1,K_2) \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_partition_function_2d_ising"),
        " with ",
        math(String.raw`N_{\mathrm{row}} \in \mathbb{Z}_{\geq 1}`),
        " rows, the limit of the sequence of real numbers obtained by varying ",
        math(String.raw`N_{\mathrm{row}}`),
      ]),
      displayMath(
        String.raw`\lim_{N_{\mathrm{row}} \to \infty}
\frac{1}{M_{\mathrm{col}}\,N_{\mathrm{row}}}\log Z(K_1,K_2)
= \frac{1}{M_{\mathrm{col}}}\log c(M_{\mathrm{col}})`,
      ),
      paragraph([
        "exists. That is, the limit in the number of rows ",
        math(String.raw`N_{\mathrm{row}}`),
        " is determined by ",
        math(String.raw`c(M_{\mathrm{col}})`),
        " alone. ",
        math(String.raw`\log`),
        " is the real logarithm of ",
        ref("def_real_logarithm_positive"),
        ", and its values live in ",
        math(String.raw`\mathbb{R}`),
        " (escape to ",
        math(String.raw`\mathbb{R}`),
        " via the real logarithm and the limit). The ",
        math(String.raw`M_{\mathrm{col}}\,N_{\mathrm{row}}`),
        " in the denominator on the left-hand side is shorthand for ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}}) \in \mathbb{R}`),
        ", obtained by applying ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " of ",
        ref("inclusion_zz_to_rr"),
        ", and the ",
        math(String.raw`M_{\mathrm{col}}`),
        " on the right-hand side is shorthand for ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}}) \in \mathbb{R}`),
        " (in the proof we write them out in full).",
      ]),
    ],
    proof: [
      paragraph([
        "For ",
        math(String.raw`N_{\mathrm{row}} \in \mathbb{Z}_{\geq 1}`),
        " we write ",
        math(String.raw`Z := Z(K_1,K_2)`),
        " (the one with ",
        math(String.raw`N_{\mathrm{row}}`),
        " rows) and ",
        math(String.raw`c := c(M_{\mathrm{col}})`),
        " for short. By ",
        ref("def_partition_function_2d_ising"),
        " we have ",
        math(String.raw`Z \in \mathbb{R}_{>0}`),
        ", and by ",
        ref("def_rayleigh_sup"),
        " we have ",
        math(String.raw`c \in \mathbb{R}_{>0}`),
        ". Below we write ",
        math(String.raw`2_{\mathbb{R}} := 1_{\mathbb{R}} +_{\mathbb{R}} 1_{\mathbb{R}}`),
        " as ",
        math(String.raw`2`),
        ", and its power ",
        math(String.raw`2_{\mathbb{R}}^{\,M_{\mathrm{col}}} \in \mathbb{R}`),
        " of ",
        ref("def_power_of_real_number"),
        " as ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " (an element different from the element ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " of ",
        math(String.raw`\mathbb{Z}`),
        " given by ",
        ref("def_power_of_integer"),
        ", and the same element as the ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " on the right-hand side of ",
        ref("partition_function_sandwich"),
        "). The powers ",
        math(String.raw`c^{N_{\mathrm{row}}}`),
        " and ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " are the powers of ",
        ref("def_power_of_real_number"),
        ", and citing ",
        ref("real_log_of_power"),
        " with ",
        math(String.raw`a=c,\ n=N_{\mathrm{row}}`),
        " and with ",
        math(String.raw`a=2,\ n=M_{\mathrm{col}}`),
        " (", ref("real_zero_less_than_two"), ")",
        " shows that they live in ",
        math(String.raw`\mathbb{R}_{>0}`),
        ". Citing ",
        ref("real_log_of_product"),
        " with ",
        math(String.raw`a=2^{M_{\mathrm{col}}},\ b=c^{N_{\mathrm{row}}}`),
        " gives ",
        math(String.raw`2^{M_{\mathrm{col}}}c^{N_{\mathrm{row}}} \in \mathbb{R}_{>0}`),
        ". Hence ",
        math(String.raw`\log`),
        " of ",
        math(String.raw`c^{N_{\mathrm{row}}}`),
        ", ",
        math(String.raw`Z`),
        ", and ",
        math(String.raw`2^{M_{\mathrm{col}}}c^{N_{\mathrm{row}}}`),
        " is defined. Citing ",
        ref("inclusion_zz_to_rr_of_positive_is_at_least_one"),
        " with ",
        math(String.raw`n=M_{\mathrm{col}}`),
        " and with ",
        math(String.raw`n=N_{\mathrm{row}}`),
        " gives ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}}) \geq 1 > 0`),
        " and ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}}) \geq 1 > 0`),
        " (", ref("real_zero_less_than_one"), ")",
        ", and citing ",
        ref("real_log_of_product"),
        " with ",
        math(String.raw`a=\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}}),\ b=\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})`),
        " gives ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}}) \in \mathbb{R}_{>0}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&c^{N_{\mathrm{row}}} \leq Z \leq 2^{M_{\mathrm{col}}}c^{N_{\mathrm{row}}}
&&\left(\because\ \blkref{partition_function_sandwich}\right)\\
\Longrightarrow\ &\log(c^{N_{\mathrm{row}}}) \leq \log Z \leq \log(2^{M_{\mathrm{col}}}c^{N_{\mathrm{row}}})
&&\left(\because\ u \leq v\text{ means }u<v\text{ or }u=v\text{. The former by }\blkref{real_log_strictly_increasing}\text{, the latter because the value of the map }\log\text{ is uniquely determined}\right)\\
\Longrightarrow\ &\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})\,\log c \leq \log Z \leq \log(2^{M_{\mathrm{col}}}c^{N_{\mathrm{row}}})
&&\left(\because\ \blkref{real_log_of_power}\text{ with }a=c,\ n=N_{\mathrm{row}}\text{}\right)\\
\Longrightarrow\ &\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})\,\log c \leq \log Z \leq \log(2^{M_{\mathrm{col}}})+\log(c^{N_{\mathrm{row}}})
&&\left(\because\ \blkref{real_log_of_product}\text{ with }a=2^{M_{\mathrm{col}}},\ b=c^{N_{\mathrm{row}}}\text{}\right)\\
\Longrightarrow\ &\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})\,\log c \leq \log Z \leq \iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\log 2+\log(c^{N_{\mathrm{row}}})
&&\left(\because\ \blkref{real_log_of_power}\text{ with }a=2,\ n=M_{\mathrm{col}}\text{}\right)\\
\Longrightarrow\ &\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})\,\log c \leq \log Z \leq \iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\log 2+\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})\,\log c
&&\left(\because\ \blkref{real_log_of_power}\text{ with }a=c,\ n=N_{\mathrm{row}}\text{}\right)\\
\Longrightarrow\ &\frac{\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})\,\log c}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})} \leq \frac{\log Z}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})} \leq \frac{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\log 2+\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})\,\log c}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})}
&&\left(\because\ \text{dividing each side by }\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})\in\mathbb{R}_{>0}\text{. Division by a positive number preserves the inequalities}\right)\\
\Longrightarrow\ &\frac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})}\log c \leq \frac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})}\log Z \leq \frac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})}\log c + \frac{\log 2}{\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})}
&&\left(\because\ \mathbb{R}\text{: arithmetic operations; cancel the common factors }\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})\text{, }\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\text{ of numerator and denominator}\right)\\
\Longrightarrow\ &0 \leq \frac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})}\log Z - \frac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})}\log c \leq \frac{\log 2}{\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})}
&&\left(\because\ \text{subtracting }\tfrac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})}\log c\text{ from each side. Subtraction preserves the inequalities}\right)\\
\Longrightarrow\ &\left|\frac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})}\log Z - \frac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})}\log c\right| \leq \frac{\log 2}{\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})}
&&\left(\because\ \blkref{def_real_absolute_value}\text{, the case }q\geq 0\text{, applied to the preceding line's }0\leq\tfrac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})}\log Z-\tfrac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})}\log c\text{}\right).
\end{aligned}`,
      ),
      paragraph([
        "Set ",
        math(String.raw`a_{N_{\mathrm{row}}} := \frac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})}\log Z(K_1,K_2) \in \mathbb{R}`),
        " and ",
        math(String.raw`a := \frac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})}\log c \in \mathbb{R}`),
        ". As a preparation,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\log 2
&> \log 1
&&\left(\because\ \blkref{real_log_strictly_increasing}\text{ applied to }1<2\text{}\right)\\
&= \log(\exp 0)
&&\left(\because\ \blkref{scalar_exp_zero}\right)\\
&= 0
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{: }\log(\exp x)=x\right).
\end{aligned}`,
      ),
      paragraph([
        "Take ",
        math(String.raw`\varepsilon \in \mathbb{R}_{>0}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{\log 2}{\varepsilon}
&> 0
&&\left(\because\ \text{the preparation's }\log 2 > 0\text{ and }\varepsilon > 0\text{. Dividing a positive number by a positive number}\right).
\end{aligned}`,
      ),
      paragraph([
        "Use the Archimedean property of ",
        math(String.raw`\mathbb{R}`),
        " (for every ",
        math(String.raw`t \in \mathbb{R}`),
        " there is ",
        math(String.raw`m \in \mathbb{Z}`),
        " with ",
        math(String.raw`t < \iota_{\mathbb{Z}\to\mathbb{R}}(m)`),
        ") for ",
        math(String.raw`t = \frac{\log 2}{\varepsilon}`),
        ", and take ",
        math(String.raw`N_0 \in \mathbb{Z}`),
        " with ",
        math(String.raw`\frac{\log 2}{\varepsilon} < \iota_{\mathbb{Z}\to\mathbb{R}}(N_0)`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&0 < \frac{\log 2}{\varepsilon} < \iota_{\mathbb{Z}\to\mathbb{R}}(N_0)
&&\left(\because\ \text{the line above and }N_0\text{ as chosen}\right)\\
\Longrightarrow\ &0 < \iota_{\mathbb{Z}\to\mathbb{R}}(N_0)
&&\left(\because\ \text{transitivity of the inequality}\right)\\
\Longrightarrow\ &N_0 > 0
&&\left(\because\ \blkref{inclusion_zz_to_rr_of_nonpositive_is_nonpositive}\text{ (contrapositive) applied to }n=N_0\text{}\right)\\
\Longrightarrow\ &N_0 \geq 1
&&\left(\because\ N_0 \in \mathbb{Z}\text{. There is no integer between }0\text{ and }1\text{}\right),
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\log 2
&= \frac{\log 2}{\varepsilon}\,\varepsilon
&&\left(\because\ \mathbb{R}\text{: the arithmetic operations. Cancel }\varepsilon \neq 0\text{}\right)\\
&< \iota_{\mathbb{Z}\to\mathbb{R}}(N_0)\,\varepsilon
&&\left(\because\ \frac{\log 2}{\varepsilon} < \iota_{\mathbb{Z}\to\mathbb{R}}(N_0)\text{ with both sides multiplied by }\varepsilon > 0\text{}\right).
\end{aligned}`,
      ),
      paragraph([
        "For ",
        math(String.raw`N_{\mathrm{row}} \in \mathbb{Z}_{\geq N_0}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|a_{N_{\mathrm{row}}} - a\right|
&\leq \frac{\log 2}{\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})}
&&\left(\because\ \text{the last line of the chain of implications above}\right)\\
&\leq \frac{\log 2}{\iota_{\mathbb{Z}\to\mathbb{R}}(N_0)}
&&\left(\because\ \text{the preparation's }\log 2 > 0\text{, and }0 < \iota_{\mathbb{Z}\to\mathbb{R}}(N_0) \leq \iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}})\text{. The latter by }\blkref{inclusion_zz_to_rr_is_monotone_on_nonnegatives}\text{ applied to }1 \leq N_0 \leq N_{\mathrm{row}}\text{}\right)\\
&< \varepsilon
&&\left(\because\ \iota_{\mathbb{Z}\to\mathbb{R}}(N_0)\,\varepsilon > \log 2\text{ with both sides divided by }\iota_{\mathbb{Z}\to\mathbb{R}}(N_0) > 0\text{}\right).
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`a_{N_{\mathrm{row}}} \to a`),
        " in the sense of convergence of sequences of ",
        ref("def_matrix_norm"),
        " with ",
        math(String.raw`K = \mathbb{R}`),
        ", and since the limit is unique by ",
        ref("scalar_limit_is_unique"),
        ", the limit in the claim exists and its value is ",
        math(String.raw`a = \frac{1}{\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})}\log c(M_{\mathrm{col}})`),
        ". We use ",
        math(String.raw`\mathbb{R}`),
        " because ",
        math(String.raw`\log`),
        " is the real logarithm and its values live in ",
        math(String.raw`\mathbb{R}`),
        " (escape via the real logarithm), and because we use limits of sequences of real numbers and the Archimedean property (escape via the limit).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-08-18: 式変形の書き方を統一した。挟み込みへの log の適用・MN による割り算・中心からの差の評価が散文で継がれた 3 つの表示に分かれていたのを、一続きの含意の鎖へまとめ、根拠を各行末の (∵ …) へ移した。極限の存在の論法と参照は変更していない。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。参照を新しいラベル（<partition_function_via_transfer_matrix>・<def_transfer_matrix>・<config_numbering_equals_kronecker_numbering>・<def_row_configurations>）へ付け替え、Z(J,J') を Z(K_1,K_2) にし、読み替えの断り書きを除いた。",
        "2026-11-05: SageMath の検算（sagemath/check/limit_of_log_Z_in_N_row/）に合わせて直した。各行の根拠をラベル参照にし（log(c^N) = N log c と log(2^M) = M log 2 は新しい主張 real_log_of_power）、割り算と約分の行、差を取る行と絶対値の行を分けた。極限の段を log 2 > 0 の準備と ε と N_0 の鎖で書いて def_matrix_norm・scalar_limit_is_unique を引き、冪を新しい定義 def_power_of_real_number で引き、「この段階では実数解析へ移行していない」の誤った断り書きを、実対数と極限による ℝ 脱出の宣言に替えた。主張に K_1, K_2 と N_row の帰属を書いた。計算の誤りは無かった。",
        "2026-11-07: 証明の冒頭で、c^{N_row}・2^{M_col} が正であることの根拠を def_power_of_real_number（ℝ の元であることしか与えない）から real_log_of_power の a^n ∈ ℝ_{>0} に替え、2^{M_col}c^{N_row} が正であることに real_log_of_product の ab ∈ ℝ_{>0} を引いた（Lean の具体版 abs_log_Z_sub_log_c_le の冒頭と 1 対 1 にした）。値・手順は不変。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 含意の鎖の最後の行の根拠「非負の実数の絶対値はそれ自身」を def_real_absolute_value の q ≥ 0 の場合への参照にした。「ℝ のアルキメデス性より N_0ε > log 2 となる N_0 ∈ ℤ_{≥1} を取る」を、アルキメデス性の述べ方（任意の t ∈ ℝ に t < m となる m ∈ ℤ がある）と適用先 t = log 2/ε の文と、log 2/ε > 0・0 < N_0・N_0 ≥ 1・N_0ε > log 2 の表示式の鎖にした（アルキメデス性は ℝ の性質で、本文に引ける主張は無い）。正の数で割る・共通の因子を約す・引く・u ≤ v の場合分けの行は、高校教科書レベルの四則と順序の操作なので名前のまま残した。値と手順は変えていない。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: ℤ の元 M_col・N_row・N_0 を ℝ の式に入れる箇所と ℝ の元と比べる箇所を、inclusion_zz_to_rr の ι_{ℤ→ℝ} を通して書いた（証明の書き方の「同一視をしない」）。real_log_of_power の右辺が ι(n) log a になったのに合わせ、ι(M_col), ι(N_row) ∈ ℝ_{>0} を新しい主張 inclusion_zz_to_rr_of_positive_is_at_least_one で、アルキメデス性で取る N_0 ∈ ℤ について 0 < ι(N_0) から N_0 > 0 を inclusion_zz_to_rr_of_nonpositive_is_nonpositive の対偶で、ι(N_0) ≤ ι(N_row) を inclusion_zz_to_rr_is_monotone_on_nonnegatives で引いた。主張の M_col N_row は ι(M_col)ι(N_row) の略記と書いた。値・手順は不変。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 証明の準備で 2^{M_col} を def_power_of_real_number の冪とだけ書き、底の 2 がどの集合の元かを書いていなかった。2_ℝ := 1_ℝ +_ℝ 1_ℝ とその冪 2_ℝ^{M_col} ∈ ℝ を置き、以下 2・2^{M_col} と略記すること、def_power_of_integer の ℤ の元 2_ℤ^{M_col} とは別の元で partition_function_sandwich の右辺と同じ元であることを書いた（証明に出る 2^{M_col} の 9 か所と log 2・a=2 はこの略記で読む）。値と手順は変えていない。",
      ],
    },
  },

]);
