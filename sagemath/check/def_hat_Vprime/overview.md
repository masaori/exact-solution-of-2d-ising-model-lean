# SageMath Check: def_hat_Vprime

## 対象

**対象ラベル**: `def_hat_Vprime`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_definition_hat_Vprime`（X̂ := Σ_{μ∈𝓜̂} (ε̂_μ)_C(ψ̂†_μψ̂_μ̄ − ½I)、V̂' := exp(X̂)。ε̂_μ は `def_hat_epsilon` で、零モードの係数は符号つきの e(0)）

## 証明の行との対応

`check_definition.sage` の (a)〜(c)。

| 証明の行 | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| (3) の鎖 9 行（`def_hat_index_set` の 𝓜̂・𝓜̂°、`def_finite_sum_of_matrices` の r+1 の式、`def_hat_epsilon` の二つの場合、B_μ の定め方、零モードの共役添字が M_col） | (a) 鎖の隣り合う行のボールが重なり、根拠の ε̂_μ = γ(θ_μ)（μ ∈ 𝓜̂°）・ε̂_M = e(0)・M̄ = M が成り立つ。 𝓜̂ 全体の和の X̂ と、𝓜̂° の和に零モードの項 (e(0))_C(ψ̂†_Mψ̂_M − ½I) を足したものが重なる。γ(θ_M) = \|e(0)\| も確かめる | **PASS** | ボール |
| (1) の鎖（共役添字の閉性、各項が R の元、ε̂_μ ∈ ℝ） | (b) μ̄ ∈ 𝓜̂、各項が 2^M 次の正方行列 | **PASS** | 厳密 |
| (2) の鎖（`matrix_double_negation`、`exp_of_negative_is_left_inverse`、`def_invertible_elements_of_R`） | (c) V̂' exp(−X̂) = exp(−(−X̂)) exp(−X̂) = I、exp(−X̂) V̂' = I。Sage の行列の exp とも重なる | **PASS** | ボール |
| 対照 | e(0) < 0 で零モードの係数を \|e(0)\| にした X̂ は主張の X̂ と重ならない | **PASS** | ボール |

## 計算の帰属と範囲

- 共通の準備は `_prelude.sage`（この検算と `action_of_T_hat_Vprime_on_hat_psi`・`T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y`・
  `T_V_minus_eq_T_hat_Vprime`・`V_minus_eq_c_hat_Vprime` の検算が読む）。M_col = 2, 3, 4。K_2 = log 2、
  Y = exp(2K_1) ∈ {(11/10)^4（e(0) > 0）, 16（e(0) < 0）, 5/3（e(0) = 0）}。
- V^{(−)} は S = (V_1^{(−)})^{1/2}（H_1^{(−)} のスペクトル射影と Y^{1/4} の冪）と成分の式の V_2 で、数体 F = Q(ζ_{4M}, Y^{1/4}) の上で厳密に作る。
  ψ̂ の係数（√M_col と \|γ_2(θ_μ)\| を含む）は QQbar。
- **浮動小数点を使う所と理由**: ε̂_μ（μ ∈ 𝓜̂° では arccosh γ_1(θ_μ) = log(γ_1 + √(γ_1² − 1))、零モードでは e(0) = log(X/Y)）は実対数、
  V̂' = exp(X̂)・exp(−X̂) は def_exp の級数の極限で、どちらも ℝ への脱出を含む。これらだけを RealBallField・ComplexBallField（512 ビット）の
  区間で囲み、等号は区間が重なることで判定する。行列の exp の尾の上界は s^{N+1}/(N+1)!/(1 − s/(N+2))（s は成分の 2 乗和の平方根の上界）で、
  2^{−300} 未満になるまで N を伸ばす。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh def_hat_Vprime
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
