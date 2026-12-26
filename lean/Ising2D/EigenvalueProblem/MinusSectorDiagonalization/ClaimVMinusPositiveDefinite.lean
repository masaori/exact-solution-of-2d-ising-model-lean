/-
本文 `iH_minus_is_real_symmetric`、`V_minus_is_positive_definite`、
`trace_V_minus_is_positive` の具体版。
正本: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimVPlusPositiveDefinite
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1MinusSquareRoot
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimSumsOfRealEntryMatricesHaveRealEntries
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionOfOneHalfIsInverseOfTwo
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowTransposeOfMatrixSumsProductsAndScalarMultiples
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTransposeOfMatrixSumsAndScalarMultiples
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesIAndNegativeITimesIInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct

namespace Ising2D

open Matrix

/-- 本文の `iH_minus_is_real_symmetric` で使う `σʸσˣ = (-i)σᶻ` の成分計算。 -/
theorem pauliY_mul_pauliX_eq_minus : pauliY * pauliX = (-Complex.I) • pauliZ := by
  have hminusOneSquare : (-1 : ℂ) * (-1 : ℂ) = 1 := by
    have hminusOne : (-1 : ℂ) = (⟨-1, 0⟩ : ℂ) := by
      apply Complex.ext <;> simp
    calc
      (-1 : ℂ) * (-1 : ℂ) = (⟨-1, 0⟩ : ℂ) * ⟨-1, 0⟩ := by rw [hminusOne]
      _ = ⟨(-1 : ℝ) * (-1) - 0 * 0, (-1) * 0 + 0 * (-1)⟩ :=
        complex_mk_mul_mk (-1) 0 (-1) 0
      _ = (⟨1, 0⟩ : ℂ) := by congr 1 <;> norm_num
      _ = 1 := by apply Complex.ext <;> simp
  have hnegI : (-1 : ℂ) * Complex.I = -Complex.I := by
    calc
      (-1 : ℂ) * Complex.I = (((-1 : ℝ) : ℂ)) * Complex.I := by
        congr 1
        apply Complex.ext <;> simp
      _ = -Complex.I := (complex_neg_eq_ofReal_neg_one_mul Complex.I).symm
  calc
    pauliY * pauliX = !![0, -Complex.I; Complex.I, 0] * !![0, 1; 1, 0] := rfl
    _ = !![0 * 0 + (-Complex.I) * 1, 0 * 1 + (-Complex.I) * 0;
          Complex.I * 0 + 0 * 1, Complex.I * 1 + 0 * 0] := by
      ext i j
      fin_cases i <;> fin_cases j <;> simp only [matrix_mul_apply_sum, Fin.sum_univ_two] <;> rfl
    _ = !![0 + (-Complex.I) * 1, 0 + (-Complex.I) * 0;
          Complex.I * 0 + 0, Complex.I * 1 + 0] := by
      simp only [complex_zero_times_is_zero]
    _ = !![(-Complex.I) * 1, (-Complex.I) * 0;
          Complex.I * 0 + 0, Complex.I * 1 + 0] := by
      rw [complex_zero_plus_is_original, complex_zero_plus_is_original]
    _ = !![(-Complex.I) * 1, (-Complex.I) * 0;
          Complex.I * 0, Complex.I * 1] := by
      rw [complex_numbers_form_a_field_add_zero, complex_numbers_form_a_field_add_zero]
    _ = !![(-Complex.I) * 1, (-Complex.I) * 0; 0, Complex.I * 1] := by
      simp only [complex_times_zero_is_zero]
    _ = !![(-Complex.I) * 1, (-Complex.I) * 0;
          (-Complex.I) * 0, Complex.I * 1] := by
      rw [complex_times_zero_is_zero]
    _ = !![(-Complex.I) * 1, (-Complex.I) * 0;
          (-Complex.I) * 0, Complex.I * ((-1) * (-1))] := by
      rw [hminusOneSquare]
    _ = !![(-Complex.I) * 1, (-Complex.I) * 0;
          (-Complex.I) * 0, (Complex.I * (-1)) * (-1)] := by
      rw [complex_numbers_form_a_field_mul_assoc Complex.I]
    _ = !![(-Complex.I) * 1, (-Complex.I) * 0;
          (-Complex.I) * 0, ((-1) * Complex.I) * (-1)] := by
      rw [complex_numbers_form_a_field_mul_comm Complex.I (-1)]
    _ = !![(-Complex.I) * 1, (-Complex.I) * 0;
          (-Complex.I) * 0, (-Complex.I) * (-1)] := by
      rw [hnegI]
    _ = (-Complex.I) • !![1, 0; 0, -1] := by
      ext i j
      rw [matrix_smul_apply]
      fin_cases i <;> fin_cases j <;> rfl
    _ = (-Complex.I) • pauliZ := rfl

