/-
# 人手 `limit_of_log_Z_in_N_row` を具体的な `Z` と `c(M)` に適用したもの

対応する人手証明（正本は `structured-latex/content/thermodynamic_limit_row_limit_and_max_eigenvalue.ts`）:

* ラベル **`limit_of_log_Z_in_N_row`**（欄 `lean` の `Ising2D.onsager_limit_in_N_row_physical`）

`Z` は `partitionFunction N_row M K_1 K_2`、`c(M_col)` は `physicalRayleighSup M K_1 K_2`（`W_ℝ` の Rayleigh 上限）である。
一般形 `Ising2D.limit_of_log_Z_in_N_row`（`ClaimLimitInNRow.lean`）に、`c(M_col) > 0`（`rayleighSup_physicalSymTransferR_pos`）と
`partition_function_sandwich_physical`（人手 `partition_function_sandwich`）の挟み撃ちを渡す。
-/
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.PhysicalPartitionFunctionSandwich
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimLimitInNRow

namespace Ising2D

open Filter
open scoped Topology

variable {M : ℕ}

/-- **人手 `limit_of_log_Z_in_N_row` を具体的な `Z` と `c(M)` に適用したもの**:

  `lim_{N_row→∞} (1/(M N_row)) log Z(K_1,K_2) = (1/M) log c(M)` が存在する

列が `a` へ収束すること（`Tendsto`）を述べる。
人手 `limit_of_log_Z_in_N_row` の証明冒頭の「`def_rayleigh_sup` より `c > 0`」は、
`def_rayleigh_sup` の `c(M_col) ∈ ℝ_{>0}` を本文の `W_ℝ` について述べた `rayleighSup_physicalSymTransferR_pos`。
含意の鎖の 1 行目の挟み撃ち `c^{N_row} ≤ Z ≤ 2^M c^{N_row}` は `partition_function_sandwich_physical`
（人手 `partition_function_sandwich`）が与える。残りの鎖は一般形 `limit_of_log_Z_in_N_row`（`ClaimLimitInNRow.lean`）。
この収束が本文の「極限が存在して値は `a`」を表す。 -/
theorem onsager_limit_in_N_row_physical {K1 K2 : ℝ} (hK1 : 0 < K1) (hK2 : 0 < K2) {m : ℕ} (hm : 2 ≤ m) :
    Tendsto (fun N : ℕ => 1 / ((m : ℝ) * N) * Real.log (partitionFunction N m K1 K2))
        atTop (𝓝 (1 / (m : ℝ) * Real.log (physicalRayleighSup m K1 K2))) := by
  have hc : 0 < physicalRayleighSup m K1 K2 :=
    rayleighSup_physicalSymTransferR_pos K1 hK2                                 -- `def_rayleigh_sup` より `c > 0`
  have hsand : ∀ N : ℕ, 1 ≤ N →
      physicalRayleighSup m K1 K2 ^ N ≤ partitionFunction N m K1 K2
        ∧ partitionFunction N m K1 K2 ≤ 2 ^ m * physicalRayleighSup m K1 K2 ^ N :=
    fun _ hN => partition_function_sandwich_physical hK1 hK2 hN               -- `partition_function_sandwich`
  have hlim := limit_of_log_Z_in_N_row hm (c := physicalRayleighSup m K1 K2)
    (Z := fun N : ℕ => partitionFunction N m K1 K2) hc
    (fun N hN => (hsand N hN).1) (fun N hN => (hsand N hN).2)
  have hcanonical := tendsto_nhds_limUnder ⟨_, hlim⟩
  have hvalue := real_scalar_limit_is_unique hcanonical hlim
  simpa only [hvalue] using hcanonical

end Ising2D
