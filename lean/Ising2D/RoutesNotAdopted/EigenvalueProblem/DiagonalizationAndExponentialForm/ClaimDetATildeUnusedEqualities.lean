/-
# 本文から参照用ノートへ移した行列式と固有値の積

`det_A_theta_tilde` の主張に残るのは `γ₁² = 1 + |γ₂|²` である。
このファイルは参照用ノート `note_Athetatilde_006_claim_det_A_unused_equalities` に対応する。

末尾の `complex_I_mul_inv_two_mul_I`・`real_inclusion_cos_add_I_mul_sin` は、`euler_formula_cos_sin` の商から
`cos θ + i sin θ = exp(iθ)` を作る鎖を写した参照用の宣言である。本文 `relation_of_gamma_2_theta_tilde` はこの等式を
`real_cos_sin_and_pi_used_without_proof` の Euler の公式から引き（具体版 `imported_real_euler`）、本文の主張
`i_times_inverse_of_two_i_is_inverse_of_two_in_cc` は参照用ノート
`structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts` へ移してある。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimDetATilde

namespace Ising2D.DetAGeneralTheta

/-- 参照用の複素数の積の逆元の導出。 -/
private theorem inverse_of_complex_product (a b : ℂ) (ha : a ≠ 0) (hb : b ≠ 0) :
    (a * b)⁻¹ = a⁻¹ * b⁻¹ := by
  have hab : a * b ≠ 0 := multiplicative_group_of_cc_chain_mul_ne_zero a b ha hb
  have hright : (a * b) * (a⁻¹ * b⁻¹) = 1 := by
    calc (a * b) * (a⁻¹ * b⁻¹)
        = a * (b * (a⁻¹ * b⁻¹)) := complex_numbers_form_a_field_mul_assoc a b (a⁻¹ * b⁻¹)
      _ = a * ((b * a⁻¹) * b⁻¹) := by rw [← complex_numbers_form_a_field_mul_assoc b a⁻¹ b⁻¹]
      _ = a * ((a⁻¹ * b) * b⁻¹) := by rw [complex_numbers_form_a_field_mul_comm b a⁻¹]
      _ = (a * (a⁻¹ * b)) * b⁻¹ := (complex_numbers_form_a_field_mul_assoc a (a⁻¹ * b) b⁻¹).symm
      _ = ((a * a⁻¹) * b) * b⁻¹ := by rw [← complex_numbers_form_a_field_mul_assoc a a⁻¹ b]
      _ = (a * a⁻¹) * (b * b⁻¹) := complex_numbers_form_a_field_mul_assoc (a * a⁻¹) b b⁻¹
      _ = 1 * 1 := by rw [complex_mul_inv_cancel a ha, complex_mul_inv_cancel b hb]
      _ = 1 := complex_numbers_form_a_field_one_mul 1
  have hleft : (a⁻¹ * b⁻¹) * (a * b) = 1 :=
    (complex_numbers_form_a_field_mul_comm _ _).trans hright
  exact (multiplicative_group_of_cc_chain_inverse_unique (a * b) (a⁻¹ * b⁻¹) (a * b)⁻¹
    ⟨hright, hleft⟩ ⟨complex_mul_inv_cancel _ hab, complex_inv_mul_cancel _ hab⟩).symm

end Ising2D.DetAGeneralTheta

namespace Ising2D

variable (P : IsingParam)

/-- 参照用の商による導出で使う `2_ℂ i = (2·0 − 0·1, 2·1 + 0·0) = (0, 2) ≠ 0_ℂ`
（`definition_of_cc` の積で成分を出し、第 2 成分が `0` でないので `0_ℂ = (0, 0)` と異なる）。 -/
theorem det_prep_two_mul_I_ne_zero : (2 : ℂ) * Complex.I ≠ 0 := by
  intro h
  have hmk : (2 : ℂ) * Complex.I = ⟨2 * 0 - 0 * 1, 2 * 1 + 0 * 0⟩ := by
    rw [complex_two_eq_ofReal_two, complex_ofReal_eq_mk, complex_I_eq_mk, complex_mk_mul_mk]
                          -- `2_ℂ = (2, 0)`（`inclusion_rr_to_cc`）・`i = (0, 1)`（`def_imaginary_unit`）と `definition_of_cc` の積
  have him : (2 * 1 + 0 * 0 : ℝ) = 0 := congrArg Complex.im (hmk.symm.trans h)
                          -- 仮定 `2_ℂ i = 0_ℂ` の第 2 成分（`0_ℂ = (0, 0)`）
  rw [mul_one, mul_zero, add_zero] at him
                          -- 第 2 成分 `2·1 + 0·0 = 2`（`ℝ` の計算）
  exact two_ne_zero him   -- `ℝ` で `2 ≠ 0`