/-- 本文の `iH_minus_is_real_symmetric` で使う隣接する二つの σᶻ の表示。 -/
theorem sigmaZ_castSucc_mul_sigmaZ_succ_kronecker_minus {r : ℕ} (m : Fin (r + 1)) :
    sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m)
      = siteProd (r + 2) (Function.update (Function.update (1 : Fin (r + 2) → Matrix (Fin 2) (Fin 2) ℂ)
          (Fin.succ m) pauliZ) (Fin.castSucc m) pauliZ) := by
  -- 人手の `m` と `m+1` の添字（`finIndexToZZ` の像）は `1_ℤ` だけ違う（`def_index_set_from_one_to_n`）。
  -- `succ m` の像 `ι_{ℕ→ℤ}(m.val + 1_ℕ) + 1_ℤ` は、`inclusion_nn_to_zz` の再帰の式 `ι(k + 1_ℕ) := ι(k) + 1_ℤ`（と Lean の `Fin` の値の定義）により定義どおり
  have hsuccZ : finIndexToZZ (r + 2) (Fin.succ m) = finIndexToZZ (r + 2) (Fin.castSucc m) + 1 := rfl
  have hab : (Fin.castSucc m : Fin (r + 2)) ≠ Fin.succ m := fun h => by
    have := congrArg (finIndexToZZ (r + 2)) h
    omega
  calc
    sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m)
        = siteProd (r + 2) (Function.update 1 (Fin.castSucc m) pauliZ) * sigmaZ (Fin.succ m) := rfl
                                                        -- `def_site_pauli_matrices`（`k → m`, `a → z`）
    _ = siteProd (r + 2) (Function.update 1 (Fin.castSucc m) pauliZ)
          * siteProd (r + 2) (Function.update 1 (Fin.succ m) pauliZ) := rfl
                                                        -- `def_site_pauli_matrices`（`k → m+1`, `a → z`）
    _ = siteProd (r + 2) (fun i =>
          if i = Fin.castSucc m then pauliZ * 1
          else if i = Fin.succ m then 1 * pauliZ else 1 * 1) := by
      rw [← siteProd_mul]                               -- `kronecker_product_rule` (1)（`M → M_col`）
      congr 1
      funext i
      simp only [Pi.mul_apply]
      by_cases ha : i = Fin.castSucc m
      · rw [ha, Function.update_self, Function.update_of_ne hab, if_pos rfl]; rfl
      · by_cases hb : i = Fin.succ m
        · rw [hb, Function.update_self, Function.update_of_ne hab.symm, if_neg hab.symm, if_pos rfl]; rfl
        · rw [Function.update_of_ne ha, Function.update_of_ne hb, if_neg ha, if_neg hb]; rfl
    _ = siteProd (r + 2) (fun i =>
          if i = Fin.castSucc m then pauliZ
          else if i = Fin.succ m then 1 * pauliZ else 1 * 1) := by
      rw [mul_identity_matrix pauliZ]                   -- `identity_matrix_is_right_unit_of_mat_mult`（`m, n → 2`, `A → σ^z`。第 `m` 因子へ）
    _ = siteProd (r + 2) (fun i =>
          if i = Fin.castSucc m then pauliZ
          else if i = Fin.succ m then pauliZ else 1 * 1) := by
      rw [identity_matrix_mul pauliZ]                   -- `identity_matrix_is_left_unit_of_mat_mult`（`m, n → 2`, `A → σ^z`。第 `m+1` 因子へ）
    _ = siteProd (r + 2) (Function.update (Function.update (1 : Fin (r + 2) → Matrix (Fin 2) (Fin 2) ℂ)
          (Fin.succ m) pauliZ) (Fin.castSucc m) pauliZ) := by
      rw [identity_matrix_mul (1 : Matrix (Fin 2) (Fin 2) ℂ)]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`（`m, n → 2`, `A → I`。第 `m`・第 `m+1` 因子以外へ同時に適用）
      congr 1                                           -- 両辺は同じ因子の並び（`Function.update` は `ite` の書き方の違いだけ）
      funext i
      by_cases ha : i = Fin.castSucc m
      · rw [ha, Function.update_self, if_pos rfl]
      · rw [Function.update_of_ne ha, if_neg ha]
        by_cases hb : i = Fin.succ m
        · rw [hb, Function.update_self, if_pos rfl]
        · rw [Function.update_of_ne hb, if_neg hb]; rfl


theorem boundaryG_kronecker_form_minus (r : ℕ) :
    finiteMatrixProduct (r + 1) (boundaryGFactor r)
      = siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)) :=
  calc finiteMatrixProduct (r + 1) (boundaryGFactor r)
      = finiteMatrixProduct (r + 1) (sitePauliFamily (r + 1) (Nat.lt_succ_self (r + 1)) (boundaryGLetter r)) := by
        -- (kG): `F_j^{(G)} = σ_j^{a_j^{(G)}}`
        congr 1
        funext j
        unfold sitePauliFamily boundaryGFactor boundaryGLetter
        by_cases h : j = 0 ∨ j = Fin.last (r + 1)
        · rw [if_pos h, if_pos h]; rfl
        · rw [if_neg h, if_neg h]; rfl
    _ = siteProd (r + 2) (prefixKroneckerFamily (r + 1) (boundaryGLetter r)) :=
        site_pauli_prefix_product_kronecker_form (r + 1) (Nat.lt_succ_self (r + 1)) (boundaryGLetter r)
                                                        -- `site_pauli_prefix_product_kronecker_form`（`r → M_col`, `a_j → a_j^{(G)}`）
    _ = siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)) := by
        -- `a_j^{(G)}` の定義を `M_col` か所へ（`r = M_col` なので `I` の因子は無い）
        congr 1
        funext i
        -- 人手のサイト `1`・`M_col` の添字は `1_ℤ`・`ι_{ℕ→ℤ}(M_col)`（`def_index_set_from_one_to_n`）で、`0`・`Fin.last (r + 1)` の像も同じ値
        have hinj := (finIndexToZZ_bijective_onto_index_set (r + 2)).1
        -- `0` の像 `ι_{ℕ→ℤ}(0_ℕ) + 1_ℤ` は、`inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`（と Lean の `Fin` の値の定義）どおりに `0_ℤ + 1_ℤ`、ℤ の `0 + 1 = 1`
        have hzeroZ : finIndexToZZ (r + 2) (0 : Fin (r + 2)) = 1 := zero_add (1 : ℤ)
        -- `Fin.last (r + 1)` の像 `ι_{ℕ→ℤ}(r + 1) + 1_ℤ` は、`inclusion_nn_to_zz` の再帰の式 `ι(k + 1_ℕ) := ι(k) + 1_ℤ`（と Lean の `Fin` の値・ℕ の和の定義）により定義どおり `ι_{ℕ→ℤ}(r + 2)`
        have hlastZ : finIndexToZZ (r + 2) (Fin.last (r + 1)) = inclusionNNtoZZ (r + 2) := rfl
        have hf : firstSite (r + 2) (by omega) = (0 : Fin (r + 2)) :=
          hinj _ _ (by rw [finIndexToZZ_firstSite, hzeroZ])
        have hl : lastSite (r + 2) (by omega) = Fin.last (r + 1) :=
          hinj _ _ (by rw [finIndexToZZ_lastSite, hlastZ])
        rw [prefixKroneckerFamily, dif_pos (show (i : ℕ) < r + 1 + 1 by omega)]
        simp only [boundaryGLetter, boundaryYXYFamily, hf, hl, Fin.eta]

theorem Y_castSucc_mul_Z_succ_minus {r : ℕ} (m : Fin (r + 1)) :
    Y (Fin.castSucc m) * Z (Fin.succ m)
      = (-Complex.I) • (sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m)) := by
  -- 人手の `m` と `m+1` の添字（`finIndexToZZ` の像）は `1_ℤ` だけ違う（`def_index_set_from_one_to_n`）。
  -- `succ m` の像 `ι_{ℕ→ℤ}(m.val + 1_ℕ) + 1_ℤ` は、`inclusion_nn_to_zz` の再帰の式 `ι(k + 1_ℕ) := ι(k) + 1_ℤ`（と Lean の `Fin` の値の定義）により定義どおり
  have hsuccZ : finIndexToZZ (r + 2) (Fin.succ m) = finIndexToZZ (r + 2) (Fin.castSucc m) + 1 := rfl
  have hab : (Fin.castSucc m : Fin (r + 2)) ≠ Fin.succ m := fun h => by
    have := congrArg (finIndexToZZ (r + 2)) h
    omega
  have hinj := (finIndexToZZ_bijective_onto_index_set (r + 2)).1
  calc
    Y (Fin.castSucc m) * Z (Fin.succ m)
        = siteProd (r + 2) (jwFamily (Fin.castSucc m) pauliY) * Z (Fin.succ m) := by
          rw [Y_prefix_kronecker_form (Fin.castSucc m)]        -- 準備の `Y_m` の表示（Step 1 の準備の `Y_m` の表示）
    _ = siteProd (r + 2) (jwFamily (Fin.castSucc m) pauliY)
          * siteProd (r + 2) (jwFamily (Fin.succ m) pauliZ) := by
          rw [Z_prefix_kronecker_form (Fin.succ m)]            -- 準備の `Z_{m+1}` の表示（Step 1 の準備の `Z_m` の表示（`m → m+1`））
    _ = siteProd (r + 2) (fun i =>
          if finIndexToZZ (r + 2) i < finIndexToZZ (r + 2) (Fin.castSucc m) then pauliX * pauliX
          else if i = Fin.castSucc m then pauliY * pauliX
          else if i = Fin.succ m then 1 * pauliZ else 1 * 1) := by
      rw [← siteProd_mul]                               -- `kronecker_product_rule` (1)（`M → M_col`）
      congr 1
      funext i
      simp only [Pi.mul_apply]
      -- 人手の添字 `finIndexToZZ (r + 2) i` を ℤ の順序で人手の `m`・`m+1`（`hsuccZ`）の添字と比べ、
      -- `i < m` で `σ^xσ^x`、`i = m` で `σ^yσ^x`、`i = m+1` で `Iσ^z`、`i > m+1` で `II` の因子。
      -- Lean の定義 `jwFamily` は `Fin` の元の値（ℕ）で比べるので、`finIndexToZZ_lt_iff_val_lt` で移す
      rcases lt_trichotomy (finIndexToZZ (r + 2) i) (finIndexToZZ (r + 2) (Fin.castSucc m)) with h | h | h
      · rw [jwFamily_of_lt ((finIndexToZZ_lt_iff_val_lt (r + 2) _ _).1 h),
          jwFamily_of_lt ((finIndexToZZ_lt_iff_val_lt (r + 2) i (Fin.succ m)).1 (by omega)), if_pos h]
      · have he : i = Fin.castSucc m := hinj i (Fin.castSucc m) h
        rw [he, jwFamily_self,
          jwFamily_of_lt ((finIndexToZZ_lt_iff_val_lt (r + 2) (Fin.castSucc m) (Fin.succ m)).1 (by omega)),
          if_neg (lt_irrefl _), if_pos rfl]
      · have hne : i ≠ Fin.castSucc m := fun he => by rw [he] at h; exact lt_irrefl _ h
        rw [jwFamily_of_gt ((finIndexToZZ_lt_iff_val_lt (r + 2) _ _).1 h), if_neg (lt_asymm h), if_neg hne]
        rcases lt_trichotomy (finIndexToZZ (r + 2) i) (finIndexToZZ (r + 2) (Fin.succ m)) with h' | h' | h'
        · omega
        · have he : i = Fin.succ m := hinj i (Fin.succ m) h'
          rw [he, jwFamily_self, if_pos rfl]
        · have hne' : i ≠ Fin.succ m := fun he => by rw [he] at h'; exact lt_irrefl _ h'
          rw [jwFamily_of_gt ((finIndexToZZ_lt_iff_val_lt (r + 2) _ _).1 h'), if_neg hne']
    _ = siteProd (r + 2) (fun i =>
          if finIndexToZZ (r + 2) i < finIndexToZZ (r + 2) (Fin.castSucc m) then 1
          else if i = Fin.castSucc m then pauliY * pauliX
          else if i = Fin.succ m then 1 * pauliZ else 1 * 1) := by
      rw [pauliX_mul_pauliX]                            -- `pauli_matrix_products` の `σ^xσ^x = I`（第 1 から第 `m-1` 因子へ同時に適用）
    _ = siteProd (r + 2) (fun i =>
          if finIndexToZZ (r + 2) i < finIndexToZZ (r + 2) (Fin.castSucc m) then 1
          else if i = Fin.castSucc m then pauliY * pauliX
          else if i = Fin.succ m then pauliZ else 1 * 1) := by
      rw [identity_matrix_mul pauliZ]                   -- `identity_matrix_is_left_unit_of_mat_mult`（`m, n → 2`, `A → σ^z`。第 `m+1` 因子へ）
    _ = siteProd (r + 2) (Function.update (Function.update (1 : Fin (r + 2) → Matrix (Fin 2) (Fin 2) ℂ)
          (Fin.succ m) pauliZ) (Fin.castSucc m) (pauliY * pauliX)) := by
      rw [identity_matrix_mul (1 : Matrix (Fin 2) (Fin 2) ℂ)]
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`（`m, n → 2`, `A → I`。第 `m+2` 以降の因子へ同時に適用）
      congr 1                                           -- 両辺は同じ因子の並び `I⊠⋯⊠I⊠(σ^yσ^x)⊠σ^z⊠I⊠⋯⊠I`（`Function.update` は `ite` の書き方の違いだけ）
      funext i
      by_cases ha : i = Fin.castSucc m
      · rw [ha, Function.update_self, if_neg (lt_irrefl _), if_pos rfl]
      · rw [Function.update_of_ne ha, if_neg ha]
        by_cases hb : i = Fin.succ m
        · rw [hb, Function.update_self, if_neg (by omega), if_pos rfl]
        · rw [Function.update_of_ne hb, if_neg hb]
          by_cases hlt : finIndexToZZ (r + 2) i < finIndexToZZ (r + 2) (Fin.castSucc m)
          · rw [if_pos hlt]; rfl
          · rw [if_neg hlt]; rfl
    _ = siteProd (r + 2) (Function.update (Function.update (1 : Fin (r + 2) → Matrix (Fin 2) (Fin 2) ℂ)
          (Fin.succ m) pauliZ) (Fin.castSucc m) ((-Complex.I) • pauliZ)) := by
      rw [pauliY_mul_pauliX_eq_minus]                   -- Step 0 の `σ^yσ^x = (-i)σ^z`
    _ = (-Complex.I) • siteProd (r + 2) (Function.update (Function.update (1 : Fin (r + 2) → Matrix (Fin 2) (Fin 2) ℂ)
          (Fin.succ m) pauliZ) (Fin.castSucc m) pauliZ) :=
      siteProd_update_smul _ (Fin.castSucc m) (-Complex.I) pauliZ
                                                        -- `kronecker_multilinear` の `r = 1` の場合（`j → m`, `c → -i`, `A_m → σ^z`, `A_{m+1} → σ^z`, `A_k → I`）。具体版 `siteProd_update_smul`
    _ = (-Complex.I) • (sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m)) := by
      rw [sigmaZ_castSucc_mul_sigmaZ_succ_kronecker_minus]    -- 準備の `σ^z_mσ^z_{m+1}` の表示

