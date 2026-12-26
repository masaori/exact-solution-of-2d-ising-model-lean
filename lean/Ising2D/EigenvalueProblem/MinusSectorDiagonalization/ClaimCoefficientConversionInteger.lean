/-
本文 `cosh_sinh_coefficient_conversion_for_hat` の具体版。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimNestedCommutatorInteger
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimCoefficientConversion
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationTimesNegationIsProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesIAndNegativeITimesIInCC

namespace Ising2D

variable {M : ℕ}

/-- 生成子のスカラー倍を、本文の冪の再帰に沿って扱う。 -/
private theorem adPow_smul_left_integer (α : ℂ) (X W : TensorPow M) :
    ∀ n : ℕ, adPow (α • X) n W = α ^ n • adPow X n W
  | 0 => by
    calc
      adPow (α • X) 0 W = W := adPow_zero _ _
      _ = (1 : ℂ) • W := (one_smul_tensorPow W).symm
      _ = α ^ 0 • W := by rw [(complex_pow_zero_and_succ α).1]
      _ = α ^ 0 • adPow X 0 W := by rw [adPow_zero]
  | n + 1 => by
    calc
      adPow (α • X) (n + 1) W
          = (α • X) * adPow (α • X) n W - adPow (α • X) n W * (α • X) :=
            adPow_succ _ _ _
      _ = (α • X) * (α ^ n • adPow X n W) - (α ^ n • adPow X n W) * (α • X) := by
            rw [adPow_smul_left_integer α X W n]
      _ = (α * α ^ n) • (X * adPow X n W - adPow X n W * X) :=
            commutator_of_scalar_multiples_tensorPow α (α ^ n) X (adPow X n W)
      _ = (α ^ n * α) • (X * adPow X n W - adPow X n W * X) := by
            rw [complex_numbers_form_a_field_mul_comm α (α ^ n)]
      _ = α ^ (n + 1) • (X * adPow X n W - adPow X n W * X) := by
            rw [← (complex_pow_zero_and_succ α).2 n]
      _ = α ^ (n + 1) • adPow X (n + 1) W := by rw [adPow_succ]

/-! ## 本文の準備にある係数の冪 -/

/-- 本文の係数の冪の準備で用いる `2_ℂ⁻¹2_ℂ=1_ℂ`。 -/
private theorem two_inv_mul_route_minus_integer : (2 : ℂ)⁻¹ * 2 = 1 := by
  have hne : (⟨2, 0⟩ : ℂ) ≠ 0 := by
    intro h
    have h' := congrArg Complex.re h
    norm_num at h'
  have hcast : (2 : ℂ) = (⟨2, 0⟩ : ℂ) := by
    apply Complex.ext <;> norm_num
  rw [hcast, multiplicative_group_of_cc_chain_inv_eq 2 0 hne]
  exact (multiplicative_group_of_cc_chain_inverse 2 0 hne).2.1

/-- 本文の係数の冪の準備で使う、複素数の積の可換律・結合律。 -/
private theorem complex_mul_cross_route_minus_integer (a b c d : ℂ) :
    (a * b) * (c * d) = (a * c) * (b * d) := by
  calc
    (a * b) * (c * d) = a * (b * (c * d)) := complex_numbers_form_a_field_mul_assoc a b (c * d)
    _ = a * ((b * c) * d) := by rw [← complex_numbers_form_a_field_mul_assoc b c d]
    _ = a * ((c * b) * d) := by rw [complex_numbers_form_a_field_mul_comm b c]
    _ = a * (c * (b * d)) := by rw [complex_numbers_form_a_field_mul_assoc c b d]
    _ = (a * c) * (b * d) := (complex_numbers_form_a_field_mul_assoc a c (b * d)).symm

