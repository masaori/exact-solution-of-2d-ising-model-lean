/-
# 具体版: `hat(Z)_μ^{(±)}, hat(Y)_μ` についての cosh / sinh の展開係数への変換

対応する人手の主張は、本文から参照用ノート `structured-latex/notes/integer_momentum_route_not_adopted.ts` へ
退避した次のものである。本ファイルはその形式化の記録である。

* もと `TV1_hatZ_hatY_003_claim_cosh_sinh_coefficient_conversion`（ラベル `cosh_sinh_coefficient_conversion`）
  — (h1.z)・(h1.y)・(h2.z−)・(h2.y) の、生成子に `i/2`・`i` を掛けた `n` 重の入れ子交換子の閉じた形

ノートの証明は、補題 1（生成子のスカラー倍 `ad_{αX}^n = α^n ad_X^n`）と補題 2（`i^n` の偶奇）を用意し、
4 式それぞれで「補題 1 → `nesting_of_commutator_of_H_and_Z` の代入 → スカラーの整理 → 補題 2 → 符号の整理」の鎖を書く。
生成子のスカラー倍は本文の経路の具体版 `adPow_smul_left`（`ClaimCoefficientConversion.lean`）を引く。
冪の補助 `I_pow_even_route`・`I_pow_odd_route`・`half_I_pow_route`・`two_pow_inv_mul_route` は本ファイル内で示し、
`nesting_of_commutator_of_H_and_Z` は `ClaimNestingCommutatorHatZHatY.lean` の `nesting_*_even`・`nesting_*_odd` を引く。

## 記法の対応

* ノートの `H_1^{(±)}, hat(Z)_μ^{(±)}`（複号同順）は `H1 M η`, `hatZ M η μ`（`η * η = 1`）。
  `hat(Z)_μ^{(-)}` は `hatZ M 1 μ`。
* `θ := 2πμ/M` として、`exp(-iθ)` は `expPhase M μ`、`exp(iθ)` は `expPhase M (-μ)`。
* 右辺は `n` の偶奇で場合分けされているので、`n = 2k` と `n = 2k+1` を別の定理にする
  （`(-1)^{n/2} = (-1)^k`、`(-1)^{(n-1)/2} = (-1)^k`、`(-1)^{(n+1)/2} = (-1)^{k+1}`）。
* `calc` の最初の行は、ノートが `[\tfrac{i}{2}K_1H_1^{(±)}, …]` と書く生成子を `α = i/2`、`X = K_1H_1^{(±)}` に
  分ける書き直し（`((1/2)·i·K_1)H = (i/2)(K_1H)`）で、ノートでは記法の読み方に当たる（ノートの行は無い）。
  ノートの `2^{-n}` は `(2^n)^{-1}` と書く。
* ノートは `K_1, K_2^* ∈ ℝ` と置くが、本ファイルの鎖は実数であることを使わないので `K1 K2star : ℂ` で立てる。

必要十分版からの導出は置かない（本文の経路の同じ鎖の必要十分版 `NecSuf.iterComm_smul_left`・
`NecSuf/NestedCommutatorTwoDim.lean` が、生成子と元を任意に取って既に述べている）。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimCoefficientConversion
import Ising2D.RoutesNotAdopted.IntegerMomentum.ClaimNestingCommutatorHatZHatY

namespace Ising2D

variable {M : ℕ}

/-! ## 退避した経路で使う冪の補助 -/

/-- `i^{2k} = (-1)^k`。 -/
private theorem I_pow_even_route (k : ℕ) : Complex.I ^ (2 * k) = (-1 : ℂ) ^ k := by
  calc Complex.I ^ (2 * k)
      -- `n = 2(n/2)`
      = (Complex.I ^ 2) ^ k := pow_mul _ _ _
    -- `i^2 = -1`
    _ = (-1 : ℂ) ^ k := by rw [Complex.I_sq]

