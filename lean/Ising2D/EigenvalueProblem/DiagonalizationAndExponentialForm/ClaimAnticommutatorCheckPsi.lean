/-
# `ψ̌` の反交換関係（半整数運動量の CAR）

対応する人手証明のラベル: `anticommutator_of_check_psi`
（`structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
`evenfermi_003_claim_anticommutator`）

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 準備（`ψ̌_λ^† = u^-_λ Ž_λ + h Y̌_λ`、`ψ̌_λ = u^+_λ Ž_λ + h Y̌_λ`） | `checkPsiDag`・`checkPsi` の定義（`checkP`・`checkPPlus`・`checkQ`） |
| 準備 1（`[Y̌_μ, Ž_ν]₊ = O`） | `acomm_checkY_checkZ` |
| 準備 2（係数を残した展開） | `acomm_checkZY_lincomb` |
| 準備 3（`δ = 0` の場合） | `checkPsi_car` の場合分けの `δ = 0` の枝 |
| 準備 4・5（`ν = M+1-μ` の場合の係数） | `checkQ_mul_checkQ`・`checkP_mul_checkP_conj`・`checkP_mul_checkPPlus_conj` と、`checkPsi_car` の `hdd`・`hpp`・`hdp` |
| 第 1 式・第 3 式・第 2 式 | `checkPsi_car` の 3 つの成分 |

準備 5 の `checkP_mul_checkP_conj` は `d_μ^{-1}d_ν^{-1}` を準備 4 の逆元の一意性から求め、
`ρρ` と打ち消す。`checkQ_mul_checkQ` も `t^{-1}t^{-1}=(tt)^{-1}` を通る。
交差係数 `u^-_μ u^+_ν` は `(-ρ)d_μ^{-1} · ρd_ν^{-1}` から直接求める。
`u^+_μ u^+_ν` も本文の逆元の鎖を独立に通って求める。

係数は `r_μ = |γ_2(θ̃_μ)|`（非負実数）で、`relation_of_gamma_2_theta_tilde` (2) の `ab = (-r^2)_ℂ` と
`checkR_conj`（`r_{M+1-μ} = r_μ`）は無条件に成り立つので、平方根の分枝についての仮定は現れない。

## 仮定として受け取るもの（人手の前置きが `def_check_fermi` から引くもの）

人手の前置きは「`r_λ > 0` は `def_check_fermi` の前置き」「`def_check_fermi` の後段により `t ≠ 0_ℂ`、`d_λ ≠ 0_ℂ`」と書く。
本ファイルはこの二つを仮定で受け取る。
* `hr : 0 < checkR K M μ`（`r_μ > 0`）。準備 5 の「`r ≠ 0_ℝ` より `ρ ≠ 0_ℂ`」に使う。
* `ht : (2 : ℂ) * sqrtM M ≠ 0`（`t = 2_ℂ σ ≠ 0_ℂ`）。準備 5 の「`t ≠ 0_ℂ`」に使う。
`d_λ ≠ 0_ℂ` は人手では商 `u^∓_λ = (∓ρ_λ) d_λ^{-1}` が定まるために要るが、Lean の割り算は分母 `0` でも値を返すので、
仮定として受け取らない（準備 5 の `d_μ d_ν ≠ 0_ℂ` は人手と同じく `ρ ≠ 0_ℂ` と `t ≠ 0_ℂ` から出る）。
無条件の形（`checkPsi_car'`、`ClaimCheckFermiActionsUnconditional.lean`）は、`def_check_fermi` の具体版
`checkFermi_r_pos`・`checkFermi_u_d_ne_zero`（`ClaimCommutationVPlusCheckPsi.lean`）でこの二つを埋める。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionCheckFermi
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimAnticommutatorCheckZY
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixPlusMatrixAndRightZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleOfZeroMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfComplexNumberIsProduct

namespace Ising2D

variable {M : ℕ}

/-- `Mat(2^M, ℂ)` について、人手の零行列のスカラー倍を番号付けした成分で使う。 -/
private theorem scalar_smul_zero_tensorPow {M : ℕ} (a : ℂ) : a • (0 : TensorPow M) = 0 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  refine ((tensorPow_entries_by_kronecker_numbering M n hord σ hσ).1 _ _).2 fun i k => ?_
  calc (a • (0 : TensorPow M)) (σ i) (σ k)
      = a * (0 : ℂ) := by rw [tensorPow_smul_apply, tensorPow_zero_apply]
    _ = (a • (0 : Matrix (Fin n) (Fin n) ℂ)) i k := by
        rw [matrix_smul_apply, matrix_zero_apply]
    _ = (0 : Matrix (Fin n) (Fin n) ℂ) i k := by rw [matrix_smul_zero_matrix a]
    _ = (0 : TensorPow M) (σ i) (σ k) := by rw [matrix_zero_apply, tensorPow_zero_apply]

/-- 準備 1: 行列和の可換律で `[Y̌_μ, Ž_ν]₊ = O` を得る。 -/
theorem acomm_checkY_checkZ (μ ν : ℤ) : acomm (checkY M μ) (checkZ M ν) = 0 := by
  calc
    acomm (checkY M μ) (checkZ M ν)
        = checkY M μ * checkZ M ν + checkZ M ν * checkY M μ := rfl
    _ = checkZ M ν * checkY M μ + checkY M μ * checkZ M ν := add_comm_tensorPow _ _
    _ = acomm (checkZ M ν) (checkY M μ) := rfl
    _ = 0 := acomm_checkZ_checkY ν μ

