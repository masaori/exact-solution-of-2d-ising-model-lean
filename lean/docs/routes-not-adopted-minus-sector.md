# 採用しなかった (−) セクターの形式化の扱い

`Ising2D/RoutesNotAdopted/MinusSector/` は、(−) セクターを本文から外していた間の形式化の記録である。
(−) セクターの対角化と選択則は本文の章 `eigenvalue_problem_minus_sector_diagonalization`・`eigenvalue_problem_minus_sector_selection_rule` に入り、
具体版は `EigenvalueProblem/MinusSectorDiagonalization/`・`EigenvalueProblem/MinusSectorSelectionRule/` にある。
そこで、新しい章の具体版と重なるファイルは消し、本文にまだ無い主張のファイルだけを残す
（`docs/tasks/minus-sector-full-spectrum-runbook.md` のゴールラインの「Lean で通しの証明がある」）。
残したファイルは新しい章のフォルダへ移さず、最終定理はどれも使わない。

## 残すファイル

残すファイルの主張は、参照用ノート `structured-latex/notes/minus_sector_not_adopted.ts` にだけあり、本文（`structured-latex/content/`）には無い。

| ファイル | 本文に無いブロック（参照用ノートのラベル） | 残す理由 |
| --- | --- | --- |
| `RoutesNotAdopted/MinusSector/ClaimOddEigenspaceIsComplexSubspace.lean` | `odd_eigenspace_is_complex_subspace` | 本文の `def_odd_eigenvectors_of_epsilon` は `𝓕^{(−)}` を集合として定義するだけで、複素部分空間であることを主張しない |
| `RoutesNotAdopted/MinusSector/DefinitionOddEigenvectorsFromNecSuf.lean` | `odd_eigenspace_is_complex_subspace` | 上のファイルが必要十分版 `NecSuf/NegatedVectorsSubmodule.lean` の特殊化であることを述べる導出 |
| `RoutesNotAdopted/MinusSector/ClaimRayleighSupSectorDecomposition.lean` | `sector_decomposition_of_rayleigh_sup` | `c(M) = max(c_+(M), c_−(M))`。本文は最大固有値から閉形式へ `c_+(M) ≤ c(M) ≤ 2c_+(M)` の挟み撃ちで移り、(−) 側の Rayleigh 商の上限を使わない |
| `RoutesNotAdopted/MinusSector/ClaimRayleighSupSectorDecompositionFromNecSuf.lean` | `sector_decomposition_of_rayleigh_sup` | 上のファイルが必要十分版 `NecSuf/SignedSectorRayleighSupDecomposition.lean` の特殊化であることを述べる導出 |
| `RoutesNotAdopted/MinusSector/ClaimEpsilonIsSignFlipPermutation.lean` | `epsilon_is_sign_flip_permutation` | 「`π` は不動点をもたない」と奇セクターの単位ベクトルは本文に無い。通しの証明の外の導出 `ThermodynamicLimit/ColumnLimitAndClosedForm/ClaimEpsilonIsRealSymmetricFromNecSuf.lean` が、このファイルの `flipConf_involutive` を使う |
| `RoutesNotAdopted/MinusSector/ClaimAbsVectorMovesToEvenSector.lean` | `abs_vector_moves_to_even_sector` | 成分ごとの絶対値で偶セクターへ移る主張は本文に無い |
| `RoutesNotAdopted/MinusSector/TheoremCMinusLeCPlus.lean` | `c_minus_le_c_plus` | 本文の選択則の章は `c_−(M)` を `V^{(−)}` の固有値として求めるが、Rayleigh 商の上限どうしの不等式 `c_−(M) ≤ c_+(M)` は述べない |
| `RoutesNotAdopted/MinusSector/TheoremCEqualsCPlus.lean` | `c_equals_c_plus` | 本文は `c(M) = c_+(M)` を使わず、挟み撃ちで閉形式へ移る |
| `RoutesNotAdopted/MinusSector/TheoremCMinusLeCPlusFromNecSuf.lean` | `epsilon_is_sign_flip_permutation`・`abs_vector_moves_to_even_sector`・`c_minus_le_c_plus`・`c_equals_c_plus` | 上の四つのファイルが必要十分版 `NecSuf/PermSector.lean`・`NecSuf/PermMatrix.lean` の特殊化であることを述べる導出 |

| 参照用のファイル | 主張 | 残す理由 |
| --- | --- | --- |
| `RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimH1V1MinusGeneralSignEquivalence.lean` | `H_1^{(−)}` と `V_1^{(−)}` を符号一般形へ読み替える補助等式 | 本文の主張に含まれず、後続の証明も使わない |

## 消したファイル


次のファイルは、新しい章の具体版と同じ主張を述べていたので削除した（拡張子を除いたモジュールの名前で書く）。
削除したファイルを import していたのはライブラリの入口 `Ising2D.lean` と、削除した同士だけである。

| 削除したファイル | 本文の主張（ラベル） | 置き換える具体版 |
| --- | --- | --- |
| `RoutesNotAdopted/MinusSector/ClaimEpsilonProjectorsOfGeneralSign` | `epsilon_minus_projector_properties`・`epsilon_projectors_sum_to_identity` | `Ising2D.epsProjMinus_sq`・`Ising2D.epsProjMinus_mulVec_mem`・`Ising2D.epsilon_projectors_sum_to_identity` |
| `RoutesNotAdopted/MinusSector/ClaimEpsilonProjectorsOfGeneralSignFromNecSuf` | `epsilon_minus_projector_properties`・`epsilon_projectors_sum_to_identity` | 上の行の削除したファイルの導出なので、置き換えは無い |
| `RoutesNotAdopted/MinusSector/ClaimEpsilonCommutesOfGeneralSign` | `epsilon_commutes_with_H1_minus`・`epsilon_commutes_with_V1_minus_square_root`・`epsilon_minus_projector_commutes_with_epsilon_commuting_matrix`・`epsilon_minus_projector_commutes_with_V2`・`epsilon_minus_projector_commutes_with_V1_minus_square_root` | `Ising2D.epsilon_commute_H1minus`・`Ising2D.epsilon_commute_V1minusHalf`・`Ising2D.commute_epsProjMinus_of_commute_epsilon`・`Ising2D.epsProjMinus_commute_V2`・`Ising2D.epsProjMinus_commute_V1minusHalf` |
| `RoutesNotAdopted/MinusSector/ClaimSectorReplacementOfV1` | `V1_restriction_to_odd_eigenspace`・`symmetrized_transfer_matrix_on_minus_sector`・`matrix_power_agrees_on_image_of_commuting_idempotent` | `Ising2D.V1_restriction_to_odd_eigenspace`・`Ising2D.symmetrized_transfer_matrix_on_minus_sector`・`Ising2D.matrix_power_agrees_on_image_of_commuting_idempotent` |
| `RoutesNotAdopted/MinusSector/ClaimPartitionFunctionSectorDecomposition` | `def_V_minus`・`trace_of_W_power_sector_decomposition` | `Ising2D.VMinusOfTransfer`・`Ising2D.trace_of_W_power_sector_decomposition` |
| `RoutesNotAdopted/MinusSector/ClaimSectorReplacementFromNecSuf` | `matrix_power_agrees_on_image_of_commuting_idempotent`・`trace_of_W_power_sector_decomposition` | 削除した二つのファイルの導出なので、置き換えは無い。必要十分版 `Ising2D.NecSuf.pow_mul_proj`・`Ising2D.NecSuf.mul_pow_conj_left`（`NecSuf/Projector.lean`）は具体版からの導出を持たない |
