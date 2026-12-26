/-
# 行列ノルムによる数ベクトルの評価（具体版）

正本: `structured-latex/content/002_linear_space_general.ts`
（`linear_space_general_003c_claim_matrix_norm_vector_bound`、ラベル **`matrix_norm_vector_bound`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 第 1 列が `w`、第 2 列以降が `0` の行列 `W` | `vectorAsFirstColumn` |
| `(AW)_{i1} = (Aw)_i`、`(AW)_{ij} = 0`（`j ≠ 1`） | `mul_vectorAsFirstColumn_apply` |
| `‖AW‖ = ‖Aw‖`、`‖W‖ = ‖w‖`（`j ≠ 1` の項を落とす有限和。`finite_sum_of_real_numbers_with_single_nonzero_term`） | `norm_mul_vectorAsFirstColumn`・`norm_vectorAsFirstColumn`（有限和の段は `sum_over_index_with_single_nonzero_term`） |
| 結論 `‖Aw‖ = ‖AW‖ ≤ ‖A‖‖W‖ = ‖A‖‖w‖` | `matrix_norm_vector_bound` |

- 行列・ノルムの置き方は `ClaimMatrixNormTriangleInequality.lean` と同じ（`Matrix n n 𝕂`、`RCLike 𝕂`、Frobenius ノルム）。
  数ベクトル `w ∈ K^n` の `def_matrix_norm` のノルム `√(Σ_i |w_i|²)` は、Lean では `‖WithLp.toLp 2 w‖`（`vector_norm_eq_sqrt_sum_sq`）である。
- 人手の「第 1 列」は、添字の有限集合 `n` から一つ選んだ添字 `j₀` の列である。人手の `n ≥ 1` に当たる、添字が一つも無い場合は、
  `Aw` の成分が無く `‖Aw‖ = 0` なので、`W` を置かずに済ませる（Lean だけの場合分け）。
- `RCLike 𝕂` の `I = 0` と `im I = 1` の場合を、それぞれ実数・複素数との同型で読む。第 2 列以降の零積と零の有限和、
  零成分の絶対値の平方は、各場合で本文が引く具体補題から計算する。

必要十分版は置かない。主張はこのノルムの式についての評価で、取り払える構造は無い。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormSubmultiplicativity
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumOfComplexZeros
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimAbsBasicProperties
import Mathlib.Analysis.Complex.Basic

namespace Ising2D

open Matrix

variable {𝕂 : Type*} [RCLike 𝕂] {n : Type*} [Fintype n] [DecidableEq n]

/-- `K = ℝ` と `K = ℂ` の零積の式を、`RCLike` の二つの場合へ運ぶ。 -/
private theorem scalar_mul_zero_from_real_or_complex (a : 𝕂) : a * 0 = 0 := by
  rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hR | hC
  · let e := RCLike.realRingEquiv hR
    apply e.injective
    simpa only [map_mul, map_zero] using (real_times_zero_is_zero (e a))
  · let e := RCLike.complexRingEquiv hC
    apply e.injective
    simpa only [map_mul, map_zero] using (complex_times_zero_is_zero (e a))

/-- 第 2 列以降の零の有限和を、実数と複素数それぞれの具体版で計算する。 -/
private theorem scalar_sum_zero_from_real_or_complex (j₀ : n) : (∑ _k : n, (0 : 𝕂)) = 0 := by
  haveI : Nonempty n := ⟨j₀⟩
  obtain ⟨m, hm⟩ : ∃ m, Fintype.card n = m + 1 := Nat.exists_eq_succ_of_ne_zero Fintype.card_pos.ne'
  let e : n ≃ Fin (m + 1) := (Fintype.equivFin n).trans (finCongr hm)
  rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hR | hC
  · let f := RCLike.realRingEquiv hR
    apply f.injective
    simp only [map_sum, map_zero]
    calc (∑ _k : n, (0 : ℝ))
        = ∑ _k : Fin (m + 1), (0 : ℝ) := by
          exact finset_sum_real_eq_finite_sum_over_numbering _ e.symm.bijective (fun _ : n => (0 : ℝ))
      _ = ((((m + 1 : ℕ) : ℤ) : ℝ)) * 0 := finite_sum_of_constant_real_number (m + 1) 0 (Nat.succ_pos m)
      _ = 0 := real_times_zero_is_zero _
  · let f := RCLike.complexRingEquiv hC
    apply f.injective
    simp only [map_sum, map_zero]
    calc (∑ _k : n, (0 : ℂ))
        = ∑ _k : Fin (m + 1), (0 : ℂ) := by
          exact (Equiv.sum_comp e.symm (fun _ : n => (0 : ℂ))).symm
      _ = 0 := finite_sum_of_complex_zeros m

