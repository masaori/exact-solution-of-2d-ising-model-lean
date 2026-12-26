/-
# 半整数運動量の指数和（**具体版**）

対応する人手証明のラベル: `antiperiodic_exp_sum`
（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の
`evensector_002_claim_antiperiodic_exp_sum`）

**必要十分版**は `Ising2D/NecSuf/AntiperiodicFourier.lean`（名前空間 `Ising2D.NecSuf`、
同じラベル `antiperiodic_exp_sum`）の
`Ising2D.NecSuf.sum_zpow_antiperiodic_delta_difference`。
必要十分版からの導出は `Ising2D/EigenvalueProblem/ReductionToATheta/ClaimAntiperiodicExpSumFromNecSuf.lean`。

## 原文の主張（`M ∈ ℤ_{≥2}`、`μ ∈ ℤ`）

原文の有限和では、標準包含による像が `M` となる一意な自然数 `M_ℕ` を項数と法に用いる。
以下の Lean の `M : ℕ` は、この `M_ℕ` を表す。

  `θ~_μ := 2π(μ - 1/2)/M ∈ ℝ`
  `∑_{μ=1}^{M} e^{i k θ~_μ} = M(-1)^l  (k = lM),  0  (k ≢ 0 mod M)`

## 形式化の方針

* 実数の `θ~_μ` は `Ising2D.thetaTilde` として定義し、位相 `exp(-(i j_ℂ (θ~_μ)_ℂ))` を
  `Ising2D.checkPhase M j μ` と名づける。
* 和の添字は `Fin M`（`0,…,M-1`）で、原文の `μ` の整数像 `μ_ℤ` は名前を付けた写像の像 `finIndexToZZ M μ`（`ι_{ℕ→ℤ}(μ.val) + 1_ℤ`、
  `def_index_set_from_one_to_n`）と書く。
* 原文は `M ≥ 2` を仮定しているが、本ファイルの主張に必要なのは `M ≠ 0` だけである。
* 主張の二つの場合は、本文と同じ `Complex.exp` の形 `antiperiodic_complex_exp_sum_dvd`・`antiperiodic_complex_exp_sum_not_dvd` で、
  どちらも `antiperiodic_complex_exp_sum_eq_checkPhase` で `checkPhase` の和に直し、`checkPhase` の形の
  `antiperiodic_exp_sum_dvd`・`antiperiodic_exp_sum_not_dvd`（人手の奇偶分割 `antiperiodic_exp_sum_delta_difference` からの鎖）で示す。
  「とくに」の二つ `antiperiodic_complex_exp_sum_nonzero_of_abs_lt`・`antiperiodic_complex_exp_sum_zero` は、人手どおり
  同じ主張の非整除の場合と、`l = 0` とした整除の場合から導く。
* `antiperiodic_exp_sum_not_dvd`（`M ∤ k`）の `calc` と `antiperiodic_exp_sum_dvd` の `l` が偶数・奇数の 2 本の `calc` は、
  人手の鎖（7 行・10 行・8 行）と 1 段ずつ対応する（段のコメントに人手の行を書いた）。ただし偶数の 10 行目・奇数の 8 行目の
  根拠 `(-1_ℂ)^l = ±1_ℂ` は、`minus_one_times_minus_one_is_one_in_cc` から平方・全整数の周期式を示し、整数の正負両方向の帰納法で導く。偶数の 5 行目の `real_inclusion_preserves_product` は具体版 `real_inclusion_mul`、
  8 行目の `2_ℂ - 1_ℂ = 1_ℂ` は `two_real_inclusion_sub_one` である。人手の `n_ℂ := (n_ℝ)_ℂ` は、Lean では
  `(n : ℂ)`（`Nat.cast`）と `((n : ℝ) : ℂ)` が別の項なので、4 行目・5 行目で `Complex.ofReal_natCast` により読み替える。
  人手のこのブロックで実数の包含の性質の主張（`real_inclusion_preserves_*`）を引くのはこの 5 行目だけである。
  人手が `complex_numbers_form_a_field` の積の単位元・交換律を引く段（偶数の 2・3・6・9 行目、奇数の 3・7 行目、「とくに」の零の場合の最後の段）は、
  その具体版から取り出した `complex_numbers_form_a_field_mul_one`・`_one_mul`・`_mul_comm`
  （`MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimComplexNumbersFormAField.lean`）である。
  偶数の 7 行目（人手「分配律」で `2_ℂ(M)_ℂ − 1_ℂ(M)_ℂ = (2_ℂ − 1_ℂ)(M)_ℂ`）は差についての分配で、`complex_sub_eq_add_neg` で差を和に
  直し、`complex_numbers_form_a_field_add_mul` と `neg_mul_eq_neg_mul_complex` を当てる。
* 人手の準備の鎖（`(2n)_ℤ = 2_ℤ·n_ℤ`、`(2_ℤ·a)_ℝ = 2_ℝ·a_ℝ`、`(2(M_col)_ℕ)_ℝ = 2_ℝ(M_col)_ℝ`、`(2μ − 1)_ℤ = 2_ℤμ_ℤ − 1_ℤ`、
  `((2μ − 1)_ℤ)_ℝ = 2_ℝ(μ_ℤ)_ℝ − 1_ℝ`）は、使う証明の中の `have`（`htwoZ`・`htwoR`・`h2MR`・`hoddZ`・`hoddR`）として
  `ι_{ℕ→ℤ}`・`ι_{ℤ→ℝ}` の主張を引いて示す（主張の形の定理にすると、その型の ℕ・ℤ の数字と `Int.cast` が未定義の記号の台帳に行を足すため）。
  使う所は、奇偶の分割（`hodd`・`heven`）、`antiperiodic_complex_exp_sum_eq_checkPhase`
  （奇数番目の項と分母）、整除の段の `(2M)_ℝ` である。`checkPhase_eq_exp` はほかの章の主張も使うので、`push_cast` のまま残す。
  `antiperiodic_complex_exp_sum_eq_checkPhase` で `((-k)(2μ − 1))_ℝ` を `inclusion_zz_to_rr_preserves_product` で積に割る段は Lean だけの段
  （人手は `k_ℝ` と `(r_ℤ)_ℝ` を初めから別に書く）で、その後の `field_simp` は人手の `k_ℝθ~_μ` の 6 行の鎖を 1 手でまとめており、未対応である。
  人手の ℕ の差 `2μ − 1` が定まることの段（`2μ = 1 + (d + μ)` の 5 行と `(2μ − 1) + 1 = 2μ` の 2 行）は、Lean が `2μ + 1` と書いて差を使わないので持たない。
  人手の証明の `N_ℝ ≥ ((1_ℕ)_ℤ)_ℝ = 1_ℝ > 0_ℝ` の段は、`antiperiodic_exp_sum_delta_difference` の `M_ℂ ≠ 0`（`hMR`。`N → M`）で `inclusion_nn_to_zz_preserves_order`・
  `inclusion_nn_to_zz_image_is_nonnegative`・`inclusion_zz_to_rr_is_monotone_on_nonnegatives` を引いて示す。ほかの補題の `M_ℂ ≠ 0` は `Nat.cast_ne_zero` のままである。
  人手の前置きの `(M_col)_ℝ ≥ 2_ℝ` の段は、Lean が `M ≠ 0` だけを使うので持たない。
  残りの `push_cast`（`k` の像、`2_ℝ` による約分の前の整理）は、
  `checkPhase` で書くための Lean 側の橋の計算である。
  ただし整除の補題（`antiperiodic_exp_sum_dvd` の 2 本の `hdelta2`、`antiperiodic_exp_sum_not_dvd` の `hk2`）の
  `push_cast`・`ring` は、人手の整除の行（`2M ∣ lM ⟺ 2 ∣ l`・`M ≠ 0` による約分・`2M ∣ k` なら `M ∣ k` の対偶）と未対応である。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExpSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionIntegerStrictOrder
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimIntegerAbsoluteValueIsNonnegative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimIntegerAbsoluteValueZeroImpliesZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimIntegerZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimIntegerAbsoluteValueOfProductWithNonnegative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimIntegerLessThanOneOfProductLessThanNonnegativeFactor
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimInclusionOfNaturalNumbersIntoIntegersImageIsNonnegative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimInclusionOfNaturalNumbersIntoIntegersPreservesProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimInclusionOfNaturalNumbersIntoIntegersPreservesOrder
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Mathlib.Analysis.SpecialFunctions.Complex.Circle
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMinusOneTimesMinusOneIsOneInCC
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimExpOfITwoPiIntegerIsOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesNegatedRealIsNegationOfITimes
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimEulerFormulaCosSin
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfSumIsSumOfNegations
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealDoubleNegation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesNegationIsNegationOfProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfComplexNumberIsProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

variable {M : ℕ}

/-! ## 半整数運動量 `θ~_μ` と位相因子 `check` -/

/-- **原文の `θ~_μ := 2π(μ_ℝ - 1/2)/(M_col)_ℝ ∈ ℝ`**。