/-- 本文が引く複素体の逆元存在を、Lean の逆元の記法で使う。 -/
private theorem checkPsi_field_inverse (z : ℂ) (hz : z ≠ 0) :
    z * z⁻¹ = 1 ∧ z⁻¹ * z = 1 := by
  rcases z with ⟨a, b⟩
  obtain ⟨y, hy, hy'⟩ := complex_numbers_form_a_field_chain_exists_inv (⟨a, b⟩ : ℂ) hz
  let e : ℂ := ⟨a / (a ^ 2 + b ^ 2), -b / (a ^ 2 + b ^ 2)⟩
  have he := multiplicative_group_of_cc_chain_inverse a b hz
  have hye : y = e :=
    multiplicative_group_of_cc_chain_inverse_unique (⟨a, b⟩ : ℂ) y e
      ⟨hy, hy'⟩ ⟨he.1, he.2.1⟩
  have hcanonical : (⟨a, b⟩ : ℂ)⁻¹ = e := by
    rw [Complex.inv_def]
    apply Complex.ext
    · simp only [Complex.mul_re, Complex.conj_re, Complex.conj_im,
        Complex.ofReal_re, Complex.ofReal_im, Complex.normSq_mk,
        e, mul_zero, sub_zero, pow_two, div_eq_mul_inv]
    · simp only [Complex.mul_im, Complex.conj_re, Complex.conj_im,
        Complex.ofReal_re, Complex.ofReal_im, Complex.normSq_mk,
        e, mul_zero, zero_add, pow_two, div_eq_mul_inv]
  have hident : (⟨a, b⟩ : ℂ)⁻¹ = y :=
    hcanonical.trans hye.symm
  exact ⟨by rw [hident]; exact hy, by rw [hident]; exact hy'⟩

/-- 準備 4 (v)–(vii): 逆元の一意性から積の逆元を求める。 -/
private theorem checkPsi_inverse_product {z w : ℂ} (hz : z ≠ 0) (hw : w ≠ 0) :
    (z * w)⁻¹ = z⁻¹ * w⁻¹ := by
  have hzw : z * w ≠ 0 := multiplicative_group_of_cc_chain_mul_ne_zero z w hz hw
  have hleft : (z * w) * (z⁻¹ * w⁻¹) = 1 := calc
    (z * w) * (z⁻¹ * w⁻¹)
        = (z * z⁻¹) * (w * w⁻¹) := by
            calc (z * w) * (z⁻¹ * w⁻¹)
                = z * (w * (z⁻¹ * w⁻¹)) := complex_numbers_form_a_field_mul_assoc _ _ _
              _ = z * ((w * z⁻¹) * w⁻¹) := by
                    rw [← complex_numbers_form_a_field_mul_assoc w z⁻¹ w⁻¹]
              _ = z * ((z⁻¹ * w) * w⁻¹) := by
                    rw [complex_numbers_form_a_field_mul_comm w z⁻¹]
              _ = (z * z⁻¹) * (w * w⁻¹) := by
                    rw [complex_numbers_form_a_field_mul_assoc z⁻¹ w w⁻¹,
                      ← complex_numbers_form_a_field_mul_assoc z z⁻¹ (w * w⁻¹)]
      _ = 1 * 1 := by rw [(checkPsi_field_inverse z hz).1, (checkPsi_field_inverse w hw).1]
      _ = 1 := complex_numbers_form_a_field_one_mul 1
  exact multiplicative_group_of_cc_chain_inverse_unique (z * w) (z * w)⁻¹ (z⁻¹ * w⁻¹)
    ⟨(checkPsi_field_inverse _ hzw).1, (checkPsi_field_inverse _ hzw).2⟩
    ⟨hleft, by rw [complex_numbers_form_a_field_mul_comm]; exact hleft⟩

/-- 準備 4 (vi)–(viii): 符号反転した数の逆元を求める。 -/
private theorem checkPsi_inverse_neg {z : ℂ} (hz : z ≠ 0) : (-z)⁻¹ = -(z⁻¹) := by
  have hnz : -z ≠ 0 := by
    intro h0
    apply hz
    have := congrArg Neg.neg h0
    simpa only [complex_double_negation, neg_zero] using this
  have hleft : (-z) * (-(z⁻¹)) = 1 := calc
    (-z) * (-(z⁻¹)) = -(z * (-(z⁻¹))) := neg_mul_eq_neg_mul_complex z (-(z⁻¹))
    _ = -(-(z * z⁻¹)) := by rw [mul_neg_eq_neg_mul_complex]
    _ = z * z⁻¹ := complex_double_negation _
    _ = 1 := (checkPsi_field_inverse z hz).1
  exact multiplicative_group_of_cc_chain_inverse_unique (-z) (-z)⁻¹ (-(z⁻¹))
    ⟨(checkPsi_field_inverse _ hnz).1, (checkPsi_field_inverse _ hnz).2⟩
    ⟨hleft, by rw [complex_numbers_form_a_field_mul_comm]; exact hleft⟩

/-- 準備 5 で繰り返す四因子の並べ替え。 -/
private theorem checkPsi_reorder_four (a b c d : ℂ) : (a * b) * (c * d) = (a * c) * (b * d) := calc
  (a * b) * (c * d) = a * (b * (c * d)) := complex_numbers_form_a_field_mul_assoc _ _ _
  _ = a * ((b * c) * d) := by rw [← complex_numbers_form_a_field_mul_assoc b c d]
  _ = a * ((c * b) * d) := by rw [complex_numbers_form_a_field_mul_comm b c]
  _ = a * (c * (b * d)) := by rw [complex_numbers_form_a_field_mul_assoc c b d]
  _ = (a * c) * (b * d) := (complex_numbers_form_a_field_mul_assoc _ _ _).symm

/-- 準備 4 (iv) の符号二つの積。 -/
private theorem checkPsi_neg_mul_neg (z w : ℂ) : (-z) * (-w) = z * w := calc
  (-z) * (-w) = -(z * (-w)) := neg_mul_eq_neg_mul_complex z (-w)
  _ = -(-(z * w)) := by rw [mul_neg_eq_neg_mul_complex]
  _ = z * w := complex_double_negation _

