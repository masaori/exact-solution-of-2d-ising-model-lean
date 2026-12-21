/-
# 具体版: `V^{(+)}` と `T_{(V^{(+)})}` の定義

対応する人手証明のラベル: **`V1_plus_half_invertible` / `V2_invertible` /
`V_plus_factors_invertible` / `def_T_V_plus` / `T_V_plus_is_conjugation`**
（正本はいずれも `structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts`）

`H_1^{(+)}`（`def_H1_plus`）は章 004 の `Ising2D.H1plus`、`(V_1^{(+)})^{1/2}`（`def_V1_plus_square_root`）と
その平方根性（`V1_plus_square_root_property`。人手の正本は最大固有値に属する固有ベクトルの章のファイル
`eigenvalue_problem_eigenvector_of_max_eigenvalue.ts`）、`V^{(+)}`（`def_V_plus`）は章 010 の
`Ising2D.V1plusHalf` / `Ising2D.V1_plus_square_root_property` / `Ising2D.VPlusOfTransfer`
（`PartitionFunction/ProjectionAndJordanWigner/DefinitionV1PlusSquareRoot.lean`）である。人手の本文はこれらの定義を章 010 の 1 か所に
まとめ、章 014 の重複定義を削除した。

**必要十分版**は `Ising2D/NecSuf/TVActionSandwich.lean`（`Ising2D.NecSuf.expUnits` /
`smulUnitsAlg` / `TV_sandwich_actsBy`）。本ファイルの内容のうち
「`exp` は単元」「スカラー倍は単元性を保つ」「3 つの共役の合成は積による共役」は
いずれも**環と代数の構造だけ**で成り立ち、行列であることもテンソル冪であることも
効いていない（必要十分版の冒頭コメント参照）。

## 原文の定義と主張

  `T_{(V^{(+)})}(X) := T_{(V_1^{(+)})^{1/2}}(T_{V_2}(T_{(V_1^{(+)})^{1/2}}(X)))`

  (1) `(V_1^{(+)})^{1/2}`, `V_2`, `V^{(+)}` は可逆
  (2) `T_{(V^{(+)})} = T_{V^{(+)}}`

## 形式化の方針

`(V_1^{(+)})^{1/2}` とその単元は章 010 の `Ising2D.V1plusHalf` / `V1plusHalfUnits`。
`(−)` 版は (−) セクターの章の `V1minusHalf`（`EigenvalueProblem/MinusSectorDiagonalization/DefinitionV1MinusSquareRoot.lean`）である。

### `V_2` について

人手の `V_2` は `def_transfer_matrix` の成分定義 `Ising2D.V2` であり、人手 `def_V_plus` は
`V2_exponential_representation` を引いて `V_2 = (2s_2)^{M/2}exp(iK_2^*H_2)` と書いてから `V^{(+)}` を定める。
Lean の `VPlus M s2 K1 K2star` は、この右辺の式 `V2H2Form`
（`s2`, `K2star` は独立な引数）で定義した一般化であり、章 015〜018 の一部の定理はこの一般形のまま述べてある。
人手の `V_2` から作った `V^{(+)}` と一致するのは `s2 = sinh 2K_2`, `K2star = K_2^*` のとき
（`VPlusOfTransfer_eq_VPlus`）。`T_{(V^{(+)})}`（`TVPlus`）は人手の `V_2` の単元 `V2Units` で定義する。人手の `V_2` の可逆性
（`V2_invertible`）は `isUnit_V2`、その単元は `V2Units`（人手の二つの鎖 `V2_mul_V2Inv`・`V2Inv_mul_V2` から作り、
逆元は人手の `(a^{-1})_ℂ exp(-Y)`（`V2Units_inv_val`））。
原文が「`exp(X)` の `1/2` 乗」と書いているものを Lean では最初から `exp(X/2)` としている点も
既存の定義と同じである（原文もこの章では最初から `exp((i/2)K_1H_1^{(+)})` を定義に採っている）。
-/
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionTgAndTV
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimTensorPowConjugationIsRingHom
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionV1PlusSquareRoot
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimV2InZY
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimTensorPowExpOfNegativeIsLeftInverse
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionTensorPowInvertibleElementsProduct
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimSecondTransferMatrixPauliForm

