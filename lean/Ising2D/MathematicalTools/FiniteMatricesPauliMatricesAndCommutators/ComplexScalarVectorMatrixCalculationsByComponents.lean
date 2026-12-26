/-
# 複素数・数ベクトル・行列の、成分に戻して済む計算（**具体版**）

本文が主張として立てず、定義（`definition_of_cc` の対、`multiply_by_minus_one`、数ベクトルと行列の成分ごとの演算）へ戻せば
実数の公理と複素数の体の性質だけで済む段を、ここにまとめる。本文の主張と同じ内容のものは置かない
（それぞれの主張の具体版を使う）。

必要十分版は置かない: 本文の主張に対応する宣言ではない。
-/
import Mathlib.Analysis.Complex.Trigonometric
import Mathlib.LinearAlgebra.Matrix.Defs
import Mathlib.Tactic.Ring
import Mathlib.Tactic.LinearCombination
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexInverse
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC

namespace Ising2D

/-! ### 複素数（対の成分での計算） -/

/-- `-0_ℂ = 0_ℂ`（対の成分ごとに `-0 = 0`）。 -/
theorem complex_neg_zero_by_components : -(0 : ℂ) = 0 := by
  have h : -(0 : ℝ) = 0 := by ring
  exact Complex.ext h h

/-- `0_ℂ - z = -z`（対の成分ごとに `0 - x = -x`）。 -/
theorem complex_zero_sub_by_components (z : ℂ) : 0 - z = -z :=
  Complex.ext (zero_sub z.re) (zero_sub z.im)

/-- `z - z = 0_ℂ`（対の成分ごとに `x - x = 0`）。 -/
theorem complex_sub_self_by_components (z : ℂ) : z - z = 0 :=
  Complex.ext (sub_self z.re) (sub_self z.im)

/-- `z - w = 0_ℂ` は `z = w` と同じである（対の成分ごとの移項）。 -/
theorem complex_sub_eq_zero_iff_by_components (z w : ℂ) : z - w = 0 ↔ z = w := by
  constructor
  · intro h
    exact Complex.ext (sub_eq_zero.mp (congrArg Complex.re h)) (sub_eq_zero.mp (congrArg Complex.im h))
  · intro h
    rw [h]
    exact complex_sub_self_by_components w

/-- `z + w = 0_ℂ` ならば `z = -w`（対の成分ごとの移項）。 -/
theorem complex_eq_neg_of_add_eq_zero_by_components (z w : ℂ) (h : z + w = 0) : z = -w :=
  Complex.ext (eq_neg_of_add_eq_zero_left (congrArg Complex.re h))
    (eq_neg_of_add_eq_zero_left (congrArg Complex.im h))

/-- `z ≠ 0_ℂ` ならば `-z ≠ 0_ℂ`（対の成分ごとに、符号を反転して `0` になるのは `0` だけ）。 -/
theorem complex_neg_ne_zero_by_components (z : ℂ) (h : z ≠ 0) : -z ≠ 0 := fun h0 =>
  h (Complex.ext (neg_eq_zero.mp (congrArg Complex.re h0)) (neg_eq_zero.mp (congrArg Complex.im h0)))

/-- `2_ℂ z = z + z`（`2_ℂ = (2, 0)` との積の成分を計算し、`2x = x + x`）。 -/
theorem complex_two_mul_by_components (z : ℂ) : 2 * z = z + z := by
  have hre : (2 : ℝ) * z.re - 0 * z.im = z.re + z.re := by ring
  have him : (2 : ℝ) * z.im + 0 * z.re = z.im + z.im := by ring
  exact Complex.ext hre him