原文の `(M_col)_ℝ` は `M_col ∈ ℤ` の `ι_{ℤ→ℝ}` による像で、`M_col = ι_{ℕ→ℤ}(M_ℕ)` である。
Lean の `M : ℕ` は `M_ℕ` を表すので、分母は名前を付けた写像の像 `ι_{ℤ→ℝ}(ι_{ℕ→ℤ}(M))`
（`inclusionNNtoZZ`、`inclusion_nn_to_zz`）と書く（`ℕ → ℝ` の直接の像 `(M : ℝ)` は原文に無い写像である）。 -/
noncomputable def thetaTilde (M : ℕ) (μ : ℤ) : ℝ :=
  2 * Real.pi * ((μ : ℝ) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ)

/-- **原文の位相因子 `e^{-i k θ~_μ}`**（`def_half_integer_checkZ`・`def_half_integer_checkY` の係数）。 -/
noncomputable def checkPhase (M : ℕ) (k μ : ℤ) : ℂ :=
  Complex.exp (-(Complex.I * (k : ℂ) * (thetaTilde M μ : ℂ)))

/-- `checkPhase` は原文の `e^{-i k θ~_μ}` そのものである（定義の式）。 -/
theorem checkPhase_eq_exp (_hM : M ≠ 0) (k μ : ℤ) :
    checkPhase M k μ = Complex.exp (-(Complex.I * (k : ℂ) * (thetaTilde M μ : ℂ))) := rfl

/-- 整数の像の符号 `(-k)_ℂ = -(k)_ℂ`（対の成分ごとに、実数の像の符号）。 -/
theorem int_inclusion_neg_by_components (k : ℤ) : ((-k : ℤ) : ℂ) = -(k : ℂ) :=
  Complex.ext (Int.cast_neg k) (show (0 : ℝ) = -0 by ring)

/-- 整数の像の和 `(k + l)_ℂ = (k)_ℂ + (l)_ℂ`（対の成分ごとに、`inclusion_zz_to_rr_preserves_sum`）。 -/
private theorem int_inclusion_add_by_components (k l : ℤ) : ((k + l : ℤ) : ℂ) = (k : ℂ) + (l : ℂ) :=
  Complex.ext (inclusion_zz_to_rr_preserves_sum k l) (add_zero 0).symm

/-- `-1_ℂ` の整数冪の再帰 `(-1)^{n+1} = (-1)^n (-1)`。`n ≥ 0` では冪の定義、`n < 0` では冪が逆数の自然数冪で、
`(-1)(-1) = 1_ℂ` から出る。 -/
private theorem minus_one_int_pow_succ (n : ℤ) : (-1 : ℂ) ^ (n + 1) = (-1 : ℂ) ^ n * (-1) := by
  have hsq : (-1 : ℂ) * (-1) = 1 := by complex_by_components
  have hne : ∀ m : ℕ, (-1 : ℂ) ^ m * (-1 : ℂ) ^ m = 1 := by
    intro m
    induction m with
    | zero => rw [pow_zero]; complex_by_components
    | succ m ih =>
        rw [pow_succ]
        exact complex_eq_by_equation_by_components ((-1 : ℂ) * (-1)) ih (by complex_by_components)
  have hinv : ∀ m : ℕ, ((-1 : ℂ) ^ m)⁻¹ = (-1 : ℂ) ^ m := by
    intro m
    have h0 : (-1 : ℂ) ^ m ≠ 0 := by
      intro h
      have h1 := hne m
      rw [h] at h1
      have hre := congrArg Complex.re h1
      simp only [Complex.mul_re, Complex.zero_re, Complex.zero_im, Complex.one_re] at hre
      norm_num at hre
    have h2 := complex_mul_inv_cancel _ h0
    exact complex_mul_right_cancel_by_components h0
      ((complex_numbers_form_a_field_mul_comm _ _).trans (h2.trans (hne m).symm))
  cases n with
  | ofNat m => exact pow_succ (-1 : ℂ) m
  | negSucc m =>
      have hl : (-1 : ℂ) ^ (Int.negSucc m + 1) = ((-1 : ℂ) ^ m)⁻¹ := by
        cases m with
        | zero =>
            rw [hinv]
            exact (pow_zero (-1 : ℂ)).trans (pow_zero (-1 : ℂ)).symm
        | succ m => rfl
      have hr : (-1 : ℂ) ^ Int.negSucc m = ((-1 : ℂ) ^ (m + 1))⁻¹ := rfl
      rw [hl, hr, hinv, hinv, pow_succ, complex_numbers_form_a_field_mul_assoc, hsq,
        complex_numbers_form_a_field_mul_one]

/-- `checkPhase M k l` を `def_half_integer_checkZ`・`def_half_integer_checkY` の係数の書き方
`exp(-i(k_ℝ θ~_l)_ℂ)`（`-i(·)_ℂ` は `(-i)(·)_ℂ` の読み）で読む。`checkPhase` の `-(i · k_ℂ · θ~_ℂ)` を、
積の像 `real_inclusion_mul`（`real_inclusion_preserves_product`）を右辺から左辺へ当てて直す。 -/
theorem checkPhase_eq_exp_neg_I_mul (hM : M ≠ 0) (k l : ℤ) :
    checkPhase M k l = Complex.exp ((-Complex.I) * (((k : ℝ) * thetaTilde M l : ℝ) : ℂ)) := by
  rw [checkPhase_eq_exp hM k _, ← real_inclusion_mul, Complex.ofReal_intCast, neg_I_mul_eq_neg_of_I_mul,
    complex_numbers_form_a_field_mul_assoc]

@[simp]
theorem checkPhase_zero_left (M : ℕ) (μ : ℤ) : checkPhase M 0 μ = 1 := by
  have h : -(Complex.I * ((0 : ℤ) : ℂ) * (thetaTilde M μ : ℂ)) = 0 := by
    rw [Int.cast_zero]
    complex_by_components
  rw [checkPhase, h, complex_scalar_exp_zero]

/-- 位相因子は掛けると周波数が足される: `e^{-i(k+l)θ~_μ} = e^{-ikθ~_μ}e^{-ilθ~_μ}`
（`theorem_exp_product` の `n = 1`、`K = ℂ` の具体版 `complex_exp_add_of_exp_product`）。 -/
theorem checkPhase_add_left (M : ℕ) (k l μ : ℤ) :
    checkPhase M (k + l) μ = checkPhase M k μ * checkPhase M l μ := by
  rw [checkPhase, checkPhase, checkPhase, ← complex_exp_add_of_exp_product]
  congr 1
  rw [int_inclusion_add_by_components]
  complex_by_components

/-- **原文 `half_integer_phase_antiperiodicity`（反周期性）**: `e^{-iM θ~_μ} = -1`。

人手の `M_col ∈ ℤ` は名前を付けた写像の像 `ι_{ℕ→ℤ}(M)`（`inclusionNNtoZZ`、`inclusion_nn_to_zz`）。
本文の実数の角度・符号反転の鎖の後、複素指数の積の法則、整数周期式、`exp(iπ) = -1` を順に使う。 -/
theorem checkPhase_M (hM : M ≠ 0) (μ : ℤ) : checkPhase M (inclusionNNtoZZ M) μ = -1 := by
  have hMR : (M : ℝ) ≠ 0 := Nat.cast_ne_zero.mpr hM
  have hangle : (M : ℝ) * thetaTilde M μ = 2 * Real.pi * (μ : ℝ) - Real.pi := by
    calc
      (M : ℝ) * thetaTilde M μ
          = (M : ℝ) * (2 * Real.pi * ((μ : ℝ) - 1 / 2) / (M : ℝ)) := by
              rw [thetaTilde, inclusionNNtoZZ_eq_natCast, Int.cast_natCast]
      _ = 2 * Real.pi * ((μ : ℝ) - 1 / 2) := by
            rw [← mul_div_assoc]; exact mul_div_cancel_left₀ _ hMR
      _ = 2 * Real.pi * (μ : ℝ) - 2 * Real.pi * (1 / 2) := by rw [mul_sub]
      _ = 2 * Real.pi * (μ : ℝ) - (Real.pi * 2) * (1 / 2) := by
            rw [mul_comm (2 : ℝ) Real.pi]
      _ = 2 * Real.pi * (μ : ℝ) - Real.pi * (2 * (1 / 2)) := by
            rw [mul_assoc Real.pi (2 : ℝ) (1 / 2 : ℝ)]
      _ = 2 * Real.pi * (μ : ℝ) - Real.pi := by norm_num
  have hneg : -((M : ℝ) * thetaTilde M μ) =
      2 * Real.pi * (((0 : ℤ) - μ : ℤ) : ℝ) + Real.pi :=
    calc
      -((M : ℝ) * thetaTilde M μ) = -(2 * Real.pi * (μ : ℝ) - Real.pi) := by rw [hangle]
      _ = -(2 * Real.pi * (μ : ℝ) + -Real.pi) := by rw [sub_eq_add_neg]
      _ = -(2 * Real.pi * (μ : ℝ)) + -(-Real.pi) :=
        real_negation_of_sum_is_sum_of_negations _ _
      _ = -(2 * Real.pi * (μ : ℝ)) + Real.pi := by rw [real_double_negation]
      _ = 2 * Real.pi * (-(μ : ℝ)) + Real.pi := by
        rw [real_times_negation_is_negation_of_product]
      _ = 2 * Real.pi * (0 + -(μ : ℝ)) + Real.pi := by rw [zero_add]
      _ = 2 * Real.pi * (0 - (μ : ℝ)) + Real.pi := by rw [sub_eq_add_neg]
      _ = 2 * Real.pi * (((0 : ℤ) : ℝ) - (μ : ℝ)) + Real.pi := by rw [Int.cast_zero]
      _ = 2 * Real.pi * (((0 : ℤ) - μ : ℤ) : ℝ) + Real.pi := by
        rw [inclusion_zz_to_rr_preserves_difference]
  calc
    checkPhase M (inclusionNNtoZZ M) μ
        = Complex.exp ((-Complex.I) * (((M : ℝ) * thetaTilde M μ : ℝ) : ℂ)) := by
          rw [inclusionNNtoZZ_eq_natCast, checkPhase_eq_exp_neg_I_mul hM, Int.cast_natCast]
          -- `def_half_integer_checkZ` の係数の読み
    _ = Complex.exp (-(Complex.I * (((M : ℝ) * thetaTilde M μ : ℝ) : ℂ))) := by
          rw [neg_I_mul_eq_neg_of_I_mul]
    _ = Complex.exp (Complex.I * ((-((M : ℝ) * thetaTilde M μ) : ℝ) : ℂ)) := by
          rw [I_mul_real_neg_eq_neg_I_mul]
    _ = Complex.exp (Complex.I * ((2 * Real.pi * (((0 : ℤ) - μ : ℤ) : ℝ) + Real.pi : ℝ) : ℂ)) := by
          rw [hneg]
    _ = Complex.exp (Complex.I * (((2 * Real.pi * (((0 : ℤ) - μ : ℤ) : ℝ) : ℝ) : ℂ) +
          (Real.pi : ℂ))) := by rw [← real_inclusion_add]
    _ = Complex.exp (Complex.I * ((2 * Real.pi * (((0 : ℤ) - μ : ℤ) : ℝ) : ℝ) : ℂ) +
          Complex.I * (Real.pi : ℂ)) := by rw [complex_numbers_form_a_field_mul_add]
    _ = Complex.exp (Complex.I * ((2 * Real.pi * (((0 : ℤ) - μ : ℤ) : ℝ) : ℝ) : ℂ)) *
          Complex.exp (Complex.I * (Real.pi : ℂ)) :=
            (complex_scalar_exp_product _ _).symm
    _ = (1 : ℂ) * Complex.exp (Complex.I * (Real.pi : ℂ)) := by
          rw [exp_of_i_two_pi_integer_is_one]
    _ = (1 : ℂ) * (-1 : ℂ) := by rw [exp_of_i_pi_is_minus_one]
    _ = -1 := complex_numbers_form_a_field_one_mul _