private theorem complex_mul_reorder_three_route_minus_integer (a b c : ℂ) :
    a * (b * c) = (a * c) * b := by
  calc
    a * (b * c) = (a * b) * c := (complex_numbers_form_a_field_mul_assoc a b c).symm
    _ = (b * a) * c := by rw [complex_numbers_form_a_field_mul_comm a b]
    _ = b * (a * c) := complex_numbers_form_a_field_mul_assoc b a c
    _ = (a * c) * b := complex_numbers_form_a_field_mul_comm b (a * c)

private theorem complex_mul_reorder_last_route_minus_integer (a b c : ℂ) :
    (a * b) * c = (a * c) * b := by
  calc
    (a * b) * c = a * (b * c) := complex_numbers_form_a_field_mul_assoc a b c
    _ = a * (c * b) := by rw [complex_numbers_form_a_field_mul_comm b c]
    _ = (a * c) * b := (complex_numbers_form_a_field_mul_assoc a c b).symm

/-- `2_ℂ ≠ 0_ℂ`（第 1 成分が実数 `2 ≠ 0`）。 -/
private theorem coefficient_two_ne_zero : (2 : ℂ) ≠ 0 := by
  intro h
  have hre : (2 : ℝ) = 0 := congrArg Complex.re h
  norm_num at hre

/-- 本文の準備 `(i/2)^m (2k)^m = i^m k^m` を `m` の帰納法で示す。 -/
private theorem coefficient_power_induction_route_minus_integer (k : ℂ) :
    ∀ m : ℕ, ((1 / 2 : ℂ) * Complex.I) ^ m * (2 * k) ^ m = Complex.I ^ m * k ^ m := by
  intro m
  induction m with
  | zero =>
    calc
      ((1 / 2 : ℂ) * Complex.I) ^ 0 * (2 * k) ^ 0 = (1 : ℂ) * 1 := by
        rw [(complex_pow_zero_and_succ _).1, (complex_pow_zero_and_succ _).1]
      _ = Complex.I ^ 0 * k ^ 0 := by
        rw [(complex_pow_zero_and_succ _).1, (complex_pow_zero_and_succ _).1]
  | succ m ih =>
    calc
      ((1 / 2 : ℂ) * Complex.I) ^ (m + 1) * (2 * k) ^ (m + 1)
          = (((1 / 2 : ℂ) * Complex.I) ^ m * ((1 / 2 : ℂ) * Complex.I)) *
              ((2 * k) ^ m * (2 * k)) := by
                rw [(complex_pow_zero_and_succ _).2 m, (complex_pow_zero_and_succ _).2 m]
      _ = (((1 / 2 : ℂ) * Complex.I) ^ m * (2 * k) ^ m) *
            (((1 / 2 : ℂ) * Complex.I) * (2 * k)) :=
              complex_mul_cross_route_minus_integer _ _ _ _
      _ = (Complex.I ^ m * k ^ m) * (((1 / 2 : ℂ) * Complex.I) * (2 * k)) := by rw [ih]
      _ = (Complex.I ^ m * k ^ m) * ((Complex.I * (2 : ℂ)⁻¹) * (2 * k)) := by
            have htwo : (2 : ℂ) ≠ 0 := coefficient_two_ne_zero
            rw [show (1 / 2 : ℂ) * Complex.I = Complex.I * (2 : ℂ)⁻¹ by
              calc
                (1 / 2 : ℂ) * Complex.I = (1 * (2 : ℂ)⁻¹) * Complex.I := by
                  rw [complex_div_eq_mul_inv 1 2 htwo]
                _ = (2 : ℂ)⁻¹ * Complex.I := by
                  rw [complex_numbers_form_a_field_one_mul]
                _ = Complex.I / 2 := by
                  rw [complex_div_eq_mul_inv Complex.I 2 htwo,
                    complex_numbers_form_a_field_mul_comm]
                _ = Complex.I * (2 : ℂ)⁻¹ := complex_div_eq_mul_inv Complex.I 2 htwo]
      _ = (Complex.I ^ m * k ^ m) * (((Complex.I * (2 : ℂ)⁻¹) * 2) * k) := by
            rw [complex_numbers_form_a_field_mul_assoc (Complex.I * (2 : ℂ)⁻¹) 2 k]
      _ = (Complex.I ^ m * k ^ m) * ((Complex.I * ((2 : ℂ)⁻¹ * 2)) * k) := by
            rw [complex_numbers_form_a_field_mul_assoc Complex.I (2 : ℂ)⁻¹ 2]
      _ = (Complex.I ^ m * k ^ m) * ((Complex.I * 1) * k) := by
            rw [two_inv_mul_route_minus_integer]
      _ = (Complex.I ^ m * k ^ m) * (Complex.I * k) := by
            rw [complex_numbers_form_a_field_mul_one]
      _ = (Complex.I ^ m * Complex.I) * (k ^ m * k) :=
            complex_mul_cross_route_minus_integer _ _ _ _
      _ = Complex.I ^ (m + 1) * k ^ (m + 1) := by
            rw [(complex_pow_zero_and_succ _).2 m, (complex_pow_zero_and_succ _).2 m]

