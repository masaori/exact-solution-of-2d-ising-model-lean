/-
# `Ẑ`, `Ŷ` の反交換関係（整数運動量。**具体版**）

対応する人手証明のラベル: `anticommutator_of_hat_Z_Y`
（`structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts` の
`minus_sector_claim_anticommutator_of_hat_Z_Y`）

## 原文の主張（`M_col ∈ ℤ_{≥2}`、`μ, ν ∈ 𝓜̂ = {1, …, M_col}`）

  `[Ẑ_μ, Ẑ_ν]₊ = 2M δ_{ν, μ̄} I`
  `[Ẑ_μ, Ŷ_ν]₊ = 0`
  `[Ŷ_μ, Ŷ_ν]₊ = 2M δ_{ν, μ̄} I`

## 形式化の方針

* 第 1・3 式の主の宣言は `_of_mem` の形（`μ, ν ∈ 𝓜̂`）である。その証明は、本文の第 1 式（第 3 式）の
  「主張の左辺から」始まる 16 行の一続きの式変形と 1 行ずつ対応する一つの `calc` で書く。各段の直前のコメントに
  本文の `(∵ …)` を写した。式の形も本文どおりで、`2_ℂ I` を `(2 : ℂ) • 1` として最後から 2 行目まで保つ。
* 合同式版 `acomm_integerHatZ_integerHatZ`・`acomm_integerHatY_integerHatY`（`μ, ν ∈ ℤ`、`M_col ≠ 0`）は、本文の
  1〜13 行目（`δ^{(M_col)}_{(μ+ν,0)}` の行まで）を同じ段で持つ。本文の 14 行目（`def_hat_index_set` の対の判定）は
  `μ, ν ∈ 𝓜̂` を要するので合同式版には無く、合同式版の最後の 2 段は本文の 15・16 行目
  （`scalar_multiple_is_associative` と `ℂ` の積の結合律・交換律）を `δ^{(M_col)}_{(μ+ν,0)}` のまま当てたものである。
  ほかのファイルが合同式版を引くので、合同式版も残す。
* 本文の準備の `e_{j,λ} := exp((-i)(j_ℝθ_λ)_ℂ)` は、定義も記法も増やさず式 `Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M λ : ℝ) : ℂ))` のまま書く
  （`integerHatZ`・`integerHatY` の定義が持つ係数そのもの）。
* 本文の準備 1（添字の対角）は `hatZY_index_diagonal_delta_self`（`j = k` で `δ = 1_ℂ`）、
  `hatZY_index_diagonal_delta_of_ne`（`j ≠ k` で `δ = 0_ℂ`）、`hatZY_index_diagonal_phase_mul_delta_of_ne`
  （その帰結の 2 行の鎖 `(e_{j,λ}e_{k,λ'})δ = (e_{j,λ}e_{k,λ'})0_ℂ = 0_ℂ`）として立てる。
* 本文が引く演算律は、プロジェクトの具体版で引く: `scalar_multiple_is_associative` は
  `scalar_multiple_is_associative_tensorPow`、`finite_sum_of_scalar_multiples_of_one_matrix` は
  `finite_sum_smul_one_tensorPow`（項の個数 `N ≥ 1` を `r + 1` の形に読む包み `finite_sum_smul_one_tensorPow_of_ne_zero`）、
  `finite_sum_with_single_nonzero_term` は `finite_sum_with_single_nonzero_term_fintype`、`complex_times_zero_is_zero` は
  `complex_times_zero_is_zero`、`complex_numbers_form_a_field` の積の単位元・結合律・交換律は
  `complex_numbers_form_a_field_mul_one`・`_mul_assoc`・`_mul_comm`。
* 準備 2 の複素数の鎖（`anticomm_exponent_complex_chain`）と、`exp_sum` を人手の読みの形に当てた
  `exp_sum_as_I_mul_real` は、位相の角度に依らないので (+) の側のファイルのものを使う。

## (+) の側との違い（本文の注のとおり）

* 位相の角度が `θ~_μ = 2π(μ−1/2)/M` から `θ_μ = 2πμ/M` に変わり、準備 2 の `κ` は `−(μ+ν−1)` から `−(μ+ν)` になる。
  実数の鎖は `1/2 + 1/2 = 1` の段が無くなり、`integer_anticomm_exponent_real_chain` として置き直した。
* 本文の `Ẑ_μ` の位相 `exp((−i)(j_ℝθ_μ)_ℂ)` は定義（`integerHatZ`・`integerHatY`）がそのまま持つので、
  (+) の側の `checkPhase` を人手の `e_{j,λ}` と読む段は無い。
