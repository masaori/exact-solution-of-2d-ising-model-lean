# SageMath Check: signed_sum_over_binary_words_of_exponentials_is_product_of_sinh

## 対象

**対象ラベル**: `signed_sum_over_binary_words_of_exponentials_is_product_of_sinh`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_signed_sum_over_binary_words_of_exponentials_is_product_of_sinh`（Σ_ϵ (−1)^(r−|ϵ|) exp(…) = Π 2sinh(a_j/2)）

## 証明の行との対応

`check_sinh_product.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 第一・第二の鎖 | exp(a_j/2) = p_j を有理数に取り、w_j^(e) の置き方を通す各行を QQ で隣と比べる（r = 1..5） | **PASS** |
| 否定コントロール | 符号を外す、符号を (−1)^|ϵ| にすると一致しない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- cosh の検算と同じく exp(a_j/2) を有理数に取り、QQ で厳密に比べる。浮動小数点は使わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh signed_sum_over_binary_words_of_exponentials_is_product_of_sinh
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
