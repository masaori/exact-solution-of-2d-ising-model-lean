/-
# `ň_μ, Q̌_ε` はエルミート（具体版）

正本: `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts`
（`closing_008_claim_check_Q_is_hermitian`、
ラベル **`check_number_operator_is_hermitian`**）

必要十分版は `Ising2D/NecSuf/ParityFermion.lean`（同じラベル）の
`Ising2D.NecSuf.star_projOn`。(4) 後半はその**系**である
（`Ising2D.CheckFermi.Qproj_conjTranspose`、`ThermodynamicLimit/ColumnLimitAndClosedForm/ClaimCheckFermiFromDiagonalizationAndExponentialForm.lean`）。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| (1) `Z_j^* = Z_j`, `Y_j^* = Y_j` | `Ising2D.Z_conjTranspose` / `Y_conjTranspose`（章 009 で証明済み。証明の中のクロネッカー積の共役転置の 5 行の鎖は `Ising2D.siteProd_conjTranspose_apply`、`(σ_k^a)^* = σ_k^a` の 5 行の鎖は `Ising2D.siteOp_conjTranspose_of_conjTranspose_eq`（`a = x, y, z` は `sigmaX_conjTranspose`・`sigmaY_conjTranspose`・`sigmaZ_conjTranspose`）（どれも `ClaimPositiveDefinite.lean`）。`Z_j^*` の 5 行の鎖は `Ising2D.jw_conjTranspose_of_siteOp_conjTranspose_eq`（`(XW)^* = W^*X^*` の反復適用は `Ising2D.jwPrefix_conjTranspose`、各因子の `(σ_i^x)^* = σ_i^x` は `Ising2D.revSiteProduct_sigmaXAt_conjTranspose`、`distinct_site_pauli_matrices_commute` の反復適用は `Ising2D.commute_jwPrefix_of_commute_sigmaX`・`Ising2D.siteOp_mul_jwPrefix`・`Ising2D.revSiteProduct_sigmaX_eq_jwPrefix`。`Y_j` は `A → σ^y`）） |
| (2) `Ž_μ^* = Ž_{M+1-μ}`, `Y̌_μ^* = Y̌_{M+1-μ}` | `Ising2D.checkZ_conjTranspose` / `checkY_conjTranspose` |
| (3) `(ψ̌_μ^†)^* = ψ̌_{M+1-μ}` | `Ising2D.checkPsiDag_conjTranspose`（`CheckFermi` の添字で述べた形は `CheckFermi.hstar`。どちらも `ClaimCheckFermiFromDiagonalizationAndExponentialForm.lean`） |
| (4) `ň_μ^* = ň_μ`, `Q̌_ε^* = Q̌_ε` | `CheckFermi.nOp_conjTranspose` / `Qproj_conjTranspose`（人手の `Q̌_ε^*` の 9 行の鎖は `def_check_Q_epsilon` の `Q̌_ε = ∏_{μ∈M̌}R_μ^{(ε(μ))}` から始まり、`def_product_over_check_index_set`・`def_finite_product_of_matrices` で `R_1^{(ε(1))}⋯R_{M_col}^{(ε(M_col))}` に開いてから積の順の反転・各因子のエルミート性・因子の可換性を当てる。Lean の `Qproj_conjTranspose` は積の順の反転と各因子のエルミート性を `finiteMatrixProduct_conjTranspose` で、因子の可換性を `CheckFermi.defFactor_comm_of_commute_nOp`（`check_number_operators_commute` (2) と分配律）で当てる。Lean の `Qproj T` の `T : Finset (Fin M)` は `{μ ∈ M̌ ∣ ε(μ) = 1}` である） |
| `x^* Q̌_ε x = ‖Q̌_ε x‖² ≥ 0` | `Ising2D.CheckFermi.star_dotProduct_Qproj_mulVec`（結びの鎖の共役の段は `Ising2D.vecMul_conjTranspose_star`。どちらも `TheoremCPlusEqualsLambda.lean` にある） |

