/-
# 具体版: `check(Z), check(Y)` についての cosh / sinh の展開係数への変換

対応する人手証明のラベル: **`cosh_sinh_coefficient_conversion_for_check`**
（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の
`evensectorT_003_claim_coefficient_conversion`）

人手証明と 1 対 1 に対応する。必要十分版は準備（生成子のスカラー倍）について `Ising2D/NecSuf/IteratedCommutatorSmul.lean` の
`Ising2D.NecSuf.iterComm_smul_left`、代入する `nesting_of_commutator_of_H_and_check_Z` について
`Ising2D/NecSuf/NestedCommutatorTwoDim.lean` の `nested_z_even` / `nested_z_odd` / `nested_y_even` / `nested_y_odd` である。
具体版をそれらの特殊化として得る定理は `EigenvalueProblem/ReductionToATheta/ClaimCoefficientConversionFromNecSuf.lean` にある。

## 人手証明との対応

人手は準備（生成子のスカラー倍 `ad_{αX}^n = α^n ad_X^n`）と補題 2（`i^n` の偶奇）を用意し、
4 式それぞれで「生成子のスカラー倍 → `nesting_of_commutator_of_H_and_check_Z` の代入 → スカラーの整理 → 補題 2 → 符号の整理」
の鎖を書く。

| 人手 | Lean |
| --- | --- |
| 準備（生成子のスカラー倍）`(⋆)` の基底段階の 4 行と帰納段階の 6 行（基底段階は `scalar_multiple_by_one`、帰納段階は `commutator_of_scalar_multiples` を引く） | `adPow_smul_left` の `n = 0` の `calc` の 4 段（`one_smul_tensorPow`）と `n + 1` の `calc` の 6 段（`commutator_of_scalar_multiples_tensorPow`）。必要十分版 `NecSuf.iterComm_smul_left` は同じ段をたどる |
| 補題 2 の偶数・奇数の 2 行ずつ | `I_pow_even`・`I_pow_odd` |
| (h1.z)(h1.y)(h2.z)(h2.y) の鎖 | `conversion_*_even`・`conversion_*_odd` の `calc` |

右辺は `n` の偶奇で場合分けされているので、`n = 2k` と `n = 2k+1` を別の定理にする
（`(-1)^{n/2} = (-1)^k`、`(-1)^{(n-1)/2} = (-1)^k`、`(-1)^{(n+1)/2} = (-1)^{k+1}`）。
`calc` の最初の行は、人手が `[\tfrac{i}{2}K_1H_1^{(+)}, …]` と書く生成子を `α = i/2`、`X = K_1H_1^{(+)}` に
分ける書き直し（`((1/2)·i·K_1)H = (i/2)(K_1H)`）で、人手では記法の読み方に当たる（人手の行は無い）。
この段が使うスカラー倍の結合律も、本文の鎖の行と同じ具体版 `scalar_multiple_is_associative_tensorPow` で受ける。
人手の `2^{-n}` は `(2^n)^{-1}` と書く。
人手の `i/2` は `def_complex_quotient` の商 `i·2_ℂ^{-1}`（`z→i, w→2_ℂ`）で、Lean は `(1/2 : ℂ) * i` と書く。
Lean の `1/2 : ℂ` は同じ定義の商（`z→1_ℂ, w→2_ℂ`）で、`one_div` が定義に書いてある `1_ℂ/w = w^{-1}` に当たる。
人手の `i·2_ℂ^{-1}` と Lean の `2⁻¹·i` の並びの違いは、`half_I_pow` では冪を取った後の `mul_comm` で吸収する。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimNestedCommutator
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimCommutatorOfScalarMultiples
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne

namespace Ising2D

variable {M : ℕ}

/-! ## 準備（生成子のスカラー倍） -/

