/-
# 添字の集合 {1,…,m} の上の有限和と Lean の `Fin m` の上の和（具体版）

正本: `structured-latex/content/000_calculation_formulae_00_09.ts`
（`calc_formulae_008c_definition_finite_sum_of_complex_numbers`、ラベル **`def_finite_sum_of_complex_numbers`**、
`calc_formulae_definition_finite_sum_of_real_numbers`、ラベル **`def_finite_sum_of_real_numbers`**）

人手は `m ∈ ℤ_{≥0}` と添字の集合 `{1,…,m}` の上の族 `z_1,…,z_m`（`m = 0` では項の無い族）について、有限和を `m` についての帰納法で
`Σ_{j=1}^{0} z_j := 0`、`Σ_{j=1}^{1} z_j := z_1`、`m ≥ 1` で `Σ_{j=1}^{m+1} z_j := (Σ_{j=1}^{m} z_j) + z_{m+1}` と定める（左から順に足す）。
複素数と実数の二つの定義は、足す集合が違うだけで同じ式である。
行列の有限和（`def_finite_sum_of_matrices`。同じ式）の補題は、式に行列の和が現れるので、行列とその演算を本文の定義と対応させた後に置く。

Lean の具体版は和を mathlib の `Finset.sum`（有限集合 `Finset.univ : Finset (Fin m)` の上の和）で書く。
`Finset.sum` は多重集合の上の畳み込みとして定義され、本文の帰納法による定義とは定義が違うので、
人手の添字と Lean の添字を名前を付けた写像 `finIndexToZZ`（`def_index_set_from_one_to_n` の具体版）で対応させ、
`Fin m` の上の `Finset.sum` が本文の帰納の三つの式を満たすことを、足す集合ごとに補題一本で示す。
三つの式は本文の定義を一意に定めるので、`m ≥ 0` の和は本文の和と一致する。

- 空の和の式: `Fin 0` の上の族 `z` について `Σ_{j : Fin 0} z_j = 0`（`Fin 0` は元を持たず、`{1,…,0}` は空である）。
- 一項の式: `Fin 1` の元 `l` の像が人手の添字 `1` なら、`Σ_{j : Fin 1} z_j = z_l`。
- 帰納の式: `1 ≤ m` とする。`Fin (m+1)` の上の族 `z` と `Fin m` の上の族 `w` が、像の添字が等しい元で同じ値をとる
  （`w` は人手の `z_1,…,z_m` を `Fin m` の上で書いたもの）とき、像が人手の添字 `ι_{ℕ→ℤ}(m+1)` である元 `l` について
  `Σ_{j : Fin (m+1)} z_j = (Σ_{i : Fin m} w_i) + z_l`。

人手の本文は和を定めるだけで、Lean の和との一致の主張を持たない。補題は Lean だけの段であり、
定義の一致を述べる補題なので、必要十分版は置かない。
-/
import Mathlib.Algebra.BigOperators.Fin
import Ising2D.Basic
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionIndexSetFromOneToN

namespace Ising2D

/-- **`def_finite_sum_of_complex_numbers`**: `Fin m` の上の複素数の `Finset.sum` は、本文の複素数の有限和の帰納の三つの式を、
添字を写像 `finIndexToZZ` で人手の添字の集合 `{1,…,m}` へ送って満たす（Lean だけの段の補題。上の説明を見よ）。 -/
theorem finset_sum_fin_complex_eq_finite_sum_of_complex_numbers :
    (∀ (z : Fin 0 → ℂ), ∑ j, z j = 0) ∧
    (∀ (z : Fin 1 → ℂ) (l : Fin 1), finIndexToZZ 1 l = 1 → ∑ j, z j = z l) ∧
      (∀ (m : ℕ), 1 ≤ m → ∀ (z : Fin (m + 1) → ℂ) (w : Fin m → ℂ),
        (∀ (i : Fin m) (j : Fin (m + 1)), finIndexToZZ m i = finIndexToZZ (m + 1) j → w i = z j) →
        ∀ (l : Fin (m + 1)), finIndexToZZ (m + 1) l = inclusionNNtoZZ (m + 1) →
          ∑ j, z j = (∑ i, w i) + z l) := by
  refine ⟨fun z => Fin.sum_univ_zero z, ?_, ?_⟩
  · intro z l _
    rw [Fin.sum_univ_one, Subsingleton.elim l 0]
  · intro m _ z w hw l hl
    -- 像が `ι_{ℕ→ℤ}(m+1)` の元 `l` は `Fin (m+1)` の最後の元である
    have hlast : l = Fin.last m :=
      Fin.ext (by have h := (finIndexToZZ_eq_iff_val_add_one_eq (m + 1) l).1 hl; simp only [Fin.val_last]; omega)
    rw [Fin.sum_univ_castSucc, hlast]
    congr 1
    -- `Fin m` の元 `i` と、値を同じくする `Fin (m+1)` の元は同じ像を持つ（定義どおり）
    exact Finset.sum_congr rfl fun i _ => (hw i (Fin.castSucc i) rfl).symm

