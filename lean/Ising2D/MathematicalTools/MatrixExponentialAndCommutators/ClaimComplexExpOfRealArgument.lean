/-
# 実数の exp と複素数の exp は実数上で一致する（具体版）

対応する人手証明（正本は `structured-latex/content/003_exp_linear_map.ts`）:

* `exp_linear_map_012_claim_complex_exp_of_real_argument`（ラベル **`complex_exp_of_real_argument`**）

原文の主張: `x ∈ ℝ` について `exp(x_ℂ) = (exp(x))_ℂ`。人手の `r_ℂ` は Lean の `(r : ℂ)`、左辺の複素数の exp は
`Complex.exp`、右辺の内側の実数の exp は `Real.exp` である（`def_scalar_exp` との一致は `ClaimScalarExpProductAndZero.lean`）。

| 人手の段 | Lean |
| --- | --- |
| 準備の和の鎖 `a_ℂ + b_ℂ = (a+b)_ℂ` | `complex_exp_of_real_argument_add` |
| 準備の積の鎖 `a_ℂ b_ℂ = (ab)_ℂ` | `complex_exp_of_real_argument_mul` |
| 準備の差の鎖 `a_ℂ − b_ℂ = (a−b)_ℂ` | `complex_exp_of_real_argument_sub` |
| 冪の帰納法 `(x_ℂ)^m = (x^m)_ℂ` | `complex_exp_of_real_argument_pow` |
| 項の鎖 `(x_ℂ)^m/m! = (x^m/m!)_ℂ` | `complex_exp_of_real_argument_term` |
| 部分和の帰納法 `Σ_{m=0}^{N}(x_ℂ)^m/m! = (E_N)_ℂ` | `complex_exp_of_real_argument_partial_sum` |
| `(E_N)_ℂ → (exp(x))_ℂ` の鎖（`scalar_exp_is_limit_of_partial_sums` を `K = ℝ` で） | `complex_exp_of_real_argument_tendsto_real` |
| `(E_N)_ℂ → exp(x_ℂ)` の鎖（`scalar_exp_is_limit_of_partial_sums` を `K = ℂ` で） | `complex_exp_of_real_argument_tendsto_complex` |
| 結び（`matrix_norm_triangle_inequality` (4) の極限の一意性） | `complex_exp_of_real_argument` |

人手は `ℂ` の列の収束を `def_matrix_norm` の 1 行 1 列の行列の収束として読み、1 行 1 列の行列の差とノルムの鎖
（`[u]_ℂ − [v]_ℂ = [u − v]_ℂ`、`‖[w]_ℂ‖ = |w|`）で数の差の絶対値へ移す。Lean の `ℂ` の列の収束は
`‖a_N − a‖ → 0`（`tendsto_iff_norm_sub_tendsto_zero`）で、`ℂ` のノルムは絶対値なので、この読み替えの段は無い。
極限の一意性 `matrix_norm_triangle_inequality` (4) は具体版 `matrix_limit_unique` を引く。
人手が引く演算律（`real_zero_times_is_zero`・`real_times_zero_is_zero`・`real_minus_zero_is_self`・`multiply_by_minus_one`）と
`abs_basic_properties` (6)（`|a_ℂ| = |a|`）はそれぞれの具体版を引く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Mathlib.Analysis.SpecialFunctions.Exponential
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpIsLimitOfPartialSums
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.DefinitionMatrixNorm
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSqrtNonnegativeExistenceUniqueness
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimAbsBasicProperties

namespace Ising2D

open Filter Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup

private def expOneByOne (w : ℂ) : Matrix (Fin 1) (Fin 1) ℂ := Matrix.of fun _ _ => w

private theorem expOneByOne_sub (u v : ℂ) :
    expOneByOne u - expOneByOne v = expOneByOne (u - v) := by
  ext i j
  rfl

private theorem norm_expOneByOne (w : ℂ) : ‖expOneByOne w‖ = ‖w‖ := by
  calc ‖expOneByOne w‖
      = Real.sqrt (∑ i, ∑ j, ‖expOneByOne w i j‖ ^ 2) :=
        matrix_frobenius_norm_eq_sqrt_sum_sq _
    _ = Real.sqrt (‖expOneByOne w 0 0‖ ^ 2) := by
        rw [Fin.sum_univ_one, Fin.sum_univ_one]
    _ = Real.sqrt (‖w‖ ^ 2) := rfl
    _ = ‖w‖ := (sqrt_nonnegative_existence_uniqueness _ (sq_nonneg _)).unique
        (real_sqrt_nonneg_and_sq _ (sq_nonneg _)) ⟨norm_nonneg w, rfl⟩

