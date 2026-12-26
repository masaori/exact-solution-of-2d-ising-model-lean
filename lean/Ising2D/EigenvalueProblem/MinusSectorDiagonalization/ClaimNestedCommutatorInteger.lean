/-
本文 `nesting_of_commutator_of_H_minus_and_hat_Z` の具体版。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimCommutatorOfHMinusAndHatZY
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimNestedCommutator
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

variable {M : ℕ}

/-- 本文の `def_power_of_complex_number` で定めた複素冪の再帰。 -/
private theorem complex_power_succ_integer (z : ℂ) (m : ℕ) :
    z ^ (m + 1) = z ^ m * z :=
  (complex_pow_zero_and_succ z).2 m

/-- 本文の冪の再帰を複素数の積の可換律で並べ替えた形。 -/
private theorem complex_power_succ_left_integer (z : ℂ) (m : ℕ) :
    z ^ (m + 1) = z * z ^ m := by
  rw [complex_power_succ_integer, complex_numbers_form_a_field_mul_comm]

/-! ## 本文 (h1.z): `C_n := [K_1H_1^{(±)}, …, [K_1H_1^{(±)}, hat(Z)_μ^{(±)}]…]` -/

/-- 本文 (h1.z) の帰納段階 1（`n = 2k` 偶数 → `n+1` 奇数）。 -/
theorem nesting_H1_hatZ_step_even_to_odd_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ)
    (k : ℕ)
    (ih : adPow (K1 • H1minus M) (2 * k) (integerHatZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • integerHatZ M μ) :
    adPow (K1 • H1minus M) (2 * k + 1) (integerHatZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ := by
  calc adPow (K1 • H1minus M) (2 * k + 1) (integerHatZ M μ)
      -- `n` 重の交換子の定義（`C_{n+1} = [K_1H_1^{(±)}, C_n]`）
      = ⁅K1 • H1minus M, adPow (K1 • H1minus M) (2 * k) (integerHatZ M μ)⁆ := by
        rw [adPow_succ, Ring.lie_def]
    -- 帰納法の仮定
    _ = ⁅K1 • H1minus M, ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • integerHatZ M μ⁆ := by rw [ih]
    -- 交換子の双線型性
    _ = (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) • ⁅H1minus M, integerHatZ M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (A)
    _ = (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) • ((2 * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ) := by
        rw [commutator_H1minus_integerHatZ M hM μ]
    -- `2K_1·(2K_1)^n = (2K_1)^{n+1}` とスカラーの積の可換性
    _ = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        calc
          _ = ((K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k)) * 2) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (2 * (K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k))) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) := by rw [complex_numbers_form_a_field_mul_comm (K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k))) 2]
          _ = (((2 * K1) * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k))) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (((((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k)) * (2 * K1)) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) := by rw [complex_numbers_form_a_field_mul_comm (2 * K1) (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k))]
          _ = ((((-1 : ℂ) ^ k) * ((2 * K1) ^ (2 * k) * (2 * K1))) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) := by rw [complex_power_succ_integer]
