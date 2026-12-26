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

人手は生成子のスカラー倍 `(⋆)`、係数の冪 `(†)`、虚数単位の冪 `(‡)` を用意する。
四つの式は、生成子のスカラー倍、入れ子交換子の代入、係数の冪、虚数単位の冪の順に示す。

| 人手 | Lean |
| --- | --- |
| 準備（生成子のスカラー倍）`(⋆)` の基底段階の 4 行と帰納段階の 6 行（基底段階は `scalar_multiple_by_one`、帰納段階は `commutator_of_scalar_multiples` を引く） | `adPow_smul_left` の `n = 0` の `calc` の 4 段（`one_smul_tensorPow`）と `n + 1` の `calc` の 6 段（`commutator_of_scalar_multiples_tensorPow`）。必要十分版 `NecSuf.iterComm_smul_left` は同じ段をたどる |
| 係数の冪 `(†)` の基底段階と帰納段階 | `coefficient_power_induction` |
| 虚数単位の冪 `(‡)` の基底段階と帰納段階 | `imaginary_even_power_induction` |
| (h1.z)(h1.y)(h2.z)(h2.y) の鎖 | `conversion_*_even`・`conversion_*_odd` の `calc` |

右辺は `n` の偶奇で場合分けされているので、`n = 2k` と `n = 2k+1` を別の定理にする
（`(-1)^{n/2} = (-1)^k`、`(-1)^{(n-1)/2} = (-1)^k`、`(-1)^{(n+1)/2} = (-1)^{k+1}`）。
`calc` の最初の行は、人手が `[\tfrac{i}{2}K_1H_1^{(+)}, …]` と書く生成子を `α = i/2`、`X = K_1H_1^{(+)}` に
分ける書き直し（`((1/2)·i·K_1)H = (i/2)(K_1H)`）で、人手では記法の読み方に当たる（人手の行は無い）。
この段が使うスカラー倍の結合律も、本文の鎖の行と同じ具体版 `scalar_multiple_is_associative_tensorPow` で受ける。
人手の `i/2` は `def_complex_quotient` の商 `i·2_ℂ^{-1}`（`z→i, w→2_ℂ`）で、Lean でも `Complex.I / 2` と書く。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimNestedCommutator
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimCommutatorOfScalarMultiples
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationTimesNegationIsProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesInverseOfTwoIIsInverseOfTwoInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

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
      _ = α ^ 0 • W := by rw [(complex_pow_zero_and_succ α).1] -- 冪の約束 `x^0 := 1_ℂ`（`def_power_of_complex_number`）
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
      -- 冪の約束 `x^{m+1} := x^m x`（`def_power_of_complex_number`）
      _ = α ^ (n + 1) • (X * adPow X n W - adPow X n W * X) := by
          rw [← (complex_pow_zero_and_succ α).2 n]
      -- `ad^{m+1}_X(W) = [X, ad^m_X(W)]` の再帰（`def_ad_X_matrix`）
      _ = α ^ (n + 1) • adPow X (n + 1) W := by rw [adPow_succ]

/-! ## 係数の冪の準備 -/

