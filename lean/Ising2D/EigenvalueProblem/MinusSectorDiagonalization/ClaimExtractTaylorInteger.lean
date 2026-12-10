/-
本文 `extract_taylor_coefficient_of_hat_Z_Y` の具体版。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimCoefficientConversionInteger
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExtractTaylor

namespace Ising2D

open Nat Filter Topology

variable {M : ℕ}

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormSMulClass

/- 配位添字と `Fin (2 ^ M)` の添字を付け替える。 -/
private noncomputable def finReindexIntegerTaylor (M : ℕ) :
    TensorPow M ≃ Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ :=
  Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv

private theorem finReindexIntegerTaylor_sum {M : ℕ} {ι : Type*} (s : Finset ι) (f : ι → TensorPow M) :
    finReindexIntegerTaylor M (∑ i ∈ s, f i) = ∑ i ∈ s, finReindexIntegerTaylor M (f i) := by
  ext p q
  simp [finReindexIntegerTaylor, Matrix.reindex_apply, Matrix.submatrix_apply, Matrix.sum_apply]

private theorem finReindexIntegerTaylor_smul {M : ℕ} (c : ℂ) (A : TensorPow M) :
    finReindexIntegerTaylor M (c • A) = c • finReindexIntegerTaylor M A := by
  rfl

private theorem finReindexIntegerTaylor_add {M : ℕ} (A B : TensorPow M) :
    finReindexIntegerTaylor M (A + B) = finReindexIntegerTaylor M A + finReindexIntegerTaylor M B := by
  rfl

private theorem finReindexIntegerTaylor_symm_smul {M : ℕ} (c : ℂ)
    (A : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ) :
    (finReindexIntegerTaylor M).symm (c • A) = c • (finReindexIntegerTaylor M).symm A := by
  rfl

private theorem finReindexIntegerTaylor_symm_add {M : ℕ}
    (A B : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ) :
    (finReindexIntegerTaylor M).symm (A + B) = (finReindexIntegerTaylor M).symm A + (finReindexIntegerTaylor M).symm B := by
  rfl

private theorem finReindexIntegerTaylor_tsum {M : ℕ} {T : ℕ → TensorPow M} {S : TensorPow M}
    (h : HasSum (fun n => ((n ! : ℂ))⁻¹ • T n) S) :
    finReindexIntegerTaylor M S = evenOddSeriesSum (fun n => finReindexIntegerTaylor M (T n)) := by
  have hΦ : Continuous (finReindexIntegerTaylor M) := continuous_id.matrix_reindex _ _
  have h' : Tendsto (fun N => evenOddPartialSum (fun n => finReindexIntegerTaylor M (T n)) N) atTop
      (𝓝 (finReindexIntegerTaylor M S)) := by
    refine ((tendsto_add_atTop_iff_nat 1).2
      ((hΦ.tendsto _).comp h.tendsto_sum_nat)).congr fun N => ?_
    rw [Function.comp_apply, finReindexIntegerTaylor_sum, evenOddPartialSum,
      ← Fin.sum_univ_eq_sum_range (fun n => finReindexIntegerTaylor M (((n.factorial : ℂ))⁻¹ • T n))]
    refine Finset.sum_congr rfl fun n _ => ?_
    rw [finReindexIntegerTaylor_smul, one_div, Complex.ofReal_inv, Complex.ofReal_natCast]
  exact (limUnder_matrix_eq_of_tendsto _ _ h').symm

/-! ## 各項（`cosh_sinh_coefficient_conversion` を `exponential_series_of_even_odd_power_terms` の仮定の形へ） -/

/-- **本文 (h1.z) の `n` 偶数の場合**: `ad^n_{G_1}(hat(Z)_μ^{(±)}) = (K_1)_ℂ^n hat(Z)_μ^{(±)}`。 -/
theorem adPow_G1_hatZ_of_even_integer (hM : 2 ≤ M) (K1 : ℝ) (μ : ℤ) {n : ℕ} (hn : Even n) :
    adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M) n (integerHatZ M μ)
      = (K1 : ℂ) ^ n • integerHatZ M μ := by
  obtain ⟨k, rfl⟩ := hn
  rw [← two_mul]
  exact conversion_H1_hatZ_even_integer hM (K1 : ℂ) μ k  -- 本文の鎖の第 1 行: (h1.z) の偶数の場合

