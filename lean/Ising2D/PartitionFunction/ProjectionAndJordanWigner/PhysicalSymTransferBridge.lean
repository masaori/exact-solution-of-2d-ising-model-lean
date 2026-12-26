/-
# 章 011 の実行列 `W` と複素行列としての物理的転送行列の同一視

正本: `structured-latex/content/partition_function_projection_and_jordan_wigner.ts`

* `maxeig_001_definition_transfer_matrix_square_root`
  （ラベル **`def_transfer_matrix_square_root`**）
* `maxeig_001a_definition_symmetrized_transfer_matrix`
  （ラベル **`def_symmetrized_transfer_matrix`**）
* `maxeig_claim_symmetrized_transfer_matrix_on_sectors`
  （ラベル **`symmetrized_transfer_matrix_on_sectors`**、`W P^{(+)} = V^{(+)} P^{(+)}`）

章 011 の Rayleigh 商は実行列 `W` 上で述べる一方、転送行列は
`TensorPow M = Matrix (Conf M) (Conf M) ℂ` 上で定義されている。本ファイルでは、
実数の行列 `V₁¹⁄²`, `V₂`, `W` を明示し（`V₂` は成分で、`V₁¹⁄²` は下のとおり `ϱ` で定める）、各成分を `ℂ` へ埋め込むと
人手の `V_1^{1/2} = exp(½K_1D)`（`def_transfer_matrix_square_root`、右辺の式 `V1PauliForm` の `K_1/2` での値）と
`V_2`（`def_transfer_matrix` の `Ising2D.V2`）から作る対称化転送行列そのものになることを示す。
`V_1^{1/2}` の成分は、`first_transfer_matrix_pauli_form` を結合定数 `K_1/2` で使って
`def_transfer_matrix` の成分定義から読み、すべて実数なので、実数の `V₁¹⁄²` は
`def_real_matrix_of_real_entry_matrix` の `ϱ` で移したものとして定める。

これは同じ具体的な行列の二つの係数体での表示を突き合わせる主張なので、必要十分版は置かない。
-/
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealMatrixOfRealEntryMatrixPreservesProductAndPower
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimFirstTransferMatrixPauliForm
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimV1RestrictionToEigenspaces
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionSymmetrizedTransferMatrix
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionRealMatrixOfRealEntryMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimEndAgreesWithMatrixVectorProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteSumsOfRealNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero

namespace Ising2D

open Matrix

variable {M : ℕ}

/-! ## `TensorPow` 上の物理的転送行列 -/

/-- **人手 `def_transfer_matrix_square_root` の `V_1^{1/2} := exp(½ K_1 D)`**
（`first_transfer_matrix_pauli_form` の右辺の式 `V1PauliForm` を結合定数 `K_1/2` で評価したもの）。 -/
noncomputable def physicalV1halfC (M : ℕ) (K1 : ℝ) : TensorPow M :=
  V1PauliForm M (((K1 / 2 : ℝ) : ℂ))

/-- **人手 `def_symmetrized_transfer_matrix` の `W = V_1^{1/2} V_2 V_1^{1/2}`**
（`V_2` は `def_transfer_matrix` の `V_2`）。 -/
noncomputable def physicalSymTransferC (M : ℕ) (K1 K2 : ℝ) : TensorPow M :=
  physicalV1halfC M K1 * V2 M K2 * physicalV1halfC M K1

/-- `V_1^{1/2}` の成分はすべて実数（`def_matrix_with_real_entries`）。人手に無い（下の `physicalV1halfR` を定めるための補助）。
`first_transfer_matrix_pauli_form` を結合定数 `K_1/2` で引いて `def_transfer_matrix` の `V_1` の成分（`V1_apply`）を読むと、
添字 `I, J : Conf M` の対角成分は `(exp((K_1/2) Σ_m sgn(I_m) sgn(I_{m+1})))_ℂ`、非対角成分は
`0_ℂ = (0_ℝ)_ℂ`（`complex_zero_eq_ofReal_zero`）である。 -/
theorem physicalV1halfC_hasRealEntries (K1 : ℝ) :
    MatrixHasRealEntries (card_conf_is_at_least_one M) (card_conf_is_at_least_one M) (physicalV1halfC M K1) := by
  intro I J
  rw [physicalV1halfC, ← first_transfer_matrix_pauli_form, V1_apply]
  by_cases h : I = J
  · rw [if_pos h]
    exact ⟨_, rfl⟩
  · rw [if_neg h]
    exact ⟨0, complex_zero_eq_ofReal_zero⟩

