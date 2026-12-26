/-
# 008 章の議論が `(-)` セクター専用である理由（**具体版**）

対応する人手の主張は、本文から参照用ノート `structured-latex/notes/integer_momentum_route_not_adopted.ts` へ
退避した次のものである（整数運動量の経路を本文から外したため）。本ファイルはその形式化の記録として残す。

* もと `evensector_001_claim_why_minus_only`（ラベル `why_008_applies_only_to_minus_sector`）

**必要十分版**は既存の `Ising2D/NecSuf/CommutatorClifford.lean`
（`Ising2D.NecSuf.CliffordTriple.lie_sum_zy_z` / `lie_sum_zy_z'`）。
2 本の交換子の差は、必要十分版では**スカラー関数 `Dz` と `Dz'` の差**として現れる:

  `Dz (μ,ν)  = 2M δ^M_{μ+ν,0}`（`hat(Z)^{(±)}` どうし）
  `Dz'(μ,ν)  = 2M δ^M_{μ+ν,0} - 4 e^{-i2π(μ+ν)/M}`（`hat(Z)^{(±)}` と `hat(Z)^{(∓)}`）

余分な項 `-4 e^{…}` がそのまま `4 e^{-iθ_μ} Y_1` になる。
すなわち**「`(+)` セクターで壊れる」の中身は、`Dz ≠ Dz'` のただ 1 点**である。
（013 章の `check(Z)` を `NecSuf.CliffordTriple` に入れると、族が 1 つなので `Dz = Dz'` になる。`lean/docs/ch013-formalization.md` の「必要十分版で判明した本質」参照。）

## 原文の主張（`μ ∈ ℳ`）

  `[H_2, hat(Z)_μ^{(-)}] = -2 hat(Y)_μ`
  `[H_2, hat(Z)_μ^{(+)}] = -2 hat(Y)_μ + 4 e^{-i2πμ/M} Y_1`

とくに `Y_1 ≠ 0` なので `[H_2, hat(Z)_μ^{(+)}] ≠ -2 hat(Y)_μ`。

## 形式化の状況

本文の章 `eigenvalue_problem_minus_sector_diagonalization` は `hat(Z)^{(-)}`（`integerHatZ`）だけを定義し、
`H_2` との交換関係をサイトごとの交換関係 `commutator_H2_integer_Z_site`
（`EigenvalueProblem/MinusSectorDiagonalization/ClaimCommutatorOfHMinusAndHatZY.lean`）から出す。
本ファイルは、`hat(Z)^{(±)}` の符号つきの定義（`DefinitionHatZHatY.lean`。`(+)` の側は本文に無い）について、
同じサイトごとの交換関係から 2 つの等式を出し、「2 つは一致しない」という不等式を足す。

`lie_H2_hatZPlus_eq` の右辺（`+4 e^{-iθ_μ} Y_1`）は、008 章の原文 (5) の**訂正版**である
（原文 (5) は符号と係数を誤っていた）。013 章の本文はこの訂正後の値を採用しており、Lean と一致する。
-/
import Ising2D.RoutesNotAdopted.IntegerMomentum.DefinitionHatZHatY
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimCommutatorOfHMinusAndHatZY

namespace Ising2D

variable {M : ℕ}

/-- `Y_m ≠ 0`（`Y_m Y_m = I` より）。 -/
private theorem Y_ne_zero_inWhyMinusOnly (m : Fin M) : Y m ≠ (0 : TensorPow M) := by
  intro h
  have h1 : Y m * Y m = 1 := Y_mul_self_from_anticomm m
  rw [h, zero_mul] at h1
  exact zero_ne_one h1

