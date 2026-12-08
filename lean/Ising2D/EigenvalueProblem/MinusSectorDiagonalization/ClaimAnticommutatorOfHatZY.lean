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

(+) の側の同じ形の主張 `anticommutator_of_check_Z_Y` の具体版
（`DiagonalizationAndExponentialForm/ClaimAnticommutatorCheckZY.lean`）と同じ構成で書く。

* まず `μ, ν ∈ ℤ` 全体で `δ^M_{(μ+ν,0)}`（合同式の形）で述べ、そのあと `def_hat_index_set` の対の判定
  （`Ising2D.integerMomentum_delta_pair`）で `μ, ν ∈ 𝓜̂` の場合の `δ_{ν, μ̄}` に落とす。
* 第 1〜3 式の証明は原文の一続きの式変形と 1 行ずつ対応する `calc` で書く。各行の根拠は行の直前のコメントに
  原文の `(∵ …)` を写した。
* 準備 1 の二重和の対角への縮約（`sum_sum_smul_two_deltaM_smul_one`）、準備 2 の複素数の鎖
  （`anticomm_exponent_complex_chain`）、`exp_sum` を人手の読みの形に当てた `exp_sum_as_I_mul_real` は、
  位相の角度に依らないので (+) の側のファイルのものを使う。

## (+) の側との違い（本文の注のとおり）

* 位相の角度が `θ~_μ = 2π(μ−1/2)/M` から `θ_μ = 2πμ/M` に変わり、準備 2 の `κ` は `−(μ+ν−1)` から `−(μ+ν)` になる。
  実数の鎖は `1/2 + 1/2 = 1` の段が無くなり、`integer_anticomm_exponent_real_chain` として置き直した。
* 本文の `Ẑ_μ` の位相 `exp((−i)(j_ℝθ_μ)_ℂ)` は定義（`integerHatZ`・`integerHatY`）がそのまま持つので、
  (+) の側の `checkPhase` を人手の `e_{j,λ}` と読む段は無い。
* デルタの段は `δ^M_{(κ,0)} = δ^M_{(μ+ν,0)}`（`deltaMod_neg_add_zero`）で、最後に `def_hat_index_set` の対の判定で
  `δ_{ν, μ̄}` にする。対の判定は `M_col ≥ 2` を要するので、`_of_mem` の形は `2 ≤ M` を仮定する。
* 本文は `[Ŷ_μ, Ẑ_ν]₊` を述べないので、その宣言は置かない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumFourier
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumIndexSet
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimAnticommutatorCheckZY

namespace Ising2D

variable {M : ℕ}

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

/-! ## 原文の 3 つの反交換関係（`μ, ν ∈ ℤ` 版） -/

