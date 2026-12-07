/-
# 行列ノルムの基本性質（非退化性・斉次性・三角不等式・極限の一意性）（具体版）

正本: `structured-latex/content/002_linear_space_general.ts`
（`linear_space_general_002c_claim_matrix_norm_triangle_inequality`、ラベル **`matrix_norm_triangle_inequality`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| Step 0 `u, v ∈ ℝ_{≥0}` について `u ≤ v ⟺ u² ≤ v²` | `nonneg_real_le_iff_sq_le` |
| `def_matrix_norm` の `‖A‖² = Σ_i Σ_j |a_{ij}|²`（`(√t)² = t`） | `matrix_norm_sq_eq_sum_sq`・`matrix_norm_eq_sqrt_sum_sq` |
| Step 2 (1) `‖A‖ ≥ 0`、`‖A‖ = 0 ⟺ A = O` | `matrix_norm_nonneg_and_eq_zero_iff` |
| Step 3 (2) `‖cA‖ = |c| ‖A‖` | `matrix_norm_smul` |
| Step 4 有限列に対する Cauchy--Schwarz の不等式 | `real_finite_sum_cauchy_schwarz` |
| Step 5 (3) `‖A + B‖ ≤ ‖A‖ + ‖B‖` | `matrix_norm_add_le` |
| Step 6 (4) 極限の一意性 | `matrix_limit_unique` |
| `def_matrix_norm` の数ベクトルのノルム `‖w‖ = √(Σ_i |w_i|²)`、`‖w‖² = Σ_i |w_i|²` | `vector_norm_eq_sqrt_sum_sq`・`vector_norm_sq_eq_sum_sq` |
| Step 7 `K^d` の (1)〜(3)（Step 2・Step 3・Step 5 の添字 `(i,j)` を `i` にしたもの） | `vector_norm_nonneg_and_eq_zero_iff`・`vector_norm_smul`・`vector_norm_add_le` |

- 行列は添字の有限集合 `n` の上の行列 `Matrix n n 𝕂`、人手の `K = ℝ` または `ℂ` は `RCLike 𝕂` である
  （`matrix_exp_series_converges` と同じ）。人手の `n ≥ 1` は証明に使わないので仮定に置かない。
- ノルムは `def_matrix_norm` の行列のノルムで、Lean の Frobenius ノルム（局所インスタンス `Matrix.frobeniusNormedAddCommGroup`）。
  人手の収束 `A_N → A :⟺ ‖A_N − A‖ → 0` は、(4) の仮定にそのまま実数列の収束として書く。
- 人手の Step 1（絶対値の非負性・乗法性・三角不等式・非退化性）は `abs_basic_properties` の演算律で、Lean では
  `norm_nonneg`・`norm_mul`・`norm_add_le`・`norm_eq_zero` である。
- 人手の Step 7 の `K^d` の数ベクトル `w` は Lean の `n → 𝕂` で、そのノルムは `‖WithLp.toLp 2 w‖`（`EuclideanSpace.norm_eq`）である。
  `K^d` の (4)（極限の一意性）は、具体版で使う箇所が無いので置かない。数ベクトルの極限の一意性を使う
  `V1_restriction_to_eigenspaces` の Step 6 は、本文どおり (1)〜(3) から直接鎖を組む。

必要十分版は置かない。主張はこのノルムの式についての評価で、取り払える構造は無い。
-/
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.DefinitionMatrixNorm
import Mathlib.Analysis.RCLike.Basic
import Mathlib.Analysis.InnerProductSpace.PiL2

namespace Ising2D

open Filter Topology

