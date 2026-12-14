/-
# `eigenvalues_of_V_minus` を `HatFermiSetup` の結合定数について仮定なしで述べた形（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`（ラベル **`eigenvalues_of_V_minus`**）

本文の `eigenvalues_of_V_minus` は射影の左右の固有値等式と、全固有値を尽くすことを述べる。
両側の等式は `eigenvalues_VMinus`、尽くす証明は `exists_minusLambda_eq_of_eigenvalue` が受け持つ。
どちらにも本文が引く `constant_c_value_odd_sector` の定数倍の式を渡す。

必要十分版は置かない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEveryEigenvalueVMinus
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionRealMatrixOfRealEntryMatrix

namespace Ising2D

open Matrix

namespace HatFermiSetup

/-- **本文 `eigenvalues_of_V_minus`** を `HatFermiSetup` の結合定数について仮定なしで述べた形:
`V^{(−)}Q̂_ε = (Λ̂_ε)_ℂQ̂_ε`、`Q̂_εV^{(−)} = (Λ̂_ε)_ℂQ̂_ε`、すべての固有値はある `Λ̂_ε` に等しい。
定数倍の式を `constant_c_value_odd_sector` から取り、左右の等式と尽くす証明に代入する。 -/
theorem eigenvalues_VMinus_of_setup {r : ℕ} (F : HatFermiSetup (r + 2)) (T : Finset (HatIdx (r + 2))) :
    (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 * F.Qproj T = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • F.Qproj T ∧
      F.Qproj T * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • F.Qproj T) ∧
    (∀ lam : ℂ, IsEigenvalue (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2) lam →
      ∃ T' : Finset (HatIdx (r + 2)), ((F.minusLambda F.P.K2 T' : ℝ) : ℂ) = lam) := by
  have hV := (constant_c_value_odd_sector F).2
  have hpositive := V2_prefactor_pos F.P.K2_pos (r + 2)
  have hcne :
      ((((2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) : ℝ) : ℂ)) ≠ 0 := by
    intro hzero
    have hreal : (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) = (0 : ℝ) :=
      inclusion_rr_to_cc_is_injective (by simpa only [Complex.ofReal_zero] using hzero)
    exact (ne_of_gt hpositive) hreal
  exact ⟨F.eigenvalues_VMinus F.P.K1 F.P.K2_pos hcne hV T,
    fun _ hlam => F.exists_minusLambda_eq_of_eigenvalue F.P.K1 F.P.K2_pos hcne hV hlam⟩

end HatFermiSetup

end Ising2D
