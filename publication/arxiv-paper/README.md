# arXiv の論文の原稿

- `main.tex`: 原稿（英語）。文献も同じファイルに書く。
- 組み方: `cd publication/arxiv-paper && tectonic main.tex`。PDF は git に入れない。
- まだ書けないところは `\missing{…}` で書き、PDF に赤字で出す。`grep -n 'missing{' main.tex` で一覧が出る。1つでも残っていれば投稿しない。
- 数字（ファイル数・行数・ブロック数・検算の数・迂回の残り）は、本文に書いたコミットの時点のものである。投稿の前に、公開する版で数え直す。
- 先行する形式化についての記述の根拠は、[docs/research/existing-lean-formalizations.md](../../docs/research/existing-lean-formalizations.md) にある。
- 構成と、AI についての書き方の根拠は、[docs/research/formalization-paper-venues-and-conventions.md](../../docs/research/formalization-paper-venues-and-conventions.md) にある。
- 公開用のリポジトリへは写さない（`publication/public-files.txt` に入れない）。論文の版は arXiv が持つ。

## 投稿の前に要ること

- `\missing{…}` を全て埋める: 公開用のリポジトリの URL・バージョン・DOI、検査のプログラムと SageMath の検算を公開するかと場所、著者それぞれの貢献、付録の AI の使い方の著者による確認、謝辞と資金、「迂回しない」の検査の結果。
- 先行する形式化の今の版を読み直す（どちらも更新が続いている）。
- arXiv は TeX のソースから組み直す。tectonic は XeTeX なので、arXiv の pdfLaTeX で組めることを投稿の画面で確かめる。
- arXiv には、言語モデルが下書きしたことを開示すれば出せる。ITP 2027 と Annals of Formalized Mathematics は AI が書いた本文を受け付けないので、そこへ出す版の本文は著者が書く。