/-- 積が `0_ℂ` なら、どちらかの因子が `0_ℂ` である（`|zw|^2 = |z|^2|w|^2` を実部と虚部で書いた実数の等式）。 -/
theorem complex_eq_zero_or_eq_zero_of_mul_eq_zero (z w : ℂ) (h : z * w = 0) : z = 0 ∨ w = 0 := by
  by_cases hz : z = 0
  · exact Or.inl hz
  · by_cases hw : w = 0
    · exact Or.inr hw
    · exfalso
      have hre : z.re * w.re - z.im * w.im = 0 := congrArg Complex.re h
      have him : z.re * w.im + z.im * w.re = 0 := congrArg Complex.im h
      have hprod : (z.re * z.re + z.im * z.im) * (w.re * w.re + w.im * w.im) = 0 := by
        have e : (z.re * z.re + z.im * z.im) * (w.re * w.re + w.im * w.im)
            = (z.re * w.re - z.im * w.im) * (z.re * w.re - z.im * w.im)
              + (z.re * w.im + z.im * w.re) * (z.re * w.im + z.im * w.re) := by ring
        rw [e, hre, him]; ring
      have key : ∀ u : ℂ, u ≠ 0 → 0 < u.re * u.re + u.im * u.im := fun u hu => by
        by_contra hle
        have h1 := mul_self_nonneg u.re
        have h2 := mul_self_nonneg u.im
        exact hu (Complex.ext (mul_self_eq_zero.mp (by linarith)) (mul_self_eq_zero.mp (by linarith)))
      have hinv := mul_inv_cancel₀ (ne_of_gt (key w hw))
      have h0 : z.re * z.re + z.im * z.im = 0 := by
        linear_combination (w.re * w.re + w.im * w.im)⁻¹ * hprod - (z.re * z.re + z.im * z.im) * hinv
      exact ne_of_gt (key z hz) h0

/-- `y ≠ 0` のとき `(x / y)_ℂ = x_ℂ / y_ℂ`（商と逆数の定義へ戻し、対の成分の積を計算する）。 -/
theorem real_inclusion_div_by_components (x y : ℝ) (hy : y ≠ 0) :
    ((x / y : ℝ) : ℂ) = (x : ℂ) / (y : ℂ) := by
  rw [div_eq_mul_inv (x : ℂ), complex_ofReal_inv_components y hy, div_eq_mul_inv]
  have hre : x * y⁻¹ = x * y⁻¹ - 0 * 0 := by ring
  have him : (0 : ℝ) = x * 0 + 0 * y⁻¹ := by ring
  exact Complex.ext hre him