theorem boundaryYXYFamily_eq_ite_minus (r : ℕ) :
    boundaryYXYFamily (r + 2) (by omega)
      = fun i : Fin (r + 2) => if i = 0 then pauliY else if i = Fin.last (r + 1) then pauliY else pauliX := by
  funext i
  -- 人手のサイト `1`・`M_col` の添字は `1_ℤ`・`ι_{ℕ→ℤ}(M_col)`（`def_index_set_from_one_to_n`）で、`0`・`Fin.last (r + 1)` の像も同じ値
  have hinj := (finIndexToZZ_bijective_onto_index_set (r + 2)).1
  -- `0` の像 `ι_{ℕ→ℤ}(0_ℕ) + 1_ℤ` は、`inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`（と Lean の `Fin` の値の定義）どおりに `0_ℤ + 1_ℤ`、ℤ の `0 + 1 = 1`
  have hzeroZ : finIndexToZZ (r + 2) (0 : Fin (r + 2)) = 1 := zero_add (1 : ℤ)
  -- `Fin.last (r + 1)` の像 `ι_{ℕ→ℤ}(r + 1) + 1_ℤ` は、`inclusion_nn_to_zz` の再帰の式 `ι(k + 1_ℕ) := ι(k) + 1_ℤ`（と Lean の `Fin` の値・ℕ の和の定義）により定義どおり `ι_{ℕ→ℤ}(r + 2)`
  have hlastZ : finIndexToZZ (r + 2) (Fin.last (r + 1)) = inclusionNNtoZZ (r + 2) := rfl
  have hf : firstSite (r + 2) (by omega) = (0 : Fin (r + 2)) :=
    hinj _ _ (by rw [finIndexToZZ_firstSite, hzeroZ])
  have hl : lastSite (r + 2) (by omega) = Fin.last (r + 1) :=
    hinj _ _ (by rw [finIndexToZZ_lastSite, hlastZ])
  simp only [boundaryYXYFamily, hf, hl]
  by_cases h0 : i = 0
  · rw [if_pos (Or.inl h0), if_pos h0]
  · rw [if_neg h0]
    by_cases hl' : i = Fin.last (r + 1)
    · rw [if_pos (Or.inr hl'), if_pos hl']
    · rw [if_neg (by tauto), if_neg hl']

/-- 本文 `iH_minus_is_real_symmetric` の G の転置。 -/
theorem boundaryYXY_transpose_minus (r : ℕ) :
    (siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)))ᵀ
      = siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)) := by
  -- 人手の第 `1` 因子と第 `M_col` 因子は異なる（人手の添字 `1_ℤ` と `ι_{ℕ→ℤ}(M_col)`。`def_index_set_from_one_to_n`）
  -- `0` の像 `ι_{ℕ→ℤ}(0_ℕ) + 1_ℤ` は、`inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`（と Lean の `Fin` の値の定義）どおりに `0_ℤ + 1_ℤ`、ℤ の `0 + 1 = 1`
  have hzeroZ : finIndexToZZ (r + 2) (0 : Fin (r + 2)) = 1 := zero_add (1 : ℤ)
  -- `Fin.last (r + 1)` の像 `ι_{ℕ→ℤ}(r + 1) + 1_ℤ` は、`inclusion_nn_to_zz` の再帰の式 `ι(k + 1_ℕ) := ι(k) + 1_ℤ`（と Lean の `Fin` の値・ℕ の和の定義）により定義どおり `ι_{ℕ→ℤ}(r + 2)`
  have hlastZ : finIndexToZZ (r + 2) (Fin.last (r + 1)) = inclusionNNtoZZ (r + 2) := rfl
  have hM2 : 2 ≤ inclusionNNtoZZ (r + 2) := by rw [inclusionNNtoZZ_eq_natCast]; omega
  have h0l : (0 : Fin (r + 2)) ≠ Fin.last (r + 1) := by
    intro h
    have := congrArg (finIndexToZZ (r + 2)) h
    rw [hzeroZ, hlastZ] at this
    omega
  -- 因子の並び `A⊠σ^x⊠⋯⊠σ^x⊠B`（第 `1` 因子 `A`、第 `M_col` 因子 `B`）
  let F : Matrix (Fin 2) (Fin 2) ℂ → Matrix (Fin 2) (Fin 2) ℂ → Fin (r + 2) → Matrix (Fin 2) (Fin 2) ℂ :=
    fun A B i => if i = 0 then A else if i = Fin.last (r + 1) then B else pauliX
  -- `F A B` は `F A' B` の第 `1` 因子を `A` に置き換えたもの、`F A B` は `F A B'` の第 `M_col` 因子を `B` に置き換えたもの
  -- （`kronecker_multilinear` を引くための書き方の違いだけ）
  have hupd0 : ∀ A A' B, F A B = Function.update (F A' B) 0 A := by
    intro A A' B
    funext i
    by_cases h0 : i = 0
    · rw [h0, Function.update_self]; simp only [F, if_pos rfl]
    · rw [Function.update_of_ne h0]; simp only [F, if_neg h0]
  have hupdl : ∀ A B B', F A B = Function.update (F A B') (Fin.last (r + 1)) B := by
    intro A B B'
    funext i
    by_cases hl : i = Fin.last (r + 1)
    · rw [hl, Function.update_self]; simp only [F, if_neg h0l.symm, ↓reduceIte]
    · rw [Function.update_of_ne hl]; simp only [F, if_neg hl]
  calc
    (siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)))ᵀ
        = (siteProd (r + 2) (F pauliY pauliY))ᵀ := by
      rw [boundaryYXYFamily_eq_ite_minus]                     -- Step 2 の準備の `G` の表示
    _ = siteProd (r + 2) (fun i => if i = 0 then pauliYᵀ
          else if i = Fin.last (r + 1) then pauliYᵀ else pauliXᵀ) := by
      rw [siteProd_transpose]                           -- `kronecker_transpose`（`M → M_col`, `A_1, A_{M_col} → σ^y`, `A_k → σ^x`（`2 ≤ k ≤ M_col-1`））
      congr 1
      funext i
      simp only [F]
      by_cases h0 : i = 0
      · rw [if_pos h0, if_pos h0]
      · rw [if_neg h0, if_neg h0]
        by_cases hl : i = Fin.last (r + 1)
        · rw [if_pos hl, if_pos hl]
        · rw [if_neg hl, if_neg hl]
    _ = siteProd (r + 2) (fun i => if i = 0 then pauliYᵀ
          else if i = Fin.last (r + 1) then pauliYᵀ else pauliX) := by
      rw [pauliX_transpose]                             -- `transpose_of_pauli_x`（第 `2` から第 `M_col-1` 因子へ同時に適用）
    _ = siteProd (r + 2) (F (-pauliY) (-pauliY)) := by
      rw [pauliY_transpose]                             -- `transpose_of_pauli_y`（第 `1` 因子と第 `M_col` 因子へ同時に適用）
    _ = siteProd (r + 2) (F ((-1 : ℂ) • pauliY) ((-1 : ℂ) • pauliY)) := by
      rw [neg_eq_neg_one_smul_matrix pauliY]            -- `negation_is_scalar_multiple_by_minus_one`（`m, n → 2`, `A → σ^y`。第 `1` 因子と第 `M_col` 因子へ同時に適用）
    _ = (-1 : ℂ) • siteProd (r + 2) (F pauliY ((-1 : ℂ) • pauliY)) := by
      rw [hupd0 ((-1 : ℂ) • pauliY) pauliY ((-1 : ℂ) • pauliY)]
      conv_rhs => rw [hupd0 pauliY pauliY ((-1 : ℂ) • pauliY)]
      exact siteProd_update_smul _ 0 (-1 : ℂ) pauliY
                                                        -- `kronecker_multilinear` の `r = 1` の場合（`j → 1`, `c → -1_ℂ`, `A_1 → σ^y`, `A_k → σ^x`, `A_{M_col} → (-1_ℂ)σ^y`）。具体版 `siteProd_update_smul`
    _ = (-1 : ℂ) • ((-1 : ℂ) • siteProd (r + 2) (F pauliY pauliY)) := by
      rw [hupdl pauliY ((-1 : ℂ) • pauliY) pauliY]
      conv_rhs => rw [hupdl pauliY pauliY pauliY]
      congr 1
      exact siteProd_update_smul _ (Fin.last (r + 1)) (-1 : ℂ) pauliY
                                                        -- `kronecker_multilinear` の `r = 1` の場合（`j → M_col`, `c → -1_ℂ`, `A_1 → σ^y`, `A_k → σ^x`, `A_{M_col} → σ^y`）。同上
    _ = ((-1 : ℂ) * (-1)) • siteProd (r + 2) (F pauliY pauliY) :=
      scalar_multiple_is_associative_tensorPow _ _ _    -- `scalar_multiple_is_associative`（`a, b → -1_ℂ`）
    _ = (1 : ℂ) • siteProd (r + 2) (F pauliY pauliY) := by
      rw [mul_neg_one, neg_neg]                         -- ℂ で `(-1)·(-1) = 1`（`definition_of_cc` の積）
    _ = siteProd (r + 2) (F pauliY pauliY) :=
      one_smul_tensorPow _                              -- `scalar_multiple_by_one`（`TensorPow M` の具体版 `one_smul_tensorPow`）
    _ = siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)) := by
      rw [boundaryYXYFamily_eq_ite_minus]                     -- Step 2 の準備の `G` の表示


