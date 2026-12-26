/-
# exp 級数の各点収束（数ベクトルへの作用・成分・行列への線型写像）（具体版）

正本: `structured-latex/content/003_exp_linear_map.ts`
（`exp_linear_map_001_theorem_exp_series_pointwise_converges`、ラベル **`exp_converges`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 主張 (1) の `S := Σ_{m=0}^{∞}(1/m!)A^m`（存在は `matrix_exp_series_converges` (1)） | 主張の結論には置かない（`S = exp(A)` と `S_N → exp(A)` は証明の中で `matrix_exp_series_converges` (1) から取る） |
| Step 1 `|b_{ij}| ≤ ‖B‖`（平方和の評価と、`matrix_norm_triangle_inequality` の Step 0） | `exp_converges_entry_norm_le` |
| Step 2 (1b) | `exp_converges_entry_of_tendsto`（`S_N → S` を仮定に置いた形）と `exp_converges` の 3 つ目 |
| Step 3 (1a)（`matrix_norm_vector_bound`） | `exp_converges_mulVec_of_tendsto` と `exp_converges` の 2 つ目 |
| Step 4 行列単位による展開 `Y = Σ_k Σ_l y_{kl}E^{(k,l)}` | `exp_converges_matrix_unit_expansion` |
| Step 5 (2a)（三角不等式・スカラー倍のノルム・Cauchy--Schwarz・Step 0） | `exp_converges_linear_map_bound` |
| Step 6 (2b)（`m` についての帰納法） | `exp_converges_linear_map_iterate` |
| Step 7 (2c)（`real_exp_series_converges` (2) と `matrix_completeness` (2)） | `exp_converges_linear_map_series_tendsto` |
| Step 8 (2d)（`T_N` の線型性と極限の一意性） | `exp_converges_linear_map_series_add`・`exp_converges_linear_map_series_smul` |

- 行列は添字の有限集合 `n` の上の行列 `Matrix n n 𝕂`、人手の `K = ℝ` または `ℂ` は `RCLike 𝕂` である
  （`matrix_exp_series_converges` と同じ）。Step 4 は ℝ・ℂ の具体版を環同型で移し、
  複素数の有限和を `Fin (m+1)` から任意の有限添字型へ番号付けで移す。人手の `n ≥ 1` は、空の添字型を別に処理する。
- 行列のノルムは `def_matrix_norm` の行列のノルムで、Lean の Frobenius ノルム（局所インスタンス）。数ベクトル `v ∈ K^n` の
  `def_matrix_norm` のノルム `√(Σ_i |v_i|²)` は、Lean では `‖WithLp.toLp 2 v‖`（成分の平方和の平方根。`PiLp.norm_eq_of_L2`）である。
  人手の「`K^n` において `S_N v → S v`」は、そのノルムで `‖S_N v − S v‖ → 0` と述べる。
- 人手の `Φ` の `K`-線型性は、和を保つことと定数倍を保つことの 2 つの仮定で置く（線型写像の一般論の型を使わない）。
  `Φ^0 := id`、`Φ^{m+1} := Φ ∘ Φ^m` は Lean の `Φ^[m]`（`Function.iterate_succ'`）である。
- 行列単位 `E^{(k,l)}` は Lean の `Matrix.single k l 1`（成分は `(i,j) = (k,l)` なら `1`、それ以外 `0`。`Matrix.single_apply`）。
- 行列単位のノルム `‖E^{(k,l)}‖ = 1` の計算は、Step 5〜8 で使わないため参照用ノートに置く。
- 人手の `T(Y) := Σ_{m=0}^{∞}(1/m!)Φ^m(Y)` は、Step 7 の絶対収束から得る和 `∑'`（`linMapExpSum`）で、部分和の極限であることを
  Step 7 で示す。`E(c_Φ)` は `real_exp_series_converges` の `realExpSeriesSum`。
- 有限列に対する Cauchy--Schwarz の不等式（`matrix_norm_triangle_inequality` の Step 4）は mathlib の
  `real_finite_sum_cauchy_schwarz`、二重和の 1 重の和への並べ替え（人手の全単射 `σ`）は添字の組 `n × n` の上の和
  （`Fintype.sum_prod_type'`）である。三角不等式・スカラー倍のノルム・極限の一意性（`matrix_norm_triangle_inequality` (2)(3)(4)）は
  `exp_converges_norm_finite_sum_le`（`matrix_norm_add_le` の繰り返し）・`matrix_norm_smul`・`matrix_limit_unique`、`matrix_completeness` (2) は具体版 `matrix_completeness` である。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpSeriesConverges
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormVectorBound
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimNonnegativeRealOrderFromSquares
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumWithSingleNonzeroTerm
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesEntrywise

namespace Ising2D

open Filter Topology Matrix

variable {𝕂 : Type*} [RCLike 𝕂] {n : Type*} [Fintype n] [DecidableEq n]

/-- 人手 `exp_converges` (2) の `c_Φ := √(Σ_k Σ_l ‖Φ(E^{(k,l)})‖²)`（`E^{(k,l)}` は行列単位 `Matrix.single k l 1`）。
ノルムは Frobenius ノルム（`def_matrix_norm`）で、定義の中で局所的に入れる。 -/
noncomputable def expConvergesConstant (Φ : Matrix n n 𝕂 → Matrix n n 𝕂) : ℝ :=
  letI : NormedAddCommGroup (Matrix n n 𝕂) := Matrix.frobeniusNormedAddCommGroup
  Real.sqrt (∑ k : n, ∑ l : n, ‖Φ (Matrix.single k l (1 : 𝕂))‖ ^ 2)

