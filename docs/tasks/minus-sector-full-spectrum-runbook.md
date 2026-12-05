# (−) セクターの対角化と転送行列の全固有値 Runbook

2026-12-05 の代表の指示による段である。

- 「V(-)の対角化および転送行列の全固有をもとめ、KaufmanとSchultz–Mattis–Liebの方法と我々の論文が対応するようにする」
- 「lean記述の修正が完了し次第、…V-固有値云々を進めたいので、計画に含めて」
- 「基本はSMLの方法との対応が説明できれば良い。これは論文の冒頭の証明の流れの後にセクションを作成し説明する」
- 「依存関係を整理し、並列で最高効率で作業行えるよう段取り工夫して。管理の定期実行では、常に最高効率になっているかを監視して段取り改善して」
- 「カウフマンとSMLの差分がその部分だけならゴールに含めちゃって」（有限サイズの `Z` の 4 項の式を指す。ゴールラインの 4 に入れた）

論文の公開は、Lean の点検の直しとこの段の二つが済んでから行う（同じ日の代表の指示）。

**始める時点:** Lean の点検の直し（[lean-end-to-end-runbook.md](lean-end-to-end-runbook.md) のゴールライン）が全て満たされてから始める。
本文にブロックを足すと、点検の一対一の台帳に具体版の無いブロックの行が増え、「台帳の行は減らすだけ」と食い違うためである。

**材料:** [docs/research/schultz-mattis-lieb-1964.md](../research/schultz-mattis-lieb-1964.md)（正本。SML の全文で確かめた対応表）。
[kaufman-1949.md](../research/kaufman-1949.md) は参考である。Kaufman にだけある内容のうち、有限の `Z` の 4 項の式はゴールラインの 4 に入れた。
双対変換 `D`（Kaufman の二次文献の (6.36)〜(6.39)）と、回転群の spin 表現による方法（README 2 節で使わない道具）は入れない。

## ゴールライン

次が全て成り立てば完了である。

1. **本文に (−) セクターの対角化がある。** 新しい章 `eigenvalue_problem_minus_sector_diagonalization` に、`ε` の固有値 −1 の固有空間 `𝓕^{(−)}`、
   射影 `P^{(−)}`、`V_1^{(−)}`、`V^{(−)}`、`WP^{(−)} = V^{(−)}P^{(−)}`、`Z` のセクター分解、整数運動量 `θ_μ = 2πμ/M`（`μ = 1,…,M`）の Fourier 変換、
   `A(θ_μ)` の分解と対角化、`V^{(−)} = cV'^{(−)}`、全空間での `2^M` 個の固有値がある（SML (3.11)〜(3.38) の (−) 側）。
   記法はいまの本文の (+) 側に揃える（`μ = 1,…,M`、対は `μ ↔ M − μ`、数演算子と射影は `ň_μ`・`Q̌_ε` と同じ形）。
   零モード `μ = M`（`θ = 0`）と、`M` が偶数のときの `μ = M/2`（`θ = π`）の扱いを明示する。
   材料はノート `minus_sector_not_adopted.ts`・`integer_momentum_route_not_adopted.ts` で、いまの記法へ書き直して移す。
2. **零モードの符号を SML に合わせて持つ。** 零モードの値を符号つきの `e(0) := 2(K_2^* − K_1)`（SML (3.36) の `ε_0 = 2(K_1^* − K_2)` を
   添字の入れ替え K_1↔K_2 で読み替えたもの。臨界点の章の `κ` の符号を反転したもの）で持つ。`γ(0) = |e(0)|` との関係を主張として置く。
   こうすると選択則が SML と同じ形（`𝓕^{(+)}` 側は励起 `ň_μ = 0` の数が偶数、`𝓕^{(−)}` 側は奇数）で述べられる。