theorem boundaryYXY_eq_neg_one_smul_real_minus (r : ℕ) :
    siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega))
      = ((-1 : ℝ) : ℂ) • siteProd (r + 2) (fun i : Fin (r + 2) =>
          if i = 0 then pauliYReal else if i = Fin.last (r + 1) then pauliYReal else pauliX) := by
  -- 人手の第 `1` 因子と第 `M_col` 因子は異なる（人手の添字 `1_ℤ` と `ι_{ℕ→ℤ}(M_col)`。`def_index_set_from_one_to_n`）
  -- `0` の像 `ι_{ℕ→ℤ}(0_ℕ) + 1_ℤ` は、`inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`（と Lean の `Fin` の値の定義）どおりに `0_ℤ + 1_ℤ`、ℤ の `0 + 1 = 1`
  have hzeroZ : finIndexToZZ (r + 2) (0 : Fin (r + 2)) = 1 := zero_add (1 : ℤ)
  -- `Fin.last (r + 1)` の像 `ι_{ℕ→ℤ}(r + 1) + 1_ℤ` は、`inclusion_nn_to_zz` の再帰の式 `ι(k + 1_ℕ) := ι(k) + 1_ℤ`（と Lean の `Fin` の値・ℕ の和の定義）により定義どおり `ι_{ℕ→ℤ}(r + 2)`
  have hlastZ : finIndexToZZ (r + 2) (Fin.last (r + 1)) = inclusionNNtoZZ (r + 2) := rfl
  have hM2 : 2 ≤ inclusionNNtoZZ (r + 2) := by rw [inclusionNNtoZZ_eq_natCast]; omega
  have h0l : (0 : Fin (r + 2)) ≠ Fin.last (r + 1) := by
    intro h
    have := congrArg (finIndexToZZ (r + 2)) h
    rw [hzeroZ, hlastZ] at this
    omega
  -- 因子の並び `A⊠σ^x⊠⋯⊠σ^x⊠B`（第 `1` 因子 `A`、第 `M_col` 因子 `B`）。`boundaryYXY_transpose` と同じ書き方
  let F : Matrix (Fin 2) (Fin 2) ℂ → Matrix (Fin 2) (Fin 2) ℂ → Fin (r + 2) → Matrix (Fin 2) (Fin 2) ℂ :=
    fun A B i => if i = 0 then A else if i = Fin.last (r + 1) then B else pauliX
  have hupd0 : ∀ A A' B, F A B = Function.update (F A' B) 0 A := by
    intro A A' B
    funext i
    by_cases h0 : i = 0
    · rw [h0, Function.update_self]; simp only [F, if_pos rfl]
    · rw [Function.update_of_ne h0]; simp only [F, if_neg h0]
  have hupdl : ∀ A B B', F A B = Function.update (F A B') (Fin.last (r + 1)) B := by
    intro A B B'
    funext i
    by_cases hl : i = Fin.last (r + 1)
    · rw [hl, Function.update_self]; simp only [F, if_neg h0l.symm, ↓reduceIte]
    · rw [Function.update_of_ne hl]; simp only [F, if_neg hl]
  have hneg : (-1 : ℂ) = ((-1 : ℝ) : ℂ) :=
    (complex_neg_eq_ofReal_neg_one_mul 1).trans (complex_numbers_form_a_field_mul_one _)
  calc
    siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega))
        = siteProd (r + 2) (F pauliY pauliY) := by
      rw [boundaryYXYFamily_eq_ite_minus]                     -- Step 2 の準備の `G` の表示
    _ = siteProd (r + 2) (F (Complex.I • pauliYReal) (Complex.I • pauliYReal)) := by
      rw [pauliY_eq_I_smul_pauliYReal]                  -- `pauli_y_is_i_times_real_factor`（第 `1` 因子と第 `M_col` 因子へ同時に適用）
    _ = Complex.I • siteProd (r + 2) (F pauliYReal (Complex.I • pauliYReal)) := by
      rw [hupd0 (Complex.I • pauliYReal) pauliYReal (Complex.I • pauliYReal)]
      conv_rhs => rw [hupd0 pauliYReal pauliYReal (Complex.I • pauliYReal)]
      exact siteProd_update_smul _ 0 Complex.I pauliYReal
                                                        -- `kronecker_multilinear` の `r = 1` の場合（`j → 1`, `c → i`, `A_1 → R^y`, `A_k → σ^x`, `A_{M_col} → iR^y`）。具体版 `siteProd_update_smul`（`boundaryYXY_transpose` と同じ）
    _ = Complex.I • (Complex.I • siteProd (r + 2) (F pauliYReal pauliYReal)) := by
      rw [hupdl pauliYReal (Complex.I • pauliYReal) pauliYReal]
      conv_rhs => rw [hupdl pauliYReal pauliYReal pauliYReal]
      congr 1
      exact siteProd_update_smul _ (Fin.last (r + 1)) Complex.I pauliYReal
                                                        -- `kronecker_multilinear` の `r = 1` の場合（`j → M_col`, `c → i`, `A_1 → R^y`, `A_k → σ^x`, `A_{M_col} → R^y`）。同上
    _ = (Complex.I * Complex.I) • siteProd (r + 2) (F pauliYReal pauliYReal) :=
      scalar_multiple_is_associative_tensorPow _ _ _    -- `scalar_multiple_is_associative`（`a, b → i`）
    _ = (-1 : ℂ) • siteProd (r + 2) (F pauliYReal pauliYReal) := by
      have hii : Complex.I * Complex.I = (-1 : ℂ) := by
        calc
          Complex.I * Complex.I = (⟨0, 1⟩ : ℂ) * (⟨0, 1⟩ : ℂ) := by
            rw [complex_I_eq_mk]                       -- `def_imaginary_unit` の `i = (0,1)`
          _ = (⟨0 * 0 - 1 * 1, 0 * 1 + 1 * 0⟩ : ℂ) :=
            complex_mk_mul_mk 0 1 0 1                  -- `definition_of_cc` の積
          _ = (⟨-1, 0⟩ : ℂ) := by congr 1 <;> norm_num
          _ = ((-1 : ℝ) : ℂ) := (complex_ofReal_eq_mk (-1)).symm
          _ = (-1 : ℂ) := hneg.symm
      rw [hii]
    _ = ((-1 : ℝ) : ℂ) • siteProd (r + 2) (F pauliYReal pauliYReal) := by
      rw [hneg]                                        -- `inclusion_rr_to_cc` の略記


