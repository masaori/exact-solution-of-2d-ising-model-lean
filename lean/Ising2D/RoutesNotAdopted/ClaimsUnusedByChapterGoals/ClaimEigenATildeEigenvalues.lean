/-
# 参照用: A(θ̃_μ) の固有値を特性多項式で尽くす経路

本文が使うのは固有ベクトルの成分計算と対角化である。固有値が二つに限ることと
相異なることは最終定理の証明で使わないため、この経路に分離する。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimEigenATildeDiag
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimNonzeroKernelIffDetZeroTwoByTwo

namespace Ising2D

open Matrix

variable (K : IsingConst) (θ : ℝ)

/-- 参照用: `complex_conjugate_times_self` に積の可換律を当てた `a ā = |a|^2`（`a := γ_2(θ)`）。 -/
theorem gamma2_mul_conj_eq_absGamma2_sq :
    gamma2 K θ * star (gamma2 K θ) = ((absGamma2 K θ : ℝ) : ℂ) ^ 2 := by
  calc
    gamma2 K θ * star (gamma2 K θ)
        = star (gamma2 K θ) * gamma2 K θ := complex_numbers_form_a_field_mul_comm _ _
    _ = ((‖gamma2 K θ‖ ^ 2 : ℝ) : ℂ) := complex_conjugate_times_self _
    _ = ((absGamma2 K θ : ℝ) : ℂ) ^ 2 := by rw [Complex.norm_def, Complex.ofReal_pow]; rfl

