/-
# `V^{(+)}` の固有値の (1) を具体的な `V^{(+)}` について述べた形（**具体版**）

対応する人手証明（`structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`）:
`eigenvalues_of_V_plus`（`evenEigen_010_theorem_...`）の (1)。

人手の (1) は具体的な `V^{(+)}` について `V^{(+)}Q̌_ε = Q̌_εV^{(+)} = (Λ̌_ε)_ℂ Q̌_ε` を述べ、第一の鎖・第二の鎖の 1 行目で
`constant_c_value_even_sector` の `V^{(+)} = ((2 sinh 2K_2)^{M/2})_ℂ V̌'` を引く。`VPlus_mul_Qproj_checkFermiSetupOf` はその形で、
1 行目の `V^{(+)} = aV̌'` を具体的な `V^{(+)}` についての `constant_c_value_even_sector_checkFermiSetupOf` から取り、主の宣言
`eigenvalues_of_V_plus`（`TheoremEigenvaluesVPlusAllParts.lean`）の (1) を取り出す。二つの鎖は `CheckFermiSetup` の一般の `V̌'` について書いた
`VPlus_mul_Qproj`・`Qproj_mul_VPlus`（`TheoremEigenvaluesVPlus.lean`）が受け持つ。
`Q̌_ε`・`Λ̌_ε` は章「`A(θ~_μ)` の対角化と `V^{(+)}` の指数表示」の `ψ̌` から作った `CheckFermiSetup`（`checkFermiSetupOf`）の `Qproj` と
`checkBigLambda`（重み `γ(θ~_μ)` は `gammaTilde`）である。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimConstantCEvenSectorForCheckFermiSetupOf
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.TheoremEigenvaluesVPlusAllParts

namespace Ising2D

variable {M : ℕ}

/-- `M ≥ 2` で、本文の `ǧ(ε)` と指数表示から得る `V^{(+)}` の固有関係。 -/
theorem VPlus_mul_Qproj_checkG (P : IsingParam) (hM2 : 2 ≤ M)
    (T : Finset (CheckIdx M)) :
    let F := checkFermiSetupOf P (by omega : M ≠ 0)
    let L : ℝ := (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
      Real.exp (checkG P hM2 (binOfMem T))
    VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) * F.Qproj T =
      (L : ℂ) • F.Qproj T ∧
    F.Qproj T * VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) =
      (L : ℂ) • F.Qproj T := by
  dsimp only
  let F := checkFermiSetupOf P (by omega : M ≠ 0)
  have hV := constant_c_value_even_sector_checkFermiSetupOf P (by omega : M ≠ 0)
  obtain ⟨hleft, hright⟩ := (F.eigenvalues_of_check_Vprime_concrete P hM2).1 T
  constructor
  · calc
      VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) * F.Qproj T
          = ((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ) • F.Vprime (fun i => gammaTilde P M i.1)) * F.Qproj T := by
              rw [hV]
      _ = ((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) •
            (F.Vprime (fun i => gammaTilde P M i.1) * F.Qproj T) := smul_mul_matrix_tensorPow _ _ _
      _ = ((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) •
            (((Real.exp (checkG P hM2 (binOfMem T)) : ℝ) : ℂ) • F.Qproj T) := by rw [hleft]
      _ = (((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
            Real.exp (checkG P hM2 (binOfMem T)) : ℝ) : ℂ) • F.Qproj T := by
              rw [scalar_multiple_is_associative_tensorPow, real_inclusion_mul]
  · calc
      F.Qproj T * VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ)
          = F.Qproj T * ((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ) • F.Vprime (fun i => gammaTilde P M i.1)) := by
              rw [hV]
      _ = ((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) •
            (F.Qproj T * F.Vprime (fun i => gammaTilde P M i.1)) := mul_smul_matrix_tensorPow _ _ _
      _ = ((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) •
            (((Real.exp (checkG P hM2 (binOfMem T)) : ℝ) : ℂ) • F.Qproj T) := by rw [hright]
      _ = (((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
            Real.exp (checkG P hM2 (binOfMem T)) : ℝ) : ℂ) • F.Qproj T := by
              rw [scalar_multiple_is_associative_tensorPow, real_inclusion_mul]

/-- **人手 `eigenvalues_of_V_plus` (1)** を具体的な `V^{(+)}` について述べた形:
`V^{(+)}Q̌_ε = (Λ̌_ε)_ℂ Q̌_ε` かつ `Q̌_εV^{(+)} = (Λ̌_ε)_ℂ Q̌_ε`。 -/
theorem VPlus_mul_Qproj_checkFermiSetupOf (P : IsingParam) (hM : M ≠ 0) (T : Finset (CheckIdx M)) :
    VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) * (checkFermiSetupOf P hM).Qproj T
        = ((checkBigLambda (checkFermiSetupOf P hM) (fun i => gammaTilde P M i.1)
            (Real.sinh (2 * P.K2)) T : ℝ) : ℂ) • (checkFermiSetupOf P hM).Qproj T
      ∧ (checkFermiSetupOf P hM).Qproj T * VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ)
        = ((checkBigLambda (checkFermiSetupOf P hM) (fun i => gammaTilde P M i.1)
            (Real.sinh (2 * P.K2)) T : ℝ) : ℂ) • (checkFermiSetupOf P hM).Qproj T := by
  by_cases hM2 : 2 ≤ M
  · have hG := VPlus_mul_Qproj_checkG P hM2 T
    have hsum : checkBigLambda (checkFermiSetupOf P hM)
        (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) T =
        (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
          Real.exp (checkG P hM2 (binOfMem T)) := by
      unfold checkBigLambda
      rw [CheckFermiSetup.checkG_eq_gval]
    simpa only [hsum] using hG
  · -- `M = 1` は本文の `M ≥ 2` の範囲外。
    -- `s_2 > 0`（`def_second_transfer_matrix_prefactor` の底 `2s_2 > 0`）
    have hs2 : 0 < Real.sinh (2 * P.K2) := by
      have h := secondTransferPrefactor_base_pos P.K2_pos
      linarith
    -- 二つの鎖の 1 行目が引く `constant_c_value_even_sector` の `V^{(+)} = ((2 sinh 2K_2)^{M/2})_ℂ V̌'`
    have hVeq := constant_c_value_even_sector_checkFermiSetupOf P hM
    exact (eigenvalues_of_V_plus (checkFermiSetupOf P hM) P (fun i => gammaTilde P M i.1) (fun _ => rfl)
      (star_ofReal_self P.K1) (star_ofReal_self P.K2star) hs2 hVeq).1 T

end Ising2D
