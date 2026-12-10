# SageMath Check: epsilon_minus_projector_on_epsilon_eigen_matrix

## 対象

**対象ラベル**: `epsilon_minus_projector_on_epsilon_eigen_matrix`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_epsilon_minus_projector_on_epsilon_eigen_matrix`（εQ = Qε = ηQ ⇒ P^(−)Q = QP^(−) = (1/2)(1 − η)Q）

## 証明の行との対応

`check_minus_projector.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 仮定 | Q := AXA（A = (1/2)(I + ηε)、X は QQ(i) の乱数）が εQ = Qε = ηQ を満たす | **PASS** |
| 準備 1 | 1 − (1/2)(1 + η) = (1/2)(1 − η) の鎖の各行（QQ(i)） | **PASS** |
| 準備 2・準備 3 | P^(+)Q + P^(−)Q = Q、QP^(+) + QP^(−) = Q の鎖の各行 | **PASS** |
| 左から掛けた鎖 | 各行を隣と比べる（M_col = 2, 3、η = ±1） | **PASS** |
| 右から掛けた鎖 | 各行を隣と比べる（M_col = 2, 3、η = ±1） | **PASS** |
| 否定コントロール | 仮定を満たさない X では主張が崩れる | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- 全て QQ（または QQ(i)）で厳密。浮動小数点は使わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_minus_projector_on_epsilon_eigen_matrix
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。
