/-
# 具体的な分配関数 `Z(K_1,K_2)` と具体的な `W` についての挟み撃ち

正本: `structured-latex/content/partition_function_projection_and_jordan_wigner.ts`

* `maxeig_001_definition_transfer_matrix_square_root`（ラベル **`def_transfer_matrix_square_root`**）
  の「`V_1^{1/2}V_1^{1/2} = V_1`」

正本: `structured-latex/content/thermodynamic_limit_row_limit_and_max_eigenvalue.ts`

* `maxeig_003_claim_W_is_positive_definite`（ラベル **`W_is_real_symmetric_positive_definite`**）
  の正定値性（Step 1・Step 2・Step 3 の鎖）と実対称性（Step 3 の転置の鎖と成分の実性）と可逆性（`BB' = I` の鎖と `def_invertible_elements_of_R` (ii) の 2 回の適用）
  （証明の冒頭の `d := 2_ℤ^{M_col}` は行列の大きさで、Lean の添字 `Conf M` の個数に当たる（`ℕ` の等式 `card_conf_nat`、`d ∈ ℤ_{≥1}` は `power_of_two_in_integers_is_at_least_one`）。下の表と注のうち、この主張の Step の当てはめの `→ d` はこの `d`。ほかの主張の行の `d` は、それぞれの主張が冒頭で置いた同じ値の `d`）
* `maxeig_definition_W_real`（ラベル **`def_W_real`**）の `W_ℝ := ϱ(W)`
* `maxeig_claim_W_real_is_symmetric`（ラベル **`W_real_is_symmetric`**）
* `maxeig_claim_W_real_is_positive_definite`（ラベル **`W_real_is_positive_definite`**）
* `maxeig_claim_W_real_is_positive_semidefinite`（ラベル **`W_real_is_positive_semidefinite`**）
* `maxeig_claim_trace_of_W_power_via_W_real`（ラベル **`trace_of_W_power_via_W_real`**）
* `maxeig_009_claim_partition_function_sandwich`（ラベル **`partition_function_sandwich`**）

本ファイルは、章 001 の具体的な分配関数 `Ising2D.partitionFunction` と、`PhysicalSymTransferBridge.lean` の
具体的な `W = V_1^{1/2}V_2V_1^{1/2}`（係数 `ℂ` の `physicalSymTransferC`、実行列の `physicalSymTransferR`）について、
人手 `partition_function_sandwich` の主張そのもの
`c(M_col)^{N_row} ≤ Z(K_1,K_2) ≤ 2^{M_col} c(M_col)^{N_row}` を、
`c(M_col) := rayleighSup (card_conf_is_at_least_one M) physicalSymTransferR` について立てる。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `def_transfer_matrix_square_root`: `V_1^{1/2}V_1^{1/2} = exp(K_1D) = V_1`（`theorem_exp_product`、`½K_1D` は自分自身と可換） | `physicalV1halfC_mul_self` |
| `Z_equals_trace_of_W` の「とくに」: 具体的な `(Z(K_1,K_2))_ℂ = tr(W^{N_row})`（`W = (V_1^{1/2}V_2)V_1^{1/2}`、係数は `ℂ`） | `partition_function_eq_trace_physicalSymTransferC` |
| `trace_of_W_power_via_W_real`: `W^q` の成分の実性と `(W^q)_ℝ = (W_ℝ)^q`（`real_matrix_of_real_entry_matrix_preserves_power`、`n → d`, `A → W`）、4 行の鎖 `tr(W^q) = Σ_k (W^q)_kk = Σ_k (((W^q)_ℝ)_kk)_ℂ = Σ_k (((W_ℝ)^q)_kk)_ℂ = (Σ_k ((W_ℝ)^q)_kk)_ℂ` | `trace_of_W_power_via_W_real` の `calc` の 4 段 |
| `partition_function_sandwich` の準備 `Z(K_1,K_2) = T`（`Z_equals_trace_of_W` の「とくに」、`trace_of_W_power_via_W_real` の `q → N_row`、`inclusion_rr_to_cc_is_injective`） | `partition_function_eq_sum_diag_W_real_pow` |
| Step 1 の準備: `m^+`、`σ^z_{m+1} = σ^z_{m^+}`（Lean の `D` は `nextSite` で書いてあるので定義どおり） | `nextSite`（`rfl`） |
| Step 1 の準備: `σ^z_{m^+}σ^z_m = σ^z_mσ^z_{m^+}`（`distinct_site_pauli_matrices_commute`。`M_col = 1` は同じ行列） | `sigmaZ_nextSite_mul_comm`（`siteOp_mul_comm`） |
| Step 1: `(σ^z_k)^⊤ = σ^z_k` の 5 行 | `sigmaZ_transpose` の `calc` の 5 段 |
| Step 1: `(σ^z_mσ^z_{m+1})^⊤ = σ^z_mσ^z_{m+1}` の 5 行（`transpose_of_matrix_product`） | `sigmaZ_mul_sigmaZ_nextSite_transpose` の `calc` の 5 段（`transpose_mul_tensorPow`） |
| Step 1: `(K_1D)^⊤ = K_1D` の 5 行（`transpose_of_matrix_scalar_multiple`・`transpose_of_finite_sum_of_matrices`） | `K1D_transpose_succ` の `calc` の 5 段（`transpose_smul_tensorPow`・`finite_sum_transpose_tensorPow`）、一般の `M` の `K1D_transpose` |
| Step 1: `σ^z_k` の成分は実（`kronecker_of_real_entry_matrices_has_real_entries`） | `sigmaZ_hasRealEntries` |
| Step 1: `σ^z_mσ^z_{m+1}`・`D`・`K_1D` の成分は実（`product_of_real_entry_matrices_has_real_entries`・`finite_sum_of_real_entry_matrices_has_real_entries`・`real_scalar_multiple_of_real_entry_matrix_has_real_entries`） | `K1D_hasRealEntries_succ`（`matrix_mul_hasRealEntries_tensorPow`・`finite_sum_hasRealEntries`・`real_smul_hasRealEntries_tensorPow`）、一般の `M` の `K1D_hasRealEntries` |
| Step 1 の結論「`K_1D` は実対称」 | `K1D_isRealSymmetric` |
| Step 2: `real_symmetric_matrix_is_hermitian`（`n → d`, `A → K_1D`）で `K_1D` はエルミート | `K1D_isHermitian` |
| Step 2: `real_multiple_of_hermitian_is_hermitian`（`n → d`, `α → ½`, `A → K_1D`）で `½K_1D` はエルミート | `halfK1D_isHermitian`（`physicalV1halfC` の指数 `(K_1/2)_ℂD` を `½(K_1D)` へ書き直すのは `halfK1D_eq_half_smul_K1D`・`physicalV1halfC_eq_matExp_half`） |
| Step 1: `S_2` は実対称（`iH_is_real_symmetric` の結論。実対称性を示すのはその Step 3） | `S2C_isRealSymmetric`（`iH_is_real_symmetric` の結論の Lean `S2_isRealSymmetric`。`M ≥ 1` は `S2_hasRealEntries`・`S2_transpose_by_pauli_form`、`M = 0` は人手の範囲外の補助） |
| Step 2: `real_symmetric_matrix_is_hermitian`（`n → d`, `A → S_2`）で `S_2` はエルミート | `expS2C_posDef` の中の `real_symmetric_isHermitian_tensorPow _ (S2C_isRealSymmetric K2)` |
| Step 2: `exp_hermitian_is_positive_definite`（`n → d`, `S → ½K_1D` と `n → d`, `S → S_2`）で `B := exp(½K_1D)` と `A := exp(S_2)` は正定値 | `physicalV1halfC_posDef`、`expS2C_posDef` |
| Step 2: `exp_of_negative_is_left_inverse`（`n → d`, `A → ½K_1D`）で `B' := exp(-½K_1D)` は `B'B = I` | `physicalV1halfInvC`、`physicalV1halfInvC_mul_physicalV1halfC` |
| Step 3: `B` がエルミートなので `B^* = B` | `physicalV1halfC_conjTranspose` |
| Step 3 の 5 行の鎖 `W = (BV_2)B = (B(cA))B = (c(BA))B = c((BA)B) = c((B^*A)B)`（`c = (2s_2)^{M_col/2}`。3 行目は `scalar_multiple_factors_out_of_right_factor`、4 行目は `scalar_multiple_factors_out_of_left_factor`） | `physicalSymTransferC_eq_smul_congruence` の `calc` の 5 段（係数 `c` は `twoS2Pow`。3・4 段は `TensorPow M` の系 `mul_smul_matrix_tensorPow`・`smul_mul_matrix_tensorPow`） |
| Step 3: `congruence_preserves_positive_definite`（`n → d`, `A → A`, `B → B`, `B' → B'`。Lean は `Mat(2^M, ℂ)` の場合の具体版 `congruence_preserves_positive_definite_tensorPow`。番号で読んだ成分の行列について添字 `Fin n` の具体版を引く）で `B^*(AB)` は正定値、`mat_mult_associative`（`m, n, p, q → d`, `A → B^*`, `B → A`, `C → B`）で `(B^*A)B = B^*(AB)`、`K_2 > 0` で `(2s_2)^{M_col/2} > 0`、`positive_real_multiple_preserves_positive_definite`（`n → d`, `α → (2s_2)^{M_col/2}`, `A → (B^*A)B`）で `W` は正定値 | `physicalSymTransferC_posDef`（`twoS2Pow_pos`） |
| `def_W_real`: `W_ℝ := ϱ(W)`（`def_real_matrix_of_real_entry_matrix`、`B → W`） | `realMatrixOfRealEntries (physicalSymTransferC …) (physicalSymTransferC_hasRealEntries …)`。実成分で組んだ `physicalSymTransferR` に等しい（`physicalSymTransferR_eq_realMatrixOfRealEntries`） |
| `W_real_is_positive_definite`: `ξ_k := (x_k)_ℂ` と `ξ ≠ 0`（`inclusion_rr_to_cc_is_injective`、`a → x_k`, `b → 0`） | `W_real_is_positive_definite` の `hξ` |
| 同じ主張の「`ξ^*Wξ = ρ_ℂ` を満たす `ρ ∈ ℝ_{>0}`」（`W_is_real_symmetric_positive_definite`、`def_hermitian_positive_definite`） | 同じ定理の `(physicalSymTransferC_posDef …).2`（正定値の述語 `IsPositiveDefiniteTensorPow` の第 2 成分） |
| 同じ主張の 10 行の鎖 `ρ_ℂ = ξ^*Wξ = … = (x^⊤W_ℝx)_ℂ` | `conjugate_bilinear_value_of_real_vector_W` の `calc` の 9 段と、10 行目（`def_real_bilinear_value`）の `W_real_is_positive_definite` の `rw [realBilinearValue_apply]` |
| 同じ主張の結び（`inclusion_rr_to_cc_is_injective`、`a → ρ`, `b → x^⊤W_ℝx`） | `W_real_is_positive_definite` |
| 同じ主張を実成分で組んだ `W` で読む（`def_rayleigh_sup` の `c(M_col) > 0` を本文の `W_ℝ` について述べた `rayleighSup_physicalSymTransferR_pos` と、章「M→∞ の極限と閉形式」の偶セクターの橋渡しが使う形） | `physicalSymTransferR_posDef` |
| Step 2: `½K_1D` の成分は実（Step 1 の `K_1D` の成分の実性と `real_scalar_multiple_of_real_entry_matrix_has_real_entries`（主張の行数・列数 `m, n → d`, `c → ½`, `B → K_1D`）） | `halfK1D_hasRealEntries` |
| Step 2: `(½K_1D)^⊤ = ½K_1D` の 3 行（`transpose_of_matrix_scalar_multiple`、Step 1 の `(K_1D)^⊤ = K_1D`、`½K_1D` の略記） | `halfK1D_transpose` の `calc` の 3 段（`transpose_smul_tensorPow`・`K1D_transpose`・`rfl`） |
| Step 2: `½K_1D` は実対称（上の 2 つ） | `halfK1D_isRealSymmetric` |
| Step 2: `exp_of_real_symmetric_is_real_symmetric`（`n → d`, `A → ½K_1D` と `A → S_2`）で `B = exp(½K_1D)` と `A = exp(S_2)` は実対称 | `physicalV1halfC_isRealSymmetric`、`expS2C_isRealSymmetric` |
| Step 3 が使う `B^⊤ = B`（Step 2 の `B` の実対称性の第 2 成分、`def_real_symmetric_complex_matrix`） | `physicalV1halfC_transpose` |
| Step 3: `V_2 = (2s_2)^{M_col/2}A`（`V2_exponential_representation`） | `V2_eq_twoS2Pow_smul_expS2C` |
| Step 3: `V_2^⊤ = V_2` の 4 行（`V_2 = (2s_2)^{M_col/2}A`、`transpose_of_matrix_scalar_multiple`、Step 2 の `A^⊤ = A`、`V_2 = (2s_2)^{M_col/2}A`） | `V2_transpose` の `calc` の 4 段 |
| Step 3: `W^⊤ = W` の 7 行（`def_symmetrized_transfer_matrix`、`transpose_of_matrix_product` を 2 回、Step 2 の `B^⊤ = B` を 2 箇所へ、`V_2^⊤ = V_2`、`mat_mult_associative`、`def_symmetrized_transfer_matrix`） | `physicalSymTransferC_transpose` の `calc` の 7 段 |
| Step 3: `V_2` の成分は実（`real_scalar_multiple_of_real_entry_matrix_has_real_entries`、主張の行数・列数 `m, n → d`, `c → (2s_2)^{M_col/2}`, `B → A`） | `V2_hasRealEntries` |
| Step 3: `BV_2` と `W = (BV_2)B` の成分は実（`product_of_real_entry_matrices_has_real_entries` を 2 回） | `physicalSymTransferC_hasRealEntries` |
| Step 3 の結論「`W` は実対称」（`def_real_symmetric_complex_matrix`） | `physicalSymTransferC_isRealSymmetric` |
| `W_real_is_symmetric`: 4 行の鎖 `((W_ℝ)_kl)_ℂ = W_kl = (W^⊤)_kl = W_lk = ((W_ℝ)_lk)_ℂ` と `inclusion_rr_to_cc_is_injective`（`a → (W_ℝ)_kl`, `b → (W_ℝ)_lk`） | `W_real_entry_symm` の `calc` の 4 段 |
| 同じ主張の結び（`def_real_symmetric_matrix` の意味で対称。Lean の `RealMatrixIsSymmetric`） | `W_real_is_symmetric` |
| 可逆性: `BB' = I` の 3 行の鎖（`B`・`B'` の置き方、`matrix_double_negation`（`m, n → d`, `A → ½K_1D`）、`exp_of_negative_is_left_inverse`（`n → d`, `A → -½K_1D`）） | `physicalV1halfC_mul_physicalV1halfInvC` の `calc` の 3 段 |
| 可逆性: `B ∈ R^×`（`def_invertible_elements_of_R` の `g → B`, `h → B'`。`B'B = I` は Step 2） | `physicalV1halfC_isUnit` |
| 可逆性: `BV_2 ∈ R^×`（`B ∈ R^×`、`V2_invertible`、`def_invertible_elements_of_R` (ii)（`g_1 → B`, `g_2 → V_2`）） | `physicalV1halfC_mul_V2_isUnit`（`V2_invertible` は `isUnit_V2`） |
| 可逆性: `W = (BV_2)B ∈ R^×` の 2 行（`def_symmetrized_transfer_matrix`、`def_invertible_elements_of_R` (ii)（`g_1 → BV_2`, `g_2 → B`）） | `physicalSymTransferC_isUnit` |
| `W_is_real_symmetric_positive_definite` の主張の全体（実対称・正定値・可逆。`W_real_is_positive_definite` が正定値性を取り出す） | `physicalSymTransferC_isRealSymmetric_posDef_isUnit` |
| `trace_power_upper_bound` を本文の `W`（`def_symmetrized_transfer_matrix`）と `W_ℝ`（`def_W_real`）に当てたもの（`W` の実対称性は `W_is_real_symmetric_positive_definite`、`rayleigh_bounds_operator_norm` が要る `W_ℝ` の対称性・正定値性は `W_real_is_symmetric`・`W_real_is_positive_definite`） | `trace_power_upper_bound_physical`（一般の `W` の具体版は `ClaimTracePowerUpperBound.lean` の `trace_power_upper_bound`） |
| `moment_log_convexity` を本文の `W`（`def_symmetrized_transfer_matrix`）と `W_ℝ`（`def_W_real`）に当てたもの（`W` の実対称性は `W_is_real_symmetric_positive_definite`、`W_ℝ` の対称性・正定値性は `W_real_is_symmetric`・`W_real_is_positive_definite`） | `moment_log_convexity_physical`（一般の `W` の具体版は `ClaimMomentLogConvexity.lean` の `moment_log_convexity`） |
| `trace_power_sandwich` を本文の `W`（`def_symmetrized_transfer_matrix`）と `W_ℝ`（`def_W_real`）に当てたもの（下側は【上限への移行】、上側は `trace_power_upper_bound`） | `trace_power_sandwich_physical` |
| `partition_function_sandwich`（準備の `Z(K_1,K_2) = T`（`T := Σ_k ((W_ℝ)^{N_row})_kk`）→ `trace_power_sandwich` の両側の評価を `n = N_row` に適用） | `partition_function_sandwich_physical` |
| 主張の冒頭や証明の冒頭の `d := 2_ℤ^{M_col} ∈ ℤ_{≥1}`（`power_of_two_in_integers_is_at_least_one`） | `card_conf_is_at_least_one`（`DefinitionConfigBasisIso.lean`）。`Mat(d, ℂ)`・`Mat(d, ℝ)` の行列についての述語 `MatrixHasRealEntries`・`MatrixIsRealSymmetric`・`IsPositiveDefiniteTensorPow`・`RealMatrixIsSymmetric` が、定義の前提 `d ≥ 1` としてこの証明を受け取る |

