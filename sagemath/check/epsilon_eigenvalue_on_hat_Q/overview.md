# SageMath Check: epsilon_eigenvalue_on_hat_Q

## 対象

**対象ラベル**: `epsilon_eigenvalue_on_hat_Q`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_epsilon_eigenvalue_on_hat_Q`（εQ̂_ϵ = η̂_ϵQ̂_ϵ、符号の反転則、η̂_ϵ = η̂_(1,…,1)(−1)^{M−|ϵ|}、ε = η̂_(1,…,1)(−1)^M Π(I − 2n̂_μ)）
- 2026-12-13: この項目は参照用ノートへ移した（(4) ε = η̂_(1,…,1)(−1)^M Π(I − 2n̂_μ) と、その証明の段。ノート `note_minus_sector_selection_rule_epsilon_eigenvalue_on_hat_Q_unused_item_parity_form`）。

## 証明の行との対応

`check_eigenvalue_and_sign.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (1) | 全 ϵ で εQ̂_ϵ = η̂_ϵQ̂_ϵ、η̂_ϵ ∈ {±1}、Q̂_ϵ ≠ O、im Q̂_ϵ の零でない元 q で εq = η̂_ϵq | **PASS** |
| (2) | ϵ_μ = 0 なら η̂_{ϵ[μ→1]} = −η̂_ϵ（全 ϵ、全 μ。自己共役の添字を含む） | **PASS** |
| (2) の冒頭と最初の鎖 | q を hat_Q_has_nonzero_fixed_column の零でない列に取り、q ≠ O、Q̂_ϵq = q、εq = ε(Q̂_ϵq) = (εQ̂_ϵ)q = (η̂_ϵQ̂_ϵ)q = η̂_ϵ(Q̂_ϵq) = η̂_ϵq の 6 項（全 ϵ） | **PASS** |
| (3) | η̂_ϵ = η̂_(1,…,1)(−1)^{M−|ϵ|} | **PASS** |
| (4) の鎖 | Σ_ϵ Q̂_ϵ = I、εQ̂_ϵ = (cP)Q̂_ϵ と、ε = εI = … = cP の 8 行 | **PASS** |
| 否定コントロール | M_col が奇数のとき (−1)^M を落とすと等号が外れる | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- **浮動小数点は使わない。** ε・Ẑ・Ŷ・ψ̂・n̂・Q̂_ϵ は数体 K（円分体と def_hat_fermi の係数を含む）の上の行列、V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上の行列で厳密に持つ。
  ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ϵ・sinh(ε̂_μ/2)・ϰ̂ は AA で厳密に書ける。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_eigenvalue_on_hat_Q
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
