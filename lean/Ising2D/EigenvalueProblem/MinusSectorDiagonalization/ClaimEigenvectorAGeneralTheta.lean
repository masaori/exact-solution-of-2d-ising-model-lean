/-
本文 `eigenvector_of_A_general_theta` の具体版。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimRelationGamma2GeneralTheta
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimEigenATildeDiag
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleIsAssociative
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

open Matrix

/-- 本文 `def_lambda_pm_general_theta` の `λ₊(θ)`。 -/
noncomputable abbrev lambdaPlusGeneralTheta (P : IsingParam) (θ : ℝ)
    (_hγ : gamma2 P.const θ ≠ 0) : ℝ :=
  gamma1R P.const θ + absGamma2 P.const θ

/-- 本文 `def_lambda_pm_general_theta` の `λ₋(θ)`。 -/
noncomputable abbrev lambdaMinusGeneralTheta (P : IsingParam) (θ : ℝ)
    (_hγ : gamma2 P.const θ ≠ 0) : ℝ :=
  gamma1R P.const θ - absGamma2 P.const θ

/-- 本文 `def_v_pm_general_theta` の `v₊(θ)`。 -/
noncomputable abbrev vPlusGeneralTheta (P : IsingParam) (θ : ℝ)
    (_hγ : gamma2 P.const θ ≠ 0) (c : ℂ) (_hc : c ≠ 0) : Fin 2 → ℂ :=
  c • ![-((absGamma2 P.const θ : ℝ) : ℂ), gamma2 P.const (-θ)]

/-- 本文 `def_v_pm_general_theta` の `v₋(θ)`。 -/
noncomputable abbrev vMinusGeneralTheta (P : IsingParam) (θ : ℝ)
    (_hγ : gamma2 P.const θ ≠ 0) (c : ℂ) (_hc : c ≠ 0) : Fin 2 → ℂ :=
  c • ![((absGamma2 P.const θ : ℝ) : ℂ), gamma2 P.const (-θ)]

private theorem vector_two_scalar_multiple_is_associative (a b : ℂ) (v : Fin 2 → ℂ) :
    a • (b • v) = (a * b) • v := by
  funext i
  have h := scalar_multiple_is_associative_apply a b
    (Matrix.of fun j (_ : Fin 1) => v j) i 0
  simpa using h

private theorem two_by_two_mulVec_smul (A : Matrix (Fin 2) (Fin 2) ℂ)
    (c : ℂ) (v : Fin 2 → ℂ) : A *ᵥ (c • v) = c • (A *ᵥ v) := by
  funext i
  exact congrFun (congrFun (mul_smul_matrix c A (vecToColumn v)) i) 0

