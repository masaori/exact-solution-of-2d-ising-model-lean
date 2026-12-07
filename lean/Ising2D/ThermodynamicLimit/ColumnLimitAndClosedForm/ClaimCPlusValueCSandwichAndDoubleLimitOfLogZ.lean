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

- (1): 人手 `c_plus_equals_Lambda_half_integer`（具体的な `W` についての `c_plus_eq_LambdaM_half_physical`。
  章 017 の最大固有値の表示を `checkBigLambda_univ_eq_LambdaM` で `Λ^{(1/2)}_M` に読み替える）
- (2): 人手 `c_between_Lambda_half_and_twice_Lambda_half`（`rayleighSup_sandwich_LambdaM_physical`）
- (3): 人手 `onsager_exact_solution`（`onsager_exact_solution_unconditional`）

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
            + 1 / (4 * Real.pi) * ∫ θ in (0 : ℝ)..(2 * Real.pi), gammaFn P θ)) :=
  -- (1): 人手 c_plus_equals_Lambda_half_integer
  ⟨fun _ hm => c_plus_eq_LambdaM_half_physical P hm,
  -- (2): 人手 c_between_Lambda_half_and_twice_Lambda_half
   fun _ hm => rayleighSup_sandwich_LambdaM_physical P hm,
  -- (3): 人手 onsager_exact_solution
   (onsager_exact_solution_unconditional P).1,
   -- (3) の括弧書き「その証明は (2) の挟み込みを `onsager_free_energy_expression` と合わせて使う」: `δ = 1/2` の `(1/M) log Λ^{(1/2)}_M` の極限
   have _hfree : Tendsto (fun m : ℕ => 1 / (m : ℝ) * Real.log (LambdaM P (1 / 2) m)) atTop
       (𝓝 (1 / 2 * Real.log (2 * Real.sinh (2 * P.K2))
         + 1 / (4 * Real.pi) * ∫ θ in (0 : ℝ)..(2 * Real.pi), gammaFn P θ)) :=
     onsager_free_energy_expression P (by norm_num) (by norm_num)
   (onsager_exact_solution_unconditional P).2⟩

end Ising2D
