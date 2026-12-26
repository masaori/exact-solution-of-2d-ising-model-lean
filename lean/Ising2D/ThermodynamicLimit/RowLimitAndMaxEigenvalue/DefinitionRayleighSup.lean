/-
# `c(M) := sup_{‖x‖=1} xᵀ W x` の定義

正本: `structured-latex/content/thermodynamic_limit_row_limit_and_max_eigenvalue.ts`
（`maxeig_006_definition_rayleigh_sup`、ラベル **`def_rayleigh_sup`**）

人手証明のとおり、**`c(M)` は最大固有値ではなく Rayleigh 商の上限として定義する。**
上限が達成されること（固有値の存在・スペクトル定理）はここでも以降でも一切使わない。

上に有界であることは、人手証明と同じく、成分の有限和 `x^⊤Wx ≤ |x^⊤Wx| ≤ Σ_iΣ_j|W_ij|` で示す（`rayleighSet_bddAbove`）。
この評価は `W` の対称性も半正定値性も使わないので、`rayleighSet_bddAbove`・`le_rayleighSup`・`quad_le_rayleighSup_mul` は `W` に仮定を置かない。
このファイルで正定値性を使うのは `c(M) > 0`（`rayleighSup_pos`）だけである。

人手の主張の冒頭の `d := 2_ℤ^{M_col}`（行列の大きさ・ベクトルの次元・添字の範囲 `{1,…,d}`）は、ここでは任意の有限型の添字 `n` で受ける。
具体的な `W`（`physicalSymTransferR M K_1 K_2`）に当てるときの添字は `Conf M` で、`d = 2_ℤ^M` に当たるのは `ℕ` の等式 `card_conf_nat`、`d ∈ ℤ_{≥1}` は人手 `power_of_two_in_integers_is_at_least_one` である。

`def_rayleigh_sup`（`sSup`）を一般化した必要十分版はない（`sSup` は ℝ の完備性そのものなので、ほどく余地がない）。
具体版と必要十分版を互いに参照させないため、それを使う必要十分版の記録（`NecSuf/EvenSectorUpperBound.lean`）のために、
同じ式・同じ手順の `NecSuf.rayleighSet'`・`rayleighSup'` とその性質を `NecSuf/RayleighSupAndSectorRayleighSup.lean` に置いた
（上界の 4 行・6 行・2 行の補題は係数を順序環へ上げてある）。一致は導出 `DefinitionRayleighSupFromNecSuf.lean` が述べる。

上に有界であることを示す人手の鎖と Lean の対応:

| 人手の段 | Lean |
| --- | --- |
| `‖x‖ = 1` から `|x_i| ≤ 1`（4 行と `nonnegative_real_order_from_squares`） | `abs_component_le_one_of_unit` |
| 項ごとの 6 行 `|x_iW_ijx_j| = … ≤ |W_ij|` | `abs_bilinear_term_le_abs_entry` |
| 各 `i` の 2 行 `|Σ_j x_iW_ijx_j| ≤ Σ_j|x_iW_ijx_j| ≤ Σ_j|W_ij|` | `abs_bilinear_row_le_row_abs_sum` |
| 外側の 4 行 `x^⊤Wx ≤ |x^⊤Wx| = |ΣΣ x_iW_ijx_j| ≤ Σ_i|Σ_j …| ≤ ΣΣ|W_ij|` | `bilinear_le_abs_entry_sum` |
| `𝓡` は上に有界 | `rayleighSet_bddAbove` |
| `𝓡 ⊆ ℝ_{>0}` の段の「`‖x‖ = 1` なら `x ≠ 0`」（人手 `unit_norm_vector_is_nonzero` を引く） | `ne_zero_of_unit_norm`（`ClaimUnitNormVectorIsNonzero.lean`） |
| `\|(e_1)_i\|^2` の 3 行の鎖 2 本と `‖e_1‖ = √(1 + 0 + ⋯ + 0) = √1 = 1` の 4 行 | `vecNorm_single` |
| `c(M_col) = sup 𝓡 ≥ e_1^⊤W_ℝe_1 > 0` の 3 行 | `rayleighSup_pos` |
| `(tx)^⊤W_ℝ(tx) = t² x^⊤W_ℝx` の成分表示・乗法則・有限和の定数倍 | `quad_smul` |

