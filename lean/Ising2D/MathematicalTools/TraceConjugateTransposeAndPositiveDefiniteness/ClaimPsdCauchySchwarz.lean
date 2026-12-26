/-
# 半正定値双線型形式の Cauchy–Schwarz の不等式（具体版）

正本: `structured-latex/content/011_max_eigenvalue.ts`
（`maxeig_005_claim_psd_cauchy_schwarz`、ラベル **`psd_cauchy_schwarz`**）

必要十分版: `Ising2D.NecSuf.psd_cauchy_schwarz`（`Ising2D/NecSuf/PsdCauchySchwarz.lean`）。
具体版がその特殊化として得られることは `psd_cauchy_schwarz_of_necSuf`（`ClaimPsdCauchySchwarzFromNecSuf.lean`）に置く。
本ファイルは必要十分版も導出も取り込まない。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `w(t)_k := y_k + t x_k`、`q(t) := w(t)^⊤Pw(t)` | `psd_cauchy_schwarz_q_expand` の左辺 |
| `q(t)` の展開の 7 行 | `psd_cauchy_schwarz_q_expand` の `calc` の 7 段 |
| `a`・`b`・`c` を置き、`0 ≤ a`、`0 ≤ c`、`a > 0` か `a = 0` | `psd_cauchy_schwarz` の準備 |
| (i) `a > 0` の 4 行と 4 行 | `psd_cauchy_schwarz` の `a > 0` の側の二つの `calc` |
| (ii) `a = 0` の 2 行、`b ≠ 0` の仮定のもとの 4 行、`b = 0` からの 4 行 | `psd_cauchy_schwarz` の `a = 0` の側 |

- 人手の `x^⊤Py`（`def_real_bilinear_value` の `Σ_kΣ_l (x_kP_kl)y_l`）は Lean の前提つきの `realBilinearValue hn x P y` で（前提 `hn` は本文の `n ∈ ℤ_{≥1}`。
  `RealMatrixIsSymmetric` と同じものを使う）、
  `realBilinearValue_apply`（`RealMatrixBilinearFormAndNorm.lean`）が人手の和の形へ開く。
- 人手の「`P` が対称」（`def_real_symmetric_matrix`）は Lean の `RealMatrixIsSymmetric`。
- 人手の `ℝ` の四則演算・分配律・有限和の項の並べ替えは、mathlib の `ring`・`field_simp` と、
  `finite_sum_of_real_sums`・`finite_sum_of_real_scalar_multiples`・`real_times_negation_is_negation_of_product` の具体版で行う。
-/
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimRealBilinearValueOfSymmetricMatrixIsSymmetric

set_option linter.unusedSectionVars false

namespace Ising2D

open Matrix

variable {n : Type*} [Fintype n] [DecidableEq n]

