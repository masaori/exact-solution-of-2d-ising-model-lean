/-
# `tr(εV^{(-)}) = (2e^{-K_2}cosh K_1)^{M_col} - (2e^{K_2}sinh K_1)^{M_col}`（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_theorem_trace_of_epsilon_V_minus`、ラベル **`trace_of_epsilon_V_minus`** の Step 3・Step 4・Step 5 と主張）

準備 (P1)〜(P4)・(P6)・Step 1・Step 2 は `ClaimTraceOfEpsilonVMinusReduction.lean` にある。

| 人手 | Lean |
| --- | --- |
| 準備 (P5) と Step 3 の (a)(b)(c) | (+) の側と同じ鎖で、(+) の側の `EigenvalueProblem/EigenvectorOfMaxEigenvalue/ClaimTraceEpsilonVPlusMatrixEntries.lean` の補題（`basisVec_configBasisIso_apply`・`mulVec_basisVec_configBasisIso_apply`・`matExp_smul_openChainD0_apply`・`epsilon_apply_configBasisIso_col`・`V2_apply_configBasisIso_self`・`V2_apply_configBasisIso_neg_self` ほか） |
| Step 4 の二つの鎖（各 7 行） | (+) の側と同じ鎖で、(+) の側の `matExp_openChainD0_mul_epsilon_mul_V2_apply_self`・`matExp_openChainD0_mul_boundaryG_mul_V2_apply_self` |
| Step 5 の二つのトレースの鎖（各 4 行） | (+) の側と同じ鎖で、(+) の側の `trace_matExp_openChainD0_mul_epsilon_mul_V2`・`trace_matExp_openChainD0_mul_boundaryG_mul_V2` |
| Step 5 の組み立ての鎖（13 行）`tr(εV^{(-)}) = ⋯ = (cosh K_1(exp(-K_2M_col)S_cosh) - sinh K_1(exp(K_2M_col)S_sinh))_ℂ` | `trace_epsilon_VMinusOfTransfer_eq_spin_sums` の 13 段（印 `人手 1`〜`人手 13`） |
| Step 5 の実数の鎖（左辺と 8 行）`cosh K_1(exp(-K_2M_col)S_cosh) - sinh K_1(exp(K_2M_col)S_sinh) = ⋯ = (2exp(-K_2)cosh K_1)^{M_col} - (2exp(K_2)sinh K_1)^{M_col}` | `spin_sums_difference_eq_closed_form` の 8 段（印 `人手 1`〜`人手 8`） |
| 同 4 行目の根拠「同じ実数 `∓K_2` を `M_col` 個足すと `∓K_2M_col`」 | (+) の側と同じ根拠で、`finite_sum_of_constant_real`・`finite_sum_of_negated_constant_real` |
| Step 5 の「ゆえに主張の等号が成り立つ」と主張 | `trace_of_epsilon_V_minus` |

組み立ての鎖のうち (−) の側で新しく引く根拠は、`negation_times_complex_is_negation_of_product_in_cc` が `neg_mul_eq_neg_mul_complex`、
`def_complex_difference` が `complex_sub_eq_add_neg`、`real_inclusion_preserves_difference` が `real_inclusion_sub` である。
ほかの根拠は (+) の側の `ClaimTraceEpsilonVPlusClosedForm.lean` の冒頭と同じ具体版を引く。

`S_cosh`・`S_sinh` は Lean では名前を付けず、和 `∑ s : SpinConf M, …` をそのまま書く。主張は `K_1, K_2 ∈ ℝ_{>0}` を使わないので、
Lean は `K_1, K_2 > 0` を仮定しない（本文の仮定より弱い仮定で同じ等式を述べる）。

