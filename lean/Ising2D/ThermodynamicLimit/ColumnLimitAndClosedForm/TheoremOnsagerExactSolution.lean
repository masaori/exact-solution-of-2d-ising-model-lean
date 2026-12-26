/-
# 2 次元 Ising 模型の厳密解（Onsager の自由エネルギー）（具体版）

正本: `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`
（`closing_010_theorem_onsager_exact_solution`、ラベル **`onsager_exact_solution`**。その証明の Step 2 が引く
`column_limit_claim_c_between_Lambda_half_and_twice_Lambda_half`、ラベル **`c_between_Lambda_half_and_twice_Lambda_half`** も同じファイルにある）

本プロジェクトの結論（具体的な分配関数についての主張 `onsager_exact_solution_unconditional`）は
`TheoremOnsagerUnconditional.lean` にあり、本ファイルはその Step 2 の上からの評価と Step 3 を置く。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| Step 1（`N_row → ∞`） | `onsager_limit_in_N_row_physical`（`ThermodynamicLimit/RowLimitAndMaxEigenvalue/PhysicalLimitInNRow.lean`、人手 `limit_of_log_Z_in_N_row`） |
| Step 2（`c_between_Lambda_half_and_twice_Lambda_half` を引く `Λ^{(1/2)}_M ≤ c(M) ≤ 2Λ^{(1/2)}_M`） | 通しの定理では `rayleighSup_sandwich_LambdaM_physical`（`TheoremOnsagerUnconditional.lean`。下の 2 行の組で、Step 2 は `c_le_twice_c_plus_physical`） |
| `c_between_Lambda_half_and_twice_Lambda_half` Step 1（`c(M) ≥ c_+(M) = Λ^{(1/2)}_M`） | `rayleighSup_sandwich_LambdaM_physical` の前半の 2 段（`c_plus_equals_Lambda_half_integer`（`c_plus_eq_LambdaM_half_physical`）と `c_plus_le_c`） |
| `c_between_Lambda_half_and_twice_Lambda_half` Step 2（`c(M) ≤ 2c_+(M) = 2Λ^{(1/2)}_M`） | `c_le_twice_c_plus_physical`（準備の各行と 3 つの鎖と 1 対 1。通しの定理はこれを `rayleighSup_sandwich_LambdaM_physical` から引く） |
| Step 3（挟み撃ち、`M → ∞`） | `onsager_limit_in_M`（`log` の単調性、`(log 2)/M → 0`、章 012 の `Ising2D.onsager_free_energy_expression` を `δ = 1/2` で適用） |
| 主張 | `onsager_exact_solution_unconditional`（`TheoremOnsagerUnconditional.lean`） |

人手 `c_between_Lambda_half_and_twice_Lambda_half` の Step 2 は、`W_ℝ`・`ε_ℝ` について、`u_k := |x_k|`・
`v_k := u_k + (ε_ℝu)_k`・`v̂_k := v_k/‖v‖` の性質を本文の主張（`real_bilinear_value_at_most_value_at_absolute_vector`・
`epsilon_real_fixes_sum_of_vector_and_its_image`・`norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four`・
`W_real_bilinear_value_at_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_at_least_twice`・
`real_matrix_fixed_vector_stays_fixed_after_normalization`・`real_bilinear_value_of_normalized_vector` ほか）で 1 つずつ引く。
具体版 `c_le_twice_c_plus_physical` は、具体的な `W_ℝ`（`def_W_real` の Lean `physicalSymTransferR`。`M_col = n + 1`）と `ε_ℝ = epsilonReal n` について、
その準備の各行と鎖の各行を同じ順に引く。

成分が正で `ε` と可換な実対称行列 `W` 一般について Step 2 を必要十分版の記録 `NecSuf.rayleighSup_le_two_mul_evenSectorRayleighSup`
の特殊化として述べた形式化の記録 `onsager_step3_c_le_two_c_plus` は、導出 `TheoremOnsagerExactSolutionFromNecSuf.lean` にある。
人手の鎖と 1 対 1 ではなく、通しの定理はこれを使わない。

以前の形式化は、本文から参照用ノート `structured-latex/notes/minus_sector_not_adopted.ts` へ退避した
章 019 の `c_equals_c_plus`（`c(M) = max(c_+, c_-) = c_+(M)`）を使って挟み撃ちなしに
`c(M) = Λ^{(1/2)}_M` を出していた。いまは人手の本文と同じく、`c_-(M)` に触れない
`Λ ≤ c(M) ≤ 2Λ` の挟み撃ちで述べる。章 019 の Lean（`RoutesNotAdopted/MinusSector/`）は形式化の記録として残してあり、
本ファイルはそれに依存しない。

