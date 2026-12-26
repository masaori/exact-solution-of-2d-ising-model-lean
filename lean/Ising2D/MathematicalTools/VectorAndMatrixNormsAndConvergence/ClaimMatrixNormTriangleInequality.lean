/-
# 行列ノルムの基本性質（非退化性・斉次性・三角不等式・極限の一意性）（具体版）

正本: `structured-latex/content/002_linear_space_general.ts`
（`linear_space_general_002c_claim_matrix_norm_triangle_inequality`、ラベル **`matrix_norm_triangle_inequality`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| Step 0 `u, v ∈ ℝ_{≥0}` について `u ≤ v ⟺ u² ≤ v²` | `nonneg_real_le_iff_sq_le` が `nonnegative_real_square_is_monotone` と `nonnegative_real_order_from_squares` を使う |
| `def_matrix_norm` の `‖A‖² = Σ_i Σ_j |a_{ij}|²`（`(√t)² = t`） | `matrix_norm_sq_eq_sum_sq`・`matrix_norm_eq_sqrt_sum_sq` |
| Step 2 (1) `‖A‖ ≥ 0`、`‖A‖ = 0 ⟺ A = O` | `matrix_norm_nonneg_and_eq_zero_iff` |
| Step 3 (2) `‖cA‖ = |c| ‖A‖` | `matrix_norm_smul` |
| Step 4 有限列に対する Cauchy--Schwarz の不等式 | `real_finite_sequence_cauchy_schwarz` の具体版 `real_finite_sum_cauchy_schwarz` |
| Step 5 (3) `‖A + B‖ ≤ ‖A‖ + ‖B‖` | `matrix_norm_add_le` |
| Step 6 (4) 極限の一意性 | `matrix_limit_unique` |
| `def_matrix_norm` の数ベクトルのノルム `‖w‖ = √(Σ_i |w_i|²)`、`‖w‖² = Σ_i |w_i|²` | `vector_norm_eq_sqrt_sum_sq`・`vector_norm_sq_eq_sum_sq` |
| Step 7 `K^d` の (1)〜(3)（Step 2・Step 3・Step 5 の添字 `(i,j)` を `i` にしたもの） | `vector_norm_nonneg_and_eq_zero_iff`・`vector_norm_smul`・`vector_norm_add_le` |

- 行列は添字の有限集合 `n` の上の行列 `Matrix n n 𝕂`、人手の `K = ℝ` または `ℂ` は `RCLike 𝕂` である
  （`matrix_exp_series_converges` と同じ）。人手の `n ≥ 1` は証明に使わないので仮定に置かない。
- ノルムは `def_matrix_norm` の行列のノルムで、Lean の Frobenius ノルム（局所インスタンス `Matrix.frobeniusNormedAddCommGroup`）。
  人手の収束 `A_N → A :⟺ ‖A_N − A‖ → 0` は、(4) の仮定にそのまま実数列の収束として書く。
- 人手の Step 1（絶対値の乗法性・三角不等式・非退化性）は
  `absolute_value_of_real_or_complex_basic_properties` を使う。複素数の `|−1|=1` は
  `abs_basic_properties_ofReal` を使う。非負性はノルムの定義から得る。
- 人手の Step 7 の `K^d` の数ベクトル `w` は Lean の `n → 𝕂` で、そのノルムは `‖WithLp.toLp 2 w‖`（`EuclideanSpace.norm_eq`）である。
  `K^d` の (4)（極限の一意性）は、具体版で使う箇所が無いので置かない。数ベクトルの極限の一意性を使う
  `V1_restriction_to_eigenspaces` の Step 6 は、本文どおり (1)〜(3) から直接鎖を組む。

必要十分版は置かない。主張はこのノルムの式についての評価で、取り払える構造は無い。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.DefinitionMatrixNorm
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimRealFiniteSequenceCauchySchwarz
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimAbsoluteValueOfRealOrComplexBasicProperties
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimNonnegativeRealSquareIsMonotone
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimNonnegativeRealOrderFromSquares
import ComponentwiseCalculationTactics
import Mathlib.Analysis.RCLike.Basic
import Mathlib.Analysis.InnerProductSpace.PiL2

namespace Ising2D

open Filter Topology

/-- 人手 `matrix_norm_triangle_inequality` の Step 0: `u, v ∈ ℝ_{≥0}` について `u ≤ v ⟺ u² ≤ v²`。 -/
theorem nonneg_real_le_iff_sq_le {u v : ℝ} (hu : 0 ≤ u) (hv : 0 ≤ v) : u ≤ v ↔ u ^ 2 ≤ v ^ 2 := by
  exact ⟨nonnegative_real_square_is_monotone hu hv,
    nonnegative_real_order_from_squares hu hv⟩

