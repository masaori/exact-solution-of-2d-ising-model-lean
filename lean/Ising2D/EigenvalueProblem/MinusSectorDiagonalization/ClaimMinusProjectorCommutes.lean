/-
`P^{(-)}` の定義と、`ε` と可換な行列に対する可換性。
正本: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonCommutes
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonSquareAndEigenvaluesKroneckerForm
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationDistributesOverTensorPowSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleOfNegatedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- **本文 `def_epsilon_minus_projector`**: `P^{(-)} = (1/2)(I-ε)`。 -/
noncomputable def epsProjMinus (M : ℕ) : TensorPow M :=
  (1 / 2 : ℂ) • (1 - epsilon M)

private def projectorColumns {M : ℕ} (v : Conf M → ℂ) : TensorPow M :=
  fun i _ => v i

private theorem projectorVecSmulNeg {M : ℕ} (c : ℂ) (v : Conf M → ℂ) :
    c • (-v) = -(c • v) := by
  funext i
  have h := congrArg (fun X : TensorPow M => X i default)
    (smul_neg_matrix_tensorPow c (projectorColumns v))
  simpa only [projectorColumns, Matrix.smul_apply, Matrix.neg_apply,
    Pi.smul_apply, Pi.neg_apply] using h

private theorem projectorVecOneSmul {M : ℕ} (v : Conf M → ℂ) :
    (1 : ℂ) • v = v := by
  funext i
  have h := congrArg (fun X : TensorPow M => X i default)
    (one_smul_tensorPow (projectorColumns v))
  simpa only [projectorColumns, Matrix.smul_apply, Pi.smul_apply] using h

private theorem projectorVecDoubleNeg {M : ℕ} (v : Conf M → ℂ) : -(-v) = v := by
  funext i
  have h := congrArg (fun A : TensorPow M => A i default)
    (neg_neg_tensorPow (projectorColumns v))
  simpa only [projectorColumns, Matrix.neg_apply, Pi.neg_apply] using h

private theorem projectorMulVecSmul {M : ℕ} (A : TensorPow M) (c : ℂ)
    (v : Conf M → ℂ) : A *ᵥ (c • v) = c • (A *ᵥ v) := by
  funext i
  have h := congrArg (fun X : TensorPow M => X i default)
    (mul_smul_matrix_tensorPow c A (projectorColumns v))
  simpa only [projectorColumns, Matrix.mul_apply, Matrix.smul_apply,
    Matrix.mulVec, dotProduct, Pi.smul_apply] using h

private theorem projectorNegMulVec {M : ℕ} (A : TensorPow M) (v : Conf M → ℂ) :
    (-A) *ᵥ v = -(A *ᵥ v) := by
  funext i
  have h := congrArg (fun X : TensorPow M => X i default)
    (neg_mul_matrix_tensorPow A (projectorColumns v))
  simpa only [projectorColumns, Matrix.mul_apply, Matrix.neg_apply,
    Matrix.mulVec, dotProduct, Pi.neg_apply] using h

/-- `(1/4)_ℂ = 1_ℂ / 4_ℂ`。 -/
private theorem minusProjector_quarter : ((1 / 4 : ℝ) : ℂ) = 1 / 4 := by
  have h := real_inclusion_div_by_components 1 4 (by norm_num)
  rwa [Complex.ofReal_one, Complex.ofReal_ofNat] at h

