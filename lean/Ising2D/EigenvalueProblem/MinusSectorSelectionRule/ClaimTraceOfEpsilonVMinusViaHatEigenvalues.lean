/-
# `tr(ε V^{(−)})` を `η̂_{(1,…,1)}` で表す（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_trace_of_epsilon_V_minus_via_hat_eigenvalues`、
ラベル **`trace_of_epsilon_V_minus_via_hat_eigenvalues`**）

具体版は本文の鎖を、`HatFermiSetup`（`Q̂_ε` は `Qproj`、`η̂_ε` は `eta`、`Λ̂_ε` は `minusLambda F.P.K2`）の上に一行ずつ置く。
`V^{(−)}` は `def_V_minus` の `VMinusOfTransfer M F.P.K1 F.P.K2`、`ε̂_μ` は `def_hat_epsilon` の `hatEpsilon F.P M μ` である。
人手の語 `ε ∈ {0,1}^{𝓜̂}` は Lean の `ε : Fin M → Fin 2`（人手の `ε_μ` は Lean の `ε j`、`μ` は写像の像 `hatIdxOfFin j`）で、
`Q̂_ε`・`η̂_ε`・`Λ̂_ε` の添字の部分集合は `HatFermiSetup.finsetOfBinWord ε`（`ε_μ = 1` となる `μ` の集合）である。
人手の `M_col` は Lean の `r + 2`（`HatFermiSetup` が `M_col ≥ 2` を持つ）、語の和の添字は `r + 1` である。
必要十分版は置かない（(+) の側の `trace_of_epsilon_V_plus_via_check_eigenvalues` の Step 4・Step 5 と同じく、効くのは引いた主張と
ℝ・ℂ の計算規則だけで、鎖に固有の取り払える構造が無い）。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| Step 1 の `V^{(−)}Q̂_ε = Λ̂_εQ̂_ε`（`eigenvalues_of_V_minus`） | `HatFermiSetup.eigenvalues_VMinus_of_setup`（`eigenvalues_of_V_minus` の欄の宣言。`ClaimEigenvaluesVMinusOfSetup.lean`） |
| Step 1 の `Σ_εQ̂_ε = I`（`hat_joint_eigenspace_decomposition` (2)）を語の和で読んだもの | `HatFermiSetup.binWordSum_Qproj`（運ぶ段） |
| Step 1 の 13 行の鎖 | `HatFermiSetup.trace_epsilon_mul_VMinus_step1` |
| 準備の `û^{(e)}`・`\|ε\|_k`、Step 2 の `k` の帰納法と `k = M_col` | `hatU`・`hatU_prod_eq_neg_one_pow`・`hatU_prod_univ_eq_neg_one_pow`（`\|ε\|_k` は `CheckFermi.finsetOfWord` の元の数。`HatFermiSetup.card_finsetOfBinWord` が `\|ε\|` と同じ数であることを運ぶ） |
| 準備の `ĥ`、Step 3 の 7 行の鎖と `t̂_ε` | `HatFermiSetup.hatH`・`hatH_mem`・`hatH_ofReal`・`hatT`・`eta_mul_minusLambda_eq_hatT_mul_hatH` |
| Step 4 の `ŵ_μ^{(e)}` と 1 本目の鎖 | `HatFermiSetup.hatW`・`minusLambda_finsetOfBinWord`（`Λ̂_ε` の定義を語の値 `ε_μ ∈ {0,1}` で読む運ぶ段）・`hatT_eq_prod_hatW_mul` |
| 主張の `ϰ̂` の置き方と Step 4 の 2 本目の和の鎖 | `HatFermiSetup.hatTraceFactor`・`hatTraceFactor_def`・`sum_hatT_eq_hatTraceFactor` |
| Step 5 の 8 行の鎖 | `HatFermiSetup.trace_epsilon_mul_VMinus_step5_rows_one_to_six`・`trace_epsilon_mul_VMinus_step5` |
| 主張の全部（`M_col` を一般に取る形） | `HatFermiSetup.trace_of_epsilon_V_minus_via_hat_eigenvalues`（主の宣言） |
-/
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimEpsilonEigenvalueOnHatQ
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimHatQImageSectorByEta
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimTraceOfEpsilonVMinus
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimDifferenceOfTraceBasesViaZeroModeEnergy
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimDifferenceOfRealPowersFactorsThroughDifference
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEigenvaluesVMinusOfSetup
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimHatJointEigenspace
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimGammaIntegerMomentumPositive
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatEpsilon
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimEpsilonEigenvalueOnCheckQ
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionRealQuotient
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTraceOfSumOverBinaryWords
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteProductOfRealProducts
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimExpansionOfFiniteProductOfTwoTermSumsOfRealNumbers
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimRealInclusionPreservesSumOverBinaryWords
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhStrictlyIncreasing
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteProductOfPositiveRealsIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTwoIsNonzero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesHalfIsQuotientByTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTwiceQuotientByTwoIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealLessThanIsAsymmetric
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionRealMatrixOfRealEntryMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusOneTimesIsNegation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfPositiveIsNegative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesNegationIsNegationOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealOneMinusHalfIsHalf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpOfFiniteSum
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative

namespace Ising2D

open Matrix

/-- `inclusion_rr_to_cc` の略記 `-1_ℂ = (-1)_ℂ`。 -/
private theorem minus_sector_neg_one_eq_ofReal_neg_one :
    (-1 : ℂ) = ((-1 : ℝ) : ℂ) :=
  (complex_neg_eq_ofReal_neg_one_mul 1).trans (complex_numbers_form_a_field_mul_one _)

/-! ## Step 2: 符号の冪を実数の積の包含で表す

人手の語 `ε` は Lean の `ε : Fin (n + 1) → Fin 2`、人手の `k` は Lean の `n + 1` である。帰納法の仮定は先頭の `k` 成分の語
`fun μ => ε (Fin.castSucc μ)` に当てる（`|ε|_k` はその語の `1` の個数 `(CheckFermi.finsetOfWord …).card`）。 -/

/-- 準備の `û^{(1)} := 1`、`û^{(0)} := −1 ∈ ℝ`（`{0,1}` は Lean の `Fin 2`）。 -/
def hatU (e : Fin 2) : ℝ := if e = 1 then 1 else -1

theorem hatU_one : hatU 1 = 1 := rfl

theorem hatU_zero : hatU 0 = -1 := rfl

