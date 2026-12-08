/-
# `Ẑ, Ŷ` から `Z_j, Y_j` を復元する（**具体版**）

対応する人手証明のラベル: `recover_Z_Y_from_hat_Z_Y`
（`structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts` の
`minus_sector_claim_recover_Z_Y_from_hat_Z_Y`）

## 本文の主張（`j ∈ {1,…,N}`、`N = (M_col)_ℕ`）

  `(M_col)_ℂ^{-1} ∑_{μ=1}^{N} exp(i(j_ℝ θ_{μ_ℤ})_ℂ) Ẑ_{μ_ℤ} = Z_{j_ℤ}`,
  `(M_col)_ℂ^{-1} ∑_{μ=1}^{N} exp(i(j_ℝ θ_{μ_ℤ})_ℂ) Ŷ_{μ_ℤ} = Y_{j_ℤ}`

とくに `Ẑ_{1_ℤ},…,Ẑ_{N_ℤ}, Ŷ_{1_ℤ},…,Ŷ_{N_ℤ}` を含み `Z_Y_generate_algebra` の (ii)〜(iv) を満たす部分集合は
`Mat(2^N, ℂ)` 全体である。

## 形式化の方針

(+) の側の具体版 `DiagonalizationAndExponentialForm/ClaimRecoverZYFromCheckZY.lean` と同じ構成である。
族 `x : Fin M → TensorPow M` に対する一般形 `inverse_dft_integer` を、人手の第 1 式の鎖のうち `c = (M_col)_ℂ^{-1}` を掛ける前の
部分（`def_integer_momentum_hatZ` で開いた後から `1_ℂ` を外す行まで）と 1 行ずつ対応する `calc` で書き、`Z`, `Y` に適用する。
最初の行（`def_integer_momentum_hatZ`・`def_integer_momentum_hatY` で開く行）は `recover_integerHatZ`・`recover_integerHatY` の
`simp_rw [integerHatZ]`・`simp_rw [integerHatY]` が、最後の 3 行（`scalar_multiple_is_associative`、`c` は逆元、
`scalar_multiple_by_one`）は `Z_eq_inverse_dft_integer`・`Y_eq_inverse_dft_integer` が受け持つ。
人手の `j`・`k` は Lean の `m`・`j` で、人手の `j_ℤ` は `finIndexToZZ M m`（`def_index_set_from_one_to_n`）、
人手の `μ_ℤ` は和の添字 `μ : Fin M` の像 `finIndexToZZ M μ` である。人手の `M_col ∈ ℤ_{≥2}` は Lean の `M : ℕ` と `2 ≤ M`。

手本との違い:
* 位相を `checkPhase` で書かず、`integerHatZ`・`integerHatY` の定義どおり `exp((-i)(k_ℝ θ_μ)_ℂ)` と `exp(i(j_ℝ θ_μ)_ℂ)` で書く。
  このため手本の「`checkPhase` を `exp` の形に読む」段は無い。
* 指数和は `antiperiodic_exp_sum` ではなく `exp_sum`（具体版 `expPhase_sum`）を引く。人手の準備 1 の読みは
  `integer_exp_sum_reading` で、`exp(i(l_ℝ θ_μ)_ℂ)` を `expPhase M (μ_ℤ · (-l))` と読み、`expPhase_sum` を `-l` で当て、
  `δ^{(M)}_{(-l,0)} = δ^{(M)}_{(l,0)}`（`M ∣ -l ⟺ M ∣ l`）と読む。`expPhase_sum` の Lean の主張は本文の `exp_sum` の
  位相の符号を反転した形で述べてあるので、この符号の読みが要る。
