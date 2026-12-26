/-
本文 `gamma_at_zero_mode` と零モードの帰結の具体版。
-/
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimPositiveRealSquareInjective
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimZeroModeEnergy
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimIntegerMomentumSpecialValues
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimRelationGamma2GeneralTheta
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimDetAGeneralTheta
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealDoubleNegation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionSetAndAlgebraNotation
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPowerOfRealOneIsOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

/-- `det B ≠ 0_ℂ` の 2×2 行列で、Lean の記号 `B⁻¹` が `def_invertible_elements_of_R` の逆元の条件 `B⁻¹ B = I` を満たすこと。
mathlib の `B⁻¹` の定義（行列式の逆元と余因子の行列の積）を開き、成分ごとに計算する。 -/
theorem inverse_symbol_is_left_inverse_two_by_two (B : Matrix (Fin 2) (Fin 2) ℂ) (hB : B.det ≠ 0) :
    B⁻¹ * B = 1 := by
  have hu : IsUnit B.det := isUnit_iff_ne_zero.2 hB
  obtain ⟨v, hv, hvd⟩ : ∃ v : ℂ, Ring.inverse B.det = v ∧ v * B.det = 1 := by
    refine ⟨_, dif_pos hu, ?_⟩
    have h : ∀ w : ℂˣ, (w : ℂ) = B.det → ((w⁻¹ : ℂˣ) : ℂ) * B.det = 1 := by
      rintro ⟨a, b, hab, hba⟩ hw
      exact hw ▸ hba
    exact h hu.unit hu.unit_spec
  have hadj : B.adjugate = !![B 1 1, -B 0 1; -B 1 0, B 0 0] := by
    ext i j
    rw [Matrix.adjugate_apply, Matrix.det_fin_two]
    fin_cases i <;> fin_cases j <;>
      simp only [Matrix.updateRow_apply, Pi.single_apply, Matrix.of_apply, Matrix.cons_val', Matrix.cons_val_zero,
        Matrix.cons_val_one, Matrix.cons_val_fin_one, Fin.zero_eta, Fin.mk_one, Fin.isValue, if_true, zero_ne_one,
        one_ne_zero, if_false] <;>
      complex_by_components
  have hdef : B⁻¹ = v • !![B 1 1, -B 0 1; -B 1 0, B 0 0] := by
    rw [← hv, ← hadj]
    rfl
  rw [Matrix.det_fin_two] at hvd
  rw [hdef]
  ext i j
  rw [Matrix.mul_apply, Fin.sum_univ_two]
  fin_cases i <;> fin_cases j
  · change v * B 1 1 * B 0 0 + v * -B 0 1 * B 1 0 = 1
    exact Eq.trans (by complex_by_components) hvd
  · change v * B 1 1 * B 0 1 + v * -B 0 1 * B 1 1 = 0
    complex_by_components
  · change v * -B 1 0 * B 0 0 + v * B 0 0 * B 1 0 = 0
    complex_by_components
  · change v * -B 1 0 * B 0 1 + v * B 0 0 * B 1 1 = 1
    exact Eq.trans (by complex_by_components) hvd

/-- 本文 `gamma_at_zero_mode` の第一の等式の鎖。 -/
theorem gamma1R_integer_zero_mode (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) :
    gamma1R P.const (thetaInteger M (inclusionNNtoZZ M)) = gamma1R P.const 0 := by
  calc
    gamma1R P.const (thetaInteger M (inclusionNNtoZZ M))
        = gamma1R P.const (2 * Real.pi) := by
          rw [integerMomentum_theta_zero_mode M hM]
    _ = P.const.c1 * P.const.c2star - P.const.s1 * P.const.s2star *
          Real.cos (2 * Real.pi) := rfl
    _ = P.const.c1 * P.const.c2star - P.const.s1 * P.const.s2star *
          Real.cos (0 + 2 * Real.pi * ((1 : ℤ) : ℝ)) := by
            rw [inclusion_zz_to_rr_of_one_intCast, mul_one,
              (real_field_axioms.2.2.1 (2 * Real.pi)).2]
    _ = P.const.c1 * P.const.c2star - P.const.s1 * P.const.s2star *
          Real.cos 0 := by rw [imported_real_cos_period]
    _ = gamma1R P.const 0 := rfl