private theorem AMat_mulVec_eigen_pos_minus_general_theta (P : IsingParam) (θ : ℝ) :
    AMat P.const (θ) *ᵥ ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]
      = ((lambdaPlusR P.const (θ) : ℝ) : ℂ) • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)] := by
  set g₁ := gamma1 P.const (θ) with hg₁
  set a := gamma2 P.const (θ) with ha
  set b := gamma2 P.const (-θ) with hb₀
  set r : ℂ := ((absGamma2 P.const (θ) : ℝ) : ℂ)
  have hb : b = -star a := (relation_of_gamma_2_general_theta P θ).1
  have haa : a * star a = r * r := by
    calc a * star a = star a * a := complex_numbers_form_a_field_mul_comm _ _
      _ = ((‖a‖ ^ 2 : ℝ) : ℂ) := complex_conjugate_times_self a
      _ = (((absGamma2 P.const θ : ℝ) ^ 2 : ℝ) : ℂ) := by rw [ha, Complex.norm_def]; rfl
      _ = (((absGamma2 P.const θ : ℝ) * absGamma2 P.const θ : ℝ) : ℂ) := by
            rw [square_of_real_number_is_product]
      _ = r * r := by rw [real_inclusion_mul]
  rw [lambdaPlusR_ofReal]
  ext i
  fin_cases i
  · -- 第 1 成分
    calc (AMat P.const (θ) *ᵥ ![-r, b]) 0
        = g₁ * (-r) + a * b := by
          -- `def_gamma1_gamma2_of_theta` と行列とベクトルの積の定義
          rw [AMat_eq P.const θ, Matrix.mulVec, dotProduct, Fin.sum_univ_two]; rfl
      _ = -(g₁ * r) + a * (-star a) := by rw [hb, mul_neg_eq_neg_mul_complex g₁ r]
      _ = -(g₁ * r) - r * r := by rw [mul_neg_eq_neg_mul_complex a (star a), haa, ← sub_eq_add_neg]
      _ = (g₁ + r) * (-r) := by
        calc -(g₁ * r) - r * r
            = -(g₁ * r) + -(r * r) := by rw [sub_eq_add_neg]
          _ = g₁ * (-r) + -(r * r) := by rw [mul_neg_eq_neg_mul_complex g₁ r]
          _ = g₁ * (-r) + r * (-r) := by rw [mul_neg_eq_neg_mul_complex r r]
          _ = (g₁ + r) * (-r) := (complex_numbers_form_a_field_add_mul g₁ r (-r)).symm
      _ = ((g₁ + r) • ![-r, b]) 0 := rfl                                   -- `(v_+)_1 = -r`
  · -- 第 2 成分（`b = -ā` を使わない）
    calc (AMat P.const (θ) *ᵥ ![-r, b]) 1
        = (-b) * (-r) + g₁ * b := by
          -- `def_gamma1_gamma2_of_theta` と行列とベクトルの積の定義
          rw [AMat_eq P.const θ, Matrix.mulVec, dotProduct, Fin.sum_univ_two]; rfl
      _ = b * r + g₁ * b := by
        congr 1
        calc (-b) * (-r) = -(b * (-r)) := neg_mul_eq_neg_mul_complex b (-r)
          _ = -(-(b * r)) := by rw [mul_neg_eq_neg_mul_complex b r]
          _ = b * r := complex_double_negation (b * r)
      _ = r * b + g₁ * b := by rw [complex_numbers_form_a_field_mul_comm b r]                  -- ℂ の乗法の可換律
      _ = (r + g₁) * b := by rw [complex_numbers_form_a_field_add_mul]                          -- 分配律で `b` を括り出す
      _ = (g₁ + r) * b := by rw [complex_numbers_form_a_field_add_comm r g₁]                    -- ℂ の加法の交換律
      _ = ((g₁ + r) • ![-r, b]) 1 := rfl                       -- `λ_+ = g_1 + r`、`(v_+)_2 = b`