必要十分版は置かない（(+) の側の `trace_of_epsilon_V_plus` も置いていない。理由は (+) の側の `ClaimTraceEpsilonVPlusClosedForm.lean` の冒頭と同じ）。
-/
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimTraceEpsilonVPlusClosedForm
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimTraceOfEpsilonVMinusReduction
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- **人手 `trace_of_epsilon_V_minus` Step 5 の組み立ての鎖**（13 行）:
`tr(εV^{(-)}) = (cosh K_1(exp(-K_2M_col)S_cosh) - sinh K_1(exp(K_2M_col)S_sinh))_ℂ`。
7 行目までは (+) の側の `trace_epsilon_VPlusOfTransfer_eq_spin_sums` と同じ段で、係数 `(sinh K_1)_ℂ` が `-(sinh K_1)_ℂ` に替わる。 -/
theorem trace_epsilon_VMinusOfTransfer_eq_spin_sums (hM : 2 ≤ M) (K1 K2 : ℝ) :
    (epsilon M * VMinusOfTransfer M K1 K2).trace
      = ((Real.cosh K1 * (Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s))
          - Real.sinh K1 * (Real.exp (K2 * M) * ∑ s : SpinConf M,
              (s (lastSite M (ne_zero_of_two_le_col hM)) : ℝ) * (s (firstSite M (ne_zero_of_two_le_col hM)) : ℝ)
                * Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ) := by
  have hM0 : M ≠ 0 := by omega
  calc (epsilon M * VMinusOfTransfer M K1 K2).trace
      = (epsilon M * V1minus M K1 * V2 M K2).trace :=
        trace_epsilon_VMinusOfTransfer hM _ _                      -- 人手 1: Step 1
    _ = (matExp ((K1 : ℂ) • openChainD0 M)
          * (((Real.cosh K1 : ℝ) : ℂ) • epsilon M + (-((Real.sinh K1 : ℝ) : ℂ)) • boundaryG M hM0)
          * V2 M K2).trace := by
        rw [epsilon_mul_V1minus_eq hM]                             -- 人手 2: Step 2
    _ = (matExp ((K1 : ℂ) • openChainD0 M)
          * ((((Real.cosh K1 : ℝ) : ℂ) • epsilon M + (-((Real.sinh K1 : ℝ) : ℂ)) • boundaryG M hM0)
            * V2 M K2)).trace := by
        rw [mat_mult_associative_tensorPow]                        -- 人手 3: `mat_mult_associative`
    _ = (matExp ((K1 : ℂ) • openChainD0 M)
          * ((((Real.cosh K1 : ℝ) : ℂ) • epsilon M) * V2 M K2
            + ((-((Real.sinh K1 : ℝ) : ℂ)) • boundaryG M hM0) * V2 M K2)).trace := by
        rw [add_mul_matrix_tensorPow]                              -- 人手 4: `mat_mult_distributes_over_sum_in_left_factor`
    _ = (matExp ((K1 : ℂ) • openChainD0 M)
          * (((Real.cosh K1 : ℝ) : ℂ) • (epsilon M * V2 M K2)
            + (-((Real.sinh K1 : ℝ) : ℂ)) • (boundaryG M hM0 * V2 M K2))).trace := by
        -- 人手 5: `scalar_multiple_factors_out_of_left_factor`（2 か所へ同時適用）
        rw [smul_mul_matrix_tensorPow, smul_mul_matrix_tensorPow]
    _ = (matExp ((K1 : ℂ) • openChainD0 M) * (((Real.cosh K1 : ℝ) : ℂ) • (epsilon M * V2 M K2))
          + matExp ((K1 : ℂ) • openChainD0 M)
            * ((-((Real.sinh K1 : ℝ) : ℂ)) • (boundaryG M hM0 * V2 M K2))).trace := by
        rw [mul_add_matrix_tensorPow]                              -- 人手 6: `mat_mult_distributes_over_sum_in_right_factor`
    _ = (((Real.cosh K1 : ℝ) : ℂ) • (matExp ((K1 : ℂ) • openChainD0 M) * (epsilon M * V2 M K2))
          + (-((Real.sinh K1 : ℝ) : ℂ))
            • (matExp ((K1 : ℂ) • openChainD0 M) * (boundaryG M hM0 * V2 M K2))).trace := by
        -- 人手 7: `scalar_multiple_factors_out_of_right_factor`（2 か所へ同時適用）
        rw [mul_smul_matrix_tensorPow, mul_smul_matrix_tensorPow]
    _ = ((Real.cosh K1 : ℝ) : ℂ) * (matExp ((K1 : ℂ) • openChainD0 M) * (epsilon M * V2 M K2)).trace
          + (-((Real.sinh K1 : ℝ) : ℂ))
            * (matExp ((K1 : ℂ) • openChainD0 M) * (boundaryG M hM0 * V2 M K2)).trace :=
        tensorPow_trace_linear (card_conf_is_at_least_one M) _ _ _ _   -- 人手 8: `trace_basic_properties` (1)
    _ = ((Real.cosh K1 : ℝ) : ℂ)
          * ((Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ)
          + (-((Real.sinh K1 : ℝ) : ℂ))
            * ((Real.exp (K2 * M) * ∑ s : SpinConf M,
                (s (lastSite M hM0) : ℝ) * (s (firstSite M hM0) : ℝ)
                  * Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ) := by
        -- 人手 9: 直前の二つの鎖
        have hcosh := trace_matExp_openChainD0_mul_epsilon_mul_V2 hM K1 K2
        have hsinh := trace_matExp_openChainD0_mul_boundaryG_mul_V2 hM hM0 K1 K2
        dsimp only [tensorPowTrace] at hcosh hsinh
        rw [hcosh, hsinh]
    _ = ((Real.cosh K1 : ℝ) : ℂ)
          * ((Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ)
          + -(((Real.sinh K1 : ℝ) : ℂ)
            * ((Real.exp (K2 * M) * ∑ s : SpinConf M,
                (s (lastSite M hM0) : ℝ) * (s (firstSite M hM0) : ℝ)
                  * Real.exp (K1 * openChainEnergy s) : ℝ) : ℂ)) := by
        rw [neg_mul_eq_neg_mul_complex]                            -- 人手 10: `negation_times_complex_is_negation_of_product_in_cc`
    _ = ((Real.cosh K1 * (Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ)
          + -((Real.sinh K1 * (Real.exp (K2 * M) * ∑ s : SpinConf M,
                (s (lastSite M hM0) : ℝ) * (s (firstSite M hM0) : ℝ)
                  * Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ) := by
        -- 人手 11: `real_inclusion_preserves_product`（2 か所へ同時適用）
        rw [real_inclusion_mul, real_inclusion_mul]
    _ = ((Real.cosh K1 * (Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ)
          - ((Real.sinh K1 * (Real.exp (K2 * M) * ∑ s : SpinConf M,
                (s (lastSite M hM0) : ℝ) * (s (firstSite M hM0) : ℝ)
                  * Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ) :=
        (complex_sub_eq_add_neg _ _).symm                          -- 人手 12: `def_complex_difference` を右辺から左辺へ
    _ = ((Real.cosh K1 * (Real.exp (-(K2 * M)) * ∑ s : SpinConf M, Real.exp (K1 * openChainEnergy s))
          - Real.sinh K1 * (Real.exp (K2 * M) * ∑ s : SpinConf M,
              (s (lastSite M hM0) : ℝ) * (s (firstSite M hM0) : ℝ)
                * Real.exp (K1 * openChainEnergy s)) : ℝ) : ℂ) :=
        real_inclusion_sub _ _                                     -- 人手 13: `real_inclusion_preserves_difference`

/-- **人手 `trace_of_epsilon_V_minus` Step 5 の実数の鎖**（左辺と 8 行）:
`cosh K_1(exp(-K_2M_col)S_cosh) - sinh K_1(exp(K_2M_col)S_sinh)
  = (2exp(-K_2)cosh K_1)^{M_col} - (2exp(K_2)sinh K_1)^{M_col}`。
(+) の側の `spin_sums_combination_eq_closed_form` と同じ 8 段で、二項の和が差に替わる。
人手の `M_col` は Lean の `n + 1`（`M_col - 1 ≥ 1` は `1 ≤ n`）。人手の冪 `x^n := ∏_{j=1}^{n} x` は Lean の `x ^ n` で、
両者を行き来する段は `Fin.prod_const` を引く。人手 3 の根拠 `def_finite_product_of_real_numbers` の帰納の式は、
冪へ移した形 `x^{n+1} = x^n x`（Lean の `pow_succ`）で読む。 -/
theorem spin_sums_difference_eq_closed_form (n : ℕ) (hn : 1 ≤ n) (K1 K2 : ℝ) :
    Real.cosh K1 * (Real.exp (-(K2 * ((n + 1 : ℕ) : ℝ)))
          * ∑ s : SpinConf (n + 1), Real.exp (K1 * openChainEnergy s))
        - Real.sinh K1 * (Real.exp (K2 * ((n + 1 : ℕ) : ℝ))
          * ∑ s : SpinConf (n + 1), (s (lastSite (n + 1) (Nat.succ_ne_zero n)) : ℝ)
              * (s (firstSite (n + 1) (Nat.succ_ne_zero n)) : ℝ) * Real.exp (K1 * openChainEnergy s))
      = (2 * Real.exp (-K2) * Real.cosh K1) ^ (n + 1) - (2 * Real.exp K2 * Real.sinh K1) ^ (n + 1) := by
  have hM : 2 ≤ n + 1 := by omega
  calc Real.cosh K1 * (Real.exp (-(K2 * ((n + 1 : ℕ) : ℝ)))
            * ∑ s : SpinConf (n + 1), Real.exp (K1 * openChainEnergy s))
        - Real.sinh K1 * (Real.exp (K2 * ((n + 1 : ℕ) : ℝ))
          * ∑ s : SpinConf (n + 1), (s (lastSite (n + 1) (Nat.succ_ne_zero n)) : ℝ)
              * (s (firstSite (n + 1) (Nat.succ_ne_zero n)) : ℝ) * Real.exp (K1 * openChainEnergy s))
      = Real.cosh K1 * (Real.exp (-(K2 * ((n + 1 : ℕ) : ℝ))) * (2 * (2 * Real.cosh K1) ^ (n + 1 - 1)))
        - Real.sinh K1 * (Real.exp (K2 * ((n + 1 : ℕ) : ℝ)) * (2 * (2 * Real.sinh K1) ^ (n + 1 - 1))) := by
        -- 人手 1: `open_chain_partition_sum` と `open_chain_endpoint_product_sum` を `K = K_1` に
        rw [open_chain_partition_sum hM K1, open_chain_endpoint_product_sum hM K1]
    _ = Real.exp (-(K2 * ((n + 1 : ℕ) : ℝ))) * ((2 * Real.cosh K1) ^ n * (2 * Real.cosh K1))
        - Real.exp (K2 * ((n + 1 : ℕ) : ℝ)) * ((2 * Real.sinh K1) ^ n * (2 * Real.sinh K1)) := by
        -- 人手 2: ℝ の積の可換律・結合律（指数の `n + 1 - 1` は Lean の自然数の引き算で、`n` と同じ数）
        rw [Nat.add_sub_cancel]
        ac_rfl
    _ = Real.exp (-(K2 * ((n + 1 : ℕ) : ℝ))) * (2 * Real.cosh K1) ^ (n + 1)
        - Real.exp (K2 * ((n + 1 : ℕ) : ℝ)) * (2 * Real.sinh K1) ^ (n + 1) := by
        -- 人手 3: `def_finite_product_of_real_numbers` の帰納的定義（`x^{n+1} = x^n x`、2 か所へ同時に、右辺から左辺へ）
        rw [← pow_succ, ← pow_succ]
    _ = Real.exp (∑ _j : Fin (n + 1), (-K2)) * (2 * Real.cosh K1) ^ (n + 1)
        - Real.exp (∑ _j : Fin (n + 1), K2) * (2 * Real.sinh K1) ^ (n + 1) := by
        -- 人手 4: ℝ の有限和: 同じ実数 `∓K_2` を `M_col` 個足すと `∓K_2M_col`
        rw [finite_sum_of_negated_constant_real, finite_sum_of_constant_real]
    _ = (∏ _j : Fin (n + 1), Real.exp (-K2)) * (2 * Real.cosh K1) ^ (n + 1)
        - (∏ _j : Fin (n + 1), Real.exp K2) * (2 * Real.sinh K1) ^ (n + 1) := by
        -- 人手 5: `real_exp_of_finite_sum`（2 か所へ同時に）
        rw [real_exp_of_finite_sum n (fun _ => -K2), real_exp_of_finite_sum n (fun _ => K2)]
    _ = (∏ _j : Fin (n + 1), Real.exp (-K2)) * (∏ _j : Fin (n + 1), 2 * Real.cosh K1)
        - (∏ _j : Fin (n + 1), Real.exp K2) * (∏ _j : Fin (n + 1), 2 * Real.sinh K1) := by
        -- 人手 6: 冪の定義 `x^n := ∏_{j=1}^{n} x`（2 か所へ同時に、右辺から左辺へ）
        rw [Fin.prod_const (n + 1) (2 * Real.cosh K1), Fin.prod_const (n + 1) (2 * Real.sinh K1)]
    _ = (∏ _j : Fin (n + 1), Real.exp (-K2) * (2 * Real.cosh K1))
        - (∏ _j : Fin (n + 1), Real.exp K2 * (2 * Real.sinh K1)) := by
        -- 人手 7: `finite_product_of_real_products`（2 か所へ同時に、右辺から左辺へ）
        rw [finite_product_of_real_products n (fun _ => Real.exp (-K2)) (fun _ => 2 * Real.cosh K1),
          finite_product_of_real_products n (fun _ => Real.exp K2) (fun _ => 2 * Real.sinh K1)]
    _ = (2 * Real.exp (-K2) * Real.cosh K1) ^ (n + 1) - (2 * Real.exp K2 * Real.sinh K1) ^ (n + 1) := by
        -- 人手 8: ℝ の積の可換律・結合律と冪の定義
        rw [Fin.prod_const, Fin.prod_const]
        ac_rfl

/-- **人手 `trace_of_epsilon_V_minus`**:
`tr(εV^{(-)}) = ((2exp(-K_2)cosh K_1)^{M_col} - (2exp(K_2)sinh K_1)^{M_col})_ℂ`（`M_col ≥ 2`）。

人手 Step 5 の「ゆえに主張の等号が成り立つ」: 組み立ての鎖（`trace_epsilon_VMinusOfTransfer_eq_spin_sums`）の右辺の
括弧の中の実数を、実数の鎖（`spin_sums_difference_eq_closed_form`）で書き換える。 -/
theorem trace_of_epsilon_V_minus (hM : 2 ≤ M) (K1 K2 : ℝ) :
    (epsilon M * VMinusOfTransfer M K1 K2).trace
      = (((2 * Real.exp (-K2) * Real.cosh K1) ^ M - (2 * Real.exp K2 * Real.sinh K1) ^ M : ℝ) : ℂ) := by
  obtain ⟨n, rfl⟩ : ∃ n : ℕ, M = n + 1 := ⟨M - 1, by omega⟩
  rw [trace_epsilon_VMinusOfTransfer_eq_spin_sums hM K1 K2,
    spin_sums_difference_eq_closed_form n (by omega) K1 K2]

end Ising2D