/-- 人手 `matrix_norm_vector_bound` の `W`: 列 `j₀` が `w`、ほかの列が `0` の行列。 -/
def vectorAsFirstColumn (w : n → 𝕂) (j₀ : n) : Matrix n n 𝕂 :=
  Matrix.of fun i j => if j = j₀ then w i else 0

/-- 人手の `(AW)_{i1} = (Aw)_i` と `(AW)_{ij} = 0`（`j ≠ 1`）。 -/
theorem mul_vectorAsFirstColumn_apply (A : Matrix n n 𝕂) (w : n → 𝕂) (j₀ i j : n) :
    (A * vectorAsFirstColumn w j₀) i j = if j = j₀ then (A *ᵥ w) i else 0 := by
  rw [Matrix.mul_apply]                                     -- 行列の積の定義
  by_cases hj : j = j₀
  · simp only [vectorAsFirstColumn, Matrix.of_apply, hj, if_true]   -- `W` の第 1 列の定め方
    rfl                                                     -- 行列と数ベクトルの積の定義
  · simp only [vectorAsFirstColumn, Matrix.of_apply, hj, if_false,
      scalar_mul_zero_from_real_or_complex]                 -- 第 2 列以降の定め方と `a·0 = 0`
    exact scalar_sum_zero_from_real_or_complex j₀           -- `0` の有限和

omit [DecidableEq n] in
/-- 人手の `Σ_{j=1}^{n}|(AW)_{ij}|^2 = |(AW)_{i1}|^2`・`Σ_{j=1}^{n}|W_{ij}|^2 = |W_{i1}|^2` の根拠
`finite_sum_of_real_numbers_with_single_nonzero_term`（`m → n`、`k → 1`）を、添字の有限集合 `n` の上の実数の和に当てたもの。
`n` の元に番号 `e : n ≃ Fin (m+1)` を振り、番号の上の和で本文の主張（具体版 `finite_sum_of_real_numbers_with_single_nonzero_term_succ`）を引く。 -/
theorem sum_over_index_with_single_nonzero_term (r : n → ℝ) (j₀ : n) (hr : ∀ j, j ≠ j₀ → r j = 0) :
    ∑ j, r j = r j₀ := by
  haveI : Nonempty n := ⟨j₀⟩
  obtain ⟨m, hm⟩ : ∃ m, Fintype.card n = m + 1 := Nat.exists_eq_succ_of_ne_zero Fintype.card_pos.ne'
  let e : n ≃ Fin (m + 1) := (Fintype.equivFin n).trans (finCongr hm)
  calc ∑ j, r j
      = ∑ k : Fin (m + 1), r (e.symm k) := finset_sum_real_eq_finite_sum_over_numbering _ e.symm.bijective r  -- 添字を番号 `1, …, n` で読む
    _ = r (e.symm (e j₀)) :=                                                 -- `finite_sum_of_real_numbers_with_single_nonzero_term`
        finite_sum_of_real_numbers_with_single_nonzero_term_succ m (fun k => r (e.symm k)) (e j₀)
          (fun k hk => hr _ (fun h => hk (by rw [← h, Equiv.apply_symm_apply])))
    _ = r j₀ := by rw [Equiv.symm_apply_apply]                               -- 番号を添字へ戻す

/-- 本文の `|0|² = 0² = 0·0 = 0` を実数・複素数の場合で計算する。 -/
private theorem scalar_norm_zero_sq_from_real_or_complex : ‖(0 : 𝕂)‖ ^ 2 = 0 := by
  rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hR | hC
  · let e := RCLike.realRingEquiv hR
    calc ‖(0 : 𝕂)‖ ^ 2
        = |e (0 : 𝕂)| ^ 2 := by
          have h : ‖((0 : ℝ) : 𝕂)‖ = |(0 : ℝ)| := RCLike.norm_ofReal 0
          rw [map_zero, ← h, RCLike.ofReal_zero]
      _ = (0 : ℝ) ^ 2 := by
          rw [map_zero, (real_abs_of_nonneg_and_of_neg 0).1 le_rfl]
      _ = (0 : ℝ) * 0 := square_of_real_number_is_product 0
      _ = 0 := real_times_zero_is_zero 0
  · let e := RCLike.complexRingEquiv hC
    calc ‖(0 : 𝕂)‖ ^ 2
        = ‖e (0 : 𝕂)‖ ^ 2 := by rw [← RCLike.norm_to_complex (0 : 𝕂)]; rfl
      _ = (0 : ℝ) ^ 2 + (0 : ℝ) ^ 2 := by
          rw [map_zero]
          exact abs_basic_properties_sq 0 0
      _ = (0 : ℝ) * 0 + 0 * 0 := by rw [square_of_real_number_is_product 0]
      _ = 0 := by rw [real_times_zero_is_zero 0, zero_add]

section Frobenius

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

