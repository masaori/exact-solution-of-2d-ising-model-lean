# SageMath Check: gamma_theta_integer_momentum_positive

## 対象

**対象ラベル**: `gamma_theta_integer_momentum_positive`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_gamma_theta_integer_momentum_positive`（零モードを除く μ ∈ M̂° で γ(θ_μ) > 0）
- 範囲: 証明の含意 2 行と主張

## 証明の行との対応

記号: g = γ_1(θ_μ)、w = g + √(g^2 − 1)（`def_arccosh` により γ(θ_μ) = arccosh g = log w）。

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 第 1 行 `γ_2(θ_μ) ≠ 0`（`gamma_2_theta_integer_momentum_nonzero`） | `check_implication_and_claim.sage` | 8 組の結合定数 × M_col = 2..8 の全 μ ∈ M̂°（224 組）で、def_gamma1_gamma2_of_theta の式から円分体で作った γ_2(θ_μ) が 0 でない | **PASS** | 厳密 |
| 第 2 行 `⟹ γ(θ_μ) > 0`（`gamma_positive_general_theta`、θ → θ_μ） | 同上 | 当てはめの中身: γ_1^2 = 1 + \|γ_2\|^2（円分体）から g > 1、w > 1、(w + 1/w)/2 = g（AA）。γ(θ_μ) = log w を囲むボールの下端が正 | **PASS** | 厳密（AA）とボール |
| 対照 | 同上 | 零モード μ = M_col（M̂° の外）で臨界点 (2,3) では γ_2(θ_M) = 0、g = 1、w = 1、γ = log 1 = 0 で狭義の不等号が成り立たない | **PASS** | 厳密 |

## 計算の帰属と範囲

- 結合定数・角度の作り方は `gamma_2_theta_integer_momentum_nonzero` の検算の準備（`../gamma_2_theta_integer_momentum_nonzero/_prelude.sage`）と同じ。
  γ_1・γ_2 は円分体 Q(ζ_{4M}) の元、g と w は AA の元として厳密に扱う。
- **ℝ への脱出**: γ(θ_μ) = log w の値（実対数）だけを `RealBallField(200)` のボールで囲む。ボールは丸めの誤差を半径に含むので、
  下端が正であれば γ(θ_μ) > 0 は確定する。

## 確かめられない行と理由

- 実数の exp・log そのもの（部分和の極限）は扱わない。`gamma_positive_general_theta` の証明そのものはその主張の検算が受け持ち、ここでは当てはめを確かめる。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh gamma_theta_integer_momentum_positive
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
