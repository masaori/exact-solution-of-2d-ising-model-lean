# SageMath Check: hat_number_operator_idempotent

## 対象

**対象ラベル**: `hat_number_operator_idempotent`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_hat_number_operator_idempotent`（(1) ψ̂†_μψ̂†_μ = O・ψ̂_{μ̄}ψ̂_{μ̄} = O、(2) ψ̂_{μ̄}ψ̂†_μ = I − n̂_μ、(3) n̂_μ^2 = n̂_μ）

## 証明の行との対応

`check_chains.sage`。

記号: D := ψ̂†_μ、P := ψ̂_{μ̄}、n := n̂_μ = DP。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| (1) の 2 本の鎖 XX + XX = [X, X]_+ = O（X ∈ {D, P}）と XX = O | M_col = 2, 3, 4 × e(0) の 3 つの符号 × 全 μ ∈ M̂ | **PASS** | 数体で厳密 |
| (2) の鎖 DP + PD = [D, P]_+ = δ_{μ̄,μ̄}I = 1_C I = I と PD = I − DP = I − n | 同上 | **PASS** | 数体で厳密 |
| (3) の鎖の 24 行（n^2 から n まで）、n ≠ O, I | 同上 | **PASS** | 数体で厳密 |
| 証明の末尾の段落（自己共役の添字） | μ̄ = μ の 15 件（零モードと M_col 偶数の μ = M_col/2）で ψ̂_μψ̂_μ = O、ψ̂_μψ̂†_μ = I − n̂_μ、n̂_μ^2 = n̂_μ | **PASS** | 数体で厳密 |
| 対照 | 自己共役でない μ で対を μ 自身に取った ψ̂†_μψ̂_μ は、12 件全てで (2) も冪等性も満たさない | **PASS** | 数体で厳密 |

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
bash sagemath/tools/run-all-checks.sh hat_number_operator_idempotent
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