/-- **本文 `epsilon_minus_projector_properties` (1)**。
本文の `J := I+(-ε)` による鎖を一段ずつ辿る。 -/
theorem epsProjMinus_sq : epsProjMinus M * epsProjMinus M = epsProjMinus M := by
  let J : TensorPow M := 1 + -epsilon M
  have hJ : (1 : TensorPow M) - epsilon M = J := by
    exact sub_eq_add_neg_tensorPow _ _
  have hquarter : (1 / 2 : ℂ) * (1 / 2 : ℂ) = (1 / 4 : ℂ) :=
    calc (1 / 2 : ℂ) * (1 / 2 : ℂ)
        = ((1 / 2 : ℝ) : ℂ) * ((1 / 2 : ℝ) : ℂ) := by rw [real_inclusion_half_by_components]
      _ = (((1 / 2) * (1 / 2) : ℝ) : ℂ) := real_inclusion_mul _ _
      _ = ((1 / 4 : ℝ) : ℂ) := congrArg Complex.ofReal (by norm_num)
      _ = (1 / 4 : ℂ) := minusProjector_quarter
  have hhalf : (1 / 4 : ℂ) * (2 : ℂ) = (1 / 2 : ℂ) :=
    calc (1 / 4 : ℂ) * (2 : ℂ)
        = ((1 / 4 : ℝ) : ℂ) * ((2 : ℝ) : ℂ) := by rw [minusProjector_quarter, Complex.ofReal_ofNat]
      _ = (((1 / 4) * 2 : ℝ) : ℂ) := real_inclusion_mul _ _
      _ = ((1 / 2 : ℝ) : ℂ) := congrArg Complex.ofReal (by norm_num)
      _ = (1 / 2 : ℂ) := real_inclusion_half_by_components
  calc epsProjMinus M * epsProjMinus M
      = ((1 / 2 : ℂ) • J) * ((1 / 2 : ℂ) • J) := by rw [epsProjMinus, hJ]
    _ = (1 / 2 : ℂ) • (J * ((1 / 2 : ℂ) • J)) :=
          smul_mul_matrix_tensorPow _ _ _
    _ = (1 / 2 : ℂ) • ((1 / 2 : ℂ) • (J * J)) := by
          rw [mul_smul_matrix_tensorPow]
    _ = ((1 / 2 : ℂ) * (1 / 2 : ℂ)) • (J * J) :=
          scalar_multiple_is_associative_tensorPow _ _ _
    _ = (1 / 4 : ℂ) • (J * J) := by rw [hquarter]
    _ = (1 / 4 : ℂ) • (1 * J + (-epsilon M) * J) := by
          rw [show J = (1 : TensorPow M) + -epsilon M from rfl, add_mul_matrix_tensorPow]
    _ = (1 / 4 : ℂ) • ((1 * 1 + 1 * -epsilon M) +
        ((-epsilon M) * 1 + (-epsilon M) * -epsilon M)) := by
          rw [show J = (1 : TensorPow M) + -epsilon M from rfl,
            mul_add_matrix_tensorPow, mul_add_matrix_tensorPow]
    _ = (1 / 4 : ℂ) • ((1 + -epsilon M) +
        ((-epsilon M) * 1 + (-epsilon M) * -epsilon M)) := by
          rw [identity_matrix_mul_tensorPow, identity_matrix_mul_tensorPow]
    _ = (1 / 4 : ℂ) • ((1 + -epsilon M) +
        (-epsilon M + (-epsilon M) * -epsilon M)) := by
          rw [mul_identity_matrix_tensorPow]
    _ = (1 / 4 : ℂ) • ((1 + -epsilon M) +
        (-epsilon M + -(epsilon M * -epsilon M))) := by
          rw [neg_mul_matrix_tensorPow]
    _ = (1 / 4 : ℂ) • ((1 + -epsilon M) +
        (-epsilon M + -(-(epsilon M * epsilon M)))) := by
          rw [mul_neg_matrix_tensorPow]
    _ = (1 / 4 : ℂ) • ((1 + -epsilon M) +
        (-epsilon M + epsilon M * epsilon M)) := by rw [neg_neg_tensorPow]
    _ = (1 / 4 : ℂ) • ((1 + -epsilon M) + (-epsilon M + 1)) := by
          rw [epsilon_mul_self]
    _ = (1 / 4 : ℂ) • ((1 + -epsilon M) + (1 + -epsilon M)) :=
          congrArg (fun Y : TensorPow M => (1 / 4 : ℂ) • ((1 + -epsilon M) + Y))
            (add_comm_tensorPow _ _)
    _ = (1 / 4 : ℂ) • ((2 : ℂ) • (1 + -epsilon M)) :=
          congrArg (fun Y : TensorPow M => (1 / 4 : ℂ) • Y) (matrix_two_smul_by_components _).symm
    _ = ((1 / 4 : ℂ) * 2) • (1 + -epsilon M) :=
          scalar_multiple_is_associative_tensorPow _ _ _
    _ = (1 / 2 : ℂ) • (1 + -epsilon M) := by rw [hhalf]
    _ = (1 / 2 : ℂ) • (1 - epsilon M) := by rw [sub_eq_add_neg_tensorPow]
    _ = epsProjMinus M := rfl