/-- 本文の準備にある `(-1_ℂ)(-1_ℂ) = 1_ℂ` の成分計算。 -/
private theorem neg_one_mul_neg_one_route_minus_integer : (-1 : ℂ) * (-1) = 1 :=
  have hcast : (-1 : ℂ) = (⟨-1, 0⟩ : ℂ) :=
    calc
      (-1 : ℂ) = (⟨-(1 : ℝ), -(0 : ℝ)⟩ : ℂ) := rfl
      _ = (⟨-1, 0⟩ : ℂ) := by rw [real_negation_of_zero_is_zero]
  calc
    (-1 : ℂ) * (-1) = (⟨-1, 0⟩ : ℂ) * (⟨-1, 0⟩ : ℂ) := by rw [hcast]
    _ = (⟨(-1 : ℝ) * (-1) - 0 * 0, (-1 : ℝ) * 0 + 0 * (-1)⟩ : ℂ) :=
          complex_mk_mul_mk (-1) 0 (-1) 0
    _ = (⟨(1 : ℝ) * 1 - 0 * 0, (-1 : ℝ) * 0 + 0 * (-1)⟩ : ℂ) := by
      rw [real_negation_times_negation_is_product]
    _ = (⟨(1 : ℝ) - 0 * 0, (-1 : ℝ) * 0 + 0 * (-1)⟩ : ℂ) := by rw [one_mul]
    _ = (⟨(1 : ℝ) - 0, (-1 : ℝ) * 0 + 0 * (-1)⟩ : ℂ) := by
      rw [real_times_zero_is_zero]
    _ = (⟨1, (-1 : ℝ) * 0 + 0 * (-1)⟩ : ℂ) := by rw [real_minus_zero_is_self]
    _ = (⟨1, (0 : ℝ) + 0 * (-1)⟩ : ℂ) := by rw [real_times_zero_is_zero]
    _ = (⟨1, (0 : ℝ) + 0⟩ : ℂ) := by rw [real_zero_times_is_zero]
    _ = (⟨1, 0⟩ : ℂ) := by rw [zero_add]
    _ = (1 : ℂ) := rfl

/-- 本文の準備にある `i i = -1_ℂ`（`i_times_i_is_minus_one_in_cc`）。 -/
private theorem I_mul_I_route_minus_integer : Complex.I * Complex.I = (-1 : ℂ) := by
  have h := complex_I_mul_I
  rwa [Complex.ofReal_neg, Complex.ofReal_one] at h