/-- 人手の準備 (†): `(i/2)^m (2k)^m = i^m k^m`。冪の再帰で示す。 -/
theorem coefficient_power_induction (k : ℂ) : ∀ m : ℕ,
    ((Complex.I / 2) ^ m) * (2 * k) ^ m = Complex.I ^ m * k ^ m
  | 0 => by
      rw [(complex_pow_zero_and_succ (Complex.I / 2)).1,
        (complex_pow_zero_and_succ (2 * k)).1,
        (complex_pow_zero_and_succ Complex.I).1,
        (complex_pow_zero_and_succ k).1]
  | m + 1 => by
    calc
      ((Complex.I / 2) ^ (m + 1)) * (2 * k) ^ (m + 1)
          = ((Complex.I / 2) ^ m * (Complex.I / 2)) *
              ((2 * k) ^ m * (2 * k)) := by
                rw [(complex_pow_zero_and_succ (Complex.I / 2)).2,
                  (complex_pow_zero_and_succ (2 * k)).2]
      _ = (((Complex.I / 2) ^ m) * (2 * k) ^ m) *
            ((Complex.I / 2) * (2 * k)) := by complex_by_components
      _ = (Complex.I ^ m * k ^ m) * ((Complex.I / 2) * (2 * k)) := by
            rw [coefficient_power_induction k m]
      _ = (Complex.I ^ m * k ^ m) *
            ((Complex.I * (2 : ℂ)⁻¹) * ((2 : ℂ) * k)) := by
              rw [complex_div_eq_mul_inv Complex.I 2 complex_two_ne_zero_by_re]
      _ = (Complex.I ^ m * k ^ m) *
            ((Complex.I * ((2 : ℂ)⁻¹ * (2 : ℂ))) * k) := by complex_by_components
      _ = (Complex.I ^ m * k ^ m) * ((Complex.I * 1) * k) := by
              have htwo : (2 : ℂ) = (⟨2, 0⟩ : ℂ) := by
                rw [complex_two_eq_ofReal_two, complex_ofReal_eq_mk]
              have hne : (⟨2, 0⟩ : ℂ) ≠ 0 := by
                intro h
                have hre := congrArg Complex.re h
                norm_num at hre
              have hinv : (2 : ℂ)⁻¹ * 2 = 1 :=
                calc
                  (2 : ℂ)⁻¹ * 2 = (⟨2, 0⟩ : ℂ)⁻¹ * ⟨2, 0⟩ := by rw [htwo]
                  _ = (⟨(2 : ℝ) / (2 ^ 2 + 0 ^ 2),
                         -(0 : ℝ) / (2 ^ 2 + 0 ^ 2)⟩ : ℂ) * ⟨2, 0⟩ := by
                         rw [multiplicative_group_of_cc_chain_inv_eq 2 0 hne]
                  _ = 1 := (multiplicative_group_of_cc_chain_inverse 2 0 hne).2.1
              rw [hinv]
      _ = (Complex.I ^ m * k ^ m) * (Complex.I * k) := by complex_by_components
      _ = (Complex.I ^ m * Complex.I) * (k ^ m * k) := by complex_by_components
      _ = Complex.I ^ (m + 1) * k ^ (m + 1) := by
            rw [(complex_pow_zero_and_succ Complex.I).2,
              (complex_pow_zero_and_succ k).2]

/-- `-1_ℂ = (-1_ℝ, 0_ℝ)`。第 2 成分は `real_negation_of_zero_is_zero`。 -/
private theorem complex_negative_one_eq_mk : (-1 : ℂ) = ⟨(-1 : ℝ), 0⟩ :=
  Complex.ext rfl real_negation_of_zero_is_zero

/-- 人手の準備での `i i = -1` を複素数の二成分の積で確かめる。 -/
private theorem imaginary_unit_mul_self : Complex.I * Complex.I = (-1 : ℂ) := by
  calc
    Complex.I * Complex.I = (⟨0, 1⟩ : ℂ) * ⟨0, 1⟩ := by rw [complex_I_eq_mk]
    _ = (⟨(0 : ℝ) * 0 - 1 * 1, 0 * 1 + 1 * 0⟩ : ℂ) := complex_mk_mul_mk 0 1 0 1
    _ = (⟨(-1 : ℝ), 0⟩ : ℂ) := by congr 1 <;> norm_num
    _ = (-1 : ℂ) := complex_negative_one_eq_mk.symm

