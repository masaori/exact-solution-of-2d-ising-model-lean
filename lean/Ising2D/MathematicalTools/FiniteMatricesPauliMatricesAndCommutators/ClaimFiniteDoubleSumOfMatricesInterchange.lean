/-
# 行列の二重の有限和は和の順序を入れ替えても等しい（具体版）

正本: `structured-latex/content/002_linear_space_general.ts`
（`linear_space_general_claim_finite_double_sum_of_matrices_interchange`、ラベル **`finite_double_sum_of_matrices_interchange`**）

**必要十分版**: `Ising2D/NecSuf/FiniteDoubleSumOfMatricesInterchange.lean` の `NecSuf.finite_double_sum_of_matrices_interchange'`。
具体版をその系として導くのは、同じフォルダの `ClaimFiniteDoubleSumOfMatricesInterchangeFromNecSuf.lean`。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 成分の鎖の 5 行（`finite_sum_of_matrices_entrywise` → それを各 `a` へ → ℂ の有限和の順序交換 → `finite_sum_of_matrices_entrywise` を各 `b` へ右辺から左辺へ → `finite_sum_of_matrices_entrywise` を右辺から左辺へ） | `finite_double_sum_of_matrices_interchange_apply` の `calc` の 5 段 |
| 「全ての成分が一致し、主張を得る」 | `finite_double_sum_of_matrices_interchange`（`Matrix.ext`） |

- 人手の `a ∈ {1, …, r}`・`b ∈ {1, …, s}` は Lean の有限型 `κ`・`ι` の元、`X_{a,b}` は `X a b : Matrix α β ℂ` である。
  人手の証明は番号の帰納法を使わず成分の鎖だけなので、添字は有限型のまま受ける（`κ := Fin r`・`ι := Fin s` で人手の主張そのもの、
  `κ := Fin M → Fin 4` で Step 6 の多重添字の和に当たる）。人手の `r, s ≥ 1` は証明で使わないので仮定に置かない。
  行と列の添字は `ClaimFiniteSumOfMatricesWithSingleNonzeroTerm.lean` と同じく任意の型 `α`・`β` で受ける。
- `finite_sum_of_matrices_entrywise` は本文の帰納法による具体版を、有限添字の番号付けで適用する。
- 3 段目は、`complex_numbers_form_a_field_add_assoc`・`complex_numbers_form_a_field_add_comm` を
  有限和の項へ順に当て、二重和の順序を入れ替える。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesEntrywise
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Mathlib.Data.Matrix.Basic
import Mathlib.Data.Complex.Basic
import Mathlib.Algebra.BigOperators.Group.Finset.Basic

namespace Ising2D

open Matrix

/-- 複素数の加法の結合律・交換律で四項を並べ替える。 -/
private theorem complex_add_four_swap_finite (a b c d : ℂ) :
    (a + b) + (c + d) = (a + c) + (b + d) := by
  calc
    (a + b) + (c + d) = ((a + b) + c) + d :=
      (complex_numbers_form_a_field_add_assoc _ _ _).symm
    _ = (a + (b + c)) + d := by rw [complex_numbers_form_a_field_add_assoc a b c]
    _ = (a + (c + b)) + d := by rw [complex_numbers_form_a_field_add_comm b c]
    _ = ((a + c) + b) + d := by rw [complex_numbers_form_a_field_add_assoc a c b]
    _ = (a + c) + (b + d) := complex_numbers_form_a_field_add_assoc _ _ _