/-- 人手 `matrix_norm_triangle_inequality` の Step 0: `u, v ∈ ℝ_{≥0}` について `u ≤ v ⟺ u² ≤ v²`。 -/
theorem nonneg_real_le_iff_sq_le {u v : ℝ} (hu : 0 ≤ u) (hv : 0 ≤ v) : u ≤ v ↔ u ^ 2 ≤ v ^ 2 := by
  constructor
  · intro h
    calc u ^ 2 = u * u := sq u                              -- 平方の定義
      _ ≤ v * u := mul_le_mul_of_nonneg_right h hu          -- `u ≤ v`、`u ≥ 0`
      _ ≤ v * v := mul_le_mul_of_nonneg_left h hv           -- `u ≤ v`、`v ≥ 0`
      _ = v ^ 2 := (sq v).symm                              -- 平方の定義
  · intro h
    by_contra hlt
    have hvu : v < u := lt_of_not_ge hlt
    have hu0 : 0 < u := lt_of_le_of_lt hv hvu
    have hlt2 : v ^ 2 < u ^ 2 :=
      calc v ^ 2 = v * v := sq v                            -- 平方の定義
        _ ≤ v * u := mul_le_mul_of_nonneg_left hvu.le hv    -- `u > v`、`v ≥ 0`
        _ < u * u := mul_lt_mul_of_pos_right hvu hu0        -- `u > v`、`u > 0`
        _ = u ^ 2 := (sq u).symm                            -- 平方の定義
    exact absurd h (not_le.2 hlt2)                          -- 対偶

/-- 人手 `matrix_norm_triangle_inequality` の Step 4: 有限列に対する Cauchy--Schwarz の不等式
`(Σ_k u_k v_k)² ≤ (Σ_k u_k²)(Σ_k v_k²)`。 -/
theorem real_finite_sum_cauchy_schwarz {α : Type*} (s : Finset α) (u v : α → ℝ) :
    (∑ k ∈ s, u k * v k) ^ 2 ≤ (∑ k ∈ s, u k ^ 2) * (∑ k ∈ s, v k ^ 2) := by
  have hQ0 : 0 ≤ ∑ k ∈ s, v k ^ 2 := Finset.sum_nonneg fun k _ => sq_nonneg _
  rcases hQ0.eq_or_lt with hQ | hQ
  · -- `Q = 0`: 非負数の有限和が `0` なので各 `v_k² = 0`、すなわち `v_k = 0`、よって `R = 0`
    have hv : ∀ k ∈ s, v k = 0 := fun k hk =>
      pow_eq_zero_iff (two_ne_zero) |>.1
        ((Finset.sum_eq_zero_iff_of_nonneg (fun k _ => sq_nonneg (v k))).1 hQ.symm k hk)
    have hR : ∑ k ∈ s, u k * v k = 0 := Finset.sum_eq_zero fun k hk => by rw [hv k hk, mul_zero]
    rw [hR, ← hQ]
    norm_num
  · -- `Q > 0`
    set P := ∑ k ∈ s, u k ^ 2
    set Q := ∑ k ∈ s, v k ^ 2
    set R := ∑ k ∈ s, u k * v k
    have hquad : ∀ t : ℝ, 0 ≤ P - 2 * t * R + t ^ 2 * Q := fun t =>
      calc (0 : ℝ)
          ≤ ∑ k ∈ s, (u k - t * v k) ^ 2 := Finset.sum_nonneg fun k _ => sq_nonneg _
                                                           -- 実数の平方は非負、非負数の有限和は非負
        _ = ∑ k ∈ s, (u k ^ 2 - 2 * t * (u k * v k) + t ^ 2 * v k ^ 2) :=
            Finset.sum_congr rfl fun k _ => by ring        -- 分配律
        _ = P - 2 * t * R + t ^ 2 * Q := by                 -- `P, Q, R` の置き方と有限和の分解
            rw [Finset.sum_add_distrib, Finset.sum_sub_distrib, ← Finset.mul_sum, ← Finset.mul_sum]
    have hQne : Q ≠ 0 := hQ.ne'
    have h1 : 0 ≤ P - R ^ 2 / Q :=
      calc (0 : ℝ)
          ≤ P - 2 * (R / Q) * R + (R / Q) ^ 2 * Q := hquad (R / Q)  -- `t = R/Q` を代入
        _ = P - 2 * (R ^ 2 / Q) + R ^ 2 / Q := by field_simp      -- `Q > 0` による約分
        _ = P - R ^ 2 / Q := by ring                              -- 同類項をまとめる
    calc R ^ 2
        = R ^ 2 / Q * Q := by field_simp                    -- `Q > 0` と `ℝ` の四則
      _ ≤ P * Q := mul_le_mul_of_nonneg_right (by linarith) hQ.le
                                                           -- `R²/Q ≤ P` と、正の数 `Q` を掛けても順序が保たれる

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
  exact Real.sq_sqrt (Finset.sum_nonneg fun _ _ => Finset.sum_nonneg fun _ _ => sq_nonneg _)