/-- **参照用の商による `u + iv = e_+` の導出**（`u = (cos θ)_ℂ`、`v = (sin θ)_ℂ`、
`e_+ = exp(iθ)`、19 行）。`e_- = exp(-iθ)` の `-iθ` は `-(iθ)`（Lean の `-(Complex.I * (θ : ℂ))`）。 -/
theorem complex_cos_add_I_mul_sin_chain_from_quotients (θ : ℝ) :
    (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) = Complex.exp (Complex.I * (θ : ℂ)) := by
  set ep : ℂ := Complex.exp (Complex.I * (θ : ℂ))
  set em : ℂ := Complex.exp (-(Complex.I * (θ : ℂ)))
  have h2 : (2 : ℂ) ≠ 0 := two_ne_zero
  calc (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ)
      = (ep + em) / 2 + Complex.I * ((ep - em) / (2 * Complex.I)) := by
        rw [euler_cos_real_inclusion θ, euler_sin_real_inclusion θ]
                          -- 1 行目: `euler_formula_cos_sin` を 2 箇所へ
    _ = (ep + em) * (2 : ℂ)⁻¹ + Complex.I * ((ep - em) * (2 * Complex.I)⁻¹) := by
        rw [complex_div_eq_mul_inv _ _ h2, complex_div_eq_mul_inv _ _ det_prep_two_mul_I_ne_zero]
                          -- 2 行目: `def_complex_quotient`（`z/w := zw^{-1}`）を 2 箇所へ（具体版 `complex_div_eq_mul_inv`。前置きの `2_ℂ ≠ 0_ℂ`・`2_ℂ i ≠ 0_ℂ` を渡す）
    _ = (ep + em) * (2 : ℂ)⁻¹ + (ep - em) * (Complex.I * (2 * Complex.I)⁻¹) := by
        rw [← complex_numbers_form_a_field_mul_assoc Complex.I (ep - em), complex_numbers_form_a_field_mul_comm Complex.I (ep - em), complex_numbers_form_a_field_mul_assoc (ep - em) Complex.I]
                          -- 3 行目: `complex_numbers_form_a_field` の積の結合律・可換律
    _ = (ep + em) * (2 : ℂ)⁻¹ + (ep - em) * (Complex.I * ((2 : ℂ)⁻¹ * Complex.I⁻¹)) := by
        rw [mul_inv (2 : ℂ) Complex.I]
                          -- 4 行目: `complex_numbers_form_a_field` の乗法の逆元の一意性より `(2i)^{-1} = 2^{-1}i^{-1}`
    _ = (ep + em) * (2 : ℂ)⁻¹ + (ep - em) * ((2 : ℂ)⁻¹ * (Complex.I * Complex.I⁻¹)) := by
        rw [← complex_numbers_form_a_field_mul_assoc Complex.I (2 : ℂ)⁻¹, complex_numbers_form_a_field_mul_comm Complex.I (2 : ℂ)⁻¹, complex_numbers_form_a_field_mul_assoc (2 : ℂ)⁻¹ Complex.I]
                          -- 5 行目: `complex_numbers_form_a_field` の積の結合律・可換律
    _ = (ep + em) * (2 : ℂ)⁻¹ + (ep - em) * ((2 : ℂ)⁻¹ * 1) := by
        rw [mul_inv_cancel₀ Complex.I_ne_zero]
                          -- 6 行目: `complex_numbers_form_a_field` の逆元の存在
    _ = (ep + em) * (2 : ℂ)⁻¹ + (ep - em) * (2 : ℂ)⁻¹ := by rw [complex_numbers_form_a_field_mul_one]
                          -- 7 行目: `complex_numbers_form_a_field` の積の単位元
    _ = ((ep + em) + (ep - em)) * (2 : ℂ)⁻¹ := (complex_numbers_form_a_field_add_mul _ _ _).symm
                          -- 8 行目: `complex_numbers_form_a_field` の分配律を右辺から左辺へ
    _ = ((ep + em) + (ep + (-em))) * (2 : ℂ)⁻¹ := by rw [sub_eq_add_neg ep em]
                          -- 9 行目: `def_complex_difference`
    _ = (ep + ep + (em + (-em))) * (2 : ℂ)⁻¹ := by rw [complex_numbers_form_a_field_add_assoc ep em (ep + (-em)), ← complex_numbers_form_a_field_add_assoc em ep (-em), complex_numbers_form_a_field_add_comm em ep, complex_numbers_form_a_field_add_assoc ep em (-em), ← complex_numbers_form_a_field_add_assoc ep ep (em + (-em))]
                          -- 10 行目: `complex_numbers_form_a_field` の和の結合律・可換律
    _ = (ep + ep + 0) * (2 : ℂ)⁻¹ := by rw [complex_numbers_form_a_field_add_neg em]
                          -- 11 行目: `complex_numbers_form_a_field` の加法の逆元
    _ = (ep + ep) * (2 : ℂ)⁻¹ := by rw [complex_numbers_form_a_field_add_zero]
                          -- 12 行目: `complex_numbers_form_a_field` の零元
    _ = (1 * ep + 1 * ep) * (2 : ℂ)⁻¹ := by rw [complex_numbers_form_a_field_one_mul ep]
                          -- 13 行目: `complex_numbers_form_a_field` の積の単位元（右辺から左辺へ）
    _ = ((1 + 1) * ep) * (2 : ℂ)⁻¹ := by rw [← complex_numbers_form_a_field_add_mul (1 : ℂ) 1 ep]
                          -- 14 行目: `complex_numbers_form_a_field` の分配律を右辺から左辺へ
    _ = ((((1 + 1 : ℝ)) : ℂ) * ep) * (2 : ℂ)⁻¹ := by
        rw [← real_inclusion_add, Complex.ofReal_one]
                          -- 15 行目: `real_inclusion_preserves_finite_sum` を `m = 2` で（`1_ℂ` は略記 `(1)_ℂ`）
    _ = ((2 : ℂ) * ep) * (2 : ℂ)⁻¹ := by
        rw [← real_two_eq_one_add_one, ← complex_two_eq_ofReal_two]
                          -- 16 行目: `def_real_two` を右辺から左辺へ（`2_ℂ` は略記 `(2)_ℂ`）
    _ = ep * ((2 : ℂ) * (2 : ℂ)⁻¹) := by rw [complex_numbers_form_a_field_mul_comm (2 : ℂ) ep, complex_numbers_form_a_field_mul_assoc]
                          -- 17 行目: `complex_numbers_form_a_field` の積の結合律・可換律
    _ = ep * 1 := by rw [mul_inv_cancel₀ h2]
                          -- 18 行目: `complex_numbers_form_a_field` の逆元の存在
    _ = ep := complex_numbers_form_a_field_mul_one ep
                          -- 19 行目: `complex_numbers_form_a_field` の積の単位元