本ファイルには必要十分版を置かない。`c_between_Lambda_half_and_twice_Lambda_half` の Step 2 の具体版 `c_le_twice_c_plus_physical` は、
準備で本文の主張を 1 つずつ引き、それらの結論を上限の性質と ℝ の四則演算・大小でつなぐだけで、引いた主張の外に
取り払える構造を持たない（`ε_ℝ`・`W_ℝ` のどの性質が効くかは、引いた各主張のファイルが書いている）。Step 1・Step 3 は
既存の必要十分版（`NecSuf/LogSqueeze.lean` の `abs_div_sub_le_of_sandwich`・`tendsto_of_abs_sub_le_div`、
`NecSuf/RiemannSum.lean` の `tendsto_riemann_sum`）を章 012 が既に系として使っており、本ファイルは
それらの具体版を接続するだけだからである。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionRealAbsoluteValue
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimRealLogOfProduct
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.TheoremCPlusEqualsLambda
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimCPlusLeC
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimLimitInNRow
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.TheoremOnsagerFreeEnergy
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonRealCommutesWithWRealAndWRealHasPositiveEntries
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimSumOfNonnegativeVectorAndItsEpsilonRealImageIsNonzero
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonRealFixesSumOfVectorAndItsImage
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimNormSquaredOfSumOfUnitVectorAndItsEpsilonRealImageIsAtMostFour
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimWRealBilinearValueAtSumOfNonnegativeVectorAndItsEpsilonRealImageIsAtLeastTwice
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimRealBilinearValueAtMostValueAtAbsoluteVector
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimNormOfVectorOfAbsoluteValuesEqualsNorm
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimNormOfNormalizedRealVectorIsOne
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimRealMatrixFixedVectorStaysFixedAfterNormalization
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimRealBilinearValueOfNormalizedVector
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimRealBilinearValueWithNonnegativeEntriesAndScalarMultiple
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo

namespace Ising2D

open Matrix Filter
open scoped Topology

variable {M : ℕ}

/-! ## `c_between_Lambda_half_and_twice_Lambda_half` の Step 2 の不等式 `c(M) ≤ 2c_+(M)` -/

/-- **人手証明 `c_between_Lambda_half_and_twice_Lambda_half` Step 2 の具体版**（人手の準備と 3 つの鎖と 1 対 1）:
`d = 2^{M_col}`、`M_col = n + 1`、`W_ℝ`（`def_W_real`。Lean は `physicalSymTransferR`）、`ε_ℝ`（`def_epsilon_real`）について、
`Λ = c_+(M_col)`（人手は `c_plus_equals_Lambda_half_integer` で与える。ここでは仮定 `hΛ`）なら `c(M_col) ≤ 2Λ`。

- 人手の `x ∈ ℝ^d`、`‖x‖ = 1` は、Lean の `𝓡`（`rayleighSet`）の条件 `vecNorm x = 1` で受け取る。
- 人手の `u, v, v̂` は成分の等式で置く。Lean も `u k := |x k|`・`v k := u k + (ε_ℝu) k`・`v̂ k := v k / ‖v‖` の関数として置き、
  引く主張の成分の仮定は `fun k => rfl` で渡す。
- 人手の `v̂^⊤W_ℝv̂ ∈ 𝓡_+`（`def_sector_rayleigh_sup`、`x → v̂`）は `evenSectorSet` の元であることで、条件 `‖v̂‖ = 1` をそのまま渡す。
- 人手の二乗 `‖v‖^2` は `def_power_of_real_number` の冪（`m = 2`）で、Lean の `vecNorm v ^ 2`（`Monoid.npow`）と同じものである。
  準備の `‖v‖^2 = ‖v‖‖v‖` は `square_of_real_number_is_product`（`r → ‖v‖`）で、`hv2pos` の 1 段目に当たる。
- 人手の設定の `K_1, K_2 ∈ ℝ_{>0}` を `hK1`・`hK2` で受け、準備で引く `W_real_has_positive_entries`・
  `W_real_bilinear_value_at_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_at_least_twice`（どちらも人手どおり
  `K_1, K_2 > 0` を取る）へ渡す。 -/
