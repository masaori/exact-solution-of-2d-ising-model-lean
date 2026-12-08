# SageMath Check: gamma_positive_general_theta

## 対象

**対象ラベル**: `gamma_positive_general_theta`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_gamma_positive_general_theta`（一般の θ ∈ ℝ で γ_2(θ) ≠ 0 のとき γ(θ) > 0）
- 範囲: 証明の準備（g > 1、t ≥ 0、cosh t = g）、背理の鎖の 6 本の等号、主張

記号は証明のとおり g = γ_1(θ)、t = γ(θ) = arccosh(g)。
半整数運動量版の検算 `gamma_theta_tilde_mu_positive` を、角度を一般の θ に替えて写したものである。

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 準備: g > 1（`gamma1_gt_1_general_theta`） | `check_values_and_claim.sage` | 具体値で g > 1 | **PASS** | 厳密（AA） |
| 準備: cosh t = g（`arccosh_properties` (2)） | 同上 | `def_arccosh` の w := g + √(g^2 − 1) について (w + 1/w)/2 = g | **PASS** | 厳密（AA） |
| 準備: t ≥ 0（`arccosh_properties` (1)） | 同上 | t = log w を囲むボールの下端 ≥ 0 | **PASS** | ボール（ℝ への脱出） |
| 背理の鎖の 6 本の等号（準備の cosh t = g・仮定 t = 0・`def_cosh_sinh`・`real_negation_of_zero_is_zero`・`scalar_exp_zero`・ℝ の四則） | `check_generic_chain.sage` | 各行の値を不定元に置き、隣り合う行の差がその行の根拠の関係 1 本のイデアルに入ること（関係なしでは異なる対照つき） | **PASS** | 厳密 |
| 主張 | `check_values_and_claim.sage` | 仮定を満たす 48 組で t を囲むボールの下端 > 0（0 を含まない）。対照: 仮定を満たさず外した 4 組（γ_2(θ) = 0）では g = 1、w = 1、t = log 1 = 0 で狭義の不等号が成り立たない | **PASS** | 厳密＋ボール |

## 計算の帰属と範囲

- 一般の点は `QQ` 上の多項式環（浮動小数点なし）。
- 具体値は `gamma1_gt_1_general_theta` の検算の準備（`../gamma1_gt_1_general_theta/_prelude.sage`）と同じ 4 組の結合定数 × 13 個の角度 θ = 2πq から、
  仮定 γ_2(θ) ≠ 0 を満たす 48 組（外した 4 組は臨界点で θ ∈ 2πℤ の組とちょうど一致することを確かめる）。g と w は `AA` の元として厳密に扱う。
- **浮動小数点を使う箇所**: t = log w の値（実対数。ℝ への脱出）だけを `RealBallField(200)` のボールで囲む。ボールは丸めの誤差を半径に含むので、
  下端が正であれば t > 0 は確定する。

## 確かめられない行と理由

- 実数の exp・log そのもの（部分和の極限）は扱わない。`scalar_exp_zero` の当てはめは exp 0 の値を不定元に置いた関係として確かめる。
- 一般の θ ∈ ℝ のうち、具体値で確かめるのは 2π の有理数倍の角度だけである。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh gamma_positive_general_theta
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
