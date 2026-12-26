/-
# `Z` と `Y` の反交換関係

対応する人手証明:
`parts/006_ZとYの反交換関係/000_claim_Z_muとZ_nuとY_muとY_nuの反交換関係.typ`
(`<anticommutator_of_Z_and_Y>`)

原文の主張:

  `[Z_μ, Z_ν]₊ = 2 I δ^M_{(μ,ν)}`,  `[Z_μ, Y_ν]₊ = 0`,  `[Y_μ, Y_ν]₊ = 2 I δ^M_{(μ,ν)}`

（`δ^M` は本文の `def_delta_M`。具体版は `ClaimExpSum.lean` の `deltaMod`（ℤ×ℤ の上の合同で定義）。
人手は添字の代表元を `{1, …, M}`（`def_index_set_from_one_to_n`）の元にとる。Lean の添字 `μ, ν : Fin M` は
名前を付けた写像 `finIndexToZZ`（`Fin M → ℤ`）で人手の添字 `finIndexToZZ M μ, finIndexToZZ M ν` へ送り、`deltaM μ ν := deltaMod M (finIndexToZZ M μ) (finIndexToZZ M ν)` とする。
人手の行「この範囲では `μ ≡ ν (mod M) ⟺ μ = ν` であるから δ は `μ = ν` で 1、そうでなければ 0」は `deltaM_of_image_eq`・`deltaM_of_image_ne` である。）

## 原文の証明の状態

原文は `μ = ν` の場合と `μ < ν` の場合の `[Z_μ, Z_ν]₊` だけを計算し、
`[Z_μ, Y_ν]₊` と `[Y_μ, Y_ν]₊` は **TODO** のまま残している。
本ファイルでは 3 つすべてを証明する。

## 証明の構造（原文の計算をどう一般化したか）

原文は `Z_μ Z_ν` と `Z_ν Z_μ` をテンソル因子ごとに書き下し、
「サイト `μ` の因子だけが `σ^z σ^x` と `σ^x σ^z = -σ^z σ^x` で食い違い、
他のサイトの因子は一致する」ことから和が `0` になる、と論じている。

これを次の 2 段に分けて形式化した。

1. `siteProd_anticomm_of_single_site`:
   テンソル積の因子のうち **ただ 1 つのサイト `j` でだけ反可換**で、
   他のサイトでは可換ならば、2 つのテンソル積は反交換する。
   第 `j` 因子のスカラー倍がクロネッカー積の外へ出ること（`siteProd_update_smul`）から、
   符号 `-1` がテンソル積の外へ出る、というのが証明の核。
2. `jw_anticomm`: `Z_μ, Y_ν` の形（Jordan–Wigner 文字列）に 1 を適用する。
   `μ < ν`, `μ = ν`, `μ > ν` の 3 通りで「食い違うサイト `j`」がそれぞれ
   `μ`, `μ`, `ν` になる。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimCommutatorViaAnticommutators
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionIndexSetFromOneToN
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExpSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimKroneckerMultilinear
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatrixDoubleNegation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

variable {M : ℕ}

/-! ## テンソル積の反交換に関する一般補題 -/

/-- `A + (-A) = O`（`def_matrix_sum`・`def_matrix_negation` の成分ごとに `z + (-z) = 0_ℂ`）。 -/
private theorem matrix_add_neg_self_by_components (A : TensorPow M) : A + -A = 0 := by
  ext i j
  simp only [Matrix.add_apply, Matrix.neg_apply, Matrix.zero_apply]
  complex_by_components

/-- **原文の計算の一般化**。

`x, y : Fin M → Mat(2, ℂ)` の作るテンソル積 `siteProd x`, `siteProd y` について、
あるサイト `j` でだけ `y j` と `x j` が反可換で、残りのサイトでは可換ならば、
`siteProd x` と `siteProd y` は反交換する。

