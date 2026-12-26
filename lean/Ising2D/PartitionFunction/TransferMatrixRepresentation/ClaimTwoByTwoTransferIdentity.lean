/-
# 2×2 の転送行列の恒等式

対応する人手証明（正本は `structured-latex/content/partition_function_transfer_matrix_representation.ts`）:

* `bridge_005_claim_two_by_two_transfer_identity`（ラベル **`two_by_two_transfer_identity`**）

原文の主張（`K_2 > 0`、`K_2^* = -(1/2) log(tanh K_2)`、`s_2 = sinh 2K_2`）:

  `A = !![e^{K_2}, e^{-K_2}; e^{-K_2}, e^{K_2}] = (2 s_2)^{1/2} exp(K_2^* σ^x)`

## 人手証明の中間目標との対応

人手の中間目標は「`B_τ` の冪」「指数級数の各項の成分」「部分和の成分」「部分和の成分の極限」（ここまでで
`exp(τσ^x) = !![(cosh τ)_ℂ, (sinh τ)_ℂ; (sinh τ)_ℂ, (cosh τ)_ℂ]`）、「`τ = K_2^*` として」の鎖、
「`exp(±K_2^*)` を `r` で書く」「前因子 `q/(2r) = cosh K_2`」「示すべき 2 つの等式」「結論」である
（`q := (2s_2)^{1/2}`、`r := (tanh K_2)^{1/2}`）。

人手と 1 対 1 の段:

* 「`B_τ` の冪」→ `real_smul_pauliX_pow`（`p` の帰納法。`σ^xσ^x = I` は `pauliX_sq`）。
* 「指数級数の各項の成分」→ `real_smul_pauliX_exp_term_apply`（`β^{(m)}_{ij}` は `pauliXPowerCoefficient`）。
* 「部分和の成分」→ `real_smul_pauliX_partial_sum_apply`（`(-τ)^m = (-1)^m τ^m` で `E_N(τ) ± E_N(-τ)` にまとめる）。
* 「部分和の成分の極限」とその結論 → `exp_real_smul_pauliX`。部分和の成分の極限は `scalar_exp_is_limit_of_partial_sums` の具体版
  `real_exp_partial_sum_tendsto` を `x = τ`、`x = -τ` へ当て、`exp(B_τ)` の側は `exp_converges` (1b)、四つの成分へ
  `scalar_limit_is_unique`（`complex_scalar_limit_is_unique`）を当てる。人手の `ε` の議論は、
  `abs_basic_properties` (5) の具体版 `abs_basic_properties_ofReal` で複素数のノルムを実数の絶対値に戻し、
  二つの実数部分和の誤差を実数の絶対値の三角不等式で `(u_N + v_N)/2` に抑える。
* 「`τ = K_2^*` として」の鎖の 2〜4 行（`q_ℂ exp(B_{K_2^*})` の成分を `(q cosh K_2^*)_ℂ` などにする）→
  `sqrt_two_s2_smul_exp_Kstar_pauliX` の `calc` の 3 段。1 行目（`q` の定義と主張の記法の約束）は Lean では書き方そのもので段は無い。
  `q_ℂ(cosh K_2^*)_ℂ = (q cosh K_2^*)_ℂ` は `real_inclusion_preserves_product` の具体版 `real_inclusion_mul`。
* 「結論」の 3 行 → `two_by_two_transfer_identity` の `calc` の 3 段。1 行目の `A` の成分の読み方
  `A_{ij} = (exp(K_2(ς_iς_j)))_ℂ` は `twoByTwo_apply_eq_real_inclusion`、行列の形は `twoByTwo_eq_real_inclusion`。
* 「`exp(±K_2^*)` を `r` で書く」の後半 → `cosh_Kstar_eq`・`sinh_Kstar_eq`（`cosh K_2^* = (1±t)/(2r)` の 4 行ずつ）、
  `one_add_tanh_eq`・`one_sub_tanh_eq`（`1 ± t = exp(±K_2)/cosh K_2` の 3 行ずつ）。
* 「前因子 `q/(2r) = cosh K_2`」→ `sqrt_two_s2_div_two_sqrt_tanh`。準備の `q > 0` は人手どおり
  `indexed_hyperbolic_abbreviations_positive`（`indexedHyperbolicAbbreviations_pos`）の `s_2 > 0` から出す。
  最後の段（正の数の二乗の一致から等号）は `positive_real_square_injective`。
* 「示すべき 2 つの等式」→ `sqrt_two_s2_mul_cosh_Kstar`・`sqrt_two_s2_mul_sinh_Kstar`（5 行ずつ）。

人手と 1 対 1 でない段（Lean 独自の手順。状態台帳の残りの件）:

* 「`exp(±K_2^*)` を `r` で書く」の `exp_Kstar` は、人手の鎖 `exp(K_2^*)r = exp(K_2^*)exp(-K_2^*) = exp(0) = 1`
  を `scalar_exp_product`・`scalar_exp_zero` の具体版で引く。

## 双対関係が効いていること

原文が注意しているとおり、この等式が成り立つのは
`K_2^* = -(1/2) log(tanh K_2)`（双対関係）だからである。Lean では `Kstar` の定義に
その式をそのまま置いており、`exp_neg_Kstar : e^{-K_2^*} = √(tanh K_2)` が
双対関係を使う唯一の場所である。

`exp(tσ^x) = cosh(t)I + sinh(t)σ^x` が使うのは `(σ^x)^2 = I` と、スカラー倍・和と極限の交換だけなので、
必要十分版 `NecSuf/ExpOfInvolution.lean` の `NecSuf.exp_series_sum_of_sq_eq_one` から `ClaimTwoByTwoTransferIdentityFromNecSuf.lean` で導く。
残りの段（「`exp(±K_2^*)` を `r` で書く」・前因子・示すべき 2 つの等式・「`τ = K_2^*` として」・結論）は `Real.tanh`, `Real.sinh` の
具体的な恒等式そのものであり、取り払える構造が無いので必要十分版を置かない。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimPositiveRealSquareInjective
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionConfigBasisIso
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionSecondDualCouplingConstant
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionH1H2V1V2
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesEntrywise
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleIsAssociative
import Mathlib.Analysis.SpecialFunctions.Pow.Real
import Mathlib.Analysis.SpecialFunctions.Trigonometric.DerivHyp
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Series
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAdditionAndHalfAngle
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSqrtNonnegativeExistenceUniqueness
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimAbsBasicProperties
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimScalarLimitIsUnique
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpConverges
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpIsLimitOfPartialSums
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimRealAbsoluteValueBoundsTriangleAndProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusOneTimesIsNegation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive

namespace Ising2D

open NormedSpace Filter Topology

/-! ## `exp(τ σ^x)` の成分（人手の「`B_τ` の冪」から「部分和の成分の極限」まで） -/

/-- 人手の `(σ^x)^2 = σ^xσ^x = I`（`pauli_matrix_products`）。 -/
theorem pauliX_sq : pauliX ^ 2 = 1 := by
  rw [sq, pauliX_mul_pauliX]

