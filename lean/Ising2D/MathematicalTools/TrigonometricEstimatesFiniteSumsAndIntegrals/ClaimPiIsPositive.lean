/-
# `0 < π`（具体版）

本文 `pi_is_positive` の二段に対応する。円周率の数値は本文が証明なしに持ち込む
`real_cos_sin_and_pi_used_without_proof` の具体版を使う。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof

namespace Ising2D

/-- **人手 `pi_is_positive`**: `0 < π`。 -/
theorem pi_is_positive : 0 < Real.pi := by
  calc (0 : ℝ)
      < 3.141592 := by norm_num
    _ ≤ Real.pi := imported_real_pi_bounds.1

end Ising2D
