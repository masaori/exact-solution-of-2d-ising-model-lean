/-
# `ψ̌` の反交換関係（具体版を必要十分版から導く）

人手のラベルは `anticommutator_of_check_psi`。具体版は `ClaimAnticommutatorCheckPsi.lean` の `checkPsi_car`。

必要十分版 `Ising2D/NecSuf/Fermion.lean` の `NecSuf.car_of_coeffs` が要求するのは、
台となる 4 元 `Ž_μ, Y̌_μ, Ž_ν, Y̌_ν` の反交換関係 4 本（反交換子がスカラー倍の `I`）と、
係数についてのスカラー恒等式 2 本だけである。半整数運動量では反交換子の係数が
`2M δ_{ν,M+1-μ}` で、必要十分版の仮定の形はそのまま満たされる。
`ψ̌_μ` の `Ž_μ` の係数 `checkPPlus` は、必要十分版が仮定する `(-p) z + q y` の形へ
`checkPsi_eq_neg_checkP_of_necSuf` で読み替えて渡す。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimAnticommutatorCheckPsi
import Ising2D.NecSuf.Fermion

namespace Ising2D

/-- `ψ̌_μ = (-p_μ) Ž_μ + q Y̌_μ`（`checkPPlus_eq_neg_checkP` を `Ž_μ` の係数へ当てただけ）。必要十分版 `NecSuf.car_of_coeffs` の係数の形 `(-p) z + q y` へ読み替えるのに使う。 -/
theorem checkPsi_eq_neg_checkP_of_necSuf (K : IsingConst) (M : ℕ) (μ : ℤ) :
    checkPsi K M μ = (-checkP K M μ) • checkZ M μ + checkQ M • checkY M μ := by
  rw [checkPsi, checkPPlus_eq_neg_checkP]

variable {M : ℕ}

/-- `checkPsi_car` の 3 式を、必要十分版 `NecSuf.car_of_coeffs` の特殊化として得る（仮定 `hr`・`ht` は `checkPsi_car` と同じ）。 -/
theorem checkPsi_car_of_necSuf (K : IsingConst) (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν)
    (hr : 0 < checkR K M μ) (ht : (2 : ℂ) * sqrtM M ≠ 0) :
    acomm (checkPsiDag K M μ) (checkPsiDag K M ν) = 0
      ∧ acomm (checkPsiDag K M μ) (checkPsi K M ν)
          = (if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0) • (1 : TensorPow M)
      ∧ acomm (checkPsi K M μ) (checkPsi K M ν) = 0 := by
  set δ : ℂ := if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0 with hδ
  have hzero : (checkP K M μ * checkP K M ν + checkQ M * checkQ M) * (2 * (M : ℂ) * δ) = 0 := by
    by_cases h : ν = (M : ℤ) + 1 - μ
    · subst h
      rw [hδ, if_pos rfl, checkP_mul_checkP_conj K hM hr ht, checkQ_mul_checkQ hM]
      ring
    · rw [hδ, if_neg h]; ring
  have hone : (-(checkP K M μ * checkP K M ν) + checkQ M * checkQ M) * (2 * (M : ℂ) * δ) = δ := by
    by_cases h : ν = (M : ℤ) + 1 - μ
    · subst h
      have hMC : (M : ℂ) ≠ 0 := Nat.cast_ne_zero.2 hM
      rw [hδ, if_pos rfl, checkP_mul_checkP_conj K hM hr ht, checkQ_mul_checkQ hM]
      field_simp
      norm_num
    · rw [hδ, if_neg h]; ring
  rw [checkPsi_eq_neg_checkP_of_necSuf, checkPsi_eq_neg_checkP_of_necSuf]
  exact NecSuf.car_of_coeffs (checkP K M μ) (checkQ M) (checkP K M ν) (checkQ M)
    (2 * (M : ℂ) * δ) δ (checkZ M μ) (checkY M μ) (checkZ M ν) (checkY M ν)
    (acomm_checkZ_checkZ_of_mem hM hμ hν) (acomm_checkZ_checkY μ ν)
    (acomm_checkY_checkZ μ ν) (acomm_checkY_checkY_of_mem hM hμ hν) hzero hone

end Ising2D
