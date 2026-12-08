# SageMath Check: gamma_2_theta_integer_momentum_nonzero

## 対象

**対象ラベル**: `gamma_2_theta_integer_momentum_nonzero`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_gamma_2_theta_integer_momentum_nonzero`（零モードを除く μ ∈ M̂° = {1,…,M_col − 1} と K_1, K_2 > 0 で γ_2(θ_μ) ≠ 0。θ_μ = 2πμ/M_col）
- 範囲: Step 0 の正値性 6 行、Step 1 の成分の鎖 4 行・逆元の鎖 13 行・背理の鎖 3 行・`a w = 0 ⟺ w = 0` の鎖 6 行と 3 行・`c_1cos θ − s_1c_2 = 0 ⟺ c_1cos θ = s_1c_2` の鎖 8 行と 3 行・`−sin θ = 0 ⟺ sin θ = 0` の鎖 3 行と 2 行・同値の鎖 6 行、Step 2 の同値の鎖 4 行と「k が偶数なら μ ∉ M̂°」の含意 4 行、Step 3 の鎖 3 行、Step 4 の鎖 4 行と矛盾の鎖 3 行、主張そのもの

Step 0 と Step 1 は半整数運動量の `gamma_2_theta_tilde_nonzero` の証明と一字一句同じ（θ を一般の実数で扱う）なので、その検算の `check_step0_positivity.sage`・`check_step1_generic.sage` を写して使う。

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| Step 0: `K_1^*, K_2^* > 0`、`c_1, s_1, c_2, s_2^* > 0` | `check_step0_positivity.sage` | 8 組の結合定数で、`0 < tanh K_i < 1`・`exp(2K_i^*) > 1`・各略記が正であること。`tanh K_2^* = exp(−2K_2)` の照合 | **PASS** | 厳密（QQ） |
| Step 1 準備: w(θ) の成分の鎖 4 行 | `check_step1_generic.sage` | ℂ を実数の対で持ち、三か所の積・二か所の積・和を一行ずつ | **PASS** | 厳密 |
| 逆元の鎖 13 行 | 同上 | `exp(iθ)`・`exp(−iθ)`・`exp(iθ+(−iθ))` を独立な不定元に置いた QQ(i) 上の多項式で、各行の根拠の関係（`e f = g`、`g = 1`、`s t = 1`）だけを法として隣の行と一致し、法なしでは一致しない。`(0,1)(0,1) = (−1,0)` などは実数の対の積で | **PASS** | 厳密 |
| 背理の鎖、`a w = 0 ⟺ w = 0` の二つの鎖 | 同上 | a, b, w を不定元にし、関係 `a b = 1` を法として | **PASS** | 厳密 |
| `c_1cos θ − s_1c_2 = 0 ⟺ c_1cos θ = s_1c_2` の二つの鎖、`−sin θ = 0 ⟺ sin θ = 0` の二つの鎖 | 同上 | 多項式環で各行を持ち、仮定の行は仮定の式のイデアルを法として一致し法なしでは異なる | **PASS** | 厳密 |
| 同値の鎖 第 1 行 `γ_2 = a w` | `check_step4_and_claim.sage` | 円分体で `γ_2 = a w` を全組で。さらに `_shared/defs.sage` の記号式の `A_theta(θ)` の (1,2) 成分（K_1 = (1/2)log Y などを代入）を QQbar へ移したものと、本文の a・w から作った積が一致（3 組の結合定数、M_col = 2..6 の全 μ ∈ M̂°） | **PASS** | 厳密 |
| 同値の鎖 第 2〜6 行 | `check_step1_generic.sage`・`check_step4_and_claim.sage` | 恒等式は一般の点で。具体値で `γ_2 = 0`・`w = 0`・連立条件の真偽が全組で一致 | **PASS** | 厳密 |
| Step 2 同値の鎖 4 行（`sin t = 0 ⟺ ∃k: t = kπ`、`def_theta_integer_momentum`、π で割る、M_col 倍） | `check_step2_step3_exhaustive.sage` | M_col = 2..40 の全 μ ∈ M̂° で五つの式の真偽が一致し不一致 0 件。sin は円分体（組み込みの sin・cos とも照合）、∃k の行は記号式・QQ・ZZ の等式で別々に判定 | **PASS** | 厳密 |
| Step 2「k = 2l なら μ ∉ M̂°」の含意 4 行（代入と結合律、零因子なし、`lM ≤ 0` か `≥ M`、`def_hat_index_set`） | 同上 | M_col = 2..40 の全 μ ∈ M̂° と l = −20..20 で各含意が成り立ち、`2μ = 2lM` となる組が無いこと。sin θ_μ = 0 となる組（M_col 偶数で μ = M_col/2 だけ）で k = 1 が奇数 | **PASS** | 厳密 |
| Step 3 の鎖 3 行 | 同上 | `cos θ_μ = cos(kπ) = (−1)^k = −1`（円分体と QQbar）、`cos(kπ) = (−1)^k`（k = −9..9） | **PASS** | 厳密 |
| Step 4 の鎖 4 行と矛盾の鎖 3 行 | `check_step4_and_claim.sage` | sin θ_μ = 0 の組で `c_1 cos θ_μ = c_1·(−1) = (−1)·c_1 = −c_1`、各結合定数で `0 < s_1c_2`・`−c_1 < 0` | **PASS** | 厳密 |
| 主張 | 同上 | M_col = 2..16 の全 μ ∈ M̂° と 8 組の結合定数（臨界点 (Y,Z) = (2,3), (3,2) を含む）で γ_2(θ_μ) ≠ 0 | **PASS** | 厳密 |
| 対照 | `check_step2_step3_exhaustive.sage`・`check_step4_and_claim.sage` | 零モード μ = M_col では sin θ_M = 0 で k = 2 が偶数、cos θ_M = 1、μ = 1·M_col ∉ M̂°。臨界点 (2,3) では γ_2(θ_M) = 0、(4,3) では ≠ 0（主張が M̂° に限られることが効いている） | **PASS** | 厳密 |

## 計算の帰属と範囲

- 結合定数は `Y = exp(2K_1)`・`Z = exp(2K_2)` を QQ_{>1} の有理数に取る。`def_cosh_sinh` と `def_second_dual_coupling_constant` から
  `c_1, s_1, c_2, s_2^*` はすべて QQ の元になる。ℝ への脱出は `K_i = (1/2) log Y` などの選び方だけで、検算は実対数を計算しない。
- 角度 θ_μ = 2πμ/M_col は円分体 Q(ζ_{4M}) の中で `exp(iθ_μ) = ζ_{4M}^{4μ}` として持ち、cos・sin は
  `euler_formula_cos_sin` の式で作る。Sage 組み込みの sin・cos（QQbar）とも照合した。浮動小数点は使っていない。
  `γ_2 = a w` の別の作り方との照合だけは `_shared/defs.sage` の記号式を Maxima の `exponentialize` と `simplify_full` で代数的数へ移す（記号式の簡約に頼る行）。
- 範囲: 結合定数 (Y, Z) ∈ {(2,3), (3,2), (4,3), (3/2,5), (9,9/8), (5/4,5/4), (101/100,7), (50,21/20)}。Step 2・Step 3 は M_col = 2..40、主張は M_col = 2..16。

## 確かめられない行と理由

- Step 2 の第 1 行の `sin t = 0 ⟺ ∃k ∈ ℤ: t = kπ` と Step 3 の `cos(kπ) = (−1)^k` は、全実数上の cos・sin が本文に未整備なので
  ラベルを引けない（`gamma_2_theta_tilde_nonzero` の同じ行と同じ扱い）。検算は具体の角度での当てはめを確かめるにとどまる。
- Step 1 の逆元の鎖は `exp(iθ)` の値を使わず、`scalar_exp_product`・`scalar_exp_zero` が与える関係だけを法として確かめる。exp そのもの（部分和の極限）は扱わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh gamma_2_theta_integer_momentum_nonzero
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
