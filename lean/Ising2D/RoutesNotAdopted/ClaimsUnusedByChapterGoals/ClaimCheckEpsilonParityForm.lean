/-
# 偶セクターの全スピン反転行列のパリティ表示（参照用）

最終定理が使わない主張の項目。人手証明は
`structured-latex/notes/claim_items_unused_by_final_theorems.ts` の
`note_closing_002_claim_epsilon_eigenvalue_on_check_Q_unused_item_parity_form` と
`note_closing_007_theorem_max_eigenvector_in_even_sector_parity_form` にある。
-/
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.TheoremMaxEigenvectorInEvenSector

namespace Ising2D.CheckFermi

open Matrix

variable {M : ℕ} (F : CheckFermi M)

/-- 部分集合 `T` の値 `epsVal T` を語に戻すと `T` に戻る。 -/
theorem finsetOfWord_epsVal (T : Finset (Fin M)) : finsetOfWord (fun μ => epsVal T μ) = T := by
  ext μ
  by_cases h : μ ∈ T <;> simp [finsetOfWord, epsVal, h]

/-- `ε_ν = 1` の場合の `ň_νQ̌_ε = Q̌_ε`。参照用のパリティ表示が使う。 -/
theorem nOp_mul_Qproj_of_mem {ν : Fin M} {T : Finset (Fin M)} (hν : ν ∈ T) :
    F.nOp ν * F.Qproj T = F.Qproj T := by
  rw [(F.nOp_mul_Qproj_and_Qproj_mul_nOp ν T).1, if_pos hν, one_smul_tensorPow]

private theorem matrix_sub_zero_tensorPow_from_concrete (A : TensorPow M) : A - 0 = A := by
  let B : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ :=
    fun i j => A (finFunctionFinEquiv.symm i) (finFunctionFinEquiv.symm j)
  have h := matrix_sub_zero_matrix B
  apply Matrix.ext
  intro i j
  have hij := congrArg
    (fun C : Matrix (Fin (2 ^ M)) (Fin (2 ^ M)) ℂ =>
      C (finFunctionFinEquiv i) (finFunctionFinEquiv j)) h
  simpa only [B, Matrix.sub_apply, Matrix.zero_apply, Equiv.symm_apply_apply] using hij

private theorem sum_Qproj_step2_finsetOfWord {r : ℕ} (F : CheckFermi (r + 1)) :
    binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfWord ε)) = 1 := by
  simpa only [finsetOfWord, wordFinset] using F.sum_Qproj_step2

/-- 原文 (4) の因子 `I − 2ň_μ`（`2ň_μ` は `ň_μ` のスカラー倍）。 -/
noncomputable def parityFactor (μ : Fin M) : TensorPow M := 1 - (2 : ℂ) • F.nOp μ

/-- **原文 (4) の前半の共通の 6 行の鎖**: `(I − 2ň_μ)Q̌_ε = Q̌_ε − 2(ň_μQ̌_ε)`。 -/
theorem parityFactor_mul_Qproj (μ : Fin M) (T : Finset (Fin M)) :
    F.parityFactor μ * F.Qproj T = F.Qproj T - (2 : ℂ) • (F.nOp μ * F.Qproj T) :=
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

/-- **原文 (4) の前半の `ε(μ) = 1`（Lean の `μ ∈ T`）の場合の 4 行の鎖**: 共通の 6 行に続けて `(I − 2ň_μ)Q̌_ε = (−1)Q̌_ε`。 -/
theorem parityFactor_mul_Qproj_of_mem {μ : Fin M} {T : Finset (Fin M)} (hμ : μ ∈ T) :
    F.parityFactor μ * F.Qproj T = (-1 : ℂ) • F.Qproj T :=
  calc F.parityFactor μ * F.Qproj T
      = F.Qproj T - (2 : ℂ) • (F.nOp μ * F.Qproj T) := F.parityFactor_mul_Qproj μ T
                                                        -- 上の共通の 6 行
    _ = F.Qproj T - (2 : ℂ) • F.Qproj T := by rw [F.nOp_mul_Qproj_of_mem hμ]
                                                        -- `check_joint_eigenspace_decomposition` (3) の `ε(ν) = 1` の場合（`ν → μ`）
    _ = (1 : ℂ) • F.Qproj T - (2 : ℂ) • F.Qproj T := by rw [one_smul_tensorPow]
                                                        -- `scalar_multiple_by_one`
    _ = ((1 : ℂ) - 2) • F.Qproj T := smul_sub_smul_tensorPow _ _ _
                                                        -- `difference_of_scalar_multiples_of_one_matrix`
    _ = (-1 : ℂ) • F.Qproj T := by norm_num            -- `ℂ` の四則 `1 − 2 = −1`

