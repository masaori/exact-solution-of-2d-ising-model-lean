# SageMath Check: eigenvalues_of_hat_Vprime

## 対象

**対象ラベル**: `eigenvalues_of_hat_Vprime`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_eigenvalues_of_hat_Vprime`（V̂'Q̂_ε = Q̂_εV̂' = (exp ĝ(ε))_C Q̂_ε、ĝ(ε) = Σ_μ ε̂_μ(ε_μ − 1/2)）

## 証明の行との対応

`check_eigen.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| Step 1（左右の鎖の結論） | 全 ε で X̂Q̂_ε = Q̂_εX̂ = ĝ(ε)Q̂_ε | **PASS** |
| Step 2（帰納法） | k = 0, 1, 2, 3 で X̂^kQ̂_ε = ĝ(ε)^kQ̂_ε | **PASS** |
| Step 3・Step 3′（極限） | 全 ε で V̂'Q̂_ε = Q̂_εV̂' = exp(ĝ(ε))Q̂_ε。exp(ĝ(ε)) のボールが厳密な Π_μ(√w_μ)^{2ε_μ−1} を含む | **PASS** |
| Step 4（固有ベクトル） | Q̂_ε の階数が 1 で、0 でない列 v が V̂'v = exp(ĝ(ε))v を満たす | **PASS** |
| 対照 | 零モードを |e(0)| にした ĝ では、e(0) < 0 のときに限り成り立たない ε がある | **PASS** |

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
bash sagemath/tools/run-all-checks.sh eigenvalues_of_hat_Vprime
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
