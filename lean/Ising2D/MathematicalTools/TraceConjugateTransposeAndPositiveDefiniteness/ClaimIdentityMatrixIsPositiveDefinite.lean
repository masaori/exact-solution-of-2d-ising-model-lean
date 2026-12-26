/-
# 単位行列は正定値（**具体版**）

対応する人手証明のラベル: `identity_matrix_is_positive_definite`
（`structured-latex/content/009_eigenvalues_of_V.ts` の `eigenvalues_of_V_claim_identity_matrix_is_positive_definite`）。

## 人手証明との対応

| 人手 | Lean（具体版） |
| --- | --- |
| エルミート性の成分の 5 行（`def_hermitian_positive_definite` → `def_identity_matrix` → `\overline{δ_{lk}} = δ_{lk}` → `δ_{lk} = δ_{kl}` → `def_identity_matrix`） | `identity_matrix_is_positive_definite` の `hherm` の `calc` の 5 段 |
| `δ_{ij}` は `1_ℂ` か `0_ℂ` なので `\overline{δ_{ij}} = δ_{ij}`（`complex_conjugate_of_real_inclusion`）、`i = j ⟺ j = i` なので `δ_{ij} = δ_{ji}` | `star_kroneckerDelta`（`ClaimTraceOfPositiveDefiniteIsPositive.lean`）、`hherm` の 4 段目 |
| 正値性の `x^*Ix` の 7 行 | 同じ定理の `hval` の `calc` の 7 段 |
| `x ≠ 0` なので `x_{k_0} ≠ 0_ℂ` を満たす `k_0` がある（`def_zero_matrix`）、`abs_basic_properties` (3) より `|x_{k_0}| ≠ 0` | 同じ定理の `k₀`・`hk₀`・`habs` |
| `Σ_k |x_k|^2 ≥ |x_{k_0}|^2 > 0` の 2 行 | 同じ定理の `hpos` の `calc` の 2 段 |

- 人手の行列 `I ∈ Mat(n,ℂ)` は `Matrix (Fin n) (Fin n) ℂ` の `1`、数ベクトル `x ∈ ℂ^n` は `Fin n → ℂ` である。
  添字 `{1,…,n}` の行列の正定値は、`trace_of_positive_definite_is_positive` と同じく主張の中に条件を書き下す。
- 人手の `n ∈ ℤ_{≥1}` は仮定 `1 ≤ n` で受け取る。使うのは `real_inclusion_preserves_finite_sum` の具体版
  `real_inclusion_of_finite_sum_fintype` が添字の集合が空でないことを要るところだけである。
- 人手の `|x_k|` は Lean の `‖x k‖`（`def_abs_arg`。`DefinitionComplexAbsoluteValue.lean`）。`abs_basic_properties` の
  `|z| = 0 ⟺ z = 0_ℂ` は具体版 `abs_basic_properties_eq_zero_iff` を引く。
- 人手の「`k ≠ k_0` の項は実数の二乗で `≥ 0`」は`finite_sum_of_nonnegative_reals_is_at_least_each_term` の具体版と mathlib の `sq_nonneg` で受ける。
  「非零の実数の二乗は正」は `pow_pos`（`|x_{k_0}| ≥ 0` と `|x_{k_0}| ≠ 0` から `|x_{k_0}| > 0`）で受ける。
- `Mat(2^M, ℂ)` の場合（`TensorPow M`）は `identity_matrix_is_positive_definite_tensorPow` で、`congruence_preserves_positive_definite_tensorPow`
  （`ClaimTensorPowPositiveDefiniteCongruenceRealMultipleAndTrace.lean`）と同じく、`ν^{-1}` で番号へ移した成分の行列
  （`I` の成分は `def_identity_matrix` の `δ_{ik}`）について人手の主張を引く。人手の主張は任意の `n` について述べてあり、ここはその `2^M` の場合である。

## 必要十分版

置かない。主張は特定の行列 `I` の性質で、正定値の定義（共役転置・`x^*Ax`・`ℝ_{>0}`）と `δ` の値がそのまま効いている。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowPositiveDefiniteCongruenceRealMultipleAndTrace
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTraceOfPositiveDefiniteIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexConjugateTimesSelf
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimAbsBasicProperties

namespace Ising2D

open Matrix

