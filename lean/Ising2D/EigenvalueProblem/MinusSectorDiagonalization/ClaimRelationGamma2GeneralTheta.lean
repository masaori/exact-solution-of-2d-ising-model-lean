/-
本文 `relation_of_gamma_2_general_theta` と
`relation_of_gamma_2_nonzero_general_theta` の具体版。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRelationGamma2TildeAllParts
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

open Real

/-- `a + b = a + c` ならば `b = c`（対の成分ごとに実数の移項）。 -/
private theorem complex_add_left_cancel_by_components {a b c : ℂ} (h : a + b = a + c) : b = c :=
  Complex.ext (add_left_cancel (congrArg Complex.re h)) (add_left_cancel (congrArg Complex.im h))

private theorem complex_zero_mul_from_field (z : ℂ) : (0 : ℂ) * z = 0 := by
  have h : (0 : ℂ) * z + 0 * z = 0 * z + 0 := by
    calc
      (0 : ℂ) * z + 0 * z = (0 + 0) * z :=
        (complex_numbers_form_a_field_add_mul 0 0 z).symm
      _ = 0 * z := by rw [complex_numbers_form_a_field_add_zero]
      _ = 0 * z + 0 := (complex_numbers_form_a_field_add_zero _).symm
  exact complex_add_left_cancel_by_components h

private theorem complex_neg_mul_from_field (x y : ℂ) : (-x) * y = -(x * y) := by
  have h₁ : x * y + (-x) * y = 0 := by
    calc
      x * y + (-x) * y = (x + -x) * y :=
        (complex_numbers_form_a_field_add_mul x (-x) y).symm
      _ = 0 * y := by rw [complex_numbers_form_a_field_add_neg]
      _ = 0 := complex_zero_mul_from_field y
  have h₂ : x * y + -(x * y) = 0 := complex_numbers_form_a_field_add_neg (x * y)
  exact complex_add_left_cancel_by_components (h₁.trans h₂.symm)

private theorem complex_double_neg_from_field (z : ℂ) : -(-z) = z := by
  have h₁ : -z + -(-z) = 0 := complex_numbers_form_a_field_add_neg (-z)
  have h₂ : -z + z = 0 := by
    rw [complex_numbers_form_a_field_add_comm]
    exact complex_numbers_form_a_field_add_neg z
  exact complex_add_left_cancel_by_components (h₁.trans h₂.symm)

private theorem real_zero_mul_from_field (a : ℝ) : (0 : ℝ) * a = 0 := by
  have h : (0 : ℝ) * a + 0 * a = 0 * a + 0 := by
    calc
      (0 : ℝ) * a + 0 * a = (0 + 0) * a := (add_mul 0 0 a).symm
      _ = 0 * a := by rw [add_zero]
      _ = 0 * a + 0 := (add_zero _).symm
  exact add_left_cancel h

private theorem real_minus_one_mul_from_field (a : ℝ) : (-1) * a = -a := by
  calc
    (-1) * a = (-1) * a + 0 := (add_zero _).symm
    _ = (-1) * a + (a + -a) := by rw [add_neg_cancel]
    _ = ((-1) * a + a) + -a := (add_assoc _ _ _).symm
    _ = ((-1) * a + 1 * a) + -a := by rw [one_mul]
    _ = ((-1) + 1) * a + -a := by rw [add_mul]
    _ = (1 + -1) * a + -a := by rw [add_comm (-1 : ℝ) 1]
    _ = 0 * a + -a := by rw [add_neg_cancel]
    _ = 0 + -a := by rw [real_zero_mul_from_field]
    _ = -a + 0 := add_comm _ _
    _ = -a := add_zero _

private theorem real_double_neg_from_field (a : ℝ) : -(-a) = a := by
  have h₁ : -a + -(-a) = 0 := add_neg_cancel (-a)
  have h₂ : -a + a = 0 := by rw [add_comm]; exact add_neg_cancel a
  exact add_left_cancel (h₁.trans h₂.symm)

