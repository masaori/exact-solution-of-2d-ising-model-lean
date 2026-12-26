/-
参照用ノート「整数運動量の逆変換からの生成」に対応する宣言。
最終定理の証明は復元公式だけを使い、この生成の主張を使わない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimRecoverZYFromHatZY
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimZYGenerateAlgebra

namespace Ising2D

variable {M : ℕ}

/-- `Ẑ_{μ_ℤ}, Ŷ_{μ_ℤ}` を全て含み、単位行列を含み和・スカラー倍・行列の積で閉じる部分集合 `T` は
`Mat(2^N, ℂ)` 全体である。 -/
theorem integerHatZ_integerHatY_generate_algebra (hM : 2 ≤ M)
    (T : Set (TensorPow M)) (hT : MatrixClosed M T)
    (hHatZ : ∀ μ : Fin M, integerHatZ M (finIndexToZZ M μ) ∈ T)
    (hHatY : ∀ μ : Fin M, integerHatY M (finIndexToZZ M μ) ∈ T) :
    T = Set.univ := by
  have hZ : ∀ m : Fin M, Z m ∈ T := by
    intro m
    rw [← Z_eq_inverse_dft_integer hM m]
    apply hT.closedSmul
    apply hT.sum_mem _ ⟨m, Finset.mem_univ m⟩
    intro μ _
    exact hT.closedSmul _ (hHatZ μ)
  have hY : ∀ m : Fin M, Y m ∈ T := by
    intro m
    rw [← Y_eq_inverse_dft_integer hM m]
    apply hT.closedSmul
    apply hT.sum_mem _ ⟨m, Finset.mem_univ m⟩
    intro μ _
    exact hT.closedSmul _ (hHatY μ)
  have hZY : ZYClosed M T := { hT with containsZ := hZ, containsY := hY }
  apply Set.eq_univ_of_forall
  intro X
  have hX : X ∈ ZYGenerated M := by rw [Z_Y_generate_algebra]; trivial
  exact hX T hZY

end Ising2D