/-- **本文 `epsilon_minus_projector_properties` (2) の順向き**。
像の元 `y=P^{(-)}x` について、まず `P^{(-)}y=y`、次に `εy=-y` を示す。 -/
theorem epsProjMinus_mulVec_mem (x : Conf M → ℂ) :
    epsilon M *ᵥ (epsProjMinus M *ᵥ x) = -(epsProjMinus M *ᵥ x) := by
  let y := epsProjMinus M *ᵥ x
  have hPy : epsProjMinus M *ᵥ y = y := by
    calc epsProjMinus M *ᵥ y
        = epsProjMinus M *ᵥ (epsProjMinus M *ᵥ x) := rfl
      _ = (epsProjMinus M * epsProjMinus M) *ᵥ x :=
            (mat_mult_associative_mulVec_tensorPow _ _ _).symm
      _ = epsProjMinus M *ᵥ x := by rw [epsProjMinus_sq]
      _ = y := rfl
  let J : TensorPow M := 1 + -epsilon M
  have hJ : (1 : TensorPow M) - epsilon M = J := by
    exact sub_eq_add_neg_tensorPow _ _
  calc epsilon M *ᵥ y
      = epsilon M *ᵥ (epsProjMinus M *ᵥ y) := by rw [hPy]
    _ = epsilon M *ᵥ (((1 / 2 : ℂ) • J) *ᵥ y) := by rw [epsProjMinus, hJ]
    _ = epsilon M *ᵥ ((1 / 2 : ℂ) • (J *ᵥ y)) := by rw [smul_mulVec_tensorPow]
    _ = (1 / 2 : ℂ) • (epsilon M *ᵥ (J *ᵥ y)) :=
          projectorMulVecSmul _ _ _
    _ = (1 / 2 : ℂ) • ((epsilon M * J) *ᵥ y) := by
          rw [mat_mult_associative_mulVec_tensorPow]
    _ = (1 / 2 : ℂ) • ((epsilon M * 1 + epsilon M * -epsilon M) *ᵥ y) := by
          rw [show J = (1 : TensorPow M) + -epsilon M from rfl,
            mul_add_matrix_tensorPow]
    _ = (1 / 2 : ℂ) • ((epsilon M + epsilon M * -epsilon M) *ᵥ y) := by
          rw [mul_identity_matrix_tensorPow]
    _ = (1 / 2 : ℂ) • ((epsilon M + -(epsilon M * epsilon M)) *ᵥ y) := by
          rw [mul_neg_matrix_tensorPow]
    _ = (1 / 2 : ℂ) • ((epsilon M + -1) *ᵥ y) := by rw [epsilon_mul_self]
    _ = (1 / 2 : ℂ) • (((-1 : TensorPow M) + epsilon M) *ᵥ y) := by
          rw [add_comm_tensorPow]
    _ = (1 / 2 : ℂ) • (((-1 : TensorPow M) + -(-epsilon M)) *ᵥ y) := by
          rw [neg_neg_tensorPow]
    _ = (1 / 2 : ℂ) • ((-(1 + -epsilon M)) *ᵥ y) := by
          rw [neg_add_tensorPow]
    _ = (1 / 2 : ℂ) • (-(J *ᵥ y)) := by
          rw [show J = (1 : TensorPow M) + -epsilon M from rfl,
            projectorNegMulVec]
    _ = -((1 / 2 : ℂ) • (J *ᵥ y)) := projectorVecSmulNeg _ _
    _ = -(((1 / 2 : ℂ) • J) *ᵥ y) := by rw [smul_mulVec_tensorPow]
    _ = -(epsProjMinus M *ᵥ y) := by rw [epsProjMinus, hJ]
    _ = -y := by rw [hPy]