/-- 準備 5 の `tt=4M`: 積の並べ替え、実数包含、平方根の二乗。 -/
private theorem checkPsi_t_sq (M : ℕ) :
    ((2 : ℂ) * sqrtM M) * (2 * sqrtM M) = 4 * (M : ℂ) := calc
  ((2 : ℂ) * sqrtM M) * (2 * sqrtM M)
      = (2 * 2) * (sqrtM M * sqrtM M) := checkPsi_reorder_four _ _ _ _
  _ = ((((2 : ℝ) * 2 : ℝ) : ℂ)) *
        (((Real.sqrt M * Real.sqrt M : ℝ) : ℂ)) := by
          exact congrArg₂ (· * ·) (real_inclusion_mul (2 : ℝ) 2)
            (real_inclusion_mul (Real.sqrt M) (Real.sqrt M))
  _ = (((4 : ℝ) : ℂ)) * (((Real.sqrt M * Real.sqrt M : ℝ) : ℂ)) := by norm_num
  _ = (((4 : ℝ) : ℂ)) * (((Real.sqrt M ^ 2 : ℝ) : ℂ)) := by
        rw [square_of_real_number_is_product]
  _ = (((4 : ℝ) : ℂ)) * ((M : ℝ) : ℂ) := by
        rw [(real_sqrt_nonneg_and_sq _ (Nat.cast_nonneg M)).2]
  _ = 4 * (M : ℂ) := by norm_num

/-- 準備 5 の `a_μb_μ = -(ρ_μρ_μ)`。実数の平方を積へ戻してから包含を使う。 -/
private theorem checkPsi_gamma2_product (K : IsingConst) (M : ℕ) (μ : ℤ) :
    gamma2 K (thetaTilde M μ) * gamma2 K (-thetaTilde M μ) =
      -(((checkR K M μ : ℝ) : ℂ) * ((checkR K M μ : ℝ) : ℂ)) :=
  calc
    gamma2 K (thetaTilde M μ) * gamma2 K (-thetaTilde M μ)
        = ((-(absGamma2 K (thetaTilde M μ) ^ 2) : ℝ) : ℂ) :=
            gamma2_mul_gamma2_neg_eq_neg_absSq K (thetaTilde M μ)
    _ = ((-(checkR K M μ ^ 2) : ℝ) : ℂ) := rfl
    _ = ((-((checkR K M μ : ℝ) * checkR K M μ) : ℝ) : ℂ) := by
          rw [square_of_real_number_is_product]
    _ = (-1 : ℂ) * (((checkR K M μ : ℝ) * checkR K M μ : ℝ) : ℂ) := by
          rw [show (-1 : ℂ) = (⟨-1, 0⟩ : ℂ) by
            apply Complex.ext <;> norm_num]
          simp only [complex_ofReal_eq_mk, complex_mk_mul_mk,
            mul_zero, zero_mul, sub_zero, neg_one_mul, add_zero]
    _ = -((((checkR K M μ : ℝ) * checkR K M μ : ℝ) : ℂ)) := by
          simpa only [Complex.ofReal_neg, complex_one_eq_ofReal_one.symm] using
            (complex_neg_eq_ofReal_neg_one_mul
              ((((checkR K M μ : ℝ) * checkR K M μ : ℝ) : ℂ))).symm
    _ = -(((checkR K M μ : ℝ) : ℂ) * ((checkR K M μ : ℝ) : ℂ)) := by
          rw [real_inclusion_mul]

/-! ## 準備 5: 係数についてのスカラー恒等式 -/

/-- **人手証明の準備 5 の係数**: `h h = 1/(4M)`。分母の非零性は `def_check_fermi` からの仮定で受け取る。 -/
theorem checkQ_mul_checkQ (ht : (2 : ℂ) * sqrtM M ≠ 0) : checkQ M * checkQ M = 1 / (4 * (M : ℂ)) := by
  have htt := checkPsi_t_sq M
  calc checkQ M * checkQ M
      = (1 * ((2 : ℂ) * sqrtM M)⁻¹) * (1 * ((2 : ℂ) * sqrtM M)⁻¹) := by
          rw [checkQ, complex_div_eq_mul_inv _ _ ht]
    _ = ((2 : ℂ) * sqrtM M)⁻¹ * ((2 : ℂ) * sqrtM M)⁻¹ :=
          congrArg₂ (· * ·) (complex_numbers_form_a_field_one_mul _)
            (complex_numbers_form_a_field_one_mul _)
    _ = (((2 : ℂ) * sqrtM M) * (2 * sqrtM M))⁻¹ :=
          (checkPsi_inverse_product ht ht).symm
    _ = (4 * (M : ℂ))⁻¹ := by rw [htt]
    _ = 1 / (4 * (M : ℂ)) := by rw [one_div]

/-- **人手証明の準備 5 の係数**: `u^-_μ u^-_{M+1-μ} = -1/(4M)`。