namespace Ising2D

variable {M : ℕ}

/-! ## `V^{(+)}` -/

/-- `V^{(+)} := (V_1^{(+)})^{1/2} V_2 (V_1^{(+)})^{1/2}` の補助の一般形: `V_2` を
`V2_exponential_representation` の右辺の式 `V2H2Form M s2 K2star`（`s2`, `K2star` は独立な引数）で書いたもの。
人手 `def_V_plus` の `V^{(+)}`（`Ising2D.VPlusOfTransfer`）とは `VPlusOfTransfer_eq_VPlus` で一致する。 -/
noncomputable def VPlus (M : ℕ) (s2 : ℝ) (K1 K2star : ℂ) : TensorPow M :=
  V1plusHalf M K1 * V2H2Form M s2 K2star * V1plusHalf M K1

/-- **原文 `V1_plus_half_invertible`**: `(V_1^{(+)})^{1/2}` は可逆。
`exp_of_negative_is_left_inverse` を指数の引数とその負に適用し、左右の逆の等式から単元を作る。 -/
theorem isUnit_V1plusHalf (K1 : ℂ) : IsUnit (V1plusHalf M K1) := by
  let X : TensorPow M := ((Complex.I / 2) * K1) • H1plus M
  have hright : matExp X * matExp (-X) = 1 := by
    have h := matExp_neg_mul_matExp_tensorPow (-X)
    rw [neg_neg_tensorPow] at h
    exact h
  have hleft : matExp (-X) * matExp X = 1 := matExp_neg_mul_matExp_tensorPow X
  exact ⟨⟨V1plusHalf M K1, matExp (-X), by simpa only [V1plusHalf] using hright,
    by simpa only [V1plusHalf] using hleft⟩, rfl⟩

/-! ## 人手の `V_2`（`def_transfer_matrix`）で書いた形 -/

/-- **人手 `def_second_transfer_matrix_prefactor_abbreviation`**: 正の列数と結合定数のもとで
`a := (2s_2)^{M_col/2}`。`s_2 = sinh(2K_2)` であり、右辺は前係数の定義を使う。 -/
noncomputable def secondTransferPrefactorAbbreviation (M : ℕ) (_hM : 0 < M)
    {K2 : ℝ} (_hK2 : 0 < K2) : ℝ :=
  secondTransferPrefactor M K2