/-- `i^{2k+1} = i (-1)^k`。 -/
private theorem I_pow_odd_route (k : ℕ) : Complex.I ^ (2 * k + 1) = Complex.I * (-1 : ℂ) ^ k := by
  calc Complex.I ^ (2 * k + 1)
      -- `n = 1 + 2((n-1)/2)`
      = Complex.I * (Complex.I ^ 2) ^ k := by rw [pow_succ', pow_mul]
    -- `i^2 = -1`
    _ = Complex.I * (-1 : ℂ) ^ k := by rw [Complex.I_sq]

/-- `(i/2)^n = i^n 2^{-n}`。 -/
private theorem half_I_pow_route (n : ℕ) :
    ((1 / 2 : ℂ) * Complex.I) ^ n = Complex.I ^ n * ((2 : ℂ) ^ n)⁻¹ := by
  rw [mul_pow, one_div, inv_pow, mul_comm]

/-- `2^{-n} 2^n = 1`。 -/
private theorem two_pow_inv_mul_route (n : ℕ) : ((2 : ℂ) ^ n)⁻¹ * (2 : ℂ) ^ n = 1 :=
  inv_mul_cancel₀ (pow_ne_zero n two_ne_zero)



/-! ## ノート (h1.z)・(h1.y): `α = i/2`、`X = K_1 H_1^{(±)}` -/

/-- **ノート (h1.z) 偶数側**: `n = 2k` のとき `K_1^{2k} hat(Z)_μ^{(±)}`（符号が消える）。 -/
theorem conversion_H1_hatZ_even (hM : M ≠ 0) {η : ℂ} (hη : η * η = 1) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1 M η) (2 * k) (hatZ M η μ)
      = (K1 ^ (2 * k)) • hatZ M η μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1 M η) (2 * k) (hatZ M η μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1 M η)) (2 * k) (hatZ M η μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k) • adPow (K1 • H1 M η) (2 * k) (hatZ M η μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h1.z)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • hatZ M η μ) := by
        rw [nesting_H1_hatZ_even hM hη K1 μ k]
    -- `(i/2)^n = i^n 2^{-n}`
    _ = (Complex.I ^ (2 * k) * ((2 : ℂ) ^ (2 * k))⁻¹)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • hatZ M η μ) := by
        rw [half_I_pow_route]
    -- `(2K_1)^n = 2^n K_1^n`
    _ = (Complex.I ^ (2 * k) * ((2 : ℂ) ^ (2 * k))⁻¹)
          • (((-1 : ℂ) ^ k * ((2 : ℂ) ^ (2 * k) * K1 ^ (2 * k))) • hatZ M η μ) := by
        rw [mul_pow]
    -- ℂ の分配律・交換律
    _ = (Complex.I ^ (2 * k) * (((2 : ℂ) ^ (2 * k))⁻¹ * (2 : ℂ) ^ (2 * k))
          * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • hatZ M η μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        ring
    -- `2^{-n} 2^n = 1`
    _ = (Complex.I ^ (2 * k) * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • hatZ M η μ := by
        rw [two_pow_inv_mul_route, mul_one]
    -- 補題 2
    _ = ((-1 : ℂ) ^ k * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • hatZ M η μ := by
        rw [I_pow_even_route]
    -- `n/2 + n/2 = n`
    _ = ((-1 : ℂ) ^ (2 * k) * K1 ^ (2 * k)) • hatZ M η μ := by
        rw [← pow_add, ← two_mul]
    -- `n` 偶数なら `(-1)^n = 1`
    _ = (K1 ^ (2 * k)) • hatZ M η μ := by
        rw [pow_mul, neg_one_sq, one_pow, one_mul]

/-- **ノート (h1.z) 奇数側**: `n = 2k+1` のとき `i K_1^{2k+1} e^{-iθ} hat(Y)_μ`。 -/
theorem conversion_H1_hatZ_odd (hM : M ≠ 0) {η : ℂ} (hη : η * η = 1) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1 M η) (2 * k + 1) (hatZ M η μ)
      = (Complex.I * K1 ^ (2 * k + 1) * expPhase M μ) • hatY M μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1 M η) (2 * k + 1) (hatZ M η μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1 M η)) (2 * k + 1) (hatZ M η μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • adPow (K1 • H1 M η) (2 * k + 1) (hatZ M η μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h1.z)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * expPhase M μ) • hatY M μ) := by
        rw [nesting_H1_hatZ_odd hM hη K1 μ k]
    -- `(i/2)^n = i^n 2^{-n}`
    _ = (Complex.I ^ (2 * k + 1) * ((2 : ℂ) ^ (2 * k + 1))⁻¹)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * expPhase M μ) • hatY M μ) := by
        rw [half_I_pow_route]
    -- `(2K_1)^n = 2^n K_1^n`
    _ = (Complex.I ^ (2 * k + 1) * ((2 : ℂ) ^ (2 * k + 1))⁻¹)
          • (((-1 : ℂ) ^ k * ((2 : ℂ) ^ (2 * k + 1) * K1 ^ (2 * k + 1)) * expPhase M μ)
            • hatY M μ) := by
        rw [mul_pow]
    -- ℂ の分配律・交換律
    _ = (Complex.I ^ (2 * k + 1) * (((2 : ℂ) ^ (2 * k + 1))⁻¹ * (2 : ℂ) ^ (2 * k + 1))
          * (-1 : ℂ) ^ k * K1 ^ (2 * k + 1) * expPhase M μ) • hatY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        ring
    -- `2^{-n} 2^n = 1`
    _ = (Complex.I ^ (2 * k + 1) * (-1 : ℂ) ^ k * K1 ^ (2 * k + 1) * expPhase M μ)
          • hatY M μ := by
        rw [two_pow_inv_mul_route, mul_one]
    -- 補題 2
    _ = (Complex.I * (-1 : ℂ) ^ k * (-1 : ℂ) ^ k * K1 ^ (2 * k + 1) * expPhase M μ)
          • hatY M μ := by
        rw [I_pow_odd_route]
    -- `(n-1)/2 + (n-1)/2 = n-1`
    _ = (Complex.I * (-1 : ℂ) ^ (2 * k) * K1 ^ (2 * k + 1) * expPhase M μ) • hatY M μ := by
        rw [mul_assoc Complex.I, ← pow_add, ← two_mul]
    -- `n` 奇数なら `(-1)^{n-1} = 1`
    _ = (Complex.I * K1 ^ (2 * k + 1) * expPhase M μ) • hatY M μ := by
        rw [pow_mul, neg_one_sq, one_pow, mul_one]

