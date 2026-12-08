# SageMath Check: T_V_minus_eq_T_hat_Vprime

## 対象

**対象ラベル**: `T_V_minus_eq_T_hat_Vprime`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_T_V_minus_eq_T_hat_Vprime`（すべての x ∈ Mat(2^{M_col}, ℂ) で T_{(V^{(−)})}(x) = T_{(V̂')}(x)）

## 証明の行との対応

`check_T_V_minus_eq_T_hat_Vprime.sage` の (a)〜(e)。

| 証明の行 | 検査内容 | 方法 |
|---|---|---|
| 準備 1 の第 1 の鎖 | (a) T_S∘T_{V_2}∘T_S(X) = (V^{(−)}X)(V^{(−)})^{-1}（生成元と標本） | F で厳密 |
| 準備 2 の復元公式（`recover_Z_Y_from_hat_Z_Y` の二つの式を一つに書いたもの） | (b) (M_col)^{-1} Σ_μ exp(i j θ_μ) Ẑ_μ = Z_j、Ŷ・Y も同じ。対照: 係数 exp(−i j θ_μ)（M_col ≥ 3。M_col = 2 では位相 ±1 が一致する）、c の掛け忘れでは崩れる | F で厳密 |
| Step 1 の第 1〜第 6 等号 | (c) V^{(−)} の側の行 | F で厳密 |
| Step 1 の第 7 等号以降と両端 | (c) T_{(V̂')} を含む行の隣り合うボールが重なる | ボール |
| Step 2 の和・スカラー倍・積・単位元の鎖 | (d) 標本 3 個 | 厳密＋ボール |
| Step 3（結論）と主張 | (e) 全ての行列単位 e_rs（2^M × 2^M 個）と標本で両辺が重なる（左辺は V^{(−)} の第 r 列と (V^{(−)})^{-1} の第 s 行の積で作り、M_col = 2 では T_S∘T_{V_2}∘T_S の値とも厳密に一致を確かめる）。対照: 逆向きの共役とは一致しない | ボール |

## 計算の帰属と範囲

- **浮動小数点を使う所と理由**: ε̂_μ（arccosh γ_1(θ_μ) と e(0) = log(X/Y)）は実対数、V̂' = exp(X̂)・exp(−X̂) は def_exp の級数の極限で、どちらも ℝ への脱出を含む。これらを含む行だけを RealBallField・ComplexBallField（512 ビット）の区間で囲み、等号は区間が重なることで判定する（行列の exp の尾の上界は `def_hat_Vprime/_prelude.sage` の `body_exp_ball`）。V^{(−)}・Ẑ・Ŷ・Z_j・Y_j は数体 F = Q(ζ_{4M}, Y^{1/4}) で厳密に持ち、ボールへは F の生成元の埋め込みで移す。
- 範囲: M_col = 2, 3, 4。K_2 = log 2、Y = exp(2K_1) ∈ {(11/10)^4（e(0) > 0）, 16（e(0) < 0）, 5/3（e(0) = 0）}。共通の準備は `def_hat_Vprime/_prelude.sage`。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh T_V_minus_eq_T_hat_Vprime
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
