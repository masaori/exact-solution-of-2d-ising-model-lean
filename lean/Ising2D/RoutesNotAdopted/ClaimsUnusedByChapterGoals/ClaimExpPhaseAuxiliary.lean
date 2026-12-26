/-
# 参照用経路の指数位相の補助

位相因子 `expPhase` についての補助主張である。参照用に退避した
Fourier 計算と、必要十分版からの導出でだけ使う。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimAntiperiodicExpSum
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.DefinitionExpPhase

namespace Ising2D

/-- 指数法則 `exp(-2π√-1(k+l)/M) = exp(-2π√-1 k/M) exp(-2π√-1 l/M)`。 -/
theorem expPhase_add (M : ℕ) (k l : ℤ) :
    expPhase M (k + l) = expPhase M k * expPhase M l := by
  rw [expPhase, expPhase, expPhase, ← Complex.exp_add]
  congr 1
  push_cast
  ring


/-- `expPhase M (n k) = (expPhase M k)^n`（`n : ℕ`）。 -/
theorem expPhase_natCast_mul (M : ℕ) (n : ℕ) (k : ℤ) :
    expPhase M ((n : ℤ) * k) = expPhase M k ^ n := by
  unfold expPhase
  have harg : -(2 * (Real.pi : ℂ) * Complex.I * (((n : ℤ) * k : ℤ) : ℂ)) / (M : ℂ) =
      (((((n : ℤ) : ℝ) : ℂ)) * (-(2 * (Real.pi : ℂ) * Complex.I * (k : ℂ)) / (M : ℂ))) := by
    push_cast
    ring
  rw [harg]
  exact complex_exp_of_natural_number_multiple_is_power n _

/-- `expPhase` を `M` 次の原始単位根のべきとして書く。 -/
theorem expPhase_eq_zpow (M : ℕ) (k : ℤ) :
    expPhase M k = (Complex.exp (2 * (Real.pi : ℂ) * Complex.I / (M : ℂ))) ^ (-k) := by
  rw [← Complex.exp_int_mul, expPhase]
  congr 1
  push_cast
  ring


/-- `exp(-2π√-1 k/M) = 1 ⟺ M ∣ k`。 -/
theorem expPhase_eq_one_iff {M : ℕ} (hM : M ≠ 0) (k : ℤ) :
    expPhase M k = 1 ↔ (M : ℤ) ∣ k := by
  rw [expPhase_eq_zpow, (Complex.isPrimitiveRoot_exp M hM).zpow_eq_one_iff_dvd, dvd_neg]

/-- `expPhase N (l a) = (expPhase N a)^l`（`l : ℤ`）。 -/
theorem expPhase_zpow (N : ℕ) (l a : ℤ) : expPhase N (l * a) = (expPhase N a) ^ l := by
  rw [expPhase, expPhase, ← Complex.exp_int_mul]
  congr 1
  push_cast
  ring

/-- `expPhase N t = exp(-i(2π t_ℝ / N_ℝ)_ℂ)`: `expPhase` の指数を実数の像で読む（`real_inclusion_preserves_product`）。 -/
theorem expPhase_eq_exp_real (N : ℕ) (t : ℤ) :
    expPhase N t = Complex.exp (-(Complex.I * ((2 * Real.pi * (t : ℝ) / (N : ℝ) : ℝ) : ℂ))) := by
  rw [expPhase, Complex.ofReal_div, ← real_inclusion_mul, ← real_inclusion_mul, ← complex_two_eq_ofReal_two,
    Complex.ofReal_intCast, Complex.ofReal_natCast]
  congr 1
  ring