/-- **ノート (h1.y) 偶数側**: `n = 2k` のとき `K_1^{2k} hat(Y)_μ`。 -/
theorem conversion_H1_hatY_even (hM : M ≠ 0) {η : ℂ} (hη : η * η = 1) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1 M η) (2 * k) (hatY M μ)
      = (K1 ^ (2 * k)) • hatY M μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1 M η) (2 * k) (hatY M μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1 M η)) (2 * k) (hatY M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k) • adPow (K1 • H1 M η) (2 * k) (hatY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h1.y)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • hatY M μ) := by
        rw [nesting_H1_hatY_even hM hη K1 μ k]
    -- `(i/2)^n = i^n 2^{-n}`
    _ = (Complex.I ^ (2 * k) * ((2 : ℂ) ^ (2 * k))⁻¹)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • hatY M μ) := by
        rw [half_I_pow_route]
    -- `(2K_1)^n = 2^n K_1^n`
    _ = (Complex.I ^ (2 * k) * ((2 : ℂ) ^ (2 * k))⁻¹)
          • (((-1 : ℂ) ^ k * ((2 : ℂ) ^ (2 * k) * K1 ^ (2 * k))) • hatY M μ) := by
        rw [mul_pow]
    -- ℂ の分配律・交換律
    _ = (Complex.I ^ (2 * k) * (((2 : ℂ) ^ (2 * k))⁻¹ * (2 : ℂ) ^ (2 * k))
          * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • hatY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        ring
    -- `2^{-n} 2^n = 1`
    _ = (Complex.I ^ (2 * k) * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • hatY M μ := by
        rw [two_pow_inv_mul_route, mul_one]
    -- 補題 2
    _ = ((-1 : ℂ) ^ k * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • hatY M μ := by
        rw [I_pow_even_route]
    -- `n/2 + n/2 = n`
    _ = ((-1 : ℂ) ^ (2 * k) * K1 ^ (2 * k)) • hatY M μ := by
        rw [← pow_add, ← two_mul]
    -- `n` 偶数なら `(-1)^n = 1`
    _ = (K1 ^ (2 * k)) • hatY M μ := by
        rw [pow_mul, neg_one_sq, one_pow, one_mul]

/-- **ノート (h1.y) 奇数側**: `n = 2k+1` のとき `-i K_1^{2k+1} e^{iθ} hat(Z)_μ^{(±)}`。 -/
theorem conversion_H1_hatY_odd (hM : M ≠ 0) {η : ℂ} (hη : η * η = 1) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1 M η) (2 * k + 1) (hatY M μ)
      = (-Complex.I * K1 ^ (2 * k + 1) * expPhase M (-μ)) • hatZ M η μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1 M η) (2 * k + 1) (hatY M μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1 M η)) (2 * k + 1) (hatY M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • adPow (K1 • H1 M η) (2 * k + 1) (hatY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h1.y)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * expPhase M (-μ))
            • hatZ M η μ) := by
        rw [nesting_H1_hatY_odd hM hη K1 μ k]
    -- `(i/2)^n = i^n 2^{-n}`
    _ = (Complex.I ^ (2 * k + 1) * ((2 : ℂ) ^ (2 * k + 1))⁻¹)
          • (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * expPhase M (-μ))
            • hatZ M η μ) := by
        rw [half_I_pow_route]
    -- `(2K_1)^n = 2^n K_1^n`
    _ = (Complex.I ^ (2 * k + 1) * ((2 : ℂ) ^ (2 * k + 1))⁻¹)
          • (((-1 : ℂ) ^ (k + 1) * ((2 : ℂ) ^ (2 * k + 1) * K1 ^ (2 * k + 1))
              * expPhase M (-μ)) • hatZ M η μ) := by
        rw [mul_pow]
    -- ℂ の分配律・交換律
    _ = (Complex.I ^ (2 * k + 1) * (((2 : ℂ) ^ (2 * k + 1))⁻¹ * (2 : ℂ) ^ (2 * k + 1))
          * (-1 : ℂ) ^ (k + 1) * K1 ^ (2 * k + 1) * expPhase M (-μ)) • hatZ M η μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        ring
    -- `2^{-n} 2^n = 1`
    _ = (Complex.I ^ (2 * k + 1) * (-1 : ℂ) ^ (k + 1) * K1 ^ (2 * k + 1) * expPhase M (-μ))
          • hatZ M η μ := by
        rw [two_pow_inv_mul_route, mul_one]
    -- 補題 2
    _ = (Complex.I * (-1 : ℂ) ^ k * (-1 : ℂ) ^ (k + 1) * K1 ^ (2 * k + 1)
          * expPhase M (-μ)) • hatZ M η μ := by
        rw [I_pow_odd_route]
    -- `(n-1)/2 + (n+1)/2 = n`
    _ = (Complex.I * (-1 : ℂ) ^ (2 * k + 1) * K1 ^ (2 * k + 1) * expPhase M (-μ))
          • hatZ M η μ := by
        rw [mul_assoc Complex.I, ← pow_add, show k + (k + 1) = 2 * k + 1 by ring]
    -- `n` 奇数なら `(-1)^n = -1`
    _ = (-Complex.I * K1 ^ (2 * k + 1) * expPhase M (-μ)) • hatZ M η μ := by
        rw [pow_succ, pow_mul, neg_one_sq, one_pow, one_mul, mul_neg_one]