/-- **原文第 1 式**: `[H_2, hat(Z)_μ^{(-)}] = -2 hat(Y)_μ`。サイトごとの `[H_2, Z_j] = -2 Y_j` を和へ代入する。 -/
theorem lie_H2_hatZMinus_eq (hM : M ≠ 0) (μ : ℤ) :
    ⁅H2 M, hatZMinus M μ⁆ = (-2 : ℂ) • hatY M μ := by
  haveI : Nonempty (Fin M) := ⟨firstSite M hM⟩
  calc
    ⁅H2 M, hatZMinus M μ⁆
        = ⁅H2 M, ∑ j : Fin M, expPhase M (((j : ℕ) + 1 : ℤ) * μ) • Z j⁆ := by
          rw [hatZMinus_eq]
    _ = ∑ j : Fin M, expPhase M (((j : ℕ) + 1 : ℤ) * μ) • ⁅H2 M, Z j⁆ :=
          lie_sum_smul_right' _ _ _
    _ = ∑ j : Fin M, expPhase M (((j : ℕ) + 1 : ℤ) * μ) • ((-2 : ℂ) • Y j) := by
          simp only [commutator_H2_integer_Z_site]
    _ = (-2 : ℂ) • ∑ j : Fin M, expPhase M (((j : ℕ) + 1 : ℤ) * μ) • Y j := by
          rw [Finset.smul_sum]
          exact Finset.sum_congr rfl fun j _ => smul_comm _ _ _
    _ = (-2 : ℂ) • hatY M μ := rfl

/-- **原文第 2 式**: `[H_2, hat(Z)_μ^{(+)}] = -2 hat(Y)_μ + 4 e^{-i2πμ/M} Y_1`。
`hat(Z)^{(+)} = hat(Z)^{(-)} - 2 e^{-i2πμ/M} Z_1`（`hatZPlus_eq_hatZMinus_sub`）に第 1 式と `[H_2, Z_1] = -2 Y_1` を当てる。 -/
theorem lie_H2_hatZPlus_eq (hM : M ≠ 0) (μ : ℤ) :
    ⁅H2 M, hatZPlus M μ⁆
      = (-2 : ℂ) • hatY M μ + (4 * expPhase M μ) • Y (firstSite M hM) := by
  calc
    ⁅H2 M, hatZPlus M μ⁆
        = ⁅H2 M, hatZMinus M μ - (2 * expPhase M μ) • Z (firstSite M hM)⁆ := by
          rw [hatZPlus_eq_hatZMinus_sub hM]
          rfl
    _ = ⁅H2 M, hatZMinus M μ⁆ - (2 * expPhase M μ) • ⁅H2 M, Z (firstSite M hM)⁆ := by
          simp only [Ring.lie_def, mul_sub, sub_mul, Algebra.mul_smul_comm,
            Algebra.smul_mul_assoc, smul_sub]
          abel
    _ = (-2 : ℂ) • hatY M μ - (2 * expPhase M μ) • ((-2 : ℂ) • Y (firstSite M hM)) := by
          rw [lie_H2_hatZMinus_eq hM, commutator_H2_integer_Z_site]
    _ = (-2 : ℂ) • hatY M μ + (4 * expPhase M μ) • Y (firstSite M hM) := by
          rw [smul_smul, sub_eq_add_neg, ← neg_smul]
          congr 2
          ring

/-- **原文の結論**: `[H_2, hat(Z)_μ^{(+)}] ≠ -2 hat(Y)_μ`。

差は `4 e^{-iθ_μ} Y_1` で、`Y_1` は `Y_1^2 = I` より `0` でなく、
位相因子 `e^{-iθ_μ}` も `0` でないので消えない。
したがって `(-)` の Fourier 和の交換関係を土台にする整数運動量の議論は
`(-)` セクター専用であり、`V^{(+)}` にはそのまま適用できない。 -/
theorem lie_H2_hatZPlus_ne_lie_H2_hatZMinus (hM : M ≠ 0) (μ : ℤ) :
    ⁅H2 M, hatZPlus M μ⁆ ≠ (-2 : ℂ) • hatY M μ := by
  rw [lie_H2_hatZPlus_eq hM μ]
  intro h
  have hz : (4 * expPhase M μ) • Y (firstSite M hM) = 0 := by
    refine add_left_cancel (a := (-2 : ℂ) • hatY M μ) ?_
    rw [add_zero]
    exact h
  rcases smul_eq_zero.1 hz with hc | hy
  · exact (mul_ne_zero (by norm_num) (Complex.exp_ne_zero _)) hc
  · exact Y_ne_zero_inWhyMinusOnly _ hy

/-- 同じことを「2 つの交換子が一致しない」形で述べたもの。 -/
theorem lie_H2_hatZPlus_ne_hatZMinus (hM : M ≠ 0) (μ : ℤ) :
    ⁅H2 M, hatZPlus M μ⁆ ≠ ⁅H2 M, hatZMinus M μ⁆ := by
  rw [lie_H2_hatZMinus_eq hM]
  exact lie_H2_hatZPlus_ne_lie_H2_hatZMinus hM μ

end Ising2D
