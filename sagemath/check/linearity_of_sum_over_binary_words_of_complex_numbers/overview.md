# SageMath Check: linearity_of_sum_over_binary_words_of_complex_numbers

## 対象

**対象ラベル**: `linearity_of_sum_over_binary_words_of_complex_numbers`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_linearity_of_sum_over_binary_words_of_complex_numbers`（Σ(az + bw) = aΣz + bΣw）

## 証明の行との対応

`check_linearity.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 主張 | r = 1..5、QQ(i) の乱数（種を固定）で両辺を比べる | **PASS** |
| 帰納法の r = 1 の鎖 | 各行を隣と比べる | **PASS** |
| 帰納法の段の鎖（z'・w' への置き換え） | 各行を隣と比べる | **PASS** |
| 否定コントロール | b を落とすと一致しない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- 全て QQ（または QQ(i)）で厳密。浮動小数点は使わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh linearity_of_sum_over_binary_words_of_complex_numbers
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