/-- **`complex_exp_of_real_argument` の準備の和の鎖**: `a_ℂ + b_ℂ = (a+b)_ℂ`。 -/
theorem complex_exp_of_real_argument_add (a b : ℝ) : (a : ℂ) + (b : ℂ) = ((a + b : ℝ) : ℂ) :=
  calc (a : ℂ) + (b : ℂ)
      = (⟨a, 0⟩ : ℂ) + ⟨b, 0⟩ := by rw [complex_ofReal_eq_mk, complex_ofReal_eq_mk]
                                        -- `inclusion_rr_to_cc`
    _ = ⟨a + b, 0 + 0⟩ := complex_mk_add_mk a 0 b 0
                                        -- `definition_of_cc` の和
    _ = ⟨a + b, 0⟩ := by rw [add_zero]
                                        -- `0 + 0 = 0`
    _ = ((a + b : ℝ) : ℂ) := (complex_ofReal_eq_mk _).symm
                                        -- `inclusion_rr_to_cc`

/-- **`complex_exp_of_real_argument` の準備の積の鎖**: `a_ℂ b_ℂ = (ab)_ℂ`。 -/
theorem complex_exp_of_real_argument_mul (a b : ℝ) : (a : ℂ) * (b : ℂ) = ((a * b : ℝ) : ℂ) :=
  calc (a : ℂ) * (b : ℂ)
      = (⟨a, 0⟩ : ℂ) * ⟨b, 0⟩ := by rw [complex_ofReal_eq_mk, complex_ofReal_eq_mk]
                                        -- `inclusion_rr_to_cc`
    _ = ⟨a * b - 0 * 0, a * 0 + 0 * b⟩ := complex_mk_mul_mk a 0 b 0
                                        -- `definition_of_cc` の積
    _ = ⟨a * b - 0, a * 0 + 0 * b⟩ := by rw [real_zero_times_is_zero 0]
                                        -- `real_zero_times_is_zero`（`x → 0`）
    _ = ⟨a * b - 0, 0 + 0 * b⟩ := by rw [real_times_zero_is_zero a]
                                        -- `real_times_zero_is_zero`（`x → a`）
    _ = ⟨a * b - 0, 0 + 0⟩ := by rw [real_zero_times_is_zero b]
                                        -- `real_zero_times_is_zero`（`x → b`）
    _ = ⟨a * b, 0 + 0⟩ := by rw [real_minus_zero_is_self (a * b)]
                                        -- `real_minus_zero_is_self`（`a → ab`）
    _ = ⟨a * b, 0⟩ := by rw [add_zero]
                                        -- `0 + 0 = 0`
    _ = ((a * b : ℝ) : ℂ) := (complex_ofReal_eq_mk _).symm
                                        -- `inclusion_rr_to_cc`

/-- **`complex_exp_of_real_argument` の準備の差の鎖**: `a_ℂ − b_ℂ = (a−b)_ℂ`。 -/
theorem complex_exp_of_real_argument_sub (a b : ℝ) : (a : ℂ) - (b : ℂ) = ((a - b : ℝ) : ℂ) :=
  calc (a : ℂ) - (b : ℂ)
      = (a : ℂ) + -(b : ℂ) := complex_sub_eq_add_neg _ _
                                        -- `ℂ` の差は加法の逆元を足すこと（`def_complex_difference`）
    _ = (a : ℂ) + ((-1 : ℝ) : ℂ) * (b : ℂ) := by rw [complex_neg_eq_ofReal_neg_one_mul]
                                        -- `multiply_by_minus_one`（`-1_ℂ` は `inclusion_rr_to_cc` の略記の `r = -1`）
    _ = (a : ℂ) + (((-1) * b : ℝ) : ℂ) := by rw [complex_exp_of_real_argument_mul]
                                        -- 上の積の鎖
    _ = ((a + (-1) * b : ℝ) : ℂ) := complex_exp_of_real_argument_add _ _
                                        -- 上の和の鎖
    _ = ((a - b : ℝ) : ℂ) := by rw [real_minus_one_times_is_negation, ← sub_eq_add_neg]
                                        -- `real_minus_one_times_is_negation`、実数の差の定義

