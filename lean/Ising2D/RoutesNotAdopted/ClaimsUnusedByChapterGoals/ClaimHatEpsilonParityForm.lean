/-
# ε のパリティ演算子表示（参照用）

最終定理の証明が使わない項目。人手の証明は参照用ノート
`structured-latex/notes/claim_items_unused_by_final_theorems.ts` に置く。
-/
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimEpsilonEigenvalueOnHatQ

namespace Ising2D

open Matrix

variable {M : ℕ}

namespace HatFermiSetup

variable (F : HatFermiSetup M)

/-! ## 参照用ノート: `ε` はパリティ演算子 -/

/-- 参照用ノートの `epsilon_eigenvalue_on_hat_Q` (4) の因子 `I − 2n̂_μ`。 -/
noncomputable def parityFactor (μ : HatIdx M) : TensorPow M := 1 - (2 : ℂ) • F.nOp μ

/-- **参照用ノートの `epsilon_eigenvalue_on_hat_Q` (4)** の前半の 10 行の鎖: `(I − 2n̂_μ)Q̂_ε = (1 − 2ε_μ)Q̂_ε`（`ε_μ` は `epsC T μ`）。 -/
theorem parityFactor_mul_Qproj (μ : HatIdx M) (T : Finset (HatIdx M)) :
    F.parityFactor μ * F.Qproj T = (1 - 2 * epsC T μ) • F.Qproj T :=
  calc F.parityFactor μ * F.Qproj T
      = (1 + -((2 : ℂ) • F.nOp μ)) * F.Qproj T := by
        rw [parityFactor, sub_eq_add_neg_tensorPow]     -- `matrix_difference_is_sum_with_negation`
    _ = 1 * F.Qproj T + -((2 : ℂ) • F.nOp μ) * F.Qproj T := add_mul_matrix_tensorPow _ _ _
                                                        -- `mat_mult_distributes_over_sum_in_left_factor`
    _ = 1 * F.Qproj T + -(((2 : ℂ) • F.nOp μ) * F.Qproj T) := by
        rw [neg_mul_matrix_tensorPow]                   -- `negation_factors_out_of_left_factor`
    _ = 1 * F.Qproj T - ((2 : ℂ) • F.nOp μ) * F.Qproj T := (sub_eq_add_neg_tensorPow _ _).symm
                                                        -- `matrix_difference_is_sum_with_negation`
    _ = F.Qproj T - ((2 : ℂ) • F.nOp μ) * F.Qproj T := by
        rw [identity_matrix_mul_tensorPow]              -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = F.Qproj T - (2 : ℂ) • (F.nOp μ * F.Qproj T) := by
        rw [smul_mul_matrix_tensorPow]                  -- `scalar_multiple_factors_out_of_left_factor`
    _ = F.Qproj T - (2 : ℂ) • (epsC T μ • F.Qproj T) := by
        rw [F.nOp_mul_Qproj_eq_epsC_smul μ T]           -- `hat_joint_eigenspace_decomposition` (3)
    _ = (1 : ℂ) • F.Qproj T - (2 : ℂ) • (epsC T μ • F.Qproj T) := by
        rw [one_smul_tensorPow]                         -- `scalar_multiple_by_one`
    _ = (1 : ℂ) • F.Qproj T - (2 * epsC T μ) • F.Qproj T := by
        rw [scalar_multiple_is_associative_tensorPow]   -- `scalar_multiple_is_associative`
    _ = (1 - 2 * epsC T μ) • F.Qproj T := smul_sub_smul_tensorPow _ _ _
                                                        -- `difference_of_scalar_multiples_of_one_matrix`