/-- **人手の準備（生成子のスカラー倍）** `(⋆)`: `ad_{αX}^m(W) = α^m ad_X^m(W)`（`m` についての帰納法）。
基底段階の 4 行と帰納段階の 6 行の鎖が、`calc` の段と 1 段ずつ対応する。 -/
theorem adPow_smul_left (α : ℂ) (X W : TensorPow M) :
    ∀ n : ℕ, adPow (α • X) n W = α ^ n • adPow X n W
  | 0 =>
    calc adPow (α • X) 0 W
        = W := adPow_zero _ _                                  -- `ad^0_X(W) = W`（`def_ad_X_matrix`）
      _ = (1 : ℂ) • W := (one_smul_tensorPow W).symm          -- `scalar_multiple_by_one`
      _ = α ^ 0 • W := by rw [pow_zero]                       -- 冪の約束 `x^0 := 1_ℂ`（`scalar_exp_is_limit_of_partial_sums`）
      _ = α ^ 0 • adPow X 0 W := by rw [adPow_zero]           -- `ad^0_X(W) = W`（`def_ad_X_matrix`）
  | n + 1 => by
    calc adPow (α • X) (n + 1) W
        -- `ad^{m+1}_X(W) = [X, ad^m_X(W)]` の再帰（`def_ad_X_matrix`）
        = (α • X) * adPow (α • X) n W - adPow (α • X) n W * (α • X) := adPow_succ _ _ _
      -- 帰納法の仮定
      _ = (α • X) * (α ^ n • adPow X n W) - (α ^ n • adPow X n W) * (α • X) := by
          rw [adPow_smul_left α X W n]
      -- `commutator_of_scalar_multiples` を `β = α^m`、`W → ad^m_X(W)` で
      _ = (α * α ^ n) • (X * adPow X n W - adPow X n W * X) :=
          commutator_of_scalar_multiples_tensorPow α (α ^ n) X (adPow X n W)
      -- `ℂ` の積の可換律（`complex_numbers_form_a_field`）
      _ = (α ^ n * α) • (X * adPow X n W - adPow X n W * X) := by
          rw [complex_numbers_form_a_field_mul_comm α (α ^ n)]
      -- 冪の約束 `x^{m+1} := x^m x`（`scalar_exp_is_limit_of_partial_sums`）
      _ = α ^ (n + 1) • (X * adPow X n W - adPow X n W * X) := by rw [← pow_succ]
      -- `ad^{m+1}_X(W) = [X, ad^m_X(W)]` の再帰（`def_ad_X_matrix`）
      _ = α ^ (n + 1) • adPow X (n + 1) W := by rw [adPow_succ]

/-! ## 補題 2（虚数単位の冪） -/

/-- **人手の補題 2 の偶数側**: `i^{2k} = (-1)^k`。 -/
theorem I_pow_even (k : ℕ) : Complex.I ^ (2 * k) = (-1 : ℂ) ^ k := by
  calc Complex.I ^ (2 * k)
      -- `n = 2(n/2)`
      = (Complex.I ^ 2) ^ k := pow_mul _ _ _
    -- `i^2 = -1`
    _ = (-1 : ℂ) ^ k := by rw [Complex.I_sq]

