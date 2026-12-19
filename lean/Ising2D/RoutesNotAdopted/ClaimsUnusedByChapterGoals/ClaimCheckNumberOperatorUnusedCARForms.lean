/-
# 数演算子の証明では使わない反交換関係の表示

本文の数演算子の証明は Kronecker のデルタを係数とする反交換関係を直接使う。
以下の `if` で行列そのものを分ける表示は、最終定理の具体版の証明では使わない。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.DefinitionCheckNumberOperator

namespace Ising2D
namespace CheckFermiSetup

variable {M : ℕ} (F : CheckFermiSetup M)

/-- `[ψ̌_μ^†, ψ̌_ν]_+ = δ_{ν, M+1-μ} I`（`μ, ν ∈ 𝓜̌`）。本文 `anticommutator_of_check_psi` の第 2 式（具体版 `checkPsi_car'`）。
右辺の `δ I`（係数 `δ ∈ ℂ` のスカラー倍）を、下流が使う `if … then I else O` の形で書く。 -/
theorem hca (μ ν : ℤ) (hμ : CheckIndex M μ) (hν : CheckIndex M ν) :
    F.psiDag μ * F.psi ν + F.psi ν * F.psiDag μ
      = if ν = (M : ℤ) + 1 - μ then (1 : TensorPow M) else 0 := by
  have h : F.psiDag μ * F.psi ν + F.psi ν * F.psiDag μ
      = (if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0) • (1 : TensorPow M) :=
    (checkPsi_car' F.P F.hM hμ hν).2.1                 -- `anticommutator_of_check_psi` の第 2 式
  rw [h]
  by_cases hc : ν = (M : ℤ) + 1 - μ
  · rw [if_pos hc, if_pos hc, one_smul_tensorPow]      -- `scalar_multiple_by_one`
  · rw [if_neg hc, if_neg hc, zero_smul_tensorPow]     -- `zero_scalar_multiple_is_zero_matrix`

/-- **本章の要点**（`check_number_operator_idempotent` (2) と
`check_number_operators_commute` Step 1 が共有する）:
原文の `δ_{ν, M+1-μ}` は、消滅演算子を共役添字で付け替えると
Kronecker のデルタ `δ_{μν}` になる。**合同式の書き換えは要らない。** -/
theorem acomm_cre_ann (i j : CheckIdx M) :
    F.cre i * F.ann j + F.ann j * F.cre i = if i = j then (1 : TensorPow M) else 0 := by
  have h : F.cre i * F.ann j + F.ann j * F.cre i
      = if (conjIdx M j).1 = (M : ℤ) + 1 - i.1 then (1 : TensorPow M) else 0 :=
    F.hca i.1 (conjIdx M j).1 (CheckIdx.prop' i) (CheckIdx.prop' (conjIdx M j))
                                                  -- `anticommutator_of_check_psi` の第 2 式（`ν → M+1-ν`）
  have hiff : (conjIdx M j).1 = (M : ℤ) + 1 - i.1 ↔ i = j := by
    -- `M+1-ν = M+1-μ ⟺ μ = ν`。`⟹` は `μ ↦ M+1-μ` の単射性（`def_check_number_operator` (1) の対合）
    constructor
    · intro hh
      exact (conjIdx_injective M (Subtype.ext (hh.trans (conjIdx_val i).symm))).symm
    · intro hh; rw [hh]; rfl
  rw [h]
  by_cases hij : i = j
  · rw [if_pos (hiff.2 hij), if_pos hij]
  · rw [if_neg (fun hc => hij (hiff.1 hc)), if_neg hij]

end CheckFermiSetup
end Ising2D
