# SageMath Check: trace_of_epsilon_V_minus

## 対象

**対象ラベル**: `trace_of_epsilon_V_minus`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_theorem_trace_of_epsilon_V_minus`（tr(εV^{(−)}) = (2exp(−K_2)cosh K_1)^{M_col} − (2exp(K_2)sinh K_1)^{M_col}。等号は左辺 ∈ ℂ が右辺 ∈ ℝ の像 (·)_ℂ に等しいこと）
- 範囲: 証明の準備 (P1)〜(P6)、Step 1〜5 の全ての鎖の行と、行の根拠に引いた主張の個々の場合と、主張。
- 手本は `trace_of_epsilon_V_plus` の検算で、組み方は同じである。

## 組み方

- σ_m^z・σ_m^x・ε・Y_m・Z_m は `_shared/pauli_sites_exact.sage`、H_1^{(−)} は `_shared/minus_sector_exact.sage` の `H1_minus`（def_H1_minus）で QQ(i) に組む。D_0・G・V_2・f_I・Ξ := −(εG) は本文の定め方の成分の式（`body_*`、符号反転は `body_negation`）で組む。
- **厳密計算の選び方**: K_1 := 2 log p、K_2 := log q（p, q は 1 より大きい有理数、3 組）。行列の exp は、整数の固有値を持ち対角化できる行列（iH_1^{(−)}、D_0 + Ξ、D_0、Ξ）について、スペクトル射影で QQ(i) で厳密に組む。B・V_1^{(−)}・exp(κD_0)・exp(κΞ)・exp(κD_0 + κΞ) はそれぞれ別の行列のスペクトル射影から組むので、theorem_exp_product の行は独立な経路の一致を見ている。ℝ への脱出は「K の選び方」の一点だけである。
- 準備の (P1)〜(P4)・(P6) の根拠と級数の偶奇の分け方は、κ := (K_1)_ℂ を不定元にした QQ(i)[κ] で厳密に（K_1 の値によらない）。
- 主張は、K_1 = 1/3, 1, 7/4、K_2 = 2/5, 1/2, 3/10 で、ComplexBallField の行列の exp で組んだ (V_1^{(−)})^{1/2}、exp の実数のボールで組んだ V_2、Sage の tensor_product と `*` で組んだ ε から V^{(−)} を作って、スペクトル射影を通らずに確かめる（ボール）。
- スペクトル射影で組んだ V_1^{(−)}・B・exp(κD_0)・exp(κΞ) が行列の exp のボールと重なることを M_col = 2, 3 で確かめる。

## 証明の行との対応

M_col = 2..5、(p, q) = (2, 3/2), (3/2, 5/4), (5/3, 2) の 12 組を「厳密」と書く。

| 証明の行 | 検算 | 確かめ方 |
|---|---|---|
| 準備の 𝔐 の上の和（ord による） | `check_chain.sage` の `sum_over_configs` | tr(X) = Σ_s X_{ord(s),ord(s)} を厳密に |
| (P1) の 7 行 | `check_symbolic_and_balls.sage` | QQ(i)[κ]、M_col = 2, 3, 4。根拠の H1_minus_in_sigma_z_form（iH_1^{(−)} = D_0 − εG）は `check_chain.sage` で厳密に |
| (P2) の D_0(εG) の 5 行、D_0Ξ の 5 行、κ を掛けた可換性 3 つ | `check_symbolic_and_balls.sage` | QQ(i)[κ]。根拠の epsilon_D0_G_pairwise_commute は `check_chain.sage` で |
| (P3) YY = I の 6 行、奇数の冪の 3 行・偶数の冪の 3 行 | `check_symbolic_and_balls.sage` | j = 0..4 で厳密 |
| (P4) の 6 行 | `check_symbolic_and_balls.sage` | n = 0..9 で厳密（κ は不定元） |
| (P5) の鎖と場合分け、列の読み取り | `check_chain.sage` | 全ての s, s' と D_0・G・ε の列で厳密 |
| (P6) の根拠 ε((iκ)H_1^{(−)}) = ((iκ)H_1^{(−)})ε と 3 行 | `check_symbolic_and_balls.sage`、`check_chain.sage` | 根拠は QQ(i)[κ]、鎖は厳密 |
| Step 1 の 6 行と巡回性の当て方の 2 つ | `check_chain.sage` | 厳密。根拠 εB = Bε、BB = V_1^{(−)}、εH_1^{(−)} = H_1^{(−)}ε も |
| Step 2 の V_1^{(−)} の 2 行 | `check_chain.sage` | 厳密（三つの別々のスペクトル射影の exp の一致） |
| Step 2 の T_n の仮定（A = I、B = Ξ、c = 1_ℂ） | `check_symbolic_and_balls.sage` | n = 0..10 で厳密。部分和 N = 10 の偶奇の分け方も |
| Step 2 の exp(κΞ) の 3 行 | `check_chain.sage` | 厳密（スペクトル射影の exp と cosh I + sinh Ξ の一致） |
| Step 2 の εΞ = −G の 5 行 | `check_chain.sage` | 厳密 |
| Step 2 の εV_1^{(−)} の 13 行 | `check_chain.sage` | 厳密。根拠 εexp(κD_0) = exp(κD_0)ε と −z = (−1_ℂ)z も |
| Step 3 (a)(b)(c) | `check_chain.sage`、`check_symbolic_and_balls.sage` | 全ての s, s' で厳密（手本と同じ） |
| Step 4 の第 1 項・第 2 項の 7 行ずつ | `check_chain.sage` | 全ての s で厳密 |
| Step 5 の二つのトレースの鎖 | `check_chain.sage` | 厳密 |
| Step 5 の tr(εV^{(−)}) の 13 行 | `check_chain.sage` | 厳密。(−(sinh K_1)_ℂ) の係数、negation_times_complex_is_negation_of_product_in_cc、def_complex_difference、real_inclusion_preserves_difference の行を含む |
| Step 5 の実数の鎖の 8 行 | `check_chain.sage` | 厳密（QQ）。根拠の open_chain_partition_sum・open_chain_endpoint_product_sum（K = K_1）も |
| 主張 | `check_chain.sage`、`check_symbolic_and_balls.sage` | 厳密（12 組）と、Sage の経路だけのボール（M_col = 2..5、3 組。虚部が 0 を含み実部が右辺と重なること） |

否定コントロールのうち、誤りを見つける力があるのは、**tr(εV^{(−)}) が (+) の側の和の形 (2e^{−K_2}cosh K_1)^M + (2e^{K_2}sinh K_1)^M と一致しないこと**（厳密とボールの両方）、ε を除いた tr(V^{(−)}) が値と違うこと、εΞ が G ではないこと（符号が反転する）、exp(κΞ) が (+) の側の exp(κ(εG)) と違うこと、exp(κΞ) で cosh と sinh を入れ替えると違うこと、Step 4 で (V_2)_{−s,s} を (V_2)_{s,s} に替えると違うこと、K_2 の符号を入れ替えた式・因子 2 を落とした式と違うことである。

浮動小数点の値を使うのは `check_symbolic_and_balls.sage` の (2)・(3) だけで、全てボール（256 ビットの区間演算）である。証明は M_col ∈ ℤ_{≥2}、K_1, K_2 ∈ ℝ_{>0} の全てについてのものだが、検算は上に書いた M_col と結合定数に限る。

## 結果

| ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| `check_chain.sage` | (P5)・(P6)、Step 1〜5 の全ての鎖、根拠の個々の場合、主張、否定コントロール | 実行済み | PASS（等号・主張 3840 件、否定コントロール 108 件） |
| `check_symbolic_and_balls.sage` | (P1)〜(P4)・κD_0 の対角成分と級数の偶奇の分け方（QQ(i)[κ]）、主張のボールによる独立の確かめ、スペクトル射影の exp と行列の exp のボールの比較 | 実行済み | PASS（等号・主張 438 件、否定コントロール 48 件） |

## 実行方法

```sh
bash sagemath/tools/run-all-checks.sh trace_of_epsilon_V_minus
```
