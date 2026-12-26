/-
# `Mat(n, K)` の完備性と絶対収束判定（具体版）

正本: `structured-latex/content/002_linear_space_general.ts`
（`linear_space_general_003d_claim_matrix_completeness`、ラベル **`matrix_completeness`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| Step 1 `|a_{ij}| ≤ ‖A‖`（平方の評価と `matrix_norm_triangle_inequality` の Step 0） | `matrix_completeness_entry_le` |
| Step 2 の評価 `|z|² = x² + y² ≥ x² = |x|²` と Step 0 による `|x| ≤ |z|`、第 2 成分版 `|y| ≤ |z|` | `matrix_completeness_abs_re_le_norm`・`matrix_completeness_abs_im_le_norm` |
| Step 2 の末尾 `u_N² → 0 ⇒ u_N → 0`（`u_N² < ε²` と Step 0 で `u_N < ε`） | `matrix_completeness_tendsto_zero_of_sq` |
| Step 2 `K` の Cauchy 列は収束する（実部・虚部が `ℝ` の Cauchy 列になり、`|z_N − (x, y)|² = (x_N − x)² + (y_N − y)² → 0`） | `matrix_completeness_scalar` |
| Step 3 (1)（成分ごとの極限 `a_{ij}` と `‖A_N − A‖² = Σ Σ |(A_N)_{ij} − a_{ij}|² → 0`） | `matrix_completeness_cauchy` |
| Step 4 (2) の前半（`‖S_N − S_M‖ ≤ T_N − T_M` で `(S_N)` は Cauchy 列、(1) で極限 `S`） | `matrix_completeness_series` の 1 つ目・2 つ目 |
| Step 5 (2) の後半（`‖S_N‖ ≤ T_N ≤ T`、`‖S‖ ≤ ‖S − S_N‖ + T` と `‖S − S_N‖ → 0`） | `matrix_completeness_series` の 3 つ目 |
| (1) と (2) | `matrix_completeness` |

- 行列は添字の有限集合 `n` の上の行列 `Matrix n n 𝕂`、人手の `K = ℝ` または `ℂ` は `RCLike 𝕂` である
  （`matrix_norm_triangle_inequality` と同じ）。人手の `n ≥ 1` は証明に使わないので仮定に置かない。
- ノルムは `def_matrix_norm` の行列のノルムで、Lean の Frobenius ノルム（局所インスタンス）。人手の収束 `A_N → A` は
  `‖A_N − A‖ → 0` と書く。
- 人手 Step 2 の `z = (x, y)` は、`RCLike` の実部 `re z`・虚部 `im z` で受ける（`K = ℝ` では虚部が `0`）。
  `|z|² = x² + y²` は `real_or_complex_norm_sq_components` から、成分ごとの減法は
  `matrix_completeness_sub_components` から得る。実数の絶対値の定義は具体版 `real_abs_of_nonneg_and_of_neg`、
  平方からの順序は `nonnegative_real_order_from_squares`、平方の単調性は
  `nonnegative_real_square_is_monotone` で引く。`ℝ` の完備性は
  `real_sequence_limit_properties`（`set_and_algebra_notation` のコーシー列の収束）で引く。
- 人手 (2) の「`Σ_m B_m` は収束する」は部分和 `S_N := Σ_{m=0}^{N} B_m` の収束である。Lean の和 `∑'` は和の順序に依らない収束
  （無条件収束）なので、`Σ‖B_m‖` の収束の下で部分和の収束と無条件収束が同じであること（`matrix_completeness_hasSum`）で
  人手の `S` を `∑' m, B m` と書く。この一段は人手の行ではない。

必要十分版は置かない。主張はこのノルムの式についての評価と実数の完備性で、取り払える構造は無い。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimScalarLimitIsUnique
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealAbsoluteValueAndOfRealSum
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimNonnegativeRealSquareIsMonotone
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimAbsoluteValueOfRealOrComplexBasicProperties
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimNonnegativeRealOrderFromSquares
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionRealAbsoluteValue
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionSetAndAlgebraNotation
import Mathlib.Analysis.Normed.Group.InfiniteSum
import Mathlib.Topology.Algebra.InfiniteSum.Real

namespace Ising2D

open Filter Topology

