# SageMath Check: complex_one_ne_negative_complex_one

## 対象

**対象ラベル**: `complex_one_ne_negative_complex_one`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_complex_one_ne_negative_complex_one`（1_ℂ ≠ −1_ℂ）

## 証明の行との対応

`check_one.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 鎖の 1 行目 | 2_ℂ = 1_ℂ + 1_ℂ | **PASS** |
| 鎖の 3 行目 | (−1_ℂ) + 1_ℂ = 0_ℂ | **PASS** |
| 単射性と 2 ≠ 0 | 2 ≠ 0、2_ℂ・0_ℂ の実部が 2・0 | **PASS** |
| 否定コントロール | 仮定を当てた 2 行目 1_ℂ + 1_ℂ = (−1_ℂ) + 1_ℂ は実際には成り立たない | **PASS** |
| 結論 | 1_ℂ ≠ −1_ℂ | **PASS** |

## 計算の帰属と範囲

- QQbar（ℂ の部分体）と QQ で厳密に比べる。浮動小数点は使わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh complex_one_ne_negative_complex_one
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
