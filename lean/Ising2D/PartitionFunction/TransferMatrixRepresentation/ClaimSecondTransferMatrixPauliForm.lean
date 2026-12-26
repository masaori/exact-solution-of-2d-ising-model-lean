/-
# `V_2` のパウリ行列表示

対応する人手証明（正本は `structured-latex/content/partition_function_transfer_matrix_representation.ts`）:

* `transfer_matrix_definition_second_transfer_matrix_prefactor`
  （ラベル **`def_second_transfer_matrix_prefactor`**）:
  `(2 sinh 2K_2)^{M_col/2} := (√(2 sinh 2K_2))^{M_col}`
* `transfer_matrix_claim_second_transfer_matrix_pauli_form`
  （ラベル **`second_transfer_matrix_pauli_form`**）

主張: `def_transfer_matrix` で成分により定めた `V_2`（`Ising2D.V2`、結合定数 `K_2 > 0`）は
`V_2 = (2 sinh 2K_2)^{M_col/2} exp(K_2^* ∑_{m=1}^{M_col} σ^x_m)` と表せる。

`V2PauliForm M s2 K2star` はこの**右辺の式**に付けた名前であり、`V_2` の定義ではない。
`s2`, `K2star` を独立な引数とする一般化として定義しておき（`RoutesNotAdopted/MinusSector/` の偶奇セクターの議論は
この一般形のまま使う）、人手の主張は `s2 = sinh 2K_2`, `K2star = K_2^*`（`Ising2D.Kstar`）の値について
述べる（`second_transfer_matrix_pauli_form`）。前係数は `V2PauliForm` の中では実冪 `(2 s_2)^{M/2}`
（`Real.rpow`）で書き、人手の定義 `(√(2 sinh 2K_2))^{M_col}`（`secondTransferPrefactor`）と
一致することを `secondTransferPrefactor_eq_rpow` で示す。

## 人手証明との対応

人手証明の `A`（`A_{ij} = exp(K_2 ς_i ς_j)`）は `Ising2D.twoByTwo`、`ς_{i_m} = μ(m)` は
`sgn (ι(μ) m) = μ(m)`（`sgn_configBasisIso`）、`s_2 = sinh 2K_2`（`def_indexed_hyperbolic_abbreviations`）。

* 中間目標「`V_2` を `A` のクロネッカー冪で書く」→ `V2_eq_siteProd_twoByTwo`。
  人手の 7 行（`def_transfer_matrix`・分配律・`theorem_exp_product`・`real_inclusion_preserves_finite_product`・
  `A` の成分（略記の取り決めでの読み方は `twoByTwo_apply_eq_real_inclusion`）・クロネッカー積の成分・番号の読み替え）は
  `V2_apply_configBasisIso_eq_siteProd` の `calc` の中で一行ずつ対応する。行番号 `ord(μ)` と `ν(ι(μ))` の
  読み替え（`config_numbering_equals_kronecker_numbering`）は、Lean では行列の添字が `ι(μ)` そのもの
  であることにあたる（`PartitionFunction/TransferMatrixRepresentation/DefinitionTransferMatrix.lean` 冒頭）。すべての行・列番号が
  `(ord(μ), ord(μ'))` の形に書けること（`row_configuration_numbering_bijective` の全射性）は、添字の番号 `ν(I)` を
  `ord(μ)` と書き `ord = ν ∘ ι` で `I = ι(μ)` とする `configBasisIso_surjective_via_numbering` で
  `V2_eq_siteProd_twoByTwo` が使う。
* 中間目標「1 因子の `exp` をサイト演算子の `exp` にする」→ `exp_smul_sigmaX`。
  人手の「冪の等式 `(σ^x_m)^p = I⊠⋯⊠(σ^x)^p⊠⋯⊠I` を指数級数の部分和へ適用し、成分ごとの極限を取る」を、
  冪の等式 `siteOp_pow`、部分和の像（`kronecker_multilinear` の具体版 `siteProd_update_sum_smul`・`siteProd_update_smul`）、
  成分ごとの極限と極限の一意性の 3 段で書く。部分和が `exp` へ収束することは `def_exp` (1)
  （具体版 `matrix_exp_eq_limit_of_partial_sums`）、成分ごとの収束は `exp_converges` (1b)。