- Step 3 の `scalar_multiple_factors_out_of_right_factor`・`scalar_multiple_factors_out_of_left_factor` は、添字が `Conf M` の行列なので
  `TensorPow M` の系 `mul_smul_matrix_tensorPow`・`smul_mul_matrix_tensorPow`（必要十分版の特殊化。具体版は添字 `Fin n` の
  `mul_smul_matrix`・`smul_mul_matrix`）を引く。`mat_mult_associative` は `Mat(2^M, ℂ)` の場合の具体版 `mat_mult_associative_tensorPow` を引く。`exp_hermitian_is_positive_definite` の Lean（`posDef_exp_of_isHermitian`）は人手の段と一対一でない
  （`ClaimPositiveDefinite.lean` の注意）。`positive_real_multiple_preserves_positive_definite` は、添字が `Conf M` の行列なので
  `Mat(2^M, ℂ)` の場合の具体版 `positive_real_multiple_preserves_positive_definite_tensorPow`（番号で読んだ成分の行列について、人手の 13 行の鎖と
  1 対 1 の添字 `Fin n` の具体版を引く。`ClaimTensorPowPositiveDefiniteCongruenceRealMultipleAndTrace.lean`）を引く。
- Step 1 の `transpose_of_matrix_product`・`transpose_of_matrix_scalar_multiple`・`transpose_of_finite_sum_of_matrices`、Step 2 の `(½K_1D)^⊤` の鎖の `transpose_of_matrix_scalar_multiple` は、添字が `Conf M` の行列なので、
  `Mat(2^M, ℂ)` の場合の具体版 `transpose_mul_tensorPow`・`transpose_smul_tensorPow`・`finite_sum_transpose_tensorPow`
  （`ClaimTensorPowTransposeOfMatrixSumsProductsAndScalarMultiples.lean`。番号で読んだ成分の行列へ添字 `Fin m` の具体版を当てる）を引く。
- 人手の Step 1 は `M_col ≥ 1` で述べる。Lean の鎖は `M = n + 1` で述べ（`K1D_transpose_succ`・`K1D_hasRealEntries_succ`）、
  人手の範囲外の `M = 0` は、添字が空で `D` が零行列であることによる補助の場合分けで一般の `M` の形（`K1D_transpose`・`K1D_hasRealEntries`）へ広げる。
- Step 2 の `exp_of_real_symmetric_is_real_symmetric` と Step 3 の `V_2^⊤ = V_2` の鎖の `transpose_of_matrix_scalar_multiple` は、添字が `Conf M` の行列なので、
  `TensorPow M` で述べた具体版 `exp_of_real_symmetric_is_real_symmetric` と具体版 `transpose_smul_tensorPow` を引く。
- `W_real_is_positive_definite` の鎖と `trace_of_W_power_via_W_real` の鎖の 4 段目の `real_inclusion_preserves_finite_sum` は、
  添字が `𝓘_M`（Lean の `Conf M`。成分の番号 `{1,…,2^M}`）の和なので、本文の `𝓘_M` の上の和の定義で `{1,…,2^M}` の上の和へ開いて
  具体版 `real_inclusion_of_finite_sum` を当てる `real_inclusion_of_finite_sum_over_multi_indices` を引く。各項へ当てる行は `Finset.sum_congr` で項ごとに 1 回ずつ当てる。
- Step 3 の `W^⊤ = W` の鎖の `transpose_of_matrix_product` は、添字が `Conf M` の行列なので `Mat(2^M, ℂ)` の場合の具体版 `transpose_mul_tensorPow` を引き、
  `mat_mult_associative` は `Mat(2^M, ℂ)` の場合の具体版 `mat_mult_associative_tensorPow` を引く。
- 可逆性の段の `matrix_double_negation`・`exp_of_negative_is_left_inverse`・`def_invertible_elements_of_R` (ii) は、添字が `Conf M` の行列なので
  `TensorPow M` の系 `neg_neg_tensorPow`（具体版。`ClaimTensorPowDoubleNegation.lean`）・`matExp_neg_mul_matExp_tensorPow`（具体版。`ClaimTensorPowExpOfNegativeIsLeftInverse.lean`）と、(ii) の `Mat(2^M, ℂ)` の 2 本の 6 行の鎖の具体版
  `invertible_product_right_inverse_tensorPow`・`invertible_product_left_inverse_tensorPow`（`DefinitionTensorPowInvertibleElementsProduct.lean`）を引く。
  本文の「`g` が可逆」と Lean の `IsUnit` の行き来は、一致の補題 `tensorPow_units_correspond_to_invertible_elements` の (4) を通す。

## 仮定について

人手は `N_row ∈ ℤ_{≥1}` を仮定するので `1 ≤ Nrow` を仮定する。`K_2 > 0` は `V2_exponential_representation`
の仮定と、`positive_real_multiple_preserves_positive_definite` に渡す `(2s_2)^{M_col/2} > 0` が使う。
`K_1` の正値性は証明で使わない。人手の `Z(K_1,K_2)` を主張に持つ `partition_function_eq_trace_physicalSymTransferC`・
`partition_function_eq_sum_diag_W_real_pow`・`partition_function_sandwich_physical` だけは、主張を人手どおりにするため
`K_1 > 0` も仮定に取り、`partition_function_via_transfer_matrix` へ渡す。ほかの定理には置かない。

同じ具体的な行列についての主張を具体化しただけなので、必要十分版は置かない
（抽象的な内容は、引いた主張それぞれの必要十分版（`NecSuf/CongruencePreservesPositiveDefinite.lean`・
`NecSuf/StarFixedScalarMultipleOfHermitian.lean`・`NecSuf/HermitianOfStarFixedSymmetricEntries.lean`・
`NecSuf/ExpNegMulExp.lean`・`NecSuf/RayleighMoments.lean`）に尽きている）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimPartitionFunctionViaTransferMatrix
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimFiniteSumsOverMultiIndices
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionSetAndAlgebraNotation
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimV2InZY
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimPositiveDefinite
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimIHPauliForm
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.PhysicalSymTransferBridge
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionSymmetrizedTransferMatrix
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimTracePowerSandwich
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowPositiveDefiniteCongruenceRealMultipleAndTrace
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimRealMultipleOfHermitianIsHermitian
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimTensorPowExpOfNegativeIsLeftInverse
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowTransposeOfMatrixSumsProductsAndScalarMultiples
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimProductOfRealEntryMatricesHasRealEntries
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimExpOfRealSymmetricIsRealSymmetric
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionTensorPowInvertibleElementsProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionVPlus
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionRealMatrixOfRealEntryMatrix
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealMatrixOfRealEntryMatrixPreservesProductAndPower
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTraceOfPositiveDefiniteIsPositive
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.DefinitionRayleighSup
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimOperatorBound
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimTracePowerUpperBound
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimMomentLogConvexity
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative

namespace Ising2D

open Matrix
open scoped ComplexOrder

variable {M : ℕ}

/-! ## `V_1^{1/2}` -/

