# SageMath Check: conjugate_index_of_hat_Z_Y

## 対象

**対象ラベル**: `conjugate_index_of_hat_Z_Y`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_conjugate_index_of_hat_Z_Y`（θ_{M-μ} = 2π - θ_μ、exp(-i(j_Rθ_{μ̄})_C) = exp(i(j_Rθ_μ)_C)）
- 範囲: (1) の 10 等号、(2) の μ = M の場合、準備の二つの鎖（4 等号と 6 等号）、主張の左辺からの 7 等号、主張

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| (1) `θ_{M-μ}` → 定義 → `(M-μ)_R = (M)_R + (-μ_R)` → `def_real_quotient` と分配 → 右からの分配律 → 結合律と `2π(-μ_R) = -(2πμ_R)` → 乗法の逆元 → 単位元と `(-a)b = -(ab)` → `def_real_quotient`（右辺から左辺へ） → `θ_μ` の定義 → 差の定義（右辺から左辺へ）で `2π - θ_μ`、(2) の準備の第一の鎖 `j_Rθ_{μ̄} = j_R(2π-θ_μ) = j_R·2π - j_Rθ_μ = 2πj_R - j_Rθ_μ = 2πj_R + (-(j_Rθ_μ))` | `check_angle_chain.sage` | π・μ・M・j を不定元にした `QQ` 上の有理関数体で各行を式の形のまま組み、隣と比べる。`(M)_R(M)_R^{-1} = 1` と二つの符号の補題も見る。M = 2..8 の具体の点で 角度/2π の一致も見る。対照: 右辺を π - θ_μ にすると、共役を M+1-μ にすると崩れる | **PASS** | 成り立つ |
| (2) の準備の第二の鎖 `(-i)(-(x))_C = (-i)((-1_R)x)_C = (-i)((-1_R)_C x_C) = ((-1_C)i)((-1_C)x_C) = ((-1_C)(-1_C))(i x_C) = 1_C(i x_C) = i x_C`（x := j_Rθ_μ） | `check_sign_chain.sage` | ℂ を本文どおり実数の対で持ち、x を `QQ[x]` の不定元にして各行を組み隣と比べる。-1_C は 1_C + w = 0_C を解いて作り (-1_R)_C と比べ、`a_C b_C = (ab)_C` と 1_C が積の単位元であることも一般の対で見る。対照: 符号を落とした (-i)x_C は i x_C と違う | **PASS** | 成り立つ |
| (2) の μ = M の場合（`integer_momentum_special_values` (3)）、主張の左辺からの 7 等号（指数の書き換え 3 行 → `real_inclusion_preserves_sum` → 分配法則 → 第二の鎖 → `scalar_exp_product` → `exp_of_negative_i_two_pi_integer_is_one`（n → j） → 積の単位元）、主張 | `check_exp_chain.sage` | 第 1〜4 等号は各行の指数を実数の対として有理関数体で厳密に比べる。M = 2..6、μ ∈ M̂、j = -M..2M で、第 5〜7 等号と主張を 1 の冪根 E（`QQbar`）で厳密に、μ = M で両辺が 1 であることを厳密に見る。同じ組で、指数の書き換え・指数法則・exp((-i)(2πj_R)_C) ∋ 1・主張を本文の exp のボールで確かめる。対照: 左辺の共役を M+1-μ にすると M ∤ j の組で交わらない | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: 角度の鎖（π を不定元にした有理関数体）、符号の鎖（実数の対の多項式環）、(2) の第 1〜4 等号の指数（実数の対の有理関数体）、第 5〜7 等号と主張（`QQbar` の 1 の冪根）。
- **ℝ への脱出**: `check_exp_chain.sage` の π と本文の exp の値（512 bit のボール）。重なりは等号の必要条件であって証明ではない。第 5 等号（指数法則）を本文の exp の値で確かめる中身はこのボールが担う（E の上では E(a+b) = E(a)E(b) は 1 の冪根の積として成り立つ）。
- **作り方で自明な比較**:
  - `check_angle_chain.sage`: (1) の第 2 等号の `(M-μ)_R = (M)_R + (-μ_R)`（`inclusion_zz_to_rr_preserves_difference` と `def_real_difference`）は、有理関数体の上では両辺が同じ式になり、検算は中身を持たない。
  - `check_sign_chain.sage`: 第 1 等号（`-x = (-1_R)x`。多項式環では同じ元）の比較は自明である。
- 全実数上の cos・sin の拡張（本文では未整備。`euler_formula_cos_sin` の前置き）は `exp_of_negative_i_two_pi_integer_is_one` を通じて前提とされ、その中身は `exp_of_negative_i_two_pi_integer_is_one` の検査が担う。
- 範囲外: (1) の具体の点で M_col ≥ 9、(2) の E とボールで M_col ≥ 7。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh conjugate_index_of_hat_Z_Y
```

実行ログは `logs/` に保存する。
