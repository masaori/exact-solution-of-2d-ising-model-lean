/-
# `QQ = Q`、`tr Q = 1_ℂ` なら `Q` の列に `Qq = q` を満たす零でない `q` がある（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_idempotent_with_trace_one_has_nonzero_fixed_column`、
ラベル **`idempotent_with_trace_one_has_nonzero_fixed_column`**）

人手の `Q ∈ Mat(N, ℂ)`（`N := 2^{M_col}`）は Lean の `TensorPow M`（`Q̂_ε` の `Qproj` と同じ型）、`M_col ∈ ℤ_{≥1}` は仮定 `1 ≤ M` である。
数ベクトル `ℂ^N`（`mat_mult` の `N` 行 1 列の行列）は `Conf M → ℂ`、行列とベクトルの積は `*ᵥ`、零ベクトル `O`（`def_zero_matrix`）は `0` である。
人手の添字 `i, k ∈ {1,…,N}` は Lean では `Conf M` の元で受ける（`def_trace` の和は `Conf M` の上の和 `tensorPow_trace_apply`）。
人手の第 `k` 列 `q_k`（`(q_k)_{i1} := Q_{ik}`）は `fun i => Q i k` で、人手の `Q = [q_1 ⋯ q_N]`（両辺の各成分が等しい）は、
Lean では成分の定め方そのもの（`rfl`）である。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 全ての `k` で `q_k = O` と仮定したときの `Q_{ii} = 0_ℂ` の 2 行と `tr(Q) = 0_ℂ` の 3 行 | `tensorPow_trace_eq_zero_of_columns_eq_zero` |
| `tr(Q) = 1_ℂ`・`1_ℂ ≠ 0_ℂ` との矛盾で、`q_k ≠ O` を満たす `k` がある | `tensorPow_exists_column_ne_zero_of_trace_eq_one` |
| `(Qq_k)_{i1} = (q_k)_{i1}` の 5 行 | `tensorPow_mulVec_column_of_mul_self` |
| 主張の全部（`q_k ≠ O` と `Qq_k = q_k` を満たす `k` がある） | `Ising2D.idempotent_with_trace_one_has_nonzero_fixed_column`（主の宣言） |

- 本文が引く主張は `mat_columnwise`・`finite_sum_of_complex_zeros`・`complex_numbers_form_a_field` で、どれも演算律の章の主張である。
  `mat_columnwise` は `TensorPow M` での具体版 `mul_columns_tensorPow`、`complex_numbers_form_a_field` の `1_ℂ ≠ 0_ℂ` は
  `complex_numbers_form_a_field_chain_one_ne_zero` を呼ぶ。`finite_sum_of_complex_zeros` は `Conf M` に番号を付けて具体版を引く。
- 仮定 `1 ≤ M` は本文の前置き `M_col ∈ ℤ_{≥1}` をそのまま写したもので、証明は使わない。

必要十分版は置かない。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatColumnwise
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumOfComplexZeros
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionConfigBasisIso

namespace Ising2D

open Matrix

/-- **本文 `idempotent_with_trace_one_has_nonzero_fixed_column`** の背理法の 5 行: 全ての `k` で `q_k = O` なら、各 `i` で
`Q_{ii} = (q_i)_{i1} = 0_ℂ`（`def_zero_matrix`）なので `tr(Q) = 0_ℂ`。 -/
theorem tensorPow_trace_eq_zero_of_columns_eq_zero {M : ℕ} {Q : TensorPow M}
    (hall : ∀ k : Conf M, (fun i => Q i k) = 0) : Q.trace = 0 := by
  have hdiag : ∀ i : Conf M, Q i i = 0 := fun i => by
    have hi := congrFun (hall i) i                      -- `Q_{ii} = (q_i)_{i1}`（`q_k` の定め方、`k → i`）
    rwa [confVec_zero_apply] at hi                      -- 仮定の `q_i = O` の第 `(i,1)` 成分。`def_zero_matrix`
  calc Q.trace
      = ∑ i : Conf M, Q i i := tensorPow_trace_apply (card_conf_is_at_least_one M) _  -- `def_trace`
    _ = ∑ _i : Conf M, (0 : ℂ) := Finset.sum_congr rfl (fun i _ => hdiag i)
                                                        -- `Q_{ii} = 0_ℂ` を各項へ同時に
    _ = 0 := by
      haveI : Nonempty (Conf M) := ⟨fun _ => 0⟩
      obtain ⟨r, hr⟩ : ∃ r, Fintype.card (Conf M) = r + 1 :=
        Nat.exists_eq_succ_of_ne_zero Fintype.card_ne_zero
      let e : Conf M ≃ Fin (r + 1) := (Fintype.equivFin (Conf M)).trans (finCongr hr)
      calc
        (∑ _i : Conf M, (0 : ℂ)) = ∑ _j : Fin (r + 1), (0 : ℂ) :=
          (e.symm.sum_comp (fun _ : Conf M => (0 : ℂ))).symm
        _ = 0 := finite_sum_of_complex_zeros r          -- `finite_sum_of_complex_zeros`

