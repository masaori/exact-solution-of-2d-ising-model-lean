/-
# 全スピン反転行列の Jordan--Wigner 表示（形式化の記録。人手の本文からは退避済み）

対応する人手の主張は、2026-12-07 に本文 `structured-latex/content/partition_function_projection_and_jordan_wigner.ts` から
参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ主張と証明ごと退避した
（もとのブロック `transfer_matrix_000f_claim_global_spin_flip_jordan_wigner_representation`、ラベル `global_spin_flip_jordan_wigner_representation`）。
本文でこの主張を引くのは記号の一覧 `def_transfer_matrix_symbols` だけで、どの証明も根拠として引かず、具体版が最終定理に繋がらなかったためである。
このファイルは形式化の記録として残す（ビルドは通し続ける）。

人手の証明の第二の有限帰納法 `Q_m = (-√-1)^m P_m` は `zyPrefixProduct_eq_neg_i_pow_smul_xString`、
終端 `ε = (√-1)^M Q_M` は `epsilon_eq_i_pow_smul_zyPrefixProduct` が、各段を `calc` の 1 段ずつで追う。
同じ第二帰納法を必要十分版の特殊化として得るのは、同じフォルダの `ClaimGlobalSpinFlipJordanWignerRepresentationFromNecSuf.lean`。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols

namespace Ising2D

variable {M : ℕ}

/-- `Z_0Y_0,\ldots,Z_{m-1}Y_{m-1}` を添字順に左から掛けた接頭積。
本文の `Q_m` に対応する。 -/
noncomputable def zyPrefixProduct (M : ℕ) : ℕ → TensorPow M
  | 0 => 1
  | m + 1 => zyPrefixProduct M m *
      if h : m < M then Z (⟨m, h⟩ : Fin M) * Y ⟨m, h⟩ else 1

/-- **`<global_spin_flip_jordan_wigner_representation>` の第二の有限帰納法に対応する具体版**:
本文と同じ向きの `Q_m=(-√-1)^mP_m` を、局所積
`Z_mY_m=-√-1 σ^x_m` から空積・帰納段の順に示す。 -/
theorem zyPrefixProduct_eq_neg_i_pow_smul_xString (m : ℕ) (hm : m ≤ M) :
    zyPrefixProduct M m = (-Complex.I) ^ m • xString M m := by
  induction m with
  | zero =>
      calc
        -- 本文第二帰納法の初項: `Q_0` は空積なので単位行列である。
        zyPrefixProduct M 0 = 1 := rfl
        -- 本文: `(-i)^0=1`。
        _ = (-Complex.I) ^ 0 • (1 : TensorPow M) := by simp
        -- 本文: `P_0` の定義を代入する。
        _ = (-Complex.I) ^ 0 • xString M 0 := by rw [xString_zero]
  | succ m ih =>
      have hlt : m < M := Nat.lt_of_succ_le hm
      calc
        -- 本文第二帰納法: `Q_{m+1}=Q_m(Z_{m+1}Y_{m+1})`。
        zyPrefixProduct M (m + 1) =
            zyPrefixProduct M m * (Z ⟨m, hlt⟩ * Y ⟨m, hlt⟩) := by
          rw [zyPrefixProduct, dif_pos hlt]
        -- 本文: 帰納法の仮定を代入する。
        _ = ((-Complex.I) ^ m • xString M m) *
            (Z ⟨m, hlt⟩ * Y ⟨m, hlt⟩) := by
          rw [ih (Nat.le_of_lt hlt)]
        -- 本文: 局所積 `Z_{m+1}Y_{m+1}=-iσ_{m+1}^x` を代入する。
        _ = ((-Complex.I) ^ m • xString M m) *
            ((-Complex.I) • sigmaX ⟨m, hlt⟩) := by
          rw [Z_mul_Y_same]
        -- 本文: 左のスカラー作用を行列積の外へ出す。
        _ = (-Complex.I) ^ m •
            (xString M m * ((-Complex.I) • sigmaX ⟨m, hlt⟩)) := by
          rw [Matrix.smul_mul]
        -- 本文: 右因子のスカラー作用を内側の積の外へ出す。
        _ = (-Complex.I) ^ m •
            ((-Complex.I) • (xString M m * sigmaX ⟨m, hlt⟩)) := by
          rw [Matrix.mul_smul]
        -- 本文: 二つのスカラー作用を合成する。
        _ = (((-Complex.I) ^ m * (-Complex.I)) •
            (xString M m * sigmaX ⟨m, hlt⟩)) := by
          rw [smul_smul]
        -- 本文: `(-i)` の冪の再帰を適用する。
        _ = (-Complex.I) ^ (m + 1) •
            (xString M m * sigmaX ⟨m, hlt⟩) := by rw [pow_succ]
        -- 本文: `P_{m+1}` の定義を代入する。
        _ = (-Complex.I) ^ (m + 1) • xString M (m + 1) := by
          rw [xString_succ m hlt]

/-- 全スピン反転行列の Jordan--Wigner 表示（原文の右辺は和でなく積）。 -/
theorem epsilon_eq_i_pow_smul_zyPrefixProduct :
    epsilon M = Complex.I ^ M • zyPrefixProduct M M := by
  calc
    -- 本文終端: 全スピン反転行列の定義を接頭積 `P_M` へ直す。
    epsilon M = sigmaXPrefixProduct M M := rfl
    _ = xString M M := sigmaXPrefixProduct_eq_xString (M := M) M (Nat.le_refl M)
    -- 本文: `P_M=1^MP_M`。
    _ = (1 : ℂ) ^ M • xString M M := by simp
    -- 本文: `i(-i)=1` を底へ代入する。
    _ = (Complex.I * (-Complex.I)) ^ M • xString M M := by
      rw [mul_neg, Complex.I_mul_I, neg_neg]
    -- 本文: ℂ の積の可換律（`complex_numbers_form_a_field`）と冪の法則で、積の冪を二つの冪の積へ分ける。
    _ = (Complex.I ^ M * (-Complex.I) ^ M) • xString M M := by rw [mul_pow]
    -- 本文: スカラー作用の合成として `i^M` を外側へ出す。
    _ = Complex.I ^ M • ((-Complex.I) ^ M • xString M M) := by rw [mul_smul]
    -- 本文: 第二帰納法の終端 `Q_M=(-i)^MP_M` を代入する。
    _ = Complex.I ^ M • zyPrefixProduct M M := by
      rw [zyPrefixProduct_eq_neg_i_pow_smul_xString (M := M) M (Nat.le_refl M)]

end Ising2D
