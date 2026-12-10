/-
本文 `cosh_sinh_coefficient_conversion_for_hat` の具体版。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimNestedCommutatorInteger
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimCoefficientConversion

namespace Ising2D

variable {M : ℕ}

/-! ## 退避した経路で使う冪の補助 -/

/-- `i^{2k} = (-1)^k`。 -/
private theorem I_pow_even_route_minus_integer (k : ℕ) : Complex.I ^ (2 * k) = (-1 : ℂ) ^ k := by
  calc Complex.I ^ (2 * k)
      -- `n = 2(n/2)`
      = (Complex.I ^ 2) ^ k := pow_mul _ _ _
    -- `i^2 = -1`
    _ = (-1 : ℂ) ^ k := by rw [Complex.I_sq]

/-- `i^{2k+1} = i (-1)^k`。 -/
private theorem I_pow_odd_route_minus_integer (k : ℕ) : Complex.I ^ (2 * k + 1) = Complex.I * (-1 : ℂ) ^ k := by
  calc Complex.I ^ (2 * k + 1)
      -- `n = 1 + 2((n-1)/2)`
      = Complex.I * (Complex.I ^ 2) ^ k := by rw [pow_succ', pow_mul]
    -- `i^2 = -1`
    _ = Complex.I * (-1 : ℂ) ^ k := by rw [Complex.I_sq]

/-- `(i/2)^n = i^n 2^{-n}`。 -/
private theorem half_I_pow_route_minus_integer (n : ℕ) :
    ((1 / 2 : ℂ) * Complex.I) ^ n = Complex.I ^ n * ((2 : ℂ) ^ n)⁻¹ := by
  rw [mul_pow, one_div, inv_pow, mul_comm]

/-- `2^{-n} 2^n = 1`。 -/
private theorem two_pow_inv_mul_route_minus_integer (n : ℕ) : ((2 : ℂ) ^ n)⁻¹ * (2 : ℂ) ^ n = 1 :=
  inv_mul_cancel₀ (pow_ne_zero n two_ne_zero)



/-! ## 本文 (h1.z)・(h1.y): `α = i/2`、`X = K_1 H_1^{(±)}` -/

/-- **本文 (h1.z) 偶数側**: `n = 2k` のとき `K_1^{2k} hat(Z)_μ^{(±)}`（符号が消える）。 -/
theorem conversion_H1_hatZ_even_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1minus M) (2 * k) (integerHatZ M μ)
      = (K1 ^ (2 * k)) • integerHatZ M μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1minus M) (2 * k) (integerHatZ M μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1minus M)) (2 * k) (integerHatZ M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k) • adPow (K1 • H1minus M) (2 * k) (integerHatZ M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h1.z)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • integerHatZ M μ) := by
        rw [nesting_H1_hatZ_even_integer hM K1 μ k]
    -- `(i/2)^n = i^n 2^{-n}`
    _ = (Complex.I ^ (2 * k) * ((2 : ℂ) ^ (2 * k))⁻¹)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • integerHatZ M μ) := by
        rw [half_I_pow_route_minus_integer]
    -- `(2K_1)^n = 2^n K_1^n`
    _ = (Complex.I ^ (2 * k) * ((2 : ℂ) ^ (2 * k))⁻¹)
          • (((-1 : ℂ) ^ k * ((2 : ℂ) ^ (2 * k) * K1 ^ (2 * k))) • integerHatZ M μ) := by
        rw [mul_pow]
    -- ℂ の分配律・交換律
    _ = (Complex.I ^ (2 * k) * (((2 : ℂ) ^ (2 * k))⁻¹ * (2 : ℂ) ^ (2 * k))
          * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • integerHatZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        ring
    -- `2^{-n} 2^n = 1`
    _ = (Complex.I ^ (2 * k) * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • integerHatZ M μ := by
        rw [two_pow_inv_mul_route_minus_integer, mul_one]
    -- 補題 2
    _ = ((-1 : ℂ) ^ k * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • integerHatZ M μ := by
        rw [I_pow_even_route_minus_integer]
    -- `n/2 + n/2 = n`
    _ = ((-1 : ℂ) ^ (2 * k) * K1 ^ (2 * k)) • integerHatZ M μ := by
        rw [← pow_add, ← two_mul]
    -- `n` 偶数なら `(-1)^n = 1`
    _ = (K1 ^ (2 * k)) • integerHatZ M μ := by
        rw [pow_mul, neg_one_sq, one_pow, one_mul]

/-- **本文 (h1.z) 奇数側**: `n = 2k+1` のとき `i K_1^{2k+1} e^{-iθ} hat(Y)_μ`。 -/
theorem conversion_H1_hatZ_odd_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1minus M) (2 * k + 1) (integerHatZ M μ)
      = (Complex.I * K1 ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1minus M) (2 * k + 1) (integerHatZ M μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1minus M)) (2 * k + 1) (integerHatZ M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • adPow (K1 • H1minus M) (2 * k + 1) (integerHatZ M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h1.z)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ) := by
        rw [nesting_H1_hatZ_odd_integer hM K1 μ k]
    -- `(i/2)^n = i^n 2^{-n}`
    _ = (Complex.I ^ (2 * k + 1) * ((2 : ℂ) ^ (2 * k + 1))⁻¹)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ) := by
        rw [half_I_pow_route_minus_integer]
    -- `(2K_1)^n = 2^n K_1^n`
    _ = (Complex.I ^ (2 * k + 1) * ((2 : ℂ) ^ (2 * k + 1))⁻¹)
          • (((-1 : ℂ) ^ k * ((2 : ℂ) ^ (2 * k + 1) * K1 ^ (2 * k + 1)) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))
            • integerHatY M μ) := by
        rw [mul_pow]
    -- ℂ の分配律・交換律
    _ = (Complex.I ^ (2 * k + 1) * (((2 : ℂ) ^ (2 * k + 1))⁻¹ * (2 : ℂ) ^ (2 * k + 1))
          * (-1 : ℂ) ^ k * K1 ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        ring
    -- `2^{-n} 2^n = 1`
    _ = (Complex.I ^ (2 * k + 1) * (-1 : ℂ) ^ k * K1 ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))
          • integerHatY M μ := by
        rw [two_pow_inv_mul_route_minus_integer, mul_one]
    -- 補題 2
    _ = (Complex.I * (-1 : ℂ) ^ k * (-1 : ℂ) ^ k * K1 ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))
          • integerHatY M μ := by
        rw [I_pow_odd_route_minus_integer]
    -- `(n-1)/2 + (n-1)/2 = n-1`
    _ = (Complex.I * (-1 : ℂ) ^ (2 * k) * K1 ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ := by
        rw [mul_assoc Complex.I, ← pow_add, ← two_mul]
    -- `n` 奇数なら `(-1)^{n-1} = 1`
    _ = (Complex.I * K1 ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ := by
        rw [pow_mul, neg_one_sq, one_pow, mul_one]

/-- **本文 (h1.y) 偶数側**: `n = 2k` のとき `K_1^{2k} hat(Y)_μ`。 -/
theorem conversion_H1_hatY_even_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1minus M) (2 * k) (integerHatY M μ)
      = (K1 ^ (2 * k)) • integerHatY M μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1minus M) (2 * k) (integerHatY M μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1minus M)) (2 * k) (integerHatY M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k) • adPow (K1 • H1minus M) (2 * k) (integerHatY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h1.y)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • integerHatY M μ) := by
        rw [nesting_H1_hatY_even_integer hM K1 μ k]
    -- `(i/2)^n = i^n 2^{-n}`
    _ = (Complex.I ^ (2 * k) * ((2 : ℂ) ^ (2 * k))⁻¹)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • integerHatY M μ) := by
        rw [half_I_pow_route_minus_integer]
    -- `(2K_1)^n = 2^n K_1^n`
    _ = (Complex.I ^ (2 * k) * ((2 : ℂ) ^ (2 * k))⁻¹)
          • (((-1 : ℂ) ^ k * ((2 : ℂ) ^ (2 * k) * K1 ^ (2 * k))) • integerHatY M μ) := by
        rw [mul_pow]
    -- ℂ の分配律・交換律
    _ = (Complex.I ^ (2 * k) * (((2 : ℂ) ^ (2 * k))⁻¹ * (2 : ℂ) ^ (2 * k))
          * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • integerHatY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        ring
    -- `2^{-n} 2^n = 1`
    _ = (Complex.I ^ (2 * k) * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • integerHatY M μ := by
        rw [two_pow_inv_mul_route_minus_integer, mul_one]
    -- 補題 2
    _ = ((-1 : ℂ) ^ k * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • integerHatY M μ := by
        rw [I_pow_even_route_minus_integer]
    -- `n/2 + n/2 = n`
    _ = ((-1 : ℂ) ^ (2 * k) * K1 ^ (2 * k)) • integerHatY M μ := by
        rw [← pow_add, ← two_mul]
    -- `n` 偶数なら `(-1)^n = 1`
    _ = (K1 ^ (2 * k)) • integerHatY M μ := by
        rw [pow_mul, neg_one_sq, one_pow, one_mul]

/-- **本文 (h1.y) 奇数側**: `n = 2k+1` のとき `-i K_1^{2k+1} e^{iθ} hat(Z)_μ^{(±)}`。 -/
theorem conversion_H1_hatY_odd_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1minus M) (2 * k + 1) (integerHatY M μ)
      = (-Complex.I * K1 ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1minus M) (2 * k + 1) (integerHatY M μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1minus M)) (2 * k + 1) (integerHatY M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • adPow (K1 • H1minus M) (2 * k + 1) (integerHatY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h1.y)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))
            • integerHatZ M μ) := by
        rw [nesting_H1_hatY_odd_integer hM K1 μ k]
    -- `(i/2)^n = i^n 2^{-n}`
    _ = (Complex.I ^ (2 * k + 1) * ((2 : ℂ) ^ (2 * k + 1))⁻¹)
          • (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))
            • integerHatZ M μ) := by
        rw [half_I_pow_route_minus_integer]
    -- `(2K_1)^n = 2^n K_1^n`
    _ = (Complex.I ^ (2 * k + 1) * ((2 : ℂ) ^ (2 * k + 1))⁻¹)
          • (((-1 : ℂ) ^ (k + 1) * ((2 : ℂ) ^ (2 * k + 1) * K1 ^ (2 * k + 1))
              * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ) := by
        rw [mul_pow]
    -- ℂ の分配律・交換律
    _ = (Complex.I ^ (2 * k + 1) * (((2 : ℂ) ^ (2 * k + 1))⁻¹ * (2 : ℂ) ^ (2 * k + 1))
          * (-1 : ℂ) ^ (k + 1) * K1 ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        ring
    -- `2^{-n} 2^n = 1`
    _ = (Complex.I ^ (2 * k + 1) * (-1 : ℂ) ^ (k + 1) * K1 ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))
          • integerHatZ M μ := by
        rw [two_pow_inv_mul_route_minus_integer, mul_one]
    -- 補題 2
    _ = (Complex.I * (-1 : ℂ) ^ k * (-1 : ℂ) ^ (k + 1) * K1 ^ (2 * k + 1)
          * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ := by
        rw [I_pow_odd_route_minus_integer]
    -- `(n-1)/2 + (n+1)/2 = n`
    _ = (Complex.I * (-1 : ℂ) ^ (2 * k + 1) * K1 ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))
          • integerHatZ M μ := by
        rw [mul_assoc Complex.I, ← pow_add, show k + (k + 1) = 2 * k + 1 by ring]
    -- `n` 奇数なら `(-1)^n = -1`
    _ = (-Complex.I * K1 ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ := by
        rw [pow_succ, pow_mul, neg_one_sq, one_pow, one_mul, mul_neg_one]

/-! ## 本文 (h2.z−)・(h2.y): `α = i`、`X = K_2^* H_2`（`2` の冪は現れない） -/

/-- **本文 (h2.z−) 偶数側**: `n = 2k` のとき `(2K_2^*)^{2k} hat(Z)_μ^{(-)}`。 -/
theorem conversion_H2_hatZMinus_even_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k) (integerHatZ M μ)
      = ((2 * K2star) ^ (2 * k)) • integerHatZ M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k) (integerHatZ M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k) (integerHatZ M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k) • adPow (K2star • H2 M) (2 * k) (integerHatZ M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h2.z−)
    _ = Complex.I ^ (2 * k) • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • integerHatZ M μ) := by
        rw [nesting_H2_hatZMinus_even_integer hM K2star μ k]
    -- 補題 2
    _ = ((-1 : ℂ) ^ k * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • integerHatZ M μ := by
        rw [I_pow_even_route_minus_integer, scalar_multiple_is_associative_tensorPow]
    -- `n/2 + n/2 = n`
    _ = ((-1 : ℂ) ^ (2 * k) * (2 * K2star) ^ (2 * k)) • integerHatZ M μ := by
        rw [← mul_assoc, ← pow_add, ← two_mul]
    -- `n` 偶数なら `(-1)^n = 1`
    _ = ((2 * K2star) ^ (2 * k)) • integerHatZ M μ := by
        rw [pow_mul, neg_one_sq, one_pow, one_mul]

/-- **本文 (h2.z−) 奇数側**: `n = 2k+1` のとき `-i (2K_2^*)^{2k+1} hat(Y)_μ`。 -/
theorem conversion_H2_hatZMinus_odd_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (integerHatZ M μ)
      = (-Complex.I * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (integerHatZ M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k + 1) (integerHatZ M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k + 1) • adPow (K2star • H2 M) (2 * k + 1) (integerHatZ M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h2.z−)
    _ = Complex.I ^ (2 * k + 1)
          • (((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ) := by
        rw [nesting_H2_hatZMinus_odd_integer hM K2star μ k]
    -- 補題 2
    _ = (Complex.I * (-1 : ℂ) ^ k * ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)))
          • integerHatY M μ := by
        rw [I_pow_odd_route_minus_integer, scalar_multiple_is_associative_tensorPow]
    -- `(n-1)/2 + (n+1)/2 = n`
    _ = (Complex.I * (-1 : ℂ) ^ (2 * k + 1) * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ := by
        rw [← mul_assoc, mul_assoc Complex.I, ← pow_add, show k + (k + 1) = 2 * k + 1 by ring]
    -- `n` 奇数なら `(-1)^n = -1`
    _ = (-Complex.I * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ := by
        rw [pow_succ, pow_mul, neg_one_sq, one_pow, one_mul, mul_neg_one]

/-- **本文 (h2.y) 偶数側**: `n = 2k` のとき `(2K_2^*)^{2k} hat(Y)_μ`。 -/
theorem conversion_H2_hatY_even_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k) (integerHatY M μ)
      = ((2 * K2star) ^ (2 * k)) • integerHatY M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k) (integerHatY M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k) (integerHatY M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k) • adPow (K2star • H2 M) (2 * k) (integerHatY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h2.y)
    _ = Complex.I ^ (2 * k) • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • integerHatY M μ) := by
        rw [nesting_H2_hatY_even_integer hM K2star μ k]
    -- 補題 2
    _ = ((-1 : ℂ) ^ k * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • integerHatY M μ := by
        rw [I_pow_even_route_minus_integer, scalar_multiple_is_associative_tensorPow]
    -- `n/2 + n/2 = n`
    _ = ((-1 : ℂ) ^ (2 * k) * (2 * K2star) ^ (2 * k)) • integerHatY M μ := by
        rw [← mul_assoc, ← pow_add, ← two_mul]
    -- `n` 偶数なら `(-1)^n = 1`
    _ = ((2 * K2star) ^ (2 * k)) • integerHatY M μ := by
        rw [pow_mul, neg_one_sq, one_pow, one_mul]

/-- **本文 (h2.y) 奇数側**: `n = 2k+1` のとき `i (2K_2^*)^{2k+1} hat(Z)_μ^{(-)}`。 -/
theorem conversion_H2_hatY_odd_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (integerHatY M μ)
      = (Complex.I * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (integerHatY M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k + 1) (integerHatY M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k + 1) • adPow (K2star • H2 M) (2 * k + 1) (integerHatY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h2.y)
    _ = Complex.I ^ (2 * k + 1)
          • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ) := by
        rw [nesting_H2_hatY_odd_integer hM K2star μ k]
    -- 補題 2
    _ = (Complex.I * (-1 : ℂ) ^ k * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)))
          • integerHatZ M μ := by
        rw [I_pow_odd_route_minus_integer, scalar_multiple_is_associative_tensorPow]
    -- `(n-1)/2 + (n-1)/2 = n-1`
    _ = (Complex.I * (-1 : ℂ) ^ (2 * k) * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ := by
        rw [← mul_assoc, mul_assoc Complex.I, ← pow_add, ← two_mul]
    -- `n` 奇数なら `(-1)^{n-1} = 1`
    _ = (Complex.I * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ := by
        rw [pow_mul, neg_one_sq, one_pow, mul_one]

end Ising2D
