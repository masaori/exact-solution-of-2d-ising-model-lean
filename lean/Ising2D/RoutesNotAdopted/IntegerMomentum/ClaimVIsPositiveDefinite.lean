/-
# `V` の正定値性と `tr(V) > 0`（**具体版**。整数運動量の経路の形式化の記録）

対応する人手証明のラベル: `V_is_positive_definite`
（`structured-latex/notes/integer_momentum_route_not_adopted.ts` の
`note_evenEigen_008_claim_V_plus_is_positive_definite_integer_route_eigenvalues_of_V_015_claim_V_is_positive_definite`。
本文から参照用ノートへ退避した整数運動量の経路の主張で、この Lean は形式化の記録として残す）。

`Vmat` は `V := (V_1^{(±)})^{1/2} V_2 (V_1^{(±)})^{1/2}`、`Vmat_posDef` は Step 3、`trace_Vmat_pos` は Step 5 である。
使う補題のうち、エルミート行列の `exp` が正定値 `posDef_exp_of_isHermitian` は `MathematicalTools/TraceConjugateTransposeAndPositiveDefiniteness/ClaimPositiveDefinite.lean` にあり、
`S_1`・`S_2` のエルミート性 `S1_isHermitian`・`S2_isHermitian_by_anticommutation`（反可換性による論法）はこのファイルの前半にある。
-/
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimPositiveDefinite
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowPositiveDefiniteCongruenceRealMultipleAndTrace
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionConjugateTransposeAndHermitian
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimTensorPowExpOfNegativeIsLeftInverse
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.RoutesNotAdopted.IntegerMomentum.DefinitionV1pmHalfOfGeneralSign

namespace Ising2D

open Matrix
open scoped ComplexOrder

/-! ## 反可換性による `S_1`・`S_2` のエルミート性（整数運動量の経路の記録だけが使う補助）

人手 `iH_is_real_symmetric` の論法（Step 3 の転置の鎖と成分の実性。具体版は `EigenvalueProblem/EigenvaluesOfVPlus/ClaimIHPauliForm.lean`）とは別の論法で、
`Z_m^⊤ = Z_m`・`Y_m^⊤ = -Y_m`（Pauli 行列の転置）、`Z_m^* = Z_m`・`Y_m^* = Y_m`（`check_number_operator_is_hermitian`）、`[Z_μ, Y_ν]_+ = 0`（`anticomm_Z_Y`）から従う。
下の `Vmat_posDef` だけが使う。
`conjTranspose_Y_mul_Z`・`conjTranspose_Z_mul_Y` は、積の共役転置を mathlib の `Matrix.conjTranspose_mul` で受ける（転置の側が `Matrix.transpose_mul` で受けるのと同じ扱い）。 -/

section HermByAnticommutation

variable {M : ℕ}

/-! ## `Z_m`, `Y_m` の転置 -/

theorem Z_transpose (m : Fin M) : (Z m)ᵀ = Z m := by
  rw [Z, siteProd_transpose]
  congr 1
  funext i
  unfold jwFamily
  split
  · exact pauliX_transpose
  · split
    · exact pauliZ_transpose
    · exact Matrix.transpose_one

/-- 原文どおりの分解 `σ^x_1 ⋯ σ^x_{m-1} A_m = (σ^x_1 ⋯ σ^x_{m-1}) · A_m`。
下の `Y_transpose` だけが使う。 -/
theorem jw_eq_xString_mul (m : Fin M) (A : Matrix (Fin 2) (Fin 2) ℂ) :
    siteProd M (jwFamily m A) = xString M (m : ℕ) * siteOp m A := by
  rw [xString, siteOp_apply, ← siteProd_mul]
  congr 1
  funext i
  simp only [Pi.mul_apply, Function.update_apply, Pi.one_apply]
  -- 人手の添字 `finIndexToZZ M i` を人手の `m` の添字 `finIndexToZZ M m` と ℤ で比べる（`def_index_set_from_one_to_n`）。定義 `jwFamily` へは `finIndexToZZ_lt_iff_val_lt` で移す
  rcases lt_trichotomy (finIndexToZZ M i) (finIndexToZZ M m) with h | h | h
  · have hv : (i : ℕ) < (m : ℕ) := (finIndexToZZ_lt_iff_val_lt M i m).1 h
    have hne : i ≠ m := fun he => by rw [he] at h; exact lt_irrefl _ h
    rw [jwFamily_of_lt hv, if_pos hv, if_neg hne, mul_one]
  · have he : i = m := (finIndexToZZ_bijective_onto_index_set M).1 _ _ h
    subst he
    rw [jwFamily_self, if_neg (lt_irrefl _), if_pos rfl, one_mul]
  · have hv : (m : ℕ) < (i : ℕ) := (finIndexToZZ_lt_iff_val_lt M m i).1 h
    have hne : i ≠ m := fun he => by rw [he] at h; exact lt_irrefl _ h
    rw [jwFamily_of_gt hv, if_neg (by omega : ¬ ((i : ℕ) < (m : ℕ))), if_neg hne, mul_one]

