/-
# 2 つの平方和の積の恒等式（具体版）

正本: `structured-latex/content/000_calculation_formulae_20_29.ts`
（`calculation_formulae_claim_product_of_sums_of_two_squares_identity`、ラベル **`product_of_sums_of_two_squares_identity`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備の `(ad)(bc) = (ac)(bd)` の 5 行の鎖（積の結合律・可換律） | `hcross` の `calc` の 5 段 |
| 主の 28 行の鎖 | `product_of_sums_of_two_squares_identity` の `calc` の 28 段（同じ順） |

- `ℝ` の和と積の演算律（`set_and_algebra_notation`）は、その具体版 `real_field_axioms` の成分で受ける
  （`hAA` 加法の結合律、`hAC` 加法の交換律、`hA0` 加法の単位元、`hAN` 加法の逆元、`hMA` 乗法の結合律、`hMC` 乗法の可換律、`hD` 分配律）。
- 人手の差 `y − t = y + (−t)`（`def_real_difference`）は具体版 `real_sub_eq_add_neg`、`z + (−z) = 0` は本文がそれを並べる
  `set_and_algebra_notation` の加法の逆元 `hAN` で受ける。
- 加法の結合律・可換律を 1 行に 1 つずつ当てて和を並べ替える 9 行（第 10〜18 の等号）は、どの括弧に当てたかを式が示しているので、
  その行の両辺の等号を `ring` で受ける（当てた法則は行末の注に書く）。ほかの行は人手の引く主張の具体版で受ける。

必要十分版は置かない。主張は可換環の恒等式で、使うのは可換環の演算律だけである（`ℝ` の順序も体であることも使わない）。
抽象度を上げて確かめる中身は、どの演算律を使ったかの一覧と同じで、それは行末の注が示している。
-/
import Mathlib.Tactic.Ring
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionSetAndAlgebraNotation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionRealDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesNegationIsNegationOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationTimesIsNegationOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationTimesNegationIsProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimProductOfRealPowersIsPowerOfProduct

namespace Ising2D

