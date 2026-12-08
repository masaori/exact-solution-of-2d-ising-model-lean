# SageMath Check: hat_joint_eigenspace_decomposition

## 対象

**対象ラベル**: `hat_joint_eigenspace_decomposition`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_hat_joint_eigenspace_decomposition`（Q̂_ε := ∏(ε_μn̂_μ + (1−ε_μ)(I−n̂_μ)) について (1) 直交と冪等、(2) Σ Q̂_ε = I、(3) n̂_νQ̂_ε = Q̂_εn̂_ν = ε_νQ̂_ε、(4) tr Q̂_ε = 1・dim im Q̂_ε = 1）

## 証明の行との対応

`check_joint.sage`。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 冒頭の二場合の鎖（因子 = R_μ^{(ε_μ)}） | M_col = 2, 3, 4 × e(0) の 3 つの符号 × 全 μ、ε_μ = 0, 1 | **PASS** | 数体で厳密 |
| Step 0（n̂_μn̂_μ = n̂_μ の鎖、R^{(1)}R^{(0)}・R^{(0)}R^{(1)} の鎖、冪等性、和 = I、異なる添字の因子の可換性） | 同上。可換性は μ ≠ ν の全組と全ての e, e' | **PASS** | 数体で厳密 |
| Step 1・主張 (1) | 全ての ε, ε' ∈ {0,1}^{M̂} の組で Q̂_εQ̂_ε' = O（ε ≠ ε'）、Q̂_ε^2 = Q̂_ε | **PASS** | 数体で厳密 |
| Step 2・主張 (2) | Σ_ε Q̂_ε = I | **PASS** | 数体で厳密 |
| Step 3・主張 (3) | 全 ν、全 ε で n̂_νQ̂_ε = Q̂_εn̂_ν = ε_νQ̂_ε | **PASS** | 数体で厳密 |
| Step 4・主張 (4) | 2^{M_col} 個の全ての ε で tr Q̂_ε = 1、数体の上の階数 rank Q̂_ε = 1 | **PASS** | 数体で厳密 |
| 対照 | 零モードの因子を除いた積 ∏_{μ ∈ M̂°} R_μ^{(ε_μ)} は tr = 2・rank = 2 で 1 次元にならない | **PASS** | 数体で厳密 |

## 計算の帰属と範囲

- 共通の準備は `def_hat_number_operator/_prelude.sage`。Ẑ_μ・Ŷ_μ（本文の定め方の作用素。円分体 Q(ζ_{4M}) の行列）と `def_hat_fermi` の係数
  （|γ_2(θ_μ)| と √M_col は QQbar の元）を `anticommutator_of_hat_psi/_prelude.sage` から読み、全てを一つの数体 K（`number_field_elements_from_algebraics`）
  へ厳密に移して ψ̂†_μ・ψ̂_μ・n̂_μ を K の 2^{M_col} 次行列として作る。浮動小数点は使わない。
- 範囲: M_col = 2, 3, 4（偶数と奇数の両方。M_col = 2, 4 は μ = M_col/2 が自己共役の添字になる）、結合定数は Y = exp(2K_1)、Z = exp(2K_2) の有理数で
  (Y, Z) = (3/2, 3)（e(0) > 0）、(4, 3)（e(0) < 0）、(3/2, 5)（e(0) = 0。K_1 = K_2^*）の 3 組。e(0) の符号は exp(e(0)) = X/Y と 1 の大小で確かめる。
- 自己共役の添字（零モード μ = M_col と、M_col 偶数のときの μ = M_col/2）では μ̄ = μ となる。証明はここで場合を分けないので、検算は同じ行の検査がこれらの
  添字でも通ることを確かめ、その件数を別に数える。
- **ℝ への脱出**: |γ_2(θ_μ)| と √M_col（ℝ_{≥0} の平方根）。どちらも代数的数として厳密に持つ。
- 鎖の行は Sage の行列の積・和・差で組むので、結合律や分配律の行は作り方で等しい。検算が独立に確かめているのは、反交換関係・冪等性・可換性などの
  仮定を引く行と主張そのものが、本文の ψ̂ の行列で成り立つことである。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh hat_joint_eigenspace_decomposition
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