/-- **人手証明 `det_A_theta_tilde` の第 1 の等式の鎖の 1〜9 行**（人手の 10 行のうち、最後の「上の第 2 の等式の鎖」の行を除く）:
`det A(θ) = γ_1(θ)^2 + γ_2(θ)γ_2(-θ)`。最後の行は `det_AMat_thetaTilde_eq_one` で `gamma1_sq_add_gamma2_mul_thetaTilde` を当てる。 -/
theorem det_AMat_eq_gamma1_sq_add (K : IsingConst) (θ : ℝ) :
    (AMat K θ).det = gamma1 K θ ^ 2 + gamma2 K θ * gamma2 K (-θ) :=
  calc (AMat K θ).det
      = (!![gamma1 K θ, gamma2 K θ; -gamma2 K (-θ), gamma1 K θ]
          : Matrix (Fin 2) (Fin 2) ℂ).det := by rw [AMat_eq]
                          -- 2 行目: `def_gamma1_gamma2_of_theta`
    _ = gamma1 K θ * gamma1 K θ - gamma2 K θ * (-gamma2 K (-θ)) := det_two_by_two_def _
                          -- 3 行目: `def_det_two_by_two`
    _ = gamma1 K θ * gamma1 K θ + (-(gamma2 K θ * (-gamma2 K (-θ)))) := complex_sub_eq_add_neg _ _
                          -- 4 行目: `def_complex_difference`
    _ = gamma1 K θ * gamma1 K θ + ((-1 : ℝ) : ℂ) * (gamma2 K θ * (((-1 : ℝ) : ℂ) * gamma2 K (-θ))) := by
        rw [complex_neg_eq_ofReal_neg_one_mul, complex_neg_eq_ofReal_neg_one_mul]
                          -- 5 行目: `multiply_by_minus_one` を 2 箇所へ
    _ = gamma1 K θ * gamma1 K θ + (((-1 : ℝ) : ℂ) * ((-1 : ℝ) : ℂ)) * (gamma2 K θ * gamma2 K (-θ)) := by
        rw [← complex_numbers_form_a_field_mul_assoc (gamma2 K θ) ((-1 : ℝ) : ℂ), complex_numbers_form_a_field_mul_comm (gamma2 K θ) ((-1 : ℝ) : ℂ), complex_numbers_form_a_field_mul_assoc ((-1 : ℝ) : ℂ) (gamma2 K θ), ← complex_numbers_form_a_field_mul_assoc]
                          -- 6 行目: `complex_numbers_form_a_field` の積の結合律・可換律
    _ = gamma1 K θ * gamma1 K θ + 1 * (gamma2 K θ * gamma2 K (-θ)) := by
        rw [complex_minus_one_mul_minus_one]
                          -- 7 行目: `minus_one_times_minus_one_is_one_in_cc`
    _ = gamma1 K θ * gamma1 K θ + gamma2 K θ * gamma2 K (-θ) := by rw [complex_numbers_form_a_field_one_mul]
                          -- 8 行目: `complex_numbers_form_a_field` の積の単位元
    _ = gamma1 K θ ^ 2 + gamma2 K θ * gamma2 K (-θ) := by rw [square_of_complex_number_is_product]
                          -- 9 行目: `square_of_complex_number_is_product` の `z^2 = zz` を右辺から左辺へ

