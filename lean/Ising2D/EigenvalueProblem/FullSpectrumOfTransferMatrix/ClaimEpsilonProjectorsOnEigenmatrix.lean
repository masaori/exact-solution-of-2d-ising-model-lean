import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEpsilonProjectorsSumToIdentity
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimEpsilonEigenvalueOnCheckQ
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimEpsilonEigenvalueOnHatQ
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexOneIsMultiplicativeIdentity
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixProductAndSumEquations
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealOneMinusHalfIsHalf
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

/-- 本文 `epsilon_projectors_on_epsilon_eigen_matrix` の準備。 -/
private theorem scalar_add_on_matrix (M : ℕ) (Q : TensorPow M) (a b : ℂ) :
    a • Q + b • Q = (a + b) • Q := by
  ext i j
  calc
    (a • Q + b • Q) i j = (a • Q) i j + (b • Q) i j := Matrix.add_apply _ _ _ _
    _ = a * Q i j + b * Q i j := by simp only [Matrix.smul_apply, smul_eq_mul]
    _ = (a + b) * Q i j := (complex_numbers_form_a_field_add_mul a b (Q i j)).symm
    _ = ((a + b) • Q) i j := by simp only [Matrix.smul_apply, smul_eq_mul]

/-- **本文 `epsilon_projectors_on_epsilon_eigen_matrix`**。 -/
theorem epsilon_projectors_on_epsilon_eigen_matrix (M : ℕ) (Q : TensorPow M) (η : ℂ)
    (hleft : epsilon M * Q = η • Q) (hright : Q * epsilon M = η • Q) :
    epsProjPlus M * Q = ((1 / 2 : ℂ) * (1 + η)) • Q ∧
      Q * epsProjPlus M = ((1 / 2 : ℂ) * (1 + η)) • Q := by
  constructor
  · calc
      epsProjPlus M * Q = ((1 / 2 : ℂ) • (1 + epsilon M)) * Q := by rw [epsProjPlus]
      _ = (1 / 2 : ℂ) • ((1 + epsilon M) * Q) := smul_mul_matrix_tensorPow _ _ _
      _ = (1 / 2 : ℂ) • (1 * Q + epsilon M * Q) := by rw [add_mul_matrix_tensorPow]
      _ = (1 / 2 : ℂ) • (Q + epsilon M * Q) := by rw [identity_matrix_mul_tensorPow]
      _ = (1 / 2 : ℂ) • (Q + η • Q) := by rw [hleft]
      _ = (1 / 2 : ℂ) • ((1 : ℂ) • Q + η • Q) := by rw [one_smul_tensorPow]
      _ = (1 / 2 : ℂ) • ((1 + η) • Q) := by rw [scalar_add_on_matrix]
      _ = ((1 / 2 : ℂ) * (1 + η)) • Q :=
        scalar_multiple_is_associative_tensorPow _ _ _
  · calc
      Q * epsProjPlus M = Q * ((1 / 2 : ℂ) • (1 + epsilon M)) := by rw [epsProjPlus]
      _ = (1 / 2 : ℂ) • (Q * (1 + epsilon M)) := mul_smul_matrix_tensorPow _ _ _
      _ = (1 / 2 : ℂ) • (Q * 1 + Q * epsilon M) := by rw [mul_add_matrix_tensorPow]
      _ = (1 / 2 : ℂ) • (Q + Q * epsilon M) := by rw [mul_identity_matrix_tensorPow]
      _ = (1 / 2 : ℂ) • (Q + η • Q) := by rw [hright]
      _ = (1 / 2 : ℂ) • ((1 : ℂ) • Q + η • Q) := by rw [one_smul_tensorPow]
      _ = (1 / 2 : ℂ) • ((1 + η) • Q) := by rw [scalar_add_on_matrix]
      _ = ((1 / 2 : ℂ) * (1 + η)) • Q :=
        scalar_multiple_is_associative_tensorPow _ _ _

