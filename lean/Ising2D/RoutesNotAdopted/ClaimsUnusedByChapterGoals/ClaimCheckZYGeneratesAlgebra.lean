/-
# Ž・Y̌ による全行列代数の生成

本文の復元公式から従うが、最終定理の証明は復元公式を各行列へ直接使うため、この生成の主張を引かない。
主張と人手証明は参照用ノート `claim_items_unused_by_final_theorems.ts` に置く。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRecoverZYFromCheckZY

namespace Ising2D

/-- 復元公式で `check(Z), check(Y)` を含む四則閉包は全行列を含む。 -/
theorem checkZ_checkY_generate_algebra (hM : M ≠ 0)
    (A : Set (TensorPow M)) (hA : MatrixClosed M A)
    (hCheckZ : ∀ μ : Fin M, checkZ M (finIndexToZZ M μ) ∈ A)
    (hCheckY : ∀ μ : Fin M, checkY M (finIndexToZZ M μ) ∈ A) :
    A = Set.univ := by
  have hZ : ∀ m : Fin M, Z m ∈ A := by
    intro m
    rw [Z_eq_inverse_dft_check hM m]
    apply hA.closedSmul
    haveI : Nonempty (Fin M) := ⟨m⟩
    apply hA.sum_mem Finset.univ Finset.univ_nonempty
    intro μ _
    exact hA.closedSmul _ (hCheckZ μ)
  have hY : ∀ m : Fin M, Y m ∈ A := by
    intro m
    rw [Y_eq_inverse_dft_check hM m]
    apply hA.closedSmul
    haveI : Nonempty (Fin M) := ⟨m⟩
    apply hA.sum_mem Finset.univ Finset.univ_nonempty
    intro μ _
    exact hA.closedSmul _ (hCheckY μ)
  have hZY : ZYClosed M A := { hA with containsZ := hZ, containsY := hY }
  apply Set.eq_univ_of_forall
  intro X
  have hX : X ∈ ZYGenerated M := by rw [Z_Y_generate_algebra]; trivial
  exact hX A hZY


end Ising2D
