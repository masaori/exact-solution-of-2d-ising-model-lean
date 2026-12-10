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
| 本文3a | `Ẑ_μ, Ŷ_μ` の反交換関係と、`Ẑ, Ŷ` から `Z_j, Y_j` を復元する式（(+) 側の `anticommutator_of_check_Z_Y`・`recover_Z_Y_from_check_Z_Y` の整数運動量版） | 本文2 | `eigenvalue_problem_minus_sector_diagonalization.ts`、`integer_momentum_route_not_adopted.ts` | 済み |
| 本文3b | (−) 側のフェルミオン `ψ_μ, ψ_μ^†`（`μ ∈ 𝓜̂`。零モード `μ = M` は `e(0)` の符号に依らない `Ẑ_M, Ŷ_M` の一次結合で、`T_{(V^{(−)})}(ψ_M^†) = e^{e(0)}ψ_M^†`）、係数の共役添字での関係、`ψ` の反交換関係、`V^{(−)}` と `ψ` の交換関係 | 本文3a | 同上 | 済み |
| 本文3c | `V'^{(−)}`（零モードの項は符号つきの `e(0)`）、`T_{(V'^{(−)})}` の `ψ` への作用、`T_{(V^{(−)})} = T_{(V'^{(−)})}`、`V^{(−)} = cV'^{(−)}` | 本文3b | 同上 | 済み |
| 本文3d | 数演算子 `n_μ := ψ_μ^†ψ_{μ̄}`、冪等・可換・積のトレース・同時固有空間分解（各空間は 1 次元） | 本文3b | 同上 | 済み |
| 本文3e | `V'^{(−)}` の固有値とトレース、`V^{(−)}` の正定値性、`c = (2 sinh 2K_2)^{M/2}`、全空間の `2^M` 個の `V^{(−)}` の固有値 | 本文3c・本文3d | 同上 | 済み |
| 本文4 | `tr(εV^{(−)}) = (2e^{−K_2}cosh K_1)^M − (2e^{K_2}sinh K_1)^M` を開鎖のスピン和で示す | 本文1 | `eigenvalue_problem_minus_sector_selection_rule.ts`（新） | 済み |
| 本文5 | 同時固有空間の `ε` の固有値、`𝓕^{(−)}` に入る固有ベクトル（臨界点を含む）、`c_−(M)` の値。ノートの誤った注意を消す | 本文3e・本文4 | 本文4 と同じ章、`minus_sector_not_adopted.ts` | 未着手 |
| 本文6 | `W` の全固有値の主張と、系として有限の `Z` の 4 項の式（Kaufman）。`c_between_Lambda_half_and_twice_Lambda_half` の注記を直す | 本文5 | `eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`（新）、`thermodynamic_limit_column_limit_and_closed_form.ts` | 未着手 |
| 本文7a | 冒頭の節「Schultz–Mattis–Lieb と Kaufman の方法との対応」のうち、記号の対応と、runbook の 19 段の表の段 1〜4・7・8・10・11・13（(+) 側）・14・18・19、道具が違う 2 段の理由、入れなかった内容 | 道具1 | `chapter_organization.ts` | 済み |
| 本文7b1a | 同じ節の段ごとの対応の箇条へ、段 5（`ε` の保存と二つのセクター）・6（Fourier 変換）・9（零モードを符号つきで持つ）を足し、記号の対応の零モードの項を符号つきの `e(0)` で書き直し、周期側の波数の項を足す | 本文2・本文7a | `chapter_organization.ts` | 済み |
| 本文7b1 | 同じ節の段ごとの対応の箇条へ、段 12（`V^{(±)}` の全固有値）を足す | 本文3e・本文7b1a | `chapter_organization.ts` | 済み |
| 本文7b2 | 同じ節の段 13（(−) 側）・15〜17、「部と章の並び」と論文のゴールへの三つの章の追加、ゴールの段落に閉形式の導出の筋が SML・Kaufman に沿うことの一文 | 本文6・本文7b1 | `chapter_organization.ts` | 未着手 |
| 本文8 | README 6 節、使い終えたノートの片付け、`docs/research/` の対応表の書き換え | 本文7b2 | `README.md`、`structured-latex/notes/`、`docs/research/` | 未着手 |
| 奇固有空間と射影の基礎 | 本文1 の奇固有空間・生成子・射影の定義と性質・射影の和・射影の像で一致する冪の具体版（11ブロック） | 本文1 | `MinusSectorDiagonalization/`、`RoutesNotAdopted/MinusSector/` | 済み |
| 奇空間での転送行列の制限 | 本文1 の `V_1` が奇固有空間上で `V_1^{(-)}` と一致する具体版（1ブロック） | 奇固有空間と射影の基礎 | `MinusSectorDiagonalization/`、`RoutesNotAdopted/MinusSector/` | 済み |
| 半指数と負セクターの転送行列 | 本文1 の `(V_1^{(-)})^{1/2}`・`V^{(-)}`・可換性・`WP^{(-)}=V^{(-)}P^{(-)}` の具体版（6ブロック） | 奇空間での転送行列の制限 | `MinusSectorDiagonalization/` | 済み |
| 転送行列の冪のトレース分解 | 本文1 の `tr(W^n)` のセクター分解の具体版（1ブロック） | 半指数と負セクターの転送行列 | `MinusSectorDiagonalization/` | 済み |
| 整数運動量の Fourier 定義と添字 | 本文2 の整数運動量・Fourier 行列の定義、位相の周期性、添字集合の具体版 | 本文2・転送行列の冪のトレース分解 | `MinusSectorDiagonalization/` | 済み |
| 一般角度の固有値関係 | 本文2 の一般の角度での γ₂ の関係式と非零性の具体版 | 本文2・転送行列の冪のトレース分解 | `MinusSectorDiagonalization/` | 済み |
| 零モードの符号と固有値 | 本文2 の e(0) の符号つきの値と γ(0)=|e(0)| の具体版 | 本文2・転送行列の冪のトレース分解 | `MinusSectorDiagonalization/` | 済み |
| 整数運動量の転送作用と対角化 | 本文2 の転送作用・交換子・A(θ_μ) の対角化の残る具体版 | 本文2・整数運動量の Fourier 定義と添字・一般角度の固有値関係 | `MinusSectorDiagonalization/`、`RoutesNotAdopted/IntegerMomentum/` | 済み |
| (−) 側の Ẑ・Ŷ の反交換と復元の具体版 | 本文3a の具体版（`anticommutator_of_hat_Z_Y`・`recover_Z_Y_from_hat_Z_Y`） | 本文3a・整数運動量の Fourier 定義と添字 | `MinusSectorDiagonalization/` の新しいファイル、`RoutesNotAdopted/IntegerMomentum/` | 済み |
| (−) 側の ε̂ と共役添字での γ の値の具体版 | 本文3b の `def_hat_epsilon`・`periodicity_of_hat_fermi` と、後者が零モードで引く本文2 の `gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy` の具体版（行「(−) 側のフェルミオンと数演算子の具体版」から、零モードの対角化を待たない部分を分けた） | 本文3b・零モードの符号と固有値 | `MinusSectorDiagonalization/` の新しいファイル | 済み |
| (−) 側のフェルミオンと数演算子の具体版 | 本文3b のうち `V^{(−)}` との交換関係を除く部分（`def_hat_P`・`def_hat_fermi`・`anticommutator_of_hat_psi`）と本文3d の具体版（`def_hat_number_operator`・`hat_number_operator_idempotent`・`hat_number_operators_commute`・`trace_of_hat_number_operator_product`・`hat_joint_eigenspace_decomposition`） | 本文3d・(−) 側の Ẑ・Ŷ の反交換と復元の具体版・整数運動量の転送作用と対角化 | `MinusSectorDiagonalization/` の新しいファイル、`RoutesNotAdopted/IntegerMomentum/` | 未着手 |
| 負セクターの全固有値 | 本文3b の `V^{(−)}` と `ψ` の交換関係（`commutation_V_minus_hat_psi`）、本文3c・本文3e の具体版 | 本文3e・整数運動量の転送作用と対角化・(−) 側のフェルミオンと数演算子の具体版 | `MinusSectorDiagonalization/`、`RoutesNotAdopted/IntegerMomentum/` | 未着手 |
| 生成子の σ^z の積による表示 | 本文4 の `iH_1^{(−)} = D_0 − εG`（`H1_minus_in_sigma_z_form`）の具体版（1ブロック） | 本文4・奇固有空間と射影の基礎 | `MinusSectorSelectionRule/` | 済み |
| Lean3 | 本文4 の残りの具体版（`V1_minus_square_root_property`・`trace_of_epsilon_V_minus`） | 本文4・転送行列の冪のトレース分解 | `MinusSectorSelectionRule/` | 済み |
| Lean4 | 本文5 の具体版 | 本文5・負セクターの全固有値・Lean3 | `MinusSectorSelectionRule/` | 未着手 |
| Lean5 | 本文6 の具体版（`Z` の 4 項の式を含む）、`Ising2D.transfer_matrix_full_spectrum_end_to_end`、`lean/scripts/check-full-spectrum.sh`、繋がりの検査の最終定理への追加 | 本文6・Lean4 | `FullSpectrumOfTransferMatrix/`、`lean/scripts/` | 未着手 |
| Lean6 | `RoutesNotAdopted/MinusSector/`・`IntegerMomentum/` の残りの片付けと、点検の検査の台帳を空に保つこと | Lean5 | `RoutesNotAdopted/` | 未着手 |