/-- 人手の中間目標「`B_τ` の冪」: `B_τ := τ_ℂ σ^x` について `B_τ^{2p} = (τ^{2p})_ℂ I` かつ `B_τ^{2p+1} = (τ^{2p+1})_ℂ σ^x`
（`p` の帰納法）。奇数の冪は偶数の冪に `B_τ` を右から掛け、偶数の冪は奇数の冪に `B_τ` を右から掛けて `σ^xσ^x = I` を使う。 -/
theorem real_smul_pauliX_pow (τ : ℝ) (p : ℕ) :
    ((τ : ℂ) • pauliX) ^ (2 * p) = ((τ ^ (2 * p) : ℝ) : ℂ) • (1 : Matrix (Fin 2) (Fin 2) ℂ) ∧
      ((τ : ℂ) • pauliX) ^ (2 * p + 1) = ((τ ^ (2 * p + 1) : ℝ) : ℂ) • pauliX := by
  -- 偶数の冪から次の奇数の冪: `B^{2p+1} = B^{2p}B = ((τ^{2p})_ℂ I)(τ_ℂ σ^x) = (τ^{2p}τ)_ℂ (Iσ^x) = (τ^{2p+1})_ℂ σ^x`
  have hodd : ∀ p : ℕ, ((τ : ℂ) • pauliX) ^ (2 * p) = ((τ ^ (2 * p) : ℝ) : ℂ) • (1 : Matrix (Fin 2) (Fin 2) ℂ) →
      ((τ : ℂ) • pauliX) ^ (2 * p + 1) = ((τ ^ (2 * p + 1) : ℝ) : ℂ) • pauliX := by
    intro p hp
    calc ((τ : ℂ) • pauliX) ^ (2 * p + 1)
        = (((τ ^ (2 * p) : ℝ) : ℂ) • (1 : Matrix (Fin 2) (Fin 2) ℂ)) * ((τ : ℂ) • pauliX) := by
          rw [pow_succ, hp]                            -- `def_exp` (1) の `A^{m+1} := A^m A`
      _ = ((τ ^ (2 * p) : ℝ) : ℂ) • ((1 : Matrix (Fin 2) (Fin 2) ℂ) * ((τ : ℂ) • pauliX)) :=
          smul_mul_matrix _ _ _                        -- `scalar_multiple_factors_out_of_left_factor`
      _ = ((τ ^ (2 * p) : ℝ) : ℂ) • ((τ : ℂ) • pauliX) := by
          rw [identity_matrix_mul]                     -- `identity_matrix_is_left_unit_of_mat_mult`
      _ = (((τ ^ (2 * p) : ℝ) : ℂ) * (τ : ℂ)) • pauliX :=
          scalar_multiple_is_associative _ _ _         -- `scalar_multiple_is_associative`
      _ = ((τ ^ (2 * p + 1) : ℝ) : ℂ) • pauliX := by
          rw [real_inclusion_mul, ← pow_succ]          -- `real_inclusion_preserves_product`
  induction p with
  | zero =>
    have h0 : ((τ : ℂ) • pauliX) ^ (2 * 0) = ((τ ^ (2 * 0) : ℝ) : ℂ) • (1 : Matrix (Fin 2) (Fin 2) ℂ) := by
      rw [Nat.mul_zero, pow_zero, pow_zero, Complex.ofReal_one, matrix_one_smul]
                                                      -- `def_exp` (1) の `A^0 := I` と `scalar_multiple_by_one`
    exact ⟨h0, hodd 0 h0⟩
  | succ p ih =>
    -- 奇数の冪から次の偶数の冪: `B^{2p+2} = B^{2p+1}B = ((τ^{2p+1})_ℂ σ^x)(τ_ℂ σ^x) = (τ^{2p+1}τ)_ℂ (σ^xσ^x) = (τ^{2p+2})_ℂ I`
    have heven : ((τ : ℂ) • pauliX) ^ (2 * (p + 1))
        = ((τ ^ (2 * (p + 1)) : ℝ) : ℂ) • (1 : Matrix (Fin 2) (Fin 2) ℂ) := by
      calc ((τ : ℂ) • pauliX) ^ (2 * (p + 1))
          = (((τ ^ (2 * p + 1) : ℝ) : ℂ) • pauliX) * ((τ : ℂ) • pauliX) := by
            rw [show 2 * (p + 1) = 2 * p + 1 + 1 by ring, pow_succ, ih.2]
                                                       -- `def_exp` (1) の `A^{m+1} := A^m A`
        _ = ((τ ^ (2 * p + 1) : ℝ) : ℂ) • (pauliX * ((τ : ℂ) • pauliX)) :=
            smul_mul_matrix _ _ _                      -- `scalar_multiple_factors_out_of_left_factor`
        _ = ((τ ^ (2 * p + 1) : ℝ) : ℂ) • ((τ : ℂ) • (pauliX * pauliX)) := by
            rw [mul_smul_matrix]                       -- `scalar_multiple_factors_out_of_right_factor`
        _ = ((τ ^ (2 * p + 1) : ℝ) : ℂ) • ((τ : ℂ) • (1 : Matrix (Fin 2) (Fin 2) ℂ)) := by
            rw [← sq, pauliX_sq]                       -- `pauli_matrix_products` の `σ^xσ^x = I`
        _ = (((τ ^ (2 * p + 1) : ℝ) : ℂ) * (τ : ℂ)) • (1 : Matrix (Fin 2) (Fin 2) ℂ) :=
            scalar_multiple_is_associative _ _ _       -- `scalar_multiple_is_associative`
        _ = ((τ ^ (2 * (p + 1)) : ℝ) : ℂ) • (1 : Matrix (Fin 2) (Fin 2) ℂ) := by
            rw [real_inclusion_mul, ← pow_succ, show 2 * p + 1 + 1 = 2 * (p + 1) by ring]
                                                       -- `real_inclusion_preserves_product`
    exact ⟨heven, hodd (p + 1) heven⟩

/-- 人手の `β^{(m)}_{ij}`: `β^{(m)}_{11} = β^{(m)}_{22} = (1 + (-1)^m)/2`、`β^{(m)}_{12} = β^{(m)}_{21} = (1 - (-1)^m)/2`。 -/
noncomputable def pauliXPowerCoefficient (m : ℕ) (i j : Fin 2) : ℝ :=
  if i = j then (1 + (-1) ^ m) / 2 else (1 - (-1) ^ m) / 2

/-- 人手の `β^{(2p)}_{ij}` の値: `i = j` なら `1`、`i ≠ j` なら `0`（`(-1)^{2p} = 1`）。 -/
theorem pauliXPowerCoefficient_even (p : ℕ) (i j : Fin 2) :
    pauliXPowerCoefficient (2 * p) i j = if i = j then 1 else 0 := by
  rw [pauliXPowerCoefficient, (even_two_mul p).neg_one_pow]
  split_ifs <;> norm_num

/-- 人手の `β^{(2p+1)}_{ij}` の値: `i = j` なら `0`、`i ≠ j` なら `1`（`(-1)^{2p+1} = -1`）。 -/
theorem pauliXPowerCoefficient_odd (p : ℕ) (i j : Fin 2) :
    pauliXPowerCoefficient (2 * p + 1) i j = if i = j then 0 else 1 := by
  rw [pauliXPowerCoefficient, (odd_two_mul_add_one p).neg_one_pow]
  split_ifs <;> norm_num

