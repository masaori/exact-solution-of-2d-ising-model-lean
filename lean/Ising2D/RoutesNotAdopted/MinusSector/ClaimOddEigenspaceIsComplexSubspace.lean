/-
参照用ノート `odd_eigenspace_is_complex_subspace` の零・和・複素スカラー倍。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionOddEigenvectors

namespace Ising2D

open Matrix

/-- **参照用ノートの `odd_eigenspace_is_complex_subspace` の零ベクトルの場合**。 -/
theorem zero_mem_oddEigenvectors (M : ℕ) (hM : 1 ≤ M) :
    (0 : Conf M → ℂ) ∈ oddEigenvectors M hM := by
  simp only [oddEigenvectors, Set.mem_setOf_eq]
  funext r
  calc
    (epsilon M *ᵥ (0 : Conf M → ℂ)) r = ∑ s, epsilon M r s * 0 := rfl
    _ = ∑ _s : Conf M, 0 := by
      apply Finset.sum_congr rfl
      intro s _hs
      exact mul_zero (epsilon M r s)
    _ = 0 := Finset.sum_const_zero
    _ = -0 := (neg_zero : -(0 : ℂ) = 0).symm

/-- **参照用ノートの `odd_eigenspace_is_complex_subspace` の和の場合**。 -/
theorem add_mem_oddEigenvectors (M : ℕ) (hM : 1 ≤ M)
    {f g : Conf M → ℂ} (hf : f ∈ oddEigenvectors M hM)
    (hg : g ∈ oddEigenvectors M hM) :
    f + g ∈ oddEigenvectors M hM := by
  simp only [oddEigenvectors, Set.mem_setOf_eq] at hf hg ⊢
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
    _ = -f r + -g r := by
      rw [congrFun hf r, congrFun hg r]
      rfl
    _ = -(f r + g r) := (neg_add (f r) (g r)).symm
    _ = (-(f + g)) r := rfl

/-- **参照用ノートの `odd_eigenspace_is_complex_subspace` の複素スカラー倍の場合**。 -/
theorem smul_mem_oddEigenvectors (M : ℕ) (hM : 1 ≤ M)
    (a : ℂ) {f : Conf M → ℂ} (hf : f ∈ oddEigenvectors M hM) :
    a • f ∈ oddEigenvectors M hM := by
  simp only [oddEigenvectors, Set.mem_setOf_eq] at hf ⊢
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
    _ = a * (-f r) := by
      rw [congrFun hf r]
      rfl
    _ = -(a * f r) := mul_neg a (f r)
    _ = (-(a • f)) r := rfl

end Ising2D
