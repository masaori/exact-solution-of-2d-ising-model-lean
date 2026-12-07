/-
# `check(Z)`, `check(Y)` の添字の周期性と、共役添字 `1-μ` の恒等式（**具体版**。参照用）

対応する人手の主張は、本文から参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ
退避した次のものである（2026-12-07。どれも最終定理に繋がらず、本文のどのブロックからも根拠として引かれない）。

* `half_integer_phase_periodicity`（もと `structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の
  `evensector_claim_half_integer_phase_periodicity`）: `thetaTilde_period_for_checkZY`・`checkPhase_period_for_checkZY`
* `half_integer_checkZ_periodicity`・`half_integer_checkY_periodicity`（同じファイルの
  `evensector_003_claim_half_integer_checkZ_periodicity`・`evensector_003_claim_half_integer_checkY_periodicity`）:
  `checkZ_period`・`checkY_period`
* `def_half_integer_modes`（もと `structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
  `evensector_003_definition_half_integer_modes`）: `thetaTilde_one_sub`
* 本文 `conjugate_index_of_check_Z_Y` の (3)（同じファイルの `evensector_003b_claim_conjugate_index_of_check_Z_Y`）:
  `checkZ_conj`・`checkY_conj`

本文に残る `conjugate_index_of_check_Z_Y` の (1)(2) の具体版は
`Ising2D/EigenvalueProblem/DiagonalizationAndExponentialForm/ClaimConjugateIndex.lean`。
添字の周期性を必要十分版 `Ising2D.NecSuf.transform_periodic` の特殊化として導いた記録は、同じフォルダの
`ClaimCheckZYIndexPeriodicityUnusedFromNecSuf.lean`。
本ファイルはその形式化の記録である。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionHalfIntegerModes

namespace Ising2D

variable {M : ℕ}