/-- 冪の中間目標を成分で読んだ形: `(B_τ^m)_{ij} = (τ^m)_ℂ (b^{(m)})_{ij} = (τ^m)_ℂ (β^{(m)}_{ij})_ℂ`
（人手の `(b^{(m)})_{ij} = (β^{(m)}_{ij})_ℂ` の 4 通りの表は、`m` の偶奇と `i = j` か否かの場合分け）。 -/
theorem real_smul_pauliX_pow_apply (τ : ℝ) (m : ℕ) (i j : Fin 2) :
    (((τ : ℂ) • pauliX) ^ m) i j = ((τ ^ m : ℝ) : ℂ) * ((pauliXPowerCoefficient m i j : ℝ) : ℂ) := by
  obtain ⟨p, rfl | rfl⟩ := Nat.even_or_odd' m
  · rw [(real_smul_pauliX_pow τ p).1, Matrix.smul_apply, smul_eq_mul, pauliXPowerCoefficient_even]
                                                     -- 冪の中間目標（偶数）と `def_matrix_scalar_multiple`
    congr 1
    fin_cases i <;> fin_cases j <;> first | exact Complex.ofReal_one.symm | exact Complex.ofReal_zero.symm
  · rw [(real_smul_pauliX_pow τ p).2, Matrix.smul_apply, smul_eq_mul, pauliXPowerCoefficient_odd]
                                                     -- 冪の中間目標（奇数）と `def_matrix_scalar_multiple`
    congr 1
    fin_cases i <;> fin_cases j <;> first | exact Complex.ofReal_one.symm | exact Complex.ofReal_zero.symm

/-- 人手の `(1/m!)_ℂ` の読み: `ℂ` の `(m!)^{-1}` は実数 `1/m!` の像である（`(1/m!)_ℂ (m!)_ℂ = (1/m! · m!)_ℂ = 1_ℂ`）。 -/
theorem inv_factorial_eq_real_inclusion (m : ℕ) :
    ((m.factorial : ℂ))⁻¹ = ((1 / (m.factorial : ℝ) : ℝ) : ℂ) := by
  have h : ((1 / (m.factorial : ℝ) : ℝ) : ℂ) * (m.factorial : ℂ) = 1 := by
    rw [← Complex.ofReal_natCast, real_inclusion_mul,
      one_div_mul_cancel (Nat.cast_ne_zero.2 m.factorial_ne_zero), Complex.ofReal_one]
  have hz : (m.factorial : ℂ) ≠ 0 := by
    rw [← Complex.ofReal_natCast]
    exact fun h0 => Nat.cast_ne_zero.2 m.factorial_ne_zero (congrArg Complex.re h0)
  refine (complex_mul_right_cancel_by_components hz (h.trans ?_)).symm
  rw [show (m.factorial : ℂ)⁻¹ * (m.factorial : ℂ) = (m.factorial : ℂ) * (m.factorial : ℂ)⁻¹ by complex_by_components,
    complex_mul_inv_cancel _ hz]

/-- 人手の中間目標「指数級数の各項の成分」: `((m!)^{-1} B_τ^m)_{ij} = (1/m! · τ^m · β^{(m)}_{ij})_ℂ`。人手の 6 行の鎖と同じ順で、
2〜4 行目は `real_smul_pauliX_pow_apply` にまとめてある。最後の行は実数の `1/m! · τ^m = τ^m/m!` である。 -/
theorem real_smul_pauliX_exp_term_apply (τ : ℝ) (m : ℕ) (i j : Fin 2) :
    (((m.factorial : ℂ))⁻¹ • ((τ : ℂ) • pauliX) ^ m) i j
      = ((τ ^ m / (m.factorial : ℝ) * pauliXPowerCoefficient m i j : ℝ) : ℂ) :=
  calc (((m.factorial : ℂ))⁻¹ • ((τ : ℂ) • pauliX) ^ m) i j
      = ((1 / (m.factorial : ℝ) : ℝ) : ℂ) * (((τ : ℂ) • pauliX) ^ m) i j := by
        rw [Matrix.smul_apply, smul_eq_mul, inv_factorial_eq_real_inclusion]
                                                     -- `def_matrix_scalar_multiple`
    _ = ((1 / (m.factorial : ℝ) : ℝ) : ℂ) * (((τ ^ m : ℝ) : ℂ) * ((pauliXPowerCoefficient m i j : ℝ) : ℂ)) := by
        rw [real_smul_pauliX_pow_apply]              -- 冪の中間目標と `(b^{(m)})_{ij} = (β^{(m)}_{ij})_ℂ`
    _ = ((1 / (m.factorial : ℝ) : ℝ) : ℂ) * ((τ ^ m * pauliXPowerCoefficient m i j : ℝ) : ℂ) := by
        rw [real_inclusion_mul (τ ^ m)]              -- `real_inclusion_preserves_product`
    _ = ((1 / (m.factorial : ℝ) * (τ ^ m * pauliXPowerCoefficient m i j) : ℝ) : ℂ) := by
        rw [real_inclusion_mul]                      -- `real_inclusion_preserves_product`
    _ = ((τ ^ m / (m.factorial : ℝ) * pauliXPowerCoefficient m i j : ℝ) : ℂ) := by
        congr 1; ring                                -- 実数の四則

/-- 人手の「その実数は」の 2 本の鎖: `τ^m/m! · β^{(m)}_{ij} = (1/2)(τ^m/m! ± (-τ)^m/m!)`（`(-1)^mτ^m = (-τ)^m`）。 -/
theorem pow_div_factorial_mul_pauliXPowerCoefficient (τ : ℝ) (m : ℕ) (i j : Fin 2) :
    τ ^ m / (m.factorial : ℝ) * pauliXPowerCoefficient m i j
      = 1 / 2 * (if i = j then τ ^ m / (m.factorial : ℝ) + (-τ) ^ m / (m.factorial : ℝ)
          else τ ^ m / (m.factorial : ℝ) - (-τ) ^ m / (m.factorial : ℝ)) := by
  rw [neg_pow, pauliXPowerCoefficient]
  split_ifs <;> ring

