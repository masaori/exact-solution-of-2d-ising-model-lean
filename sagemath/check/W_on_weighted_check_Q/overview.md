# SageMath Check: W_on_weighted_check_Q

## 対象

**対象ラベル**: `W_on_weighted_check_Q`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_W_on_weighted_check_Q`（W(χ^(+)Q̌) = (χ^(+)Q̌)W = χ^(+)Λ̌Q̌）

## 証明の行との対応

`check_W_on_check_Q.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 前提 | WP^(+) = V^(+)P^(+)、P^(+)W = WP^(+)、P^(+)V^(+) = V^(+)P^(+) | **PASS** |
| 左から掛けた鎖 | 各行を隣と比べる（全ての ϵ） | **PASS** |
| 右から掛けた鎖 | 各行を隣と比べる（全ての ϵ） | **PASS** |
| Λ̌_ϵ | E_1 の比が AA の式に一致 | **PASS** |
| 否定コントロール | χ^(+) = 0 の ϵ に WQ̌ ≠ Λ̌Q̌ のものがある | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- (+) の側は MaxSetting（K_1 = 2 log y、K_2 = log x、(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3。ε・Q̌_ϵ・η_ϵ・V^(+)・Λ̌_ϵ は数体 E_1 で厳密）。W の成分は y が有理数なので QQ。浮動小数点は使わない（実数の値はどれも代数的数なので AA・QQbar・数体で厳密に判定する）。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh W_on_weighted_check_Q
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
