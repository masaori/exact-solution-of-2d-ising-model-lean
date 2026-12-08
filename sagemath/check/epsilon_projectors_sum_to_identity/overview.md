# SageMath Check: epsilon_projectors_sum_to_identity

## 対象

**対象ラベル**: `epsilon_projectors_sum_to_identity`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_epsilon_projectors_sum_to_identity`（P^{(+)} + P^{(-)} = I）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 成分の鎖の 10 等号 | `check_chain.sage` | 成分の鎖 (P^+ + P^-)_{kl} = (P^+)_{kl} + (P^-)_{kl} = ⋯ = I_{kl} の 10 等号を、M_col = 1..5 の全ての (k, l) で KG（QQ(i)）で厳密に。 行列は本文の定め方（def_epsilon_projectors・def_epsilon_minus_projector の成分の式）で組む。 対照: P^- を (1/2)(I + ε) に替えると和は I + ε で、I と違う。 | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: ε・P^{(±)}・Y_m・Z_m・H_1^{(±)}・D・exp の部分和は `QQ(i)`、不定元の行列と数ベクトルは `QQ(i)` 上の多項式環。
- **ℝ への脱出**: 無い。全ての比較を厳密に行う。
- 範囲外: M_col ≥ 6。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_projectors_sum_to_identity
```

実行ログは `logs/` に保存する。
