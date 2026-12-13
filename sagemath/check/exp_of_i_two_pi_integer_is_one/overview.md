# SageMath Check: exp_of_i_two_pi_integer_is_one

## 対象

**対象ラベル**: `exp_of_i_two_pi_integer_is_one` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/content/000_calculation_formulae_30_44.ts`
- ブロック: `calculation_formulae_claim_exp_of_i_two_pi_integer_is_one`（$n\in\mathbb Z$ について $\exp(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(n))_{\mathbb C})=1_{\mathbb C}$）
- 範囲: 主張と、証明の五本の鎖（準備の鎖 6 行、$n=0$ の鎖 4 行、$n\to n+1$ の鎖 9 行、$n<0$ の $u+v=0_{\mathbb C}$ の鎖 8 行、$n<0$ の $\exp(u)=1_{\mathbb C}$ の鎖 6 行）の各行

## 証明の行との対応

検算は三つの模型で組む。**引数**は exp の中の複素数を、π を不定元 `pi_` に置いた `QQ` 上の有理関数体（`ANGLE_FIELD`）の実数の対で、**形式**は exp の部分和を引数に $t$ を掛けた対で $t^{11}$ を法として、**ボール**は本文の exp（部分和の極限）の値を部分和と尾の上界で囲む 512 bit の複素ボールで持つ。$\iota_{\mathbb Z\to\mathbb R}$ は `inclusion_zz_to_rr` の定義の再帰で作る。$n\to n+1$ の鎖は $n=0..11$、$n<0$ の鎖は $m=1..12$（$n=-m$）で見る。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 準備の 1〜3 行目（$2\pi=\pi+\pi$、`real_inclusion_preserves_sum`、分配律） | 引数の対で隣と等しい | **PASS** | 厳密 |
| 準備の 4 行目（`scalar_exp_product`） | 形式の級数で $\exp(x+x)=\exp(x)\exp(x)$ | **PASS** | 厳密 |
| 準備の 5 行目（`exp_of_i_pi_is_minus_one` を 2 箇所へ） | 本文の exp の $\exp(i\pi_{\mathbb C})$ のボールが $-1$ を含む | **PASS** | ボール |
| 準備の 6 行目（`minus_one_times_minus_one_is_one_in_cc`） | `QQ` の対で $(-1_{\mathbb C})(-1_{\mathbb C})=1_{\mathbb C}$ | **PASS** | 厳密 |
| $n=0$ の 1〜3 行目（$\iota(0):=0$、`real_times_zero_is_zero`、`complex_times_zero_is_zero`） | 引数の対 | **PASS** | 厳密 |
| $n=0$ の 4 行目（`scalar_exp_zero`） | 形式の級数で $\exp(0_{\mathbb C})=1_{\mathbb C}$ | **PASS** | 厳密 |
| $n\to n+1$ の 1〜5 行目（`inclusion_zz_to_rr_of_successor`、ℝ の分配律、$x\cdot 1=x$、`real_inclusion_preserves_sum`、ℂ の分配律） | 引数の対 | **PASS** | 厳密 |
| $n\to n+1$ の 6 行目（`scalar_exp_product`） | 形式の級数 | **PASS** | 厳密 |
| $n\to n+1$ の 7 行目（帰納法の仮定）・8 行目（準備） | 主張 $n$ の左辺と $\exp(i(2\pi)_{\mathbb C})$ のボールが 1 を含み、隣の行と重なる | **PASS** | ボール |
| $n\to n+1$ の 9 行目（積の単位元） | 対で $1_{\mathbb C}1_{\mathbb C}=1_{\mathbb C}$ | **PASS** | 厳密 |
| $u+v$ の鎖 8 行（置き方、分配律、`real_inclusion_preserves_sum`、ℝ の分配律、$\iota(-m):=-\iota(m)$、$(-x)+x=0$、`real_times_zero_is_zero`、`complex_times_zero_is_zero`） | 引数の対で、$\iota(m)$ を不定元 `j` に置いた一般の形と、$m=1..12$ の定義の値の両方 | **PASS** | 厳密 |
| $\exp(u)$ の鎖の 1〜3 行目（置き方、積の単位元、$\exp(v)=1_{\mathbb C}$） | ボールの重なりと、$\exp(v)$ のボールが 1 を含む | **PASS** | ボール |
| $\exp(u)$ の鎖の 4 行目（`scalar_exp_product`）・5 行目（上の鎖）・6 行目（`scalar_exp_zero`） | 形式の級数と引数の対 | **PASS** | 厳密 |
| 主張 | $n=-12..12$ で、本文の exp の左辺のボールが 1 を含み、全ての鎖の全行のボールが隣と重なる | **PASS** | ボール |
| 否定コントロール | 準備で $2\pi$ を $\pi$ と取り違える、$n$ を半整数にする、$\iota(-m):=\iota(m)$ と符号を落とす、虚数単位を落とす、積の法則を和と取り違える、ℝ の分配律で $2\pi$ を落とす、のいずれも検出される | **PASS** | 6 件 |

確かめた等号は延べ 294 個（準備 6、$n=0$ 4、$n\to n+1$ 108、$u+v$ 104、$\exp(u)$ 72）。

## 計算の帰属と範囲

- **厳密**: 引数の模型（π を不定元にした有理関数体の対）と形式の模型。ℂ は `_shared/complex_as_real_pairs.sage` の実数の対とその和・積の定義式どおりに持ち、Sage の複素数は使わない。
- **`ℝ` への脱出（`ComplexBallField(512)`・`RealBallField(512)`）**: π と本文の exp の値（部分和の極限）だけ。$\exp(i\pi_{\mathbb C})=-1_{\mathbb C}$・帰納法の仮定・準備・$\exp(v)=1_{\mathbb C}$ の値を使う行の中身はここが担う。ボールの重なりは等号の必要条件であって証明ではない。
- 確かめられない範囲: 全ての $n\in\mathbb Z$ は確かめられないので、$n=-12..12$ で各行を見る。$u+v$ の鎖だけは $\iota(m)$ を不定元に置いた一般の形でも見る。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh exp_of_i_two_pi_integer_is_one
```

実行ログは `logs/` に保存する（2026-12-13、SageMath 10.9 で PASS）。
