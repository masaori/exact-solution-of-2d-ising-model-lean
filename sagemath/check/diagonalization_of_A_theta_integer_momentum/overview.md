# SageMath Check: diagonalization_of_A_theta_integer_momentum

## 対象

**対象ラベル**: `diagonalization_of_A_theta_integer_momentum`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_diagonalization_of_A_theta_integer_momentum`（μ ∈ M̂ で Q_μ = P_A(θ_μ) または I_2 が A(θ_μ) を対角化する。γ_2(θ_μ) = 0 は μ = M_col かつ e(0) = 0 のときに限る）
- 範囲: 最後の文の同値、γ_2 ≠ 0 の場合の可逆性と鎖 3 行、γ_2 = 0 の場合の可逆性と鎖 6 行、主張

## 証明の行との対応

一般は `check_cases_and_claim.sage` の (a)、具体値は (b)。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| 最後の文（`gamma_2_theta_integer_momentum_nonzero`、`gamma_2_at_zero_mode_nonzero_iff`） | (b) 6 組の結合定数（e(0) = 0 が 2 組）× M_col = 2..6 × μ ∈ M̂（120 組）で、γ_2(θ_μ) = 0 ⟺ (μ = M_col かつ e(0) = 0) の真偽が一致 | **PASS** | 厳密 |
| γ_2 ≠ 0: det P_A ≠ 0 で Q_μ は可逆（`diagonalization_P_D_general_theta`） | (b) P_A(θ_μ) を定義どおり QQbar で作り、det P_A = −\|γ_2\|/(2M_col γ_2(−θ_μ)) ≠ 0、P_A P_A^{-1} = I_2 | **PASS** | 厳密 |
| γ_2 ≠ 0 の鎖 第 1 行（`diagonalization_P_D_general_theta`）・第 2 行（D_A の定義）・第 3 行（`lambda_eq_exp_gamma_general_theta`） | (b) def_A_theta の四成分から作った A(θ_μ) = P_A diag(λ_+, λ_−) P_A^{-1}、λ_± = γ_1 ± \|γ_2\| = w, 1/w（w = exp γ(θ_μ)、AA）、A = Q_μ diag(w, 1/w) Q_μ^{-1} | **PASS** | 厳密 |
| γ_2 = 0: Q_μ = I_2 は自分自身の逆元 | (a) I_2 I_2 = I_2。(b) 同じ | **PASS** | 厳密 |
| γ_2 = 0 の鎖 6 行（Q_μ = I_2・γ = 0、`real_negation_of_zero_is_zero`、`scalar_exp_zero`、単位行列の定義、`identity_matrix_is_right_unit_of_mat_mult`、`A_theta_zero_mode_identity_when_zero_mode_energy_vanishes`） | (a) exp γ・exp(−γ)・exp 0・exp(−0) を不定元に置いた 2×2 行列で、各行の根拠の関係のイデアルを法として成分ごとに一致し法なしでは異なる。(b) 該当する 10 組で w = 1、I_2 diag(1, 1) I_2 = I_2 = A(θ_μ) | **PASS** | 厳密 |
| 対照 | (b) γ_2 = 0 の組では γ_2(−θ_μ) = 0 で P_A の分母が 0（場合分けが要る）。γ_2 ≠ 0 の組で D_A の対角成分を入れ替えると A と一致しない | **PASS** | 厳密 |

## 計算の帰属と範囲

- 一般の点は QQ 上の多項式環。浮動小数点なし。
- 具体値は (Y, Z) ∈ {(2,3), (3/2,5), (3/2,3), (101/100,7), (4,3), (50,21/20)}（最初の 2 組が e(0) = 0）、M_col = 2..6。γ_1・γ_2 は円分体 Q(ζ_{4M})、
  |γ_2| = √(γ_2 conj γ_2) と √M_col と P_A は QQbar、exp γ = w = γ_1 + √(γ_1^2 − 1) は AA の元として厳密に扱う。
- ℝ への脱出は結合定数を exp の値で選ぶことだけ。γ の値そのもの（実対数）は計算せず、exp(±γ) を w, 1/w で扱う。

## 確かめられない行と理由

- `diagonalization_P_D_general_theta`・`lambda_eq_exp_gamma_general_theta` の一般の証明はそれぞれの検算が受け持ち、ここでは θ → θ_μ の当てはめを確かめる。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh diagonalization_of_A_theta_integer_momentum
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