/-- **原文 (4) の前半の `ε(μ) = 0`（Lean の `μ ∉ T`）の場合の 3 行の鎖**: 共通の 6 行に続けて `(I − 2ň_μ)Q̌_ε = Q̌_ε`。 -/
theorem parityFactor_mul_Qproj_of_notMem {μ : Fin M} {T : Finset (Fin M)} (hμ : μ ∉ T) :
    F.parityFactor μ * F.Qproj T = F.Qproj T :=
  calc F.parityFactor μ * F.Qproj T
      = F.Qproj T - (2 : ℂ) • (F.nOp μ * F.Qproj T) := F.parityFactor_mul_Qproj μ T
                                                        -- 上の共通の 6 行
    _ = F.Qproj T - (2 : ℂ) • (0 : TensorPow M) := by rw [F.nOp_mul_Qproj_of_notMem hμ]
                                                        -- `check_joint_eigenspace_decomposition` (3) の `ε(ν) = 0` の場合（`ν → μ`）
    _ = F.Qproj T - 0 := by rw [smul_zero]              -- `scalar_multiple_of_zero_matrix`（具体版が無く mathlib の `smul_zero`）
    _ = F.Qproj T := matrix_sub_zero_tensorPow_from_concrete _ -- `matrix_minus_zero_matrix`

/-- **原文 (4) の `P_kQ̌_ε = (−1)^{|ε|_k}Q̌_ε` の `k` についての帰納法**。人手の `P_k := ∏_{μ=1}^{k}(I − 2ň_μ)`
（`def_finite_product_of_matrices`。左から掛ける）は Lean の `finiteMatrixProduct r A`、人手の `k` が Lean の `r + 1`、
`|ε|_k`（`def_number_of_ones_of_binary_assignment_among_first_indices`）は先頭の `k` 成分の語 `e` の `(finsetOfWord e).card` である。
人手が「上の `ε(μ) = 1`・`ε(μ) = 0` の場合の鎖（`μ → 1`・`μ → k+1`）」として引く鎖を、仮定 `h1`・`h0` として受ける。

