/-
# 2 重極限の閉形式

対応する人手証明（正本は `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`）:

* `column_limit_and_closed_form_claim_c_plus_sandwich_and_double_limit`
  （ラベル **`c_plus_value_c_sandwich_and_double_limit_of_log_Z`**）

主張（`K_1, K_2 > 0`、`M_col ≥ 2`）:

`lim_{M_col→∞} lim_{N_row→∞} (1/(M_col N_row)) log Z = (1/2)log(2 sinh 2K_2) + (1/4π)∫₀^{2π} γ(θ)dθ`

`Z` は `partitionFunction N_row M K_1 K_2` である。Lean では行数の極限値を
`rayleighSup (physicalSymTransferR M K_1 K_2)` で表して 2 重極限を述べる。

## 人手証明との対応

- (3): 人手 `onsager_exact_solution`（`onsager_exact_solution_unconditional` の 2 重極限）

## 仮定

入力は結合定数の組 `P : IsingParam`（`K_1, K_2 > 0`）だけである（`onsager_exact_solution_unconditional` と同じ）。

人手の主張は既存の主張を引くだけなので、必要十分版は置かない。
挟み撃ちと Riemann 和は `Ising2D/NecSuf/LogSqueeze.lean`・`Ising2D/NecSuf/RiemannSum.lean` が持つ。
-/
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.TheoremOnsagerUnconditional

namespace Ising2D

open Filter
open scoped Topology

/-- **人手 `c_plus_value_c_sandwich_and_double_limit_of_log_Z` (3)**:
`(1/(M_col N_row)) log Z` の 2 重極限が Onsager の表式に等しい。 -/
theorem c_plus_value_c_sandwich_and_double_limit_of_log_Z (P : IsingParam) :
    (∀ m : ℕ, 2 ≤ m →
          Tendsto (fun N : ℕ => 1 / ((m : ℝ) * N) * Real.log (partitionFunction N m P.K1 P.K2))
            atTop (𝓝 (1 / (m : ℝ) * Real.log (rayleighSup (card_conf_is_at_least_one m) (physicalSymTransferR m P.K1 P.K2)))))
      ∧ Tendsto (fun m : ℕ => 1 / (m : ℝ) * Real.log (rayleighSup (card_conf_is_at_least_one m) (physicalSymTransferR m P.K1 P.K2)))
          atTop
          (𝓝 (1 / 2 * Real.log (2 * Real.sinh (2 * P.K2))
            + 1 / (4 * Real.pi) * ∫ θ in (0 : ℝ)..(2 * Real.pi), gammaFn P θ)) :=
  onsager_exact_solution_unconditional P

end Ising2D
