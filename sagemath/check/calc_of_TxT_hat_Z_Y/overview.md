# SageMath Check: calc_of_TxT_hat_Z_Y

## 対象

**対象ラベル**: `calc_of_TxT_hat_Z_Y`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_calc_of_TxT_hat_Z_Y`（T_{(V_1^{(-)})^{1/2}}・T_{V_2} の (Ẑ, Ŷ) への直積作用。(+) の側の `calc_of_TxT_check_Z_Y` の Ž・Y̌・θ̃ を Ẑ・Ŷ・θ に替えたもの）
- 範囲: 証明の二本の鎖（V_1 の側・V_2 の側）の全ての行と主張そのもの、鎖の第 2 行 → 第 3 行が使う定義 `def_pair_of_matrices_times_two_by_two_matrix`

## 証明の行との対応

`S := (V_1^{(-)})^{1/2}`。各鎖は 4 行（始点、`T_actions_on_hat_Z_Y` の当てはめ、`def_pair_of_matrices_times_two_by_two_matrix`、`def_B1_theta_B2`）。

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 両鎖の第 1 行 → 第 2 行（`T_actions_on_hat_Z_Y` の T_S(Ẑ_μ)・T_S(Ŷ_μ) の式、T_{V_2}(Ẑ_μ)・T_{V_2}(Ŷ_μ) の式を 2 成分へ同時適用） | `check_chains_exact.sage` | 始点 `(T_g(Ẑ_μ), T_g(Ŷ_μ))` を `T_actions_on_hat_Z_Y` の主張を使わずに `def_T_g` の `(gW)g^{-1}`（本文の積の成分の式、g^{-1} は Sage の inverse）で作り、第 2 行の組 `((Ẑ, Ŷ)(列), (Ẑ, Ŷ)(列))` を `def_pair_of_matrices_times_column_of_numbers` の成分の式で作って等しい | **PASS** | `M_col = 2, 3, 4`、全 μ、`(x, y) = (2, 2), (3, 3/2)` で厳密等号 |
| 両鎖の第 2 行 → 第 3 行（`def_pair_of_matrices_times_two_by_two_matrix`） | `check_chains_exact.sage`・`check_definition_of_pair_times_matrix.sage` | 証明に書かれた 2×2 行列を成分どおりに組み、定義の「列ごとに (A, B)(列) を並べた組」で積を作って第 2 行に等しい。定義そのものは、鎖と同じ関数で、成分が独立な不定元の A, B と不定元 p, q, r, s について、二つの定義を続けて展開した値が Sage で作った `(pA + rB, qA + sB)`（下流が引く形）に等しく、行で読んだ組 `(pA + qB, rA + sB)` とは異なる | **PASS** | 上と同じ範囲で厳密。定義は `d = 1, 2, 4` で多項式として厳密 |
| 両鎖の第 3 行 → 第 4 行（`def_B1_theta_B2`） | `check_chains_exact.sage` | 証明の第 3 行の 2×2 行列が、`def_B1_theta_B2` の成分の式に θ := θ_μ（`exp(±i(θ)_C)` は位相）を入れた B_1(θ)、および B_2 と行列として等しく、積も等しい | **PASS** | 上と同じ範囲で厳密 |
| 位相の表し方（前提） | `integer_momentum_operators.sage`（各検算が読み込む） | 下の「計算の帰属と範囲」の位相の項 | **PASS** | 各 M_col で全 μ |
| 主張 | `check_chains_exact.sage` | 左辺を Sage の積と inverse の `gWg^{-1}` で、右辺を Sage のスカラー倍と和の `(B_11 Ẑ + B_21 Ŷ, B_12 Ẑ + B_22 Ŷ)` で作り、鎖の終点とも等しい。対照: 非対角成分の符号を逆にした B_1、B_1 の転置（B_1(θ) が対称でないとき）、B_1(-θ)（exp(iθ) ≠ exp(-iθ) のとき）、B_2 の転置では一致しない | **PASS** | 上と同じ範囲で厳密。対照が意味を持たない場合（M_col = 2 では B_1(θ) が対称、M_col = 3・μ = 2 では θ = π）はログに SKIP と書いた |

## 計算の帰属と範囲

- 共通の準備は `_prelude.sage`（`_shared/transfer_factor_actions_on_check_Z_Y.sage` と、このフォルダの `integer_momentum_operators.sage`・`integer_momentum_factors.sage` を読む）。H_1^(-)（`def_H1_minus`）・整数運動量の位相・Ẑ_μ・Ŷ_μ（`def_integer_momentum_hatZ`・`def_integer_momentum_hatY`）は、このフォルダの `integer_momentum_operators.sage` が本文の成分の式で作る（Z_m・Y_m・H_2 と本文の成分の式の演算は `_shared/half_integer_check_operators.sage` のもの）。H_1^(-) は Sage の演算で組んだ値と一致し、H_1^(+) との差が境界の項 `Y_M Z_1` の 2 倍であることも確かめる。このフォルダの `integer_momentum_factors.sage` の `IntFactors` は、`_shared/transfer_factor_actions_on_check_Z_Y.sage` の `Factors`（V_2・a・exp(±Y)・cosh・sinh・F）をそのまま使い、H_1・exp(±X)・Ẑ_μ・Ŷ_μ・位相だけを整数運動量の側に替える。exp(±X) は iH_1^(-) が整数の固有値をもつ整数行列であることを`exp_by_spectral_projectors` が確かめたうえで、固有値 λ の射影に y^{±λ} を掛けて `QQ` で作る。(V_1^{(-)})^{1/2} が (V_1^{(+)})^{1/2} と異なることも確かめる。
  `K_1 = 2 log y`、`K_2 = log x`（`x, y ∈ QQ`、`x, y > 1`）と選ぶと、S = exp(X)（`def_V1_minus_square_root`）・V_2・cosh・sinh・位相が一つの数体
  `F = QQ(ζ_{4M}, √(2s_2), √t)` に入るので、全ての等号を厳密に判定する（浮動小数点なし）。
- ℝ への脱出は K_1・K_2 の選び方と、位相 `exp(∓i(θ_μ)_C)` を 1 の冪根で表すことだけである。
- 位相 `exp(s·i(θ_μ)_C)` は θ_μ = 2πμ/M_col が π の有理数倍なので 1 の冪根 `ζ_{4M}^{4μs}` として円分体 `QQ(ζ_{4M})`（数体 F の中ではその像）に持つ。この表し方は Euler の公式を前提にするので、このフォルダの `integer_momentum_operators.sage` が M_col ごとに、全 μ と s = ±1・-1..-M_col について、円分体の値を ζ_{4M} ↦ exp(2πi/(4M)) で QQbar へ送った値が 1 の冪根 E(sμ/M_col) に等しいことと、本文の exp の部分和のボール（`body_exp_i_ball`。512 bit、尾の評価を半径に足したもの）がそれと重なることを確かめる（ログの「位相」の行）。対照として半整数運動量の位相 `ζ_{4M}^{2(2μ-1)}` とは異なることも確かめる。
- 範囲外: `M_col ≥ 5`、log の形でない K_1・K_2。

## 確かめられない行と理由

- 両鎖の第 2 行 → 第 3 行と第 3 行 → 第 4 行は定義の展開で、検算は第 2 行の係数・第 3 行の 2×2 行列・定義の成分を同じ式で組むので、一致は作り方から通る。確かめているのは成分の配置（列の向き、どの成分がどこに入るか）の写しだけである。値として独立に確かめているのは、第 1 行 → 第 2 行（始点を共役で作る）と主張の行（Sage の積・inverse・スカラー倍と和で作る）である。

- 鎖の第 1 行 → 第 2 行は `T_actions_on_hat_Z_Y` の主張の当てはめで、検算は具体値で両辺の一致を見るにとどまる。その主張の証明そのものは `T_actions_on_hat_Z_Y` の検算が確かめる。
- 主張の全ての μ・M_col・K_1・K_2^* への一般化は確かめられない。範囲は表の「結果」のとおり。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh calc_of_TxT_hat_Z_Y
```

`check_chains_exact.sage` は引数で `M_col` を絞れる。実行ログは `logs/` に保存する。
