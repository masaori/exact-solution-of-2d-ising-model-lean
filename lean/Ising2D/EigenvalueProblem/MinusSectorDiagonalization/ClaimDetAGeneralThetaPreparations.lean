/- 本文 `det_A_general_theta` の準備の具体計算。 -/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionRealTwo
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimGamma1LowerBound
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionGamma1Gamma2OfThetaTilde
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfComplexNumberIsProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesDifference
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimExpOfNegativeIRealAsCosMinusISin
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMinusOneTimesMinusOneIsOneInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexInverse
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesIAndNegativeITimesIInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationTimesNegationIsProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents


namespace Ising2D.DetAGeneralTheta

variable (P : IsingParam)

/-- `inclusion_rr_to_cc` の略記 `-1_ℂ = (-1_ℝ)_ℂ`。 -/
private theorem det_neg_one_eq_ofReal_neg_one :
    (-1 : ℂ) = ((-1 : ℝ) : ℂ) :=
  (complex_neg_eq_ofReal_neg_one_mul 1).trans (complex_numbers_form_a_field_mul_one _)

/-- `multiply_by_minus_one` を Lean の `(-1 : ℂ)` で読む。 -/
private theorem det_neg_one_mul (z : ℂ) : (-1 : ℂ) * z = -z :=
  (congrArg (· * z) det_neg_one_eq_ofReal_neg_one).trans
    (complex_neg_eq_ofReal_neg_one_mul z).symm

/-- (i) `c_1^2 - s_1^2 = 1`（`cosh^2 - sinh^2 = 1`）。 -/
theorem c1_sq_sub_s1_sq_minus : P.const.c1 ^ 2 - P.const.s1 ^ 2 = 1 := by
  simpa only [IsingParam.const] using cosh_sinh_basic_properties_2 (2 * P.K1)

/-- (ii) `(c_2^*)^2 - (s_2^*)^2 = 1`。 -/
theorem c2star_sq_sub_s2star_sq_minus : P.const.c2star ^ 2 - P.const.s2star ^ 2 = 1 := by
  simpa only [IsingParam.const] using cosh_sinh_basic_properties_2 (2 * P.K2star)

/-- 実数の 2 乗の像は像の 2 乗: `(c_ℂ)^2 = (c^2)_ℂ`（`c ∈ ℝ`）。人手 `det_A_general_theta` の第 2 の等式の鎖の最初の 3 行
（`square_of_real_number_is_product`・`real_inclusion_preserves_product`・`square_of_complex_number_is_product`）を、右辺から左辺へ並べた。 -/
theorem real_inclusion_sq_via_product (c : ℝ) : (c : ℂ) ^ 2 = ((c ^ 2 : ℝ) : ℂ) :=
  calc (c : ℂ) ^ 2
      = (c : ℂ) * (c : ℂ) := square_of_complex_number_is_product (c : ℂ)  -- `square_of_complex_number_is_product` の `z^2 = zz`
    _ = ((c * c : ℝ) : ℂ) := real_inclusion_mul c c         -- `real_inclusion_preserves_product`
    _ = ((c ^ 2 : ℝ) : ℂ) := by rw [square_of_real_number_is_product c]
                          -- `square_of_real_number_is_product` を右辺から左辺へ

/-- `c_1^2 - s_1^2 = 1` を `ℂ` の式として読んだもの: `(c_1)_ℂ^2 - (s_1)_ℂ^2 = 1_ℂ`。人手の準備の像の読み方
（積の像は `real_inclusion_preserves_product`、差の像は `real_inclusion_preserves_difference`（具体版 `real_inclusion_sub`））で読む。 -/
theorem c1_sq_sub_s1_sq_inclusion_minus :
    (P.const.c1 : ℂ) ^ 2 - (P.const.s1 : ℂ) ^ 2 = 1 :=
  calc (P.const.c1 : ℂ) ^ 2 - (P.const.s1 : ℂ) ^ 2
      = ((P.const.c1 ^ 2 : ℝ) : ℂ) - ((P.const.s1 ^ 2 : ℝ) : ℂ) := by
        rw [real_inclusion_sq_via_product, real_inclusion_sq_via_product]  -- 2 乗の像は像の 2 乗を 2 箇所へ
    _ = ((P.const.c1 ^ 2 - P.const.s1 ^ 2 : ℝ) : ℂ) :=
        real_inclusion_sub _ _                                  -- 準備の像の読み方の差: `real_inclusion_preserves_difference`
    _ = ((1 : ℝ) : ℂ) := by rw [c1_sq_sub_s1_sq_minus P]             -- `c_1^2 - s_1^2 = 1`（`cosh_sinh_basic_properties` (2)）
    _ = 1 := complex_one_eq_ofReal_one.symm                -- `inclusion_rr_to_cc` の `1_ℂ = (1, 0)`

