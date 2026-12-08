# SageMath Check: trace_of_hat_Vprime

## 対象

**対象ラベル**: `trace_of_hat_Vprime`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_trace_of_hat_Vprime`（tr V̂' = tr (V̂')^{-1} = (Π_μ 2cosh(ε̂_μ/2))_C、積 > 0）

## 証明の行との対応

`check_trace.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| Step 1・Step 2（tr V̂'） | tr V̂' のボールが厳密な Π_μ(√w_μ + 1/√w_μ) を含む。Π_μ 2cosh(ε̂_μ/2) のボールも同じ値を含む | **PASS** |
| Step 2 の展開（Σ_ε exp ĝ(ε) = Π_μ 2cosh(ε̂_μ/2)） | AA で厳密 | **PASS** |
| Step 3（tr (V̂')^{-1}、cosh の偶性） | tr exp(−X̂) のボールが同じ値を含む。Σ_ε exp(−ĝ(ε)) も同じ値（厳密） | **PASS** |
| Step 4（正値性） | 各因子 √w_μ + 1/√w_μ ≥ 2、積 > 0（厳密）。e(0) < 0 でも零モードの因子は 2cosh(|e(0)|/2) | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `eigenvalues_of_V_minus/_prelude.sage`（その中で `def_hat_Vprime/_prelude.sage` の `HatSetting` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3、2s_2 = 15/4）、Y = exp(2K_1) は
  (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点 K_1 = K_2^*）の 3 つ。e(0) の符号は exp(e(0)) = X/Y と 1 の大小で確かめる。
- **ℝ への脱出**: ε̂_μ は実対数（μ ∈ M̂° では arccosh、零モードでは e(0) = log(X/Y)）で、X̂ の係数と V̂' = exp(X̂)・exp(−X̂)
  （def_exp の級数の極限）は ℝ への脱出を含む。これらだけを 512 ビットの RealBallField・ComplexBallField の区間で囲み、等号は区間が重なることで判定する。
  n̂_μ・Q̂_ε は数体で厳密に作ってからボールへ移す。exp(ε̂_μ) = w_μ（w_μ = γ_1 + √(γ_1^2 − 1)、零モードでは X/Y）は代数的数なので、
  exp(ĝ(ε)) と 2cosh(ε̂_μ/2) は AA の厳密な値とも照合する。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh trace_of_hat_Vprime
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
