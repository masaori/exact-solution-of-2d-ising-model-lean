# SageMath Check: odd_sector_eigenvalues_of_V_minus

## 対象

**対象ラベル**: `odd_sector_eigenvalues_of_V_minus`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_odd_sector_eigenvalues_of_V_minus`（E^{(−)} = {Λ̂_ϵ | η̂_ϵ = −1}、e(0) ≠ 0 と e(0) = 0 での書き直し）

## 証明の行との対応

`check_odd_sector_spectrum.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 準備の鎖の 7 行 | a = a·1 = a(y_iy_i^{−1}) = (ay_i)y_i^{−1} = (by_i)y_i^{−1} = b(y_iy_i^{−1}) = b·1 = b（代数的数の例） | **PASS** |
| (1) の主張 | F^{(−)} = ker(ε + I) への V^{(−)} の制限の固有多項式 = Π_{η̂_ϵ = −1}(x − Λ̂_ϵ) | **PASS** |
| (1) の ⊆ の Step 2・Step 4 | Σ_ϵ Q̂_ϵ = I、εQ̂_ϵ = Q̂_ϵε | **PASS** |
| (2) | e(0) ≠ 0 で {Λ̂ \| η̂ = −1} = {Λ̂ \| (−1)^{M−\|ϵ\|} = −1} | **PASS** |
| (3) | e(0) = 0 で {Λ̂ \| η̂ = −1} = 全ての Λ̂_ϵ | **PASS** |
| 否定コントロール | e(0) ≠ 0 で η̂ = +1 の側の値の積は制限の固有多項式と違う | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- ε・Q̂_ϵ・η̂_ϵ は数体 K の上で、V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上で厳密に持つ。ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ϵ は AA で厳密に書ける。
- 制限の固有多項式は数体 F の上で解いた C（V^{(−)}B = BC、B は ker(ε + I) の基底）から作り、QQbar へ移して比べる。準備の「ay = by、y ≠ O なら a = b」の鎖の 7 行は、代数的数の例で行ごとに確かめる。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh odd_sector_eigenvalues_of_V_minus
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
