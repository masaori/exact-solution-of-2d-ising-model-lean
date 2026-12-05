# (−) セクターの対角化と転送行列の全固有値 Runbook

2026-12-05 の代表の指示（「V(-)の対角化および転送行列の全固有をもとめ、KaufmanとSchultz–Mattis–Liebの方法と我々の論文が対応するようにする」
「lean記述の修正が完了し次第、…V-固有値云々を進めたいので、計画に含めて」）による段である。論文の公開は、Lean の点検の直しとこの段の
二つが済んでから行う（同じ日の代表の指示）。

**始める時点:** Lean の点検の直し（[lean-end-to-end-runbook.md](lean-end-to-end-runbook.md) のゴールライン）が全て満たされてから始める。
それまでは連続実行も研究管理もこの段の行に手を付けない。材料は [docs/research/](../research/README.md) の対応表である。

## ゴールライン

次が全て成り立てば完了である。

1. **本文に (−) セクターの対角化がある。** `structured-latex/content/` に、`ε` の固有値 −1 の固有空間 `𝓕^{(−)}`、射影 `P^{(−)}`、
   `V^{(−)}`、`WP^{(−)} = V^{(−)}P^{(−)}`、整数運動量 `θ_μ = 2πμ/M`（`μ = 1,…,M`）の Fourier 変換による `V^{(−)}` の対角化と
   全空間での `2^M` 個の固有値が、いまの本文の記法（`μ = 1,…,M`、対は `μ ↔ M − μ`、数演算子・射影は (+) 側の `ň_μ`・`Q̌_ε` と同じ形）で書かれている。
   零モード `μ = M`（`θ = 0`）と、`M` が偶数のときの `μ = M/2`（`θ = π`）の扱いを明示する。
2. **零モードの符号を `κ` で持つ。** Kaufman の `γ_0` と SML の `ε_0`（の読み替え）は符号つきで、我々の `κ = 2K_1 − 2K_2^*`（`def_kappa`）に一致する
   （[kaufman-1949.md](../research/kaufman-1949.md)「`γ_0` の符号」）。零モードの因子は `|κ|` でなく `κ` で書き、`κ` の定義を臨界点の章より前へ移すか、
   固有値問題の部で定義して臨界点の章が引く形にする。こうすると両セクターの選択則が「`ň_μ = 0` の数が偶数」の一つの形になり、Kaufman と同じ形で述べられる。
3. **`𝓕^{(−)}` に入る固有ベクトルの選び方を証明している。** (+) 側の `epsilon_eigenvalue_on_check_Q`・`trace_of_epsilon_V_plus`・`max_eigenvector_in_even_sector`
   と同じ筋で、`tr(εV^{(−)}) = (2e^{−K_2}cosh K_1)^M − (2e^{K_2}sinh K_1)^M` を 1 次元開鎖のスピン和で示し、その符号（`κ` の符号の逆）から
   各同時固有空間の `ε` の固有値を決める。臨界点（`κ = 0`）は零モードの因子が 1 になる場合として別に扱う。
   ノート `minus_sector_not_adopted.ts` の最後の注意（「同じ方法では決められない」）は誤りなので、本文へ移すときに消す。
4. **`W` の全固有値を一つの主張にしている。** `W` の `2^M` 個の固有値（重複を込めて）が、`𝓕^{(+)}` 側の `2^{M−1}` 個と `𝓕^{(−)}` 側の `2^{M−1}` 個の
   和集合であることを、固有値の式つきで述べて証明する。系として、`c_−(M)` の値（低温側 `Λ^{(0)}_M`、高温側 `Λ^{(0)}_M e^{−|κ|}`）と、
   有限の `M_col, N_row` での `Z` の 4 項の式（Kaufman の主結果）を示す。`c_between_Lambda_half_and_twice_Lambda_half` の注記の比 0.1102 を、この系で説明する形に直す。