/-- 長さ `2M` の有限和を、偶数番目と奇数番目へ分ける。人手証明の有限和の奇偶分割に対応する。 -/
private theorem sum_range_even_odd (f : ℕ → ℂ) (M : ℕ) :
    ∑ r ∈ Finset.range (2 * M), f r =
      (∑ μ ∈ Finset.range M, f (2 * μ)) + ∑ μ ∈ Finset.range M, f (2 * μ + 1) := by
  induction M with
  | zero =>
      rw [Nat.mul_zero, Finset.sum_range_zero, Finset.sum_range_zero, Finset.sum_range_zero,
        complex_zero_plus_is_original]
  | succ M ih =>
      rw [show 2 * (M + 1) = 2 * M + 2 by omega]
      simp only [Finset.sum_range_succ]
      rw [ih]
      complex_by_components

/-- `checkPhase M (-k) m` は人手の `S_{M,k}` の項 `exp(i(k_ℝ θ~_m)_ℂ)` である
（`k_ℝ θ~_m` の像を `real_inclusion_preserves_product` で積に直し、符号を外す読み替え）。 -/
private theorem checkPhase_neg_eq_exp_I_mul_real (k m : ℤ) :
    checkPhase M (-k) m = Complex.exp (Complex.I * (((k : ℝ) * thetaTilde M m : ℝ) : ℂ)) := by
  rw [checkPhase, ← real_inclusion_mul, Complex.ofReal_intCast, int_inclusion_neg_by_components]
  congr 1
  complex_by_components

/-- 人手証明の奇偶分割そのもの:

`2M` 項の整数運動量指数和 `T_{2M,k}` から偶数番目の `M` 項 `T_{M,k}` を引くと、半整数運動量指数和 `S_{M,k}` になる。 -/
theorem antiperiodic_exp_sum_delta_difference (hM : M ≠ 0) (k : ℤ) :
    ∑ μ : Fin M, checkPhase M (-k) (finIndexToZZ M μ) =
      ((2 * M : ℕ) : ℂ) * deltaMod (2 * M) k 0 - (M : ℂ) * deltaMod M k 0 := by
  have h2M : 2 * M ≠ 0 := by omega
  -- 人手証明の「正の自然数 `N` について `((1_ℕ)_ℤ)_ℝ ≤ N_ℝ`、`((1_ℕ)_ℤ)_ℝ = 1_ℝ` なので `N_ℝ ≥ 1_ℝ > 0_ℝ`、`N_ℝ ≠ 0_ℝ`」（`N → M`）。
  have hMR : ((inclusionNNtoZZ M : ℤ) : ℝ) ≠ 0 := by
    have h1M : 1 ≤ M := Nat.one_le_iff_ne_zero.mpr hM                    -- `M ≠ 0` から `1_ℕ ≤ M`（Lean は `M ≠ 0` で受け取るので、Lean だけの段）
    have hge : ((inclusionNNtoZZ 1 : ℤ) : ℝ) ≤ ((inclusionNNtoZZ M : ℤ) : ℝ) :=
      inclusion_zz_to_rr_is_monotone_on_nonnegatives _ _
        (inclusion_nn_to_zz_image_is_nonnegative 1) (inclusion_nn_to_zz_image_is_nonnegative M)
        (inclusion_nn_to_zz_preserves_order 1 M h1M)
        -- `inclusion_nn_to_zz_preserves_order`（`x → 1_ℕ, y → N`）・`inclusion_nn_to_zz_image_is_nonnegative`（`n → 1_ℕ`、`n → N`）・
        -- `inclusion_zz_to_rr_is_monotone_on_nonnegatives`（`a → (1_ℕ)_ℤ, b → N_ℤ`）
    have hone : ((inclusionNNtoZZ 1 : ℤ) : ℝ) = 1 :=
      calc ((inclusionNNtoZZ 1 : ℤ) : ℝ)
          = ((inclusionNNtoZZ (0 + 1) : ℤ) : ℝ) := by rw [Nat.zero_add 1]   -- ℕ の加法の単位元 `0 + x = x`（`x → 1_ℕ`）を右辺から左辺へ
        _ = ((inclusionNNtoZZ 0 + 1 : ℤ) : ℝ) := rfl                        -- `inclusion_nn_to_zz` の `ι(m + 1_ℕ) := ι(m) + 1_ℤ`（`m → 0_ℕ`）
        _ = (((0 : ℤ) + 1 : ℤ) : ℝ) := rfl                                  -- `inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`
        _ = ((1 : ℤ) : ℝ) := by rw [zero_add (1 : ℤ)]                       -- ℤ の和の単位元 `0 + x = x`（`x → 1_ℤ`）
        _ = 1 := inclusion_zz_to_rr_of_one_intCast                          -- `inclusion_zz_to_rr_of_one`
    have hge1 : (1 : ℝ) ≤ ((inclusionNNtoZZ M : ℤ) : ℝ) := by rw [← hone]; exact hge
    exact ne_of_gt (lt_of_lt_of_le real_zero_less_than_one hge1)                       -- `N_ℝ ≥ 1_ℝ > 0_ℝ` なので `N_ℝ ≠ 0_ℝ`
  -- `(M_col)_ℕ` の像の読み替え（Lean の `(M : ℝ)` は `Nat.cast` なので、Lean だけの段）。
  have hM0 : (M : ℝ) ≠ 0 := by
    rw [← Int.cast_natCast (R := ℝ) M, ← inclusionNNtoZZ_eq_natCast M]
    exact hMR
  have h2M0 : ((2 * M : ℕ) : ℝ) ≠ 0 := Nat.cast_ne_zero.mpr (by omega)
  -- 人手証明の準備の鎖 `(2n)_ℤ = 2_ℤ·n_ℤ`（`n ∈ ℕ`）。
  have htwoZ : ∀ n : ℕ, inclusionNNtoZZ (2 * n) = 2 * inclusionNNtoZZ n := fun n =>
    calc inclusionNNtoZZ (2 * n)
        = inclusionNNtoZZ 2 * inclusionNNtoZZ n :=
          inclusion_nn_to_zz_preserves_product 2 n                          -- `inclusion_nn_to_zz_preserves_product`（`x → 2, y → n`）
      _ = inclusionNNtoZZ (1 + 1) * inclusionNNtoZZ n := rfl               -- ℕ の数字 `2 := 1 + 1`
      _ = (inclusionNNtoZZ 1 + 1) * inclusionNNtoZZ n := rfl               -- `inclusion_nn_to_zz` の `ι(m + 1_ℕ) := ι(m) + 1_ℤ`（`m → 1_ℕ`）
      _ = (inclusionNNtoZZ (0 + 1) + 1) * inclusionNNtoZZ n := by
          rw [Nat.zero_add 1]                                               -- ℕ の加法の単位元 `0 + x = x`（`x → 1_ℕ`）を右辺から左辺へ
      _ = ((inclusionNNtoZZ 0 + 1) + 1) * inclusionNNtoZZ n := rfl         -- `inclusion_nn_to_zz` の `ι(m + 1_ℕ) := ι(m) + 1_ℤ`（`m → 0_ℕ`）
      _ = ((0 + 1) + 1) * inclusionNNtoZZ n := rfl                         -- `inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`
      _ = (1 + 1) * inclusionNNtoZZ n := by rw [zero_add (1 : ℤ)]          -- ℤ の和の単位元 `0 + x = x`（`x → 1_ℤ`）
      _ = 2 * inclusionNNtoZZ n := by rw [(int_pow_zero_and_succ_and_two 2).2.2] -- `def_power_of_integer` の `2_ℤ := 1_ℤ + 1_ℤ` を右辺から左辺へ（最後の行の略記 `n_ℤ` は Lean では同じ項）
  -- 人手証明の準備の鎖 `(2_ℤ·a)_ℝ = 2_ℝ·a_ℝ`（`a ∈ ℤ`）。
  have htwoR : ∀ a : ℤ, (((2 : ℤ) * a : ℤ) : ℝ) = 2 * (a : ℝ) := fun a =>
    calc (((2 : ℤ) * a : ℤ) : ℝ)
        = ((2 : ℤ) : ℝ) * (a : ℝ) := inclusion_zz_to_rr_preserves_product 2 a  -- `inclusion_zz_to_rr_preserves_product`（`a → 2_ℤ, b → a`）
      _ = (((1 : ℤ) + 1 : ℤ) : ℝ) * (a : ℝ) := by rw [(int_pow_zero_and_succ_and_two 2).2.2] -- `def_power_of_integer` の `2_ℤ := 1_ℤ + 1_ℤ`
      _ = (((1 : ℤ) : ℝ) + ((1 : ℤ) : ℝ)) * (a : ℝ) := by
          rw [inclusion_zz_to_rr_preserves_sum 1 1]                         -- `inclusion_zz_to_rr_preserves_sum`（`a, b → 1_ℤ`）
      _ = ((1 : ℝ) + 1) * (a : ℝ) := by
          rw [inclusion_zz_to_rr_of_one_intCast]                            -- `inclusion_zz_to_rr_of_one` を 2 か所へ
      _ = 2 * (a : ℝ) := by rw [← real_two_eq_one_add_one]                 -- `def_real_two` の `2 := 1 + 1` を右辺から左辺へ
  -- 人手証明の準備の鎖 `(2(M_col)_ℕ)_ℝ = ((2(M_col)_ℕ)_ℤ)_ℝ = (2_ℤM_col)_ℝ = 2_ℝ(M_col)_ℝ`。Lean の `(n : ℝ)` は `Nat.cast` なので、
  -- 人手の略記 `n_ℝ := (n_ℤ)_ℝ` へは `Int.cast_natCast` と `inclusionNNtoZZ_eq_natCast` で移す（Lean だけの段）。
  have h2MR : ((2 * M : ℕ) : ℝ) = 2 * (M : ℝ) :=
    calc ((2 * M : ℕ) : ℝ)
        = ((inclusionNNtoZZ (2 * M) : ℤ) : ℝ) := by
          rw [inclusionNNtoZZ_eq_natCast, Int.cast_natCast]                 -- 略記 `n_ℝ := (n_ℤ)_ℝ`（`n → 2(M_col)_ℕ`）
      _ = (((2 : ℤ) * inclusionNNtoZZ M : ℤ) : ℝ) := by rw [htwoZ M]       -- `(2(M_col)_ℕ)_ℤ = 2_ℤ·M_col`
      _ = 2 * ((inclusionNNtoZZ M : ℤ) : ℝ) := htwoR (inclusionNNtoZZ M)    -- `(2M_col)_ℝ = 2_ℝ(M_col)_ℝ`
      _ = 2 * (M : ℝ) := by
          rw [inclusionNNtoZZ_eq_natCast, Int.cast_natCast]                 -- `(M_col)_ℕ` の定義と略記 `n_ℝ` を右辺から左辺へ
  -- 人手証明の準備の鎖 `((2μ - 1)_ℤ)_ℝ = 2_ℝ(μ_ℤ)_ℝ - 1_ℝ` の 4 行（`m → μ_ℤ`）。
  have hoddR : ∀ m : ℤ, (((2 : ℤ) * m - 1 : ℤ) : ℝ) = 2 * (m : ℝ) - 1 := fun m =>
    calc (((2 : ℤ) * m - 1 : ℤ) : ℝ)
        = (((2 : ℤ) * m : ℤ) : ℝ) - ((1 : ℤ) : ℝ) :=
          inclusion_zz_to_rr_preserves_difference _ _                       -- `inclusion_zz_to_rr_preserves_difference`（`a → 2_ℤm, b → 1_ℤ`）
      _ = 2 * (m : ℝ) - ((1 : ℤ) : ℝ) := by rw [htwoR m]                   -- 準備の鎖 `(2_ℤ·a)_ℝ = 2_ℝ·a_ℝ`（`a → m`）
      _ = 2 * (m : ℝ) - 1 := by rw [inclusion_zz_to_rr_of_one_intCast]      -- `inclusion_zz_to_rr_of_one`
  -- 人手証明の準備の鎖 `(2μ - 1)_ℤ = 2_ℤ·μ_ℤ - 1_ℤ`（`μ ∈ ℕ`, `1 ≤ μ`）の 7 行と、Lean だけの 1 段（下の 8 段目）。以下のコードの束縛変数 `μ` は Lean の和の添字 `μ' ∈ {0,…,M-1}` で、人手の `μ` は `μ' + 1_ℕ` で、
  -- その像 `μ_ℤ = ι_{ℕ→ℤ}(μ' + 1_ℕ)` は `inclusion_nn_to_zz` の定義の式で `ι_{ℕ→ℤ}(μ') + 1_ℤ`（`finIndexToZZ` の値）。人手の ℕ の差 `2μ - 1` は
  -- ℕ の差を使わずに `2μ' + 1` と書く（人手の `(2μ - 1) + 1 = 2μ` は、Lean では ℕ の和と積の再帰の式で `(2μ' + 1) + 1 = 2(μ' + 1)` が定義として成り立つこと）。
  -- コメントの中では Lean の添字を `μ'`、人手の添字を `μ` と書き分ける。
  have hoddZ : ∀ μ : ℕ, inclusionNNtoZZ (2 * μ + 1) = 2 * (inclusionNNtoZZ μ + 1) - 1 := fun μ =>
    calc inclusionNNtoZZ (2 * μ + 1)
        = inclusionNNtoZZ (2 * μ + 1) + 0 := (add_zero _).symm             -- ℤ の和の単位元
      _ = inclusionNNtoZZ (2 * μ + 1) + (1 + (-1)) := by
          rw [add_neg_cancel (1 : ℤ)]                                       -- ℤ の加法の逆元
      _ = (inclusionNNtoZZ (2 * μ + 1) + 1) + (-1) := (add_assoc _ _ _).symm  -- ℤ の加法の結合律
      _ = inclusionNNtoZZ (2 * μ + 1 + 1) + (-1) := rfl                    -- `inclusion_nn_to_zz` の `ι(m + 1_ℕ) := ι(m) + 1_ℤ` を右辺から左辺へ
      _ = inclusionNNtoZZ (2 * (μ + 1)) + (-1) := rfl                      -- `(2μ - 1) + 1 = 2μ`
      _ = 2 * inclusionNNtoZZ (μ + 1) + (-1) := by rw [htwoZ (μ + 1)]      -- 準備の鎖 `(2n)_ℤ = 2_ℤ·n_ℤ`（`n → μ`。人手の `μ` は Lean の `μ' + 1_ℕ`）
      _ = 2 * (inclusionNNtoZZ μ + 1) + (-1) := rfl                        -- Lean だけの段: 人手の `μ_ℤ` を `inclusion_nn_to_zz` の `ι(m + 1_ℕ) := ι(m) + 1_ℤ`（`m → μ'`）で `finIndexToZZ` の値の形に書く
      _ = 2 * (inclusionNNtoZZ μ + 1) - 1 := (int_sub_eq_add_neg _ _).symm -- `def_int_difference` を右辺から左辺へ
  -- 人手の `T_{N,k}` の項 `exp(i(2π r_ℝ k_ℝ / N_ℝ)_ℂ)`。人手の `r ∈ {1,…,N}` の像 `r_ℤ` は、Lean の添字 `r'` に対して `ι_{ℕ→ℤ}(r') + 1_ℤ` と書く。
  let term : ℕ → ℤ → ℂ := fun N t =>
    Complex.exp (Complex.I * ((((2 : ℝ) * Real.pi * (t : ℝ) * (k : ℝ) / (N : ℝ) : ℝ) : ℂ)))
  have hsplit := sum_range_even_odd (fun r : ℕ => term (2 * M) (inclusionNNtoZZ r + 1)) M
  have hodd : ∑ μ ∈ Finset.range M, term (2 * M) (inclusionNNtoZZ (2 * μ) + 1) =
      ∑ μ : Fin M, checkPhase M (-k) (finIndexToZZ M μ) := by
    -- 和の添字を、Lean の `Fin M` から ℕ の範囲 `{0,…,M-1}` へ移す（`finIndexToZZ` の定義 `i ↦ ι(i.val) + 1_ℤ`。Lean だけの段）
    rw [show (∑ μ : Fin M, checkPhase M (-k) (finIndexToZZ M μ))
        = ∑ μ ∈ Finset.range M, checkPhase M (-k) (inclusionNNtoZZ μ + 1) from
      Fin.sum_univ_eq_sum_range (fun μ : ℕ => checkPhase M (-k) (inclusionNNtoZZ μ + 1)) M]
    apply Finset.sum_congr rfl
    intro μ _
    -- 人手の `k_ℝθ~_μ` の鎖。分母を払った後の `ring` は ℝ の積の交換律・結合律である。
    have hreal : (2 : ℝ) * Real.pi * ((2 * (inclusionNNtoZZ μ + 1) - 1 : ℤ) : ℝ) * (k : ℝ) / ((2 * M : ℕ) : ℝ)
        = (k : ℝ) * thetaTilde M (inclusionNNtoZZ μ + 1) := by
      rw [thetaTilde, hoddR, h2MR, inclusionNNtoZZ_eq_natCast M, Int.cast_natCast, ← mul_div_assoc,
        div_eq_div_iff (by rw [← h2MR]; exact h2M0) hM0]
      ring
    -- 人手の奇偶の分割の行の `(2μ - 1)_ℤ = 2_ℤμ_ℤ - 1_ℤ`（準備の鎖）。`ι(2μ') + 1_ℤ = ι(2μ' + 1_ℕ)` は `inclusion_nn_to_zz` の定義の式。
    rw [show inclusionNNtoZZ (2 * μ) + 1 = inclusionNNtoZZ (2 * μ + 1) from rfl, hoddZ μ,
      checkPhase_neg_eq_exp_I_mul_real]
    exact congrArg (fun x : ℝ => Complex.exp (Complex.I * (x : ℂ))) hreal
  have heven : ∑ μ ∈ Finset.range M, term (2 * M) (inclusionNNtoZZ (2 * μ + 1) + 1) =
      ∑ μ : Fin M, term M (finIndexToZZ M μ) := by
    -- 和の添字を、Lean の `Fin M` から ℕ の範囲へ移す（`finIndexToZZ` の定義。Lean だけの段）
    rw [show (∑ μ : Fin M, term M (finIndexToZZ M μ))
        = ∑ μ ∈ Finset.range M, term M (inclusionNNtoZZ μ + 1) from
      Fin.sum_univ_eq_sum_range (fun μ : ℕ => term M (inclusionNNtoZZ μ + 1)) M]
    apply Finset.sum_congr rfl
    intro μ _
    -- 人手の「`2_ℝ ≠ 0_ℝ`, `(M_col)_ℝ ≠ 0_ℝ` による約分」。分母を払って示す。
    have hreal : (2 : ℝ) * Real.pi * ((2 * (inclusionNNtoZZ μ + 1) : ℤ) : ℝ) * (k : ℝ) / ((2 * M : ℕ) : ℝ)
        = (2 : ℝ) * Real.pi * ((inclusionNNtoZZ μ + 1 : ℤ) : ℝ) * (k : ℝ) / (M : ℝ) := by
      rw [htwoR, div_eq_div_iff h2M0 hM0, h2MR]
      ring
    -- 人手の奇偶の分割の行の `(2μ)_ℤ = 2_ℤμ_ℤ`（準備の鎖）。`ι(2μ' + 1) + 1_ℤ = ι(2(μ' + 1))` と `ι(μ' + 1) = ι(μ') + 1_ℤ` は
    -- `inclusion_nn_to_zz` の定義の式。
    rw [show inclusionNNtoZZ (2 * μ + 1) + 1 = inclusionNNtoZZ (2 * (μ + 1)) from rfl, htwoZ (μ + 1),
      show inclusionNNtoZZ (μ + 1) = inclusionNNtoZZ μ + 1 from rfl]
    exact congrArg (fun x : ℝ => Complex.exp (Complex.I * (x : ℂ))) hreal
  have hfull : ∑ r ∈ Finset.range (2 * M), term (2 * M) (inclusionNNtoZZ r + 1) =
      ((2 * M : ℕ) : ℂ) * deltaMod (2 * M) k 0 := by
    -- 和の添字を ℕ の範囲から Lean の `Fin (2M)` へ移し（`finIndexToZZ` の定義。Lean だけの段）、`exp_sum` を `2(M_col)_ℕ` に当てる
    rw [show (∑ r ∈ Finset.range (2 * M), term (2 * M) (inclusionNNtoZZ r + 1))
        = ∑ r : Fin (2 * M), term (2 * M) (finIndexToZZ (2 * M) r) from
      (Fin.sum_univ_eq_sum_range (fun r : ℕ => term (2 * M) (inclusionNNtoZZ r + 1)) (2 * M)).symm]
    exact expPhasePositive_sum h2M k
  -- `exp_sum` を `(M_col)_ℕ` に当てる
  have hMsum : ∑ μ : Fin M, term M (finIndexToZZ M μ) = (M : ℂ) * deltaMod M k 0 :=
    expPhasePositive_sum hM k
  calc
    ∑ μ : Fin M, checkPhase M (-k) (finIndexToZZ M μ)
        = ∑ μ ∈ Finset.range M, term (2 * M) (inclusionNNtoZZ (2 * μ) + 1) := hodd.symm
    _ = (∑ r ∈ Finset.range (2 * M), term (2 * M) (inclusionNNtoZZ r + 1)) -
          ∑ μ ∈ Finset.range M, term (2 * M) (inclusionNNtoZZ (2 * μ + 1) + 1) := by
              rw [hsplit]
              complex_by_components
    _ = ((2 * M : ℕ) : ℂ) * deltaMod (2 * M) k 0 -
          ∑ μ ∈ Finset.range M, term (2 * M) (inclusionNNtoZZ (2 * μ + 1) + 1) := by rw [hfull]
    _ = ((2 * M : ℕ) : ℂ) * deltaMod (2 * M) k 0 - ∑ μ : Fin M, term M (finIndexToZZ M μ) := by rw [heven]
    _ = ((2 * M : ℕ) : ℂ) * deltaMod (2 * M) k 0 - (M : ℂ) * deltaMod M k 0 := by rw [hMsum]