- 2026-12-10: 整数運動量の行列の対角化を本文の等号の鎖に沿って具体化した。入れ子交換子から係数変換・テイラー係数の抽出・転送作用までを具体化し、一対一の未対応を7行減らした。零モードの対角化は残る。

- 2026-12-10: 零モードの行列を符号つきのエネルギーで対角化し、行列の両側逆元と各成分の等号を本文に沿って具体化した。一対一の未対応を1行減らし、整数運動量の転送作用と対角化の行を済ませた。

## 依存の図

```
道具1 → 本文1 → 本文2 → 本文3a → 本文3b → 本文3c・本文3d → 本文3e → 本文5 → 本文6 → 本文7b2 → 本文8   （最も長い鎖）
本文1 → 本文4 → 本文5
道具1 → 本文7a → 本文7b1a（本文2 も待つ）→ 本文7b1（本文3e も待つ）→ 本文7b2
本文1 → 奇固有空間と射影の基礎 → 奇空間での転送行列の制限 → 半指数と負セクターの転送行列 → 転送行列の冪のトレース分解 → 整数運動量の Fourier 定義と添字 → 整数運動量の転送作用と対角化 → (−) 側のフェルミオンと数演算子の具体版 → 負セクターの全固有値 ─┐
本文3a + 整数運動量の Fourier 定義と添字 → (−) 側の Ẑ・Ŷ の反交換と復元の具体版 → (−) 側のフェルミオンと数演算子の具体版
本文4 + 転送行列の冪のトレース分解 → Lean3 ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┴─ Lean4 → Lean5 → Lean6
```