5. **Kaufman と SML との対応を本文に書く。** 新しい章の冒頭か各ブロックの注に、対応する Kaufman・SML の式を書く（記号の入れ替わり K_1↔K_2・V_1↔V_2 を含む）。
   Kaufman の式番号は原著で確かめたものだけを書き、二次文献の番号は書かない。`docs/research/` の対応表の「ノート」「無い」の行を、新しいラベルへ書き換える。
6. **方針の文書を合わせる。** `README.md` 6 節の「(−) セクター」「整数運動量」の不採用の記述を、本文へ採用したことに書き換える。
   `structured-latex/content/chapter_organization.ts` の論文のゴールと部・章の並びに、全固有値の章を足す。
   使い終えたノートのブロックは消し、ノートに残すものは理由を書く。
7. **SageMath の検算がある。** 足した証明の全てに検算を付け、`node sagemath/tools/verify-every-proof-has-check.ts` の未検算の件数を増やさない。
8. **Lean で通しの証明がある。** 新しいブロックの全てに、本文と一対一の具体版を置く（README 4 節。必要十分版は要否を判断して置く）。
   全固有値の主張と `Z` の 4 項の式を、結合定数の正値性以外の仮定なしで述べる定理 `Ising2D.transfer_matrix_full_spectrum_end_to_end` を立て、
   型を固定する判定スクリプト `lean/scripts/check-full-spectrum.sh` を通す（`check-end-to-end.sh` と同じ作り。主張を弱めて通さない）。
   `lean/Ising2D/RoutesNotAdopted/MinusSector/`・`IntegerMomentum/` の形式化は、使えるものを新しい章のフォルダへ移して本文どおりに直し、使わないものは消す。
9. **Lean の点検のゴールラインを新しい宣言にも保つ。** lean-end-to-end-runbook のゴールラインの検査（そのときの版）を全て通す。
   繋がりの検査の最終定理に `Ising2D.transfer_matrix_full_spectrum_end_to_end` を足し、新しい具体版はどちらかの最終定理の依存に入れる。
10. `npm run check`、`node sagemath/tools/verify-check-linkage.ts`、`lake build`、`check-no-sorry.sh`、`check-end-to-end.sh`、`check-full-spectrum.sh` が通る。

## 章の置き場

固有値問題の部の、`eigenvalue_problem_eigenvector_of_max_eigenvalue` の後に二つの章を足す（Lean のフォルダ名は lean-end-to-end-runbook の規則どおり）。

- `eigenvalue_problem_minus_sector_diagonalization`（Lean は `EigenvalueProblem/MinusSectorDiagonalization/`）: ゴールラインの 1〜3。
- `eigenvalue_problem_full_spectrum_of_transfer_matrix`（Lean は `EigenvalueProblem/FullSpectrumOfTransferMatrix/`）: ゴールラインの 4・5。

## 作業の単位と順序

状態台帳 [minus-sector-full-spectrum-state.md](minus-sector-full-spectrum-state.md) の表の上から、依存の済んだ行を一つずつ進める。
本文の行は、同じ回にその行の SageMath の検算を足す。Lean の行は、対応する本文の行が main に入ってから始める。
行が一回に収まらなければ、補題の単位で割って表を書き換える。

## 受け持ち

Lean の点検の三本の連続実行（主経路・並列・codex）と研究管理が、点検の直しの次にこの段を進める。
どの行をどの連続実行が進めるかは、状態台帳の表の列「受け持ち」だけで決め、研究管理が毎回見直す。
初めの割り当ては、本文と SageMath の行を主経路、Lean の行を並列と codex で分ける（ファイルが重ならないように章で分ける）。

## 毎回の手順

lean-end-to-end-runbook の「一回の作業の大きさ」「毎回の手順」に従う。別のエージェントのレビューは、本文の行では
証明の飛躍・README 2〜4 節の道具の制限・式変形の書き方・Kaufman/SML との対応の書き方の正しさを、Lean の行では本文との一対一と主張を弱めていないことを見る。
状態台帳を更新してコミットし、`git fetch origin && git rebase origin/main` の後に main へ入れる。
