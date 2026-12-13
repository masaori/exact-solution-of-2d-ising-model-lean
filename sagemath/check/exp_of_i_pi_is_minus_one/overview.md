# SageMath Check: exp_of_i_pi_is_minus_one

## 対象

**対象ラベル**: `exp_of_i_pi_is_minus_one` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/content/000_calculation_formulae_30_44.ts`
- ブロック: `calculation_formulae_claim_exp_of_i_pi_is_minus_one`（$\exp(i\pi_{\mathbb C})=-1_{\mathbb C}$）
- 範囲: 主張と、証明の鎖 5 行

## 証明の行との対応

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 1 行目 Euler の公式（$\theta\to\pi$。`real_cos_sin_and_pi_used_without_proof`） | 本文の exp（部分和の極限）の $\exp(i\pi_{\mathbb C})$ を部分和と尾の上界で囲むボールと、Arb の $\cos\pi$・$\sin\pi$ のボールで作った $(\cos\pi)_{\mathbb C}+i(\sin\pi)_{\mathbb C}$ が重なる | **PASS** | ボール |
| 2 行目 $\cos\pi=-1$ | $\cos\pi$・$\sin\pi$ を不定元 $c$・$s$ に置いた `QQ[c,s]` の対で、2 行目が 1 行目の $c\to-1$ の代入そのものであること。値は SR の記号計算で $\cos\pi=-1$ | **PASS** | 厳密 |
| 3 行目 $\sin\pi=0$ | 同じく $s\to 0$ の代入。値は SR で $\sin\pi=0$ | **PASS** | 厳密 |
| 4 行目 $i\,0_{\mathbb C}=0_{\mathbb C}$（`complex_times_zero_is_zero`） | 一般の $z=(x,y)$ で $z\,0_{\mathbb C}=0_{\mathbb C}$ と、行の値の一致 | **PASS** | 厳密 |
| 5 行目 $0_{\mathbb C}$ は和の単位元 | 一般の $z$ で $z+0_{\mathbb C}=z$ と、行の値の一致 | **PASS** | 厳密 |
| 主張 | 本文の exp の $\exp(i\pi_{\mathbb C})$ のボールが $-1$ を含み、鎖の全行のボールが隣と重なる | **PASS** | ボール |
| 否定コントロール | $\cos\pi=1$ と取り違える、$\sin\pi=1$ と取り違える、Euler の公式を $\theta\to\pi/2$ で使う、虚数単位を落として $\exp(\pi_{\mathbb C})$ にする、和の単位元を $1_{\mathbb C}$ と取り違える、のいずれも検出される | **PASS** | 5 件 |

## 計算の帰属と範囲

- **厳密**: 2〜5 行目（`QQ[c,s]` と `QQ[x,y]` の実数の対。ℂ は `_shared/complex_as_real_pairs.sage` の定義式どおり）と、$\cos\pi=-1$・$\sin\pi=0$ の値（SR）。
- **`ℝ` への脱出（`ComplexBallField(512)`・`RealBallField(512)`）**: 1 行目と主張。exp・cos・sin・π の値は極限を含むのでボールで持つ。ボールの重なりは等号の必要条件であって証明ではない。
- 本文は Euler の公式と $\cos\pi$・$\sin\pi$ の値を証明せずに持ち込む（`real_cos_sin_and_pi_used_without_proof`）。この検算はそれらの値が標準の値と一致することを確かめるだけで、証明しない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh exp_of_i_pi_is_minus_one
```

実行ログは `logs/` に保存する（2026-12-13、SageMath 10.9 で PASS）。