/-- **人手の補題 2 の奇数側**: `i^{2k+1} = i (-1)^k`。 -/
theorem I_pow_odd (k : ℕ) : Complex.I ^ (2 * k + 1) = Complex.I * (-1 : ℂ) ^ k := by
  calc Complex.I ^ (2 * k + 1)
      -- `n = 1 + 2((n-1)/2)`
      = Complex.I * (Complex.I ^ 2) ^ k := by rw [pow_succ', pow_mul]
    -- `i^2 = -1`
    _ = Complex.I * (-1 : ℂ) ^ k := by rw [Complex.I_sq]

/-! ## 人手 (h1.z)・(h1.y): `α = i/2`、`X = K_1 H_1^{(+)}` -/

/-- `(i/2)^n = i^n 2^{-n}`。 -/
theorem half_I_pow (n : ℕ) :
    ((1 / 2 : ℂ) * Complex.I) ^ n = Complex.I ^ n * ((2 : ℂ) ^ n)⁻¹ := by
  rw [mul_pow, one_div, inv_pow, mul_comm]

/-- `2^{-n} 2^n = 1`。 -/
theorem two_pow_inv_mul (n : ℕ) : ((2 : ℂ) ^ n)⁻¹ * (2 : ℂ) ^ n = 1 :=
  inv_mul_cancel₀ (pow_ne_zero n two_ne_zero)

/-- **人手 (h1.z) 偶数側**: `n = 2k` のとき `K_1^{2k} check(Z)_μ`（符号が消える）。 -/
theorem conversion_H1Plus_checkZ_even (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1plus M) (2 * k) (checkZ M μ)
      = (K1 ^ (2 * k)) • checkZ M μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1plus M) (2 * k) (checkZ M μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1plus M)) (2 * k) (checkZ M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k) • adPow (K1 • H1plus M) (2 * k) (checkZ M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h1.z)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • checkZ M μ) := by
        rw [nesting_H1Plus_checkZ_even hM K1 μ k]
    -- `(i/2)^n = i^n 2^{-n}`
    _ = (Complex.I ^ (2 * k) * ((2 : ℂ) ^ (2 * k))⁻¹)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • checkZ M μ) := by
        rw [half_I_pow]
    -- `(2K_1)^n = 2^n K_1^n`
    _ = (Complex.I ^ (2 * k) * ((2 : ℂ) ^ (2 * k))⁻¹)
          • (((-1 : ℂ) ^ k * ((2 : ℂ) ^ (2 * k) * K1 ^ (2 * k))) • checkZ M μ) := by
        rw [mul_pow]
    -- ℂ の分配律・交換律
    _ = (Complex.I ^ (2 * k) * (((2 : ℂ) ^ (2 * k))⁻¹ * (2 : ℂ) ^ (2 * k))
          * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • checkZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        ring
    -- `2^{-n} 2^n = 1`
    _ = (Complex.I ^ (2 * k) * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • checkZ M μ := by
        rw [two_pow_inv_mul, mul_one]
    -- 補題 2
    _ = ((-1 : ℂ) ^ k * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • checkZ M μ := by
        rw [I_pow_even]
    -- `n/2 + n/2 = n`
    _ = ((-1 : ℂ) ^ (2 * k) * K1 ^ (2 * k)) • checkZ M μ := by
        rw [← pow_add, ← two_mul]
    -- `n` 偶数なら `(-1)^n = 1`
    _ = (K1 ^ (2 * k)) • checkZ M μ := by
        rw [pow_mul, neg_one_sq, one_pow, one_mul]

/-- **人手 (h1.z) 奇数側**: `n = 2k+1` のとき `i K_1^{2k+1} e^{-iθ~_μ} check(Y)_μ`。 -/
theorem conversion_H1Plus_checkZ_odd (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1plus M) (2 * k + 1) (checkZ M μ)
      = (Complex.I * K1 ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1plus M) (2 * k + 1) (checkZ M μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1plus M)) (2 * k + 1) (checkZ M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • adPow (K1 • H1plus M) (2 * k + 1) (checkZ M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h1.z)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ) := by
        rw [nesting_H1Plus_checkZ_odd hM K1 μ k]
    -- `(i/2)^n = i^n 2^{-n}`
    _ = (Complex.I ^ (2 * k + 1) * ((2 : ℂ) ^ (2 * k + 1))⁻¹)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ) := by
        rw [half_I_pow]
    -- `(2K_1)^n = 2^n K_1^n`
    _ = (Complex.I ^ (2 * k + 1) * ((2 : ℂ) ^ (2 * k + 1))⁻¹)
          • (((-1 : ℂ) ^ k * ((2 : ℂ) ^ (2 * k + 1) * K1 ^ (2 * k + 1)) * checkPhase M 1 μ)
            • checkY M μ) := by
        rw [mul_pow]
    -- ℂ の分配律・交換律
    _ = (Complex.I ^ (2 * k + 1) * (((2 : ℂ) ^ (2 * k + 1))⁻¹ * (2 : ℂ) ^ (2 * k + 1))
          * (-1 : ℂ) ^ k * K1 ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        ring
    -- `2^{-n} 2^n = 1`
    _ = (Complex.I ^ (2 * k + 1) * (-1 : ℂ) ^ k * K1 ^ (2 * k + 1) * checkPhase M 1 μ)
          • checkY M μ := by
        rw [two_pow_inv_mul, mul_one]
    -- 補題 2
    _ = (Complex.I * (-1 : ℂ) ^ k * (-1 : ℂ) ^ k * K1 ^ (2 * k + 1) * checkPhase M 1 μ)
          • checkY M μ := by
        rw [I_pow_odd]
    -- `(n-1)/2 + (n-1)/2 = n-1`
    _ = (Complex.I * (-1 : ℂ) ^ (2 * k) * K1 ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ := by
        rw [mul_assoc Complex.I, ← pow_add, ← two_mul]
    -- `n` 奇数なら `(-1)^{n-1} = 1`
    _ = (Complex.I * K1 ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ := by
        rw [pow_mul, neg_one_sq, one_pow, mul_one]

/-- **人手 (h1.y) 偶数側**: `n = 2k` のとき `K_1^{2k} check(Y)_μ`。 -/
theorem conversion_H1Plus_checkY_even (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1plus M) (2 * k) (checkY M μ)
      = (K1 ^ (2 * k)) • checkY M μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1plus M) (2 * k) (checkY M μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1plus M)) (2 * k) (checkY M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k) • adPow (K1 • H1plus M) (2 * k) (checkY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h1.y)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • checkY M μ) := by
        rw [nesting_H1Plus_checkY_even hM K1 μ k]
    -- `(i/2)^n = i^n 2^{-n}`
    _ = (Complex.I ^ (2 * k) * ((2 : ℂ) ^ (2 * k))⁻¹)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • checkY M μ) := by
        rw [half_I_pow]
    -- `(2K_1)^n = 2^n K_1^n`
    _ = (Complex.I ^ (2 * k) * ((2 : ℂ) ^ (2 * k))⁻¹)
          • (((-1 : ℂ) ^ k * ((2 : ℂ) ^ (2 * k) * K1 ^ (2 * k))) • checkY M μ) := by
        rw [mul_pow]
    -- ℂ の分配律・交換律
    _ = (Complex.I ^ (2 * k) * (((2 : ℂ) ^ (2 * k))⁻¹ * (2 : ℂ) ^ (2 * k))
          * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • checkY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        ring
    -- `2^{-n} 2^n = 1`
    _ = (Complex.I ^ (2 * k) * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • checkY M μ := by
        rw [two_pow_inv_mul, mul_one]
    -- 補題 2
    _ = ((-1 : ℂ) ^ k * (-1 : ℂ) ^ k * K1 ^ (2 * k)) • checkY M μ := by
        rw [I_pow_even]
    -- `n/2 + n/2 = n`
    _ = ((-1 : ℂ) ^ (2 * k) * K1 ^ (2 * k)) • checkY M μ := by
        rw [← pow_add, ← two_mul]
    -- `n` 偶数なら `(-1)^n = 1`
    _ = (K1 ^ (2 * k)) • checkY M μ := by
        rw [pow_mul, neg_one_sq, one_pow, one_mul]

/-- **人手 (h1.y) 奇数側**: `n = 2k+1` のとき `-i K_1^{2k+1} e^{iθ~_μ} check(Z)_μ`。 -/
theorem conversion_H1Plus_checkY_odd (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1plus M) (2 * k + 1) (checkY M μ)
      = (-Complex.I * K1 ^ (2 * k + 1) * checkPhase M (-1) μ) • checkZ M μ := by
  calc adPow (((1 / 2 : ℂ) * Complex.I * K1) • H1plus M) (2 * k + 1) (checkY M μ)
      = adPow (((1 / 2 : ℂ) * Complex.I) • (K1 • H1plus M)) (2 * k + 1) (checkY M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • adPow (K1 • H1plus M) (2 * k + 1) (checkY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h1.y)
    _ = ((1 / 2 : ℂ) * Complex.I) ^ (2 * k + 1)
          • (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * checkPhase M (-1) μ)
            • checkZ M μ) := by
        rw [nesting_H1Plus_checkY_odd hM K1 μ k]
    -- `(i/2)^n = i^n 2^{-n}`
    _ = (Complex.I ^ (2 * k + 1) * ((2 : ℂ) ^ (2 * k + 1))⁻¹)
          • (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * checkPhase M (-1) μ)
            • checkZ M μ) := by
        rw [half_I_pow]
    -- `(2K_1)^n = 2^n K_1^n`
    _ = (Complex.I ^ (2 * k + 1) * ((2 : ℂ) ^ (2 * k + 1))⁻¹)
          • (((-1 : ℂ) ^ (k + 1) * ((2 : ℂ) ^ (2 * k + 1) * K1 ^ (2 * k + 1))
              * checkPhase M (-1) μ) • checkZ M μ) := by
        rw [mul_pow]
    -- ℂ の分配律・交換律
    _ = (Complex.I ^ (2 * k + 1) * (((2 : ℂ) ^ (2 * k + 1))⁻¹ * (2 : ℂ) ^ (2 * k + 1))
          * (-1 : ℂ) ^ (k + 1) * K1 ^ (2 * k + 1) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        ring
    -- `2^{-n} 2^n = 1`
    _ = (Complex.I ^ (2 * k + 1) * (-1 : ℂ) ^ (k + 1) * K1 ^ (2 * k + 1) * checkPhase M (-1) μ)
          • checkZ M μ := by
        rw [two_pow_inv_mul, mul_one]
    -- 補題 2
    _ = (Complex.I * (-1 : ℂ) ^ k * (-1 : ℂ) ^ (k + 1) * K1 ^ (2 * k + 1)
          * checkPhase M (-1) μ) • checkZ M μ := by
        rw [I_pow_odd]
    -- `(n-1)/2 + (n+1)/2 = n`
    _ = (Complex.I * (-1 : ℂ) ^ (2 * k + 1) * K1 ^ (2 * k + 1) * checkPhase M (-1) μ)
          • checkZ M μ := by
        rw [mul_assoc Complex.I, ← pow_add, show k + (k + 1) = 2 * k + 1 by ring]
    -- `n` 奇数なら `(-1)^n = -1`
    _ = (-Complex.I * K1 ^ (2 * k + 1) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [pow_succ, pow_mul, neg_one_sq, one_pow, one_mul, mul_neg_one]

/-! ## 人手 (h2.z)・(h2.y): `α = i`、`X = K_2^* H_2`（`2` の冪は現れない） -/

/-- **人手 (h2.z) 偶数側**: `n = 2k` のとき `(2K_2^*)^{2k} check(Z)_μ`。 -/
theorem conversion_H2_checkZ_even (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k) (checkZ M μ)
      = ((2 * K2star) ^ (2 * k)) • checkZ M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k) (checkZ M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k) (checkZ M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k) • adPow (K2star • H2 M) (2 * k) (checkZ M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h2.z)
    _ = Complex.I ^ (2 * k) • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • checkZ M μ) := by
        rw [nesting_H2_checkZ_even K2star μ k]
    -- 補題 2
    _ = ((-1 : ℂ) ^ k * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • checkZ M μ := by
        rw [I_pow_even, scalar_multiple_is_associative_tensorPow]
    -- `n/2 + n/2 = n`
    _ = ((-1 : ℂ) ^ (2 * k) * (2 * K2star) ^ (2 * k)) • checkZ M μ := by
        rw [← mul_assoc, ← pow_add, ← two_mul]
    -- `n` 偶数なら `(-1)^n = 1`
    _ = ((2 * K2star) ^ (2 * k)) • checkZ M μ := by
        rw [pow_mul, neg_one_sq, one_pow, one_mul]

/-- **人手 (h2.z) 奇数側**: `n = 2k+1` のとき `-i (2K_2^*)^{2k+1} check(Y)_μ`。 -/
theorem conversion_H2_checkZ_odd (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (checkZ M μ)
      = (-Complex.I * (2 * K2star) ^ (2 * k + 1)) • checkY M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (checkZ M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k + 1) (checkZ M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k + 1) • adPow (K2star • H2 M) (2 * k + 1) (checkZ M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h2.z)
    _ = Complex.I ^ (2 * k + 1)
          • (((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • checkY M μ) := by
        rw [nesting_H2_checkZ_odd K2star μ k]
    -- 補題 2
    _ = (Complex.I * (-1 : ℂ) ^ k * ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)))
          • checkY M μ := by
        rw [I_pow_odd, scalar_multiple_is_associative_tensorPow]
    -- `(n-1)/2 + (n+1)/2 = n`
    _ = (Complex.I * (-1 : ℂ) ^ (2 * k + 1) * (2 * K2star) ^ (2 * k + 1)) • checkY M μ := by
        rw [← mul_assoc, mul_assoc Complex.I, ← pow_add, show k + (k + 1) = 2 * k + 1 by ring]
    -- `n` 奇数なら `(-1)^n = -1`
    _ = (-Complex.I * (2 * K2star) ^ (2 * k + 1)) • checkY M μ := by
        rw [pow_succ, pow_mul, neg_one_sq, one_pow, one_mul, mul_neg_one]

/-- **人手 (h2.y) 偶数側**: `n = 2k` のとき `(2K_2^*)^{2k} check(Y)_μ`。 -/
theorem conversion_H2_checkY_even (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k) (checkY M μ)
      = ((2 * K2star) ^ (2 * k)) • checkY M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k) (checkY M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k) (checkY M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k) • adPow (K2star • H2 M) (2 * k) (checkY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h2.y)
    _ = Complex.I ^ (2 * k) • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • checkY M μ) := by
        rw [nesting_H2_checkY_even K2star μ k]
    -- 補題 2
    _ = ((-1 : ℂ) ^ k * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • checkY M μ := by
        rw [I_pow_even, scalar_multiple_is_associative_tensorPow]
    -- `n/2 + n/2 = n`
    _ = ((-1 : ℂ) ^ (2 * k) * (2 * K2star) ^ (2 * k)) • checkY M μ := by
        rw [← mul_assoc, ← pow_add, ← two_mul]
    -- `n` 偶数なら `(-1)^n = 1`
    _ = ((2 * K2star) ^ (2 * k)) • checkY M μ := by
        rw [pow_mul, neg_one_sq, one_pow, one_mul]

/-- **人手 (h2.y) 奇数側**: `n = 2k+1` のとき `i (2K_2^*)^{2k+1} check(Z)_μ`。 -/
theorem conversion_H2_checkY_odd (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (checkY M μ)
      = (Complex.I * (2 * K2star) ^ (2 * k + 1)) • checkZ M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k + 1) (checkY M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k + 1) (checkY M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k + 1) • adPow (K2star • H2 M) (2 * k + 1) (checkY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h2.y)
    _ = Complex.I ^ (2 * k + 1)
          • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • checkZ M μ) := by
        rw [nesting_H2_checkY_odd K2star μ k]
    -- 補題 2
    _ = (Complex.I * (-1 : ℂ) ^ k * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)))
          • checkZ M μ := by
        rw [I_pow_odd, scalar_multiple_is_associative_tensorPow]
    -- `(n-1)/2 + (n-1)/2 = n-1`
    _ = (Complex.I * (-1 : ℂ) ^ (2 * k) * (2 * K2star) ^ (2 * k + 1)) • checkZ M μ := by
        rw [← mul_assoc, mul_assoc Complex.I, ← pow_add, ← two_mul]
    -- `n` 奇数なら `(-1)^{n-1} = 1`
    _ = (Complex.I * (2 * K2star) ^ (2 * k + 1)) • checkZ M μ := by
        rw [pow_mul, neg_one_sq, one_pow, mul_one]

end Ising2D