人手の `x^⊤W_ℝx` は `def_real_bilinear_value` の `Σ_kΣ_l (x_kW_kl)x_l` で、Lean では前提つきの `realBilinearValue hd x W x`
（値は mathlib の `x ⬝ᵥ W *ᵥ x`）である。本文の定義の前提 `n ∈ ℤ_{≥1}`（ここでは `d ∈ ℤ_{≥1}`）は、添字の型の元の個数が 1 以上であることの
証明 `hd` として `𝓡`・`c(M)`（`rayleighSet hd W`・`rayleighSup hd W`）と補題が引数に取る。
`realBilinearValue_apply`（`MathematicalTools/TraceConjugateTransposeAndPositiveDefiniteness/RealMatrixBilinearFormAndNorm.lean`）が定義を人手の和の形へ開く（`def_real_bilinear_value` の行に当たる）。
`e_1` を取る段の「添字 `1` がある」は `hd` から得る（`Fintype.card_pos_iff`）。
有限和の主張は、添字が有限型 `n` の和に当てる `_fintype` 版（`ClaimFiniteSumsOfRealNumbers.lean`）を引く。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionRealAbsoluteValue
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimPsdCauchySchwarz
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimNonnegativeRealOrderFromSquares
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimRealAbsoluteValueBoundsTriangleAndProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealAbsoluteValueAndOfRealSum
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfRealOneIsOne
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimUnitNormVectorIsNonzero
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.ClaimNormOfNormalizedRealVectorIsOne
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal

set_option linter.unusedSectionVars false

namespace Ising2D

open Matrix

variable {n : Type*} [Fintype n] [DecidableEq n]

/-- スカラー倍に対する 2 次形式の振る舞い `(cx)ᵀA(cx) = c²(xᵀAx)`。 -/
theorem quad_smul (hd : 1 ≤ Fintype.card n) (A : Matrix n n ℝ) (c : ℝ) (x : n → ℝ) :
    realBilinearValue hd (c • x) A (c • x) = c ^ 2 * realBilinearValue hd x A x := by
  calc
    realBilinearValue hd (c • x) A (c • x)
        = ∑ i, ∑ j, (c * x i) * A i j * (c * x j) := by
            rw [realBilinearValue_apply]
            simp only [Pi.smul_apply, smul_eq_mul]
    _ = ∑ i, ∑ j, c ^ 2 * (x i * A i j * x j) := by
          apply Finset.sum_congr rfl
          intro i _
          apply Finset.sum_congr rfl
          intro j _
          ring
    _ = ∑ i, c ^ 2 * (∑ j, x i * A i j * x j) := by
          apply Finset.sum_congr rfl
          intro i _
          exact finite_sum_of_real_scalar_multiples_fintype _ _
    _ = c ^ 2 * (∑ i, ∑ j, x i * A i j * x j) :=
          finite_sum_of_real_scalar_multiples_fintype _ _
    _ = c ^ 2 * realBilinearValue hd x A x := by rw [realBilinearValue_apply]

/-- 人手 `def_rayleigh_sup` の、上に有界であることを示す段の前半: `‖x‖ = 1` なら各 `i` について `|x_i| ≤ 1`。 -/
theorem abs_component_le_one_of_unit (x : n → ℝ) (hx : vecNorm x = 1) (i : n) : |x i| ≤ 1 := by
  have hge : ∑ k, |x k| ^ 2 ≥ |x i| ^ 2 :=
    finite_sum_of_nonnegative_reals_ge_term_fintype (fun k => |x k| ^ 2)
      (fun k => sq_nonneg _) i                                              -- `finite_sum_of_nonnegative_reals_is_at_least_each_term`（`a_j → |x_j|^2`、`k → i`）
  have hsum_nonneg : 0 ≤ ∑ k, |x k| ^ 2 := le_trans (sq_nonneg _) hge       -- 鎖の前: `Σ|x_j|^2 ≥ |x_i|^2 ≥ 0`
  have hsq : |x i| ^ 2 ≤ 1 ^ 2 :=
    calc |x i| ^ 2
        ≤ ∑ k, |x k| ^ 2 := hge                                             -- 1 行目: `finite_sum_of_nonnegative_reals_is_at_least_each_term`（`a_j → |x_j|^2`、`k → i`）
      _ = Real.sqrt (∑ k, |x k| ^ 2) ^ 2 :=
          (real_sqrt_nonneg_and_sq _ hsum_nonneg).2.symm                    -- 2 行目: `definition_of_sqrt_r_positive` の `y^2 = x`
      _ = vecNorm x ^ 2 := by                                               -- 3 行目: `def_matrix_norm` の `‖w‖`
          rw [vecNorm, vecNormSq_eq_sum]
          simp only [square_of_real_absolute_value]                         -- `square_of_real_absolute_value` は人手の行ではない。Lean の `vecNormSq`（`x⬝x = Σ x_k^2`）と
                                                                            -- `def_matrix_norm`（`Σ|w_k|^2`）の書き方の差を埋める段
      _ = 1 ^ 2 := by rw [hx]                                               -- 4 行目: `‖x‖ = 1`
  exact nonnegative_real_order_from_squares (real_abs_of_nonneg_and_of_neg _).2.2 real_zero_less_than_one.le hsq
                                                                            -- `def_real_absolute_value` の非負性、`nonnegative_real_order_from_squares`（`u → |x_i|`、`v → 1`）