/-- ℂ の四則（和・差・積・符号）だけの等式を、和と積の定義（`definition_of_cc` の対の成分の式）で実部と虚部の
実数の等式に戻し、実数の公理（`ring`）で示す。ℂ の値の関数や有限和は、その値を一つの複素数として扱う。 -/
macro "complex_by_components" : tactic => `(tactic|
  (refine Complex.ext ?_ ?_ <;>
    simp only [Complex.add_re, Complex.add_im, Complex.sub_re, Complex.sub_im, Complex.neg_re, Complex.neg_im,
      Complex.mul_re, Complex.mul_im, Complex.one_re, Complex.one_im, Complex.zero_re, Complex.zero_im,
      Complex.I_re, Complex.I_im, Complex.ofReal_re, Complex.ofReal_im, Complex.natCast_re, Complex.natCast_im,
      Complex.intCast_re, Complex.intCast_im, Complex.re_ofNat, Complex.im_ofNat, pow_two, pow_succ, pow_zero] <;>
    ring))

/-- `(1/2)_ℂ = 1_ℂ / 2_ℂ`。 -/
theorem real_inclusion_half_by_components : ((1 / 2 : ℝ) : ℂ) = 1 / 2 := by
  have h := real_inclusion_div_by_components 1 2 (by norm_num)
  rwa [Complex.ofReal_one, Complex.ofReal_ofNat] at h

/-- `1_ℂ / 2_ℂ = (2_ℂ)⁻¹`（逆数の定義と、`1_ℂ` との積の成分）。 -/
theorem complex_one_div_two_by_components : (1 : ℂ) / 2 = 2⁻¹ := by
  rw [div_eq_mul_inv]
  complex_by_components

/-- `z / 2_ℂ = (1/2)_ℂ z`。 -/
theorem complex_div_two_by_components (z : ℂ) : z / 2 = ((1 / 2 : ℝ) : ℂ) * z := by
  rw [real_inclusion_half_by_components, complex_one_div_two_by_components, div_eq_mul_inv]
  complex_by_components

/-- `(2_ℂ)⁻¹ = (1/2)_ℂ`。成分で計算するために、`2_ℂ` の逆数を実数の包含に直す。 -/
theorem complex_inv_two_by_components : (2 : ℂ)⁻¹ = ((1 / 2 : ℝ) : ℂ) := by
  rw [real_inclusion_half_by_components, complex_one_div_two_by_components]

/-- 既知の等式 `l = r` を `e` 倍して使う計算: `a + e r = b + e l` ならば `a = b`。 -/
theorem complex_eq_by_equation_by_components (e : ℂ) {a b l r : ℂ} (h : l = r) (h2 : a + e * r = b + e * l) :
    a = b := by
  rw [h] at h2
  exact Complex.ext (add_right_cancel (congrArg Complex.re h2)) (add_right_cancel (congrArg Complex.im h2))

/-- `0_ℂ` でない複素数は、等式の両辺の右から約せる。 -/
theorem complex_mul_right_cancel_by_components {a b c : ℂ} (hc : c ≠ 0) (h : a * c = b * c) : a = b := by
  have h0 : (a - b) * c = 0 := by
    rw [show (a - b) * c = a * c - b * c by complex_by_components, h]
    exact complex_sub_self_by_components _
  exact (complex_sub_eq_zero_iff_by_components a b).mp
    ((complex_eq_zero_or_eq_zero_of_mul_eq_zero (a - b) c h0).resolve_right hc)

/-! ### 複素数の有限和・有限積（有限集合の元の個数の帰納法） -/

section FiniteSums
variable {κ κ' : Type*}

/-- `a ∑_j f_j = ∑_j a f_j`。 -/
theorem complex_mul_finset_sum_by_components (a : ℂ) (s : Finset κ) (f : κ → ℂ) :
    a * ∑ j ∈ s, f j = ∑ j ∈ s, a * f j := by
  classical
  induction s using Finset.induction_on with
  | empty => rw [Finset.sum_empty, Finset.sum_empty]; complex_by_components
  | insert i t hi ih =>
      rw [Finset.sum_insert hi, Finset.sum_insert hi, ← ih]
      generalize ∑ j ∈ t, f j = S
      complex_by_components

/-- `(∑_j f_j) a = ∑_j f_j a`。 -/
theorem complex_finset_sum_mul_by_components (s : Finset κ) (f : κ → ℂ) (a : ℂ) :
    (∑ j ∈ s, f j) * a = ∑ j ∈ s, f j * a := by
  have hc : ∀ x y : ℂ, x * y = y * x := fun x y => by complex_by_components
  rw [hc, complex_mul_finset_sum_by_components]
  exact Finset.sum_congr rfl fun j _ => hc a (f j)

/-- `∑_j (f_j - g_j) = ∑_j f_j - ∑_j g_j`。 -/
theorem complex_finset_sum_sub_by_components (s : Finset κ) (f g : κ → ℂ) :
    ∑ j ∈ s, (f j - g j) = ∑ j ∈ s, f j - ∑ j ∈ s, g j := by
  classical
  induction s using Finset.induction_on with
  | empty => rw [Finset.sum_empty, Finset.sum_empty, Finset.sum_empty]; complex_by_components
  | insert i t hi ih =>
      rw [Finset.sum_insert hi, Finset.sum_insert hi, Finset.sum_insert hi, ih]
      complex_by_components

/-- 複素数の二重の有限和は、和の順序を入れ替えても等しい。 -/
theorem complex_finset_sum_comm_by_components (s : Finset κ) (t : Finset κ') (f : κ → κ' → ℂ) :
    ∑ i ∈ s, ∑ j ∈ t, f i j = ∑ j ∈ t, ∑ i ∈ s, f i j := by
  classical
  induction s using Finset.induction_on with
  | empty =>
      rw [Finset.sum_empty]
      induction t using Finset.induction_on with
      | empty => rw [Finset.sum_empty]
      | insert j u hj ih =>
          rw [Finset.sum_insert hj, ← ih, Finset.sum_empty]
          complex_by_components
  | insert i u hi ih =>
      rw [Finset.sum_insert hi, ih]
      have h : ∀ v : Finset κ', ∑ j ∈ v, f i j + ∑ j ∈ v, ∑ k ∈ u, f k j = ∑ j ∈ v, ∑ k ∈ insert i u, f k j := by
        intro v
        induction v using Finset.induction_on with
        | empty => rw [Finset.sum_empty, Finset.sum_empty, Finset.sum_empty]; complex_by_components
        | insert j w hj ihv =>
            rw [Finset.sum_insert hj, Finset.sum_insert hj, Finset.sum_insert hj, ← ihv, Finset.sum_insert hi]
            complex_by_components
      exact h t

/-- 条件の成否を `1_ℂ`・`0_ℂ` で表した因子の有限積は、全ての条件が成り立てば `1_ℂ`、そうでなければ `0_ℂ`。 -/
theorem complex_finset_prod_indicator_by_components (s : Finset κ) (p : κ → Prop) [DecidablePred p]
    [Decidable (∀ i ∈ s, p i)] :
    ∏ i ∈ s, (if p i then (1 : ℂ) else 0) = if ∀ i ∈ s, p i then 1 else 0 := by
  classical
  have h : ∀ t : Finset κ, ∏ i ∈ t, (if p i then (1 : ℂ) else 0) = if ∀ i ∈ t, p i then 1 else 0 := by
    intro t
    induction t using Finset.induction_on with
    | empty => rw [Finset.prod_empty, if_pos fun i hi => absurd hi (Finset.notMem_empty i)]
    | insert i u hi ih =>
        rw [Finset.prod_insert hi, ih]
        by_cases h1 : p i
        · by_cases h2 : ∀ j ∈ u, p j
          · rw [if_pos h1, if_pos h2, if_pos ((Finset.forall_mem_insert i u p).mpr ⟨h1, h2⟩)]
            complex_by_components
          · rw [if_pos h1, if_neg h2, if_neg fun h => h2 ((Finset.forall_mem_insert i u p).mp h).2]
            complex_by_components
        · rw [if_neg h1, if_neg fun h => h1 ((Finset.forall_mem_insert i u p).mp h).1]
          complex_by_components
  rw [h s]
  by_cases h1 : ∀ i ∈ s, p i
  · rw [if_pos h1, if_pos h1]
  · rw [if_neg h1, if_neg h1]

end FiniteSums

/-! ### 数ベクトル（成分ごとの計算） -/

section Vectors
variable {ι : Type*}

theorem vec_one_smul_by_components (v : ι → ℂ) : (1 : ℂ) • v = v := by
  funext i
  rw [Pi.smul_apply, smul_eq_mul]
  complex_by_components

theorem vec_zero_smul_by_components (v : ι → ℂ) : (0 : ℂ) • v = 0 := by
  funext i
  have hre : (0 : ℝ) * (v i).re - 0 * (v i).im = 0 := by ring
  have him : (0 : ℝ) * (v i).im + 0 * (v i).re = 0 := by ring
  exact Complex.ext hre him

theorem vec_smul_zero_by_components (a : ℂ) : a • (0 : ι → ℂ) = 0 := by
  funext i
  have hre : a.re * (0 : ℝ) - a.im * 0 = 0 := by ring
  have him : a.re * (0 : ℝ) + a.im * 0 = 0 := by ring
  exact Complex.ext hre him

theorem vec_smul_smul_by_components (a b : ℂ) (v : ι → ℂ) : a • (b • v) = (a * b) • v := by
  funext i
  simp only [Pi.smul_apply, smul_eq_mul]
  complex_by_components

theorem vec_smul_comm_by_components (a b : ℂ) (v : ι → ℂ) : a • (b • v) = b • (a • v) := by
  rw [vec_smul_smul_by_components, vec_smul_smul_by_components,
    show a * b = b * a by complex_by_components]

theorem vec_add_smul_by_components (a b : ℂ) (v : ι → ℂ) : (a + b) • v = a • v + b • v := by
  funext i
  change (a + b) * v i = a * v i + b * v i
  complex_by_components

theorem vec_smul_add_by_components (a : ℂ) (v w : ι → ℂ) : a • (v + w) = a • v + a • w := by
  funext i
  change a * (v i + w i) = a * v i + a * w i
  complex_by_components

theorem vec_neg_one_smul_by_components (v : ι → ℂ) : (-1 : ℂ) • v = -v := by
  funext i
  have hre : (-1 : ℝ) * (v i).re - (-0) * (v i).im = -(v i).re := by ring
  have him : (-1 : ℝ) * (v i).im + (-0) * (v i).re = -(v i).im := by ring
  exact Complex.ext hre him

theorem vec_sub_smul_by_components (a b : ℂ) (v : ι → ℂ) : (a - b) • v = a • v - b • v := by
  funext i
  have hre : (a.re - b.re) * (v i).re - (a.im - b.im) * (v i).im
      = (a.re * (v i).re - a.im * (v i).im) - (b.re * (v i).re - b.im * (v i).im) := by ring
  have him : (a.re - b.re) * (v i).im + (a.im - b.im) * (v i).re
      = (a.re * (v i).im + a.im * (v i).re) - (b.re * (v i).im + b.im * (v i).re) := by ring
  exact Complex.ext hre him

theorem vec_two_smul_by_components (v : ι → ℂ) : (2 : ℂ) • v = v + v := by
  funext i
  exact complex_two_mul_by_components (v i)

theorem vec_sub_zero_by_components (v : ι → ℂ) : v - 0 = v := by
  funext i
  change v i - 0 = v i
  complex_by_components

theorem vec_add_zero_by_components (v : ι → ℂ) : v + 0 = v := by
  funext i
  change v i + 0 = v i
  complex_by_components

theorem vec_smul_ne_zero_by_components (a : ℂ) (v : ι → ℂ) (ha : a ≠ 0) (hv : v ≠ 0) : a • v ≠ 0 := by
  intro h
  apply hv
  funext i
  exact (complex_eq_zero_or_eq_zero_of_mul_eq_zero a (v i) (congrFun h i)).resolve_left ha

end Vectors

/-! ### 行列（成分ごとの計算） -/

section Matrices
variable {α β : Type*}

theorem matrix_two_smul_by_components (A : Matrix α β ℂ) : (2 : ℂ) • A = A + A := by
  ext i j
  exact complex_two_mul_by_components (A i j)

theorem matrix_smul_comm_by_components (a b : ℂ) (A : Matrix α β ℂ) : a • (b • A) = b • (a • A) := by
  ext i j
  exact congrFun (vec_smul_comm_by_components a b (A i)) j

theorem matrix_add_smul_by_components (a b : ℂ) (A : Matrix α β ℂ) : (a + b) • A = a • A + b • A := by
  ext i j
  change (a + b) * A i j = a * A i j + b * A i j
  complex_by_components

theorem matrix_neg_zero_by_components : -(0 : Matrix α β ℂ) = 0 := by
  ext i j
  exact complex_neg_zero_by_components

theorem matrix_sub_add_sub_cancel_by_components (A B C : Matrix α β ℂ) : (A - B) + (B - C) = A - C := by
  ext i j
  have hre : ((A i j).re - (B i j).re) + ((B i j).re - (C i j).re) = (A i j).re - (C i j).re := by ring
  have him : ((A i j).im - (B i j).im) + ((B i j).im - (C i j).im) = (A i j).im - (C i j).im := by ring
  exact Complex.ext hre him

end Matrices

end Ising2D
