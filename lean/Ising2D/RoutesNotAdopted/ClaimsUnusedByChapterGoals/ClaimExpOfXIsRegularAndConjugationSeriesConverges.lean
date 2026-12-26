/-
# `exp(X)` の正則性と、`exp(X) A exp(-X)` の級数の収束を主張として述べた部分（**具体版**、本文不採用）

対応する人手証明: もと本文 `<exp_X_Y_exp_-X>`（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の
`TV1_hatZ_hatY_006_claim_exp_conjugation`）の主張のうち、「`exp(X)` は正則であり、右辺の級数は `Mat(d,ℂ)` において収束して」と
正則性と収束を主張として述べていた部分。2026-12-13 に参照用ノート
`structured-latex/notes/blocks_unreached_from_final_theorems.ts` へ移した。
本文の主張は三つの等号だけを述べ、正則性と収束は `matrix_exp_conjugation` (3)・(1) を引く前提に改めた。
三つの等号の具体版は `EigenvalueProblem/ReductionToATheta/ClaimExpConjugation.lean` に残る。

二つの最終定理の証明は、この主張の三つの等号だけを使い（`ClaimTActionsOnCheck.lean` の `matExp_conj_eq_adSeriesSum`、
`ClaimTActionsOnIntegerFourier.lean` の第 3 の等号）、正則性（`IsUnit`）・部分和の収束（`Tendsto`）・級数の和（`HasSum`）を使わない。

Lean の `HasSum` は和の順序に依らない収束（無条件収束）なので、`hasSum_matExp_conj` は本文の「級数が収束する」
（部分和 `P_N` の収束、`matrix_exp_conjugation` の Step 6）に加えて、絶対収束 `‖(1/m!) ad_X^m(Y)‖ ≤ (2‖X‖)^m/m! ‖Y‖`
（`Ising2D.norm_adPow_le`・`summable_adPow_series`）を確かめて得る。この評価は人手の行ではない。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExpConjugation

namespace Ising2D

open NormedSpace Nat Filter Topology
open scoped Matrix.Norms.Frobenius

set_option backward.isDefEq.respectTransparency false

variable {M : ℕ}

/-- もと本文 `<exp_X_Y_exp_-X>` の主張の「`exp(X)` は正則であり、右辺の級数は収束して」:
`exp(X)` は正則（逆元 `exp(-X)` を持つ単元 `Ising2D.matExpUnitsOfExpProduct X`）で、部分和 `P_N` は `exp(X) A exp(-X)` へ収束する
（本文 Step 3 の `matrix_exp_conjugation` (3) と Step 1 の `matrix_exp_conjugation` (1)）。 -/
theorem exp_X_Y_exp_neg_X_isUnit_and_tendsto (X A : TensorPow M) :
    IsUnit (matExp X) ∧
      Filter.Tendsto (adPartialSum X A) Filter.atTop (nhds (matExp X * A * matExp (-X))) :=
  ⟨⟨matExpUnitsOfExpProduct X, rfl⟩, (matrix_exp_conjugation X A).1⟩

/-- Lean の `HasSum`（無条件収束）へ移すための絶対収束の評価 `‖ad_X^m(Y)‖ ≤ (2‖X‖)^m ‖Y‖`。
人手の行ではない（人手の「収束」は部分和 `P_N` の収束であり、Step 6 がそれを示す）。 -/
theorem norm_adPow_le (X Y : TensorPow M) : ∀ m : ℕ, ‖adPow X m Y‖ ≤ (2 * ‖X‖) ^ m * ‖Y‖
  | 0 => by simp
  | m + 1 => by
      rw [adPow_succ]
      calc ‖X * adPow X m Y - adPow X m Y * X‖
          ≤ ‖X * adPow X m Y‖ + ‖adPow X m Y * X‖ := norm_sub_le _ _
        _ ≤ ‖X‖ * ‖adPow X m Y‖ + ‖adPow X m Y‖ * ‖X‖ :=
            add_le_add (matrix_norm_submultiplicativity _ _) (matrix_norm_submultiplicativity _ _)
        _ = 2 * ‖X‖ * ‖adPow X m Y‖ := by ring
        _ ≤ 2 * ‖X‖ * ((2 * ‖X‖) ^ m * ‖Y‖) :=
            mul_le_mul_of_nonneg_left (norm_adPow_le X Y m) (by positivity)
        _ = (2 * ‖X‖) ^ (m + 1) * ‖Y‖ := by ring

/-- 級数 `Σ_n (1/n!) ad_X^n(A)` は Lean の `Summable`（無条件収束）の意味でも収束する（`norm_adPow_le` による絶対収束）。
人手の行ではない。 -/
theorem summable_adPow_series (X A : TensorPow M) :
    Summable (fun n : ℕ => ((n ! : ℂ))⁻¹ • adPow X n A) := by
  refine Summable.of_norm_bounded
    ((Real.summable_pow_div_factorial (2 * ‖X‖)).mul_right ‖A‖) fun n => ?_
  rw [norm_smul, norm_inv, Complex.norm_natCast, div_eq_inv_mul, mul_assoc]
  exact mul_le_mul_of_nonneg_left (norm_adPow_le X A n) (inv_nonneg.2 (Nat.cast_nonneg _))

/-- もと本文 `<exp_X_Y_exp_-X>` の級数の収束を Lean の `HasSum` で述べたもの: 入れ子交換子の部分和が行列指数関数による共役へ
収束することと、その級数が無条件収束することから得る。 -/
theorem hasSum_matExp_conj (X A : TensorPow M) :
    HasSum (fun n : ℕ => ((n ! : ℂ))⁻¹ • adPow X n A) (matExp X * A * matExp (-X)) := by
  have hsum := (summable_adPow_series X A).hasSum
  have htsum : Tendsto (adPartialSum X A) atTop
      (𝓝 (∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow X n A)) := by
    convert ((tendsto_add_atTop_iff_nat 1).2 hsum.tendsto_sum_nat) using 1
    funext n
    rfl
  have hconj : Tendsto (adPartialSum X A) atTop
      (𝓝 (matExp X * A * matExp (-X))) :=
    tendsto_iff_norm_sub_tendsto_zero.2 (adPartialSum_tendsto X A)
  rw [tendsto_nhds_unique htsum hconj] at hsum
  exact hsum

end Ising2D
