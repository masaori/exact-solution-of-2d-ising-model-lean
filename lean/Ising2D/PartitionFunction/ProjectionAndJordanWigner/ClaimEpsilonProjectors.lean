/-
# `ε` の固有空間への射影子 `P^{(+)}` とその性質

対応する人手証明（正本は `structured-latex/content/partition_function_projection_and_jordan_wigner.ts`）:

* `bridge_008_definition_epsilon_projectors`（ラベル **`def_epsilon_projectors`**）
  — `P^{(+)} := (1/2)(I + ε)`（`Ising2D.epsProjPlus`）
* `bridge_009_claim_epsilon_projector_properties`（ラベル **`epsilon_projector_properties`**）
  — (1) `(P^{(+)})^2 = P^{(+)}`（`epsProjPlus_sq`）、
    (2) `im P^{(+)} = 𝓕^{(+)}`（`epsilon_projector_properties_image`。二つの包含は
    `epsProjPlus_mulVec_mem` と `epsProjPlus_mulVec_eq_self`）

`P^{(-)}` の性質（本文 `epsilon_minus_projector_properties`・
`epsilon_projectors_sum_to_identity`）の具体版は
`EigenvalueProblem/MinusSectorDiagonalization/ClaimMinusProjectorCommutes.lean`（`epsProjMinus`）と
`EigenvalueProblem/MinusSectorDiagonalization/ClaimEpsilonProjectorsSumToIdentity.lean` にある。

(1) は本文の 15 行の鎖（スカラー倍の出し入れ・分配律・単位行列・`ε² = I`・成分ごとの加法）を
`TensorPow M` の具体版の主張で一行ずつ辿る（`epsProjPlus_sq`）。
必要十分版は `Ising2D/NecSuf/Projector.lean`（同じラベル）。`P^{(+)}` がその特殊化であることは
導出 `ClaimEpsilonProjectorsFromNecSuf.lean` だけが述べる。

(2)（`im P^{(+)} = 𝓕^{(+)}`）は「行列がベクトルに作用する」という具体的な文脈が要るので、
ベクトルの言葉で直接述べる。`(⊆)` は本文どおり (1) の `epsProjPlus_sq` を使う。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonSquareAndEigenvaluesKroneckerForm
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## 射影子の定義 -/

/-- `ε² = I`（人手 `epsilon_square_and_eigenvalues`。既存の `Ising2D.epsilon_mul_self` の言い換え）。 -/
theorem epsilon_sq : epsilon M * epsilon M = 1 := epsilon_mul_self

/-! ## `P^{(+)}`（人手 `def_epsilon_projectors`, `epsilon_projector_properties`） -/

/-- **人手本文 `def_epsilon_projectors`**: `P^{(+)} := (1/2)(I + ε)`。 -/
noncomputable def epsProjPlus (M : ℕ) : TensorPow M :=
  (1 / 2 : ℂ) • (1 + epsilon M)