* `j = k` の項は `exp_sum` を `l = 0` で当てた後、`def_delta_M` で `δ^{(M)}_{(0,0)} = 1_ℂ`、`1_ℂ` を外す行の 2 行が増える。
* 人手の準備 2（`k ≠ j` の項）は `integer_recover_off_diagonal_term`、準備 3 の 2 本の鎖は
  `integer_recover_exponent_real_chain`・`integer_recover_exponent_complex_chain` である。
  `M_col` が `j_ℤ - k_ℤ` を割り切らないことは、`j_ℤ - k_ℤ ≠ 0` と `|j_ℤ - k_ℤ| < M_col` から ℤ の算術で出す。
* 指数法則 `scalar_exp_product` の行は具体版 `complex_scalar_exp_product` で引く。
  `finite_sum_of_scalar_multiples`・`finite_sum_of_scalar_multiples_of_one_matrix` の行は mathlib の `Finset.smul_sum`・
  `Finset.sum_smul` で表す。
* 生成の「とくに」は手本の `checkZ_checkY_generate_algebra` と同じく、`Z_Y_generate_algebra` の閉性の構造
  `MatrixClosed`・`ZYClosed` と生成された集合 `ZYGenerated` で述べ、最後に `Z_Y_generate_algebra` を当てる。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumFourier
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExpSum
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimZYGenerateAlgebra
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteDoubleSumOfMatricesInterchange
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesWithSingleNonzeroTerm
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimEulerFormulaCosSin
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesNegatedRealIsNegationOfITimes
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationTimesIsNegationOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers

namespace Ising2D

variable {M : ℕ}

/-- 準備 1 の実数の側の鎖 `l_ℝ θ_{μ_ℤ} = (2π μ_ℝ) l_ℝ / (M_col)_ℝ`。人手の 3 行に 1 段ずつ対応する。 -/
theorem integer_exp_sum_real_chain (l μ : ℤ) :
    ((l : ℤ) : ℝ) * thetaInteger M μ
      = (2 * Real.pi * (μ : ℝ)) * (l : ℝ) / (((inclusionNNtoZZ M : ℤ) : ℝ)) :=
  calc ((l : ℤ) : ℝ) * thetaInteger M μ
      -- (∵ def_theta_integer_momentum を μ_ℤ で)
      = (l : ℝ) * (2 * Real.pi * (μ : ℝ) / (((inclusionNNtoZZ M : ℤ) : ℝ))) := by
        rw [thetaInteger]
    -- (∵ ℝ で a·(b/c) = ab/c)
    _ = (l : ℝ) * (2 * Real.pi * (μ : ℝ)) / (((inclusionNNtoZZ M : ℤ) : ℝ)) :=
        (mul_div_assoc _ _ _).symm
    -- (∵ ℝ の積の交換律)
    _ = (2 * Real.pi * (μ : ℝ)) * (l : ℝ) / (((inclusionNNtoZZ M : ℤ) : ℝ)) := by
        rw [mul_comm (l : ℝ)]

