# SageMath Check: matrix_power_norm_bound

## 対象

**対象ラベル**: `matrix_power_norm_bound` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/content/003_exp_linear_map.ts`
- ブロック: `exp_linear_map_claim_matrix_power_norm_bound`（m ≥ 1 で ‖A^m‖ ≤ ‖A‖^m）
- 範囲: 帰納法の基底（m = 1 は等号）と帰納段の鎖の 4 行、主張

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| m = 1 は等号 | `check_proof_lines.sage` | ‖A^1‖ = ‖A‖ | **PASS** | 成り立つ |
| ‖A^{m+1}‖ = ‖A^m A‖ ≤ ‖A^m‖·‖A‖ ≤ ‖A‖^m·‖A‖ = ‖A‖^{m+1} | `check_proof_lines.sage` | K = ℝ の 4 個（QQ 成分）と K = ℂ の 2 個（QQ(i) 成分）の行列、m = 1..6 の 36 組で各行 | **PASS** | 成り立つ |
| 主張 | `check_proof_lines.sage` | 同じ行列で m = 1..7 | **PASS** | 成り立つ |
| 対照 | `check_proof_lines.sage` | 逆向き ‖A‖^m ≤ ‖A^m‖ は冪零行列 [[0, 1], [0, 0]]、m = 2 で成り立たない | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: 行列は QQ と QQ(i) の成分、ノルムは成分の絶対値の平方和の平方根を AA（実代数的数）で取った。浮動小数点は使わない。
- 範囲外: 確かめた以外の行列と m。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh matrix_power_norm_bound
```

実行ログは `logs/` に保存する。
