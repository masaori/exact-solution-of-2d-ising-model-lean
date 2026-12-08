# SageMath Check: def_hat_index_set

## 対象

**対象ラベル**: `def_hat_index_set`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`
- ブロック: `minus_sector_definition_hat_index_set`（整数運動量の添字集合 M̂ = {1..M_col}、M̂° = {1..M_col-1}、共役添字 μ̄）
- 範囲: 定義の後の三つの性質（共役添字の閉性・対の判定とデルタの等式・自己共役な添字）と、その証明の各文

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| 共役添字の閉性（不等式の変形 `1 ≤ μ ≤ M-1 → -(M-1) ≤ -μ ≤ -1 → 1 ≤ M-μ ≤ M-1`）、対の判定 (⇐)（`μ+μ̄ = 1·M`、`2M`）、(⇒)（`2 ≤ μ+ν ≤ 2M`、`l ∈ {1, 2}`、l = 2 と l = 1 の場合）、デルタの等式、自己共役な添字（`μ̄ = μ ⟺ M = 2μ`、`2μ = M ⟹ μ ∈ M̂°`） | `check_index_properties.sage` | M_col = 2..40 の全ての μ, ν ∈ M̂ で、証明の各文の不等式・等式・場合分けを `ZZ` で全て確かめる。デルタは `def_delta_M` の定義どおりに組む。自己共役な添字の個数（M が偶数なら 2、奇数なら 1）と μ̄̄ = μ も見る。対照: 共役を半整数運動量の側の M+1-μ にすると全ての M で「≡ 0 (mod M)」が崩れ、零モードの共役を 0 にすると閉性が崩れる | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: 整数（`ZZ`）だけで、浮動小数点と ℝ/ℂ への脱出はない。
- 範囲外: M_col ≥ 41。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh def_hat_index_set
```

実行ログは `logs/` に保存する。