/-- **人手本文 `epsilon_projector_properties` (1)**: `(P^{(+)})^2 = P^{(+)}`。
本文の鎖の各行と 1 対 1 に対応する（`scalar_multiple_is_associative` は `TensorPow M` の具体版 `scalar_multiple_is_associative_tensorPow`）。 -/
theorem epsProjPlus_sq : epsProjPlus M * epsProjPlus M = epsProjPlus M := by
  -- `ℂ` の数の等式 `(1/2)·(1/2) = 1/4`（包含で写した実数の積を `real_inclusion_preserves_product` で読む）
  have hinc : ((1 / 4 : ℝ) : ℂ) = 1 / 4 := by
    rw [real_inclusion_div_by_components 1 4 (by norm_num), Complex.ofReal_one, Complex.ofReal_ofNat]
  have hquarter : (1 / 2 : ℂ) * (1 / 2 : ℂ) = (1 / 4 : ℂ) :=
    calc (1 / 2 : ℂ) * (1 / 2 : ℂ)
        = ((1 / 2 : ℝ) : ℂ) * ((1 / 2 : ℝ) : ℂ) := by rw [real_inclusion_half_by_components] -- 包含で写した実数 `1/2`
      _ = (((1 / 2) * (1 / 2) : ℝ) : ℂ) := real_inclusion_mul _ _     -- `real_inclusion_preserves_product`
      _ = ((1 / 4 : ℝ) : ℂ) := by rw [show (1 / 2 : ℝ) * (1 / 2) = 1 / 4 by norm_num]                             -- `ℝ` での `1/2·1/2 = 1/4`
      _ = (1 / 4 : ℂ) := hinc                                          -- 包含で写した実数 `1/4`
  -- `ℂ` の数の等式 `(1/4)·2 = 1/2`
  have hhalf : (1 / 4 : ℂ) * (2 : ℂ) = (1 / 2 : ℂ) :=
    calc (1 / 4 : ℂ) * (2 : ℂ)
        = ((1 / 4 : ℝ) : ℂ) * ((2 : ℝ) : ℂ) := by rw [hinc, Complex.ofReal_ofNat] -- 包含で写した実数 `1/4`・`2`
      _ = (((1 / 4) * 2 : ℝ) : ℂ) := real_inclusion_mul _ _            -- `real_inclusion_preserves_product`
      _ = ((1 / 2 : ℝ) : ℂ) := by rw [show (1 / 4 : ℝ) * 2 = 1 / 2 by norm_num]                             -- `ℝ` での `1/4·2 = 1/2`
      _ = (1 / 2 : ℂ) := real_inclusion_half_by_components                               -- 包含で写した実数 `1/2`
  calc epsProjPlus M * epsProjPlus M
      = ((1 / 2 : ℂ) • (1 + epsilon M)) * ((1 / 2 : ℂ) • (1 + epsilon M)) := rfl
                                                        -- `def_epsilon_projectors`
    _ = (1 / 2 : ℂ) • ((1 + epsilon M) * ((1 / 2 : ℂ) • (1 + epsilon M))) :=
          smul_mul_matrix_tensorPow _ _ _               -- `scalar_multiple_factors_out_of_left_factor`
    _ = (1 / 2 : ℂ) • ((1 / 2 : ℂ) • ((1 + epsilon M) * (1 + epsilon M))) := by
          rw [mul_smul_matrix_tensorPow]                -- `scalar_multiple_factors_out_of_right_factor`
    _ = ((1 / 2 : ℂ) * (1 / 2 : ℂ)) • ((1 + epsilon M) * (1 + epsilon M)) :=
          scalar_multiple_is_associative_tensorPow _ _ _  -- `scalar_multiple_is_associative`
    _ = (1 / 4 : ℂ) • ((1 + epsilon M) * (1 + epsilon M)) := by
          rw [hquarter]         -- `real_inclusion_preserves_product` と `ℝ` での `1/2·1/2 = 1/4`
    _ = (1 / 4 : ℂ) • (1 * (1 + epsilon M) + epsilon M * (1 + epsilon M)) := by
          rw [add_mul_matrix_tensorPow]                 -- `mat_mult_distributes_over_sum_in_left_factor`
    _ = (1 / 4 : ℂ) • ((1 * 1 + 1 * epsilon M) + (epsilon M * 1 + epsilon M * epsilon M)) := by
          rw [mul_add_matrix_tensorPow, mul_add_matrix_tensorPow]
                                                        -- `mat_mult_distributes_over_sum_in_right_factor` を二つの積へ
    _ = (1 / 4 : ℂ) • ((1 + epsilon M) + (epsilon M * 1 + epsilon M * epsilon M)) := by
          rw [identity_matrix_mul_tensorPow, identity_matrix_mul_tensorPow]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult` を `II`・`Iε` へ
    _ = (1 / 4 : ℂ) • ((1 + epsilon M) + (epsilon M + epsilon M * epsilon M)) := by
          rw [mul_identity_matrix_tensorPow]            -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = (1 / 4 : ℂ) • ((1 + epsilon M) + (epsilon M + 1)) := by
          rw [epsilon_mul_self]                         -- `εε = I`（`epsilon_square_and_eigenvalues`）
    _ = (1 / 4 : ℂ) • ((1 + epsilon M) + (1 + epsilon M)) :=
          congrArg (fun Y : TensorPow M => (1 / 4 : ℂ) • ((1 + epsilon M) + Y))
            (Matrix.ext fun I K => by rw [tensorPow_add_apply, tensorPow_add_apply, complex_numbers_form_a_field_add_comm])
                                                        -- `def_matrix_sum` による成分ごとの加法の可換性
    _ = (1 / 4 : ℂ) • ((2 : ℂ) • (1 + epsilon M)) :=
          congrArg (fun Y : TensorPow M => (1 / 4 : ℂ) • Y)
            (Matrix.ext fun I K => by rw [tensorPow_add_apply, tensorPow_smul_apply, complex_two_mul_by_components])
                                                        -- `def_matrix_sum` と `def_matrix_scalar_multiple` により成分ごとに `z + z = 2z`
    _ = ((1 / 4 : ℂ) * (2 : ℂ)) • (1 + epsilon M) :=
          scalar_multiple_is_associative_tensorPow _ _ _  -- `scalar_multiple_is_associative`
    _ = (1 / 2 : ℂ) • (1 + epsilon M) := by
          rw [hhalf]          -- `real_inclusion_preserves_product` と `ℝ` での `1/4·2 = 1/2`
    _ = epsProjPlus M := rfl                            -- `def_epsilon_projectors`

/-- `scalar_multiple_factors_out_of_right_factor`（右の因子が数ベクトル）。番号で読んだ 1 列の行列へ `mul_smul_matrix` を適用する。 -/
private theorem mulVec_smul_of_one_column (a : ℂ) (A : TensorPow M) (v : Conf M → ℂ) :
    A *ᵥ (a • v) = a • (A *ᵥ v) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let Aν : Matrix (Fin n) (Fin n) ℂ := Matrix.of fun i j => A (σ i) (σ j)
  let vν : Matrix (Fin n) (Fin 1) ℂ := vecToColumn (fun j => v (σ j))
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  calc (A *ᵥ (a • v)) (σ i)
      = (Aν * (a • vν)) i 0 := by
        rw [tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ, matrix_mul_apply_sum]
        simp only [Aν, vν, Matrix.smul_apply, Matrix.of_apply, vecToColumn, Pi.smul_apply]
    _ = (a • (Aν * vν)) i 0 := congrArg (fun B => B i 0) (mul_smul_matrix a Aν vν)
    _ = (a • (A *ᵥ v)) (σ i) := by
        simp only [matrix_smul_apply, matrix_mul_apply_sum, Pi.smul_apply, smul_eq_mul,
          Aν, vν, Matrix.of_apply, vecToColumn, tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ]

/-- `mat_mult_distributes_over_sum_in_left_factor`（右の因子が数ベクトル）。番号で読んだ 1 列の行列へ `add_mul_matrix` を適用する。 -/
private theorem add_mulVec_of_one_column (A B : TensorPow M) (v : Conf M → ℂ) :
    (A + B) *ᵥ v = A *ᵥ v + B *ᵥ v := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let Aν : Matrix (Fin n) (Fin n) ℂ := Matrix.of fun i j => A (σ i) (σ j)
  let Bν : Matrix (Fin n) (Fin n) ℂ := Matrix.of fun i j => B (σ i) (σ j)
  let vν : Matrix (Fin n) (Fin 1) ℂ := vecToColumn (fun j => v (σ j))
  refine (confVec_eq_iff_entries_by_kronecker_numbering M n hord σ hσ _ _).2 fun i => ?_
  calc ((A + B) *ᵥ v) (σ i)
      = ((Aν + Bν) * vν) i 0 := by
        rw [tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ, matrix_mul_apply_sum]
        simp only [Aν, Bν, vν, Matrix.add_apply, Matrix.of_apply, vecToColumn]
    _ = (Aν * vν + Bν * vν) i 0 := congrArg (fun X => X i 0) (add_mul_matrix Aν Bν vν)
    _ = (A *ᵥ v + B *ᵥ v) (σ i) := by
        simp only [Matrix.add_apply, matrix_mul_apply_sum, Pi.add_apply,
          Aν, Bν, vν, Matrix.of_apply, vecToColumn, tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ]

/-- **人手本文 `epsilon_projector_properties` (2) の `(⊆)`**:
`y := P^{(+)} x` について `ε y = y`、すなわち `y ∈ 𝓕^{(+)}`。

人手の二つの鎖と 1 対 1 である。先に (1) の `(P^{(+)})^2 = P^{(+)}`（`epsProjPlus_sq`）から `P^{(+)}y = y` を示し、
それを使って `ε y = ε(P^{(+)}y) = ⋯ = P^{(+)}y = y` を一行ずつ辿る。 -/
theorem epsProjPlus_mulVec_mem (x : Conf M → ℂ) :
    epsilon M *ᵥ (epsProjPlus M *ᵥ x) = epsProjPlus M *ᵥ x := by
  set y := epsProjPlus M *ᵥ x with hy
  -- 人手の第一の鎖: `P^{(+)}y = y`
  have hPy : epsProjPlus M *ᵥ y = y :=
    calc epsProjPlus M *ᵥ y
        = epsProjPlus M *ᵥ (epsProjPlus M *ᵥ x) := by rw [hy]    -- `y = P^{(+)}x`
      _ = (epsProjPlus M * epsProjPlus M) *ᵥ x :=
            (mat_mult_associative_mulVec_tensorPow _ _ _).symm    -- `mat_mult_associative`
      _ = epsProjPlus M *ᵥ x := by rw [epsProjPlus_sq]            -- (1)（`X^2 := XX`）
      _ = y := by rw [hy]                                         -- `y = P^{(+)}x`
  -- 人手の第二の鎖: `ε y = y`
  calc epsilon M *ᵥ y
      = epsilon M *ᵥ (epsProjPlus M *ᵥ y) := by rw [hPy]          -- 上の等式 `P^{(+)}y = y`
    _ = epsilon M *ᵥ (((1 / 2 : ℂ) • (1 + epsilon M)) *ᵥ y) := rfl  -- `def_epsilon_projectors`
    _ = epsilon M *ᵥ ((1 / 2 : ℂ) • ((1 + epsilon M) *ᵥ y)) := by
          rw [smul_mulVec_tensorPow]                                -- `scalar_multiple_factors_out_of_left_factor`
    _ = (1 / 2 : ℂ) • (epsilon M *ᵥ ((1 + epsilon M) *ᵥ y)) := by
          rw [mulVec_smul_of_one_column]                                -- `scalar_multiple_factors_out_of_right_factor`
    _ = (1 / 2 : ℂ) • ((epsilon M * (1 + epsilon M)) *ᵥ y) := by
          rw [mat_mult_associative_mulVec_tensorPow]              -- `mat_mult_associative`
    _ = (1 / 2 : ℂ) • ((epsilon M * 1 + epsilon M * epsilon M) *ᵥ y) := by
          rw [mul_add_matrix_tensorPow]                           -- `mat_mult_distributes_over_sum_in_right_factor`
    _ = (1 / 2 : ℂ) • ((epsilon M + epsilon M * epsilon M) *ᵥ y) := by
          rw [mul_identity_matrix_tensorPow]                      -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = (1 / 2 : ℂ) • ((epsilon M + 1) *ᵥ y) := by
          rw [epsilon_mul_self]                                   -- `εε = I`（`epsilon_square_and_eigenvalues`）
    _ = (1 / 2 : ℂ) • ((1 + epsilon M) *ᵥ y) := by
          rw [show epsilon M + 1 = 1 + epsilon M from
            Matrix.ext fun I K => by rw [tensorPow_add_apply, tensorPow_add_apply, complex_numbers_form_a_field_add_comm]]
                                                                  -- `def_matrix_sum` による成分ごとの加法の可換性
    _ = ((1 / 2 : ℂ) • (1 + epsilon M)) *ᵥ y := by
          rw [smul_mulVec_tensorPow]                                -- `scalar_multiple_factors_out_of_left_factor`
    _ = epsProjPlus M *ᵥ y := rfl                                 -- `def_epsilon_projectors`
    _ = y := hPy                                                  -- 上の等式 `P^{(+)}y = y`

/-- **人手本文 `epsilon_projector_properties` (2) の `(⊇)`**: `ε f = f` なら `P^{(+)} f = f`。
人手の鎖と 1 対 1 の calc。最後の `1_ℂ f = f` は `scalar_multiple_by_one` の成分の具体版を一成分の行列へ適用する。 -/
theorem epsProjPlus_mulVec_eq_self {f : Conf M → ℂ} (hf : epsilon M *ᵥ f = f) :
    epsProjPlus M *ᵥ f = f := by
  have hhalf : (1 / 2 : ℂ) * 2 = 1 := by                  -- `real_inclusion_preserves_product` と `ℝ` での `1/2·2 = 1`
    calc (1 / 2 : ℂ) * 2
        = ((1 / 2 : ℝ) : ℂ) * ((2 : ℝ) : ℂ) := by
          rw [real_inclusion_half_by_components, Complex.ofReal_ofNat]
      _ = (((1 / 2) * 2 : ℝ) : ℂ) := real_inclusion_mul _ _
      _ = ((1 : ℝ) : ℂ) := by rw [show (1 / 2 : ℝ) * 2 = 1 by norm_num]
      _ = 1 := Complex.ofReal_one
  calc epsProjPlus M *ᵥ f
      = ((1 / 2 : ℂ) • (1 + epsilon M)) *ᵥ f := rfl              -- `def_epsilon_projectors`
    _ = (1 / 2 : ℂ) • ((1 + epsilon M) *ᵥ f) :=
          smul_mulVec_tensorPow _ _ _                             -- `scalar_multiple_factors_out_of_left_factor`
    _ = (1 / 2 : ℂ) • ((1 : TensorPow M) *ᵥ f + epsilon M *ᵥ f) := by
          rw [add_mulVec_of_one_column]                           -- `mat_mult_distributes_over_sum_in_left_factor`
    _ = (1 / 2 : ℂ) • (f + epsilon M *ᵥ f) := by
          rw [identity_matrix_mulVec_tensorPow]                   -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = (1 / 2 : ℂ) • (f + f) := by rw [hf]                       -- 仮定 `ε f = f`
    _ = (1 / 2 : ℂ) • ((2 : ℂ) • f) := by
          rw [vec_two_smul_by_components]                                           -- `def_matrix_sum` と `def_matrix_scalar_multiple` により成分ごとに `z + z = 2z`
    _ = ((1 / 2 : ℂ) * 2) • f :=
          scalar_multiple_is_associative_confVec _ _ _            -- `scalar_multiple_is_associative`
    _ = (1 : ℂ) • f := by rw [hhalf]
    _ = f := by                                                   -- `scalar_multiple_by_one`
          funext i
          exact matrix_one_smul_apply
            (fun _ : Fin 1 => fun _ : Fin 1 => f i) (0 : Fin 1) (0 : Fin 1)

/-- **人手本文 `epsilon_projector_properties` (2)**: `im P^{(+)} = 𝓕^{(+)}`
（`𝓕^{(+)}` は `def_even_eigenvectors_of_epsilon` の `{f | ε f = f}`）。 -/
theorem epsilon_projector_properties_image :
    Set.range (fun x : Conf M → ℂ => epsProjPlus M *ᵥ x)
      = {f : Conf M → ℂ | epsilon M *ᵥ f = f} := by
  ext y
  constructor
  · rintro ⟨x, rfl⟩
    exact epsProjPlus_mulVec_mem x
  · intro hy
    exact ⟨y, epsProjPlus_mulVec_eq_self hy⟩

end Ising2D
