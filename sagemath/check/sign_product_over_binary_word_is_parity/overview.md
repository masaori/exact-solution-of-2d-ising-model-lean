# SageMath Check: sign_product_over_binary_word_is_parity

## 対象

**対象ラベル**: `sign_product_over_binary_word_is_parity`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_sign_product_over_binary_word_is_parity`（Π_j u^(ϵ_j) = (−1)^(r−|ϵ|)）

## 証明の行との対応

`check_parity.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 主張 | r = 1..7 の全ての ϵ で、積と冪をそれぞれの再帰の定義で作って比べる | **PASS** |
| 帰納法の k = 1 と k → k+1 の鎖（ϵ_(k+1) = 1・0） | 各行を隣と比べる | **PASS** |
| 否定コントロール | u^(1) と u^(0) を取り違えると r が奇数で一致しない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- 全て QQ（または QQ(i)）で厳密。浮動小数点は使わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh sign_product_over_binary_word_is_parity
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
