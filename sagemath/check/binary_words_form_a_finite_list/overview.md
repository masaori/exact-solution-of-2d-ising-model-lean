# SageMath Check: binary_words_form_a_finite_list

## 対象

**対象ラベル**: `binary_words_form_a_finite_list`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_binary_words_form_a_finite_list`（{0,1}^r の元は有限個の列 ϵ^(1), …, ϵ^(N_r) で尽くされる。N_1 = 2、N_{r+1} = 2N_r）

## 証明の行との対応

`check_list.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| r = 1 と帰納法の構成 | 証明の構成で作った列の長さが N_r で、{0,1}^r の全ての元を尽くす（r = 1, …, 10） | **PASS** |
| 帰納法の段の成分の鎖 | (ϵ', e)_i = ϵ'_i = ϵ_i（i ≤ r）と (ϵ', e)_{r+1} = e = ϵ_{r+1}、写像として ϵ = (ϵ', e)（r = 1, …, 9 → r + 1 の全ての ϵ） | **PASS** |
| 帰納法の段の e = 1 の鎖 | ϵ = (ϵ', e) = (ϵ', 1) = (ϵ^(j), 1) = ϵ_+^(2j−1) の各行（同じ範囲） | **PASS** |
| 帰納法の段の e = 0 の鎖 | ϵ = (ϵ', e) = (ϵ', 0) = (ϵ^(j), 0) = ϵ_+^(2j) の各行（同じ範囲） | **PASS** |
| 否定コントロール | 最後の成分が 1 の列だけでは {0,1}^{r+1} を尽くさない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（`bw_words` は直積で作った {0,1}^r の全体）。整数と組だけを使う。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh binary_words_form_a_finite_list
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
