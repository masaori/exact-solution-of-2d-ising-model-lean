import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleDistributesOverMatrixSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleOfZeroMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatrixEqualsNegationIfSumIsZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesEntrywise

namespace Ising2D

open Matrix Finset
variable {ι κ : Type*} [Fintype ι] [Fintype κ]

private noncomputable def toFinMatrix (X : Matrix ι κ ℂ) :
    Matrix (Fin (Fintype.card ι)) (Fin (Fintype.card κ)) ℂ :=
  fun i j => X ((Fintype.equivFin ι).symm i) ((Fintype.equivFin κ).symm j)

private theorem toFinMatrix_injective : Function.Injective (toFinMatrix (ι := ι) (κ := κ)) := by
  intro X Y h
  ext i j
  have hij := congrArg (fun M => M ((Fintype.equivFin ι) i) ((Fintype.equivFin κ) j)) h
  simpa [toFinMatrix] using hij

private theorem toFinMatrix_smul (c : ℂ) (X : Matrix ι κ ℂ) :
    toFinMatrix (c • X) = c • toFinMatrix X := by
  ext i j
  rfl

private theorem toFinMatrix_add (X Y : Matrix ι κ ℂ) :
    toFinMatrix (X + Y) = toFinMatrix X + toFinMatrix Y := by
  ext i j
  rfl

private theorem toFinMatrix_zero :
    toFinMatrix (0 : Matrix ι κ ℂ) = 0 := by
  ext i j
  rfl

private theorem toFinMatrix_neg (X : Matrix ι κ ℂ) :
    toFinMatrix (-X) = -toFinMatrix X := by
  ext i j
  rfl

private theorem toFinMatrix_sum {α : Type*} [Fintype α] (X : α → Matrix ι κ ℂ) :
    toFinMatrix (∑ a, X a) = ∑ a, toFinMatrix (X a) := by
  classical
  have h : ∀ s : Finset α, toFinMatrix (∑ a ∈ s, X a) = ∑ a ∈ s, toFinMatrix (X a) := by
    intro s
    induction s using Finset.induction_on with
    | empty => rw [Finset.sum_empty, Finset.sum_empty, toFinMatrix_zero]
    | insert a s ha ih => rw [Finset.sum_insert ha, Finset.sum_insert ha, toFinMatrix_add, ih]
  exact h Finset.univ

/-- `matrix_sum_is_commutative` を有限添字型の行列へ移す。 -/
theorem add_comm_finite_matrix (X Y : Matrix ι κ ℂ) : X + Y = Y + X := by
  apply toFinMatrix_injective
  rw [toFinMatrix_add, toFinMatrix_add]
  exact matrix_add_comm (toFinMatrix X) (toFinMatrix Y)

/-- `matrix_equals_negation_if_sum_is_zero` を有限添字型の行列へ移す。 -/
theorem eq_neg_of_add_eq_zero_finite_matrix (X Y : Matrix ι κ ℂ)
    (h : X + Y = 0) : X = -Y := by
  apply toFinMatrix_injective
  rw [toFinMatrix_neg]
  apply matrix_eq_neg_of_add_eq_zero
  rw [← toFinMatrix_add, h, toFinMatrix_zero]

/-- `scalar_multiple_of_zero_matrix` を有限添字型の行列へ移す。 -/
theorem smul_zero_finite_matrix (a : ℂ) :
    a • (0 : Matrix ι κ ℂ) = 0 := by
  apply toFinMatrix_injective
  rw [toFinMatrix_smul, toFinMatrix_zero]
  exact matrix_smul_zero_matrix a

/-- `scalar_multiple_distributes_over_matrix_sum` を有限添字型の行列へ移す。 -/
theorem smul_add_finite_matrix (a : ℂ) (X Y : Matrix ι κ ℂ) :
    a • (X + Y) = a • X + a • Y := by
  apply toFinMatrix_injective
  rw [toFinMatrix_smul, toFinMatrix_add, toFinMatrix_add, toFinMatrix_smul, toFinMatrix_smul]
  exact matrix_smul_add a (toFinMatrix X) (toFinMatrix Y)

/-- `zero_scalar_multiple_is_zero_matrix` を有限添字型の行列へ移す。 -/
theorem zero_smul_finite_matrix (X : Matrix ι κ ℂ) :
    (0 : ℂ) • X = 0 := by
  apply toFinMatrix_injective
  rw [toFinMatrix_smul, toFinMatrix_zero]
  exact matrix_zero_smul (toFinMatrix X)