/-- 原文 Step 2: `(Π_{μ=1}^{k} û^{(ε_μ)})_ℂ = (−1_ℂ)^{k−|ε|_k}` の `k` の帰納法（人手の `k` は Lean の `n + 1`）。
`k = 1` の `ε_1 = 1` の 6 行・`ε_1 = 0` の 8 行、`k → k+1` の `ε_{k+1} = 1` の 8 行・`ε_{k+1} = 0` の 8 行を同じ行の calc で置く。
人手の有限積（`def_finite_product_of_real_numbers`）は Lean の `∏ μ, …` で、定義の 2 つの式は `Fin.prod_univ_one`・`Fin.prod_univ_castSucc` で読む。
`def_power_of_complex_number` の `z^0 := 1_ℂ`・`z^{m+1} := z^m z` は `complex_pow_zero_and_succ` で受ける。 -/
theorem hatU_prod_eq_neg_one_pow :
    ∀ (n : ℕ) (ε : Fin (n + 1) → Fin 2),
      ((∏ μ, hatU (ε μ) : ℝ) : ℂ) = (-1 : ℂ) ^ ((n + 1) - (CheckFermi.finsetOfWord ε).card)
  | 0, ε => by
    rcases binaryWord_fin_two_eq_one_or_zero (ε 0) with he | he
    · -- `ε_1 = 1` なら `|ε|_1 = 1`
      have hc : (CheckFermi.finsetOfWord ε).card = 1 := by rw [card_finsetOfWord_one, he]; rfl
      calc ((∏ μ, hatU (ε μ) : ℝ) : ℂ)
          = ((hatU (ε 0) : ℝ) : ℂ) := by rw [Fin.prod_univ_one]
                                                        -- `def_finite_product_of_real_numbers`
        _ = ((hatU 1 : ℝ) : ℂ) := by rw [he]            -- `ε_1 = 1`
        _ = ((1 : ℝ) : ℂ) := by rw [hatU_one]           -- `û^{(1)} := 1`
        _ = 1 := complex_one_eq_ofReal_one.symm         -- `inclusion_rr_to_cc` の略記
        _ = (-1 : ℂ) ^ 0 := (complex_pow_zero_and_succ _).1.symm
                                                        -- `def_power_of_complex_number` の `z^0 := 1_ℂ` を右辺から左辺へ
        _ = (-1 : ℂ) ^ ((0 + 1) - (CheckFermi.finsetOfWord ε).card) := by rw [hc]
                                                        -- `|ε|_1 = 1`
    · -- `ε_1 = 0` なら `|ε|_1 = 0`
      have hc : (CheckFermi.finsetOfWord ε).card = 0 := by rw [card_finsetOfWord_one, he]; rfl
      calc ((∏ μ, hatU (ε μ) : ℝ) : ℂ)
          = ((hatU (ε 0) : ℝ) : ℂ) := by rw [Fin.prod_univ_one]
                                                        -- `def_finite_product_of_real_numbers`
        _ = ((hatU 0 : ℝ) : ℂ) := by rw [he]            -- `ε_1 = 0`
        _ = ((-1 : ℝ) : ℂ) := by rw [hatU_zero]         -- `û^{(0)} := −1`
        _ = -1 := minus_sector_neg_one_eq_ofReal_neg_one.symm
                                                        -- `inclusion_rr_to_cc` の略記
        _ = 1 * (-1 : ℂ) := (complex_numbers_form_a_field_one_mul _).symm
                                                        -- `1_ℂ` は乗法の単位元（`complex_numbers_form_a_field`）
        _ = (-1 : ℂ) ^ 0 * (-1 : ℂ) := by rw [(complex_pow_zero_and_succ _).1]
                                                        -- `def_power_of_complex_number` の `z^0 := 1_ℂ` を右辺から左辺へ
        _ = (-1 : ℂ) ^ 1 := ((complex_pow_zero_and_succ _).2 0).symm
                                                        -- `def_power_of_complex_number` の `z^{m+1} := z^m z`（`m → 0`）を右辺から左辺へ
        _ = (-1 : ℂ) ^ ((0 + 1) - (CheckFermi.finsetOfWord ε).card) := by rw [hc]
                                                        -- `|ε|_1 = 0`
  | n + 1, ε => by
    have ih := hatU_prod_eq_neg_one_pow n (fun μ => ε (Fin.castSucc μ))
                                                        -- 帰納法の仮定（先頭の `k` 成分の語に当てる）
    have hcount := card_finsetOfWord_castSucc ε         -- `|ε|_{k+1} = |ε|_k + ε_{k+1}`（数え上げの定義）
    have hle := card_finsetOfWord_le (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))
                                                        -- `|ε|_k ≤ k`（数え上げの定義）
    rcases binaryWord_fin_two_eq_one_or_zero (ε (Fin.last (n + 1))) with he | he
    · -- `ε_{k+1} = 1` なら `(k+1) − |ε|_{k+1} = k − |ε|_k`
      have hk : (n + 1 + 1) - (CheckFermi.finsetOfWord ε).card
          = (n + 1) - (CheckFermi.finsetOfWord (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))).card := by
        rw [hcount, he]; simp only [Fin.val_one]; omega
      calc ((∏ μ, hatU (ε μ) : ℝ) : ℂ)
          = (((∏ μ : Fin (n + 1), hatU (ε (Fin.castSucc μ))) * hatU (ε (Fin.last (n + 1))) : ℝ) : ℂ) := by
            rw [Fin.prod_univ_castSucc]                 -- `def_finite_product_of_real_numbers`
        _ = ((∏ μ : Fin (n + 1), hatU (ε (Fin.castSucc μ)) : ℝ) : ℂ) * ((hatU (ε (Fin.last (n + 1))) : ℝ) : ℂ) :=
            (real_inclusion_mul _ _).symm               -- `real_inclusion_preserves_product` を右辺から左辺へ
        _ = (-1 : ℂ) ^ ((n + 1) - (CheckFermi.finsetOfWord (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))).card)
              * ((hatU (ε (Fin.last (n + 1))) : ℝ) : ℂ) := by rw [ih]
                                                        -- 帰納法の仮定
        _ = (-1 : ℂ) ^ ((n + 1) - (CheckFermi.finsetOfWord (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))).card)
              * ((hatU 1 : ℝ) : ℂ) := by rw [he]        -- `ε_{k+1} = 1`
        _ = (-1 : ℂ) ^ ((n + 1) - (CheckFermi.finsetOfWord (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))).card)
              * ((1 : ℝ) : ℂ) := by rw [hatU_one]       -- `û^{(1)} := 1`
        _ = (-1 : ℂ) ^ ((n + 1) - (CheckFermi.finsetOfWord (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))).card)
              * 1 := by rw [← complex_one_eq_ofReal_one] -- `inclusion_rr_to_cc` の略記
        _ = (-1 : ℂ) ^ ((n + 1) - (CheckFermi.finsetOfWord (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))).card) :=
            complex_numbers_form_a_field_mul_one _      -- `1_ℂ` は乗法の単位元（`complex_numbers_form_a_field`）
        _ = (-1 : ℂ) ^ ((n + 1 + 1) - (CheckFermi.finsetOfWord ε).card) := by rw [hk]
                                                        -- `(k+1) − |ε|_{k+1} = k − |ε|_k`
    · -- `ε_{k+1} = 0` なら `(k+1) − |ε|_{k+1} = (k − |ε|_k) + 1`
      have hk : (n + 1 + 1) - (CheckFermi.finsetOfWord ε).card
          = ((n + 1) - (CheckFermi.finsetOfWord (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))).card) + 1 := by
        rw [hcount, he]; simp only [Fin.val_zero, add_zero]; omega
      calc ((∏ μ, hatU (ε μ) : ℝ) : ℂ)
          = (((∏ μ : Fin (n + 1), hatU (ε (Fin.castSucc μ))) * hatU (ε (Fin.last (n + 1))) : ℝ) : ℂ) := by
            rw [Fin.prod_univ_castSucc]                 -- `def_finite_product_of_real_numbers`
        _ = ((∏ μ : Fin (n + 1), hatU (ε (Fin.castSucc μ)) : ℝ) : ℂ) * ((hatU (ε (Fin.last (n + 1))) : ℝ) : ℂ) :=
            (real_inclusion_mul _ _).symm               -- `real_inclusion_preserves_product` を右辺から左辺へ
        _ = (-1 : ℂ) ^ ((n + 1) - (CheckFermi.finsetOfWord (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))).card)
              * ((hatU (ε (Fin.last (n + 1))) : ℝ) : ℂ) := by rw [ih]
                                                        -- 帰納法の仮定
        _ = (-1 : ℂ) ^ ((n + 1) - (CheckFermi.finsetOfWord (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))).card)
              * ((hatU 0 : ℝ) : ℂ) := by rw [he]        -- `ε_{k+1} = 0`
        _ = (-1 : ℂ) ^ ((n + 1) - (CheckFermi.finsetOfWord (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))).card)
              * ((-1 : ℝ) : ℂ) := by rw [hatU_zero]     -- `û^{(0)} := −1`
        _ = (-1 : ℂ) ^ ((n + 1) - (CheckFermi.finsetOfWord (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))).card)
              * (-1 : ℂ) := by rw [← minus_sector_neg_one_eq_ofReal_neg_one]
                                                        -- `inclusion_rr_to_cc` の略記
        _ = (-1 : ℂ) ^ (((n + 1) - (CheckFermi.finsetOfWord (fun μ : Fin (n + 1) => ε (Fin.castSucc μ))).card) + 1) :=
            ((complex_pow_zero_and_succ _).2 _).symm    -- `def_power_of_complex_number` の `z^{m+1} := z^m z`
                                                        -- （`m → k − |ε|_k`）を右辺から左辺へ
        _ = (-1 : ℂ) ^ ((n + 1 + 1) - (CheckFermi.finsetOfWord ε).card) := by rw [hk]
                                                        -- `(k+1) − |ε|_{k+1} = (k − |ε|_k) + 1`

