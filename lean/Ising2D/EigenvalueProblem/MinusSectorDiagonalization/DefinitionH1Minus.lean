/-
`structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts` の
`def_H1_minus`。境界の項の符号が正である。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionH1H2V1V2
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.SubspacesBasesAndDimension

namespace Ising2D

/-- 本文 `def_H1_minus`: `H₁⁽⁻⁾ = Σ_{m=1}^{M-1} Yₘ Zₘ₊₁ + Y_M Z₁`。
有限和の添字を既存の巡回規約 `lastSign` で表す。 -/
noncomputable def H1minus (M : ℕ) : TensorPow M :=
  ∑ m : Fin M, lastSign 1 m • (Y m * Z (nextSite m))

/-- 本文の有限和と末尾の一項を分けた表示。 -/
theorem H1minus_eq_add (r : ℕ) :
    H1minus (r + 2) =
      (∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)) +
        Y (Fin.last (r + 1)) * Z 0 := by
  have hsplit := linear_combination_splits_off_last_term
    (fun m : Fin (r + 2) => lastSign 1 m) (fun m : Fin (r + 2) => Y m * Z (nextSite m))
  simp only [matLinComb] at hsplit
  rw [H1minus, hsplit]
  congr 1
  · refine Finset.sum_congr rfl fun m _ => ?_
    have hlt : ((Fin.castSucc m : Fin (r + 2)) : ℕ) + 1 < r + 2 := by
      simp only [Fin.val_castSucc]
      omega
    have hnext : nextSite (Fin.castSucc m) = Fin.succ m :=
      Fin.ext (by rw [nextSite_val_of_lt hlt]; simp)
    rw [lastSign_of_not_last (Nat.ne_of_lt hlt), one_smul_tensorPow, hnext]
  · have hlast : ((Fin.last (r + 1) : Fin (r + 2)) : ℕ) + 1 = r + 2 := by simp
    have hnext : nextSite (Fin.last (r + 1)) = 0 :=
      Fin.ext (by rw [nextSite_val_of_last hlast]; rfl)
    rw [lastSign_of_last hlast, hnext, one_smul_tensorPow]

end Ising2D