/-! ## 実成分で定める物理的転送行列 -/

/-- `V₁¹⁄²` の実行列表示: 成分がすべて実数の `V_1^{1/2}`（`physicalV1halfC_hasRealEntries`）を
`def_real_matrix_of_real_entry_matrix` の `ϱ` で実数の行列へ移したもの（`B → V_1^{1/2}`）。
人手に無い（本文の実数の行列は `def_W_real` の `W_ℝ := ϱ(W)` だけで、Lean の `physicalSymTransferR` とは
`physicalSymTransferR_eq_realMatrixOfRealEntries` でつながる）。 -/
noncomputable def physicalV1halfR (M : ℕ) (K1 : ℝ) : Matrix (Conf M) (Conf M) ℝ :=
  realMatrixOfRealEntries (physicalV1halfC M K1) (physicalV1halfC_hasRealEntries K1)

/-- `V₂` の実行列表示。成分は `exp(K₂ ∑_m μ(m)μ'(m))`。 -/
noncomputable def physicalV2R (M : ℕ) (K2 : ℝ) : Matrix (Conf M) (Conf M) ℝ :=
  Matrix.of fun I J : Conf M =>
    Real.exp (∑ m : Fin M, K2 * sgn (I m) * sgn (J m))

/-- 章 011 で実ベクトルへ作用させる対称化転送行列
`W = V₁¹⁄² V₂ V₁¹⁄²`。 -/
noncomputable def physicalSymTransferR (M : ℕ) (K1 K2 : ℝ) :
    Matrix (Conf M) (Conf M) ℝ :=
  symTransfer (physicalV1halfR M K1) (physicalV2R M K2)

/-- 実行列表示の `V₁¹⁄²` を成分ごとに `ℂ` へ埋め込むと `exp(½K_1D)` に一致する
（`def_real_matrix_of_real_entry_matrix` の `((B_ℝ)_pq)_ℂ = B_pq`、`B → V_1^{1/2}`）。 -/
theorem physicalV1halfC_eq_map (K1 : ℝ) :
    physicalV1halfC M K1 = (physicalV1halfR M K1).map Complex.ofRealHom := by
  ext I J
  rw [physicalV1halfR, Matrix.map_apply, Complex.ofRealHom_eq_coe,
    ofReal_realMatrixOfRealEntries_apply]

/-- 実行列表示の `V₂` を成分ごとに `ℂ` へ埋め込むと `def_transfer_matrix` の `V_2` に一致する
（人手 `W_has_positive_entries` Step 2 の成分表示）。 -/
theorem physicalV2C_eq_map (K2 : ℝ) :
    V2 M K2 = (physicalV2R M K2).map Complex.ofRealHom := by
  ext I J
  rw [V2_apply, physicalV2R, Matrix.map_apply, Matrix.of_apply, Complex.ofRealHom_eq_coe]
  simp only [mul_assoc]
  cases M with
  | zero => rw [Finset.univ_eq_empty, Finset.sum_empty, Finset.sum_empty, real_times_zero_is_zero]
                                                    -- 本文の範囲外の `M = 0`: 項の無い和
  | succ n => rw [finite_sum_of_real_scalar_multiples_succ]

/-- 実行列の積を成分ごとに `ℂ` へ埋め込む: `(AB)_ℂ = A_ℂ B_ℂ`。
`real_matrix_of_real_entry_matrix_preserves_product` を、成分が全て実数の複素行列 `A_ℂ`, `B_ℂ` へ使う。 -/
private theorem map_ofReal_of_product (A B : Matrix (Conf M) (Conf M) ℝ) :
    (A * B).map Complex.ofRealHom = A.map Complex.ofRealHom * B.map Complex.ofRealHom := by
  have hd : 1 ≤ Fintype.card (Conf M) := card_conf_is_at_least_one M
  have hreal : ∀ C : Matrix (Conf M) (Conf M) ℝ,
      MatrixHasRealEntries hd hd (C.map Complex.ofRealHom) := fun C I J => ⟨C I J, rfl⟩
  have hback : ∀ C : Matrix (Conf M) (Conf M) ℝ,
      realMatrixOfRealEntries (C.map Complex.ofRealHom) (hreal C) = C := fun C => by
    ext I J
    exact inclusion_rr_to_cc_is_injective (ofReal_realMatrixOfRealEntries_apply _ (hreal C) I J)
  have hprod := real_matrix_of_real_entry_matrix_preserves_product_tensorPow
    (A.map Complex.ofRealHom) (B.map Complex.ofRealHom) (hreal A) (hreal B)
  rw [hback A, hback B] at hprod
  ext I J
  rw [← hprod, Matrix.map_apply, Complex.ofRealHom_eq_coe, ofReal_realMatrixOfRealEntries_apply]