variable {𝕂 : Type*} [RCLike 𝕂] {n : Type*} [Fintype n]

section Frobenius

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

/-- `def_matrix_norm` の `‖A‖ = √(Σ_i Σ_j |a_{ij}|²)`（添字の有限集合 `n`、`K = ℝ` または `ℂ`）。 -/
theorem matrix_norm_eq_sqrt_sum_sq (A : Matrix n n 𝕂) : ‖A‖ = Real.sqrt (∑ i, ∑ j, ‖A i j‖ ^ 2) := by
  rw [Matrix.frobenius_norm_def, Real.sqrt_eq_rpow]   -- mathlib の定義 `(Σ Σ ‖a_{ij}‖^(2:ℝ))^(1/2)`、`√t = t^(1/2)`
  congr 1
  refine Finset.sum_congr rfl fun i _ => Finset.sum_congr rfl fun j _ => ?_
  exact Real.rpow_two _                               -- 実数の冪 `t^(2:ℝ)` は自然数の冪 `t^2`

/-- `def_matrix_norm` と `definition_of_sqrt_r_positive` の `(√t)² = t`: `‖A‖² = Σ_i Σ_j |a_{ij}|²`。 -/
theorem matrix_norm_sq_eq_sum_sq (A : Matrix n n 𝕂) : ‖A‖ ^ 2 = ∑ i, ∑ j, ‖A i j‖ ^ 2 := by
  rw [matrix_norm_eq_sqrt_sum_sq]
  exact (real_sqrt_nonneg_and_sq _ (Finset.sum_nonneg fun _ _ => Finset.sum_nonneg fun _ _ => sq_nonneg _)).2

/-- 人手 Step 2 の (1): `‖A‖ ≥ 0`、`‖A‖ = 0 ⟺ A = O`。 -/
theorem matrix_norm_nonneg_and_eq_zero_iff (A : Matrix n n 𝕂) : 0 ≤ ‖A‖ ∧ (‖A‖ = 0 ↔ A = 0) := by
  have h0 : 0 ≤ ‖A‖ := by
    rw [matrix_norm_eq_sqrt_sum_sq]
    exact (real_sqrt_nonneg_and_sq _ (Finset.sum_nonneg fun _ _ => Finset.sum_nonneg fun _ _ => sq_nonneg _)).1   -- `definition_of_sqrt_r_positive`
  refine ⟨h0, ?_⟩
  calc ‖A‖ = 0
      ↔ ‖A‖ ^ 2 = 0 := ⟨fun h => by rw [h]; norm_num, fun h => pow_eq_zero_iff two_ne_zero |>.1 h⟩
                                                           -- Step 0（`‖A‖ = 0 ⟺ ‖A‖² = 0`）
    _ ↔ ∑ i, ∑ j, ‖A i j‖ ^ 2 = 0 := by rw [matrix_norm_sq_eq_sum_sq]
    _ ↔ ∀ i j, ‖A i j‖ ^ 2 = 0 := by                        -- 非負数の有限和が `0` ⟺ 各項が `0`
        rw [Finset.sum_eq_zero_iff_of_nonneg fun i _ => Finset.sum_nonneg fun j _ => sq_nonneg _]
        simp only [Finset.mem_univ, true_implies]
        refine forall_congr' fun i => ?_
        rw [Finset.sum_eq_zero_iff_of_nonneg fun j _ => sq_nonneg _]
        simp only [Finset.mem_univ, true_implies]
    _ ↔ ∀ i j, A i j = 0 := by                              -- Step 1 の `|z| = 0 ⟺ z = 0`
        apply forall_congr' fun i => ?_
        apply forall_congr' fun j => ?_
        simpa only [pow_eq_zero_iff two_ne_zero] using
          (absolute_value_of_real_or_complex_basic_properties (A i j) (0 : 𝕂)).2.2
    _ ↔ A = 0 := ⟨fun h => Matrix.ext h, fun h i j => by rw [h]; rfl⟩

/-- 人手 Step 2 の (1) の前半: `‖A‖ ≥ 0`。 -/
theorem matrix_norm_nonneg (A : Matrix n n 𝕂) : 0 ≤ ‖A‖ := (matrix_norm_nonneg_and_eq_zero_iff A).1

