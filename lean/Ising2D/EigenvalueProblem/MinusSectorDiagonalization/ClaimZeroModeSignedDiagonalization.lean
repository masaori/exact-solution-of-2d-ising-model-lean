/- 本文 `diagonalization_of_A_theta_zero_mode_signed` の具体版。 -/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTwoSidedInverseOfTwoByTwo
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimInverseOfMatrixIsUnique
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimGamma2AtZeroModeIsISinhZeroModeEnergy
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimZeroModeConsequences
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesIAndNegativeITimesIInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesDifference
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfPositiveRealIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D
open Matrix

private noncomputable def zeroModeSigma (M : ℕ) : ℂ := ((Real.sqrt (M : ℝ) : ℝ) : ℂ)
private noncomputable def zeroModeH (M : ℕ) : ℂ := ((2 : ℂ) * zeroModeSigma M)⁻¹

private theorem complex_swap_middle (a b c d : ℂ) :
    (a * b) * (c * d) = (a * c) * (b * d) := by
  calc
    (a * b) * (c * d) = a * (b * (c * d)) := complex_numbers_form_a_field_mul_assoc _ _ _
    _ = a * ((b * c) * d) :=
      congrArg (fun z : ℂ => a * z) (complex_numbers_form_a_field_mul_assoc b c d).symm
    _ = a * ((c * b) * d) := by rw [complex_numbers_form_a_field_mul_comm b c]
    _ = a * (c * (b * d)) := by rw [complex_numbers_form_a_field_mul_assoc]
    _ = (a * c) * (b * d) := (complex_numbers_form_a_field_mul_assoc _ _ _).symm

private theorem complex_move_first (a b c : ℂ) : a * (b * c) = b * (a * c) := by
  calc
    a * (b * c) = (a * b) * c := (complex_numbers_form_a_field_mul_assoc _ _ _).symm
    _ = (b * a) * c := by rw [complex_numbers_form_a_field_mul_comm a b]
    _ = b * (a * c) := complex_numbers_form_a_field_mul_assoc _ _ _

private theorem complex_swap_last (a b c : ℂ) : (a * b) * c = (a * c) * b := by
  calc
    (a * b) * c = a * (b * c) := complex_numbers_form_a_field_mul_assoc _ _ _
    _ = a * (c * b) :=
      congrArg (fun z : ℂ => a * z) (complex_numbers_form_a_field_mul_comm b c)
    _ = (a * c) * b := (complex_numbers_form_a_field_mul_assoc _ _ _).symm

private theorem complex_one_add_one_from_components : (1 : ℂ) + 1 = 2 := by
  calc
    (1 : ℂ) + 1 = (⟨1, 0⟩ : ℂ) + ⟨1, 0⟩ := rfl
    _ = (⟨(1 : ℝ) + 1, (0 : ℝ) + 0⟩ : ℂ) := complex_mk_add_mk 1 0 1 0
    _ = (⟨(2 : ℝ), 0⟩ : ℂ) := by norm_num
    _ = 2 := complex_two_eq_ofReal_two.symm

private theorem complex_twice (z : ℂ) : 1 * z + 1 * z = 2 * z := by
  calc
    1 * z + 1 * z = (1 + 1 : ℂ) * z :=
      (complex_numbers_form_a_field_add_mul 1 1 z).symm
    _ = 2 * z := by rw [complex_one_add_one_from_components]

/-- 本文の `P₀`: 符号によらない二列。 -/
noncomputable def zeroModeSignedP (M : ℕ) (_hM : 2 ≤ M) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![Complex.I * zeroModeH M, -Complex.I * zeroModeH M;
     zeroModeH M, zeroModeH M]

/-- 本文の `R₀`: `P₀` の明示的な逆行列。 -/
noncomputable def zeroModeSignedR (M : ℕ) (_hM : 2 ≤ M) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![-Complex.I * zeroModeSigma M, zeroModeSigma M;
     Complex.I * zeroModeSigma M, zeroModeSigma M]