/-! ## `antiperiodic_exp_sum` 本体 -/

/-- 原文の `Complex.exp` の有限和と、計算に使う `checkPhase` の有限和は同じである。 -/
theorem antiperiodic_complex_exp_sum_eq_checkPhase (_hM : M ≠ 0) (k : ℤ) :
    ∑ μ : Fin M, Complex.exp (Complex.I * (k : ℂ) *
        (thetaTilde M (finIndexToZZ M μ) : ℂ))
      = ∑ μ : Fin M, checkPhase M (-k) (finIndexToZZ M μ) := by
  apply Finset.sum_congr rfl
  intro μ _
  rw [checkPhase, int_inclusion_neg_by_components]
  congr 1
  complex_by_components

/-- 人手 `antiperiodic_exp_sum` の `l` が偶数の鎖の 8 行目の根拠
`2_ℂ - 1_ℂ = (2_ℝ - 1_ℝ, 0_ℝ) = (1_ℝ, 0_ℝ) = 1_ℂ`（`inclusion_rr_to_cc`・`definition_of_cc`・
`def_complex_difference`）。 -/
theorem two_real_inclusion_sub_one : ((2 : ℝ) : ℂ) - 1 = 1 :=
  calc ((2 : ℝ) : ℂ) - 1
      = (⟨2 - 1, 0 - 0⟩ : ℂ) := rfl
        -- `inclusion_rr_to_cc`（`2_ℂ = (2_ℝ, 0_ℝ)`）・`definition_of_cc`（`1_ℂ = (1_ℝ, 0_ℝ)`）・`def_complex_difference`
    _ = ⟨1, 0⟩ := Complex.ext (by norm_num) (sub_self (0 : ℝ))
        -- ℝ で `2 - 1 = 1`。人手は第 2 成分の `0_ℝ - 0_ℝ = 0_ℝ` を書かずに `0_ℝ` としている
    _ = 1 := rfl                                                        -- `inclusion_rr_to_cc`

