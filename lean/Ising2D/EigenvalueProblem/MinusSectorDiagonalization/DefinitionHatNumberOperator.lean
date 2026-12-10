/-
# 整数運動量の数演算子 `n̂_μ`（**具体版**）

対応する人手証明（`structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`）:
`def_hat_number_operator`（`minus_sector_definition_hat_number_operator`）。

`n̂_μ := ψ̂_μ^† ψ̂_{μ̄}`（`μ ∈ 𝓜̂ = {1,…,M_col}`）。`ψ̂_μ^†`・`ψ̂_μ` は本文 `def_hat_fermi` の具体版 `Ising2D.hatPsiDag`・`Ising2D.hatPsi`、
共役添字 `μ̄`（`μ̄ = M_col − μ`、零モード `M̄_col = M_col`）は本文 `def_hat_index_set` の具体版 `Ising2D.integerMomentumConjugateIndex` である。
`HatFermiSetup` は結合定数 `P` と `M_col ≥ 2` だけを持ち、`ψ̂` の反交換関係は本文 `anticommutator_of_hat_psi` の具体版
`Ising2D.anticommutator_of_hat_psi` から得る（`HatFermiSetup.hcc`・`hca`・`haa`。使うのは後の主張の証明で、この定義ではない）。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimAnticommutatorOfHatPsi
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionIndexSetFromOneToN
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionMatrixAnticommutator

namespace Ising2D

open Matrix

/-! ## 添字集合 `𝓜̂ = {1,…,M_col}` を型として -/

/-- 本文 `def_hat_index_set` の `𝓜̂ = {1,…,M_col}` を `Finset ℤ` として。
`{0,…,M−1} ⊂ ℕ` の、写像 `k ↦ ι_{ℕ→ℤ}(k) +_ℤ 1_ℤ`（`ι_{ℕ→ℤ}` は `inclusion_nn_to_zz` の具体版 `inclusionNNtoZZ`）による像として作る。 -/
def hatIdxFinset (M : ℕ) : Finset ℤ := (Finset.range M).image (fun k : ℕ => inclusionNNtoZZ k + 1)

theorem hatIdxFinset_injective : Function.Injective (fun k : ℕ => inclusionNNtoZZ k + 1) := by
  intro a b h
  have h' : inclusionNNtoZZ a + 1 = inclusionNNtoZZ b + 1 := h
  rw [inclusionNNtoZZ_eq_natCast, inclusionNNtoZZ_eq_natCast] at h'
  omega

/-- `μ ∈ hatIdxFinset M ⟺ μ ∈ 𝓜̂`（`IntegerMomentumIndex`）。像の元 `ι_{ℕ→ℤ}(k) + 1_ℤ`（`k < M`）は `finIndexToZZ M ⟨k, _⟩` なので、
`finIndexToZZ_bijective_onto_index_set` の値の範囲（→）と全射（←）で示す。 -/
theorem mem_hatIdxFinset {M : ℕ} {μ : ℤ} : μ ∈ hatIdxFinset M ↔ IntegerMomentumIndex M μ := by
  rw [hatIdxFinset, Finset.mem_image, IntegerMomentumIndex, ← inclusionNNtoZZ_eq_natCast M]
  constructor
  · rintro ⟨k, hk, rfl⟩
    exact (finIndexToZZ_bijective_onto_index_set M).2.1 ⟨k, Finset.mem_range.1 hk⟩
  · rintro ⟨h1, h2⟩
    obtain ⟨j, rfl⟩ := (finIndexToZZ_bijective_onto_index_set M).2.2 μ h1 h2
    exact ⟨j.val, Finset.mem_range.2 j.isLt, rfl⟩

theorem hatIdxFinset_card (M : ℕ) : (hatIdxFinset M).card = M := by
  rw [hatIdxFinset, Finset.card_image_of_injective _ hatIdxFinset_injective, Finset.card_range]