/-- 本文の `D₀`: 符号つき零モードエネルギーの指数を並べる。 -/
noncomputable def zeroModeSignedD (P : IsingParam) (M : ℕ) (_hM : 2 ≤ M) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![((Real.exp (zeroModeEnergy P) : ℝ) : ℂ), 0;
     0, ((Real.exp (-zeroModeEnergy P) : ℝ) : ℂ)]

/-- `2_ℂ ≠ 0_ℂ`（第 1 成分が実数 `2 ≠ 0`）。 -/
private theorem zeroMode_two_ne_zero : (2 : ℂ) ≠ 0 := by
  intro h
  have hre : (2 : ℝ) = 0 := congrArg Complex.re h
  norm_num at hre

private theorem zeroModeH_sigma (M : ℕ) (hM : 2 ≤ M) :
    (2 : ℂ) * (zeroModeH M * zeroModeSigma M) = 1 := by
  have hs : zeroModeSigma M ≠ 0 := by
    have hM1 : 1 ≤ M := by omega
    have hp : (0 : ℝ) < (M : ℝ) :=
      lt_of_lt_of_le real_zero_less_than_one
        (inclusion_zz_to_rr_of_positive_is_at_least_one M hM1)
    exact fun h =>
      (sqrt_of_positive_real_is_positive _ hp).ne' (congrArg Complex.re h)
  have ht : (2 : ℂ) * zeroModeSigma M ≠ 0 :=
    multiplicative_group_of_cc_chain_mul_ne_zero _ _ zeroMode_two_ne_zero hs
  have hmul : ∀ z : ℂ, z ≠ 0 → z * z⁻¹ = 1 := by
    intro z hz
    obtain ⟨a, b⟩ := z
    rw [multiplicative_group_of_cc_chain_inv_eq a b hz]
    exact (multiplicative_group_of_cc_chain_inverse a b hz).1
  calc
    (2 : ℂ) * (zeroModeH M * zeroModeSigma M)
        = ((2 : ℂ) * zeroModeSigma M) * zeroModeH M := by
            rw [complex_numbers_form_a_field_mul_comm (zeroModeH M) (zeroModeSigma M)]
            exact (complex_numbers_form_a_field_mul_assoc _ _ _).symm
    _ = 1 := by simpa only [zeroModeH] using hmul _ ht

