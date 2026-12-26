# 公開の準備

Lean の形式化を、次の5段階で公開する。

1. GitHub: コード・著者・検証手順を公開する。
2. Zenodo: GitHub の Release を保存し、DOI を取って研究ソフトウェアとして引用できるようにする。
3. Lean Zulip: 成果を紹介する。
4. arXiv: 証明の戦略、形式化の困難、AI の使い方、既存の形式化との違いを論文にまとめる。
5. 査読付き論文: 形式化に伴う数学的・方法論的な新規性が十分にあれば投稿する。

公開に進むのは、次の3つが済んでからである。

- Lean の記述の修正
- V(−) の対角化と転送行列の全固有値。Kaufman と Schultz–Mattis–Lieb の方法と、本文の証明を対応させる
  （[docs/tasks/minus-sector-full-spectrum-runbook.md](../docs/tasks/minus-sector-full-spectrum-runbook.md)）
- 本文の英訳（[docs/tasks/english-translation-runbook.md](../docs/tasks/english-translation-runbook.md)）。上の2つの後に行う

## 公開する形

**このリポジトリは、作業のリポジトリとして public にしている。** 作業の記録（`MEMORY.md`、`docs/tasks/`）と
管理の台帳も、誰でも読める。人手証明の正本（`structured-latex/`）と、それを組む道具（submodule `structured-latex-system/`、
masaori/structured-latex。MIT の OSS）も public である。

引用と Zenodo の保存の対象には、公開用のリポジトリを別に作り、`export.sh` が組み立てた中身だけを入れる。履歴は写さない。
Zenodo は Release の時点のリポジトリの中身をそのまま保存するので、保存する版を、主定理の検証に要るものと
人手証明の PDF だけにするためである。

```sh
bash publication/export.sh <出力先>          # 公開に使う。未確定の欄が残っていれば失敗する
bash publication/export.sh <出力先> --draft  # 中身の確認用
```

| ファイル | 役割 |
| --- | --- |
| `public-files.txt` | 公開するパスの許可の一覧。ここに無いものは写らない |
| `forbidden-patterns.txt` | 出力に現れたら失敗させる語（作業の記録の名前、鍵の形） |
| `overlay/README.md` | 公開用の README（英語）。主定理・検証手順・構成 |
| `overlay/CITATION.cff` | 引用情報。GitHub の「Cite this repository」と Zenodo の記録の元になる |
| `overlay/LICENSE` | Apache License 2.0（mathlib と同じ） |
| `overlay/.github/workflows/lean.yml` | push ごとに `lake build`・主定理の型と公理の検査・sorry の検査を走らせる |

Zenodo は `.zenodo.json` があるとそちらだけを読み、`CITATION.cff` を無視する。
引用情報を1か所で持つため、`.zenodo.json` は置かない。

### 公開する範囲

- `lean/` の Lean のソース（`Ising2D.lean`、`Ising2D/`）、ツールチェーンと依存の固定
  （`lean-toolchain`、`lakefile.toml`、`lake-manifest.json`）、検証のスクリプト3本
  （`check-end-to-end.sh`、`check-full-spectrum.sh`、`check-no-sorry.sh`）。
- 人手証明の PDF の日本語版と英語版（`paper/informal-proof-ja.pdf`・`paper/informal-proof-en.pdf`）。
  git が追跡しない組み上がりなので、`export.sh` が `structured-latex/build/` の `document.pdf`・`document-en.pdf` を写す。
  書き出す前に、同じ中身から `structured-latex` で `npm run build:pdf` と `npm run build:pdf:en` を打って組む。

### 公開用のリポジトリへ写さない範囲と理由

どれもこのリポジトリでは読める。公開用のリポジトリへ写さない理由は次のとおりである。


- `MEMORY.md`、`docs/`: 作業の記録と手順書である。
- `lean/*ledger*.txt`、`lean/mathlib-symbols-*.txt` と、それを読む検査のスクリプト: 改修の管理の台帳である。
  二つの主定理の正しさは `check-end-to-end.sh`・`check-full-spectrum.sh`・`check-no-sorry.sh` で確かめられる。
- `lean/README.md`、`lean/docs/`: 元のリポジトリ（masaori/math）の道筋を指していて、このリポジトリ単独では辿れない。
- `structured-latex/`（人手証明の正本）: 組むには submodule `structured-latex-system/` と tectonic・和文フォントが要り、
  主定理の検証には要らない。PDF は組んだものを公開に足す（上の「公開する範囲」）。
- `Ising(自著).typst`、`_old/`、`sage/`、`sagemath/` ほか直下のメモ: 元の原稿と途中の検討である。

## 公開の手順

### 1. GitHub

1. 先行する形式化として Terminal-Bench-Science の課題に触れるので、公開の前に同プロジェクトの責任者へ連絡する
   （根拠は [docs/research/existing-lean-formalizations.md](../docs/research/existing-lean-formalizations.md)）。
2. `overlay/README.md` と `overlay/CITATION.cff` の著者・所属が最新であることを確かめる。ORCID iD は任意で、取った著者の分だけ `orcid:` に足す。
3. `bash publication/export.sh <出力先>` で組み立てる。
4. 公開用のリポジトリを作り、出力先を1つのコミットにして push する。
5. GitHub Actions の `Lean` が通ることを確かめる。

### 2. Zenodo

1. Zenodo に GitHub のアカウントでログインし、GitHub 連携の画面で公開用のリポジトリを有効にする
   （リポジトリの持ち主の操作）。**Release を作るより前に行う。** 有効にする前の Release は Zenodo に保存されない。
2. GitHub で Release（例: `v1.0.0`）を作る。Zenodo が保存し、DOI を発行する。
3. 発行された DOI を `overlay/README.md` と `overlay/CITATION.cff`（`doi:`）に足し、書き出し直して push する。

### 3〜5. Lean Zulip、arXiv、査読付き論文

投稿は DOI が出てから行う。紹介文と論文には、二つの主定理（`Ising2D.onsager_exact_solution_end_to_end`・
`Ising2D.transfer_matrix_full_spectrum_end_to_end`）、検証手順、DOI を書く。

- **arXiv の論文の原稿は、公開の条件が済むのを待たずに書く**（2026-12-26 の代表の承認）。原稿と、投稿の前に要ることは
  [arxiv-paper/](arxiv-paper/README.md) にある。
- **「Onsager の自由エネルギーの最初の Lean の形式化」と書かない。** 等方的な場合の Lean の証明が既に2つ公開されている。
  何が違うかは [docs/research/existing-lean-formalizations.md](../docs/research/existing-lean-formalizations.md) にある。
