/-
# 行番号 `ord(μ)` の行列の添字と、その添字で読んだ転送行列の成分

対応する人手の定義（正本は `structured-latex/content/partition_function_transfer_matrix_representation.ts`）:

* `def_transfer_matrix`（`(V_1)_{ord(μ),ord(μ')} := …`、`(V_2)_{ord(μ),ord(μ')} := …`）

本文は行列の行・列を番号 `{1,…,2^{M_col}}` で指し、`def_transfer_matrix` の成分を行番号 `ord(μ)`（`def_row_configuration_numbering`）で定める。
Lean の行列 `TensorPow M = Matrix (Conf M) (Conf M) ℂ` の添字 `I : Conf M` の番号は `ν(I)`（`def_kronecker` の `kroneckerNumbering`）である。
そこで、本文の「番号 `ord(μ)` の行・列」を、番号が `ord(μ)` に等しい添字 `ordIndex μ` として置く。
`ν` は単射（`def_kronecker` の証明 Step 3）で、値域は `{1,…,2^{M_col}}`（同 Step 2）、`𝓘_M` の元数は `2^{M_col}` なので、
`{1,…,2^{M_col}}` の各番号はちょうど一つの添字の番号である。`ord(μ) ∈ {1,…,2^{M_col}}` は `row_configuration_numbering_bijective`。

`V1_apply_ordIndex`・`V2_apply_ordIndex` は `def_transfer_matrix` の定義式を、本文どおり行番号 `ord(μ)` の添字で述べたものである。
Lean の `V1`・`V2` は添字 `I` を `ι⁻¹(I)` でスピン配置へ戻して定義しているので、本文の形に読み替える段で
`ord(μ) = ν(ι(μ))`（`config_numbering_equals_kronecker_numbering`）から `ordIndex μ = ι(μ)` を使う。
-/
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionTransferMatrix
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimConfigNumberingEqualsKroneckerNumbering

namespace Ising2D

variable {M : ℕ}

/-- 番号 `ord(μ)` を持つ行列の添字が存在する: `ν` は `𝓘_M` から `{1,…,2^{M_col}}` への単射で、両者の元数は `2^{M_col}` なので全射でもあり、
`ord(μ) ∈ {1,…,2^{M_col}}`（`row_configuration_numbering_bijective`）は `ν` の値である。 -/
theorem exists_index_with_row_configuration_number (μ : SpinConf M) :
    ∃ I : Conf M, kroneckerNumbering I = rowConfigOrd μ := by
  classical
  have hsub : Finset.univ.image (kroneckerNumbering (M := M)) ⊆ Finset.Icc 1 (2 ^ M) := by
    intro x hx
    obtain ⟨I, -, rfl⟩ := Finset.mem_image.mp hx
    exact Finset.mem_Icc.mpr (kroneckerNumbering_mem_Icc I)          -- `def_kronecker` の証明 Step 2（値域）
  have hcard : (Finset.Icc (1 : ℤ) (2 ^ M)).card ≤ (Finset.univ.image (kroneckerNumbering (M := M))).card := by
    rw [Finset.card_image_of_injective _ (fun I J h => kronecker_numbering_injective I J h),
      Finset.card_univ, card_conf_nat, Int.card_Icc]                  -- `def_kronecker` の証明 Step 3（単射）と `#𝓘_M = 2^M`
    simp
  have heq := Finset.eq_of_subset_of_card_le hsub hcard
  have hμ : rowConfigOrd μ ∈ Finset.Icc (1 : ℤ) (2 ^ M) :=
    Finset.mem_Icc.mpr ((row_configuration_numbering_bijective (M := M)).mapsTo (Set.mem_univ μ))
                                                                      -- `ord(μ) ∈ {1,…,2^{M_col}}`
  rw [← heq] at hμ
  obtain ⟨I, -, hI⟩ := Finset.mem_image.mp hμ
  exact ⟨I, hI⟩

/-- 本文の「番号 `ord(μ)` の行・列」: 番号 `ν(I)` が `ord(μ)` に等しい行列の添字 `I`。 -/
noncomputable def ordIndex (μ : SpinConf M) : Conf M :=
  (exists_index_with_row_configuration_number μ).choose

theorem kroneckerNumbering_ordIndex (μ : SpinConf M) :
    kroneckerNumbering (ordIndex μ) = rowConfigOrd μ :=
  (exists_index_with_row_configuration_number μ).choose_spec

/-- 番号 `ord(μ)` の添字は `ι(μ)` である（`ν(ι(μ)) = ord(μ)`（`config_numbering_equals_kronecker_numbering`）と `ν` の単射性）。 -/
theorem ordIndex_eq_configBasisIso (μ : SpinConf M) : ordIndex μ = configBasisIso M μ :=
  kronecker_numbering_injective _ _ (by
    rw [kroneckerNumbering_ordIndex, config_numbering_equals_kronecker_numbering])

open Classical in
/-- **`def_transfer_matrix`** の `V_1` の定義式を行番号 `ord(μ)` の添字で述べたもの:
`(V_1)_{ord(μ),ord(μ')} = δ_{μ=μ'} exp(K_1 ∑_m μ(m) μ(m+1))`。 -/
theorem V1_apply_ordIndex (K1 : ℝ) (μ μ' : SpinConf M) :
    V1 M K1 (ordIndex μ) (ordIndex μ')
      = (((if μ = μ' then 1 else 0 : ℝ) *
          Real.exp (K1 * ∑ m : Fin M, (μ m : ℝ) * (μ (nextSite m) : ℝ)) : ℝ) : ℂ) := by
  rw [ordIndex_eq_configBasisIso, ordIndex_eq_configBasisIso, V1_apply_configBasisIso]

/-- **`def_transfer_matrix`** の `V_2` の定義式を行番号 `ord(μ)` の添字で述べたもの:
`(V_2)_{ord(μ),ord(μ')} = exp(K_2 ∑_m μ(m) μ'(m))`。 -/
theorem V2_apply_ordIndex (K2 : ℝ) (μ μ' : SpinConf M) :
    V2 M K2 (ordIndex μ) (ordIndex μ')
      = ((Real.exp (K2 * ∑ m : Fin M, (μ m : ℝ) * (μ' m : ℝ)) : ℝ) : ℂ) := by
  rw [ordIndex_eq_configBasisIso, ordIndex_eq_configBasisIso, V2_apply_configBasisIso]

end Ising2D
