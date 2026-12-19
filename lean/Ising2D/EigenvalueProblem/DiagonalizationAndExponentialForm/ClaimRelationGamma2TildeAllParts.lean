/-
# 半整数運動量のガンマ係数の正値性（具体版）

本文 `relation_of_gamma_2_theta_tilde` の (3) を、行列式の証明が使う形で述べる。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRelationGamma2Tilde

namespace Ising2D

/-- **原文 `relation_of_gamma_2_theta_tilde` (3)** の絶対値の正値性。 -/
theorem relation_of_gamma_2_theta_tilde_abs_pos (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    0 < absGamma2 P.const (thetaTilde M μ) :=
  absGamma2_thetaTilde_pos P hM μ

end Ising2D