/-- **人手証明 `det_A_theta_tilde` の第 1 式**: `det A(θ~_μ) = 1`（第 1 の等式の鎖の 1〜9 行 `det_AMat_eq_gamma1_sq_add` と、
10 行目「上の第 2 の等式の鎖」`gamma1_sq_add_gamma2_mul_thetaTilde`）。
第三の準備の `c_2 s_2^* = c_2^*` は `duality_c2_star_eq_s2_star_c2` の具体版から得る。 -/
theorem det_AMat_thetaTilde_eq_one (M : ℕ) (μ : ℤ) :
    (AMat P.const (thetaTilde M μ)).det = 1 := by
  rw [det_AMat_eq_gamma1_sq_add,
    gamma1_sq_add_gamma2_mul_thetaTilde P M μ]

/-- **人手証明 `det_A_theta_tilde` の第 3 式**: `λ_{+,μ} λ_{-,μ} = 1`。
人手の「まず ℂ の中で」の 24 行の鎖（左辺だけの行を 1 行目と数える）と 1 段ずつの `calc` で `((λ_+λ_- : ℝ) : ℂ) = ((1 : ℝ) : ℂ)` を示し、
`inclusion_rr_to_cc` の対の第 1 成分の比較（`Complex.ofReal_injective`）で ℝ の等式に戻す。
`A := |γ_2(θ)|`（人手の `r`）とし、人手が像の記号を省く `γ_1(θ)`（5 行目以降）・`r`（5〜16 行）は `gamma1 P.const θ`・`(A : ℂ)` である。
23 行目で引く (2) の Lean の形 `gamma2_mul_gamma2_neg_eq_neg_absSq` の右辺は人手と同じ `(-A^2)_ℂ` である。 -/
theorem lambda_mul_lambda_thetaTilde (M : ℕ) (μ : ℤ) :
    lambdaPlusR P.const (thetaTilde M μ) * lambdaMinusR P.const (thetaTilde M μ) = 1 := by
  set θ := thetaTilde M μ
  set A : ℝ := absGamma2 P.const θ with hA
  set g : ℂ := gamma1 P.const θ with hg
  have hC : ((lambdaPlusR P.const θ * lambdaMinusR P.const θ : ℝ) : ℂ) = ((1 : ℝ) : ℂ) :=
    calc ((lambdaPlusR P.const θ * lambdaMinusR P.const θ : ℝ) : ℂ)
        = ((lambdaPlusR P.const θ : ℝ) : ℂ) * ((lambdaMinusR P.const θ : ℝ) : ℂ) :=
          (real_inclusion_mul _ _).symm
                          -- 2 行目: `real_inclusion_preserves_product` を右辺から左辺へ
      _ = ((gamma1R P.const θ + A : ℝ) : ℂ) * ((gamma1R P.const θ - A : ℝ) : ℂ) := by
          rw [lambdaPlusR_eq_gamma1R_add_absGamma2, lambdaMinusR_eq_gamma1R_sub_absGamma2]
                          -- 3 行目: `eigenvector_of_A_theta_tilde`
      _ = ((gamma1R P.const θ : ℂ) + (A : ℂ)) * ((gamma1R P.const θ - A : ℝ) : ℂ) := by
          rw [← real_inclusion_add]
                          -- 4 行目: `real_inclusion_preserves_sum`（`a → γ_1(θ)`、`b → r`）を右辺から左辺へ
      _ = (g + (A : ℂ)) * (g - (A : ℂ)) := by
          rw [← real_inclusion_sub, hg, ← gamma1_eq_ofReal]
                          -- 5 行目: `real_inclusion_preserves_difference`（`y → γ_1(θ)`、`z → r`）を右辺から左辺へ。
                          -- この行から `γ_1(θ)` の像 `(gamma1R : ℂ)` を `g`（`gamma1_eq_ofReal`）と書く
      _ = (g + (A : ℂ)) * (g + (-(A : ℂ))) := by rw [sub_eq_add_neg]
                          -- 6 行目: `def_complex_difference`
      _ = (g + (A : ℂ)) * g + (g + (A : ℂ)) * (-(A : ℂ)) := by
          rw [complex_numbers_form_a_field_mul_add]
                          -- 7 行目: `complex_numbers_form_a_field` の分配律（外側の積へ）
      _ = (g * g + (A : ℂ) * g) + (g * (-(A : ℂ)) + (A : ℂ) * (-(A : ℂ))) := by
          rw [complex_numbers_form_a_field_add_mul, complex_numbers_form_a_field_add_mul]
                          -- 8 行目: `complex_numbers_form_a_field` の分配律を 2 箇所へ（内側の積へ）
      _ = g * g + ((A : ℂ) * g + (g * (-(A : ℂ)) + (A : ℂ) * (-(A : ℂ)))) := complex_numbers_form_a_field_add_assoc _ _ _
                          -- 9 行目: `complex_numbers_form_a_field` の和の結合律
      _ = g * g + (((A : ℂ) * g + g * (-(A : ℂ))) + (A : ℂ) * (-(A : ℂ))) := by
          rw [← complex_numbers_form_a_field_add_assoc ((A : ℂ) * g)]
                          -- 10 行目: `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
      _ = g * g + (((A : ℂ) * g + g * ((-1) * (A : ℂ))) + (A : ℂ) * ((-1) * (A : ℂ))) := by
          rw [neg_one_mul]
                          -- 11 行目: `multiply_by_minus_one` を 2 箇所へ
      _ = g * g + (((A : ℂ) * g + (-1) * ((A : ℂ) * g)) + (-1) * ((A : ℂ) * (A : ℂ))) := by
          rw [← complex_numbers_form_a_field_mul_assoc g (-1 : ℂ) (A : ℂ), complex_numbers_form_a_field_mul_comm g (-1 : ℂ), complex_numbers_form_a_field_mul_assoc (-1 : ℂ) g (A : ℂ), complex_numbers_form_a_field_mul_comm g (A : ℂ),
            ← complex_numbers_form_a_field_mul_assoc (A : ℂ) (-1 : ℂ) (A : ℂ), complex_numbers_form_a_field_mul_comm (A : ℂ) (-1 : ℂ), complex_numbers_form_a_field_mul_assoc (-1 : ℂ) (A : ℂ) (A : ℂ)]
                          -- 12 行目: `complex_numbers_form_a_field` の積の結合律・可換律
      _ = g * g + (((A : ℂ) * g + (-((A : ℂ) * g))) + (-((A : ℂ) * (A : ℂ)))) := by
          rw [neg_one_mul, neg_one_mul]
                          -- 13 行目: `multiply_by_minus_one` を 2 箇所へ右辺から左辺へ
      _ = g * g + (0 + (-((A : ℂ) * (A : ℂ)))) := by rw [complex_numbers_form_a_field_add_neg]
                          -- 14 行目: `complex_numbers_form_a_field` の加法の逆元
      _ = (g * g + 0) + (-((A : ℂ) * (A : ℂ))) := (complex_numbers_form_a_field_add_assoc _ _ _).symm
                          -- 15 行目: `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
      _ = g * g + (-((A : ℂ) * (A : ℂ))) := by rw [complex_numbers_form_a_field_add_zero]
                          -- 16 行目: `complex_numbers_form_a_field` の零元
      _ = g * g + (-((A * A : ℝ) : ℂ)) := by rw [real_inclusion_mul]
                          -- 17 行目: `real_inclusion_preserves_product`
      _ = g * g + (-((A ^ 2 : ℝ) : ℂ)) := by rw [square_of_real_number_is_product A]
                          -- 18 行目: `square_of_real_number_is_product` を右辺から左辺へ
      _ = g * g + (-1) * ((A ^ 2 : ℝ) : ℂ) := by rw [neg_one_mul]
                          -- 19 行目: `multiply_by_minus_one`
      _ = g * g + (((-1) * A ^ 2 : ℝ) : ℂ) := by
          rw [← real_inclusion_mul, Complex.ofReal_neg, Complex.ofReal_one]
                          -- 20 行目: `real_inclusion_preserves_product`（`-1_ℂ` は略記 `(-1)_ℂ`）
      _ = g * g + ((-(A ^ 2) : ℝ) : ℂ) := by rw [neg_one_mul]
                          -- 21 行目: ℝ の四則 `(-1)x = -x`
      _ = g ^ 2 + ((-(A ^ 2) : ℝ) : ℂ) := by rw [square_of_complex_number_is_product g]
                          -- 22 行目: `square_of_complex_number_is_product` の `z^2 = zz` を右辺から左辺へ
      _ = g ^ 2 + gamma2 P.const θ * gamma2 P.const (-θ) := by
          rw [gamma2_mul_gamma2_neg_eq_neg_absSq]
                          -- 23 行目: `relation_of_gamma_2_theta_tilde` (2) を右辺から左辺へ
      _ = 1 := gamma1_sq_add_gamma2_mul_thetaTilde P M μ
                          -- 24 行目: 上の第 2 の等式の鎖
      _ = ((1 : ℝ) : ℂ) := Complex.ofReal_one.symm
                          -- `1_ℂ` は `inclusion_rr_to_cc` の略記 `(1)_ℂ`（対の比較の 3・4 行目への橋渡し）
  exact Complex.ofReal_injective hC
                          -- `definition_of_cc` の台集合 `ℝ^2` の元の第 1 成分の比較

