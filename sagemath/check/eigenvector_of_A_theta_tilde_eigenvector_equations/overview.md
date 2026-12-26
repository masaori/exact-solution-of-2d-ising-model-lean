# SageMath Check: eigenvector_of_A_theta_tilde（v_{±,μ} が λ_{±,μ} に属する固有ベクトルであること）

## 対象

**対象ラベル**: `eigenvector_of_A_theta_tilde` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts`
  （ブロック `Athetatilde_004_claim_eigenvector`）
- 範囲: 証明の第 1 成分の鎖（6 行）・第 2 成分の鎖（9 行）を符号 ± の両方で、c ∈ ℂ^× 倍しても固有ベクトルであることの鎖（各成分 4 行）、v ≠ 0 の根拠（b ≠ 0）。

## チェック一覧

| ファイル | 検証内容 | ステータス | 結果 |
|---------|---------|-----------|------|
| check_eigenvector_chains.sage | ℂ を `QQ[I, g1, ar, ai, r, c]` を `I^2 + 1` で割ったものとして持ち、`a = ar + I ai`、`b = -conj(a)`（relation_of_gamma_2_theta_tilde (1)）、`r^2 = ar^2 + ai^2`（`r = |a|`）のもとで、各鎖の隣り合う行が等しいこと。`a conj(a) = r^2` を当てる行は、その関係なしでは等しくないこと（対照）。否定の対照: λ を取り違えると第 1 成分が一致しない。`b conj(b) = r^2` | PASS | 全行が厳密に一致 |

## 備考

- 浮動小数点は使っていない。
- もとの証明の Step 1（固有値が λ_{±,μ} の 2 つに限ること）の検算は、項ごと参照用ノートへ移したので `sagemath/_old/claim-items-unused-by-final-theorems/eigenvector_of_A_theta_tilde_determinant_entries/` に置いた。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh eigenvector_of_A_theta_tilde_eigenvector_equations
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
