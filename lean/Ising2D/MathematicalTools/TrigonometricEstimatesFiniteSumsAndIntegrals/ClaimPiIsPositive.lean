/-
# `0 < π`（具体版）

正本: `structured-latex/content/000_calculation_formulae_10_19.ts`
（`calc_formulae_claim_pi_is_positive`、ラベル **`pi_is_positive`**）

本文と同じく、円周率の持ち込み性質に含まれる数値下界を使う。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof

namespace Ising2D

/-- **人手 `pi_is_positive`**: `0 < 3.141592 ≤ π`。 -/
theorem pi_is_positive : 0 < Real.pi := by
  calc
    (0 : ℝ) < 3.141592 := by norm_num
    _ ≤ Real.pi := imported_real_pi_bounds.1

end Ising2D