/-- **`complex_exp_of_real_argument` の冪の帰納法**: `m ∈ ℤ_{≥0}` について `(x_ℂ)^m = (x^m)_ℂ`。 -/
theorem complex_exp_of_real_argument_pow (x : ℝ) : ∀ m : ℕ, (x : ℂ) ^ m = ((x ^ m : ℝ) : ℂ)
  | 0 =>
    calc (x : ℂ) ^ 0
        = 1 := pow_zero _
                                        -- 冪の約束 `x^0 := 1` を `K = ℂ` で
      _ = ((x ^ 0 : ℝ) : ℂ) := by rw [complex_one_eq_ofReal_one, pow_zero]
                                        -- `1_ℂ` は `inclusion_rr_to_cc` の略記の `r = 1`、冪の約束 `x^0 := 1` を `K = ℝ` で
  | m + 1 =>
    calc (x : ℂ) ^ (m + 1)
        = (x : ℂ) ^ m * (x : ℂ) := pow_succ _ _
                                        -- 冪の約束 `x^{m+1} := x^m x` を `K = ℂ` で
      _ = ((x ^ m : ℝ) : ℂ) * (x : ℂ) := by rw [complex_exp_of_real_argument_pow x m]
                                        -- 帰納法の仮定
      _ = ((x ^ m * x : ℝ) : ℂ) := complex_exp_of_real_argument_mul _ _
                                        -- 上の積の鎖
      _ = ((x ^ (m + 1) : ℝ) : ℂ) := by rw [← pow_succ]
                                        -- 冪の約束 `x^{m+1} := x^m x` を `K = ℝ` で

/-- **`complex_exp_of_real_argument` の項の鎖**: `(x_ℂ)^m/m! = (x^m/m!)_ℂ`。 -/
theorem complex_exp_of_real_argument_term (x : ℝ) (m : ℕ) :
    (x : ℂ) ^ m / (m.factorial : ℂ) = ((x ^ m / (m.factorial : ℝ) : ℝ) : ℂ) :=
  calc (x : ℂ) ^ m / (m.factorial : ℂ)
      = ((1 / (m.factorial : ℝ) : ℝ) : ℂ) * (x : ℂ) ^ m := by
        rw [real_inclusion_div_by_components _ _ (Nat.cast_ne_zero.mpr m.factorial_ne_zero), Complex.ofReal_one,
          Complex.ofReal_natCast, div_eq_mul_inv, div_eq_mul_inv]
        generalize (x : ℂ) ^ m = p, ((m.factorial : ℂ))⁻¹ = q
        complex_by_components
                                        -- `K = ℂ` の `x^m/m!` は実数係数 `1/m!` を `inclusion_rr_to_cc` で掛けたもの
                                        -- （`scalar_exp_is_limit_of_partial_sums` の Step 2、`def_exp`）
    _ = ((1 / (m.factorial : ℝ) : ℝ) : ℂ) * ((x ^ m : ℝ) : ℂ) := by
        rw [complex_exp_of_real_argument_pow]
                                        -- 上の `(x_ℂ)^m = (x^m)_ℂ`
    _ = ((1 / (m.factorial : ℝ) * x ^ m : ℝ) : ℂ) := complex_exp_of_real_argument_mul _ _
                                        -- 上の積の鎖
    _ = ((x ^ m / (m.factorial : ℝ) : ℝ) : ℂ) := by rw [one_div_mul_eq_div]
                                        -- 実数の四則

/-- **`complex_exp_of_real_argument` の部分和の帰納法**: `E_N := Σ_{m=0}^{N} x^m/m! ∈ ℝ` について
`Σ_{m=0}^{N}(x_ℂ)^m/m! = (E_N)_ℂ`。 -/
theorem complex_exp_of_real_argument_partial_sum (x : ℝ) : ∀ N : ℕ,
    ∑ m ∈ Finset.range (N + 1), (x : ℂ) ^ m / (m.factorial : ℂ)
      = ((∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ) : ℝ) : ℂ)
  | 0 =>
    calc ∑ m ∈ Finset.range (0 + 1), (x : ℂ) ^ m / (m.factorial : ℂ)
        = (x : ℂ) ^ 0 / ((0 : ℕ).factorial : ℂ) := Finset.sum_range_one _
                                        -- 和は `m = 0` の 1 項だけ
      _ = ((x ^ 0 / ((0 : ℕ).factorial : ℝ) : ℝ) : ℂ) := complex_exp_of_real_argument_term x 0
                                        -- 上の項の鎖
      _ = ((∑ m ∈ Finset.range (0 + 1), x ^ m / (m.factorial : ℝ) : ℝ) : ℂ) := by
          rw [Finset.sum_range_one]
                                        -- `E_0` の定義
  | N + 1 =>
    calc ∑ m ∈ Finset.range (N + 1 + 1), (x : ℂ) ^ m / (m.factorial : ℂ)
        = ∑ m ∈ Finset.range (N + 1), (x : ℂ) ^ m / (m.factorial : ℂ)
            + (x : ℂ) ^ (N + 1) / ((N + 1).factorial : ℂ) := Finset.sum_range_succ _ _
                                        -- 有限和の最後の項を分ける
      _ = ((∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ) : ℝ) : ℂ)
            + (x : ℂ) ^ (N + 1) / ((N + 1).factorial : ℂ) := by
          rw [complex_exp_of_real_argument_partial_sum x N]
                                        -- 帰納法の仮定
      _ = ((∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ) : ℝ) : ℂ)
            + ((x ^ (N + 1) / ((N + 1).factorial : ℝ) : ℝ) : ℂ) := by
          rw [complex_exp_of_real_argument_term]
                                        -- 上の項の鎖
      _ = ((∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ)
            + x ^ (N + 1) / ((N + 1).factorial : ℝ) : ℝ) : ℂ) := complex_exp_of_real_argument_add _ _
                                        -- 上の和の鎖
      _ = ((∑ m ∈ Finset.range (N + 1 + 1), x ^ m / (m.factorial : ℝ) : ℝ) : ℂ) := by
          rw [Finset.sum_range_succ _ (N + 1)]
                                        -- `E_{N+1}` の定義と、有限和の最後の項を分ける