theorem Y_transpose (m : Fin M) : (Y m)ᵀ = -(Y m) := by
  rw [Y, siteProd_transpose]
  have hfam : (fun i => (jwFamily m pauliY i)ᵀ) = jwFamily m (-pauliY) := by
    funext i
    unfold jwFamily
    split
    · exact pauliX_transpose
    · split
      · exact pauliY_transpose
      · exact Matrix.transpose_one
  -- 第 `m` 因子の `-1` 倍は `kronecker_multilinear` の `r = 1` の場合で前へ出す
  have hneg : siteOp m (-pauliY) = -siteOp m pauliY := by
    rw [siteOp_apply, siteOp_apply, ← neg_one_smul ℂ pauliY, siteProd_update_smul, neg_one_smul]
  rw [hfam, jw_eq_xString_mul, hneg, Matrix.mul_neg, ← jw_eq_xString_mul]

/-! ## `H_1^{(±)}`, `H_2` の反エルミート性・転置対称性 -/

/-- `(Y_m Z_n)^* = -(Y_m Z_n)`（`[Z,Y]_+ = 0` による）。 -/
theorem conjTranspose_Y_mul_Z (m n : Fin M) : (Y m * Z n)ᴴ = -(Y m * Z n) := by
  rw [Matrix.conjTranspose_mul, Z_conjTranspose, Y_conjTranspose]
  have h := anticomm_Z_Y n m
  rw [acomm] at h
  linear_combination (norm := noncomm_ring) h

/-- `(Y_m Z_n)^⊤ = Y_m Z_n`。 -/
theorem transpose_Y_mul_Z (m n : Fin M) : (Y m * Z n)ᵀ = Y m * Z n := by
  rw [Matrix.transpose_mul, Z_transpose, Y_transpose]
  have h := anticomm_Z_Y n m
  rw [acomm] at h
  linear_combination (norm := noncomm_ring) -h

theorem conjTranspose_Z_mul_Y (m : Fin M) : (Z m * Y m)ᴴ = -(Z m * Y m) := by
  rw [Matrix.conjTranspose_mul, Z_conjTranspose, Y_conjTranspose]
  have h := anticomm_Z_Y m m
  rw [acomm] at h
  linear_combination (norm := noncomm_ring) h

theorem transpose_Z_mul_Y (m : Fin M) : (Z m * Y m)ᵀ = Z m * Y m := by
  rw [Matrix.transpose_mul, Z_transpose, Y_transpose]
  have h := anticomm_Z_Y m m
  rw [acomm] at h
  linear_combination (norm := noncomm_ring) -h

theorem H1_conjTranspose {η : ℂ} (hη : star η = η) :
    (H1 M η)ᴴ = -(H1 M η) := by
  rw [H1, Matrix.conjTranspose_sum, ← Finset.sum_neg_distrib]
  refine Finset.sum_congr rfl fun m _ => ?_
  have hstar : star (lastSign η m) = lastSign η m := by
    unfold lastSign
    split
    · exact hη
    · exact star_one _
  rw [Matrix.conjTranspose_smul, conjTranspose_Y_mul_Z, smul_neg, hstar]

theorem H1_transpose {η : ℂ} : (H1 M η)ᵀ = H1 M η := by
  rw [H1]
  rw [Matrix.transpose_sum]
  refine Finset.sum_congr rfl fun m _ => ?_
  rw [Matrix.transpose_smul, transpose_Y_mul_Z]

theorem H2_conjTranspose : (H2 M)ᴴ = -(H2 M) := by
  rw [H2, Matrix.conjTranspose_sum, ← Finset.sum_neg_distrib]
  exact Finset.sum_congr rfl fun m _ => conjTranspose_Z_mul_Y m

theorem H2_transpose : (H2 M)ᵀ = H2 M := by
  rw [H2, Matrix.transpose_sum]
  exact Finset.sum_congr rfl fun m _ => transpose_Z_mul_Y m