**(1)(2) は無条件である。**
-/
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.CheckFermiInput
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimConjugateIndex
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionThetaGamma
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowStarOfProductAndLinearCombination
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- `star_preserves_norm_and_limits` (1) の線型性で一項を扱う。 -/
private theorem conjTranspose_smul_from_linear (α : ℂ) (A : TensorPow M) :
    (α • A)ᴴ = star α • Aᴴ := by
  have hzero : star (0 : ℂ) = 0 := by
    simpa only [Complex.ofReal_zero] using complex_conjugate_of_real_inclusion (0 : ℝ)
  calc
    (α • A)ᴴ = (α • A + 0)ᴴ :=
      congrArg (fun X : TensorPow M => Xᴴ)
        (matrix_add_zero_matrix_tensorPow (α • A)).symm
    _ = (α • A + (0 : ℂ) • (0 : TensorPow M))ᴴ := by
      rw [zero_smul_tensorPow]
    _ = star α • Aᴴ + star (0 : ℂ) • (0 : TensorPow M)ᴴ :=
      conjTranspose_add_smul_tensorPow α 0 A 0
    _ = star α • Aᴴ + (0 : ℂ) • (0 : TensorPow M)ᴴ := by rw [hzero]
    _ = star α • Aᴴ + 0 := by rw [zero_smul_tensorPow]
    _ = star α • Aᴴ := matrix_add_zero_matrix_tensorPow _

/-- `star_preserves_norm_and_limits` (1) の線型性で二項の和を扱う。 -/
private theorem conjTranspose_add_from_linear (A B : TensorPow M) :
    (A + B)ᴴ = Aᴴ + Bᴴ := by
  have hone : star (1 : ℂ) = 1 := by
    simpa only [← complex_one_eq_ofReal_one] using complex_conjugate_of_real_inclusion (1 : ℝ)
  calc
    (A + B)ᴴ = ((1 : ℂ) • A + (1 : ℂ) • B)ᴴ := by
      rw [one_smul_tensorPow, one_smul_tensorPow]
    _ = star (1 : ℂ) • Aᴴ + star (1 : ℂ) • Bᴴ :=
      conjTranspose_add_smul_tensorPow 1 1 A B
    _ = (1 : ℂ) • Aᴴ + (1 : ℂ) • Bᴴ := by rw [hone]
    _ = Aᴴ + Bᴴ := by rw [one_smul_tensorPow, one_smul_tensorPow]

/-- `star_preserves_norm_and_limits` (1) の線型性を有限和へ反復適用する。 -/
private theorem conjTranspose_finite_sum {ι : Type*} (s : Finset ι) (f : ι → TensorPow M) :
    (∑ i ∈ s, f i)ᴴ = ∑ i ∈ s, (f i)ᴴ := by
  classical
  induction s using Finset.induction_on with
  | empty =>
      simp only [Finset.sum_empty]
      ext k l
      simpa only [matrix_conf_conjTranspose_apply, Matrix.zero_apply,
        Complex.ofReal_zero] using complex_conjugate_of_real_inclusion (0 : ℝ)
  | @insert a s ha ih =>
      rw [Finset.sum_insert ha, Finset.sum_insert ha]
      calc
        (f a + ∑ i ∈ s, f i)ᴴ = (f a)ᴴ + (∑ i ∈ s, f i)ᴴ :=
          conjTranspose_add_from_linear _ _
        _ = (f a)ᴴ + ∑ i ∈ s, (f i)ᴴ := by rw [ih]

