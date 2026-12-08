# Kaufman・SML の方法との対応の段 状態台帳

Runbook: [minus-sector-full-spectrum-runbook.md](minus-sector-full-spectrum-runbook.md)。
**Lean の点検の直し（lean-end-to-end-runbook のゴールライン）が済むまで、道具1 のほかの行には手を付けない。** 道具1 は本文のブロックも Lean も変えないので、点検の完了を待たない（runbook「始める時点」）。

**この表の正本は、統合ブランチ `stage/kaufman-sml` の上のこのファイルである**（runbook「段の行を積むブランチ」）。`origin/main` の上のこのファイルは、段を `origin/main` へ入れるまで古いままになる。

## 次の一歩

依存が全て済んだ一番上の行から進める。済んだ行は「状態」を「済み」にし、記録に一行書く。
本文の行の章のファイルは `structured-latex/content/` の下、Lean の行のフォルダは `lean/Ising2D/EigenvalueProblem/` の下である。

| 行 | 中身 | 依存 | 主に触るファイル | 状態 |
| --- | --- | --- | --- | --- |
| 道具1 | 英訳の段の状態台帳から移した行。`schema.ts`・`tools/`・`npm run gen` が相対パスで読む部品（`domain-model/`・`renderers/`・`codegen/`）を、版を固定した masaori/structured-latex から読む形に変え、このリポジトリだけで `npm run check` と `npm run build:pdf` を通す（英訳の runbook のゴールラインの 1。`build:pdf` が組めない文字 22 件もここで直す） | なし（Lean の点検の完了を待たない。masaori/structured-latex の切り出しは済んだ） | `structured-latex/schema.ts`、`structured-latex/tools/`、`structured-latex/package.json` | 済み |
| 本文1 | `𝓕^{(−)}`・`P^{(−)}`・`H_1^{(−)}`・`V_1^{(−)}`・`V^{(−)}`・`WP^{(−)} = V^{(−)}P^{(−)}`・`Z` のセクター分解を、ノート `minus_sector_not_adopted.ts` からいまの記法で移す。検算を付ける | 道具1 | `eigenvalue_problem_minus_sector_diagonalization.ts`（新）、`minus_sector_not_adopted.ts` | 済み |
| 本文2 | 整数運動量の Fourier 変換（`μ = 1,…,M`、対 `μ ↔ M − μ`、零モード `μ = M`、`M` 偶数の `μ = M/2`）と `A(θ_μ)` の分解・対角化を、ノート `integer_momentum_route_not_adopted.ts` から移す。零モードの値を符号つきの `e(0) = 2(K_2^* − K_1)` で定め、`γ(0) = |e(0)|` を示す | 本文1 | 同上の章、`integer_momentum_route_not_adopted.ts` | 済み |
| 本文3 | `V^{(−)} = cV'^{(−)}`、`c = (2 sinh 2K_2)^{M/2}`、数演算子と同時固有空間、全空間の `2^M` 個の固有値 | 本文2 | 同上の章、同上のノート | 未着手 |
| 本文4 | `tr(εV^{(−)}) = (2e^{−K_2}cosh K_1)^M − (2e^{K_2}sinh K_1)^M` を開鎖のスピン和で示す | 本文1 | `eigenvalue_problem_minus_sector_selection_rule.ts`（新） | 済み |
| 本文5 | 同時固有空間の `ε` の固有値、`𝓕^{(−)}` に入る固有ベクトル（臨界点を含む）、`c_−(M)` の値。ノートの誤った注意を消す | 本文3・本文4 | 本文4 と同じ章、`minus_sector_not_adopted.ts` | 未着手 |
| 本文6 | `W` の全固有値の主張と、系として有限の `Z` の 4 項の式（Kaufman）。`c_between_Lambda_half_and_twice_Lambda_half` の注記を直す | 本文5 | `eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`（新）、`thermodynamic_limit_column_limit_and_closed_form.ts` | 未着手 |
| 本文7a | 冒頭の節「Schultz–Mattis–Lieb と Kaufman の方法との対応」のうち、記号の対応と、runbook の 19 段の表の段 1〜4・7・8・10・11・13（(+) 側）・14・18・19、道具が違う 2 段の理由、入れなかった内容 | 道具1 | `chapter_organization.ts` | 済み |
| 本文7b1a | 同じ節の段ごとの対応の箇条へ、段 5（`ε` の保存と二つのセクター）・6（Fourier 変換）・9（零モードを符号つきで持つ）を足し、記号の対応の零モードの項を符号つきの `e(0)` で書き直し、周期側の波数の項を足す | 本文2・本文7a | `chapter_organization.ts` | 済み |
| 本文7b1 | 同じ節の段ごとの対応の箇条へ、段 12（`V^{(±)}` の全固有値）を足す | 本文3・本文7b1a | `chapter_organization.ts` | 未着手 |
| 本文7b2 | 同じ節の段 13（(−) 側）・15〜17、「部と章の並び」と論文のゴールへの三つの章の追加、ゴールの段落に閉形式の導出の筋が SML・Kaufman に沿うことの一文 | 本文6・本文7b1 | `chapter_organization.ts` | 未着手 |
| 本文8 | README 6 節、使い終えたノートの片付け、`docs/research/` の対応表の書き換え | 本文7b2 | `README.md`、`structured-latex/notes/`、`docs/research/` | 未着手 |
| 奇固有空間と射影の基礎 | 本文1 の奇固有空間・生成子・射影の定義と性質・射影の和・射影の像で一致する冪の具体版（11ブロック） | 本文1 | `MinusSectorDiagonalization/`、`RoutesNotAdopted/MinusSector/` | 済み |
| 奇空間での転送行列の制限 | 本文1 の `V_1` が奇固有空間上で `V_1^{(-)}` と一致する具体版（1ブロック） | 奇固有空間と射影の基礎 | `MinusSectorDiagonalization/`、`RoutesNotAdopted/MinusSector/` | 済み |
| 半指数と負セクターの転送行列 | 本文1 の `(V_1^{(-)})^{1/2}`・`V^{(-)}`・可換性・`WP^{(-)}=V^{(-)}P^{(-)}` の具体版（6ブロック） | 奇空間での転送行列の制限 | `MinusSectorDiagonalization/` | 済み |
| 転送行列の冪のトレース分解 | 本文1 の `tr(W^n)` のセクター分解の具体版（1ブロック） | 半指数と負セクターの転送行列 | `MinusSectorDiagonalization/` | 済み |
| Lean2 | 本文2・本文3 の具体版（`RoutesNotAdopted/IntegerMomentum/` から移して直す）。本文2 が入ったら本文2 の分から始めてよい | 本文2（本文3 の分は本文3）・転送行列の冪のトレース分解 | `MinusSectorDiagonalization/`、`RoutesNotAdopted/IntegerMomentum/` | 未着手 |
| 生成子の σ^z の積による表示 | 本文4 の `iH_1^{(−)} = D_0 − εG`（`H1_minus_in_sigma_z_form`）の具体版（1ブロック） | 本文4・奇固有空間と射影の基礎 | `MinusSectorSelectionRule/` | 済み |
| Lean3 | 本文4 の残りの具体版（`V1_minus_square_root_property`・`trace_of_epsilon_V_minus`） | 本文4・転送行列の冪のトレース分解 | `MinusSectorSelectionRule/` | 未着手 |
| Lean4 | 本文5 の具体版 | 本文5・Lean2・Lean3 | `MinusSectorSelectionRule/` | 未着手 |
| Lean5 | 本文6 の具体版（`Z` の 4 項の式を含む）、`Ising2D.transfer_matrix_full_spectrum_end_to_end`、`lean/scripts/check-full-spectrum.sh`、繋がりの検査の最終定理への追加 | 本文6・Lean4 | `FullSpectrumOfTransferMatrix/`、`lean/scripts/` | 未着手 |
| Lean6 | `RoutesNotAdopted/MinusSector/`・`IntegerMomentum/` の残りの片付けと、点検の検査の台帳を空に保つこと | Lean5 | `RoutesNotAdopted/` | 未着手 |