`k = 1`: `ε(1) = 1` の 6 行と `ε(1) = 0` の 5 行。`k → k+1`: `ε(k+1) = 1` の 9 行と `ε(k+1) = 0` の 5 行。どれも人手と同じ行の calc。 -/
theorem finProdLeft_mul_Qproj (T : Finset (Fin M)) :
    ∀ (r : ℕ) (A : Fin (r + 1) → TensorPow M) (e : Fin (r + 1) → Fin 2),
      (∀ j, e j = 1 → A j * F.Qproj T = (-1 : ℂ) • F.Qproj T) →
      (∀ j, e j = 0 → A j * F.Qproj T = F.Qproj T) →
      finiteMatrixProduct r A * F.Qproj T = (-1 : ℂ) ^ (finsetOfWord e).card • F.Qproj T
  | 0, A, e, h1, h0 => by
    rcases binaryWord_fin_two_eq_one_or_zero (e 0) with he | he
    · -- `ε(1) = 1` なら `|ε|_1 = 1`
      have hc : (finsetOfWord e).card = 1 := by rw [card_finsetOfWord_one, he]; rfl
      calc finiteMatrixProduct 0 A * F.Qproj T
          = A 0 * F.Qproj T := rfl                      -- `def_finite_product_of_matrices`
        _ = (-1 : ℂ) • F.Qproj T := h1 0 he             -- 上の `ε(μ) = 1` の場合の鎖（`μ → 1`）
        _ = ((1 : ℂ) * (-1)) • F.Qproj T := by rw [complex_numbers_form_a_field_one_mul]
                                                        -- `1_ℂ` は積の単位元（`complex_numbers_form_a_field`）
        _ = ((-1 : ℂ) ^ 0 * (-1)) • F.Qproj T := by rw [(complex_pow_zero_and_succ _).1]
                                                        -- `def_power_of_complex_number` の `z^0 := 1_ℂ` を右辺から左辺へ
        _ = (-1 : ℂ) ^ 1 • F.Qproj T := by rw [← (complex_pow_zero_and_succ _).2]
                                                        -- `def_power_of_complex_number` の `z^{m+1} := z^m z`（`m → 0`）を右辺から左辺へ
        _ = (-1 : ℂ) ^ (finsetOfWord e).card • F.Qproj T := by rw [hc]
                                                        -- `|ε|_1 = 1`
    · -- `ε(1) = 0` なら `|ε|_1 = 0`
      have hc : (finsetOfWord e).card = 0 := by rw [card_finsetOfWord_one, he]; rfl
      calc finiteMatrixProduct 0 A * F.Qproj T
          = A 0 * F.Qproj T := rfl                      -- `def_finite_product_of_matrices`
        _ = F.Qproj T := h0 0 he                        -- 上の `ε(μ) = 0` の場合の鎖（`μ → 1`）
        _ = (1 : ℂ) • F.Qproj T := (one_smul_tensorPow _).symm
                                                        -- `scalar_multiple_by_one` を右辺から左辺へ
        _ = (-1 : ℂ) ^ 0 • F.Qproj T := by rw [(complex_pow_zero_and_succ _).1]
                                                        -- `def_power_of_complex_number` の `z^0 := 1_ℂ` を右辺から左辺へ
        _ = (-1 : ℂ) ^ (finsetOfWord e).card • F.Qproj T := by rw [hc]
                                                        -- `|ε|_1 = 0`
  | r + 1, A, e, h1, h0 => by
    have ih := finProdLeft_mul_Qproj T r (fun j => A (Fin.castSucc j)) (fun j => e (Fin.castSucc j))
      (fun j hj => h1 (Fin.castSucc j) hj) (fun j hj => h0 (Fin.castSucc j) hj)
                                                        -- 帰納法の仮定（先頭の `k` 成分の語に当てる）
    have hcount := card_finsetOfWord_castSucc e         -- `|ε|_{k+1}` の数え上げ
    rcases binaryWord_fin_two_eq_one_or_zero (e (Fin.last (r + 1))) with he | he
    · -- `ε(k+1) = 1` なら `|ε|_{k+1} = |ε|_k + 1`
      have hk : (finsetOfWord e).card
          = (finsetOfWord (fun j : Fin (r + 1) => e (Fin.castSucc j))).card + 1 := by
        rw [hcount, he]; rfl
      calc finiteMatrixProduct (r + 1) A * F.Qproj T
          = (finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * A (Fin.last (r + 1))) * F.Qproj T := rfl
                                                        -- `def_finite_product_of_matrices`
        _ = finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * (A (Fin.last (r + 1)) * F.Qproj T) :=
            mat_mult_associative_tensorPow _ _ _        -- `mat_mult_associative`
        _ = finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * ((-1 : ℂ) • F.Qproj T) := by
            rw [h1 _ he]                                -- 上の `ε(μ) = 1` の場合の鎖（`μ → k+1`）
        _ = (-1 : ℂ) • (finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * F.Qproj T) :=
            mul_smul_matrix_tensorPow _ _ _             -- `scalar_multiple_factors_out_of_right_factor`
        _ = (-1 : ℂ) • ((-1 : ℂ) ^ (finsetOfWord (fun j : Fin (r + 1) => e (Fin.castSucc j))).card
              • F.Qproj T) := by rw [ih]                -- 帰納法の仮定
        _ = ((-1 : ℂ) * (-1 : ℂ) ^ (finsetOfWord (fun j : Fin (r + 1) => e (Fin.castSucc j))).card)
              • F.Qproj T := scalar_multiple_is_associative_tensorPow _ _ _
                                                        -- `scalar_multiple_is_associative`
        _ = ((-1 : ℂ) ^ (finsetOfWord (fun j : Fin (r + 1) => e (Fin.castSucc j))).card * (-1 : ℂ))
              • F.Qproj T := by rw [complex_numbers_form_a_field_mul_comm (-1 : ℂ)]  -- `complex_numbers_form_a_field` の積の可換律
        _ = (-1 : ℂ) ^ ((finsetOfWord (fun j : Fin (r + 1) => e (Fin.castSucc j))).card + 1)
              • F.Qproj T := by rw [← (complex_pow_zero_and_succ _).2]         -- `def_power_of_complex_number` の `z^{m+1} := z^m z`
                                                        -- （`m → |ε|_k`）を右辺から左辺へ
        _ = (-1 : ℂ) ^ (finsetOfWord e).card • F.Qproj T := by rw [hk]
                                                        -- `|ε|_{k+1} = |ε|_k + 1`
    · -- `ε(k+1) = 0` なら `|ε|_{k+1} = |ε|_k`
      have hk : (finsetOfWord e).card
          = (finsetOfWord (fun j : Fin (r + 1) => e (Fin.castSucc j))).card := by
        rw [hcount, he]; rfl
      calc finiteMatrixProduct (r + 1) A * F.Qproj T
          = (finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * A (Fin.last (r + 1))) * F.Qproj T := rfl
                                                        -- `def_finite_product_of_matrices`
        _ = finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * (A (Fin.last (r + 1)) * F.Qproj T) :=
            mat_mult_associative_tensorPow _ _ _        -- `mat_mult_associative`
        _ = finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * F.Qproj T := by
            rw [h0 _ he]                                -- 上の `ε(μ) = 0` の場合の鎖（`μ → k+1`）
        _ = (-1 : ℂ) ^ (finsetOfWord (fun j : Fin (r + 1) => e (Fin.castSucc j))).card • F.Qproj T := ih
                                                        -- 帰納法の仮定
        _ = (-1 : ℂ) ^ (finsetOfWord e).card • F.Qproj T := by rw [hk]
                                                        -- `|ε|_{k+1} = |ε|_k`

