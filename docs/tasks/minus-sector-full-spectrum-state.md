# (−) セクターの対角化と転送行列の全固有値 状態台帳

Runbook: [minus-sector-full-spectrum-runbook.md](minus-sector-full-spectrum-runbook.md)。
**Lean の点検の直し（lean-end-to-end-runbook のゴールライン）が済むまで、どの行にも手を付けない。**

## 次の一歩

| 行 | 中身 | 依存 | 受け持ち | 状態 |
| --- | --- | --- | --- | --- |
| 本文1 | `𝓕^{(−)}`・`P^{(−)}`・`V_1^{(−)}`・`V^{(−)}`・`WP^{(−)} = V^{(−)}P^{(−)}`・`Z` のセクター分解を、ノート `minus_sector_not_adopted.ts` から新しい章 `eigenvalue_problem_minus_sector_diagonalization` へ、いまの記法で移す。検算を付ける | Lean の点検の完了 | 主経路 | 未着手 |
| 本文2 | 整数運動量の Fourier 変換（`μ = 1,…,M`、対 `μ ↔ M − μ`、零モード `μ = M`、`M` 偶数の `μ = M/2`）と `A(θ_μ)` の分解・対角化を、ノート `integer_momentum_route_not_adopted.ts` から移す。零モードは `κ` で書く（`def_kappa` を固有値問題の部へ移すか引く） | 本文1 | 主経路 | 未着手 |
| 本文3 | `V^{(−)} = c V'^{(−)}`、`c = (2 sinh 2K_2)^{M/2}`、数演算子と同時固有空間、全空間の `2^M` 個の固有値 | 本文2 | 主経路 | 未着手 |
| 本文4 | `tr(εV^{(−)}) = (2e^{−K_2}cosh K_1)^M − (2e^{K_2}sinh K_1)^M` を開鎖のスピン和で示し、同時固有空間の `ε` の固有値と `𝓕^{(−)}` に入る固有ベクトル（臨界点を含む）を決める | 本文3 | 主経路 | 未着手 |
| 本文5 | 新しい章 `eigenvalue_problem_full_spectrum_of_transfer_matrix`: `W` の全固有値、`c_−(M)` の値、`Z` の 4 項の式。`c_between_Lambda_half_and_twice_Lambda_half` の注記を直す | 本文4 | 主経路 | 未着手 |
| 本文6 | Kaufman・SML との対応の注、`docs/research/` の対応表の書き換え、README 6 節・`chapter_organization.ts`、使い終えたノートの片付け | 本文5 | 主経路 | 未着手 |
| Lean1 | 本文1・2 の具体版（`RoutesNotAdopted/MinusSector/`・`IntegerMomentum/` から `EigenvalueProblem/MinusSectorDiagonalization/` へ移して直す） | 本文1・本文2 | 並列 | 未着手 |
| Lean2 | 本文3・4 の具体版 | 本文3・本文4・Lean1 | 並列 | 未着手 |
| Lean3 | 本文5 の具体版、`Ising2D.transfer_matrix_full_spectrum_end_to_end`、`lean/scripts/check-full-spectrum.sh`、繋がりの検査の最終定理への追加 | 本文5・Lean2 | codex | 未着手 |
| Lean4 | `RoutesNotAdopted/MinusSector/`・`IntegerMomentum/` の残りの片付けと、点検の検査の台帳を空に保つこと | Lean3 | codex | 未着手 |

## 記録

- 2026-12-05: 代表の指示で段を計画した。材料は `docs/research/`（Kaufman 1949・SML 1964 との対応表）。