## 依存の図

```
道具1 → 本文1 → 本文2 → 本文3 → 本文5 → 本文6 → 本文7b2 → 本文8   （最も長い鎖）
本文1 → 本文4 → 本文5
道具1 → 本文7a → 本文7b1a（本文2 も待つ）→ 本文7b1（本文3 も待つ）→ 本文7b2
本文1 → 奇固有空間と射影の基礎 → 奇空間での転送行列の制限 → 半指数と負セクターの転送行列 → 転送行列の冪のトレース分解 → Lean2 ─┐
本文4 + 転送行列の冪のトレース分解 → Lean3 ────────────────────────────────────────────────────────────────────┴─ Lean4 → Lean5 → Lean6
```

## 記録

- 2026-12-08: 本文7b1 を二つに割り、本文3 を待たない本文7b1a を済ませた。節「Schultz–Mattis–Lieb と Kaufman の方法との対応」の段ごとの対応に、`ε` の保存と二つのセクター（SML (3.11)〜(3.13)、Kaufman の `U`・`P_±`・`V^±`）、Fourier 変換（SML (3.16)(3.17)、Kaufman の `z^n = ∓1`）、零モードを符号つきで持つ段（SML (3.36) の `ε_0`、Kaufman の `γ_0`）の箇条を、(+) と (−) の両側の主張への参照で足した。記号の対応の零モードの項を `e(0) = 2(K_2^* − K_1)`（`def_zero_mode_energy`）で書き直し（Kaufman の `γ_0` は `−e(0) = κ`）、周期側の波数（整数運動量 `θ_μ`）の項を足し、射影の項に `P^{(−)}` の定義を足した。残りの本文7b1 は段 12 だけである。
- 2026-12-08: Lean3 から、`H_1^{(−)}` の定義だけで書ける `iH_1^{(−)} = D_0 − εG` の具体版を行「生成子の σ^z の積による表示」に分けて済ませた。本文の準備 1〜4 は (+) の側の証明を写したものなので、具体版も (+) の側の準備 3・4 の補題を使い、最後の 8 行の鎖だけを新しく書いた。そのため (+) の側のブロックの欄 `lean` を主の宣言だけにし、準備の補題を両側の証明の中の補題にした。一対一の台帳は 1 行減った。
- 2026-12-08: 本文1 の残る8ブロックについて、`V_1` の奇固有空間への制限を生成子の一致・冪の帰納法・部分和の一致・極限の一意性で示し、半指数・`V^{(-)}`・射影との可換性・`WP^{(-)}=V^{(-)}P^{(-)}`・`tr(W^n)` のセクター分解を本文の等号順に示した。本文1 に由来する一対一の行は無くなり、本文2 が切り出した可換性の二つの主張も具体化した。
- 2026-12-08: 本文1 の Lean 具体版を依存に沿って四つの行へ分けた。奇固有空間・`H_1^{(-)}`・`V_1^{(-)}`・`ε` との可換性、`P^{(-)}` の定義と性質・可換性、`P^{(+)}+P^{(-)}=I`、射影の像で一致する冪の計11ブロックを本文の計算順に示した。本文1に由来する一対一の行は19行から8行となり、本文4の3行を含む台帳全体は11行になった。残りは `V_1` の奇空間への制限、半指数と負セクターの転送行列、冪のトレース分解である。
- 2026-12-05: 代表の指示で段を計画した。材料は `docs/research/`（SML 1964 を正本、Kaufman 1949 を参考）。
- 2026-12-05: 代表の指示（「基本はSMLの方法との対応が説明できれば良い。論文の冒頭の証明の流れの後にセクションを作成し説明する」
  「依存関係を整理し、並列で最高効率で作業行えるよう段取り工夫して」）で組み直した。Kaufman にだけある `Z` の 4 項の式を外し、
  零モードの符号を SML に合わせ、章を三つに分けて並行の行がファイルを共有しないようにした。