/-- 人手の中間目標「部分和の成分」: `S_N := Σ_{m=0}^{N} (m!)^{-1} B_τ^m` の成分は、`E_N(x) := Σ_{m=0}^{N} x^m/m!` について
`(S_N)_{11} = (S_N)_{22} = ((E_N(τ) + E_N(-τ))/2)_ℂ`、`(S_N)_{12} = (S_N)_{21} = ((E_N(τ) - E_N(-τ))/2)_ℂ`
（`(-τ)^m = (-1)^m τ^m`）。 -/
theorem real_smul_pauliX_partial_sum_apply (τ : ℝ) (N : ℕ) (i j : Fin 2) :
    matrixExpPartialSum ((τ : ℂ) • pauliX) N i j
      = ((((∑ m ∈ Finset.range (N + 1), τ ^ m / (m.factorial : ℝ))
          + (if i = j then 1 else -1) * (∑ m ∈ Finset.range (N + 1), (-τ) ^ m / (m.factorial : ℝ))) / 2 : ℝ) : ℂ) := by
  calc matrixExpPartialSum ((τ : ℂ) • pauliX) N i j
      = (∑ m : Fin (N + 1), (((m.val.factorial : ℂ))⁻¹ • ((τ : ℂ) • pauliX) ^ m.val)) i j := by
          rw [matrixExpPartialSum, Finset.sum_range]
    _ = ∑ m : Fin (N + 1), (((m.val.factorial : ℂ))⁻¹ • ((τ : ℂ) • pauliX) ^ m.val) i j :=
          finite_sum_of_matrices_entrywise N _ i j -- `finite_sum_of_matrices_entrywise`
    _ = ∑ m : Fin (N + 1),
          ((τ ^ m.val / (m.val.factorial : ℝ) * pauliXPowerCoefficient m.val i j : ℝ) : ℂ) := by
          simp_rw [real_smul_pauliX_exp_term_apply] -- 各項の成分の中間目標
    _ = ((∑ m : Fin (N + 1),
          τ ^ m.val / (m.val.factorial : ℝ) * pauliXPowerCoefficient m.val i j : ℝ) : ℂ) :=
          real_inclusion_of_finite_sum (N + 1) _   -- `real_inclusion_preserves_finite_sum`
    _ = ((((∑ m ∈ Finset.range (N + 1), τ ^ m / (m.factorial : ℝ))
          + (if i = j then 1 else -1) * (∑ m ∈ Finset.range (N + 1), (-τ) ^ m / (m.factorial : ℝ))) / 2 : ℝ) : ℂ) := by
      congr 1
      rw [Finset.sum_range, Finset.sum_range]
      simp_rw [pow_div_factorial_mul_pauliXPowerCoefficient]
      by_cases h : i = j
      · -- `(1,1), (2,2)`: `finite_sum_of_real_scalar_multiples`・`finite_sum_of_real_sums`
        simp only [if_pos h]
        rw [finite_sum_of_real_scalar_multiples_succ, finite_sum_of_real_sums_succ]
        ring
      · -- `(1,2), (2,1)`: `finite_sum_of_real_scalar_multiples`・`finite_sum_of_real_differences`
        simp only [if_neg h]
        rw [finite_sum_of_real_scalar_multiples_succ, finite_sum_of_real_differences_succ]
        ring

/-- 人手の中間目標「部分和の成分の極限」の結論: `exp(τσ^x) = !![(cosh τ)_ℂ, (sinh τ)_ℂ; (sinh τ)_ℂ, (cosh τ)_ℂ]`（`τ ∈ ℝ`）。
部分和の成分は `scalar_exp_is_limit_of_partial_sums`（`K = ℝ`、`x = τ` と `x = -τ`）により
`((exp τ ± exp(-τ))/2)_ℂ = (cosh τ)_ℂ`・`(sinh τ)_ℂ` へ収束し（`def_cosh_sinh`）、一方 `exp_converges` (1b) により
`exp(B_τ)` の成分へ収束するので、四つの成分へ `scalar_limit_is_unique`（`K = ℂ`）を同時に適用する。 -/
theorem exp_real_smul_pauliX (τ : ℝ) :
    exp ((τ : ℂ) • pauliX)
      = !![((Real.cosh τ : ℝ) : ℂ), ((Real.sinh τ : ℝ) : ℂ);
           ((Real.sinh τ : ℝ) : ℂ), ((Real.cosh τ : ℝ) : ℂ)] := by
  ext i j                                            -- 行列は成分で定まる
  -- 部分和の成分の極限: `(E_N(τ) ± E_N(-τ))/2 → (exp τ ± exp(-τ))/2`
  have hlim : Tendsto (fun N => matrixExpPartialSum ((τ : ℂ) • pauliX) N i j) atTop
      (𝓝 (((Real.exp τ + (if i = j then 1 else -1) * Real.exp (-τ)) / 2 : ℝ) : ℂ)) := by
    let E (x : ℝ) (N : ℕ) := ∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ)
    have hτ : Tendsto (E τ) atTop (𝓝 (Real.exp τ)) := real_exp_partial_sum_tendsto τ
    have hneg : Tendsto (E (-τ)) atTop (𝓝 (Real.exp (-τ))) := real_exp_partial_sum_tendsto (-τ)
    refine Metric.tendsto_atTop.mpr ?_
    intro ε hε
    obtain ⟨N₁, hN₁⟩ := Metric.tendsto_atTop.mp hτ ε hε
    obtain ⟨N₂, hN₂⟩ := Metric.tendsto_atTop.mp hneg ε hε
    refine ⟨max N₁ N₂, ?_⟩
    intro N hN
    have hu : |E τ N - Real.exp τ| < ε := by
      simpa only [Real.dist_eq] using hN₁ N (le_trans (le_max_left N₁ N₂) hN)
    have hv : |E (-τ) N - Real.exp (-τ)| < ε := by
      simpa only [Real.dist_eq] using hN₂ N (le_trans (le_max_right N₁ N₂) hN)
    let s : ℝ := if i = j then 1 else -1
    have hs : |s| = 1 := by
      unfold s
      split_ifs <;> norm_num
    have hbound :
        |(E τ N + s * E (-τ) N) / 2 - (Real.exp τ + s * Real.exp (-τ)) / 2|
          ≤ (|E τ N - Real.exp τ| + |E (-τ) N - Real.exp (-τ)|) / 2 := by
      have heq : (E τ N + s * E (-τ) N) / 2 -
          (Real.exp τ + s * Real.exp (-τ)) / 2
            = ((E τ N - Real.exp τ) + s * (E (-τ) N - Real.exp (-τ))) / 2 := by ring
      rw [heq, real_abs_div_of_pos _ real_zero_less_than_two]
      have htri :
          |(E τ N - Real.exp τ) + s * (E (-τ) N - Real.exp (-τ))|
            ≤ |E τ N - Real.exp τ| + |s * (E (-τ) N - Real.exp (-τ))| :=
        real_abs_triangle_inequality _ _              -- `real_abs_triangle_inequality`
      rw [real_abs_of_product, hs, one_mul] at htri   -- `real_abs_of_product`（`|±1| = 1`）
      exact div_le_div_of_nonneg_right htri (by norm_num)
    have hsmall : (|E τ N - Real.exp τ| + |E (-τ) N - Real.exp (-τ)|) / 2 < ε := by
      linarith
    have hrealSub (x y : ℝ) : (x : ℂ) - (y : ℂ) = ((x - y : ℝ) : ℂ) :=
      calc (x : ℂ) - (y : ℂ)
          = (x : ℂ) + -(y : ℂ) := complex_sub_eq_add_neg _ _ -- `def_complex_difference`
        _ = (x : ℂ) + (-1 : ℂ) * (y : ℂ) := by
            rw [complex_neg_eq_ofReal_neg_one_mul, Complex.ofReal_neg, Complex.ofReal_one]
                                                     -- `multiply_by_minus_one`
        _ = (x : ℂ) + ((-1 : ℝ) : ℂ) * (y : ℂ) := by
            rw [Complex.ofReal_neg, Complex.ofReal_one] -- `inclusion_rr_to_cc`
        _ = (x : ℂ) + (((-1) * y : ℝ) : ℂ) := by
            rw [real_inclusion_mul]                 -- `real_inclusion_preserves_product`
        _ = ((x + (-1) * y : ℝ) : ℂ) := by
            have hsum := real_inclusion_of_finite_sum 2
              (fun j : Fin 2 => if j = 0 then x else (-1) * y)
            simpa only [Fin.sum_univ_two, if_pos rfl, if_true,
              if_neg (show (1 : Fin 2) ≠ 0 by decide)] using hsum
                                                     -- `real_inclusion_preserves_finite_sum` を二項へ
        _ = ((x + -y : ℝ) : ℂ) := by rw [real_minus_one_times_is_negation]
                                                     -- `real_minus_one_times_is_negation`
        _ = ((x - y : ℝ) : ℂ) := by rw [← sub_eq_add_neg] -- `def_real_difference`
    calc dist (matrixExpPartialSum ((τ : ℂ) • pauliX) N i j)
          (((Real.exp τ + s * Real.exp (-τ)) / 2 : ℝ) : ℂ)
        = |(E τ N + s * E (-τ) N) / 2 -
            (Real.exp τ + s * Real.exp (-τ)) / 2| := by
            rw [real_smul_pauliX_partial_sum_apply]
            simp only [Complex.dist_eq, hrealSub,
              abs_basic_properties_ofReal]
            rfl
      _ ≤ (|E τ N - Real.exp τ| + |E (-τ) N - Real.exp (-τ)|) / 2 := hbound
      _ < ε := hsmall
  have h := complex_scalar_limit_is_unique ((exp_converges ((τ : ℂ) • pauliX)).2.1 i j) hlim
                                                     -- `exp_converges` (1b) と `scalar_limit_is_unique`
  rw [h]
  have hcosh : (Real.exp τ + 1 * Real.exp (-τ)) / 2 = Real.cosh τ := by
    rw [(real_cosh_sinh_eq τ).1, one_mul]            -- `def_cosh_sinh`
  have hsinh : (Real.exp τ + (-1) * Real.exp (-τ)) / 2 = Real.sinh τ := by
    rw [(real_cosh_sinh_eq τ).2]; ring               -- `def_cosh_sinh`
  fin_cases i <;> fin_cases j
  · exact congrArg Complex.ofReal hcosh
  · exact congrArg Complex.ofReal hsinh
  · exact congrArg Complex.ofReal hsinh
  · exact congrArg Complex.ofReal hcosh