/-- **人手 `def_exponent_of_second_transfer_matrix`**: `Y := i(K_2^*)_ℂ H_2`。
列数と結合定数の前提は本文の定義と同じ。 -/
noncomputable def secondTransferExponent (M : ℕ) (_hM : 0 < M)
    {K2 : ℝ} (_hK2 : 0 < K2) : TensorPow M :=
  (Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M

/-! ### 人手 `V2_invertible`: `V_2 ∈ R^×` と `V_2^{-1} = (a^{-1})_ℂ exp(-Y)`

人手の `a := (2s_2)^{M_col/2}`（`s_2 = sinh 2K_2`）は Lean の `(2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2)`、
`Y := (i(K_2^*)_ℂ)H_2` は `(Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M` である（Lean は `a`・`Y` に名前を置かず式で書く）。
人手の二つの鎖 `V_2h = I`・`hV_2 = I`（`h := (a^{-1})_ℂ exp(-Y)`）を `V2_mul_V2Inv`・`V2Inv_mul_V2` が 1 行ずつ受け持ち、
単元 `V2Units` はこの `h` を逆元に持つ（人手の「`def_invertible_elements_of_R` の可逆の定義（`g → V_2`, `h → h`）」）。
人手の 2〜4 行目（`V2_exponential_representation`、`a`・`Y` の置き方）は、Lean では `V2_exponential_representation` の書き換えと
`V2H2Form` の定義の展開（`rfl`）の 1 段である。`scalar_multiple_is_associative` は `TensorPow M` の具体版
`scalar_multiple_is_associative_tensorPow` で受ける。 -/

/-- 人手 `V2_invertible` の `a ∈ ℝ_{>0}`（`def_indexed_hyperbolic_abbreviations` の `s_2 = sinh 2K_2`、
`def_second_transfer_matrix_prefactor`）。Lean の `a` は `Real.rpow` なので `Real.rpow_pos_of_pos` で作る。
人手の 2 行の鎖（`s_2` の略記、`def_second_transfer_matrix_prefactor`）と 1 対 1 ではない（`ClaimConstantCEvenSector.lean` の
準備の `a ∈ ℝ_{>0}` と同じ書き方。状態台帳の残りの件）。 -/
theorem V2_prefactor_pos {K2 : ℝ} (hK2 : 0 < K2) (M : ℕ) :
    0 < (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) :=
  Real.rpow_pos_of_pos (secondTransferPrefactor_base_pos hK2) _

/-- **人手 `V2_invertible` の 1 本目の鎖**: `V_2h = I`（`h := (a^{-1})_ℂ exp(-Y)`）。人手の 13 行と 1 対 1
（1 行目（`h` の置き方）は主張が `h` を展開した式なので段を持たず、2〜4 行目は 1 段）。 -/
theorem V2_mul_V2Inv_text (hM : 0 < M) {K2 : ℝ} (hK2 : 0 < K2) :
    V2 M K2 * ((((secondTransferPrefactorAbbreviation M hM hK2)⁻¹ : ℝ) : ℂ) •
        matExp (-(secondTransferExponent M hM hK2))) = 1 := by
  let a : ℝ := secondTransferPrefactorAbbreviation M hM hK2
  let Y : TensorPow M := secondTransferExponent M hM hK2
  have ha : a = (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) := by
    simp only [a, secondTransferPrefactorAbbreviation, secondTransferPrefactor_eq_rpow hK2]
  have hY : Y = (Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M := rfl
  have hane : a ≠ 0 := ha ▸ (ne_of_gt (V2_prefactor_pos hK2 M))
  calc V2 M K2 * (((a⁻¹ : ℝ) : ℂ) • matExp (-Y))
      = ((a : ℂ) • matExp Y) * (((a⁻¹ : ℝ) : ℂ) • matExp (-Y)) := by
        rw [V2_exponential_representation hK2, ha, hY]; rfl
        -- `V2_exponential_representation`、`a`・`Y` の置き方（`K_2^*`・`a` は `inclusion_rr_to_cc` の像）
    _ = (a : ℂ) • (matExp Y * (((a⁻¹ : ℝ) : ℂ) • matExp (-Y))) :=
        smul_mul_matrix_tensorPow _ _ _                    -- `scalar_multiple_factors_out_of_left_factor`
    _ = (a : ℂ) • (((a⁻¹ : ℝ) : ℂ) • (matExp Y * matExp (-Y))) := by
        rw [mul_smul_matrix_tensorPow]                     -- `scalar_multiple_factors_out_of_right_factor`
    _ = ((a : ℂ) * ((a⁻¹ : ℝ) : ℂ)) • (matExp Y * matExp (-Y)) :=
        scalar_multiple_is_associative_tensorPow _ _ _     -- `scalar_multiple_is_associative`
    _ = ((a * a⁻¹ : ℝ) : ℂ) • (matExp Y * matExp (-Y)) := by
        rw [real_inclusion_mul]                            -- `real_inclusion_preserves_product`（`a → a`, `b → a^{-1}`）
    _ = ((1 : ℝ) : ℂ) • (matExp Y * matExp (-Y)) := by
        rw [mul_inv_cancel₀ hane]                          -- ℝ で `aa^{-1} = 1`
    _ = (1 : ℂ) • (matExp Y * matExp (-Y)) := by
        rw [← complex_one_eq_ofReal_one]                   -- `1_ℂ` は `inclusion_rr_to_cc` の略記 `r_ℂ` の `r = 1`
    _ = matExp Y * matExp (-Y) := one_smul_tensorPow _     -- `scalar_multiple_by_one`
    _ = matExp (-(-Y)) * matExp (-Y) := by
        rw [neg_neg_tensorPow]                             -- `matrix_double_negation`（`A → Y`）
    _ = 1 := matExp_neg_mul_matExp_tensorPow _             -- `exp_of_negative_is_left_inverse`（`A → -Y`）

/-- **人手 `V2_invertible` の 2 本目の鎖**: `hV_2 = I`。人手の 12 行と 1 対 1
（1 行目（`h` の置き方）は主張が `h` を展開した式なので段を持たず、2〜4 行目は 1 段）。 -/
theorem V2Inv_mul_V2_text (hM : 0 < M) {K2 : ℝ} (hK2 : 0 < K2) :
    ((((secondTransferPrefactorAbbreviation M hM hK2)⁻¹ : ℝ) : ℂ) •
        matExp (-(secondTransferExponent M hM hK2))) * V2 M K2 = 1 := by
  let a : ℝ := secondTransferPrefactorAbbreviation M hM hK2
  let Y : TensorPow M := secondTransferExponent M hM hK2
  have ha : a = (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) := by
    simp only [a, secondTransferPrefactorAbbreviation, secondTransferPrefactor_eq_rpow hK2]
  have hY : Y = (Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M := rfl
  have hane : a ≠ 0 := ha ▸ (ne_of_gt (V2_prefactor_pos hK2 M))
  calc (((a⁻¹ : ℝ) : ℂ) • matExp (-Y)) * V2 M K2
      = (((a⁻¹ : ℝ) : ℂ) • matExp (-Y)) * ((a : ℂ) • matExp Y) := by
        rw [V2_exponential_representation hK2, ha, hY]; rfl
        -- `V2_exponential_representation`、`a`・`Y` の置き方（`K_2^*`・`a` は `inclusion_rr_to_cc` の像）
    _ = ((a⁻¹ : ℝ) : ℂ) • (matExp (-Y) * ((a : ℂ) • matExp Y)) :=
        smul_mul_matrix_tensorPow _ _ _                    -- `scalar_multiple_factors_out_of_left_factor`
    _ = ((a⁻¹ : ℝ) : ℂ) • ((a : ℂ) • (matExp (-Y) * matExp Y)) := by
        rw [mul_smul_matrix_tensorPow]                     -- `scalar_multiple_factors_out_of_right_factor`
    _ = (((a⁻¹ : ℝ) : ℂ) * (a : ℂ)) • (matExp (-Y) * matExp Y) :=
        scalar_multiple_is_associative_tensorPow _ _ _     -- `scalar_multiple_is_associative`
    _ = ((a⁻¹ * a : ℝ) : ℂ) • (matExp (-Y) * matExp Y) := by
        rw [real_inclusion_mul]                            -- `real_inclusion_preserves_product`（`a → a^{-1}`, `b → a`）
    _ = ((1 : ℝ) : ℂ) • (matExp (-Y) * matExp Y) := by
        rw [inv_mul_cancel₀ hane]                          -- ℝ で `a^{-1}a = 1`
    _ = (1 : ℂ) • (matExp (-Y) * matExp Y) := by
        rw [← complex_one_eq_ofReal_one]                   -- `1_ℂ` は `inclusion_rr_to_cc` の略記 `r_ℂ` の `r = 1`
    _ = matExp (-Y) * matExp Y := one_smul_tensorPow _     -- `scalar_multiple_by_one`
    _ = 1 := matExp_neg_mul_matExp_tensorPow _             -- `exp_of_negative_is_left_inverse`（`A → Y`）

private theorem V2_mul_V2Inv_general {K2 : ℝ} (hK2 : 0 < K2) :
    V2 M K2 * (((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2))⁻¹ : ℝ) : ℂ) •
        matExp (-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M))) = 1 := by
  set a : ℝ := (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) with ha
  set Y : TensorPow M := (Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M with hY
  have hane : a ≠ 0 := ne_of_gt (V2_prefactor_pos hK2 M)
  calc V2 M K2 * (((a⁻¹ : ℝ) : ℂ) • matExp (-Y))
      = ((a : ℂ) • matExp Y) * (((a⁻¹ : ℝ) : ℂ) • matExp (-Y)) := by
        rw [V2_exponential_representation hK2]; rfl
        -- `V2_exponential_representation`、`a`・`Y` の置き方（`K_2^*`・`a` は `inclusion_rr_to_cc` の像）
    _ = (a : ℂ) • (matExp Y * (((a⁻¹ : ℝ) : ℂ) • matExp (-Y))) :=
        smul_mul_matrix_tensorPow _ _ _                    -- `scalar_multiple_factors_out_of_left_factor`
    _ = (a : ℂ) • (((a⁻¹ : ℝ) : ℂ) • (matExp Y * matExp (-Y))) := by
        rw [mul_smul_matrix_tensorPow]                     -- `scalar_multiple_factors_out_of_right_factor`
    _ = ((a : ℂ) * ((a⁻¹ : ℝ) : ℂ)) • (matExp Y * matExp (-Y)) :=
        scalar_multiple_is_associative_tensorPow _ _ _     -- `scalar_multiple_is_associative`
    _ = ((a * a⁻¹ : ℝ) : ℂ) • (matExp Y * matExp (-Y)) := by
        rw [real_inclusion_mul]                            -- `real_inclusion_preserves_product`（`a → a`, `b → a^{-1}`）
    _ = ((1 : ℝ) : ℂ) • (matExp Y * matExp (-Y)) := by
        rw [mul_inv_cancel₀ hane]                          -- ℝ で `aa^{-1} = 1`
    _ = (1 : ℂ) • (matExp Y * matExp (-Y)) := by
        rw [← complex_one_eq_ofReal_one]                   -- `1_ℂ` は `inclusion_rr_to_cc` の略記 `r_ℂ` の `r = 1`
    _ = matExp Y * matExp (-Y) := one_smul_tensorPow _     -- `scalar_multiple_by_one`
    _ = matExp (-(-Y)) * matExp (-Y) := by
        rw [neg_neg_tensorPow]                             -- `matrix_double_negation`（`A → Y`）
    _ = 1 := matExp_neg_mul_matExp_tensorPow _             -- `exp_of_negative_is_left_inverse`（`A → -Y`）

/-- 正の列数を仮定しない補助等式。零列数で `V2Inv_mul_V2` を示すために使う。 -/
private theorem V2Inv_mul_V2_general {K2 : ℝ} (hK2 : 0 < K2) :
    (((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2))⁻¹ : ℝ) : ℂ) •
        matExp (-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M))) * V2 M K2 = 1 := by
  set a : ℝ := (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) with ha
  set Y : TensorPow M := (Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M with hY
  have hane : a ≠ 0 := ne_of_gt (V2_prefactor_pos hK2 M)
  calc (((a⁻¹ : ℝ) : ℂ) • matExp (-Y)) * V2 M K2
      = (((a⁻¹ : ℝ) : ℂ) • matExp (-Y)) * ((a : ℂ) • matExp Y) := by
        rw [V2_exponential_representation hK2]; rfl
        -- `V2_exponential_representation`、`a`・`Y` の置き方（`K_2^*`・`a` は `inclusion_rr_to_cc` の像）
    _ = ((a⁻¹ : ℝ) : ℂ) • (matExp (-Y) * ((a : ℂ) • matExp Y)) :=
        smul_mul_matrix_tensorPow _ _ _                    -- `scalar_multiple_factors_out_of_left_factor`
    _ = ((a⁻¹ : ℝ) : ℂ) • ((a : ℂ) • (matExp (-Y) * matExp Y)) := by
        rw [mul_smul_matrix_tensorPow]                     -- `scalar_multiple_factors_out_of_right_factor`
    _ = (((a⁻¹ : ℝ) : ℂ) * (a : ℂ)) • (matExp (-Y) * matExp Y) :=
        scalar_multiple_is_associative_tensorPow _ _ _     -- `scalar_multiple_is_associative`
    _ = ((a⁻¹ * a : ℝ) : ℂ) • (matExp (-Y) * matExp Y) := by
        rw [real_inclusion_mul]                            -- `real_inclusion_preserves_product`（`a → a^{-1}`, `b → a`）
    _ = ((1 : ℝ) : ℂ) • (matExp (-Y) * matExp Y) := by
        rw [inv_mul_cancel₀ hane]                          -- ℝ で `a^{-1}a = 1`
    _ = (1 : ℂ) • (matExp (-Y) * matExp Y) := by
        rw [← complex_one_eq_ofReal_one]                   -- `1_ℂ` は `inclusion_rr_to_cc` の略記 `r_ℂ` の `r = 1`
    _ = matExp (-Y) * matExp Y := one_smul_tensorPow _     -- `scalar_multiple_by_one`
    _ = 1 := matExp_neg_mul_matExp_tensorPow _             -- `exp_of_negative_is_left_inverse`（`A → Y`）

/-- 正の列数では本文の係数と指数の定義を用い、零列数では同じ行列等式を使う。 -/
theorem V2_mul_V2Inv {K2 : ℝ} (hK2 : 0 < K2) :
    V2 M K2 * (((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2))⁻¹ : ℝ) : ℂ) •
        matExp (-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M))) = 1 := by
  by_cases hM : 0 < M
  · simpa only [secondTransferPrefactorAbbreviation, secondTransferPrefactor_eq_rpow hK2,
      secondTransferExponent] using V2_mul_V2Inv_text hM hK2
  · exact V2_mul_V2Inv_general hK2