/-- **参照用ノートの `epsilon_eigenvalue_on_hat_Q` (4)** の `P_kQ̂_ε = p_kQ̂_ε` の `k` についての帰納法。人手の
`P_k := ∏_{μ=1}^{k}(I − 2n̂_μ)`（`def_finite_product_of_matrices`）は Lean の `finiteMatrixProduct r A`、
`p_k := ∏_{μ=1}^{k}(1 − 2ε_μ)`（`def_finite_product_of_complex_numbers`）は Lean の `∏ j, c j`（`Fin (r + 1)` の上の積）で、
人手の `k` が Lean の `r + 1` である。人手が各 `μ` へ使う上の 10 行の鎖を、仮定 `h`（`A_jQ̂_ε = c_jQ̂_ε`）で受ける。
`k = 1` は `h` の `μ → 1`、`k → k + 1` は人手の 8 行の鎖である。 -/
theorem finProdLeft_mul_Qproj (T : Finset (HatIdx M)) :
    ∀ (r : ℕ) (A : Fin (r + 1) → TensorPow M) (c : Fin (r + 1) → ℂ),
      (∀ j, A j * F.Qproj T = c j • F.Qproj T) →
      finiteMatrixProduct r A * F.Qproj T = (∏ j, c j) • F.Qproj T
  | 0, A, c, h =>
    calc finiteMatrixProduct 0 A * F.Qproj T
        = A 0 * F.Qproj T := rfl                        -- `def_finite_product_of_matrices`
      _ = c 0 • F.Qproj T := h 0                        -- 上の 10 行の鎖（`μ → 1`）
      _ = (∏ j, c j) • F.Qproj T := by
          rw [finset_prod_fin_complex_eq_finite_product_of_complex_numbers.1 c 0
            (by simp [finIndexToZZ, inclusionNNtoZZ_eq_natCast])]
                                                        -- `def_finite_product_of_complex_numbers` の `∏_{j=1}^{1} z_j := z_1`
  | r + 1, A, c, h => by
    have ih := finProdLeft_mul_Qproj T r (fun j => A (Fin.castSucc j)) (fun j => c (Fin.castSucc j))
      (fun j => h (Fin.castSucc j))                     -- 帰納法の仮定（`P_kQ̂_ε = p_kQ̂_ε`）
    have hdef : ∏ j, c j = (∏ i : Fin (r + 1), c (Fin.castSucc i)) * c (Fin.last (r + 1)) :=
      finset_prod_fin_complex_eq_finite_product_of_complex_numbers.2 (r + 1) (Nat.succ_pos r) c
        (fun i => c (Fin.castSucc i))
        (fun i j hij => congrArg c (Fin.ext (by
          simp only [finIndexToZZ, inclusionNNtoZZ_eq_natCast] at hij
          simp only [Fin.val_castSucc]; omega)))
        (Fin.last (r + 1)) ((finIndexToZZ_eq_iff_val_add_one_eq (r + 2) (Fin.last (r + 1))).2 (by simp))
                                                        -- `def_finite_product_of_complex_numbers` の `p_{k+1} := p_k(1 − 2ε_{k+1})`
    calc finiteMatrixProduct (r + 1) A * F.Qproj T
        = (finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * A (Fin.last (r + 1))) * F.Qproj T := rfl
                                                        -- `def_finite_product_of_matrices`
      _ = finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * (A (Fin.last (r + 1)) * F.Qproj T) :=
          mat_mult_associative_tensorPow _ _ _          -- `mat_mult_associative`
      _ = finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * (c (Fin.last (r + 1)) • F.Qproj T) := by
          rw [h]                                        -- 上の 10 行の鎖（`μ → k + 1`）
      _ = c (Fin.last (r + 1)) • (finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * F.Qproj T) :=
          mul_smul_matrix_tensorPow _ _ _               -- `scalar_multiple_factors_out_of_right_factor`
      _ = c (Fin.last (r + 1)) • ((∏ i : Fin (r + 1), c (Fin.castSucc i)) • F.Qproj T) := by
          rw [ih]                                       -- 帰納法の仮定
      _ = (c (Fin.last (r + 1)) * ∏ i : Fin (r + 1), c (Fin.castSucc i)) • F.Qproj T :=
          scalar_multiple_is_associative_tensorPow _ _ _
                                                        -- `scalar_multiple_is_associative`
      _ = ((∏ i : Fin (r + 1), c (Fin.castSucc i)) * c (Fin.last (r + 1))) • F.Qproj T := by
          rw [complex_numbers_form_a_field_mul_comm (c (Fin.last (r + 1)))]
                                                        -- `complex_numbers_form_a_field` の積の可換律
      _ = (∏ j, c j) • F.Qproj T := by rw [hdef]        -- `def_finite_product_of_complex_numbers`

