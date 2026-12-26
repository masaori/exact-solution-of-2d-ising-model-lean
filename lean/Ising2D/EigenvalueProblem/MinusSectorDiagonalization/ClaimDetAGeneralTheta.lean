/-
本文 `det_A_general_theta` の二つの等式の具体版。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimRelationGamma2GeneralTheta
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimDetAGeneralThetaPreparations
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationTimesNegationIsProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

open DetAGeneralTheta

/-- `inclusion_rr_to_cc` の略記 `-1_ℂ = (-1_ℝ)_ℂ`。 -/
private theorem det_main_neg_one_eq_ofReal_neg_one :
    (-1 : ℂ) = ((-1 : ℝ) : ℂ) :=
  (complex_neg_eq_ofReal_neg_one_mul 1).trans (complex_numbers_form_a_field_mul_one _)

/-- `multiply_by_minus_one` を Lean の `(-1 : ℂ)` で読む。 -/
private theorem det_main_neg_one_mul (z : ℂ) : (-1 : ℂ) * z = -z :=
  (congrArg (· * z) det_main_neg_one_eq_ofReal_neg_one).trans
    (complex_neg_eq_ofReal_neg_one_mul z).symm

/-- 積の結合律・可換律による因子の並べ替え `z(wu) = w(zu)`。 -/
private theorem det_main_mul_left_comm (z w u : ℂ) : z * (w * u) = w * (z * u) := by
  rw [← complex_numbers_form_a_field_mul_assoc, complex_numbers_form_a_field_mul_comm z w,
    complex_numbers_form_a_field_mul_assoc]

/-- 和の結合律・可換律による項の並べ替え `z + (w + u) = w + (z + u)`。 -/
private theorem det_main_add_left_comm (z w u : ℂ) : z + (w + u) = w + (z + u) := by
  rw [← complex_numbers_form_a_field_add_assoc, complex_numbers_form_a_field_add_comm z w,
    complex_numbers_form_a_field_add_assoc]

