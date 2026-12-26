/-
# 部分空間・線型結合・張る・線型独立・基底・次元・直和（具体版）

対応する人手証明: `structured-latex/content/002_linear_space_general.ts` の、`def_subspace` から `def_dimension` までの基底・次元のブロック。

記号の読み替え:
- 人手の `Mat(m,n,ℂ)` は Lean の `Matrix ι κ ℂ`（`ι, κ` は有限型）。本文の行列の添字は `Fin m` か
  `Conf M`（`lean/README.md` の「行列の添字」）なので、どちらにも使えるよう添字の型を一般の有限型にした。
  人手の行列単位の添字の組 `(i,j) ∈ {1,…,m}×{1,…,n}` は `ι × κ`、`mn` は `Fintype.card ι * Fintype.card κ`。
- 人手の数ベクトル `ℂ^m` は、人手の `mat_mult` の約束（`m` 行 1 列の行列）どおり `Matrix ι (Fin 1) ℂ` で持つ。
  既存のファイルの多くは `ι → ℂ` と `mulVec` で書くが、ここでは人手の定義が `Mat(m,n,ℂ)` の部分空間として
  `ℂ^m` を扱う（`def_subspace` の `n = 1`）ので、同じ型の上の同じ定義で済む列行列を採った。
- 人手の族 `(u_1,…,u_p)` は `u : Fin p → Matrix ι κ ℂ`（添字は `0, …, p-1`）、線型結合は `Fin p` の上の和。
  人手の `p = 0` の場合分け（`def_linear_combination`）は、Lean では空の和が `0` であることに含まれる。
- 人手の `δ^{q}_{j_0}`（`def_index_skipping_map`）は `skipIndex j₀`、人手の `u_{p+1} := x` は `Fin.snoc u x`、
  人手の二つの族をつないだ `v_t` は `Fin.append u w`。

必要十分版は `Ising2D/NecSuf/SubspacesBasesAndDimension.lean`、特殊化による導出は同じフォルダの
`SubspacesBasesAndDimensionFromNecSuf.lean`、`def_dimension` の次元と mathlib の `Module.finrank` の一致は
`DimensionAgreesWithFinrankFromNecSuf.lean`。各宣言の段のコメントの根拠名は人手の行の根拠のラベルである。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteSumOfMatrices
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Data.Matrix.Basic
import Mathlib.Algebra.Module.BigOperators
import Mathlib.Data.Nat.Find
import Mathlib.Data.Complex.Basic
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteDoubleSumOfMatricesInterchange
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumWithSingleNonzeroTerm
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumOfComplexZeros
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimZeroMatrixIsRightZeroOfMatMult
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesEntrywise
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimMatMultVectorDifference
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimIndexSkippingMapProperties
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.ConcreteFiniteMatrixArithmetic
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatColumnwise
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexOneIsMultiplicativeIdentity
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexMultiplicationIsAssociative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero

namespace Ising2D

open Finset Matrix

private theorem field_zero_mul (a : ℂ) : (0 : ℂ) * a = 0 := by
  rw [complex_numbers_form_a_field_mul_comm 0 a, complex_times_zero_is_zero a]

private theorem finite_sum_of_complex_zeros_any (n : ℕ) :
    ∑ _j : Fin n, (0 : ℂ) = 0 := by
  cases n with
  | zero => rfl
  | succ n => exact finite_sum_of_complex_zeros n

section Definitions

variable {ι κ : Type*}

/-- **`def_subspace`**: `O` を含み、和とスカラー倍で閉じた `Mat(m,n,ℂ)` の部分集合。 -/
structure IsSubspaceMat [Fintype ι] [Fintype κ] [Nonempty ι] [Nonempty κ]
    (U : Set (Matrix ι κ ℂ)) : Prop where
  zero_mem : (0 : Matrix ι κ ℂ) ∈ U
  add_mem : ∀ {A B : Matrix ι κ ℂ}, A ∈ U → B ∈ U → A + B ∈ U
  smul_mem : ∀ (a : ℂ) {A : Matrix ι κ ℂ}, A ∈ U → a • A ∈ U

/-- `def_linear_combination`: `Σ_{t=1}^{p} c_t u_t`（`p = 0` では `O`）。 -/
def matLinComb [Fintype ι] [Fintype κ] [Nonempty ι] [Nonempty κ]
    {p : ℕ} (c : Fin p → ℂ) (u : Fin p → Matrix ι κ ℂ) : Matrix ι κ ℂ :=
  ∑ t, c t • u t

variable [Fintype ι] [Fintype κ] [Nonempty ι] [Nonempty κ]

/-- `def_is_linear_combination`: `A` が族 `(u_1,…,u_p)` の線型結合であること。 -/
def MatIsLinComb (A : Matrix ι κ ℂ) {p : ℕ} (u : Fin p → Matrix ι κ ℂ) : Prop :=
  ∃ c : Fin p → ℂ, A = matLinComb c u

/-- 部分集合の元を張るという、基底の証明で使う補助条件。 -/
def MatSpans (U : Set (Matrix ι κ ℂ)) {p : ℕ} (u : Fin p → Matrix ι κ ℂ) : Prop :=
  (∀ t, u t ∈ U) ∧ ∀ A ∈ U, MatIsLinComb A u

/-- `def_spanning_family`: 部分空間 `U` を張る族。 -/
def MatSpansSubspace (U : Set (Matrix ι κ ℂ)) (_hU : IsSubspaceMat U)
    {p : ℕ} (u : Fin p → Matrix ι κ ℂ) : Prop :=
  MatSpans U u

/-- `def_linearly_independent`: 複素行列の族の線型独立性の定義。 -/
def MatLinIndep {p : ℕ} (u : Fin p → Matrix ι κ ℂ) : Prop :=
  ∀ c : Fin p → ℂ, matLinComb c u = 0 → ∀ t, c t = 0

/-- 基底の証明で使う、部分集合に対する補助条件。 -/
def MatIsBasis (U : Set (Matrix ι κ ℂ)) {p : ℕ} (u : Fin p → Matrix ι κ ℂ) : Prop :=
  MatSpans U u ∧ MatLinIndep u

/-- `def_basis`: 部分空間 `U` の基底。 -/
def MatIsBasisSubspace (U : Set (Matrix ι κ ℂ)) (hU : IsSubspaceMat U)
    {p : ℕ} (u : Fin p → Matrix ι κ ℂ) : Prop :=
  MatSpansSubspace U hU u ∧ MatLinIndep u

/-- 本文にブロックの無い補助（二つの部分空間の直和の定義）: `V = U ⊕ W`。 -/
def IsDirectSumOfTwoMat (Vs U W : Set (Matrix ι κ ℂ)) : Prop :=
  U ⊆ Vs ∧ W ⊆ Vs ∧ (∀ v ∈ Vs, ∃ u ∈ U, ∃ w ∈ W, v = u + w) ∧ ∀ x, x ∈ U → x ∈ W → x = 0

end Definitions

