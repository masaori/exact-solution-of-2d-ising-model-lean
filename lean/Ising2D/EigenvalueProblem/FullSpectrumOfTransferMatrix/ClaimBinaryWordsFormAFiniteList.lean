/-
 `binary_words_form_a_finite_list` の有限列挙。
 `def_sum_over_binary_words` と同じく、短い語の末尾へ 1 と 0 を付ける。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords

namespace Ising2D

/-- 二進語の和と同じ順序で並べた `{0,1}^{r+1}` の語。 -/
def binaryWordList : (r : ℕ) → List (Fin (r + 1) → Fin 2)
  | 0 => [fun _ => 1, fun _ => 0]
  | r + 1 => (binaryWordList r).flatMap fun ε =>
      [Fin.snoc (α := fun _ => Fin 2) ε 1, Fin.snoc (α := fun _ => Fin 2) ε 0]

/-- 列の長さは `N₁ = 2`、`N₍ᵣ₊₁₎ = 2Nᵣ`。 -/
theorem binaryWordList_length : ∀ r : ℕ, (binaryWordList r).length = 2 ^ (r + 1)
  | 0 => by simp [binaryWordList]
  | r + 1 => by
      calc
        (binaryWordList (r + 1)).length
            = ((binaryWordList r).flatMap fun ε =>
                [Fin.snoc (α := fun _ => Fin 2) ε 1,
                  Fin.snoc (α := fun _ => Fin 2) ε 0]).length := rfl
        _ = 2 * (binaryWordList r).length := by simp [mul_comm]
        _ = 2 * 2 ^ (r + 1) := by rw [binaryWordList_length r]
        _ = 2 ^ (r + 2) := by
          rw [show r + 2 = (r + 1) + 1 by omega, pow_succ]
          exact mul_comm _ _

/-- **本文 `binary_words_form_a_finite_list`**: 全ての二進語が帰納的な列に現れる。 -/
theorem binary_words_form_a_finite_list :
    ∀ (r : ℕ) (ε : Fin (r + 1) → Fin 2), ε ∈ binaryWordList r
  | 0, ε => by
      have hbit : ∀ b : Fin 2, b = 1 ∨ b = 0 := by
        intro b
        fin_cases b <;> simp
      have h : ε 0 = 1 ∨ ε 0 = 0 := hbit (ε 0)
      rcases h with h | h
      · have he : ε = fun _ => 1 := by funext i; fin_cases i; simpa using h
        simp [binaryWordList, he]
      · have he : ε = fun _ => 0 := by funext i; fin_cases i; simpa using h
        simp [binaryWordList, he]
  | r + 1, ε => by
      let ε' : Fin (r + 1) → Fin 2 := Fin.init ε
      have hε' : ε' ∈ binaryWordList r := binary_words_form_a_finite_list r ε'
      obtain ⟨j, hj⟩ := List.mem_iff_get.mp hε'
      let εj : Fin (r + 1) → Fin 2 := (binaryWordList r).get j
      have hεj : ε' = εj := hj.symm
      have hbit : ∀ b : Fin 2, b = 1 ∨ b = 0 := by
        intro b
        fin_cases b <;> simp
      have hlast : ε (Fin.last (r + 1)) = 1 ∨ ε (Fin.last (r + 1)) = 0 :=
        hbit (ε (Fin.last (r + 1)))
      have hprefix (i : Fin (r + 1)) :
          (Fin.snoc (α := fun _ => Fin 2) ε' (ε (Fin.last (r + 1)))) i.castSucc
            = ε i.castSucc := by
        calc
          _ = ε' i := by simp only [Fin.snoc_castSucc]
          _ = ε i.castSucc := rfl
      have hfinal :
          (Fin.snoc (α := fun _ => Fin 2) ε' (ε (Fin.last (r + 1))))
            (Fin.last (r + 1)) = ε (Fin.last (r + 1)) := by
        calc
          _ = ε (Fin.last (r + 1)) := by simp only [Fin.snoc_last]
          _ = ε (Fin.last (r + 1)) := rfl
      have hε : ε = Fin.snoc (α := fun _ => Fin 2) ε' (ε (Fin.last (r + 1))) := by
        funext i
        cases i using Fin.lastCases with
        | last => exact hfinal.symm
        | cast i => exact (hprefix i).symm
      change ε ∈ (binaryWordList r).flatMap (fun δ =>
        [Fin.snoc (α := fun _ => Fin 2) δ 1,
          Fin.snoc (α := fun _ => Fin 2) δ 0])
      apply List.mem_flatMap.mpr
      refine ⟨εj, List.get_mem _ _, ?_⟩
      rcases hlast with h | h
      · have hchain : ε = Fin.snoc (α := fun _ => Fin 2) εj 1 := by
          calc
            ε = Fin.snoc (α := fun _ => Fin 2) ε' (ε (Fin.last (r + 1))) := hε
            _ = Fin.snoc (α := fun _ => Fin 2) ε' 1 := by rw [h]
            _ = Fin.snoc (α := fun _ => Fin 2) εj 1 :=
              congrArg (fun δ => Fin.snoc (α := fun _ => Fin 2) δ 1) hεj
            _ = Fin.snoc (α := fun _ => Fin 2) εj 1 := rfl
        simp only [List.mem_cons, List.not_mem_nil, or_false]
        exact Or.inl hchain
      · have hchain : ε = Fin.snoc (α := fun _ => Fin 2) εj 0 := by
          calc
            ε = Fin.snoc (α := fun _ => Fin 2) ε' (ε (Fin.last (r + 1))) := hε
            _ = Fin.snoc (α := fun _ => Fin 2) ε' 0 := by rw [h]
            _ = Fin.snoc (α := fun _ => Fin 2) εj 0 :=
              congrArg (fun δ => Fin.snoc (α := fun _ => Fin 2) δ 0) hεj
            _ = Fin.snoc (α := fun _ => Fin 2) εj 0 := rfl
        simp only [List.mem_cons, List.not_mem_nil, or_false]
        exact Or.inr hchain

end Ising2D
