# SageMath Check: trace_of_W_power_sector_decomposition

## 対象

**対象ラベル**: `trace_of_W_power_sector_decomposition`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_claim_trace_of_W_power_sector_decomposition`（tr(W^n) の二つのセクターへの分解）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 最後の鎖 tr(W^n) = ⋯ = tr((V^{(+)})^nP^{(+)}) + tr((V^{(-)})^nP^{(-)}) の 8 等号 | `check_chain.sage` | 証明の最後の鎖（tr(W^n) から tr((V^(+))^nP^(+)) + tr((V^(-))^nP^(-)) までの 8 等号）を確かめる。 厳密: 第 1〜6 行（単位行列・P^(+) + P^(-) = I・分配・1_C 倍・トレースの線型性・1_C z = z）は W によらない等号なので、 W を QQ(i) の乱数行列（種を固定）に替え、M_col = 2..4、n = 0..4 で隣の行と完全に一致することを見る。 ボール（ℝ への脱出）: 第 7・8 行は本文の W・V^(+)・V^(-) で確かめる。B = exp((1/2)K_1D)・C_± = exp((i/2)K_1H_1^(±)) は 本文の部分和と尾の上界のボール、V_2 は def_transfer_matrix の成分の式で exp(K_2 n) を実数のボールにしたもの。 W := (BV_2)B、V^(±) := (C_±V_2)C_±。M_col = 2..4、(K_1, K_2) ∈ {(1/4,1/2), (1,1)}、n = 0..4 で各行のトレースのボールが重なることを見る。 対照: 右辺から tr((V^(-))^nP^(-)) を落とすと、n = 0 で tr(W^0) = 2^M_col と 2^(M_col-1) が交わらない。 | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: ε・P^{(±)}・Y_m・Z_m・H_1^{(±)}・D・exp の部分和は `QQ(i)`、不定元の行列と数ベクトルは `QQ(i)` 上の多項式環。
- **ℝ への脱出**: exp の値（級数の極限）だけ。部分和に尾の上界 Σ_{p>N}‖S‖^p/p! を半径として足した 256 bit のボール（`exp_ball`）で囲み、V_2・V_1' の成分の exp(Kn) は Sage の 256 bit の実数のボールにする。重なりは等号の必要条件であって証明ではない。
- 範囲外: M_col ≥ 5、n ≥ 5、表に無い結合定数。証明の前段の二つの適用（W^nP^{(±)} = (V^{(±)})^nP^{(±)}）は、引いた主張 matrix_power_agrees_on_image_of_commuting_idempotent の検算が持ち、ここでは第 7・8 行のボールとして見る。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh trace_of_W_power_sector_decomposition
```

実行ログは `logs/` に保存する。