theorem sigmaZ_castSucc_mul_sigmaZ_succ_transpose_minus {r : ℕ} (m : Fin (r + 1)) :
    (sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m))ᵀ = sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m) := by
  -- 人手の `m` と `m+1` の添字（`finIndexToZZ` の像）は `1_ℤ` だけ違う（`def_index_set_from_one_to_n`）。
  -- `succ m` の像 `ι_{ℕ→ℤ}(m.val + 1_ℕ) + 1_ℤ` は、`inclusion_nn_to_zz` の再帰の式 `ι(k + 1_ℕ) := ι(k) + 1_ℤ`（と Lean の `Fin` の値の定義）により定義どおり
  have hsuccZ : finIndexToZZ (r + 2) (Fin.succ m) = finIndexToZZ (r + 2) (Fin.castSucc m) + 1 := rfl
  have hab : (Fin.castSucc m : Fin (r + 2)) ≠ Fin.succ m := fun h => by
    have := congrArg (finIndexToZZ (r + 2)) h
    omega
  have hform : Function.update (Function.update (1 : Fin (r + 2) → Matrix (Fin 2) (Fin 2) ℂ)
      (Fin.succ m) pauliZ) (Fin.castSucc m) pauliZ
        = fun i => if i = Fin.castSucc m then pauliZ else if i = Fin.succ m then pauliZ else 1 := by
    funext i
    by_cases ha : i = Fin.castSucc m
    · rw [ha, Function.update_self, if_pos rfl]
    · rw [Function.update_of_ne ha, if_neg ha]
      by_cases hb : i = Fin.succ m
      · rw [hb, Function.update_self, if_pos rfl]
      · rw [Function.update_of_ne hb, if_neg hb]; rfl
  calc
    (sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m))ᵀ
        = (siteProd (r + 2) (Function.update (Function.update (1 : Fin (r + 2) → Matrix (Fin 2) (Fin 2) ℂ)
            (Fin.succ m) pauliZ) (Fin.castSucc m) pauliZ))ᵀ := by
      rw [sigmaZ_castSucc_mul_sigmaZ_succ_kronecker_minus]    -- Step 2 の準備の `σ^z_mσ^z_{m+1}` の表示
    _ = siteProd (r + 2) (fun i => if i = Fin.castSucc m then pauliZᵀ
          else if i = Fin.succ m then pauliZᵀ else (1 : Matrix (Fin 2) (Fin 2) ℂ)ᵀ) := by
      rw [siteProd_transpose, hform]                    -- `kronecker_transpose`（`M → M_col`, `A_m, A_{m+1} → σ^z`, `A_k → I`（`k ≠ m, m+1`））
      congr 1
      funext i
      dsimp only
      by_cases ha : i = Fin.castSucc m
      · rw [if_pos ha, if_pos ha]
      · rw [if_neg ha, if_neg ha]
        by_cases hb : i = Fin.succ m
        · rw [if_pos hb, if_pos hb]
        · rw [if_neg hb, if_neg hb]
    _ = siteProd (r + 2) (fun i => if i = Fin.castSucc m then pauliZᵀ
          else if i = Fin.succ m then pauliZᵀ else 1) := by
      rw [identity_matrix_two_transpose]                -- `transpose_of_identity_matrix_of_order_two`（第 `m`・第 `m+1` 因子以外の因子へ同時に適用）
    _ = siteProd (r + 2) (fun i => if i = Fin.castSucc m then pauliZ
          else if i = Fin.succ m then pauliZ else 1) := by
      rw [pauliZ_transpose]                             -- `transpose_of_pauli_z`（第 `m` 因子と第 `m+1` 因子へ同時に適用）
    _ = sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m) := by
      rw [sigmaZ_castSucc_mul_sigmaZ_succ_kronecker_minus, hform]   -- Step 2 の準備の `σ^z_mσ^z_{m+1}` の表示


