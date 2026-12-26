/-
# `A(θ~_μ)` の固有値・固有ベクトルと対角化 `A = P̌ Ď P̌⁻¹`（**具体版**）

対応する人手証明のラベル: `eigenvector_of_A_theta_tilde`, `diagonalization_check_P_D`
（`structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
`Athetatilde_004_claim_eigenvector`, `Athetatilde_005_claim_diagonalization`）

**必要十分版**: `Ising2D/NecSuf/TwoByTwoSkew.lean`。各段との対応はそのファイルの冒頭に書き、
具体版をその特殊化として導く定理（`*_of_necSuf`）は `ClaimEigenATildeDiagFromNecSuf.lean` に置く。

## 人手証明との対応

人手証明の略記 `g_1 := γ_1(θ)`、`a := γ_2(θ)`、`b := γ_2(-θ)`、`r := |a|` をそのまま使う
（`r` は `absGamma2 K θ`）。根拠に引く `relation_of_gamma_2_theta_tilde` (1) の `b = -ā` は
`gamma2_neg_thetaTilde_eq`（`θ := θ~_μ` への特殊化）である。
`complex_conjugate_times_self` の `ā a = (|a|^2)_ℂ` は成分の鎖で直接用いる。
本文から外れた固有値の排他性と特性多項式の証明は
`RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimEigenATildeEigenvalues.lean` にある。

各箇条の［］内は、同じ段の必要十分版（`Ising2D.NecSuf.` を省く）である。

* `eigenvector_of_A_theta_tilde` の statement の「`c v_{±,μ}`（`c ∈ ℂ^×`）は固有ベクトル」:
  `isEigenvector_smul_eigen_pos`・`isEigenvector_smul_eigen_neg`。
* `eigenvector_of_A_theta_tilde` Step 2: 成分ごとの鎖 `AMat_mulVec_eigen_pos`・`AMat_mulVec_eigen_neg`
  （第 1 成分は `b = -ā` と `a ā = r^2` による。第 2 成分は人手どおり `b` のまま括り出し、`b = -ā` を使わない）
  ［`skew2_mulVec_pos`・`skew2_mulVec_neg`。第 1 成分は合成 `ab = -s^2` の 1 段、第 2 成分は仮定なし］、`v_± ≠ 0` の
  `eigenvector_pos_ne_zero`・`eigenvector_neg_ne_zero`［置かない］、`c ∈ ℂ^×` 倍の鎖
  `AMat_mulVec_smul_eigen_pos`・`AMat_mulVec_smul_eigen_neg`［`mulVec_smul_of_mulVec_eq`］。
* `diagonalization_check_P_D` Step 1: `s = (√M)_ℂ ≠ 0_ℂ` は `def_check_fermi` と同じ `√M`（`sqrtM`）についての
  `sqrtM_ne_zero`（`DefinitionCheckFermi.lean`）を引く。`2_ℂ = (2,0) ≠ 0_ℂ` は成分の比較の `complex_two_ne_zero_by_re`。
  `u := 2_ℂ s ∈ ℂ^×`・`d := u b ∈ ℂ^×`（群の積）は `checkU_ne_zero`・`checkD_ne_zero`［置かない］。
  `c = 1_ℂ/d = 1_ℂ d^{-1} = d^{-1}`（3 行）は `checkC_eq_inv`、`c ∈ ℂ^×` は `checkC_ne_zero`［置かない］。
  `P̌_μ`・`c` もこの `sqrtM` で書き、分数は `def_complex_quotient` の商（具体版 `complex_div_eq_mul_inv` に分母が 0 でない根拠を渡して開く）と読む。
* `diagonalization_check_P_D` Step 2: 第 1 成分の 5 行の鎖 `checkC_mul`（`c x = x/d`）、第 2 成分の 13 行の鎖 `checkC_mul_b`
  （どちらも人手と 1 段ずつの `calc`）、列が `v_{±,μ}` に一致すること
  `checkPmat_col_pos`・`checkPmat_col_neg`［置かない。`c` の具体形の確認］、前置きの `P̌ = [v_+ v_-]`（`mat_columnwise` の記法）の
  `checkPmat_eq_cols`［`skew2_mul_of_cols` の中の `hP`］と `Ď` が対角行列であることの `checkDmat_offdiag`［`skew2_diag_offdiag`］、
  6 行の鎖 `A P̌ = A[v_+ v_-] = [Av_+ Av_-] = [λ_+v_+ λ_-v_-] = [Ď_{11}v_+ Ď_{22}v_-] = [v_+ v_-]Ď = P̌Ď` の
  `AMat_mul_checkPmat`（1 段ずつの `calc`。2 行目は `ClaimMatColumnwise.lean` の `matrix_mul_columns`（`mat_columnwise`）、
  3 行目は Step 1 の `c ∈ ℂ^×` で statement の `isEigenvector_smul_eigen_pos`・`isEigenvector_smul_eigen_neg`（`def_eigenvector`）を 2 列へ同時に当てた `AMat_mulVec_checkCols`［`skew2_mul_of_cols` の中の `heig`］、4 行目は `Ď` の定義の `rfl`、5 行目は `ClaimColumnMatrixTimesDiagonalMatrix.lean` の
  `cols_mul_diagonal_matrix`（`column_matrix_times_diagonal_matrix_scales_columns`））［`skew2_mul_of_cols`。同じ 6 段］。
* `diagonalization_check_P_D` Step 3: 前置き (a) `s s = ℓ` の `sqrtM_mul_sqrtM`（5 行）、(b) `ℓ, q ∈ ℂ^×` の
  `checkM_ne_zero`・`checkW_ne_zero`、(c) `1_ℂ + 1_ℂ = 2_ℂ` の `one_add_one_eq_two_complex`（4 行）、(d) `d u = 2_ℂ q` の
  `checkD_mul_checkU`（12 行）［置かない］。`det P̌` の 29 行の鎖は 28 行目までの `det_checkPmat_eq_mul_inv` と 29 行目の
  `det_checkPmat`（人手と 1 段ずつの `calc`）、`ρ`・`-1_ℂ` の第 1 成分の比較と群の積・逆元による `det_checkPmat_ne_zero`［`det_of_quotient_entries_eq_mul_inv`・`det_of_quotient_entries`・
  `det_of_quotient_entries_ne_zero`。同じ 29 行で、`ρ, u, d, q` を体の任意の元とし (d) を仮定で受ける］。
* `diagonalization_check_P_D` Step 4: 冒頭の「`P̌_μ ∈ R^×` で `P̌_μ^{-1} = (det P̌_μ)^{-1} adj P̌_μ`」は
  `MathematicalTools/FiniteMatricesPauliMatricesAndCommutators/ClaimTwoSidedInverseOfTwoByTwo.lean` の
  `inv_eq_detInv_smul_adjTwo`・`mul_detInv_smul_adjTwo`（人手 `two_sided_inverse_of_two_by_two_with_nonzero_det`）。
  右から `P̌⁻¹` を掛ける 4 行の鎖（`identity_matrix_is_right_unit_of_mat_mult`
  （`mul_identity_matrix`）・`def_invertible_elements_of_R` の `g g^{-1} = I`・`mat_mult_associative`・Step 2）と 1 段ずつの `calc`
  `AMat_thetaTilde_eq_checkPmat_mul_checkDmat_mul_inv`［`eq_conj_of_mul_eq`］。
* 人手証明にあった Step 3（固有空間が 1 次元で、固有ベクトルは `v_{±,μ}` の `ℂ^×` 倍に限ること）は後段で使われないので、
  本文から参照用ノート `claims_unused_by_chapter_goals_not_adopted` へ退避されている。形式化していない。

人手証明と同じく `γ_2 = 0` の場合分けは無い。`gamma_2_theta_tilde_nonzero`
（`Ising2D.gamma2_thetaTilde_ne_zero`）が無条件だからである。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexConjugateTimesSelf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionRealTwo
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRelationGamma2TildeAllParts
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionVpmThetaTilde
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionGamma1Gamma2OfThetaTilde
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionCheckFermi
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNonzeroKernelIffDetZeroTwoByTwo
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTwoSidedInverseOfTwoByTwo
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatColumnwise
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimColumnMatrixTimesDiagonalMatrix
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesDifference
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesPower
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimSumPlusAndMinusDifferenceInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfComplexNumberIsProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexInverse
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal

namespace Ising2D

open Matrix

variable (K : IsingConst) (θ : ℝ)

/-! ## 固有値（人手証明 `eigenvector_of_A_theta_tilde` の `λ_{±,μ}`） -/

/-- 人手証明の `λ_{+,μ} = γ_1(θ~_μ) + |γ_2(θ~_μ)|`（実数値）。 -/
noncomputable def lambdaPlusR : ℝ := gamma1R K θ + absGamma2 K θ

/-- 人手証明の `λ_{-,μ} = γ_1(θ~_μ) - |γ_2(θ~_μ)|`（実数値）。 -/
noncomputable def lambdaMinusR : ℝ := gamma1R K θ - absGamma2 K θ

/-- **人手証明 `def_lambda_pm_theta_tilde` の固有値の式**: `λ_+ = γ_1 + |γ_2|`。 -/
theorem lambdaPlusR_eq_gamma1R_add_absGamma2 :
    lambdaPlusR K θ = gamma1R K θ + absGamma2 K θ := rfl

/-- **人手証明 `def_lambda_pm_theta_tilde` の固有値の式**: `λ_- = γ_1 - |γ_2|`。 -/
theorem lambdaMinusR_eq_gamma1R_sub_absGamma2 :
    lambdaMinusR K θ = gamma1R K θ - absGamma2 K θ := rfl

/-- `λ_{±,μ}` は**実数**である（人手証明の statement の `∈ ℝ`）。 -/
theorem lambdaPlusR_ofReal :
    ((lambdaPlusR K θ : ℝ) : ℂ) = gamma1 K θ + ((absGamma2 K θ : ℝ) : ℂ) := by
  rw [lambdaPlusR, gamma1_eq_ofReal, real_inclusion_add]  -- 実数の和の像は像の和（`real_inclusion_preserves_sum`）

theorem lambdaMinusR_ofReal :
    ((lambdaMinusR K θ : ℝ) : ℂ) = gamma1 K θ - ((absGamma2 K θ : ℝ) : ℂ) := by
  rw [lambdaMinusR, gamma1_eq_ofReal, real_inclusion_sub]  -- 実数の差の像は像の差（`real_inclusion_preserves_difference`）

/-! ## 固有ベクトル（人手証明 `eigenvector_of_A_theta_tilde` Step 2） -/

/-- **人手証明 Step 2**: `v_{+,μ} = (-r, b)` は固有値 `λ_{+,μ} = g_1 + r` の固有ベクトル。 -/
theorem AMat_mulVec_eigen_pos (M : ℕ) (μ : ℤ) :
    AMat K (thetaTilde M μ) *ᵥ ![-((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]
      = ((lambdaPlusR K (thetaTilde M μ) : ℝ) : ℂ) • ![-((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)] := by
  set g₁ := gamma1 K (thetaTilde M μ) with hg₁
  set a := gamma2 K (thetaTilde M μ) with ha
  set b := gamma2 K (-thetaTilde M μ) with hb₀
  set r : ℂ := ((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ)
  have hb : b = -star a := gamma2_neg_thetaTilde_eq K M μ
  have hr_norm : ‖a‖ = absGamma2 K (thetaTilde M μ) := by rw [ha, Complex.norm_def]; rfl
  rw [lambdaPlusR_ofReal]
  ext i
  fin_cases i
  · -- 第 1 成分
    calc (AMat K (thetaTilde M μ) *ᵥ ![-r, b]) 0
        = g₁ * (-r) + a * b := by
          -- `def_gamma1_gamma2_of_theta` と行列とベクトルの積の定義
          rw [AMat_thetaTilde_eq K M μ, Matrix.mulVec, dotProduct, Fin.sum_univ_two]; rfl
      _ = g₁ * (-r) + a * (-star a) := by rw [hb]  -- `relation_of_gamma_2_theta_tilde` (1)
      _ = -(g₁ * r) + a * (-star a) := by rw [mul_neg_eq_neg_mul_complex]
      _ = -(g₁ * r) + -(a * star a) := by rw [mul_neg_eq_neg_mul_complex]
      _ = -(g₁ * r) + -(star a * a) := by rw [complex_numbers_form_a_field_mul_comm a (star a)]
      _ = -(g₁ * r) + -(((‖a‖ ^ 2 : ℝ) : ℂ)) := by rw [complex_conjugate_times_self a]
      _ = -(g₁ * r) + -(((absGamma2 K (thetaTilde M μ)) ^ 2 : ℝ) : ℂ) := by rw [hr_norm]
      _ = -(g₁ * r) + -(((absGamma2 K (thetaTilde M μ)) * absGamma2 K (thetaTilde M μ) : ℝ) : ℂ) := by
            rw [square_of_real_number_is_product]
      _ = -(g₁ * r) + -(r * r) := by rw [← real_inclusion_mul]
      _ = -(g₁ * r) - r * r := by rw [← sub_eq_add_neg]
      _ = (g₁ + r) * (-r) := by                                               -- 分配律
          rw [complex_numbers_form_a_field_add_mul, mul_neg_eq_neg_mul_complex,
            mul_neg_eq_neg_mul_complex, sub_eq_add_neg]
      _ = ((g₁ + r) • ![-r, b]) 0 := rfl                                       -- `(v_+)_1 = -r`
  · -- 第 2 成分（`b = -ā` を使わない）
    calc (AMat K (thetaTilde M μ) *ᵥ ![-r, b]) 1
        = (-b) * (-r) + g₁ * b := by
          -- `def_gamma1_gamma2_of_theta` と行列とベクトルの積の定義
          rw [AMat_thetaTilde_eq K M μ, Matrix.mulVec, dotProduct, Fin.sum_univ_two]; rfl
      _ = -(b * (-r)) + g₁ * b := by rw [neg_mul_eq_neg_mul_complex]
                                                                  -- `negation_times_complex_is_negation_of_product_in_cc`
      _ = b * (-(-r)) + g₁ * b := by rw [mul_neg_eq_neg_mul_complex b (-r)]
                                                                  -- `complex_times_negation_is_negation_of_product_in_cc` を右辺から左辺へ
      _ = b * r + g₁ * b := by rw [complex_double_negation]       -- `double_negation_in_cc`
      _ = r * b + g₁ * b := by rw [complex_numbers_form_a_field_mul_comm b r]
                                                                  -- ℂ の乗法の可換律
      _ = (r + g₁) * b := (complex_numbers_form_a_field_add_mul r g₁ b).symm
                                                                  -- 分配律で `b` を括り出す
      _ = (g₁ + r) * b := by rw [complex_numbers_form_a_field_add_comm r g₁]
                                                                  -- ℂ の加法の交換律
      _ = ((g₁ + r) • ![-r, b]) 1 := rfl                          -- `λ_+ = g_1 + r`、`(v_+)_2 = b`

/-- **人手証明 Step 2**: `v_{-,μ} = (+r, b)` は固有値 `λ_{-,μ} = g_1 - r` の固有ベクトル。 -/
theorem AMat_mulVec_eigen_neg (M : ℕ) (μ : ℤ) :
    AMat K (thetaTilde M μ) *ᵥ ![((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]
      = ((lambdaMinusR K (thetaTilde M μ) : ℝ) : ℂ) • ![((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)] := by
  set g₁ := gamma1 K (thetaTilde M μ) with hg₁
  set a := gamma2 K (thetaTilde M μ) with ha
  set b := gamma2 K (-thetaTilde M μ) with hb₀
  set r : ℂ := ((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ)
  have hb : b = -star a := gamma2_neg_thetaTilde_eq K M μ
  have hr_norm : ‖a‖ = absGamma2 K (thetaTilde M μ) := by rw [ha, Complex.norm_def]; rfl
  rw [lambdaMinusR_ofReal]
  ext i
  fin_cases i
  · -- 第 1 成分
    calc (AMat K (thetaTilde M μ) *ᵥ ![r, b]) 0
        = g₁ * r + a * b := by
          -- `def_gamma1_gamma2_of_theta` と行列とベクトルの積の定義
          rw [AMat_thetaTilde_eq K M μ, Matrix.mulVec, dotProduct, Fin.sum_univ_two]; rfl
      _ = g₁ * r + a * (-star a) := by rw [hb]                      -- `b = -ā`
      _ = g₁ * r + -(a * star a) := by rw [mul_neg_eq_neg_mul_complex]
      _ = g₁ * r + -(star a * a) := by rw [complex_numbers_form_a_field_mul_comm a (star a)]
      _ = g₁ * r + -(((‖a‖ ^ 2 : ℝ) : ℂ)) := by rw [complex_conjugate_times_self a]
      _ = g₁ * r + -(((absGamma2 K (thetaTilde M μ)) ^ 2 : ℝ) : ℂ) := by rw [hr_norm]
      _ = g₁ * r + -(((absGamma2 K (thetaTilde M μ)) * absGamma2 K (thetaTilde M μ) : ℝ) : ℂ) := by
            rw [square_of_real_number_is_product]
      _ = g₁ * r + -(r * r) := by rw [← real_inclusion_mul]
      _ = g₁ * r - r * r := by rw [← sub_eq_add_neg]
      _ = (g₁ - r) * r := by                                                  -- 分配律
          rw [sub_eq_add_neg g₁ r, complex_numbers_form_a_field_add_mul,
            neg_mul_eq_neg_mul_complex, ← sub_eq_add_neg]
      _ = ((g₁ - r) • ![r, b]) 0 := rfl                                        -- `(v_-)_1 = +r`
  · -- 第 2 成分（`b = -ā` を使わない）
    calc (AMat K (thetaTilde M μ) *ᵥ ![r, b]) 1
        = (-b) * r + g₁ * b := by
          -- `def_gamma1_gamma2_of_theta` と行列とベクトルの積の定義
          rw [AMat_thetaTilde_eq K M μ, Matrix.mulVec, dotProduct, Fin.sum_univ_two]; rfl
      _ = -(b * r) + g₁ * b := by rw [neg_mul_eq_neg_mul_complex]
                                                                  -- `negation_times_complex_is_negation_of_product_in_cc`
      _ = b * (-r) + g₁ * b := by rw [mul_neg_eq_neg_mul_complex b r]
                                                                  -- `complex_times_negation_is_negation_of_product_in_cc` を右辺から左辺へ
      _ = (-r) * b + g₁ * b := by rw [complex_numbers_form_a_field_mul_comm b (-r)]
                                                                  -- ℂ の乗法の可換律
      _ = (-r + g₁) * b := (complex_numbers_form_a_field_add_mul (-r) g₁ b).symm
                                                                  -- 分配律で `b` を括り出す
      _ = (g₁ - r) * b := by rw [complex_numbers_form_a_field_add_comm (-r) g₁, ← sub_eq_add_neg]
                                                                  -- ℂ の加法の交換律（`g_1 + (-r) = g_1 - r`）
      _ = ((g₁ - r) • ![r, b]) 1 := rfl                           -- `λ_- = g_1 - r`、`(v_-)_2 = b`

/-- **人手証明 Step 2**: `b ≠ 0` より `v_{+,μ} = (-r, b) ≠ 0`。 -/
theorem eigenvector_pos_ne_zero (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    ![-((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ), gamma2 P.const (-thetaTilde M μ)] ≠ 0 := by
  intro h
  exact gamma2_neg_thetaTilde_ne_zero P hM μ (by simpa using congrFun h 1)

/-- **人手証明 Step 2**: `b ≠ 0` より `v_{-,μ} = (+r, b) ≠ 0`。 -/
theorem eigenvector_neg_ne_zero (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    ![((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ), gamma2 P.const (-thetaTilde M μ)] ≠ 0 := by
  intro h
  exact gamma2_neg_thetaTilde_ne_zero P hM μ (by simpa using congrFun h 1)

/-- `scalar_multiple_factors_out_of_right_factor`（`p → 1`。数ベクトルを 1 列の行列と読む）。 -/
private theorem AMat_mulVec_scalar_multiple (A : Matrix (Fin 2) (Fin 2) ℂ) (c : ℂ) (v : Fin 2 → ℂ) :
    A *ᵥ (c • v) = c • (A *ᵥ v) :=
  funext fun i => congrFun (congrFun (mul_smul_matrix c A (vecToColumn v)) i) 0

/-- **人手証明 Step 2**: `c` 倍しても固有ベクトルである（`v_{+,μ}` の側）。 -/
theorem AMat_mulVec_smul_eigen_pos (M : ℕ) (μ : ℤ) (c : ℂ) :
    AMat K (thetaTilde M μ) *ᵥ (c • ![-((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)])
      = ((lambdaPlusR K (thetaTilde M μ) : ℝ) : ℂ) • (c • ![-((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]) :=
  calc AMat K (thetaTilde M μ) *ᵥ (c • ![-((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)])
      = c • (AMat K (thetaTilde M μ) *ᵥ ![-((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]) :=
        AMat_mulVec_scalar_multiple _ _ _                   -- `scalar_multiple_factors_out_of_right_factor`（`p → 1`）
    _ = c • (((lambdaPlusR K (thetaTilde M μ) : ℝ) : ℂ) • ![-((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]) := by
        rw [AMat_mulVec_eigen_pos K M μ]                     -- `A(θ)v = λv` の代入
    _ = ((lambdaPlusR K (thetaTilde M μ) : ℝ) : ℂ) • (c • ![-((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]) :=
        vec_smul_comm_by_components _ _ _                                -- 積の可換性とスカラー倍の結合

/-- **人手証明 Step 2**: `c` 倍しても固有ベクトルである（`v_{-,μ}` の側）。 -/
theorem AMat_mulVec_smul_eigen_neg (M : ℕ) (μ : ℤ) (c : ℂ) :
    AMat K (thetaTilde M μ) *ᵥ (c • ![((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)])
      = ((lambdaMinusR K (thetaTilde M μ) : ℝ) : ℂ) • (c • ![((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]) :=
  calc AMat K (thetaTilde M μ) *ᵥ (c • ![((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)])
      = c • (AMat K (thetaTilde M μ) *ᵥ ![((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]) :=
        AMat_mulVec_scalar_multiple _ _ _                   -- `scalar_multiple_factors_out_of_right_factor`（`p → 1`）
    _ = c • (((lambdaMinusR K (thetaTilde M μ) : ℝ) : ℂ) • ![((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]) := by
        rw [AMat_mulVec_eigen_neg K M μ]                     -- `A(θ)v = λv` の代入
    _ = ((lambdaMinusR K (thetaTilde M μ) : ℝ) : ℂ) • (c • ![((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]) :=
        vec_smul_comm_by_components _ _ _                                -- 積の可換性とスカラー倍の結合

/-- 体 `ℂ` は零因子を持たない（`complex_numbers_form_a_field` の乗法の逆元・結合律・可換律・単位元）。 -/
private theorem eigen_complex_no_zero_divisors (z w : ℂ) (hz : z ≠ 0) (h : z * w = 0) : w = 0 := by
  obtain ⟨y, _, hy⟩ := complex_numbers_form_a_field_chain_exists_inv z hz
  calc w = 1 * w := (complex_numbers_form_a_field_one_mul w).symm
    _ = (y * z) * w := by rw [hy]
    _ = y * (z * w) := complex_numbers_form_a_field_mul_assoc _ _ _
    _ = y * 0 := by rw [h]
    _ = 0 := by complex_by_components

/-- `c ≠ 0`、`v ≠ 0` ならば `cv ≠ 0`（`v_k ≠ 0` となる成分 `k` で `(cv)_k = c v_k ≠ 0`）。 -/
private theorem eigen_smul_ne_zero {c : ℂ} {v : Fin 2 → ℂ} (hc : c ≠ 0) (hv : v ≠ 0) : c • v ≠ 0 := fun h =>
  hv (funext fun k => eigen_complex_no_zero_divisors c (v k) hc (congrFun h k))

/-- **人手証明の statement**: `c ∈ ℂ^×` について `c v_{+,μ}` は `A(θ~_μ)` の `λ_{+,μ}` に属する固有ベクトル
（`def_eigenvector`）。`c v_{+,μ} ≠ 0` は `c ≠ 0` と `eigenvector_pos_ne_zero`、`A(c v_+) = λ_+ (c v_+)` は
`AMat_mulVec_smul_eigen_pos` による。 -/
theorem isEigenvector_smul_eigen_pos (P : IsingParam) {M : ℕ} (hM : M ≠ 0)
    (hM2 : 2 ≤ M) (μ : ℤ) (hμ : CheckIndex M μ) {c : ℂ} (hc : c ≠ 0) :
    IsEigenvector (AMat P.const (thetaTilde M μ)) ((lambdaPlusR P.const (thetaTilde M μ) : ℝ) : ℂ)
      (vPlusThetaTilde P M hM2 μ hμ (Units.mk0 c hc)) := by
  exact ⟨eigen_smul_ne_zero hc (eigenvector_pos_ne_zero P hM μ), AMat_mulVec_smul_eigen_pos P.const M μ c⟩

/-- **人手証明の statement**: `c ∈ ℂ^×` について `c v_{-,μ}` は `A(θ~_μ)` の `λ_{-,μ}` に属する固有ベクトル
（`def_eigenvector`）。 -/
theorem isEigenvector_smul_eigen_neg (P : IsingParam) {M : ℕ} (hM : M ≠ 0)
    (hM2 : 2 ≤ M) (μ : ℤ) (hμ : CheckIndex M μ) {c : ℂ} (hc : c ≠ 0) :
    IsEigenvector (AMat P.const (thetaTilde M μ)) ((lambdaMinusR P.const (thetaTilde M μ) : ℝ) : ℂ)
      (vMinusThetaTilde P M hM2 μ hμ (Units.mk0 c hc)) := by
  exact ⟨eigen_smul_ne_zero hc (eigenvector_neg_ne_zero P hM μ), AMat_mulVec_smul_eigen_neg P.const M μ c⟩

/-! ## 対角化（人手証明 `diagonalization_check_P_D`） -/

/-- **人手証明の `P̌_μ`**（正規化 `c = 1/(2√M γ_2(-θ~_μ))` を代入した明示形）。 -/
noncomputable def checkPmat (K : IsingConst) (M : ℕ) (μ : ℤ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![-((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ) /
        (2 * sqrtM M * gamma2 K (-thetaTilde M μ)),
      ((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ) /
        (2 * sqrtM M * gamma2 K (-thetaTilde M μ));
    1 / (2 * sqrtM M), 1 / (2 * sqrtM M)]

/-- **人手証明の `Ď_μ = diag(λ_{+,μ}, λ_{-,μ})`**。 -/
noncomputable def checkDmat (K : IsingConst) (M : ℕ) (μ : ℤ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![((lambdaPlusR K (thetaTilde M μ) : ℝ) : ℂ), 0;
    0, ((lambdaMinusR K (thetaTilde M μ) : ℝ) : ℂ)]

/-- **`def_check_P_mu`**: `M_col ≥ 2` と `μ ∈ checkM` のもとで定める
`P̌_μ`。分母の非零性は `checkU_ne_zero`・`checkD_ne_zero` で確認する。 -/
noncomputable def checkPmatOfCheckIndex (P : IsingParam) {M : ℕ}
    (_hM2 : 2 ≤ M) (μ : ℤ) (_hμ : CheckIndex M μ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![-((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ) /
        (2 * sqrtM M * gamma2 P.const (-thetaTilde M μ)),
      ((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ) /
        (2 * sqrtM M * gamma2 P.const (-thetaTilde M μ));
    1 / (2 * sqrtM M), 1 / (2 * sqrtM M)]

/-- **`def_check_D_mu`**: `M_col ≥ 2` と `μ ∈ checkM` のもとで
実固有値を複素成分へ含めた対角行列 `Ď_μ`。 -/
noncomputable def checkDmatOfCheckIndex (P : IsingParam) {M : ℕ}
    (_hM2 : 2 ≤ M) (μ : ℤ) (_hμ : CheckIndex M μ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![((lambdaPlusR P.const (thetaTilde M μ) : ℝ) : ℂ), 0;
    0, ((lambdaMinusR P.const (thetaTilde M μ) : ℝ) : ℂ)]

/-- `P̌_μ` の本文の定義と、後段で使う成分式が一致する。 -/
theorem checkPmatOfCheckIndex_eq (P : IsingParam) {M : ℕ}
    (hM2 : 2 ≤ M) (μ : ℤ) (hμ : CheckIndex M μ) :
    checkPmatOfCheckIndex P hM2 μ hμ = checkPmat P.const M μ := rfl

/-- `Ď_μ` の本文の定義と、後段で使う成分式が一致する。 -/
theorem checkDmatOfCheckIndex_eq (P : IsingParam) {M : ℕ}
    (hM2 : 2 ≤ M) (μ : ℤ) (hμ : CheckIndex M μ) :
    checkDmatOfCheckIndex P hM2 μ hμ = checkDmat P.const M μ := rfl

/-- 人手証明の任意定数の選択 `c := 1/(2√M b)`（`1_ℂ/d`、`d := u b`、`u := 2_ℂ s`、`s := (√M)_ℂ`）。 -/
noncomputable def checkC (K : IsingConst) (M : ℕ) (μ : ℤ) : ℂ :=
  1 / (2 * sqrtM M * gamma2 K (-thetaTilde M μ))

/-- **人手証明 Step 1**: `u = 2_ℂ s ∈ ℂ^×`（`2_ℂ = (2,0) ≠ 0_ℂ`・`s ≠ 0_ℂ` と `multiplicative_group_of_cc` の群の積）。 -/
theorem checkU_ne_zero {M : ℕ} (hM : M ≠ 0) : (2 : ℂ) * sqrtM M ≠ 0 :=
  multiplicative_group_of_cc_chain_mul_ne_zero _ _ complex_two_ne_zero_by_re (sqrtM_ne_zero hM)

/-- **人手証明 Step 1**: `d = u b ∈ ℂ^×`（`b ≠ 0_ℂ` と `multiplicative_group_of_cc` の群の積）。 -/
theorem checkD_ne_zero (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    (2 : ℂ) * sqrtM M * gamma2 P.const (-thetaTilde M μ) ≠ 0 := by
  have ha : gamma2 P.const (thetaTilde M μ) ≠ 0 := gamma2_thetaTilde_ne_zero P hM μ
  have hb : gamma2 P.const (-thetaTilde M μ) ≠ 0 := by
    rw [gamma2_neg_thetaTilde_eq]
    -- `-\overline{z}` の成分は `(-x, y)` なので、`z ≠ 0` なら `0` でない
    intro h0
    have him : -(-(gamma2 P.const (thetaTilde M μ)).im) = 0 := congrArg Complex.im h0
    exact ha (Complex.ext (neg_eq_zero.mp (congrArg Complex.re h0)) (by linarith : (gamma2 P.const (thetaTilde M μ)).im = 0))
  exact multiplicative_group_of_cc_chain_mul_ne_zero _ _ (checkU_ne_zero hM) hb

/-- **人手証明 Step 1**: `c = 1_ℂ/d = 1_ℂ d^{-1} = d^{-1}`（3 行）。仮定 `hdne` は同じ Step 1 の `d ∈ ℂ^×`（`checkD_ne_zero`）である。 -/
theorem checkC_eq_inv (K : IsingConst) (M : ℕ) (μ : ℤ)
    (hdne : 2 * sqrtM M * gamma2 K (-thetaTilde M μ) ≠ 0) :
    checkC K M μ = (2 * sqrtM M * gamma2 K (-thetaTilde M μ))⁻¹ := by
  set d : ℂ := 2 * sqrtM M * gamma2 K (-thetaTilde M μ) with hd
  calc checkC K M μ
      = 1 / d := rfl                    -- 1 行目: `c` の定義
    _ = 1 * d⁻¹ := complex_div_eq_mul_inv 1 d hdne -- 2 行目: `def_complex_quotient`（`z → 1_ℂ`, `w → d`）
    _ = d⁻¹ := complex_numbers_form_a_field_one_mul _                -- 3 行目: `complex_numbers_form_a_field` の積の単位元

/-- `multiplicative_group_of_cc` の逆元の存在と表示から、`z ∈ ℂˣ` なら `z⁻¹ ∈ ℂˣ`。 -/
private theorem complex_inv_ne_zero_from_mul_group (z : ℂ) (hz : z ≠ 0) : z⁻¹ ≠ 0 := by
  obtain ⟨a, b⟩ := z
  rw [multiplicative_group_of_cc_chain_inv_eq a b hz]
  exact (multiplicative_group_of_cc_chain_inverse a b hz).2.2

/-- **人手証明 Step 1**: `c ∈ ℂ^×`（`c = d^{-1}` は `multiplicative_group_of_cc` の逆元）。 -/
theorem checkC_ne_zero (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    checkC P.const M μ ≠ 0 := by
  rw [checkC_eq_inv _ _ _ (checkD_ne_zero P hM μ)]
  exact complex_inv_ne_zero_from_mul_group _ (checkD_ne_zero P hM μ)

/-- **人手証明 Step 2 の第 1 成分の鎖**: `x ∈ ℂ` について `c x = x/d`（5 行）。
仮定 `hdne` は Step 1 の `d ∈ ℂ^×`（商 `1_ℂ/d`・`x/d` の定義域。`checkD_ne_zero`）である。 -/
theorem checkC_mul (K : IsingConst) (M : ℕ) (μ : ℤ) (x : ℂ)
    (hdne : 2 * sqrtM M * gamma2 K (-thetaTilde M μ) ≠ 0) :
    checkC K M μ * x = x / (2 * sqrtM M * gamma2 K (-thetaTilde M μ)) := by
  set d : ℂ := 2 * sqrtM M * gamma2 K (-thetaTilde M μ) with hd
  calc checkC K M μ * x
      = 1 / d * x := rfl                    -- 1 行目: `c` の定義
    _ = (1 * d⁻¹) * x := by
        rw [complex_div_eq_mul_inv 1 d hdne]               -- 2 行目: `def_complex_quotient`（`z → 1_ℂ`, `w → d`）
    _ = d⁻¹ * x := by
        rw [complex_numbers_form_a_field_one_mul]                        -- 3 行目: `complex_numbers_form_a_field` の積の単位元
    _ = x * d⁻¹ := by
        rw [complex_numbers_form_a_field_mul_comm]                       -- 4 行目: `complex_numbers_form_a_field` の積の可換律
    _ = x / d := by
        rw [← complex_div_eq_mul_inv x d hdne]             -- 5 行目: `def_complex_quotient`（`z → x`, `w → d`）を右辺から左辺へ

/-- **人手証明 Step 2 の第 2 成分**: `c b = 1/(2√M)`（13 行。`u := 2_ℂ s`、`d := u b`）。 -/
theorem checkC_mul_b (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    checkC P.const M μ * gamma2 P.const (-thetaTilde M μ) = 1 / (2 * sqrtM M) := by
  set b : ℂ := gamma2 P.const (-thetaTilde M μ) with hb
  set u : ℂ := 2 * sqrtM M with hu
  set d : ℂ := u * b with hd
  have hu0 : u ≠ 0 := checkU_ne_zero hM
  have hd0 : d ≠ 0 := checkD_ne_zero P hM μ
  calc checkC P.const M μ * b
      = 1 / d * b := rfl                    -- 1 行目: `c` の定義
    _ = (1 * d⁻¹) * b := by
        rw [complex_div_eq_mul_inv 1 d hd0]               -- 2 行目: `def_complex_quotient`（`z → 1_ℂ`, `w → d`）
    _ = d⁻¹ * b := by
        rw [complex_numbers_form_a_field_one_mul]                        -- 3 行目: `complex_numbers_form_a_field` の積の単位元
    _ = 1 * (d⁻¹ * b) := by
        rw [complex_numbers_form_a_field_one_mul]                        -- 4 行目: `complex_numbers_form_a_field` の積の単位元を右辺から左辺へ
    _ = (u⁻¹ * u) * (d⁻¹ * b) := by
        rw [complex_inv_mul_cancel u hu0]          -- 5 行目: `multiplicative_group_of_cc` の逆元（`u ∈ ℂ^×`）を右辺から左辺へ
    _ = u⁻¹ * (u * (d⁻¹ * b)) := by
        rw [complex_numbers_form_a_field_mul_assoc u⁻¹ u]                -- 6 行目: `complex_numbers_form_a_field` の積の結合律
    _ = u⁻¹ * ((u * d⁻¹) * b) := by
        rw [← complex_numbers_form_a_field_mul_assoc u d⁻¹ b]            -- 7 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = u⁻¹ * ((d⁻¹ * u) * b) := by
        rw [complex_numbers_form_a_field_mul_comm u d⁻¹]                 -- 8 行目: `complex_numbers_form_a_field` の積の可換律
    _ = u⁻¹ * (d⁻¹ * (u * b)) := by
        rw [complex_numbers_form_a_field_mul_assoc d⁻¹ u b]              -- 9 行目: `complex_numbers_form_a_field` の積の結合律
    _ = u⁻¹ * (d⁻¹ * d) := rfl              -- 10 行目: `d` の定義を右辺から左辺へ
    _ = u⁻¹ * 1 := by
        rw [complex_inv_mul_cancel d hd0]          -- 11 行目: `multiplicative_group_of_cc` の逆元（`d ∈ ℂ^×`）
    _ = 1 * u⁻¹ := by
        rw [complex_numbers_form_a_field_mul_comm]                       -- 12 行目: `complex_numbers_form_a_field` の積の可換律
    _ = 1 / u := by
        rw [← complex_div_eq_mul_inv 1 u hu0]             -- 13 行目: `def_complex_quotient`（`z → 1_ℂ`, `w → u`）を右辺から左辺へ

/-- **人手証明 Step 2**: `P̌_μ` の第 1 列は `v_{+,μ} = c(-r, b)` である
（第 1 成分は `checkC_mul` を `x → -r_ℂ` に、第 2 成分は `checkC_mul_b`）。 -/
theorem checkPmat_col_pos (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    (fun k => checkPmat P.const M μ k 0)
      = checkC P.const M μ
          • ![-((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ), gamma2 P.const (-thetaTilde M μ)] := by
  ext k
  fin_cases k
  · simp only [Pi.smul_apply, smul_eq_mul]
    rw [checkC_mul _ _ _ _ (checkD_ne_zero P hM μ)]
    rfl
  · show (1 : ℂ) / (2 * sqrtM M) = checkC P.const M μ * gamma2 P.const (-thetaTilde M μ)
    rw [checkC_mul_b P hM μ]

/-- **人手証明 Step 2**: `P̌_μ` の第 2 列は `v_{-,μ} = c(+r, b)` である
（第 1 成分は `checkC_mul` を `x → r_ℂ` に、第 2 成分は `checkC_mul_b`）。 -/
theorem checkPmat_col_neg (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    (fun k => checkPmat P.const M μ k 1)
      = checkC P.const M μ
          • ![((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ), gamma2 P.const (-thetaTilde M μ)] := by
  ext k
  fin_cases k
  · simp only [Pi.smul_apply, smul_eq_mul]
    rw [checkC_mul _ _ _ _ (checkD_ne_zero P hM μ)]
    rfl
  · show (1 : ℂ) / (2 * sqrtM M) = checkC P.const M μ * gamma2 P.const (-thetaTilde M μ)
    rw [checkC_mul_b P hM μ]

/-- 人手証明 Step 2 の `v_{+,μ}`・`v_{-,μ}` を並べた列の族（第 `k` 列が `v_{±,μ} = c(∓r, b)`）。 -/
noncomputable def checkCols (K : IsingConst) (M : ℕ) (μ : ℤ) : Fin 2 → Fin 2 → ℂ :=
  ![checkC K M μ • ![-((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)],
    checkC K M μ • ![((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]]

/-- **人手証明 Step 2 の前置き**: `P̌_μ = [v_{+,μ} v_{-,μ}]`（`mat_columnwise` の列に並べた行列。両辺の `(j, k)` 成分は
`checkPmat_col_pos`・`checkPmat_col_neg` で一致する）。 -/
theorem checkPmat_eq_cols (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    checkPmat P.const M μ = Matrix.of (fun j k => checkCols P.const M μ k j) := by
  ext j k
  fin_cases k
  · exact congrFun (checkPmat_col_pos P hM μ) j
  · exact congrFun (checkPmat_col_neg P hM μ) j

/-- **人手証明 Step 2 の前置き**: `Ď_μ` は対角行列（`def_diagonal_matrix`。非対角成分が `0`）。
対角成分 `(Ď_μ)_{11} = λ_{+,μ}`・`(Ď_μ)_{22} = λ_{-,μ}` は `checkDmat` の定義そのもの（`rfl`）である。 -/
theorem checkDmat_offdiag (K : IsingConst) (M : ℕ) (μ : ℤ) :
    ∀ k l, k ≠ l → checkDmat K M μ k l = 0 := by
  intro k l hkl
  fin_cases k <;> fin_cases l
  · exact absurd rfl hkl
  · rfl
  · rfl
  · exact absurd rfl hkl

/-- 人手証明 Step 2 の `λ_{+,μ}`・`λ_{-,μ}` を並べた族（`(λ_{±,μ})_ℂ`）。 -/
noncomputable def checkLambdas (K : IsingConst) (M : ℕ) (μ : ℤ) : Fin 2 → ℂ :=
  ![((lambdaPlusR K (thetaTilde M μ) : ℝ) : ℂ), ((lambdaMinusR K (thetaTilde M μ) : ℝ) : ℂ)]

/-- **人手証明 Step 2 の 3 行目**: `eigenvector_of_A_theta_tilde` を 2 列へ同時適用した
`[A v_{+,μ}  A v_{-,μ}] = [λ_{+,μ} v_{+,μ}  λ_{-,μ} v_{-,μ}]`。
人手どおり、Step 1 の `c ∈ ℂ^×`（`checkC_ne_zero`）で statement の「`c v_{±,μ}` は固有ベクトル」
（`isEigenvector_smul_eigen_pos`・`isEigenvector_smul_eigen_neg`）を当て、固有ベクトルの定義（`def_eigenvector`）の
`A(c v_±) = λ_± (c v_±)` を取り出す。 -/
theorem AMat_mulVec_checkCols (P : IsingParam) {M : ℕ} (hM : M ≠ 0)
    (hM2 : 2 ≤ M) (μ : ℤ) (hμ : CheckIndex M μ) :
    Matrix.of (fun i k => (AMat P.const (thetaTilde M μ) *ᵥ checkCols P.const M μ k) i)
      = Matrix.of (fun i k => (checkLambdas P.const M μ k • checkCols P.const M μ k) i) := by
  ext i k
  fin_cases k
  · exact congrFun (isEigenvector_smul_eigen_pos P hM hM2 μ hμ
      (checkC_ne_zero P hM μ)).2 i
  · exact congrFun (isEigenvector_smul_eigen_neg P hM hM2 μ hμ
      (checkC_ne_zero P hM μ)).2 i

/-- **人手証明 Step 2**: `A(θ~_μ) P̌_μ = P̌_μ Ď_μ`（6 行。人手と 1 段ずつの `calc`）。 -/
theorem AMat_mul_checkPmat (P : IsingParam) {M : ℕ} (hM : M ≠ 0)
    (hM2 : 2 ≤ M) (μ : ℤ) (hμ : CheckIndex M μ) :
    AMat P.const (thetaTilde M μ) * checkPmat P.const M μ
      = checkPmat P.const M μ * checkDmat P.const M μ := by
  calc AMat P.const (thetaTilde M μ) * checkPmat P.const M μ
      = AMat P.const (thetaTilde M μ) * Matrix.of (fun j k => checkCols P.const M μ k j) := by
        rw [checkPmat_eq_cols P hM μ]           -- 1 行目: `P̌_μ = [v_{+,μ} v_{-,μ}]`
    _ = Matrix.of (fun i k => (AMat P.const (thetaTilde M μ) *ᵥ checkCols P.const M μ k) i) :=
        matrix_mul_columns _ _                  -- 2 行目: `mat_columnwise`（`m, n, p → 2`）
    _ = Matrix.of (fun i k => (checkLambdas P.const M μ k • checkCols P.const M μ k) i) :=
        AMat_mulVec_checkCols P hM hM2 μ hμ      -- 3 行目: `eigenvector_of_A_theta_tilde` を 2 列へ同時適用
    _ = Matrix.of (fun i k => (checkDmat P.const M μ k k • checkCols P.const M μ k) i) := by
        ext i k
        fin_cases k <;> rfl                     -- 4 行目: `Ď_μ` の定義（`(Ď_μ)_{kk} = λ_{±,μ}`）を右辺から左辺へ
    _ = Matrix.of (fun j k => checkCols P.const M μ k j) * checkDmat P.const M μ :=
        (cols_mul_diagonal_matrix _ _ (checkDmat_offdiag P.const M μ)).symm
                                                -- 5 行目: `column_matrix_times_diagonal_matrix_scales_columns`
                                                --   （`n, p → 2`、`D → Ď_μ`）を右辺から左辺へ
    _ = checkPmat P.const M μ * checkDmat P.const M μ := by
        rw [checkPmat_eq_cols P hM μ]           -- 6 行目: `P̌_μ = [v_{+,μ} v_{-,μ}]` を右辺から左辺へ

/-- 本文の前提で定義した対角化行列を使う `A(θ̃_μ) P̌_μ = P̌_μ Ď_μ`。 -/
theorem AMat_mul_checkPmatOfCheckIndex (P : IsingParam) {M : ℕ}
    (hM2 : 2 ≤ M) (μ : ℤ) (hμ : CheckIndex M μ) :
    AMat P.const (thetaTilde M μ) * checkPmatOfCheckIndex P hM2 μ hμ =
      checkPmatOfCheckIndex P hM2 μ hμ * checkDmatOfCheckIndex P hM2 μ hμ := by
  have hM : M ≠ 0 := by omega
  simpa only [checkPmatOfCheckIndex_eq, checkDmatOfCheckIndex_eq] using
    AMat_mul_checkPmat P hM hM2 μ hμ

/-- **人手証明 Step 3 の前置き (a)**: `s s = ℓ`（`s := (√M)_ℂ`、`ℓ := (ι_{ℤ→ℝ}(M))_ℂ`。5 行）。
Lean の `ℓ` は `ℕ` からの直接のキャスト `(M : ℂ)` なので、5 行目は人手の「`ℓ` の定義」を、
`ℝ` を経る合成 `((M : ℝ) : ℂ)` と直接のキャストの一致 `Complex.ofReal_natCast` の 1 段で受ける。 -/
theorem sqrtM_mul_sqrtM (M : ℕ) : sqrtM M * sqrtM M = (M : ℂ) := by
  calc sqrtM M * sqrtM M
      = ((Real.sqrt M : ℝ) : ℂ) * ((Real.sqrt M : ℝ) : ℂ) := rfl
                                        -- 1 行目: `s` の定義
    _ = ((Real.sqrt M * Real.sqrt M : ℝ) : ℂ) := real_inclusion_mul _ _
                                        -- 2 行目: `real_inclusion_preserves_product`（`a, b → √M`）
    _ = ((Real.sqrt M ^ 2 : ℝ) : ℂ) := by rw [square_of_real_number_is_product]
                                        -- 3 行目: `square_of_real_number_is_product`（`r → √M`）を右辺から左辺へ
    _ = (((M : ℝ)) : ℂ) := by rw [(real_sqrt_nonneg_and_sq _ (inclusion_zz_to_rr_zero.symm.trans_le (inclusion_zz_to_rr_is_monotone_natCast 0 M (Nat.zero_le _)))).2]
                                        -- 4 行目: `definition_of_sqrt_r_positive` の `y^2 = x`
    _ = (M : ℂ) := Complex.ofReal_natCast M
                                        -- 5 行目: `ℓ` の定義（`ι_{ℤ→ℝ}` と `inclusion_rr_to_cc` の合成）

/-- **人手証明 Step 3 の前置き (b)**: `ℓ ∈ ℂ^×`（(a) の `ℓ = s s` と `s ∈ ℂ^×`、`multiplicative_group_of_cc` の群の積）。 -/
theorem checkM_ne_zero {M : ℕ} (hM : M ≠ 0) : (M : ℂ) ≠ 0 := by
  rw [← sqrtM_mul_sqrtM M]
  exact multiplicative_group_of_cc_chain_mul_ne_zero _ _ (sqrtM_ne_zero hM) (sqrtM_ne_zero hM)

/-- **人手証明 Step 3 の前置き (b)**: `q := (2_ℂ ℓ) b ∈ ℂ^×`（`multiplicative_group_of_cc` の群の積）。 -/
theorem checkW_ne_zero (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    2 * (M : ℂ) * gamma2 P.const (-thetaTilde M μ) ≠ 0 :=
  multiplicative_group_of_cc_chain_mul_ne_zero _ _
    (multiplicative_group_of_cc_chain_mul_ne_zero _ _ complex_two_ne_zero_by_re (checkM_ne_zero hM))
    (gamma2_neg_thetaTilde_ne_zero P hM μ)

/-- **人手証明 Step 3 の前置き (c)**: `1_ℂ + 1_ℂ = 2_ℂ`（4 行）。 -/
theorem one_add_one_eq_two_complex : (1 : ℂ) + 1 = 2 := by
  calc (1 : ℂ) + 1
      = ((1 : ℝ) : ℂ) + ((1 : ℝ) : ℂ) := by rw [Complex.ofReal_one]
                                        -- 1 行目: `inclusion_rr_to_cc` の略記 `1_ℂ = (1)_ℂ` を 2 か所へ
    _ = ((1 + 1 : ℝ) : ℂ) := real_inclusion_add 1 1
                                        -- 2 行目: `real_inclusion_preserves_sum`（`a, b → 1`）
    _ = ((2 : ℝ) : ℂ) := by rw [← real_two_eq_one_add_one]
                                        -- 3 行目: `def_real_two` を右辺から左辺へ
    _ = 2 := complex_two_eq_ofReal_two.symm
                                        -- 4 行目: `2_ℂ = (2_ℝ)_ℂ`

/-- **人手証明 Step 3 の前置き (d)**: `d u = 2_ℂ q`（`u := 2_ℂ s`、`d := u b`、`q := (2_ℂ ℓ) b`。12 行）。 -/
theorem checkD_mul_checkU (K : IsingConst) (M : ℕ) (μ : ℤ) :
    (2 * sqrtM M * gamma2 K (-thetaTilde M μ)) * (2 * sqrtM M)
      = 2 * (2 * (M : ℂ) * gamma2 K (-thetaTilde M μ)) := by
  set s : ℂ := sqrtM M with hs
  set b : ℂ := gamma2 K (-thetaTilde M μ) with hb
  set u : ℂ := 2 * s with hu
  set d : ℂ := u * b with hd
  set q : ℂ := 2 * (M : ℂ) * b with hq
  calc d * u
      = (u * b) * u := by rw [hd]               -- 1 行目: `d` の定義
    _ = u * (b * u) := complex_numbers_form_a_field_mul_assoc _ _ _          -- 2 行目: 積の結合律
    _ = u * (u * b) := by rw [complex_numbers_form_a_field_mul_comm b u]     -- 3 行目: 積の可換律
    _ = (u * u) * b := (complex_numbers_form_a_field_mul_assoc _ _ _).symm   -- 4 行目: 積の結合律を右辺から左辺へ
    _ = ((2 * s) * (2 * s)) * b := by rw [hu]   -- 5 行目: `u` の定義を 2 か所へ
    _ = (2 * (s * (2 * s))) * b := by rw [complex_numbers_form_a_field_mul_assoc (2 : ℂ) s (2 * s)]
                                                -- 6 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (2 * ((s * 2) * s)) * b := by rw [← complex_numbers_form_a_field_mul_assoc s (2 : ℂ) s]
                                                -- 7 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = (2 * ((2 * s) * s)) * b := by rw [complex_numbers_form_a_field_mul_comm s (2 : ℂ)]
                                                -- 8 行目: `complex_numbers_form_a_field` の積の可換律
    _ = (2 * (2 * (s * s))) * b := by rw [complex_numbers_form_a_field_mul_assoc (2 : ℂ) s s]
                                                -- 9 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (2 * (2 * (M : ℂ))) * b := by rw [hs, sqrtM_mul_sqrtM M]
                                                -- 10 行目: 前置き (a)
    _ = 2 * ((2 * (M : ℂ)) * b) := complex_numbers_form_a_field_mul_assoc _ _ _
                                                -- 11 行目: `complex_numbers_form_a_field` の積の結合律
    _ = 2 * q := by rw [hq]                     -- 12 行目: `q` の定義を右辺から左辺へ

/-- **人手証明 Step 3**: `det P̌_μ = (-ρ)/q = -|γ_2(θ~_μ)|/(2M γ_2(-θ~_μ))`。
人手の 29 行を順に辿る。 -/
theorem det_checkPmat (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    (checkPmat P.const M μ).det
      = -((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ) /
          (2 * (M : ℂ) * gamma2 P.const (-thetaTilde M μ)) := by
  have hdu := checkD_mul_checkU P.const M μ
  have hu0 : (2 : ℂ) * sqrtM M ≠ 0 := checkU_ne_zero hM
  have hd0 := checkD_ne_zero P hM μ
  have hq0 := checkW_ne_zero P hM μ
  set ρ : ℂ := ((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ) with hρ
  set u : ℂ := 2 * sqrtM M with hu
  set d : ℂ := u * gamma2 P.const (-thetaTilde M μ) with hd
  set q : ℂ := 2 * (M : ℂ) * gamma2 P.const (-thetaTilde M μ) with hq
  calc (checkPmat P.const M μ).det
      = (-ρ / d) * (1 / u) - (ρ / d) * (1 / u) :=
        Matrix.det_fin_two_of _ _ _ _
                                        -- 1 行目: `def_det_two_by_two`（`B → P̌_μ`）
    _ = ((-ρ) * d⁻¹) * (1 * u⁻¹) - (ρ * d⁻¹) * (1 * u⁻¹) := by
        rw [complex_div_eq_mul_inv (-ρ) d hd0, complex_div_eq_mul_inv ρ d hd0,
          complex_div_eq_mul_inv 1 u hu0] -- 2 行目: `def_complex_quotient` を 4 か所へ
    _ = ((-ρ) * d⁻¹) * u⁻¹ - (ρ * d⁻¹) * u⁻¹ := by
        simp only [complex_numbers_form_a_field_one_mul]             -- 3 行目: 積の単位元を 2 か所へ
    _ = (-ρ) * (d⁻¹ * u⁻¹) - ρ * (d⁻¹ * u⁻¹) := by
        rw [complex_numbers_form_a_field_mul_assoc (-ρ), complex_numbers_form_a_field_mul_assoc ρ]
                                        -- 4 行目: `complex_numbers_form_a_field` の積の結合律を 2 か所へ
    _ = (-ρ) * (d⁻¹ * u⁻¹) + -(ρ * (d⁻¹ * u⁻¹)) := sub_eq_add_neg _ _
                                        -- 5 行目: `def_complex_difference`
    _ = (-ρ) * (d⁻¹ * u⁻¹) + (-1) * (ρ * (d⁻¹ * u⁻¹)) := by
        rw [neg_one_mul]                -- 6 行目: `multiply_by_minus_one`
    _ = (-ρ) * (d⁻¹ * u⁻¹) + ((-1) * ρ) * (d⁻¹ * u⁻¹) := by
        rw [complex_numbers_form_a_field_mul_assoc (-1 : ℂ) ρ]       -- 7 行目: 積の結合律を右辺から左辺へ
    _ = (-ρ) * (d⁻¹ * u⁻¹) + (-ρ) * (d⁻¹ * u⁻¹) := by
        rw [neg_one_mul]                -- 8 行目: `multiply_by_minus_one` を右辺から左辺へ
    _ = 1 * ((-ρ) * (d⁻¹ * u⁻¹)) + 1 * ((-ρ) * (d⁻¹ * u⁻¹)) := by
        rw [complex_numbers_form_a_field_one_mul]                    -- 9 行目: 積の単位元を右辺から左辺へ 2 か所へ
    _ = (1 + 1) * ((-ρ) * (d⁻¹ * u⁻¹)) := (complex_numbers_form_a_field_add_mul _ _ _).symm
                                        -- 10 行目: `complex_numbers_form_a_field` の右からの分配律を右辺から左辺へ
    _ = 2 * ((-ρ) * (d⁻¹ * u⁻¹)) := by
        rw [one_add_one_eq_two_complex] -- 11 行目: 前置き (c)
    _ = (2 * (-ρ)) * (d⁻¹ * u⁻¹) := (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                                        -- 12 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = ((-ρ) * 2) * (d⁻¹ * u⁻¹) := by
        rw [complex_numbers_form_a_field_mul_comm (2 : ℂ) (-ρ)]      -- 13 行目: 積の可換律
    _ = (-ρ) * (2 * (d⁻¹ * u⁻¹)) := complex_numbers_form_a_field_mul_assoc _ _ _
                                        -- 14 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (-ρ) * (1 * (2 * (d⁻¹ * u⁻¹))) := by
        rw [complex_numbers_form_a_field_one_mul]                    -- 15 行目: 積の単位元を右辺から左辺へ
    _ = (-ρ) * ((q⁻¹ * q) * (2 * (d⁻¹ * u⁻¹))) := by
        rw [complex_inv_mul_cancel q hq0]        -- 16 行目: `multiplicative_group_of_cc` の逆元（`q ∈ ℂ^×`）を右辺から左辺へ
    _ = (-ρ) * (q⁻¹ * (q * (2 * (d⁻¹ * u⁻¹)))) := by
        rw [complex_numbers_form_a_field_mul_assoc q⁻¹ q]            -- 17 行目: 積の結合律
    _ = (-ρ) * (q⁻¹ * ((q * 2) * (d⁻¹ * u⁻¹))) := by
        rw [complex_numbers_form_a_field_mul_assoc q (2 : ℂ)]        -- 18 行目: 積の結合律を右辺から左辺へ
    _ = (-ρ) * (q⁻¹ * ((2 * q) * (d⁻¹ * u⁻¹))) := by
        rw [complex_numbers_form_a_field_mul_comm q (2 : ℂ)]         -- 19 行目: 積の可換律
    _ = (-ρ) * (q⁻¹ * ((d * u) * (d⁻¹ * u⁻¹))) := by
        rw [hdu]                        -- 20 行目: 前置き (d) を右辺から左辺へ
    _ = (-ρ) * (q⁻¹ * (d * (u * (d⁻¹ * u⁻¹)))) := by
        rw [complex_numbers_form_a_field_mul_assoc d u]              -- 21 行目: 積の結合律
    _ = (-ρ) * (q⁻¹ * (d * ((u * d⁻¹) * u⁻¹))) := by
        rw [complex_numbers_form_a_field_mul_assoc u d⁻¹]            -- 22 行目: 積の結合律を右辺から左辺へ
    _ = (-ρ) * (q⁻¹ * (d * ((d⁻¹ * u) * u⁻¹))) := by
        rw [complex_numbers_form_a_field_mul_comm u d⁻¹]             -- 23 行目: 積の可換律
    _ = (-ρ) * (q⁻¹ * (d * (d⁻¹ * (u * u⁻¹)))) := by
        rw [complex_numbers_form_a_field_mul_assoc d⁻¹ u]            -- 24 行目: 積の結合律
    _ = (-ρ) * (q⁻¹ * (d * (d⁻¹ * 1))) := by
        rw [complex_mul_inv_cancel u hu0]        -- 25 行目: `multiplicative_group_of_cc` の逆元（`u ∈ ℂ^×`）
    _ = (-ρ) * (q⁻¹ * (d * d⁻¹)) := by
        rw [complex_numbers_form_a_field_mul_one]                    -- 26 行目: 積の単位元
    _ = (-ρ) * (q⁻¹ * 1) := by
        rw [complex_mul_inv_cancel d hd0]        -- 27 行目: `multiplicative_group_of_cc` の逆元（`d ∈ ℂ^×`）
    _ = (-ρ) * q⁻¹ := by
        rw [complex_numbers_form_a_field_mul_one]                    -- 28 行目: 積の単位元
    _ = (-ρ) / q := (complex_div_eq_mul_inv _ _ hq0).symm
                                                -- 29 行目: `def_complex_quotient` を右辺から左辺へ

/-- **人手証明 Step 3 の鎖の最後から 2 行目**: `det P̌_μ = (-ρ) q^{-1}`。
最後の商をその定義で読んで、本文が非零性に使う形を取り出す。 -/
theorem det_checkPmat_eq_mul_inv (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    (checkPmat P.const M μ).det
      = -((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ) *
          (2 * (M : ℂ) * gamma2 P.const (-thetaTilde M μ))⁻¹ := by
  rw [det_checkPmat P hM μ]
  exact complex_div_eq_mul_inv _ _ (checkW_ne_zero P hM μ)

/-- **人手証明 Step 3 の結論**: `det P̌_μ ≠ 0_ℂ`（`ρ = (r,0)`・`-1_ℂ = (-1,0)` の第 1 成分が 0 でないことと、
`multiplicative_group_of_cc` の群の積・逆元）。 -/
theorem det_checkPmat_ne_zero (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    (checkPmat P.const M μ).det ≠ 0 := by
  have hr : 0 < absGamma2 P.const (thetaTilde M μ) :=
    relation_of_gamma_2_theta_tilde_abs_pos P hM μ
                                        -- `relation_of_gamma_2_theta_tilde` (3) の `r > 0`
  have hρ : ((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ) ≠ 0 := by
    intro h
    have hre := congrArg Complex.re h   -- 仮定 `ρ = 0_ℂ` の第 1 成分
    rw [Complex.ofReal_re, Complex.zero_re] at hre
                                        -- `inclusion_rr_to_cc`: `ρ = (r, 0)`、`0_ℂ = (0, 0)` の第 1 成分
    exact ne_of_gt hr hre               -- 第 1 成分が `ℝ` で `r ≠ 0`
  have hm1 : (-1 : ℂ) ≠ 0 := by
    intro h
    have h' : ((-1 : ℝ) : ℂ) = 0 := by rw [Complex.ofReal_neg, Complex.ofReal_one]; exact h
                                        -- `-1_ℂ` は略記 `r_ℂ` の `r = -1`
    have hre := congrArg Complex.re h'  -- 仮定 `-1_ℂ = 0_ℂ` の第 1 成分
    rw [Complex.ofReal_re, Complex.zero_re] at hre
                                        -- `inclusion_rr_to_cc`: `-1_ℂ = (-1, 0)`、`0_ℂ = (0, 0)` の第 1 成分
    exact absurd hre (by norm_num)      -- 第 1 成分が `ℝ` で `-1 ≠ 0`
  have hnegρ : -((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ) ≠ 0 := by
    rw [← neg_one_mul]                  -- `multiply_by_minus_one`: `-ρ = (-1_ℂ) ρ`
    exact multiplicative_group_of_cc_chain_mul_ne_zero _ _ hm1 hρ -- 群の積
  rw [det_checkPmat_eq_mul_inv P hM μ]
                                        -- Step 3 の鎖の最後から 2 行目 `(-ρ) q⁻¹`
  exact multiplicative_group_of_cc_chain_mul_ne_zero _ _ hnegρ
    (complex_inv_ne_zero_from_mul_group _ (checkW_ne_zero P hM μ))
                                        -- `q^{-1} ∈ ℂ^×`（逆元）と群の積

/-- `P̌_μ P̌_μ^{-1} = I`（`two_sided_inverse_of_two_by_two_with_nonzero_det`（`B → P̌_μ`）と逆元の一意性）。 -/
theorem checkPmat_mul_inv (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    checkPmat P.const M μ * (checkPmat P.const M μ)⁻¹ = 1 := by
  rw [inv_eq_detInv_smul_adjTwo _ (det_checkPmat_ne_zero P hM μ),
    mul_detInv_smul_adjTwo _ (det_checkPmat_ne_zero P hM μ)]

/-- `P̌_μ^{-1} P̌_μ = I`（`two_sided_inverse_of_two_by_two_with_nonzero_det`（`B → P̌_μ`）と逆元の一意性）。 -/
theorem checkPmat_inv_mul (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    (checkPmat P.const M μ)⁻¹ * checkPmat P.const M μ = 1 := by
  rw [inv_eq_detInv_smul_adjTwo _ (det_checkPmat_ne_zero P hM μ),
    detInv_smul_adjTwo_mul _ (det_checkPmat_ne_zero P hM μ)]

/-- **人手証明 `diagonalization_check_P_D`**（Step 4）: `A(θ~_μ) = P̌_μ Ď_μ P̌_μ⁻¹`（**場合分けなし**）。

人手の 4 行の鎖と 1 段ずつの `calc` である。人手の `P̌_μ^{-1}` は `def_invertible_elements_of_R`（`M → 1`）の逆元で、
Step 4 の冒頭は `two_sided_inverse_of_two_by_two_with_nonzero_det`（`B → P̌_μ`）の `h := (det P̌_μ)^{-1} adj P̌_μ` を
その逆元とする。Lean の `(checkPmat …)⁻¹` は mathlib の逆行列なので、それが `h` に等しいこと（人手の逆元の一意性。
mathlib との接点は `P̌⁻¹ P̌ = I` の 1 段）を `inv_eq_detInv_smul_adjTwo` で、`P̌_μ h = I` を具体版 `mul_detInv_smul_adjTwo` で受ける（2 段目）。
人手の右辺 `P̌_μ Ď_μ P̌_μ^{-1}` は `(P̌_μ Ď_μ) P̌_μ^{-1}` と読み（statement）、Lean の積は左結合なので鎖の最後の辺がそのまま右辺である。
本文 `mat_mult_associative` は、その具体版を `m, n, p, q → 2` で引く。 -/
theorem AMat_thetaTilde_eq_checkPmat_mul_checkDmat_mul_inv
    (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (hM2 : 2 ≤ M)
    (μ : ℤ) (hμ : CheckIndex M μ) :
    AMat P.const (thetaTilde M μ)
      = checkPmat P.const M μ * checkDmat P.const M μ * (checkPmat P.const M μ)⁻¹ := by
  have hdet : (checkPmat P.const M μ).det ≠ 0 := det_checkPmat_ne_zero P hM μ   -- Step 3 の `det P̌_μ ≠ 0`
  calc AMat P.const (thetaTilde M μ)
      = AMat P.const (thetaTilde M μ) * 1 :=
        (mul_identity_matrix _).symm
          -- 1 行目: `identity_matrix_is_right_unit_of_mat_mult`（`m → 2`、`n → 2`、`A → A(θ~_μ)`）を右辺から左辺へ
    _ = AMat P.const (thetaTilde M μ) * (checkPmat P.const M μ * (checkPmat P.const M μ)⁻¹) := by
        rw [inv_eq_detInv_smul_adjTwo _ hdet, mul_detInv_smul_adjTwo _ hdet]
          -- 2 行目: `def_invertible_elements_of_R`（`M → 1`、`g → P̌_μ`）の `g g^{-1} = I` を右辺から左辺へ
          -- （`P̌_μ^{-1} = h` は逆元の一意性、`P̌_μ h = I` は `two_sided_inverse_of_two_by_two_with_nonzero_det`）
    _ = (AMat P.const (thetaTilde M μ) * checkPmat P.const M μ) * (checkPmat P.const M μ)⁻¹ :=
        (mat_mult_associative _ _ _).symm
          -- 3 行目: `mat_mult_associative`（`m, n, p, q → 2`、`A → A(θ~_μ)`、`B → P̌_μ`、`C → P̌_μ^{-1}`）を右辺から左辺へ
    _ = (checkPmat P.const M μ * checkDmat P.const M μ) * (checkPmat P.const M μ)⁻¹ := by
        have hPD := AMat_mul_checkPmatOfCheckIndex P hM2 μ hμ
        rw [checkPmatOfCheckIndex_eq, checkDmatOfCheckIndex_eq] at hPD
        rw [hPD]
          -- 4 行目: Step 2 の `A(θ~_μ) P̌_μ = P̌_μ Ď_μ`

end Ising2D