* デルタの段は `δ^M_{(κ,0)} = δ^M_{(μ+ν,0)}`（`deltaMod_neg_add_zero`）で、続けて `def_hat_index_set` の対の判定
  （`integerMomentum_delta_pair`）で `δ_{ν, μ̄}` にする。対の判定は `M_col ≥ 2` を要するので、`_of_mem` の形は `2 ≤ M` を仮定する。
* 本文は `[Ŷ_μ, Ẑ_ν]₊` を述べないので、その宣言は置かない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumFourier
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumIndexSet
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimAnticommutatorCheckZY
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumWithSingleNonzeroTerm
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

variable {M : ℕ}

/-! 本文の準備の `e_{j,λ} := exp((-i)(j_ℝθ_λ)_ℂ) ∈ ℂ`（`def_integer_momentum_hatZ` の係数）は、定義を増やさずに
式 `Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M λ : ℝ) : ℂ))` のまま書く。 -/

/-! ## 本文の準備 1（添字の対角） -/

/-- **本文の準備 1 の前半**: `j = k` なら `δ^{(M_col)}_{(j_ℤ,k_ℤ)} = 1_ℂ`
（`j_ℤ − k_ℤ = 0 = 0·M_col`。`def_delta_M`）。人手の `δ^{(M_col)}_{(j_ℤ,k_ℤ)}` は Lean の `deltaM j k`
（`deltaMod M (finIndexToZZ M j) (finIndexToZZ M k)`）で、計算は `deltaM_self` が持つ。 -/
theorem hatZY_index_diagonal_delta_self (j : Fin M) : deltaM j j = 1 :=
  deltaM_self j

/-- **本文の準備 1 の後半**: `j ≠ k` なら `δ^{(M_col)}_{(j_ℤ,k_ℤ)} = 0_ℂ`
（`ι_{ℕ→ℤ}` の単射性で `j_ℤ ≠ k_ℤ`、`0 < |j_ℤ − k_ℤ| ≤ M_col − 1 < M_col` なので `M_col ∤ j_ℤ − k_ℤ`。`def_delta_M`）。
計算は `deltaM_of_ne`（単射性 `finIndexToZZ_bijective_onto_index_set` と範囲の議論 `deltaM_of_image_ne`）が持つ。 -/
theorem hatZY_index_diagonal_delta_of_ne {j k : Fin M} (h : j ≠ k) : deltaM j k = 0 :=
  deltaM_of_ne h

