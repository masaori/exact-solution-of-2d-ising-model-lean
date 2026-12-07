/-
# `check(Z)_μ`, `check(Y)_μ`（半整数運動量モード）の定義（**具体版**）

対応する人手証明のラベル: `def_half_integer_checkZ`, `def_half_integer_checkY`,
`half_integer_phase_antiperiodicity`
（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の
`evensector_003_definition_half_integer_checkZ`,
`evensector_003_definition_half_integer_checkY`,
`evensector_003_claim_half_integer_phase_antiperiodicity`）

本文から参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ退避した
`half_integer_phase_periodicity`・`half_integer_checkZ_periodicity`・`half_integer_checkY_periodicity`・`def_half_integer_modes` の
形式化の記録は `Ising2D/RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimCheckZYIndexPeriodicityAndConjugateIndexUnused.lean`。

**必要十分版**は `Ising2D/NecSuf/AntiperiodicFourier.lean`。
とくに反周期性は `Ising2D.NecSuf.pow_half_eq_neg_one`（`ξ^M = -1`）の特殊化である。
必要十分版からの導出は `Ising2D/EigenvalueProblem/ReductionToATheta/ClaimAntiperiodicExpSumFromNecSuf.lean`。

## 原文の定義（`M ∈ ℤ_{≥2}`、`μ ∈ ℤ`）

  `check(Z)_μ := ∑_{j=1}^{M} Z_j e^{-i j θ~_μ}`,  `check(Y)_μ := ∑_{j=1}^{M} Y_j e^{-i j θ~_μ}`

`hat(Z)^{(±)}` と違い**係数に例外項が無い**（`Ising2D.firstSign` にあたるものが無い）。
境界の符号は位相の反周期性 `e^{-iM θ~_μ} = -1` が自動的に出す。

## 形式化の方針

* 位相因子は `Ising2D.checkPhase`（`EigenvalueProblem/ReductionToATheta/ClaimAntiperiodicExpSum.lean`）。
* site 添字は `Fin M` で、原文の和の添字 `j ∈ {1,…,(M_col)_ℕ}` の整数への像 `j_ℤ` は、名前を付けた写像の像 `finIndexToZZ M j`（`def_index_set_from_one_to_n`）。
* 添字 `μ` は `ℤ` のまま扱う（原文の定義域と同じ）。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimAntiperiodicExpSum
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimExpOfNegativeIRealAsCosMinusISin
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers

namespace Ising2D

variable {M : ℕ}

/-- **`def_half_integer_checkZ`**:
原文の `check(Z)_μ := ∑_{j=1}^{M} Z_j e^{-i j θ~_μ}`。 -/
noncomputable def checkZ (M : ℕ) (μ : ℤ) : TensorPow M :=
  ∑ j : Fin M, checkPhase M (finIndexToZZ M j) μ • Z j

/-- **`def_half_integer_checkY`**:
原文の `check(Y)_μ := ∑_{j=1}^{M} Y_j e^{-i j θ~_μ}`。 -/
noncomputable def checkY (M : ℕ) (μ : ℤ) : TensorPow M :=
  ∑ j : Fin M, checkPhase M (finIndexToZZ M j) μ • Y j

/-! ## 独立させた反周期性 -/

/-- **`half_integer_phase_antiperiodicity`（反周期性）**: `e^{-iM θ~_μ} = -1`。

これが半整数運動量のモードの議論全体の仕組みである（整数運動量では `e^{-iMθ_μ} = +1`）。
人手の `M_col ∈ ℤ` は名前を付けた写像の像 `ι_{ℕ→ℤ}(M)`（`inclusionNNtoZZ`、`inclusion_nn_to_zz`）。 -/
theorem checkPhase_antiperiodic (hM : M ≠ 0) (μ : ℤ) : checkPhase M (inclusionNNtoZZ M) μ = -1 :=
  checkPhase_M hM μ

/-- （読み）`checkPhase M k l` は人手の `exp(-i(k_ℝ θ~_l)_ℂ)`（`def_half_integer_checkZ`・`def_half_integer_checkY` の係数。
`-i(·)_ℂ` は `(-i)(·)_ℂ` の読み）そのもの。`checkPhase_eq_exp` の `-(i · k_ℂ · θ~_ℂ)` を、積の像 `real_inclusion_mul`
（人手 `real_inclusion_preserves_product`）を右辺から左辺へ当てて人手の形に直す。 -/
theorem checkPhase_eq_exp_neg_I_mul (hM : M ≠ 0) (k l : ℤ) :
    checkPhase M k l = Complex.exp ((-Complex.I) * (((k : ℝ) * thetaTilde M l : ℝ) : ℂ)) := by
  rw [checkPhase_eq_exp hM k _, ← real_inclusion_mul, Complex.ofReal_intCast, neg_mul, mul_assoc]

end Ising2D