/-- 人手 Step 2 の (1): `‖A‖ ≥ 0`、`‖A‖ = 0 ⟺ A = O`。 -/
theorem matrix_norm_nonneg_and_eq_zero_iff (A : Matrix n n 𝕂) : 0 ≤ ‖A‖ ∧ (‖A‖ = 0 ↔ A = 0) := by
  have h0 : 0 ≤ ‖A‖ := by
    rw [matrix_norm_eq_sqrt_sum_sq]; exact Real.sqrt_nonneg _   -- `definition_of_sqrt_r_positive`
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
        simp only [pow_eq_zero_iff two_ne_zero, norm_eq_zero]
    _ ↔ A = 0 := ⟨fun h => Matrix.ext h, fun h i j => by rw [h]; rfl⟩

/-- 人手 Step 3 の (2): `‖cA‖ = |c| ‖A‖`。 -/
theorem matrix_norm_smul (c : 𝕂) (A : Matrix n n 𝕂) : ‖c • A‖ = ‖c‖ * ‖A‖ := by
  have hsq : ‖c • A‖ ^ 2 = (‖c‖ * ‖A‖) ^ 2 :=
    calc ‖c • A‖ ^ 2
        = ∑ i, ∑ j, ‖c * A i j‖ ^ 2 := by rw [matrix_norm_sq_eq_sum_sq]; rfl
                                                           -- ノルムの定め方と `(cA)_{ij} = c a_{ij}`
      _ = ∑ i, ∑ j, (‖c‖ * ‖A i j‖) ^ 2 := by simp only [norm_mul]   -- Step 1 の乗法性
      _ = ∑ i, ∑ j, ‖c‖ ^ 2 * ‖A i j‖ ^ 2 := by simp only [mul_pow] -- 積の平方は平方の積
      _ = ‖c‖ ^ 2 * ∑ i, ∑ j, ‖A i j‖ ^ 2 := by                    -- 有限和についての分配律
          rw [Finset.mul_sum]; exact Finset.sum_congr rfl fun i _ => (Finset.mul_sum _ _ _).symm
      _ = ‖c‖ ^ 2 * ‖A‖ ^ 2 := by rw [matrix_norm_sq_eq_sum_sq]     -- ノルムの定め方
      _ = (‖c‖ * ‖A‖) ^ 2 := (mul_pow _ _ _).symm                   -- 積の平方は平方の積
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
              (norm_add_le _ _)                             -- Step 1 の三角不等式と Step 0
        _ = ‖A i j‖ ^ 2 + 2 * (‖A i j‖ * ‖B i j‖) + ‖B i j‖ ^ 2 := by ring  -- 分配律
  set S := ∑ i, ∑ j, ‖A i j‖ * ‖B i j‖
  have hsum : ‖A + B‖ ^ 2 ≤ ‖A‖ ^ 2 + 2 * S + ‖B‖ ^ 2 :=
    calc ‖A + B‖ ^ 2
        = ∑ i, ∑ j, ‖A i j + B i j‖ ^ 2 := by rw [matrix_norm_sq_eq_sum_sq]; rfl
                                                           -- ノルムの定め方と `(A+B)_{ij} = a_{ij} + b_{ij}`
      _ ≤ ∑ i, ∑ j, (‖A i j‖ ^ 2 + 2 * (‖A i j‖ * ‖B i j‖) + ‖B i j‖ ^ 2) :=
          Finset.sum_le_sum fun i _ => Finset.sum_le_sum fun j _ => hentry i j  -- 各項の不等式を加えた
      _ = ∑ i, ∑ j, ‖A i j‖ ^ 2 + 2 * S + ∑ i, ∑ j, ‖B i j‖ ^ 2 := by          -- 有限和の分解と分配律
          simp only [Finset.sum_add_distrib, S, Finset.mul_sum]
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
      _ = (‖A‖ * ‖B‖) ^ 2 := (mul_pow _ _ _).symm          -- 積の平方は平方の積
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