variable {𝕂 : Type*} [RCLike 𝕂] {n : Type*} [Fintype n]

/-- `abs_basic_properties` (1) の `RCLike` の実数型・複素数型での表示。 -/
theorem real_or_complex_norm_sq_components (z : 𝕂) :
    ‖z‖ ^ 2 = RCLike.re z ^ 2 + RCLike.im z ^ 2 := by
  rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hI | hI
  · have hz : ((RCLike.re z : ℝ) : 𝕂) = z := (RCLike.realRingEquiv hI).symm_apply_apply z
    calc ‖z‖ ^ 2 = ‖((RCLike.re z : ℝ) : 𝕂)‖ ^ 2 := by rw [hz]
      _ = |RCLike.re z| ^ 2 := by rw [RCLike.norm_ofReal]
      _ = RCLike.re z ^ 2 := square_of_real_absolute_value _
      _ = RCLike.re z ^ 2 + 0 := (add_zero _).symm
      _ = RCLike.re z ^ 2 + 0 ^ 2 := by rw [square_of_real_number_is_product 0, real_times_zero_is_zero]
      _ = RCLike.re z ^ 2 + RCLike.im z ^ 2 := by rw [RCLike.im_eq_zero hI z]
  · have hnorm := RCLike.norm_to_complex z
    have hsq := abs_basic_properties_sq (RCLike.re z) (RCLike.im z)
    have hrepr : (⟨RCLike.re z, RCLike.im z⟩ : ℂ) =
        (RCLike.re z : ℂ) + (RCLike.im z : ℂ) * Complex.I := Complex.mk_eq_add_mul_I _ _
    rw [hrepr, hnorm] at hsq
    exact hsq

/-- `K = ℂ` の減法が実部・虚部ごとの差であること。加法の逆元を
`complex_numbers_form_a_field` の具体版から得る。 -/
theorem matrix_completeness_sub_components (z w : 𝕂) :
    RCLike.re (z - w) = RCLike.re z - RCLike.re w ∧
      RCLike.im (z - w) = RCLike.im z - RCLike.im w := by
  rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hI | hI
  · constructor
    · exact map_sub RCLike.re z w
    · rw [RCLike.im_eq_zero hI, RCLike.im_eq_zero hI, RCLike.im_eq_zero hI]
      exact (real_minus_zero_is_self 0).symm
  · let e : 𝕂 ≃+* ℂ := RCLike.complexRingEquiv hI
    have hinv : e w + e (-w) = 0 := by
      rw [← map_add, show w + -w = 0 by real_or_complex_by_components, map_zero]
    have hneg : e (-w) = -(e w) :=
      calc e (-w) = e (-w) + (e w + -(e w)) := by
            rw [complex_numbers_form_a_field_add_neg]; complex_by_components
        _ = (e w + e (-w)) + -(e w) := by complex_by_components
        _ = -(e w) := by rw [hinv]; complex_by_components
    have hsub : e (z - w) = e z - e w := by
      rw [sub_eq_add_neg, map_add, hneg, sub_eq_add_neg]
    constructor
    · have := congrArg Complex.re hsub
      simpa [e] using this
    · have := congrArg Complex.im hsub
      simpa [e] using this

/-- 人手 Step 2 の末尾: 非負の実数列 `u_N` について `u_N² → 0` ならば `u_N → 0`。`ε > 0` に対し `u_N² < ε²` なる `N` 以降で
`matrix_norm_triangle_inequality` の Step 0 より `u_N < ε`。 -/
theorem matrix_completeness_tendsto_zero_of_sq (u : ℕ → ℝ) (hu : ∀ N, 0 ≤ u N)
    (h : Tendsto (fun N => u N ^ 2) atTop (𝓝 0)) : Tendsto u atTop (𝓝 0) := by
  rw [Metric.tendsto_atTop] at h ⊢
  intro ε hε
  obtain ⟨N₀, hN₀⟩ := h (ε ^ 2) (pow_pos hε 2)              -- `u_N² → 0` を `ε²` に適用する
  refine ⟨N₀, fun N hN => ?_⟩
  have hsq : u N ^ 2 < ε ^ 2 := by
    have := hN₀ N hN
    rwa [Real.dist_eq, real_minus_zero_is_self, abs_of_nonneg (sq_nonneg _)] at this
  have hlt : u N < ε := by
    by_contra hge
    exact absurd (nonnegative_real_square_is_monotone hε.le (hu N) (not_lt.1 hge)) (not_le.2 hsq)
                                                            -- `matrix_norm_triangle_inequality` の Step 0
  rwa [Real.dist_eq, real_minus_zero_is_self, abs_of_nonneg (hu N)]