* 中間目標「積にまとめる」→ `exp_smul_sum_sigmaX`。
  互いに可換な `K_2^* σ^x_m` の有限和の指数関数が積になること（`theorem_exp_product` の繰り返し適用）は
  `matExp_finset_sum_of_exp_product`（`theorem_exp_product` の具体版 `matrix_exp_product` を有限集合の元の数についての帰納法で繰り返し当てる。
  互いに可換であることは `commute_smul_sigmaX` で、人手どおり `kronecker_product_rule` (1) から示す）、
  直前の中間目標の全因子への同時適用は `Finset.noncommProd_congr`、
  クロネッカー積の積の規則でまとめる段は `noncommProd_siteOp`。
* 中間目標「結論」→ `second_transfer_matrix_pauli_form`。
  `two_by_two_transfer_identity` の全因子への同時適用、多重線型性でスカラーを前へ出す段
  （`siteProd_smul_const`）、`real_inclusion_preserves_power`（具体版 `real_inclusion_of_power`）、
  `def_second_transfer_matrix_prefactor`（`secondTransferPrefactor`）、積にまとめた式、の順。
  mathlib の `Complex.ofReal_prod`・`Complex.ofReal_pow`・`push_cast` は使わない。

必要十分版は置かない。本ファイル固有の内容は具体的な行列 `V_2` の成分定義とパウリ行列表示の
突き合わせであり、一般的な部分（連続な環準同型と指数関数の可換性）は `Ising2D/NecSuf/ExpDiagonal.lean`
が扱っている。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfPositiveRealIsPositive
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.DefinitionMatrixAndComplexSequenceConvergence
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionTransferMatrix
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimConfigNumberingEqualsKroneckerNumbering
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimTwoByTwoTransferIdentity
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesPower
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Topology.Algebra.Module.FiniteDimension
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpProduct
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpConverges
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithScalarMultiple
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithFiniteSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.TheoremExpZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero

namespace Ising2D

open NormedSpace

variable {M : ℕ}

/-! ## 前係数（`def_second_transfer_matrix_prefactor`） -/

/-- **人手 `def_second_transfer_matrix_prefactor` の `(2 sinh 2K_2)^{M_col/2} := (√(2 sinh 2K_2))^{M_col}`。** -/
noncomputable def secondTransferPrefactor (M : ℕ) (K2 : ℝ) : ℝ :=
  (Real.sqrt (2 * Real.sinh (2 * K2))) ^ M

/-- 前係数 `(2 s_2)^{M/2}` は `((2 s_2)^{1/2})^M` である（`x ≥ 0` の実冪として）。 -/
theorem rpow_half_pow (x : ℝ) (hx : 0 ≤ x) (M : ℕ) :
    (x ^ ((M : ℝ) / 2) : ℝ) = (Real.sqrt x) ^ M := by
  -- `x^{n/2} = (√x)^n` を `n` についての帰納法で示す。帰納の段は `x^{(n+1)/2} = x^{n/2} x^{1/2}` と `x^{1/2} = √x`
  have hnonneg : ∀ n : ℕ, 0 ≤ (n : ℝ) / 2 := fun n => by
    induction n with
    | zero => rw [Nat.cast_zero, zero_div]
    | succ n ih => rw [Nat.cast_succ]; linarith
  induction M with
  | zero => rw [Nat.cast_zero, zero_div, Real.rpow_zero, pow_zero]
  | succ n ih =>
    rw [pow_succ, ← ih, Real.sqrt_eq_rpow, Nat.cast_succ, show ((n : ℝ) + 1) / 2 = (n : ℝ) / 2 + 1 / 2 by ring,
      Real.rpow_add_of_nonneg hx (hnonneg n) one_half_pos.le]

/-- **人手 `def_second_transfer_matrix_prefactor` の「平方根は正の実数であり、その `M_col` 乗も正の実数である」。**
底 `x > 0` の `x^{M/2} = (√x)^M`（`rpow_half_pow`）について述べる。`√x > 0` は `sqrt_of_positive_real_is_positive`、
冪は `M` についての帰納法で、`(√x)^0 = 1 > 0`（`real_zero_less_than_one`）と正の実数の積が正であること
（`real_product_of_positives_is_positive`）による。 -/
theorem rpow_half_pos (x : ℝ) (hx : 0 < x) (M : ℕ) : 0 < x ^ ((M : ℝ) / 2) := by
  rw [rpow_half_pow x hx.le M]
  induction M with
  | zero => rw [pow_zero]; exact real_zero_less_than_one
  | succ n ih =>
    rw [pow_succ]
    exact real_product_of_positives_is_positive _ _ ih (sqrt_of_positive_real_is_positive x hx)