private theorem zeroModeSignedP_R (M : ℕ) (hM : 2 ≤ M) :
    zeroModeSignedP M hM * zeroModeSignedR M hM = 1 ∧
    zeroModeSignedR M hM * zeroModeSignedP M hM = 1 := by
  let σ := zeroModeSigma M
  let h := zeroModeH M
  let i := Complex.I
  have hneg : -(i * i) = 1 := by
    calc -(i * i) = -(-1 : ℂ) := by
          rw [show i * i = (-1 : ℂ) by dsimp [i]; rw [complex_I_mul_I]; norm_num]
      _ = 1 := complex_double_negation _
  have f1 : i * (-i) = 1 := by
    calc i * (-i) = -(i * i) := mul_neg_eq_neg_mul_complex _ _
      _ = 1 := hneg
  have f2 : (-i) * i = 1 := by calc
    (-i) * i = -(i * i) := neg_mul_eq_neg_mul_complex _ _
    _ = 1 := hneg
  have f3 : (-i) * (-i) = -1 := by calc
    (-i) * (-i) = -(i * (-i)) := neg_mul_eq_neg_mul_complex _ _
    _ = -1 := congrArg Neg.neg f1
  have f4 : i + -i = 0 ∧ -i + i = 0 ∧ (-1 : ℂ) + 1 = 0 := by
    constructor
    · calc i + -i = -i + i := complex_numbers_form_a_field_add_comm _ _
        _ = 0 := neg_add_self_complex i
    · constructor
      · exact neg_add_self_complex i
      · exact neg_add_self_complex (1 : ℂ)
  have f6 : (2 : ℂ) * (h * σ) = 1 := zeroModeH_sigma M hM
  have hi : i * i = (-1 : ℂ) := by dsimp [i]; rw [complex_I_mul_I]; norm_num
  constructor
  · ext i j
    fin_cases i <;> fin_cases j
    · change (zeroModeSignedP M hM * zeroModeSignedR M hM) 0 0 = (1 : ℂ)
      calc
        (zeroModeSignedP M hM * zeroModeSignedR M hM) 0 0
            = (i * h) * ((-i) * σ) + ((-i) * h) * (i * σ) := by
                simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
                rfl
        _ = (i * -i) * (h * σ) + (-i * i) * (h * σ) := by
              rw [complex_swap_middle i h (-i) σ, complex_swap_middle (-i) h i σ]
        _ = 1 * (h * σ) + 1 * (h * σ) := by rw [f1, f2]
        _ = (1 + 1 : ℂ) * (h * σ) :=
              (complex_numbers_form_a_field_add_mul _ _ _).symm
        _ = 2 * (h * σ) := by rw [complex_one_add_one_from_components]
        _ = 1 := f6
    · change (zeroModeSignedP M hM * zeroModeSignedR M hM) 0 1 = (0 : ℂ)
      calc
        (zeroModeSignedP M hM * zeroModeSignedR M hM) 0 1
            = (i * h) * σ + ((-i) * h) * σ := by
                simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
                rfl
        _ = i * (h * σ) + (-i) * (h * σ) := by
              rw [complex_numbers_form_a_field_mul_assoc, complex_numbers_form_a_field_mul_assoc]
        _ = (i + -i) * (h * σ) :=
              (complex_numbers_form_a_field_add_mul _ _ _).symm
        _ = 0 * (h * σ) := by rw [f4.1]
        _ = 0 := complex_zero_times_is_zero _
    · change (zeroModeSignedP M hM * zeroModeSignedR M hM) 1 0 = (0 : ℂ)
      calc
        (zeroModeSignedP M hM * zeroModeSignedR M hM) 1 0
            = h * ((-i) * σ) + h * (i * σ) := by
                simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
                rfl
        _ = (-i) * (h * σ) + i * (h * σ) := by
              rw [complex_move_first h (-i) σ, complex_move_first h i σ]
        _ = (-i + i) * (h * σ) :=
              (complex_numbers_form_a_field_add_mul _ _ _).symm
        _ = 0 * (h * σ) := by rw [f4.2.1]
        _ = 0 := complex_zero_times_is_zero _
    · change (zeroModeSignedP M hM * zeroModeSignedR M hM) 1 1 = (1 : ℂ)
      calc
        (zeroModeSignedP M hM * zeroModeSignedR M hM) 1 1
            = h * σ + h * σ := by
                simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
                rfl
        _ = 1 * (h * σ) + 1 * (h * σ) := by
              rw [complex_numbers_form_a_field_one_mul]
        _ = (1 + 1 : ℂ) * (h * σ) :=
              (complex_numbers_form_a_field_add_mul _ _ _).symm
        _ = 2 * (h * σ) := by rw [complex_one_add_one_from_components]
        _ = 1 := f6
  · ext i j
    fin_cases i <;> fin_cases j
    · change (zeroModeSignedR M hM * zeroModeSignedP M hM) 0 0 = (1 : ℂ)
      calc
        (zeroModeSignedR M hM * zeroModeSignedP M hM) 0 0
            = ((-i) * σ) * (i * h) + σ * h := by
                simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
                rfl
        _ = ((-i) * i) * (h * σ) + h * σ := by
              rw [complex_swap_middle (-i) σ i h,
                complex_numbers_form_a_field_mul_comm σ h]
        _ = 1 * (h * σ) + h * σ := by rw [f2]
        _ = 1 * (h * σ) + 1 * (h * σ) := by
              rw [complex_numbers_form_a_field_one_mul]
        _ = 2 * (h * σ) := complex_twice _
        _ = 1 := f6
    · change (zeroModeSignedR M hM * zeroModeSignedP M hM) 0 1 = (0 : ℂ)
      calc
        (zeroModeSignedR M hM * zeroModeSignedP M hM) 0 1
            = ((-i) * σ) * ((-i) * h) + σ * h := by
                simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
                rfl
        _ = ((-i) * (-i)) * (h * σ) + h * σ := by
              rw [complex_swap_middle (-i) σ (-i) h,
                complex_numbers_form_a_field_mul_comm σ h]
        _ = (-1) * (h * σ) + h * σ := by rw [f3]
        _ = (-1) * (h * σ) + 1 * (h * σ) := by
              rw [complex_numbers_form_a_field_one_mul]
        _ = ((-1 : ℂ) + 1) * (h * σ) :=
              (complex_numbers_form_a_field_add_mul _ _ _).symm
        _ = 0 * (h * σ) := by rw [f4.2.2]
        _ = 0 := complex_zero_times_is_zero _
    · change (zeroModeSignedR M hM * zeroModeSignedP M hM) 1 0 = (0 : ℂ)
      calc
        (zeroModeSignedR M hM * zeroModeSignedP M hM) 1 0
            = (i * σ) * (i * h) + σ * h := by
                simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
                rfl
        _ = (i * i) * (h * σ) + h * σ := by
              rw [complex_swap_middle i σ i h,
                complex_numbers_form_a_field_mul_comm σ h]
        _ = (-1) * (h * σ) + h * σ := by rw [hi]
        _ = ((-1 : ℂ) + 1) * (h * σ) := by
              calc
                (-1 : ℂ) * (h * σ) + h * σ
                    = (-1 : ℂ) * (h * σ) + 1 * (h * σ) := by
                        rw [complex_numbers_form_a_field_one_mul]
                _ = ((-1 : ℂ) + 1) * (h * σ) :=
                  (complex_numbers_form_a_field_add_mul _ _ _).symm
        _ = 0 * (h * σ) := by rw [f4.2.2]
        _ = 0 := complex_zero_times_is_zero _
    · change (zeroModeSignedR M hM * zeroModeSignedP M hM) 1 1 = (1 : ℂ)
      calc
        (zeroModeSignedR M hM * zeroModeSignedP M hM) 1 1
            = (i * σ) * ((-i) * h) + σ * h := by
                simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
                rfl
        _ = (i * (-i)) * (h * σ) + h * σ := by
              rw [complex_swap_middle i σ (-i) h,
                complex_numbers_form_a_field_mul_comm σ h]
        _ = 1 * (h * σ) + h * σ := by rw [f1]
        _ = 2 * (h * σ) := by
              calc
                1 * (h * σ) + h * σ = 1 * (h * σ) + 1 * (h * σ) := by
                  rw [complex_numbers_form_a_field_one_mul]
                _ = 2 * (h * σ) := complex_twice _
        _ = 1 := f6

