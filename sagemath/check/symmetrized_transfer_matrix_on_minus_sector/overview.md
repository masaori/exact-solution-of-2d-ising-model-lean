# SageMath Check: symmetrized_transfer_matrix_on_minus_sector

## 対象

**対象ラベル**: `symmetrized_transfer_matrix_on_minus_sector`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_symmetrized_transfer_matrix_on_minus_sector`（W P^{(-)} = V^{(-)}P^{(-)}）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 第一の鎖 Bf = ⋯ = Cf（f ∈ F^{(-)}）の 9 等号 | `check_B_f_equals_C_f_chain.sage` | 証明の最初の鎖（f ∈ F^{(-)} について Bf = Cf）の 9 等号を、M_col = 2..4、K_1 ∈ {1/4, 1/2, 1} で一行ずつ確かめる。 第 1 行 Bf、第 2 行 exp((1/2)K_1D)f、第 3 行 V_1'f、第 4 行 exp(i((1/2)K_1)H_1^(-))f、 第 5 行 exp((i((1/2)_C(K_1)_C))H_1^(-))f、第 6 行 exp(((i(1/2)_C)(K_1)_C)H_1^(-))f、第 7 行 exp(((i·2_C^{-1})(K_1)_C)H_1^(-))f、 第 8 行 exp(((i/2)(K_1)_C)H_1^(-))f、第 9 行 exp((i/2)K_1H_1^(-))f、第 10 行 Cf。 厳密: 第 2→3 行は exp((1/2)K_1 n) を不定元 q の冪に置き、exp((1/2)K_1D) を D の固有値ごとの射影子の和で、V_1' を def_transfer_matrix の 成分の式で組んで一致を見る。第 4→5・5→6・6→7・7→8 行のスカラーの等号は KG で厳密。 ボール（ℝ への脱出）: exp の値は本文の部分和と尾の上界のボール。各行の数ベクトルのボールが全成分で隣の行と重なることを見る。 対照: f を εf = f の数ベクトルに替えると、第 3→4 行（V1_restriction_to_odd_eigenspace の仮定 f ∈ F^(-)）が交わらない成分を持つ。 | **PASS** | 成り立つ |
| 第二の鎖 end(BP)(x) = ⋯ = end(CP)(x) の 5 等号と、BP = CP を結ぶ段 | `check_BP_equals_CP_chain.sage` | 証明の第二の鎖 end(BP)(x) = (BP)x = B(Px) = C(Px) = (CP)x = end(CP)(x) の 5 等号と、そこから BP = CP を結ぶ段を、 成分を不定元に置いて厳密に確かめる（M_col = 2, 3）。 仮定 Bf = Cf（f ∈ F^{(-)}）を満たす一般の組として、C を成分が独立な不定元の行列、B := C + Z(I - P) （Z も独立な不定元の行列。f ∈ F^{(-)} なら Pf = f なので (I - P)f = 0）を取り、x を不定元の数ベクトルにする。 積は mat_mult の成分の式（x は n 行 1 列）、end は def_end_iso の文言どおりの写像で計算する。 対照: B を独立な不定元の行列にすると（仮定を外すと）、第 3→4 行だけが崩れる。 結論の段: すべての x で end(BP)(x) = end(CP)(x) から BP = CP（end_is_algebra_isomorphism (1) の単射性）。 ここでは BP = CP を成分で直接確かめ、加えて end(X)(f_K) の並びから X の成分が読み戻せること（X ↦ end(X) の単射性の具体の形）を見る。 | **PASS** | 成り立つ |
| 最後の鎖 WP = ⋯ = V^{(-)}P の 16 等号 | `check_WP_chain.sage` | 証明の最後の鎖 WP = ((BV_2)B)P = ⋯ = ((CV_2)C)P = V^{(-)}P の 16 等号を、各行をその括弧の形どおりに mat_mult の成分の式で組んで 隣の行と厳密に比べる。仮定は BP = CP・PC = CP・PV_2 = V_2P の三つで、これを満たす一般の組として C := Y + εYε、V_2 := U + εUε（ε と可換、したがって P = (1/2)(I-ε) と可換）、B := C + Z(I - P)（BP = CP） を取る。M_col = 2 は Y・U・Z の成分を独立な不定元に、M_col = 3, 4 は成分を QQ(i) の乱数（種を固定）にする。 W は def_symmetrized_transfer_matrix の (BV_2)B、V^{(-)} は def_V_minus の (CV_2)C として組む。 対照（仮定を一つずつ外す）: B を独立にすると第 2→3・8→9 行（BP = CP）だけ、C を ε と可換でなくすると第 3→4・13→14 行だけ、 V_2 を ε と可換でなくすると第 6→7・10→11 行だけが崩れる。 | **PASS** | 成り立つ |
| 主張 WP^{(-)} = V^{(-)}P^{(-)} | `check_claim_ball.sage` | 主張 WP^(-) = V^(-)P^(-) を、本文の行列そのもので確かめる。M_col = 2..4、(K_1, K_2) ∈ {(1/4,1/2), (1/2,1/4), (1,1)}。 B = exp((1/2)K_1D)・C = exp((i/2)K_1H_1^(-)) は本文の部分和と尾の上界のボール、V_2 は def_transfer_matrix の成分の式で exp(K_2 n) を実数のボールにしたもの、P^(-) は KG で厳密。W := (BV_2)B、V^(-) := (CV_2)C。 対照: P^(-) を掛けない W と V^(-)、および P^(-) を P^(+) に替えた積は、交わらない成分を持つ。 | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: ε・P^{(±)}・Y_m・Z_m・H_1^{(±)}・D・exp の部分和は `QQ(i)`、不定元の行列と数ベクトルは `QQ(i)` 上の多項式環。
- **ℝ への脱出**: exp の値（級数の極限）だけ。部分和に尾の上界 Σ_{p>N}‖S‖^p/p! を半径として足した 256 bit のボール（`exp_ball`）で囲み、V_2・V_1' の成分の exp(Kn) は Sage の 256 bit の実数のボールにする。重なりは等号の必要条件であって証明ではない。
- 範囲外: M_col ≥ 5、表に無い結合定数。最後の鎖の M_col = 3, 4 は乱数の一組だけである（M_col = 2 は成分を不定元に置いた一般の組）。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh symmetrized_transfer_matrix_on_minus_sector
```

実行ログは `logs/` に保存する。
