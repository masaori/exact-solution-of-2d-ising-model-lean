# SageMath Check: anticommutator_of_hat_psi

## 対象

**対象ラベル**: `anticommutator_of_hat_psi`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_anticommutator_of_hat_psi`（μ, ν ∈ M̂ で [ψ̂†_μ, ψ̂†_ν]_+ = 0、[ψ̂†_μ, ψ̂_ν]_+ = δ_{ν,μ̄} I、[ψ̂_μ, ψ̂_ν]_+ = 0）

## 証明の行との対応

`check_coefficients_and_matrices.sage` の (a)(b)(c)。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 準備 1・準備 2 が引く `anticommutator_of_hat_Z_Y` | (a) M_col = 2, 3, 4 の全 μ, ν ∈ M̂ で、本文の定め方の Ẑ・Ŷ（円分体の行列）が 3 式と [Ŷ_μ, Ẑ_ν]_+ = O を満たす | **PASS** | 厳密 |
| 準備 5 場合 (a) の鎖（`periodicity_of_hat_fermi`、`relation_of_gamma_2_general_theta` (1)(2)） | (b) 4 組の結合定数（e(0) > 0、< 0、= 0、臨界点）× M_col = 2..6 × 全 μ ∈ M̂°（ν = μ̄。M_col 偶数の μ = M_col/2 を含む）で a_ν = b_μ、b_ν = a_μ、r_ν = r_μ、b_μ b_ν = −ρ²、tt = 4M_col、係数の 3 つの積 | **PASS** | 厳密 |
| 準備 5 場合 (b) の 3 本の鎖 | (b) μ = ν = M_col で u^−u^− = u^+u^+ = −(tt)^{-1}、u^−u^+ = (tt)^{-1} | **PASS** | 厳密 |
| 準備 5 の和の鎖 | (b) hh = (tt)^{-1}、u^−u^− + hh = u^+u^+ + hh = 0、(u^−u^+ + hh)·2M_col = 1 | **PASS** | 厳密 |
| 主張（第 1〜3 式） | (c) 3 組の結合定数 × M_col = 2, 3 で、def_hat_fermi どおりに作った ψ̂ の 2^M 次行列の全 μ, ν の反交換子 | **PASS** | 厳密 |
| 対照 | 共役添字を M_col + 1 − μ に取り違えると第 2 式が崩れる組がある | **PASS** | 厳密 |

## 計算の帰属と範囲

- Ẑ_μ・Ŷ_μ は `T_V_minus_hat_Z_Y/integer_momentum_operators.sage`（本文の定め方）を円分体 Q(ζ_{4M}) の行列にしたもの。
- 係数の |γ_2(θ_μ)| = √(γ_2 conj γ_2) と √M_col は QQbar の元。浮動小数点なし。
- 準備 2〜4 の行列と ℂ の一般の等式は (+) の側の `anticommutator_of_check_psi` と同じで、その検算が受け持つ。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh anticommutator_of_hat_psi
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
