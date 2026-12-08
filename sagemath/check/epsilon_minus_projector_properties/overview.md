# SageMath Check: epsilon_minus_projector_properties

## 対象

**対象ラベル**: `epsilon_minus_projector_properties`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_epsilon_minus_projector_properties`（P^{(-)} の性質（冪等、像が F^{(-)}））

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| (1) の 19 等号、(2) の (⊆) の二つの鎖と (⊇) の鎖 | `check_chain.sage` | (1) の鎖 (P^-)^2 = P^-P^- = ⋯ = P^- の 19 等号、(2) の (⊆) の二つの鎖（P^-y = y の 4 等号と εy = ⋯ = -y の 16 等号）、 (⊇) の鎖 P^-f = ⋯ = f の 11 等号を、各行の括弧の形どおりに本文の定め方（mat_mult・def_matrix_sum・def_matrix_difference・ def_matrix_negation・def_matrix_scalar_multiple の成分の式）で組み、隣の行と厳密に比べる。M_col = 1..4。 (⊆) の x は成分を不定元に置いた一般の数ベクトル、(⊇) の f は F^(-) を張る f_k := e_k - εe_k の全部。 対照: (⊇) の f を εf = f の数ベクトルに替えると第 4→5 行（仮定 εf = -f を引く行）だけが崩れる。 | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: ε・P^{(±)}・Y_m・Z_m・H_1^{(±)}・D・exp の部分和は `QQ(i)`、不定元の行列と数ベクトルは `QQ(i)` 上の多項式環。
- **ℝ への脱出**: 無い。全ての比較を厳密に行う。
- 範囲外: M_col ≥ 5。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_minus_projector_properties
```

実行ログは `logs/` に保存する。