/-- 補助: `c` が実（`\bar c = c`）なら `\overline{ic} = -(ic)`。人手の主張ではなく、下の補助 `S1_isHermitian`・
`S2_isHermitian_by_anticommutation` だけが使う。人手の主張の具体版を当てるのは 1 段目（`complex_conjugate_of_product`）と
3 段目（`\bar i = -i`）で、ほかは `star` の読み替え・仮定・`(-x)y = -(xy)` の段である。 -/
private theorem star_I_mul {c : ℂ} (hc : star c = c) :
    star (Complex.I * c) = -(Complex.I * c) :=
  calc star (Complex.I * c)
      = star Complex.I * star c := complex_conjugate_of_product_eq _ _   -- `complex_conjugate_of_product`
    _ = (-Complex.I) * star c := by
        rw [conj_I_eq_neg_I]                                        -- `relation_of_gamma_2_theta_tilde` の `\bar i = -i`
    _ = (-Complex.I) * c := by rw [hc]                              -- 仮定 `\bar c = c`
    _ = -(Complex.I * c) := neg_mul _ _                             -- `(-x)y = -(xy)`

/-- 補助: 一般形 `i K_1 H1 M η`（`η` 実）はエルミート。 -/
theorem S1_isHermitian {K1 η : ℂ} (hK1 : star K1 = K1) (hη : star η = η) :
    (((Complex.I * K1) • H1 M η)).IsHermitian := by
  have h : (((Complex.I * K1) • H1 M η))ᴴ = (Complex.I * K1) • H1 M η := by
    rw [Matrix.conjTranspose_smul, H1_conjTranspose hη, star_I_mul hK1,
      smul_neg, neg_smul, neg_neg]
  exact (matrix_conf_isHermitian_iff _).2 h               -- `def_hermitian_positive_definite` のエルミート

/-- 補助: 一般形 `i K_1 H1 M η` は転置不変。 -/
theorem S1_transpose {K1 η : ℂ} : (((Complex.I * K1) • H1 M η))ᵀ = (Complex.I * K1) • H1 M η := by
  rw [Matrix.transpose_smul, H1_transpose]

/-- 補助: `S_2 = iK_2^*H_2`（`K_2^*` 実）は、`[Z, Y]_+ = 0` からエルミート（全ての `M`）。
人手 `iH_is_real_symmetric` の論法（Step 3 の転置の鎖と成分の実性）ではない。人手の主張の具体版は
`S2_isHermitian`（`EigenvalueProblem/EigenvaluesOfVPlus/ClaimIHPauliForm.lean`）で、下の `Vmat_posDef` がこちらを使う。 -/
theorem S2_isHermitian_by_anticommutation {K2star : ℂ} (hK2 : star K2star = K2star) :
    (((Complex.I * K2star) • H2 M)).IsHermitian := by
  have h : (((Complex.I * K2star) • H2 M))ᴴ = (Complex.I * K2star) • H2 M := by
    rw [Matrix.conjTranspose_smul, H2_conjTranspose, star_I_mul hK2,
      smul_neg, neg_smul, neg_neg]
  exact (matrix_conf_isHermitian_iff _).2 h               -- `def_hermitian_positive_definite` のエルミート

end HermByAnticommutation

/-! ## `V` の正定値性（原文 `V_is_positive_definite`） -/

section Vpos

variable {M : ℕ}

/-- **原文 `V_is_positive_definite` の `V := (V_1^{(±)})^{1/2} V_2 (V_1^{(±)})^{1/2}`**。 -/
noncomputable def Vmat (M : ℕ) (K1 η : ℂ) (s2 : ℝ) (K2star : ℂ) : TensorPow M :=
  V1pmHalf M K1 η * V2H2Form M s2 K2star * V1pmHalf M K1 η

