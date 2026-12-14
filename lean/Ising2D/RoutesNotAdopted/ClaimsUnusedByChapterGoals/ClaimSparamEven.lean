/-
`gamma_kappa_identity` の式から得られる偶関数性。最終定理の証明では使わない。
人手証明は参照用ノートの「γ の κ に関する偶関数性」に置く。
-/
import Ising2D.CriticalPoint.CriticalPointAndLogDivergence.DefinitionKappaAndCritical

namespace Ising2D

theorem Sparam_even (κ A θ : ℝ) :
    Real.sinh (-κ / 2) ^ 2 + A * Real.sin (θ / 2) ^ 2
      = Real.sinh (κ / 2) ^ 2 + A * Real.sin (θ / 2) ^ 2 := by
  rw [show -κ / 2 = -(κ / 2) by ring, sinh_is_odd (κ / 2), neg_sq]

end Ising2D