/-- 原文 (4) の `P := P_{M_col} = ∏_{μ=1}^{M_col}(I − 2ň_μ)`（`def_finite_product_of_matrices`。左から掛ける）。
人手の `M_col ≥ 1` が Lean の `r + 1` である。人手の範囲外の `M = 0` では因子が無いので単位行列と置く。 -/
noncomputable def parityProd : TensorPow M :=
  match M, F with
  | 0, _ => 1
  | r + 1, F => finiteMatrixProduct r F.parityFactor

/-- 原文 (4) の `P_{M_col}Q̌_ε = (−1)^{|ε|_{M_col}}Q̌_ε = (−1)^{|ε|}Q̌_ε`（帰納法の `k = M_col` と `|ε|_{M_col} = |ε|`）。
人手の `ε` は Lean の `T`、語 `ε` は `epsVal T`、`|ε|` は `T.card` である。
人手の範囲外の `M = 0` では `ε` は空の語で `|ε| = 0`、`P = I` である。 -/
theorem parityProd_mul_Qproj (T : Finset (Fin M)) :
    F.parityProd * F.Qproj T = (-1 : ℂ) ^ T.card • F.Qproj T := by
  match M, F, T with
  | 0, F, T =>
    have hT : T = ∅ := Finset.eq_empty_of_isEmpty T
    calc F.parityProd * F.Qproj T
        = 1 * F.Qproj T := rfl                          -- 因子が無いので `P = I`
      _ = F.Qproj T := identity_matrix_mul_tensorPow _  -- `identity_matrix_is_left_unit_of_mat_mult`
      _ = (1 : ℂ) • F.Qproj T := (one_smul_tensorPow _).symm
                                                        -- `scalar_multiple_by_one`
      _ = (-1 : ℂ) ^ T.card • F.Qproj T := by rw [hT, Finset.card_empty, (complex_pow_zero_and_succ _).1]
                                                        -- `|ε| = 0` と `def_power_of_complex_number` の `z^0 := 1_ℂ`
  | r + 1, F, T =>
    calc F.parityProd * F.Qproj T
        = finiteMatrixProduct r F.parityFactor * F.Qproj T := rfl
                                                        -- `P := P_{M_col}`
      _ = (-1 : ℂ) ^ (finsetOfWord (fun μ => epsVal T μ)).card • F.Qproj T :=
          F.finProdLeft_mul_Qproj T r _ _
            (fun μ hμ => F.parityFactor_mul_Qproj_of_mem
              (by by_contra h; rw [epsVal_of_notMem h] at hμ; exact absurd hμ (by decide)))
            (fun μ hμ => F.parityFactor_mul_Qproj_of_notMem
              (by intro h; rw [epsVal_of_mem h] at hμ; exact absurd hμ (by decide)))
                                                        -- `P_kQ̌_ε = (−1)^{|ε|_k}Q̌_ε`（`k = M_col`。因子 `A := I − 2ň_μ`、語 `e := ε`）
      _ = (-1 : ℂ) ^ T.card • F.Qproj T := by rw [finsetOfWord_epsVal]
                                                        -- `|ε|_{M_col} = |ε|`

/-! 人手の (4) の後半: `εQ̌_ε = c(PQ̌_ε)` の 7 行の鎖（`c := η_{(1,…,1)}(−1)^{M_col}`）と、`ε = εI = … = cP` の 9 行の鎖。 -/

