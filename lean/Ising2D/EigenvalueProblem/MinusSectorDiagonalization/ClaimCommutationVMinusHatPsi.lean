/-
本文 `commutation_V_minus_hat_psi` の具体版。
非零モードは `diagonalization_of_A_theta_integer_momentum` と
`gamma_2_theta_integer_momentum_nonzero`、
零モードは `diagonalization_of_A_theta_zero_mode_signed` の符号つき対角化を使う。
本文の準備 1〜3 は `rowMul_rowMul` と `rowApply_rowMul`、本体は
`TVMinus_hatPsi_pair` の `calc` が対応する。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatFermi
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatEpsilon
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimTActionsOnIntegerFourier
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimGammaPositiveGeneralTheta
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimDiagonalizationIntegerMomentum
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimCommutationVPlusCheckPsi

namespace Ising2D

open Matrix

/-- 本文の準備 4 の対角行列 `D̂_μ`。 -/
noncomputable def hatDmat (P : IsingParam) (M : ℕ) (μ : ℤ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![((Real.exp (hatEpsilon P M μ) : ℝ) : ℂ), 0;
     0, ((Real.exp (-hatEpsilon P M μ) : ℝ) : ℂ)]

/-- 本文の準備 4 の `P̂_μ⁻¹ P̂_μ = I₂`。 -/
theorem hatPmat_inv_mul_hatPmat (P : IsingParam) {M : ℕ} (hM : 2 ≤ M)
    {μ : ℤ} (hμ : IntegerMomentumIndex M μ) :
    (hatPmat P.const M μ)⁻¹ * hatPmat P.const M μ = 1 := by
  by_cases hzero : μ = (M : ℤ)
  · subst μ
    rw [hatPmat_zero_mode, zeroModeSignedP_inv M hM]
    exact (diagonalization_A_zero_mode_signed P M hM).2.1
  · have hnonzero : IntegerMomentumNonzeroIndex M μ := by
      constructor
      · exact hμ.1
      · have hle := hμ.2
        omega
    rw [hatPmat_of_nonzero P.const M hnonzero]
    have hgamma := gamma2_thetaInteger_ne_zero P M hM μ hnonzero
    have hM_int : (2 : ℤ) ≤ (M : ℤ) := by exact_mod_cast hM
    have hdiag := diagonalization_P_D_general_theta P hM_int
      (thetaInteger M μ) hgamma
    have hdet : (aGeneralPmat P.const (M : ℤ) (thetaInteger M μ)).det ≠ 0 := by
      exact hdiag.2.1
    rw [inv_eq_detInv_smul_adjTwo _ hdet,
      detInv_smul_adjTwo_mul _ hdet]

/-- 本文の準備 4 の `A(θ_μ) = (P̂_μ D̂_μ) P̂_μ⁻¹`。 -/
theorem AMat_eq_hatPmat_hatDmat_mul_inv (P : IsingParam) {M : ℕ} (hM : 2 ≤ M)
    {μ : ℤ} (hμ : IntegerMomentumIndex M μ) :
    AMat P.const (thetaInteger M μ) =
      (hatPmat P.const M μ * hatDmat P M μ) * (hatPmat P.const M μ)⁻¹ := by
  by_cases hzero : μ = (M : ℤ)
  · subst μ
    rw [hatDmat, hatEpsilon_zero_mode]
    have hD : zeroModeSignedD P =
        !![((Real.exp (zeroModeEnergy P) : ℝ) : ℂ), 0;
           0, ((Real.exp (-zeroModeEnergy P) : ℝ) : ℂ)] := rfl
    rw [← hD]
    exact hatPmat_diagonalizes_zero_mode P hM
  · have hnonzero : IntegerMomentumNonzeroIndex M μ := by
      constructor
      · exact hμ.1
      · have hle := hμ.2
        omega
    rw [hatPmat_of_nonzero P.const M hnonzero]
    have hgamma := gamma2_thetaInteger_ne_zero P M hM μ hnonzero
    have hdiag := diagonalization_of_A_integer_momentum P M hM μ hμ
    simpa [integerDiagonalP, hgamma, hatDmat, hatEpsilon_of_nonzero P hnonzero]
      using hdiag.2.2

/-- 本文の準備 4 の対角化から、最初の置換と逆元の消去を述べる。 -/
theorem AMat_hatPmat_eq_hatPmat_hatDmat (P : IsingParam) {M : ℕ} (hM : 2 ≤ M)
    {μ : ℤ} (hμ : IntegerMomentumIndex M μ) :
    (AMat P.const (thetaInteger M μ) * hatPmat P.const M μ =
      ((hatPmat P.const M μ * hatDmat P M μ) * (hatPmat P.const M μ)⁻¹) *
        hatPmat P.const M μ) ∧
    AMat P.const (thetaInteger M μ) * hatPmat P.const M μ =
      hatPmat P.const M μ * hatDmat P M μ := by
  let Q := hatPmat P.const M μ
  let D := hatDmat P M μ
  have hfactor : AMat P.const (thetaInteger M μ) * Q = ((Q * D) * Q⁻¹) * Q := by
    rw [AMat_eq_hatPmat_hatDmat_mul_inv P hM hμ]
  constructor
  · exact hfactor
  calc
    AMat P.const (thetaInteger M μ) * Q = ((Q * D) * Q⁻¹) * Q := hfactor
    _ = (Q * D) * (Q⁻¹ * Q) := Matrix.mul_assoc _ _ _
    _ = (Q * D) * 1 := by rw [hatPmat_inv_mul_hatPmat P hM hμ]
    _ = Q * D := Matrix.mul_one _

/-- 本文 `commutation_V_minus_hat_psi` の二式。`T_{(V^{(-)})}` は `TVMinus`。 -/
theorem TVMinus_hatPsi_pair (P : IsingParam) {M : ℕ} (hM : 2 ≤ M)
    {μ : ℤ} (hμ : IntegerMomentumIndex M μ) :
    TVMinus M P.K2_pos P.K1 (hatPsiDag P.const M μ) =
        ((Real.exp (hatEpsilon P M μ) : ℝ) : ℂ) • hatPsiDag P.const M μ ∧
    TVMinus M P.K2_pos P.K1 (hatPsi P.const M μ) =
        ((Real.exp (-hatEpsilon P M μ) : ℝ) : ℂ) • hatPsi P.const M μ := by
  let T := TVMinus M P.K2_pos P.K1
  let p := (integerHatZ M μ, integerHatY M μ)
  let Q := hatPmat P.const M μ
  let D := hatDmat P M μ
  have hrow : (hatPsiDag P.const M μ, hatPsi P.const M μ) = rowMul p Q := rfl
  have hT : ActsBy T p.1 p.2 (AMat P.const (thetaInteger M μ)) :=
    TVMinus_integerHatZ_integerHatY M hM P μ
  have hlin : PreservesLinComb T := by
    change PreservesLinComb (TVMinus M P.K2_pos P.K1)
    rw [TVMinus_eq_TConj P.K2_pos P.K1]
    exact TConj_preservesLinComb _
  have hpair : rowApply T (hatPsiDag P.const M μ, hatPsi P.const M μ) =
      rowMul (hatPsiDag P.const M μ, hatPsi P.const M μ) D := by
    calc
      rowApply T (hatPsiDag P.const M μ, hatPsi P.const M μ)
          = rowApply T (rowMul p Q) := by rw [hrow]
      _ = rowMul (rowApply T p) Q := rowApply_rowMul T hlin p Q
      _ = rowMul (rowMul p (AMat P.const (thetaInteger M μ))) Q := by
        rw [(actsBy_iff_rowApply_eq_rowMul).1 hT]
      _ = rowMul p (AMat P.const (thetaInteger M μ) * Q) := rowMul_rowMul p _ _
      _ = rowMul p (((Q * D) * Q⁻¹) * Q) := by
        rw [(AMat_hatPmat_eq_hatPmat_hatDmat P hM hμ).1]
      _ = rowMul p ((Q * D) * (Q⁻¹ * Q)) := by rw [Matrix.mul_assoc]
      _ = rowMul p ((Q * D) * 1) := by rw [hatPmat_inv_mul_hatPmat P hM hμ]
      _ = rowMul p (Q * D) := by rw [Matrix.mul_one]
      _ = rowMul (rowMul p Q) D := (rowMul_rowMul p Q D).symm
      _ = rowMul (hatPsiDag P.const M μ, hatPsi P.const M μ) D := by rw [hrow]
  have hresult : rowMul (hatPsiDag P.const M μ, hatPsi P.const M μ) D =
      (((Real.exp (hatEpsilon P M μ) : ℝ) : ℂ) • hatPsiDag P.const M μ,
       ((Real.exp (-hatEpsilon P M μ) : ℝ) : ℂ) • hatPsi P.const M μ) := by
    simp [D, hatDmat, rowMul]
  constructor
  · exact congrArg Prod.fst (hpair.trans hresult)
  · exact congrArg Prod.snd (hpair.trans hresult)

end Ising2D