- 2026-12-05: 代表の指示（「カウフマンとSMLの差分がその部分だけならゴールに含めちゃって」）で、`Z` の 4 項の式を本文6・Lean5 に戻した。
  Kaufman と SML の内容の差は、この式のほかに双対変換 `D` がある（`docs/research/kaufman-1949.md`）。`D` は入れていない。
- 2026-12-05: 代表の指示（「この論文では何を入れるべきなの？…できるだけカウフマンSMSの方法に沿っていると言う主張をしたい」）で、
  両論文の方法を 19 段に分けて入れるもの・入れないものを判定し（runbook の「入れるもの・入れないもの」）、対応の節を SML と Kaufman の両方にした。
  行の分け方と依存は変えていない。
- 2026-12-05: 代表の指示で、この段の後に本文の英訳の段（[english-translation-runbook.md](english-translation-runbook.md)）を置いた。この段の行は変えていない。
- 2026-12-05: 本文の行は `npm run check` を通すことが要るが、論文の道具はこのリポジトリ単体の作業ツリーでは動かない（CLAUDE.md「共通ツール」）。
  それを直す英訳の段の行「英道具1」が Kaufman・SML の段の完了を待っていて、二つの段が互いに待ち合うので、その行をこの表の先頭の行「道具1」へ移した。
