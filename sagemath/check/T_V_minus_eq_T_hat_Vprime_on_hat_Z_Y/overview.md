# SageMath Check: T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y

## 対象

**対象ラベル**: `T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y`（全 μ ∈ 𝓜̂ で T_{(V^{(−)})}(Ẑ_μ) = T_{(V̂')}(Ẑ_μ)、Ŷ_μ も同じ）

## 証明の行との対応

`check_on_hat_Z_Y.sage` の (a)〜(d)。

| 証明の行 | 検査内容 | 方法 |
|---|---|---|
| 準備 1（ψ̂ の成分表示、P̂_μ の列） | (a) ψ̂†_μ = p_11 Ẑ_μ + p_21 Ŷ_μ、ψ̂_μ = p_12 Ẑ_μ + p_22 Ŷ_μ | M_col = 2, 3 は QQbar で厳密、4 はボール |
| 非零モードの逆元一意性 | (b) P̂^{-1}=P̂^{-1}I=P̂^{-1}(P̂h)=(P̂^{-1}P̂)h=Ih=h、P̂P̂^{-1}=P̂h=I の各等号 | QQbar で厳密 |
| 準備 2（P̂_μ^{-1}。零モードは R_0） | (b) P̂P̂^{-1} = P̂^{-1}P̂ = I_2 と X_l = q_1l Ψ_1 + q_2l Ψ_2 | M_col = 2, 3 は QQbar で厳密、4 はボール |
| 本体の鎖 | (c) 第 2 等号 T_{(V^{(−)})} = T_{V^{(−)}} は F で厳密。以降の行は隣り合う行のボールが重なる | 厳密＋ボール |
| 主張 | (d) 全 μ で両辺のボールが重なる | ボール |
| 対照 | e(0) < 0 で零モードの係数を \|e(0)\| にした V̂' では Ẑ_M で重ならない | ボール |

## 計算の帰属と範囲

- **浮動小数点を使う所と理由**: ε̂_μ（arccosh γ_1(θ_μ) と e(0) = log(X/Y)）は実対数、V̂' = exp(X̂)・exp(−X̂) は def_exp の級数の極限で、どちらも ℝ への脱出を含む。これらを含む行だけを RealBallField・ComplexBallField（512 ビット）の区間で囲み、等号は区間が重なることで判定する（行列の exp の尾の上界は `def_hat_Vprime/_prelude.sage` の `body_exp_ball`）。V^{(−)}・Ẑ・Ŷ・Z_j・Y_j は数体 F = Q(ζ_{4M}, Y^{1/4}) で厳密に持ち、ボールへは F の生成元の埋め込みで移す。
- 範囲: M_col = 2, 3, 4。K_2 = log 2、Y = exp(2K_1) ∈ {(11/10)^4（e(0) > 0）, 16（e(0) < 0）, 5/3（e(0) = 0）}。共通の準備は `def_hat_Vprime/_prelude.sage`。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