/-- 本文 (h1.z) の帰納段階 2（`n = 2k+1` 奇数 → `n+1` 偶数）。 -/
theorem nesting_H1_hatZ_step_odd_to_even_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ)
    (k : ℕ)
    (ih : adPow (K1 • H1minus M) (2 * k + 1) (integerHatZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ) :
    adPow (K1 • H1minus M) (2 * (k + 1)) (integerHatZ M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * (k + 1))) • integerHatZ M μ := by
  calc adPow (K1 • H1minus M) (2 * (k + 1)) (integerHatZ M μ)
      -- `n` 重の交換子の定義（`2(k+1) = (2k+1)+1`）
      = ⁅K1 • H1minus M, adPow (K1 • H1minus M) (2 * k + 1) (integerHatZ M μ)⁆ := by
        rw [show 2 * (k + 1) = 2 * k + 1 + 1 by ring, adPow_succ, Ring.lie_def]
    -- 帰納法の仮定
    _ = ⁅K1 • H1minus M, ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ⁆ := by
        rw [ih]
    -- 交換子の双線型性
    _ = (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))) • ⁅H1minus M, integerHatY M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (B)
    _ = (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))))
          • ((-2 * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ) := by
        rw [commutator_H1minus_integerHatY M hM μ]
    -- `2K_1·(2K_1)^n = (2K_1)^{n+1}` とスカラーの積の可換性
    _ = ((-1 : ℂ) * (-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1 + 1)
          * (Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) • integerHatZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        calc
          _ = (K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) * (((-1 : ℂ) * 2) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) := by rw [show (-2 : ℂ) = (-1 : ℂ) * 2 by complex_by_components]
          _ = ((K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) * ((-1 : ℂ) * 2)) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((((-1 : ℂ) * 2) * (K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))))) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by rw [complex_numbers_form_a_field_mul_comm (K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))) ((-1 : ℂ) * 2)]
          _ = (((-1 : ℂ) * (2 * (K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))))) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (((-1 : ℂ) * ((2 * K1) * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))))) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (((-1 : ℂ) * (((2 * K1) * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1))) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (((-1 : ℂ) * ((2 * K1) * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1)))) * (Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (((-1 : ℂ) * ((((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1)) * (2 * K1))) * (Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) := by rw [complex_numbers_form_a_field_mul_comm (2 * K1) (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1))]
          _ = (((-1 : ℂ) * (((-1 : ℂ) ^ k) * ((2 * K1) ^ (2 * k + 1) * (2 * K1)))) * (Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (((-1 : ℂ) * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1 + 1))) * (Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) := by rw [complex_power_succ_integer (2 * K1) (2 * k + 1)]
          _ = ((-1 : ℂ) * ((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1 + 1) * (Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
    -- 複素指数関数の積公式と `-iθ + iθ = 0`
    _ = ((-1 : ℂ) * (-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1 + 1)) • integerHatZ M μ := by
      calc
        _ = ((-1 : ℂ) * (-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1 + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ) + Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ := by rw [complex_scalar_exp_product]
        _ = ((-1 : ℂ) * (-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1 + 1) * Complex.exp (-(Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) + Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ := by rw [neg_I_mul_eq_neg_of_I_mul]
        _ = ((-1 : ℂ) * (-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1 + 1) * Complex.exp (0)) • integerHatZ M μ := by rw [neg_add_self_complex]
        _ = ((-1 : ℂ) * (-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1 + 1) * 1) • integerHatZ M μ := by rw [complex_scalar_exp_zero]
        _ = ((-1 : ℂ) * (-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1 + 1)) • integerHatZ M μ := by rw [complex_numbers_form_a_field_mul_one]
    -- `(-1)·(-1)^k = (-1)^{k+1}`。続く `(n-1)/2+1 = (n+1)/2` は `n = 2k+1` で両辺とも `k+1`、
    -- `(2K_1)^{n+1}` の指数 `n+1` は `2(k+1)`
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * (k + 1))) • integerHatZ M μ := by
        rw [← complex_power_succ_left_integer, show 2 * k + 1 + 1 = 2 * (k + 1) by ring]

/-- **本文 (h1.z) の偶数側**: `n = 2k` のとき `(-1)^k (2K_1)^{2k} hat(Z)_μ^{(±)}`。 -/
theorem nesting_H1_hatZ_even_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K1 • H1minus M) (2 * k) (integerHatZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • integerHatZ M μ := by
  induction k with
  | zero =>
    -- 基底段階
    calc adPow (K1 • H1minus M) (2 * 0) (integerHatZ M μ)
        -- `0` 重の交換子の規約
        = integerHatZ M μ := by rw [Nat.mul_zero, adPow_zero]
      -- `1` はスカラー倍の単位元
      _ = ((1 : ℂ) * 1) • integerHatZ M μ := by rw [complex_numbers_form_a_field_mul_one, one_smul_tensorPow]
      -- `α^0 = 1` を `α = -1` と `α = 2K_1` へ
      _ = ((-1 : ℂ) ^ 0 * (2 * K1) ^ (2 * 0)) • integerHatZ M μ := by
          rw [Nat.mul_zero, (complex_pow_zero_and_succ (-1 : ℂ)).1, (complex_pow_zero_and_succ (2 * K1)).1]
  | succ k ih =>
    exact nesting_H1_hatZ_step_odd_to_even_integer hM K1 μ k
      (nesting_H1_hatZ_step_even_to_odd_integer hM K1 μ k ih)

/-- **本文 (h1.z) の奇数側**: `n = 2k+1` のとき `(-1)^k (2K_1)^{2k+1} e^{-iθ} hat(Y)_μ`。 -/
theorem nesting_H1_hatZ_odd_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K1 • H1minus M) (2 * k + 1) (integerHatZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ :=
  nesting_H1_hatZ_step_even_to_odd_integer hM K1 μ k (nesting_H1_hatZ_even_integer hM K1 μ k)

/-! ## 本文 (h1.y): `D_n := [K_1H_1^{(±)}, …, [K_1H_1^{(±)}, hat(Y)_μ]…]` -/

/-- 本文 (h1.y) の帰納段階 1（`n = 2k` 偶数 → `n+1` 奇数）。 -/
theorem nesting_H1_hatY_step_even_to_odd_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ)
    (k : ℕ)
    (ih : adPow (K1 • H1minus M) (2 * k) (integerHatY M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • integerHatY M μ) :
    adPow (K1 • H1minus M) (2 * k + 1) (integerHatY M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ := by
  calc adPow (K1 • H1minus M) (2 * k + 1) (integerHatY M μ)
      -- `n` 重の交換子の定義（`D_{n+1} = [K_1H_1^{(±)}, D_n]`）
      = ⁅K1 • H1minus M, adPow (K1 • H1minus M) (2 * k) (integerHatY M μ)⁆ := by
        rw [adPow_succ, Ring.lie_def]
    -- 帰納法の仮定
    _ = ⁅K1 • H1minus M, ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • integerHatY M μ⁆ := by rw [ih]
    -- 交換子の双線型性
    _ = (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) • ⁅H1minus M, integerHatY M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (B)
    _ = (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) • ((-2 * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ) := by
        rw [commutator_H1minus_integerHatY M hM μ]
    -- `2K_1·(2K_1)^n = (2K_1)^{n+1}` とスカラーの積の可換性
    _ = ((-1 : ℂ) * (-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        calc
          _ = (K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k)) * ((-1 : ℂ) * 2 * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) := by rw [show (-2 : ℂ) = (-1 : ℂ) * 2 by complex_by_components]
          _ = (((K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k))) * ((-1 : ℂ) * 2)) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((((-1 : ℂ) * 2) * (K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k)))) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by rw [complex_numbers_form_a_field_mul_comm (K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k))) ((-1 : ℂ) * 2)]
          _ = (((-1 : ℂ) * (2 * (K1 * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k))))) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((-1 : ℂ) * ((2 * K1) * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k))) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((-1 : ℂ) * ((((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k)) * (2 * K1)) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by rw [complex_numbers_form_a_field_mul_comm (2 * K1) (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k))]
          _ = ((-1 : ℂ) * (((-1 : ℂ) ^ k) * ((2 * K1) ^ (2 * k) * (2 * K1))) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((-1 : ℂ) * (((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1)) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by rw [complex_power_succ_integer (2 * K1) (2 * k)]
          _ = ((-1 : ℂ) * ((-1 : ℂ) ^ k) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
    -- `(-1)·(-1)^k = (-1)^{k+1}`。続く `((n+1)+1)/2 = n/2+1` は `n = 2k` で両辺とも `k+1`
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ := by
        rw [← complex_power_succ_left_integer]

/-- 本文 (h1.y) の帰納段階 2（`n = 2k+1` 奇数 → `n+1` 偶数）。 -/
theorem nesting_H1_hatY_step_odd_to_even_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ)
    (k : ℕ)
    (ih : adPow (K1 • H1minus M) (2 * k + 1) (integerHatY M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ) :
    adPow (K1 • H1minus M) (2 * (k + 1)) (integerHatY M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * (k + 1))) • integerHatY M μ := by
  calc adPow (K1 • H1minus M) (2 * (k + 1)) (integerHatY M μ)
      -- `n` 重の交換子の定義（`2(k+1) = (2k+1)+1`）
      = ⁅K1 • H1minus M, adPow (K1 • H1minus M) (2 * k + 1) (integerHatY M μ)⁆ := by
        rw [show 2 * (k + 1) = 2 * k + 1 + 1 by ring, adPow_succ, Ring.lie_def]
    -- 帰納法の仮定
    _ = ⁅K1 • H1minus M,
          ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ⁆ := by
        rw [ih]
    -- 交換子の双線型性
    _ = (K1 * ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))))
          • ⁅H1minus M, integerHatZ M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (A)
    _ = (K1 * ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))))
          • ((2 * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ) := by
        rw [commutator_H1minus_integerHatZ M hM μ]
    -- `2K_1·(2K_1)^n = (2K_1)^{n+1}` とスカラーの積の可換性
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1 + 1)
          * (Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))) • integerHatY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        calc
          _ = ((K1 * (((-1 : ℂ) ^ (k + 1)) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) * 2) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (2 * (K1 * (((-1 : ℂ) ^ (k + 1)) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) := by rw [complex_numbers_form_a_field_mul_comm (K1 * (((-1 : ℂ) ^ (k + 1)) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) 2]
          _ = ((2 * K1) * (((-1 : ℂ) ^ (k + 1)) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (((2 * K1) * (((-1 : ℂ) ^ (k + 1)) * (2 * K1) ^ (2 * k + 1))) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (((2 * K1) * (((-1 : ℂ) ^ (k + 1)) * (2 * K1) ^ (2 * k + 1))) * (Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (((((-1 : ℂ) ^ (k + 1)) * (2 * K1) ^ (2 * k + 1)) * (2 * K1)) * (Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))) := by rw [complex_numbers_form_a_field_mul_comm (2 * K1) (((-1 : ℂ) ^ (k + 1)) * (2 * K1) ^ (2 * k + 1))]
          _ = ((((-1 : ℂ) ^ (k + 1)) * ((2 * K1) ^ (2 * k + 1) * (2 * K1))) * (Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((((-1 : ℂ) ^ (k + 1)) * (2 * K1) ^ (2 * k + 1 + 1)) * (Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))) := by rw [complex_power_succ_integer (2 * K1) (2 * k + 1)]
    -- `exp(iθ)exp(-iθ) = exp(0) = 1`（複素指数関数の積公式、`iθ + (-iθ) = 0`、`exp(0) = 1`）。
    -- `(2K_1)^{n+1}` の指数 `n+1` は `n = 2k+1` で `2(k+1)`
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1 + 1)) • integerHatY M μ := by
      calc
        _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1 + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ) + (-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ := by rw [complex_scalar_exp_product]
        _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1 + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ) + -(Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) • integerHatY M μ := by rw [neg_I_mul_eq_neg_of_I_mul]
        _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1 + 1) * Complex.exp (-(Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) + Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ := by rw [complex_numbers_form_a_field_add_comm (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) (-(Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))]
        _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1 + 1) * Complex.exp (0)) • integerHatY M μ := by rw [neg_add_self_complex]
        _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1 + 1) * 1) • integerHatY M μ := by rw [complex_scalar_exp_zero]
        _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1 + 1)) • integerHatY M μ := by rw [complex_numbers_form_a_field_mul_one]
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * (k + 1))) • integerHatY M μ := by
      rw [show 2 * k + 1 + 1 = 2 * (k + 1) by omega]