/-- 本文 `gamma_at_zero_mode`: 零モードの `γ₁` と `γ` は零位相での値。 -/
theorem gamma_integer_zero_mode (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) :
    gamma1R P.const (thetaInteger M (inclusionNNtoZZ M)) =
        Real.cosh (zeroModeEnergy P) ∧
    gammaFn P (thetaInteger M (inclusionNNtoZZ M)) = gammaFn P 0 ∧
    gammaFn P (thetaInteger M (inclusionNNtoZZ M)) = |zeroModeEnergy P| := by
  have hfirst := gamma1R_integer_zero_mode P M hM
  constructor
  · calc
      gamma1R P.const (thetaInteger M (inclusionNNtoZZ M))
          = gamma1R P.const 0 := hfirst
      _ = Real.cosh (zeroModeEnergy P) := gamma1R_zero_eq_cosh_zeroModeEnergy P
  · have hγ_zero : gammaFn P (thetaInteger M (inclusionNNtoZZ M)) = gammaFn P 0 := by
      calc
        gammaFn P (thetaInteger M (inclusionNNtoZZ M))
            = Real.arcosh (gamma1R P.const (thetaInteger M (inclusionNNtoZZ M))) := rfl
        _ = Real.arcosh (gamma1R P.const 0) := by rw [hfirst]
        _ = gammaFn P 0 := rfl
    exact ⟨hγ_zero, hγ_zero.trans (gammaFn_zero_eq_abs_zeroModeEnergy P)⟩

/-- 本文 `gamma_2_at_zero_mode_nonzero_iff` の対偶。 -/
theorem gamma2_integer_zero_mode_ne_zero_iff
    (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) :
    gamma2 P.const (thetaInteger M (inclusionNNtoZZ M)) ≠ 0 ↔
      zeroModeEnergy P ≠ 0 := by
  let θ : ℝ := thetaInteger M (inclusionNNtoZZ M)
  let g : ℝ := gamma1R P.const θ
  let r : ℝ := absGamma2 P.const θ
  have hdet : g ^ 2 = 1 + r ^ 2 := (det_A_general_theta P θ).2
  have hg : g = Real.cosh (zeroModeEnergy P) := (gamma_integer_zero_mode P M hM).1
  have hr_zero_iff : r = 0 ↔ gamma2 P.const θ = 0 := by
    constructor
    · intro hr0
      have hnorm : ‖gamma2 P.const θ‖ = 0 := by
        rw [Complex.norm_def]
        exact hr0
      exact (abs_basic_properties_eq_zero_iff _).1 hnorm
    · intro hzero
      have hnorm : ‖gamma2 P.const θ‖ = 0 :=
        (abs_basic_properties_eq_zero_iff _).2 hzero
      dsimp [r, absGamma2]
      rw [← Complex.norm_def]
      exact hnorm
  have hzero_sq : (0 : ℝ) ^ 2 = 0 := by
    calc
      (0 : ℝ) ^ 2 = 0 * 0 := square_of_real_number_is_product 0
      _ = 0 := real_zero_times_is_zero 0
  have h_from_energy : zeroModeEnergy P = 0 → gamma2 P.const θ = 0 := by
    intro hezero
    have hchain : 1 + r ^ 2 = 1 := by
      calc
        1 + r ^ 2 = g ^ 2 := hdet.symm
        _ = (Real.cosh (zeroModeEnergy P)) ^ 2 := by rw [hg]
        _ = (Real.cosh 0) ^ 2 := by rw [hezero]
        _ = (Real.cosh 0) ^ 2 - 0 := by rw [real_minus_zero_is_self]
        _ = (Real.cosh 0) ^ 2 - (0 : ℝ) ^ 2 := by rw [hzero_sq]
        _ = (Real.cosh 0) ^ 2 - (Real.sinh 0) ^ 2 := by rw [real_sinh_zero]
        _ = 1 := cosh_sinh_basic_properties_2 0
    have hr_sq : r ^ 2 = 0 := by linarith
    have hr0 : r = 0 := sq_eq_zero_iff.mp hr_sq
    exact hr_zero_iff.mp hr0
  have h_from_gamma2 : gamma2 P.const θ = 0 → zeroModeEnergy P = 0 := by
    intro hzero
    have hr0 : r = 0 := hr_zero_iff.mpr hzero
    have hg_sq : g ^ 2 = 1 := by
      calc
        g ^ 2 = 1 + r ^ 2 := hdet
        _ = 1 + (0 : ℝ) ^ 2 := by rw [hr0]
        _ = 1 + (0 : ℝ) := by rw [hzero_sq]
        _ = 1 := (real_field_axioms.2.2.1 (1 : ℝ)).1
    have hg_lower : 1 ≤ g := one_le_gamma1R P θ
    have hone_pos : (0 : ℝ) < 1 := by norm_num
    have hg_pos : 0 < g := lt_of_lt_of_le hone_pos hg_lower
    have hg_one : g = 1 :=
      (positive_real_square_injective hg_pos hone_pos).mp
        (by calc
          g ^ 2 = 1 := hg_sq
          _ = (1 : ℝ) ^ 2 := (power_of_real_one_is_one 2).symm)
    have he_abs_zero : |zeroModeEnergy P| = 0 := by
      calc
        |zeroModeEnergy P| = gammaFn P θ := (gamma_integer_zero_mode P M hM).2.2.symm
        _ = Real.arcosh g := rfl
        _ = Real.arcosh 1 := by rw [hg_one]
        _ = 0 := arccosh_properties_4
    by_cases he_nonneg : 0 ≤ zeroModeEnergy P
    · calc
        zeroModeEnergy P = |zeroModeEnergy P| := (abs_of_nonneg he_nonneg).symm
        _ = 0 := he_abs_zero
    · have he_neg : zeroModeEnergy P < 0 := lt_of_not_ge he_nonneg
      calc
        zeroModeEnergy P = -(-zeroModeEnergy P) :=
          (real_double_negation (zeroModeEnergy P)).symm
        _ = -|zeroModeEnergy P| := by rw [(real_abs_of_nonneg_and_of_neg _).2.1 he_neg]
        _ = -(0 : ℝ) := by rw [he_abs_zero]
        _ = 0 := real_negation_of_zero_is_zero
  exact not_congr ⟨h_from_gamma2, h_from_energy⟩