/-- 人手証明の `𝓡 = {xᵀWx | ‖x‖ = 1}`。 -/
def rayleighSet (hd : 1 ≤ Fintype.card n) (W : Matrix n n ℝ) : Set ℝ :=
  {r | ∃ x : n → ℝ, vecNorm x = 1 ∧ r = realBilinearValue hd x W x}

/-- 人手証明の `c(M) := sup 𝓡`。 -/
noncomputable def rayleighSup (hd : 1 ≤ Fintype.card n) (W : Matrix n n ℝ) : ℝ := sSup (rayleighSet hd W)

/-- 人手 `def_rayleigh_sup` の項ごとの 6 行: すべての `k` で `|x_k| ≤ 1` なら `|x_iW_ijx_j| ≤ |W_ij|`。 -/
theorem abs_bilinear_term_le_abs_entry (W : Matrix n n ℝ) (x : n → ℝ) (hx : ∀ k, |x k| ≤ 1) (i j : n) :
    |x i * W i j * x j| ≤ |W i j| := by
  have hnn : 0 ≤ |x i| * |W i j| :=
    mul_nonneg (real_abs_of_nonneg_and_of_neg _).2.2 (real_abs_of_nonneg_and_of_neg _).2.2
                                                                            -- `def_real_absolute_value` の非負性から、非負の実数の積
  calc |x i * W i j * x j|
      = |x i * W i j| * |x j| := real_abs_of_product _ _                     -- `real_abs_of_product`（`a → x_iW_ij`、`b → x_j`）
    _ = |x i| * |W i j| * |x j| := by rw [real_abs_of_product (x i) (W i j)] -- `real_abs_of_product`（`a → x_i`、`b → W_ij`）
    _ ≤ |x i| * |W i j| * 1 := mul_le_mul_of_nonneg_left (hx j) hnn          -- `|x_j| ≤ 1` の両辺に非負の実数 `|x_i||W_ij|` を左から掛ける
    _ = |x i| * |W i j| := mul_one _                                          -- 1 は ℝ の積の単位元
    _ ≤ 1 * |W i j| := mul_le_mul_of_nonneg_right (hx i) (real_abs_of_nonneg_and_of_neg _).2.2
                                                                            -- `|x_i| ≤ 1` の両辺に非負の実数 `|W_ij|` を右から掛ける
    _ = |W i j| := one_mul _                                                  -- 1 は ℝ の積の単位元

/-- 人手 `def_rayleigh_sup` の各 `i` の 2 行: `|Σ_j x_iW_ijx_j| ≤ Σ_j|x_iW_ijx_j| ≤ Σ_j|W_ij|`。 -/
theorem abs_bilinear_row_le_row_abs_sum (W : Matrix n n ℝ) (x : n → ℝ) (hx : ∀ k, |x k| ≤ 1) (i : n) :
    |∑ j, x i * W i j * x j| ≤ ∑ j, |W i j| :=
  calc |∑ j, x i * W i j * x j|
      ≤ ∑ j, |x i * W i j * x j| :=
        finite_sum_of_real_numbers_triangle_inequality_fintype _              -- `finite_sum_of_real_numbers_triangle_inequality`（`a_j → x_iW_ijx_j`）
    _ ≤ ∑ j, |W i j| :=
        finite_sum_of_real_numbers_is_monotone_fintype _ _
          (abs_bilinear_term_le_abs_entry W x hx i)                           -- `finite_sum_of_real_numbers_is_monotone`。各 `j` の大小は項ごとの 6 行

