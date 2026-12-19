/-
# 半整数運動量の数演算子 `ň_μ`（具体版を必要十分版から導く）

具体版 `DefinitionCheckNumberOperator.lean` の `ň_μ` と、`check_number_operator_idempotent`・`check_number_operators_commute` の
具体版の主張を、必要十分版 `Ising2D/NecSuf/NumberOperator.lean`（`NecSuf.num`）と `Ising2D/NecSuf/PairedFermion.lean`
（対合 `σ(μ) = M+1-μ` で対をなす `NecSuf.numPaired`）の、係数 `TensorPow M`・添字 `𝓜̌`（`CheckIdx M`）の特殊化として得る。
`Mat(2^M, ℂ)` に 2-捩れが無いことは数学的道具の `eq_zero_of_add_self_eq_zero_tensorPow` を渡す。
-/
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimCheckNumberOperatorUnusedCARForms
import Ising2D.NecSuf.PairedFermion
import Ising2D.NecSuf.NumberOperator

namespace Ising2D

namespace CheckFermiSetup

variable {M : ℕ} (F : CheckFermiSetup M)

/-- 必要十分版へ渡す形の `[ψ̌_μ^†, ψ̌_{M+1-μ}]_+ = I`（`anticommutator_of_check_psi` の第 2 式の `ν → M+1-μ`）。 -/
theorem acomm_cre_ann_self (i : CheckIdx M) : F.cre i * F.ann i + F.ann i * F.cre i = 1 := by
  simpa using F.acomm_cre_ann i i

/-- 必要十分版の積 `Finset.noncommProd` へ渡す形の `ň_μ ň_ν = ň_ν ň_μ`（`check_number_operators_commute` (2) の具体版 `nOp_mul_nOp_of_ne` に、
両辺が同じ行列になる `μ = ν` を足して `Commute` の形にしたもの）。 -/
theorem commute_nOp_nOp (i j : CheckIdx M) : Commute (F.nOp i) (F.nOp j) := by
  by_cases hij : i = j
  · subst hij; exact Commute.refl _
  · exact F.nOp_mul_nOp_of_ne hij

/-- `ň_μ` が必要十分版 `NecSuf.numPaired`（対合 `σ` で対をなす個数演算子）の特殊化であること。 -/
theorem nOp_eq_numPaired_of_necSuf (i : CheckIdx M) :
    F.nOp i = NecSuf.numPaired F.cre F.annRaw (conjIdx M) i := rfl

/-- `cre_sq` を必要十分版 `NecSuf.sq_eq_zero_of_acomm_self` の特殊化として得る。 -/
theorem cre_sq_of_necSuf (i : CheckIdx M) : F.cre i * F.cre i = 0 :=
  NecSuf.sq_eq_zero_of_acomm_self eq_zero_of_add_self_eq_zero_tensorPow (F.acomm_cre_cre i i)

/-- `ann_sq` を必要十分版 `NecSuf.sq_eq_zero_of_acomm_self` の特殊化として得る。 -/
theorem ann_sq_of_necSuf (i : CheckIdx M) : F.ann i * F.ann i = 0 :=
  NecSuf.sq_eq_zero_of_acomm_self eq_zero_of_add_self_eq_zero_tensorPow (F.acomm_ann_ann i i)

/-- `ann_mul_cre` を必要十分版 `NecSuf.ann_mul_cre` の特殊化として得る。 -/
theorem ann_mul_cre_of_necSuf (i : CheckIdx M) : F.ann i * F.cre i = 1 - F.nOp i :=
  NecSuf.ann_mul_cre F.cre F.ann i (F.acomm_cre_ann_self i)

/-- `nOp_mul_self` を必要十分版 `NecSuf.num_mul_num` の特殊化として得る。 -/
theorem nOp_mul_self_of_necSuf (i : CheckIdx M) : F.nOp i * F.nOp i = F.nOp i :=
  NecSuf.num_mul_num F.cre F.ann i eq_zero_of_add_self_eq_zero_tensorPow
    (F.acomm_cre_cre i i) (F.acomm_ann_ann i i) (F.acomm_cre_ann_self i)

/-- `commute_cre_nOp` を必要十分版 `NecSuf.commute_cre_num` の特殊化として得る。 -/
theorem commute_cre_nOp_of_necSuf {i j : CheckIdx M} (hij : i ≠ j) :
    F.cre i * F.nOp j = F.nOp j * F.cre i :=
  NecSuf.commute_cre_num F.cre F.ann (F.acomm_cre_cre i j)
    (by have := F.acomm_cre_ann i j; rwa [if_neg hij] at this)

/-- `commute_ann_nOp` を必要十分版 `NecSuf.commute_ann_num` の特殊化として得る。 -/
theorem commute_ann_nOp_of_necSuf {i j : CheckIdx M} (hij : i ≠ j) :
    F.ann i * F.nOp j = F.nOp j * F.ann i :=
  NecSuf.commute_ann_num F.cre F.ann
    (by
      have := F.acomm_cre_ann j i
      rw [if_neg (Ne.symm hij)] at this
      linear_combination (norm := noncomm_ring) this)
    (F.acomm_ann_ann i j)

/-- `nOp_mul_nOp_of_ne` を必要十分版 `NecSuf.commute_num_num` の特殊化として得る。 -/
theorem nOp_mul_nOp_of_ne_of_necSuf {i j : CheckIdx M} (hij : i ≠ j) :
    F.nOp i * F.nOp j = F.nOp j * F.nOp i :=
  NecSuf.commute_num_num F.cre F.ann (F.acomm_cre_cre i j)
    (by have := F.acomm_cre_ann i j; rwa [if_neg hij] at this)
    (by
      have := F.acomm_cre_ann j i
      rw [if_neg (Ne.symm hij)] at this
      linear_combination (norm := noncomm_ring) this)
    (F.acomm_ann_ann i j)

end CheckFermiSetup

end Ising2D