/-- `(c_2^*)^2 - (s_2^*)^2 = 1` を `ℂ` の式として読んだもの: `(c_2^*)_ℂ^2 - (s_2^*)_ℂ^2 = 1_ℂ`（`c_1^2 - s_1^2 = 1` と同じ読み方）。 -/
theorem c2star_sq_sub_s2star_sq_inclusion_minus :
    (P.const.c2star : ℂ) ^ 2 - (P.const.s2star : ℂ) ^ 2 = 1 :=
  calc (P.const.c2star : ℂ) ^ 2 - (P.const.s2star : ℂ) ^ 2
      = ((P.const.c2star ^ 2 : ℝ) : ℂ) - ((P.const.s2star ^ 2 : ℝ) : ℂ) := by
        rw [real_inclusion_sq_via_product, real_inclusion_sq_via_product]  -- 2 乗の像は像の 2 乗を 2 箇所へ
    _ = ((P.const.c2star ^ 2 - P.const.s2star ^ 2 : ℝ) : ℂ) :=
        real_inclusion_sub _ _                                  -- 準備の像の読み方の差: `real_inclusion_preserves_difference`
    _ = ((1 : ℝ) : ℂ) := by rw [c2star_sq_sub_s2star_sq_minus P]     -- `(c_2^*)^2 - (s_2^*)^2 = 1`（`cosh_sinh_basic_properties` (2)）
    _ = 1 := complex_one_eq_ofReal_one.symm                -- `inclusion_rr_to_cc` の `1_ℂ = (1, 0)`

/-- `c_2s_2^* = c_2^*` を `ℂ` の式として読んだもの: `(c_2)_ℂ (s_2^*)_ℂ = (c_2^*)_ℂ`（`real_inclusion_preserves_product` と `duality_c2_star_eq_s2_star_c2`）。 -/
theorem c2_mul_s2star_inclusion (K : IsingConst) (hdual : K.c2 * K.s2star = K.c2star) :
    (K.c2 : ℂ) * (K.s2star : ℂ) = (K.c2star : ℂ) :=
  calc (K.c2 : ℂ) * (K.s2star : ℂ)
      = ((K.c2 * K.s2star : ℝ) : ℂ) := real_inclusion_mul _ _  -- `real_inclusion_preserves_product`
    _ = (K.c2star : ℂ) := by rw [hdual]                        -- `duality_c2_star_eq_s2_star_c2`（`c_2s_2^* = c_2^*`）

/-- `def_gamma1_gamma2_of_theta` の `γ_1(θ) = c_1c_2^* - s_1s_2^*u` を `ℂ` の式として読む:
実数の積の像は像の積（`real_inclusion_preserves_product`）、差の像は像の差（`real_inclusion_sub`）。 -/
theorem gamma1_eq_inclusion_form (K : IsingConst) (θ : ℝ) :
    gamma1 K θ = (K.c1 : ℂ) * (K.c2star : ℂ) - (K.s1 : ℂ) * (K.s2star : ℂ) * (Real.cos θ : ℂ) :=
  calc gamma1 K θ
      = ((K.c1 * K.c2star - K.s1 * K.s2star * Real.cos θ : ℝ) : ℂ) := rfl
                          -- `def_gamma1_gamma2_of_theta`
    _ = ((K.c1 * K.c2star : ℝ) : ℂ) - ((K.s1 * K.s2star * Real.cos θ : ℝ) : ℂ) :=
        (real_inclusion_sub _ _).symm
                          -- 実数の差の像は像の差を右辺から左辺へ
    _ = (K.c1 : ℂ) * (K.c2star : ℂ) - (K.s1 : ℂ) * (K.s2star : ℂ) * (Real.cos θ : ℂ) := by
        rw [← real_inclusion_mul, ← real_inclusion_mul, ← real_inclusion_mul]
                          -- `real_inclusion_preserves_product` を 3 箇所へ右辺から左辺へ

