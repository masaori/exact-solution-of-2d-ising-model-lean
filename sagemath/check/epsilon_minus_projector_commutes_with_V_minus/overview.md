# SageMath Check: epsilon_minus_projector_commutes_with_V_minus

## 対象

**対象ラベル**: `epsilon_minus_projector_commutes_with_V_minus`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_epsilon_minus_projector_commutes_with_V_minus`（P^{(-)} は V^{(-)} と可換）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 鎖 PV^{(-)} = ⋯ = V^{(-)}P の 11 等号と主張のボール | `check_chain.sage` | 鎖 PV^(-) = P((CV_2)C) = ⋯ = ((CV_2)C)P = V^(-)P の 11 等号を、各行をその括弧の形どおりに mat_mult の成分の式で組んで 隣の行と厳密に比べる（P := P^(-)、C := (V_1^(-))^{1/2}）。仮定は PC = CP と PV_2 = V_2P の二つで、これを満たす一般の組として C := Y + εYε、V_2 := U + εUε（ε と可換なので P = (1/2)(I - ε) と可換）を取る。M_col = 2 は Y・U の成分を不定元に、 M_col = 3, 4 は QQ(i) の乱数（種を固定）にする。 対照（仮定を一つずつ外す）: C を独立にすると PC = CP を引く第 3→4・8→9 行だけ、V_2 を独立にすると第 5→6 行だけが崩れる。 加えて、本文の行列そのもの（C は exp のボール、V_2 は成分の式で exp(K_2 n) を実数のボールにしたもの）で主張のボールの重なりを見る。 | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: ε・P^{(±)}・Y_m・Z_m・H_1^{(±)}・D・exp の部分和は `QQ(i)`、不定元の行列と数ベクトルは `QQ(i)` 上の多項式環。
- **ℝ への脱出**: exp の値（級数の極限）だけ。部分和に尾の上界 Σ_{p>N}‖S‖^p/p! を半径として足した 256 bit のボール（`exp_ball`）で囲み、V_2・V_1' の成分の exp(Kn) は Sage の 256 bit の実数のボールにする。重なりは等号の必要条件であって証明ではない。
- 範囲外: M_col ≥ 5。鎖の M_col = 3, 4 は乱数の一組だけである。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_minus_projector_commutes_with_V_minus
```

実行ログは `logs/` に保存する。
