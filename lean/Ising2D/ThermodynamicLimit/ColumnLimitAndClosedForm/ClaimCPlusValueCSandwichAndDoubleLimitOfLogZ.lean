/-
# `c_+(M_col) = Λ^{(1/2)}_{M_col}`、`Λ^{(1/2)}_{M_col} ≤ c(M_col) ≤ 2Λ^{(1/2)}_{M_col}` と 2 重極限の閉形式

対応する人手証明（正本は `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`）:

* `column_limit_and_closed_form_claim_c_plus_sandwich_and_double_limit`
  （ラベル **`c_plus_value_c_sandwich_and_double_limit_of_log_Z`**）

主張（`K_1, K_2 > 0`、`M_col ≥ 2`。`W_ℝ` は人手 `def_W_real`、`ε_ℝ` は人手 `def_epsilon_real`）:

1. `c_+(M_col) = sup{xᵀW_ℝx | x ∈ ℝ^{2^{M_col}}, ε_ℝx = x, ‖x‖ = 1} = Λ^{(1/2)}_{M_col}`
2. `Λ^{(1/2)}_{M_col} ≤ c(M_col) ≤ 2Λ^{(1/2)}_{M_col}`
3. `lim_{M_col→∞} lim_{N_row→∞} (1/(M_col N_row)) log Z = (1/2)log(2 sinh 2K_2) + (1/4π)∫₀^{2π} γ(θ)dθ`

`W_ℝ` は `physicalSymTransferR M K_1 K_2`（`physicalSymTransferR_eq_realMatrixOfRealEntries` で
`realMatrixOfRealEntries (physicalSymTransferC …) _` に等しい）、`ε_ℝ` は `epsilonR M`（`M = n + 1` のとき
`epsilonR_eq_epsilonReal` で `epsilonReal n` に等しい）、`c(M_col)` は `rayleighSup W_ℝ`、`c_+(M_col)` は `evenSectorRayleighSup W_ℝ (epsilonR M)`、
`Z` は `partitionFunction N_row M K_1 K_2` である。

## 人手証明との対応

- (1): 人手 `c_plus_equals_Lambda_half_integer`（`EvenSectorBridge.c_plus_equals_lamMax` を具体的な `W` の橋渡し
  `physicalEvenSectorBridge` に適用し、`EvenSectorBridge.lamMax_eq_LambdaM` で `Λ̌_max = Λ^{(1/2)}_M` に読み替える）
- (2): 人手 `c_between_Lambda_half_and_twice_Lambda_half`（`rayleighSup_sandwich_LambdaM_physical`）
- (3): 人手 `onsager_exact_solution`（`onsager_exact_solution_unconditional`）。本文の (3) の行の括弧
  「その証明は (2) の挟み込みを `onsager_free_energy_expression` と合わせて使う」どおり、`M_col → ∞` の極限は
  (2) の挟み込み（`rayleighSup_sandwich_LambdaM_physical`）と `onsager_free_energy_expression`（`δ = 1/2`）の挟み撃ちで閉じる。
  `log` の単調性に要る `c(M_col) > 0` は主張の記号の一覧の `def_rayleigh_sup` の `c(M_col) ∈ ℝ_{>0}`
  （`rayleighSup_physicalSymTransferR_pos`）から、`Λ^{(1/2)}_{M_col} > 0` は `c(M_col) > 0` と (2) の `c(M_col) ≤ 2Λ^{(1/2)}_{M_col}` から出す

## 仮定

入力は結合定数の組 `P : IsingParam`（`K_1, K_2 > 0`）だけである（`onsager_exact_solution_unconditional` と同じ）。

人手の主張は既存の主張を並べるだけなので、必要十分版は置かない
（(2) の上からの評価 `c_le_twice_c_plus_physical` も必要十分版を置かない（`TheoremOnsagerExactSolution.lean` の冒頭）。
(3) の挟み撃ちと Riemann 和は `Ising2D/NecSuf/LogSqueeze.lean`・`Ising2D/NecSuf/RiemannSum.lean` が持つ）。
-/
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.TheoremOnsagerUnconditional

namespace Ising2D

open Filter
open scoped Topology

