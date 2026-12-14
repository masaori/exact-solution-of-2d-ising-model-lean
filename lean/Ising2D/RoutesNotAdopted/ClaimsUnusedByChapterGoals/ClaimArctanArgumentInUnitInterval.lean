/-
# arctan の引数は arcsin の定義域に入る（**具体版**）

参照用ノート: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`
（`calc_formulae_014c_claim_arctan_argument_in_unit_interval`、ラベル **`arctan_argument_in_unit_interval`**）

- 人手の `√·`（`definition_of_sqrt_r_positive`）は Lean の `Real.sqrt` で読み、人手が非負平方根の定義の `s ≥ 0`・`s^2 = 1+x^2` を
  引く行は、具体版の `real_sqrt_nonneg_and_sq` の一つ目・二つ目の成分を引く。
- 人手の段落と鎖（`1+x^2 ≥ 1 > 0`、`s > 0`、`|x|^2 ≤ s^2`、背理法による `|x| ≤ s`、`|x/s| ≤ 1`、二つの不等式、`-1 ≤ x/s`）を
  順に `calc` で写す。実数の絶対値の性質（`|x|^2 = x^2`、`|q| = max(q,-q)` から `q ≤ |q|`・`-q ≤ |q|`、商の絶対値）は
  mathlib の同じ内容の補題で受ける。
- 主の宣言は人手の主張の二点（平方根の中身が `ℝ_{≥0}` に入ること、`-1 ≤ x/√(1+x^2) ≤ 1`）を束ねる。

必要十分版は置かない。主張は特定の式 `x/√(1+x^2)` の範囲であり、証明は順序体の推論と平方根の定義だけである。
-/
import Mathlib.Analysis.SpecialFunctions.Sqrt
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal

namespace Ising2D

/-- **`arctan_argument_in_unit_interval`**: 任意の `x ∈ ℝ` について `1+x^2 ∈ ℝ_{≥0}` で、
`-1 ≤ x/√(1+x^2) ≤ 1`。 -/
theorem arctan_argument_in_unit_interval (x : ℝ) :
    1 + x ^ 2 ≥ 0 ∧ -1 ≤ x / Real.sqrt (1 + x ^ 2) ∧ x / Real.sqrt (1 + x ^ 2) ≤ 1 := by
  -- まず平方根の中身が平方根の定義域に入ることを示す
  have h1 : 1 + x ^ 2 > 0 :=
    calc 1 + x ^ 2
        ≥ 1 := le_add_of_nonneg_right (sq_nonneg x)                -- `x^2 ≥ 0` と両辺への `1` の加法
      _ > 0 := one_pos                                              -- `0 < 1`
  -- `s := √(1+x^2)` は `s ≥ 0` かつ `s^2 = 1+x^2`（`definition_of_sqrt_r_positive`）
  obtain ⟨hs0, hs2⟩ := real_sqrt_nonneg_and_sq (1 + x ^ 2) h1.le
  set s := Real.sqrt (1 + x ^ 2) with hs
  -- 次に `s > 0` を示す
  have hsq : s ^ 2 > 0 ^ 2 :=
    calc s ^ 2
        = 1 + x ^ 2 := hs2                                          -- 非負平方根の定義
      _ > 0 := h1                                                   -- 上の鎖
      _ = 0 ^ 2 := by norm_num
  have hsne : s ≠ 0 := fun h => by                                  -- `s = 0` なら `s^2 = 0^2` となる
    rw [h] at hsq; exact lt_irrefl _ hsq
  have hspos : s > 0 := lt_of_le_of_ne hs0 (Ne.symm hsne)           -- `s ≥ 0` と合わせて
  -- 次に `|x|^2 ≤ s^2` を示す
  have habs2 : |x| ^ 2 ≤ s ^ 2 :=
    calc |x| ^ 2
        = x ^ 2 := sq_abs x                                         -- 実数の絶対値の二乗
      _ ≤ 1 + x ^ 2 := le_add_of_nonneg_left zero_le_one            -- `0 ≤ 1` と両辺への `x^2` の加法
      _ = s ^ 2 := hs2.symm                                         -- 非負平方根の定義
  -- これから `|x| ≤ s` が従う（背理法）
  have habs : |x| ≤ s := by
    by_contra hcon
    have hlt : s < |x| := lt_of_not_ge hcon
    have hxpos : |x| > 0 := lt_of_le_of_lt hs0 hlt                  -- `|x| > s ≥ 0`
    have hbad : s ^ 2 < |x| ^ 2 :=
      calc s ^ 2
          = s * s := sq s
        _ ≤ s * |x| := mul_le_mul_of_nonneg_left hlt.le hs0          -- `s ≥ 0` と `s < |x|` の両辺に `s` を掛ける
        _ < |x| * |x| := mul_lt_mul_of_pos_right hlt hxpos           -- `|x| > 0` と `s < |x|` の両辺に `|x|` を掛ける
        _ = |x| ^ 2 := (sq |x|).symm
    exact absurd habs2 (not_le.mpr hbad)                             -- `|x|^2 ≤ s^2` に反する
  -- 以上を使って `|x/s| ≤ 1`
  have hq : |x / s| ≤ 1 :=
    calc |x / s|
        = |x| / |s| := abs_div x s                                  -- `s ≠ 0` と実数の絶対値の商
      _ = |x| / s := by rw [abs_of_pos hspos]                       -- `s > 0` なので `|s| = s`
      _ ≤ s / s := div_le_div_of_nonneg_right habs hspos.le         -- `|x| ≤ s` の両辺を正の数 `s` で割る
      _ = 1 := div_self hsne                                        -- `s ≠ 0` による約分
  -- 主張の二つの不等式
  have hup : x / s ≤ 1 :=
    calc x / s
        ≤ |x / s| := le_abs_self _                                  -- 実数の絶対値の定義 `|q| = max(q,-q)`
      _ ≤ 1 := hq                                                   -- 上の鎖
  have hneg : -(x / s) ≤ 1 :=
    calc -(x / s)
        ≤ |x / s| := neg_le_abs _                                   -- 実数の絶対値の定義 `|q| = max(q,-q)`
      _ ≤ 1 := hq                                                   -- 上の鎖
  -- 二つ目の不等式から `-1 ≤ x/s`
  have hlow : -1 ≤ x / s :=
    calc -1
        ≤ -(-(x / s)) := neg_le_neg hneg                            -- 両辺に `-1` を掛けると向きが反転する
      _ = x / s := neg_neg _                                        -- 加法の逆元の逆元はもとの元
  exact ⟨h1.le, hlow, hup⟩

end Ising2D
