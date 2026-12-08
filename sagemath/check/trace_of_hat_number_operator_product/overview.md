# SageMath Check: trace_of_hat_number_operator_product

## 対象

**対象ラベル**: `trace_of_hat_number_operator_product`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_trace_of_hat_number_operator_product`（相異なる μ_1..μ_k ∈ M̂ と e_j ∈ {0,1} で tr(R_{μ_1}^{(e_1)}⋯R_{μ_k}^{(e_k)}) = 2^{M_col−k}（R^{(1)} = n̂、R^{(0)} = I − n̂））

## 証明の行との対応

`check_trace.sage`。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 基底段階 tr(I) = 2^{M_col} | M_col = 2, 3, 4 × e(0) の 3 つの符号 | **PASS** | 厳密 |
| 帰納段階の準備 1（最後の因子を分ける） | 積を左から掛けて作り、最後の因子を除いた積 P を保持する | **PASS** | 数体で厳密 |
| 準備 2（ψ̂_{μ̄_k} P = P ψ̂_{μ̄_k}） | 下の全ての列の全ての段 | **PASS** | 数体で厳密 |
| 準備 3 の鎖の 11 行、tr(P n̂_{μ_k}) の鎖の 9 行、tr(P n̂_{μ_k}) = 2_C^{-1} tr(P)、e_k = 0, 1 の二場合と最後の鎖 | 同上 | **PASS** | 数体で厳密 |
| 主張 | M_col = 2, 3 は全ての順序の相異なる添字の列、M_col = 4 は全ての部分集合の昇順と降順の列、全ての e で tr = 2^{M_col−k}（計 735 件）。最後の因子が自己共役の添字の段 342 件を含む | **PASS** | 数体で厳密 |
| 対照 | 添字が重なる tr(n̂_μ(I − n̂_μ)) は 2^{M_col−2} にならない（相異なる添字の仮定が要る） | **PASS** | 数体で厳密 |

範囲外: M_col = 4 の昇順・降順以外の順序の列。M_col = 2, 3 で全ての順序を確かめ、帰納段階の各行は M_col = 4 でも全ての段で確かめている。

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
bash sagemath/tools/run-all-checks.sh trace_of_hat_number_operator_product
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