/-- 人手 `exp_converges` (2c) の部分和 `T_N(Y) := Σ_{m=0}^{N} (1/m!)Φ^m(Y)`（係数 `(1/m!)_K` は `((m! : 𝕂))⁻¹`）。 -/
noncomputable def linMapExpPartialSum (Φ : Matrix n n 𝕂 → Matrix n n 𝕂) (Y : Matrix n n 𝕂) (N : ℕ) :
    Matrix n n 𝕂 :=
  ∑ m ∈ Finset.range (N + 1), ((Nat.factorial m : 𝕂))⁻¹ • Φ^[m] Y

/-- 人手 `exp_converges` (2c) の極限 `T(Y) := Σ_{m=0}^{∞} (1/m!)Φ^m(Y)`（級数の和）。 -/
noncomputable def linMapExpSum (Φ : Matrix n n 𝕂 → Matrix n n 𝕂) (Y : Matrix n n 𝕂) : Matrix n n 𝕂 :=
  ∑' m : ℕ, ((Nat.factorial m : 𝕂))⁻¹ • Φ^[m] Y

section Frobenius

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

/-- 人手 `exp_converges` Step 1: `B ∈ Mat(n,K)` の成分の絶対値はノルム以下 `|b_{ij}| ≤ ‖B‖`。 -/
theorem exp_converges_entry_norm_le (B : Matrix n n 𝕂) (i j : n) : ‖B i j‖ ≤ ‖B‖ := by
  have hdef : ‖B‖ ^ 2 = ∑ k, ∑ l, ‖B k l‖ ^ 2 := by
    rw [Matrix.frobenius_norm_def, ← Real.sqrt_eq_rpow]
    simp only [Real.rpow_two]
    exact (real_sqrt_nonneg_and_sq _ (Finset.sum_nonneg fun _ _ => Finset.sum_nonneg fun _ _ => sq_nonneg _)).2
  have hsq : ‖B i j‖ ^ 2 ≤ ‖B‖ ^ 2 :=
    calc ‖B i j‖ ^ 2
        ≤ ∑ l, ‖B i l‖ ^ 2 :=
          finite_sum_of_nonnegative_reals_ge_term_fintype (fun l => ‖B i l‖ ^ 2) (fun _ => sq_nonneg _) j
      _ ≤ ∑ k, ∑ l, ‖B k l‖ ^ 2 :=                    -- 非負項の有限和は各項以上である
          finite_sum_of_nonnegative_reals_ge_term_fintype (fun k => ∑ l, ‖B k l‖ ^ 2)
            (fun _ => Finset.sum_nonneg fun _ _ => sq_nonneg _) i
      _ = ‖B‖ ^ 2 := hdef.symm                        -- ノルムの定義と `(√a)² = a`
  -- `nonnegative_real_order_from_squares` を平方の評価へ適用する
  exact nonnegative_real_order_from_squares (norm_nonneg _) (matrix_norm_nonneg _) hsq

/-- 人手 `exp_converges` Step 2 の (1b)。`S` は部分和 `S_N` の極限（`matrix_exp_series_converges` (1) が与える `S`）として仮定に置く:
`(S_N)_{ij} → S_{ij}`（すなわち `|(S_N)_{ij} − S_{ij}| → 0`）。 -/
theorem exp_converges_entry_of_tendsto (A S : Matrix n n 𝕂)
    (hS : Tendsto (matrixExpPartialSum A) atTop (𝓝 S)) (i j : n) :
    Tendsto (fun N => matrixExpPartialSum A N i j) atTop (𝓝 (S i j)) := by
  -- `matrix_exp_series_converges` (1) と `def_matrix_norm` の収束の定義より `‖S_N − S‖ → 0`
  have hnorm : Tendsto (fun N => ‖matrixExpPartialSum A N - S‖) atTop (𝓝 0) :=
    tendsto_iff_norm_sub_tendsto_zero.1 hS
  refine tendsto_iff_norm_sub_tendsto_zero.2 (squeeze_zero (fun N => norm_nonneg _) (fun N => ?_) hnorm)
  calc ‖matrixExpPartialSum A N i j - S i j‖
      = ‖(matrixExpPartialSum A N - S) i j‖ := by rw [Matrix.sub_apply]  -- 行列の差は成分ごとの差である
    _ ≤ ‖matrixExpPartialSum A N - S‖ := exp_converges_entry_norm_le _ i j  -- Step 1 を `B = S_N − S` に適用する