/-- `finite_sum_of_scalar_multiples` を有限添字型の行列へ移す。空の和も含む。 -/
theorem finite_sum_smul_finite_matrix {p : ℕ}
    (c : ℂ) (X : Fin p → Matrix ι κ ℂ) :
    (∑ a, c • X a) = c • ∑ a, X a := by
  cases p with
  | zero => simp only [Finset.univ_eq_empty, Finset.sum_empty, smul_zero_finite_matrix]
  | succ r =>
      apply toFinMatrix_injective
      rw [toFinMatrix_sum, toFinMatrix_smul, toFinMatrix_sum]
      simp only [toFinMatrix_smul]
      exact finite_sum_smul_of_matrices c r (fun j => toFinMatrix (X j))

/-- `finite_sum_of_scalar_multiples` の非空の場合を有限添字型の行列へ移す。 -/
theorem finite_sum_smul_finite_matrix_nonempty (r : ℕ)
    (c : ℂ) (X : Fin (r + 1) → Matrix ι κ ℂ) :
    (∑ a, c • X a) = c • ∑ a, X a := by
  apply toFinMatrix_injective
  rw [toFinMatrix_sum, toFinMatrix_smul, toFinMatrix_sum]
  simp only [toFinMatrix_smul]
  exact finite_sum_smul_of_matrices c r (fun j => toFinMatrix (X j))

/-- `scalar_multiple_is_associative` を有限添字型の行列へ移す。 -/
theorem smul_smul_finite_matrix (a b : ℂ) (X : Matrix ι κ ℂ) :
    a • (b • X) = (a * b) • X := by
  apply toFinMatrix_injective
  rw [toFinMatrix_smul, toFinMatrix_smul, toFinMatrix_smul]
  exact scalar_multiple_is_associative a b (toFinMatrix X)

/-- `finite_sum_of_scalar_multiples_of_one_matrix` を有限添字型の行列へ移す。 -/
theorem sum_smul_one_finite_matrix {p : ℕ}
    (c : Fin p → ℂ) (X : Matrix ι κ ℂ) :
    (∑ a, c a • X) = (∑ a, c a) • X := by
  cases p with
  | zero => simp only [Finset.univ_eq_empty, Finset.sum_empty, zero_smul_finite_matrix]
  | succ r =>
      apply toFinMatrix_injective
      rw [toFinMatrix_sum, toFinMatrix_smul]
      simp only [toFinMatrix_smul]
      exact finite_sum_smul_one_matrix r c (toFinMatrix X)

/-- `scalar_multiple_by_one` を有限添字型の行列へ移す。 -/
theorem one_smul_finite_matrix (X : Matrix ι κ ℂ) :
    (1 : ℂ) • X = X := by
  apply toFinMatrix_injective
  rw [toFinMatrix_smul]
  exact matrix_one_smul (toFinMatrix X)

/-- `negation_is_scalar_multiple_by_minus_one` を有限添字型の行列へ移す。 -/
theorem neg_one_smul_finite_matrix (X : Matrix ι κ ℂ) :
    (-1 : ℂ) • X = -X := by
  apply toFinMatrix_injective
  rw [toFinMatrix_smul, toFinMatrix_neg]
  exact (neg_eq_neg_one_smul_matrix (toFinMatrix X)).symm

/-- `matrix_plus_zero_matrix` を有限添字型の行列へ移す。 -/
theorem add_zero_finite_matrix (X : Matrix ι κ ℂ) :
    X + 0 = X := by
  apply toFinMatrix_injective
  rw [toFinMatrix_add, toFinMatrix_zero]
  exact matrix_add_zero_matrix (toFinMatrix X)

/-- `zero_matrix_plus_matrix` を有限添字型の行列へ移す。 -/
theorem zero_add_finite_matrix (X : Matrix ι κ ℂ) :
    0 + X = X := by
  apply toFinMatrix_injective
  rw [toFinMatrix_add, toFinMatrix_zero]
  exact zero_matrix_add_matrix (toFinMatrix X)

/-- `finite_sum_of_zero_matrices` を有限添字型の行列へ移す。空の和も含む。 -/
theorem sum_zero_finite_matrix {p : ℕ} :
    (∑ _ : Fin p, (0 : Matrix ι κ ℂ)) = 0 := by
  cases p with
  | zero => exact Finset.sum_empty
  | succ r =>
      apply toFinMatrix_injective
      rw [toFinMatrix_sum, toFinMatrix_zero]
      exact finite_sum_of_zero_matrices r

end Ising2D