/-- **本文 (h1.z) の `n` 奇数の場合**: `ad^n_{G_1}(hat(Z)_μ^{(±)}) = ((ie^{-iθ})(K_1)_ℂ^n)hat(Y)_μ`。
本文の鎖の第 1 行（各項への代入）の奇数の項を、`exponential_series_of_even_odd_power_terms` の仮定の形へ並べ替える。 -/
theorem adPow_G1_hatZ_of_odd_integer (hM : 2 ≤ M) (K1 : ℝ) (μ : ℤ) {n : ℕ} (hn : Odd n) :
    adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M) n (integerHatZ M μ)
      = ((Complex.I * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) * (K1 : ℂ) ^ n) • integerHatY M μ :=
  calc adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M) n (integerHatZ M μ)
      = (Complex.I * (K1 : ℂ) ^ n * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatY M μ := by
        obtain ⟨k, rfl⟩ := hn
        exact conversion_H1_hatZ_odd_integer hM (K1 : ℂ) μ k   -- 本文の鎖の第 1 行: (h1.z) の奇数の場合
    _ = (Complex.I * ((K1 : ℂ) ^ n * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)))) • integerHatY M μ := by
        rw [complex_numbers_form_a_field_mul_assoc]           -- 積の結合律
    _ = (Complex.I * (Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ)) * (K1 : ℂ) ^ n)) • integerHatY M μ := by
        rw [complex_numbers_form_a_field_mul_comm ((K1 : ℂ) ^ n)] -- 積の可換律
    _ = ((Complex.I * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) * (K1 : ℂ) ^ n) • integerHatY M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc]         -- 積の結合律

/-- **本文 (h1.y) の `n` 偶数の場合**: `ad^n_{G_1}(hat(Y)_μ) = (K_1)_ℂ^n hat(Y)_μ`。 -/
theorem adPow_G1_hatY_of_even_integer (hM : 2 ≤ M) (K1 : ℝ) (μ : ℤ) {n : ℕ} (hn : Even n) :
    adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M) n (integerHatY M μ)
      = (K1 : ℂ) ^ n • integerHatY M μ := by
  obtain ⟨k, rfl⟩ := hn
  rw [← two_mul]
  exact conversion_H1_hatY_even_integer hM (K1 : ℂ) μ k  -- 本文の鎖の第 1 行: (h1.y) の偶数の場合

/-- **本文 (h1.y) の `n` 奇数の場合**: `ad^n_{G_1}(hat(Y)_μ) = (((-i)e^{iθ})(K_1)_ℂ^n)hat(Z)_μ^{(±)}`。
本文の鎖の第 1 行（各項への代入）の奇数の項を、`exponential_series_of_even_odd_power_terms` の仮定の形へ並べ替える。 -/
theorem adPow_G1_hatY_of_odd_integer (hM : 2 ≤ M) (K1 : ℝ) (μ : ℤ) {n : ℕ} (hn : Odd n) :
    adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M) n (integerHatY M μ)
      = ((-Complex.I * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) * (K1 : ℂ) ^ n) • integerHatZ M μ :=
  calc adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M) n (integerHatY M μ)
      = (-Complex.I * (K1 : ℂ) ^ n * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) • integerHatZ M μ := by
        obtain ⟨k, rfl⟩ := hn
        exact conversion_H1_hatY_odd_integer hM (K1 : ℂ) μ k   -- 本文の鎖の第 1 行: (h1.y) の奇数の場合
    _ = (-Complex.I * ((K1 : ℂ) ^ n * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)))) • integerHatZ M μ := by
        rw [complex_numbers_form_a_field_mul_assoc]           -- 積の結合律
    _ = (-Complex.I * (Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ)) * (K1 : ℂ) ^ n)) • integerHatZ M μ := by
        rw [complex_numbers_form_a_field_mul_comm ((K1 : ℂ) ^ n)] -- 積の可換律
    _ = ((-Complex.I * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) * (K1 : ℂ) ^ n) • integerHatZ M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc]         -- 積の結合律