/-- 正の列数では本文の係数と指数の定義を用い、零列数では同じ行列等式を使う。 -/
theorem V2Inv_mul_V2 {K2 : ℝ} (hK2 : 0 < K2) :
    (((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2))⁻¹ : ℝ) : ℂ) •
        matExp (-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M))) * V2 M K2 = 1 := by
  by_cases hM : 0 < M
  · simpa only [secondTransferPrefactorAbbreviation, secondTransferPrefactor_eq_rpow hK2,
      secondTransferExponent] using V2Inv_mul_V2_text hM hK2
  · exact V2Inv_mul_V2_general hK2

/-- 人手の `V_2`（`def_transfer_matrix`、`K_2 > 0`）を単元として。人手 `V2_invertible` の最後の 2 行のとおり、
上の二つの積から `def_invertible_elements_of_R` の可逆の定義（`g → V_2`, `h → (a^{-1})_ℂ exp(-Y)`）で作る。
-/
noncomputable def V2Units (M : ℕ) {K2 : ℝ} (hK2 : 0 < K2) : (TensorPow M)ˣ where
  val := V2 M K2
  inv := (((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2))⁻¹ : ℝ) : ℂ) •
    matExp (-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M)))
  val_inv := V2_mul_V2Inv hK2
  inv_val := V2Inv_mul_V2 hK2

