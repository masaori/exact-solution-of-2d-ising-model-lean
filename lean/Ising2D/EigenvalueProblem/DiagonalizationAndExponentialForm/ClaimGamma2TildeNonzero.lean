/-
# `γ_2(θ~_μ) ≠ 0`（例外なし）（**具体版**）

対応する人手証明のラベル: `gamma_2_theta_tilde_nonzero`
（`structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
`Athetatilde_002_claim_gamma2_nonzero`）

**必要十分版**: `Ising2D/NecSuf/OddModePhase.lean`
（`Ising2D.NecSuf.cos_eq_neg_one_of_sin_eq_zero_of_odd`）。
`cos_thetaTilde_eq_neg_one_of_sin_eq_zero` をその特殊化として得る導出は `ClaimGamma2TildeNonzeroFromNecSuf.lean`。

## この章の最大の価値

整数運動量 `θ_μ = 2πμ/M` では `γ_2(θ_μ) = 0` が起こりうる
（`EigenvalueProblem/MinusSectorDiagonalization/ClaimGamma2IntegerMomentumNonzero.lean`。
臨界点 `c_1 = s_1c_2` かつ `θ_μ = 0`）ため、008 章・009 章はそこを例外として
別扱いしていた。**半整数運動量ではこの例外が起こらない。**

理由は次のとおりである: `sin θ~_μ = 0` なら `θ~_μ = kπ`（`k ∈ ℤ`）で、`θ~_μ` の定義から `2μ − 1 = kM` となり、
`2μ − 1` が奇数なので `k` も奇数、ゆえに `cos θ~_μ = cos(kπ) = −1`（`cos_thetaTilde_eq_neg_one_of_sin_eq_zero`）。
そのとき Step 1 の連立条件の第 1 式
`c_1 cos θ~_μ = s_1c_2` は `-c_1 = s_1c_2` となるが、`K_1, K_2 > 0` の下で
左辺は負・右辺は正で矛盾する。

## 形式化の方針

* 人手証明の Step 1（零点の必要条件）は、`a(θ)b(θ) = 1_ℂ` の鎖（`scalar_exp_product`・`scalar_exp_zero` の具体版
  `complex_scalar_exp_product`・`complex_scalar_exp_zero` を引く）を `gamma2_step1_a_mul_b`、同値の鎖の左から右への向きを
  `gamma2_step1_zero` に置く。`a(θ) ≠ 0_ℂ` の段は、本文がその後で使わないので、`gamma2_step1_zero` の証明の中に置く。同値の鎖の 5 行目の根拠
  （`c_1cos θ − s_1c_2 = 0` と `c_1cos θ = s_1c_2` の同値を示す二つの鎖）は `gamma2_step1_first_equation_iff` に置く。
  `w(θ)` の成分の鎖は、Lean の `ℂ` の実部・虚部の計算（`Complex.sub_re`・`Complex.mul_re` など）で受ける。
* 正値性の前提は `Ising2D.IsingParam`（`K_1, K_2, K_2^* > 0`、
  `EigenvalueProblem/DiagonalizationAndExponentialForm/ClaimGamma1LowerBound.lean`）を使う。人手証明が Step 0 で
  `K_2^* = -½log(tanh K_2) > 0` を導いている部分に対応する。
* **人手証明は `μ ∈ 𝓜̌ = {1,…,M}` に限って述べているが、Lean の証明は `μ ∈ ℤ` 全体で通る**
  （`μ` の範囲はどこにも効かない）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfPositiveIsNegative
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionGamma1Gamma2OfThetaTilde
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusOneTimesIsNegation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealDoubleNegation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPiIsPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimRealSymmetricMatrixIsHermitian
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionFirstDualCouplingConstant
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMinusOneTimesMinusOneIsOneInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionInclusionOfNaturalNumbersIntoIntegers

namespace Ising2D

variable (P : IsingParam)

/-- `c_1 = cosh 2K_1 > 0`。 -/
theorem IsingParam.c1_pos : 0 < P.const.c1 :=
  -- 人手: `indexed_hyperbolic_abbreviations_positive` の `c_1 > 0`（`Kstar K1` が人手の `K_1^*`（`def_first_dual_coupling_constant`）に当たる）
  (indexedHyperbolicAbbreviations_pos P.K1_pos P.K2_pos (first_dual_coupling_constant_pos P.K1_pos) P.K2star_pos).1

/-- `c_2 = cosh 2K_2 > 0`。 -/
theorem IsingParam.c2_pos : 0 < P.const.c2 :=
  -- 人手: `indexed_hyperbolic_abbreviations_positive` の `c_2 > 0`
  (indexedHyperbolicAbbreviations_pos P.K1_pos P.K2_pos (first_dual_coupling_constant_pos P.K1_pos) P.K2star_pos).2.2.2.2.1

/-- **人手証明 `gamma_2_theta_tilde_nonzero` の Step 2 + Step 3**:
`sin θ~_μ = 0` なら `cos θ~_μ = -1`。人手の Step 2 の鎖（`sin θ~_μ = 0` から `2μ − 1 = kM_col` までの 5 行）と、
`k` が奇数であることの鎖（3 行）と、Step 3 の鎖（3 行）に 1 対 1 に対応する。人手の鎖は `⟺` で書かれているが、
ここで使うのは左から右への向きだけである。
必要十分版 `NecSuf.cos_eq_neg_one_of_sin_eq_zero_of_odd` との対応: 1 行目は同じ、2〜5 行目は必要十分版の `N·k = m` の段、
`k` が奇数であることの鎖と Step 3 の鎖は同じである。
`sin t = 0 ⟹ ∃k ∈ ℤ, t = kπ` と `cos` の `2π` 周期性・`cos π = -1` は `real_cos_sin_and_pi_used_without_proof` の
正弦が 0 になる点・`2π` 周期性・`π` での値（`imported_real_sin_eq_zero`・`imported_real_cos_period`・`imported_real_cos_pi`）で受け取る。
`thetaTilde_mul_M` を必要十分版 `NecSuf.cos_eq_neg_one_of_sin_eq_zero_of_odd` に渡す導出は
`ClaimGamma2TildeNonzeroFromNecSuf.lean` の `cos_thetaTilde_eq_neg_one_of_sin_eq_zero_of_necSuf`。 -/
theorem cos_thetaTilde_eq_neg_one_of_sin_eq_zero {M : ℕ} (hM : M ≠ 0) (μ : ℤ)
    (hsin : Real.sin (thetaTilde M μ) = 0) : Real.cos (thetaTilde M μ) = -1 := by
  -- Lean だけの段: 像 `ι_{ℕ→ℤ}(M)` を Lean の `Nat.cast` へ移して `M ≠ 0` から示す
  have hMR : ((inclusionNNtoZZ M : ℤ) : ℝ) ≠ 0 := by
    rw [inclusionNNtoZZ_eq_natCast]
    exact_mod_cast hM
  have hpi : Real.pi ≠ 0 := ne_of_gt pi_is_positive
    -- `pi_is_positive`
  -- Step 2 の鎖の 1 行目: `sin θ~_μ = 0 ⟹ ∃k ∈ ℤ, θ~_μ = kπ`
  obtain ⟨k, hk⟩ : ∃ k : ℤ, thetaTilde M μ = (k : ℝ) * Real.pi :=
    imported_real_sin_eq_zero (thetaTilde M μ) hsin
    -- `real_cos_sin_and_pi_used_without_proof` の正弦が 0 になる点（`θ → θ~_μ`）
  -- 2 行目: `2π(μ − 1/2)/M_col = kπ`
  have h2 : 2 * Real.pi * ((μ : ℝ) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ) = (k : ℝ) * Real.pi := hk
    -- `antiperiodic_exp_sum` の `θ~_μ` の定義
  -- 3 行目: `2(μ − 1/2)/M_col = k`
  have h3 : 2 * ((μ : ℝ) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ) = (k : ℝ) :=
    calc 2 * ((μ : ℝ) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ)
        = Real.pi * (2 * ((μ : ℝ) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ)) / Real.pi :=
          (mul_div_cancel_left₀ _ hpi).symm
      _ = (2 * Real.pi * ((μ : ℝ) - 1 / 2) / ((inclusionNNtoZZ M : ℤ) : ℝ)) / Real.pi := by
          rw [← mul_div_assoc, mul_left_comm, ← mul_assoc]
      _ = ((k : ℝ) * Real.pi) / Real.pi := by rw [h2]
      _ = (k : ℝ) := mul_div_cancel_right₀ (k : ℝ) hpi
    -- 両辺を `π > 0`（`pi_is_positive`）で割る（両辺の `π · ( ) / π` の約分に `π ≠ 0` を使う）
  -- 4 行目: `2(μ − 1/2) = kM_col`
  have h4 : 2 * ((μ : ℝ) - 1 / 2) = (k : ℝ) * ((inclusionNNtoZZ M : ℤ) : ℝ) := (div_eq_iff hMR).1 h3
    -- 両辺を `M_col ≠ 0` 倍する
  -- 5 行目: `2μ − 1 = kM_col`
  have h5 : 2 * (μ : ℝ) - 1 = (k : ℝ) * ((inclusionNNtoZZ M : ℤ) : ℝ) := by
    rw [← h4]; ring
    -- 分配律 `2(μ − 1/2) = 2μ − 1`
  -- Lean だけの段: 5 行目の両辺は整数の像なので、ℤ の等式として読む（`ι_{ℤ→ℝ}` の単射と和・積の保存）。
  -- 人手はこの段を書かずに 5 行目を ℤ の等式として次の鎖で使っている（状態台帳の残る件）
  -- （`h5` の右辺の像 `ι_{ℕ→ℤ}(M)` は、続く鎖の Lean の `Nat.cast` の `(M : ℤ)` へ `inclusionNNtoZZ_eq_natCast` で移す）
  have h5Z : 2 * μ - 1 = k * (M : ℤ) := by
    rw [← inclusionNNtoZZ_eq_natCast]
    refine Int.cast_injective (α := ℝ) ?_
    rw [inclusion_zz_to_rr_preserves_difference, inclusion_zz_to_rr_preserves_product,
      inclusion_zz_to_rr_preserves_product, inclusion_zz_to_rr_of_one_intCast, Int.cast_ofNat]
    exact h5
  -- `k` が奇数であることの鎖の 1 行目: `kM_col = 2(μ − 1) + 1`
  have h6 : k * (M : ℤ) = 2 * (μ - 1) + 1 := by
    rw [← h5Z]; ring
    -- `2μ − 1 = 2(μ − 1) + 1`
  -- 2 行目: `kM_col` は奇数
  have h7 : Odd (k * (M : ℤ)) := ⟨μ - 1, h6⟩
    -- 奇数の定義
  -- 3 行目: `k` は奇数
  have hkodd : Odd k := by
    rcases Int.even_or_odd k with ⟨l, hl⟩ | h
    · exact absurd h7 (Int.not_odd_iff_even.2 ⟨l * (M : ℤ), by rw [hl]; ring⟩)
      -- `k = 2l` なら `kM_col = 2(lM_col)` は偶数で、整数は偶数か奇数のどちらか一方
      -- （mathlib の `Even k` は `k = l + l` の形で与えられる）
    · exact h
  obtain ⟨l, hl⟩ := hkodd
  -- Step 3 の鎖
  calc Real.cos (thetaTilde M μ)
      = Real.cos ((k : ℝ) * Real.pi) := by rw [hk]
                                        -- Step 2 の `θ~_μ = kπ`
    _ = Real.cos (((2 * l + 1 : ℤ) : ℝ) * Real.pi) := by rw [hl]
    _ = Real.cos (((((2 * l : ℤ) : ℝ) + ((1 : ℤ) : ℝ))) * Real.pi) := by
        rw [inclusion_zz_to_rr_preserves_sum (2 * l) 1]
    _ = Real.cos (((((2 : ℤ) : ℝ) * (l : ℝ) + ((1 : ℤ) : ℝ))) * Real.pi) := by
        rw [inclusion_zz_to_rr_preserves_product 2 l]
    _ = Real.cos (((((2 : ℤ) : ℝ) * (l : ℝ) + 1)) * Real.pi) := by
        rw [inclusion_zz_to_rr_of_one_intCast]
    _ = Real.cos (((((1 + 1 : ℤ) : ℝ) * (l : ℝ) + 1)) * Real.pi) := by rw [show (2 : ℤ) = 1 + 1 from rfl]
    _ = Real.cos ((((((1 : ℤ) : ℝ) + ((1 : ℤ) : ℝ)) * (l : ℝ) + 1)) * Real.pi) := by
        rw [inclusion_zz_to_rr_preserves_sum 1 1]
    _ = Real.cos (((((1 + 1 : ℝ) * (l : ℝ) + 1)) * Real.pi)) := by
        rw [inclusion_zz_to_rr_of_one_intCast]
    _ = Real.cos (((2 * (l : ℝ) + 1)) * Real.pi) := by rw [one_add_one_eq_two]
    _ = Real.cos (Real.pi + 2 * Real.pi * (l : ℝ)) := by ring
    _ = Real.cos Real.pi := imported_real_cos_period Real.pi l
        -- `real_cos_sin_and_pi_used_without_proof` の `2π` 周期性（`θ → π`、`k → l`）
    _ = -1 := imported_real_cos_pi
        -- `real_cos_sin_and_pi_used_without_proof` の `0` と `π` での値

/-- **人手証明 `gamma_2_theta_tilde_nonzero` の Step 1**: `c_1 cos θ − s_1c_2 = 0` と `c_1 cos θ = s_1c_2` の
同値を示す二つの鎖（同値の鎖の 5 行目の根拠）。人手の 8 行と 3 行に 1 段ずつ対応する。
ℝ の加法の単位元・逆元・交換律・結合律は `set_and_algebra_notation` の順序体の公理、差は `def_real_difference`。 -/
theorem gamma2_step1_first_equation_iff (θ : ℝ) :
    P.const.c1 * Real.cos θ - P.const.s1 * P.const.c2 = 0 ↔
      P.const.c1 * Real.cos θ = P.const.s1 * P.const.c2 := by
  constructor
  · intro h
    calc P.const.c1 * Real.cos θ
        = P.const.c1 * Real.cos θ + 0 := (add_zero _).symm
                                        -- ℝ の加法の単位元 `x + 0 = x`（`x → c_1cos θ`）を右辺から左辺へ
      _ = P.const.c1 * Real.cos θ + (P.const.s1 * P.const.c2 + -(P.const.s1 * P.const.c2)) := by
          rw [add_neg_cancel]           -- ℝ の加法の逆元 `x + (−x) = 0`（`x → s_1c_2`）を右辺から左辺へ
      _ = P.const.c1 * Real.cos θ + (-(P.const.s1 * P.const.c2) + P.const.s1 * P.const.c2) := by
          rw [add_comm (P.const.s1 * P.const.c2)]
                                        -- ℝ の加法の交換律（`x → s_1c_2`、`y → −(s_1c_2)`）
      _ = (P.const.c1 * Real.cos θ + -(P.const.s1 * P.const.c2)) + P.const.s1 * P.const.c2 :=
          (add_assoc _ _ _).symm        -- ℝ の加法の結合律（`x → c_1cos θ`、`y → −(s_1c_2)`、`t → s_1c_2`）を右辺から左辺へ
      _ = (P.const.c1 * Real.cos θ - P.const.s1 * P.const.c2) + P.const.s1 * P.const.c2 := by
          rw [← sub_eq_add_neg]         -- `def_real_difference`（`y → c_1cos θ`、`z → s_1c_2`）を右辺から左辺へ
      _ = 0 + P.const.s1 * P.const.c2 := by rw [h]
                                        -- 仮定 `c_1cos θ − s_1c_2 = 0`
      _ = P.const.s1 * P.const.c2 + 0 := add_comm _ _
                                        -- ℝ の加法の交換律（`x → 0`、`y → s_1c_2`）
      _ = P.const.s1 * P.const.c2 := add_zero _
                                        -- ℝ の加法の単位元（`x → s_1c_2`）
  · intro h
    calc P.const.c1 * Real.cos θ - P.const.s1 * P.const.c2
        = P.const.c1 * Real.cos θ + -(P.const.s1 * P.const.c2) := sub_eq_add_neg _ _
                                        -- `def_real_difference`（`y → c_1cos θ`、`z → s_1c_2`）
      _ = P.const.s1 * P.const.c2 + -(P.const.s1 * P.const.c2) := by rw [h]
                                        -- 仮定 `c_1cos θ = s_1c_2`
      _ = 0 := add_neg_cancel _         -- ℝ の加法の逆元（`x → s_1c_2`）

/-- ℂ の積の結合律と可換律による並べ替え `a(bc) = b(ac)`。 -/
private theorem gamma2_complex_mul_left_comm (a b c : ℂ) : a * (b * c) = b * (a * c) := by
  rw [← complex_numbers_form_a_field_mul_assoc, complex_numbers_form_a_field_mul_comm a b,
    complex_numbers_form_a_field_mul_assoc]

/-- **人手証明 `gamma_2_theta_tilde_nonzero` の Step 1**: `a(θ) := i exp(iθ)(s_2^*)_ℂ` と
`b(θ) := (-i) exp(-iθ)((s_2^*)^{-1})_ℂ` について `a(θ)b(θ) = 1_ℂ`（人手の 13 行の鎖。`(s_2^*)^{-1}` は Step 0 の `s_2^* > 0` から定まる）。 -/
theorem gamma2_step1_a_mul_b (θ : ℝ) :
    (Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (P.const.s2star : ℂ)) *
      ((-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * ((P.const.s2star⁻¹ : ℝ) : ℂ)) = 1 := by
  have hs : P.const.s2star ≠ 0 := ne_of_gt P.s2star_pos   -- Step 0 の `s_2^* > 0`
  set e₁ := Complex.exp (Complex.I * (θ : ℂ))
  set e₂ := Complex.exp (-(Complex.I * (θ : ℂ)))
  set r : ℂ := (P.const.s2star : ℂ) * ((P.const.s2star⁻¹ : ℝ) : ℂ)
  calc (Complex.I * e₁ * (P.const.s2star : ℂ)) * ((-Complex.I) * e₂ * ((P.const.s2star⁻¹ : ℝ) : ℂ))
      = (Complex.I * (-Complex.I)) * (e₁ * e₂) * r := by
        simp only [r, complex_numbers_form_a_field_mul_assoc, complex_numbers_form_a_field_mul_comm, gamma2_complex_mul_left_comm]
                                                         -- ℂ の積の結合律と可換律（`complex_numbers_form_a_field`）
    _ = (Complex.I * ((-1) * Complex.I)) * (e₁ * e₂) * r := by
        rw [neg_one_mul]                                 -- `multiply_by_minus_one` の `-i := (-1_ℂ)i`
    _ = ((-1) * (Complex.I * Complex.I)) * (e₁ * e₂) * r := by
        rw [gamma2_complex_mul_left_comm Complex.I (-1) Complex.I]
                                                         -- ℂ の積の結合律と可換律（`complex_numbers_form_a_field`）
    _ = ((-1) * (-1)) * (e₁ * e₂) * r := by
        have hI : Complex.I * Complex.I = (-1 : ℂ) :=
          calc Complex.I * Complex.I
              = (⟨0, 1⟩ : ℂ) * (⟨0, 1⟩ : ℂ) := by rw [complex_I_eq_mk]
            _ = (⟨0 * 0 - 1 * 1, 0 * 1 + 1 * 0⟩ : ℂ) := complex_mk_mul_mk 0 1 0 1
            _ = (⟨-1, 0⟩ : ℂ) := by apply Complex.ext <;> norm_num
            _ = ((-1 : ℝ) : ℂ) := (complex_ofReal_eq_mk (-1)).symm
            _ = -1 := by rw [Complex.ofReal_neg, Complex.ofReal_one]
        rw [hI]                                          -- `definition_of_cc` の積で `(0,1)(0,1) = (-1,0)`
    _ = 1 * (e₁ * e₂) * r := by
        rw [show (-1 : ℂ) * (-1 : ℂ) = 1 by
          have h := complex_minus_one_mul_minus_one
          rwa [Complex.ofReal_neg, Complex.ofReal_one] at h]
                                                         -- `definition_of_cc` の積で `(-1,0)(-1,0) = (1,0)`
    _ = 1 * Complex.exp (Complex.I * (θ : ℂ) + -(Complex.I * (θ : ℂ))) * r := by
        rw [complex_scalar_exp_product]                  -- `scalar_exp_product` を `K = ℂ` で
    _ = 1 * Complex.exp 0 * r := by
        rw [complex_numbers_form_a_field_add_neg]        -- `iθ + (-iθ) = 0_ℂ`
    _ = 1 * 1 * r := by
        rw [complex_scalar_exp_zero]                     -- `scalar_exp_zero` を `K = ℂ` で
    _ = 1 * 1 * ((P.const.s2star * P.const.s2star⁻¹ : ℝ) : ℂ) := by
        simpa only [r] using congrArg (fun z : ℂ => 1 * 1 * z)
          (real_inclusion_mul P.const.s2star P.const.s2star⁻¹)
                                                        -- `real_inclusion_preserves_product`
    _ = 1 * 1 * ((1 : ℝ) : ℂ) := by
        rw [mul_inv_cancel₀ hs]                          -- `s_2^*(s_2^*)^{-1} = 1`
    _ = 1 * 1 * 1 := by
        rw [← complex_one_eq_ofReal_one]                -- `inclusion_rr_to_cc` の略記 `1_ℂ = (1)_ℂ`
    _ = 1 := by
        rw [complex_numbers_form_a_field_mul_one, complex_numbers_form_a_field_mul_one]
                                                         -- `1_ℂ` は積の単位元（`complex_numbers_form_a_field`）

/-- **人手証明 `gamma_2_theta_tilde_nonzero` の Step 1**（零点の必要条件）: `γ_2(θ) = 0_ℂ` なら
`c_1cos θ = s_1c_2` かつ `sin θ = 0`。人手の同値の鎖の左から右への向き（6 段）で、`w(θ)` の成分の鎖と、
`a(θ)w(θ) = 0_ℂ` から `w(θ) = 0_ℂ` への鎖（6 行）と、`-sin θ = 0` から `sin θ = 0` への鎖（3 行）を踏む。 -/
theorem gamma2_step1_zero (θ : ℝ) (h : gamma2 P.const θ = 0) :
    P.const.c1 * Real.cos θ = P.const.s1 * P.const.c2 ∧ Real.sin θ = 0 := by
  set a := Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (P.const.s2star : ℂ) with ha
  set b := (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * ((P.const.s2star⁻¹ : ℝ) : ℂ) with hb
  set w := (P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)
    with hw
  -- 人手の「したがって `a(θ) ≠ 0_ℂ` である」（`a(θ)b(θ) = 1_ℂ` の鎖の直後の段）。`a(θ) = 0_ℂ` と仮定した 3 行の鎖が
  -- `1_ℂ ≠ 0_ℂ` に反する。本文の証明はこの段を後で使わない（`w(θ) = 0_ℂ` への鎖は `b(θ)a(θ) = 1_ℂ` を直接使う）ので、
  -- 本文と同じく証明の中に置くだけで、後の段からは引かない。
  have _ha0 : a ≠ 0 := by
    intro ha0
    have h10 : (1 : ℂ) = 0 :=
      calc (1 : ℂ)
          = a * b := (gamma2_step1_a_mul_b P θ).symm   -- 直前の鎖
        _ = 0 * b := by rw [ha0]                       -- 仮定 `a(θ) = 0_ℂ`
        _ = 0 := complex_zero_times_is_zero _          -- `complex_zero_times_is_zero`
    exact complex_numbers_form_a_field_chain_one_ne_zero h10
  -- 1 段目: `γ_2(θ) = a(θ)w(θ)`（`def_gamma1_gamma2_of_theta` の定義式を積の結合律で括り直す）
  have haw : a * w = 0 := h
  -- 2 段目: `a(θ)w(θ) = 0_ℂ` から `w(θ) = 0_ℂ`（人手の 6 行）
  have hw0 : w = 0 :=
    calc w
        = 1 * w := (complex_numbers_form_a_field_one_mul w).symm
      _ = (b * a) * w := by rw [complex_numbers_form_a_field_mul_comm b a, gamma2_step1_a_mul_b P θ]
                                                       -- 逆元の鎖と積の可換律（`complex_numbers_form_a_field`）
      _ = b * (a * w) := complex_numbers_form_a_field_mul_assoc _ _ _
                                                       -- 積の結合律（`complex_numbers_form_a_field`）
      _ = b * 0 := by rw [haw]                         -- 仮定 `a(θ)w(θ) = 0_ℂ`
      _ = 0 * b := complex_numbers_form_a_field_mul_comm _ _
                                                       -- 積の可換律（`complex_numbers_form_a_field`）
      _ = 0 := complex_zero_times_is_zero _            -- `complex_zero_times_is_zero`
  -- 本文の `w(θ)` の成分を求める 4 行の鎖。零との積などは各成分の初等計算である。
  have hw_components : w =
      (⟨P.const.c1 * Real.cos θ - P.const.s1 * P.const.c2, -Real.sin θ⟩ : ℂ) := by
    calc w
        = (⟨P.const.c1, 0⟩ : ℂ) * ⟨Real.cos θ, 0⟩ +
            (⟨-1, 0⟩ : ℂ) * ((⟨0, 1⟩ : ℂ) * ⟨Real.sin θ, 0⟩) +
            (⟨-1, 0⟩ : ℂ) * (⟨P.const.s1, 0⟩ * ⟨P.const.c2, 0⟩) := by
          simp only [hw, complex_sub_eq_add_neg, complex_neg_eq_ofReal_neg_one_mul,
            complex_ofReal_eq_mk]
          rfl
          -- 1 行目: `w`、複素数の差・符号反転、実数の包含、虚数単位の定義
      _ = (⟨P.const.c1 * Real.cos θ, 0⟩ : ℂ) +
            (⟨-1, 0⟩ : ℂ) * ⟨0, Real.sin θ⟩ +
            (⟨-1, 0⟩ : ℂ) * ⟨P.const.s1 * P.const.c2, 0⟩ := by
          rw [complex_mk_mul_mk, complex_mk_mul_mk, complex_mk_mul_mk]
          simp only [real_zero_times_is_zero, real_times_zero_is_zero, real_minus_zero_is_self,
            zero_add, add_zero, one_mul, complex_mk_mul_mk]
          -- 2 行目: `definition_of_cc` の積を三か所に適用
      _ = (⟨P.const.c1 * Real.cos θ, 0⟩ : ℂ) +
            ⟨0, -Real.sin θ⟩ + ⟨-(P.const.s1 * P.const.c2), 0⟩ := by
          rw [complex_mk_mul_mk, complex_mk_mul_mk]
          simp only [real_zero_times_is_zero, real_times_zero_is_zero, real_minus_zero_is_self,
            add_zero, real_minus_one_times_is_negation]
          -- 3 行目: `definition_of_cc` の積を二か所に適用
      _ = ⟨P.const.c1 * Real.cos θ - P.const.s1 * P.const.c2, -Real.sin θ⟩ := by
          rw [complex_mk_add_mk, complex_mk_add_mk]
          simp only [zero_add, add_zero, sub_eq_add_neg]
          -- 4 行目: `definition_of_cc` の和
  -- 3 段目と 4 段目: `w(θ)` の成分 `(c_1cos θ − s_1c_2, −sin θ)` が `(0, 0)` に等しく、成分ごとに等しい
  have hre : P.const.c1 * Real.cos θ - P.const.s1 * P.const.c2 = 0 := by
    have := congrArg Complex.re (hw_components.symm.trans hw0)
    exact this
  have him : -Real.sin θ = 0 := by
    have := congrArg Complex.im (hw_components.symm.trans hw0)
    exact this
  -- 5 段目: 第 1 式を `c_1cos θ = s_1c_2` へ（`gamma2_step1_first_equation_iff` の前者から後者への向き）
  refine ⟨(gamma2_step1_first_equation_iff P θ).1 hre, ?_⟩
  -- 6 段目: 第 2 式を `sin θ = 0` へ（人手の 3 行）
  calc Real.sin θ
      = -(-Real.sin θ) := (real_double_negation _).symm  -- `real_double_negation`（`a → sin θ`）を右辺から左辺へ
    _ = -0 := by rw [him]                                -- 仮定 `-sin θ = 0`
    _ = 0 := real_negation_of_zero_is_zero               -- `real_negation_of_zero_is_zero`

/-- **人手証明 `gamma_2_theta_tilde_nonzero`**: `γ_2(θ~_μ) ≠ 0`（`μ ∈ ℤ` 全体で成り立つ）。 -/
theorem gamma2_thetaTilde_ne_zero {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    gamma2 P.const (thetaTilde M μ) ≠ 0 := by
  intro h
  -- Step 1: `γ_2(θ~_μ) = 0` なら `c_1 cos θ~_μ = s_1c_2` かつ `sin θ~_μ = 0`
  obtain ⟨hstep1, hsin⟩ := gamma2_step1_zero P (thetaTilde M μ) h
  · -- Step 2 + Step 3: `cos θ~_μ = -1`
    have hcosval := cos_thetaTilde_eq_neg_one_of_sin_eq_zero hM μ hsin
    -- Step 4: `s_1c_2` の鎖
    have hchain : P.const.s1 * P.const.c2 = -P.const.c1 :=
      calc P.const.s1 * P.const.c2
          = P.const.c1 * Real.cos (thetaTilde M μ) := hstep1.symm
                                                  -- Step 1 の連立条件の第 1 式
        _ = P.const.c1 * (-1) := by rw [hcosval]  -- Step 3 の `cos θ~_μ = -1`
        _ = (-1) * P.const.c1 := mul_comm _ _     -- ℝ の乗法の可換律（`set_and_algebra_notation`）
        _ = -P.const.c1 := real_minus_one_times_is_negation _
                                                  -- `real_minus_one_times_is_negation`（`a → c_1`）
    -- Step 4: 矛盾の鎖 `0 < s_1c_2 = -c_1 < 0`
    have hlt : (0 : ℝ) < 0 :=
      calc (0 : ℝ)
          < P.const.s1 * P.const.c2 := real_product_of_positives_is_positive _ _ P.s1_pos P.c2_pos
                                                  -- Step 0 の `s_1 > 0`、`c_2 > 0` と正数の積
                                                  -- `real_product_of_positives_is_positive`
        _ = -P.const.c1 := hchain                 -- 直前の鎖
        _ < 0 := real_negation_of_positive_is_negative _ P.c1_pos          -- Step 0 の `c_1 > 0`
    exact lt_irrefl 0 hlt

/-- `γ_2(-θ~_μ) ≠ 0`（人手 `relation_of_gamma_2_theta_tilde` の負角の非零性）。
仮定 `γ_2(-θ~_μ)=0` の下で、成分表示から `γ_2(θ~_μ)=0` へ至る人手の鎖を辿る。 -/
theorem gamma2_neg_thetaTilde_ne_zero {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    gamma2 P.const (-thetaTilde M μ) ≠ 0 := by
  intro hzero
  let z : ℂ := gamma2 P.const (thetaTilde M μ)
  have hz : z = (⟨z.re, z.im⟩ : ℂ) := rfl
  have hchain : z = 0 :=
    calc z
        = (⟨z.re, z.im⟩ : ℂ) := hz
      _ = (⟨z.re, -(-z.im)⟩ : ℂ) := by rw [real_double_negation]
      _ = star (⟨z.re, -z.im⟩ : ℂ) := rfl
      _ = star (star (⟨z.re, z.im⟩ : ℂ)) := rfl
      _ = star (star z) := by rw [hz]
      _ = star (-gamma2 P.const (-thetaTilde M μ)) := by
          rw [conj_gamma2_eq_neg_gamma2_neg]
      _ = star (-(0 : ℂ)) := by rw [hzero]
      _ = star ((-1 : ℂ) * 0) := by rw [neg_one_mul]
      _ = star (0 : ℂ) := by rw [complex_times_zero_is_zero]
      _ = 0 := by simpa only [complex_zero_eq_ofReal_zero] using
          (complex_conjugate_of_real_inclusion (0 : ℝ))
  exact gamma2_thetaTilde_ne_zero P hM μ hchain

end Ising2D