/-- **人手 `def_second_transfer_matrix_prefactor` の「`K_2>0` と `cosh_sinh_basic_properties` より `2 sinh 2K_2 > 0`」。** -/
theorem secondTransferPrefactor_base_pos {K2 : ℝ} (h : 0 < K2) : 0 < 2 * Real.sinh (2 * K2) := by
  have : 0 < Real.sinh (2 * K2) := real_sinh_pos_of_pos (by linarith)  -- `cosh_sinh_basic_properties` (3)（`x → 2K_2`）
  linarith

/-- 人手の前係数の定義は、`V2PauliForm` / `V2H2Form` の中で使う実冪 `(2 s_2)^{M/2}` に等しい
（`K_2 > 0` のとき。底の正値性は `def_second_transfer_matrix_prefactor` の主張 `secondTransferPrefactor_base_pos`）。 -/
theorem secondTransferPrefactor_eq_rpow {K2 : ℝ} (h : 0 < K2) (M : ℕ) :
    secondTransferPrefactor M K2 = (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) := by
  rw [secondTransferPrefactor, rpow_half_pow _ (secondTransferPrefactor_base_pos h).le]

/-! ## パウリ行列表示の右辺 -/

/-- 人手 `second_transfer_matrix_pauli_form` の右辺
`(2 s_2)^{M/2} exp(K_2^* (σ^x_1 + ⋯ + σ^x_M))` に付けた名前（`s2`, `K2star` は独立な引数）。
主張の具体版は `second_transfer_matrix_pauli_form` で、この定義は主張を述べない。 -/
noncomputable def V2PauliForm (M : ℕ) (s2 : ℝ) (K2star : ℂ) : TensorPow M :=
  (((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ) • exp (K2star • ∑ m : Fin M, sigmaX m)

/-! ## 中間目標「`V_2` を `A` のクロネッカー冪で書く」 -/

/-- `finite_sum_of_real_scalar_multiples`（人手の `M_col` は Lean の `r + 1`）を、Lean の主張が含む本文の範囲外の
`M = 0`（項の無い和）も込めて述べた形。 -/
theorem real_scalar_multiple_of_site_sum (c : ℝ) (x : Fin M → ℝ) : ∑ m, c * x m = c * ∑ m, x m := by
  cases M with
  | zero => rw [Fin.sum_univ_zero, Fin.sum_univ_zero]; ring  -- 本文の範囲外の `M = 0`: 項の無い和
  | succ r => exact finite_sum_of_real_scalar_multiples_succ r c x

/-- 人手の式変形 `(V_2)_{ord(μ),ord(μ')} = ∏_m A_{i_m j_m} = (A ⊠ ⋯ ⊠ A)_{ord(μ),ord(μ')}` の 7 行。

1〜6 行目は `calc` の 6 段と 1 対 1 である（4 行目 `real_inclusion_preserves_finite_product` は `M_col = 0` も含む Lean の版
`real_inclusion_preserves_finite_product_or_empty`）。3 行目の `theorem_exp_product`（`n = 1`、`K = ℝ`）の有限和への繰り返し適用は
`real_exp_finset_sum_of_exp_product`。5 行目の `A` の成分は、`two_by_two_transfer_identity` の略記の取り決めで
`A_{ij} = (exp(K_2(ς_iς_j)))_ℂ` と読む `twoByTwo_apply_eq_real_inclusion` と、`ς_{i_m} = μ(m)`（`sgn_configBasisIso`）。
7 行目（`config_numbering_equals_kronecker_numbering`、`ν(ι(μ))` と `ord(μ)` の読み替え）は、Lean では行列の添字が `ι(μ)` そのものなので段は無い。 -/
theorem V2_apply_configBasisIso_eq_siteProd (K2 : ℝ) (hK2 : 0 < K2) (μ μ' : SpinConf M) :
    V2 M K2 (configBasisIso M μ) (configBasisIso M μ')
      = siteProd M (fun _ => twoByTwo K2 hK2) (configBasisIso M μ) (configBasisIso M μ') :=
  calc V2 M K2 (configBasisIso M μ) (configBasisIso M μ')
      = ((Real.exp (K2 * ∑ m : Fin M, (μ m : ℝ) * (μ' m : ℝ)) : ℝ) : ℂ) :=
        V2_apply_configBasisIso K2 μ μ'                                     -- `def_transfer_matrix`
    _ = ((Real.exp (∑ m : Fin M, K2 * ((μ m : ℝ) * (μ' m : ℝ))) : ℝ) : ℂ) := by
        rw [← real_scalar_multiple_of_site_sum]                             -- `finite_sum_of_real_scalar_multiples`
    _ = ((∏ m : Fin M, Real.exp (K2 * ((μ m : ℝ) * (μ' m : ℝ))) : ℝ) : ℂ) := by
        rw [real_exp_finset_sum_of_exp_product]                             -- `theorem_exp_product` を有限和へ繰り返し適用
    _ = ∏ m : Fin M, ((Real.exp (K2 * ((μ m : ℝ) * (μ' m : ℝ))) : ℝ) : ℂ) :=
        (real_inclusion_preserves_finite_product_or_empty M _).symm         -- `real_inclusion_preserves_finite_product`
    _ = ∏ m : Fin M, twoByTwo K2 hK2 (configBasisIso M μ m) (configBasisIso M μ' m) :=
        Finset.prod_congr rfl fun m _ => by
          rw [twoByTwo_apply_eq_real_inclusion, sgn_configBasisIso, sgn_configBasisIso]
                                                                            -- `A` の成分と `ς_{i_m} = μ(m)`, `ς_{j_m} = μ'(m)` を全因子へ
    _ = siteProd M (fun _ => twoByTwo K2 hK2) (configBasisIso M μ) (configBasisIso M μ') :=
        (siteProd_apply _ _ _ _).symm                                       -- `def_kronecker` (2) のクロネッカー積の成分

/-- **中間目標**: 成分定義の `V_2` は `A` のクロネッカー冪 `A ⊠ ⋯ ⊠ A`（`M_col` 個）。 -/
theorem V2_eq_siteProd_twoByTwo (K2 : ℝ) (hK2 : 0 < K2) :
    V2 M K2 = siteProd M (fun _ => twoByTwo K2 hK2) := by
  ext I J
  -- `row_configuration_numbering_bijective` の全射性より、すべての行・列番号の組は `(ι(μ), ι(μ'))` の形に書ける
  -- （添字の番号を `ord(μ)` と書き、`config_numbering_equals_kronecker_numbering` で `ν(ι(μ))` と読む）
  obtain ⟨μ, rfl⟩ := configBasisIso_surjective_via_numbering I
  obtain ⟨μ', rfl⟩ := configBasisIso_surjective_via_numbering J
  exact V2_apply_configBasisIso_eq_siteProd K2 hK2 μ μ'

/-! ## 中間目標「1 因子の `exp` をサイト演算子の `exp` にする」 -/

/-- 人手の `(σ^x_m)^p = I⊠⋯⊠(σ^x)^p⊠⋯⊠I`（`kronecker_product_rule` (1) と `I^p = I`）を、
一般の 2×2 行列 `B` について述べたもの。 -/
theorem siteOp_pow (m : Fin M) (B : Matrix (Fin 2) (Fin 2) ℂ) (p : ℕ) :
    siteOp m (B ^ p) = (siteOp m B) ^ p := by
  induction p with
  | zero => rw [pow_zero, pow_zero, siteOp_one]
  | succ p ih =>
    rw [pow_succ, pow_succ, ← ih, siteOp_apply, siteOp_apply, siteOp_apply, ← siteProd_mul]
    congr 1
    funext i
    by_cases hi : i = m
    · subst hi
      simp only [Pi.mul_apply, Function.update_self]
    · simp only [Pi.mul_apply, Function.update_of_ne hi, Pi.one_apply]
      exact (identity_matrix_mul (1 : Matrix (Fin 2) (Fin 2) ℂ)).symm

/-- `(tA)^p = t^p A^p`（`p` についての帰納法。帰納の段は積の成分ごとの計算）。 -/
private theorem smul_pow_by_components {ι : Type*} [Fintype ι] [DecidableEq ι] (t : ℂ) (A : Matrix ι ι ℂ) (p : ℕ) :
    (t • A) ^ p = t ^ p • A ^ p := by
  induction p with
  | zero =>
    rw [pow_zero, pow_zero, pow_zero]
    ext i j
    show (1 : Matrix ι ι ℂ) i j = 1 * (1 : Matrix ι ι ℂ) i j
    complex_by_components
  | succ p ih =>
    rw [pow_succ, ih, pow_succ, pow_succ]
    ext i j
    rw [Matrix.smul_apply, smul_eq_mul, Matrix.mul_apply, Matrix.mul_apply, complex_mul_finset_sum_by_components]
    refine Finset.sum_congr rfl fun k _ => ?_
    simp only [Matrix.smul_apply, smul_eq_mul]
    complex_by_components

/-- `f_N → a` ならば `c f_N → c a`（`‖c f_N − c a‖ = ‖c‖ ‖f_N − a‖ → 0`）。 -/
private theorem tendsto_const_mul_by_norm (c : ℂ) {f : ℕ → ℂ} {a : ℂ}
    (h : Filter.Tendsto f Filter.atTop (nhds a)) :
    Filter.Tendsto (fun N => c * f N) Filter.atTop (nhds (c * a)) := by
  rw [tendsto_iff_norm_sub_tendsto_zero] at h ⊢
  have h2 : Filter.Tendsto (fun N => ‖c‖ * ‖f N - a‖) Filter.atTop (nhds (‖c‖ * 0)) := h.const_mul _
  rw [real_times_zero_is_zero] at h2
  refine h2.congr fun N => ?_
  rw [← abs_basic_properties_mul, show c * (f N - a) = c * f N - c * a by complex_by_components]

/-- **人手の中間目標**: `exp(t σ^x_m) = I⊠⋯⊠exp(t σ^x)⊠⋯⊠I`（`t = K_2^*`）。 -/
theorem exp_smul_sigmaX (t : ℂ) (m : Fin M) :
    exp (t • sigmaX m) = siteOp m (exp (t • pauliX)) := by
  -- 指数級数の部分和への冪の等式の適用（和とスカラーは `kronecker_multilinear` で外へ出す）
  have hpart : ∀ N : ℕ, siteOp m (matrixExpPartialSum (t • pauliX) N)
      = matrixExpPartialSum (t • sigmaX m) N := fun N => by
    rw [matrixExpPartialSum, matrixExpPartialSum, siteOp_apply, siteProd_update_sum_smul]
    refine Finset.sum_congr rfl fun p _ => ?_
    rw [smul_pow_by_components, smul_pow_by_components, siteProd_update_smul, ← siteOp_apply, siteOp_pow]
    rfl
  -- 成分ごとの極限: `(I⊠⋯⊠A⊠⋯⊠I)_{s,u} = (∏_{k≠m} I_{s_k u_k}) · A_{s_m u_m}` なので、
  -- 部分和の各成分に定数を掛けた列の極限をとる
  have hL : Filter.Tendsto (matrixExpPartialSum (t • sigmaX m)) Filter.atTop
      (nhds (siteOp m (exp (t • pauliX)))) := by
    refine tendsto_pi_nhds.mpr fun s => tendsto_pi_nhds.mpr fun u => ?_
    simp only [← hpart, siteOp_apply, siteProd_update_apply]
    -- `exp_converges` (1b) の成分ごとの収束に定数を掛ける
    exact ((exp_converges (t • pauliX)).2.1 (s m) (u m)) |> tendsto_const_mul_by_norm _
  -- `def_exp` (1) の `exp(t σ^x_m) = lim S_N(t σ^x_m)`（`matrix_exp_eq_limit_of_partial_sums`）と極限の一意性
  have hR : Filter.Tendsto (matrixExpPartialSum (t • sigmaX m)) Filter.atTop
      (nhds (exp (t • sigmaX m))) :=
    matrix_exp_eq_limit_of_partial_sums (t • sigmaX m)
  exact matrix_limit_unique_of_tendsto _ hR hL            -- `matrix_norm_triangle_inequality` (4)

/-! ## 中間目標「積にまとめる」 -/

/-- 人手の `kronecker_product_rule` (1) で因子ごとの積にまとめる段:
`∏_m (I⊠⋯⊠B⊠⋯⊠I) = B⊠⋯⊠B`。 -/
theorem noncommProd_siteOp (B : Matrix (Fin 2) (Fin 2) ℂ)
    (hcomm : ((Finset.univ : Finset (Fin M)) : Set (Fin M)).Pairwise
      (fun a b => Commute (siteOp a B) (siteOp b B))) :
    (Finset.univ : Finset (Fin M)).noncommProd (fun m => siteOp m B) hcomm
      = siteProd M (fun _ => B) := by
  have key : ∀ s : Finset (Fin M),
      ∀ hs : (s : Set (Fin M)).Pairwise (fun a b => Commute (siteOp a B) (siteOp b B)),
      s.noncommProd (fun m => siteOp m B) hs = siteProd M (fun i => if i ∈ s then B else 1) := by
    intro s
    induction s using Finset.induction_on with
    | empty =>
      intro hs
      rw [Finset.noncommProd_empty]
      have h1 : (fun i : Fin M => if i ∈ (∅ : Finset (Fin M)) then B else 1) = 1 := by
        funext i; simp
      rw [h1, siteProd_one]
    | insert a s ha ih =>
      intro hs
      rw [Finset.noncommProd_insert_of_notMem _ _ _ _ ha,
        ih (hs.mono (by simp [Set.subset_insert])), siteOp_apply, ← siteProd_mul]
      congr 1
      funext i
      simp only [Pi.mul_apply, Function.update_apply, Pi.one_apply, Finset.mem_insert]
      by_cases hi : i = a
      · subst hi
        rw [if_pos rfl, if_neg ha, if_pos (Or.inl rfl), mul_identity_matrix]   -- `B I = B`
      · rw [if_neg hi, identity_matrix_mul]                                    -- `I X = X`
        by_cases hs : i ∈ s
        · rw [if_pos hs, if_pos (Or.inr hs)]
        · rw [if_neg hs, if_neg fun h => h.elim hi hs]
  rw [key]
  congr 1
  funext i
  simp

/-- 人手の「相異なる `m ≠ m'` について `σ_m^x` と `σ_{m'}^x` は可換である（`kronecker_product_rule` (1) より、積はどちらの順でも
「第 `m` 因子と第 `m'` 因子が `σ^x`、他が `I`」になる）」を、スカラー倍 `t σ^x_m` について述べたもの。 -/
theorem commute_smul_sigmaX (t : ℂ) {a b : Fin M} (hab : a ≠ b) :
    Commute (t • sigmaX a) (t • sigmaX b) := by
  have h : sigmaX a * sigmaX b = sigmaX b * sigmaX a :=
    calc sigmaX a * sigmaX b
        = siteProd M (Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) a pauliX)
            * siteProd M (Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) b pauliX) := rfl
                                                              -- `def_site_pauli_matrices`
      _ = siteProd M (Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) a pauliX
            * Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) b pauliX) :=
          (siteProd_mul M _ _).symm                           -- `kronecker_product_rule` (1)
      _ = siteProd M (Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) b pauliX
            * Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) a pauliX) := by
          -- どちらの順でも、第 `a` 因子と第 `b` 因子が `σ^x`、他が `I`
          congr 1
          funext i
          simp only [Pi.mul_apply]
          by_cases ha : i = a
          · rw [ha, Function.update_self, Function.update_of_ne hab, Pi.one_apply, mul_identity_matrix, identity_matrix_mul]
          · by_cases hb : i = b
            · rw [hb, Function.update_self, Function.update_of_ne (Ne.symm hab), Pi.one_apply,
                mul_identity_matrix, identity_matrix_mul]
            · rw [Function.update_of_ne ha, Function.update_of_ne hb]
      _ = siteProd M (Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) b pauliX)
            * siteProd M (Function.update (1 : Fin M → Matrix (Fin 2) (Fin 2) ℂ) a pauliX) :=
          siteProd_mul M _ _                                  -- `kronecker_product_rule` (1)
      _ = sigmaX b * sigmaX a := rfl                          -- `def_site_pauli_matrices`
  -- `commuting_with_scalar_multiple` を二度使う
  exact mul_smul_comm_of_commute_tensorPow t (t • sigmaX a) (sigmaX b)
    (mul_smul_comm_of_commute_tensorPow t (sigmaX b) (sigmaX a) h.symm).symm

/-- 互いに可換な二つの行列の `exp` も可換: `exp(A)exp(B) = exp(A+B) = exp(B+A) = exp(B)exp(A)`（`theorem_exp_product` を 2 回）。 -/
theorem commute_matExp_of_exp_product (A B : TensorPow M) (h : A * B = B * A) : Commute (exp A) (exp B) :=
  calc exp A * exp B
      = exp (A + B) := matrix_exp_product A B h                 -- `theorem_exp_product`
    _ = exp (B + A) := by rw [add_comm_tensorPow]              -- `matrix_sum_is_commutative`
    _ = exp B * exp A := (matrix_exp_product B A h.symm).symm  -- `theorem_exp_product`

/-- `theorem_exp_product` を互いに可換な行列の有限和へ繰り返し当てる: `exp(Σ_{i∈s} f_i) = Π_{i∈s} exp(f_i)`
（`s` の元の数についての帰納法。空の和は `theorem_exp_zero` の `exp(O) = I`、足す項とそれまでの和の可換は `commuting_with_finite_sum`）。 -/
theorem matExp_finset_sum_of_exp_product {ι : Type*} (s : Finset ι) (f : ι → TensorPow M)
    (h : (s : Set ι).Pairwise (fun a b => f a * f b = f b * f a)) :
    exp (∑ i ∈ s, f i)
      = s.noncommProd (fun i => exp (f i))
          (fun a ha b hb hab => commute_matExp_of_exp_product (f a) (f b) (h ha hb hab)) := by
  classical
  induction s using Finset.induction_on with
  | empty => rw [Finset.sum_empty, Finset.noncommProd_empty]; exact matrix_exp_zero  -- `theorem_exp_zero`
  | insert a s ha ih =>
    -- `f_a` と `Σ_{i∈s} f_i` は可換（各項と可換）
    have hcomm : f a * ∑ i ∈ s, f i = (∑ i ∈ s, f i) * f a := by
      have hterm : ∀ i ∈ s, f a * f i = f i * f a := fun i hi =>
        h (Finset.mem_coe.2 (Finset.mem_insert_self a s)) (Finset.mem_coe.2 (Finset.mem_insert_of_mem hi))
          (fun hai => ha (hai ▸ hi))
      rcases hs : s.card with _ | r
      · rw [Finset.card_eq_zero.1 hs, Finset.sum_empty]
        exact commute_zero_matrix_by_components _                     -- `s` が空: 項の無い和は零行列
      · -- `s` の元に番号を付けて `commuting_with_finite_sum` を当てる
        let e := s.equivFinOfCardEq hs
        have hsum : ∑ i ∈ s, f i = ∑ j : Fin (r + 1), f (e.symm j) := by
          rw [← Finset.sum_coe_sort s f, ← e.symm.sum_comp (fun i : s => f i)]
        rw [hsum]
        exact commuting_with_finite_sum_tensorPow r (f a) (fun j => f (e.symm j))
          (fun j => hterm _ (e.symm j).2)
    rw [Finset.noncommProd_insert_of_notMem _ _ _ _ ha, Finset.sum_insert ha,
      ← matrix_exp_product (f a) (∑ i ∈ s, f i) hcomm,
      ih (h.mono (Finset.coe_subset.2 (Finset.subset_insert a s)))]

/-- **人手の中間目標**: `exp(t ∑_m σ^x_m) = exp(t σ^x) ⊠ ⋯ ⊠ exp(t σ^x)`（`t = K_2^*`）。 -/
theorem exp_smul_sum_sigmaX (t : ℂ) :
    exp (t • ∑ m : Fin M, sigmaX m) = siteProd M (fun _ => exp (t • pauliX)) := by
  have hpair : ((Finset.univ : Finset (Fin M)) : Set (Fin M)).Pairwise
      (fun a b => (t • sigmaX a) * (t • sigmaX b) = (t • sigmaX b) * (t • sigmaX a)) := fun a _ b _ hab =>
        commute_smul_sigmaX t hab
  have hsmul : t • ∑ m : Fin M, sigmaX m = ∑ m : Fin M, t • sigmaX m := by
    cases M with
    | zero =>
      ext I J
      show t * 0 = 0
      complex_by_components                                                  -- 本文の範囲外の `M = 0`: 項の無い和の成分は `0`
    | succ r => exact (finite_sum_smul_tensorPow t r _).symm -- `finite_sum_of_scalar_multiples`
  rw [hsmul,
    -- `theorem_exp_product` を互いに可換な `t σ^x_m` の有限和へ繰り返し適用
    matExp_finset_sum_of_exp_product _ _ hpair,
    -- 直前の中間目標の等式を全因子へ同時適用
    Finset.noncommProd_congr rfl (fun m _ => exp_smul_sigmaX t m),
    -- クロネッカー積の積の規則で因子ごとの積にまとめる
    noncommProd_siteOp]

/-! ## 中間目標「結論」 -/

/-- `∏_{i∈s} (c f_i) = c^{|s|} ∏_{i∈s} f_i`（因子を 1 つずつ足す帰納法）。 -/
private theorem prod_const_mul_by_components {ι : Type*} (s : Finset ι) (c : ℂ) (f : ι → ℂ) :
    ∏ i ∈ s, c * f i = c ^ s.card * ∏ i ∈ s, f i := by
  classical
  induction s using Finset.induction_on with
  | empty =>
    rw [Finset.prod_empty, Finset.prod_empty, Finset.card_empty, pow_zero]
    complex_by_components
  | insert a s ha ih =>
    rw [Finset.prod_insert ha, Finset.prod_insert ha, Finset.card_insert_of_notMem ha, ih, pow_succ]
    complex_by_components

/-- 人手の「`kronecker_multilinear` で各因子のスカラーを前へ出す」段。 -/
theorem siteProd_smul_const (c : ℂ) (B : Matrix (Fin 2) (Fin 2) ℂ) :
    siteProd M (fun _ => c • B) = c ^ M • siteProd M (fun _ => B) := by
  -- 成分ごとに、`(cB)` の成分の `M` 個の積を `c^M` と `B` の成分の積に分ける（`def_kronecker` (2)）
  ext s t
  simp only [siteProd_apply, Matrix.smul_apply, smul_eq_mul, prod_const_mul_by_components,
    Finset.card_univ, Fintype.card_fin]

/-- **人手 `second_transfer_matrix_pauli_form`:
`V_2 = (2 sinh 2K_2)^{M_col/2} exp(K_2^* ∑_{m=1}^{M_col} σ^x_m)`**（前係数は人手の定義
`secondTransferPrefactor` で書いた形）。 -/
theorem second_transfer_matrix_pauli_form_prefactor {K2 : ℝ} (h : 0 < K2) :
    V2 M K2 = ((secondTransferPrefactor M K2 : ℝ) : ℂ) •
      exp (((Kstar K2 : ℝ) : ℂ) • ∑ m : Fin M, sigmaX m) := by
  have hA : (fun _ : Fin M => twoByTwo K2 h)
      = fun _ : Fin M => ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) •
          exp (((Kstar K2 : ℝ) : ℂ) • pauliX) := by
    funext _
    exact two_by_two_transfer_identity h
  calc V2 M K2
      -- `V_2` を `A` のクロネッカー冪で書いた式
      = siteProd M (fun _ => twoByTwo K2 h) := V2_eq_siteProd_twoByTwo K2 h
      -- `two_by_two_transfer_identity` を全因子へ同時適用
    _ = siteProd M (fun _ => ((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ) •
          exp (((Kstar K2 : ℝ) : ℂ) • pauliX)) := by rw [hA]
      -- `kronecker_multilinear` で各因子のスカラーを前へ出す
    _ = (((Real.sqrt (2 * Real.sinh (2 * K2)) : ℝ) : ℂ)) ^ M •
          siteProd M (fun _ => exp (((Kstar K2 : ℝ) : ℂ) • pauliX)) := siteProd_smul_const _ _
    _ = (((Real.sqrt (2 * Real.sinh (2 * K2))) ^ M : ℝ) : ℂ) •
          siteProd M (fun _ => exp (((Kstar K2 : ℝ) : ℂ) • pauliX)) := by
        rw [real_inclusion_of_power]                              -- `real_inclusion_preserves_power`（`r → (2s_2)^{1/2}`、`m → M_col`）を右辺から左辺へ
      -- `s_2 = sinh 2K_2` と `def_second_transfer_matrix_prefactor`
    _ = ((secondTransferPrefactor M K2 : ℝ) : ℂ) •
          siteProd M (fun _ => exp (((Kstar K2 : ℝ) : ℂ) • pauliX)) := rfl
      -- 積にまとめた式
    _ = ((secondTransferPrefactor M K2 : ℝ) : ℂ) •
          exp (((Kstar K2 : ℝ) : ℂ) • ∑ m : Fin M, sigmaX m) := by rw [exp_smul_sum_sigmaX]

/-- **人手 `second_transfer_matrix_pauli_form`** を右辺の式 `V2PauliForm` で述べた形
（`s2 = sinh 2K_2`, `K2star = K_2^*`）。 -/
theorem second_transfer_matrix_pauli_form {K2 : ℝ} (h : 0 < K2) :
    V2 M K2 = V2PauliForm M (Real.sinh (2 * K2)) ((Kstar K2 : ℝ) : ℂ) := by
  rw [second_transfer_matrix_pauli_form_prefactor h, secondTransferPrefactor_eq_rpow h, V2PauliForm]

/-- `V2PauliForm` と `V2H2Form` は同じ行列（`√-1 H_2 = ∑_m σ^x_m`、`I_smul_H2_eq_sum_sigmaX` による）。
人手 `V2_in_Z_Y` の Step 3 の指数の肩の等式を、右辺の式どうしの等式として述べたもの。 -/
theorem V2PauliForm_eq_V2H2Form (s2 : ℝ) (K2star : ℂ) :
    V2PauliForm M s2 K2star = V2H2Form M s2 K2star := by
  have h : (Complex.I * K2star) • H2 M = K2star • (Complex.I • H2 M) := by
    rw [scalar_multiple_is_associative_tensorPow,           -- `scalar_multiple_is_associative`
      complex_numbers_form_a_field_mul_comm]                -- `complex_numbers_form_a_field`
  rw [V2H2Form, V2PauliForm, ← I_smul_H2_eq_sum_sigmaX, ← h, matExp]

end Ising2D
