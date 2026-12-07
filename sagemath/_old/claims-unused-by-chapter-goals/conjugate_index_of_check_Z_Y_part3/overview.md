# SageMath Check: conjugate_index_of_check_Z_Y の (3)

## 対象

**対象ラベル**: `conjugate_index_of_check_Z_Y` （structured-latex 側の安定識別子。本文に残るのは (1)(2) で、この検算が確かめる (3) は参照用ノートにある）

- ファイル: `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts`（2026-12-07 に本文 `structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
  ブロック `evensector_003b_claim_conjugate_index_of_check_Z_Y` の (3) を参照用ノートへ移した）
- 範囲: もとの (3) の二つの 2 等号の鎖と主張
- 本文に残る (1)(2) の検算は `sagemath/check/conjugate_index_of_check_Z_Y/`。

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| (3) `Ž_{M+1-μ} = Ž_{(1-μ)+M} = Ž_{1-μ}`、`Y̌` も同じ | `check_index_periodicity.sage` | M = 2..5、μ = -M..2M で、Z_j・Y_j をクロネッカー積と積の成分の式で組み、係数を円分体の 1 の冪根で持って各行の和を厳密に比べる。周期性の係数の一致を項ごとにも見る。対照: Ž_{-μ} ≠ Ž_{M+1-μ} | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: 円分体の行列。
- 範囲外: M_col ≥ 6。

## 実行方法

```bash
cd sagemath/_old/claims-unused-by-chapter-goals/conjugate_index_of_check_Z_Y_part3
sage check_index_periodicity.sage
```

実行ログは `logs/` に保存してある（`sagemath/check/conjugate_index_of_check_Z_Y/` にあったときのもの）。