/-- **人手 `def_transfer_matrix_square_root`: `V_1^{1/2}V_1^{1/2} = exp(K_1D) = V_1`**
（`theorem_exp_product` を自分自身と可換な `½K_1D` に適用し、`first_transfer_matrix_pauli_form` で `V_1` に戻す）。 -/
theorem physicalV1halfC_mul_self (K1 : ℝ) :
    physicalV1halfC M K1 * physicalV1halfC M K1 = V1 M K1 := by
  rw [first_transfer_matrix_pauli_form, physicalV1halfC, V1PauliForm, V1PauliForm, matExp, matExp,
    matrix_exp_product _ _ rfl, ← matrix_add_smul_by_components]                   -- `theorem_exp_product`（`A, B → ½K_1D`。自分自身と可換）
  congr 2
  complex_by_components

/-! ## `Z(K_1,K_2)` を `W` のトレースとして -/

/-- **人手 `Z_equals_trace_of_W` の「とくに」**（具体的な `Z(K_1,K_2)` と `W` について。2 行）:
`N_row ∈ ℤ_{≥1}` について `(Z(K_1,K_2))_ℂ = tr((V_1V_2)^{N_row}) = tr(W^{N_row})`。
`(·)_ℂ` は人手の `inclusion_rr_to_cc` の略記 `r_ℂ` で、Lean の `((· : ℝ) : ℂ)` に当たる。
本体は具体版 `trace_mul_pow_eq_trace_symmetrized_pow` を `B := V_1^{1/2}`（準備 1 の `BB = V_1` は `physicalV1halfC_mul_self`、`W = (BV_2)B` は `physicalSymTransferC` の定義）で引く。
トレースは **`def_trace`** の具体版 `tensorPowTrace` で、その前提 `n_0 := 2_ℤ^{M_col} ∈ ℤ_{≥1}` を `card_conf_is_at_least_one M`
（`power_of_two_in_integers_is_at_least_one`）で満たす。 -/
theorem partition_function_eq_trace_physicalSymTransferC {K1 K2 : ℝ} (hK1 : 0 < K1) (hK2 : 0 < K2)
    {Nrow : ℕ} (hN : 1 ≤ Nrow) :
    ((partitionFunction Nrow M K1 K2 : ℝ) : ℂ)
      = tensorPowTrace (card_conf_is_at_least_one M) (physicalSymTransferC M K1 K2 ^ Nrow) :=
  calc ((partitionFunction Nrow M K1 K2 : ℝ) : ℂ)
      = tensorPowTrace (card_conf_is_at_least_one M) ((V1 M K1 * V2 M K2) ^ Nrow) :=
        partition_function_via_transfer_matrix hK1 hK2 hN        -- `partition_function_via_transfer_matrix`
    _ = tensorPowTrace (card_conf_is_at_least_one M) (physicalSymTransferC M K1 K2 ^ Nrow) :=
        trace_mul_pow_eq_trace_symmetrized_pow (physicalV1halfC_mul_self K1) rfl Nrow hN
                                                                -- 本体を `n := N_row` に適用

/-! ## Step 1: `K_1D` は実対称

人手 Step 1 の準備・`(σ^z_k)^⊤` の 5 行・`(σ^z_mσ^z_{m+1})^⊤` の 5 行・`(K_1D)^⊤` の 5 行・成分の実性の 2 段落と 1 対 1 に対応する。
人手の `m^+`（`m ≤ M_col−1` なら `m+1`、`m = M_col` なら `1`）は Lean の `nextSite m` である。Lean の `D` ははじめから
`∑ σ^z_m σ^z_{nextSite m}` と書いてあるので、準備の `σ^z_{m+1} = σ^z_{m^+}` の段は定義どおりの等式（`rfl`）になる。
人手の `M_col ≥ 1` は Lean では `M = n + 1` と書く。`M = 0`（人手の範囲外）は、添字が空で `D` が零行列なので、補助の場合分けで埋める。 -/

/-- **人手 Step 1 の `(σ^z_k)^⊤ = σ^z_k` の 5 行の鎖**（`k ∈ {1, …, M_col}`。`sigmaX_transpose` と同じ形）。 -/
theorem sigmaZ_transpose {M : ℕ} (k : Fin M) : (sigmaZ k)ᵀ = sigmaZ k := by
  have hform : ∀ A : Matrix (Fin 2) (Fin 2) ℂ,
      Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) k A = fun j => if j = k then A else 1 := by
    intro A
    funext j
    by_cases h : j = k
    · rw [h, Function.update_self, if_pos rfl]
    · rw [Function.update_of_ne h, if_neg h]; rfl
  calc
    (sigmaZ k)ᵀ
        = (siteProd M (Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) k pauliZ))ᵀ := rfl
                                                        -- `def_site_pauli_matrices`（`k → k`, `a → z`）
    _ = siteProd M (fun j => if j = k then pauliZᵀ else (1 : Matrix (Fin 2) (Fin 2) ℂ)ᵀ) := by
      rw [siteProd_transpose, hform]                    -- `kronecker_transpose`（`M → M_col`, `A_k → σ^z`, `A_j → I`（`j ≠ k`））
      congr 1
      funext j
      dsimp only
      by_cases h : j = k
      · rw [if_pos h, if_pos h]
      · rw [if_neg h, if_neg h]
    _ = siteProd M (fun j => if j = k then pauliZᵀ else 1) := by
      rw [identity_matrix_two_transpose]                -- `transpose_of_identity_matrix_of_order_two`（第 `k` 因子以外の因子へ同時に適用）
    _ = siteProd M (fun j => if j = k then pauliZ else 1) := by
      rw [pauliZ_transpose]                             -- `transpose_of_pauli_z`（第 `k` 因子へ）
    _ = sigmaZ k := by
      rw [← hform]; rfl                                 -- `def_site_pauli_matrices`（`k → k`, `a → z`）

/-- **人手 Step 1 の準備の `σ^z_{m^+}σ^z_m = σ^z_mσ^z_{m^+}`**: `m^+ ≠ m` なら `distinct_site_pauli_matrices_commute`
（`j → m^+`, `k → m`, `a, b → z`。Lean は `siteOp_mul_comm`）、`m^+ = m`（`M_col = 1` のときに限る）なら両辺は同じ行列。
Lean の場合分けは「`M_col = 1` のときに限る」を使わない（どちらの枝も閉じる）。 -/
theorem sigmaZ_nextSite_mul_comm {M : ℕ} (m : Fin M) :
    sigmaZ (nextSite m) * sigmaZ m = sigmaZ m * sigmaZ (nextSite m) := by
  by_cases h : nextSite m = m
  · rw [h]                                              -- `m^+ = m`: 両辺は同じ行列 `σ^z_mσ^z_m`
  · exact siteOp_mul_comm h pauliZ pauliZ               -- `distinct_site_pauli_matrices_commute`（`j → m^+`, `k → m`, `a, b → z`）

/-- **人手 Step 1 の `(σ^z_mσ^z_{m+1})^⊤ = σ^z_mσ^z_{m+1}` の 5 行の鎖**（`m ∈ {1, …, M_col}`。周期端 `m = M_col` を含む）。 -/
theorem sigmaZ_mul_sigmaZ_nextSite_transpose {M : ℕ} (m : Fin M) :
    (sigmaZ m * sigmaZ (nextSite m))ᵀ = sigmaZ m * sigmaZ (nextSite m) :=
  calc (sigmaZ m * sigmaZ (nextSite m))ᵀ
      = (sigmaZ m * sigmaZ (nextSite m))ᵀ := rfl                            -- 準備の `σ^z_{m+1} = σ^z_{m^+}`（Lean の `D` は `nextSite` で書いてある）
    _ = (sigmaZ (nextSite m))ᵀ * (sigmaZ m)ᵀ :=
        transpose_mul_tensorPow _ _                                         -- `transpose_of_matrix_product`（`Mat(2^M, ℂ)` の場合の具体版。`m, n, p → d`, `A → σ^z_m`, `B → σ^z_{m^+}`）
    _ = sigmaZ (nextSite m) * sigmaZ m := by
        rw [sigmaZ_transpose, sigmaZ_transpose]                             -- 上で得た `(σ^z_k)^⊤ = σ^z_k` を `k → m^+` と `k → m` へ同時に適用
    _ = sigmaZ m * sigmaZ (nextSite m) :=
        sigmaZ_nextSite_mul_comm m                                          -- 準備の `σ^z_{m^+}σ^z_m = σ^z_mσ^z_{m^+}`
    _ = sigmaZ m * sigmaZ (nextSite m) := rfl                               -- 準備の `σ^z_{m+1} = σ^z_{m^+}`

/-- **人手 Step 1 の `(K_1D)^⊤ = K_1D` の 5 行の鎖**（`M = n + 1`）。 -/
theorem K1D_transpose_succ (K1 : ℝ) (n : ℕ) :
    ((K1 : ℂ) • ∑ m : Fin (n + 1), sigmaZ m * sigmaZ (nextSite m))ᵀ
      = (K1 : ℂ) • ∑ m : Fin (n + 1), sigmaZ m * sigmaZ (nextSite m) :=
  calc ((K1 : ℂ) • ∑ m : Fin (n + 1), sigmaZ m * sigmaZ (nextSite m))ᵀ
      = ((K1 : ℂ) • ∑ m : Fin (n + 1), sigmaZ m * sigmaZ (nextSite m))ᵀ := rfl
                                                                            -- `def_transfer_matrix_square_root` の `D` の定義
    _ = (K1 : ℂ) • (∑ m : Fin (n + 1), sigmaZ m * sigmaZ (nextSite m))ᵀ :=
        transpose_smul_tensorPow _ _                                        -- `transpose_of_matrix_scalar_multiple`（`Mat(2^M, ℂ)` の場合の具体版。`m, n → d`, `c → (K_1)_ℂ`, `A → Σσ^z_ℓσ^z_{ℓ+1}`）
    _ = (K1 : ℂ) • ∑ m : Fin (n + 1), (sigmaZ m * sigmaZ (nextSite m))ᵀ := by
        rw [finite_sum_transpose_tensorPow n]                               -- `transpose_of_finite_sum_of_matrices`（`Mat(2^M, ℂ)` の場合の具体版。主張の行数・列数 `m, n → d`, `r → M_col`, `X_ℓ → σ^z_ℓσ^z_{ℓ+1}`（`1 ≤ ℓ ≤ M_col`））
    _ = (K1 : ℂ) • ∑ m : Fin (n + 1), sigmaZ m * sigmaZ (nextSite m) := by
        rw [Finset.sum_congr rfl fun m _ => sigmaZ_mul_sigmaZ_nextSite_transpose m]
                                                                            -- 上で得た `(σ^z_mσ^z_{m+1})^⊤ = σ^z_mσ^z_{m+1}` を各項へ
    _ = (K1 : ℂ) • ∑ m : Fin (n + 1), sigmaZ m * sigmaZ (nextSite m) := rfl
                                                                            -- `def_transfer_matrix_square_root` の `D` の定義

/-- `K_1D` は転置不変（使う側が引く、一般の `M` の形）。`M = n + 1` は人手の鎖 `K1D_transpose_succ`、
`M = 0`（人手の範囲外）は添字が空で `D` が零行列なので転置しても零行列（補助）。 -/
theorem K1D_transpose (K1 : ℝ) :
    ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m))ᵀ
      = (K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m) := by
  cases M with
  | zero =>
    rw [Finset.univ_eq_empty, Finset.sum_empty]
    rfl
  | succ n => exact K1D_transpose_succ K1 n

/-- **人手 Step 1 の `σ^z_k` の成分の実性**（`k ∈ {1, …, M_col}`、`M = n + 1`。`sigmaX_hasRealEntries` と同じ形）:
`σ^z_k = I⊠⋯⊠σ^z⊠⋯⊠I`（`def_site_pauli_matrices`）の因子 `I`・`σ^z` の成分はすべて実数なので、
`kronecker_of_real_entry_matrices_has_real_entries` より `σ^z_k` の成分はすべて実数。 -/
theorem sigmaZ_hasRealEntries {n : ℕ} (k : Fin (n + 1)) :
    MatrixHasRealEntries (card_conf_is_at_least_one (n + 1)) (card_conf_is_at_least_one (n + 1)) (sigmaZ k) := by
  have hform : sigmaZ k
      = siteProd (n + 1) (Function.update (1 : Fin (n + 1) → Matrix (Fin 2) (Fin 2) ℂ) k pauliZ) := rfl
                                                        -- `def_site_pauli_matrices`（`k → k`, `a → z`）
  rw [hform]
  refine siteProd_hasRealEntries _ (card_conf_is_at_least_one _) fun j => ?_          -- `kronecker_of_real_entry_matrices_has_real_entries`（`M → M_col`, `A_k → σ^z`, `A_j → I`（`j ≠ k`））
  by_cases h : j = k
  · rw [h, Function.update_self]
    exact pauliZ_hasRealEntries                         -- `pauli_z_has_real_entries`
  · rw [Function.update_of_ne h]
    exact identity_matrix_two_hasRealEntries            -- `identity_matrix_of_order_two_has_real_entries`