/-- **章 011 の実行列 `W` と複素 `TensorPow` 上の対称化転送行列は同じ成分を持つ。**

左辺は人手の `V_1^{1/2}`, `V_2` から作る行列、右辺は章 011 の
Rayleigh 商で使う実行列を成分ごとに `ℂ` へ埋め込んだ行列である。 -/
theorem physicalSymTransferC_eq_map (K1 K2 : ℝ) :
    physicalSymTransferC M K1 K2 =
      (physicalSymTransferR M K1 K2).map Complex.ofRealHom := by
  rw [physicalSymTransferC, physicalSymTransferR, symTransfer,
    map_ofReal_of_product, map_ofReal_of_product, ← physicalV1halfC_eq_map K1,
    ← physicalV2C_eq_map K2]

/-! ## セクター射影後の表示 -/

/-- **人手本文 `symmetrized_transfer_matrix_on_sectors`: `W P^{(+)} = V^{(+)} P^{(+)}`。**

左辺の `W` は本文 `def_symmetrized_transfer_matrix` の複素行列 `physicalSymTransferC`。右辺の `V^{(+)}` は章 010
`def_V_plus` の `VPlusOfTransfer`（`V_2` は `def_transfer_matrix` の `V_2`）。
証明は本文と同じく、`V1_restriction_to_eigenspaces` に結合定数 `K_1/2` を代入して
`f ∈ 𝓕^{(+)}` で `B f = C f` を得（行列と数ベクトルの積と `end` の値の読み替えは `end_agrees_with_matrix_vector_product`）、
`epsilon_projector_properties` (2) の `P^{(+)} x ∈ 𝓕^{(+)}` と `end_is_algebra_isomorphism` (1) の単射性から
`B P = C P` を作り、`P C = C P`, `P V₂ = V₂ P` を一行ずつ代入する。
この代入の鎖で使う構造だけを残した必要十分版は `Ising2D.NecSuf.sandwich_mul_proj_eq` で、
特殊化としての導出は `PhysicalSymTransferBridgeFromNecSuf.lean` にある。 -/
theorem symmetrized_transfer_matrix_on_sectors {K2 : ℝ} (K1 : ℝ)
    (hM : 2 ≤ M) (hK2 : 0 < K2) :
    physicalSymTransferC M K1 K2 * epsProjPlus M
      = VPlusOfTransfer M K1 K2 * epsProjPlus M := by
  let B : TensorPow M := physicalV1halfC M K1
  let C : TensorPow M := V1plusHalf M (K1 : ℂ)
  let V : TensorPow M := V2 M K2
  let P : TensorPow M := epsProjPlus M
  -- `V1_restriction_to_eigenspaces` の右辺の指数の中身は、結合定数 `K_1/2` で `(i/2)K_1H_1^{(+)}`
  have hhalf : V1plus M (((K1 / 2 : ℝ) : ℂ)) = C := by
    dsimp [C]
    -- `def_H1_plus` の行: `V_1^{(+)}` の指数の中身を書き下す
    change matExp ((Complex.I * (((K1 / 2 : ℝ) : ℂ))) • H1plus M) = V1plusHalf M (K1 : ℂ)
    rw [V1plusHalf]
    congr 1
    apply congrArg (fun c : ℂ => c • H1plus M)
    calc Complex.I * (((K1 / 2 : ℝ) : ℂ))
        = Complex.I * ((((1 / 2 : ℝ) * K1 : ℝ) : ℂ)) := by
            congr 1
            ring_nf
      _ = Complex.I * (((1 / 2 : ℝ) : ℂ) * (K1 : ℂ)) := by
            rw [real_inclusion_mul]                         -- `real_inclusion_preserves_product`
      _ = (Complex.I * ((1 / 2 : ℝ) : ℂ)) * (K1 : ℂ) :=
            (complex_numbers_form_a_field_mul_assoc _ _ _).symm -- `complex_numbers_form_a_field`
      _ = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (K1 : ℂ) := by
            rw [real_inclusion_half_eq_inv_two]            -- `real_inclusion_of_one_half_is_inverse_of_two`
      _ = (Complex.I / 2) * (K1 : ℂ) :=
            (V1plusHalf_coeff_eq (K1 : ℂ)).symm
  -- 本文の第一の鎖: 任意の `f ∈ 𝓕^{(+)}`（`def_even_eigenvectors_of_epsilon` の `εf = f`）について `Bf = Cf`
  have hBf : ∀ f : Conf M → ℂ, epsilon M *ᵥ f = f → B *ᵥ f = C *ᵥ f := by
    intro f hf
    dsimp [B]
    rw [physicalV1halfC, ← first_transfer_matrix_pauli_form]   -- `def_transfer_matrix_square_root`、`first_transfer_matrix_pauli_form`
    rw [← endMap_eq_mulVec]                                       -- `end_agrees_with_matrix_vector_product`
    rw [V1_restriction_to_eigenspaces hM hf]                      -- `V1_restriction_to_eigenspaces`（`K_1 → K_1/2`）
    rw [endMap_eq_mulVec, hhalf]                                  -- `end_agrees_with_matrix_vector_product`、`def_H1_plus` 以下の読み
  -- 本文の第二の鎖: `(end(BP))(x) = (BP)x = B(Px) = C(Px) = (CP)x = (end(CP))(x)`、`end` の単射性で `BP = CP`
  have hBP : B * P = C * P := by
    apply (end_is_algebra_isomorphism M).1.2.2.1                  -- `end_is_algebra_isomorphism` (1) の単射性
    funext x
    rw [endMap_eq_mulVec, endMap_eq_mulVec]                       -- `end_agrees_with_matrix_vector_product`
    rw [mat_mult_associative_mulVec_tensorPow, mat_mult_associative_mulVec_tensorPow]  -- `mat_mult_associative`
    have hPx : P *ᵥ x ∈ {f : Conf M → ℂ | epsilon M *ᵥ f = f} := by
      rw [← epsilon_projector_properties_image]                   -- `epsilon_projector_properties` (2) の `im P^{(+)} = 𝓕^{(+)}`
      exact ⟨x, rfl⟩                                              -- `Px ∈ im P^{(+)}`
    exact hBf _ hPx                                               -- `Px ∈ 𝓕^{(+)}`
  have hCP : C * P = P * C := (commute_V1plusHalf_epsProjPlus (M := M) (K1 : ℂ)).eq
  have hVP : V * P = P * V := (commute_V2_epsProjPlus (M := M) hK2).eq
  change B * V * B * P = C * V * C * P
  -- 本文の 15 行の鎖（`mat_mult_associative` は `Mat(2^M, ℂ)` の場合の具体版 `mat_mult_associative_tensorPow` を引く）
  calc B * V * B * P
      = (B * V) * (B * P) := mat_mult_associative_tensorPow _ _ _          -- `mat_mult_associative`
    _ = (B * V) * (C * P) := by rw [hBP]                      -- `BP = CP`
    _ = (B * V) * (P * C) := by rw [hCP]                      -- `epsilon_projector_commutes_with_V1_plus_square_root`
    _ = ((B * V) * P) * C := (mat_mult_associative_tensorPow _ _ _).symm   -- `mat_mult_associative`
    _ = (B * (V * P)) * C := by rw [mat_mult_associative_tensorPow B V P]   -- `mat_mult_associative`
    _ = (B * (P * V)) * C := by rw [hVP]                      -- `epsilon_projector_commutes_with_V2`
    _ = ((B * P) * V) * C := by rw [mat_mult_associative_tensorPow B P V]   -- `mat_mult_associative`
    _ = ((C * P) * V) * C := by rw [hBP]                      -- `BP = CP`
    _ = (C * (P * V)) * C := by rw [mat_mult_associative_tensorPow C P V]   -- `mat_mult_associative`
    _ = (C * (V * P)) * C := by rw [hVP]                      -- `epsilon_projector_commutes_with_V2`
    _ = ((C * V) * P) * C := by rw [mat_mult_associative_tensorPow C V P]   -- `mat_mult_associative`
    _ = (C * V) * (P * C) := mat_mult_associative_tensorPow _ _ _          -- `mat_mult_associative`
    _ = (C * V) * (C * P) := by rw [hCP]                      -- `epsilon_projector_commutes_with_V1_plus_square_root`
    _ = C * V * C * P := (mat_mult_associative_tensorPow _ _ _).symm       -- `mat_mult_associative`

end Ising2D