/-- **本文 (h2.z−) の `n` 偶数の場合**: `ad^n_{G_2}(hat(Z)_μ^{(-)}) = ((2K_2^*)_ℂ)^n hat(Z)_μ^{(-)}`。
本文の鎖の第 1 行（各項への代入）の項を、`(2K_2^*)_ℂ` の冪の形へ書き直す。 -/
theorem adPow_G2_hatZMinus_of_even_integer (hM : 2 ≤ M) (K2star : ℝ) (μ : ℤ) {n : ℕ} (hn : Even n) :
    adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (integerHatZ M μ)
      = ((2 * K2star : ℝ) : ℂ) ^ n • integerHatZ M μ :=
  calc adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (integerHatZ M μ)
      = (2 * (K2star : ℂ)) ^ n • integerHatZ M μ := by
        obtain ⟨k, rfl⟩ := hn
        rw [← two_mul]
        exact conversion_H2_hatZMinus_even_integer hM (K2star : ℂ) μ k      -- 本文の鎖の第 1 行: (h2.z−) の偶数の場合
    _ = ((2 * K2star : ℝ) : ℂ) ^ n • integerHatZ M μ := by
        rw [two_mul_real_inclusion]                           -- 準備

/-- **本文 (h2.z−) の `n` 奇数の場合**: `ad^n_{G_2}(hat(Z)_μ^{(-)}) = ((-i)((2K_2^*)_ℂ)^n)hat(Y)_μ`。
本文の鎖の第 1 行（各項への代入）の項を、`(2K_2^*)_ℂ` の冪の形へ書き直す。 -/
theorem adPow_G2_hatZMinus_of_odd_integer (hM : 2 ≤ M) (K2star : ℝ) (μ : ℤ) {n : ℕ} (hn : Odd n) :
    adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (integerHatZ M μ)
      = (-Complex.I * ((2 * K2star : ℝ) : ℂ) ^ n) • integerHatY M μ :=
  calc adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (integerHatZ M μ)
      = (-Complex.I * (2 * (K2star : ℂ)) ^ n) • integerHatY M μ := by
        obtain ⟨k, rfl⟩ := hn
        exact conversion_H2_hatZMinus_odd_integer hM (K2star : ℂ) μ k       -- 本文の鎖の第 1 行: (h2.z−) の奇数の場合
    _ = (-Complex.I * ((2 * K2star : ℝ) : ℂ) ^ n) • integerHatY M μ := by
        rw [two_mul_real_inclusion]                           -- 準備

/-- **本文 (h2.y) の `n` 偶数の場合**: `ad^n_{G_2}(hat(Y)_μ) = ((2K_2^*)_ℂ)^n hat(Y)_μ`。
本文の鎖の第 1 行（各項への代入）の項を、`(2K_2^*)_ℂ` の冪の形へ書き直す。 -/
theorem adPow_G2_hatY_of_even_integer (hM : 2 ≤ M) (K2star : ℝ) (μ : ℤ) {n : ℕ} (hn : Even n) :
    adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (integerHatY M μ)
      = ((2 * K2star : ℝ) : ℂ) ^ n • integerHatY M μ :=
  calc adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (integerHatY M μ)
      = (2 * (K2star : ℂ)) ^ n • integerHatY M μ := by
        obtain ⟨k, rfl⟩ := hn
        rw [← two_mul]
        exact conversion_H2_hatY_even_integer hM (K2star : ℂ) μ k      -- 本文の鎖の第 1 行: (h2.y) の偶数の場合
    _ = ((2 * K2star : ℝ) : ℂ) ^ n • integerHatY M μ := by
        rw [two_mul_real_inclusion]                           -- 準備

/-- **本文 (h2.y) の `n` 奇数の場合**: `ad^n_{G_2}(hat(Y)_μ) = (i((2K_2^*)_ℂ)^n)hat(Z)_μ^{(-)}`。
本文の鎖の第 1 行（各項への代入）の項を、`(2K_2^*)_ℂ` の冪の形へ書き直す。 -/
theorem adPow_G2_hatY_of_odd_integer (hM : 2 ≤ M) (K2star : ℝ) (μ : ℤ) {n : ℕ} (hn : Odd n) :
    adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (integerHatY M μ)
      = (Complex.I * ((2 * K2star : ℝ) : ℂ) ^ n) • integerHatZ M μ :=
  calc adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (integerHatY M μ)
      = (Complex.I * (2 * (K2star : ℂ)) ^ n) • integerHatZ M μ := by
        obtain ⟨k, rfl⟩ := hn
        exact conversion_H2_hatY_odd_integer hM (K2star : ℂ) μ k       -- 本文の鎖の第 1 行: (h2.y) の奇数の場合
    _ = (Complex.I * ((2 * K2star : ℝ) : ℂ) ^ n) • integerHatZ M μ := by
        rw [two_mul_real_inclusion]                           -- 準備

