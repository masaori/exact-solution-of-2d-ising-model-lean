/-
# 射影分解から一つの射影成分への等式（具体版）

`max_eigenvalue_of_V_plus_simple` と `eigenvalues_of_V_plus` の
両方で使う `x = Q̌_{ε₀}x` の計算を共有する。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimCheckJointEigenspace
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowExpansionOfFiniteProductOfTwoTermSums

namespace Ising2D

open Matrix

/-- **`def_sum_over_binary_words`**（`m → 2^{M_col}`、`n → 1`）: `{0,1}^{r+1}` で添字付けられた `2^M` 行 1 列の行列の和
（人手の `r` は Lean の `r + 1`。足す順序は `binaryWordMatrixSum_tensorPow` と同じ）。 -/
def binaryWordMatrixSum_colVec {M : ℕ} :
    (r : ℕ) → ((Fin (r + 1) → Fin 2) → Matrix (Conf M) (Fin 1) ℂ) → Matrix (Conf M) (Fin 1) ℂ
  | 0, B => B (fun _ => 1) + B (fun _ => 0)
  | r + 1, B => binaryWordMatrixSum_colVec r
      (fun ε' => B (Fin.snoc (α := fun _ => Fin 2) ε' 1) + B (Fin.snoc (α := fun _ => Fin 2) ε' 0))

/-- **`sum_over_binary_words_distributes_in_left_factor`**（`m,n → 2^{M_col}`、`p → 1`）: `(Σ_{ε∈{0,1}^r} X_ε) C = Σ_{ε∈{0,1}^r} X_ε C`
（人手の `r` は Lean の `r + 1`。帰納法の 2 つの鎖は `binaryWordMatrixSum_mul` と同じ行）。`mat_mult_distributes_over_sum_in_left_factor` の
`2^M` 行 1 列の右の因子の場合の具体版は無いので、mathlib の `Matrix.add_mul` で受ける。 -/
theorem binaryWordMatrixSum_tensorPow_mul_colVec {M : ℕ} :
    ∀ (r : ℕ) (X : (Fin (r + 1) → Fin 2) → TensorPow M) (C : Matrix (Conf M) (Fin 1) ℂ),
      binaryWordMatrixSum_tensorPow r X * C = binaryWordMatrixSum_colVec r (fun ε => X ε * C)
  | 0, X, C =>
    calc binaryWordMatrixSum_tensorPow 0 X * C
        = (X (fun _ => 1) + X (fun _ => 0)) * C := rfl                       -- `def_sum_over_binary_words`
      _ = X (fun _ => 1) * C + X (fun _ => 0) * C := Matrix.add_mul _ _ _     -- `mat_mult_distributes_over_sum_in_left_factor`
      _ = binaryWordMatrixSum_colVec 0 (fun ε => X ε * C) := rfl              -- `def_sum_over_binary_words` を右辺から左辺へ
  | r + 1, X, C =>
    calc binaryWordMatrixSum_tensorPow (r + 1) X * C
        = binaryWordMatrixSum_tensorPow r
            (fun ε' => X (Fin.snoc (α := fun _ => Fin 2) ε' 1) + X (Fin.snoc (α := fun _ => Fin 2) ε' 0)) * C := rfl
                                                                              -- `def_sum_over_binary_words`
      _ = binaryWordMatrixSum_colVec r
            (fun ε' => (X (Fin.snoc (α := fun _ => Fin 2) ε' 1) + X (Fin.snoc (α := fun _ => Fin 2) ε' 0)) * C) :=
          binaryWordMatrixSum_tensorPow_mul_colVec r _ C                      -- 帰納法の仮定
      _ = binaryWordMatrixSum_colVec r
            (fun ε' => X (Fin.snoc (α := fun _ => Fin 2) ε' 1) * C + X (Fin.snoc (α := fun _ => Fin 2) ε' 0) * C) := by
          congr 1; funext ε'; exact Matrix.add_mul _ _ _                      -- `mat_mult_distributes_over_sum_in_left_factor` を各項へ
      _ = binaryWordMatrixSum_colVec (r + 1) (fun ε => X ε * C) := rfl        -- `def_sum_over_binary_words` を右辺から左辺へ

/-- **`sum_over_binary_words_with_one_nonzero_term`**（`m → 2^{M_col}`、`n → 1`）: `ε ≠ ε'` で `B_ε = O` なら `Σ_{ε∈{0,1}^r} B_ε = B_{ε'}`
（人手の `r` は Lean の `r + 1`。帰納法の鎖は `binaryWordMatrixSum_eq_of_eq_zero` と同じ行）。`matrix_plus_zero_matrix`・`zero_matrix_plus_matrix` の
`2^M` 行 1 列の場合の具体版は無いので、mathlib の `add_zero`・`zero_add` で受ける。 -/
theorem binaryWordMatrixSum_colVec_eq_of_eq_zero {M : ℕ} :
    ∀ (r : ℕ) (ε' : Fin (r + 1) → Fin 2) (B : (Fin (r + 1) → Fin 2) → Matrix (Conf M) (Fin 1) ℂ),
      (∀ ε, ε ≠ ε' → B ε = 0) → binaryWordMatrixSum_colVec r B = B ε'
  | 0, ε', B, hB => by
    rcases binaryWord_one_eq_one_or_zero ε' with h | h
    · -- `ε' = (1)`: `(0)_1 = 0 ≠ 1 = (1)_1` なので `B_{(0)} = O`
      subst h
      have h0 : B (fun _ => 0) = 0 := hB _ (fun heq => absurd (congrFun heq 0) (by decide))
      calc binaryWordMatrixSum_colVec 0 B
          = B (fun _ => 1) + B (fun _ => 0) := rfl            -- `def_sum_over_binary_words`
        _ = B (fun _ => 1) + 0 := by rw [h0]                  -- `B_{(0)} = O`
        _ = B (fun _ => 1) := add_zero _                      -- `matrix_plus_zero_matrix`
    · -- `ε' = (0)`: `(1)_1 = 1 ≠ 0 = (0)_1` なので `B_{(1)} = O`
      subst h
      have h1 : B (fun _ => 1) = 0 := hB _ (fun heq => absurd (congrFun heq 0) (by decide))
      calc binaryWordMatrixSum_colVec 0 B
          = B (fun _ => 1) + B (fun _ => 0) := rfl            -- `def_sum_over_binary_words`
        _ = 0 + B (fun _ => 0) := by rw [h1]                  -- `B_{(1)} = O`
        _ = B (fun _ => 0) := zero_add _                      -- `zero_matrix_plus_matrix`
  | r + 1, ε', B, hB => by
    -- `δ := (ε'_1, …, ε'_r)`（`Fin.init ε'`）、`e := ε'_{r+1}`、`(δ, e) = ε'`
    have hδe : Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') (ε' (Fin.last (r + 1))) = ε' := Fin.snoc_init_self ε'
    -- `δ' ≠ δ` なら `B_{(δ',1)} + B_{(δ',0)} = O + O = O`
    have hC : ∀ δ', δ' ≠ Fin.init ε' →
        B (Fin.snoc (α := fun _ => Fin 2) δ' 1) + B (Fin.snoc (α := fun _ => Fin 2) δ' 0) = 0 := by
      intro δ' hne
      calc B (Fin.snoc (α := fun _ => Fin 2) δ' 1) + B (Fin.snoc (α := fun _ => Fin 2) δ' 0)
          = 0 + 0 := by
            rw [hB _ (binaryWord_snoc_ne_of_ne_init ε' δ' hne 1), hB _ (binaryWord_snoc_ne_of_ne_init ε' δ' hne 0)]
                                                              -- `B_{(δ',1)} = O`、`B_{(δ',0)} = O`
        _ = 0 := add_zero 0                                   -- `matrix_plus_zero_matrix`（`X → O`）
    have hbody : binaryWordMatrixSum_colVec (r + 1) B
        = B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 1) + B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 0) :=
      calc binaryWordMatrixSum_colVec (r + 1) B
          = binaryWordMatrixSum_colVec r
              (fun δ' => B (Fin.snoc (α := fun _ => Fin 2) δ' 1) + B (Fin.snoc (α := fun _ => Fin 2) δ' 0)) := rfl
                                                              -- `def_sum_over_binary_words`
        _ = B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 1) + B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 0) :=
            binaryWordMatrixSum_colVec_eq_of_eq_zero r (Fin.init ε') _ hC
                                                              -- `C_{δ'}` の定義、帰納法の仮定（`ε' → δ`、`B → C`）、`C_δ` の定義
    rcases binaryWord_fin_two_eq_one_or_zero (ε' (Fin.last (r + 1))) with he | he
    · -- `e = 1`: `(δ,0)_{r+1} = 0 ≠ 1 = ε'_{r+1}` なので `B_{(δ,0)} = O`
      have h0 : B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 0) = 0 :=
        hB _ (binaryWord_snoc_ne_of_ne_last ε' 0 (by rw [he]; decide))
      calc binaryWordMatrixSum_colVec (r + 1) B
          = B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 1) + B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 0) := hbody
        _ = B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 1) + 0 := by rw [h0]   -- `B_{(δ,0)} = O`
        _ = B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 1) := add_zero _       -- `matrix_plus_zero_matrix`
        _ = B ε' := by rw [← he, hδe]                                              -- `(δ, 1) = (δ, e) = ε'`
    · -- `e = 0`: `(δ,1)_{r+1} = 1 ≠ 0 = ε'_{r+1}` なので `B_{(δ,1)} = O`
      have h1 : B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 1) = 0 :=
        hB _ (binaryWord_snoc_ne_of_ne_last ε' 1 (by rw [he]; decide))
      calc binaryWordMatrixSum_colVec (r + 1) B
          = B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 1) + B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 0) := hbody
        _ = 0 + B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 0) := by rw [h1]   -- `B_{(δ,1)} = O`
        _ = B (Fin.snoc (α := fun _ => Fin 2) (Fin.init ε') 0) := zero_add _       -- `zero_matrix_plus_matrix`
        _ = B ε' := by rw [← he, hδe]                                              -- `(δ, 0) = (δ, e) = ε'`

/-- **`x = Q̌_{ε₀}x` の鎖**（原文 `max_eigenvalue_of_V_plus_simple` (3) と `eigenvalues_of_V_plus` が共有する一般形）（4 行）を、人手と同じく
数ベクトルを 1 列の行列 `x : Matrix (Conf (r + 1)) (Fin 1) ℂ` に、`ε ∈ {0,1}^𝓜̌` の上の和を `def_sum_over_binary_words`
（`Q̌_ε` の和は `binaryWordMatrixSum_tensorPow r`、`Q̌_εx` の和は `binaryWordMatrixSum_colVec r`。`m → 2^{M_col}`、`n → 1`、`r → M_col`）にして書いた calc。
人手の `M_col` が Lean の `r + 1`、人手の `(1,…,1)` が Lean の語 `ε₀` である（Lean の添字 `finsetOfBinWord ε₀` が `Finset.univ` のもの）。
前提 `hzero` は上で示した `Q̌_εx = O`（`ε ≠ (1,…,1)`）。 -/
theorem colVec_eq_Qproj_mul_of_zero {r : ℕ} (F : CheckFermiSetup (r + 1)) (ε₀ : Fin (r + 1) → Fin 2)
    (x : Matrix (Conf (r + 1)) (Fin 1) ℂ)
    (hzero : ∀ ε, ε ≠ ε₀ → F.Qproj (CheckFermiSetup.finsetOfBinWord ε) * x = 0) :
    x = F.Qproj (CheckFermiSetup.finsetOfBinWord ε₀) * x :=
  calc x
      = (1 : TensorPow (r + 1)) * x := (Matrix.one_mul x).symm
                                                        -- `identity_matrix_is_left_unit_of_mat_mult`
                                                        -- （`m → 2^{M_col}`、`n → 1`、`A → x`。この場合の具体版は無いので mathlib の `Matrix.one_mul`）を右辺から左辺へ
    _ = binaryWordMatrixSum_tensorPow r (fun ε => F.Qproj (CheckFermiSetup.finsetOfBinWord ε)) * x := by
        rw [CheckFermiSetup.sum_Qproj_step2 F]
                                                        -- `check_joint_eigenspace_decomposition` (2) を右辺から左辺へ
    _ = binaryWordMatrixSum_colVec r (fun ε => F.Qproj (CheckFermiSetup.finsetOfBinWord ε) * x) :=
        binaryWordMatrixSum_tensorPow_mul_colVec r _ x
                                                        -- `sum_over_binary_words_distributes_in_left_factor`
                                                        -- （`m,n → 2^{M_col}`、`p → 1`、`r → M_col`、`X_ε → Q̌_ε`、`C → x`）
    _ = F.Qproj (CheckFermiSetup.finsetOfBinWord ε₀) * x :=
        binaryWordMatrixSum_colVec_eq_of_eq_zero r ε₀ _ hzero
                                                        -- `sum_over_binary_words_with_one_nonzero_term`
                                                        -- （`m → 2^{M_col}`、`n → 1`、`r → M_col`、`ε' → (1,…,1)`、`B_ε → Q̌_εx`）。
                                                        -- 前提は上で示した `Q̌_εx = O`


end Ising2D