/-- 人手 `psd_cauchy_schwarz` の証明の `q(t)` の展開の 7 行（`w(t)_k := y_k + t x_k`、`q(t) := w(t)^⊤Pw(t)`）。
`q(t) = (x^⊤Px)t^2 + 2(y^⊤Px)t + y^⊤Py`。 -/
theorem psd_cauchy_schwarz_q_expand {hn : 1 ≤ Fintype.card n} {P : Matrix n n ℝ} (hP : RealMatrixIsSymmetric hn P)
    (x y : n → ℝ) (t : ℝ) :
    realBilinearValue hn (fun k => y k + t * x k) P (fun k => y k + t * x k)
      = (realBilinearValue hn x P x) * t ^ 2 + 2 * (realBilinearValue hn y P x) * t + realBilinearValue hn y P y :=
  calc realBilinearValue hn (fun k => y k + t * x k) P (fun k => y k + t * x k)
      = ∑ k, ∑ l, (y k + t * x k) * P k l * (y l + t * x l) :=
        realBilinearValue_apply hn _ _ P               -- 1 行目: `q(t)`・`w(t)` の定義と `def_real_bilinear_value`
    _ = ∑ k, ∑ l, (y k * P k l * y l + t * (y k * P k l * x l)
          + t * (x k * P k l * y l) + t ^ 2 * (x k * P k l * x l)) :=
        Finset.sum_congr rfl fun k _ => Finset.sum_congr rfl fun l _ => by
          ring                                                        -- 2 行目: ℝ の分配律・乗法の結合律・可換律を各項へ
    _ = ∑ k, ∑ l, y k * P k l * y l + ∑ k, ∑ l, t * (y k * P k l * x l)
          + ∑ k, ∑ l, t * (x k * P k l * y l) + ∑ k, ∑ l, t ^ 2 * (x k * P k l * x l) := by
        simp only [finite_sum_of_real_sums_fintype]                    -- 3 行目: ℝ の加法の結合律・可換律による有限和の項の並べ替え
    _ = ∑ k, ∑ l, y k * P k l * y l + t * ∑ k, ∑ l, y k * P k l * x l
          + t * ∑ k, ∑ l, x k * P k l * y l + t ^ 2 * ∑ k, ∑ l, x k * P k l * x l := by
        simp only [finite_sum_of_real_scalar_multiples_fintype]           -- 4 行目: ℝ の分配律で `t`・`t^2` を有限和の外へ出す
    _ = realBilinearValue hn y P y + t * (realBilinearValue hn y P x) + t * (realBilinearValue hn x P y) + t ^ 2 * (realBilinearValue hn x P x) := by
        rw [realBilinearValue_apply hn y y P, realBilinearValue_apply hn y x P,
          realBilinearValue_apply hn x y P,
          realBilinearValue_apply hn x x P]            -- 5 行目: `def_real_bilinear_value`
    _ = realBilinearValue hn y P y + t * (realBilinearValue hn y P x) + t * (realBilinearValue hn y P x) + t ^ 2 * (realBilinearValue hn x P x) := by
        rw [real_bilinear_value_of_symmetric_matrix_is_symmetric P hP x y]
                                                                      -- 6 行目: `real_bilinear_value_of_symmetric_matrix_is_symmetric`（`u → x`、`v → y`）
    _ = (realBilinearValue hn x P x) * t ^ 2 + 2 * (realBilinearValue hn y P x) * t + realBilinearValue hn y P y := by
        ring                                                          -- 7 行目: ℝ の加法と乗法の可換律・分配律

/-- **半正定値対称双線型形式に対する Cauchy–Schwarz の不等式**（人手証明 `psd_cauchy_schwarz`）。