theorem c_le_twice_c_plus_physical (n : ℕ) {K1 K2 : ℝ} (hK1 : 0 < K1) (hK2 : 0 < K2) (Λ : ℝ)
    (hΛ : Λ = evenSectorRayleighSup (card_conf_is_at_least_one (n + 1)) (physicalSymTransferR (n + 1) K1 K2) (epsilonReal n)) :
    rayleighSup (card_conf_is_at_least_one (n + 1)) (physicalSymTransferR (n + 1) K1 K2) ≤ 2 * Λ := by
  set hd := (card_conf_is_at_least_one (n + 1))                                -- 行列の大きさ `d = 2_ℤ^{M_col} ∈ ℤ_{≥1}`（`def_real_bilinear_value` の前提）
  set W := physicalSymTransferR (n + 1) K1 K2 with hWdef
  -- 準備: `W_real_has_positive_entries` より `(W_ℝ)_kl > 0`、とくに `(W_ℝ)_kl ≥ 0`
  have hWnn : ∀ k l, 0 ≤ W k l := fun k l => (W_real_has_positive_entries (Nat.le_add_left 1 n) hK1 hK2 k l).le
  -- 各 `x`（`‖x‖ = 1`）で `x^⊤W_ℝx ≤ 2Λ`
  have hbound : ∀ x : Conf (n + 1) → ℝ, vecNorm x = 1 → realBilinearValue hd x W x ≤ 2 * Λ := by
    intro x hxnorm
    set u : Conf (n + 1) → ℝ := fun k => |x k| with hu
    set v : Conf (n + 1) → ℝ := fun k => u k + (epsilonReal n *ᵥ u) k with hv
    set vhat : Conf (n + 1) → ℝ := fun k => v k / vecNorm v with hvhat
    -- 準備: `def_real_absolute_value`（`q → x_k`）の `|q| ≥ 0` より `u_k ≥ 0`
    have hunn : ∀ k, 0 ≤ u k := fun k => (real_abs_of_nonneg_and_of_neg (x k)).2.2
    -- 準備: `real_bilinear_value_at_most_value_at_absolute_vector`（`P → W_ℝ`）より `x^⊤W_ℝx ≤ u^⊤W_ℝu`
    have hxu : realBilinearValue hd x W x ≤ realBilinearValue hd u W u :=
      real_bilinear_value_at_most_value_at_absolute_vector hd W hWnn x
    -- 準備: `‖u‖ = ‖x‖ = 1` の 2 行
    have hunorm : vecNorm u = 1 :=
      calc vecNorm u
          = vecNorm x := norm_of_vector_of_absolute_values_equals_norm x   -- `norm_of_vector_of_absolute_values_equals_norm`（`n → d`）
        _ = 1 := hxnorm                                                    -- `x` の取り方
    -- 準備: `unit_norm_vector_is_nonzero`（`d → d`、`x → u`）より `u ≠ 0`
    have hu0 : u ≠ 0 := ne_zero_of_unit_norm hunorm
    -- 準備: `sum_of_nonnegative_vector_and_its_epsilon_real_image_is_nonzero`（`u → u`）より `v ≠ 0`
    have hv0 : v ≠ 0 :=
      sum_of_nonnegative_vector_and_its_epsilon_real_image_is_nonzero n u v hunn hu0 (fun _ => rfl)
    -- 準備: `norm_of_normalized_real_vector_is_one`（`v → v`）より `‖v‖ > 0` かつ `‖v̂‖ = 1`、よって `‖v‖^2 > 0`
    have hvpos : 0 < vecNorm v := vecNorm_pos_of_ne_zero hv0
    have hvhatnorm : vecNorm vhat = 1 := norm_of_normalized_real_vector_is_one v vhat hv0 (fun _ => rfl)
    have hv2pos : 0 < vecNorm v ^ 2 := by
      rw [square_of_real_number_is_product]                                   -- `square_of_real_number_is_product`（`r → ‖v‖`）
      exact real_product_of_positives_is_positive _ _ hvpos hvpos       -- `real_product_of_positives_is_positive`（`a, b → ‖v‖`）
    -- 準備: `epsilon_real_fixes_sum_of_vector_and_its_image`（`u → u`）より `ε_ℝv = v`
    have hεv : epsilonReal n *ᵥ v = v := epsilon_real_fixes_sum_of_vector_and_its_image n u v (fun _ => rfl)
    -- 準備: `real_matrix_fixed_vector_stays_fixed_after_normalization`（`P → ε_ℝ`、`v → v`）より `ε_ℝv̂ = v̂`
    have hεvhat : ∀ i, (epsilonReal n *ᵥ vhat) i = vhat i :=
      real_matrix_fixed_vector_stays_fixed_after_normalization (epsilonReal n) v vhat hv0 (fun _ => rfl)
        (fun i => congrFun hεv i)
    -- 準備: `def_sector_rayleigh_sup`（`x → v̂`）より `v̂^⊤W_ℝv̂ ∈ 𝓡_+`
    have hvhat_mem : realBilinearValue hd vhat W vhat ∈ evenSectorSet hd W (epsilonReal n) :=
      ⟨vhat, funext hεvhat, hvhatnorm, rfl⟩
    -- 準備: `norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four`（`u → u`）より `‖v‖^2 ≤ 4`、
    -- 正の数の逆数を取ると大小が逆になることから `1/‖v‖^2 ≥ 1/4`
    have hv4 : vecNorm v ^ 2 ≤ 4 :=
      norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four n u v hunorm (fun _ => rfl)
    have hinv : 1 / vecNorm v ^ 2 ≥ 1 / 4 := one_div_le_one_div_of_le hv2pos hv4
    -- 準備: `W_real_bilinear_value_at_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_at_least_twice`（`u → u`）
    have hvW : realBilinearValue hd v W v ≥ 2 * (realBilinearValue hd u W u) :=
      W_real_bilinear_value_at_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_at_least_twice
        n hK1 hK2 u v hunn (fun _ => rfl)
    -- 準備: `real_bilinear_value_with_nonnegative_entries_is_nonnegative`（`P → W_ℝ`、`x → u`、`y → u`）、`2 > 0` を掛ける
    have huW : realBilinearValue hd u W u ≥ 0 :=
      real_bilinear_value_with_nonnegative_entries_is_nonnegative hd W hWnn u u hunn hunn
    have h2uW : 2 * (realBilinearValue hd u W u) ≥ 0 := mul_nonneg real_zero_less_than_two.le huW
    -- 主の 7 行の鎖
    have hchain : Λ ≥ realBilinearValue hd x W x / 2 :=
      calc Λ
          = evenSectorRayleighSup hd W (epsilonReal n) := hΛ                    -- `c_plus_equals_Lambda_half_integer`
        _ ≥ realBilinearValue hd vhat W vhat :=
            le_csSup (evenSectorSet_bddAbove hd W (epsilonReal n)) hvhat_mem   -- `def_sector_rayleigh_sup` の `sup 𝓡_+` は `𝓡_+` の上界
                                                                            --（`𝓡_+` が上に有界であることは `def_sector_rayleigh_sup` の `𝓡_+ ⊆ 𝓡` から）
        _ = (realBilinearValue hd v W v) / vecNorm v ^ 2 :=
            real_bilinear_value_of_normalized_vector hd W v vhat hv0 (fun _ => rfl) -- `real_bilinear_value_of_normalized_vector`（`P → W_ℝ`、`v → v`）
        _ ≥ 2 * (realBilinearValue hd u W u) / vecNorm v ^ 2 :=
            div_le_div_of_nonneg_right hvW hv2pos.le                        -- 準備の `v^⊤W_ℝv ≥ 2(u^⊤W_ℝu)` の両辺を正の数 `‖v‖^2` で割る
        _ ≥ 2 * (realBilinearValue hd u W u) / 4 := by
            rw [div_eq_mul_one_div _ (vecNorm v ^ 2), div_eq_mul_one_div _ (4 : ℝ)]
            exact mul_le_mul_of_nonneg_left hinv h2uW                       -- 準備の `1/‖v‖^2 ≥ 1/4` の両辺に非負の数 `2(u^⊤W_ℝu)` を掛ける
        _ = (realBilinearValue hd u W u) / 2 := by ring                                    -- `ℝ` の約分
        _ ≥ realBilinearValue hd x W x / 2 :=
            div_le_div_of_nonneg_right hxu real_zero_less_than_two.le                      -- 準備の `x^⊤W_ℝx ≤ u^⊤W_ℝu` の両辺を正の数 `2` で割る
    -- 続く 2 行
    calc realBilinearValue hd x W x
        = 2 * (realBilinearValue hd x W x / 2) := by ring                                  -- `ℝ` の四則演算
      _ ≤ 2 * Λ := mul_le_mul_of_nonneg_left hchain real_zero_less_than_two.le             -- 上の鎖の `x^⊤W_ℝx/2 ≤ Λ` の両辺に正の数 `2` を掛ける
  -- 最後の 2 行: `c(M) = sup 𝓡 ≤ 2Λ`
  calc rayleighSup hd W
      = sSup (rayleighSet hd W) := rfl                                         -- `def_rayleigh_sup`
    _ ≤ 2 * Λ := csSup_le (rayleighSet_nonempty hd W) (by
        rintro r ⟨x, hx1, rfl⟩
        exact hbound x hx1)                                                 -- 上限は上界のうち最小で、`2Λ` は `𝓡` の上界
                                                                            --（`𝓡` が空でないことは `def_rayleigh_sup` の `rayleighSet_nonempty`）

