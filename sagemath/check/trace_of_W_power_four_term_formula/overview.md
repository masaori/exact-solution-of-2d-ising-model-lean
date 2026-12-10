# SageMath Check: trace_of_W_power_four_term_formula

## 対象

**対象ラベル**: `trace_of_W_power_four_term_formula`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_trace_of_W_power_four_term_formula`（tr(W^n) の 4 項の式）

## 証明の行との対応

`check_trace_four_term.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 主張 | tr(W^n) = 4 項の式（n = 1, 2, 3、e(0) > 0・< 0・= 0。M_col = 2, 3 は厳密、M_col = 4 はボールが重なる） | **PASS** |
| Step 1 | (2 sinh 2K_2)^{M/2} exp(g) の n 乗の鎖の各行（x_μ → γ(θ̃_μ)、ε̂_μ。M_col = 2, 3） | **PASS** |
| Step 2 | ϵ の和を cosh・sinh の積に直す二つの鎖の各行（y_μ → a_μ、b_μ） | **PASS** |
| Step 3 | Λ̌_ϵ^n・Λ̂_ϵ^n の鎖の各行 | **PASS** |
| Step 4 | C_±・S_± の四つの鎖の各行 | **PASS** |
| Step 5 | η_ϵ = ((−1)^{M−\|ϵ\|})_ℂ（y が有理数の点の MaxSetting の η_ϵ）、e(0) ≠ 0 での η̂_ϵ | **PASS** |
| Step 6 | e(0) ≠ 0 の鎖、e(0) = 0 の和の鎖・2sinh(b_M/2) = 0 の鎖・(S_−)_ℂ = 0 の鎖の各行 | **PASS** |
| Step 7 | 重み付きの和の二つの鎖の各行 | **PASS** |
| Step 8 | tr(W^n) からの鎖の各行（第 1 行は数体 F の上で厳密に計算した W から） | **PASS** |
| 否定コントロール | 最後の項の符号を +、½ を落とす、のどちらでも一致しない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- 2cosh(Nx/2) = s^N + s^{−N}、2sinh(Nx/2) = s^N − s^{−N}（s = exp(x/2) は代数的数）。(−) の側は Sel（K_2 = log 2、Y = exp(2K_1) は (11/10)^4（e(0) > 0）・16（e(0) < 0）・5/3（e(0) = 0。臨界点）、M_col = 2, 3, 4。ε・Q̂_ϵ・η̂_ϵ は数体 K で、Λ̂_ϵ は AA で厳密）。MaxSetting(2, 11/10)・(2, 2) は Sel の Y = (11/10)^4・16 と同じ (K_1, K_2) である。M_col = 2, 3 では浮動小数点は使わない（実数の値はどれも代数的数なので AA・QQbar・数体で厳密に判定する）。M_col = 4 の値の比較だけは RealBallField・ComplexBallField（512 ビット）の区間で行い、区間が重なることで判定する（否定コントロールは交わらないこと）。理由: M_col = 4 では Λ̌_ϵ・Λ̂_ϵ が入れ子の平方根を持つ次数の高い代数的数になり、AA・QQbar での等号判定の厳密化が実用の時間で終わらない（次数 8 の固有多項式の比較で 10 分を超えた）。W・ε などの行列そのものは M_col = 4 でも数体の上で厳密に持つ。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh trace_of_W_power_four_term_formula
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
