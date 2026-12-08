# SageMath Check: integer_momentum_special_values

## 対象

**対象ラベル**: `integer_momentum_special_values`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_integer_momentum_special_values`（θ_M = 2π、M = 2m なら θ_m = π、exp(∓i(j_R θ_M)_C) = 1_C）
- 範囲: (1) の 4 等号、(2) の 6 等号、(3) の準備 2 等号・第一の式の 2 等号・指数の鎖の 7 等号・第二の式の 3 等号と主張

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| (1) `θ_M = 2π(M)_R/(M)_R = (2π(M)_R)(M)_R^{-1} = 2π((M)_R(M)_R^{-1}) = 2π·1_R = 2π`、(2) `θ_m = 2πm_R/(M)_R = 2πm_R/(2_R m_R) = (2πm_R)(2_R m_R)^{-1} = (2πm_R)(2_R^{-1}m_R^{-1}) = π(2_R2_R^{-1})(m_Rm_R^{-1}) = π·1_R·1_R = π`、(3) の準備 `j_Rθ_M = j_R·2π = 2πj_R` | `check_angle_chains.sage` | π・M・j（(2) は π・m・M）を不定元にした `QQ` 上の有理関数体で各行を式の形のまま組み、隣と比べる。(2) の第 1 等号は M に 2m を代入して比べ、`(2_R m_R)^{-1} = 2_R^{-1}m_R^{-1}` も見る。具体の点で θ_M/2π = 1、θ_m/2π = 1/2。対照: θ_{M-1} ≠ 2π、M が奇数なら θ_{(M-1)/2} ≠ π | **PASS** | 成り立つ |
| (3) 第一の式 `exp(-i(j_Rθ_M)_C) = exp(-i(2πj_R)_C) = 1_C`、指数の鎖 `(-i)(2π(-j)_R)_C = ⋯ = i(2πj_R)_C` の 7 等号（`real_times_negation_is_negation_of_product`・`real_minus_one_times_is_negation`・`real_inclusion_preserves_product`・`multiply_by_minus_one`・`(-1_C)(-1_C) = 1_C`・積の単位元）、第二の式 `exp(i(j_Rθ_M)_C) = exp(i(2πj_R)_C) = exp((-i)(2π(-j)_R)_C) = 1_C` | `check_part3_exp.sage` | 指数は有理関数体の上の実数の対で厳密に比べる（-1_C は 1_C + w = 0_C を解いて作る）。最後の等号（`exp_of_negative_i_two_pi_integer_is_one` を n → j、-j で）は E(∓j) = 1 を厳密に。M = 2..8、j = -2M..2M で本文の exp のボールが 1 を含む。対照: 指数の鎖で符号を落とすと崩れる。θ_M を θ_{M-1} に替えると M ∤ j の組で 1 と交わらない | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: 角度の鎖（π を不定元にした有理関数体）、指数（その上の実数の対）、E(±j) = 1（`QQbar` の 1 の冪根）。
- **ℝ への脱出**: `check_part3_exp.sage` の π と本文の exp の値（512 bit のボール）。重なりは等号の必要条件であって証明ではない。
- **作り方で自明な比較**: 指数の鎖の第 1 等号（`(-j)_R = -(j_R)` と `2π(-j_R) = -(2πj_R)`）と第 2 等号（`-y = (-1_R)y`）は有理関数体では同じ元になり、比較は中身を持たない。
- (3) の最後の等号の中身（exp(-i(2πn_R)_C) = 1_C）は `exp_of_negative_i_two_pi_integer_is_one` の検査が担う。
- 範囲外: (3) のボールで M_col ≥ 9、\|j\| > 2M。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh integer_momentum_special_values
```

実行ログは `logs/` に保存する。
