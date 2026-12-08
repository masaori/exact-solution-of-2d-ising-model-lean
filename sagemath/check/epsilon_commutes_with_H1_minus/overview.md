# SageMath Check: epsilon_commutes_with_H1_minus

## 対象

**対象ラベル**: `epsilon_commutes_with_H1_minus`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_epsilon_commutes_with_H1_minus`（ε は H_1^{(-)} と可換）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 証明の全ての行（項ごとの可換、εS = Sε、εR = Rε、主の鎖 εH = ⋯ = Hε の 6 等号） | `check_chain.sage` | 全ての a, b で ε(Y_aZ_b) = (Y_aZ_b)ε、εS = Sε（S := Σ_{m=1}^{M-1} Y_mZ_{m+1}）、εR = Rε（R := Y_MZ_1）、 主の鎖 εH = ε(S + R) = εS + εR = Sε + εR = Sε + Rε = (S + R)ε = Hε の 6 等号を M_col = 2..5 で厳密に。 対照: 積をとらない一つの Y_1 は ε と可換でない（εY_1 = -Y_1ε）。可換になるのは Y_aZ_b の積にしたからである。 | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: ε・P^{(±)}・Y_m・Z_m・H_1^{(±)}・D・exp の部分和は `QQ(i)`、不定元の行列と数ベクトルは `QQ(i)` 上の多項式環。
- **ℝ への脱出**: 無い。全ての比較を厳密に行う。
- 範囲外: M_col ≥ 6。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_commutes_with_H1_minus
```

実行ログは `logs/` に保存する。
