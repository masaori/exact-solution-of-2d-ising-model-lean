/-
# 行列の積の結合律（**具体版**）

対応する人手証明のラベル: `mat_mult_associative`
（`structured-latex/content/002_linear_space_general.ts` の `linear_space_general_claim_mat_mult_associative`）。

## 人手証明との対応

* 成分の鎖の 8 行は、`mat_mult_associative_apply` の `calc` の 8 段と 1 対 1 である。
  成分の式との接点は `matrix_mul_apply_sum`（`mat_mult`）である。
* `ℂ` の分配律を有限和の項の数だけ繰り返す 2 行は、具体的な分配律からの帰納法で出す。
  積の結合律は `complex_numbers_form_a_field_mul_assoc`、和の順序の入れ替えは
  複素数の加法の結合律・交換律からの帰納法で出す。
* 右の因子が数ベクトルの場合（`q = 1`）の `mat_mult_associative_mulVec` は、数ベクトル `v` を `def_complex_number_vectors` の
  `p` 行 1 列の行列 `vecToColumn v` として、成分の鎖 `mat_mult_associative_apply` を引く。
* 人手の `m, n, p, q ∈ ℤ_{≥1}` に対し、Lean は `ℕ` で `0` も許す（成分が無いだけで、主張はそのまま成り立つ）。

**必要十分版**: `Ising2D/NecSuf/MatMulAssoc.lean`。具体版をその系として導くのは `ClaimMatMultAssociativeFromNecSuf.lean`。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Mathlib.Algebra.BigOperators.Fin

namespace Ising2D

open Matrix