/-- 参照用ノートの `epsilon_eigenvalue_on_hat_Q` (4) の `P := P_{M_col} = ∏_{μ=1}^{M_col}(I − 2n̂_μ)`（人手の `M_col` が Lean の `r + 1`、
人手の `μ` が `hatIdxOfFin j`）。`M = 0` は `HatFermiSetup` の `M_col ≥ 2` に反するが、`M` についての場合分けで定義するため `I` と置く。 -/
noncomputable def parityProd : TensorPow M :=
  match M, F with
  | 0, _ => 1
  | r + 1, F => finiteMatrixProduct r (fun j => F.parityFactor (hatIdxOfFin j))

/-- 参照用ノートの `epsilon_eigenvalue_on_hat_Q` (4) の `p_{M_col} = ∏_{μ=1}^{M_col}(1 − 2ε_μ) ∈ ℂ`（`def_finite_product_of_complex_numbers`。
人手の `μ` が `hatIdxOfFin j`、`ε_μ` が `epsC T μ`）。 -/
noncomputable def parityScalarProd (T : Finset (HatIdx M)) : ℂ :=
  ∏ j : Fin M, (1 - 2 * epsC T (hatIdxOfFin j))

/-- **参照用ノートの `epsilon_eigenvalue_on_hat_Q` (4)** の `p_{M_col} = (−1)^{|ε|}`。人手は「`1 − 2ε_μ` は `ε_μ = 1` なら `−1`、`ε_μ = 0` なら `+1` なので、
`p_{M_col}` は `−1` を `|ε|` 個、`+1` を残りの個数だけ掛けたもの」の一段で述べる。Lean だけの補助として、添字を全単射 `hatIdxOfFin` で
`𝓜̂` へ移し、`T` の上の `−1` の積に直す。 -/
theorem parityScalarProd_eq_neg_one_pow (T : Finset (HatIdx M)) : parityScalarProd T = (-1 : ℂ) ^ T.card := by
  have hfac : ∀ μ : HatIdx M, (1 - 2 * epsC T μ : ℂ) = if μ ∈ T then -1 else 1 := by
    intro μ
    by_cases h : μ ∈ T
    · rw [epsC_of_mem h, if_pos h]; norm_num
    · rw [epsC_of_notMem h, if_neg h]; norm_num
  unfold parityScalarProd
  rw [Fintype.prod_bijective hatIdxOfFin ⟨hatIdxOfFin_injective, hatIdxOfFin_surjective⟩ _
    (fun μ => if μ ∈ T then (-1 : ℂ) else 1) (fun j => hfac _)]
  rw [Finset.prod_ite_mem, Finset.univ_inter, Finset.prod_const]