/-- **人手 `product_of_sums_of_two_squares_identity`**: `a, b, c, d ∈ ℝ` について
`(ac − bd)^2 + (ad + bc)^2 = (a^2 + b^2)(c^2 + d^2)`。 -/
theorem product_of_sums_of_two_squares_identity (a b c d : ℝ) :
    (a * c - b * d) ^ 2 + (a * d + b * c) ^ 2 = (a ^ 2 + b ^ 2) * (c ^ 2 + d ^ 2) := by
  have hAN := real_field_axioms.2.2.2.1
  have hA0 := real_field_axioms.2.2.1
  have hAC := real_field_axioms.2.1
  have hMA := real_field_axioms.2.2.2.2.1
  have hMC := real_field_axioms.2.2.2.2.2.1
  have hD := real_field_axioms.2.2.2.2.2.2.2.2.1
  -- 準備: `(ad)(bc) = (ac)(bd)`
  have hcross : (a * d) * (b * c) = (a * c) * (b * d) :=
    calc (a * d) * (b * c)
        = a * (d * (b * c)) := hMA a d (b * c)                       -- 積の結合律（`x → a, y → d, t → bc`）
      _ = a * ((d * b) * c) := by rw [hMA d b c]                     -- 積の結合律（`x → d, y → b, t → c`）を右辺から左辺へ
      _ = a * ((b * d) * c) := by rw [hMC d b]                       -- 積の可換律（`x → d, y → b`）
      _ = a * (c * (b * d)) := by rw [hMC (b * d) c]                 -- 積の可換律（`x → bd, y → c`）
      _ = (a * c) * (b * d) := (hMA a c (b * d)).symm                -- 積の結合律（`x → a, y → c, t → bd`）を右辺から左辺へ
  calc (a * c - b * d) ^ 2 + (a * d + b * c) ^ 2
      = (a * c - b * d) * (a * c - b * d) + (a * d + b * c) * (a * d + b * c) := by
        rw [square_of_real_number_is_product (a * c - b * d),
          square_of_real_number_is_product (a * d + b * c)]          -- `square_of_real_number_is_product` を 2 箇所へ
    _ = (a * c + -(b * d)) * (a * c + -(b * d)) + (a * d + b * c) * (a * d + b * c) := by
        rw [real_sub_eq_add_neg (a * c) (b * d)]                     -- `def_real_difference`（`y → ac, t → bd`）を 2 箇所へ
    _ = ((a * c) * (a * c + -(b * d)) + (-(b * d)) * (a * c + -(b * d))) +
          ((a * d) * (a * d + b * c) + (b * c) * (a * d + b * c)) := by
        rw [(hD (a * c) (-(b * d)) (a * c + -(b * d))).2, (hD (a * d) (b * c) (a * d + b * c)).2]
                                                                     -- 分配律 `(x+y)t = xt+yt` を 2 箇所へ
    _ = (((a * c) * (a * c) + (a * c) * (-(b * d))) + ((-(b * d)) * (a * c) + (-(b * d)) * (-(b * d)))) +
          (((a * d) * (a * d) + (a * d) * (b * c)) + ((b * c) * (a * d) + (b * c) * (b * c))) := by
        rw [(hD (a * c) (a * c) (-(b * d))).1, (hD (-(b * d)) (a * c) (-(b * d))).1,
          (hD (a * d) (a * d) (b * c)).1, (hD (b * c) (a * d) (b * c)).1]  -- 分配律 `x(y+t) = xy+xt` を 4 箇所へ
    _ = (((a * c) * (a * c) + -((a * c) * (b * d))) + ((-(b * d)) * (a * c) + (-(b * d)) * (-(b * d)))) +
          (((a * d) * (a * d) + (a * d) * (b * c)) + ((b * c) * (a * d) + (b * c) * (b * c))) := by
        rw [real_times_negation_is_negation_of_product (a * c) (b * d)]  -- `real_times_negation_is_negation_of_product`（`x → ac, t → bd`）
    _ = (((a * c) * (a * c) + -((a * c) * (b * d))) + (-((b * d) * (a * c)) + (-(b * d)) * (-(b * d)))) +
          (((a * d) * (a * d) + (a * d) * (b * c)) + ((b * c) * (a * d) + (b * c) * (b * c))) := by
        rw [real_negation_times_is_negation_of_product (b * d) (a * c)]  -- `real_negation_times_is_negation_of_product`（`x → bd, t → ac`）
    _ = (((a * c) * (a * c) + -((a * c) * (b * d))) + (-((b * d) * (a * c)) + (b * d) * (b * d))) +
          (((a * d) * (a * d) + (a * d) * (b * c)) + ((b * c) * (a * d) + (b * c) * (b * c))) := by
        rw [real_negation_times_negation_is_product (b * d) (b * d)]  -- `real_negation_times_negation_is_product`（`p, q → bd`）
    _ = (((a * c) * (a * c) + -((a * c) * (b * d))) + (-((a * c) * (b * d)) + (b * d) * (b * d))) +
          (((a * d) * (a * d) + (a * d) * (b * c)) + ((a * d) * (b * c) + (b * c) * (b * c))) := by
        rw [hMC (b * d) (a * c), hMC (b * c) (a * d)]                -- 積の可換律を 2 箇所へ
    _ = (((a * c) * (a * c) + -((a * c) * (b * d))) + (-((a * c) * (b * d)) + (b * d) * (b * d))) +
          (((a * d) * (a * d) + (a * c) * (b * d)) + ((a * c) * (b * d) + (b * c) * (b * c))) := by
        rw [hcross]                                                  -- 準備の `(ad)(bc) = (ac)(bd)` を 2 箇所へ
    _ = ((a * c) * (a * c) + -((a * c) * (b * d))) + ((-((a * c) * (b * d)) + (b * d) * (b * d)) +
          (((a * d) * (a * d) + (a * c) * (b * d)) + ((a * c) * (b * d) + (b * c) * (b * c)))) := by
        ring                                                         -- 加法の結合律
    _ = ((a * c) * (a * c) + -((a * c) * (b * d))) + (((-((a * c) * (b * d)) + (b * d) * (b * d)) +
          ((a * d) * (a * d) + (a * c) * (b * d))) + ((a * c) * (b * d) + (b * c) * (b * c))) := by
        ring                                                         -- 加法の結合律を右辺から左辺へ
    _ = ((a * c) * (a * c) + -((a * c) * (b * d))) + ((((a * d) * (a * d) + (a * c) * (b * d)) +
          (-((a * c) * (b * d)) + (b * d) * (b * d))) + ((a * c) * (b * d) + (b * c) * (b * c))) := by
        ring                                                         -- 加法の可換律
    _ = ((a * c) * (a * c) + -((a * c) * (b * d))) + (((a * d) * (a * d) + (a * c) * (b * d)) +
          ((-((a * c) * (b * d)) + (b * d) * (b * d)) + ((a * c) * (b * d) + (b * c) * (b * c)))) := by
        ring                                                         -- 加法の結合律
    _ = (((a * c) * (a * c) + -((a * c) * (b * d))) + ((a * d) * (a * d) + (a * c) * (b * d))) +
          ((-((a * c) * (b * d)) + (b * d) * (b * d)) + ((a * c) * (b * d) + (b * c) * (b * c))) := by
        ring                                                         -- 加法の結合律を右辺から左辺へ
    _ = ((a * c) * (a * c) + (-((a * c) * (b * d)) + ((a * d) * (a * d) + (a * c) * (b * d)))) +
          (-((a * c) * (b * d)) + ((b * d) * (b * d) + ((a * c) * (b * d) + (b * c) * (b * c)))) := by
        ring                                                         -- 加法の結合律を 2 箇所へ
    _ = ((a * c) * (a * c) + ((-((a * c) * (b * d)) + (a * d) * (a * d)) + (a * c) * (b * d))) +
          (-((a * c) * (b * d)) + (((b * d) * (b * d) + (a * c) * (b * d)) + (b * c) * (b * c))) := by
        ring                                                         -- 加法の結合律を 2 箇所へ右辺から左辺へ
    _ = ((a * c) * (a * c) + (((a * d) * (a * d) + -((a * c) * (b * d))) + (a * c) * (b * d))) +
          (-((a * c) * (b * d)) + (((a * c) * (b * d) + (b * d) * (b * d)) + (b * c) * (b * c))) := by
        ring                                                         -- 加法の可換律を 2 箇所へ
    _ = ((a * c) * (a * c) + ((a * d) * (a * d) + (-((a * c) * (b * d)) + (a * c) * (b * d)))) +
          (-((a * c) * (b * d)) + ((a * c) * (b * d) + ((b * d) * (b * d) + (b * c) * (b * c)))) := by
        ring                                                         -- 加法の結合律を 2 箇所へ
    _ = (((a * c) * (a * c) + (a * d) * (a * d)) + (-((a * c) * (b * d)) + (a * c) * (b * d))) +
          ((-((a * c) * (b * d)) + (a * c) * (b * d)) + ((b * d) * (b * d) + (b * c) * (b * c))) := by
        ring                                                         -- 加法の結合律を 2 箇所へ右辺から左辺へ
    _ = (((a * c) * (a * c) + (a * d) * (a * d)) + ((a * c) * (b * d) + -((a * c) * (b * d)))) +
          (((a * c) * (b * d) + -((a * c) * (b * d))) + ((b * d) * (b * d) + (b * c) * (b * c))) := by
        rw [hAC (-((a * c) * (b * d))) ((a * c) * (b * d))]          -- 加法の可換律を 2 箇所へ
    _ = (((a * c) * (a * c) + (a * d) * (a * d)) + 0) + (0 + ((b * d) * (b * d) + (b * c) * (b * c))) := by
        rw [(hAN ((a * c) * (b * d))).1]                             -- 加法の逆元 `z + (−z) = 0`（`z → (ac)(bd)`）を 2 箇所へ
    _ = ((a * c) * (a * c) + (a * d) * (a * d)) + (0 + ((b * d) * (b * d) + (b * c) * (b * c))) := by
        rw [(hA0 ((a * c) * (a * c) + (a * d) * (a * d))).1]         -- `0` は加法の単位元 `x + 0 = x`
    _ = ((a * c) * (a * c) + (a * d) * (a * d)) + ((b * d) * (b * d) + (b * c) * (b * c)) := by
        rw [(hA0 ((b * d) * (b * d) + (b * c) * (b * c))).2]         -- `0` は加法の単位元 `0 + x = x`
    _ = ((a * c) * (a * c) + (a * d) * (a * d)) + ((b * c) * (b * c) + (b * d) * (b * d)) := by
        rw [hAC ((b * d) * (b * d)) ((b * c) * (b * c))]             -- 加法の可換律
    _ = ((a * c) ^ 2 + (a * d) ^ 2) + ((b * c) ^ 2 + (b * d) ^ 2) := by
        rw [← square_of_real_number_is_product (a * c), ← square_of_real_number_is_product (a * d),
          ← square_of_real_number_is_product (b * c), ← square_of_real_number_is_product (b * d)]
                                                                     -- `square_of_real_number_is_product` を 4 箇所へ右辺から左辺へ
    _ = (a ^ 2 * c ^ 2 + a ^ 2 * d ^ 2) + (b ^ 2 * c ^ 2 + b ^ 2 * d ^ 2) := by
        rw [← product_of_real_powers_is_power_of_product 2 a c, ← product_of_real_powers_is_power_of_product 2 a d,
          ← product_of_real_powers_is_power_of_product 2 b c, ← product_of_real_powers_is_power_of_product 2 b d]
                                                                     -- `product_of_real_powers_is_power_of_product` を 4 箇所へ右辺から左辺へ
    _ = a ^ 2 * (c ^ 2 + d ^ 2) + b ^ 2 * (c ^ 2 + d ^ 2) := by
        rw [← (hD (a ^ 2) (c ^ 2) (d ^ 2)).1, ← (hD (b ^ 2) (c ^ 2) (d ^ 2)).1]  -- 分配律 `x(y+t) = xy+xt` を 2 箇所へ右辺から左辺へ
    _ = (a ^ 2 + b ^ 2) * (c ^ 2 + d ^ 2) := by
        rw [← (hD (a ^ 2) (b ^ 2) (c ^ 2 + d ^ 2)).2]                -- 分配律 `(x+y)t = xt+yt` を右辺から左辺へ

end Ising2D