/-! ## `cosh K_2^*, sinh K_2^*` を `K_2` で書く -/

/-- 人手の中間目標「`exp(±K_2^*)` を `r` で書く」の `e^{-K_2^*} = r = (tanh K_2)^{1/2}`。
人手の 2 本の鎖（`exp(-2K_2^*) = t`、`(exp(-K_2^*))^2 = t`）と、`real_exp_positive` による非負性、
`sqrt_nonnegative_existence_uniqueness` の一意性の段に対応する。 -/
theorem exp_neg_Kstar {K2 : ℝ} (h : 0 < K2) :
    Real.exp (-(Kstar K2)) = Real.sqrt (Real.tanh K2) := by
  have ht := tanh_pos h
  -- 人手の中間目標「`exp(±K_2^*)` を `r` で書く」の 1 本目の鎖: `exp(-2K_2^*) = t`
  have h2 : Real.exp (-2 * Kstar K2) = Real.tanh K2 :=
    calc Real.exp (-2 * Kstar K2)
        = Real.exp (-2 * (-(1 / 2) * Real.log (Real.tanh K2))) := by rw [Kstar]
                                                    -- `def_second_dual_coupling_constant`
      _ = Real.exp (Real.log (Real.tanh K2)) := by ring_nf
                                                    -- `-2·(-1/2) = 1`
      _ = Real.tanh K2 := Real.exp_log ht           -- `def_real_logarithm_positive` の `exp(log y) = y`
  -- 2 本目の鎖: `(exp(-K_2^*))^2 = exp(-K_2^*)exp(-K_2^*) = exp(-2K_2^*) = t`
  have hsq : Real.exp (-(Kstar K2)) ^ 2 = Real.tanh K2 :=
    calc Real.exp (-(Kstar K2)) ^ 2
        = Real.exp (-(Kstar K2)) * Real.exp (-(Kstar K2)) := square_of_real_number_is_product _
                                                    -- 実数の二乗
      _ = Real.exp (-(Kstar K2) + -(Kstar K2)) := real_scalar_exp_product _ _
                                                    -- `scalar_exp_product`
      _ = Real.exp (-2 * Kstar K2) := by congr 1; ring
                                                    -- 実数の四則
      _ = Real.tanh K2 := h2                        -- 直前の式
  -- `real_exp_positive` より `exp(-K_2^*) ≥ 0` で、その二乗は `t` なので、
  -- `sqrt_nonnegative_existence_uniqueness` の一意性と `definition_of_sqrt_r_positive` より `exp(-K_2^*) = r`
  exact (sqrt_nonnegative_existence_uniqueness (Real.tanh K2) ht.le).unique
    ⟨(real_exp_positive _).le, hsq⟩ (real_sqrt_nonneg_and_sq _ ht.le)

/-- 同じ中間目標の `e^{K_2^*} = 1/r`。人手の鎖 `exp(K_2^*) r = exp(K_2^*)exp(-K_2^*) = exp(0) = 1` と 1 対 1
（`exp(K_2^*)exp(-K_2^*) = exp(0)` の行は、Lean では `scalar_exp_product` の段と `K_2^* + (-K_2^*) = 0` の段に分かれる）。
`exp(K_2^*) r = 1` から `exp(K_2^*) = 1/r` へは `r = exp(-K_2^*) > 0`（`real_exp_positive`）で割る。 -/
theorem exp_Kstar {K2 : ℝ} (h : 0 < K2) :
    Real.exp (Kstar K2) = 1 / Real.sqrt (Real.tanh K2) := by
  have hr : Real.exp (Kstar K2) * Real.sqrt (Real.tanh K2) = 1 :=
    calc Real.exp (Kstar K2) * Real.sqrt (Real.tanh K2)
        = Real.exp (Kstar K2) * Real.exp (-(Kstar K2)) := by rw [exp_neg_Kstar h]
                                        -- `exp(-K_2^*) = r`
      _ = Real.exp (Kstar K2 + -(Kstar K2)) := real_scalar_exp_product _ _
                                        -- `scalar_exp_product`
      _ = Real.exp 0 := by rw [add_neg_cancel]
                                        -- `K_2^* + (-K_2^*) = 0`
      _ = 1 := real_scalar_exp_zero     -- `scalar_exp_zero`
  have hr0 : Real.sqrt (Real.tanh K2) ≠ 0 := by
    rw [← exp_neg_Kstar h]
    exact ne_of_gt (real_exp_positive _)
  exact (eq_div_iff hr0).2 hr

/-! ## `cosh K_2^*, sinh K_2^*` を `r` で、`1 ± t` を `exp(±K_2)` で書く -/

