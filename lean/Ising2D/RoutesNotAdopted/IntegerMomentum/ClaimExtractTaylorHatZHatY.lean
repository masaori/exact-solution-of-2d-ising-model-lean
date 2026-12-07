/-
# 具体版: `hat(Z)_μ^{(±)}, hat(Y)_μ` についてのテイラー係数の抽出

対応する人手の主張は、本文から参照用ノート `structured-latex/notes/integer_momentum_route_not_adopted.ts` へ
退避した次のものである。本ファイルはその形式化の記録である。

* もと `TV1_hatZ_hatY_005_claim_extract_taylor_coefficient`（ラベル `extract_taylor_coefficient_of_Z_Y`）
  — (h1.z)・(h1.y)・(h2.z−)・(h2.y) の級数 `Σ_n (1/n!) ad^n_G(·)` が `cosh`・`sinh` の係数の 2 項になること

ノートの各式の鎖は、`n = 0` の項を偶数側へ吸収し、各項へ `cosh_sinh_coefficient_conversion`
（`ClaimCoshSinhCoefficientConversionHatZHatY.lean` の `conversion_*`）を代入し、`n` に依らない因子を和の外へ出し、
`sinh`・`cosh` のテイラー展開で閉じる。この「偶数項・奇数項に分けて `cosh`・`sinh` で閉じる」段は、本文の経路の同じ段の具体版
`exponential_series_of_even_odd_power_terms`（`EigenvalueProblem/ReductionToATheta/ClaimExponentialSeriesOfEvenOddPowerTerms.lean`）を
引いて受ける。各項の形を整える段（積の結合律・可換律、`2(K_2^*)_ℂ = (2K_2^*)_ℂ`）も本文の経路と同じ具体版で受ける。

## 記法の対応

* ノートの `K_1, K_2^* ∈ ℝ` は `K1 K2star : ℝ`、生成子 `(i/2)K_1H_1^{(±)}` は `((1/2 : ℂ) * i * (K1 : ℂ)) • H1 M η`、
  `iK_2^*H_2` は `(i * (K2star : ℂ)) • H2 M`。`exp(∓iθ)`（`θ = 2πμ/M`）は `expPhase M μ`・`expPhase M (-μ)`。
* ノートの `cosh(K_1)` は実数の像 `((Real.cosh K1 : ℝ) : ℂ)` で書く。
* `exponential_series_of_even_odd_power_terms` の具体版は行列の添字を `Fin d` に取る。`TensorPow M` の行列は添字が `Conf M` なので、
  成分の添字を付け替える写像 `Φ := finReindexHat M`（このファイル内の補助）で移して当て、逆写像で戻す。移す段・戻す段はノートの行ではない。
* 級数の和は部分和の極限である。各主張は、`Φ` で移した部分和がその値の像へ収束すること（ノートの「収束し」）と、
  Lean の級数の和 `∑'` の値の 2 つを述べる。`∑'` と部分和の極限を結ぶ段が使う `HasSum` は `exp_X_Y_exp_-X` の具体版
  `hasSum_matExp_conj` から取る（ノートの行ではない）。
-/
import Ising2D.RoutesNotAdopted.IntegerMomentum.ClaimCoshSinhCoefficientConversionHatZHatY
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExtractTaylor

namespace Ising2D

open Nat Filter Topology

variable {M : ℕ}

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormSMulClass

/- 配位添字と `Fin (2 ^ M)` の添字を付け替える。 -/
private noncomputable def finReindexHat (M : ℕ) :
    TensorPow M ≃ Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ :=
  Matrix.reindex finFunctionFinEquiv finFunctionFinEquiv

private theorem finReindexHat_sum {M : ℕ} {ι : Type*} (s : Finset ι) (f : ι → TensorPow M) :
    finReindexHat M (∑ i ∈ s, f i) = ∑ i ∈ s, finReindexHat M (f i) := by
  ext p q
  simp [finReindexHat, Matrix.reindex_apply, Matrix.submatrix_apply, Matrix.sum_apply]