- 2026-12-05: masaori/structured-latex の切り出しが済んだ（非公開、main 16e9bc283）。masaori/math はリポジトリ直下の submodule `structured-latex/` に 16e9bc283 を固定して読む。
  道具1 で要ること: このリポジトリの直下の `structured-latex/` は本文の置き場なので、システムの submodule は別の名前の置き場に置く。
  npm の git 依存にはできない（Node 22.23.5 は `node_modules` の下の `.ts` を型の除去で実行せず、`ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING` で拒む）。
  `../../structured-latex/` と `../../../structured-latex/` を指す参照（domain-model・renderers・codegen・tsconfig）を新しい置き場へ直し、版を 16e9bc283 以降に固定する。
  Actions で読むなら、masaori/structured-latex を読むだけの鍵をこのリポジトリの secret に置く。
- 2026-12-08: 道具1 の依存から Lean の点検の完了を外した。道具1 は本文のブロックも Lean も変えず、点検の台帳を増やさない。点検の残りは代表の判断待ちだけになっている。
- 2026-12-08: 道具1 を済ませた。masaori/structured-latex をリポジトリ直下の submodule `structured-latex-system/` として 16e9bc283 に固定し、
  `schema.ts`・`tsconfig.json`・`package.json` の `gen`・`tools/` の参照をそこへ向けた。このリポジトリだけの作業ツリーで
  `npm run check` と `npm run build:pdf`（620 ページ、未解決参照・組めない文字・版面からはみ出す行が 0 件）が通る。
  組めない文字 22 件は、題の平文の `⊤`・`ℝ`（欧文・和文のどちらのフォントにも無い）と、数式の中に直に書いた「。」「、」（XeLaTeX の数式は和文フォントへ切り替えない）だった。
  生成器が前者を数式の記号として、後者を `\text{}` で包んで組むようにした（本文は変えていない）。
  あわせて、行内数式のカンマの後と地の文の「/」の後で改行できるようにし、版面からはみ出していた 3 行を直した。
  masaori/math の submodule の置き場で道具を使うときは、入れ子の submodule `structured-latex-system/` も初期化する。
