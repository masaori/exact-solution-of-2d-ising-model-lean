# SageMath Check: trace_of_W_power_via_full_spectrum

## 対象

**対象ラベル**: `trace_of_W_power_via_full_spectrum`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_trace_of_W_power_via_full_spectrum`（tr(W^n) = Σχ^(+)Λ̌^n + Σχ^(−)Λ̂^n）

## 証明の行との対応

`check_trace_power.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 主張 | n = 0..4、臨界点を含む。M_col = 2, 3 は厳密、M_col = 4 はボールが重なる | **PASS** |
| Step 1 | (+) の側と (−) の側で、n = 0 の鎖と帰納法の段の鎖の各行（n = 0..3、M_col = 2, 3） | **PASS** |
| Step 2・Step 3 | (+) の側と (−) の側で、tr(V^nP) の鎖の各行と tr Q_ϵ = 1（M_col = 2, 3） | **PASS** |
| Step 4 | tr(W^n) からの鎖の各行（y が有理数の点、M_col = 2, 3。QQbar で比べる） | **PASS** |
| 否定コントロール | 重みを外すと tr W と違う | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- (−) の側は Sel（K_2 = log 2、Y = exp(2K_1) は (11/10)^4（e(0) > 0）・16（e(0) < 0）・5/3（e(0) = 0。臨界点）、M_col = 2, 3, 4。ε・Q̂_ϵ・η̂_ϵ は数体 K で、Λ̂_ϵ は AA で厳密）。MaxSetting(2, 11/10)・(2, 2) は Sel の Y = (11/10)^4・16 と同じ (K_1, K_2) である。(+) の側は MaxSetting（K_1 = 2 log y、K_2 = log x、(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3。ε・Q̌_ϵ・η_ϵ・V^(+)・Λ̌_ϵ は数体 E_1 で厳密）。FullSel は Sel と同じ Q̂_ϵ を y = Y^{1/4} も含む数体の上で作り、W = (BV_2)B と V^(−) を同じ体に置く。M_col = 2, 3 では浮動小数点は使わない（実数の値はどれも代数的数なので AA・QQbar・数体で厳密に判定する）。M_col = 4 の値の比較だけは RealBallField・ComplexBallField（512 ビット）の区間で行い、区間が重なることで判定する（否定コントロールは交わらないこと）。理由: M_col = 4 では Λ̌_ϵ・Λ̂_ϵ が入れ子の平方根を持つ次数の高い代数的数になり、AA・QQbar での等号判定の厳密化が実用の時間で終わらない（次数 8 の固有多項式の比較で 10 分を超えた）。W・ε などの行列そのものは M_col = 4 でも数体の上で厳密に持つ。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh trace_of_W_power_via_full_spectrum
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
