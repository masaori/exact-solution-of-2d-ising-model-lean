/-
# `c(M)^{N_row} ≤ Z ≤ 2^M c(M)^{N_row}` と `lim_{N_row→∞} (1/(M N_row)) log Z = (1/M) log c(M)`

対応する人手証明（正本は `structured-latex/content/thermodynamic_limit_row_limit_and_max_eigenvalue.ts`）:

* `row_limit_and_max_eigenvalue_claim_sandwich_and_limit_in_N_row`
  （ラベル **`partition_function_sandwich_and_limit_in_N_row`**）

主張（`K_1, K_2 > 0`、`M_col ≥ 2`。`W = V_1^{1/2}V_2V_1^{1/2}`、`W_ℝ` はその成分を実数として並べた行列、`c(M_col) = sup{x^⊤W_ℝx | ‖x‖ = 1} > 0`）:

1. `N_row ≥ 1` について `c(M_col)^{N_row} ≤ Z(K_1,K_2) ≤ 2^{M_col} c(M_col)^{N_row}`
2. `lim_{N_row→∞} (1/(M_col N_row)) log Z(K_1,K_2) = (1/M_col) log c(M_col)`

`Z` は `partitionFunction N_row M K_1 K_2`、`W` は `physicalSymTransferC M K_1 K_2`、
`W_ℝ` は人手の主張の段落どおり `ϱ(W)`（`realMatrixOfRealEntries (physicalSymTransferC M K_1 K_2) (physicalSymTransferC_hasRealEntries K_1 hK2)`）、
`c(M_col)` は `rayleighSup W_ℝ` である。
人手の `d := 2_ℤ^{M_col}`（`W ∈ Mat(d,ℂ)`・`W_ℝ ∈ Mat(d,ℝ)`・`x ∈ ℝ^d`）に当たる添字は `Conf M` で、
`d = 2_ℤ^M` に当たるのは `ℕ` の等式 `card_conf_nat` である。(1) の `2^{M_col}` は人手では `ℝ` の元 `2_ℝ^{M_col}` で、
Lean でも `(2 : ℝ) ^ M` である。(2) の `M_col N_row`・`M_col` は人手の `ι_{ℤ→ℝ}` の像で、Lean では `ℕ → ℝ` の
キャスト `(M : ℝ)`・`(Nrow : ℝ)` である。(2) の「極限が存在して値が `a`」は、`limit_of_log_Z_in_N_row` の具体版
`onsager_limit_in_N_row_physical` と同じく、列が `a` へ収束すること（`Tendsto`）と `limUnder atTop` の値が `a` であることで述べる。

## 人手証明との対応

- 主張の段落の `d := 2_ℤ^{M_col} ∈ ℤ_{≥1}`（人手 `power_of_two_in_integers_is_at_least_one`）と、`W` の成分が実数であること
  （人手 `W_is_real_symmetric_positive_definite`）: `W_ℝ := ϱ(W)` の前提 `physicalSymTransferC_hasRealEntries`
  （大きさ `d ≥ 1` の前提を `card_conf_is_at_least_one` で満たした `MatrixHasRealEntries`）として主張の中に現れる
- 主張の段落の `W_ℝ`（人手 `def_W_real`）: `ϱ(W) = physicalSymTransferR`（`physicalSymTransferR_eq_realMatrixOfRealEntries`）で、
  (1)(2) と `c > 0` を述べた具体版の `W_ℝ` へ運ぶ
- 主張の前提 `c(M_col) ∈ ℝ_{>0}`（人手 `def_rayleigh_sup`）: `rayleighSup_physicalSymTransferR_pos`
- (1): 人手 `partition_function_sandwich`（`partition_function_sandwich_physical`）
- (2): 人手 `limit_of_log_Z_in_N_row` を具体的な `Z` と `c(M)` に適用した `onsager_limit_in_N_row_physical`
  （本ファイルに置く。一般形 `Ising2D.limit_of_log_Z_in_N_row`（`ClaimLimitInNRow.lean`）に、`c(M_col) > 0` と
  `partition_function_sandwich_physical` の挟み撃ちを渡したもの）

