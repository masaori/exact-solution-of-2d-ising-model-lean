/- 本文 `constant_c_value_odd_sector` の準備と Step 1 の具体的なトレースの鎖。 -/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimVMinusPositiveDefinite
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimVMinusExplicitInverse
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimSignFlipConjugationMinus
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimConstantCEvenSector
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D
open Matrix

/-- 本文 `def_S1_minus` の `S₁^{(-)} := i(K₁)_C H₁^{(-)}`。 -/
noncomputable def S1minusMat (M : ℕ) (K1 : ℝ) : TensorPow M :=
  (Complex.I * (K1 : ℂ)) • H1minus M

/-- `H := (1/2)_C S₁^{(-)}` と本文の半指数の指数は一致する。 -/
theorem half_S1minus_eq (M : ℕ) (K1 : ℝ) :
    (((Complex.I / 2) * (K1 : ℂ)) • H1minus M) =
      (1 / 2 : ℂ) • S1minusMat M K1 := by
  unfold S1minusMat
  rw [scalar_multiple_is_associative_tensorPow]
  congr 1
  rw [complex_div_two_by_components, ← real_inclusion_half_by_components]
  complex_by_components

theorem V1minusHalf_as_half_S1minus (M : ℕ) (K1 : ℝ) :
    V1minusHalf M K1 = matExp ((1 / 2 : ℂ) • S1minusMat M K1) :=
  congrArg matExp (half_S1minus_eq M K1)

noncomputable def tauMinus (M : ℕ) (K1 K2 : ℝ) : ℂ :=
  (matExp (S1minusMat M K1) * matExp (S2Mat M ((Kstar K2 : ℝ) : ℂ))).trace

noncomputable def tauMinusPrime (M : ℕ) (K1 K2 : ℝ) : ℂ :=
  (matExp (-(S1minusMat M K1)) * matExp (-(S2Mat M ((Kstar K2 : ℝ) : ℂ)))).trace

/-- 本文 Step 1 の `tr(V^{(-)}) = a_C τ`。 -/
theorem trace_VMinus_eq_tauMinus (M : ℕ) (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    (VMinusOfTransfer M K1 K2).trace =
      (((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ) * tauMinus M K1 K2 := by
  set a : ℂ := (((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)
  set E := matExp ((1 / 2 : ℂ) • S1minusMat M K1)
  set B := matExp (S2Mat M ((Kstar K2 : ℝ) : ℂ))
  calc (VMinusOfTransfer M K1 K2).trace
      = (a • ((E * B) * E)).trace := by
          rw [VMinus_eq_smul M K1 hK2, V1minusHalf_as_half_S1minus]
          rfl
    _ = a * ((E * B) * E).trace := trace_smul_tensorPow (card_conf_is_at_least_one M) _ _
    _ = a * (E * (E * B)).trace := by
          exact congrArg (fun z : ℂ => a * z)
            (tensorPow_trace_cyclic (card_conf_is_at_least_one M) (E * B) E)
    _ = a * ((E * E) * B).trace := by rw [mat_mult_associative_tensorPow E E B]
    _ = a * (matExp (S1minusMat M K1) * B).trace := by
          rw [show E = matExp ((1 / 2 : ℂ) • S1minusMat M K1) from rfl,
            matExp_half_mul_matExp_half]
    _ = a * tauMinus M K1 K2 := rfl

/-- 本文 Step 1 の `tr((V^{(-)})⁻¹) = (a⁻¹)_C τ′`。 -/
theorem trace_VMinusInv_eq_tauMinusPrime (M : ℕ) (K1 K2 : ℝ) :
    (VMinusExplicitInv M K1 K2).trace =
      (((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2))⁻¹ : ℝ) : ℂ)) * tauMinusPrime M K1 K2 := by
  set b : ℂ := ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2))⁻¹ : ℝ) : ℂ)
  set E := matExp (-((1 / 2 : ℂ) • S1minusMat M K1))
  set B := matExp (-(S2Mat M ((Kstar K2 : ℝ) : ℂ)))
  calc (VMinusExplicitInv M K1 K2).trace
      = (b • ((E * B) * E)).trace := by
          rw [VMinusExplicitInv_eq_smul]
          congr 1
          rw [half_S1minus_eq]
          rfl
    _ = b * ((E * B) * E).trace := trace_smul_tensorPow (card_conf_is_at_least_one M) _ _
    _ = b * (E * (E * B)).trace := by
          exact congrArg (fun z : ℂ => b * z)
            (tensorPow_trace_cyclic (card_conf_is_at_least_one M) (E * B) E)
    _ = b * ((E * E) * B).trace := by rw [mat_mult_associative_tensorPow E E B]
    _ = b * (matExp (-(S1minusMat M K1)) * B).trace := by
          rw [show E = matExp (-((1 / 2 : ℂ) • S1minusMat M K1)) from rfl,
            matExp_neg_half_mul_matExp_neg_half]
    _ = b * tauMinusPrime M K1 K2 := rfl

/-- 本文の符号反転共役を `S₁^{(-)}` へ適用する。 -/
theorem Uflip_conj_S1minus (M : ℕ) (hM : 2 ≤ M) (K1 : ℝ) :
    Uflip M * S1minusMat M K1 * UflipInv M = -(S1minusMat M K1) := by
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
  exact (sign_flip_conjugation_minus r K1).2

/-- 本文 Step 2 の `τ′ = τ` の鎖。 -/
theorem tauMinusPrime_eq_tauMinus (M : ℕ) (hM : 2 ≤ M) (K1 K2 : ℝ) :
    tauMinusPrime M K1 K2 = tauMinus M K1 K2 := by
  set S1 := S1minusMat M K1
  set S2 := S2Mat M ((Kstar K2 : ℝ) : ℂ)
  have hU : Uflip M * UflipInv M = 1 ∧ UflipInv M * Uflip M = 1 := by
    obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
    exact (sign_flip_conjugation_minus r K1).1
  have hS1 : Uflip M * S1 * UflipInv M = -S1 := Uflip_conj_S1minus M hM K1
  have hS2 : Uflip M * S2 * UflipInv M = -S2 := Uflip_conj_S2 (by omega) _
  calc tauMinusPrime M K1 K2
      = (matExp (-S1) * matExp (-S2)).trace := rfl
    _ = (matExp (Uflip M * S1 * UflipInv M) *
        matExp (Uflip M * S2 * UflipInv M)).trace := by
          rw [hS1, hS2]
    _ = ((Uflip M * matExp S1 * UflipInv M) *
        (Uflip M * matExp S2 * UflipInv M)).trace := by
          rw [Uflip_conj_matExp _ _ hU.1 hU.2 S1,
            Uflip_conj_matExp _ _ hU.1 hU.2 S2]
    _ = (Uflip M * (matExp S1 * matExp S2) * UflipInv M).trace := by
          rw [Conjugation.conj_mul_tensorPow (Uflip M) (UflipInv M)
            hU.1 hU.2]
    _ = (Uflip M * ((matExp S1 * matExp S2) * UflipInv M)).trace := by
          rw [mat_mult_associative_tensorPow]
    _ = (matExp S1 * matExp S2).trace :=
          trace_similarity_invariant_tensorPow (card_conf_is_at_least_one M) _ _ _ hU.2
    _ = tauMinus M K1 K2 := rfl

end Ising2D