theorem sigmaZ_castSucc_mul_sigmaZ_succ_hasRealEntries_minus {r : ℕ} (m : Fin (r + 1)) :
    MatrixHasRealEntries (card_conf_is_at_least_one (r + 2)) (card_conf_is_at_least_one (r + 2))
      (sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m)) := by
  rw [sigmaZ_castSucc_mul_sigmaZ_succ_kronecker_minus]        -- Step 2 の準備の `σ^z_mσ^z_{m+1}` の表示
  refine siteProd_hasRealEntries _ (card_conf_is_at_least_one _) fun k => ?_          -- `kronecker_of_real_entry_matrices_has_real_entries`（`M → M_col`, `A_m, A_{m+1} → σ^z`, `A_k → I`（`k ≠ m, m+1`））
  by_cases ha : k = Fin.castSucc m
  · rw [ha, Function.update_self]
    exact pauliZ_hasRealEntries                         -- `pauli_z_has_real_entries`（第 `m` 因子）
  · rw [Function.update_of_ne ha]
    by_cases hb : k = Fin.succ m
    · rw [hb, Function.update_self]
      exact pauliZ_hasRealEntries                       -- `pauli_z_has_real_entries`（第 `m+1` 因子）
    · rw [Function.update_of_ne hb]
      exact identity_matrix_two_hasRealEntries          -- `identity_matrix_of_order_two_has_real_entries`


theorem boundaryYXY_hasRealEntries_minus (r : ℕ) :
    MatrixHasRealEntries (card_conf_is_at_least_one (r + 2)) (card_conf_is_at_least_one (r + 2))
      (siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega))) := by
  rw [boundaryYXY_eq_neg_one_smul_real_minus]                 -- 上の鎖
  refine real_smul_hasRealEntries_tensorPow (-1) _ ?_   -- `real_scalar_multiple_of_real_entry_matrix_has_real_entries`（`m, n → 2^{M_col}`, `c → -1`）
  refine siteProd_hasRealEntries _ (card_conf_is_at_least_one _) fun k => ?_          -- `kronecker_of_real_entry_matrices_has_real_entries`（`M → M_col`, `A_1, A_{M_col} → R^y`, `A_k → σ^x`（`2 ≤ k ≤ M_col-1`））
  by_cases h0 : k = 0
  · rw [if_pos h0]
    exact pauliYReal_hasRealEntries                     -- `real_factor_of_pauli_y_has_real_entries`（第 `1` 因子）
  · rw [if_neg h0]
    by_cases hl : k = Fin.last (r + 1)
    · rw [if_pos hl]
      exact pauliYReal_hasRealEntries                   -- `real_factor_of_pauli_y_has_real_entries`（第 `M_col` 因子）
    · rw [if_neg hl]
      exact pauliX_hasRealEntries                       -- `pauli_x_has_real_entries`（第 `2` から第 `M_col-1` 因子）