/-- 位相因子の複素共役: `\overline{e^{-2πik/M}} = e^{2πik/M}`。 -/
theorem expPhase_conj (M : ℕ) (k : ℤ) :
    star (expPhase M k) = expPhase M (-k) := by
  let x : ℝ := 2 * Real.pi * (k : ℝ) / (M : ℝ)
  have hphase : expPhase M k = Complex.exp ((-Complex.I) * (x : ℂ)) := by
    unfold expPhase x
    congr 1
    push_cast
    ring
  have hphaseNeg : expPhase M (-k) = Complex.exp (Complex.I * (x : ℂ)) := by
    unfold expPhase x
    congr 1
    push_cast
    ring
  calc
    star (expPhase M k)
        = star (Complex.exp ((-Complex.I) * (x : ℂ))) := by rw [hphase]
    _ = star (Complex.exp (-(Complex.I * (x : ℂ)))) := by
      rw [neg_I_mul_eq_neg_of_I_mul]
    _ = star (((Real.cos x : ℝ) : ℂ) - Complex.I * ((Real.sin x : ℝ) : ℂ)) := by
      rw [exp_neg_I_mul_real_eq_cos_sub_I_mul_sin]
    _ = star ((Real.cos x : ℝ) : ℂ) - star (Complex.I * ((Real.sin x : ℝ) : ℂ)) := by
      rw [complex_conjugate_of_difference_eq]
    _ = star ((Real.cos x : ℝ) : ℂ) - star Complex.I * star ((Real.sin x : ℝ) : ℂ) := by
      rw [complex_conjugate_of_product_eq]
    _ = ((Real.cos x : ℝ) : ℂ) - star Complex.I * ((Real.sin x : ℝ) : ℂ) := by
      rw [complex_conjugate_of_real_inclusion (Real.cos x),
        complex_conjugate_of_real_inclusion (Real.sin x)]
    _ = ((Real.cos x : ℝ) : ℂ) - (-Complex.I) * ((Real.sin x : ℝ) : ℂ) := by
      rw [conj_I_eq_neg_I]
    _ = ((Real.cos x : ℝ) : ℂ) + Complex.I * ((Real.sin x : ℝ) : ℂ) := by
      let z : ℂ := Complex.I * ((Real.sin x : ℝ) : ℂ)
      have h₁ : -z + -(-z) = 0 := complex_numbers_form_a_field_add_neg (-z)
      have h₂ : -z + z = 0 :=
        (complex_numbers_form_a_field_add_comm (-z) z).trans
          (complex_numbers_form_a_field_add_neg z)
      have hneg : -(-z) = z := add_left_cancel (h₁.trans h₂.symm)
      calc
        ((Real.cos x : ℝ) : ℂ) - (-Complex.I) * ((Real.sin x : ℝ) : ℂ)
            = ((Real.cos x : ℝ) : ℂ) + -((-Complex.I) * ((Real.sin x : ℝ) : ℂ)) :=
              complex_sub_eq_add_neg _ _
        _ = ((Real.cos x : ℝ) : ℂ) + -(-z) := by rw [neg_I_mul_eq_neg_of_I_mul]
        _ = ((Real.cos x : ℝ) : ℂ) + z := by rw [hneg]
    _ = Complex.exp (Complex.I * (x : ℂ)) := by
      symm
      calc
        Complex.exp (Complex.I * (x : ℂ))
            = Complex.exp ((x : ℂ) * Complex.I) := by rw [complex_numbers_form_a_field_mul_comm Complex.I]
        _ = ((Real.cos x : ℝ) : ℂ) + ((Real.sin x : ℝ) : ℂ) * Complex.I := by
          rw [Complex.exp_mul_I, ← Complex.ofReal_cos, ← Complex.ofReal_sin]
        _ = ((Real.cos x : ℝ) : ℂ) + Complex.I * ((Real.sin x : ℝ) : ℂ) := by
          rw [complex_numbers_form_a_field_mul_comm _ Complex.I]
    _ = expPhase M (-k) := hphaseNeg.symm

theorem checkPhase_conj_star (hM : M ≠ 0) (k μ : ℤ) :
    star (checkPhase M k μ) = checkPhase M k ((M : ℤ) + 1 - μ) := by
  rw [checkPhase, expPhase_conj, checkPhase_conj hM]

/-- **人手証明 (2)**: `Ž_μ^* = Ž_{M+1-μ}`。 -/
theorem checkZ_conjTranspose (hM : M ≠ 0) (μ : ℤ) :
    (checkZ M μ)ᴴ = checkZ M ((M : ℤ) + 1 - μ) := by
  rw [checkZ, checkZ, conjTranspose_finite_sum]
  refine Finset.sum_congr rfl fun j _ => ?_
  calc
    (checkPhase M (finIndexToZZ M j) μ • Z j)ᴴ
        = star (checkPhase M (finIndexToZZ M j) μ) • (Z j)ᴴ :=
          conjTranspose_smul_from_linear _ _
    _ = checkPhase M (finIndexToZZ M j) ((M : ℤ) + 1 - μ) • Z j := by
      rw [Z_conjTranspose, checkPhase_conj_star hM]

/-- **人手証明 (2)**: `Y̌_μ^* = Y̌_{M+1-μ}`。 -/
theorem checkY_conjTranspose (hM : M ≠ 0) (μ : ℤ) :
    (checkY M μ)ᴴ = checkY M ((M : ℤ) + 1 - μ) := by
  rw [checkY, checkY, conjTranspose_finite_sum]
  refine Finset.sum_congr rfl fun j _ => ?_
  calc
    (checkPhase M (finIndexToZZ M j) μ • Y j)ᴴ
        = star (checkPhase M (finIndexToZZ M j) μ) • (Y j)ᴴ :=
          conjTranspose_smul_from_linear _ _
    _ = checkPhase M (finIndexToZZ M j) ((M : ℤ) + 1 - μ) • Y j := by
      rw [Y_conjTranspose, checkPhase_conj_star hM]

end Ising2D