/-- 人手 Step 3 の (2): `‖cA‖ = |c| ‖A‖`。 -/
theorem matrix_norm_smul (c : 𝕂) (A : Matrix n n 𝕂) : ‖c • A‖ = ‖c‖ * ‖A‖ := by
  have hsq : ‖c • A‖ ^ 2 = (‖c‖ * ‖A‖) ^ 2 :=
    calc ‖c • A‖ ^ 2
        = ∑ i, ∑ j, ‖c * A i j‖ ^ 2 := by rw [matrix_norm_sq_eq_sum_sq]; rfl
                                                           -- ノルムの定め方と `(cA)_{ij} = c a_{ij}`
      _ = ∑ i, ∑ j, (‖c‖ * ‖A i j‖) ^ 2 := by
          refine Finset.sum_congr rfl fun i _ => Finset.sum_congr rfl fun j _ => ?_
          rw [(absolute_value_of_real_or_complex_basic_properties c (A i j)).1]
      _ = ∑ i, ∑ j, ‖c‖ ^ 2 * ‖A i j‖ ^ 2 := by simp only [← product_of_real_powers_is_power_of_product] -- 積の平方は平方の積
      _ = ‖c‖ ^ 2 * ∑ i, ∑ j, ‖A i j‖ ^ 2 := by                    -- 有限和についての分配律
          rw [← finite_sum_of_real_scalar_multiples_fintype]
          exact Finset.sum_congr rfl fun i _ => finite_sum_of_real_scalar_multiples_fintype _ _
      _ = ‖c‖ ^ 2 * ‖A‖ ^ 2 := by rw [matrix_norm_sq_eq_sum_sq]     -- ノルムの定め方
      _ = (‖c‖ * ‖A‖) ^ 2 := product_of_real_powers_is_power_of_product 2 _ _                   -- 積の平方は平方の積
  have h1 : 0 ≤ ‖c • A‖ := (matrix_norm_nonneg_and_eq_zero_iff _).1
  have h2 : 0 ≤ ‖c‖ * ‖A‖ := mul_nonneg (norm_nonneg _) (matrix_norm_nonneg_and_eq_zero_iff _).1
  exact le_antisymm ((nonneg_real_le_iff_sq_le h1 h2).2 hsq.le)
    ((nonneg_real_le_iff_sq_le h2 h1).2 hsq.ge)             -- Step 0

