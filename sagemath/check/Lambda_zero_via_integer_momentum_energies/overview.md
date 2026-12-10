# SageMath Check: Lambda_zero_via_integer_momentum_energies

## 対象

**対象ラベル**: `Lambda_zero_via_integer_momentum_energies`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_Lambda_zero_via_integer_momentum_energies`（Λ^{(0)}_{M_col} = (2 sinh 2K_2)^{M/2} exp((Σ_{μ<M} γ(θ_μ) + |e(0)|)/2)）

## 証明の行との対応

`check_lambda_zero.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| Step 1 の 3 行 | θ^{(0)}_{M,μ} = 2π(μ − 0)/M = 2πμ/M = θ_μ（円分体で exp(iθ) を比べる） | **PASS** |
| Step 2 の 4 行 | Λ^{(0)} の鎖を exp の形で: Π_μ √w(θ^{(0)}_μ) = Π_μ √w(θ_μ) = Π_{μ<M} √w(θ_μ)·√w(θ_M) = Π_{μ<M} √w(θ_μ)·√exp\|e(0)\| | **PASS** |
| 否定コントロール | e(0) < 0 では零モードを符号つきの e(0) にすると外れる | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`。
- 範囲: K_2 = log 2（Z = 4）、Y = (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0）、M_col = 2, 3, 4。
- **浮動小数点は使わない。** γ・e(0) は実対数なので exp を取った形（exp(γ(θ)) = γ_1 + √(γ_1² − 1)、exp(e(0)) = X/Y、exp(|e(0)|) = max(X/Y, Y/X)）で AA の上で厳密に比べる。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh Lambda_zero_via_integer_momentum_energies
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
