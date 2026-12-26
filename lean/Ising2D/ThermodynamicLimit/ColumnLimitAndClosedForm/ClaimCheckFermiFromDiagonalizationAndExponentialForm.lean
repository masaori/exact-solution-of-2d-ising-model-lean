/-
# 章 016 の `ψ̌` で `Ising2D.CheckFermi` の仮定を埋める

正本: `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`（`check_number_operator_is_hermitian` (3)）
および `content/eigenvalue_problem_diagonalization_and_exponential_form.ts`（`def_check_fermi`, `anticommutator_of_check_psi`）。

## 経緯（一次情報）

章 018 の形式化に着手した時点で `Ising2D/Part016/` は存在せず、`Ising2D.CheckFermi`
（`EigenvalueProblem/EigenvectorOfMaxEigenvalue/CheckFermiInput.lean`）は `ψ̌_μ^†, ψ̌_μ` の正準反交換関係と `(ψ̌_μ^†)^* = ψ̌_{M+1-μ}` を
**仮定として**受け取っていた（`lean/docs/ch018-formalization.md` の 0 章の表）。

いまの `CheckFermi` の場は `ψ̌` そのもの（`def_check_fermi` の `checkPsiDag`・`checkPsi`）だけで、CAR と `(ψ̌_μ^†)^* = ψ̌_{M+1-μ}` を
場に持たない。本ファイルは `CheckFermi` の**インスタンスを構成し**（`Ising2D.checkFermiOf`）、
`(ψ̌_μ^†)^* = ψ̌_{M+1-μ}` を `CheckFermi` の添字で述べた `Ising2D.CheckFermi.hstar` と、それを使うエルミート性の補題を置く。

`(ψ̌_μ^†)^* = ψ̌_{M+1-μ}` は章 016 側に対応する定理が無かったので、
`Ising2D.checkZ_conjTranspose` / `checkY_conjTranspose`
（`ThermodynamicLimit/ColumnLimitAndClosedForm/ClaimCheckQHermitian.lean`）と、係数の共役 `star_checkP` から
本ファイルで証明する（`checkPsiDag_conjTranspose`）。`star_checkP` は人手 `check_number_operator_is_hermitian` (3) の
`\overline{α_μ} = -α_ν` の主鎖 13 行と準備 (a)〜(d) に 1 段ずつ対応し、`complex_conjugate_of_inverse`・`checkU_ne_zero_from_def_check_P_mu`・`gamma2_thetaTilde_ne_zero`・
`gamma2_neg_thetaTilde_eq`・`gamma2_thetaTilde_conj`・`gamma2_neg_thetaTilde_conj` を使う。これが**噛み合わせのための橋渡し補題**である。
`star_checkQ` は同じ (3) の準備 (f)（`\overline{β} = β`、`β = 1_ℂ/u`）の 8 行に 1 段ずつ対応し（`1_ℂ` を略記 `r_ℂ` の `r = 1` と読み替える 2 段を挟む）、`complex_conjugate_of_inverse`・`checkU_ne_zero_from_def_check_P_mu`・準備 (b) の `star_two_mul_sqrtM` を使う。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimCheckQHermitian
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimCheckFermiResultsUnconditional
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexConjugateOfInverse
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowStarOfProductAndLinearCombination
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexInverse
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimExpOfHermitianIsHermitian
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimIdentityMatrixIsPositiveDefinite
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- `def_check_P_mu` で確かめた分母 `2_ℂ (√M)_ℂ ∈ ℂˣ`。 -/
theorem checkU_ne_zero_from_def_check_P_mu {M : ℕ} (hM : M ≠ 0) :
    (2 : ℂ) * sqrtM M ≠ 0 := by
  have hM1 : 1 ≤ M := Nat.one_le_iff_ne_zero.2 hM
  have hMpos : (0 : ℝ) < M :=
    lt_of_lt_of_le real_zero_less_than_one (inclusion_zz_to_rr_of_positive_is_at_least_one M hM1)
  have hpos : 0 < Real.sqrt M := sqrt_of_positive_real_is_positive M hMpos
  have hsqrt : sqrtM M ≠ 0 := by
    intro h
    have hre : (sqrtM M).re = (0 : ℂ).re := congrArg Complex.re h
    have h0 : Real.sqrt M = 0 :=
      calc Real.sqrt M
          = (⟨Real.sqrt M, 0⟩ : ℂ).re := (complex_re_mk _ _).symm
        _ = ((Real.sqrt M : ℝ) : ℂ).re := by rw [complex_ofReal_eq_mk]
        _ = (sqrtM M).re := rfl
        _ = (0 : ℂ).re := hre
        _ = ((0 : ℝ) : ℂ).re := by rw [complex_zero_eq_ofReal_zero]
        _ = (⟨0, 0⟩ : ℂ).re := by rw [complex_ofReal_eq_mk]
        _ = 0 := complex_re_mk 0 0
    exact hpos.ne' h0
  exact multiplicative_group_of_cc_chain_mul_ne_zero _ _ complex_two_ne_zero_by_re hsqrt