/-- 人手 Step 2 の評価: `z = (x, y) ∈ K` について `|x| ≤ |z|`。
`|z|² = x² + y² ≥ x² = |x|²` と `matrix_norm_triangle_inequality` の Step 0。 -/
theorem matrix_completeness_abs_re_le_norm (z : 𝕂) : |RCLike.re z| ≤ ‖z‖ := by
  have hsq : |RCLike.re z| ^ 2 ≤ ‖z‖ ^ 2 :=
    calc |RCLike.re z| ^ 2
        = RCLike.re z ^ 2 := by
          rcases le_or_gt 0 (RCLike.re z) with hx | hx
          · rw [(real_abs_of_nonneg_and_of_neg _).1 hx]         -- 実数の絶対値の定義（`x ≥ 0`）
          · rw [(real_abs_of_nonneg_and_of_neg _).2.1 hx, neg_sq] -- 実数の絶対値の定義（`x < 0`）
      _ ≤ RCLike.re z ^ 2 + RCLike.im z ^ 2 := le_add_of_nonneg_right (sq_nonneg _)   -- `y² ≥ 0`
      _ = ‖z‖ ^ 2 := (real_or_complex_norm_sq_components z).symm
  exact nonnegative_real_order_from_squares (abs_nonneg _) (norm_nonneg _) hsq
                                                            -- `matrix_norm_triangle_inequality` の Step 0

/-- 人手 Step 2 の評価の第 2 成分版: `z = (x, y) ∈ K` について `|y| ≤ |z|`。 -/
theorem matrix_completeness_abs_im_le_norm (z : 𝕂) : |RCLike.im z| ≤ ‖z‖ := by
  have hsq : |RCLike.im z| ^ 2 ≤ ‖z‖ ^ 2 :=
    calc |RCLike.im z| ^ 2
        = RCLike.im z ^ 2 := by
          rcases le_or_gt 0 (RCLike.im z) with hy | hy
          · rw [(real_abs_of_nonneg_and_of_neg _).1 hy]         -- 実数の絶対値の定義（`y ≥ 0`）
          · rw [(real_abs_of_nonneg_and_of_neg _).2.1 hy, neg_sq] -- 実数の絶対値の定義（`y < 0`）
      _ ≤ RCLike.re z ^ 2 + RCLike.im z ^ 2 := le_add_of_nonneg_left (sq_nonneg _)    -- `x² ≥ 0`
      _ = ‖z‖ ^ 2 := (real_or_complex_norm_sq_components z).symm
  exact nonnegative_real_order_from_squares (abs_nonneg _) (norm_nonneg _) hsq
                                                            -- `matrix_norm_triangle_inequality` の Step 0

