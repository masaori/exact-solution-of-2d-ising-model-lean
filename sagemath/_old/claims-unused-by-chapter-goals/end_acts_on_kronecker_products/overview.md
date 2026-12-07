# SageMath Check: クロネッカー積で作る行列の作用

## 対象

**対象ラベル**: `end_acts_on_kronecker_products` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/content/004_transfer_matrix.ts`（ブロック `transfer_matrix_claim_end_acts_on_kronecker_products`）
- 2026-12-07: 主張と証明は、代表の指示（Lean で最終定理に繋がらないものを参照用ノートへ移すのは承認を要しない）で本文から参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` の `note_transfer_matrix_claim_end_acts_on_kronecker_products_unused_by_chapter_goals` へ退避した。この検算は、退避したノートの証明の検算として残す。
- 範囲: クロネッカー積で作る行列がクロネッカー積で作る数ベクトルへ作用する等式

## チェック一覧

| ファイル | 検証内容 | ステータス | 結果 |
|---------|---------|-----------|------|
| `check_tensor_action.sage` | 有理数成分について因子数1から4までの作用等式 | PASS | 4件、厳密等号ですべて一致 |

## 備考

- すべて `QQ` 上の厳密等号で検証し、浮動小数点と実数解析への脱出は使わない。

## 実行方法

```bash
sage sagemath/_old/claims-unused-by-chapter-goals/end_acts_on_kronecker_products/check_tensor_action.sage
```