`P ∈ Mat(n, ℝ)` が対称かつ半正定値（`∀ x, xᵀPx ≥ 0`）ならば、
任意の `x, y ∈ ℝ^n` について `(yᵀPx)² ≤ (xᵀPx)(yᵀPy)`。 -/
theorem psd_cauchy_schwarz {hn : 1 ≤ Fintype.card n} {P : Matrix n n ℝ} (hP : RealMatrixIsSymmetric hn P)
    (hpsd : ∀ x : n → ℝ, 0 ≤ realBilinearValue hn x P x) (x y : n → ℝ) :
    (realBilinearValue hn y P x) ^ 2 ≤ (realBilinearValue hn x P x) * (realBilinearValue hn y P y) := by
  have hq0 : ∀ t : ℝ, 0 ≤ (realBilinearValue hn x P x) * t ^ 2 + 2 * (realBilinearValue hn y P x) * t + realBilinearValue hn y P y :=
    fun t => (psd_cauchy_schwarz_q_expand hP x y t) ▸ hpsd _   -- 半正定値性を `w(t)` に当てはめて `0 ≤ q(t)`
  set a := realBilinearValue hn x P x with ha_def                             -- `a := x^⊤Px`
  set b := realBilinearValue hn y P x with hb_def                             -- `b := y^⊤Px`
  set c := realBilinearValue hn y P y with hc_def                             -- `c := y^⊤Py`
  have ha : 0 ≤ a := hpsd x                                    -- 半正定値性を `x` に当てはめる
  have hc : 0 ≤ c := hpsd y                                    -- 半正定値性を `y` に当てはめる
  rcases ha.lt_or_eq with ha_pos | ha_zero                     -- `0 ≤ a` より `a > 0` か `a = 0`
  · -- (i) `a > 0` のとき
    have ha_ne : a ≠ 0 := ha_pos.ne'
    have h1 : 0 ≤ c - b ^ 2 / a :=
      calc (0 : ℝ)
          ≤ a * (-b / a) ^ 2 + 2 * b * (-b / a) + c := hq0 (-b / a)   -- 半正定値性を `w(-b/a)` に当てはめる
        _ = b ^ 2 / a - 2 * b ^ 2 / a + c := by
            rw [neg_div, neg_sq, real_times_negation_is_negation_of_product]
                                                                        -- `real_times_negation_is_negation_of_product`
            have e1 : a * (b / a) ^ 2 = b ^ 2 / a := by field_simp      -- `a ≠ 0` のもとでの ℝ の四則演算
            have e2 : 2 * b * (b / a) = 2 * b ^ 2 / a := by field_simp  -- `a ≠ 0` のもとでの ℝ の四則演算
            rw [e1, e2, ← sub_eq_add_neg]
        _ = c - b ^ 2 / a := by ring                                    -- ℝ の四則演算
    calc (realBilinearValue hn y P x) ^ 2
        = b ^ 2 := rfl                                                  -- `b = y^⊤Px`
      _ = a * (b ^ 2 / a) := by field_simp                              -- `a ≠ 0`
      _ ≤ a * c :=
          mul_le_mul_of_nonneg_left (by linarith) ha_pos.le             -- `0 ≤ c - b^2/a` の移項で `b^2/a ≤ c`、`a > 0` を両辺へ掛ける
      _ = (realBilinearValue hn x P x) * (realBilinearValue hn y P y) := rfl                         -- `a = x^⊤Px`、`c = y^⊤Py`
  · -- (ii) `a = 0` のとき
    have hq_lin : ∀ t : ℝ, a * t ^ 2 + 2 * b * t + c = 2 * b * t + c := fun t =>
      calc a * t ^ 2 + 2 * b * t + c
          = 0 * t ^ 2 + 2 * b * t + c := by rw [← ha_zero]             -- 上の `q(t)` の表示と `a = 0`
        _ = 2 * b * t + c := by ring                                    -- ℝ の四則演算
    have hb : b = 0 := by
      by_contra hb_ne                                                   -- `b ≠ 0` と仮定し、`t_0 := -(c+1)/(2b)` と置く
      have hneg : 2 * b * (-(c + 1) / (2 * b)) + c < 0 :=
        calc 2 * b * (-(c + 1) / (2 * b)) + c
            = -(c + 1) + c := by
              have e : 2 * b * ((c + 1) / (2 * b)) = c + 1 := by field_simp
              rw [neg_div, real_times_negation_is_negation_of_product, e]                            -- `b ≠ 0` のもとでの ℝ の四則演算
          _ = -1 := by ring                                             -- ℝ の四則演算
          _ < 0 := by norm_num                                          -- `-1 < 0`
      have h0 := hq0 (-(c + 1) / (2 * b))                               -- `0 ≤ q(t_0)`
      rw [hq_lin] at h0
      exact absurd h0 (not_le.mpr hneg)                                 -- 矛盾
    calc (realBilinearValue hn y P x) ^ 2
        = b ^ 2 := rfl                                                  -- `b = y^⊤Px`
      _ = 0 := by rw [hb]; ring                                         -- `b = 0`
      _ = 0 * c := by ring                                              -- ℝ の四則演算
      _ ≤ (realBilinearValue hn x P x) * (realBilinearValue hn y P y) := le_of_eq (by rw [← ha_def, ← ha_zero])         -- `a = x^⊤Px = 0`、`c = y^⊤Py`

end Ising2D