/-- 人手 Step 2: `K` の Cauchy 列は収束する。実部 `x_N` と虚部 `y_N` は `|x_N − x_M| ≤ |z_N − z_M|`、
`|y_N − y_M| ≤ |z_N − z_M|` により `ℝ` の Cauchy 列で、`ℝ` の完備性から極限 `x`・`y` を持つ。
`|z_N − (x, y)|² = (x_N − x)² + (y_N − y)² → 0` から `z_N → (x, y)`。 -/
theorem matrix_completeness_scalar (z : ℕ → 𝕂)
    (h : ∀ ε > 0, ∃ N₀ : ℕ, ∀ N ≥ N₀, ∀ M ≥ N₀, ‖z N - z M‖ < ε) :
    ∃ w : 𝕂, Tendsto (fun N => ‖z N - w‖) atTop (𝓝 0) := by
  -- 実部・虚部は `ℝ` の Cauchy 列
  have hre : ∀ ε > 0, ∃ N₀, ∀ N ≥ N₀, ∀ M ≥ N₀, |RCLike.re (z N) - RCLike.re (z M)| < ε := by
    intro ε hε
    obtain ⟨N₀, hN₀⟩ := h ε hε
    refine ⟨N₀, fun N hN M hM => ?_⟩
    calc |RCLike.re (z N) - RCLike.re (z M)|
        = |RCLike.re (z N - z M)| := by rw [(matrix_completeness_sub_components _ _).1]
      _ ≤ ‖z N - z M‖ := matrix_completeness_abs_re_le_norm _  -- 直前の第 1 成分の評価
      _ < ε := hN₀ N hN M hM
  have him : ∀ ε > 0, ∃ N₀, ∀ N ≥ N₀, ∀ M ≥ N₀, |RCLike.im (z N) - RCLike.im (z M)| < ε := by
    intro ε hε
    obtain ⟨N₀, hN₀⟩ := h ε hε
    refine ⟨N₀, fun N hN M hM => ?_⟩
    calc |RCLike.im (z N) - RCLike.im (z M)|
        = |RCLike.im (z N - z M)| := by rw [(matrix_completeness_sub_components _ _).2]
      _ ≤ ‖z N - z M‖ := matrix_completeness_abs_im_le_norm _  -- 同じ評価の第 2 成分版
      _ < ε := hN₀ N hN M hM
  -- `ℝ` の完備性（`set_and_algebra_notation` のコーシー列の収束）
  obtain ⟨x, hx⟩ := real_sequence_limit_properties.2.2.2.2.2.2.1 _ hre
  -- 極限 `w := (x, y)`。`K = ℝ`（`i = 0`）では虚部がいつも `0` なので `y := 0` に取り、`w = x`
  have hlim : ∀ (w : 𝕂) (y : ℝ), Tendsto (fun N => RCLike.im (z N)) atTop (𝓝 y) → RCLike.re w = x → RCLike.im w = y →
      Tendsto (fun N => ‖z N - w‖) atTop (𝓝 0) := by
    intro w y hy hwx hwy
    refine matrix_completeness_tendsto_zero_of_sq _ (fun N => norm_nonneg _) ?_
    have hsq : ∀ N, ‖z N - w‖ ^ 2 = (RCLike.re (z N) - x) ^ 2 + (RCLike.im (z N) - y) ^ 2 := fun N =>
      calc ‖z N - w‖ ^ 2
          = RCLike.re (z N - w) ^ 2 + RCLike.im (z N - w) ^ 2 :=
            real_or_complex_norm_sq_components _
        _ = (RCLike.re (z N) - RCLike.re w) ^ 2 + (RCLike.im (z N) - RCLike.im w) ^ 2 := by
            rw [(matrix_completeness_sub_components _ _).1,
              (matrix_completeness_sub_components _ _).2]
        _ = (RCLike.re (z N) - x) ^ 2 + (RCLike.im (z N) - y) ^ 2 := by rw [hwx, hwy]   -- `w = (x, y)`
    simp only [hsq]
    have h0 : Tendsto (fun N => (RCLike.re (z N) - x) ^ 2 + (RCLike.im (z N) - y) ^ 2) atTop
        (𝓝 ((x - x) ^ 2 + (y - y) ^ 2)) :=
      ((hx.sub_const x).pow 2).add ((hy.sub_const y).pow 2)  -- `x_N → x` と `y_N → y`
    have hv : (x - x) ^ 2 + (y - y) ^ 2 = 0 := by
      rw [sub_self, sub_self, square_of_real_number_is_product 0, real_times_zero_is_zero, add_zero]
    rwa [hv] at h0
  rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hI | hI
  · have h0 : ∀ v : 𝕂, RCLike.im v = 0 := RCLike.im_eq_zero hI
    exact ⟨(x : 𝕂), hlim _ 0 (by simp only [h0]; exact tendsto_const_nhds) (RCLike.ofReal_re x) (h0 _)⟩
  · obtain ⟨y, hy⟩ := real_sequence_limit_properties.2.2.2.2.2.2.1 _ him
    exact ⟨(x : 𝕂) + (y : 𝕂) * RCLike.I, hlim _ y hy
      (by rw [map_add, RCLike.ofReal_re, RCLike.re_ofReal_mul, RCLike.I_re, real_times_zero_is_zero, add_zero])
      (by rw [map_add, RCLike.ofReal_im, RCLike.im_ofReal_mul, hI, mul_one, zero_add])⟩   -- `w = (x, y)` の成分

section Frobenius

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

