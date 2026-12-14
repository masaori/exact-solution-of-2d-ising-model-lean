/-
# `T_{(V^{(+)})} = T_{(V̌')}`

対応する人手証明のラベル: `T_V_plus_eq_T_check_Vprime`
（`structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
`evenfermi_008_claim_T_eq`）

## 形式化の方針

原文 Step 1〜4 に合わせ、両共役が一致する行列の集合について、単位・加法・複素スカラー倍・乗法への閉性を示す。
復元公式から `check(Z), check(Y)` の生成性を適用し、一致集合が全行列であることを得る。

**本ファイルは `V^{(+)}` の定義（014 章）に依存しない。**
「可逆元による共役どうしが `Ž, Y̌` 上で一致すれば全体で一致する」という形で述べており、
`V^{(+)}` はその特殊化にすぎない。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimTVPlusEqTCheckVprimeOnCheckZY
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRecoverZYFromCheckZY
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowConjugationPreservesSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowConjugationPreservesScalarMultiple
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowConjugationPreservesFiniteSum
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimTensorPowConjugationIsRingHom

namespace Ising2D

variable {M : ℕ}

/-- **原文 `T_V_plus_eq_T_check_Vprime`**（`V^{(+)}` に依存しない一般形）。

`Ž_μ, Y̌_μ`（`μ ∈ 𝓜̌`）の上で一致する 2 つの共役は、`Mat(2^M,ℂ)` の全体で一致する。 -/
theorem TConj_eq_of_eq_on_checkZY (hM : M ≠ 0) (u v : (TensorPow M)ˣ)
    (hZ : ∀ j : Fin M,
      TConj u (checkZ M (finIndexToZZ M j)) = TConj v (checkZ M (finIndexToZZ M j)))
    (hY : ∀ j : Fin M,
      TConj u (checkY M (finIndexToZZ M j)) = TConj v (checkY M (finIndexToZZ M j))) :
    ∀ x : TensorPow M, TConj u x = TConj v x := by
  let E : Set (TensorPow M) := {x | TConj u x = TConj v x}
  have hone (w : (TensorPow M)ˣ) : TConj w 1 = 1 := by
    exact Conjugation.conj_one_tensorPow (w : TensorPow M)
      (((w⁻¹ : (TensorPow M)ˣ) : TensorPow M)) (Units.mul_inv w) (Units.inv_mul w)
  have hadd (w : (TensorPow M)ˣ) (a b : TensorPow M) :
      TConj w (a + b) = TConj w a + TConj w b := by
    simpa only [TConj_apply] using
      (conj_add_tensorPow (w : TensorPow M) (((w⁻¹ : (TensorPow M)ˣ) : TensorPow M))
        (Units.mul_inv w) (Units.inv_mul w) a b)
  have hsmul (w : (TensorPow M)ˣ) (c : ℂ) (a : TensorPow M) :
      TConj w (c • a) = c • TConj w a := by
    simpa only [TConj_apply] using
      (conj_smul_tensorPow (w : TensorPow M)
        (((w⁻¹ : (TensorPow M)ˣ) : TensorPow M)) (Units.mul_inv w) (Units.inv_mul w) c a)
  have hsum (w : (TensorPow M)ˣ) (X : Fin M → TensorPow M) :
      TConj w (∑ j, X j) = ∑ j, TConj w (X j) := by
    cases M with
    | zero => exact (hM rfl).elim
    | succ r =>
        simpa only [TConj_apply] using
          (conj_finite_sum_tensorPow (w : TensorPow (r + 1))
            (((w⁻¹ : (TensorPow (r + 1))ˣ) : TensorPow (r + 1)))
            (Units.mul_inv w) (Units.inv_mul w) r X)
  have hmul (w : (TensorPow M)ˣ) (a b : TensorPow M) :
      TConj w (a * b) = TConj w a * TConj w b := by
    exact Conjugation.conj_mul_tensorPow (w : TensorPow M)
      (((w⁻¹ : (TensorPow M)ˣ) : TensorPow M)) (Units.mul_inv w) (Units.inv_mul w) a b
  have hE : MatrixClosed M E := {
    containsOne := by
      change TConj u 1 = TConj v 1
      rw [hone u, hone v]
    closedAdd := by
      intro a b ha hb
      change TConj u (a + b) = TConj v (a + b)
      rw [hadd u, hadd v, ha, hb]
    closedSmul := by
      intro c a ha
      change TConj u (c • a) = TConj v (c • a)
      rw [hsmul u, hsmul v, ha]
    closedMul := by
      intro a b ha hb
      change TConj u (a * b) = TConj v (a * b)
      rw [hmul u, hmul v, ha, hb] }
  have hFourier (X : Fin M → TensorPow M)
      (hX : ∀ j, TConj u (X j) = TConj v (X j)) (m : Fin M) :
      TConj u (((M : ℂ))⁻¹ • ∑ μ : Fin M,
        checkPhase M (-(finIndexToZZ M m)) (finIndexToZZ M μ) • X μ) =
      TConj v (((M : ℂ))⁻¹ • ∑ μ : Fin M,
        checkPhase M (-(finIndexToZZ M m)) (finIndexToZZ M μ) • X μ) := by
    let a : Fin M → ℂ := fun μ => checkPhase M (-(finIndexToZZ M m)) (finIndexToZZ M μ)
    calc
      TConj u (((M : ℂ))⁻¹ • ∑ μ : Fin M, a μ • X μ)
          = ((M : ℂ))⁻¹ • TConj u (∑ μ : Fin M, a μ • X μ) := hsmul u _ _
      _ = ((M : ℂ))⁻¹ • ∑ μ : Fin M, TConj u (a μ • X μ) := by rw [hsum u]
      _ = ((M : ℂ))⁻¹ • ∑ μ : Fin M, a μ • TConj u (X μ) := by simp_rw [hsmul u]
      _ = ((M : ℂ))⁻¹ • ∑ μ : Fin M, a μ • TConj v (X μ) := by simp_rw [hX]
      _ = ((M : ℂ))⁻¹ • ∑ μ : Fin M, TConj v (a μ • X μ) := by simp_rw [hsmul v]
      _ = ((M : ℂ))⁻¹ • TConj v (∑ μ : Fin M, a μ • X μ) := by rw [hsum v]
      _ = TConj v (((M : ℂ))⁻¹ • ∑ μ : Fin M, a μ • X μ) := (hsmul v _ _).symm
  have hZorig (m : Fin M) : TConj u (Z m) = TConj v (Z m) := by
    rw [Z_eq_inverse_dft_check hM m]
    exact hFourier (fun μ => checkZ M (finIndexToZZ M μ)) hZ m
  have hYorig (m : Fin M) : TConj u (Y m) = TConj v (Y m) := by
    rw [Y_eq_inverse_dft_check hM m]
    exact hFourier (fun μ => checkY M (finIndexToZZ M μ)) hY m
  have hZY : ZYClosed M E := { hE with containsZ := hZorig, containsY := hYorig }
  intro x
  have hx : x ∈ ZYGenerated M := by rw [Z_Y_generate_algebra]; trivial
  change x ∈ E
  exact hx E hZY

/-- **原文 `T_V_plus_eq_T_check_Vprime` の生成元から全行列への段**。

二つの共役写像が `Ž_μ, Y̌_μ` 上で一致することを仮定する。 -/
theorem TVPlus_eq_TCheckVprime (P : IsingParam) (g : ℤ → ℂ) (hM : M ≠ 0)
    (uPlus : (TensorPow M)ˣ)
    (hZY : ∀ j : Fin M,
      TConj uPlus (checkZ M (finIndexToZZ M j)) =
        TConj (checkVprimeUnits P.const M g) (checkZ M (finIndexToZZ M j))
      ∧ TConj uPlus (checkY M (finIndexToZZ M j)) =
        TConj (checkVprimeUnits P.const M g) (checkY M (finIndexToZZ M j))) :
    ∀ x : TensorPow M, TConj uPlus x = TConj (checkVprimeUnits P.const M g) x :=
  TConj_eq_of_eq_on_checkZY hM uPlus (checkVprimeUnits P.const M g)
    (fun j => (hZY j).1) (fun j => (hZY j).2)

end Ising2D