/-- 人手 `def_rayleigh_sup` の外側の 4 行: すべての `k` で `|x_k| ≤ 1` なら `x^⊤Wx ≤ Σ_iΣ_j|W_ij|`。 -/
theorem bilinear_le_abs_entry_sum (hd : 1 ≤ Fintype.card n) (W : Matrix n n ℝ) (x : n → ℝ) (hx : ∀ k, |x k| ≤ 1) :
    realBilinearValue hd x W x ≤ ∑ i, ∑ j, |W i j| :=
  calc realBilinearValue hd x W x
      ≤ |realBilinearValue hd x W x| := real_number_is_at_most_its_absolute_value _ -- `real_number_is_at_most_its_absolute_value`（`q → x^⊤Wx`）
    _ = |∑ i, ∑ j, x i * W i j * x j| := by
        rw [realBilinearValue_apply hd]                         -- `def_real_bilinear_value`（`P → W`、`y → x`）
    _ ≤ ∑ i, |∑ j, x i * W i j * x j| :=
        finite_sum_of_real_numbers_triangle_inequality_fintype _              -- `finite_sum_of_real_numbers_triangle_inequality`（`a_i → Σ_j x_iW_ijx_j`）
    _ ≤ ∑ i, ∑ j, |W i j| :=
        finite_sum_of_real_numbers_is_monotone_fintype _ _
          (abs_bilinear_row_le_row_abs_sum W x hx)                            -- `finite_sum_of_real_numbers_is_monotone`。各 `i` の大小は各 `i` の 2 行

/-- 人手 `def_rayleigh_sup` の「`𝓡` は上に有界」: 上界は `x` によらない `Σ_iΣ_j|W_ij|`。`W` に仮定を置かない。 -/
theorem rayleighSet_bddAbove (hd : 1 ≤ Fintype.card n) (W : Matrix n n ℝ) : BddAbove (rayleighSet hd W) := by
  refine ⟨∑ i, ∑ j, |W i j|, ?_⟩
  rintro r ⟨x, hx, rfl⟩
  exact bilinear_le_abs_entry_sum hd W x (abs_component_le_one_of_unit x hx)     -- `‖x‖ = 1` から `|x_k| ≤ 1`、続けて外側の 4 行

/-- 単位ベクトルに対する `xᵀWx ≤ c(M)`。 -/
theorem le_rayleighSup {hd : 1 ≤ Fintype.card n} {W : Matrix n n ℝ} {x : n → ℝ} (hx : vecNorm x = 1) :
    realBilinearValue hd x W x ≤ rayleighSup hd W :=
  le_csSup (rayleighSet_bddAbove hd W) ⟨x, hx, rfl⟩