private theorem gamma2_neg_minus_general_theta (P : IsingParam) (θ : ℝ) :
    gamma2 P.const (-θ) = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
      ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) -
        (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) :=
  calc gamma2 P.const (-θ)
      = Complex.I * Complex.exp (Complex.I * ((-θ : ℝ) : ℂ)) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos (-θ) : ℂ) - Complex.I * (Real.sin (-θ) : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) :=
        rfl                                       -- 1 行目: `def_gamma1_gamma2_of_theta` を `-θ ∈ ℝ` に適用
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos (-θ) : ℂ) - Complex.I * (Real.sin (-θ) : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [I_mul_real_neg_eq_neg_I_mul]          -- 2 行目: `i_times_negated_real_is_negation_of_i_times`
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin (-θ) : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [imported_real_cos_neg]             -- 3 行目: `real_cos_sin_and_pi_used_without_proof` の余弦の偶性
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (-(Real.sin θ : ℂ)) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [imported_real_sin_neg, Complex.ofReal_neg] -- 4 行目: `real_cos_sin_and_pi_used_without_proof` の正弦の奇性
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - (-(Complex.I * (Real.sin θ : ℂ))) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [← Complex.ofReal_neg, I_mul_real_neg_eq_neg_I_mul] -- 5 行目: `i_times_negated_real_is_negation_of_i_times`
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        congr 1
        change (_ + -(-(Complex.I * (Real.sin θ : ℂ)))) - _ = (_ + Complex.I * (Real.sin θ : ℂ)) - _
        rw [complex_double_neg_from_field]       -- 6 行目: ℂ の体の演算律


private theorem conj_I_eq_neg_I_minus_general_theta : star Complex.I = -Complex.I :=
  calc star Complex.I
      = star (⟨0, 1⟩ : ℂ) := rfl       -- 1 行目: `def_imaginary_unit` の `i := (0,1)`
    _ = (⟨0, -1⟩ : ℂ) := complex_star_mk _ _
                                                  -- 2 行目: `def_complex_conjugate`
    _ = (⟨0, (-1) * 1⟩ : ℂ) := by rw [mul_one]    -- 3 行目: `1` は `ℝ` の乗法の単位元 `x * 1 = x`（`x → -1`）を右辺から左辺へ
    _ = (⟨0, (-1) * 1 + 0⟩ : ℂ) := by rw [add_zero]
                                                  -- 4 行目: `0` は `ℝ` の加法の単位元 `x + 0 = x`（`x → (-1) * 1`）を右辺から左辺へ
    _ = (⟨0 - 0, (-1) * 1 + 0⟩ : ℂ) := by rw [real_minus_zero_is_self 0]
                                                  -- 5 行目: `real_minus_zero_is_self`（`a → 0`）を右辺から左辺へ
    _ = (⟨(-1) * 0 - 0, (-1) * 1 + 0 * 0⟩ : ℂ) := by
        rw [real_times_zero_is_zero (-1), real_times_zero_is_zero 0]
                                                  -- 6 行目: `real_times_zero_is_zero` を 2 箇所へ（`x → -1, 0`）右辺から左辺へ
    _ = (⟨(-1) * 0 - 0 * 1, (-1) * 1 + 0 * 0⟩ : ℂ) := by rw [real_zero_times_is_zero 1]
                                                  -- 7 行目: `real_zero_times_is_zero`（`x → 1`）を右辺から左辺へ
    _ = (⟨-1, 0⟩ : ℂ) * (⟨0, 1⟩ : ℂ) := rfl      -- 8 行目: `definition_of_cc` の積
    _ = ((-1 : ℝ) : ℂ) * (⟨0, 1⟩ : ℂ) := rfl     -- 9 行目: `inclusion_rr_to_cc` の `(-1)_ℂ = (-1,0)`
    _ = (-1 : ℂ) * (⟨0, 1⟩ : ℂ) := by
        rw [Complex.ofReal_neg, Complex.ofReal_one] -- `(-1)_ℂ` を `-1_ℂ` と書く（`inclusion_rr_to_cc` の略記）
    _ = (-1 : ℂ) * Complex.I := rfl               -- 10 行目: `def_imaginary_unit` の `i := (0,1)`
    _ = -Complex.I := by
        rw [complex_neg_eq_ofReal_neg_one_mul Complex.I, Complex.ofReal_neg,
          Complex.ofReal_one]                     -- 11 行目: `multiply_by_minus_one`


private theorem conj_exp_I_mul_real_minus_general_theta (θ : ℝ) :
    star (Complex.exp (Complex.I * (θ : ℂ))) = Complex.exp (-(Complex.I * (θ : ℂ))) :=
  calc star (Complex.exp (Complex.I * (θ : ℂ)))
      = star (((Real.cos θ : ℝ) : ℂ) + Complex.I * ((Real.sin θ : ℝ) : ℂ)) := by
        rw [imported_real_euler]
                                                                   -- 1 行目: `real_cos_sin_and_pi_used_without_proof` の Euler の公式
    _ = star ((Real.cos θ : ℝ) : ℂ) + star (Complex.I * ((Real.sin θ : ℝ) : ℂ)) := by
        rw [complex_conjugate_of_sum_two]         -- 2 行目: `complex_conjugate_of_sum` を `m = 2` で
    _ = star ((Real.cos θ : ℝ) : ℂ)
          + star Complex.I * star ((Real.sin θ : ℝ) : ℂ) := by
        rw [complex_conjugate_of_product_eq]      -- 3 行目: `complex_conjugate_of_product`
    _ = ((Real.cos θ : ℝ) : ℂ) + star Complex.I * ((Real.sin θ : ℝ) : ℂ) := by
        rw [complex_conjugate_of_real_inclusion (Real.cos θ), complex_conjugate_of_real_inclusion (Real.sin θ)]
                                                  -- 4 行目: `complex_conjugate_of_real_inclusion` を 2 箇所へ
    _ = ((Real.cos θ : ℝ) : ℂ) + (-Complex.I) * ((Real.sin θ : ℝ) : ℂ) := by
        rw [conj_I_eq_neg_I_minus_general_theta]                      -- 5 行目: 上の `\bar i = -i`
    _ = ((Real.cos θ : ℝ) : ℂ) + -(Complex.I * ((Real.sin θ : ℝ) : ℂ)) := by
        rw [complex_neg_mul_from_field]          -- 6 行目: ℂ の体の演算律
    _ = ((Real.cos θ : ℝ) : ℂ) - Complex.I * ((Real.sin θ : ℝ) : ℂ) := by
        rw [← sub_eq_add_neg]                     -- 7 行目: `def_complex_difference` を右辺から左辺へ
    _ = Complex.exp (-(Complex.I * (θ : ℂ))) :=
        (exp_neg_I_mul_real_eq_cos_sub_I_mul_sin θ).symm
                                                  -- 8 行目: `exp_of_negative_i_real_as_cos_minus_i_sin`


private theorem conj_gamma2_minus_general_theta (P : IsingParam) (θ : ℝ) :
    star (gamma2 P.const θ) = -gamma2 P.const (-θ) :=
  calc star (gamma2 P.const θ)
      = star (Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ))) :=
        rfl                                       -- 1 行目: `def_gamma1_gamma2_of_theta`
    _ = star (Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (P.const.s2star : ℂ)) *
          star
            ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_conjugate_of_product_eq]      -- 2 行目: `complex_conjugate_of_product`
    _ = star (Complex.I * Complex.exp (Complex.I * (θ : ℂ))) * star (P.const.s2star : ℂ) *
          star
            ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_conjugate_of_product_eq (Complex.I * Complex.exp (Complex.I * (θ : ℂ)))]
                                                  -- 3 行目: `complex_conjugate_of_product`
    _ = star Complex.I * star (Complex.exp (Complex.I * (θ : ℂ))) *
          star (P.const.s2star : ℂ) *
          star
            ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_conjugate_of_product_eq Complex.I (Complex.exp (Complex.I * (θ : ℂ)))]
                                                  -- 4 行目: `complex_conjugate_of_product`
    _ = (-Complex.I) * star (Complex.exp (Complex.I * (θ : ℂ))) *
          star (P.const.s2star : ℂ) *
          star
            ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [conj_I_eq_neg_I_minus_general_theta]                      -- 5 行目: 上の `\bar i = -i`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * star (P.const.s2star : ℂ) *
          star
            ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [conj_exp_I_mul_real_minus_general_theta]                  -- 6 行目: 上の `\overline{exp(iθ)} = exp(-iθ)`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          star
            ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_conjugate_of_real_inclusion P.const.s2star]         -- 7 行目: `complex_conjugate_of_real_inclusion`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          (star ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ))
            - star ((P.const.s1 : ℂ) * (P.const.c2 : ℂ))) := by
        rw [complex_conjugate_of_difference_eq]   -- 8 行目: `complex_conjugate_of_difference`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          (star ((P.const.c1 : ℂ) * (Real.cos θ : ℂ)) - star (Complex.I * (Real.sin θ : ℂ))
            - star ((P.const.s1 : ℂ) * (P.const.c2 : ℂ))) := by
        rw [complex_conjugate_of_difference_eq ((P.const.c1 : ℂ) * (Real.cos θ : ℂ))]
                                                  -- 9 行目: `complex_conjugate_of_difference`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          (star ((P.const.c1 : ℂ) * (Real.cos θ : ℂ))
            - star Complex.I * star (Real.sin θ : ℂ)
            - star ((P.const.s1 : ℂ) * (P.const.c2 : ℂ))) := by
        rw [complex_conjugate_of_product_eq Complex.I] -- 10 行目: `complex_conjugate_of_product`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - star Complex.I * (Real.sin θ : ℂ)
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [conj_real_inclusion_mul P.const.c1 (Real.cos θ), complex_conjugate_of_real_inclusion (Real.sin θ),
          conj_real_inclusion_mul P.const.s1 P.const.c2]      -- 11 行目: `complex_conjugate_of_real_inclusion` を 3 箇所へ
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - (-Complex.I) * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [conj_I_eq_neg_I_minus_general_theta]                      -- 12 行目: 上の `\bar i = -i`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - (-(Complex.I * (Real.sin θ : ℂ))) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_neg_mul_from_field Complex.I (Real.sin θ : ℂ)]   -- 13 行目: ℂ の体の演算律
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        congr 1
        change (_ + -(-(Complex.I * (Real.sin θ : ℂ)))) - _ = (_ + Complex.I * (Real.sin θ : ℂ)) - _
        rw [complex_double_neg_from_field]       -- 14 行目: ℂ の体の演算律
    _ = (-(Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_neg_mul_from_field Complex.I (Complex.exp (-(Complex.I * (θ : ℂ))))]
                                                  -- 15 行目: ℂ で `(-x)y = -(xy)`（`x → i`, `y → exp(-iθ)`）
    _ = (-(Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ))) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_neg_mul_from_field (Complex.I * Complex.exp (-(Complex.I * (θ : ℂ)))) (P.const.s2star : ℂ)]
                                                  -- 16 行目: ℂ で `(-x)y = -(xy)`（`x → i exp(-iθ)`, `y → s_2^*`）
    _ = -(Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ))) := by
        rw [complex_neg_mul_from_field]          -- 17 行目: ℂ の体の演算律
    _ = -gamma2 P.const (-θ) := by
        rw [gamma2_neg_minus_general_theta P θ]                           -- 18 行目: 上の `γ_2(-θ)` の表示（「第三に」）