/-- `det P₀ = 2_ℂ i h²` は `0_ℂ` でない（`2_ℂ (hσ) = 1_ℂ` より `h ≠ 0_ℂ`）。 -/
private theorem zeroModeSignedP_det_ne_zero (M : ℕ) (hM : 2 ≤ M) :
    (zeroModeSignedP M hM).det ≠ 0 := by
  have hh : zeroModeH M ≠ 0 := by
    intro h0
    have h1 := zeroModeH_sigma M hM
    rw [h0, show (2 : ℂ) * (0 * zeroModeSigma M) = 0 by complex_by_components] at h1
    exact zero_ne_one (α := ℝ) (congrArg Complex.re h1)
  have hI : Complex.I ≠ 0 := fun h => one_ne_zero (α := ℝ) (congrArg Complex.im h)
  have hdet : (zeroModeSignedP M hM).det
      = ((2 : ℂ) * Complex.I) * (zeroModeH M * zeroModeH M) := by
    rw [Matrix.det_fin_two]
    change (Complex.I * zeroModeH M) * zeroModeH M - (-Complex.I * zeroModeH M) * zeroModeH M = _
    complex_by_components
  rw [hdet]
  exact multiplicative_group_of_cc_chain_mul_ne_zero _ _
    (multiplicative_group_of_cc_chain_mul_ne_zero _ _ zeroMode_two_ne_zero hI)
    (multiplicative_group_of_cc_chain_mul_ne_zero _ _ hh hh)

