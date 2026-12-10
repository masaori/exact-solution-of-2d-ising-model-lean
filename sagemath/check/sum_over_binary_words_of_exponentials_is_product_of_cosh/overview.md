# SageMath Check: sum_over_binary_words_of_exponentials_is_product_of_cosh

## 対象

**対象ラベル**: `sum_over_binary_words_of_exponentials_is_product_of_cosh`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_sum_over_binary_words_of_exponentials_is_product_of_cosh`（Σ_ϵ exp(Σ a_j(ϵ_j − 1/2)) = Π 2cosh(a_j/2)）

## 証明の行との対応

`check_cosh_product.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 証明の第二の鎖 | exp(a_j/2) = p_j を有理数に取り、各行を QQ で隣と比べる（r = 1..5、a_j < 0 を含む） | **PASS** |
| 否定コントロール | Π 2sinh(a_j/2) とは違う | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- exp(a_j/2) = p_j を有理数に取ると exp(a_j(ϵ_j − 1/2)) = p_j^{2ϵ_j − 1}、2cosh(a_j/2) = p_j + 1/p_j で、全ての行が QQ の元になる。浮動小数点は使わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh sum_over_binary_words_of_exponentials_is_product_of_cosh
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