/-- **人手証明 Step 1 の準備**: 因数分解の恒等式（`λ, x, y ∈ ℂ`）
`(λ - (x+y))(λ - (x-y)) = λ^2 - 2_ℂxλ + (x^2 - y^2)`。人手の 30 行の鎖と 1 段ずつ対応する。
`charPoly_factor_thetaTilde` の最後の段で `x → (g_1)_ℂ`、`y → r_ℂ` として引く。 -/
theorem factor_identity_thetaTilde (x y lam : ℂ) :
    (lam - (x + y)) * (lam - (x - y)) = lam ^ 2 - 2 * x * lam + (x ^ 2 - y ^ 2) :=
  calc (lam - (x + y)) * (lam - (x - y))
      = (lam + -(x + y)) * (lam + -(x - y)) := by
          rw [sub_eq_add_neg lam (x + y), sub_eq_add_neg lam (x - y)]
                          -- 1 行目: `def_complex_difference`（`z → λ, w → x+y` と `z → λ, w → x-y` の 2 か所へ）
    _ = lam * (lam + -(x - y)) + (-(x + y)) * (lam + -(x - y)) := complex_numbers_form_a_field_add_mul _ _ _
                          -- 2 行目: `complex_numbers_form_a_field` の右からの分配律
    _ = (lam * lam + lam * -(x - y)) + ((-(x + y)) * lam + (-(x + y)) * -(x - y)) := by
          rw [complex_numbers_form_a_field_mul_add lam lam (-(x - y)), complex_numbers_form_a_field_mul_add (-(x + y)) lam (-(x - y))]
                          -- 3 行目: `complex_numbers_form_a_field` の左からの分配律を 2 か所へ
    _ = ((lam * lam + lam * -(x - y)) + (-(x + y)) * lam) + (-(x + y)) * -(x - y) :=
          (complex_numbers_form_a_field_add_assoc _ _ _).symm
                          -- 4 行目: `complex_numbers_form_a_field` の加法の結合律を右辺から左辺へ
    _ = (lam * lam + (lam * -(x - y) + (-(x + y)) * lam)) + (-(x + y)) * -(x - y) := by
          rw [complex_numbers_form_a_field_add_assoc (lam * lam) (lam * -(x - y)) ((-(x + y)) * lam)]
                          -- 5 行目: `complex_numbers_form_a_field` の加法の結合律
    _ = (lam * lam + ((-(x - y)) * lam + (-(x + y)) * lam)) + (-(x + y)) * -(x - y) := by
          rw [complex_numbers_form_a_field_mul_comm lam (-(x - y))]
                          -- 6 行目: `complex_numbers_form_a_field` の積の可換律
    _ = (lam * lam + ((-(x - y)) + (-(x + y))) * lam) + (-(x + y)) * -(x - y) := by
          rw [← complex_numbers_form_a_field_add_mul (-(x - y)) (-(x + y)) lam]
                          -- 7 行目: `complex_numbers_form_a_field` の右からの分配律を右辺から左辺へ
    _ = (lam * lam + ((-1) * (x - y) + (-1) * (x + y)) * lam) + (-(x + y)) * -(x - y) := by
          rw [neg_one_mul (x - y), neg_one_mul (x + y)]
                          -- 8 行目: `multiply_by_minus_one`（`z → x-y` と `z → x+y` の 2 か所へ）
    _ = (lam * lam + ((-1) * ((x - y) + (x + y))) * lam) + (-(x + y)) * -(x - y) := by
          rw [← complex_numbers_form_a_field_mul_add (-1 : ℂ) (x - y) (x + y)]
                          -- 9 行目: `complex_numbers_form_a_field` の左からの分配律を右辺から左辺へ
    _ = (lam * lam + (-((x - y) + (x + y))) * lam) + (-(x + y)) * -(x - y) := by
          rw [neg_one_mul ((x - y) + (x + y))]
                          -- 10 行目: `multiply_by_minus_one`（`z → (x-y)+(x+y)`）を右辺から左辺へ
    _ = (lam * lam + (-((x + y) + (x - y))) * lam) + (-(x + y)) * -(x - y) := by
          rw [complex_numbers_form_a_field_add_comm (x - y) (x + y)]
                          -- 11 行目: `complex_numbers_form_a_field` の加法の可換律
    _ = (lam * lam + (-(2 * x)) * lam) + (-(x + y)) * -(x - y) := by
          rw [complex_sum_add_difference x y]
                          -- 12 行目: `sum_plus_difference_is_twice_first_in_cc`（`a → x, b → y`）
    _ = (lam * lam + -((2 * x) * lam)) + (-(x + y)) * -(x - y) := by
          rw [neg_mul_eq_neg_mul_complex (2 * x) lam]
                          -- 13 行目: `negation_times_complex_is_negation_of_product_in_cc`（`z → 2_ℂx, w → λ`）
    _ = (lam * lam - (2 * x) * lam) + (-(x + y)) * -(x - y) := by
          rw [← sub_eq_add_neg (lam * lam) ((2 * x) * lam)]
                          -- 14 行目: `def_complex_difference`（`z → λλ, w → (2_ℂx)λ`）を右辺から左辺へ
    _ = (lam ^ 2 - (2 * x) * lam) + (-(x + y)) * -(x - y) := by
          rw [← square_of_complex_number_is_product lam]
                          -- 15 行目: `square_of_complex_number_is_product`（`z → λ`）を右辺から左辺へ
    _ = (lam ^ 2 - (2 * x) * lam) + -((x + y) * -(x - y)) := by
          rw [neg_mul_eq_neg_mul_complex (x + y) (-(x - y))]
                          -- 16 行目: `negation_times_complex_is_negation_of_product_in_cc`（`z → x+y, w → -(x-y)`）
    _ = (lam ^ 2 - (2 * x) * lam) + -(-((x + y) * (x - y))) := by
          rw [mul_neg_eq_neg_mul_complex (x + y) (x - y)]
                          -- 17 行目: `complex_times_negation_is_negation_of_product_in_cc`（`z → x+y, w → x-y`）
    _ = (lam ^ 2 - (2 * x) * lam) + (x + y) * (x - y) := by
          rw [complex_double_negation ((x + y) * (x - y))]
                          -- 18 行目: `double_negation_in_cc`（`z → (x+y)(x-y)`）
    _ = (lam ^ 2 - (2 * x) * lam) + (x * (x - y) + y * (x - y)) := by
          rw [complex_numbers_form_a_field_add_mul x y (x - y)]
                          -- 19 行目: `complex_numbers_form_a_field` の右からの分配律
    _ = (lam ^ 2 - (2 * x) * lam) + (x * (x + -y) + y * (x + -y)) := by
          rw [sub_eq_add_neg x y]
                          -- 20 行目: `def_complex_difference`（`z → x, w → y`）を 2 か所へ
    _ = (lam ^ 2 - (2 * x) * lam) + ((x * x + x * -y) + (y * x + y * -y)) := by
          rw [complex_numbers_form_a_field_mul_add x x (-y), complex_numbers_form_a_field_mul_add y x (-y)]
                          -- 21 行目: `complex_numbers_form_a_field` の左からの分配律を 2 か所へ
    _ = (lam ^ 2 - (2 * x) * lam) + ((x * x + -(x * y)) + (y * x + -(y * y))) := by
          rw [mul_neg_eq_neg_mul_complex x y, mul_neg_eq_neg_mul_complex y y]
                          -- 22 行目: `complex_times_negation_is_negation_of_product_in_cc`
                          --          （`z → x, w → y` と `z → y, w → y` の 2 か所へ）
    _ = (lam ^ 2 - (2 * x) * lam) + (((x * x + -(x * y)) + y * x) + -(y * y)) := by
          rw [← complex_numbers_form_a_field_add_assoc (x * x + -(x * y)) (y * x) (-(y * y))]
                          -- 23 行目: `complex_numbers_form_a_field` の加法の結合律を右辺から左辺へ
    _ = (lam ^ 2 - (2 * x) * lam) + (((x * x - x * y) + y * x) - y * y) := by
          rw [← sub_eq_add_neg (x * x) (x * y), ← sub_eq_add_neg ((x * x - x * y) + y * x) (y * y)]
                          -- 24 行目: `def_complex_difference`（`z → xx, w → xy` と
                          --          `z → (xx-xy)+yx, w → yy` の 2 か所へ）を右辺から左辺へ
    _ = (lam ^ 2 - (2 * x) * lam) + (((x ^ 2 - x * y) + y * x) - y ^ 2) := by
          rw [← square_of_complex_number_is_product x, ← square_of_complex_number_is_product y]
                          -- 25 行目: `square_of_complex_number_is_product`（`z → x` と `z → y` の 2 か所へ）を右辺から左辺へ
    _ = (lam ^ 2 - (2 * x) * lam) + (((x ^ 2 - x * y) + x * y) - y ^ 2) := by rw [complex_numbers_form_a_field_mul_comm y x]
                          -- 26 行目: `complex_numbers_form_a_field` の積の可換律
    _ = (lam ^ 2 - (2 * x) * lam) + (((x ^ 2 + (-(x * y))) + x * y) - y ^ 2) := by
          rw [sub_eq_add_neg (x ^ 2) (x * y)]
                          -- 27 行目: `def_complex_difference`（`z → x^2`、`w → xy`）
    _ = (lam ^ 2 - (2 * x) * lam) + ((x ^ 2 + ((-(x * y)) + x * y)) - y ^ 2) := by
          rw [complex_numbers_form_a_field_add_assoc (x ^ 2) (-(x * y)) (x * y)]
                          -- 28 行目: `complex_numbers_form_a_field` の和の結合律
    _ = (lam ^ 2 - (2 * x) * lam) + ((x ^ 2 + 0) - y ^ 2) := by rw [neg_add_self_complex (x * y)]
                          -- 29 行目: `negation_plus_self_is_zero_in_cc`（`x → xy`）
    _ = lam ^ 2 - 2 * x * lam + (x ^ 2 - y ^ 2) := by rw [complex_numbers_form_a_field_add_zero]
                          -- 30 行目: `complex_numbers_form_a_field` の加法の単位元