/-- 正の虚指数の和から得る、転送行列の負の虚指数に使う形。
`expPhase M t` を指数の実部の積の形に読み直す段だけが Lean の段で、和は `expPhasePositive_sum` を `-k` で当てる。 -/
theorem expPhase_sum {M : ℕ} (hM : M ≠ 0) (k : ℤ) :
    ∑ j : Fin M, expPhase M (finIndexToZZ M j * k) = (M : ℂ) * deltaMod M k 0 := by
  calc
    (∑ j : Fin M, expPhase M (finIndexToZZ M j * k)) =
        ∑ j : Fin M, Complex.exp (Complex.I *
          ((((2 : ℝ) * Real.pi * ((finIndexToZZ M j : ℤ) : ℝ) * ((-k : ℤ) : ℝ) /
            (M : ℝ) : ℝ) : ℂ))) := by
          apply Finset.sum_congr rfl
          intro j _
          rw [expPhase_eq_exp_real, ← I_mul_real_neg_eq_neg_I_mul, inclusion_zz_to_rr_preserves_product, Int.cast_neg]
          congr 3
          ring
    _ = (M : ℂ) * deltaMod M (-k) 0 := expPhasePositive_sum hM (-k)
    _ = (M : ℂ) * deltaMod M k 0 := by
          rw [deltaMod, deltaMod, sub_zero, sub_zero]
          simp only [dvd_neg]