/-- 本文の逆元の一意性: `P₀⁻¹=R₀`。 -/
theorem zeroModeSignedP_inv (M : ℕ) (hM : 2 ≤ M) :
    (zeroModeSignedP M hM)⁻¹ = zeroModeSignedR M hM := by
  have hdet := zeroModeSignedP_det_ne_zero M hM
  -- `inverse_of_matrix_is_unique`（`h → P₀⁻¹`、`k → R₀`）
  exact inverse_of_matrix_is_unique (by norm_num) (zeroModeSignedP M hM) _ _
    (inverse_symbol_is_left_inverse_two_by_two _ hdet) (zeroModeSignedP_R M hM).1

private theorem zeroModeSigned_A_form (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) :
    AMat P.const (thetaInteger M (inclusionNNtoZZ M)) =
      !![((Real.cosh (zeroModeEnergy P) : ℝ) : ℂ),
         Complex.I * ((Real.sinh (zeroModeEnergy P) : ℝ) : ℂ);
         -(Complex.I * ((Real.sinh (zeroModeEnergy P) : ℝ) : ℂ)),
         ((Real.cosh (zeroModeEnergy P) : ℝ) : ℂ)] := by
  have hγ₁ := (gamma_integer_zero_mode P M hM).1
  have hγ₂pos := gamma2_integer_zero_mode_eq_I_sinh P M hM
  have hγ₂neg := gamma2_neg_integer_zero_mode_eq_I_sinh P M hM
  change P.const.c1 * P.const.c2star - P.const.s1 * P.const.s2star *
      Real.cos (thetaInteger M (inclusionNNtoZZ M)) = _ at hγ₁
  rw [AMat_eq]
  simp only [gamma1, hγ₂pos, hγ₂neg]
  rw [hγ₁]