/-- **原文 `V_is_positive_definite` Step 3**: `V` は正定値（本文の定義の正定値 `IsPositiveDefiniteTensorPow`）。
手順は本文 `V_plus_is_positive_definite` の Step 2〜3（具体版 `VPlus_posDef`）と同じである。
ノートの Step 2 は「`B` はエルミートかつ正定値、とくに可逆」とだけ書くが、Lean は本文の章の Step 2 に合わせて
`B'B = I`（`exp_of_negative_is_left_inverse`）を置く。この 1 点はノートと一対一でない。 -/
theorem Vmat_posDef {K1 η K2star : ℂ} {s2 : ℝ}
    (hK1 : star K1 = K1) (hη : star η = η)
    (hK2 : star K2star = K2star) (hs2 : 0 < s2) :
    IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (Vmat M K1 η s2 K2star) := by
  set X : TensorPow M := ((1 / 2 : ℂ) * Complex.I * K1) • H1 M η with hX
  -- `½(iK_1H)` はエルミート（`iH_is_real_symmetric` と実係数倍。`S1_isHermitian`）
  have hS1 : X.IsHermitian := by
    have h : Xᴴ = X := by
      rw [hX, mul_assoc, ← smul_smul, Matrix.conjTranspose_smul,
        (matrix_conf_isHermitian_iff _).1 (S1_isHermitian hK1 hη)]  -- `def_hermitian_positive_definite` のエルミート
      norm_num
    exact (matrix_conf_isHermitian_iff _).2 h               -- `def_hermitian_positive_definite` のエルミート
  -- `B := V_1^{1/2} = exp(½(iK_1H))` はエルミート（`exp_hermitian_is_positive_definite`）
  have hB : (V1pmHalf M K1 η).IsHermitian := by
    rw [V1pmHalf, matExp]
    -- `exp_hermitian_is_positive_definite`（`S → ½(iK_1H)`）で正定値、`def_hermitian_positive_definite` よりとくにエルミート
    exact (posDef_exp_of_isHermitian (card_conf_is_at_least_one M) hS1).1
  -- `B' := exp(-½(iK_1H))` は `B'B = I` を満たす（`exp_of_negative_is_left_inverse`、`A → ½(iK_1H)`）
  have hBinv : matExp (-X) * V1pmHalf M K1 η = 1 := by
    rw [V1pmHalf]
    exact matExp_neg_mul_matExp_tensorPow _
  -- `A := exp(iK_2^* H_2)` は正定値（`exp_hermitian_is_positive_definite`）
  have hA :
      IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (matExp ((Complex.I * K2star) • H2 M)) := by
    rw [matExp]
    exact posDef_exp_of_isHermitian (card_conf_is_at_least_one M) (S2_isHermitian_by_anticommutation hK2)
  -- `B^*(AB)` は正定値（`congruence_preserves_positive_definite` の `Mat(2^M, ℂ)` の場合の具体版
  -- `congruence_preserves_positive_definite_tensorPow`）、`(B^*A)B = B^*(AB)`（`mat_mult_associative`）、`B^* = B`
  have hBAB : IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M)
      ((V1pmHalf M K1 η)ᴴ * matExp ((Complex.I * K2star) • H2 M) * V1pmHalf M K1 η) := by
    rw [Matrix.mul_assoc]                                                         -- `mat_mult_associative`
    exact congruence_preserves_positive_definite_tensorPow hA hBinv               -- `congruence_preserves_positive_definite`
  rw [(matrix_conf_isHermitian_iff _).1 hB] at hBAB
  -- `V = (2s_2)^{M/2} (B A B)`（`V2H2Form` の定義と、`scalar_multiple_factors_out_of_right_factor`・
  -- `scalar_multiple_factors_out_of_left_factor`。ノートの Step 1 は `scalar_identity_commutes` を引く）
  have hV : Vmat M K1 η s2 K2star
      = (((((2 * s2) ^ ((M : ℝ) / 2) : ℝ)) : ℂ))
        • (V1pmHalf M K1 η * matExp ((Complex.I * K2star) • H2 M) * V1pmHalf M K1 η) := by
    rw [Vmat, V2H2Form, mul_smul_matrix_tensorPow, smul_mul_matrix_tensorPow]
  rw [hV]
  -- `(2s_2)^{M/2} > 0` 倍も正定値（`positive_real_multiple_preserves_positive_definite`）
  refine positive_real_multiple_preserves_positive_definite_tensorPow hBAB ?_
  have : (0 : ℝ) < 2 * s2 := by linarith
  exact Real.rpow_pos_of_pos this _

/-- **原文 `V_is_positive_definite` Step 5**: `tr(V) > 0`（`trace_of_positive_definite_is_positive` の
`Mat(2^M, ℂ)` の場合の具体版 `trace_of_positive_definite_is_positive_tensorPow` を `A = V` へ）。 -/
theorem trace_Vmat_pos {K1 η K2star : ℂ} {s2 : ℝ}
    (hK1 : star K1 = K1) (hη : star η = η)
    (hK2 : star K2star = K2star) (hs2 : 0 < s2) :
    0 < (Vmat M K1 η s2 K2star).trace := by
  obtain ⟨r, hr, htr⟩ :=
    trace_of_positive_definite_is_positive_tensorPow _ (Vmat_posDef hK1 hη hK2 hs2)
  rw [show (Vmat M K1 η s2 K2star).trace = (r : ℂ) from htr]
  exact_mod_cast hr

end Vpos

end Ising2D
