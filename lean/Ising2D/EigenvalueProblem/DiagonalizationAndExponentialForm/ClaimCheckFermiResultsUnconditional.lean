/-
# 015 章の成果を入れて本章の仮定を落とす（`γ_2 ≠ 0`・`λ_± = e^{±γ}`・重み `γ(θ̃_μ)`）

対応する人手証明のラベル（本ファイルは新しい主張を立てず、既出の主張から
015 章由来の仮定を除去するだけ）:
`def_check_fermi`, `anticommutator_of_check_psi`, `commutation_V_plus_check_psi`,
`action_of_T_check_Vprime_on_check_psi`, `T_V_plus_eq_T_check_Vprime_on_check_Z_Y`,
`T_V_plus_eq_T_check_Vprime`, `V_plus_eq_c_check_Vprime`

## 経緯

本章（016）の形式化を進めている間に、並行セッションの 015 章
（`Ising2D/Part015/`）が `origin/main` に入った。そこで用意された

* `Ising2D.gamma2_thetaTilde_ne_zero_checkIndex`（`γ_2(θ̃_μ) ≠ 0`、無条件）
* `Ising2D.gammaTilde` と `Ising2D.lambdaPlusR_eq_exp` / `lambdaMinusR_eq_exp`
  （`λ_{±,μ} = e^{±γ(θ̃_μ)}`）
* `Ising2D.checkPmat`（原文の `P̌_μ`）

を使って、016 章の各定理から 015 章由来の仮定をすべて落とす。
**残るのは 014 章の `T_V_plus_check_Z_Y`（`hT`）だけ**である。

## `def_check_fermi` と `P̌_μ` の突き合わせ

`Ising2D/EigenvalueProblem/DiagonalizationAndExponentialForm/DefinitionCheckFermi.lean` は、015 章の完成を待たずに閉じるため
原文が「すなわち」として与える明示式を `ψ̌^†, ψ̌` の定義に採った。
`ClaimCommutationVPlusCheckPsi.lean` の `checkPsiDag_eq_checkPmat_col` / `checkPsi_eq_checkPmat_col` が、
**その定義が原文の行ベクトル記法 `(ψ̌_μ^†, ψ̌_μ) = (Ž_μ, Y̌_μ) P̌_μ` と一致すること**を示す。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimVPlusEqCCheckVprime
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimCheckFermiActionsUnconditional
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionGammaTildeMu
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimTVPlusCheckZYViaB1B2B1
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimExpOfDiagonalMatrix
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimComplexExpOfRealArgument
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference

namespace Ising2D

variable {M : ℕ}
variable (P : IsingParam)

/-! ## 015 章の仮定を落とした版の主張 -/

/-- **`anticommutator_of_check_psi`（015 章の仮定なし）**。 -/
theorem checkPsi_car' (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν) :
    acomm (checkPsiDag P.const M μ) (checkPsiDag P.const M ν) = 0
      ∧ acomm (checkPsiDag P.const M μ) (checkPsi P.const M ν)
          = (if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0) • (1 : TensorPow M)
      ∧ acomm (checkPsi P.const M μ) (checkPsi P.const M ν) = 0 :=
  checkPsi_car P.const hM hμ hν (gamma2_thetaTilde_ne_zero_checkIndex P hM hμ)

/-! ## 014 章の成果を入れて `hT` も落とす

014 章（`Ising2D/EigenvalueProblem/ReductionToATheta/`）の形式化があるので、本章に残っていた最後の仮定
`hT`（`T_{V^{(+)}}` が `Ž_μ, Y̌_μ` に `A(θ̃_μ)` で作用する）も
`Ising2D.TVPlus_checkZ_checkY` で埋まる。双対関係は `TVPlus_checkZ_checkY` の中の `factorization_of_A_thetaTilde` が埋めるので、仮定は残らない。
-/

/-- 本文の `T_{(V^{(+)})} = T_{(V̌')}` を実際の転送行列で述べた形。
`T_V_plus_is_conjugation` で二つの共役写像を同じ作用へ運ぶ。 -/
theorem TVPlus_eq_TCheckVprime' (hM : M ≠ 0) :
    ∀ x : TensorPow M,
      TV (V1plusHalfUnits M (P.K1 : ℂ)) (V2Units M P.K2_pos) x =
        TConj (checkVprimeUnits P.const M (gammaTildeC P M)) x := by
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
  have hZY (j : Fin M) := TVPlus_eq_TCheckVprime_on_checkZY P hM j
  have heq := TVPlus_eq_TCheckVprime P (gammaTildeC P M) hM
    (VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ)) (fun j => by
      rw [← hconj]
      exact hZY j)
  intro x
  calc
    TV (V1plusHalfUnits M (P.K1 : ℂ)) (V2Units M P.K2_pos) x =
        TConj (VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ)) x := congrFun hconj x
    _ = TConj (checkVprimeUnits P.const M (gammaTildeC P M)) x := heq x

/-- **本章の結論の完全な無条件版**: `∃ c ≠ 0, V^{(+)} = c V̌'`。 -/
theorem VPlus_eq_smul_checkVprime_of_dual (hM : M ≠ 0) :
    ∃ c : ℂ, c ≠ 0 ∧
      VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ)
        = c • checkVprime P.const M (gammaTildeC P M) := by
  let hunit : IsUnit (VPlusOfTransfer M (P.K1 : ℂ) P.K2) :=
    isUnit_VPlus P.K2_pos (P.K1 : ℂ)
  have hunit_eq : hunit.unit = VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ) := by
    apply Units.ext
    rw [hunit.unit_spec, VPlusOfTransferUnits_val]
  have heq : ∀ x : TensorPow M,
      TConj hunit.unit x =
        TConj (checkVprimeUnits P.const M (gammaTildeC P M)) x := by
    intro x
    rw [hunit_eq, ← TVPlus_eq_TConj P.K2_pos (P.K1 : ℂ)]
    exact TVPlus_eq_TCheckVprime' P hM x
  obtain ⟨c, hc, h⟩ := exists_smul_of_TConj_eq hunit.unit
    (checkVprimeUnits P.const M (gammaTildeC P M)) heq
  refine ⟨c, hc, ?_⟩
  rw [hunit.unit_spec, VPlusOfTransfer_eq_VPlus P.K2_pos] at h
  exact h

end Ising2D