/-- `z ≠ 0_ℂ` ならば `z^{-1} ≠ 0_ℂ`（`z^{-1} = 0_ℂ` なら `z z^{-1}` の第 1 成分が `0` になり、`z z^{-1} = 1_ℂ` と矛盾する）。 -/
private theorem complex_inv_ne_zero_by_components {z : ℂ} (hz : z ≠ 0) : z⁻¹ ≠ 0 := by
  intro h
  have h1 := complex_mul_inv_cancel z hz
  rw [h] at h1
  have hr : z.re * 0 - z.im * 0 = 1 := congrArg Complex.re h1
  linarith

/-- `I^* = I`（成分 `\overline{δ_{ji}} = δ_{ij}`）。 -/
private theorem tensorPow_one_conjTranspose_by_components {N : ℕ} : (1 : TensorPow N)ᴴ = 1 := by
  ext i j
  rw [Matrix.conjTranspose_apply, Matrix.one_apply, Matrix.one_apply]
  by_cases h : i = j
  · rw [if_pos h, if_pos h.symm]
    exact Complex.ext rfl (by ring : -(0 : ℝ) = 0)
  · rw [if_neg h, if_neg fun h' => h h'.symm]
    exact Complex.ext rfl (by ring : -(0 : ℝ) = 0)

/-- `(A^*)^* = A`（成分 `\overline{\overline{z}} = z`）。 -/
private theorem tensorPow_conjTranspose_conjTranspose_by_components {N : ℕ} (A : TensorPow N) : Aᴴᴴ = A := by
  ext i j
  exact Complex.ext rfl (by linarith [show (Aᴴᴴ i j).im = -(-(A i j).im) from rfl] : (Aᴴᴴ i j).im = (A i j).im)

/-- `def_check_P_mu` で確かめた分母 `2_ℂ (√M)_ℂ γ₂(-θ̃_ν) ∈ ℂˣ`。 -/
theorem checkD_ne_zero_from_def_check_P_mu (P : IsingParam) {M : ℕ}
    (hM : M ≠ 0) (ν : ℤ) :
    (2 : ℂ) * sqrtM M * gamma2 P.const (-thetaTilde M ν) ≠ 0 := by
  apply multiplicative_group_of_cc.1 _ _
    (checkU_ne_zero_from_def_check_P_mu hM)
  rw [gamma2_neg_thetaTilde_eq]
  exact complex_neg_ne_zero_by_components _ (complex_conjugate_ne_zero (gamma2_thetaTilde_ne_zero P hM ν))

/-! ## 係数の複素共役 -/

/-- 人手 `check_number_operator_is_hermitian` (3) の準備 (b): `\overline{u} = u`（`u := 2_ℂ s`、`s := (√M_col)_ℂ`。人手の 5 行）。 -/
theorem star_two_mul_sqrtM (M : ℕ) : star (2 * sqrtM M) = 2 * sqrtM M :=
  calc star (2 * sqrtM M)
      = star 2 * star (sqrtM M) := complex_conjugate_of_product_eq 2 (sqrtM M)
                                      -- 2 行目: `complex_conjugate_of_product`（`z → 2_ℂ`, `w → s`）（1 行目の `u` の定義は `rfl`）
    _ = star ((2 : ℝ) : ℂ) * star (sqrtM M) := by rw [← complex_two_eq_ofReal_two]
                                      -- `2_ℂ` は略記 `r_ℂ` の `r = 2`（Lean のリテラル `(2 : ℂ)` との読み替え）
    _ = ((2 : ℝ) : ℂ) * star (sqrtM M) := by rw [complex_conjugate_of_real_inclusion 2]
                                      -- 3 行目: `complex_conjugate_of_real_inclusion`（`r → 2`）
    _ = ((2 : ℝ) : ℂ) * sqrtM M := by rw [sqrtM, complex_conjugate_of_real_inclusion (Real.sqrt M)]
                                      -- 4 行目: `complex_conjugate_of_real_inclusion`（`r → √M_col`。`s` の定義）
    _ = 2 * sqrtM M := by rw [← complex_two_eq_ofReal_two]
                                      -- 略記の読み替え（5 行目の `u` の定義は `rfl`）