/-- 人手 `exp_converges` Step 3 の (1a)（`S` は Step 2 と同じく部分和の極限）: `v ∈ K^n` について `‖S_N v − S v‖ → 0`。 -/
theorem exp_converges_mulVec_of_tendsto (A S : Matrix n n 𝕂)
    (hS : Tendsto (matrixExpPartialSum A) atTop (𝓝 S)) (v : n → 𝕂) :
    Tendsto (fun N => ‖WithLp.toLp 2 (matrixExpPartialSum A N *ᵥ v - S *ᵥ v)‖) atTop (𝓝 0) := by
  have hnorm : Tendsto (fun N => ‖matrixExpPartialSum A N - S‖) atTop (𝓝 0) :=
    tendsto_iff_norm_sub_tendsto_zero.1 hS                -- Step 2 の `‖S_N − S‖ → 0`
  -- 行列のノルムによる数ベクトルの評価（`matrix_norm_vector_bound`）
  have hbound : ∀ B : Matrix n n 𝕂, ‖WithLp.toLp 2 (B *ᵥ v)‖ ≤ ‖B‖ * ‖WithLp.toLp 2 v‖ := fun B =>
    matrix_norm_vector_bound B v
  have hlim : Tendsto (fun N => ‖matrixExpPartialSum A N - S‖ * ‖WithLp.toLp 2 v‖) atTop (𝓝 0) := by
    simpa only [real_zero_times_is_zero] using hnorm.mul_const ‖WithLp.toLp 2 v‖         -- `‖v‖` は `N` によらない非負定数
  refine squeeze_zero (fun N => (vector_norm_nonneg_and_eq_zero_iff _).1) (fun N => ?_) hlim
  calc ‖WithLp.toLp 2 (matrixExpPartialSum A N *ᵥ v - S *ᵥ v)‖
      = ‖WithLp.toLp 2 ((matrixExpPartialSum A N - S) *ᵥ v)‖ := by
        congr 2                                           -- 行列と数ベクトルの積の分配律
        funext i
        exact (congrFun (congrFun (real_or_complex_matrix_sub_mul _ _ fun k _ => v k) i) i).symm
    _ ≤ ‖matrixExpPartialSum A N - S‖ * ‖WithLp.toLp 2 v‖ := hbound _  -- 行列のノルムによる数ベクトルの評価

/-- 有限添字型の実数の有限和で、`k₀` 以外の項が全て `0` なら、和は `k₀` の項に等しい
（`finite_sum_of_real_numbers_with_single_nonzero_term` を添字の番号付けで読む）。 -/
private theorem real_sum_with_single_nonzero_term {ν : Type*} [Fintype ν] (r : ν → ℝ) (k₀ : ν)
    (h : ∀ k, k ≠ k₀ → r k = 0) : ∑ k, r k = r k₀ := by
  obtain ⟨m, hm⟩ : ∃ m, Fintype.card ν = m + 1 :=
    Nat.exists_eq_succ_of_ne_zero (Fintype.card_pos_iff.2 ⟨k₀⟩).ne'
  let e : ν ≃ Fin (m + 1) := (Fintype.equivFin ν).trans (finCongr hm)
  calc ∑ k, r k = ∑ j, r (e.symm j) := finset_sum_real_eq_finite_sum_over_numbering _ e.symm.bijective r
    _ = r (e.symm (e k₀)) :=
        finite_sum_of_real_numbers_with_single_nonzero_term_succ m (fun j => r (e.symm j)) (e k₀) fun j hj =>
          h _ fun hk => hj (by rw [← hk, e.apply_symm_apply])
    _ = r k₀ := by rw [e.symm_apply_apply]

/-- 人手 `exp_converges` Step 4（`K = ℂ`）: 行列単位による展開 `Y = Σ_k Σ_l y_{kl}E^{(k,l)}`（両辺の `(i,j)` 成分が一致する）。 -/
private theorem exp_converges_matrix_unit_expansion_complex
    {ν : Type*} [Fintype ν] [DecidableEq ν] (Y : Matrix ν ν ℂ) :
    Y = ∑ k : ν, ∑ l : ν, Y k l • Matrix.single k l (1 : ℂ) := by
  ext i j
  have hzero (k l : ν) (h : ¬(k = i ∧ l = j)) : Y k l * (if k = i ∧ l = j then (1 : ℂ) else 0) = 0 := by
    rw [if_neg h]
    exact complex_times_zero_is_zero _
  have hrow (k : ν) (hk : k ≠ i) : (∑ l : ν, Y k l * (if k = i ∧ l = j then (1 : ℂ) else 0)) = 0 :=
by
    obtain ⟨m, hm⟩ : ∃ m, Fintype.card ν = m + 1 := Nat.exists_eq_succ_of_ne_zero (Fintype.card_pos_iff.2 ⟨i⟩).ne'
    calc (∑ l : ν, Y k l * (if k = i ∧ l = j then (1 : ℂ) else 0))
        = ∑ _l : ν, (0 : ℂ) := Finset.sum_congr rfl fun l _ => hzero k l fun h => hk h.1
      _ = ∑ _l : Fin (m + 1), (0 : ℂ) :=
          Fintype.sum_equiv ((Fintype.equivFin ν).trans (finCongr hm)) _ _ fun _ => rfl
      _ = 0 := finite_sum_of_complex_zeros m
  calc Y i j
      = Y i j * 1 := (complex_numbers_form_a_field_mul_one _).symm
    _ = Y i j * (if i = i ∧ j = j then (1 : ℂ) else 0) := by rw [if_pos ⟨rfl, rfl⟩]
    _ = ∑ l : ν, Y i l * (if i = i ∧ l = j then (1 : ℂ) else 0) :=
        (finite_sum_with_single_nonzero_term_fintype _ j fun l hl => hzero i l fun h => hl h.2).symm
    _ = ∑ k : ν, ∑ l : ν, Y k l * (if k = i ∧ l = j then (1 : ℂ) else 0) :=
        (finite_sum_with_single_nonzero_term_fintype _ i hrow).symm
    _ = (∑ k : ν, ∑ l : ν, Y k l • Matrix.single k l (1 : ℂ)) i j := by
        simp only [finite_sum_of_matrices_entrywise_fintype, Matrix.smul_apply, Matrix.single_apply, smul_eq_mul]