原文が「サイト `μ` の因子だけが `σ^z σ^x` と `σ^x σ^z` で符号だけ違い、
他は完全に一致する」と書き下している部分にあたる。 -/
theorem siteProd_anticomm_of_single_site
    (x y : Fin M → Matrix (Fin 2) (Fin 2) ℂ) (j : Fin M)
    (hj : y j * x j = -(x j * y j))
    (hcomm : ∀ i, i ≠ j → y i * x i = x i * y i) :
    siteProd M x * siteProd M y + siteProd M y * siteProd M x = 0 := by
  classical
  have hswap : siteProd M y * siteProd M x = -(siteProd M x * siteProd M y) := by
    rw [← siteProd_mul, ← siteProd_mul]
    have hfam : (y * x : Fin M → Matrix (Fin 2) (Fin 2) ℂ) =
        Function.update (x * y) j ((-1 : ℂ) • ((x * y) j)) := by
      funext i
      by_cases hij : i = j
      · subst i
        simpa only [Pi.mul_apply, Function.update_self, ← neg_eq_neg_one_smul_matrix] using hj
      · simpa only [Pi.mul_apply, Function.update_of_ne hij] using hcomm i hij
    rw [hfam, siteProd_update_smul, Function.update_eq_self, ← neg_eq_neg_one_smul_tensorPow]
  rw [hswap, matrix_add_neg_self_by_components]

/-! ## Jordan–Wigner 文字列の反交換関係 -/

/-- 各サイトで自乗が `I` になる行列を載せた Jordan–Wigner 文字列は、自乗すると `I`。

`Z_μ Z_μ = I`, `Y_μ Y_μ = I`（原文の `μ = ν` の場合）にあたる。
文字列部分 `σ^x ⋯ σ^x` は `σ^x σ^x = I` で消える。 -/
theorem jw_sq (m : Fin M) (A : Matrix (Fin 2) (Fin 2) ℂ) (hA : A * A = 1) :
    siteProd M (jwFamily m A) * siteProd M (jwFamily m A) = 1 := by
  rw [← siteProd_mul]
  have h : (jwFamily m A * jwFamily m A : Fin M → Matrix (Fin 2) (Fin 2) ℂ) = 1 := by
    funext i
    rw [Pi.mul_apply, Pi.one_apply]
    -- 人手の添字 `i, m ∈ {1,…,M}` の ℤ の比較で場合を分ける。Lean の添字 `i, m : Fin M` から人手の添字へは、
    -- 名前を付けた写像 `finIndexToZZ`（`def_index_set_from_one_to_n`）を通す。
    rcases lt_trichotomy (finIndexToZZ M i) (finIndexToZZ M m) with h | h | h
    · rw [jwFamily_of_lt ((finIndexToZZ_lt_iff_val_lt M i m).1 h), pauliX_mul_pauliX]
    · rw [(finIndexToZZ_bijective_onto_index_set M).1 i m h, jwFamily_self, hA]
    · -- `II = I`（`identity_matrix_is_left_unit_of_mat_mult` を `A = I` に）
      rw [jwFamily_of_gt ((finIndexToZZ_lt_iff_val_lt M m i).1 h), identity_matrix_mul]
  rw [h, siteProd_one]

/-- **Jordan–Wigner 文字列どうしの反交換**（原文の計算の一般形）。

サイト `μ` に `A`、サイト `ν` に `B` を載せた 2 つの Jordan–Wigner 文字列は、
`A`, `B` がともに `σ^x` と反可換であり、かつ（`μ = ν` の場合に限り）`A` と `B` が
互いに反可換ならば、反交換する。

