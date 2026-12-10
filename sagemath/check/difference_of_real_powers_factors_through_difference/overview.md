# SageMath Check: difference_of_real_powers_factors_through_difference

## 対象

**対象ラベル**: `difference_of_real_powers_factors_through_difference`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_difference_of_real_powers_factors_through_difference`（a, b > 0 なら a^m − b^m = (a − b)S を満たす S > 0 がある）

## 証明の行との対応

`check_induction.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 帰納法の始まりの 3 行 | Π^1 a − Π^1 b = a − b = (a − b)·1 = (a − b)S（S = 1 > 0） | **PASS** |
| 帰納の段の鎖の 8 行 | a^{m+1} − b^{m+1} = (Π^m a)a − (Π^m b)b = Aa − Bb = (aA − aB) + (aB − bB) = a(A − B) + (a − b)B = a((a − b)S_m) + (a − b)B = (a − b)(aS_m) + (a − b)B = (a − b)(aS_m + B) = (a − b)S_{m+1}（m = 1..8） | **PASS** |
| 正値性の 3 行 | aS_m > 0、B > 0、S_{m+1} > 0（m = 1..8） | **PASS** |
| 否定コントロール | a < b なら a^m − b^m < 0（符号は a − b が担う） | **PASS** |

正の有理数の組 4 つと、選択則で使う底 A = 2exp(−K_2)cosh K_1・B = 2exp(K_2)sinh K_1（AA、3 つの Y）で確かめる。

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- **浮動小数点は使わない。** ε・Ẑ・Ŷ・ψ̂・n̂・Q̂_ϵ は数体 K（円分体と def_hat_fermi の係数を含む）の上の行列、V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上の行列で厳密に持つ。
  ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ϵ・sinh(ε̂_μ/2)・ϰ̂ は AA で厳密に書ける。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh difference_of_real_powers_factors_through_difference
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