/-- **人手 `V2_invertible` の逆元**: `V_2^{-1} = (a^{-1})_ℂ exp(-Y)`（`def_invertible_elements_of_R` の逆元の一意性と記号
`g^{-1}`。Lean の単元の逆元は `V2Units` の作り方のとおり）。 -/
theorem V2Units_inv_val {K2 : ℝ} (hK2 : 0 < K2) :
    (((V2Units M hK2)⁻¹ : (TensorPow M)ˣ) : TensorPow M)
      = (((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2))⁻¹ : ℝ) : ℂ) •
          matExp (-((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M))) := rfl

/-- **原文 `V2_invertible`**: `V_2`（`def_transfer_matrix` の `V_2`、`K_2 > 0`）は可逆。 -/
theorem isUnit_V2 {K2 : ℝ} (hK2 : 0 < K2) : IsUnit (V2 M K2) := ⟨V2Units M hK2, rfl⟩

/-- **人手 `def_V_plus` の `V^{(+)}` と補助の一般形の一致**:
`(V_1^{(+)})^{1/2} V_2 (V_1^{(+)})^{1/2}`（`VPlusOfTransfer`）は `VPlus` の `s_2 = sinh 2K_2`, `K_2^*` での値
（人手 `def_V_plus` が引く `V2_exponential_representation` による）。 -/
theorem VPlusOfTransfer_eq_VPlus {K2 : ℝ} (hK2 : 0 < K2) (K1 : ℂ) :
    VPlusOfTransfer M K1 K2 = VPlus M (Real.sinh (2 * K2)) K1 ((Kstar K2 : ℝ) : ℂ) := by
  rw [VPlusOfTransfer, V2_exponential_representation hK2, VPlus]