- 2026-12-08: 本文1 を済ませた。章「ε の固有値 −1 の側の V^{(−)} とその対角化」を、章「最大固有値の固有ベクトル」の後ろに足し、
  `𝓕^{(−)}`・`H_1^{(−)}`・`V_1^{(−)}`・`V_1` の `𝓕^{(−)}` への制限・`P^{(−)}`（冪等・像が `𝓕^{(−)}`・`P^{(+)} + P^{(−)} = I`）・
  `(V_1^{(−)})^{1/2}`・`V^{(−)}`・`WP^{(−)} = V^{(−)}P^{(−)}`・`P^{(±)}` と `V^{(±)}` の可換を、主張と証明の鎖で書いた（主張 13 件、定義 6 件）。
  `Z` のセクター分解は、`Z = tr(W^{N_row})` を述べる主張が文書順で後ろの章にあるので、`tr(W^n) = tr((V^{(+)})^nP^{(+)}) + tr((V^{(−)})^nP^{(−)})` の形で述べた。
  冪の一致は、`PP = P`・`PY = YP`・`XP = YP` だけを仮定にした複素行列の主張に分けた。
  ノート `minus_sector_not_adopted.ts` から、本文へ移した 4 件（`𝓕^{(−)}` の定義、`V_1` のセクターでの置き換えとその冪、分配関数のセクター分解）を外した。