/-- 人手の中間目標「`exp(±K_2^*)` を `r` で書く」の後半の鎖: `cosh K_2^* = (1 + t)/(2r)`
（`t := tanh K_2`、`r := t^{1/2}`）。4 行の鎖と 1 対 1 である。 -/
theorem cosh_Kstar_eq {K2 : ℝ} (h : 0 < K2) :
    Real.cosh (Kstar K2) = (1 + Real.tanh K2) / (2 * Real.sqrt (Real.tanh K2)) := by
  have ht : 0 < Real.tanh K2 := tanh_pos h
  have hr0 : 0 ≤ Real.sqrt (Real.tanh K2) :=
    (real_sqrt_nonneg_and_sq _ ht.le).1
  have hr2 : Real.sqrt (Real.tanh K2) ^ 2 = Real.tanh K2 :=
    (real_sqrt_nonneg_and_sq _ ht.le).2
  have hr : 0 < Real.sqrt (Real.tanh K2) := by
    by_contra hnot
    have hz : Real.sqrt (Real.tanh K2) = 0 :=
      le_antisymm (le_of_not_gt hnot) hr0
    have ht0 : Real.tanh K2 = 0 := by rw [← hr2, hz]; norm_num
    exact (ne_of_gt ht) ht0
  have hr' : Real.sqrt (Real.tanh K2) ≠ 0 := ne_of_gt hr
  calc Real.cosh (Kstar K2)
      = (Real.exp (Kstar K2) + Real.exp (-(Kstar K2))) / 2 := Real.cosh_eq _
                                                    -- `def_cosh_sinh`
    _ = (1 / Real.sqrt (Real.tanh K2) + Real.sqrt (Real.tanh K2)) / 2 := by
        rw [exp_Kstar h, exp_neg_Kstar h]           -- `exp(K_2^*) = 1/r`、`exp(-K_2^*) = r` を同時に代入
    _ = (1 + Real.sqrt (Real.tanh K2) ^ 2) / (2 * Real.sqrt (Real.tanh K2)) := by
        generalize Real.sqrt (Real.tanh K2) = r at hr'
        field_simp                                  -- 分子・分母に `r` を掛ける
    _ = (1 + Real.tanh K2) / (2 * Real.sqrt (Real.tanh K2)) := by
        rw [hr2]                                    -- `r^2 = t`

/-- 同じ中間目標の `sinh K_2^* = (1 - t)/(2r)`。4 行の鎖と 1 対 1 である。 -/
theorem sinh_Kstar_eq {K2 : ℝ} (h : 0 < K2) :
    Real.sinh (Kstar K2) = (1 - Real.tanh K2) / (2 * Real.sqrt (Real.tanh K2)) := by
  have ht : 0 < Real.tanh K2 := tanh_pos h
  have hr0 : 0 ≤ Real.sqrt (Real.tanh K2) :=
    (real_sqrt_nonneg_and_sq _ ht.le).1
  have hr2 : Real.sqrt (Real.tanh K2) ^ 2 = Real.tanh K2 :=
    (real_sqrt_nonneg_and_sq _ ht.le).2
  have hr : 0 < Real.sqrt (Real.tanh K2) := by
    by_contra hnot
    have hz : Real.sqrt (Real.tanh K2) = 0 :=
      le_antisymm (le_of_not_gt hnot) hr0
    have ht0 : Real.tanh K2 = 0 := by rw [← hr2, hz]; norm_num
    exact (ne_of_gt ht) ht0
  have hr' : Real.sqrt (Real.tanh K2) ≠ 0 := ne_of_gt hr
  calc Real.sinh (Kstar K2)
      = (Real.exp (Kstar K2) - Real.exp (-(Kstar K2))) / 2 := Real.sinh_eq _
                                                    -- `def_cosh_sinh`
    _ = (1 / Real.sqrt (Real.tanh K2) - Real.sqrt (Real.tanh K2)) / 2 := by
        rw [exp_Kstar h, exp_neg_Kstar h]           -- `exp(K_2^*) = 1/r`、`exp(-K_2^*) = r` を同時に代入
    _ = (1 - Real.sqrt (Real.tanh K2) ^ 2) / (2 * Real.sqrt (Real.tanh K2)) := by
        generalize Real.sqrt (Real.tanh K2) = r at hr'
        field_simp                                  -- 分子・分母に `r` を掛ける
    _ = (1 - Real.tanh K2) / (2 * Real.sqrt (Real.tanh K2)) := by
        rw [hr2]                                    -- `r^2 = t`

/-- 同じ中間目標の `1 + t = exp(K_2)/cosh K_2`。3 行の鎖と 1 対 1 である
（`cosh K_2 > 0` は `cosh_sinh_basic_properties` (3)）。 -/
theorem one_add_tanh_eq {K2 : ℝ} (h : 0 < K2) :
    1 + Real.tanh K2 = Real.exp K2 / Real.cosh K2 := by
  have h3 := cosh_sinh_basic_properties_3 h
  have hc : Real.cosh K2 ≠ 0 := (h3.2.trans h3.1).ne'
  calc 1 + Real.tanh K2
      = 1 + Real.sinh K2 / Real.cosh K2 := by rw [Real.tanh_eq_sinh_div_cosh]
                                                    -- `def_positive_coupling_tanh`
    _ = (Real.cosh K2 + Real.sinh K2) / Real.cosh K2 := by
        rw [add_div, div_self hc]                   -- 通分
    _ = Real.exp K2 / Real.cosh K2 := by
        rw [(cosh_sinh_basic_properties_1 K2).2.1.1] -- `cosh_sinh_basic_properties` (1)

/-- 同じ中間目標の `1 - t = exp(-K_2)/cosh K_2`。3 行の鎖と 1 対 1 である。 -/
theorem one_sub_tanh_eq {K2 : ℝ} (h : 0 < K2) :
    1 - Real.tanh K2 = Real.exp (-K2) / Real.cosh K2 := by
  have h3 := cosh_sinh_basic_properties_3 h
  have hc : Real.cosh K2 ≠ 0 := (h3.2.trans h3.1).ne'
  calc 1 - Real.tanh K2
      = 1 - Real.sinh K2 / Real.cosh K2 := by rw [Real.tanh_eq_sinh_div_cosh]
                                                    -- `def_positive_coupling_tanh`
    _ = (Real.cosh K2 - Real.sinh K2) / Real.cosh K2 := by
        rw [sub_div, div_self hc]                   -- 通分
    _ = Real.exp (-K2) / Real.cosh K2 := by
        rw [(cosh_sinh_basic_properties_1 K2).1.1]  -- `cosh_sinh_basic_properties` (1)

/-! ## 前因子 `q/(2r) = cosh K_2` -/