/-- **人手 Step 1 の `K_1D` の成分の実性の 2 段落**（`M = n + 1`）:
`σ^z_m`・`σ^z_{m^+}` の成分は実数なので `product_of_real_entry_matrices_has_real_entries` より `σ^z_mσ^z_{m^+}`（準備により `σ^z_mσ^z_{m+1}`）の成分は実数、
`finite_sum_of_real_entry_matrices_has_real_entries` より `D` の成分は実数、
`real_scalar_multiple_of_real_entry_matrix_has_real_entries` より `K_1D = (K_1)_ℂD` の成分は実数。 -/
theorem K1D_hasRealEntries_succ (K1 : ℝ) (n : ℕ) :
    MatrixHasRealEntries (card_conf_is_at_least_one (n + 1)) (card_conf_is_at_least_one (n + 1))
      ((K1 : ℂ) • ∑ m : Fin (n + 1), sigmaZ m * sigmaZ (nextSite m)) := by
  have hterm : ∀ m : Fin (n + 1), MatrixHasRealEntries (card_conf_is_at_least_one (n + 1))
      (card_conf_is_at_least_one (n + 1)) (sigmaZ m * sigmaZ (nextSite m)) := fun m =>
    matrix_mul_hasRealEntries_tensorPow _ _ (sigmaZ_hasRealEntries m) (sigmaZ_hasRealEntries (nextSite m))
                                                        -- `product_of_real_entry_matrices_has_real_entries`（`m, n, p → d`, `A → σ^z_m`, `B → σ^z_{m^+}`）。準備の `σ^z_{m+1} = σ^z_{m^+}` は定義どおり
  have hD := finite_sum_hasRealEntries n (fun m : Fin (n + 1) => sigmaZ m * sigmaZ (nextSite m)) hterm
                                                        -- `finite_sum_of_real_entry_matrices_has_real_entries`（`m, n → d`, `r → M_col`, `X_ℓ → σ^z_ℓσ^z_{ℓ+1}`）
  exact real_smul_hasRealEntries_tensorPow K1 _ hD      -- `real_scalar_multiple_of_real_entry_matrix_has_real_entries`（主張の行数・列数 `m, n → d`, `c → K_1`, `B → D`）

/-- `K_1D` の成分は実（使う側が引く、一般の `M` の形）。`M = n + 1` は人手の 2 段落 `K1D_hasRealEntries_succ`、
`M = 0`（人手の範囲外）は `D` が零行列なので成分は `0 = (0)_ℂ`（補助）。 -/
theorem K1D_hasRealEntries (K1 : ℝ) :
    MatrixHasRealEntries (card_conf_is_at_least_one M) (card_conf_is_at_least_one M)
      ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)) := by
  cases M with
  | zero =>
    have hzero : MatrixHasRealEntries (card_conf_is_at_least_one 0)
        (card_conf_is_at_least_one 0) (0 : TensorPow 0) := by
      intro I J
      exact ⟨0, by rw [tensorPow_zero_apply, Complex.ofReal_zero]⟩
    simpa only [Finset.univ_eq_empty, Finset.sum_empty] using
      (real_smul_hasRealEntries_tensorPow K1 (0 : TensorPow 0) hzero)
  | succ n => exact K1D_hasRealEntries_succ K1 n

/-- 人手 Step 1 の結論: `K_1D` は実対称（`def_real_symmetric_complex_matrix`）。 -/
theorem K1D_isRealSymmetric (K1 : ℝ) :
    MatrixIsRealSymmetric (card_conf_is_at_least_one M) ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)) :=
  ⟨K1D_hasRealEntries K1, K1D_transpose K1⟩

/-- 人手 Step 2: `K_1D` はエルミート（`real_symmetric_matrix_is_hermitian`、`n → d`, `A → K_1D`）。 -/
theorem K1D_isHermitian (K1 : ℝ) :
    ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)).IsHermitian :=
  real_symmetric_isHermitian_tensorPow _ (K1D_isRealSymmetric K1)

/-- 人手 Step 2: `½K_1D` はエルミート（`real_multiple_of_hermitian_is_hermitian`、`n → d`, `α → ½`, `A → K_1D`）。 -/
theorem halfK1D_isHermitian (K1 : ℝ) :
    (((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m))).IsHermitian :=
  real_multiple_isHermitian_tensorPow (1 / 2) (K1D_isHermitian K1)

/-- `physicalV1halfC` の指数 `(K_1/2)_ℂ D` は人手の `½K_1D`（`½` 倍した `K_1D`）である（スカラー倍の結合）。 -/
theorem halfK1D_eq_half_smul_K1D (K1 : ℝ) :
    ((K1 / 2 : ℝ) : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)
      = ((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)) := by
  rw [scalar_multiple_is_associative_tensorPow]
  congr 1
  calc
    ((K1 / 2 : ℝ) : ℂ) = (((1 / 2 : ℝ) * K1 : ℝ) : ℂ) := by congr 1; ring
    _ = ((1 / 2 : ℝ) : ℂ) * (K1 : ℂ) := (real_inclusion_mul (1 / 2) K1).symm

/-- 人手 `def_transfer_matrix_square_root` の `B = V_1^{1/2} = exp(½K_1D)` を、`½K_1D` の形で書いたもの。 -/
theorem physicalV1halfC_eq_matExp_half (K1 : ℝ) :
    physicalV1halfC M K1
      = matExp (((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m))) :=
  calc physicalV1halfC M K1
      = matExp (((K1 / 2 : ℝ) : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)) := rfl
                                                                                 -- `def_transfer_matrix_square_root` の `B := exp(½K_1D)`
    _ = matExp (((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m))) := by
        rw [halfK1D_eq_half_smul_K1D]                                           -- 指数の `(K_1/2)D = ½(K_1D)`

/-- 人手 Step 2: `½K_1D` の成分はすべて実数（Step 1 の `K_1D` の成分の実性と
`real_scalar_multiple_of_real_entry_matrix_has_real_entries`（主張の行数・列数 `m, n → d`, `c → ½`, `B → K_1D`））。 -/
theorem halfK1D_hasRealEntries (K1 : ℝ) :
    MatrixHasRealEntries (card_conf_is_at_least_one M) (card_conf_is_at_least_one M)
      (((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m))) :=
  real_smul_hasRealEntries_tensorPow (1 / 2) _ (K1D_hasRealEntries K1)

/-- **人手 Step 2 の `(½K_1D)^⊤ = ½K_1D` の 3 行の鎖**。 -/
theorem halfK1D_transpose (K1 : ℝ) :
    (((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)))ᵀ
      = ((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)) :=
  calc (((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)))ᵀ
      = ((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m))ᵀ :=
        transpose_smul_tensorPow _ _                    -- `transpose_of_matrix_scalar_multiple`（`Mat(2^M, ℂ)` の場合の具体版。主張の行数・列数 `m, n → d`, `c → (½)_ℂ`, `A → K_1D`）
    _ = ((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)) := by
        rw [K1D_transpose]                              -- Step 1 の `(K_1D)^⊤ = K_1D`
    _ = ((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)) := rfl   -- `½K_1D` の略記

/-- 人手 Step 2: `½K_1D` は実対称（成分の実性と転置の 3 行の鎖、`def_real_symmetric_complex_matrix`）。 -/
theorem halfK1D_isRealSymmetric (K1 : ℝ) :
    MatrixIsRealSymmetric (card_conf_is_at_least_one M)
      (((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m))) :=
  ⟨halfK1D_hasRealEntries K1, halfK1D_transpose K1⟩

/-- 人手 Step 2: `B = exp(½K_1D)` は実対称（`exp_of_real_symmetric_is_real_symmetric`、`n → d`, `A → ½K_1D`）。 -/
theorem physicalV1halfC_isRealSymmetric (K1 : ℝ) :
    MatrixIsRealSymmetric (card_conf_is_at_least_one M) (physicalV1halfC M K1) := by
  rw [physicalV1halfC_eq_matExp_half]
  exact exp_of_real_symmetric_is_real_symmetric _ (halfK1D_isRealSymmetric K1)

/-- 人手 Step 3 が使う `B^⊤ = B`（Step 2 の `B` の実対称性の第 2 成分、`def_real_symmetric_complex_matrix`）。 -/
theorem physicalV1halfC_transpose (K1 : ℝ) : (physicalV1halfC M K1)ᵀ = physicalV1halfC M K1 :=
  (physicalV1halfC_isRealSymmetric K1).2

/-! ## Step 1・Step 2: `B = exp(½K_1D)` と `A = exp(S_2)` は正定値、`B' = exp(-½K_1D)` は `B'B = I` -/

/-- 人手 Step 2: `B = exp(½K_1D)` は正定値（`exp_hermitian_is_positive_definite`、`n → d`, `S → ½K_1D`）。 -/
theorem physicalV1halfC_posDef (K1 : ℝ) :
    IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (physicalV1halfC M K1) := by
  rw [physicalV1halfC_eq_matExp_half]
  exact posDef_exp_of_isHermitian (card_conf_is_at_least_one M) (halfK1D_isHermitian K1)

/-- 人手 Step 3 の `B^* = B`（Step 2 の「`B` は正定値（とくにエルミート）」から）。 -/
theorem physicalV1halfC_conjTranspose (K1 : ℝ) : (physicalV1halfC M K1)ᴴ = physicalV1halfC M K1 :=
  (physicalV1halfC_posDef K1).1

/-- 人手 Step 2 の `B' := exp(-½K_1D)`。 -/
noncomputable def physicalV1halfInvC (M : ℕ) (K1 : ℝ) : TensorPow M :=
  matExp (-(((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m))))

/-- 人手 Step 2: `B'B = I`（`exp_of_negative_is_left_inverse`、`n → d`, `A → ½K_1D`）。 -/
theorem physicalV1halfInvC_mul_physicalV1halfC (K1 : ℝ) :
    physicalV1halfInvC M K1 * physicalV1halfC M K1 = 1 := by
  rw [physicalV1halfInvC, physicalV1halfC_eq_matExp_half]
  exact matExp_neg_mul_matExp_tensorPow _

/-- 人手 Step 1 の「`S_2` も実対称」（`iH_is_real_symmetric` の結論を引く。実対称性を示すのはその Step 3 である）。
`iH_is_real_symmetric` の結論の Lean `S2_isRealSymmetric_and_isHermitian` の実対称の成分（`ClaimIHPauliForm.lean`。`M = r + 1` は Step 3 の成分の実性と転置の鎖、
`M = 0` は人手の範囲外の補助）を `K_2^* = Kstar K_2` で引く。 -/
theorem S2C_isRealSymmetric (K2 : ℝ) :
    MatrixIsRealSymmetric (card_conf_is_at_least_one M) ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M) :=
  (S2_isRealSymmetric_and_isHermitian (Kstar K2)).1                               -- `iH_is_real_symmetric` の結論（`K_2^* → K_2^*`）

/-- 人手 Step 2 の `A := exp(S_2)`（`S_2 = iK_2^*H_2`）。 -/
noncomputable def expS2C (M : ℕ) (K2 : ℝ) : TensorPow M :=
  matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M)

/-- 人手 Step 2: `A = exp(S_2)` は正定値（Step 1 の `S_2` の実対称性と `real_symmetric_matrix_is_hermitian`（`n → d`, `A → S_2`）で
`S_2` はエルミート、`exp_hermitian_is_positive_definite`（`n → d`, `S → S_2`））。 -/
theorem expS2C_posDef (K2 : ℝ) : IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (expS2C M K2) :=
  posDef_exp_of_isHermitian (card_conf_is_at_least_one M) (real_symmetric_isHermitian_tensorPow _ (S2C_isRealSymmetric K2))

/-- 人手 Step 3 の係数 `(2s_2)^{M_col/2}`（`s_2 = sinh 2K_2`）。 -/
noncomputable def twoS2Pow (M : ℕ) (K2 : ℝ) : ℝ := (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2)

/-- 人手 Step 3: `K_2 > 0` なら `(2s_2)^{M_col/2} > 0`。 -/
theorem twoS2Pow_pos {K2 : ℝ} (hK2 : 0 < K2) : 0 < twoS2Pow M K2 :=
  Real.rpow_pos_of_pos (by linarith [sinh_two_mul_pos hK2]) _

/-! ## Step 2: `A = exp(S_2)` は実対称、Step 3 が使う `V_2^⊤ = V_2` -/