`b_{M+1-μ} = a_μ`（`gamma2_neg_thetaTilde_conj`）、`r_{M+1-μ} = r_μ`（`checkR_conj`）、
`a_μ b_μ = (-r_μ^2)_ℂ`（`relation_of_gamma_2_theta_tilde` (2)）の 3 つと、前置きの `r_μ > 0`（仮定 `hr`）・`t ≠ 0_ℂ`（仮定 `ht`）を使う。
人手の「`r ≠ 0_ℝ` より `ρ = (r, 0_ℝ) ≠ 0_ℂ`」が `hρ` である。
`a_μ, b_μ ≠ 0_ℂ`（`hga`・`hgb`）は、人手の `d_μ d_ν = -((tt)(ρρ)) ≠ 0_ℂ` の `b_μ b_ν = -(ρρ)` と同じく、`a_μ b_μ = -(ρ_μ)^2 ≠ 0_ℂ` から出す。 -/
theorem checkP_mul_checkP_conj (K : IsingConst) (hM : M ≠ 0) {μ : ℤ}
    (hr : 0 < checkR K M μ) (ht : (2 : ℂ) * sqrtM M ≠ 0) :
    checkP K M μ * checkP K M ((M : ℤ) + 1 - μ) = -(1 / (4 * (M : ℂ))) := by
  have hρ : ((checkR K M μ : ℝ) : ℂ) ≠ 0 := by
    intro h0
    have hRe := congrArg Complex.re h0
    have hr0 : checkR K M μ = 0 := by
      simpa only [complex_ofReal_eq_mk, complex_re_mk, Complex.zero_re] using hRe
    exact hr.ne' hr0
                                                            -- `ρ=(r,0)` の第1成分と `r>0`
  have hρρ : (((checkR K M μ : ℝ) : ℂ) * ((checkR K M μ : ℝ) : ℂ)) ≠ 0 :=
    multiplicative_group_of_cc_chain_mul_ne_zero _ _ hρ hρ
  have hab : gamma2 K (thetaTilde M μ) * gamma2 K (-thetaTilde M μ)
      = -(((checkR K M μ : ℝ) : ℂ) * ((checkR K M μ : ℝ) : ℂ)) :=
    checkPsi_gamma2_product K M μ
  have hprod : gamma2 K (thetaTilde M μ) * gamma2 K (-thetaTilde M μ) ≠ 0 := by
    rw [hab]
    exact neg_ne_zero.mpr hρρ
  have hga : gamma2 K (thetaTilde M μ) ≠ 0 := by
    intro ha
    apply hprod
    rw [ha, complex_zero_times_is_zero]
  have hgb : gamma2 K (-thetaTilde M μ) ≠ 0 := by
    intro hb
    apply hprod
    rw [hb, complex_times_zero_is_zero]
  set ρ : ℂ := ((checkR K M μ : ℝ) : ℂ)
  set t : ℂ := 2 * sqrtM M
  set a : ℂ := gamma2 K (thetaTilde M μ)
  set b : ℂ := gamma2 K (-thetaTilde M μ)
  have hbb : b * a = -(ρ * ρ) := calc
    b * a = a * b := complex_numbers_form_a_field_mul_comm b a
    _ = -(ρ * ρ) := hab
  have htt : t * t = 4 * (M : ℂ) := checkPsi_t_sq M
  have httne : t * t ≠ 0 := multiplicative_group_of_cc_chain_mul_ne_zero _ _ ht ht
  have hboth : (t * t) * (ρ * ρ) ≠ 0 :=
    multiplicative_group_of_cc_chain_mul_ne_zero _ _ httne hρρ
  have hdprod : (t * b) * (t * a) = -((t * t) * (ρ * ρ)) := calc
    (t * b) * (t * a) = (t * t) * (b * a) := checkPsi_reorder_four _ _ _ _
    _ = (t * t) * (-(ρ * ρ)) := by rw [hbb]
    _ = -((t * t) * (ρ * ρ)) := mul_neg_eq_neg_mul_complex _ _
  have htb : t * b ≠ 0 := multiplicative_group_of_cc_chain_mul_ne_zero _ _ ht hgb
  have hta : t * a ≠ 0 := multiplicative_group_of_cc_chain_mul_ne_zero _ _ ht hga
  have hinvDen : (t * b)⁻¹ * (t * a)⁻¹ = -((t * t)⁻¹ * (ρ * ρ)⁻¹) := calc
    (t * b)⁻¹ * (t * a)⁻¹ = ((t * b) * (t * a))⁻¹ := (checkPsi_inverse_product htb hta).symm
    _ = (-((t * t) * (ρ * ρ)))⁻¹ := by rw [hdprod]
    _ = -(((t * t) * (ρ * ρ))⁻¹) := checkPsi_inverse_neg hboth
    _ = -((t * t)⁻¹ * (ρ * ρ)⁻¹) := by rw [checkPsi_inverse_product httne hρρ]
  calc checkP K M μ * checkP K M ((M : ℤ) + 1 - μ)
      = ((-ρ) * (t * b)⁻¹) * ((-ρ) * (t * a)⁻¹) := by
          rw [checkP, checkP, gamma2_neg_thetaTilde_conj K hM μ,
            checkR_conj K hM μ, complex_div_eq_mul_inv _ _ htb,
            complex_div_eq_mul_inv _ _ hta]
    _ = ((-ρ) * (-ρ)) * ((t * b)⁻¹ * (t * a)⁻¹) := checkPsi_reorder_four _ _ _ _
    _ = (ρ * ρ) * ((t * b)⁻¹ * (t * a)⁻¹) := by rw [checkPsi_neg_mul_neg]
    _ = (ρ * ρ) * (-((t * t)⁻¹ * (ρ * ρ)⁻¹)) := by rw [hinvDen]
    _ = -((ρ * ρ) * ((t * t)⁻¹ * (ρ * ρ)⁻¹)) := mul_neg_eq_neg_mul_complex _ _
    _ = -((t * t)⁻¹ * ((ρ * ρ) * (ρ * ρ)⁻¹)) := by
          rw [← complex_numbers_form_a_field_mul_assoc (ρ * ρ) (t * t)⁻¹ (ρ * ρ)⁻¹,
            complex_numbers_form_a_field_mul_comm (ρ * ρ) (t * t)⁻¹,
            complex_numbers_form_a_field_mul_assoc (t * t)⁻¹ (ρ * ρ) (ρ * ρ)⁻¹]
    _ = -((t * t)⁻¹ * 1) := by rw [(checkPsi_field_inverse _ hρρ).1]
    _ = -((t * t)⁻¹) := by rw [complex_numbers_form_a_field_mul_one]
    _ = -(1 / (4 * (M : ℂ))) := by rw [htt, one_div]