/-- **人手証明 Step 1**: `det(A(θ) - λI) = (λ - λ_{+,μ})(λ - λ_{-,μ})`。 -/
theorem charPoly_factor_thetaTilde (lam : ℂ) :
    (AMat K θ - lam • (1 : Matrix (Fin 2) (Fin 2) ℂ)).det
      = (lam - ((lambdaPlusR K θ : ℝ) : ℂ)) * (lam - ((lambdaMinusR K θ : ℝ) : ℂ)) := by
  set g₁ := gamma1 K θ with hg₁
  set a := gamma2 K θ with ha
  set b := gamma2 K (-θ) with hb₀
  set r : ℂ := ((absGamma2 K θ : ℝ) : ℂ)
  have hab : a * b = ((-(absGamma2 K θ ^ 2) : ℝ) : ℂ) := gamma2_mul_gamma2_neg_eq_neg_absSq K θ
  rw [lambdaPlusR_ofReal, lambdaMinusR_ofReal]
  calc (AMat K θ - lam • (1 : Matrix (Fin 2) (Fin 2) ℂ)).det
      = (!![AMat K θ 0 0 - (lam • (1 : Matrix (Fin 2) (Fin 2) ℂ)) 0 0,
            AMat K θ 0 1 - (lam • (1 : Matrix (Fin 2) (Fin 2) ℂ)) 0 1;
            AMat K θ 1 0 - (lam • (1 : Matrix (Fin 2) (Fin 2) ℂ)) 1 0,
            AMat K θ 1 1 - (lam • (1 : Matrix (Fin 2) (Fin 2) ℂ)) 1 1] : Matrix (Fin 2) (Fin 2) ℂ).det := by
        rw [Matrix.eta_fin_two (AMat K θ - lam • (1 : Matrix (Fin 2) (Fin 2) ℂ))]
        simp only [matrix_sub_apply]                                      -- `def_matrix_difference`
    _ = (!![AMat K θ 0 0 - lam * (1 : Matrix (Fin 2) (Fin 2) ℂ) 0 0,
            AMat K θ 0 1 - lam * (1 : Matrix (Fin 2) (Fin 2) ℂ) 0 1;
            AMat K θ 1 0 - lam * (1 : Matrix (Fin 2) (Fin 2) ℂ) 1 0,
            AMat K θ 1 1 - lam * (1 : Matrix (Fin 2) (Fin 2) ℂ) 1 1] : Matrix (Fin 2) (Fin 2) ℂ).det := by
        simp only [matrix_smul_apply]                                     -- `def_matrix_scalar_multiple`
    _ = (!![AMat K θ 0 0 - lam * kroneckerDelta 0 0, AMat K θ 0 1 - lam * kroneckerDelta 0 1;
            AMat K θ 1 0 - lam * kroneckerDelta 1 0, AMat K θ 1 1 - lam * kroneckerDelta 1 1] :
            Matrix (Fin 2) (Fin 2) ℂ).det := by
        simp only [identity_matrix_apply]; rfl                            -- `def_identity_matrix`
    _ = (!![AMat K θ 0 0 - lam * 1, AMat K θ 0 1 - lam * 0;
            AMat K θ 1 0 - lam * 0, AMat K θ 1 1 - lam * 1] : Matrix (Fin 2) (Fin 2) ℂ).det := by
        have h00 : kroneckerDelta (0 : Fin 2) 0 = 1 := kroneckerDelta_self 0
        have h11 : kroneckerDelta (1 : Fin 2) 1 = 1 := kroneckerDelta_self 1
        have h01 : kroneckerDelta (0 : Fin 2) 1 = 0 := kroneckerDelta_of_ne (by decide)
        have h10 : kroneckerDelta (1 : Fin 2) 0 = 0 := kroneckerDelta_of_ne (by decide)
        rw [h00, h11, h01, h10]                                           -- `def_kronecker_delta`
    _ = (!![AMat K θ 0 0 - lam, AMat K θ 0 1 - lam * 0;
            AMat K θ 1 0 - lam * 0, AMat K θ 1 1 - lam] : Matrix (Fin 2) (Fin 2) ℂ).det := by
        simp only [complex_numbers_form_a_field_mul_one]                     -- `complex_numbers_form_a_field` の積の単位元（`λ·1_ℂ = λ` を 2 成分へ）
    _ = (!![AMat K θ 0 0 - lam, AMat K θ 0 1 - 0;
            AMat K θ 1 0 - 0, AMat K θ 1 1 - lam] : Matrix (Fin 2) (Fin 2) ℂ).det := by
        rw [complex_times_zero_is_zero lam]     -- `complex_times_zero_is_zero`（`z → λ` を 2 成分へ）
    _ = (!![AMat K θ 0 0 - lam, AMat K θ 0 1 + (-0);
            AMat K θ 1 0 + (-0), AMat K θ 1 1 - lam] : Matrix (Fin 2) (Fin 2) ℂ).det := by
        rw [sub_eq_add_neg (AMat K θ 0 1) 0, sub_eq_add_neg (AMat K θ 1 0) 0]
                                -- `def_complex_difference`（`w → 0_ℂ` を 2 成分へ）
    _ = (!![AMat K θ 0 0 - lam, AMat K θ 0 1 + (-1) * 0;
            AMat K θ 1 0 + (-1) * 0, AMat K θ 1 1 - lam] : Matrix (Fin 2) (Fin 2) ℂ).det := by
        rw [neg_eq_neg_one_mul (0 : ℂ)]
                                -- `multiply_by_minus_one`（`z → 0_ℂ` を 2 成分へ）
    _ = (!![AMat K θ 0 0 - lam, AMat K θ 0 1 + 0;
            AMat K θ 1 0 + 0, AMat K θ 1 1 - lam] : Matrix (Fin 2) (Fin 2) ℂ).det := by
        rw [complex_times_zero_is_zero (-1 : ℂ)]  -- `complex_times_zero_is_zero`（`z → -1_ℂ` を 2 成分へ）
    _ = (!![AMat K θ 0 0 - lam, AMat K θ 0 1; AMat K θ 1 0, AMat K θ 1 1 - lam] :
            Matrix (Fin 2) (Fin 2) ℂ).det := by
        rw [complex_numbers_form_a_field_add_zero (AMat K θ 0 1), complex_numbers_form_a_field_add_zero (AMat K θ 1 0)]
                                -- `complex_numbers_form_a_field` の加法の単位元（`z + 0_ℂ = z` を 2 成分へ）
    _ = (!![g₁ - lam, a; -b, g₁ - lam] : Matrix (Fin 2) (Fin 2) ℂ).det := by
        rw [AMat_eq]; rfl                                                 -- `def_gamma1_gamma2_of_theta`
    _ = (g₁ - lam) * (g₁ - lam) - a * (-b) := Matrix.det_fin_two_of _ _ _ _  -- 行列式の定義
    _ = (g₁ - lam) * (g₁ - lam) + -(a * -b) := by rw [sub_eq_add_neg ((g₁ - lam) * (g₁ - lam)) (a * -b)]
                          -- `def_complex_difference`（`z → (g_1-λ)(g_1-λ), w → a(-b)`）
    _ = (g₁ - lam) * (g₁ - lam) + -(-(a * b)) := by rw [mul_neg_eq_neg_mul_complex a b]
                          -- `complex_times_negation_is_negation_of_product_in_cc`（`z → a, w → b`）
    _ = (g₁ - lam) * (g₁ - lam) + a * b := by rw [complex_double_negation (a * b)]
                          -- `double_negation_in_cc`（`z → ab`）
    _ = (g₁ + -lam) * (g₁ + -lam) + a * b := by rw [sub_eq_add_neg g₁ lam]
                          -- `def_complex_difference`（`z → g_1, w → λ`）を 2 か所へ
    _ = (g₁ * (g₁ + -lam) + (-lam) * (g₁ + -lam)) + a * b := by rw [complex_numbers_form_a_field_add_mul g₁ (-lam) (g₁ + -lam)]
                          -- `complex_numbers_form_a_field` の右からの分配律
    _ = ((g₁ * g₁ + g₁ * -lam) + ((-lam) * g₁ + (-lam) * -lam)) + a * b := by rw [complex_numbers_form_a_field_mul_add g₁ g₁ (-lam), complex_numbers_form_a_field_mul_add (-lam) g₁ (-lam)]
                          -- `complex_numbers_form_a_field` の左からの分配律を 2 か所へ
    _ = ((g₁ * g₁ + -(g₁ * lam)) + ((-lam) * g₁ + (-lam) * -lam)) + a * b := by rw [mul_neg_eq_neg_mul_complex g₁ lam]
                          -- `complex_times_negation_is_negation_of_product_in_cc`（`z → g_1, w → λ`）
    _ = ((g₁ * g₁ + -(g₁ * lam)) + (-(lam * g₁) + -(lam * -lam))) + a * b := by rw [neg_mul_eq_neg_mul_complex lam g₁, neg_mul_eq_neg_mul_complex lam (-lam)]
                          -- `negation_times_complex_is_negation_of_product_in_cc`（`z → λ, w → g_1` と `z → λ, w → -λ` の 2 か所へ）
    _ = ((g₁ * g₁ + -(g₁ * lam)) + (-(lam * g₁) + -(-(lam * lam)))) + a * b := by rw [mul_neg_eq_neg_mul_complex lam lam]
                          -- `complex_times_negation_is_negation_of_product_in_cc`（`z → λ, w → λ`）
    _ = ((g₁ * g₁ + -(g₁ * lam)) + (-(lam * g₁) + lam * lam)) + a * b := by rw [complex_double_negation (lam * lam)]
                          -- `double_negation_in_cc`（`z → λλ`）
    _ = ((g₁ * g₁ + -(g₁ * lam)) + (-(g₁ * lam) + lam * lam)) + a * b := by rw [complex_numbers_form_a_field_mul_comm lam g₁]
                          -- `complex_numbers_form_a_field` の積の可換律
    _ = (((g₁ * g₁ + -(g₁ * lam)) + -(g₁ * lam)) + lam * lam) + a * b := by rw [← complex_numbers_form_a_field_add_assoc (g₁ * g₁ + -(g₁ * lam)) (-(g₁ * lam)) (lam * lam)]
                          -- `complex_numbers_form_a_field` の加法の結合律を右辺から左辺へ
    _ = ((g₁ * g₁ + (-(g₁ * lam) + -(g₁ * lam))) + lam * lam) + a * b := by rw [complex_numbers_form_a_field_add_assoc (g₁ * g₁) (-(g₁ * lam)) (-(g₁ * lam))]
                          -- `complex_numbers_form_a_field` の加法の結合律
    _ = ((g₁ * g₁ + ((-1) * (g₁ * lam) + (-1) * (g₁ * lam))) + lam * lam) + a * b := by rw [neg_eq_neg_one_mul (g₁ * lam)]
                          -- `multiply_by_minus_one`（`z → g_1λ`）を 2 か所へ
    _ = ((g₁ * g₁ + (-1) * (g₁ * lam + g₁ * lam)) + lam * lam) + a * b := by rw [← complex_numbers_form_a_field_mul_add (-1) (g₁ * lam) (g₁ * lam)]
                          -- `complex_numbers_form_a_field` の左からの分配律を右辺から左辺へ
    _ = ((g₁ * g₁ + (-1) * (1 * (g₁ * lam) + 1 * (g₁ * lam))) + lam * lam) + a * b := by rw [complex_numbers_form_a_field_one_mul (g₁ * lam)]
                          -- `complex_numbers_form_a_field` の積の単位元を 2 か所へ右辺から左辺へ
    _ = ((g₁ * g₁ + (-1) * ((1 + 1) * (g₁ * lam))) + lam * lam) + a * b := by rw [← complex_numbers_form_a_field_add_mul 1 1 (g₁ * lam)]
                          -- `complex_numbers_form_a_field` の右からの分配律を右辺から左辺へ
    _ = ((g₁ * g₁ + (-1) * (2 * (g₁ * lam))) + lam * lam) + a * b := by rw [complex_one_add_one]
                          -- `one_plus_one_is_two_in_cc`
    _ = ((g₁ * g₁ + (-1) * ((2 * g₁) * lam)) + lam * lam) + a * b := by rw [← complex_numbers_form_a_field_mul_assoc 2 g₁ lam]
                          -- `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = ((g₁ * g₁ + -((2 * g₁) * lam)) + lam * lam) + a * b := by rw [neg_one_mul ((2 * g₁) * lam)]
                          -- `multiply_by_minus_one`（`z → (2_ℂg_1)λ`）を右辺から左辺へ
    _ = (lam * lam + (g₁ * g₁ + -((2 * g₁) * lam))) + a * b := by rw [complex_numbers_form_a_field_add_comm (g₁ * g₁ + -((2 * g₁) * lam)) (lam * lam)]
                          -- `complex_numbers_form_a_field` の加法の可換律
    _ = (lam * lam + (-((2 * g₁) * lam) + g₁ * g₁)) + a * b := by rw [complex_numbers_form_a_field_add_comm (g₁ * g₁) (-((2 * g₁) * lam))]
                          -- `complex_numbers_form_a_field` の加法の可換律
    _ = ((lam * lam + -((2 * g₁) * lam)) + g₁ * g₁) + a * b := by rw [← complex_numbers_form_a_field_add_assoc (lam * lam) (-((2 * g₁) * lam)) (g₁ * g₁)]
                          -- `complex_numbers_form_a_field` の加法の結合律を右辺から左辺へ
    _ = (lam * lam + -((2 * g₁) * lam)) + (g₁ * g₁ + a * b) := complex_numbers_form_a_field_add_assoc _ _ _
                          -- `complex_numbers_form_a_field` の加法の結合律
    _ = (lam * lam - (2 * g₁) * lam) + (g₁ * g₁ + a * b) := by rw [← sub_eq_add_neg (lam * lam) ((2 * g₁) * lam)]
                          -- `def_complex_difference`（`z → λλ, w → (2_ℂg_1)λ`）を右辺から左辺へ
    _ = lam ^ 2 - 2 * g₁ * lam + (g₁ ^ 2 + a * b) := by rw [← square_of_complex_number_is_product lam, ← square_of_complex_number_is_product g₁]
                          -- `square_of_complex_number_is_product`（`z → λ` と `z → g_1` の 2 か所へ）を右辺から左辺へ
    _ = lam ^ 2 - 2 * g₁ * lam + (g₁ ^ 2 + ((-(absGamma2 K θ ^ 2) : ℝ) : ℂ)) := by
          rw [hab]        -- `relation_of_gamma_2_theta_tilde` (2)（`ab = (-|a|^2)_ℂ`、`r = |a|`）
    _ = lam ^ 2 - 2 * g₁ * lam + (g₁ ^ 2 + (((-1) * absGamma2 K θ ^ 2 : ℝ) : ℂ)) := by
          rw [neg_one_mul (absGamma2 K θ ^ 2)]
                          -- ℝ で `(-1)x = -x`（`x → r^2`）を右辺から左辺へ
    _ = lam ^ 2 - 2 * g₁ * lam + (g₁ ^ 2 + ((-1 : ℝ) : ℂ) * ((absGamma2 K θ ^ 2 : ℝ) : ℂ)) := by
          rw [real_inclusion_mul (-1) (absGamma2 K θ ^ 2)]
                          -- `real_inclusion_preserves_product`（`a → -1`、`b → r^2`）を右辺から左辺へ
    _ = lam ^ 2 - 2 * g₁ * lam + (g₁ ^ 2 + (-1 : ℂ) * ((absGamma2 K θ ^ 2 : ℝ) : ℂ)) := by
          rw [Complex.ofReal_neg, Complex.ofReal_one]
                          -- `inclusion_rr_to_cc` の `-1_ℂ = ι_{ℝ→ℂ}(-1) = (-1)_ℂ` を右辺から左辺へ（人手の 1 行。
                          -- Lean の `-1 : ℂ` は `-(1 : ℂ)` なので、`ι(-1) = -ι(1)` と `ι(1) = 1` の 2 つの書き換えで受ける）
    _ = lam ^ 2 - 2 * g₁ * lam + (g₁ ^ 2 + (-1 : ℂ) * r ^ 2) := by
          rw [real_inclusion_of_power (absGamma2 K θ) 2]
                          -- `real_inclusion_preserves_power`（`r → r`、`m → 2`）
    _ = lam ^ 2 - 2 * g₁ * lam + (g₁ ^ 2 + -(r ^ 2)) := by rw [neg_one_mul (r ^ 2)]
                          -- `multiply_by_minus_one`（`z → (r_ℂ)^2`）を右辺から左辺へ
    _ = lam ^ 2 - 2 * g₁ * lam + (g₁ ^ 2 - r ^ 2) := by rw [← sub_eq_add_neg (g₁ ^ 2) (r ^ 2)]
                          -- `def_complex_difference`（`z → g_1^2`、`w → (r_ℂ)^2`）を右辺から左辺へ
    _ = (lam - (g₁ + r)) * (lam - (g₁ - r)) :=
        (factor_identity_thetaTilde g₁ r lam).symm                             -- 準備の恒等式

/-- **人手証明 Step 1 の結論**: `det(A(θ) - λI) = 0` となるのは
`λ = λ_{±,μ}` のときに限る（`ℂ` が零因子を持たないこと）。 -/
theorem det_AMat_sub_smul_eq_zero_iff (lam : ℂ) :
    (AMat K θ - lam • (1 : Matrix (Fin 2) (Fin 2) ℂ)).det = 0
      ↔ lam = ((lambdaPlusR K θ : ℝ) : ℂ) ∨ lam = ((lambdaMinusR K θ : ℝ) : ℂ) := by
  rw [charPoly_factor_thetaTilde, mul_eq_zero, sub_eq_zero, sub_eq_zero]

/-- **人手証明 Step 1 の主張**（statement の「`A(θ~_μ)` の固有値は `λ_{±,μ}` の 2 つ」）:
`λ ∈ ℂ` が `A(θ)` の固有値（`def_eigenvalue`）であるのは `λ = λ_{±,μ}` のときに限る。

人手証明 Step 1 の同値の鎖を 1 行ずつ辿り、最後に `det_AMat_sub_smul_eq_zero_iff` で `λ = λ_{±,μ}` へ着く。 -/
theorem eigenvalue_AMat_iff (lam : ℂ) :
    IsEigenvalue (AMat K θ) lam
      ↔ lam = ((lambdaPlusR K θ : ℝ) : ℂ) ∨ lam = ((lambdaMinusR K θ : ℝ) : ℂ) :=
  calc IsEigenvalue (AMat K θ) lam
      ↔ ∃ v : Fin 2 → ℂ, v ≠ 0 ∧ AMat K θ *ᵥ v = lam • v := Iff.rfl  -- `def_eigenvalue`
    _ ↔ ∃ v : Fin 2 → ℂ, v ≠ 0 ∧ AMat K θ *ᵥ v - lam • v = 0 := by
        simp only [vec_sub_eq_zero_iff]                                 -- `matrix_difference_zero_iff_equal`
    _ ↔ ∃ v : Fin 2 → ℂ, v ≠ 0 ∧ AMat K θ *ᵥ v - lam • ((1 : Matrix (Fin 2) (Fin 2) ℂ) *ᵥ v) = 0 := by
        simp only [identity_matrix_mulVec]                              -- `identity_matrix_is_left_unit_of_mat_mult`
    _ ↔ ∃ v : Fin 2 → ℂ, v ≠ 0 ∧ AMat K θ *ᵥ v - (lam • (1 : Matrix (Fin 2) (Fin 2) ℂ)) *ᵥ v = 0 := by
        simp only [← smul_mulVec_eq]                                    -- `scalar_multiple_factors_out_of_left_factor`
    _ ↔ ∃ v : Fin 2 → ℂ, v ≠ 0 ∧ (AMat K θ - lam • (1 : Matrix (Fin 2) (Fin 2) ℂ)) *ᵥ v = 0 := by
        simp only [sub_mulVec_eq]                                       -- `matrix_difference_mul_vector`
    _ ↔ (AMat K θ - lam • (1 : Matrix (Fin 2) (Fin 2) ℂ)).det = 0 :=
        exists_ne_zero_mulVec_eq_zero_iff_det_fin_two _                 -- `nonzero_kernel_iff_det_zero_two_by_two`
    _ ↔ lam = ((lambdaPlusR K θ : ℝ) : ℂ) ∨ lam = ((lambdaMinusR K θ : ℝ) : ℂ) :=
        det_AMat_sub_smul_eq_zero_iff K θ lam                           -- 準備の因数分解と零因子が無いこと


/-- **人手証明 Step 1 の末尾**: `λ_{+,μ} ≠ λ_{-,μ}`（`|γ_2| > 0` による）。 -/
theorem lambdaPlusR_ne_lambdaMinusR (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    lambdaPlusR P.const (thetaTilde M μ) ≠ lambdaMinusR P.const (thetaTilde M μ) := by
  have hr := absGamma2_thetaTilde_pos P hM μ
  rw [lambdaPlusR, lambdaMinusR]
  intro h
  linarith

end Ising2D
