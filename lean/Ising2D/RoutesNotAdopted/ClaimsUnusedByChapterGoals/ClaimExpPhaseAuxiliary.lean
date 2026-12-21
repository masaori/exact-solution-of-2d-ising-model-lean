/-
# 参照用経路の指数位相の補助

`expPhase` の定義は本文の具体版でも使う。以下の補助主張は、参照用に退避した
Fourier 計算と、必要十分版からの導出でだけ使う。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimAntiperiodicExpSum

namespace Ising2D

/-- 指数法則 `exp(-2π√-1(k+l)/M) = exp(-2π√-1 k/M) exp(-2π√-1 l/M)`。 -/
theorem expPhase_add (M : ℕ) (k l : ℤ) :
    expPhase M (k + l) = expPhase M k * expPhase M l := by
  rw [expPhase, expPhase, expPhase, ← Complex.exp_add]
  congr 1
  push_cast
  ring


/-- `expPhase M (n k) = (expPhase M k)^n`（`n : ℕ`）。 -/
theorem expPhase_natCast_mul (M : ℕ) (n : ℕ) (k : ℤ) :
    expPhase M ((n : ℤ) * k) = expPhase M k ^ n := by
  unfold expPhase
  have harg : -(2 * (Real.pi : ℂ) * Complex.I * (((n : ℤ) * k : ℤ) : ℂ)) / (M : ℂ) =
      (((((n : ℤ) : ℝ) : ℂ)) * (-(2 * (Real.pi : ℂ) * Complex.I * (k : ℂ)) / (M : ℂ))) := by
    push_cast
    ring
  rw [harg]
  exact complex_exp_of_natural_number_multiple_is_power n _

/-- `expPhase` を `M` 次の原始単位根のべきとして書く。 -/
theorem expPhase_eq_zpow (M : ℕ) (k : ℤ) :
    expPhase M k = (Complex.exp (2 * (Real.pi : ℂ) * Complex.I / (M : ℂ))) ^ (-k) := by
  rw [← Complex.exp_int_mul, expPhase]
  congr 1
  push_cast
  ring


/-- `exp(-2π√-1 k/M) = 1 ⟺ M ∣ k`。 -/
theorem expPhase_eq_one_iff {M : ℕ} (hM : M ≠ 0) (k : ℤ) :
    expPhase M k = 1 ↔ (M : ℤ) ∣ k := by
  rw [expPhase_eq_zpow, (Complex.isPrimitiveRoot_exp M hM).zpow_eq_one_iff_dvd, dvd_neg]

/-- `expPhase N (l a) = (expPhase N a)^l`（`l : ℤ`）。 -/
theorem expPhase_zpow (N : ℕ) (l a : ℤ) : expPhase N (l * a) = (expPhase N a) ^ l := by
  rw [expPhase, expPhase, ← Complex.exp_int_mul]
  congr 1
  push_cast
  ring


end Ising2D