/-- **本文 `epsilon_minus_projector_on_epsilon_eigen_matrix`**。 -/
theorem epsilon_minus_projector_on_epsilon_eigen_matrix (M : ℕ) (Q : TensorPow M) (η : ℂ)
    (hleft : epsilon M * Q = η • Q) (hright : Q * epsilon M = η • Q) :
    epsProjMinus M * Q = ((1 / 2 : ℂ) * (1 - η)) • Q ∧
      Q * epsProjMinus M = ((1 / 2 : ℂ) * (1 - η)) • Q := by
  have hplus := epsilon_projectors_on_epsilon_eigen_matrix M Q η hleft hright
  have hscalar : (1 : ℂ) - (1 / 2 : ℂ) * (1 + η) = (1 / 2 : ℂ) * (1 - η) := by
    calc
      (1 : ℂ) - (1 / 2 : ℂ) * (1 + η)
          = 1 - ((1 / 2 : ℂ) * 1 + (1 / 2 : ℂ) * η) := by
            rw [complex_numbers_form_a_field_mul_add]
      _ = 1 + -((1 / 2 : ℂ) * 1 + (1 / 2 : ℂ) * η) := by rw [sub_eq_add_neg]
      _ = 1 + (-((1 / 2 : ℂ) * 1) + -((1 / 2 : ℂ) * η)) := by
        rw [show -((1 / 2 : ℂ) * 1 + (1 / 2 : ℂ) * η) = -((1 / 2 : ℂ) * 1) + -((1 / 2 : ℂ) * η) by complex_by_components]
      _ = (1 + -((1 / 2 : ℂ) * 1)) + -((1 / 2 : ℂ) * η) := by
        rw [complex_numbers_form_a_field_add_assoc]
      _ = (1 - (1 / 2 : ℂ) * 1) - (1 / 2 : ℂ) * η := by rw [sub_eq_add_neg, sub_eq_add_neg]
      _ = (1 - (1 / 2 : ℂ)) - (1 / 2 : ℂ) * η := by
        rw [complex_numbers_form_a_field_mul_one]
      _ = (((1 : ℝ) : ℂ) - ((1 / 2 : ℝ) : ℂ)) - (1 / 2 : ℂ) * η := by
        rw [real_inclusion_half_by_components, Complex.ofReal_one]
      _ = (((1 : ℝ) - (1 / 2 : ℝ) : ℝ) : ℂ) - (1 / 2 : ℂ) * η := by
        rw [real_inclusion_sub]
      _ = ((1 / 2 : ℝ) : ℂ) - (1 / 2 : ℂ) * η := by
        rw [real_one_minus_half_is_half]
      _ = (1 / 2 : ℂ) - (1 / 2 : ℂ) * η := by
        rw [real_inclusion_half_by_components]
      _ = (1 / 2 : ℂ) * 1 - (1 / 2 : ℂ) * η := by
        rw [complex_numbers_form_a_field_mul_one]
      _ = (1 / 2 : ℂ) * (1 - η) := by
        rw [complex_sub_eq_add_neg 1 η, complex_numbers_form_a_field_mul_add,
          mul_neg_eq_neg_mul_complex, ← complex_sub_eq_add_neg]
  constructor
  · have hsum : epsProjPlus M * Q + epsProjMinus M * Q = Q := by
      calc
        epsProjPlus M * Q + epsProjMinus M * Q
            = (epsProjPlus M + epsProjMinus M) * Q :=
              (add_mul_matrix_tensorPow _ _ _).symm
        _ = (1 : TensorPow M) * Q := by rw [epsilon_projectors_sum_to_identity]
        _ = Q := identity_matrix_mul_tensorPow _
    have hminus : epsProjMinus M * Q = Q - epsProjPlus M * Q := by
      exact eq_sub_of_add_eq_tensorPow _ _ _ hsum
    calc
      epsProjMinus M * Q = Q - epsProjPlus M * Q := hminus
      _ = (1 : ℂ) • Q - epsProjPlus M * Q := by rw [one_smul_tensorPow]
      _ = (1 : ℂ) • Q - ((1 / 2 : ℂ) * (1 + η)) • Q := by rw [hplus.1]
      _ = ((1 : ℂ) - (1 / 2 : ℂ) * (1 + η)) • Q := by rw [smul_sub_smul_tensorPow]
      _ = ((1 / 2 : ℂ) * (1 - η)) • Q := by rw [hscalar]
  · have hsum : Q * epsProjPlus M + Q * epsProjMinus M = Q := by
      calc
        Q * epsProjPlus M + Q * epsProjMinus M
            = Q * (epsProjPlus M + epsProjMinus M) :=
              (mul_add_matrix_tensorPow _ _ _).symm
        _ = Q * (1 : TensorPow M) := by rw [epsilon_projectors_sum_to_identity]
        _ = Q := mul_identity_matrix_tensorPow _
    have hminus : Q * epsProjMinus M = Q - Q * epsProjPlus M := by
      exact eq_sub_of_add_eq_tensorPow _ _ _ hsum
    calc
      Q * epsProjMinus M = Q - Q * epsProjPlus M := hminus
      _ = (1 : ℂ) • Q - Q * epsProjPlus M := by rw [one_smul_tensorPow]
      _ = (1 : ℂ) • Q - ((1 / 2 : ℂ) * (1 + η)) • Q := by rw [hplus.2]
      _ = ((1 : ℂ) - (1 / 2 : ℂ) * (1 + η)) • Q := by rw [smul_sub_smul_tensorPow]
      _ = ((1 / 2 : ℂ) * (1 - η)) • Q := by rw [hscalar]

