/-
# 実ベクトルのノルムの二乗の零判定と正値性

参照用の証明で使う補助主張。本文の証明では、零でないベクトルのノルムの正値性を
`norm_of_normalized_real_vector_is_one` から得る。
-/
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.RealMatrixBilinearFormAndNorm

namespace Ising2D

variable {n : Type*} [Fintype n] [DecidableEq n]

theorem vecNormSq_eq_zero_iff {x : n → ℝ} : vecNormSq x = 0 ↔ x = 0 := by
  rw [vecNormSq_eq_sum]
  constructor
  · intro h
    funext i
    have := (Finset.sum_eq_zero_iff_of_nonneg (fun j _ => sq_nonneg (x j))).mp h i
      (Finset.mem_univ i)
    simpa using pow_eq_zero_iff (n := 2) (by norm_num) |>.mp this
  · rintro rfl
    simp

theorem vecNormSq_pos {x : n → ℝ} (hx : x ≠ 0) : 0 < vecNormSq x :=
  lt_of_le_of_ne (vecNormSq_nonneg x) (fun h => hx (vecNormSq_eq_zero_iff.mp h.symm))

end Ising2D