/-- 人手の `V_2` を用いた `V^{(+)}` の単元。 -/
noncomputable def VPlusOfTransferUnits (M : ℕ) {K2 : ℝ} (hK2 : 0 < K2) (K1 : ℂ) :
    (TensorPow M)ˣ :=
  V1plusHalfUnits M K1 * V2Units M hK2 * V1plusHalfUnits M K1

@[simp]
theorem VPlusOfTransferUnits_val {K2 : ℝ} (hK2 : 0 < K2) (K1 : ℂ) :
    ((VPlusOfTransferUnits M hK2 K1 : (TensorPow M)ˣ) : TensorPow M) =
      VPlusOfTransfer M K1 K2 := rfl

/-- 人手 `def_invertible_elements_of_R` (ii) の行列の積への適用。 -/
private theorem isUnit_mul_tensorPow {g1 g2 : TensorPow M}
    (hg1 : IsUnit g1) (hg2 : IsUnit g2) : IsUnit (g1 * g2) := by
  obtain ⟨u1, hu1⟩ := hg1
  obtain ⟨u2, hu2⟩ := hg2
  rw [← hu1, ← hu2]
  exact ⟨⟨(u1 : TensorPow M) * u2,
      ((u2⁻¹ : (TensorPow M)ˣ) : TensorPow M) * ((u1⁻¹ : (TensorPow M)ˣ) : TensorPow M),
      invertible_product_right_inverse_tensorPow u1.mul_inv u2.mul_inv,
      invertible_product_left_inverse_tensorPow u1.inv_mul u2.inv_mul⟩, rfl⟩