/-- **人手証明 `det_A_general_theta` の第一の準備の `e_+e_- = 1_ℂ`**（人手の 4 行）。
人手の準備の `e_- := exp(-iθ)` の `-iθ` は `multiply_by_minus_one` の `-(iθ)` で、ここの `-(I * θ)` と同じ読みである。 -/
theorem exp_I_mul_exp_neg_I_mul (θ : ℝ) :
    Complex.exp (Complex.I * (θ : ℂ)) * Complex.exp (-(Complex.I * (θ : ℂ))) = 1 := by
  set ep : ℂ := Complex.exp (Complex.I * (θ : ℂ)) with hep
  set em : ℂ := Complex.exp (-(Complex.I * (θ : ℂ))) with hem
  calc ep * em
      = Complex.exp (Complex.I * (θ : ℂ)) * Complex.exp (-(Complex.I * (θ : ℂ))) := rfl
                          -- 1 行目: `e_±` の定義
    _ = Complex.exp (Complex.I * (θ : ℂ) + -(Complex.I * (θ : ℂ))) := complex_scalar_exp_product _ _
                          -- 2 行目: `scalar_exp_product` を `K = ℂ` で
    _ = Complex.exp 0 := by rw [complex_numbers_form_a_field_add_neg]
                          -- 3 行目: `complex_numbers_form_a_field` の加法の逆元
    _ = 1 := complex_scalar_exp_zero
                          -- 4 行目: `scalar_exp_zero` を `K = ℂ` で

