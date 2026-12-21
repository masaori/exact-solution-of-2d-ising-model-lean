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
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix

namespace Ising2D

open Matrix

private theorem zero_matrix_add_tensorPow {M : ℕ} (X : TensorPow M) :
    (0 : TensorPow M) + X = X := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ
  have hzero : numberedMatrix σ (0 : TensorPow M) = 0 := Matrix.ext fun _ _ => rfl
  calc
    numberedMatrix σ ((0 : TensorPow M) + X)
        = (0 : Matrix (Fin n) (Fin n) ℂ) + numberedMatrix σ X := by
            rw [numberedMatrix_add, hzero]
    _ = numberedMatrix σ X := zero_matrix_add_matrix _

private theorem rowMul_rowMul_minus {M : ℕ} (p : TensorPow M × TensorPow M)
    (G H : Matrix (Fin 2) (Fin 2) ℂ) :
    rowMul (rowMul p G) H = rowMul p (G * H) := by
  let rowPr : TensorPow M × TensorPow M → Fin 2 → TensorPow M := fun q => ![q.1, q.2]
  have rowPr_rowMul : ∀ (q : TensorPow M × TensorPow M)
      (G' : Matrix (Fin 2) (Fin 2) ℂ) (l : Fin 2),
      rowPr (rowMul q G') l = ∑ i, G' i l • rowPr q i := by
    intro q G' l
    fin_cases l <;> simp [rowPr, rowMul, Fin.sum_univ_two]
  have hcol : ∀ l : Fin 2,
      rowPr (rowMul (rowMul p G) H) l = rowPr (rowMul p (G * H)) l := fun l =>
    calc
      rowPr (rowMul (rowMul p G) H) l
          = ∑ k, H k l • rowPr (rowMul p G) k := rowPr_rowMul _ _ _
      _ = ∑ k, H k l • ∑ i, G i k • rowPr p i := by simp_rw [rowPr_rowMul]
      _ = ∑ k, ∑ i, H k l • (G i k • rowPr p i) := by
            apply Finset.sum_congr rfl
            intro k _
            exact (finite_sum_smul_tensorPow (H k l) 1
              (fun i : Fin 2 => G i k • rowPr p i)).symm
      _ = ∑ k, ∑ i, (H k l * G i k) • rowPr p i := by
            simp_rw [scalar_multiple_is_associative_tensorPow]
      _ = ∑ i, ∑ k, (H k l * G i k) • rowPr p i :=
            finite_double_sum_of_matrices_interchange _
      _ = ∑ i, (∑ k, H k l * G i k) • rowPr p i := by
            apply Finset.sum_congr rfl
            intro i _
            exact finite_sum_smul_one_tensorPow 1
              (fun k : Fin 2 => H k l * G i k) (rowPr p i)
      _ = ∑ i, (∑ k, G i k * H k l) • rowPr p i := by
            refine Finset.sum_congr rfl fun i _ => ?_
            congr 1
            exact Finset.sum_congr rfl fun k _ => complex_numbers_form_a_field_mul_comm _ _
      _ = ∑ i, (G * H) i l • rowPr p i := by
            refine Finset.sum_congr rfl fun i _ => ?_
            rw [matrix_mul_apply_sum]
      _ = rowPr (rowMul p (G * H)) l := (rowPr_rowMul _ _ _).symm
  exact Prod.ext (by simpa [rowPr] using hcol 0) (by simpa [rowPr] using hcol 1)

/-- 本文の準備 4 の対角行列 `D̂_μ`。 -/
noncomputable def hatDmat (P : IsingParam) (M : ℕ) (μ : ℤ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![((Real.exp (hatEpsilon P M μ) : ℝ) : ℂ), 0;
     0, ((Real.exp (-hatEpsilon P M μ) : ℝ) : ℂ)]

/-- 本文の準備 4 の `P̂_μ⁻¹ P̂_μ = I₂`。 -/
theorem hatPmat_inv_mul_hatPmat (P : IsingParam) {M : ℕ} (hM : 2 ≤ M)
    {μ : ℤ} (hμ : IntegerMomentumIndex M μ) :
    (hatPmat P.const M hM μ)⁻¹ * hatPmat P.const M hM μ = 1 := by
  by_cases hzero : μ = (M : ℤ)
  · subst μ
    rw [hatPmat_zero_mode, zeroModeSignedP_inv M hM]
    exact (diagonalization_A_zero_mode_signed P M hM).2.1
  · have hnonzero : IntegerMomentumNonzeroIndex M μ := by
      constructor
      · exact hμ.1
      · have hle := hμ.2
        omega
    rw [hatPmat_of_nonzero P.const M hM hnonzero]
    have hgamma := gamma2_thetaInteger_ne_zero P M hM μ hnonzero
    have hM_int : (2 : ℤ) ≤ (M : ℤ) := by exact_mod_cast hM
    have hdiag := diagonalization_P_D_general_theta_in_existing_coordinates P hM_int
      (thetaInteger M μ) hgamma
    have hdet : (aGeneralPmat P.const (M : ℤ) (thetaInteger M μ)).det ≠ 0 := by
      exact hdiag.2.1
    let B := aGeneralPmat P.const (M : ℤ) (thetaInteger M μ)
    change B⁻¹ * B = 1
    calc B⁻¹ * B
        = (B.det⁻¹ • adjTwo B) * B := by rw [inv_eq_detInv_smul_adjTwo B hdet]
      _ = 1 := (two_sided_inverse_of_two_by_two B hdet).2

/-- 本文の準備 4 の `A(θ_μ) = (P̂_μ D̂_μ) P̂_μ⁻¹`。 -/
theorem AMat_eq_hatPmat_hatDmat_mul_inv (P : IsingParam) {M : ℕ} (hM : 2 ≤ M)
    {μ : ℤ} (hμ : IntegerMomentumIndex M μ) :
    AMat P.const (thetaInteger M μ) =
      (hatPmat P.const M hM μ * hatDmat P M μ) * (hatPmat P.const M hM μ)⁻¹ := by
  by_cases hzero : μ = (M : ℤ)
  · subst μ
    rw [hatDmat, hatEpsilon_zero_mode]
    have hD : zeroModeSignedD P M hM =
        !![((Real.exp (zeroModeEnergy P) : ℝ) : ℂ), 0;
           0, ((Real.exp (-zeroModeEnergy P) : ℝ) : ℂ)] := rfl
    rw [← hD]
    exact hatPmat_diagonalizes_zero_mode P hM
  · have hnonzero : IntegerMomentumNonzeroIndex M μ := by
      constructor
      · exact hμ.1
      · have hle := hμ.2
        omega
    rw [hatPmat_of_nonzero P.const M hM hnonzero]
    have hgamma := gamma2_thetaInteger_ne_zero P M hM μ hnonzero
    have hdiag := diagonalization_of_A_integer_momentum P M hM μ hμ
    simpa only [integerDiagonalP, hgamma, if_false, hatDmat,
      hatEpsilon_of_nonzero P hnonzero]
      using hdiag.2.2

/-- 本文の準備 4 の対角化から、最初の置換と逆元の消去を述べる。 -/
theorem AMat_hatPmat_eq_hatPmat_hatDmat (P : IsingParam) {M : ℕ} (hM : 2 ≤ M)
    {μ : ℤ} (hμ : IntegerMomentumIndex M μ) :
    (AMat P.const (thetaInteger M μ) * hatPmat P.const M hM μ =
      ((hatPmat P.const M hM μ * hatDmat P M μ) * (hatPmat P.const M hM μ)⁻¹) *
        hatPmat P.const M hM μ) ∧
    AMat P.const (thetaInteger M μ) * hatPmat P.const M hM μ =
      hatPmat P.const M hM μ * hatDmat P M μ := by
  let Q := hatPmat P.const M hM μ
  let D := hatDmat P M μ
  have hfactor : AMat P.const (thetaInteger M μ) * Q = ((Q * D) * Q⁻¹) * Q := by
    rw [AMat_eq_hatPmat_hatDmat_mul_inv P hM hμ]
  constructor
  · exact hfactor
  calc
    AMat P.const (thetaInteger M μ) * Q = ((Q * D) * Q⁻¹) * Q := hfactor
    _ = (Q * D) * (Q⁻¹ * Q) := mat_mult_associative _ _ _
    _ = (Q * D) * 1 := by rw [hatPmat_inv_mul_hatPmat P hM hμ]
    _ = Q * D := mul_identity_matrix _

/-- 本文 `commutation_V_minus_hat_psi` の二式。`T_{(V^{(-)})}` は `TVMinus`。 -/
theorem TVMinus_hatPsi_pair (P : IsingParam) {M : ℕ} (hM : 2 ≤ M)
    {μ : ℤ} (hμ : IntegerMomentumIndex M μ) :
    TVMinus M P.K2_pos P.K1 (hatPsiDag P.const M hM μ) =
        ((Real.exp (hatEpsilon P M μ) : ℝ) : ℂ) • hatPsiDag P.const M hM μ ∧
    TVMinus M P.K2_pos P.K1 (hatPsi P.const M hM μ) =
        ((Real.exp (-hatEpsilon P M μ) : ℝ) : ℂ) • hatPsi P.const M hM μ := by
  let T := TVMinus M P.K2_pos P.K1
  let p := (integerHatZ M μ, integerHatY M μ)
  let Q := hatPmat P.const M hM μ
  let D := hatDmat P M μ
  have hrow : (hatPsiDag P.const M hM μ, hatPsi P.const M hM μ) = rowMul p Q := rfl
  have hT : ActsBy T p.1 p.2 (AMat P.const (thetaInteger M μ)) :=
    TVMinus_integerHatZ_integerHatY M hM P μ
  have hlin : PreservesLinComb T := by
    change PreservesLinComb (TVMinus M P.K2_pos P.K1)
    rw [TVMinus_eq_TConj P.K2_pos P.K1]
    exact TConj_preservesLinComb _
  have hpair : rowApply T (hatPsiDag P.const M hM μ, hatPsi P.const M hM μ) =
      rowMul (hatPsiDag P.const M hM μ, hatPsi P.const M hM μ) D := by
    calc
      rowApply T (hatPsiDag P.const M hM μ, hatPsi P.const M hM μ)
          = rowApply T (rowMul p Q) := by rw [hrow]
      _ = rowMul (rowApply T p) Q := rowApply_rowMul T hlin p Q
      _ = rowMul (rowMul p (AMat P.const (thetaInteger M μ))) Q := by
        rw [(actsBy_iff_rowApply_eq_rowMul).1 hT]
      _ = rowMul p (AMat P.const (thetaInteger M μ) * Q) := rowMul_rowMul_minus p _ _
      _ = rowMul p (((Q * D) * Q⁻¹) * Q) := by
        rw [(AMat_hatPmat_eq_hatPmat_hatDmat P hM hμ).1]
      _ = rowMul p ((Q * D) * (Q⁻¹ * Q)) := by rw [mat_mult_associative]
      _ = rowMul p ((Q * D) * 1) := by rw [hatPmat_inv_mul_hatPmat P hM hμ]
      _ = rowMul p (Q * D) := by rw [mul_identity_matrix]
      _ = rowMul (rowMul p Q) D := (rowMul_rowMul_minus p Q D).symm
      _ = rowMul (hatPsiDag P.const M hM μ, hatPsi P.const M hM μ) D := by rw [hrow]
  have hresult : rowMul (hatPsiDag P.const M hM μ, hatPsi P.const M hM μ) D =
      (((Real.exp (hatEpsilon P M μ) : ℝ) : ℂ) • hatPsiDag P.const M hM μ,
       ((Real.exp (-hatEpsilon P M μ) : ℝ) : ℂ) • hatPsi P.const M hM μ) := by
    apply Prod.ext
    · calc
        (rowMul (hatPsiDag P.const M hM μ, hatPsi P.const M hM μ) D).1
            = ((Real.exp (hatEpsilon P M μ) : ℝ) : ℂ) • hatPsiDag P.const M hM μ +
                (0 : ℂ) • hatPsi P.const M hM μ := rfl
        _ = ((Real.exp (hatEpsilon P M μ) : ℝ) : ℂ) • hatPsiDag P.const M hM μ +
              (0 : TensorPow M) := by rw [zero_smul_tensorPow]
        _ = ((Real.exp (hatEpsilon P M μ) : ℝ) : ℂ) • hatPsiDag P.const M hM μ :=
              matrix_add_zero_matrix_tensorPow _
    · calc
        (rowMul (hatPsiDag P.const M hM μ, hatPsi P.const M hM μ) D).2
            = (0 : ℂ) • hatPsiDag P.const M hM μ +
                ((Real.exp (-hatEpsilon P M μ) : ℝ) : ℂ) • hatPsi P.const M hM μ := rfl
        _ = (0 : TensorPow M) +
              ((Real.exp (-hatEpsilon P M μ) : ℝ) : ℂ) • hatPsi P.const M hM μ := by
                rw [zero_smul_tensorPow]
        _ = ((Real.exp (-hatEpsilon P M μ) : ℝ) : ℂ) • hatPsi P.const M hM μ :=
              zero_matrix_add_tensorPow _
  constructor
  · exact congrArg Prod.fst (hpair.trans hresult)
  · exact congrArg Prod.snd (hpair.trans hresult)

end Ising2D