/-- 人手 Step 2: `A = exp(S_2)` は実対称（`exp_of_real_symmetric_is_real_symmetric`、`n → d`, `A → S_2`）。 -/
theorem expS2C_isRealSymmetric (K2 : ℝ) : MatrixIsRealSymmetric (card_conf_is_at_least_one M) (expS2C M K2) :=
  exp_of_real_symmetric_is_real_symmetric _ (S2C_isRealSymmetric K2)

/-- 人手 Step 3 の `V_2 = (2s_2)^{M_col/2}A`（`V2_exponential_representation`。`A = exp(S_2)`、係数は `((2s_2)^{M_col/2})_ℂ`）。 -/
theorem V2_eq_twoS2Pow_smul_expS2C {K2 : ℝ} (hK2 : 0 < K2) :
    V2 M K2 = ((twoS2Pow M K2 : ℝ) : ℂ) • expS2C M K2 := by
  rw [V2_exponential_representation hK2]; rfl

/-- **人手 Step 3 の `V_2^⊤ = V_2` の 4 行の鎖**（`V_2 = (2s_2)^{M_col/2}A`（`V2_exponential_representation`）、
`transpose_of_matrix_scalar_multiple`、Step 2 の `A^⊤ = A`、`V_2 = (2s_2)^{M_col/2}A`）。 -/
theorem V2_transpose {K2 : ℝ} (hK2 : 0 < K2) : (V2 M K2)ᵀ = V2 M K2 :=
  calc (V2 M K2)ᵀ
      = (((twoS2Pow M K2 : ℝ) : ℂ) • expS2C M K2)ᵀ := by
        rw [V2_eq_twoS2Pow_smul_expS2C hK2]                                     -- `V_2 = (2s_2)^{M_col/2}A`
    _ = ((twoS2Pow M K2 : ℝ) : ℂ) • (expS2C M K2)ᵀ :=
        transpose_smul_tensorPow _ _                                            -- `transpose_of_matrix_scalar_multiple`（`Mat(2^M, ℂ)` の場合の具体版。主張の行数・列数 `m, n → d`, `c → ((2s_2)^{M_col/2})_ℂ`, `A → A`）
    _ = ((twoS2Pow M K2 : ℝ) : ℂ) • expS2C M K2 := by
        rw [(expS2C_isRealSymmetric K2).2]                                      -- Step 2 の `A^⊤ = A`（`def_real_symmetric_complex_matrix` の第 2 成分）
    _ = V2 M K2 := (V2_eq_twoS2Pow_smul_expS2C hK2).symm                        -- `V_2 = (2s_2)^{M_col/2}A`

/-! ## Step 3: 具体的な `W` は実対称 -/