/-- 準備 5 の `u⁺_μu⁺_ν`: 本文と同じ逆元の鎖から独立に求める。 -/
private theorem checkPPlus_mul_checkPPlus_conj (K : IsingConst) (hM : M ≠ 0) {μ : ℤ}
    (hr : 0 < checkR K M μ) (ht : (2 : ℂ) * sqrtM M ≠ 0) :
    checkPPlus K M μ * checkPPlus K M ((M : ℤ) + 1 - μ) = -(1 / (4 * (M : ℂ))) := by
  have hρ : ((checkR K M μ : ℝ) : ℂ) ≠ 0 := by
    intro h0
    have hRe := congrArg Complex.re h0
    have hr0 : checkR K M μ = 0 := by
      simpa only [complex_ofReal_eq_mk, complex_re_mk, Complex.zero_re] using hRe
    exact hr.ne' hr0
                                                            -- `ρ=(r,0)` の第1成分と `r>0`
  have hρρ : (((checkR K M μ : ℝ) : ℂ) * ((checkR K M μ : ℝ) : ℂ)) ≠ 0 :=
    multiplicative_group_of_cc_chain_mul_ne_zero _ _ hρ hρ
  have hab : gamma2 K (thetaTilde M μ) * gamma2 K (-thetaTilde M μ)
      = -(((checkR K M μ : ℝ) : ℂ) * ((checkR K M μ : ℝ) : ℂ)) :=
    checkPsi_gamma2_product K M μ
  have hprod : gamma2 K (thetaTilde M μ) * gamma2 K (-thetaTilde M μ) ≠ 0 := by
    rw [hab]
    exact neg_ne_zero.mpr hρρ
  have hga : gamma2 K (thetaTilde M μ) ≠ 0 := by
    intro ha
    apply hprod
    rw [ha, complex_zero_times_is_zero]
  have hgb : gamma2 K (-thetaTilde M μ) ≠ 0 := by
    intro hb
    apply hprod
    rw [hb, complex_times_zero_is_zero]
  set ρ : ℂ := ((checkR K M μ : ℝ) : ℂ)
  set t : ℂ := 2 * sqrtM M
  set a : ℂ := gamma2 K (thetaTilde M μ)
  set b : ℂ := gamma2 K (-thetaTilde M μ)
  have hbb : b * a = -(ρ * ρ) := calc
    b * a = a * b := complex_numbers_form_a_field_mul_comm b a
    _ = -(ρ * ρ) := hab
  have htt : t * t = 4 * (M : ℂ) := checkPsi_t_sq M
  have httne : t * t ≠ 0 := multiplicative_group_of_cc_chain_mul_ne_zero _ _ ht ht
  have hboth : (t * t) * (ρ * ρ) ≠ 0 :=
    multiplicative_group_of_cc_chain_mul_ne_zero _ _ httne hρρ
  have hdprod : (t * b) * (t * a) = -((t * t) * (ρ * ρ)) := calc
    (t * b) * (t * a) = (t * t) * (b * a) := checkPsi_reorder_four _ _ _ _
    _ = (t * t) * (-(ρ * ρ)) := by rw [hbb]
    _ = -((t * t) * (ρ * ρ)) := mul_neg_eq_neg_mul_complex _ _
  have htb : t * b ≠ 0 := multiplicative_group_of_cc_chain_mul_ne_zero _ _ ht hgb
  have hta : t * a ≠ 0 := multiplicative_group_of_cc_chain_mul_ne_zero _ _ ht hga
  have hinvDen : (t * b)⁻¹ * (t * a)⁻¹ = -((t * t)⁻¹ * (ρ * ρ)⁻¹) := calc
    (t * b)⁻¹ * (t * a)⁻¹ = ((t * b) * (t * a))⁻¹ := (checkPsi_inverse_product htb hta).symm
    _ = (-((t * t) * (ρ * ρ)))⁻¹ := by rw [hdprod]
    _ = -(((t * t) * (ρ * ρ))⁻¹) := checkPsi_inverse_neg hboth
    _ = -((t * t)⁻¹ * (ρ * ρ)⁻¹) := by rw [checkPsi_inverse_product httne hρρ]
  calc checkPPlus K M μ * checkPPlus K M ((M : ℤ) + 1 - μ)
      = (ρ * (t * b)⁻¹) * (ρ * (t * a)⁻¹) := by
          rw [checkPPlus, checkPPlus, gamma2_neg_thetaTilde_conj K hM μ,
            checkR_conj K hM μ, complex_div_eq_mul_inv _ _ htb,
            complex_div_eq_mul_inv _ _ hta]
    _ = (ρ * ρ) * ((t * b)⁻¹ * (t * a)⁻¹) := checkPsi_reorder_four _ _ _ _
    _ = (ρ * ρ) * (-((t * t)⁻¹ * (ρ * ρ)⁻¹)) := by rw [hinvDen]
    _ = -((ρ * ρ) * ((t * t)⁻¹ * (ρ * ρ)⁻¹)) := mul_neg_eq_neg_mul_complex _ _
    _ = -((t * t)⁻¹ * ((ρ * ρ) * (ρ * ρ)⁻¹)) := by
          rw [← complex_numbers_form_a_field_mul_assoc (ρ * ρ) (t * t)⁻¹ (ρ * ρ)⁻¹,
            complex_numbers_form_a_field_mul_comm (ρ * ρ) (t * t)⁻¹,
            complex_numbers_form_a_field_mul_assoc (t * t)⁻¹ (ρ * ρ) (ρ * ρ)⁻¹]
    _ = -((t * t)⁻¹ * 1) := by rw [(checkPsi_field_inverse _ hρρ).1]
    _ = -((t * t)⁻¹) := by rw [complex_numbers_form_a_field_mul_one]
    _ = -(1 / (4 * (M : ℂ))) := by rw [htt, one_div]

