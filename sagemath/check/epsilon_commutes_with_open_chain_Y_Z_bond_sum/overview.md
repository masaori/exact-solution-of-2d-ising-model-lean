# SageMath Check: epsilon_commutes_with_open_chain_Y_Z_bond_sum

## 対象

**対象ラベル**: `epsilon_commutes_with_open_chain_Y_Z_bond_sum`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_epsilon_commutes_with_open_chain_Y_Z_bond_sum`（ε は S := Σ_{m=1}^{M-1} Y_mZ_{m+1} と可換）
- 範囲: 証明の 2 文と主張、主張の後の文（S は H_1^{(-)} から境界の項を除いた部分）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 各 m ∈ {1..M_col-1} で m, m+1 ∈ {1..M_col} と `ε(Y_mZ_{m+1}) = (Y_mZ_{m+1})ε`（`epsilon_commutes_with_jordan_wigner_Y_Z_product`）、`εS = Sε`（`commuting_with_finite_sum`） | `check_chain.sage` | M_col = 2..5 で各項の可換性と、`εS = Σ_m ε(Y_mZ_{m+1}) = Σ_m (Y_mZ_{m+1})ε = Sε` を厳密に。`H_1^{(-)} = S + Y_MZ_1` も見る。対照: Σ_{m=1}^{M-1} Y_m は ε と可換でない（反可換） | **PASS** | 成り立つ |

積は `mat_mult` の成分の式（`body_product`）、和は `def_finite_sum_of_matrices` の左からの和（`body_finite_sum`）で組む。ε・Y_m・Z_m は本文の経路と Sage の `tensor_product`・`*` の経路の二通りで作って一致を確かめてから使う（共通の準備 `sagemath/_shared/pauli_sites_exact.sage`、`sagemath/_shared/minus_sector_exact.sage`）。

## 計算の帰属と範囲

- **厳密**: 成分はすべて `QQ(i)` で、浮動小数点と ℝ/ℂ への脱出はない。
- 範囲外: M_col ≥ 6。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_commutes_with_open_chain_Y_Z_bond_sum
```

実行ログは `logs/` に保存する。
