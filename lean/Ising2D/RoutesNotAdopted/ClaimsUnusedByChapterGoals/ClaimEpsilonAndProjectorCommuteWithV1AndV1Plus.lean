/-
# `ε` と `V_1` の可換性、`P^{(+)}` と `V_1`・`V_1^{(+)}` の可換性（形式化の記録。人手の本文からは退避済み）

対応する人手の主張は、2026-12-07 に本文 `structured-latex/content/partition_function_projection_and_jordan_wigner.ts` から
参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ主張と証明ごと退避した:

* `bridge_010_claim_epsilon_commutes_with_V1`（ラベル `epsilon_commutes_with_V1`）— `ε V_1 = V_1 ε`（`epsilon_commute_V1`）
* `bridge_claim_epsilon_projector_commutes_with_V1`（ラベル `epsilon_projector_commutes_with_V1`）
  — `P^{(+)} V_1 = V_1 P^{(+)}`（`commute_V1_epsProjPlus`）
* `bridge_claim_epsilon_projector_commutes_with_V1_plus`（ラベル `epsilon_projector_commutes_with_V1_plus`）
  — `P^{(+)} V_1^{(+)} = V_1^{(+)} P^{(+)}`（`commute_V1plus_epsProjPlus`）

本文で `W P^{(+)} = V^{(+)} P^{(+)}`（`symmetrized_transfer_matrix_on_sectors`）が使うのは `P^{(+)}` と `V_2`・`(V_1^{(+)})^{1/2}` の可換性だけで、
三つはどのブロックの主張と証明からも引かれず（`epsilon_commutes_with_V1` を引くのは `epsilon_projector_commutes_with_V1` と
参照用ノートだけ）、具体版が最終定理に繋がらなかった。このファイルは形式化の記録として残す（ビルドは通し続ける）。

人手の鎖との対応: `epsilon_commute_V1` は `first_transfer_matrix_pauli_form` で `V_1 = exp(K_1 D)` と書き、
`epsilon_commute_V1PauliForm`（`epsilon_commutes_with_bond_sum` と `commuting_matrix_commutes_with_exp`）を使う。
射影子との二つは `epsilon_projector_commutes_with_epsilon_commuting_matrix` の具体版 `commute_epsProjPlus_of_commute_epsilon`
を、仮定 `ε V_1 = V_1 ε`（`epsilon_commute_V1`）・`ε V_1^{(+)} = V_1^{(+)} ε`（`epsilon_commute_V1plus`）で使う。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonCommutes

namespace Ising2D

variable {M : ℕ}

/-- 退避した人手の主張 `epsilon_commutes_with_V1` の記録: `ε V_1 = V_1 ε`（`V_1` は `def_transfer_matrix` の `V_1`）。 -/
theorem epsilon_commute_V1 (K1 : ℝ) : Commute (epsilon M) (V1 M K1) := by
  rw [first_transfer_matrix_pauli_form]
  exact epsilon_commute_V1PauliForm _

/-- 退避した人手の主張 `epsilon_projector_commutes_with_V1` の記録: `V_1 P^{(+)} = P^{(+)} V_1`。 -/
theorem commute_V1_epsProjPlus (K1 : ℝ) : Commute (V1 M K1) (epsProjPlus M) :=
  commute_epsProjPlus_of_commute_epsilon (epsilon_commute_V1 K1).symm

/-- 退避した人手の主張 `epsilon_projector_commutes_with_V1_plus` の記録: `V_1^{(+)} P^{(+)} = P^{(+)} V_1^{(+)}`。 -/
theorem commute_V1plus_epsProjPlus (K1 : ℂ) : Commute (V1plus M K1) (epsProjPlus M) :=
  commute_epsProjPlus_of_commute_epsilon (epsilon_commute_V1plus K1).symm

end Ising2D
