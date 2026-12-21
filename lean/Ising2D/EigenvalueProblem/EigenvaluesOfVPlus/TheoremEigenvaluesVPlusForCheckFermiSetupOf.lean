/-
# `V^{(+)}` の固有値の (1) を具体的な `V^{(+)}` について述べた形（**具体版**）

対応する人手証明（`structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`）:
`eigenvalues_of_V_plus`（`evenEigen_010_theorem_...`）の (1)。

人手の (1) は具体的な `V^{(+)}` について `V^{(+)}Q̌_ε = Q̌_εV^{(+)} = (Λ̌_ε)_ℂ Q̌_ε` を述べる。
`VPlus_mul_Qproj_checkFermiSetupOf` は `constant_c_value_even_sector_checkFermiSetupOf` で `V^{(+)} = aV̌'` と置き、
`eigenvalues_of_check_Vprime_checkG` の具体的な固有関係を左右の積に適用する。
指数は本文 `def_check_g` の有限和 `checkG` で書き、各段のスカラー積は本文の行列演算則に対応する。
既存の `checkBigLambda` 表記を使う下流には、同じ等式を `VPlus_mul_Qproj_checkFermiSetupOf_checkBigLambda` で渡す。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimConstantCEvenSectorForCheckFermiSetupOf
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.TheoremEigenvaluesVPlusAllParts

namespace Ising2D

variable {M : ℕ}

/-- **人手 `eigenvalues_of_V_plus` (1)** を具体的な `V^{(+)}` について述べた形:
`V^{(+)}Q̌_ε = (Λ̌_ε)_ℂ Q̌_ε` かつ `Q̌_εV^{(+)} = (Λ̌_ε)_ℂ Q̌_ε`。 -/
theorem VPlus_mul_Qproj_checkFermiSetupOf (P : IsingParam) (hM : M ≠ 0)
    (hM2 : 2 ≤ M) (T : Finset (CheckIdx M)) :
    VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) * (checkFermiSetupOf P hM).Qproj T
        = (((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
            Real.exp (checkG P M hM2 T) : ℝ) : ℂ) • (checkFermiSetupOf P hM).Qproj T
      ∧ (checkFermiSetupOf P hM).Qproj T * VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ)
        = (((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
            Real.exp (checkG P M hM2 T) : ℝ) : ℂ) • (checkFermiSetupOf P hM).Qproj T := by
  let F := checkFermiSetupOf P hM
  let g : CheckIdx M → ℝ := fun i => gammaTilde P M i.1
  let s2 := Real.sinh (2 * P.K2)
  let a : ℝ := (2 * s2) ^ ((M : ℝ) / 2)
  have hVeq : VPlus M s2 (P.K1 : ℂ) (P.K2star : ℂ) = (a : ℂ) • F.Vprime g :=
    constant_c_value_even_sector_checkFermiSetupOf P hM hM2
  have hPrime := (eigenvalues_of_check_Vprime_checkG F P hM2).1 T
  constructor
  · calc
      VPlus M s2 (P.K1 : ℂ) (P.K2star : ℂ) * F.Qproj T
          = ((a : ℝ) : ℂ) • F.Vprime g * F.Qproj T := by rw [hVeq]
      _ = (a : ℂ) • (F.Vprime g * F.Qproj T) :=
        smul_mul_matrix_tensorPow _ _ _
      _ = (a : ℂ) • (((Real.exp (checkG P M hM2 T) : ℝ) : ℂ) • F.Qproj T) := by
        rw [hPrime.1]
      _ = ((a : ℂ) * ((Real.exp (checkG P M hM2 T) : ℝ) : ℂ)) • F.Qproj T :=
        scalar_multiple_is_associative_tensorPow _ _ _
      _ = ((a * Real.exp (checkG P M hM2 T) : ℝ) : ℂ) • F.Qproj T := by
        rw [real_inclusion_mul]
  · calc
      F.Qproj T * VPlus M s2 (P.K1 : ℂ) (P.K2star : ℂ)
          = F.Qproj T * ((a : ℂ) • F.Vprime g) := by rw [hVeq]
      _ = (a : ℂ) • (F.Qproj T * F.Vprime g) :=
        mul_smul_matrix_tensorPow _ _ _
      _ = (a : ℂ) • (((Real.exp (checkG P M hM2 T) : ℝ) : ℂ) • F.Qproj T) := by
        rw [hPrime.2]
      _ = ((a : ℂ) * ((Real.exp (checkG P M hM2 T) : ℝ) : ℂ)) • F.Qproj T :=
        scalar_multiple_is_associative_tensorPow _ _ _
      _ = ((a * Real.exp (checkG P M hM2 T) : ℝ) : ℂ) • F.Qproj T := by
        rw [real_inclusion_mul]


/-- 既存の `checkBigLambda` 表記へ戻した利用側の補題。 -/
theorem VPlus_mul_Qproj_checkFermiSetupOf_checkBigLambda (P : IsingParam) (hM : M ≠ 0)
    (hM2 : 2 ≤ M) (T : Finset (CheckIdx M)) :
    VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) * (checkFermiSetupOf P hM).Qproj T
        = ((checkBigLambda (checkFermiSetupOf P hM) (fun i => gammaTilde P M i.1)
            (Real.sinh (2 * P.K2)) T : ℝ) : ℂ) • (checkFermiSetupOf P hM).Qproj T
      ∧ (checkFermiSetupOf P hM).Qproj T * VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ)
        = ((checkBigLambda (checkFermiSetupOf P hM) (fun i => gammaTilde P M i.1)
            (Real.sinh (2 * P.K2)) T : ℝ) : ℂ) • (checkFermiSetupOf P hM).Qproj T := by
  simpa only [checkBigLambda_eq_checkG (checkFermiSetupOf P hM) P hM2] using
    VPlus_mul_Qproj_checkFermiSetupOf P hM hM2 T

end Ising2D