/-- 本文の添字 `μ ∈ 𝓜̂` を型として。 -/
def HatIdx (M : ℕ) : Type := {μ : ℤ // μ ∈ hatIdxFinset M}

namespace HatIdx

instance (M : ℕ) : Fintype (HatIdx M) := FinsetCoe.fintype _
instance (M : ℕ) : DecidableEq (HatIdx M) := Subtype.instDecidableEq
instance (M : ℕ) : CoeOut (HatIdx M) ℤ := ⟨Subtype.val⟩

theorem prop' {M : ℕ} (i : HatIdx M) : IntegerMomentumIndex M i.1 := mem_hatIdxFinset.1 i.2

/-- **本文 `def_hat_number_operator` (1)** の「`n̂_μ` は `μ ∈ 𝓜̂ = {1,…,M_col}` の `M_col` 個」:
`𝓜̂` は `M_col` 個の元を持つ（`def_hat_index_set` の定義）。 -/
theorem card (M : ℕ) : Fintype.card (HatIdx M) = M := by
  have h : Fintype.card (HatIdx M) = (hatIdxFinset M).card := Fintype.card_coe _
  rw [h, hatIdxFinset_card]

end HatIdx

/-! ## 共役添字の対合（本文 `def_hat_number_operator` (1)） -/

/-- **本文 `def_hat_number_operator` (1) の写像** `σ : 𝓜̂ → 𝓜̂, μ ↦ μ̄`。
像が `𝓜̂` に入ることは `def_hat_index_set` の共役添字の閉性（`integerMomentumConjugateIndex_closed`）による。 -/
def hatConjIdx (M : ℕ) (i : HatIdx M) : HatIdx M :=
  ⟨integerMomentumConjugateIndex M i.1,
    mem_hatIdxFinset.2 (integerMomentumConjugateIndex_closed (HatIdx.prop' i))⟩

@[simp]
theorem hatConjIdx_val {M : ℕ} (i : HatIdx M) : (hatConjIdx M i).1 = integerMomentumConjugateIndex M i.1 := rfl

/-- `def_hat_index_set` の `λ̄ := M_col − λ`（`λ ∈ 𝓜̂°`）。共役添字の定義の場合分けのうち `λ ≠ M_col` の側を開く。 -/
theorem integerMomentumConjugateIndex_of_nonzero {M : ℕ} {l : ℤ} (hl : IntegerMomentumNonzeroIndex M l) :
    integerMomentumConjugateIndex M l = (M : ℤ) - l := by
  have hne : l ≠ (M : ℤ) := by
    have h2 := hl.2
    omega
  rw [integerMomentumConjugateIndex, if_neg hne]

/-- **本文 `def_hat_number_operator` (1)**: `σ(σ(μ)) = μ`（`μ ∈ 𝓜̂`）。人手の証明の二つの場合の鎖と 1 対 1 の `calc`。 -/
theorem hatConjIdx_involutive (M : ℕ) : Function.Involutive (hatConjIdx M) := by
  intro i
  apply Subtype.ext
  by_cases hM : i.1 = (M : ℤ)
  · -- `μ = M_col` の場合（零モード）
    calc (hatConjIdx M (hatConjIdx M i)).1
        = integerMomentumConjugateIndex M (integerMomentumConjugateIndex M (M : ℤ)) := by
          rw [hatConjIdx_val, hatConjIdx_val, hM]                    -- `μ = M_col`
      _ = integerMomentumConjugateIndex M (M : ℤ) :=
          congrArg (integerMomentumConjugateIndex M) integerMomentumConjugateIndex_zero
                                                                     -- `def_hat_index_set` の `λ̄ := M_col`（`λ = M_col`）
      _ = (M : ℤ) := integerMomentumConjugateIndex_zero              -- `def_hat_index_set` の `λ̄ := M_col`（`λ = M_col`）
      _ = i.1 := hM.symm                                             -- `μ = M_col`
  · -- `μ ∈ 𝓜̂°` の場合
    have hμ : IntegerMomentumNonzeroIndex M i.1 := by
      have h := HatIdx.prop' i
      dsimp [IntegerMomentumIndex] at h
      dsimp [IntegerMomentumNonzeroIndex]
      omega
    have hσμ : IntegerMomentumNonzeroIndex M (integerMomentumConjugateIndex M i.1) :=
      integerMomentumConjugateIndex_nonzero hμ                       -- 共役添字の閉性: `σ(μ) ∈ 𝓜̂°`
    calc (hatConjIdx M (hatConjIdx M i)).1
        = integerMomentumConjugateIndex M (integerMomentumConjugateIndex M i.1) := by
          rw [hatConjIdx_val, hatConjIdx_val]
      _ = (M : ℤ) - integerMomentumConjugateIndex M i.1 :=
          integerMomentumConjugateIndex_of_nonzero hσμ               -- `def_hat_index_set` の `λ̄ := M_col − λ`（`λ → σ(μ) ∈ 𝓜̂°`）
      _ = (M : ℤ) - ((M : ℤ) - i.1) := by
          rw [integerMomentumConjugateIndex_of_nonzero hμ]           -- `def_hat_index_set` の `λ̄ := M_col − λ`（`λ → μ ∈ 𝓜̂°`）
      _ = (M : ℤ) - (M : ℤ) + i.1 := by ring                         -- ℤ の減法 `a − (b − c) = a − b + c`
      _ = 0 + i.1 := by rw [sub_self]                                -- ℤ の加法の逆元 `a − a = 0`
      _ = i.1 := zero_add i.1                                        -- ℤ の加法の単位元 `0 + a = a`

/-- 本文 `def_hat_number_operator` (1) の証明の「単射」: `σ(μ) = σ(ν)` なら `μ = σ(σ(μ)) = σ(σ(ν)) = ν`。 -/
theorem hatConjIdx_injective (M : ℕ) : Function.Injective (hatConjIdx M) :=
  (hatConjIdx_involutive M).injective

/-- 本文 `def_hat_number_operator` (1) の証明の「全射」: `ν = σ(σ(ν))` なので `ν` は `σ(ν)` の像。 -/
theorem hatConjIdx_surjective (M : ℕ) : Function.Surjective (hatConjIdx M) :=
  (hatConjIdx_involutive M).surjective

/-! ## 本文 `def_hat_fermi` の `ψ̂` と `anticommutator_of_hat_psi` -/

/-- 本文 `def_hat_fermi` の `ψ̂_μ^†`, `ψ̂_μ` を決める結合定数 `P` と、`M_col ≥ 2`（本文 `def_hat_number_operator` の前提）。 -/
structure HatFermiSetup (M : ℕ) where
  P : IsingParam
  hM : 2 ≤ M

namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- 本文 `def_hat_fermi` の `ψ̂_μ^†`（具体版 `Ising2D.hatPsiDag`）。 -/
noncomputable def psiDag (μ : ℤ) : TensorPow M := hatPsiDag F.P.const M μ

/-- 本文 `def_hat_fermi` の `ψ̂_μ`（具体版 `Ising2D.hatPsi`）。 -/
noncomputable def psi (μ : ℤ) : TensorPow M := hatPsi F.P.const M μ

/-- `[ψ̂_μ^†, ψ̂_ν^†]_+ = O`（`μ, ν ∈ 𝓜̂`）。本文 `anticommutator_of_hat_psi` の第 1 式。 -/
theorem hcc (μ ν : ℤ) (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) :
    F.psiDag μ * F.psiDag ν + F.psiDag ν * F.psiDag μ = 0 :=
  (anticommutator_of_hat_psi F.P F.hM hμ hν).1           -- `anticommutator_of_hat_psi` の第 1 式

/-- `[ψ̂_μ, ψ̂_ν]_+ = O`（`μ, ν ∈ 𝓜̂`）。本文 `anticommutator_of_hat_psi` の第 3 式。 -/
theorem haa (μ ν : ℤ) (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) :
    F.psi μ * F.psi ν + F.psi ν * F.psi μ = 0 :=
  (anticommutator_of_hat_psi F.P F.hM hμ hν).2.2         -- `anticommutator_of_hat_psi` の第 3 式

/-- `[ψ̂_μ^†, ψ̂_ν]_+ = δ_{ν, μ̄} I`（`μ, ν ∈ 𝓜̂`）。本文 `anticommutator_of_hat_psi` の第 2 式。 -/
theorem hca (μ ν : ℤ) (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) :
    F.psiDag μ * F.psi ν + F.psi ν * F.psiDag μ
      = (if ν = integerMomentumConjugateIndex M μ then (1 : ℂ) else 0) • (1 : TensorPow M) :=
  (anticommutator_of_hat_psi F.P F.hM hμ hν).2.1         -- `anticommutator_of_hat_psi` の第 2 式

/-- `𝓜̂` へ制限した `ψ̂_μ^†`。 -/
noncomputable def cre (i : HatIdx M) : TensorPow M := F.psiDag i.1

/-- 共役添字で付け替えた `ψ̂_{μ̄}`（`def_hat_number_operator` の右の因子。`μ ↦ μ̄` は `hatConjIdx`）。 -/
noncomputable def ann (i : HatIdx M) : TensorPow M := F.psi (hatConjIdx M i).1

/-- **本文 `def_hat_number_operator`**: `n̂_μ := ψ̂_μ^† ψ̂_{μ̄}`（`μ ∈ 𝓜̂`）。 -/
noncomputable def nOp (i : HatIdx M) : TensorPow M := F.cre i * F.ann i

theorem nOp_def (i : HatIdx M) : F.nOp i = F.cre i * F.ann i := rfl

end HatFermiSetup

end Ising2D
