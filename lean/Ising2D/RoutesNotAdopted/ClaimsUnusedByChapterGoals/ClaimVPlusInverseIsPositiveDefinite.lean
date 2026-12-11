/-
# `(V^{(+)})^{-1}` は正定値で、`tr((V^{(+)})^{-1}) > 0`（**具体版**。どの章のゴールの主張からも使われない主張の形式化の記録）

対応する人手証明のラベル: `V_plus_inverse_is_positive_definite`、`V_plus_inverse_positive_and_trace_positivity`
（`structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` の
`note_evenEigen_claim_V_plus_inverse_is_positive_definite_unused_by_chapter_goals`・
`note_evenEigen_claim_V_plus_inverse_positive_and_traces_unused_by_chapter_goals`。
本文から参照用ノートへ退避した主張で、この Lean は形式化の記録として残す）。

`(V^{(+)})^{-1}` の明示形 `VPlusInv` と、それが `V^{(+)}` の逆であること（本文 `V_plus_is_invertible`）は
`EigenvalueProblem/EigenvaluesOfVPlus/ClaimVPlusPositiveDefinite.lean` にある。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimVPlusPositiveDefinite

namespace Ising2D

open Matrix
open scoped ComplexOrder

section VPlusInverse

variable {M : ℕ}

/-- ノートの証明だけが使う補助: `star K_1 = K_1` を満たす係数の `S_1^{(+)} = iK_1H_1^{(+)}` はエルミート。
本文 `iH_is_real_symmetric` の実対称性 `S1plus_isRealSymmetric`（係数 `(K_1).re`）に `real_symmetric_isHermitian_tensorPow` を当てる。 -/
theorem S1plus_isHermitian {K1 : ℂ} (hK1 : star K1 = K1) :
    ((Complex.I * K1) • H1plus M).IsHermitian := by
  rw [← real_coefficient_of_star_eq hK1]
  exact real_symmetric_isHermitian_tensorPow _ (S1plus_isRealSymmetric K1.re)

/-- ノートの証明だけが使う補助: `star K_2^* = K_2^*` を満たす係数の `S_2 = iK_2^*H_2` はエルミート。
本文 `iH_is_real_symmetric` の実対称性 `S2_isRealSymmetric`（係数 `(K_2^*).re`）に `real_symmetric_isHermitian_tensorPow` を当てる。 -/
theorem S2_isHermitian {K2star : ℂ} (hK2 : star K2star = K2star) :
    ((Complex.I * K2star) • H2 M).IsHermitian := by
  rw [← real_coefficient_of_star_eq hK2]
  exact real_symmetric_isHermitian_tensorPow _ (S2_isRealSymmetric K2star.re)

/-- **原文 `V_plus_inverse_is_positive_definite`**:
`(V^{(+)})^{-1}` も正定値（本文の定義の正定値 `IsPositiveDefiniteTensorPow`）。

