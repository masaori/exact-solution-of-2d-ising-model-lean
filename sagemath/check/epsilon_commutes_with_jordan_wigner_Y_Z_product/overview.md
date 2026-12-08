# SageMath Check: epsilon_commutes_with_jordan_wigner_Y_Z_product

## 対象

**対象ラベル**: `epsilon_commutes_with_jordan_wigner_Y_Z_product`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_epsilon_commutes_with_jordan_wigner_Y_Z_product`（ε は Y_aZ_b と可換）
- 範囲: 証明の 3 行と主張

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| `εY_a = -(Y_aε)`（`epsilon_anticommutes_with_jordan_wigner_Y`）、`εZ_b = -(Z_bε)`（`epsilon_anticommutes_with_jordan_wigner_Z`）、`ε(Y_aZ_b) = (Y_aZ_b)ε`（`product_of_anticommuting_matrices_commutes`） | `check_chain.sage` | M_col = 1..5 の全ての a, b で 3 行を厳密に。対照: 片方の因子だけが ε と反可換な Y_aσ_b^x は ε と可換でない（`ε(Y_aσ_b^x) = -(Y_aσ_b^x)ε`） | **PASS** | 成り立つ |

各行は、積を `mat_mult` の成分の式（`body_product`）、符号反転を `def_matrix_negation` の成分の式（`body_negation`）で組み、隣の行と比べる。ε・Y_a・Z_b は本文の経路（`def_kronecker` の成分の式と左から掛けた積）と Sage の `tensor_product`・`*` の経路の二通りで作って一致を確かめてから使う（共通の準備 `sagemath/_shared/pauli_sites_exact.sage`）。

## 計算の帰属と範囲

- **厳密**: 成分はすべて `QQ(i)` で、浮動小数点と ℝ/ℂ への脱出はない。
- 範囲外: M_col ≥ 6。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_commutes_with_jordan_wigner_Y_Z_product
```

実行ログは `logs/` に保存する。
