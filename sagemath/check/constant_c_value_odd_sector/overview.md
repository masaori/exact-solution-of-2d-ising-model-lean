# SageMath Check: constant_c_value_odd_sector

## 対象

**対象ラベル**: `constant_c_value_odd_sector`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_constant_c_value_odd_sector`（V^{(−)} = cV̂' の c = ((2 sinh 2K_2)^{M/2})_C）

## 証明の行との対応

`check_c.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| Step 1 | tr V^{(−)} = aτ、tr (V^{(−)})^{-1} = a^{-1}τ′（厳密） | **PASS** |
| Step 2 | τ′ = τ（厳密）。US_1^{(−)}U^{-1} = −S_1^{(−)}、US_2U^{-1} = −S_2（厳密） | **PASS** |
| Step 3 | c := tr V^{(−)}/t として tr (V^{(−)})^{-1} = c^{-1}t（t = Π_μ 2cosh(ε̂_μ/2)。厳密） | **PASS** |
| Step 4 | c^2 = a^2（厳密） | **PASS** |
| Step 5・主張 | c = a > 0（厳密） | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `eigenvalues_of_V_minus/_prelude.sage`（その中で `def_hat_Vprime/_prelude.sage` の `HatSetting` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3、2s_2 = 15/4）、Y = exp(2K_1) は
  (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点 K_1 = K_2^*）の 3 つ。e(0) の符号は exp(e(0)) = X/Y と 1 の大小で確かめる。
- **浮動小数点は使わない**（ボールを使う行は下に書いた）。V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上で厳密に作る。
  ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ε・exp(ĝ(ε))・2cosh(ε̂_μ/2) は w_μ の平方根の冪として AA で厳密に書ける。
- t = tr V̂' は trace_of_hat_Vprime の値で、その主張自体の検算（ボール）は `trace_of_hat_Vprime/` が行う。ここでは t = Π_μ(√w_μ + 1/√w_μ) ∈ AA を使う。
- 証明は ε̂_μ の符号を使わないので、e(0) の三つの符号（臨界点 e(0) = 0 を含む）の全てで同じ行が通ることを確かめる。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh constant_c_value_odd_sector
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