/-- 人手の準備での `(-1_ℂ)(-1_ℂ) = 1_ℂ` の成分計算。 -/
private theorem complex_negative_one_mul_self : (-1 : ℂ) * (-1 : ℂ) = 1 := by
  calc
    (-1 : ℂ) * (-1 : ℂ)
        = (⟨(-1 : ℝ), 0⟩ : ℂ) * ⟨(-1 : ℝ), 0⟩ := by
          rw [complex_negative_one_eq_mk]
    _ = (⟨(-1 : ℝ) * (-1) - 0 * 0, (-1) * 0 + 0 * (-1)⟩ : ℂ) :=
          complex_mk_mul_mk (-1) 0 (-1) 0
    _ = (⟨(1 : ℝ) * 1 - 0 * 0, (-1) * 0 + 0 * (-1)⟩ : ℂ) := by
          rw [real_negation_times_negation_is_product 1 1]
    _ = (⟨(1 : ℝ) - 0 * 0, (-1) * 0 + 0 * (-1)⟩ : ℂ) := by rw [one_mul]
    _ = (⟨(1 : ℝ) - 0, (-1) * 0 + 0 * (-1)⟩ : ℂ) := by
          rw [real_times_zero_is_zero 0]
    _ = (⟨(1 : ℝ), (-1) * 0 + 0 * (-1)⟩ : ℂ) := by
          rw [real_minus_zero_is_self 1]
    _ = (⟨(1 : ℝ), 0 + 0 * (-1)⟩ : ℂ) := by
          rw [real_times_zero_is_zero (-1)]
    _ = (⟨(1 : ℝ), 0 + 0⟩ : ℂ) := by
          rw [real_zero_times_is_zero (-1)]
    _ = (⟨(1 : ℝ), 0⟩ : ℂ) := by rw [add_zero]
    _ = 1 := by rw [complex_one_eq_ofReal_one, complex_ofReal_eq_mk]

/-- 人手の準備 (‡): `i^(2l) (-1)^l = 1`。`i² = -1` と `(-1)² = 1` を使う帰納法。 -/
theorem imaginary_even_power_induction : ∀ l : ℕ,
    Complex.I ^ (2 * l) * (-1 : ℂ) ^ l = 1
  | 0 => by
      simp only [Nat.mul_zero]
      rw [(complex_pow_zero_and_succ Complex.I).1,
        (complex_pow_zero_and_succ (-1 : ℂ)).1]
      complex_by_components
  | l + 1 => by
    calc
      Complex.I ^ (2 * (l + 1)) * (-1 : ℂ) ^ (l + 1)
          = Complex.I ^ ((2 * l + 1) + 1) * (-1 : ℂ) ^ (l + 1) := by
              rw [show 2 * (l + 1) = (2 * l + 1) + 1 by omega]
      _ = ((Complex.I ^ (2 * l) * Complex.I) * Complex.I) *
            ((-1 : ℂ) ^ l * (-1)) := by
              rw [(complex_pow_zero_and_succ Complex.I).2,
                (complex_pow_zero_and_succ Complex.I).2,
                (complex_pow_zero_and_succ (-1 : ℂ)).2]
      _ = (Complex.I ^ (2 * l) * (-1 : ℂ) ^ l) *
            ((Complex.I * Complex.I) * (-1 : ℂ)) := by complex_by_components
      _ = 1 * ((Complex.I * Complex.I) * (-1 : ℂ)) := by
            rw [imaginary_even_power_induction l]
      _ = 1 * ((-1 : ℂ) * (-1 : ℂ)) := by rw [imaginary_unit_mul_self]
      _ = 1 * 1 := by rw [complex_negative_one_mul_self]
      _ = 1 := by complex_by_components

/-! ## 人手 (h1.z)・(h1.y): `α = i/2`、`X = K_1 H_1^{(+)}` -/