食い違うサイトは `μ < ν` なら `μ`（`A` と `σ^x`）、`μ > ν` なら `ν`（`σ^x` と `B`）、
`μ = ν` なら `μ`（`A` と `B`）の 1 つだけである。 -/
theorem jw_anticomm (μ ν : Fin M) (A B : Matrix (Fin 2) (Fin 2) ℂ)
    (hAx : A * pauliX = -(pauliX * A)) (hBx : B * pauliX = -(pauliX * B))
    (hAB : μ = ν → B * A = -(A * B)) :
    siteProd M (jwFamily μ A) * siteProd M (jwFamily ν B) +
      siteProd M (jwFamily ν B) * siteProd M (jwFamily μ A) = 0 := by
  -- 人手の添字 `μ, ν ∈ {1,…,M}` の ℤ の比較で場合を分ける。Lean の添字 `μ, ν : Fin M` から人手の添字へは、
  -- 名前を付けた写像 `finIndexToZZ`（`def_index_set_from_one_to_n`）を通す。
  -- Lean の定義 `jwFamily` は `Fin M` の元の値（ℕ）で比べるので、`jwFamily_of_lt`・`jwFamily_of_gt` へ渡す前に
  -- `finIndexToZZ_lt_iff_val_lt` で移す。等号は写像の単射性（`finIndexToZZ_bijective_onto_index_set` の一つ目）で `Fin M` の元の等号へ移す。
  have hinj := (finIndexToZZ_bijective_onto_index_set M).1
  have hlt := finIndexToZZ_lt_iff_val_lt M
  rcases lt_trichotomy (finIndexToZZ M μ) (finIndexToZZ M ν) with h | h | h
  · -- `μ < ν`: 食い違うのはサイト `μ`（`σ^x` と `A`）
    have hj : (jwFamily ν B) μ * (jwFamily μ A) μ =
        -((jwFamily μ A) μ * (jwFamily ν B) μ) := by
      rw [jwFamily_of_lt ((hlt μ ν).1 h), jwFamily_self, hAx, neg_neg_matrix]
    have hcomm : ∀ i, i ≠ μ →
        (jwFamily ν B) i * (jwFamily μ A) i =
          (jwFamily μ A) i * (jwFamily ν B) i := by
      intro i hi
      rcases lt_trichotomy (finIndexToZZ M i) (finIndexToZZ M μ) with h1 | h1 | h1
      · rw [jwFamily_of_lt ((hlt i μ).1 h1), jwFamily_of_lt ((hlt i ν).1 (lt_trans h1 h))]
      · exact absurd (hinj i μ h1) hi
      · -- `Iσ = σ`・`σI = σ`（`identity_matrix_is_left_unit_of_mat_mult`・`identity_matrix_is_right_unit_of_mat_mult`）
        rw [jwFamily_of_gt ((hlt μ i).1 h1), identity_matrix_mul, mul_identity_matrix]
    have hswap : siteProd M (jwFamily ν B) * siteProd M (jwFamily μ A) =
        -(siteProd M (jwFamily μ A) * siteProd M (jwFamily ν B)) := by
      rw [← siteProd_mul, ← siteProd_mul]
      have hfam : (jwFamily ν B * jwFamily μ A : Fin M → Matrix (Fin 2) (Fin 2) ℂ) =
          Function.update (jwFamily μ A * jwFamily ν B) μ
            ((-1 : ℂ) • ((jwFamily μ A * jwFamily ν B) μ)) := by
        funext i
        by_cases hi : i = μ
        · subst i
          simpa only [Pi.mul_apply, Function.update_self, ← neg_eq_neg_one_smul_matrix] using hj
        · simpa only [Pi.mul_apply, Function.update_of_ne hi] using hcomm i hi
      rw [hfam, siteProd_update_smul, Function.update_eq_self, ← neg_eq_neg_one_smul_tensorPow]
    rw [hswap, matrix_add_neg_self_by_components]
  · -- `μ = ν`: 食い違うのはサイト `μ`（`A` と `B`）
    have he : μ = ν := hinj μ ν h
    refine siteProd_anticomm_of_single_site _ _ μ ?_ ?_
    · rw [← he, jwFamily_self, jwFamily_self]
      exact hAB he
    · intro i hi
      rw [← he]
      rcases lt_trichotomy (finIndexToZZ M i) (finIndexToZZ M μ) with h1 | h1 | h1
      · rw [jwFamily_of_lt ((hlt i μ).1 h1), jwFamily_of_lt ((hlt i μ).1 h1)]
      · exact absurd (hinj i μ h1) hi
      · -- `Iσ = σ`・`σI = σ`（`identity_matrix_is_left_unit_of_mat_mult`・`identity_matrix_is_right_unit_of_mat_mult`）
        rw [jwFamily_of_gt ((hlt μ i).1 h1), identity_matrix_mul, mul_identity_matrix]
  · -- `μ > ν`: 食い違うのはサイト `ν`（`B` と `σ^x`）
    refine siteProd_anticomm_of_single_site _ _ ν ?_ ?_
    · rw [jwFamily_of_lt ((hlt ν μ).1 h), jwFamily_self]
      exact hBx
    · intro i hi
      rcases lt_trichotomy (finIndexToZZ M i) (finIndexToZZ M ν) with h1 | h1 | h1
      · rw [jwFamily_of_lt ((hlt i ν).1 h1), jwFamily_of_lt ((hlt i μ).1 (lt_trans h1 h))]
      · exact absurd (hinj i ν h1) hi
      · -- `Iσ = σ`・`σI = σ`（`identity_matrix_is_left_unit_of_mat_mult`・`identity_matrix_is_right_unit_of_mat_mult`）
        rw [jwFamily_of_gt ((hlt ν i).1 h1), identity_matrix_mul, mul_identity_matrix]