/-- **本文の準備 1 の鎖**: `λ, λ' ∈ ℤ`、`j ≠ k` について `(e_{j,λ}e_{k,λ'}) δ^{(M_col)}_{(j_ℤ,k_ℤ)} = 0_ℂ`。
本文の 2 行に 1 段ずつ対応する。 -/
theorem hatZY_index_diagonal_phase_mul_delta_of_ne (lam lam' : ℤ) {j k : Fin M} (h : j ≠ k) :
    (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M lam : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M lam' : ℝ) : ℂ))) * deltaM j k = 0 :=
  calc (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M lam : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M lam' : ℝ) : ℂ))) * deltaM j k
      -- (∵ 準備 1)
      = (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M lam : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M lam' : ℝ) : ℂ))) * 0 := by
        rw [hatZY_index_diagonal_delta_of_ne h]
      -- (∵ complex_times_zero_is_zero)
    _ = 0 := complex_times_zero_is_zero _

/-! ## 本文の行に当てる演算律の形 -/

/-- 本文の `finite_sum_of_scalar_multiples_of_one_matrix` を `Mat(2^{M_col}, ℂ)` で、項の個数 `n ≥ 1` の和に当てた形。
具体版 `finite_sum_smul_one_tensorPow` は項の個数を `r + 1` で述べるので、`n ≠ 0` から `n = r + 1` と読む。 -/
theorem finite_sum_smul_one_tensorPow_of_ne_zero {K : ℕ} :
    ∀ (n : ℕ), n ≠ 0 → ∀ (c : Fin n → ℂ) (A : TensorPow K), ∑ j, c j • A = (∑ j, c j) • A
  | 0, h, _, _ => absurd rfl h
  | r + 1, _, c, A => finite_sum_smul_one_tensorPow r c A

/-- （読み）本文の `anticommutator_of_Z_and_Y` の行の注「右辺の `2Iδ` を、`2_ℂ I` の `δ` 倍と書いた」:
`(2_ℂ δ) I = δ (2_ℂ I)`（`ℂ` の積の交換律と `scalar_multiple_is_associative`）。 -/
theorem two_mul_smul_one_eq_smul_two_smul_one (δ : ℂ) :
    (2 * δ) • (1 : TensorPow M) = δ • ((2 : ℂ) • (1 : TensorPow M)) :=
  calc (2 * δ) • (1 : TensorPow M)
      = (δ * 2) • (1 : TensorPow M) := by
        rw [complex_numbers_form_a_field_mul_comm 2 δ]               -- ℂ の積の交換律
    _ = δ • ((2 : ℂ) • (1 : TensorPow M)) :=
        (scalar_multiple_is_associative_tensorPow δ 2 1).symm         -- `scalar_multiple_is_associative`

/-- 人手の行 `δ^{(M_col)}_{(κ,0)} = δ^{(M_col)}_{(μ+ν,0)}`（`κ = -(μ+ν)`。`def_delta_M`）:
`κ - 0 = -(μ+ν)` なので `κ ≡ 0 ⟺ μ+ν ≡ 0 (mod M_col)`。 -/
theorem deltaMod_neg_add_zero (M : ℕ) (μ ν : ℤ) :
    deltaMod M (-(μ + ν)) 0 = deltaMod M (μ + ν) 0 := by
  rw [deltaMod, deltaMod, sub_zero, sub_zero]
  simp only [dvd_neg]

/-- **準備 2 の実数の鎖（整数運動量）**: `j_ℝθ_μ + j_ℝθ_ν = -(2π j_ℝ κ_ℝ / (M_col)_ℝ)`（`κ = -(μ+ν)`）。
人手の `j` は Lean の `k` である。人手の 12 行に 1 段ずつ対応する（`2π` は Lean では積 `2 * Real.pi`）。 -/
theorem integer_anticomm_exponent_real_chain (k μ ν : ℤ) :
    (k : ℝ) * thetaInteger M μ + (k : ℝ) * thetaInteger M ν
      = -(2 * Real.pi * (k : ℝ) * ((-(μ + ν) : ℤ) : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ)) :=
  calc (k : ℝ) * thetaInteger M μ + (k : ℝ) * thetaInteger M ν
      = (k : ℝ) * (thetaInteger M μ + thetaInteger M ν) := (mul_add _ _ _).symm  -- ℝ の分配法則
    _ = (k : ℝ) * (2 * Real.pi * (μ : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ)
          + 2 * Real.pi * (ν : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ)) := by
        rw [thetaInteger, thetaInteger]                               -- θ の定義を 2 箇所へ同時適用（def_theta_integer_momentum）
    _ = (k : ℝ) * ((2 * Real.pi * (μ : ℝ) + 2 * Real.pi * (ν : ℝ)) / ((inclusionNNtoZZ M : ℤ) : ℝ)) := by
        rw [← add_div]          -- `(M_col)_ℝ ≠ 0` を分母とする分数の和（Lean の `add_div` は `≠ 0` を要しない）
    _ = (k : ℝ) * (2 * Real.pi * ((μ : ℝ) + (ν : ℝ)) / ((inclusionNNtoZZ M : ℤ) : ℝ)) := by
        rw [← mul_add]                                                -- ℝ の分配法則
    _ = (k : ℝ) * (2 * Real.pi * (-(-((μ : ℝ) + (ν : ℝ)))) / ((inclusionNNtoZZ M : ℤ) : ℝ)) := by
        rw [neg_neg]                                                  -- ℝ で `-(-x) = x`
    _ = (k : ℝ) * (2 * Real.pi * (-((-(μ + ν) : ℤ) : ℝ)) / ((inclusionNNtoZZ M : ℤ) : ℝ)) := by
        -- ι_{ℤ→ℝ} は和と零を保つので加法の逆元を保ち、κ_ℝ = -(μ_ℝ + ν_ℝ)（def_theta_tilde の ι）
        rw [inclusion_zz_to_rr_preserves_negation (μ + ν), inclusion_zz_to_rr_preserves_sum μ ν]
    _ = (k : ℝ) * (2 * Real.pi * (-((-(μ + ν) : ℤ) : ℝ))) / ((inclusionNNtoZZ M : ℤ) : ℝ) :=
        (mul_div_assoc _ _ _).symm                                    -- ℝ で `a(b/c) = (ab)/c`
    _ = (k : ℝ) * (-(2 * Real.pi * ((-(μ + ν) : ℤ) : ℝ))) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [real_times_negation_is_negation_of_product (2 * Real.pi)]  -- `real_times_negation_is_negation_of_product`（`x → 2π`、`t → κ_ℝ`）
    _ = (-((k : ℝ) * (2 * Real.pi * ((-(μ + ν) : ℤ) : ℝ)))) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [real_times_negation_is_negation_of_product (k : ℝ)]       -- `real_times_negation_is_negation_of_product`（`x → j_ℝ`、`t → 2πκ_ℝ`）
    _ = (-((k : ℝ) * (2 * Real.pi) * ((-(μ + ν) : ℤ) : ℝ))) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [← mul_assoc (k : ℝ)]                                      -- ℝ の積の結合律
    _ = (-(2 * Real.pi * (k : ℝ) * ((-(μ + ν) : ℤ) : ℝ))) / ((inclusionNNtoZZ M : ℤ) : ℝ) := by
        rw [mul_comm (k : ℝ) (2 * Real.pi)]                           -- ℝ の積の交換律
    _ = -(2 * Real.pi * (k : ℝ) * ((-(μ + ν) : ℤ) : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ)) := neg_div _ _
                                                                      -- ℝ で `(-a)/c = -(a/c)`

/-! ## 第 1・3 式の合同式版（`μ, ν ∈ ℤ`。本文の 1〜13 行目） -/

/-- **`anticommutator_of_hat_Z_Y`** 第 1 式（合同式版）: `[Ẑ_μ, Ẑ_ν]₊ = 2M δ^M_{(μ+ν,0)} I`。
本文の第 1 式の 1〜13 行目に 1 段ずつ対応し、最後の 2 段は本文の 15・16 行目を `δ^{(M_col)}_{(μ+ν,0)}` のまま当てたもの。 -/
theorem acomm_integerHatZ_integerHatZ (hM : M ≠ 0) (μ ν : ℤ) :
    acomm (integerHatZ M μ) (integerHatZ M ν)
      = (2 * (M : ℂ) * deltaMod M (μ + ν) 0) • (1 : TensorPow M) := by
  have hM0 : M ≠ 0 := hM
  calc acomm (integerHatZ M μ) (integerHatZ M ν)
      -- (∵ def_integer_momentum_hatZ を 2 箇所へ同時適用)
      = acomm (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Z j) (∑ k : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)) • Z k) := by
        rw [integerHatZ, integerHatZ]
      -- (∵ anticommutator_of_finite_sums_of_scalar_multiples (n = 2^N, r = s = N))
    _ = ∑ j : Fin M, ∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • acomm (Z j) (Z k) :=
        acomm_sum_smul _ _ _ _
      -- (∵ anticommutator_of_Z_and_Y を N² 個の項へ同時適用。右辺の 2Iδ を、2_ℂ I の δ 倍と書いた)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • (deltaM j k • ((2 : ℂ) • (1 : TensorPow M))) := by
        refine Finset.sum_congr rfl fun j _ => Finset.sum_congr rfl fun k _ => ?_
        rw [anticomm_Z_Z, two_mul_smul_one_eq_smul_two_smul_one]
      -- (∵ scalar_multiple_is_associative を N² 個の項へ同時適用)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          ((Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) • ((2 : ℂ) • (1 : TensorPow M)) := by
        refine Finset.sum_congr rfl fun j _ => Finset.sum_congr rfl fun k _ => ?_
        exact scalar_multiple_is_associative_tensorPow _ _ _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix を各 j へ同時適用)
    _ = ∑ j : Fin M,
          (∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) • ((2 : ℂ) • (1 : TensorPow M)) := by
        refine Finset.sum_congr rfl fun j _ => ?_
        exact finite_sum_smul_one_tensorPow_of_ne_zero M hM0 _ _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix)
    _ = (∑ j : Fin M, ∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k)
          • ((2 : ℂ) • (1 : TensorPow M)) :=
        finite_sum_smul_one_tensorPow_of_ne_zero M hM0 _ _
      -- (∵ finite_sum_with_single_nonzero_term を各 j へ n = j で同時適用。k ≠ j の項は準備 1 の鎖で 0_ℂ)
    _ = (∑ j : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j j) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        exact finite_sum_with_single_nonzero_term_fintype
          (fun k => (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) j
          (fun k hk => hatZY_index_diagonal_phase_mul_delta_of_ne μ ν (Ne.symm hk))
      -- (∵ 準備 1 を各 j へ同時適用)
    _ = (∑ j : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * 1) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [hatZY_index_diagonal_delta_self j]
      -- (∵ 1_ℂ は積の単位元 (complex_numbers_form_a_field))
    _ = (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [complex_numbers_form_a_field_mul_one]
      -- (∵ scalar_exp_product を K = ℂ で各 j へ同時適用)
    _ = (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)
            + (-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
          • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [complex_scalar_exp_product]
      -- (∵ 準備 2 の複素数の鎖を各 j へ同時適用)
    _ = (∑ j : Fin M, Complex.exp (Complex.I * ((2 * Real.pi * ((finIndexToZZ M j : ℤ) : ℝ)
            * ((-(μ + ν) : ℤ) : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ) : ℝ) : ℂ)))
          • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [anticomm_exponent_complex_chain
          (integer_anticomm_exponent_real_chain (M := M) (finIndexToZZ M j) μ ν)]
      -- (∵ exp_sum を N と κ で。準備 2 の読み)
    _ = ((M : ℂ) * deltaMod M (-(μ + ν)) 0) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [exp_sum_as_I_mul_real hM0]
      -- (∵ κ - 0 = -(μ+ν) なので κ ≡ 0 ⟺ μ+ν ≡ 0 (mod M_col)。def_delta_M)
    _ = ((M : ℂ) * deltaMod M (μ + ν) 0) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [deltaMod_neg_add_zero]
      -- (∵ scalar_multiple_is_associative)
    _ = (((M : ℂ) * (deltaMod M (μ + ν) 0)) * 2) • (1 : TensorPow M) :=
        scalar_multiple_is_associative_tensorPow _ _ _
      -- (∵ ℂ の積の結合律と交換律。complex_numbers_form_a_field)
    _ = (2 * (M : ℂ) * (deltaMod M (μ + ν) 0)) • (1 : TensorPow M) := by
        rw [complex_numbers_form_a_field_mul_comm _ 2, ← complex_numbers_form_a_field_mul_assoc]

/-- **`anticommutator_of_hat_Z_Y`** 第 3 式（合同式版）: `[Ŷ_μ, Ŷ_ν]₊ = 2M δ^M_{(μ+ν,0)} I`。
本文の第 3 式の 1〜13 行目に 1 段ずつ対応し、最後の 2 段は本文の 15・16 行目を `δ^{(M_col)}_{(μ+ν,0)}` のまま当てたもの。 -/
theorem acomm_integerHatY_integerHatY (hM : M ≠ 0) (μ ν : ℤ) :
    acomm (integerHatY M μ) (integerHatY M ν)
      = (2 * (M : ℂ) * deltaMod M (μ + ν) 0) • (1 : TensorPow M) := by
  have hM0 : M ≠ 0 := hM
  calc acomm (integerHatY M μ) (integerHatY M ν)
      -- (∵ def_integer_momentum_hatY を 2 箇所へ同時適用)
      = acomm (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Y j) (∑ k : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)) • Y k) := by
        rw [integerHatY, integerHatY]
      -- (∵ anticommutator_of_finite_sums_of_scalar_multiples (n = 2^N, r = s = N))
    _ = ∑ j : Fin M, ∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • acomm (Y j) (Y k) :=
        acomm_sum_smul _ _ _ _
      -- (∵ anticommutator_of_Z_and_Y を N² 個の項へ同時適用。右辺の 2Iδ を、2_ℂ I の δ 倍と書いた)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • (deltaM j k • ((2 : ℂ) • (1 : TensorPow M))) := by
        refine Finset.sum_congr rfl fun j _ => Finset.sum_congr rfl fun k _ => ?_
        rw [anticomm_Y_Y, two_mul_smul_one_eq_smul_two_smul_one]
      -- (∵ scalar_multiple_is_associative を N² 個の項へ同時適用)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          ((Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) • ((2 : ℂ) • (1 : TensorPow M)) := by
        refine Finset.sum_congr rfl fun j _ => Finset.sum_congr rfl fun k _ => ?_
        exact scalar_multiple_is_associative_tensorPow _ _ _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix を各 j へ同時適用)
    _ = ∑ j : Fin M,
          (∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) • ((2 : ℂ) • (1 : TensorPow M)) := by
        refine Finset.sum_congr rfl fun j _ => ?_
        exact finite_sum_smul_one_tensorPow_of_ne_zero M hM0 _ _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix)
    _ = (∑ j : Fin M, ∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k)
          • ((2 : ℂ) • (1 : TensorPow M)) :=
        finite_sum_smul_one_tensorPow_of_ne_zero M hM0 _ _
      -- (∵ finite_sum_with_single_nonzero_term を各 j へ n = j で同時適用。k ≠ j の項は準備 1 の鎖で 0_ℂ)
    _ = (∑ j : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j j) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        exact finite_sum_with_single_nonzero_term_fintype
          (fun k => (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) j
          (fun k hk => hatZY_index_diagonal_phase_mul_delta_of_ne μ ν (Ne.symm hk))
      -- (∵ 準備 1 を各 j へ同時適用)
    _ = (∑ j : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * 1) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [hatZY_index_diagonal_delta_self j]
      -- (∵ 1_ℂ は積の単位元 (complex_numbers_form_a_field))
    _ = (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [complex_numbers_form_a_field_mul_one]
      -- (∵ scalar_exp_product を K = ℂ で各 j へ同時適用)
    _ = (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)
            + (-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
          • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [complex_scalar_exp_product]
      -- (∵ 準備 2 の複素数の鎖を各 j へ同時適用)
    _ = (∑ j : Fin M, Complex.exp (Complex.I * ((2 * Real.pi * ((finIndexToZZ M j : ℤ) : ℝ)
            * ((-(μ + ν) : ℤ) : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ) : ℝ) : ℂ)))
          • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [anticomm_exponent_complex_chain
          (integer_anticomm_exponent_real_chain (M := M) (finIndexToZZ M j) μ ν)]
      -- (∵ exp_sum を N と κ で。準備 2 の読み)
    _ = ((M : ℂ) * deltaMod M (-(μ + ν)) 0) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [exp_sum_as_I_mul_real hM0]
      -- (∵ κ - 0 = -(μ+ν) なので κ ≡ 0 ⟺ μ+ν ≡ 0 (mod M_col)。def_delta_M)
    _ = ((M : ℂ) * deltaMod M (μ + ν) 0) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [deltaMod_neg_add_zero]
      -- (∵ scalar_multiple_is_associative)
    _ = (((M : ℂ) * (deltaMod M (μ + ν) 0)) * 2) • (1 : TensorPow M) :=
        scalar_multiple_is_associative_tensorPow _ _ _
      -- (∵ ℂ の積の結合律と交換律。complex_numbers_form_a_field)
    _ = (2 * (M : ℂ) * (deltaMod M (μ + ν) 0)) • (1 : TensorPow M) := by
        rw [complex_numbers_form_a_field_mul_comm _ 2, ← complex_numbers_form_a_field_mul_assoc]

/-- **`anticommutator_of_hat_Z_Y`** 第 2 式: `[Ẑ_μ, Ŷ_ν]₊ = 0`（二重和のすべての項が `0`）。 -/
theorem acomm_integerHatZ_integerHatY (μ ν : ℤ) :
    acomm (integerHatZ M μ) (integerHatY M ν) = 0 := by
  have hzero (c : ℂ) : c • (0 : TensorPow M) = 0 := by
    apply Matrix.ext
    intro i j
    have hfin := congrArg
      (fun A : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ =>
        A (finFunctionFinEquiv i) (finFunctionFinEquiv j))
      (matrix_smul_zero_matrix (m := 2 ^ M) (n := 2 ^ M) c)
    simpa only [Matrix.smul_apply, Matrix.zero_apply] using hfin
  calc acomm (integerHatZ M μ) (integerHatY M ν)
      -- (∵ def_integer_momentum_hatZ, def_integer_momentum_hatY)
      = acomm (∑ j : Fin M, Complex.exp ((-Complex.I)
              * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Z j)
          (∑ k : Fin M, Complex.exp ((-Complex.I)
              * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)) • Y k) := by
        rw [integerHatZ, integerHatY]
      -- (∵ anticommutator_of_finite_sums_of_scalar_multiples)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))
            * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
            • acomm (Z j) (Y k) :=
        acomm_sum_smul _ _ _ _
      -- (∵ anticommutator_of_Z_and_Y を N² 個の項へ同時適用。右辺の 0 は零行列 O)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))
            * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
            • (0 : TensorPow M) := by
        simp_rw [anticomm_Z_Y]
      -- (∵ scalar_multiple_of_zero_matrix を N² 個の項へ同時適用)
    _ = ∑ j : Fin M, ∑ k : Fin M, (0 : TensorPow M) := by
        simp_rw [hzero]
      -- (∵ finite_sum_of_zero_matrices を各 j へ、続けて外側の和へ)
    _ = 0 := by simp_rw [Finset.sum_const_zero]