/-- 本文 `A_theta_zero_mode_identity_when_zero_mode_energy_vanishes`。 -/
theorem AMat_integer_zero_mode_eq_identity_of_energy_zero
    (P : IsingParam) (M : ℕ) (hM : 2 ≤ M)
    (he : zeroModeEnergy P = 0) :
    AMat P.const (thetaInteger M (inclusionNNtoZZ M)) = 1 ∧
      gammaFn P (thetaInteger M (inclusionNNtoZZ M)) = 0 := by
  let θ : ℝ := thetaInteger M (inclusionNNtoZZ M)
  have hγ2 : gamma2 P.const θ = 0 := by
    by_contra hne
    exact ((gamma2_integer_zero_mode_ne_zero_iff P M hM).mp hne) he
  have hγ : gammaFn P θ = 0 := by
    calc
      gammaFn P θ = |zeroModeEnergy P| := (gamma_integer_zero_mode P M hM).2.2
      _ = |(0 : ℝ)| := by rw [he]
      _ = 0 := abs_zero
  have hγ2neg : gamma2 P.const (-θ) = 0 := by
    calc
      gamma2 P.const (-θ) = -star (gamma2 P.const θ) :=
        (relation_of_gamma_2_general_theta P θ).1
      _ = -star (0 : ℂ) := by rw [hγ2]
      _ = -(0 : ℂ) := by
        simpa only [Complex.ofReal_zero] using
          congrArg Neg.neg (complex_conjugate_of_real_inclusion (0 : ℝ))
      _ = ((-1 : ℝ) : ℂ) * 0 := complex_neg_eq_ofReal_neg_one_mul 0
      _ = 0 := complex_times_zero_is_zero _
  have hcosh_zero : Real.cosh 0 = 1 := by
    have hsquare : Real.cosh 0 ^ 2 = 1 := by
      calc
        Real.cosh 0 ^ 2 = 1 + Real.sinh 0 ^ 2 := cosh_sq_eq_one_add_sinh_sq 0
        _ = 1 + (0 : ℝ) ^ 2 := by rw [real_sinh_zero]
        _ = 1 + (0 : ℝ) := by
          rw [square_of_real_number_is_product, real_zero_times_is_zero]
        _ = 1 := (real_field_axioms.2.2.1 (1 : ℝ)).1
    have hpositive : 0 < Real.cosh 0 := (cosh_sinh_basic_properties_1 0).2.2.1
    exact (positive_real_square_injective hpositive (by norm_num)).mp
      (by calc
        Real.cosh 0 ^ 2 = 1 := hsquare
        _ = (1 : ℝ) ^ 2 := (power_of_real_one_is_one 2).symm)
  have hγ1_cosh : gamma1R P.const θ = Real.cosh (gammaFn P θ) := by
    exact (cosh_gammaFn P θ).symm
  have hγ1R : gamma1R P.const θ = 1 := by
    calc
      gamma1R P.const θ = Real.cosh (gammaFn P θ) := hγ1_cosh
      _ = Real.cosh 0 := by rw [hγ]
      _ = 1 := hcosh_zero
  have hγ1C : gamma1 P.const θ = 1 := by
    rw [gamma1_eq_ofReal, hγ1R]
    rfl
  constructor
  · calc
      AMat P.const θ = !![gamma1 P.const θ, gamma2 P.const θ;
          -gamma2 P.const (-θ), gamma1 P.const θ] := AMat_eq P.const θ
      _ = !![(1 : ℂ), 0; -(0 : ℂ), 1] := by rw [hγ1C, hγ2, hγ2neg]
      _ = !![(1 : ℂ), 0; 0, 1] := by rw [complex_neg_zero_by_components]
      _ = 1 := by
        ext i j
        fin_cases i <;> fin_cases j <;> rfl
  · exact hγ

end Ising2D