/-- **人手 (h1.z) 偶数側**: `n = 2k` のとき `K_1^{2k} check(Z)_μ`（符号が消える）。 -/
theorem conversion_H1Plus_checkZ_even (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I / 2 * K1) • H1plus M) (2 * k) (checkZ M μ)
      = (K1 ^ (2 * k)) • checkZ M μ := by
  calc adPow ((Complex.I / 2 * K1) • H1plus M) (2 * k) (checkZ M μ)
      = adPow ((Complex.I / 2) • (K1 • H1plus M)) (2 * k) (checkZ M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = (Complex.I / 2) ^ (2 * k) • adPow (K1 • H1plus M) (2 * k) (checkZ M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h1.z)
    _ = (Complex.I / 2) ^ (2 * k)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • checkZ M μ) := by
        rw [nesting_H1Plus_checkZ_even hM K1 μ k]
    -- 積をまとめ、準備 (†) を当てる。
    _ = (((Complex.I / 2) ^ (2 * k) * (2 * K1) ^ (2 * k)) *
          ((-1 : ℂ) ^ k)) • checkZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        complex_by_components
    _ = ((Complex.I ^ (2 * k) * K1 ^ (2 * k)) * (-1 : ℂ) ^ k) • checkZ M μ := by
        rw [coefficient_power_induction]
    -- 準備 (‡) と単位元。
    _ = ((Complex.I ^ (2 * k) * (-1 : ℂ) ^ k) * K1 ^ (2 * k)) • checkZ M μ := by
        congr 1
        complex_by_components
    _ = (K1 ^ (2 * k)) • checkZ M μ := by rw [imaginary_even_power_induction, complex_numbers_form_a_field_one_mul]

