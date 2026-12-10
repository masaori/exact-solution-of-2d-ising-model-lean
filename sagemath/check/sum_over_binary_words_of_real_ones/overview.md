# SageMath Check: sum_over_binary_words_of_real_ones

## 対象

**対象ラベル**: `sum_over_binary_words_of_real_ones`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_sum_over_binary_words_of_real_ones`（Σ_ϵ 1 = 2^r）

## 証明の行との対応

`check_count.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 主張 | r = 1..10 で再帰の和と再帰の冪を比べる | **PASS** |
| 帰納法の段の鎖 | 各行を隣と比べる | **PASS** |
| 否定コントロール | 2^(r+1) とは違う | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- 全て QQ（または QQ(i)）で厳密。浮動小数点は使わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh sum_over_binary_words_of_real_ones
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
