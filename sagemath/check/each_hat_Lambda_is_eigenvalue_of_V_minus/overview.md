# SageMath Check: each_hat_Lambda_is_eigenvalue_of_V_minus

## 対象

**対象ラベル**: `each_hat_Lambda_is_eigenvalue_of_V_minus`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_each_hat_Lambda_is_eigenvalue_of_V_minus`（各 ϵ で Q̂_ϵq = q、V^{(−)}q = (Λ̂_ϵ)_C q を満たす q ≠ O がある）

## 証明の行との対応

`check_eigenvector_in_image.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 冒頭（q の取り方） | hat_Q_has_nonzero_fixed_column の零でない列 q = Q̂_ϵe_j で q ≠ O、Q̂_ϵq = q（厳密） | **PASS** |
| 鎖 | V^{(−)}q = (Λ̂_ϵ)_C q（ボール） | **PASS** |
| 否定コントロール | 零モードの成分を入れ替えて値が変わる ϵ' の Λ̂_{ϵ'} では成り立たない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- ε・Q̂_ϵ・η̂_ϵ は数体 K の上で、V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上で厳密に持つ。ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ϵ は AA で厳密に書ける。
- **ボールを使う所と理由**: Q̂_ϵ の体 K と V^{(−)} の体 F が違うので、V^{(−)}q と Λ̂_ϵq の比較だけを ComplexBallField（512 ビット）で行い、等号は区間が重なることで判定する（eigenvalues_of_V_minus の検算と同じ扱い）。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh each_hat_Lambda_is_eigenvalue_of_V_minus
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
