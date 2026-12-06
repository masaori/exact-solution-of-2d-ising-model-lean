/-
# 数演算子の同時固有空間分解（具体版の主張を必要十分版から導く）

具体版 `ClaimCheckJointEigenspace.lean` の `CheckFermiSetup.Qproj`（人手 `check_joint_eigenspace_decomposition` の
`Q̌_ε := ∏_{μ=1}^{M_col}(ε(μ)ň_μ + (1 − ε(μ))(I − ň_μ))`）が、必要十分版 `Ising2D/NecSuf/JointEigenspace.lean` の
`NecSuf.projOn F.nOp _ Finset.univ T`（可換な冪等元の族の `Finset.noncommProd`）の特殊化であることを `Qproj_eq_projOn_of_necSuf` で述べ、
(1)〜(3) の具体版の主張を必要十分版の特殊化として得る。
`M_col = r + 1` では、具体版の有限積 `finiteMatrixProduct` を `finiteMatrixProduct_eq_finProdLeft` で必要十分版の積へ移し、
`NecSuf.finProdLeft_eq_noncommProd_image` と `𝓜̌` が `checkIdxOfFin` の像であること（全射）で添字集合を付け替える。
`M_col = 0` では両辺とも空の積 `I` である。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimCheckJointEigenspace
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatricesFromNecSuf
import Ising2D.NecSuf.FiniteProductLeftAsNoncommProd
import Ising2D.NecSuf.JointEigenspace

namespace Ising2D

open Matrix

namespace CheckFermiSetup

variable {M : ℕ} (F : CheckFermiSetup M)

/-- 具体版の `Q̌_ε`（`Qproj`）は、必要十分版の `NecSuf.projOn F.nOp _ Finset.univ T` に等しい。 -/
theorem Qproj_eq_projOn_of_necSuf (T : Finset (CheckIdx M)) :
    F.Qproj T = NecSuf.projOn F.nOp F.commute_nOp_nOp Finset.univ T := by
  match M, F, T with
  | 0, F, T =>
    have huniv : (Finset.univ : Finset (CheckIdx 0)) = ∅ :=
      Finset.eq_empty_of_forall_notMem fun μ _ => checkIdx_zero_elim μ
    rw [Qproj_zero, NecSuf.projOn]
    simp only [huniv, Finset.noncommProd_empty]
  | r + 1, F, T =>
    calc F.Qproj T
        = finiteMatrixProduct r (fun j => F.projFactor T (checkIdxOfFin j)) := Qproj_eq_finProdLeft F T
      _ = NecSuf.finProdLeft r (fun j => NecSuf.projFactor F.nOp T (checkIdxOfFin j)) :=
          finiteMatrixProduct_eq_finProdLeft r _
      _ = ((Finset.univ : Finset (Fin (r + 1))).image checkIdxOfFin).noncommProd
            (NecSuf.projFactor F.nOp T)
            (fun i _ j _ _ => NecSuf.commute_projFactor F.commute_nOp_nOp T T i j) :=
          NecSuf.finProdLeft_eq_noncommProd_image (NecSuf.projFactor F.nOp T)
            (fun i j => NecSuf.commute_projFactor F.commute_nOp_nOp T T i j) r
            checkIdxOfFin checkIdxOfFin_injective
      _ = NecSuf.projOn F.nOp F.commute_nOp_nOp Finset.univ T :=
          Finset.noncommProd_congr (Finset.image_univ_of_surjective checkIdxOfFin_surjective)
            (fun _ _ => rfl) _

/-- (1) 後半 `Q̌_εQ̌_ε = Q̌_ε` を `NecSuf.projOn_mul_self` の特殊化として得る。 -/
theorem Qproj_mul_self_of_necSuf (T : Finset (CheckIdx M)) : F.Qproj T * F.Qproj T = F.Qproj T := by
  rw [F.Qproj_eq_projOn_of_necSuf T]
  exact NecSuf.projOn_mul_self F.nOp_mul_self _ _

/-- (1) 前半 `ε ≠ ε'` なら `Q̌_εQ̌_{ε'} = 0` を `NecSuf.projOn_mul_projOn_of_ne` の特殊化として得る。 -/
theorem Qproj_mul_Qproj_of_ne_of_necSuf {T T' : Finset (CheckIdx M)} (h : T ≠ T') :
    F.Qproj T * F.Qproj T' = 0 := by
  obtain ⟨ν, hν⟩ : ∃ ν : CheckIdx M, ¬(ν ∈ T ↔ ν ∈ T') := by
    by_contra hc
    push_neg at hc
    exact h (Finset.ext fun ν => hc ν)
  rw [F.Qproj_eq_projOn_of_necSuf T, F.Qproj_eq_projOn_of_necSuf T']
  exact NecSuf.projOn_mul_projOn_of_ne F.nOp_mul_self (Finset.mem_univ ν) hν

/-- (2) `∑_ε Q̌_ε = I` を `NecSuf.sum_projOn` の特殊化として得る。 -/
theorem sum_Qproj_of_necSuf : ∑ T : Finset (CheckIdx M), F.Qproj T = 1 := by
  have := NecSuf.sum_projOn (n := F.nOp) (hn := F.commute_nOp_nOp) Finset.univ
  rw [Finset.powerset_univ] at this
  simpa only [F.Qproj_eq_projOn_of_necSuf] using this

/-- (3) を係数の形 `ň_νQ̌_ε = (if ν ∈ T then 1 else 0) • Q̌_ε` で、`NecSuf.num_mul_projOn` の特殊化として得る。 -/
theorem nOp_mul_Qproj_of_necSuf (ν : CheckIdx M) (T : Finset (CheckIdx M)) :
    F.nOp ν * F.Qproj T = (if ν ∈ T then (1 : ℂ) else 0) • F.Qproj T := by
  have h := NecSuf.num_mul_projOn (n := F.nOp) (hn := F.commute_nOp_nOp)
    F.nOp_mul_self (T := T) (Finset.mem_univ ν)
  rw [F.Qproj_eq_projOn_of_necSuf T, h]
  by_cases hT : ν ∈ T <;> simp [hT]

/-- (3) の `ň_νQ̌_ε = Q̌_εň_ν` を `NecSuf.commute_projOn` の特殊化として得る。 -/
theorem commute_nOp_Qproj_of_necSuf (ν : CheckIdx M) (T : Finset (CheckIdx M)) :
    Commute (F.nOp ν) (F.Qproj T) := by
  rw [F.Qproj_eq_projOn_of_necSuf T]
  exact NecSuf.commute_projOn (n := F.nOp) (hn := F.commute_nOp_nOp)
    (fun i _ => F.commute_nOp_nOp ν i)

end CheckFermiSetup

end Ising2D