/-- 人手証明の `xᵀWx ≤ c(M)‖x‖²`（任意の `x`）。 -/
theorem quad_le_rayleighSup_mul {hd : 1 ≤ Fintype.card n} {W : Matrix n n ℝ} (x : n → ℝ) :
    realBilinearValue hd x W x ≤ rayleighSup hd W * vecNormSq x := by
  rcases eq_or_ne x 0 with rfl | hx
  · -- `x = 0` なら両辺は零（`0 = 0·0` と書き、`(tx)^⊤W_ℝ(tx) = t^2x^⊤W_ℝx`・`‖tx‖^2 = t^2‖x‖^2` を `t → 0` で使う）
    have hz : (0 : ℝ) ^ 2 = 0 := by rw [square_of_real_number_is_product, real_times_zero_is_zero]
    have h0 : (0 : n → ℝ) = (0 : ℝ) • (0 : n → ℝ) := funext fun _ => (real_times_zero_is_zero 0).symm
    have hl : realBilinearValue hd 0 W 0 = 0 := by
      rw [h0, quad_smul, hz, mul_comm, real_times_zero_is_zero]
    have hr : vecNormSq (0 : n → ℝ) = 0 := by
      rw [h0, vecNormSq_smul, hz, mul_comm, real_times_zero_is_zero]
    rw [hl, hr, real_times_zero_is_zero]
  · have ha : 0 < vecNormSq x := by
      rw [← vecNorm_sq, square_of_real_number_is_product]
      exact real_product_of_positives_is_positive _ _ (vecNorm_pos_of_ne_zero hx) (vecNorm_pos_of_ne_zero hx)
    set a := vecNormSq x with hadef
    set c : ℝ := (Real.sqrt a)⁻¹ with hcdef
    have hsq : Real.sqrt a ^ 2 = a := (real_sqrt_nonneg_and_sq a ha.le).2
    have hc2 : c ^ 2 = a⁻¹ := by
      rw [hcdef, inv_pow, hsq]
    have hunit : vecNorm (c • x) = 1 :=
      norm_of_normalized_real_vector_is_one x (c • x) hx (by
        intro k
        simp [hcdef, hadef, vecNorm, div_eq_mul_inv, mul_comm])
    have hle := le_rayleighSup (hd := hd) (W := W) hunit
    have hscaled : realBilinearValue hd (c • x) W (c • x) =
        a⁻¹ * realBilinearValue hd x W x := by rw [quad_smul, hc2]
    calc realBilinearValue hd x W x = a * (a⁻¹ * realBilinearValue hd x W x) := by
          field_simp
      _ = a * realBilinearValue hd (c • x) W (c • x) := by rw [hscaled]
      _ ≤ a * rayleighSup hd W := by
          exact mul_le_mul_of_nonneg_left hle ha.le
      _ = rayleighSup hd W * a := by ring

/-- `finite_sum_of_real_numbers_with_single_nonzero_term` を、番号を振った有限の添字集合の上で、`k` 番目の項だけが `a` の和へ当てる:
`0 + ⋯ + 0 + a + 0 + ⋯ + 0 = a`。 -/
theorem real_sum_of_single_term {ι : Type*} [Fintype ι] [DecidableEq ι] (k : ι) (a : ℝ) :
    ∑ j, (if j = k then a else 0) = a := by
  obtain ⟨m, hm⟩ : ∃ m, Fintype.card ι = m + 1 :=
    Nat.exists_eq_succ_of_ne_zero (Fintype.card_pos_iff.2 ⟨k⟩).ne'
  let e : ι ≃ Fin (m + 1) := (Fintype.equivFin ι).trans (finCongr hm)
  calc ∑ j, (if j = k then a else 0)
      = ∑ i, (if e.symm i = k then a else 0) :=
        finset_sum_real_eq_finite_sum_over_numbering _ e.symm.bijective fun j => if j = k then a else 0
    _ = if e.symm (e k) = k then a else 0 :=
        finite_sum_of_real_numbers_with_single_nonzero_term_succ m (fun i => if e.symm i = k then a else 0) (e k)
          fun i hi => if_neg fun h => hi (by rw [← h, e.apply_symm_apply])
    _ = a := if_pos (e.symm_apply_apply k)

