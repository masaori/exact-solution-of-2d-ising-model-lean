/-
# 複素数の四則の等式を、実部と虚部の実数の等式に戻して示す戦術

数学の宣言を持たない（証明の書き方をまとめたもの）。展開した証明の項は、使った側の宣言の検査が見る。
-/
import Mathlib.Analysis.Complex.Trigonometric
import Mathlib.Analysis.RCLike.Basic
import Mathlib.Tactic.Ring

/-- ℂ の四則（和・差・積・符号）だけの等式を、和と積の定義（`definition_of_cc` の対の成分の式）で実部と虚部の
実数の等式に戻し、実数の公理（`ring`）で示す。ℂ の値の関数や有限和は、その値を一つの複素数として扱う。 -/
macro "complex_by_components" : tactic => `(tactic|
  (refine Complex.ext ?_ ?_ <;>
    simp only [Complex.add_re, Complex.add_im, Complex.sub_re, Complex.sub_im, Complex.neg_re, Complex.neg_im,
      Complex.mul_re, Complex.mul_im, Complex.one_re, Complex.one_im, Complex.zero_re, Complex.zero_im,
      Complex.I_re, Complex.I_im, Complex.ofReal_re, Complex.ofReal_im, Complex.natCast_re, Complex.natCast_im,
      Complex.intCast_re, Complex.intCast_im, Complex.re_ofNat, Complex.im_ofNat, pow_two, pow_succ, pow_zero] <;>
    ring))

/-- `K`（`ℝ` または `ℂ`）の四則（和・差・積・符号）だけの等式を、実部と虚部の実数の等式に戻し、実数の公理（`ring`）で示す。 -/
macro "real_or_complex_by_components" : tactic => `(tactic|
  (refine RCLike.ext ?_ ?_ <;>
    simp only [map_add, map_sub, map_neg, map_zero, RCLike.mul_re, RCLike.mul_im, RCLike.one_re, RCLike.one_im] <;>
    ring))