/-! ## `μ, ν ∈ 𝓜̂` に絞った形（原文の主張そのもの。本文の 16 行の一続きの式変形） -/

/-- **`anticommutator_of_hat_Z_Y`** 第 1 式: `μ, ν ∈ 𝓜̂` では `[Ẑ_μ, Ẑ_ν]₊ = 2M δ_{ν, μ̄} I`。
本文の第 1 式の 16 行に 1 段ずつ対応する。 -/
theorem acomm_integerHatZ_integerHatZ_of_mem (hM : 2 ≤ M) {μ ν : ℤ}
    (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) :
    acomm (integerHatZ M μ) (integerHatZ M ν)
      = (2 * (M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0))
          • (1 : TensorPow M) := by
  have hM0 : M ≠ 0 := by omega
  calc acomm (integerHatZ M μ) (integerHatZ M ν)
      -- (∵ def_integer_momentum_hatZ を 2 箇所へ同時適用)
      = acomm (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Z j) (∑ k : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)) • Z k) := by
        rw [integerHatZ, integerHatZ]
      -- (∵ anticommutator_of_finite_sums_of_scalar_multiples (n = 2^N, r = s = N))
    _ = ∑ j : Fin M, ∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • acomm (Z j) (Z k) :=
        acomm_sum_smul _ _ _ _
      -- (∵ anticommutator_of_Z_and_Y を N² 個の項へ同時適用。右辺の 2Iδ を、2_ℂ I の δ 倍と書いた)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • (deltaM j k • ((2 : ℂ) • (1 : TensorPow M))) := by
        refine Finset.sum_congr rfl fun j _ => Finset.sum_congr rfl fun k _ => ?_
        rw [anticomm_Z_Z, two_mul_smul_one_eq_smul_two_smul_one]
      -- (∵ scalar_multiple_is_associative を N² 個の項へ同時適用)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          ((Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) • ((2 : ℂ) • (1 : TensorPow M)) := by
        refine Finset.sum_congr rfl fun j _ => Finset.sum_congr rfl fun k _ => ?_
        exact scalar_multiple_is_associative_tensorPow _ _ _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix を各 j へ同時適用)
    _ = ∑ j : Fin M,
          (∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) • ((2 : ℂ) • (1 : TensorPow M)) := by
        refine Finset.sum_congr rfl fun j _ => ?_
        exact finite_sum_smul_one_tensorPow_of_ne_zero M hM0 _ _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix)
    _ = (∑ j : Fin M, ∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k)
          • ((2 : ℂ) • (1 : TensorPow M)) :=
        finite_sum_smul_one_tensorPow_of_ne_zero M hM0 _ _
      -- (∵ finite_sum_with_single_nonzero_term を各 j へ n = j で同時適用。k ≠ j の項は準備 1 の鎖で 0_ℂ)
    _ = (∑ j : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j j) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        exact finite_sum_with_single_nonzero_term_fintype
          (fun k => (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) j
          (fun k hk => hatZY_index_diagonal_phase_mul_delta_of_ne μ ν (Ne.symm hk))
      -- (∵ 準備 1 を各 j へ同時適用)
    _ = (∑ j : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * 1) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [hatZY_index_diagonal_delta_self j]
      -- (∵ 1_ℂ は積の単位元 (complex_numbers_form_a_field))
    _ = (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [complex_numbers_form_a_field_mul_one]
      -- (∵ scalar_exp_product を K = ℂ で各 j へ同時適用)
    _ = (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)
            + (-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
          • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [complex_scalar_exp_product]
      -- (∵ 準備 2 の複素数の鎖を各 j へ同時適用)
    _ = (∑ j : Fin M, Complex.exp (Complex.I * ((2 * Real.pi * ((finIndexToZZ M j : ℤ) : ℝ)
            * ((-(μ + ν) : ℤ) : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ) : ℝ) : ℂ)))
          • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [anticomm_exponent_complex_chain
          (integer_anticomm_exponent_real_chain (M := M) (finIndexToZZ M j) μ ν)]
      -- (∵ exp_sum を N と κ で。準備 2 の読み)
    _ = ((M : ℂ) * deltaMod M (-(μ + ν)) 0) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [exp_sum_as_I_mul_real hM0]
      -- (∵ κ - 0 = -(μ+ν) なので κ ≡ 0 ⟺ μ+ν ≡ 0 (mod M_col)。def_delta_M)
    _ = ((M : ℂ) * deltaMod M (μ + ν) 0) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [deltaMod_neg_add_zero]
      -- (∵ def_hat_index_set の対の判定 (μ, ν ∈ 𝓜̂))
    _ = ((M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0)) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [integerMomentum_delta_pair hM hμ hν]
      -- (∵ scalar_multiple_is_associative)
    _ = (((M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0)) * 2) • (1 : TensorPow M) :=
        scalar_multiple_is_associative_tensorPow _ _ _
      -- (∵ ℂ の積の結合律と交換律。complex_numbers_form_a_field)
    _ = (2 * (M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0)) • (1 : TensorPow M) := by
        rw [complex_numbers_form_a_field_mul_comm _ 2, ← complex_numbers_form_a_field_mul_assoc]

/-- **`anticommutator_of_hat_Z_Y`** 第 3 式: `μ, ν ∈ 𝓜̂` では `[Ŷ_μ, Ŷ_ν]₊ = 2M δ_{ν, μ̄} I`。
本文の第 3 式の 16 行に 1 段ずつ対応する。 -/
theorem acomm_integerHatY_integerHatY_of_mem (hM : 2 ≤ M) {μ ν : ℤ}
    (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) :
    acomm (integerHatY M μ) (integerHatY M ν)
      = (2 * (M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0))
          • (1 : TensorPow M) := by
  have hM0 : M ≠ 0 := by omega
  calc acomm (integerHatY M μ) (integerHatY M ν)
      -- (∵ def_integer_momentum_hatY を 2 箇所へ同時適用)
      = acomm (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Y j) (∑ k : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)) • Y k) := by
        rw [integerHatY, integerHatY]
      -- (∵ anticommutator_of_finite_sums_of_scalar_multiples (n = 2^N, r = s = N))
    _ = ∑ j : Fin M, ∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • acomm (Y j) (Y k) :=
        acomm_sum_smul _ _ _ _
      -- (∵ anticommutator_of_Z_and_Y を N² 個の項へ同時適用。右辺の 2Iδ を、2_ℂ I の δ 倍と書いた)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • (deltaM j k • ((2 : ℂ) • (1 : TensorPow M))) := by
        refine Finset.sum_congr rfl fun j _ => Finset.sum_congr rfl fun k _ => ?_
        rw [anticomm_Y_Y, two_mul_smul_one_eq_smul_two_smul_one]
      -- (∵ scalar_multiple_is_associative を N² 個の項へ同時適用)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          ((Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) • ((2 : ℂ) • (1 : TensorPow M)) := by
        refine Finset.sum_congr rfl fun j _ => Finset.sum_congr rfl fun k _ => ?_
        exact scalar_multiple_is_associative_tensorPow _ _ _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix を各 j へ同時適用)
    _ = ∑ j : Fin M,
          (∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) • ((2 : ℂ) • (1 : TensorPow M)) := by
        refine Finset.sum_congr rfl fun j _ => ?_
        exact finite_sum_smul_one_tensorPow_of_ne_zero M hM0 _ _
      -- (∵ finite_sum_of_scalar_multiples_of_one_matrix)
    _ = (∑ j : Fin M, ∑ k : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k)
          • ((2 : ℂ) • (1 : TensorPow M)) :=
        finite_sum_smul_one_tensorPow_of_ne_zero M hM0 _ _
      -- (∵ finite_sum_with_single_nonzero_term を各 j へ n = j で同時適用。k ≠ j の項は準備 1 の鎖で 0_ℂ)
    _ = (∑ j : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j j) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        exact finite_sum_with_single_nonzero_term_fintype
          (fun k => (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * deltaM j k) j
          (fun k hk => hatZY_index_diagonal_phase_mul_delta_of_ne μ ν (Ne.symm hk))
      -- (∵ 準備 1 を各 j へ同時適用)
    _ = (∑ j : Fin M, (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) * 1) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [hatZY_index_diagonal_delta_self j]
      -- (∵ 1_ℂ は積の単位元 (complex_numbers_form_a_field))
    _ = (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ))) • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [complex_numbers_form_a_field_mul_one]
      -- (∵ scalar_exp_product を K = ℂ で各 j へ同時適用)
    _ = (∑ j : Fin M, Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)
            + (-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
          • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [complex_scalar_exp_product]
      -- (∵ 準備 2 の複素数の鎖を各 j へ同時適用)
    _ = (∑ j : Fin M, Complex.exp (Complex.I * ((2 * Real.pi * ((finIndexToZZ M j : ℤ) : ℝ)
            * ((-(μ + ν) : ℤ) : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ) : ℝ) : ℂ)))
          • ((2 : ℂ) • (1 : TensorPow M)) := by
        congr 1
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [anticomm_exponent_complex_chain
          (integer_anticomm_exponent_real_chain (M := M) (finIndexToZZ M j) μ ν)]
      -- (∵ exp_sum を N と κ で。準備 2 の読み)
    _ = ((M : ℂ) * deltaMod M (-(μ + ν)) 0) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [exp_sum_as_I_mul_real hM0]
      -- (∵ κ - 0 = -(μ+ν) なので κ ≡ 0 ⟺ μ+ν ≡ 0 (mod M_col)。def_delta_M)
    _ = ((M : ℂ) * deltaMod M (μ + ν) 0) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [deltaMod_neg_add_zero]
      -- (∵ def_hat_index_set の対の判定 (μ, ν ∈ 𝓜̂))
    _ = ((M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0)) • ((2 : ℂ) • (1 : TensorPow M)) := by
        rw [integerMomentum_delta_pair hM hμ hν]
      -- (∵ scalar_multiple_is_associative)
    _ = (((M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0)) * 2) • (1 : TensorPow M) :=
        scalar_multiple_is_associative_tensorPow _ _ _
      -- (∵ ℂ の積の結合律と交換律。complex_numbers_form_a_field)
    _ = (2 * (M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0)) • (1 : TensorPow M) := by
        rw [complex_numbers_form_a_field_mul_comm _ 2, ← complex_numbers_form_a_field_mul_assoc]

end Ising2D