/-- 参照用の `i(2_ℂi)^{-1} = 2_ℂ^{-1}`（参照用ノートの証明の鎖の 6 行）。 -/
theorem complex_I_mul_inv_two_mul_I : Complex.I * ((2 : ℂ) * Complex.I)⁻¹ = (2 : ℂ)⁻¹ :=
  calc Complex.I * ((2 : ℂ) * Complex.I)⁻¹
      = 1 * (Complex.I * ((2 : ℂ) * Complex.I)⁻¹) := (complex_numbers_form_a_field_one_mul _).symm
                                      -- 1 行目: `complex_numbers_form_a_field` の積の単位元を右辺から左辺へ
    _ = ((2 : ℂ)⁻¹ * 2) * (Complex.I * ((2 : ℂ) * Complex.I)⁻¹) := by
        rw [complex_inv_mul_cancel 2 complex_two_ne_zero_by_re]
                                      -- 2 行目: `multiplicative_group_of_cc` の逆元（`2_ℂ ∈ ℂ^×`）を右辺から左辺へ
    _ = (2 : ℂ)⁻¹ * (2 * (Complex.I * ((2 : ℂ) * Complex.I)⁻¹)) := complex_numbers_form_a_field_mul_assoc _ _ _
                                      -- 3 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (2 : ℂ)⁻¹ * (((2 : ℂ) * Complex.I) * ((2 : ℂ) * Complex.I)⁻¹) := by
        rw [← complex_numbers_form_a_field_mul_assoc (2 : ℂ) Complex.I]
                                      -- 4 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = (2 : ℂ)⁻¹ * 1 := by rw [complex_mul_inv_cancel _ complex_two_mul_I_ne_zero]
                                      -- 5 行目: `multiplicative_group_of_cc` の逆元（`2_ℂi ∈ ℂ^×`）
    _ = (2 : ℂ)⁻¹ := complex_numbers_form_a_field_mul_one _
                                      -- 6 行目: `complex_numbers_form_a_field` の積の単位元