/-- 人手の中間目標「前因子 `q/(2r) = cosh K_2`」（`q := (2s_2)^{1/2}`、`r := (tanh K_2)^{1/2}`）。
準備の `q > 0` は、人手どおり `K_2^* > 0`（`def_second_dual_coupling_constant`）から
`indexed_hyperbolic_abbreviations_positive` を当てて得る `s_2 > 0` による。人手の 9 行の鎖は `hsq` の `calc`、
最後の段（`q/(2r) > 0`・`cosh K_2 > 0` と二乗の一致から等号。人手 `positive_real_square_injective`）は
末尾の 1 行である。人手の `K_1` 側の略記はこの主張に現れないので、`K_1 := K_2` として当てる。 -/
theorem sqrt_two_s2_div_two_sqrt_tanh {K2 : ℝ} (h : 0 < K2) :
    Real.sqrt (2 * Real.sinh (2 * K2)) / (2 * Real.sqrt (Real.tanh K2)) = Real.cosh K2 := by
  have hKs : 0 < Kstar K2 := Kstar_pos h            -- `def_second_dual_coupling_constant` の `K_2^* ∈ ℝ_{>0}`
  -- `indexed_hyperbolic_abbreviations_positive` より `s_2 > 0`
  have hs2 : 0 < Real.sinh (2 * K2) :=
    (indexedHyperbolicAbbreviations_pos h h hKs hKs).2.2.2.2.2.1
  have htwoS2 : 0 < 2 * Real.sinh (2 * K2) := 
    real_product_of_positives_is_positive _ _ real_zero_less_than_two hs2  -- `real_product_of_positives_is_positive`
  have hq0 : 0 ≤ Real.sqrt (2 * Real.sinh (2 * K2)) :=
    (real_sqrt_nonneg_and_sq _ htwoS2.le).1
  have hq2 : Real.sqrt (2 * Real.sinh (2 * K2)) ^ 2 = 2 * Real.sinh (2 * K2) :=
    (real_sqrt_nonneg_and_sq _ htwoS2.le).2
  have hq : 0 < Real.sqrt (2 * Real.sinh (2 * K2)) := by
    by_contra hnot
    have hz : Real.sqrt (2 * Real.sinh (2 * K2)) = 0 :=
      le_antisymm (le_of_not_gt hnot) hq0
    have hzero : 2 * Real.sinh (2 * K2) = 0 := by rw [← hq2, hz]; norm_num
    exact (ne_of_gt htwoS2) hzero
  have ht : 0 < Real.tanh K2 := tanh_pos h
  have hr0 : 0 ≤ Real.sqrt (Real.tanh K2) :=
    (real_sqrt_nonneg_and_sq _ ht.le).1
  have hr2 : Real.sqrt (Real.tanh K2) ^ 2 = Real.tanh K2 :=
    (real_sqrt_nonneg_and_sq _ ht.le).2
  have hr : 0 < Real.sqrt (Real.tanh K2) := by
    by_contra hnot
    have hz : Real.sqrt (Real.tanh K2) = 0 :=
      le_antisymm (le_of_not_gt hnot) hr0
    have ht0 : Real.tanh K2 = 0 := by rw [← hr2, hz]; norm_num
    exact (ne_of_gt ht) ht0
  have h3 := cosh_sinh_basic_properties_3 h
  have hs : Real.sinh K2 ≠ 0 := h3.2.ne'
  have hc : 0 < Real.cosh K2 := h3.2.trans h3.1
  have hsq : (Real.sqrt (2 * Real.sinh (2 * K2)) / (2 * Real.sqrt (Real.tanh K2))) ^ 2
      = Real.cosh K2 ^ 2 :=
    calc (Real.sqrt (2 * Real.sinh (2 * K2)) / (2 * Real.sqrt (Real.tanh K2))) ^ 2
        = Real.sqrt (2 * Real.sinh (2 * K2)) ^ 2 / (4 * Real.sqrt (Real.tanh K2) ^ 2) := by
          ring                                      -- 分数の二乗
      _ = 2 * Real.sinh (2 * K2) / (4 * Real.sqrt (Real.tanh K2) ^ 2) := by
          rw [hq2]                                  -- `q^2 = 2s_2`
      _ = 2 * Real.sinh (2 * K2) / (4 * Real.tanh K2) := by
          rw [hr2]                                  -- `r^2 = t`
      _ = 2 * (2 * Real.sinh (2 * K2 / 2) * Real.cosh (2 * K2 / 2)) / (4 * Real.tanh K2) := by
          rw [← sinh_eq_two_sinh_half_mul_cosh_half] -- `sinh_double_angle_formula` を `x = 2K_2` へ当てた
      _ = 2 * (2 * Real.sinh K2 * Real.cosh K2) / (4 * Real.tanh K2) := by
          rw [show 2 * K2 / 2 = K2 by ring]         -- `2K_2/2 = K_2`
      _ = Real.sinh K2 * Real.cosh K2 / Real.tanh K2 := by
          ring                                      -- `2·2 = 4` で約分
      _ = Real.sinh K2 * Real.cosh K2 * (Real.cosh K2 / Real.sinh K2) := by
          rw [Real.tanh_eq_sinh_div_cosh, div_div_eq_mul_div, mul_div_assoc]
                                                    -- `def_positive_coupling_tanh` の `t = sinh K_2/cosh K_2`
      _ = Real.cosh K2 ^ 2 := by
          rw [show Real.sinh K2 * Real.cosh K2 * (Real.cosh K2 / Real.sinh K2)
              = Real.cosh K2 ^ 2 * (Real.sinh K2 / Real.sinh K2) by ring, div_self hs, mul_one]
                                                    -- `sinh K_2 ≠ 0` で約分
  have h2r : 0 < 2 * Real.sqrt (Real.tanh K2) :=
    real_product_of_positives_is_positive _ _ real_zero_less_than_two hr
  exact (positive_real_square_injective (div_real_pos hq h2r) hc).1 hsq
                                                    -- `positive_real_square_injective`

/-- 人手の中間目標「示すべき 2 つの等式」の 1 つ目 `q cosh K_2^* = e^{K_2}`。人手の 5 行の鎖と 1 対 1 である。 -/
theorem sqrt_two_s2_mul_cosh_Kstar {K2 : ℝ} (h : 0 < K2) :
    Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) = Real.exp K2 := by
  have h3 := cosh_sinh_basic_properties_3 h
  have hc : Real.cosh K2 ≠ 0 := (h3.2.trans h3.1).ne'
  calc Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2)
      = Real.sqrt (2 * Real.sinh (2 * K2)) * ((1 + Real.tanh K2) / (2 * Real.sqrt (Real.tanh K2))) := by
        rw [cosh_Kstar_eq h]                        -- `cosh K_2^* = (1+t)/(2r)`
    _ = Real.sqrt (2 * Real.sinh (2 * K2)) / (2 * Real.sqrt (Real.tanh K2)) * (1 + Real.tanh K2) := by
        ring                                        -- 積の並べ替え
    _ = Real.cosh K2 * (1 + Real.tanh K2) := by
        rw [sqrt_two_s2_div_two_sqrt_tanh h]        -- `q/(2r) = cosh K_2`
    _ = Real.cosh K2 * (Real.exp K2 / Real.cosh K2) := by
        rw [one_add_tanh_eq h]                      -- `1+t = exp(K_2)/cosh K_2`
    _ = Real.exp K2 := by
        rw [show Real.cosh K2 * (Real.exp K2 / Real.cosh K2)
            = Real.exp K2 * (Real.cosh K2 / Real.cosh K2) by ring, div_self hc, mul_one]
                                                    -- `cosh K_2 ≠ 0` で約分