private theorem gamma1_sq_add_gamma2_mul_chain_first_half_minus_general_theta (K : IsingConst) (θ : ℝ)
    (hdual : K.c2 * K.s2star = K.c2star) (a₀ : ℂ)
    (ha : a₀ = (K.c1 : ℂ) * (Real.cos θ : ℂ) - (K.s1 : ℂ) * (K.c2 : ℂ)) :
    gamma1 K θ ^ 2 + gamma2 K θ * gamma2 K (-θ)
      = (K.c1 : ℂ) ^ 2 * (K.c2star : ℂ) ^ 2
          - 2 * (K.c1 : ℂ) * (K.c2star : ℂ) * (K.s1 : ℂ) * (K.s2star : ℂ) * (Real.cos θ : ℂ)
          + (K.s1 : ℂ) ^ 2 * (K.s2star : ℂ) ^ 2 * (Real.cos θ : ℂ) ^ 2
          - (K.c1 : ℂ) ^ 2 * (K.s2star : ℂ) ^ 2 * (Real.cos θ : ℂ) ^ 2
          + 2 * (K.c1 : ℂ) * (K.c2star : ℂ) * (K.s1 : ℂ) * (K.s2star : ℂ) * (Real.cos θ : ℂ)
          - (K.s1 : ℂ) ^ 2 * (K.c2star : ℂ) ^ 2 - (K.s2star : ℂ) ^ 2
          + (K.s2star : ℂ) ^ 2 * (Real.cos θ : ℂ) ^ 2 := by
  have H3 : (K.c2 : ℂ) * (K.s2star : ℂ) = (K.c2star : ℂ) := c2_mul_s2star_inclusion K hdual
  have hv : (Real.sin θ : ℂ) ^ 2 = 1 - (Real.cos θ : ℂ) ^ 2 :=
    by
      rw [← cos_sq_add_sin_sq_complex_chain θ]; complex_by_components   -- `u^2 + v^2 = 1_ℂ` を移項
  set c₁ : ℂ := (K.c1 : ℂ)
  set s₁ : ℂ := (K.s1 : ℂ)
  set c₂ : ℂ := (K.c2 : ℂ)
  set c₂' : ℂ := (K.c2star : ℂ)
  set s₂' : ℂ := (K.s2star : ℂ)
  set u : ℂ := (Real.cos θ : ℂ)
  set v : ℂ := (Real.sin θ : ℂ)
  have hsq_s2star_term : 2 * c₁ * s₁ * c₂ * s₂' ^ 2 * u = 2 * c₁ * s₁ * c₂ * (s₂' * s₂') * u := by rw [square_of_complex_number_is_product s₂']
  have hsq_c2_s2star_term : s₁ ^ 2 * c₂ ^ 2 * s₂' ^ 2 = s₁ ^ 2 * (c₂ * c₂) * (s₂' * s₂') := by rw [square_of_complex_number_is_product c₂, square_of_complex_number_is_product s₂']
  calc gamma1 K θ ^ 2 + gamma2 K θ * gamma2 K (-θ)
      = (c₁ * c₂' - s₁ * s₂' * u) ^ 2 + gamma2 K θ * gamma2 K (-θ) := by
        rw [gamma1_eq_inclusion_form]
                          -- 1 行目: `def_gamma1_gamma2_of_theta`（`gamma1_eq_inclusion_form`）
    _ = (c₁ * c₂' - s₁ * s₂' * u) ^ 2 + -(s₂' ^ 2 * (a₀ ^ 2 + v ^ 2)) := by
        rw [gamma2_mul_gamma2_neg_sin_form K θ a₀ ha]
                          -- 2 行目: 上の `γ_2(θ)γ_2(-θ)` の鎖（`gamma2_mul_gamma2_neg_sin_form`）
    _ = (c₁ * c₂' - s₁ * s₂' * u) ^ 2 - s₂' ^ 2 * (a₀ ^ 2 + v ^ 2) := (complex_sub_eq_add_neg _ _).symm
                          -- 3 行目: `def_complex_difference` を右辺から左辺へ
    _ = (c₁ * c₂' - s₁ * s₂' * u) ^ 2 - s₂' ^ 2 * (a₀ ^ 2 + (1 - u ^ 2)) := by rw [hv]
                          -- 4 行目: 上の `u^2 + v^2 = 1_ℂ` を移項した `v^2 = 1 - u^2`
    _ = (c₁ * c₂' - s₁ * s₂' * u) ^ 2 - s₂' ^ 2 * (a₀ ^ 2 + (1 + -u ^ 2)) := by
        rw [complex_sub_eq_add_neg (1 : ℂ) (u ^ 2)]
                          -- 5 行目: `def_complex_difference`
    _ = (c₁ * c₂' - s₁ * s₂' * u) ^ 2 - s₂' ^ 2 * (a₀ ^ 2 + 1 + -u ^ 2) := by
        rw [← complex_numbers_form_a_field_add_assoc (a₀ ^ 2) 1 (-u ^ 2)]
                          -- 6 行目: `complex_numbers_form_a_field` の和の結合律
    _ = (c₁ * c₂' - s₁ * s₂' * u) ^ 2 - s₂' ^ 2 * (a₀ ^ 2 + 1 - u ^ 2) := by
        rw [← complex_sub_eq_add_neg (a₀ ^ 2 + 1) (u ^ 2)]
                          -- 7 行目: `def_complex_difference` を右辺から左辺へ
    _ = (c₁ * c₂' - s₁ * s₂' * u) ^ 2 - s₂' ^ 2 * ((c₁ * u - s₁ * c₂) ^ 2 + 1 - u ^ 2) := by
        rw [ha]
                          -- 8 行目: `a_0` の定義
    _ = (c₁ * c₂') ^ 2 - 2 * ((c₁ * c₂') * (s₁ * s₂' * u)) + (s₁ * s₂' * u) ^ 2
          - s₂' ^ 2 * ((c₁ * u) ^ 2 - 2 * ((c₁ * u) * (s₁ * c₂)) + (s₁ * c₂) ^ 2 + 1 - u ^ 2) := by
        rw [complex_sub_sq_chain (c₁ * c₂') (s₁ * s₂' * u), complex_sub_sq_chain (c₁ * u) (s₁ * c₂)]
                          -- 9 行目: 上の `(x - y)^2 = x^2 - 2_ℂ(xy) + y^2`（`complex_sub_sq_chain`）を 2 箇所へ
    _ = (c₁ * c₂') * (c₁ * c₂') - 2 * ((c₁ * c₂') * (s₁ * s₂' * u)) + (s₁ * s₂' * u) * (s₁ * s₂' * u)
          - (s₂' * s₂') * ((c₁ * u) * (c₁ * u) - 2 * ((c₁ * u) * (s₁ * c₂)) + (s₁ * c₂) * (s₁ * c₂)
              + 1 - u * u) := by
        simp only [square_of_complex_number_is_product]
                          -- 10 行目: `square_of_complex_number_is_product` の `z^2 = zz` を 6 箇所へ
    _ = (c₁ * c₁) * (c₂' * c₂') - 2 * c₁ * c₂' * s₁ * s₂' * u + (s₁ * s₁) * (s₂' * s₂') * (u * u)
          - (s₂' * s₂') * ((c₁ * c₁) * (u * u) - 2 * c₁ * s₁ * c₂ * u + (s₁ * s₁) * (c₂ * c₂)
              + 1 - u * u) := by
        simp only [complex_numbers_form_a_field_mul_assoc, complex_numbers_form_a_field_mul_comm, det_main_mul_left_comm]
                          -- 11 行目: `complex_numbers_form_a_field` の積の結合律・可換律
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          - s₂' ^ 2 * (c₁ ^ 2 * u ^ 2 - 2 * c₁ * s₁ * c₂ * u + s₁ ^ 2 * c₂ ^ 2 + 1 - u ^ 2) := by
        rw [← square_of_complex_number_is_product c₁, ← square_of_complex_number_is_product c₂', ← square_of_complex_number_is_product s₁, ← square_of_complex_number_is_product s₂', ← square_of_complex_number_is_product u, ← square_of_complex_number_is_product c₂]
                          -- 12 行目: `square_of_complex_number_is_product` の `z^2 = zz` を 11 箇所へ右辺から左辺へ
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          + -(s₂' ^ 2 * (c₁ ^ 2 * u ^ 2 - 2 * c₁ * s₁ * c₂ * u + s₁ ^ 2 * c₂ ^ 2 + 1 - u ^ 2)) :=
        complex_sub_eq_add_neg _ _
                          -- 13 行目: `def_complex_difference`
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          + -(s₂' ^ 2 * (c₁ ^ 2 * u ^ 2 + -(2 * c₁ * s₁ * c₂ * u) + s₁ ^ 2 * c₂ ^ 2 + 1 + -u ^ 2)) := by
        rw [complex_sub_eq_add_neg (c₁ ^ 2 * u ^ 2) (2 * c₁ * s₁ * c₂ * u),
          complex_sub_eq_add_neg (c₁ ^ 2 * u ^ 2 + -(2 * c₁ * s₁ * c₂ * u) + s₁ ^ 2 * c₂ ^ 2 + 1) (u ^ 2)]
                          -- 14 行目: `def_complex_difference` を 2 箇所へ
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          + (-1) * (s₂' ^ 2 * (c₁ ^ 2 * u ^ 2 + (-1) * (2 * c₁ * s₁ * c₂ * u) + s₁ ^ 2 * c₂ ^ 2 + 1
              + (-1) * u ^ 2)) := by
        simp only [det_main_neg_one_mul]
                          -- 15 行目: `multiply_by_minus_one` を 3 箇所へ（右辺の 3 つの `(-1)z` を `-z` に戻して一致させる）
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          + ((-1) * (s₂' ^ 2 * (c₁ ^ 2 * u ^ 2)) + (-1) * (s₂' ^ 2 * ((-1) * (2 * c₁ * s₁ * c₂ * u)))
              + (-1) * (s₂' ^ 2 * (s₁ ^ 2 * c₂ ^ 2)) + (-1) * (s₂' ^ 2 * 1)
              + (-1) * (s₂' ^ 2 * ((-1) * u ^ 2))) := by
        simp only [complex_numbers_form_a_field_mul_add]
                          -- 16 行目: `complex_numbers_form_a_field` の分配律
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          + (-1) * (s₂' ^ 2 * (c₁ ^ 2 * u ^ 2)) + (-1) * (s₂' ^ 2 * ((-1) * (2 * c₁ * s₁ * c₂ * u)))
          + (-1) * (s₂' ^ 2 * (s₁ ^ 2 * c₂ ^ 2)) + (-1) * (s₂' ^ 2 * 1)
          + (-1) * (s₂' ^ 2 * ((-1) * u ^ 2)) := by
        simp only [← complex_numbers_form_a_field_add_assoc]
                          -- 17 行目: `complex_numbers_form_a_field` の和の結合律
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          + (-1) * (c₁ ^ 2 * s₂' ^ 2 * u ^ 2) + ((-1) * (-1)) * (2 * c₁ * s₁ * c₂ * s₂' ^ 2 * u)
          + (-1) * (s₁ ^ 2 * c₂ ^ 2 * s₂' ^ 2) + (-1) * (s₂' ^ 2 * 1)
          + ((-1) * (-1)) * (s₂' ^ 2 * u ^ 2) := by
        simp only [complex_numbers_form_a_field_mul_assoc, complex_numbers_form_a_field_mul_comm, det_main_mul_left_comm]
                          -- 18 行目: `complex_numbers_form_a_field` の積の結合律・可換律
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          + (-1) * (c₁ ^ 2 * s₂' ^ 2 * u ^ 2) + ((-1) * (-1)) * (2 * c₁ * s₁ * c₂ * s₂' ^ 2 * u)
          + (-1) * (s₁ ^ 2 * c₂ ^ 2 * s₂' ^ 2) + (-1) * s₂' ^ 2
          + ((-1) * (-1)) * (s₂' ^ 2 * u ^ 2) := by
        rw [complex_numbers_form_a_field_mul_one (s₂' ^ 2)]
                          -- 19 行目: `complex_numbers_form_a_field` の積の単位元
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          + (-1) * (c₁ ^ 2 * s₂' ^ 2 * u ^ 2) + (((-1) * (-1) : ℝ) : ℂ) * (2 * c₁ * s₁ * c₂ * s₂' ^ 2 * u)
          + (-1) * (s₁ ^ 2 * c₂ ^ 2 * s₂' ^ 2) + (-1) * s₂' ^ 2
          + (((-1) * (-1) : ℝ) : ℂ) * (s₂' ^ 2 * u ^ 2) := by
        rw [← real_inclusion_mul (-1) (-1), ← det_main_neg_one_eq_ofReal_neg_one]
                          -- 20 行目: `real_inclusion_preserves_product` を 2 箇所へ（`-1_ℂ` は略記 `(-1)_ℂ`）
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          + (-1) * (c₁ ^ 2 * s₂' ^ 2 * u ^ 2) + 1 * (2 * c₁ * s₁ * c₂ * s₂' ^ 2 * u)
          + (-1) * (s₁ ^ 2 * c₂ ^ 2 * s₂' ^ 2) + (-1) * s₂' ^ 2
          + 1 * (s₂' ^ 2 * u ^ 2) := by
        rw [show ((-1) * (-1) : ℝ) = 1 by rw [real_negation_times_negation_is_product, one_mul], ← complex_one_eq_ofReal_one]
                          -- 21 行目: ℝ の四則を 2 箇所へ（`1_ℂ` は略記 `(1)_ℂ`）
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          + (-1) * (c₁ ^ 2 * s₂' ^ 2 * u ^ 2) + 2 * c₁ * s₁ * c₂ * s₂' ^ 2 * u
          + (-1) * (s₁ ^ 2 * c₂ ^ 2 * s₂' ^ 2) + (-1) * s₂' ^ 2
          + s₂' ^ 2 * u ^ 2 := by
        rw [complex_numbers_form_a_field_one_mul (2 * c₁ * s₁ * c₂ * s₂' ^ 2 * u), complex_numbers_form_a_field_one_mul (s₂' ^ 2 * u ^ 2)]
                          -- 22 行目: `complex_numbers_form_a_field` の積の単位元を 2 箇所へ
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          + -(c₁ ^ 2 * s₂' ^ 2 * u ^ 2) + 2 * c₁ * s₁ * c₂ * s₂' ^ 2 * u
          + -(s₁ ^ 2 * c₂ ^ 2 * s₂' ^ 2) + -s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        simp only [det_main_neg_one_mul]
                          -- 23 行目: `multiply_by_minus_one` を 3 箇所へ右辺から左辺へ
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          - c₁ ^ 2 * s₂' ^ 2 * u ^ 2 + 2 * c₁ * s₁ * c₂ * s₂' ^ 2 * u
          - s₁ ^ 2 * c₂ ^ 2 * s₂' ^ 2 - s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        simp only [← complex_sub_eq_add_neg]
                          -- 24 行目: `def_complex_difference` を 3 箇所へ右辺から左辺へ
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          - c₁ ^ 2 * s₂' ^ 2 * u ^ 2 + 2 * c₁ * s₁ * c₂ * (s₂' * s₂') * u
          - s₁ ^ 2 * (c₂ * c₂) * (s₂' * s₂') - s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        rw [hsq_s2star_term, hsq_c2_s2star_term]
                          -- 25 行目: `square_of_complex_number_is_product` の `z^2 = zz` を 3 箇所へ（`hsq_s2star_term`・`hsq_c2_s2star_term`）
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          - c₁ ^ 2 * s₂' ^ 2 * u ^ 2 + 2 * c₁ * s₁ * (c₂ * s₂') * s₂' * u
          - s₁ ^ 2 * ((c₂ * s₂') * (c₂ * s₂')) - s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        simp only [complex_numbers_form_a_field_mul_assoc, complex_numbers_form_a_field_mul_comm, det_main_mul_left_comm]
                          -- 26 行目: `complex_numbers_form_a_field` の積の結合律・可換律
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          - c₁ ^ 2 * s₂' ^ 2 * u ^ 2 + 2 * c₁ * s₁ * (c₂ * s₂') * s₂' * u
          - s₁ ^ 2 * (c₂ * s₂') ^ 2 - s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        rw [← square_of_complex_number_is_product (c₂ * s₂')]
                          -- 27 行目: `square_of_complex_number_is_product` の `z^2 = zz` を右辺から左辺へ
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          - c₁ ^ 2 * s₂' ^ 2 * u ^ 2 + 2 * c₁ * s₁ * c₂' * s₂' * u
          - s₁ ^ 2 * c₂' ^ 2 - s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        rw [H3]
                          -- 28 行目: 上の `c_2s_2^* = c_2^*`（`c2_mul_s2star_inclusion`）を 2 箇所へ
    _ = c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
          - c₁ ^ 2 * s₂' ^ 2 * u ^ 2 + 2 * c₁ * c₂' * s₁ * s₂' * u
          - s₁ ^ 2 * c₂' ^ 2 - s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        rw [complex_numbers_form_a_field_mul_assoc (2 * c₁) s₁ c₂', complex_numbers_form_a_field_mul_comm s₁ c₂',
          ← complex_numbers_form_a_field_mul_assoc (2 * c₁) c₂' s₁]
                          -- 29 行目: `complex_numbers_form_a_field` の積の結合律・可換律


private theorem gamma1_sq_add_gamma2_mul_chain_second_half_minus_general_theta (c₁ s₁ c₂' s₂' u : ℂ)
    (H1 : c₁ ^ 2 - s₁ ^ 2 = 1) (H2 : c₂' ^ 2 - s₂' ^ 2 = 1) :
    c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
      - c₁ ^ 2 * s₂' ^ 2 * u ^ 2 + 2 * c₁ * c₂' * s₁ * s₂' * u
      - s₁ ^ 2 * c₂' ^ 2 - s₂' ^ 2 + s₂' ^ 2 * u ^ 2 = 1 :=
  calc c₁ ^ 2 * c₂' ^ 2 - 2 * c₁ * c₂' * s₁ * s₂' * u + s₁ ^ 2 * s₂' ^ 2 * u ^ 2
      - c₁ ^ 2 * s₂' ^ 2 * u ^ 2 + 2 * c₁ * c₂' * s₁ * s₂' * u
      - s₁ ^ 2 * c₂' ^ 2 - s₂' ^ 2 + s₂' ^ 2 * u ^ 2
    _ = c₁ ^ 2 * c₂' ^ 2 + -(2 * c₁ * c₂' * s₁ * s₂' * u) + s₁ ^ 2 * s₂' ^ 2 * u ^ 2 + -(c₁ ^ 2 * s₂' ^ 2 * u ^ 2) + (2 * c₁ * c₂' * s₁ * s₂' * u)
          + -(s₁ ^ 2 * c₂' ^ 2) + -s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        simp only [complex_sub_eq_add_neg]
                          -- 30 行目: `def_complex_difference` を 4 箇所へ
    _ = c₁ ^ 2 * c₂' ^ 2 + (-1) * (2 * c₁ * c₂' * s₁ * s₂' * u) + s₁ ^ 2 * s₂' ^ 2 * u ^ 2 + (-1) * (c₁ ^ 2 * s₂' ^ 2 * u ^ 2) + (2 * c₁ * c₂' * s₁ * s₂' * u)
          + (-1) * (s₁ ^ 2 * c₂' ^ 2) + (-1) * s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        simp only [det_main_neg_one_mul]
                          -- 31 行目: `multiply_by_minus_one` を 4 箇所へ（右辺の 4 つの `(-1)z` を `-z` に戻して一致させる）
    _ = c₁ ^ 2 * c₂' ^ 2 + ((-1) * (2 * c₁ * c₂' * s₁ * s₂' * u) + (2 * c₁ * c₂' * s₁ * s₂' * u)) + s₁ ^ 2 * s₂' ^ 2 * u ^ 2 + (-1) * (c₁ ^ 2 * s₂' ^ 2 * u ^ 2)
          + (-1) * (s₁ ^ 2 * c₂' ^ 2) + (-1) * s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        simp only [complex_numbers_form_a_field_add_assoc, complex_numbers_form_a_field_add_comm, det_main_add_left_comm]
                          -- 32 行目: `complex_numbers_form_a_field` の和の結合律・可換律
    _ = c₁ ^ 2 * c₂' ^ 2 + (-(2 * c₁ * c₂' * s₁ * s₂' * u) + (2 * c₁ * c₂' * s₁ * s₂' * u)) + s₁ ^ 2 * s₂' ^ 2 * u ^ 2 + (-1) * (c₁ ^ 2 * s₂' ^ 2 * u ^ 2)
          + (-1) * (s₁ ^ 2 * c₂' ^ 2) + (-1) * s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        rw [det_main_neg_one_mul (2 * c₁ * c₂' * s₁ * s₂' * u)]
                          -- 33 行目: `multiply_by_minus_one` を右辺から左辺へ
    _ = c₁ ^ 2 * c₂' ^ 2 + 0 + s₁ ^ 2 * s₂' ^ 2 * u ^ 2 + (-1) * (c₁ ^ 2 * s₂' ^ 2 * u ^ 2)
          + (-1) * (s₁ ^ 2 * c₂' ^ 2) + (-1) * s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        rw [neg_add_self_complex (2 * c₁ * c₂' * s₁ * s₂' * u)]
                          -- 34 行目: `negation_plus_self_is_zero_in_cc`（`x → 2_ℂ c₁c₂^*s₁s₂^*u`）
    _ = c₁ ^ 2 * c₂' ^ 2 + s₁ ^ 2 * s₂' ^ 2 * u ^ 2 + (-1) * (c₁ ^ 2 * s₂' ^ 2 * u ^ 2)
          + (-1) * (s₁ ^ 2 * c₂' ^ 2) + (-1) * s₂' ^ 2 + s₂' ^ 2 * u ^ 2 := by
        rw [complex_numbers_form_a_field_add_zero (c₁ ^ 2 * c₂' ^ 2)]
                          -- 35 行目: `complex_numbers_form_a_field` の零元
    _ = c₁ ^ 2 * c₂' ^ 2 + (-1) * (s₁ ^ 2 * c₂' ^ 2) + (-1) * s₂' ^ 2
          + s₁ ^ 2 * s₂' ^ 2 * u ^ 2 + (-1) * (c₁ ^ 2 * s₂' ^ 2 * u ^ 2) + s₂' ^ 2 * u ^ 2 := by
        simp only [complex_numbers_form_a_field_add_assoc, complex_numbers_form_a_field_add_comm, det_main_add_left_comm]
                          -- 36 行目: `complex_numbers_form_a_field` の和の結合律・可換律
    _ = c₁ ^ 2 * c₂' ^ 2 + (-1) * (s₁ ^ 2 * c₂' ^ 2) + (-1) * s₂' ^ 2
          + s₁ ^ 2 * s₂' ^ 2 * u ^ 2 + (-1) * (c₁ ^ 2 * s₂' ^ 2 * u ^ 2) + 1 * (s₂' ^ 2 * u ^ 2) := by
        rw [complex_numbers_form_a_field_one_mul (s₂' ^ 2 * u ^ 2)]
                          -- 37 行目: `complex_numbers_form_a_field` の積の単位元を右辺から左辺へ
    _ = c₁ ^ 2 * c₂' ^ 2 + ((-1) * s₁ ^ 2) * c₂' ^ 2 + (-1) * s₂' ^ 2
          + s₁ ^ 2 * (s₂' ^ 2 * u ^ 2) + ((-1) * c₁ ^ 2) * (s₂' ^ 2 * u ^ 2) + 1 * (s₂' ^ 2 * u ^ 2) := by
        simp only [complex_numbers_form_a_field_mul_assoc]
                          -- 38 行目: `complex_numbers_form_a_field` の積の結合律を 3 箇所へ（`c_1^2(s_2^*)^2u^2` の項には 2 回）
    _ = c₁ ^ 2 * c₂' ^ 2 + ((-1) * s₁ ^ 2) * c₂' ^ 2 + (-1) * s₂' ^ 2
          + (s₁ ^ 2 * (s₂' ^ 2 * u ^ 2) + ((-1) * c₁ ^ 2) * (s₂' ^ 2 * u ^ 2) + 1 * (s₂' ^ 2 * u ^ 2)) := by
        simp only [complex_numbers_form_a_field_add_assoc]
                          -- 39 行目: `complex_numbers_form_a_field` の和の結合律
    _ = (c₁ ^ 2 + (-1) * s₁ ^ 2) * c₂' ^ 2 + (-1) * s₂' ^ 2
          + (s₁ ^ 2 + (-1) * c₁ ^ 2 + 1) * (s₂' ^ 2 * u ^ 2) := by
        simp only [complex_numbers_form_a_field_add_mul]
                          -- 40 行目: `complex_numbers_form_a_field` の分配律を右辺から左辺へ（`(c_2^*)^2` の 2 項に 1 回、`(s_2^*)^2u^2` の 3 項に 2 回）
    _ = (c₁ ^ 2 + (-1) * s₁ ^ 2) * c₂' ^ 2 + (-1) * s₂' ^ 2
          + ((-1) * c₁ ^ 2 + s₁ ^ 2 + 1) * (s₂' ^ 2 * u ^ 2) := by
        rw [complex_numbers_form_a_field_add_comm (s₁ ^ 2) ((-1) * c₁ ^ 2)]
                          -- 41 行目: `complex_numbers_form_a_field` の和の可換律
    _ = (c₁ ^ 2 + (-1) * s₁ ^ 2) * c₂' ^ 2 + (-1) * s₂' ^ 2
          + ((-1) * c₁ ^ 2 + 1 * s₁ ^ 2 + 1) * (s₂' ^ 2 * u ^ 2) := by
        rw [complex_numbers_form_a_field_one_mul (s₁ ^ 2)]
                          -- 42 行目: `complex_numbers_form_a_field` の積の単位元を右辺から左辺へ
    _ = (c₁ ^ 2 + (-1) * s₁ ^ 2) * c₂' ^ 2 + (-1) * s₂' ^ 2
          + ((-1) * c₁ ^ 2 + (((-1) * (-1) : ℝ) : ℂ) * s₁ ^ 2 + 1) * (s₂' ^ 2 * u ^ 2) := by
        rw [show ((-1) * (-1) : ℝ) = 1 by rw [real_negation_times_negation_is_product, one_mul], ← complex_one_eq_ofReal_one]
                          -- 43 行目: ℝ の四則 `1 = (-1)(-1)`（`1_ℂ` は略記 `(1)_ℂ`）
    _ = (c₁ ^ 2 + (-1) * s₁ ^ 2) * c₂' ^ 2 + (-1) * s₂' ^ 2
          + ((-1) * c₁ ^ 2 + ((-1) * (-1)) * s₁ ^ 2 + 1) * (s₂' ^ 2 * u ^ 2) := by
        rw [← real_inclusion_mul (-1) (-1), ← det_main_neg_one_eq_ofReal_neg_one]
                          -- 44 行目: `real_inclusion_preserves_product` を右辺から左辺へ（`-1_ℂ` は略記 `(-1)_ℂ`）
    _ = (c₁ ^ 2 + (-1) * s₁ ^ 2) * c₂' ^ 2 + (-1) * s₂' ^ 2
          + ((-1) * c₁ ^ 2 + (-1) * ((-1) * s₁ ^ 2) + 1) * (s₂' ^ 2 * u ^ 2) := by
        rw [complex_numbers_form_a_field_mul_assoc (-1 : ℂ) (-1) (s₁ ^ 2)]
                          -- 45 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (c₁ ^ 2 + (-1) * s₁ ^ 2) * c₂' ^ 2 + (-1) * s₂' ^ 2
          + ((-1) * (c₁ ^ 2 + (-1) * s₁ ^ 2) + 1) * (s₂' ^ 2 * u ^ 2) := by
        rw [complex_numbers_form_a_field_mul_add (-1 : ℂ) (c₁ ^ 2) ((-1) * s₁ ^ 2)]
                          -- 46 行目: `complex_numbers_form_a_field` の分配律を右辺から左辺へ
    _ = (c₁ ^ 2 + -s₁ ^ 2) * c₂' ^ 2 + (-1) * s₂' ^ 2
          + ((-1) * (c₁ ^ 2 + -s₁ ^ 2) + 1) * (s₂' ^ 2 * u ^ 2) := by
        rw [det_main_neg_one_mul (s₁ ^ 2)]
                          -- 47 行目: `multiply_by_minus_one` を 2 箇所へ右辺から左辺へ
    _ = (c₁ ^ 2 - s₁ ^ 2) * c₂' ^ 2 + (-1) * s₂' ^ 2
          + ((-1) * (c₁ ^ 2 - s₁ ^ 2) + 1) * (s₂' ^ 2 * u ^ 2) := by
        rw [← complex_sub_eq_add_neg (c₁ ^ 2) (s₁ ^ 2)]
                          -- 48 行目: `def_complex_difference` を 2 箇所へ右辺から左辺へ
    _ = 1 * c₂' ^ 2 + (-1) * s₂' ^ 2 + ((-1) * 1 + 1) * (s₂' ^ 2 * u ^ 2) := by
        rw [H1]
                          -- 49 行目: 上の `c_1^2 - s_1^2 = 1` を 2 箇所へ（`IsingParam.c1_sq_sub_s1_sq_inclusion`）
    _ = c₂' ^ 2 + (-1) * s₂' ^ 2 + ((-1) + 1) * (s₂' ^ 2 * u ^ 2) := by
        rw [complex_numbers_form_a_field_one_mul (c₂' ^ 2), complex_numbers_form_a_field_mul_one (-1 : ℂ)]
                          -- 50 行目: `complex_numbers_form_a_field` の積の単位元を 2 箇所へ
    _ = c₂' ^ 2 + (-1) * s₂' ^ 2 + (((-1) + 1 : ℝ) : ℂ) * (s₂' ^ 2 * u ^ 2) := by
        rw [← real_inclusion_add (-1) 1, ← det_main_neg_one_eq_ofReal_neg_one,
          ← complex_one_eq_ofReal_one]
                          -- 51 行目: `real_inclusion_preserves_sum`（`a → -1, b → 1`）
    _ = c₂' ^ 2 + (-1) * s₂' ^ 2 + ((0 : ℝ) : ℂ) * (s₂' ^ 2 * u ^ 2) := by
        rw [show ((-1) + 1 : ℝ) = 0 by norm_num]
                          -- 52 行目: ℝ の四則 `(-1) + 1 = 0`
    _ = c₂' ^ 2 + (-1) * s₂' ^ 2 + 0 := by
        rw [← complex_zero_eq_ofReal_zero, complex_zero_times_is_zero (s₂' ^ 2 * u ^ 2)]
                          -- 53 行目: `complex_zero_times_is_zero`（`0_ℂ` は略記 `(0)_ℂ`）
    _ = c₂' ^ 2 + (-1) * s₂' ^ 2 := by
        rw [complex_numbers_form_a_field_add_zero]
                          -- 54 行目: `complex_numbers_form_a_field` の零元
    _ = c₂' ^ 2 + -s₂' ^ 2 := by
        rw [det_main_neg_one_mul (s₂' ^ 2)]
                          -- 55 行目: `multiply_by_minus_one` を右辺から左辺へ
    _ = c₂' ^ 2 - s₂' ^ 2 := by
        rw [← complex_sub_eq_add_neg]
                          -- 56 行目: `def_complex_difference` を右辺から左辺へ
    _ = 1 := H2
                          -- 57 行目: 上の `(c_2^*)^2 - (s_2^*)^2 = 1`（`IsingParam.c2star_sq_sub_s2star_sq_inclusion`）


private theorem gamma1_sq_add_gamma2_mul_minus_general_theta (P : IsingParam) (θ : ℝ) :
    gamma1 P.const θ ^ 2 + gamma2 P.const θ * gamma2 P.const (-θ) = 1 := by
  have H1 : (P.const.c1 : ℂ) ^ 2 - (P.const.s1 : ℂ) ^ 2 = 1 :=
    DetAGeneralTheta.c1_sq_sub_s1_sq_inclusion_minus P
  have H2 : (P.const.c2star : ℂ) ^ 2 - (P.const.s2star : ℂ) ^ 2 = 1 :=
    DetAGeneralTheta.c2star_sq_sub_s2star_sq_inclusion_minus P
  calc gamma1 P.const θ ^ 2 + gamma2 P.const θ * gamma2 P.const (-θ)
      = (P.const.c1 : ℂ) ^ 2 * (P.const.c2star : ℂ) ^ 2
          - 2 * (P.const.c1 : ℂ) * (P.const.c2star : ℂ) * (P.const.s1 : ℂ) * (P.const.s2star : ℂ) * (Real.cos θ : ℂ)
          + (P.const.s1 : ℂ) ^ 2 * (P.const.s2star : ℂ) ^ 2 * (Real.cos θ : ℂ) ^ 2
          - (P.const.c1 : ℂ) ^ 2 * (P.const.s2star : ℂ) ^ 2 * (Real.cos θ : ℂ) ^ 2
          + 2 * (P.const.c1 : ℂ) * (P.const.c2star : ℂ) * (P.const.s1 : ℂ) * (P.const.s2star : ℂ) * (Real.cos θ : ℂ)
          - (P.const.s1 : ℂ) ^ 2 * (P.const.c2star : ℂ) ^ 2 - (P.const.s2star : ℂ) ^ 2
          + (P.const.s2star : ℂ) ^ 2 * (Real.cos θ : ℂ) ^ 2 :=
        gamma1_sq_add_gamma2_mul_chain_first_half_minus_general_theta P.const θ
          P.c2_mul_s2star_eq_c2star _ rfl
    _ = 1 :=
        gamma1_sq_add_gamma2_mul_chain_second_half_minus_general_theta _ _ _ _ _ H1 H2

/-- 本文 `det_A_general_theta` の複素等式と実等式。 -/
theorem det_A_general_theta (P : IsingParam) (θ : ℝ) :
    gamma1 P.const θ ^ 2 + gamma2 P.const θ * gamma2 P.const (-θ) = 1 ∧
    gamma1R P.const θ ^ 2 = 1 + absGamma2 P.const θ ^ 2 := by
  have hfirst := gamma1_sq_add_gamma2_mul_minus_general_theta P θ
  set g : ℝ := gamma1R P.const θ
  set r : ℝ := absGamma2 P.const θ
  have hg : gamma1 P.const θ = (g : ℂ) := gamma1_eq_ofReal P.const θ
  have hsecond : (g : ℂ) ^ 2 + gamma2 P.const θ * gamma2 P.const (-θ) = 1 := by
    rw [← hg]
    exact hfirst
  have hC : ((g ^ 2 : ℝ) : ℂ) = ((1 + r ^ 2 : ℝ) : ℂ) :=
    calc ((g ^ 2 : ℝ) : ℂ)
        = ((g * g : ℝ) : ℂ) := by rw [square_of_real_number_is_product g]
      _ = (g : ℂ) * (g : ℂ) := (real_inclusion_mul g g).symm
      _ = (g : ℂ) ^ 2 := (square_of_complex_number_is_product (g : ℂ)).symm
      _ = (g : ℂ) ^ 2 + 0 := (complex_numbers_form_a_field_add_zero _).symm
      _ = (g : ℂ) ^ 2 + ((0 : ℝ) : ℂ) := by rw [complex_zero_eq_ofReal_zero]
      _ = (g : ℂ) ^ 2 + ((-(r ^ 2) + r ^ 2 : ℝ) : ℂ) := by rw [neg_add_cancel]
      _ = (g : ℂ) ^ 2 + (((-(r ^ 2) : ℝ) : ℂ) + ((r ^ 2 : ℝ) : ℂ)) := by
          rw [real_inclusion_add]
      _ = (g : ℂ) ^ 2 + (gamma2 P.const θ * gamma2 P.const (-θ) + ((r ^ 2 : ℝ) : ℂ)) := by
          rw [(relation_of_gamma_2_general_theta P θ).2]
      _ = ((g : ℂ) ^ 2 + gamma2 P.const θ * gamma2 P.const (-θ)) + ((r ^ 2 : ℝ) : ℂ) :=
          (complex_numbers_form_a_field_add_assoc _ _ _).symm
      _ = 1 + ((r ^ 2 : ℝ) : ℂ) := by rw [hsecond]
      _ = ((1 + r ^ 2 : ℝ) : ℂ) := real_inclusion_add 1 (r ^ 2)
  exact ⟨hfirst, congrArg Complex.re hC⟩

end Ising2D
