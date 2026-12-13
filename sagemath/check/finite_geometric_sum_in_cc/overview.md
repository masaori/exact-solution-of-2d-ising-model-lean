# SageMath Check: finite_geometric_sum_in_cc

## 対象

**対象ラベル**: `finite_geometric_sum_in_cc` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/content/000_calculation_formulae_30_44.ts`
- ブロック: `calculation_formulae_claim_finite_geometric_sum_in_cc`（$r\in\mathbb C$、$r\ne 1_{\mathbb C}$、$n\in\mathbb Z_{\ge 1}$ について $1_{\mathbb C}-r\in\mathbb C^{\times}$ と $\sum_{j=1}^{n}r^j=r(1_{\mathbb C}-r^n)/(1_{\mathbb C}-r)$）
- 範囲: 主張と、証明の五本の鎖（$1_{\mathbb C}-r\ne 0_{\mathbb C}$ の背理法の鎖 6 行、$r^1=r$ の鎖 3 行、$n=1$ の鎖 7 行、分子の整理の鎖 15 行、$n\to n+1$ の鎖 9 行）の各行

## 証明の行との対応

ℂ は実数の対とその和・積の定義式どおりに持つ（`_shared/complex_as_real_pairs.sage`。符号反転は `multiply_by_minus_one` の $(-1_{\mathbb C})z$、差は `def_complex_difference`）。逆元は `multiplicative_group_of_cc` の証明の $(a,b)^{-1}=(a/(a^2+b^2),\,-b/(a^2+b^2))$、商は `def_complex_quotient` の $z\,w^{-1}$、有限和は `def_finite_sum_of_complex_numbers` の左から足す再帰、冪は `def_power_of_complex_number` の再帰で作る。一般の $r$ は $r=(a,b)$、$r^n=(p,q)$ を不定元に置いた有理関数体 `QQ(a,b,p,q)` の対で持つ。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 背理法の鎖 6 行（`complex_zero_plus_is_original`、仮定、`def_complex_difference`、和の結合律、`negation_plus_self_is_zero_in_cc`、加法の単位元） | $r=(a,b)$ の `QQ[a,b]` で、仮定 $1_{\mathbb C}-r=0_{\mathbb C}$ を成分のイデアル $(1-a,\,-b)$ で割った剰余環に課し、隣り合う行が等しく $r=1_{\mathbb C}$ に着く。仮定を使う 2 行目以外は仮定なしで成り立ち、2 行目は仮定なしでは成り立たない | **PASS** | 厳密 |
| $r^1=r$ の鎖 3 行 | 一般の $r$ の対 | **PASS** | 厳密 |
| $n=1$ の鎖 7 行（有限和の定義、$r^1=r$、積の単位元、逆元、結合律、$r^1=r$、商の定義） | 一般の $r$ の対。逆元の式が両側の逆元であることも確かめる | **PASS** | 厳密 |
| 分子の整理の鎖 15 行（差の定義、分配律、積の単位元、`complex_times_negation_is_negation_of_product_in_cc`、可換律、冪の定義、結合律、`negation_plus_self_is_zero_in_cc`、`complex_zero_plus_is_original` ほか） | $r^n$ を不定元 $(p,q)$ に置き $r^{n+1}:=r^n r$ とした一般の形と、$n=1..12$ の冪の定義の値の両方 | **PASS** | 厳密 |
| $n\to n+1$ の 1〜2 行目（有限和の定義、帰納法の仮定） | $n=1..12$ の有限和と冪の定義の値で。帰納法の仮定（主張 $n$）が成り立つことも確かめる | **PASS** | 厳密 |
| $n\to n+1$ の 3〜9 行目（商の定義、積の単位元、逆元、結合律、右からの分配律、上の分子の整理、商の定義） | $n=1..12$ の値と、$r^n$ を不定元にした一般の形の両方 | **PASS** | 厳密 |
| 主張（別の模型） | Sage のガウス有理数体上の有理関数で $z=a+ib$ と置き、$n=1..12$ で両辺が等しい | **PASS** | 厳密 |
| 主張（具体値） | $r$ を QQ の 6 個の値と 1 の冪根 $\exp(i(2\pi k/M)_{\mathbb C})$（$M=2..8$、$k=1..M-1$）の AA の対に取り、$n=1..16$ で両辺が一致 | **PASS** | 厳密（544 組） |
| 否定コントロール | $r=1_{\mathbb C}$ を許すと両辺が合わない、和を $j=0$ から取る式と取り違える、分子の 1 行目で分配律を落とす、逆元の虚部の符号を落とす、$n\to n+1$ の 1 行目で $r^n$ を足す、背理法の 2 行目を仮定なしで使う、のいずれも検出される | **PASS** | 6 件 |

## 計算の帰属と範囲

- **厳密**: 全て。成分は QQ 上の多項式環・有理関数体・剰余環と、具体値の QQ・AA（1 の冪根の実部・虚部）で持つ。
- **`ℝ` への脱出**: 無い。
- 確かめられない範囲: 帰納法の全ての $n$ は確かめられないので、具体的な $n$ は $n=1..12$ で見る。分子の整理の鎖と $n\to n+1$ の鎖の 3 行目以降は、$r^n$ を不定元に置いて全ての $n$ に通じる形でも見る。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh finite_geometric_sum_in_cc
```

実行ログは `logs/` に保存する（2026-12-13、SageMath 10.9 で PASS）。
