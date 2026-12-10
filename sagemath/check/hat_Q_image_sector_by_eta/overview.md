# SageMath Check: hat_Q_image_sector_by_eta

## 対象

**対象ラベル**: `hat_Q_image_sector_by_eta`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_hat_Q_image_sector_by_eta`（im Q̂_ϵ ⊆ F^{(−)} ⟺ η̂_ϵ = −1、im Q̂_ϵ ⊆ F^{(+)} ⟺ η̂_ϵ = +1）

## 証明の行との対応

`check_sector_by_eta.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 準備の二つの鎖 | y = Q̂_ϵx（x は標準基底の全て）で Q̂_ϵy = Q̂_ϵ(Q̂_ϵx) = (Q̂_ϵQ̂_ϵ)x = Q̂_ϵx = y、εy = ε(Q̂_ϵy) = (εQ̂_ϵ)y = (η̂_ϵQ̂_ϵ)y = η̂_ϵ(Q̂_ϵy) = η̂_ϵy | **PASS** |
| (1)(2) の ⟸ | im Q̂_ϵ の元は εy = η̂_ϵy、η̂_ϵ = −1 で εy = (−1)y = −y、η̂_ϵ = +1 で εy = 1y = y | **PASS** |
| F^{(+)} ∩ F^{(−)} = {0} の鎖 | y_i = (εy)_i = (−y)_i = −y_i、2_C = 1_C + 1_C = (1 + 1)_C = (2)_C ≠ 0、y_i = 1y_i = … = 2^{−1}0 = 0 の 9 行（y_i = −y_i を使う前の行は任意の y_i で、使った後の行は y_i = 0 で確かめる） | **PASS** |
| (1)(2) の ⟹ | q を hat_Q_has_nonzero_fixed_column の零でない列に取り q ≠ O、Q̂_ϵq = q、εq = η̂_ϵq、εq ≠ −η̂_ϵq | **PASS** |
| 否定コントロール | εQ̂_ϵ ≠ −η̂_ϵQ̂_ϵ | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- **浮動小数点は使わない。** ε・Ẑ・Ŷ・ψ̂・n̂・Q̂_ϵ は数体 K（円分体と def_hat_fermi の係数を含む）の上の行列、V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上の行列で厳密に持つ。
  ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ϵ・sinh(ε̂_μ/2)・ϰ̂ は AA で厳密に書ける。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh hat_Q_image_sector_by_eta
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