/-- 人手 `exp_converges` Step 4（`K = ℝ`）。 -/
private theorem exp_converges_matrix_unit_expansion_real
    {ν : Type*} [Fintype ν] [DecidableEq ν] (Y : Matrix ν ν ℝ) :
    Y = ∑ k : ν, ∑ l : ν, Y k l • Matrix.single k l (1 : ℝ) := by
  ext i j
  have hzero (k l : ν) (h : ¬(k = i ∧ l = j)) : Y k l * (if k = i ∧ l = j then (1 : ℝ) else 0) = 0 := by
    rw [if_neg h]
    exact real_times_zero_is_zero _
  have hrow (k : ν) (hk : k ≠ i) : (∑ l : ν, Y k l * (if k = i ∧ l = j then (1 : ℝ) else 0)) = 0 :=
    (real_sum_with_single_nonzero_term _ j fun l _ => hzero k l fun h => hk h.1).trans
      (hzero k j fun h => hk h.1)
  calc Y i j
      = Y i j * 1 := (mul_one _).symm
    _ = Y i j * (if i = i ∧ j = j then (1 : ℝ) else 0) := by rw [if_pos ⟨rfl, rfl⟩]
    _ = ∑ l : ν, Y i l * (if i = i ∧ l = j then (1 : ℝ) else 0) :=
        (real_sum_with_single_nonzero_term _ j fun l hl => hzero i l fun h => hl h.2).symm
    _ = ∑ k : ν, ∑ l : ν, Y k l * (if k = i ∧ l = j then (1 : ℝ) else 0) :=
        (real_sum_with_single_nonzero_term _ i hrow).symm
    _ = (∑ k : ν, ∑ l : ν, Y k l • Matrix.single k l (1 : ℝ)) i j := by
        simp only [Matrix.sum_apply, Matrix.smul_apply, Matrix.single_apply, smul_eq_mul]

/-- 人手 `exp_converges` Step 4: 体 `K` を `ℝ` か `ℂ` と読み、上の二つの場合へ帰着する。 -/
theorem exp_converges_matrix_unit_expansion (Y : Matrix n n 𝕂) :
    Y = ∑ k : n, ∑ l : n, Y k l • Matrix.single k l (1 : 𝕂) := by
  classical
  obtain hR | hC := RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂)
  · let e := RCLike.realRingEquiv hR
    apply e.mapMatrix.injective
    have h := exp_converges_matrix_unit_expansion_real (e.mapMatrix Y)
    rw [map_sum]
    refine h.trans (Finset.sum_congr rfl fun k _ => ?_)
    rw [map_sum]
    refine Finset.sum_congr rfl fun l _ => Matrix.ext fun i j => ?_
    simp only [RingEquiv.mapMatrix_apply, Matrix.map_apply, Matrix.smul_apply, Matrix.single_apply, smul_eq_mul,
      map_mul, apply_ite e, map_one, map_zero]
  · let e := RCLike.complexRingEquiv hC
    apply e.mapMatrix.injective
    have h := exp_converges_matrix_unit_expansion_complex (e.mapMatrix Y)
    rw [map_sum]
    refine h.trans (Finset.sum_congr rfl fun k _ => ?_)
    rw [map_sum]
    refine Finset.sum_congr rfl fun l _ => Matrix.ext fun i j => ?_
    simp only [RingEquiv.mapMatrix_apply, Matrix.map_apply, Matrix.smul_apply, Matrix.single_apply, smul_eq_mul,
      map_mul, apply_ite e, map_one, map_zero]

omit [DecidableEq n] in
/-- `matrix_norm_triangle_inequality` (3) を有限個の項に繰り返し用いる: `‖Σ_{i∈s} F_i‖ ≤ Σ_{i∈s} ‖F_i‖`。 -/
private theorem exp_converges_norm_finite_sum_le {ι : Type*} (s : Finset ι) (F : ι → Matrix n n 𝕂) :
    ‖∑ i ∈ s, F i‖ ≤ ∑ i ∈ s, ‖F i‖ := by
  classical
  induction s using Finset.induction_on with
  | empty => rw [Finset.sum_empty, Finset.sum_empty, matrix_norm_of_zero_matrix]
  | @insert a s ha ih =>
    rw [Finset.sum_insert ha, Finset.sum_insert ha]
    exact (matrix_norm_add_le _ _).trans (by linarith)