/-- **本文 `epsilon_minus_projector_properties` (2) の逆向き**。
`εf=-f` から `P^{(-)}f=f` までを本文の順に辿る。 -/
theorem epsProjMinus_mulVec_eq_self {f : Conf M → ℂ}
    (hf : epsilon M *ᵥ f = -f) : epsProjMinus M *ᵥ f = f := by
  calc epsProjMinus M *ᵥ f
      = ((1 / 2 : ℂ) • (1 - epsilon M)) *ᵥ f := rfl
    _ = (1 / 2 : ℂ) • ((1 - epsilon M) *ᵥ f) := by rw [smul_mulVec_tensorPow]
    _ = (1 / 2 : ℂ) • ((1 : TensorPow M) *ᵥ f - epsilon M *ᵥ f) := by
          rw [sub_mulVec_tensorPow]
    _ = (1 / 2 : ℂ) • (f - epsilon M *ᵥ f) := by rw [identity_matrix_mulVec_tensorPow]
    _ = (1 / 2 : ℂ) • (f - -f) := by rw [hf]
    _ = (1 / 2 : ℂ) • (f + -(-f)) := by rw [sub_eq_add_neg]
    _ = (1 / 2 : ℂ) • (f + f) := by rw [projectorVecDoubleNeg]
    _ = (1 / 2 : ℂ) • ((2 : ℂ) • f) := by rw [vec_two_smul_by_components]
    _ = ((1 / 2 : ℂ) * 2) • f := scalar_multiple_is_associative_confVec _ _ _
    _ = ((((1 / 2 : ℝ) : ℂ) * ((2 : ℝ) : ℂ))) • f := by
          rw [real_inclusion_half_by_components, Complex.ofReal_ofNat]
    _ = (((1 / 2 : ℝ) * 2 : ℝ) : ℂ) • f := by rw [real_inclusion_mul]
    _ = (1 : ℂ) • f := by
          rw [show (1 / 2 : ℝ) * 2 = 1 by norm_num, Complex.ofReal_one]
    _ = f := projectorVecOneSmul f

/-- **本文 `epsilon_minus_projector_properties` (2)**: `im P^{(-)}=𝓕^{(-)}`。 -/
theorem epsProjMinus_image :
    Set.range (fun x : Conf M → ℂ => epsProjMinus M *ᵥ x) =
      {f : Conf M → ℂ | epsilon M *ᵥ f = -f} := by
  ext y
  constructor
  · rintro ⟨x, rfl⟩
    exact epsProjMinus_mulVec_mem x
  · intro hy
    exact ⟨y, epsProjMinus_mulVec_eq_self hy⟩