/-- **原文 (4) の 7 行の鎖の 3 行目の根拠**: `(−1)^{|ε|}(−1)^{|ε|} = ((−1)(−1))^{|ε|} = 1^{|ε|} = 1`（人手の 3 つの等号と同じ行）。 -/
theorem neg_one_pow_mul_self (k : ℕ) : (-1 : ℂ) ^ k * (-1 : ℂ) ^ k = 1 :=
  calc (-1 : ℂ) ^ k * (-1 : ℂ) ^ k
      = ((-1 : ℂ) * (-1 : ℂ)) ^ k := (mul_pow _ _ k).symm  -- `z^a w^a = (zw)^a`（`ℂ` の乗法の交換律から。mathlib の `mul_pow`）
    _ = (1 : ℂ) ^ k := by rw [neg_one_mul, neg_neg]     -- `(−1)(−1) = 1`
    _ = 1 := one_pow k                                  -- `1^a = 1`

/-- **原文 (4) の 7 行の鎖**: `εQ̌_ε = c(PQ̌_ε)`（`c := η_{(1,…,1)}(−1)^{M_col}` は Lean の `F.eta Finset.univ * (-1) ^ M`）。
人手の整数の差 `M_col − |ε|` は Lean の自然数の差 `M - T.card` で、`|ε| ≤ M_col`（`hle`）で一致する。 -/
theorem epsilon_mul_Qproj_eq_smul_parityProd_mul (T : Finset (Fin M)) :
    epsilon M * F.Qproj T = (F.eta Finset.univ * (-1 : ℂ) ^ M) • (F.parityProd * F.Qproj T) := by
  have hle : T.card ≤ M := by
    have := Finset.card_le_card (Finset.subset_univ T)
    simpa using this
  calc epsilon M * F.Qproj T
      = F.eta T • F.Qproj T := F.epsilon_mul_Qproj T    -- (1)
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card)) • F.Qproj T := by
        rw [F.eta_eq_eta_univ_mul T]                    -- (3)
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card) * ((-1 : ℂ) ^ T.card * (-1 : ℂ) ^ T.card)) • F.Qproj T := by
        rw [neg_one_pow_mul_self, mul_one]              -- `(−1)^{|ε|}(−1)^{|ε|} = ((−1)(−1))^{|ε|} = 1^{|ε|} = 1`
    _ = (F.eta Finset.univ * ((-1 : ℂ) ^ (M - T.card) * (-1 : ℂ) ^ T.card) * (-1 : ℂ) ^ T.card) • F.Qproj T := by
        rw [← complex_numbers_form_a_field_mul_assoc (F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card)),
          complex_numbers_form_a_field_mul_assoc (F.eta Finset.univ)]
                                                        -- `complex_numbers_form_a_field` の積の結合律
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ M * (-1 : ℂ) ^ T.card) • F.Qproj T := by
        rw [← pow_add, Nat.sub_add_cancel hle]          -- 非負の指数の指数法則 `z^a z^b = z^{a+b}`
                                                        -- （`def_power_of_complex_number` から `b` の帰納法。mathlib の `pow_add`）
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ M) • ((-1 : ℂ) ^ T.card • F.Qproj T) :=
        (scalar_multiple_is_associative_tensorPow _ _ _).symm
                                                        -- `c` の置き方と `scalar_multiple_is_associative`
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ M) • (F.parityProd * F.Qproj T) := by
        rw [F.parityProd_mul_Qproj T]                   -- 上の `PQ̌_ε = P_{M_col}Q̌_ε = (−1)^{|ε|}Q̌_ε`