private theorem zeroModeSigned_AP_eq_PD (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) :
    AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * zeroModeSignedP M hM =
      zeroModeSignedP M hM * zeroModeSignedD P M hM := by
  let e := zeroModeEnergy P
  have hplus : ((Real.cosh e : ℝ) : ℂ) + ((Real.sinh e : ℝ) : ℂ) =
      ((Real.exp e : ℝ) : ℂ) := by
    calc
      ((Real.cosh e : ℝ) : ℂ) + ((Real.sinh e : ℝ) : ℂ)
          = (((Real.cosh e + Real.sinh e : ℝ)) : ℂ) := real_inclusion_add _ _
      _ = ((Real.exp e : ℝ) : ℂ) := by rw [cosh_add_sinh_eq_exp]
  have hminus : ((Real.cosh e : ℝ) : ℂ) - ((Real.sinh e : ℝ) : ℂ) =
      ((Real.exp (-e) : ℝ) : ℂ) := by
    calc
      ((Real.cosh e : ℝ) : ℂ) - ((Real.sinh e : ℝ) : ℂ)
          = (((Real.cosh e - Real.sinh e : ℝ)) : ℂ) := real_inclusion_sub _ _
      _ = ((Real.exp (-e) : ℝ) : ℂ) := by rw [cosh_sub_sinh_eq_exp_neg]
  let C : ℂ := ((Real.cosh e : ℝ) : ℂ)
  let S : ℂ := ((Real.sinh e : ℝ) : ℂ)
  let Epos : ℂ := ((Real.exp e : ℝ) : ℂ)
  let Eneg : ℂ := ((Real.exp (-e) : ℝ) : ℂ)
  let h := zeroModeH M
  let i := Complex.I
  have f7 : C + S = Epos := hplus
  have f8 : C + -S = Eneg := by
    calc C + -S = C - S := (complex_sub_eq_add_neg C S).symm
      _ = Eneg := hminus
  have hii : i * i = (-1 : ℂ) := by dsimp [i]; rw [complex_I_mul_I]; norm_num
  ext i j
  fin_cases i <;> fin_cases j
  · calc
      (AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * zeroModeSignedP M hM) 0 0
          = C * (i * h) + (i * S) * h := by
              rw [zeroModeSigned_A_form P M hM]
              simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
              rfl
      _ = (i * h) * C + (i * h) * S := by
            rw [complex_numbers_form_a_field_mul_comm C (i * h), complex_swap_last i S h]
      _ = (i * h) * (C + S) :=
            (complex_numbers_form_a_field_mul_add _ _ _).symm
      _ = (i * h) * Epos := by rw [f7]
      _ = (i * h) * Epos + 0 := (complex_numbers_form_a_field_add_zero _).symm
      _ = (i * h) * Epos + ((-i) * h) * 0 := by rw [complex_times_zero_is_zero]
      _ = (zeroModeSignedP M hM * zeroModeSignedD P M hM) 0 0 := by
            simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
            rfl
  · calc
      (AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * zeroModeSignedP M hM) 0 1
          = C * ((-i) * h) + (i * S) * h := by
              rw [zeroModeSigned_A_form P M hM]
              simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
              rfl
      _ = ((-i) * h) * C + (i * h) * S := by
            rw [complex_numbers_form_a_field_mul_comm C ((-i) * h), complex_swap_last i S h]
      _ = ((-i) * h) * C + ((-(-i)) * h) * S := by
            rw [complex_double_negation i]
      _ = ((-i) * h) * C + (-((-i) * h)) * S := by
            exact congrArg (fun z : ℂ => ((-i) * h) * C + z * S)
              (neg_mul_eq_neg_mul_complex (-i) h)
      _ = ((-i) * h) * C + (-(((-i) * h) * S)) := by
            exact congrArg (fun z : ℂ => ((-i) * h) * C + z)
              (neg_mul_eq_neg_mul_complex ((-i) * h) S)
      _ = ((-i) * h) * C + ((-i) * h) * (-S) := by
            rw [mul_neg_eq_neg_mul_complex]
      _ = ((-i) * h) * (C + -S) :=
            (complex_numbers_form_a_field_mul_add _ _ _).symm
      _ = ((-i) * h) * Eneg := by rw [f8]
      _ = 0 + ((-i) * h) * Eneg := by
            rw [complex_numbers_form_a_field_add_comm]
            exact (complex_numbers_form_a_field_add_zero _).symm
      _ = (i * h) * 0 + ((-i) * h) * Eneg := by rw [complex_times_zero_is_zero]
      _ = (zeroModeSignedP M hM * zeroModeSignedD P M hM) 0 1 := by
            simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
            rfl
  · calc
      (AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * zeroModeSignedP M hM) 1 0
          = (-(i * S)) * (i * h) + C * h := by
              rw [zeroModeSigned_A_form P M hM]
              simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
              rfl
      _ = -((i * S) * (i * h)) + C * h := by rw [neg_mul_eq_neg_mul_complex]
      _ = -((i * i) * (S * h)) + C * h := by
            rw [complex_swap_middle i S i h]
      _ = -((-1 : ℂ) * (S * h)) + C * h := by rw [hii]
      _ = -(-(S * h)) + C * h := by
            rw [show (-1 : ℂ) * (S * h) = -(S * h) from by
              simpa only [Complex.ofReal_neg, Complex.ofReal_one] using
                (complex_neg_eq_ofReal_neg_one_mul (S * h)).symm]
      _ = S * h + C * h := by rw [complex_double_negation]
      _ = C * h + S * h := complex_numbers_form_a_field_add_comm _ _
      _ = h * C + h * S := by
            rw [complex_numbers_form_a_field_mul_comm C h,
              complex_numbers_form_a_field_mul_comm S h]
      _ = h * (C + S) := (complex_numbers_form_a_field_mul_add _ _ _).symm
      _ = h * Epos := by rw [f7]
      _ = h * Epos + 0 := (complex_numbers_form_a_field_add_zero _).symm
      _ = h * Epos + h * 0 := by rw [complex_times_zero_is_zero]
      _ = (zeroModeSignedP M hM * zeroModeSignedD P M hM) 1 0 := by
            simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
            rfl
  · calc
      (AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * zeroModeSignedP M hM) 1 1
          = (-(i * S)) * ((-i) * h) + C * h := by
              rw [zeroModeSigned_A_form P M hM]
              simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
              rfl
      _ = -((i * S) * ((-i) * h)) + C * h := by rw [neg_mul_eq_neg_mul_complex]
      _ = -((i * (-i)) * (S * h)) + C * h := by
            rw [complex_swap_middle i S (-i) h]
      _ = -((1 : ℂ) * (S * h)) + C * h := by
            have hf : i * -i = (1 : ℂ) := by rw [mul_neg_eq_neg_mul_complex, hii, complex_double_negation]
            rw [hf]
      _ = -(S * h) + C * h := by rw [complex_numbers_form_a_field_one_mul]
      _ = C * h + -(S * h) := complex_numbers_form_a_field_add_comm _ _
      _ = h * C + -(h * S) := by
            rw [complex_numbers_form_a_field_mul_comm C h,
              complex_numbers_form_a_field_mul_comm S h]
      _ = h * C + h * (-S) := by rw [mul_neg_eq_neg_mul_complex]
      _ = h * (C + -S) := (complex_numbers_form_a_field_mul_add _ _ _).symm
      _ = h * Eneg := by rw [f8]
      _ = 0 + h * Eneg := by
            rw [complex_numbers_form_a_field_add_comm]
            exact (complex_numbers_form_a_field_add_zero _).symm
      _ = h * 0 + h * Eneg := by rw [complex_times_zero_is_zero]
      _ = (zeroModeSignedP M hM * zeroModeSignedD P M hM) 1 1 := by
            simp only [matrix_mul_apply_sum, Fin.sum_univ_two]
            rfl