private theorem finReindexHat_smul {M : ℕ} (c : ℂ) (A : TensorPow M) :
    finReindexHat M (c • A) = c • finReindexHat M A := by
  rfl

private theorem finReindexHat_add {M : ℕ} (A B : TensorPow M) :
    finReindexHat M (A + B) = finReindexHat M A + finReindexHat M B := by
  rfl

private theorem finReindexHat_symm_smul {M : ℕ} (c : ℂ)
    (A : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ) :
    (finReindexHat M).symm (c • A) = c • (finReindexHat M).symm A := by
  rfl

private theorem finReindexHat_symm_add {M : ℕ}
    (A B : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ) :
    (finReindexHat M).symm (A + B) = (finReindexHat M).symm A + (finReindexHat M).symm B := by
  rfl

private theorem finReindexHat_tsum {M : ℕ} {T : ℕ → TensorPow M} {S : TensorPow M}
    (h : HasSum (fun n => ((n ! : ℂ))⁻¹ • T n) S) :
    finReindexHat M S = evenOddSeriesSum (fun n => finReindexHat M (T n)) := by
  have hΦ : Continuous (finReindexHat M) := continuous_id.matrix_reindex _ _
  have h' : Tendsto (fun N => evenOddPartialSum (fun n => finReindexHat M (T n)) N) atTop
      (𝓝 (finReindexHat M S)) := by
    refine ((tendsto_add_atTop_iff_nat 1).2
      ((hΦ.tendsto _).comp h.tendsto_sum_nat)).congr fun N => ?_
    rw [Function.comp_apply, finReindexHat_sum, evenOddPartialSum,
      ← Fin.sum_univ_eq_sum_range (fun n => finReindexHat M (((n.factorial : ℂ))⁻¹ • T n))]
    refine Finset.sum_congr rfl fun n _ => ?_
    rw [finReindexHat_smul, one_div, Complex.ofReal_inv, Complex.ofReal_natCast]
  exact (limUnder_matrix_eq_of_tendsto _ _ h').symm

/-! ## 各項（`cosh_sinh_coefficient_conversion` を `exponential_series_of_even_odd_power_terms` の仮定の形へ） -/

/-- **ノート (h1.z) の `n` 偶数の場合**: `ad^n_{G_1}(hat(Z)_μ^{(±)}) = (K_1)_ℂ^n hat(Z)_μ^{(±)}`。 -/
theorem adPow_G1_hatZ_of_even (hM : M ≠ 0) {η : ℂ} (hη : η * η = 1) (K1 : ℝ) (μ : ℤ) {n : ℕ} (hn : Even n) :
    adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M η) n (hatZ M η μ)
      = (K1 : ℂ) ^ n • hatZ M η μ := by
  obtain ⟨k, rfl⟩ := hn
  rw [← two_mul]
  exact conversion_H1_hatZ_even hM hη (K1 : ℂ) μ k  -- ノートの鎖の第 1 行: (h1.z) の偶数の場合

/-- **ノート (h1.z) の `n` 奇数の場合**: `ad^n_{G_1}(hat(Z)_μ^{(±)}) = ((ie^{-iθ})(K_1)_ℂ^n)hat(Y)_μ`。
ノートの鎖の第 1 行（各項への代入）の奇数の項を、`exponential_series_of_even_odd_power_terms` の仮定の形へ並べ替える。 -/
theorem adPow_G1_hatZ_of_odd (hM : M ≠ 0) {η : ℂ} (hη : η * η = 1) (K1 : ℝ) (μ : ℤ) {n : ℕ} (hn : Odd n) :
    adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M η) n (hatZ M η μ)
      = ((Complex.I * expPhase M μ) * (K1 : ℂ) ^ n) • hatY M μ :=
  calc adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M η) n (hatZ M η μ)
      = (Complex.I * (K1 : ℂ) ^ n * expPhase M μ) • hatY M μ := by
        obtain ⟨k, rfl⟩ := hn
        exact conversion_H1_hatZ_odd hM hη (K1 : ℂ) μ k   -- ノートの鎖の第 1 行: (h1.z) の奇数の場合
    _ = (Complex.I * ((K1 : ℂ) ^ n * expPhase M μ)) • hatY M μ := by
        rw [complex_numbers_form_a_field_mul_assoc]           -- 積の結合律
    _ = (Complex.I * (expPhase M μ * (K1 : ℂ) ^ n)) • hatY M μ := by
        rw [complex_numbers_form_a_field_mul_comm ((K1 : ℂ) ^ n)] -- 積の可換律
    _ = ((Complex.I * expPhase M μ) * (K1 : ℂ) ^ n) • hatY M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc]         -- 積の結合律

