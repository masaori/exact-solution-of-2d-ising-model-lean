# SageMath Check: def_hat_number_operator

## 対象

**対象ラベル**: `def_hat_number_operator`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_definition_hat_number_operator`（n̂_μ := ψ̂†_μ ψ̂_{μ̄} の定義と、(1) 共役添字の対合）

## 証明の行との対応

`check_definition.sage`。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| (1) σ(μ) := μ̄ が M̂ から M̂ への写像であること（`def_hat_index_set` の共役添字の閉性） | (a) M_col = 2..40 の全ての μ で μ̄ ∈ M̂ | **PASS** | `ZZ` で厳密 |
| (1) σ(σ(μ)) の鎖（μ ∈ M̂° の 5 等号、零モードの 3 等号） | (a) M_col = 2..40 の全ての μ で各行の値を並べて隣と比べる。μ ∈ M̂° の第 2〜第 5 行は `ZZ[M, μ]` の多項式としても比べる | **PASS** | 厳密 |
| (1) 単射の鎖・全射の段落、n̂_μ の個数と添字が M̂ に入ること | (a) M_col = 2..40 で σ は単射かつ全射、σ(σ(ν)) = ν、\|M̂\| = M_col。自己共役の添字は μ = M_col と（偶数のとき）μ = M_col/2 だけ | **PASS** | 厳密 |
| 定義 n̂_μ = ψ̂†_μ ψ̂_{μ̄} | (b) M_col = 2, 3, 4 × e(0) の 3 つの符号で、全 μ ∈ M̂ の n̂_μ が数体の行列として定まり O でも I でもない。自己共役の添字で n̂_μ = ψ̂†_μ ψ̂_μ | **PASS** | 数体で厳密 |
| 対照 | 零モードの例外を置かない μ ↦ M_col − μ は μ = M_col で 0 ∉ M̂。(+) の側の M_col + 1 − μ は μ̄ と異なる | **PASS** | 厳密 |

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
bash sagemath/tools/run-all-checks.sh def_hat_number_operator
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
