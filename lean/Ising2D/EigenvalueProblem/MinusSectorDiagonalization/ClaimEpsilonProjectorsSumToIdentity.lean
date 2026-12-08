/-
本文 `epsilon_projectors_sum_to_identity` の具体版。
本文の成分計算と同じ順序で和を単位行列へ変形する。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimMinusProjectorCommutes

namespace Ising2D

open Matrix

/-- **本文 `epsilon_projectors_sum_to_identity`**: `P⁽⁺⁾ + P⁽⁻⁾ = I`。 -/
theorem epsilon_projectors_sum_to_identity (M : ℕ) :
    epsProjPlus M + epsProjMinus M = 1 := by
  ext i j
  calc
    (epsProjPlus M + epsProjMinus M) i j
        = (epsProjPlus M) i j + (epsProjMinus M) i j := by rw [Matrix.add_apply]
    _ = ((1 / 2 : ℂ) • (1 + epsilon M)) i j
          + ((1 / 2 : ℂ) • (1 - epsilon M)) i j := by
            rw [epsProjPlus, epsProjMinus]
    _ = (1 / 2 : ℂ) * (1 + epsilon M) i j
          + (1 / 2 : ℂ) * (1 - epsilon M) i j := by
            rw [Matrix.smul_apply, Matrix.smul_apply, smul_eq_mul, smul_eq_mul]
    _ = (1 / 2 : ℂ) * ((1 : TensorPow M) i j + (epsilon M) i j)
          + (1 / 2 : ℂ) * (1 - epsilon M) i j := by rw [Matrix.add_apply]
    _ = (1 / 2 : ℂ) * ((1 : TensorPow M) i j + (epsilon M) i j)
          + (1 / 2 : ℂ) * ((1 : TensorPow M) i j - (epsilon M) i j) := by
            rw [Matrix.sub_apply]
    _ = (1 / 2 : ℂ) * (((1 : TensorPow M) i j + (epsilon M) i j)
          + ((1 : TensorPow M) i j - (epsilon M) i j)) := by ring
    _ = (1 / 2 : ℂ) * ((1 : TensorPow M) i j + (1 : TensorPow M) i j) := by ring
    _ = (1 / 2 : ℂ) * (2 * (1 : TensorPow M) i j) := by ring
    _ = ((1 / 2 : ℂ) * 2) * (1 : TensorPow M) i j := by ring
    _ = (1 : TensorPow M) i j := by norm_num

end Ising2D