/-- 本文の準備 `(‡)`。 -/
private theorem I_even_times_neg_one_route_minus_integer (l : ℕ) :
    Complex.I ^ (2 * l) * (-1 : ℂ) ^ l = 1 := by
  induction l with
  | zero =>
    calc
      Complex.I ^ (2 * 0) * (-1 : ℂ) ^ 0 = Complex.I ^ 0 * (-1 : ℂ) ^ 0 := rfl
      _ = (1 : ℂ) * 1 := by
        rw [(complex_pow_zero_and_succ _).1, (complex_pow_zero_and_succ _).1]
      _ = 1 := complex_numbers_form_a_field_one_mul 1
  | succ l ih =>
    calc
      Complex.I ^ (2 * (l + 1)) * (-1 : ℂ) ^ (l + 1)
          = Complex.I ^ ((2 * l + 1) + 1) * (-1 : ℂ) ^ (l + 1) := by
              congr 1
      _ = ((Complex.I ^ (2 * l) * Complex.I) * Complex.I) *
            ((-1 : ℂ) ^ l * (-1)) := by
              rw [(complex_pow_zero_and_succ _).2 (2 * l + 1),
                (complex_pow_zero_and_succ _).2 (2 * l),
                (complex_pow_zero_and_succ _).2 l]
      _ = (Complex.I ^ (2 * l) * (-1 : ℂ) ^ l) *
            ((Complex.I * Complex.I) * (-1)) := by
              calc
                ((Complex.I ^ (2 * l) * Complex.I) * Complex.I) *
                    ((-1 : ℂ) ^ l * (-1))
                    = ((Complex.I ^ (2 * l) * Complex.I) * (-1 : ℂ) ^ l) *
                        (Complex.I * (-1)) := complex_mul_cross_route_minus_integer _ _ _ _
                _ = ((Complex.I ^ (2 * l) * (-1 : ℂ) ^ l) * Complex.I) *
                      (Complex.I * (-1)) := by
                        rw [complex_numbers_form_a_field_mul_assoc
                          (Complex.I ^ (2 * l)) Complex.I ((-1 : ℂ) ^ l),
                          complex_numbers_form_a_field_mul_comm Complex.I ((-1 : ℂ) ^ l),
                          ← complex_numbers_form_a_field_mul_assoc
                            (Complex.I ^ (2 * l)) ((-1 : ℂ) ^ l) Complex.I]
                _ = (Complex.I ^ (2 * l) * (-1 : ℂ) ^ l) *
                      ((Complex.I * Complex.I) * (-1)) := by
                        rw [complex_numbers_form_a_field_mul_assoc,
                          ← complex_numbers_form_a_field_mul_assoc Complex.I Complex.I (-1)]
      _ = 1 * ((Complex.I * Complex.I) * (-1)) := by rw [ih]
      _ = 1 * ((-1 : ℂ) * (-1)) := by rw [I_mul_I_route_minus_integer]
      _ = (1 : ℂ) * 1 := by rw [neg_one_mul_neg_one_route_minus_integer]
      _ = 1 := complex_numbers_form_a_field_one_mul 1

/-- 本文の奇数側で使う `(‡)` と冪の再帰。 -/
private theorem I_odd_times_neg_one_route_minus_integer (l : ℕ) :
    Complex.I ^ (2 * l + 1) * (-1 : ℂ) ^ l = Complex.I := by
  calc
    Complex.I ^ (2 * l + 1) * (-1 : ℂ) ^ l
        = (Complex.I ^ (2 * l) * Complex.I) * (-1 : ℂ) ^ l := by
            rw [(complex_pow_zero_and_succ _).2 (2 * l)]
    _ = (Complex.I ^ (2 * l) * (-1 : ℂ) ^ l) * Complex.I := by
          rw [complex_numbers_form_a_field_mul_assoc,
            complex_numbers_form_a_field_mul_comm Complex.I ((-1 : ℂ) ^ l),
            ← complex_numbers_form_a_field_mul_assoc]
    _ = 1 * Complex.I := by rw [I_even_times_neg_one_route_minus_integer l]
    _ = Complex.I := complex_numbers_form_a_field_one_mul Complex.I

