# SageMath Check: exp_of_negative_i_two_pi_integer_is_one

## 対象

**対象ラベル**: `exp_of_negative_i_two_pi_integer_is_one`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_exp_of_negative_i_two_pi_integer`（`exp(-i(2πn_R)_C) = 1_C`、n ∈ ℤ）
- 範囲: 主張の左辺から 1_C までの 10 等号と主張

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 第 1 等号（`negative_i_times_complex_is_negation_of_i_times`）の指数 `(-i)(2πn_R)_C = -(i(2πn_R)_C)` | `check_exact_chain.sage` | π・n を不定元にした有理関数体の上の実数の対で厳密に。対照: 符号を落とした `i(2πn_R)_C` は違う | **PASS** | 成り立つ |
| 第 3〜10 等号（cos・sin の代入 → 包含の像 `(1_R)_C = 1_C`・`(0_R)_C = 0_C` → `i·0_C = 0_C` → 差の定義 → -1 倍 → `(-1_C)·0_C = 0_C` → 和の単位元） | `check_exact_chain.sage` | n = -12..12 で各行を実数の対の和・積の定義どおりに AA で組み、隣と比べる。1_C・0_C が単位元であることと `z·0_C = 0_C` は一般の対（`QQ[a,b]`）で見る。対照: n を半整数にすると E(-(n+1/2)) = -1 | **PASS** | 成り立つ |
| 第 1 等号・第 2 等号（`exp_of_negative_i_real_as_cos_minus_i_sin`）・cos(2πn_R) = 1_R・sin(2πn_R) = 0_R・主張 | `check_ball.sage` | n = -12..12 で、本文の exp の二つの式のボールが重なり、exp と (cos)_C - i(sin)_C が重なり、Arb の cos(2πn) ∋ 1・sin(2πn) ∋ 0、主張の左辺のボールが 1 を含む。対照: n を半整数にすると 1 と交わらない | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: 第 1 等号の指数（π を不定元にした有理関数体の上の実数の対）、第 3〜10 等号（AA の実数の対）、単位元と零の性質（`QQ[a,b]` の対）。
- **ℝ への脱出**: `check_ball.sage` の π・本文の exp の値・Arb の cos・sin（512 bit のボール）。重なりは等号の必要条件であって証明ではない。第 2 等号（exp と cos・sin を結ぶ行）と cos(2πn_R) = 1_R・sin(2πn_R) = 0_R の中身はこのボールが担う。
- **作り方で自明な比較**: `check_exact_chain.sage` の cos(2πn)・sin(2πn) の AA の値は 1 の冪根 E(n) の実部・虚部から作るので、第 3・4 等号の厳密な比較は必ず成り立つ（中身は Arb の cos・sin が担う）。第 5 等号（包含の像）・第 7 等号（差の定義）・第 8 等号（-1 倍の定義）も両辺を同じ定義の式から作るので比較は自明で、値の計算が通ることを確かめるだけである。
- 全実数上の cos・sin（cos(2πn_R) = 1_R、sin(2πn_R) = 0_R）は本文では未整備（`euler_formula_cos_sin` の前置き）で、主張はそれを前提とする。検算では通常の cos・sin の値を使う。
- 範囲外: \|n\| > 12。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh exp_of_negative_i_two_pi_integer_is_one
```

実行ログは `logs/` に保存する。
