/-
本文 `gamma_2_theta_integer_momentum_nonzero` の具体版。
零点の必要条件は本文の複素成分計算からこのファイル内で示す。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfPositiveIsNegative
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumIndexSet
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionGamma1Gamma2OfThetaTilde
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusOneTimesIsNegation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealDoubleNegation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMinusOneTimesMinusOneIsOneInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimRealSymmetricMatrixIsHermitian
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionFirstDualCouplingConstant
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPiIsPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesIAndNegativeITimesIInCC

namespace Ising2D

variable (P : IsingParam)

/-- **人手証明 `gamma_2_theta_integer_momentum_nonzero` の Step 1**: `c_1 cos θ − s_1c_2 = 0` と `c_1 cos θ = s_1c_2` の
同値を示す二つの鎖（同値の鎖の 5 行目の根拠）。本文の 8 行と 3 行に 1 段ずつ対応する。
ℝ の加法の単位元・逆元・交換律・結合律は `set_and_algebra_notation` の順序体の公理、差は `def_real_difference`。 -/
theorem gamma2_integer_step1_first_equation_iff (θ : ℝ) :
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

/-- **人手証明 `gamma_2_theta_integer_momentum_nonzero` の Step 1**: `a(θ) := i exp(iθ)(s_2^*)_ℂ` と
`b(θ) := (-i) exp(-iθ)((s_2^*)^{-1})_ℂ` について `a(θ)b(θ) = 1_ℂ`（本文の 13 行の鎖。`(s_2^*)^{-1}` は Step 0 の `s_2^* > 0` から定まる）。 -/
theorem gamma2_integer_step1_a_mul_b (θ : ℝ) :
    (Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (P.const.s2star : ℂ)) *
      ((-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * ((P.const.s2star⁻¹ : ℝ) : ℂ)) = 1 := by
  have hs : P.const.s2star ≠ 0 := ne_of_gt P.s2star_pos   -- Step 0 の `s_2^* > 0`
  set e₁ := Complex.exp (Complex.I * (θ : ℂ))
  set e₂ := Complex.exp (-(Complex.I * (θ : ℂ)))
  set r : ℂ := (P.const.s2star : ℂ) * ((P.const.s2star⁻¹ : ℝ) : ℂ)
  have swap_adjacent (x y z : ℂ) : x * (y * z) = y * (x * z) := by
    calc
      x * (y * z) = (x * y) * z := (complex_numbers_form_a_field_mul_assoc x y z).symm
      _ = (y * x) * z := by rw [complex_numbers_form_a_field_mul_comm x y]
      _ = y * (x * z) := complex_numbers_form_a_field_mul_assoc y x z
  have regroup (a b c d e f : ℂ) :
      (a * b * c) * (d * e * f) = (a * d) * (b * e) * (c * f) := by
    calc
      (a * b * c) * (d * e * f) = a * (b * (c * (d * (e * f)))) := by
        simp only [complex_numbers_form_a_field_mul_assoc]
      _ = a * (d * (b * (e * (c * f)))) := by
        rw [swap_adjacent c d (e * f)]
        rw [swap_adjacent b d (c * (e * f))]
        rw [swap_adjacent c e f]
      _ = (a * d) * (b * e) * (c * f) := by
        simp only [complex_numbers_form_a_field_mul_assoc]
  have hII : Complex.I * Complex.I = (-1 : ℂ) := by
    have h := complex_I_mul_I                            -- `i_times_i_is_minus_one_in_cc`
    rwa [Complex.ofReal_neg, Complex.ofReal_one] at h
  have hMinusOne : (-1 : ℂ) * (-1) = 1 := by
    have h := complex_minus_one_mul_minus_one
    rwa [Complex.ofReal_neg, Complex.ofReal_one] at h
  calc (Complex.I * e₁ * (P.const.s2star : ℂ)) * ((-Complex.I) * e₂ * ((P.const.s2star⁻¹ : ℝ) : ℂ))
      = (Complex.I * (-Complex.I)) * (e₁ * e₂) * r := by
        simpa only [r] using regroup Complex.I e₁ (P.const.s2star : ℂ)
          (-Complex.I) e₂ ((P.const.s2star⁻¹ : ℝ) : ℂ)
    _ = (Complex.I * ((-1) * Complex.I)) * (e₁ * e₂) * r := by
        rw [complex_neg_eq_ofReal_neg_one_mul Complex.I, Complex.ofReal_neg, Complex.ofReal_one]
                                                        -- `multiply_by_minus_one` の `-i := (-1_ℂ)i`
    _ = ((-1) * (Complex.I * Complex.I)) * (e₁ * e₂) * r := by
        rw [swap_adjacent Complex.I (-1 : ℂ) Complex.I]
    _ = ((-1) * (-1)) * (e₁ * e₂) * r := by
        rw [hII]
    _ = 1 * (e₁ * e₂) * r := by
        rw [hMinusOne]
    _ = 1 * Complex.exp (Complex.I * (θ : ℂ) + -(Complex.I * (θ : ℂ))) * r := by
        rw [complex_scalar_exp_product]                  -- `scalar_exp_product` を `K = ℂ` で
    _ = 1 * Complex.exp 0 * r := by
        rw [complex_numbers_form_a_field_add_neg]        -- `iθ + (-iθ) = 0_ℂ`
    _ = 1 * 1 * r := by
        rw [complex_scalar_exp_zero]                     -- `scalar_exp_zero` を `K = ℂ` で
    _ = 1 * 1 * ((P.const.s2star * P.const.s2star⁻¹ : ℝ) : ℂ) := by
        rw [← real_inclusion_mul]                         -- `real_inclusion_preserves_product`
    _ = 1 * 1 * ((1 : ℝ) : ℂ) := by
        rw [mul_inv_cancel₀ hs]                          -- `s_2^*(s_2^*)^{-1} = 1`
    _ = 1 * 1 * 1 := by
        rw [Complex.ofReal_one]                          -- `inclusion_rr_to_cc` の略記 `1_ℂ = (1)_ℂ`
    _ = 1 := by
        rw [complex_numbers_form_a_field_mul_one, complex_numbers_form_a_field_mul_one]
                                                       -- `1_ℂ` は積の単位元（`complex_numbers_form_a_field`）

/-- **人手証明 `gamma_2_theta_integer_momentum_nonzero` の Step 1**（零点の必要条件）: `γ_2(θ) = 0_ℂ` なら
`c_1cos θ = s_1c_2` かつ `sin θ = 0`。本文の同値の鎖の左から右への向き（6 段）で、`w(θ)` の成分の鎖と、
`a(θ)w(θ) = 0_ℂ` から `w(θ) = 0_ℂ` への鎖（6 行）と、`-sin θ = 0` から `sin θ = 0` への鎖（3 行）を踏む。 -/
theorem gamma2_integer_step1_zero (θ : ℝ) (h : gamma2 P.const θ = 0) :
    P.const.c1 * Real.cos θ = P.const.s1 * P.const.c2 ∧ Real.sin θ = 0 := by
  set a := Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (P.const.s2star : ℂ) with ha
  set b := (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * ((P.const.s2star⁻¹ : ℝ) : ℂ) with hb
  set w := (P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)
    with hw
  -- 1 段目: `γ_2(θ) = a(θ)w(θ)`（`def_gamma1_gamma2_of_theta` の定義式を積の結合律で括り直す）
  have haw : a * w = 0 := h
  -- 2 段目: `a(θ)w(θ) = 0_ℂ` から `w(θ) = 0_ℂ`（本文の 6 行）
  have hw0 : w = 0 :=
    calc w
        = 1 * w := (complex_numbers_form_a_field_one_mul w).symm
                                                       -- `1_ℂ` は積の単位元（`complex_numbers_form_a_field`）
      _ = (b * a) * w := by rw [complex_numbers_form_a_field_mul_comm b a, gamma2_integer_step1_a_mul_b P θ]
                                                       -- 逆元の鎖と積の可換律（`complex_numbers_form_a_field`）
      _ = b * (a * w) := complex_numbers_form_a_field_mul_assoc _ _ _
      _ = b * 0 := by rw [haw]                         -- 仮定 `a(θ)w(θ) = 0_ℂ`
      _ = 0 * b := complex_numbers_form_a_field_mul_comm _ _
      _ = 0 := complex_zero_times_is_zero _            -- `complex_zero_times_is_zero`
  -- 本文の四行の鎖: 複素数の差を和に直し、三つの積を成分ごとに計算する
  have hw_components :
      w = Complex.mk (P.const.c1 * Real.cos θ - P.const.s1 * P.const.c2) (-Real.sin θ) := by
    calc
      w = Complex.mk P.const.c1 0 * Complex.mk (Real.cos θ) 0
            + Complex.mk (-1) 0 * (Complex.mk 0 1 * Complex.mk (Real.sin θ) 0)
            + Complex.mk (-1) 0 * (Complex.mk P.const.s1 0 * Complex.mk P.const.c2 0) := by
          simp only [hw, complex_sub_eq_add_neg, complex_neg_eq_ofReal_neg_one_mul,
            complex_ofReal_eq_mk]
          rfl
      _ = Complex.mk (P.const.c1 * Real.cos θ) 0
            + Complex.mk (-1) 0 * Complex.mk 0 (Real.sin θ)
            + Complex.mk (-1) 0 * Complex.mk (P.const.s1 * P.const.c2) 0 := by
          rw [complex_mk_mul_mk, complex_mk_mul_mk, complex_mk_mul_mk]
          simp only [real_zero_times_is_zero, real_times_zero_is_zero, real_minus_zero_is_self,
            zero_add, add_zero, one_mul, complex_mk_mul_mk]
      _ = Complex.mk (P.const.c1 * Real.cos θ) 0
            + Complex.mk 0 (-Real.sin θ)
            + Complex.mk (-(P.const.s1 * P.const.c2)) 0 := by
          rw [complex_mk_mul_mk, complex_mk_mul_mk]
          simp only [real_zero_times_is_zero, real_times_zero_is_zero, real_minus_zero_is_self,
            add_zero, real_minus_one_times_is_negation]
      _ = Complex.mk (P.const.c1 * Real.cos θ - P.const.s1 * P.const.c2) (-Real.sin θ) := by
          rw [complex_mk_add_mk, complex_mk_add_mk]
          simp only [zero_add, add_zero, sub_eq_add_neg]
  -- 成分の鎖と `w(θ) = 0` から各成分が零である
  have hre : P.const.c1 * Real.cos θ - P.const.s1 * P.const.c2 = 0 := by
    have := congrArg Complex.re (hw_components.symm.trans hw0)
    exact this
  have him : -Real.sin θ = 0 := by
    have := congrArg Complex.im (hw_components.symm.trans hw0)
    exact this
  -- 5 段目: 第 1 式を `c_1cos θ = s_1c_2` へ（`gamma2_integer_step1_first_equation_iff` の前者から後者への向き）
  refine ⟨(gamma2_integer_step1_first_equation_iff P θ).1 hre, ?_⟩
  -- 6 段目: 第 2 式を `sin θ = 0` へ（本文の 3 行）
  calc Real.sin θ
      = -(-Real.sin θ) := (real_double_negation _).symm  -- `real_double_negation`（`a → sin θ`）を右辺から左辺へ
    _ = -0 := by rw [him]                                -- 仮定 `-sin θ = 0`
    _ = 0 := real_negation_of_zero_is_zero               -- `real_negation_of_zero_is_zero`


/-- 本文 Step 2・3: 零モード以外の整数運動量で `sin θμ = 0` なら `cos θμ = -1`。 -/
theorem cos_thetaInteger_eq_neg_one_of_sin_eq_zero
    (M : ℕ) (hM : 2 ≤ M) (μ : ℤ)
    (hμ : IntegerMomentumNonzeroIndex M μ)
    (hsin : Real.sin (thetaInteger M μ) = 0) :
    Real.cos (thetaInteger M μ) = -1 := by
  have hMR : (((inclusionNNtoZZ M : ℤ) : ℝ)) ≠ 0 := by
    rw [inclusionNNtoZZ_eq_natCast]
    exact Nat.cast_ne_zero.mpr (by omega)
  have hpi : Real.pi ≠ 0 := ne_of_gt pi_is_positive
  obtain ⟨k, hk⟩ : ∃ k : ℤ, thetaInteger M μ = (k : ℝ) * Real.pi :=
    imported_real_sin_eq_zero (thetaInteger M μ) hsin
                                -- `real_cos_sin_and_pi_used_without_proof` の正弦が 0 になる点
  have h2 : 2 * Real.pi * (μ : ℝ) / (((inclusionNNtoZZ M : ℤ) : ℝ)) =
      (k : ℝ) * Real.pi := hk
  have h3 : 2 * (μ : ℝ) / (((inclusionNNtoZZ M : ℤ) : ℝ)) = (k : ℝ) := by
    calc
      2 * (μ : ℝ) / (((inclusionNNtoZZ M : ℤ) : ℝ))
          = Real.pi * (2 * (μ : ℝ) / (((inclusionNNtoZZ M : ℤ) : ℝ))) / Real.pi :=
            (mul_div_cancel_left₀ _ hpi).symm
      _ = (2 * Real.pi * (μ : ℝ) / (((inclusionNNtoZZ M : ℤ) : ℝ))) / Real.pi := by
            rw [← mul_div_assoc, mul_left_comm, ← mul_assoc]
      _ = ((k : ℝ) * Real.pi) / Real.pi := by rw [h2]
      _ = (k : ℝ) := mul_div_cancel_right₀ (k : ℝ) hpi
  have h4 : 2 * (μ : ℝ) = (k : ℝ) * (((inclusionNNtoZZ M : ℤ) : ℝ)) :=
    (div_eq_iff hMR).1 h3
  have h4Z : 2 * μ = k * (M : ℤ) := by
    rw [← inclusionNNtoZZ_eq_natCast]
    refine Int.cast_injective (α := ℝ) ?_
    rw [inclusion_zz_to_rr_preserves_product, inclusion_zz_to_rr_preserves_product,
      show ((2 : ℤ) : ℝ) = 2 by norm_num]
    exact h4
  have hμ_bounds : 1 ≤ μ ∧ μ ≤ (M : ℤ) - 1 := hμ
  have hkodd : Odd k := by
    rcases Int.even_or_odd k with ⟨l, hl⟩ | hodd
    · have hmu : μ = l * (M : ℤ) := by
        rw [hl] at h4Z
        nlinarith [h4Z]
      by_cases hl0 : l ≤ 0
      · have hnonpos : l * (M : ℤ) ≤ 0 :=
          mul_nonpos_of_nonpos_of_nonneg hl0 (by omega)
        omega
      · have hl1 : 1 ≤ l := by omega
        have hM_le : (M : ℤ) ≤ l * (M : ℤ) := by
          have h := mul_le_mul_of_nonneg_right hl1 (show (0 : ℤ) ≤ M by omega)
          simpa only [one_mul] using h
        omega
    · exact hodd
  obtain ⟨l, hl⟩ := hkodd
  have hkcast : (k : ℝ) = 2 * (l : ℝ) + 1 := by
    calc (k : ℝ) = (((2 * l + 1 : ℤ)) : ℝ) := by rw [hl]
      _ = (((2 * l : ℤ)) : ℝ) + ((1 : ℤ) : ℝ) := inclusion_zz_to_rr_preserves_sum _ _
      _ = ((2 : ℤ) : ℝ) * (l : ℝ) + ((1 : ℤ) : ℝ) := by
        rw [inclusion_zz_to_rr_preserves_product]
      _ = ((2 : ℤ) : ℝ) * (l : ℝ) + 1 := by
        rw [inclusion_zz_to_rr_of_one_intCast]
      _ = (((1 + 1 : ℤ) : ℝ) * (l : ℝ)) + 1 := by norm_num
      _ = (((1 : ℤ) : ℝ) + ((1 : ℤ) : ℝ)) * (l : ℝ) + 1 := by
        rw [inclusion_zz_to_rr_preserves_sum 1 1]
      _ = (1 + 1 : ℝ) * (l : ℝ) + 1 := by
        rw [inclusion_zz_to_rr_of_one_intCast]
      _ = 2 * (l : ℝ) + 1 := by rw [← real_two_eq_one_add_one]
  calc
    Real.cos (thetaInteger M μ) = Real.cos ((k : ℝ) * Real.pi) := by rw [hk]
    _ = Real.cos ((2 * (l : ℝ) + 1) * Real.pi) := by rw [hkcast]
    _ = Real.cos (Real.pi + 2 * Real.pi * (l : ℝ)) := by congr 1; ring
    _ = Real.cos Real.pi := imported_real_cos_period Real.pi l
                                -- `real_cos_sin_and_pi_used_without_proof` の 2π 周期性（`θ → π`, `k → l`）
    _ = -1 := imported_real_cos_pi
                                -- `real_cos_sin_and_pi_used_without_proof` の 0 と π での値

/-- 本文 `gamma_2_theta_integer_momentum_nonzero`。 -/
theorem gamma2_thetaInteger_ne_zero
    (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) (μ : ℤ)
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    gamma2 P.const (thetaInteger M μ) ≠ 0 := by
  intro hzero
  obtain ⟨hreal, hsin⟩ := gamma2_integer_step1_zero P (thetaInteger M μ) hzero
  have hcos := cos_thetaInteger_eq_neg_one_of_sin_eq_zero M hM μ hμ hsin
  have hchain : P.const.s1 * P.const.c2 = -P.const.c1 := by
    calc
      P.const.s1 * P.const.c2
          = P.const.c1 * Real.cos (thetaInteger M μ) := hreal.symm
      _ = P.const.c1 * (-1) := by rw [hcos]
      _ = (-1) * P.const.c1 := mul_comm _ _
      _ = -P.const.c1 := real_minus_one_times_is_negation _
  have hc1_pos : 0 < P.const.c1 :=
    (indexedHyperbolicAbbreviations_pos P.K1_pos P.K2_pos
      (first_dual_coupling_constant_pos P.K1_pos) P.K2star_pos).1
  have hc2_pos : 0 < P.const.c2 :=
    (indexedHyperbolicAbbreviations_pos P.K1_pos P.K2_pos
      (first_dual_coupling_constant_pos P.K1_pos) P.K2star_pos).2.2.2.2.1
  have hlt : (0 : ℝ) < 0 := by
    calc
      (0 : ℝ) < P.const.s1 * P.const.c2 :=
          real_product_of_positives_is_positive _ _ P.s1_pos hc2_pos  -- `real_product_of_positives_is_positive`
      _ = -P.const.c1 := hchain
      _ < 0 := real_negation_of_positive_is_negative _ hc1_pos
  exact lt_irrefl 0 hlt

end Ising2D