/-- 人手の中間目標「示すべき 2 つの等式」の 2 つ目 `q sinh K_2^* = e^{-K_2}`。人手の 5 行の鎖と 1 対 1 である。 -/
theorem sqrt_two_s2_mul_sinh_Kstar {K2 : ℝ} (h : 0 < K2) :
    Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) = Real.exp (-K2) := by
  have h3 := cosh_sinh_basic_properties_3 h
  have hc : Real.cosh K2 ≠ 0 := (h3.2.trans h3.1).ne'
  calc Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2)
      = Real.sqrt (2 * Real.sinh (2 * K2)) * ((1 - Real.tanh K2) / (2 * Real.sqrt (Real.tanh K2))) := by
        rw [sinh_Kstar_eq h]                        -- `sinh K_2^* = (1-t)/(2r)`
    _ = Real.sqrt (2 * Real.sinh (2 * K2)) / (2 * Real.sqrt (Real.tanh K2)) * (1 - Real.tanh K2) := by
        ring                                        -- 積の並べ替え
    _ = Real.cosh K2 * (1 - Real.tanh K2) := by
        rw [sqrt_two_s2_div_two_sqrt_tanh h]        -- `q/(2r) = cosh K_2`
    _ = Real.cosh K2 * (Real.exp (-K2) / Real.cosh K2) := by
        rw [one_sub_tanh_eq h]                      -- `1-t = exp(-K_2)/cosh K_2`
    _ = Real.exp (-K2) := by
        rw [show Real.cosh K2 * (Real.exp (-K2) / Real.cosh K2)
            = Real.exp (-K2) * (Real.cosh K2 / Real.cosh K2) by ring, div_self hc, mul_one]
                                                    -- `cosh K_2 ≠ 0` で約分

/-! ## 2×2 の転送行列 -/

/-- 原文の `A_{ij} = (exp(K_2 ς_i ς_j))_ℂ`（`ς_1 = +1, ς_2 = -1`）。 -/
noncomputable def twoByTwo (K2 : ℝ) (_hK2 : 0 < K2) : Matrix (Fin 2) (Fin 2) ℂ :=
  Matrix.of fun i j => ((Real.exp (K2 * (sgn i * sgn j)) : ℝ) : ℂ)

/-- 人手 `def_two_by_two_transfer_matrix` の略記を開いた成分の式。 -/
theorem twoByTwo_apply_eq_real_inclusion (K2 : ℝ) (hK2 : 0 < K2) (i j : Fin 2) :
    twoByTwo K2 hK2 i j = ((Real.exp (K2 * (sgn i * sgn j)) : ℝ) : ℂ) := rfl

/-- 人手の中間目標「結論」の 1 行目: `A = !![(exp K_2)_ℂ, (exp(-K_2))_ℂ; (exp(-K_2))_ℂ, (exp K_2)_ℂ]`
（`A` の定義と主張の記法の約束）。成分の読み方は `twoByTwo_apply_eq_real_inclusion`、`ς_1ς_1 = ς_2ς_2 = 1`・
`ς_1ς_2 = ς_2ς_1 = -1` は実数の積。 -/
theorem twoByTwo_eq_real_inclusion (K2 : ℝ) (hK2 : 0 < K2) :
    twoByTwo K2 hK2
      = !![((Real.exp K2 : ℝ) : ℂ), ((Real.exp (-K2) : ℝ) : ℂ);
           ((Real.exp (-K2) : ℝ) : ℂ), ((Real.exp K2 : ℝ) : ℂ)] := by
  ext i j
  rw [twoByTwo_apply_eq_real_inclusion]
  have h11 : K2 * (1 * 1) = K2 := by ring             -- `ς_1ς_1 = 1`
  have h12 : K2 * (1 * (-1)) = -K2 := by ring         -- `ς_1ς_2 = -1`
  have h21 : K2 * ((-1) * 1) = -K2 := by ring         -- `ς_2ς_1 = -1`
  have h22 : K2 * ((-1) * (-1)) = K2 := by ring       -- `ς_2ς_2 = 1`
  fin_cases i <;> fin_cases j
  · exact congrArg (fun x : ℝ => ((Real.exp x : ℝ) : ℂ)) h11
  · exact congrArg (fun x : ℝ => ((Real.exp x : ℝ) : ℂ)) h12
  · exact congrArg (fun x : ℝ => ((Real.exp x : ℝ) : ℂ)) h21
  · exact congrArg (fun x : ℝ => ((Real.exp x : ℝ) : ℂ)) h22

/-- 人手の「`τ = K_2^*` として」の 4 行の鎖:
`(2s_2)^{1/2} exp(K_2^*σ^x) = q_ℂ exp(B_{K_2^*}) = q_ℂ !![(cosh K_2^*)_ℂ, …] = !![q_ℂ(cosh K_2^*)_ℂ, …]
= !![(q cosh K_2^*)_ℂ, …]`（`q := (2s_2)^{1/2}`）。1 行目（主張の記法の約束）は Lean では書き方そのもので段は無い。 -/
theorem sqrt_two_s2_smul_exp_Kstar_pauliX (K2 : ℝ) :
    ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) • exp (((Kstar K2 : ℝ) : ℂ) • pauliX)
      = !![((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) : ℝ) : ℂ);
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) : ℝ) : ℂ)] :=
  calc ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) • exp (((Kstar K2 : ℝ) : ℂ) • pauliX)
      = ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) •
          !![((Real.cosh (Kstar K2) : ℝ) : ℂ), ((Real.sinh (Kstar K2) : ℝ) : ℂ);
             ((Real.sinh (Kstar K2) : ℝ) : ℂ), ((Real.cosh (Kstar K2) : ℝ) : ℂ)] := by
        rw [exp_real_smul_pauliX]                     -- 直前の式に `τ = K_2^*` を代入
    _ = !![((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) * ((Real.cosh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) * ((Real.sinh (Kstar K2) : ℝ) : ℂ);
           ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) * ((Real.sinh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) * ((Real.cosh (Kstar K2) : ℝ) : ℂ)] := by
        ext i j                                       -- `def_matrix_scalar_multiple`
        fin_cases i <;> fin_cases j <;> rfl
    _ = !![((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) : ℝ) : ℂ);
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) : ℝ) : ℂ)] := by
        rw [real_inclusion_mul, real_inclusion_mul]   -- `real_inclusion_preserves_product`

/-- **原文 `two_by_two_transfer_identity`。** 人手の中間目標「結論」の 3 行の鎖と 1 対 1 である。 -/
theorem two_by_two_transfer_identity {K2 : ℝ} (h : 0 < K2) :
    twoByTwo K2 h
      = ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) • exp (((Kstar K2 : ℝ) : ℂ) • pauliX) :=
  calc twoByTwo K2 h
      = !![((Real.exp K2 : ℝ) : ℂ), ((Real.exp (-K2) : ℝ) : ℂ);
           ((Real.exp (-K2) : ℝ) : ℂ), ((Real.exp K2 : ℝ) : ℂ)] :=
        twoByTwo_eq_real_inclusion K2 h               -- `A` の定義と主張の記法の約束
    _ = !![((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) : ℝ) : ℂ);
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.sinh (Kstar K2) : ℝ) : ℂ),
           ((Real.sqrt (2 * Real.sinh (2 * K2)) * Real.cosh (Kstar K2) : ℝ) : ℂ)] := by
        rw [sqrt_two_s2_mul_cosh_Kstar h, sqrt_two_s2_mul_sinh_Kstar h]
                                                      -- 示すべき 2 つの等式を四つの成分へ同時に代入
    _ = ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) • exp (((Kstar K2 : ℝ) : ℂ) • pauliX) :=
        (sqrt_two_s2_smul_exp_Kstar_pauliX K2).symm   -- 上で求めた `(2s_2)^{1/2}exp(K_2^*σ^x)` の成分

end Ising2D
