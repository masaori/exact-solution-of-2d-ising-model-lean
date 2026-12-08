# SageMath Check: T_V_minus_hat_Z_Y

## 対象

**対象ラベル**: `T_V_minus_hat_Z_Y`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_T_V_minus_hat_Z_Y`（`T_{(V^{(-)})}` の `Ẑ_μ, Ŷ_μ` への作用。(+) の側の `T_V_plus_check_Z_Y` の S・Ž・Y̌・θ̃ を (V_1^{(-)})^{1/2}・Ẑ・Ŷ・θ に替えたもの。(+) の側が `linearity_of_T_on_check_Z_Y`・`linearity_of_T_V2` を引く 4 行目・9 行目では、一般の `linearity_of_T` を直接引く）
- 範囲: 証明の準備の `β_1, β_2`、(z)・(y) の 12 行の鎖の全ての行、2 列を並べる鎖の 1〜8 行目、主張そのもの

## 証明の行との対応

`S := (V_1^{(-)})^{1/2}`。

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 準備 `(β_j)_{l1} = (B_1(θ))_{lj}` | `check_chain_rows_exact.sage` | 準備に書いた `β_1, β_2` の成分が、`def_B1_theta_B2` の成分の式で組んだ `B_1(θ)` の第 1 列・第 2 列に等しい | **PASS** | `M_col = 2, 3, 4`、全 μ、`(x, y) = (2, 2), (3, 3/2)` で厳密等号 |
| (z)・(y) の鎖の始点 | 同上 | `T_{(V^{(-)})}(X)` を、`T_{(V^{(-)})}` を経ずに `V^{(-)} = S V_2 S` の Sage の積と inverse で作った共役 `V^{(-)}X(V^{(-)})^{-1}` が 1 行目に等しい | **PASS** | 上と同じ範囲で厳密 |
| (z)・(y) の鎖の 1〜12 行目 | 同上 | 各行を行の表記どおりに組み（共役は `def_T_g` の `(gW)g^{-1}` を本文の積の成分の式で、組と数の列の積・組と 2×2 行列の積は二つの定義の成分の式で、組と Mat(2,1,ℂ) の元の積は成分を取る約束で、`B_2β_j` などは `mat_mult` の成分の式で）、隣どうしが等しい。2 行目は `T_actions_on_hat_Z_Y` の左の等号の形 | **PASS** | 上と同じ範囲で厳密 |
| (z)・(y) の 4 行目・9 行目が引く `linearity_of_T` の当てはめ（g → V_2・S、X → Ẑ_μ、W → Ŷ_μ） | 同上 | `S`・`V_2` が左右の逆元をもつ（`g ∈ R^×`）。a, b を F 上の多項式環の不定元にして `T_g(aẐ_μ + bŶ_μ) = aT_g(Ẑ_μ) + bT_g(Ŷ_μ)` が多項式として成り立つ（全ての a, b ∈ ℂ を一度に表す）。対照: a と b を入れ替えた右辺とは一致しない | **PASS** | 上と同じ範囲で厳密 |
| 2 列を並べる鎖の 1〜7 行目 | 同上 | 各行を行の表記どおりに組み、隣どうしが等しい。始点は Sage の共役。`(B_1B_2)B_1` を `mat_mult` の成分で組んだものは Sage の積と一致する | **PASS** | 上と同じ範囲で厳密 |
| 2 列を並べる鎖の 8 行目（`factorization_of_A_theta_general` を θ → θ_μ で）と主張 | 同上 | `(B_1(θ_μ)B_2)B_1(θ_μ)` が `def_A_theta` の成分の式に θ_μ を入れた `A(θ_μ)` に等しい（`c_1 = cosh 2K_1 = (y^4+y^{-4})/2`、`s_1 = (y^4-y^{-4})/2`、`c_2 = cosh 2K_2 = (x^2+x^{-2})/2`、`c_2^*`・`s_2^*` は cosh・sinh 2K_2^*、`cos θ_μ = (e_+ + e_-)/2`、`sin θ_μ = (e_+ - e_-)/(2i)`。後の二つは QQbar への埋め込みが全実数上の `cos(2πμ/M)`・`sin(2πμ/M)` に等しいことも確かめる）。主張: Sage の共役で作った左辺が `(Ẑ, Ŷ)A(θ_μ)` に等しい | **PASS** | 上と同じ範囲で厳密 |
| 位相の表し方（前提） | `integer_momentum_operators.sage`（各検算が読み込む） | 下の「計算の帰属と範囲」の位相の項 | **PASS** | 各 M_col で全 μ |
| 対照 | 同上 | (z)・(y) の 6 行目の `B_2` を転置すると 5 行目と一致しない。7 行目の `G = (B_1B_2)B_1` を転置すると始点と一致しない（`G` が対称な場合はログに SKIP と書いた） | **PASS** | 上と同じ範囲 |

## 計算の帰属と範囲

- 共通の準備は `_prelude.sage`（`_shared/transfer_factor_actions_on_check_Z_Y.sage` と、このフォルダの `integer_momentum_operators.sage`・`integer_momentum_factors.sage` を読む）。H_1^(-)（`def_H1_minus`）・整数運動量の位相・Ẑ_μ・Ŷ_μ（`def_integer_momentum_hatZ`・`def_integer_momentum_hatY`）は、このフォルダの `integer_momentum_operators.sage` が本文の成分の式で作る（Z_m・Y_m・H_2 と本文の成分の式の演算は `_shared/half_integer_check_operators.sage` のもの）。H_1^(-) は Sage の演算で組んだ値と一致し、H_1^(+) との差が境界の項 `Y_M Z_1` の 2 倍であることも確かめる。このフォルダの `integer_momentum_factors.sage` の `IntFactors` は、`_shared/transfer_factor_actions_on_check_Z_Y.sage` の `Factors`（V_2・a・exp(±Y)・cosh・sinh・F）をそのまま使い、H_1・exp(±X)・Ẑ_μ・Ŷ_μ・位相だけを整数運動量の側に替える。
  `K_1 = 2 log y`、`K_2 = log x`（`x, y ∈ QQ`、`x, y > 1`）と選ぶと、`S`・`V_2`・cosh・sinh・位相が一つの数体 `F` に入るので、全ての等号を厳密に判定する（浮動小数点なし）。
- ℝ への脱出は K_1・K_2 の選び方と、位相 `exp(∓i(θ_μ)_C)` を 1 の冪根で表すこと（cos θ_μ・sin θ_μ はその実部・虚部）だけである。
- 位相 `exp(s·i(θ_μ)_C)` は θ_μ = 2πμ/M_col が π の有理数倍なので 1 の冪根 `ζ_{4M}^{4μs}` として円分体 `QQ(ζ_{4M})`（数体 F の中ではその像）に持つ。この表し方は Euler の公式を前提にするので、このフォルダの `integer_momentum_operators.sage` が M_col ごとに、全 μ と s = ±1・-1..-M_col について、円分体の値を ζ_{4M} ↦ exp(2πi/(4M)) で QQbar へ送った値が 1 の冪根 E(sμ/M_col) に等しいことと、本文の exp の部分和のボール（`body_exp_i_ball`。512 bit、尾の評価を半径に足したもの）がそれと重なることを確かめる（ログの「位相」の行）。対照として半整数運動量の位相 `ζ_{4M}^{2(2μ-1)}` とは異なることも確かめる。
- 範囲外: `M_col ≥ 5`、log の形でない K_1・K_2。
- 2 列を並べる鎖の 8 行目は具体値 θ = θ_μ での一致を確かめる。全ての θ ∈ ℝ についての `factorization_of_A_theta_general` そのものは、その主張の検算 `factorization_of_A_theta_general` が確かめる。

## 確かめられない行と理由

- 定義の展開の行（`β_j` の置き方、組の積の定義、`mat_mult`）は、検算が両辺を同じ式で組むので一致は作り方から通る。値として独立に確かめているのは、始点（Sage の積と inverse による共役）と、`linearity_of_T`・`calc_of_TxT_hat_Z_Y`・結合律・`factorization_of_A_theta_general` の主張を当てた行である。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh T_V_minus_hat_Z_Y
```

`check_chain_rows_exact.sage` は引数で `M_col` を絞れる。実行ログは `logs/` に保存する。
