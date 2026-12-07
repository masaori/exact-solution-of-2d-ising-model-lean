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
    simpa only [TConj_apply, TConjMatrix, zero_smul, add_zero] using
      (linearity_of_T_on_check w c 0 a 0)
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
  have hAll : E = ZYGenerated M :=
    (checkZ_checkY_generate_algebra hM E hE hZ hY).trans (Z_Y_generate_algebra M).symm
  intro x
  have hx : x ∈ ZYGenerated M := by rw [Z_Y_generate_algebra]; trivial
  change x ∈ E
  rw [hAll]
  exact hx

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
