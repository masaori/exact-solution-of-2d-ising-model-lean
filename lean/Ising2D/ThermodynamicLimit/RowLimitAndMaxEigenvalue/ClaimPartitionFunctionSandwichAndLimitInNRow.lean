/-
# `lim_{N_row→∞} (1/(M N_row)) log Z = (1/M) log c(M)`（具体的な `Z` と `c(M)`）

対応する人手証明（正本は `structured-latex/content/thermodynamic_limit_row_limit_and_max_eigenvalue.ts`）:

* `limit_of_log_Z_in_N_row`（具体的な `Z = partitionFunction N_row M K_1 K_2` と `c(M) = rayleighSup (physicalSymTransferR M K_1 K_2)` に
  適用した `onsager_limit_in_N_row_physical`。一般形 `Ising2D.limit_of_log_Z_in_N_row` は `ClaimLimitInNRow.lean`）

`Z` は `partitionFunction N_row M K_1 K_2`、`W_ℝ` は実数の行列 `physicalSymTransferR M K_1 K_2`、
`c(M_col)` は `rayleighSup (physicalSymTransferR M K_1 K_2)` である。(2) の `M_col N_row`・`M_col` は人手の `ι_{ℤ→ℝ}` の像で、
Lean では `ℕ → ℝ` のキャスト `(M : ℝ)`・`(Nrow : ℝ)` である。

章末の複合主張 `partition_function_sandwich_and_limit_in_N_row`（`partition_function_sandwich` と `limit_of_log_Z_in_N_row` を並べるもの）は
本文から参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ退避した。その Lean は
`Ising2D/RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimPartitionFunctionSandwichAndLimitInNRow.lean` にある。

必要十分版は `Ising2D/NecSuf/LogSqueeze.lean`（導出は `ClaimLimitInNRowFromNecSuf.lean`）。
-/
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.PhysicalPartitionFunctionSandwich
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimLimitInNRow
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimScalarLimitIsUnique

namespace Ising2D

open Filter
open scoped Topology

variable {M : ℕ}

/-- **人手 `limit_of_log_Z_in_N_row` を具体的な `Z` と `c(M)` に適用したもの**:

  `lim_{N_row→∞} (1/(M N_row)) log Z(K_1,K_2) = (1/M) log c(M)` が存在する

主張の「極限が存在して値が `a`」を、列が `a` へ収束すること（`Tendsto`）と、人手の `lim` に当たる mathlib の `limUnder atTop` の値が
`a` であることの二つで述べる（人手の `lim_{K→∞}` を `limUnder atTop` で書くのは `ClaimEigenvaluesCheckVprime.lean` と同じ）。
人手 `limit_of_log_Z_in_N_row` の証明冒頭の「`def_rayleigh_sup` より `c > 0`」は、
`def_rayleigh_sup` の `c(M_col) ∈ ℝ_{>0}` を本文の `W_ℝ` について述べた `rayleighSup_physicalSymTransferR_pos`。
含意の鎖の 1 行目の挟み撃ち `c^{N_row} ≤ Z ≤ 2^M c^{N_row}` は `partition_function_sandwich_physical`
（人手 `partition_function_sandwich`）が与える。残りの鎖は一般形 `limit_of_log_Z_in_N_row`（`ClaimLimitInNRow.lean`）。
証明の結びの「極限は `scalar_limit_is_unique` により一つに定まるので、主張の極限は存在して値は `a`」は、
列が `lim` の値へも収束すること（`tendsto_nhds_limUnder`。収束先が在るので）と `real_scalar_limit_is_unique` から
`lim = a` を出す段である。 -/
theorem onsager_limit_in_N_row_physical {K1 K2 : ℝ} (hK1 : 0 < K1) (hK2 : 0 < K2) {m : ℕ} (hm : 2 ≤ m) :
    Tendsto (fun N : ℕ => 1 / ((m : ℝ) * N) * Real.log (partitionFunction N m K1 K2))
        atTop (𝓝 (1 / (m : ℝ) * Real.log (rayleighSup (physicalSymTransferR m K1 K2))))
      ∧ limUnder atTop (fun N : ℕ => 1 / ((m : ℝ) * N) * Real.log (partitionFunction N m K1 K2))
        = 1 / (m : ℝ) * Real.log (rayleighSup (physicalSymTransferR m K1 K2)) := by
  have hlim := limit_of_log_Z_in_N_row hm
    (rayleighSup_physicalSymTransferR_pos K1 hK2)                               -- `def_rayleigh_sup` より `c > 0`
    (fun _ hN => (partition_function_sandwich_physical (M := m) hK1 hK2 hN).1)
    (fun _ hN => (partition_function_sandwich_physical (M := m) hK1 hK2 hN).2)
  -- 極限は `scalar_limit_is_unique` により一つに定まるので、`lim` の値は `a`
  exact ⟨hlim, real_scalar_limit_is_unique (tendsto_nhds_limUnder ⟨_, hlim⟩) hlim⟩

end Ising2D
