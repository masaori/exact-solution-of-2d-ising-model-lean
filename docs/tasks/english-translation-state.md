# 本文の英訳 状態台帳

Runbook: [english-translation-runbook.md](english-translation-runbook.md)。
**英訳C・英訳D・英訳E は、Kaufman・SML の段（minus-sector-full-spectrum-runbook のゴールライン）の完了を待たずに訳し始めるが、`origin/main` へ入れるのはその段が済んでから（runbook「始める時点」の手順）。英PDF はその段が済むまで手を付けない。** 英道具2 と英用語は日本語の本文を変えず、英訳A・英訳B・英訳F のファイルはその段が変えないので、その段を待たずに進める（runbook「始める時点」）。

## 次の一歩

依存が全て済んだ一番上の行から進める。済んだ行は「状態」を「済み」にし、記録に一行書く。
訳の行の字数は、計画した時点の `content/` のかな・漢字の数である（Kaufman・SML の段が足す 3 章は含まない）。

| 行 | 中身 | 依存 | 主に触るファイル | 状態 |
| --- | --- | --- | --- | --- |
| 英道具1 | Kaufman・SML の段の状態台帳の先頭の行「道具1」へ移した（本文の行の `npm run check` に要るため） | — | — | 移した |
| 英用語 | 用語集（ゴールラインの 2）。Kaufman・SML の段が足す 3 章の語は、統合ブランチ `stage/kaufman-sml` のその時点の本文から拾い、段が済んだ後に新しい語があれば英訳E の回で足す | なし | `structured-latex/content-en/glossary.md`（新） | 済み |
| 英道具2 | 対応の検査 `tools/verify-translation.ts` と `npm run check` への追加、`build-latex.ts` の英語版の指定（ゴールラインの 4・5 の道具）。`content-en/` に英語版がまだ無いファイルは対応の検査の対象にせず、全ファイルが揃ったか（ゴールラインの 3）は別に数えて出す。英語版が一つも無いうちも `npm run check` が通るようにする | なし | `structured-latex/tools/`、`structured-latex/package.json` | 済み |
| 英訳A | `000_calculation_formulae_*` の 5 ファイル（約 7.0 万字） | 英用語・英道具2 | `content-en/000_calculation_formulae_*.ts`（新） | 済み |
| 英訳B | `002`〜`020` の番号の付いた 10 ファイル（約 9.1 万字） | 英用語・英道具2 | `content-en/0[0-2][0-9]_*.ts` のうち `000_` 以外（新） | 済み |
| 英訳C | `chapter_organization.ts`、`eigenvalue_problem_diagonalization_and_exponential_form.ts`（`eigenvalue_problem_reduction_to_A_theta.ts` は英訳F へ分けた） | 英用語・英道具2（訳すのは今から。`origin/main` へ入れるのは Kaufman・SML の段の完了の後） | 同名の `content-en/` のファイル（新） | 訳と読み合わせは済み（作業用のブランチ。元にした本文は統合ブランチの 784f4571 と origin/main の a4a1232e を合わせたもの）。段が `origin/main` に入ったら差の出たブロックを訳し直して入れる |
| 英訳D | `eigenvalue_problem_eigenvector_of_max_eigenvalue.ts`、`partition_function_projection_and_jordan_wigner.ts`（`eigenvalue_problem_eigenvalues_of_V_plus.ts`・`partition_function_transfer_matrix_representation.ts` は英訳F へ分けた） | 英用語・英道具2（訳すのは今から。`origin/main` へ入れるのは Kaufman・SML の段の完了の後） | 同名の `content-en/` のファイル（新） | 未着手 |
| 英訳E | `thermodynamic_limit_*` の 2 ファイルと、Kaufman・SML の段が足す 3 章（`critical_point_and_log_divergence.ts` は英訳F へ分けた） | 英用語・英道具2（訳すのは今から。`origin/main` へ入れるのは Kaufman・SML の段の完了の後） | 同名の `content-en/` のファイル（新） | 未着手 |
| 英訳F | `eigenvalue_problem_reduction_to_A_theta.ts`、`eigenvalue_problem_eigenvalues_of_V_plus.ts`、`partition_function_transfer_matrix_representation.ts`、`critical_point_and_log_divergence.ts`（かな・漢字 約 6.9 万字。英訳C・D・E から分けた） | 英用語・英道具2 | 同名の `content-en/` のファイル（新） | 済み（Lean の点検の直しが日本語版の欄 `lean` を変えたら、英語版の欄を同じに直す） |
| 英PDF | 英語版の PDF を組み、通しで読んで直す。`publication/README.md` に英語版の PDF を足す（ゴールラインの 5・7） | 英訳A〜F | `content-en/`、`publication/` | 未着手 |