/-- 準備 5 の交差係数: `u⁺_μu⁺_ν` の鎖から符号を移す。 -/
private theorem checkP_mul_checkPPlus_conj (K : IsingConst) (hM : M ≠ 0) {μ : ℤ}
    (hr : 0 < checkR K M μ) (ht : (2 : ℂ) * sqrtM M ≠ 0) :
    checkP K M μ * checkPPlus K M ((M : ℤ) + 1 - μ)
      = (((2 : ℂ) * sqrtM M) * (2 * sqrtM M))⁻¹ := by
  set ρ : ℂ := ((checkR K M μ : ℝ) : ℂ)
  set t : ℂ := 2 * sqrtM M
  set a : ℂ := gamma2 K (thetaTilde M μ)
  set b : ℂ := gamma2 K (-thetaTilde M μ)
  have hρ : ρ ≠ 0 := by
    intro h0
    have hRe := congrArg Complex.re h0
    have hr0 : checkR K M μ = 0 := by
      simpa only [ρ, complex_ofReal_eq_mk, complex_re_mk, Complex.zero_re] using hRe
    exact hr.ne' hr0
  have hρρ : ρ * ρ ≠ 0 := multiplicative_group_of_cc_chain_mul_ne_zero _ _ hρ hρ
  have hab : a * b = -(ρ * ρ) := checkPsi_gamma2_product K M μ
  have hprod : a * b ≠ 0 := by
    rw [hab]
    exact neg_ne_zero.mpr hρρ
  have ha : a ≠ 0 := by
    intro h0
    apply hprod
    rw [h0, complex_zero_times_is_zero]
  have hb : b ≠ 0 := by
    intro h0
    apply hprod
    rw [h0, complex_times_zero_is_zero]
  have hba : b * a = -(ρ * ρ) := calc
    b * a = a * b := complex_numbers_form_a_field_mul_comm b a
    _ = -(ρ * ρ) := hab
  have htb : t * b ≠ 0 := multiplicative_group_of_cc_chain_mul_ne_zero _ _ ht hb
  have hta : t * a ≠ 0 := multiplicative_group_of_cc_chain_mul_ne_zero _ _ ht ha
  have hcore : (ρ * ρ) * ((t * b)⁻¹ * (t * a)⁻¹) = -((t * t)⁻¹) := calc
    (ρ * ρ) * ((t * b)⁻¹ * (t * a)⁻¹)
        = checkPPlus K M μ * checkPPlus K M ((M : ℤ) + 1 - μ) := by
          rw [checkPPlus, checkPPlus, gamma2_neg_thetaTilde_conj K hM μ,
            checkR_conj K hM μ, complex_div_eq_mul_inv _ _ htb,
            complex_div_eq_mul_inv _ _ hta]
          exact (checkPsi_reorder_four _ _ _ _).symm
    _ = -(1 / (4 * (M : ℂ))) := checkPPlus_mul_checkPPlus_conj K hM hr ht
    _ = -((t * t)⁻¹) := by rw [one_div, checkPsi_t_sq]
  calc checkP K M μ * checkPPlus K M ((M : ℤ) + 1 - μ)
      = ((-ρ) * (t * b)⁻¹) * (ρ * (t * a)⁻¹) := by
          rw [checkP, checkPPlus, gamma2_neg_thetaTilde_conj K hM μ,
            checkR_conj K hM μ, complex_div_eq_mul_inv _ _ htb,
            complex_div_eq_mul_inv _ _ hta]
    _ = ((-ρ) * ρ) * ((t * b)⁻¹ * (t * a)⁻¹) := checkPsi_reorder_four _ _ _ _
    _ = (-(ρ * ρ)) * ((t * b)⁻¹ * (t * a)⁻¹) := by rw [neg_mul_eq_neg_mul_complex]
    _ = -((ρ * ρ) * ((t * b)⁻¹ * (t * a)⁻¹)) :=
          neg_mul_eq_neg_mul_complex _ _
    _ = -(-((t * t)⁻¹)) := by rw [hcore]
    _ = (t * t)⁻¹ := complex_double_negation _

/-! ## 準備 2: 係数を残した展開 -/

