/-
有限列に対する Cauchy--Schwarz の不等式の具体版。
正本: `structured-latex/content/002_linear_space_general.ts` の `real_finite_sequence_cauchy_schwarz`。
非負二次式に `R/Q` を代入する本文の証明に対応する。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Mathlib.Analysis.RCLike.Basic
import Mathlib.Analysis.InnerProductSpace.PiL2

namespace Ising2D

/-- 人手 `real_finite_sequence_cauchy_schwarz`: 有限列に対する Cauchy--Schwarz の不等式
`(Σ_k u_k v_k)² ≤ (Σ_k u_k²)(Σ_k v_k²)`。 -/
theorem real_finite_sum_cauchy_schwarz {α : Type*} (s : Finset α) (u v : α → ℝ) :
    (∑ k ∈ s, u k * v k) ^ 2 ≤ (∑ k ∈ s, u k ^ 2) * (∑ k ∈ s, v k ^ 2) := by
  have hQ0 : 0 ≤ ∑ k ∈ s, v k ^ 2 := Finset.sum_nonneg fun k _ => sq_nonneg _
  rcases hQ0.eq_or_lt with hQ | hQ
  · -- `Q = 0`: 非負数の有限和が `0` なので各 `v_k² = 0`、すなわち `v_k = 0`、よって `R = 0`
    have hv : ∀ k ∈ s, v k = 0 := fun k hk =>
      pow_eq_zero_iff (two_ne_zero) |>.1
        ((Finset.sum_eq_zero_iff_of_nonneg (fun k _ => sq_nonneg (v k))).1 hQ.symm k hk)
    have hR : ∑ k ∈ s, u k * v k = 0 := Finset.sum_eq_zero fun k hk => by rw [hv k hk, real_times_zero_is_zero]
    rw [hR, ← hQ, real_times_zero_is_zero, square_of_real_number_is_product 0, real_times_zero_is_zero]
  · -- `Q > 0`
    set P := ∑ k ∈ s, u k ^ 2
    set Q := ∑ k ∈ s, v k ^ 2
    set R := ∑ k ∈ s, u k * v k
    have hquad : ∀ t : ℝ, 0 ≤ P - 2 * t * R + t ^ 2 * Q := fun t =>
      calc (0 : ℝ)
          ≤ ∑ k ∈ s, (u k - t * v k) ^ 2 := Finset.sum_nonneg fun k _ => sq_nonneg _
                                                           -- 実数の平方は非負、非負数の有限和は非負
        _ = ∑ k ∈ s, (u k ^ 2 - 2 * t * (u k * v k) + t ^ 2 * v k ^ 2) :=
            Finset.sum_congr rfl fun k _ => by ring        -- 分配律
        _ = P - 2 * t * R + t ^ 2 * Q := by                 -- `P, Q, R` の置き方と有限和の分解
            simp only [P, Q, R, ← Finset.sum_coe_sort s]
            rw [finite_sum_of_real_sums_fintype, finite_sum_of_real_differences_fintype,
              finite_sum_of_real_scalar_multiples_fintype, finite_sum_of_real_scalar_multiples_fintype]
    have hQne : Q ≠ 0 := hQ.ne'
    have h1 : 0 ≤ P - R ^ 2 / Q :=
      calc (0 : ℝ)
          ≤ P - 2 * (R / Q) * R + (R / Q) ^ 2 * Q := hquad (R / Q)  -- `t = R/Q` を代入
        _ = P - 2 * (R ^ 2 / Q) + R ^ 2 / Q := by field_simp      -- `Q > 0` による約分
        _ = P - R ^ 2 / Q := by ring                              -- 同類項をまとめる
    calc R ^ 2
        = R ^ 2 / Q * Q := by field_simp                    -- `Q > 0` と `ℝ` の四則
      _ ≤ P * Q := mul_le_mul_of_nonneg_right (by linarith) hQ.le
                                                           -- `R²/Q ≤ P` と、正の数 `Q` を掛けても順序が保たれる

end Ising2D
