/-
# `T_{(V̌')}` の `ψ̌` への作用（具体版を必要十分版から導く）

人手のラベルは `action_of_T_check_Vprime_on_check_psi`。具体版は `ClaimActionTCheckVprime.lean`。

`X̌`（`checkX`）が必要十分版 `Ising2D/NecSuf/FermionLadder.lean` の `NecSuf.carHam` を
`g → γ(θ̃_·)`、`d → ψ̌^†`、`e → ψ̌`、`σ → Fin.rev`、`κ → ½` と特殊化したものであることを述べる。
具体版の `lie_checkX_checkPsiDag`・`lie_checkX_checkPsi` は、必要十分版の `NecSuf.lie_carHam_cre`・
`NecSuf.lie_carHam_ann` の特殊化として、この等式と `ψ̌` の反交換関係から得られる。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionCheckVprime
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimActionTCheckVprime
import Ising2D.NecSuf.FermionLadder

namespace Ising2D

/-- `checkX` は必要十分版の `NecSuf.carHam` の特殊化である。 -/
theorem checkX_eq_carHam_of_necSuf (K : IsingConst) (M : ℕ) (g : ℤ → ℂ) :
    checkX K M g
      = NecSuf.carHam (fun j : Fin M => g (finIndexToZZ M j))
          (fun j : Fin M => checkPsiDag K M (finIndexToZZ M j))
          (fun j : Fin M => checkPsi K M (finIndexToZZ M j)) Fin.rev (1 / 2 : ℂ) := by
  rw [checkX, NecSuf.carHam]
  exact Finset.sum_congr rfl fun j _ => by rw [checkIdx_rev]


section LieOfNecSuf

variable {M : ℕ} (K : IsingConst) (g : ℤ → ℂ)

/-- 第 2 式の左右を入れ替えた形（反交換子の対称性）。`NecSuf.lie_carHam_cre` の仮定へ渡す。 -/
theorem acomm_checkPsi_checkPsiDag_of_necSuf (K : IsingConst) (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν)
    (hr : 0 < checkR K M μ) (ht : (2 : ℂ) * sqrtM M ≠ 0) :
    acomm (checkPsi K M ν) (checkPsiDag K M μ)
      = (if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0) • (1 : TensorPow M) := by
  rw [acomm_comm_tensorPow]; exact acomm_checkPsiDag_checkPsi K hM hμ hν hr ht

/-- 必要十分版 `NecSuf.lie_carHam_cre` の特殊化としての `[X̌, ψ̌_μ^†] = γ(θ̃_μ) ψ̌_μ^†`（`μ = finIndexToZZ M j₀ ∈ 𝓜̌`）。 -/
theorem lie_checkX_checkPsiDag_of_necSuf (hM : M ≠ 0)
    (hr : ∀ μ : ℤ, CheckIndex M μ → 0 < checkR K M μ) (ht : (2 : ℂ) * sqrtM M ≠ 0) (j₀ : Fin M) :
    checkX K M g * checkPsiDag K M (finIndexToZZ M j₀)
        - checkPsiDag K M (finIndexToZZ M j₀) * checkX K M g
      = g (finIndexToZZ M j₀) • checkPsiDag K M (finIndexToZZ M j₀) := by
  rw [checkX_eq_carHam_of_necSuf]
  refine NecSuf.lie_carHam_cre (S := ℂ) _ _ _ _ _ j₀ ?_ ?_
  · intro ν
    have h := acomm_checkPsi_checkPsiDag_of_necSuf K hM (checkIndex_checkIdx M j₀)
      (checkIndex_checkIdx M (Fin.rev ν)) (hr _ (checkIndex_checkIdx M j₀)) ht
    have hiff : (finIndexToZZ M (Fin.rev ν) = (M : ℤ) + 1 - finIndexToZZ M j₀) ↔ (ν = j₀) := by
      rw [checkIdx_eq_rev_iff]
      exact ⟨fun hh => Fin.rev_injective hh, fun hh => by rw [hh]⟩
    exact h.trans (by rw [if_congr hiff rfl rfl])
  · intro ν
    exact acomm_checkPsiDag_checkPsiDag K hM (checkIndex_checkIdx M ν)
      (checkIndex_checkIdx M j₀) (hr _ (checkIndex_checkIdx M ν)) ht

/-- 必要十分版 `NecSuf.lie_carHam_ann` の特殊化としての `[X̌, ψ̌_μ] = -γ(θ̃_μ) ψ̌_μ`（`μ = finIndexToZZ M j₀ ∈ 𝓜̌`）。

`γ(θ̃_{M+1-μ}) = γ(θ̃_μ)`（人手証明の `periodicity_of_check_fermi` (2)）を仮定 `hgconj` として使う。 -/
theorem lie_checkX_checkPsi_of_necSuf (hM : M ≠ 0)
    (hr : ∀ μ : ℤ, CheckIndex M μ → 0 < checkR K M μ) (ht : (2 : ℂ) * sqrtM M ≠ 0)
    (hgconj : ∀ μ : ℤ, CheckIndex M μ → g ((M : ℤ) + 1 - μ) = g μ) (j₀ : Fin M) :
    checkX K M g * checkPsi K M (finIndexToZZ M j₀)
        - checkPsi K M (finIndexToZZ M j₀) * checkX K M g
      = (-g (finIndexToZZ M j₀)) • checkPsi K M (finIndexToZZ M j₀) := by
  rw [checkX_eq_carHam_of_necSuf, neg_smul]
  refine NecSuf.lie_carHam_ann (S := ℂ) _ _ _ _ _ j₀ (Fin.rev_rev j₀) ?_ ?_ ?_
  · rw [← checkIdx_rev]
    exact hgconj _ (checkIndex_checkIdx M j₀)
  · intro ν
    exact acomm_checkPsi_checkPsi K hM (checkIndex_checkIdx M (Fin.rev ν))
      (checkIndex_checkIdx M j₀) (hr _ (checkIndex_checkIdx M (Fin.rev ν))) ht
  · intro ν
    have h := acomm_checkPsiDag_checkPsi K hM (checkIndex_checkIdx M ν)
      (checkIndex_checkIdx M j₀) (hr _ (checkIndex_checkIdx M ν)) ht
    have hiff : (finIndexToZZ M j₀ = (M : ℤ) + 1 - finIndexToZZ M ν) ↔ (ν = Fin.rev j₀) := by
      rw [checkIdx_eq_rev_iff]
      constructor
      · intro hh; rw [hh, Fin.rev_rev]
      · intro hh; rw [hh, Fin.rev_rev]
    exact h.trans (by rw [if_congr hiff rfl rfl])

end LieOfNecSuf

end Ising2D
