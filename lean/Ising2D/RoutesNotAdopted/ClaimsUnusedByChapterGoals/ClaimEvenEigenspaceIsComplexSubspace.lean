/-
# `𝓕^{(+)}` は零・和・複素スカラー倍で閉じる（形式化の記録。人手の本文からは退避済み）

対応する人手の主張は、2026-12-07 に本文 `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts` から
参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ主張と証明ごと退避した
（もとのブロック `transfer_matrix_004_claim_even_eigenspace_is_complex_subspace`、ラベル `even_eigenspace_is_complex_subspace`）。
本文のどのブロックの主張と証明からも引かれず、具体版が最終定理に繋がらなかったためである。
このファイルは形式化の記録として残す（ビルドは通し続ける）。

零・和・複素スカラー倍の三つの計算を人手の証明と同じ順で形式化する。mathlib の部分加群は具体版では構成しない
（部分加群としての読み替えは導出 `ClaimEvenEigenspaceIsComplexSubspaceFromNecSuf.lean`）。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.EvenEigenvectors

namespace Ising2D

open Matrix

/-- **人手本文 `even_eigenspace_is_complex_subspace` の零ベクトルの場合**。 -/
theorem zero_mem_evenEigenvectors (M : ℕ) (hM : 1 ≤ M) :
    (0 : Conf M → ℂ) ∈ evenEigenvectors M hM := by
  simp only [evenEigenvectors, Set.mem_setOf_eq]
  funext r
  calc
    (epsilon M *ᵥ (0 : Conf M → ℂ)) r = ∑ s, epsilon M r s * 0 := rfl
    _ = ∑ _s : Conf M, 0 := by
      apply Finset.sum_congr rfl
      intro s _hs
      exact complex_times_zero_is_zero (epsilon M r s)  -- `complex_times_zero_is_zero`（`z → ε_{rs}`）
    _ = 0 := Finset.sum_const_zero  -- `finite_sum_of_complex_zeros`（`m → 2^{M_col}`。具体版は無く `Finset.sum_const_zero`）

/-- **人手本文 `even_eigenspace_is_complex_subspace` の和の場合**。 -/
theorem add_mem_evenEigenvectors (M : ℕ) (hM : 1 ≤ M)
    {f g : Conf M → ℂ} (hf : f ∈ evenEigenvectors M hM)
    (hg : g ∈ evenEigenvectors M hM) :
    f + g ∈ evenEigenvectors M hM := by
  simp only [evenEigenvectors, Set.mem_setOf_eq] at hf hg ⊢
  funext r
  calc
    (epsilon M *ᵥ (f + g)) r = ∑ s, epsilon M r s * (f s + g s) := rfl
    _ = ∑ s, (epsilon M r s * f s + epsilon M r s * g s) := by
      apply Finset.sum_congr rfl
      intro s _hs
      exact mul_add (epsilon M r s) (f s) (g s)
    _ = (∑ s, epsilon M r s * f s) + ∑ s, epsilon M r s * g s :=
      Finset.sum_add_distrib
    _ = (epsilon M *ᵥ f) r + (epsilon M *ᵥ g) r := rfl
    _ = f r + g r := by rw [congrFun hf r, congrFun hg r]
    _ = (f + g) r := rfl

/-- **人手本文 `even_eigenspace_is_complex_subspace` の複素スカラー倍の場合**。 -/
theorem smul_mem_evenEigenvectors (M : ℕ) (hM : 1 ≤ M)
    (a : ℂ) {f : Conf M → ℂ} (hf : f ∈ evenEigenvectors M hM) :
    a • f ∈ evenEigenvectors M hM := by
  simp only [evenEigenvectors, Set.mem_setOf_eq] at hf ⊢
  funext r
  calc
    (epsilon M *ᵥ (a • f)) r = ∑ s, epsilon M r s * (a * f s) := rfl
    _ = ∑ s, (epsilon M r s * a) * f s := by
      apply Finset.sum_congr rfl
      intro s _hs
      exact (mul_assoc (epsilon M r s) a (f s)).symm
    _ = ∑ s, (a * epsilon M r s) * f s := by
      apply Finset.sum_congr rfl
      intro s _hs
      rw [mul_comm (epsilon M r s) a]
    _ = ∑ s, a * (epsilon M r s * f s) := by
      apply Finset.sum_congr rfl
      intro s _hs
      exact mul_assoc a (epsilon M r s) (f s)
    _ = a * ∑ s, epsilon M r s * f s := by rw [Finset.mul_sum]
    _ = a * (epsilon M *ᵥ f) r := rfl
    _ = a * f r := by rw [congrFun hf r]
    _ = (a • f) r := rfl

end Ising2D