/-- 人手 `def_rayleigh_sup` の `‖e_1‖ = 1`: `i ≠ 1` の `|(e_1)_i|^2 = |0|^2 = 0^2 = 0` と `|(e_1)_1|^2 = |1|^2 = 1^2 = 1` の 3 行の鎖 2 本と、
`‖e_1‖ = √(Σ_i|(e_1)_i|^2) = √(1 + 0 + ⋯ + 0) = √1 = 1` の 4 行の鎖。人手の `e_1` は Lean の `Pi.single i₁ 1`（`i₁` が人手の添字 `1`）。 -/
theorem vecNorm_single (i₁ : n) : vecNorm (Pi.single i₁ (1 : ℝ)) = 1 := by
  have hoff : ∀ i, i ≠ i₁ → |(Pi.single i₁ (1 : ℝ) : n → ℝ) i| ^ 2 = 0 := fun i hi =>
    calc |(Pi.single i₁ (1 : ℝ) : n → ℝ) i| ^ 2
        = |(0 : ℝ)| ^ 2 := by rw [Pi.single_eq_of_ne hi]                    -- `i ≠ 1` なので `(e_1)_i = 0`
      _ = (0 : ℝ) ^ 2 := by rw [(real_abs_of_nonneg_and_of_neg _).1 (le_refl (0 : ℝ))] -- `def_real_absolute_value` の `0 ≥ 0` の場合 `|0| = 0`
      _ = 0 := zero_pow two_ne_zero                                         -- `ℝ` で `0^2 = 0`
  have hon : |(Pi.single i₁ (1 : ℝ) : n → ℝ) i₁| ^ 2 = 1 :=
    calc |(Pi.single i₁ (1 : ℝ) : n → ℝ) i₁| ^ 2
        = |(1 : ℝ)| ^ 2 := by rw [Pi.single_eq_same]                        -- `(e_1)_1 = 1`
      _ = (1 : ℝ) ^ 2 := by rw [(real_abs_of_nonneg_and_of_neg _).1 real_zero_less_than_one.le] -- `def_real_absolute_value` の `1 ≥ 0` の場合 `|1| = 1`
      _ = 1 := power_of_real_one_is_one 2                                   -- `power_of_real_one_is_one`（`m → 2`）
  calc vecNorm (Pi.single i₁ (1 : ℝ))
      = Real.sqrt (∑ i, |(Pi.single i₁ (1 : ℝ) : n → ℝ) i| ^ 2) := by
        rw [vecNorm, vecNormSq_eq_sum]
        simp only [square_of_real_absolute_value]                           -- `def_matrix_norm`（`K = ℝ`、`w → e_1`）。書き方の差は `ne_zero_of_unit_norm` と同じ
    _ = Real.sqrt (∑ i, if i = i₁ then (1 : ℝ) else 0) := by
        congr 1
        refine Finset.sum_congr rfl fun i _ => ?_
        by_cases h : i = i₁
        · rw [if_pos h, h, hon]
        · rw [if_neg h, hoff i h]                                           -- 上の `|(e_1)_1|^2 = 1` と `|(e_1)_i|^2 = 0`（`i ≠ 1`）を各項へ（`1 + 0 + ⋯ + 0`）
    _ = Real.sqrt 1 := by rw [real_sum_of_single_term]
                                                                            -- （`finite_sum_of_real_numbers_with_single_nonzero_term`）
    _ = 1 := sqrt_of_real_one_is_one                                        -- `sqrt_of_real_one_is_one`

theorem rayleighSet_nonempty (hd : 1 ≤ Fintype.card n) (W : Matrix n n ℝ) : (rayleighSet hd W).Nonempty := by
  obtain ⟨i⟩ := (Fintype.card_pos_iff.mp hd : Nonempty n)                  -- `d ≥ 1` なので添字 `1` がある
  exact ⟨_, ⟨Pi.single i 1, vecNorm_single i, rfl⟩⟩

/-- **人手 `def_rayleigh_sup` の `c(M_col) > 0` の 3 行の鎖**（`W` の正定値性だけを使う）:
`c(M_col) = sup 𝓡 ≥ e_1^⊤We_1 > 0`。`e_1` は Lean の `Pi.single i 1`（添字 `i` は前提 `hd`（`d ≥ 1`）から取る）、
`‖e_1‖ = 1` は `vecNorm_single`、`e_1^⊤We_1 > 0` は `𝓡 ⊆ ℝ_{>0}` の段（`ne_zero_of_unit_norm` と正定値性）。 -/
theorem rayleighSup_pos {hd : 1 ≤ Fintype.card n} {W : Matrix n n ℝ}
    (hpd : ∀ x : n → ℝ, x ≠ 0 → 0 < realBilinearValue hd x W x) : 0 < rayleighSup hd W := by
  obtain ⟨i⟩ := (Fintype.card_pos_iff.mp hd : Nonempty n)                  -- `d ≥ 1` なので添字 `1` がある
  calc 0 < realBilinearValue hd (Pi.single i 1 : n → ℝ) W (Pi.single i 1 : n → ℝ) :=
        hpd _ (ne_zero_of_unit_norm (vecNorm_single i))                     -- `e_1^⊤We_1 ∈ 𝓡 ⊆ ℝ_{>0}`
    _ ≤ rayleighSup hd W := le_rayleighSup (vecNorm_single i)                  -- 上限は `𝓡` の上界（`c(M_col) = sup 𝓡`）

end Ising2D
