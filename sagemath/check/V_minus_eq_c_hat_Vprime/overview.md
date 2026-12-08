# SageMath Check: V_minus_eq_c_hat_Vprime

## 対象

**対象ラベル**: `V_minus_eq_c_hat_Vprime`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_V_minus_eq_c_hat_Vprime`（ある c ∈ ℂ、c ≠ 0 で V^{(−)} = c V̂'。c の値はこのブロックでは定めない）

## 証明の行との対応

`check_V_minus_eq_c_hat_Vprime.sage`。

| 証明の行 | 検査内容 | 方法 |
|---|---|---|
| Step 1 | W := (V̂')^{-1}V^{(−)} で V^{(−)} = V̂'W、W W^{-1} = W^{-1} W = I | ボール |
| Step 2 | 生成元 Z_j・Y_j と標本で V̂'(WxW^{-1})(V̂')^{-1} = T_{(V^{(−)})}(x) = V̂'x(V̂')^{-1}、Wx = xW | ボール |
| Step 3 | W の非対角成分のボールが 0 を含み、対角成分のボールが互いに重なる | ボール |
| Step 4 | c := W_11 のボールが 0 を含まない | ボール |
| Step 5（主張） | V^{(−)}（厳密な値を移したもの）と c V̂' のボールが重なる | ボール |
| 対照 | e(0) < 0 で零モードの係数を \|e(0)\| にすると (V̂')^{-1}V^{(−)} はスカラーにならない | ボール |

c の値は参考として (2 sinh 2K_2)^{M_col/2} = (15/4)^{M_col/2} と並べて表示するだけで、主張しない。

## 計算の帰属と範囲

- **浮動小数点を使う所と理由**: ε̂_μ（arccosh γ_1(θ_μ) と e(0) = log(X/Y)）は実対数、V̂' = exp(X̂)・exp(−X̂) は def_exp の級数の極限で、どちらも ℝ への脱出を含む。これらを含む行だけを RealBallField・ComplexBallField（512 ビット）の区間で囲み、等号は区間が重なることで判定する（行列の exp の尾の上界は `def_hat_Vprime/_prelude.sage` の `body_exp_ball`）。V^{(−)}・Ẑ・Ŷ・Z_j・Y_j は数体 F = Q(ζ_{4M}, Y^{1/4}) で厳密に持ち、ボールへは F の生成元の埋め込みで移す。
- 範囲: M_col = 2, 3, 4。K_2 = log 2、Y = exp(2K_1) ∈ {(11/10)^4（e(0) > 0）, 16（e(0) < 0）, 5/3（e(0) = 0）}。共通の準備は `def_hat_Vprime/_prelude.sage`。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh V_minus_eq_c_hat_Vprime
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