/-- **`matrix_norm_triangle_inequality`** の (3)（人手 Step 5）: `‖A + B‖ ≤ ‖A‖ + ‖B‖`。 -/
theorem matrix_norm_add_le (A B : Matrix n n 𝕂) : ‖A + B‖ ≤ ‖A‖ + ‖B‖ := by
  have hA0 := (matrix_norm_nonneg_and_eq_zero_iff A).1
  have hB0 := (matrix_norm_nonneg_and_eq_zero_iff B).1
  -- 各成分: `|a_{ij} + b_{ij}|² ≤ |a_{ij}|² + 2|a_{ij}||b_{ij}| + |b_{ij}|²`
  have hentry : ∀ i j, ‖A i j + B i j‖ ^ 2 ≤ ‖A i j‖ ^ 2 + 2 * (‖A i j‖ * ‖B i j‖) + ‖B i j‖ ^ 2 :=
    fun i j =>
      calc ‖A i j + B i j‖ ^ 2
          ≤ (‖A i j‖ + ‖B i j‖) ^ 2 :=
            (nonneg_real_le_iff_sq_le (norm_nonneg _) (add_nonneg (norm_nonneg _) (norm_nonneg _))).1
              (absolute_value_of_real_or_complex_basic_properties (A i j) (B i j)).2.1
        _ = ‖A i j‖ ^ 2 + 2 * (‖A i j‖ * ‖B i j‖) + ‖B i j‖ ^ 2 := by ring  -- 分配律
  set S := ∑ i, ∑ j, ‖A i j‖ * ‖B i j‖
  have hsum : ‖A + B‖ ^ 2 ≤ ‖A‖ ^ 2 + 2 * S + ‖B‖ ^ 2 :=
    calc ‖A + B‖ ^ 2
        = ∑ i, ∑ j, ‖A i j + B i j‖ ^ 2 := by rw [matrix_norm_sq_eq_sum_sq]; rfl
                                                           -- ノルムの定め方と `(A+B)_{ij} = a_{ij} + b_{ij}`
      _ ≤ ∑ i, ∑ j, (‖A i j‖ ^ 2 + 2 * (‖A i j‖ * ‖B i j‖) + ‖B i j‖ ^ 2) :=
          finite_sum_of_real_numbers_is_monotone_fintype _ _ fun i =>
            finite_sum_of_real_numbers_is_monotone_fintype _ _ fun j => hentry i j  -- 各項の不等式を加えた
      _ = ∑ i, ∑ j, ‖A i j‖ ^ 2 + 2 * S + ∑ i, ∑ j, ‖B i j‖ ^ 2 := by          -- 有限和の分解と分配律
          simp only [finite_sum_of_real_sums_fintype, S, finite_sum_of_real_scalar_multiples_fintype]
      _ = ‖A‖ ^ 2 + 2 * S + ‖B‖ ^ 2 := by rw [matrix_norm_sq_eq_sum_sq, matrix_norm_sq_eq_sum_sq]
                                                           -- ノルムの定め方
  -- Step 4 を `n²` 個の添字 `(i,j)` に当てる
  have hCS : S ^ 2 ≤ (‖A‖ * ‖B‖) ^ 2 :=
    calc S ^ 2
        = (∑ p : n × n, ‖A p.1 p.2‖ * ‖B p.1 p.2‖) ^ 2 := by
          rw [Fintype.sum_prod_type' (fun i j => ‖A i j‖ * ‖B i j‖)]
      _ ≤ (∑ p : n × n, ‖A p.1 p.2‖ ^ 2) * (∑ p : n × n, ‖B p.1 p.2‖ ^ 2) :=
          real_finite_sum_cauchy_schwarz _ _ _              -- Step 4
      _ = ‖A‖ ^ 2 * ‖B‖ ^ 2 := by
          rw [Fintype.sum_prod_type' (fun i j => ‖A i j‖ ^ 2), Fintype.sum_prod_type' (fun i j => ‖B i j‖ ^ 2),
            matrix_norm_sq_eq_sum_sq,
            matrix_norm_sq_eq_sum_sq]                      -- ノルムの定め方
      _ = (‖A‖ * ‖B‖) ^ 2 := product_of_real_powers_is_power_of_product 2 _ _          -- 積の平方は平方の積
  have hS0 : 0 ≤ S :=
    Finset.sum_nonneg fun i _ => Finset.sum_nonneg fun j _ => mul_nonneg (norm_nonneg _) (norm_nonneg _)
                                                           -- 非負実数の有限和は非負
  have hAB0 : 0 ≤ ‖A‖ * ‖B‖ := mul_nonneg hA0 hB0          -- 非負実数の積は非負
  have hS : S ≤ ‖A‖ * ‖B‖ := (nonneg_real_le_iff_sq_le hS0 hAB0).2 hCS  -- Step 0
  have hsq : ‖A + B‖ ^ 2 ≤ (‖A‖ + ‖B‖) ^ 2 :=
    calc ‖A + B‖ ^ 2
        ≤ ‖A‖ ^ 2 + 2 * S + ‖B‖ ^ 2 := hsum
      _ ≤ ‖A‖ ^ 2 + 2 * (‖A‖ * ‖B‖) + ‖B‖ ^ 2 := by linarith
      _ = (‖A‖ + ‖B‖) ^ 2 := by ring                       -- 分配律
  exact (nonneg_real_le_iff_sq_le (matrix_norm_nonneg_and_eq_zero_iff _).1 (add_nonneg hA0 hB0)).2 hsq
                                                           -- 両辺の平方根をとる（Step 0）

/-- 人手 Step 6 の `A - A_N = (-1)(A_N - A)` の成分の式を、`K = ℝ`・`K = ℂ` のそれぞれで読む。 -/
private theorem real_or_complex_difference_eq_minus_one_mul (a b : 𝕂) : a - b = (-1) * (b - a) := by
  rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hI | hI
  · let e : 𝕂 ≃+* ℝ := RCLike.realRingEquiv hI
    apply e.injective
    rw [map_mul, map_neg, map_one, map_sub, map_sub, real_minus_one_times_is_negation, neg_sub]
  · let e : 𝕂 ≃+* ℂ := RCLike.complexRingEquiv hI
    apply e.injective
    rw [map_mul, map_neg, map_one, map_sub, map_sub, complex_reversed_difference (e b) (e a),
      complex_neg_eq_ofReal_neg_one_mul, Complex.ofReal_neg, Complex.ofReal_one]

/-- 人手 Step 6 の末尾の「`A - A' = O` すなわち `A = A'`」を、`K = ℝ`・`K = ℂ` のそれぞれで読む。 -/
private theorem real_or_complex_matrix_eq_of_difference_eq_zero {A A' : Matrix n n 𝕂} (h : A - A' = 0) :
    A = A' := by
  have hent (i j : n) : A i j - A' i j = 0 := congrFun (congrFun h i) j
  rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hI | hI
  · let e : 𝕂 ≃+* ℝ := RCLike.realRingEquiv hI
    refine Matrix.ext fun i j => e.injective ?_
    exact sub_eq_zero.1 (by rw [← map_sub, hent, map_zero])
  · let e : 𝕂 ≃+* ℂ := RCLike.complexRingEquiv hI
    let f := Fintype.equivFin n                              -- 添字に番号を付ける
    have hmat := (matrix_sub_eq_zero_iff
      (Matrix.of fun i j => e (A (f.symm i) (f.symm j)))
      (Matrix.of fun i j => e (A' (f.symm i) (f.symm j)))).1
      (Matrix.ext fun i j => by
        change e (A (f.symm i) (f.symm j)) - e (A' (f.symm i) (f.symm j)) = 0
        rw [← map_sub, hent, map_zero])                      -- `matrix_difference_zero_iff_equal`
    refine Matrix.ext fun i j => e.injective ?_
    have hij := congrFun (congrFun hmat (f i)) (f j)
    simpa only [Matrix.of_apply, Equiv.symm_apply_apply] using hij

/-- `|1| = 1`: `|1| |1| = |1 · 1| = |1|` と `|1| ≠ 0`（`absolute_value_of_real_or_complex_basic_properties`）による。 -/
theorem real_or_complex_norm_one : ‖(1 : 𝕂)‖ = 1 := by
  have habs := absolute_value_of_real_or_complex_basic_properties (1 : 𝕂) 1
  have hne : ‖(1 : 𝕂)‖ ≠ 0 := fun h => by
    have hre : (1 : ℝ) = 0 := by simpa only [RCLike.one_re, map_zero] using congrArg RCLike.re (habs.2.2.1 h)
    exact one_ne_zero hre
  have hsq : ‖(1 : 𝕂)‖ * ‖(1 : 𝕂)‖ = ‖(1 : 𝕂)‖ := by
    rw [← habs.1, show (1 : 𝕂) * 1 = 1 by real_or_complex_by_components]
  calc ‖(1 : 𝕂)‖ = ‖(1 : 𝕂)‖ * ‖(1 : 𝕂)‖ * ‖(1 : 𝕂)‖⁻¹ := by rw [mul_assoc, mul_inv_cancel₀ hne, mul_one]
    _ = 1 := by rw [hsq, mul_inv_cancel₀ hne]

/-- `|−1| = 1`: `|−1| |−1| = |(−1)(−1)| = |1| = 1` と `|−1| ≥ 0` による。 -/
theorem real_or_complex_norm_neg_one : ‖(-1 : 𝕂)‖ = 1 := by
  have hsq : ‖(-1 : 𝕂)‖ * ‖(-1 : 𝕂)‖ = 1 := by
    rw [← (absolute_value_of_real_or_complex_basic_properties (-1 : 𝕂) (-1)).1,
      show (-1 : 𝕂) * -1 = 1 by real_or_complex_by_components, real_or_complex_norm_one]
  have h0 : 0 ≤ ‖(-1 : 𝕂)‖ := norm_nonneg _
  exact le_antisymm (by nlinarith) (by nlinarith)

/-- `|a − b| = |b − a|`（`K = ℝ`・`K = ℂ` のそれぞれで、絶対値の定義の平方和は符号を変えても同じ）。 -/
theorem real_or_complex_norm_reversed_difference (a b : 𝕂) : ‖a - b‖ = ‖b - a‖ := by
  rw [show a - b = -(b - a) by real_or_complex_by_components, ← RCLike.sqrt_normSq_eq_norm, RCLike.normSq_neg,
    RCLike.sqrt_normSq_eq_norm]

/-- 人手 Step 6 の `|−1| = 1`（`K = ℂ` は `abs_basic_properties` の実数の絶対値の式で読む）。 -/
private theorem real_or_complex_norm_neg_one_by_abs_basic_properties : ‖(-1 : 𝕂)‖ = 1 := by
  rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hI | hI
  · exact real_or_complex_norm_neg_one
  · let e : 𝕂 ≃+* ℂ := RCLike.complexRingEquiv hI
    calc ‖(-1 : 𝕂)‖
        = ‖e (-1 : 𝕂)‖ := (RCLike.norm_to_complex (-1 : 𝕂)).symm
      _ = ‖((-1 : ℝ) : ℂ)‖ := by rw [map_neg, map_one, Complex.ofReal_neg, Complex.ofReal_one]
      _ = |(-1 : ℝ)| := abs_basic_properties_ofReal (-1)
      _ = 1 := by norm_num

/-- 人手 Step 6 の `‖A − B‖ = ‖(−1)(B − A)‖ = ‖B − A‖`（Step 3 を `c = −1` で、と `|−1| = 1`）。 -/
private theorem matrix_norm_reversed_difference_by_minus_one (A B : Matrix n n 𝕂) : ‖A - B‖ = ‖B - A‖ := by
  rw [show A - B = (-1 : 𝕂) • (B - A)
    from Matrix.ext fun i j => real_or_complex_difference_eq_minus_one_mul _ _, matrix_norm_smul,
    real_or_complex_norm_neg_one_by_abs_basic_properties, one_mul]

omit [Fintype n] in
/-- `(A − B) + (B − C) = A − C`（`K = ℝ` または `ℂ`、成分ごとの四則）。 -/
theorem real_or_complex_matrix_difference_split (A B C : Matrix n n 𝕂) : (A - B) + (B - C) = A - C := by
  ext i j
  simp only [Matrix.add_apply, Matrix.sub_apply]
  real_or_complex_by_components

/-- `‖O‖ = 0`（(1) の `‖A‖ = 0 ⟺ A = O`）。 -/
theorem matrix_norm_of_zero_matrix : ‖(0 : Matrix n n 𝕂)‖ = 0 :=
  (matrix_norm_nonneg_and_eq_zero_iff _).2.2 rfl

/-- `‖A − B‖ = ‖B − A‖`（ノルムの定め方の各成分で `|a − b| = |b − a|`）。 -/
theorem matrix_norm_reversed_difference (A B : Matrix n n 𝕂) : ‖A - B‖ = ‖B - A‖ := by
  rw [matrix_norm_eq_sqrt_sum_sq, matrix_norm_eq_sqrt_sum_sq]
  refine congrArg Real.sqrt (Finset.sum_congr rfl fun i _ => Finset.sum_congr rfl fun j _ => ?_)
  rw [Matrix.sub_apply, Matrix.sub_apply, real_or_complex_norm_reversed_difference]

/-- 人手 Step 6 の (4): `A_N → A` かつ `A_N → A'` ならば `A = A'`（収束は `‖A_N − A‖ → 0`）。 -/
theorem matrix_limit_unique (AN : ℕ → Matrix n n 𝕂) (A A' : Matrix n n 𝕂)
    (h : Tendsto (fun N => ‖AN N - A‖) atTop (𝓝 0)) (h' : Tendsto (fun N => ‖AN N - A'‖) atTop (𝓝 0)) :
    A = A' := by
  have hbound : ∀ N, ‖A - A'‖ ≤ ‖AN N - A‖ + ‖AN N - A'‖ := fun N =>
    calc ‖A - A'‖
        = ‖(A - AN N) + (AN N - A')‖ := by rw [real_or_complex_matrix_difference_split]
      _ ≤ ‖A - AN N‖ + ‖AN N - A'‖ := matrix_norm_add_le _ _   -- Step 5
      _ = ‖AN N - A‖ + ‖AN N - A'‖ := by                         -- Step 3（`c = −1`）と `|−1| = 1`
          rw [matrix_norm_reversed_difference_by_minus_one A]
  have hsum : Tendsto (fun N => ‖AN N - A‖ + ‖AN N - A'‖) atTop (𝓝 0) := by
    simpa using h.add h'
  -- 非負の定数が `0` に収束する列で上から抑えられるなら、その定数は `0`
  have hle : ‖A - A'‖ ≤ 0 := ge_of_tendsto hsum (Eventually.of_forall hbound)
  have hzero : ‖A - A'‖ = 0 := le_antisymm hle (matrix_norm_nonneg_and_eq_zero_iff _).1
  exact real_or_complex_matrix_eq_of_difference_eq_zero ((matrix_norm_nonneg_and_eq_zero_iff _).2.1 hzero)   -- Step 2

end Frobenius

/-! ## 人手 Step 7: `K^d` のノルム -/

/-- `def_matrix_norm` の数ベクトルのノルム `‖w‖ = √(Σ_i |w_i|²)`。 -/
theorem vector_norm_eq_sqrt_sum_sq (w : n → 𝕂) :
    ‖WithLp.toLp 2 w‖ = Real.sqrt (∑ i, ‖w i‖ ^ 2) := by
  rw [EuclideanSpace.norm_eq]

/-- `def_matrix_norm` と `definition_of_sqrt_r_positive` の `(√t)² = t`: `‖w‖² = Σ_i |w_i|²`。 -/
theorem vector_norm_sq_eq_sum_sq (w : n → 𝕂) : ‖WithLp.toLp 2 w‖ ^ 2 = ∑ i, ‖w i‖ ^ 2 := by
  rw [vector_norm_eq_sqrt_sum_sq]
  exact (real_sqrt_nonneg_and_sq _ (Finset.sum_nonneg fun _ _ => sq_nonneg _)).2

/-- 人手 Step 7 の (1)（Step 2 の添字 `(i,j)` を `i` にしたもの）: `‖w‖ ≥ 0`、`‖w‖ = 0 ⟺ w = 0`。 -/
theorem vector_norm_nonneg_and_eq_zero_iff (w : n → 𝕂) :
    0 ≤ ‖WithLp.toLp 2 w‖ ∧ (‖WithLp.toLp 2 w‖ = 0 ↔ w = 0) := by
  have h0 : 0 ≤ ‖WithLp.toLp 2 w‖ := by
    rw [vector_norm_eq_sqrt_sum_sq]
    exact (real_sqrt_nonneg_and_sq _ (Finset.sum_nonneg fun _ _ => sq_nonneg _)).1   -- `definition_of_sqrt_r_positive`
  refine ⟨h0, ?_⟩
  calc ‖WithLp.toLp 2 w‖ = 0
      ↔ ‖WithLp.toLp 2 w‖ ^ 2 = 0 :=
        ⟨fun h => by rw [h]; norm_num, fun h => pow_eq_zero_iff two_ne_zero |>.1 h⟩
                                                           -- Step 0（`‖w‖ = 0 ⟺ ‖w‖² = 0`）
    _ ↔ ∑ i, ‖w i‖ ^ 2 = 0 := by rw [vector_norm_sq_eq_sum_sq]
    _ ↔ ∀ i, ‖w i‖ ^ 2 = 0 := by                            -- 非負数の有限和が `0` ⟺ 各項が `0`
        rw [Finset.sum_eq_zero_iff_of_nonneg fun i _ => sq_nonneg _]
        simp only [Finset.mem_univ, true_implies]
    _ ↔ ∀ i, w i = 0 := by                                  -- Step 1 の `|z| = 0 ⟺ z = 0`
        apply forall_congr' fun i => ?_
        simpa only [pow_eq_zero_iff two_ne_zero] using
          (absolute_value_of_real_or_complex_basic_properties (w i) (0 : 𝕂)).2.2
    _ ↔ w = 0 := ⟨fun h => funext h, fun h i => by rw [h]; rfl⟩

/-- 人手 Step 7 の (2)（Step 3 の添字 `(i,j)` を `i` にしたもの）: `‖cw‖ = |c| ‖w‖`。 -/
theorem vector_norm_smul (c : 𝕂) (w : n → 𝕂) :
    ‖WithLp.toLp 2 (c • w)‖ = ‖c‖ * ‖WithLp.toLp 2 w‖ := by
  have hsq : ‖WithLp.toLp 2 (c • w)‖ ^ 2 = (‖c‖ * ‖WithLp.toLp 2 w‖) ^ 2 :=
    calc ‖WithLp.toLp 2 (c • w)‖ ^ 2
        = ∑ i, ‖c * w i‖ ^ 2 := by rw [vector_norm_sq_eq_sum_sq]; rfl
                                                           -- ノルムの定め方と `(cw)_i = c w_i`
      _ = ∑ i, (‖c‖ * ‖w i‖) ^ 2 := by
          refine Finset.sum_congr rfl fun i _ => ?_
          rw [(absolute_value_of_real_or_complex_basic_properties c (w i)).1]
      _ = ∑ i, ‖c‖ ^ 2 * ‖w i‖ ^ 2 := by simp only [← product_of_real_powers_is_power_of_product]      -- 積の平方は平方の積
      _ = ‖c‖ ^ 2 * ∑ i, ‖w i‖ ^ 2 := finite_sum_of_real_scalar_multiples_fintype _ _    -- 有限和についての分配律
      _ = ‖c‖ ^ 2 * ‖WithLp.toLp 2 w‖ ^ 2 := by rw [vector_norm_sq_eq_sum_sq]  -- ノルムの定め方
      _ = (‖c‖ * ‖WithLp.toLp 2 w‖) ^ 2 := product_of_real_powers_is_power_of_product 2 _ _  -- 積の平方は平方の積
  have h1 : 0 ≤ ‖WithLp.toLp 2 (c • w)‖ := (vector_norm_nonneg_and_eq_zero_iff _).1
  have h2 : 0 ≤ ‖c‖ * ‖WithLp.toLp 2 w‖ := mul_nonneg (norm_nonneg _) (vector_norm_nonneg_and_eq_zero_iff _).1
  exact le_antisymm ((nonneg_real_le_iff_sq_le h1 h2).2 hsq.le)
    ((nonneg_real_le_iff_sq_le h2 h1).2 hsq.ge)             -- Step 0

/-- 人手 Step 7 の (3)（Step 5 の添字 `(i,j)` を `i` にしたもの）: `‖v + w‖ ≤ ‖v‖ + ‖w‖`。 -/
theorem vector_norm_add_le (v w : n → 𝕂) :
    ‖WithLp.toLp 2 (v + w)‖ ≤ ‖WithLp.toLp 2 v‖ + ‖WithLp.toLp 2 w‖ := by
  have hv0 := (vector_norm_nonneg_and_eq_zero_iff v).1
  have hw0 := (vector_norm_nonneg_and_eq_zero_iff w).1
  -- 各成分: `|v_i + w_i|² ≤ |v_i|² + 2|v_i||w_i| + |w_i|²`
  have hentry : ∀ i, ‖v i + w i‖ ^ 2 ≤ ‖v i‖ ^ 2 + 2 * (‖v i‖ * ‖w i‖) + ‖w i‖ ^ 2 := fun i =>
    calc ‖v i + w i‖ ^ 2
        ≤ (‖v i‖ + ‖w i‖) ^ 2 :=
          (nonneg_real_le_iff_sq_le (norm_nonneg _) (add_nonneg (norm_nonneg _) (norm_nonneg _))).1
            (absolute_value_of_real_or_complex_basic_properties (v i) (w i)).2.1
      _ = ‖v i‖ ^ 2 + 2 * (‖v i‖ * ‖w i‖) + ‖w i‖ ^ 2 := by ring  -- 分配律
  set S := ∑ i, ‖v i‖ * ‖w i‖
  have hsum : ‖WithLp.toLp 2 (v + w)‖ ^ 2 ≤ ‖WithLp.toLp 2 v‖ ^ 2 + 2 * S + ‖WithLp.toLp 2 w‖ ^ 2 :=
    calc ‖WithLp.toLp 2 (v + w)‖ ^ 2
        = ∑ i, ‖v i + w i‖ ^ 2 := by rw [vector_norm_sq_eq_sum_sq]; rfl
                                                           -- ノルムの定め方と `(v+w)_i = v_i + w_i`
      _ ≤ ∑ i, (‖v i‖ ^ 2 + 2 * (‖v i‖ * ‖w i‖) + ‖w i‖ ^ 2) :=
          finite_sum_of_real_numbers_is_monotone_fintype _ _ fun i => hentry i             -- 各項の不等式を加えた
      _ = ∑ i, ‖v i‖ ^ 2 + 2 * S + ∑ i, ‖w i‖ ^ 2 := by    -- 有限和の分解と分配律
          simp only [finite_sum_of_real_sums_fintype, S, finite_sum_of_real_scalar_multiples_fintype]
      _ = ‖WithLp.toLp 2 v‖ ^ 2 + 2 * S + ‖WithLp.toLp 2 w‖ ^ 2 := by
          rw [vector_norm_sq_eq_sum_sq, vector_norm_sq_eq_sum_sq]   -- ノルムの定め方
  -- Step 4 を `d` 個の添字 `i` に当てる
  have hCS : S ^ 2 ≤ (‖WithLp.toLp 2 v‖ * ‖WithLp.toLp 2 w‖) ^ 2 :=
    calc S ^ 2
        ≤ (∑ i, ‖v i‖ ^ 2) * (∑ i, ‖w i‖ ^ 2) := real_finite_sum_cauchy_schwarz _ _ _  -- Step 4
      _ = ‖WithLp.toLp 2 v‖ ^ 2 * ‖WithLp.toLp 2 w‖ ^ 2 := by
          rw [vector_norm_sq_eq_sum_sq, vector_norm_sq_eq_sum_sq]   -- ノルムの定め方
      _ = (‖WithLp.toLp 2 v‖ * ‖WithLp.toLp 2 w‖) ^ 2 := product_of_real_powers_is_power_of_product 2 _ _  -- 積の平方は平方の積
  have hS0 : 0 ≤ S := Finset.sum_nonneg fun i _ => mul_nonneg (norm_nonneg _) (norm_nonneg _)
                                                           -- 非負実数の有限和は非負
  have hvw0 : 0 ≤ ‖WithLp.toLp 2 v‖ * ‖WithLp.toLp 2 w‖ := mul_nonneg hv0 hw0  -- 非負実数の積は非負
  have hS : S ≤ ‖WithLp.toLp 2 v‖ * ‖WithLp.toLp 2 w‖ := (nonneg_real_le_iff_sq_le hS0 hvw0).2 hCS  -- Step 0
  have hsq : ‖WithLp.toLp 2 (v + w)‖ ^ 2 ≤ (‖WithLp.toLp 2 v‖ + ‖WithLp.toLp 2 w‖) ^ 2 :=
    calc ‖WithLp.toLp 2 (v + w)‖ ^ 2
        ≤ ‖WithLp.toLp 2 v‖ ^ 2 + 2 * S + ‖WithLp.toLp 2 w‖ ^ 2 := hsum
      _ ≤ ‖WithLp.toLp 2 v‖ ^ 2 + 2 * (‖WithLp.toLp 2 v‖ * ‖WithLp.toLp 2 w‖) + ‖WithLp.toLp 2 w‖ ^ 2 := by
          linarith
      _ = (‖WithLp.toLp 2 v‖ + ‖WithLp.toLp 2 w‖) ^ 2 := by ring  -- 分配律
  exact (nonneg_real_le_iff_sq_le (vector_norm_nonneg_and_eq_zero_iff _).1 (add_nonneg hv0 hw0)).2 hsq
                                                           -- 両辺の平方根をとる（Step 0）

end Ising2D
