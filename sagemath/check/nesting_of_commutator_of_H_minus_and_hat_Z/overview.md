# SageMath Check: nesting_of_commutator_of_H_minus_and_hat_Z

## 対象

**対象ラベル**: `nesting_of_commutator_of_H_minus_and_hat_Z`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_nesting_of_commutator_of_H_minus_and_hat_Z`（`Ẑ, Ŷ` についての `n` 重交換子）
- 範囲: 証明が引く前提 (A)〜(D) と準備の `exp(-iθ)exp(iθ) = 1_C` の鎖、(h1.z)・(h1.y)・(h2.z)・(h2.y) の帰納法の基底段階と二つの帰納段階の鎖の全ての行、主張そのもの

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 前提 (A)〜(D) と準備の鎖 | `check_premises.sage` | この検算で作った `H_1^{(-)}`・`H_2`・`Ẑ_μ`・`Ŷ_μ` について (A)〜(D) が成り立つ。`exp(-iθ)exp(iθ) = 1_C` の鎖（`scalar_exp_product`・`scalar_exp_zero`）を位相の値で厳密に確かめる | **PASS** | `M_col = 2..5`、全 μ、厳密等号（exp のボールは補助） |
| 帰納法の鎖の全ての行と主張 | `check_induction_chains.sage` | `(K_1)_C`・`(K_2^*)_C` を不定元にし、各行の式どおりにスカラーを組んで本文の成分の式のスカラー倍で行列に掛ける。鎖の先頭 `C_{n+1}` は `ad^{n+1}` を直接作った値と比べ、「`= [X, C_n]`」の行は本文の交換子で作る。冪の指数の等式は各 `n` で ZZ の等式として、また QQ[n] の多項式の等式として確かめる | **PASS** | `M_col = 2..5`、全 μ、`n = 0..7` で厳密等号 |
| 対照 | `check_premises.sage` | (A) の位相の符号を逆にした式は θ_μ ∉ {0, π} の μ で一致しない。`H_1^{(-)}` を `H_1^{(+)}` に替えると (A) が成り立たない | **PASS** | 上と同じ範囲 |

## 計算の帰属と範囲

- 共通の準備は `_prelude.sage`。行列は本文の成分の式で作り、位相は 1 の冪根として円分体に持つ。
- ℝ への脱出は、位相の表し方を本文の exp の部分和のボールと照合する補助の確認だけである。
- 範囲外: `M_col ≥ 6`、`n ≥ 8`。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh nesting_of_commutator_of_H_minus_and_hat_Z
```

実行ログは `logs/` に保存する。
