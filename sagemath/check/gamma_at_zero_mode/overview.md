# SageMath Check: gamma_at_zero_mode

## 対象

**対象ラベル**: `gamma_at_zero_mode`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_gamma_at_zero_mode`（γ_1(θ_{M_col}) = γ_1(0) = cosh e(0)、γ(θ_{M_col}) = γ(0) = |e(0)|）
- 範囲: γ_1 の鎖 6 行、γ の鎖 4 行、主張

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| γ_1 の鎖 第 1 行（`integer_momentum_special_values` (1)） | `check_chains.sage` (b) | M_col = 2..12 で θ_M/π = 2M/M = 2（QQ）、exp(iθ_M) = ζ^{4M} = 1（円分体） | **PASS** | 厳密 |
| 第 2 行（定義 θ → 2π）、第 3 行（cos 2π = 1）、第 4 行（`cosine_zero` を右辺から左辺へ）、第 5 行（定義 θ → 0 を右辺から左辺へ） | `check_chains.sage` (a)・(b) | (a) QQ[c1, s1, c2s, s2s, co2pi, co0] で cos 2π = 1・cos 0 = 1 の行は、その関係のイデアルを法として一致し法なしでは異なる。(b) 具体値で cos θ_M = 1（円分体と組み込みの cos(2π)）、各行が QQ で一致 | **PASS** | 厳密 |
| 第 6 行（`gamma_at_zero_is_abs_zero_mode_energy`） | `check_chains.sage` (b) | γ_1(0) = (r + 1/r)/2（r = exp e(0) = X/Y）が QQ で一致 | **PASS** | 厳密 |
| γ の鎖 4 行（`def_gamma_theta`、直前の鎖、`def_gamma_theta` を右辺から左辺へ、`gamma_at_zero_is_abs_zero_mode_energy`） | 同上 | arccosh を def_arccosh の w = g + √(g^2 − 1) ∈ AA で持ち、w(γ_1(θ_M)) = w(γ_1(0)) = exp\|e(0)\| = max(r, 1/r)。ボールでも γ(θ_M) = \|e(0)\| | **PASS** | 厳密（AA）とボール |
| 対照 | 同上 | 零モードでない μ = M_col − 1 では γ_1(θ_μ) ≠ γ_1(0) | **PASS** | 厳密 |

## 計算の帰属と範囲

- 結合定数は `../gamma_2_theta_integer_momentum_nonzero/_prelude.sage` の `ZERO_MODE_COUPLINGS`（e(0) = 0・> 0・< 0 の三通りを含む 10 組。QQ）。
  角度は円分体 Q(ζ_{4M})、γ_1 は QQ、arccosh の w は AA。
- **ℝ への脱出**: γ(θ_M) = log w と |e(0)| = |log r| の値（実対数）は `RealBallField(200)` のボールで照合するだけに使う。厳密な根拠は AA での w の一致。
- 範囲: M_col = 2..12。

## 確かめられない行と理由

- 第 3 行の cos 2π = 1 は、本文が全実数上の cos を未整備のまま前提とする行（主張の前置きのとおり）。検算は円分体での値 exp(2πi) = 1 から作った cos を確かめるにとどまる。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh gamma_at_zero_mode
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