/-- **本文 `epsilon_minus_projector_commutes_with_epsilon_commuting_matrix`**:
`εX = Xε` なら `P^{(-)}X = XP^{(-)}`。本文の等号の鎖を辿る。 -/
theorem commute_epsProjMinus_of_commute_epsilon {X : TensorPow M}
    (h : Commute (epsilon M) X) : Commute (epsProjMinus M) X := by
  show epsProjMinus M * X = X * epsProjMinus M
  calc epsProjMinus M * X
      = ((1 / 2 : ℂ) • (1 - epsilon M)) * X := rfl
    _ = ((1 / 2 : ℂ) • (1 + -epsilon M)) * X := by
          rw [sub_eq_add_neg_tensorPow]
    _ = (1 / 2 : ℂ) • ((1 + -epsilon M) * X) :=
          smul_mul_matrix_tensorPow _ _ _
    _ = (1 / 2 : ℂ) • (1 * X + (-epsilon M) * X) := by
          rw [add_mul_matrix_tensorPow]
    _ = (1 / 2 : ℂ) • (X + (-epsilon M) * X) := by
          rw [identity_matrix_mul_tensorPow]
    _ = (1 / 2 : ℂ) • (X + -(epsilon M * X)) := by
          rw [neg_mul_matrix_tensorPow]
    _ = (1 / 2 : ℂ) • (X + -(X * epsilon M)) := by rw [h.eq]
    _ = (1 / 2 : ℂ) • (X + X * -epsilon M) := by
          rw [mul_neg_matrix_tensorPow]
    _ = (1 / 2 : ℂ) • (X * 1 + X * -epsilon M) := by
          rw [mul_identity_matrix_tensorPow]
    _ = (1 / 2 : ℂ) • (X * (1 + -epsilon M)) := by
          rw [mul_add_matrix_tensorPow]
    _ = X * ((1 / 2 : ℂ) • (1 + -epsilon M)) :=
          (mul_smul_matrix_tensorPow _ _ _).symm
    _ = X * ((1 / 2 : ℂ) • (1 - epsilon M)) := by
          rw [sub_eq_add_neg_tensorPow]
    _ = X * epsProjMinus M := rfl

/-- **本文 `epsilon_minus_projector_commutes_with_V2`**。 -/
theorem epsProjMinus_commute_V2 {K2 : ℝ} (hK2 : 0 < K2) :
    Commute (epsProjMinus M) (V2 M K2) :=
  commute_epsProjMinus_of_commute_epsilon (epsilon_commute_V2 hK2)

/-- **本文 `epsilon_projector_commutes_with_V_plus`**。 -/
theorem epsProjPlus_commute_VPlusOfTransfer (K1 : ℂ) {K2 : ℝ} (hK2 : 0 < K2) :
    Commute (epsProjPlus M) (VPlusOfTransfer M K1 K2) := by
  let C := V1plusHalf M K1
  let P := epsProjPlus M
  have hCP : Commute P C := (commute_V1plusHalf_epsProjPlus K1).symm
  have hVP : Commute P (V2 M K2) := (commute_V2_epsProjPlus hK2).symm
  show P * VPlusOfTransfer M K1 K2 = VPlusOfTransfer M K1 K2 * P
  calc P * VPlusOfTransfer M K1 K2
      = P * ((C * V2 M K2) * C) := rfl
    _ = (P * (C * V2 M K2)) * C :=
          (mat_mult_associative_tensorPow P (C * V2 M K2) C).symm
    _ = ((P * C) * V2 M K2) * C :=
          congrArg (fun Z : TensorPow M => Z * C)
            ((mat_mult_associative_tensorPow P C (V2 M K2)).symm)
    _ = ((C * P) * V2 M K2) * C := by rw [hCP.eq]
    _ = (C * (P * V2 M K2)) * C := by rw [← mat_mult_associative_tensorPow]
    _ = (C * (V2 M K2 * P)) * C := by rw [hVP.eq]
    _ = ((C * V2 M K2) * P) * C := by rw [← mat_mult_associative_tensorPow]
    _ = (C * V2 M K2) * (P * C) := by rw [mat_mult_associative_tensorPow]
    _ = (C * V2 M K2) * (C * P) := by rw [hCP.eq]
    _ = ((C * V2 M K2) * C) * P := by rw [← mat_mult_associative_tensorPow]
    _ = VPlusOfTransfer M K1 K2 * P := rfl

end Ising2D
