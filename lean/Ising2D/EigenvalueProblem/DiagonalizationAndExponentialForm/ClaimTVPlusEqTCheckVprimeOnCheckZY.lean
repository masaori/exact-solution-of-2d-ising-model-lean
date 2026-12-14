/-
# `T_{(V^{(+)})}` と `T_{(V̌')}` は `Ž, Y̌` 上で一致する

対応する人手証明のラベル: `T_V_plus_eq_T_check_Vprime_on_check_Z_Y`
（`structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の
`evenfermi_007_claim_T_eq_on_check_Z_Y`）

## 人手証明との対応

行ベクトルと `2×2` 行列の積 `(A_0, B_0) G` は `Ising2D.rowMul`、その結合律は `rowMul_rowMul`、
`(ψ̌_μ^†, ψ̌_μ) = (Ž_μ, Y̌_μ) P̌_μ` は `checkPsi_row_eq_rowMul_checkPmat`
（いずれも `ClaimCommutationVPlusCheckPsi.lean`）である。

| 人手の箇所 | Lean |
| --- | --- |
| 準備 1（`ψ̌_μ^†, ψ̌_μ` を `Ž_μ, Y̌_μ` で書く 7 個の等号） | `checkPsi_row_eq_rowMul_checkPmat`（`ClaimCommutationVPlusCheckPsi.lean`） |
| 準備 2 の鎖 `X_l = q_{1l}Ψ_1 + q_{2l}Ψ_2`（`P̌_μ P̌_μ^{-1} = I` から 14 個の等号） | `rowMul_one_checkZY` の単一非零項の有限和、`rowMul_rowMul` の二重和の鎖、`checkZY_row_eq_rowMul_checkPmat_inv`、`checkZ_eq_checkPmat_inv_col`・`checkY_eq_checkPmat_inv_col` |
| 準備 2 が使う `P̌_μ P̌_μ^{-1} = I` | `Matrix.mul_nonsing_inv` と `det_checkPmat_ne_zero`（`diagonalization_check_P_D`） |
| 準備 3（`T_{(V^{(+)})} = T_{V^{(+)}}`、`T_{(V̌')} = T_{V̌'}`） | 呼び出し元が `TConj` の線型写像を渡すこと |
| 本体の 10 個の等号（`l = 1, 2`） | `eq_on_checkZY_of_eq_on_checkPsi` の 2 つの `calc` と `TVPlus_eq_TCheckVprime_on_checkZY` の 2 つの `calc` |

準備 2 の最初の三行は `rowMul_one_checkZY` が、残る成分の和の入れ替えは `rowMul_rowMul` が受け持つ。
本体の一本の鎖は、`TVPlus_eq_TCheckVprime_on_checkZY_generic` と実際の転送行列への特殊化に分けて書く。

`eq_on_checkZY_of_eq_on_checkPsi` は任意の ℂ 線型写像で述べる。
`TVPlus_eq_TCheckVprime_on_checkZY_generic` は `T_{(V̌')}` の側に可逆元 `V̌'` による共役を渡し、
`T_{(V^{(+)})}` の側を引数として受け取る。本文に対応する `TVPlus_eq_TCheckVprime_on_checkZY` は
`T_V_plus_is_conjugation` を引いて実際の転送行列の作用をこの一般形へ運ぶ。

必要十分版は `Ising2D/NecSuf/RowVectorRightInverse.lean`、そこからの導出は `ClaimTVPlusEqTCheckVprimeOnCheckZYFromNecSuf.lean`。

人手の `q_{ij}` は `(checkPmat P.const M μ)⁻¹` の成分で、添字は `q_{11} = q 0 0`、`q_{21} = q 1 0`、
`q_{12} = q 0 1`、`q_{22} = q 1 1` である。`diagonalization_check_P_D` は `P : IsingParam` を取るので、
人手の statement の `K_1, K_2 ∈ ℝ_{>0}` を `P` で受け取る。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimActionTCheckVprime
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimCommutationVPlusCheckPsi
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimCheckFermiActionsUnconditional
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimTActionsOnCheck
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesWithSingleNonzeroTerm
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimComplexExpOfRealArgument

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## 人手 Step 1: `Ž_μ, Y̌_μ` を `ψ̌_μ^†, ψ̌_μ` で書く -/

/-- 単位行列との行ベクトル積。人手の準備 2 の最初の三行を、各成分の有限和で読む。 -/
private theorem rowMul_one_checkZY (p : TensorPow M × TensorPow M) :
    rowMul p (1 : Matrix (Fin 2) (Fin 2) ℂ) = p := by
  let X : Fin 2 → TensorPow M := ![p.1, p.2]
  have hcol (l : Fin 2) :
      (∑ i : Fin 2, (1 : Matrix (Fin 2) (Fin 2) ℂ) i l • X i) = X l := by
    have hzero (i : Fin 2) (hi : i ≠ l) :
        (1 : Matrix (Fin 2) (Fin 2) ℂ) i l • X i = 0 := by
      have hentry : (1 : Matrix (Fin 2) (Fin 2) ℂ) i l = 0 := by simp [hi]
      rw [hentry]
      exact zero_smul_tensorPow (X i)
    calc
      (∑ i : Fin 2, (1 : Matrix (Fin 2) (Fin 2) ℂ) i l • X i)
          = (1 : Matrix (Fin 2) (Fin 2) ℂ) l l • X l :=
            finite_sum_of_matrices_with_single_nonzero_term _ l hzero
      _ = X l := by
        have hdiag : (1 : Matrix (Fin 2) (Fin 2) ℂ) l l = 1 := by simp
        rw [hdiag]
        exact one_smul_tensorPow (X l)
  apply Prod.ext
  · convert hcol 0 using 1 <;> simp [rowMul, X, Fin.sum_univ_two]
  · convert hcol 1 using 1 <;> simp [rowMul, X, Fin.sum_univ_two]

/-- **人手 Step 1 の鎖**: `(Ž_μ, Y̌_μ) = (ψ̌_μ^†, ψ̌_μ) P̌_μ^{-1}`。 -/
theorem checkZY_row_eq_rowMul_checkPmat_inv (P : IsingParam) (hM : M ≠ 0) (μ : ℤ) :
    (checkZ M μ, checkY M μ)
      = rowMul (checkPsiDag P.const M μ, checkPsi P.const M μ) (checkPmat P.const M μ)⁻¹ := by
  have hdet : IsUnit (checkPmat P.const M μ).det :=
    isUnit_iff_ne_zero.2 (det_checkPmat_ne_zero P hM μ)               -- `det P̌_μ ≠ 0`
  calc (checkZ M μ, checkY M μ)
      = rowMul (checkZ M μ, checkY M μ) (checkPmat P.const M μ * (checkPmat P.const M μ)⁻¹) := by
        rw [Matrix.mul_nonsing_inv _ hdet, rowMul_one_checkZY]         -- `P̌_μ P̌_μ^{-1} = I`、人手の準備 2 の最初の三行
    _ = rowMul (rowMul (checkZ M μ, checkY M μ) (checkPmat P.const M μ)) (checkPmat P.const M μ)⁻¹ :=
        (rowMul_rowMul _ _ _).symm                                      -- 結合律
    _ = rowMul (checkPsiDag P.const M μ, checkPsi P.const M μ) (checkPmat P.const M μ)⁻¹ := by
        rw [checkPsi_row_eq_rowMul_checkPmat]                           -- `ψ̌_μ^†, ψ̌_μ` の定義

/-- **人手 Step 1 の「すなわち」の第 1 式**: `Ž_μ = q_{11} ψ̌_μ^† + q_{21} ψ̌_μ`（`q := P̌_μ^{-1}`）。 -/
theorem checkZ_eq_checkPmat_inv_col (P : IsingParam) (hM : M ≠ 0) (μ : ℤ) :
    checkZ M μ
      = (checkPmat P.const M μ)⁻¹ 0 0 • checkPsiDag P.const M μ
        + (checkPmat P.const M μ)⁻¹ 1 0 • checkPsi P.const M μ :=
  congrArg Prod.fst (checkZY_row_eq_rowMul_checkPmat_inv P hM μ)        -- 行ベクトルと `2×2` 行列の積の定義

/-- **人手 Step 1 の「すなわち」の第 2 式**: `Y̌_μ = q_{12} ψ̌_μ^† + q_{22} ψ̌_μ`（`q := P̌_μ^{-1}`）。 -/
theorem checkY_eq_checkPmat_inv_col (P : IsingParam) (hM : M ≠ 0) (μ : ℤ) :
    checkY M μ
      = (checkPmat P.const M μ)⁻¹ 0 1 • checkPsiDag P.const M μ
        + (checkPmat P.const M μ)⁻¹ 1 1 • checkPsi P.const M μ :=
  congrArg Prod.snd (checkZY_row_eq_rowMul_checkPmat_inv P hM μ)        -- 行ベクトルと `2×2` 行列の積の定義

/-! ## 人手 Step 3: フェルミオン上の一致を線型性で `Ž, Y̌` へ移す -/

/-- **人手 Step 3**: 2 つの ℂ 線型写像が `ψ̌_μ^†` と `ψ̌_μ` の上で一致すれば、`Ž_μ` と `Y̌_μ` の上でも一致する。 -/
theorem eq_on_checkZY_of_eq_on_checkPsi (P : IsingParam) (hM : M ≠ 0) (μ : ℤ)
    {T₁ T₂ : TensorPow M → TensorPow M} (hT₁lin : PreservesLinComb T₁) (hT₂lin : PreservesLinComb T₂)
    (hdag : T₁ (checkPsiDag P.const M μ) = T₂ (checkPsiDag P.const M μ))
    (hpsi : T₁ (checkPsi P.const M μ) = T₂ (checkPsi P.const M μ)) :
    T₁ (checkZ M μ) = T₂ (checkZ M μ) ∧ T₁ (checkY M μ) = T₂ (checkY M μ) := by
  set q := (checkPmat P.const M μ)⁻¹
  set a := checkPsiDag P.const M μ
  set b := checkPsi P.const M μ
  constructor
  · calc T₁ (checkZ M μ)
        = T₁ (q 0 0 • a + q 1 0 • b) := by
          rw [← checkZ_eq_checkPmat_inv_col P hM μ]                     -- Step 1
      _ = q 0 0 • T₁ a + q 1 0 • T₁ b := by
          rw [hT₁lin]                                                   -- `T₁` の線型性
      _ = q 0 0 • T₂ a + q 1 0 • T₂ b := by
          rw [hdag, hpsi]                                               -- Step 2
      _ = T₂ (q 0 0 • a + q 1 0 • b) := by
          rw [hT₂lin]                                                   -- `T₂` の線型性
      _ = T₂ (checkZ M μ) := by
          rw [← checkZ_eq_checkPmat_inv_col P hM μ]                     -- Step 1
  · calc T₁ (checkY M μ)
        = T₁ (q 0 1 • a + q 1 1 • b) := by
          rw [← checkY_eq_checkPmat_inv_col P hM μ]                     -- Step 1
      _ = q 0 1 • T₁ a + q 1 1 • T₁ b := by
          rw [hT₁lin]                                                   -- `T₁` の線型性
      _ = q 0 1 • T₂ a + q 1 1 • T₂ b := by
          rw [hdag, hpsi]                                               -- Step 2
      _ = T₂ (q 0 1 • a + q 1 1 • b) := by
          rw [hT₂lin]                                                   -- `T₂` の線型性
      _ = T₂ (checkY M μ) := by
          rw [← checkY_eq_checkPmat_inv_col P hM μ]                     -- Step 1

/-- `T_V_plus_eq_T_check_Vprime_on_check_Z_Y` の作用写像を引数に取る補助形（Step 2 の 2 つの鎖を `calc` で書き、Step 3 へ渡す）。

`T_{(V^{(+)})}` の側は `commutation_V_plus_check_psi` の二つの作用を仮定として受け取る。
`T_{(V̌')}` の側は `action_of_T_check_Vprime_on_check_psi` の作用を受け取る。 -/
theorem TVPlus_eq_TCheckVprime_on_checkZY_generic (P : IsingParam) (g : ℤ → ℂ) (hM : M ≠ 0)
    {TPlus : TensorPow M → TensorPow M} (hTPluslin : PreservesLinComb TPlus)
    (hcomm : ∀ j : Fin M,
      TPlus (checkPsiDag P.const M (finIndexToZZ M j)) =
        Complex.exp (g (finIndexToZZ M j)) • checkPsiDag P.const M (finIndexToZZ M j)
      ∧ TPlus (checkPsi P.const M (finIndexToZZ M j)) =
        Complex.exp (-g (finIndexToZZ M j)) • checkPsi P.const M (finIndexToZZ M j))
    (hcheck : ∀ j : Fin M,
      TConj (checkVprimeUnits P.const M g) (checkPsiDag P.const M (finIndexToZZ M j)) =
        Complex.exp (g (finIndexToZZ M j)) • checkPsiDag P.const M (finIndexToZZ M j)
      ∧ TConj (checkVprimeUnits P.const M g) (checkPsi P.const M (finIndexToZZ M j)) =
        Complex.exp (-g (finIndexToZZ M j)) • checkPsi P.const M (finIndexToZZ M j))
    (j : Fin M) :
    TPlus (checkZ M (finIndexToZZ M j))
        = TConj (checkVprimeUnits P.const M g) (checkZ M (finIndexToZZ M j))
      ∧ TPlus (checkY M (finIndexToZZ M j))
        = TConj (checkVprimeUnits P.const M g) (checkY M (finIndexToZZ M j)) := by
  have hcomm := hcomm j
  have hcheck := hcheck j
  refine eq_on_checkZY_of_eq_on_checkPsi (T₁ := TPlus)
    (T₂ := (TConj (checkVprimeUnits P.const M g))) P hM (finIndexToZZ M j)
    hTPluslin (TConj_preservesLinComb _) ?_ ?_
  · calc TPlus (checkPsiDag P.const M (finIndexToZZ M j))
        = Complex.exp (g (finIndexToZZ M j)) • checkPsiDag P.const M (finIndexToZZ M j) :=
          hcomm.1                                                       -- `V^{(+)}` と `ψ̌` の交換関係
      _ = TConj (checkVprimeUnits P.const M g) (checkPsiDag P.const M (finIndexToZZ M j)) :=
          hcheck.1.symm                                                 -- `T_{(V̌')}` の `ψ̌` への作用
  · calc TPlus (checkPsi P.const M (finIndexToZZ M j))
        = Complex.exp (-g (finIndexToZZ M j)) • checkPsi P.const M (finIndexToZZ M j) :=
          hcomm.2                                                       -- `V^{(+)}` と `ψ̌` の交換関係
      _ = TConj (checkVprimeUnits P.const M g) (checkPsi P.const M (finIndexToZZ M j)) :=
          hcheck.2.symm                                                 -- `T_{(V̌')}` の `ψ̌` への作用


/-- `T_V_plus_eq_T_check_Vprime_on_check_Z_Y` の実際の転送行列に対する形。
本文の `T_{(V^{(+)})} = T_{V^{(+)}}` を `TVPlus_eq_TConj` で読む。 -/
theorem TVPlus_eq_TCheckVprime_on_checkZY (P : IsingParam) (hM : M ≠ 0) (j : Fin M) :
    TV (V1plusHalfUnits M (P.K1 : ℂ)) (V2Units M P.K2_pos)
        (checkZ M (finIndexToZZ M j)) =
      TConj (checkVprimeUnits P.const M (gammaTildeC P M)) (checkZ M (finIndexToZZ M j))
    ∧ TV (V1plusHalfUnits M (P.K1 : ℂ)) (V2Units M P.K2_pos)
        (checkY M (finIndexToZZ M j)) =
      TConj (checkVprimeUnits P.const M (gammaTildeC P M)) (checkY M (finIndexToZZ M j)) := by
  let hunit : IsUnit (VPlusOfTransfer M (P.K1 : ℂ) P.K2) :=
    isUnit_VPlus P.K2_pos (P.K1 : ℂ)
  have hunit_eq : hunit.unit = VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ) := by
    apply Units.ext
    rw [hunit.unit_spec, VPlusOfTransferUnits_val]
  have hconj :
      TV (V1plusHalfUnits M (P.K1 : ℂ)) (V2Units M P.K2_pos) =
        TConj (VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ)) := by
    calc
      TV (V1plusHalfUnits M (P.K1 : ℂ)) (V2Units M P.K2_pos) =
          TConj hunit.unit := by
            rw [hunit_eq]
            exact TVPlus_eq_TConj P.K2_pos (P.K1 : ℂ)
      _ = TConj (VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ)) := by rw [hunit_eq]
  have h := TVPlus_eq_TCheckVprime_on_checkZY_generic P (gammaTildeC P M) hM
    (TConj_preservesLinComb _)
    (fun k => TVPlus_checkPsiDag_checkPsi P hM (finIndexToZZ M k))
    (fun k => by
      obtain ⟨hd, hp⟩ := TCheckVprime_checkPsi_pair P hM k
      constructor
      · simpa only [gammaTildeC, complex_exp_of_real_argument] using hd
      · simpa only [gammaTildeC, ← Complex.ofReal_neg, complex_exp_of_real_argument] using hp) j
  constructor
  · calc
      TV (V1plusHalfUnits M (P.K1 : ℂ)) (V2Units M P.K2_pos)
          (checkZ M (finIndexToZZ M j)) =
          TConj (VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ))
            (checkZ M (finIndexToZZ M j)) := congrFun hconj _
      _ = TConj (checkVprimeUnits P.const M (gammaTildeC P M))
            (checkZ M (finIndexToZZ M j)) := h.1
  · calc
      TV (V1plusHalfUnits M (P.K1 : ℂ)) (V2Units M P.K2_pos)
          (checkY M (finIndexToZZ M j)) =
          TConj (VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ))
            (checkY M (finIndexToZZ M j)) := congrFun hconj _
      _ = TConj (checkVprimeUnits P.const M (gammaTildeC P M))
            (checkY M (finIndexToZZ M j)) := h.2

end Ising2D