/-- **準備 1 の読み**: `∑_{μ=1}^{N} exp(i(l_ℝ θ_{μ_ℤ})_ℂ) = (M_col)_ℂ δ^{(M_col)}_{(l,0)}`。
各項を `expPhase M (μ_ℤ · (-l))` と読み、`expPhase_sum` を `-l` で当て、`δ^{(M)}_{(-l,0)} = δ^{(M)}_{(l,0)}` と読む。 -/
theorem integer_exp_sum_reading (hM : M ≠ 0) (l : ℤ) :
    ∑ μ : Fin M, Complex.exp (Complex.I
        * ((((l : ℤ) : ℝ) * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))
      = (M : ℂ) * deltaMod M l 0 := by
  have hterm : ∀ μ : Fin M,
      Complex.exp (Complex.I * ((((l : ℤ) : ℝ) * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))
        = expPhase M (finIndexToZZ M μ * (-l)) := by
    intro μ
    rw [integer_exp_sum_real_chain, expPhase, inclusionNNtoZZ_eq_natCast]
    congr 1
    push_cast
    ring
  simp_rw [hterm]
  rw [expPhase_sum hM (-l)]
  congr 1
  simp only [deltaMod, sub_zero, dvd_neg]

/-- **準備 3 の実数の鎖**: `j_ℝx + (-(k_ℝx)) = (j_ℤ - k_ℤ)_ℝ x`。
人手の `j`・`k` は Lean の `k`・`l`（`ℤ` の元）。人手の 4 行に 1 段ずつ対応する。 -/
theorem integer_recover_exponent_real_chain (k l : ℤ) (x : ℝ) :
    (k : ℝ) * x + (-((l : ℝ) * x)) = ((k - l : ℤ) : ℝ) * x :=
  calc (k : ℝ) * x + (-((l : ℝ) * x))
      = (k : ℝ) * x + (-(l : ℝ)) * x := by rw [real_negation_times_is_negation_of_product]
                                        -- `real_negation_times_is_negation_of_product`（`p → k_ℝ`、`q → x`）を右辺から左辺へ
    _ = ((k : ℝ) + (-(l : ℝ))) * x := (add_mul _ _ _).symm                  -- ℝ の分配律
    _ = ((k : ℝ) - (l : ℝ)) * x := by rw [← sub_eq_add_neg]                 -- ℝ の差は加法の逆元の和
    _ = ((k - l : ℤ) : ℝ) * x := by rw [inclusion_zz_to_rr_preserves_difference k l]
                                        -- `inclusion_zz_to_rr_preserves_difference`（`a → j_ℤ`, `b → k_ℤ`）を右辺から左辺へ

/-- **準備 3 の複素数の鎖**: `i(a)_ℂ + (-i)(b)_ℂ = i(c)_ℂ`（`a + (-b) = c`。人手では `a = j_ℝx`、`b = k_ℝx`、
`c = (j_ℤ - k_ℤ)_ℝ x`、`h` は直前の実数の鎖）。人手の 5 行に 1 段ずつ対応する。 -/
theorem integer_recover_exponent_complex_chain {a b c : ℝ} (h : a + (-b) = c) :
    Complex.I * (a : ℂ) + (-Complex.I) * (b : ℂ) = Complex.I * (c : ℂ) :=
  calc Complex.I * (a : ℂ) + (-Complex.I) * (b : ℂ)
      = Complex.I * (a : ℂ) + (-(Complex.I * (b : ℂ))) := by
        rw [neg_I_mul_eq_neg_of_I_mul]                                        -- `negative_i_times_complex_is_negation_of_i_times`
    _ = Complex.I * (a : ℂ) + Complex.I * ((-b : ℝ) : ℂ) := by
        rw [I_mul_real_neg_eq_neg_I_mul]                                      -- `i_times_negated_real_is_negation_of_i_times`（右辺から左辺へ）
    _ = Complex.I * ((a : ℂ) + ((-b : ℝ) : ℂ)) := (complex_numbers_form_a_field_mul_add _ _ _).symm
                                                                              -- ℂ の分配律（`complex_numbers_form_a_field`）
    _ = Complex.I * ((a + (-b) : ℝ) : ℂ) := by
        rw [real_inclusion_add]                                               -- `real_inclusion_preserves_sum`
    _ = Complex.I * (c : ℂ) := by rw [h]                                      -- 直前の実数の鎖

/-- **準備 2**（`k ≠ j` の項）: `(∑_{μ=1}^{N} exp(i((j_ℤ - k_ℤ)_ℝ θ_{μ_ℤ})_ℂ)) A = O`。
`k ≠ j` なら `j_ℤ - k_ℤ ≠ 0` かつ `|j_ℤ - k_ℤ| < M_col` なので `M_col` は `j_ℤ - k_ℤ` を割り切らない。人手の 4 行に 1 段ずつ対応する。 -/
theorem integer_recover_off_diagonal_term (hM : M ≠ 0) {j k : Fin M} (hkj : k ≠ j) (A : TensorPow M) :
    (∑ μ : Fin M, Complex.exp (Complex.I
        * ((((finIndexToZZ M j - finIndexToZZ M k : ℤ) : ℝ)
          * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))) • A = 0 := by
  -- 人手の `j_ℤ, k_ℤ ∈ {1,…,M_col}`。`k ≠ j` から像が異なること（単射）と値の範囲を全単射の補題から取る
  have hinj := (finIndexToZZ_bijective_onto_index_set M).1
  have hj := (finIndexToZZ_bijective_onto_index_set M).2.1 j
  have hk := (finIndexToZZ_bijective_onto_index_set M).2.1 k
  rw [inclusionNNtoZZ_eq_natCast] at hj hk
  have hne : finIndexToZZ M j - finIndexToZZ M k ≠ 0 := fun h => hkj (hinj k j (by omega))
  have habs : |finIndexToZZ M j - finIndexToZZ M k| < (M : ℤ) :=
    abs_lt.mpr ⟨by omega, by omega⟩
  -- `M_col` は `j_ℤ - k_ℤ` を割り切らない
  have hndvd : ¬ (M : ℤ) ∣ (finIndexToZZ M j - finIndexToZZ M k) - 0 := by
    rw [sub_zero]
    exact fun hd => hne (Int.eq_zero_of_abs_lt_dvd hd habs)
  calc (∑ μ : Fin M, Complex.exp (Complex.I
          * ((((finIndexToZZ M j - finIndexToZZ M k : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))) • A
      = ((M : ℂ) * deltaMod M (finIndexToZZ M j - finIndexToZZ M k) 0) • A := by
        rw [integer_exp_sum_reading hM]
                                -- `exp_sum` を `N` と `l = j_ℤ - k_ℤ` で。準備 1 の読み
    _ = ((M : ℂ) * 0) • A := by
        rw [deltaMod, if_neg hndvd]
                                -- `M_col` は `j_ℤ - k_ℤ` を割り切らない。`def_delta_M`
    _ = (0 : ℂ) • A := by rw [mul_zero]     -- `complex_times_zero_is_zero`
    _ = 0 := zero_smul _ A                   -- `zero_scalar_multiple_is_zero_matrix`

/-- **整数運動量の離散フーリエ逆変換（人手の第 1・2 式の鎖の骨格）**。

族 `x : Fin M → Mat(2,ℂ)^{⊗M}` の変換 `x̂_μ = ∑_k e_{k,μ} x_k` に対し

  `∑_{μ=1}^{N} f_{j,μ} x̂_μ = (M_col)_ℂ x_j`（人手の `j` は Lean の `m`、`k` は `j`）。

人手の第 1 式の 2 行目から `1_ℂ` を外す行までと 1 段ずつ対応する。 -/
theorem inverse_dft_integer (hM : M ≠ 0) (x : Fin M → TensorPow M) (m : Fin M) :
    ∑ μ : Fin M, Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
          * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)) •
        (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ)
          * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)) • x j)
      = (M : ℂ) • x m :=
  calc ∑ μ : Fin M, Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
          * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)) •
        (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ)
          * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)) • x j)
      -- (∵ finite_sum_of_scalar_multiples を右辺から左辺へ、各 μ へ同時適用)
      = ∑ μ : Fin M, ∑ j : Fin M, Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)) •
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)) • x j) := by
        simp_rw [Finset.smul_sum]
      -- (∵ scalar_multiple_is_associative を N^2 個の項へ同時適用)
    _ = ∑ μ : Fin M, ∑ j : Fin M, (Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))
          * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))) • x j := by
        simp_rw [scalar_multiple_is_associative_tensorPow]
      -- (∵ finite_double_sum_of_matrices_interchange (r = s = N))
    _ = ∑ j : Fin M, ∑ μ : Fin M, (Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))
          * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))) • x j :=
        finite_double_sum_of_matrices_interchange _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix を各 k へ同時適用)
    _ = ∑ j : Fin M, (∑ μ : Fin M, Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))
          * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))) • x j := by
        simp_rw [Finset.sum_smul]
      -- (∵ scalar_exp_product を K = ℂ で N^2 個の項へ同時適用)
    _ = ∑ j : Fin M, (∑ μ : Fin M,
          Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)
          + (-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))) • x j := by
        simp_rw [complex_scalar_exp_product]
      -- (∵ 準備 3 の複素数の鎖を全ての (k, μ) へ同時適用)
    _ = ∑ j : Fin M, (∑ μ : Fin M,
          Complex.exp (Complex.I * ((((finIndexToZZ M m - finIndexToZZ M j : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))) • x j := by
        refine Finset.sum_congr rfl fun j _ => ?_
        congr 1
        refine Finset.sum_congr rfl fun μ _ => ?_
        rw [integer_recover_exponent_complex_chain (integer_recover_exponent_real_chain _ _ _)]
      -- (∵ finite_sum_of_matrices_with_single_nonzero_term (q = j)。k ≠ j の項は準備 2 の鎖で O)
    _ = (∑ μ : Fin M,
          Complex.exp (Complex.I * ((((finIndexToZZ M m - finIndexToZZ M m : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))) • x m := by
        exact finite_sum_of_matrices_with_single_nonzero_term _ m
          (fun j hj => integer_recover_off_diagonal_term hM hj (x j))
      -- (∵ ℤ で j_ℤ - j_ℤ = 0)
    _ = (∑ μ : Fin M,
          Complex.exp (Complex.I * ((((0 : ℤ) : ℝ)
            * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ))) • x m := by
        rw [sub_self]
      -- (∵ exp_sum を N と l = 0 で。準備 1 の読み)
    _ = ((M : ℂ) * deltaMod M 0 0) • x m := by
        rw [integer_exp_sum_reading hM]
      -- (∵ 0 - 0 = 0 · M_col なので 0 ≡ 0 (mod M_col)。def_delta_M)
    _ = ((M : ℂ) * 1) • x m := by
        rw [deltaMod, sub_zero, if_pos (dvd_zero _)]
      -- (∵ 1_ℂ は積の単位元。complex_numbers_form_a_field)
    _ = (M : ℂ) • x m := by
        rw [mul_one]

/-- **`recover_Z_Y_from_hat_Z_Y` の第 1 式（`c` を掛ける前）**:
`∑_{μ=1}^{N} exp(i(j_ℝ θ_{μ_ℤ})_ℂ) Ẑ_{μ_ℤ} = (M_col)_ℂ Z_{j_ℤ}`。 -/
theorem recover_integerHatZ (hM : 2 ≤ M) (m : Fin M) :
    ∑ μ : Fin M, Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
          * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)) •
        integerHatZ M (finIndexToZZ M μ)
      = (M : ℂ) • Z m := by
  simp_rw [integerHatZ]                     -- `def_integer_momentum_hatZ` を `N` 個の項へ同時適用
  exact inverse_dft_integer (by omega) Z m

/-- **`recover_Z_Y_from_hat_Z_Y` の第 2 式（`c` を掛ける前）**:
`∑_{μ=1}^{N} exp(i(j_ℝ θ_{μ_ℤ})_ℂ) Ŷ_{μ_ℤ} = (M_col)_ℂ Y_{j_ℤ}`。 -/
theorem recover_integerHatY (hM : 2 ≤ M) (m : Fin M) :
    ∑ μ : Fin M, Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
          * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)) •
        integerHatY M (finIndexToZZ M μ)
      = (M : ℂ) • Y m := by
  simp_rw [integerHatY]                     -- `def_integer_momentum_hatY` を `N` 個の項へ同時適用
  exact inverse_dft_integer (by omega) Y m

/-- **`recover_Z_Y_from_hat_Z_Y` の第 1 式**:
`(M_col)_ℂ^{-1} ∑_{μ=1}^{N} exp(i(j_ℝ θ_{μ_ℤ})_ℂ) Ẑ_{μ_ℤ} = Z_{j_ℤ}`。 -/
theorem Z_eq_inverse_dft_integer (hM : 2 ≤ M) (m : Fin M) :
    ((M : ℂ))⁻¹ • ∑ μ : Fin M, Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
          * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)) •
        integerHatZ M (finIndexToZZ M μ)
      = Z m := by
  rw [recover_integerHatZ hM, scalar_multiple_is_associative_tensorPow,
    inv_mul_cancel₀ (Nat.cast_ne_zero.2 (by omega : M ≠ 0)), one_smul]
                                    -- `scalar_multiple_is_associative`、`c` は逆元、`scalar_multiple_by_one`

/-- **`recover_Z_Y_from_hat_Z_Y` の第 2 式**:
`(M_col)_ℂ^{-1} ∑_{μ=1}^{N} exp(i(j_ℝ θ_{μ_ℤ})_ℂ) Ŷ_{μ_ℤ} = Y_{j_ℤ}`。 -/
theorem Y_eq_inverse_dft_integer (hM : 2 ≤ M) (m : Fin M) :
    ((M : ℂ))⁻¹ • ∑ μ : Fin M, Complex.exp (Complex.I * ((((finIndexToZZ M m : ℤ) : ℝ)
          * thetaInteger M (finIndexToZZ M μ) : ℝ) : ℂ)) •
        integerHatY M (finIndexToZZ M μ)
      = Y m := by
  rw [recover_integerHatY hM, scalar_multiple_is_associative_tensorPow,
    inv_mul_cancel₀ (Nat.cast_ne_zero.2 (by omega : M ≠ 0)), one_smul]
                                    -- `scalar_multiple_is_associative`、`c` は逆元、`scalar_multiple_by_one`

/-! ## 生成 -/

/-- **`recover_Z_Y_from_hat_Z_Y` の「とくに」（生成）**: `Ẑ_{μ_ℤ}, Ŷ_{μ_ℤ}` を全て含み、
単位行列を含み和・スカラー倍・行列の積で閉じる部分集合 `T` は `Mat(2^N, ℂ)` 全体である。 -/
theorem integerHatZ_integerHatY_generate_algebra (hM : 2 ≤ M)
    (T : Set (TensorPow M)) (hT : MatrixClosed M T)
    (hHatZ : ∀ μ : Fin M, integerHatZ M (finIndexToZZ M μ) ∈ T)
    (hHatY : ∀ μ : Fin M, integerHatY M (finIndexToZZ M μ) ∈ T) :
    T = Set.univ := by
  -- 第 1 式と (iii) のスカラー倍・和で `Z_{j_ℤ} ∈ T`
  have hZ : ∀ m : Fin M, Z m ∈ T := by
    intro m
    rw [← Z_eq_inverse_dft_integer hM m]
    apply hT.closedSmul
    apply hT.sum_mem
    intro μ _
    exact hT.closedSmul _ (hHatZ μ)
  -- 第 2 式で同じく `Y_{j_ℤ} ∈ T`
  have hY : ∀ m : Fin M, Y m ∈ T := by
    intro m
    rw [← Y_eq_inverse_dft_integer hM m]
    apply hT.closedSmul
    apply hT.sum_mem
    intro μ _
    exact hT.closedSmul _ (hHatY μ)
  -- `S ⊆ T`、すなわち `T` は (i) も満たして閉じている
  have hZY : ZYClosed M T := { hT with containsZ := hZ, containsY := hY }
  -- `𝒜 ⊆ T` と `𝒜 = Mat(2^N, ℂ)`（`Z_Y_generate_algebra`）
  apply Set.eq_univ_of_forall
  intro X
  have hX : X ∈ ZYGenerated M := by rw [Z_Y_generate_algebra]; trivial
  exact hX T hZY

end Ising2D
