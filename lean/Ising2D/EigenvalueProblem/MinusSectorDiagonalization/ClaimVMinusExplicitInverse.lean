/-
本文 `V_minus_is_invertible` の具体版。
正本: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimVMinusPositiveDefinite
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative

namespace Ising2D

variable {M : ℕ} {K2 : ℝ}

/-- 本文の `R^{(-)}`。半指数、`V₂`、半指数の順に逆を掛ける。 -/
noncomputable def VMinusExplicitInv (M : ℕ) (K1 K2 : ℝ) : TensorPow M :=
  let X : TensorPow M := ((Complex.I / 2) * (K1 : ℂ)) • H1minus M
  let Y : TensorPow M := (Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M
  let a : ℝ := (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2)
  (matExp (-X) * (((a⁻¹ : ℝ) : ℂ) • matExp (-Y))) * matExp (-X)

/-- 本文の係数を積の外に置いた `R^{(-)}` の表示。 -/
theorem VMinusExplicitInv_eq_smul (M : ℕ) (K1 K2 : ℝ) :
    VMinusExplicitInv M K1 K2 =
      (((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2))⁻¹ : ℝ) : ℂ) •
        ((matExp (-(((Complex.I / 2) * (K1 : ℂ)) • H1minus M)) *
          matExp (-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M))) *
          matExp (-(((Complex.I / 2) * (K1 : ℂ)) • H1minus M)))) := by
  let X : TensorPow M := ((Complex.I / 2) * (K1 : ℂ)) • H1minus M
  let Y : TensorPow M := (Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M
  let a : ℝ := (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2)
  change (matExp (-X) * (((a⁻¹ : ℝ) : ℂ) • matExp (-Y))) * matExp (-X) =
    ((a⁻¹ : ℝ) : ℂ) • ((matExp (-X) * matExp (-Y)) * matExp (-X))
  calc
    (matExp (-X) * (((a⁻¹ : ℝ) : ℂ) • matExp (-Y))) * matExp (-X)
        = (((a⁻¹ : ℝ) : ℂ) • (matExp (-X) * matExp (-Y))) * matExp (-X) := by
            rw [mul_smul_matrix_tensorPow]
    _ = ((a⁻¹ : ℝ) : ℂ) • ((matExp (-X) * matExp (-Y)) * matExp (-X)) := by
      rw [smul_mul_matrix_tensorPow]

private theorem half_right (M : ℕ) (K1 : ℝ) :
    V1minusHalf M K1 * matExp (-(((Complex.I / 2) * (K1 : ℂ)) • H1minus M)) = 1 := by
  let X : TensorPow M := ((Complex.I / 2) * (K1 : ℂ)) • H1minus M
  change matExp X * matExp (-X) = 1
  calc
    matExp X * matExp (-X) = matExp (-(-X)) * matExp (-X) := by rw [neg_neg_tensorPow]
    _ = 1 := matExp_neg_mul_matExp_tensorPow (-X)

private theorem half_left (M : ℕ) (K1 : ℝ) :
    matExp (-(((Complex.I / 2) * (K1 : ℂ)) • H1minus M)) * V1minusHalf M K1 = 1 := by
  let X : TensorPow M := ((Complex.I / 2) * (K1 : ℂ)) • H1minus M
  change matExp (-X) * matExp X = 1
  exact matExp_neg_mul_matExp_tensorPow X

theorem VMinus_mul_explicitInv (K1 : ℝ) (hK2 : 0 < K2) :
    VMinusOfTransfer M K1 K2 * VMinusExplicitInv M K1 K2 = 1 := by
  let a : ℝ := (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2)
  let B : TensorPow M := V1minusHalf M K1
  let C : TensorPow M := matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M)
  let B' : TensorPow M := matExp (-(((Complex.I / 2) * (K1 : ℂ)) • H1minus M))
  let C' : TensorPow M := matExp (-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M))
  have hBB' : B * B' = 1 := half_right M K1
  have hCC' : C * C' = 1 := by
    change matExp _ * matExp (-_) = 1
    calc matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M) * C'
        = matExp (-(-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M))) * C' := by
            rw [neg_neg_tensorPow]
      _ = 1 := matExp_neg_mul_matExp_tensorPow _
  have hprod : ((B * C) * B) * ((B' * C') * B') = 1 := by
    calc
    ((B * C) * B) * ((B' * C') * B') = (((B * C) * B) * (B' * C')) * B' := by
      simp only [mat_mult_associative_tensorPow]
    _ = ((B * C) * (B * (B' * C'))) * B' := by simp only [mat_mult_associative_tensorPow]
    _ = ((B * C) * ((B * B') * C')) * B' := by simp only [mat_mult_associative_tensorPow]
    _ = ((B * C) * (1 * C')) * B' := by rw [hBB']
    _ = ((B * C) * C') * B' := by rw [identity_matrix_mul_tensorPow]
    _ = (B * (C * C')) * B' := by simp only [mat_mult_associative_tensorPow]
    _ = (B * 1) * B' := by rw [hCC']
    _ = B * B' := by rw [mul_identity_matrix_tensorPow]
    _ = 1 := hBB'
  have ha : a ≠ 0 := ne_of_gt (V2_prefactor_pos hK2 M)
  calc
    VMinusOfTransfer M K1 K2 * VMinusExplicitInv M K1 K2
        = ((a : ℂ) • ((B * C) * B)) * (((a⁻¹ : ℝ) : ℂ) • ((B' * C') * B')) := by
            rw [VMinus_eq_smul M K1 hK2, VMinusExplicitInv_eq_smul]
    _ = ((a : ℂ) * ((a⁻¹ : ℝ) : ℂ)) •
          (((B * C) * B) * ((B' * C') * B')) := by
            rw [smul_mul_matrix_tensorPow, mul_smul_matrix_tensorPow,
              scalar_multiple_is_associative_tensorPow]
    _ = ((a * a⁻¹ : ℝ) : ℂ) • 1 := by rw [← real_inclusion_mul, hprod]
    _ = (1 : ℂ) • 1 := by rw [mul_inv_cancel₀ ha, Complex.ofReal_one]
    _ = 1 := one_smul_tensorPow _

theorem explicitInv_mul_VMinus (K1 : ℝ) (hK2 : 0 < K2) :
    VMinusExplicitInv M K1 K2 * VMinusOfTransfer M K1 K2 = 1 := by
  let a : ℝ := (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2)
  let B : TensorPow M := V1minusHalf M K1
  let C : TensorPow M := matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M)
  let B' : TensorPow M := matExp (-(((Complex.I / 2) * (K1 : ℂ)) • H1minus M))
  let C' : TensorPow M := matExp (-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M))
  have hB'B : B' * B = 1 := half_left M K1
  have hC'C : C' * C = 1 := matExp_neg_mul_matExp_tensorPow _
  have hprod : ((B' * C') * B') * ((B * C) * B) = 1 := by
    calc
    ((B' * C') * B') * ((B * C) * B) = (((B' * C') * B') * (B * C)) * B := by
      simp only [mat_mult_associative_tensorPow]
    _ = ((B' * C') * (B' * (B * C))) * B := by simp only [mat_mult_associative_tensorPow]
    _ = ((B' * C') * ((B' * B) * C)) * B := by simp only [mat_mult_associative_tensorPow]
    _ = ((B' * C') * (1 * C)) * B := by rw [hB'B]
    _ = ((B' * C') * C) * B := by rw [identity_matrix_mul_tensorPow]
    _ = (B' * (C' * C)) * B := by simp only [mat_mult_associative_tensorPow]
    _ = (B' * 1) * B := by rw [hC'C]
    _ = B' * B := by rw [mul_identity_matrix_tensorPow]
    _ = 1 := hB'B
  have ha : a ≠ 0 := ne_of_gt (V2_prefactor_pos hK2 M)
  calc
    VMinusExplicitInv M K1 K2 * VMinusOfTransfer M K1 K2
        = (((a⁻¹ : ℝ) : ℂ) • ((B' * C') * B')) * ((a : ℂ) • ((B * C) * B)) := by
            rw [VMinus_eq_smul M K1 hK2, VMinusExplicitInv_eq_smul]
    _ = (((a⁻¹ : ℝ) : ℂ) * (a : ℂ)) •
          (((B' * C') * B') * ((B * C) * B)) := by
            rw [smul_mul_matrix_tensorPow, mul_smul_matrix_tensorPow,
              scalar_multiple_is_associative_tensorPow]
    _ = ((a⁻¹ * a : ℝ) : ℂ) • 1 := by rw [← real_inclusion_mul, hprod]
    _ = (1 : ℂ) • 1 := by rw [inv_mul_cancel₀ ha, Complex.ofReal_one]
    _ = 1 := one_smul_tensorPow _

/-- 本文 `V_minus_is_invertible`: 明示した行列が左右の逆元である。 -/
theorem VMinus_isUnit_and_inv_eq (K1 : ℝ) (hK2 : 0 < K2) :
    ∃ u : (TensorPow M)ˣ, (u : TensorPow M) = VMinusOfTransfer M K1 K2 ∧
      ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) = VMinusExplicitInv M K1 K2 :=
  ⟨⟨VMinusOfTransfer M K1 K2, VMinusExplicitInv M K1 K2,
      VMinus_mul_explicitInv K1 hK2, explicitInv_mul_VMinus K1 hK2⟩, rfl, rfl⟩

end Ising2D
