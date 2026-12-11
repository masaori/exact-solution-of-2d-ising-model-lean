# 本文の英訳 Runbook

2026-12-05 の代表の指示による段である。

- 「このスレッドの先頭で、公開の条件をカウフマンとの対応の記述としたが、加えて、全文を英語に翻訳する必要もあったので、英語版の記述を、その後に計画しておいて。」
- 「リーンとカウフマンの件が終わってからで良い」

論文の公開（[publication/README.md](../../publication/README.md)）は、Lean の点検の直し・Kaufman・SML の段・この段の三つが済んでから行う。

**始める時点:** [minus-sector-full-spectrum-runbook.md](minus-sector-full-spectrum-runbook.md) のゴールラインが全て満たされてから始める。
英訳の途中で日本語の本文が変わると、訳し直しが要るためである。
ただし道具の行（英道具2）と用語集の行（英用語）は日本語の本文を変えず、本文が変わっても作り直しが要らないので、その段を待たずに進める（2026-12-11 に改めた）。
訳の行のうち英訳A（`000_calculation_formulae_*` の 5 ファイル）と英訳B（`002`〜`020` の番号の付いた 10 ファイル）も、その段を待たずに進める（2026-12-11 に改めた）。この 15 ファイルは、統合ブランチ `stage/kaufman-sml` で日本語の本文が一行も変わっておらず、その段の残りの行が触るファイルにも入っていないので、訳し直しが起きない。英訳F（`eigenvalue_problem_reduction_to_A_theta.ts`・`eigenvalue_problem_eigenvalues_of_V_plus.ts`・`partition_function_transfer_matrix_representation.ts`・`critical_point_and_log_divergence.ts` の 4 ファイル）も同じ理由で、その段を待たずに進める（2026-12-11 に改めた。段の残りの行は新しい三章と Lean だけを触る）。英訳C〜E のファイルは、その段が変えたか、残りの行が変えうるので、`origin/main` へ入れるのはその段が済んでからにする。ただし訳すことは、その段の完了を待たずに始める（2026-12-12 に改めた。段の残りは本文と Lean を合わせる行だけで、新しい三章の本文への変更は各ファイル数十行の引用の直しに留まり、訳し直しはそのブロックに限られる）。手順: 訳す元は、その段の最新の本文（統合ブランチ `stage/kaufman-sml` に `origin/main` を取り込んだもの）とし、元にしたコミットをコミットメッセージに書く。訳は `origin/main` から切った作業用のブランチに `content-en/` の新しいファイルだけとして積み、日本語の本文は触らない。その段が `origin/main` に入ったら、作業用のブランチを `origin/main` に載せ直し、`git diff <元にしたコミット> origin/main -- structured-latex/content/<ファイル>` に出たブロックだけを訳し直し、対応の検査を通してから `origin/main` へ入れる。英訳A・英訳B・英訳F を始める前に `git diff --stat origin/main origin/stage/kaufman-sml -- structured-latex/content` を打ち、訳すファイルが出てこないことを確かめる。出てきたら、そのファイルはその段が済むまで訳さない。

## 決めたこと

- **訳すのは本文（`structured-latex/content/`）の全ブロックである。** 地の文・見出し・定義・主張・証明・注意を全部訳す。
  ノート（`structured-latex/notes/`）は出版物に載らないので訳さない。Lean のコメントも訳さない。Lean の主張と証明は言語に依らず、
  公開用の README がコメントは日本語でラベルで本文を指すと書いている。
- **英語版は、日本語版と同じ形の別のファイルに持つ。** `structured-latex/content-en/` に、`content/` と同じ名前のファイルを置く。
  ブロックの id・種類・ラベル・`lean` の欄・並びは日本語版と同じにする。数式とブロックへの参照は書き換えない。
  ブロックの中で一つの言語だけを持つので、いまの型と生成器をそのまま使え、検査で日本語版との対応を機械的に確かめられる。
- **日本語版が正本である。** 英訳が済んだ後に日本語版を変えるときは、同じコミットで英語版も変える。下の対応の検査がこれを強いる。
- **訳語は用語集で固定する。** 同じ語を章ごとに違う英語にしない。

## ゴールライン

次が全て成り立てば完了である。

1. **論文の道具がこのリポジトリ単独で動く。** 以前は `structured-latex/schema.ts` が `../../structured-latex/domain-model/`、
   `tools/build-latex.ts` が `../../../structured-latex/renderers/`、`npm run gen` が `../../structured-latex/codegen/` を読み、
   元のリポジトリ masaori/math の部品が無いと動かなかった（2026-12-08 に Kaufman・SML の段の行「道具1」で直した）。部品は単体のリポジトリ masaori/structured-latex へ切り出す
   （2026-12-05 の代表の指示で、masaori/math から切り出す）。このリポジトリは、版を固定して masaori/structured-latex を読む形に変え、
   このリポジトリだけを clone した場所で `npm run check` と `npm run build:pdf` が通る。部品をこのリポジトリへ写さない。
   写すと masaori/math の 8 つの研究が使う部品と別々に変わるためである。