/-- **原文 `V_plus_factors_invertible`**: 実際の `V_2` で定めた `V^{(+)}` は可逆。 -/
theorem isUnit_VPlus {K2 : ℝ} (hK2 : 0 < K2) (K1 : ℂ) :
    IsUnit (VPlusOfTransfer M K1 K2) := by
  have hB := isUnit_V1plusHalf (M := M) K1
  have hV2 := isUnit_V2 (M := M) hK2
  change IsUnit ((V1plusHalf M K1 * V2 M K2) * V1plusHalf M K1)
  exact isUnit_mul_tensorPow (isUnit_mul_tensorPow hB hV2) hB

/-! ## `T_{(V^{(+)})}` -/

/-- **原文 `def_T_V_plus`**: `T_{(V^{(+)})} := T_{(V_1^{(+)})^{1/2}} ∘ T_{V_2} ∘ T_{(V_1^{(+)})^{1/2}}`
（`V_2` は `def_transfer_matrix` の `V_2`。`TV g_1 g_2` は `T_{g_1} ∘ T_{g_2} ∘ T_{g_1}`）。 -/
noncomputable def TVPlus (M : ℕ) {K2 : ℝ} (hK2 : 0 < K2) (K1 : ℂ) :
    TensorPow M → TensorPow M :=
  TV (V1plusHalfUnits M K1) (V2Units M hK2)

