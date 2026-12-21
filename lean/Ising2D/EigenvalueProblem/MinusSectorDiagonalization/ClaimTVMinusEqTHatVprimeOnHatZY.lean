/-
本文 `T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y` の具体版。
逆行列でフェルミオンの組から Fourier 成分を復元し、二つの共役作用を比べる。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimCommutationVMinusHatPsi
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimActionTHatVprime
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesWithSingleNonzeroTerm
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteDoubleSumOfMatricesInterchange
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultAssociative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- 本文の準備 2 の `P̂_μ P̂_μ⁻¹=I₂`。 -/
theorem hatPmat_mul_inv (P : IsingParam) (hM : 2 ≤ M) (i : HatIdx M) :
    hatPmat P.const M hM i.1 * (hatPmat P.const M hM i.1)⁻¹ = 1 := by
  by_cases hzero : i.1 = (M : ℤ)
  · rw [hzero, hatPmat_zero_mode _ _ hM, zeroModeSignedP_inv M hM]
    exact (diagonalization_A_zero_mode_signed P M hM).1
  · have hnonzero : IntegerMomentumNonzeroIndex M i.1 := by
      have hi := HatIdx.prop' i
      exact ⟨hi.1, by have := hi.2; omega⟩
    rw [hatPmat_of_nonzero P.const M hM hnonzero]
    have hgamma := gamma2_thetaInteger_ne_zero P M hM i.1 hnonzero
    have hdiag := diagonalization_P_D_general_theta_in_existing_coordinates P
      (show (2 : ℤ) ≤ (M : ℤ) by exact_mod_cast hM) (thetaInteger M i.1) hgamma
    let B := aGeneralPmat P.const (M : ℤ) (thetaInteger M i.1)
    have hdet : B.det ≠ 0 := hdiag.2.1
    let h := B.det⁻¹ • adjTwo B
    have hright : B * h = 1 := (two_sided_inverse_of_two_by_two B hdet).1
    have hinv : B⁻¹ = h := calc
      B⁻¹ = B⁻¹ * 1 := (mul_identity_matrix _).symm
        -- `identity_matrix_is_right_unit_of_mat_mult`
      _ = B⁻¹ * (B * h) := by rw [hright]
        -- `two_sided_inverse_of_two_by_two_with_nonzero_det` の右逆元
      _ = (B⁻¹ * B) * h := (mat_mult_associative _ _ _).symm
        -- `mat_mult_associative`
      _ = 1 * h := by rw [Matrix.nonsing_inv_mul B (isUnit_iff_ne_zero.2 hdet)]
        -- `def_invertible_elements_of_R` の逆行列との接点
      _ = h := identity_matrix_mul _
        -- `identity_matrix_is_left_unit_of_mat_mult`
    change B * B⁻¹ = 1
    calc
      B * B⁻¹ = B * h := by rw [hinv]
      _ = 1 := hright

/-- 本文準備 2 の成分ごとの有限二重和の鎖。 -/
theorem hatZY_component_eq_inv_sum (P : IsingParam) (hM : 2 ≤ M)
    (j : HatIdx M) (l : Fin 2) :
    let X : Fin 2 → TensorPow M := ![integerHatZ M j.1, integerHatY M j.1]
    let Ψ : Fin 2 → TensorPow M := ![hatPsiDag P.const M hM j.1, hatPsi P.const M hM j.1]
    let Q := hatPmat P.const M hM j.1
    let q := Q⁻¹
    X l = ∑ k : Fin 2, q k l • Ψ k := by
  intro X Ψ Q q
  have hΨ (k : Fin 2) : Ψ k = ∑ i : Fin 2, Q i k • X i := by
    fin_cases k
    · calc
        Ψ 0 = (rowMul (integerHatZ M j.1, integerHatY M j.1) Q).1 := rfl
        _ = Q 0 0 • X 0 + Q 1 0 • X 1 := rfl
        _ = (∑ i ∈ ({0} : Finset (Fin 2)), Q i 0 • X i) + Q 1 0 • X 1 := by simp
        _ = ∑ i : Fin 2, Q i 0 • X i := by simp [Fin.sum_univ_two]
    · calc
        Ψ 1 = (rowMul (integerHatZ M j.1, integerHatY M j.1) Q).2 := rfl
        _ = Q 0 1 • X 0 + Q 1 1 • X 1 := rfl
        _ = (∑ i ∈ ({0} : Finset (Fin 2)), Q i 1 • X i) + Q 1 1 • X 1 := by simp
        _ = ∑ i : Fin 2, Q i 1 • X i := by simp [Fin.sum_univ_two]
  calc
    X l = (1 : ℂ) • X l := (one_smul_tensorPow (X l)).symm
    _ = (1 : Matrix (Fin 2) (Fin 2) ℂ) l l • X l := by rw [Matrix.one_apply_eq]
    _ = ∑ i : Fin 2, (1 : Matrix (Fin 2) (Fin 2) ℂ) i l • X i := by
      symm
      exact finite_sum_of_matrices_with_single_nonzero_term
        (fun i : Fin 2 => (1 : Matrix (Fin 2) (Fin 2) ℂ) i l • X i) l
        (by
          intro i hi
          rw [Matrix.one_apply_ne hi, zero_smul_tensorPow])
    _ = ∑ i : Fin 2, (Q * q) i l • X i := by
      rw [show Q * q = 1 from hatPmat_mul_inv P hM j]
    _ = ∑ i : Fin 2, (∑ k : Fin 2, Q i k * q k l) • X i := by
      simp only [matrix_mul_apply_sum]
    _ = ∑ i : Fin 2, (∑ k : Fin 2, q k l * Q i k) • X i := by
      apply Finset.sum_congr rfl
      intro i _
      congr 1
      apply Finset.sum_congr rfl
      intro k _
      rw [complex_numbers_form_a_field_mul_comm]
    _ = ∑ i : Fin 2, ∑ k : Fin 2, (q k l * Q i k) • X i := by
      apply Finset.sum_congr rfl
      intro i _
      exact (finite_sum_smul_one_tensorPow 1 (fun k => q k l * Q i k) (X i)).symm
    _ = ∑ i : Fin 2, ∑ k : Fin 2, q k l • (Q i k • X i) := by
      apply Finset.sum_congr rfl
      intro i _
      apply Finset.sum_congr rfl
      intro k _
      exact (scalar_multiple_is_associative_tensorPow _ _ _).symm
    _ = ∑ k : Fin 2, ∑ i : Fin 2, q k l • (Q i k • X i) :=
      finite_double_sum_of_matrices_interchange (fun i k => q k l • (Q i k • X i))
    _ = ∑ k : Fin 2, q k l • (∑ i : Fin 2, Q i k • X i) := by
      apply Finset.sum_congr rfl
      intro k _
      exact finite_sum_smul_tensorPow (q k l) 1 (fun i => Q i k • X i)
    _ = ∑ k : Fin 2, q k l • Ψ k := by
      apply Finset.sum_congr rfl
      intro k _
      rw [hΨ k]