/-- 参照用の `euler_formula_cos_sin` の商による `cos θ + i sin θ = exp(iθ)` の導出（22 行）。
分母の `2`・`2i` は `2_ℂ`・`2_ℂi`（Lean の `(2 : ℂ)`・`(2 : ℂ) * Complex.I`）、`1_ℂ` は `inclusion_rr_to_cc` の像 `(1)_ℂ` の略記で、
行き来は略記の読み替えの段で行う。人手 `def_complex_quotient`（`z/w := zw^{-1}`）は具体版 `complex_div_eq_mul_inv`（分母が 0 でない根拠を渡す）、
`multiplicative_group_of_cc` の逆元（`ww^{-1} = 1_ℂ`）は `def_complex_inverse` の具体版 `complex_mul_inv_cancel` で受け、
`euler_formula_cos_sin` の主張の `2_ℂ ∈ ℂ^×`（成分の比較）は `complex_two_ne_zero_by_re` である。
6 行目の `i(2_ℂi)^{-1} = 2_ℂ^{-1}` は上の `complex_I_mul_inv_two_mul_I` である。 -/
theorem real_inclusion_cos_add_I_mul_sin (θ : ℝ) :
    ((Real.cos θ : ℝ) : ℂ) + Complex.I * ((Real.sin θ : ℝ) : ℂ) = Complex.exp (Complex.I * (θ : ℂ)) := by
  set eP : ℂ := Complex.exp (Complex.I * (θ : ℂ)) with heP
  set eM : ℂ := Complex.exp (-(Complex.I * (θ : ℂ))) with heM
  have h2 : (2 : ℂ) ≠ 0 := complex_two_ne_zero_by_re
  calc ((Real.cos θ : ℝ) : ℂ) + Complex.I * ((Real.sin θ : ℝ) : ℂ)
      = (eP + eM) / 2 + Complex.I * ((eP - eM) / (2 * Complex.I)) := by
        rw [euler_cos_real_inclusion θ, euler_sin_real_inclusion θ]  -- 1 行目: `euler_formula_cos_sin`
    _ = (eP + eM) * (2 : ℂ)⁻¹ + Complex.I * ((eP - eM) * ((2 : ℂ) * Complex.I)⁻¹) := by
        rw [complex_div_eq_mul_inv _ 2 h2, complex_div_eq_mul_inv _ (2 * Complex.I) complex_two_mul_I_ne_zero]
                                                  -- 2 行目: `def_complex_quotient` を 2 箇所へ（`w → 2_ℂ`・`w → 2_ℂi`）
    _ = (eP + eM) * (2 : ℂ)⁻¹ + (Complex.I * (eP - eM)) * ((2 : ℂ) * Complex.I)⁻¹ := by
        rw [← mul_assoc Complex.I (eP - eM)]      -- 3 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = (eP + eM) * (2 : ℂ)⁻¹ + ((eP - eM) * Complex.I) * ((2 : ℂ) * Complex.I)⁻¹ := by
        rw [mul_comm Complex.I (eP - eM)]         -- 4 行目: `complex_numbers_form_a_field` の積の可換律
    _ = (eP + eM) * (2 : ℂ)⁻¹ + (eP - eM) * (Complex.I * ((2 : ℂ) * Complex.I)⁻¹) := by
        rw [mul_assoc (eP - eM) Complex.I]        -- 5 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (eP + eM) * (2 : ℂ)⁻¹ + (eP - eM) * (2 : ℂ)⁻¹ := by
        rw [complex_I_mul_inv_two_mul_I]          -- 6 行目: `i_times_inverse_of_two_i_is_inverse_of_two_in_cc`
    _ = ((eP + eM) + (eP - eM)) * (2 : ℂ)⁻¹ := by
        rw [← add_mul]                            -- 7 行目: `complex_numbers_form_a_field` の右からの分配律を右辺から左辺へ
    _ = ((eP + eM) + (eP + -eM)) * (2 : ℂ)⁻¹ := by
        rw [sub_eq_add_neg]                       -- 8 行目: `def_complex_difference`
    _ = (eP + (eM + (eP + -eM))) * (2 : ℂ)⁻¹ := by
        rw [add_assoc eP eM]                      -- 9 行目: `complex_numbers_form_a_field` の和の結合律
    _ = (eP + ((eM + eP) + -eM)) * (2 : ℂ)⁻¹ := by
        rw [← add_assoc eM eP]                    -- 10 行目: `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
    _ = (eP + ((eP + eM) + -eM)) * (2 : ℂ)⁻¹ := by
        rw [add_comm eM eP]                       -- 11 行目: `complex_numbers_form_a_field` の和の可換律
    _ = (eP + (eP + (eM + -eM))) * (2 : ℂ)⁻¹ := by
        rw [add_assoc eP eM]                      -- 12 行目: `complex_numbers_form_a_field` の和の結合律
    _ = (eP + (eP + 0)) * (2 : ℂ)⁻¹ := by
        rw [add_neg_cancel]                       -- 13 行目: `complex_numbers_form_a_field` の加法の逆元
    _ = (eP + eP) * (2 : ℂ)⁻¹ := by
        rw [add_zero]                             -- 14 行目: `complex_numbers_form_a_field` の零元
    _ = (1 * eP + 1 * eP) * (2 : ℂ)⁻¹ := by
        rw [one_mul]                              -- 15 行目: `complex_numbers_form_a_field` の積の単位元を 2 箇所へ右辺から左辺へ
    _ = ((1 + 1) * eP) * (2 : ℂ)⁻¹ := by
        rw [add_mul (1 : ℂ) 1 eP]                 -- 16 行目: `complex_numbers_form_a_field` の右からの分配律を右辺から左辺へ
    _ = ((((1 : ℝ) : ℂ) + ((1 : ℝ) : ℂ)) * eP) * (2 : ℂ)⁻¹ := by
        rw [Complex.ofReal_one]                   -- `1_ℂ` を `(1)_ℂ` と読む（`inclusion_rr_to_cc` の略記）
    _ = ((((1 + 1 : ℝ)) : ℂ) * eP) * (2 : ℂ)⁻¹ := by
        rw [real_inclusion_add]                   -- 17 行目: `real_inclusion_preserves_sum`（`a → 1`, `b → 1`）
    _ = ((((2 : ℝ)) : ℂ) * eP) * (2 : ℂ)⁻¹ := by
        rw [← real_two_eq_one_add_one]                   -- 18 行目: `def_real_two` を右辺から左辺へ
    _ = ((2 : ℂ) * eP) * (2 : ℂ)⁻¹ := by
        rw [← complex_two_eq_ofReal_two]                 -- `(2)_ℂ` を `2_ℂ` と書く（`inclusion_rr_to_cc` の略記）
    _ = (eP * (2 : ℂ)) * (2 : ℂ)⁻¹ := by
        rw [mul_comm (2 : ℂ) eP]                  -- 19 行目: `complex_numbers_form_a_field` の積の可換律
    _ = eP * ((2 : ℂ) * (2 : ℂ)⁻¹) := by
        rw [mul_assoc eP]                         -- 20 行目: `complex_numbers_form_a_field` の積の結合律
    _ = eP * 1 := by
        rw [complex_mul_inv_cancel 2 h2]          -- 21 行目: `multiplicative_group_of_cc` の逆元（`2_ℂ ∈ ℂ^×`）
    _ = eP := by
        rw [mul_one]                              -- 22 行目: `complex_numbers_form_a_field` の積の単位元

end Ising2D