/-- **`anticommutator_of_hat_Z_Y`** 第 1 式（合同式版）: `[Ẑ_μ, Ẑ_ν]₊ = 2M δ^M_{(μ+ν,0)} I`。 -/
theorem acomm_integerHatZ_integerHatZ (hM : M ≠ 0) (μ ν : ℤ) :
    acomm (integerHatZ M μ) (integerHatZ M ν)
      = (2 * (M : ℂ) * deltaMod M (μ + ν) 0) • (1 : TensorPow M) := by
  calc acomm (integerHatZ M μ) (integerHatZ M ν)
      -- (∵ def_integer_momentum_hatZ を 2 箇所へ同時適用)
      = acomm (∑ j : Fin M, Complex.exp ((-Complex.I)
              * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Z j)
          (∑ k : Fin M, Complex.exp ((-Complex.I)
              * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)) • Z k) := by
        rw [integerHatZ, integerHatZ]
      -- (∵ anticommutator_of_finite_sums_of_scalar_multiples)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))
            * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
            • acomm (Z j) (Z k) :=
        acomm_sum_smul _ _ _ _
      -- (∵ anticommutator_of_Z_and_Y を N² 個の項へ同時適用)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))
            * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
            • ((2 * deltaM j k) • (1 : TensorPow M)) := by
        simp_rw [anticomm_Z_Z]
      -- (∵ scalar_multiple_is_associative、finite_sum_of_scalar_multiples_of_one_matrix、
      --    finite_sum_with_single_nonzero_term と準備 1。k ≠ j の項は 0、k = j の項は δ = 1)
    _ = (2 * ∑ j : Fin M,
          Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))
            * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
            • (1 : TensorPow M) :=
        sum_sum_smul_two_deltaM_smul_one _ _
      -- (∵ scalar_exp_product を K = ℂ で各 j へ同時適用)
    _ = (2 * ∑ j : Fin M,
          Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)
            + (-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
            • (1 : TensorPow M) := by
        simp_rw [complex_scalar_exp_product]
      -- (∵ 準備 2 の複素数の鎖を各 j へ同時適用)
    _ = (2 * ∑ j : Fin M,
          Complex.exp (Complex.I * ((2 * Real.pi * ((finIndexToZZ M j : ℤ) : ℝ)
            * ((-(μ + ν) : ℤ) : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ) : ℝ) : ℂ)))
            • (1 : TensorPow M) := by
        congr 2
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [anticomm_exponent_complex_chain
          (integer_anticomm_exponent_real_chain (M := M) (finIndexToZZ M j) μ ν)]
      -- (∵ exp_sum を N と κ で。準備 2 の読み)
    _ = (2 * ((M : ℂ) * deltaMod M (-(μ + ν)) 0)) • (1 : TensorPow M) := by
        rw [exp_sum_as_I_mul_real hM]
      -- (∵ κ - 0 = -(μ+ν) なので κ ≡ 0 ⟺ μ+ν ≡ 0 (mod M_col)。def_delta_M)
    _ = (2 * ((M : ℂ) * deltaMod M (μ + ν) 0)) • (1 : TensorPow M) := by
        rw [deltaMod_neg_add_zero]
      -- (∵ ℂ の積の結合律)
    _ = (2 * (M : ℂ) * deltaMod M (μ + ν) 0) • (1 : TensorPow M) := by
        rw [mul_assoc]

/-- **`anticommutator_of_hat_Z_Y`** 第 3 式（合同式版）: `[Ŷ_μ, Ŷ_ν]₊ = 2M δ^M_{(μ+ν,0)} I`。 -/
theorem acomm_integerHatY_integerHatY (hM : M ≠ 0) (μ ν : ℤ) :
    acomm (integerHatY M μ) (integerHatY M ν)
      = (2 * (M : ℂ) * deltaMod M (μ + ν) 0) • (1 : TensorPow M) := by
  calc acomm (integerHatY M μ) (integerHatY M ν)
      -- (∵ def_integer_momentum_hatY を 2 箇所へ同時適用)
      = acomm (∑ j : Fin M, Complex.exp ((-Complex.I)
              * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Y j)
          (∑ k : Fin M, Complex.exp ((-Complex.I)
              * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)) • Y k) := by
        rw [integerHatY, integerHatY]
      -- (∵ anticommutator_of_finite_sums_of_scalar_multiples)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))
            * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
            • acomm (Y j) (Y k) :=
        acomm_sum_smul _ _ _ _
      -- (∵ anticommutator_of_Z_and_Y を N² 個の項へ同時適用)
    _ = ∑ j : Fin M, ∑ k : Fin M,
          (Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))
            * Complex.exp ((-Complex.I) * ((((finIndexToZZ M k : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
            • ((2 * deltaM j k) • (1 : TensorPow M)) := by
        simp_rw [anticomm_Y_Y]
      -- (∵ scalar_multiple_is_associative、finite_sum_of_scalar_multiples_of_one_matrix、
      --    finite_sum_with_single_nonzero_term と準備 1。k ≠ j の項は 0、k = j の項は δ = 1)
    _ = (2 * ∑ j : Fin M,
          Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ))
            * Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
            • (1 : TensorPow M) :=
        sum_sum_smul_two_deltaM_smul_one _ _
      -- (∵ scalar_exp_product を K = ℂ で各 j へ同時適用)
    _ = (2 * ∑ j : Fin M,
          Complex.exp ((-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)
            + (-Complex.I) * ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M ν : ℝ) : ℂ)))
            • (1 : TensorPow M) := by
        simp_rw [complex_scalar_exp_product]
      -- (∵ 準備 2 の複素数の鎖を各 j へ同時適用)
    _ = (2 * ∑ j : Fin M,
          Complex.exp (Complex.I * ((2 * Real.pi * ((finIndexToZZ M j : ℤ) : ℝ)
            * ((-(μ + ν) : ℤ) : ℝ) / ((inclusionNNtoZZ M : ℤ) : ℝ) : ℝ) : ℂ)))
            • (1 : TensorPow M) := by
        congr 2
        refine Finset.sum_congr rfl fun j _ => ?_
        rw [anticomm_exponent_complex_chain
          (integer_anticomm_exponent_real_chain (M := M) (finIndexToZZ M j) μ ν)]
      -- (∵ exp_sum を N と κ で。準備 2 の読み)
    _ = (2 * ((M : ℂ) * deltaMod M (-(μ + ν)) 0)) • (1 : TensorPow M) := by
        rw [exp_sum_as_I_mul_real hM]
      -- (∵ κ - 0 = -(μ+ν) なので κ ≡ 0 ⟺ μ+ν ≡ 0 (mod M_col)。def_delta_M)
    _ = (2 * ((M : ℂ) * deltaMod M (μ + ν) 0)) • (1 : TensorPow M) := by
        rw [deltaMod_neg_add_zero]
      -- (∵ ℂ の積の結合律)
    _ = (2 * (M : ℂ) * deltaMod M (μ + ν) 0) • (1 : TensorPow M) := by
        rw [mul_assoc]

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

/-! ## `μ, ν ∈ 𝓜̂` に絞った形（原文の主張そのもの） -/

/-- **`anticommutator_of_hat_Z_Y`** 第 1 式: `μ, ν ∈ 𝓜̂` では `[Ẑ_μ, Ẑ_ν]₊ = 2M δ_{ν, μ̄} I`
（最後の `def_hat_index_set` の対の判定の行）。 -/
theorem acomm_integerHatZ_integerHatZ_of_mem (hM : 2 ≤ M) {μ ν : ℤ}
    (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) :
    acomm (integerHatZ M μ) (integerHatZ M ν)
      = (2 * (M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0))
          • (1 : TensorPow M) := by
  rw [acomm_integerHatZ_integerHatZ (by omega), integerMomentum_delta_pair hM hμ hν]

/-- **`anticommutator_of_hat_Z_Y`** 第 3 式: `μ, ν ∈ 𝓜̂` では `[Ŷ_μ, Ŷ_ν]₊ = 2M δ_{ν, μ̄} I`
（最後の `def_hat_index_set` の対の判定の行）。 -/
theorem acomm_integerHatY_integerHatY_of_mem (hM : 2 ≤ M) {μ ν : ℤ}
    (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) :
    acomm (integerHatY M μ) (integerHatY M ν)
      = (2 * (M : ℂ) * (if ν = integerMomentumConjugateIndex M μ then 1 else 0))
          • (1 : TensorPow M) := by
  rw [acomm_integerHatY_integerHatY (by omega), integerMomentum_delta_pair hM hμ hν]

end Ising2D
