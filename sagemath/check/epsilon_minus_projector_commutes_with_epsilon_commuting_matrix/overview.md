# SageMath Check: epsilon_minus_projector_commutes_with_epsilon_commuting_matrix

## 対象

**対象ラベル**: `epsilon_minus_projector_commutes_with_epsilon_commuting_matrix`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_epsilon_minus_projector_commutes_with_epsilon_commuting_matrix`（ε と可換な行列は P^{(-)} とも可換）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 鎖 P^{(-)}X = ⋯ = XP^{(-)} の 13 等号 | `check_chain.sage` | 鎖 P^-X = ((1/2)(I - ε))X = ⋯ = XP^- の 13 等号を、各行の括弧の形どおりに本文の定め方（mat_mult・def_matrix_sum・ def_matrix_difference・def_matrix_negation・def_matrix_scalar_multiple の成分の式）で組んで隣の行と厳密に比べる。 仮定 εX = Xε を満たす一般の X として X := Y + εYε を取る。M_col = 2 は Y の成分を不定元に、M_col = 3, 4 は QQ(i) の乱数（種を固定）。 対照: 仮定を外した X（Y そのもの）では第 6→7 行（仮定を引く行）だけが崩れる。 | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: ε・P^{(±)}・Y_m・Z_m・H_1^{(±)}・D・exp の部分和は `QQ(i)`、不定元の行列と数ベクトルは `QQ(i)` 上の多項式環。
- **ℝ への脱出**: 無い。全ての比較を厳密に行う。
- 範囲外: M_col ≥ 5。M_col = 3, 4 は乱数の一組だけである（M_col = 2 は成分を不定元に置いた一般の X）。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_minus_projector_commutes_with_epsilon_commuting_matrix
```

実行ログは `logs/` に保存する。