仮定 `K_1 > 0` は人手の主張どおりに受け取る（人手は `Z` の定義 `def_partition_function_2d_ising` の定義域
`ℝ_{>0} × ℝ_{>0}` から `K_1, K_2 ∈ ℝ_{>0}` を置く）。証明は `K_1 > 0` を (1) の `partition_function_sandwich_physical`
（人手どおり `K_1, K_2 > 0` を仮定に取る）へ渡すだけで、その先でも使わない: Lean の `partitionFunction` は
`ℝ × ℝ` の上で定義されており、`W` の実対称性・正定値性も挟み撃ちも `K_2 > 0` だけで成り立つ。
人手の主張は既存の主張を並べるだけなので、必要十分版は置かない
（(2) の必要十分版は `Ising2D/NecSuf/LogSqueeze.lean`（導出は `ClaimLimitInNRowFromNecSuf.lean`）、
(1) の中身は `Ising2D/NecSuf/RayleighMoments.lean` が持つ）。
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
        atTop (𝓝 (1 / (m : ℝ) * Real.log (physicalRayleighSup m K1 K2)))
      ∧ limUnder atTop (fun N : ℕ => 1 / ((m : ℝ) * N) * Real.log (partitionFunction N m K1 K2))
        = 1 / (m : ℝ) * Real.log (physicalRayleighSup m K1 K2) := by
  have hc : 0 < physicalRayleighSup m K1 K2 :=
    rayleighSup_physicalSymTransferR_pos K1 hK2                                 -- `def_rayleigh_sup` より `c > 0`
  have hsand : ∀ N : ℕ, 1 ≤ N →
      physicalRayleighSup m K1 K2 ^ N ≤ partitionFunction N m K1 K2
        ∧ partitionFunction N m K1 K2 ≤ 2 ^ m * physicalRayleighSup m K1 K2 ^ N :=
    fun _ hN => partition_function_sandwich_physical hK1 hK2 hN               -- `partition_function_sandwich`
  have hlim := limit_of_log_Z_in_N_row hm (c := physicalRayleighSup m K1 K2)
    (Z := fun N : ℕ => partitionFunction N m K1 K2) hc
    (fun N hN => (hsand N hN).1) (fun N hN => (hsand N hN).2)
  -- 極限は `scalar_limit_is_unique` により一つに定まるので、`lim` の値は `a`
  exact ⟨hlim, real_scalar_limit_is_unique (tendsto_nhds_limUnder ⟨_, hlim⟩) hlim⟩

/-- **人手 `partition_function_sandwich_and_limit_in_N_row`**:
`K_1, K_2 > 0`、`M_col ≥ 2` で、`W_ℝ := ϱ(W)` について `c(M_col) > 0`、`N_row ≥ 1` で
`c(M_col)^{N_row} ≤ Z ≤ 2^{M_col} c(M_col)^{N_row}`、`(1/(M_col N_row)) log Z → (1/M_col) log c(M_col)`（極限の値も同じ）。 -/
theorem partition_function_sandwich_and_limit_in_N_row {K1 K2 : ℝ} (hK1 : 0 < K1) (hK2 : 0 < K2)
    (hM : 2 ≤ M) :
    0 < rayleighSup (card_conf_is_at_least_one M) (realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
          (physicalSymTransferC_hasRealEntries K1 hK2))
      ∧ (∀ Nrow : ℕ, 1 ≤ Nrow →
          rayleighSup (card_conf_is_at_least_one M) (realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
              (physicalSymTransferC_hasRealEntries K1 hK2)) ^ Nrow ≤ partitionFunction Nrow M K1 K2
            ∧ partitionFunction Nrow M K1 K2
              ≤ 2 ^ M * rayleighSup (card_conf_is_at_least_one M) (realMatrixOfRealEntries (physicalSymTransferC M K1 K2)
                  (physicalSymTransferC_hasRealEntries K1 hK2)) ^ Nrow)
      ∧ (Tendsto (fun Nrow : ℕ => 1 / ((M : ℝ) * Nrow) * Real.log (partitionFunction Nrow M K1 K2))
            atTop (𝓝 (1 / (M : ℝ) * Real.log (rayleighSup (card_conf_is_at_least_one M) (realMatrixOfRealEntries
              (physicalSymTransferC M K1 K2) (physicalSymTransferC_hasRealEntries K1 hK2)))))
          ∧ limUnder atTop (fun Nrow : ℕ => 1 / ((M : ℝ) * Nrow) * Real.log (partitionFunction Nrow M K1 K2))
            = 1 / (M : ℝ) * Real.log (rayleighSup (card_conf_is_at_least_one M) (realMatrixOfRealEntries
              (physicalSymTransferC M K1 K2) (physicalSymTransferC_hasRealEntries K1 hK2)))) := by
  -- 主張の段落の `W_ℝ := ϱ(W)`（`def_W_real`。`W` の成分が実数であること（`W_is_real_symmetric_positive_definite`）と
  -- `d ≥ 1`（`power_of_two_in_integers_is_at_least_one`）を前提に取る）を、具体版の `W_ℝ` の `physicalSymTransferR` へ運ぶ
  rw [← physicalSymTransferR_eq_realMatrixOfRealEntries K1 hK2]
  -- 前提: c(M_col) > 0（人手 def_rayleigh_sup）
  have hc : 0 < rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M K1 K2) :=
    rayleighSup_physicalSymTransferR_pos K1 hK2
  -- (1): 人手の証明の「`partition_function_sandwich` そのもの」
  have h1 : ∀ Nrow : ℕ, 1 ≤ Nrow →
      rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M K1 K2) ^ Nrow ≤ partitionFunction Nrow M K1 K2
        ∧ partitionFunction Nrow M K1 K2 ≤ 2 ^ M * rayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M K1 K2) ^ Nrow :=
    fun _ hN => partition_function_sandwich_physical hK1 hK2 hN
  -- (2): 人手の証明の「`limit_of_log_Z_in_N_row` そのもの」（`onsager_limit_in_N_row_physical`）
  exact ⟨hc, h1, onsager_limit_in_N_row_physical hK1 hK2 hM⟩

end Ising2D