/-- **参照用ノートの `epsilon_eigenvalue_on_hat_Q` (4)** の `PQ̂_ε = p_{M_col}Q̂_ε = (−1)^{|ε|}Q̂_ε`（帰納法の `k = M_col` と `p_{M_col} = (−1)^{|ε|}`）。 -/
theorem parityProd_mul_Qproj (T : Finset (HatIdx M)) :
    F.parityProd * F.Qproj T = (-1 : ℂ) ^ T.card • F.Qproj T := by
  match M, F, T with
  | 0, F, _ => exact absurd F.hM (by omega)
  | r + 1, F, T =>
    calc F.parityProd * F.Qproj T
        = finiteMatrixProduct r (fun j => F.parityFactor (hatIdxOfFin j)) * F.Qproj T := rfl
                                                        -- `P := P_{M_col}`
      _ = (∏ j, (1 - 2 * epsC T (hatIdxOfFin j))) • F.Qproj T :=
          F.finProdLeft_mul_Qproj T r _ _ (fun j => F.parityFactor_mul_Qproj (hatIdxOfFin j) T)
                                                        -- `P_kQ̂_ε = p_kQ̂_ε`（`k = M_col`）
      _ = parityScalarProd T • F.Qproj T := rfl         -- `p_{M_col}` の置き方
      _ = (-1 : ℂ) ^ T.card • F.Qproj T := by rw [parityScalarProd_eq_neg_one_pow]
                                                        -- `p_{M_col} = (−1)^{|ε|}`

/-- **参照用ノートの `epsilon_eigenvalue_on_hat_Q` (4)** の 7 行の鎖の 3 行目の根拠: `(−1)^{|ε|}(−1)^{|ε|} = ((−1)(−1))^{|ε|} = 1^{|ε|} = 1`。 -/
theorem neg_one_pow_mul_self (k : ℕ) : (-1 : ℂ) ^ k * (-1 : ℂ) ^ k = 1 :=
  calc (-1 : ℂ) ^ k * (-1 : ℂ) ^ k
      = ((-1 : ℂ) * (-1 : ℂ)) ^ k := (mul_pow _ _ k).symm  -- `z^a w^a = (zw)^a`（mathlib の `mul_pow`）
    _ = (1 : ℂ) ^ k := by rw [neg_one_mul, neg_neg]     -- `(−1)(−1) = 1`
    _ = 1 := one_pow k                                  -- `1^a = 1`

/-- **参照用ノートの `epsilon_eigenvalue_on_hat_Q` (4)** の 7 行の鎖: `εQ̂_ε = c(PQ̂_ε)`（`c := η̂_{(1,…,1)}(−1)^{M_col}`）。 -/
theorem epsilon_mul_Qproj_eq_smul_parityProd_mul (T : Finset (HatIdx M)) :
    epsilon M * F.Qproj T = (F.eta Finset.univ * (-1 : ℂ) ^ M) • (F.parityProd * F.Qproj T) := by
  have hle : T.card ≤ M := by simpa [HatIdx.card] using Finset.card_le_univ T
  calc epsilon M * F.Qproj T
      = F.eta T • F.Qproj T := F.epsilon_mul_Qproj T    -- (1)
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card)) • F.Qproj T := by
        rw [F.eta_eq_eta_univ_mul T]                    -- (3)
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card) * ((-1 : ℂ) ^ T.card * (-1 : ℂ) ^ T.card)) • F.Qproj T := by
        rw [neg_one_pow_mul_self, mul_one]              -- `(−1)^{|ε|}(−1)^{|ε|} = 1`
    _ = (F.eta Finset.univ * ((-1 : ℂ) ^ (M - T.card) * (-1 : ℂ) ^ T.card) * (-1 : ℂ) ^ T.card) • F.Qproj T := by
        rw [← complex_numbers_form_a_field_mul_assoc (F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card)),
          complex_numbers_form_a_field_mul_assoc (F.eta Finset.univ)]
                                                        -- `complex_numbers_form_a_field` の積の結合律
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ M * (-1 : ℂ) ^ T.card) • F.Qproj T := by
        rw [← pow_add, Nat.sub_add_cancel hle]          -- 非負の指数の指数法則 `z^a z^b = z^{a+b}`（mathlib の `pow_add`）
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ M) • ((-1 : ℂ) ^ T.card • F.Qproj T) :=
        (scalar_multiple_is_associative_tensorPow _ _ _).symm
                                                        -- `c` の置き方と `scalar_multiple_is_associative`
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ M) • (F.parityProd * F.Qproj T) := by
        rw [F.parityProd_mul_Qproj T]                   -- 上の `PQ̂_ε = (−1)^{|ε|}Q̂_ε`