/-- 本文 `iH_minus_is_real_symmetric` の境界項 `Y_{M_col} Z_1 = (-i)G` の鎖。 -/
theorem Y_last_mul_Z_zero_minus (r : ℕ) :
    Y (Fin.last (r + 1)) * Z (0 : Fin (r + 2))
      = (-Complex.I) • finiteMatrixProduct (r + 1) (boundaryGFactor r) := by
  have hinj := (finIndexToZZ_bijective_onto_index_set (r + 2)).1
  have hrange := (finIndexToZZ_bijective_onto_index_set (r + 2)).2.1
  -- `0` の像 `ι_{ℕ→ℤ}(0_ℕ) + 1_ℤ` は、`inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`（と Lean の `Fin` の値の定義）どおりに `0_ℤ + 1_ℤ`、ℤ の `0 + 1 = 1`
  have hzeroZ : finIndexToZZ (r + 2) (0 : Fin (r + 2)) = 1 := zero_add (1 : ℤ)
  -- `Fin.last (r + 1)` の像 `ι_{ℕ→ℤ}(r + 1) + 1_ℤ` は、`inclusion_nn_to_zz` の再帰の式 `ι(k + 1_ℕ) := ι(k) + 1_ℤ`（と Lean の `Fin` の値・ℕ の和の定義）により定義どおり `ι_{ℕ→ℤ}(r + 2)`
  have hlastZ : finIndexToZZ (r + 2) (Fin.last (r + 1)) = inclusionNNtoZZ (r + 2) := rfl
  have hM2 : 2 ≤ inclusionNNtoZZ (r + 2) := by rw [inclusionNNtoZZ_eq_natCast]; omega
  -- 人手の第 `1` 因子と第 `M_col` 因子は異なる（人手の添字 `1_ℤ` と `ι_{ℕ→ℤ}(M_col)`。`def_index_set_from_one_to_n`）
  have h0l : (0 : Fin (r + 2)) ≠ Fin.last (r + 1) := by
    intro h
    have := congrArg (finIndexToZZ (r + 2)) h
    rw [hzeroZ, hlastZ] at this
    omega
  calc
    Y (Fin.last (r + 1)) * Z (0 : Fin (r + 2))
        = siteProd (r + 2) (jwFamily (Fin.last (r + 1)) pauliY) * Z (0 : Fin (r + 2)) := by
          rw [Y_prefix_kronecker_form (Fin.last (r + 1))]      -- 準備の `Y_{M_col}` の表示（Step 1 の準備の `Y_m` の表示（`m → M_col`）。第 1 因子を分けて書く人手の 2 行目は因子の並びの書き方だけで、Lean の段は無い）
    _ = siteProd (r + 2) (jwFamily (Fin.last (r + 1)) pauliY)
          * siteProd (r + 2) (jwFamily (0 : Fin (r + 2)) pauliZ) := by
          rw [Z_prefix_kronecker_form (0 : Fin (r + 2))]       -- 準備の `Z_1` の表示（Step 1 の準備の `Z_m` の表示（`m → 1`）。最後の因子を分けて書く人手の 2 行目は Lean の段が無い）
    _ = siteProd (r + 2) (fun i =>
          if i = 0 then pauliX * pauliZ
          else if i = Fin.last (r + 1) then pauliY * 1 else pauliX * 1) := by
      rw [← siteProd_mul]                               -- `kronecker_product_rule` (1)（`M → M_col`）
      congr 1
      funext i
      simp only [Pi.mul_apply]
      -- 人手の添字 `finIndexToZZ (r + 2) i ∈ {1,…,M_col}` を、第 `1` 因子の `1_ℤ`（`hzeroZ`）と第 `M_col` 因子の `ι_{ℕ→ℤ}(M_col)`（`hlastZ`）と比べる。
      -- Lean の定義 `jwFamily` は `Fin` の元の値（ℕ）で比べるので、`finIndexToZZ_lt_iff_val_lt` で移す
      by_cases h0 : i = 0
      · rw [h0, jwFamily_of_lt ((finIndexToZZ_lt_iff_val_lt (r + 2) _ _).1 (by rw [hzeroZ, hlastZ]; omega)),
          jwFamily_self, if_pos rfl]
      · have hgt : finIndexToZZ (r + 2) (0 : Fin (r + 2)) < finIndexToZZ (r + 2) i := by
          have := (hrange i).1
          have : finIndexToZZ (r + 2) i ≠ finIndexToZZ (r + 2) (0 : Fin (r + 2)) := fun h => h0 (hinj _ _ h)
          omega
        rw [jwFamily_of_gt (A := pauliZ) ((finIndexToZZ_lt_iff_val_lt (r + 2) _ _).1 hgt), if_neg h0]
        by_cases hl : i = Fin.last (r + 1)
        · rw [hl, jwFamily_self, if_pos rfl]
        · have hlt : finIndexToZZ (r + 2) i < finIndexToZZ (r + 2) (Fin.last (r + 1)) := by
            have := (hrange i).2
            have : finIndexToZZ (r + 2) i ≠ finIndexToZZ (r + 2) (Fin.last (r + 1)) := fun h => hl (hinj _ _ h)
            omega
          rw [jwFamily_of_lt ((finIndexToZZ_lt_iff_val_lt (r + 2) _ _).1 hlt), if_neg hl]
    _ = siteProd (r + 2) (fun i =>
          if i = 0 then pauliX * pauliZ
          else if i = Fin.last (r + 1) then pauliY * 1 else pauliX) := by
      rw [mul_identity_matrix pauliX]                   -- `identity_matrix_is_right_unit_of_mat_mult`（`m, n → 2`, `A → σ^x`。第 `2` から第 `M_col-1` 因子へ同時に適用）
    _ = siteProd (r + 2) (fun i =>
          if i = 0 then pauliX * pauliZ
          else if i = Fin.last (r + 1) then pauliY else pauliX) := by
      rw [mul_identity_matrix pauliY]                   -- `identity_matrix_is_right_unit_of_mat_mult`（`m, n → 2`, `A → σ^y`。第 `M_col` 因子へ）
    _ = siteProd (r + 2) (fun i =>
          if i = 0 then (-Complex.I) • pauliY
          else if i = Fin.last (r + 1) then pauliY else pauliX) := by
      rw [pauliX_mul_pauliZ_eq]                         -- Step 0 の `σ^xσ^z = (-i)σ^y`
    _ = (-Complex.I) • siteProd (r + 2) (fun i =>
          if i = 0 then pauliY
          else if i = Fin.last (r + 1) then pauliY else pauliX) := by
      -- 両辺の因子の並びを `Function.update`（第 `1` 因子だけを置き換えた並び）で書く。`ite` と `Function.update` の書き方の違いだけ
      have hupd : ∀ A : Matrix (Fin 2) (Fin 2) ℂ,
          (fun i : Fin (r + 2) => if i = 0 then A
            else if i = Fin.last (r + 1) then pauliY else pauliX)
            = Function.update (fun i : Fin (r + 2) => if i = 0 then pauliY
                else if i = Fin.last (r + 1) then pauliY else pauliX) 0 A := by
        intro A
        funext i
        by_cases h0 : i = 0
        · rw [h0, Function.update_self, if_pos rfl]
        · rw [Function.update_of_ne h0, if_neg h0, if_neg h0]
      rw [hupd ((-Complex.I) • pauliY)]
      conv_rhs => rw [hupd pauliY]
      exact siteProd_update_smul _ 0 (-Complex.I) pauliY
                                                        -- `kronecker_multilinear` の `r = 1` の場合（`M → M_col`, `j → 1`, `c → -i`, `A_1 → σ^y`, `A_k → σ^x`（`2 ≤ k ≤ M_col-1`）, `A_{M_col} → σ^y`）。具体版 `siteProd_update_smul`
    _ = (-Complex.I) • siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)) := by
      congr 2                                           -- 準備の `G` の表示（`boundaryYXYFamily` の `∨` と `ite` の書き方の違いだけ）
      funext i
      -- 人手のサイト `1`・`M_col` の添字は `1_ℤ`・`ι_{ℕ→ℤ}(M_col)`（`def_index_set_from_one_to_n`）で、`0`・`Fin.last (r + 1)` の像（`hzeroZ`・`hlastZ`）も同じ値
      have hf : firstSite (r + 2) (by omega) = (0 : Fin (r + 2)) :=
        hinj _ _ (by rw [finIndexToZZ_firstSite, hzeroZ])
      have hl : lastSite (r + 2) (by omega) = Fin.last (r + 1) :=
        hinj _ _ (by rw [finIndexToZZ_lastSite, hlastZ])
      simp only [boundaryYXYFamily, hf, hl]
      by_cases h0 : i = 0
      · rw [if_pos h0, if_pos (Or.inl h0)]
      · rw [if_neg h0]
        by_cases hl' : i = Fin.last (r + 1)
        · rw [if_pos hl', if_pos (Or.inr hl')]
        · rw [if_neg hl', if_neg (by tauto)]
    _ = (-Complex.I) • finiteMatrixProduct (r + 1) (boundaryGFactor r) := by
      rw [boundaryG_kronecker_form_minus]                     -- 準備の `G` の表示（主張の `G` の有限積から因子の並びまでの 4 行。`boundaryG_kronecker_form` を右辺から左辺へ）

/-- 本文 `iH_minus_is_real_symmetric` の Pauli 表示。境界項は正符号で入る。 -/
theorem S1minus_eq_K1_smul_add (K1 : ℂ) (r : ℕ) :
    (Complex.I * K1) • H1minus (r + 2) =
      K1 • (∑ m : Fin (r + 1), sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m)) +
        K1 • siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)) := by
  set G := siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega))
  set D := ∑ m : Fin (r + 1), sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m)
  calc
    (Complex.I * K1) • H1minus (r + 2) =
        (Complex.I * K1) • ((∑ m : Fin (r + 1),
          Y (Fin.castSucc m) * Z (Fin.succ m)) + Y (Fin.last (r + 1)) * Z 0) := by
            rw [H1minus_eq_add]
    _ = (Complex.I * K1) • ((∑ m : Fin (r + 1),
          (-Complex.I) • (sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m))) +
          Y (Fin.last (r + 1)) * Z 0) := by
            rw [Finset.sum_congr rfl fun m _ => Y_castSucc_mul_Z_succ_minus m]
    _ = (Complex.I * K1) • ((∑ m : Fin (r + 1),
          (-Complex.I) • (sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m))) +
          (-Complex.I) • G) := by
            rw [Y_last_mul_Z_zero_minus, boundaryG_kronecker_form_minus]
    _ = (Complex.I * K1) • ((-Complex.I) • D + (-Complex.I) • G) := by
          rw [finite_sum_smul_tensorPow (-Complex.I) r]
    _ = (Complex.I * K1) • ((-Complex.I) • (D + G)) := by
          congr 1
          exact (smul_add_tensorPow (-Complex.I) D G).symm
    _ = ((Complex.I * K1) * (-Complex.I)) • (D + G) :=
          scalar_multiple_is_associative_tensorPow _ _ _
    _ = (Complex.I * (K1 * (-Complex.I))) • (D + G) := by
          rw [complex_numbers_form_a_field_mul_assoc Complex.I K1 (-Complex.I)]
    _ = (Complex.I * ((-Complex.I) * K1)) • (D + G) := by
          rw [complex_numbers_form_a_field_mul_comm K1 (-Complex.I)]
    _ = ((Complex.I * (-Complex.I)) * K1) • (D + G) := by
          rw [← complex_numbers_form_a_field_mul_assoc Complex.I (-Complex.I) K1]
    _ = (((-Complex.I) * Complex.I) * K1) • (D + G) := by
          rw [complex_numbers_form_a_field_mul_comm Complex.I (-Complex.I)]
    _ = (1 * K1) • (D + G) := by rw [complex_neg_I_mul_I]
    _ = K1 • (D + G) := by rw [complex_numbers_form_a_field_one_mul]
    _ = K1 • D + K1 • G := smul_add_tensorPow _ _ _

/-- 本文 `iH_minus_is_real_symmetric` の転置の鎖。 -/
theorem S1minus_transpose_by_pauli_form (K1 : ℂ) (r : ℕ) :
    ((Complex.I * K1) • H1minus (r + 2))ᵀ =
      (Complex.I * K1) • H1minus (r + 2) := by
  have htransposeAdd (A B : TensorPow (r + 2)) : (A + B)ᵀ = Aᵀ + Bᵀ := by
    obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering (r + 2)
    apply numberedMatrix_injective hord hσ
    calc
      numberedMatrix σ ((A + B)ᵀ) = (numberedMatrix σ (A + B))ᵀ := by
        ext i k
        rfl
      _ = (numberedMatrix σ A + numberedMatrix σ B)ᵀ := by
        rw [numberedMatrix_add]
      _ = (numberedMatrix σ A)ᵀ + (numberedMatrix σ B)ᵀ :=
        matrix_transpose_add _ _
      _ = numberedMatrix σ (Aᵀ + Bᵀ) := by
        rw [numberedMatrix_add]
        congr 1
  calc
    ((Complex.I * K1) • H1minus (r + 2))ᵀ =
        (K1 • (∑ m : Fin (r + 1), sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m)) +
          K1 • siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)))ᵀ := by
            rw [S1minus_eq_K1_smul_add]
    _ = (K1 • (∑ m : Fin (r + 1), sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m)))ᵀ +
          (K1 • siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)))ᵀ := by
            exact htransposeAdd _ _
    _ = K1 • (∑ m : Fin (r + 1), sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m))ᵀ +
          K1 • (siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)))ᵀ := by
            rw [transpose_smul_tensorPow, transpose_smul_tensorPow]
    _ = K1 • (∑ m : Fin (r + 1),
          (sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m))ᵀ) +
          K1 • (siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)))ᵀ := by
            rw [finite_sum_transpose_tensorPow r]
    _ = K1 • (∑ m : Fin (r + 1), sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m)) +
          K1 • (siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)))ᵀ := by
            rw [Finset.sum_congr rfl fun m _ => sigmaZ_castSucc_mul_sigmaZ_succ_transpose_minus m]
    _ = K1 • (∑ m : Fin (r + 1), sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m)) +
          K1 • siteProd (r + 2) (boundaryYXYFamily (r + 2) (by omega)) := by
            rw [boundaryYXY_transpose_minus]
    _ = (Complex.I * K1) • H1minus (r + 2) :=
          (S1minus_eq_K1_smul_add K1 r).symm