/-- **`antiperiodic_exp_sum` の `k = lM` の場合**: `∑_{μ=1}^{M} e^{i l M θ~_μ} = M(-1)^l`。 -/
theorem antiperiodic_exp_sum_dvd (hM : M ≠ 0) (l : ℤ) :
    ∑ μ : Fin M, checkPhase M (-(l * (M : ℤ))) (finIndexToZZ M μ)
      = (M : ℂ) * (-1 : ℂ) ^ l := by
  have hdelta : deltaMod M (l * (M : ℤ)) 0 = 1 := by
    rw [deltaMod, sub_zero, if_pos ⟨l, by ring⟩]
  have hsum := antiperiodic_exp_sum_delta_difference hM (l * (M : ℤ))
  -- 人手証明の準備の鎖 `(2n)_ℤ = 2_ℤ·n_ℤ`（`n ∈ ℕ`）。
  have htwoZ : ∀ n : ℕ, inclusionNNtoZZ (2 * n) = 2 * inclusionNNtoZZ n := fun n =>
    calc inclusionNNtoZZ (2 * n)
        = inclusionNNtoZZ 2 * inclusionNNtoZZ n :=
          inclusion_nn_to_zz_preserves_product 2 n                          -- `inclusion_nn_to_zz_preserves_product`（`x → 2, y → n`）
      _ = inclusionNNtoZZ (1 + 1) * inclusionNNtoZZ n := rfl               -- ℕ の数字 `2 := 1 + 1`
      _ = (inclusionNNtoZZ 1 + 1) * inclusionNNtoZZ n := rfl               -- `inclusion_nn_to_zz` の `ι(m + 1_ℕ) := ι(m) + 1_ℤ`（`m → 1_ℕ`）
      _ = (inclusionNNtoZZ (0 + 1) + 1) * inclusionNNtoZZ n := by
          rw [Nat.zero_add 1]                                               -- ℕ の加法の単位元 `0 + x = x`（`x → 1_ℕ`）を右辺から左辺へ
      _ = ((inclusionNNtoZZ 0 + 1) + 1) * inclusionNNtoZZ n := rfl         -- `inclusion_nn_to_zz` の `ι(m + 1_ℕ) := ι(m) + 1_ℤ`（`m → 0_ℕ`）
      _ = ((0 + 1) + 1) * inclusionNNtoZZ n := rfl                         -- `inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`
      _ = (1 + 1) * inclusionNNtoZZ n := by rw [zero_add (1 : ℤ)]          -- ℤ の和の単位元 `0 + x = x`（`x → 1_ℤ`）
      _ = 2 * inclusionNNtoZZ n := by rw [(int_pow_zero_and_succ_and_two 2).2.2] -- `def_power_of_integer` の `2_ℤ := 1_ℤ + 1_ℤ` を右辺から左辺へ（最後の行の略記 `n_ℤ` は Lean では同じ項）
  -- 人手証明の準備の鎖 `(2_ℤ·a)_ℝ = 2_ℝ·a_ℝ`（`a ∈ ℤ`）。
  have htwoR : ∀ a : ℤ, (((2 : ℤ) * a : ℤ) : ℝ) = 2 * (a : ℝ) := fun a =>
    calc (((2 : ℤ) * a : ℤ) : ℝ)
        = ((2 : ℤ) : ℝ) * (a : ℝ) := inclusion_zz_to_rr_preserves_product 2 a  -- `inclusion_zz_to_rr_preserves_product`（`a → 2_ℤ, b → a`）
      _ = (((1 : ℤ) + 1 : ℤ) : ℝ) * (a : ℝ) := by rw [(int_pow_zero_and_succ_and_two 2).2.2] -- `def_power_of_integer` の `2_ℤ := 1_ℤ + 1_ℤ`
      _ = (((1 : ℤ) : ℝ) + ((1 : ℤ) : ℝ)) * (a : ℝ) := by
          rw [inclusion_zz_to_rr_preserves_sum 1 1]                         -- `inclusion_zz_to_rr_preserves_sum`（`a, b → 1_ℤ`）
      _ = ((1 : ℝ) + 1) * (a : ℝ) := by
          rw [inclusion_zz_to_rr_of_one_intCast]                            -- `inclusion_zz_to_rr_of_one` を 2 か所へ
      _ = 2 * (a : ℝ) := by rw [← real_two_eq_one_add_one]                 -- `def_real_two` の `2 := 1 + 1` を右辺から左辺へ
  -- 人手証明の準備の鎖 `(2(M_col)_ℕ)_ℝ = ((2(M_col)_ℕ)_ℤ)_ℝ = (2_ℤM_col)_ℝ = 2_ℝ(M_col)_ℝ`。Lean の `(n : ℝ)` は `Nat.cast` なので、
  -- 人手の略記 `n_ℝ := (n_ℤ)_ℝ` へは `Int.cast_natCast` と `inclusionNNtoZZ_eq_natCast` で移す（Lean だけの段）。
  have h2MR : ((2 * M : ℕ) : ℝ) = 2 * (M : ℝ) :=
    calc ((2 * M : ℕ) : ℝ)
        = ((inclusionNNtoZZ (2 * M) : ℤ) : ℝ) := by
          rw [inclusionNNtoZZ_eq_natCast, Int.cast_natCast]                 -- 略記 `n_ℝ := (n_ℤ)_ℝ`（`n → 2(M_col)_ℕ`）
      _ = (((2 : ℤ) * inclusionNNtoZZ M : ℤ) : ℝ) := by rw [htwoZ M]       -- `(2(M_col)_ℕ)_ℤ = 2_ℤ·M_col`
      _ = 2 * ((inclusionNNtoZZ M : ℤ) : ℝ) := htwoR (inclusionNNtoZZ M)    -- `(2M_col)_ℝ = 2_ℝ(M_col)_ℝ`
      _ = 2 * (M : ℝ) := by
          rw [inclusionNNtoZZ_eq_natCast, Int.cast_natCast]                 -- `(M_col)_ℕ` の定義と略記 `n_ℝ` を右辺から左辺へ
  have hminus_period (n : ℤ) : (-1 : ℂ) ^ (n + 2) = (-1 : ℂ) ^ n := by
    -- `(-1)^{n+2} = (-1)^n ((-1)(-1))` と `(-1)(-1) = 1`
    have hprod : (-1 : ℂ) * (-1 : ℂ) = 1 := by
      simpa only [Complex.ofReal_neg, Complex.ofReal_one] using complex_minus_one_mul_minus_one
    rw [show n + 2 = (n + 1) + 1 by ring, minus_one_int_pow_succ, minus_one_int_pow_succ,
      complex_numbers_form_a_field_mul_assoc, hprod, complex_numbers_form_a_field_mul_one]
  have hminus_even_power (q : ℤ) : (-1 : ℂ) ^ (2 * q) = 1 := by
    refine Int.induction_on q ?_ ?_ ?_
    · simp only [mul_zero, zpow_zero]
    · intro i hi
      calc
        (-1 : ℂ) ^ (2 * ((i : ℤ) + 1)) = (-1 : ℂ) ^ (2 * (i : ℤ) + 2) := by congr 1
        _ = (-1 : ℂ) ^ (2 * (i : ℤ)) := hminus_period (2 * (i : ℤ))
        _ = 1 := hi
    · intro i hi
      have hp := hminus_period (2 * (-(i : ℤ) - 1))
      have heq : 2 * (-(i : ℤ) - 1) + 2 = 2 * (-(i : ℤ)) := by ring
      rw [heq, hi] at hp
      exact hp.symm
  by_cases hl : Even l
  · have hdelta2 : deltaMod (2 * M) (l * (M : ℤ)) 0 = 1 := by
      rw [deltaMod, sub_zero, if_pos]
      rcases hl.two_dvd with ⟨q, hq⟩
      use q
      push_cast at hq ⊢
      calc
        l * (M : ℤ) = (2 * q) * (M : ℤ) := by rw [hq]
        _ = 2 * (M : ℤ) * q := by ring
    have hpow : (-1 : ℂ) ^ l = 1 := by
      rcases hl.two_dvd with ⟨q, hq⟩
      rw [hq]
      exact hminus_even_power q
    calc
      ∑ μ : Fin M, checkPhase M (-(l * (M : ℤ))) (finIndexToZZ M μ) =
          ((2 * M : ℕ) : ℂ) * deltaMod (2 * M) (l * (M : ℤ)) 0 -
            (M : ℂ) * deltaMod M (l * (M : ℤ)) 0 := hsum              -- 人手の直前の鎖「`S = T_{2M} - T_M`」の結果
      _ = ((2 * M : ℕ) : ℂ) * 1 - (M : ℂ) * 1 := by rw [hdelta2, hdelta]       -- 1 行目
      _ = ((2 * M : ℕ) : ℂ) - (M : ℂ) * 1 := by rw [complex_numbers_form_a_field_mul_one] -- 2 行目
      _ = ((2 * M : ℕ) : ℂ) - (M : ℂ) := by rw [complex_numbers_form_a_field_mul_one] -- 3 行目
      _ = (((2 : ℝ) * (M : ℝ) : ℝ) : ℂ) - (M : ℂ) := by                         -- 4 行目
            -- `n_ℂ := (n_ℝ)_ℂ` の読み（`Complex.ofReal_natCast`）と準備の鎖 `(2(M_col)_ℕ)_ℝ = 2_ℝ(M_col)_ℝ`
            rw [← Complex.ofReal_natCast (2 * M), h2MR]
      _ = ((2 : ℝ) : ℂ) * (M : ℂ) - (M : ℂ) := by                               -- 5 行目
            -- `real_inclusion_preserves_product`。`((M)_ℝ)_ℂ` を `(M)_ℂ` と読む
            rw [← real_inclusion_mul, Complex.ofReal_natCast]
      _ = ((2 : ℝ) : ℂ) * (M : ℂ) - 1 * (M : ℂ) := by rw [complex_numbers_form_a_field_one_mul] -- 6 行目
      _ = (((2 : ℝ) : ℂ) - 1) * (M : ℂ) := by                               -- 7 行目
            rw [complex_sub_eq_add_neg _ 1, complex_numbers_form_a_field_add_mul,
              neg_mul_eq_neg_mul_complex, ← complex_sub_eq_add_neg]
      _ = 1 * (M : ℂ) := by rw [two_real_inclusion_sub_one]                     -- 8 行目
      _ = (M : ℂ) * 1 := by rw [complex_numbers_form_a_field_mul_comm] -- 9 行目
      _ = (M : ℂ) * (-1 : ℂ) ^ l := by rw [hpow]                                -- 10 行目
  · have hodd : Odd l := Int.not_even_iff_odd.mp hl
    have hdelta2 : deltaMod (2 * M) (l * (M : ℤ)) 0 = 0 := by
      rw [deltaMod, sub_zero, if_neg]
      intro hd
      rcases hd with ⟨q, hq⟩
      have hMint : (M : ℤ) ≠ 0 := by exact_mod_cast hM
      have heq : l * (M : ℤ) = (2 * q) * (M : ℤ) := by
        rw [hq]
        push_cast
        ring
      have hlq : l = 2 * q := mul_right_cancel₀ hMint heq
      exact hl ⟨q, by rw [hlq, two_mul]⟩
    have hpow : (-1 : ℂ) ^ l = -1 := by
      rcases hodd with ⟨q, hq⟩
      rw [hq, minus_one_int_pow_succ,
        hminus_even_power, complex_numbers_form_a_field_one_mul]
    calc
      ∑ μ : Fin M, checkPhase M (-(l * (M : ℤ))) (finIndexToZZ M μ) =
          ((2 * M : ℕ) : ℂ) * deltaMod (2 * M) (l * (M : ℤ)) 0 -
            (M : ℂ) * deltaMod M (l * (M : ℤ)) 0 := hsum              -- 人手の直前の鎖「`S = T_{2M} - T_M`」の結果
      _ = ((2 * M : ℕ) : ℂ) * 0 - (M : ℂ) * 1 := by rw [hdelta2, hdelta]       -- 1 行目
      _ = 0 - (M : ℂ) * 1 := by rw [complex_times_zero_is_zero]                 -- 2 行目 `complex_times_zero_is_zero`（`z → (2M_col)_ℂ`）
      _ = 0 - (M : ℂ) := by rw [complex_numbers_form_a_field_mul_one] -- 3 行目
      _ = 0 + (-(M : ℂ)) := by rw [sub_eq_add_neg]                              -- 4 行目 `def_complex_difference`
      _ = -(M : ℂ) := by rw [complex_zero_plus_is_original]                     -- 5 行目 `complex_zero_plus_is_original`（`z → -(M_col)_ℂ`）
      _ = (-1) * (M : ℂ) := by rw [neg_one_mul]                                 -- 6 行目 `multiply_by_minus_one`
      _ = (M : ℂ) * (-1) := by rw [complex_numbers_form_a_field_mul_comm] -- 7 行目
      _ = (M : ℂ) * (-1 : ℂ) ^ l := by rw [hpow]                                -- 8 行目

