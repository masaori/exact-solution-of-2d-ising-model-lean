# SageMath Check: real_finite_sequence_cauchy_schwarz

## 対象

**対象ラベル**: `real_finite_sequence_cauchy_schwarz` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/content/002_linear_space_general.ts`
- ブロック: `linear_space_general_claim_real_finite_sequence_cauchy_schwarz`（有限列に対する Cauchy--Schwarz の不等式）
- 範囲: Q = 0 の場合、Q > 0 の場合の 3 本の鎖（Σ(u_k - t v_k)² の展開、t = R/Q の代入、R² ≤ PQ）と主張

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| Σ(u_k - t v_k)² = Σ(u_k² - 2t u_k v_k + t² v_k²) = P - 2tR + t²Q | `check_proof_lines.sage` | m = 1..5 で u_k・v_k・t を不定元とする多項式環の等号 | **PASS** | 成り立つ |
| t = R/Q の代入、約分、同類項、R² = (R²/Q)·Q | `check_proof_lines.sage` | 同じ多項式環の分数体の等号 | **PASS** | 成り立つ |
| 不等号の行（0 ≤ Σ(u_k - t v_k)²、0 ≤ P - R²/Q、R²/Q ≤ P、R² ≤ PQ）と Q = 0 の場合 | `check_proof_lines.sage` | 6 個の有理数から作った m = 1, 2, 3 の列の全ての組（Q > 0 の 47730 組、Q = 0 の 258 組） | **PASS** | 成り立つ |
| 対照 | `check_proof_lines.sage` | 逆向きの不等式は u = (1, 0)、v = (0, 1) で成り立たない | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: QQ 上の多項式環・その分数体と、有理数で確かめた。浮動小数点は使わない。
- 範囲外: 確かめた以外の m と列。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh real_finite_sequence_cauchy_schwarz
```

実行ログは `logs/` に保存する。