/-! ## 原文の 3 つの反交換関係 -/

/-- 人手の `δ^{(M)}_{(μ,ν)}`（`def_delta_M`、具体版 `deltaMod`）に、Lean の添字 `μ, ν : Fin M` を
名前を付けた写像 `finIndexToZZ`（`def_index_set_from_one_to_n`）で人手の添字 `finIndexToZZ M μ, finIndexToZZ M ν ∈ {1, …, M}` へ送って入れたもの。 -/
noncomputable def deltaM (μ ν : Fin M) : ℂ := deltaMod M (finIndexToZZ M μ) (finIndexToZZ M ν)

/-- 人手の証明（`anticommutator_of_Z_and_Y`）の行「`δ^{(M)}_{(μ,ν)}` は `μ = ν` で 1」（`∵ def_delta_M の定義`）。
人手の添字は `finIndexToZZ M μ`・`finIndexToZZ M ν` で、等しければ `M ∣ 0` なので `deltaMod_self` の値 1 になる。 -/
theorem deltaM_of_image_eq (μ ν : Fin M) (h : finIndexToZZ M μ = finIndexToZZ M ν) : deltaM μ ν = 1 := by
  rw [deltaM, h]
  exact deltaMod_self M (finIndexToZZ M ν)

/-- 人手の証明（`anticommutator_of_Z_and_Y`）の行「`μ, ν ∈ {1, …, M}` の範囲では `μ ≡ ν (mod M) ⟺ μ = ν` であるから、
`δ^{(M)}_{(μ,ν)}` は `μ ≠ ν` で 0」（`∵ def_delta_M の定義`）。人手の添字 `finIndexToZZ M μ`・`finIndexToZZ M ν` の範囲 `1 ≤ · ≤ M` は
`finIndexToZZ_bijective_onto_index_set` の二つ目である。二つの差が `M` の倍数 `M c` なら、`c ≥ 1` でも `c ≤ −1` でも範囲に反し、
`c = 0` なら二つは等しい。 -/
theorem deltaM_of_image_ne (μ ν : Fin M) (h : finIndexToZZ M μ ≠ finIndexToZZ M ν) : deltaM μ ν = 0 := by
  rw [deltaM, deltaMod, if_neg]
  obtain ⟨hμ1, hμM⟩ := (finIndexToZZ_bijective_onto_index_set M).2.1 μ
  obtain ⟨hν1, hνM⟩ := (finIndexToZZ_bijective_onto_index_set M).2.1 ν
  rw [inclusionNNtoZZ_eq_natCast] at hμM hνM
  rintro ⟨c, hc⟩
  apply h
  rcases lt_trichotomy c 0 with hc0 | hc0 | hc0
  · nlinarith
  · rw [hc0, mul_zero] at hc
    linarith
  · nlinarith

/-- `deltaM μ μ = 1`（`deltaM_of_image_eq` で、像の等号が `rfl` で成り立つ場合）。 -/
theorem deltaM_self (μ : Fin M) : deltaM μ μ = 1 := deltaM_of_image_eq μ μ rfl

/-- `μ ≠ ν` なら `deltaM μ ν = 0`（`deltaM_of_image_ne` と、`finIndexToZZ` の単射性
`finIndexToZZ_bijective_onto_index_set` の一つ目）。 -/
theorem deltaM_of_ne {μ ν : Fin M} (h : μ ≠ ν) : deltaM μ ν = 0 :=
  deltaM_of_image_ne μ ν fun he => h ((finIndexToZZ_bijective_onto_index_set M).1 μ ν he)