private theorem AMat_mulVec_eigen_neg_minus_general_theta (P : IsingParam) (θ : ℝ) :
    AMat P.const (θ) *ᵥ ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]
      = ((lambdaMinusR P.const (θ) : ℝ) : ℂ) • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)] := by
  set g₁ := gamma1 P.const (θ) with hg₁
  set a := gamma2 P.const (θ) with ha
  set b := gamma2 P.const (-θ) with hb₀
  set r : ℂ := ((absGamma2 P.const (θ) : ℝ) : ℂ)
  have hb : b = -star a := (relation_of_gamma_2_general_theta P θ).1
  have haa : a * star a = r * r := by
    calc a * star a = star a * a := complex_numbers_form_a_field_mul_comm _ _
      _ = ((‖a‖ ^ 2 : ℝ) : ℂ) := complex_conjugate_times_self a
      _ = (((absGamma2 P.const θ : ℝ) ^ 2 : ℝ) : ℂ) := by rw [ha, Complex.norm_def]; rfl
      _ = (((absGamma2 P.const θ : ℝ) * absGamma2 P.const θ : ℝ) : ℂ) := by
            rw [square_of_real_number_is_product]
      _ = r * r := by rw [real_inclusion_mul]
  rw [lambdaMinusR_ofReal]
  ext i
  fin_cases i
  · -- 第 1 成分
    calc (AMat P.const (θ) *ᵥ ![r, b]) 0
        = g₁ * r + a * b := by
          -- `def_gamma1_gamma2_of_theta` と行列とベクトルの積の定義
          rw [AMat_eq P.const θ, Matrix.mulVec, dotProduct, Fin.sum_univ_two]; rfl
      _ = g₁ * r + a * (-star a) := by rw [hb]                      -- `b = -ā`
      _ = g₁ * r - r * r := by rw [mul_neg_eq_neg_mul_complex a (star a), haa, ← sub_eq_add_neg]
      _ = (g₁ - r) * r := by
        calc g₁ * r - r * r
            = g₁ * r + -(r * r) := by rw [sub_eq_add_neg]
          _ = g₁ * r + (-r) * r := by rw [neg_mul_eq_neg_mul_complex]
          _ = (g₁ + -r) * r := (complex_numbers_form_a_field_add_mul g₁ (-r) r).symm
          _ = (g₁ - r) * r := by rw [sub_eq_add_neg]
      _ = ((g₁ - r) • ![r, b]) 0 := rfl                                    -- `(v_-)_1 = +r`
  · -- 第 2 成分（`b = -ā` を使わない）
    calc (AMat P.const (θ) *ᵥ ![r, b]) 1
        = (-b) * r + g₁ * b := by
          -- `def_gamma1_gamma2_of_theta` と行列とベクトルの積の定義
          rw [AMat_eq P.const θ, Matrix.mulVec, dotProduct, Fin.sum_univ_two]; rfl
      _ = b * (-r) + g₁ * b := by
        congr 1
        calc (-b) * r = -(b * r) := neg_mul_eq_neg_mul_complex b r
          _ = b * (-r) := (mul_neg_eq_neg_mul_complex b r).symm
      _ = (-r) * b + g₁ * b := by rw [complex_numbers_form_a_field_mul_comm b (-r)]            -- ℂ の乗法の可換律
      _ = (-r + g₁) * b := by rw [complex_numbers_form_a_field_add_mul]                         -- 分配律で `b` を括り出す
      _ = (g₁ - r) * b := by rw [complex_numbers_form_a_field_add_comm (-r) g₁, ← sub_eq_add_neg]       -- ℂ の加法の交換律（`g_1 + (-r) = g_1 - r`）
      _ = ((g₁ - r) • ![r, b]) 1 := rfl                        -- `λ_- = g_1 - r`、`(v_-)_2 = b`


private theorem AMat_mulVec_smul_eigen_pos_minus_general_theta (P : IsingParam) (θ : ℝ) (c : ℂ) :
    AMat P.const (θ) *ᵥ (c • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)])
      = ((lambdaPlusR P.const (θ) : ℝ) : ℂ) • (c • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) :=
  calc AMat P.const (θ) *ᵥ (c • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)])
      = c • (AMat P.const (θ) *ᵥ ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) :=
        two_by_two_mulVec_smul _ _ _                   -- 各成分の二項和の分配律
    _ = c • (((lambdaPlusR P.const (θ) : ℝ) : ℂ) • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) := by
        rw [AMat_mulVec_eigen_pos_minus_general_theta P θ]                     -- `A(θ)v = λv` の代入
    _ = ((lambdaPlusR P.const (θ) : ℝ) : ℂ) • (c • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) := by
        calc c • (((lambdaPlusR P.const (θ) : ℝ) : ℂ) • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)])
            = (c * ((lambdaPlusR P.const (θ) : ℝ) : ℂ)) • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)] :=
                vector_two_scalar_multiple_is_associative _ _ _
          _ = (((lambdaPlusR P.const (θ) : ℝ) : ℂ) * c) • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)] := by
                rw [complex_numbers_form_a_field_mul_comm c]
          _ = ((lambdaPlusR P.const (θ) : ℝ) : ℂ) • (c • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) :=
                (vector_two_scalar_multiple_is_associative _ _ _).symm