/-- **本文 `idempotent_with_trace_one_has_nonzero_fixed_column`**: `tr(Q) = 1_ℂ` なら `q_k ≠ O` を満たす `k` がある。
全ての `k` で `q_k = O` なら `tr(Q) = 0_ℂ` となり、仮定の `tr(Q) = 1_ℂ` と `1_ℂ ≠ 0_ℂ`（`complex_numbers_form_a_field`）に反する。 -/
theorem tensorPow_exists_column_ne_zero_of_trace_eq_one {M : ℕ} {Q : TensorPow M} (htr : Q.trace = 1) :
    ∃ k : Conf M, (fun i => Q i k) ≠ 0 := by
  by_contra hc
  have hall : ∀ k : Conf M, (fun i => Q i k) = 0 := fun k => not_not.1 (fun h => hc ⟨k, h⟩)
                                                        -- 全ての `k` で `q_k = O` と仮定する
  apply complex_numbers_form_a_field_chain_one_ne_zero  -- `complex_numbers_form_a_field` の `1_ℂ ≠ 0_ℂ`
  calc (1 : ℂ)
      = Q.trace := htr.symm                             -- 仮定の `tr(Q) = 1_ℂ`
    _ = 0 := tensorPow_trace_eq_zero_of_columns_eq_zero hall
                                                        -- 上の鎖の `tr(Q) = 0_ℂ`

/-- **本文 `idempotent_with_trace_one_has_nonzero_fixed_column`** の `(Qq_k)_{i1} = (q_k)_{i1}` の 5 行の鎖。 -/
theorem tensorPow_mulVec_column_of_mul_self {M : ℕ} {Q : TensorPow M} (hQQ : Q * Q = Q) (k : Conf M) :
    Q *ᵥ (fun i => Q i k) = (fun i => Q i k) := by
  funext i
  calc (Q *ᵥ (fun i => Q i k)) i
      = (Matrix.of (fun i k => (Q *ᵥ (fun j => Q j k)) i) : TensorPow M) i k := rfl
                                                        -- 列に並べた行列の成分の定め方
    _ = (Q * Matrix.of (fun j k => Q j k)) i k := by
        rw [mul_columns_tensorPow Q (Matrix.of (fun j k => Q j k))
          (Matrix.of (fun i k => (Q *ᵥ (fun j => Q j k)) i))
          (fun k j => Q j k) (fun _ _ => rfl) (fun _ _ => rfl)]
                                                        -- `mat_columnwise`（`A → Q`）を右辺から左辺へ
    _ = (Q * Q) i k := rfl                              -- `Q = [q_1 ⋯ q_N]`
    _ = Q i k := by rw [hQQ]                            -- 仮定の `QQ = Q`
    _ = (fun i => Q i k) i := rfl                       -- `q_k` の定め方

/-- **本文 `idempotent_with_trace_one_has_nonzero_fixed_column`**（主の宣言）: `M_col ≥ 1`、`Q ∈ Mat(2^{M_col}, ℂ)`（`TensorPow M`）が
`QQ = Q` と `tr(Q) = 1_ℂ` を満たすなら、`Q` の第 `k` 列 `q_k`（`(q_k)_{i1} := Q_{ik}`、Lean では `fun i => Q i k`）で
`q_k ≠ O` と `Qq_k = q_k` を満たす `k` がある。 -/
theorem idempotent_with_trace_one_has_nonzero_fixed_column {M : ℕ} (_hM : 1 ≤ M) (Q : TensorPow M)
    (hQQ : Q * Q = Q) (htr : Q.trace = 1) :
    ∃ k : Conf M, (fun i => Q i k) ≠ 0 ∧ Q *ᵥ (fun i => Q i k) = (fun i => Q i k) := by
  obtain ⟨k, hk⟩ := tensorPow_exists_column_ne_zero_of_trace_eq_one htr
                                                        -- `q_k ≠ O` を満たす `k`
  exact ⟨k, hk, tensorPow_mulVec_column_of_mul_self hQQ k⟩
                                                        -- その `k` について `Qq_k = q_k`

end Ising2D