2. **用語集がある。** `structured-latex/content-en/glossary.md` に、本文の定義のブロックが導入する語と、地の文で繰り返し使う語
   （具体版・必要十分版のような本文固有の語、転送行列・同時固有空間のような分野の語）の英語を一つずつ決めてある。
   分野の語は SML 1964・Kaufman 1949 の英語に合わせる（[docs/research/](../research/)）。
3. **全ブロックの英語版がある。** `content/` の全ファイル（Kaufman・SML の段が足す 3 章を含む）に、`content-en/` の同名のファイルがある。
4. **対応の検査が通る。** `tools/verify-translation.ts` を足して `npm run check` に入れ、次を確かめる。
   - 両版のファイルの組が一致し、ブロックの id・種類・ラベル・`lean` の欄・並びが一致すること。
   - 各ブロックの段落と箇条の数が一致し、段落ごとの数式（`math`・`displayMath`）とブロックへの参照（`ref`）の重複を込めた集まりが一致すること。
     英語の語順に合わせて、段落の中の並びは変えてよい。
   - 英語版の地の文に、かな・漢字が無いこと。
5. **英語版の PDF が組める。** `tools/build-latex.ts` に英語版を組む指定を足し、`build/document-en.pdf` を作る。
   定理型の環境の名前（Definition・Claim・Theorem・Remark・Proof）と章の番号の付け方は英語にし、和文のフォントを読まない。
   日本語版と同じ四つのログの検査（未解決の参照・ラベルの重複・フォントに無い文字・版面からはみ出した行）が 0 件で、
   ノートが混入しない検査（`verify-no-notes-in-output.ts`）を英語版にも掛ける。
6. **訳を別のエージェントが確かめてある。** ファイルごとに、訳した者と別のエージェントが日本語版と並べて読み、意味の違い・訳抜け・
   用語集との食い違いが無いことを確かめ、見つけたものを直してある。
7. **公開の準備に足してある。** `publication/README.md` の「公開する範囲」に英語版の PDF を足し、公開用リポジトリへ写す。

## 行と依存

行の一覧・依存・主に触るファイルの正本は、状態台帳 [english-translation-state.md](english-translation-state.md) の表である。依存の要点:

- 英道具1 は、Kaufman・SML の段の本文の行が `npm run check` を要するので、Kaufman・SML の段の状態台帳の先頭の行「道具1」へ移した。
- 道具の行（英道具2）と用語集の行（英用語）は互いに依らず、Kaufman・SML の段も待たないので、いつでも並行して進める。
- 訳の行（英訳A〜F）は、用語集と対応の検査が main に入ってから始め、互いに依らないので並行して進める。触るファイルが重ならないように分けてある。
- 訳の行の中では、一回に一ファイルを訳し、同じ回に別のエージェントの確かめ（ゴールラインの 6）を受けてから main に入れる。
  一回に収まらないファイル（`eigenvalue_problem_diagonalization_and_exponential_form.ts` など）は、見出しのブロックの単位で割る。
- 英語版の PDF の行（英PDF）は、全ての訳の行の後に、組み上がった版を通しで読んで直す。

## 毎回の手順

lean-end-to-end-runbook の「毎回の手順」に従う。訳の行では、`npm run check` が通ることを確かめ、状態台帳を更新してコミットし、
`git fetch origin && git rebase origin/main` の後に main へ入れる。

- 英語版のファイルは `content-en/<日本語版と同じ名前>.ts` に、日本語版を写してから地の文・題・数式の `\text{…}` の中身だけを訳す。
  ブロックの id・ラベル・`lean` の欄・並び、段落と箇条の数、`\text` の外の数式、参照は変えない。段落の中の語順は変えてよい。
  日本語版で地の文の無い段落（数式だけの段落）に地の文を足したり、地の文のある段落を空にしたりすると、対応の検査が落ちる。
  段落の中の地の文の一部を落としたことは検査では捕まらないので、訳した者と別のエージェントの読み合わせ（ゴールラインの 6）で確かめる。
- 対応の検査は `npm run check` の `verify:translation` が回す（単独では `node tools/verify-translation.ts`）。
  英語版の PDF は `npm run build:pdf:en` で組む（日本語版の全ファイルに英語版が揃うまでは組めない）。
- 訳の前に英語版の PDF の組み方を試すには、`node tools/translation-test.ts --write <ディレクトリ>` で擬似の英語版を書き、
  `node tools/build-latex.ts --lang en --content-en <ディレクトリ> --pdf` で組む。