namespace HatFermiSetup

/-- `|ε| = #{μ ∈ 𝓜̂ | ε_μ = 1}` は、Lean の部分集合 `finsetOfBinWord ε`（`hatIdxOfFin` による像）の元の数でも、
語の `1` の個数 `(CheckFermi.finsetOfWord ε).card` でも同じ数である（`hatIdxOfFin` は単射）。人手の行は無い（運ぶ段）。 -/
theorem card_finsetOfBinWord {M : ℕ} (ε : Fin M → Fin 2) :
    (HatFermiSetup.finsetOfBinWord ε).card = (CheckFermi.finsetOfWord ε).card :=
  Finset.card_image_of_injective _ hatIdxOfFin_injective

end HatFermiSetup

/-- 原文 Step 2 の結び: `k = M_col` と `|ε|_{M_col} = |ε|` より `(Π_{μ=1}^{M_col}û^{(ε_μ)})_ℂ = (−1_ℂ)^{M_col−|ε|}`
（人手の `M_col` が Lean の `r + 2`、`|ε|` が `(HatFermiSetup.finsetOfBinWord ε).card`）。 -/
theorem hatU_prod_univ_eq_neg_one_pow (r : ℕ) (ε : Fin (r + 2) → Fin 2) :
    ((∏ μ, hatU (ε μ) : ℝ) : ℂ) = (-1 : ℂ) ^ ((r + 2) - (HatFermiSetup.finsetOfBinWord ε).card) :=
  calc ((∏ μ, hatU (ε μ) : ℝ) : ℂ)
      = (-1 : ℂ) ^ ((r + 1 + 1) - (CheckFermi.finsetOfWord ε).card) := hatU_prod_eq_neg_one_pow (r + 1) ε
                                                        -- 上の帰納法の `k = M_col`
    _ = (-1 : ℂ) ^ ((r + 2) - (HatFermiSetup.finsetOfBinWord ε).card) := by
        rw [HatFermiSetup.card_finsetOfBinWord]         -- `|ε|_{M_col} = |ε|`

namespace HatFermiSetup

/-! ## Step 1: トレースの分解 -/

/-- `hat_joint_eigenspace_decomposition` (2) の `Σ_{ε∈{0,1}^{𝓜̂}} Q̂_ε = I` を、人手の語の和（`def_sum_over_binary_words`。
`Mat(2^M, ℂ)` の場合の `binaryWordMatrixSum_tensorPow`）で読んだもの。具体版の和（部分集合の上の `Finset.sum`）を
語の和へ付け替える運ぶ段で、人手の行は無い。 -/
theorem binWordSum_Qproj {r : ℕ} (F : HatFermiSetup (r + 1)) :
    binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (HatFermiSetup.finsetOfBinWord ε)) = 1 :=
  (sum_Qproj_eq_binWordSum F).symm.trans F.sum_Qproj    -- 付け替え（運ぶ段）と `hat_joint_eigenspace_decomposition` (2)

