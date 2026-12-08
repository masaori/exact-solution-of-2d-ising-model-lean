/-
# `i H_1^{(-)} = D_0 - ε G`（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_H1_minus_in_sigma_z_form`、ラベル **`H1_minus_in_sigma_z_form`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備 1（`Z_m`・`Y_m` の表示、`Y_m`・`Z_{m+1}`、`σ_m^zσ_{m+1}^z` の鎖）・準備 2（`Y_{M_col}`・`Z_1` の鎖・`ε` の式・`σ_{M_col}^zσ_1^z` の鎖） | (+) の側の `EigenvalueProblem/EigenvectorOfMaxEigenvalue/ClaimH1PlusInSigmaZForm.lean` の同名の節の補題（人手の準備 1・2 は (+) の側の証明をそのまま写したもので、鎖も同じ） |
| 準備 3 の 11 行の鎖 `i(Y_mZ_{m+1}) = ⋯ = σ_m^zσ_{m+1}^z`（`m ∈ {1,…,M_col-1}`） | `I_smul_Y_mul_Z_next_of_not_last`（同じファイル） |
| 準備 4 の 17 行の鎖 `-(i(Y_{M_col}Z_1)) = ⋯ = εG`（`M_col ≥ 2`） | `neg_I_smul_Y_lastSite_mul_Z_firstSite`（同じファイル） |
| `def_H1_minus` の `H_1^{(-)} = ∑_{m=1}^{M_col-1}Y_mZ_{m+1} + Y_{M_col}Z_1` | `H1minus_eq_add`（`MinusSectorDiagonalization/DefinitionH1Minus.lean`）と、サイトの読み替え `nextSite_castSucc_eq_succ` |
| 最後の 8 行の鎖 `iH_1^{(-)} = i(Σ Y_mZ_{m+1} + Y_{M_col}Z_1) = ⋯ = D_0 - εG` | `H1_minus_in_sigma_z_form` の `calc` の 8 段（`M_col = r + 2`） |

具体的な複素行列 `Y_m, Z_m, ε, σ^z_m` の間の等式であり、主張に固有なのは各サイトの Pauli 行列の積だけなので、
必要十分版は置かない（(+) の側の `H1_plus_in_sigma_z_form` と同じ判断）。
-/
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimH1PlusInSigmaZForm
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionH1Minus
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- 人手のサイト `m ∈ {1, …, M_col-1}`（Lean の `Fin.castSucc j`）の次のサイト `m + 1` は、Lean の `Fin.succ j` である
（`def_H1_minus` の Lean の表示 `H1minus_eq_add` の添字と、(+) の側の準備 3 の添字 `nextSite` を合わせる）。 -/
theorem nextSite_castSucc_eq_succ (r : ℕ) (j : Fin (r + 1)) :
    nextSite (Fin.castSucc j : Fin (r + 2)) = Fin.succ j := by
  have hlt : ((Fin.castSucc j : Fin (r + 2)) : ℕ) + 1 < r + 2 := by
    simp only [Fin.val_castSucc]
    omega
  exact Fin.ext (by rw [nextSite_val_of_lt hlt]; simp)

/-- **人手 `H1_minus_in_sigma_z_form`**: `iH_1^{(-)} = D_0 - εG`（`M_col ≥ 2`）。

人手の最後の 8 行の鎖と `calc` の 8 段が 1 対 1 に対応する。Lean では `M_col = r + 2` と置き、人手の和 `Σ_{m=1}^{M_col-1}` を
`Fin (r + 1)` の上の和（人手の `m` は `Fin.castSucc j`）で書く。1 段目（`def_H1_minus`）は Lean の `H1minus_eq_add` の和の添字
`Fin.succ j`・`Fin.last (r + 1)`・`0` を、準備 3・4 の添字 `nextSite (Fin.castSucc j)`・`lastSite`・`firstSite` へ読み替えて読む。
5 段目（`def_D0_open_chain_operator`）は `openChainD0` の和（`Fin (r + 2 - 1)` の上、サイトは `Fin.castLE`）をこの和と定義として等しいものとして読む。 -/
theorem H1_minus_in_sigma_z_form (hM : 2 ≤ M) :
    Complex.I • H1minus M = openChainD0 M - epsilon M * boundaryG M (by omega) := by
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
  have hM0 : r + 2 ≠ 0 := by omega
  calc Complex.I • H1minus (r + 2)
      = Complex.I • ((∑ j : Fin (r + 1), Y (Fin.castSucc j) * Z (nextSite (Fin.castSucc j)))
          + Y (lastSite (r + 2) hM0) * Z (firstSite (r + 2) hM0)) := by
        rw [H1minus_eq_add]
        simp only [nextSite_castSucc_eq_succ]
        rfl                                             -- `def_H1_minus`（`Fin.last (r + 1)` は `lastSite`、`0` は `firstSite` と定義として等しい）
    _ = Complex.I • (∑ j : Fin (r + 1), Y (Fin.castSucc j) * Z (nextSite (Fin.castSucc j)))
          + Complex.I • (Y (lastSite (r + 2) hM0) * Z (firstSite (r + 2) hM0)) :=
        smul_add_tensorPow _ _ _                        -- `scalar_multiple_distributes_over_matrix_sum`
    _ = (∑ j : Fin (r + 1), Complex.I • (Y (Fin.castSucc j) * Z (nextSite (Fin.castSucc j))))
          + Complex.I • (Y (lastSite (r + 2) hM0) * Z (firstSite (r + 2) hM0)) := by
        rw [finite_sum_smul_tensorPow Complex.I r]      -- `finite_sum_of_scalar_multiples` を右辺から左辺へ
    _ = (∑ j : Fin (r + 1), sigmaZ (Fin.castSucc j) * sigmaZ (nextSite (Fin.castSucc j)))
          + Complex.I • (Y (lastSite (r + 2) hM0) * Z (firstSite (r + 2) hM0)) := by
        rw [Finset.sum_congr rfl fun j _ =>
          I_smul_Y_mul_Z_next_of_not_last (Fin.castSucc j) (castSucc_val_add_one_ne r j)]
                                                        -- 準備 3 を各項へ同時適用
    _ = openChainD0 (r + 2)
          + Complex.I • (Y (lastSite (r + 2) hM0) * Z (firstSite (r + 2) hM0)) := by
        rw [openChainD0]; rfl                           -- `def_D0_open_chain_operator`（`Fin (r + 2 - 1)` は `Fin (r + 1)`、`Fin.castLE` は `Fin.castSucc` と定義として等しい）
    _ = openChainD0 (r + 2)
          + -(-(Complex.I • (Y (lastSite (r + 2) hM0) * Z (firstSite (r + 2) hM0)))) := by
        rw [neg_neg_tensorPow]                          -- `matrix_double_negation` を右辺から左辺へ
    _ = openChainD0 (r + 2) + -(epsilon (r + 2) * boundaryG (r + 2) hM0) := by
        rw [neg_I_smul_Y_lastSite_mul_Z_firstSite hM]   -- 準備 4
    _ = openChainD0 (r + 2) - epsilon (r + 2) * boundaryG (r + 2) hM0 :=
        (sub_eq_add_neg_tensorPow _ _).symm             -- `matrix_difference_is_sum_with_negation` を右辺から左辺へ

end Ising2D