/-- **人手 (h1.z) 奇数側**: `n = 2k+1` のとき `i K_1^{2k+1} e^{-iθ~_μ} check(Y)_μ`。 -/
theorem conversion_H1Plus_checkZ_odd (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I / 2 * K1) • H1plus M) (2 * k + 1) (checkZ M μ)
      = (Complex.I * K1 ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ := by
  calc adPow ((Complex.I / 2 * K1) • H1plus M) (2 * k + 1) (checkZ M μ)
      = adPow ((Complex.I / 2) • (K1 • H1plus M)) (2 * k + 1) (checkZ M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = (Complex.I / 2) ^ (2 * k + 1)
          • adPow (K1 • H1plus M) (2 * k + 1) (checkZ M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h1.z)
    _ = (Complex.I / 2) ^ (2 * k + 1)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ) := by
        rw [nesting_H1Plus_checkZ_odd hM K1 μ k]
    -- 積をまとめ、準備 (†) を当てる。
    _ = (((Complex.I / 2) ^ (2 * k + 1) * (2 * K1) ^ (2 * k + 1)) *
          ((-1 : ℂ) ^ k * checkPhase M 1 μ)) • checkY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        complex_by_components
    _ = ((Complex.I ^ (2 * k + 1) * K1 ^ (2 * k + 1)) *
          ((-1 : ℂ) ^ k * checkPhase M 1 μ)) • checkY M μ := by
        rw [coefficient_power_induction]
    -- 冪の再帰と準備 (‡)。
    _ = (((Complex.I ^ (2 * k) * Complex.I) * K1 ^ (2 * k + 1)) *
          ((-1 : ℂ) ^ k * checkPhase M 1 μ)) • checkY M μ := by
        rw [(complex_pow_zero_and_succ Complex.I).2]
    _ = ((Complex.I ^ (2 * k) * (-1 : ℂ) ^ k) *
          (Complex.I * K1 ^ (2 * k + 1) * checkPhase M 1 μ)) • checkY M μ := by
        congr 1
        complex_by_components
    _ = (Complex.I * K1 ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ := by
        rw [imaginary_even_power_induction, complex_numbers_form_a_field_one_mul]

/-- **人手 (h1.y) 偶数側**: `n = 2k` のとき `K_1^{2k} check(Y)_μ`。 -/
theorem conversion_H1Plus_checkY_even (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I / 2 * K1) • H1plus M) (2 * k) (checkY M μ)
      = (K1 ^ (2 * k)) • checkY M μ := by
  calc adPow ((Complex.I / 2 * K1) • H1plus M) (2 * k) (checkY M μ)
      = adPow ((Complex.I / 2) • (K1 • H1plus M)) (2 * k) (checkY M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = (Complex.I / 2) ^ (2 * k) • adPow (K1 • H1plus M) (2 * k) (checkY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h1.y)
    _ = (Complex.I / 2) ^ (2 * k)
          • (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • checkY M μ) := by
        rw [nesting_H1Plus_checkY_even hM K1 μ k]
    -- 積をまとめ、準備 (†) を当てる。
    _ = (((Complex.I / 2) ^ (2 * k) * (2 * K1) ^ (2 * k)) *
          ((-1 : ℂ) ^ k)) • checkY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        complex_by_components
    _ = ((Complex.I ^ (2 * k) * K1 ^ (2 * k)) * (-1 : ℂ) ^ k) • checkY M μ := by
        rw [coefficient_power_induction]
    -- 準備 (‡) と単位元。
    _ = ((Complex.I ^ (2 * k) * (-1 : ℂ) ^ k) * K1 ^ (2 * k)) • checkY M μ := by
        congr 1
        complex_by_components
    _ = (K1 ^ (2 * k)) • checkY M μ := by rw [imaginary_even_power_induction, complex_numbers_form_a_field_one_mul]

/-- **人手 (h1.y) 奇数側**: `n = 2k+1` のとき `-i K_1^{2k+1} e^{iθ~_μ} check(Z)_μ`。 -/
theorem conversion_H1Plus_checkY_odd (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I / 2 * K1) • H1plus M) (2 * k + 1) (checkY M μ)
      = (-Complex.I * K1 ^ (2 * k + 1) * checkPhase M (-1) μ) • checkZ M μ := by
  calc adPow ((Complex.I / 2 * K1) • H1plus M) (2 * k + 1) (checkY M μ)
      = adPow ((Complex.I / 2) • (K1 • H1plus M)) (2 * k + 1) (checkY M μ) := by
        rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = (Complex.I / 2) ^ (2 * k + 1)
          • adPow (K1 • H1plus M) (2 * k + 1) (checkY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h1.y)
    _ = (Complex.I / 2) ^ (2 * k + 1)
          • (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * checkPhase M (-1) μ)
            • checkZ M μ) := by
        rw [nesting_H1Plus_checkY_odd hM K1 μ k]
    -- 積をまとめ、準備 (†) を当てる。
    _ = (((Complex.I / 2) ^ (2 * k + 1) * (2 * K1) ^ (2 * k + 1)) *
          ((-1 : ℂ) ^ (k + 1) * checkPhase M (-1) μ)) • checkZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        complex_by_components
    _ = ((Complex.I ^ (2 * k + 1) * K1 ^ (2 * k + 1)) *
          ((-1 : ℂ) ^ (k + 1) * checkPhase M (-1) μ)) • checkZ M μ := by
        rw [coefficient_power_induction]
    -- 二つの冪の再帰と準備 (‡)。
    _ = (((Complex.I ^ (2 * k) * Complex.I) * K1 ^ (2 * k + 1)) *
          (((-1 : ℂ) ^ k * (-1)) * checkPhase M (-1) μ)) • checkZ M μ := by
        rw [(complex_pow_zero_and_succ Complex.I).2,
          (complex_pow_zero_and_succ (-1 : ℂ)).2 k]
    _ = ((Complex.I ^ (2 * k) * (-1 : ℂ) ^ k) *
          (-Complex.I * K1 ^ (2 * k + 1) * checkPhase M (-1) μ)) • checkZ M μ := by
        congr 1
        complex_by_components
    _ = (-Complex.I * K1 ^ (2 * k + 1) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [imaginary_even_power_induction, complex_numbers_form_a_field_one_mul]

/-! ## 人手 (h2.z)・(h2.y): `α = i`、`X = K_2^* H_2`（`2` の冪は現れない） -/

/-- **人手 (h2.z) 偶数側**: `n = 2k` のとき `(2K_2^*)^{2k} check(Z)_μ`。 -/
theorem conversion_H2_checkZ_even (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k) (checkZ M μ)
      = ((2 * K2star) ^ (2 * k)) • checkZ M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k) (checkZ M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k) (checkZ M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k) • adPow (K2star • H2 M) (2 * k) (checkZ M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h2.z)
    _ = Complex.I ^ (2 * k) • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • checkZ M μ) := by
        rw [nesting_H2_checkZ_even hM K2star μ k]
    -- 準備 (‡) を当てる。
    _ = ((Complex.I ^ (2 * k) * (-1 : ℂ) ^ k) *
          (2 * K2star) ^ (2 * k)) • checkZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        complex_by_components
    _ = ((2 * K2star) ^ (2 * k)) • checkZ M μ := by
        rw [imaginary_even_power_induction, complex_numbers_form_a_field_one_mul]