/-- 人手 Step 6 の (4): `A_N → A` かつ `A_N → A'` ならば `A = A'`（収束は `‖A_N − A‖ → 0`）。 -/
theorem matrix_limit_unique (AN : ℕ → Matrix n n 𝕂) (A A' : Matrix n n 𝕂)
    (h : Tendsto (fun N => ‖AN N - A‖) atTop (𝓝 0)) (h' : Tendsto (fun N => ‖AN N - A'‖) atTop (𝓝 0)) :
    A = A' := by
  have hbound : ∀ N, ‖A - A'‖ ≤ ‖AN N - A‖ + ‖AN N - A'‖ := fun N =>
    calc ‖A - A'‖
        = ‖(A - AN N) + (AN N - A')‖ := by rw [sub_add_sub_cancel]
      _ ≤ ‖A - AN N‖ + ‖AN N - A'‖ := matrix_norm_add_le _ _   -- Step 5
      _ = ‖AN N - A‖ + ‖AN N - A'‖ := by                         -- Step 3（`c = −1`）と `|−1| = 1`
          rw [show A - AN N = (-1 : 𝕂) • (AN N - A) by rw [neg_one_smul, neg_sub], matrix_norm_smul,
            norm_neg, norm_one, one_mul]
  have hsum : Tendsto (fun N => ‖AN N - A‖ + ‖AN N - A'‖) atTop (𝓝 0) := by
    simpa using h.add h'
  -- 非負の定数が `0` に収束する列で上から抑えられるなら、その定数は `0`
  have hle : ‖A - A'‖ ≤ 0 := ge_of_tendsto hsum (Eventually.of_forall hbound)
  have hzero : ‖A - A'‖ = 0 := le_antisymm hle (matrix_norm_nonneg_and_eq_zero_iff _).1
  exact sub_eq_zero.1 ((matrix_norm_nonneg_and_eq_zero_iff _).2.1 hzero)   -- Step 2

end Frobenius

/-! ## 人手 Step 7: `K^d` のノルム -/

/-- `def_matrix_norm` の数ベクトルのノルム `‖w‖ = √(Σ_i |w_i|²)`。 -/
theorem vector_norm_eq_sqrt_sum_sq (w : n → 𝕂) :
    ‖WithLp.toLp 2 w‖ = Real.sqrt (∑ i, ‖w i‖ ^ 2) := by
  rw [EuclideanSpace.norm_eq]

/-- `def_matrix_norm` と `definition_of_sqrt_r_positive` の `(√t)² = t`: `‖w‖² = Σ_i |w_i|²`。 -/
theorem vector_norm_sq_eq_sum_sq (w : n → 𝕂) : ‖WithLp.toLp 2 w‖ ^ 2 = ∑ i, ‖w i‖ ^ 2 := by
  rw [vector_norm_eq_sqrt_sum_sq]
  exact Real.sq_sqrt (Finset.sum_nonneg fun _ _ => sq_nonneg _)

/-- 人手 Step 7 の (1)（Step 2 の添字 `(i,j)` を `i` にしたもの）: `‖w‖ ≥ 0`、`‖w‖ = 0 ⟺ w = 0`。 -/
theorem vector_norm_nonneg_and_eq_zero_iff (w : n → 𝕂) :
    0 ≤ ‖WithLp.toLp 2 w‖ ∧ (‖WithLp.toLp 2 w‖ = 0 ↔ w = 0) := by
  have h0 : 0 ≤ ‖WithLp.toLp 2 w‖ := by
    rw [vector_norm_eq_sqrt_sum_sq]; exact Real.sqrt_nonneg _   -- `definition_of_sqrt_r_positive`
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
        simp only [pow_eq_zero_iff two_ne_zero, norm_eq_zero]
    _ ↔ w = 0 := ⟨fun h => funext h, fun h i => by rw [h]; rfl⟩

/-- 人手 Step 7 の (2)（Step 3 の添字 `(i,j)` を `i` にしたもの）: `‖cw‖ = |c| ‖w‖`。 -/
theorem vector_norm_smul (c : 𝕂) (w : n → 𝕂) :
    ‖WithLp.toLp 2 (c • w)‖ = ‖c‖ * ‖WithLp.toLp 2 w‖ := by
  have hsq : ‖WithLp.toLp 2 (c • w)‖ ^ 2 = (‖c‖ * ‖WithLp.toLp 2 w‖) ^ 2 :=
    calc ‖WithLp.toLp 2 (c • w)‖ ^ 2
        = ∑ i, ‖c * w i‖ ^ 2 := by rw [vector_norm_sq_eq_sum_sq]; rfl
                                                           -- ノルムの定め方と `(cw)_i = c w_i`
      _ = ∑ i, (‖c‖ * ‖w i‖) ^ 2 := by simp only [norm_mul]       -- Step 1 の乗法性
      _ = ∑ i, ‖c‖ ^ 2 * ‖w i‖ ^ 2 := by simp only [mul_pow]      -- 積の平方は平方の積
      _ = ‖c‖ ^ 2 * ∑ i, ‖w i‖ ^ 2 := by rw [Finset.mul_sum]      -- 有限和についての分配律
      _ = ‖c‖ ^ 2 * ‖WithLp.toLp 2 w‖ ^ 2 := by rw [vector_norm_sq_eq_sum_sq]  -- ノルムの定め方
      _ = (‖c‖ * ‖WithLp.toLp 2 w‖) ^ 2 := (mul_pow _ _ _).symm  -- 積の平方は平方の積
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
            (norm_add_le _ _)                               -- Step 1 の三角不等式と Step 0
      _ = ‖v i‖ ^ 2 + 2 * (‖v i‖ * ‖w i‖) + ‖w i‖ ^ 2 := by ring  -- 分配律
  set S := ∑ i, ‖v i‖ * ‖w i‖
  have hsum : ‖WithLp.toLp 2 (v + w)‖ ^ 2 ≤ ‖WithLp.toLp 2 v‖ ^ 2 + 2 * S + ‖WithLp.toLp 2 w‖ ^ 2 :=
    calc ‖WithLp.toLp 2 (v + w)‖ ^ 2
        = ∑ i, ‖v i + w i‖ ^ 2 := by rw [vector_norm_sq_eq_sum_sq]; rfl
                                                           -- ノルムの定め方と `(v+w)_i = v_i + w_i`
      _ ≤ ∑ i, (‖v i‖ ^ 2 + 2 * (‖v i‖ * ‖w i‖) + ‖w i‖ ^ 2) :=
          Finset.sum_le_sum fun i _ => hentry i             -- 各項の不等式を加えた
      _ = ∑ i, ‖v i‖ ^ 2 + 2 * S + ∑ i, ‖w i‖ ^ 2 := by    -- 有限和の分解と分配律
          simp only [Finset.sum_add_distrib, S, Finset.mul_sum]
      _ = ‖WithLp.toLp 2 v‖ ^ 2 + 2 * S + ‖WithLp.toLp 2 w‖ ^ 2 := by
          rw [vector_norm_sq_eq_sum_sq, vector_norm_sq_eq_sum_sq]   -- ノルムの定め方
  -- Step 4 を `d` 個の添字 `i` に当てる
  have hCS : S ^ 2 ≤ (‖WithLp.toLp 2 v‖ * ‖WithLp.toLp 2 w‖) ^ 2 :=
    calc S ^ 2
        ≤ (∑ i, ‖v i‖ ^ 2) * (∑ i, ‖w i‖ ^ 2) := real_finite_sum_cauchy_schwarz _ _ _  -- Step 4
      _ = ‖WithLp.toLp 2 v‖ ^ 2 * ‖WithLp.toLp 2 w‖ ^ 2 := by
          rw [vector_norm_sq_eq_sum_sq, vector_norm_sq_eq_sum_sq]   -- ノルムの定め方
      _ = (‖WithLp.toLp 2 v‖ * ‖WithLp.toLp 2 w‖) ^ 2 := (mul_pow _ _ _).symm  -- 積の平方は平方の積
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