/-- **原文と同じ `Complex.exp` で書いた `k = lM` の場合**。 -/
theorem antiperiodic_complex_exp_sum_dvd (hM : M ≠ 0) (l : ℤ) :
    ∑ μ : Fin M, Complex.exp (Complex.I * ((l * (M : ℤ) : ℤ) : ℂ) *
        (thetaTilde M (finIndexToZZ M μ) : ℂ))
      = (M : ℂ) * (-1 : ℂ) ^ l := by
  rw [antiperiodic_complex_exp_sum_eq_checkPhase hM (l * (M : ℤ)),
    antiperiodic_exp_sum_dvd hM l]

/-- **`antiperiodic_exp_sum` の `M ∤ k` の場合**: 和は `0`。 -/
theorem antiperiodic_exp_sum_not_dvd (hM : M ≠ 0) {k : ℤ} (hk : ¬ (M : ℤ) ∣ k) :
    ∑ μ : Fin M, checkPhase M (-k) (finIndexToZZ M μ) = 0 := by
  -- 人手証明の準備の鎖 `(2(M_col)_ℕ)_ℤ = 2_ℤ·M_col` の 11 行。
  -- 1 行目（略記 `n_ℤ`）は Lean の `((2 * M : ℕ) : ℤ)` が `Nat.cast` なので `inclusionNNtoZZ_eq_natCast` で `ι_{ℕ→ℤ}` の形へ移す段、
  -- 最後の 2 行（略記 `n_ℤ` を右辺から左辺へ、`(M_col)_ℕ` の定義）は同じ補題で `Nat.cast` の形へ戻す 1 段である。
  have h2M : ((2 * M : ℕ) : ℤ) = 2 * (M : ℤ) :=
    calc ((2 * M : ℕ) : ℤ)
        = inclusionNNtoZZ (2 * M) := (inclusionNNtoZZ_eq_natCast (2 * M)).symm  -- 略記 `n_ℤ := ι_{ℕ→ℤ}(n)`（`n → 2·(M_col)_ℕ`）
      _ = inclusionNNtoZZ 2 * inclusionNNtoZZ M :=
          inclusion_nn_to_zz_preserves_product 2 M                          -- `inclusion_nn_to_zz_preserves_product`（`x → 2, y → (M_col)_ℕ`）
      _ = inclusionNNtoZZ (1 + 1) * inclusionNNtoZZ M := rfl               -- ℕ の数字 `2 := 1 + 1`
      _ = (inclusionNNtoZZ 1 + 1) * inclusionNNtoZZ M := rfl               -- `inclusion_nn_to_zz` の `ι(n + 1_ℕ) := ι(n) + 1_ℤ`（`n → 1_ℕ`）
      _ = (inclusionNNtoZZ (0 + 1) + 1) * inclusionNNtoZZ M := by
          rw [Nat.zero_add 1]                                               -- ℕ の加法の単位元 `0 + x = x`（`x → 1_ℕ`）を右辺から左辺へ
      _ = ((inclusionNNtoZZ 0 + 1) + 1) * inclusionNNtoZZ M := rfl         -- `inclusion_nn_to_zz` の `ι(n + 1_ℕ) := ι(n) + 1_ℤ`（`n → 0_ℕ`）
      _ = ((0 + 1) + 1) * inclusionNNtoZZ M := rfl                         -- `inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`
      _ = (1 + 1) * inclusionNNtoZZ M := by rw [zero_add (1 : ℤ)]          -- ℤ の和の単位元 `0 + x = x`（`x → 1_ℤ`）
      _ = 2 * inclusionNNtoZZ M := by rw [(int_pow_zero_and_succ_and_two 2).2.2] -- `def_power_of_integer` の `2_ℤ := 1_ℤ + 1_ℤ` を右辺から左辺へ
      _ = 2 * (M : ℤ) := by rw [inclusionNNtoZZ_eq_natCast M]              -- 略記 `n_ℤ` を右辺から左辺へ・`(M_col)_ℕ` の定義
  -- 人手の「`2M_col ∣ k` なら `M_col ∣ k` となることの対偶から `2M_col ∤ k`」。`M_col ∣ 2M_col` は ℤ の乗法の交換律 `2M_col = M_col·2`。
  have hk2 : ¬ (2 * (M : ℤ)) ∣ k := by
    intro hd
    apply hk
    exact dvd_trans ⟨2, mul_comm 2 (M : ℤ)⟩ hd
  have hdelta2 : deltaMod (2 * M) k 0 = 0 := by
    rw [deltaMod, sub_zero, if_neg (by rw [h2M]; exact hk2)]
  have hdelta : deltaMod M k 0 = 0 := by rw [deltaMod, sub_zero, if_neg hk]
  calc ∑ μ : Fin M, checkPhase M (-k) (finIndexToZZ M μ)
      = ((2 * M : ℕ) : ℂ) * deltaMod (2 * M) k 0 - (M : ℂ) * deltaMod M k 0 :=
        antiperiodic_exp_sum_delta_difference hM k                    -- 人手の直前の鎖「`S = T_{2M} - T_M`」の結果
    _ = ((2 * M : ℕ) : ℂ) * 0 - (M : ℂ) * 0 := by rw [hdelta2, hdelta]  -- 1 行目
    _ = 0 - (M : ℂ) * 0 := by rw [complex_times_zero_is_zero]           -- 2 行目 `complex_times_zero_is_zero`（`z → (2M_col)_ℂ`）
    _ = (0 : ℂ) - 0 := by rw [complex_times_zero_is_zero]               -- 3 行目 `complex_times_zero_is_zero`（`z → (M_col)_ℂ`）
    _ = (0 : ℂ) + (-0) := by rw [sub_eq_add_neg]                        -- 4 行目 `def_complex_difference`
    _ = -(0 : ℂ) := by rw [complex_zero_plus_is_original]               -- 5 行目 `complex_zero_plus_is_original`（`z → -0_ℂ`）
    _ = (-1) * (0 : ℂ) := by rw [neg_one_mul]                           -- 6 行目 `multiply_by_minus_one`
    _ = 0 := by rw [complex_times_zero_is_zero]                         -- 7 行目 `complex_times_zero_is_zero`（`z → -1_ℂ`）

/-- **原文と同じ `Complex.exp` で書いた `M ∤ k` の場合**。 -/
theorem antiperiodic_complex_exp_sum_not_dvd (hM : M ≠ 0) {k : ℤ}
    (hk : ¬ (M : ℤ) ∣ k) :
    ∑ μ : Fin M, Complex.exp (Complex.I * (k : ℂ) *
        (thetaTilde M (finIndexToZZ M μ) : ℂ)) = 0 := by
  rw [antiperiodic_complex_exp_sum_eq_checkPhase hM k,
    antiperiodic_exp_sum_not_dvd hM hk]

/-- **原文と同じ `Complex.exp` で書いた「とくに」の非零の場合**: `|k| < M` かつ `k ≠ 0` なら和は `0`。

