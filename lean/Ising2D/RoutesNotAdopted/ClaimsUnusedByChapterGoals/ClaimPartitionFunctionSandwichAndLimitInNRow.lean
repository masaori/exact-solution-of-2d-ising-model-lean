/-
# `c(M)^{N_row} ≤ Z ≤ 2^M c(M)^{N_row}` と `lim_{N_row→∞} (1/(M N_row)) log Z = (1/M) log c(M)`

対応する人手証明（参照用ノートは `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts`）:

* `row_limit_and_max_eigenvalue_claim_sandwich_and_limit_in_N_row`
  （ラベル **`partition_function_sandwich_and_limit_in_N_row`**）

主張（`K_1, K_2 > 0`、`M_col ≥ 2`。`W = V_1^{1/2}V_2V_1^{1/2}`、`W_ℝ` はその成分を実数として並べた行列、`c(M_col) = sup{x^⊤W_ℝx | ‖x‖ = 1} > 0`）:

1. `N_row ≥ 1` について `c(M_col)^{N_row} ≤ Z(K_1,K_2) ≤ 2^{M_col} c(M_col)^{N_row}`
2. `lim_{N_row→∞} (1/(M_col N_row)) log Z(K_1,K_2) = (1/M_col) log c(M_col)`

`Z` は `partitionFunction N_row M K_1 K_2`、`W_ℝ` は実数の行列 `physicalSymTransferR M K_1 K_2`、
`c(M_col)` は `rayleighSup (physicalSymTransferR M K_1 K_2)` である。
人手の `d := 2_ℤ^{M_col}`（`W ∈ Mat(d,ℂ)`・`W_ℝ ∈ Mat(d,ℝ)`・`x ∈ ℝ^d`）に当たる添字は `Conf M` で、
`d = 2_ℤ^M` に当たるのは `ℕ` の等式 `card_conf_nat` である。(1) の `2^{M_col}` は人手では `ℝ` の元 `2_ℝ^{M_col}` で、
Lean でも `(2 : ℝ) ^ M` である。

## 人手証明との対応

- 主張の段落の `d := 2_ℤ^{M_col} ∈ ℤ_{≥1}`（人手 `power_of_two_in_integers_is_at_least_one`）: `card_conf_eq_power_of_two_at_least_one`
- 主張の段落の `W_ℝ`（人手 `def_W_real`）: `physicalSymTransferR` で述べる。`W` の成分が実数であること（人手 `W_is_real_symmetric_positive_definite`）は
  `physicalSymTransferC_hasRealEntries` で、`W_ℝ = ϱ(W)` は `physicalSymTransferR_eq_realMatrixOfRealEntries`
- 主張の前提 `c(M_col) ∈ ℝ_{>0}`（人手 `def_rayleigh_sup`）: `rayleighSup_physicalSymTransferR_pos`
- (1): 人手 `partition_function_sandwich`（`partition_function_sandwich_physical`）
- (2): 人手 `limit_of_log_Z_in_N_row`（`onsager_limit_in_N_row_physical`。`ThermodynamicLimit/RowLimitAndMaxEigenvalue/ClaimPartitionFunctionSandwichAndLimitInNRow.lean`）

本文の章のゴールは二つの主張 `partition_function_sandwich`・`limit_of_log_Z_in_N_row` で表し、それらを並べるだけのこの主張は
本文のどこからも引かれないので、参照用ノートへ退避した。人手の主張は既存の主張を並べるだけなので、必要十分版は置かない。
-/
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimPartitionFunctionSandwichAndLimitInNRow

namespace Ising2D

open Filter
open scoped Topology

variable {M : ℕ}

/-- **人手 `partition_function_sandwich_and_limit_in_N_row`**:
`K_1, K_2 > 0`、`M_col ≥ 2` で、`c(M_col) > 0`、`N_row ≥ 1` で `c(M_col)^{N_row} ≤ Z ≤ 2^{M_col} c(M_col)^{N_row}`、
`(1/(M_col N_row)) log Z → (1/M_col) log c(M_col)`。 -/
theorem partition_function_sandwich_and_limit_in_N_row {K1 K2 : ℝ} (hK1 : 0 < K1) (hK2 : 0 < K2)
    (hM : 2 ≤ M) :
    0 < rayleighSup (physicalSymTransferR M K1 K2)
      ∧ (∀ Nrow : ℕ, 1 ≤ Nrow →
          rayleighSup (physicalSymTransferR M K1 K2) ^ Nrow ≤ partitionFunction Nrow M K1 K2
            ∧ partitionFunction Nrow M K1 K2
              ≤ 2 ^ M * rayleighSup (physicalSymTransferR M K1 K2) ^ Nrow)
      ∧ Tendsto (fun Nrow : ℕ => 1 / ((M : ℝ) * Nrow) * Real.log (partitionFunction Nrow M K1 K2))
          atTop (𝓝 (1 / (M : ℝ) * Real.log (rayleighSup (physicalSymTransferR M K1 K2)))) := by
  -- 主張の `d := 2_ℤ^{M_col} ∈ ℤ_{≥1}`（`power_of_two_in_integers_is_at_least_one`）。`W ∈ Mat(d,ℂ)`・`W_ℝ ∈ Mat(d,ℝ)`・`x ∈ ℝ^d` は添字 `Conf M`
  have _hd : Fintype.card (Conf M) = 2 ^ M ∧ 1 ≤ 2 ^ M := card_conf_eq_power_of_two_at_least_one M
  -- 主張の「`W` の成分はすべて実数（`W_is_real_symmetric_positive_definite`）、その成分を実数として並べた `W_ℝ`（`def_W_real`）」
  have _hWR : physicalSymTransferR M K1 K2
      = realMatrixOfRealEntries (physicalSymTransferC M K1 K2) (physicalSymTransferC_hasRealEntries K1 hK2) :=
    physicalSymTransferR_eq_realMatrixOfRealEntries K1 hK2
  -- 前提: c(M_col) > 0（人手 def_rayleigh_sup）
  have hc : 0 < rayleighSup (physicalSymTransferR M K1 K2) :=
    rayleighSup_physicalSymTransferR_pos K1 hK2
  -- (1): 人手の証明の「`partition_function_sandwich` そのもの」
  have h1 : ∀ Nrow : ℕ, 1 ≤ Nrow →
      rayleighSup (physicalSymTransferR M K1 K2) ^ Nrow ≤ partitionFunction Nrow M K1 K2
        ∧ partitionFunction Nrow M K1 K2 ≤ 2 ^ M * rayleighSup (physicalSymTransferR M K1 K2) ^ Nrow :=
    fun _ hN => partition_function_sandwich_physical hK1 hK2 hN
  -- (2): 人手の証明の「`limit_of_log_Z_in_N_row` そのもの」（`onsager_limit_in_N_row_physical`）
  have h2 : Tendsto (fun Nrow : ℕ => 1 / ((M : ℝ) * Nrow) * Real.log (partitionFunction Nrow M K1 K2))
      atTop (𝓝 (1 / (M : ℝ) * Real.log (rayleighSup (physicalSymTransferR M K1 K2)))) :=
    (onsager_limit_in_N_row_physical hK1 hK2 hM).1
  exact ⟨hc, h1, h2⟩

end Ising2D
