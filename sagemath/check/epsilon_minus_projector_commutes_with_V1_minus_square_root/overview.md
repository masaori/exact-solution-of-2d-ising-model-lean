# SageMath Check: epsilon_minus_projector_commutes_with_V1_minus_square_root

## 対象

**対象ラベル**: `epsilon_minus_projector_commutes_with_V1_minus_square_root`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_epsilon_minus_projector_commutes_with_V1_minus_square_root`（P^{(-)} は (V_1^{(-)})^{1/2} と可換）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 一行 P^{(-)}(V_1^{(-)})^{1/2} = (V_1^{(-)})^{1/2}P^{(-)} | `check_chain.sage` | 一行 P^-(V_1^(-))^{1/2} = (V_1^(-))^{1/2}P^- を、M_col = 2..4、K_1 ∈ {1/4, 1/2, 1} で、(V_1^(-))^{1/2} を本文の部分和と尾の上界の ボールにして全成分の重なりで見る（P^- は KG で厳密）。厳密な裏付けとして、各部分和と P^- の可換を KG で見る。 対照: P^- の ε を σ_1^z に替えた (1/2)(I - σ_1^z) とは交わらない成分がある。 | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: ε・P^{(±)}・Y_m・Z_m・H_1^{(±)}・D・exp の部分和は `QQ(i)`、不定元の行列と数ベクトルは `QQ(i)` 上の多項式環。
- **ℝ への脱出**: exp の値（級数の極限）だけ。部分和に尾の上界 Σ_{p>N}‖S‖^p/p! を半径として足した 256 bit のボール（`exp_ball`）で囲み、V_2・V_1' の成分の exp(Kn) は Sage の 256 bit の実数のボールにする。重なりは等号の必要条件であって証明ではない。
- 範囲外: M_col ≥ 5、表に無い K_1。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_minus_projector_commutes_with_V1_minus_square_root
```

実行ログは `logs/` に保存する。