/-! ## 4 つの級数（`exponential_series_of_even_odd_power_terms` を `Φ` で移して当てる） -/

/-- **本文 (h1.z)**: `Σ_{n=0}^{∞}(1/n!)_ℂ ad^n_{G_1}(hat(Z)_μ^{(±)}) = (cosh K_1)_ℂ hat(Z)_μ^{(±)} + ((ie^{-iθ})(sinh K_1)_ℂ)hat(Y)_μ`。
1 つ目は `Φ` で移した部分和の収束、2 つ目は級数の和の値である。本文の鎖の 4 行は `exponential_series_of_even_odd_power_terms` を引く 1 段で受ける。 -/
theorem extract_taylor_H1_hatZ_integer (hM : 2 ≤ M) (K1 : ℝ) (μ : ℤ) :
    Tendsto (fun N => evenOddPartialSum (fun n => finReindexIntegerTaylor M
          (adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M) n (integerHatZ M μ))) N) atTop
        (𝓝 (finReindexIntegerTaylor M (((Real.cosh K1 : ℝ) : ℂ) • integerHatZ M μ
          + ((Complex.I * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) * ((Real.sinh K1 : ℝ) : ℂ)) • integerHatY M μ)))
      ∧ ∑' n : ℕ, ((n ! : ℂ))⁻¹ •
          adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M) n (integerHatZ M μ)
        = ((Real.cosh K1 : ℝ) : ℂ) • integerHatZ M μ
          + ((Complex.I * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) * ((Real.sinh K1 : ℝ) : ℂ)) • integerHatY M μ := by
  set G := ((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M with hG
  set Φ := finReindexIntegerTaylor M with hΦ
  -- `exponential_series_of_even_odd_power_terms` を `A = Φ(hat(Z)_μ^{(±)})`、`B = Φ(hat(Y)_μ)`、`x = K_1`、`c = ie^{-iθ}`、
  -- `T_n := Φ(ad^n_{G_1}(hat(Z)_μ^{(±)}))` で当てる（仮定は各項の 2 つの場合。続く `finReindexIntegerTaylor_smul` は `Φ` をスカラー倍の内側へ移す段で、本文の行ではない）
  have h := exponential_series_of_even_odd_power_terms (Φ (integerHatZ M μ)) (Φ (integerHatY M μ)) K1
    (Complex.I * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) (fun n => Φ (adPow G n (integerHatZ M μ)))
    (fun _ hn => by rw [hG, adPow_G1_hatZ_of_even_integer hM K1 μ hn, hΦ, finReindexIntegerTaylor_smul])
    (fun _ hn => by rw [hG, adPow_G1_hatZ_of_odd_integer hM K1 μ hn, hΦ, finReindexIntegerTaylor_smul])
  -- 1 つ目（部分和の収束）: `Φ` を右辺の和とスカラー倍へ移す段（本文の行ではない）のあと `h.1`
  refine ⟨by rw [finReindexIntegerTaylor_add, finReindexIntegerTaylor_smul, finReindexIntegerTaylor_smul]; exact h.1, ?_⟩
  calc ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (integerHatZ M μ)
      = Φ.symm (Φ (∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (integerHatZ M μ))) :=
        (Φ.symm_apply_apply _).symm                           -- `Φ` で移して戻す
    _ = Φ.symm (evenOddSeriesSum (fun n => Φ (adPow G n (integerHatZ M μ)))) := by
        rw [hΦ, finReindexIntegerTaylor_tsum (summable_adPow_series G (integerHatZ M μ)).hasSum]
                                                              -- 級数の和を部分和の極限で読む
    _ = Φ.symm (((Real.cosh K1 : ℝ) : ℂ) • Φ (integerHatZ M μ)
          + ((Complex.I * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) * ((Real.sinh K1 : ℝ) : ℂ)) • Φ (integerHatY M μ)) := by
        rw [h.2]                                              -- 本文の鎖の 4 行: `exponential_series_of_even_odd_power_terms`
    _ = ((Real.cosh K1 : ℝ) : ℂ) • integerHatZ M μ
          + ((Complex.I * Complex.exp ((-Complex.I) * ((thetaInteger M μ : ℝ) : ℂ))) * ((Real.sinh K1 : ℝ) : ℂ)) • integerHatY M μ := by
        rw [hΦ, finReindexIntegerTaylor_symm_add, finReindexIntegerTaylor_symm_smul, finReindexIntegerTaylor_symm_smul, Equiv.symm_apply_apply, Equiv.symm_apply_apply]
                                                              -- `Φ^{-1}` で戻す

/-- **本文 (h1.y)**: `Σ_{n=0}^{∞}(1/n!)_ℂ ad^n_{G_1}(hat(Y)_μ) = (((-i)e^{iθ})(sinh K_1)_ℂ)hat(Z)_μ^{(±)} + (cosh K_1)_ℂ hat(Y)_μ`。
本文の鎖の第 1〜4 行は `exponential_series_of_even_odd_power_terms` を引く 1 段で、第 5 行（和の可換律）は `matrix_add_comm` の段で受ける。 -/
theorem extract_taylor_H1_hatY_integer (hM : 2 ≤ M) (K1 : ℝ) (μ : ℤ) :
    Tendsto (fun N => evenOddPartialSum (fun n => finReindexIntegerTaylor M
          (adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M) n (integerHatY M μ))) N) atTop
        (𝓝 (finReindexIntegerTaylor M (((-Complex.I * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) * ((Real.sinh K1 : ℝ) : ℂ)) • integerHatZ M μ
          + ((Real.cosh K1 : ℝ) : ℂ) • integerHatY M μ)))
      ∧ ∑' n : ℕ, ((n ! : ℂ))⁻¹ •
          adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M) n (integerHatY M μ)
        = ((-Complex.I * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) * ((Real.sinh K1 : ℝ) : ℂ)) • integerHatZ M μ
          + ((Real.cosh K1 : ℝ) : ℂ) • integerHatY M μ := by
  set G := ((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1minus M with hG
  set Φ := finReindexIntegerTaylor M with hΦ
  -- `A = Φ(hat(Y)_μ)`、`B = Φ(hat(Z)_μ^{(±)})`、`x = K_1`、`c = (-i)e^{iθ}` で当てる
  have h := exponential_series_of_even_odd_power_terms (Φ (integerHatY M μ)) (Φ (integerHatZ M μ)) K1
    (-Complex.I * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) (fun n => Φ (adPow G n (integerHatY M μ)))
    (fun _ hn => by rw [hG, adPow_G1_hatY_of_even_integer hM K1 μ hn, hΦ, finReindexIntegerTaylor_smul])
    (fun _ hn => by rw [hG, adPow_G1_hatY_of_odd_integer hM K1 μ hn, hΦ, finReindexIntegerTaylor_smul])
  -- 1 つ目（部分和の収束）: `Φ` を右辺の和とスカラー倍へ移す段（本文の行ではない）と
  -- `matrix_sum_is_commutative`（`matrix_add_comm`。本文の鎖の第 5 行）のあと `h.1`
  refine ⟨by rw [finReindexIntegerTaylor_add, finReindexIntegerTaylor_smul, finReindexIntegerTaylor_smul, matrix_add_comm]; exact h.1, ?_⟩
  calc ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (integerHatY M μ)
      = Φ.symm (Φ (∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (integerHatY M μ))) :=
        (Φ.symm_apply_apply _).symm                           -- `Φ` で移して戻す
    _ = Φ.symm (evenOddSeriesSum (fun n => Φ (adPow G n (integerHatY M μ)))) := by
        rw [hΦ, finReindexIntegerTaylor_tsum (summable_adPow_series G (integerHatY M μ)).hasSum]
                                                              -- 級数の和を部分和の極限で読む
    _ = Φ.symm (((Real.cosh K1 : ℝ) : ℂ) • Φ (integerHatY M μ)
          + ((-Complex.I * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) * ((Real.sinh K1 : ℝ) : ℂ)) • Φ (integerHatZ M μ)) := by
        rw [h.2]                                              -- 本文の鎖の第 1〜4 行: `exponential_series_of_even_odd_power_terms`
    _ = Φ.symm (((-Complex.I * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) * ((Real.sinh K1 : ℝ) : ℂ)) • Φ (integerHatZ M μ)
          + ((Real.cosh K1 : ℝ) : ℂ) • Φ (integerHatY M μ)) := by
        rw [matrix_add_comm]                                  -- `matrix_sum_is_commutative`
    _ = ((-Complex.I * Complex.exp (Complex.I * ((thetaInteger M μ : ℝ) : ℂ))) * ((Real.sinh K1 : ℝ) : ℂ)) • integerHatZ M μ
          + ((Real.cosh K1 : ℝ) : ℂ) • integerHatY M μ := by
        rw [hΦ, finReindexIntegerTaylor_symm_add, finReindexIntegerTaylor_symm_smul, finReindexIntegerTaylor_symm_smul, Equiv.symm_apply_apply, Equiv.symm_apply_apply]
                                                              -- `Φ^{-1}` で戻す

/-- **本文 (h2.z−)**: `Σ_{n=0}^{∞}(1/n!)_ℂ ad^n_{G_2}(hat(Z)_μ^{(-)}) = (cosh 2K_2^*)_ℂ hat(Z)_μ^{(-)} + ((-i)(sinh 2K_2^*)_ℂ)hat(Y)_μ`。
本文の鎖の 4 行は `exponential_series_of_even_odd_power_terms` を引く 1 段で受ける。 -/
theorem extract_taylor_H2_hatZMinus_integer (hM : 2 ≤ M) (K2star : ℝ) (μ : ℤ) :
    Tendsto (fun N => evenOddPartialSum (fun n => finReindexIntegerTaylor M
          (adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (integerHatZ M μ))) N) atTop
        (𝓝 (finReindexIntegerTaylor M (((Real.cosh (2 * K2star) : ℝ) : ℂ) • integerHatZ M μ
          + (-Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • integerHatY M μ)))
      ∧ ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (integerHatZ M μ)
        = ((Real.cosh (2 * K2star) : ℝ) : ℂ) • integerHatZ M μ
          + (-Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • integerHatY M μ := by
  set G := (Complex.I * (K2star : ℂ)) • H2 M with hG
  set Φ := finReindexIntegerTaylor M with hΦ
  -- `A = Φ(hat(Z)_μ^{(-)})`、`B = Φ(hat(Y)_μ)`、`x = 2K_2^*`、`c = -i` で当てる
  have h := exponential_series_of_even_odd_power_terms (Φ (integerHatZ M μ)) (Φ (integerHatY M μ)) (2 * K2star)
    (-Complex.I) (fun n => Φ (adPow G n (integerHatZ M μ)))
    (fun _ hn => by rw [hG, adPow_G2_hatZMinus_of_even_integer hM K2star μ hn, hΦ, finReindexIntegerTaylor_smul])
    (fun _ hn => by rw [hG, adPow_G2_hatZMinus_of_odd_integer hM K2star μ hn, hΦ, finReindexIntegerTaylor_smul])
  -- 1 つ目（部分和の収束）: `Φ` を右辺の和とスカラー倍へ移す段（本文の行ではない）のあと `h.1`
  refine ⟨by rw [finReindexIntegerTaylor_add, finReindexIntegerTaylor_smul, finReindexIntegerTaylor_smul]; exact h.1, ?_⟩
  calc ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (integerHatZ M μ)
      = Φ.symm (Φ (∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (integerHatZ M μ))) :=
        (Φ.symm_apply_apply _).symm                           -- `Φ` で移して戻す
    _ = Φ.symm (evenOddSeriesSum (fun n => Φ (adPow G n (integerHatZ M μ)))) := by
        rw [hΦ, finReindexIntegerTaylor_tsum (summable_adPow_series G (integerHatZ M μ)).hasSum]
                                                              -- 級数の和を部分和の極限で読む
    _ = Φ.symm (((Real.cosh (2 * K2star) : ℝ) : ℂ) • Φ (integerHatZ M μ)
          + (-Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • Φ (integerHatY M μ)) := by
        rw [h.2]                                              -- 本文の鎖の 4 行: `exponential_series_of_even_odd_power_terms`
    _ = ((Real.cosh (2 * K2star) : ℝ) : ℂ) • integerHatZ M μ
          + (-Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • integerHatY M μ := by
        rw [hΦ, finReindexIntegerTaylor_symm_add, finReindexIntegerTaylor_symm_smul, finReindexIntegerTaylor_symm_smul, Equiv.symm_apply_apply, Equiv.symm_apply_apply]
                                                              -- `Φ^{-1}` で戻す

/-- **本文 (h2.y)**: `Σ_{n=0}^{∞}(1/n!)_ℂ ad^n_{G_2}(hat(Y)_μ) = (i(sinh 2K_2^*)_ℂ)hat(Z)_μ^{(-)} + (cosh 2K_2^*)_ℂ hat(Y)_μ`。
本文の鎖の第 1〜4 行は `exponential_series_of_even_odd_power_terms` を引く 1 段で、第 5 行（和の可換律）は `matrix_add_comm` の段で受ける。 -/
theorem extract_taylor_H2_hatY_integer (hM : 2 ≤ M) (K2star : ℝ) (μ : ℤ) :
    Tendsto (fun N => evenOddPartialSum (fun n => finReindexIntegerTaylor M
          (adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (integerHatY M μ))) N) atTop
        (𝓝 (finReindexIntegerTaylor M ((Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • integerHatZ M μ
          + ((Real.cosh (2 * K2star) : ℝ) : ℂ) • integerHatY M μ)))
      ∧ ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (integerHatY M μ)
        = (Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • integerHatZ M μ
          + ((Real.cosh (2 * K2star) : ℝ) : ℂ) • integerHatY M μ := by
  set G := (Complex.I * (K2star : ℂ)) • H2 M with hG
  set Φ := finReindexIntegerTaylor M with hΦ
  -- `A = Φ(hat(Y)_μ)`、`B = Φ(hat(Z)_μ^{(-)})`、`x = 2K_2^*`、`c = i` で当てる
  have h := exponential_series_of_even_odd_power_terms (Φ (integerHatY M μ)) (Φ (integerHatZ M μ)) (2 * K2star)
    Complex.I (fun n => Φ (adPow G n (integerHatY M μ)))
    (fun _ hn => by rw [hG, adPow_G2_hatY_of_even_integer hM K2star μ hn, hΦ, finReindexIntegerTaylor_smul])
    (fun _ hn => by rw [hG, adPow_G2_hatY_of_odd_integer hM K2star μ hn, hΦ, finReindexIntegerTaylor_smul])
  -- 1 つ目（部分和の収束）: `Φ` を右辺の和とスカラー倍へ移す段（本文の行ではない）と
  -- `matrix_sum_is_commutative`（`matrix_add_comm`。本文の鎖の第 5 行）のあと `h.1`
  refine ⟨by rw [finReindexIntegerTaylor_add, finReindexIntegerTaylor_smul, finReindexIntegerTaylor_smul, matrix_add_comm]; exact h.1, ?_⟩
  calc ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (integerHatY M μ)
      = Φ.symm (Φ (∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (integerHatY M μ))) :=
        (Φ.symm_apply_apply _).symm                           -- `Φ` で移して戻す
    _ = Φ.symm (evenOddSeriesSum (fun n => Φ (adPow G n (integerHatY M μ)))) := by
        rw [hΦ, finReindexIntegerTaylor_tsum (summable_adPow_series G (integerHatY M μ)).hasSum]
                                                              -- 級数の和を部分和の極限で読む
    _ = Φ.symm (((Real.cosh (2 * K2star) : ℝ) : ℂ) • Φ (integerHatY M μ)
          + (Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • Φ (integerHatZ M μ)) := by
        rw [h.2]                                              -- 本文の鎖の第 1〜4 行: `exponential_series_of_even_odd_power_terms`
    _ = Φ.symm ((Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • Φ (integerHatZ M μ)
          + ((Real.cosh (2 * K2star) : ℝ) : ℂ) • Φ (integerHatY M μ)) := by
        rw [matrix_add_comm]                                  -- `matrix_sum_is_commutative`
    _ = (Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • integerHatZ M μ
          + ((Real.cosh (2 * K2star) : ℝ) : ℂ) • integerHatY M μ := by
        rw [hΦ, finReindexIntegerTaylor_symm_add, finReindexIntegerTaylor_symm_smul, finReindexIntegerTaylor_symm_smul, Equiv.symm_apply_apply, Equiv.symm_apply_apply]
                                                              -- `Φ^{-1}` で戻す

end Ising2D