/-- **人手 `identity_matrix_is_positive_definite`**: `n ∈ ℤ_{≥1}` について、`I ∈ Mat(n,ℂ)` は正定値である
（`I^* = I` で、零でない全ての `x ∈ ℂ^n` について `x^*Ix = r_ℂ` を満たす `r ∈ ℝ_{>0}` がある）。 -/
theorem identity_matrix_is_positive_definite {n : ℕ} (hn : 1 ≤ n) :
    ((1 : Matrix (Fin n) (Fin n) ℂ)ᴴ = 1 ∧
      ∀ x : Fin n → ℂ, x ≠ 0 →
        ∃ r : ℝ, 0 < r ∧ conjugateBilinearValue x (1 : Matrix (Fin n) (Fin n) ℂ) x = (r : ℂ)) := by
  -- エルミート性: 成分の 5 行
  have hherm : (1 : Matrix (Fin n) (Fin n) ℂ)ᴴ = 1 :=
    Matrix.ext fun k l =>
      calc (1 : Matrix (Fin n) (Fin n) ℂ)ᴴ k l
          = star ((1 : Matrix (Fin n) (Fin n) ℂ) l k) := matrix_fin_conjTranspose_apply _ k l  -- `def_hermitian_positive_definite`
        _ = star (kroneckerDelta l k) := by rw [identity_matrix_apply]            -- `def_identity_matrix`
        _ = kroneckerDelta l k := star_kroneckerDelta l k                         -- `\overline{δ_{lk}} = δ_{lk}`
        _ = kroneckerDelta k l := by                                              -- `δ_{lk} = δ_{kl}`（`l = k ⟺ k = l`）
          simp only [kroneckerDelta, eq_comm]
        _ = (1 : Matrix (Fin n) (Fin n) ℂ) k l := (identity_matrix_apply k l).symm  -- `def_identity_matrix`
  refine ⟨hherm, fun x hx => ?_⟩
  haveI : Nonempty (Fin n) := ⟨⟨0, hn⟩⟩                                          -- `n ∈ ℤ_{≥1}` なので添字の集合は空でない
  -- 正値性: `x^*Ix` の 7 行
  have hval : conjugateBilinearValue x (1 : Matrix (Fin n) (Fin n) ℂ) x = ((∑ k, ‖x k‖ ^ 2 : ℝ) : ℂ) :=
    calc conjugateBilinearValue x (1 : Matrix (Fin n) (Fin n) ℂ) x
        = ∑ k, ∑ l, (star (x k) * (1 : Matrix (Fin n) (Fin n) ℂ) k l) * x l := rfl  -- `def_conjugate_bilinear_value`
      _ = ∑ k, ∑ l, star (x k) * ((1 : Matrix (Fin n) (Fin n) ℂ) k l * x l) :=      -- 積の結合律を各項へ（`complex_numbers_form_a_field`）
          Finset.sum_congr rfl fun k _ => Finset.sum_congr rfl fun l _ =>
            complex_numbers_form_a_field_mul_assoc _ _ _
      _ = ∑ k, star (x k) * ∑ l, (1 : Matrix (Fin n) (Fin n) ℂ) k l * x l :=        -- 分配律を項の数だけ繰り返す（`complex_numbers_form_a_field`）
          Finset.sum_congr rfl fun k _ => (complex_mul_finset_sum_by_components _ _ _).symm
      _ = ∑ k, star (x k) * ((1 : Matrix (Fin n) (Fin n) ℂ) *ᵥ x) k :=              -- `mat_mult`
          Finset.sum_congr rfl fun k _ => by rw [mulVec_apply_sum]
      _ = ∑ k, star (x k) * x k := by rw [identity_matrix_mulVec]                   -- `identity_matrix_is_left_unit_of_mat_mult`
      _ = ∑ k, ((‖x k‖ ^ 2 : ℝ) : ℂ) :=                                             -- `complex_conjugate_times_self` を各項へ
          Finset.sum_congr rfl fun k _ => complex_conjugate_times_self (x k)
      _ = ((∑ k, ‖x k‖ ^ 2 : ℝ) : ℂ) := real_inclusion_of_finite_sum_fintype _       -- `real_inclusion_preserves_finite_sum`
  -- `x ≠ 0` なので `x_{k_0} ≠ 0_ℂ` を満たす `k_0` がある（`def_zero_matrix` の零ベクトル。数ベクトルの等号は成分ごと）
  obtain ⟨k₀, hk₀⟩ : ∃ k₀, x k₀ ≠ 0 := by
    by_contra h
    exact hx (funext fun k => (not_not.1 fun hk => h ⟨k, hk⟩).trans (vec_zero_apply k).symm)
  -- `abs_basic_properties` (3) より `|x_{k_0}| ≠ 0`。`|x_{k_0}| ∈ ℝ_{≥0}`（`def_abs_arg`）
  have habs : ‖x k₀‖ ≠ 0 := by
    intro h
    exact hk₀ ((abs_basic_properties_eq_zero_iff (x k₀)).mp h)
  have hpos : ∑ k, ‖x k‖ ^ 2 > 0 :=
    calc ∑ k, ‖x k‖ ^ 2
        ≥ ‖x k₀‖ ^ 2 :=                                                           -- `k ≠ k_0` の項は実数の二乗で `≥ 0`
          finite_sum_of_nonnegative_reals_ge_term_fintype _ (fun k => sq_nonneg ‖x k‖) k₀
      _ > 0 := pow_pos (lt_of_le_of_ne (norm_nonneg _) (Ne.symm habs)) 2         -- 非零の実数の二乗は正
  exact ⟨∑ k, ‖x k‖ ^ 2, hpos, hval⟩

/-- **人手 `identity_matrix_is_positive_definite`**（`Mat(2^M, ℂ)`）: `I ∈ TensorPow M` は正定値である。 -/
theorem identity_matrix_is_positive_definite_tensorPow {M : ℕ} (hd : 1 ≤ Fintype.card (Conf M)) :
    IsPositiveDefiniteTensorPow hd (1 : TensorPow M) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  have hpd := isPositiveDefiniteTensorPow_iff_by_kronecker_numbering M hd n hord σ hσ
  -- `n ∈ ℤ_{≥1}`: 全ての成分が `1` の多重添字の番号 `k` があるので `{1,…,n}` は空でない
  obtain ⟨k₀, _⟩ := hord (fun _ => 0)
  have hn : 1 ≤ n := Nat.one_le_iff_ne_zero.2 fun h => by subst h; exact k₀.elim0
  -- `I ∈ TensorPow M` を番号で読んだ成分の行列は `I ∈ Mat(n,ℂ)`（両方の成分が `δ_{ik}`。`def_identity_matrix`）
  refine (hpd 1 1 fun i k => ?_).2 (identity_matrix_is_positive_definite hn)  -- `identity_matrix_is_positive_definite` の `n → 2^M`
  rw [tensorPow_one_apply_eq_identity_matrix M n σ hσ i k, identity_matrix_apply]

end Ising2D