人手の「とくに」の前半のとおり、`M_col ∣ k` を仮定すると `k = 0` となって矛盾することから `M_col ∤ k` を出し、
同じ主張の非整除の場合 `antiperiodic_complex_exp_sum_not_dvd` を当てる。 -/
theorem antiperiodic_complex_exp_sum_nonzero_of_abs_lt (hM : M ≠ 0) {k : ℤ}
    (hklt : |k| < (M : ℤ)) (hk0 : k ≠ 0) :
    ∑ μ : Fin M, Complex.exp (Complex.I * (k : ℂ) *
        (thetaTilde M (finIndexToZZ M μ) : ℂ)) = 0 := by
  apply antiperiodic_complex_exp_sum_not_dvd hM                       -- 人手「上の非整除の場合から和は 0_ℂ」
  intro hd
  rcases hd with ⟨l, hl⟩
  -- 人手証明の `k = lM_col`。Lean の整除 `M ∣ k` は `k = M·l` を与えるので、ℤ の乗法の交換律で並べ替える。
  have hk_lM : k = l * (M : ℤ) := by rw [hl, mul_comm]
  have hk_abs : |k| = |l * (M : ℤ)| := by rw [hk_lM]
  -- 人手証明の `0_ℤ ≤ M_col` の 3 行。2 行目（略記 `n_ℤ`）と 3 行目（`(M_col)_ℕ` の定義）は、Lean の `(M : ℤ)` は `Nat.cast M` で、`inclusionNNtoZZ_eq_natCast` により `ι_{ℕ→ℤ}(M)` と等しいので段が要らない。
  have hM_nonneg : (0 : ℤ) ≤ (M : ℤ) :=
    calc (0 : ℤ) ≤ inclusionNNtoZZ M := inclusion_nn_to_zz_image_is_nonnegative M  -- `inclusion_nn_to_zz_image_is_nonnegative`（`n → (M_col)_ℕ`）
      _ = (M : ℤ) := inclusionNNtoZZ_eq_natCast M                      -- 具体版の `ι_{ℕ→ℤ}` を `Nat.cast` の形へ移す（Lean だけの段）
  -- 人手証明の `|lM_col| = |l|M_col`（`int_absolute_value_of_product_with_nonnegative`、`x → l, y → M_col`、`0 ≤ M_col`）。
  have habs_product : |l * (M : ℤ)| = |l| * (M : ℤ) :=
    int_absolute_value_of_product_with_nonnegative l (M : ℤ) hM_nonneg
  -- 人手証明の鎖 `|l|M_col = |lM_col| = |k| < M_col`。
  have habs_mul : |l| * (M : ℤ) < (M : ℤ) := by
    calc
      |l| * (M : ℤ) = |l * (M : ℤ)| := habs_product.symm
      _ = |k| := hk_abs.symm
      _ < (M : ℤ) := hklt
  -- 人手証明の `|l| < 1_ℤ`（`int_less_than_one_of_product_less_than_nonnegative_factor`、`x → |l|, c → M_col`、`0 ≤ M_col` と `|l|M_col < M_col`）。
  have hl_abs_lt_one : |l| < 1 :=
    int_less_than_one_of_product_less_than_nonnegative_factor |l| (M : ℤ) hM_nonneg habs_mul
  have hl_abs_nonneg : 0 ≤ |l| := int_absolute_value_is_nonnegative l   -- `int_absolute_value_is_nonnegative`（`x → l`）
  -- 人手証明の `|l| + 1_ℤ ≤ 1_ℤ`（`def_int_strict_order` で `|l| < 1_ℤ` を書き直す）。
  have hl_add_one_le : |l| + 1 ≤ 1 := (int_lt_iff_add_one_le |l| 1).mp hl_abs_lt_one
  -- 人手証明の `|l| ≤ 0_ℤ` を導く 5 行。
  have hl_abs_nonpos : |l| ≤ 0 :=
    calc |l| = |l| + 0 := (add_zero |l|).symm                         -- `ℤ` の和の単位元（`x → |l|`）
      _ = |l| + (1 + -1) := by rw [add_neg_cancel 1]                  -- `ℤ` の加法逆元（`x → 1_ℤ`）
      _ = (|l| + 1) + -1 := (add_assoc |l| 1 (-1)).symm               -- `ℤ` の加法の結合律
      _ ≤ 1 + -1 := add_le_add_left hl_add_one_le (-1)                -- `ℤ` の順序と加法の両立（`t → -1_ℤ`）
      _ = 0 := add_neg_cancel 1                                       -- `ℤ` の加法逆元（`x → 1_ℤ`）
  -- 人手証明の `|l| = 0_ℤ`（`ℤ` の順序の反対称律）。
  have hl_abs_zero : |l| = 0 := le_antisymm hl_abs_nonpos hl_abs_nonneg
  have hl_zero : l = 0 := int_absolute_value_zero_implies_zero l hl_abs_zero   -- `int_absolute_value_zero_implies_zero`（`x → l`）
  -- 人手証明の `k = lM_col = 0_ℤ·M_col = 0_ℤ`。
  have hk_zero : k = 0 :=
    calc k = l * (M : ℤ) := hk_lM                                         -- `k = lM_col`
      _ = 0 * (M : ℤ) := by rw [hl_zero]                                  -- `l = 0_ℤ`
      _ = 0 := int_zero_times_is_zero (M : ℤ)                             -- `int_zero_times_is_zero`（`x → M_col`）
  exact hk0 hk_zero

/-- **原文と同じ `Complex.exp` で書いた「とくに」の零の場合**: `k = 0` なら和は `M`。

人手の「とくに」の後半のとおり、同じ主張の整除の場合 `antiperiodic_complex_exp_sum_dvd` を `l = 0` で当て、
`(M_col)_ℂ(-1_ℂ)^0 = (M_col)_ℂ·1_ℂ = (M_col)_ℂ` の 2 行で閉じる。 -/
theorem antiperiodic_complex_exp_sum_zero (hM : M ≠ 0) :
    ∑ μ : Fin M, Complex.exp (Complex.I * (0 : ℂ) *
        (thetaTilde M (finIndexToZZ M μ) : ℂ)) = (M : ℂ) := by
  calc
    ∑ μ : Fin M, Complex.exp (Complex.I * (0 : ℂ) *
        (thetaTilde M (finIndexToZZ M μ) : ℂ))
        = ∑ μ : Fin M, Complex.exp (Complex.I * (((0 : ℤ) * (M : ℤ) : ℤ) : ℂ) *
            (thetaTilde M (finIndexToZZ M μ) : ℂ)) := by
            rw [zero_mul, Int.cast_zero]                                -- 人手「`k = 0` では `l = 0`」（`k = 0·M_col`）
    _ = (M : ℂ) * (-1 : ℂ) ^ (0 : ℤ) := antiperiodic_complex_exp_sum_dvd hM 0  -- 人手「`l = 0` とした整除の場合」
    _ = (M : ℂ) * 1 := by rw [zpow_zero]                                -- `(-1_ℂ)^0 = 1_ℂ`
    _ = (M : ℂ) := by rw [complex_numbers_form_a_field_mul_one]         -- `complex_numbers_form_a_field`

/-- 本文の指数 `i((k_ℝ θ̃_μ)_ℂ)` を、同じ主張の複素数の積の形で読む。 -/
theorem antiperiodic_exp_sum_real_form (k : ℤ) (v : ℂ)
    (h : ∑ μ : Fin M, Complex.exp (Complex.I * (k : ℂ) *
        (thetaTilde M (finIndexToZZ M μ) : ℂ)) = v) :
    ∑ μ : Fin M, Complex.exp (Complex.I *
        (((k : ℝ) * thetaTilde M (finIndexToZZ M μ) : ℝ) : ℂ)) = v := by
  calc
    _ = ∑ μ : Fin M, Complex.exp (Complex.I * (k : ℂ) *
          (thetaTilde M (finIndexToZZ M μ) : ℂ)) := by
          apply Finset.sum_congr rfl
          intro μ _
          congr 1
          rw [← real_inclusion_mul, Complex.ofReal_intCast, complex_numbers_form_a_field_mul_assoc]
    _ = v := h

/-- **本文の「とくに」の非零の場合**を、本文と同じ実数の積の像で述べる。 -/
theorem antiperiodic_complex_exp_sum_nonzero_of_abs_lt_real_form (hM : M ≠ 0) {k : ℤ}
    (hklt : |k| < (M : ℤ)) (hk0 : k ≠ 0) :
    ∑ μ : Fin M, Complex.exp (Complex.I *
        (((k : ℝ) * thetaTilde M (finIndexToZZ M μ) : ℝ) : ℂ)) = 0 :=
  antiperiodic_exp_sum_real_form k 0
    (antiperiodic_complex_exp_sum_nonzero_of_abs_lt hM hklt hk0)

/-- **本文の「とくに」の零の場合**を、本文と同じ実数の積の像で述べる。 -/
theorem antiperiodic_complex_exp_sum_zero_real_form (hM : M ≠ 0) :
    ∑ μ : Fin M, Complex.exp (Complex.I *
        ((((0 : ℤ) : ℝ) * thetaTilde M (finIndexToZZ M μ) : ℝ) : ℂ)) = (M : ℂ) := by
  apply antiperiodic_exp_sum_real_form 0 (M : ℂ)
  simpa only [Int.cast_zero] using antiperiodic_complex_exp_sum_zero hM

end Ising2D