/-- **人手 (h2.z) 奇数側**: `n = 2k+1` のとき `-i (2K_2^*)^{2k+1} check(Y)_μ`。 -/
theorem conversion_H2_checkZ_odd (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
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
        rw [nesting_H2_checkZ_odd hM K2star μ k]
    -- 二つの冪の再帰と準備 (‡)。
    _ = ((Complex.I ^ (2 * k) * Complex.I) •
          (((-1 : ℂ) ^ k * (-1) * (2 * K2star) ^ (2 * k + 1)) • checkY M μ)) := by
        rw [(complex_pow_zero_and_succ Complex.I).2,
          (complex_pow_zero_and_succ (-1 : ℂ)).2 k]
    _ = ((Complex.I ^ (2 * k) * (-1 : ℂ) ^ k) *
          (-Complex.I * (2 * K2star) ^ (2 * k + 1))) • checkY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        complex_by_components
    _ = (-Complex.I * (2 * K2star) ^ (2 * k + 1)) • checkY M μ := by
        rw [imaginary_even_power_induction, complex_numbers_form_a_field_one_mul]

/-- **人手 (h2.y) 偶数側**: `n = 2k` のとき `(2K_2^*)^{2k} check(Y)_μ`。 -/
theorem conversion_H2_checkY_even (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow ((Complex.I * K2star) • H2 M) (2 * k) (checkY M μ)
      = ((2 * K2star) ^ (2 * k)) • checkY M μ := by
  calc adPow ((Complex.I * K2star) • H2 M) (2 * k) (checkY M μ)
      = adPow (Complex.I • (K2star • H2 M)) (2 * k) (checkY M μ) := by rw [scalar_multiple_is_associative_tensorPow]
    -- 準備（生成子のスカラー倍）
    _ = Complex.I ^ (2 * k) • adPow (K2star • H2 M) (2 * k) (checkY M μ) :=
        adPow_smul_left _ _ _ _
    -- `nesting_of_commutator_of_H_and_check_Z` (h2.y)
    _ = Complex.I ^ (2 * k) • (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • checkY M μ) := by
        rw [nesting_H2_checkY_even hM K2star μ k]
    -- 準備 (‡) を当てる。
    _ = ((Complex.I ^ (2 * k) * (-1 : ℂ) ^ k) *
          (2 * K2star) ^ (2 * k)) • checkY M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        complex_by_components
    _ = ((2 * K2star) ^ (2 * k)) • checkY M μ := by
        rw [imaginary_even_power_induction, complex_numbers_form_a_field_one_mul]

/-- **人手 (h2.y) 奇数側**: `n = 2k+1` のとき `i (2K_2^*)^{2k+1} check(Z)_μ`。 -/
theorem conversion_H2_checkY_odd (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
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
        rw [nesting_H2_checkY_odd hM K2star μ k]
    -- 冪の再帰と準備 (‡)。
    _ = (Complex.I ^ (2 * k) * Complex.I) •
          (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • checkZ M μ) := by
        rw [(complex_pow_zero_and_succ Complex.I).2]
    _ = ((Complex.I ^ (2 * k) * (-1 : ℂ) ^ k) *
          (Complex.I * (2 * K2star) ^ (2 * k + 1))) • checkZ M μ := by
        rw [scalar_multiple_is_associative_tensorPow]
        congr 1
        complex_by_components
    _ = (Complex.I * (2 * K2star) ^ (2 * k + 1)) • checkZ M μ := by
        rw [imaginary_even_power_induction, complex_numbers_form_a_field_one_mul]

end Ising2D