/-- 人手 `half_integer_phase_periodicity` の準備の鎖: `θ~_{μ+M} = θ~_μ + 2π`（人手の 11 行と 1 段ずつ対応）。 -/
theorem thetaTilde_period_for_checkZY (hM : M ≠ 0) (μ : ℤ) :
    thetaTilde M (μ + inclusionNNtoZZ M) = thetaTilde M μ + 2 * Real.pi := by
  -- 人手の前置き「`antiperiodic_exp_sum` より `(M_col)_ℝ ≠ 0_ℝ`」。Lean は `M ≠ 0` から、像 `ι_{ℕ→ℤ}(M)` を
  -- Lean の `Nat.cast` へ移して示す（Lean だけの段）
  have hM' : ((inclusionNNtoZZ M : ℤ) : ℝ) ≠ 0 := by
    rw [inclusionNNtoZZ_eq_natCast]
    exact Int.cast_ne_zero.2 (Int.natCast_ne_zero.2 hM)
  calc thetaTilde M (μ + inclusionNNtoZZ M)
      = 2 * Real.pi * (((μ + inclusionNNtoZZ M : ℤ) : ℝ) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ) := rfl
                                                  -- 1 行目: `θ~` の定義を `μ+M_col` で（`antiperiodic_exp_sum`）
    _ = 2 * Real.pi * (((μ : ℝ) + ((inclusionNNtoZZ M : ℤ) : ℝ)) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [inclusion_zz_to_rr_preserves_sum μ (inclusionNNtoZZ M)]
                                                  -- 2 行目: `inclusion_zz_to_rr_preserves_sum`（`a → μ`, `b → M_col`）
    _ = 2 * Real.pi * ((((inclusionNNtoZZ M : ℤ) : ℝ) + (μ : ℝ)) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [add_comm (μ : ℝ)]                     -- 3 行目: ℝ の加法の交換律
    _ = 2 * Real.pi * ((((inclusionNNtoZZ M : ℤ) : ℝ) + (μ : ℝ)) + (-(1 / 2))) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [sub_eq_add_neg]                       -- 4 行目: `def_real_difference`
    _ = 2 * Real.pi * (((inclusionNNtoZZ M : ℤ) : ℝ) + ((μ : ℝ) + (-(1 / 2)))) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [add_assoc]                            -- 5 行目: ℝ の加法の結合律
    _ = 2 * Real.pi * (((inclusionNNtoZZ M : ℤ) : ℝ) + ((μ : ℝ) - 1 / 2)) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [← sub_eq_add_neg]                     -- 6 行目: `def_real_difference` を右辺から左辺へ
    _ = 2 * Real.pi * (((μ : ℝ) - 1 / 2) + ((inclusionNNtoZZ M : ℤ) : ℝ)) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [add_comm ((inclusionNNtoZZ M : ℤ) : ℝ)]               -- 7 行目: ℝ の加法の交換律
    _ = (2 * Real.pi * ((μ : ℝ) - 1 / 2) + 2 * Real.pi * ((inclusionNNtoZZ M : ℤ) : ℝ)) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [mul_add]                              -- 8 行目: ℝ の分配律
    _ = 2 * Real.pi * ((μ : ℝ) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ) + 2 * Real.pi * ((inclusionNNtoZZ M : ℤ) : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ) :=
        add_div _ _ _                             -- 9 行目: `(M_col)_ℝ ≠ 0_ℝ` を分母とする分数の和
    _ = thetaTilde M μ + 2 * Real.pi * ((inclusionNNtoZZ M : ℤ) : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ) := rfl
                                                  -- 10 行目: `θ~_μ` の定義（`antiperiodic_exp_sum`）
    _ = thetaTilde M μ + 2 * Real.pi := by
        rw [mul_div_cancel_right₀ _ hM']          -- 11 行目: `(M_col)_ℝ ≠ 0_ℝ` による約分

/-- **`half_integer_phase_periodicity`**: `exp(-i(j_ℝθ~_{μ+M})_ℂ) = exp(-i(j_ℝθ~_μ)_ℂ)`。
calc の 2〜9 段目が人手の主張の鎖の 7 行に対応する（人手の 3 行目だけが 4・5 段目の 2 段で、ほかは 1 段ずつ）。1 段目と末尾の段は `checkPhase` を人手の
`exp((-i)(·)_ℂ)` と読む段（`checkPhase_eq_exp_neg_I_mul`）である。人手の「上の鎖を 2 箇所へ同時代入」は
`thetaTilde_period_for_checkZY` と、`j_ℝ(θ~_μ + 2π) = j_ℝθ~_μ + j_ℝ·2π` の ℝ の分配律の 2 段で受ける
（人手は分配と積の交換を準備の鎖 `j_ℝθ~_{μ+M} = j_ℝθ~_μ + 2πj_ℝ` で済ませ、Lean は `2πj_ℝ` を `j_ℝ·(2π)` の形のまま
`Real.cos_add_int_mul_two_pi` に渡す）。 -/
theorem checkPhase_period_for_checkZY (hM : M ≠ 0) (j μ : ℤ) :
    checkPhase M j (μ + inclusionNNtoZZ M) = checkPhase M j μ := by
  calc
    checkPhase M j (μ + inclusionNNtoZZ M)
        = Complex.exp ((-Complex.I) * (((j : ℝ) * thetaTilde M (μ + inclusionNNtoZZ M) : ℝ) : ℂ)) :=
          checkPhase_eq_exp_neg_I_mul hM j _
    -- 人手 1 行目: `negative_i_times_complex_is_negation_of_i_times`（`z → (j_ℝθ~_{μ+M})_ℂ`）
    _ = Complex.exp (-(Complex.I * (((j : ℝ) * thetaTilde M (μ + inclusionNNtoZZ M) : ℝ) : ℂ))) := by
          rw [neg_I_mul_eq_neg_of_I_mul]
    -- 人手 2 行目: `exp_of_negative_i_real_as_cos_minus_i_sin`（`θ = j_ℝθ~_{μ+M}`）
    _ = (Real.cos ((j : ℝ) * thetaTilde M (μ + inclusionNNtoZZ M)) : ℂ)
            - Complex.I * (Real.sin ((j : ℝ) * thetaTilde M (μ + inclusionNNtoZZ M)) : ℂ) :=
          exp_neg_I_mul_real_eq_cos_sub_I_mul_sin _
    -- 人手 3 行目: 上の鎖を 2 箇所へ同時代入
    _ = (Real.cos ((j : ℝ) * (thetaTilde M μ + 2 * Real.pi)) : ℂ)
            - Complex.I * (Real.sin ((j : ℝ) * (thetaTilde M μ + 2 * Real.pi)) : ℂ) := by
          rw [thetaTilde_period_for_checkZY hM]
    -- 人手 3 行目（続き）: 準備の鎖の ℝ の分配律
    _ = (Real.cos ((j : ℝ) * thetaTilde M μ + (j : ℝ) * (2 * Real.pi)) : ℂ)
            - Complex.I *
                (Real.sin ((j : ℝ) * thetaTilde M μ + (j : ℝ) * (2 * Real.pi)) : ℂ) := by
          rw [mul_add]
    -- 人手 4 行目: `j ∈ ℤ` と `cos` の `2π` 周期性（`x → j_ℝθ~_μ`、`n → j`）
    _ = (Real.cos ((j : ℝ) * thetaTilde M μ) : ℂ)
            - Complex.I *
                (Real.sin ((j : ℝ) * thetaTilde M μ + (j : ℝ) * (2 * Real.pi)) : ℂ) := by
          rw [Real.cos_add_int_mul_two_pi]
    -- 人手 5 行目: `j ∈ ℤ` と `sin` の `2π` 周期性（`x → j_ℝθ~_μ`、`n → j`）
    _ = (Real.cos ((j : ℝ) * thetaTilde M μ) : ℂ)
            - Complex.I * (Real.sin ((j : ℝ) * thetaTilde M μ) : ℂ) := by
          rw [Real.sin_add_int_mul_two_pi]
    -- 人手 6 行目: `exp_of_negative_i_real_as_cos_minus_i_sin`（`θ = j_ℝθ~_μ`、右辺から左辺へ）
    _ = Complex.exp (-(Complex.I * (((j : ℝ) * thetaTilde M μ : ℝ) : ℂ))) :=
          (exp_neg_I_mul_real_eq_cos_sub_I_mul_sin _).symm
    -- 人手 7 行目: `negative_i_times_complex_is_negation_of_i_times` を右辺から左辺へ
    _ = Complex.exp ((-Complex.I) * (((j : ℝ) * thetaTilde M μ : ℝ) : ℂ)) := by
          rw [neg_I_mul_eq_neg_of_I_mul]
    _ = checkPhase M j μ := (checkPhase_eq_exp_neg_I_mul hM j μ).symm

/-- **`half_integer_checkZ_periodicity`**: `check(Z)_{μ+M} = check(Z)_μ`。 -/
theorem checkZ_period (hM : M ≠ 0) (μ : ℤ) : checkZ M (μ + inclusionNNtoZZ M) = checkZ M μ := by
  calc
    checkZ M (μ + inclusionNNtoZZ M) =
        ∑ j : Fin M, checkPhase M (finIndexToZZ M j) (μ + inclusionNNtoZZ M) • Z j := rfl
    _ = ∑ j : Fin M, checkPhase M (finIndexToZZ M j) μ • Z j :=
      Finset.sum_congr rfl fun j _ => by rw [checkPhase_period_for_checkZY hM]
    _ = checkZ M μ := rfl

/-- **`half_integer_checkY_periodicity`**: `check(Y)_{μ+M} = check(Y)_μ`。 -/
theorem checkY_period (hM : M ≠ 0) (μ : ℤ) : checkY M (μ + inclusionNNtoZZ M) = checkY M μ := by
  calc
    checkY M (μ + inclusionNNtoZZ M) =
        ∑ j : Fin M, checkPhase M (finIndexToZZ M j) (μ + inclusionNNtoZZ M) • Y j := rfl
    _ = ∑ j : Fin M, checkPhase M (finIndexToZZ M j) μ • Y j :=
      Finset.sum_congr rfl fun j _ => by rw [checkPhase_period_for_checkZY hM]
    _ = checkY M μ := rfl

/-- **(3) 共役添字**: `θ~_{1-μ} = -θ~_μ`（人手 `def_half_integer_modes` の証明の 14 行と 1 段ずつ対応）。 -/
theorem thetaTilde_one_sub (M : ℕ) (μ : ℤ) : thetaTilde M (1 - μ) = -thetaTilde M μ := by
  calc thetaTilde M (1 - μ)
      = 2 * Real.pi * (((1 - μ : ℤ) : ℝ) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ) := rfl
                                                  -- 1 行目: `θ~` の定義を `1-μ` で（`antiperiodic_exp_sum`）
    _ = 2 * Real.pi * ((((1 : ℤ) : ℝ) - (μ : ℝ)) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [inclusion_zz_to_rr_preserves_difference 1 μ]
                                                  -- 2 行目: `inclusion_zz_to_rr_preserves_difference`（`a → 1_ℤ`, `b → μ`）
    _ = 2 * Real.pi * (((1 : ℝ) - (μ : ℝ)) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [inclusion_zz_to_rr_of_one_intCast]    -- 3 行目: `inclusion_zz_to_rr_of_one`（`ι_{ℤ→ℝ}(1_ℤ) = 1_ℝ`）
    _ = 2 * Real.pi * (((1 : ℝ) + -(μ : ℝ)) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [sub_eq_add_neg (1 : ℝ) (μ : ℝ)]       -- 4 行目: `def_real_difference`（`y → 1_ℝ`, `z → μ_ℝ`）
    _ = 2 * Real.pi * (((1 : ℝ) + -(μ : ℝ)) + -(1 / 2)) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [sub_eq_add_neg ((1 : ℝ) + -(μ : ℝ)) (1 / 2)]
                                                  -- 5 行目: `def_real_difference`（`y → 1_ℝ + (-μ_ℝ)`, `z → 1/2`）
    _ = 2 * Real.pi * ((1 : ℝ) + (-(μ : ℝ) + -(1 / 2))) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [add_assoc]                            -- 6 行目: ℝ の加法の結合律
    _ = 2 * Real.pi * ((1 : ℝ) + (-(1 / 2) + -(μ : ℝ))) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [add_comm (-(μ : ℝ))]                  -- 7 行目: ℝ の加法の交換律
    _ = 2 * Real.pi * (((1 : ℝ) + -(1 / 2)) + -(μ : ℝ)) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [← add_assoc]                          -- 8 行目: ℝ の加法の結合律を右辺から左辺へ
    _ = 2 * Real.pi * (((1 : ℝ) - 1 / 2) + -(μ : ℝ)) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [← sub_eq_add_neg (1 : ℝ) (1 / 2)]     -- 9 行目: `def_real_difference`（`y → 1_ℝ`, `z → 1/2`）を右辺から左辺へ
    _ = 2 * Real.pi * (((1 : ℝ) - 1 / 2) - (μ : ℝ)) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [← sub_eq_add_neg ((1 : ℝ) - 1 / 2) (μ : ℝ)]
                                                  -- 10 行目: `def_real_difference`（`y → 1_ℝ - 1/2`, `z → μ_ℝ`）を右辺から左辺へ
    _ = 2 * Real.pi * ((1 / 2 : ℝ) - (μ : ℝ)) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [show (1 : ℝ) - 1 / 2 = 1 / 2 by norm_num]
                                                  -- 11 行目: `1_ℝ - 1/2 = 1/2`
    _ = 2 * Real.pi * (-((μ : ℝ) - 1 / 2)) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [neg_sub]                              -- 12 行目: `1/2 - μ_ℝ = -(μ_ℝ - 1/2)`
    _ = -(2 * Real.pi * ((μ : ℝ) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ)) := by
        rw [mul_neg, neg_div]                     -- 13 行目: 積と分数から `-1` をくくり出す
    _ = -thetaTilde M μ := rfl                    -- 14 行目: `θ~_μ` の定義（`antiperiodic_exp_sum`）

/-- **(3)**: `check(Z)_{M+1-μ} = check(Z)_{1-μ}`。

人手の式変形どおり、添字を `(1-μ)+M` と書き直し、`half_integer_checkZ_periodicity`
（`checkZ_period`）を添字 `1-μ` に当てる。 -/
theorem checkZ_conj (hM : M ≠ 0) (μ : ℤ) : checkZ M ((M : ℤ) + 1 - μ) = checkZ M (1 - μ) := by
  calc
    checkZ M ((M : ℤ) + 1 - μ) = checkZ M ((1 - μ) + inclusionNNtoZZ M) := by
      -- Lean だけの段: 主張の Lean の `Nat.cast` の `(M : ℤ)` を、`checkZ_period` の像 `ι_{ℕ→ℤ}(M)` へ移す
      rw [inclusionNNtoZZ_eq_natCast]
      -- 人手の段: 添字 `M_col+1-μ` を `(1-μ)+M_col` と書き直す（ℤ の加法の交換律・結合律）
      rw [show (M : ℤ) + 1 - μ = (1 - μ) + (M : ℤ) by ring]
    _ = checkZ M (1 - μ) := checkZ_period hM (1 - μ)

/-- **(3)**: `check(Y)_{M+1-μ} = check(Y)_{1-μ}`。

人手の式変形どおり、添字を `(1-μ)+M` と書き直し、`half_integer_checkY_periodicity`
（`checkY_period`）を添字 `1-μ` に当てる。 -/
theorem checkY_conj (hM : M ≠ 0) (μ : ℤ) : checkY M ((M : ℤ) + 1 - μ) = checkY M (1 - μ) := by
  calc
    checkY M ((M : ℤ) + 1 - μ) = checkY M ((1 - μ) + inclusionNNtoZZ M) := by
      -- Lean だけの段: 主張の Lean の `Nat.cast` の `(M : ℤ)` を、`checkY_period` の像 `ι_{ℕ→ℤ}(M)` へ移す
      rw [inclusionNNtoZZ_eq_natCast]
      -- 人手の段: 添字 `M_col+1-μ` を `(1-μ)+M_col` と書き直す（ℤ の加法の交換律・結合律）
      rw [show (M : ℤ) + 1 - μ = (1 - μ) + (M : ℤ) by ring]
    _ = checkY M (1 - μ) := checkY_period hM (1 - μ)

end Ising2D
