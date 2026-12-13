# SageMath Check: complex_exp_of_natural_number_multiple_is_power

## 対象

**対象ラベル**: `complex_exp_of_natural_number_multiple_is_power` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/content/000_calculation_formulae_30_44.ts`
- ブロック: `calculation_formulae_claim_complex_exp_of_natural_number_multiple_is_power`（$z\in\mathbb C$、$n\in\mathbb Z_{\ge 0}$ について $\exp((\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C}\,z)=\exp(z)^n$）
- 範囲: 主張と、帰納法の二本の鎖（$n=0$ の鎖 4 行、$n\to n+1$ の鎖 7 行）の各行

## 証明の行との対応

検算は三つの模型で組む。**引数**は exp の中の複素数を $z=(a,b)$ を不定元にした `QQ[a,b]` の実数の対で、**形式**は exp の部分和 $\sum_{p=0}^{N}w^p/p!$ を $z=(at,bt)$ と置いた `QQ[a,b][t]` の対で $t^{13}$ を法として（引数の定数項が 0 なので、打ち切りなしの級数と一致する）、**ボール**は本文の exp（部分和の極限）の値を部分和と尾の上界で囲む 512 bit の複素ボールで持つ。$\iota_{\mathbb Z\to\mathbb R}$ は `inclusion_zz_to_rr` の定義の再帰で作る（`_shared/inclusion_zz_to_rr_by_definition.sage`）。$n\to n+1$ の鎖は $n=0,\dots,7$ で見る。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| $n=0$ の 1 行目 $\iota(0):=0_{\mathbb R}$ | 引数と形式で、隣の行と等しい | **PASS** | 厳密 |
| $n=0$ の 2 行目 $0_{\mathbb C}z=0_{\mathbb C}$（`complex_zero_times_is_zero`） | 引数と形式 | **PASS** | 厳密 |
| $n=0$ の 3 行目 $\exp(0_{\mathbb C})=1_{\mathbb C}$（`scalar_exp_zero`） | 形式の級数 | **PASS** | 厳密 |
| $n=0$ の 4 行目 $z^0:=1_{\mathbb C}$ | 冪の定義の再帰（`pow_tr`） | **PASS** | 厳密 |
| $n\to n+1$ の 1 行目 $\iota(n+1)=\iota(n)+1$（`inclusion_zz_to_rr_of_successor`） | `iota_zz_to_rr` の値と、引数・形式 | **PASS** | 厳密 |
| 2 行目 $(a+b)_{\mathbb C}=a_{\mathbb C}+b_{\mathbb C}$（`real_inclusion_preserves_sum`） | 引数と形式 | **PASS** | 厳密 |
| 3 行目 右からの分配律 | 引数と形式 | **PASS** | 厳密 |
| 4 行目 $1_{\mathbb C}z=z$ | 引数と形式 | **PASS** | 厳密 |
| 5 行目 $\exp(x+y)=\exp(x)\exp(y)$（`scalar_exp_product`） | 形式の級数 | **PASS** | 厳密 |
| 6 行目 帰納法の仮定 | 形式の級数で主張 $n$ の両辺が等しいことを見たうえで、隣の行と比べる | **PASS** | 厳密 |
| 7 行目 $z^{m+1}:=z^m z$ | 冪の定義の再帰 | **PASS** | 厳密 |
| 両方の鎖の全行 | 5 個の具体的な $z$ で、隣り合う行のボールが重なる | **PASS** | 300 組 |
| 否定コントロール | 最後の行の指数を 1 つ取り違える、積の法則を和と取り違える、$z^0$ を $0_{\mathbb C}$ と取り違える、$\iota(n+1)=\iota(n)$ と取り違える、分配律で $z$ を落とす、のいずれも検出される | **PASS** | 5 件 |

厳密に確かめた等号は延べ 60 個（$n=0$ の鎖 4 個と、$n=0..7$ の $n\to n+1$ の鎖 7 個ずつ）。

## 計算の帰属と範囲

- **厳密**: 引数の模型（`QQ[a,b]` の対）と形式の模型（`QQ[a,b][t]` の対を $t^{13}$ で打ち切る）。ℂ は `_shared/complex_as_real_pairs.sage` の実数の対とその和・積の定義式どおりに持ち、Sage の複素数は使わない。
- **`ℝ` への脱出（`ComplexBallField(512)`）**: 本文の exp の値（部分和の極限）だけ。ボールの重なりは等号の必要条件であって証明ではない。
- 確かめられない範囲: 帰納法の全ての $n$ は確かめられないので、$n=0..7$ で各行を見る。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh complex_exp_of_natural_number_multiple_is_power
```

実行ログは `logs/` に保存する（2026-12-13、SageMath 10.9 で PASS）。
