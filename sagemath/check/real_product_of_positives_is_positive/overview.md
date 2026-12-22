# SageMath Check: real_product_of_positives_is_positive

**対象ラベル**: `real_product_of_positives_is_positive`

- 本文: `structured-latex/content/000_calculation_formulae_20_29.ts` の「正の実数どうしの積は正」
- 検算: `check_proof_lines.sage`

本文の準備にある二つの狭義順序の分解を確かめる。続いて、二因子の非負性から積が非負であること、非零性から積が非零であること、最後に狭義順序の定義から積が正になることを、正の有理数16組で厳密に判定する。零と負の因子を含む二組は否定コントロールとする。一般の実数に対する証明は本文と Lean が担う。

実行: `sage sagemath/check/real_product_of_positives_is_positive/check_proof_lines.sage`
