/-
# `V^{(+)}` の固有値の主張全体を本文の結合定数と有限和で述べる具体版

本文 `eigenvalues_of_V_plus` の (1) と (2)。`Λ̌_ε` の指数は
`def_check_g` の `γ(θ̃_μ)(ε_μ−1/2)` の有限和である。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.TheoremEigenvaluesVPlusForCheckFermiSetupOf

namespace Ising2D

variable {M : ℕ}

/-- 本文 `eigenvalues_of_V_plus` の具体形。`IsingParam` が `K_1,K_2 > 0` を持つ。 -/
theorem eigenvalues_of_V_plus_concrete (P : IsingParam) (hM2 : 2 ≤ M) :
    let F : CheckFermiSetup M := checkFermiSetupOf P (by omega)
    let s2 := Real.sinh (2 * P.K2)
    let C : ℝ := (2 * s2) ^ ((M : ℝ) / 2)
    let Λ : Finset (CheckIdx M) → ℝ := fun T => C * Real.exp (checkG P M hM2 T)
    (∀ T : Finset (CheckIdx M),
      VPlus M s2 (P.K1 : ℂ) (P.K2star : ℂ) * F.Qproj T = ((Λ T : ℝ) : ℂ) • F.Qproj T ∧
      F.Qproj T * VPlus M s2 (P.K1 : ℂ) (P.K2star : ℂ) = ((Λ T : ℝ) : ℂ) • F.Qproj T) ∧
    (∀ lam : ℂ, IsEigenvalue (VPlus M s2 (P.K1 : ℂ) (P.K2star : ℂ)) lam →
      ∃ T : Finset (CheckIdx M), ((Λ T : ℝ) : ℂ) = lam) ∧
    (∀ T : Finset (CheckIdx M), Λ ∅ ≤ Λ T ∧ Λ T ≤ Λ Finset.univ) ∧
    Λ Finset.univ = C * Real.exp ((1 / 2) * ∑ j : Fin M, gammaTilde P M (CheckFermiSetup.checkIdxOfFin j).1) ∧
    Λ ∅ = C * Real.exp (-((1 / 2) * ∑ j : Fin M, gammaTilde P M (CheckFermiSetup.checkIdxOfFin j).1)) ∧
    Λ Finset.univ * Λ ∅ = (2 * s2) ^ M ∧
    ((Λ Finset.univ * Λ ∅ : ℝ) : ℂ) = (C : ℂ) ^ 2 := by
  let hM : M ≠ 0 := by omega
  let F := checkFermiSetupOf P hM
  let s2 := Real.sinh (2 * P.K2)
  let C : ℝ := (2 * s2) ^ ((M : ℝ) / 2)
  let Λ : Finset (CheckIdx M) → ℝ := fun T => C * Real.exp (checkG P M hM2 T)
  have hs2 : 0 < s2 := by
    have h := secondTransferPrefactor_base_pos P.K2_pos
    dsimp [s2]
    linarith
  have hVeq : VPlus M s2 (P.K1 : ℂ) (P.K2star : ℂ) = (C : ℂ) • F.Vprime (fun i => gammaTilde P M i.1) :=
    constant_c_value_even_sector_checkFermiSetupOf P hM hM2
  have hCpos : 0 < C := by
    dsimp [C, s2]
    exact V2_prefactor_pos P.K2_pos M
  have hcne : (C : ℂ) ≠ 0 := by
    exact_mod_cast (ne_of_gt hCpos)
  have hgen := eigenvalues_of_V_plus F P (fun i => gammaTilde P M i.1) (fun _ => rfl)
    (star_ofReal_self P.K1) (star_ofReal_self P.K2star) hs2 hVeq hcne
  refine ⟨?_, ?_, ?_, ?_, ?_, ?_, ?_⟩
  · intro T
    exact VPlus_mul_Qproj_checkFermiSetupOf P hM hM2 T
  · intro lam hlam
    obtain ⟨T, hT⟩ := hgen.2.1 lam hM hlam
    exact ⟨T, by simpa only [checkBigLambda_eq_checkG F P hM2] using hT⟩
  · intro T
    have hb := checkBigLambda_bounds_concrete F P hM2 T
    simpa only [checkBigLambda_eq_checkG F P hM2] using hb
  · simpa only [checkBigLambda_eq_checkG F P hM2] using hgen.2.2.2.1
  · simpa only [checkBigLambda_eq_checkG F P hM2] using hgen.2.2.2.2.1
  · simpa only [checkBigLambda_eq_checkG F P hM2] using hgen.2.2.2.2.2.1
  · simpa only [checkBigLambda_eq_checkG F P hM2] using hgen.2.2.2.2.2.2

end Ising2D
