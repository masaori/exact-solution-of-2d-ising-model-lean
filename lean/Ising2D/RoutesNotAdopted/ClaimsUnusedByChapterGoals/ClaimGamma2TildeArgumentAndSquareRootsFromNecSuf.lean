/-
# 参照用の γ₂ の平方根準備を必要十分版から導く

参照用ノートの負性と平方根の証明に対応する。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRelationGamma2TildeFromNecSuf
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimGamma2TildeArgumentAndSquareRoots

namespace Ising2D

/-- (4) の最初の鎖の具体版 `sq_absGamma2` を `NecSuf.sq_absOf_eq_neg_mul` の特殊化として得る。
必要十分版は同じ等式を左右を入れ替え、像の冪 `(|z|_ℂ)^2` の形で述べるので、`Complex.ofReal_pow` で冪の像へ移して向きを戻す。 -/
theorem sq_absGamma2_of_necSuf (K : IsingConst) (θ : ℝ) :
    -(gamma2 K θ * gamma2 K (-θ)) = ((absGamma2 K θ ^ 2 : ℝ) : ℂ) := by
  rw [Complex.ofReal_pow]
  exact (NecSuf.sq_absOf_eq_neg_mul (gamma2_neg_eq_neg_conj K θ)).symm

/-- `absGamma2_thetaTilde_sq_pos` を `NecSuf.sq_pos_of_pos_chain`（`R := ℝ`）の特殊化として得る。 -/
theorem absGamma2_thetaTilde_sq_pos_of_necSuf (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    0 < absGamma2 P.const (thetaTilde M μ) ^ 2 :=
  NecSuf.sq_pos_of_pos_chain (real_zero_times_is_zero _) (absGamma2_thetaTilde_pos P hM μ)

/-- `neg_absGamma2_thetaTilde_sq_neg` を `NecSuf.neg_neg_of_pos_chain`（`R := ℝ`）の特殊化として得る。 -/
theorem neg_absGamma2_thetaTilde_sq_neg_of_necSuf (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    -(absGamma2 P.const (thetaTilde M μ) ^ 2) < 0 :=
  NecSuf.neg_neg_of_pos_chain (NecSuf.sq_pos_of_pos_chain (real_zero_times_is_zero _) (absGamma2_thetaTilde_pos P hM μ))

end Ising2D