/-- 本文 `relation_of_gamma_2_general_theta` の二つの等式。 -/
theorem relation_of_gamma_2_general_theta (P : IsingParam) (θ : ℝ) :
    gamma2 P.const (-θ) = -star (gamma2 P.const θ) ∧
    gamma2 P.const θ * gamma2 P.const (-θ) =
      ((-(absGamma2 P.const θ ^ 2) : ℝ) : ℂ) := by
  have hfirst : gamma2 P.const (-θ) = -star (gamma2 P.const θ) := by
    calc
      gamma2 P.const (-θ) = -(-gamma2 P.const (-θ)) := (complex_double_neg_from_field _).symm
      _ = -star (gamma2 P.const θ) := by
        rw [conj_gamma2_minus_general_theta P θ]
  constructor
  · exact hfirst
  · calc
      gamma2 P.const θ * gamma2 P.const (-θ)
          = gamma2 P.const θ * (-star (gamma2 P.const θ)) := by
            rw [hfirst]
      _ = gamma2 P.const θ * (((-1 : ℝ) : ℂ) * star (gamma2 P.const θ)) := by
            rw [complex_neg_eq_ofReal_neg_one_mul]
      _ = (gamma2 P.const θ * ((-1 : ℝ) : ℂ)) * star (gamma2 P.const θ) :=
            (complex_numbers_form_a_field_mul_assoc _ _ _).symm
      _ = (((-1 : ℝ) : ℂ) * gamma2 P.const θ) * star (gamma2 P.const θ) := by
            rw [complex_numbers_form_a_field_mul_comm (gamma2 P.const θ) ((-1 : ℝ) : ℂ)]
      _ = ((-1 : ℝ) : ℂ) * (gamma2 P.const θ * star (gamma2 P.const θ)) :=
            complex_numbers_form_a_field_mul_assoc _ _ _
      _ = ((-1 : ℝ) : ℂ) * (star (gamma2 P.const θ) * gamma2 P.const θ) := by
            rw [complex_numbers_form_a_field_mul_comm (gamma2 P.const θ)]
      _ = ((-1 : ℝ) : ℂ) * ((absGamma2 P.const θ ^ 2 : ℝ) : ℂ) := by
            rw [complex_conjugate_times_self (gamma2 P.const θ)]
            rfl
      _ = (((-1) * absGamma2 P.const θ ^ 2 : ℝ) : ℂ) :=
            real_inclusion_mul (-1) (absGamma2 P.const θ ^ 2)
      _ = ((-(absGamma2 P.const θ ^ 2) : ℝ) : ℂ) := by rw [real_minus_one_mul_from_field]