/-- 人手の `‖AW‖ = ‖Aw‖`。 -/
theorem norm_mul_vectorAsFirstColumn (A : Matrix n n 𝕂) (w : n → 𝕂) (j₀ : n) :
    ‖A * vectorAsFirstColumn w j₀‖ = ‖WithLp.toLp 2 (A *ᵥ w)‖ := by
  calc ‖A * vectorAsFirstColumn w j₀‖
      = Real.sqrt (∑ i, ∑ j, ‖(A * vectorAsFirstColumn w j₀) i j‖ ^ 2) :=
        matrix_norm_eq_sqrt_sum_sq _                        -- ノルムの定義（`def_matrix_norm`）
    _ = Real.sqrt (∑ i, ‖(A * vectorAsFirstColumn w j₀) i j₀‖ ^ 2) := by
        congr 1
        refine Finset.sum_congr rfl fun i _ => sum_over_index_with_single_nonzero_term _ j₀ (fun j hj => ?_)
        rw [mul_vectorAsFirstColumn_apply, if_neg hj]   -- `j ≠ j₀` の項は `|0|² = 0`
        exact scalar_norm_zero_sq_from_real_or_complex
    _ = Real.sqrt (∑ i, ‖(A *ᵥ w) i‖ ^ 2) := by
        simp only [mul_vectorAsFirstColumn_apply, if_true]  -- 第 1 列の成分の等式
    _ = ‖WithLp.toLp 2 (A *ᵥ w)‖ := (vector_norm_eq_sqrt_sum_sq _).symm  -- ノルムの定義

/-- 人手の `‖W‖ = ‖w‖`。 -/
theorem norm_vectorAsFirstColumn (w : n → 𝕂) (j₀ : n) :
    ‖vectorAsFirstColumn w j₀‖ = ‖WithLp.toLp 2 w‖ := by
  calc ‖vectorAsFirstColumn w j₀‖
      = Real.sqrt (∑ i, ∑ j, ‖vectorAsFirstColumn w j₀ i j‖ ^ 2) :=
        matrix_norm_eq_sqrt_sum_sq _                        -- ノルムの定義（`def_matrix_norm`）
    _ = Real.sqrt (∑ i, ‖vectorAsFirstColumn w j₀ i j₀‖ ^ 2) := by
        congr 1
        refine Finset.sum_congr rfl fun i _ => sum_over_index_with_single_nonzero_term _ j₀ (fun j hj => ?_)
        simp only [vectorAsFirstColumn, Matrix.of_apply, if_neg hj]  -- `j ≠ j₀` の項は `|0|² = 0`
        exact scalar_norm_zero_sq_from_real_or_complex
    _ = Real.sqrt (∑ i, ‖w i‖ ^ 2) := by
        simp only [vectorAsFirstColumn, Matrix.of_apply, if_true]  -- `W` の第 1 列の定め方
    _ = ‖WithLp.toLp 2 w‖ := (vector_norm_eq_sqrt_sum_sq _).symm   -- ノルムの定義

/-- **`matrix_norm_vector_bound`**（`K = ℝ` または `ℂ`、添字の有限集合 `n`）: `‖Aw‖ ≤ ‖A‖ ‖w‖`。 -/
theorem matrix_norm_vector_bound (A : Matrix n n 𝕂) (w : n → 𝕂) :
    ‖WithLp.toLp 2 (A *ᵥ w)‖ ≤ ‖A‖ * ‖WithLp.toLp 2 w‖ := by
  rcases isEmpty_or_nonempty n with hn | ⟨⟨j₀⟩⟩
  · -- 添字が一つも無いときは `‖Aw‖ = 0`
    have h : 0 ≤ ‖A‖ * ‖WithLp.toLp 2 w‖ := mul_nonneg (norm_nonneg _) (norm_nonneg _)
    rw [vector_norm_eq_sqrt_sum_sq, Finset.univ_eq_empty, Finset.sum_empty]
    -- `√0` は、二乗して `0` になる非負の数（`definition_of_sqrt_r_positive`）
    have hs : Real.sqrt 0 = 0 := pow_eq_zero_iff (two_ne_zero) |>.1 (real_sqrt_nonneg_and_sq 0 le_rfl).2
    rw [hs]
    exact h
  calc ‖WithLp.toLp 2 (A *ᵥ w)‖
      = ‖A * vectorAsFirstColumn w j₀‖ := (norm_mul_vectorAsFirstColumn A w j₀).symm  -- 第 1 の等式
    _ ≤ ‖A‖ * ‖vectorAsFirstColumn w j₀‖ := matrix_norm_submultiplicativity _ _
                                                           -- `matrix_norm_submultiplicativity`
    _ = ‖A‖ * ‖WithLp.toLp 2 w‖ := by rw [norm_vectorAsFirstColumn]  -- 第 2 の等式

end Frobenius

end Ising2D
