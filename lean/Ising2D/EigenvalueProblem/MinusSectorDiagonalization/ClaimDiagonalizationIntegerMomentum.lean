/- 本文 `diagonalization_of_A_theta_integer_momentum` の具体版。 -/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTwoSidedInverseOfTwoByTwo
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimDiagonalizationPDGeneralTheta
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimGammaPositiveGeneralTheta
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimGamma2IntegerMomentumNonzero
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimZeroModeConsequences
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

/-- 本文の `Q_μ`。零モードの縮退時だけ単位行列を用いる。 -/
noncomputable def integerDiagonalP (P : IsingParam) (M : ℕ) (μ : ℤ) :
    Matrix (Fin 2) (Fin 2) ℂ :=
  if gamma2 P.const (thetaInteger M μ) = 0 then 1
  else aGeneralPmat P.const M (thetaInteger M μ)

/-- 本文の「`γ₂(θ_μ)=0` は零モードで `e(0)=0` のときに限る」。 -/
theorem gamma2_thetaInteger_eq_zero_iff_zero_mode
    (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) (μ : ℤ)
    (hμ : IntegerMomentumIndex M μ) :
    gamma2 P.const (thetaInteger M μ) = 0 ↔
      μ = (M : ℤ) ∧ zeroModeEnergy P = 0 := by
  constructor
  · intro hzero
    have hindex : μ = (M : ℤ) := by
      by_contra hne
      have hμnonzero : IntegerMomentumNonzeroIndex M μ := by
        rcases hμ with ⟨hlo, hhi⟩
        constructor <;> omega
      exact (gamma2_thetaInteger_ne_zero P M hM μ hμnonzero) hzero
    refine ⟨hindex, ?_⟩
    subst μ
    by_contra he
    have hiff := gamma2_integer_zero_mode_ne_zero_iff P M hM
    rw [inclusionNNtoZZ_eq_natCast] at hiff
    exact (hiff.mpr he) hzero
  · rintro ⟨hindex, he⟩
    subst μ
    by_contra hne
    have hiff := gamma2_integer_zero_mode_ne_zero_iff P M hM
    rw [inclusionNNtoZZ_eq_natCast] at hiff
    exact (hiff.mp hne) he

/-- `det I ≠ 0`（2×2 の行列式の式に成分 `1, 0, 0, 1` を入れると `1_ℂ`）。 -/
private theorem identity_two_det_ne_zero : (1 : Matrix (Fin 2) (Fin 2) ℂ).det ≠ 0 := by
  rw [det_two_by_two_def]
  change (1 : ℂ) * 1 - 0 * 0 ≠ 0
  intro h
  rw [show (1 : ℂ) * 1 - 0 * 0 = 1 by complex_by_components] at h
  exact one_ne_zero (α := ℝ) (congrArg Complex.re h)

/-- `I^{-1} = I^{-1} I = I`（`I_2` は単位元で、`I^{-1}` は `I` の逆元）。 -/
private theorem identity_two_inv : (1 : Matrix (Fin 2) (Fin 2) ℂ)⁻¹ = 1 :=
  (mul_identity_matrix _).symm.trans (inverse_symbol_is_left_inverse_two_by_two _ identity_two_det_ne_zero)

/-- 本文の全整数運動量での対角化。行列式の非零性が可逆性を与える。 -/
theorem diagonalization_of_A_integer_momentum
    (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) (μ : ℤ)
    (hμ : IntegerMomentumIndex M μ) :
    (gamma2 P.const (thetaInteger M μ) = 0 ↔
      μ = (M : ℤ) ∧ zeroModeEnergy P = 0) ∧
    (integerDiagonalP P M μ).det ≠ 0 ∧
    AMat P.const (thetaInteger M μ) =
      integerDiagonalP P M μ *
        !![((Real.exp (gammaFn P (thetaInteger M μ)) : ℝ) : ℂ), 0;
          0, ((Real.exp (-gammaFn P (thetaInteger M μ)) : ℝ) : ℂ)] *
      (integerDiagonalP P M μ)⁻¹ := by
  have hzero_iff := gamma2_thetaInteger_eq_zero_iff_zero_mode P M hM μ hμ
  refine ⟨hzero_iff, ?_⟩
  by_cases hγ : gamma2 P.const (thetaInteger M μ) = 0
  · obtain ⟨hindex, he⟩ := hzero_iff.mp hγ
    subst μ
    have hzero := AMat_integer_zero_mode_eq_identity_of_energy_zero P M hM he
    rw [inclusionNNtoZZ_eq_natCast] at hzero
    constructor
    · simp only [integerDiagonalP, if_pos hγ]
      exact identity_two_det_ne_zero
    · simp only [integerDiagonalP, if_pos hγ]
      rw [hzero.1, hzero.2]
      rw [real_negation_of_zero_is_zero, real_scalar_exp_zero]
      have hdiag :
          !![((1 : ℝ) : ℂ), 0; 0, ((1 : ℝ) : ℂ)] =
            (1 : Matrix (Fin 2) (Fin 2) ℂ) := by
        ext i j
        fin_cases i <;> fin_cases j <;> simp
      rw [hdiag, identity_two_inv]
      rw [mul_identity_matrix, mul_identity_matrix]
  · have hMint : (2 : ℤ) ≤ (M : ℤ) := by exact_mod_cast hM
    have hdiag := diagonalization_P_D_general_theta_in_existing_coordinates P hMint
      (thetaInteger M μ) hγ
    have hexp := lambda_eq_exp_gamma_general_theta P (thetaInteger M μ) hγ
    constructor
    · simpa [integerDiagonalP, hγ] using hdiag.2.1
    · simpa only [integerDiagonalP, if_neg hγ, aGeneralDmat, hexp.1, hexp.2] using hdiag.2.2

end Ising2D