/-- **ノート (h1.y) の `n` 偶数の場合**: `ad^n_{G_1}(hat(Y)_μ) = (K_1)_ℂ^n hat(Y)_μ`。 -/
theorem adPow_G1_hatY_of_even (hM : M ≠ 0) {η : ℂ} (hη : η * η = 1) (K1 : ℝ) (μ : ℤ) {n : ℕ} (hn : Even n) :
    adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M η) n (hatY M μ)
      = (K1 : ℂ) ^ n • hatY M μ := by
  obtain ⟨k, rfl⟩ := hn
  rw [← two_mul]
  exact conversion_H1_hatY_even hM hη (K1 : ℂ) μ k  -- ノートの鎖の第 1 行: (h1.y) の偶数の場合

/-- **ノート (h1.y) の `n` 奇数の場合**: `ad^n_{G_1}(hat(Y)_μ) = (((-i)e^{iθ})(K_1)_ℂ^n)hat(Z)_μ^{(±)}`。
ノートの鎖の第 1 行（各項への代入）の奇数の項を、`exponential_series_of_even_odd_power_terms` の仮定の形へ並べ替える。 -/
theorem adPow_G1_hatY_of_odd (hM : M ≠ 0) {η : ℂ} (hη : η * η = 1) (K1 : ℝ) (μ : ℤ) {n : ℕ} (hn : Odd n) :
    adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M η) n (hatY M μ)
      = ((-Complex.I * expPhase M (-μ)) * (K1 : ℂ) ^ n) • hatZ M η μ :=
  calc adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M η) n (hatY M μ)
      = (-Complex.I * (K1 : ℂ) ^ n * expPhase M (-μ)) • hatZ M η μ := by
        obtain ⟨k, rfl⟩ := hn
        exact conversion_H1_hatY_odd hM hη (K1 : ℂ) μ k   -- ノートの鎖の第 1 行: (h1.y) の奇数の場合
    _ = (-Complex.I * ((K1 : ℂ) ^ n * expPhase M (-μ))) • hatZ M η μ := by
        rw [complex_numbers_form_a_field_mul_assoc]           -- 積の結合律
    _ = (-Complex.I * (expPhase M (-μ) * (K1 : ℂ) ^ n)) • hatZ M η μ := by
        rw [complex_numbers_form_a_field_mul_comm ((K1 : ℂ) ^ n)] -- 積の可換律
    _ = ((-Complex.I * expPhase M (-μ)) * (K1 : ℂ) ^ n) • hatZ M η μ := by
        rw [← complex_numbers_form_a_field_mul_assoc]         -- 積の結合律

/-- **ノート (h2.z−) の `n` 偶数の場合**: `ad^n_{G_2}(hat(Z)_μ^{(-)}) = ((2K_2^*)_ℂ)^n hat(Z)_μ^{(-)}`。
ノートの鎖の第 1 行（各項への代入）の項を、`(2K_2^*)_ℂ` の冪の形へ書き直す。 -/
theorem adPow_G2_hatZMinus_of_even (hM : M ≠ 0) (K2star : ℝ) (μ : ℤ) {n : ℕ} (hn : Even n) :
    adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (hatZ M 1 μ)
      = ((2 * K2star : ℝ) : ℂ) ^ n • hatZ M 1 μ :=
  calc adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (hatZ M 1 μ)
      = (2 * (K2star : ℂ)) ^ n • hatZ M 1 μ := by
        obtain ⟨k, rfl⟩ := hn
        rw [← two_mul]
        exact conversion_H2_hatZMinus_even hM (K2star : ℂ) μ k      -- ノートの鎖の第 1 行: (h2.z−) の偶数の場合
    _ = ((2 * K2star : ℝ) : ℂ) ^ n • hatZ M 1 μ := by
        rw [two_mul_real_inclusion]                           -- 準備

