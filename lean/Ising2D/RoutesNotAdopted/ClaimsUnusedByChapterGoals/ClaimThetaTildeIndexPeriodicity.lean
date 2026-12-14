/-
# フェルミ角の添字 M 周期性（参照用）

対応する人手証明は `structured-latex/notes/claim_items_unused_by_final_theorems.ts` の
`note_periodicity_of_check_fermi_index_periodicity` にある。
本文の最終定理から使われないため、ここに置く。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionCheckFermi

namespace Ising2D

variable {M : ℕ}

/-- 参照用ノートの添字周期性 の第一の鎖: `θ̃_{μ+kM} = θ̃_μ + 2π k_ℝ`（人手の 17 行）。

人手の `(M_col)_ℝ` は `M_col ∈ ℤ` の `ι_{ℤ→ℝ}` による像である。`thetaTilde` の定義の分母は名前を付けた写像の像
`((inclusionNNtoZZ M : ℤ) : ℝ)` だが、この鎖は主張の添字 `μ + k * M` に合わせて `((M : ℤ) : ℝ)` で書く
（分母と、分子の `(kM_col)_ℝ` から 3 行目で分ける因子の両方）。定義を開く 1 行目と 13 行目で、分母の像を
`inclusionNNtoZZ_eq_natCast` により Lean の `Nat.cast` へ移す（Lean だけの段）。
人手の `2π` は 1 つの実数で、Lean の `2 * Real.pi` に当たる。9 行目の分配律が作る形は `2π(k_ℝ(M_col)_ℝ)` である。
人手 `def_real_difference`（`y − z := y + (−z)`）は mathlib の `sub_eq_add_neg`、
人手 `def_real_quotient`（`y/z := y z^{-1}`）は具体版 `real_div_eq_mul_inv`、その乗法の逆元（`z z^{-1} = 1_ℝ`）は
`real_mul_inv_cancel` で受ける（どちらも分母 `(M_col)_ℝ ≠ 0_ℝ` を渡す）。 -/
theorem thetaTilde_add_int_mul (M : ℕ) (hM : M ≠ 0) (μ k : ℤ) :
    thetaTilde M (μ + k * M) = thetaTilde M μ + 2 * Real.pi * (k : ℝ) := by
  have hM' : ((M : ℤ) : ℝ) ≠ 0 := Int.cast_ne_zero.2 (Int.natCast_ne_zero.2 hM)
  calc thetaTilde M (μ + k * M)
      = 2 * Real.pi * (((μ + k * M : ℤ) : ℝ) - 1 / 2) / ((M : ℤ) : ℝ) := by
        rw [thetaTilde, inclusionNNtoZZ_eq_natCast]   -- Lean だけの段: 分母の像 `ι_{ℕ→ℤ}(M)` を、この鎖の Lean の `Nat.cast` へ移す
                                                  -- 1 行目: `θ̃` の定義を `μ+kM_col` で（`antiperiodic_exp_sum`）
    _ = 2 * Real.pi * (((μ : ℝ) + ((k * M : ℤ) : ℝ)) - 1 / 2) / ((M : ℤ) : ℝ) := by
        rw [inclusion_zz_to_rr_preserves_sum μ (k * M)]
                                                  -- 2 行目: `inclusion_zz_to_rr_preserves_sum`（`a → μ`, `b → kM_col`）
    _ = 2 * Real.pi * (((μ : ℝ) + (k : ℝ) * ((M : ℤ) : ℝ)) - 1 / 2) / ((M : ℤ) : ℝ) := by
        rw [inclusion_zz_to_rr_preserves_product k M]
                                                  -- 3 行目: `inclusion_zz_to_rr_preserves_product`（`a → k`, `b → M_col`）
    _ = 2 * Real.pi * (((k : ℝ) * ((M : ℤ) : ℝ) + (μ : ℝ)) - 1 / 2) / ((M : ℤ) : ℝ) := by
        rw [add_comm (μ : ℝ) ((k : ℝ) * ((M : ℤ) : ℝ))]
                                                  -- 4 行目: ℝ の加法の交換律 `p + q = q + p`（`p → μ_ℝ`, `q → k_ℝ(M_col)_ℝ`。`set_and_algebra_notation`）
    _ = 2 * Real.pi * (((k : ℝ) * ((M : ℤ) : ℝ) + (μ : ℝ)) + (-(1 / 2))) / ((M : ℤ) : ℝ) := by
        rw [sub_eq_add_neg ((k : ℝ) * ((M : ℤ) : ℝ) + (μ : ℝ)) (1 / 2)]
                                                  -- 5 行目: `def_real_difference`（`y → k_ℝ(M_col)_ℝ + μ_ℝ`, `z → 1/2`）
    _ = 2 * Real.pi * ((k : ℝ) * ((M : ℤ) : ℝ) + ((μ : ℝ) + (-(1 / 2)))) / ((M : ℤ) : ℝ) := by
        rw [add_assoc ((k : ℝ) * ((M : ℤ) : ℝ)) (μ : ℝ) (-(1 / 2))]
                                                  -- 6 行目: ℝ の加法の結合律 `(p + q) + s = p + (q + s)`（`p → k_ℝ(M_col)_ℝ`, `q → μ_ℝ`, `s → -1/2`。`set_and_algebra_notation`）
    _ = 2 * Real.pi * ((k : ℝ) * ((M : ℤ) : ℝ) + ((μ : ℝ) - 1 / 2)) / ((M : ℤ) : ℝ) := by
        rw [← sub_eq_add_neg (μ : ℝ) (1 / 2)]     -- 7 行目: `def_real_difference`（`y → μ_ℝ`, `z → 1/2`）を右辺から左辺へ
    _ = 2 * Real.pi * (((μ : ℝ) - 1 / 2) + (k : ℝ) * ((M : ℤ) : ℝ)) / ((M : ℤ) : ℝ) := by
        rw [add_comm ((k : ℝ) * ((M : ℤ) : ℝ)) ((μ : ℝ) - 1 / 2)]
                                                  -- 8 行目: ℝ の加法の交換律 `p + q = q + p`（`p → k_ℝ(M_col)_ℝ`, `q → μ_ℝ - 1/2`。`set_and_algebra_notation`）
    _ = (2 * Real.pi * ((μ : ℝ) - 1 / 2) + 2 * Real.pi * ((k : ℝ) * ((M : ℤ) : ℝ))) / ((M : ℤ) : ℝ) := by
        rw [mul_add]                              -- 9 行目: ℝ の分配律
    _ = (2 * Real.pi * ((μ : ℝ) - 1 / 2) + 2 * Real.pi * ((k : ℝ) * ((M : ℤ) : ℝ))) * ((M : ℤ) : ℝ)⁻¹ := by
        rw [real_div_eq_mul_inv (2 * Real.pi * ((μ : ℝ) - 1 / 2) + 2 * Real.pi * ((k : ℝ) * ((M : ℤ) : ℝ))) _ hM']
                                                  -- 10 行目: `def_real_quotient`
    _ = 2 * Real.pi * ((μ : ℝ) - 1 / 2) * ((M : ℤ) : ℝ)⁻¹
          + 2 * Real.pi * ((k : ℝ) * ((M : ℤ) : ℝ)) * ((M : ℤ) : ℝ)⁻¹ := by
        rw [add_mul]                              -- 11 行目: ℝ の右からの分配律
    _ = 2 * Real.pi * ((μ : ℝ) - 1 / 2) / ((M : ℤ) : ℝ)
          + 2 * Real.pi * ((k : ℝ) * ((M : ℤ) : ℝ)) * ((M : ℤ) : ℝ)⁻¹ := by
        rw [← real_div_eq_mul_inv (2 * Real.pi * ((μ : ℝ) - 1 / 2)) _ hM']
                                                  -- 12 行目: `def_real_quotient` を右辺から左辺へ
    _ = thetaTilde M μ + 2 * Real.pi * ((k : ℝ) * ((M : ℤ) : ℝ)) * ((M : ℤ) : ℝ)⁻¹ := by
        rw [thetaTilde, inclusionNNtoZZ_eq_natCast]   -- 分母の像を `Nat.cast` へ移す段は Lean だけ
                                                  -- 13 行目: `θ̃_μ` の定義（`antiperiodic_exp_sum`）
    _ = thetaTilde M μ + 2 * Real.pi * (k : ℝ) * ((M : ℤ) : ℝ) * ((M : ℤ) : ℝ)⁻¹ := by
        rw [← mul_assoc (2 * Real.pi) (k : ℝ)]   -- 14 行目: ℝ の乗法の結合律を右辺から左辺へ
    _ = thetaTilde M μ + 2 * Real.pi * (k : ℝ) * (((M : ℤ) : ℝ) * ((M : ℤ) : ℝ)⁻¹) := by
        rw [mul_assoc (2 * Real.pi * (k : ℝ))]   -- 15 行目: ℝ の乗法の結合律
    _ = thetaTilde M μ + 2 * Real.pi * (k : ℝ) * 1 := by
        rw [real_mul_inv_cancel _ hM']                -- 16 行目: `def_real_quotient` の乗法の逆元（`(M_col)_ℝ ≠ 0_ℝ`）
    _ = thetaTilde M μ + 2 * Real.pi * (k : ℝ) := by
        rw [mul_one]                              -- 17 行目: ℝ の乗法の単位元

/-- 参照用ノートの添字周期性: `γ_1(θ̃_{μ+kM}) = γ_1(θ̃_μ)`（人手の 2 行。ℝ の値なので `gamma1R` の上で書く）。 -/
theorem gamma1R_thetaTilde_add_int_mul (K : IsingConst) (hM : M ≠ 0) (μ k : ℤ) :
    gamma1R K (thetaTilde M (μ + k * M)) = gamma1R K (thetaTilde M μ) :=
  calc gamma1R K (thetaTilde M (μ + k * M))
      = gamma1R K (thetaTilde M μ + 2 * Real.pi * (k : ℝ)) := by
        rw [thetaTilde_add_int_mul M hM]          -- 1 行目: 上の第一の鎖
    _ = gamma1R K (thetaTilde M μ) := gamma1R_add_two_pi_mul_int K (thetaTilde M μ) k
                                                  -- 2 行目: (1) を `θ = θ̃_μ` で

/-- 参照用ノートの添字周期性: `γ_2(θ̃_{μ+kM}) = γ_2(θ̃_μ)`。 -/
theorem gamma2_thetaTilde_add_int_mul (K : IsingConst) (hM : M ≠ 0) (μ k : ℤ) :
    gamma2 K (thetaTilde M (μ + k * M)) = gamma2 K (thetaTilde M μ) := by
  rw [thetaTilde_add_int_mul M hM, gamma2_add_two_pi_mul_int]

/-- 参照用ノートの添字周期性 の第二の鎖: `-θ̃_{μ+kM} = (-θ̃_μ) + 2π(-k)_ℝ`（人手の 4 行）。 -/
theorem neg_thetaTilde_add_int_mul (M : ℕ) (hM : M ≠ 0) (μ k : ℤ) :
    -thetaTilde M (μ + k * M) = -thetaTilde M μ + 2 * Real.pi * ((-k : ℤ) : ℝ) :=
  calc -thetaTilde M (μ + k * M)
      = -(thetaTilde M μ + 2 * Real.pi * (k : ℝ)) := by
        rw [thetaTilde_add_int_mul M hM]          -- 1 行目: 上の鎖（`thetaTilde_add_int_mul`）
    _ = (-thetaTilde M μ) + (-(2 * Real.pi * (k : ℝ))) :=
        real_negation_of_sum_is_sum_of_negations _ _
                                                  -- 2 行目: `real_negation_of_sum_is_sum_of_negations`（`x → θ̃_μ`, `y → 2πk_ℝ`）
    _ = (-thetaTilde M μ) + 2 * Real.pi * (-(k : ℝ)) := by
        rw [real_times_negation_is_negation_of_product]
                                                  -- 3 行目: `real_times_negation_is_negation_of_product`（`x → 2π`, `t → k_ℝ`）を右辺から左辺へ
    _ = -thetaTilde M μ + 2 * Real.pi * ((-k : ℤ) : ℝ) := by
        rw [periodicity_prep_int_cast_neg]        -- 4 行目: 準備の第二

/-- 参照用ノートの添字周期性: `γ_2(-θ̃_{μ+kM}) = γ_2(-θ̃_μ)`（人手の 2 行）。 -/
theorem gamma2_neg_thetaTilde_add_int_mul (K : IsingConst) (hM : M ≠ 0) (μ k : ℤ) :
    gamma2 K (-thetaTilde M (μ + k * M)) = gamma2 K (-thetaTilde M μ) :=
  calc gamma2 K (-thetaTilde M (μ + k * M))
      = gamma2 K (-thetaTilde M μ + 2 * Real.pi * ((-k : ℤ) : ℝ)) := by
        rw [neg_thetaTilde_add_int_mul M hM]      -- 1 行目: 上の第二の鎖
    _ = gamma2 K (-thetaTilde M μ) := gamma2_add_two_pi_mul_int K (-thetaTilde M μ) (-k)
                                                  -- 2 行目: (1) を `θ = -θ̃_μ`, `-k ∈ ℤ` で

end Ising2D