/-- 本文 `iH_minus_is_real_symmetric` の成分の実性。 -/
theorem S1minus_hasRealEntries (K1 : ℝ) (r : ℕ) :
    MatrixHasRealEntries (card_conf_is_at_least_one (r + 2)) (card_conf_is_at_least_one (r + 2))
      ((Complex.I * (K1 : ℂ)) • H1minus (r + 2)) := by
  have hsum := finite_sum_hasRealEntries r
    (fun m : Fin (r + 1) => sigmaZ (Fin.castSucc m) * sigmaZ (Fin.succ m))
    fun m => sigmaZ_castSucc_mul_sigmaZ_succ_hasRealEntries_minus m
  have hK1sum := real_smul_hasRealEntries_tensorPow K1 _ hsum
  have hK1G := real_smul_hasRealEntries_tensorPow K1 _ (boundaryYXY_hasRealEntries_minus r)
  rw [S1minus_eq_K1_smul_add]
  exact matrix_add_hasRealEntries _ _ hK1sum hK1G

/-- 本文 `iH_minus_is_real_symmetric`。 -/
theorem S1minus_isRealSymmetric (K1 : ℝ) {M : ℕ} (hM : 2 ≤ M) :
    MatrixIsRealSymmetric (card_conf_is_at_least_one M) ((Complex.I * (K1 : ℂ)) • H1minus M) := by
  obtain ⟨r, rfl⟩ : ∃ r, M = r + 2 := ⟨M - 2, by omega⟩
  exact ⟨S1minus_hasRealEntries K1 r, S1minus_transpose_by_pauli_form (K1 : ℂ) r⟩

/-- 本文 `iH_minus_is_real_symmetric` の最後: 実対称性からエルミート性を得る。 -/
theorem S1minus_isRealSymmetric_and_isHermitian (K1 : ℝ) {M : ℕ} (hM : 2 ≤ M) :
    MatrixIsRealSymmetric (card_conf_is_at_least_one M) ((Complex.I * (K1 : ℂ)) • H1minus M) ∧
      ((Complex.I * (K1 : ℂ)) • H1minus M).IsHermitian := by
  have hs := S1minus_isRealSymmetric K1 hM
  exact ⟨hs, real_symmetric_isHermitian_tensorPow _ hs⟩

/-- 本文 `V_minus_is_positive_definite` の指数行列表示。 -/
theorem VMinus_eq_smul (M : ℕ) (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) :
    VMinusOfTransfer M K1 K2 =
      ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) •
        (V1minusHalf M K1 *
          matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M) *
          V1minusHalf M K1) := by
  calc
    VMinusOfTransfer M K1 K2 = V1minusHalf M K1 * V2 M K2 * V1minusHalf M K1 := rfl
    _ = V1minusHalf M K1 *
        (((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) •
          matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M)) *
        V1minusHalf M K1 := by rw [V2_exponential_representation hK2, V2H2Form]
    _ = ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) •
        (V1minusHalf M K1 *
          matExp ((Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M) *
          V1minusHalf M K1) := by
            rw [mul_smul_matrix_tensorPow, smul_mul_matrix_tensorPow]

/-- 本文 `V_minus_is_positive_definite`。 -/
theorem VMinus_posDef (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) {M : ℕ} (hM : 2 ≤ M) :
    IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (VMinusOfTransfer M K1 K2) := by
  let X : TensorPow M := ((Complex.I / 2) * (K1 : ℂ)) • H1minus M
  let Y : TensorPow M := (Complex.I * ((Kstar K2 : ℝ) : ℂ)) • H2 M
  let B : TensorPow M := matExp X
  let A : TensorPow M := matExp Y
  have hS1 : ((Complex.I * (K1 : ℂ)) • H1minus M).IsHermitian :=
    real_symmetric_isHermitian_tensorPow _
      (S1minus_isRealSymmetric_and_isHermitian K1 hM).1
  have hXeq : X = ((1 / 2 : ℝ) : ℂ) • ((Complex.I * (K1 : ℂ)) • H1minus M) := by
    change (((Complex.I / 2) * (K1 : ℂ)) • H1minus M) = _
    rw [scalar_multiple_is_associative_tensorPow]
    congr 1
    calc
      (Complex.I / 2) * (K1 : ℂ)
          = (Complex.I * ((2 : ℝ) : ℂ)⁻¹) * (K1 : ℂ) := by
              rw [div_eq_mul_inv]
              norm_num
      _ = (Complex.I * ((1 / 2 : ℝ) : ℂ)) * (K1 : ℂ) := by
            rw [real_inclusion_half_eq_inv_two]
      _ = (((1 / 2 : ℝ) : ℂ) * Complex.I) * (K1 : ℂ) := by
            rw [complex_numbers_form_a_field_mul_comm Complex.I ((1 / 2 : ℝ) : ℂ)]
      _ = ((1 / 2 : ℝ) : ℂ) * (Complex.I * (K1 : ℂ)) :=
            complex_numbers_form_a_field_mul_assoc _ _ _
  have hX : X.IsHermitian := by
    rw [hXeq]
    exact real_multiple_isHermitian_tensorPow (1 / 2) hS1
  have hY : Y.IsHermitian := by
    change ((Complex.I * (((Kstar K2 : ℝ) : ℂ))) • H2 M).IsHermitian
    exact real_symmetric_isHermitian_tensorPow _
      (S2_isRealSymmetric_and_isHermitian (Kstar K2)).1
  have hBherm : B.IsHermitian := by
    rw [show B = matExp X from rfl, matExp]
    exact (posDef_exp_of_isHermitian (card_conf_is_at_least_one M) hX).1
  have hBinv : matExp (-X) * B = 1 := by
    change matExp (-X) * matExp X = 1
    exact matExp_neg_mul_matExp_tensorPow X
  have hApos : IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) A := by
    rw [show A = matExp Y from rfl, matExp]
    exact posDef_exp_of_isHermitian (card_conf_is_at_least_one M) hY
  have hBAB : IsPositiveDefiniteTensorPow (card_conf_is_at_least_one M) (Bᴴ * A * B) := by
    rw [mat_mult_associative_tensorPow]
    exact congruence_preserves_positive_definite_tensorPow hApos hBinv
  rw [(matrix_conf_isHermitian_iff B).1 hBherm] at hBAB
  rw [VMinus_eq_smul M K1 hK2]
  exact positive_real_multiple_preserves_positive_definite_tensorPow hBAB
    (V2_prefactor_pos hK2 M)

/-- 本文 `trace_V_minus_is_positive`。 -/
theorem trace_VMinus_pos (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) {M : ℕ} (hM : 2 ≤ M) :
    ∃ r : ℝ, 0 < r ∧ (VMinusOfTransfer M K1 K2).trace = (r : ℂ) :=
  trace_of_positive_definite_is_positive_tensorPow _ (VMinus_posDef K1 hK2 hM)

end Ising2D