## 依存の図

```
英道具2 ─┬────────────────────────────── 英訳A・英訳B・英訳F（並行）─┐
英用語 ──┤                                                    ├─ 英PDF
         └─ 英訳C〜E を訳す（並行）─┐                                  │
           Kaufman・SML の段の完了 ─┴─ 差の出たブロックを訳し直して main へ ─┘
```

## 記録

- 2026-12-05: 代表の指示（「全文を英語に翻訳する必要もあったので、英語版の記述を、その後に計画しておいて」「リーンとカウフマンの件が終わってからで良い」）で段を計画した。
- 2026-12-05: 代表の指示で、論文の道具をこのリポジトリへ写すのをやめ、masaori/structured-latex として単体のリポジトリへ切り出すことにした。英道具1 はその版を読む形に変える行にした。
- 2026-12-05: 11/20 の版の本文では、`npm run build:pdf` が組めない文字 22 件で落ちる（主張の見出しの `⊤` 10 件・`ℝ` 7 件と、`。` 4 件・`、` 1 件。`tools/build-latex.ts` の検査「PDF に組めない文字がある」）。masaori/math の部品を一時的に写して確かめた。英道具1 で `build:pdf` を通すときに直す。
- 2026-12-05: Kaufman・SML の段の本文の行が `npm run check` を要し、英道具1 を待つと二つの段が互いに待ち合うので、英道具1 を Kaufman・SML の段の状態台帳の先頭の行「道具1」へ移した。英道具2 は Kaufman・SML の段の完了（道具1 を含む）を待つ。
- 2026-12-11: 英道具2 を済ませた。対応の検査 `tools/verify-translation.ts`（規則は `tools/translation-correspondence.ts`）を `npm run check` に入れた。システムの翻訳検証（ブロックの id・種類・ラベル・並び・見出しの深さ・主張の身分・`lean` の欄の一致）に英語版のあるファイルだけを渡し、数式の `\text` の中身の訳と段落の中の語順の違いだけを、段落・箇条・別行立て数式の並びと、段落ごとの数式・参照・TODO の重複込みの集まりと地の文の有無が一致するときに限って認める。数式は `\text` 系の中身を伏せ、和文の約物を欧文の約物に置き換えて比べる（本文の数式 16,832 件のうち 2,028 件が `\text` に日本語を持ち、`\text` の外の和文は句読点 5 件だけだった）。英語版の地の文と数式にかな・漢字・和文の約物があれば落とす。英語版の無いファイルは対象外にして数え、英語版が無いうちも通る。`build-latex.ts --lang en`（`npm run build:pdf:en`）で、和文のフォントを読まず定理型の名前を英語にした `build/document-en.pdf` を組む。日本語版が和文フォントで組む記号（★ ′ ″ ⇐ ⇒ ε π ≤ ≥）は数式の記号として組む。日本語版の `build/document.tex` は変更前と一字一句同じ。試験 `tools/translation-test.ts` は、日本語版から機械的に作った擬似の英語版で、通るもの 4 件・落ちるもの 22 件・規則の単体 13 件・ファイルから読む経路 4 件を確かめる。擬似の英語版の全ファイルから英語版の PDF が 612 ページ、未解決の参照・組めない文字・はみ出した行がいずれも 0 件で組めた。
- 2026-12-11: 英道具2 と英用語の依存から Kaufman・SML の段の完了を外した。二つの行は日本語の本文を変えず、段の途中で本文が変わっても作り直しが要らない。段を待たせる理由（訳し直し）は訳の行にしか当たらない。
- 2026-12-11: 英用語を済ませた。`structured-latex/content-en/glossary.md` に、ブロックの種類と証明の書き方の語・代数の法則・数と関数・行列と線型代数・模型と分配関数・固有値問題の語と、本文の定義のブロック 164 件（統合ブランチの (−) セクターの対角化の章の 18 件を含む）と見出しの題の英語を一つずつ決めた。語は本文の地の文に現れる回数で選んだ。出典の欄の SML・Kaufman は、docs/research が英語のまま記録している論文と節の題に現れる語だけで、ほかの分野の語は原著の本文で確かめていない。選択則の章と全固有値の章の定義は、段が済んだ後に英訳E の行で足す。訳した者と別のエージェントが本文と照らして読み、四則・定数倍の英語の誤り、鎖・帰納法の仮定など頻出語 15 件と見出し 8 件の漏れを直した。
- 2026-12-11: 英訳A・英訳B の依存から Kaufman・SML の段の完了を外した。二つの行の 15 ファイルは、統合ブランチで日本語の本文が一行も変わっておらず（`git diff --stat origin/main origin/stage/kaufman-sml -- structured-latex/content` に出ない）、段の残りの行も触らないので、段を待たせる理由（訳し直し）が当たらない。英訳C〜E はその段が変えたファイルか、残りの行が変えうるファイルを持つので、その段を待つ。
- 2026-12-11: 英訳A を済ませた。`content-en/` に `000_calculation_formulae_*` の 5 ファイル（184 ブロック）の英語版を置いた。訳したのは地の文・題・数式の `\text` の中身だけで、`conversion`（Typst 原本からの移行の記録）は日本語版のまま残した（対応の検査が `conversion` を日本語版と完全一致で比べる。出版物には載らない）。`origin` のパスも変えていない。ファイルごとに、訳した者と別のエージェントが日本語版と並べて読み、意味の違いは 0 件で、訳抜け 2 件、用語集との食い違い 13 件、英語の誤りと不自然な英語 41 件を直した。題が数式で始まる 7 件（包含写像の二つ、$-1$ 倍、実部と虚部、$\mathbb{C}$ の $\sqrt{\cdot}$、$2\times2$ 行列の行列式と余因子行列）は、対応の検査が数式の並びを比べるので数式を先に置く英語にし、用語集をその形に直して決まりを一文足した。対応の検査は 5 ファイル・184 ブロックで食い違い 0 件。
- 2026-12-11: 英訳B のうち `004_transfer_matrix`・`005_exp_conjugation_proof`・`006_Z_Y_anticommutation`・`008_TV1_hatZ_hatY_part1`・`012_free_energy` の 5 ファイル（44 ブロック）の英語版を置いた。`conversion` と `origin` は英訳A と同じく日本語版のまま残した。ファイルごとに、訳した者と別のエージェントが日本語版と並べて読み、意味の違いと訳抜けは 0 件で、文法の崩れ・曖昧な英語・用語集との食い違い 31 件を直した。数式で始まる題は用語集の決まりどおり数式を先に置き、用語集の定義の題 2 件（$\sigma^y$ の実の因子、$\mathrm{Mat}(2^M,\mathbb{C})$ の可逆元）と見出し 2 件（$\exp(X)Y\exp(-X)$ の証明、$\sinh,\cosh$ のテイラー展開の章）をその形に直した。対応の検査は英語版のある 10 ファイル・228 ブロックで食い違い 0 件。
- 2026-12-11: 英訳B のうち `003_exp_linear_map`・`009_eigenvalues_of_V`・`011_max_eigenvalue`・`020_critical_point` の 4 ファイル（124 ブロック）の英語版を置いた。ファイルごとに、訳した者と別のエージェントが日本語版と並べて読み、意味の違い 1 件（スカラー倍の主張の題）と、曖昧な英語・文法の崩れ・用語集との食い違い 64 か所を直した。用語集は、題が数式で終わる定義 2 件（$x^*Ay$・$x^\top Py$ の数）と臨界点の章の見出しを英訳の形に合わせ、「$\mathbb{R}$ の連続性」（上限の存在）を completeness of $\mathbb{R}$、関数の引数を argument、「[参照] の略記」を the shorthand from [参照] とする注を足した。対応の検査は英語版のある 14 ファイル・352 ブロックで食い違い 0 件。
- 2026-12-11: 英訳B を済ませた。残っていた `002_linear_space_general`（113 ブロック）の英語版を置いた。ブロックの範囲で 5 つに割って訳し、範囲ごとに訳した者と別のエージェントが日本語版と並べて読み、数学の誤り 1 件（全行列と可換ならスカラーの証明の場合 2 で、$K\neq L$ を満たす添字を取り違えていた）と、曖昧な英語・文法の崩れ・用語集との食い違い 54 行を直した。用語集の $\{0,1\}^{r}$ の上の和の定義の題 3 件を、数式で始まる形に直した。対応の検査は英語版のある 15 ファイル・465 ブロックで食い違い 0 件。英訳B の 10 ファイルは全て揃った。
- 2026-12-11: 英訳C・英訳D・英訳E から、統合ブランチで日本語の本文が変わっていない 4 ファイル（`eigenvalue_problem_reduction_to_A_theta.ts`・`eigenvalue_problem_eigenvalues_of_V_plus.ts`・`partition_function_transfer_matrix_representation.ts`・`critical_point_and_log_divergence.ts`）を英訳F へ分け、Kaufman・SML の段の完了を待たない行にした。段の残りの行（新しい三章の具体版を最終定理へ繋ぐ三行と Lean6）は新しい三章と `lean/` だけを触る。
- 2026-12-11: 英訳F を済ませた。`eigenvalue_problem_reduction_to_A_theta`・`eigenvalue_problem_eigenvalues_of_V_plus`・`partition_function_transfer_matrix_representation`・`critical_point_and_log_divergence` の 4 ファイル（105 ブロック）の英語版を置いた。ブロックの範囲で 18 に割って訳し、範囲ごとに訳した者と別のエージェントが日本語版と並べて読み、意味の違い 2 件（臨界点の章の注意で微分の公式の参照先を微分の対象と読める訳、直前の二重不等式の左右の不等式を区間の端と取り違えた訳）、訳抜け 1 件と原文に無い語の付け足し 1 件、用語集とこの段で揃えた訳語との食い違い（「第 $n$ 式」を equation とした訳、「第 $k$ 因子」「〜の置き方」の訳のばらつきなど）と英語の崩れを直した。範囲を一つのファイルに組んだ後の対応の検査で、数式の中の `\text` の数と位置が日本語版と違う 26 件（根拠の語順を変えるために `\text` を足したもの・外したもの）が出たので、`\text` の並びを日本語版に戻して訳し直し、直した行を別のエージェントが読んで 3 行を直した。用語集は、題が数式で始まる見出し「$V^{(+)}$ の固有値」を数式を先に置く形に直し、この段で揃えた語（〜の置き方、第 $k$ 因子、第 $n$ 式、逆数、通分、反周期性、置換積分ほか）を足した。対応の検査は英語版のある 19 ファイル・570 ブロックで食い違い 0 件。
- 2026-12-12: 英訳C・英訳D・英訳E を、Kaufman・SML の段の完了を待たずに訳し始める行にした。段の残りは本文と Lean を合わせる最後の行だけで、その行がその段の最新の本文に入れた変更は、新しい三章で各 53〜91 行（引用の直し）に留まる。訳は `content-en/` の新しいファイルだけとして作業用のブランチに積み、段が `origin/main` に入った後に、元にしたコミットからの差の出たブロックだけを訳し直して入れる。訳す元の本文は 9 ファイルでかな・漢字 約 17.9 万字。
- 2026-12-12: 英訳C の 2 ファイル（`chapter_organization` 24 ブロック・`eigenvalue_problem_diagonalization_and_exponential_form` 33 ブロック）を訳し、作業用のブランチに積んだ。訳す元は統合ブランチの 784f4571 と origin/main の a4a1232e を三方向で合わせた本文（二つのファイルはどちらも衝突なしで合わさる）。12 の範囲に割って訳し、範囲ごとに訳した者と別のエージェントが日本語版と並べて読み、意味の違い 4 件（帰納法が示す対象を主張全体と取り違えた訳、cos(kπ)=(−1)^k を k∈ℤ からの帰結と読める訳、「二つの段で道具が違う」を段どうしの違いと読める訳、W の全固有値と Z の章名が Z の固有値とも読める訳）、訳抜け 2 件、付け足し 4 件と、用語・英語の崩れを直した。対応の検査は、元にした本文を日本語版に置いて食い違い 0 件。用語集は、「指数評価」を evaluation of the exponential に改め（本文の「指数評価」は不等式の評価ではなく、exp の値を級数の極限として求めることで ℝ への脱出の理由を言う）、この章の見出しを数式を先に置く形に直した。冒頭の章の「段」（SML・Kaufman との対応の段）は stage、オンサーガーの方法の「手順」は steps とした。