/-- 複素数の分配律を有限個の項へ順に当てる。 -/
theorem finite_sum_complex_mul {n : ℕ} (a : Fin n → ℂ) (b : ℂ) :
    (∑ j, a j) * b = ∑ j, a j * b := by
  induction n with
  | zero =>
      rw [Finset.univ_eq_empty, Finset.sum_empty, Finset.sum_empty]
      exact (AddMonoidHom.mk' (fun x : ℂ => x * b) fun x y => complex_numbers_form_a_field_add_mul x y b).map_zero
  | succ n ih =>
      rw [Fin.sum_univ_castSucc, Fin.sum_univ_castSucc,
        complex_numbers_form_a_field_add_mul,
        ih (fun j => a j.castSucc)]

/-- 複素数の分配律を有限個の項へ順に当てる。 -/
theorem complex_mul_finite_sum {n : ℕ} (a : ℂ) (b : Fin n → ℂ) :
    a * (∑ j, b j) = ∑ j, a * b j := by
  induction n with
  | zero =>
      rw [Finset.univ_eq_empty, Finset.sum_empty, Finset.sum_empty]
      exact (AddMonoidHom.mk' (fun x : ℂ => a * x) fun x y => complex_numbers_form_a_field_mul_add a x y).map_zero
  | succ n ih =>
      rw [Fin.sum_univ_castSucc, Fin.sum_univ_castSucc,
        complex_numbers_form_a_field_mul_add,
        ih (fun j => b j.castSucc)]

/-- 複素数の加法の結合律と交換律による、四項の並べ替え。 -/
private theorem complex_add_four_swap (a b c d : ℂ) :
    (a + b) + (c + d) = (a + c) + (b + d) := by
  calc
    (a + b) + (c + d) = ((a + b) + c) + d :=
      (complex_numbers_form_a_field_add_assoc (a + b) c d).symm
    _ = (a + (b + c)) + d := by
      rw [complex_numbers_form_a_field_add_assoc a b c]
    _ = (a + (c + b)) + d := by
      rw [complex_numbers_form_a_field_add_comm b c]
    _ = ((a + c) + b) + d := by
      rw [complex_numbers_form_a_field_add_assoc a c b]
    _ = (a + c) + (b + d) :=
      complex_numbers_form_a_field_add_assoc (a + c) b d

/-- 複素数の加法の結合律・交換律を有限個の項へ繰り返す。 -/
private theorem finite_sum_complex_add {n : ℕ} (a b : Fin n → ℂ) :
    (∑ j, a j) + (∑ j, b j) = ∑ j, (a j + b j) := by
  induction n with
  | zero =>
      rw [Finset.univ_eq_empty, Finset.sum_empty, Finset.sum_empty, Finset.sum_empty]
      exact complex_numbers_form_a_field_add_zero 0
  | succ n ih =>
      rw [Fin.sum_univ_castSucc, Fin.sum_univ_castSucc, Fin.sum_univ_castSucc,
        ← ih (fun j => a j.castSucc) (fun j => b j.castSucc)]
      exact complex_add_four_swap _ _ _ _

/-- 二重の複素数有限和の順序を、加法の結合律・交換律からの帰納法で入れ替える。 -/
theorem finite_double_sum_complex_swap {m n : ℕ} (a : Fin m → Fin n → ℂ) :
    (∑ i, ∑ j, a i j) = ∑ j, ∑ i, a i j := by
  induction m with
  | zero =>
      rw [Finset.univ_eq_empty, Finset.sum_empty]
      simp only [Finset.sum_empty]
      calc (0 : ℂ) = 0 + ∑ _j : Fin n, (0 : ℂ) := (complex_add_repeated_zeros _ 0).symm
        _ = (∑ _j : Fin n, (0 : ℂ)) + 0 := complex_numbers_form_a_field_add_comm _ _
        _ = ∑ _j : Fin n, (0 : ℂ) := complex_numbers_form_a_field_add_zero _
  | succ m ih =>
      calc
        (∑ i : Fin (m + 1), ∑ j, a i j)
            = (∑ i : Fin m, ∑ j, a i.castSucc j) + ∑ j, a (Fin.last m) j :=
              Fin.sum_univ_castSucc _
        _ = (∑ j, ∑ i : Fin m, a i.castSucc j) + ∑ j, a (Fin.last m) j := by
              rw [ih (fun i j => a i.castSucc j)]
        _ = ∑ j, ((∑ i : Fin m, a i.castSucc j) + a (Fin.last m) j) :=
              (finite_sum_complex_add
                (fun j => ∑ i : Fin m, a i.castSucc j)
                (fun j => a (Fin.last m) j))
        _ = ∑ j, ∑ i : Fin (m + 1), a i j := by
              simp only [Fin.sum_univ_castSucc]

/-- **`mat_mult_associative`** の成分の鎖: `((AB)C)_{ik} = (A(BC))_{ik}`。 -/
theorem mat_mult_associative_apply {m n p q : ℕ} (A : Matrix (Fin m) (Fin n) ℂ)
    (B : Matrix (Fin n) (Fin p) ℂ) (C : Matrix (Fin p) (Fin q) ℂ) (i : Fin m) (k : Fin q) :
    ((A * B) * C) i k = (A * (B * C)) i k :=
  calc ((A * B) * C) i k
      = ∑ l, (A * B) i l * C l k := matrix_mul_apply_sum _ _ _ _              -- `mat_mult`
    _ = ∑ l, (∑ j, A i j * B j l) * C l k := by
        simp only [matrix_mul_apply_sum A B]                                  -- `mat_mult` を `(AB)_{il}` へ
    _ = ∑ l, ∑ j, (A i j * B j l) * C l k :=
        Finset.sum_congr rfl fun l _ =>
          finite_sum_complex_mul (fun j => A i j * B j l) (C l k) -- 分配律を反復
    _ = ∑ l, ∑ j, A i j * (B j l * C l k) := by
        simp only [complex_numbers_form_a_field_mul_assoc]                    -- `complex_numbers_form_a_field` の積の結合律
    _ = ∑ j, ∑ l, A i j * (B j l * C l k) := finite_double_sum_complex_swap _ -- 有限個の項の和の順序の入れ替え
    _ = ∑ j, A i j * ∑ l, B j l * C l k :=
        Finset.sum_congr rfl fun j _ =>
          (complex_mul_finite_sum (A i j) (fun l => B j l * C l k)).symm -- 分配律を反復
    _ = ∑ j, A i j * (B * C) j k := by
        simp only [matrix_mul_apply_sum B C]                                  -- `mat_mult` を `(BC)_{jk}` へ
    _ = (A * (B * C)) i k := (matrix_mul_apply_sum _ _ _ _).symm              -- `mat_mult`

/-- **`mat_mult_associative`**: `(AB)C = A(BC)`。 -/
theorem mat_mult_associative {m n p q : ℕ} (A : Matrix (Fin m) (Fin n) ℂ)
    (B : Matrix (Fin n) (Fin p) ℂ) (C : Matrix (Fin p) (Fin q) ℂ) :
    (A * B) * C = A * (B * C) :=
  Matrix.ext (mat_mult_associative_apply A B C)   -- 全ての成分が一致する

/-- **`mat_mult_associative`**（`q = 1`。右の因子が数ベクトル）: `(AB)v = A(Bv)`。 -/
theorem mat_mult_associative_mulVec {m n p : ℕ} (A : Matrix (Fin m) (Fin n) ℂ)
    (B : Matrix (Fin n) (Fin p) ℂ) (v : Fin p → ℂ) :
    (A * B) *ᵥ v = A *ᵥ (B *ᵥ v) := by
  funext i
  calc ((A * B) *ᵥ v) i
      = ((A * B) * vecToColumn v) i 0 := rfl                                   -- `def_complex_number_vectors`
    _ = (A * (B * vecToColumn v)) i 0 := mat_mult_associative_apply A B (vecToColumn v) i 0  -- `mat_mult_associative`（`q → 1`）
    _ = (A *ᵥ (B *ᵥ v)) i := rfl                                               -- `def_complex_number_vectors`

end Ising2D