/-- **人手 `W_is_real_symmetric_positive_definite` Step 3 の `W^⊤ = W` の 7 行の鎖**:
`W^⊤ = ((BV_2)B)^⊤ = B^⊤(BV_2)^⊤ = B^⊤(V_2^⊤B^⊤) = B(V_2^⊤B) = B(V_2B) = (BV_2)B = W`。 -/
theorem physicalSymTransferC_transpose (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    (physicalSymTransferC M K1 K2)ᵀ = physicalSymTransferC M K1 K2 :=
  calc (physicalSymTransferC M K1 K2)ᵀ
      = ((physicalV1halfC M K1 * V2 M K2) * physicalV1halfC M K1)ᵀ := rfl        -- `def_symmetrized_transfer_matrix`、`B = V_1^{1/2}`
    _ = (physicalV1halfC M K1)ᵀ * (physicalV1halfC M K1 * V2 M K2)ᵀ :=
        transpose_mul_tensorPow _ _                                             -- `transpose_of_matrix_product`（`m, n, p → d`, `A → BV_2`, `B → B`）
    _ = (physicalV1halfC M K1)ᵀ * ((V2 M K2)ᵀ * (physicalV1halfC M K1)ᵀ) := by
        rw [transpose_mul_tensorPow]                                            -- `transpose_of_matrix_product`（`m, n, p → d`, `A → B`, `B → V_2`）
    _ = physicalV1halfC M K1 * ((V2 M K2)ᵀ * physicalV1halfC M K1) := by
        rw [physicalV1halfC_transpose]                                          -- Step 2 の `B^⊤ = B` を 2 箇所へ同時に
    _ = physicalV1halfC M K1 * (V2 M K2 * physicalV1halfC M K1) := by
        rw [V2_transpose hK2]                                                   -- 上で得た `V_2^⊤ = V_2`
    _ = (physicalV1halfC M K1 * V2 M K2) * physicalV1halfC M K1 :=
        (mat_mult_associative_tensorPow _ _ _).symm                             -- `mat_mult_associative`（`m, n, p, q → d`, `A → B`, `B → V_2`, `C → B`）
    _ = physicalSymTransferC M K1 K2 := rfl                                     -- `def_symmetrized_transfer_matrix`

/-- 人手 Step 3: `V_2 = (2s_2)^{M_col/2}A` の成分は実（Step 2 の `A` の成分の実性と
`real_scalar_multiple_of_real_entry_matrix_has_real_entries`（主張の行数・列数 `m, n → d`, `c → (2s_2)^{M_col/2}`, `B → A`））。 -/
theorem V2_hasRealEntries {K2 : ℝ} (hK2 : 0 < K2) :
    MatrixHasRealEntries (card_conf_is_at_least_one M) (card_conf_is_at_least_one M) (V2 M K2) := by
  rw [V2_eq_twoS2Pow_smul_expS2C hK2]
  exact real_smul_hasRealEntries_tensorPow _ _ (expS2C_isRealSymmetric K2).1

/-- 人手 Step 3: `W = (BV_2)B` の成分は実（`product_of_real_entry_matrices_has_real_entries` を `m, n, p → d, A → B, B → V_2` と
`m, n, p → d, A → BV_2, B → B` で 2 回）。 -/
theorem physicalSymTransferC_hasRealEntries (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    MatrixHasRealEntries (card_conf_is_at_least_one M) (card_conf_is_at_least_one M) (physicalSymTransferC M K1 K2) :=
  matrix_mul_hasRealEntries_tensorPow _ _
    (matrix_mul_hasRealEntries_tensorPow _ _ (physicalV1halfC_isRealSymmetric K1).1 (V2_hasRealEntries hK2))
    (physicalV1halfC_isRealSymmetric K1).1

/-- **人手 `W_is_real_symmetric_positive_definite` Step 3 の結論「`W` は実対称」**（`def_real_symmetric_complex_matrix`）。 -/
theorem physicalSymTransferC_isRealSymmetric (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    MatrixIsRealSymmetric (card_conf_is_at_least_one M) (physicalSymTransferC M K1 K2) :=
  ⟨physicalSymTransferC_hasRealEntries K1 hK2, physicalSymTransferC_transpose K1 hK2⟩

/-- **人手 `def_W_real` の `W_ℝ := ϱ(W)`（`def_real_matrix_of_real_entry_matrix`、`B → W`）を具体的な `W` について**:
成分がすべて実数の `W = physicalSymTransferC`（`physicalSymTransferC_hasRealEntries`）を `ϱ` で実数の行列へ移すと、
実成分で組んだ `physicalSymTransferR` になる（各成分で `W_pq = (physicalSymTransferR_pq)_ℂ`（`physicalSymTransferC_eq_map`）に
`realMatrixOfRealEntries_apply_eq` を当てる）。 -/
theorem physicalSymTransferR_eq_realMatrixOfRealEntries (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    physicalSymTransferR M K1 K2
      = realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
          (physicalSymTransferC_hasRealEntries K1 hK2) := by
  ext p q
  symm
  apply realMatrixOfRealEntries_apply_eq
  rw [physicalSymTransferC_eq_map, Matrix.map_apply, Complex.ofRealHom_eq_coe]

/-- 人手 `def_W_real` の `((W_ℝ)_kl)_ℂ = W_kl`（`def_real_matrix_of_real_entry_matrix` の `((B_ℝ)_pq)_ℂ = B_pq`、`B → W`）を、
実成分で組んだ `physicalSymTransferR` で読んだもの（`physicalSymTransferR_eq_realMatrixOfRealEntries`）。 -/
theorem ofReal_physicalSymTransferR_apply (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) (k l : Conf M) :
    ((physicalSymTransferR M K1 K2 k l : ℝ) : ℂ) = physicalSymTransferC M K1 K2 k l := by
  rw [physicalSymTransferR_eq_realMatrixOfRealEntries K1 hK2]
  exact ofReal_realMatrixOfRealEntries_apply _ _ k l

/-- **人手 `W_real_is_symmetric` の 4 行の鎖と単射性**:
`((W_ℝ)_kl)_ℂ = W_kl = (W^⊤)_kl = W_lk = ((W_ℝ)_lk)_ℂ` に `inclusion_rr_to_cc_is_injective`（`a → (W_ℝ)_kl`, `b → (W_ℝ)_lk`）を当てる。 -/
theorem W_real_entry_symm (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) (k l : Conf M) :
    physicalSymTransferR M K1 K2 k l = physicalSymTransferR M K1 K2 l k :=
  inclusion_rr_to_cc_is_injective <|
    calc ((physicalSymTransferR M K1 K2 k l : ℝ) : ℂ)
        = physicalSymTransferC M K1 K2 k l :=
          ofReal_physicalSymTransferR_apply K1 hK2 k l                           -- `def_W_real`
      _ = (physicalSymTransferC M K1 K2)ᵀ k l := by
          rw [physicalSymTransferC_transpose K1 hK2]                             -- `W^⊤ = W`（`W_is_real_symmetric_positive_definite`）
      _ = physicalSymTransferC M K1 K2 l k := Matrix.transpose_apply _ _ _       -- `def_matrix_transpose`
      _ = ((physicalSymTransferR M K1 K2 l k : ℝ) : ℂ) :=
          (ofReal_physicalSymTransferR_apply K1 hK2 l k).symm                    -- `def_W_real`

/-- **人手 `W_real_is_symmetric`**: `W_ℝ` は対称（`def_real_symmetric_matrix`。Lean の `RealMatrixIsSymmetric` で、
行列の大きさ `d = 2_ℤ^{M_col} ∈ ℤ_{≥1}` は `card_conf_is_at_least_one`）。`k, l` は任意なので、上の鎖を各 `k, l` に当てる。 -/
theorem W_real_is_symmetric (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    RealMatrixIsSymmetric (card_conf_is_at_least_one M) (physicalSymTransferR M K1 K2) :=
  ⟨W_real_entry_symm K1 hK2⟩

/-! ## Step 3: 具体的な `W` は正定値 -/

/-- **人手 `W_is_real_symmetric_positive_definite` Step 3 の 5 行の鎖**（`c := (2s_2)^{M_col/2}` を `ℂ` の元として）:
`W = (BV_2)B = (B(cA))B = (c(BA))B = c((BA)B) = c((B^*A)B)`。 -/
theorem physicalSymTransferC_eq_smul_congruence (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    physicalSymTransferC M K1 K2
      = ((twoS2Pow M K2 : ℝ) : ℂ)
          • ((physicalV1halfC M K1)ᴴ * expS2C M K2 * physicalV1halfC M K1) :=
  calc physicalSymTransferC M K1 K2
      = (physicalV1halfC M K1 * V2 M K2) * physicalV1halfC M K1 := rfl          -- `def_symmetrized_transfer_matrix`、`B = V_1^{1/2}`
    _ = (physicalV1halfC M K1 * (((twoS2Pow M K2 : ℝ) : ℂ) • expS2C M K2)) * physicalV1halfC M K1 := by
        rw [V2_eq_twoS2Pow_smul_expS2C hK2]                                     -- Step 3 の冒頭の `V_2 = (2s_2)^{M_col/2}A`（`V2_exponential_representation`）
    _ = (((twoS2Pow M K2 : ℝ) : ℂ) • (physicalV1halfC M K1 * expS2C M K2)) * physicalV1halfC M K1 := by
        rw [mul_smul_matrix_tensorPow]                                           -- `scalar_multiple_factors_out_of_right_factor`（`m, n, p → d`, `a → c`, `A → B`, `B → A`）
    _ = ((twoS2Pow M K2 : ℝ) : ℂ) • ((physicalV1halfC M K1 * expS2C M K2) * physicalV1halfC M K1) :=
        smul_mul_matrix_tensorPow _ _ _                                          -- `scalar_multiple_factors_out_of_left_factor`（`m, n, p → d`, `a → c`, `A → BA`, `B → B`）
    _ = ((twoS2Pow M K2 : ℝ) : ℂ)
          • ((physicalV1halfC M K1)ᴴ * expS2C M K2 * physicalV1halfC M K1) := by
        rw [physicalV1halfC_conjTranspose]                                       -- `B^* = B`

/-- **人手 `W_is_real_symmetric_positive_definite` の「`W` は正定値」を具体的な `W` について**:
`congruence_preserves_positive_definite`（`n → d`, `A → A = exp(S_2)`, `B → B = V_1^{1/2}`, `B' → B' = exp(-½K_1D)`）で `B^*(AB)` は正定値、
`mat_mult_associative`（`m, n, p, q → d`, `A → B^*`, `B → A`, `C → B`）で `(B^*A)B = B^*(AB)`、`positive_real_multiple_preserves_positive_definite`（`n → d`, `α → (2s_2)^{M_col/2}`, `A → (B^*A)B`）で `W` は正定値。 -/
theorem physicalSymTransferC_posDef (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (physicalSymTransferC M K1 K2) := by
  have hcong : IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M)
      ((physicalV1halfC M K1)ᴴ * (expS2C M K2 * physicalV1halfC M K1)) :=
    congruence_preserves_positive_definite_tensorPow (expS2C_posDef K2)
      (physicalV1halfInvC_mul_physicalV1halfC K1)                               -- `congruence_preserves_positive_definite`
  have hassoc : (physicalV1halfC M K1)ᴴ * expS2C M K2 * physicalV1halfC M K1
      = (physicalV1halfC M K1)ᴴ * (expS2C M K2 * physicalV1halfC M K1) :=
    mat_mult_associative_tensorPow _ _ _                                         -- `mat_mult_associative`（`m, n, p, q → d`, `A → B^*`, `B → A`, `C → B`）
  rw [physicalSymTransferC_eq_smul_congruence K1 hK2, hassoc]
  exact positive_real_multiple_preserves_positive_definite_tensorPow hcong (twoS2Pow_pos hK2) -- `positive_real_multiple_preserves_positive_definite`

/-! ## 可逆性: `B ∈ R^×`、`BV_2 ∈ R^×`、`W ∈ R^×`

人手の可逆性の段と 1 対 1 に対応する。`R = Mat(d,ℂ)`（`def_invertible_elements_of_R`、`M → M_col`）は Lean の `TensorPow M`、
「`g ∈ R^×`」は単元 `⟨g, h, gh = I, hg = I⟩` を値 `g` に持つこと（`IsUnit g`）である。 -/

/-- **人手の可逆性の段の `BB' = I` の 3 行の鎖**:
`BB' = exp(½K_1D)exp(-½K_1D) = exp(-(-½K_1D))exp(-½K_1D) = I`。 -/
theorem physicalV1halfC_mul_physicalV1halfInvC (K1 : ℝ) :
    physicalV1halfC M K1 * physicalV1halfInvC M K1 = 1 :=
  calc physicalV1halfC M K1 * physicalV1halfInvC M K1
      = matExp (((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)))
          * matExp (-(((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)))) := by
        rw [physicalV1halfC_eq_matExp_half, physicalV1halfInvC]                  -- `B`, `B'` の置き方
    _ = matExp (-(-(((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)))))
          * matExp (-(((1 / 2 : ℝ) : ℂ) • ((K1 : ℂ) • ∑ m : Fin M, sigmaZ m * sigmaZ (nextSite m)))) := by
        rw [neg_neg_tensorPow]                                                   -- `matrix_double_negation`（`m, n → d`, `A → ½K_1D`）
    _ = 1 := matExp_neg_mul_matExp_tensorPow _                                   -- `exp_of_negative_is_left_inverse`（`n → d`, `A → -½K_1D`）

/-- **人手の可逆性の段の `B ∈ R^×`**（`def_invertible_elements_of_R` の `g → B`, `h → B'`。
`BB' = I` は上の 3 行の鎖、`B'B = I` は Step 2）。 -/
theorem physicalV1halfC_isUnit (K1 : ℝ) : IsUnit (physicalV1halfC M K1) :=
  (tensorPow_units_correspond_to_invertible_elements.2.2.2 _).2               -- `def_invertible_elements_of_R` の可逆の定義
    ⟨physicalV1halfInvC M K1,                                                    -- `g → B`, `h → B'`
      physicalV1halfC_mul_physicalV1halfInvC K1, physicalV1halfInvC_mul_physicalV1halfC K1⟩

/-- **人手の可逆性の段の `BV_2 ∈ R^×`**（`B ∈ R^×`、`V2_invertible`（Lean の `isUnit_V2`）、
`def_invertible_elements_of_R` (ii)（`g_1 → B`, `g_2 → V_2`））。 -/
theorem physicalV1halfC_mul_V2_isUnit (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    IsUnit (M := TensorPow M) (physicalV1halfC M K1 * V2 M K2) := by
  -- `def_invertible_elements_of_R` (ii)（`g_1 → B`, `g_2 → V_2`）: `h_1 = B^{-1}`, `h_2 = V_2^{-1}`, `h := h_2h_1`
  obtain ⟨h1, hg1, hh1⟩ := (tensorPow_units_correspond_to_invertible_elements.2.2.2 _).1 (physicalV1halfC_isUnit K1)
  obtain ⟨h2, hg2, hh2⟩ := (tensorPow_units_correspond_to_invertible_elements.2.2.2 _).1 (isUnit_V2 hK2)
  exact (tensorPow_units_correspond_to_invertible_elements.2.2.2 _).2
    ⟨h2 * h1, invertible_product_right_inverse_tensorPow hg1 hg2,     -- (ii) の 1 本目の鎖 `(g_1g_2)h = I`
      invertible_product_left_inverse_tensorPow hh1 hh2⟩               -- (ii) の 2 本目の鎖 `h(g_1g_2) = I`

/-- **人手の可逆性の段の `W ∈ R^×` の 2 行**:
`W = (BV_2)B`（`def_symmetrized_transfer_matrix`、`B = V_1^{1/2}`）`∈ R^×`
（前の式の `BV_2 ∈ R^×`、`B ∈ R^×`、`def_invertible_elements_of_R` (ii)（`g_1 → BV_2`, `g_2 → B`））。 -/
theorem physicalSymTransferC_isUnit (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    IsUnit (physicalSymTransferC M K1 K2) := by
  have hW : physicalSymTransferC M K1 K2 = (physicalV1halfC M K1 * V2 M K2) * physicalV1halfC M K1 := rfl
                                                                                 -- `def_symmetrized_transfer_matrix`、`B = V_1^{1/2}`
  rw [hW]
  -- `def_invertible_elements_of_R` (ii)（`g_1 → BV_2`, `g_2 → B`）: `h_1 = (BV_2)^{-1}`, `h_2 = B^{-1}`, `h := h_2h_1`
  obtain ⟨h1, hg1, hh1⟩ :=
    (tensorPow_units_correspond_to_invertible_elements.2.2.2 _).1 (physicalV1halfC_mul_V2_isUnit K1 hK2)
  obtain ⟨h2, hg2, hh2⟩ := (tensorPow_units_correspond_to_invertible_elements.2.2.2 _).1 (physicalV1halfC_isUnit K1)
  exact (tensorPow_units_correspond_to_invertible_elements.2.2.2 _).2
    ⟨h2 * h1, invertible_product_right_inverse_tensorPow hg1 hg2,     -- (ii) の 1 本目の鎖 `(g_1g_2)h = I`
      invertible_product_left_inverse_tensorPow hh1 hh2⟩               -- (ii) の 2 本目の鎖 `h(g_1g_2) = I`

/-- **人手 `W_is_real_symmetric_positive_definite`**: 具体的な `W` は実対称（成分がすべて実数で `W^⊤ = W`）、
`def_hermitian_positive_definite` の意味で正定値、`def_invertible_elements_of_R`（`M → M_col`）の意味で可逆。
三つの部分は Step 3 の結論 `physicalSymTransferC_isRealSymmetric`、Step 3 の正定値性 `physicalSymTransferC_posDef`、
可逆性の段 `physicalSymTransferC_isUnit` である。 -/
theorem physicalSymTransferC_isRealSymmetric_posDef_isUnit (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    MatrixIsRealSymmetric (card_conf_is_at_least_one M) (physicalSymTransferC M K1 K2)
      ∧ IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (physicalSymTransferC M K1 K2)
      ∧ IsUnit (physicalSymTransferC M K1 K2) :=
  ⟨physicalSymTransferC_isRealSymmetric K1 hK2, physicalSymTransferC_posDef K1 hK2,
    physicalSymTransferC_isUnit K1 hK2⟩

/-- **人手 `W_real_is_positive_definite` の 10 行の鎖のうち 9 行**（`ξ_k := (x_k)_ℂ`）:
`ρ_ℂ = ξ^*Wξ = ΣΣ \overline{ξ_k}W_klξ_l = ΣΣ \overline{(x_k)_ℂ}W_kl(x_l)_ℂ = ΣΣ (x_k)_ℂW_kl(x_l)_ℂ = ΣΣ (x_k)_ℂ((W_ℝ)_kl)_ℂ(x_l)_ℂ
= ΣΣ (x_k(W_ℝ)_kl)_ℂ(x_l)_ℂ = ΣΣ (x_k(W_ℝ)_klx_l)_ℂ = Σ_k(Σ_l x_k(W_ℝ)_klx_l)_ℂ = (ΣΣ x_k(W_ℝ)_klx_l)_ℂ`。
人手の 10 行目 `= (x^⊤W_ℝx)_ℂ`（`def_real_bilinear_value`）は `W_real_is_positive_definite` の `rw [realBilinearValue_apply]` が受け持つ。 -/
theorem conjugate_bilinear_value_of_real_vector_W (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) (x : Conf M → ℝ)
    {ρ : ℝ} (hρ : conjugateBilinearValue (fun k => (x k : ℂ)) (physicalSymTransferC M K1 K2)
      (fun k => (x k : ℂ)) = (ρ : ℂ)) :
    (ρ : ℂ) = ((∑ k, ∑ l, x k * realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
      (physicalSymTransferC_hasRealEntries K1 hK2) k l * x l : ℝ) : ℂ) := by
  set WR := realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
    (physicalSymTransferC_hasRealEntries K1 hK2) with hWR
  set ξ : Conf M → ℂ := fun k => (x k : ℂ) with hξ
  calc (ρ : ℂ)
      = conjugateBilinearValue ξ (physicalSymTransferC M K1 K2) ξ := hρ.symm     -- `ρ` の取り方
    _ = ∑ k, ∑ l, (star (ξ k) * physicalSymTransferC M K1 K2 k l) * ξ l := rfl   -- `def_conjugate_bilinear_value`
    _ = ∑ k, ∑ l, (star (x k : ℂ) * physicalSymTransferC M K1 K2 k l) * (x l : ℂ) := rfl -- `ξ` の置き方
    _ = ∑ k, ∑ l, ((x k : ℂ) * physicalSymTransferC M K1 K2 k l) * (x l : ℂ) :=
        Finset.sum_congr rfl fun k _ => Finset.sum_congr rfl fun l _ => by
          rw [complex_conjugate_of_real_inclusion (x k)]                          -- `complex_conjugate_of_real_inclusion`（`r → x_k`）を各項へ
    _ = ∑ k, ∑ l, ((x k : ℂ) * ((WR k l : ℝ) : ℂ)) * (x l : ℂ) :=
        Finset.sum_congr rfl fun k _ => Finset.sum_congr rfl fun l _ => by
          rw [ofReal_realMatrixOfRealEntries_apply]                               -- `def_W_real` の `((W_ℝ)_kl)_ℂ = W_kl` を各項へ
    _ = ∑ k, ∑ l, ((x k * WR k l : ℝ) : ℂ) * (x l : ℂ) :=
        Finset.sum_congr rfl fun k _ => Finset.sum_congr rfl fun l _ => by
          rw [real_inclusion_mul (x k) (WR k l)]                                  -- `real_inclusion_preserves_product`（`a → x_k`, `b → (W_ℝ)_kl`）を各項へ
    _ = ∑ k, ∑ l, ((x k * WR k l * x l : ℝ) : ℂ) :=
        Finset.sum_congr rfl fun k _ => Finset.sum_congr rfl fun l _ =>
          real_inclusion_mul (x k * WR k l) (x l)                                 -- `real_inclusion_preserves_product`（`a → x_k(W_ℝ)_kl`, `b → x_l`）を各項へ
    _ = ∑ k, ((∑ l, x k * WR k l * x l : ℝ) : ℂ) :=
        Finset.sum_congr rfl fun k _ => real_inclusion_of_finite_sum_over_multi_indices _    -- `real_inclusion_preserves_finite_sum`（`r_l → x_k(W_ℝ)_klx_l`）を各 `k` へ
    _ = ((∑ k, ∑ l, x k * WR k l * x l : ℝ) : ℂ) := real_inclusion_of_finite_sum_over_multi_indices _ -- `real_inclusion_preserves_finite_sum`（`r_k → Σ_l x_k(W_ℝ)_klx_l`）

/-- **人手 `W_real_is_positive_definite`**: `d := 2_ℤ^{M_col}` について `x ∈ ℝ^d` が `x ≠ 0` なら `x^⊤W_ℝx > 0`
（人手の `M_col` は Lean の `M`、`x` は Lean の `x : Conf M → ℝ`。`d = 2_ℤ^M` は `ℕ` の等式 `card_conf_nat`、`d ∈ ℤ_{≥1}` は `power_of_two_in_integers_is_at_least_one`）。
`ξ_k := (x_k)_ℂ` は `ξ ≠ 0`（`x_k ≠ 0` の `k` で `ξ_k = 0_ℂ = (0)_ℂ` なら単射性で `x_k = 0`）、`W` は正定値なので
`ξ^*Wξ = ρ_ℂ` を満たす `ρ ∈ ℝ_{>0}` があり、10 行の鎖と単射性（`a → ρ`, `b → x^⊤W_ℝx`）で `x^⊤W_ℝx = ρ > 0`。
`x^⊤W_ℝx` は **`def_real_bilinear_value`** の具体版 `realBilinearValue` の `n → d` の値で、その前提 `d ∈ ℤ_{≥1}` を
`card_conf_is_at_least_one M`（`power_of_two_in_integers_is_at_least_one`）で満たす。 -/
theorem W_real_is_positive_definite (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) (x : Conf M → ℝ) (hx : x ≠ 0) :
    0 < realBilinearValue (card_conf_is_at_least_one M) x (realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
      (physicalSymTransferC_hasRealEntries K1 hK2)) x := by
  have hξ : (fun k => (x k : ℂ)) ≠ 0 := by
    obtain ⟨k, hk⟩ := Function.ne_iff.mp hx                                     -- `x_k ≠ 0` となる `k`
    intro h
    apply hk
    exact inclusion_rr_to_cc_is_injective
      ((congrFun h k).trans Complex.ofReal_zero.symm)                             -- `ξ_k = 0_ℂ = (0)_ℂ` なら `x_k = 0`（`a → x_k`, `b → 0`）
  obtain ⟨ρ, hρ, hρW⟩ :=
    (physicalSymTransferC_isRealSymmetric_posDef_isUnit K1 hK2).2.1.2 _ hξ
                                                  -- `W` は正定値（`W_is_real_symmetric_positive_definite`）
  have hxWx := inclusion_rr_to_cc_is_injective
    (conjugate_bilinear_value_of_real_vector_W K1 hK2 x hρW)                      -- 単射性（`a → ρ`, `b → x^⊤W_ℝx`）
  rw [realBilinearValue_apply, ← hxWx]                                            -- `def_real_bilinear_value`（人手の鎖の 10 行目）
  exact hρ

/-- 人手 `W_real_is_positive_definite` を、実成分で組んだ `physicalSymTransferR` で読む
（`physicalSymTransferR_eq_realMatrixOfRealEntries`。`PhysicalLimitInNRow.lean`・`TheoremOnsagerUnconditional.lean` が使う形）。 -/
theorem physicalSymTransferR_posDef (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) (x : Conf M → ℝ) (hx : x ≠ 0) :
    0 < realBilinearValue (card_conf_is_at_least_one M) x (physicalSymTransferR M K1 K2) x := by
  rw [physicalSymTransferR_eq_realMatrixOfRealEntries K1 hK2]
  exact W_real_is_positive_definite K1 hK2 x hx

/-- **人手 `W_real_is_positive_semidefinite`**: すべての `u` で `u^⊤W_ℝu ≥ 0`（`W_ℝ := ϱ(W)`）。
`u^⊤W_ℝu` は **`def_real_bilinear_value`** の具体版 `realBilinearValue` の `n → d` の値で、主張の冒頭の
`d := 2_ℤ^{M_col} ∈ ℤ_{≥1}`（`u ∈ ℝ^d` は `u : Conf M → ℝ`）をその前提に `card_conf_is_at_least_one M`
（`power_of_two_in_integers_is_at_least_one`）で満たす。
人手の 2 つの場合と 1 対 1: `u ≠ 0` なら `W_real_is_positive_definite`（`x → u`）、`u = 0` なら人手の 5 行の鎖。 -/
theorem W_real_is_positive_semidefinite (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) (u : Conf M → ℝ) :
    0 ≤ realBilinearValue (card_conf_is_at_least_one M) u (physicalSymTransferR M K1 K2) u := by
  set WR := physicalSymTransferR M K1 K2 with hWR                               -- `W_ℝ`（`def_W_real`）
  rcases eq_or_ne u 0 with rfl | hu
  · have h0 : realBilinearValue (card_conf_is_at_least_one M) (0 : Conf M → ℝ) WR (0 : Conf M → ℝ) = 0 :=
      calc realBilinearValue (card_conf_is_at_least_one M) (0 : Conf M → ℝ) WR (0 : Conf M → ℝ)
          = ∑ k, ∑ l, (0 : Conf M → ℝ) k * WR k l * (0 : Conf M → ℝ) l :=
            realBilinearValue_apply (card_conf_is_at_least_one M) 0 0 WR      -- 1 行目: `def_real_bilinear_value`（`n → d`、`P → W_ℝ`、`x → u`、`y → u`）
        _ = ∑ k, ∑ l, (0 : ℝ) * WR k l * 0 := rfl                             -- 2 行目: `u_k = 0`、`u_l = 0` を各項へ
        _ = ∑ _k : Conf M, ∑ _l : Conf M, (0 : ℝ) * 0 :=
            Finset.sum_congr rfl fun k _ => Finset.sum_congr rfl fun l _ => by
              rw [Ising2D.real_zero_times_is_zero (WR k l)]                   -- 3 行目: `real_zero_times_is_zero`（`x → (W_ℝ)_kl`）を各項へ
        _ = ∑ _k : Conf M, ∑ _l : Conf M, (0 : ℝ) :=
            Finset.sum_congr rfl fun _ _ => Finset.sum_congr rfl fun _ _ =>
              Ising2D.real_zero_times_is_zero 0                               -- 4 行目: `real_zero_times_is_zero`（`x → 0`）を各項へ
        _ = 0 := by
          suffices h : ∀ s : Finset (Conf M), (∑ _l ∈ s, (0 : ℝ)) = 0 by
            simp only [h Finset.univ]
          intro s
          induction s using Finset.induction_on with
          | empty => simp only [Finset.sum_empty]
          | @insert a s ha ih =>
              rw [Finset.sum_insert ha, ih, (real_field_axioms.2.2.1 (0 : ℝ)).2]
                                      -- 5 行目: `def_finite_sum_of_real_numbers` の和を左から足し、`0 + 0 = 0`
    exact h0.ge
  · exact (physicalSymTransferR_posDef K1 hK2 u hu).le                         -- `u ≠ 0`: `W_real_is_positive_definite`（`x → u`）

/-- **人手 `def_rayleigh_sup` の `c(M_col)`**（本文の `W_ℝ`（`def_W_real`）についての上限）:
`c(M_col) := sup{x^⊤W_ℝx | x ∈ ℝ^d, ‖x‖ = 1}`。本文の定義は、行列の大きさ `d := 2_ℤ^{M_col} ∈ ℤ_{≥1}` を定義の中で
`power_of_two_in_integers_is_at_least_one` で満たす。Lean でも前提 `hd` を `card_conf_is_at_least_one` で定義の中で満たすので、
`c(M_col)` を使う主張は前提を引かない。 -/
noncomputable def physicalRayleighSup (M : ℕ) (K1 K2 : ℝ) : ℝ :=
  rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M K1 K2)

/-- **人手 `def_rayleigh_sup` の `c(M_col) ∈ ℝ_{>0}` を本文の `W_ℝ` について**: `rayleighSup_pos` に
`W_real_is_positive_definite`（`physicalSymTransferR_posDef`）を渡したもの。 -/
theorem rayleighSup_physicalSymTransferR_pos (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    0 < rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M K1 K2) :=
  rayleighSup_pos (physicalSymTransferR_posDef K1 hK2)

/-- **人手 `def_rayleigh_sup` の `𝓡 ⊆ ℝ_{>0}` を本文の `W_ℝ` について**: `‖x‖ = 1` なら `x ≠ 0`（`unit_norm_vector_is_nonzero`）、
よって `x^⊤W_ℝx > 0`（`W_real_is_positive_definite`）。 -/
theorem rayleighSet_physicalSymTransferR_pos (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) (x : Conf M → ℝ)
    (hx : vecNorm x = 1) :
    0 < realBilinearValue (card_conf_is_at_least_one M) x (physicalSymTransferR M K1 K2) x :=
  physicalSymTransferR_posDef K1 hK2 x (ne_zero_of_unit_norm hx)

/-- **人手 `rayleigh_bounds_operator_norm` を本文の `W_ℝ` について**（冪の主張 `‖(W_ℝ)^kx‖ ≤ c(M_col)^k‖x‖`）:
一般形 `rayleigh_bounds_operator_norm_pow` に、人手が引く `W_real_is_symmetric`・`W_real_is_positive_semidefinite` と
`c ∈ ℝ_{>0}`（`def_rayleigh_sup`、`rayleighSup_physicalSymTransferR_pos`）を渡す。 -/
theorem rayleigh_bounds_operator_norm_pow_physical (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) (k : ℕ)
    (x : Conf M → ℝ) :
    vecNorm (physicalSymTransferR M K1 K2 ^ k *ᵥ x)
      ≤ rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M K1 K2) ^ k * vecNorm x :=
  rayleigh_bounds_operator_norm_pow (W_real_is_symmetric K1 hK2)
    (W_real_is_positive_semidefinite K1 hK2)                                    -- `W_real_is_positive_semidefinite`
    (rayleighSup_physicalSymTransferR_pos K1 hK2) k x

/-! ## 挟み撃ち -/

/-- **人手 `trace_of_W_power_via_W_real`**: `tr(W^q) = (Σ_k ((W_ℝ)^q)_kk)_ℂ`（`W_ℝ := ϱ(W)`、`def_W_real`）。
主張の `W_ℝ` は `def_W_real` の `physicalSymTransferR` で、冒頭の 1 行で `ϱ(W)` の形に読む（`physicalSymTransferR_eq_realMatrixOfRealEntries`）。
`W` の成分の実性は `physicalSymTransferC_hasRealEntries`（`W_is_real_symmetric_positive_definite`）、`W^q` の成分の実性と
`(W^q)_ℝ = (W_ℝ)^q` は `real_matrix_of_real_entry_matrix_preserves_power`（`n → d`, `A → W`）。 -/
theorem trace_of_W_power_via_W_real (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) (q : ℕ) :
    tensorPowTrace (card_conf_is_at_least_one M) (physicalSymTransferC M K1 K2 ^ q)
      = ((∑ k, (physicalSymTransferR M K1 K2 ^ q) k k : ℝ) : ℂ) := by
  rw [physicalSymTransferR_eq_realMatrixOfRealEntries K1 hK2]                  -- `W_ℝ := ϱ(W)`（`def_W_real`）
  set hW := physicalSymTransferC_hasRealEntries (M := M) K1 hK2
  calc tensorPowTrace (card_conf_is_at_least_one M) (physicalSymTransferC M K1 K2 ^ q)
      = ∑ k, (physicalSymTransferC M K1 K2 ^ q) k k := rfl                    -- `def_trace`（`n → d`, `A → W^q`。前提 `d ∈ ℤ_{≥1}` は `card_conf_is_at_least_one`）
    _ = ∑ k, ((realMatrixOfRealEntries (physicalSymTransferC M K1 K2 ^ q)
          (matrix_pow_hasRealEntries_tensorPow _ hW q) k k : ℝ) : ℂ) :=
        Finset.sum_congr rfl fun k _ =>
          (ofReal_realMatrixOfRealEntries_apply _ _ k k).symm                 -- `def_real_matrix_of_real_entry_matrix`（`B → W^q`）を `d` 個の項へ
    _ = ∑ k, (((realMatrixOfRealEntries (physicalSymTransferC M K1 K2) hW) ^ q) k k : ℂ) := by
        rw [real_matrix_of_real_entry_matrix_preserves_power_tensorPow _ hW q]          -- `real_matrix_of_real_entry_matrix_preserves_power`（`n → d`, `A → W`）
    _ = ((∑ k, ((realMatrixOfRealEntries (physicalSymTransferC M K1 K2) hW) ^ q) k k : ℝ) : ℂ) :=
        real_inclusion_of_finite_sum_over_multi_indices _                                -- `real_inclusion_preserves_finite_sum`（`m → d`）

/-- **人手 `partition_function_sandwich` の準備**: `Z(K_1,K_2) = T`、`T := Σ_k ((W_ℝ)^{N_row})_kk`（`W_ℝ := ϱ(W)`、`def_W_real`）。
人手の 2 行の鎖 `(Z(K_1,K_2))_ℂ = tr(W^{N_row})`（`Z_equals_trace_of_W` の「とくに」、`partition_function_eq_trace_physicalSymTransferC`）
`= T_ℂ`（`trace_of_W_power_via_W_real`（`q → N_row`））と、`inclusion_rr_to_cc_is_injective`（`a → Z(K_1,K_2)`, `b → T`）に 1 対 1 で対応する。
中間の `tr(W^{N_row})` は **`def_trace`** の具体版 `tensorPowTrace` で、人手の証明の冒頭の `d := 2_ℤ^{M_col} ∈ ℤ_{≥1}`（`W ∈ Mat(d,ℂ)`）を
その前提に `card_conf_is_at_least_one M`（`power_of_two_in_integers_is_at_least_one`）で満たす。 -/
theorem partition_function_eq_sum_diag_W_real_pow {K1 K2 : ℝ} (hK1 : 0 < K1) (hK2 : 0 < K2)
    {Nrow : ℕ} (hN : 1 ≤ Nrow) :
    partitionFunction Nrow M K1 K2
      = ∑ k, (physicalSymTransferR M K1 K2 ^ Nrow) k k := by
  apply inclusion_rr_to_cc_is_injective                                       -- `inclusion_rr_to_cc_is_injective`（`a → Z(K_1,K_2)`, `b → T`）
  calc ((partitionFunction Nrow M K1 K2 : ℝ) : ℂ)
      = tensorPowTrace (card_conf_is_at_least_one M) (physicalSymTransferC M K1 K2 ^ Nrow) :=
        partition_function_eq_trace_physicalSymTransferC hK1 hK2 hN           -- `Z_equals_trace_of_W` の「とくに」
    _ = ((∑ k, (physicalSymTransferR M K1 K2 ^ Nrow) k k : ℝ) : ℂ) :=
        trace_of_W_power_via_W_real K1 hK2 Nrow                               -- `trace_of_W_power_via_W_real`（`q → N_row`。左辺の `tr` は `tensorPowTrace` の定義を開いた形）

/-- **人手 `moment_log_convexity`** を本文の `W`（`def_symmetrized_transfer_matrix`）と `W_ℝ`（`def_W_real`）に当てたもの:
単位ベクトル `x` について、すべての `k ≥ 0` で `m_k > 0`、すべての `k ≥ 1` で `m_k^2 ≤ m_{k-1}m_{k+1}`（`m_k := x^⊤(W_ℝ)^kx`）。
一般形 `moment_log_convexity` に、人手が引く `W_real_is_symmetric`・`W_real_is_positive_definite`・`W_real_is_positive_semidefinite` を渡す
（前と後の二つは `W_ℝ = ϱ(W)`（`physicalSymTransferR_eq_realMatrixOfRealEntries`）で `ϱ(W)` の形に読む）。 -/
theorem moment_log_convexity_physical (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) {x : Conf M → ℝ}
    (hx : vecNorm x = 1) :
    (∀ k : ℕ, 0 < momentWReal (physicalSymTransferC M K1 K2)
        (physicalSymTransferC_isRealSymmetric K1 hK2) x k)
      ∧ ∀ k : ℕ, 1 ≤ k →
          momentWReal (physicalSymTransferC M K1 K2) (physicalSymTransferC_isRealSymmetric K1 hK2) x k ^ 2
            ≤ momentWReal (physicalSymTransferC M K1 K2) (physicalSymTransferC_isRealSymmetric K1 hK2) x (k - 1)
              * momentWReal (physicalSymTransferC M K1 K2) (physicalSymTransferC_isRealSymmetric K1 hK2) x (k + 1) := by
  have hsymm : RealMatrixIsSymmetric (card_conf_is_at_least_one M)
      (realMatrixOfRealEntries (physicalSymTransferC M K1 K2) (physicalSymTransferC_hasRealEntries K1 hK2)) := by
    rw [← physicalSymTransferR_eq_realMatrixOfRealEntries K1 hK2]
    exact W_real_is_symmetric K1 hK2                                            -- `W_real_is_symmetric`
  have hpsd : ∀ u : Conf M → ℝ, 0 ≤ realBilinearValue (card_conf_is_at_least_one M) u
      (realMatrixOfRealEntries (physicalSymTransferC M K1 K2) (physicalSymTransferC_hasRealEntries K1 hK2)) u := by
    rw [← physicalSymTransferR_eq_realMatrixOfRealEntries K1 hK2]
    exact W_real_is_positive_semidefinite K1 hK2                                -- `W_real_is_positive_semidefinite`
  exact moment_log_convexity (physicalSymTransferC M K1 K2) (physicalSymTransferC_isRealSymmetric K1 hK2)
    hsymm (W_real_is_positive_definite K1 hK2) hpsd hx

/-- **人手 `trace_power_upper_bound`（本文の具体的な `W` について）**: `n ≥ 1` について
`Σ_k ((W_ℝ)^n)_kk ≤ 2^{M_col} c(M_col)^n`（`W_ℝ := ϱ(W)`、`def_W_real`）。一般の `W` の具体版 `trace_power_upper_bound` に、
`W_is_real_symmetric_positive_definite`（実対称性、`physicalSymTransferC_isRealSymmetric`）と、人手が引く `rayleigh_bounds_operator_norm`
（`rayleigh_bounds_operator_norm_pow_physical`）と `c ∈ ℝ_{>0}`（`def_rayleigh_sup`）を渡す
（後の二つは `W_ℝ = ϱ(W)`（`physicalSymTransferR_eq_realMatrixOfRealEntries`）で `ϱ(W)` の形に読む）。 -/
theorem trace_power_upper_bound_physical (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) {n : ℕ} (hn : 1 ≤ n) :
    ∑ k, ((realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
        (physicalSymTransferC_hasRealEntries K1 hK2)) ^ n) k k
      ≤ 2 ^ M * rayleighSup (card_conf_is_at_least_one M) (realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
          (physicalSymTransferC_hasRealEntries K1 hK2)) ^ n := by
  have hop : ∀ (a : ℕ) (x : Conf M → ℝ),
      vecNorm (realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
          (physicalSymTransferC_hasRealEntries K1 hK2) ^ a *ᵥ x)
        ≤ rayleighSup (card_conf_is_at_least_one M) (realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
          (physicalSymTransferC_hasRealEntries K1 hK2)) ^ a * vecNorm x := by
    rw [← physicalSymTransferR_eq_realMatrixOfRealEntries K1 hK2]
    exact rayleigh_bounds_operator_norm_pow_physical K1 hK2                     -- `rayleigh_bounds_operator_norm`
  have hcpos : 0 < rayleighSup (card_conf_is_at_least_one M) (realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
      (physicalSymTransferC_hasRealEntries K1 hK2)) := by
    rw [← physicalSymTransferR_eq_realMatrixOfRealEntries K1 hK2]
    exact rayleighSup_physicalSymTransferR_pos K1 hK2                           -- `def_rayleigh_sup` の `c ∈ ℝ_{>0}`
  exact trace_power_upper_bound (physicalSymTransferC M K1 K2) (physicalSymTransferC_isRealSymmetric K1 hK2)
    hop hcpos hn

/-- **人手 `trace_power_sandwich`（本文の具体的な `W` について）**: `n ≥ 1` について
`c(M_col)^n ≤ Σ_k ((W_ℝ)^n)_kk ≤ 2^{M_col} c(M_col)^n`（`W_ℝ := ϱ(W)`、`def_W_real`）。
主張の `W_ℝ` は `def_W_real` の `physicalSymTransferR` で、冒頭の 1 行で `ϱ(W)` の形に読む（`physicalSymTransferR_eq_realMatrixOfRealEntries`）。
下側は本文の【上限への移行】、上側は `trace_power_upper_bound` を直接引く。 -/
theorem trace_power_sandwich_physical (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) {n : ℕ} (hn : 1 ≤ n) :
    rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M K1 K2) ^ n
        ≤ ∑ k, (physicalSymTransferR M K1 K2 ^ n) k k
      ∧ ∑ k, (physicalSymTransferR M K1 K2 ^ n) k k
        ≤ 2 ^ M * rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M K1 K2) ^ n := by
  rw [physicalSymTransferR_eq_realMatrixOfRealEntries K1 hK2]                  -- `W_ℝ := ϱ(W)`（`def_W_real`）
  have hcpos : 0 < rayleighSup (card_conf_is_at_least_one M) (realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
      (physicalSymTransferC_hasRealEntries K1 hK2)) := by
    rw [← physicalSymTransferR_eq_realMatrixOfRealEntries K1 hK2]
    exact rayleighSup_physicalSymTransferR_pos K1 hK2                           -- `def_rayleigh_sup` の `c ∈ ℝ_{>0}`
  have hR : ∀ x : Conf M → ℝ, vecNorm x = 1 → 0 < realBilinearValue (card_conf_is_at_least_one M) x
      (realMatrixOfRealEntries (physicalSymTransferC M K1 K2) (physicalSymTransferC_hasRealEntries K1 hK2)) x := by
    rw [← physicalSymTransferR_eq_realMatrixOfRealEntries K1 hK2]
    exact rayleighSet_physicalSymTransferR_pos K1 hK2                           -- `def_rayleigh_sup` の `𝓡 ⊆ ℝ_{>0}`
  exact ⟨rayleighSup_pow_le_trace_of_power (physicalSymTransferC M K1 K2)
      (physicalSymTransferC_isRealSymmetric K1 hK2)
      (fun _ hx => moment_log_convexity_physical K1 hK2 hx) hcpos hR hn, -- `moment_log_convexity`
    trace_power_upper_bound_physical K1 hK2 hn⟩                                 -- `trace_power_upper_bound`

/-- **人手 `partition_function_sandwich`（具体的な `Z(K_1,K_2)` と具体的な `W` について）**:
`c(M_col)^{N_row} ≤ Z(K_1,K_2) ≤ 2^{M_col} c(M_col)^{N_row}`（`ℝ` の順序）、`c(M_col) := sup{x^⊤W_ℝx | ‖x‖ = 1}`。
人手の 2 行の鎖 2 本（`Z(K_1,K_2) = T ≥ c^{N_row}`、`Z(K_1,K_2) = T ≤ 2^{M_col}c^{N_row}`）と 1 対 1 の `calc`。準備の `Z(K_1,K_2) = T` は
`partition_function_eq_sum_diag_W_real_pow`、不等式は `trace_power_sandwich_physical`（`n → N_row`）。人手の `W_ℝ`（`def_W_real`）は
Lean の `physicalSymTransferR` である。 -/
theorem partition_function_sandwich_physical {K1 K2 : ℝ} (hK1 : 0 < K1) (hK2 : 0 < K2)
    {Nrow : ℕ} (hN : 1 ≤ Nrow) :
    rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M K1 K2) ^ Nrow ≤ partitionFunction Nrow M K1 K2
      ∧ partitionFunction Nrow M K1 K2
        ≤ 2 ^ M * rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M K1 K2) ^ Nrow := by
  set WR := physicalSymTransferR M K1 K2 with hWR                                -- `W_ℝ`（`def_W_real`）
  have hZT : partitionFunction Nrow M K1 K2 = ∑ k, (WR ^ Nrow) k k :=             -- 準備の `Z(K_1,K_2) = T`
    partition_function_eq_sum_diag_W_real_pow hK1 hK2 hN
  have h := trace_power_sandwich_physical (M := M) K1 hK2 hN
  refine ⟨?_, ?_⟩
  · exact calc partitionFunction Nrow M K1 K2
        = ∑ k, (WR ^ Nrow) k k := hZT                                              -- 準備
      _ ≥ rayleighSup (card_conf_is_at_least_one M) WR ^ Nrow := h.1                                             -- `trace_power_sandwich`（`n → N_row`）の左の不等式
  · calc partitionFunction Nrow M K1 K2
        = ∑ k, (WR ^ Nrow) k k := hZT                                              -- 準備
      _ ≤ 2 ^ M * rayleighSup (card_conf_is_at_least_one M) WR ^ Nrow := h.2                                     -- `trace_power_sandwich`（`n → N_row`）の右の不等式

end Ising2D