/-- 本文の準備 2 の第一成分。 -/
theorem hatZ_eq_inv_col (P : IsingParam) (hM : 2 ≤ M) (i : HatIdx M) :
    integerHatZ M i.1 =
      (hatPmat P.const M hM i.1)⁻¹ 0 0 • hatPsiDag P.const M hM i.1 +
      (hatPmat P.const M hM i.1)⁻¹ 1 0 • hatPsi P.const M hM i.1 := by
  simpa [Fin.sum_univ_two] using hatZY_component_eq_inv_sum P hM i 0

/-- 本文の準備 2 の第二成分。 -/
theorem hatY_eq_inv_col (P : IsingParam) (hM : 2 ≤ M) (i : HatIdx M) :
    integerHatY M i.1 =
      (hatPmat P.const M hM i.1)⁻¹ 0 1 • hatPsiDag P.const M hM i.1 +
      (hatPmat P.const M hM i.1)⁻¹ 1 1 • hatPsi P.const M hM i.1 := by
  simpa [Fin.sum_univ_two] using hatZY_component_eq_inv_sum P hM i 1

namespace HatFermiSetup

variable (F : HatFermiSetup M)

/-- 本文 `T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y` の二式。 -/
theorem TVMinus_eq_TVprime_on_hatZY (i : HatIdx M) :
    TVMinus M F.P.K2_pos F.P.K1 (integerHatZ M i.1) =
      TConj F.VprimeUnits (integerHatZ M i.1) ∧
    TVMinus M F.P.K2_pos F.P.K1 (integerHatY M i.1) =
      TConj F.VprimeUnits (integerHatY M i.1) := by
  let q := (hatPmat F.P.const M F.hM i.1)⁻¹
  let a := hatPsiDag F.P.const M F.hM i.1
  let b := hatPsi F.P.const M F.hM i.1
  let T := TVMinus M F.P.K2_pos F.P.K1
  let U := TConj F.VprimeUnits
  have hTlin : PreservesLinComb T := by
    change PreservesLinComb (TVMinus M F.P.K2_pos F.P.K1)
    rw [TVMinus_eq_TConj F.P.K2_pos F.P.K1]
    exact TConj_preservesLinComb _
  have hUlin : PreservesLinComb U := TConj_preservesLinComb _
  have hT := TVMinus_hatPsi_pair F.P F.hM (HatIdx.prop' i)
  have hU := F.TVprime_psi_pair i
  have hdag : T a = U a := by
    calc
      T a = ((Real.exp (hatEpsilon F.P M i.1) : ℝ) : ℂ) • a := hT.1
      _ = U a := hU.1.symm
  have hpsi : T b = U b := by
    calc
      T b = ((Real.exp (-hatEpsilon F.P M i.1) : ℝ) : ℂ) • b := hT.2
      _ = U b := hU.2.symm
  constructor
  · calc
      T (integerHatZ M i.1) = T (q 0 0 • a + q 1 0 • b) := by
        rw [← hatZ_eq_inv_col F.P F.hM i]
      _ = q 0 0 • T a + q 1 0 • T b := by rw [hTlin]
      _ = q 0 0 • U a + q 1 0 • U b := by rw [hdag, hpsi]
      _ = U (q 0 0 • a + q 1 0 • b) := by rw [hUlin]
      _ = U (integerHatZ M i.1) := by rw [← hatZ_eq_inv_col F.P F.hM i]
  · calc
      T (integerHatY M i.1) = T (q 0 1 • a + q 1 1 • b) := by
        rw [← hatY_eq_inv_col F.P F.hM i]
      _ = q 0 1 • T a + q 1 1 • T b := by rw [hTlin]
      _ = q 0 1 • U a + q 1 1 • U b := by rw [hdag, hpsi]
      _ = U (q 0 1 • a + q 1 1 • b) := by rw [hUlin]
      _ = U (integerHatY M i.1) := by rw [← hatY_eq_inv_col F.P F.hM i]

end HatFermiSetup
end Ising2D