/-- `finite_sum_of_complex_numbers_times_complex_number`（複素数の有限和に複素数を右から掛ける分配）: `Σ_{j=1}^{m} (y_j w) = (Σ y_j) w`（人手の `m ≥ 1` は Lean の `m + 1`）。 -/
theorem finite_sum_of_complex_numbers_times_complex_number :
    ∀ (m : ℕ) (y : Fin (m + 1) → ℂ) (w : ℂ), ∑ j, y j * w = (∑ j, y j) * w
  | 0, y, w => by
    rw [Fin.sum_univ_one, Fin.sum_univ_one]                 -- `def_finite_sum_of_complex_numbers`（`m = 1`）
  | m + 1, y, w => by
    rw [Fin.sum_univ_castSucc, Fin.sum_univ_castSucc (f := y), -- `def_finite_sum_of_complex_numbers`
      finite_sum_of_complex_numbers_times_complex_number m (fun j => y j.castSucc) w,  -- 帰納法の仮定
      complex_numbers_form_a_field_add_mul]                   -- `complex_numbers_form_a_field` の分配律を右辺から左辺へ

/-- 長さ `0` の和も含めた `finite_sum_of_complex_numbers_times_complex_number`（消去の段の `p - 1` 個の和で使う）。 -/
theorem finite_sum_of_complex_numbers_times_complex_number' {m : ℕ} (y : Fin m → ℂ) (w : ℂ) :
    ∑ j, y j * w = (∑ j, y j) * w := by
  cases m with
  | zero =>
    rw [Finset.univ_eq_empty, Finset.sum_empty, Finset.sum_empty, complex_zero_times_is_zero]
  | succ m => exact finite_sum_of_complex_numbers_times_complex_number m y w

section MatrixSpace

variable {ι κ : Type*} [Fintype ι] [Fintype κ] [Nonempty ι] [Nonempty κ]

/-- `linear_combination_splits_off_last_term`: 線型結合から最後の項を分ける。 -/
theorem linear_combination_splits_off_last_term {p : ℕ} (c : Fin (p + 1) → ℂ) (u : Fin (p + 1) → Matrix ι κ ℂ) :
    matLinComb c u = matLinComb (fun t => c t.castSucc) (fun t => u t.castSucc) + c (Fin.last p) • u (Fin.last p) :=
  by
    cases p with
    | zero =>
        change (∑ t : Fin 1, c t • u t) = (0 : Matrix ι κ ℂ) + c (Fin.last 0) • u (Fin.last 0)
        rw [Fin.sum_univ_one]
        exact (zero_add_finite_matrix (c (Fin.last 0) • u (Fin.last 0))).symm -- `zero_matrix_plus_matrix`
    | succ p =>
        exact finset_sum_fin_matrix_succ _ _                    -- `def_finite_sum_of_matrices`

/-- 本文にブロックの無い補助（行列の和の結合律）（成分ごとの `ℂ` の和の結合律）。 -/
theorem matrix_sum_is_associative (A B C : Matrix ι κ ℂ) : (A + B) + C = A + (B + C) := by
  ext i k
  simp only [Matrix.add_apply]                               -- `def_matrix_sum`
  exact complex_numbers_form_a_field_add_assoc _ _ _  -- `complex_numbers_form_a_field` の和の結合律

/-- `linear_combination_splits_into_two_blocks`: `s` についての帰納法。 -/
theorem linear_combination_splits_into_two_blocks {r : ℕ} :
    ∀ (s : ℕ) (c : Fin (r + s) → ℂ) (v : Fin (r + s) → Matrix ι κ ℂ),
      matLinComb c v
        = matLinComb (fun t => c (Fin.castAdd s t)) (fun t => v (Fin.castAdd s t))
          + matLinComb (fun t => c (Fin.natAdd r t)) (fun t => v (Fin.natAdd r t))
  | 0, c, v => by
    simp only [matLinComb, Finset.univ_eq_empty, Finset.sum_empty, add_zero_finite_matrix] -- `matrix_plus_zero_matrix`・`def_linear_combination` の `p = 0`
    rfl
  | s + 1, c, v => by
    have h1 := linear_combination_splits_off_last_term (p := r + s) c v  -- `linear_combination_splits_off_last_term`（`p → r+s`）
    have h2 := linear_combination_splits_into_two_blocks s (fun t => c t.castSucc) (fun t => v t.castSucc) -- 帰納法の仮定
    have h3 := linear_combination_splits_off_last_term (fun t => c (Fin.natAdd r t)) (fun t => v (Fin.natAdd r t))
    refine h1.trans ?_
    rw [h2, matrix_sum_is_associative, h3]                    -- `matrix_sum_is_associative`・`linear_combination_splits_off_last_term` を右辺から左辺へ
    rfl

/-- 本文にブロックの無い補助（部分空間の元の線型結合が部分空間に留まること）（`p` についての帰納法）。 -/
theorem linear_combination_of_subspace_elements_stays_in_subspace {U : Set (Matrix ι κ ℂ)} (hU : IsSubspaceMat U) :
    ∀ {p : ℕ} (c : Fin p → ℂ) (u : Fin p → Matrix ι κ ℂ), (∀ t, u t ∈ U) → matLinComb c u ∈ U
  | 0, c, u, _ => by
    simpa [matLinComb] using hU.zero_mem                     -- `def_linear_combination` の `p = 0`・`def_subspace` (i)
  | p + 1, c, u, hu => by
    rw [linear_combination_splits_off_last_term]              -- `linear_combination_splits_off_last_term`
    exact hU.add_mem                                          -- `def_subspace` (ii)
      (linear_combination_of_subspace_elements_stays_in_subspace hU _ _ fun t => hu _)  -- 帰納法の仮定
      (hU.smul_mem _ (hu _))                                  -- `def_subspace` (iii)

/-- `linearly_independent_family_has_no_zero_element`（`c_t := δ_{ts}`）。 -/
theorem linearly_independent_family_has_no_zero_element {p : ℕ} {u : Fin p → Matrix ι κ ℂ}
    (hu : MatLinIndep u) (s : Fin p) : u s ≠ 0 := by
  intro hs
  have hsum : matLinComb (fun t => if t = s then (1 : ℂ) else 0) u = 0 := by
    unfold matLinComb
    calc
      (∑ t, (if t = s then (1 : ℂ) else 0) • u t) =
          (∑ _t : Fin p, (0 : Matrix ι κ ℂ)) := by
        refine Finset.sum_congr rfl fun t _ => ?_
        by_cases hts : t = s
        · rw [if_pos hts, hts, hs, smul_zero_finite_matrix] -- `scalar_multiple_of_zero_matrix`
        · rw [if_neg hts, zero_smul_finite_matrix]          -- `zero_scalar_multiple_is_zero_matrix`
      _ = 0 := sum_zero_finite_matrix                         -- `finite_sum_of_zero_matrices`
  have := hu _ hsum s                                        -- 線型独立性
  rw [if_pos rfl] at this
  have h_one_ne_zero : (1 : ℂ) ≠ 0 := by
    rw [complex_one_eq_ofReal_one, complex_ofReal_eq_mk,
      complex_zero_eq_ofReal_zero, complex_ofReal_eq_mk]      -- `inclusion_rr_to_cc` の座標表示
    intro h
    exact one_ne_zero ((complex_mk_eq_mk_iff 1 0 0 0).1 h).1  -- `ℝ` で `1 ≠ 0`
  exact h_one_ne_zero this

end MatrixSpace