/-- 複素数の加法の結合律・交換律を有限和の項へ順に当てる。 -/
private theorem complex_sum_add_finite {ι : Type*} (s : Finset ι) (f g : ι → ℂ) :
    (∑ b ∈ s, f b) + (∑ b ∈ s, g b) = ∑ b ∈ s, (f b + g b) := by
  classical
  induction s using Finset.induction_on with
  | empty =>
      rw [Finset.sum_empty, Finset.sum_empty, Finset.sum_empty]
      exact complex_numbers_form_a_field_add_zero 0
  | @insert b s hb ih =>
      simp only [Finset.sum_insert hb]
      calc
        (f b + ∑ c ∈ s, f c) + (g b + ∑ c ∈ s, g c)
            = (f b + g b) + ((∑ c ∈ s, f c) + (∑ c ∈ s, g c)) :=
              complex_add_four_swap_finite _ _ _ _
        _ = (f b + g b) + ∑ c ∈ s, (f c + g c) := by rw [ih]

/-- 複素数の加法の結合律・交換律を繰り返した二重有限和の順序交換。 -/
private theorem complex_double_sum_swap_finite {κ ι : Type*} [Fintype κ] [Fintype ι]
    (f : κ → ι → ℂ) : (∑ a, ∑ b, f a b) = ∑ b, ∑ a, f a b := by
  classical
  have h (s : Finset κ) :
      (∑ a ∈ s, ∑ b, f a b) = ∑ b, ∑ a ∈ s, f a b := by
    induction s using Finset.induction_on with
    | empty =>
        simp only [Finset.sum_empty]
        calc (0 : ℂ) = 0 + ∑ _b : ι, (0 : ℂ) := (complex_add_repeated_zeros _ 0).symm
          _ = (∑ _b : ι, (0 : ℂ)) + 0 := complex_numbers_form_a_field_add_comm _ _
          _ = ∑ _b : ι, (0 : ℂ) := complex_numbers_form_a_field_add_zero _
    | @insert a s ha ih =>
        simp only [Finset.sum_insert ha]
        calc
          (∑ b, f a b) + ∑ a' ∈ s, ∑ b, f a' b
              = (∑ b, f a b) + ∑ b, ∑ a' ∈ s, f a' b := by rw [ih]
          _ = ∑ b, (f a b + ∑ a' ∈ s, f a' b) :=
              complex_sum_add_finite Finset.univ _ _
  exact h Finset.univ

/-- **`finite_double_sum_of_matrices_interchange`** の成分の鎖:
`(Σ_a Σ_b X_{a,b})_{ik} = (Σ_b Σ_a X_{a,b})_{ik}`。 -/
theorem finite_double_sum_of_matrices_interchange_apply {κ ι α β : Type*} [Fintype κ] [Fintype ι]
    (X : κ → ι → Matrix α β ℂ) (i : α) (k : β) :
    (∑ a, ∑ b, X a b) i k = (∑ b, ∑ a, X a b) i k :=
  calc (∑ a, ∑ b, X a b) i k
      = ∑ a, (∑ b, X a b) i k := finite_sum_of_matrices_entrywise_fintype _ i k
    _ = ∑ a, ∑ b, X a b i k :=
        Finset.sum_congr rfl fun a _ => finite_sum_of_matrices_entrywise_fintype (X a) i k
    _ = ∑ b, ∑ a, X a b i k := complex_double_sum_swap_finite _                         -- ℂ の加法の結合律・交換律による有限和の順序交換
    _ = ∑ b, (∑ a, X a b) i k :=
        Finset.sum_congr rfl fun b _ =>
          (finite_sum_of_matrices_entrywise_fintype (fun a => X a b) i k).symm
    _ = (∑ b, ∑ a, X a b) i k := (finite_sum_of_matrices_entrywise_fintype _ i k).symm

/-- **人手 `finite_double_sum_of_matrices_interchange`**: `Σ_a Σ_b X_{a,b} = Σ_b Σ_a X_{a,b}`。 -/
theorem finite_double_sum_of_matrices_interchange {κ ι α β : Type*} [Fintype κ] [Fintype ι]
    (X : κ → ι → Matrix α β ℂ) :
    ∑ a, ∑ b, X a b = ∑ b, ∑ a, X a b :=
  Matrix.ext (finite_double_sum_of_matrices_interchange_apply X)                    -- 全ての成分が一致する

end Ising2D
