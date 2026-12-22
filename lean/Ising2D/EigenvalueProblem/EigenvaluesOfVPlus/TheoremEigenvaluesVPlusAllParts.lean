/-
# `V^{(+)}` の固有値の主張の全部（**具体版**の主の宣言）

対応する人手証明（`structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`）:
`eigenvalues_of_V_plus`（`evenEigen_010_theorem_...`）。

本文の主張 (1)・(2) の各部分を述べる具体版（`TheoremEigenvaluesVPlus.lean` の `VPlus_mul_Qproj`・`Qproj_mul_VPlus`・
大小の比較・`Λ̌_max`・`Λ̌_min`・積・`c^2`、`ClaimEveryEigenvalueOfVPlusIsCheckLambda.lean` の「固有値はどれもある `(Λ̌_ε)_ℂ`」）を
`∧` で束ねる。本文で `eigenvalues_of_V_plus` を引く証明の具体版は、この宣言から要る部分を取り出す。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimEveryEigenvalueOfVPlusIsCheckLambda
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimSecondTransferMatrixPauliForm

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- **原文 `eigenvalues_of_V_plus` の主張の全部**（主の宣言）:
(1) `V^{(+)}Q̌_ε = Q̌_εV^{(+)} = (Λ̌_ε)_ℂQ̌_ε`、`V^{(+)}` の固有値（`def_eigenvalue` の `IsEigenvalue`）はどれもある `ε` の `(Λ̌_ε)_ℂ` に等しい（人手の範囲の `M_col ≥ 1`）、
(2) `Λ̌_{(0,…,0)} ≤ Λ̌_ε ≤ Λ̌_{(1,…,1)}`、`Λ̌_max`・`Λ̌_min` の式、`Λ̌_maxΛ̌_min = (2 sinh 2K_2)^{M_col}`、`(Λ̌_maxΛ̌_min)_ℂ = c^2`。 -/
theorem eigenvalues_of_V_plus (F : CheckFermiSetup M) (P : IsingParam) (g : CheckIdx M → ℝ)
    (hg : ∀ i : CheckIdx M, g i = gammaFn P (thetaTilde M i.1))
    {K1 K2star : ℂ} {s2 : ℝ} {c : ℂ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2)
    (hVeq : VPlus M s2 K1 K2star = c • F.Vprime g) (hcne : c ≠ 0) :
    (∀ T : Finset (CheckIdx M),
      VPlus M s2 K1 K2star * F.Qproj T = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T ∧
      F.Qproj T * VPlus M s2 K1 K2star = ((checkBigLambda F g s2 T : ℝ) : ℂ) • F.Qproj T) ∧
    (∀ lam : ℂ, M ≠ 0 → IsEigenvalue (VPlus M s2 K1 K2star) lam →
      ∃ T : Finset (CheckIdx M), ((checkBigLambda F g s2 T : ℝ) : ℂ) = lam) ∧
    (∀ T : Finset (CheckIdx M),
      checkBigLambda F g s2 (∅ : Finset (CheckIdx M)) ≤ checkBigLambda F g s2 T ∧
      checkBigLambda F g s2 T ≤ checkBigLambda F g s2 Finset.univ) ∧
    checkBigLambda F g s2 Finset.univ
      = (2 * s2) ^ ((M : ℝ) / 2) * Real.exp ((1 / 2) * ∑ j : Fin M, g (CheckFermiSetup.checkIdxOfFin j)) ∧
    checkBigLambda F g s2 (∅ : Finset (CheckIdx M))
      = (2 * s2) ^ ((M : ℝ) / 2) * Real.exp (-((1 / 2) * ∑ j : Fin M, g (CheckFermiSetup.checkIdxOfFin j))) ∧
    checkBigLambda F g s2 Finset.univ * checkBigLambda F g s2 (∅ : Finset (CheckIdx M)) = (2 * s2) ^ M ∧
    ((checkBigLambda F g s2 Finset.univ * checkBigLambda F g s2 (∅ : Finset (CheckIdx M)) : ℝ) : ℂ) = c ^ 2 := by
  refine ⟨fun T => ⟨VPlus_mul_Qproj F g hK1 hK2 hs2 hVeq hcne T, Qproj_mul_VPlus F g hK1 hK2 hs2 hVeq hcne T⟩, ?_,
    fun T => ⟨checkBigLambda_empty_le_checkBigLambda F P g hg hs2 T,
      checkBigLambda_le_checkBigLambda_univ F P g hg hs2 T⟩,
    checkBigLambda_max_eq F g s2, checkBigLambda_min_eq F g s2, checkBigLambda_max_mul_min F g hs2,
    checkBigLambda_max_mul_min_eq_c_sq F g hK1 hK2 hs2 hVeq hcne⟩
  intro lam hM hlam
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 1 := ⟨M - 1, by omega⟩
  exact exists_checkBigLambda_eq_of_eigenvalue F g hK1 hK2 hs2 hVeq hcne hlam