/-- **本文 (h1.y) の偶数側**: `n = 2k` のとき `(-1)^k (2K_1)^{2k} hat(Y)_μ`。 -/
theorem nesting_H1_hatY_even_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K1 • H1minus M) (2 * k) (integerHatY M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • integerHatY M μ := by
  induction k with
  | zero =>
    -- 基底段階
    calc adPow (K1 • H1minus M) (2 * 0) (integerHatY M μ)
        -- `0` 重の交換子の規約
        = integerHatY M μ := by rw [Nat.mul_zero, adPow_zero]
      -- `1` はスカラー倍の単位元
      _ = ((1 : ℂ) * 1) • integerHatY M μ := by rw [complex_numbers_form_a_field_mul_one, one_smul_tensorPow]
      -- `α^0 = 1` を `α = -1` と `α = 2K_1` へ
      _ = ((-1 : ℂ) ^ 0 * (2 * K1) ^ (2 * 0)) • integerHatY M μ := by
          rw [Nat.mul_zero, (complex_pow_zero_and_succ (-1 : ℂ)).1, (complex_pow_zero_and_succ (2 * K1)).1]
  | succ k ih =>
    exact nesting_H1_hatY_step_odd_to_even_integer hM K1 μ k
      (nesting_H1_hatY_step_even_to_odd_integer hM K1 μ k ih)

/-- **本文 (h1.y) の奇数側**: `n = 2k+1` のとき `(-1)^{k+1} (2K_1)^{2k+1} e^{iθ} hat(Z)_μ^{(±)}`。 -/
theorem nesting_H1_hatY_odd_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K1 • H1minus M) (2 * k + 1) (integerHatY M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ :=
  nesting_H1_hatY_step_even_to_odd_integer hM K1 μ k (nesting_H1_hatY_even_integer hM K1 μ k)

/-! ## 本文 (h2.z−): `E_n := [K_2^*H_2, …, [K_2^*H_2, hat(Z)_μ^{(-)}]…]` -/

/-- 本文 (h2.z−) の帰納段階 1（`n = 2k` 偶数 → `n+1` 奇数）。 -/
theorem nesting_H2_hatZMinus_step_even_to_odd_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ)
    (ih : adPow (K2star • H2 M) (2 * k) (integerHatZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • integerHatZ M μ) :
    adPow (K2star • H2 M) (2 * k + 1) (integerHatZ M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ := by
  calc adPow (K2star • H2 M) (2 * k + 1) (integerHatZ M μ)
      -- `n` 重の交換子の定義（`E_{n+1} = [K_2^*H_2, E_n]`）
      = ⁅K2star • H2 M, adPow (K2star • H2 M) (2 * k) (integerHatZ M μ)⁆ := by
        rw [adPow_succ, Ring.lie_def]
    -- 帰納法の仮定
    _ = ⁅K2star • H2 M, ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • integerHatZ M μ⁆ := by rw [ih]
    -- 交換子の双線型性
    _ = (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • ⁅H2 M, integerHatZ M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (C)
    _ = (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • ((-2 : ℂ) • integerHatY M μ) := by
        rw [commutator_H2_integerHatZ hM μ]
    -- `2K_2^*·(2K_2^*)^n = (2K_2^*)^{n+1}` とスカラーの積の可換性
    _ = ((-1 : ℂ) * (-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        calc
          _ = (K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k)) * ((-1 : ℂ) * 2)) := by rw [show (-2 : ℂ) = (-1 : ℂ) * 2 by complex_by_components]
          _ = (((K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k))) * ((-1 : ℂ) * 2))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((((-1 : ℂ) * 2) * (K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k))))) := by rw [complex_numbers_form_a_field_mul_comm (K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k))) ((-1 : ℂ) * 2)]
          _ = (((-1 : ℂ) * (2 * (K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k)))))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((-1 : ℂ) * ((2 * K2star) * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((-1 : ℂ) * ((((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k)) * (2 * K2star))) := by rw [complex_numbers_form_a_field_mul_comm (2 * K2star) (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k))]
          _ = ((-1 : ℂ) * (((-1 : ℂ) ^ k) * ((2 * K2star) ^ (2 * k) * (2 * K2star)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((-1 : ℂ) * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1))) := by rw [complex_power_succ_integer (2 * K2star) (2 * k)]
          _ = ((-1 : ℂ) * ((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1)) := by simp only [complex_numbers_form_a_field_mul_assoc]
    -- `(-1)·(-1)^k = (-1)^{k+1}`。続く `((n+1)+1)/2 = n/2+1` は `n = 2k` で両辺とも `k+1`
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ := by
        rw [← complex_power_succ_left_integer]

/-- 本文 (h2.z−) の帰納段階 2（`n = 2k+1` 奇数 → `n+1` 偶数）。 -/
theorem nesting_H2_hatZMinus_step_odd_to_even_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ)
    (ih : adPow (K2star • H2 M) (2 * k + 1) (integerHatZ M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ) :
    adPow (K2star • H2 M) (2 * (k + 1)) (integerHatZ M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * (k + 1))) • integerHatZ M μ := by
  calc adPow (K2star • H2 M) (2 * (k + 1)) (integerHatZ M μ)
      -- `n` 重の交換子の定義（`2(k+1) = (2k+1)+1`）
      = ⁅K2star • H2 M, adPow (K2star • H2 M) (2 * k + 1) (integerHatZ M μ)⁆ := by
        rw [show 2 * (k + 1) = 2 * k + 1 + 1 by ring, adPow_succ, Ring.lie_def]
    -- 帰納法の仮定
    _ = ⁅K2star • H2 M, ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ⁆ := by
        rw [ih]
    -- 交換子の双線型性
    _ = (K2star * ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1))) • ⁅H2 M, integerHatY M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (D)
    _ = (K2star * ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1))) • ((2 : ℂ) • integerHatZ M μ) := by
        rw [commutator_H2_integerHatY hM μ]
    -- `2K_2^*·(2K_2^*)^n = (2K_2^*)^{n+1}` とスカラーの積の可換性。
    -- `(2K_2^*)^{n+1}` の指数 `n+1` は `n = 2k+1` で `2(k+1)`
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * (k + 1))) • integerHatZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        calc
          _ = ((K2star * (((-1 : ℂ) ^ (k + 1)) * (2 * K2star) ^ (2 * k + 1)) * 2)) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((2 * (K2star * (((-1 : ℂ) ^ (k + 1)) * (2 * K2star) ^ (2 * k + 1))))) := by rw [complex_numbers_form_a_field_mul_comm (K2star * (((-1 : ℂ) ^ (k + 1)) * (2 * K2star) ^ (2 * k + 1))) 2]
          _ = (((2 * K2star) * (((-1 : ℂ) ^ (k + 1)) * (2 * K2star) ^ (2 * k + 1)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (((((-1 : ℂ) ^ (k + 1)) * (2 * K2star) ^ (2 * k + 1)) * (2 * K2star))) := by rw [complex_numbers_form_a_field_mul_comm (2 * K2star) (((-1 : ℂ) ^ (k + 1)) * (2 * K2star) ^ (2 * k + 1))]
          _ = ((((-1 : ℂ) ^ (k + 1)) * ((2 * K2star) ^ (2 * k + 1) * (2 * K2star)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((((-1 : ℂ) ^ (k + 1)) * (2 * K2star) ^ (2 * (k + 1)))) := by rw [show 2 * (k + 1) = (2 * k + 1) + 1 by omega, complex_power_succ_integer (2 * K2star) (2 * k + 1)]
/-- **本文 (h2.z−) の偶数側**: `n = 2k` のとき `(-1)^k (2K_2^*)^{2k} hat(Z)_μ^{(-)}`。 -/
theorem nesting_H2_hatZMinus_even_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K2star • H2 M) (2 * k) (integerHatZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • integerHatZ M μ := by
  induction k with
  | zero =>
    -- 基底段階
    calc adPow (K2star • H2 M) (2 * 0) (integerHatZ M μ)
        -- `0` 重の交換子の規約
        = integerHatZ M μ := by rw [Nat.mul_zero, adPow_zero]
      -- `1` はスカラー倍の単位元
      _ = ((1 : ℂ) * 1) • integerHatZ M μ := by rw [complex_numbers_form_a_field_mul_one, one_smul_tensorPow]
      -- `α^0 = 1` を `α = -1` と `α = 2K_2^*` へ
      _ = ((-1 : ℂ) ^ 0 * (2 * K2star) ^ (2 * 0)) • integerHatZ M μ := by
          rw [Nat.mul_zero, (complex_pow_zero_and_succ (-1 : ℂ)).1, (complex_pow_zero_and_succ (2 * K2star)).1]
  | succ k ih =>
    exact nesting_H2_hatZMinus_step_odd_to_even_integer hM K2star μ k
      (nesting_H2_hatZMinus_step_even_to_odd_integer hM K2star μ k ih)

/-- **本文 (h2.z−) の奇数側**: `n = 2k+1` のとき `(-1)^{k+1} (2K_2^*)^{2k+1} hat(Y)_μ`。 -/
theorem nesting_H2_hatZMinus_odd_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K2star • H2 M) (2 * k + 1) (integerHatZ M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ :=
  nesting_H2_hatZMinus_step_even_to_odd_integer hM K2star μ k (nesting_H2_hatZMinus_even_integer hM K2star μ k)

/-! ## 本文 (h2.y): `F_n := [K_2^*H_2, …, [K_2^*H_2, hat(Y)_μ]…]` -/

/-- 本文 (h2.y) の帰納段階 1（`n = 2k` 偶数 → `n+1` 奇数）。 -/
theorem nesting_H2_hatY_step_even_to_odd_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ)
    (ih : adPow (K2star • H2 M) (2 * k) (integerHatY M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • integerHatY M μ) :
    adPow (K2star • H2 M) (2 * k + 1) (integerHatY M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ := by
  calc adPow (K2star • H2 M) (2 * k + 1) (integerHatY M μ)
      -- `n` 重の交換子の定義（`F_{n+1} = [K_2^*H_2, F_n]`）
      = ⁅K2star • H2 M, adPow (K2star • H2 M) (2 * k) (integerHatY M μ)⁆ := by
        rw [adPow_succ, Ring.lie_def]
    -- 帰納法の仮定
    _ = ⁅K2star • H2 M, ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • integerHatY M μ⁆ := by rw [ih]
    -- 交換子の双線型性
    _ = (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • ⁅H2 M, integerHatY M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (D)
    _ = (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • ((2 : ℂ) • integerHatZ M μ) := by
        rw [commutator_H2_integerHatY hM μ]
    -- `2K_2^*·(2K_2^*)^n = (2K_2^*)^{n+1}` とスカラーの積の可換性。
    -- 続く `((n+1)-1)/2 = n/2` は `n = 2k` で両辺とも `k`
    _ = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        calc
          _ = ((K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k)) * 2)) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((2 * (K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k))))) := by rw [complex_numbers_form_a_field_mul_comm (K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k))) 2]
          _ = (((2 * K2star) * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = (((((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k)) * (2 * K2star))) := by rw [complex_numbers_form_a_field_mul_comm (2 * K2star) (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k))]
          _ = ((((-1 : ℂ) ^ k) * ((2 * K2star) ^ (2 * k) * (2 * K2star)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1))) := by rw [complex_power_succ_integer]
/-- 本文 (h2.y) の帰納段階 2（`n = 2k+1` 奇数 → `n+1` 偶数）。 -/
theorem nesting_H2_hatY_step_odd_to_even_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ)
    (ih : adPow (K2star • H2 M) (2 * k + 1) (integerHatY M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ) :
    adPow (K2star • H2 M) (2 * (k + 1)) (integerHatY M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * (k + 1))) • integerHatY M μ := by
  calc adPow (K2star • H2 M) (2 * (k + 1)) (integerHatY M μ)
      -- `n` 重の交換子の定義（`2(k+1) = (2k+1)+1`）
      = ⁅K2star • H2 M, adPow (K2star • H2 M) (2 * k + 1) (integerHatY M μ)⁆ := by
        rw [show 2 * (k + 1) = 2 * k + 1 + 1 by ring, adPow_succ, Ring.lie_def]
    -- 帰納法の仮定
    _ = ⁅K2star • H2 M, ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ⁆ := by rw [ih]
    -- 交換子の双線型性
    _ = (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1))) • ⁅H2 M, integerHatZ M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (C)
    _ = (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1))) • ((-2 : ℂ) • integerHatY M μ) := by
        rw [commutator_H2_integerHatZ hM μ]
    -- `2K_2^*·(2K_2^*)^n = (2K_2^*)^{n+1}` とスカラーの積の可換性
    _ = ((-1 : ℂ) * (-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1 + 1)) • integerHatY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        calc
          _ = (K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1)) * ((-1 : ℂ) * 2)) := by rw [show (-2 : ℂ) = (-1 : ℂ) * 2 by complex_by_components]
          _ = (((K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1))) * ((-1 : ℂ) * 2))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((((-1 : ℂ) * 2) * (K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1))))) := by rw [complex_numbers_form_a_field_mul_comm (K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1))) ((-1 : ℂ) * 2)]
          _ = (((-1 : ℂ) * (2 * (K2star * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1)))))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((-1 : ℂ) * ((2 * K2star) * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((-1 : ℂ) * ((((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1)) * (2 * K2star))) := by rw [complex_numbers_form_a_field_mul_comm (2 * K2star) (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1))]
          _ = ((-1 : ℂ) * (((-1 : ℂ) ^ k) * ((2 * K2star) ^ (2 * k + 1) * (2 * K2star)))) := by simp only [complex_numbers_form_a_field_mul_assoc]
          _ = ((-1 : ℂ) * (((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1 + 1))) := by rw [complex_power_succ_integer (2 * K2star) (2 * k + 1)]
          _ = ((-1 : ℂ) * ((-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1 + 1)) := by simp only [complex_numbers_form_a_field_mul_assoc]
    -- `(-1)·(-1)^k = (-1)^{k+1}`。続く `(n-1)/2+1 = (n+1)/2` は `n = 2k+1` で両辺とも `k+1`、
    -- `(2K_2^*)^{n+1}` の指数 `n+1` は `2(k+1)`
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * (k + 1))) • integerHatY M μ := by
        rw [← complex_power_succ_left_integer, show 2 * k + 1 + 1 = 2 * (k + 1) by ring]

/-- **本文 (h2.y) の偶数側**: `n = 2k` のとき `(-1)^k (2K_2^*)^{2k} hat(Y)_μ`。 -/
theorem nesting_H2_hatY_even_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K2star • H2 M) (2 * k) (integerHatY M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • integerHatY M μ := by
  induction k with
  | zero =>
    -- 基底段階
    calc adPow (K2star • H2 M) (2 * 0) (integerHatY M μ)
        -- `0` 重の交換子の規約
        = integerHatY M μ := by rw [Nat.mul_zero, adPow_zero]
      -- `1` はスカラー倍の単位元
      _ = ((1 : ℂ) * 1) • integerHatY M μ := by rw [complex_numbers_form_a_field_mul_one, one_smul_tensorPow]
      -- `α^0 = 1` を `α = -1` と `α = 2K_2^*` へ
      _ = ((-1 : ℂ) ^ 0 * (2 * K2star) ^ (2 * 0)) • integerHatY M μ := by
          rw [Nat.mul_zero, (complex_pow_zero_and_succ (-1 : ℂ)).1, (complex_pow_zero_and_succ (2 * K2star)).1]
  | succ k ih =>
    exact nesting_H2_hatY_step_odd_to_even_integer hM K2star μ k
      (nesting_H2_hatY_step_even_to_odd_integer hM K2star μ k ih)

/-- **本文 (h2.y) の奇数側**: `n = 2k+1` のとき `(-1)^k (2K_2^*)^{2k+1} hat(Z)_μ^{(-)}`。 -/
theorem nesting_H2_hatY_odd_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K2star • H2 M) (2 * k + 1) (integerHatY M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ :=
  nesting_H2_hatY_step_even_to_odd_integer hM K2star μ k (nesting_H2_hatY_even_integer hM K2star μ k)

end Ising2D
