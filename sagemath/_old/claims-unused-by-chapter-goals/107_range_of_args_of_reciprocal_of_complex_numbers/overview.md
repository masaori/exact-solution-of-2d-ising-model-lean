# SageMath Check: 107_range_of_args_of_reciprocal_of_complex_numbers

## 対象

**対象ラベル**: `range_of_args_of_reciprocal_of_complex_numbers` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts`（もとは `structured-latex/content/000_calculation_formulae_30_44.ts`）
- 2026-12-07: 主張と証明は、代表の指示（Lean で最終定理に繋がらないものを参照用ノートへ移すのは承認を要しない）で本文から参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` の `note_calculation_formulae_036_claim_arg_of_reciprocal_unused_by_chapter_goals` へ退避した。この検算は、退避したノートの証明の検算として残す。

- 範囲: arg^[0,2π)(1/z) = 0 または 2π − arg z

arg z = 0 のときだけ 0 になる（2π ではない）ことが要点。両方の場合を踏む。

## チェック一覧

| # | ファイル | 検証内容 | 判定数 | 最大相対誤差 | ステータス |
|---|---------|---------|-------|------------|-----------|
| 01 | `check_01_arg_recip.sage` | 場合分けの両方 | 79 | 0.000e+00 | **PASS** |

許容誤差は既定の相対誤差 `1.0e-09`（成分の最大絶対値で正規化）。既定から変更していない。

## 実行時に出力された観測値

```
  arg z = 0 の場合 4 件、0 < arg z < 2pi の場合 74 件
```

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh 107
```

実行ログは `sagemath/_old/claims-unused-by-chapter-goals/107_range_of_args_of_reciprocal_of_complex_numbers/logs/` に保存してある（この表の数値はそのログから取った）。
