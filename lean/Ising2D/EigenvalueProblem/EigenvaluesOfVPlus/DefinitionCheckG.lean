/-
# 本文 `def_check_g` の具体的な有限和

`M_col ≥ 2`、`K_1,K_2 > 0`、`ε : 𝓜̌ → {0,1}` を本文のまま持つ。
`ε` は `ε_μ = 1` の添字集合 `T` で表す。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimEigenvaluesCheckVprime
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionGammaTildeMu

namespace Ising2D

variable {M : ℕ}

/-- `def_check_index_set` の `𝓜̌ = {1,…,M_col}` に沿って、`CheckIdx M` 上の実数和を
`checkIdxOfFin j`（`finIndexToZZ M j` の像）で添字付け直す。 -/
theorem sum_checkIdx_eq_sum_fin_real (f : CheckIdx M → ℝ) :
    ∑ i : CheckIdx M, f i = ∑ j : Fin M, f (CheckFermiSetup.checkIdxOfFin j) :=
  finset_sum_real_eq_finite_sum_over_numbering CheckFermiSetup.checkIdxOfFin
    ⟨CheckFermiSetup.checkIdxOfFin_injective, CheckFermiSetup.checkIdxOfFin_surjective⟩ f

open CheckFermiSetup in
/-- `eigenvalues_of_check_Vprime` の `ǧ(ε)` の実数和を、`def_check_index_set` の
`𝓜̌ = {1,…,M_col}` に沿って `checkIdxOfFin j`（`finIndexToZZ M j` の像）で添字付け直す。 -/
theorem gval_eq_sum_fin_real (F : CheckFermiSetup M) (g : CheckIdx M → ℝ) (T : Finset (CheckIdx M)) :
    F.gval g T = ∑ j : Fin M, g (checkIdxOfFin j) * halfSign (binOfMem T (checkIdxOfFin j)) := by
  rw [CheckFermiSetup.gval]
  exact sum_checkIdx_eq_sum_fin_real _

/-- 本文 `def_check_g` の有限実数和。`T` は `ε_μ = 1` となる添字の集合で、
`checkIdxOfFin j` の値は本文の `μ = j + 1` に当たる。 -/
noncomputable def checkG (P : IsingParam) (M : ℕ) (_hM2 : 2 ≤ M)
    (T : Finset (CheckIdx M)) : ℝ :=
  ∑ j : Fin M, gammaTilde P M (CheckFermiSetup.checkIdxOfFin j).1 *
    (((binOfMem T (CheckFermiSetup.checkIdxOfFin j)).val : ℝ) - 1 / 2)

/-- 二値の値を実数に含めた `ε_μ - 1/2` は、既存の `halfSign` と等しい。 -/
theorem halfSign_eq_val_sub_half (e : Fin 2) :
    halfSign e = (e.val : ℝ) - 1 / 2 := by
  fin_cases e <;> norm_num [halfSign]

/-- 本文 `def_check_g` の具体的な和は、固有値の証明で使う `gval` に等しい。 -/
theorem checkG_eq_gval (F : CheckFermiSetup M) (P : IsingParam)
    (hM2 : 2 ≤ M) (T : Finset (CheckIdx M)) :
    checkG P M hM2 T = F.gval (fun i => gammaTilde P M i.1) T := by
  rw [checkG, gval_eq_sum_fin_real]
  apply Finset.sum_congr rfl
  intro j _
  rw [halfSign_eq_val_sub_half]

/-- 本文 `eigenvalues_of_check_Vprime` の全結論を、具体的な `γ(θ̃_μ)` と
`def_check_g` の有限和で述べたもの。 -/
theorem eigenvalues_of_check_Vprime_checkG (F : CheckFermiSetup M) (P : IsingParam)
    (hM2 : 2 ≤ M) :
    (∀ T : Finset (CheckIdx M),
      F.Vprime (fun i => gammaTilde P M i.1) * F.Qproj T =
        ((Real.exp (checkG P M hM2 T) : ℝ) : ℂ) • F.Qproj T ∧
      F.Qproj T * F.Vprime (fun i => gammaTilde P M i.1) =
        ((Real.exp (checkG P M hM2 T) : ℝ) : ℂ) • F.Qproj T) ∧
    (∀ (T : Finset (CheckIdx M)) (y : Conf M → ℂ), M ≠ 0 →
      (∃ x, y = (F.Qproj T).mulVec x) → y ≠ 0 →
      y ≠ 0 ∧ (F.Vprime (fun i => gammaTilde P M i.1)).mulVec y =
        ((Real.exp (checkG P M hM2 T) : ℝ) : ℂ) • y) := by
  simpa only [← checkG_eq_gval F P hM2] using
    F.eigenvalues_of_check_Vprime (fun i => gammaTilde P M i.1)

end Ising2D
