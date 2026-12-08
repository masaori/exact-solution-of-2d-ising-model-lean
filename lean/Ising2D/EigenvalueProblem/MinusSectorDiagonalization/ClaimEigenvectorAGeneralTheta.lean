/-
本文 `eigenvector_of_A_general_theta` の具体版。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimRelationGamma2GeneralTheta
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimEigenATildeDiag

namespace Ising2D

open Matrix

private theorem AMat_mulVec_eigen_pos_minus_general_theta (P : IsingParam) (θ : ℝ) :
    AMat P.const (θ) *ᵥ ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]
      = ((lambdaPlusR P.const (θ) : ℝ) : ℂ) • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)] := by
  set g₁ := gamma1 P.const (θ) with hg₁
  set a := gamma2 P.const (θ) with ha
  set b := gamma2 P.const (-θ) with hb₀
  set r : ℂ := ((absGamma2 P.const (θ) : ℝ) : ℂ)
  have hb : b = -star a := (relation_of_gamma_2_general_theta P θ).1
  have haa : a * star a = r ^ 2 := gamma2_mul_conj_eq_absGamma2_sq P.const (θ)
  rw [lambdaPlusR_ofReal]
  ext i
  fin_cases i
  · -- 第 1 成分
    calc (AMat P.const (θ) *ᵥ ![-r, b]) 0
        = g₁ * (-r) + a * b := by
          -- `def_gamma1_gamma2_of_theta` と行列とベクトルの積の定義
          rw [AMat_eq P.const θ]; simp [Matrix.mulVec, dotProduct, Fin.sum_univ_two, ← hg₁, ← ha, ← hb₀]
      _ = -(g₁ * r) + a * (-star a) := by rw [hb, mul_neg]           -- `b = -ā`
      _ = -(g₁ * r) - r ^ 2 := by rw [mul_neg, haa, ← sub_eq_add_neg]          -- `a ā = r^2`
      _ = (g₁ + r) * (-r) := by ring                                          -- 分配律
      _ = ((g₁ + r) • ![-r, b]) 0 := by simp                                   -- `(v_+)_1 = -r`
  · -- 第 2 成分（`b = -ā` を使わない）
    calc (AMat P.const (θ) *ᵥ ![-r, b]) 1
        = (-b) * (-r) + g₁ * b := by
          -- `def_gamma1_gamma2_of_theta` と行列とベクトルの積の定義
          rw [AMat_eq P.const θ]; simp [Matrix.mulVec, dotProduct, Fin.sum_univ_two, ← hg₁, ← ha, ← hb₀]
      _ = b * r + g₁ * b := by rw [neg_mul_neg]                   -- ℂ の四則 `(-b)(-r) = b r`
      _ = r * b + g₁ * b := by rw [mul_comm b r]                  -- ℂ の乗法の可換律
      _ = (r + g₁) * b := by rw [add_mul]                          -- 分配律で `b` を括り出す
      _ = (g₁ + r) * b := by rw [add_comm r g₁]                    -- ℂ の加法の交換律
      _ = ((g₁ + r) • ![-r, b]) 1 := by simp                       -- `λ_+ = g_1 + r`、`(v_+)_2 = b`


private theorem AMat_mulVec_eigen_neg_minus_general_theta (P : IsingParam) (θ : ℝ) :
    AMat P.const (θ) *ᵥ ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]
      = ((lambdaMinusR P.const (θ) : ℝ) : ℂ) • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)] := by
  set g₁ := gamma1 P.const (θ) with hg₁
  set a := gamma2 P.const (θ) with ha
  set b := gamma2 P.const (-θ) with hb₀
  set r : ℂ := ((absGamma2 P.const (θ) : ℝ) : ℂ)
  have hb : b = -star a := (relation_of_gamma_2_general_theta P θ).1
  have haa : a * star a = r ^ 2 := gamma2_mul_conj_eq_absGamma2_sq P.const (θ)
  rw [lambdaMinusR_ofReal]
  ext i
  fin_cases i
  · -- 第 1 成分
    calc (AMat P.const (θ) *ᵥ ![r, b]) 0
        = g₁ * r + a * b := by
          -- `def_gamma1_gamma2_of_theta` と行列とベクトルの積の定義
          rw [AMat_eq P.const θ]; simp [Matrix.mulVec, dotProduct, Fin.sum_univ_two, ← hg₁, ← ha, ← hb₀]
      _ = g₁ * r + a * (-star a) := by rw [hb]                      -- `b = -ā`
      _ = g₁ * r - r ^ 2 := by rw [mul_neg, haa, ← sub_eq_add_neg]             -- `a ā = r^2`
      _ = (g₁ - r) * r := by ring                                             -- 分配律
      _ = ((g₁ - r) • ![r, b]) 0 := by simp                                    -- `(v_-)_1 = +r`
  · -- 第 2 成分（`b = -ā` を使わない）
    calc (AMat P.const (θ) *ᵥ ![r, b]) 1
        = (-b) * r + g₁ * b := by
          -- `def_gamma1_gamma2_of_theta` と行列とベクトルの積の定義
          rw [AMat_eq P.const θ]; simp [Matrix.mulVec, dotProduct, Fin.sum_univ_two, ← hg₁, ← ha, ← hb₀]
      _ = b * (-r) + g₁ * b := by rw [neg_mul_comm]               -- ℂ の四則 `(-b) r = b (-r)`
      _ = (-r) * b + g₁ * b := by rw [mul_comm b (-r)]            -- ℂ の乗法の可換律
      _ = (-r + g₁) * b := by rw [add_mul]                         -- 分配律で `b` を括り出す
      _ = (g₁ - r) * b := by rw [add_comm, ← sub_eq_add_neg]       -- ℂ の加法の交換律（`g_1 + (-r) = g_1 - r`）
      _ = ((g₁ - r) • ![r, b]) 1 := by simp                        -- `λ_- = g_1 - r`、`(v_-)_2 = b`