## 記録

- 2026-12-10: 一般角度の固有値を固有ベクトルの主張と結び、半指数と負セクターの転送行列の可逆性を具体化した。一対一の未対応は8行減った。転送作用・交換子・係数抽出・対角化は残る。

- 2026-12-08: 行「負セクターの全固有値」から、本文3e と `V^{(−)}` の転送作用を待たない本文3a の具体版と、本文3b の定義・反交換と本文3d の具体版を、二つの行に分けた。本文3a〜3d は済んでいて、これらの具体版は本文3e を待たずに始められるためである。分けた後の「負セクターの全固有値」は、`V^{(−)}` と `ψ` の交換関係と本文3c・本文3e の具体版である。
- 2026-12-08: Lean3 を済ませた。`((V_1^{(−)})^{1/2})^2 = V_1^{(−)}` と `tr(εV^{(−)})` の具体版を `MinusSectorSelectionRule/` に置いた。本文の (−) の証明が (+) の側と同じ鎖を書く準備・Step（`c + c = iκ`、(P2) の一つ目の鎖、(P4)、成分とトレースの鎖）は (+) の側の補題を使い、(+) のブロックの欄 `lean` からそれらを外して両側の証明の中の補題にした（(+) の主の宣言から依存でたどれるものだけ）。主張の型の中の `by omega` は、Lean が作る補助の証明を (+) の主張の名前で共有して一対一の検査が (+) の主張の使用と数えるので、名前つきの補題 `ne_zero_of_two_le_col` に替えた。本文の証明の (P2)・(P3) に残っていた記号 `Y` を `Ξ` に直した。一対一の台帳は 2 行減った（第 1・3 式は本文の 16 行と 1 段ずつ対応させ、準備 1 を補題に立てた）。
- 2026-12-08: 本文2 の整数運動量の特殊値・共役添字・交換関係、一般角度の行列式・固有ベクトル・対角化、零モードの同値・単位行列、整数運動量の γ₂ 非零性の計10ブロックに具体版を置いた。一対一の台帳は10行減った。証明の根拠ではない零モードの補足二文は同章の参照用ノートへ移した。
- 2026-12-08: 本文7b1 を二つに割り、本文3 を待たない本文7b1a を済ませた。節「Schultz–Mattis–Lieb と Kaufman の方法との対応」の段ごとの対応に、`ε` の保存と二つのセクター（SML (3.11)〜(3.13)、Kaufman の `U`・`P_±`・`V^±`）、Fourier 変換（SML (3.16)(3.17)、Kaufman の `z^n = ∓1`）、零モードを符号つきで持つ段（SML (3.36) の `ε_0`、Kaufman の `γ_0`）の箇条を、(+) と (−) の両側の主張への参照で足した。記号の対応の零モードの項を `e(0) = 2(K_2^* − K_1)`（`def_zero_mode_energy`）で書き直し（Kaufman の `γ_0` は `−e(0) = κ`）、周期側の波数（整数運動量 `θ_μ`）の項を足し、射影の項に `P^{(−)}` の定義を足した。残りの本文7b1 は段 12 だけである。
- 2026-12-08: 本文2 の整数運動量の Fourier 定義・位相・添字、一般角度の γ₂ の関係式、零モードの符号つきの値の計10ブロックに具体版を置いた。一対一の台帳は10行減った。
- 2026-12-08: 本文2・本文3 の具体版の行を、Fourier 定義と添字、一般角度の固有値関係、零モード、転送作用と対角化、全固有値の五つに分けた。本文2 のうち依存しない三つを並行に進めるためである。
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
- 2026-12-08: 本文3 を、`Ẑ, Ŷ` の反交換と復元（本文3a）、フェルミオン（本文3b）、`V'^{(−)}` と `V^{(−)} = cV'^{(−)}`（本文3c）、数演算子の代数（本文3d）、`V'^{(−)}` の固有値から `V^{(−)}` の全固有値まで（本文3e）に割った。
- 2026-12-08: 本文3a・本文3b・本文3c を済ませた。同じ章に、`[Ẑ_μ, Ẑ_ν]_+ = [Ŷ_μ, Ŷ_ν]_+ = 2Mδ_{ν,μ̄}I`・`[Ẑ_μ, Ŷ_ν]_+ = 0`（`anticommutator_of_hat_Z_Y`）、`Z_j, Y_j` の復元（`recover_Z_Y_from_hat_Z_Y`。(+) の側の反周期の和の代わりに `exp_sum` を引く）、`γ_2(±θ_M) = i sinh e(0)`、零モードの `A(θ_M)` の符号つきの対角化（`P_0 = [[i, −i], [1, 1]]/(2√M)`、`D_0 = diag(e^{e(0)}, e^{−e(0)})`）、フェルミオン `ψ̂_μ`（`μ ∈ 𝓜̂°` は `P_A(θ_μ)`、零モードは `P_0` で、e(0) の符号にも e(0) = 0 かどうかにも依らない）、係数の共役添字での値、`ψ̂` の反交換関係（自己共役の添字 μ = M・M/2 を場合に分けた）、`T_{(V^{(−)})}(ψ̂^†_μ) = e^{ε̂_μ}ψ̂^†_μ`（`ε̂_μ` は `μ ∈ 𝓜̂°` で `γ(θ_μ)`、零モードで `e(0)`）、`X̂ = Σ_{μ∈𝓜̂} ε̂_μ(ψ̂^†_μψ̂_{μ̄} − ½I)`・`V̂' = exp(X̂)`、`T_{(V̂')}` の作用、`T_{(V^{(−)})} = T_{(V̂')}`、`V^{(−)} = cV̂'`（`c ∈ ℂ^×`。値は本文3e）を、(+) の側と同じ筋で置いた。全てに検算を付けた（未検算 0 件のまま）。零モードの係数を `|e(0)|` にすると `e(0) < 0` で `V^{(−)} = cV̂'` が成り立たないことも検算で確かめた。ノート `integer_momentum_route_not_adopted.ts` から本文へ移した 11 件を外した。
- 2026-12-08: 本文3a・本文3b のレビューで残した書式の直し（数学の誤りではない。次に同じ章を触る行で直す）: `gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy` (2) の鎖の 2 行目が `negative_i_times_complex_is_negation_of_i_times` を 2 回使う。`periodicity_of_hat_fermi` の `μ ∈ 𝓜̂°` の鎖の 1 行目が `ν := μ̄` の置き換えと角度の鎖を一行で使い、置き方を鎖の後の段落で補う。`def_hat_fermi` が `P̂_μ` の定義と `ψ̂` の定義の二つを持つ（`P̂_μ` を独立の定義ブロックにする）。`periodicity_of_hat_fermi` などの主張にある (+) の側との比較の文はノートへ移す。
- 2026-12-08: 本文3c のレビューで残した直し（数学の誤りではない。次に同じ章を触る行で直す）: `ε̂_μ` を `commutation_V_minus_hat_psi` と `def_hat_Vprime` の二か所で置いている（独立の定義ブロックにして両方から引く）。`def_hat_Vprime` の `X̂` の分解式の根拠が散文だけ。`action_of_T_hat_Vprime_on_hat_psi` の冒頭の `μ̄̄ = μ` を散文で導く（`def_hat_index_set` に対合を足す）。`V_minus_eq_c_hat_Vprime` に (+) の側と同じ `standing: "mainTheorem"` が無い。`T_V_minus_eq_T_hat_Vprime` の検算の overview に仮置きの記述が残る。両側共通: `V_minus_eq_c_hat_Vprime`（と (+) の側）の Step 2 が `conjugation_is_ring_homomorphism` の主張に無い `(AB)^{-1} = B^{-1}A^{-1}` を引き、Step 1・2・4 に参照の無い行と一行に複数の操作の行がある。
- 2026-12-08: 本文3d を済ませた。同じ章に、`n̂_μ := ψ̂^†_μψ̂_{μ̄}`（`def_hat_number_operator`。(1) で `μ ↦ μ̄` が対合）、`n̂_μ^2 = n̂_μ`、`μ ≠ ν` での可換、相異なる添字の `R^{(e)}` の積のトレース `2^{M−k}`、`Q̂_ε` による 2^M 個の 1 次元の同時固有空間分解を、(+) の側と同じ筋で置いた。(+) の側の鎖は共役添字が別の添字であることを使わないので、自己共役の添字（零モード、M 偶数の μ = M/2）も場合に分けずに通る（`anticommutator_of_hat_psi` の `[ψ̂^†_μ, ψ̂_μ]_+ = I` を引く）。可換性の `δ_{ν̄,μ̄} = 0` は対合の単射性で示した。`X̂`・`V̂'` を `n̂` で書き直す式は本文3e で置く。全てに検算を付けた。ノートから本文へ移した 5 件を外した。
- 2026-12-08: 本文2・本文3a・本文3b・本文3c のレビューで残した書式の直しのうち、(−) の側だけのものを全て直した（主張の式と証明の筋は変えていない）。`ε̂_μ` を定義 `def_hat_epsilon`、`P̂_μ` を定義 `def_hat_P` に独立させて引く形にし、`def_hat_index_set` に共役添字の対合を、`def_hat_Vprime` に `X̂` の分解を主張の項 (3) として足し、`V_minus_eq_c_hat_Vprime` を主要な定理にした。`gamma_2_at_zero_mode_nonzero_iff` の証明の無かった「非対角成分が消えるのは K_1 = K_2^* のときに限る」と、`periodicity_of_hat_fermi` の (+) の側との比較の文は、参照用ノート `eigenvalue_problem_minus_sector_diagonalization_remarks.ts` へ移した（前者には証明を付けた）。残るのは両側共通の書式（`V_minus_eq_c_hat_Vprime` と (+) の側の Step 1・2・4、全実数上の cos・sin の性質を前提に置く書き方、行列の空間の書き方の揺れ）である。
- 2026-12-08: 本文3e を済ませ、本文3 の五つの行が全て済んだ。同じ章に、`X̂ = Σ_μ ε̂_μ(n̂_μ − ½I)`、`V̂'Q̂_ε = e^{ĝ(ε)}Q̂_ε`（`ĝ(ε) = Σ_μ ε̂_μ(ε_μ − ½)`）とその逆、`tr V̂' = tr(V̂')^{-1} = Π_μ 2cosh(ε̂_μ/2)`、`iK_1H_1^{(−)}` の実対称性（`iH_minus_is_real_symmetric`）と `U` による符号反転（`sign_flip_conjugation_minus`）、`V^{(−)}` の正定値性・逆行列・トレースの正値性、`c = (2 sinh 2K_2)^{M/2}`（`constant_c_value_odd_sector`）、`V^{(−)}Q̂_ε = Λ̂_εQ̂_ε`（`Λ̂_ε = (2 sinh 2K_2)^{M/2} exp(Σ_μ ε̂_μ(ε_μ − ½))`、`eigenvalues_of_V_minus`）を置いた。(+) の側で証明の途中にしかない実対称性と符号反転は、(−) の側の主張として立てた（境界項 `+Y_MZ_1` に合わせて差を和に替えた）。c の証明は ε̂_μ ∈ ℝ と cosh の偶性しか使わないので、臨界点 e(0) = 0 でも同じ筋で通る。(+) の側の `eigenvalues_of_V_plus` (2)（最大・最小）は零モードの係数 e(0) が負にもなるので置かず、本文5 で扱う。e(0) の符号は固有値の多重集合を変えず（ε_M を 1 − ε_M に替えると入れ替わる）、どの `Q̂_ε` にどの値が付くかを変えることを検算で確かめた。ノートから本文へ移した 6 件を外した。
- 2026-12-08: 本文3e のレビューで残した直し（数学の誤りは無い。次に同じ章を触る行で直す）: `eigenvalues_of_V_minus` は `V^{(−)}Q̂_ε = Λ̂_εQ̂_ε` と「固有値はどれもある `Λ̂_ε`」しか述べず、各 `Λ̂_ε` が固有値であること（`hat_joint_eigenspace_decomposition` (4) で `im Q̂_ε` は 1 次元）と重複を込めてちょうど 2^M 個であることが無い（(+) の側の `eigenvalues_of_V_plus` も同じ。ゴールラインの 1・4 に要るので、本文5 か本文6 で足す）。`hat_X_in_number_operators`・`eigenvalues_of_hat_Vprime`・`eigenvalues_of_V_minus` が `ε̂_μ` を `def_hat_Vprime` から引き、`trace_of_hat_Vprime` はどこからも引かない（`def_hat_epsilon` を引く）。`iH_minus_is_real_symmetric` の主張の (+) の側との比較の文はノートへ移す。`V_minus_is_positive_definite` の証明で置く `c` が `constant_c_value_odd_sector` の `c` とぶつかり、Step 1 の末尾に「statement の表示」の語が残る。検算 `constant_c_value_odd_sector/check_c.sage` にコードの無い対照のコメントがあり、`V_minus_is_positive_definite/check_positive_definite.sage` に死んだ式がある。両側共通: `sign_flip_conjugation_minus` の Step 0〜2 は (+) の側と同じ中身（`UY_mU^{-1} = Y_m`・`UZ_mU^{-1} = −Z_m` を共通の主張に立てられる）、`trace_V_minus_is_positive` が `M_col ≥ 1` を引く。
- 2026-12-10: 行「(−) 側の Ẑ・Ŷ の反交換と復元の具体版」を済ませた。`anticommutator_of_hat_Z_Y` の具体版を `MinusSectorDiagonalization/ClaimAnticommutatorOfHatZY.lean`（主の宣言 `acomm_integerHatZ_integerHatZ_of_mem`。準備 1 の対角への縮約と準備 2 の複素数の鎖は (+) の側の補題を使い、実数の鎖は κ = −(μ+ν) で置き直した）に、`recover_Z_Y_from_hat_Z_Y` の具体版を `ClaimRecoverZYFromHatZY.lean`（主の宣言 `Z_eq_inverse_dft_integer`。生成は `Z_Y_generate_algebra` を引く）に置いた。一対一の台帳は 2 行減り、繋がりの台帳に新しい章の 18 行を足した。レビューで残した直し（数学の誤りではない。次に同じファイルを触る行で直す）: 反交換の第 1・3 式の 4〜9 行目と最後の 2 行を (+) の側と同じく 1 段にまとめている。本文の準備 2 の実数の鎖の「ι は和と零を保つので加法の逆元を保ち」の行が `inclusion_zz_to_rr_preserves_sum` を引いていない（(+) の側は引く）。復元の証明の零・単位元の演算律の行が、具体版の在る `complex_times_zero_is_zero`・`zero_smul_tensorPow`・`one_smul_tensorPow`・`complex_numbers_form_a_field_mul_one` の代わりに mathlib の同じ内容の補題を使う。
- 2026-12-10: 本文7b1 を済ませた。冒頭の節「Schultz–Mattis–Lieb と Kaufman の方法との対応」の段ごとの対応に、段「`V^{(±)}` の全固有値」（SML (3.38)、Kaufman の `V^±` の固有値、(+) の側 `check_joint_eigenspace_decomposition`・`eigenvalues_of_check_Vprime`・`eigenvalues_of_V_plus`、(−) の側 `hat_joint_eigenspace_decomposition`・`hat_X_in_number_operators`・`eigenvalues_of_hat_Vprime`・`eigenvalues_of_V_minus`）を足した。SML の `−ε_q(ξ_q^†ξ_q − ½)` が `γ(θ̃_μ)(ň_μ − ½I)` に当たることと、(−) の零モードの係数が符号つきの `e(0)` であることを書いた。同じ節の段「フェルミオンと数演算子」と段「`V^{(±)}` が定数倍を除いて決まる」にも、本文3b〜3c で置いた (−) の側の主張（`def_hat_fermi`・`def_hat_number_operator`、`recover_Z_Y_from_hat_Z_Y`・`V_minus_eq_c_hat_Vprime`・`constant_c_value_odd_sector`）を足した（どの行の中身にも無かったが、本文7b2 の段 13・15〜17 の前に揃える）。
- 2026-12-10: 行「(−) 側のフェルミオンと数演算子の具体版」から、零モードの対角化（`diagonalization_of_A_theta_zero_mode_signed`。行「整数運動量の転送作用と対角化」）を待たない三つのブロックを行「(−) 側の ε̂ と共役添字での γ の値の具体版」に分けて済ませた。`DefinitionHatEpsilon.lean`（主の宣言 `hatEpsilon`）、`ClaimPeriodicityOfHatFermi.lean`（`periodicity_of_hat_fermi`）、`ClaimGamma2AtZeroModeIsISinhZeroModeEnergy.lean`（`gamma2_integer_zero_mode_eq_I_sinh`・`gamma2_neg_integer_zero_mode_eq_I_sinh`）を置き、一対一の台帳は 3 行減った。`gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy` の主張の「右辺は e(0) の符号を保つ（`gamma_2_at_zero_mode_nonzero_iff` が述べる…）」と証明の「`-i(·)_ℂ` の読みは `exp_of_negative_i_two_pi_integer_is_one` と同じ」は、証明の根拠でない注なので、lean-end-to-end-runbook「本文の注を参照用ノートへ移してよいとき」に従い `eigenvalue_problem_minus_sector_diagonalization_remarks.ts` へ移した（式と証明の筋は変えていない）。(+) 側の `periodicity_of_check_fermi` の欄 `lean` に、(1) の 2π 周期性の具体版 `gamma2_add_two_pi_mul_int`・`gamma1R_add_two_pi_mul_int` を足した。レビューで残した軽微な直し（数学の誤りではない）: 共役添字の対合 `M − (M − μ) = μ` を `def_hat_index_set` の具体版でなく ℤ の演算で出している、`μ ≠ M` を `nonzero_index_ne_zero_mode` と別にもう一度示している、`cos θ_M = 1` で本文の「`2π = 2π·1_ℝ` と書き直して `n = 1` で使う」段を飛ばしている。