/-- **`complex_exp_of_real_argument` の `(E_N)_ℂ → (exp(x))_ℂ` の鎖**: `|(E_N)_ℂ − (exp(x))_ℂ| → 0`。 -/
theorem complex_exp_of_real_argument_tendsto_real (x : ℝ) :
    Tendsto (fun N => ((∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ) : ℝ) : ℂ)) atTop
      (𝓝 ((Real.exp x : ℝ) : ℂ)) := by
  refine tendsto_iff_norm_sub_tendsto_zero.2 ?_
  have hR := tendsto_iff_norm_sub_tendsto_zero.1 (real_exp_partial_sum_tendsto x)
                                        -- `scalar_exp_is_limit_of_partial_sums` を `K = ℝ` で
  refine hR.congr fun N => ?_
  calc ‖∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ) - Real.exp x‖
      = ‖((∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ) - Real.exp x : ℝ) : ℂ)‖ := by
        rw [abs_basic_properties_ofReal]; rfl
                                        -- `abs_basic_properties` (6) を右辺から左辺へ
    _ = ‖((∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ) : ℝ) : ℂ) - ((Real.exp x : ℝ) : ℂ)‖ := by
        rw [complex_exp_of_real_argument_sub]
                                        -- 上の差の鎖を右辺から左辺へ

/-- **`complex_exp_of_real_argument` の `(E_N)_ℂ → exp(x_ℂ)` の鎖**: `|(E_N)_ℂ − exp(x_ℂ)| → 0`。 -/
theorem complex_exp_of_real_argument_tendsto_complex (x : ℝ) :
    Tendsto (fun N => ((∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ) : ℝ) : ℂ)) atTop
      (𝓝 (Complex.exp (x : ℂ))) :=
  ((CheckFermiSetup.complex_exp_partial_sum_tendsto (x : ℂ)).1).congr fun N =>
    complex_exp_of_real_argument_partial_sum x N
                                        -- `scalar_exp_is_limit_of_partial_sums` を `K = ℂ` で、上の部分和の鎖

/-- **`complex_exp_of_real_argument`**: `x ∈ ℝ` について `exp(x_ℂ) = (exp(x))_ℂ`。
左辺は複素数の exp、右辺の内側は実数の exp である（`def_scalar_exp`）。 -/
theorem complex_exp_of_real_argument (x : ℝ) : Complex.exp (x : ℂ) = ((Real.exp x : ℝ) : ℂ) :=
  by
    let E : ℕ → ℂ := fun N => ((∑ m ∈ Finset.range (N + 1), x ^ m / (m.factorial : ℝ) : ℝ) : ℂ)
    have hnorm (z : ℂ) (hz : Tendsto E atTop (𝓝 z)) :
        Tendsto (fun N => ‖expOneByOne (E N) - expOneByOne z‖) atTop (𝓝 0) := by
      have hz0 := tendsto_iff_norm_sub_tendsto_zero.mp hz
      convert hz0 using 1
      ext N
      rw [expOneByOne_sub, norm_expOneByOne]
    have hmat := matrix_limit_unique (fun N => expOneByOne (E N))
      (expOneByOne (Complex.exp (x : ℂ))) (expOneByOne ((Real.exp x : ℝ) : ℂ))
      (hnorm _ (complex_exp_of_real_argument_tendsto_complex x))
      (hnorm _ (complex_exp_of_real_argument_tendsto_real x))
    exact congrArg (fun A : Matrix (Fin 1) (Fin 1) ℂ => A 0 0) hmat

end Ising2D