/-- **人手証明の準備 2**: `μ, ν ∈ 𝓜̌`、`u, u', h ∈ ℂ` について
`[u Ž_μ + h Y̌_μ, u' Ž_ν + h Y̌_ν]₊ = ((u u' + h h) ω) I`（`ω = 2M δ_{ν,M+1-μ}`）。 -/
theorem acomm_checkZY_lincomb (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν) (u u' h : ℂ) :
    acomm (u • checkZ M μ + h • checkY M μ) (u' • checkZ M ν + h • checkY M ν)
      = ((u * u' + h * h) * (2 * (M : ℂ) * (if ν = (M : ℤ) + 1 - μ then 1 else 0)))
          • (1 : TensorPow M) := by
  set ω : ℂ := 2 * (M : ℂ) * (if ν = (M : ℤ) + 1 - μ then 1 else 0) with hω
  calc acomm (u • checkZ M μ + h • checkY M μ) (u' • checkZ M ν + h • checkY M ν)
      = acomm (∑ j : Fin 2, ![u, h] j • ![checkZ M μ, checkY M μ] j)
          (∑ k : Fin 2, ![u', h] k • ![checkZ M ν, checkY M ν] k) := by
        simp only [Fin.sum_univ_two, Matrix.cons_val_zero, Matrix.cons_val_one]
                                      -- `def_finite_sum_of_matrices` を 2 箇所へ同時適用
    _ = ∑ j : Fin 2, ∑ k : Fin 2, (![u, h] j * ![u', h] k)
          • acomm (![checkZ M μ, checkY M μ] j) (![checkZ M ν, checkY M ν] k) :=
        acomm_sum_smul _ _ _ _        -- `anticommutator_of_finite_sums_of_scalar_multiples`（`r = s = 2`）
    _ = ((u * u') • acomm (checkZ M μ) (checkZ M ν) + (u * h) • acomm (checkZ M μ) (checkY M ν))
          + ((h * u') • acomm (checkY M μ) (checkZ M ν) + (h * h) • acomm (checkY M μ) (checkY M ν)) := by
        simp only [Fin.sum_univ_two, Matrix.cons_val_zero, Matrix.cons_val_one]
                                      -- `def_finite_sum_of_matrices` を内側の 2 つと外側の 1 つへ同時適用
    _ = ((u * u') • (ω • (1 : TensorPow M)) + (u * h) • (0 : TensorPow M))
          + ((h * u') • acomm (checkY M μ) (checkZ M ν) + (h * h) • (ω • (1 : TensorPow M))) := by
        rw [acomm_checkZ_checkZ_of_mem hM hμ hν, acomm_checkZ_checkY μ ν,
          acomm_checkY_checkY_of_mem hM hμ hν]
                                      -- `anticommutator_of_check_Z_Y` を 3 箇所へ同時適用
    _ = ((u * u') • (ω • (1 : TensorPow M)) + (u * h) • (0 : TensorPow M))
          + ((h * u') • (0 : TensorPow M) + (h * h) • (ω • (1 : TensorPow M))) := by
        rw [acomm_checkY_checkZ μ ν]  -- 準備 1
    _ = ((u * u') • (ω • (1 : TensorPow M)) + 0) + (0 + (h * h) • (ω • (1 : TensorPow M))) := by
        rw [scalar_smul_zero_tensorPow, scalar_smul_zero_tensorPow]
                                      -- `scalar_multiple_of_zero_matrix` を 2 箇所へ同時適用
    _ = (u * u') • (ω • (1 : TensorPow M)) + (0 + (h * h) • (ω • (1 : TensorPow M))) := by
        rw [matrix_add_zero_matrix_tensorPow]        -- `matrix_plus_zero_matrix`
    _ = (u * u') • (ω • (1 : TensorPow M)) + (h * h) • (ω • (1 : TensorPow M)) := by
        rw [zero_matrix_plus_matrix_tensorPow]       -- `zero_matrix_plus_matrix`
    _ = ((u * u') * ω) • (1 : TensorPow M) + ((h * h) * ω) • (1 : TensorPow M) := by
        rw [scalar_multiple_is_associative_tensorPow, scalar_multiple_is_associative_tensorPow]
                                      -- `scalar_multiple_is_associative` を 2 箇所へ同時適用
    _ = ((u * u') * ω + (h * h) * ω) • (1 : TensorPow M) := by
        let c : Fin 2 → ℂ := ![(u * u') * ω, (h * h) * ω]
        have hc := finite_sum_smul_one_tensorPow 1 c (1 : TensorPow M)
        simpa [c, Fin.sum_univ_two] using hc
                                      -- `finite_sum_of_scalar_multiples_of_one_matrix`（`r = 2`）
    _ = ((u * u' + h * h) * ω) • (1 : TensorPow M) := by
        rw [complex_numbers_form_a_field_add_mul] -- ℂ の分配法則

/-! ## CAR（原文 `anticommutator_of_check_psi`） -/

/-- **原文 `anticommutator_of_check_psi` の 3 式**。
仮定 `hr`（`r_μ > 0`）と `ht`（`t ≠ 0_ℂ`）は、人手の前置きが `def_check_fermi` の前置きと後段から引くものである。 -/
theorem checkPsi_car (K : IsingConst) (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν)
    (hr : 0 < checkR K M μ) (ht : (2 : ℂ) * sqrtM M ≠ 0) :
    acomm (checkPsiDag K M μ) (checkPsiDag K M ν) = 0
      ∧ acomm (checkPsiDag K M μ) (checkPsi K M ν)
          = (if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0) • (1 : TensorPow M)
      ∧ acomm (checkPsi K M μ) (checkPsi K M ν) = 0 := by
  set δ : ℂ := if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0 with hδ
  -- 準備 3（`δ = 0`）と準備 5（`δ = 1`）: `(u^-_μ u^-_ν + h h) ω = 0`
  have hdd : (checkP K M μ * checkP K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ) = 0 := by
    by_cases h : ν = (M : ℤ) + 1 - μ
    · subst h
      rw [hδ, if_pos rfl, checkP_mul_checkP_conj K hM hr ht, checkQ_mul_checkQ ht]
      rw [neg_add_self_complex, complex_zero_times_is_zero]
    · rw [hδ, if_neg h, complex_times_zero_is_zero, complex_times_zero_is_zero]
  -- 準備 3 と準備 5: `(u^-_μ u^+_ν + h h) ω = δ`
  have hdp : (checkP K M μ * checkPPlus K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ) = δ := by
    by_cases h : ν = (M : ℤ) + 1 - μ
    · subst h
      set t : ℂ := 2 * sqrtM M
      have htt : t * t = 4 * (M : ℂ) := checkPsi_t_sq M
      have httne : t * t ≠ 0 := multiplicative_group_of_cc_chain_mul_ne_zero _ _ ht ht
      have hinv : 1 / (4 * (M : ℂ)) = (t * t)⁻¹ := by
        rw [one_div, htt]
      rw [hδ, if_pos rfl, checkP_mul_checkPPlus_conj K hM hr ht, checkQ_mul_checkQ ht]
      rw [hinv]
      calc ((t * t)⁻¹ + (t * t)⁻¹) * (2 * (M : ℂ) * 1)
          = ((1 * (t * t)⁻¹ + 1 * (t * t)⁻¹) * (2 * (M : ℂ) * 1)) :=
              congrArg (fun x : ℂ => x * (2 * (M : ℂ) * 1))
                (congrArg₂ (· + ·) (complex_numbers_form_a_field_one_mul _).symm
                  (complex_numbers_form_a_field_one_mul _).symm)
        _ = (((1 + 1) * (t * t)⁻¹) * (2 * (M : ℂ) * 1)) :=
              congrArg (fun x : ℂ => x * (2 * (M : ℂ) * 1))
                (complex_numbers_form_a_field_add_mul 1 1 (t * t)⁻¹).symm
        _ = (2 * (t * t)⁻¹) * (2 * (M : ℂ) * 1) := by
              have h11 : (1 : ℂ) + 1 = 2 := by
                apply Complex.ext <;> norm_num
              rw [h11]
        _ = (2 * (t * t)⁻¹) * (2 * (M : ℂ)) := by
              rw [complex_numbers_form_a_field_mul_one]
        _ = (2 * 2) * ((t * t)⁻¹ * (M : ℂ)) := checkPsi_reorder_four _ _ _ _
        _ = (2 * 2) * ((M : ℂ) * (t * t)⁻¹) := by
              rw [complex_numbers_form_a_field_mul_comm (t * t)⁻¹ (M : ℂ)]
        _ = ((2 * 2) * (M : ℂ)) * (t * t)⁻¹ :=
              (complex_numbers_form_a_field_mul_assoc _ _ _).symm
        _ = (t * t) * (t * t)⁻¹ := by
              have h22 : (2 : ℂ) * 2 = 4 := calc
                (2 : ℂ) * 2 = (((2 : ℝ) * 2 : ℝ) : ℂ) := real_inclusion_mul (2 : ℝ) 2
                _ = 4 := by norm_num
              rw [h22, ← htt]
        _ = 1 := (checkPsi_field_inverse _ httne).1
    · rw [hδ, if_neg h, complex_times_zero_is_zero, complex_times_zero_is_zero]
  -- 準備 3 と準備 5: `(u^+_μ u^+_ν + h h) ω = 0`
  have hpp : (checkPPlus K M μ * checkPPlus K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ) = 0 := by
    by_cases h : ν = (M : ℤ) + 1 - μ
    · subst h
      rw [hδ, if_pos rfl, checkPPlus_mul_checkPPlus_conj K hM hr ht, checkQ_mul_checkQ ht]
      rw [neg_add_self_complex, complex_zero_times_is_zero]
    · rw [hδ, if_neg h, complex_times_zero_is_zero, complex_times_zero_is_zero]
  refine ⟨?_, ?_, ?_⟩
  · -- 第 1 式
    calc acomm (checkPsiDag K M μ) (checkPsiDag K M ν)
        = acomm (checkP K M μ • checkZ M μ + checkQ M • checkY M μ)
            (checkP K M ν • checkZ M ν + checkQ M • checkY M ν) := rfl
                                      -- `def_check_fermi` を 2 箇所へ同時適用
      _ = ((checkP K M μ * checkP K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ))
            • (1 : TensorPow M) := acomm_checkZY_lincomb hM hμ hν _ _ _   -- 準備 2
      _ = (0 : ℂ) • (1 : TensorPow M) := by rw [hdd]
      _ = 0 := zero_smul_tensorPow _  -- `zero_scalar_multiple_is_zero_matrix`
  · -- 第 2 式
    calc acomm (checkPsiDag K M μ) (checkPsi K M ν)
        = acomm (checkP K M μ • checkZ M μ + checkQ M • checkY M μ)
            (checkPPlus K M ν • checkZ M ν + checkQ M • checkY M ν) := rfl
                                      -- `def_check_fermi` を 2 箇所へ同時適用
      _ = ((checkP K M μ * checkPPlus K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ))
            • (1 : TensorPow M) := acomm_checkZY_lincomb hM hμ hν _ _ _   -- 準備 2
      _ = δ • (1 : TensorPow M) := by rw [hdp]
  · -- 第 3 式
    calc acomm (checkPsi K M μ) (checkPsi K M ν)
        = acomm (checkPPlus K M μ • checkZ M μ + checkQ M • checkY M μ)
            (checkPPlus K M ν • checkZ M ν + checkQ M • checkY M ν) := rfl
                                      -- `def_check_fermi` を 2 箇所へ同時適用
      _ = ((checkPPlus K M μ * checkPPlus K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ))
            • (1 : TensorPow M) := acomm_checkZY_lincomb hM hμ hν _ _ _   -- 準備 2
      _ = (0 : ℂ) • (1 : TensorPow M) := by rw [hpp]
      _ = 0 := zero_smul_tensorPow _  -- `zero_scalar_multiple_is_zero_matrix`

/-- **原文第 1 式**: `[ψ̌_μ^†, ψ̌_ν^†]₊ = 0`。 -/
theorem acomm_checkPsiDag_checkPsiDag (K : IsingConst) (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν)
    (hr : 0 < checkR K M μ) (ht : (2 : ℂ) * sqrtM M ≠ 0) :
    acomm (checkPsiDag K M μ) (checkPsiDag K M ν) = 0 :=
  (checkPsi_car K hM hμ hν hr ht).1

/-- **原文第 2 式**: `[ψ̌_μ^†, ψ̌_ν]₊ = δ_{ν, M+1-μ} I`。 -/
theorem acomm_checkPsiDag_checkPsi (K : IsingConst) (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν)
    (hr : 0 < checkR K M μ) (ht : (2 : ℂ) * sqrtM M ≠ 0) :
    acomm (checkPsiDag K M μ) (checkPsi K M ν)
      = (if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0) • (1 : TensorPow M) :=
  (checkPsi_car K hM hμ hν hr ht).2.1

/-- **原文第 3 式**: `[ψ̌_μ, ψ̌_ν]₊ = 0`。 -/
theorem acomm_checkPsi_checkPsi (K : IsingConst) (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν)
    (hr : 0 < checkR K M μ) (ht : (2 : ℂ) * sqrtM M ≠ 0) :
    acomm (checkPsi K M μ) (checkPsi K M ν) = 0 :=
  (checkPsi_car K hM hμ hν hr ht).2.2

end Ising2D