/-- **原文 `T_V_plus_is_conjugation`**: 実際の `V_2` による三つの共役の合成は
`V^{(+)} = (V_1^{(+)})^{1/2} V_2 (V_1^{(+)})^{1/2}` による共役である。人手の準備の 4 行（可逆性）と 8 行の鎖と 1 対 1。
人手の準備の `T_g = T'_g`（`def_T_g` の `T_g` と `mat_conj` の `T_B` が同じ式 `(gX)g^{-1}` であること）は、Lean では
どちらも `TConj` の定義そのもので、段を持たない。合成則の 2 か所は `Mat(2^M, ℂ)` の具体版 `Conjugation.conj_comp_tensorPow`
（`conjugation_is_ring_homomorphism` の合成則）で、準備で可逆と分かった行列の単元の値と逆元の値を `G`・`G^{-1}` に渡す。 -/
theorem TVPlus_eq_TConj {K2 : ℝ} (hK2 : 0 < K2) (K1 : ℂ) :
    TVPlus M hK2 K1 = TConj (VPlusOfTransferUnits M hK2 K1) := by
  let uB := V1plusHalfUnits M K1
  let uV2 := V2Units M hK2
  -- 準備: `S ∈ R^×`・`V_2 ∈ R^×`・`SV_2 ∈ R^×`・`V^{(+)} ∈ R^×`
  have hB := isUnit_V1plusHalf (M := M) K1                       -- `V1_plus_half_invertible`
  have hV2 := isUnit_V2 (M := M) hK2                             -- `V2_invertible`
  have hSV2 : IsUnit (V1plusHalf M K1 * V2 M K2) :=
    isUnit_mul_tensorPow hB hV2                                  -- `def_invertible_elements_of_R` (ii)（`g_1 → S`, `g_2 → V_2`）
  have hunit : IsUnit (VPlusOfTransfer M K1 K2) := isUnit_VPlus hK2 K1  -- `V_plus_factors_invertible`
  have hSV2_eq : hSV2.unit = uB * uV2 := Units.ext (by rw [hSV2.unit_spec]; rfl)
  have hunit_eq : hunit.unit = hSV2.unit * uB :=
    Units.ext (by rw [hunit.unit_spec, Units.val_mul, hSV2.unit_spec]; rfl)
  funext X
  calc
    TVPlus M hK2 K1 X = TConj uB (TConj uV2 (TConj uB X)) := rfl
                          -- `def_T_V_plus`、準備の `T_g = T'_g` を `g → S, V_2, S` の 3 か所へ
    _ = (TConj uB ∘ TConj uV2) (TConj uB X) := rfl
                          -- 写像の合成の定義
    _ = TConj hSV2.unit (TConj uB X) := by
      rw [hSV2_eq]
      exact Conjugation.conj_comp_tensorPow (uB : TensorPow M) ((uB⁻¹ : (TensorPow M)ˣ) : TensorPow M)
        (uV2 : TensorPow M) ((uV2⁻¹ : (TensorPow M)ˣ) : TensorPow M)
        uB.mul_inv uB.inv_mul uV2.mul_inv uV2.inv_mul _
                          -- `conjugation_is_ring_homomorphism` の合成則（`n → 2^{M_col}`, `G → S`, `H → V_2`）
    _ = (TConj hSV2.unit ∘ TConj uB) X := rfl
                          -- 写像の合成の定義
    _ = TConj hunit.unit X := by
      rw [hunit_eq]
      exact Conjugation.conj_comp_tensorPow (hSV2.unit : TensorPow M) ((hSV2.unit⁻¹ : (TensorPow M)ˣ) : TensorPow M)
        (uB : TensorPow M) ((uB⁻¹ : (TensorPow M)ˣ) : TensorPow M)
        hSV2.unit.mul_inv hSV2.unit.inv_mul uB.mul_inv uB.inv_mul _
                          -- `conjugation_is_ring_homomorphism` の合成則（`n → 2^{M_col}`, `G → SV_2`, `H → S`）
    _ = TConj (VPlusOfTransferUnits M hK2 K1) X := by
      rw [show hunit.unit = VPlusOfTransferUnits M hK2 K1 from
        Units.ext (by rw [hunit.unit_spec]; rfl)]
                          -- `def_V_plus` の `V^{(+)} := (SV_2)S`、準備の `T_g = T'_g` を `g → V^{(+)}` に

end Ising2D
