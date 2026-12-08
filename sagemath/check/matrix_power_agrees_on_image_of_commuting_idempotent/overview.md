# SageMath Check: matrix_power_agrees_on_image_of_commuting_idempotent

## 対象

**対象ラベル**: `matrix_power_agrees_on_image_of_commuting_idempotent`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_matrix_power_agrees_on_image_of_commuting_idempotent`（射影の像の上で一致する行列の冪）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 基底の段の 2 等号と帰納の段の 16 等号 | `check_chain.sage` | 基底の段 X^0P = IP = Y^0P の 2 等号と、帰納の段 X^{k+1}P = (X^kX)P = ⋯ = Y^{k+1}P の 16 等号を、k = 0..5 で、 各行を括弧の形どおりに mat_mult の成分の式で組み、冪を def_exp (1) の A^0 := I、A^{k+1} := A^kA で組んで隣の行と厳密に比べる。 仮定 PP = P、PY = YP、XP = YP を満たす一般の組として、P は d 次の対角の射影（先頭 r 個が 1）を可逆行列 G で共役したもの、 Y := PAP + (I-P)B(I-P)、X := Y + Z(I-P) を取る（A・B・Z・G は QQ(i) の乱数。種を固定）。d = 2..4、r = 1..d-1。 帰納法の仮定の行（第 8→9 行）では、左辺の X^kP と右辺の Y^kP が一致することを先に確かめる。 対照（仮定を一つずつ外す）: X を独立にすると XP = YP を引く第 2→3 行が、Y を P と可換でなくすると PY = YP を引く第 5→6・11→12 行が崩れる。 | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: ε・P^{(±)}・Y_m・Z_m・H_1^{(±)}・D・exp の部分和は `QQ(i)`、不定元の行列と数ベクトルは `QQ(i)` 上の多項式環。
- **ℝ への脱出**: 無い。全ての比較を厳密に行う。
- 範囲外: d ≥ 5、k ≥ 6。仮定を満たす組は乱数の一組ずつである。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh matrix_power_agrees_on_image_of_commuting_idempotent
```

実行ログは `logs/` に保存する。