/-- **人手 `c_plus_value_c_sandwich_and_double_limit_of_log_Z`**:
(1) `c_+(M_col) = Λ^{(1/2)}_{M_col}`、(2) `Λ^{(1/2)}_{M_col} ≤ c(M_col) ≤ 2Λ^{(1/2)}_{M_col}`、
(3) `(1/(M_col N_row)) log Z` の 2 重極限が Onsager の表式に等しい。 -/
theorem c_plus_value_c_sandwich_and_double_limit_of_log_Z (P : IsingParam) :
    (∀ m : ℕ, 2 ≤ m →
        evenSectorRayleighSup (physicalSymTransferR m P.K1 P.K2) (epsilonR m) = LambdaM P (1 / 2) m)
      ∧ (∀ m : ℕ, 2 ≤ m →
          LambdaM P (1 / 2) m ≤ rayleighSup (physicalSymTransferR m P.K1 P.K2)
            ∧ rayleighSup (physicalSymTransferR m P.K1 P.K2) ≤ 2 * LambdaM P (1 / 2) m)
      ∧ (∀ m : ℕ, 2 ≤ m →
          Tendsto (fun N : ℕ => 1 / ((m : ℝ) * N) * Real.log (partitionFunction N m P.K1 P.K2))
            atTop (𝓝 (1 / (m : ℝ) * Real.log (rayleighSup (physicalSymTransferR m P.K1 P.K2)))))
      ∧ Tendsto (fun m : ℕ => 1 / (m : ℝ) * Real.log (rayleighSup (physicalSymTransferR m P.K1 P.K2)))
          atTop
          (𝓝 (1 / 2 * Real.log (2 * Real.sinh (2 * P.K2))
            + 1 / (4 * Real.pi) * ∫ θ in (0 : ℝ)..(2 * Real.pi), gammaFn P θ)) := by
  -- (2): 人手 c_between_Lambda_half_and_twice_Lambda_half
  have hsand : ∀ m : ℕ, 2 ≤ m →
      LambdaM P (1 / 2) m ≤ rayleighSup (physicalSymTransferR m P.K1 P.K2)
        ∧ rayleighSup (physicalSymTransferR m P.K1 P.K2) ≤ 2 * LambdaM P (1 / 2) m :=
    fun _ hm => rayleighSup_sandwich_LambdaM_physical P hm
  -- (3) の `M_col → ∞` の極限: 本文 (3) の行の「(2) の挟み込みを onsager_free_energy_expression と合わせて使う」
  have hM : Tendsto (fun m : ℕ => 1 / (m : ℝ) * Real.log (rayleighSup (physicalSymTransferR m P.K1 P.K2)))
      atTop
      (𝓝 (1 / 2 * Real.log (2 * Real.sinh (2 * P.K2))
        + 1 / (4 * Real.pi) * ∫ θ in (0 : ℝ)..(2 * Real.pi), gammaFn P θ)) := by
    -- `onsager_free_energy_expression` を `δ = 1/2` で: `(1/M) log Λ^{(1/2)}_M` の極限
    have hbase := onsager_free_energy_expression P (δ := 1 / 2) (by norm_num) (by norm_num)
    -- 上からの列 `(1/M) log Λ^{(1/2)}_M + (log 2)/M` も同じ極限へ（`(log 2)/M → 0`）
    have hupper := hbase.add (tendsto_const_div_atTop_nhds_zero_nat (Real.log 2))
    rw [add_zero] at hupper
    refine tendsto_of_tendsto_of_tendsto_of_le_of_le' hbase hupper ?_ ?_
    · filter_upwards [Filter.eventually_ge_atTop 2] with m hm
      -- `def_rayleigh_sup` の `c(M_col) > 0` と (2) の `c(M_col) ≤ 2Λ^{(1/2)}_{M_col}` から `Λ^{(1/2)}_{M_col} > 0`
      have hc : 0 < rayleighSup (physicalSymTransferR m P.K1 P.K2) :=
        rayleighSup_physicalSymTransferR_pos P.K1 P.K2_pos
      have hΛ : 0 < LambdaM P (1 / 2) m := by linarith [(hsand m hm).2]
      have hm0 : (0 : ℝ) ≤ 1 / (m : ℝ) := by positivity
      -- (2) の `Λ^{(1/2)}_{M_col} ≤ c(M_col)` と実対数の単調性
      exact mul_le_mul_of_nonneg_left (Real.log_le_log hΛ (hsand m hm).1) hm0
    · filter_upwards [Filter.eventually_ge_atTop 2] with m hm
      have hc : 0 < rayleighSup (physicalSymTransferR m P.K1 P.K2) :=
        rayleighSup_physicalSymTransferR_pos P.K1 P.K2_pos
      have hΛ : 0 < LambdaM P (1 / 2) m := by linarith [(hsand m hm).2]
      have hm0 : (0 : ℝ) ≤ 1 / (m : ℝ) := by positivity
      -- (2) の `c(M_col) ≤ 2Λ^{(1/2)}_{M_col}` と実対数の単調性・積公式
      have hlog : Real.log (rayleighSup (physicalSymTransferR m P.K1 P.K2))
          ≤ Real.log 2 + Real.log (LambdaM P (1 / 2) m) := by
        rw [← Real.log_mul two_ne_zero hΛ.ne']
        exact Real.log_le_log hc (hsand m hm).2
      calc 1 / (m : ℝ) * Real.log (rayleighSup (physicalSymTransferR m P.K1 P.K2))
          ≤ 1 / (m : ℝ) * (Real.log 2 + Real.log (LambdaM P (1 / 2) m)) :=
            mul_le_mul_of_nonneg_left hlog hm0
        _ = 1 / (m : ℝ) * Real.log (LambdaM P (1 / 2) m) + Real.log 2 / (m : ℝ) := by ring
  -- (1): 人手 c_plus_equals_Lambda_half_integer
  exact ⟨fun _ hm => c_plus_eq_LambdaM_half_physical P hm,
   hsand,
  -- (3): 人手 onsager_exact_solution（`N_row → ∞` の極限）と、上の `M_col → ∞` の極限
   (onsager_exact_solution_unconditional P).1, hM⟩

end Ising2D