/-! ## 2 重極限（人手証明 `onsager_exact_solution`） -/

/-- **仮定 `hc` を持つ任意の `c` についての一般形**（人手証明 `onsager_exact_solution` Step 3。本文の `c(M)` に当てたものは `onsager_exact_solution_unconditional` の中）: `Λ ≤ c(M) ≤ 2Λ` と `log` の単調性から
`(1/M)log Λ ≤ (1/M)log c(M) ≤ (1/M)log Λ + (log 2)/M`。`(log 2)/M → 0` と
`onsager_free_energy_expression`（`δ = 1/2`）で挟み撃ちにして、`M → ∞` の極限が Onsager の表式になる。 -/
theorem onsager_limit_in_M (P : IsingParam) {cM : ℕ → ℝ}
    (hc : ∀ m : ℕ, 2 ≤ m → LambdaM P (1 / 2) m ≤ cM m ∧ cM m ≤ 2 * LambdaM P (1 / 2) m) :
    Tendsto (fun m : ℕ => 1 / (m : ℝ) * Real.log (cM m)) atTop
      (𝓝 (1 / 2 * Real.log (2 * Real.sinh (2 * P.K2))
        + 1 / (4 * Real.pi) * ∫ θ in (0 : ℝ)..(2 * Real.pi), gammaFn P θ)) := by
  -- `onsager_free_energy_expression` を `δ = 1/2` で使う
  have hbase := (onsager_free_energy_expression_with_indep_delta P).1 (1 / 2) (by norm_num) (by norm_num)
  have hupper := hbase.add (tendsto_const_div_atTop_nhds_zero_nat (Real.log 2))
  rw [add_zero] at hupper
  refine tendsto_of_tendsto_of_tendsto_of_le_of_le' hbase hupper ?_ ?_
  · filter_upwards [Filter.eventually_ge_atTop 2] with m hm
    have hΛ : 0 < LambdaM P (1 / 2) m := LambdaM_pos P (1 / 2) m
    have hm0 : (0 : ℝ) ≤ 1 / (m : ℝ) :=
      (one_div_real_pos (by exact_mod_cast (show 0 < m by omega))).le
    exact mul_le_mul_of_nonneg_left ((hc m hm).1.eq_or_lt.elim (fun h => (congrArg Real.log h).le)
      fun h => (real_log_strictly_increasing hΛ (hΛ.trans h) h).le) hm0
  · filter_upwards [Filter.eventually_ge_atTop 2] with m hm
    have hΛ : 0 < LambdaM P (1 / 2) m := LambdaM_pos P (1 / 2) m
    have hcpos : 0 < cM m := lt_of_lt_of_le hΛ (hc m hm).1
    have hm0 : (0 : ℝ) ≤ 1 / (m : ℝ) :=
      (one_div_real_pos (by exact_mod_cast (show 0 < m by omega))).le
    have hlog : Real.log (cM m) ≤ Real.log 2 + Real.log (LambdaM P (1 / 2) m) := by
      calc Real.log (cM m)
          ≤ Real.log (2 * LambdaM P (1 / 2) m) := ((hc m hm).2.eq_or_lt.elim (fun h => (congrArg Real.log h).le)
            fun h => (real_log_strictly_increasing hcpos (hcpos.trans h) h).le)
        _ = Real.log 2 + Real.log (LambdaM P (1 / 2) m) :=
          (real_log_of_product real_zero_less_than_two hΛ).2
    calc 1 / (m : ℝ) * Real.log (cM m)
        ≤ 1 / (m : ℝ) * (Real.log 2 + Real.log (LambdaM P (1 / 2) m)) :=
          mul_le_mul_of_nonneg_left hlog hm0
      _ = 1 / (m : ℝ) * Real.log (LambdaM P (1 / 2) m) + Real.log 2 / (m : ℝ) := by ring

end Ising2D
