# SageMath Check: absolute_value_of_real_or_complex_basic_properties

## 対象

**対象ラベル**: `absolute_value_of_real_or_complex_basic_properties` （structured-latex 側の安定識別子）

- ファイル: `structured-latex/content/002_linear_space_general.ts`
- ブロック: `linear_space_general_claim_absolute_value_of_real_or_complex_basic_properties`（K = ℝ・ℂ の絶対値の乗法性・三角不等式・非退化性）
- 範囲: K = ℝ の (3) の場合分けの 2 本の鎖、(1)(2)(3) の主張（K = ℝ・ℂ）

## 証明の行との対応

| 証明の行 | ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|---|
| K = ℝ、z ≥ 0: \|z\| = z、z < 0: \|z\| = -z > 0 | `check_proof_lines.sage` | def_real_absolute_value の場合分けをそのまま書いた関数で、AA の 8 点 | **PASS** | 成り立つ |
| K = ℝ の (1)(2)（real_abs_of_product・real_abs_triangle_inequality） | `check_proof_lines.sage` | AA の 8 点の 64 組 | **PASS** | 成り立つ |
| K = ℂ の (1)(2)(3)（abs_basic_properties (4)(5)(3)） | `check_proof_lines.sage` | 絶対値を √(x² + y²)（abs_basic_properties (1)）で AA に取り、QQbar の 8 点と 64 組 | **PASS** | 成り立つ |
| 対照 | `check_proof_lines.sage` | 絶対値の代わりに z ↦ z² では (2) が成り立たない（z = w = 1） | **PASS** | 成り立つ |

## 計算の帰属と範囲

- **厳密**: AA（実代数的数）と QQbar（代数的数）で確かめた。浮動小数点は使わない。
- 範囲外: 選んだ以外の点。K = ℝ の (1)(2) と K = ℂ の (1)(2)(3) は既存の主張の引用なので、値で確かめるだけにした。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh absolute_value_of_real_or_complex_basic_properties
```

実行ログは `logs/` に保存する。