/-- 人手 Step 1: `A ∈ Mat(n, K)` の成分は `|a_{ij}| ≤ ‖A‖`。 -/
theorem matrix_completeness_entry_le (A : Matrix n n 𝕂) (i j : n) : ‖A i j‖ ≤ ‖A‖ := by
  have hsq : ‖A i j‖ ^ 2 ≤ ‖A‖ ^ 2 :=
    calc ‖A i j‖ ^ 2
        ≤ ∑ l, ‖A i l‖ ^ 2 :=
          finite_sum_of_nonnegative_reals_ge_term_fintype (fun l => ‖A i l‖ ^ 2) (fun _ => sq_nonneg _) j
      _ ≤ ∑ k, ∑ l, ‖A k l‖ ^ 2 :=
          finite_sum_of_nonnegative_reals_ge_term_fintype (fun k => ∑ l, ‖A k l‖ ^ 2)
            (fun _ => Finset.sum_nonneg fun _ _ => sq_nonneg _) i
                                                            -- `finite_sum_of_nonnegative_reals_is_at_least_each_term`
      _ = ‖A‖ ^ 2 := (matrix_norm_sq_eq_sum_sq A).symm       -- 行列ノルムの定義
  exact nonnegative_real_order_from_squares (norm_nonneg _) (matrix_norm_nonneg _) hsq
                                                            -- `matrix_norm_triangle_inequality` の Step 0

/-- 人手 Step 3（`matrix_completeness` (1)）: `Mat(n, K)` の Cauchy 列は収束する。 -/
theorem matrix_completeness_cauchy (A : ℕ → Matrix n n 𝕂)
    (h : ∀ ε > 0, ∃ N₀ : ℕ, ∀ N ≥ N₀, ∀ M ≥ N₀, ‖A N - A M‖ < ε) :
    ∃ A₀ : Matrix n n 𝕂, Tendsto (fun N => ‖A N - A₀‖) atTop (𝓝 0) := by
  -- 各成分は `K` の Cauchy 列（`|(A_N)_{ij} − (A_M)_{ij}| = |(A_N − A_M)_{ij}| ≤ ‖A_N − A_M‖`、Step 1）
  have hent : ∀ i j, ∃ a : 𝕂, Tendsto (fun N => ‖A N i j - a‖) atTop (𝓝 0) := by
    intro i j
    refine matrix_completeness_scalar (fun N => A N i j) fun ε hε => ?_
    obtain ⟨N₀, hN₀⟩ := h ε hε
    refine ⟨N₀, fun N hN M hM => ?_⟩
    calc ‖A N i j - A M i j‖
        = ‖(A N - A M) i j‖ := rfl                          -- 行列の差は成分ごと
      _ ≤ ‖A N - A M‖ := matrix_completeness_entry_le _ i j -- Step 1
      _ < ε := hN₀ N hN M hM
  choose a ha using hent                                     -- Step 2 で成分ごとの極限 `a_{ij}`
  refine ⟨Matrix.of a, matrix_completeness_tendsto_zero_of_sq _ (fun N => matrix_norm_nonneg _) ?_⟩
  have hsq : ∀ N, ‖A N - Matrix.of a‖ ^ 2 = ∑ i, ∑ j, ‖A N i j - a i j‖ ^ 2 := fun N => by
    rw [matrix_norm_sq_eq_sum_sq]; rfl                       -- 行列ノルムの定義
  simp only [hsq]
  -- 有限個の `0` に収束する実数列の和
  have hsum := tendsto_finsetSum (Finset.univ : Finset n) fun i _ =>
    tendsto_finsetSum (Finset.univ : Finset n) fun j _ => (ha i j).pow 2
  simpa using hsum

/-- 行列ノルムの三角不等式を有限個の項に繰り返し用いる: `‖Σ_{m∈s} B_m‖ ≤ Σ_{m∈s} ‖B_m‖`。 -/
private theorem matrix_completeness_norm_finite_sum_le (s : Finset ℕ) (B : ℕ → Matrix n n 𝕂) :
    ‖∑ m ∈ s, B m‖ ≤ ∑ m ∈ s, ‖B m‖ := by
  induction s using Finset.induction_on with
  | empty => rw [Finset.sum_empty, Finset.sum_empty, matrix_norm_of_zero_matrix]
  | insert a s ha ih =>
      rw [Finset.sum_insert ha, Finset.sum_insert ha]
      exact (matrix_norm_add_le _ _).trans (add_le_add_right ih _)