/-- 本文の奇数側で使う `(‡)`、冪の再帰と `(-1_ℂ)i=-i`。 -/
private theorem I_odd_times_next_neg_one_route_minus_integer (l : ℕ) :
    Complex.I ^ (2 * l + 1) * (-1 : ℂ) ^ (l + 1) = -Complex.I := by
  calc
    Complex.I ^ (2 * l + 1) * (-1 : ℂ) ^ (l + 1)
        = (Complex.I ^ (2 * l) * Complex.I) * ((-1 : ℂ) ^ l * (-1)) := by
            rw [(complex_pow_zero_and_succ _).2 (2 * l),
              (complex_pow_zero_and_succ _).2 l]
    _ = (Complex.I ^ (2 * l) * (-1 : ℂ) ^ l) * (Complex.I * (-1)) :=
          complex_mul_cross_route_minus_integer _ _ _ _
    _ = 1 * (Complex.I * (-1 : ℂ)) := by rw [I_even_times_neg_one_route_minus_integer l]
    _ = Complex.I * (-1 : ℂ) := complex_numbers_form_a_field_one_mul _
    _ = (-1 : ℂ) * Complex.I := complex_numbers_form_a_field_mul_comm _ _
    _ = -Complex.I := by
      simpa only [Complex.ofReal_neg, Complex.ofReal_one] using
        (complex_neg_eq_ofReal_neg_one_mul Complex.I).symm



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
        adPow_smul_left_integer _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h1.z)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • integerHatZ M μ) := by
        rw [nesting_H1_hatZ_even_integer hM K1 μ k]
    -- 本文の準備 `(i/2)^n (2K_1)^n = i^n K_1^n`
    _ = (((((1 / 2 : ℂ) * Complex.I) ^ (2 * k) * (2 * K1) ^ (2 * k))
          * (-1 : ℂ) ^ k)) • integerHatZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        exact complex_mul_reorder_three_route_minus_integer _ _ _
    _ = (Complex.I ^ (2 * k) * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • integerHatZ M μ := by
        rw [coefficient_power_induction_route_minus_integer K1]
        congr 1
        exact complex_mul_reorder_last_route_minus_integer _ _ _
    -- 本文の準備 `(‡)`
    _ = (1 * K1 ^ (2 * k)) • integerHatZ M μ := by
        rw [I_even_times_neg_one_route_minus_integer k]
    _ = (K1 ^ (2 * k)) • integerHatZ M μ := by
        rw [complex_numbers_form_a_field_one_mul]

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
        adPow_smul_left_integer _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h1.z)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ) := by
        rw [nesting_H1_hatZ_odd_integer hM K1 μ k]
    -- 本文の準備 `(i/2)^n (2K_1)^n = i^n K_1^n`
    _ = (((((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1) * (2 * K1) ^ (2 * k + 1))
          * (-1 : ℂ) ^ k * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))) • integerHatY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        calc
          _ = (((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1) *
                ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1))) *
                Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) :=
                  (complex_numbers_form_a_field_mul_assoc _ _ _).symm
          _ = ((((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1) *
                (2 * K1) ^ (2 * k + 1)) * (-1 : ℂ) ^ k) *
                Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) := by
                  rw [complex_mul_reorder_three_route_minus_integer]
    _ = (Complex.I ^ (2 * k + 1) * (-1 : ℂ) ^ k * K1 ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))
          • integerHatY M μ := by
        rw [coefficient_power_induction_route_minus_integer K1]
        congr 1
        rw [complex_mul_reorder_last_route_minus_integer
          (Complex.I ^ (2 * k + 1)) (K1 ^ (2 * k + 1)) ((-1 : ℂ) ^ k)]
    -- 本文の準備 `(‡)` と奇数冪の再帰
    _ = (Complex.I * K1 ^ (2 * k + 1) * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ := by
        rw [I_odd_times_neg_one_route_minus_integer k]

/-- **本文 (h1.y) 偶数側**: `n = 2k` のとき `K_1^{2k} hat(Y)_μ`。 -/
theorem conversion_H1_hatY_even_integer (hM : 2 ≤ M) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1minus M) (2 * k) (integerHatY M μ)
      = (K1 ^ (2 * k)) • integerHatY M μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1minus M) (2 * k) (integerHatY M μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1minus M)) (2 * k) (integerHatY M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k) • adPow (K1 • H1minus M) (2 * k) (integerHatY M μ) :=
        adPow_smul_left_integer _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h1.y)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • integerHatY M μ) := by
        rw [nesting_H1_hatY_even_integer hM K1 μ k]
    -- 本文の準備 `(i/2)^n (2K_1)^n = i^n K_1^n`
    _ = (((((1 / 2 : ℂ) * Complex.I) ^ (2 * k) * (2 * K1) ^ (2 * k))
          * (-1 : ℂ) ^ k)) • integerHatY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        exact complex_mul_reorder_three_route_minus_integer _ _ _
    _ = (Complex.I ^ (2 * k) * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • integerHatY M μ := by
        rw [coefficient_power_induction_route_minus_integer K1]
        congr 1
        exact complex_mul_reorder_last_route_minus_integer _ _ _
    -- 本文の準備 `(‡)`
    _ = (1 * K1 ^ (2 * k)) • integerHatY M μ := by
        rw [I_even_times_neg_one_route_minus_integer k]
    _ = (K1 ^ (2 * k)) • integerHatY M μ := by
        rw [complex_numbers_form_a_field_one_mul]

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
        adPow_smul_left_integer _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h1.y)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))
            • integerHatZ M μ) := by
        rw [nesting_H1_hatY_odd_integer hM K1 μ k]
    -- 本文の準備 `(i/2)^n (2K_1)^n = i^n K_1^n`
    _ = (((((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1) * (2 * K1) ^ (2 * k + 1))
          * (-1 : ℂ) ^ (k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) • integerHatZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        calc
          _ = (((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1) *
                ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1))) *
                Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) :=
                  (complex_numbers_form_a_field_mul_assoc _ _ _).symm
          _ = ((((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1) *
                (2 * K1) ^ (2 * k + 1)) * (-1 : ℂ) ^ (k + 1)) *
                Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) := by
                  rw [complex_mul_reorder_three_route_minus_integer]
    _ = (Complex.I ^ (2 * k + 1) * (-1 : ℂ) ^ (k + 1) * K1 ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))
          • integerHatZ M μ := by
        rw [coefficient_power_induction_route_minus_integer K1]
        congr 1
        rw [complex_mul_reorder_last_route_minus_integer
          (Complex.I ^ (2 * k + 1)) (K1 ^ (2 * k + 1)) ((-1 : ℂ) ^ (k + 1))]
    -- 本文の準備 `(‡)` と奇数冪の再帰
    _ = (-Complex.I * K1 ^ (2 * k + 1) * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ := by
        rw [I_odd_times_next_neg_one_route_minus_integer k]

/-! ## 本文 (h2.z−)・(h2.y): `α = i`、`X = K_2^* H_2`（`2` の冪は現れない） -/

/-- **本文 (h2.z−) 偶数側**: `n = 2k` のとき `(2K_2^*)^{2k} hat(Z)_μ^{(-)}`。 -/
theorem conversion_H2_hatZMinus_even_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k) (integerHatZ M μ)
      = ((2 * K2star) ^ (2 * k)) • integerHatZ M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k) (integerHatZ M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k) (integerHatZ M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k) • adPow (K2star • H2 M) (2 * k) (integerHatZ M μ) :=
        adPow_smul_left_integer _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h2.z−)
    _ = Complex.I ^ (2 * k) • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • integerHatZ M μ) := by
        rw [nesting_H2_hatZMinus_even_integer hM K2star μ k]
    -- 本文の準備 `(‡)`
    _ = ((Complex.I ^ (2 * k) * (-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k)) • integerHatZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow,
          complex_numbers_form_a_field_mul_assoc]
    _ = (1 * (2 * K2star) ^ (2 * k)) • integerHatZ M μ := by
        rw [I_even_times_neg_one_route_minus_integer k]
    _ = ((2 * K2star) ^ (2 * k)) • integerHatZ M μ := by
        rw [complex_numbers_form_a_field_one_mul]