private theorem AMat_mulVec_smul_eigen_pos_minus_general_theta (P : IsingParam) (θ : ℝ) (c : ℂ) :
    AMat P.const (θ) *ᵥ (c • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)])
      = ((lambdaPlusR P.const (θ) : ℝ) : ℂ) • (c • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) :=
  calc AMat P.const (θ) *ᵥ (c • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)])
      = c • (AMat P.const (θ) *ᵥ ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) :=
        Matrix.mulVec_smul _ _ _                       -- スカラー倍は積の外へ出る
    _ = c • (((lambdaPlusR P.const (θ) : ℝ) : ℂ) • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) := by
        rw [AMat_mulVec_eigen_pos_minus_general_theta P θ]                     -- `A(θ)v = λv` の代入
    _ = ((lambdaPlusR P.const (θ) : ℝ) : ℂ) • (c • ![-((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) :=
        smul_comm _ _ _                                -- 積の可換性とスカラー倍の結合


private theorem AMat_mulVec_smul_eigen_neg_minus_general_theta (P : IsingParam) (θ : ℝ) (c : ℂ) :
    AMat P.const (θ) *ᵥ (c • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)])
      = ((lambdaMinusR P.const (θ) : ℝ) : ℂ) • (c • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) :=
  calc AMat P.const (θ) *ᵥ (c • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)])
      = c • (AMat P.const (θ) *ᵥ ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) :=
        Matrix.mulVec_smul _ _ _                       -- スカラー倍は積の外へ出る
    _ = c • (((lambdaMinusR P.const (θ) : ℝ) : ℂ) • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) := by
        rw [AMat_mulVec_eigen_neg_minus_general_theta P θ]                     -- `A(θ)v = λv` の代入
    _ = ((lambdaMinusR P.const (θ) : ℝ) : ℂ) • (c • ![((absGamma2 P.const (θ) : ℝ) : ℂ), gamma2 P.const (-θ)]) :=
        smul_comm _ _ _                                -- 積の可換性とスカラー倍の結合


/-- 本文の固有ベクトルの非零性と固有値等式。 -/
theorem eigenvector_of_A_general_theta (P : IsingParam) (θ : ℝ)
    (hγ : gamma2 P.const θ ≠ 0) {c : ℂ} (hc : c ≠ 0) :
    IsEigenvector (AMat P.const θ) ((lambdaPlusR P.const θ : ℝ) : ℂ)
      (c • ![-((absGamma2 P.const θ : ℝ) : ℂ), gamma2 P.const (-θ)]) ∧
    IsEigenvector (AMat P.const θ) ((lambdaMinusR P.const θ : ℝ) : ℂ)
      (c • ![((absGamma2 P.const θ : ℝ) : ℂ), gamma2 P.const (-θ)]) := by
  have hb : gamma2 P.const (-θ) ≠ 0 :=
    (relation_of_gamma_2_nonzero_general_theta P θ hγ).2.2.2.2.2
  have hvplus : ![-((absGamma2 P.const θ : ℝ) : ℂ), gamma2 P.const (-θ)] ≠ 0 := by
    intro h
    exact hb (by simpa using congrFun h 1)
  have hvminus : ![((absGamma2 P.const θ : ℝ) : ℂ), gamma2 P.const (-θ)] ≠ 0 := by
    intro h
    exact hb (by simpa using congrFun h 1)
  constructor
  · exact ⟨smul_ne_zero hc hvplus, AMat_mulVec_smul_eigen_pos_minus_general_theta P θ c⟩
  · exact ⟨smul_ne_zero hc hvminus, AMat_mulVec_smul_eigen_neg_minus_general_theta P θ c⟩

end Ising2D