/-- **`def_finite_sum_of_real_numbers`**: `Fin m` の上の実数の `Finset.sum` は、本文の実数の有限和の帰納の三つの式を、
添字を写像 `finIndexToZZ` で人手の添字の集合 `{1,…,m}` へ送って満たす（Lean だけの段の補題。上の説明を見よ）。 -/
theorem finset_sum_fin_real_eq_finite_sum_of_real_numbers :
    (∀ (r : Fin 0 → ℝ), ∑ j, r j = 0) ∧
    (∀ (r : Fin 1 → ℝ) (l : Fin 1), finIndexToZZ 1 l = 1 → ∑ j, r j = r l) ∧
      (∀ (m : ℕ), 1 ≤ m → ∀ (r : Fin (m + 1) → ℝ) (w : Fin m → ℝ),
        (∀ (i : Fin m) (j : Fin (m + 1)), finIndexToZZ m i = finIndexToZZ (m + 1) j → w i = r j) →
        ∀ (l : Fin (m + 1)), finIndexToZZ (m + 1) l = inclusionNNtoZZ (m + 1) →
          ∑ j, r j = (∑ i, w i) + r l) := by
  refine ⟨fun r => Fin.sum_univ_zero r, ?_, ?_⟩
  · intro r l _
    rw [Fin.sum_univ_one, Subsingleton.elim l 0]
  · intro m _ r w hw l hl
    -- 像が `ι_{ℕ→ℤ}(m+1)` の元 `l` は `Fin (m+1)` の最後の元である
    have hlast : l = Fin.last m :=
      Fin.ext (by have h := (finIndexToZZ_eq_iff_val_add_one_eq (m + 1) l).1 hl; simp only [Fin.val_last]; omega)
    rw [Fin.sum_univ_castSucc, hlast]
    congr 1
    -- `Fin m` の元 `i` と、値を同じくする `Fin (m+1)` の元は同じ像を持つ（定義どおり）
    exact Finset.sum_congr rfl fun i _ => (hw i (Fin.castSucc i) rfl).symm

/-- 本文にブロックの無い補助（有限集合の上の実数の `Finset.sum` と、番号を付けた和の一致）: `σ : Fin n → ι` が `ι` の元に番号を付ける全単射なら、
Lean の `ι` の元の全体の上の `Finset.sum` は、本文が有限集合の上の和の定義に使う `Σ_{k=1}^{n} a(σ(k))` に等しい。
`n` についての帰納法で、値の集合 `{σ(1),…,σ(n+1)}` を `{σ(1),…,σ(n)}` に `σ(n+1)` を加えたものと見て、和の帰納の式を 1 項ずつ当てる。 -/
theorem finset_sum_real_eq_finite_sum_over_numbering {ι : Type*} [Fintype ι] {n : ℕ} (σ : Fin n → ι)
    (hσ : Function.Bijective σ) (a : ι → ℝ) : ∑ i, a i = ∑ k, a (σ k) := by
  -- 値の集合の上の和についての帰納法（`σ` は単射だけを使う）
  have key : ∀ (m : ℕ) (τ : Fin m → ι) (hτ : Function.Injective τ),
      ∑ i ∈ Finset.univ.map ⟨τ, hτ⟩, a i = ∑ k, a (τ k) := by
    intro m
    induction m with
    | zero => intro τ hτ; rfl
    | succ m ih =>
      intro τ hτ
      have hτ' : Function.Injective fun k : Fin m => τ k.castSucc := fun k l h =>
        Fin.castSucc_injective m (hτ h)
      have hnot : τ (Fin.last m) ∉ Finset.univ.map ⟨fun k : Fin m => τ k.castSucc, hτ'⟩ := by
        intro h
        obtain ⟨k, _, hk⟩ := Finset.mem_map.mp h
        exact absurd (hτ hk) (Fin.castSucc_lt_last k).ne
      have hset : Finset.univ.map ⟨τ, hτ⟩
          = Finset.cons (τ (Fin.last m)) (Finset.univ.map ⟨fun k : Fin m => τ k.castSucc, hτ'⟩) hnot := by
        ext i
        constructor
        · intro h
          obtain ⟨k, _, hk⟩ := Finset.mem_map.mp h
          refine Finset.mem_cons.mpr (Fin.lastCases (motive := fun k => τ k = i → _) ?_ ?_ k hk)
          · exact fun h => Or.inl h.symm
          · exact fun j h => Or.inr (Finset.mem_map.mpr ⟨j, Finset.mem_univ j, h⟩)
        · intro h
          rcases Finset.mem_cons.mp h with h | h
          · exact Finset.mem_map.mpr ⟨Fin.last m, Finset.mem_univ _, h.symm⟩
          · obtain ⟨j, _, hj⟩ := Finset.mem_map.mp h
            exact Finset.mem_map.mpr ⟨j.castSucc, Finset.mem_univ _, hj⟩
      calc ∑ i ∈ Finset.univ.map ⟨τ, hτ⟩, a i
          = a (τ (Fin.last m)) + ∑ i ∈ Finset.univ.map ⟨fun k : Fin m => τ k.castSucc, hτ'⟩, a i := by
            rw [hset, Finset.sum_cons]                                    -- 集合に元を 1 つ加えた和
        _ = a (τ (Fin.last m)) + ∑ k : Fin m, a (τ k.castSucc) := by rw [ih _ hτ']   -- 帰納法の仮定
        _ = (∑ k : Fin m, a (τ k.castSucc)) + a (τ (Fin.last m)) := add_comm _ _      -- ℝ の加法の交換律
        _ = ∑ k, a (τ k) := (Fin.sum_univ_castSucc fun k => a (τ k)).symm    -- 和の帰納の式
  have huniv : (Finset.univ : Finset ι) = Finset.univ.map ⟨σ, hσ.1⟩ := by
    refine (Finset.eq_univ_iff_forall.mpr fun i => ?_).symm
    obtain ⟨k, hk⟩ := hσ.2 i
    exact Finset.mem_map.mpr ⟨k, Finset.mem_univ k, hk⟩
  rw [huniv]
  exact key n σ hσ.1

end Ising2D