/-- **本文 (h2.z−) 奇数側**: `n = 2k+1` のとき `-i (2K_2^*)^{2k+1} hat(Y)_μ`。 -/
theorem conversion_H2_hatZMinus_odd_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (integerHatZ M μ)
      = (-Complex.I * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (integerHatZ M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k + 1) (integerHatZ M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k + 1) • adPow (K2star • H2 M) (2 * k + 1) (integerHatZ M μ) :=
        adPow_smul_left_integer _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h2.z−)
    _ = Complex.I ^ (2 * k + 1)
          • (((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ) := by
        rw [nesting_H2_hatZMinus_odd_integer hM K2star μ k]
    -- 本文の準備 `(‡)` と奇数冪の再帰
    _ = ((Complex.I ^ (2 * k + 1) * (-1 : ℂ) ^ (k + 1)) * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ := by
        rw [scalar_multiple_is_associative_tensorPow,
          complex_numbers_form_a_field_mul_assoc]
    _ = (-Complex.I * (2 * K2star) ^ (2 * k + 1)) • integerHatY M μ := by
        rw [I_odd_times_next_neg_one_route_minus_integer k]

/-- **本文 (h2.y) 偶数側**: `n = 2k` のとき `(2K_2^*)^{2k} hat(Y)_μ`。 -/
theorem conversion_H2_hatY_even_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k) (integerHatY M μ)
      = ((2 * K2star) ^ (2 * k)) • integerHatY M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k) (integerHatY M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k) (integerHatY M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k) • adPow (K2star • H2 M) (2 * k) (integerHatY M μ) :=
        adPow_smul_left_integer _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h2.y)
    _ = Complex.I ^ (2 * k) • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • integerHatY M μ) := by
        rw [nesting_H2_hatY_even_integer hM K2star μ k]
    -- 本文の準備 `(‡)`
    _ = ((Complex.I ^ (2 * k) * (-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k)) • integerHatY M μ := by
        rw [scalar_multiple_is_associative_tensorPow,
          complex_numbers_form_a_field_mul_assoc]
    _ = (1 * (2 * K2star) ^ (2 * k)) • integerHatY M μ := by
        rw [I_even_times_neg_one_route_minus_integer k]
    _ = ((2 * K2star) ^ (2 * k)) • integerHatY M μ := by
        rw [complex_numbers_form_a_field_one_mul]

/-- **本文 (h2.y) 奇数側**: `n = 2k+1` のとき `i (2K_2^*)^{2k+1} hat(Z)_μ^{(-)}`。 -/
theorem conversion_H2_hatY_odd_integer (hM : 2 ≤ M) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (integerHatY M μ)
      = (Complex.I * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (integerHatY M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k + 1) (integerHatY M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k + 1) • adPow (K2star • H2 M) (2 * k + 1) (integerHatY M μ) :=
        adPow_smul_left_integer _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h2.y)
    _ = Complex.I ^ (2 * k + 1)
          • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ) := by
        rw [nesting_H2_hatY_odd_integer hM K2star μ k]
    -- 本文の準備 `(‡)` と奇数冪の再帰
    _ = ((Complex.I ^ (2 * k + 1) * (-1 : ℂ) ^ k) * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow,
          complex_numbers_form_a_field_mul_assoc]
    _ = (Complex.I * (2 * K2star) ^ (2 * k + 1)) • integerHatZ M μ := by
        rw [I_odd_times_neg_one_route_minus_integer k]

end Ising2D
