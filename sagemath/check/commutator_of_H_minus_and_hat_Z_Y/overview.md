# SageMath Check: commutator_of_H_minus_and_hat_Z_Y

## 対象

**対象ラベル**: `commutator_of_H_minus_and_hat_Z_Y`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `H_1^{(-)}`・`H_2` と整数運動量の `Ẑ_μ`・`Ŷ_μ` の交換子 (A)〜(D)
- 範囲: 証明の位相の指数積の準備、Step 1（サイトごとの交換関係と境界の二項）、Step 2（(C)(D)）、Step 3（(A)）、Step 4（(B)）の全ての鎖の行と、主張 (A)〜(D)

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| Step 1 の全ての鎖 | `check_site_commutators.sage` | 鎖の先頭の交換子を本文の交換子（`def_ad_X_matrix` の `XW - WX` を成分の式で）で、途中の行を行の式どおりに組み、隣り合う行が等しい | **PASS** | `M_col = 2..5`、QQ(i) で厳密等号 |
| 位相の指数積の準備の全ての鎖 | `check_momentum_chains.sage` | 実数の引数は `θ_μ/(2π)` を単位に `QQ` で、指数は `QQ(i)` で、位相は 1 の冪根で組み、隣り合う行が等しい | **PASS** | `M_col = 2..5`、全 μ、`l = -1..M_col+1` で厳密等号 |
| Step 2〜4 の全ての鎖と主張 (A)〜(D) | `check_momentum_chains.sage` | 行の式どおりに行列を組み、隣り合う行が等しい。主張の両辺が等しい | **PASS** | `M_col = 2..5`、全 μ、円分体 `QQ(ζ_{4M})` で厳密等号 |
| 対照 | 両ファイル | 反周期的な延長（(+) の側の `Y♭_0 := -Y_M`、`Z♭_{M+1} := -Z_1`）では境界の鎖と Step 3 の入れ替えの行が一致しない。`H_1^{(-)}` を `H_1^{(+)}` に替えると (A)・(B) が成り立たない。(A) の位相を `exp(+iθ_μ)` にした式は θ_μ ∉ {0, π} の μ で成り立たない | **PASS** | 上と同じ範囲 |

## 計算の帰属と範囲

- `Z_m`・`Y_m` は `_shared/pauli_sites_exact.sage` の `jw`（`def_jordan_wigner_Z_matrices`・`def_jordan_wigner_Y_matrices` の成分の式）で QQ(i) に作る。`H_1^{(-)}` は `_shared/minus_sector_exact.sage` の `H1_minus`、`H_2` は `_shared/transfer_matrix_factor_inverses.sage` の `H2`（いずれも本文の成分の式）。
- 整数運動量の位相 `exp(-i(jθ_μ)_C)` は 1 の冪根 `ζ_{4M}^{-4jμ}` として円分体に持つ。この表し方は Euler の公式を前提にするので、QQbar の 1 の冪根との一致と、本文の exp の部分和に尾の上界を半径として付けたボール（`body_exp_i_ball`）との重なりを別に確かめる。ℝ への脱出はこのボールの照合だけである。
- 範囲外: `M_col ≥ 6`。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh commutator_of_H_minus_and_hat_Z_Y
```

実行ログは `logs/` に保存する。