/-- **ノート (h2.z−) の `n` 奇数の場合**: `ad^n_{G_2}(hat(Z)_μ^{(-)}) = ((-i)((2K_2^*)_ℂ)^n)hat(Y)_μ`。
ノートの鎖の第 1 行（各項への代入）の項を、`(2K_2^*)_ℂ` の冪の形へ書き直す。 -/
theorem adPow_G2_hatZMinus_of_odd (hM : M ≠ 0) (K2star : ℝ) (μ : ℤ) {n : ℕ} (hn : Odd n) :
    adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (hatZ M 1 μ)
      = (-Complex.I * ((2 * K2star : ℝ) : ℂ) ^ n) • hatY M μ :=
  calc adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (hatZ M 1 μ)
      = (-Complex.I * (2 * (K2star : ℂ)) ^ n) • hatY M μ := by
        obtain ⟨k, rfl⟩ := hn
        exact conversion_H2_hatZMinus_odd hM (K2star : ℂ) μ k       -- ノートの鎖の第 1 行: (h2.z−) の奇数の場合
    _ = (-Complex.I * ((2 * K2star : ℝ) : ℂ) ^ n) • hatY M μ := by
        rw [two_mul_real_inclusion]                           -- 準備

/-- **ノート (h2.y) の `n` 偶数の場合**: `ad^n_{G_2}(hat(Y)_μ) = ((2K_2^*)_ℂ)^n hat(Y)_μ`。
ノートの鎖の第 1 行（各項への代入）の項を、`(2K_2^*)_ℂ` の冪の形へ書き直す。 -/
theorem adPow_G2_hatY_of_even (hM : M ≠ 0) (K2star : ℝ) (μ : ℤ) {n : ℕ} (hn : Even n) :
    adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (hatY M μ)
      = ((2 * K2star : ℝ) : ℂ) ^ n • hatY M μ :=
  calc adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (hatY M μ)
      = (2 * (K2star : ℂ)) ^ n • hatY M μ := by
        obtain ⟨k, rfl⟩ := hn
        rw [← two_mul]
        exact conversion_H2_hatY_even hM (K2star : ℂ) μ k      -- ノートの鎖の第 1 行: (h2.y) の偶数の場合
    _ = ((2 * K2star : ℝ) : ℂ) ^ n • hatY M μ := by
        rw [two_mul_real_inclusion]                           -- 準備

/-- **ノート (h2.y) の `n` 奇数の場合**: `ad^n_{G_2}(hat(Y)_μ) = (i((2K_2^*)_ℂ)^n)hat(Z)_μ^{(-)}`。
ノートの鎖の第 1 行（各項への代入）の項を、`(2K_2^*)_ℂ` の冪の形へ書き直す。 -/
theorem adPow_G2_hatY_of_odd (hM : M ≠ 0) (K2star : ℝ) (μ : ℤ) {n : ℕ} (hn : Odd n) :
    adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (hatY M μ)
      = (Complex.I * ((2 * K2star : ℝ) : ℂ) ^ n) • hatZ M 1 μ :=
  calc adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (hatY M μ)
      = (Complex.I * (2 * (K2star : ℂ)) ^ n) • hatZ M 1 μ := by
        obtain ⟨k, rfl⟩ := hn
        exact conversion_H2_hatY_odd hM (K2star : ℂ) μ k       -- ノートの鎖の第 1 行: (h2.y) の奇数の場合
    _ = (Complex.I * ((2 * K2star : ℝ) : ℂ) ^ n) • hatZ M 1 μ := by
        rw [two_mul_real_inclusion]                           -- 準備

/-! ## 4 つの級数（`exponential_series_of_even_odd_power_terms` を `Φ` で移して当てる） -/

