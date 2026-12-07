import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionThetaGamma

namespace Ising2D

variable (K : IsingConst) (θ : ℝ)

/-- `γ_2(θ) = 0 ⟺ γ_2(-θ) = 0`。参照用ノート
`integer_momentum_route_not_adopted.ts` の固有ベクトルの場合分けで使う補助の系。 -/
theorem gamma2_neg_eq_zero_iff : gamma2 K (-θ) = 0 ↔ gamma2 K θ = 0 := by
  rw [gamma2_neg_eq_neg_conj, neg_eq_zero, star_eq_zero]

end Ising2D