/-- `homogeneous_linear_equations_with_more_unknowns_have_nonzero_solution`（`q` についての帰納法。
人手の `p` は Lean の `p' + 1`。`q = 0` の段の `δ` を置かない場合分けは、Lean では `Fin 0` の上の空の条件に含まれる）。 -/
theorem homogeneous_linear_equations_with_more_unknowns_have_nonzero_solution :
    ∀ (q p : ℕ), q < p → ∀ a : Fin p → Fin q → ℂ,
      ∃ c : Fin p → ℂ, (∃ i, c i ≠ 0) ∧ ∀ j, ∑ i, c i * a i j = 0
  | 0, p, hp, _ => by
    -- `q = 0`: `c_1 := 1_ℂ`、他は `0_ℂ`。式の条件は空
    refine ⟨fun i => if (i : ℕ) = 0 then 1 else 0, ⟨⟨0, hp⟩, ?_⟩, fun j => j.elim0⟩
    exact complex_numbers_form_a_field_chain_one_ne_zero
  | q + 1, p, hp, a => by
    obtain ⟨p', rfl⟩ : ∃ p', p = p' + 1 := ⟨p - 1, by omega⟩
    by_cases hcase : ∀ j, a (Fin.last p') j = 0
    · -- 場合 1
      refine ⟨Fin.snoc (α := fun _ => ℂ) (fun _ => 0) 1, ⟨Fin.last p', ?_⟩, fun j => ?_⟩
      · simpa only [Fin.snoc_last] using complex_numbers_form_a_field_chain_one_ne_zero
      · rw [Fin.sum_univ_castSucc]                            -- `def_finite_sum_of_complex_numbers`（`m → p-1`）
        simp only [Fin.snoc_castSucc, Fin.snoc_last, complex_zero_times_is_zero, -- `c_i` の置き方・`complex_zero_times_is_zero`
          finite_sum_of_complex_zeros_any, complex_zero_plus_is_original, complex_one_is_multiplicative_identity_left] -- `finite_sum_of_complex_zeros`・`complex_zero_plus_is_original`・`complex_one_is_multiplicative_identity`
        exact hcase j                                          -- 場合 1 の仮定
    · -- 場合 2
      push_neg at hcase
      obtain ⟨j₀, hj₀⟩ := hcase
      obtain ⟨α, _, hαa⟩ := complex_numbers_form_a_field_chain_exists_inv (a (Fin.last p') j₀) hj₀
        -- `complex_numbers_form_a_field` の乗法の逆元
      let τ : Fin (q + 1) → ℂ := fun j => -(α * a (Fin.last p') j)
      let g : Fin p' → Fin (q + 1) → ℂ := fun k j => a k.castSucc j + a k.castSucc j₀ * τ j
      have hg₀ : ∀ k, g k j₀ = 0 := fun k => by
        show a k.castSucc j₀ + a k.castSucc j₀ * (-(α * a (Fin.last p') j₀)) = 0
        rw [hαa,                                              -- `α a_{pj_0} = 1_ℂ`
          mul_neg_eq_neg_mul_complex,                   -- `complex_times_negation_is_negation_of_product_in_cc`
          complex_one_is_multiplicative_identity_right, -- `complex_one_is_multiplicative_identity`
          complex_numbers_form_a_field_add_neg]             -- `complex_numbers_form_a_field` の加法の逆元
      obtain ⟨c', ⟨k₀, hk₀⟩, hc'⟩ :=
        homogeneous_linear_equations_with_more_unknowns_have_nonzero_solution q p' (by omega)
          (fun k l => g k (skipIndex j₀ l))                   -- 帰納法の仮定（`b_{kl} := g_{k δ^{q}_{j_0}(l)}`）
      set S := ∑ k, c' k * a k.castSucc j₀ with hS
      refine ⟨Fin.snoc (α := fun _ => ℂ) c' (-(S * α)), ⟨k₀.castSucc, by simpa using hk₀⟩, fun j => ?_⟩
      have hchain : ∑ i, Fin.snoc (α := fun _ => ℂ) c' (-(S * α)) i * a i j = ∑ k, c' k * g k j := by
        rw [Fin.sum_univ_castSucc]                            -- `def_finite_sum_of_complex_numbers`（`m → p-1`）
        simp only [Fin.snoc_castSucc, Fin.snoc_last]          -- `c_i` の置き方
        rw [neg_mul_eq_neg_mul_complex,                       -- `negation_times_complex_is_negation_of_product_in_cc`
          complex_multiplication_is_associative,       -- `complex_multiplication_is_associative`
          ← mul_neg_eq_neg_mul_complex]                -- `complex_times_negation_is_negation_of_product_in_cc` を右辺から左辺へ
        show _ + S * τ j = _                                  -- `τ_j` の置き方
        rw [hS, ← finite_sum_of_complex_numbers_times_complex_number' (fun k => c' k * a k.castSucc j₀) (τ j),
          ← finite_sum_of_complex_sums p' _ _]                -- `finite_sum_of_complex_sums` を右辺から左辺へ
        refine Finset.sum_congr rfl fun k _ => ?_
        rw [complex_multiplication_is_associative, ← complex_numbers_form_a_field_mul_add]
                                                               -- `complex_multiplication_is_associative`・分配律
      rw [hchain]
      by_cases hj : j = j₀
      · subst hj
        simp only [hg₀, complex_times_zero_is_zero, finite_sum_of_complex_zeros_any]  -- `g_{kj_0} = 0`・`complex_times_zero_is_zero`・`finite_sum_of_complex_zeros`
      · cases q with
        | zero => exact False.elim (hj (by fin_cases j; fin_cases j₀; rfl))
        | succ q =>
          obtain ⟨l, rfl⟩ := skipIndex_reaches_every_other_index j₀ j hj -- `index_skipping_map_reaches_every_other_index`
          exact hc' l                                         -- `c'` の取り方

section MatrixSpace2

variable {ι κ : Type*} [Fintype ι] [Fintype κ] [Nonempty ι] [Nonempty κ]

/-- `linearly_independent_family_is_no_longer_than_spanning_family`（人手の `q ≥ 1`。Lean の証明はこれを使わない）。 -/
theorem linearly_independent_family_is_no_longer_than_spanning_family {p q : ℕ} (_hq : 1 ≤ q)
    (u : Fin p → Matrix ι κ ℂ) (w : Fin q → Matrix ι κ ℂ) (hu : ∀ i, MatIsLinComb (u i) w)
    (hind : MatLinIndep u) : p ≤ q := by
  by_contra hpq
  push_neg at hpq
  choose a ha using hu                                        -- `u_i = Σ_j a_{ij} w_j`
  obtain ⟨c, ⟨i₀, hi₀⟩, hc⟩ :=
    homogeneous_linear_equations_with_more_unknowns_have_nonzero_solution q p hpq a
  apply hi₀
  refine hind c ?_ i₀
  calc matLinComb c u
      = ∑ i, c i • ∑ j, a i j • w j := by
        unfold matLinComb; refine Finset.sum_congr rfl fun i _ => ?_; rw [ha i]; rfl   -- `u_i` の表示
    _ = ∑ i, ∑ j, c i • (a i j • w j) := by
      refine Finset.sum_congr rfl fun i _ => ?_
      obtain ⟨r, rfl⟩ : ∃ r, q = r + 1 := ⟨q - 1, by omega⟩
      exact (finite_sum_smul_finite_matrix_nonempty r (c i) (fun j => a i j • w j)).symm -- `finite_sum_of_scalar_multiples`
    _ = ∑ i, ∑ j, (c i * a i j) • w j := by
      refine Finset.sum_congr rfl fun i _ => Finset.sum_congr rfl fun j _ => ?_
      exact smul_smul_finite_matrix (c i) (a i j) (w j) -- `scalar_multiple_is_associative`
    _ = ∑ j, ∑ i, (c i * a i j) • w j :=
      finite_double_sum_of_matrices_interchange (fun i j => (c i * a i j) • w j) -- `finite_double_sum_of_matrices_interchange`
    _ = ∑ j, (∑ i, c i * a i j) • w j := by
      refine Finset.sum_congr rfl fun j _ => ?_
      exact sum_smul_one_finite_matrix (fun i => c i * a i j) (w j) -- `finite_sum_of_scalar_multiples_of_one_matrix`
    _ = ∑ j, (0 : ℂ) • w j := by simp only [hc]                                        -- `c` の取り方
    _ = 0 := by simp only [zero_smul_finite_matrix, sum_zero_finite_matrix] -- `zero_scalar_multiple_is_zero_matrix`・`finite_sum_of_zero_matrices`

/-- 基底長の一意性で、空の族が張る空間の線型独立な族も空であること。 -/
theorem linearly_independent_family_is_no_longer_than_spanning_family_of_zero {p : ℕ}
    (u : Fin p → Matrix ι κ ℂ) (w : Fin 0 → Matrix ι κ ℂ) (hu : ∀ i, MatIsLinComb (u i) w)
    (hind : MatLinIndep u) : p = 0 := by
  by_contra hp
  obtain ⟨c, hc⟩ := hu ⟨0, Nat.pos_of_ne_zero hp⟩
  have h0 : u ⟨0, Nat.pos_of_ne_zero hp⟩ = 0 := by rw [hc]; simp [matLinComb]
  exact linearly_independent_family_has_no_zero_element hind _ h0

/-- `extending_independent_family_by_element_outside_span`: `u_{p+1} := x`。 -/
theorem extending_independent_family_by_element_outside_span {p : ℕ} {u : Fin p → Matrix ι κ ℂ}
    {x : Matrix ι κ ℂ} (hu : MatLinIndep u) (hx : ¬ MatIsLinComb x u) :
    MatLinIndep (Fin.snoc (α := fun _ => Matrix ι κ ℂ) u x) := by
  intro c hc
  rw [linear_combination_splits_off_last_term] at hc          -- `linear_combination_splits_off_last_term`
  simp only [Fin.snoc_castSucc, Fin.snoc_last] at hc
  set L := matLinComb (fun t => c t.castSucc) u with hL
  have hneg : c (Fin.last p) • x = -L := by
    apply eq_neg_of_add_eq_zero_finite_matrix -- `matrix_equals_negation_if_sum_is_zero`
    calc
      c (Fin.last p) • x + L = L + c (Fin.last p) • x :=
        add_comm_finite_matrix _ _           -- `matrix_sum_is_commutative`
      _ = 0 := hc
  -- Step 1: `c_{p+1} = 0_ℂ`
  have hlast : c (Fin.last p) = 0 := by
    by_contra hne
    apply hx
    obtain ⟨β, _, hβ⟩ := complex_numbers_form_a_field_chain_exists_inv (c (Fin.last p)) hne
    refine ⟨fun t => -β * c t.castSucc, ?_⟩
    calc x = (1 : ℂ) • x := (one_smul_finite_matrix x).symm   -- `scalar_multiple_by_one`
      _ = (β * c (Fin.last p)) • x := by rw [hβ]  -- `complex_numbers_form_a_field` の乗法逆元
      _ = β • (c (Fin.last p) • x) := (smul_smul_finite_matrix β (c (Fin.last p)) x).symm -- `scalar_multiple_is_associative`
      _ = β • (-L) := by rw [hneg]                            -- `c_{p+1}x = -L`
      _ = β • ((-1 : ℂ) • L) := by rw [neg_one_smul_finite_matrix] -- `negation_is_scalar_multiple_by_minus_one`（`A → L`）
      _ = (β * (-1 : ℂ)) • L := smul_smul_finite_matrix β (-1) L -- `scalar_multiple_is_associative`
      _ = (-(β * 1)) • L := by rw [mul_neg_eq_neg_mul_complex β 1] -- `complex_times_negation_is_negation_of_product_in_cc`
      _ = (-β) • L := by rw [complex_one_is_multiplicative_identity_right β] -- `complex_one_is_multiplicative_identity`
      _ = matLinComb (fun t => -β * c t.castSucc) u := by
        rw [hL]; unfold matLinComb
        rw [← finite_sum_smul_finite_matrix]                  -- `finite_sum_of_scalar_multiples`
        exact Finset.sum_congr rfl fun t _ => smul_smul_finite_matrix (-β) (c t.castSucc) (u t) -- `scalar_multiple_is_associative`
  -- Step 2: `t ≤ p` の係数
  have hL0 : L = 0 := by rw [hlast, zero_smul_finite_matrix, add_zero_finite_matrix] at hc; exact hc
  intro t
  refine Fin.lastCases ?_ (fun t => ?_) t
  · exact hlast
  · exact hu _ hL0 t

end MatrixSpace2

section MatrixUnits

variable {ι κ : Type*} [DecidableEq ι] [DecidableEq κ]

/-- `def_matrix_unit`: `(E^{(m,n)}_{ij})_{kl} := δ_{ik} δ_{jl}`。 -/
def matUnit [Fintype ι] [Fintype κ] [Nonempty ι] [Nonempty κ]
    (i : ι) (j : κ) : Matrix ι κ ℂ :=
  Matrix.of fun k l => (if i = k then (1 : ℂ) else 0) * (if j = l then (1 : ℂ) else 0)

variable [Fintype ι] [Fintype κ] [Nonempty ι] [Nonempty κ]

/-- `matrix_units_form_basis` の Step 1 の式 (C): `(Σ_t b_t F_t)_{kl} = b_{π^{-1}(k,l)}`。 -/
theorem matUnit_linComb_apply {N : ℕ} (π : Fin N ≃ ι × κ) (b : Fin N → ℂ) (k : ι) (l : κ) :
    matLinComb b (fun t => matUnit (π t).1 (π t).2) k l = b (π.symm (k, l)) := by
  unfold matLinComb
  rw [finite_sum_of_matrices_entrywise_fintype]               -- `finite_sum_of_matrices_entrywise`
  simp only [Matrix.smul_apply, matUnit, Matrix.of_apply, smul_eq_mul]  -- `def_matrix_scalar_multiple`
  have hz : ∀ t, t ≠ π.symm (k, l) →
      b t * ((if (π t).1 = k then (1 : ℂ) else 0) * (if (π t).2 = l then (1 : ℂ) else 0)) = 0 := by
    intro t ht
    have hne : π t ≠ (k, l) := fun h => ht (by rw [← h, Equiv.symm_apply_apply])
    by_cases h1 : (π t).1 = k
    · have h2 : (π t).2 ≠ l := fun h2 => hne (Prod.ext h1 h2)
      rw [if_neg h2,                                          -- `δ_{π_2(t)l} = 0_ℂ`（`def_kronecker_delta`）
        complex_times_zero_is_zero,                           -- `δ_{π_1(t)k} 0_ℂ = 0_ℂ`（`complex_times_zero_is_zero`）
        complex_times_zero_is_zero]                           -- `b_t 0_ℂ = 0_ℂ`（`complex_times_zero_is_zero`）
    · rw [if_neg h1,                                          -- `δ_{π_1(t)k} = 0_ℂ`（`def_kronecker_delta`）
        field_zero_mul,                           -- `0_ℂ δ_{π_2(t)l} = 0_ℂ`（`complex_numbers_form_a_field` の交換律・`complex_times_zero_is_zero`）
        complex_times_zero_is_zero]                           -- `b_t 0_ℂ = 0_ℂ`（`complex_times_zero_is_zero`）
  rw [finite_sum_with_single_nonzero_term_fintype _ (π.symm (k, l)) hz]
  simp only [Equiv.apply_symm_apply, ↓reduceIte]          -- `π(t_0) = (k, l)`・`δ_{kk} δ_{ll} = 1_ℂ 1_ℂ`
  rw [complex_numbers_form_a_field_mul_one,
    complex_numbers_form_a_field_mul_one]                  -- `complex_numbers_form_a_field` を二回

/-- `matrix_units_form_basis`: どの全単射 `π : {1,…,N} → {1,…,m}×{1,…,n}` で並べても基底。 -/
theorem matrix_units_form_basis {N : ℕ} (π : Fin N ≃ ι × κ) :
    MatIsBasis (Set.univ : Set (Matrix ι κ ℂ)) (fun t => matUnit (π t).1 (π t).2) := by
  refine ⟨⟨fun _ => trivial, fun A _ => ⟨fun t => A (π t).1 (π t).2, ?_⟩⟩, fun c hc t₀ => ?_⟩
  · -- Step 2（張る）
    ext k l
    rw [matUnit_linComb_apply]                                -- (C)
    simp
  · -- Step 3（線型独立）
    have := matUnit_linComb_apply π c (π t₀).1 (π t₀).2       -- (C)
    rw [hc] at this                                           -- 仮定
    simpa using this.symm                                     -- `def_zero_matrix`

/-- 行列単位の族は全体を張る（`subspace_has_basis` の Step 2・`linearly_independent_family_of_n_vectors_is_basis` で使う形）。 -/
theorem matUnit_spans (A : Matrix ι κ ℂ) :
    MatIsLinComb A (fun t => matUnit ((Fintype.equivFin (ι × κ)).symm t).1 ((Fintype.equivFin (ι × κ)).symm t).2) :=
  (matrix_units_form_basis (Fintype.equivFin (ι × κ)).symm).1.2 A trivial

end MatrixUnits

section BasisExistence

variable {ι κ : Type*} [Fintype ι] [Fintype κ] [Nonempty ι] [Nonempty κ]

/-- `subspace_has_basis`: 部分空間が基底を持つ（人手の `N := mn` は `Fintype.card (ι × κ)`）。 -/
theorem subspace_has_basis (U : Set (Matrix ι κ ℂ)) (hU : IsSubspaceMat U) :
    ∃ p, p ≤ Fintype.card ι * Fintype.card κ ∧ ∃ u : Fin p → Matrix ι κ ℂ,
      MatIsBasisSubspace U hU u := by
  classical
  have hN : Fintype.card (ι × κ) = Fintype.card ι * Fintype.card κ := Fintype.card_prod ι κ
  let S : ℕ → Prop := fun p => ∃ u : Fin p → Matrix ι κ ℂ, (∀ t, u t ∈ U) ∧ MatLinIndep u
  -- Step 1: `0 ∈ 𝒮`（元を持たない族は線型独立）
  have h0 : S 0 := ⟨Fin.elim0, fun t => t.elim0, fun _ _ t => t.elim0⟩
  -- Step 2: `p ∈ 𝒮 ⇒ p ≤ N`（`matrix_units_form_basis` と `linearly_independent_family_is_no_longer_than_spanning_family`）
  have hle : ∀ p, S p → p ≤ Fintype.card (ι × κ) := fun p ⟨u, _, hind⟩ => by
    have hq : 1 ≤ Fintype.card (ι × κ) := Fintype.card_pos_iff.mpr inferInstance
    exact linearly_independent_family_is_no_longer_than_spanning_family hq u _ (fun i => matUnit_spans (u i)) hind
  -- Step 3: 最大元 `p₀` と、その族が張ること
  set p₀ := Nat.findGreatest S (Fintype.card (ι × κ))
  obtain ⟨u, huU, hind⟩ : S p₀ := Nat.findGreatest_spec (Nat.zero_le _) h0
  refine ⟨p₀, hN ▸ Nat.findGreatest_le _, u, ⟨huU, fun x hxU => ?_⟩, hind⟩
  by_contra hx
  have hS : S (p₀ + 1) :=
    ⟨Fin.snoc (α := fun _ => Matrix ι κ ℂ) u x,
      fun t => Fin.lastCases (by simpa using hxU) (fun t => by simpa using huU t) t,
      extending_independent_family_by_element_outside_span hind hx⟩   -- `extending_independent_family_by_element_outside_span`
  exact Nat.findGreatest_is_greatest (Nat.lt_succ_self p₀) (hle _ hS) hS

/-- `bases_of_subspace_have_same_number_of_elements`: 同じ部分空間の二つの基底の元数は等しい。 -/
theorem bases_of_subspace_have_same_number_of_elements {U : Set (Matrix ι κ ℂ)} (_hU : IsSubspaceMat U)
    {p q : ℕ} {u : Fin p → Matrix ι κ ℂ} {w : Fin q → Matrix ι κ ℂ}
    (hu : MatIsBasis U u) (hw : MatIsBasis U w) : p = q := by
  rcases Nat.eq_zero_or_pos q with hq | hq
  · subst hq
    exact (linearly_independent_family_is_no_longer_than_spanning_family_of_zero u w
      (fun s => hw.1.2 _ (hu.1.1 s)) hu.2).trans rfl
  rcases Nat.eq_zero_or_pos p with hp | hp
  · subst hp
    exact (linearly_independent_family_is_no_longer_than_spanning_family_of_zero w u
      (fun s => hu.1.2 _ (hw.1.1 s)) hw.2).symm
  exact le_antisymm
    (linearly_independent_family_is_no_longer_than_spanning_family hq u w (fun s => hw.1.2 _ (hu.1.1 s)) hu.2)
    (linearly_independent_family_is_no_longer_than_spanning_family hp w u (fun s => hu.1.2 _ (hw.1.1 s)) hw.2)

/-- `def_dimension`: 基底の元の個数。存在は `subspace_has_basis`、一意性は
`bases_of_subspace_have_same_number_of_elements` による。 -/
noncomputable def matDim (U : Set (Matrix ι κ ℂ)) (hU : IsSubspaceMat U) : ℕ :=
  Classical.choose (subspace_has_basis U hU)

/-- `def_dimension` の一意性: どの基底の元数も次元に等しい。 -/
theorem matDim_eq_of_isBasis {U : Set (Matrix ι κ ℂ)} (hU : IsSubspaceMat U)
    {p : ℕ} {u : Fin p → Matrix ι κ ℂ} (hu : MatIsBasis U u) : matDim U hU = p := by
  obtain ⟨w, hw⟩ := (Classical.choose_spec (subspace_has_basis U hU)).2
  exact bases_of_subspace_have_same_number_of_elements hU hw hu

/-- `def_dimension` で選ぶ基底は、基底長一意性で `matDim` 個の元を持つ。 -/
theorem matDim_spec (U : Set (Matrix ι κ ℂ)) (hU : IsSubspaceMat U) :
    ∃ u : Fin (matDim U hU) → Matrix ι κ ℂ, MatIsBasis U u := by
  obtain ⟨p, _, u, hu⟩ := subspace_has_basis U hU
  rw [matDim_eq_of_isBasis hU hu]
  exact ⟨u, hu⟩

end BasisExistence

section ImageKernel

variable {ι κ : Type*} [Fintype ι] [Fintype κ] [Nonempty ι] [Nonempty κ]

private theorem image_kernel_mul_zero_fintype {α β γ : Type*}
    [Fintype α] [Fintype β] [Fintype γ] (A : Matrix α β ℂ) :
    A * (0 : Matrix β γ ℂ) = 0 := by
  let ea : α ≃ Fin (Fintype.card α) := Fintype.equivFin α
  let eb : β ≃ Fin (Fintype.card β) := Fintype.equivFin β
  let ec : γ ≃ Fin (Fintype.card γ) := Fintype.equivFin γ
  apply (Matrix.reindex ea ec).injective
  have h := matrix_mul_zero_matrix (Matrix.reindex ea eb A) (p := Fintype.card γ)
  have hm (X : Matrix β γ ℂ) :
      Matrix.reindex ea ec (A * X) = Matrix.reindex ea eb A * Matrix.reindex eb ec X :=
    (Matrix.submatrix_mul_equiv A X ea.symm eb.symm ec.symm).symm
  have hz : Matrix.reindex eb ec (0 : Matrix β γ ℂ) = 0 := by ext i j; rfl
  have hz' : Matrix.reindex ea ec (0 : Matrix α γ ℂ) = 0 := by ext i j; rfl
  calc Matrix.reindex ea ec (A * (0 : Matrix β γ ℂ))
      = Matrix.reindex ea eb A * Matrix.reindex eb ec 0 := hm 0
    _ = Matrix.reindex ea eb A * (0 : Matrix (Fin (Fintype.card β)) (Fin (Fintype.card γ)) ℂ) := by rw [hz]
    _ = (0 : Matrix (Fin (Fintype.card α)) (Fin (Fintype.card γ)) ℂ) := h
    _ = Matrix.reindex ea ec (0 : Matrix α γ ℂ) := hz'.symm

private theorem image_kernel_mul_add_fintype {α β γ : Type*}
    [Fintype α] [Fintype β] [Fintype γ]
    (A : Matrix α β ℂ) (B C : Matrix β γ ℂ) :
    A * (B + C) = A * B + A * C := by
  let ea : α ≃ Fin (Fintype.card α) := Fintype.equivFin α
  let eb : β ≃ Fin (Fintype.card β) := Fintype.equivFin β
  let ec : γ ≃ Fin (Fintype.card γ) := Fintype.equivFin γ
  apply (Matrix.reindex ea ec).injective
  have h := mul_add_matrix (Matrix.reindex ea eb A) (Matrix.reindex eb ec B)
    (Matrix.reindex eb ec C)
  have hm (X : Matrix β γ ℂ) :
      Matrix.reindex ea ec (A * X) = Matrix.reindex ea eb A * Matrix.reindex eb ec X :=
    (Matrix.submatrix_mul_equiv A X ea.symm eb.symm ec.symm).symm
  have ha (X Y : Matrix β γ ℂ) :
      Matrix.reindex eb ec (X + Y) = Matrix.reindex eb ec X + Matrix.reindex eb ec Y := by
    ext i j; rfl
  have ha' (X Y : Matrix α γ ℂ) :
      Matrix.reindex ea ec (X + Y) = Matrix.reindex ea ec X + Matrix.reindex ea ec Y := by
    ext i j; rfl
  calc Matrix.reindex ea ec (A * (B + C))
      = Matrix.reindex ea eb A * Matrix.reindex eb ec (B + C) := hm _
    _ = Matrix.reindex ea eb A * (Matrix.reindex eb ec B + Matrix.reindex eb ec C) := by rw [ha]
    _ = Matrix.reindex ea eb A * Matrix.reindex eb ec B +
        Matrix.reindex ea eb A * Matrix.reindex eb ec C := h
    _ = Matrix.reindex ea ec (A * B + A * C) := by rw [ha', hm, hm]

private theorem image_kernel_mul_smul_fintype {α β γ : Type*}
    [Fintype α] [Fintype β] [Fintype γ]
    (a : ℂ) (A : Matrix α β ℂ) (B : Matrix β γ ℂ) :
    A * (a • B) = a • (A * B) := by
  let ea : α ≃ Fin (Fintype.card α) := Fintype.equivFin α
  let eb : β ≃ Fin (Fintype.card β) := Fintype.equivFin β
  let ec : γ ≃ Fin (Fintype.card γ) := Fintype.equivFin γ
  apply (Matrix.reindex ea ec).injective
  have h := mul_smul_matrix a (Matrix.reindex ea eb A) (Matrix.reindex eb ec B)
  have hm (X : Matrix β γ ℂ) :
      Matrix.reindex ea ec (A * X) = Matrix.reindex ea eb A * Matrix.reindex eb ec X :=
    (Matrix.submatrix_mul_equiv A X ea.symm eb.symm ec.symm).symm
  have hs (X : Matrix β γ ℂ) :
      Matrix.reindex eb ec (a • X) = a • Matrix.reindex eb ec X := by ext i j; rfl
  have hs' (X : Matrix α γ ℂ) :
      Matrix.reindex ea ec (a • X) = a • Matrix.reindex ea ec X := by ext i j; rfl
  calc Matrix.reindex ea ec (A * (a • B))
      = Matrix.reindex ea eb A * Matrix.reindex eb ec (a • B) := hm _
    _ = Matrix.reindex ea eb A * (a • Matrix.reindex eb ec B) := by rw [hs]
    _ = a • (Matrix.reindex ea eb A * Matrix.reindex eb ec B) := h
    _ = Matrix.reindex ea ec (a • (A * B)) := by rw [hs', hm]

/-- `image_and_kernel_are_subspaces` の像の側: `im Q := {Qx | x ∈ ℂ^n}` は `ℂ^m` の部分空間。 -/
theorem image_of_matrix_is_subspace (Q : Matrix ι κ ℂ) :
    IsSubspaceMat {y : Matrix ι (Fin 1) ℂ | ∃ x : Matrix κ (Fin 1) ℂ, y = Q * x} where
  zero_mem := ⟨0, (image_kernel_mul_zero_fintype Q).symm⟩
  add_mem := by
    rintro _ _ ⟨x, rfl⟩ ⟨y, rfl⟩
    exact ⟨x + y, (image_kernel_mul_add_fintype Q x y).symm⟩
  smul_mem := by
    rintro a _ ⟨x, rfl⟩
    exact ⟨a • x, (image_kernel_mul_smul_fintype a Q x).symm⟩

/-- `image_and_kernel_are_subspaces` の核の側: `{x | Qx = O}` は `ℂ^n` の部分空間。 -/
theorem kernel_of_matrix_is_subspace (Q : Matrix ι κ ℂ) :
    IsSubspaceMat {x : Matrix κ (Fin 1) ℂ | Q * x = 0} where
  zero_mem := image_kernel_mul_zero_fintype Q
  add_mem := by
    intro x y hx hy
    show Q * (x + y) = 0
    rw [image_kernel_mul_add_fintype, hx, hy, add_zero_finite_matrix]
  smul_mem := by
    intro a x hx
    show Q * (a • x) = 0
    rw [image_kernel_mul_smul_fintype, hx, smul_zero_finite_matrix]

/-- 本文にブロックの無い補助（固有値の方程式の解の集合が部分空間であること）: `E_λ(A) := {x | Ax = λx}` は `ℂ^n` の部分空間。 -/
theorem eigenvalue_equation_solution_set_is_subspace (A : Matrix κ κ ℂ) (lam : ℂ) :
    IsSubspaceMat {x : Matrix κ (Fin 1) ℂ | A * x = lam • x} where
  zero_mem := by
    show A * 0 = lam • (0 : Matrix κ (Fin 1) ℂ)
    rw [image_kernel_mul_zero_fintype, smul_zero_finite_matrix]                    -- `zero_matrix_is_right_zero_of_mat_mult`・`scalar_multiple_of_zero_matrix`
  add_mem := by
    intro x y hx hy
    show A * (x + y) = lam • (x + y)
    rw [image_kernel_mul_add_fintype, hx, hy, smul_add_finite_matrix]                 -- `mat_mult_distributes_over_sum_in_right_factor`・`scalar_multiple_distributes_over_matrix_sum`
  smul_mem := by
    intro a x hx
    show A * (a • x) = lam • (a • x)
    rw [image_kernel_mul_smul_fintype, hx,                                  -- `scalar_multiple_factors_out_of_right_factor`
      smul_smul_finite_matrix, complex_numbers_form_a_field_mul_comm, ← smul_smul_finite_matrix]  -- `scalar_multiple_is_associative`・`complex_numbers_form_a_field` の積の交換律

end ImageKernel

section DirectSum

variable {ι κ : Type*} [Fintype ι] [Fintype κ] [Nonempty ι] [Nonempty κ]

/-- `bases_of_direct_sum_form_basis`: つないだ族は `Fin.append u w`。 -/
theorem concatenated_bases_of_direct_sum_form_basis {Vs U W : Set (Matrix ι κ ℂ)}
    (hU : IsSubspaceMat U) (hW : IsSubspaceMat W) (hds : IsDirectSumOfTwoMat Vs U W)
    {r s : ℕ} {u : Fin r → Matrix ι κ ℂ} {w : Fin s → Matrix ι κ ℂ} (hu : MatIsBasis U u) (hw : MatIsBasis W w) :
    MatIsBasis Vs (Fin.append u w) := by
  obtain ⟨hUV, hWV, hsum, hcap⟩ := hds
  refine ⟨⟨fun t => ?_, fun x hx => ?_⟩, fun c hc => ?_⟩
  · refine Fin.addCases (fun t => ?_) (fun t => ?_) t        -- `U ⊆ V`、`W ⊆ V`
    · rw [Fin.append_left]; exact hUV (hu.1.1 t)
    · rw [Fin.append_right]; exact hWV (hw.1.1 t)
  · -- Step 1（張る）
    obtain ⟨y, hy, z, hz, rfl⟩ := hsum x hx                    -- `def_direct_sum_of_two_subspaces` (i)
    obtain ⟨a, rfl⟩ := hu.1.2 y hy
    obtain ⟨b, rfl⟩ := hw.1.2 z hz
    refine ⟨Fin.append a b, ?_⟩
    rw [linear_combination_splits_into_two_blocks]            -- `linear_combination_splits_into_two_blocks`
    simp only [Fin.append_left, Fin.append_right]             -- `c_t`・`v_t` の置き方
  · -- Step 2（線型独立）
    rw [linear_combination_splits_into_two_blocks] at hc      -- `linear_combination_splits_into_two_blocks` を右辺から左辺へ
    simp only [Fin.append_left, Fin.append_right] at hc
    set y := matLinComb (fun t => c (Fin.castAdd s t)) u
    set z := matLinComb (fun t => c (Fin.natAdd r t)) w
    have hyU : y ∈ U := linear_combination_of_subspace_elements_stays_in_subspace hU _ _ hu.1.1
    have hzW : z ∈ W := linear_combination_of_subspace_elements_stays_in_subspace hW _ _ hw.1.1
    have hyneg : y = (-1 : ℂ) • z := by
      calc
        y = -z := eq_neg_of_add_eq_zero_finite_matrix y z hc -- `matrix_equals_negation_if_sum_is_zero`
        _ = (-1 : ℂ) • z := (neg_one_smul_finite_matrix z).symm -- `negation_is_scalar_multiple_by_minus_one`
    have hy0 : y = 0 := hcap y hyU (hyneg ▸ hW.smul_mem (-1) hzW)  -- `def_subspace` (iii)・`def_direct_sum_of_two_subspaces` (ii)
    have hz0 : z = 0 := by
      rw [hy0, zero_add_finite_matrix z] at hc                  -- `zero_matrix_plus_matrix`
      exact hc
    intro t
    refine Fin.addCases (fun t => ?_) (fun t => ?_) t
    · exact hu.2 _ hy0 t
    · exact hw.2 _ hz0 t

end DirectSum

private theorem basis_mat_mult_associative_fintype {α β γ δ : Type*}
    [Fintype α] [Fintype β] [Fintype γ] [Fintype δ]
    (A : Matrix α β ℂ) (B : Matrix β γ ℂ) (C : Matrix γ δ ℂ) :
    (A * B) * C = A * (B * C) := by
  let ea : α ≃ Fin (Fintype.card α) := Fintype.equivFin α
  let eb : β ≃ Fin (Fintype.card β) := Fintype.equivFin β
  let ec : γ ≃ Fin (Fintype.card γ) := Fintype.equivFin γ
  let ed : δ ≃ Fin (Fintype.card δ) := Fintype.equivFin δ
  apply (Matrix.reindex ea ed).injective
  have h := mat_mult_associative (Matrix.reindex ea eb A) (Matrix.reindex eb ec B)
    (Matrix.reindex ec ed C)
  simpa only [Matrix.reindex_apply, Matrix.submatrix_mul_equiv] using h

private theorem basis_identity_matrix_mul_fintype {α β : Type*}
    [Fintype α] [Fintype β] [DecidableEq α] (A : Matrix α β ℂ) :
    (1 : Matrix α α ℂ) * A = A := by
  classical
  let ea : α ≃ Fin (Fintype.card α) := Fintype.equivFin α
  let eb : β ≃ Fin (Fintype.card β) := Fintype.equivFin β
  apply (Matrix.reindex ea eb).injective
  have h := identity_matrix_mul (Matrix.reindex ea eb A)
  calc Matrix.reindex ea eb ((1 : Matrix α α ℂ) * A)
      = Matrix.reindex ea ea (1 : Matrix α α ℂ) * Matrix.reindex ea eb A := by
          exact (Matrix.submatrix_mul_equiv (1 : Matrix α α ℂ) A
            ea.symm ea.symm eb.symm).symm
    _ = (1 : Matrix (Fin (Fintype.card α)) (Fin (Fintype.card α)) ℂ) *
        Matrix.reindex ea eb A := by rw [Matrix.reindex_apply, Matrix.submatrix_one_equiv]
    _ = Matrix.reindex ea eb A := h

private theorem basis_matrix_sub_eq_zero_iff {α β : Type*} [Fintype α] [Fintype β]
    (A B : Matrix α β ℂ) : A - B = 0 ↔ A = B := by
  let ea : α ≃ Fin (Fintype.card α) := Fintype.equivFin α
  let eb : β ≃ Fin (Fintype.card β) := Fintype.equivFin β
  have hsub (X Y : Matrix α β ℂ) :
      Matrix.reindex ea eb (X - Y) =
        Matrix.reindex ea eb X - Matrix.reindex ea eb Y := by
    ext i j
    rfl
  have hz : Matrix.reindex ea eb (0 : Matrix α β ℂ) = 0 := by
    ext i j
    rfl
  constructor
  · intro h
    apply (Matrix.reindex ea eb).injective
    apply (matrix_sub_eq_zero_iff _ _).mp
    have hr := congrArg (Matrix.reindex ea eb) h
    simpa only [hsub, hz] using hr
  · intro h
    rw [h]
    apply (Matrix.reindex ea eb).injective
    have hr := (matrix_sub_eq_zero_iff
      (Matrix.reindex ea eb B) (Matrix.reindex ea eb B)).mpr rfl
    simpa only [hsub, hz] using hr

/-- `matrix_of_basis_columns_has_inverse`: 基底 `v_1, …, v_N` を列に並べた `P` は両側逆行列を持つ。
数ベクトルの添字は一般の有限型 `n`、基底の番号は `Fin N` に取る（`trace_of_idempotent` の Step 3 で、数ベクトルの添字が `Conf M` の行列と、
`im Q`・`ker Q` の基底をつないだ番号 `Fin (r + s)` へ当てるため。`N` が `n` の元の個数に等しいことは使わず、仮定もしない）。
添字が一般の有限型 `n` の箇所では、`Fin` 添字の具体補題を付け替えて使う。
複素係数の積の交換律と単位元は `complex_numbers_form_a_field` から取る。 -/
theorem matrix_of_basis_columns_has_inverse {n : Type*} [Fintype n] [Nonempty n] [DecidableEq n] {N : ℕ}
    (v : Fin N → Matrix n (Fin 1) ℂ) (hv : MatIsBasis Set.univ v) :
    ∃ P' : Matrix (Fin N) n ℂ,
      P' * Matrix.of (fun i j => v j i 0) = 1 ∧ Matrix.of (fun i j => v j i 0) * P' = 1 := by
  set P : Matrix n (Fin N) ℂ := Matrix.of fun i j => v j i 0 with hP
  -- 準備 (L): `P y = Σ_j y_j v_j`
  have hL : ∀ y : Matrix (Fin N) (Fin 1) ℂ, P * y = matLinComb (fun j => y j 0) v := by
    intro y; ext i z
    have hz : z = 0 := Subsingleton.elim _ _
    subst hz
    unfold matLinComb
    rw [Matrix.mul_apply, finite_sum_of_matrices_entrywise_fintype]
      -- `mat_mult`・`finite_sum_of_matrices_entrywise`
    refine Finset.sum_congr rfl fun j _ => ?_
    rw [hP, Matrix.of_apply, Matrix.smul_apply, smul_eq_mul, complex_numbers_form_a_field_mul_comm]
      -- `def_column_matrix` の成分・`complex_numbers_form_a_field` の積の交換律・`def_matrix_scalar_multiple`
  -- 標準基底 `e_k`（`(e_k)_i = δ_{ik}`、`k ∈ n`）
  let e : n → Matrix n (Fin 1) ℂ := fun k => Matrix.of fun i _ => if k = i then 1 else 0
  -- Step 1: `PC = I`
  choose cc hcc using fun k => hv.1.2 (e k) trivial
  let C : Matrix (Fin N) n ℂ := Matrix.of fun j k => cc k j
  have hPC : P * C = 1 := by
    ext i k
    have h := congrArg (fun X : Matrix n (Fin 1) ℂ => X i 0) (hL (Matrix.of fun j _ => cc k j))
    simp only [Matrix.mul_apply, Matrix.of_apply] at h
    rw [Matrix.mul_apply]                                     -- `mat_mult`
    simp only [C, Matrix.of_apply]                            -- `C`・`c^{(k)}` の定め方
    rw [h, ← hcc k]                                           -- (L)・`c_{jk}` の取り方
    calc
      (e k) i 0 = if i = k then 1 else 0 := by simp [e, eq_comm]
      _ = (1 : Matrix n n ℂ) i k := by rw [Matrix.one_apply]
  -- 係数の側の標準基底 `e'_l`（`(e'_l)_t = δ_{lt}`、`l ∈ Fin N`）
  let e' : Fin N → Matrix (Fin N) (Fin 1) ℂ := fun l => Matrix.of fun t _ => if l = t then 1 else 0
  -- Step 2: `CP = I`
  have hCP : C * P = 1 := by
    ext j l
    let y : Matrix (Fin N) (Fin 1) ℂ := (C * P) * e' l - e' l
    have hPy : P * y = 0 := by
      calc P * y
          = P * ((C * P) * e' l - e' l) := rfl
        _ = P * ((C * P) * e' l) - P * e' l :=
            mat_mult_vector_difference P ((C * P) * e' l) (e' l)
        _ = (P * (C * P)) * e' l - P * e' l := by
            rw [← basis_mat_mult_associative_fintype P (C * P) (e' l)]
        _ = ((P * C) * P) * e' l - P * e' l := by
            rw [← basis_mat_mult_associative_fintype P C P]
        _ = ((1 : Matrix n n ℂ) * P) * e' l - P * e' l := by rw [hPC]
        _ = P * e' l - P * e' l := by rw [basis_identity_matrix_mul_fintype P]
        _ = 0 := (basis_matrix_sub_eq_zero_iff _ _).mpr rfl
    have hy : ∀ t, y t 0 = 0 := hv.2 _ (by rw [← hL]; exact hPy)   -- (L) と線型独立性
    have hcol : ((C * P) * e' l) j 0 = (C * P) j l := by       -- `finite_sum_with_single_nonzero_term`
      calc ((C * P) * e' l) j 0
          = ∑ k, (C * P) j k * (e' l) k 0 := Matrix.mul_apply
        _ = (C * P) j l * (e' l) l 0 :=
            finite_sum_with_single_nonzero_term_fintype _ l
              (fun k hk => by
                simp only [e', Matrix.of_apply, if_neg (Ne.symm hk)]
                exact complex_times_zero_is_zero _)
        _ = (C * P) j l * 1 := by rw [show (e' l) l 0 = 1 from if_pos rfl]
        _ = (C * P) j l := complex_numbers_form_a_field_mul_one _
    have hdiff : ((C * P) * e' l) j 0 - (e' l) j 0 = 0 := by
      simpa only [y, Matrix.sub_apply] using hy j
    have heq : ((C * P) * e' l) j 0 = (e' l) j 0 := (complex_sub_eq_zero_iff_by_components _ _).mp hdiff
    calc
      (C * P) j l = ((C * P) * e' l) j 0 := hcol.symm
      _ = (e' l) j 0 := heq
      _ = if j = l then 1 else 0 := by simp [e', eq_comm]
      _ = (1 : Matrix (Fin N) (Fin N) ℂ) j l := by rw [Matrix.one_apply]
  exact ⟨C, hCP, hPC⟩

end Ising2D
