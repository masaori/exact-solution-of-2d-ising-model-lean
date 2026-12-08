# SageMath Check: V_minus_is_invertible

## 対象

**対象ラベル**: `V_minus_is_invertible`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_V_minus_is_invertible`（V^{(−)}R^{(−)} = R^{(−)}V^{(−)} = I、R^{(−)} = ((2s_2)^{−M/2})_C exp(−(1/2)S_1^{(−)})exp(−S_2)exp(−(1/2)S_1^{(−)})）

## 証明の行との対応

`check_inverse.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| Step 1 | exp((1/2)S_1^{(−)}) と exp(−(1/2)S_1^{(−)}) が互いの逆元（厳密） | **PASS** |
| Step 2・Step 3 | V^{(−)}R^{(−)} = R^{(−)}V^{(−)} = I（厳密） | **PASS** |
| 主張の R^{(−)} の表示 | 因子ごとの exp のボールで組んだ表示が厳密な R^{(−)} と重なる | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `eigenvalues_of_V_minus/_prelude.sage`（その中で `def_hat_Vprime/_prelude.sage` の `HatSetting` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3、2s_2 = 15/4）、Y = exp(2K_1) は
  (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点 K_1 = K_2^*）の 3 つ。e(0) の符号は exp(e(0)) = X/Y と 1 の大小で確かめる。
- **浮動小数点は使わない**（ボールを使う行は下に書いた）。V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上で厳密に作る。
  ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ε・exp(ĝ(ε))・2cosh(ε̂_μ/2) は w_μ の平方根の冪として AA で厳密に書ける。
- 主張の表示との照合だけは実対数を含む exp なので、def_exp の部分和のボールで行う。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh V_minus_is_invertible
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