/-- 零モードの `P₀R₀=R₀P₀=I₂` と `A(θ_M)=P₀D₀P₀⁻¹`。 -/
theorem diagonalization_A_zero_mode_signed (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) :
    zeroModeSignedP M hM * zeroModeSignedR M hM = 1 ∧
    zeroModeSignedR M hM * zeroModeSignedP M hM = 1 ∧
    AMat P.const (thetaInteger M (inclusionNNtoZZ M)) =
      zeroModeSignedP M hM * zeroModeSignedD P M hM * (zeroModeSignedP M hM)⁻¹ := by
  obtain ⟨hPR, hRP⟩ := zeroModeSignedP_R M hM
  refine ⟨hPR, hRP, ?_⟩
  calc
    AMat P.const (thetaInteger M (inclusionNNtoZZ M))
        = AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * 1 :=
          (mul_identity_matrix _).symm
    _ = AMat P.const (thetaInteger M (inclusionNNtoZZ M)) *
          (zeroModeSignedP M hM * zeroModeSignedR M hM) := by rw [hPR]
    _ = (AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * zeroModeSignedP M hM) *
          zeroModeSignedR M hM := (mat_mult_associative _ _ _).symm
    _ = (zeroModeSignedP M hM * zeroModeSignedD P M hM) * zeroModeSignedR M hM := by
          rw [zeroModeSigned_AP_eq_PD P M hM]
    _ = (zeroModeSignedP M hM * zeroModeSignedD P M hM) * (zeroModeSignedP M hM)⁻¹ := by
          rw [zeroModeSignedP_inv M hM]

end Ising2D
