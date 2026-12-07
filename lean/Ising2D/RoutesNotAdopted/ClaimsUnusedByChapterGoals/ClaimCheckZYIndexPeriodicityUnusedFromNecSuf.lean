/-
# `check(Z)`, `check(Y)` の添字の周期性を必要十分版から導出する（参照用）

本文から参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ退避した
`half_integer_checkZ_periodicity`・`half_integer_checkY_periodicity` の形式化の記録
`ClaimCheckZYIndexPeriodicityAndConjugateIndexUnused.lean` の `checkZ_period`・`checkY_period` を、
必要十分版 `NecSuf.transform_periodic`（`Ising2D/NecSuf/DiscreteFourier.lean`。**整数運動量と共通**）の
重み `w_j = ξ^{-j}`、周波数 `a_j = j`、`ζ = ξ^2` への特殊化として得る。
整数運動量版 `hatZ_hatY_M_periodicity` とまったく同じ必要十分版の別の特殊化である（重みの取り方が違うだけ）。
-/
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimCheckZYIndexPeriodicityAndConjugateIndexUnused
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimAntiperiodicExpSumFromNecSuf

namespace Ising2D

variable {M : ℕ}

/-! ## 添字の周期性を（整数運動量と共通の）必要十分版から導く -/

/-- 半整数運動量の位相因子を「重み × 整数運動量の位相」に分解する:

  `e^{-i b θ~_μ} = e^{iπ b/M} · (e^{-2π√-1/M})^{b μ}`

必要十分版 `NecSuf.transform_periodic`（重み `w_j` と周波数 `a_j` が任意）へ
渡すための形である。 -/
theorem checkPhase_eq_weight_mul (hM : M ≠ 0) (b μ : ℤ) :
    checkPhase M b μ = expPhase (2 * M) (-b) * (expPhase M 1) ^ (b * μ) := by
  rw [← expPhase_eq_zpow_one, checkPhase, ← expPhase_two_mul hM (b * μ), ← expPhase_add]
  congr 1
  ring

/-- **`half_integer_checkZ_periodicity` を `NecSuf.transform_periodic` の特殊化として導いたもの**。

整数運動量の `hatZ_hatY_M_periodicity`（`RoutesNotAdopted/IntegerMomentum/ClaimHatZHatYPeriodicityFromNecSuf.lean`）と
**同じ必要十分版**を、重み `w_j = e^{iπ j/M}` に取り替えて使っているだけである。 -/
theorem checkZ_period_of_necSuf (hM : M ≠ 0) (μ : ℤ) :
    checkZ M (μ + inclusionNNtoZZ M) = checkZ M μ := by
  have hζ : IsPrimitiveRoot (expPhase M 1) M := isPrimitiveRoot_expPhase_one hM
  have h := NecSuf.transform_periodic (K := ℂ) (V := TensorPow M) hM hζ
      (fun j : Fin M => finIndexToZZ M j)
      (fun j : Fin M => expPhase (2 * M) (-(finIndexToZZ M j)))
      (fun j : Fin M => Z j) μ
  have hL : ∀ ν : ℤ, checkZ M ν
      = ∑ j : Fin M, (expPhase (2 * M) (-(finIndexToZZ M j)) *
          (expPhase M 1) ^ ((finIndexToZZ M j) * ν)) • Z j := by
    intro ν
    rw [checkZ]
    exact Finset.sum_congr rfl fun j _ => by rw [checkPhase_eq_weight_mul hM]
  rw [inclusionNNtoZZ_eq_natCast, hL (μ + (M : ℤ)), hL μ]   -- 主張の像 `ι_{ℕ→ℤ}(M)` を、必要十分版に渡す Lean の `Nat.cast` へ移す
  exact h

/-- **`half_integer_checkY_periodicity`**を同じ必要十分版から導いたもの。 -/
theorem checkY_period_of_necSuf (hM : M ≠ 0) (μ : ℤ) :
    checkY M (μ + inclusionNNtoZZ M) = checkY M μ := by
  have hζ : IsPrimitiveRoot (expPhase M 1) M := isPrimitiveRoot_expPhase_one hM
  have h := NecSuf.transform_periodic (K := ℂ) (V := TensorPow M) hM hζ
      (fun j : Fin M => finIndexToZZ M j)
      (fun j : Fin M => expPhase (2 * M) (-(finIndexToZZ M j)))
      (fun j : Fin M => Y j) μ
  have hL : ∀ ν : ℤ, checkY M ν
      = ∑ j : Fin M, (expPhase (2 * M) (-(finIndexToZZ M j)) *
          (expPhase M 1) ^ ((finIndexToZZ M j) * ν)) • Y j := by
    intro ν
    rw [checkY]
    exact Finset.sum_congr rfl fun j _ => by rw [checkPhase_eq_weight_mul hM]
  rw [inclusionNNtoZZ_eq_natCast, hL (μ + (M : ℤ)), hL μ]   -- 主張の像 `ι_{ℕ→ℤ}(M)` を、必要十分版に渡す Lean の `Nat.cast` へ移す
  exact h

end Ising2D
