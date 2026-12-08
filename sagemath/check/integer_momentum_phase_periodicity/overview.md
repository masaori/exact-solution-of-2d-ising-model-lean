# SageMath Check: integer_momentum_phase_periodicity

## 対象

**対象ラベル**: `integer_momentum_phase_periodicity`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_integer_momentum_phase_periodicity`（`exp(-i((M_col)_R θ_μ)_C) = 1_C`）
- 範囲: 証明の二つの鎖（指数の中の実数の 5 等号、主張の左辺から 1_C までの 2 等号）と主張

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| `(M)_R θ_μ = (M)_R·2πμ_R/(M)_R = (M)_R((2πμ_R)(M)_R^{-1}) = (2πμ_R)((M)_R(M)_R^{-1}) = (2πμ_R)·1_R = 2πμ_R` | `check_angle_chain.sage` | π・μ・M を不定元にした `QQ` 上の有理関数体で各行を式の形のまま組み、隣と比べる。`(M)_R(M)_R^{-1} = 1_R` も見る。M = 2..8、μ = -2M..2M で 角度/2π = μ も見る。対照: `(M)_R(M)_R^{-1}` を `(M)_R^{-1}` と誤ると崩れる | **PASS** | 成り立つ |
| 主張の左辺 → `exp(-i(2πμ_R)_C)`（直前の鎖） → `1_C`（`exp_of_negative_i_two_pi_integer_is_one`、n → μ） | `check_exp_chain.sage` | 第 1 等号の指数を有理関数体の上の実数の対で厳密に比べる。M = 2..8、μ = -2M..2M で E(-μ) = 1 を厳密に、本文の exp のボールが 1 を含むことと、第 0 行と第 1 行のボールの重なりを見る。対照: 半整数運動量 θ̃_μ では 1 と交わらない | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: 角度の鎖（π を不定元にした有理関数体）、第 1 等号の指数（その上の実数の対）、E(-μ) = 1（`QQbar` の 1 の冪根）。
- **ℝ への脱出**: `check_exp_chain.sage` の π と本文の exp の値（512 bit のボール）。重なりは等号の必要条件であって証明ではない。
- 第 2 等号の中身（exp(-i(2πn_R)_C) = 1_C）は `exp_of_negative_i_two_pi_integer_is_one` の検査が担い、ここではその当てはめ n → μ が通ることを見る。
- 範囲外: M_col ≥ 9、\|μ\| > 2M。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh integer_momentum_phase_periodicity
```

実行ログは `logs/` に保存する。