/-- **人手証明 `det_A_general_theta` の第一の準備の `-(-z) = z`**（`z ∈ ℂ`、人手の 5 行）。 -/
theorem complex_neg_neg_chain (z : ℂ) : -(-z) = z :=
  calc -(-z)
      = (-1 : ℂ) * ((-1 : ℂ) * z) := by
        rw [det_neg_one_mul z, det_neg_one_mul (-z)]
                          -- 1 行目: `multiply_by_minus_one` を 2 箇所へ（右辺から左辺へ当てる）
    _ = ((-1 : ℂ) * (-1 : ℂ)) * z := (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                          -- 2 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (((-1) * (-1) : ℝ) : ℂ) * z := by
        rw [← real_inclusion_mul, ← det_neg_one_eq_ofReal_neg_one]
                          -- 3 行目: `real_inclusion_preserves_product`（`-1_ℂ` は略記 `(-1)_ℂ`）
    _ = 1 * z := by
        rw [show ((-1) * (-1) : ℝ) = 1 by rw [real_negation_times_negation_is_product, one_mul], ← complex_one_eq_ofReal_one]
                          -- 4 行目: ℝ の四則 `(-1)(-1) = 1`（`1_ℂ` は略記 `1_ℂ = (1)_ℂ`）
    _ = z := complex_numbers_form_a_field_one_mul z
                          -- 5 行目: `complex_numbers_form_a_field` の積の単位元

/-- **人手証明 `det_A_general_theta` の第一の準備の `ii = -1_ℂ`**（人手の `i_times_i_is_minus_one_in_cc`）。 -/
theorem complex_I_mul_I_chain : Complex.I * Complex.I = -1 := by
  rw [complex_I_mul_I, ← det_neg_one_eq_ofReal_neg_one]

/-- **人手証明 `det_A_general_theta` の第一の準備の `(x - iy)(x + iy) = x^2 + y^2`**（`x, y ∈ ℂ`、人手の 15 行）。 -/
theorem complex_sub_I_mul_mul_add_I_mul (x y : ℂ) :
    (x - Complex.I * y) * (x + Complex.I * y) = x ^ 2 + y ^ 2 :=
  calc (x - Complex.I * y) * (x + Complex.I * y)
      = (x + (-(Complex.I * y))) * (x + Complex.I * y) := by rw [sub_eq_add_neg]
                          -- 1 行目: `def_complex_difference`
    _ = (x + (-1) * (Complex.I * y)) * (x + Complex.I * y) := by rw [det_neg_one_mul]
                          -- 2 行目: `multiply_by_minus_one`
    _ = x * (x + Complex.I * y) + ((-1) * (Complex.I * y)) * (x + Complex.I * y) := by
        rw [complex_numbers_form_a_field_add_mul]
                          -- 3 行目: `complex_numbers_form_a_field` の分配律（外側の積へ）
    _ = (x * x + x * (Complex.I * y)) + (((-1) * (Complex.I * y)) * x
          + ((-1) * (Complex.I * y)) * (Complex.I * y)) := by
        rw [complex_numbers_form_a_field_mul_add, complex_numbers_form_a_field_mul_add]
                          -- 4 行目: `complex_numbers_form_a_field` の分配律を 2 箇所へ（内側の積へ）
    _ = x * x + x * (Complex.I * y) + ((-1) * (Complex.I * y)) * x
          + ((-1) * (Complex.I * y)) * (Complex.I * y) := by
        rw [← complex_numbers_form_a_field_add_assoc]
                          -- 5 行目: `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
    _ = x * x + (Complex.I * y) * x + (-1) * ((Complex.I * y) * x)
          + (-1) * ((Complex.I * y) * (Complex.I * y)) := by
        rw [complex_numbers_form_a_field_mul_comm x (Complex.I * y), complex_numbers_form_a_field_mul_assoc (-1) (Complex.I * y) x,
          complex_numbers_form_a_field_mul_assoc (-1) (Complex.I * y) (Complex.I * y)]
                          -- 6 行目: `complex_numbers_form_a_field` の積の結合律・可換律
    _ = x * x + ((Complex.I * y) * x + (-1) * ((Complex.I * y) * x))
          + (-1) * ((Complex.I * y) * (Complex.I * y)) := by
        rw [complex_numbers_form_a_field_add_assoc (x * x) ((Complex.I * y) * x)]
                          -- 7 行目: `complex_numbers_form_a_field` の和の結合律
    _ = x * x + ((Complex.I * y) * x + (-((Complex.I * y) * x)))
          + (-1) * ((Complex.I * y) * (Complex.I * y)) := by
        rw [det_neg_one_mul ((Complex.I * y) * x)]
                          -- 8 行目: `multiply_by_minus_one` を右辺から左辺へ
    _ = x * x + 0 + (-1) * ((Complex.I * y) * (Complex.I * y)) := by rw [complex_numbers_form_a_field_add_neg]
                          -- 9 行目: `complex_numbers_form_a_field` の加法の逆元
    _ = x * x + (-1) * ((Complex.I * y) * (Complex.I * y)) := by rw [complex_numbers_form_a_field_add_zero]
                          -- 10 行目: `complex_numbers_form_a_field` の零元
    _ = x * x + (-1) * ((Complex.I * Complex.I) * (y * y)) := by
        rw [complex_numbers_form_a_field_mul_assoc Complex.I y (Complex.I * y), ← complex_numbers_form_a_field_mul_assoc y Complex.I y, complex_numbers_form_a_field_mul_comm y Complex.I, complex_numbers_form_a_field_mul_assoc Complex.I y y, ← complex_numbers_form_a_field_mul_assoc Complex.I Complex.I (y * y)]
                          -- 11 行目: `complex_numbers_form_a_field` の積の結合律・可換律
    _ = x * x + (-1) * ((-1) * (y * y)) := by rw [complex_I_mul_I_chain]
                          -- 12 行目: 上の `ii = -1_ℂ`（`complex_I_mul_I_chain`）
    _ = x * x + (-(-(y * y))) := by rw [det_neg_one_mul (y * y), det_neg_one_mul (-(y * y))]
                          -- 13 行目: `multiply_by_minus_one` を 2 箇所へ右辺から左辺へ
    _ = x * x + y * y := by rw [complex_neg_neg_chain]
                          -- 14 行目: 上の `-(-z) = z`（`complex_neg_neg_chain`）
    _ = x ^ 2 + y ^ 2 := by rw [square_of_complex_number_is_product x, square_of_complex_number_is_product y]
                          -- 15 行目: `square_of_complex_number_is_product` の `z^2 = zz` を 2 箇所へ右辺から左辺へ

/-- **人手証明 `det_A_general_theta` の第一の準備の `(x - y)^2 = x^2 - 2_ℂ(xy) + y^2`**（`x, y ∈ ℂ`、人手の 18 行）。 -/
theorem complex_sub_sq_chain (x y : ℂ) :
    (x - y) ^ 2 = x ^ 2 - 2 * (x * y) + y ^ 2 :=
  calc (x - y) ^ 2
      = (x - y) * (x - y) := square_of_complex_number_is_product (x - y)
                          -- 1 行目: `square_of_complex_number_is_product` の `z^2 = zz`
    _ = (x + (-y)) * (x + (-y)) := by rw [sub_eq_add_neg]
                          -- 2 行目: `def_complex_difference` を 2 箇所へ
    _ = (x + (-1) * y) * (x + (-1) * y) := by rw [det_neg_one_mul]
                          -- 3 行目: `multiply_by_minus_one` を 2 箇所へ
    _ = x * (x + (-1) * y) + ((-1) * y) * (x + (-1) * y) := by
        rw [complex_numbers_form_a_field_add_mul]
                          -- 4 行目: `complex_numbers_form_a_field` の分配律（外側の積へ）
    _ = (x * x + x * ((-1) * y)) + (((-1) * y) * x + ((-1) * y) * ((-1) * y)) := by
        rw [complex_numbers_form_a_field_mul_add, complex_numbers_form_a_field_mul_add]
                          -- 5 行目: `complex_numbers_form_a_field` の分配律を 2 箇所へ（内側の積へ）
    _ = x * x + x * ((-1) * y) + ((-1) * y) * x + ((-1) * y) * ((-1) * y) := by
        rw [← complex_numbers_form_a_field_add_assoc]
                          -- 6 行目: `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
    _ = x * x + (-1) * (x * y) + (-1) * (x * y) + ((-1) * (-1)) * (y * y) := by
        rw [complex_numbers_form_a_field_mul_comm ((-1) * y) x, ← complex_numbers_form_a_field_mul_assoc x (-1) y, complex_numbers_form_a_field_mul_comm x (-1), complex_numbers_form_a_field_mul_assoc (-1) x y,
          complex_numbers_form_a_field_mul_assoc (-1) y ((-1) * y), ← complex_numbers_form_a_field_mul_assoc y (-1) y, complex_numbers_form_a_field_mul_comm y (-1), complex_numbers_form_a_field_mul_assoc (-1) y y, ← complex_numbers_form_a_field_mul_assoc (-1) (-1) (y * y)]
                          -- 7 行目: `complex_numbers_form_a_field` の積の結合律・可換律
    _ = x * x + ((-1) * (x * y) + (-1) * (x * y)) + ((-1) * (-1)) * (y * y) := by
        rw [complex_numbers_form_a_field_add_assoc (x * x) ((-1) * (x * y))]
                          -- 8 行目: `complex_numbers_form_a_field` の和の結合律
    _ = x * x + ((-1) + (-1)) * (x * y) + ((-1) * (-1)) * (y * y) := by
        rw [← complex_numbers_form_a_field_add_mul (-1 : ℂ) (-1) (x * y)]
                          -- 9 行目: `complex_numbers_form_a_field` の分配律を右辺から左辺へ
    _ = x * x + (((-1) + (-1) : ℝ) : ℂ) * (x * y) + ((-1) * (-1)) * (y * y) := by
        have hsum : ((-1 : ℂ) + (-1 : ℂ)) = (((-1) + (-1) : ℝ) : ℂ) := by
          simpa only [Fin.sum_univ_two, ← det_neg_one_eq_ofReal_neg_one] using
            real_inclusion_of_finite_sum 2 (fun _ : Fin 2 => (-1 : ℝ))
        rw [← hsum]
                          -- 10 行目: `real_inclusion_preserves_finite_sum` を `m = 2` で（2 項の場合の `real_inclusion_preserves_sum`。`-1_ℂ` は略記 `(-1)_ℂ`）
    _ = x * x + (((-1) + (-1) : ℝ) : ℂ) * (x * y) + (((-1) * (-1) : ℝ) : ℂ) * (y * y) := by
        rw [← real_inclusion_mul (-1) (-1), ← det_neg_one_eq_ofReal_neg_one]
                          -- 11 行目: `real_inclusion_preserves_product`
    _ = x * x + (((-1) * 2 : ℝ) : ℂ) * (x * y) + 1 * (y * y) := by
        rw [show ((-1) + (-1) : ℝ) = (-1) * 2 by norm_num, show ((-1) * (-1) : ℝ) = 1 by rw [real_negation_times_negation_is_product, one_mul],
          ← complex_one_eq_ofReal_one]
                          -- 12 行目: ℝ の四則を 2 箇所へ（`1_ℂ` は略記 `(1)_ℂ`）
    _ = x * x + ((-1) * 2) * (x * y) + 1 * (y * y) := by
        rw [← real_inclusion_mul (-1) 2, ← det_neg_one_eq_ofReal_neg_one, ← complex_two_eq_ofReal_two]
                          -- 13 行目: `real_inclusion_preserves_product` を右辺から左辺へ（`2_ℂ` は略記 `(2)_ℂ`）
    _ = x * x + (-1) * (2 * (x * y)) + 1 * (y * y) := by rw [complex_numbers_form_a_field_mul_assoc (-1 : ℂ) 2 (x * y)]
                          -- 14 行目: `complex_numbers_form_a_field` の積の結合律
    _ = x * x + (-1) * (2 * (x * y)) + y * y := by rw [complex_numbers_form_a_field_one_mul (y * y)]
                          -- 15 行目: `complex_numbers_form_a_field` の積の単位元
    _ = x * x + (-(2 * (x * y))) + y * y := by rw [det_neg_one_mul (2 * (x * y))]
                          -- 16 行目: `multiply_by_minus_one` を右辺から左辺へ
    _ = x * x - 2 * (x * y) + y * y := by rw [← sub_eq_add_neg]
                          -- 17 行目: `def_complex_difference` を右辺から左辺へ
    _ = x ^ 2 - 2 * (x * y) + y ^ 2 := by rw [square_of_complex_number_is_product x, square_of_complex_number_is_product y]
                          -- 18 行目: `square_of_complex_number_is_product` の `z^2 = zz` を 2 箇所へ右辺から左辺へ

/-- **人手証明 `det_A_general_theta` の第一の準備の `u^2 + v^2` の鎖の 3 行目が用いる `u + iv = e_+`**。
`real_cos_sin_and_pi_used_without_proof` の Euler の公式を右辺から左辺へ用いる。 -/
theorem complex_cos_add_I_mul_sin_chain (θ : ℝ) :
    (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) = Complex.exp (Complex.I * (θ : ℂ)) :=
  (imported_real_euler θ).symm
                          -- `real_cos_sin_and_pi_used_without_proof` の Euler の公式を右辺から左辺へ

/-- **人手証明 `det_A_general_theta` の第一の準備の `u^2 + v^2 = 1_ℂ`**（人手の 5 行）。 -/
theorem cos_sq_add_sin_sq_complex_chain (θ : ℝ) :
    (Real.cos θ : ℂ) ^ 2 + (Real.sin θ : ℂ) ^ 2 = 1 :=
  calc (Real.cos θ : ℂ) ^ 2 + (Real.sin θ : ℂ) ^ 2
      = ((Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ))
          * ((Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ)) :=
        (complex_sub_I_mul_mul_add_I_mul _ _).symm
                          -- 1 行目: 上の `(x - iy)(x + iy) = x^2 + y^2` を `x = u, y = v` で右辺から左辺へ
    _ = Complex.exp (-(Complex.I * (θ : ℂ))) * ((Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ)) := by
        rw [exp_neg_I_mul_real_eq_cos_sub_I_mul_sin θ]
                          -- 2 行目: `exp_of_negative_i_real_as_cos_minus_i_sin` を右辺から左辺へ
    _ = Complex.exp (-(Complex.I * (θ : ℂ))) * Complex.exp (Complex.I * (θ : ℂ)) := by
        rw [complex_cos_add_I_mul_sin_chain θ]
                          -- 3 行目: `real_cos_sin_and_pi_used_without_proof` の Euler の公式を右辺から左辺へ（`complex_cos_add_I_mul_sin_chain`）
    _ = Complex.exp (Complex.I * (θ : ℂ)) * Complex.exp (-(Complex.I * (θ : ℂ))) := complex_numbers_form_a_field_mul_comm _ _
                          -- 4 行目: `complex_numbers_form_a_field` の積の可換律
    _ = 1 := exp_I_mul_exp_neg_I_mul θ
                          -- 5 行目: 上の `e_+e_- = 1_ℂ`（`exp_I_mul_exp_neg_I_mul`）

/-- `a - b - c = a - c - b`（和の結合律・可換律を対の成分ごとに）。 -/
private theorem complex_sub_sub_swap (a b c : ℂ) : a - b - c = a - c - b := by
  complex_by_components

/-- `a + b - c = a - c + b`（和の結合律・可換律を対の成分ごとに）。 -/
private theorem complex_add_sub_swap (a b c : ℂ) : a + b - c = a - c + b := by
  complex_by_components

/-- **人手証明 `det_A_general_theta` の第二の準備の `γ_2(θ)` の鎖**（人手の 3 行）:
`γ_2(θ) = i e_+ s_2^*(a_0 - iv)`。`a_0 := c_1u - s_1c_2` は、人手の前置きの読み（実数の和・差・積の像は像の和・差・積）の
とおり、`ℂ` へ埋めた `c_1, u, s_1, c_2` の式で書き、定義を仮定 `ha` で受ける。 -/
theorem gamma2_a0_form (K : IsingConst) (θ : ℝ) (a₀ : ℂ)
    (ha : a₀ = (K.c1 : ℂ) * (Real.cos θ : ℂ) - (K.s1 : ℂ) * (K.c2 : ℂ)) :
    gamma2 K θ
      = Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (K.s2star : ℂ) * (a₀ - Complex.I * (Real.sin θ : ℂ)) :=
  calc gamma2 K θ
      = Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (K.s2star : ℂ)
          * ((K.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (K.s1 : ℂ) * (K.c2 : ℂ)) := rfl
                          -- 1 行目: `def_gamma1_gamma2_of_theta`
    _ = Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (K.s2star : ℂ)
          * (((K.c1 : ℂ) * (Real.cos θ : ℂ) - (K.s1 : ℂ) * (K.c2 : ℂ)) - Complex.I * (Real.sin θ : ℂ)) := by
        rw [complex_sub_sub_swap]
                          -- 2 行目: `complex_numbers_form_a_field` の和の結合律・可換律
                          -- （差は `def_complex_difference` の `z + (-w)`。`complex_sub_sub_swap` は `a - b - c = a - c - b`）
    _ = Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (K.s2star : ℂ) * (a₀ - Complex.I * (Real.sin θ : ℂ)) := by
        rw [← ha]
                          -- 3 行目: `a_0` の定義（`ha` を右辺から左辺へ）

/-- **人手証明 `det_A_general_theta` の第二の準備の `γ_2(-θ)` の鎖**（人手の 9 行）:
`γ_2(-θ) = i e_- s_2^*(a_0 + iv)`。`A(θ)_{2,1}` の積は `def_A_theta` の読みのとおり左から括る
（Lean の `-Complex.I * e * s * P` は `(((-I) * e) * s) * P`）。人手の `(-x)y = -(xy)`（`negation_times_complex_is_negation_of_product_in_cc`）は
具体版 `neg_mul_eq_neg_mul_complex` で 1 回ずつ受ける。 -/
theorem gamma2_neg_a0_form (K : IsingConst) (θ : ℝ) (a₀ : ℂ)
    (ha : a₀ = (K.c1 : ℂ) * (Real.cos θ : ℂ) - (K.s1 : ℂ) * (K.c2 : ℂ)) :
    gamma2 K (-θ)
      = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (K.s2star : ℂ) * (a₀ + Complex.I * (Real.sin θ : ℂ)) :=
  calc gamma2 K (-θ)
      = -(-gamma2 K (-θ)) := (complex_neg_neg_chain _).symm
                          -- 1 行目: 上の `-(-z) = z`（`complex_neg_neg_chain`）を右辺から左辺へ
    _ = -(AMat K θ 1 0) := by rw [AMat_two_one_eq_neg_gamma2_neg]
                          -- 2 行目: `def_gamma1_gamma2_of_theta` の `(2,1)` 成分（`AMat_two_one_eq_neg_gamma2_neg` を右辺から左辺へ）
    _ = -((-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (K.s2star : ℂ)
          * ((K.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (K.s1 : ℂ) * (K.c2 : ℂ))) := rfl
                          -- 3 行目: `def_A_theta` の `(2,1)` 成分
    _ = -((-(Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))))) * (K.s2star : ℂ)
          * ((K.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (K.s1 : ℂ) * (K.c2 : ℂ))) := by
        rw [neg_I_mul_eq_neg_of_I_mul]
                          -- 4 行目: `negative_i_times_complex_is_negation_of_i_times`（`z → e_-`）
    _ = -((-(Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (K.s2star : ℂ)))
          * ((K.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (K.s1 : ℂ) * (K.c2 : ℂ))) := by
        rw [neg_mul_eq_neg_mul_complex (Complex.I * Complex.exp (-(Complex.I * (θ : ℂ)))) (K.s2star : ℂ)]
                          -- 5 行目: `negation_times_complex_is_negation_of_product_in_cc`（`x → ie_-`, `y → s_2^*`）
    _ = -(-(Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (K.s2star : ℂ)
          * ((K.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (K.s1 : ℂ) * (K.c2 : ℂ)))) := by
        rw [neg_mul_eq_neg_mul_complex (Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (K.s2star : ℂ))]
                          -- 6 行目: `negation_times_complex_is_negation_of_product_in_cc`（`x → (ie_-)s_2^*`, `y → c_1u + iv - s_1c_2`）
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (K.s2star : ℂ)
          * ((K.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (K.s1 : ℂ) * (K.c2 : ℂ)) :=
        complex_neg_neg_chain _
                          -- 7 行目: 上の `-(-z) = z`（`complex_neg_neg_chain`）
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (K.s2star : ℂ)
          * (((K.c1 : ℂ) * (Real.cos θ : ℂ) - (K.s1 : ℂ) * (K.c2 : ℂ)) + Complex.I * (Real.sin θ : ℂ)) := by
        rw [complex_add_sub_swap]
                          -- 8 行目: `complex_numbers_form_a_field` の和の結合律・可換律
                          -- （差は `def_complex_difference` の `z + (-w)`。`complex_add_sub_swap` は `a + b - c = a - c + b`）
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (K.s2star : ℂ) * (a₀ + Complex.I * (Real.sin θ : ℂ)) := by
        rw [← ha]
                          -- 9 行目: `a_0` の定義（`ha` を右辺から左辺へ）

/-- **人手証明 `det_A_general_theta` の第二の準備の `γ_2(θ)γ_2(-θ)` の鎖**（人手の 10 行）:
`γ_2(θ)γ_2(-θ) = -((s_2^*)^2(a_0^2 + v^2))`。`a_0` は `gamma2_a0_form` と同じく定義を仮定 `ha` で受ける。 -/
theorem gamma2_mul_gamma2_neg_sin_form (K : IsingConst) (θ : ℝ) (a₀ : ℂ)
    (ha : a₀ = (K.c1 : ℂ) * (Real.cos θ : ℂ) - (K.s1 : ℂ) * (K.c2 : ℂ)) :
    gamma2 K θ * gamma2 K (-θ)
      = -((K.s2star : ℂ) ^ 2 * (a₀ ^ 2 + (Real.sin θ : ℂ) ^ 2)) := by
  set v : ℂ := (Real.sin θ : ℂ)
  set ep : ℂ := Complex.exp (Complex.I * (θ : ℂ)) with hep
  set em : ℂ := Complex.exp (-(Complex.I * (θ : ℂ))) with hem
  set s : ℂ := (K.s2star : ℂ)
  calc gamma2 K θ * gamma2 K (-θ)
      = (Complex.I * ep * s * (a₀ - Complex.I * v)) * gamma2 K (-θ) := by
        rw [gamma2_a0_form K θ a₀ ha]
                          -- 1 行目: 上の `γ_2(θ)` の表示（`gamma2_a0_form`）
    _ = (Complex.I * ep * s * (a₀ - Complex.I * v)) * (Complex.I * em * s * (a₀ + Complex.I * v)) := by
        rw [gamma2_neg_a0_form K θ a₀ ha]
                          -- 2 行目: 上の `γ_2(-θ)` の表示（`gamma2_neg_a0_form`）
    _ = (Complex.I * Complex.I) * (ep * em) * (s * s) * ((a₀ - Complex.I * v) * (a₀ + Complex.I * v)) := by
        rw [complex_numbers_form_a_field_mul_assoc (Complex.I * ep * s) (a₀ - Complex.I * v) ((Complex.I * em * s) * (a₀ + Complex.I * v)), ← complex_numbers_form_a_field_mul_assoc (a₀ - Complex.I * v) (Complex.I * em * s) (a₀ + Complex.I * v), complex_numbers_form_a_field_mul_comm (a₀ - Complex.I * v) (Complex.I * em * s), complex_numbers_form_a_field_mul_assoc (Complex.I * em * s) (a₀ - Complex.I * v) (a₀ + Complex.I * v), ← complex_numbers_form_a_field_mul_assoc (Complex.I * ep * s) (Complex.I * em * s) ((a₀ - Complex.I * v) * (a₀ + Complex.I * v)),
          complex_numbers_form_a_field_mul_assoc (Complex.I * ep) s ((Complex.I * em) * s), ← complex_numbers_form_a_field_mul_assoc s (Complex.I * em) s, complex_numbers_form_a_field_mul_comm s (Complex.I * em), complex_numbers_form_a_field_mul_assoc (Complex.I * em) s s, ← complex_numbers_form_a_field_mul_assoc (Complex.I * ep) (Complex.I * em) (s * s),
          complex_numbers_form_a_field_mul_assoc Complex.I ep (Complex.I * em), ← complex_numbers_form_a_field_mul_assoc ep Complex.I em, complex_numbers_form_a_field_mul_comm ep Complex.I, complex_numbers_form_a_field_mul_assoc Complex.I ep em, ← complex_numbers_form_a_field_mul_assoc Complex.I Complex.I (ep * em)]
                          -- 3 行目: `complex_numbers_form_a_field` の積の結合律・可換律
    _ = (-1) * (ep * em) * (s * s) * ((a₀ - Complex.I * v) * (a₀ + Complex.I * v)) := by
        rw [complex_I_mul_I_chain]
                          -- 4 行目: 上の `ii = -1_ℂ`（`complex_I_mul_I_chain`）
    _ = (-1) * 1 * (s * s) * ((a₀ - Complex.I * v) * (a₀ + Complex.I * v)) := by
        rw [hep, hem, exp_I_mul_exp_neg_I_mul]
                          -- 5 行目: 上の `e_+e_- = 1_ℂ`（`exp_I_mul_exp_neg_I_mul`）
    _ = (-1) * (s * s) * ((a₀ - Complex.I * v) * (a₀ + Complex.I * v)) := by rw [complex_numbers_form_a_field_mul_one (-1 : ℂ)]
                          -- 6 行目: `complex_numbers_form_a_field` の積の単位元
    _ = (-1) * (s * s) * (a₀ ^ 2 + v ^ 2) := by rw [complex_sub_I_mul_mul_add_I_mul]
                          -- 7 行目: 上の `(x - iy)(x + iy) = x^2 + y^2` を `x = a_0, y = v` で
    _ = (-1) * ((s * s) * (a₀ ^ 2 + v ^ 2)) := complex_numbers_form_a_field_mul_assoc _ _ _
                          -- 8 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (-1) * (s ^ 2 * (a₀ ^ 2 + v ^ 2)) := by rw [← square_of_complex_number_is_product s]
                          -- 9 行目: `square_of_complex_number_is_product` の `z^2 = zz` を右辺から左辺へ
    _ = -(s ^ 2 * (a₀ ^ 2 + v ^ 2)) := det_neg_one_mul _
                          -- 10 行目: `multiply_by_minus_one`

end Ising2D.DetAGeneralTheta