omit [Fintype n] in
/-- `(A − B) + B = A`（成分ごとの四則）。 -/
private theorem matrix_completeness_sub_add_self (A B : Matrix n n 𝕂) : A - B + B = A := by
  ext i j
  simp only [Matrix.add_apply, Matrix.sub_apply]
  real_or_complex_by_components

omit [Fintype n] in
/-- `(A + B) − C = A + (B − C)`（成分ごとの四則）。 -/
private theorem matrix_completeness_add_sub_assoc (A B C : Matrix n n 𝕂) : A + B - C = A + (B - C) := by
  ext i j
  simp only [Matrix.add_apply, Matrix.sub_apply]
  real_or_complex_by_components

/-- 部分和 `S_N` が `S` に収束し `Σ‖B_m‖` が収束するなら、`S` は Lean の和 `∑'` である（和の順序に依らない収束）。
`{0,…,N}` を含む有限集合 `s` について `‖Σ_{m∈s} B_m − S‖ ≤ Σ_{m∈s, m>N} ‖B_m‖ + ‖S_N − S‖` で、右辺の第 1 項は
`T − T_N` 以下である。 -/
private theorem matrix_completeness_hasSum (B : ℕ → Matrix n n 𝕂) (hB : Summable fun m => ‖B m‖)
    (S₀ : Matrix n n 𝕂) (hS₀ : Tendsto (fun N => ‖∑ m ∈ Finset.range (N + 1), B m - S₀‖) atTop (𝓝 0)) :
    HasSum B S₀ := by
  have hTlim : Tendsto (fun N => ∑ m ∈ Finset.range (N + 1), ‖B m‖) atTop (𝓝 (∑' m, ‖B m‖)) :=
    hB.hasSum.tendsto_sum_nat.comp (tendsto_add_atTop_nat 1)
  refine tendsto_iff_norm_sub_tendsto_zero.2 (Metric.tendsto_atTop.2 fun ε hε => ?_)
  obtain ⟨N₁, h₁⟩ := Metric.tendsto_atTop.1 hS₀ (ε / 2) (by linarith)
  obtain ⟨N₂, h₂⟩ := Metric.tendsto_atTop.1 hTlim (ε / 2) (by linarith)
  refine ⟨Finset.range (max N₁ N₂ + 1), fun s hs => ?_⟩
  have h₁' := h₁ (max N₁ N₂) (le_max_left _ _)
  have h₂' := h₂ (max N₁ N₂) (le_max_right _ _)
  rw [Real.dist_eq, real_minus_zero_is_self, abs_of_nonneg (matrix_norm_nonneg _)] at h₁' ⊢
  rw [Real.dist_eq] at h₂'
  have hsplit : ∑ m ∈ s \ Finset.range (max N₁ N₂ + 1), ‖B m‖ + ∑ m ∈ Finset.range (max N₁ N₂ + 1), ‖B m‖
      = ∑ m ∈ s, ‖B m‖ := Finset.sum_sdiff hs
  have htotal : ∑ m ∈ s, ‖B m‖ ≤ ∑' m, ‖B m‖ := hB.sum_le_tsum _ fun m _ => matrix_norm_nonneg _
  have habs := (abs_lt.1 h₂').1
  calc ‖∑ m ∈ s, B m - S₀‖
      = ‖∑ m ∈ s \ Finset.range (max N₁ N₂ + 1), B m
          + (∑ m ∈ Finset.range (max N₁ N₂ + 1), B m - S₀)‖ := by
        rw [← Finset.sum_sdiff hs, matrix_completeness_add_sub_assoc]
    _ ≤ ‖∑ m ∈ s \ Finset.range (max N₁ N₂ + 1), B m‖
          + ‖∑ m ∈ Finset.range (max N₁ N₂ + 1), B m - S₀‖ := matrix_norm_add_le _ _
    _ ≤ ∑ m ∈ s \ Finset.range (max N₁ N₂ + 1), ‖B m‖
          + ‖∑ m ∈ Finset.range (max N₁ N₂ + 1), B m - S₀‖ := by
        linarith [matrix_completeness_norm_finite_sum_le (s \ Finset.range (max N₁ N₂ + 1)) B]
    _ < ε := by linarith

/-- 人手 Step 4・Step 5（`matrix_completeness` (2)）: `Σ_m ‖B_m‖` が収束するならば、部分和 `S_N = Σ_{m=0}^{N} B_m` は
`S := Σ_m B_m` に収束し、`‖S‖ ≤ Σ_m ‖B_m‖`。 -/
theorem matrix_completeness_series (B : ℕ → Matrix n n 𝕂) (hB : Summable fun m => ‖B m‖) :
    Summable B ∧
      Tendsto (fun N => ‖∑ m ∈ Finset.range (N + 1), B m - ∑' m, B m‖) atTop (𝓝 0) ∧
      ‖∑' m, B m‖ ≤ ∑' m, ‖B m‖ := by
  set T : ℕ → ℝ := fun N => ∑ m ∈ Finset.range (N + 1), ‖B m‖ with hT
  set S : ℕ → Matrix n n 𝕂 := fun N => ∑ m ∈ Finset.range (N + 1), B m with hS
  -- `(T_N)` は収束するので Cauchy 列
  have hTlim : Tendsto T atTop (𝓝 (∑' m, ‖B m‖)) :=
    hB.hasSum.tendsto_sum_nat.comp (tendsto_add_atTop_nat 1)
  have hTc := Metric.cauchySeq_iff.1 hTlim.cauchySeq
  -- `N ≥ M` のとき `‖S_N − S_M‖ ≤ T_N − T_M`（三角不等式を繰り返し用いる）
  have hdiff : ∀ N M, M ≤ N → ‖S N - S M‖ ≤ T N - T M := by
    intro N M hMN
    have hsplit : ∀ (f : ℕ → Matrix n n 𝕂),
        ∑ m ∈ Finset.range (N + 1), f m - ∑ m ∈ Finset.range (M + 1), f m
          = ∑ m ∈ Finset.Ico (M + 1) (N + 1), f m := fun f => by
      rw [Finset.sum_Ico_eq_sub _ (by omega)]
    have hsplitR : ∑ m ∈ Finset.range (N + 1), ‖B m‖ - ∑ m ∈ Finset.range (M + 1), ‖B m‖
        = ∑ m ∈ Finset.Ico (M + 1) (N + 1), ‖B m‖ := by
      rw [Finset.sum_Ico_eq_sub _ (by omega)]
    calc ‖S N - S M‖
        = ‖∑ m ∈ Finset.Ico (M + 1) (N + 1), B m‖ := by rw [hS]; dsimp only; rw [hsplit]
                                                            -- `S_N` と `S_M` の定義と、有限和の差
      _ ≤ ∑ m ∈ Finset.Ico (M + 1) (N + 1), ‖B m‖ :=     -- 行列ノルムの三角不等式を繰り返し用いる
          matrix_completeness_norm_finite_sum_le _ _
      _ = T N - T M := by rw [hT]; dsimp only; rw [hsplitR] -- `T_N` と `T_M` の定義と、有限和の差
  -- `(S_N)` は Cauchy 列
  have hSc : ∀ ε > 0, ∃ N₀ : ℕ, ∀ N ≥ N₀, ∀ M ≥ N₀, ‖S N - S M‖ < ε := by
    intro ε hε
    obtain ⟨N₀, hN₀⟩ := hTc ε hε
    refine ⟨N₀, fun N hN M hM => ?_⟩
    rcases le_total M N with hMN | hNM
    · calc ‖S N - S M‖ ≤ T N - T M := hdiff N M hMN
        _ ≤ |T N - T M| := real_number_is_at_most_its_absolute_value _
        _ < ε := by rw [← Real.dist_eq]; exact hN₀ N hN M hM
    · calc ‖S N - S M‖ = ‖S M - S N‖ := matrix_norm_reversed_difference _ _
        _ ≤ T M - T N := hdiff M N hNM
        _ ≤ |T M - T N| := real_number_is_at_most_its_absolute_value _
        _ < ε := by rw [← Real.dist_eq]; exact hN₀ M hM N hN
  -- (1) より極限 `S` が存在する
  obtain ⟨S₀, hS₀⟩ := matrix_completeness_cauchy S hSc
  -- 人手の `Σ_m B_m = S` を Lean の和 `∑'` で読む（`Σ‖B_m‖` の収束の下で、部分和の収束と無条件収束は同じ）
  have hhas : HasSum B S₀ := matrix_completeness_hasSum B hB S₀ hS₀
  have htsum : ∑' m, B m = S₀ := hhas.tsum_eq
  refine ⟨hhas.summable, by rw [htsum]; exact hS₀, ?_⟩
  -- Step 5: `‖S_N‖ ≤ T_N ≤ T`
  have hbound : ∀ N, ‖S N‖ ≤ ∑' m, ‖B m‖ := by
    intro N
    calc ‖S N‖ = ‖S N - S 0 + S 0‖ := by rw [matrix_completeness_sub_add_self]
      _ ≤ ‖S N - S 0‖ + ‖S 0‖ := matrix_norm_add_le _ _
      _ ≤ (T N - T 0) + T 0 := add_le_add (hdiff N 0 (Nat.zero_le N)) (by simp [hS, hT])
                                                            -- 行列ノルムの三角不等式を有限回適用
      _ = T N := by ring
      _ ≤ ∑' m, ‖B m‖ := hB.sum_le_tsum _ fun m _ => matrix_norm_nonneg _
                                                            -- 非負項の級数の部分和はその極限以下
  -- `‖S‖ ≤ ‖S − S_N‖ + ‖S_N‖ ≤ ‖S − S_N‖ + T` で、右辺第 1 項は `0` に収束し `‖S‖` は `N` によらない
  have hSle : ∀ N, ‖S₀‖ ≤ ‖S N - S₀‖ + ∑' m, ‖B m‖ := by
    intro N
    have h1 : ‖S₀‖ ≤ ‖S₀ - S N‖ + ‖S N‖ := by
      have := matrix_norm_add_le (S₀ - S N) (S N)          -- `S = (S − S_N) + S_N` と行列ノルムの三角不等式
      rwa [matrix_completeness_sub_add_self] at this
    have h2 : ‖S₀ - S N‖ = ‖S N - S₀‖ := matrix_norm_reversed_difference _ _
    calc ‖S₀‖
        ≤ ‖S₀ - S N‖ + ‖S N‖ := h1
      _ ≤ ‖S₀ - S N‖ + ∑' m, ‖B m‖ := add_le_add le_rfl (hbound N)   -- `‖S_N‖ ≤ T`
      _ = ‖S N - S₀‖ + ∑' m, ‖B m‖ := by rw [h2]
  have hR : Tendsto (fun N => ‖S N - S₀‖ + ∑' m, ‖B m‖) atTop (𝓝 (∑' m, ‖B m‖)) := by
    have := hS₀.add_const (∑' m, ‖B m‖)
    rwa [zero_add] at this
  rw [htsum]
  exact ge_of_tendsto' hR hSle

/-- **`matrix_completeness`**（`K = ℝ` または `ℂ`、添字の有限集合 `n`）:
(1) `Mat(n, K)` の Cauchy 列 `(A_N)` には `A_N → A` なる `A` が存在する。
(2) `Σ_m ‖B_m‖` が収束するならば `Σ_m B_m` は `Mat(n, K)` において収束し（部分和 `S_N → Σ_m B_m`）、
`‖Σ_m B_m‖ ≤ Σ_m ‖B_m‖`。 -/
theorem matrix_completeness :
    (∀ A : ℕ → Matrix n n 𝕂, (∀ ε > 0, ∃ N₀ : ℕ, ∀ N ≥ N₀, ∀ M ≥ N₀, ‖A N - A M‖ < ε) →
      ∃ A₀ : Matrix n n 𝕂, Tendsto (fun N => ‖A N - A₀‖) atTop (𝓝 0)) ∧
    (∀ B : ℕ → Matrix n n 𝕂, (Summable fun m => ‖B m‖) →
      Summable B ∧
        Tendsto (fun N => ‖∑ m ∈ Finset.range (N + 1), B m - ∑' m, B m‖) atTop (𝓝 0) ∧
        ‖∑' m, B m‖ ≤ ∑' m, ‖B m‖) :=
  ⟨matrix_completeness_cauchy, matrix_completeness_series⟩

end Frobenius

end Ising2D
