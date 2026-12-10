# SageMath Check: partition_function_four_term_formula

## 対象

**対象ラベル**: `partition_function_four_term_formula`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_theorem_partition_function_four_term_formula`（有限の格子での Z の 4 項の式）

## 証明の行との対応

`check_four_term.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 主張 | スピン配置の和で数えた Z = 4 項の式（N_row = 1, 2, 3、e(0) > 0・< 0・= 0。M_col = 2, 3 は厳密、M_col = 4 はボールが重なる） | **PASS** |
| Step 2 | C_±・S_± が ϵ の和に等しい（M_col = 2, 3） | **PASS** |
| Step 4 | Σ η̂_ϵ Λ̂_ϵ^N = S_−（臨界点では両辺 0。M_col = 2, 3） | **PASS** |
| Step 6 の第 1 行 | Z = tr(W^N)（M_col = 2, 3） | **PASS** |
| 否定コントロール | 最後の項の符号を +、零モードを |e(0)|、½ を落とす、のどれでも一致しない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- スピン和は (n_1, n_2) ごとの個数を数えてから exp(K_1) = √Y、exp(K_2) = 2 で AA に評価する。2cosh(Nx/2) = s^N + s^{−N}、2sinh(Nx/2) = s^N − s^{−N}（s = exp(x/2) は代数的数）。(−) の側は Sel（K_2 = log 2、Y = exp(2K_1) は (11/10)^4（e(0) > 0）・16（e(0) < 0）・5/3（e(0) = 0。臨界点）、M_col = 2, 3, 4。ε・Q̂_ϵ・η̂_ϵ は数体 K で、Λ̂_ϵ は AA で厳密）。MaxSetting(2, 11/10)・(2, 2) は Sel の Y = (11/10)^4・16 と同じ (K_1, K_2) である。M_col = 2, 3 では浮動小数点は使わない（実数の値はどれも代数的数なので AA・QQbar・数体で厳密に判定する）。M_col = 4 の値の比較だけは RealBallField・ComplexBallField（512 ビット）の区間で行い、区間が重なることで判定する（否定コントロールは交わらないこと）。理由: M_col = 4 では Λ̌_ϵ・Λ̂_ϵ が入れ子の平方根を持つ次数の高い代数的数になり、AA・QQbar での等号判定の厳密化が実用の時間で終わらない（次数 8 の固有多項式の比較で 10 分を超えた）。W・ε などの行列そのものは M_col = 4 でも数体の上で厳密に持つ。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh partition_function_four_term_formula
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