/-- 原文 Step 1 の 13 行の鎖:
`tr(εV^{(−)}) = tr((εV^{(−)})I) = tr((εV^{(−)})Σ_εQ̂_ε) = tr(Σ_ε(εV^{(−)})Q̂_ε) = Σ_εtr((εV^{(−)})Q̂_ε)
= Σ_εtr(ε(V^{(−)}Q̂_ε)) = Σ_εtr(ε((Λ̂_ε)_ℂQ̂_ε)) = Σ_εtr((Λ̂_ε)_ℂ(εQ̂_ε)) = Σ_εtr((Λ̂_ε)_ℂ(η̂_εQ̂_ε))
= Σ_εtr(((Λ̂_ε)_ℂη̂_ε)Q̂_ε) = Σ_ε((Λ̂_ε)_ℂη̂_ε)tr(Q̂_ε) = Σ_ε((Λ̂_ε)_ℂη̂_ε)1_ℂ = Σ_ε(Λ̂_ε)_ℂη̂_ε = Σ_εη̂_ε(Λ̂_ε)_ℂ`
（人手の `M_col` が Lean の `r + 2`。行列の和は `binaryWordMatrixSum_tensorPow (r + 1)`、複素数の和は `binaryWordComplexSum (r + 1)`）。 -/
theorem trace_epsilon_mul_VMinus_step1 {r : ℕ} (F : HatFermiSetup (r + 2)) :
    (epsilon (r + 2) * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2).trace
      = binaryWordComplexSum (r + 1) (fun ε =>
          F.eta (HatFermiSetup.finsetOfBinWord ε)
            * ((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)) :=
  calc (epsilon (r + 2) * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2).trace
      = (epsilon (r + 2) * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 * 1).trace := by
        rw [mul_identity_matrix_tensorPow]              -- `identity_matrix_is_right_unit_of_mat_mult`（`A → εV^{(−)}`）を右辺から左辺へ
    _ = (epsilon (r + 2) * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2
          * binaryWordMatrixSum_tensorPow (r + 1) (fun ε => F.Qproj (HatFermiSetup.finsetOfBinWord ε))).trace := by
        rw [binWordSum_Qproj F]                         -- `hat_joint_eigenspace_decomposition` (2) を右辺から左辺へ
    _ = (binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          epsilon (r + 2) * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 * F.Qproj (HatFermiSetup.finsetOfBinWord ε))).trace := by
        rw [mul_binaryWordMatrixSum_tensorPow]          -- `sum_over_binary_words_distributes_in_right_factor`（`C → εV^{(−)}`、`X_ε → Q̂_ε`）
    _ = binaryWordComplexSum (r + 1) (fun ε =>
          (epsilon (r + 2) * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 * F.Qproj (HatFermiSetup.finsetOfBinWord ε)).trace) := by
        exact trace_binaryWordMatrixSum_tensorPow (card_conf_is_at_least_one (r + 2)) (r + 1) _ -- `trace_of_sum_over_binary_words`（`B_ε → (εV^{(−)})Q̂_ε`）
    _ = binaryWordComplexSum (r + 1) (fun ε =>
          (epsilon (r + 2) * (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 * F.Qproj (HatFermiSetup.finsetOfBinWord ε))).trace) :=
        congrArg (binaryWordComplexSum (r + 1)) (funext fun ε => by rw [mat_mult_associative_tensorPow])
                                                        -- `mat_mult_associative` を各項へ同時に
    _ = binaryWordComplexSum (r + 1) (fun ε =>
          (epsilon (r + 2) * (((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)
            • F.Qproj (HatFermiSetup.finsetOfBinWord ε))).trace) :=
        congrArg (binaryWordComplexSum (r + 1)) (funext fun ε => by rw [(F.eigenvalues_VMinus_of_setup (HatFermiSetup.finsetOfBinWord ε)).1.1])
                                                        -- `eigenvalues_of_V_minus` の `V^{(−)}Q̂_ε = Λ̂_εQ̂_ε` を各項へ同時に
    _ = binaryWordComplexSum (r + 1) (fun ε =>
          (((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)
            • (epsilon (r + 2) * F.Qproj (HatFermiSetup.finsetOfBinWord ε))).trace) :=
        congrArg (binaryWordComplexSum (r + 1)) (funext fun ε => by rw [mul_smul_matrix_tensorPow])
                                                        -- `scalar_multiple_factors_out_of_right_factor`
                                                        -- （`a → (Λ̂_ε)_ℂ`、`A → ε`、`B → Q̂_ε`）を各項へ同時に
    _ = binaryWordComplexSum (r + 1) (fun ε =>
          (((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)
            • (F.eta (HatFermiSetup.finsetOfBinWord ε) • F.Qproj (HatFermiSetup.finsetOfBinWord ε))).trace) :=
        congrArg (binaryWordComplexSum (r + 1)) (funext fun ε => by rw [F.epsilon_mul_Qproj])  -- `epsilon_eigenvalue_on_hat_Q` (1) の `εQ̂_ε = η̂_εQ̂_ε` を各項へ同時に
    _ = binaryWordComplexSum (r + 1) (fun ε =>
          ((((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ) * F.eta (HatFermiSetup.finsetOfBinWord ε))
            • F.Qproj (HatFermiSetup.finsetOfBinWord ε)).trace) :=
        congrArg (binaryWordComplexSum (r + 1)) (funext fun ε => by rw [scalar_multiple_is_associative_tensorPow])
                                                        -- `scalar_multiple_is_associative`（`a → (Λ̂_ε)_ℂ`、`b → η̂_ε`、`A → Q̂_ε`）を各項へ同時に
    _ = binaryWordComplexSum (r + 1) (fun ε =>
          (((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ) * F.eta (HatFermiSetup.finsetOfBinWord ε))
            * (F.Qproj (HatFermiSetup.finsetOfBinWord ε)).trace) :=
        congrArg (binaryWordComplexSum (r + 1)) (funext fun ε => trace_smul_tensorPow (card_conf_is_at_least_one (r + 2)) _ _)
                                                        -- `trace_of_scalar_multiple`（`α → (Λ̂_ε)_ℂη̂_ε`、`A → Q̂_ε`）を各項へ同時に
    _ = binaryWordComplexSum (r + 1) (fun ε =>
          (((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ) * F.eta (HatFermiSetup.finsetOfBinWord ε)) * 1) :=
        congrArg (binaryWordComplexSum (r + 1)) (funext fun ε => by rw [F.trace_Qproj])  -- `hat_joint_eigenspace_decomposition` (4) の `tr(Q̂_ε) = 1` を各項へ同時に
    _ = binaryWordComplexSum (r + 1) (fun ε =>
          ((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ) * F.eta (HatFermiSetup.finsetOfBinWord ε)) :=
        congrArg (binaryWordComplexSum (r + 1)) (funext fun ε => complex_numbers_form_a_field_mul_one _)
                                                        -- `1_ℂ` は乗法の単位元（`complex_numbers_form_a_field`）を各項へ同時に
    _ = binaryWordComplexSum (r + 1) (fun ε =>
          F.eta (HatFermiSetup.finsetOfBinWord ε)
            * ((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)) :=
        congrArg (binaryWordComplexSum (r + 1)) (funext fun ε => complex_numbers_form_a_field_mul_comm _ _)
                                                        -- `complex_numbers_form_a_field` の積の可換律を各項へ同時に

/-! ## Step 3: 各項を実数の包含で表す -/

variable {M : ℕ}

/-- 準備の `ĥ ∈ {1,−1} ⊂ ℝ`。`η̂_{(1,…,1)} ∈ {1_ℂ, −1_ℂ}` なので、`ĥ_ℂ = η̂_{(1,…,1)}` となるように取る
（`η̂_{(1,…,1)} = 1_ℂ` なら `1`、そうでなければ `−1`。取り方を満たすことは `hatH_ofReal`）。 -/
noncomputable def hatH (F : HatFermiSetup M) : ℝ := if F.eta Finset.univ = 1 then 1 else -1

/-- 準備の `ĥ ∈ {1,−1}`。 -/
theorem hatH_mem (F : HatFermiSetup M) : F.hatH = 1 ∨ F.hatH = -1 := by
  unfold hatH
  by_cases h : F.eta Finset.univ = 1
  · exact Or.inl (if_pos h)
  · exact Or.inr (if_neg h)

/-- 準備の `ĥ` の取り方 `ĥ_ℂ = η̂_{(1,…,1)}`（`η̂_{(1,…,1)} ∈ {1_ℂ, −1_ℂ}` は `epsilon_eigenvalue_on_hat_Q` (1)、
`±1_ℂ` は `inclusion_rr_to_cc` の略記）。 -/
theorem hatH_ofReal (F : HatFermiSetup M) : ((F.hatH : ℝ) : ℂ) = F.eta Finset.univ := by
  unfold hatH
  rcases F.eta_mem Finset.univ with h | h               -- `epsilon_eigenvalue_on_hat_Q` (1) の `η̂_{(1,…,1)} ∈ {±1}`
  · rw [if_pos h, ← complex_one_eq_ofReal_one, h]
  · have hne : F.eta Finset.univ ≠ 1 := by rw [h]; norm_num
    rw [if_neg hne, ← minus_sector_neg_one_eq_ofReal_neg_one, h]

/-- Step 3 の `t̂_ε := (Π_{μ=1}^{M_col} û^{(ε_μ)}) Λ̂_ε ∈ ℝ`（人手の `M_col` が Lean の `r + 2`）。 -/
noncomputable def hatT {r : ℕ} (F : HatFermiSetup (r + 2)) (ε : Fin (r + 2) → Fin 2) : ℝ :=
  (∏ μ, hatU (ε μ)) * F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε)

/-- 原文 Step 3 の 7 行の鎖:
`η̂_ε(Λ̂_ε)_ℂ = (η̂_{(1,…,1)}(−1_ℂ)^{M_col−|ε|})(Λ̂_ε)_ℂ = (η̂_{(1,…,1)}(Π_μû^{(ε_μ)})_ℂ)(Λ̂_ε)_ℂ
= (ĥ_ℂ(Π_μû^{(ε_μ)})_ℂ)(Λ̂_ε)_ℂ = (ĥΠ_μû^{(ε_μ)})_ℂ(Λ̂_ε)_ℂ = ((ĥΠ_μû^{(ε_μ)})Λ̂_ε)_ℂ
= (((Π_μû^{(ε_μ)})Λ̂_ε)ĥ)_ℂ = (t̂_εĥ)_ℂ`（人手の `M_col` が Lean の `r + 2`）。 -/
theorem eta_mul_minusLambda_eq_hatT_mul_hatH {r : ℕ} (F : HatFermiSetup (r + 2)) (ε : Fin (r + 2) → Fin 2) :
    F.eta (HatFermiSetup.finsetOfBinWord ε) * ((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)
      = ((F.hatT ε * F.hatH : ℝ) : ℂ) :=
  calc F.eta (HatFermiSetup.finsetOfBinWord ε) * ((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)
      = (F.eta Finset.univ * (-1 : ℂ) ^ ((r + 2) - (HatFermiSetup.finsetOfBinWord ε).card))
          * ((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ) := by
        rw [F.eta_eq_eta_univ_mul]                      -- `epsilon_eigenvalue_on_hat_Q` (3)
    _ = (F.eta Finset.univ * ((∏ μ, hatU (ε μ) : ℝ) : ℂ))
          * ((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ) := by
        rw [hatU_prod_univ_eq_neg_one_pow r ε]          -- Step 2 の `k = M_col` の式を右辺から左辺へ
    _ = (((F.hatH : ℝ) : ℂ) * ((∏ μ, hatU (ε μ) : ℝ) : ℂ))
          * ((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ) := by
        rw [F.hatH_ofReal]                              -- `ĥ` の取り方 `ĥ_ℂ = η̂_{(1,…,1)}` を右辺から左辺へ
    _ = ((F.hatH * ∏ μ, hatU (ε μ) : ℝ) : ℂ)
          * ((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ) := by
        rw [real_inclusion_mul]                         -- `real_inclusion_preserves_product`（`a → ĥ`、`b → Π_μû^{(ε_μ)}`）
    _ = (((F.hatH * ∏ μ, hatU (ε μ)) * F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ) :=
        real_inclusion_mul _ _                          -- `real_inclusion_preserves_product`（`a → ĥΠ_μû^{(ε_μ)}`、`b → Λ̂_ε`）
    _ = ((((∏ μ, hatU (ε μ)) * F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε)) * F.hatH : ℝ) : ℂ) := by
        rw [mul_assoc, mul_comm]                        -- ℝ で `(ab)c = (bc)a`（乗法の交換律と結合律）
    _ = ((F.hatT ε * F.hatH : ℝ) : ℂ) := rfl            -- `t̂_ε` の置き方

/-! ## Step 4: 実数の和を積へ分解する -/

/-- 語の値 `e ∈ {0,1}` を `ℝ` の元として読んだもの（`{0,1} ⊂ ℝ`。Lean の `Fin 2` から `ℝ` への写像）。 -/
def binVal (e : Fin 2) : ℝ := if e = 1 then 1 else 0

theorem binVal_one : binVal 1 = 1 := rfl

theorem binVal_zero : binVal 0 = 0 := rfl

/-- Step 4 の `ŵ_μ^{(e)} := û^{(e)} exp(ε̂_μ(e − ½)) ∈ ℝ`（`μ` は写像の像 `hatIdxOfFin j`、`e ∈ {0,1}`）。 -/
noncomputable def hatW (F : HatFermiSetup M) (j : Fin M) (e : Fin 2) : ℝ :=
  hatU e * Real.exp (hatEpsilon F.P M (hatIdxOfFin j).1 * (binVal e - 1 / 2))

/-- `eigenvalues_of_V_minus` の `Λ̂_ε` の定義 `Λ̂_ε = (2 sinh 2K_2)^{M_col/2} exp(Σ_{μ=1}^{M_col} ε̂_μ(ε_μ − ½))` を、語 `ε` の値
`ε_μ ∈ {0,1}` で書く。具体版 `minusLambda` は部分集合の所属で定めてあり、所属を語の値へ読み替える運ぶ段である。人手の行は無い。 -/
theorem minusLambda_finsetOfBinWord (F : HatFermiSetup M) (ε : Fin M → Fin 2) :
    F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε)
      = (2 * Real.sinh (2 * F.P.K2)) ^ ((M : ℝ) / 2)
          * Real.exp (∑ j : Fin M, hatEpsilon F.P M (hatIdxOfFin j).1 * (binVal (ε j) - 1 / 2)) := by
  rw [F.minusLambda_eq_explicit_sum]                    -- `eigenvalues_of_V_minus` の `Λ̂_ε` の定義
  congr 2
  refine Finset.sum_congr rfl fun j _ => ?_
  congr 2
  by_cases h : ε j = 1
  · rw [if_pos ((hatIdxOfFin_mem_finsetOfBinWord ε j).2 h), h, binVal_one]
  · rw [if_neg (fun hm => h ((hatIdxOfFin_mem_finsetOfBinWord ε j).1 hm))]
    rcases binaryWord_fin_two_eq_one_or_zero (ε j) with h1 | h0
    · exact absurd h1 h
    · rw [h0, binVal_zero]

/-- 原文 Step 4 の 1 本目の 7 行の鎖:
`t̂_ε = (Π_μû^{(ε_μ)})Λ̂_ε = (Π_μû^{(ε_μ)})((2sinh 2K_2)^{M_col/2}exp(Σ_με̂_μ(ε_μ − ½)))
= (Π_μû^{(ε_μ)})((2sinh 2K_2)^{M_col/2}Π_μexp(ε̂_μ(ε_μ − ½)))
= (2sinh 2K_2)^{M_col/2}((Π_μû^{(ε_μ)})Π_μexp(ε̂_μ(ε_μ − ½)))
= (2sinh 2K_2)^{M_col/2}Π_μ(û^{(ε_μ)}exp(ε̂_μ(ε_μ − ½))) = (2sinh 2K_2)^{M_col/2}Π_μŵ_μ^{(ε_μ)}
= (Π_μŵ_μ^{(ε_μ)})(2sinh 2K_2)^{M_col/2}`（人手の `M_col` が Lean の `r + 2`）。 -/
theorem hatT_eq_prod_hatW_mul {r : ℕ} (F : HatFermiSetup (r + 2)) (ε : Fin (r + 2) → Fin 2) :
    F.hatT ε = (∏ j, F.hatW j (ε j)) * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) :=
  calc F.hatT ε
      = (∏ j, hatU (ε j)) * F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) := rfl
                                                        -- `t̂_ε` の置き方
    _ = (∏ j, hatU (ε j)) * ((2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
          * Real.exp (∑ j, hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (binVal (ε j) - 1 / 2))) := by
        rw [minusLambda_finsetOfBinWord]                -- `eigenvalues_of_V_minus` の `Λ̂_ε` の定義
    _ = (∏ j, hatU (ε j)) * ((2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
          * ∏ j, Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (binVal (ε j) - 1 / 2))) := by
        rw [real_exp_of_finite_sum (r + 1)]             -- `real_exp_of_finite_sum`（`m → M_col`、`j → μ`、`x_j → ε̂_μ(ε_μ − ½)`）
    _ = (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
          * ((∏ j, hatU (ε j)) * ∏ j, Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (binVal (ε j) - 1 / 2))) :=
        mul_left_comm _ _ _                             -- ℝ で `a(bc) = b(ac)`（乗法の交換律と結合律）
    _ = (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
          * ∏ j, (hatU (ε j) * Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (binVal (ε j) - 1 / 2))) := by
        rw [finite_product_of_real_products (r + 1)]    -- `finite_product_of_real_products`（`x_j → û^{(ε_μ)}`、
                                                        -- `y_j → exp(ε̂_μ(ε_μ − ½))`）を右辺から左辺へ
    _ = (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) * ∏ j, F.hatW j (ε j) := rfl
                                                        -- `ŵ_μ^{(e)}` の置き方（`e → ε_μ`）を各因子へ同時に
    _ = (∏ j, F.hatW j (ε j)) * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) :=
        mul_comm _ _                                    -- ℝ の乗法の交換律

/-- **本文 `def_hat_varkappa`** の
`ϰ̂ := (2 sinh 2K_2)^{M_col/2} Π_{μ=1}^{M_col} 2 sinh(ε̂_μ/2) ∈ ℝ`（`μ` は写像の像 `hatIdxOfFin j`）。 -/
noncomputable def hatTraceFactor (F : HatFermiSetup M) : ℝ :=
  (2 * Real.sinh (2 * F.P.K2)) ^ ((M : ℝ) / 2) * ∏ j : Fin M, 2 * Real.sinh (hatEpsilon F.P M (hatIdxOfFin j).1 / 2)

/-- **本文 `trace_of_epsilon_V_minus_via_hat_eigenvalues`** の `ϰ̂` の置き方（`hat_varkappa_factorizes_through_zero_mode` の
1 行目が引く）。 -/
theorem hatTraceFactor_def (F : HatFermiSetup M) :
    F.hatTraceFactor
      = (2 * Real.sinh (2 * F.P.K2)) ^ ((M : ℝ) / 2) * ∏ j : Fin M, 2 * Real.sinh (hatEpsilon F.P M (hatIdxOfFin j).1 / 2) :=
  rfl

/-- 原文 Step 4 の 2 本目の和の鎖:
`Σ_εt̂_ε = Σ_ε(Π_μŵ_μ^{(ε_μ)})P = (Σ_εΠ_μŵ_μ^{(ε_μ)})P = (Π_μ(ŵ_μ^{(1)} + ŵ_μ^{(0)}))P
= (Π_μ(û^{(1)}exp(ε̂_μ(1 − ½)) + û^{(0)}exp(ε̂_μ(0 − ½))))P = (Π_μ(1·exp(ε̂_μ(1 − ½)) + (−1)exp(ε̂_μ(0 − ½))))P
= (Π_μ(exp(ε̂_μ(1 − ½)) + (−1)exp(ε̂_μ(0 − ½))))P = (Π_μ(exp(ε̂_μ(1 − ½)) + (−exp(ε̂_μ(0 − ½)))))P
= (Π_μ(exp(ε̂_μ(1 − ½)) − exp(ε̂_μ(0 − ½))))P = (Π_μ(exp(ε̂_μ·½) − exp(ε̂_μ(0 − ½))))P
= (Π_μ(exp(ε̂_μ·½) − exp(ε̂_μ(−½))))P = (Π_μ(exp(ε̂_μ·½) − exp(−(ε̂_μ·½))))P
= (Π_μ(exp(ε̂_μ/2) − exp(−ε̂_μ/2)))P = (Π_μ2·((exp(ε̂_μ/2) − exp(−ε̂_μ/2))/2))P
= (Π_μ2sinh(ε̂_μ/2))P = PΠ_μ2sinh(ε̂_μ/2) = ϰ̂`（`P = (2 sinh 2K_2)^{M_col/2}`。人手の `M_col` が Lean の `r + 2`、
実数の語の和 `def_sum_over_binary_words_of_real_numbers` が `binaryWordRealSum (r + 1)`）。 -/
theorem sum_hatT_eq_hatTraceFactor {r : ℕ} (F : HatFermiSetup (r + 2)) :
    binaryWordRealSum (r + 1) (fun ε => F.hatT ε) = F.hatTraceFactor :=
  calc binaryWordRealSum (r + 1) (fun ε => F.hatT ε)
      = binaryWordRealSum (r + 1) (fun ε =>
          (∏ j, F.hatW j (ε j)) * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)) :=
        congrArg (binaryWordRealSum (r + 1)) (funext fun ε => F.hatT_eq_prod_hatW_mul ε)
                                                        -- 直前の鎖を各項へ同時に
    _ = binaryWordRealSum (r + 1) (fun ε => ∏ j, F.hatW j (ε j))
          * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) :=
        (binaryWordRealSum_mul (r + 1) _ _).symm        -- `real_sum_over_binary_words_distributes_in_left_factor`
                                                        -- （`x_ε → Π_μŵ_μ^{(ε_μ)}`、`c → (2sinh 2K_2)^{M_col/2}`）を右辺から左辺へ
    _ = (∏ j, (F.hatW j 1 + F.hatW j 0)) * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) := by
        rw [expansion_of_finite_product_of_two_term_sums_of_real (r + 1) (fun j e => F.hatW j e)]
                                                        -- `expansion_of_finite_product_of_two_term_sums_of_real_numbers`
                                                        -- （`r → M_col`、`j → μ`、`a_j^{(e)} → ŵ_μ^{(e)}`）を右辺から左辺へ
    _ = (∏ j, (hatU 1 * Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (1 - 1 / 2))
          + hatU 0 * Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (0 - 1 / 2))))
          * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) := by
        rfl                                             -- `ŵ_μ^{(e)}` の置き方（`e → 1`、`e → 0`。`{0,1} ⊂ ℝ` の値 `binVal`）を各因子へ同時に
    _ = (∏ j, (1 * Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (1 - 1 / 2))
          + (-1) * Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (0 - 1 / 2))))
          * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) := by
        rw [hatU_one, hatU_zero]                        -- `û^{(1)} := 1`、`û^{(0)} := −1` を各因子へ同時に
    _ = (∏ j, (Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (1 - 1 / 2))
          + (-1) * Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (0 - 1 / 2))))
          * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) := by
        congr 1; refine Finset.prod_congr rfl fun j _ => ?_
        rw [one_mul]                                    -- ℝ の乗法の単位元 `1·x = x`（`set_and_algebra_notation`）を各因子へ同時に
    _ = (∏ j, (Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (1 - 1 / 2))
          + -Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (0 - 1 / 2))))
          * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) := by
        congr 1; refine Finset.prod_congr rfl fun j _ => ?_
        rw [real_minus_one_times_is_negation]           -- `real_minus_one_times_is_negation`（`a → exp(ε̂_μ(0 − ½))`）を各因子へ同時に
    _ = (∏ j, (Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (1 - 1 / 2))
          - Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (0 - 1 / 2))))
          * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) :=
        congrArg (· * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)) (Finset.prod_congr rfl fun j _ =>
          (sub_eq_add_neg _ _).symm)                    -- `def_real_difference` を右辺から左辺へ、各因子へ同時に
    _ = (∏ j, (Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (1 / 2))
          - Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (0 - 1 / 2))))
          * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) := by
        rw [real_one_minus_half_is_half]                -- `real_one_minus_half_is_half` を各因子へ同時に
    _ = (∏ j, (Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (1 / 2))
          - Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (-(1 / 2)))))
          * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) := by
        rw [zero_sub]                                   -- ℝ で `0 − a = −a`（`a → ½`）を各因子へ同時に
    _ = (∏ j, (Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (1 / 2))
          - Real.exp (-(hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 * (1 / 2)))))
          * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) := by
        congr 1; refine Finset.prod_congr rfl fun j _ => ?_
        rw [real_times_negation_is_negation_of_product] -- `real_times_negation_is_negation_of_product`（`x → ε̂_μ`、`t → ½`）を各因子へ同時に
    _ = (∏ j, (Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 / 2)
          - Real.exp (-(hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 / 2))))
          * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) := by
        congr 1; refine Finset.prod_congr rfl fun j _ => ?_
        rw [real_times_half_is_quotient_by_two]         -- `real_times_half_is_quotient_by_two`（`a → ε̂_μ`）を各因子の 2 箇所へ同時に
    _ = (∏ j, 2 * ((Real.exp (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 / 2)
          - Real.exp (-(hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 / 2))) / 2))
          * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) := by
        congr 1; refine Finset.prod_congr rfl fun j _ => ?_
        rw [real_twice_quotient_by_two_is_original]     -- `real_twice_quotient_by_two_is_original` を右辺から左辺へ、各因子へ同時に
    _ = (∏ j, 2 * Real.sinh (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 / 2))
          * (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) := by
        congr 1; refine Finset.prod_congr rfl fun j _ => ?_
        rw [← (real_cosh_sinh_eq
          (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 / 2)).2] -- `def_cosh_sinh` の `sinh`（`x → ε̂_μ/2`）を各因子へ同時に、右辺から左辺へ
    _ = (2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
          * ∏ j, 2 * Real.sinh (hatEpsilon F.P (r + 2) (hatIdxOfFin j).1 / 2) :=
        mul_comm _ _                                    -- ℝ の乗法の交換律
    _ = F.hatTraceFactor := (F.hatTraceFactor_def).symm -- `ϰ̂` の置き方

/-! ## Step 5: 主張の等式 -/

/-- 原文 Step 5 の 8 行の鎖の 1〜6 行目:
`tr(εV^{(−)}) = Σ_εη̂_ε(Λ̂_ε)_ℂ = Σ_ε(t̂_εĥ)_ℂ = (Σ_εt̂_εĥ)_ℂ = ((Σ_εt̂_ε)ĥ)_ℂ = (ϰ̂ĥ)_ℂ = (ĥϰ̂)_ℂ`
（人手の `M_col` が Lean の `r + 2`）。 -/
theorem trace_epsilon_mul_VMinus_step5_rows_one_to_six {r : ℕ} (F : HatFermiSetup (r + 2)) :
    (epsilon (r + 2) * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2).trace = ((F.hatH * F.hatTraceFactor : ℝ) : ℂ) :=
  calc (epsilon (r + 2) * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2).trace
      = binaryWordComplexSum (r + 1) (fun ε =>
          F.eta (HatFermiSetup.finsetOfBinWord ε)
            * ((F.minusLambda F.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)) :=
        F.trace_epsilon_mul_VMinus_step1                -- Step 1 の鎖
    _ = binaryWordComplexSum (r + 1) (fun ε => ((F.hatT ε * F.hatH : ℝ) : ℂ)) :=
        congrArg (binaryWordComplexSum (r + 1)) (funext fun ε => F.eta_mul_minusLambda_eq_hatT_mul_hatH ε)
                                                        -- Step 3 の鎖を各項へ同時に
    _ = ((binaryWordRealSum (r + 1) (fun ε => F.hatT ε * F.hatH) : ℝ) : ℂ) :=
        binaryWordComplexSum_ofReal (r + 1) _           -- `real_inclusion_preserves_sum_over_binary_words`（`x_ε → t̂_εĥ`）
    _ = ((binaryWordRealSum (r + 1) (fun ε => F.hatT ε) * F.hatH : ℝ) : ℂ) := by
        rw [binaryWordRealSum_mul (r + 1)]              -- `real_sum_over_binary_words_distributes_in_left_factor`
                                                        -- （`x_ε → t̂_ε`、`c → ĥ`）を右辺から左辺へ
    _ = ((F.hatTraceFactor * F.hatH : ℝ) : ℂ) := by
        rw [F.sum_hatT_eq_hatTraceFactor]               -- Step 4 の鎖
    _ = ((F.hatH * F.hatTraceFactor : ℝ) : ℂ) := by
        rw [mul_comm]                                   -- ℝ の乗法の交換律

/-- 原文 Step 5 の 8 行の鎖の全体。1〜6 行目は `trace_epsilon_mul_VMinus_step5_rows_one_to_six`、7・8 行目はこの calc の 2 段
（7 行目の根拠は `real_inclusion_preserves_product`、8 行目は `ĥ` の取り方）。 -/
theorem trace_epsilon_mul_VMinus_step5 {r : ℕ} (F : HatFermiSetup (r + 2)) :
    (epsilon (r + 2) * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2).trace
      = F.eta Finset.univ * ((F.hatTraceFactor : ℝ) : ℂ) :=
  calc (epsilon (r + 2) * VMinusOfTransfer (r + 2) F.P.K1 F.P.K2).trace
      = ((F.hatH * F.hatTraceFactor : ℝ) : ℂ) :=
        F.trace_epsilon_mul_VMinus_step5_rows_one_to_six -- Step 5 の鎖の 1〜6 行目
    _ = ((F.hatH : ℝ) : ℂ) * ((F.hatTraceFactor : ℝ) : ℂ) :=
        (real_inclusion_mul _ _).symm                   -- `real_inclusion_preserves_product`（`a → ĥ`、`b → ϰ̂`）を右辺から左辺へ
    _ = F.eta Finset.univ * ((F.hatTraceFactor : ℝ) : ℂ) := by
        rw [F.hatH_ofReal]                              -- `ĥ` の取り方 `ĥ_ℂ = η̂_{(1,…,1)}`

/-- **本文 `trace_of_epsilon_V_minus_via_hat_eigenvalues`**: `tr(εV^{(−)}) = η̂_{(1,…,1)}ϰ̂_ℂ`（`M_col ≥ 2`。
`M_col` を一般に取る形）。`M_col = r + 2` は Step 5 の鎖 `trace_epsilon_mul_VMinus_step5` で、`M_col = 0, 1` は
`HatFermiSetup` の `M_col ≥ 2`（`F.hM`）に反する。 -/
theorem trace_of_epsilon_V_minus_via_hat_eigenvalues (F : HatFermiSetup M) :
    (epsilon M * VMinusOfTransfer M F.P.K1 F.P.K2).trace = F.eta Finset.univ * ((F.hatTraceFactor : ℝ) : ℂ) := by
  match M, F with
  | 0, F => exact absurd F.hM (by omega)
  | 1, F => exact absurd F.hM (by omega)
  | r + 2, F => exact F.trace_epsilon_mul_VMinus_step5

end HatFermiSetup

end Ising2D