3. **選択則を証明している。** 新しい章 `eigenvalue_problem_minus_sector_selection_rule` に、
   `tr(εV^{(−)}) = (2e^{−K_2}cosh K_1)^M − (2e^{K_2}sinh K_1)^M` を (+) 側の `trace_of_epsilon_V_plus` と同じ 1 次元開鎖のスピン和で示し、
   それと (+) 側の `epsilon_eigenvalue_on_check_Q` と同じ筋で、`V^{(−)}` の各同時固有空間の `ε` の固有値と、`𝓕^{(−)}` に入る固有ベクトルを決める。
   臨界点（`e(0) = 0`）は別に扱う。`V^{(−)}` の `𝓕^{(−)}` 上の最大固有値 `c_−(M)` の値（低温側 `Λ^{(0)}_M`、高温側 `Λ^{(0)}_M e^{−|e(0)|}`、SML (3.42)）を示す。
   ノート `minus_sector_not_adopted.ts` の最後の注意（「同じ方法では決められない」）は誤りなので消す。
4. **`W` の全固有値を一つの主張にしている。** 新しい章 `eigenvalue_problem_full_spectrum_of_transfer_matrix` に、`W` の `2^M` 個の固有値（重複を込めて）が
   `𝓕^{(+)}` 側の `2^{M−1}` 個と `𝓕^{(−)}` 側の `2^{M−1}` 個の和集合であることを、固有値の式つきで述べて証明する（SML (3.38) と直後の選択則）。
   系として、有限の `M_col, N_row` での `Z` の 4 項の式（Kaufman の主結果。`Z = tr W^{N_row}` に全固有値を入れて、`𝓕^{(±)}` 側ごとに
   `Π 2cosh(Nγ/2) ± Π 2sinh(Nγ/2)` の形にまとめたもの。零モードは符号つきの `e(0)` で書く）を示し、5 の節で Kaufman の式との対応（Kaufman の `γ_0` は `−e(0) = κ`）を一行で書く。
   `c_between_Lambda_half_and_twice_Lambda_half` の注記の比 0.1102 を、3 の `c_−(M)` で説明する形に直す。
5. **SML との対応の節がある。** `chapter_organization.ts` の、各章のゴール（証明の流れ）の後に、節「Schultz–Mattis–Lieb の方法との対応」を置く。
   中身は、記号の対応（K_1↔K_2・V_1↔V_2 の入れ替わり、`ε` と `(−)^𝔑`、`Z_m, Y_m` と `C_m`、`ň_μ` と `1 − ξ^†ξ`、波数の集合）と、
   SML の段（式番号）ごとに本論文のどの章・どの主張が対応し、同じ筋か別の道具かである。正本は `docs/research/schultz-mattis-lieb-1964.md` の 1・3 節で、
   本文のブロックへの参照（`ref`）で書く。同じ節の「部と章の並び」に 1・3・4 の章を足し、論文のゴールに全固有値を足す。
6. **方針の文書とノートを合わせる。** `README.md` 6 節の「(−) セクター」「整数運動量」の不採用の記述を、本文へ採用したことに書き換える。
   使い終えたノートのブロックは消し、残すものには理由を書く。`docs/research/` の対応表の「ノート」「無い」の行を、新しいラベルへ書き換える。
7. **SageMath の検算がある。** 足した証明の全てに検算を付け、`node sagemath/tools/verify-every-proof-has-check.ts` の未検算の件数を増やさない。
8. **Lean で通しの証明がある。** 新しいブロックの全てに、本文と一対一の具体版を置く（README 4 節）。
   全固有値の主張と `Z` の 4 項の式を、結合定数の正値性以外の仮定なしで述べる定理 `Ising2D.transfer_matrix_full_spectrum_end_to_end` を立て、
   型を固定する判定スクリプト `lean/scripts/check-full-spectrum.sh` を通す（`check-end-to-end.sh` と同じ作り。主張を弱めて通さない）。
   `lean/Ising2D/RoutesNotAdopted/MinusSector/`・`IntegerMomentum/` の形式化は、使えるものを新しい章のフォルダへ移して本文どおりに直し、使わないものは消す。
