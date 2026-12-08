# SageMath Check: epsilon_commutes_with_V1_minus_square_root

## 対象

**対象ラベル**: `epsilon_commutes_with_V1_minus_square_root`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_epsilon_commutes_with_V1_minus_square_root`（ε は (V_1^{(-)})^{1/2} と可換）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 準備の一行と鎖の 3 等号 | `check_chain.sage` | 準備 ε(cH_1^(-)) = (cH_1^(-))ε（c := (i/2)(K_1)_C）を KG で厳密に、鎖 ε(V_1^(-))^{1/2} = ε exp(cH) = exp(cH)ε = (V_1^(-))^{1/2}ε の 3 等号を、exp を本文の部分和と尾の上界のボール（exp_ball）にして全成分の重なりで見る。M_col = 2..4、K_1 ∈ {1/4, 1/2, 1}。 第 1→2 行と第 3→4 行は def_V1_minus_square_root の書き換えなので同じ行列を並べるだけ。 第 2→3 行（commuting_matrix_commutes_with_exp）の厳密な裏付けとして、部分和 Σ_{p≤N}(1/p!)(cH)^p と ε の可換を KG で見る。 対照: ε を σ_1^z に替えると第 2→3 行のボールが交わらない成分を持つ。 | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: ε・P^{(±)}・Y_m・Z_m・H_1^{(±)}・D・exp の部分和は `QQ(i)`、不定元の行列と数ベクトルは `QQ(i)` 上の多項式環。
- **ℝ への脱出**: exp の値（級数の極限）だけ。部分和に尾の上界 Σ_{p>N}‖S‖^p/p! を半径として足した 256 bit のボール（`exp_ball`）で囲み、V_2・V_1' の成分の exp(Kn) は Sage の 256 bit の実数のボールにする。重なりは等号の必要条件であって証明ではない。
- 範囲外: M_col ≥ 5、表に無い K_1。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_commutes_with_V1_minus_square_root
```

実行ログは `logs/` に保存する。
