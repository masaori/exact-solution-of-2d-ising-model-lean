# SageMath Check: commutation_V_minus_hat_psi

## 対象

**対象ラベル**: `commutation_V_minus_hat_psi`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_commutation_V_minus_hat_psi`（μ ∈ M̂ で T_{(V^{(−)})}(ψ̂†_μ) = exp(ε̂_μ) ψ̂†_μ、T_{(V^{(−)})}(ψ̂_μ) = exp(−ε̂_μ) ψ̂_μ。ε̂_μ = γ(θ_μ)（μ ∈ M̂°）、e(0)（μ = M_col）

## 証明の行との対応

`check_action_and_eigen.sage` の (i)(ii)(iii)。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 本体の鎖の第 1〜3 行（`def_hat_fermi`、準備 3 の `T_V_minus_is_conjugation`・`linearity_of_T`、`T_V_minus_hat_Z_Y`） | (i) V^{(−)} を実の行列として作り、V Ẑ_μ V^{-1}・V Ŷ_μ V^{-1} が (Ẑ_μ, Ŷ_μ) A(θ_μ) の成分に等しい（全 μ ∈ M̂） | **PASS** | 厳密 |
| 準備 4（`diagonalization_of_A_theta_integer_momentum`、`diagonalization_of_A_theta_zero_mode_signed`） | (ii) P̂_μ の 2 列が A(θ_μ) の固有値 exp(±ε̂_μ) の固有ベクトル。exp γ(θ_μ) = γ_1 + \|γ_2\| | **PASS** | 厳密 |
| 準備 4 の非零モードの逆元 | (ii) det P̂_μ ≠ 0、h_μ = (det P̂_μ)⁻¹ adj P̂_μ の両側逆元、P̂_μ⁻¹ = P̂_μ⁻¹ I = P̂_μ⁻¹(P̂_μ h_μ) = (P̂_μ⁻¹P̂_μ)h_μ = I h_μ = h_μ を各段で照合 | **PASS** | 厳密 |
| 本体の鎖の残りと主張 | (iii) 零モードは F の行列で直接、M_col = 2, 3 は全 μ を QQbar の行列で直接 | **PASS** | 厳密 |
| 対照 | e(0) < 0 で零モードに Q_M = P_A(θ_M) の列を使うと固有値が exp(−e(0)) になり、符号つきの主張と異なる | **PASS** | 厳密 |

## 計算の帰属と範囲

- M_col = 2, 3, 4。K_2 = log 2、Y = exp(2K_1) ∈ {(11/10)^4（e(0) > 0）, 16（e(0) < 0）, 5/3（e(0) = 0）}。
- S = (V_1^{(−)})^{1/2} は H_1^{(−)} のスペクトル射影と y = Y^{1/4} の冪で、V_2 は成分の式で作る（`_shared/row_configurations.sage`）。数体 F = Q(ζ_{4M}, y) の上で厳密。
- 係数の \|γ_2\| と exp γ = arccosh の w は QQbar・AA の元。浮動小数点なし。
- 準備 1〜3（組と 2×2 行列の積の結合律と T の線型性）は (+) の側の `commutation_V_plus_check_psi` と同じ式で、その検算が受け持つ。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh commutation_V_minus_hat_psi
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
