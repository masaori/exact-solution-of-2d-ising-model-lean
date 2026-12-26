import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * Part "Eigenvalue problem", chapter "Eigenvalues of V^{(+)}". The items that the chapter plan (`tools/chapter-plan.ts`)
 * assigns to this chapter are arranged in dependency order within the chapter. The last block of the chapter claims the goal formula of this chapter.
 */

export default defineBlocks([
  {
    id: "heading_chapter_eigenvalues_of_V_plus",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`V^{(+)}\text{: eigenvalues}` },
    labels: [],
  },
  {
    id: "evenEigen_000_remark_overview",
    kind: "remark",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 2 },
    title: { tex: String.raw`c \text{: outline of determining its value and the eigenvalues of } V^{(+)} \text{}` },
    labels: [],
    statement: [
      paragraph([
        ref("V_plus_eq_c_check_Vprime"),
        " shows that there exists ",
        math(String.raw`c \in \mathbb{C}^\times`),
        " such that ",
        math(String.raw`V^{(+)} = c\,\check{V}'`),
        " holds. However, the value of ",
        math(String.raw`c`),
        " itself has not been determined. Below we determine ",
        math(String.raw`c`),
        " and, at the same time, find all eigenvalues of ",
        math(String.raw`V^{(+)}`),
        ". The conclusion is",
      ]),
      displayMath(
        String.raw`c = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}, \qquad
V^{(+)} = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\,\check{V}'`,
      ),
      paragraph([
        "and the eigenvalues of ",
        math(String.raw`V^{(+)}`),
        " are, parametrized by ",
        math(String.raw`\epsilon = (\epsilon_\mu)_{\mu=1}^{M_{\mathrm{col}}}`),
        " (each ",
        math(String.raw`\epsilon_\mu \in \{0,1\}`),
        "), the numbers",
      ]),
      displayMath(
        String.raw`\check\Lambda_\epsilon = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\left(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)
\left(\epsilon_\mu - \tfrac{1}{2}\right)\right)`,
      ),
      paragraph([
        "and the largest of them coincides with ",
        ref("def_Lambda_delta_M"),
        " (the quantity ",
        math(String.raw`\Lambda^{(\delta)}_{M_{\mathrm{col}}}`),
        " with ",
        math(String.raw`\delta = \tfrac12`),
        "), that is, with ",
        math(String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        "; moreover, it is a **simple eigenvalue**.",
      ]),
      paragraph([
        "We use the following blocks: the trace (",
        ref("def_trace"),
        ", ",
        ref("trace_basic_properties"),
        ", ",
        ref("trace_of_idempotent"),
        "), Hermiticity and positive definiteness (",
        ref("def_hermitian_positive_definite"),
        ", ",
        ref("star_preserves_norm_and_limits"),
        ", ",
        ref("exp_hermitian_is_positive_definite"),
        "), and the sign-flip conjugation (",
        ref("iH_is_real_symmetric"),
        ", ",
        ref("sign_flip_conjugation"),
        "; both are stated for ",
        math(String.raw`S_1^{(+)} = i(K_1)_{\mathbb{C}}H_1^{(+)}`),
        ").",
      ]),
      paragraph([
        "The following 3 points hold for ",
        math(String.raw`\tilde\theta_\mu`),
        " (",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        ") because of ",
        ref("gamma_2_theta_tilde_nonzero"),
        " (",
        math(String.raw`\gamma_2(\tilde\theta_\mu) \neq 0`),
        " holds without exception) and ",
        ref("gamma_theta_tilde_mu_positive"),
        " (",
        math(String.raw`\gamma(\tilde\theta_\mu) > 0`),
        ").",
      ]),
      list([
        [
          "(a) The index set of ", math(String.raw`\check{n}_\mu`), " is the whole of ",
          math(String.raw`\check{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
          " (",
          ref("def_check_index_set"),
          ").",
        ],
        [
          "(b) All joint eigenspaces are **1-dimensional**.",
        ],
        [
          "(c) Since ",
          math(String.raw`\gamma(\tilde\theta_\mu) > 0`),
          " is strict, **the largest eigenvalue is simple.**",
        ],
      ]),
      paragraph([
        "**The paired indices are ",
        math(String.raw`\mu`),
        " and ",
        math(String.raw`M_{\mathrm{col}}+1-\mu`),
        "** (",
        ref("conjugate_index_of_check_Z_Y"),
        ", ",
        ref("anticommutator_of_check_psi"),
        "). By ",
        ref("def_check_index_set"),
        " (2), ",
        math(String.raw`M_{\mathrm{col}}+1-\mu`),
        " stays in ",
        math(String.raw`\check{\mathcal{M}}`),
        ", so **all the claims below are stated for ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        ", and no index outside ",
        math(String.raw`\check{\mathcal{M}}`),
        " appears.**",
      ]),
      paragraph([
        "The only tools used below are products, sums, and scalar multiples of matrices with complex entries, the matrix exponential (",
        ref("def_exp"),
        "), and the real functions ",
        math(String.raw`\cosh, \sinh, \mathrm{arccosh}`),
        ". We do not use determinants.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "009 章と同じく、c の決定に行列式（Leibniz 定義と乗法性）を使う経路は採らない。tr(V^{(+)})/tr((V^{(+)})^{-1}) = c^2 と符号反転共役 U を使う経路を採る。",
        "009 章の iH_is_real_symmetric と sign_flip_conjugation は S_1^{(±)} = iK_1H_1^{(±)} について複号同順で述べられているので、(+) 側をそのまま引ける（H_1^{(+)} 用に書き直す必要はない）。この点は数値でも残差 0.0 で確認した（sagemath/check/050_claim_even_sector_eigenvalues/check_05）。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
      ],
    },
  },
  {
    id: "evenEigen_definition_S1_plus",
    kind: "definition",
    title: { tex: String.raw`S_1^{(+)}\ \text{(definition)}` },
    labels: ["def_S1_plus"],
    lean: ["Ising2D.S1plusMat"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". With the notation of ",
        ref("def_transfer_matrix_symbols"),
        ", let ",
        math(String.raw`i \in \mathbb{C}`),
        " be the imaginary unit of ",
        ref("def_imaginary_unit"),
        ". ",
        math(String.raw`K_1 \in \mathbb{R}`),
        " (the notation of ",
        ref("def_transfer_matrix_symbols"),
        "), when used as a coefficient in products in ",
        math(String.raw`\mathbb{C}`),
        " and in scalar multiples of matrices, is used as ",
        math(String.raw`(K_1)_{\mathbb{C}} \in \mathbb{C}`),
        " (the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "). For ",
        math(String.raw`H_1^{(+)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_H1_plus"),
        ", define",
      ]),
      displayMath(
        String.raw`S_1^{(+)} := i (K_1)_{\mathbb{C}} H_1^{(+)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "The right-hand side is the scalar multiple of ",
        ref("def_matrix_scalar_multiple"),
        " with coefficient the product ",
        math(String.raw`i (K_1)_{\mathbb{C}} \in \mathbb{C}`),
        " in ",
        math(String.raw`\mathbb{C}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 iH_is_real_symmetric の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "evenEigen_definition_S2",
    kind: "definition",
    title: { tex: String.raw`S_2\ \text{(definition)}` },
    labels: ["def_S2"],
    lean: ["Ising2D.S2Mat"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". With the notation of ",
        ref("def_transfer_matrix_symbols"),
        ", let ",
        math(String.raw`i \in \mathbb{C}`),
        " be the imaginary unit of ",
        ref("def_imaginary_unit"),
        ". ",
        math(String.raw`K_2^* \in \mathbb{R}`),
        " (the notation of ",
        ref("def_transfer_matrix_symbols"),
        "), when used as a coefficient in products in ",
        math(String.raw`\mathbb{C}`),
        " and in scalar multiples of matrices, is used as ",
        math(String.raw`(K_2^*)_{\mathbb{C}} \in \mathbb{C}`),
        " (the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "). For ",
        math(String.raw`H_2 \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_H2"),
        ", define",
      ]),
      displayMath(
        String.raw`S_2 := i (K_2^*)_{\mathbb{C}} H_2 \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "The right-hand side is the scalar multiple of ",
        ref("def_matrix_scalar_multiple"),
        " with coefficient the product ",
        math(String.raw`i (K_2^*)_{\mathbb{C}} \in \mathbb{C}`),
        " in ",
        math(String.raw`\mathbb{C}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 iH_is_real_symmetric の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "eigenvalues_of_V_014_claim_iH_is_real_symmetric",
    kind: "claim",
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 16 },
    title: { tex: String.raw`i (K_1)_{\mathbb{C}} H_1^{(+)} \text{ and } i (K_2^*)_{\mathbb{C}} H_2 \text{ are real symmetric}` },
    labels: ["iH_is_real_symmetric"],
    lean: ["Ising2D.S1plus_isRealSymmetric_and_isHermitian", "Ising2D.S2_isRealSymmetric_and_isHermitian", "Ising2D.S1plus_isRealSymmetric", "Ising2D.S2_isRealSymmetric", "Ising2D.S1plus_hasRealEntries", "Ising2D.S2_hasRealEntries", "Ising2D.H2_eq_neg_I_smul_sum_sigmaX", "Ising2D.S2_eq_K2star_smul_sum_sigmaX", "Ising2D.S1plus_eq_K1_smul_sub", "Ising2D.Z_mul_Y_same_by_kronecker_form", "Ising2D.boundaryG_kronecker_form", "Ising2D.sigmaZ_castSucc_mul_sigmaZ_succ_kronecker", "Ising2D.Y_castSucc_mul_Z_succ", "Ising2D.Y_last_mul_Z_zero", "Ising2D.sigmaX_hasRealEntries", "Ising2D.sigmaX_transpose", "Ising2D.sigmaZ_castSucc_mul_sigmaZ_succ_hasRealEntries", "Ising2D.sigmaZ_castSucc_mul_sigmaZ_succ_transpose", "Ising2D.boundaryYXY_eq_neg_one_smul_real", "Ising2D.boundaryYXY_hasRealEntries", "Ising2D.boundaryYXY_transpose", "Ising2D.S1plus_transpose_by_pauli_form", "Ising2D.S2_transpose_by_pauli_form"],
    statement: [
      paragraph([
        "With the notation of ",
        ref("def_transfer_matrix_symbols"),
        ", let ",
        math(String.raw`i \in \mathbb{C}`),
        " be the imaginary unit of ",
        ref("def_imaginary_unit"),
        ". ",
        math(String.raw`K_1, K_2^* \in \mathbb{R}`),
        " (the notation of ",
        ref("def_transfer_matrix_symbols"),
        "), when used as coefficients in products in ",
        math(String.raw`\mathbb{C}`),
        " and in scalar multiples of matrices, are used as ",
        math(String.raw`(K_1)_{\mathbb{C}}, (K_2^*)_{\mathbb{C}} \in \mathbb{C}`),
        " (the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "), and are written so in formulas as well. For ",
        math(String.raw`S_1^{(+)} = i (K_1)_{\mathbb{C}} H_1^{(+)}`),
        " of ",
        ref("def_S1_plus"),
        " and ",
        math(String.raw`S_2 = i (K_2^*)_{\mathbb{C}} H_2`),
        " of ",
        ref("def_S2"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S_1^{(+)} &= (K_1)_{\mathbb{C}}\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z\right)
  - (K_1)_{\mathbb{C}}\, G, \qquad
G := \prod_{j=1}^{M_{\mathrm{col}}} F_j^{(G)} \\
S_2 &= (K_2^*)_{\mathbb{C}}\left(\sigma_1^x + \sigma_2^x + \cdots + \sigma_{M_{\mathrm{col}}}^x\right)
\end{aligned}`,
      ),
      paragraph([
        "holds. Here ",
        math(String.raw`M_{\mathrm{col}} \geq 2`),
        " (the range of ",
        math(String.raw`M_{\mathrm{col}}`),
        " in ",
        ref("def_H1_plus"),
        "), and ",
        math(String.raw`G`),
        " is the finite product of ",
        ref("def_finite_product_of_matrices"),
        " (",
        math(String.raw`n\to 2^{M_{\mathrm{col}}},\ r\to M_{\mathrm{col}},\ A_j\to F_j^{(G)}`),
        ") obtained by setting ",
        math(String.raw`F_1^{(G)}:=\sigma_1^y`),
        ", ",
        math(String.raw`F_j^{(G)}:=\sigma_j^x\ (j\in\{2,\dots,M_{\mathrm{col}}-1\})`),
        ", ",
        math(String.raw`F_{M_{\mathrm{col}}}^{(G)}:=\sigma_{M_{\mathrm{col}}}^y`),
        " (all of them elements of ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "). That is, it is the product ",
        math(String.raw`\sigma_1^y\sigma_2^x\cdots\sigma_{M_{\mathrm{col}}-1}^x\sigma_{M_{\mathrm{col}}}^y`),
        " obtained by arranging the factors in increasing order of the site number and multiplying them from the left in order (when ",
        math(String.raw`M_{\mathrm{col}} = 2`),
        ", there is no factor ",
        math(String.raw`\sigma^x`),
        ", and ",
        math(String.raw`G = \sigma_1^y\sigma_2^y`),
        "). Then ",
        math(String.raw`S_1^{(+)}`),
        " and ",
        math(String.raw`S_2`),
        " both have all entries real and are symmetric with respect to the transpose. In particular, they are Hermitian in the sense of ",
        ref("def_hermitian_positive_definite"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". The definitions and claims applied below with this number of rows and columns (the set of matrices, matrices with real entries, real symmetric matrices, Hermitian matrices) assume that the number of rows and columns is an integer at least 1, and this satisfies that assumption.",
      ]),
      paragraph([
        "Step 0 (the products of ",
        math(String.raw`2\times 2`),
        " matrices that we use). As a preparation, we compute in advance the following 2 products for the ",
        math(String.raw`i`),
        " of the claim in ",
        math(String.raw`\mathbb{C}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-i)\cdot i
&= \bigl((-1)\cdot i\bigr)\cdot i
   \quad (\because \blkref{multiply_by_minus_one}) \\
&= (-1)\cdot(i\cdot i)
   \quad (\because \text{associativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= (-1)\cdot(-1)
   \quad (\because \mathbb{C}\ \text{satisfies}\ i\cdot i=-1\text{, by }\blkref{def_imaginary_unit}\ \text{with}\ i=(0,1)\ \text{and the product of}\ \blkref{definition_of_cc}\ \text{}) \\
&= 1
   \quad (\because \blkref{minus_one_times_minus_one_is_one_in_cc})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(-i)\cdot(-i)
&= (-i)\cdot\bigl((-1)\cdot i\bigr)
   \quad (\because \blkref{multiply_by_minus_one}) \\
&= \bigl((-i)\cdot(-1)\bigr)\cdot i
   \quad (\because \text{associativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= \bigl((-1)\cdot(-i)\bigr)\cdot i
   \quad (\because \text{commutativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= (-1)\cdot\bigl((-i)\cdot i\bigr)
   \quad (\because \text{associativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= (-1)\cdot 1
   \quad (\because \text{the preceding chain}) \\
&= -1
   \quad (\because 1_{\mathbb{C}}\ \text{is the identity element for multiplication; }\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      paragraph([
        "We compute the products of ",
        math(String.raw`\sigma^x, \sigma^y, \sigma^z`),
        " of ",
        ref("def_pauli_matrices"),
        " entrywise by ",
        ref("mat_mult"),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma^z\sigma^y
&= \begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}
   \quad (\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}1\cdot0+0\cdot i & 1\cdot(-i)+0\cdot0 \\ 0\cdot0+(-1)\cdot i & 0\cdot(-i)+(-1)\cdot0\end{pmatrix}
   \quad (\because \blkref{mat_mult}) \\
&= \begin{pmatrix}1\cdot0+0 & 1\cdot(-i)+0 \\ 0+(-1)\cdot i & 0+(-1)\cdot0\end{pmatrix}
   \quad (\because \blkref{complex_zero_times_is_zero}) \\
&= \begin{pmatrix}1\cdot0+0 & 1\cdot(-i)+0 \\ (-1)\cdot i & (-1)\cdot0\end{pmatrix}
   \quad \bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to (-1)\cdot i,\ (-1)\cdot0)\ \text{applied at 2 places}\bigr) \\
&= \begin{pmatrix}1\cdot0 & 1\cdot(-i) \\ (-1)\cdot i & (-1)\cdot0\end{pmatrix}
   \quad (\because 0_{\mathbb{C}}\ \text{is the additive identity (applied to the 0 added on the right, at 2 places); }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}0 & 1\cdot(-i) \\ (-1)\cdot i & 0\end{pmatrix}
   \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot0 & 1\cdot(-i) \\ (-1)\cdot i & (-i)\cdot0\end{pmatrix}
   \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot0 & (-i)\cdot1 \\ (-1)\cdot i & (-i)\cdot0\end{pmatrix}
   \quad (\because \text{commutativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot0 & (-i)\cdot1 \\ -i & (-i)\cdot0\end{pmatrix}
   \quad (\because \blkref{multiply_by_minus_one}) \\
&= \begin{pmatrix}(-i)\cdot0 & (-i)\cdot1 \\ (-i)\cdot1 & (-i)\cdot0\end{pmatrix}
   \quad (\because 1_{\mathbb{C}}\ \text{is the identity element for multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= (-i)\begin{pmatrix}0&1\\1&0\end{pmatrix}
   \quad (\because \blkref{def_matrix_scalar_multiple}) \\
&= (-i)\sigma^x
   \quad (\because \blkref{def_pauli_matrices})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma^y\sigma^x
&= \begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}
   \quad (\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0\cdot0+(-i)\cdot1 & 0\cdot1+(-i)\cdot0 \\ i\cdot0+0\cdot1 & i\cdot1+0\cdot0\end{pmatrix}
   \quad (\because \blkref{mat_mult}) \\
&= \begin{pmatrix}0+(-i)\cdot1 & 0+(-i)\cdot0 \\ i\cdot0+0 & i\cdot1+0\end{pmatrix}
   \quad (\because \blkref{complex_zero_times_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ i\cdot0+0 & i\cdot1+0\end{pmatrix}
   \quad \bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to (-i)\cdot1,\ (-i)\cdot0)\ \text{applied at 2 places}\bigr) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ i\cdot0 & i\cdot1\end{pmatrix}
   \quad (\because 0_{\mathbb{C}}\ \text{is the additive identity (applied to the 0 added on the right, at 2 places); }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ 0 & i\cdot1\end{pmatrix}
   \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & i\cdot1\end{pmatrix}
   \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & i\cdot\bigl((-1)\cdot(-1)\bigr)\end{pmatrix}
   \quad (\because \mathbb{C}\ \text{satisfies}\ (-1)\cdot(-1)=1\text{, by the product of }\blkref{definition_of_cc}\ \text{}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & \bigl(i\cdot(-1)\bigr)\cdot(-1)\end{pmatrix}
   \quad (\because \text{associativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & \bigl((-1)\cdot i\bigr)\cdot(-1)\end{pmatrix}
   \quad (\because \text{commutativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & (-i)\cdot(-1)\end{pmatrix}
   \quad (\because \blkref{multiply_by_minus_one}) \\
&= (-i)\begin{pmatrix}1&0\\0&-1\end{pmatrix}
   \quad (\because \blkref{def_matrix_scalar_multiple}) \\
&= (-i)\sigma^z
   \quad (\because \blkref{def_pauli_matrices})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma^x\sigma^z
&= \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}
   \quad (\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0\cdot1+1\cdot0 & 0\cdot0+1\cdot(-1) \\ 1\cdot1+0\cdot0 & 1\cdot0+0\cdot(-1)\end{pmatrix}
   \quad (\because \blkref{mat_mult}) \\
&= \begin{pmatrix}0+1\cdot0 & 0+1\cdot(-1) \\ 1\cdot1+0 & 1\cdot0+0\end{pmatrix}
   \quad (\because \blkref{complex_zero_times_is_zero}) \\
&= \begin{pmatrix}1\cdot0 & 1\cdot(-1) \\ 1\cdot1+0 & 1\cdot0+0\end{pmatrix}
   \quad \bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to 1\cdot0,\ 1\cdot(-1))\ \text{applied at 2 places}\bigr) \\
&= \begin{pmatrix}1\cdot0 & 1\cdot(-1) \\ 1\cdot1 & 1\cdot0\end{pmatrix}
   \quad (\because 0_{\mathbb{C}}\ \text{is the additive identity (applied to the 0 added on the right, at 2 places); }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}0 & 1\cdot(-1) \\ 1\cdot1 & 0\end{pmatrix}
   \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}0 & -1 \\ 1 & 0\end{pmatrix}
   \quad (\because 1_{\mathbb{C}}\ \text{is the identity element for multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot0 & -1 \\ 1 & (-i)\cdot0\end{pmatrix}
   \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot0 & -1 \\ (-i)\cdot i & (-i)\cdot0\end{pmatrix}
   \quad (\because \text{the Preparation:}\ (-i)\cdot i = 1) \\
&= \begin{pmatrix}(-i)\cdot0 & (-i)\cdot(-i) \\ (-i)\cdot i & (-i)\cdot0\end{pmatrix}
   \quad (\because \text{the Preparation:}\ (-i)\cdot(-i) = -1) \\
&= (-i)\begin{pmatrix}0&-i\\i&0\end{pmatrix}
   \quad (\because \blkref{def_matrix_scalar_multiple}) \\
&= (-i)\sigma^y
   \quad (\because \blkref{def_pauli_matrices})
\end{aligned}`,
      ),
      paragraph([
        "Also, by ",
        ref("pauli_matrix_products"),
        ", we have ",
        math(String.raw`\sigma^x\sigma^x = I`),
        " (it is cited in the chains of Step 1 and Step 2).",
      ]),
      paragraph([
        "Step 1 (the form of ",
        math(String.raw`S_2`),
        "). Let ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", and write ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ". As a preparation, we express ",
        math(String.raw`Z_m`),
        " of ",
        ref("def_jordan_wigner_Z_matrices"),
        " and ",
        math(String.raw`Y_m`),
        " of ",
        ref("def_jordan_wigner_Y_matrices"),
        " as Kronecker products. For ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ", set",
      ]),
      displayMath(
        String.raw`a_j^{(z)}:=\begin{cases}x & (j<m)\\ z & (j=m)\end{cases}
\qquad
a_j^{(y)}:=\begin{cases}x & (j<m)\\ y & (j=m)\end{cases}`,
      ),
      paragraph([
        "(",
        math(String.raw`a_j^{(z)},a_j^{(y)}\in\{x,y,z\}`),
        "). For the factors ",
        math(String.raw`F_j^{(z)},F_j^{(y)}`),
        " of ",
        ref("def_jordan_wigner_Z_matrices"),
        " and ",
        ref("def_jordan_wigner_Y_matrices"),
        " (the symbols obtained by taking ",
        math(String.raw`m`),
        " in each definition to be the ",
        math(String.raw`m`),
        " of this Step), when ",
        math(String.raw`j<m`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
F_j^{(z)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{, the factor}\ F_j^{(z)}\ (j<m))\\
&= \sigma_j^{a_j^{(z)}}
&&(\because\ a_j^{(z)}\ \text{: definition}\ (j<m)\ \text{, from the right-hand side to the left-hand side})
\end{aligned}
\qquad
\begin{aligned}
F_j^{(y)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{, the factor}\ F_j^{(y)}\ (j<m))\\
&= \sigma_j^{a_j^{(y)}}
&&(\because\ a_j^{(y)}\ \text{: definition}\ (j<m)\ \text{, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["when ", math(String.raw`j=m`), ","]),
      displayMath(String.raw`\begin{aligned}
F_m^{(z)}
&= \sigma_m^z
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{, the factor}\ F_m^{(z)})\\
&= \sigma_m^{a_m^{(z)}}
&&(\because\ a_m^{(z)}\ \text{: definition, from the right-hand side to the left-hand side})
\end{aligned}
\qquad
\begin{aligned}
F_m^{(y)}
&= \sigma_m^y
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{, the factor}\ F_m^{(y)})\\
&= \sigma_m^{a_m^{(y)}}
&&(\because\ a_m^{(y)}\ \text{: definition, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "We call these (k). Then (when ",
        math(String.raw`m = 1`),
        ", there is no factor ",
        math(String.raw`\sigma^x`),
        ", and when ",
        math(String.raw`m = M_{\mathrm{col}}`),
        ", there is no factor ",
        math(String.raw`I`),
        ")",
      ]),
      displayMath(String.raw`\begin{aligned}
Z_m
&= \prod_{j=1}^{m}F_j^{(z)}
&&(\because\ \blkref{def_jordan_wigner_Z_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j^{(z)}}
&&(\because\ \text{(k) applied to the}\ m\ \text{factors})\\
&= \sigma^{a_1^{(z)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(z)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to m,\ a_j \to a_j^{(z)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^{z}}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ a_j^{(z)}\ \text{: definition, applied at}\ m\ \text{places})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Y_m
&= \prod_{j=1}^{m}F_j^{(y)}
&&(\because\ \blkref{def_jordan_wigner_Y_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j^{(y)}}
&&(\because\ \text{(k) applied to the}\ m\ \text{factors})\\
&= \sigma^{a_1^{(y)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(y)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to m,\ a_j \to a_j^{(y)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^{y}}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ a_j^{(y)}\ \text{: definition, applied at}\ m\ \text{places})
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        " was taken arbitrarily, these 2 forms (hereafter, the forms of ",
        math(String.raw`Z_m`),
        " and ",
        math(String.raw`Y_m`),
        " in the Preparation of Step 1) hold for all ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ".",
      ]),
      paragraph(["Then"]),
      displayMath(
        String.raw`\begin{aligned}
Z_m Y_m
&= \Bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\Bigr)Y_m
   \quad (\because \text{the form of } Z_m \text{ in the Preparation}) \\
&= \Bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\Bigr)
   \Bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^{y}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\Bigr)
   \quad (\because \text{the form of } Y_m \text{ in the Preparation}) \\
&= \overbrace{(\sigma^x\sigma^x)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x)}^{m-1}\boxtimes(\sigma^{z}\sigma^{y})\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
   \quad (\because \blkref{kronecker_product_rule}\ (1)\ (M \to M_{\mathrm{col}},\ A_k \to \text{in the form of } Z_m \text{ in the Preparation, the } k \text{-th factor},\ B_k \to \text{in the form of } Y_m \text{ in the Preparation, the } k \text{-th factor})) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^{z}\sigma^{y})\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
   \quad (\because \blkref{pauli_matrix_products}\ \text{:}\ \sigma^x\sigma^x = I\ \text{applied simultaneously to factors}\ 1\ \text{through}\ m-1\ \text{}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^{z}\sigma^{y})\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (\text{the numbers of rows and columns of the claim } m, n \to 2,\ A \to I)\ \text{applied simultaneously to the}\ m+1\ \text{-th and subsequent factors}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\bigl((-i)\sigma^{x}\bigr)\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
   \quad (\because \text{Step 0: } \sigma^z\sigma^y = (-i)\sigma^x) \\
&= (-i)\Bigl(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^{x}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{, the case}\ r = 1\ \text{}\ (M \to M_{\mathrm{col}},\ j \to m,\ c \to -i,\ A_m \to \sigma^x,\ A_k \to I\ (k \neq m))) \\
&= (-i)\sigma_m^x
   \quad (\because \blkref{def_site_pauli_matrices}\ (k \to m,\ a \to x))
\end{aligned}`,
      ),
      paragraph(["Hence"]),
      displayMath(
        String.raw`\begin{aligned}
H_2
&= \sum_{m=1}^{M_{\mathrm{col}}} Z_mY_m
   \quad (\because\ \blkref{def_H2}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}} \left((-i)\sigma_m^x\right)
   \quad (\because \text{obtained above: } Z_mY_m = (-i)\sigma_m^x) \\
&= (-i)\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x
   \quad \left(\because\ \blkref{finite_sum_of_scalar_multiples}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ c \to -i,\ (X_1,\dots,X_r) \to (\sigma_1^x,\dots,\sigma_{M_{\mathrm{col}}}^x))\right)
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
S_2
&= (i(K_2^*)_{\mathbb{C}})H_2
   \quad (\because \blkref{def_S2}\ \text{(scalar multiple with coefficient } i(K_2^*)_{\mathbb{C}} \in \mathbb{C} \text{)}) \\
&= (i(K_2^*)_{\mathbb{C}})\left((-i)\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x\right)
   \quad (\because \text{the form of } H_2 \text{ obtained above}) \\
&= \bigl((i(K_2^*)_{\mathbb{C}})(-i)\bigr)\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ a \to i(K_2^*)_{\mathbb{C}},\ b \to -i,\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}}\sigma_\ell^x)\right) \\
&= \bigl(i((K_2^*)_{\mathbb{C}}(-i))\bigr)\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x
   \quad \left(\because\ \mathbb{C}\ \text{: associativity of multiplication, }\blkref{complex_numbers_form_a_field}\right) \\
&= \bigl(i((-i)(K_2^*)_{\mathbb{C}})\bigr)\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x
   \quad \left(\because\ \mathbb{C}\ \text{: commutativity of multiplication, }\blkref{complex_numbers_form_a_field}\right) \\
&= \bigl((i(-i))(K_2^*)_{\mathbb{C}}\bigr)\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x
   \quad \left(\because\ \mathbb{C}\ \text{: associativity of multiplication, }\blkref{complex_numbers_form_a_field}\right) \\
&= \bigl(((-i)i)(K_2^*)_{\mathbb{C}}\bigr)\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x
   \quad (\because \mathbb{C}\ \text{multiplication is commutative, }\blkref{complex_numbers_form_a_field}) \\
&= (1_{\mathbb{C}}(K_2^*)_{\mathbb{C}})\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x
   \quad (\because \blkref{negative_i_times_i_is_one_in_cc}) \\
&= (K_2^*)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x
   \quad \left(\because\ \mathbb{C}\ \text{: multiplicative identity, }\blkref{complex_numbers_form_a_field}\right)
\end{aligned}`,
      ),
      paragraph([
        "Step 2 (the form of ",
        math(String.raw`S_1^{(+)}`),
        "). Let ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        ", and, as in Step 1, write ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ". As a preparation, we express ",
        math(String.raw`Y_m`),
        " of ",
        ref("def_jordan_wigner_Y_matrices"),
        ", ",
        math(String.raw`Z_{m+1}`),
        " of ",
        ref("def_jordan_wigner_Z_matrices"),
        ", and ",
        math(String.raw`\sigma_m^z\sigma_{m+1}^z`),
        " as Kronecker products (when ",
        math(String.raw`m = 1`),
        ", there is no factor before the ",
        math(String.raw`m`),
        "-th factor, and when ",
        math(String.raw`m = M_{\mathrm{col}}-1`),
        ", there is no factor after the ",
        math(String.raw`m+1`),
        "-th factor).",
      ]),
      displayMath(String.raw`\begin{aligned}
Y_m
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^{y}}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \text{the form of}\ Y_m\ \text{in the Preparation of Step 1}\ (m \leq M_{\mathrm{col}}-1\ \text{, so it applies}))
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Z_{m+1}
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m}\boxtimes\overbrace{\sigma^{z}}^{(m+1)\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
&&(\because\ \text{the form of}\ Z_m\ \text{in the Preparation of Step 1}\ (m \to m+1\text{; }m+1 \leq M_{\mathrm{col}}))
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sigma_m^z\sigma_{m+1}^z
&= \Bigl(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\overbrace{\sigma^{z}}^{m\text{th}}\boxtimes I\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)\sigma_{m+1}^z
&&(\because\ \blkref{def_site_pauli_matrices}\ (k \to m,\ a \to z))\\
&= \Bigl(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\overbrace{\sigma^{z}}^{m\text{th}}\boxtimes I\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)
   \Bigl(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes I\boxtimes\overbrace{\sigma^{z}}^{(m+1)\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)
&&(\because\ \blkref{def_site_pauli_matrices}\ (k \to m+1,\ a \to z))\\
&= \overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{m-1}\boxtimes(\sigma^{z}I)\boxtimes(I\sigma^{z})\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m-1}
&&(\because\ \blkref{kronecker_product_rule}\ (1)\ (M \to M_{\mathrm{col}},\ A_k \to \sigma_m^z\ \text{, the } k \text{-th factor},\ B_k \to \sigma_{m+1}^z\ \text{, the } k \text{-th factor}))\\
&= \overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{m-1}\boxtimes\sigma^{z}\boxtimes(I\sigma^{z})\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m-1}
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2,\ A \to \sigma^z)\ \text{applied to the}\ m\ \text{-th factor})\\
&= \overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{m-1}\boxtimes\sigma^{z}\boxtimes\sigma^{z}\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m-1}
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2,\ A \to \sigma^z)\ \text{applied to the}\ m+1\ \text{-th factor})\\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^{z}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2,\ A \to I)\ \text{applied simultaneously to the factors other than the}\ m\ \text{-th and}\ m+1\ \text{-th factors})
\end{aligned}`),
      paragraph(["Then"]),
      displayMath(
        String.raw`\begin{aligned}
Y_m Z_{m+1}
&= \Bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^{y}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\Bigr)Z_{m+1}
   \quad (\because \text{the form of } Y_m \text{ in the Preparation}) \\
&= \Bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^{y}\boxtimes I\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)
   \Bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^{x}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)
   \quad (\because \text{the form of } Z_{m+1} \text{ in the Preparation}) \\
&= \overbrace{(\sigma^x\sigma^x)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x)}^{m-1}\boxtimes(\sigma^{y}\sigma^{x})\boxtimes(I\sigma^{z})\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{kronecker_product_rule}\ (1)\ (M \to M_{\mathrm{col}},\ A_k \to \text{in the form of } Y_m \text{ in the Preparation, the } k \text{-th factor},\ B_k \to \text{in the form of } Z_{m+1} \text{ in the Preparation, the } k \text{-th factor})) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^{y}\sigma^{x})\boxtimes(I\sigma^{z})\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{pauli_matrix_products}\ \text{:}\ \sigma^x\sigma^x = I\ \text{applied simultaneously to factors}\ 1\ \text{through}\ m-1\ \text{}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^{y}\sigma^{x})\boxtimes\sigma^{z}\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2,\ A \to \sigma^z)\ \text{applied to the}\ m+1\ \text{-th factor}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^{y}\sigma^{x})\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2,\ A \to I)\ \text{applied simultaneously to the}\ m+2\ \text{-th and subsequent factors}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\bigl((-i)\sigma^{z}\bigr)\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
   \quad (\because \text{Step 0: } \sigma^y\sigma^x = (-i)\sigma^z) \\
&= (-i)\Bigl(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^{z}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{, the case}\ r = 1\ \text{}\ (M \to M_{\mathrm{col}},\ j \to m,\ c \to -i,\ A_m \to \sigma^z,\ A_{m+1} \to \sigma^z,\ A_k \to I\ (k \neq m, m+1))) \\
&= (-i)\sigma_m^z\sigma_{m+1}^z
   \quad (\because \text{the form of } \sigma_m^z\sigma_{m+1}^z \text{ in the Preparation})
\end{aligned}`,
      ),
      paragraph([
        "Also, for the boundary term, as a preparation, we express ",
        math(String.raw`Y_{M_{\mathrm{col}}}`),
        " of ",
        ref("def_jordan_wigner_Y_matrices"),
        ", ",
        math(String.raw`Z_1`),
        " of ",
        ref("def_jordan_wigner_Z_matrices"),
        ", and the ",
        math(String.raw`G`),
        " of the claim as Kronecker products (when ",
        math(String.raw`M_{\mathrm{col}} = 2`),
        ", there are no factors from the ",
        math(String.raw`2`),
        "nd factor to the ",
        math(String.raw`M_{\mathrm{col}}-1`),
        "-th factor).",
      ]),
      displayMath(String.raw`\begin{aligned}
Y_{M_{\mathrm{col}}}
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-1}\boxtimes\overbrace{\sigma^{y}}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \text{the form of}\ Y_m\ \text{in the Preparation of Step 1}\ (m \to M_{\mathrm{col}})\text{; since }M_{\mathrm{col}}-m = 0\ \text{, there is no factor}\ I\ \text{})\\
&= \sigma^x\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\overbrace{\sigma^{y}}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \text{the same sequence of factors; of the }M_{\mathrm{col}}-1\ \text{factors}\ \sigma^x\ \text{, factor}\ 1\ \text{is written separately})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Z_1
&= \overbrace{\sigma^{z}}^{1\text{st}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-1}
&&(\because\ \text{the form of}\ Z_m\ \text{in the Preparation of Step 1}\ (m \to 1)\text{; since }m-1 = 0\ \text{, there is no factor}\ \sigma^x\ \text{})\\
&= \overbrace{\sigma^{z}}^{1\text{st}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-2}\boxtimes I
&&(\because\ \text{the same sequence of factors; of the }M_{\mathrm{col}}-1\ \text{factors}\ I\ \text{, the}\ M_{\mathrm{col}}\ \text{-th factor is written separately})
\end{aligned}`),
      paragraph([
        "For ",
        math(String.raw`G`),
        ", we set, for ",
        math(String.raw`j \in \{1,\dots,M_{\mathrm{col}}\}`),
        ",",
      ]),
      displayMath(
        String.raw`a_j^{(G)}:=\begin{cases}y & (j=1)\\ x & (2\leq j\leq M_{\mathrm{col}}-1)\\ y & (j=M_{\mathrm{col}})\end{cases}`,
      ),
      paragraph([
        "(",
        math(String.raw`a_j^{(G)}\in\{x,y,z\}`),
        "; since ",
        math(String.raw`1 \neq M_{\mathrm{col}}`),
        " by ",
        math(String.raw`M_{\mathrm{col}} \geq 2`),
        ", the cases do not overlap). For the factors ",
        math(String.raw`F_j^{(G)}`),
        " in the definition of ",
        math(String.raw`G`),
        " in the claim, we have",
      ]),
      displayMath(String.raw`\begin{aligned}
F_1^{(G)}
&= \sigma_1^y
&&(\because\ \text{the definition of}\ F_1^{(G)}\ \text{in the claim})\\
&= \sigma_1^{a_1^{(G)}}
&&(\because\ a_1^{(G)}\ \text{: definition, from the right-hand side to the left-hand side})
\end{aligned}
\qquad
\begin{aligned}
F_{M_{\mathrm{col}}}^{(G)}
&= \sigma_{M_{\mathrm{col}}}^y
&&(\because\ \text{the definition of}\ F_{M_{\mathrm{col}}}^{(G)}\ \text{in the claim})\\
&= \sigma_{M_{\mathrm{col}}}^{a_{M_{\mathrm{col}}}^{(G)}}
&&(\because\ a_{M_{\mathrm{col}}}^{(G)}\ \text{: definition, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["when ", math(String.raw`2 \leq j \leq M_{\mathrm{col}}-1`), ","]),
      displayMath(String.raw`\begin{aligned}
F_j^{(G)}
&= \sigma_j^x
&&(\because\ \text{the definition of}\ F_j^{(G)}\ \text{in the claim}\ (2 \leq j \leq M_{\mathrm{col}}-1))\\
&= \sigma_j^{a_j^{(G)}}
&&(\because\ a_j^{(G)}\ \text{: definition}\ (2 \leq j \leq M_{\mathrm{col}}-1)\ \text{, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "We call these (kG). Then (when ",
        math(String.raw`M_{\mathrm{col}} = 2`),
        ", there is no factor ",
        math(String.raw`\sigma^x`),
        ")",
      ]),
      displayMath(String.raw`\begin{aligned}
G
&= \prod_{j=1}^{M_{\mathrm{col}}}F_j^{(G)}
&&(\because\ \text{the definition of}\ G\ \text{in the claim})\\
&= \prod_{j=1}^{M_{\mathrm{col}}}\sigma_j^{a_j^{(G)}}
&&(\because\ \text{(kG) applied to the}\ M_{\mathrm{col}}\ \text{factors})\\
&= \sigma^{a_1^{(G)}}\boxtimes\cdots\boxtimes\sigma^{a_{M_{\mathrm{col}}}^{(G)}}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to M_{\mathrm{col}},\ a_j \to a_j^{(G)})\text{; since }r = M_{\mathrm{col}}\ \text{, there is no factor}\ I\ \text{})\\
&= \overbrace{\sigma^{y}}^{1\text{st}}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\overbrace{\sigma^{y}}^{M_{\mathrm{col}}\text{th}}
&&(\because\ a_j^{(G)}\ \text{: definition, applied at}\ M_{\mathrm{col}}\ \text{places})
\end{aligned}`),
      paragraph(["Then"]),
      displayMath(
        String.raw`\begin{aligned}
Y_{M_{\mathrm{col}}} Z_1
&= \Bigl(\sigma^x\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)Z_1
   \quad (\because \text{the form of } Y_{M_{\mathrm{col}}} \text{ in the Preparation}) \\
&= \Bigl(\sigma^x\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)
   \Bigl(\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-2}\boxtimes I\Bigr)
   \quad (\because \text{the form of } Z_1 \text{ in the Preparation}) \\
&= (\sigma^x\sigma^{z})\boxtimes\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{M_{\mathrm{col}}-2}\boxtimes(\sigma^{y}I)
   \quad (\because \blkref{kronecker_product_rule}\ (1)\ (M \to M_{\mathrm{col}},\ A_k \to \text{in the form of } Y_{M_{\mathrm{col}}} \text{ in the Preparation, the } k \text{-th factor},\ B_k \to \text{in the form of } Z_1 \text{ in the Preparation, the } k \text{-th factor})) \\
&= (\sigma^x\sigma^{z})\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes(\sigma^{y}I)
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2,\ A \to \sigma^x)\ \text{applied simultaneously to factors}\ 2\ \text{through}\ M_{\mathrm{col}}-1\ \text{}) \\
&= (\sigma^x\sigma^{z})\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2,\ A \to \sigma^y)\ \text{applied to the}\ M_{\mathrm{col}}\ \text{-th factor}) \\
&= \bigl((-i)\sigma^{y}\bigr)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}
   \quad (\because \text{Step 0: } \sigma^x\sigma^z = (-i)\sigma^y) \\
&= (-i)\Bigl(\sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{, the case}\ r = 1\ \text{}\ (M \to M_{\mathrm{col}},\ j \to 1,\ c \to -i,\ A_1 \to \sigma^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to \sigma^y)) \\
&= (-i)G
   \quad (\because \text{the form of } G \text{ in the Preparation})
\end{aligned}`,
      ),
      paragraph([
        "Using these and the definition of ",
        math(String.raw`H_1^{(+)}`),
        " in ",
        ref("def_H1_plus"),
        ", we obtain",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S_1^{(+)}
&= (i(K_1)_{\mathbb{C}})H_1^{(+)}
   \quad (\because \blkref{def_S1_plus}\ \text{(scalar multiple with coefficient } i(K_1)_{\mathbb{C}} \in \mathbb{C} \text{)}) \\
&= (i(K_1)_{\mathbb{C}})\left(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1\right)
   \quad (\because\ \blkref{def_H1_plus}) \\
&= (i(K_1)_{\mathbb{C}})\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\left((-i)\sigma_m^z\sigma_{m+1}^z\right) - Y_{M_{\mathrm{col}}}Z_1\right)
   \quad (\because \text{obtained above: } Y_mZ_{m+1} = (-i)\sigma_m^z\sigma_{m+1}^z \text{, applied to each term}) \\
&= (i(K_1)_{\mathbb{C}})\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\left((-i)\sigma_m^z\sigma_{m+1}^z\right) - (-i)G\right)
   \quad (\because \text{obtained above: } Y_{M_{\mathrm{col}}}Z_1 = (-i)G) \\
&= (i(K_1)_{\mathbb{C}})\left((-i)\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - (-i)G\right)
   \quad \left(\because\ \blkref{finite_sum_of_scalar_multiples}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}-1,\ c \to -i,\ (X_1,\dots,X_r) \to (\sigma_1^z\sigma_2^z,\dots,\sigma_{M_{\mathrm{col}}-1}^z\sigma_{M_{\mathrm{col}}}^z))\right) \\
&= (i(K_1)_{\mathbb{C}})\left((-i)\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - G\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_distributes_over_matrix_difference}\ (m \to 2^{M_{\mathrm{col}}},\ p \to 2^{M_{\mathrm{col}}},\ c \to -i,\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z,\ B \to G)\ \text{, from the right-hand side to the left-hand side}\right) \\
&= \bigl((i(K_1)_{\mathbb{C}})(-i)\bigr)\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - G\right)
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ a \to i(K_1)_{\mathbb{C}},\ b \to -i,\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z - G)\right) \\
&= \bigl(i((K_1)_{\mathbb{C}}(-i))\bigr)\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - G\right)
   \quad \left(\because\ \mathbb{C}\ \text{: associativity of multiplication, }\blkref{complex_numbers_form_a_field}\right) \\
&= \bigl(i((-i)(K_1)_{\mathbb{C}})\bigr)\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - G\right)
   \quad \left(\because\ \mathbb{C}\ \text{: commutativity of multiplication, }\blkref{complex_numbers_form_a_field}\right) \\
&= \bigl((i(-i))(K_1)_{\mathbb{C}}\bigr)\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - G\right)
   \quad \left(\because\ \mathbb{C}\ \text{: associativity of multiplication, }\blkref{complex_numbers_form_a_field}\right) \\
&= \bigl(((-i)i)(K_1)_{\mathbb{C}}\bigr)\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - G\right)
   \quad (\because \mathbb{C}\ \text{multiplication is commutative, }\blkref{complex_numbers_form_a_field}) \\
&= (1_{\mathbb{C}}(K_1)_{\mathbb{C}})\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - G\right)
   \quad (\because \blkref{negative_i_times_i_is_one_in_cc}) \\
&= (K_1)_{\mathbb{C}}\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - G\right)
   \quad \left(\because\ \mathbb{C}\ \text{: multiplicative identity, }\blkref{complex_numbers_form_a_field}\right) \\
&= (K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - (K_1)_{\mathbb{C}}G
   \quad \left(\because\ \blkref{scalar_multiple_distributes_over_matrix_difference}\ (m \to 2^{M_{\mathrm{col}}},\ p \to 2^{M_{\mathrm{col}}},\ c \to (K_1)_{\mathbb{C}},\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z,\ B \to G)\right)
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (real symmetry). As in Step 1, write ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ". First we compute the transposes (",
        ref("def_matrix_transpose"),
        "). For ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        " (when ",
        math(String.raw`m = 1`),
        ", there is no factor before the ",
        math(String.raw`m`),
        "-th factor, and when ",
        math(String.raw`m = M_{\mathrm{col}}`),
        ", there is no factor after the ",
        math(String.raw`m`),
        "-th factor),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sigma_m^x\right)^\top
&= \Bigl(I\boxtimes\cdots\boxtimes\overbrace{\sigma^{x}}^{m\text{th}}\boxtimes\cdots\boxtimes I\Bigr)^\top
   \quad (\because \blkref{def_site_pauli_matrices}\ (k \to m,\ a \to x)) \\
&= I^\top\boxtimes\cdots\boxtimes\overbrace{\left(\sigma^{x}\right)^\top}^{m\text{th}}\boxtimes\cdots\boxtimes I^\top
   \quad (\because \blkref{kronecker_transpose}\ (M \to M_{\mathrm{col}},\ A_m \to \sigma^x,\ A_k \to I\ (k \neq m))) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\left(\sigma^{x}\right)^\top}^{m\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because \blkref{transpose_of_identity_matrix_of_order_two}\ \text{applied simultaneously to the factors other than the}\ m\ \text{-th factor}) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\sigma^{x}}^{m\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because \blkref{transpose_of_pauli_x}\ \text{applied to the}\ m\ \text{-th factor}) \\
&= \sigma_m^x
   \quad (\because \blkref{def_site_pauli_matrices}\ (k \to m,\ a \to x))
\end{aligned}`,
      ),
      paragraph([
        "For ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sigma_m^z\sigma_{m+1}^z\right)^\top
&= \Bigl(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^{z}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)^\top
   \quad (\because \text{the form of } \sigma_m^z\sigma_{m+1}^z \text{ in the Preparation of Step 2}) \\
&= \overbrace{I^\top\boxtimes\cdots\boxtimes I^\top}^{m-1}\boxtimes\left(\sigma^{z}\right)^\top\boxtimes\left(\sigma^{z}\right)^\top\boxtimes\overbrace{I^\top\boxtimes\cdots\boxtimes I^\top}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{kronecker_transpose}\ (M \to M_{\mathrm{col}},\ A_m \to \sigma^z,\ A_{m+1} \to \sigma^z,\ A_k \to I\ (k \neq m, m+1))) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\left(\sigma^{z}\right)^\top\boxtimes\left(\sigma^{z}\right)^\top\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{transpose_of_identity_matrix_of_order_two}\ \text{applied simultaneously to the factors other than the}\ m\ \text{-th and}\ m+1\ \text{-th factors}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^{z}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{transpose_of_pauli_z}\ \text{applied simultaneously to the}\ m\ \text{-th and}\ m+1\ \text{-th factors}) \\
&= \sigma_m^z\sigma_{m+1}^z
   \quad (\because \text{the form of } \sigma_m^z\sigma_{m+1}^z \text{ in the Preparation of Step 2})
\end{aligned}`,
      ),
      paragraph([
        "and for ",
        math(String.raw`G`),
        " (when ",
        math(String.raw`M_{\mathrm{col}} = 2`),
        ", there are no factors from the ",
        math(String.raw`2`),
        "nd factor to the ",
        math(String.raw`M_{\mathrm{col}}-1`),
        "-th factor),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
G^\top
&= \Bigl(\sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)^\top
   \quad (\because \text{the form of } G \text{ in the Preparation of Step 2}) \\
&= \left(\sigma^{y}\right)^\top\boxtimes\overbrace{\left(\sigma^x\right)^\top\boxtimes\cdots\boxtimes\left(\sigma^x\right)^\top}^{M_{\mathrm{col}}-2}\boxtimes\left(\sigma^{y}\right)^\top
   \quad (\because \blkref{kronecker_transpose}\ (M \to M_{\mathrm{col}},\ A_1 \to \sigma^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to \sigma^y)) \\
&= \left(\sigma^{y}\right)^\top\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\left(\sigma^{y}\right)^\top
   \quad (\because \blkref{transpose_of_pauli_x}\ \text{applied simultaneously to factors}\ 2\ \text{through}\ M_{\mathrm{col}}-1\ \text{}) \\
&= \left(-\sigma^{y}\right)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\left(-\sigma^{y}\right)
   \quad (\because \blkref{transpose_of_pauli_y}\ \text{applied simultaneously to factor}\ 1\ \text{and the}\ M_{\mathrm{col}}\ \text{-th factor}) \\
&= \bigl((-1_{\mathbb{C}})\sigma^{y}\bigr)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\bigl((-1_{\mathbb{C}})\sigma^{y}\bigr)
   \quad (\because \blkref{negation_is_scalar_multiple_by_minus_one}\ (m, n \to 2,\ A \to \sigma^y)\ \text{applied simultaneously to factor}\ 1\ \text{and the}\ M_{\mathrm{col}}\ \text{-th factor}) \\
&= (-1_{\mathbb{C}})\Bigl(\sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\bigl((-1_{\mathbb{C}})\sigma^{y}\bigr)\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{, the case}\ r = 1\ \text{}\ (M \to M_{\mathrm{col}},\ j \to 1,\ c \to -1_{\mathbb{C}},\ A_1 \to \sigma^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to (-1_{\mathbb{C}})\sigma^y)) \\
&= (-1_{\mathbb{C}})\Bigl((-1_{\mathbb{C}})\Bigl(\sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{, the case}\ r = 1\ \text{}\ (M \to M_{\mathrm{col}},\ j \to M_{\mathrm{col}},\ c \to -1_{\mathbb{C}},\ A_1 \to \sigma^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to \sigma^y)) \\
&= \bigl((-1_{\mathbb{C}})\cdot(-1_{\mathbb{C}})\bigr)\Bigl(\sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ a \to -1_{\mathbb{C}},\ b \to -1_{\mathbb{C}},\ A \to \sigma^{y}\boxtimes\sigma^x\boxtimes\cdots\boxtimes\sigma^x\boxtimes\sigma^{y})\right) \\
&= 1_{\mathbb{C}}\Bigl(\sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)
   \quad (\because \blkref{minus_one_times_minus_one_is_one_in_cc}) \\
&= \sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ A \to \sigma^{y}\boxtimes\sigma^x\boxtimes\cdots\boxtimes\sigma^x\boxtimes\sigma^{y})\right) \\
&= G
   \quad (\because \text{the form of } G \text{ in the Preparation of Step 2})
\end{aligned}`,
      ),
      paragraph([
        "Using these, we compute the transposes of ",
        math(String.raw`S_2`),
        " and ",
        math(String.raw`S_1^{(+)}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(S_2\right)^\top
&= \Bigl((K_2^*)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x\Bigr)^\top
   \quad (\because \text{the form of } S_2 \text{ in Step 1}) \\
&= (K_2^*)_{\mathbb{C}}\Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x\Bigr)^\top
   \quad \left(\because\ \blkref{transpose_of_matrix_scalar_multiple}\ (m, n \to 2^{M_{\mathrm{col}}},\ c \to (K_2^*)_{\mathbb{C}},\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}}\sigma_\ell^x)\right) \\
&= (K_2^*)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}}\left(\sigma_m^x\right)^\top
   \quad \left(\because\ \blkref{transpose_of_finite_sum_of_matrices}\ (m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ (X_1,\dots,X_r) \to (\sigma_1^x,\dots,\sigma_{M_{\mathrm{col}}}^x))\right) \\
&= (K_2^*)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x
   \quad (\because \text{obtained above: } \left(\sigma_m^x\right)^\top = \sigma_m^x \text{, applied to each term}) \\
&= S_2
   \quad (\because \text{the form of } S_2 \text{ in Step 1})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\left(S_1^{(+)}\right)^\top
&= \Bigl((K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - (K_1)_{\mathbb{C}}G\Bigr)^\top
   \quad (\because \text{the form of } S_1^{(+)} \text{ in Step 2}) \\
&= \Bigl((K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z\Bigr)^\top - \left((K_1)_{\mathbb{C}}G\right)^\top
   \quad \left(\because\ \blkref{transpose_of_matrix_difference}\ (m, p \to 2^{M_{\mathrm{col}}},\ A \to (K_1)_{\mathbb{C}}\textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z,\ B \to (K_1)_{\mathbb{C}}G)\right) \\
&= (K_1)_{\mathbb{C}}\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z\Bigr)^\top - (K_1)_{\mathbb{C}}G^\top
   \quad \left(\because\ \blkref{transpose_of_matrix_scalar_multiple}\ (m, n \to 2^{M_{\mathrm{col}}},\ c \to (K_1)_{\mathbb{C}},\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z \text{ and } A \to G)\ \text{applied at 2 places simultaneously}\right) \\
&= (K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\left(\sigma_m^z\sigma_{m+1}^z\right)^\top - (K_1)_{\mathbb{C}}G^\top
   \quad \left(\because\ \blkref{transpose_of_finite_sum_of_matrices}\ (m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}-1,\ (X_1,\dots,X_r) \to (\sigma_1^z\sigma_2^z,\dots,\sigma_{M_{\mathrm{col}}-1}^z\sigma_{M_{\mathrm{col}}}^z))\right) \\
&= (K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - (K_1)_{\mathbb{C}}G^\top
   \quad (\because \text{obtained above: } \left(\sigma_m^z\sigma_{m+1}^z\right)^\top = \sigma_m^z\sigma_{m+1}^z \text{, applied to each term}) \\
&= (K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - (K_1)_{\mathbb{C}}G
   \quad (\because \text{obtained above: } G^\top = G) \\
&= S_1^{(+)}
   \quad (\because \text{the form of } S_1^{(+)} \text{ in Step 2})
\end{aligned}`,
      ),
      paragraph([
        "Next we check that the entries are real (",
        ref("def_matrix_with_real_entries"),
        "). For ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", by ",
        ref("def_site_pauli_matrices"),
        " (",
        math(String.raw`k \to m,\ a \to x`),
        "), we have ",
        math(String.raw`\sigma_m^x = I\boxtimes\cdots\boxtimes\overbrace{\sigma^{x}}^{m\text{th}}\boxtimes\cdots\boxtimes I`),
        ". Since all entries of the factor ",
        math(String.raw`I`),
        " are real (",
        ref("identity_matrix_of_order_two_has_real_entries"),
        ") and all entries of the factor ",
        math(String.raw`\sigma^x`),
        " are also real (",
        ref("pauli_x_has_real_entries"),
        "), by ",
        ref("kronecker_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`M \to M_{\mathrm{col}},\ A_m \to \sigma^x,\ A_k \to I\ (k \neq m)`),
        "), all entries of ",
        math(String.raw`\sigma_m^x`),
        " are real.",
      ]),
      paragraph([
        "For ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        ", by the form of ",
        math(String.raw`\sigma_m^z\sigma_{m+1}^z`),
        " in the Preparation of Step 2, we have ",
        math(String.raw`\sigma_m^z\sigma_{m+1}^z = \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^{z}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}`),
        ". Since all entries of the factor ",
        math(String.raw`I`),
        " are real (",
        ref("identity_matrix_of_order_two_has_real_entries"),
        ") and all entries of the factor ",
        math(String.raw`\sigma^z`),
        " are also real (",
        ref("pauli_z_has_real_entries"),
        "), by ",
        ref("kronecker_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`M \to M_{\mathrm{col}},\ A_m \to \sigma^z,\ A_{m+1} \to \sigma^z,\ A_k \to I\ (k \neq m, m+1)`),
        "), all entries of ",
        math(String.raw`\sigma_m^z\sigma_{m+1}^z`),
        " are real.",
      ]),
      paragraph([
        "For ",
        math(String.raw`G`),
        " (when ",
        math(String.raw`M_{\mathrm{col}} = 2`),
        ", there are no factors from the ",
        math(String.raw`2`),
        "nd factor to the ",
        math(String.raw`M_{\mathrm{col}}-1`),
        "-th factor), using the ",
        math(String.raw`R^y`),
        " of ",
        ref("def_real_factor_of_pauli_y"),
        ", we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
G
&= \sigma^{y}\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}
   \quad (\because \text{the form of } G \text{ in the Preparation of Step 2}) \\
&= \left(iR^{y}\right)\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\left(iR^{y}\right)
   \quad (\because \blkref{pauli_y_is_i_times_real_factor}\ \text{applied simultaneously to factor}\ 1\ \text{and the}\ M_{\mathrm{col}}\ \text{-th factor}) \\
&= i\Bigl(R^{y}\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\left(iR^{y}\right)\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{, the case}\ r = 1\ \text{}\ (M \to M_{\mathrm{col}},\ j \to 1,\ c \to i,\ A_1 \to R^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to iR^y)) \\
&= i\Bigl(i\Bigl(R^{y}\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes R^{y}\Bigr)\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{, the case}\ r = 1\ \text{}\ (M \to M_{\mathrm{col}},\ j \to M_{\mathrm{col}},\ c \to i,\ A_1 \to R^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to R^y)) \\
&= (i\cdot i)\Bigl(R^{y}\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes R^{y}\Bigr)
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ a \to i,\ b \to i,\ A \to R^{y}\boxtimes\sigma^x\boxtimes\cdots\boxtimes\sigma^x\boxtimes R^{y})\right) \\
&= (-1_{\mathbb{C}})\Bigl(R^{y}\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes R^{y}\Bigr)
   \quad (\because \blkref{i_times_i_is_minus_one_in_cc},\quad -1_{\mathbb{C}}=\iota_{\mathbb{R}\to\mathbb{C}}(-1)\quad (\blkref{inclusion_rr_to_cc}))
\end{aligned}`,
      ),
      paragraph([
        "Since all entries of the factor ",
        math(String.raw`R^y`),
        " are real (",
        ref("real_factor_of_pauli_y_has_real_entries"),
        ") and all entries of the factor ",
        math(String.raw`\sigma^x`),
        " are also real (",
        ref("pauli_x_has_real_entries"),
        "), by ",
        ref("kronecker_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`M \to M_{\mathrm{col}},\ A_1 \to R^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to R^y`),
        "), all entries of ",
        math(String.raw`R^{y}\boxtimes\sigma^x\boxtimes\cdots\boxtimes\sigma^x\boxtimes R^{y}`),
        " are real. By ",
        ref("real_scalar_multiple_of_real_entry_matrix_has_real_entries"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ c \to -1,\ B \to R^{y}\boxtimes\sigma^x\boxtimes\cdots\boxtimes\sigma^x\boxtimes R^{y}`),
        ") and the chain above, all entries of ",
        math(String.raw`G`),
        " are real.",
      ]),
      paragraph([
        "Finally we show that the entries of ",
        math(String.raw`S_2`),
        " and ",
        math(String.raw`S_1^{(+)}`),
        " are real. As seen above, for ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", all entries of ",
        math(String.raw`\sigma_m^x`),
        " are real, so by ",
        ref("finite_sum_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ (X_1,\dots,X_r) \to (\sigma_1^x,\dots,\sigma_{M_{\mathrm{col}}}^x)`),
        "), all entries of ",
        math(String.raw`\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x`),
        " are real. By the form ",
        math(String.raw`S_2 = (K_2^*)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x`),
        " in Step 1 and ",
        ref("real_scalar_multiple_of_real_entry_matrix_has_real_entries"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ c \to K_2^*,\ B \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}}\sigma_\ell^x`),
        "), all entries of ",
        math(String.raw`S_2`),
        " are real.",
      ]),
      paragraph([
        "Likewise, for ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        ", all entries of ",
        math(String.raw`\sigma_m^z\sigma_{m+1}^z`),
        " are real, so by ",
        ref("finite_sum_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}-1,\ (X_1,\dots,X_r) \to (\sigma_1^z\sigma_2^z,\dots,\sigma_{M_{\mathrm{col}}-1}^z\sigma_{M_{\mathrm{col}}}^z)`),
        "; since ",
        math(String.raw`M_{\mathrm{col}} \geq 2`),
        ", we have ",
        math(String.raw`r \geq 1`),
        "), all entries of ",
        math(String.raw`\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z`),
        " are real. Combining this and the realness of the entries of ",
        math(String.raw`G`),
        " seen above with ",
        ref("real_scalar_multiple_of_real_entry_matrix_has_real_entries"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ c \to K_1,\ B \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z`),
        " and ",
        math(String.raw`B \to G`),
        ") applied at 2 places simultaneously, all entries of ",
        math(String.raw`(K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z`),
        " and ",
        math(String.raw`(K_1)_{\mathbb{C}}G`),
        " are real. By the form ",
        math(String.raw`S_1^{(+)} = (K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z - (K_1)_{\mathbb{C}}G`),
        " in Step 2 and ",
        ref("difference_of_real_entry_matrices_has_real_entries"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ A \to (K_1)_{\mathbb{C}}\textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z,\ B \to (K_1)_{\mathbb{C}}G`),
        "), all entries of ",
        math(String.raw`S_1^{(+)}`),
        " are real.",
      ]),
      paragraph([
        "Together with ",
        math(String.raw`\left(S_2\right)^\top = S_2`),
        " and ",
        math(String.raw`\left(S_1^{(+)}\right)^\top = S_1^{(+)}`),
        " shown above, ",
        math(String.raw`S_1^{(+)}`),
        " and ",
        math(String.raw`S_2`),
        " are real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        "). By ",
        ref("real_symmetric_matrix_is_hermitian"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ A \to S_1^{(+)}`),
        " and ",
        math(String.raw`A \to S_2`),
        "), ",
        math(String.raw`S_1^{(+)}`),
        " and ",
        math(String.raw`S_2`),
        " are Hermitian.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。A_1⊗⋯⊗A_M 型の積を <def_kronecker> のクロネッカー積 A_1⊠⋯⊠A_M へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "iK_1H_1^{(±)} と iK_2^*H_2 が厳密に実対称（成分が実かつ転置不変）であることは、M=2,3,4,5 と両符号について数値的にも残差 0 で確認した（sagemath/check/042_claim_constant_c_and_eigenvalues_of_V/check_01_real_symmetric.sage）。",
        "2026-08-15 の式変形統一で、Step 1 の Z_mY_m の鎖と Step 2 の Y_mZ_{m+1} の鎖の先頭行（定義の適用）に欠けていた行末根拠を補った。内容は変えていない。",
        "2026-09-05 の式変形統一で、Step 0 の三つの Pauli 行列積について、段落に置かれていた参照を実際に行列表示を使う各等号の行末へ移した。内容と計算順序は変えていない。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-11-02: Step 1・Step 2 の「スカラー倍の和の分配」「スカラー倍の交換」「スカラー倍の和の分配と交換」「i·(−i) = 1 と分配則」を、finite_sum_of_scalar_multiples・scalar_multiple_distributes_over_matrix_difference・scalar_multiple_is_associative と ℂ の積の結合律・交換律・単位元の 1 行 1 主張に分けた。S_1^{(+)}・S_2 の係数を (iK_1)・(iK_2^*) と括弧で書き、H_1^{(+)} の定義を def_H1_plus で引く。S_1^{(+)} の鎖の「上で得た表示」の行を、和の各項への代入と境界項への代入の 2 行に分けた。",
        "2026-11-03: Step 0 の三つの Pauli 行列積で名前だけの根拠だった「行列積の成分計算」「σ の行列表示」を、mat_mult・pauli_matrix_products・def_matrix_scalar_multiple へのラベル参照と、ℂ の事実（0·z = 0、加法の単位元、z·0 = 0、積の単位元・可換律・結合律、multiply_by_minus_one、(-1)·(-1) = 1）を 1 段に 1 つずつ使う段に割った。σ^zσ^y・σ^yσ^x の鎖は V1_in_Z_Y_epsilon の Step 0 と同じ鎖である。σ^xσ^z の鎖が使う (-i)·i = 1 と (-i)·(-i) = -1 を Step 0 の準備に置き、準備の i·i = -1 を definition_of_cc の積で受けるために i := (0_ℝ,1_ℝ) ∈ ℂ を主張の前置きに書いた（主張の S_1^{(+)}・S_2 の i の帰属も決まる）。Step 0〜Step 2 の鎖の終わりの -i\\,σ を、S_2・S_1^{(+)} の鎖が引く形 (-i)σ に揃えた。主張は変えていない。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: Step 1 の Z_mY_m の鎖が「σ_m^z は σ_j^x (j<m) と可換」「σ_j^xσ_j^x = I」「Step 0」を名前だけで根拠にしていたのを、準備で def_jordan_wigner_Z_matrices・def_jordan_wigner_Y_matrices と site_pauli_prefix_product_kronecker_form により Z_m・Y_m をクロネッカー積で表し、kronecker_product_rule (1)・pauli_matrix_products の σ^xσ^x = I・identity_matrix_is_left_unit_of_mat_mult・Step 0 の σ^zσ^y = (-i)σ^x・kronecker_multilinear・def_site_pauli_matrices を 1 行に 1 つずつ引く 8 行の鎖に直した。Step 1 で I := I_{Mat(2,ℂ)} と置いたので、Step 2 の σ_j^xσ_j^x = I の右辺を I_{Mat(2^{M_col},ℂ)} と書き分けた。もとの「因子を寄せて σ^x の積を消す」道は、σ_1^x⋯σ_{m-1}^x の 2 乗が I であることを引ける主張が本文に無く、因子の並べ替えも一つの行に束ねていたので、既存の主張で閉じるクロネッカー積の道に替えた（global_spin_flip_jordan_wigner_representation の Z_mY_m の鎖と同じ道。Lean の Z_mul_Y_same と 1 対 1）。主張は変えていない。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: Step 2 の Y_mZ_{m+1} の鎖が「相異なる因子どうしは可換」「σ_j^xσ_j^x = I」「Step 0」を名前だけで根拠にしていたのを、Step 1 と同じ道に直した。準備で def_jordan_wigner_Y_matrices・def_jordan_wigner_Z_matrices と site_pauli_prefix_product_kronecker_form により Y_m・Z_{m+1} を、def_site_pauli_matrices・kronecker_product_rule (1)・identity_matrix_is_right_unit_of_mat_mult・identity_matrix_is_left_unit_of_mat_mult により σ_m^zσ_{m+1}^z をクロネッカー積で表し、鎖は kronecker_product_rule (1)・pauli_matrix_products の σ^xσ^x = I・identity_matrix_is_left_unit_of_mat_mult（A → σ^z と A → I の 2 行）・Step 0 の σ^yσ^x = (-i)σ^z・kronecker_multilinear・準備の σ_m^zσ_{m+1}^z の表示を 1 行に 1 つずつ引く 9 行にした（Lean の Y_castSucc_mul_Z_succ と 1 対 1）。主張は変えていない。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: Step 2 の境界項 Y_{M_col}Z_1 の鎖が「Y_{M_col}, Z_1 の定義」「σ_1^z は他の因子と可換」「Step 0」「G の定義」を名前だけで根拠にし、3 行目で σ_1^xσ_1^z = (-i)σ_1^y と (-i) を積の外へ出す段を束ねていたのを、Step 1・Step 2 の内部辺と同じ道に直した。準備で def_jordan_wigner_Y_matrices・def_jordan_wigner_Z_matrices・主張の G の定義と site_pauli_prefix_product_kronecker_form により Y_{M_col}・Z_1・G をクロネッカー積で表し、鎖は kronecker_product_rule (1)・identity_matrix_is_right_unit_of_mat_mult（A → σ^x と A → σ^y の 2 行）・Step 0 の σ^xσ^z = (-i)σ^y・kronecker_multilinear・準備の G の表示を 1 行に 1 つずつ引く 8 行にした（Lean の Y_last_mul_Z_zero と 1 対 1）。主張は変えていない。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: Step 3 の冒頭が σ^x・σ^z の対称性と σ^y の交代性（(σ^y)^⊤ = -σ^y）を根拠なしに述べ、因子の I が転置で変わらないことも使っていたので、新しい主張 transpose_of_pauli_x・transpose_of_pauli_z・transpose_of_pauli_y・transpose_of_identity_matrix_of_order_two（006_Z_Y_anticommutation.ts）を引く形にした。成分が実・純虚数であることの根拠を pauli_matrix_products にした。Step 3 の残り（因子ごとの転置からの σ_m^x・σ_m^zσ_{m+1}^z・G の転置、成分の実性、実係数の和）は散文のままである。主張は変えていない。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: Step 3 が σ_m^x・σ_m^zσ_{m+1}^z・G の転置を「転置で不変」「転置は (-1)^2 = 1 倍なので G^⊤ = G」と名前だけで述べ、kronecker_transpose を言い直した式を (∵ クロネッカー積の転置) で置いていたのを、3 つの鎖に替えた。σ_m^x は def_site_pauli_matrices・kronecker_transpose・transpose_of_identity_matrix_of_order_two・transpose_of_pauli_x・def_site_pauli_matrices の 5 行、σ_m^zσ_{m+1}^z は Step 2 の準備の表示・kronecker_transpose・transpose_of_identity_matrix_of_order_two・transpose_of_pauli_z・準備の表示の 5 行、G は Step 2 の準備の表示・kronecker_transpose・transpose_of_pauli_x・transpose_of_pauli_y・negation_is_scalar_multiple_by_minus_one・kronecker_multilinear 2 回・scalar_multiple_is_associative・(-1)(-1) = 1・scalar_multiple_by_one・準備の表示の 11 行。成分の実性の段（箇条書き）は転置の記述を外しただけで変えていない（主張は不変）。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: Step 3 の成分の実性の箇条書きのうち σ_m^x・σ_m^zσ_{m+1}^z の 2 項目（「σ^x が 1 個、他は I。成分は実」「σ^z が 2 個、他は I。成分は実」）を、def_site_pauli_matrices・Step 2 の準備の表示で因子を並べ、新しい主張 identity_matrix_of_order_two_has_real_entries・pauli_x_has_real_entries・pauli_z_has_real_entries（006_Z_Y_anticommutation.ts）と kronecker_of_real_entry_matrices_has_real_entries を引く 2 段落に替えた。G の段は σ^y の成分の記述をそこへ移して段落にしただけで、論証は変えていない（G の成分の実性の鎖は別に扱う）。主張は変えていない。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: Step 3 の G の成分の実性の段落が「純虚数成分の因子 σ^y がちょうど 2 個なので、成分の積に現れる虚数単位は i^2 = -1 の形でまとまり、成分はすべて実数」と名前だけで述べていたのを、新しい定義 def_real_factor_of_pauli_y と主張 pauli_y_is_i_times_real_factor・real_factor_of_pauli_y_has_real_entries（006_Z_Y_anticommutation.ts）、real_scalar_multiple_of_real_entry_matrix_has_real_entries（002_linear_space_general.ts）を引く形にした。鎖は Step 2 の準備の G の表示・pauli_y_is_i_times_real_factor・kronecker_multilinear 2 回・scalar_multiple_is_associative・i·i = -1・inclusion_rr_to_cc の略記の 7 行で G = (-1)_ℂ(R^y⊠σ^x⊠⋯⊠σ^x⊠R^y) とし、続く段落で kronecker_of_real_entry_matrices_has_real_entries と real_scalar_multiple_of_real_entry_matrix_has_real_entries を引く。主張は変えていない。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: Step 3 の結論が S_1^{(+)}・S_2 の転置での対称性を「実係数の有限和」と名前だけで述べていたのを、新しい主張 transpose_of_matrix_sum・transpose_of_matrix_scalar_multiple・transpose_of_matrix_difference・transpose_of_finite_sum_of_matrices（002_linear_space_general.ts）を引く 2 本の鎖にした。S_2 は Step 1 の表示・transpose_of_matrix_scalar_multiple・transpose_of_finite_sum_of_matrices・(σ_m^x)^⊤ = σ_m^x を各項へ・Step 1 の表示の 5 行、S_1^{(+)} は Step 2 の表示・transpose_of_matrix_difference・transpose_of_matrix_scalar_multiple を 2 箇所・transpose_of_finite_sum_of_matrices・(σ_m^zσ_{m+1}^z)^⊤ を各項へ・G^⊤ = G・Step 2 の表示の 7 行。成分の実性（実係数の和）の段と実対称 ⇒ エルミートの段は散文のままである。主張は変えていない。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: Step 3 の結論が S_1^{(+)}・S_2 の成分の実性を「K_1, K_2^* ∈ ℝ なので、これらの実係数の有限和」と名前だけで述べていたのを、新しい主張 sum_of_real_entry_matrices_has_real_entries・difference_of_real_entry_matrices_has_real_entries・finite_sum_of_real_entry_matrices_has_real_entries（002_linear_space_general.ts）と real_scalar_multiple_of_real_entry_matrix_has_real_entries を引く 2 段落にした。K_1, K_2^* ∈ ℝ を ℂ の係数として (K_1)_ℂ・(K_2^*)_ℂ（inclusion_rr_to_cc の略記）として使うことを主張の前置きに書き、主張と Step 1〜3 の式の係数の位置の K_1・K_2^* をすべて (K_1)_ℂ・(K_2^*)_ℂ と書いた（ℝ の元として引く c → K_1 などはそのまま）。実対称 ⇒ エルミートの段は散文のままである。主張は変えていない。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: Step 3 の最後の文が「def_hermitian_positive_definite の最後の注意より、実対称行列はエルミートである」と、定義の中の主張を引いていたのを、その注意を切り出した定義 def_real_symmetric_complex_matrix と主張 real_symmetric_matrix_is_hermitian（009_eigenvalues_of_V.ts）を引く形にした（n → 2^{M_col}、A → S_1^{(+)} と A → S_2）。主張は変えていない。",
        "2026-11-03（全証明の SageMath 検算）: Step 0 の最後の段落が述べていた相異なるサイトの Pauli 行列の可換性（distinct_site_pauli_matrices_commute）は、Step 1・Step 2 をクロネッカー積の道に替えたあとどの行も使っていないので外した。主張は変えていない。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 並べて書いた積の括弧の付け方が定まっていなかった箇所を直した。主張の G の式を def_finite_product_of_matrices の有限積 G := Π_{j=1}^{M_col}F_j^{(G)}（F_1^{(G)} = σ_1^y、F_j^{(G)} = σ_j^x（2 ≤ j ≤ M_col−1）、F_{M_col}^{(G)} = σ_{M_col}^y）にし（並べて書いた σ_1^yσ_2^xσ_3^x⋯ は M_col = 2, 3 で字面が合わなかった）、M_col ≥ 2（def_H1_plus の範囲）を主張に書いた。Step 1 の準備の Z_m・Y_m の表示を、epsilon_anticommutes_with_jordan_wigner_Z・Z_Y_linearly_independent の Step 3 と同じ「定義の有限積 Π F_j → (k) で因子を σ_j^{a_j} に → site_pauli_prefix_product_kronecker_form → a_j の定義」の 4 行にし、「積は左から掛けたものと読む」の根拠を外した。Step 2 の準備の Y_m・Z_{m+1}・Y_{M_col}・Z_1 の表示は、Step 1 の準備の表示を m を替えて引く形にした（Y_{M_col}・Z_1 は因子の並びの第 1・最後の因子を分けて書く行を足した）。G の表示を a_j^{(G)} と (kG) を置いた同じ 4 行にした。表示の式と鎖の残りは不変。",
        "2026-11-13: Step 0 の三つの Pauli 行列積で σ^x, σ^y, σ^z の成分を引く段落の参照と、鎖の 1 行目・最後の行の根拠（6 行）を、Pauli 行列の積の主張 pauli_matrix_products から、そこから分けた定義 def_pauli_matrices に替えた。σ^xσ^x = I を引く段落と Step 1・Step 2 の行は pauli_matrix_products のまま。式は不変。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: Step 0 の三つの Pauli 行列積の鎖で、左から足す 0_C と右から足す 0_C を「0_C は加法の単位元」の 1 行でまとめて消していた行を、左から足す 0_C（complex_zero_plus_is_original を 2 か所へ）と右から足す 0_C（complex_numbers_form_a_field の加法の単位元を 2 か所へ）の 2 行に分けた。complex_numbers_form_a_field が示すのは z + 0_C = z だけであるため。式の両端は不変。",
        "2026-12-11（Lean の具体版の行列の定義に本文の前提を持たせる点検）: 行や列の数を 2^{M_col} として引く定義と主張（行列の全体、成分がすべて実数であること、実対称、エルミート）は、行や列の数が ℤ_{≥1} の元であることを前提にするのに、本文はその前提を満たす根拠を引いていなかった（仮定の抜け）。証明の冒頭に、行列の大きさ 2^{M_col} が def_power_of_integer の整数の冪 2_ℤ^{M_col} で、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元であることを書いた。主張は変えていない。",
      ],
    },
  },
  {
    id: "evenEigen_definition_sign_flip_U",
    kind: "definition",
    title: { tex: String.raw`\text{The sign-flip matrix } U \text{ (definition)}` },
    labels: ["def_sign_flip_U"],
    lean: ["Ising2D.eFlipFam", "Ising2D.Eflip", "Ising2D.Fflip", "Ising2D.Uflip"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". Using, from ",
        ref("def_pauli_matrices"),
        ", the Pauli matrices of order 2 ",
        math(String.raw`\sigma^x, \sigma^z`),
        ", for ",
        math(String.raw`1 \leq m \leq M_{\mathrm{col}}`),
        ", let",
      ]),
      displayMath(
        String.raw`E_m := \begin{cases}
  \sigma^x & (m\ \text{odd}) \\
  I_{\mathrm{Mat}(2,\mathbb{C})} & (m\ \text{even})
\end{cases}
\in \mathrm{Mat}(2,\mathbb{C})`,
      ),
      paragraph([
        "and, using the Kronecker product of ",
        ref("def_kronecker"),
        ", define",
      ]),
      displayMath(
        String.raw`E := E_1 \boxtimes \cdots \boxtimes E_{M_{\mathrm{col}}}, \qquad
F := \underbrace{\sigma^z \boxtimes \cdots \boxtimes \sigma^z}_{M_{\mathrm{col}}\ \text{factors}}, \qquad
U := E F
\qquad \left(E, F, U \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})\right)`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 sign_flip_conjugation の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。主張 sign_flip_conjugation_minus が同じ式で定め直していた U も、この定義を引く形にした。",
      ],
    },
  },
  {
    id: "eigenvalues_of_V_016_claim_sign_flip_conjugation",
    kind: "claim",
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 18 },
    title: { tex: String.raw`\text{Sign-flip conjugation } U` },
    labels: ["sign_flip_conjugation"],
    lean: ["Ising2D.Uflip_conj_H1plus", "Ising2D.Uflip_conj_H2", "Ising2D.Uflip_conj_S1plus", "Ising2D.Uflip_conj_S2"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`U \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_sign_flip_U"),
        ", ",
        math(String.raw`S_1^{(+)}`),
        " of ",
        ref("def_S1_plus"),
        " and ",
        math(String.raw`S_2`),
        " of ",
        ref("def_S2"),
        ", ",
        math(String.raw`U`),
        " is invertible, and",
      ]),
      displayMath(
        String.raw`U\,S_1^{(+)}\,U^{-1} = -\,S_1^{(+)}, \qquad
U\,S_2\,U^{-1} = -\,S_2`,
      ),
      paragraph([
        "hold. That is, ",
        math(String.raw`U H_1^{(+)} U^{-1} = -H_1^{(+)}`),
        " and ",
        math(String.raw`U H_2 U^{-1} = -H_2`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Step 0 (invertibility). Within the following chain only, we write ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ". For ",
        math(String.raw`1 \leq m \leq M_{\mathrm{col}}`),
        " and ",
        math(String.raw`a \in \{x, z\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma_m^a\sigma_m^a
&= \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^a}^{m\text{th}}\boxtimes\cdots\boxtimes I\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^a}^{m\text{th}}\boxtimes\cdots\boxtimes I\right)
   \quad \left(\because\ \blkref{def_site_pauli_matrices}\right) \\
&= (II)\boxtimes\cdots\boxtimes\overbrace{(\sigma^a\sigma^a)}^{m\text{th}}\boxtimes\cdots\boxtimes(II)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= (II)\boxtimes\cdots\boxtimes\overbrace{I}^{m\text{th}}\boxtimes\cdots\boxtimes(II)
   \quad \left(\because\ \blkref{pauli_matrix_products}\text{: }\sigma^a\sigma^a = I\right) \\
&= I\boxtimes\cdots\boxtimes\overbrace{I}^{m\text{th}}\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\text{ applied simultaneously to the factors other than the }m\text{-th}\right) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (2)}\right)
\end{aligned}`,
      ),
      paragraph([
        "holds (used in Step 1).",
      ]),
      paragraph([
        "We show the invertibility of ",
        math(String.raw`E, F, U`),
        ". For ",
        math(String.raw`1 \leq m \leq M_{\mathrm{col}}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
E_mE_m
&= \sigma^x\sigma^x
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{:}\ E_m\text{, }m\ \text{odd}) \\
&= I_{\mathrm{Mat}(2,\mathbb{C})}
   \quad \left(\because\ \blkref{pauli_matrix_products}\text{: }\sigma^x\sigma^x = I\right)
   \qquad (m\ \text{odd}), \\
E_mE_m
&= I_{\mathrm{Mat}(2,\mathbb{C})}\,I_{\mathrm{Mat}(2,\mathbb{C})}
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{:}\ E_m\text{, }m\ \text{even}) \\
&= I_{\mathrm{Mat}(2,\mathbb{C})}
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right)
   \qquad (m\ \text{even})
\end{aligned}`,
      ),
      paragraph([
        "holds. Within the following chain only, we write ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
FF
&= \left(\sigma^z\boxtimes\cdots\boxtimes\sigma^z\right)\left(\sigma^z\boxtimes\cdots\boxtimes\sigma^z\right)
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{:}\ F) \\
&= (\sigma^z\sigma^z)\boxtimes\cdots\boxtimes(\sigma^z\sigma^z)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= I\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{pauli_matrix_products}\text{: }\sigma^z\sigma^z = I\text{ applied simultaneously to all factors}\right) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (2)}\right), \\
EE
&= \left(E_1\boxtimes\cdots\boxtimes E_{M_{\mathrm{col}}}\right)\left(E_1\boxtimes\cdots\boxtimes E_{M_{\mathrm{col}}}\right)
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{:}\ E) \\
&= (E_1E_1)\boxtimes\cdots\boxtimes(E_{M_{\mathrm{col}}}E_{M_{\mathrm{col}}})
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= I\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{the above }E_mE_m = I\text{ applied simultaneously to all factors}) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (2)}\right)
\end{aligned}`,
      ),
      paragraph([
        "We use ",
        ref("def_invertible_elements_of_R"),
        " with ",
        math(String.raw`M = M_{\mathrm{col}}`),
        ". By the 2 chains above, the pair ",
        math(String.raw`g = F`),
        ", ",
        math(String.raw`h = F`),
        " and the pair ",
        math(String.raw`g = E`),
        ", ",
        math(String.raw`h = E`),
        " satisfy the invertibility condition ",
        math(String.raw`gh = hg = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        ". Hence ",
        math(String.raw`E, F`),
        " are invertible, and by the uniqueness of the inverse, ",
        math(String.raw`F^{-1} = F`),
        " and ",
        math(String.raw`E^{-1} = E`),
        ". Using (ii) of the same definition with ",
        math(String.raw`g_1 = E`),
        " and ",
        math(String.raw`g_2 = F`),
        ", we see that ",
        math(String.raw`U = EF`),
        " is invertible, and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U^{-1}
&= (EF)^{-1}
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{:}\ U) \\
&= F^{-1}E^{-1}
   \quad \left(\because\ \blkref{def_invertible_elements_of_R}\text{ (ii)}\right) \\
&= FE^{-1}
   \quad (\because\ \text{the above }F^{-1} = F) \\
&= FE
   \quad (\because\ \text{the above }E^{-1} = E)
\end{aligned}`,
      ),
      paragraph([
        "Step 1 (conjugation factor by factor). Below, ",
        math(String.raw`WXW^{-1}`),
        " is read as ",
        math(String.raw`(WX)W^{-1}`),
        ". First we compute the conjugations by ",
        math(String.raw`E`),
        " and ",
        math(String.raw`F`),
        " together. Within the following chain only, ",
        math(String.raw`(W, W_1, \dots, W_{M_{\mathrm{col}}})`),
        " is either ",
        math(String.raw`(F, \sigma^z, \dots, \sigma^z)`),
        " or ",
        math(String.raw`(E, E_1, \dots, E_{M_{\mathrm{col}}})`),
        ", and we let ",
        math(String.raw`1 \leq k \leq M_{\mathrm{col}}`),
        ", ",
        math(String.raw`a \in \{x, y, z\}`),
        ", and ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ". By Step 0, ",
        math(String.raw`W^{-1} = W`),
        ". Also, for ",
        math(String.raw`1 \leq m \leq M_{\mathrm{col}}`),
        ", ",
        math(String.raw`W_mW_m = I`),
        " (if ",
        math(String.raw`W = F`),
        ", by ",
        ref("pauli_matrix_products"),
        ": ",
        math(String.raw`\sigma^z\sigma^z = I`),
        "; if ",
        math(String.raw`W = E`),
        ", by Step 0: ",
        math(String.raw`E_mE_m = I`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
W\sigma_k^aW^{-1}
&= \left(W\sigma_k^a\right)W
   \quad (\because\ \text{Step 0: }W^{-1} = W) \\
&= \left(\left(W_1\boxtimes\cdots\boxtimes W_{M_{\mathrm{col}}}\right)\sigma_k^a\right)
   \left(W_1\boxtimes\cdots\boxtimes W_{M_{\mathrm{col}}}\right)
   \quad (\because\ W\ \text{: definition}) \\
&= \left(\left(W_1\boxtimes\cdots\boxtimes W_{M_{\mathrm{col}}}\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^a}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)\right)
   \left(W_1\boxtimes\cdots\boxtimes W_{M_{\mathrm{col}}}\right)
   \quad \left(\because\ \blkref{def_site_pauli_matrices}\right) \\
&= \left((W_1I)\boxtimes\cdots\boxtimes\overbrace{(W_k\sigma^a)}^{k\text{th}}\boxtimes\cdots\boxtimes(W_{M_{\mathrm{col}}}I)\right)
   \left(W_1\boxtimes\cdots\boxtimes W_{M_{\mathrm{col}}}\right)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= \left((W_1I)W_1\right)\boxtimes\cdots\boxtimes\overbrace{\left((W_k\sigma^a)W_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes\left((W_{M_{\mathrm{col}}}I)W_{M_{\mathrm{col}}}\right)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= (W_1W_1)\boxtimes\cdots\boxtimes\overbrace{\left((W_k\sigma^a)W_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes(W_{M_{\mathrm{col}}}W_{M_{\mathrm{col}}})
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\text{ applied simultaneously to the factors other than the }k\text{-th}\right) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\left((W_k\sigma^a)W_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{the above }W_mW_m = I\text{ applied simultaneously to the factors other than the }k\text{-th})
\end{aligned}`,
      ),
      paragraph([
        "We turn the right-hand side back into a product of Pauli matrices at site ",
        math(String.raw`k`),
        ". Within the following chain only, let ",
        math(String.raw`p \in \{x, z\}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^p\sigma^a)\sigma^p\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
&= (II)\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^p\sigma^a)\sigma^p\right)}^{k\text{th}}\boxtimes\cdots\boxtimes(II)
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\text{ applied simultaneously to the factors other than the }k\text{-th}\right) \\
&= \left((II)I\right)\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^p\sigma^a)\sigma^p\right)}^{k\text{th}}\boxtimes\cdots\boxtimes\left((II)I\right)
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\text{ applied simultaneously to the factors other than the }k\text{-th}\right) \\
&= \left((II)\boxtimes\cdots\boxtimes\overbrace{(\sigma^p\sigma^a)}^{k\text{th}}\boxtimes\cdots\boxtimes(II)\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^p}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= \left(\left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^p}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^a}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^p}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= \left(\sigma_k^p\sigma_k^a\right)\sigma_k^p
   \quad \left(\because\ \blkref{def_site_pauli_matrices}\right)
\end{aligned}`,
      ),
      paragraph([
        "If ",
        math(String.raw`k`),
        " is even, then ",
        math(String.raw`E_k = I`),
        ", so the right-hand side of the above chain with ",
        math(String.raw`W = E`),
        " is",
      ]),
      displayMath(
        String.raw`\begin{aligned}
I\boxtimes\cdots\boxtimes\overbrace{\left((E_k\sigma^a)E_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
&= I\boxtimes\cdots\boxtimes\overbrace{\left((I\sigma^a)I\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{:}\ E_k\text{, }k\ \text{even}) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\left(\sigma^aI\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\sigma^a}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\right) \\
&= \sigma_k^a
   \quad \left(\because\ \blkref{def_site_pauli_matrices}\right)
\end{aligned}`,
      ),
      paragraph([
        ".",
      ]),
      paragraph([
        "Next, we swap the order of the product of two Pauli matrices at the same site ",
        math(String.raw`k`),
        ". Within the following chain only, let ",
        math(String.raw`(p, q) \in \{(z, x),\ (y, z),\ (y, x)\}`),
        ", and write ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma_k^p\sigma_k^q
&= \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^p}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^q}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \quad \left(\because\ \blkref{def_site_pauli_matrices}\right) \\
&= (II)\boxtimes\cdots\boxtimes\overbrace{(\sigma^p\sigma^q)}^{k\text{th}}\boxtimes\cdots\boxtimes(II)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= I\boxtimes\cdots\boxtimes\overbrace{(\sigma^p\sigma^q)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\text{ applied simultaneously to the factors other than the }k\text{-th}\right) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\left(-(\sigma^q\sigma^p)\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{pauli_matrix_products}\text{: }\sigma^p\sigma^q = -\,\sigma^q\sigma^p\right) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\left((-1_{\mathbb{C}})(\sigma^q\sigma^p)\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\right) \\
&= (-1_{\mathbb{C}})\left(I\boxtimes\cdots\boxtimes\overbrace{(\sigma^q\sigma^p)}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \quad \left(\because\ \blkref{kronecker_multilinear}\text{: linearity in the }k\text{-th factor}\right) \\
&= (-1_{\mathbb{C}})\left((II)\boxtimes\cdots\boxtimes\overbrace{(\sigma^q\sigma^p)}^{k\text{th}}\boxtimes\cdots\boxtimes(II)\right)
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\text{ applied simultaneously to the factors other than the }k\text{-th}\right) \\
&= (-1_{\mathbb{C}})\left(\left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^q}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^p}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)\right)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= (-1_{\mathbb{C}})\left(\sigma_k^q\sigma_k^p\right)
   \quad \left(\because\ \blkref{def_site_pauli_matrices}\right) \\
&= -\left(\sigma_k^q\sigma_k^p\right)
   \quad \left(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\right)
\end{aligned}`,
      ),
      paragraph([
        "By the chain for ",
        math(String.raw`W\sigma_k^aW^{-1}`),
        " (",
        math(String.raw`W = F`),
        "), the chain for ",
        math(String.raw`(\sigma_k^p\sigma_k^a)\sigma_k^p`),
        " (",
        math(String.raw`p = z`),
        "), the chain for ",
        math(String.raw`\sigma_k^p\sigma_k^q`),
        " (",
        math(String.raw`(p, q) = (z, x)`),
        " and ",
        math(String.raw`(y, z)`),
        "), and ",
        math(String.raw`\sigma_m^z\sigma_m^z = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " of Step 0, we obtain",
      ]),
      displayMath(
        String.raw`\begin{aligned}
F\sigma_k^x F^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^z\sigma^x)\sigma^z\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{the above }W\sigma_k^aW^{-1}\text{ chain with }W = F\text{, }a = x\text{}) \\
&= \left(\sigma_k^z\sigma_k^x\right)\sigma_k^z
   \quad (\because\ \text{the above }(\sigma_k^p\sigma_k^a)\sigma_k^p\text{ chain with }p = z\text{, }a = x\text{}) \\
&= \left(-\left(\sigma_k^x\sigma_k^z\right)\right)\sigma_k^z
   \quad (\because\ \text{the above }\sigma_k^p\sigma_k^q\text{ chain with }(p, q) = (z, x)\text{}) \\
&= -\left(\left(\sigma_k^x\sigma_k^z\right)\sigma_k^z\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\right) \\
&= -\left(\sigma_k^x\left(\sigma_k^z\sigma_k^z\right)\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right) \\
&= -\left(\sigma_k^x\, I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\right)
   \quad (\because\ \text{Step 0: }\sigma_m^z\sigma_m^z = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\text{ with }m = k\text{}) \\
&= -\sigma_k^x
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\right), \\
F\sigma_k^y F^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^z\sigma^y)\sigma^z\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{the above }W\sigma_k^aW^{-1}\text{ chain with }W = F\text{, }a = y\text{}) \\
&= \left(\sigma_k^z\sigma_k^y\right)\sigma_k^z
   \quad (\because\ \text{the above }(\sigma_k^p\sigma_k^a)\sigma_k^p\text{ chain with }p = z\text{, }a = y\text{}) \\
&= \sigma_k^z\left(\sigma_k^y\sigma_k^z\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right) \\
&= \sigma_k^z\left(-\left(\sigma_k^z\sigma_k^y\right)\right)
   \quad (\because\ \text{the above }\sigma_k^p\sigma_k^q\text{ chain with }(p, q) = (y, z)\text{}) \\
&= -\left(\sigma_k^z\left(\sigma_k^z\sigma_k^y\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\right) \\
&= -\left(\left(\sigma_k^z\sigma_k^z\right)\sigma_k^y\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right) \\
&= -\left(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\sigma_k^y\right)
   \quad (\because\ \text{Step 0: }\sigma_m^z\sigma_m^z = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\text{ with }m = k\text{}) \\
&= -\sigma_k^y
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right), \\
F\sigma_k^z F^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^z\sigma^z)\sigma^z\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{the above }W\sigma_k^aW^{-1}\text{ chain with }W = F\text{, }a = z\text{}) \\
&= \left(\sigma_k^z\sigma_k^z\right)\sigma_k^z
   \quad (\because\ \text{the above }(\sigma_k^p\sigma_k^a)\sigma_k^p\text{ chain with }p = z\text{, }a = z\text{}) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\sigma_k^z
   \quad (\because\ \text{Step 0: }\sigma_m^z\sigma_m^z = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\text{ with }m = k\text{}) \\
&= \sigma_k^z
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right)
\end{aligned}`,
      ),
      paragraph([
        "By the chain for ",
        math(String.raw`W\sigma_k^aW^{-1}`),
        " (",
        math(String.raw`W = E`),
        "), the chain for the case that ",
        math(String.raw`k`),
        " is even, the chain for ",
        math(String.raw`(\sigma_k^p\sigma_k^a)\sigma_k^p`),
        " (",
        math(String.raw`p = x`),
        "), the chain for ",
        math(String.raw`\sigma_k^p\sigma_k^q`),
        " (",
        math(String.raw`(p, q) = (y, x)`),
        " and ",
        math(String.raw`(z, x)`),
        "), and ",
        math(String.raw`\sigma_m^x\sigma_m^x = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " of Step 0, the first formula holds if ",
        math(String.raw`k`),
        " is even, and the second to fourth formulas hold if ",
        math(String.raw`k`),
        " is odd.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
E\sigma_k^aE^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((E_k\sigma^a)E_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{the above }W\sigma_k^aW^{-1}\text{ chain with }W = E\text{})\\
&= \sigma_k^a
   \quad (\because\ \text{the above chain for the case that }k\text{ is even})
   \qquad (k\ \text{even}),\\
E\sigma_k^xE^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((E_k\sigma^x)E_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{the above }W\sigma_k^aW^{-1}\text{ chain with }W = E\text{, }a = x\text{})\\
&= I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^x\sigma^x)\sigma^x\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{:}\ E_k\text{, }k\ \text{odd})\\
&= \left(\sigma_k^x\sigma_k^x\right)\sigma_k^x
   \quad (\because\ \text{the above }(\sigma_k^p\sigma_k^a)\sigma_k^p\text{ chain with }p = x\text{, }a = x\text{})\\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\sigma_k^x
   \quad (\because\ \text{Step 0: }\sigma_m^x\sigma_m^x = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\text{ with }m = k\text{})\\
&= \sigma_k^x
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right),\\
E\sigma_k^yE^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((E_k\sigma^y)E_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{the above }W\sigma_k^aW^{-1}\text{ chain with }W = E\text{, }a = y\text{})\\
&= I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^x\sigma^y)\sigma^x\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{:}\ E_k\text{, }k\ \text{odd})\\
&= \left(\sigma_k^x\sigma_k^y\right)\sigma_k^x
   \quad (\because\ \text{the above }(\sigma_k^p\sigma_k^a)\sigma_k^p\text{ chain with }p = x\text{, }a = y\text{})\\
&= \sigma_k^x\left(\sigma_k^y\sigma_k^x\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right)\\
&= \sigma_k^x\left(-\left(\sigma_k^x\sigma_k^y\right)\right)
   \quad (\because\ \text{the above }\sigma_k^p\sigma_k^q\text{ chain with }(p, q) = (y, x)\text{})\\
&= -\left(\sigma_k^x\left(\sigma_k^x\sigma_k^y\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\right)\\
&= -\left(\left(\sigma_k^x\sigma_k^x\right)\sigma_k^y\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right)\\
&= -\left(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\sigma_k^y\right)
   \quad (\because\ \text{Step 0: }\sigma_m^x\sigma_m^x = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\text{ with }m = k\text{})\\
&= -\sigma_k^y
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right),\\
E\sigma_k^zE^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((E_k\sigma^z)E_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{the above }W\sigma_k^aW^{-1}\text{ chain with }W = E\text{, }a = z\text{})\\
&= I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^x\sigma^z)\sigma^x\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{:}\ E_k\text{, }k\ \text{odd})\\
&= \left(\sigma_k^x\sigma_k^z\right)\sigma_k^x
   \quad (\because\ \text{the above }(\sigma_k^p\sigma_k^a)\sigma_k^p\text{ chain with }p = x\text{, }a = z\text{})\\
&= \sigma_k^x\left(\sigma_k^z\sigma_k^x\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right)\\
&= \sigma_k^x\left(-\left(\sigma_k^x\sigma_k^z\right)\right)
   \quad (\because\ \text{the above }\sigma_k^p\sigma_k^q\text{ chain with }(p, q) = (z, x)\text{})\\
&= -\left(\sigma_k^x\left(\sigma_k^x\sigma_k^z\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\right)\\
&= -\left(\left(\sigma_k^x\sigma_k^x\right)\sigma_k^z\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right)\\
&= -\left(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\sigma_k^z\right)
   \quad (\because\ \text{Step 0: }\sigma_m^x\sigma_m^x = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\text{ with }m = k\text{})\\
&= -\sigma_k^z
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right)
\end{aligned}`,
      ),
      paragraph([
        "We compose these 2. For ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
UXU^{-1}
&= \left((EF)X\right)U^{-1}
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{:}\ U) \\
&= \left((EF)X\right)(FE)
   \quad (\because\ \text{Step 0: }U^{-1} = FE) \\
&= \left(E(FX)\right)(FE)
   \quad \left(\because\ \blkref{mat_mult_associative}\right) \\
&= \left(\left(E(FX)\right)F\right)E
   \quad \left(\because\ \blkref{mat_mult_associative}\right) \\
&= \left(E\left((FX)F\right)\right)E
   \quad \left(\because\ \blkref{mat_mult_associative}\right) \\
&= \left(E\left((FX)F^{-1}\right)\right)E
   \quad (\because\ \text{Step 0: }F^{-1} = F) \\
&= \left(E\left((FX)F^{-1}\right)\right)E^{-1}
   \quad (\because\ \text{Step 0: }E^{-1} = E) \\
&= E\left(FXF^{-1}\right)E^{-1}
   \quad (\because\ \text{the reading at the beginning of Step 1: }WXW^{-1} = (WX)W^{-1})
\end{aligned}`,
      ),
      paragraph([
        "holds. Into this composition chain we substitute the 3 formulas for ",
        math(String.raw`F\sigma_k^aF^{-1}`),
        " above and the 4 formulas for ",
        math(String.raw`E\sigma_k^aE^{-1}`),
        " above.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U\sigma_k^x U^{-1}
&= E\left(F\sigma_k^xF^{-1}\right)E^{-1}
   \quad (\because\ \text{the above composition chain with }X = \sigma_k^x\text{}) \\
&= E\left(-\sigma_k^x\right)E^{-1}
   \quad (\because\ \text{the above }F\sigma_k^xF^{-1} = -\sigma_k^x) \\
&= \left(-\left(E\sigma_k^x\right)\right)E^{-1}
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\right) \\
&= -\left(\left(E\sigma_k^x\right)E^{-1}\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\right) \\
&= -\sigma_k^x
   \quad (\because\ \text{the above }E\sigma_k^aE^{-1}\text{, first formula (}k\text{ even, }a = x\text{) and second formula (}k\text{ odd)}), \\
U\sigma_k^y U^{-1}
&= E\left(F\sigma_k^yF^{-1}\right)E^{-1}
   \quad (\because\ \text{the above composition chain with }X = \sigma_k^y\text{}) \\
&= E\left(-\sigma_k^y\right)E^{-1}
   \quad (\because\ \text{the above }F\sigma_k^yF^{-1} = -\sigma_k^y) \\
&= \left(-\left(E\sigma_k^y\right)\right)E^{-1}
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\right) \\
&= -\left(\left(E\sigma_k^y\right)E^{-1}\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\right) \\
&= \begin{cases}-\left(-\sigma_k^y\right) & (k\ \text{odd}) \\ -\sigma_k^y & (k\ \text{even})\end{cases}
   \quad (\because\ \text{the above }E\sigma_k^aE^{-1}\text{, third formula (}k\text{ odd) and first formula (}k\text{ even, }a = y\text{)}) \\
&= \begin{cases}\sigma_k^y & (k\ \text{odd}) \\ -\sigma_k^y & (k\ \text{even})\end{cases}
   \quad \left(\because\ k\ \text{odd, by }\blkref{matrix_double_negation}\right), \\
U\sigma_k^z U^{-1}
&= E\left(F\sigma_k^zF^{-1}\right)E^{-1}
   \quad (\because\ \text{the above composition chain with }X = \sigma_k^z\text{}) \\
&= E\sigma_k^zE^{-1}
   \quad (\because\ \text{the above }F\sigma_k^zF^{-1} = \sigma_k^z) \\
&= \begin{cases}-\sigma_k^z & (k\ \text{odd}) \\ \sigma_k^z & (k\ \text{even})\end{cases}
   \quad (\because\ \text{the above }E\sigma_k^aE^{-1}\text{, fourth formula (}k\text{ odd) and first formula (}k\text{ even, }a = z\text{)})
\end{aligned}`,
      ),
      paragraph([
        "Step 2 (action on ",
        math(String.raw`Z_m`),
        " and ",
        math(String.raw`Y_m`),
        "). Since ",
        math(String.raw`U`),
        " is invertible by Step 0, we use ",
        ref("conjugation_is_ring_homomorphism"),
        " with ",
        math(String.raw`n = 2^{M_{\mathrm{col}}}`),
        ", ",
        math(String.raw`B = U`),
        " (",
        math(String.raw`UXU^{-1}`),
        " is read as ",
        math(String.raw`(UX)U^{-1}`),
        "). For ",
        math(String.raw`r \in \mathbb{Z}_{\geq 0}`),
        ", ",
        math(String.raw`0 \leq r \leq M_{\mathrm{col}}`),
        ", define ",
        math(String.raw`P_r \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " by",
      ]),
      displayMath(
        String.raw`P_0 := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}, \qquad
P_{r+1} := P_r\,\sigma_{r+1}^x \quad (0 \leq r < M_{\mathrm{col}})`,
      ),
      paragraph([
        "(",
        math(String.raw`P_r`),
        " is the product ",
        math(String.raw`\sigma_1^x\cdots\sigma_r^x`),
        " read from the left). In ",
        ref("def_jordan_wigner_Z_matrices"),
        " and ",
        ref("def_jordan_wigner_Y_matrices"),
        ", the products in ",
        math(String.raw`Z_m = \sigma_1^x\cdots\sigma_{m-1}^x\,\sigma_m^z`),
        " and ",
        math(String.raw`Y_m = \sigma_1^x\cdots\sigma_{m-1}^x\,\sigma_m^y`),
        " are likewise read from the left, so ",
        math(String.raw`Z_m = P_{m-1}\sigma_m^z`),
        " and ",
        math(String.raw`Y_m = P_{m-1}\sigma_m^y`),
        " (for ",
        math(String.raw`m = 1`),
        ": by ",
        ref("def_jordan_wigner_Z_matrices"),
        " in the case ",
        math(String.raw`m=1`),
        ", ",
        math(String.raw`Z_1=\sigma_1^z`),
        "; by ",
        ref("identity_matrix_is_left_unit_of_mat_mult"),
        " (",
        math(String.raw`A\to\sigma_1^z`),
        ") applied from the right-hand side to the left-hand side, ",
        math(String.raw`\sigma_1^z=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\sigma_1^z`),
        "; and by the definition of ",
        math(String.raw`P_0`),
        ", ",
        math(String.raw`I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}=P_0`),
        "; hence ",
        math(String.raw`Z_1=P_0\sigma_1^z`),
        ". Similarly, ",
        math(String.raw`Y_1=P_0\sigma_1^y`),
        "). First, for ",
        math(String.raw`r \in \mathbb{Z}_{\geq 0}`),
        ", ",
        math(String.raw`0 \leq r \leq M_{\mathrm{col}}`),
        ", we show",
      ]),
      displayMath(
        String.raw`UP_rU^{-1} = \begin{cases}P_r & (r\ \text{even}) \\ -P_r & (r\ \text{odd})\end{cases}`,
      ),
      paragraph([
        "by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
UP_0U^{-1}
&= U\,I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,U^{-1}
   \quad (\because\ P_0\ \text{: definition}) \\
&= T_U\left(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{ (}B=U\text{)}\right) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
   \quad \left(\because\ \blkref{conjugation_is_ring_homomorphism}\text{: unitality}\right) \\
&= P_0
   \quad (\because\ P_0\ \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "holds (",
        math(String.raw`0`),
        " is even). Suppose that, for ",
        math(String.raw`0 \leq r < M_{\mathrm{col}}`),
        ", it holds for ",
        math(String.raw`r`),
        "; then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
UP_{r+1}U^{-1}
&= U\left(P_r\sigma_{r+1}^x\right)U^{-1}
   \quad (\because\ P_{r+1}\ \text{: definition}) \\
&= T_U\left(P_r\sigma_{r+1}^x\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{ (}B=U\text{)}\right) \\
&= T_U(P_r)\,T_U\left(\sigma_{r+1}^x\right)
   \quad \left(\because\ \blkref{conjugation_is_ring_homomorphism}\text{: multiplicativity}\right) \\
&= \left(UP_rU^{-1}\right)\left(U\sigma_{r+1}^xU^{-1}\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{ (}B=U\text{)}\right) \\
&= \left(UP_rU^{-1}\right)\left(-\sigma_{r+1}^x\right)
   \quad (\because\ \text{Step 1: }U\sigma_k^xU^{-1} = -\sigma_k^x\text{ with }k = r+1\text{}) \\
&= -\left(\left(UP_rU^{-1}\right)\sigma_{r+1}^x\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\right) \\
&= \begin{cases}-\left(P_r\sigma_{r+1}^x\right) & (r\ \text{even}) \\ -\left(\left(-P_r\right)\sigma_{r+1}^x\right) & (r\ \text{odd})\end{cases}
   \quad (\because\ \text{induction hypothesis}) \\
&= \begin{cases}-\left(P_r\sigma_{r+1}^x\right) & (r\ \text{even}) \\ -\left(-\left(P_r\sigma_{r+1}^x\right)\right) & (r\ \text{odd})\end{cases}
   \quad \left(\because\ r\ \text{odd, by }\blkref{negation_factors_out_of_left_factor}\right) \\
&= \begin{cases}-\left(P_r\sigma_{r+1}^x\right) & (r\ \text{even}) \\ P_r\sigma_{r+1}^x & (r\ \text{odd})\end{cases}
   \quad \left(\because\ r\ \text{odd, by }\blkref{matrix_double_negation}\right) \\
&= \begin{cases}-P_{r+1} & (r\ \text{even}) \\ P_{r+1} & (r\ \text{odd})\end{cases}
   \quad (\because\ P_{r+1}\ \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "and if ",
        math(String.raw`r`),
        " is even then ",
        math(String.raw`r+1`),
        " is odd, and if ",
        math(String.raw`r`),
        " is odd then ",
        math(String.raw`r+1`),
        " is even, so it also holds for ",
        math(String.raw`r+1`),
        ". Using this with ",
        math(String.raw`r = m-1`),
        " (",
        math(String.raw`1 \leq m \leq M_{\mathrm{col}}`),
        "; if ",
        math(String.raw`m`),
        " is odd then ",
        math(String.raw`m-1`),
        " is even, and if ",
        math(String.raw`m`),
        " is even then ",
        math(String.raw`m-1`),
        " is odd), we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U Z_m U^{-1}
&= U\left(P_{m-1}\sigma_m^z\right)U^{-1}
   \quad \left(\because\ \blkref{def_jordan_wigner_Z_matrices}\text{ and }P_{m-1}\ \text{: definition}\right) \\
&= T_U\left(P_{m-1}\sigma_m^z\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{ (}B=U\text{)}\right) \\
&= T_U(P_{m-1})\,T_U\left(\sigma_m^z\right)
   \quad \left(\because\ \blkref{conjugation_is_ring_homomorphism}\text{: multiplicativity}\right) \\
&= \left(UP_{m-1}U^{-1}\right)\left(U\sigma_m^zU^{-1}\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{ (}B=U\text{)}\right) \\
&= \begin{cases}P_{m-1}\left(U\sigma_m^zU^{-1}\right) & (m\ \text{odd}) \\ \left(-P_{m-1}\right)\left(U\sigma_m^zU^{-1}\right) & (m\ \text{even})\end{cases}
   \quad (\because\ \text{the above }UP_rU^{-1}\text{ with }r = m-1\text{}) \\
&= \begin{cases}P_{m-1}\left(-\sigma_m^z\right) & (m\ \text{odd}) \\ \left(-P_{m-1}\right)\sigma_m^z & (m\ \text{even})\end{cases}
   \quad (\because\ \text{Step 1: }U\sigma_k^zU^{-1}\text{ with }k = m\text{}) \\
&= \begin{cases}-\left(P_{m-1}\sigma_m^z\right) & (m\ \text{odd}) \\ \left(-P_{m-1}\right)\sigma_m^z & (m\ \text{even})\end{cases}
   \quad \left(\because\ m\ \text{odd, by }\blkref{negation_factors_out_of_right_factor}\right) \\
&= -\left(P_{m-1}\sigma_m^z\right)
   \quad \left(\because\ m\ \text{even, by }\blkref{negation_factors_out_of_left_factor}\right) \\
&= -\,Z_m
   \quad \left(\because\ \blkref{def_jordan_wigner_Z_matrices}\text{ and }P_{m-1}\ \text{: definition}\right), \\
U Y_m U^{-1}
&= U\left(P_{m-1}\sigma_m^y\right)U^{-1}
   \quad \left(\because\ \blkref{def_jordan_wigner_Y_matrices}\text{ and }P_{m-1}\ \text{: definition}\right) \\
&= T_U\left(P_{m-1}\sigma_m^y\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{ (}B=U\text{)}\right) \\
&= T_U(P_{m-1})\,T_U\left(\sigma_m^y\right)
   \quad \left(\because\ \blkref{conjugation_is_ring_homomorphism}\text{: multiplicativity}\right) \\
&= \left(UP_{m-1}U^{-1}\right)\left(U\sigma_m^yU^{-1}\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{ (}B=U\text{)}\right) \\
&= \begin{cases}P_{m-1}\left(U\sigma_m^yU^{-1}\right) & (m\ \text{odd}) \\ \left(-P_{m-1}\right)\left(U\sigma_m^yU^{-1}\right) & (m\ \text{even})\end{cases}
   \quad (\because\ \text{the above }UP_rU^{-1}\text{ with }r = m-1\text{}) \\
&= \begin{cases}P_{m-1}\sigma_m^y & (m\ \text{odd}) \\ \left(-P_{m-1}\right)\left(-\sigma_m^y\right) & (m\ \text{even})\end{cases}
   \quad (\because\ \text{Step 1: }U\sigma_k^yU^{-1}\text{ with }k = m\text{}) \\
&= \begin{cases}P_{m-1}\sigma_m^y & (m\ \text{odd}) \\ -\left(P_{m-1}\left(-\sigma_m^y\right)\right) & (m\ \text{even})\end{cases}
   \quad \left(\because\ m\ \text{even, by }\blkref{negation_factors_out_of_left_factor}\right) \\
&= \begin{cases}P_{m-1}\sigma_m^y & (m\ \text{odd}) \\ -\left(-\left(P_{m-1}\sigma_m^y\right)\right) & (m\ \text{even})\end{cases}
   \quad \left(\because\ m\ \text{even, by }\blkref{negation_factors_out_of_right_factor}\right) \\
&= P_{m-1}\sigma_m^y
   \quad \left(\because\ m\ \text{even, by }\blkref{matrix_double_negation}\right) \\
&= Y_m
   \quad \left(\because\ \blkref{def_jordan_wigner_Y_matrices}\text{ and }P_{m-1}\ \text{: definition}\right)
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (action on ",
        math(String.raw`H_1^{(+)}`),
        " and ",
        math(String.raw`H_2`),
        "). The expressions ",
        math(String.raw`H_1^{(+)} = \sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1`),
        " of ",
        ref("def_H1_plus"),
        " and ",
        math(String.raw`H_2 = \sum_{m=1}^{M_{\mathrm{col}}}Z_mY_m`),
        " of ",
        ref("def_H2"),
        " are both finite sums of terms each of which is the product of one ",
        math(String.raw`Y`),
        " and one ",
        math(String.raw`Z`),
        ", with coefficients ",
        math(String.raw`1`),
        " or ",
        math(String.raw`-1`),
        ". As in Step 2, ",
        math(String.raw`UXU^{-1}`),
        " is read as ",
        math(String.raw`(UX)U^{-1}`),
        ". For ",
        math(String.raw`j, k \in \{1, \dots, M_{\mathrm{col}}\}`),
        ", by Step 2,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U\left(Y_j Z_k\right)U^{-1}
&= T_U\left(Y_j Z_k\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\right) \\
&= T_U(Y_j)\,T_U(Z_k)
   \quad \left(\because\ \blkref{conjugation_is_ring_homomorphism}\text{: multiplicativity}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\right) \\
&= \left(U Y_j U^{-1}\right)\left(U Z_k U^{-1}\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\right) \\
&= Y_j(-Z_k)
   \quad (\because\ \text{Step 2: }UY_mU^{-1}=Y_m\text{ with }m = j\text{, and }UZ_mU^{-1}=-\,Z_m\text{ with }m = k\text{}) \\
&= -\,(Y_j Z_k)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ p \to 2^{M_{\mathrm{col}}},\ A \to Y_j,\ B \to Z_k)\right), \\
U\left(Z_j Y_j\right)U^{-1}
&= T_U\left(Z_j Y_j\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\right) \\
&= T_U(Z_j)\,T_U(Y_j)
   \quad \left(\because\ \blkref{conjugation_is_ring_homomorphism}\text{: multiplicativity}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\right) \\
&= \left(U Z_j U^{-1}\right)\left(U Y_j U^{-1}\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\right) \\
&= (-Z_j)Y_j
   \quad (\because\ \text{Step 2: }UZ_mU^{-1}=-\,Z_m\text{ and }UY_mU^{-1}=Y_m\text{ with }m = j\text{}) \\
&= -\,(Z_j Y_j)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ p \to 2^{M_{\mathrm{col}}},\ A \to Z_j,\ B \to Y_j)\right)
\end{aligned}`,
      ),
      paragraph([
        "holds. For ",
        math(String.raw`H_2`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U H_2 U^{-1}
&= U\Bigl(\sum_{m=1}^{M_{\mathrm{col}}} Z_mY_m\Bigr)U^{-1}
   \quad \left(\because\ \blkref{def_H2}\right) \\
&= T_U\Bigl(\sum_{m=1}^{M_{\mathrm{col}}} Z_mY_m\Bigr)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\right) \\
&= \sum_{m=1}^{M_{\mathrm{col}}} T_U\left(Z_mY_m\right)
   \quad \left(\because\ \blkref{matrix_conjugation_preserves_finite_sum}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U,\ r \to M_{\mathrm{col}},\ (X_1,\dots,X_r) \to (Z_1Y_1,\dots,Z_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}}))\right) \\
&= \sum_{m=1}^{M_{\mathrm{col}}} U\left(Z_mY_m\right)U^{-1}
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\text{ applied to each term}\right) \\
&= \sum_{m=1}^{M_{\mathrm{col}}} \left(-\,(Z_mY_m)\right)
   \quad (\because\ \text{the above }U(Z_jY_j)U^{-1} = -\,(Z_jY_j)\text{ applied to each term with }j = m\text{}) \\
&= -\sum_{m=1}^{M_{\mathrm{col}}} Z_mY_m
   \quad \left(\because\ \blkref{finite_sum_of_negated_matrices}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ (X_1,\dots,X_r) \to (Z_1Y_1,\dots,Z_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}}))\right) \\
&= -\,H_2
   \quad \left(\because\ \blkref{def_H2}\right)
\end{aligned}`,
      ),
      paragraph([
        "holds. For ",
        math(String.raw`H_1^{(+)}`),
        ", by the assumption ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " of the claim, ",
        math(String.raw`M_{\mathrm{col}}-1 \in \mathbb{Z}_{\geq 1}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U H_1^{(+)} U^{-1}
&= U\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1\Bigr)U^{-1}
   \quad \left(\because\ \blkref{def_H1_plus}\right) \\
&= T_U\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1\Bigr)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\right) \\
&= T_U\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}\Bigr) - T_U\left(Y_{M_{\mathrm{col}}}Z_1\right)
   \quad \left(\because\ \blkref{matrix_conjugation_preserves_difference}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U,\ X \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1} Y_\ell Z_{\ell+1},\ W \to Y_{M_{\mathrm{col}}}Z_1)\right) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1} T_U\left(Y_mZ_{m+1}\right) - T_U\left(Y_{M_{\mathrm{col}}}Z_1\right)
   \quad \left(\because\ \blkref{matrix_conjugation_preserves_finite_sum}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U,\ r \to M_{\mathrm{col}}-1,\ (X_1,\dots,X_r) \to (Y_1Z_2,\dots,Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}}))\right) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1} U\left(Y_mZ_{m+1}\right)U^{-1} - U\left(Y_{M_{\mathrm{col}}}Z_1\right)U^{-1}
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{: definition of }T_B\text{}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\text{ applied to each term and to the subtracted term}\right) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1} \left(-\,(Y_mZ_{m+1})\right) - \left(-\,(Y_{M_{\mathrm{col}}}Z_1)\right)
   \quad (\because\ \text{the above }U(Y_jZ_k)U^{-1} = -\,(Y_jZ_k)\text{ applied to each term with }j = m\text{, }k = m+1\text{, and to the subtracted term with }j = M_{\mathrm{col}}\text{, }k = 1\text{}) \\
&= \Bigl(-\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}\Bigr) - \left(-\,(Y_{M_{\mathrm{col}}}Z_1)\right)
   \quad \left(\because\ \blkref{finite_sum_of_negated_matrices}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}-1,\ (X_1,\dots,X_r) \to (Y_1Z_2,\dots,Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}}))\right) \\
&= -\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1\Bigr)
   \quad \left(\because\ \blkref{difference_of_negated_matrices}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1} Y_\ell Z_{\ell+1},\ B \to Y_{M_{\mathrm{col}}}Z_1)\right) \\
&= -\,H_1^{(+)}
   \quad \left(\because\ \blkref{def_H1_plus}\right)
\end{aligned}`,
      ),
      paragraph(["holds."]),
      paragraph([
        "Step 4 (rewriting in terms of ",
        math(String.raw`S_1^{(+)}, S_2`),
        "). We have ",
        math(String.raw`S_1^{(+)} = i(K_1)_{\mathbb{C}}H_1^{(+)}`),
        " and ",
        math(String.raw`S_2 = i(K_2^*)_{\mathbb{C}}H_2`),
        " (",
        ref("def_S1_plus"),
        ", ",
        ref("def_S2"),
        "). ",
        math(String.raw`i(K_1)_{\mathbb{C}}, i(K_2^*)_{\mathbb{C}} \in \mathbb{C}`),
        " are scalars. From Step 3,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U S_1^{(+)} U^{-1}
&= \bigl(U\,(i(K_1)_{\mathbb{C}}H_1^{(+)})\bigr)U^{-1}
   \quad \left(\because\ \blkref{def_S1_plus}\text{: }S_1^{(+)}:=i(K_1)_{\mathbb{C}}H_1^{(+)}\right) \\
&= \bigl((i(K_1)_{\mathbb{C}})(UH_1^{(+)})\bigr)U^{-1}
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\right) \\
&= (i(K_1)_{\mathbb{C}})\bigl((UH_1^{(+)})U^{-1}\bigr)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\right) \\
&= (i(K_1)_{\mathbb{C}})\bigl(-H_1^{(+)}\bigr)
   \quad (\because\ \text{Step 3: }UH_1^{(+)}U^{-1}=-H_1^{(+)}) \\
&= -\bigl((i(K_1)_{\mathbb{C}})H_1^{(+)}\bigr)
   \quad \left(\because\ \blkref{scalar_multiple_of_negated_matrix}\right) \\
&= -\,S_1^{(+)}
   \quad \left(\because\ \blkref{def_S1_plus}\text{: }S_1^{(+)}:=i(K_1)_{\mathbb{C}}H_1^{(+)}\right), \\
U S_2 U^{-1}
&= \bigl(U\,(i(K_2^*)_{\mathbb{C}}H_2)\bigr)U^{-1}
   \quad \left(\because\ \blkref{def_S2}\text{: }S_2:=i(K_2^*)_{\mathbb{C}}H_2\right) \\
&= \bigl((i(K_2^*)_{\mathbb{C}})(UH_2)\bigr)U^{-1}
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\right) \\
&= (i(K_2^*)_{\mathbb{C}})\bigl((UH_2)U^{-1}\bigr)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\right) \\
&= (i(K_2^*)_{\mathbb{C}})\bigl(-H_2\bigr)
   \quad (\because\ \text{Step 3: }UH_2U^{-1}=-H_2) \\
&= -\bigl((i(K_2^*)_{\mathbb{C}})H_2\bigr)
   \quad \left(\because\ \blkref{scalar_multiple_of_negated_matrix}\right) \\
&= -\,S_2
   \quad \left(\because\ \blkref{def_S2}\text{: }S_2:=i(K_2^*)_{\mathbb{C}}H_2\right)
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`K_1, K_2^* > 0`),
        ", we have ",
        math(String.raw`i(K_1)_{\mathbb{C}}, i(K_2^*)_{\mathbb{C}} \neq 0`),
        "; hence, conversely, from the equalities for ",
        math(String.raw`S`),
        " the equalities for ",
        math(String.raw`H`),
        " also follow, and the two are equivalent.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: Step 3 の項の鎖の根拠「Step 2 の UY_jU^{-1} = +Y_j」（本文に単項の + の定義が無い）を「Step 2 の UY_mU^{-1} = Y_m を m = j で」に直し、項の鎖の j, k ∈ {1, …, M_col} を宣言した。" +
          "Step 3 の鎖が引く主張（negation_factors_out_of_left_factor・negation_factors_out_of_right_factor・matrix_conjugation_preserves_difference・matrix_conjugation_preserves_finite_sum・finite_sum_of_negated_matrices・difference_of_negated_matrices）の変数の置き方を、行末の (A → …, B → …) の形に揃えた（主張の B と Step 3 の B = U、主張の行数 m と和の添字 m が衝突していたため。行列の大きさ 2^{M_col} も書き、有限和の項は (X_1, …, X_r) → (…) の列で、和の値を置く変数の添字は ℓ で書いた）。conjugation_is_ring_homomorphism の T_B の定義と乗法性の行も (n → 2^{M_col}, B → U) の形にした。Step 2 の前の段落「以下、共役が ℂ 線型で積を保つこと（…）を繰り返し使う」は、Step 2・Step 3 の各行がその性質をラベル参照で引くようになったので削った。主張は変えていない。",
        "2026-11-02: Step 3 の「共役の ℂ 線型性より UH_1^{(+)}U^{-1} = −H_1^{(+)}」（名前だけの根拠）を、def_H1_plus・T_B の定義・matrix_conjugation_preserves_difference・matrix_conjugation_preserves_finite_sum（r = M_col−1 ≥ 1、X_m = Y_mZ_{m+1}）・T_B の定義を各項と引く項に・上の U(Y_jZ_k)U^{-1} = −(Y_jZ_k)・finite_sum_of_negated_matrices・difference_of_negated_matrices・def_H1_plus の 9 行の鎖にした。主張は変えていない。" +
          "Lean の対応は Ising2D.H1plus_eq_sub（Lean の lastSign 付きの和を def_H1_plus の差の形へ）・Ising2D.Uflip_conj_YZ（項の鎖）・Ising2D.Uflip_conj_H1plus（M = r+2 の場合の calc の 9 段。conj_sub_tensorPow・conj_finite_sum_tensorPow・neg_finite_sum_tensorPow・neg_sub_neg_tensorPow）。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_21_sign_flip_step3_H1plus_chain.sage。",
        "2026-11-02: Step 3 の「共役の ℂ 線型性より UH_2U^{-1} = −H_2」（名前だけの根拠）を、def_H2・conjugation_is_ring_homomorphism の T_B の定義・matrix_conjugation_preserves_finite_sum（r = M_col、X_m = Z_mY_m）・T_B の定義を各項に・上の U(Z_jY_j)U^{-1} = −(Z_jY_j)・finite_sum_of_negated_matrices・def_H2 の 7 行の鎖にした。Step 3 冒頭の H_2 の出典も iH_is_real_symmetric の Step 1 から def_H2 に替えた。H_1^{(+)} の鎖は差の項を含むので別に扱う。主張は変えていない。" +
          "Lean の対応は Ising2D.Uflip_conj_ZY（項の鎖）・Ising2D.Uflip_conj_H2（M = r+1 の場合の calc の 7 段。conj_finite_sum_tensorPow・neg_finite_sum_tensorPow）。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_20_sign_flip_step3_H2_chain.sage。",
        "2026-11-02: Step 2 の「Step 1 を Z_m の各因子に適用」「符号は因子ごとの符号の積」「m の偶奇ごとに符号を計算」の名前だけの根拠を、P_0 := I・P_{r+1} := P_rσ_{r+1}^x（積 σ_1^x⋯σ_r^x を左から読む）と置いて UP_rU^{-1} を r の偶奇で P_r・−P_r と書く帰納法（conjugation_is_ring_homomorphism の T_B の定義・単位性・乗法性、Step 1 の Uσ_k^xU^{-1} = −σ_k^x、negation_factors_out_of_right_factor・negation_factors_out_of_left_factor・matrix_double_negation）と、" +
          "Z_m = P_{m−1}σ_m^z・Y_m = P_{m−1}σ_m^y から T_B の定義と乗法性で因子ごとの共役に割り、m の偶奇で場合分けして符号を 1 行ずつ外へ出す鎖にした。(−1)^{m−1} のような ℂ の冪は使わない（本文に ℂ の冪の定義が無く、符号の反転だけで足りる）。conjugation_is_ring_homomorphism を B = U で使う宣言を Step 3 から Step 2 へ移した。主張は変えていない。" +
          "Lean の対応は Ising2D.Uflip_conj_xString_zero・Uflip_conj_xString_succ・Uflip_conj_xString_parity・Uflip_conj_xString_of_even・Uflip_conj_xString_of_odd（P_r の帰納法）・Uflip_conj_Z・Uflip_conj_Y（Z_m・Y_m の鎖）。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_19_sign_flip_step2_Z_Y_chains.sage。",
        "2026-11-02: Step 1 の合成の段（UXU^{-1} = E(FXF^{-1})E^{-1} を断りなく使い、(∵ F による共役の計算)・(∵ E による共役の場合分け) の名前だけの根拠で、代入と符号の外出しを 1 行にまとめていた）を、" +
          "U の定義・Step 0 の U^{-1} = FE・mat_mult_associative 3 回・Step 0 の F^{-1} = F・E^{-1} = E の合成の鎖と、a ごとに F の式・negation_factors_out_of_right_factor・negation_factors_out_of_left_factor・E の式（k の偶奇）を 1 行ずつ引く鎖にした。" +
          "k 奇数の Uσ_k^yU^{-1} = −(−σ_k^y) を σ_k^y に戻す段のために主張 matrix_double_negation（−(−A) = A）を 002 章に足した。Step 2 の「Step 1 の第 1 式」「第 2・第 3 式」は、Step 1 に E の鎖の第 1〜4 式もあって曖昧なので、式で指すようにした。主張は変えていない。" +
          "Lean の対応は Ising2D.Uflip_conj_eq_Eflip_conj_Fflip_conj（合成の鎖）・Uflip_conj_sigmaX_eq_neg・Uflip_conj_sigmaY_of_even・Uflip_conj_sigmaY_of_odd・Uflip_conj_sigmaZ_of_even・Uflip_conj_sigmaZ_of_odd（Lean の (k : ℕ) 偶数が人手の k 奇数）と matrix_double_negation の具体版 neg_neg_matrix。" +
          "数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_18_sign_flip_step1_composition_chains.sage、sagemath/check/matrix_double_negation/。",
        "2026-11-02: E・F を σ_m^x・σ_m^z の行列の積から、サイトごとの因子 E_m（m 奇数なら σ^x、偶数なら I）・σ^z のクロネッカー積 E := E_1⊠⋯⊠E_{M_col}、F := σ^z⊠⋯⊠σ^z に定義し直した（同じ行列である）。" +
          "Step 0 の「可逆行列の有限積も可逆」（参照も鎖も無かった）を、E_mE_m = I の 2 行の鎖、FF = I・EE = I の 4 行の鎖（kronecker_product_rule (1)・pauli_matrix_products / E_mE_m = I・kronecker_product_rule (2)）、def_invertible_elements_of_R の逆元の一意性による F^{-1} = F・E^{-1} = E、同じ定義の (ii) による U^{-1} = F^{-1}E^{-1} = FE^{-1} = FE の鎖にした。" +
          "Step 1 の F・E の鎖の 1 行目「k 以外のサイトの因子は可換」「k が奇数なら第 k 因子だけが効く」「k が偶数なら E の全因子と可換」を、W ∈ {E, F} についての Wσ_k^aW^{-1} = I⊠⋯⊠((W_kσ^a)W_k)⊠⋯⊠I の 7 行の鎖、p ∈ {x, z} についての I⊠⋯⊠((σ^pσ^a)σ^p)⊠⋯⊠I = (σ_k^pσ_k^a)σ_k^p の 5 行の鎖、k 偶数の 4 行の鎖へのラベル参照つきの段に替え、(σ^z)^{-1} = σ^z・(σ^x)^{-1} = σ^x の名残を Step 0 の W^{-1} = W に替えた。主張は変えていない。" +
          "Lean の対応は Ising2D.eFlipFam_mul_self・Fflip_mul_self・Eflip_mul_self・Uflip_mul_inv・UflipInv_mul（Uflip := Eflip * Fflip、UflipInv := Fflip * Eflip）、siteProd_conj_siteOp・siteProd_update_conj_eq_siteOp・siteProd_update_eFlipFam_conj_of_odd・Fflip_conj_siteOp・Eflip_conj_siteOp_of_even・Eflip_conj_siteOp_of_odd・Fflip_conj_sigmaX/Y/Z・Eflip_conj_sigmaX/Y/Z_of_even。" +
          "数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_16_sign_flip_step0_E_F_U_invertibility_chains.sage・check_17_sign_flip_step1_W_conjugation_chains.sage。",
        "2026-11-02: Step 1 の Eσ_k^aE^{-1}（k 奇数、a ∈ {x, y, z}）の名前だけの根拠「パウリ行列の積」5 行を、1 行目の積を (σ_k^xσ_k^a)σ_k^x と括弧付きで書き、" +
          "a = x は Step 0 の σ_m^xσ_m^x = I と identity_matrix_is_left_unit_of_mat_mult の 2 行、a = y, z は mat_mult_associative で σ_k^x(σ_k^aσ_k^x) に組み替えて σ_k^pσ_k^q の鎖（(p, q) = (y, x) を足した）・negation_factors_out_of_right_factor・mat_mult_associative・Step 0・identity_matrix_is_left_unit_of_mat_mult の 6 行にした。" +
          "pauli_matrix_products の σ^yσ^x = −σ^xσ^y・σ^zσ^x = −σ^xσ^z をそのままの向きで使う。主張は変えていない。Lean の対応は Ising2D.sigmaY_mul_sigmaX_site・sigmaX_sigmaX_sigmaX_site・sigmaX_sigmaY_sigmaX_site・sigmaX_sigmaZ_sigmaX_site。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_15_sign_flip_step1_E_conjugation_chains.sage。",
        "2026-11-02: Step 1 の Fσ_k^yF^{-1} の名前だけの根拠「パウリ行列の積」2 行を、mat_mult_associative で (σ_k^zσ_k^y)σ_k^z を σ_k^z(σ_k^yσ_k^z) に組み替え、" +
          "σ_k^zσ_k^x の鎖を (p, q) ∈ {(z, x), (y, z)} の σ_k^pσ_k^q = −(σ_k^qσ_k^p) に一般化したものを (y, z) で使い、negation_factors_out_of_right_factor・mat_mult_associative・Step 0・identity_matrix_is_left_unit_of_mat_mult の鎖にした（p, q は Step 1 冒頭と E の段落の a, b と別の文字）。" +
          "pauli_matrix_products の σ^yσ^z = −σ^zσ^y をそのままの向きで使うので、行列の二重の符号反転は要らない。主張は変えていない。Lean の対応は Ising2D.siteOp_mul_of_anticomm・sigmaY_mul_sigmaZ_site・sigmaZ_sigmaY_sigmaZ_site。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_14_sign_flip_step1_F_conjugation_sigma_y_chain.sage。",
        "2026-11-02: Step 0 の σ_m^xσ_m^x = I・σ_m^zσ_m^z = I（名前だけの根拠「パウリ行列の積」、I に添字なし）を、a ∈ {x, z} について def_site_pauli_matrices・kronecker_product_rule (1)・pauli_matrix_products・identity_matrix_is_left_unit_of_mat_mult・kronecker_product_rule (2) の 5 行の鎖にした。Lean の対応は Ising2D.sigmaX_mul_sigmaX_site・Ising2D.sigmaZ_mul_sigmaZ_site（ClaimSignFlipConjugation.lean）。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_12_sign_flip_step0_site_square_chains.sage。",
        "2026-11-02: Step 3 の「共役は積を保つ」2 か所を conjugation_is_ring_homomorphism の T_B の定義と乗法性の 3 行に、Step 4 の「S の定義かつ共役はスカラー倍を保つ」2 か所を S の定義・scalar_multiple_factors_out_of_right_factor・scalar_multiple_factors_out_of_left_factor・Step 3・scalar_multiple_of_negated_matrix・S の定義の 6 行に割った。UXU^{-1} を (UX)U^{-1} と読むことを Step 3 に書いた。Lean の対応は Ising2D.Uflip_conj_mul（Conjugation.T_mul の特殊化）・Ising2D.Uflip_conj_S1plus・Ising2D.Uflip_conj_S2。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_11_sign_flip_step3_step4_conjugation_chains.sage。",
        "2026-11-02: Step 3 の符号を積の外へ出す 2 段を negation_factors_out_of_right_factor・negation_factors_out_of_left_factor へのラベル参照にした。Lean の対応は Ising2D.Uflip_conj_H1・Ising2D.Uflip_conj_H2 の mul_neg_matrix_tensorPow・neg_mul_matrix_tensorPow。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_09_sign_flip_step3_chains.sage（QQ(i) の厳密計算）。",
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "この U は M の偶奇によらず両方の符号 (±) について働く。M=2,3,4,5,6 と両符号で残差 0 を数値確認した（sagemath/check/042_claim_constant_c_and_eigenvalues_of_V/check_02_sign_flip_conjugation.sage）。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-11-13: 主張の文で σ^x, σ^z を引く出典を、Pauli 行列の積の主張 pauli_matrix_products から、そこから分けた定義 def_pauli_matrices に替えた。Step 0・Step 1 で σ^aσ^a = I・反可換を引く行は pauli_matrix_products のまま。式は不変。",
      ],
    },
  },
  {
    id: "freeenergy_definition_Theta_delta_M",
    kind: "definition",
    origin: { path: "structured-latex/content/012_free_energy.ts", ordinal: 7 },
    title: { tex: String.raw`\theta^{(\delta)}_{M_{\mathrm{col}},\mu}` },
    labels: ["def_Theta_delta_M"],
    lean: ["Ising2D.tagPoint"],
    statement: [
      paragraph([
        "From ",
        ref("def_theta_tilde"),
        ", we use the shorthand ",
        math(String.raw`a_{\mathbb R}\ (a \in \mathbb{Z})`),
        " for the inclusion of the integers into the real numbers. For ",
        math(String.raw`\delta \in [0,1)`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\mu \in \{1,\dots,M_{\mathrm{col}}\} \subset \mathbb{Z}`),
        ", let",
      ]),
      displayMath(
        String.raw`\theta^{(\delta)}_{M_{\mathrm{col}},\mu} := \frac{2\pi\left(\mu_{\mathbb R}-\delta\right)}{(M_{\mathrm{col}})_{\mathbb R}} \in \mathbb{R}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R} \geq 2_{\mathbb R} > 0_{\mathbb R}`),
        ", the fraction is defined. Since ",
        math(String.raw`\delta \in [0,1) \subset \mathbb{R}`),
        " and the expression contains ",
        math(String.raw`\pi \in \mathbb{R}`),
        " (the number pi of ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        "), the value lives in ",
        math(String.raw`\mathbb{R}`),
        ". It is a family indexed by ",
        math(String.raw`\mu`),
        ", consisting of ",
        math(String.raw`M_{\mathrm{col}}`),
        " real numbers, and is not treated as a set.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-10-31: もとは onsager_free_energy_expression の statement の中で Λ^{(δ)}_M と一緒に定義していた。Λ の定義とは別に、定理の証明と max_eigenvalue_of_V_plus_simple の証明がこの集合を使うので、独立した定義へ分けた。",
        "2026-11-03: 集合 Θ^{(δ)}_{M_col} = {2π(μ−δ)/M_col | μ = 1,…,M_col} の定義から、μ で添字づけた実数の族 θ^{(δ)}_{M_col,μ} の定義へ改めた。Λ^{(δ)}_{M_col} が集合 Θ の上の和を使っていたが、本文に有限集合の上の和を定めるブロックが無く、使う側（max_eigenvalue_of_V_plus_simple (1)・onsager_free_energy_expression）は元が相異なることを示して添字 μ の和へ付け替えていた。Λ を添字の和（def_finite_sum_of_real_numbers）で定めれば付け替えが要らず、Lean の LambdaM（tagPoint δ M μ の Finset.Icc 1 M の上の和）とも一致する。Λ の値は変わらない（元が相異なるので）。",
        "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: π を real_cos_sin_and_pi_used_without_proof の円周率と書いた。",
      ],
    },
  },
  {
    id: "freeenergy_definition_Lambda_delta_M",
    kind: "definition",
    origin: { path: "structured-latex/content/012_free_energy.ts", ordinal: 7 },
    title: { tex: String.raw`\Lambda^{(\delta)}_{M_{\mathrm{col}}}` },
    labels: ["def_Lambda_delta_M"],
    lean: ["Ising2D.LambdaM"],
    statement: [
      paragraph([
        "From ",
        ref("def_transfer_matrix"),
        " we take ",
        math(String.raw`K_2 \in \mathbb{R}_{>0}`),
        ", from ",
        ref("def_gamma_theta"),
        " we take ",
        math(String.raw`\gamma : \mathbb{R} \to \mathbb{R}_{\geq 0}`),
        ", and from ",
        ref("def_Theta_delta_M"),
        " we take ",
        math(String.raw`\theta^{(\delta)}_{M_{\mathrm{col}},\mu}`),
        ". For ",
        math(String.raw`\delta \in [0,1)`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", let",
      ]),
      displayMath(
        String.raw`\Lambda^{(\delta)}_{M_{\mathrm{col}}} := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma\bigl(\theta^{(\delta)}_{M_{\mathrm{col}},\mu}\bigr)\right)`,
      ),
      paragraph([
        "The sum is the finite sum of ",
        ref("def_finite_sum_of_real_numbers"),
        " (",
        math(String.raw`m \to M_{\mathrm{col}},\ r_j \to \gamma\bigl(\theta^{(\delta)}_{M_{\mathrm{col}},j}\bigr)`),
        "). Since ",
        math(String.raw`K_2 > 0`),
        ", ",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2}`),
        " is the positive real number of ",
        ref("def_second_transfer_matrix_prefactor"),
        ", and ",
        math(String.raw`\Lambda^{(\delta)}_{M_{\mathrm{col}}} \in \mathbb{R}`),
        " (it lives in ",
        math(String.raw`\mathbb{R}`),
        " because ",
        math(String.raw`\gamma`),
        " is a value of the real function ",
        math(String.raw`\mathrm{arccosh}`),
        ", and the expression consists of values of ",
        math(String.raw`\exp`),
        " and a product of real numbers).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-10-31: もとは onsager_free_energy_expression の statement の中で定義していた。固有値問題の章（max_eigenvalue_of_V_plus_simple）と c_plus_equals_Lambda_half_integer が定義だけを使うために閉形式の定理を参照していたので、独立した定義へ分けた。",
        "2026-11-03: 和を集合 Θ^{(δ)}_{M_col} の上の和から、def_Theta_delta_M の族 θ^{(δ)}_{M_col,μ} の添字 μ = 1,…,M_col の和（def_finite_sum_of_real_numbers）に改めた（理由は def_Theta_delta_M の注記）。値は変わらない。",
      ],
    },
  },
  {
    id: "evenEigen_002_claim_check_number_operator_idempotent",
    kind: "claim",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 4 },
    title: { tex: String.raw`\check{n}_\mu^2 = \check{n}_\mu` },
    labels: ["check_number_operator_idempotent"],
    lean: ["Ising2D.CheckFermiSetup.nOp_mul_self", "Ising2D.CheckFermiSetup.nOp_sq", "Ising2D.CheckFermiSetup.ann_sq", "Ising2D.CheckFermiSetup.cre_sq", "Ising2D.CheckFermiSetup.ann_add_self_eq_zero", "Ising2D.CheckFermiSetup.cre_add_self_eq_zero", "Ising2D.CheckFermiSetup.ann_mul_cre", "Ising2D.CheckFermiSetup.cre_ann_add_ann_cre_eq_one"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        " (",
        ref("def_check_index_set"),
        "),",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \check\psi_\mu^\dagger\check\psi_\mu^\dagger = O,
\qquad \check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_{M_{\mathrm{col}}+1-\mu} = O`),
        ],
        [
          math(String.raw`\text{(2)}\quad \check\psi_{M_{\mathrm{col}}+1-\mu}\,\check\psi_\mu^\dagger = I - \check{n}_\mu`),
        ],
        [math(String.raw`\text{(3)}\quad \check{n}_\mu^2 = \check{n}_\mu`)],
      ]),
      paragraph([
        "Here ",
        math(String.raw`O, I \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " are the zero matrix (",
        ref("def_zero_matrix"),
        ") and the identity matrix (",
        ref("def_identity_matrix"),
        "), and ",
        math(String.raw`\check{n}_\mu^2`),
        " is the power of ",
        ref("def_exp"),
        " (1).",
      ]),
    ],
    proof: [
      paragraph([
        "(1) In ",
        ref("anticommutator_of_check_psi"),
        ", taking the first formula with ",
        math(String.raw`\nu \to \mu`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\psi_\mu^\dagger\check\psi_\mu^\dagger + \check\psi_\mu^\dagger\check\psi_\mu^\dagger
&= \left[\check\psi_\mu^\dagger, \check\psi_\mu^\dagger\right]_+
   \quad \left(\because\ \blkref{def_matrix_anticommutator}\ (n \to 2^{M_{\mathrm{col}}},\ X, W \to \check\psi_\mu^\dagger)\ \text{from the right-hand side to the left-hand side}\right) \\
&= O
   \quad \left(\because\ \blkref{anticommutator_of_check_psi}\ \text{(first formula)}\ (\nu \to \mu)\right)
\end{aligned}`,
      ),
      paragraph([
        "so, applying ",
        ref("matrix_sum_with_itself_zero_implies_zero"),
        " with ",
        math(String.raw`m, p \to 2^{M_{\mathrm{col}}},\ X \to \check\psi_\mu^\dagger\check\psi_\mu^\dagger`),
        ", we obtain ",
        math(String.raw`\check\psi_\mu^\dagger\check\psi_\mu^\dagger = O`),
        ". Since ",
        math(String.raw`M_{\mathrm{col}}+1-\mu \in \check{\mathcal{M}}`),
        " (",
        ref("def_check_index_set"),
        " (2)), taking both indices in the third formula to be ",
        math(String.raw`M_{\mathrm{col}}+1-\mu`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_{M_{\mathrm{col}}+1-\mu}
  +\check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_{M_{\mathrm{col}}+1-\mu}
&= \left[\check\psi_{M_{\mathrm{col}}+1-\mu},\check\psi_{M_{\mathrm{col}}+1-\mu}\right]_+
   \quad \left(\because\ \blkref{def_matrix_anticommutator}\ (n \to 2^{M_{\mathrm{col}}},\ X, W \to \check\psi_{M_{\mathrm{col}}+1-\mu})\ \text{from the right-hand side to the left-hand side}\right) \\
&= O
   \quad \left(\because\ \blkref{anticommutator_of_check_psi}\ \text{(third formula)}\ (\mu, \nu \to M_{\mathrm{col}}+1-\mu)\right)
\end{aligned}`,
      ),
      paragraph([
        "so, applying ",
        ref("matrix_sum_with_itself_zero_implies_zero"),
        " with ",
        math(String.raw`m, p \to 2^{M_{\mathrm{col}}},\ X \to \check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_{M_{\mathrm{col}}+1-\mu}`),
        ", we obtain ",
        math(String.raw`\check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_{M_{\mathrm{col}}+1-\mu} = O`),
        ".",
      ]),
      paragraph([
        "(2) In ",
        ref("anticommutator_of_check_psi"),
        ", taking the second formula with ",
        math(String.raw`\nu \to M_{\mathrm{col}}+1-\mu`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu}
 +\check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_\mu^\dagger
&= \left[\check\psi_\mu^\dagger, \check\psi_{M_{\mathrm{col}}+1-\mu}\right]_+
   \quad \left(\because\ \blkref{def_matrix_anticommutator}\ (n \to 2^{M_{\mathrm{col}}},\ X \to \check\psi_\mu^\dagger,\ W \to \check\psi_{M_{\mathrm{col}}+1-\mu})\ \text{from the right-hand side to the left-hand side}\right) \\
&= \delta_{M_{\mathrm{col}}+1-\mu,\,M_{\mathrm{col}}+1-\mu}\,I
   \quad \left(\because\ \blkref{anticommutator_of_check_psi}\ \text{(second formula)}\ (\nu \to M_{\mathrm{col}}+1-\mu)\right) \\
&= 1_{\mathbb{C}}\,I
   \quad \left(\because\ \blkref{def_kronecker_delta}\ (n \to M_{\mathrm{col}},\ i, j \to M_{\mathrm{col}}+1-\mu)\ \text{in the case}\ i = j\ \text{}\right) \\
&= I
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I)\right)
\end{aligned}`,
      ),
      paragraph([
        "holds (since we restricted to ",
        math(String.raw`\check{\mathcal{M}}`),
        ", no computation with congruences is needed). Hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_\mu^\dagger
&= I-\check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu}
   \quad \left(\because\ \blkref{matrix_summand_from_sum_equation}\ (m,p \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu},\ B \to \check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_\mu^\dagger,\ C \to I)\ \text{and the preceding chain}\right) \\
&= I-\check n_\mu
   \quad (\because \check{n}_\mu\ \text{: definition; }\blkref{def_check_number_operator})
\end{aligned}`,
      ),
      paragraph(["(3) Using (1) and (2),"]),
      displayMath(
        String.raw`\begin{aligned}
\check{n}_\mu^2
&= \check{n}_\mu^1\,\check{n}_\mu
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^m A\ (m \to 1,\ A \to \check{n}_\mu)\right) \\
&= \left(\check{n}_\mu^0\,\check{n}_\mu\right)\check{n}_\mu
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^m A\ (m \to 0,\ A \to \check{n}_\mu)\right) \\
&= \left(I\,\check{n}_\mu\right)\check{n}_\mu
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\ (A \to \check{n}_\mu)\right) \\
&= \check{n}_\mu\,\check{n}_\mu
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu)\right) \\
&= \left(\check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu}\right)\left(\check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad (\because \check{n}_\mu\ \text{: definition; }\blkref{def_check_number_operator}) \\
&= \check\psi_\mu^\dagger\left(\check\psi_{M_{\mathrm{col}}+1-\mu}\left(\check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu}\right)\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\mu^\dagger,\ B \to \check\psi_{M_{\mathrm{col}}+1-\mu},\ C \to \check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu})\right) \\
&= \check\psi_\mu^\dagger\left(\left(\check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_\mu^\dagger\right)\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_{M_{\mathrm{col}}+1-\mu},\ B \to \check\psi_\mu^\dagger,\ C \to \check\psi_{M_{\mathrm{col}}+1-\mu})\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check\psi_\mu^\dagger\left(\left(I - \check{n}_\mu\right)\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad (\because \text{(2)}) \\
&= \check\psi_\mu^\dagger\left(\left(I + \left(-\check{n}_\mu\right)\right)\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to \check{n}_\mu)\right) \\
&= \check\psi_\mu^\dagger\left(I\check\psi_{M_{\mathrm{col}}+1-\mu} + \left(-\check{n}_\mu\right)\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to -\check{n}_\mu,\ C \to \check\psi_{M_{\mathrm{col}}+1-\mu})\right) \\
&= \check\psi_\mu^\dagger\left(\check\psi_{M_{\mathrm{col}}+1-\mu} + \left(-\check{n}_\mu\right)\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_{M_{\mathrm{col}}+1-\mu})\right) \\
&= \check\psi_\mu^\dagger\left(\check\psi_{M_{\mathrm{col}}+1-\mu} + \left(-\left(\check{n}_\mu\check\psi_{M_{\mathrm{col}}+1-\mu}\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to \check\psi_{M_{\mathrm{col}}+1-\mu})\right) \\
&= \check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu} + \check\psi_\mu^\dagger\left(-\left(\check{n}_\mu\check\psi_{M_{\mathrm{col}}+1-\mu}\right)\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\mu^\dagger,\ B \to \check\psi_{M_{\mathrm{col}}+1-\mu},\ C \to -(\check{n}_\mu\check\psi_{M_{\mathrm{col}}+1-\mu}))\right) \\
&= \check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu} + \left(-\left(\check\psi_\mu^\dagger\left(\check{n}_\mu\check\psi_{M_{\mathrm{col}}+1-\mu}\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\mu^\dagger,\ B \to \check{n}_\mu\check\psi_{M_{\mathrm{col}}+1-\mu})\right) \\
&= \check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu} - \check\psi_\mu^\dagger\left(\check{n}_\mu\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu},\ B \to \check\psi_\mu^\dagger(\check{n}_\mu\check\psi_{M_{\mathrm{col}}+1-\mu}))\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{n}_\mu - \check\psi_\mu^\dagger\left(\check{n}_\mu\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad (\because \check{n}_\mu\ \text{: definition; }\blkref{def_check_number_operator}) \\
&= \check{n}_\mu - \check\psi_\mu^\dagger\left(\left(\check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu}\right)\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad (\because \check{n}_\mu\ \text{: definition; }\blkref{def_check_number_operator}) \\
&= \check{n}_\mu - \check\psi_\mu^\dagger\left(\check\psi_\mu^\dagger\left(\check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_{M_{\mathrm{col}}+1-\mu}\right)\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\mu^\dagger,\ B \to \check\psi_{M_{\mathrm{col}}+1-\mu},\ C \to \check\psi_{M_{\mathrm{col}}+1-\mu})\right) \\
&= \check{n}_\mu - \left(\check\psi_\mu^\dagger\check\psi_\mu^\dagger\right)\left(\check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\mu^\dagger,\ B \to \check\psi_\mu^\dagger,\ C \to \check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_{M_{\mathrm{col}}+1-\mu})\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{n}_\mu - O\left(\check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad (\because \text{(1), first formula}) \\
&= \check{n}_\mu - O\,O
   \quad (\because \text{(1), second formula}) \\
&= \check{n}_\mu - O
   \quad \left(\because\ \blkref{zero_matrix_is_left_zero_of_mat_mult}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ B \to O)\right) \\
&= \check{n}_\mu
   \quad \left(\because\ \blkref{matrix_minus_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ X \to \check{n}_\mu)\right)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "009 章の number_operator_idempotent の半整数運動量版。009 章では ψ_{-μ} が定義域に入ること（γ_2(θ_{-μ}) ≠ 0）を確かめる必要があったが、anticommutator_of_check_psi が μ, ν ∈ Z 全体について成り立つのでその手当ては要らない。",
        "数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_01（残差 ≤ 1.6e-15）。",
        "2026-11-02: (3) の鎖の「行列の積の結合法則」「結合法則」を mat_mult_associative の 1 行 1 回の参照にし（各 2 行）、括弧を全て書いた。「行列の積の分配法則」の行を matrix_difference_is_sum_with_negation・mat_mult_distributes_over_sum_in_left_factor・identity_matrix_is_left_unit_of_mat_mult・negation_factors_out_of_left_factor・mat_mult_distributes_over_sum_in_right_factor・negation_factors_out_of_right_factor の 7 行にした。主張は変えていない。Lean の Ising2D.CheckFermiSetup.nOp_mul_self は同じ 17 行の calc。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_23。",
        "2026-11-02: (1)(2) の名前だけの根拠（反交換子の定義、同じ項の和、行列に当てた ℂ の四則）を、新しい def_matrix_anticommutator・matrix_sum_with_itself_zero_implies_zero・matrix_summand_from_sum_equation と def_kronecker_delta・scalar_multiple_by_one の参照にした。(1) の主張を 2 乗の記法から同じ行列どうしの積 = O の形に書き、(3) の鎖の先頭に def_exp (1) の冪を積へ運ぶ 4 行を足し、末尾の「(1)」と「零元との積と減法」を (1) の第 1 式・第 2 式・zero_matrix_is_left_zero_of_mat_mult・matrix_minus_zero_matrix の 4 行にした。主張の中身は変えていない。Lean は Ising2D.CheckFermiSetup.cre_sq・ann_sq・ann_mul_cre・nOp_sq・nOp_mul_self が同じ行の calc。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_28。",
      ],
    },
  },
  {
    id: "evenEigen_003_claim_check_number_operators_commute",
    kind: "claim",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 5 },
    title: { tex: String.raw`\check{n}_\mu \check{n}_\nu = \check{n}_\nu \check{n}_\mu` },
    labels: ["check_number_operators_commute"],
    lean: ["Ising2D.CheckFermiSetup.nOp_mul_nOp_of_ne", "Ising2D.CheckFermiSetup.commute_cre_nOp", "Ising2D.CheckFermiSetup.commute_ann_nOp", "Ising2D.CheckFermiSetup.anticomm_cre_cre_eq_zero", "Ising2D.CheckFermiSetup.anticomm_ann_ann_eq_zero", "Ising2D.CheckFermiSetup.anticomm_cre_ann_eq_zero", "Ising2D.CheckFermiSetup.anticomm_ann_cre_eq_zero", "Ising2D.CheckFermiSetup.mul_eq_neg_of_anticomm_eq_zero", "Ising2D.CheckFermiSetup.mul_nOp_of_anticommute"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mu, \nu \in \check{\mathcal{M}}`),
        " with ",
        math(String.raw`\mu \neq \nu`),
        ", the following hold:",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \check\psi_\mu^\dagger\,\check{n}_\nu = \check{n}_\nu\,\check\psi_\mu^\dagger,
\qquad \check\psi_{M_{\mathrm{col}}+1-\mu}\,\check{n}_\nu = \check{n}_\nu\,\check\psi_{M_{\mathrm{col}}+1-\mu}`),
        ],
        [math(String.raw`\text{(2)}\quad \check{n}_\mu \check{n}_\nu = \check{n}_\nu \check{n}_\mu`)],
      ]),
    ],
    proof: [
      paragraph([
        "Step 1 (four anticommutation relations). We have ",
        math(String.raw`\mu, \nu \in \check{\mathcal{M}}`),
        " and ",
        math(String.raw`\mu \neq \nu`),
        ". Since ",
        ref("def_check_index_set"),
        " (2) gives ",
        math(String.raw`M_{\mathrm{col}}+1-\mu, M_{\mathrm{col}}+1-\nu \in \check{\mathcal{M}}`),
        ", we can apply ",
        ref("anticommutator_of_check_psi"),
        " to the 4 cases ",
        math(String.raw`(\mu,\nu)`),
        ", ",
        math(String.raw`(\mu,M_{\mathrm{col}}+1-\nu)`),
        ", ",
        math(String.raw`(\nu,M_{\mathrm{col}}+1-\mu)`),
        ", and ",
        math(String.raw`(M_{\mathrm{col}}+1-\mu,M_{\mathrm{col}}+1-\nu)`),
        ". Below, ",
        math(String.raw`I`),
        " is the identity matrix ",
        math(String.raw`I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " of ",
        ref("def_identity_matrix"),
        ". First we look at the condition on the pairs:",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\delta_{M_{\mathrm{col}}+1-\nu,\,M_{\mathrm{col}}+1-\mu}
&= \delta_{\mu,\,\nu}
   \quad (\because M_{\mathrm{col}}+1-\nu = M_{\mathrm{col}}+1-\mu \iff \mu = \nu) \\
&= 0
   \quad \left(\because\ \blkref{def_kronecker_delta}\ (n \to M_{\mathrm{col}},\ i \to \mu,\ j \to \nu)\ \text{, the case}\ i \neq j\ \text{; here }\mu \neq \nu\right)
\end{aligned}`,
      ),
      paragraph([
        "(since the indices are restricted to ",
        math(String.raw`\check{\mathcal{M}}`),
        ", this equality suffices without going through congruences; ",
        ref("def_check_index_set"),
        " (5)). Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
{\left[\check\psi_\mu^\dagger, \check\psi_\nu^\dagger\right]_+} &= O
   \quad (\because \text{the first formula of the anticommutation relations of $\check\psi$. }\blkref{anticommutator_of_check_psi}), \\
{\left[\check\psi_\mu^\dagger, \check\psi_{M_{\mathrm{col}}+1-\nu}\right]_+}
  &= \delta_{M_{\mathrm{col}}+1-\nu,\,M_{\mathrm{col}}+1-\mu}\,I
   \quad (\because \text{the second formula of the anticommutation relations of $\check\psi$ }(\nu \to M_{\mathrm{col}}+1-\nu)\text{. }\blkref{anticommutator_of_check_psi}) \\
  &= 0_{\mathbb{C}}\,I
   \quad (\because \text{the preceding computation of }\delta\text{: }\delta_{M_{\mathrm{col}}+1-\nu,\,M_{\mathrm{col}}+1-\mu}=0) \\
  &= O
   \quad \left(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I)\right), \\
{\left[\check\psi_{M_{\mathrm{col}}+1-\mu}, \check\psi_\nu^\dagger\right]_+}
  &= \check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_\nu^\dagger + \check\psi_\nu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu}
   \quad \left(\because\ \blkref{def_matrix_anticommutator}\ (n \to 2^{M_{\mathrm{col}}},\ X \to \check\psi_{M_{\mathrm{col}}+1-\mu},\ W \to \check\psi_\nu^\dagger)\right) \\
  &= \check\psi_\nu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu} + \check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_\nu^\dagger
   \quad \left(\because\ \blkref{matrix_sum_is_commutative}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_\nu^\dagger,\ B \to \check\psi_\nu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu})\right) \\
  &= \left[\check\psi_\nu^\dagger, \check\psi_{M_{\mathrm{col}}+1-\mu}\right]_+
   \quad \left(\because\ \blkref{def_matrix_anticommutator}\ (n \to 2^{M_{\mathrm{col}}},\ X \to \check\psi_\nu^\dagger,\ W \to \check\psi_{M_{\mathrm{col}}+1-\mu})\ \text{from the right-hand side to the left-hand side}\right) \\
  &= \delta_{M_{\mathrm{col}}+1-\mu,\,M_{\mathrm{col}}+1-\nu}\,I
   \quad (\because \text{the second formula of the anticommutation relations of $\check\psi$ }(\mu \to \nu,\ \nu \to M_{\mathrm{col}}+1-\mu)\text{. }\blkref{anticommutator_of_check_psi}) \\
  &= \delta_{M_{\mathrm{col}}+1-\nu,\,M_{\mathrm{col}}+1-\mu}\,I
   \quad \left(\because\ \blkref{def_kronecker_delta}\ (n \to M_{\mathrm{col}},\ i \to M_{\mathrm{col}}+1-\mu,\ j \to M_{\mathrm{col}}+1-\nu)\ \text{ (since }i = j\text{ and }j = i\text{ are equivalent, }\delta_{i,j} = \delta_{j,i}\text{)}\right) \\
  &= 0_{\mathbb{C}}\,I
   \quad (\because \text{the preceding computation of }\delta\text{: }\delta_{M_{\mathrm{col}}+1-\nu,\,M_{\mathrm{col}}+1-\mu}=0) \\
  &= O
   \quad \left(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I)\right), \\
{\left[\check\psi_{M_{\mathrm{col}}+1-\mu}, \check\psi_{M_{\mathrm{col}}+1-\nu}\right]_+} &= O
   \quad (\because \text{the third formula of the anticommutation relations of $\check\psi$. }\blkref{anticommutator_of_check_psi})
\end{aligned}`,
      ),
      paragraph([
        "(The ",
        math(String.raw`O \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " on the right-hand sides is the zero matrix of ",
        ref("def_zero_matrix"),
        ". On the right-hand side of ",
        ref("anticommutator_of_check_psi"),
        " it is written as ",
        math(String.raw`0`),
        ".) Take ",
        math(String.raw`X \in \{\check\psi_\mu^\dagger, \check\psi_{M_{\mathrm{col}}+1-\mu}\}`),
        " and ",
        math(String.raw`W \in \{\check\psi_\nu^\dagger, \check\psi_{M_{\mathrm{col}}+1-\nu}\}`),
        "; then ",
        math(String.raw`[X, W]_+`),
        " is the left-hand side of one of the 4 formulas above, so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
XW + WX
&= [X, W]_+
   \quad \left(\because\ \blkref{def_matrix_anticommutator}\ (n \to 2^{M_{\mathrm{col}}})\ \text{from the right-hand side to the left-hand side}\right) \\
&= O
   \quad (\because \text{the one of the 4 formulas above that has } [X, W]_+ \text{ on its left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "Hence, applying ",
        ref("matrix_equals_negation_if_sum_is_zero"),
        " with ",
        math(String.raw`m, p \to 2^{M_{\mathrm{col}}}`),
        ", with the ",
        math(String.raw`X`),
        " of the claim replaced by this Step's ",
        math(String.raw`XW`),
        " and the ",
        math(String.raw`Y`),
        " of the claim replaced by ",
        math(String.raw`WX`),
        ", we obtain, for every combination of ",
        math(String.raw`X`),
        " and ",
        math(String.raw`W`),
        ", ",
        math(String.raw`XW = -(WX)`),
        ".",
      ]),
      paragraph([
        "Step 2 (proof of (1)). Take ",
        math(String.raw`X \in \{\check\psi_\mu^\dagger, \check\psi_{M_{\mathrm{col}}+1-\mu}\}`),
        "; expanding the definition of ",
        math(String.raw`\check{n}_\nu`),
        " (",
        ref("def_check_number_operator"),
        ") and using Step 1 twice, we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
X\,\check{n}_\nu
&= X\left(\check\psi_\nu^\dagger\check\psi_{M_{\mathrm{col}}+1-\nu}\right)
   \quad (\because \check{n}_\nu\ \text{: its definition}) \\
&= \left(X\,\check\psi_\nu^\dagger\right)\check\psi_{M_{\mathrm{col}}+1-\nu}
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to X,\ B \to \check\psi_\nu^\dagger,\ C \to \check\psi_{M_{\mathrm{col}}+1-\nu})\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(-\left(\check\psi_\nu^\dagger X\right)\right)\check\psi_{M_{\mathrm{col}}+1-\nu}
   \quad (\because \text{Step 1: } X\check\psi_\nu^\dagger = -(\check\psi_\nu^\dagger X)) \\
&= -\left(\left(\check\psi_\nu^\dagger X\right)\check\psi_{M_{\mathrm{col}}+1-\nu}\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\nu^\dagger X,\ B \to \check\psi_{M_{\mathrm{col}}+1-\nu})\right) \\
&= -\left(\check\psi_\nu^\dagger\left(X\,\check\psi_{M_{\mathrm{col}}+1-\nu}\right)\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\nu^\dagger,\ B \to X,\ C \to \check\psi_{M_{\mathrm{col}}+1-\nu})\right) \\
&= -\left(\check\psi_\nu^\dagger\left(-\left(\check\psi_{M_{\mathrm{col}}+1-\nu}X\right)\right)\right)
   \quad (\because \text{Step 1: } X\check\psi_{M_{\mathrm{col}}+1-\nu} = -(\check\psi_{M_{\mathrm{col}}+1-\nu}X)) \\
&= -\left(-\left(\check\psi_\nu^\dagger\left(\check\psi_{M_{\mathrm{col}}+1-\nu}X\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\nu^\dagger,\ B \to \check\psi_{M_{\mathrm{col}}+1-\nu}X)\right) \\
&= \check\psi_\nu^\dagger\left(\check\psi_{M_{\mathrm{col}}+1-\nu}X\right)
   \quad \left(\because\ \blkref{matrix_double_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\nu^\dagger(\check\psi_{M_{\mathrm{col}}+1-\nu}X))\right) \\
&= \left(\check\psi_\nu^\dagger\check\psi_{M_{\mathrm{col}}+1-\nu}\right)X
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\nu^\dagger,\ B \to \check\psi_{M_{\mathrm{col}}+1-\nu},\ C \to X)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{n}_\nu\,X
   \quad (\because \check{n}_\nu\ \text{: its definition})
\end{aligned}`,
      ),
      paragraph([
        "This holds both for ",
        math(String.raw`X = \check\psi_\mu^\dagger`),
        " and for ",
        math(String.raw`X = \check\psi_{M_{\mathrm{col}}+1-\mu}`),
        ".",
      ]),
      paragraph([
        "Step 3 (proof of (2)). Expanding the definitions of ",
        math(String.raw`\check{n}_\mu, \check{n}_\nu`),
        " (",
        ref("def_check_number_operator"),
        ") and using (1) twice, we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{n}_\mu \check{n}_\nu
&= \left(\check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu}\right)\check{n}_\nu
   \quad (\because \check{n}_\mu\ \text{: its definition}) \\
&= \check\psi_\mu^\dagger\left(\check\psi_{M_{\mathrm{col}}+1-\mu}\,\check{n}_\nu\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\mu^\dagger,\ B \to \check\psi_{M_{\mathrm{col}}+1-\mu},\ C \to \check{n}_\nu)\right) \\
&= \check\psi_\mu^\dagger\left(\check{n}_\nu\,\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad (\because \text{applying (1) with } X = \check\psi_{M_{\mathrm{col}}+1-\mu} \text{}) \\
&= \left(\check\psi_\mu^\dagger\,\check{n}_\nu\right)\check\psi_{M_{\mathrm{col}}+1-\mu}
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_\mu^\dagger,\ B \to \check{n}_\nu,\ C \to \check\psi_{M_{\mathrm{col}}+1-\mu})\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\check{n}_\nu\,\check\psi_\mu^\dagger\right)\check\psi_{M_{\mathrm{col}}+1-\mu}
   \quad (\because \text{applying (1) with } X = \check\psi_\mu^\dagger \text{}) \\
&= \check{n}_\nu\left(\check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\nu,\ B \to \check\psi_\mu^\dagger,\ C \to \check\psi_{M_{\mathrm{col}}+1-\mu})\right) \\
&= \check{n}_\nu \check{n}_\mu
   \quad (\because \check{n}_\mu\ \text{: its definition})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "009 章の number_operators_commute の半整数運動量版。反交換子の対は ν = M+1−μ であり、添字を 𝓜̌ = {1,…,M} に絞ったので、消えることを確かめる δ は δ_{M+1−ν, M+1−μ} = δ_{μ,ν} = 0（μ ≠ ν）だけで済む。合同式の書き換えは要らない（def_check_index_set (5)）。",
        "数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_01（M=2,3,4,5、μ ≠ ν の全組、残差 ≤ 1.3e-15）。",
        "2026-11-02: Step 2・Step 3 の「結合法則」を mat_mult_associative の 1 行 1 回の参照にし、Step 1・Step 2 の行列の変数を A, B から X, W に替え（引く主張の変数 A, B との衝突を避けるため）、Step 2 の符号の外出しを negation_factors_out_of_left_factor・negation_factors_out_of_right_factor・matrix_double_negation の行に分けた（「(-1)^2 = 1」の行を置き換えた）。主張は変えていない。Lean の Ising2D.CheckFermiSetup.mul_nOp_of_anticommute（Step 2 の 10 行）・nOp_mul_nOp_of_ne（Step 3 の 7 行）は同じ行の calc。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_23。",
        "2026-11-02: Step 1 の「すなわち XW = -(WX)」（反交換子が零行列であることから出す段の名前だけの根拠）を、def_matrix_anticommutator を右辺から左辺へ引く行と 4 式を引く行の鎖 XW + WX = [X, W]_+ = O と、matrix_equals_negation_if_sum_is_zero（X → XW, Y → WX）の参照にした。4 式の右辺の 0 を anticommutator_of_check_psi の意味どおり零行列 O と書いた。第 2 式・第 3 式の「δ I = O」を δ の代入と新しい zero_scalar_multiple_is_zero_matrix（0_ℂ A = O）の 2 行に分け、第 3 式の「反交換子が引数の順序に依らない」を def_matrix_anticommutator・新しい matrix_sum_is_commutative・def_matrix_anticommutator を右辺から左辺へ・第 2 式・def_kronecker_delta の対称性の行に開いた。δ_{μ,ν} = 0 の行に def_kronecker_delta の参照を付けた。主張は変えていない。Lean は Ising2D.CheckFermiSetup.anticomm_cre_ann_eq_zero・anticomm_ann_cre_eq_zero が同じ行の calc、mul_eq_neg_of_anticomm_eq_zero が 2 行の calc と eq_neg_of_add_eq_zero_tensorPow。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_29。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
      ],
    },
  },
  {
    id: "evenEigen_004_claim_trace_of_check_number_operator_product",
    kind: "claim",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 6 },
    title: {
      tex: String.raw`\mathrm{tr}\!\left(R_{\mu_1}^{(e_1)}\cdots R_{\mu_k}^{(e_k)}\right) = 2^{M_{\mathrm{col}}-k}
\quad \left(R_\mu^{(1)} = \check{n}_\mu,\ R_\mu^{(0)} = I - \check{n}_\mu\right)`,
    },
    labels: ["trace_of_check_number_operator_product"],
    lean: ["Ising2D.CheckFermiSetup.trace_of_check_number_operator_product", "Ising2D.CheckFermiSetup.trace_projFactor_finProdLeft", "Ising2D.CheckFermiSetup.trace_nOpProd", "Ising2D.CheckFermiSetup.trace_nOp", "Ising2D.CheckFermiSetup.trace_nOpProd_univ", "Ising2D.CheckFermiSetup.trace_identity_base_case", "Ising2D.CheckFermi.trace_rFactor_prod"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        " and ",
        math(String.raw`e \in \{0,1\}`),
        ", we write",
      ]),
      displayMath(
        String.raw`R_\mu^{(1)} := \check{n}_\mu, \qquad R_\mu^{(0)} := I - \check{n}_\mu
\ \in\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "(",
        ref("def_check_number_operator"),
        "). Then, for ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        ", distinct ",
        math(String.raw`\mu_1,\dots,\mu_k \in \check{\mathcal{M}}`),
        ", and ",
        math(String.raw`e_1,\dots,e_k \in \{0,1\}`),
        ", we have",
      ]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(R_{\mu_1}^{(e_1)}R_{\mu_2}^{(e_2)}\cdots R_{\mu_k}^{(e_k)}\right)
= 2^{M_{\mathrm{col}}-k}`,
      ),
      paragraph([
        "When ",
        math(String.raw`k \geq 1`),
        ", the product on the left-hand side is, by ",
        ref("def_finite_product_of_matrices"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ r \to k,\ A_j \to R_{\mu_j}^{(e_j)}`),
        "), the finite product ",
        math(String.raw`\prod_{j=1}^{k} R_{\mu_j}^{(e_j)}`),
        ", taken in order from the left; the right-hand side is a power in the sense of ",
        ref("def_power_of_complex_number"),
        ", and its base ",
        math(String.raw`2`),
        " is ",
        math(String.raw`2_{\mathbb{C}} := (2_{\mathbb{R}})_{\mathbb{C}}`),
        " (",
        ref("inclusion_rr_to_cc"),
        ") (since ",
        math(String.raw`\mu_1,\dots,\mu_k`),
        " are distinct elements of ",
        math(String.raw`\check{\mathcal{M}}`),
        ", we have ",
        math(String.raw`k \leq M_{\mathrm{col}}`),
        ").",
      ]),
      paragraph([
        "(When ",
        math(String.raw`k = 0`),
        ", the empty product is read as ",
        math(String.raw`I`),
        ", and ",
        math(String.raw`\mathrm{tr}(I) = 2^{M_{\mathrm{col}}}`),
        ".) In particular, taking ",
        math(String.raw`e_1 = \cdots = e_k = 1`),
        " gives ",
        math(String.raw`\mathrm{tr}\!\left(\check{n}_{\mu_1}\cdots\check{n}_{\mu_k}\right) = 2^{M_{\mathrm{col}}-k}`),
        "; this gives ",
        math(String.raw`\mathrm{tr}(\check{n}_\mu) = 2^{M_{\mathrm{col}}-1}`),
        ", and when ",
        math(String.raw`k = M_{\mathrm{col}}`),
        ", ",
        math(String.raw`\mathrm{tr}(\check{n}_1\cdots\check{n}_{M_{\mathrm{col}}}) = 1`),
        ".",
      ]),
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". The trace ",
        math(String.raw`\mathrm{tr}`),
        " is that of ",
        ref("def_trace"),
        " (",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Below we write ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        "); the trace is that of ",
        ref("def_trace"),
        ", and products are those of ",
        ref("mat_mult"),
        " (",
        math(String.raw`m, n, p \to 2^{M_{\mathrm{col}}}`),
        "). By induction on ",
        math(String.raw`k`),
        ", we prove the claim for all sequences of distinct indices ",
        math(String.raw`\mu_1,\dots,\mu_k`),
        " and all ",
        math(String.raw`e_1,\dots,e_k`),
        ".",
      ]),
      paragraph([
        "Base case (",
        math(String.raw`k = 0`),
        "). By the reading in the claim, the empty product is ",
        math(String.raw`I`),
        ". The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}(I)
&= \sum_{l=1}^{2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}} 1_{\mathbb{C}}
   \quad \left(\because\ \blkref{trace_basic_properties}\ \text{(3)}\ (n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}},\ \text{index}\ k \to l)\right) \\
&= \sum_{l=1}^{2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}} (1_{\mathbb{R}})_{\mathbb{C}}
   \quad \left(\because\ 1_{\mathbb{C}}\ \text{is the shorthand from}\ \blkref{inclusion_rr_to_cc}\ \text{for}\ (1_{\mathbb{R}})_{\mathbb{C}}\ \text{, applied to the}\ 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}\ \text{terms simultaneously}\right) \\
&= \Bigl(\sum_{l=1}^{2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}} 1_{\mathbb{R}}\Bigr)_{\mathbb{C}}
   \quad \left(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}},\ \text{index}\ j \to l,\ r_j \to 1_{\mathbb{R}})\right) \\
&= \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(2_{\mathbb{Z}}^{\,M_{\mathrm{col}}})\, 1_{\mathbb{R}}\bigr)_{\mathbb{C}}
   \quad \left(\because\ \blkref{finite_sum_of_constant_real_number}\ (m \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}},\ r \to 1_{\mathbb{R}})\right) \\
&= \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(2_{\mathbb{Z}}^{\,M_{\mathrm{col}}})\bigr)_{\mathbb{C}}
   \quad (\because\ 1_{\mathbb{R}}\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{}) \\
&= \bigl(2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\bigr)_{\mathbb{C}}
   \quad \left(\because\ \blkref{inclusion_zz_to_rr_of_power_of_two}\ (M \to M_{\mathrm{col}})\right) \\
&= \bigl((2_{\mathbb{R}})_{\mathbb{C}}\bigr)^{M_{\mathrm{col}}}
   \quad \left(\because\ \blkref{real_inclusion_preserves_power}\ (r \to 2_{\mathbb{R}},\ m \to M_{\mathrm{col}})\right) \\
&= 2^{M_{\mathrm{col}}}
   \quad (\because\ \text{the base of the right-hand side of the claim}\ 2 := 2_{\mathbb{C}} := (2_{\mathbb{R}})_{\mathbb{C}}) \\
&= 2^{M_{\mathrm{col}}-0}
   \quad (\because \mathbb{Z}\ \text{: the computation}\ M_{\mathrm{col}} - 0 = M_{\mathrm{col}})
\end{aligned}`,
      ),
      paragraph([
        "Induction step. Let ",
        math(String.raw`k \in \mathbb{Z}_{\geq 1}`),
        ", and assume that the claim holds for all sequences of ",
        math(String.raw`k-1`),
        " distinct indices and all choices of ",
        math(String.raw`e`),
        ". Take distinct ",
        math(String.raw`\mu_1,\dots,\mu_k \in \check{\mathcal{M}}`),
        " and ",
        math(String.raw`e_1,\dots,e_k \in \{0,1\}`),
        ". These are distinct elements of ",
        math(String.raw`\check{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
        " (",
        ref("def_check_index_set"),
        "), ",
        math(String.raw`k`),
        " in number, so ",
        math(String.raw`k \leq M_{\mathrm{col}}`),
        ", and ",
        math(String.raw`M_{\mathrm{col}}-k,\ M_{\mathrm{col}}-(k-1) \in \mathbb{Z}_{\geq 0}`),
        ". Define ",
        math(String.raw`P \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " as follows: if ",
        math(String.raw`k = 1`),
        ", ",
        math(String.raw`P := I`),
        "; if ",
        math(String.raw`k \geq 2`),
        ", ",
        math(String.raw`P := \prod_{j=1}^{k-1} R_{\mu_j}^{(e_j)}`),
        " (",
        ref("def_finite_product_of_matrices"),
        ", ",
        math(String.raw`r \to k-1`),
        "). Since ",
        math(String.raw`P`),
        " is the product over ",
        math(String.raw`k-1`),
        " distinct indices ",
        math(String.raw`\mu_1,\dots,\mu_{k-1}`),
        " (the empty product if ",
        math(String.raw`k = 1`),
        "), the induction hypothesis gives",
      ]),
      displayMath(String.raw`\mathrm{tr}(P) = 2^{M_{\mathrm{col}}-(k-1)}`),
      paragraph([
        "Below we use ",
        math(String.raw`\check{n}_{\mu_k} = \check\psi_{\mu_k}^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu_k}`),
        " (",
        ref("def_check_number_operator"),
        ").",
      ]),
      paragraph([
        "Preparation 1 (splitting off the last factor). When ",
        math(String.raw`k = 1`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{j=1}^{1} R_{\mu_j}^{(e_j)}
&= R_{\mu_1}^{(e_1)}
   \quad (\because\ \blkref{def_finite_product_of_matrices}) \\
&= I\,R_{\mu_1}^{(e_1)}
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to R_{\mu_1}^{(e_1)})\ \text{from the right-hand side to the left-hand side}\right) \\
&= P\,R_{\mu_k}^{(e_k)}
   \quad (\because P\ \text{as set}\ (k = 1))
\end{aligned}`,
      ),
      paragraph(["When ", math(String.raw`k \geq 2`), ","]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{j=1}^{k} R_{\mu_j}^{(e_j)}
&= \Bigl(\prod_{j=1}^{k-1} R_{\mu_j}^{(e_j)}\Bigr) R_{\mu_k}^{(e_k)}
   \quad (\because\ \blkref{def_finite_product_of_matrices}\ (r \to k-1)) \\
&= P\,R_{\mu_k}^{(e_k)}
   \quad (\because P\ \text{as set}\ (k \geq 2))
\end{aligned}`,
      ),
      paragraph([
        "Preparation 2 (commutativity of ",
        math(String.raw`\check\psi_{M_{\mathrm{col}}+1-\mu_k}`),
        " and ",
        math(String.raw`P`),
        "). First we swap the order of a product with the identity matrix:",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\psi_{M_{\mathrm{col}}+1-\mu_k}\,I
&= \check\psi_{M_{\mathrm{col}}+1-\mu_k}
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_{M_{\mathrm{col}}+1-\mu_k})\right) \\
&= I\,\check\psi_{M_{\mathrm{col}}+1-\mu_k}
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \check\psi_{M_{\mathrm{col}}+1-\mu_k})\ \text{from the right-hand side to the left-hand side}\right)
\end{aligned}`,
      ),
      paragraph([
        "Take ",
        math(String.raw`j \in \{1,\dots,k-1\}`),
        ". Since ",
        math(String.raw`\mu_j \neq \mu_k`),
        ", if ",
        math(String.raw`e_j = 1`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\psi_{M_{\mathrm{col}}+1-\mu_k}\,R_{\mu_j}^{(1)}
&= \check\psi_{M_{\mathrm{col}}+1-\mu_k}\,\check{n}_{\mu_j}
   \quad (\because R_{\mu_j}^{(1)}\ \text{: its definition (in the claim)}) \\
&= \check{n}_{\mu_j}\,\check\psi_{M_{\mathrm{col}}+1-\mu_k}
   \quad \left(\because\ \blkref{check_number_operators_commute}\ \text{(1), second formula}\ (\mu \to \mu_k,\ \nu \to \mu_j)\right) \\
&= R_{\mu_j}^{(1)}\,\check\psi_{M_{\mathrm{col}}+1-\mu_k}
   \quad (\because R_{\mu_j}^{(1)}\ \text{: its definition (in the claim)})
\end{aligned}`,
      ),
      paragraph(["If ", math(String.raw`e_j = 0`), ", then"]),
      displayMath(
        String.raw`\begin{aligned}
\check\psi_{M_{\mathrm{col}}+1-\mu_k}\,R_{\mu_j}^{(0)}
&= \check\psi_{M_{\mathrm{col}}+1-\mu_k}\left(I - \check{n}_{\mu_j}\right)
   \quad (\because R_{\mu_j}^{(0)}\ \text{: its definition (in the claim)}) \\
&= \left(I - \check{n}_{\mu_j}\right)\check\psi_{M_{\mathrm{col}}+1-\mu_k}
   \quad \left(\because\ \blkref{commuting_with_difference}\ (n \to 2^{M_{\mathrm{col}}},\ G \to \check\psi_{M_{\mathrm{col}}+1-\mu_k},\ X \to I,\ W \to \check{n}_{\mu_j})\text{. The premises are the above chain for products with the identity matrix and }\blkref{check_number_operators_commute}\ \text{(1), second formula}\ (\mu \to \mu_k,\ \nu \to \mu_j)\right) \\
&= R_{\mu_j}^{(0)}\,\check\psi_{M_{\mathrm{col}}+1-\mu_k}
   \quad (\because R_{\mu_j}^{(0)}\ \text{: its definition (in the claim)})
\end{aligned}`,
      ),
      paragraph([
        "Thus for all ",
        math(String.raw`j \in \{1,\dots,k-1\}`),
        ", ",
        math(String.raw`\check\psi_{M_{\mathrm{col}}+1-\mu_k}R_{\mu_j}^{(e_j)} = R_{\mu_j}^{(e_j)}\check\psi_{M_{\mathrm{col}}+1-\mu_k}`),
        ". If ",
        math(String.raw`k = 1`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\psi_{M_{\mathrm{col}}+1-\mu_k}\,P
&= \check\psi_{M_{\mathrm{col}}+1-\mu_k}\,I
   \quad (\because P\ \text{as set}\ (k = 1)) \\
&= I\,\check\psi_{M_{\mathrm{col}}+1-\mu_k}
   \quad (\because \text{the above chain for products with the identity matrix}) \\
&= P\,\check\psi_{M_{\mathrm{col}}+1-\mu_k}
   \quad (\because P\ \text{as set}\ (k = 1))
\end{aligned}`,
      ),
      paragraph(["If ", math(String.raw`k \geq 2`), ", then"]),
      displayMath(
        String.raw`\begin{aligned}
\check\psi_{M_{\mathrm{col}}+1-\mu_k}\,P
&= \check\psi_{M_{\mathrm{col}}+1-\mu_k}\prod_{j=1}^{k-1} R_{\mu_j}^{(e_j)}
   \quad (\because P\ \text{as set}\ (k \geq 2)) \\
&= \Bigl(\prod_{j=1}^{k-1} R_{\mu_j}^{(e_j)}\Bigr)\check\psi_{M_{\mathrm{col}}+1-\mu_k}
   \quad \left(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (n \to 2^{M_{\mathrm{col}}},\ r \to k-1,\ X \to \check\psi_{M_{\mathrm{col}}+1-\mu_k},\ A_j \to R_{\mu_j}^{(e_j)})\text{. The premise is the preceding paragraph}\right) \\
&= P\,\check\psi_{M_{\mathrm{col}}+1-\mu_k}
   \quad (\because P\ \text{as set}\ (k \geq 2))
\end{aligned}`,
      ),
      paragraph([
        "Preparation 3 (the trace with ",
        math(String.raw`I - \check{n}_{\mu_k}`),
        " multiplied from the right).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(P\left(I - \check{n}_{\mu_k}\right)\right)
&= \mathrm{tr}\!\left(P\left(I + \left(-\check{n}_{\mu_k}\right)\right)\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (A \to I,\ B \to \check{n}_{\mu_k})\right) \\
&= \mathrm{tr}\!\left(PI + P\left(-\check{n}_{\mu_k}\right)\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (A \to P,\ B \to I,\ C \to -\check{n}_{\mu_k})\right) \\
&= \mathrm{tr}\!\left(P + P\left(-\check{n}_{\mu_k}\right)\right)
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (A \to P)\right) \\
&= \mathrm{tr}\!\left(P + \left(-\left(P\check{n}_{\mu_k}\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (A \to P,\ B \to \check{n}_{\mu_k})\right) \\
&= \mathrm{tr}\!\left(1_{\mathbb{C}}P + \left(-\left(P\check{n}_{\mu_k}\right)\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (A \to P)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \mathrm{tr}\!\left(1_{\mathbb{C}}P + \left(-1_{\mathbb{C}}\right)\left(P\check{n}_{\mu_k}\right)\right)
   \quad \left(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\ (A \to P\check{n}_{\mu_k})\right) \\
&= 1_{\mathbb{C}}\,\mathrm{tr}(P) + \left(-1_{\mathbb{C}}\right)\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)
   \quad \left(\because\ \blkref{trace_basic_properties}\ \text{(1)}\ (n \to 2^{M_{\mathrm{col}}},\ \alpha \to 1_{\mathbb{C}},\ \beta \to -1_{\mathbb{C}},\ A \to P,\ B \to P\check{n}_{\mu_k})\right) \\
&= \mathrm{tr}(P) + \left(-1_{\mathbb{C}}\right)\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)
   \quad (\because 1_{\mathbb{C}}\ \text{is the multiplicative identity of}\ \mathbb{C}\ \text{. }\blkref{complex_numbers_form_a_field}) \\
&= \mathrm{tr}(P) + \left(-\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)\right)
   \quad \left(\because\ \blkref{multiply_by_minus_one}\ (z \to \mathrm{tr}(P\check{n}_{\mu_k}))\ \text{from the right-hand side to the left-hand side}\right) \\
&= \mathrm{tr}(P) - \mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)
   \quad \left(\because\ \blkref{def_complex_difference}\ \text{from the right-hand side to the left-hand side}\right)
\end{aligned}`,
      ),
      paragraph([
        "Preparation 4 (computations with ",
        math(String.raw`2_{\mathbb{C}}`),
        " and ",
        math(String.raw`2_{\mathbb{C}}^{-1}`),
        "). Since ",
        math(String.raw`2_{\mathbb{C}} = (2, 0) \neq 0_{\mathbb{C}}`),
        ", as in the preamble of ",
        ref("real_inclusion_of_one_half_is_inverse_of_two"),
        ", ",
        math(String.raw`2_{\mathbb{C}}`),
        " has, by ",
        ref("complex_numbers_form_a_field"),
        ", the inverse ",
        math(String.raw`2_{\mathbb{C}}^{-1} \in \mathbb{C}`),
        " (",
        math(String.raw`2_{\mathbb{C}}\,2_{\mathbb{C}}^{-1} = 1_{\mathbb{C}}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}}
&= 2_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication}) \\
&= 1_{\mathbb{C}}
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative inverse})
\end{aligned}`,
      ),
      paragraph(["For ", math(String.raw`w \in \mathbb{C}`), ","]),
      displayMath(
        String.raw`\begin{aligned}
2_{\mathbb{C}}\,w
&= \left(1_{\mathbb{C}} + 1_{\mathbb{C}}\right)w
   \quad \left(\because\ \blkref{one_plus_one_is_two_in_cc}\ \text{from the right-hand side to the left-hand side}\right) \\
&= 1_{\mathbb{C}}\,w + 1_{\mathbb{C}}\,w
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity}) \\
&= w + w
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, applied at 2 places})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
w
&= 1_{\mathbb{C}}\,w
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, from the right-hand side to the left-hand side}) \\
&= \left(2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}}\right)w
   \quad (\because \text{the above}\ 2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}} = 1_{\mathbb{C}}\ \text{from the right-hand side to the left-hand side}) \\
&= 2_{\mathbb{C}}^{-1}\left(2_{\mathbb{C}}\,w\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
w
&= 2_{\mathbb{C}}^{-1}\left(2_{\mathbb{C}}\,w\right)
   \quad (\because \text{the preceding chain}) \\
&= 2_{\mathbb{C}}^{-1}\left(w + w\right)
   \quad (\because \text{the above}\ 2_{\mathbb{C}}\,w = w + w) \\
&= 2_{\mathbb{C}}^{-1}w + 2_{\mathbb{C}}^{-1}w
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity})
\end{aligned}`,
      ),
      paragraph([
        "First we show ",
        math(String.raw`\mathrm{tr}(P\check{n}_{\mu_k}) = 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)
&= \mathrm{tr}\!\left(P\left(\check\psi_{\mu_k}^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu_k}\right)\right)
   \quad (\because\ \blkref{def_check_number_operator}) \\
&= \mathrm{tr}\!\left(\left(P\check\psi_{\mu_k}^\dagger\right)\check\psi_{M_{\mathrm{col}}+1-\mu_k}\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (A \to P,\ B \to \check\psi_{\mu_k}^\dagger,\ C \to \check\psi_{M_{\mathrm{col}}+1-\mu_k})\ \text{from the right-hand side to the left-hand side}\right) \\
&= \mathrm{tr}\!\left(\check\psi_{M_{\mathrm{col}}+1-\mu_k}\left(P\check\psi_{\mu_k}^\dagger\right)\right)
   \quad \left(\because\ \blkref{trace_basic_properties}\ \text{(2)}\ (A \to P\check\psi_{\mu_k}^\dagger,\ B \to \check\psi_{M_{\mathrm{col}}+1-\mu_k})\right) \\
&= \mathrm{tr}\!\left(\left(\check\psi_{M_{\mathrm{col}}+1-\mu_k}P\right)\check\psi_{\mu_k}^\dagger\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (A \to \check\psi_{M_{\mathrm{col}}+1-\mu_k},\ B \to P,\ C \to \check\psi_{\mu_k}^\dagger)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \mathrm{tr}\!\left(\left(P\check\psi_{M_{\mathrm{col}}+1-\mu_k}\right)\check\psi_{\mu_k}^\dagger\right)
   \quad (\because \text{Preparation 2}) \\
&= \mathrm{tr}\!\left(P\left(\check\psi_{M_{\mathrm{col}}+1-\mu_k}\,\check\psi_{\mu_k}^\dagger\right)\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (A \to P,\ B \to \check\psi_{M_{\mathrm{col}}+1-\mu_k},\ C \to \check\psi_{\mu_k}^\dagger)\right) \\
&= \mathrm{tr}\!\left(P\left(I - \check{n}_{\mu_k}\right)\right)
   \quad \left(\because\ \blkref{check_number_operator_idempotent}\ \text{(2)}\ (\mu \to \mu_k)\right) \\
&= \mathrm{tr}(P) - \mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)
   \quad (\because \text{Preparation 3})
\end{aligned}`,
      ),
      paragraph([
        "Using the equality ",
        math(String.raw`\mathrm{tr}(P\check{n}_{\mu_k}) = \mathrm{tr}(P) - \mathrm{tr}(P\check{n}_{\mu_k})`),
        " of the preceding chain, we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)
&= 2_{\mathbb{C}}^{-1}\left(2_{\mathbb{C}}\,\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)\right)
   \quad (\because \text{Preparation 4: }\ w = 2_{\mathbb{C}}^{-1}(2_{\mathbb{C}}\,w)\ (w \to \mathrm{tr}(P\check{n}_{\mu_k}))) \\
&= 2_{\mathbb{C}}^{-1}\left(\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right) + \mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)\right)
   \quad (\because \text{Preparation 4: }\ 2_{\mathbb{C}}\,w = w + w) \\
&= 2_{\mathbb{C}}^{-1}\left(\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right) + \left(\mathrm{tr}(P) - \mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)\right)\right)
   \quad (\because \text{the preceding chain, applied to the second}\ \mathrm{tr}(P\check{n}_{\mu_k})\ \text{}) \\
&= 2_{\mathbb{C}}^{-1}\left(\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right) + \left(\mathrm{tr}(P) + \left(-\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)\right)\right)\right)
   \quad (\because\ \blkref{def_complex_difference}) \\
&= 2_{\mathbb{C}}^{-1}\left(\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right) + \left(\left(-\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)\right) + \mathrm{tr}(P)\right)\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of addition}) \\
&= 2_{\mathbb{C}}^{-1}\left(\left(\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right) + \left(-\mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)\right)\right) + \mathrm{tr}(P)\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition, from the right-hand side to the left-hand side}) \\
&= 2_{\mathbb{C}}^{-1}\left(0_{\mathbb{C}} + \mathrm{tr}(P)\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: additive inverse}) \\
&= 2_{\mathbb{C}}^{-1}\left(\mathrm{tr}(P) + 0_{\mathbb{C}}\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of addition}) \\
&= 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: zero element})
\end{aligned}`,
      ),
      paragraph([
        "From this, the value is the same whether ",
        math(String.raw`e_k`),
        " is ",
        math(String.raw`1`),
        " or ",
        math(String.raw`0`),
        ":",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(P R_{\mu_k}^{(1)}\right)
&= \mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)
   \quad (\because R_{\mu_k}^{(1)}\ \text{: its definition (in the claim)}) \\
&= 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)
   \quad (\because \text{the preceding chain}), \\
\mathrm{tr}\!\left(P R_{\mu_k}^{(0)}\right)
&= \mathrm{tr}\!\left(P\left(I - \check{n}_{\mu_k}\right)\right)
   \quad (\because R_{\mu_k}^{(0)}\ \text{: its definition (in the claim)}) \\
&= \mathrm{tr}(P) - \mathrm{tr}\!\left(P\check{n}_{\mu_k}\right)
   \quad (\because \text{Preparation 3}) \\
&= \mathrm{tr}(P) - 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)
   \quad (\because \text{the preceding chain}) \\
&= \left(2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P) + 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)\right) - 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)
   \quad (\because \text{Preparation 4: }\ w = 2_{\mathbb{C}}^{-1}w + 2_{\mathbb{C}}^{-1}w\ (w \to \mathrm{tr}(P))\ \text{applied to the first}\ \mathrm{tr}(P)\ \text{}) \\
&= \left(2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P) + 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)\right) + \left(-2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)\right)
   \quad (\because\ \blkref{def_complex_difference}) \\
&= 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P) + \left(2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P) + \left(-2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)\right)\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition}) \\
&= 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P) + 0_{\mathbb{C}}
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: additive inverse}) \\
&= 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: zero element})
\end{aligned}`,
      ),
      paragraph(["Therefore, in either case,"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\prod_{j=1}^{k} R_{\mu_j}^{(e_j)}\right)
&= \mathrm{tr}\!\left(P R_{\mu_k}^{(e_k)}\right)
   \quad (\because \text{Preparation 1}) \\
&= 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)
   \quad (\because \text{the preceding two cases}) \\
&= 2_{\mathbb{C}}^{-1}\,2^{M_{\mathrm{col}}-(k-1)}
   \quad (\because \text{induction hypothesis}) \\
&= 2_{\mathbb{C}}^{-1}\,2^{(M_{\mathrm{col}}-k)+1}
   \quad (\because \mathbb{Z}\ \text{: the computation}\ M_{\mathrm{col}}-(k-1) = (M_{\mathrm{col}}-k)+1) \\
&= 2_{\mathbb{C}}^{-1}\left(2^{M_{\mathrm{col}}-k}\,2_{\mathbb{C}}\right)
   \quad \left(\because\ \blkref{def_power_of_complex_number}\ (z \to 2_{\mathbb{C}},\ m \to M_{\mathrm{col}}-k)\right) \\
&= 2_{\mathbb{C}}^{-1}\left(2_{\mathbb{C}}\,2^{M_{\mathrm{col}}-k}\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication}) \\
&= \left(2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}}\right)2^{M_{\mathrm{col}}-k}
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication, from the right-hand side to the left-hand side}) \\
&= 1_{\mathbb{C}}\,2^{M_{\mathrm{col}}-k}
   \quad (\because \text{Preparation 4: }\ 2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}} = 1_{\mathbb{C}}) \\
&= 2^{M_{\mathrm{col}}-k}
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})
\end{aligned}`,
      ),
      paragraph(["and so the claim holds for ", math(String.raw`k`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "009 章の trace_of_number_operator_product の半整数運動量版。添字集合が I ではなく {1,…,M} 全部になるので、k は M まで走れて tr(ň_1⋯ň_M) = 2^0 = 1 になる（009 章では臨界点で |I| = M−1 までしか走れなかった）。",
        "009 章と違い、因子として ň_μ と I − ň_μ の混在を許す形で述べてある。どちらの因子でも tr(R_μ P) = tr(P)/2 が成り立つので帰納法は 1 段で済み、check_joint_eigenspace_decomposition の tr(Q̌_ε) = 1 を、∏(I − ň) の部分集合展開と二項定理を経ずに k = M の場合として直接得られる（docs/tasks/2026-07_lean-ch009-013/004_ch017_冗長な手順と暗黙の前提.md の指摘 1 に対応。Lean 側の Ising2D.Abstract.two_pow_smul_tau_projOn が同じ構造である）。",
        "数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_01（ň のみの積について {1,…,M} の全部分集合、残差 ≤ 7.1e-15）。因子が混在する場合は check_02 の tr(Q̌_ε) = 1（k = M、残差 ≤ 1.1e-15）が該当する。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 証明の名前だけの根拠を、1 行 1 主張のラベル参照の鎖に直した。最初の因子 R_{μ_1} を分けて残りの積 P と可換性を使っていた帰納法を、def_finite_product_of_matrices の左から掛ける形に合わせて最後の因子 R_{μ_k} を分ける形にした（準備 1。k = 1 では P := I）。「ψ̌ は各 ň_{μ_j} と可換で I も任意の行列と可換だから R_{μ_j}^{(e_j)} とも、したがって P とも可換」の散文を、単位行列との積の 2 行・e_j ごとの 3 行（check_number_operators_commute (1)、commuting_with_difference）・matrix_commuting_with_each_factor_commutes_with_finite_product の鎖にした（準備 2。最後の因子を分けたので ψ̌_{M_col+1-μ_k} と P の可換性だけで済み、ň と P の可換性は使わない）。「分配則とトレースの線型性」2 か所を準備 3 の 10 行（差の書き換え・分配・単位行列・符号の外出し・1 倍・−1 倍・trace_basic_properties (1)・ℂ の計算）にし、巡回性の行の前後の結合律を mat_mult_associative の行に分けた。基底段階の tr(I) = 2^{M_col} を trace_basic_properties (3) からの 3 行にし、主張に積が def_finite_product_of_matrices の有限積であること・右辺の冪・k ≤ M_col を書いた。末尾の「積の順序に依らないので、どの因子を μ_1 の位置に置いてもよい」の段落は、帰納法が全ての添字の列について示すので要らなくなり、外した。主張は不変。Lean の具体版は Ising2D.CheckFermiSetup.trace_projFactor_finProdLeft（ClaimTraceCheckNumberOperatorProduct.lean）。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_47。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 帰納段階の名前だけの根拠「ℂ の四則」4 か所（移項の 2 行、e_k = 0 の最後の行、最後の鎖の最後の行）を、準備 4（2_C = 1_C + 1_C、2_C^{-1}2_C = 1_C、2_C w = w + w、w = 2_C^{-1}(2_C w)、w = 2_C^{-1}w + 2_C^{-1}w）と ℂ の体の等式 1 つずつの鎖にした。「両辺に足して 2 で割る」の 2 行は tr(Pň) から始まる 9 行の鎖にした。½ を 2_C^{-1} と書き、主張の右辺の冪の底が 2_C であることを主張に書いた。値と主張は不変。基底段階の「1_C を 2^{M_col} 個足した和」は別に扱う。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 基底段階の名前だけの根拠「1_C を 2^{M_col} 個足した和。ℂ の四則」を、1_C = (1_ℝ)_C・real_inclusion_preserves_finite_sum・finite_sum_of_constant_real_number・inclusion_zz_to_rr_of_power_of_two と新しく足した real_inclusion_preserves_power（ℝ の冪の包含は包含の ℂ の冪）の 9 行の鎖にした。行列の大きさが def_power_of_integer の 2_ℤ^{M_col} ∈ ℤ_{≥1} であることを基底段階の前置きに書いた。値と主張は不変。",
        "2026-11-10（Lean の通しの証明）: 準備の 1_ℂ+1_ℂ = 2_ℂ の 4 行の鎖を、同じ鎖を置いていたほかの証明と合わせて主張 one_plus_one_is_two_in_cc にし、ここではその参照にした。",
      ],
    },
  },
  {
    id: "evenEigen_definition_check_Q_epsilon",
    kind: "definition",
    title: { tex: String.raw`\check{Q}_\epsilon\ \text{(definition)}` },
    labels: ["def_check_Q_epsilon"],
    lean: ["Ising2D.CheckFermiSetup.Qproj", "Ising2D.CheckFermi.Qproj"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and use ",
        math(String.raw`\check{n}_\mu \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_check_number_operator"),
        " (",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        ", ",
        ref("def_check_index_set"),
        "). For ",
        math(String.raw`\epsilon = (\epsilon_\mu)_{\mu=1}^{M_{\mathrm{col}}} \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", define",
      ]),
      displayMath(
        String.raw`\check{Q}_\epsilon := \prod_{\mu=1}^{M_{\mathrm{col}}}
\Bigl(\epsilon_\mu\,\check{n}_\mu + (1-\epsilon_\mu)\left(I - \check{n}_\mu\right)\Bigr)
\ \in\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "(the finite product is that of ",
        ref("def_finite_product_of_matrices"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_\mu \to \epsilon_\mu\,\check{n}_\mu + (1-\epsilon_\mu)\left(I - \check{n}_\mu\right)`),
        ")). The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 check_joint_eigenspace_decomposition の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "evenEigen_005_claim_check_joint_eigenspace_decomposition",
    kind: "claim",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 7 },
    title: { tex: String.raw`\check{n}_\mu \text{: joint eigenspace decomposition (each space is 1-dimensional)}` },
    labels: ["check_joint_eigenspace_decomposition"],
    lean: ["Ising2D.CheckFermiSetup.Qproj_mul_Qproj", "Ising2D.CheckFermiSetup.Qproj_mul_Qproj_of_ne", "Ising2D.CheckFermiSetup.Qproj_mul_self", "Ising2D.CheckFermiSetup.sum_Qproj", "Ising2D.CheckFermiSetup.nOp_mul_Qproj_of_mem", "Ising2D.CheckFermiSetup.nOp_mul_Qproj_of_not_mem", "Ising2D.CheckFermiSetup.commute_nOp_Qproj", "Ising2D.CheckFermiSetup.Qproj_mul_nOp_of_mem", "Ising2D.CheckFermiSetup.Qproj_mul_nOp_of_not_mem", "Ising2D.CheckFermiSetup.trace_Qproj", "Ising2D.CheckFermiSetup.finrank_range_Qproj", "Ising2D.CheckFermiSetup.coefFactor_of_notMem", "Ising2D.CheckFermiSetup.Qproj_eq_finProdLeft_rFactor", "Ising2D.CheckFermiSetup.Qproj_eq_finProdLeft", "Ising2D.CheckFermiSetup.rFactor_one_add_rFactor_zero", "Ising2D.CheckFermiSetup.nOp_add_one_sub_nOp", "Ising2D.CheckFermiSetup.nOp_mul_nOp_of_sq", "Ising2D.CheckFermiSetup.nOp_mul_one_sub_nOp", "Ising2D.CheckFermiSetup.one_sub_nOp_mul_nOp", "Ising2D.CheckFermiSetup.one_sub_nOp_mul_self", "Ising2D.CheckFermiSetup.one_sub_nOp_mul_nOp_comm_step0", "Ising2D.CheckFermiSetup.nOp_mul_one_sub_nOp_comm_step0", "Ising2D.CheckFermiSetup.one_sub_nOp_mul_one_sub_nOp_comm_step0", "Ising2D.CheckFermiSetup.nOp_mul_nOp_comm_step0", "Ising2D.CheckFermiSetup.mul_identity_eq_identity_mul_step0", "Ising2D.CheckFermiSetup.projFactor_mul_comm_step0", "Ising2D.CheckFermiSetup.projFactor_mul_self_step0", "Ising2D.CheckFermiSetup.Qproj_sq_step1", "Ising2D.CheckFermiSetup.Qproj_sq_eq_mul_self_step1", "Ising2D.CheckFermiSetup.Qproj_mul_self_step1", "Ising2D.CheckFermiSetup.Qproj_mul_Qproj_of_ne_step1", "Ising2D.CheckFermiSetup.projFactor_comm_factor_step1", "Ising2D.CheckFermiSetup.projFactor_mul_projFactor_eq_zero_step1", "Ising2D.CheckFermiSetup.sum_Qproj_step2", "Ising2D.CheckFermiSetup.nOp_mul_projFactor_of_mem", "Ising2D.CheckFermiSetup.nOp_mul_projFactor_of_not_mem", "Ising2D.CheckFermiSetup.nOp_mul_projFactor_comm_step3", "Ising2D.CheckFermiSetup.nOp_mul_Qproj_common_step3", "Ising2D.CheckFermiSetup.nOp_mul_Qproj_of_mem_step3", "Ising2D.CheckFermiSetup.nOp_mul_Qproj_of_not_mem_step3", "Ising2D.CheckFermiSetup.Qproj_mul_nOp_eq_nOp_mul_Qproj_step3", "Ising2D.CheckFermiSetup.trace_Qproj_step4", "Ising2D.CheckFermi.nOp_mul_Qproj_of_notMem", "Ising2D.CheckFermi.trace_Qproj", "Ising2D.CheckFermi.finrank_range_Qproj", "Ising2D.CheckFermi.coefFactor_of_mem", "Ising2D.CheckFermi.coefFactor_of_notMem", "Ising2D.CheckFermi.Qproj_succ", "Ising2D.CheckFermi.nOp_mul_nOp_of_sq", "Ising2D.CheckFermi.nOp_mul_one_sub_nOp", "Ising2D.CheckFermi.one_sub_nOp_mul_nOp", "Ising2D.CheckFermi.one_sub_nOp_mul_self", "Ising2D.CheckFermi.rFactor_one_mul_rFactor_zero", "Ising2D.CheckFermi.rFactor_zero_mul_rFactor_one", "Ising2D.CheckFermi.rFactor_one_mul_self", "Ising2D.CheckFermi.rFactor_zero_mul_self", "Ising2D.CheckFermi.rFactor_one_add_rFactor_zero", "Ising2D.CheckFermi.rFactor_mul_self", "Ising2D.CheckFermi.mul_identity_eq_identity_mul_step0", "Ising2D.CheckFermi.rFactor_one_comm_one_step0", "Ising2D.CheckFermi.nOp_mul_one_sub_nOp_comm_step0", "Ising2D.CheckFermi.rFactor_one_comm_zero_step0", "Ising2D.CheckFermi.rFactor_zero_comm_one_step0", "Ising2D.CheckFermi.rFactor_zero_comm_zero_step0", "Ising2D.CheckFermi.rFactor_comm_of_ne", "Ising2D.CheckFermi.Qproj_mul_self_step1", "Ising2D.CheckFermi.Qproj_mul_self", "Ising2D.CheckFermi.Qproj_mul_Qproj", "Ising2D.CheckFermi.Qproj_sq", "Ising2D.CheckFermi.defFactor_mul_defFactor_eq_zero_step1", "Ising2D.CheckFermi.defFactor_comm_factor_step1", "Ising2D.CheckFermi.Qproj_mul_Qproj_of_ne_step1", "Ising2D.CheckFermi.Qproj_mul_Qproj_of_ne", "Ising2D.CheckFermi.sum_Qproj_step2", "Ising2D.CheckFermi.sum_Qproj", "Ising2D.CheckFermi.nOp_comm_defFactor_step3", "Ising2D.CheckFermi.nOp_mul_defFactor_self_step3", "Ising2D.CheckFermi.nOp_mul_Qproj_step3", "Ising2D.CheckFermi.Qproj_mul_nOp_step3", "Ising2D.CheckFermi.nOp_mul_Qproj", "Ising2D.CheckFermi.nOp_mul_Qproj_and_Qproj_mul_nOp", "Ising2D.CheckFermi.Qproj_mul_nOp", "Ising2D.CheckFermi.trace_Qproj_step4"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\epsilon = (\epsilon_\mu)_{\mu=1}^{M_{\mathrm{col}}} \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", consider ",
        math(String.raw`\check{Q}_\epsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_check_Q_epsilon"),
        ". Then the following hold:",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \check{Q}_\epsilon \check{Q}_{\epsilon'} = 0
\quad (\epsilon \neq \epsilon'), \qquad \check{Q}_\epsilon^2 = \check{Q}_\epsilon`),
        ],
        [
          math(String.raw`\text{(2)}\quad \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}
\check{Q}_\epsilon = I`),
        ],
        [
          math(String.raw`\text{(3)}\quad \check{n}_\nu \check{Q}_\epsilon
= \check{Q}_\epsilon \check{n}_\nu
= \epsilon_\nu \check{Q}_\epsilon \quad (\nu \in \check{\mathcal{M}})`),
        ],
        [
          math(String.raw`\text{(4)}\quad \mathrm{tr}\!\left(\check{Q}_\epsilon\right) = 1,
\qquad \dim_{\mathbb{C}} \mathrm{im}\,\check{Q}_\epsilon = 1`),
        ],
      ]),
      paragraph([
        "The sum in (2) is that of ",
        ref("def_sum_over_binary_words"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}`),
        ") (by ",
        ref("def_check_index_set"),
        ", ",
        math(String.raw`\check{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
        ", so ",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{M_{\mathrm{col}}}`),
        ").",
      ]),
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". The trace ",
        math(String.raw`\mathrm{tr}`),
        " is that of ",
        ref("def_trace"),
        " (",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        "). The image ",
        math(String.raw`\mathrm{im}`),
        " is that of ",
        ref("def_matrix_image"),
        " (",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Below we use the same notation as in ",
        ref("trace_of_check_number_operator_product"),
        ": for ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        " and ",
        math(String.raw`e \in \{0,1\}`),
        ", ",
        math(String.raw`R_\mu^{(1)} := \check{n}_\mu`),
        ", ",
        math(String.raw`R_\mu^{(0)} := I - \check{n}_\mu`),
        ". In the matrix equalities of this proof, ",
        math(String.raw`0`),
        " is the zero matrix ",
        math(String.raw`O \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (",
        ref("def_zero_matrix"),
        ").",
      ]),
      paragraph([
        "First we write the factors of ",
        math(String.raw`\check{Q}_\epsilon`),
        " in terms of ",
        math(String.raw`R_\mu^{(\epsilon_\mu)}`),
        ". Let ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        ". In the case ",
        math(String.raw`\epsilon_\mu = 1`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\epsilon_\mu\,\check{n}_\mu + (1-\epsilon_\mu)\left(I - \check{n}_\mu\right)
&= 1_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}-1_{\mathbb{C}}\right)\left(I - \check{n}_\mu\right)
  \quad (\because \text{the assumption of the case } \epsilon_\mu=1) \\
&= 1_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}+\left(-\left(1_{\mathbb{C}}\right)\right)\right)\left(I - \check{n}_\mu\right)
  \quad \left(\because\ \blkref{def_complex_difference}\ (z \to 1_{\mathbb{C}},\ w \to 1_{\mathbb{C}})\right) \\
&= 1_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\cdot 1_{\mathbb{C}}\right)\left(I - \check{n}_\mu\right)
  \quad \left(\because\ \blkref{multiply_by_minus_one}\ (z \to 1_{\mathbb{C}})\right) \\
&= 1_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\right)\left(I - \check{n}_\mu\right)
  \quad \left(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity}\right) \\
&= 1_{\mathbb{C}}\,\check{n}_\mu + 0_{\mathbb{C}}\left(I - \check{n}_\mu\right)
  \quad \left(\because\ \blkref{complex_numbers_form_a_field}\ \text{: additive inverse}\right) \\
&= \check{n}_\mu + 0_{\mathbb{C}}\left(I - \check{n}_\mu\right)
  \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu)\right) \\
&= \check{n}_\mu + O
  \quad \left(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I - \check{n}_\mu)\right) \\
&= \check{n}_\mu
  \quad \left(\because\ \blkref{matrix_plus_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ X \to \check{n}_\mu)\right) \\
&= R_\mu^{(1)}
  \quad (\because R_\mu^{(1)} \text{: its definition (beginning of the proof)}) \\
&= R_\mu^{(\epsilon_\mu)}
  \quad (\because \text{the assumption of the case } \epsilon_\mu=1)
\end{aligned}`,
      ),
      paragraph([
        "In the case ",
        math(String.raw`\epsilon_\mu = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\epsilon_\mu\,\check{n}_\mu + (1-\epsilon_\mu)\left(I - \check{n}_\mu\right)
&= 0_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}-0_{\mathbb{C}}\right)\left(I - \check{n}_\mu\right)
  \quad (\because \text{the assumption of the case } \epsilon_\mu=0) \\
&= 0_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}+\left(-\left(0_{\mathbb{C}}\right)\right)\right)\left(I - \check{n}_\mu\right)
  \quad \left(\because\ \blkref{def_complex_difference}\ (z \to 1_{\mathbb{C}},\ w \to 0_{\mathbb{C}})\right) \\
&= 0_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\cdot 0_{\mathbb{C}}\right)\left(I - \check{n}_\mu\right)
  \quad \left(\because\ \blkref{multiply_by_minus_one}\ (z \to 0_{\mathbb{C}})\right) \\
&= 0_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}+0_{\mathbb{C}}\right)\left(I - \check{n}_\mu\right)
  \quad \left(\because\ \blkref{complex_times_zero_is_zero}\ (z \to -1_{\mathbb{C}})\right) \\
&= 0_{\mathbb{C}}\,\check{n}_\mu + 1_{\mathbb{C}}\left(I - \check{n}_\mu\right)
  \quad \left(\because\ \blkref{complex_numbers_form_a_field}\ \text{: additive identity}\right) \\
&= O + 1_{\mathbb{C}}\left(I - \check{n}_\mu\right)
  \quad \left(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu)\right) \\
&= O + \left(I - \check{n}_\mu\right)
  \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I - \check{n}_\mu)\right) \\
&= I - \check{n}_\mu
  \quad \left(\because\ \blkref{zero_matrix_plus_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ X \to I - \check{n}_\mu)\right) \\
&= R_\mu^{(0)}
  \quad (\because R_\mu^{(0)} \text{: its definition (beginning of the proof)}) \\
&= R_\mu^{(\epsilon_\mu)}
  \quad (\because \text{the assumption of the case } \epsilon_\mu=0)
\end{aligned}`,
      ),
      paragraph(["Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
\Bigl(\epsilon_\mu\,\check{n}_\mu + (1-\epsilon_\mu)\left(I - \check{n}_\mu\right)\Bigr)
  \quad (\because \blkref{def_check_Q_epsilon}) \\
&= \prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}
  \quad (\because \text{the preceding two cases, applied to each factor simultaneously})
\end{aligned}`,
      ),
      paragraph([
        "In the chains below, \"",
        math(String.raw`\check{Q}_\epsilon`),
        ": its definition (beginning of the proof)\" refers to this equality.",
      ]),
      paragraph([
        "Step 0 (relations for a single index, and commutativity of the factors for distinct indices). We use, from ",
        ref("check_number_operator_idempotent"),
        " (3), the equality ",
        math(String.raw`\check{n}_\mu^2 = \check{n}_\mu`),
        ". First we rewrite (3) as a product:",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{n}_\mu\check{n}_\mu
&= \left(I\,\check{n}_\mu\right)\check{n}_\mu
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\check{n}_\mu^0\,\check{n}_\mu\right)\check{n}_\mu
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{: }\ A^0 := I\ (A \to \check{n}_\mu)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{n}_\mu^1\,\check{n}_\mu
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{: }\ A^{m+1} := A^m A\ (m \to 0,\ A \to \check{n}_\mu)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{n}_\mu^2
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{: }\ A^{m+1} := A^m A\ (m \to 1,\ A \to \check{n}_\mu)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{n}_\mu
   \quad \left(\because\ \blkref{check_number_operator_idempotent}\ \text{(3)}\right)
\end{aligned}`,
      ),
      paragraph(["Next, the products with different superscripts are zero in both orders:"]),
      displayMath(
        String.raw`\begin{aligned}
R_\mu^{(1)}R_\mu^{(0)}
&= \check{n}_\mu\left(I - \check{n}_\mu\right)
   \quad (\because R_\mu^{(1)}, R_\mu^{(0)} \text{: their definitions (beginning of the proof)}) \\
&= \check{n}_\mu\left(I + \left(-\check{n}_\mu\right)\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to \check{n}_\mu)\right) \\
&= \check{n}_\mu I + \check{n}_\mu\left(-\check{n}_\mu\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to I,\ C \to -\check{n}_\mu)\right) \\
&= \check{n}_\mu + \check{n}_\mu\left(-\check{n}_\mu\right)
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu)\right) \\
&= \check{n}_\mu + \left(-\left(\check{n}_\mu\check{n}_\mu\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to \check{n}_\mu)\right) \\
&= \check{n}_\mu - \check{n}_\mu\check{n}_\mu
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to \check{n}_\mu\check{n}_\mu)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{n}_\mu - \check{n}_\mu
   \quad (\because \text{the beginning of Step 0: } \check{n}_\mu\check{n}_\mu = \check{n}_\mu) \\
&= 0
   \quad \left(\because\ \blkref{matrix_difference_zero_iff_equal}\ \text{: the direction}\ \Leftarrow\ (m,p \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to \check{n}_\mu)\right)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
R_\mu^{(0)}R_\mu^{(1)}
&= \left(I - \check{n}_\mu\right)\check{n}_\mu
   \quad (\because R_\mu^{(0)}, R_\mu^{(1)} \text{: their definitions (beginning of the proof)}) \\
&= \left(I + \left(-\check{n}_\mu\right)\right)\check{n}_\mu
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to \check{n}_\mu)\right) \\
&= I\check{n}_\mu + \left(-\check{n}_\mu\right)\check{n}_\mu
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to -\check{n}_\mu,\ C \to \check{n}_\mu)\right) \\
&= \check{n}_\mu + \left(-\check{n}_\mu\right)\check{n}_\mu
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu)\right) \\
&= \check{n}_\mu + \left(-\left(\check{n}_\mu\check{n}_\mu\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to \check{n}_\mu)\right) \\
&= \check{n}_\mu - \check{n}_\mu\check{n}_\mu
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to \check{n}_\mu\check{n}_\mu)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{n}_\mu - \check{n}_\mu
   \quad (\because \text{the beginning of Step 0: } \check{n}_\mu\check{n}_\mu = \check{n}_\mu) \\
&= 0
   \quad \left(\because\ \blkref{matrix_difference_zero_iff_equal}\ \text{: the direction}\ \Leftarrow\ (m,p \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to \check{n}_\mu)\right)
\end{aligned}`,
      ),
      paragraph(["Next, the two idempotence relations (for ", math(String.raw`R_\mu^{(0)}R_\mu^{(0)}`), " we use the above ", math(String.raw`R_\mu^{(1)}R_\mu^{(0)} = 0`), "):"]),
      displayMath(
        String.raw`\begin{aligned}
R_\mu^{(1)}R_\mu^{(1)}
&= \check{n}_\mu\check{n}_\mu
   \quad (\because R_\mu^{(1)} \text{: its definition (beginning of the proof)}) \\
&= \check{n}_\mu
   \quad (\because \text{the beginning of Step 0: } \check{n}_\mu\check{n}_\mu = \check{n}_\mu) \\
&= R_\mu^{(1)}
   \quad (\because R_\mu^{(1)} \text{: its definition (beginning of the proof)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
R_\mu^{(0)}R_\mu^{(0)}
&= \left(I-\check{n}_\mu\right)\left(I-\check{n}_\mu\right)
   \quad (\because R_\mu^{(0)} \text{: its definition (beginning of the proof)}) \\
&= \left(I + \left(-\check{n}_\mu\right)\right)\left(I-\check{n}_\mu\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to \check{n}_\mu)\ \text{applied to the left factor}\right) \\
&= I\left(I-\check{n}_\mu\right) + \left(-\check{n}_\mu\right)\left(I-\check{n}_\mu\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to -\check{n}_\mu,\ C \to I-\check{n}_\mu)\right) \\
&= \left(I-\check{n}_\mu\right) + \left(-\check{n}_\mu\right)\left(I-\check{n}_\mu\right)
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I-\check{n}_\mu)\right) \\
&= \left(I-\check{n}_\mu\right) + \left(-\left(\check{n}_\mu\left(I-\check{n}_\mu\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to I-\check{n}_\mu)\right) \\
&= \left(I-\check{n}_\mu\right) - \check{n}_\mu\left(I-\check{n}_\mu\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I-\check{n}_\mu,\ B \to \check{n}_\mu\left(I-\check{n}_\mu\right))\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(I-\check{n}_\mu\right) - 0
   \quad (\because \text{the above } R_\mu^{(1)}R_\mu^{(0)} = \check{n}_\mu\left(I-\check{n}_\mu\right) = 0) \\
&= I-\check{n}_\mu
   \quad \left(\because\ \blkref{matrix_minus_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ X \to I-\check{n}_\mu)\right) \\
&= R_\mu^{(0)}
   \quad (\because R_\mu^{(0)} \text{: its definition (beginning of the proof)})
\end{aligned}`,
      ),
      paragraph(["Finally, the sum is the identity matrix:"]),
      displayMath(
        String.raw`\begin{aligned}
R_\mu^{(1)} + R_\mu^{(0)}
&= \check{n}_\mu + \left(I - \check{n}_\mu\right)
   \quad (\because R_\mu^{(1)}, R_\mu^{(0)} \text{: their definitions (beginning of the proof)}) \\
&= I
   \quad \left(\because\ \blkref{matrix_plus_difference_cancels}\ (m,p \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to I)\right)
\end{aligned}`,
      ),
      paragraph([
        "Next we show the commutativity of the factors for distinct indices. Let ",
        math(String.raw`\mu, \nu \in \check{\mathcal{M}}`),
        ", ",
        math(String.raw`\mu \neq \nu`),
        ". First we swap the order of a product with the identity matrix (",
        math(String.raw`Y \in \{\check{n}_\nu,\ I - \check{n}_\nu\}`),
        "):",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y\,I
&= Y
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to Y)\right) \\
&= I\,Y
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to Y)\ \text{from the right-hand side to the left-hand side}\right)
\end{aligned}`,
      ),
      paragraph(["Next, for the 4 pairs of superscripts:"]),
      displayMath(
        String.raw`\begin{aligned}
R_\nu^{(1)}R_\mu^{(1)}
&= \check{n}_\nu\check{n}_\mu
   \quad (\because R_\nu^{(1)}, R_\mu^{(1)} \text{: their definitions (beginning of the proof)}) \\
&= \check{n}_\mu\check{n}_\nu
   \quad \left(\because\ \blkref{check_number_operators_commute}\ (2)\ (\mu \to \nu,\ \nu \to \mu)\right) \\
&= R_\mu^{(1)}R_\nu^{(1)}
   \quad (\because R_\mu^{(1)}, R_\nu^{(1)} \text{: their definitions (beginning of the proof)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
R_\nu^{(1)}R_\mu^{(0)}
&= \check{n}_\nu\left(I - \check{n}_\mu\right)
   \quad (\because R_\nu^{(1)}, R_\mu^{(0)} \text{: their definitions (beginning of the proof)}) \\
&= \left(I - \check{n}_\mu\right)\check{n}_\nu
   \quad \left(\because\ \blkref{commuting_with_difference}\ (n \to 2^{M_{\mathrm{col}}},\ G \to \check{n}_\nu,\ X \to I,\ W \to \check{n}_\mu)\text{. The premises are the above}\ \check{n}_\nu I = I\check{n}_\nu\ \text{and}\ \blkref{check_number_operators_commute}\ (2)\ (\mu \to \nu,\ \nu \to \mu)\right) \\
&= R_\mu^{(0)}R_\nu^{(1)}
   \quad (\because R_\mu^{(0)}, R_\nu^{(1)} \text{: their definitions (beginning of the proof)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
R_\nu^{(0)}R_\mu^{(1)}
&= \left(I - \check{n}_\nu\right)\check{n}_\mu
   \quad (\because R_\nu^{(0)}, R_\mu^{(1)} \text{: their definitions (beginning of the proof)}) \\
&= \check{n}_\mu\left(I - \check{n}_\nu\right)
   \quad (\because \text{the equality}\ \check{n}_\nu\left(I - \check{n}_\mu\right) = \left(I - \check{n}_\mu\right)\check{n}_\nu\ \text{of the preceding chain, with}\ (\mu \to \nu,\ \nu \to \mu)\ \text{, from the right-hand side to the left-hand side}) \\
&= R_\mu^{(1)}R_\nu^{(0)}
   \quad (\because R_\mu^{(1)}, R_\nu^{(0)} \text{: their definitions (beginning of the proof)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
R_\nu^{(0)}R_\mu^{(0)}
&= \left(I - \check{n}_\nu\right)\left(I - \check{n}_\mu\right)
   \quad (\because R_\nu^{(0)}, R_\mu^{(0)} \text{: their definitions (beginning of the proof)}) \\
&= \left(I - \check{n}_\mu\right)\left(I - \check{n}_\nu\right)
   \quad \left(\because\ \blkref{commuting_with_difference}\ (n \to 2^{M_{\mathrm{col}}},\ G \to I - \check{n}_\nu,\ X \to I,\ W \to \check{n}_\mu)\text{. The premises are the above}\ \left(I - \check{n}_\nu\right)I = I\left(I - \check{n}_\nu\right)\ \text{and the preceding chain}\right) \\
&= R_\mu^{(0)}R_\nu^{(0)}
   \quad (\because R_\mu^{(0)}, R_\nu^{(0)} \text{: their definitions (beginning of the proof)})
\end{aligned}`,
      ),
      paragraph([
        "Hence for ",
        math(String.raw`\mu \neq \nu`),
        " and all ",
        math(String.raw`e, e' \in \{0,1\}`),
        ", ",
        math(String.raw`R_\nu^{(e')}R_\mu^{(e)} = R_\mu^{(e)}R_\nu^{(e')}`),
        " (below we call this \"the commutativity of Step 0\").",
      ]),
      paragraph([
        "Step 1 (proof of (1)). If ",
        math(String.raw`\epsilon \neq \epsilon'`),
        ", then for some ",
        math(String.raw`\nu \in \check{\mathcal{M}}`),
        " we have ",
        math(String.raw`\epsilon_\nu \neq \epsilon'_\nu`),
        ". First, ",
        math(String.raw`R_\nu^{(\epsilon_\nu)}`),
        " commutes with each factor of ",
        math(String.raw`\check{Q}_{\epsilon'}`),
        ", that is, with every ",
        math(String.raw`R_\mu^{(\epsilon'_\mu)}`),
        " (",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        "). If ",
        math(String.raw`\mu \neq \nu`),
        ", this follows from the commutativity of Step 0 (",
        math(String.raw`e' \to \epsilon_\nu,\ e \to \epsilon'_\mu`),
        "). If ",
        math(String.raw`\mu = \nu`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
R_\nu^{(\epsilon_\nu)}R_\nu^{(\epsilon'_\nu)}
&= 0
  \quad (\because (\epsilon_\nu,\epsilon'_\nu) = (1,0)\ \text{ uses Step 0's}\ R_\mu^{(1)}R_\mu^{(0)} = 0,\ (0,1)\ \text{ uses}\ R_\mu^{(0)}R_\mu^{(1)} = 0\ (\mu \to \nu)) \\
&= R_\nu^{(\epsilon'_\nu)}R_\nu^{(\epsilon_\nu)}
  \quad (\because (\epsilon_\nu,\epsilon'_\nu) = (1,0)\ \text{ uses Step 0's}\ R_\mu^{(0)}R_\mu^{(1)} = 0,\ (0,1)\ \text{ uses}\ R_\mu^{(1)}R_\mu^{(0)} = 0\ (\mu \to \nu)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph(["Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon \check{Q}_{\epsilon'}
&= \left(\prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\check{Q}_{\epsilon'}
  \quad (\because \check{Q}_\epsilon\text{: its definition (beginning of the proof)}) \\
&= \left(\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)R_\nu^{(\epsilon_\nu)}\right)\check{Q}_{\epsilon'}
  \quad \left(\because\ \blkref{moving_one_factor_of_finite_product_to_the_end}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_j \to R_j^{(\epsilon_j)})\text{. The premise}\ R_\nu^{(\epsilon_\nu)}R_j^{(\epsilon_j)} = R_j^{(\epsilon_j)}R_\nu^{(\epsilon_\nu)}\ (\nu < j)\ \text{is the commutativity of Step 0}\ (\mu \to j,\ e' \to \epsilon_\nu,\ e \to \epsilon_j)\right) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(R_\nu^{(\epsilon_\nu)}\check{Q}_{\epsilon'}\right)
  \quad \left(\because\ \blkref{mat_mult_associative}\ \left(m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \textstyle \prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)},\ B \to R_\nu^{(\epsilon_\nu)},\ C \to \check{Q}_{\epsilon'}\right)\right) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(R_\nu^{(\epsilon_\nu)}\prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)}\right)
  \quad (\because \check{Q}_{\epsilon'}\text{: its definition (beginning of the proof)}) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(\left(\prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)}\right)R_\nu^{(\epsilon_\nu)}\right)
  \quad \left(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ X \to R_\nu^{(\epsilon_\nu)},\ A_j \to R_j^{(\epsilon'_j)})\text{. The premise is the preceding commutativity}\right) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(\left(\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)}\right)R_\nu^{(\epsilon'_\nu)}\right)R_\nu^{(\epsilon_\nu)}\right)
  \quad \left(\because\ \blkref{moving_one_factor_of_finite_product_to_the_end}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_j \to R_j^{(\epsilon'_j)})\text{. The premise is the commutativity of Step 0}\ (\mu \to j,\ e' \to \epsilon'_\nu,\ e \to \epsilon'_j)\right) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)}\right)\left(R_\nu^{(\epsilon'_\nu)}R_\nu^{(\epsilon_\nu)}\right)\right)
  \quad \left(\because\ \blkref{mat_mult_associative}\ \left(m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \textstyle \prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)},\ B \to R_\nu^{(\epsilon'_\nu)},\ C \to R_\nu^{(\epsilon_\nu)}\right)\right) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)}\right)\cdot 0\right)
  \quad (\because (\epsilon'_\nu,\epsilon_\nu) = (0,1)\ \text{ uses Step 0's}\ R_\mu^{(0)}R_\mu^{(1)} = 0,\ (1,0)\ \text{ uses}\ R_\mu^{(1)}R_\mu^{(0)} = 0\ (\mu \to \nu)) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\cdot 0
  \quad \left(\because\ \blkref{zero_matrix_is_right_zero_of_mat_mult}\ \left(m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \textstyle \prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)}\right)\right) \\
&= 0
  \quad \left(\because\ \blkref{zero_matrix_is_right_zero_of_mat_mult}\ \left(m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \textstyle \prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\right)
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`\epsilon = \epsilon'`),
        ", each factor is idempotent by Step 0, so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon^2
&=\check{Q}_\epsilon^1\,\check{Q}_\epsilon
  \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{: }\ A^{m+1} := A^m A\ (m \to 1,\ A \to \check{Q}_\epsilon)\right) \\
&=\left(\check{Q}_\epsilon^0\,\check{Q}_\epsilon\right)\check{Q}_\epsilon
  \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{: }\ A^{m+1} := A^m A\ (m \to 0,\ A \to \check{Q}_\epsilon)\right) \\
&=\left(I\,\check{Q}_\epsilon\right)\check{Q}_\epsilon
  \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{: }\ A^0 := I\ (A \to \check{Q}_\epsilon)\right) \\
&=\check{Q}_\epsilon\check{Q}_\epsilon
  \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon)\right) \\
&=\left(\prod_{\mu=1}^{M_{\mathrm{col}}}R_\mu^{(\epsilon_\mu)}\right)
  \left(\prod_{\mu=1}^{M_{\mathrm{col}}}R_\mu^{(\epsilon_\mu)}\right)
  \quad (\because \check{Q}_\epsilon\text{: its definition (beginning of the proof), applied at 2 places}) \\
&=\prod_{\mu=1}^{M_{\mathrm{col}}}\left(R_\mu^{(\epsilon_\mu)}R_\mu^{(\epsilon_\mu)}\right)
  \quad \left(\because\ \blkref{product_of_two_finite_products_of_matrices}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_j \to R_j^{(\epsilon_j)},\ B_j \to R_j^{(\epsilon_j)})\text{. The premise}\ R_i^{(\epsilon_i)}R_j^{(\epsilon_j)} = R_j^{(\epsilon_j)}R_i^{(\epsilon_i)}\ (j < i)\ \text{is the commutativity of Step 0}\ (\nu \to i,\ \mu \to j,\ e' \to \epsilon_i,\ e \to \epsilon_j)\right) \\
&=\prod_{\mu=1}^{M_{\mathrm{col}}}R_\mu^{(\epsilon_\mu)}
  \quad (\because \text{the two idempotence relations of Step 0, applied to each factor simultaneously}) \\
&=\check{Q}_\epsilon
  \quad (\because \check{Q}_\epsilon\text{: its definition (beginning of the proof)})
\end{aligned}`,
      ),
      paragraph([
        "Step 2 (proof of (2)). We start from the left-hand side of the claim:",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \check{Q}_\epsilon
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}
   \quad (\because \check{Q}_\epsilon \text{: its definition (beginning of the proof)}) \\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}\left(R_\mu^{(1)} + R_\mu^{(0)}\right)
   \quad \left(\because\ \blkref{expansion_of_finite_product_of_two_term_sums}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_j^{(e)} \to R_j^{(e)})\ \text{from the right-hand side to the left-hand side}\right) \\
&= \prod_{\mu=1}^{M_{\mathrm{col}}} I
   \quad (\because \text{the fact from Step 0 that the sum is the identity matrix, applied to each factor simultaneously}) \\
&= I
   \quad \left(\because\ \blkref{finite_product_of_identity_matrices}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}})\right)
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (proof of (3)). Fix ",
        math(String.raw`\nu \in \check{\mathcal{M}}`),
        ". First, ",
        math(String.raw`\check{n}_\nu`),
        " commutes with each factor of ",
        math(String.raw`\check{Q}_\epsilon`),
        ", that is, with every ",
        math(String.raw`R_\mu^{(\epsilon_\mu)}`),
        " (",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        "). If ",
        math(String.raw`\mu \neq \nu`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{n}_\nu R_\mu^{(\epsilon_\mu)}
&=R_\nu^{(1)}R_\mu^{(\epsilon_\mu)}
  \quad (\because R_\nu^{(1)}\text{: its definition (beginning of the proof)}) \\
&=R_\mu^{(\epsilon_\mu)}R_\nu^{(1)}
  \quad (\because \text{the commutativity of Step 0}\ (e' \to 1,\ e \to \epsilon_\mu)) \\
&=R_\mu^{(\epsilon_\mu)}\check{n}_\nu
  \quad (\because R_\nu^{(1)}\text{: its definition (beginning of the proof)})
\end{aligned}`,
      ),
      paragraph([
        "If ",
        math(String.raw`\mu = \nu`),
        " and ",
        math(String.raw`\epsilon_\nu = 1`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{n}_\nu R_\nu^{(1)}
&=\check{n}_\nu\check{n}_\nu
  \quad (\because R_\nu^{(1)}\text{: its definition (beginning of the proof)}) \\
&=R_\nu^{(1)}\check{n}_\nu
  \quad (\because R_\nu^{(1)}\text{: its definition (beginning of the proof)})
\end{aligned}`,
      ),
      paragraph([
        "If ",
        math(String.raw`\mu = \nu`),
        " and ",
        math(String.raw`\epsilon_\nu = 0`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{n}_\nu R_\nu^{(0)}
&=R_\nu^{(1)}R_\nu^{(0)}
  \quad (\because R_\nu^{(1)}\text{: its definition (beginning of the proof)}) \\
&=0
  \quad (\because \text{Step 0:}\ R_\mu^{(1)}R_\mu^{(0)} = 0\ (\mu \to \nu)) \\
&=R_\nu^{(0)}R_\nu^{(1)}
  \quad (\because \text{Step 0:}\ R_\mu^{(0)}R_\mu^{(1)} = 0\ (\mu \to \nu)\ \text{from the right-hand side to the left-hand side}) \\
&=R_\nu^{(0)}\check{n}_\nu
  \quad (\because R_\nu^{(1)}\text{: its definition (beginning of the proof)})
\end{aligned}`,
      ),
      paragraph([
        "Next we compute ",
        math(String.raw`\check{n}_\nu R_\nu^{(\epsilon_\nu)}`),
        ".",
      ]),
      paragraph([
        "In the case ",
        math(String.raw`\epsilon_\nu = 1`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{n}_\nu R_\nu^{(1)}
&=\check{n}_\nu\check{n}_\nu
  \quad (\because R_\nu^{(1)}\text{: its definition (beginning of the proof)}) \\
&=\check{n}_\nu
  \quad (\because \text{the beginning of Step 0: } \check{n}_\mu\check{n}_\mu = \check{n}_\mu\ (\mu \to \nu)) \\
&=R_\nu^{(1)}
  \quad (\because R_\nu^{(1)}\text{: its definition (beginning of the proof)}) \\
&=1_{\mathbb{C}}\,R_\nu^{(1)}
  \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to R_\nu^{(1)})\ \text{from the right-hand side to the left-hand side}\right) \\
&=\epsilon_\nu R_\nu^{(\epsilon_\nu)}
  \quad (\because \text{the assumption of the case } \epsilon_\nu=1)
\end{aligned}`,
      ),
      paragraph([
        "In the case ",
        math(String.raw`\epsilon_\nu = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{n}_\nu R_\nu^{(0)}
&=\check{n}_\nu\left(I-\check{n}_\nu\right)
  \quad (\because R_\nu^{(0)}\text{: its definition (beginning of the proof)}) \\
&=\check{n}_\nu\left(I+\left(-\check{n}_\nu\right)\right)
  \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to \check{n}_\nu)\right) \\
&=\check{n}_\nu I+\check{n}_\nu\left(-\check{n}_\nu\right)
  \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\nu,\ B \to I,\ C \to -\check{n}_\nu)\right) \\
&=\check{n}_\nu+\check{n}_\nu\left(-\check{n}_\nu\right)
  \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\nu)\right) \\
&=\check{n}_\nu+\left(-\left(\check{n}_\nu\check{n}_\nu\right)\right)
  \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\nu,\ B \to \check{n}_\nu)\right) \\
&=\check{n}_\nu-\check{n}_\nu\check{n}_\nu
  \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\nu,\ B \to \check{n}_\nu\check{n}_\nu)\ \text{from the right-hand side to the left-hand side}\right) \\
&=\check{n}_\nu-\check{n}_\nu
  \quad (\because \text{the beginning of Step 0: } \check{n}_\mu\check{n}_\mu = \check{n}_\mu\ (\mu \to \nu)) \\
&=0
  \quad \left(\because\ \blkref{matrix_difference_zero_iff_equal}\ \text{: the direction}\ \Leftarrow\ (m,p \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\nu,\ B \to \check{n}_\nu)\right) \\
&=0_{\mathbb{C}}\,R_\nu^{(0)}
  \quad \left(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to R_\nu^{(0)})\ \text{from the right-hand side to the left-hand side}\right) \\
&=\epsilon_\nu R_\nu^{(\epsilon_\nu)}
  \quad (\because \text{the assumption of the case } \epsilon_\nu=0)
\end{aligned}`,
      ),
      paragraph([
        "Therefore, in both cases, ",
        math(String.raw`\check{n}_\nu R_\nu^{(\epsilon_\nu)} = \epsilon_\nu R_\nu^{(\epsilon_\nu)}`),
        ". We start from the left-hand side of the claim:",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{n}_\nu\check{Q}_\epsilon
&=\check{n}_\nu \prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}
  \quad (\because \check{Q}_\epsilon\text{: its definition (beginning of the proof)}) \\
&=\left(\prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\check{n}_\nu
  \quad \left(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ X \to \check{n}_\nu,\ A_j \to R_j^{(\epsilon_j)})\text{. The premises are the first three cases}\right) \\
&=\left(\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)R_\nu^{(\epsilon_\nu)}\right)\check{n}_\nu
  \quad \left(\because\ \blkref{moving_one_factor_of_finite_product_to_the_end}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_j \to R_j^{(\epsilon_j)})\text{. The premise is the commutativity of Step 0}\ (\mu \to j,\ e' \to \epsilon_\nu,\ e \to \epsilon_j)\right) \\
&=\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(R_\nu^{(\epsilon_\nu)}\check{n}_\nu\right)
  \quad \left(\because\ \blkref{mat_mult_associative}\ \left(m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \textstyle \prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)},\ B \to R_\nu^{(\epsilon_\nu)},\ C \to \check{n}_\nu\right)\right) \\
&=\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(\check{n}_\nu R_\nu^{(\epsilon_\nu)}\right)
  \quad (\because \text{of the first three cases, the two with}\ \mu = \nu\ \text{ (the first if }\epsilon_\nu = 1\ \text{, the second if }\epsilon_\nu = 0\ \text{), from the right-hand side to the left-hand side}) \\
&=\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(\epsilon_\nu R_\nu^{(\epsilon_\nu)}\right)
  \quad (\because \text{the preceding two cases}) \\
&=\epsilon_\nu\left(\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)R_\nu^{(\epsilon_\nu)}\right)
  \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \left(m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \epsilon_\nu,\ A \to \textstyle \prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)},\ B \to R_\nu^{(\epsilon_\nu)}\right)\right) \\
&=\epsilon_\nu \prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}
  \quad \left(\because\ \blkref{moving_one_factor_of_finite_product_to_the_end}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_j \to R_j^{(\epsilon_j)})\ \text{from the right-hand side to the left-hand side}\right) \\
&=\epsilon_\nu\check{Q}_\epsilon
  \quad (\because \check{Q}_\epsilon\text{: its definition (beginning of the proof)})
\end{aligned}`,
      ),
      paragraph(["For the product from the right,"]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon\check{n}_\nu
&=\left(\prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\check{n}_\nu
  \quad (\because \check{Q}_\epsilon\text{: its definition (beginning of the proof)}) \\
&=\check{n}_\nu \prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}
  \quad \left(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ X \to \check{n}_\nu,\ A_j \to R_j^{(\epsilon_j)})\ \text{from the right-hand side to the left-hand side. The premises are the first three cases}\right) \\
&=\check{n}_\nu\check{Q}_\epsilon
  \quad (\because \check{Q}_\epsilon\text{: its definition (beginning of the proof)}) \\
&=\epsilon_\nu\check{Q}_\epsilon
  \quad (\because \text{the preceding chain})
\end{aligned}`,
      ),
      paragraph([
        "Step 4 (proof of (4)). Since ",
        math(String.raw`\check{Q}_\epsilon = \prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}`),
        " is exactly a product, over ",
        math(String.raw`M_{\mathrm{col}}`),
        " distinct indices ",
        math(String.raw`1,\dots,M_{\mathrm{col}} \in \check{\mathcal{M}}`),
        ", of ",
        math(String.raw`R_\mu^{(e)}`),
        ", we can apply ",
        ref("trace_of_check_number_operator_product"),
        " with ",
        math(String.raw`k = M_{\mathrm{col}}`),
        ", ",
        math(String.raw`(\mu_1,\dots,\mu_{M_{\mathrm{col}}}) = (1,\dots,M_{\mathrm{col}})`),
        ", ",
        math(String.raw`(e_1,\dots,e_{M_{\mathrm{col}}}) = (\epsilon_1,\dots,\epsilon_{M_{\mathrm{col}}})`),
        ", and we obtain",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\check{Q}_\epsilon\right)
&= 2^{M_{\mathrm{col}}-M_{\mathrm{col}}}
  \quad (\because \blkref{trace_of_check_number_operator_product}\ \text{ (the application above)}) \\
&= 2^{0}
  \quad (\because M_{\mathrm{col}}-M_{\mathrm{col}}=0) \\
&= 1
  \quad \left(\because\ \blkref{def_power_of_complex_number}\ \text{: }\ z^0 := 1_{\mathbb{C}}\ (z \to 2)\right)
\end{aligned}`,
      ),
      paragraph([
        "(since all the elements of ",
        math(String.raw`\check{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
        " are used up, the exponent becomes ",
        math(String.raw`0`),
        ").",
      ]),
      paragraph([
        "Since ",
        math(String.raw`\check{Q}_\epsilon`),
        " is idempotent by Step 1,",
      ]),
      paragraph([
        "By ",
        ref("image_and_kernel_are_subspaces"),
        ", ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " is a subspace.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\dim_{\mathbb{C}}\mathrm{im}\,\check{Q}_\epsilon
&= \mathrm{tr}\!\left(\check{Q}_\epsilon\right)
  \quad (\because \text{the trace of an idempotent matrix is the dimension of its image (}\blkref{trace_of_idempotent}\text{). }\check{Q}_\epsilon\text{ is idempotent by Step 1}) \\
&= 1
  \quad (\because \text{the value computed above: } \mathrm{tr}(\check{Q}_\epsilon))
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-05: 代表の承認で、(5)（直和性）と、主張の最後の「すなわち … 直和に分解される」と、証明の Step 5 と次元の整合の段落を、参照用ノート claims_unused_by_chapter_goals_not_adopted.ts へ退避した。本文でこの主張を引く箇所は (1)〜(4) だけを使い、(5) はどこからも使われないため。",
        "2026-11-02: Step 2 の「可換な有限個の因子の積の分配法則による展開」を expansion_of_finite_product_of_two_term_sums の参照（右辺から左辺へ）にし、(2) の和を def_sum_over_binary_words で定めた（展開の項の数え方を説明していた段落は消した）。主張の中身は変えていない。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_33。",
        "009 章の joint_eigenspace_decomposition の半整数運動量版。段階構造は同じで、添字集合 I が {1,…,M} に、m が M に、tr(Q_ε) = 2^{M−m} が 1 に置き換わる。",
        "数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_02（M=2,3,4,5 の {0,1}^M を全列挙。tr(Q̌_ε) = 1 の残差 ≤ 1.1e-15、rank Q̌_ε = 1 を特異値で判定して違反 0 件）。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-11-02: Step 0 と Step 3 の名前だけの根拠「分配法則と、単位行列との積」4 か所を、matrix_difference_is_sum_with_negation・mat_mult_distributes_over_sum_in_*_factor・identity_matrix_is_*_unit_of_mat_mult・negation_factors_out_of_*_factor の 1 行 1 主張の鎖にした。R_μ^{(0)}R_μ^{(0)} は行列の加法の結合則を本文に持たないので、R_μ^{(1)}R_μ^{(0)} = 0 を先に示し、それと matrix_minus_zero_matrix を引く鎖にした（Step 0 の中で異なる上付き添字の積を冪等性より前に置いた）。主張は変えていない。Lean の Ising2D.CheckFermiSetup.nOp_mul_one_sub_nOp・one_sub_nOp_mul_nOp・one_sub_nOp_mul_self は同じ行の calc。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_24。",
        "2026-11-02: Step 0 と Step 3 の名前だけの根拠「行列の加法逆元」3 か所（ň − ň = 0）を matrix_difference_zero_iff_equal の ⟸ に、Step 0 の和の「行列の加法（加法逆元と単位元）」を新しい主張 matrix_plus_difference_cancels（A + (B − A) = B）に、冪等性の行 5 か所を、Step 0 の冒頭に置いた ň_μň_μ = ň_μ（check_number_operator_idempotent (3) の ň_μ^2 = ň_μ を def_exp (1) の冪から積へ運ぶ 5 行）の参照にした。本証明の 0 が零行列 O であることを冒頭に書いた（R_μ^{(0)}R_μ^{(0)} の鎖の行内の断り書きを移した）。主張は変えていない。Lean は冒頭の 5 行の calc Ising2D.CheckFermiSetup.nOp_mul_nOp_of_sq、nOp_mul_one_sub_nOp・one_sub_nOp_mul_nOp・one_sub_nOp_mul_self の段の付け替え、和の 2 行の calc nOp_add_one_sub_nOp。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_30。",
        "2026-11-02: Step 3 の名前だけの根拠「ε_ν=1 と単位元の積」を scalar_multiple_by_one を右辺から左辺へ引く行と場合の仮定の行に、「ε_ν=0 と零元の積」を zero_scalar_multiple_is_zero_matrix を右辺から左辺へ引く行と場合の仮定の行に、「Q̌_ε の定義とスカラーの分配」を Step 3 の最初の鎖・直前の二つの場合・scalar_multiple_factors_out_of_right_factor・異なる添字の因子の可換性・Q̌_ε の定義の 5 行に割った。主張の中身は変えていない。",
        "2026-11-02: Q̌_ε の有限積を def_finite_product_of_matrices の参照にし、Step 1 の最後の行「零行列は行列積の零元」を zero_matrix_is_right_zero_of_mat_mult に、Step 2 の最後の行「単位行列の有限積は単位行列」を finite_product_of_identity_matrices に替えた（どちらも新しく足した主張）。主張の中身は変えていない。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_32。",
        "2026-11-02: ∏_{μ≠ν} を使っていた 3 行（Step 1 の ε ≠ ε' の鎖、Step 3 の ň_νQ̌_ε の鎖の最初と最後）を、def_finite_product_of_matrices_omitting_one_index と moving_one_factor_of_finite_product_to_the_end の参照で書き直した（Step 1 は R_ν^{(ε_ν)} と Q̌_{ε'} の因子の可換性を先に示し、Step 3 は因子ごとの可換性の 3 つの場合を先に置いた）。主張の文の「因子は互いに可換なので、積の順序は問わない」は、有限積を左から掛けると定めたので外した。主張の中身は不変。SageMath は 050 の check_35。",
        "2026-11-02: Step 4 の「冪の零乗」を新しく足した def_power_of_complex_number の参照に、Step 5 の「単位行列の作用」を identity_matrix_is_left_unit_of_mat_mult（n → 1）に、「行列の作用の分配法則」2 か所を sum_over_binary_words_distributes_in_left_factor（p → 1）と新しく足した sum_over_binary_words_distributes_in_right_factor に、「零ベクトルへの行列の作用」を zero_matrix_is_right_zero_of_mat_mult（p → 1）に替えた。数ベクトルを 2^{M_col} 行 1 列の行列として扱うこと、数ベクトルの和が def_sum_over_binary_words によること、零ベクトルが O_{2^{M_col},1} であることを Step 5 の冒頭に書いた。主張の中身は不変。SageMath は 050 の check_36。",
        "2026-11-02: Step 5 の直和の鎖の 1 行目「Step 1 の直交性と冪等性」を、新しく足した sum_over_binary_words_with_one_nonzero_term の参照（右辺から左辺へ）と、その前提 Q̌_{ε'}y_ε = O（ε ≠ ε'）の 4 行の鎖（x_ε の取り方・mat_mult_associative（q → 1）・Step 1 の (1)・zero_matrix_is_left_zero_of_mat_mult（p → 1））、Q̌_{ε'}y_{ε'} = y_{ε'} の 4 行の鎖（mat_mult_associative・Step 1 の Q̌_εQ̌_ε = Q̌_ε）に替えた。散文「各項は像に属するから和は全体を張る」を、Q̌_εx ∈ im Q̌_ε を trace_of_idempotent の im の定義で述べる文にした。y_ε ∈ im Q̌_ε から y_ε = Q̌_εx_ε となる x_ε を取ることを書いた。主張の中身は不変。SageMath は 050 の check_joint_eigenspace_step5_direct_sum_first_line.sage。",
        "2026-11-03: 証明の冒頭で名前だけで置いていた Q̌_ε = ∏R_μ^{(ε_μ)} を、定義の因子 ε_μň_μ + (1−ε_μ)(I−ň_μ) が R_μ^{(ε_μ)} に等しいことの二場合の 10 行の鎖（場合の仮定・def_complex_difference・multiply_by_minus_one・complex_numbers_form_a_field（ε_μ = 0 は complex_times_zero_is_zero も）・scalar_multiple_by_one・zero_scalar_multiple_is_zero_matrix・matrix_plus_zero_matrix／zero_matrix_plus_matrix・R の定義）と、それを各因子へ同時に適用する 2 行の鎖にした。主張の中身は変えていない。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_48。",
      ],
    },
  },
  {
    id: "evenEigen_definition_check_g",
    kind: "definition",
    title: { tex: String.raw`\check{g}(\epsilon)\ \text{(definition)}` },
    labels: ["def_check_g"],
    lean: ["Ising2D.checkG", "Ising2D.checkG_eq_gval"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " (",
        ref("def_check_index_set"),
        "), define",
      ]),
      displayMath(
        String.raw`\check{g}(\epsilon) := \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)
\left(\epsilon_\mu - \tfrac{1}{2}\right) \in \mathbb{R}`,
      ),
      paragraph([
        "(",
        ref("def_gamma_theta"),
        "; the sum is the finite sum in ",
        math(String.raw`\mathbb{R}`),
        " of ",
        ref("def_finite_sum_of_real_numbers"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 eigenvalues_of_check_Vprime の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "evenEigen_006_claim_eigenvalues_of_check_Vprime",
    kind: "claim",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 8 },
    title: { tex: String.raw`\check{V}' \text{: eigenvalues}` },
    labels: ["eigenvalues_of_check_Vprime"],
    lean: ["Ising2D.eigenvalues_of_check_Vprime_checkG", "Ising2D.CheckFermiSetup.eigenvalues_of_check_Vprime", "Ising2D.CheckFermiSetup.Vprime_mul_Qproj", "Ising2D.CheckFermiSetup.Qproj_mul_Vprime", "Ising2D.CheckFermiSetup.Vprime_mulVec_of_mem_range", "Ising2D.CheckFermiSetup.Xop_mul_Qproj", "Ising2D.CheckFermiSetup.Xop_mul_Qproj_step1", "Ising2D.CheckFermiSetup.Qproj_mul_Xop", "Ising2D.CheckFermiSetup.Qproj_mul_Xop_step1", "Ising2D.CheckFermiSetup.Xop_pow_mul_Qproj", "Ising2D.CheckFermiSetup.Qproj_mul_Xop_pow", "Ising2D.CheckFermiSetup.partialExpSum_mul_Qproj", "Ising2D.CheckFermiSetup.Qproj_mul_partialExpSum", "Ising2D.CheckFermiSetup.partialExpSum_tendsto", "Ising2D.CheckFermiSetup.Qproj_mulVec_Qproj_mulVec"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", with ",
        math(String.raw`\check{Q}_\epsilon`),
        " of ",
        ref("def_check_Q_epsilon"),
        " and ",
        math(String.raw`\check{g}(\epsilon) \in \mathbb{R}`),
        " of ",
        ref("def_check_g"),
        ",",
      ]),
      displayMath(
        String.raw`\check{V}'\,\check{Q}_\epsilon = \check{Q}_\epsilon\,\check{V}'
= \exp(\check{g}(\epsilon))\,\check{Q}_\epsilon`,
      ),
      paragraph([
        "holds. The right-hand side is the matrix obtained by turning the real number ",
        math(String.raw`\exp(\check{g}(\epsilon))`),
        " into the element ",
        math(String.raw`(\exp(\check{g}(\epsilon)))_{\mathbb{C}}`),
        " of ",
        math(String.raw`\mathbb{C}`),
        " by ",
        ref("inclusion_rr_to_cc"),
        " and multiplying by it. That is, every nonzero element of ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " (the image of ",
        ref("def_matrix_image"),
        ") is an eigenvector of ",
        math(String.raw`\check{V}'`),
        " for the eigenvalue ",
        math(String.raw`(\exp(\check{g}(\epsilon)))_{\mathbb{C}}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1 (",
        math(String.raw`\check{X}\check{Q}_\epsilon = \check{g}(\epsilon)\check{Q}_\epsilon`),
        "). Since ",
        math(String.raw`\check{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
        " (",
        ref("def_check_index_set"),
        "), the sum defining ",
        math(String.raw`\check{X}`),
        " in ",
        ref("def_check_number_operator"),
        " (2) is the ",
        math(String.raw`\sum_{\mu=1}^{M_{\mathrm{col}}}`),
        " of ",
        ref("def_finite_sum_of_matrices"),
        ". When a real number multiplies a matrix, its image under ",
        ref("inclusion_rr_to_cc"),
        " is meant. By ",
        ref("real_inclusion_preserves_difference"),
        ", ",
        ref("real_inclusion_preserves_product"),
        ", and ",
        ref("real_inclusion_preserves_finite_sum"),
        ", the images of differences, products, and finite sums of real numbers are the differences, products, and finite sums of the images. In the chains below, a line that applies the same claim simultaneously to each term of the sum is marked \"applied to each term\".",
      ]),
      paragraph([
        "When ",
        math(String.raw`\epsilon_\mu=0`),
        ", the equality ",
        math(String.raw`\check n_\mu\check Q_\epsilon=O`),
        " from ",
        ref("check_joint_eigenspace_decomposition"),
        " (3) becomes ",
        math(String.raw`\check n_\mu\check Q_\epsilon=0_{\mathbb C}\check Q_\epsilon`),
        " by ",
        ref("zero_scalar_multiple_is_zero_matrix"),
        ". When ",
        math(String.raw`\epsilon_\mu=1`),
        ", the equality ",
        math(String.raw`1-\tfrac12=\tfrac12`),
        " follows from ",
        ref("real_one_minus_half_is_half"),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{X}\check{Q}_\epsilon
&= \left(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{def_check_number_operator}\ (2)\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \left(\left(\gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ (X_1,\dots,X_r) \to (\gamma(\tilde\theta_1)(\check{n}_1 - \tfrac12 I),\dots,\gamma(\tilde\theta_{M_{\mathrm{col}}})(\check{n}_{M_{\mathrm{col}}} - \tfrac12 I)),\ C \to \check{Q}_\epsilon)\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\left(\check{n}_\mu - \tfrac12 I\right)\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \gamma(\tilde\theta_\mu),\ A \to \check{n}_\mu - \tfrac12 I,\ B \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\left(\check{n}_\mu + \left(-\left(\tfrac12 I\right)\right)\right)\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to \tfrac12 I)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu\check{Q}_\epsilon + \left(-\left(\tfrac12 I\right)\right)\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to -\left(\tfrac12 I\right),\ C \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu\check{Q}_\epsilon + \left(-\left(\left(\tfrac12 I\right)\check{Q}_\epsilon\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \tfrac12 I,\ B \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu\check{Q}_\epsilon - \left(\tfrac12 I\right)\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu\check{Q}_\epsilon,\ B \to \left(\tfrac12 I\right)\check{Q}_\epsilon)\ \text{from the right-hand side to the left-hand side, applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu\check{Q}_\epsilon - \tfrac12\left(I\check{Q}_\epsilon\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \tfrac12,\ A \to I,\ B \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu\check{Q}_\epsilon - \tfrac12\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu\check{Q}_\epsilon - \tfrac12\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{check_joint_eigenspace_decomposition}\ (3)\ \text{:}\ \check{n}_\nu\check{Q}_\epsilon = \epsilon_\nu\check{Q}_\epsilon\ (\nu \to \mu)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\left(\epsilon_\mu - \tfrac12\right)\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \epsilon_\mu,\ b \to \tfrac12,\ A \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \left(\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \gamma(\tilde\theta_\mu),\ b \to \epsilon_\mu - \tfrac12,\ A \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \left(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ (c_1,\dots,c_r) \to (\gamma(\tilde\theta_1)(\epsilon_1 - \tfrac12),\dots,\gamma(\tilde\theta_{M_{\mathrm{col}}})(\epsilon_{M_{\mathrm{col}}} - \tfrac12)),\ A \to \check{Q}_\epsilon)\right) \\
&= \check{g}(\epsilon)\,\check{Q}_\epsilon
   \quad (\because \blkref{def_check_g})
\end{aligned}`,
      ),
      paragraph([
        "The form with multiplication from the right, ",
        math(String.raw`\check{Q}_\epsilon\check{X} = \check{g}(\epsilon)\check{Q}_\epsilon`),
        ", is also shown by a chain of the same form, using ",
        math(String.raw`\check{Q}_\epsilon\check{n}_\nu = \epsilon_\nu\check{Q}_\epsilon`),
        " of ",
        ref("check_joint_eigenspace_decomposition"),
        " (3).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon\check{X}
&= \check{Q}_\epsilon\left(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)
   \quad \left(\because\ \blkref{def_check_number_operator}\ (2)\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \left(\check{Q}_\epsilon\left(\gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)\right)
   \quad \left(\because\ \blkref{finite_sum_of_matrices_distributes_in_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ C \to \check{Q}_\epsilon,\ (X_1,\dots,X_r) \to (\gamma(\tilde\theta_1)(\check{n}_1 - \tfrac12 I),\dots,\gamma(\tilde\theta_{M_{\mathrm{col}}})(\check{n}_{M_{\mathrm{col}}} - \tfrac12 I)))\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{Q}_\epsilon\left(\check{n}_\mu - \tfrac12 I\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \gamma(\tilde\theta_\mu),\ A \to \check{Q}_\epsilon,\ B \to \check{n}_\mu - \tfrac12 I)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{Q}_\epsilon\left(\check{n}_\mu + \left(-\left(\tfrac12 I\right)\right)\right)\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{n}_\mu,\ B \to \tfrac12 I)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{Q}_\epsilon\check{n}_\mu + \check{Q}_\epsilon\left(-\left(\tfrac12 I\right)\right)\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon,\ B \to \check{n}_\mu,\ C \to -\left(\tfrac12 I\right))\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{Q}_\epsilon\check{n}_\mu + \left(-\left(\check{Q}_\epsilon\left(\tfrac12 I\right)\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon,\ B \to \tfrac12 I)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{Q}_\epsilon\check{n}_\mu - \check{Q}_\epsilon\left(\tfrac12 I\right)\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon\check{n}_\mu,\ B \to \check{Q}_\epsilon\left(\tfrac12 I\right))\ \text{from the right-hand side to the left-hand side, applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{Q}_\epsilon\check{n}_\mu - \tfrac12\left(\check{Q}_\epsilon I\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \tfrac12,\ A \to \check{Q}_\epsilon,\ B \to I)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\check{Q}_\epsilon\check{n}_\mu - \tfrac12\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu\check{Q}_\epsilon - \tfrac12\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{check_joint_eigenspace_decomposition}\ (3)\ \text{:}\ \check{Q}_\epsilon\check{n}_\nu = \epsilon_\nu\check{Q}_\epsilon\ (\nu \to \mu)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\left(\epsilon_\mu - \tfrac12\right)\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \epsilon_\mu,\ b \to \tfrac12,\ A \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \left(\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \gamma(\tilde\theta_\mu),\ b \to \epsilon_\mu - \tfrac12,\ A \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \left(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ (c_1,\dots,c_r) \to (\gamma(\tilde\theta_1)(\epsilon_1 - \tfrac12),\dots,\gamma(\tilde\theta_{M_{\mathrm{col}}})(\epsilon_{M_{\mathrm{col}}} - \tfrac12)),\ A \to \check{Q}_\epsilon)\right) \\
&= \check{g}(\epsilon)\,\check{Q}_\epsilon
   \quad (\because \blkref{def_check_g})
\end{aligned}`,
      ),
      paragraph([
        "In particular, ",
        math(String.raw`\check{X}\check{Q}_\epsilon = \check{Q}_\epsilon\check{X}`),
        " (both are equal to the same ",
        math(String.raw`\check{g}(\epsilon)\check{Q}_\epsilon`),
        ").",
      ]),
      paragraph([
        "Step 2 (",
        math(String.raw`\check{X}^k\check{Q}_\epsilon = \check{g}(\epsilon)^k\check{Q}_\epsilon`),
        "). Powers of matrices are given by ",
        math(String.raw`A^0 := I`),
        ", ",
        math(String.raw`A^{m+1} := A^m A`),
        " of ",
        ref("def_exp"),
        " (1). Powers of numbers are defined in this proof by ",
        math(String.raw`\check{g}(\epsilon)^0 := 1`),
        ", ",
        math(String.raw`\check{g}(\epsilon)^{k+1} := \check{g}(\epsilon)^k\,\check{g}(\epsilon)`),
        " (",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        "). Induction on ",
        math(String.raw`k`),
        ". For ",
        math(String.raw`k = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{X}^0\check{Q}_\epsilon
&= I\check{Q}_\epsilon
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\ (A \to \check{X})\right) \\
&= \check{Q}_\epsilon
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon)\right) \\
&= 1\,\check{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{g}(\epsilon)^0\check{Q}_\epsilon
   \quad (\because \check{g}(\epsilon)^0 := 1)
\end{aligned}`,
      ),
      paragraph([
        "Assuming ",
        math(String.raw`\check{X}^k\check{Q}_\epsilon = \check{g}(\epsilon)^k\check{Q}_\epsilon`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{X}^{k+1}\check{Q}_\epsilon
&= \left(\check{X}^k\check{X}\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^m A\ (m \to k,\ A \to \check{X})\right) \\
&= \check{X}^k\left(\check{X}\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \check{X}^k,\ B \to \check{X},\ C \to \check{Q}_\epsilon)\right) \\
&= \check{X}^k\left(\check{g}(\epsilon)\,\check{Q}_\epsilon\right)
   \quad (\because \text{Step 1}) \\
&= \check{g}(\epsilon)\left(\check{X}^k\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \check{g}(\epsilon),\ A \to \check{X}^k,\ B \to \check{Q}_\epsilon)\right) \\
&= \check{g}(\epsilon)\left(\check{g}(\epsilon)^k\check{Q}_\epsilon\right)
   \quad (\because \text{induction hypothesis}) \\
&= \left(\check{g}(\epsilon)\,\check{g}(\epsilon)^k\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \check{g}(\epsilon),\ b \to \check{g}(\epsilon)^k,\ A \to \check{Q}_\epsilon)\right) \\
&= \left(\check{g}(\epsilon)^k\,\check{g}(\epsilon)\right)\check{Q}_\epsilon
   \quad \left(\because\ \mathbb{C}\ \text{: commutativity of multiplication, }\blkref{complex_numbers_form_a_field}\right) \\
&= \check{g}(\epsilon)^{k+1}\check{Q}_\epsilon
   \quad (\because \check{g}(\epsilon)^{k+1} := \check{g}(\epsilon)^k\,\check{g}(\epsilon))
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (to the exponential function). By ",
        ref("def_exp"),
        ", ",
        math(String.raw`\check{V}' = \exp(\check{X}) = \sum_{k=0}^{\infty}\frac{1}{k!}\check{X}^k`),
        ", and this series converges with respect to the norm of ",
        ref("def_matrix_norm"),
        " by ",
        ref("matrix_exp_series_converges"),
        " (1). We write the partial sums as ",
        math(String.raw`E_K := \sum_{k=0}^{K}\frac{1}{k!}\check{X}^k`),
        " (",
        math(String.raw`K \in \mathbb{Z}_{\geq 0}`),
        "; the sum is that of ",
        ref("def_finite_sum_of_matrices_from_index_zero"),
        "). In the chains below, a line that applies the same claim simultaneously to each term of the sum is marked \"applied to each term\".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
E_K \check{Q}_\epsilon
&= \left(\sum_{k=0}^{K}\frac{1}{k!}\check{X}^k\right)\check{Q}_\epsilon
   \quad (\because E_K \text{: definition}) \\
&= \left(\sum_{j=1}^{K+1}\frac{1}{(j-1)!}\check{X}^{j-1}\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{def_finite_sum_of_matrices_from_index_zero}\ (m,n \to 2^{M_{\mathrm{col}}},\ X_k \to \tfrac{1}{k!}\check{X}^k)\right) \\
&= \sum_{j=1}^{K+1}\left(\left(\frac{1}{(j-1)!}\check{X}^{j-1}\right)\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ r \to K+1,\ (X_1,\dots,X_r) \to (\tfrac{1}{0!}\check{X}^{0},\dots,\tfrac{1}{K!}\check{X}^{K}),\ C \to \check{Q}_\epsilon)\right) \\
&= \sum_{j=1}^{K+1}\frac{1}{(j-1)!}\left(\check{X}^{j-1}\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \tfrac{1}{(j-1)!},\ A \to \check{X}^{j-1},\ B \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \sum_{j=1}^{K+1}\frac{1}{(j-1)!}\left(\check{g}(\epsilon)^{j-1}\check{Q}_\epsilon\right)
   \quad (\because \text{Step 2}\ (k \to j-1)\ \text{applied to each term}) \\
&= \sum_{j=1}^{K+1}\left(\frac{1}{(j-1)!}\check{g}(\epsilon)^{j-1}\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \tfrac{1}{(j-1)!},\ b \to \check{g}(\epsilon)^{j-1},\ A \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \left(\sum_{j=1}^{K+1}\frac{1}{(j-1)!}\check{g}(\epsilon)^{j-1}\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ r \to K+1,\ (c_1,\dots,c_r) \to (\tfrac{1}{0!}\check{g}(\epsilon)^{0},\dots,\tfrac{1}{K!}\check{g}(\epsilon)^{K}),\ A \to \check{Q}_\epsilon)\right) \\
&= \left(\sum_{k=0}^{K}\frac{1}{k!}\check{g}(\epsilon)^k\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{def_finite_sum_of_complex_numbers_from_index_zero}\ (z_k \to \tfrac{1}{k!}\check{g}(\epsilon)^k)\ \text{from the right-hand side to the left-hand side}\right)
\end{aligned}`,
      ),
      paragraph([
        "We take the limit ",
        math(String.raw`K \to \infty`),
        ". The limit is in the sense of ",
        ref("def_matrix_norm"),
        ", and ",
        math(String.raw`\lim`),
        " of a sequence of matrices denotes the limit, which is uniquely determined by ",
        ref("matrix_norm_triangle_inequality"),
        " (4).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{V}'\,\check{Q}_\epsilon
&= \left(\lim_{K\to\infty} E_K\right)\check{Q}_\epsilon
   \quad (\because \check{V}' = \exp(\check{X}) \text{ is the limit of the partial sums } E_K \text{. }\blkref{def_exp}\text{ and }\blkref{matrix_exp_series_converges}\ (1)\ (N \to K,\ A \to \check{X})) \\
&= \lim_{K\to\infty}\left(E_K\,\check{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{matrix_multiplication_continuity}\ (\text{the set of coefficients } K \to \mathbb{C},\ n \to 2^{M_{\mathrm{col}}},\ (A_N)_N \to (E_N)_N,\ A \to \check{V}',\ B \to \check{Q}_\epsilon)\right) \\
&= \lim_{K\to\infty}\left(\left(\sum_{k=0}^{K}\frac{1}{k!}\check{g}(\epsilon)^k\right)
   \check{Q}_\epsilon\right)
   \quad (\because \text{the chain of partial sums above, for each } K \text{}) \\
&= \lim_{K\to\infty}\left(\left(\sum_{k=0}^{K}\frac{1}{k!}\left(\check{g}(\epsilon)_{\mathbb{C}}\right)^k\right)
   \check{Q}_\epsilon\right)
   \quad \left(\because\ \text{the coefficient } \check{g}(\epsilon) \in \mathbb{R} \text{ in the chain is multiplied as the element given by }\blkref{inclusion_rr_to_cc}\text{, namely } \check{g}(\epsilon)_{\mathbb{C}} \text{}\right) \\
&= \lim_{K\to\infty}\left(\left(\sum_{k=0}^{K}\frac{\left(\check{g}(\epsilon)_{\mathbb{C}}\right)^k}{k!}\right)
   \check{Q}_\epsilon\right)
   \quad \left(\because\ \tfrac{1}{k!}\,z = z \cdot \tfrac{1}{k!} =: \tfrac{z}{k!}\ (z \in \mathbb{C}\text{; commutativity of multiplication and the notation for the terms of the partial sums in }\blkref{scalar_exp_is_limit_of_partial_sums}\text{})\ \text{applied to each term}\right) \\
&= \exp\!\left(\check{g}(\epsilon)_{\mathbb{C}}\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_exp_is_limit_of_partial_sums}\ (\text{the set of coefficients } K \to \mathbb{C},\ x \to \check{g}(\epsilon)_{\mathbb{C}})\ \text{gives the limit } c_N \to c \text{, which is taken as the assumption of}\ \blkref{scalar_sequence_times_matrix_converges}\ (n \to 2^{M_{\mathrm{col}}},\ c_N \to \textstyle\sum_{k=0}^{N}\frac{(\check{g}(\epsilon)_{\mathbb{C}})^k}{k!},\ c \to \exp(\check{g}(\epsilon)_{\mathbb{C}}),\ A \to \check{Q}_\epsilon)\ \text{and }\blkref{matrix_norm_triangle_inequality}\ (4)\right) \\
&= \left(\exp(\check{g}(\epsilon))\right)_{\mathbb{C}}\check{Q}_\epsilon
   \quad \left(\because\ \blkref{complex_exp_of_real_argument}\ (x \to \check{g}(\epsilon))\right)
\end{aligned}`,
      ),
      paragraph([
        "Step 3' (the form with multiplication from the right). From ",
        math(String.raw`\check{Q}_\epsilon\check{X} = \check{g}(\epsilon)\check{Q}_\epsilon`),
        " of Step 1, we argue by induction on ", math(String.raw`k`), " (powers are as in Step 2). For ",
        math(String.raw`k=0`), ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon\check{X}^0
&= \check{Q}_\epsilon I
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\ (A \to \check{X})\right) \\
&= \check{Q}_\epsilon
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon)\right) \\
&= 1\,\check{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{g}(\epsilon)^0\check{Q}_\epsilon
   \quad (\because \check{g}(\epsilon)^0 := 1)
\end{aligned}`,
      ),
      paragraph([
        "Assuming ",
        math(String.raw`\check{Q}_\epsilon\check{X}^k=\check{g}(\epsilon)^k\check{Q}_\epsilon`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon\check{X}^{k+1}
&= \check{Q}_\epsilon\left(\check{X}^k\check{X}\right)
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^m A\ (m \to k,\ A \to \check{X})\right) \\
&= \left(\check{Q}_\epsilon\check{X}^k\right)\check{X}
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon,\ B \to \check{X}^k,\ C \to \check{X})\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\check{g}(\epsilon)^k\check{Q}_\epsilon\right)\check{X}
   \quad (\because \text{induction hypothesis}) \\
&= \check{g}(\epsilon)^k\left(\check{Q}_\epsilon\check{X}\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \check{g}(\epsilon)^k,\ A \to \check{Q}_\epsilon,\ B \to \check{X})\right) \\
&= \check{g}(\epsilon)^k\left(\check{g}(\epsilon)\check{Q}_\epsilon\right)
   \quad (\because \text{Step 1, the form with multiplication from the right}) \\
&= \left(\check{g}(\epsilon)^k\,\check{g}(\epsilon)\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \check{g}(\epsilon)^k,\ b \to \check{g}(\epsilon),\ A \to \check{Q}_\epsilon)\right) \\
&= \check{g}(\epsilon)^{k+1}\check{Q}_\epsilon
   \quad (\because \check{g}(\epsilon)^{k+1} := \check{g}(\epsilon)^k\,\check{g}(\epsilon))
\end{aligned}`,
      ),
      paragraph([
        "Hence this equality holds for all ", math(String.raw`k\in\mathbb{Z}_{\geq 0}`), ". ",
        "For the same partial sums ", math(String.raw`E_K`), " as in Step 3 (\"applied to each term\" has the same meaning as in Step 3),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon E_K
&= \check{Q}_\epsilon\left(\sum_{k=0}^{K}\frac{1}{k!}\check{X}^k\right)
   \quad (\because E_K \text{: definition}) \\
&= \check{Q}_\epsilon\left(\sum_{j=1}^{K+1}\frac{1}{(j-1)!}\check{X}^{j-1}\right)
   \quad \left(\because\ \blkref{def_finite_sum_of_matrices_from_index_zero}\ (m,n \to 2^{M_{\mathrm{col}}},\ X_k \to \tfrac{1}{k!}\check{X}^k)\right) \\
&= \sum_{j=1}^{K+1}\left(\check{Q}_\epsilon\left(\frac{1}{(j-1)!}\check{X}^{j-1}\right)\right)
   \quad \left(\because\ \blkref{finite_sum_of_matrices_distributes_in_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ r \to K+1,\ C \to \check{Q}_\epsilon,\ (X_1,\dots,X_r) \to (\tfrac{1}{0!}\check{X}^{0},\dots,\tfrac{1}{K!}\check{X}^{K}))\right) \\
&= \sum_{j=1}^{K+1}\frac{1}{(j-1)!}\left(\check{Q}_\epsilon\check{X}^{j-1}\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \tfrac{1}{(j-1)!},\ A \to \check{Q}_\epsilon,\ B \to \check{X}^{j-1})\ \text{applied to each term}\right) \\
&= \sum_{j=1}^{K+1}\frac{1}{(j-1)!}\left(\check{g}(\epsilon)^{j-1}\check{Q}_\epsilon\right)
   \quad (\because \text{the induction above}\ (k \to j-1)\ \text{applied to each term}) \\
&= \sum_{j=1}^{K+1}\left(\frac{1}{(j-1)!}\check{g}(\epsilon)^{j-1}\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \tfrac{1}{(j-1)!},\ b \to \check{g}(\epsilon)^{j-1},\ A \to \check{Q}_\epsilon)\ \text{applied to each term}\right) \\
&= \left(\sum_{j=1}^{K+1}\frac{1}{(j-1)!}\check{g}(\epsilon)^{j-1}\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ r \to K+1,\ (c_1,\dots,c_r) \to (\tfrac{1}{0!}\check{g}(\epsilon)^{0},\dots,\tfrac{1}{K!}\check{g}(\epsilon)^{K}),\ A \to \check{Q}_\epsilon)\right) \\
&= \left(\sum_{k=0}^{K}\frac{1}{k!}\check{g}(\epsilon)^k\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{def_finite_sum_of_complex_numbers_from_index_zero}\ (z_k \to \tfrac{1}{k!}\check{g}(\epsilon)^k)\ \text{from the right-hand side to the left-hand side}\right)
\end{aligned}`,
      ),
      paragraph([
        "We take the limit ", math(String.raw`K\to\infty`), " (", math(String.raw`\lim`), " is treated as in the limit chain of Step 3).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon\check{V}'
&= \check{Q}_\epsilon\left(\lim_{K\to\infty}E_K\right)
   \quad (\because \check{V}'=\exp(\check{X}) \text{ is the limit of the partial sums }E_K\text{. The series expression in Step 3}) \\
&= \lim_{K\to\infty}\left(\check{Q}_\epsilon E_K\right)
   \quad \left(\because\ \blkref{matrix_multiplication_continuity_in_right_factor}\ (n \to 2^{M_{\mathrm{col}}},\ (A_N)_N \to (E_N)_N,\ A \to \check{V}',\ B \to \check{Q}_\epsilon)\right) \\
&= \lim_{K\to\infty}\left(\left(\sum_{k=0}^{K}\frac{1}{k!}\check{g}(\epsilon)^k\right)\check{Q}_\epsilon\right)
   \quad (\because \text{the chain of partial sums above, for each } K \text{}) \\
&= \lim_{K\to\infty}\left(\left(\sum_{k=0}^{K}\frac{1}{k!}\left(\check{g}(\epsilon)_{\mathbb{C}}\right)^k\right)
   \check{Q}_\epsilon\right)
   \quad \left(\because\ \text{the coefficient } \check{g}(\epsilon) \in \mathbb{R} \text{ in the chain is multiplied as the element given by }\blkref{inclusion_rr_to_cc}\text{, namely } \check{g}(\epsilon)_{\mathbb{C}} \text{}\right) \\
&= \lim_{K\to\infty}\left(\left(\sum_{k=0}^{K}\frac{\left(\check{g}(\epsilon)_{\mathbb{C}}\right)^k}{k!}\right)\check{Q}_\epsilon\right)
   \quad \left(\because\ \tfrac{1}{k!}\,z = z \cdot \tfrac{1}{k!} =: \tfrac{z}{k!}\ (z \in \mathbb{C}\text{; commutativity of multiplication and the notation for the terms of the partial sums in }\blkref{scalar_exp_is_limit_of_partial_sums}\text{})\ \text{applied to each term}\right) \\
&= \exp\!\left(\check{g}(\epsilon)_{\mathbb{C}}\right)\check{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_exp_is_limit_of_partial_sums}\ (\text{the set of coefficients } K \to \mathbb{C},\ x \to \check{g}(\epsilon)_{\mathbb{C}})\ \text{gives the limit } c_N \to c \text{, which is taken as the assumption of}\ \blkref{scalar_sequence_times_matrix_converges}\ (n \to 2^{M_{\mathrm{col}}},\ c_N \to \textstyle\sum_{k=0}^{N}\frac{(\check{g}(\epsilon)_{\mathbb{C}})^k}{k!},\ c \to \exp(\check{g}(\epsilon)_{\mathbb{C}}),\ A \to \check{Q}_\epsilon)\ \text{and }\blkref{matrix_norm_triangle_inequality}\ (4)\right) \\
&= \left(\exp(\check{g}(\epsilon))\right)_{\mathbb{C}}\check{Q}_\epsilon
   \quad \left(\because\ \blkref{complex_exp_of_real_argument}\ (x \to \check{g}(\epsilon))\right) \\
&= \check{V}'\check{Q}_\epsilon
   \quad (\because \text{the limit chain of Step 3})
\end{aligned}`,
      ),
      paragraph([
        "is obtained.",
      ]),
      paragraph([
        "Step 4 (restatement in terms of eigenvalues). If ",
        math(String.raw`y \in \mathrm{im}\,\check{Q}_\epsilon`),
        ", then we can write ",
        math(String.raw`y = \check{Q}_\epsilon x`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon y
&= \check{Q}_\epsilon\left(\check{Q}_\epsilon x\right)
   \quad (\because y = \check{Q}_\epsilon x \text{ as written}) \\
&= \left(\check{Q}_\epsilon\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to \check{Q}_\epsilon,\ B \to \check{Q}_\epsilon,\ C \to x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\left(I\check{Q}_\epsilon\right)\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\left(\check{Q}_\epsilon^0\check{Q}_\epsilon\right)\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\ (A \to \check{Q}_\epsilon)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\check{Q}_\epsilon^1\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^m A\ (m \to 0,\ A \to \check{Q}_\epsilon)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{Q}_\epsilon^2 x
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^m A\ (m \to 1,\ A \to \check{Q}_\epsilon)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{Q}_\epsilon x
   \quad \left(\because\ \blkref{check_joint_eigenspace_decomposition}\ (1)\ \text{:}\ \check{Q}_\epsilon^2 = \check{Q}_\epsilon\right) \\
&= y
   \quad (\because y = \check{Q}_\epsilon x \text{ as written})
\end{aligned}`,
      ),
      paragraph([
        "holds (idempotence is given by ",
        ref("check_joint_eigenspace_decomposition"),
        " (1)). Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{V}' y
&= \check{V}'\left(\check{Q}_\epsilon y\right)
   \quad (\because \text{the equality above }\check{Q}_\epsilon y = y\ \text{from the right-hand side to the left-hand side}) \\
&= \left(\check{V}'\check{Q}_\epsilon\right)y
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to \check{V}',\ B \to \check{Q}_\epsilon,\ C \to y)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\left(\exp(\check{g}(\epsilon))\right)_{\mathbb{C}}\check{Q}_\epsilon\right)y
   \quad (\because \text{the limit chain of Step 3}) \\
&= \left(\exp(\check{g}(\epsilon))\right)_{\mathbb{C}}\left(\check{Q}_\epsilon y\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ a \to (\exp(\check{g}(\epsilon)))_{\mathbb{C}},\ A \to \check{Q}_\epsilon,\ B \to y)\right) \\
&= \left(\exp(\check{g}(\epsilon))\right)_{\mathbb{C}}y
   \quad (\because \text{the equality above }\check{Q}_\epsilon y = y)
\end{aligned}`,
      ),
      paragraph([
        "holds. Hence, if ",
        math(String.raw`y \in \mathrm{im}\,\check{Q}_\epsilon`),
        " satisfies ",
        math(String.raw`y \neq O`),
        " (",
        math(String.raw`O \in \mathrm{Mat}(2^{M_{\mathrm{col}}},1,\mathbb{C})`),
        " is the zero matrix of ",
        ref("def_zero_matrix"),
        "), then ",
        math(String.raw`y`),
        " is an eigenvector of ",
        math(String.raw`\check{V}'`),
        " for the eigenvalue ",
        math(String.raw`(\exp(\check{g}(\epsilon)))_{\mathbb{C}}`),
        " (",
        ref("def_eigenvector"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-05: 代表の承認で、主張の「(5) より V̌' は対角化可能で、固有値は重複度を込めて exp(ǧ(ε)) で尽くされる。とくに固有値はすべて正の実数」と「固有値がすべて相異なることは主張しない」の段落、証明の直和の段落と exp(ǧ(ε)) > 0 の段落を、参照用ノート claims_unused_by_chapter_goals_not_adopted.ts へ退避した。本文でこの主張を引く箇所は射影の等式と ǧ の定義だけを使うため。Step 4 の鎖の後に、im Q̌_ε の 0 でない元が固有ベクトルであることを def_eigenvector で結ぶ一文を足した（もとは退避した直和の段落の中で述べていた）。",
        "009 章の eigenvalues_of_Vprime の半整数運動量版。重複度 2^{M-m} が m = M により 1 になる。",
        "V̌' Q̌_ε = Q̌_ε V̌' = e^{ǧ(ε)} Q̌_ε の「左から掛ける形」（Step 3'）を明示してある。max_eigenvalue_of_V_plus_simple (3) がこの形を使うため（Lean 側は Ising2D.CheckFermiSetup.Qproj_mul_Vprime / Ising2D.Qproj_mul_VPlus）。根拠は X̌ と Q̌_ε の可換性で、これは check_joint_eigenspace_decomposition (3) の両側版から従う。",
        "「固有値がすべて相異なるわけではない」ことは一次情報で確認した（sagemath/check/050_claim_even_sector_eigenvalues/check_03。M=2..5・6 組の (K1,K2) で、相異なる ε が同じ固有値を与える隣接ペアが 144 件現れる）。本文でも相異なるとは主張していない。",
        "数値検証: 同 check_03（X̌Q̌_ε = ǧ(ε)Q̌_ε、V̌'Q̌_ε = e^{ǧ(ε)}Q̌_ε、Sage の固有値集合との一致。残差 ≤ 8.0e-12）。",
        "2026-11-02: Step 2・Step 3' の帰納法と Step 4 の名前だけの根拠「行列の冪の定義と積の結合法則」「スカラー倍と行列の積の交換」「スカラー倍の結合法則」「行列積の結合法則」7 か所を、def_exp (1) の冪・mat_mult_associative・scalar_multiple_factors_out_of_*_factor・scalar_multiple_is_associative・ℂ の積の交換律の 1 行 1 主張の鎖にした。def_exp (1) の冪は A^{m+1} := A^m A なので、Step 2 は X̌^{k+1} = X̌^k X̌ から始めて Step 1 を先に使い、帰納法の仮定を後に使う順に組み直した。k = 0 の「自明」「単位行列の右単位元」も def_exp (1)・単位行列の主張・scalar_multiple_by_one の鎖にし、数の冪 ǧ(ε)^k を証明の中で定めた。Step 4 の Q̌_ε^2 は def_exp (1) の冪から Q̌_εQ̌_ε へ運び、冪等性の行を check_joint_eigenspace_decomposition (1) のラベル参照にした。主張は変えていない。Lean の Ising2D.CheckFermiSetup.Xop_pow_mul_Qproj・Qproj_mul_Xop_pow・Qproj_mulVec_Qproj_mulVec は同じ行の calc。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_25。",
        "2026-11-03: Step 1 の左から掛ける形の鎖の名前だけの根拠「行列の積の分配法則」「同時固有空間分解 (3)」「有限和のくくり出し」を、1 行 1 主張の 14 行の鎖にした。新しく足した主張 finite_sum_of_matrices_distributes_in_left_factor（(ΣX_j)C = Σ(X_jC)）・difference_of_scalar_multiples_of_one_matrix（aA − bA = (a − b)A）と、既存の scalar_multiple_factors_out_of_left_factor・matrix_difference_is_sum_with_negation・mat_mult_distributes_over_sum_in_left_factor・negation_factors_out_of_left_factor・identity_matrix_is_left_unit_of_mat_mult・check_joint_eigenspace_decomposition (3)・scalar_multiple_is_associative・finite_sum_of_scalar_multiples_of_one_matrix を引く。主張は変えていない。Lean の Ising2D.CheckFermiSetup.Xop_mul_Qproj_step1 は同じ行の calc。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_eigenvalues_of_check_Vprime_step1_left_chain.sage。",
        "2026-11-03: Step 1 の右から掛ける形 Q̌_εX̌ = ǧ(ε)Q̌_ε を「同じ計算を (3) の右から掛ける形に対して行えば」と名前だけで済ませていた段落を、Q̌_εX̌ から始める 1 行 1 主張の 14 行の鎖にした。新しく足した主張 finite_sum_of_matrices_distributes_in_right_factor（C(ΣX_j) = Σ(CX_j)）と、既存の scalar_multiple_factors_out_of_right_factor・matrix_difference_is_sum_with_negation・mat_mult_distributes_over_sum_in_right_factor・negation_factors_out_of_right_factor・identity_matrix_is_right_unit_of_mat_mult・check_joint_eigenspace_decomposition (3) の Q̌_εň_ν = ε_νQ̌_ε・difference_of_scalar_multiples_of_one_matrix・scalar_multiple_is_associative・finite_sum_of_scalar_multiples_of_one_matrix を引く。主張は変えていない。Lean の Ising2D.CheckFermiSetup.Qproj_mul_Xop_step1 は同じ行の calc。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_eigenvalues_of_check_Vprime_step1_right_chain.sage。",
        "2026-11-03: Step 3・Step 3' の部分和の鎖の名前だけの根拠「有限和と行列積の分配法則」「有限和からの共通因子のくくり出し」を、新しく足した定義 def_finite_sum_of_matrices_from_index_zero・def_finite_sum_of_complex_numbers_from_index_zero（添字 0 からの和を添字 1 からの和へずらす）と、finite_sum_of_matrices_distributes_in_left_factor（右からの形は _right_factor）・scalar_multiple_factors_out_of_left_factor（_right_factor）・Step 2（Step 3' の帰納法）・scalar_multiple_is_associative・finite_sum_of_scalar_multiples_of_one_matrix の 1 行 1 主張の 8 行の鎖にした。部分和の係数の和は Σ(1/k!)ǧ^k の形に揃え、極限の鎖の 3 行目も同じ形にした（主張は不変）。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_eigenvalues_of_check_Vprime_step3_partial_sum_chains.sage。",
        "2026-11-03: Step 3・Step 3' の極限の鎖の最後の行「実指数級数の収束と極限の一意性」が引いていた real_exp_series_converges は a ∈ ℝ_{≥0} についての主張で、ǧ(ε) < 0（例えば ε = 0）を覆わず、数の列の極限を行列のスカラー倍の列の極限へ移す段も無かった。scalar_exp_is_limit_of_partial_sums（K = ℂ、すべての x を覆う）・新しく足した scalar_sequence_times_matrix_converges・complex_exp_of_real_argument の 3 行に分けた。Step 3' の「行列積の連続性」は右の因子が動く形なので、新しく足した matrix_multiplication_continuity_in_right_factor を引いた。行列の列の lim の一意性は鎖の前の段落で matrix_norm_triangle_inequality (4) を引いて宣言した。鎖の中の係数 ǧ(ε) は inclusion_rr_to_cc の ǧ(ε)_ℂ と書く行を足した（Step 1・Step 2・部分和の鎖が ǧ(ε) を ℂ の係数として使っている件は論文全体の帰属の件に残る）。主張の右辺が (exp(ǧ(ε)))_ℂ を掛けた行列であることを主張文に書いた（主張の強さは変えていない）。",
        "2026-11-03: Step 4 の後半の鎖 V̌'y = V̌'(Q̌_εy) = exp(ǧ)Q̌_εy = exp(ǧ)y が、2 行目で (V̌'Q̌_ε)y = V̌'(Q̌_εy) とスカラー倍の作用を名前を出さずに使っていたのを、mat_mult_associative（q → 1）・Step 3 の極限の鎖・scalar_multiple_factors_out_of_left_factor（p → 1）の 1 行 1 主張の 5 行にした。係数は Step 3 の主張文どおり (exp(ǧ(ε)))_ℂ と書いた。主張は変えていない。Lean の Ising2D.CheckFermiSetup.Vprime_mulVec_of_mem_range は同じ行の calc。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_eigenvalues_of_check_Vprime_step4_eigenvector_chain.sage。",
        "2026-11-04: SageMath の検算を付けたときのレビューで、主張文の「im Q̌_ε の各元は V̌' の固有ベクトル」が 0 で破れる（固有ベクトルは 0 でない）ので「0 でない各元」に直し、直和の段落の「1 次元なので 1 本」に check_joint_eigenspace_decomposition (4) の参照と、その元が固有ベクトルである理由を足した。数値検証: sagemath/check/eigenvalues_of_check_Vprime/（証明の各行は移した検算、主張そのものは check_claim_statements.sage）。",
        "2026-11-03: 証明の最後の段落「ǧ(ε) ∈ ℝ（gamma_theta_tilde_mu_positive より γ(θ̃_μ) ∈ ℝ_{>0}）なので exp(ǧ(ε)) > 0」は、実数の exp が正であることを名前を出さずに使い、要らない γ の正値性を根拠に挙げていた。real_exp_positive（x → ǧ(ε)）を引く 1 行にし、ǧ(ε) ∈ ℝ の根拠は主張の ǧ の定義とした。主張の ǧ の定義に、和が def_finite_sum_of_real_numbers の ℝ の有限和であることを書いた。主張は変えていない。Lean の Ising2D.CheckFermiSetup.exp_gval_pos は real_exp_positive の具体版 Ising2D.real_exp_positive（MathematicalTools/MatrixExponentialAndCommutators/ClaimRealExpPositive.lean）を引く。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_eigenvalues_of_check_Vprime_positivity.sage。",
        "2026-12-07（Lean の点検の直し）: Step 3 の前置きの「この級数は … のノルムについて収束する」の根拠が exp_converges（各点収束・成分の収束・線型写像の級数の主張で、ノルム収束を述べない）を指していた誤りを、ノルム収束を述べる matrix_exp_series_converges (1) に直した。主張は変えていない。",
      ],
    },
  },
  {
    id: "evenEigen_claim_eigenvalues_of_inverse_of_check_Vprime",
    kind: "claim",
    title: { tex: String.raw`\left(\check{V}'\right)^{-1} \text{ and } \check{Q}_\epsilon \text{: their product}` },
    labels: ["eigenvalues_of_inverse_of_check_Vprime"],
    lean: ["Ising2D.CheckFermiSetup.Vprime_inv_mul_Qproj"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", let ",
        math(String.raw`\check{g}(\epsilon) \in \mathbb{R}`),
        " be that of ",
        ref("def_check_g"),
        ", let ",
        math(String.raw`\check{Q}_\epsilon`),
        " be that of ",
        ref("def_check_Q_epsilon"),
        ", and let ",
        math(String.raw`\left(\check{V}'\right)^{-1}`),
        " be the inverse of ",
        math(String.raw`\check{V}' \in R^\times`),
        " of ",
        ref("def_check_Vprime"),
        " (2) (",
        ref("def_invertible_elements_of_R"),
        ", ",
        math(String.raw`M \to M_{\mathrm{col}}`),
        "). Then",
      ]),
      displayMath(
        String.raw`\left(\check{V}'\right)^{-1}\check{Q}_\epsilon
= \bigl(\exp(-\check{g}(\epsilon))\bigr)_{\mathbb{C}}\,\check{Q}_\epsilon`,
      ),
      paragraph([
        "holds. Here ",
        math(String.raw`\exp`),
        " is the ",
        math(String.raw`\exp : \mathbb{R} \to \mathbb{R}`),
        " of ",
        ref("def_scalar_exp"),
        " (since it is a limit of a series, we escape to ",
        math(String.raw`\mathbb{R}`),
        " here), ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", and the scalar multiple is that of ",
        ref("def_matrix_scalar_multiple"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        "). ",
        math(String.raw`1_{\mathbb{C}} = (1)_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\check{V}'\right)^{-1}\check{Q}_\epsilon
&= \left(\check{V}'\right)^{-1}\bigl(1_{\mathbb{C}}\,\check{Q}_\epsilon\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(\check{V}'\right)^{-1}\Bigl(\bigl(\exp(0)\bigr)_{\mathbb{C}}\,\check{Q}_\epsilon\Bigr)
&&\bigl(\because\ \blkref{scalar_exp_zero}\ (K \to \mathbb{R})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(\check{V}'\right)^{-1}\Bigl(\bigl(\exp(-\check{g}(\epsilon) + \check{g}(\epsilon))\bigr)_{\mathbb{C}}\,\check{Q}_\epsilon\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{:}\ -a + a = 0\ (a \to \check{g}(\epsilon))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(\check{V}'\right)^{-1}\Bigl(\bigl(\exp(-\check{g}(\epsilon))\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}\,\check{Q}_\epsilon\Bigr)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K \to \mathbb{R},\ x \to -\check{g}(\epsilon),\ y \to \check{g}(\epsilon))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(\check{V}'\right)^{-1}\Bigl(\Bigl(\bigl(\exp(-\check{g}(\epsilon))\bigr)_{\mathbb{C}}\bigl(\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}\Bigr)\check{Q}_\epsilon\Bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \exp(-\check{g}(\epsilon)),\ b \to \exp(\check{g}(\epsilon)))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(\check{V}'\right)^{-1}\Bigl(\bigl(\exp(-\check{g}(\epsilon))\bigr)_{\mathbb{C}}\Bigl(\bigl(\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}\,\check{Q}_\epsilon\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (m, n \to 2^{M_{\mathrm{col}}},\ a \to (\exp(-\check{g}(\epsilon)))_{\mathbb{C}},\ b \to (\exp(\check{g}(\epsilon)))_{\mathbb{C}},\ A \to \check{Q}_\epsilon)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\exp(-\check{g}(\epsilon))\bigr)_{\mathbb{C}}\Bigl(\left(\check{V}'\right)^{-1}\Bigl(\bigl(\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}\,\check{Q}_\epsilon\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m, n, p \to 2^{M_{\mathrm{col}}},\ a \to (\exp(-\check{g}(\epsilon)))_{\mathbb{C}},\ A \to (\check{V}')^{-1},\ B \to (\exp(\check{g}(\epsilon)))_{\mathbb{C}}\check{Q}_\epsilon)\bigr)\\
&= \bigl(\exp(-\check{g}(\epsilon))\bigr)_{\mathbb{C}}\Bigl(\left(\check{V}'\right)^{-1}\bigl(\check{V}'\,\check{Q}_\epsilon\bigr)\Bigr)
&&\bigl(\because\ \blkref{eigenvalues_of_check_Vprime}\ \text{:}\ \check{V}'\check{Q}_\epsilon = (\exp(\check{g}(\epsilon)))_{\mathbb{C}}\check{Q}_\epsilon\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\exp(-\check{g}(\epsilon))\bigr)_{\mathbb{C}}\Bigl(\Bigl(\left(\check{V}'\right)^{-1}\check{V}'\Bigr)\check{Q}_\epsilon\Bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m, n, p, q \to 2^{M_{\mathrm{col}}},\ A \to (\check{V}')^{-1},\ B \to \check{V}',\ C \to \check{Q}_\epsilon)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\exp(-\check{g}(\epsilon))\bigr)_{\mathbb{C}}\bigl(I\,\check{Q}_\epsilon\bigr)
&&\bigl(\because\ \blkref{def_invertible_elements_of_R}\ (M \to M_{\mathrm{col}},\ g \to \check{V}')\ \text{:}\ g^{-1}g = I\bigr)\\
&= \bigl(\exp(-\check{g}(\epsilon))\bigr)_{\mathbb{C}}\,\check{Q}_\epsilon
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon)\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04: 原文（Typst）に対応ブロックは無い。trace_of_check_Vprime の Step 3 は「(V̌')^{-1} = exp(−X̌) であり −X̌ = Σ(−γ(θ̃_μ))(ň_μ − ½I) だから、Step 1〜2 をそのまま γ(θ̃_μ) → −γ(θ̃_μ) として適用でき（eigenvalues_of_check_Vprime の Step 1〜4 も符号を替えるだけで通る）」と書いていた。本文の V̌'・X̌・ǧ は γ(θ̃_μ) に固定した記号で、γ を引数に取る主張が無いので、γ → −γ の代入は引ける主張を持たない。Step 1 の鎖が使う V̌' の固有関係を (V̌')^{-1} について述べ直したのがこの主張で、eigenvalues_of_check_Vprime と (V̌')^{-1}V̌' = I から導く（eigenvalues_of_check_Vprime の証明を符号を替えて繰り返さない）。Lean は Ising2D.CheckFermiSetup.Vprime_inv_mul_Qproj（EigenvalueProblem/EigenvaluesOfVPlus/ClaimTraceCheckVprime.lean）。数値検証: sagemath/check/eigenvalues_of_inverse_of_check_Vprime/。",
      ],
    },
  },
  {
    id: "evenEigen_007_claim_trace_of_check_Vprime",
    kind: "claim",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 9 },
    title: {
      tex: String.raw`\mathrm{tr}\!\left(\check{V}'\right)
= \mathrm{tr}\!\left(\left(\check{V}'\right)^{-1}\right)
= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)\Bigr)_{\mathbb{C}},
\quad \prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right) > 0`,
    },
    labels: ["trace_of_check_Vprime"],
    lean: ["Ising2D.CheckFermiSetup.trace_Vprime_step5", "Ising2D.CheckFermiSetup.trace_Vprime_pos", "Ising2D.CheckFermiSetup.trace_Vprime_inv", "Ising2D.CheckFermiSetup.trace_Vprime_step1", "Ising2D.CheckFermiSetup.sum_exp_gval_step2_expansion", "Ising2D.CheckFermiSetup.exp_gval_step2_product", "Ising2D.CheckFermiSetup.prod_step2_cosh", "Ising2D.CheckFermiSetup.exp_neg_gval_step3_product", "Ising2D.CheckFermiSetup.trace_Vprime_inv_step3", "Ising2D.CheckFermiSetup.sum_exp_neg_gval_step3_expansion", "Ising2D.CheckFermiSetup.two_cosh_half_step4", "Ising2D.CheckFermiSetup.prod_two_cosh_half_pos_step4"],
    statement: [
      paragraph([
        math(String.raw`\check{V}'`),
        " is invertible and ",
        math(String.raw`\left(\check{V}'\right)^{-1} = \exp(-\check{X})`),
        " (",
        ref("def_check_Vprime"),
        " (2)), and",
      ]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(\check{V}'\right)
= \mathrm{tr}\!\left(\left(\check{V}'\right)^{-1}\right)
= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)\Bigr)_{\mathbb{C}},
\qquad
\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right) \in \mathbb{R}_{>0}`,
      ),
      paragraph([
        "holds. The product is the finite product of real numbers of ",
        ref("def_finite_product_of_real_numbers"),
        " (",
        math(String.raw`m \to M_{\mathrm{col}}`),
        "), and ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " is the inclusion of ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". The trace ",
        math(String.raw`\mathrm{tr}`),
        " is that of ",
        ref("def_trace"),
        " (",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1 (computation of the trace). The sum of matrices over ",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}}`),
        " is that of ",
        ref("def_sum_over_binary_words"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}`),
        "), and the sum of complex numbers is that of ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        " (",
        math(String.raw`r \to M_{\mathrm{col}}`),
        ") (by ",
        ref("def_check_index_set"),
        ", ",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{M_{\mathrm{col}}}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\check{V}'\right)
&= \mathrm{tr}\!\left(\check{V}'\,I\right)
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \check{V}')\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \mathrm{tr}\!\left(\check{V}'\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(2) from the right-hand side to the left-hand side}\bigr)\\
&= \mathrm{tr}\!\left(\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}\check{V}'\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (m, n, p \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ C \to \check{V}',\ X_\epsilon \to \check{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \mathrm{tr}\!\left(\check{V}'\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_sum_over_binary_words}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ B_\epsilon \to \check{V}'\check{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \mathrm{tr}\!\left(\bigl(\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}\,\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{eigenvalues_of_check_Vprime}\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \bigl(\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}\,\mathrm{tr}\!\left(\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_scalar_multiple}\ (n \to 2^{M_{\mathrm{col}}},\ \alpha \to (\exp(\check{g}(\epsilon)))_{\mathbb{C}},\ A \to \check{Q}_\epsilon)\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \bigl(\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}\,1_{\mathbb{C}}
&&\bigl(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(4), namely}\ \mathrm{tr}(\check{Q}_\epsilon) = 1\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \bigl(\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity. }\blkref{complex_numbers_form_a_field}\ \text{applied to each term simultaneously}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 2 (decomposition into a product). The sum of real numbers over ",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}}`),
        " is that of ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        " (",
        math(String.raw`r \to M_{\mathrm{col}}`),
        ") (by ",
        ref("def_check_index_set"),
        ", ",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{M_{\mathrm{col}}}`),
        "). We rewrite the sum of complex numbers on the right-hand side of Step 1 as the inclusion of a sum of real numbers.",
      ]),
      displayMath(
        String.raw`\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \bigl(\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}
= \Bigl(\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \exp(\check{g}(\epsilon))\Bigr)_{\mathbb{C}}
\qquad \bigl(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \exp(\check{g}(\epsilon)))\bigr)`,
      ),
      paragraph([
        "For ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", the finite product of real numbers over ",
        math(String.raw`\{1,\dots,M_{\mathrm{col}}\}`),
        " is that of ",
        ref("def_finite_product_of_real_numbers"),
        " (",
        math(String.raw`m \to M_{\mathrm{col}}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(\check{g}(\epsilon))
&= \exp\!\left(\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)
&&\bigl(\because\ \blkref{def_check_g}\ \text{: the definition of}\ \check{g}\ \text{given there}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
\exp\!\left(\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)
&&\bigl(\because\ \blkref{real_exp_of_finite_sum}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to \gamma(\tilde\theta_\mu)(\epsilon_\mu - \tfrac12))\bigr)
\end{aligned}`,
      ),
      paragraph([
        "We substitute this product form into each term of the sum, and use the expansion of a finite product of two-term sums of real numbers from the right-hand side to the left-hand side.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \exp(\check{g}(\epsilon))
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \prod_{\mu=1}^{M_{\mathrm{col}}}
   \exp\!\left(\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)
&&\bigl(\because\ \text{the preceding chain applied to each term simultaneously}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\gamma(\tilde\theta_\mu)\left(1 - \tfrac12\right)\right)
   + \exp\!\left(\gamma(\tilde\theta_\mu)\left(0 - \tfrac12\right)\right)\right)
&&\bigl(\because\ \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (r \to M_{\mathrm{col}},\ j \to \mu,\ a_j^{(e)} \to \exp(\gamma(\tilde\theta_\mu)(e - \tfrac12)))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\gamma(\tilde\theta_\mu)\cdot\tfrac12\right)
   + \exp\!\left(\gamma(\tilde\theta_\mu)\left(0 - \tfrac12\right)\right)\right)
&&\bigl(\because\ \blkref{real_one_minus_half_is_half}\ \text{, applied to each factor simultaneously}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\gamma(\tilde\theta_\mu)\cdot\tfrac12\right)
   + \exp\!\left(\gamma(\tilde\theta_\mu)\left(-\tfrac12\right)\right)\right)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ 0 - a = -a\ (a \to \tfrac12)\ \text{, applied to each factor simultaneously}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\gamma(\tilde\theta_\mu)\cdot\tfrac12\right)
   + \exp\!\left(-\left(\gamma(\tilde\theta_\mu)\cdot\tfrac12\right)\right)\right)
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to \gamma(\tilde\theta_\mu),\ t \to \tfrac12)\ \text{, applied to each factor simultaneously}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)
   + \exp\!\left(-\frac{\gamma(\tilde\theta_\mu)}{2}\right)\right)
&&\bigl(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to \gamma(\tilde\theta_\mu))\ \text{applied to the 2 places in each factor simultaneously}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
   2\cdot\frac{\exp\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right) + \exp\!\left(-\frac{\gamma(\tilde\theta_\mu)}{2}\right)}{2}
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ \bigl(b \to \exp(\tfrac{\gamma(\tilde\theta_\mu)}{2}) + \exp(-\tfrac{\gamma(\tilde\theta_\mu)}{2})\bigr)\ \text{from the right-hand side to the left-hand side, applied to each factor simultaneously}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)
&&\bigl(\because\ \blkref{def_cosh_sinh}\ \text{, its}\ \cosh\ (x \to \tfrac{\gamma(\tilde\theta_\mu)}{2})\ \text{applied to each factor simultaneously, from the right-hand side to the left-hand side}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (the same value for ",
        math(String.raw`\left(\check{V}'\right)^{-1}`),
        "). The definitions of the sums are the same as in Step 1 and Step 2. For ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", the finite sum of real numbers over ",
        math(String.raw`\{1,\dots,M_{\mathrm{col}}\}`),
        " is that of ",
        ref("def_finite_sum_of_real_numbers"),
        ", and the finite product is that of ",
        ref("def_finite_product_of_real_numbers"),
        " (both with ",
        math(String.raw`m \to M_{\mathrm{col}}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-\check{g}(\epsilon))
&= \exp\!\left(-\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)
&&\bigl(\because\ \blkref{def_check_g}\ \text{: the definition of}\ \check{g}\ \text{given there}\bigr)\\
&= \exp\!\left(\sum_{\mu=1}^{M_{\mathrm{col}}}\left(-\left(\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)\right)\right)
&&\bigl(\because\ \blkref{finite_sum_of_negated_real_numbers}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to \gamma(\tilde\theta_\mu)(\epsilon_\mu - \tfrac12))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \exp\!\left(\sum_{\mu=1}^{M_{\mathrm{col}}}\left(-\gamma(\tilde\theta_\mu)\right)\left(\epsilon_\mu - \tfrac12\right)\right)
&&\bigl(\because\ \blkref{real_negation_times_is_negation_of_product}\ (x \to \gamma(\tilde\theta_\mu),\ t \to \epsilon_\mu - \tfrac12)\ \text{from the right-hand side to the left-hand side, applied to each term simultaneously}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
\exp\!\left(\left(-\gamma(\tilde\theta_\mu)\right)\left(\epsilon_\mu - \tfrac12\right)\right)
&&\bigl(\because\ \blkref{real_exp_of_finite_sum}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to (-\gamma(\tilde\theta_\mu))(\epsilon_\mu - \tfrac12))\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Using this, we compute the trace of ",
        math(String.raw`\left(\check{V}'\right)^{-1}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\left(\check{V}'\right)^{-1}\right)
&= \mathrm{tr}\!\left(\left(\check{V}'\right)^{-1}I\right)
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to (\check{V}')^{-1})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \mathrm{tr}\!\left(\left(\check{V}'\right)^{-1}\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(2) from the right-hand side to the left-hand side}\bigr)\\
&= \mathrm{tr}\!\left(\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}\left(\check{V}'\right)^{-1}\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (m, n, p \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ C \to (\check{V}')^{-1},\ X_\epsilon \to \check{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\check{V}'\right)^{-1}\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_sum_over_binary_words}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ B_\epsilon \to (\check{V}')^{-1}\check{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \mathrm{tr}\!\left(\bigl(\exp(-\check{g}(\epsilon))\bigr)_{\mathbb{C}}\,\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{eigenvalues_of_inverse_of_check_Vprime}\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \bigl(\exp(-\check{g}(\epsilon))\bigr)_{\mathbb{C}}\,\mathrm{tr}\!\left(\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_scalar_multiple}\ (n \to 2^{M_{\mathrm{col}}},\ \alpha \to (\exp(-\check{g}(\epsilon)))_{\mathbb{C}},\ A \to \check{Q}_\epsilon)\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \bigl(\exp(-\check{g}(\epsilon))\bigr)_{\mathbb{C}}\,1_{\mathbb{C}}
&&\bigl(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(4), namely}\ \mathrm{tr}(\check{Q}_\epsilon) = 1\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \bigl(\exp(-\check{g}(\epsilon))\bigr)_{\mathbb{C}}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity. }\blkref{complex_numbers_form_a_field}\ \text{applied to each term simultaneously}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \exp(-\check{g}(\epsilon))\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \exp(-\check{g}(\epsilon)))\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \prod_{\mu=1}^{M_{\mathrm{col}}}
   \exp\!\left(\left(-\gamma(\tilde\theta_\mu)\right)\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{the chain for}\ \exp(-\check{g}(\epsilon))\ \text{at the beginning, applied to each term simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\left(-\gamma(\tilde\theta_\mu)\right)\left(1 - \tfrac12\right)\right)
   + \exp\!\left(\left(-\gamma(\tilde\theta_\mu)\right)\left(0 - \tfrac12\right)\right)\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (r \to M_{\mathrm{col}},\ j \to \mu,\ a_j^{(e)} \to \exp((-\gamma(\tilde\theta_\mu))(e - \tfrac12)))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\left(-\gamma(\tilde\theta_\mu)\right)\cdot\tfrac12\right)
   + \exp\!\left(\left(-\gamma(\tilde\theta_\mu)\right)\left(0 - \tfrac12\right)\right)\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_one_minus_half_is_half}\ \text{, applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\left(-\gamma(\tilde\theta_\mu)\right)\cdot\tfrac12\right)
   + \exp\!\left(\left(-\gamma(\tilde\theta_\mu)\right)\left(-\tfrac12\right)\right)\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ 0 - a = -a\ (a \to \tfrac12)\ \text{, applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\left(-\gamma(\tilde\theta_\mu)\right)\cdot\tfrac12\right)
   + \exp\!\left(-\left(\left(-\gamma(\tilde\theta_\mu)\right)\cdot\tfrac12\right)\right)\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to -\gamma(\tilde\theta_\mu),\ t \to \tfrac12)\ \text{, applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\frac{-\gamma(\tilde\theta_\mu)}{2}\right)
   + \exp\!\left(-\frac{-\gamma(\tilde\theta_\mu)}{2}\right)\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to -\gamma(\tilde\theta_\mu))\ \text{applied to the 2 places in each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}
   2\cdot\frac{\exp\!\left(\frac{-\gamma(\tilde\theta_\mu)}{2}\right) + \exp\!\left(-\frac{-\gamma(\tilde\theta_\mu)}{2}\right)}{2}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ \bigl(b \to \exp(\tfrac{-\gamma(\tilde\theta_\mu)}{2}) + \exp(-\tfrac{-\gamma(\tilde\theta_\mu)}{2})\bigr)\ \text{from the right-hand side to the left-hand side, applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{-\gamma(\tilde\theta_\mu)}{2}\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_cosh_sinh}\ \text{, its}\ \cosh\ (x \to \tfrac{-\gamma(\tilde\theta_\mu)}{2})\ \text{applied to each factor simultaneously, from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(-\frac{\gamma(\tilde\theta_\mu)}{2}\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ \tfrac{-a}{2} = -\tfrac{a}{2}\ (a \to \gamma(\tilde\theta_\mu))\ \text{, applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{cosh_is_even}\ (x \to \tfrac{\gamma(\tilde\theta_\mu)}{2})\ \text{, applied to each factor simultaneously}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \exp(\check{g}(\epsilon))\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{the chain}\ \textstyle\sum_{\epsilon} \exp(\check{g}(\epsilon)) = \prod_{\mu} 2\cosh(\tfrac{\gamma(\tilde\theta_\mu)}{2})\ \text{of Step 2, from the right-hand side to the left-hand side}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \bigl(\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \exp(\check{g}(\epsilon)))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \mathrm{tr}\!\left(\check{V}'\right)
&&\bigl(\because\ \text{the chain}\ \mathrm{tr}(\check{V}') = \textstyle\sum_{\epsilon} (\exp(\check{g}(\epsilon)))_{\mathbb{C}}\ \text{of Step 1, from the right-hand side to the left-hand side}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 4 (positivity). For each ", math(String.raw`\mu`), " we obtain the following chain.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
2\cosh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)
&\ge 2\cdot 1
   \quad \bigl(\because\ \blkref{cosh_at_least_one}\ (x \to \tfrac{\gamma(\tilde\theta_\mu)}{2})\ \text{, multiplying both sides by}\ 2 > 0\ (\blkref{real_zero_less_than_two})\ \text{}\bigr) \\
&= 2
   \quad (\because\ 2\cdot 1 = 2) \\
&>0
   \quad (\because \blkref{real_zero_less_than_two})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\prod_{\mu=1}^{M_{\mathrm{col}}}2\cosh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right) > 0
\qquad \bigl(\because\ \blkref{finite_product_of_positive_reals_is_positive}\ \bigl(m \to M_{\mathrm{col}},\ j \to \mu,\ r_\mu \to 2\cosh(\tfrac{\gamma(\tilde\theta_\mu)}{2})\bigr)\ \text{, with the chain above for each}\ \mu\ \text{, namely}\ r_\mu > 0\ \text{, applied to its assumption}\bigr)`,
      ),
      paragraph([
        "Step 5 (expressing ",
        math(String.raw`\mathrm{tr}(\check{V}')`),
        " as the inclusion of the product).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\check{V}'\right)
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \bigl(\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{the chain}\ \mathrm{tr}(\check{V}') = \textstyle\sum_{\epsilon} (\exp(\check{g}(\epsilon)))_{\mathbb{C}}\ \text{of Step 1}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \exp(\check{g}(\epsilon))\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \exp(\check{g}(\epsilon)))\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{the chain}\ \textstyle\sum_{\epsilon} \exp(\check{g}(\epsilon)) = \prod_{\mu} 2\cosh(\tfrac{\gamma(\tilde\theta_\mu)}{2})\ \text{of Step 2}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "The chain of equalities of the claim is as follows, and ",
        math(String.raw`\prod_{\mu} 2\cosh(\tfrac{\gamma(\tilde\theta_\mu)}{2}) \in \mathbb{R}_{>0}`),
        " is the last inequality of Step 4.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\check{V}'\right)
&= \mathrm{tr}\!\left(\left(\check{V}'\right)^{-1}\right)
&&\bigl(\because\ \text{the chain}\ \mathrm{tr}((\check{V}')^{-1}) = \mathrm{tr}(\check{V}')\ \text{of Step 3, from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{the chain of Step 3 and the chain of Step 5}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "009 章の trace_of_Vprime の半整数運動量版。可逆性は def_check_Vprime (2) で既に示してあるので、009 章の Step 1（可逆性）は繰り返さない。",
        "数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_04（tr(V̌') = Π 2cosh(γ/2) の相対差 ≤ 3.8e-15、tr((V̌')^{-1}) = tr(V̌') の相対差 ≤ 2.5e-15）。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-11-03: Step 1 の冒頭の名前の列挙と、鎖の根拠「Σ_ε Q̌_ε = I」「トレースの線型性」「V̌'Q̌_ε = exp(ǧ(ε))Q̌_ε」「tr(Q̌_ε) = 1」を、1 行 1 主張のラベル参照の 8 行の鎖にした。V̌' を和へ分配する行（sum_over_binary_words_distributes_in_right_factor）と、スカラー倍をトレースの外へ出す行（trace_of_scalar_multiple）は根拠なしに省かれていたので足した。複素数の {0,1}^𝓜̌ の上の和の定義 def_sum_over_binary_words_of_complex_numbers と、主張 trace_of_sum_over_binary_words・trace_of_scalar_multiple を 009 章に足した。鎖の最後の和は ℂ の和で、項は inclusion_rr_to_cc で ℂ へ移した (exp(ǧ(ε)))_ℂ である。主張は変えていない。Lean は Ising2D.CheckFermiSetup.trace_Vprime_step1（ClaimTraceCheckVprime.lean）。数値検証: sagemath/check/trace_of_check_Vprime/check_step1_chain.sage。",
        "2026-11-03: Step 1 は ℂ の和 Σ_ε (exp(ǧ(ε)))_ℂ で終わり、Step 2 は本文で未定義の ℝ の和 Σ_ε exp(ǧ(ε)) から始まっていて、二つをつなぐ行が無かった。定義 def_sum_over_binary_words_of_real_numbers と主張 real_inclusion_preserves_sum_over_binary_words（二つの実数の和の包含 real_inclusion_preserves_sum を引く帰納法）を足し、Step 2 の冒頭にそれを引く 1 行を置いた。主張は変えていない。Lean の Ising2D.CheckFermiSetup.trace_Vprime は Step 1 の鎖のあとに binaryWordComplexSum_ofReal の段を置く。数値検証: sagemath/check/trace_of_check_Vprime/check_step2_real_inclusion.sage。",
        "2026-11-04: Step 2 の exp(ǧ(ε)) = Π_μ exp(γ(θ̃_μ)(ε_μ − 1/2)) は「実数の指数法則（theorem_exp_product (n=1)）」と名前だけで根拠にしていた。theorem_exp_product は二つの行列の主張で、M_col 個の和には届かない。ǧ の定義を開く行と、新しく足した real_exp_of_finite_sum（m → M_col）を引く行の 2 行の鎖にした。右辺の積は新しく足した def_finite_product_of_real_numbers の ℝ の有限積である。主張は変えていない。Lean は Ising2D.CheckFermiSetup.exp_gval_step2_product（ClaimTraceCheckVprime.lean）。数値検証: sagemath/check/trace_of_check_Vprime/check_step2_exp_product.sage。",
        "2026-11-04: Step 2 の Σ_ε exp(ǧ(ε)) = Π_μ(exp(−γ/2) + exp(γ/2)) は「直前の積表示と、有限個の因子の積の展開」と名前だけで根拠にしていた。本文の展開の主張は行列の主張 expansion_of_finite_product_of_two_term_sums しか無かったので、実数の主張 expansion_of_finite_product_of_two_term_sums_of_real_numbers（と帰納法の段が引く real_sum_over_binary_words_distributes_in_left_factor）を 002 章に足し、直前の鎖を各項へ入れる行と、展開を右辺から左辺へ引く行（a_μ^{(e)} → exp(γ(θ̃_μ)(e − 1/2))）に分けた。1 − 1/2 = 1/2、0 − 1/2 = −1/2 と和の順序を入れ替える行は、根拠を書いた別の行にした。主張は変えていない。Lean は Ising2D.CheckFermiSetup.sum_exp_gval_step2_expansion（ClaimTraceCheckVprime.lean）。数値検証: sagemath/check/trace_of_check_Vprime/check_step2_expansion.sage。",
        "2026-11-04: Step 2 の最後の 2 行は「1 − 1/2 = 1/2、0 − 1/2 = −1/2 と ℝ の和の交換則」「cosh x = (exp x + exp(−x))/2」と根拠を書いていたが、一つの行で複数の計算規則（γ·(1/2) = γ/2、γ·(−1/2) = −(γ/2) を含む）を使い、cosh の定義もラベルで引いていなかった。ℝ の 1 − 1/2 = 1/2、0 − a = −a、a(−b) = −(ab)、a·(1/2) = a/2、b = 2·(b/2) と、def_cosh_sinh の cosh（x → γ(θ̃_μ)/2）を右辺から左辺へ引く 6 行にした。exp(γ/2) + exp(−γ/2) の順のまま cosh の定義に合うので、和の交換の行は要らなくなった。主張は変えていない。Lean は Ising2D.CheckFermiSetup.prod_step2_cosh（ClaimTraceCheckVprime.lean）。数値検証: sagemath/check/trace_of_check_Vprime/check_step2_cosh.sage。",
        "2026-11-04: Step 4 の cosh x ≥ 1 の根拠に cosh_sinh_basic_properties を引いていたが、その主張（(1)〜(4)）に cosh x ≥ 1 は無い。cosh_at_least_one（x → γ(θ̃_μ)/2）を行末で引き、両辺に 2 を掛ける行と 2·1 = 2 の行に分けた。Step 3 の 2 行目の根拠「cosh は偶関数」はラベル参照が無かったので、ℝ で (−a)/2 = −(a/2) の行と cosh_is_even（x → γ(θ̃_μ)/2）を引く行に分けた。主張は変えていない。数値検証: sagemath/check/trace_of_check_Vprime/check_step3_and_step4_real_lines.sage。",
        "2026-11-04: Step 3 の tr((V̌')^{-1}) = Π_μ 2cosh(−γ/2) は「Step 1--2 を γ → −γ として適用」と名前だけで根拠にしていた。本文の V̌'・ǧ は γ(θ̃_μ) に固定した記号で、γ を引数に取る主張が無い。トレースの部分を、Step 1 の 8 行の鎖と同じ根拠で 5 行目だけを新しく足した eigenvalues_of_inverse_of_check_Vprime に替えた鎖と、Step 2 の 1 行目と同じ real_inclusion_preserves_sum_over_binary_words の行の 9 行にした。値が Step 1・Step 2 と同じく ℝ の和の包含であることを、続く行の左辺と右辺にも (·)_ℂ で書いた。続く「Step 2 を γ → −γ として適用」と最後の「Step 1--2 の V̌' のトレース表示」の 2 行はまだ名前だけの根拠である（(−a)/2 = −(a/2) と cosh_is_even の行は同じ日の SageMath の検算の作業が分けたものを残した）。主張は変えていない。Lean は Ising2D.CheckFermiSetup.trace_Vprime_inv_step3（ClaimTraceCheckVprime.lean）。数値検証: sagemath/check/trace_of_check_Vprime/check_step3_chain.sage（1〜8 行）と check_step3_real_inclusion.sage（9 行目）。",
        "2026-11-04: Step 3 の (Σ_ε exp(−ǧ(ε)))_ℂ = (Π_μ 2cosh((−γ(θ̃_μ))/2))_ℂ は「Step 2 を γ → −γ として適用」と名前だけで根拠にしていた。Step 3 の冒頭に exp(−ǧ(ε)) = Π_μ exp((−γ(θ̃_μ))(ε_μ − 1/2)) の 4 行の鎖（ǧ の定義、新しく足した finite_sum_of_negated_real_numbers を右辺から左辺へ、ℝ の −(ab) = (−a)b、real_exp_of_finite_sum）を置き、トレースの鎖の続きに、それを各項へ入れる行と、Step 2 の展開の行と続く 6 行を γ(θ̃_μ) → −γ(θ̃_μ) で書き下した 7 行を足した（引く主張 expansion_of_finite_product_of_two_term_sums_of_real_numbers・def_cosh_sinh と ℝ の計算規則は任意の実数について述べるので、代入した形をそのまま引ける）。トレースの鎖と続く式の間にあった日本語の段落は無くなり、Step 3 は 1 つの鎖になった。主張は変えていない。最後の行「Step 1--2 の V̌' のトレース表示」はまだ名前だけの根拠である。Lean は Ising2D.CheckFermiSetup.exp_neg_gval_step3_product・sum_exp_neg_gval_step3_expansion と、prod_step2_cosh を −γ で使う段（ClaimTraceCheckVprime.lean の trace_Vprime_inv）。数値検証: sagemath/check/trace_of_check_Vprime/check_step3_exp_product.sage と check_step3_expansion_and_cosh.sage。",
        "2026-11-04: Step 3 の最後の行 = tr(V̌') は「Step 1--2 の V̌' のトレース表示」と名前だけで根拠にしていた。Step 2 の Σ_ε exp(ǧ(ε)) = Π_μ 2cosh(γ(θ̃_μ)/2) の鎖を右辺から左辺へ当てる行、real_inclusion_preserves_sum_over_binary_words を右辺から左辺へ引く行、Step 1 の鎖を右辺から左辺へ当てる行の 3 行にした。主張は変えていない。Lean は Ising2D.CheckFermiSetup.trace_Vprime_inv の M = r + 1 の最後の 5 段（ClaimTraceCheckVprime.lean。cosh_is_even は具体版 Ising2D.cosh_is_even）。数値検証: sagemath/check/trace_of_check_Vprime/check_step3_final_lines.sage。",
        "2026-11-04: Step 4 の最後の行 > 0 は「正数の有限積は正」と名前だけで根拠にしていた。新しく足した finite_product_of_positive_reals_is_positive（m → M_col、r_μ → 2cosh(γ(θ̃_μ)/2)）を引き、その仮定に各 μ の鎖を当てることを行末に書いた。主張は変えていない。Lean は Ising2D.CheckFermiSetup.trace_Vprime_pos の M = r + 1 の段（ClaimTraceCheckVprime.lean。Finset.prod_pos を外した）。数値検証: sagemath/check/finite_product_of_positive_reals_is_positive/。",
        "2026-11-04: 主張文・表題と Step 4 の最後の鎖は、ℂ の値 tr(V̌') と ℝ の値 Π_μ 2cosh(γ(θ̃_μ)/2) を包含 (·)_ℂ を書かずに等号で結び、ℂ の値に > 0 を書いていた（「Step 1--2」と名前だけの根拠）。主張文と表題を tr(V̌') = tr((V̌')^{-1}) = (Π_μ 2cosh(γ(θ̃_μ)/2))_ℂ と Π_μ 2cosh(γ(θ̃_μ)/2) ∈ ℝ_{>0}（> 0）の二つにし、Step 4 の最後の鎖を ℝ の不等号 Π_μ 2cosh(γ(θ̃_μ)/2) > 0 だけにして、Step 5 に Step 1 の鎖・real_inclusion_preserves_sum_over_binary_words・Step 2 の鎖の 3 行の鎖 tr(V̌') = (Π_μ 2cosh(γ(θ̃_μ)/2))_ℂ を置いた。値は変えていない（ℂ の > 0 を、ℝ の > 0 と包含に書き分けた）。下流の constant_c_value_even_sector は tr(V̌') = tr((V̌')^{-1}) > 0 と書いたまま引いている。Lean は Ising2D.CheckFermiSetup.trace_Vprime_pos（ClaimTraceCheckVprime.lean）。数値検証: sagemath/check/trace_of_check_Vprime/check_step5_chain.sage。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: Σ(−(γ(θ~_μ)(ε_μ−½))) = Σ(−γ(θ~_μ))(ε_μ−½) の行の根拠「ℝ で −(ab) = (−a)b」を、主張 real_negation_times_is_negation_of_product（x → γ(θ~_μ), t → ε_μ − ½ を右辺から左辺へ各項へ同時に）の参照にした。式・鎖の両端・段数は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: Step 2 と Step 3 の鎖の exp(γ(θ~_μ)(−½)) = exp(−(γ(θ~_μ)·½))（Step 3 は γ → −γ）の 2 行の根拠「ℝ で a(−b) = −(ab)」を、主張 real_times_negation_is_negation_of_product（x → γ(θ~_μ), t → ½ と x → −γ(θ~_μ), t → ½ を各因子へ同時に）の参照にした。式・鎖の両端・段数は不変。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認）: Step 2 と Step 3 の鎖の「ℝ で 1 − 1/2 = 1/2」（各 1 か所）は名前だけの根拠だった。主張 real_one_minus_half_is_half の参照に替えた（Lean の prod_step2_cosh の対応する段も mathlib の sub_half から同じ主張の具体版へ替えた）。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認）: Step 2 と Step 3 の鎖の「ℝ で a·1/2 = a/2」（各 1 か所。a → γ(θ̃_μ) と a → −γ(θ̃_μ)）は名前だけの根拠だった。主張 real_times_half_is_quotient_by_two の参照に替えた（Lean の prod_step2_cosh の対応する段も mathlib の mul_one_div から同じ主張の具体版へ替えた。Step 3 は同じ補題を g → −g で使う）。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認）: Step 2 と Step 3 の鎖の「ℝ で 2 ≠ 0 なので b = 2·(b/2)」（各 1 か所。b → exp(γ(θ̃_μ)/2) + exp(−γ(θ̃_μ)/2) と b → exp(−γ(θ̃_μ)/2) + exp(−(−γ(θ̃_μ))/2)）は名前だけの根拠だった。主張 real_twice_quotient_by_two_is_original を右辺から左辺へ当てる参照に替えた（Lean の prod_step2_cosh の対応する段も mathlib の mul_div_cancel₀ から同じ主張の具体版へ替えた。Step 3 は同じ補題を g → −g で使う）。",
      ],
    },
  },
  {
    id: "evenEigen_008_claim_V_plus_is_positive_definite",
    kind: "claim",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 10 },
    title: {
      tex: String.raw`V^{(+)} \text{ is positive definite}`,
    },
    labels: ["V_plus_is_positive_definite"],
    lean: ["Ising2D.VPlusOfTransfer_posDef", "Ising2D.VPlusOfTransfer_eq_smul", "Ising2D.VPlus_posDef", "Ising2D.VPlus_eq_smul"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`S_1^{(+)} = i(K_1)_{\mathbb{C}}H_1^{(+)}`),
        " of ",
        ref("def_S1_plus"),
        " and ",
        math(String.raw`S_2 = i(K_2^*)_{\mathbb{C}}H_2`),
        " of ",
        ref("def_S2"),
        ", ",
        math(String.raw`V^{(+)} = \left(V_1^{(+)}\right)^{1/2}V_2\left(V_1^{(+)}\right)^{1/2}`),
        " of ",
        ref("def_V_plus"),
        " can be written as",
      ]),
      displayMath(
        String.raw`V^{(+)} = \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\,
\exp\!\left(\tfrac12 S_1^{(+)}\right)\exp\!\left(S_2\right)
\exp\!\left(\tfrac12 S_1^{(+)}\right)`,
      ),
      paragraph([
        "(where ",
        math(String.raw`s_2 = \sinh 2K_2 \in \mathbb{R}_{>0}`),
        " is as in ",
        ref("def_transfer_matrix_symbols"),
        ", ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", and ",
        math(String.raw`\tfrac12 S_1^{(+)}`),
        " is shorthand for ",
        math(String.raw`\bigl(\tfrac12\bigr)_{\mathbb{C}}S_1^{(+)}`),
        "). Then ",
        math(String.raw`V^{(+)}`),
        " is positive definite (in the sense of ",
        ref("def_hermitian_positive_definite"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". The definitions and claims applied below with this number of rows and columns (the set of matrices, Hermitian matrices, positive definite matrices) assume that the number of rows and columns is an integer at least 1, and this satisfies that assumption.",
      ]),
      paragraph([
        "Step 1 (the representation). We rewrite the two factors in turn (",
        ref("def_V_plus"),
        ", ",
        ref("def_V1_plus_square_root"),
        ", ",
        ref("V2_exponential_representation"),
        ", ",
        ref("def_transfer_matrix_symbols"),
        ", ",
        ref("def_S1_plus"),
        ", ",
        ref("def_S2"),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(V_1^{(+)}\right)^{1/2}
&= \exp\!\left(\tfrac{i}{2}K_1H_1^{(+)}\right)
   \quad (\because \blkref{def_V1_plus_square_root}) \\
&= \exp\!\left(\Bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\Bigr)H_1^{(+)}\right)
   \quad (\because \blkref{def_V1_plus_square_root}\text{: its reading (a scalar multiple by an element of }\mathbb{C}\text{, namely }\tfrac{i}{2}(K_1)_{\mathbb{C}}\text{)}) \\
&= \exp\!\left(\Bigl(\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)(K_1)_{\mathbb{C}}\Bigr)H_1^{(+)}\right)
   \quad (\because \blkref{def_V1_plus_square_root}\text{: its reading }\tfrac{i}{2} = i\,2_{\mathbb{C}}^{-1}\text{; }2\neq0\text{ is }\blkref{real_two_is_nonzero}) \\
&= \exp\!\left(\Bigl(\bigl(i\bigl(\tfrac12\bigr)_{\mathbb{C}}\bigr)(K_1)_{\mathbb{C}}\Bigr)H_1^{(+)}\right)
   \quad (\because \blkref{real_inclusion_of_one_half_is_inverse_of_two}\text{ (from the right-hand side to the left-hand side)}) \\
&= \exp\!\left(\Bigl(\bigl(\bigl(\tfrac12\bigr)_{\mathbb{C}}i\bigr)(K_1)_{\mathbb{C}}\Bigr)H_1^{(+)}\right)
   \quad (\because \mathbb{C}\text{: commutativity of multiplication, }\blkref{complex_numbers_form_a_field}) \\
&= \exp\!\left(\Bigl(\bigl(\tfrac12\bigr)_{\mathbb{C}}\bigl(i(K_1)_{\mathbb{C}}\bigr)\Bigr)H_1^{(+)}\right)
   \quad (\because \mathbb{C}\text{: associativity of multiplication, }\blkref{complex_numbers_form_a_field}) \\
&= \exp\!\left(\bigl(\tfrac12\bigr)_{\mathbb{C}}\Bigl(\bigl(i(K_1)_{\mathbb{C}}\bigr)H_1^{(+)}\Bigr)\right)
   \quad (\because \blkref{scalar_multiple_is_associative}\text{ (}m,n \to 2^{M_{\mathrm{col}}},\ a \to \bigl(\tfrac12\bigr)_{\mathbb{C}},\ b \to i(K_1)_{\mathbb{C}},\ A \to H_1^{(+)}\text{; from the right-hand side to the left-hand side)}) \\
&= \exp\!\left(\bigl(\tfrac12\bigr)_{\mathbb{C}}S_1^{(+)}\right)
   \quad (\because \blkref{def_S1_plus}\text{: }S_1^{(+)} = i(K_1)_{\mathbb{C}}H_1^{(+)}) \\
&= \exp\!\left(\tfrac12 S_1^{(+)}\right)
   \quad (\because \text{the shorthand of the claim }\tfrac12 S_1^{(+)} = \bigl(\tfrac12\bigr)_{\mathbb{C}}S_1^{(+)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
V_2
&= (2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^*H_2\right)
   \quad (\because \blkref{V2_exponential_representation}) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\exp\!\left(iK_2^*H_2\right)
   \quad (\because \text{the coefficient }(2s_2)^{M_{\mathrm{col}}/2}\in\mathbb{R}_{>0}\subset\mathbb{C}\text{ is embedded by }\blkref{inclusion_rr_to_cc}\text{ (the inclusion)}) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\exp\!\left(i(K_2^*)_{\mathbb{C}}H_2\right)
   \quad (\because \blkref{V2_exponential_representation}\text{: its }K_2^*\in\mathbb{R}_{>0}\subset\mathbb{C}\text{ is embedded by }\blkref{inclusion_rr_to_cc}\text{ (the inclusion)}) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\exp(S_2)
   \quad (\because \blkref{def_S2}\text{: }S_2 = i(K_2^*)_{\mathbb{C}}H_2)
\end{aligned}`,
      ),
      paragraph([
        "Setting ",
        math(String.raw`B := \exp\!\left(\tfrac12 S_1^{(+)}\right)`),
        ", ",
        math(String.raw`A := \exp(S_2)`),
        ", and ",
        math(String.raw`c := \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}
&= \left(\left(V_1^{(+)}\right)^{1/2} V_2\right)\left(V_1^{(+)}\right)^{1/2}
   \quad (\because \blkref{def_V_plus}) \\
&= \bigl(B(cA)\bigr)B
   \quad (\because \text{the two chains above}) \\
&= \bigl(c(BA)\bigr)B
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= c\bigl((BA)B\bigr)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor})
\end{aligned}`,
      ),
      paragraph([
        "and, omitting the parentheses by ",
        ref("mat_mult_associative"),
        ", we obtain the representation in the statement.",
      ]),
      paragraph([
        "Step 2 (properties of each factor). By ",
        ref("iH_is_real_symmetric"),
        ", ",
        math(String.raw`S_1^{(+)}`),
        " is real symmetric (",
        ref("def_real_symmetric_complex_matrix"),
        "), and hence by ",
        ref("real_symmetric_matrix_is_hermitian"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ A \to S_1^{(+)}`),
        ") it is Hermitian. Likewise, by ",
        ref("iH_is_real_symmetric"),
        ", ",
        math(String.raw`S_2`),
        " is real symmetric, so by ",
        ref("real_symmetric_matrix_is_hermitian"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ A \to S_2`),
        ") it is Hermitian. ",
        math(String.raw`\tfrac12 S_1^{(+)}`),
        " is also Hermitian (a real multiple, ",
        ref("real_multiple_of_hermitian_is_hermitian"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ \alpha \to \tfrac12,\ A \to S_1^{(+)}`),
        ")), and by ",
        ref("exp_hermitian_is_positive_definite"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}}`),
        ", ",
        math(String.raw`S \to \tfrac12 S_1^{(+)}`),
        " and ",
        math(String.raw`S \to S_2`),
        ") and ",
        ref("exp_of_negative_is_left_inverse"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ A \to \tfrac12 S_1^{(+)}`),
        "),",
      ]),
      list([
        [
          math(String.raw`B`),
          " is positive definite (in particular Hermitian, since positive definiteness in ",
          ref("def_hermitian_positive_definite"),
          " is defined for Hermitian matrices), and ",
          math(String.raw`B' := \exp\!\left(-\tfrac12 S_1^{(+)}\right)`),
          " satisfies ",
          math(String.raw`B'B = I`),
          " (",
          math(String.raw`I`),
          " is the identity matrix ",
          math(String.raw`I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
          " of ",
          ref("def_identity_matrix"),
          ")",
        ],
        [math(String.raw`A`), " is positive definite"],
      ]),
      paragraph(["Step 3 (positive definiteness). With the notation of Step 1,"]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}
&= c\bigl((BA)B\bigr)
   \quad (\because \text{the last chain of Step 1}) \\
&= c\bigl(B(AB)\bigr)
   \quad (\because \blkref{mat_mult_associative}) \\
&= c\bigl(B^*(AB)\bigr)
   \quad (\because B \text{ is Hermitian (Step 2), so }B^* = B\text{. }\blkref{def_hermitian_positive_definite}\text{: the definition of Hermitian})
\end{aligned}`,
      ),
      paragraph([
        "By ",
        ref("congruence_preserves_positive_definite"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ A \to A,\ B \to B,\ B' \to B'`),
        "; ",
        math(String.raw`A`),
        " is positive definite and ",
        math(String.raw`B'B = I`),
        " holds by Step 2), ",
        math(String.raw`B^*(AB)`),
        " is positive definite. Moreover,",
      ]),
      displayMath(
        String.raw`(2s_2)^{M_{\mathrm{col}}/2} = (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}
   \quad (\because \text{the equality is }\blkref{def_indexed_hyperbolic_abbreviations}\text{ (index }i \to 2\text{), namely }s_2 = \sinh 2K_2\text{; the membership is }\blkref{def_second_transfer_matrix_prefactor})`,
      ),
      paragraph([
        "so by ",
        ref("positive_real_multiple_preserves_positive_definite"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ \alpha \to (2s_2)^{M_{\mathrm{col}}/2},\ A \to B^*(AB)`),
        "), ",
        math(String.raw`V^{(+)} = c\bigl(B^*(AB)\bigr)`),
        " is positive definite.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04（Lean の通しの証明のゴールラインの確認）: 名前だけの根拠を参照にした。Step 1 の (V_1^{(+)})^{1/2} の鎖の「(V_1^{(+)})^{1/2} の定義」を def_V1_plus_square_root に替え、「S_1^{(+)} = iK_1H_1^{(+)}」の 1 行が包含・ℂ の積の組み替え・スカラー倍の結合を同時にしていたのを、一つずつの行に分けた（def_V1_plus_square_root のスカラー倍の読み（K_1 の包含）、同じブロックに書いた i/2 = i·2_C^{-1} の読み、新しい主張 real_inclusion_of_one_half_is_inverse_of_two（2_C^{-1} = (1/2)_C）、ℂ の積の交換律、結合律、scalar_multiple_is_associative、S_1^{(+)} の置き方、主張の略記の 8 行。主張に (1/2)S_1^{(+)} = (1/2)_C S_1^{(+)} の略記を書いた）。S_1^{(+)}・S_2 を iH_is_real_symmetric の書き方 i(K_1)_C H_1^{(+)}・i(K_2^*)_C H_2 に揃え、V_2 の鎖の係数の包含と K_2^* の包含をそれぞれ 1 行にした。Step 2 の「正定値（とくにエルミート）」に def_hermitian_positive_definite を引き、引く主張に代入を書いた。Step 3 を、V^{(+)} = c((BA)B) = c(B(AB)) = c(B^*(AB))（mat_mult_associative、def_hermitian_positive_definite のエルミートの定義）の鎖と、congruence_preserves_positive_definite・(2s_2)^{M_col/2} = (2 sinh 2K_2)^{M_col/2} ∈ ℝ_{>0}（def_indexed_hyperbolic_abbreviations、def_second_transfer_matrix_prefactor）・positive_real_multiple_preserves_positive_definite に書き直した（結論に使っていなかった s_2 > 0 の文を外した）。主張の値は変えていない。",
        "2026-11-02: 主張・Step 1 の V_2 の鎖・Step 3 の係数を ((2s_2)^{M_col/2})_C（inclusion_rr_to_cc の包含）と書いた。主張は不変。",
        "009 章の V_is_positive_definite の (+) セクター版。009 章の主張は V_eq_Vprime の V（why_008_applies_only_to_minus_sector で確定したとおり実質 (−) 専用）に結びついているので、V^{(+)} について改めて述べた。証明で使う iH_is_real_symmetric と exp_hermitian_is_positive_definite はどちらも複号によらない形で述べられているので、内容は旧複合ブロックの Step 1〜3 と同一である。Lean の対応定理は Ising2D.VPlus_posDef。",
        "数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_05（S_1^{(+)}, S_2 の実対称性の残差 0.0、V^{(+)} のエルミート性の残差 ≤ 2.0e-12、固有値の全体最小 3.2e-4 > 0、M=2,3,4,5・6 組の (K_1,K_2)）。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-11-04（全証明の SageMath 検算）: 数値検証の場所は sagemath/check/V_plus_is_positive_definite/（K_1 = 2 log y・K_2 = log x と選んで AA で厳密に、と def_exp の部分和のボールで）。Step 1 の最後の段落を、引いていた scalar_identity_commutes（[cI, A] = O）では出ない B(cA) = c(BA)・(cX)B = c(XB) を scalar_multiple_factors_out_of_right_factor・scalar_multiple_factors_out_of_left_factor で引く鎖にした。Step 2 の S_2 のエルミート性の根拠を、実係数倍ではなく iH_is_real_symmetric と real_symmetric_matrix_is_hermitian（A → S_2）にした。Step 3 の (2s_2)^{M_col/2} > 0 に def_second_transfer_matrix_prefactor を引いた。主張は変えていない。",
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: Step 2 が「def_hermitian_positive_definite の最後の注意よりエルミート」と定義の中の主張を引いていたのを、それを切り出した定義 def_real_symmetric_complex_matrix と主張 real_symmetric_matrix_is_hermitian（n → 2^{M_col}、A → S_1^{(+)}）を引く形にした。主張は変えていない。",
        "2026-12-11（Lean の具体版の行列の定義に本文の前提を持たせる点検）: 行や列の数を 2^{M_col} として引く定義と主張（行列の全体、エルミート、正定値）は、行や列の数が ℤ_{≥1} の元であることを前提にするのに、本文はその前提を満たす根拠を引いていなかった（仮定の抜け）。証明の冒頭に、行列の大きさ 2^{M_col} が def_power_of_integer の整数の冪 2_ℤ^{M_col} で、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元であることを書いた。主張は変えていない。",
      ],
    },
  },
  {
    id: "evenEigen_definition_inverse_of_second_transfer_matrix_prefactor",
    kind: "definition",
    title: { tex: String.raw`(2s_2)^{-M_{\mathrm{col}}/2}\ \text{(definition)}` },
    labels: ["def_inverse_of_second_transfer_matrix_prefactor"],
    lean: ["Ising2D.inverseSecondTransferPrefactor"],
    statement: [
      paragraph([
        "The positive real number ",
        math(String.raw`(2s_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_second_transfer_matrix_prefactor"),
        " is not ",
        math(String.raw`0`),
        ", so we define, as its reciprocal in ",
        math(String.raw`\mathbb{R}`),
        ",",
      ]),
      displayMath(
        String.raw`(2s_2)^{-M_{\mathrm{col}}/2} := \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)^{-1} \in \mathbb{R}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 V_plus_is_invertible と主張 V_minus_is_invertible の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "evenEigen_definition_R_plus",
    kind: "definition",
    title: { tex: String.raw`R^{(+)}\ \text{(definition)}` },
    labels: ["def_R_plus"],
    lean: ["Ising2D.VPlusInvOfTransfer", "Ising2D.VPlusInv"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`S_1^{(+)}`),
        " of ",
        ref("def_S1_plus"),
        ", ",
        math(String.raw`S_2`),
        " of ",
        ref("def_S2"),
        " and ",
        math(String.raw`(2s_2)^{-M_{\mathrm{col}}/2} \in \mathbb{R}`),
        " of ",
        ref("def_inverse_of_second_transfer_matrix_prefactor"),
        ", define",
      ]),
      displayMath(
        String.raw`R^{(+)} := \bigl((2s_2)^{-M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\,
\exp\!\left(-\tfrac12 S_1^{(+)}\right)\exp(-S_2)
\exp\!\left(-\tfrac12 S_1^{(+)}\right)
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "(where ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`\tfrac12 S_1^{(+)}`),
        " is shorthand for ",
        math(String.raw`\bigl(\tfrac12\bigr)_{\mathbb{C}}S_1^{(+)}`),
        " (",
        ref("def_matrix_scalar_multiple"),
        "), ",
        math(String.raw`-\tfrac12 S_1^{(+)} := -\bigl(\tfrac12 S_1^{(+)}\bigr)`),
        " and ",
        math(String.raw`-S_2`),
        " are negations as in ",
        ref("def_matrix_negation"),
        ", and ",
        math(String.raw`\exp`),
        " is that of ",
        ref("def_exp"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 V_plus_is_invertible の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "evenEigen_claim_V_plus_is_invertible",
    kind: "claim",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 10 },
    title: {
      tex: String.raw`V^{(+)} \text{ is invertible, and its two-sided inverse can be written explicitly}`,
    },
    labels: ["V_plus_is_invertible"],
    lean: ["Ising2D.VPlus_isUnit_and_inv_eq", "Ising2D.VPlus_mul_VPlusInv", "Ising2D.VPlusInv_mul_VPlus"],
    statement: [
      paragraph([
        "We use ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", obtained by taking ",
        math(String.raw`M`),
        " of ",
        ref("def_invertible_elements_of_R"),
        " to be ",
        math(String.raw`M_{\mathrm{col}}`),
        ", together with its set of invertible elements ",
        math(String.raw`R^\times`),
        " and inverses ",
        math(String.raw`g^{-1}`),
        " (",
        math(String.raw`R^{(+)}`),
        " below is a symbol different from this ",
        math(String.raw`R`),
        "). For ",
        math(String.raw`V^{(+)}`),
        " in the representation of ",
        ref("V_plus_is_positive_definite"),
        " and ",
        math(String.raw`R^{(+)}`),
        " of ",
        ref("def_R_plus"),
        ", the products on the two sides are",
      ]),
      displayMath(
        String.raw`V^{(+)}R^{(+)}=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})},
\qquad
R^{(+)}V^{(+)}=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`,
      ),
      paragraph(["respectively. Hence ", math(String.raw`V^{(+)}\in R^\times`), ", and"]),
      displayMath(
        String.raw`\left(V^{(+)}\right)^{-1}=R^{(+)}
=\bigl((2s_2)^{-M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\,
\exp\!\left(-\tfrac12 S_1^{(+)}\right)\exp(-S_2)
\exp\!\left(-\tfrac12 S_1^{(+)}\right).`,
      ),
    ],
    proof: [
      paragraph([
        "Step 1 (two-sided inverses among the exponential matrices). Set ",
        math(String.raw`X_1:=\tfrac12S_1^{(+)}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (the scalar multiple is that of ",
        ref("def_matrix_scalar_multiple"),
        "), ",
        math(String.raw`E_+:=\exp(X_1)`),
        ", ",
        math(String.raw`E_-:=\exp(-X_1)`),
        ", ",
        math(String.raw`A_+:=\exp(S_2)`),
        ", and ",
        math(String.raw`A_-:=\exp(-S_2)`),
        " (",
        math(String.raw`-X_1`),
        " and ",
        math(String.raw`-S_2`),
        " are as in ",
        ref("def_matrix_negation"),
        ", and ",
        math(String.raw`\exp`),
        " is that of ",
        ref("def_exp"),
        "; ",
        math(String.raw`E_-`),
        " is the ",
        math(String.raw`\exp(-\tfrac12S_1^{(+)})`),
        " of the claim).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
E_+E_-
&=\exp(X_1)\exp(-X_1)
&&(\because\ E_\pm\ \text{: as set})\\
&=\exp(-(-X_1))\exp(-X_1)
&&\bigl(\because\ \blkref{matrix_double_negation}\ (m\to 2^{M_{\mathrm{col}}},\ n\to 2^{M_{\mathrm{col}}},\ A\to X_1)\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to -X_1)\bigr),\\[2mm]
E_-E_+
&=\exp(-X_1)\exp(X_1)
&&(\because\ E_\pm\ \text{: as set})\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to X_1)\bigr),\\[2mm]
A_+A_-
&=\exp(S_2)\exp(-S_2)
&&(\because\ A_\pm\ \text{: as set})\\
&=\exp(-(-S_2))\exp(-S_2)
&&\bigl(\because\ \blkref{matrix_double_negation}\ (m\to 2^{M_{\mathrm{col}}},\ n\to 2^{M_{\mathrm{col}}},\ A\to S_2)\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to -S_2)\bigr),\\[2mm]
A_-A_+
&=\exp(-S_2)\exp(S_2)
&&(\because\ A_\pm\ \text{: as set})\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to S_2)\bigr).
\end{aligned}`,
      ),
      paragraph([
        "Step 2 (multiplying by the candidate on the right). Set ",
        math(String.raw`a:=(2s_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}`),
        ". Since ",
        math(String.raw`a \in \mathbb{R}_{>0}`),
        " (",
        ref("def_second_transfer_matrix_prefactor"),
        "; ",
        math(String.raw`s_2=\sinh 2K_2`),
        " is as in ",
        ref("def_indexed_hyperbolic_abbreviations"),
        "), ",
        math(String.raw`a \neq 0`),
        ", and there is the reciprocal ",
        math(String.raw`a^{-1}=(2s_2)^{-M_{\mathrm{col}}/2} \in \mathbb{R}`),
        " in ",
        math(String.raw`\mathbb{R}`),
        " (the equality is the definition of ",
        math(String.raw`(2s_2)^{-M_{\mathrm{col}}/2}`),
        " in ",
        ref("def_inverse_of_second_transfer_matrix_prefactor"),
        "). Since the scalar multiple of ",
        ref("def_matrix_scalar_multiple"),
        " takes its coefficient in ",
        math(String.raw`\mathbb{C}`),
        ", the real numbers ",
        math(String.raw`a`),
        " and ",
        math(String.raw`a^{-1}`),
        " are multiplied as ",
        math(String.raw`a_{\mathbb{C}}`),
        " and ",
        math(String.raw`(a^{-1})_{\mathbb{C}}`),
        " of ",
        ref("inclusion_rr_to_cc"),
        " (the coefficient ",
        math(String.raw`\bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}`),
        " of the representation in ",
        ref("V_plus_is_positive_definite"),
        " is ",
        math(String.raw`a_{\mathbb{C}}`),
        "). The product of the 3 factors of each of ",
        math(String.raw`V^{(+)}`),
        " and ",
        math(String.raw`R^{(+)}`),
        " is read with the left 2 multiplied first: ",
        math(String.raw`V^{(+)}=a_{\mathbb{C}}\bigl((E_+A_+)E_+\bigr)`),
        " and ",
        math(String.raw`R^{(+)}=(a^{-1})_{\mathbb{C}}\bigl((E_-A_-)E_-\bigr)`),
        ". Using Step 1,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}R^{(+)}
&=(a_{\mathbb{C}}((E_+A_+)E_+))((a^{-1})_{\mathbb{C}}((E_-A_-)E_-))
&&(\because\ V^{(+)}\text{: its representation, and }\blkref{def_R_plus})\\
&=a_{\mathbb{C}}\bigl(((E_+A_+)E_+)((a^{-1})_{\mathbb{C}}((E_-A_-)E_-))\bigr)
&&\left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\right)\\
&=a_{\mathbb{C}}\bigl((a^{-1})_{\mathbb{C}}\bigl(((E_+A_+)E_+)((E_-A_-)E_-)\bigr)\bigr)
&&\left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\right)\\
&=\bigl(a_{\mathbb{C}}(a^{-1})_{\mathbb{C}}\bigr)\bigl(((E_+A_+)E_+)((E_-A_-)E_-)\bigr)
&&\left(\because\ \blkref{scalar_multiple_is_associative}\right)\\
&=(aa^{-1})_{\mathbb{C}}\bigl(((E_+A_+)E_+)((E_-A_-)E_-)\bigr)
&&\left(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a,\ b \to a^{-1})\right)\\
&=(1)_{\mathbb{C}}\bigl(((E_+A_+)E_+)((E_-A_-)E_-)\bigr)
&&(\because\ \mathbb{R}\ \text{satisfies}\ aa^{-1}=1)\\
&=1_{\mathbb{C}}\bigl(((E_+A_+)E_+)((E_-A_-)E_-)\bigr)
&&\left(\because\ 1_{\mathbb{C}}\ \text{is, in}\ \blkref{inclusion_rr_to_cc}\ \text{, the shorthand}\ r_{\mathbb{C}}\ \text{with}\ r=1\right)\\
&=((E_+A_+)E_+)((E_-A_-)E_-)
&&\left(\because\ \blkref{scalar_multiple_by_one}\right)\\
&=\bigl(((E_+A_+)E_+)(E_-A_-)\bigr)E_-
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=\bigl((E_+A_+)(E_+(E_-A_-))\bigr)E_-
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=\bigl((E_+A_+)((E_+E_-)A_-)\bigr)E_-
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=\bigl((E_+A_+)(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}A_-)\bigr)E_-
&&(\because\ \text{the first two-sided inverse of Step 1})\\
&=\bigl((E_+A_+)A_-\bigr)E_-
&&\left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{applied to }A_-\text{ here}\right)\\
&=\bigl(E_+(A_+A_-)\bigr)E_-
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=(E_+I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})})E_-
&&(\because\ \text{the third two-sided inverse of Step 1})\\
&=E_+E_-
&&\left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied to }E_+\text{ here}\right)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \text{the first two-sided inverse of Step 1}).
\end{aligned}`,
      ),
      paragraph(["Step 3 (multiplying by the candidate on the left). Using the remaining two two-sided inverses of Step 1,"]),
      displayMath(
        String.raw`\begin{aligned}
R^{(+)}V^{(+)}
&=((a^{-1})_{\mathbb{C}}((E_-A_-)E_-))(a_{\mathbb{C}}((E_+A_+)E_+))
&&(\because\ \blkref{def_R_plus}\text{ and }V^{(+)}\text{: its representation})\\
&=(a^{-1})_{\mathbb{C}}\bigl(((E_-A_-)E_-)(a_{\mathbb{C}}((E_+A_+)E_+))\bigr)
&&\left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\right)\\
&=(a^{-1})_{\mathbb{C}}\bigl(a_{\mathbb{C}}\bigl(((E_-A_-)E_-)((E_+A_+)E_+)\bigr)\bigr)
&&\left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\right)\\
&=\bigl((a^{-1})_{\mathbb{C}}a_{\mathbb{C}}\bigr)\bigl(((E_-A_-)E_-)((E_+A_+)E_+)\bigr)
&&\left(\because\ \blkref{scalar_multiple_is_associative}\right)\\
&=(a^{-1}a)_{\mathbb{C}}\bigl(((E_-A_-)E_-)((E_+A_+)E_+)\bigr)
&&\left(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a^{-1},\ b \to a)\right)\\
&=(1)_{\mathbb{C}}\bigl(((E_-A_-)E_-)((E_+A_+)E_+)\bigr)
&&(\because\ \mathbb{R}\ \text{satisfies}\ a^{-1}a=1)\\
&=1_{\mathbb{C}}\bigl(((E_-A_-)E_-)((E_+A_+)E_+)\bigr)
&&\left(\because\ 1_{\mathbb{C}}\ \text{is, in}\ \blkref{inclusion_rr_to_cc}\ \text{, the shorthand}\ r_{\mathbb{C}}\ \text{with}\ r=1\right)\\
&=((E_-A_-)E_-)((E_+A_+)E_+)
&&\left(\because\ \blkref{scalar_multiple_by_one}\right)\\
&=\bigl(((E_-A_-)E_-)(E_+A_+)\bigr)E_+
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=\bigl((E_-A_-)(E_-(E_+A_+))\bigr)E_+
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=\bigl((E_-A_-)((E_-E_+)A_+)\bigr)E_+
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=\bigl((E_-A_-)(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}A_+)\bigr)E_+
&&(\because\ \text{the second two-sided inverse of Step 1})\\
&=\bigl((E_-A_-)A_+\bigr)E_+
&&\left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{applied to }A_+\text{ here}\right)\\
&=\bigl(E_-(A_-A_+)\bigr)E_+
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=(E_-I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})})E_+
&&(\because\ \text{the fourth two-sided inverse of Step 1})\\
&=E_-E_+
&&\left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied to }E_-\text{ here}\right)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \text{the second two-sided inverse of Step 1}).
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
&V^{(+)}\in R^\times
&&\bigl(\because\ \text{the two products of Step 2 and Step 3},\ \blkref{def_invertible_elements_of_R}\ \text{: the definition of invertibility}\ (M\to M_{\mathrm{col}},\ g\to V^{(+)},\ h\to R^{(+)})\bigr)\\
&\left(V^{(+)}\right)^{-1}=R^{(+)}
&&\bigl(\because\ \text{the two products of Step 2 and Step 3},\ \blkref{def_invertible_elements_of_R}\ \text{: uniqueness of the inverse and the notation}\ g^{-1}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04（全証明の SageMath 検算）: 数値検証の場所は sagemath/check/V_plus_is_invertible/（旧い 050 の check_10・check_27 を移し、実際の指数行列を K_1 = 2 log y・K_2 = log x と選んで厳密に作る検算と def_exp の部分和のボールの検算を足した）。レビューの指摘で、Step 1 の散文の前提「各指数の行列とその反数は可換」と肩の行 X − X = O を、V1_plus_half_invertible と同じ matrix_double_negation と exp_of_negative_is_left_inverse を引く鎖にした（E_- を exp(−X_1)、−X_1 を def_matrix_negation の符号反転と明記）。本文で定義されていなかった (2s_2)^{-M_col/2} を主張の中で (2s_2)^{M_col/2} の ℝ の逆数として定め、Step 2 の「正の実数の冪の指数法則」をその置き方と def_second_transfer_matrix_prefactor（a ∈ ℝ_{>0}）に替えた。最後の段落を def_invertible_elements_of_R の可逆の定義と逆元の一意性を引く二行にし（V2_invertible と同じ形）、主張にその R・R^×・g^{-1} を置いた。計算の誤りは無く、主張の値は変えていない。",
        "2026-11-02: Step 2 の a を実数として置き、スカラー倍の係数を包含 a_C・(a^{-1})_C で書いた。Step 2・Step 3 の aa^{-1} = 1_C の行を real_inclusion_preserves_product、ℝ の aa^{-1} = 1、略記 1_C = (1)_C の 3 行に分けた（主張の R^{(+)} の係数も ((2s_2)^{-M_col/2})_C と書いた。主張は不変）。数値検証: check_27_V_plus_inverse_real_inclusion_chains.sage。",
        "2026-11-02: Step 2・Step 3 の鎖の積に括弧を全て書き、スカラー倍・結合律・単位行列の段をそれぞれ 1 行 1 主張のラベル参照にした。Lean の Ising2D.VPlus_mul_VPlusInv・Ising2D.VPlusInv_mul_VPlus は同じ行の calc。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_10_V_plus_inverse_chains.sage（QQ の厳密計算）。",
        "旧 V_plus_is_positive_definite の Step 4 前半を、左右の積をそれぞれ省略せず計算する独立した主張へ分けた。Lean の対応定理は Ising2D.VPlus_mul_VPlusInv と Ising2D.VPlusInv_mul_VPlus。",
        "数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_07_V_plus_mul_inverse.sage と check_08_inverse_mul_V_plus.sage。候補逆行列を因子の逆順積から構成し、左右の積を別ファイルで I と比較する。",
      ],
    },
  },
  {
    id: "evenEigen_claim_trace_V_plus_is_positive",
    kind: "claim",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 10 },
    title: {
      tex: String.raw`\mathrm{tr}\!\left(V^{(+)}\right)\text{ is positive}`,
    },
    labels: ["trace_V_plus_is_positive"],
    lean: ["Ising2D.trace_VPlusOfTransfer_pos", "Ising2D.trace_VPlus_pos"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`V^{(+)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_V_plus"),
        ",",
      ]),
      displayMath(String.raw`\mathrm{tr}\!\left(V^{(+)}\right) \in \mathbb{R}_{>0}`),
      paragraph([
        "holds. The trace is that of ",
        ref("def_trace"),
        " (",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        "; ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        "), and for ",
        math(String.raw`z \in \mathbb{C}`),
        ", \"",
        math(String.raw`z \in \mathbb{R}_{>0}`),
        "\" is the shorthand from ",
        ref("def_hermitian_positive_definite"),
        " (there exists ",
        math(String.raw`r \in \mathbb{R}_{>0}`),
        " satisfying ",
        math(String.raw`z = r_{\mathbb{C}}`),
        " (",
        ref("inclusion_rr_to_cc"),
        ")).",
      ]),
    ],
    proof: [
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". The definitions and claims applied below with this number of rows and columns (the set of matrices, positive definite matrices, the trace) assume that the number of rows and columns is an integer at least 1, and this satisfies that assumption.",
      ]),
      paragraph([
        "Set ",
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        ". Since ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " (",
        ref("def_jordan_wigner_Z_matrices"),
        "), we have ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", and ",
        math(String.raw`V^{(+)} \in \mathrm{Mat}(n,\mathbb{C})`),
        " (",
        ref("def_V_plus"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
&V^{(+)}\ \text{is positive definite}
&&(\because\ \blkref{V_plus_is_positive_definite})\\
\Longrightarrow\ &\mathrm{tr}\!\left(V^{(+)}\right) \in \mathbb{R}_{>0}
&&\bigl(\because\ \blkref{trace_of_positive_definite_is_positive}\ \text{applied with}\ n = 2^{M_{\mathrm{col}}},\ A = V^{(+)}\ \text{}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧 V_plus_inverse_positive_and_trace_positivity の Step 2 から、V^{(+)} 自身のトレース正値性だけを一主張として分離した。Lean の対応定理は Ising2D.trace_VPlus_pos。",
        "2026-11-04（全証明の SageMath 検算）: 散文の「〜と〜より」を、二つの主張を順に当てる (∵) 付きの二行にした。主張に V^{(+)} の住処と、ℝ_{>0} が def_hermitian_positive_definite の略記であることを書いた（主張の値は不変）。数値検証: sagemath/check/trace_V_plus_is_positive/（AA の厳密計算と def_exp の部分和のボール）。",
        "2026-12-11（Lean の具体版の行列の定義に本文の前提を持たせる点検）: 行や列の数を 2^{M_col} として引く定義と主張（行列の全体、正定値、トレース）は、行や列の数が ℤ_{≥1} の元であることを前提にするのに、本文はその前提を満たす根拠を引いていなかった（仮定の抜け）。証明の冒頭に、行列の大きさ 2^{M_col} が def_power_of_integer の整数の冪 2_ℤ^{M_col} で、power_of_two_in_integers_is_at_least_one より ℤ_{≥1} の元であることを書いた。主張は変えていない。",
      ],
    },
  },
  {
    id: "evenEigen_claim_conjugation_commutes_with_matrix_exp",
    kind: "claim",
    title: { text: "Conjugation commutes with the matrix exp" },
    labels: ["conjugation_commutes_with_matrix_exp"],
    lean: ["Ising2D.Uflip_conj_matExp"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`B \in \mathrm{Mat}(n,\mathbb{C})`),
        " be invertible, and let ",
        math(String.raw`T_B(A) := (BA)B^{-1}`),
        " be the conjugation map of ",
        ref("def_matrix_conjugation"),
        " (",
        math(String.raw`B^{-1}`),
        " is the inverse matrix of ",
        ref("def_invertible_matrix"),
        "). Powers ",
        math(String.raw`A^p`),
        " (",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        ") and ",
        math(String.raw`\exp`),
        " are those of ",
        ref("def_exp"),
        " (1). For ",
        math(String.raw`X \in \mathrm{Mat}(n,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`T_B\bigl(\exp(X)\bigr) = \exp\bigl(T_B(X)\bigr)`),
      paragraph([
        "holds. Only the limit stage of the proof uses ",
        math(String.raw`\mathbb{R}`),
        " (because the convergence of ",
        ref("def_matrix_norm"),
        " is the convergence of the sequence of real numbers ",
        math(String.raw`\|\cdot\|`),
        " to ",
        math(String.raw`0`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. For ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        " we write ",
        math(String.raw`c_p := \left(\tfrac{1}{p!}\right)_{\mathbb{C}} \in \mathbb{C}`),
        " (the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "), and for ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " and ",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        " we set the partial sum",
      ]),
      displayMath(String.raw`P_N(A) := \sum_{p=0}^{N} c_p A^p \in \mathrm{Mat}(n,\mathbb{C})`),
      paragraph([
        "(the sum is ",
        ref("def_finite_sum_of_matrices"),
        " written with the index ",
        math(String.raw`p = j-1`),
        "). By ",
        ref("def_finite_sum_of_matrices"),
        ", ",
        math(String.raw`P_0(A) = c_0A^0`),
        " and ",
        math(String.raw`P_{N+1}(A) = P_N(A) + c_{N+1}A^{N+1}`),
        ". By ",
        ref("def_exp"),
        " (1) and ",
        ref("matrix_exp_series_converges"),
        " (1), for ",
        math(String.raw`A = X`),
        " and ",
        math(String.raw`A = T_B(X)`),
        " we have ",
        math(String.raw`P_N(X) \to \exp(X)`),
        " and ",
        math(String.raw`P_N\bigl(T_B(X)\bigr) \to \exp\bigl(T_B(X)\bigr)`),
        " (convergence in the sense of ",
        ref("def_matrix_norm"),
        ").",
      ]),
      paragraph([
        "Step 1 (conjugation of powers). We show ",
        math(String.raw`T_B(X^p) = \bigl(T_B(X)\bigr)^p`),
        " for all ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        " by induction on ",
        math(String.raw`p`),
        ". For ",
        math(String.raw`p = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
T_B(X^0)
&= T_B\bigl(I_{\mathrm{Mat}(n,\mathbb{C})}\bigr)
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ X^0 := I)\\
&= I_{\mathrm{Mat}(n,\mathbb{C})}
&&(\because\ \blkref{conjugation_is_ring_homomorphism}\ \text{: unitality})\\
&= \bigl(T_B(X)\bigr)^0
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ \bigl(T_B(X)\bigr)^0 := I)
\end{aligned}`),
      paragraph(["Assuming it holds for ", math(String.raw`p`), ","]),
      displayMath(String.raw`\begin{aligned}
T_B(X^{p+1})
&= T_B(X^pX)
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ X^{p+1} := X^pX)\\
&= T_B(X^p)\,T_B(X)
&&(\because\ \blkref{conjugation_is_ring_homomorphism}\ \text{: multiplicativity}\ (A \to X^p,\ C \to X))\\
&= \bigl(T_B(X)\bigr)^p\,T_B(X)
&&(\because\ \text{induction hypothesis}\ T_B(X^p) = \bigl(T_B(X)\bigr)^p)\\
&= \bigl(T_B(X)\bigr)^{p+1}
&&(\because\ \blkref{def_exp}\ (1)\ \text{:}\ \bigl(T_B(X)\bigr)^{p+1} := \bigl(T_B(X)\bigr)^p\,T_B(X))
\end{aligned}`),
      paragraph([
        "Step 2 (conjugation of partial sums). We show ",
        math(String.raw`T_B\bigl(P_N(X)\bigr) = P_N\bigl(T_B(X)\bigr)`),
        " for all ",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        " by induction on ",
        math(String.raw`N`),
        ". For ",
        math(String.raw`N = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
T_B\bigl(P_0(X)\bigr)
&= T_B(c_0X^0)
&&(\because\ \text{Preparation:}\ P_0(X) = c_0X^0)\\
&= c_0\,T_B(X^0)
&&(\because\ \blkref{mat_conj}\ \text{: preservation of scalar multiples}\ (\alpha \to c_0,\ A \to X^0))\\
&= c_0\bigl(T_B(X)\bigr)^0
&&(\because\ \text{Step 1 with}\ p = 0)\\
&= P_0\bigl(T_B(X)\bigr)
&&(\because\ \text{Preparation:}\ P_0\bigl(T_B(X)\bigr) = c_0\bigl(T_B(X)\bigr)^0)
\end{aligned}`),
      paragraph(["Assuming it holds for ", math(String.raw`N`), ","]),
      displayMath(String.raw`\begin{aligned}
T_B\bigl(P_{N+1}(X)\bigr)
&= T_B\bigl(P_N(X) + c_{N+1}X^{N+1}\bigr)
&&(\because\ \text{Preparation:}\ P_{N+1}(X) = P_N(X) + c_{N+1}X^{N+1})\\
&= T_B\bigl(P_N(X)\bigr) + T_B\bigl(c_{N+1}X^{N+1}\bigr)
&&(\because\ \blkref{mat_conj}\ \text{: preservation of sums}\ (A \to P_N(X),\ C \to c_{N+1}X^{N+1}))\\
&= P_N\bigl(T_B(X)\bigr) + T_B\bigl(c_{N+1}X^{N+1}\bigr)
&&(\because\ \text{induction hypothesis}\ T_B\bigl(P_N(X)\bigr) = P_N\bigl(T_B(X)\bigr))\\
&= P_N\bigl(T_B(X)\bigr) + c_{N+1}\,T_B\bigl(X^{N+1}\bigr)
&&(\because\ \blkref{mat_conj}\ \text{: preservation of scalar multiples}\ (\alpha \to c_{N+1},\ A \to X^{N+1}))\\
&= P_N\bigl(T_B(X)\bigr) + c_{N+1}\bigl(T_B(X)\bigr)^{N+1}
&&(\because\ \text{Step 1 with}\ p = N+1)\\
&= P_{N+1}\bigl(T_B(X)\bigr)
&&(\because\ \text{Preparation:}\ P_{N+1}\bigl(T_B(X)\bigr) = P_N\bigl(T_B(X)\bigr) + c_{N+1}\bigl(T_B(X)\bigr)^{N+1})
\end{aligned}`),
      paragraph([
        "Step 3 (limit of the conjugated partial sums). Applying ",
        ref("matrix_multiplication_continuity_in_right_factor"),
        " (",
        math(String.raw`(A_N)_N \to (P_N(X))_N,\ A \to \exp(X),\ B \to B`),
        ") to ",
        math(String.raw`P_N(X) \to \exp(X)`),
        " from the Preparation gives ",
        math(String.raw`BP_N(X) \to B\exp(X)`),
        ", and applying ",
        ref("matrix_multiplication_continuity"),
        " (",
        math(String.raw`K \to \mathbb{C},\ (A_N)_N \to (BP_N(X))_N,\ A \to B\exp(X),\ B \to B^{-1}`),
        ") to this gives ",
        math(String.raw`\bigl(BP_N(X)\bigr)B^{-1} \to \bigl(B\exp(X)\bigr)B^{-1}`),
        ". By the definition of ",
        math(String.raw`T_B`),
        " in ",
        ref("def_matrix_conjugation"),
        ", this is ",
        math(String.raw`T_B\bigl(P_N(X)\bigr) \to T_B\bigl(\exp(X)\bigr)`),
        ".",
      ]),
      paragraph([
        "Conclusion. The sequence of matrices ",
        math(String.raw`C_N := T_B\bigl(P_N(X)\bigr)`),
        " converges to ",
        math(String.raw`T_B\bigl(\exp(X)\bigr)`),
        " by Step 3, and since ",
        math(String.raw`C_N = P_N\bigl(T_B(X)\bigr)`),
        " by Step 2, it also converges to ",
        math(String.raw`\exp\bigl(T_B(X)\bigr)`),
        " by the Preparation. Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
T_B\bigl(\exp(X)\bigr)
&= \exp\bigl(T_B(X)\bigr)
&&(\because\ (C_N)\ \text{: its two limits coincide by the uniqueness of limits in}\ \blkref{matrix_norm_triangle_inequality}\ (4)\ \text{})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04（全証明の SageMath 検算 constant_c_value_even_sector）: 原文（Typst）に対応ブロックは無い。constant_c_value_even_sector の Step 2 が、共役は積・和・スカラー倍を保ち極限とも交換するので U exp(S)U^{-1} = exp(USU^{-1}) である、と散文で示していたので、一つの主張として切り出した。極限の段は commuting_matrix_commutes_with_exp と同じく行列の積の連続性の二つの主張で書いた。数値検証: sagemath/check/conjugation_commutes_with_matrix_exp/。Lean の対応は Ising2D.Uflip_conj_pow・Uflip_conj_expPartialSum・Uflip_conj_matExp（B を U に固定した形）。",
      ],
    },
  },
  {
    id: "evenEigen_009_claim_constant_c_value_even_sector",
    kind: "claim",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 11 },
    title: { tex: String.raw`c = \bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}` },
    labels: ["constant_c_value_even_sector"],
    lean: ["Ising2D.constant_c_value_even_sector_checkFermiSetupOf", "Ising2D.constant_c_value_even_sector"],
    statement: [
      paragraph([
        "The ",
        math(String.raw`c \in \mathbb{C}^\times`),
        " satisfying ",
        math(String.raw`V^{(+)} = c\,\check{V}'`),
        " of ",
        ref("V_plus_eq_c_check_Vprime"),
        " is",
      ]),
      displayMath(
        String.raw`c = \bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}} = \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}`,
      ),
      paragraph([
        "(",
        math(String.raw`(2s_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        " is from ",
        ref("def_second_transfer_matrix_prefactor"),
        ", ",
        math(String.raw`s_2 = \sinh 2K_2`),
        " is from ",
        ref("def_indexed_hyperbolic_abbreviations"),
        " (index ",
        math(String.raw`i \to 2`),
        ")",
        ", and ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "). That is,",
      ]),
      displayMath(String.raw`V^{(+)} = \bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\,\check{V}'`),
    ],
    proof: [
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". The trace ",
        math(String.raw`\mathrm{tr}`),
        " is that of ",
        ref("def_trace"),
        " (",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ").",
      ]),
      paragraph([
        "Preparation. We write ",
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        " and ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        ". We use ",
        math(String.raw`S_1 := S_1^{(+)}`),
        " of ",
        ref("def_S1_plus"),
        " and ",
        math(String.raw`S_2`),
        " of ",
        ref("def_S2"),
        ", and write ",
        math(String.raw`\tfrac12 S_1^{(+)}`),
        " in the expression of ",
        ref("V_plus_is_positive_definite"),
        " as ",
        math(String.raw`H := \left(\tfrac12\right)_{\mathbb{C}}S_1`),
        " (",
        ref("def_matrix_scalar_multiple"),
        "). The ",
        math(String.raw`-\tfrac12 S_1^{(+)} := -\bigl(\tfrac12 S_1^{(+)}\bigr)`),
        " of ",
        ref("def_R_plus"),
        " is the negation ",
        math(String.raw`-H`),
        " (",
        ref("def_matrix_negation"),
        ") of this ",
        math(String.raw`H`),
        ". We write ",
        math(String.raw`a := (2s_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        " (",
        ref("def_second_transfer_matrix_prefactor"),
        "), and ",
        math(String.raw`a^{-1} \in \mathbb{R}_{>0}`),
        " for its reciprocal in ",
        math(String.raw`\mathbb{R}`),
        " (the ",
        math(String.raw`(2s_2)^{-M_{\mathrm{col}}/2}`),
        " of ",
        ref("def_inverse_of_second_transfer_matrix_prefactor"),
        "). The square ",
        math(String.raw`a^2 \in \mathbb{R}`),
        " is the power of ",
        ref("def_power_of_real_number"),
        " (",
        math(String.raw`m = 2`),
        "). We set",
      ]),
      displayMath(String.raw`\tau := \mathrm{tr}\bigl(\exp(S_1)\exp(S_2)\bigr) \in \mathbb{C},
\qquad
\tau' := \mathrm{tr}\bigl(\exp(-S_1)\exp(-S_2)\bigr) \in \mathbb{C}`),
      paragraph([
        "(",
        math(String.raw`\mathrm{tr}`),
        " is from ",
        ref("def_trace"),
        "). For ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(H+H)_{kl}
&= H_{kl} + H_{kl}
&&(\because\ \blkref{def_matrix_sum})\\
&= \left(\tfrac12\right)_{\mathbb{C}}(S_1)_{kl} + \left(\tfrac12\right)_{\mathbb{C}}(S_1)_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple})\\
&= \left(\left(\tfrac12\right)_{\mathbb{C}} + \left(\tfrac12\right)_{\mathbb{C}}\right)(S_1)_{kl}
&&(\because\ \text{distributivity; }\blkref{complex_numbers_form_a_field})\\
&= \left(\left(\tfrac12, 0\right) + \left(\tfrac12, 0\right)\right)(S_1)_{kl}
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= \left(\tfrac12 + \tfrac12,\ 0 + 0\right)(S_1)_{kl}
&&(\because\ \blkref{definition_of_cc}\ \text{: the sum})\\
&= (1, 0)\,(S_1)_{kl}
&&(\because\ \mathbb{R}\ \text{: the arithmetic operations})\\
&= 1_{\mathbb{C}}(S_1)_{kl}
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= (S_1)_{kl}
&&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field})
\end{aligned}`),
      paragraph(["Hence ", math(String.raw`H + H = S_1`), ", and"]),
      displayMath(String.raw`\begin{aligned}
\exp(H)\exp(H)
&= \exp(H + H)
&&(\because\ \blkref{theorem_exp_product}\ (K \to \mathbb{C},\ A \to H,\ B \to H)\ \text{and}\ HH = HH)\\
&= \exp(S_1)
&&(\because\ H + H = S_1)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\exp(-H)\exp(-H)
&= \exp\bigl((-H) + (-H)\bigr)
&&(\because\ \blkref{theorem_exp_product}\ (K \to \mathbb{C},\ A \to -H,\ B \to -H)\ \text{and}\ (-H)(-H) = (-H)(-H))\\
&= \exp\bigl(-(H + H)\bigr)
&&(\because\ \blkref{negation_distributes_over_matrix_sum}\ (A \to H,\ B \to H)\ \text{from the right-hand side to the left-hand side})\\
&= \exp(-S_1)
&&(\because\ H + H = S_1)
\end{aligned}`),
      paragraph([
        "hold. Since the ",
        math(String.raw`c \in \mathbb{C}^\times`),
        " of ",
        ref("V_plus_eq_c_check_Vprime"),
        " satisfies ",
        math(String.raw`c \neq 0`),
        ", it has the inverse ",
        math(String.raw`c^{-1} \in \mathbb{C}`),
        " of ",
        ref("complex_numbers_form_a_field"),
        ". The square ",
        math(String.raw`c^2 \in \mathbb{C}`),
        " is the power of ",
        ref("def_power_of_complex_number"),
        " (",
        math(String.raw`m = 2`),
        "). By ",
        ref("def_check_Vprime"),
        " (2), ",
        math(String.raw`\check{V}' \in R^\times`),
        " (",
        math(String.raw`R := \mathrm{Mat}(n,\mathbb{C})`),
        ", with ",
        math(String.raw`M \to M_{\mathrm{col}}`),
        " in ",
        ref("def_invertible_elements_of_R"),
        "), and by ",
        ref("V_plus_is_invertible"),
        ", ",
        math(String.raw`V^{(+)} \in R^\times`),
        ". We write the positive real number on the right-hand side of ",
        ref("trace_of_check_Vprime"),
        " as ",
        math(String.raw`t := \prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\gamma(\tilde\theta_\mu)/2\right) \in \mathbb{R}_{>0}`),
        ", and the ",
        math(String.raw`\mathrm{tr}\bigl(V^{(+)}\bigr)`),
        " of ",
        ref("trace_V_plus_is_positive"),
        " as ",
        math(String.raw`\mathrm{tr}\bigl(V^{(+)}\bigr) = r_{\mathbb{C}}`),
        " (",
        math(String.raw`r \in \mathbb{R}_{>0}`),
        ").",
      ]),
      paragraph([
        "Step 1 (expressing ",
        math(String.raw`\mathrm{tr}\bigl(V^{(+)}\bigr)`),
        " and ",
        math(String.raw`\mathrm{tr}\bigl((V^{(+)})^{-1}\bigr)`),
        " by ",
        math(String.raw`\tau`),
        " and ",
        math(String.raw`\tau'`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\bigl(V^{(+)}\bigr)
&= \mathrm{tr}\Bigl(a_{\mathbb{C}}\bigl((\exp(H)\exp(S_2))\exp(H)\bigr)\Bigr)
   &&(\because\ \blkref{V_plus_is_positive_definite}\ \text{: the expression}) \\
&= a_{\mathbb{C}}\,\mathrm{tr}\bigl((\exp(H)\exp(S_2))\exp(H)\bigr)
   &&(\because\ \blkref{trace_of_scalar_multiple}\ (\alpha \to a_{\mathbb{C}})) \\
&= a_{\mathbb{C}}\,\mathrm{tr}\bigl(\exp(H)(\exp(H)\exp(S_2))\bigr)
   &&(\because\ \blkref{trace_basic_properties}\ (2)\ (A \to \exp(H)\exp(S_2),\ B \to \exp(H))) \\
&= a_{\mathbb{C}}\,\mathrm{tr}\bigl((\exp(H)\exp(H))\exp(S_2)\bigr)
   &&(\because\ \blkref{mat_mult_associative}) \\
&= a_{\mathbb{C}}\,\mathrm{tr}\bigl(\exp(S_1)\exp(S_2)\bigr)
   &&(\because\ \text{Preparation:}\ \exp(H)\exp(H) = \exp(S_1)) \\
&= a_{\mathbb{C}}\,\tau
   &&(\because\ \tau\ \text{: definition})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\bigl((V^{(+)})^{-1}\bigr)
&= \mathrm{tr}\Bigl((a^{-1})_{\mathbb{C}}\bigl((\exp(-H)\exp(-S_2))\exp(-H)\bigr)\Bigr)
   &&(\because\ \blkref{V_plus_is_invertible}\ \text{:}\ (V^{(+)})^{-1} = R^{(+)}) \\
&= (a^{-1})_{\mathbb{C}}\,\mathrm{tr}\bigl((\exp(-H)\exp(-S_2))\exp(-H)\bigr)
   &&(\because\ \blkref{trace_of_scalar_multiple}\ (\alpha \to (a^{-1})_{\mathbb{C}})) \\
&= (a^{-1})_{\mathbb{C}}\,\mathrm{tr}\bigl(\exp(-H)(\exp(-H)\exp(-S_2))\bigr)
   &&(\because\ \blkref{trace_basic_properties}\ (2)\ (A \to \exp(-H)\exp(-S_2),\ B \to \exp(-H))) \\
&= (a^{-1})_{\mathbb{C}}\,\mathrm{tr}\bigl((\exp(-H)\exp(-H))\exp(-S_2)\bigr)
   &&(\because\ \blkref{mat_mult_associative}) \\
&= (a^{-1})_{\mathbb{C}}\,\mathrm{tr}\bigl(\exp(-S_1)\exp(-S_2)\bigr)
   &&(\because\ \text{Preparation:}\ \exp(-H)\exp(-H) = \exp(-S_1)) \\
&= (a^{-1})_{\mathbb{C}}\,\tau'
   &&(\because\ \tau'\ \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "Step 2 (",
        math(String.raw`\tau' = \tau`),
        "). We use ",
        math(String.raw`U \in \mathrm{Mat}(n,\mathbb{C})`),
        " of ",
        ref("def_sign_flip_U"),
        " (invertible by ",
        ref("sign_flip_conjugation"),
        ") and the conjugation map ",
        math(String.raw`T_U(A) := (UA)U^{-1}`),
        " of ",
        ref("def_matrix_conjugation"),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\tau'
&= \mathrm{tr}\bigl(\exp(-S_1)\exp(-S_2)\bigr)
   &&(\because\ \tau'\ \text{: definition}) \\
&= \mathrm{tr}\Bigl(\exp\bigl(T_U(S_1)\bigr)\exp\bigl(T_U(S_2)\bigr)\Bigr)
   &&(\because\ \blkref{sign_flip_conjugation}\ \text{:}\ US_1^{(+)}U^{-1} = -S_1^{(+)},\ US_2U^{-1} = -S_2\ \text{from the right-hand side to the left-hand side}) \\
&= \mathrm{tr}\Bigl(T_U\bigl(\exp(S_1)\bigr)\,T_U\bigl(\exp(S_2)\bigr)\Bigr)
   &&(\because\ \blkref{conjugation_commutes_with_matrix_exp}\ (B \to U,\ X \to S_1,\ S_2)\ \text{from the right-hand side to the left-hand side}) \\
&= \mathrm{tr}\Bigl(T_U\bigl(\exp(S_1)\exp(S_2)\bigr)\Bigr)
   &&(\because\ \blkref{conjugation_is_ring_homomorphism}\ \text{: multiplicativity}\ (B \to U,\ A \to \exp(S_1),\ C \to \exp(S_2))\ \text{from the right-hand side to the left-hand side}) \\
&= \mathrm{tr}\Bigl(\bigl(U(\exp(S_1)\exp(S_2))\bigr)U^{-1}\Bigr)
   &&(\because\ \blkref{def_matrix_conjugation}\ \text{: the definition of}\ T_U\ \text{}) \\
&= \mathrm{tr}\Bigl(U\bigl((\exp(S_1)\exp(S_2))U^{-1}\bigr)\Bigr)
   &&(\because\ \blkref{mat_mult_associative}) \\
&= \mathrm{tr}\bigl(\exp(S_1)\exp(S_2)\bigr)
   &&(\because\ \blkref{trace_basic_properties}\ (4)\ (P \to U,\ P' \to U^{-1},\ A \to \exp(S_1)\exp(S_2))\ \text{and}\ U^{-1}U = I) \\
&= \tau
   &&(\because\ \tau\ \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (expressing ",
        math(String.raw`\mathrm{tr}\bigl(V^{(+)}\bigr)`),
        " and ",
        math(String.raw`\mathrm{tr}\bigl((V^{(+)})^{-1}\bigr)`),
        " by ",
        math(String.raw`c`),
        " and ",
        math(String.raw`t`),
        "). Setting ",
        math(String.raw`W := c^{-1}(\check{V}')^{-1} \in R`),
        ", we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}W
&= (c\check{V}')\bigl(c^{-1}(\check{V}')^{-1}\bigr)
   &&(\because\ \blkref{V_plus_eq_c_check_Vprime}\ \text{and}\ W\ \text{: definition}) \\
&= c\Bigl(\check{V}'\bigl(c^{-1}(\check{V}')^{-1}\bigr)\Bigr)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= c\Bigl(c^{-1}\bigl(\check{V}'(\check{V}')^{-1}\bigr)\Bigr)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (cc^{-1})\bigl(\check{V}'(\check{V}')^{-1}\bigr)
   &&(\because\ \blkref{scalar_multiple_is_associative}) \\
&= 1_{\mathbb{C}}\bigl(\check{V}'(\check{V}')^{-1}\bigr)
   &&(\because\ c^{-1}\ \text{is the inverse of}\ c\ \text{; }\blkref{complex_numbers_form_a_field}) \\
&= 1_{\mathbb{C}}I
   &&(\because\ \blkref{def_invertible_elements_of_R}\ \text{:}\ (\check{V}')^{-1}) \\
&= I
   &&(\because\ \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
WV^{(+)}
&= \bigl(c^{-1}(\check{V}')^{-1}\bigr)(c\check{V}')
   &&(\because\ W\ \text{: definition, and}\ \blkref{V_plus_eq_c_check_Vprime}) \\
&= c^{-1}\Bigl((\check{V}')^{-1}(c\check{V}')\Bigr)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= c^{-1}\Bigl(c\bigl((\check{V}')^{-1}\check{V}'\bigr)\Bigr)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (c^{-1}c)\bigl((\check{V}')^{-1}\check{V}'\bigr)
   &&(\because\ \blkref{scalar_multiple_is_associative}) \\
&= 1_{\mathbb{C}}\bigl((\check{V}')^{-1}\check{V}'\bigr)
   &&(\because\ c^{-1}\ \text{is the inverse of}\ c\ \text{; }\blkref{complex_numbers_form_a_field}) \\
&= 1_{\mathbb{C}}I
   &&(\because\ \blkref{def_invertible_elements_of_R}\ \text{:}\ (\check{V}')^{-1}) \\
&= I
   &&(\because\ \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      paragraph([
        "so by the uniqueness of the inverse in ",
        ref("def_invertible_elements_of_R"),
        ", ",
        math(String.raw`(V^{(+)})^{-1} = W`),
        ". Hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\bigl(V^{(+)}\bigr)
&= \mathrm{tr}\bigl(c\check{V}'\bigr)
   &&(\because\ \blkref{V_plus_eq_c_check_Vprime}) \\
&= c\,\mathrm{tr}\bigl(\check{V}'\bigr)
   &&(\because\ \blkref{trace_of_scalar_multiple}\ (\alpha \to c)) \\
&= c\,t_{\mathbb{C}}
   &&(\because\ \blkref{trace_of_check_Vprime}\ \text{and}\ t\ \text{as set})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\bigl((V^{(+)})^{-1}\bigr)
&= \mathrm{tr}\bigl(c^{-1}(\check{V}')^{-1}\bigr)
   &&(\because\ (V^{(+)})^{-1} = W\ \text{and}\ W\ \text{: definition}) \\
&= c^{-1}\,\mathrm{tr}\bigl((\check{V}')^{-1}\bigr)
   &&(\because\ \blkref{trace_of_scalar_multiple}\ (\alpha \to c^{-1})) \\
&= c^{-1}\,t_{\mathbb{C}}
   &&(\because\ \blkref{trace_of_check_Vprime}\ \text{and}\ t\ \text{as set})
\end{aligned}`,
      ),
      paragraph([
        "Step 4 (",
        math(String.raw`c^2 = (a^2)_{\mathbb{C}}`),
        "). Set ",
        math(String.raw`w := \mathrm{tr}\bigl((V^{(+)})^{-1}\bigr) \in \mathbb{C}`),
        ". First we express ",
        math(String.raw`w`),
        " as the image of a real number.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
w
&= (a^{-1})_{\mathbb{C}}\,\tau'
   &&(\because\ \text{the second chain of Step 1}) \\
&= (a^{-1})_{\mathbb{C}}\,\tau
   &&(\because\ \text{Step 2}) \\
&= (a^{-1})_{\mathbb{C}}\bigl(1_{\mathbb{C}}\tau\bigr)
   &&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}) \\
&= (a^{-1})_{\mathbb{C}}\bigl((a^{-1}a)_{\mathbb{C}}\tau\bigr)
   &&(\because\ \mathbb{R}\ \text{arithmetic:}\ a^{-1}a = 1) \\
&= (a^{-1})_{\mathbb{C}}\bigl(((a^{-1})_{\mathbb{C}}a_{\mathbb{C}})\tau\bigr)
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a^{-1},\ b \to a)\ \text{from the right-hand side to the left-hand side}) \\
&= (a^{-1})_{\mathbb{C}}\bigl((a^{-1})_{\mathbb{C}}(a_{\mathbb{C}}\tau)\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication}) \\
&= (a^{-1})_{\mathbb{C}}\bigl((a^{-1})_{\mathbb{C}}\,\mathrm{tr}(V^{(+)})\bigr)
   &&(\because\ \text{the first chain of Step 1 from the right-hand side to the left-hand side}) \\
&= (a^{-1})_{\mathbb{C}}\bigl((a^{-1})_{\mathbb{C}}r_{\mathbb{C}}\bigr)
   &&(\because\ \text{Preparation:}\ \mathrm{tr}(V^{(+)}) = r_{\mathbb{C}}) \\
&= (a^{-1})_{\mathbb{C}}(a^{-1}r)_{\mathbb{C}}
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a^{-1},\ b \to r)) \\
&= \bigl(a^{-1}(a^{-1}r)\bigr)_{\mathbb{C}}
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a^{-1},\ b \to a^{-1}r))
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`q := a^{-1}(a^{-1}r)`),
        " is a product of the positive real numbers ",
        math(String.raw`a^{-1}, r`),
        ", we have ",
        math(String.raw`q \in \mathbb{R}_{>0}`),
        " (",
        ref("real_inverse_of_positive_is_positive"),
        ", ",
        ref("real_product_of_positives_is_positive"),
        "), and ",
        math(String.raw`w = q_{\mathbb{C}} = (q, 0) \neq (0, 0)`),
        " (",
        ref("inclusion_rr_to_cc"),
        "; equality of elements of ",
        ref("definition_of_cc"),
        " is componentwise). Hence there is the inverse ",
        math(String.raw`w^{-1} \in \mathbb{C}`),
        " of ",
        ref("complex_numbers_form_a_field"),
        ". Next,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c^2w
&= (c^{1}c)\,w
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^{m}z\ (z \to c,\ m \to 1)) \\
&= \bigl((c^{0}c)\,c\bigr)\,w
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^{m}z\ (z \to c,\ m \to 0)) \\
&= \bigl((1_{\mathbb{C}}\,c)\,c\bigr)\,w
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{0} := 1_{\mathbb{C}}\ (z \to c)) \\
&= (cc)\,w
   &&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}) \\
&= (cc)\bigl(c^{-1}t_{\mathbb{C}}\bigr)
   &&(\because\ \text{the second chain of Step 3}) \\
&= c\bigl(c(c^{-1}t_{\mathbb{C}})\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication}) \\
&= c\bigl((cc^{-1})t_{\mathbb{C}}\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication}) \\
&= c\bigl(1_{\mathbb{C}}t_{\mathbb{C}}\bigr)
   &&(\because\ c^{-1}\ \text{is the inverse of}\ c\ \text{; }\blkref{complex_numbers_form_a_field}) \\
&= c\,t_{\mathbb{C}}
   &&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}) \\
&= \mathrm{tr}\bigl(V^{(+)}\bigr)
   &&(\because\ \text{the first chain of Step 3 from the right-hand side to the left-hand side}) \\
&= a_{\mathbb{C}}\,\tau
   &&(\because\ \text{the first chain of Step 1}) \\
&= a_{\mathbb{C}}\bigl(1_{\mathbb{C}}\tau\bigr)
   &&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}) \\
&= a_{\mathbb{C}}\bigl((aa^{-1})_{\mathbb{C}}\tau\bigr)
   &&(\because\ \mathbb{R}\ \text{arithmetic:}\ aa^{-1} = 1) \\
&= a_{\mathbb{C}}\bigl((a_{\mathbb{C}}(a^{-1})_{\mathbb{C}})\tau\bigr)
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a,\ b \to a^{-1})\ \text{from the right-hand side to the left-hand side}) \\
&= a_{\mathbb{C}}\bigl(a_{\mathbb{C}}((a^{-1})_{\mathbb{C}}\tau)\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication}) \\
&= a_{\mathbb{C}}\bigl(a_{\mathbb{C}}((a^{-1})_{\mathbb{C}}\tau')\bigr)
   &&(\because\ \text{Step 2 from the right-hand side to the left-hand side}) \\
&= a_{\mathbb{C}}\bigl(a_{\mathbb{C}}w\bigr)
   &&(\because\ \text{the second chain of Step 1 from the right-hand side to the left-hand side}) \\
&= (a_{\mathbb{C}}a_{\mathbb{C}})w
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication}) \\
&= (aa)_{\mathbb{C}}\,w
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a,\ b \to a)) \\
&= (a^2)_{\mathbb{C}}\,w
   &&(\because\ \blkref{square_of_real_number_is_product}\ (r \to a)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph(["and therefore"]),
      displayMath(
        String.raw`\begin{aligned}
c^2
&= c^2\,1_{\mathbb{C}}
   &&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}) \\
&= c^2\bigl(ww^{-1}\bigr)
   &&(\because\ w^{-1}\ \text{is the inverse of}\ w\ \text{; }\blkref{complex_numbers_form_a_field}) \\
&= (c^2w)\,w^{-1}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication}) \\
&= \bigl((a^2)_{\mathbb{C}}w\bigr)w^{-1}
   &&(\because\ \text{the chain above}) \\
&= (a^2)_{\mathbb{C}}\bigl(ww^{-1}\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication}) \\
&= (a^2)_{\mathbb{C}}\,1_{\mathbb{C}}
   &&(\because\ w^{-1}\ \text{is the inverse of}\ w\ \text{; }\blkref{complex_numbers_form_a_field}) \\
&= (a^2)_{\mathbb{C}}
   &&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      paragraph([
        "Step 5 (determining the sign). We write ",
        math(String.raw`t^{-1} \in \mathbb{R}_{>0}`),
        " for the reciprocal in ",
        math(String.raw`\mathbb{R}`),
        " of ",
        math(String.raw`t \in \mathbb{R}_{>0}`),
        ", and set ",
        math(String.raw`\rho := rt^{-1} \in \mathbb{R}_{>0}`),
        " (a product of positive real numbers; ",
        ref("real_inverse_of_positive_is_positive"),
        ", ",
        ref("real_product_of_positives_is_positive"),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c
&= c\,1_{\mathbb{C}}
   &&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}) \\
&= c\,(tt^{-1})_{\mathbb{C}}
   &&(\because\ \mathbb{R}\ \text{arithmetic:}\ tt^{-1} = 1) \\
&= c\bigl(t_{\mathbb{C}}(t^{-1})_{\mathbb{C}}\bigr)
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to t,\ b \to t^{-1})\ \text{from the right-hand side to the left-hand side}) \\
&= \bigl(c\,t_{\mathbb{C}}\bigr)(t^{-1})_{\mathbb{C}}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication}) \\
&= \mathrm{tr}\bigl(V^{(+)}\bigr)(t^{-1})_{\mathbb{C}}
   &&(\because\ \text{the first chain of Step 3 from the right-hand side to the left-hand side}) \\
&= r_{\mathbb{C}}(t^{-1})_{\mathbb{C}}
   &&(\because\ \text{Preparation:}\ \mathrm{tr}(V^{(+)}) = r_{\mathbb{C}}) \\
&= (rt^{-1})_{\mathbb{C}}
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to r,\ b \to t^{-1})) \\
&= \rho_{\mathbb{C}}
   &&(\because\ \rho\ \text{: definition})
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
(\rho\rho, 0)
&= (\rho\rho)_{\mathbb{C}}
   &&(\because\ \blkref{inclusion_rr_to_cc}) \\
&= \rho_{\mathbb{C}}\,\rho_{\mathbb{C}}
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \rho,\ b \to \rho)\ \text{from the right-hand side to the left-hand side}) \\
&= cc
   &&(\because\ \text{the chain above:}\ c = \rho_{\mathbb{C}}) \\
&= (1_{\mathbb{C}}\,c)\,c
   &&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}\ \text{from the right-hand side to the left-hand side}) \\
&= (c^{0}c)\,c
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{0} := 1_{\mathbb{C}}\ (z \to c)\ \text{from the right-hand side to the left-hand side}) \\
&= c^{1}c
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^{m}z\ (z \to c,\ m \to 0)\ \text{from the right-hand side to the left-hand side}) \\
&= c^2
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^{m}z\ (z \to c,\ m \to 1)\ \text{from the right-hand side to the left-hand side}) \\
&= (a^2)_{\mathbb{C}}
   &&(\because\ \text{Step 4}) \\
&= (aa)_{\mathbb{C}}
   &&(\because\ \blkref{square_of_real_number_is_product}\ (r \to a)) \\
&= (aa, 0)
   &&(\because\ \blkref{inclusion_rr_to_cc})
\end{aligned}`,
      ),
      paragraph([
        "so, since equality of elements of ",
        ref("definition_of_cc"),
        " is componentwise, ",
        math(String.raw`\rho\rho = aa`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\rho^2
&= \rho\rho
   &&(\because\ \blkref{square_of_real_number_is_product}\ (r \to \rho)) \\
&= aa
   &&(\because\ \text{above:}\ \rho\rho = aa) \\
&= a^2
   &&(\because\ \blkref{square_of_real_number_is_product}\ (r \to a)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "holds. Since ",
        math(String.raw`\rho, a \in \mathbb{R}_{>0}`),
        ", ",
        ref("positive_real_square_injective"),
        " (",
        math(String.raw`a \to \rho,\ b \to a`),
        ") gives ",
        math(String.raw`\rho = a`),
        ". Hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c
&= \rho_{\mathbb{C}}
   &&(\because\ \text{the chain above}) \\
&= a_{\mathbb{C}}
   &&(\because\ \rho = a) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}
   &&(\because\ a\ \text{: definition}) \\
&= \bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{:}\ s_2 = \sinh 2K_2)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}
&= c\,\check{V}'
   &&(\because\ \blkref{V_plus_eq_c_check_Vprime}) \\
&= \bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\,\check{V}'
   &&(\because\ \text{the chain above})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "009 章の constant_c_value の (+) セクター版。行列式は使わず、tr(V)/tr(V^{-1}) = c^2 と符号反転共役 U、および正定値性からの符号確定という同じ筋で通る。009 章の証明は S_1^{(-)} で書かれているが、iH_is_real_symmetric と sign_flip_conjugation はどちらも S_1^{(±)} について複号同順で述べられているので、上の符号を取るだけで (+) 側に使える。",
        "数値検証: sagemath/check/constant_c_value_even_sector/（旧い浮動小数点の検算は sagemath/check/050_claim_even_sector_eigenvalues/check_05）。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-11-01: Step 2 の「共役は行列の積とスカラー倍を保ち」を「積・和・スカラー倍を保ち」に直した。部分和の共役には和を保つこと（分配法則）も使うため（Lean の Uflip_conj_expPartialSum で判明）。",
        "2026-11-04（全証明の SageMath 検算）: 主張と計算は変えずに書き方を直した。共役と exp の交換を conjugation_commutes_with_matrix_exp へ切り出し、各段を (∵) とラベル参照付きの鎖にした。ℂ の商（本文に定義が無い）を使わず、逆元 c^{-1}・w^{-1} の積で書いた。(V^{(+)})^{-1} = c^{-1}(V̌')^{-1} を左右の積と逆元の一意性で示した。主張の c を ((2s_2)^{M_col/2})_ℂ と像の記号で書いた。Lean の ClaimConstantCEvenSector.lean・NecSuf/ConstantC.lean はまだ旧い道筋（c^2 = a^2 から (c−a)(c+a) = 0 を割る）と旧い Step 番号のままで、新しい Step 3〜5 と一般の正則な B についての conjugation_commutes_with_matrix_exp とは 1 対 1 でない（Lean の作業で扱う）。符号の確定は零因子を持たないことを使わず、c が正の実数の像であることと positive_real_square_injective で示した（旧い Step 3 の分数の段と Step 4 の因数分解の段を置き換えた）。",
        "2026-11-04（Lean の通しの証明の作業）: Lean を新しい準備・Step 1〜5 と 1 対 1 にした。具体版は lean/Ising2D/EigenvalueProblem/EigenvaluesOfVPlus/ClaimConstantCEvenSector.lean（Step 4・Step 5 は constant_c_steps_four_five）、必要十分版は lean/Ising2D/NecSuf/ConstantC.lean にある。positive_real_square_injective と trace_basic_properties (4) の人手の形の具体版も足した。本文は変えていない。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: 準備の局所定義 a^2 := aa・c^2 := cc を消し、a^2 を def_power_of_real_number の冪、c^2 を def_power_of_complex_number の冪（どちらも m = 2）にした（同じ記号がその場の積と冪の 2 つの意味を持つ記号の濫用だった）。c^2w の鎖の 1 行目を冪を積へ開く 4 行と Step 3 の行に、最後の行を real_inclusion_preserves_product の行と square_of_real_number_is_product の行に割った（15 行 → 20 行）。Step 5 の (ρρ, 0) の鎖の cc = c^2 を冪へ戻す 4 行に、最後の行を square_of_real_number_is_product の行と inclusion_rr_to_cc の行に割り（6 行 → 10 行）、散文の「すなわち ρ^2 = a^2」を 3 行の鎖にした。主張と計算は変えていない。",
      ],
    },
  },
  {
    id: "evenEigen_definition_check_Lambda_epsilon",
    kind: "definition",
    title: { tex: String.raw`\check\Lambda_\epsilon\ \text{(definition)}` },
    labels: ["def_check_Lambda_epsilon"],
    lean: ["Ising2D.checkBigLambda"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " (",
        ref("def_check_index_set"),
        "), define",
      ]),
      displayMath(
        String.raw`\check\Lambda_\epsilon := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\left(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)
\left(\epsilon_\mu - \tfrac{1}{2}\right)\right) \in \mathbb{R}`,
      ),
      paragraph([
        "(",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        " is that of ",
        ref("def_second_transfer_matrix_prefactor"),
        ", and ",
        math(String.raw`\gamma(\tilde\theta_\mu) \in \mathbb{R}`),
        " is that of ",
        ref("def_gamma_theta"),
        "; the sum is the finite sum in ",
        math(String.raw`\mathbb{R}`),
        " of ",
        ref("def_finite_sum_of_real_numbers"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 eigenvalues_of_V_plus の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "evenEigen_definition_check_Lambda_max",
    kind: "definition",
    title: { tex: String.raw`\check\Lambda_{\max}\ \text{(definition)}` },
    labels: ["def_check_Lambda_max"],
    lean: ["Ising2D.checkBigLambdaMax"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\check\Lambda_\epsilon \in \mathbb{R}`),
        " of ",
        ref("def_check_Lambda_epsilon"),
        ", define its value at ",
        math(String.raw`(1,\dots,1) \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", all of whose components are ",
        math(String.raw`1`),
        ", as ",
        math(String.raw`\check\Lambda_{\max} := \check\Lambda_{(1,\dots,1)} \in \mathbb{R}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 eigenvalues_of_V_plus の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "evenEigen_010_theorem_eigenvalues_of_V_plus",
    kind: "theorem",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 12 },
    title: { tex: String.raw`V^{(+)} \text{: eigenvalues}` },
    labels: ["eigenvalues_of_V_plus"],
    lean: ["Ising2D.eigenvalues_of_V_plus_concrete", "Ising2D.eigenvalues_of_V_plus", "Ising2D.checkG_le_checkG_univ", "Ising2D.checkG_empty_le_checkG", "Ising2D.checkBigLambda_le_checkBigLambda_univ_concrete", "Ising2D.checkBigLambda_empty_le_checkBigLambda_concrete", "Ising2D.checkBigLambda_bounds_concrete", "Ising2D.VPlus_mul_Qproj_checkFermiSetupOf", "Ising2D.VPlus_mul_Qproj", "Ising2D.Qproj_mul_VPlus", "Ising2D.checkBigLambda_smul_Qproj_mulVec_of_eigenvalue", "Ising2D.Qproj_mulVec_eq_zero_of_ne_eigenvalue", "Ising2D.exists_checkBigLambda_eq_of_eigenvalue", "Ising2D.gval_empty_eq_neg_half_sum", "Ising2D.gval_univ_eq_half_sum", "Ising2D.gval_empty_le_gval", "Ising2D.gval_le_gval_univ", "Ising2D.real_exp_le_exp_of_le", "Ising2D.checkBigLambda_empty_le_checkBigLambda", "Ising2D.checkBigLambda_le_checkBigLambda_univ", "Ising2D.checkBigLambda_max_eq", "Ising2D.checkBigLambda_min_eq", "Ising2D.checkBigLambda_max_mul_min", "Ising2D.checkBigLambda_max_mul_min_eq_sq_prefactor", "Ising2D.checkBigLambda_max_mul_min_eq_c_sq"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", with ",
        math(String.raw`\check{Q}_\epsilon`),
        " of ",
        ref("def_check_Q_epsilon"),
        " and ",
        math(String.raw`\check\Lambda_\epsilon \in \mathbb{R}`),
        " of ",
        ref("def_check_Lambda_epsilon"),
        ", the following hold.",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad V^{(+)}\check{Q}_\epsilon
= \check{Q}_\epsilon V^{(+)}
= \check\Lambda_\epsilon \check{Q}_\epsilon`),
          " (the result is the same whether we multiply from the left or from the right; the right-hand side is the matrix obtained by turning the real number ",
          math(String.raw`\check\Lambda_\epsilon`),
          " into the element ",
          math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
          " of ",
          math(String.raw`\mathbb{C}`),
          " by ",
          ref("inclusion_rr_to_cc"),
          " and multiplying by it). Every eigenvalue (",
          ref("def_eigenvalue"),
          ") of ",
          math(String.raw`V^{(+)}`),
          " is equal to ",
          math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
          " for some ",
          math(String.raw`\epsilon`),
          ".",
        ],
        [
          math(String.raw`\text{(2)}`),
          " Among the ",
          math(String.raw`\check\Lambda_\epsilon`),
          ", the largest is obtained by taking all ",
          math(String.raw`\epsilon_\mu = 1`),
          ", and the smallest by taking all ",
          math(String.raw`\epsilon_\mu = 0`),
          ". For ",
          math(String.raw`\check\Lambda_{\max} = \check\Lambda_{(1,\dots,1)} \in \mathbb{R}`),
          " of ",
          ref("def_check_Lambda_max"),
          " and ",
          math(String.raw`\check\Lambda_{\min} := \check\Lambda_{(0,\dots,0)} \in \mathbb{R}`),
          ", the following holds:",
        ],
      ]),
      displayMath(
        String.raw`\check\Lambda_{\max} = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\right),
\qquad
\check\Lambda_{\min} = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\left(-\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\right)\right)`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`\check\Lambda_{\max}\check\Lambda_{\min} = (2\sinh 2K_2)^{M_{\mathrm{col}}}`),
        ", and for ",
        math(String.raw`c \in \mathbb{C}`),
        " of ",
        ref("constant_c_value_even_sector"),
        " we have ",
        math(String.raw`\bigl(\check\Lambda_{\max}\check\Lambda_{\min}\bigr)_{\mathbb{C}} = c^{2}`),
        " (",
        math(String.raw`c^{2}`),
        " is the power of ",
        ref("def_power_of_complex_number"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "(1) We write ",
        math(String.raw`a := (2s_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        " (the equality is ",
        math(String.raw`(2s_2)^{M_{\mathrm{col}}/2} = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}`),
        " by ",
        math(String.raw`s_2 = \sinh 2K_2`),
        " of ",
        ref("def_indexed_hyperbolic_abbreviations"),
        " (index ",
        math(String.raw`i \to 2`),
        "), and the membership is from ",
        ref("def_second_transfer_matrix_prefactor"),
        "). By ",
        ref("constant_c_value_even_sector"),
        ", ",
        math(String.raw`V^{(+)} = a_{\mathbb{C}}\check{V}'`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}\check{Q}_\epsilon
&= (a_{\mathbb{C}}\check{V}')\check{Q}_\epsilon
   &&(\because\ \blkref{constant_c_value_even_sector}) \\
&= a_{\mathbb{C}}(\check{V}'\check{Q}_\epsilon)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to a_{\mathbb{C}},\ A \to \check{V}',\ B \to \check{Q}_\epsilon)) \\
&= a_{\mathbb{C}}\bigl((\exp(\check{g}(\epsilon)))_{\mathbb{C}}\check{Q}_\epsilon\bigr)
   &&(\because\ \blkref{eigenvalues_of_check_Vprime}\ \text{:}\ \check{V}'\check{Q}_\epsilon = (\exp(\check{g}(\epsilon)))_{\mathbb{C}}\check{Q}_\epsilon) \\
&= \bigl(a_{\mathbb{C}}(\exp(\check{g}(\epsilon)))_{\mathbb{C}}\bigr)\check{Q}_\epsilon
   &&(\because\ \blkref{scalar_multiple_is_associative}\ (a \to a_{\mathbb{C}},\ b \to (\exp(\check{g}(\epsilon)))_{\mathbb{C}},\ A \to \check{Q}_\epsilon)) \\
&= \bigl(a\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}\check{Q}_\epsilon
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a,\ b \to \exp(\check{g}(\epsilon)))) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}\check{Q}_\epsilon
   &&(\because\ a\ \text{as set}) \\
&= \Bigl((2s_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)\Bigr)_{\mathbb{C}}\check{Q}_\epsilon
   &&(\because\ \blkref{def_check_g}\ \text{: definition of}\ \check{g}(\epsilon)\ \text{}) \\
&= \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)\Bigr)_{\mathbb{C}}\check{Q}_\epsilon
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{:}\ s_2 = \sinh 2K_2) \\
&= (\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon
   &&(\because\ \blkref{def_check_Lambda_epsilon}\ \text{: definition of}\ \check\Lambda_\epsilon\ \text{})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon V^{(+)}
&= \check{Q}_\epsilon(a_{\mathbb{C}}\check{V}')
   &&(\because\ \blkref{constant_c_value_even_sector}) \\
&= a_{\mathbb{C}}(\check{Q}_\epsilon\check{V}')
   &&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to a_{\mathbb{C}},\ A \to \check{Q}_\epsilon,\ B \to \check{V}')) \\
&= a_{\mathbb{C}}\bigl((\exp(\check{g}(\epsilon)))_{\mathbb{C}}\check{Q}_\epsilon\bigr)
   &&(\because\ \blkref{eigenvalues_of_check_Vprime}\ \text{:}\ \check{Q}_\epsilon\check{V}' = (\exp(\check{g}(\epsilon)))_{\mathbb{C}}\check{Q}_\epsilon) \\
&= \bigl(a_{\mathbb{C}}(\exp(\check{g}(\epsilon)))_{\mathbb{C}}\bigr)\check{Q}_\epsilon
   &&(\because\ \blkref{scalar_multiple_is_associative}\ (a \to a_{\mathbb{C}},\ b \to (\exp(\check{g}(\epsilon)))_{\mathbb{C}},\ A \to \check{Q}_\epsilon)) \\
&= \bigl(a\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}\check{Q}_\epsilon
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a,\ b \to \exp(\check{g}(\epsilon)))) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\exp(\check{g}(\epsilon))\bigr)_{\mathbb{C}}\check{Q}_\epsilon
   &&(\because\ a\ \text{as set}) \\
&= \Bigl((2s_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)\Bigr)_{\mathbb{C}}\check{Q}_\epsilon
   &&(\because\ \blkref{def_check_g}\ \text{: definition of}\ \check{g}(\epsilon)\ \text{}) \\
&= \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)\Bigr)_{\mathbb{C}}\check{Q}_\epsilon
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{:}\ s_2 = \sinh 2K_2) \\
&= (\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon
   &&(\because\ \blkref{def_check_Lambda_epsilon}\ \text{: definition of}\ \check\Lambda_\epsilon\ \text{})
\end{aligned}`,
      ),
      paragraph([
        "We show that every eigenvalue is equal to some ",
        math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
        ". Let ",
        math(String.raw`\lambda \in \mathbb{C}`),
        " be an eigenvalue (",
        ref("def_eigenvalue"),
        ") of ",
        math(String.raw`V^{(+)}`),
        ", and let ",
        math(String.raw`x`),
        " be an eigenvector for ",
        math(String.raw`\lambda`),
        " (",
        ref("def_eigenvector"),
        "; ",
        math(String.raw`x \neq O`),
        " and ",
        math(String.raw`V^{(+)}x = \lambda x`),
        "). Here ",
        math(String.raw`O \in \mathrm{Mat}(2^{M_{\mathrm{col}}},1,\mathbb{C})`),
        " is the zero matrix (zero vector) of ",
        ref("def_zero_matrix"),
        ". For each ",
        math(String.raw`\epsilon`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\check\Lambda_\epsilon)_{\mathbb{C}}\left(\check{Q}_\epsilon x\right)
&= \left((\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ a \to (\check\Lambda_\epsilon)_{\mathbb{C}},\ A \to \check{Q}_\epsilon,\ B \to x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\check{Q}_\epsilon V^{(+)}\right)x
   \quad (\because \text{the second chain of (1), from the right-hand side to the left-hand side}) \\
&= \check{Q}_\epsilon\left(V^{(+)}x\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to \check{Q}_\epsilon,\ B \to V^{(+)},\ C \to x)\right) \\
&= \check{Q}_\epsilon\left(\lambda x\right)
   \quad (\because V^{(+)}x = \lambda x) \\
&= \lambda\left(\check{Q}_\epsilon x\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ a \to \lambda,\ A \to \check{Q}_\epsilon,\ B \to x)\right)
\end{aligned}`,
      ),
      paragraph([
        "holds. Assume ",
        math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}} \neq \lambda`),
        " for all ",
        math(String.raw`\epsilon`),
        ", and we derive a contradiction. Take an arbitrary ",
        math(String.raw`\epsilon`),
        " and set ",
        math(String.raw`d_\epsilon := (\check\Lambda_\epsilon)_{\mathbb{C}} - \lambda \in \mathbb{C}`),
        " (",
        ref("def_complex_difference"),
        "). By the additive group structure in ",
        ref("complex_numbers_form_a_field"),
        ", if ",
        math(String.raw`d_\epsilon = 0`),
        " then ",
        math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}} = d_\epsilon + \lambda = \lambda`),
        ", so ",
        math(String.raw`d_\epsilon \neq 0`),
        "; and by the existence of inverses in the same claim, there is ",
        math(String.raw`d_\epsilon^{-1} \in \mathbb{C}`),
        " satisfying ",
        math(String.raw`d_\epsilon^{-1}d_\epsilon = 1_{\mathbb{C}}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
d_\epsilon\left(\check{Q}_\epsilon x\right)
&= \left((\check\Lambda_\epsilon)_{\mathbb{C}} - \lambda\right)\left(\check{Q}_\epsilon x\right)
   \quad (\because d_\epsilon\text{ as set}) \\
&= (\check\Lambda_\epsilon)_{\mathbb{C}}\left(\check{Q}_\epsilon x\right) - \lambda\left(\check{Q}_\epsilon x\right)
   \quad \left(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ a \to (\check\Lambda_\epsilon)_{\mathbb{C}},\ b \to \lambda,\ A \to \check{Q}_\epsilon x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \lambda\left(\check{Q}_\epsilon x\right) - \lambda\left(\check{Q}_\epsilon x\right)
   \quad (\because \text{the equality between the two ends of the chain above:}\ (\check\Lambda_\epsilon)_{\mathbb{C}}(\check{Q}_\epsilon x) = \lambda(\check{Q}_\epsilon x)) \\
&= O
   \quad \left(\because\ \blkref{matrix_difference_zero_iff_equal}\ \text{: the direction}\ \Leftarrow\ (m \to 2^{M_{\mathrm{col}}},\ p \to 1,\ A, B \to \lambda(\check{Q}_\epsilon x))\right)
\end{aligned}`,
      ),
      paragraph(["holds. Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon x
&= 1_{\mathbb{C}}\left(\check{Q}_\epsilon x\right)
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ A \to \check{Q}_\epsilon x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(d_\epsilon^{-1}d_\epsilon\right)\left(\check{Q}_\epsilon x\right)
   \quad (\because d_\epsilon^{-1}d_\epsilon = 1_{\mathbb{C}}\ \text{from the right-hand side to the left-hand side}) \\
&= d_\epsilon^{-1}\left(d_\epsilon\left(\check{Q}_\epsilon x\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ a \to d_\epsilon^{-1},\ b \to d_\epsilon,\ A \to \check{Q}_\epsilon x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= d_\epsilon^{-1}O
   \quad (\because \text{the chain above:}\ d_\epsilon(\check{Q}_\epsilon x) = O) \\
&= O
   \quad \left(\because\ \blkref{scalar_multiple_of_zero_matrix}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ a \to d_\epsilon^{-1})\right)
\end{aligned}`,
      ),
      paragraph([
        "holds. Since ",
        math(String.raw`\epsilon`),
        " was arbitrary, ",
        math(String.raw`\check{Q}_\epsilon x = O`),
        " for all ",
        math(String.raw`\epsilon`),
        ". The sum indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " is the one of ",
        ref("def_sum_over_binary_words"),
        " (",
        math(String.raw`m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x &= Ix
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ A \to x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\sum_{\epsilon}\check{Q}_\epsilon\right)x
   \quad (\because \blkref{check_joint_eigenspace_decomposition}\text{ (2), from the right-hand side to the left-hand side}) \\
&= \sum_{\epsilon}\check{Q}_\epsilon x
   \quad \left(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ r \to M_{\mathrm{col}},\ X_\epsilon \to \check{Q}_\epsilon,\ C \to x)\right) \\
&= \check{Q}_{(1,\dots,1)}x
   \quad \left(\because\ \blkref{sum_over_binary_words_with_one_nonzero_term}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}},\ \epsilon' \to (1,\dots,1),\ B_\epsilon \to \check{Q}_\epsilon x)\text{; the premise is, as shown above, }\check{Q}_\epsilon x = O\right) \\
&= O
   \quad (\because \text{shown above:}\ \check{Q}_\epsilon x = O\ (\epsilon \to (1,\dots,1)))
\end{aligned}`,
      ),
      paragraph([
        "holds, which contradicts ",
        math(String.raw`x \neq O`),
        ". Hence there is an ",
        math(String.raw`\epsilon`),
        " satisfying ",
        math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}} = \lambda`),
        ".",
      ]),
      paragraph([
        "(2) Comparison of sizes. Take an arbitrary ",
        math(String.raw`\epsilon`),
        ". For each ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        " set ",
        math(String.raw`r_\mu := \gamma(\tilde\theta_\mu)\bigl(1 - \epsilon_\mu\bigr) \in \mathbb{R}`),
        " and ",
        math(String.raw`w_\mu := \gamma(\tilde\theta_\mu)\,\epsilon_\mu \in \mathbb{R}`),
        ". Since ",
        math(String.raw`\gamma(\tilde\theta_\mu) > 0`),
        " by ",
        ref("gamma_theta_tilde_mu_positive"),
        " and ",
        math(String.raw`1 - \epsilon_\mu \in \{0,1\}`),
        " (read as images under the inclusion into the reals; ", ref("inclusion_zz_to_rr_is_monotone_on_nonnegatives"), ", ", ref("inclusion_zz_to_rr_of_one"), ", ", ref("real_zero_less_than_one"), ")",
        " by ",
        math(String.raw`\epsilon_\mu \in \{0,1\}`),
        ", we have ",
        math(String.raw`r_\mu \geq 0`),
        " and ",
        math(String.raw`w_\mu \geq 0`),
        " as products of a positive real number and a real number greater than or equal to ",
        math(String.raw`0`),
        ". Since ",
        math(String.raw`M_{\mathrm{col}} \geq 2 \geq 1`),
        ", we have ",
        math(String.raw`1 \in \check{\mathcal{M}}`),
        ". For ",
        math(String.raw`\check{g}`),
        " of ",
        ref("def_check_g"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{g}(1,\dots,1) - \check{g}(\epsilon)
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\Bigl(1 - \tfrac12\Bigr)
 - \sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\Bigl(\epsilon_\mu - \tfrac12\Bigr)
   \quad (\because \blkref{def_check_g}\text{: definition of }\check{g}\text{ applied at 2 places simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\Bigl(\gamma(\tilde\theta_\mu)\Bigl(1 - \tfrac12\Bigr)
 - \gamma(\tilde\theta_\mu)\Bigl(\epsilon_\mu - \tfrac12\Bigr)\Bigr)
   \quad \left(\because \blkref{finite_sum_of_real_differences}\ \bigl(m \to M_{\mathrm{col}},\ a_j \to \gamma(\tilde\theta_j)\bigl(1 - \tfrac12\bigr),\ b_j \to \gamma(\tilde\theta_j)\bigl(\epsilon_j - \tfrac12\bigr)\bigr)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\Bigl(\Bigl(1 - \tfrac12\Bigr) - \Bigl(\epsilon_\mu - \tfrac12\Bigr)\Bigr)
   \quad (\because \mathbb{R}\text{: distributivity applied to each term simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\Bigl(1 - \epsilon_\mu\Bigr)
   \quad (\because \mathbb{R}\text{: }\bigl(1 - \tfrac12\bigr) - \bigl(\epsilon_\mu - \tfrac12\bigr) = 1 - \epsilon_\mu\text{ applied to each term simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}r_\mu
   \quad (\because r_\mu\text{ as set}) \\
&\geq r_1
   \quad \left(\because \blkref{finite_sum_of_nonnegative_reals_is_at_least_each_term}\ (m \to M_{\mathrm{col}},\ k \to 1)\text{; }r_\mu \geq 0\text{ was shown above}\right) \\
&\geq 0
   \quad (\because r_1 \geq 0\text{ was shown above})
\end{aligned}`,
      ),
      paragraph(["holds, and"]),
      displayMath(
        String.raw`\begin{aligned}
\check{g}(\epsilon) - \check{g}(0,\dots,0)
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\Bigl(\epsilon_\mu - \tfrac12\Bigr)
 - \sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\Bigl(0 - \tfrac12\Bigr)
   \quad (\because \blkref{def_check_g}\text{: definition of }\check{g}\text{ applied at 2 places simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\Bigl(\gamma(\tilde\theta_\mu)\Bigl(\epsilon_\mu - \tfrac12\Bigr)
 - \gamma(\tilde\theta_\mu)\Bigl(0 - \tfrac12\Bigr)\Bigr)
   \quad \left(\because \blkref{finite_sum_of_real_differences}\ \bigl(m \to M_{\mathrm{col}},\ a_j \to \gamma(\tilde\theta_j)\bigl(\epsilon_j - \tfrac12\bigr),\ b_j \to \gamma(\tilde\theta_j)\bigl(0 - \tfrac12\bigr)\bigr)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\Bigl(\Bigl(\epsilon_\mu - \tfrac12\Bigr) - \Bigl(0 - \tfrac12\Bigr)\Bigr)
   \quad (\because \mathbb{R}\text{: distributivity applied to each term simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\,\epsilon_\mu
   \quad (\because \mathbb{R}\text{: }\bigl(\epsilon_\mu - \tfrac12\bigr) - \bigl(0 - \tfrac12\bigr) = \epsilon_\mu\text{ applied to each term simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}w_\mu
   \quad (\because w_\mu\text{ as set}) \\
&\geq w_1
   \quad \left(\because \blkref{finite_sum_of_nonnegative_reals_is_at_least_each_term}\ (m \to M_{\mathrm{col}},\ k \to 1)\text{; }w_\mu \geq 0\text{ was shown above}\right) \\
&\geq 0
   \quad (\because w_1 \geq 0\text{ was shown above})
\end{aligned}`,
      ),
      paragraph([
        "holds. Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\check{g}(1,\dots,1) - \check{g}(\epsilon) \geq 0
   \quad (\because \text{the first chain above}) \\
&\Longrightarrow\ \check{g}(\epsilon) \leq \check{g}(1,\dots,1)
   \quad (\because \text{moving }\check{g}(\epsilon)\text{ on the left-hand side to the right-hand side})
\end{aligned}
\qquad
\begin{aligned}
&\check{g}(\epsilon) - \check{g}(0,\dots,0) \geq 0
   \quad (\because \text{the second chain above}) \\
&\Longrightarrow\ \check{g}(0,\dots,0) \leq \check{g}(\epsilon)
   \quad (\because \text{moving }\check{g}(0,\dots,0)\text{ on the left-hand side to the right-hand side})
\end{aligned}`,
      ),
      paragraph([
        "holds. When ",
        math(String.raw`x, y \in \mathbb{R}`),
        " satisfy ",
        math(String.raw`x \leq y`),
        ": if ",
        math(String.raw`x < y`),
        " then ",
        math(String.raw`\exp(x) < \exp(y)`),
        " by ",
        ref("real_exp_strictly_increasing"),
        ", and if ",
        math(String.raw`x = y`),
        " then ",
        math(String.raw`\exp(x) = \exp(y)`),
        "; so in either case ",
        math(String.raw`\exp(x) \leq \exp(y)`),
        ". Applying this to ",
        math(String.raw`\bigl(x \to \check{g}(\epsilon),\ y \to \check{g}(1,\dots,1)\bigr)`),
        " and to ",
        math(String.raw`\bigl(x \to \check{g}(0,\dots,0),\ y \to \check{g}(\epsilon)\bigr)`),
        " gives ",
        math(String.raw`\exp(\check{g}(\epsilon)) \leq \exp(\check{g}(1,\dots,1))`),
        " and ",
        math(String.raw`\exp(\check{g}(0,\dots,0)) \leq \exp(\check{g}(\epsilon))`),
        ". By ",
        math(String.raw`a`),
        " as set in (1), ",
        math(String.raw`a > 0`),
        " (the membership is from ",
        ref("def_second_transfer_matrix_prefactor"),
        "), so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_\epsilon
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \blkref{def_check_Lambda_epsilon}\ \text{: definition of}\ \check\Lambda_\epsilon\ \text{}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{:}\ s_2 = \sinh 2K_2\ \text{from the right-hand side to the left-hand side}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp(\check{g}(\epsilon))
   &&(\because\ \blkref{def_check_g}\ \text{: definition of}\ \check{g}(\epsilon)\ \text{from the right-hand side to the left-hand side}) \\
&= a\exp(\check{g}(\epsilon))
   &&(\because\ a\ \text{as set, from the right-hand side to the left-hand side}) \\
&\leq a\exp(\check{g}(1,\dots,1))
   &&(\because\ \exp(\check{g}(\epsilon)) \leq \exp(\check{g}(1,\dots,1))\ \text{with both sides multiplied by the positive real number}\ a\ \text{}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp(\check{g}(1,\dots,1))
   &&(\because\ a\ \text{as set}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(1 - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \blkref{def_check_g}\ \text{: definition of}\ \check{g}\ \text{}\ (\epsilon \to (1,\dots,1))) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(1 - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{:}\ s_2 = \sinh 2K_2) \\
&= \check\Lambda_{(1,\dots,1)}
   &&(\because\ \blkref{def_check_Lambda_epsilon}\ \text{: definition of}\ \check\Lambda_\epsilon\ \text{}\ (\epsilon \to (1,\dots,1))\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph(["holds, and"]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_{(0,\dots,0)}
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(0 - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \blkref{def_check_Lambda_epsilon}\ \text{: definition of}\ \check\Lambda_\epsilon\ \text{}\ (\epsilon \to (0,\dots,0))) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(0 - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{:}\ s_2 = \sinh 2K_2\ \text{from the right-hand side to the left-hand side}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp(\check{g}(0,\dots,0))
   &&(\because\ \blkref{def_check_g}\ \text{: definition of}\ \check{g}\ \text{}\ (\epsilon \to (0,\dots,0))\ \text{from the right-hand side to the left-hand side}) \\
&= a\exp(\check{g}(0,\dots,0))
   &&(\because\ a\ \text{as set, from the right-hand side to the left-hand side}) \\
&\leq a\exp(\check{g}(\epsilon))
   &&(\because\ \exp(\check{g}(0,\dots,0)) \leq \exp(\check{g}(\epsilon))\ \text{with both sides multiplied by the positive real number}\ a\ \text{}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp(\check{g}(\epsilon))
   &&(\because\ a\ \text{as set}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \blkref{def_check_g}\ \text{: definition of}\ \check{g}(\epsilon)\ \text{}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{:}\ s_2 = \sinh 2K_2) \\
&= \check\Lambda_\epsilon
   &&(\because\ \blkref{def_check_Lambda_epsilon}\ \text{: definition of}\ \check\Lambda_\epsilon\ \text{, from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "holds. Since ",
        math(String.raw`\epsilon`),
        " was arbitrary, the largest of the ",
        math(String.raw`\check\Lambda_\epsilon`),
        " is ",
        math(String.raw`\check\Lambda_{(1,\dots,1)}`),
        ", obtained by taking all ",
        math(String.raw`\epsilon_\mu = 1`),
        ", and the smallest is ",
        math(String.raw`\check\Lambda_{(0,\dots,0)}`),
        ", obtained by taking all ",
        math(String.raw`\epsilon_\mu = 0`),
        ". As in ",
        ref("def_check_Lambda_max"),
        " and the claim, we write these as ",
        math(String.raw`\check\Lambda_{\max} = \check\Lambda_{(1,\dots,1)} \in \mathbb{R}`),
        " and ",
        math(String.raw`\check\Lambda_{\min} := \check\Lambda_{(0,\dots,0)} \in \mathbb{R}`),
        ". We compute their values. We have ",
        math(String.raw`\tfrac12, -\tfrac12 \in \mathbb{R}`),
        " and ",
        math(String.raw`\gamma(\tilde\theta_\mu) \in \mathbb{R}`),
        ". For ",
        math(String.raw`\check{g}`),
        " of ",
        ref("def_check_g"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{g}(1,\dots,1)
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\Bigl(1 - \tfrac12\Bigr)
   \quad (\because \blkref{def_check_g}\text{: definition of }\check{g}\text{}\ (\epsilon \to (1,\dots,1))) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\cdot\tfrac12
   \quad (\because \blkref{real_one_minus_half_is_half}\text{ applied to each term simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \tfrac12\,\gamma(\tilde\theta_\mu)
   \quad (\because \mathbb{R}\text{: commutativity of multiplication applied to each term simultaneously}) \\
&= \frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)
   \quad \left(\because \blkref{finite_sum_of_real_scalar_multiples}\ \bigl(m \to M_{\mathrm{col}},\ c \to \tfrac12,\ j \to \mu,\ x_\mu \to \gamma(\tilde\theta_\mu)\bigr)\right)
\end{aligned}`,
      ),
      paragraph(["holds, and"]),
      displayMath(
        String.raw`\begin{aligned}
\check{g}(0,\dots,0)
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\Bigl(0 - \tfrac12\Bigr)
   \quad (\because \blkref{def_check_g}\text{: definition of }\check{g}\text{}\ (\epsilon \to (0,\dots,0))) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\cdot\Bigl(-\tfrac12\Bigr)
   \quad (\because \mathbb{R}\text{: }0 - \tfrac12 = -\tfrac12\text{ applied to each term simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \Bigl(-\tfrac12\Bigr)\gamma(\tilde\theta_\mu)
   \quad (\because \mathbb{R}\text{: commutativity of multiplication applied to each term simultaneously}) \\
&= \Bigl(-\frac{1}{2}\Bigr)\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)
   \quad \left(\because \blkref{finite_sum_of_real_scalar_multiples}\ \bigl(m \to M_{\mathrm{col}},\ c \to -\tfrac12,\ j \to \mu,\ x_\mu \to \gamma(\tilde\theta_\mu)\bigr)\right) \\
&= -\Bigl(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\Bigr)
   \quad \left(\because \blkref{real_negation_times_is_negation_of_product}\ \bigl(x \to \tfrac12,\ t \to \textstyle \sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\bigr)\right)
\end{aligned}`,
      ),
      paragraph(["holds. Hence"]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_{\max}
&= \check\Lambda_{(1,\dots,1)}
   &&(\because\ \blkref{def_check_Lambda_max}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(1 - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \blkref{def_check_Lambda_epsilon}\ \text{: definition of}\ \check\Lambda_\epsilon\ \text{}\ (\epsilon \to (1,\dots,1))) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(\check{g}(1,\dots,1))
   &&(\because\ \blkref{def_check_g}\ \text{: definition of}\ \check{g}\ \text{}\ (\epsilon \to (1,\dots,1))\ \text{from the right-hand side to the left-hand side}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\Bigr)
   &&(\because\ \text{the chain for}\ \check{g}(1,\dots,1)\ \text{above})
\end{aligned}`,
      ),
      paragraph(["holds, and"]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_{\min}
&= \check\Lambda_{(0,\dots,0)}
   &&(\because\ \check\Lambda_{\min}\ \text{as set}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(0 - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \blkref{def_check_Lambda_epsilon}\ \text{: definition of}\ \check\Lambda_\epsilon\ \text{}\ (\epsilon \to (0,\dots,0))) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(\check{g}(0,\dots,0))
   &&(\because\ \blkref{def_check_g}\ \text{: definition of}\ \check{g}\ \text{}\ (\epsilon \to (0,\dots,0))\ \text{from the right-hand side to the left-hand side}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(-\Bigl(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\Bigr)\Bigr)
   &&(\because\ \text{the chain for}\ \check{g}(0,\dots,0)\ \text{above})
\end{aligned}`,
      ),
      paragraph([
        "holds, which gives the formulas for ",
        math(String.raw`\check\Lambda_{\max}, \check\Lambda_{\min}`),
        " in the statement. We compute the product. We write ",
        math(String.raw`b := \frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu) \in \mathbb{R}`),
        " (",
        math(String.raw`a`),
        " is as set in (1), and ",
        math(String.raw`2\sinh 2K_2 \in \mathbb{R}_{>0}`),
        " is from ",
        ref("def_second_transfer_matrix_prefactor"),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_{\max}\check\Lambda_{\min}
&= \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\Bigr)\Bigr)\check\Lambda_{\min}
   &&(\because\ \text{the chain for}\ \check\Lambda_{\max}\ \text{above}) \\
&= \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\Bigr)\Bigr)
   \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(-\Bigl(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\Bigr)\Bigr)\Bigr)
   &&(\because\ \text{the chain for}\ \check\Lambda_{\min}\ \text{above}) \\
&= \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(b)\Bigr)\Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(-b)\Bigr)
   &&(\because\ b\ \text{as set, from the right-hand side to the left-hand side, at 2 places simultaneously}) \\
&= \Bigl((2s_2)^{M_{\mathrm{col}}/2}\exp(b)\Bigr)\Bigl((2s_2)^{M_{\mathrm{col}}/2}\exp(-b)\Bigr)
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{:}\ s_2 = \sinh 2K_2\ \text{from the right-hand side to the left-hand side, at 2 places simultaneously}) \\
&= \bigl(a\exp(b)\bigr)\bigl(a\exp(-b)\bigr)
   &&(\because\ a\ \text{as set, from the right-hand side to the left-hand side, at 2 places simultaneously}) \\
&= a\Bigl(\exp(b)\bigl(a\exp(-b)\bigr)\Bigr)
   &&(\because\ \mathbb{R}\ \text{: associativity of multiplication}) \\
&= a\Bigl(\bigl(\exp(b)\,a\bigr)\exp(-b)\Bigr)
   &&(\because\ \mathbb{R}\ \text{: associativity of multiplication}) \\
&= a\Bigl(\bigl(a\exp(b)\bigr)\exp(-b)\Bigr)
   &&(\because\ \mathbb{R}\ \text{: commutativity of multiplication}) \\
&= a\Bigl(a\bigl(\exp(b)\exp(-b)\bigr)\Bigr)
   &&(\because\ \mathbb{R}\ \text{: associativity of multiplication}) \\
&= (aa)\bigl(\exp(b)\exp(-b)\bigr)
   &&(\because\ \mathbb{R}\ \text{: associativity of multiplication}) \\
&= (aa)\exp\bigl(b + (-b)\bigr)
   &&(\because\ \blkref{scalar_exp_product}\ (K \to \mathbb{R},\ x \to b,\ y \to -b)) \\
&= (aa)\exp(0)
   &&(\because\ \mathbb{R}\ \text{:}\ b + (-b) = 0) \\
&= (aa)\cdot 1
   &&(\because\ \blkref{scalar_exp_zero}\ (K \to \mathbb{R})) \\
&= aa
   &&(\because\ \mathbb{R}\ \text{:}\ u \cdot 1 = u\ (u \to aa)) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\,(2s_2)^{M_{\mathrm{col}}/2}
   &&(\because\ a\ \text{as set, at 2 places simultaneously}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\,(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{:}\ s_2 = \sinh 2K_2\text{, at 2 places simultaneously}) \\
&= \Bigl(\sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})}\Bigr)^{M_{\mathrm{col}}}\Bigl(\sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})}\Bigr)^{M_{\mathrm{col}}}
   &&(\because\ \blkref{def_second_transfer_matrix_prefactor}\text{, at 2 places simultaneously}) \\
&= \Bigl(\sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})}\,\sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})}\Bigr)^{M_{\mathrm{col}}}
   &&(\because\ \blkref{product_of_real_powers_is_power_of_product}\ \bigl(a, b \to \sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})},\ m \to M_{\mathrm{col}}\bigr)) \\
&= \Bigl(\bigl(\sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})}\bigr)^{2}\Bigr)^{M_{\mathrm{col}}}
   &&(\because\ \blkref{square_of_real_number_is_product}\ \bigl(r \to \sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})}\bigr)\ \text{from the right-hand side to the left-hand side}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}}
   &&(\because\ \blkref{definition_of_sqrt_r_positive}\ (x \to 2\sinh 2K_2)\ \text{:}\ y^{2} = x)
\end{aligned}`,
      ),
      paragraph([
        "holds, which gives the formula for the product in the statement. For ",
        math(String.raw`c = \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}} \in \mathbb{C}`),
        " of ",
        ref("constant_c_value_even_sector"),
        ", from ",
        math(String.raw`\check\Lambda_{\max}\check\Lambda_{\min} = aa`),
        " in the chain above,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(\check\Lambda_{\max}\check\Lambda_{\min}\bigr)_{\mathbb{C}}
&= (aa)_{\mathbb{C}}
   &&(\because\ \text{the chain above:}\ \check\Lambda_{\max}\check\Lambda_{\min} = aa) \\
&= a_{\mathbb{C}}\,a_{\mathbb{C}}
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a,\ b \to a)\ \text{from the right-hand side to the left-hand side}) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\,\bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}
   &&(\because\ a\ \text{as set, at 2 places simultaneously}) \\
&= cc
   &&(\because\ \blkref{constant_c_value_even_sector}\ \text{from the right-hand side to the left-hand side, at 2 places simultaneously}) \\
&= (1_{\mathbb{C}}\,c)\,c
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity}\ 1_{\mathbb{C}}z = z\ (z \to c)\ \text{from the right-hand side to the left-hand side}) \\
&= (c^{0}c)\,c
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{0} := 1_{\mathbb{C}}\ (z \to c)\ \text{from the right-hand side to the left-hand side}) \\
&= c^{1}c
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^{m}z\ (z \to c,\ m \to 0)\ \text{from the right-hand side to the left-hand side}) \\
&= c^{2}
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^{m}z\ (z \to c,\ m \to 1)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-05: 代表の承認で、(1) の「V^{(+)} は対角化可能」と (2) の「Λ̌_ε > 0」「固有値はどれも正の実数」、証明の「対角化可能性と本数」「(2) 正値性」の段落を、参照用ノート claims_unused_by_chapter_goals_not_adopted.ts へ退避した。本文でこの定理を引く箇所は (1) の射影の等式と (2) の Λ̌_max・Λ̌_min の式と大小だけを使うため。(1) の「固有値はどれもある (Λ̌_ε)_ℂ に等しい」とその証明は本文に残した。max_eigenvalue_of_V_plus_simple (1) と eigenvector_of_max_eigenvalue の章が Λ̌_max を「V^{(+)} の最大固有値」と呼ぶのは、これと (2) の大小があって成り立つため。大小の比較の段落が引いていた「(2) の正値性の前置きの a > 0」は、(1) の a の置き方（所属は def_second_transfer_matrix_prefactor）を引く形にした。",
        "009 章の eigenvalues_of_V の (+) セクター版。重複度が 2^{M-m} から 1 に、和の範囲が I から {1,…,M} に変わる。γ(θ~_μ) > 0 が狭義なので、大小比較も狭義になる（009 章では ≥ しか言えなかった）。",
        "式変形の書き方の統一（2026-09-04）。式変形の直後に置いていた「第 2 行で用いた」の参照を、定数 c の決定を使う行末の (∵ …) の blkref へ移した。内容・式変形・根拠・参照は変えていない。",
        "数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_06（M=2,3,4,5・6 組の (K_1,K_2) で、V^{(+)} の 2^M 個の固有値全体が {Λ̌_ε} と相対誤差 9.0e-12 以下で一致。V^{(+)} は行列指数関数から直接構成しており、証明の経路とは独立）。",
        "2026-11-04: (1) の固有関係の名前だけの根拠（「定数 c の決定」「V̌' の固有値」「Λ̌_ε の定義」と、Q̌_εV^{(+)} を「同じ式変形を Step 3' に対して行い」で済ませた段落）を、a := (2s_2)^{M_col/2} の置き方と、constant_c_value_even_sector・scalar_multiple_factors_out_of_left_factor（右から掛ける形は right_factor）・eigenvalues_of_check_Vprime・scalar_multiple_is_associative・real_inclusion_preserves_product・a の置き方・ǧ の定義・def_indexed_hyperbolic_abbreviations（i → 2）の s_2・Λ̌_ε の定義の 9 行の鎖二本にした。同じ回に constant_c_value_even_sector の主張文と最後の鎖が s_2 = sinh 2K_2 の根拠に def_transfer_matrix_symbols（式を持たない）を引いていたのを def_indexed_hyperbolic_abbreviations に直した。主張文に、右辺の Λ̌_ε は inclusion_rr_to_cc で ℂ へ移して掛けることを書いた（値は不変）。Lean の Ising2D.VPlus_mul_Qproj・Ising2D.Qproj_mul_VPlus は同じ行の calc。数値検証: sagemath/check/eigenvalues_of_V_plus/check_part1_eigen_relation_chains.sage。",
        "2026-11-04: (1) の対角化可能性・重複度・総個数の段落が「eigenvalues_of_check_Vprime の Step 4 と同じ議論」「スカラー倍は固有ベクトルを変えない」と名前だけで済ませていたので、V^{(+)} について書き下した。y ∈ im Q̌_ε から Q̌_εy = y の 8 行の鎖（mat_mult_associative・identity_matrix_is_left_unit_of_mat_mult・def_exp (1)・check_joint_eigenspace_decomposition (1)）、V^{(+)}y = (Λ̌_ε)_ℂy の 5 行の鎖（上の等式・mat_mult_associative・(1) の第一の鎖・scalar_multiple_factors_out_of_left_factor）、check_joint_eigenspace_decomposition (4)・(5) から、各 im Q̌_ε の 0 でない元 q_ε を任意に取ると {q_ε} が固有ベクトルの基底になることを示す段落（見出しは「対角化可能性と本数」）と、固有値がどれもある (Λ̌_ε)_ℂ に等しいことの鎖（左から Q̌_ε を掛ける 5 行、全ての ε で (Λ̌_ε)_ℂ ≠ λ と仮定したときの d_ε(Q̌_εx) = O の 4 行と Q̌_εx = O の 5 行、x = O の 5 行。max_eigenvalue_of_V_plus_simple (3) と同じ行）である。主張文の「重複度を込めて {Λ̌_ε}_ε で尽くされる」は重複度が本文で定まっていないので、「各 ε の im Q̌_ε の 0 でない元を 1 本ずつ取ると固有ベクトルの基底」「固有値はどれもある (Λ̌_ε)_ℂ に等しい」と書き直した（内容は不変）。Lean の Ising2D.VPlus_mulVec_of_mem_range は後の鎖と同じ行の calc（前の鎖は Ising2D.CheckFermiSetup.Qproj_mulVec_Qproj_mulVec）、基底は Ising2D.exists_eigenBasis_VPlus_of_joint_eigenspaces、固有値の鎖は Ising2D.checkBigLambda_smul_Qproj_mulVec_of_eigenvalue・Ising2D.Qproj_mulVec_eq_zero_of_ne_eigenvalue・Ising2D.exists_checkBigLambda_eq_of_eigenvalue。数値検証: sagemath/check/eigenvalues_of_V_plus/check_part1_diagonalizability_chains.sage。",
        "2026-11-04: (2) の「(2s_2)^{M_col/2} > 0 と exp(ǧ(ε)) > 0 より Λ̌_ε > 0」は二つの不等号の根拠と積の正値性を名前だけで済ませていたので、a > 0（所属は def_second_transfer_matrix_prefactor）、exp(ǧ(ε)) > 0（real_exp_positive（x → ǧ(ε))）の前置きと、Λ̌_ε の定義・def_indexed_hyperbolic_abbreviations（i → 2）の s_2・ǧ(ε) の定義・a の置き方・ℝ で u > 0, v > 0 なら uv > 0 の 5 行の鎖にし、(1) と合わせて固有値が正の実数を ℂ へ移した元であることを書いた。主張の Λ̌_ε の定義に書いていた所属 ℝ_{>0} は (2) で示す内容なので ℝ にし、(2) の主張文の「固有値はすべて正の実数」を「各 ε で Λ̌_ε > 0。固有値はどれも正の実数 Λ̌_ε を ℂ へ移した (Λ̌_ε)_ℂ」と書き直した（内容は不変。(1) より固有値の集合は {(Λ̌_ε)_ℂ} なので、「固有値の最大のもの」を、順序のある ℝ の元 Λ̌_ε の最大のものと読み替えた）。同じ回に、Λ̌_ε ∈ ℝ_{>0} を定義の所属として引いていた c_value_eigenvalues_and_strict_maximum の前置きと eigenvector_of_max_eigenvalue の章の 1 か所を Λ̌_ε ∈ ℝ に直した（どちらも ℝ の所属しか使わない）。Lean の Ising2D.checkBigLambda_pos は同じ行の calc、固有値の主張は Ising2D.eigenvalue_VPlus_eq_positive_real。数値検証: sagemath/check/eigenvalues_of_V_plus/check_part2_positivity_chain.sage。",
        "2026-11-04: (2) の大小の比較の散文（「(2s_2)^{M_col/2} は ε に依らない正の定数、exp は狭義単調増加なので大小は ǧ(ε) の大小と一致」「各項は独立に選べるので和が最大になるのは全ての ε_μ = 1」）を、r_μ := γ(θ~_μ)(1−ε_μ)・w_μ := γ(θ~_μ)ε_μ ≥ 0 の前置き（gamma_theta_tilde_mu_positive）と、ǧ(1,…,1) − ǧ(ε) ≥ 0・ǧ(ε) − ǧ(0,…,0) ≥ 0 の 7 行の鎖二本（ǧ の定義・finite_sum_of_real_differences・分配法則・r_μ / w_μ の置き方・finite_sum_of_nonnegative_reals_is_at_least_each_term（k → 1））、x ≤ y なら exp(x) ≤ exp(y)（real_exp_strictly_increasing と等号の場合分け）、Λ̌_ε ≤ Λ̌_{(1,…,1)}・Λ̌_{(0,…,0)} ≤ Λ̌_ε の 9 行の鎖二本（正値性の鎖の 1〜4 行目と、両辺に正の実数 a を掛ける行）にした（内容は不変）。ǧ(1,…,1)・ǧ(0,…,0) の値と Λ̌_maxΛ̌_min の鎖は扱っていない。Lean の Ising2D.gval_le_gval_univ・Ising2D.gval_empty_le_gval・Ising2D.real_exp_le_exp_of_le・Ising2D.checkBigLambda_le_checkBigLambda_univ・Ising2D.checkBigLambda_empty_le_checkBigLambda は同じ行の calc。数値検証: sagemath/check/eigenvalues_of_V_plus/check_part2_comparison_chains.sage。",
        "2026-11-04: (2) の「ǧ(1,…,1) = ½Σγ(θ~_μ)、ǧ(0,…,0) = −½Σγ(θ~_μ) を代入して statement の Λ̌_max, Λ̌_min を得る」は二つの値を根拠なしに書いていたので、Λ̌_max := Λ̌_{(1,…,1)}・Λ̌_min := Λ̌_{(0,…,0)} の置き方と、ǧ(1,…,1) の 4 行・ǧ(0,…,0) の 5 行の鎖（ǧ の定義・ℝ の数の計算・積の交換法則・新しく足した finite_sum_of_real_scalar_multiples・(−a)b = −(ab)）、Λ̌_max・Λ̌_min の 4 行の鎖二本（置き方・Λ̌_ε の定義・ǧ の定義を右辺から左辺へ・上の鎖）にした（内容は不変）。Λ̌_maxΛ̌_min の鎖は扱っていない。Lean の Ising2D.gval_univ_eq_half_sum・Ising2D.gval_empty_eq_neg_half_sum・Ising2D.checkBigLambda_max_eq・Ising2D.checkBigLambda_min_eq は同じ行の calc。数値検証: sagemath/check/eigenvalues_of_V_plus/check_part2_extreme_values_chains.sage。",
        "2026-11-04: (2) の最後の「Λ̌_maxΛ̌_min = (2s_2)^{M_col}（指数部分が互いに打ち消し合う）= c^2（定数 c の決定）」は二つの等号を名前だけで済ませ、ℝ の元と ℂ の元 c^2 を等号で結んでいたので、b := ½Σγ(θ~_μ) の置き方と、Λ̌_max・Λ̌_min の鎖・b / s_2 / a の置き方・ℝ の乗法の結合律と交換律・scalar_exp_product（K → ℝ）・b + (−b) = 0・scalar_exp_zero・a の置き方・def_second_transfer_matrix_prefactor・ℝ の冪の (uv)^m = u^m v^m と y^2 = yy・definition_of_sqrt_r_positive の 20 行の鎖と、(Λ̌_maxΛ̌_min)_ℂ = c^2 の 8 行の鎖（real_inclusion_preserves_product・a の置き方・constant_c_value_even_sector・1_ℂz = z・def_power_of_complex_number）にした。主張文の括弧書きを「Λ̌_maxΛ̌_min = (2 sinh 2K_2)^{M_col}、(Λ̌_maxΛ̌_min)_ℂ = c^2」に直した（内容は不変）。Lean の Ising2D.checkBigLambda_max_mul_min・Ising2D.checkBigLambda_max_mul_min_eq_c_sq は同じ行の calc。数値検証: sagemath/check/eigenvalues_of_V_plus/check_part2_product_chains.sage。",
        "2026-11-04: (2) の主張に、証明の中でだけ書いていた置き方 Λ̌_max := Λ̌_{(1,…,1)}、Λ̌_min := Λ̌_{(0,…,0)} を書き足した。V_plus_eigenvalues_with_c_value_and_strict_maximum (3) がこの置き方を引くため（内容は不変）。",
        "2026-11-08（Lean の通しの証明のゴールラインの確認）: (2) の積の鎖の 19 行目（√ の積を冪へ戻す行）の名前だけの根拠「ℝ の冪で y^2 = yy」を square_of_real_number_is_product を引く形にした（definition_of_sqrt_r_positive の二乗を def_power_of_real_number の冪と明記したことに合わせた）。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: (2) の ǧ(0,…,0) の鎖の最後の行 (−½)Σγ = −(½Σγ) の根拠「ℝ で (−a)b = −(ab)」を、主張 real_negation_times_is_negation_of_product（x → ½, t → Σγ(θ~_μ)）の参照にした。式・鎖の両端・段数は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: (2) の Λ̌_min の式と、証明の ǧ(0,…,0) の鎖の最後の行・Λ̌_min の鎖の最後の行・積の鎖の 2 行目に出る −½Σγ(θ~_μ) を −(½Σγ(θ~_μ)) と括弧を付けて書いた。ǧ(0,…,0) の鎖の最後の行で引く real_negation_times_is_negation_of_product の右辺 −(x·t) と字面で一致させ、Lean の Ising2D.gval_empty_eq_neg_half_sum・Ising2D.checkBigLambda_min_eq の −((1/2)·Σ) と SageMath の check_part2_extreme_values_chains.sage の −(half·S) に揃えるためである。括弧を書いたので、証明の前置きにあった「−½Σγ は −(½Σγ) と読む」の断りを外した。値・鎖の段数・根拠は不変。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認）: (2) の ǧ(1,…,1) の鎖の 2 行目は「ℝ で 1 − 1/2 = 1/2」を名前だけで根拠にしていた。主張 real_one_minus_half_is_half の参照に替えた（Lean の gval_univ_eq_half_sum の対応する段も同じ主張の具体版を引く）。",
      ],
    },
  },
  {
    id: "evenEigen_011_theorem_max_eigenvalue_of_V_plus_simple",
    kind: "theorem",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 13 },
    title: {
      tex: String.raw`\check\Lambda_{\max} = \Lambda^{(1/2)}_{M_{\mathrm{col}}} \text{, and it is a simple eigenvalue}`,
    },
    labels: ["max_eigenvalue_of_V_plus_simple"],
    lean: ["Ising2D.max_eigenvalue_of_V_plus_simple", "Ising2D.isSimpleEigenvalue_VPlus_max", "Ising2D.checkBigLambda_univ_eq_LambdaM", "Ising2D.checkBigLambda_lt_max_of_gammaFn", "Ising2D.gval_lt_gval_univ", "Ising2D.checkBigLambda_lt_checkBigLambda_univ", "Ising2D.eigenspace_VPlus_max_eq_range_Qproj_univ", "Ising2D.eigenspace_VPlus_max_eq_range_Qproj_univ_checkFermiSetupOf", "Ising2D.checkBigLambda_smul_Qproj_mulVec_of_eigen", "Ising2D.Qproj_mulVec_eq_zero_of_eigen", "Ising2D.eq_Qproj_univ_mulVec_of_eigen", "Ising2D.VPlus_mulVec_of_mem_range_Qproj_univ", "Ising2D.finrank_range_Qproj_univ"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\Lambda^{(\delta)}_{M_{\mathrm{col}}}`),
        " of ",
        ref("def_Lambda_delta_M"),
        ", ",
        math(String.raw`\check\Lambda_\epsilon`),
        " of ",
        ref("def_check_Lambda_epsilon"),
        ", ",
        math(String.raw`\check\Lambda_{\max}`),
        " of ",
        ref("def_check_Lambda_max"),
        ", and ",
        math(String.raw`\check{Q}_\epsilon`),
        " of ",
        ref("def_check_Q_epsilon"),
        ", the following hold.",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \check\Lambda_{\max} = \Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
          ". That is, the largest eigenvalue of ",
          math(String.raw`V^{(+)}`),
          " corresponds to ",
          math(String.raw`\delta = \tfrac12`),
          ".",
        ],
        [
          math(String.raw`\text{(2)}\quad \epsilon \neq (1,\dots,1)
\ \Longrightarrow\ \check\Lambda_\epsilon < \check\Lambda_{\max}`),
          " (strict inequality).",
        ],
        [
          math(String.raw`\text{(3)}`),
          " Hence ",
          math(String.raw`\check\Lambda_{\max}`),
          " is a **simple eigenvalue** of ",
          math(String.raw`V^{(+)}`),
          ": ",
          math(String.raw`\left\{x \in \mathbb{C}^{2^{M_{\mathrm{col}}}} \mid V^{(+)}x
= \check\Lambda_{\max}x\right\}
= \mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
          ", and the dimension of this space is ",
          math(String.raw`1`),
          " (the image ",
          math(String.raw`\mathrm{im}`),
          " is that of ",
          ref("def_matrix_image"),
          ").",
        ],
      ]),
      paragraph([
        "Simplicity follows from the fact that ",
        math(String.raw`\gamma(\tilde\theta_\mu) > 0`),
        " of ",
        ref("gamma_theta_tilde_mu_positive"),
        " holds **for all ",
        math(String.raw`\mu`),
        " and all ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " (including the critical point)**.",
      ]),
    ],
    proof: [
      paragraph([
        "(1) Since ",
        math(String.raw`\delta = \tfrac12 \in [0,1)`),
        ", we can use ",
        ref("def_Theta_delta_M"),
        " and ",
        ref("def_Lambda_delta_M"),
        " with ",
        math(String.raw`\delta \to \tfrac12`),
        ". Starting from the expression for ",
        math(String.raw`\check\Lambda_{\max}`),
        " in ",
        ref("eigenvalues_of_V_plus"),
        " (2), as a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_{\max}
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\right)
   \quad (\because \blkref{eigenvalues_of_V_plus}\ (2)) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\!\left(\frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}\right)\right)
   \quad (\because \blkref{def_theta_tilde}\text{: definition of }\tilde\theta_\mu\text{ applied to each term simultaneously}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\left(\frac{1}{2}\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(1/2)}_{M_{\mathrm{col}},\mu}\bigr)\right)
   \quad \left(\because \blkref{def_Theta_delta_M}\ (\delta \to \tfrac12)\text{ from the right-hand side to the left-hand side, applied to each term simultaneously}\right) \\
&= \Lambda^{(1/2)}_{M_{\mathrm{col}}}
   \quad \left(\because \blkref{def_Lambda_delta_M}\ (\delta \to \tfrac12)\text{ from the right-hand side to the left-hand side}\right)
\end{aligned}`,
      ),
      paragraph([
        "holds. The ",
        math(String.raw`\gamma`),
        " in the first line and the ",
        math(String.raw`\gamma`),
        " inside ",
        math(String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        " in the fourth line are both the same function ",
        math(String.raw`\gamma : \mathbb{R} \to \mathbb{R}_{\geq 0}`),
        " of ",
        ref("def_gamma_theta"),
        ".",
      ]),
      paragraph([
        "(2) Suppose ",
        math(String.raw`\epsilon \neq (1,\dots,1)`),
        ". Then there is ",
        math(String.raw`\mu_0 \in \check{\mathcal{M}}`),
        " with ",
        math(String.raw`\epsilon_{\mu_0} = 0`),
        ". For each ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        " set ",
        math(String.raw`a_\mu := \gamma(\tilde\theta_\mu)\bigl(1 - \epsilon_\mu\bigr) \in \mathbb{R}`),
        ". Since ",
        math(String.raw`\gamma(\tilde\theta_\mu) > 0`),
        " by ",
        ref("gamma_theta_tilde_mu_positive"),
        " and ",
        math(String.raw`1 - \epsilon_\mu \in \{0,1\}`),
        " (", ref("real_zero_less_than_one"), ")",
        " by ",
        math(String.raw`\epsilon_\mu \in \{0,1\}`),
        ", we have ",
        math(String.raw`a_\mu \geq 0`),
        " as a product of a positive real number and a real number greater than or equal to ",
        math(String.raw`0`),
        ". For ",
        math(String.raw`\check{g}`),
        " of ",
        ref("def_check_g"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{g}(1,\dots,1) - \check{g}(\epsilon)
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\Bigl(1 - \tfrac12\Bigr)
 - \sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\Bigl(\epsilon_\mu - \tfrac12\Bigr)
   \quad (\because \blkref{def_check_g}\text{: definition of }\check{g}\text{ applied at 2 places simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\Bigl(\gamma(\tilde\theta_\mu)\Bigl(1 - \tfrac12\Bigr)
 - \gamma(\tilde\theta_\mu)\Bigl(\epsilon_\mu - \tfrac12\Bigr)\Bigr)
   \quad \left(\because \blkref{finite_sum_of_real_differences}\ \bigl(m \to M_{\mathrm{col}},\ a_j \to \gamma(\tilde\theta_j)\bigl(1 - \tfrac12\bigr),\ b_j \to \gamma(\tilde\theta_j)\bigl(\epsilon_j - \tfrac12\bigr)\bigr)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\Bigl(\Bigl(1 - \tfrac12\Bigr) - \Bigl(\epsilon_\mu - \tfrac12\Bigr)\Bigr)
   \quad (\because \mathbb{R}\text{: distributivity applied to each term simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\Bigl(1 - \epsilon_\mu\Bigr)
   \quad (\because \mathbb{R}\text{: }\bigl(1 - \tfrac12\bigr) - \bigl(\epsilon_\mu - \tfrac12\bigr) = 1 - \epsilon_\mu\text{ applied to each term simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}a_\mu
   \quad (\because a_\mu\text{ as set}) \\
&\geq a_{\mu_0}
   \quad \left(\because \blkref{finite_sum_of_nonnegative_reals_is_at_least_each_term}\ (m \to M_{\mathrm{col}},\ k \to \mu_0)\text{; }a_\mu \geq 0\text{ was shown above}\right) \\
&= \gamma(\tilde\theta_{\mu_0})\Bigl(1 - \epsilon_{\mu_0}\Bigr)
   \quad (\because a_\mu\text{ as set}) \\
&= \gamma(\tilde\theta_{\mu_0}) \cdot 1
   \quad (\because \epsilon_{\mu_0} = 0\text{, so }1 - \epsilon_{\mu_0} = 1) \\
&= \gamma(\tilde\theta_{\mu_0})
   \quad (\because 1\text{ is the multiplicative identity of }\mathbb{R}\text{}) \\
&> 0
   \quad (\because \blkref{gamma_theta_tilde_mu_positive})
\end{aligned}`,
      ),
      paragraph(["holds. Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
&\check{g}(1,\dots,1) - \check{g}(\epsilon) > 0
   \quad (\because \text{the chain above}) \\
&\Longrightarrow\ \check{g}(\epsilon) < \check{g}(1,\dots,1)
   \quad (\because \text{moving }\check{g}(\epsilon)\text{ on the left-hand side to the right-hand side}) \\
&\Longrightarrow\ \exp(\check{g}(\epsilon)) < \exp(\check{g}(1,\dots,1))
   \quad \left(\because \blkref{real_exp_strictly_increasing}\ \bigl(x \to \check{g}(\epsilon),\ y \to \check{g}(1,\dots,1)\bigr)\right)
\end{aligned}`,
      ),
      paragraph(["holds. Also"]),
      displayMath(
        String.raw`\begin{aligned}
(2s_2)^{M_{\mathrm{col}}/2}
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
   \quad (\because \blkref{def_indexed_hyperbolic_abbreviations}\text{: }s_2 = \sinh 2K_2) \\
&\in \mathbb{R}_{>0}
   \quad (\because \blkref{def_second_transfer_matrix_prefactor})
\end{aligned}`,
      ),
      paragraph(["holds. Hence"]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_\epsilon
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\bigl(\epsilon_\mu - \tfrac12\bigr)\Bigr)
   \quad (\because \blkref{def_check_Lambda_epsilon}\text{: definition of }\check\Lambda_\epsilon\text{}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\bigl(\epsilon_\mu - \tfrac12\bigr)\Bigr)
   \quad (\because \blkref{def_indexed_hyperbolic_abbreviations}\text{: }s_2 = \sinh 2K_2) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp(\check{g}(\epsilon))
   \quad (\because \blkref{def_check_g}\text{: definition of }\check{g}\text{}) \\
&< (2s_2)^{M_{\mathrm{col}}/2}\exp(\check{g}(1,\dots,1))
   \quad (\because \exp(\check{g}(\epsilon)) < \exp(\check{g}(1,\dots,1))\text{ with both sides multiplied by the positive real number }(2s_2)^{M_{\mathrm{col}}/2}\text{}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\bigl(1 - \tfrac12\bigr)\Bigr)
   \quad (\because \blkref{def_check_g}\text{: definition of }\check{g}\text{ (}\epsilon \to (1,\dots,1)\text{)}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\bigl(1 - \tfrac12\bigr)\Bigr)
   \quad (\because \blkref{def_indexed_hyperbolic_abbreviations}\text{: }s_2 = \sinh 2K_2) \\
&= \check\Lambda_{(1,\dots,1)}
   \quad (\because \blkref{def_check_Lambda_epsilon}\text{: definition of }\check\Lambda_\epsilon\text{ (}\epsilon \to (1,\dots,1)\text{)}) \\
&= \check\Lambda_{\max}
   \quad (\because \blkref{eigenvalues_of_V_plus}\text{ (2)})
\end{aligned}`,
      ),
      paragraph(["holds."]),
      paragraph([
        "(3) Suppose ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " satisfies ",
        math(String.raw`V^{(+)}x = \check\Lambda_{\max}x`),
        ". Take an arbitrary ",
        math(String.raw`\epsilon' \in \{0,1\}^{\check{\mathcal{M}}}`),
        " and **multiply both sides of this eigenvalue equation from the left by ",
        math(String.raw`\check{Q}_{\epsilon'}`),
        "**. Using the form of ",
        ref("eigenvalues_of_V_plus"),
        " (1) with multiplication from the left, ",
        math(String.raw`\check{Q}_{\epsilon'}V^{(+)} = \check\Lambda_{\epsilon'}\check{Q}_{\epsilon'}`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_{\epsilon'}\left(\check{Q}_{\epsilon'}x\right)
&= \left(\check\Lambda_{\epsilon'}\check{Q}_{\epsilon'}\right)x
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ a \to \check\Lambda_{\epsilon'},\ A \to \check{Q}_{\epsilon'},\ B \to x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\check{Q}_{\epsilon'}V^{(+)}\right)x
   \quad \left(\because\ \blkref{eigenvalues_of_V_plus}\ (1)\ \text{:}\ \check{Q}_\epsilon V^{(+)} = \check\Lambda_\epsilon\check{Q}_\epsilon\ (\epsilon \to \epsilon')\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{Q}_{\epsilon'}\left(V^{(+)}x\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to \check{Q}_{\epsilon'},\ B \to V^{(+)},\ C \to x)\right) \\
&= \check{Q}_{\epsilon'}\left(\check\Lambda_{\max}x\right)
   \quad (\because V^{(+)}x = \check\Lambda_{\max}x) \\
&= \check\Lambda_{\max}\left(\check{Q}_{\epsilon'}x\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ a \to \check\Lambda_{\max},\ A \to \check{Q}_{\epsilon'},\ B \to x)\right)
\end{aligned}`,
      ),
      paragraph([
        "holds. The coefficients ",
        math(String.raw`\check\Lambda_{\epsilon'}, \check\Lambda_{\max} \in \mathbb{R}`),
        " in the chain above are multiplied as their images ",
        math(String.raw`(\check\Lambda_{\epsilon'})_{\mathbb{C}} = (\check\Lambda_{\epsilon'}, 0)`),
        " and ",
        math(String.raw`(\check\Lambda_{\max})_{\mathbb{C}} = (\check\Lambda_{\max}, 0)`),
        " under ",
        ref("inclusion_rr_to_cc"),
        " (likewise below). Now suppose ",
        math(String.raw`\epsilon' \neq (1,\dots,1)`),
        ". By (2), ",
        math(String.raw`\check\Lambda_{\epsilon'} < \check\Lambda_{\max}`),
        ", so ",
        math(String.raw`\check\Lambda_{\epsilon'} \neq \check\Lambda_{\max}`),
        ", and ",
        math(String.raw`(\check\Lambda_{\epsilon'}, 0)`),
        " and ",
        math(String.raw`(\check\Lambda_{\max}, 0)`),
        " are distinct by ",
        ref("inclusion_rr_to_cc_is_injective"),
        ". Set ",
        math(String.raw`d := (\check\Lambda_{\epsilon'})_{\mathbb{C}} - (\check\Lambda_{\max})_{\mathbb{C}} \in \mathbb{C}`),
        " (",
        ref("def_complex_difference"),
        "). By the additive group structure in ",
        ref("complex_numbers_form_a_field"),
        ", if ",
        math(String.raw`d = 0`),
        " then ",
        math(String.raw`(\check\Lambda_{\epsilon'})_{\mathbb{C}} = d + (\check\Lambda_{\max})_{\mathbb{C}} = (\check\Lambda_{\max})_{\mathbb{C}}`),
        ", so ",
        math(String.raw`d \neq 0`),
        "; and by ",
        ref("multiplicative_group_of_cc"),
        ", there is ",
        math(String.raw`d^{-1} \in \mathbb{C}`),
        " satisfying ",
        math(String.raw`d^{-1}d = 1_{\mathbb{C}}`),
        ". Here ",
        math(String.raw`O \in \mathrm{Mat}(2^{M_{\mathrm{col}}},1,\mathbb{C})`),
        " is the zero matrix (zero vector) of ",
        ref("def_zero_matrix"),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
d\left(\check{Q}_{\epsilon'}x\right)
&= \left(\check\Lambda_{\epsilon'} - \check\Lambda_{\max}\right)\left(\check{Q}_{\epsilon'}x\right)
   \quad (\because d\text{ as set}) \\
&= \check\Lambda_{\epsilon'}\left(\check{Q}_{\epsilon'}x\right) - \check\Lambda_{\max}\left(\check{Q}_{\epsilon'}x\right)
   \quad \left(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ a \to \check\Lambda_{\epsilon'},\ b \to \check\Lambda_{\max},\ A \to \check{Q}_{\epsilon'}x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check\Lambda_{\max}\left(\check{Q}_{\epsilon'}x\right) - \check\Lambda_{\max}\left(\check{Q}_{\epsilon'}x\right)
   \quad (\because \text{the equality between the two ends of the chain above:}\ \check\Lambda_{\epsilon'}(\check{Q}_{\epsilon'}x) = \check\Lambda_{\max}(\check{Q}_{\epsilon'}x)) \\
&= O
   \quad \left(\because\ \blkref{matrix_difference_zero_iff_equal}\ \text{: the direction}\ \Leftarrow\ (m \to 2^{M_{\mathrm{col}}},\ p \to 1,\ A, B \to \check\Lambda_{\max}(\check{Q}_{\epsilon'}x))\right)
\end{aligned}`,
      ),
      paragraph(["holds. Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_{\epsilon'}x
&= 1_{\mathbb{C}}\left(\check{Q}_{\epsilon'}x\right)
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ A \to \check{Q}_{\epsilon'}x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(d^{-1}d\right)\left(\check{Q}_{\epsilon'}x\right)
   \quad (\because d^{-1}d = 1_{\mathbb{C}}\ \text{from the right-hand side to the left-hand side}) \\
&= d^{-1}\left(d\left(\check{Q}_{\epsilon'}x\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ a \to d^{-1},\ b \to d,\ A \to \check{Q}_{\epsilon'}x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= d^{-1}O
   \quad (\because \text{the chain above:}\ d(\check{Q}_{\epsilon'}x) = O) \\
&= O
   \quad \left(\because\ \blkref{scalar_multiple_of_zero_matrix}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ a \to d^{-1})\right)
\end{aligned}`,
      ),
      paragraph([
        "holds. Since ",
        math(String.raw`\epsilon'`),
        " was an arbitrary element satisfying ",
        math(String.raw`\epsilon' \neq (1,\dots,1)`),
        ", we have ",
        math(String.raw`\check{Q}_\epsilon x = O`),
        " for all ",
        math(String.raw`\epsilon`),
        " satisfying ",
        math(String.raw`\epsilon \neq (1,\dots,1)`),
        ". The column vector ",
        math(String.raw`x`),
        " is treated as a matrix with ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " rows and 1 column, as in ",
        ref("mat_mult"),
        ", and the sum indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " is the one of ",
        ref("def_sum_over_binary_words"),
        " (",
        math(String.raw`m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x &= Ix
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ A \to x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\sum_{\epsilon}\check{Q}_\epsilon\right)x
   \quad (\because \blkref{check_joint_eigenspace_decomposition}\text{ (2), from the right-hand side to the left-hand side}) \\
&= \sum_{\epsilon}\check{Q}_\epsilon x
   \quad \left(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ r \to M_{\mathrm{col}},\ X_\epsilon \to \check{Q}_\epsilon,\ C \to x)\right) \\
&= \check{Q}_{(1,\dots,1)}x
   \quad \left(\because\ \blkref{sum_over_binary_words_with_one_nonzero_term}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}},\ \epsilon' \to (1,\dots,1),\ B_\epsilon \to \check{Q}_\epsilon x)\text{; the premise is, as shown above, }\check{Q}_\epsilon x = O\right)
\end{aligned}`,
      ),
      paragraph([
        "In particular, ",
        math(String.raw`x \in \mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        " (",
        math(String.raw`\mathrm{im}\,Q := \{Qz \mid z \in \mathbb{C}^n\}`),
        " is the definition in ",
        ref("def_matrix_image"),
        "; ",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ Q \to \check{Q}_{(1,\dots,1)}`),
        "). Conversely, let ",
        math(String.raw`y \in \mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        "; then there is ",
        math(String.raw`z \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " satisfying ",
        math(String.raw`y = \check{Q}_{(1,\dots,1)}z`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_{(1,\dots,1)}y
&= \check{Q}_{(1,\dots,1)}\left(\check{Q}_{(1,\dots,1)}z\right)
   \quad (\because y = \check{Q}_{(1,\dots,1)}z) \\
&= \left(\check{Q}_{(1,\dots,1)}\check{Q}_{(1,\dots,1)}\right)z
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A, B \to \check{Q}_{(1,\dots,1)},\ C \to z)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\left(I\check{Q}_{(1,\dots,1)}\right)\check{Q}_{(1,\dots,1)}\right)z
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_{(1,\dots,1)})\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\left(\check{Q}_{(1,\dots,1)}^0\check{Q}_{(1,\dots,1)}\right)\check{Q}_{(1,\dots,1)}\right)z
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I\ (A \to \check{Q}_{(1,\dots,1)})\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\check{Q}_{(1,\dots,1)}^1\check{Q}_{(1,\dots,1)}\right)z
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^m A\ (m \to 0,\ A \to \check{Q}_{(1,\dots,1)})\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{Q}_{(1,\dots,1)}^2 z
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^m A\ (m \to 1,\ A \to \check{Q}_{(1,\dots,1)})\ \text{from the right-hand side to the left-hand side}\right) \\
&= \check{Q}_{(1,\dots,1)}z
   \quad \left(\because\ \blkref{check_joint_eigenspace_decomposition}\ (1)\ \text{:}\ \check{Q}_\epsilon^2 = \check{Q}_\epsilon\ (\epsilon \to (1,\dots,1))\right) \\
&= y
   \quad (\because y = \check{Q}_{(1,\dots,1)}z)
\end{aligned}`,
      ),
      paragraph(["holds. Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}y
&= V^{(+)}\left(\check{Q}_{(1,\dots,1)}y\right)
   \quad (\because \text{the equality above:}\ \check{Q}_{(1,\dots,1)}y = y\ \text{from the right-hand side to the left-hand side}) \\
&= \left(V^{(+)}\check{Q}_{(1,\dots,1)}\right)y
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to V^{(+)},\ B \to \check{Q}_{(1,\dots,1)},\ C \to y)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\check\Lambda_{(1,\dots,1)}\check{Q}_{(1,\dots,1)}\right)y
   \quad \left(\because\ \blkref{eigenvalues_of_V_plus}\ (1)\ \text{:}\ V^{(+)}\check{Q}_\epsilon = \check\Lambda_\epsilon\check{Q}_\epsilon\ (\epsilon \to (1,\dots,1))\right) \\
&= \left(\check\Lambda_{\max}\check{Q}_{(1,\dots,1)}\right)y
   \quad (\because \blkref{eigenvalues_of_V_plus}\text{ (2)}) \\
&= \check\Lambda_{\max}\left(\check{Q}_{(1,\dots,1)}y\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ a \to \check\Lambda_{\max},\ A \to \check{Q}_{(1,\dots,1)},\ B \to y)\right) \\
&= \check\Lambda_{\max}y
   \quad (\because \text{the equality above:}\ \check{Q}_{(1,\dots,1)}y = y)
\end{aligned}`,
      ),
      paragraph([
        "holds. Hence the eigenspace for the eigenvalue ",
        math(String.raw`\check\Lambda_{\max}`),
        " (it contains the zero vector and is closed under addition by ",
        ref("zero_matrix_is_right_zero_of_mat_mult"),
        ", ",
        ref("mat_mult_distributes_over_sum_in_right_factor"),
        ", ",
        ref("scalar_multiple_distributes_over_matrix_sum"),
        ") coincides with ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        ", and by ",
        ref("check_joint_eigenspace_decomposition"),
        " (4) its dimension is ",
        math(String.raw`1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "この主張が docs/tasks/free-energy-roadmap/task-dependency-graph.md の章 C′ の出口である。Λ̌_max = Λ^{(1/2)}_M により remark_remaining_input_even_sector の「残っている入力」が埋まり、sector_decomposition_of_rayleigh_sup の c_+(M) を Λ^{(1/2)}_M と結びつける準備が整う（その接続そのものは次の作業）。",
        "単純性は「最大固有値だけ」の性質である。固有値全体が相異なるわけではない（2026-12-05 に参照用ノート claims_unused_by_chapter_goals_not_adopted.ts へ退避した eigenvalues_of_check_Vprime の statement 末尾）。",
        "(3) の証明は固有方程式の両辺に左から Q̌_{ε'} を掛けるだけで済み、check_joint_eigenspace_decomposition (5) の直和性は使わない（以前は使っていた。docs/tasks/2026-07_lean-ch009-013/004_ch017_冗長な手順と暗黙の前提.md の指摘 2・2' に対応。Lean 側は Ising2D.NecSuf.eq_proj_of_eigen）。使うのは (2) の Σ_ε Q̌_ε = I と eigenvalues_of_V_plus (1) の左から掛ける形、および dim = 1 のための (4) だけである。",
        "数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_06（Λ̌_max = Λ^{(1/2)}_M の相対差 0.0、γ(θ~_μ) の全体最小 5.4e-1 > 0、最大固有値と 2 番目の固有値の相対差の最小 4.17e-1。対照として整数運動量の Λ^{(0)}_M とは一致しない）。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-11-02: (3) の固有方程式に左から Q̌_{ε'} を掛ける鎖の名前だけの根拠「行列の積の結合法則」を mat_mult_associative（q → 1）の参照にし、(1) の行に隠れていた (Λ̌_{ε'}Q̌_{ε'})x = Λ̌_{ε'}(Q̌_{ε'}x) と固有方程式の行に隠れていた Q̌_{ε'}(Λ̌_max x) = Λ̌_max(Q̌_{ε'}x) を scalar_multiple_factors_out_of_left_factor・scalar_multiple_factors_out_of_right_factor（p → 1）の行に分けた（5 行）。主張は変えていない。Lean の Ising2D.checkBigLambda_smul_Qproj_mulVec_of_eigen は同じ 5 行の calc で、Ising2D.eq_Qproj_univ_mulVec_of_eigen はそれを使って人手の順に示す（必要十分版の特殊化は eq_Qproj_univ_mulVec_of_eigen_of_necSuf）。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_26。",
        "2026-11-03: (2) の ǧ(1,…,1) − ǧ(ε) の鎖の名前だけの根拠「ǧ の定義と分配法則」「各項は 0 以上。μ = μ_0 の項だけを残す」を、ǧ の定義の 2 か所同時適用・finite_sum_of_real_differences・ℝ の分配法則・ℝ の計算・a_μ := γ(θ̃_μ)(1 − ε_μ) の置き方・finite_sum_of_nonnegative_reals_is_at_least_each_term の行に分け（a_μ ≥ 0 は鎖の前に置いた）、Λ̌_ε の鎖の「t ↦ exp(t) は狭義単調増加」を real_exp_strictly_increasing の参照として鎖の前へ出し（(2s_2)^{M_col/2} > 0 の s_2 > 0 は indexed_hyperbolic_abbreviations_positive）、両端の行を Λ̌_ε の定義・s_2 の略記・ǧ の定義の 1 行ずつに分け、最後に eigenvalues_of_V_plus (2) の行を置いた。主張は変えていない。Lean の Ising2D.gval_lt_gval_univ と Ising2D.checkBigLambda_lt_checkBigLambda_univ は同じ行の calc である。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_max_eigenvalue_simple_step2_strict_inequality_chains.sage。",
        "2026-11-03: (3) の後半の名前だけの根拠を鎖にした。「0 でない複素数なので割ることができて」を、d := (Λ̌_{ε'})_ℂ − (Λ̌_max)_ℂ の置き方（d ≠ 0 と d^{-1} は (2)・inclusion_rr_to_cc・complex_numbers_form_a_field から鎖の前に置いた）、difference_of_scalar_multiples_of_one_matrix・matrix_difference_zero_iff_equal の 4 行と、scalar_multiple_by_one・d^{-1}d = 1_ℂ・scalar_multiple_is_associative・scalar_multiple_of_zero_matrix の 5 行にした。x = Σ_ε Q̌_ε x から ε ≠ (1,…,1) の項を消す行を、identity_matrix_is_left_unit_of_mat_mult・check_joint_eigenspace_decomposition (2)・sum_over_binary_words_distributes_in_left_factor・sum_over_binary_words_with_one_nonzero_term の 4 行にした。逆向きの「eigenvalues_of_V_plus (1) と eigenvalues_of_check_Vprime の Step 4 と同じ計算で従う」を、Q̌_{(1,…,1)}y = y の 8 行（eigenvalues_of_check_Vprime の Step 4 と同じ行）と V^{(+)}y = Λ̌_max y の 6 行にした。主張は変えていない。Lean の Ising2D.Qproj_mulVec_eq_zero_of_eigen（差と割り算の鎖）・Ising2D.colVec_eq_Qproj_mul_of_zero（項を消す鎖。Ising2D.eq_Qproj_univ_mulVec_of_eigen が数ベクトルへ運ぶ）・Ising2D.VPlus_mulVec_of_mem_range_Qproj_univ（逆向きの鎖）は同じ行の calc である。数値検証: sagemath/check/050_claim_even_sector_eigenvalues/check_max_eigenvalue_simple_step3_eigenspace_chains.sage。",
        "2026-11-03: (1) の散文（Θ^{(1/2)}_{M_col} = {θ~_μ}、M_col 個の値が相異なるので集合の上の和を Σ_{μ=1}^{M_col} へ付け替える、eigenvalues_of_V_plus の表式と比べる）を、eigenvalues_of_V_plus (2)・θ~_μ の定義・def_Theta_delta_M（δ → 1/2）・def_Lambda_delta_M（δ → 1/2）の 4 行の鎖にした。def_Theta_delta_M を集合から添字 μ の族 θ^{(δ)}_{M_col,μ} へ、def_Lambda_delta_M の和を添字の和へ改めたので、元が相異なることの証明と和の付け替えは要らなくなった（主張は不変）。",
        "2026-11-04: 全証明の SageMath 検算として、(2) の散文「左辺を移項して」「real_exp_strictly_increasing より」「s_2 > 0 より 2s_2 > 0 であり、その実数冪として (2s_2)^{M_col/2} > 0」を、移項と real_exp_strictly_increasing を引く 2 行の含意の鎖と、def_indexed_hyperbolic_abbreviations の s_2 = sinh 2K_2・def_second_transfer_matrix_prefactor の (2 sinh 2K_2)^{M_col/2} ∈ ℝ_{>0} を引く 2 行の鎖にした（主張は不変）。数値検証: sagemath/check/max_eigenvalue_of_V_plus_simple/（050 の check_26・check_max_eigenvalue_simple_step1〜3 を移したもの、実際の V^{(+)} と本文の ψ̌ で主張 (1)(2)(3) と鎖を厳密に確かめる check_claim_with_actual_V_plus.sage）。",
      ],
    },
  },
]);