/-- 本文 `relation_of_gamma_2_nonzero_general_theta` の絶対値の正値性と非零性。 -/
theorem relation_of_gamma_2_nonzero_general_theta (P : IsingParam) (θ : ℝ)
    (hγ : gamma2 P.const θ ≠ 0) :
    0 < absGamma2 P.const θ ∧ gamma2 P.const (-θ) ≠ 0 := by
  have hnonneg : 0 ≤ absGamma2 P.const θ := absGamma2_nonneg P.const θ
  have hne : absGamma2 P.const θ ≠ 0 := by
    intro h
    apply hγ
    have hn : ‖gamma2 P.const θ‖ = 0 := by
      rw [Complex.norm_def]
      exact h
    exact (abs_basic_properties_eq_zero_iff (gamma2 P.const θ)).1 hn
  have hr : 0 < absGamma2 P.const θ := lt_of_le_of_ne hnonneg (Ne.symm hne)
  have hminus : gamma2 P.const (-θ) ≠ 0 := by
    intro hzero
    apply hγ
    let x : ℝ := (gamma2 P.const θ).re
    let y : ℝ := (gamma2 P.const θ).im
    have hxy : gamma2 P.const θ = (⟨x, y⟩ : ℂ) := by
      apply Complex.ext <;> rfl
    calc gamma2 P.const θ
        = (⟨x, y⟩ : ℂ) := hxy
      _ = (⟨x, -(-y)⟩ : ℂ) := by rw [real_double_neg_from_field]
      _ = star (⟨x, -y⟩ : ℂ) := by rw [complex_star_mk]
      _ = star (star (⟨x, y⟩ : ℂ)) :=
            congrArg star (complex_star_mk x y).symm
      _ = star (star (gamma2 P.const θ)) := by rw [hxy]
      _ = star (-gamma2 P.const (-θ)) := by
          have hstar : -gamma2 P.const (-θ) = star (gamma2 P.const θ) := by
            calc
              -gamma2 P.const (-θ) = -(-star (gamma2 P.const θ)) :=
                congrArg Neg.neg (relation_of_gamma_2_general_theta P θ).1
              _ = star (gamma2 P.const θ) := complex_double_neg_from_field _
          rw [hstar]
      _ = star (-(0 : ℂ)) := by rw [hzero]
      _ = star (((-1 : ℝ) : ℂ) * (0 : ℂ)) := by
          rw [complex_neg_eq_ofReal_neg_one_mul]
      _ = star (0 : ℂ) := by rw [complex_times_zero_is_zero]
      _ = 0 := complex_conjugate_of_real_inclusion 0
  exact ⟨hr, hminus⟩

end Ising2D
