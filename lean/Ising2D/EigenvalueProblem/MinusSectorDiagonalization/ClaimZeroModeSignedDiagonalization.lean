/- 本文 `diagonalization_of_A_theta_zero_mode_signed` の具体版。 -/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimGamma2AtZeroModeIsISinhZeroModeEnergy
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimZeroModeConsequences
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTwoSidedInverseOfTwoByTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesIAndNegativeITimesIInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesDifference
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfPositiveRealIsPositive

namespace Ising2D
open Matrix

private noncomputable def zeroModeSigma (M : ℕ) : ℂ := ((Real.sqrt (M : ℝ) : ℝ) : ℂ)
private noncomputable def zeroModeH (M : ℕ) : ℂ := ((2 : ℂ) * zeroModeSigma M)⁻¹

/-- 本文の `P₀`: 符号によらない二列。 -/
noncomputable def zeroModeSignedP (M : ℕ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![Complex.I * zeroModeH M, -Complex.I * zeroModeH M;
     zeroModeH M, zeroModeH M]

/-- 本文の `R₀`: `P₀` の明示的な逆行列。 -/
noncomputable def zeroModeSignedR (M : ℕ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![-Complex.I * zeroModeSigma M, zeroModeSigma M;
     Complex.I * zeroModeSigma M, zeroModeSigma M]

/-- 本文の `D₀`: 符号つき零モードエネルギーの指数を並べる。 -/
noncomputable def zeroModeSignedD (P : IsingParam) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![((Real.exp (zeroModeEnergy P) : ℝ) : ℂ), 0;
     0, ((Real.exp (-zeroModeEnergy P) : ℝ) : ℂ)]

private theorem zeroModeH_sigma (M : ℕ) (hM : 2 ≤ M) :
    (2 : ℂ) * (zeroModeH M * zeroModeSigma M) = 1 := by
  have hs : zeroModeSigma M ≠ 0 := by
    have hM1 : 1 ≤ M := by omega
    have hp : (0 : ℝ) < (M : ℝ) :=
      lt_of_lt_of_le (by norm_num : (0 : ℝ) < 1)
        (inclusion_zz_to_rr_of_positive_is_at_least_one M hM1)
    exact Complex.ofReal_ne_zero.mpr (sqrt_of_positive_real_is_positive _ hp).ne'
  have ht : (2 : ℂ) * zeroModeSigma M ≠ 0 :=
    multiplicative_group_of_cc_chain_mul_ne_zero _ _ (by norm_num) hs
  have hmul : ∀ z : ℂ, z ≠ 0 → z * z⁻¹ = 1 := by
    intro z hz
    obtain ⟨a, b⟩ := z
    rw [multiplicative_group_of_cc_chain_inv_eq a b hz]
    exact (multiplicative_group_of_cc_chain_inverse a b hz).1
  calc
    (2 : ℂ) * (zeroModeH M * zeroModeSigma M)
        = ((2 : ℂ) * zeroModeSigma M) * zeroModeH M := by ring
    _ = 1 := by simpa only [zeroModeH] using hmul _ ht

private theorem zeroModeSignedP_R (M : ℕ) (hM : 2 ≤ M) :
    zeroModeSignedP M * zeroModeSignedR M = 1 ∧
    zeroModeSignedR M * zeroModeSignedP M = 1 := by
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
    _ = -1 := by rw [f1]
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
    · change (zeroModeSignedP M * zeroModeSignedR M) 0 0 = (1 : ℂ)
      calc
        (zeroModeSignedP M * zeroModeSignedR M) 0 0
            = (i * h) * ((-i) * σ) + ((-i) * h) * (i * σ) := by
                simp [zeroModeSignedP, zeroModeSignedR, Matrix.mul_apply, Fin.sum_univ_two, i, h, σ]
        _ = (i * -i) * (h * σ) + (-i * i) * (h * σ) := by ring
        _ = 1 * (h * σ) + 1 * (h * σ) := by rw [f1, f2]
        _ = (1 + 1 : ℂ) * (h * σ) := by ring
        _ = 2 * (h * σ) := by norm_num
        _ = 1 := f6
    · change (zeroModeSignedP M * zeroModeSignedR M) 0 1 = (0 : ℂ)
      calc
        (zeroModeSignedP M * zeroModeSignedR M) 0 1
            = (i * h) * σ + ((-i) * h) * σ := by
                simp [zeroModeSignedP, zeroModeSignedR, Matrix.mul_apply, Fin.sum_univ_two, i, h, σ]
        _ = i * (h * σ) + (-i) * (h * σ) := by ring
        _ = (i + -i) * (h * σ) := by ring
        _ = 0 * (h * σ) := by rw [f4.1]
        _ = 0 := complex_zero_times_is_zero _
    · change (zeroModeSignedP M * zeroModeSignedR M) 1 0 = (0 : ℂ)
      calc
        (zeroModeSignedP M * zeroModeSignedR M) 1 0
            = h * ((-i) * σ) + h * (i * σ) := by
                simp [zeroModeSignedP, zeroModeSignedR, Matrix.mul_apply, Fin.sum_univ_two, i, h, σ]
        _ = (-i) * (h * σ) + i * (h * σ) := by ring
        _ = (-i + i) * (h * σ) := by ring
        _ = 0 * (h * σ) := by rw [f4.2.1]
        _ = 0 := complex_zero_times_is_zero _
    · change (zeroModeSignedP M * zeroModeSignedR M) 1 1 = (1 : ℂ)
      calc
        (zeroModeSignedP M * zeroModeSignedR M) 1 1
            = h * σ + h * σ := by
                simp [zeroModeSignedP, zeroModeSignedR, Matrix.mul_apply, Fin.sum_univ_two, i, h, σ]
        _ = 1 * (h * σ) + 1 * (h * σ) := by ring
        _ = (1 + 1 : ℂ) * (h * σ) := by ring
        _ = 2 * (h * σ) := by norm_num
        _ = 1 := f6
  · ext i j
    fin_cases i <;> fin_cases j
    · change (zeroModeSignedR M * zeroModeSignedP M) 0 0 = (1 : ℂ)
      calc
        (zeroModeSignedR M * zeroModeSignedP M) 0 0
            = ((-i) * σ) * (i * h) + σ * h := by
                simp [zeroModeSignedP, zeroModeSignedR, Matrix.mul_apply, Fin.sum_univ_two, i, h, σ]
        _ = ((-i) * i) * (h * σ) + h * σ := by ring
        _ = 1 * (h * σ) + h * σ := by rw [f2]
        _ = 1 * (h * σ) + 1 * (h * σ) := by ring
        _ = 2 * (h * σ) := by ring
        _ = 1 := f6
    · change (zeroModeSignedR M * zeroModeSignedP M) 0 1 = (0 : ℂ)
      calc
        (zeroModeSignedR M * zeroModeSignedP M) 0 1
            = ((-i) * σ) * ((-i) * h) + σ * h := by
                simp [zeroModeSignedP, zeroModeSignedR, Matrix.mul_apply, Fin.sum_univ_two, i, h, σ]
        _ = ((-i) * (-i)) * (h * σ) + h * σ := by ring
        _ = (-1) * (h * σ) + h * σ := by rw [f3]
        _ = (-1) * (h * σ) + 1 * (h * σ) := by ring
        _ = ((-1 : ℂ) + 1) * (h * σ) := by ring
        _ = 0 * (h * σ) := by rw [f4.2.2]
        _ = 0 := complex_zero_times_is_zero _
    · change (zeroModeSignedR M * zeroModeSignedP M) 1 0 = (0 : ℂ)
      calc
        (zeroModeSignedR M * zeroModeSignedP M) 1 0
            = (i * σ) * (i * h) + σ * h := by
                simp [zeroModeSignedP, zeroModeSignedR, Matrix.mul_apply, Fin.sum_univ_two, i, h, σ]
        _ = (i * i) * (h * σ) + h * σ := by ring
        _ = (-1) * (h * σ) + h * σ := by rw [hi]
        _ = ((-1 : ℂ) + 1) * (h * σ) := by ring
        _ = 0 * (h * σ) := by rw [f4.2.2]
        _ = 0 := zero_mul _
    · change (zeroModeSignedR M * zeroModeSignedP M) 1 1 = (1 : ℂ)
      calc
        (zeroModeSignedR M * zeroModeSignedP M) 1 1
            = (i * σ) * ((-i) * h) + σ * h := by
                simp [zeroModeSignedP, zeroModeSignedR, Matrix.mul_apply, Fin.sum_univ_two, i, h, σ]
        _ = (i * (-i)) * (h * σ) + h * σ := by ring
        _ = 1 * (h * σ) + h * σ := by rw [f1]
        _ = 2 * (h * σ) := by ring
        _ = 1 := f6

private theorem zeroModeSignedP_det_ne_zero (M : ℕ) (hM : 2 ≤ M) :
    (zeroModeSignedP M).det ≠ 0 := by
  have hh := zeroModeH_sigma M hM
  have hH : zeroModeH M ≠ 0 := by
    intro hz
    simp [hz] at hh
  have hdet : (zeroModeSignedP M).det =
      (2 : ℂ) * Complex.I * zeroModeH M * zeroModeH M := by
    rw [det_two_by_two_def]
    simp [zeroModeSignedP]
    ring
  rw [hdet]
  exact mul_ne_zero (mul_ne_zero (mul_ne_zero (by norm_num) Complex.I_ne_zero) hH) hH

/-- 本文の逆元の一意性: `P₀⁻¹=R₀`。 -/
theorem zeroModeSignedP_inv (M : ℕ) (hM : 2 ≤ M) :
    (zeroModeSignedP M)⁻¹ = zeroModeSignedR M := by
  have hPR := (zeroModeSignedP_R M hM).1
  have hdet := zeroModeSignedP_det_ne_zero M hM
  calc
    (zeroModeSignedP M)⁻¹
        = (zeroModeSignedP M)⁻¹ * 1 := (mul_identity_matrix _).symm
    _ = (zeroModeSignedP M)⁻¹ * (zeroModeSignedP M * zeroModeSignedR M) := by rw [hPR]
    _ = ((zeroModeSignedP M)⁻¹ * zeroModeSignedP M) * zeroModeSignedR M :=
          (mat_mult_associative _ _ _).symm
    _ = 1 * zeroModeSignedR M := by
          rw [inv_eq_detInv_smul_adjTwo _ hdet, detInv_smul_adjTwo_mul _ hdet]
    _ = zeroModeSignedR M := identity_matrix_mul _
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
    AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * zeroModeSignedP M =
      zeroModeSignedP M * zeroModeSignedD P := by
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
    calc C + -S = C - S := by ring
      _ = Eneg := hminus
  have hii : i * i = (-1 : ℂ) := by dsimp [i]; rw [complex_I_mul_I]; norm_num
  ext i j
  fin_cases i <;> fin_cases j
  · calc
      (AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * zeroModeSignedP M) 0 0
          = C * (i * h) + (i * S) * h := by
              rw [zeroModeSigned_A_form P M hM]
              simp [zeroModeSignedP, Matrix.mul_apply, Fin.sum_univ_two, C, S, e, i, h]
      _ = (i * h) * C + (i * h) * S := by ring
      _ = (i * h) * (C + S) := by ring
      _ = (i * h) * Epos := by rw [f7]
      _ = (i * h) * Epos + 0 := by ring
      _ = (i * h) * Epos + ((-i) * h) * 0 := by rw [complex_times_zero_is_zero]
      _ = (zeroModeSignedP M * zeroModeSignedD P) 0 0 := by
            simp [zeroModeSignedP, zeroModeSignedD, Matrix.mul_apply, Fin.sum_univ_two,
              Epos, e, i, h]
  · calc
      (AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * zeroModeSignedP M) 0 1
          = C * ((-i) * h) + (i * S) * h := by
              rw [zeroModeSigned_A_form P M hM]
              simp [zeroModeSignedP, Matrix.mul_apply, Fin.sum_univ_two, C, S, e, i, h]
      _ = ((-i) * h) * C + (i * h) * S := by ring
      _ = ((-i) * h) * C + ((-(-i)) * h) * S := by ring
      _ = ((-i) * h) * C + (-((-i) * h)) * S := by ring
      _ = ((-i) * h) * C + (-(((-i) * h) * S)) := by ring
      _ = ((-i) * h) * C + ((-i) * h) * (-S) := by ring
      _ = ((-i) * h) * (C + -S) := by ring
      _ = ((-i) * h) * Eneg := by rw [f8]
      _ = 0 + ((-i) * h) * Eneg := by ring
      _ = (i * h) * 0 + ((-i) * h) * Eneg := by rw [complex_times_zero_is_zero]
      _ = (zeroModeSignedP M * zeroModeSignedD P) 0 1 := by
            simp [zeroModeSignedP, zeroModeSignedD, Matrix.mul_apply, Fin.sum_univ_two,
              Eneg, e, i, h]
  · calc
      (AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * zeroModeSignedP M) 1 0
          = (-(i * S)) * (i * h) + C * h := by
              rw [zeroModeSigned_A_form P M hM]
              simp [zeroModeSignedP, Matrix.mul_apply, Fin.sum_univ_two, C, S, e, i, h]
      _ = -((i * S) * (i * h)) + C * h := by rw [neg_mul_eq_neg_mul_complex]
      _ = -((i * i) * (S * h)) + C * h := by ring
      _ = -((-1 : ℂ) * (S * h)) + C * h := by rw [hii]
      _ = -(-(S * h)) + C * h := by ring
      _ = S * h + C * h := by ring
      _ = C * h + S * h := by ring
      _ = h * C + h * S := by ring
      _ = h * (C + S) := by ring
      _ = h * Epos := by rw [f7]
      _ = h * Epos + 0 := by ring
      _ = h * Epos + h * 0 := by rw [complex_times_zero_is_zero]
      _ = (zeroModeSignedP M * zeroModeSignedD P) 1 0 := by
            simp [zeroModeSignedP, zeroModeSignedD, Matrix.mul_apply, Fin.sum_univ_two,
              Epos, e, h]
  · calc
      (AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * zeroModeSignedP M) 1 1
          = (-(i * S)) * ((-i) * h) + C * h := by
              rw [zeroModeSigned_A_form P M hM]
              simp [zeroModeSignedP, Matrix.mul_apply, Fin.sum_univ_two, C, S, e, i, h]
      _ = -((i * S) * ((-i) * h)) + C * h := by rw [neg_mul_eq_neg_mul_complex]
      _ = -((i * (-i)) * (S * h)) + C * h := by ring
      _ = -((1 : ℂ) * (S * h)) + C * h := by
            have hf : i * -i = (1 : ℂ) := by rw [mul_neg_eq_neg_mul_complex, hii, complex_double_negation]
            rw [hf]
      _ = -(S * h) + C * h := by ring
      _ = C * h + -(S * h) := by ring
      _ = h * C + -(h * S) := by ring
      _ = h * C + h * (-S) := by ring
      _ = h * (C + -S) := by ring
      _ = h * Eneg := by rw [f8]
      _ = 0 + h * Eneg := by ring
      _ = h * 0 + h * Eneg := by rw [complex_times_zero_is_zero]
      _ = (zeroModeSignedP M * zeroModeSignedD P) 1 1 := by
            simp [zeroModeSignedP, zeroModeSignedD, Matrix.mul_apply, Fin.sum_univ_two,
              Eneg, e, h]

/-- 零モードの `P₀R₀=R₀P₀=I₂` と `A(θ_M)=P₀D₀P₀⁻¹`。 -/
theorem diagonalization_A_zero_mode_signed (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) :
    zeroModeSignedP M * zeroModeSignedR M = 1 ∧
    zeroModeSignedR M * zeroModeSignedP M = 1 ∧
    AMat P.const (thetaInteger M (inclusionNNtoZZ M)) =
      zeroModeSignedP M * zeroModeSignedD P * (zeroModeSignedP M)⁻¹ := by
  obtain ⟨hPR, hRP⟩ := zeroModeSignedP_R M hM
  refine ⟨hPR, hRP, ?_⟩
  calc
    AMat P.const (thetaInteger M (inclusionNNtoZZ M))
        = AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * 1 :=
          (mul_identity_matrix _).symm
    _ = AMat P.const (thetaInteger M (inclusionNNtoZZ M)) *
          (zeroModeSignedP M * zeroModeSignedR M) := by rw [hPR]
    _ = (AMat P.const (thetaInteger M (inclusionNNtoZZ M)) * zeroModeSignedP M) *
          zeroModeSignedR M := (mat_mult_associative _ _ _).symm
    _ = (zeroModeSignedP M * zeroModeSignedD P) * zeroModeSignedR M := by
          rw [zeroModeSigned_AP_eq_PD P M hM]
    _ = (zeroModeSignedP M * zeroModeSignedD P) * (zeroModeSignedP M)⁻¹ := by
          rw [zeroModeSignedP_inv M hM]

end Ising2D