/-! ## ノート (h2.z−)・(h2.y): `α = i`、`X = K_2^* H_2`（`2` の冪は現れない） -/

/-- **ノート (h2.z−) 偶数側**: `n = 2k` のとき `(2K_2^*)^{2k} hat(Z)_μ^{(-)}`。 -/
theorem conversion_H2_hatZMinus_even (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k) (hatZ M 1 μ)
      = ((2 * K2star) ^ (2 * k)) • hatZ M 1 μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k) (hatZ M 1 μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k) (hatZ M 1 μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k) • adPow (K2star • H2 M) (2 * k) (hatZ M 1 μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h2.z−)
    _ = Complex.I ^ (2 * k) • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • hatZ M 1 μ) := by
        rw [nesting_H2_hatZMinus_even hM K2star μ k]
    -- 補題 2
    _ = ((-1 : ℂ) ^ k * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • hatZ M 1 μ := by
        rw [I_pow_even_route, scalar_multiple_is_associative_tensorPow]
    -- `n/2 + n/2 = n`
    _ = ((-1 : ℂ) ^ (2 * k) * (2 * K2star) ^ (2 * k)) • hatZ M 1 μ := by
        rw [← mul_assoc, ← pow_add, ← two_mul]
    -- `n` 偶数なら `(-1)^n = 1`
    _ = ((2 * K2star) ^ (2 * k)) • hatZ M 1 μ := by
        rw [pow_mul, neg_one_sq, one_pow, one_mul]

/-- **ノート (h2.z−) 奇数側**: `n = 2k+1` のとき `-i (2K_2^*)^{2k+1} hat(Y)_μ`。 -/
theorem conversion_H2_hatZMinus_odd (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (hatZ M 1 μ)
      = (-Complex.I * (2 * K2star) ^ (2 * k + 1)) • hatY M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (hatZ M 1 μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k + 1) (hatZ M 1 μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k + 1) • adPow (K2star • H2 M) (2 * k + 1) (hatZ M 1 μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h2.z−)
    _ = Complex.I ^ (2 * k + 1)
          • (((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • hatY M μ) := by
        rw [nesting_H2_hatZMinus_odd hM K2star μ k]
    -- 補題 2
    _ = (Complex.I * (-1 : ℂ) ^ k * ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)))
          • hatY M μ := by
        rw [I_pow_odd_route, scalar_multiple_is_associative_tensorPow]
    -- `(n-1)/2 + (n+1)/2 = n`
    _ = (Complex.I * (-1 : ℂ) ^ (2 * k + 1) * (2 * K2star) ^ (2 * k + 1)) • hatY M μ := by
        rw [← mul_assoc, mul_assoc Complex.I, ← pow_add, show k + (k + 1) = 2 * k + 1 by ring]
    -- `n` 奇数なら `(-1)^n = -1`
    _ = (-Complex.I * (2 * K2star) ^ (2 * k + 1)) • hatY M μ := by
        rw [pow_succ, pow_mul, neg_one_sq, one_pow, one_mul, mul_neg_one]

/-- **ノート (h2.y) 偶数側**: `n = 2k` のとき `(2K_2^*)^{2k} hat(Y)_μ`。 -/
theorem conversion_H2_hatY_even (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k) (hatY M μ)
      = ((2 * K2star) ^ (2 * k)) • hatY M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k) (hatY M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k) (hatY M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k) • adPow (K2star • H2 M) (2 * k) (hatY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h2.y)
    _ = Complex.I ^ (2 * k) • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • hatY M μ) := by
        rw [nesting_H2_hatY_even hM K2star μ k]
    -- 補題 2
    _ = ((-1 : ℂ) ^ k * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • hatY M μ := by
        rw [I_pow_even_route, scalar_multiple_is_associative_tensorPow]
    -- `n/2 + n/2 = n`
    _ = ((-1 : ℂ) ^ (2 * k) * (2 * K2star) ^ (2 * k)) • hatY M μ := by
        rw [← mul_assoc, ← pow_add, ← two_mul]
    -- `n` 偶数なら `(-1)^n = 1`
    _ = ((2 * K2star) ^ (2 * k)) • hatY M μ := by
        rw [pow_mul, neg_one_sq, one_pow, one_mul]

/-- **ノート (h2.y) 奇数側**: `n = 2k+1` のとき `i (2K_2^*)^{2k+1} hat(Z)_μ^{(-)}`。 -/
theorem conversion_H2_hatY_odd (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (hatY M μ)
      = (Complex.I * (2 * K2star) ^ (2 * k + 1)) • hatZ M 1 μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (hatY M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k + 1) (hatY M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k + 1) • adPow (K2star • H2 M) (2 * k + 1) (hatY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_Z` (h2.y)
    _ = Complex.I ^ (2 * k + 1)
          • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • hatZ M 1 μ) := by
        rw [nesting_H2_hatY_odd hM K2star μ k]
    -- 補題 2
    _ = (Complex.I * (-1 : ℂ) ^ k * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)))
          • hatZ M 1 μ := by
        rw [I_pow_odd_route, scalar_multiple_is_associative_tensorPow]
    -- `(n-1)/2 + (n-1)/2 = n-1`
    _ = (Complex.I * (-1 : ℂ) ^ (2 * k) * (2 * K2star) ^ (2 * k + 1)) • hatZ M 1 μ := by
        rw [← mul_assoc, mul_assoc Complex.I, ← pow_add, ← two_mul]
    -- `n` 奇数なら `(-1)^{n-1} = 1`
    _ = (Complex.I * (2 * K2star) ^ (2 * k + 1)) • hatZ M 1 μ := by
        rw [pow_mul, neg_one_sq, one_pow, mul_one]

end Ising2D
