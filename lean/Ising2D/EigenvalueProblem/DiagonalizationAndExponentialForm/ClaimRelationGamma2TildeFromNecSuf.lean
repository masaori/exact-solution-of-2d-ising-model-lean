/-
# `relation_of_gamma_2_theta_tilde` の等式と `|γ_2| > 0`（具体版を必要十分版から導く）

具体版 `ClaimRelationGamma2Tilde.lean` の (2) の等式と (3) の正値性を、必要十分版 `Ising2D/NecSuf/NegConjPair.lean` の特殊化として導く。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRelationGamma2Tilde
import Ising2D.NecSuf.NegConjPair

namespace Ising2D

/-- (2) の等式の具体版 `gamma2_mul_gamma2_neg_eq_neg_absSq` を `NecSuf.mul_of_eq_neg_conj` の特殊化として得る。
必要十分版の右辺 `-((normSq : ℝ) : ℂ)` の符号反転を像の中へ入れるのは `Complex.ofReal_neg`。 -/
theorem gamma2_mul_gamma2_neg_eq_neg_absSq_of_necSuf (K : IsingConst) (θ : ℝ) :
    gamma2 K θ * gamma2 K (-θ) = ((-(absGamma2 K θ ^ 2) : ℝ) : ℂ) := by
  rw [Complex.ofReal_neg, absGamma2, Real.sq_sqrt (Complex.normSq_nonneg _)]
  exact NecSuf.mul_of_eq_neg_conj (gamma2_neg_eq_neg_conj K θ)

/-- (3) の `|γ_2(θ)| > 0` の具体版 `absGamma2_pos_of_ne_zero` を `NecSuf.absOf_pos`（`z := γ_2(θ)`）の特殊化として得る。 -/
theorem absGamma2_pos_of_ne_zero_of_necSuf (K : IsingConst) (θ : ℝ) (hga : gamma2 K θ ≠ 0) :
    0 < absGamma2 K θ :=
  NecSuf.absOf_pos hga

end Ising2D