/-- `2M` 乗根の偶数周波数は `M` 乗根そのもの: `expPhase (2M) (2n) = expPhase M n`。 -/
theorem expPhase_two_mul {M : ℕ} (hM : M ≠ 0) (n : ℤ) : expPhase (2 * M) (2 * n) = expPhase M n := by
  -- 人手証明の「正の自然数 `N` について `((1_ℕ)_ℤ)_ℝ ≤ N_ℝ`、`((1_ℕ)_ℤ)_ℝ = 1_ℝ` なので `N_ℝ ≥ 1_ℝ > 0_ℝ`、`N_ℝ ≠ 0_ℝ`」（`N → M`）。
  have hMR : ((inclusionNNtoZZ M : ℤ) : ℝ) ≠ 0 := by
    have h1M : 1 ≤ M := Nat.one_le_iff_ne_zero.mpr hM                    -- `M ≠ 0` から `1_ℕ ≤ M`（Lean は `M ≠ 0` で受け取るので、Lean だけの段）
    have hge : ((inclusionNNtoZZ 1 : ℤ) : ℝ) ≤ ((inclusionNNtoZZ M : ℤ) : ℝ) :=
      inclusion_zz_to_rr_is_monotone_on_nonnegatives _ _
        (inclusion_nn_to_zz_image_is_nonnegative 1) (inclusion_nn_to_zz_image_is_nonnegative M)
        (inclusion_nn_to_zz_preserves_order 1 M h1M)
        -- `inclusion_nn_to_zz_preserves_order`（`x → 1_ℕ, y → N`）・`inclusion_nn_to_zz_image_is_nonnegative`（`n → 1_ℕ`、`n → N`）・
        -- `inclusion_zz_to_rr_is_monotone_on_nonnegatives`（`a → (1_ℕ)_ℤ, b → N_ℤ`）
    have hone : ((inclusionNNtoZZ 1 : ℤ) : ℝ) = 1 :=
      calc ((inclusionNNtoZZ 1 : ℤ) : ℝ)
          = ((inclusionNNtoZZ (0 + 1) : ℤ) : ℝ) := by rw [Nat.zero_add 1]   -- ℕ の加法の単位元 `0 + x = x`（`x → 1_ℕ`）を右辺から左辺へ
        _ = ((inclusionNNtoZZ 0 + 1 : ℤ) : ℝ) := rfl                        -- `inclusion_nn_to_zz` の `ι(m + 1_ℕ) := ι(m) + 1_ℤ`（`m → 0_ℕ`）
        _ = (((0 : ℤ) + 1 : ℤ) : ℝ) := rfl                                  -- `inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`
        _ = ((1 : ℤ) : ℝ) := by rw [zero_add (1 : ℤ)]                       -- ℤ の和の単位元 `0 + x = x`（`x → 1_ℤ`）
        _ = 1 := inclusion_zz_to_rr_of_one_intCast                          -- `inclusion_zz_to_rr_of_one`
    have hge1 : (1 : ℝ) ≤ ((inclusionNNtoZZ M : ℤ) : ℝ) := by rw [← hone]; exact hge
    exact ne_of_gt (lt_of_lt_of_le zero_lt_one hge1)                       -- `N_ℝ ≥ 1_ℝ > 0_ℝ` なので `N_ℝ ≠ 0_ℝ`
  -- `(M_col)_ℕ` の像の読み替え（Lean の `(M : ℝ)` は `Nat.cast` なので、Lean だけの段）。
  have hM0 : (M : ℝ) ≠ 0 := by
    rw [← Int.cast_natCast (R := ℝ) M, ← inclusionNNtoZZ_eq_natCast M]
    exact hMR
  have h2M0 : ((2 * M : ℕ) : ℝ) ≠ 0 := Nat.cast_ne_zero.mpr (by omega)
  -- 人手証明の準備の鎖 `(2n)_ℤ = 2_ℤ·n_ℤ`（`n ∈ ℕ`）。
  have htwoZ : ∀ n : ℕ, inclusionNNtoZZ (2 * n) = 2 * inclusionNNtoZZ n := fun n =>
    calc inclusionNNtoZZ (2 * n)
        = inclusionNNtoZZ 2 * inclusionNNtoZZ n :=
          inclusion_nn_to_zz_preserves_product 2 n                          -- `inclusion_nn_to_zz_preserves_product`（`x → 2, y → n`）
      _ = inclusionNNtoZZ (1 + 1) * inclusionNNtoZZ n := rfl               -- ℕ の数字 `2 := 1 + 1`
      _ = (inclusionNNtoZZ 1 + 1) * inclusionNNtoZZ n := rfl               -- `inclusion_nn_to_zz` の `ι(m + 1_ℕ) := ι(m) + 1_ℤ`（`m → 1_ℕ`）
      _ = (inclusionNNtoZZ (0 + 1) + 1) * inclusionNNtoZZ n := by
          rw [Nat.zero_add 1]                                               -- ℕ の加法の単位元 `0 + x = x`（`x → 1_ℕ`）を右辺から左辺へ
      _ = ((inclusionNNtoZZ 0 + 1) + 1) * inclusionNNtoZZ n := rfl         -- `inclusion_nn_to_zz` の `ι(m + 1_ℕ) := ι(m) + 1_ℤ`（`m → 0_ℕ`）
      _ = ((0 + 1) + 1) * inclusionNNtoZZ n := rfl                         -- `inclusion_nn_to_zz` の `ι(0_ℕ) := 0_ℤ`
      _ = (1 + 1) * inclusionNNtoZZ n := by rw [zero_add (1 : ℤ)]          -- ℤ の和の単位元 `0 + x = x`（`x → 1_ℤ`）
      _ = 2 * inclusionNNtoZZ n := by rw [(int_pow_zero_and_succ_and_two 2).2.2] -- `def_power_of_integer` の `2_ℤ := 1_ℤ + 1_ℤ` を右辺から左辺へ（最後の行の略記 `n_ℤ` は Lean では同じ項）
  -- 人手証明の準備の鎖 `(2_ℤ·a)_ℝ = 2_ℝ·a_ℝ`（`a ∈ ℤ`）。
  have htwoR : ∀ a : ℤ, (((2 : ℤ) * a : ℤ) : ℝ) = 2 * (a : ℝ) := fun a =>
    calc (((2 : ℤ) * a : ℤ) : ℝ)
        = ((2 : ℤ) : ℝ) * (a : ℝ) := inclusion_zz_to_rr_preserves_product 2 a  -- `inclusion_zz_to_rr_preserves_product`（`a → 2_ℤ, b → a`）
      _ = (((1 : ℤ) + 1 : ℤ) : ℝ) * (a : ℝ) := by rw [(int_pow_zero_and_succ_and_two 2).2.2] -- `def_power_of_integer` の `2_ℤ := 1_ℤ + 1_ℤ`
      _ = (((1 : ℤ) : ℝ) + ((1 : ℤ) : ℝ)) * (a : ℝ) := by
          rw [inclusion_zz_to_rr_preserves_sum 1 1]                         -- `inclusion_zz_to_rr_preserves_sum`（`a, b → 1_ℤ`）
      _ = ((1 : ℝ) + 1) * (a : ℝ) := by
          rw [inclusion_zz_to_rr_of_one_intCast]                            -- `inclusion_zz_to_rr_of_one` を 2 か所へ
      _ = 2 * (a : ℝ) := by rw [← real_two_eq_one_add_one]                 -- `def_real_two` の `2 := 1 + 1` を右辺から左辺へ
  -- 人手証明の準備の鎖 `(2(M_col)_ℕ)_ℝ = ((2(M_col)_ℕ)_ℤ)_ℝ = (2_ℤM_col)_ℝ = 2_ℝ(M_col)_ℝ`。Lean の `(n : ℝ)` は `Nat.cast` なので、
  -- 人手の略記 `n_ℝ := (n_ℤ)_ℝ` へは `Int.cast_natCast` と `inclusionNNtoZZ_eq_natCast` で移す（Lean だけの段）。
  have h2MR : ((2 * M : ℕ) : ℝ) = 2 * (M : ℝ) :=
    calc ((2 * M : ℕ) : ℝ)
        = ((inclusionNNtoZZ (2 * M) : ℤ) : ℝ) := by
          rw [inclusionNNtoZZ_eq_natCast, Int.cast_natCast]                 -- 略記 `n_ℝ := (n_ℤ)_ℝ`（`n → 2(M_col)_ℕ`）
      _ = (((2 : ℤ) * inclusionNNtoZZ M : ℤ) : ℝ) := by rw [htwoZ M]       -- `(2(M_col)_ℕ)_ℤ = 2_ℤ·M_col`
      _ = 2 * ((inclusionNNtoZZ M : ℤ) : ℝ) := htwoR (inclusionNNtoZZ M)    -- `(2M_col)_ℝ = 2_ℝ(M_col)_ℝ`
      _ = 2 * (M : ℝ) := by
          rw [inclusionNNtoZZ_eq_natCast, Int.cast_natCast]                 -- `(M_col)_ℕ` の定義と略記 `n_ℝ` を右辺から左辺へ
  rw [expPhase_eq_exp_real, expPhase_eq_exp_real]
  congr 4
  -- 人手の T_{2M} の鎖の `(2(M_col)_ℕ)_ℝ = 2_ℝ(M_col)_ℝ` と、奇偶の分割の行の `((2μ)_ℤ)_ℝ = 2_ℝ(μ_ℤ)_ℝ`（周波数 `2n`）。
  -- 続く `ring` は人手の「`2_ℝ ≠ 0_ℝ` による約分」の段で、分母を払って示す。
  rw [div_eq_div_iff h2M0 hM0, h2MR, htwoR n]
  ring

/-- `checkPhase M k μ` は `2M` 乗根の**奇数**周波数 `k(2μ-1)` である: `e^{-i k θ~_μ} = expPhase (2M) (k(2μ-1))`。 -/
theorem checkPhase_eq_expPhase {M : ℕ} (hM : M ≠ 0) (k μ : ℤ) :
    checkPhase M k μ = expPhase (2 * M) (k * (2 * μ - 1)) := by
  have hMC : (M : ℂ) ≠ 0 := Nat.cast_ne_zero.mpr hM
  rw [checkPhase, expPhase, thetaTilde, inclusionNNtoZZ_eq_natCast]
  congr 1
  push_cast
  field_simp

end Ising2D