/-- **`[Z_μ, Z_ν]₊ = 2 I δ^M_{(μ,ν)}`**（`<anticommutator_of_Z_and_Y>` 第 1 式）。
人手の添字 `finIndexToZZ M μ, finIndexToZZ M ν ∈ {1, …, M}` の等号で場合を分ける。 -/
theorem anticomm_Z_Z (μ ν : Fin M) :
    acomm (Z μ) (Z ν) = (2 * deltaM μ ν) • (1 : TensorPow M) := by
  rw [acomm]
  by_cases h : finIndexToZZ M μ = finIndexToZZ M ν
  · have he : μ = ν := (finIndexToZZ_bijective_onto_index_set M).1 μ ν h
    have h1 : Z μ * Z ν = 1 := by rw [he, Z_eq_siteProd]; exact jw_sq ν pauliZ pauliZ_mul_pauliZ
    have h2 : Z ν * Z μ = 1 := by rw [he, Z_eq_siteProd]; exact jw_sq ν pauliZ pauliZ_mul_pauliZ
    rw [h1, h2, deltaM_of_image_eq μ ν h, complex_numbers_form_a_field_mul_one, matrix_two_smul_by_components]
  · have h0 : Z μ * Z ν + Z ν * Z μ = 0 := by
      simpa only [Z_eq_siteProd] using
        jw_anticomm μ ν pauliZ pauliZ pauliZ_mul_pauliX pauliZ_mul_pauliX
          fun he => absurd (congrArg (finIndexToZZ M) he) h
    rw [h0, deltaM_of_image_ne μ ν h, complex_times_zero_is_zero, zero_smul_tensorPow]

/-- **`[Z_μ, Y_ν]₊ = 0`**（`<anticommutator_of_Z_and_Y>` 第 2 式、原文では TODO）。

`μ = ν` の場合も含めてすべての `μ, ν` で成立する
（`σ^y σ^z = -σ^z σ^y` があるので対角成分も消える）。 -/
theorem anticomm_Z_Y (μ ν : Fin M) : acomm (Z μ) (Y ν) = 0 := by
  rw [acomm]
  simpa only [Z_eq_siteProd, Y_eq_siteProd] using
    (jw_anticomm μ ν pauliZ pauliY pauliZ_mul_pauliX pauliY_mul_pauliX
      fun _ => pauliY_mul_pauliZ_anticomm)

/-- **`[Y_μ, Y_ν]₊ = 2 I δ^M_{(μ,ν)}`**（`<anticommutator_of_Z_and_Y>` 第 3 式、原文では TODO）。
人手の添字 `finIndexToZZ M μ, finIndexToZZ M ν ∈ {1, …, M}` の等号で場合を分ける。 -/
theorem anticomm_Y_Y (μ ν : Fin M) :
    acomm (Y μ) (Y ν) = (2 * deltaM μ ν) • (1 : TensorPow M) := by
  rw [acomm]
  by_cases h : finIndexToZZ M μ = finIndexToZZ M ν
  · have he : μ = ν := (finIndexToZZ_bijective_onto_index_set M).1 μ ν h
    have h1 : Y μ * Y ν = 1 := by rw [he, Y_eq_siteProd]; exact jw_sq ν pauliY pauliY_mul_pauliY
    have h2 : Y ν * Y μ = 1 := by rw [he, Y_eq_siteProd]; exact jw_sq ν pauliY pauliY_mul_pauliY
    rw [h1, h2, deltaM_of_image_eq μ ν h, complex_numbers_form_a_field_mul_one, matrix_two_smul_by_components]
  · have h0 : Y μ * Y ν + Y ν * Y μ = 0 := by
      simpa only [Y_eq_siteProd] using
        jw_anticomm μ ν pauliY pauliY pauliY_mul_pauliX pauliY_mul_pauliX
          fun he => absurd (congrArg (finIndexToZZ M) he) h
    rw [h0, deltaM_of_image_ne μ ν h, complex_times_zero_is_zero, zero_smul_tensorPow]

end Ising2D