/-- 人手 `check_number_operator_is_hermitian` (3) の準備 (f): `\overline{β} = β`
（前置きの `β = 1_ℂ/u`、`u := 2_ℂ s`。`def_check_fermi` の `Y̌_μ` の係数の読みで、Lean の `checkQ` の定義。人手の 8 行に、略記の読み替えの 2 段を挟む）。
引数 `hM` は `u ∈ ℂ^×`（`def_check_P_mu` の分母、`checkU_ne_zero_from_def_check_P_mu`）に要り、
`complex_conjugate_of_inverse`（`w → u`）がそれを仮定に取るからである。 -/
theorem star_checkQ (hM : M ≠ 0) : star (checkQ M) = checkQ M :=
  calc star (checkQ M)
      = star (1 / (2 * sqrtM M)) := rfl
                                      -- 1 行目: 前置きの `β = 1_ℂ/u`（Lean の `checkQ` の定義）
    _ = star (1 * (2 * sqrtM M)⁻¹) := by
        rw [complex_div_eq_mul_inv 1 _ (checkU_ne_zero_from_def_check_P_mu hM)]
                                      -- 2 行目: `def_complex_quotient`（`z → 1_ℂ`, `w → u`）
    _ = star 1 * star (2 * sqrtM M)⁻¹ := complex_conjugate_of_product_eq _ _
                                      -- 3 行目: `complex_conjugate_of_product`（`z → 1_ℂ`, `w → u^{-1}`）
    _ = star ((1 : ℝ) : ℂ) * star (2 * sqrtM M)⁻¹ := by rw [← complex_one_eq_ofReal_one]
                                      -- `1_ℂ` は略記 `r_ℂ` の `r = 1`（`inclusion_rr_to_cc`）
    _ = ((1 : ℝ) : ℂ) * star (2 * sqrtM M)⁻¹ := by rw [complex_conjugate_of_real_inclusion 1]
                                      -- 4 行目: `complex_conjugate_of_real_inclusion`（`r → 1`）
    _ = 1 * star (2 * sqrtM M)⁻¹ := by rw [← complex_one_eq_ofReal_one]
                                      -- 略記の読み替え
    _ = 1 * (star (2 * sqrtM M))⁻¹ := by
        rw [complex_conjugate_of_inverse (checkU_ne_zero_from_def_check_P_mu hM)]
                                      -- 5 行目: `complex_conjugate_of_inverse`（`w → u`）
    _ = 1 * (2 * sqrtM M)⁻¹ := by rw [star_two_mul_sqrtM]
                                      -- 6 行目: 準備 (b)
    _ = 1 / (2 * sqrtM M) :=
      (complex_div_eq_mul_inv 1 _ (checkU_ne_zero_from_def_check_P_mu hM)).symm
                                      -- 7 行目: `def_complex_quotient`（`z → 1_ℂ`, `w → u`）を右辺から左辺へ
    _ = checkQ M := rfl
                                      -- 8 行目: 前置きの `β = 1_ℂ/u` を右辺から左辺へ

/-- `inclusion_rr_to_cc` の略記 `-1_ℂ = (-1)_ℂ`。 -/
private theorem check_hermitian_neg_one_eq_ofReal_neg_one :
    (-1 : ℂ) = ((-1 : ℝ) : ℂ) :=
  (complex_neg_eq_ofReal_neg_one_mul 1).trans (complex_numbers_form_a_field_mul_one _)

/-- `multiply_by_minus_one` と `inclusion_rr_to_cc` の略記を合わせた式。 -/
private theorem check_hermitian_neg_one_mul (z : ℂ) : (-1 : ℂ) * z = -z :=
  (congrArg (· * z) check_hermitian_neg_one_eq_ofReal_neg_one).trans
    (complex_neg_eq_ofReal_neg_one_mul z).symm

/-- 人手 `check_number_operator_is_hermitian` (3) の準備 (a): `r ∈ ℝ` について `\overline{-(r_ℂ)} = -(r_ℂ)`（人手の 5 行）。 -/
theorem star_neg_real_inclusion (r : ℝ) : star (-(r : ℂ)) = -(r : ℂ) :=
  calc star (-(r : ℂ))
      = star ((-1) * (r : ℂ)) := by rw [check_hermitian_neg_one_mul]
                                      -- 1 行目: `multiply_by_minus_one`
    _ = star (-1) * star (r : ℂ) := complex_conjugate_of_product_eq _ _
                                      -- 2 行目: `complex_conjugate_of_product`（`z → -1_ℂ`, `w → r_ℂ`）
    _ = star ((-1 : ℝ) : ℂ) * star (r : ℂ) := by
        rw [← check_hermitian_neg_one_eq_ofReal_neg_one]
                                      -- `-1_ℂ` は略記 `r_ℂ` の `r = -1`（`inclusion_rr_to_cc`）
    _ = ((-1 : ℝ) : ℂ) * star (r : ℂ) := by rw [complex_conjugate_of_real_inclusion (-1)]
                                      -- 3 行目: `complex_conjugate_of_real_inclusion`（`r → -1`）
    _ = (-1) * star (r : ℂ) := by rw [← check_hermitian_neg_one_eq_ofReal_neg_one]
                                      -- 略記の読み替え
    _ = (-1) * (r : ℂ) := by rw [complex_conjugate_of_real_inclusion r]
                                      -- 4 行目: `complex_conjugate_of_real_inclusion`（`r → r`）
    _ = -(r : ℂ) := check_hermitian_neg_one_mul _
                                      -- 5 行目: `multiply_by_minus_one` を右辺から左辺へ