/-- **ノート (h1.z)**: `Σ_{n=0}^{∞}(1/n!)_ℂ ad^n_{G_1}(hat(Z)_μ^{(±)}) = (cosh K_1)_ℂ hat(Z)_μ^{(±)} + ((ie^{-iθ})(sinh K_1)_ℂ)hat(Y)_μ`。
1 つ目は `Φ` で移した部分和の収束、2 つ目は級数の和の値である。ノートの鎖の 4 行は `exponential_series_of_even_odd_power_terms` を引く 1 段で受ける。 -/
theorem extract_taylor_H1_hatZ (hM : M ≠ 0) {η : ℂ} (hη : η * η = 1) (K1 : ℝ) (μ : ℤ) :
    Tendsto (fun N => evenOddPartialSum (fun n => finReindexHat M
          (adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M η) n (hatZ M η μ))) N) atTop
        (𝓝 (finReindexHat M (((Real.cosh K1 : ℝ) : ℂ) • hatZ M η μ
          + ((Complex.I * expPhase M μ) * ((Real.sinh K1 : ℝ) : ℂ)) • hatY M μ)))
      ∧ ∑' n : ℕ, ((n ! : ℂ))⁻¹ •
          adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M η) n (hatZ M η μ)
        = ((Real.cosh K1 : ℝ) : ℂ) • hatZ M η μ
          + ((Complex.I * expPhase M μ) * ((Real.sinh K1 : ℝ) : ℂ)) • hatY M μ := by
  set G := ((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M η with hG
  set Φ := finReindexHat M with hΦ
  -- `exponential_series_of_even_odd_power_terms` を `A = Φ(hat(Z)_μ^{(±)})`、`B = Φ(hat(Y)_μ)`、`x = K_1`、`c = ie^{-iθ}`、
  -- `T_n := Φ(ad^n_{G_1}(hat(Z)_μ^{(±)}))` で当てる（仮定は各項の 2 つの場合。続く `finReindexHat_smul` は `Φ` をスカラー倍の内側へ移す段で、ノートの行ではない）
  have h := exponential_series_of_even_odd_power_terms (Φ (hatZ M η μ)) (Φ (hatY M μ)) K1
    (Complex.I * expPhase M μ) (fun n => Φ (adPow G n (hatZ M η μ)))
    (fun _ hn => by rw [hG, adPow_G1_hatZ_of_even hM hη K1 μ hn, hΦ, finReindexHat_smul])
    (fun _ hn => by rw [hG, adPow_G1_hatZ_of_odd hM hη K1 μ hn, hΦ, finReindexHat_smul])
  -- 1 つ目（部分和の収束）: `Φ` を右辺の和とスカラー倍へ移す段（ノートの行ではない）のあと `h.1`
  refine ⟨by rw [finReindexHat_add, finReindexHat_smul, finReindexHat_smul]; exact h.1, ?_⟩
  calc ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (hatZ M η μ)
      = Φ.symm (Φ (∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (hatZ M η μ))) :=
        (Φ.symm_apply_apply _).symm                           -- `Φ` で移して戻す
    _ = Φ.symm (evenOddSeriesSum (fun n => Φ (adPow G n (hatZ M η μ)))) := by
        rw [hΦ, finReindexHat_tsum (hasSum_matExp_conj G (hatZ M η μ)).summable.hasSum]
                                                              -- 級数の和を部分和の極限で読む
    _ = Φ.symm (((Real.cosh K1 : ℝ) : ℂ) • Φ (hatZ M η μ)
          + ((Complex.I * expPhase M μ) * ((Real.sinh K1 : ℝ) : ℂ)) • Φ (hatY M μ)) := by
        rw [h.2]                                              -- ノートの鎖の 4 行: `exponential_series_of_even_odd_power_terms`
    _ = ((Real.cosh K1 : ℝ) : ℂ) • hatZ M η μ
          + ((Complex.I * expPhase M μ) * ((Real.sinh K1 : ℝ) : ℂ)) • hatY M μ := by
        rw [hΦ, finReindexHat_symm_add, finReindexHat_symm_smul, finReindexHat_symm_smul, Equiv.symm_apply_apply, Equiv.symm_apply_apply]
                                                              -- `Φ^{-1}` で戻す

/-- **ノート (h1.y)**: `Σ_{n=0}^{∞}(1/n!)_ℂ ad^n_{G_1}(hat(Y)_μ) = (((-i)e^{iθ})(sinh K_1)_ℂ)hat(Z)_μ^{(±)} + (cosh K_1)_ℂ hat(Y)_μ`。
ノートの鎖の第 1〜4 行は `exponential_series_of_even_odd_power_terms` を引く 1 段で、第 5 行（和の可換律）は `matrix_add_comm` の段で受ける。 -/
theorem extract_taylor_H1_hatY (hM : M ≠ 0) {η : ℂ} (hη : η * η = 1) (K1 : ℝ) (μ : ℤ) :
    Tendsto (fun N => evenOddPartialSum (fun n => finReindexHat M
          (adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M η) n (hatY M μ))) N) atTop
        (𝓝 (finReindexHat M (((-Complex.I * expPhase M (-μ)) * ((Real.sinh K1 : ℝ) : ℂ)) • hatZ M η μ
          + ((Real.cosh K1 : ℝ) : ℂ) • hatY M μ)))
      ∧ ∑' n : ℕ, ((n ! : ℂ))⁻¹ •
          adPow (((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M η) n (hatY M μ)
        = ((-Complex.I * expPhase M (-μ)) * ((Real.sinh K1 : ℝ) : ℂ)) • hatZ M η μ
          + ((Real.cosh K1 : ℝ) : ℂ) • hatY M μ := by
  set G := ((1 / 2 : ℂ) * Complex.I * (K1 : ℂ)) • H1 M η with hG
  set Φ := finReindexHat M with hΦ
  -- `A = Φ(hat(Y)_μ)`、`B = Φ(hat(Z)_μ^{(±)})`、`x = K_1`、`c = (-i)e^{iθ}` で当てる
  have h := exponential_series_of_even_odd_power_terms (Φ (hatY M μ)) (Φ (hatZ M η μ)) K1
    (-Complex.I * expPhase M (-μ)) (fun n => Φ (adPow G n (hatY M μ)))
    (fun _ hn => by rw [hG, adPow_G1_hatY_of_even hM hη K1 μ hn, hΦ, finReindexHat_smul])
    (fun _ hn => by rw [hG, adPow_G1_hatY_of_odd hM hη K1 μ hn, hΦ, finReindexHat_smul])
  -- 1 つ目（部分和の収束）: `Φ` を右辺の和とスカラー倍へ移す段（ノートの行ではない）と
  -- `matrix_sum_is_commutative`（`matrix_add_comm`。ノートの鎖の第 5 行）のあと `h.1`
  refine ⟨by rw [finReindexHat_add, finReindexHat_smul, finReindexHat_smul, matrix_add_comm]; exact h.1, ?_⟩
  calc ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (hatY M μ)
      = Φ.symm (Φ (∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (hatY M μ))) :=
        (Φ.symm_apply_apply _).symm                           -- `Φ` で移して戻す
    _ = Φ.symm (evenOddSeriesSum (fun n => Φ (adPow G n (hatY M μ)))) := by
        rw [hΦ, finReindexHat_tsum (hasSum_matExp_conj G (hatY M μ)).summable.hasSum]
                                                              -- 級数の和を部分和の極限で読む
    _ = Φ.symm (((Real.cosh K1 : ℝ) : ℂ) • Φ (hatY M μ)
          + ((-Complex.I * expPhase M (-μ)) * ((Real.sinh K1 : ℝ) : ℂ)) • Φ (hatZ M η μ)) := by
        rw [h.2]                                              -- ノートの鎖の第 1〜4 行: `exponential_series_of_even_odd_power_terms`
    _ = Φ.symm (((-Complex.I * expPhase M (-μ)) * ((Real.sinh K1 : ℝ) : ℂ)) • Φ (hatZ M η μ)
          + ((Real.cosh K1 : ℝ) : ℂ) • Φ (hatY M μ)) := by
        rw [matrix_add_comm]                                  -- `matrix_sum_is_commutative`
    _ = ((-Complex.I * expPhase M (-μ)) * ((Real.sinh K1 : ℝ) : ℂ)) • hatZ M η μ
          + ((Real.cosh K1 : ℝ) : ℂ) • hatY M μ := by
        rw [hΦ, finReindexHat_symm_add, finReindexHat_symm_smul, finReindexHat_symm_smul, Equiv.symm_apply_apply, Equiv.symm_apply_apply]
                                                              -- `Φ^{-1}` で戻す

/-- **ノート (h2.z−)**: `Σ_{n=0}^{∞}(1/n!)_ℂ ad^n_{G_2}(hat(Z)_μ^{(-)}) = (cosh 2K_2^*)_ℂ hat(Z)_μ^{(-)} + ((-i)(sinh 2K_2^*)_ℂ)hat(Y)_μ`。
ノートの鎖の 4 行は `exponential_series_of_even_odd_power_terms` を引く 1 段で受ける。 -/
theorem extract_taylor_H2_hatZMinus (hM : M ≠ 0) (K2star : ℝ) (μ : ℤ) :
    Tendsto (fun N => evenOddPartialSum (fun n => finReindexHat M
          (adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (hatZ M 1 μ))) N) atTop
        (𝓝 (finReindexHat M (((Real.cosh (2 * K2star) : ℝ) : ℂ) • hatZ M 1 μ
          + (-Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • hatY M μ)))
      ∧ ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (hatZ M 1 μ)
        = ((Real.cosh (2 * K2star) : ℝ) : ℂ) • hatZ M 1 μ
          + (-Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • hatY M μ := by
  set G := (Complex.I * (K2star : ℂ)) • H2 M with hG
  set Φ := finReindexHat M with hΦ
  -- `A = Φ(hat(Z)_μ^{(-)})`、`B = Φ(hat(Y)_μ)`、`x = 2K_2^*`、`c = -i` で当てる
  have h := exponential_series_of_even_odd_power_terms (Φ (hatZ M 1 μ)) (Φ (hatY M μ)) (2 * K2star)
    (-Complex.I) (fun n => Φ (adPow G n (hatZ M 1 μ)))
    (fun _ hn => by rw [hG, adPow_G2_hatZMinus_of_even hM K2star μ hn, hΦ, finReindexHat_smul])
    (fun _ hn => by rw [hG, adPow_G2_hatZMinus_of_odd hM K2star μ hn, hΦ, finReindexHat_smul])
  -- 1 つ目（部分和の収束）: `Φ` を右辺の和とスカラー倍へ移す段（ノートの行ではない）のあと `h.1`
  refine ⟨by rw [finReindexHat_add, finReindexHat_smul, finReindexHat_smul]; exact h.1, ?_⟩
  calc ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (hatZ M 1 μ)
      = Φ.symm (Φ (∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (hatZ M 1 μ))) :=
        (Φ.symm_apply_apply _).symm                           -- `Φ` で移して戻す
    _ = Φ.symm (evenOddSeriesSum (fun n => Φ (adPow G n (hatZ M 1 μ)))) := by
        rw [hΦ, finReindexHat_tsum (hasSum_matExp_conj G (hatZ M 1 μ)).summable.hasSum]
                                                              -- 級数の和を部分和の極限で読む
    _ = Φ.symm (((Real.cosh (2 * K2star) : ℝ) : ℂ) • Φ (hatZ M 1 μ)
          + (-Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • Φ (hatY M μ)) := by
        rw [h.2]                                              -- ノートの鎖の 4 行: `exponential_series_of_even_odd_power_terms`
    _ = ((Real.cosh (2 * K2star) : ℝ) : ℂ) • hatZ M 1 μ
          + (-Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • hatY M μ := by
        rw [hΦ, finReindexHat_symm_add, finReindexHat_symm_smul, finReindexHat_symm_smul, Equiv.symm_apply_apply, Equiv.symm_apply_apply]
                                                              -- `Φ^{-1}` で戻す

/-- **ノート (h2.y)**: `Σ_{n=0}^{∞}(1/n!)_ℂ ad^n_{G_2}(hat(Y)_μ) = (i(sinh 2K_2^*)_ℂ)hat(Z)_μ^{(-)} + (cosh 2K_2^*)_ℂ hat(Y)_μ`。
ノートの鎖の第 1〜4 行は `exponential_series_of_even_odd_power_terms` を引く 1 段で、第 5 行（和の可換律）は `matrix_add_comm` の段で受ける。 -/
theorem extract_taylor_H2_hatY (hM : M ≠ 0) (K2star : ℝ) (μ : ℤ) :
    Tendsto (fun N => evenOddPartialSum (fun n => finReindexHat M
          (adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (hatY M μ))) N) atTop
        (𝓝 (finReindexHat M ((Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • hatZ M 1 μ
          + ((Real.cosh (2 * K2star) : ℝ) : ℂ) • hatY M μ)))
      ∧ ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow ((Complex.I * (K2star : ℂ)) • H2 M) n (hatY M μ)
        = (Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • hatZ M 1 μ
          + ((Real.cosh (2 * K2star) : ℝ) : ℂ) • hatY M μ := by
  set G := (Complex.I * (K2star : ℂ)) • H2 M with hG
  set Φ := finReindexHat M with hΦ
  -- `A = Φ(hat(Y)_μ)`、`B = Φ(hat(Z)_μ^{(-)})`、`x = 2K_2^*`、`c = i` で当てる
  have h := exponential_series_of_even_odd_power_terms (Φ (hatY M μ)) (Φ (hatZ M 1 μ)) (2 * K2star)
    Complex.I (fun n => Φ (adPow G n (hatY M μ)))
    (fun _ hn => by rw [hG, adPow_G2_hatY_of_even hM K2star μ hn, hΦ, finReindexHat_smul])
    (fun _ hn => by rw [hG, adPow_G2_hatY_of_odd hM K2star μ hn, hΦ, finReindexHat_smul])
  -- 1 つ目（部分和の収束）: `Φ` を右辺の和とスカラー倍へ移す段（ノートの行ではない）と
  -- `matrix_sum_is_commutative`（`matrix_add_comm`。ノートの鎖の第 5 行）のあと `h.1`
  refine ⟨by rw [finReindexHat_add, finReindexHat_smul, finReindexHat_smul, matrix_add_comm]; exact h.1, ?_⟩
  calc ∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (hatY M μ)
      = Φ.symm (Φ (∑' n : ℕ, ((n ! : ℂ))⁻¹ • adPow G n (hatY M μ))) :=
        (Φ.symm_apply_apply _).symm                           -- `Φ` で移して戻す
    _ = Φ.symm (evenOddSeriesSum (fun n => Φ (adPow G n (hatY M μ)))) := by
        rw [hΦ, finReindexHat_tsum (hasSum_matExp_conj G (hatY M μ)).summable.hasSum]
                                                              -- 級数の和を部分和の極限で読む
    _ = Φ.symm (((Real.cosh (2 * K2star) : ℝ) : ℂ) • Φ (hatY M μ)
          + (Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • Φ (hatZ M 1 μ)) := by
        rw [h.2]                                              -- ノートの鎖の第 1〜4 行: `exponential_series_of_even_odd_power_terms`
    _ = Φ.symm ((Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • Φ (hatZ M 1 μ)
          + ((Real.cosh (2 * K2star) : ℝ) : ℂ) • Φ (hatY M μ)) := by
        rw [matrix_add_comm]                                  -- `matrix_sum_is_commutative`
    _ = (Complex.I * ((Real.sinh (2 * K2star) : ℝ) : ℂ)) • hatZ M 1 μ
          + ((Real.cosh (2 * K2star) : ℝ) : ℂ) • hatY M μ := by
        rw [hΦ, finReindexHat_symm_add, finReindexHat_symm_smul, finReindexHat_symm_smul, Equiv.symm_apply_apply, Equiv.symm_apply_apply]
                                                              -- `Φ^{-1}` で戻す

end Ising2D