private theorem AMat_mulVec_smul_eigen_neg_minus_general_theta (P : IsingParam) (θ : ℝ) (c : ℂ) :
    AMat P.const (θ) *ᵥ (c • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)])
      = ((lambdaMinusR P.const (θ) : ℝ) : ℂ) • (c • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) :=
  calc AMat P.const (θ) *ᵥ (c • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)])
      = c • (AMat P.const (θ) *ᵥ ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) :=
        two_by_two_mulVec_smul _ _ _                   -- 各成分の二項和の分配律
    _ = c • (((lambdaMinusR P.const (θ) : ℝ) : ℂ) • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) := by
        rw [AMat_mulVec_eigen_neg_minus_general_theta P θ]                     -- `A(θ)v = λv` の代入
    _ = ((lambdaMinusR P.const (θ) : ℝ) : ℂ) • (c • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) := by
        calc c • (((lambdaMinusR P.const (θ) : ℝ) : ℂ) • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)])
            = (c * ((lambdaMinusR P.const (θ) : ℝ) : ℂ)) • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)] :=
                vector_two_scalar_multiple_is_associative _ _ _
          _ = (((lambdaMinusR P.const (θ) : ℝ) : ℂ) * c) • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)] := by
                rw [complex_numbers_form_a_field_mul_comm c]
          _ = ((lambdaMinusR P.const (θ) : ℝ) : ℂ) • (c • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) :=
                (vector_two_scalar_multiple_is_associative _ _ _).symm


/-- 体 `ℂ` は零因子を持たない: `zw = 0_ℂ`、`z ≠ 0_ℂ` なら `w = z^{-1}(zw) = 0_ℂ`（`complex_numbers_form_a_field`）。 -/
private theorem eigenvectorA_no_zero_divisors (z w : ℂ) (h : z * w = 0) : z = 0 ∨ w = 0 := by
  by_cases hz : z = 0
  · exact Or.inl hz
  · refine Or.inr ?_
    calc w = 1 * w := (complex_numbers_form_a_field_one_mul w).symm
      _ = (z⁻¹ * z) * w := by rw [complex_numbers_form_a_field_mul_comm z⁻¹ z, complex_mul_inv_cancel z hz]
      _ = z⁻¹ * (z * w) := complex_numbers_form_a_field_mul_assoc _ _ _
      _ = z⁻¹ * 0 := by rw [h]
      _ = 0 := by complex_by_components

/-- `c ≠ 0`、`v ≠ 0` なら `cv ≠ 0`（`v_k ≠ 0` となる成分で `c v_k ≠ 0`）。 -/
private theorem eigenvectorA_smul_ne_zero {ι : Type*} {c : ℂ} {v : ι → ℂ} (hc : c ≠ 0) (hv : v ≠ 0) :
    c • v ≠ 0 := by
  intro h
  apply hv
  funext k
  exact (eigenvectorA_no_zero_divisors c (v k) (congrFun h k)).resolve_left hc

/-- 本文の固有ベクトルの非零性と固有値等式。 -/
theorem eigenvector_of_A_general_theta (P : IsingParam) (θ : ℝ)
    (hγ : gamma2 P.const θ ≠ 0) {c : ℂ} (hc : c ≠ 0) :
    IsEigenvector (AMat P.const θ) ((lambdaPlusGeneralTheta P θ hγ : ℝ) : ℂ)
      (vPlusGeneralTheta P θ hγ c hc) ∧
    IsEigenvector (AMat P.const θ) ((lambdaMinusGeneralTheta P θ hγ : ℝ) : ℂ)
      (vMinusGeneralTheta P θ hγ c hc) := by
  have hb : gamma2 P.const (-θ) ≠ 0 :=
    (relation_of_gamma_2_nonzero_general_theta P θ hγ).2
  have hvplus : ![-((absGamma2 P.const θ : ℝ) : ℂ), gamma2 P.const (-θ)] ≠ 0 := by
    intro h
    exact hb (by simpa using congrFun h 1)
  have hvminus : ![((absGamma2 P.const θ : ℝ) : ℂ), gamma2 P.const (-θ)] ≠ 0 := by
    intro h
    exact hb (by simpa using congrFun h 1)
  constructor
  · exact ⟨eigenvectorA_smul_ne_zero hc hvplus, AMat_mulVec_smul_eigen_pos_minus_general_theta P θ c⟩
  · exact ⟨eigenvectorA_smul_ne_zero hc hvminus, AMat_mulVec_smul_eigen_neg_minus_general_theta P θ c⟩

end Ising2D