手順は `V_plus_is_positive_definite` の Step 2〜3（具体版 `VPlus_posDef`）を `-\tfrac12 S_1^{(+)}`, `-S_2` に当てはめたものである。
ノートの証明は `C_- := exp(½S_1^{(+)})` との左右逆を `theorem_exp_product`・`theorem_exp_zero` で示すが、
Lean の `hEinv` は `V_plus_is_invertible` の Step 1 の `E_+E_- = I`（`expHalfS1plus_mul_expNegHalfS1plus`）を引く。この 1 点はノートと一対一でない。 -/
theorem VPlusInv_posDef {K1 K2star : ℂ} {s2 : ℝ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2) :
    IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (VPlusInv M K1 s2 K2star) := by
  set E := matExp (-((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M))) with hE
  set B := matExp (-((Complex.I * K2star) • H2 M)) with hB
  -- Step 2: `-\tfrac12 S_1^{(+)}` はエルミート
  have hS1 : (-(((1 / 2 : ℂ)) • ((Complex.I * K1) • H1plus M))).IsHermitian := by
    have h : (-(((1 / 2 : ℂ)) • ((Complex.I * K1) • H1plus M)))ᴴ
        = -(((1 / 2 : ℂ)) • ((Complex.I * K1) • H1plus M)) := by
      rw [Matrix.conjTranspose_neg, Matrix.conjTranspose_smul,
        (matrix_conf_isHermitian_iff _).1 (S1plus_isHermitian hK1)]  -- `def_hermitian_positive_definite` のエルミート
      norm_num
    exact (matrix_conf_isHermitian_iff _).2 h               -- `def_hermitian_positive_definite` のエルミート
  -- Step 2: `E` はエルミート（`exp_hermitian_is_positive_definite`）
  have hEherm : E.IsHermitian := by
    rw [hE, matExp]
    -- `exp_hermitian_is_positive_definite`（`S → -½S_1^{(+)}`）で正定値、`def_hermitian_positive_definite` よりとくにエルミート
    exact (posDef_exp_of_isHermitian (card_conf_is_at_least_one M) hS1).1
  -- Step 2: `E' := exp(½S_1^{(+)})` は `E'E = I` を満たす（`V_plus_is_invertible` の Step 1 の `E_+E_- = I`）
  have hEinv : matExp ((1 / 2 : ℂ) • ((Complex.I * K1) • H1plus M)) * E = 1 := by
    rw [hE]
    exact expHalfS1plus_mul_expNegHalfS1plus K1
  -- Step 2: `-S_2` はエルミートなので `B = exp(-S_2)` は正定値（`exp_hermitian_is_positive_definite`）
  have hS2 : (-((Complex.I * K2star) • H2 M)).IsHermitian := by
    have h : (-((Complex.I * K2star) • H2 M))ᴴ = -((Complex.I * K2star) • H2 M) := by
      rw [Matrix.conjTranspose_neg, (matrix_conf_isHermitian_iff _).1 (S2_isHermitian hK2)]
    exact (matrix_conf_isHermitian_iff _).2 h
  have hBpos : IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) B := by
    rw [hB, matExp]
    exact posDef_exp_of_isHermitian (card_conf_is_at_least_one M) hS2
  -- Step 3: `E^*(BE)` は正定値（`congruence_preserves_positive_definite` の `Mat(2^M, ℂ)` の場合の具体版
  -- `congruence_preserves_positive_definite_tensorPow`、`A → B`, `B → E`, `B' → E'`）、`(E^*B)E = E^*(BE)`（`mat_mult_associative`）、
  -- `E^* = E`（`def_hermitian_positive_definite` のエルミートの定義）
  have hEBE : IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (Eᴴ * B * E) := by
    rw [Matrix.mul_assoc]                                                         -- `mat_mult_associative`
    exact congruence_preserves_positive_definite_tensorPow hBpos hEinv            -- `congruence_preserves_positive_definite`
  rw [(matrix_conf_isHermitian_iff E).1 hEherm] at hEBE
  -- Step 3: `(2s_2)^{-M/2} > 0` 倍も正定値（`positive_real_multiple_preserves_positive_definite`）
  rw [VPlusInv]
  refine positive_real_multiple_preserves_positive_definite_tensorPow hEBE ?_
  have : (0 : ℝ) < 2 * s2 := by linarith
  exact inv_pos.mpr (Real.rpow_pos_of_pos this _)

/-- **原文 `V_plus_inverse_positive_and_trace_positivity`**:
`tr((V^{(+)})^{-1}) > 0`（`trace_of_positive_definite_is_positive` の `Mat(2^M, ℂ)` の場合の具体版
`trace_of_positive_definite_is_positive_tensorPow` を `A = (V^{(+)})^{-1}` へ）。 -/
theorem trace_VPlusInv_pos {K1 K2star : ℂ} {s2 : ℝ}
    (hK1 : star K1 = K1) (hK2 : star K2star = K2star) (hs2 : 0 < s2) :
    0 < (VPlusInv M K1 s2 K2star).trace := by
  obtain ⟨r, hr, htr⟩ :=
    trace_of_positive_definite_is_positive_tensorPow _ (VPlusInv_posDef hK1 hK2 hs2)
  rw [show (VPlusInv M K1 s2 K2star).trace = (r : ℂ) from htr]
  exact_mod_cast hr

end VPlusInverse

end Ising2D
