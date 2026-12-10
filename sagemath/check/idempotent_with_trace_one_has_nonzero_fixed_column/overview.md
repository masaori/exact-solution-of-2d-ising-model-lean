# SageMath Check: idempotent_with_trace_one_has_nonzero_fixed_column

## 対象

**対象ラベル**: `idempotent_with_trace_one_has_nonzero_fixed_column`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_idempotent_with_trace_one_has_nonzero_fixed_column`（QQ = Q、tr Q = 1 なら Q の列に Qq = q を満たす零でない q がある）

## 証明の行との対応

`check_fixed_column.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 冒頭（列 q_k の定め方） | (q_k)_{i1} = Q_{ik}、Q = [q_1 … q_N] | **PASS** |
| 仮定 | QQ = Q、tr Q = 1 | **PASS** |
| トレースの鎖 | tr Q = Σ_i Q_ii、1 ≠ 0、零でない列がある | **PASS** |
| 列の鎖 | (Qq_k)_{i1} = ([Qq_1 … Qq_N])_{ik} = (Q[q_1 … q_N])_{ik} = (QQ)_{ik} = Q_{ik} = (q_k)_{i1}（最初の零でない列、全 i）と q_k ≠ O、Qq_k = q_k | **PASS** |
| 否定コントロール | 冪等でない 2Q の最初の零でない列は 2Q で固定されない。冪等でトレース 0 の零行列には零でない列が無い | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`。
- 対象の Q: (a) 選択則の章の Q̂_ϵ（M_col = 2, 3, 4、K_2 = log 2、Y = exp(2K_1) は (11/10)^4（e(0) > 0）・16（e(0) < 0）・5/3（e(0) = 0）、全ての ϵ。数体 K の上で厳密）。
  (b) 階数 1 の有理数の射影 v w^T/(w^T v) を有理数の正則行列で相似変換したもの（M_col = 1, 2, 3, 4、各 6 個。対角成分に 0 を含む例を含む）。
- **浮動小数点は使わない。**

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh idempotent_with_trace_one_has_nonzero_fixed_column
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
