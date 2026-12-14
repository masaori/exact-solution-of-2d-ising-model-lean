/-
# `𝓜̌`（半整数運動量の添字集合）の定義（**具体版**）

対応する人手証明のラベル: `def_check_index_set`
（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の
`evensector_003a_definition_check_index_set`）

**必要十分版は無い。** この主張は整数の不等式と `θ~_μ = 2π(μ-1/2)/M` という実数の値だけを
扱っており、取り払える構造が残っていない（環・体・加群のどれも登場しない）。
必要十分版で得られる知見（何が本質的か）は「添字を `{1,…,M}` に絞ると
合同式 `μ+ν ≡ 1 (mod M)` が等式 `ν = M+1-μ` に落ちる」ことだが、
これは (5) の主張そのものである。

## 原文の定義

  `𝓜̌ := {1, 2, …, M} ⊂ ℤ`

と、本文の経路で使う性質 (2)・(5)。

## 形式化の方針

集合そのものではなく、述語 `Ising2D.CheckIndex M μ ⟺ 1 ≤ μ ≤ M` として持つ
（原文の `μ ∈ 𝓜̌` に 1 対 1 で対応する）。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionHalfIntegerModes

namespace Ising2D

variable {M : ℕ}

/-- **原文の `μ ∈ 𝓜̌ = {1,…,M}`**。 -/
def CheckIndex (M : ℕ) (μ : ℤ) : Prop := 1 ≤ μ ∧ μ ≤ (M : ℤ)

/-! ## (2) 共役添字の閉性

本文の (2) `μ ∈ 𝓜̌ ⟹ M+1-μ ∈ 𝓜̌` は、本文では `def_check_Vprime` (1)・`check_number_operator_is_hermitian` (2) が
`ψ̌_{M+1-μ}`・`Y̌_{M+1-μ}` が定義されていることの根拠に引く。Lean の `checkPsi`・`checkY` は `ℤ` の全ての添字で定まるので、
その根拠は Lean の証明には現れず、(2) の具体版は置かない。 -/

/-! ## (5) 対の判定（合同式が消える） -/

/-- **(5)**: `μ, ν ∈ 𝓜̌` なら `μ+ν ≡ 1 (mod M) ⟺ ν = M+1-μ`。

原文どおり、`1 ≤ μ+ν-1 ≤ 2M-1` の範囲にある `M` の倍数が `M` だけであることによる。 -/
theorem dvd_add_sub_one_iff (hM : M ≠ 0) {μ ν : ℤ} (hμ : CheckIndex M μ) (hν : CheckIndex M ν) :
    ((M : ℤ) ∣ (μ + ν - 1)) ↔ ν = (M : ℤ) + 1 - μ := by
  have hMpos : (0 : ℤ) < (M : ℤ) := by exact_mod_cast Nat.pos_of_ne_zero hM
  constructor
  · rintro ⟨l, hl⟩
    have hl1 : l = 1 := by
      by_contra hne
      rcases lt_or_gt_of_ne hne with hlt | hgt
      · have hle : l ≤ 0 := by omega
        have h0 : (M : ℤ) * l ≤ 0 := mul_nonpos_of_nonneg_of_nonpos (le_of_lt hMpos) hle
        have := hμ.1
        have := hν.1
        linarith
      · have hge : (2 : ℤ) ≤ l := by omega
        have h2 : (M : ℤ) * 2 ≤ (M : ℤ) * l :=
          mul_le_mul_of_nonneg_left hge (le_of_lt hMpos)
        have := hμ.2
        have := hν.2
        linarith
    rw [hl1, mul_one] at hl
    omega
  · rintro rfl
    exact ⟨1, by ring⟩

/-- **(5) のデルタ版**: `μ, ν ∈ 𝓜̌` では `δ^M_{(μ+ν,1)} = δ_{ν, M+1-μ}`（通常のクロネッカー）。 -/
theorem deltaMod_add_one_eq (hM : M ≠ 0) {μ ν : ℤ} (hμ : CheckIndex M μ) (hν : CheckIndex M ν) :
    deltaMod M (μ + ν) 1 = if ν = (M : ℤ) + 1 - μ then 1 else 0 := by
  classical
  rw [deltaMod]
  by_cases h : ν = (M : ℤ) + 1 - μ
  · rw [if_pos ((dvd_add_sub_one_iff hM hμ hν).2 h), if_pos h]
  · rw [if_neg (fun hd => h ((dvd_add_sub_one_iff hM hμ hν).1 hd)), if_neg h]

end Ising2D