/-- 人手 `check_number_operator_is_hermitian` (3) の準備 (c) の前半: `\overline{b_μ} = (-1_ℂ)γ_2(θ̃_μ)`
（`b_μ := γ_2(-θ̃_μ)`、`ν := M_col+1-μ`。人手の 8 行）。 -/
theorem star_gamma2_neg_thetaTilde (K : IsingConst) (hM : M ≠ 0) (μ : ℤ) :
    star (gamma2 K (-thetaTilde M μ)) = (-1) * gamma2 K (thetaTilde M μ) :=
  calc star (gamma2 K (-thetaTilde M μ))
      = star (gamma2 K (thetaTilde M ((M : ℤ) + 1 - μ))) := by
        rw [gamma2_thetaTilde_conj K hM μ]
                                      -- 2 行目: `periodicity_of_check_fermi` (2) の `γ_2(θ̃_ν) = γ_2(-θ̃_μ)` を右辺から左辺へ
                                      -- （1 行目の `b_μ` の定義は `rfl`）
    _ = 1 * star (gamma2 K (thetaTilde M ((M : ℤ) + 1 - μ))) :=
      (complex_numbers_form_a_field_one_mul _).symm
                                      -- 3 行目: `complex_numbers_form_a_field` の積の単位元を右辺から左辺へ
    _ = ((-1) * (-1)) * star (gamma2 K (thetaTilde M ((M : ℤ) + 1 - μ))) := by
        rw [show ((-1 : ℂ) * (-1)) = 1 by
          rw [check_hermitian_neg_one_eq_ofReal_neg_one]
          exact complex_minus_one_mul_minus_one]
                                      -- Lean の `(-1 : ℂ)` は `-(1_ℂ)` で、`multiply_by_minus_one`（`z → 1_ℂ`）と積の単位元で `(-1)_ℂ` へ読み替える
                                      -- 4 行目: `minus_one_times_minus_one_is_one_in_cc` を右辺から左辺へ
    _ = (-1) * ((-1) * star (gamma2 K (thetaTilde M ((M : ℤ) + 1 - μ)))) :=
      complex_numbers_form_a_field_mul_assoc _ _ _
                                      -- 5 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (-1) * (-star (gamma2 K (thetaTilde M ((M : ℤ) + 1 - μ)))) :=
        congrArg ((-1) * ·) (check_hermitian_neg_one_mul _)
                                      -- 6 行目: `multiply_by_minus_one` を右辺から左辺へ
    _ = (-1) * gamma2 K (-thetaTilde M ((M : ℤ) + 1 - μ)) := by
        rw [gamma2_neg_thetaTilde_eq K M ((M : ℤ) + 1 - μ)]
                                      -- 7 行目: `relation_of_gamma_2_theta_tilde` (1)（`μ → ν`）を右辺から左辺へ
    _ = (-1) * gamma2 K (thetaTilde M μ) := by rw [gamma2_neg_thetaTilde_conj K hM μ]
                                      -- 8 行目: `periodicity_of_check_fermi` (2) の `γ_2(-θ̃_ν) = γ_2(θ̃_μ)`

