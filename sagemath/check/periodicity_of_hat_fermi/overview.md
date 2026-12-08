# SageMath Check: periodicity_of_hat_fermi

## 対象

**対象ラベル**: `periodicity_of_hat_fermi`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_periodicity_of_hat_fermi`（μ ∈ M̂ で γ_2(θ_μ̄) = γ_2(−θ_μ)、γ_2(−θ_μ̄) = γ_2(θ_μ)、γ_1(θ_μ̄) = γ_1(θ_μ)、γ(θ_μ̄) = γ(θ_μ)）

## 証明の行との対応

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 零モードの 4 本の鎖（`gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy`、γ_1・γ は μ̄ = μ） | μ = M_col で μ̄ = μ、γ_2(θ_M) = γ_2(−θ_M) = i sinh e(0) | **PASS** | 厳密 |
| 準備の角度の鎖（`conjugate_index_of_hat_Z_Y` (1) ほか）と、μ ∈ M̂° の各鎖の 1 行目の ν := μ̄ の置き換え（`def_hat_index_set` の閉性と対合で M_col − ν = μ） | exp(iθ_κ) = exp(−iθ_λ)·exp(2πi) を (λ, κ) = (μ, ν) と (ν, μ) で | **PASS** | 厳密 |
| γ_2・γ_1 の鎖の周期性の行（`periodicity_of_check_fermi` (1)、θ → −θ_μ, −θ_ν、k → 1） | 定義の式に exp(i(θ + 2π)) を入れた値が元の値と一致 | **PASS** | 厳密 |
| γ_1 の鎖の cos(−θ_μ) = cos θ_μ と γ の鎖（`def_gamma_theta`） | γ_1(θ_μ̄) = γ_1(θ_μ)、exp γ = arccosh の w（AA）が一致 | **PASS** | 厳密 |
| 主張 | 10 組の結合定数（臨界点 2 組と e(0) = 0 の組を含む）× M_col = 2..6 × 全 μ ∈ M̂ | **PASS** | 厳密 |
| 対照 | 共役添字を (+) の側の M_col + 1 − μ に取り違えると γ_2 の式が崩れる組がある | **PASS** | 厳密 |

## 計算の帰属と範囲

- 円分体 Q(ζ_{4M}) の中で exp(iθ_μ) = ζ^{4μ}、cos・sin は euler_formula_cos_sin の式（`gamma_2_theta_integer_momentum_nonzero/_prelude.sage`）。γ は値そのもの（実対数）ではなく exp γ = γ_1 + √(γ_1² − 1) ∈ AA で比べる。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh periodicity_of_hat_fermi
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
