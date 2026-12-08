# SageMath Check: diagonalization_of_A_theta_zero_mode_signed

## 対象

**対象ラベル**: `diagonalization_of_A_theta_zero_mode_signed`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_diagonalization_of_A_theta_zero_mode_signed`（P_0 = [[i, −i], [1, 1]]/(2√M_col)、R_0 = P_0^{-1}、A(θ_{M_col}) = P_0 D_0 P_0^{-1}、D_0 = diag(exp e(0), exp(−e(0)))）

## 証明の行との対応

一般は `check_generic_and_values.sage` の (a)、具体値は (b)。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 準備 f1〜f5 | ℚ(i) で i(−i) = (−i)i = 1、(−i)(−i) = −1、i + (−i) = 0、1 + 1 = 2 | **PASS** | 厳密 |
| 準備の A(θ_M) の表示（`gamma_at_zero_mode`、`gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy`） | (b) def_A_theta の四成分から作った A(θ_M) が [[C, iS], [−(iS), C]] | **PASS** | 厳密 |
| Step 1 の 8 成分の鎖 | (a) QQ(i)[σ, h, C, S, E_+, E_−] で各行が、2σh = 1（f6）・C ± S = E_±（f7・f8）のイデアルを法として隣と一致。P_0R_0 = R_0P_0 = I_2 は関係なしでは不成立 | **PASS** | 厳密 |
| Step 2 の 4 成分の鎖 | (a) 同じイデアルを法として各行が隣と一致し、A P_0 = P_0 D_0 | **PASS** | 厳密 |
| Step 3 | (a) A = (P_0D_0)R_0。(b) 10 組の結合定数（e(0) = 0 が 4 組、> 0 が 3 組、< 0 が 3 組）× M_col = 2..6 で A(θ_M) = P_0 D_0 P_0^{-1}、P_0^{-1} = R_0 | **PASS** | 厳密 |
| 対照 | D_0 の対角を入れ替えると (a)(b) とも不成立。e(0) < 0 では diagonalization_of_A_theta_integer_momentum の Q_M = P_A(θ_M) の第 1 列の固有値が exp(−e(0)) で、P_0 と列の順が逆 | **PASS** | 厳密 |

## 計算の帰属と範囲

- (a) は QQ(i) 上の多項式環とそのイデアル。(b) は円分体 Q(ζ_{4M})（√M_col はこの体に在り、埋め込みで正のものを取る）。浮動小数点なし。
- exp e(0) = X/Y ∈ QQ（`gamma_2_theta_integer_momentum_nonzero/_prelude.sage` の結合定数）で、C = (r + 1/r)/2、S = (r − 1/r)/2。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh diagonalization_of_A_theta_zero_mode_signed
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