9. **Lean の点検のゴールラインを新しい宣言にも保つ。** lean-end-to-end-runbook のゴールラインの検査（そのときの版）を全て通す。
   繋がりの検査の最終定理に `Ising2D.transfer_matrix_full_spectrum_end_to_end` を足し、新しい具体版はどちらかの最終定理の依存に入れる。
10. `npm run check`、`node sagemath/tools/verify-check-linkage.ts`、`lake build`、`check-no-sorry.sh`、`check-end-to-end.sh`、`check-full-spectrum.sh` が通る。

## 章の置き場

固有値問題の部の、`eigenvalue_problem_eigenvector_of_max_eigenvalue` の後に三つの章を足す。章を三つに分けるのは、
並行して進める行が同じファイルを触らないようにするためである。Lean のフォルダ名は lean-end-to-end-runbook の規則どおり。

| 章のファイル | 中身 | Lean のフォルダ |
| --- | --- | --- |
| `eigenvalue_problem_minus_sector_diagonalization.ts` | ゴールラインの 1・2 | `EigenvalueProblem/MinusSectorDiagonalization/` |
| `eigenvalue_problem_minus_sector_selection_rule.ts` | ゴールラインの 3 | `EigenvalueProblem/MinusSectorSelectionRule/` |
| `eigenvalue_problem_full_spectrum_of_transfer_matrix.ts` | ゴールラインの 4 | `EigenvalueProblem/FullSpectrumOfTransferMatrix/` |

## 行と依存

行の一覧・依存・受け持ち・主に触るファイルの正本は、状態台帳 [minus-sector-full-spectrum-state.md](minus-sector-full-spectrum-state.md) の表である。
依存の要点:

- 最も長い依存の鎖（クリティカルパス）は 本文1 → 本文2 → 本文3 → 本文5 → 本文6 → 本文7b である。研究管理はこの鎖の行を常に空きの無い連続実行に置く。
- 本文4（`tr(εV^{(−)})` のスピン和）は 本文1 の定義だけを使うので、本文2・本文3 と並行して進める。
- 本文7a（SML との対応の節のうち (+) 側と共通の部分）は既存の本文だけを使うので、段の始めから並行して進める。
- Lean の行は、対応する本文の行が main に入ったらすぐ始める。本文の鎖を待たずに、本文の後を一行ずつ追う。

## 受け持ち

Lean の点検の三本の連続実行（主経路・並列・codex）が、点検の直しの次にこの段を進める。
どの行をどの連続実行が進めるかは、状態台帳の表の列「受け持ち」だけで決める。
初めの割り当ては、クリティカルパスの本文の行を主経路、鎖の外の本文の行（本文4・本文7a）と Lean の半分を並列、残りの Lean を codex に置く。

## 研究管理

研究管理の定時実行が、この段でも毎回次を行う（Lean の点検の直しのときと同じやり方）。

- 三本の連続実行それぞれの、前回から後に main へ入れた行の数と所要時間、止まっている・打ち切られた・変更なしで終わった回とその理由を読む。
- 状態台帳の表で、依存の済んだ行が残っているのに手の空いている連続実行が無いか、クリティカルパスの行が待たされていないかを見る。
- 見つけた無駄を、表の順序・割り方・受け持ちを変えて毎回少なくとも一つ直す。行が一回に収まらないなら、補題の単位で割る。
  割るときは、割った行どうしが同じファイルを触らないようにする。
- 残りの行の数・一時間あたりに済んだ行・終わる見込みの日を記録 `docs/tasks/lean-audit-research-management-log.md` と Slack の報告に書く。

## 毎回の手順

lean-end-to-end-runbook の「一回の作業の大きさ」「毎回の手順」に従う。本文の行は、同じ回にその行の SageMath の検算を足す。
別のエージェントのレビューは、本文の行では証明の飛躍・README 2〜4 節の道具の制限・式変形の書き方・SML との対応の書き方の正しさを、
Lean の行では本文との一対一と主張を弱めていないことを見る。状態台帳を更新してコミットし、`git fetch origin && git rebase origin/main` の後に main へ入れる。
