/-
# 偶セクターの全スピン反転行列のパリティ表示（参照用）

最終定理が使わない主張の項目。人手証明は
`structured-latex/notes/claim_items_unused_by_final_theorems.ts` の
`note_closing_007_theorem_max_eigenvector_in_even_sector_parity_form` にある。
-/
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.TheoremMaxEigenvectorInEvenSector

namespace Ising2D.CheckFermi

variable {M : ℕ} (F : CheckFermi M)

/-- 参照用ノートのパリティ表示。 -/
theorem epsilon_eq_neg_one_pow_smul_parityProd (heta : F.eta Finset.univ = 1) :
    epsilon M = (-1 : ℂ) ^ M • F.parityProd :=
  calc epsilon M
      = (F.eta Finset.univ * (-1 : ℂ) ^ M) • F.parityProd := F.epsilon_eigenvalue_on_check_Q.2.2.2
    _ = (1 * (-1 : ℂ) ^ M) • F.parityProd := by rw [heta]
    _ = (-1 : ℂ) ^ M • F.parityProd := by rw [complex_numbers_form_a_field_one_mul]

end Ising2D.CheckFermi