/-- 本文 `eigenvalues_of_V_plus` (2) の最大比較。`ǧ` は具体的な `checkG` の有限和である。 -/
theorem checkBigLambda_le_checkBigLambda_univ_concrete (F : CheckFermiSetup M)
    (P : IsingParam) (hM2 : 2 ≤ M) (T : Finset (CheckIdx M)) :
    checkBigLambda F (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) T ≤
      checkBigLambda F (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) Finset.univ := by
  have hs2 : 0 < Real.sinh (2 * P.K2) := by
    have h := secondTransferPrefactor_base_pos P.K2_pos
    linarith
  have ha : 0 ≤ (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) :=
    le_of_lt (Real.rpow_pos_of_pos (by linarith) _)
  calc
    checkBigLambda F (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) T
        = (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
            Real.exp (checkG P M hM2 T) := checkBigLambda_eq_checkG F P hM2 _ T
    _ ≤ (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
          Real.exp (checkG P M hM2 Finset.univ) :=
      mul_le_mul_of_nonneg_left
        (real_exp_le_exp_of_le (checkG_le_checkG_univ P hM2 T)) ha
    _ = checkBigLambda F (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) Finset.univ :=
      (checkBigLambda_eq_checkG F P hM2 _ Finset.univ).symm

/-- 本文 `eigenvalues_of_V_plus` (2) の最小比較。`ǧ` は具体的な `checkG` の有限和である。 -/
theorem checkBigLambda_empty_le_checkBigLambda_concrete (F : CheckFermiSetup M)
    (P : IsingParam) (hM2 : 2 ≤ M) (T : Finset (CheckIdx M)) :
    checkBigLambda F (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) ∅ ≤
      checkBigLambda F (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) T := by
  have hs2 : 0 < Real.sinh (2 * P.K2) := by
    have h := secondTransferPrefactor_base_pos P.K2_pos
    linarith
  have ha : 0 ≤ (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) :=
    le_of_lt (Real.rpow_pos_of_pos (by linarith) _)
  calc
    checkBigLambda F (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) ∅
        = (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
            Real.exp (checkG P M hM2 ∅) := checkBigLambda_eq_checkG F P hM2 _ ∅
    _ ≤ (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) *
          Real.exp (checkG P M hM2 T) :=
      mul_le_mul_of_nonneg_left
        (real_exp_le_exp_of_le (checkG_empty_le_checkG P hM2 T)) ha
    _ = checkBigLambda F (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) T :=
      (checkBigLambda_eq_checkG F P hM2 _ T).symm

/-- 本文 `eigenvalues_of_V_plus` (2) の最大・最小比較を合わせた具体形。 -/
theorem checkBigLambda_bounds_concrete (F : CheckFermiSetup M) (P : IsingParam)
    (hM2 : 2 ≤ M) (T : Finset (CheckIdx M)) :
    checkBigLambda F (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) ∅ ≤
      checkBigLambda F (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) T ∧
    checkBigLambda F (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) T ≤
      checkBigLambda F (fun i => gammaTilde P M i.1) (Real.sinh (2 * P.K2)) Finset.univ :=
  ⟨checkBigLambda_empty_le_checkBigLambda_concrete F P hM2 T,
    checkBigLambda_le_checkBigLambda_univ_concrete F P hM2 T⟩

end Ising2D