/-- 人手 `exp_converges` Step 5 の (2a): `‖Φ(Y)‖ ≤ c_Φ ‖Y‖`。 -/
private theorem exp_converges_linear_map_bound_of_expansion
    (hexp : ∀ Y : Matrix n n 𝕂, Y = ∑ k : n, ∑ l : n, Y k l • Matrix.single k l (1 : 𝕂))
    (Φ : Matrix n n 𝕂 → Matrix n n 𝕂)
    (hadd : ∀ Y Z, Φ (Y + Z) = Φ Y + Φ Z) (hsmul : ∀ (c : 𝕂) Y, Φ (c • Y) = c • Φ Y) (Y : Matrix n n 𝕂) :
    ‖Φ Y‖ ≤ expConvergesConstant Φ * ‖Y‖ := by
  classical
  have hzero : Φ 0 = 0 := by
    have h0 : ∀ X : Matrix n n 𝕂, (0 : 𝕂) • X = 0 := fun X => by
      ext i j
      rw [Matrix.smul_apply, smul_eq_mul, Matrix.zero_apply]
      real_or_complex_by_components
    have h := hsmul 0 0
    rwa [h0, h0] at h
  have hΦsum : ∀ (s : Finset n) (F : n → Matrix n n 𝕂), Φ (∑ k ∈ s, F k) = ∑ k ∈ s, Φ (F k) := by
    intro s F
    induction s using Finset.induction_on with
    | empty => rw [Finset.sum_empty, Finset.sum_empty, hzero]
    | insert a t ha ih => rw [Finset.sum_insert ha, Finset.sum_insert ha, hadd, ih]
  -- `Φ` の線型性を Step 4 の有限和に繰り返し適用する
  have hexpand : Φ Y = ∑ k : n, ∑ l : n, Y k l • Φ (Matrix.single k l (1 : 𝕂)) := by
    conv_lhs => rw [hexp Y]
    simp only [hΦsum]
    exact Finset.sum_congr rfl fun k _ => Finset.sum_congr rfl fun l _ => hsmul _ _
  set u : n × n → ℝ := fun p => ‖Y p.1 p.2‖
  set w : n × n → ℝ := fun p => ‖Φ (Matrix.single p.1 p.2 (1 : 𝕂))‖
  have hYsq : ∑ p : n × n, u p ^ 2 = ‖Y‖ ^ 2 := by
    rw [Fintype.sum_prod_type, Matrix.frobenius_norm_def, ← Real.sqrt_eq_rpow]
    simp only [Real.rpow_two, u]
    exact (real_sqrt_nonneg_and_sq _ (Finset.sum_nonneg fun _ _ => Finset.sum_nonneg fun _ _ => sq_nonneg _)).2.symm
  have hcsq : ∑ p : n × n, w p ^ 2 = expConvergesConstant Φ ^ 2 := by
    rw [Fintype.sum_prod_type, expConvergesConstant]
    exact (real_sqrt_nonneg_and_sq _ (Finset.sum_nonneg fun _ _ => Finset.sum_nonneg fun _ _ => sq_nonneg _)).2.symm
  have hc0 : 0 ≤ expConvergesConstant Φ := by
    unfold expConvergesConstant; exact (real_sqrt_nonneg_and_sq _ (Finset.sum_nonneg fun _ _ => Finset.sum_nonneg fun _ _ => sq_nonneg _)).1
  -- Cauchy--Schwarz の鎖
  have hCS : (∑ p : n × n, u p * w p) ^ 2 ≤ (expConvergesConstant Φ * ‖Y‖) ^ 2 :=
    calc (∑ p : n × n, u p * w p) ^ 2
        ≤ (∑ p : n × n, u p ^ 2) * (∑ p : n × n, w p ^ 2) :=
          real_finite_sum_cauchy_schwarz _ _ _          -- 有限列に対する Cauchy--Schwarz の不等式
      _ = ‖Y‖ ^ 2 * expConvergesConstant Φ ^ 2 := by rw [hYsq, hcsq]  -- `(√a)² = a` を両方の和に用いる
      _ = (expConvergesConstant Φ * ‖Y‖) ^ 2 := by ring  -- 非負実数の積の平方
  -- `matrix_norm_triangle_inequality` の Step 0
  have hle : ∑ p : n × n, u p * w p ≤ expConvergesConstant Φ * ‖Y‖ :=
    (nonneg_real_le_iff_sq_le (Finset.sum_nonneg fun p _ => mul_nonneg (norm_nonneg _) (matrix_norm_nonneg _))
      (mul_nonneg hc0 (matrix_norm_nonneg _))).2 hCS
  calc ‖Φ Y‖
      = ‖∑ k : n, ∑ l : n, Y k l • Φ (Matrix.single k l (1 : 𝕂))‖ := by rw [← hexpand]  -- 直前の等式
    _ ≤ ∑ k : n, ∑ l : n, ‖Y k l • Φ (Matrix.single k l (1 : 𝕂))‖ :=
        (exp_converges_norm_finite_sum_le _ _).trans
          (finite_sum_of_real_numbers_is_monotone_fintype _ _ fun k => exp_converges_norm_finite_sum_le _ _)  -- 三角不等式を有限個の項に繰り返し用いる
    _ = ∑ k : n, ∑ l : n, ‖Y k l‖ * ‖Φ (Matrix.single k l (1 : 𝕂))‖ := by
        simp only [matrix_norm_smul]                             -- スカラー倍のノルム
    _ = ∑ p : n × n, u p * w p := (Fintype.sum_prod_type' _).symm  -- 二重和を添字の組の上の 1 重の和へ並べ替える
    _ ≤ expConvergesConstant Φ * ‖Y‖ := hle

/-- 人手 `exp_converges` Step 5 の (2a): 行列単位による展開から得る評価。 -/
theorem exp_converges_linear_map_bound (Φ : Matrix n n 𝕂 → Matrix n n 𝕂)
    (hadd : ∀ Y Z, Φ (Y + Z) = Φ Y + Φ Z) (hsmul : ∀ (c : 𝕂) Y, Φ (c • Y) = c • Φ Y) (Y : Matrix n n 𝕂) :
    ‖Φ Y‖ ≤ expConvergesConstant Φ * ‖Y‖ :=
  exp_converges_linear_map_bound_of_expansion exp_converges_matrix_unit_expansion Φ hadd hsmul Y

/-- 人手 `exp_converges` Step 6 の (2b): `Φ^m` は和と定数倍を保ち、`‖Φ^m(Y)‖ ≤ c_Φ^m ‖Y‖`。 -/
theorem exp_converges_linear_map_iterate (Φ : Matrix n n 𝕂 → Matrix n n 𝕂)
    (hadd : ∀ Y Z, Φ (Y + Z) = Φ Y + Φ Z) (hsmul : ∀ (c : 𝕂) Y, Φ (c • Y) = c • Φ Y) (m : ℕ) :
    (∀ Y Z, Φ^[m] (Y + Z) = Φ^[m] Y + Φ^[m] Z) ∧ (∀ (c : 𝕂) Y, Φ^[m] (c • Y) = c • Φ^[m] Y) ∧
      ∀ Y, ‖Φ^[m] Y‖ ≤ expConvergesConstant Φ ^ m * ‖Y‖ := by
  induction m with
  | zero =>
    refine ⟨fun Y Z => rfl, fun c Y => rfl, fun Y => le_of_eq ?_⟩
    calc ‖Φ^[0] Y‖
        = ‖Y‖ := rfl                                      -- `Φ^0 = id`
      _ = expConvergesConstant Φ ^ 0 * ‖Y‖ := by rw [pow_zero, one_mul]  -- 非負実数の零乗は `1`
  | succ m ih =>
    obtain ⟨ihadd, ihsmul, ihnorm⟩ := ih
    refine ⟨fun Y Z => ?_, fun c Y => ?_, fun Y => ?_⟩
    · calc Φ^[m + 1] (Y + Z)
          = Φ (Φ^[m] (Y + Z)) := Function.iterate_succ_apply' _ _ _  -- `Φ^{m+1} = Φ ∘ Φ^m`
        _ = Φ (Φ^[m] Y + Φ^[m] Z) := by rw [ihadd]      -- `Φ^m` の線型性
        _ = Φ (Φ^[m] Y) + Φ (Φ^[m] Z) := hadd _ _         -- `Φ` の線型性
        _ = Φ^[m + 1] Y + Φ^[m + 1] Z := by
            rw [Function.iterate_succ_apply', Function.iterate_succ_apply']  -- `Φ^{m+1} = Φ ∘ Φ^m`
    · calc Φ^[m + 1] (c • Y)
          = Φ (Φ^[m] (c • Y)) := Function.iterate_succ_apply' _ _ _  -- `Φ^{m+1} = Φ ∘ Φ^m`
        _ = Φ (c • Φ^[m] Y) := by rw [ihsmul]             -- `Φ^m` の線型性
        _ = c • Φ (Φ^[m] Y) := hsmul _ _                  -- `Φ` の線型性
        _ = c • Φ^[m + 1] Y := by rw [Function.iterate_succ_apply']  -- `Φ^{m+1} = Φ ∘ Φ^m`
    · calc ‖Φ^[m + 1] Y‖
          = ‖Φ (Φ^[m] Y)‖ := by rw [Function.iterate_succ_apply']  -- `Φ^{m+1} = Φ ∘ Φ^m`
        _ ≤ expConvergesConstant Φ * ‖Φ^[m] Y‖ :=
            exp_converges_linear_map_bound Φ hadd hsmul _  -- Step 5 を `Y = Φ^m(Y)` に適用する
        _ ≤ expConvergesConstant Φ * (expConvergesConstant Φ ^ m * ‖Y‖) :=
            mul_le_mul_of_nonneg_left (ihnorm Y) (by
              unfold expConvergesConstant; exact (real_sqrt_nonneg_and_sq _ (Finset.sum_nonneg fun _ _ => Finset.sum_nonneg fun _ _ => sq_nonneg _)).1)  -- 帰納法の仮定と `c_Φ ≥ 0`
        _ = expConvergesConstant Φ ^ (m + 1) * ‖Y‖ := by ring  -- 非負実数の冪の指数法則

/-- 人手 `exp_converges` Step 7 の (2c): 部分和 `T_N(Y)` は `T(Y)` へ収束する。 -/
theorem exp_converges_linear_map_series_tendsto (Φ : Matrix n n 𝕂 → Matrix n n 𝕂)
    (hadd : ∀ Y Z, Φ (Y + Z) = Φ Y + Φ Z) (hsmul : ∀ (c : 𝕂) Y, Φ (c • Y) = c • Φ Y) (Y : Matrix n n 𝕂) :
    Tendsto (linMapExpPartialSum Φ Y) atTop (𝓝 (linMapExpSum Φ Y)) := by
  set c := expConvergesConstant Φ
  have hc0 : 0 ≤ c := by
    show 0 ≤ expConvergesConstant Φ
    unfold expConvergesConstant; exact (real_sqrt_nonneg_and_sq _ (Finset.sum_nonneg fun _ _ => Finset.sum_nonneg fun _ _ => sq_nonneg _)).1
  have hpart : ∀ N, ∑ m ∈ Finset.range (N + 1), ‖((Nat.factorial m : 𝕂))⁻¹ • Φ^[m] Y‖
      ≤ ‖Y‖ * realExpSeriesSum c := fun N =>
    calc ∑ m ∈ Finset.range (N + 1), ‖((Nat.factorial m : 𝕂))⁻¹ • Φ^[m] Y‖
        = ∑ m ∈ Finset.range (N + 1), ‖Φ^[m] Y‖ / (Nat.factorial m : ℝ) := by
          refine Finset.sum_congr rfl fun m _ => ?_
          rw [matrix_norm_smul, real_or_complex_norm_inv_factorial, inv_mul_eq_div]  -- スカラー倍のノルムと `|1/m!| = 1/m!`
      _ ≤ ∑ m ∈ Finset.range (N + 1), ‖Y‖ * (c ^ m / (Nat.factorial m : ℝ)) := by
          rw [Finset.sum_range, Finset.sum_range]
          refine finite_sum_of_real_numbers_is_monotone _ _ _ fun m => ?_
          rw [mul_div_assoc', mul_comm ‖Y‖]
          exact div_le_div_of_nonneg_right
            ((exp_converges_linear_map_iterate Φ hadd hsmul m).2.2 Y) (inclusion_zz_to_rr_zero.symm.trans_le (inclusion_zz_to_rr_is_monotone_natCast 0 _ (Nat.zero_le _)))  -- (2b) を各項に適用する
      _ = ‖Y‖ * realExpPartialSum c N := by
          rw [realExpPartialSum, Finset.sum_range, Finset.sum_range]
          exact finite_sum_of_real_scalar_multiples_succ N ‖Y‖ _
      _ ≤ ‖Y‖ * realExpSeriesSum c :=
          mul_le_mul_of_nonneg_left ((real_exp_series_converges hc0).2.1 N) (matrix_norm_nonneg _)
                                                          -- `real_exp_series_converges` (2) を `a = c_Φ` に適用し、`‖Y‖ ≥ 0`
  -- 非負項の実数級数の部分和は単調非減少で上に有界なので収束する
  have hnorm : Summable fun m : ℕ => ‖((Nat.factorial m : 𝕂))⁻¹ • Φ^[m] Y‖ := by
    refine summable_of_sum_range_le (c := ‖Y‖ * realExpSeriesSum c) (fun _ => matrix_norm_nonneg _) fun k => ?_
    exact (Finset.sum_le_sum_of_subset_of_nonneg (Finset.range_subset_range.mpr (Nat.le_succ k))
      fun _ _ _ => matrix_norm_nonneg _).trans (hpart k)
  -- `matrix_completeness` (2)（絶対収束判定）
  exact tendsto_iff_norm_sub_tendsto_zero.2 ((matrix_completeness (𝕂 := 𝕂) (n := n)).2 _ hnorm).2.1

/-- 人手 `exp_converges` Step 8 の (2d) の前半: `T(Y + Z) = T(Y) + T(Z)`。 -/
theorem exp_converges_linear_map_series_add (Φ : Matrix n n 𝕂 → Matrix n n 𝕂)
    (hadd : ∀ Y Z, Φ (Y + Z) = Φ Y + Φ Z) (hsmul : ∀ (c : 𝕂) Y, Φ (c • Y) = c • Φ Y) (Y Z : Matrix n n 𝕂) :
    linMapExpSum Φ (Y + Z) = linMapExpSum Φ Y + linMapExpSum Φ Z := by
  have hY := exp_converges_linear_map_series_tendsto Φ hadd hsmul Y
  have hZ := exp_converges_linear_map_series_tendsto Φ hadd hsmul Z
  -- `T_N` の線型性（(2b) より各 `Φ^m` は線型で、有限和なので項ごとに確かめる）
  have hTN : ∀ N, linMapExpPartialSum Φ (Y + Z) N = linMapExpPartialSum Φ Y N + linMapExpPartialSum Φ Z N := by
    intro N
    simp only [linMapExpPartialSum, (exp_converges_linear_map_iterate Φ hadd hsmul _).1,
      real_or_complex_matrix_smul_add]
    -- 有限和を項ごとに分ける（項の数の帰納法と、成分ごとの四則）
    induction N with
    | zero => rw [Finset.sum_range_one, Finset.sum_range_one, Finset.sum_range_one]
    | succ N ih =>
        rw [Finset.sum_range_succ, ih, Finset.sum_range_succ _ (N + 1), Finset.sum_range_succ _ (N + 1)]
        ext i j
        simp only [Matrix.add_apply]
        real_or_complex_by_components
  have hlim : Tendsto (linMapExpPartialSum Φ (Y + Z)) atTop (𝓝 (linMapExpSum Φ Y + linMapExpSum Φ Z)) := by
    refine tendsto_iff_norm_sub_tendsto_zero.2 (squeeze_zero (fun N => matrix_norm_nonneg _) (fun N => ?_)
      (by simpa using (tendsto_iff_norm_sub_tendsto_zero.1 hY).add (tendsto_iff_norm_sub_tendsto_zero.1 hZ)))
    calc ‖linMapExpPartialSum Φ (Y + Z) N - (linMapExpSum Φ Y + linMapExpSum Φ Z)‖
        = ‖(linMapExpPartialSum Φ Y N - linMapExpSum Φ Y) + (linMapExpPartialSum Φ Z N - linMapExpSum Φ Z)‖ := by
          rw [hTN]                                         -- `T_N` の線型性
          congr 1
          ext i j
          simp only [Matrix.add_apply, Matrix.sub_apply]
          real_or_complex_by_components
      _ ≤ ‖linMapExpPartialSum Φ Y N - linMapExpSum Φ Y‖ + ‖linMapExpPartialSum Φ Z N - linMapExpSum Φ Z‖ :=
          matrix_norm_add_le _ _                                 -- 三角不等式
  -- 極限の一意性（`matrix_norm_triangle_inequality` (4)）
  exact matrix_limit_unique _ _ _
    (tendsto_iff_norm_sub_tendsto_zero.1 (exp_converges_linear_map_series_tendsto Φ hadd hsmul (Y + Z)))
    (tendsto_iff_norm_sub_tendsto_zero.1 hlim)

/-- 人手 `exp_converges` Step 8 の (2d) の後半: `T(cY) = c T(Y)`。 -/
theorem exp_converges_linear_map_series_smul (Φ : Matrix n n 𝕂 → Matrix n n 𝕂)
    (hadd : ∀ Y Z, Φ (Y + Z) = Φ Y + Φ Z) (hsmul : ∀ (c : 𝕂) Y, Φ (c • Y) = c • Φ Y) (c : 𝕂) (Y : Matrix n n 𝕂) :
    linMapExpSum Φ (c • Y) = c • linMapExpSum Φ Y := by
  have hY := exp_converges_linear_map_series_tendsto Φ hadd hsmul Y
  -- `T_N` の線型性
  have hTN : ∀ N, linMapExpPartialSum Φ (c • Y) N = c • linMapExpPartialSum Φ Y N := by
    intro N
    rw [linMapExpPartialSum, linMapExpPartialSum, real_or_complex_matrix_smul_sum]
    exact Finset.sum_congr rfl fun k _ => by
      rw [(exp_converges_linear_map_iterate Φ hadd hsmul _).2.1]
      ext i j
      simp only [Matrix.smul_apply, smul_eq_mul]
      real_or_complex_by_components
  have hlim : Tendsto (linMapExpPartialSum Φ (c • Y)) atTop (𝓝 (c • linMapExpSum Φ Y)) := by
    refine tendsto_iff_norm_sub_tendsto_zero.2 (squeeze_zero (fun N => matrix_norm_nonneg _) (fun N => le_of_eq ?_)
      (by simpa only [real_times_zero_is_zero] using (tendsto_iff_norm_sub_tendsto_zero.1 hY).const_mul ‖c‖))
    calc ‖linMapExpPartialSum Φ (c • Y) N - c • linMapExpSum Φ Y‖
        = ‖c • (linMapExpPartialSum Φ Y N - linMapExpSum Φ Y)‖ := by rw [hTN, real_or_complex_matrix_smul_sub]  -- `T_N` の線型性
      _ = ‖c‖ * ‖linMapExpPartialSum Φ Y N - linMapExpSum Φ Y‖ := matrix_norm_smul _ _  -- スカラー倍のノルム
  -- 極限の一意性
  exact matrix_limit_unique _ _ _
    (tendsto_iff_norm_sub_tendsto_zero.1 (exp_converges_linear_map_series_tendsto Φ hadd hsmul (c • Y)))
    (tendsto_iff_norm_sub_tendsto_zero.1 hlim)

/-- **`exp_converges`**（`K = ℝ` または `ℂ`、添字の有限集合 `n`）。`S_N := Σ_{m=0}^{N}(1/m!)A^m`、`S := exp(A)` とする。
- `S_N → S`（主張の `S` の存在。`matrix_exp_series_converges` (1)）。
- (1a) すべての `v ∈ K^n` について `‖S_N v − S v‖ → 0`。
- (1b) すべての `i, j` について `(S_N)_{ij} → S_{ij}`。
- (2) 和と定数倍を保つ `Φ : Mat(n,K) → Mat(n,K)` について、(2a) `‖Φ(Y)‖ ≤ c_Φ‖Y‖`、(2b) `Φ^m` は和と定数倍を保ち
  `‖Φ^m(Y)‖ ≤ c_Φ^m‖Y‖`、(2c) `T_N(Y) → T(Y)`、(2d) `T` は和と定数倍を保つ。 -/
theorem exp_converges (A : Matrix n n 𝕂) :
    (∀ v : n → 𝕂, Tendsto (fun N => ‖WithLp.toLp 2 (matrixExpPartialSum A N *ᵥ v - NormedSpace.exp A *ᵥ v)‖)
      atTop (𝓝 0)) ∧
    (∀ i j : n, Tendsto (fun N => matrixExpPartialSum A N i j) atTop (𝓝 (NormedSpace.exp A i j))) ∧
    ∀ Φ : Matrix n n 𝕂 → Matrix n n 𝕂, (∀ Y Z, Φ (Y + Z) = Φ Y + Φ Z) → (∀ (c : 𝕂) Y, Φ (c • Y) = c • Φ Y) →
      (∀ Y, ‖Φ Y‖ ≤ expConvergesConstant Φ * ‖Y‖) ∧
      (∀ m : ℕ, (∀ Y Z, Φ^[m] (Y + Z) = Φ^[m] Y + Φ^[m] Z) ∧ (∀ (c : 𝕂) Y, Φ^[m] (c • Y) = c • Φ^[m] Y) ∧
        ∀ Y, ‖Φ^[m] Y‖ ≤ expConvergesConstant Φ ^ m * ‖Y‖) ∧
      (∀ Y, Tendsto (linMapExpPartialSum Φ Y) atTop (𝓝 (linMapExpSum Φ Y))) ∧
      (∀ Y Z, linMapExpSum Φ (Y + Z) = linMapExpSum Φ Y + linMapExpSum Φ Z) ∧
      (∀ (c : 𝕂) Y, linMapExpSum Φ (c • Y) = c • linMapExpSum Φ Y) := by
  have hS := (matrix_exp_series_converges A).1             -- `matrix_exp_series_converges` (1)
  refine ⟨exp_converges_mulVec_of_tendsto A _ hS, exp_converges_entry_of_tendsto A _ hS,
    fun Φ hadd hsmul => ⟨exp_converges_linear_map_bound Φ hadd hsmul,
      exp_converges_linear_map_iterate Φ hadd hsmul, exp_converges_linear_map_series_tendsto Φ hadd hsmul,
      exp_converges_linear_map_series_add Φ hadd hsmul, exp_converges_linear_map_series_smul Φ hadd hsmul⟩⟩

end Frobenius

end Ising2D