/-- 人手 `check_number_operator_is_hermitian` (3) の準備 (c): `\overline{d_μ} = (-1_ℂ)d_ν`
（`d_μ := u b_μ`、`d_ν := u b_ν`、`u := 2_ℂ s`。人手の 10 行）。 -/
theorem star_checkD (K : IsingConst) (hM : M ≠ 0) (μ : ℤ) :
    star (2 * sqrtM M * gamma2 K (-thetaTilde M μ))
      = (-1) * (2 * sqrtM M * gamma2 K (-thetaTilde M ((M : ℤ) + 1 - μ))) :=
  calc star (2 * sqrtM M * gamma2 K (-thetaTilde M μ))
      = star (2 * sqrtM M) * star (gamma2 K (-thetaTilde M μ)) :=
        complex_conjugate_of_product_eq _ _
                                      -- 2 行目: `complex_conjugate_of_product`（`z → u`, `w → b_μ`）（1 行目の `d_μ` の定義は `rfl`）
    _ = (2 * sqrtM M) * star (gamma2 K (-thetaTilde M μ)) := by rw [star_two_mul_sqrtM]
                                      -- 3 行目: 準備 (b)
    _ = (2 * sqrtM M) * ((-1) * gamma2 K (thetaTilde M μ)) := by rw [star_gamma2_neg_thetaTilde K hM μ]
                                      -- 4 行目: 上の `\overline{b_μ}` の鎖
    _ = ((2 * sqrtM M) * (-1)) * gamma2 K (thetaTilde M μ) :=
      (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                                      -- 5 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = ((-1) * (2 * sqrtM M)) * gamma2 K (thetaTilde M μ) := by
      rw [complex_numbers_form_a_field_mul_comm (2 * sqrtM M) (-1)]
                                      -- 6 行目: `complex_numbers_form_a_field` の積の可換律
    _ = (-1) * ((2 * sqrtM M) * gamma2 K (thetaTilde M μ)) :=
      complex_numbers_form_a_field_mul_assoc _ _ _
                                      -- 7 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (-1) * (2 * sqrtM M * gamma2 K (-thetaTilde M ((M : ℤ) + 1 - μ))) := by
        rw [gamma2_neg_thetaTilde_conj K hM μ]
                                      -- 8 行目: `periodicity_of_check_fermi` (2) の `γ_2(-θ̃_ν) = γ_2(θ̃_μ)` を右辺から左辺へ
                                      -- （9・10 行目の `b_ν`・`d_ν` の定義は `rfl`）

/-- 人手 `check_number_operator_is_hermitian` (3) の準備 (d) の前置き: `-1_ℂ = (-1,0) ≠ (0,0)`（`inclusion_rr_to_cc`。第 1 成分が `0` でない）。 -/
theorem check_hermitian_prep_neg_one_ne_zero : (-1 : ℂ) ≠ 0 := by
  intro h
  have hre : (-1 : ℂ).re = (0 : ℂ).re := congrArg Complex.re h
                                      -- 仮定 `-1_ℂ = 0_ℂ` の第 1 成分（`definition_of_cc` の等号は成分ごと）
  have h1 : (-1 : ℝ) = 0 :=
    calc (-1 : ℝ)
        = ((-1 : ℝ) : ℂ).re := (congrArg Complex.re (complex_ofReal_eq_mk (-1))).symm
                                      -- `inclusion_rr_to_cc`: `-1_ℂ = (-1, 0)` の第 1 成分を右辺から左辺へ
      _ = (-1 : ℂ).re := by rw [check_hermitian_neg_one_eq_ofReal_neg_one]
                                      -- `-1_ℂ` は略記 `r_ℂ` の `r = -1`（Lean の `-1 : ℂ` との読み替え）
      _ = (0 : ℂ).re := hre           -- 仮定の第 1 成分
      _ = ((0 : ℝ) : ℂ).re := congrArg Complex.re complex_zero_eq_ofReal_zero
                                      -- `0_ℂ` は略記 `r_ℂ` の `r = 0`（`inclusion_rr_to_cc`）
      _ = 0 := congrArg Complex.re (complex_ofReal_eq_mk 0)
                                      -- `inclusion_rr_to_cc`: `(0)_ℂ = (0, 0)` の第 1 成分
  exact (by norm_num : (-1 : ℝ) ≠ 0) h1
                                      -- 第 1 成分が `ℝ` で `-1 ≠ 0`

/-- 人手 `check_number_operator_is_hermitian` (3) の準備 (d) の第一の鎖: `t((-1_ℂ)d^{-1}) = 1_ℂ`（`t := (-1_ℂ)d`、`d ∈ ℂ^×`。人手の 9 行）。 -/
theorem check_hermitian_prep_neg_one_mul_inv {d : ℂ} (hd : d ≠ 0) :
    ((-1) * d) * ((-1) * d⁻¹) = 1 := by
  obtain ⟨w, hw, hUnique⟩ := multiplicative_group_of_cc.2.2.2.1 d hd
  have hwEq : w = d⁻¹ :=
    (hUnique d⁻¹ ⟨complex_inv_ne_zero_by_components hd, complex_mul_inv_cancel d hd,
      complex_inv_mul_cancel d hd⟩).symm
  have hGroupInv : d * d⁻¹ = 1 := by rw [← hwEq]; exact hw.2.1
  calc ((-1) * d) * ((-1) * d⁻¹)
      = (-1) * (d * ((-1) * d⁻¹)) := complex_numbers_form_a_field_mul_assoc _ _ _
                                      -- 2 行目: `complex_numbers_form_a_field` の積の結合律（1 行目の `t` の定義は `rfl`）
    _ = (-1) * ((d * (-1)) * d⁻¹) := by
      rw [← complex_numbers_form_a_field_mul_assoc d (-1) d⁻¹]
                                      -- 3 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = (-1) * (((-1) * d) * d⁻¹) := by
      rw [complex_numbers_form_a_field_mul_comm d (-1)]
                                      -- 4 行目: `complex_numbers_form_a_field` の積の可換律
    _ = (-1) * ((-1) * (d * d⁻¹)) := by
      rw [complex_numbers_form_a_field_mul_assoc (-1) d d⁻¹]
                                      -- 5 行目: `complex_numbers_form_a_field` の積の結合律
    _ = ((-1) * (-1)) * (d * d⁻¹) :=
      (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                                      -- 6 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = 1 * (d * d⁻¹) := by
        rw [show ((-1 : ℂ) * (-1)) = 1 by
          rw [check_hermitian_neg_one_eq_ofReal_neg_one]
          exact complex_minus_one_mul_minus_one]
                                      -- Lean の `(-1 : ℂ)` は `-(1_ℂ)` で、`multiply_by_minus_one`（`z → 1_ℂ`）と積の単位元で `(-1)_ℂ` へ読み替える
                                      -- 7 行目: `minus_one_times_minus_one_is_one_in_cc`
    _ = 1 * 1 := by rw [hGroupInv]
                                      -- 8 行目: `multiplicative_group_of_cc` の逆元（`d ∈ ℂ^×`）
    _ = 1 := complex_numbers_form_a_field_one_mul 1
                                      -- 9 行目: `complex_numbers_form_a_field` の積の単位元

/-- 人手 `check_number_operator_is_hermitian` (3) の準備 (d): `((-1_ℂ)d)^{-1} = (-1_ℂ)d^{-1}`（`d ∈ ℂ^×`。人手の第二の鎖 5 行）。 -/
theorem check_hermitian_prep_inv_neg_one_mul {d : ℂ} (hd : d ≠ 0) :
    ((-1) * d)⁻¹ = (-1) * d⁻¹ := by
  have ht : (-1) * d ≠ 0 :=
    multiplicative_group_of_cc.1 (-1) d check_hermitian_prep_neg_one_ne_zero hd
                                      -- `t = (-1_ℂ)d ∈ ℂ^×`（`multiplicative_group_of_cc` の群の積）
  obtain ⟨w, hw, hUnique⟩ := multiplicative_group_of_cc.2.2.2.1 ((-1) * d) ht
  have hwEq : w = ((-1) * d)⁻¹ :=
    (hUnique _ ⟨complex_inv_ne_zero_by_components ht, complex_mul_inv_cancel _ ht,
      complex_inv_mul_cancel _ ht⟩).symm
  have hGroupInv : ((-1) * d)⁻¹ * ((-1) * d) = 1 := by
    rw [← hwEq]
    exact hw.2.2
  calc ((-1) * d)⁻¹
      = ((-1) * d)⁻¹ * 1 := (complex_numbers_form_a_field_mul_one _).symm
                                      -- 1 行目: `complex_numbers_form_a_field` の積の単位元を右辺から左辺へ
    _ = ((-1) * d)⁻¹ * (((-1) * d) * ((-1) * d⁻¹)) := by rw [check_hermitian_prep_neg_one_mul_inv hd]
                                      -- 2 行目: 第一の鎖を右辺から左辺へ
    _ = (((-1) * d)⁻¹ * ((-1) * d)) * ((-1) * d⁻¹) :=
      (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                                      -- 3 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = 1 * ((-1) * d⁻¹) := by rw [hGroupInv]
                                      -- 4 行目: `multiplicative_group_of_cc` の逆元（`t ∈ ℂ^×`）
    _ = (-1) * d⁻¹ := complex_numbers_form_a_field_one_mul _
                                      -- 5 行目: `complex_numbers_form_a_field` の積の単位元

/-- **人手 `check_number_operator_is_hermitian` (3) の `\overline{α_μ} = -α_ν`**（人手の主鎖 13 行）。
`α_μ` は Lean の `checkP K M μ = -(r_ℂ)/(2 √M γ_2(-θ̃_μ))`（`def_check_fermi` の読みの `(-(r_ℂ))/d_μ`）、
`-α_ν` の `α_ν` は `checkP K M ν`（`ν := M+1-μ`）で、分子の `r_ν` は `checkR_conj` で `r_μ` に等しい。
引数が `IsingParam`（結合定数が正）なのは、`d_μ, d_ν ∈ ℂ^×`（人手の `def_check_P_mu` の分母。`checkD_ne_zero_from_def_check_P_mu`、
`γ_2(-θ̃) = -\overline{γ_2(θ̃)} ≠ 0` は `gamma2_neg_thetaTilde_eq` と `gamma2_thetaTilde_ne_zero`）に `γ_2(θ̃) ≠ 0` が要り、
それが結合定数の正値性を使うからである。 -/
theorem star_checkP (P : IsingParam) (hM : M ≠ 0) (μ : ℤ) :
    star (checkP P.const M μ) = -checkP P.const M ((M : ℤ) + 1 - μ) := by
  set r : ℂ := ((checkR P.const M μ : ℝ) : ℂ) with hr
  set dμ : ℂ := 2 * sqrtM M * gamma2 P.const (-thetaTilde M μ) with hdμ
  set dν : ℂ := 2 * sqrtM M * gamma2 P.const (-thetaTilde M ((M : ℤ) + 1 - μ)) with hdν
  -- `d = u b ∈ ℂ^×`（`def_check_P_mu` の分母。`u ≠ 0` と、`b = γ_2(-θ̃) = -\overline{γ_2(θ̃)}`
  -- （`relation_of_gamma_2_theta_tilde` (1)）が `γ_2(θ̃) ≠ 0`（`gamma_2_theta_tilde_nonzero`）から `0` でないこと）
  have hdμ0 : dμ ≠ 0 := by
    apply multiplicative_group_of_cc.1 _ _ (checkU_ne_zero_from_def_check_P_mu hM)
    rw [gamma2_neg_thetaTilde_eq]
    exact complex_neg_ne_zero_by_components _
      (complex_conjugate_ne_zero (gamma2_thetaTilde_ne_zero P hM μ))
                                      -- `d_μ ∈ ℂ^×`（`μ` に）
  have hdν0 : dν ≠ 0 :=
    checkD_ne_zero_from_def_check_P_mu P hM ((M : ℤ) + 1 - μ)
                                      -- `d_ν ∈ ℂ^×`（`ν` に）
  calc star (checkP P.const M μ)
      = star ((-r) / dμ) := rfl
                                      -- 1 行目: 前置きの `α_μ = (-(r_ℂ))/d_μ`（`def_check_fermi` の読み。Lean の `checkP` の定義）
    _ = star ((-r) * dμ⁻¹) := by rw [complex_div_eq_mul_inv _ _ hdμ0]
                                      -- 2 行目: `def_complex_quotient`（`z → -(r_ℂ)`, `w → d_μ`）
    _ = star (-r) * star dμ⁻¹ := complex_conjugate_of_product_eq _ _
                                      -- 3 行目: `complex_conjugate_of_product`（`z → -(r_ℂ)`, `w → d_μ^{-1}`）
    _ = (-r) * star dμ⁻¹ := by rw [hr, star_neg_real_inclusion]
                                      -- 4 行目: 準備 (a)
    _ = (-r) * (star dμ)⁻¹ := by rw [complex_conjugate_of_inverse hdμ0]
                                      -- 5 行目: `complex_conjugate_of_inverse`（`w → d_μ`）
    _ = (-r) * ((-1) * dν)⁻¹ := by rw [hdμ, star_checkD P.const hM μ]
                                      -- 6 行目: 準備 (c)
    _ = (-r) * ((-1) * dν⁻¹) := by rw [check_hermitian_prep_inv_neg_one_mul hdν0]
                                      -- 7 行目: 準備 (d)
    _ = ((-r) * (-1)) * dν⁻¹ :=
      (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                                      -- 8 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = ((-1) * (-r)) * dν⁻¹ := by
      rw [complex_numbers_form_a_field_mul_comm (-r) (-1)]
                                      -- 9 行目: `complex_numbers_form_a_field` の積の可換律
    _ = (-1) * ((-r) * dν⁻¹) :=
      complex_numbers_form_a_field_mul_assoc _ _ _
                                      -- 10 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (-1) * ((-r) / dν) := by rw [complex_div_eq_mul_inv _ _ hdν0]
                                      -- 11 行目: `def_complex_quotient`（`z → -(r_ℂ)`, `w → d_ν`）を右辺から左辺へ
    _ = (-1) * checkP P.const M ((M : ℤ) + 1 - μ) := by
        rw [checkP, checkR_conj P.const hM μ]
                                      -- 12 行目: 前置きの `α_ν = (-(r_ℂ))/d_ν`（`r_ν = r` は `checkR_conj`）を右辺から左辺へ
    _ = -checkP P.const M ((M : ℤ) + 1 - μ) :=
      check_hermitian_neg_one_mul _
                                      -- 13 行目: `multiply_by_minus_one` を右辺から左辺へ

/-! ## `(ψ̌_μ^†)^* = ψ̌_{M+1-μ}` -/

/-- **原文 `check_number_operator_is_hermitian` (3)**: `(ψ̌_μ^†)^* = ψ̌_{M+1-μ}`（人手の鎖 7 行）。

`CheckFermi` の添字で述べた形は `Ising2D.CheckFermi.hstar`。
4 行目は人手の準備 (f)（`\overline{β} = β`。`β = 1_ℂ/u` は Lean の `checkQ`）で、Lean では `star_checkQ` を引く。
6 行目は人手の準備 (e)（`r_ℂ/d_ν = -α_ν`）を右辺から左辺へ当てる段で、Lean では `checkPPlus_eq_neg_checkP`（`ν` で）を引く。 -/
theorem checkPsiDag_conjTranspose (P : IsingParam) (hM : M ≠ 0) (μ : ℤ) :
    (checkPsiDag P.const M μ)ᴴ = checkPsi P.const M ((M : ℤ) + 1 - μ) :=
  calc (checkPsiDag P.const M μ)ᴴ
      = (checkP P.const M μ • checkZ M μ + checkQ M • checkY M μ)ᴴ := rfl
                                      -- 1 行目: `def_check_fermi`（`ψ̌_μ^† = α_μ Ž_μ + β Y̌_μ`）
    _ = star (checkP P.const M μ) • (checkZ M μ)ᴴ + star (checkQ M) • (checkY M μ)ᴴ :=
        conjTranspose_add_smul_tensorPow _ _ _ _
                                      -- 2 行目: `star_preserves_norm_and_limits` (1) の `(αA + βB)^* = \overline{α}A^* + \overline{β}B^*`
    _ = star (checkP P.const M μ) • checkZ M ((M : ℤ) + 1 - μ)
          + star (checkQ M) • checkY M ((M : ℤ) + 1 - μ) := by
        rw [checkZ_conjTranspose hM, checkY_conjTranspose hM]
                                      -- 3 行目: (2) の `Ž_μ^* = Ž_ν` と `Y̌_μ^* = Y̌_ν`
    _ = star (checkP P.const M μ) • checkZ M ((M : ℤ) + 1 - μ)
          + checkQ M • checkY M ((M : ℤ) + 1 - μ) := by
        rw [star_checkQ hM]           -- 4 行目: 準備 (f)（`\overline{β} = β`）
    _ = (-checkP P.const M ((M : ℤ) + 1 - μ)) • checkZ M ((M : ℤ) + 1 - μ)
          + checkQ M • checkY M ((M : ℤ) + 1 - μ) := by
        rw [star_checkP P hM μ]       -- 5 行目: `\overline{α_μ} = -α_ν`
    _ = checkPPlus P.const M ((M : ℤ) + 1 - μ) • checkZ M ((M : ℤ) + 1 - μ)
          + checkQ M • checkY M ((M : ℤ) + 1 - μ) := by
        rw [checkPPlus_eq_neg_checkP] -- 6 行目: 準備 (e)（`r_ℂ/d_ν = -α_ν`）を右辺から左辺へ
    _ = checkPsi P.const M ((M : ℤ) + 1 - μ) := rfl
                                      -- 7 行目: `def_check_fermi`（`μ → ν`）

/-! ## `CheckFermi` の `ψ̌` のエルミート性（原文 `check_number_operator_is_hermitian` (3)(4)） -/

namespace CheckFermi

variable (F : CheckFermi M)

/-- **原文 `check_number_operator_is_hermitian` (3)** を `CheckFermi` の添字で述べたもの: `(ψ̌_μ^†)^* = ψ̌_{M+1-μ}`
（`μ = finIndexToZZ M i`）。`cre i`・`ann i` は `def_check_fermi` の `ψ̌`（場 `cre_eq`・`ann_eq`）なので、`checkPsiDag_conjTranspose` の鎖そのものである。 -/
theorem hstar (i : Fin M) : (F.cre i)ᴴ = F.ann i := by
  rw [F.cre_eq, F.ann_eq]
  exact checkPsiDag_conjTranspose F.P (Fin.pos i).ne' (finIndexToZZ M i)

/-- `(ψ̌_{M+1-μ})^* = ψ̌_μ^†`（`CheckFermi.hstar` の帰結）。 -/
theorem ann_conjTranspose (i : Fin M) : (F.ann i)ᴴ = F.cre i := by
  rw [← F.hstar i, tensorPow_conjTranspose_conjTranspose_by_components]

/-- **原文 (4) 前半**: `ň_μ^* = ň_μ`。 -/
theorem nOp_conjTranspose (i : Fin M) : (F.nOp i)ᴴ = F.nOp i := by
  rw [nOp_def, conjTranspose_mul_tensorPow, F.ann_conjTranspose, F.hstar, ← nOp_def]

/-- `R_ν^{(ε(ν))}` はエルミート（`ň_ν^* = ň_ν` と `(I − ň_ν)^* = I − ň_ν`）。 -/
theorem defFactor_conjTranspose (T : Finset (Fin M)) (ν : Fin M) : (F.defFactor T ν)ᴴ = F.defFactor T ν := by
  by_cases h : ν ∈ T
  · rw [F.defFactor_of_mem' h, F.nOp_conjTranspose]
  · rw [F.defFactor_of_notMem' h]
    have hstar1 : star (1 : ℂ) = 1 := by
      simpa only [← complex_one_eq_ofReal_one] using complex_conjugate_of_real_inclusion (1 : ℝ)
    have hstarNeg1 : star (-1 : ℂ) = -1 := by
      simpa only [← complex_one_eq_ofReal_one] using star_neg_real_inclusion (1 : ℝ)
    calc
      ((1 : TensorPow M) - F.nOp ν)ᴴ
          = ((1 : TensorPow M) + (-F.nOp ν))ᴴ := by rw [sub_eq_add_neg_tensorPow]
      _ = ((1 : ℂ) • (1 : TensorPow M) + (-F.nOp ν))ᴴ := by rw [one_smul_tensorPow]
      _ = ((1 : ℂ) • (1 : TensorPow M) + (-1 : ℂ) • F.nOp ν)ᴴ := by
        rw [neg_eq_neg_one_smul_tensorPow]
      _ = star (1 : ℂ) • (1 : TensorPow M)ᴴ + star (-1 : ℂ) • (F.nOp ν)ᴴ :=
        conjTranspose_add_smul_tensorPow _ _ _ _
      _ = (1 : ℂ) • (1 : TensorPow M)ᴴ + star (-1 : ℂ) • (F.nOp ν)ᴴ := by rw [hstar1]
      _ = (1 : ℂ) • (1 : TensorPow M)ᴴ + (-1 : ℂ) • (F.nOp ν)ᴴ := by rw [hstarNeg1]
      _ = (1 : TensorPow M)ᴴ + (-1 : ℂ) • (F.nOp ν)ᴴ := by rw [one_smul_tensorPow]
      _ = (1 : TensorPow M)ᴴ + (-(F.nOp ν)ᴴ) := by rw [← neg_eq_neg_one_smul_tensorPow]
      _ = (1 : TensorPow M)ᴴ - (F.nOp ν)ᴴ := by rw [sub_eq_add_neg_tensorPow]
      _ = (1 : TensorPow M) - (F.nOp ν)ᴴ := by
        rw [(identity_matrix_is_positive_definite_tensorPow (card_conf_is_at_least_one M)).1]
      _ = (1 : TensorPow M) - F.nOp ν := by rw [F.nOp_conjTranspose]

/-- **原文 (4) 後半**: `Q̌_ε^* = Q̌_ε`（`Q̌_ε` の定義（冒頭）の積を開き、積の順の反転・各因子のエルミート性・因子の可換性を当てる）。 -/
theorem Qproj_conjTranspose : ∀ {M : ℕ} (F : CheckFermi M) (T : Finset (Fin M)), (F.Qproj T)ᴴ = F.Qproj T
  | 0, F, T => by rw [Qproj_zero, tensorPow_one_conjTranspose_by_components]
  | r + 1, F, T => by
    rw [Qproj_succ]
    exact finiteMatrixProduct_conjTranspose r _ (fun j => F.defFactor_conjTranspose T j)
      (fun i j => F.defFactor_comm_of_commute_nOp T j i)

end CheckFermi

/-! ## `CheckFermi` のインスタンス -/

/-- **章 016 から `Ising2D.CheckFermi` を構成する**（場は `def_check_fermi` の `ψ̌` だけなので、仮定 `_hM` は使わない）。

人手の添字 `μ` を写像の像 `finIndexToZZ M j`（`def_index_set_from_one_to_n`）として、`cre j` は `ψ̌_μ^†`、`ann j` は `ψ̌_{M+1-μ}` である
（`EigenvalueProblem/EigenvectorOfMaxEigenvalue/CheckFermiInput.lean` の `CheckFermi` の添字づけと同じ）。 -/
noncomputable def checkFermiOf (P : IsingParam) {M : ℕ} (_hM : M ≠ 0) : CheckFermi M where
  cre j := checkPsiDag P.const M (finIndexToZZ M j)
  ann j := checkPsi P.const M ((M : ℤ) + 1 - finIndexToZZ M j)
  hcre j := ⟨P.const, finIndexToZZ M j, Or.inl rfl⟩
  hann j := ⟨P.const, (M : ℤ) + 1 - finIndexToZZ M j, Or.inr rfl⟩
  P := P
  cre_eq _ := rfl
  ann_eq _ := rfl

end Ising2D