/-- **参照用ノートの `epsilon_eigenvalue_on_hat_Q` (4)** の 9 行の鎖: `ε = εI = εΣ_εQ̂_ε = … = cP`（人手の `M_col` が Lean の `r + 1`、
和 `Σ_ε` が `binaryWordMatrixSum_tensorPow r`、`Σ_εQ̂_ε = I` は `hat_joint_eigenspace_decomposition` (2) の Step 2 の鎖 `sum_Qproj_step2`）。 -/
theorem epsilon_eq_parityProd_succ {r : ℕ} (F : HatFermiSetup (r + 1)) :
    epsilon (r + 1) = (F.eta Finset.univ * (-1 : ℂ) ^ (r + 1))
      • finiteMatrixProduct r (fun j => F.parityFactor (hatIdxOfFin j)) :=
  calc epsilon (r + 1)
      = epsilon (r + 1) * 1 := (mul_identity_matrix_tensorPow _).symm
                                                        -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = epsilon (r + 1) * binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε)) := by
        rw [sum_Qproj_step2 F]                          -- `hat_joint_eigenspace_decomposition` (2)
    _ = binaryWordMatrixSum_tensorPow r (fun ε => epsilon (r + 1) * F.Qproj (finsetOfBinWord ε)) :=
        mul_binaryWordMatrixSum_tensorPow r _ _         -- `sum_over_binary_words_distributes_in_right_factor`
    _ = binaryWordMatrixSum_tensorPow r (fun ε =>
          (F.eta Finset.univ * (-1 : ℂ) ^ (r + 1)) • (F.parityProd * F.Qproj (finsetOfBinWord ε))) := by
        congr 1; funext ε
        exact F.epsilon_mul_Qproj_eq_smul_parityProd_mul _
                                                        -- 上の式を `2^{M_col}` 箇所へ同時適用
    _ = binaryWordMatrixSum_tensorPow r (fun ε =>
          ((F.eta Finset.univ * (-1 : ℂ) ^ (r + 1)) • F.parityProd) * F.Qproj (finsetOfBinWord ε)) := by
        congr 1; funext ε
        exact (smul_mul_matrix_tensorPow _ _ _).symm    -- `scalar_multiple_factors_out_of_left_factor`
    _ = ((F.eta Finset.univ * (-1 : ℂ) ^ (r + 1)) • F.parityProd)
          * binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfBinWord ε)) :=
        (mul_binaryWordMatrixSum_tensorPow r _ _).symm  -- `sum_over_binary_words_distributes_in_right_factor`
    _ = ((F.eta Finset.univ * (-1 : ℂ) ^ (r + 1)) • F.parityProd) * 1 := by
        rw [sum_Qproj_step2 F]                          -- `hat_joint_eigenspace_decomposition` (2)
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ (r + 1)) • F.parityProd := mul_identity_matrix_tensorPow _
                                                        -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ (r + 1))
          • finiteMatrixProduct r (fun j => F.parityFactor (hatIdxOfFin j)) := rfl
                                                        -- `c`, `P` の置き方

/-- **参照用ノートの `epsilon_eigenvalue_on_hat_Q` (4)**: `ε = η̂_{(1,…,1)}(-1)^{M_col} ∏_{μ}(I - 2n̂_μ)`。`M = r + 1` は 9 行の鎖
`epsilon_eq_parityProd_succ`。`M = 0` は `M_col ≥ 2` に反する。 -/
theorem epsilon_eq_parityProd :
    epsilon M = (F.eta Finset.univ * (-1 : ℂ) ^ M) • F.parityProd := by
  match M, F with
  | 0, F => exact absurd F.hM (by omega)
  | r + 1, F => exact epsilon_eq_parityProd_succ F

end HatFermiSetup

end Ising2D
