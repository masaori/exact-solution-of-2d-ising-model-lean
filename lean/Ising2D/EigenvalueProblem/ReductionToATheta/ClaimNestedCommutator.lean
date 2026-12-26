/-
# 具体版: `check(Z), check(Y)` についての `n` 重交換子

対応する人手証明のラベル: **`nesting_of_commutator_of_H_and_check_Z`**
（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts` の
`evensectorT_002_claim_nesting_commutator`）

人手証明と 1 対 1 に対応する。必要十分版は `Ising2D/NecSuf/NestedCommutatorTwoDim.lean` の
`Ising2D.NecSuf.nested_z_even` / `nested_z_odd` / `nested_y_even` / `nested_y_odd`（同じ帰納段階 1・2 をたどる。
帰納段階 1・2 は `nested_z_step_even_to_odd` などに、双線型性は `comm_smul_smul_necSuf` に当たる）で、
本ファイルの 8 本をその特殊化として導く定理は `EigenvalueProblem/ReductionToATheta/ClaimNestedCommutatorFromNecSuf.lean` にある。

## 人手証明との対応

人手は 4 式それぞれを `n ∈ ℤ_{≥0}` についての帰納法で示す。用いるのは
`commutator_of_H_and_check_Z_Y` の (A)〜(D)（`lie_H1Plus_checkZ`・`lie_H1Plus_checkY`・`lie_H2_checkZ`・`lie_H2_checkY`）、
交換子のスカラー倍 `[αX, βW] = αβ[X, W]`（人手が引く `commutator_of_scalar_multiples` の `Mat(2^M, ℂ)` の具体版 `commutator_of_scalar_multiples_tensorPow` を、括弧 `⁅·,·⁆` で書いた `comm_smul_smul` で当てる）、
`e^{-iθ~}e^{iθ~} = 1`（人手の準備（位相の積）の 4 行と 1 対 1 の `checkPhase_mul_neg_chain`）だけである。
帰納段階の係数の並べ替えで人手が引く `complex_numbers_form_a_field` の積の結合律・可換律は、その具体版から取り出した
`complex_numbers_form_a_field_mul_assoc`・`complex_numbers_form_a_field_mul_comm`
（`MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimComplexNumbersFormAField.lean`）を 1 段に 1 つずつ当てる。

右辺は `n` の偶奇で場合分けされているので、Lean では `n = 2k` と `n = 2k+1` を別の定理にし、
人手の符号の指数を `k` で書く（`(-1)^{n/2} = (-1)^k`、`(-1)^{(n-1)/2} = (-1)^k`、`(-1)^{(n+1)/2} = (-1)^{k+1}`）。
人手の 3 つの段は次の定理に当たる。

| 人手 | Lean（(h1.z) の場合。ほかの 3 式も同じ並び） |
| --- | --- |
| 基底段階（`n = 0`） | `nesting_H1Plus_checkZ_even` の `k = 0` の場合の `calc` |
| 帰納段階 1（`n` 偶数 → `n+1` 奇数） | `nesting_H1Plus_checkZ_step_even_to_odd` の `calc`（4 式とも人手の行と 1 段ずつ） |
| 帰納段階 2（`n` 奇数 → `n+1` 偶数） | `nesting_H1Plus_checkZ_step_odd_to_even` の `calc`（4 式とも人手の行と 1 段ずつ。最後の `(n-1)/2+1 = (n+1)/2` は `k` で書くと `k+1` そのもの） |

偶数側の定理は `k` についての帰納法で、`k` から `k+1` へは帰納段階 1 と 2 を続けて当てる。
奇数側の定理は偶数側に帰納段階 1 を当てる。

`n` 重の入れ子交換子は `Ising2D.adPow`（`EigenvalueProblem/ReductionToATheta/ClaimExpConjugation.lean`）で表す。
`adPow X (n+1) A = X (adPow X n A) - (adPow X n A) X` が人手の `C_{n+1} = [K_1H_1^{(+)}, C_n]` に当たる。
`e^{-iθ~_μ}` は `Ising2D.checkPhase M 1 μ`、`e^{iθ~_μ}` は `Ising2D.checkPhase M (-1) μ`
（`EigenvalueProblem/ReductionToATheta/ClaimAntiperiodicExpSum.lean`）。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExpConjugation
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimCommutatorHCheckZY
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionHalfIntegerModes
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimEulerFormulaCosSin
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimCommutatorOfScalarMultiples
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

variable {M : ℕ}

/-- 本文の `def_power_of_complex_number` による複素数の冪の基底。 -/
private theorem complex_power_zero_from_definition (z : ℂ) : z ^ 0 = 1 :=
  (complex_pow_zero_and_succ z).1

/-- 本文の `def_power_of_complex_number` による複素数の冪の再帰。 -/
private theorem complex_power_succ_from_definition (z : ℂ) (m : ℕ) :
    z ^ (m + 1) = z ^ m * z :=
  (complex_pow_zero_and_succ z).2 m

/-! ## 証明の冒頭で使う 2 つの事実 -/

/-- **人手の準備（位相の積）**: `exp(-i(θ~)_ℂ) exp(i(θ~)_ℂ) = 1_ℂ`。calc の 2〜5 段目が人手の 4 行と 1 段ずつ対応する。
1 段目は `checkPhase M 1 μ`・`checkPhase M (-1) μ` を人手の `exp((-i)(θ~)_ℂ)`・`exp(i(θ~)_ℂ)` と読む段
（`checkPhase_eq_exp` と、`1_ℂθ~ = θ~`・`(-1)_ℂθ~ = -θ~` の書き換え）で、人手に行は無い。 -/
theorem checkPhase_mul_neg_chain (hM : M ≠ 0) (μ : ℤ) :
    checkPhase M 1 μ * checkPhase M (-1) μ = 1 := by
  calc checkPhase M 1 μ * checkPhase M (-1) μ
      -- 読み（人手に行は無い）
      = Complex.exp ((-Complex.I) * (thetaTilde M μ : ℂ))
          * Complex.exp (Complex.I * (thetaTilde M μ : ℂ)) := by
        rw [checkPhase_eq_exp hM, checkPhase_eq_exp hM]
        rw [int_inclusion_neg_by_components, Int.cast_one]
        congr 2 <;> complex_by_components
    -- 人手 1 行目: `scalar_exp_product` を `K = ℂ` で
    _ = Complex.exp ((-Complex.I) * (thetaTilde M μ : ℂ) + Complex.I * (thetaTilde M μ : ℂ)) :=
        complex_scalar_exp_product _ _
    -- 人手 2 行目: `negative_i_times_complex_is_negation_of_i_times`（`z → (θ~)_ℂ`）
    _ = Complex.exp (-(Complex.I * (thetaTilde M μ : ℂ)) + Complex.I * (thetaTilde M μ : ℂ)) := by
        rw [neg_I_mul_eq_neg_of_I_mul]
    -- 人手 3 行目: `negation_plus_self_is_zero_in_cc`（`x → i(θ~)_ℂ`）
    _ = Complex.exp 0 := by rw [neg_add_self_complex]
    -- 人手 4 行目: `scalar_exp_zero` を `K = ℂ` で
    _ = 1 := complex_scalar_exp_zero

/-- 帰納段階の `[αX, βW] = (αβ)[X, W]` の段（人手の行の根拠 `commutator_of_scalar_multiples` を `Mat(2^M, ℂ)` で）。
Lean の括弧 `⁅·,·⁆` を交換子の定義（`def_ad_X_matrix`）で `PQ − QP` に開き、`commutator_of_scalar_multiples_tensorPow` を当てる。 -/
theorem comm_smul_smul (α β : ℂ) (X W : TensorPow M) :
    ⁅α • X, β • W⁆ = (α * β) • ⁅X, W⁆ := by
  rw [Ring.lie_def, Ring.lie_def]                                    -- 交換子の定義（`def_ad_X_matrix`）
  exact commutator_of_scalar_multiples_tensorPow α β X W             -- `commutator_of_scalar_multiples`

/-! ## 人手 (h1.z): `C_n := [K_1H_1^{(+)}, …, [K_1H_1^{(+)}, check(Z)_μ]…]` -/

/-- 人手 (h1.z) の帰納段階 1（`n = 2k` 偶数 → `n+1` 奇数）。 -/
theorem nesting_H1Plus_checkZ_step_even_to_odd (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ)
    (ih : adPow (K1 • H1plus M) (2 * k) (checkZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • checkZ M μ) :
    adPow (K1 • H1plus M) (2 * k + 1) (checkZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ := by
  calc adPow (K1 • H1plus M) (2 * k + 1) (checkZ M μ)
      -- `C_{n+1} = [K_1H_1^{(+)}, C_n]` と帰納法の仮定
      = ⁅K1 • H1plus M,
          (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • checkZ M μ)⁆ := by
        rw [adPow_succ, ih, Ring.lie_def]
    -- `commutator_of_scalar_multiples`
    _ = (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) • ⁅H1plus M, checkZ M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (A)
    _ = (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) • ((2 * checkPhase M 1 μ) • checkY M μ) := by
        rw [lie_H1Plus_checkZ hM μ]
    -- `scalar_multiple_is_associative`
    _ = ((K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) * (2 * checkPhase M 1 μ)) • checkY M μ :=
        scalar_multiple_is_associative_tensorPow _ _ _
    -- 以下 5 段: `complex_numbers_form_a_field` の積の結合律・可換律を 1 段に 1 つずつ（人手の 5 行）
    -- 積の結合律を右辺から左辺へ
    _ = (((K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) * 2) * checkPhase M 1 μ) • checkY M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) 2 (checkPhase M 1 μ)]
    -- 積の可換律
    _ = ((2 * (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)))) * checkPhase M 1 μ) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_comm (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) 2]
    -- 積の結合律を右辺から左辺へ
    _ = (((2 * K1) * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) * checkPhase M 1 μ) • checkY M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc 2 K1 ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))]
    -- 積の可換律
    _ = ((((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) * (2 * K1)) * checkPhase M 1 μ) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_comm (2 * K1) ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))]
    -- 積の結合律
    _ = (((-1 : ℂ) ^ k * ((2 * K1) ^ (2 * k) * (2 * K1))) * checkPhase M 1 μ) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_assoc ((-1 : ℂ) ^ k) ((2 * K1) ^ (2 * k)) (2 * K1)]
    -- 冪の約束 `x^{m+1} := x^m x`（`def_power_of_complex_number`）。
    -- 続く人手の行 `n/2 = ((n+1)-1)/2` は、`n = 2k` と書くと両辺とも `k` なので Lean に段は無い
    _ = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ := by
        rw [← complex_power_succ_from_definition]

/-- 人手 (h1.z) の帰納段階 2（`n = 2k+1` 奇数 → `n+1` 偶数）。 -/
theorem nesting_H1Plus_checkZ_step_odd_to_even (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ)
    (ih : adPow (K1 • H1plus M) (2 * k + 1) (checkZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ) :
    adPow (K1 • H1plus M) (2 * (k + 1)) (checkZ M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * (k + 1))) • checkZ M μ := by
  calc adPow (K1 • H1plus M) (2 * (k + 1)) (checkZ M μ)
      -- `C_{n+1} = [K_1H_1^{(+)}, C_n]`（`2(k+1) = (2k+1)+1`）と帰納法の仮定
      = ⁅K1 • H1plus M,
          (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ)⁆ := by
        rw [show 2 * (k + 1) = 2 * k + 1 + 1 by ring, adPow_succ, ih, Ring.lie_def]
    -- `commutator_of_scalar_multiples`
    _ = (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * checkPhase M 1 μ))
          • ⁅H1plus M, checkY M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (B)
    _ = (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * checkPhase M 1 μ))
          • ((-2 * checkPhase M (-1) μ) • checkZ M μ) := by
        rw [lie_H1Plus_checkY hM μ]
    -- `scalar_multiple_is_associative`
    _ = ((K1 * (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)) * checkPhase M 1 μ)) * (-2 * checkPhase M (-1) μ)) • checkZ M μ :=
        scalar_multiple_is_associative_tensorPow _ _ _
    -- 以下 12 段は人手の 12 行と 1 段ずつ対応する（積の結合律・可換律は `complex_numbers_form_a_field`）
    -- `multiply_by_minus_one`（`z → 2`）
    _ = ((K1 * (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)) * checkPhase M 1 μ)) * (((-1 : ℂ) * 2) * checkPhase M (-1) μ)) • checkZ M μ := by
        rw [neg_one_mul (2 : ℂ)]
    -- 積の結合律を右辺から左辺へ
    _ = (((K1 * (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)) * checkPhase M 1 μ)) * ((-1 : ℂ) * 2)) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc (K1 * (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)) * checkPhase M 1 μ)) ((-1 : ℂ) * 2) (checkPhase M (-1) μ)]
    -- 積の可換律
    _ = ((((-1 : ℂ) * 2) * (K1 * (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)) * checkPhase M 1 μ))) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_comm (K1 * (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)) * checkPhase M 1 μ)) ((-1 : ℂ) * 2)]
    -- 積の結合律
    _ = (((-1 : ℂ) * (2 * (K1 * (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)) * checkPhase M 1 μ)))) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_assoc (-1 : ℂ) 2 (K1 * (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)) * checkPhase M 1 μ))]
    -- 積の結合律を右辺から左辺へ
    _ = (((-1 : ℂ) * ((2 * K1) * (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)) * checkPhase M 1 μ))) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc 2 K1 (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)) * checkPhase M 1 μ)]
    -- 積の結合律を右辺から左辺へ
    _ = (((-1 : ℂ) * (((2 * K1) * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1))) * checkPhase M 1 μ)) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc (2 * K1) ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)) (checkPhase M 1 μ)]
    -- 積の結合律を右辺から左辺へ
    _ = ((((-1 : ℂ) * ((2 * K1) * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)))) * checkPhase M 1 μ) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc (-1 : ℂ) ((2 * K1) * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1))) (checkPhase M 1 μ)]
    -- 積の結合律
    _ = (((-1 : ℂ) * ((2 * K1) * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)))) * (checkPhase M 1 μ * checkPhase M (-1) μ)) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_assoc ((-1 : ℂ) * ((2 * K1) * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)))) (checkPhase M 1 μ) (checkPhase M (-1) μ)]
    -- 積の可換律
    _ = (((-1 : ℂ) * (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1)) * (2 * K1))) * (checkPhase M 1 μ * checkPhase M (-1) μ)) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_comm (2 * K1) ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1))]
    -- 積の結合律
    _ = (((-1 : ℂ) * ((-1 : ℂ) ^ k * ((2 * K1) ^ (2 * k + 1) * (2 * K1)))) * (checkPhase M 1 μ * checkPhase M (-1) μ)) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_assoc ((-1 : ℂ) ^ k) ((2 * K1) ^ (2 * k + 1)) (2 * K1)]
    -- 積の結合律を右辺から左辺へ
    _ = ((((-1 : ℂ) * (-1 : ℂ) ^ k) * ((2 * K1) ^ (2 * k + 1) * (2 * K1))) * (checkPhase M 1 μ * checkPhase M (-1) μ)) • checkZ M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc (-1 : ℂ) ((-1 : ℂ) ^ k) ((2 * K1) ^ (2 * k + 1) * (2 * K1))]
    -- 積の可換律
    _ = ((((-1 : ℂ) ^ k * (-1 : ℂ)) * ((2 * K1) ^ (2 * k + 1) * (2 * K1))) * (checkPhase M 1 μ * checkPhase M (-1) μ)) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_comm (-1 : ℂ) ((-1 : ℂ) ^ k)]
    -- 冪の約束 `x^{m+1} := x^m x` を `-1` と `2(K_1)_ℂ` の二か所へ（`def_power_of_complex_number`）。`(2K_1)^{n+1}` の指数 `n+1` は `n = 2k+1` で `2(k+1)`
    _ = (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * (k + 1))) * (checkPhase M 1 μ * checkPhase M (-1) μ)) • checkZ M μ := by
        rw [← complex_power_succ_from_definition, ← complex_power_succ_from_definition, show 2 * k + 1 + 1 = 2 * (k + 1) by ring]
    -- 準備の `e^{-iθ~}e^{iθ~} = 1_ℂ`（`checkPhase_mul_neg_chain`）
    _ = (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * (k + 1))) * 1) • checkZ M μ := by
        rw [checkPhase_mul_neg_chain hM]
    -- `1_ℂ` は `ℂ` の積の単位元。続く人手の行 `(n-1)/2+1 = (n+1)/2` は、`n = 2k+1` と書くと両辺とも `k+1` なので Lean に段は無い
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * (k + 1))) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_one]

/-- **人手 (h1.z) の偶数側**: `n = 2k` のとき `(-1)^k (2K_1)^{2k} check(Z)_μ`。 -/
theorem nesting_H1Plus_checkZ_even (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K1 • H1plus M) (2 * k) (checkZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • checkZ M μ := by
  induction k with
  | zero =>
    -- 基底段階
    calc adPow (K1 • H1plus M) (2 * 0) (checkZ M μ)
        -- 0 重交換子は恒等写像
        = checkZ M μ := by rw [Nat.mul_zero, adPow_zero]
      -- `(-1)^0 = 1` かつ `(2K_1)^0 = 1`
      _ = (1 : ℂ) • checkZ M μ := (one_smul_tensorPow (checkZ M μ)).symm  -- `scalar_multiple_by_one`
      _ = ((1 : ℂ) * 1) • checkZ M μ := by
          rw [complex_numbers_form_a_field_one_mul]  -- `complex_numbers_form_a_field` の積の単位元
      _ = ((-1 : ℂ) ^ 0 * (2 * K1) ^ (2 * 0)) • checkZ M μ := by
          rw [complex_power_zero_from_definition, Nat.mul_zero, complex_power_zero_from_definition]
  | succ k ih =>
    exact nesting_H1Plus_checkZ_step_odd_to_even hM K1 μ k
      (nesting_H1Plus_checkZ_step_even_to_odd hM K1 μ k ih)

/-- **人手 (h1.z) の奇数側**: `n = 2k+1` のとき `(-1)^k (2K_1)^{2k+1} e^{-iθ~_μ} check(Y)_μ`。 -/
theorem nesting_H1Plus_checkZ_odd (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K1 • H1plus M) (2 * k + 1) (checkZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k + 1) * checkPhase M 1 μ) • checkY M μ :=
  nesting_H1Plus_checkZ_step_even_to_odd hM K1 μ k (nesting_H1Plus_checkZ_even hM K1 μ k)

/-! ## 人手 (h1.y): `D_n := [K_1H_1^{(+)}, …, [K_1H_1^{(+)}, check(Y)_μ]…]` -/

/-- 人手 (h1.y) の帰納段階 1（`n = 2k` 偶数 → `n+1` 奇数）。 -/
theorem nesting_H1Plus_checkY_step_even_to_odd (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ)
    (ih : adPow (K1 • H1plus M) (2 * k) (checkY M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • checkY M μ) :
    adPow (K1 • H1plus M) (2 * k + 1) (checkY M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * checkPhase M (-1) μ) • checkZ M μ := by
  calc adPow (K1 • H1plus M) (2 * k + 1) (checkY M μ)
      -- `D_{n+1} = [K_1H_1^{(+)}, D_n]` と帰納法の仮定
      = ⁅K1 • H1plus M,
          (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • checkY M μ)⁆ := by
        rw [adPow_succ, ih, Ring.lie_def]
    -- `commutator_of_scalar_multiples`
    _ = (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) • ⁅H1plus M, checkY M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (B)
    _ = (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)))
          • ((-2 * checkPhase M (-1) μ) • checkZ M μ) := by
        rw [lie_H1Plus_checkY hM μ]
    -- `scalar_multiple_is_associative`
    _ = ((K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) * (-2 * checkPhase M (-1) μ)) • checkZ M μ :=
        scalar_multiple_is_associative_tensorPow _ _ _
    -- 以下 9 段は人手の 9 行と 1 段ずつ対応する（積の結合律・可換律は `complex_numbers_form_a_field`）
    -- `multiply_by_minus_one`（`z → 2`）
    _ = ((K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) * (((-1 : ℂ) * 2) * checkPhase M (-1) μ)) • checkZ M μ := by
        rw [neg_one_mul (2 : ℂ)]
    -- 積の結合律を右辺から左辺へ
    _ = (((K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) * ((-1 : ℂ) * 2)) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) ((-1 : ℂ) * 2) (checkPhase M (-1) μ)]
    -- 積の可換律
    _ = ((((-1 : ℂ) * 2) * (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)))) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_comm (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))) ((-1 : ℂ) * 2)]
    -- 積の結合律
    _ = (((-1 : ℂ) * (2 * (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))))) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_assoc (-1 : ℂ) 2 (K1 * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)))]
    -- 積の結合律を右辺から左辺へ
    _ = (((-1 : ℂ) * ((2 * K1) * ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)))) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc 2 K1 ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))]
    -- 積の可換律
    _ = (((-1 : ℂ) * (((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) * (2 * K1))) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_comm (2 * K1) ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k))]
    -- 積の結合律
    _ = (((-1 : ℂ) * ((-1 : ℂ) ^ k * ((2 * K1) ^ (2 * k) * (2 * K1)))) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_assoc ((-1 : ℂ) ^ k) ((2 * K1) ^ (2 * k)) (2 * K1)]
    -- 積の結合律を右辺から左辺へ
    _ = ((((-1 : ℂ) * (-1 : ℂ) ^ k) * ((2 * K1) ^ (2 * k) * (2 * K1))) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc (-1 : ℂ) ((-1 : ℂ) ^ k) ((2 * K1) ^ (2 * k) * (2 * K1))]
    -- 積の可換律
    _ = ((((-1 : ℂ) ^ k * (-1 : ℂ)) * ((2 * K1) ^ (2 * k) * (2 * K1))) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_comm (-1 : ℂ) ((-1 : ℂ) ^ k)]
    -- 冪の約束 `x^{m+1} := x^m x` を `-1` と `2(K_1)_ℂ` の二か所へ（`def_power_of_complex_number`）。
    -- 続く人手の行 `n/2+1 = ((n+1)+1)/2` は、`n = 2k` と書くと両辺とも `k+1` なので Lean に段は無い
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * checkPhase M (-1) μ) • checkZ M μ := by
        rw [← complex_power_succ_from_definition, ← complex_power_succ_from_definition]

/-- 人手 (h1.y) の帰納段階 2（`n = 2k+1` 奇数 → `n+1` 偶数）。 -/
theorem nesting_H1Plus_checkY_step_odd_to_even (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ)
    (ih : adPow (K1 • H1plus M) (2 * k + 1) (checkY M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * checkPhase M (-1) μ) • checkZ M μ) :
    adPow (K1 • H1plus M) (2 * (k + 1)) (checkY M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * (k + 1))) • checkY M μ := by
  calc adPow (K1 • H1plus M) (2 * (k + 1)) (checkY M μ)
      -- `D_{n+1} = [K_1H_1^{(+)}, D_n]`（`2(k+1) = (2k+1)+1`）と帰納法の仮定
      = ⁅K1 • H1plus M,
          (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * checkPhase M (-1) μ) • checkZ M μ)⁆ := by
        rw [show 2 * (k + 1) = 2 * k + 1 + 1 by ring, adPow_succ, ih, Ring.lie_def]
    -- `commutator_of_scalar_multiples`
    _ = (K1 * ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * checkPhase M (-1) μ))
          • ⁅H1plus M, checkZ M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (A)
    _ = (K1 * ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * checkPhase M (-1) μ))
          • ((2 * checkPhase M 1 μ) • checkY M μ) := by
        rw [lie_H1Plus_checkZ hM μ]
    -- `scalar_multiple_is_associative`
    _ = ((K1 * (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1)) * checkPhase M (-1) μ)) * (2 * checkPhase M 1 μ)) • checkY M μ :=
        scalar_multiple_is_associative_tensorPow _ _ _
    -- 以下 8 段は人手の 8 行と 1 段ずつ対応する（積の結合律・可換律は `complex_numbers_form_a_field`）
    -- 積の結合律を右辺から左辺へ
    _ = (((K1 * (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1)) * checkPhase M (-1) μ)) * 2) * checkPhase M 1 μ) • checkY M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc (K1 * (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1)) * checkPhase M (-1) μ)) 2 (checkPhase M 1 μ)]
    -- 積の可換律
    _ = ((2 * (K1 * (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1)) * checkPhase M (-1) μ))) * checkPhase M 1 μ) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_comm (K1 * (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1)) * checkPhase M (-1) μ)) 2]
    -- 積の結合律を右辺から左辺へ
    _ = (((2 * K1) * (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1)) * checkPhase M (-1) μ)) * checkPhase M 1 μ) • checkY M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc 2 K1 (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1)) * checkPhase M (-1) μ)]
    -- 積の結合律を右辺から左辺へ
    _ = ((((2 * K1) * ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1))) * checkPhase M (-1) μ) * checkPhase M 1 μ) • checkY M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc (2 * K1) ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1)) (checkPhase M (-1) μ)]
    -- 積の結合律
    _ = (((2 * K1) * ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1))) * (checkPhase M (-1) μ * checkPhase M 1 μ)) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_assoc ((2 * K1) * ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1))) (checkPhase M (-1) μ) (checkPhase M 1 μ)]
    -- 積の可換律
    _ = ((((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1)) * (2 * K1)) * (checkPhase M (-1) μ * checkPhase M 1 μ)) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_comm (2 * K1) ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1))]
    -- 積の結合律
    _ = (((-1 : ℂ) ^ (k + 1) * ((2 * K1) ^ (2 * k + 1) * (2 * K1))) * (checkPhase M (-1) μ * checkPhase M 1 μ)) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_assoc ((-1 : ℂ) ^ (k + 1)) ((2 * K1) ^ (2 * k + 1)) (2 * K1)]
    -- 積の可換律
    _ = (((-1 : ℂ) ^ (k + 1) * ((2 * K1) ^ (2 * k + 1) * (2 * K1))) * (checkPhase M 1 μ * checkPhase M (-1) μ)) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_comm (checkPhase M (-1) μ) (checkPhase M 1 μ)]
    -- 冪の約束 `x^{m+1} := x^m x`（`def_power_of_complex_number`）。`(2K_1)^{n+1}` の指数 `n+1` は `n = 2k+1` で `2(k+1)`
    _ = (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * (k + 1))) * (checkPhase M 1 μ * checkPhase M (-1) μ)) • checkY M μ := by
        rw [← complex_power_succ_from_definition, show 2 * k + 1 + 1 = 2 * (k + 1) by ring]
    -- 準備の `e^{-iθ~}e^{iθ~} = 1_ℂ`（`checkPhase_mul_neg_chain`）
    _ = (((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * (k + 1))) * 1) • checkY M μ := by
        rw [checkPhase_mul_neg_chain hM]
    -- `1_ℂ` は `ℂ` の積の単位元
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * (k + 1))) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_one]

/-- **人手 (h1.y) の偶数側**: `n = 2k` のとき `(-1)^k (2K_1)^{2k} check(Y)_μ`。 -/
theorem nesting_H1Plus_checkY_even (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K1 • H1plus M) (2 * k) (checkY M μ)
      = ((-1 : ℂ) ^ k * (2 * K1) ^ (2 * k)) • checkY M μ := by
  induction k with
  | zero =>
    -- 基底段階
    calc adPow (K1 • H1plus M) (2 * 0) (checkY M μ)
        -- 0 重交換子は恒等写像
        = checkY M μ := by rw [Nat.mul_zero, adPow_zero]
      -- `(-1)^0 = 1` かつ `(2K_1)^0 = 1`
      _ = (1 : ℂ) • checkY M μ := (one_smul_tensorPow (checkY M μ)).symm  -- `scalar_multiple_by_one`
      _ = ((1 : ℂ) * 1) • checkY M μ := by
          rw [complex_numbers_form_a_field_one_mul]  -- `complex_numbers_form_a_field` の積の単位元
      _ = ((-1 : ℂ) ^ 0 * (2 * K1) ^ (2 * 0)) • checkY M μ := by
          rw [complex_power_zero_from_definition, Nat.mul_zero, complex_power_zero_from_definition]
  | succ k ih =>
    exact nesting_H1Plus_checkY_step_odd_to_even hM K1 μ k
      (nesting_H1Plus_checkY_step_even_to_odd hM K1 μ k ih)

/-- **人手 (h1.y) の奇数側**: `n = 2k+1` のとき `(-1)^{k+1} (2K_1)^{2k+1} e^{iθ~_μ} check(Z)_μ`。 -/
theorem nesting_H1Plus_checkY_odd (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K1 • H1plus M) (2 * k + 1) (checkY M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K1) ^ (2 * k + 1) * checkPhase M (-1) μ) • checkZ M μ :=
  nesting_H1Plus_checkY_step_even_to_odd hM K1 μ k (nesting_H1Plus_checkY_even hM K1 μ k)

/-! ## 人手 (h2.z): `E_n := [K_2^*H_2, …, [K_2^*H_2, check(Z)_μ]…]` -/

/-- 人手 (h2.z) の帰納段階 1（`n = 2k` 偶数 → `n+1` 奇数）。 -/
theorem nesting_H2_checkZ_step_even_to_odd (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ)
    (ih : adPow (K2star • H2 M) (2 * k) (checkZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • checkZ M μ) :
    adPow (K2star • H2 M) (2 * k + 1) (checkZ M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • checkY M μ := by
  calc adPow (K2star • H2 M) (2 * k + 1) (checkZ M μ)
      -- `E_{n+1} = [K_2^*H_2, E_n]` と帰納法の仮定
      = ⁅K2star • H2 M,
          (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • checkZ M μ)⁆ := by
        rw [adPow_succ, ih, Ring.lie_def]
    -- `commutator_of_scalar_multiples`
    _ = (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • ⁅H2 M, checkZ M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (C)
    _ = (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • ((-2 : ℂ) • checkY M μ) := by
        rw [lie_H2_checkZ hM μ]
    -- `scalar_multiple_is_associative`
    _ = ((K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) * (-2 : ℂ)) • checkY M μ :=
        scalar_multiple_is_associative_tensorPow _ _ _
    -- 以下 8 段は人手の 8 行と 1 段ずつ対応する（積の結合律・可換律は `complex_numbers_form_a_field`）
    -- `multiply_by_minus_one`（`z → 2`）
    _ = ((K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) * ((-1 : ℂ) * 2)) • checkY M μ := by
        rw [neg_one_mul (2 : ℂ)]
    -- 積の可換律
    _ = (((-1 : ℂ) * 2) * (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)))) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_comm (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) ((-1 : ℂ) * 2)]
    -- 積の結合律
    _ = ((-1 : ℂ) * (2 * (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))))) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_assoc (-1 : ℂ) 2 (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)))]
    -- 積の結合律を右辺から左辺へ
    _ = ((-1 : ℂ) * ((2 * K2star) * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)))) • checkY M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc 2 K2star ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))]
    -- 積の可換律
    _ = ((-1 : ℂ) * (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) * (2 * K2star))) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_comm (2 * K2star) ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))]
    -- 積の結合律
    _ = ((-1 : ℂ) * ((-1 : ℂ) ^ k * ((2 * K2star) ^ (2 * k) * (2 * K2star)))) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_assoc ((-1 : ℂ) ^ k) ((2 * K2star) ^ (2 * k)) (2 * K2star)]
    -- 積の結合律を右辺から左辺へ
    _ = (((-1 : ℂ) * (-1 : ℂ) ^ k) * ((2 * K2star) ^ (2 * k) * (2 * K2star))) • checkY M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc (-1 : ℂ) ((-1 : ℂ) ^ k) ((2 * K2star) ^ (2 * k) * (2 * K2star))]
    -- 積の可換律
    _ = (((-1 : ℂ) ^ k * (-1 : ℂ)) * ((2 * K2star) ^ (2 * k) * (2 * K2star))) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_comm (-1 : ℂ) ((-1 : ℂ) ^ k)]
    -- 冪の約束 `x^{m+1} := x^m x` を `-1` と `2(K_2^*)_ℂ` の二か所へ（`def_power_of_complex_number`）。
    -- 続く人手の行 `n/2+1 = ((n+1)+1)/2` は、`n = 2k` と書くと両辺とも `k+1` なので Lean に段は無い
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • checkY M μ := by
        rw [← complex_power_succ_from_definition, ← complex_power_succ_from_definition]

/-- 人手 (h2.z) の帰納段階 2（`n = 2k+1` 奇数 → `n+1` 偶数）。 -/
theorem nesting_H2_checkZ_step_odd_to_even (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ)
    (ih : adPow (K2star • H2 M) (2 * k + 1) (checkZ M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • checkY M μ) :
    adPow (K2star • H2 M) (2 * (k + 1)) (checkZ M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * (k + 1))) • checkZ M μ := by
  calc adPow (K2star • H2 M) (2 * (k + 1)) (checkZ M μ)
      -- `E_{n+1} = [K_2^*H_2, E_n]`（`2(k+1) = (2k+1)+1`）と帰納法の仮定
      = ⁅K2star • H2 M,
          (((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • checkY M μ)⁆ := by
        rw [show 2 * (k + 1) = 2 * k + 1 + 1 by ring, adPow_succ, ih, Ring.lie_def]
    -- `commutator_of_scalar_multiples`
    _ = (K2star * ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1))) • ⁅H2 M, checkY M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (D)
    _ = (K2star * ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1))) • ((2 : ℂ) • checkZ M μ) := by
        rw [lie_H2_checkY hM μ]
    -- `scalar_multiple_is_associative`
    _ = ((K2star * ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1))) * (2 : ℂ)) • checkZ M μ :=
        scalar_multiple_is_associative_tensorPow _ _ _
    -- 以下 4 段は人手の 4 行と 1 段ずつ対応する（積の結合律・可換律は `complex_numbers_form_a_field`）
    -- 積の可換律
    _ = (2 * (K2star * ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)))) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_comm (K2star * ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1))) 2]
    -- 積の結合律を右辺から左辺へ
    _ = ((2 * K2star) * ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1))) • checkZ M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc 2 K2star ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1))]
    -- 積の可換律
    _ = (((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) * (2 * K2star)) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_comm (2 * K2star) ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1))]
    -- 積の結合律
    _ = ((-1 : ℂ) ^ (k + 1) * ((2 * K2star) ^ (2 * k + 1) * (2 * K2star))) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_assoc ((-1 : ℂ) ^ (k + 1)) ((2 * K2star) ^ (2 * k + 1)) (2 * K2star)]
    -- 冪の約束 `x^{m+1} := x^m x`（`def_power_of_complex_number`）。`(2K_2^*)^{n+1}` の指数 `n+1` は `n = 2k+1` で `2(k+1)`
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * (k + 1))) • checkZ M μ := by
        rw [← complex_power_succ_from_definition, show 2 * k + 1 + 1 = 2 * (k + 1) by ring]

/-- **人手 (h2.z) の偶数側**: `n = 2k` のとき `(-1)^k (2K_2^*)^{2k} check(Z)_μ`。 -/
theorem nesting_H2_checkZ_even (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K2star • H2 M) (2 * k) (checkZ M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • checkZ M μ := by
  induction k with
  | zero =>
    -- 基底段階
    calc adPow (K2star • H2 M) (2 * 0) (checkZ M μ)
        -- 0 重交換子は恒等写像
        = checkZ M μ := by rw [Nat.mul_zero, adPow_zero]
      -- `(-1)^0 = 1` かつ `(2K_2^*)^0 = 1`
      _ = (1 : ℂ) • checkZ M μ := (one_smul_tensorPow (checkZ M μ)).symm  -- `scalar_multiple_by_one`
      _ = ((1 : ℂ) * 1) • checkZ M μ := by
          rw [complex_numbers_form_a_field_one_mul]  -- `complex_numbers_form_a_field` の積の単位元
      _ = ((-1 : ℂ) ^ 0 * (2 * K2star) ^ (2 * 0)) • checkZ M μ := by
          rw [complex_power_zero_from_definition, Nat.mul_zero, complex_power_zero_from_definition]
  | succ k ih =>
    exact nesting_H2_checkZ_step_odd_to_even hM K2star μ k
      (nesting_H2_checkZ_step_even_to_odd hM K2star μ k ih)

/-- **人手 (h2.z) の奇数側**: `n = 2k+1` のとき `(-1)^{k+1} (2K_2^*)^{2k+1} check(Y)_μ`。 -/
theorem nesting_H2_checkZ_odd (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K2star • H2 M) (2 * k + 1) (checkZ M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * k + 1)) • checkY M μ :=
  nesting_H2_checkZ_step_even_to_odd hM K2star μ k (nesting_H2_checkZ_even hM K2star μ k)

/-! ## 人手 (h2.y): `F_n := [K_2^*H_2, …, [K_2^*H_2, check(Y)_μ]…]` -/

/-- 人手 (h2.y) の帰納段階 1（`n = 2k` 偶数 → `n+1` 奇数）。 -/
theorem nesting_H2_checkY_step_even_to_odd (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ)
    (ih : adPow (K2star • H2 M) (2 * k) (checkY M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • checkY M μ) :
    adPow (K2star • H2 M) (2 * k + 1) (checkY M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • checkZ M μ := by
  calc adPow (K2star • H2 M) (2 * k + 1) (checkY M μ)
      -- `F_{n+1} = [K_2^*H_2, F_n]` と帰納法の仮定
      = ⁅K2star • H2 M,
          (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • checkY M μ)⁆ := by
        rw [adPow_succ, ih, Ring.lie_def]
    -- `commutator_of_scalar_multiples`
    _ = (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • ⁅H2 M, checkY M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (D)
    _ = (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • ((2 : ℂ) • checkZ M μ) := by
        rw [lie_H2_checkY hM μ]
    -- `scalar_multiple_is_associative`
    _ = ((K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) * (2 : ℂ)) • checkZ M μ :=
        scalar_multiple_is_associative_tensorPow _ _ _
    -- 以下 4 段は人手の 4 行と 1 段ずつ対応する（積の結合律・可換律は `complex_numbers_form_a_field`）
    -- 積の可換律
    _ = (2 * (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)))) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_comm (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) 2]
    -- 積の結合律を右辺から左辺へ
    _ = ((2 * K2star) * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))) • checkZ M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc 2 K2star ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))]
    -- 積の可換律
    _ = (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) * (2 * K2star)) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_comm (2 * K2star) ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k))]
    -- 積の結合律
    _ = ((-1 : ℂ) ^ k * ((2 * K2star) ^ (2 * k) * (2 * K2star))) • checkZ M μ := by
        rw [complex_numbers_form_a_field_mul_assoc ((-1 : ℂ) ^ k) ((2 * K2star) ^ (2 * k)) (2 * K2star)]
    -- 冪の約束 `x^{m+1} := x^m x`（`def_power_of_complex_number`）。
    -- 続く人手の行 `n/2 = ((n+1)-1)/2` は、`n = 2k` と書くと両辺とも `k` なので Lean に段は無い
    _ = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • checkZ M μ := by
        rw [← complex_power_succ_from_definition]

/-- 人手 (h2.y) の帰納段階 2（`n = 2k+1` 奇数 → `n+1` 偶数）。 -/
theorem nesting_H2_checkY_step_odd_to_even (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ)
    (ih : adPow (K2star • H2 M) (2 * k + 1) (checkY M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • checkZ M μ) :
    adPow (K2star • H2 M) (2 * (k + 1)) (checkY M μ)
      = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * (k + 1))) • checkY M μ := by
  calc adPow (K2star • H2 M) (2 * (k + 1)) (checkY M μ)
      -- `F_{n+1} = [K_2^*H_2, F_n]`（`2(k+1) = (2k+1)+1`）と帰納法の仮定
      = ⁅K2star • H2 M,
          (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • checkZ M μ)⁆ := by
        rw [show 2 * (k + 1) = 2 * k + 1 + 1 by ring, adPow_succ, ih, Ring.lie_def]
    -- `commutator_of_scalar_multiples`
    _ = (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1))) • ⁅H2 M, checkZ M μ⁆ :=
        comm_smul_smul _ _ _ _
    -- (C)
    _ = (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1))) • ((-2 : ℂ) • checkY M μ) := by
        rw [lie_H2_checkZ hM μ]
    -- `scalar_multiple_is_associative`
    _ = ((K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1))) * (-2 : ℂ)) • checkY M μ :=
        scalar_multiple_is_associative_tensorPow _ _ _
    -- 以下 8 段は人手の 8 行と 1 段ずつ対応する（積の結合律・可換律は `complex_numbers_form_a_field`）
    -- `multiply_by_minus_one`（`z → 2`）
    _ = ((K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1))) * ((-1 : ℂ) * 2)) • checkY M μ := by
        rw [neg_one_mul (2 : ℂ)]
    -- 積の可換律
    _ = (((-1 : ℂ) * 2) * (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)))) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_comm (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1))) ((-1 : ℂ) * 2)]
    -- 積の結合律
    _ = ((-1 : ℂ) * (2 * (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1))))) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_assoc (-1 : ℂ) 2 (K2star * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)))]
    -- 積の結合律を右辺から左辺へ
    _ = ((-1 : ℂ) * ((2 * K2star) * ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)))) • checkY M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc 2 K2star ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1))]
    -- 積の可換律
    _ = ((-1 : ℂ) * (((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) * (2 * K2star))) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_comm (2 * K2star) ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1))]
    -- 積の結合律
    _ = ((-1 : ℂ) * ((-1 : ℂ) ^ k * ((2 * K2star) ^ (2 * k + 1) * (2 * K2star)))) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_assoc ((-1 : ℂ) ^ k) ((2 * K2star) ^ (2 * k + 1)) (2 * K2star)]
    -- 積の結合律を右辺から左辺へ
    _ = (((-1 : ℂ) * (-1 : ℂ) ^ k) * ((2 * K2star) ^ (2 * k + 1) * (2 * K2star))) • checkY M μ := by
        rw [← complex_numbers_form_a_field_mul_assoc (-1 : ℂ) ((-1 : ℂ) ^ k) ((2 * K2star) ^ (2 * k + 1) * (2 * K2star))]
    -- 積の可換律
    _ = (((-1 : ℂ) ^ k * (-1 : ℂ)) * ((2 * K2star) ^ (2 * k + 1) * (2 * K2star))) • checkY M μ := by
        rw [complex_numbers_form_a_field_mul_comm (-1 : ℂ) ((-1 : ℂ) ^ k)]
    -- 冪の約束 `x^{m+1} := x^m x` を `-1` と `2(K_2^*)_ℂ` の二か所へ（`def_power_of_complex_number`）。
    -- 続く人手の行 `(n-1)/2+1 = (n+1)/2` は、`n = 2k+1` と書くと両辺とも `k+1` なので Lean に段は無い。`(2K_2^*)^{n+1}` の指数 `n+1` は `2(k+1)`
    _ = ((-1 : ℂ) ^ (k + 1) * (2 * K2star) ^ (2 * (k + 1))) • checkY M μ := by
        rw [← complex_power_succ_from_definition, ← complex_power_succ_from_definition, show 2 * k + 1 + 1 = 2 * (k + 1) by ring]

/-- **人手 (h2.y) の偶数側**: `n = 2k` のとき `(-1)^k (2K_2^*)^{2k} check(Y)_μ`。 -/
theorem nesting_H2_checkY_even (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K2star • H2 M) (2 * k) (checkY M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k)) • checkY M μ := by
  induction k with
  | zero =>
    -- 基底段階
    calc adPow (K2star • H2 M) (2 * 0) (checkY M μ)
        -- 0 重交換子は恒等写像
        = checkY M μ := by rw [Nat.mul_zero, adPow_zero]
      -- `(-1)^0 = 1` かつ `(2K_2^*)^0 = 1`
      _ = (1 : ℂ) • checkY M μ := (one_smul_tensorPow (checkY M μ)).symm  -- `scalar_multiple_by_one`
      _ = ((1 : ℂ) * 1) • checkY M μ := by
          rw [complex_numbers_form_a_field_one_mul]  -- `complex_numbers_form_a_field` の積の単位元
      _ = ((-1 : ℂ) ^ 0 * (2 * K2star) ^ (2 * 0)) • checkY M μ := by
          rw [complex_power_zero_from_definition, Nat.mul_zero, complex_power_zero_from_definition]
  | succ k ih =>
    exact nesting_H2_checkY_step_odd_to_even hM K2star μ k
      (nesting_H2_checkY_step_even_to_odd hM K2star μ k ih)

/-- **人手 (h2.y) の奇数側**: `n = 2k+1` のとき `(-1)^k (2K_2^*)^{2k+1} check(Z)_μ`。 -/
theorem nesting_H2_checkY_odd (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) (k : ℕ) :
    adPow (K2star • H2 M) (2 * k + 1) (checkY M μ)
      = ((-1 : ℂ) ^ k * (2 * K2star) ^ (2 * k + 1)) • checkZ M μ :=
  nesting_H2_checkY_step_even_to_odd hM K2star μ k (nesting_H2_checkY_even hM K2star μ k)

end Ising2D