/-- **本文 `def_plus_sector_weight_of_check_Q`**。 -/
noncomputable def plusSectorWeight {M : ℕ} (F : CheckFermi M) (T : Finset (Fin M)) : ℂ :=
  (1 / 2 : ℂ) * (1 + F.eta T)

/-- **本文 `def_minus_sector_weight_of_hat_Q`**。 -/
noncomputable def minusSectorWeight {M : ℕ} (F : HatFermiSetup M)
    (T : Finset (HatIdx M)) : ℂ :=
  (1 / 2 : ℂ) * (1 - F.eta T)

/-- **本文 `plus_sector_weight_by_value_of_eta`**。 -/
theorem plus_sector_weight_by_value_of_eta {M : ℕ} (F : CheckFermi M)
    (T : Finset (Fin M)) :
    (F.eta T = 1 → plusSectorWeight F T = 1) ∧
      (F.eta T = -1 → plusSectorWeight F T = 0) := by
  constructor
  · intro h
    calc
      plusSectorWeight F T = (1 / 2 : ℂ) * (1 + F.eta T) := rfl
      _ = (1 / 2 : ℂ) * (1 + 1) := by rw [h]
      _ = (1 / 2 : ℂ) * 1 + (1 / 2 : ℂ) * 1 :=
        complex_numbers_form_a_field_mul_add _ _ _
      _ = (1 / 2 : ℂ) + (1 / 2 : ℂ) := by
        rw [complex_one_is_multiplicative_identity_right]
      _ = 1 := by rw [← real_inclusion_half_by_components]; complex_by_components
  · intro h
    calc
      plusSectorWeight F T = (1 / 2 : ℂ) * (1 + F.eta T) := rfl
      _ = (1 / 2 : ℂ) * (1 + (-1)) := by rw [h]
      _ = (1 / 2 : ℂ) * ((-1) + 1) := by
        rw [complex_numbers_form_a_field_add_comm]
      _ = (1 / 2 : ℂ) * 0 := by rw [neg_add_self_complex]
      _ = 0 := complex_times_zero_is_zero _

/-- **本文 `minus_sector_weight_by_value_of_hat_eta`**。 -/
theorem minus_sector_weight_by_value_of_hat_eta {M : ℕ} (F : HatFermiSetup M)
    (T : Finset (HatIdx M)) :
    (F.eta T = -1 → minusSectorWeight F T = 1) ∧
      (F.eta T = 1 → minusSectorWeight F T = 0) := by
  constructor
  · intro h
    calc
      minusSectorWeight F T = (1 / 2 : ℂ) * (1 - F.eta T) := rfl
      _ = (1 / 2 : ℂ) * (1 + -F.eta T) := by rw [sub_eq_add_neg]
      _ = (1 / 2 : ℂ) * (1 + -(-1)) := by rw [h]
      _ = (1 / 2 : ℂ) * (1 + 1) := by rw [complex_double_negation]
      _ = (1 / 2 : ℂ) * 1 + (1 / 2 : ℂ) * 1 :=
        complex_numbers_form_a_field_mul_add _ _ _
      _ = (1 / 2 : ℂ) + (1 / 2 : ℂ) := by
        rw [complex_one_is_multiplicative_identity_right]
      _ = 1 := by rw [← real_inclusion_half_by_components]; complex_by_components
  · intro h
    calc
      minusSectorWeight F T = (1 / 2 : ℂ) * (1 - F.eta T) := rfl
      _ = (1 / 2 : ℂ) * (1 + -F.eta T) := by rw [sub_eq_add_neg]
      _ = (1 / 2 : ℂ) * (1 + -1) := by rw [h]
      _ = (1 / 2 : ℂ) * ((-1) + 1) := by
        rw [complex_numbers_form_a_field_add_comm]
      _ = (1 / 2 : ℂ) * 0 := by rw [neg_add_self_complex]
      _ = 0 := complex_times_zero_is_zero _

end Ising2D
