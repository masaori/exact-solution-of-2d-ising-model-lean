/-
# `V^{(+)} = c V̌'`（定数倍を除いて一致）— **本章の結論**

対応する人手証明のラベル: `V_plus_eq_c_check_Vprime`
（`structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
`evenfermi_009_claim_V_plus_eq_c_Vprime`）

## 形式化の方針

原文 Step 1〜5（`W := (V̌')^{-1}V^{(+)}` が可逆 → `W` はすべての元と可換 →
`centralizer_is_scalar` で `W = cI` → `c ≠ 0` → 結論）をそのまま追う。

**本ファイルは `V^{(+)}` の定義（014 章）に依存しない。**
「共役が一致する 2 つの可逆元は定数倍を除いて等しい」という形で述べており、
原文の主張はその特殊化で、`V^{(+)}` について述べた具体版は `ClaimCheckFermiResultsUnconditional.lean` の
`VPlus_eq_smul_checkVprime_of_dual` である。008 章の `V_eq_Vprime` と同じく
クリフォード群には依存しない。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimTVPlusEqTCheckVprime
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.LemmaCentralizerIsScalar
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixProductAndSumEquations
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimTensorPowConjugationIsRingHom
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative

namespace Ising2D

variable {M : ℕ}

private theorem tensorPow_units_mul_inv_rev (g h : (TensorPow M)ˣ) :
    (((g * h)⁻¹ : (TensorPow M)ˣ) : TensorPow M) =
      (((h⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
        ((g⁻¹ : (TensorPow M)ˣ) : TensorPow M)) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let G : (Matrix (Fin n) (Fin n) ℂ)ˣ :=
    ⟨numberedMatrix σ (g : TensorPow M), numberedMatrix σ ((g⁻¹ : (TensorPow M)ˣ) : TensorPow M),
      by rw [← numberedMatrix_mul hord hσ, g.mul_inv, numberedMatrix_one hσ],
      by rw [← numberedMatrix_mul hord hσ, g.inv_mul, numberedMatrix_one hσ]⟩
  let H : (Matrix (Fin n) (Fin n) ℂ)ˣ :=
    ⟨numberedMatrix σ (h : TensorPow M), numberedMatrix σ ((h⁻¹ : (TensorPow M)ˣ) : TensorPow M),
      by rw [← numberedMatrix_mul hord hσ, h.mul_inv, numberedMatrix_one hσ],
      by rw [← numberedMatrix_mul hord hσ, h.inv_mul, numberedMatrix_one hσ]⟩
  let U : (Matrix (Fin n) (Fin n) ℂ)ˣ :=
    ⟨numberedMatrix σ ((g * h : (TensorPow M)ˣ) : TensorPow M),
      numberedMatrix σ (((g * h)⁻¹ : (TensorPow M)ˣ) : TensorPow M),
      by rw [← numberedMatrix_mul hord hσ, (g * h).mul_inv, numberedMatrix_one hσ],
      by rw [← numberedMatrix_mul hord hσ, (g * h).inv_mul, numberedMatrix_one hσ]⟩
  have hU : (U : Matrix (Fin n) (Fin n) ℂ) =
      (G : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ) := by
    change numberedMatrix σ (((g * h : (TensorPow M)ˣ) : TensorPow M)) =
      numberedMatrix σ (g : TensorPow M) * numberedMatrix σ (h : TensorPow M)
    rw [Units.val_mul, numberedMatrix_mul hord hσ]
  apply numberedMatrix_injective hord hσ
  rw [numberedMatrix_mul hord hσ]
  exact Conjugation.units_mul_inv_rev_matrix G H U hU

private theorem TConj_comp_tensorPow (g h : (TensorPow M)ˣ) (x : TensorPow M) :
    TConj (g * h) x = TConj g (TConj h x) := by
  rw [TConj_apply, TConj_apply, TConj_apply, tensorPow_units_mul_inv_rev]
  simp only [Units.val_mul]
  exact (Conjugation.conj_comp_tensorPow (g : TensorPow M) ((g⁻¹ : (TensorPow M)ˣ) : TensorPow M)
    (h : TensorPow M) ((h⁻¹ : (TensorPow M)ˣ) : TensorPow M)
    g.mul_inv g.inv_mul h.mul_inv h.inv_mul x).symm

/-- **原文 `V_plus_eq_c_check_Vprime` の Step 1・Step 2**:
共役が一致すれば `W := v^{-1}u` はすべての元と可換。 -/
theorem commute_of_TConj_eq (u v : (TensorPow M)ˣ)
    (h : ∀ x : TensorPow M, TConj u x = TConj v x) (x : TensorPow M) :
    ((v⁻¹ * u : (TensorPow M)ˣ) : TensorPow M) * x
      = x * ((v⁻¹ * u : (TensorPow M)ˣ) : TensorPow M) := by
  have hWx : TConj (v⁻¹ * u) x = x := by
    rw [TConj_comp_tensorPow]
    show TConj v⁻¹ (TConj u x) = x
    rw [h x]
    calc ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) * ((v : TensorPow M) * x * ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M))
          * (v : TensorPow M)
        = ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M)
            * ((v : TensorPow M) * x * (((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) * (v : TensorPow M))) := by
          rw [mat_mult_associative_tensorPow, mat_mult_associative_tensorPow ((v : TensorPow M) * x)]
      _ = ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) * ((v : TensorPow M) * x) := by
          rw [Units.inv_mul, mul_identity_matrix_tensorPow]
      _ = (((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) * (v : TensorPow M)) * x :=
          (mat_mult_associative_tensorPow _ _ _).symm
      _ = x := by rw [Units.inv_mul, identity_matrix_mul_tensorPow]
  rw [TConj_apply] at hWx
  calc ((v⁻¹ * u : (TensorPow M)ˣ) : TensorPow M) * x
      = (((v⁻¹ * u : (TensorPow M)ˣ) : TensorPow M) * x
          * (((v⁻¹ * u : (TensorPow M)ˣ)⁻¹ : (TensorPow M)ˣ) : TensorPow M))
        * ((v⁻¹ * u : (TensorPow M)ˣ) : TensorPow M) := by
        rw [mat_mult_associative_tensorPow, Units.inv_mul, mul_identity_matrix_tensorPow]
    _ = x * ((v⁻¹ * u : (TensorPow M)ˣ) : TensorPow M) := by rw [hWx]

/-- **原文 `V_plus_eq_c_check_Vprime`**（`V^{(+)}` に依存しない一般形）:
共役が一致する 2 つの可逆元は、`0` でないスカラー倍を除いて等しい。 -/
theorem exists_smul_of_TConj_eq (u v : (TensorPow M)ˣ)
    (h : ∀ x : TensorPow M, TConj u x = TConj v x) :
    ∃ c : ℂ, c ≠ 0 ∧ (u : TensorPow M) = c • (v : TensorPow M) := by
  set W : (TensorPow M)ˣ := v⁻¹ * u with hWdef
  obtain ⟨c, hc⟩ := centralizer_is_scalar (W : TensorPow M) (commute_of_TConj_eq u v h)
  have hWne : (W : TensorPow M) ≠ 0 := by
    intro hzero
    have : (1 : TensorPow M) = 0 := by
      have := W.mul_inv
      rw [hzero, zero_matrix_mul_tensorPow] at this
      exact this.symm
    -- `I` の対角成分は `1_ℂ`、`O` の成分は `0_ℂ`
    have hentry : (1 : ℂ) = 0 :=
      (Matrix.one_apply_eq (fun _ => 0 : Conf M)).symm.trans (congrFun (congrFun this (fun _ => 0)) (fun _ => 0))
    exact one_ne_zero (show (1 : ℝ) = 0 from congrArg Complex.re hentry)
  have hc0 : c ≠ 0 := by
    intro hc0
    apply hWne
    rw [hc, hc0, zero_smul_tensorPow]
  refine ⟨c, hc0, ?_⟩
  have huv : (u : TensorPow M) = (v : TensorPow M) * (W : TensorPow M) := by
    rw [hWdef, Units.val_mul, ← mat_mult_associative_tensorPow, Units.mul_inv, identity_matrix_mul_tensorPow]
  calc (u : TensorPow M)
      = (v : TensorPow M) * (W : TensorPow M) := huv
    _ = (v : TensorPow M) * (c • (1 : TensorPow M)) := by rw [hc]
    _ = c • ((v : TensorPow M) * (1 : TensorPow M)) := mul_smul_matrix_tensorPow _ _ _
    _ = c • (v : TensorPow M) := by rw [mul_identity_matrix_tensorPow]

end Ising2D