/-- **原文 (4) の 9 行の鎖**: `ε = εI = εΣ_εQ̌_ε = … = cP = η_{(1,…,1)}(−1)^{M_col}∏_{μ=1}^{M_col}(I − 2ň_μ)`。
人手の `M_col ≥ 1` が Lean の `r + 1`、人手の和 `Σ_ε` が `binaryWordMatrixSum_tensorPow r`、`P` が `F.parityProd`
（`M = r + 1` では `finiteMatrixProduct r F.parityFactor`）である。 -/
theorem epsilon_eq_parityProd_succ {r : ℕ} (F : CheckFermi (r + 1)) :
    epsilon (r + 1) = (F.eta Finset.univ * (-1 : ℂ) ^ (r + 1)) • finiteMatrixProduct r F.parityFactor :=
  calc epsilon (r + 1)
      = epsilon (r + 1) * 1 := (mul_identity_matrix_tensorPow _).symm
                                                        -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = epsilon (r + 1) * binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfWord ε)) := by
        rw [sum_Qproj_step2_finsetOfWord F]            -- `check_joint_eigenspace_decomposition` (2)
    _ = binaryWordMatrixSum_tensorPow r (fun ε => epsilon (r + 1) * F.Qproj (finsetOfWord ε)) :=
        mul_binaryWordMatrixSum_tensorPow r _ _                  -- `sum_over_binary_words_distributes_in_right_factor`
    _ = binaryWordMatrixSum_tensorPow r (fun ε =>
          (F.eta Finset.univ * (-1 : ℂ) ^ (r + 1)) • (F.parityProd * F.Qproj (finsetOfWord ε))) := by
        congr 1; funext ε
        exact F.epsilon_mul_Qproj_eq_smul_parityProd_mul _
                                                        -- 上の式を `2^{M_col}` 箇所へ同時適用
    _ = binaryWordMatrixSum_tensorPow r (fun ε =>
          ((F.eta Finset.univ * (-1 : ℂ) ^ (r + 1)) • F.parityProd) * F.Qproj (finsetOfWord ε)) := by
        congr 1; funext ε
        exact (smul_mul_matrix_tensorPow _ _ _).symm    -- `scalar_multiple_factors_out_of_left_factor`
    _ = ((F.eta Finset.univ * (-1 : ℂ) ^ (r + 1)) • F.parityProd)
          * binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (finsetOfWord ε)) :=
        (mul_binaryWordMatrixSum_tensorPow r _ _).symm           -- `sum_over_binary_words_distributes_in_right_factor`
    _ = ((F.eta Finset.univ * (-1 : ℂ) ^ (r + 1)) • F.parityProd) * 1 := by
        rw [sum_Qproj_step2_finsetOfWord F]            -- `check_joint_eigenspace_decomposition` (2)
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ (r + 1)) • F.parityProd := mul_identity_matrix_tensorPow _
                                                        -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = (F.eta Finset.univ * (-1 : ℂ) ^ (r + 1)) • finiteMatrixProduct r F.parityFactor := rfl
                                                        -- `c`, `P` の置き方

/-- 全部の `Q̌_ε` に右から掛けて一致すれば行列として一致する（`∑_ε Q̌_ε = I`）。
**人手証明の範囲外**の `M = 0`（人手の (4) は `M_col ≥ 1` で `P` を定める）の `epsilon_eq_parityProd` にだけ使う。 -/
theorem eq_of_mul_Qproj_eq {A B : TensorPow M}
    (h : ∀ T : Finset (Fin M), A * F.Qproj T = B * F.Qproj T) : A = B := by
  have hs : A * (∑ T : Finset (Fin M), F.Qproj T) = B * (∑ T : Finset (Fin M), F.Qproj T) := by
    rw [Finset.mul_sum, Finset.mul_sum]
    exact Finset.sum_congr rfl fun T _ => h T
  rwa [F.sum_Qproj, mul_one, mul_one] at hs

/-- **原文 (4)**: `ε = η_{(1,…,1)}(-1)^M ∏_{μ}(I - 2ň_μ)`。`M = r + 1` は 9 行の鎖 `epsilon_eq_parityProd_succ`。
人手の範囲外の `M = 0`（`P = I`）は、7 行の鎖を全ての `Q̌_ε` に使って `eq_of_mul_Qproj_eq` で閉じる。 -/
theorem epsilon_eq_parityProd :
    epsilon M = (F.eta Finset.univ * (-1 : ℂ) ^ M) • F.parityProd := by
  match M, F with
  | 0, F =>
    refine F.eq_of_mul_Qproj_eq fun T => ?_
    rw [F.epsilon_mul_Qproj_eq_smul_parityProd_mul T, smul_mul_matrix_tensorPow]
  | r + 1, F => exact epsilon_eq_parityProd_succ F


/-- 参照用ノートのパリティ表示。 -/
theorem epsilon_eq_neg_one_pow_smul_parityProd (heta : F.eta Finset.univ = 1) :
    epsilon M = (-1 : ℂ) ^ M • F.parityProd :=
  calc epsilon M
      = (F.eta Finset.univ * (-1 : ℂ) ^ M) • F.parityProd := F.epsilon_eq_parityProd
    _ = (1 * (-1 : ℂ) ^ M) • F.parityProd := by rw [heta]
    _ = (-1 : ℂ) ^ M • F.parityProd := by rw [complex_numbers_form_a_field_one_mul]

end Ising2D.CheckFermi
