# SageMath Check: nonnegative_real_square_is_monotone

## 対象

**対象ラベル**: `nonnegative_real_square_is_monotone` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/content/002_linear_space_general.ts`
- ブロック: `linear_space_general_claim_nonnegative_real_square_is_monotone`（u, v ∈ ℝ_{≥0} で u ≤ v なら u² ≤ v²）
- 範囲: 証明の鎖の 4 行と主張

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| u² = u·u、v·v = v² | `check_proof_lines.sage` | QQ[u, v] の等号 | **PASS** | 成り立つ |
| u·u ≤ v·u、v·u ≤ v·v | `check_proof_lines.sage` | 差を u(v - u)、v(v - u) に因数分解（QQ[u, v]）し、仮定 0 ≤ u ≤ v の下で符号が決まることを見る。AA の 9 点の組のうち u ≤ v の 45 組で各行を厳密に | **PASS** | 成り立つ |
| 主張 | `check_proof_lines.sage` | 同じ 45 組で u² ≤ v² | **PASS** | 成り立つ |
| 対照 | `check_proof_lines.sage` | u ≥ 0 を外すと成り立たない（u = -2, v = 1） | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: すべて QQ[u, v] と AA（実代数的数）で確かめた。浮動小数点は使わない。
- 範囲外: 選んだ以外の点。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh nonnegative_real_square_is_monotone
```

実行ログは `logs/` に保存する。
