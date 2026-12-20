# SageMath Check: gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy

## 対象

**対象ラベル**: `gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy`（γ_2(±θ_{M_col}) = i (sinh e(0))_C）

## 証明の行との対応

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 準備: cos θ_M = 1、sin θ_M = 0、exp(±iθ_M) = 1 | 円分体 Q(ζ_{4M}) で exp(iθ_M) = ζ^{4M} = 1、cos・sin を euler_formula_cos_sin の式で作って 1・0 | **PASS** | 厳密 |
| 準備の実数の鎖（`duality_c2_star_eq_s2_star_c2`、`def_indexed_hyperbolic_abbreviations`、`sinh_addition_formula`、`def_zero_mode_energy`） | 10 組の結合定数（e(0) = 0 が 4 組、> 0 が 3 組、< 0 が 3 組）で各行の値が隣と等しく、c_2^* = s_2^* c_2、最後が (r − 1/r)/2（r = exp e(0) = X/Y） | **PASS** | 厳密 |
| (1) の鎖 | 定義どおりの γ_2(θ_M) と、位相・cos・sin を代入した行、複素数の積の結合律を適用した行、実数の鎖を入れた行が等しく i sinh e(0) に着く（M_col = 2..6） | **PASS** | 厳密 |
| (2) の鎖の第 2・3 行（`i_times_negated_real_is_negation_of_i_times`、`negative_i_times_complex_is_negation_of_i_times` を右辺から左辺へ） | QQ(i)[θ] で i(−θ) = −(iθ) = (−i)θ（対照: iθ とは異なる）。円分体で exp(i(−θ_M)) と exp((−i)θ_M) の値が一致（M_col = 2..6） | **PASS** | 厳密 |
| (2) の鎖 | 定義どおりの γ_2(−θ_M)（exp(−iθ_M)、cos(−θ_M)、sin(−θ_M)）が i sinh e(0) | **PASS** | 厳密 |
| 対照 | e(0) ≠ 0 では −i sinh e(0) と異なる。μ = 1（M_col = 4）の γ_2(θ_1) は i sinh e(0) と異なる | **PASS** | 厳密 |

## 計算の帰属と範囲

- 結合定数は Y = exp(2K_1)、Z = exp(2K_2) を有理数に取る（`gamma_2_theta_integer_momentum_nonzero/_prelude.sage`）。c_1, s_1, c_2, c_2^*, s_2^*, exp e(0) はすべて QQ の元。
- ℝ への脱出は結合定数を exp の値で選ぶことだけ。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