- 2026-12-08: Lean の点検の直しが済んだ（四つの台帳が空）ので、本文の行に入った。本文7a を済ませた。冒頭の章「この論文について」の末尾に節「Schultz–Mattis–Lieb と Kaufman の方法との対応」（見出しと四つの概要）を置いた。概要は、対応を示す二つの論文と記号の読み替え、段ごとの対応（模型と分配関数・転送行列の Pauli 表示と双対結合・対称化と `Z = tr W^N`・Jordan–Wigner 表示・`V` の作用を波数ごとの 2×2 に分ける段・2×2 の対角化と `γ(θ)`・フェルミオンと数演算子・`V^{(+)}` が定数倍を除いて決まる段・選択則の (+) 側・`V^{(+)}` の最大固有値・最大固有値から閉形式へ・臨界点）、道具が違う二つの段とその筋を取る理由、入れなかった内容である。Kaufman の第2節以降は段の名前と結果で書き、解説 arXiv:2504.09661 の整理によると明記した。本文7b は、段ごとの対応の箇条へ (−) セクターの段を足し、記号の対応の零モードの項を符号つきの `e(0)` で書き直し、周期側の波数の項を足す。
- 2026-12-08: 段の本文と Lean の行を統合ブランチ `stage/kaufman-sml` に積み、四つの台帳が空に戻ってから `origin/main` へ入れることにした（runbook「段の行を積むブランチ」）。本文1 は統合ブランチに入っている。
- 2026-12-08: 本文7b を、本文3 の後に書ける (−) 側の段の対応（本文7b1）と、本文6 を待つ残り（本文7b2）に割った。最も長い依存の鎖の末尾の行を小さくするためである。
- 2026-12-08: 本文4 を済ませた。章「ε の固有値 −1 の側の選択則」を章「ε の固有値 −1 の側の V^{(−)} とその対角化」の後ろに足し、`iH_1^{(−)} = D_0 − εG`（`H1_minus_in_sigma_z_form`）、`((V_1^{(−)})^{1/2})^2 = V_1^{(−)}`（`V1_minus_square_root_property`）、`tr(εV^{(−)}) = (2e^{−K_2}cosh K_1)^{M} − (2e^{K_2}sinh K_1)^{M}`（`trace_of_epsilon_V_minus`）を、(+) の側の対応する三つの主張と同じ筋で置いた。違いは境界の項の符号だけで、`exp(κ(−εG))` の奇数次の項の符号が反転し、端の積の和の項が引かれる。ε と `V_1^{(−)}` の可換性は本文に主張として無いので、定理の証明の準備で `epsilon_commutes_with_H1_minus` から導いた。三つとも SageMath の検算を付けた（未検算 0 件のまま）。
- 2026-12-08: 本文4 のレビューの書式の指摘を直した。`trace_of_epsilon_V_minus` の証明で置いた行列 `−(εG)` の記号を、Jordan–Wigner の `Y_m` と重ならない `Ξ` に替え、右辺から左辺へ使う根拠の 3 行に向きを書き、主張の注の「`θ̃_μ` も現れない」を (−) の側に合う「`Y_m, Z_m` の Fourier 変換も波数も現れない」に直した。(+) の側の `trace_of_epsilon_V_plus` から写した書式（Step 5 の実数の鎖の 1 行目が二つの定理を一行で使う、積の組み替えを一行でまとめる、「同じ実数を M 個足す」の行に参照が無い、`T_n` の偶奇の場合分けを文で導く、右辺が ℝ に入る理由が無い）は両側に共通で、直すなら (+) の側と具体版の一対一と合わせて直す。
- 2026-12-08: 本文2 を済ませた。同じ章に、整数運動量 `θ_μ = 2πμ/M`（`μ = 1,…,M`）、`Ẑ_μ`・`Ŷ_μ`、位相の周期性 `e^{−iMθ_μ} = 1`、添字の集合 `𝓜̂ = {1,…,M}` と共役添字（`μ ↔ M − μ`、零モード `μ = M` は自分自身。`M` が偶数のときの `μ = M/2` は `θ = π`）、`H_1^{(−)}`・`H_2` と `Ẑ_μ`・`Ŷ_μ` の交換関係から `T_{(V^{(−)})}` の `(Ẑ_μ, Ŷ_μ)` への作用 `A(θ_μ)` までの鎖を、(+) の側と同じ筋で書いた。`A(θ)` の `γ_2` の関係・行列式・固有ベクトル・対角化・`γ_1 > 1`・`γ > 0`・`λ_± = e^{±γ}` は一般の実数 `θ` の主張にし、零モードを除く整数運動量で `γ_2(θ_μ) ≠ 0` を示して当てはめた。零モードは符号つきの `e(0) := 2(K_2^* − K_1)` で定め、`γ(0) = |e(0)|`、`γ_2(θ_M) ≠ 0 ⇔ e(0) ≠ 0`、`e(0) = 0` のとき `A(θ_M) = I_2` を示し、全ての `μ` で `A(θ_μ)` が `e^{±γ(θ_μ)}` に対角化されることを一つの主張にまとめた。`e(0) = −κ` は、`κ` の定義が文書順で後ろの章にあるので、参照用ノートに置いた。あわせて、`εR = Rε`・`εS = Sε` を、別の主張の証明の中を引かずに済むよう、二つの主張として切り出した。ノート `integer_momentum_route_not_adopted.ts` から、本文へ移した 31 件を外した。
- 2026-12-08: 本文2 のレビューで残した直し（数学の誤りではない。次に同じ章を触る行で直す）: `gamma_2_at_zero_mode_nonzero_iff` の主張の「非対角成分が消えるのは `K_1 = K_2^*` のときに限る」に証明が無い（(2,1) 成分には `relation_of_gamma_2_general_theta` (1) が要る。証明を付けるか参照用ノートへ移す）。
  同じ主張の (⇐)(⇒) と場合分け、`A_theta_zero_mode_identity_when_zero_mode_energy_vanishes` の `cosh 0 = 1` の行と鎖の後の説明、`gamma_at_zero_is_abs_zero_mode_energy` の「明らか」と `cosh_addition_formula` の向きの注記が、式変形の書き方から外れる。
  `gamma_2_theta_integer_momentum_nonzero` の Step 2・3 は全実数上の `sin t = 0 ⟺ t = kπ`・`cos(kπ) = (−1)^k` を前提の宣言なしに使う（(+) の側の `gamma_2_theta_tilde_nonzero` と同じ書き方）。
- 2026-12-08: 本文2 で、`V1_restriction_to_odd_eigenspace` の Step 1 が `epsilon_commutes_with_H1_minus` の証明の途中（εR = Rε・εS = Sε）を引いていたのを、主張 `epsilon_commutes_with_jordan_wigner_Y_Z_product`・`epsilon_commutes_with_open_chain_Y_Z_bond_sum` に切り出し、`epsilon_commutes_with_H1_minus` の証明もそれを引く形にした。
  Lean1 の具体版 `epsilon_commutes_with_H1_minus` は反交換の主張を直接使うので、一対一の台帳に 4 行（引く側 `epsilon_commutes_with_H1_minus`）が出る。Lean1 で具体版を本文の経路に直して消す。
