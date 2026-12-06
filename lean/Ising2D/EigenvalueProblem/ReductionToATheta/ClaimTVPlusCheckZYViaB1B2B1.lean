/-
# `V^{(+)}` による `check(Z)_μ, check(Y)_μ` の共役の、`2×2` 行列 `A(θ~_μ)` による表示

対応する人手証明（正本は `structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts`）:

* `reduction_to_A_theta_claim_T_V_plus_check_Z_Y_via_B1_B2_B1`
  （ラベル **`T_V_plus_check_Z_Y_via_B1_B2_B1`**）

主張: `μ ∈ M̌` について

  `(V^{(+)} check(Z)_μ (V^{(+)})^{-1}, V^{(+)} check(Y)_μ (V^{(+)})^{-1})
     = (T_{(V^{(+)})}(check(Z)_μ), T_{(V^{(+)})}(check(Y)_μ))
     = (check(Z)_μ, check(Y)_μ) A(θ~_μ)
     = (check(Z)_μ, check(Y)_μ) B_1(θ~_μ) B_2 B_1(θ~_μ)`。

最初の等号は、成分ごとの 2 本の等式 `V^{(+)} X (V^{(+)})^{-1} = T_{(V^{(+)})}(X)`（`X = check(Z)_μ, check(Y)_μ`）として書く。
行ベクトル記法は `Ising2D.ActsBy`（`B` の**列**が像の係数）なので、残りの 2 本は
`ActsBy … (AMat K θ~_μ)` と `ActsBy … (B1mat · B2mat · B1mat)` の 2 本の主張として書く。

## 人手証明との対応

人手の証明は式変形 4 行で、各行が次の定理の適用に当たる。

1. `(V^{(+)} X (V^{(+)})^{-1}) = T_{V^{(+)}}(X)`: `def_T_g` を `g = V^{(+)}` として（`TConj_apply`。
   `g` を単元 `VPlusUnits` として渡すことが `V_plus_factors_invertible` に当たり、`VPlusUnits_val` でその値を `VPlus` に戻す）
2. `T_{V^{(+)}}(X) = T_{(V^{(+)})}(X)`: `T_V_plus_is_conjugation`（`TVPlus_eq_TConj`）
3. `(T(check(Z)_μ), T(check(Y)_μ)) = (check(Z)_μ, check(Y)_μ) A(θ~_μ)`: `T_V_plus_check_Z_Y`（`TVPlus_checkZ_checkY`）
4. `A(θ~_μ) = B_1(θ~_μ) B_2 B_1(θ~_μ)`: `factorization_of_A_theta_general` を `θ = θ~_μ` として
   （`factorization_of_A_thetaTilde`）

人手の主張は既存の主張を続けるだけなので、必要十分版は置かない（2 行目は、任意の ℂ 代数の単元についての
合成則 `Ising2D.TV_eq_TConj` の特殊化である。3 行目の必要十分版は `Ising2D.NecSuf.actsBy_TV_sandwich` が持つ）。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimTVPlusAction

namespace Ising2D

variable {M : ℕ}

/-- **人手 `T_V_plus_check_Z_Y_via_B1_B2_B1`**。 -/
theorem T_V_plus_check_Z_Y_via_B1_B2_B1 (hM : M ≠ 0) (K : IsingConst) (μ : ℤ) (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2)
    (hc1 : (K.c1 : ℂ) = Complex.cosh (2 * K1))
    (hs1 : (K.s1 : ℂ) = Complex.sinh (2 * K1))
    (hc2star : (K.c2star : ℂ) = Complex.cosh (2 * (Kstar K2)))
    (hs2star : (K.s2star : ℂ) = Complex.sinh (2 * (Kstar K2)))
    (hdual : (K.s2star : ℂ) * (K.c2 : ℂ) = (K.c2star : ℂ)) :
    (VPlusOfTransfer M K1 K2 * checkZ M μ *
          (((V1plusHalfUnits M K1 * V2Units M hK2 * V1plusHalfUnits M K1)⁻¹ : (TensorPow M)ˣ) : TensorPow M)
        = TV (V1plusHalfUnits M K1) (V2Units M hK2) (checkZ M μ))
      ∧ (VPlusOfTransfer M K1 K2 * checkY M μ *
          (((V1plusHalfUnits M K1 * V2Units M hK2 * V1plusHalfUnits M K1)⁻¹ : (TensorPow M)ˣ) : TensorPow M)
        = TV (V1plusHalfUnits M K1) (V2Units M hK2) (checkY M μ))
      ∧ ActsBy (TV (V1plusHalfUnits M K1) (V2Units M hK2)) (checkZ M μ) (checkY M μ)
        (AMat K (thetaTilde M μ))
      ∧ ActsBy (TV (V1plusHalfUnits M K1) (V2Units M hK2)) (checkZ M μ) (checkY M μ)
        (B1mat K1 ((thetaTilde M μ : ℝ) : ℂ) * B2mat (Kstar K2)
          * B1mat K1 ((thetaTilde M μ : ℝ) : ℂ)) := by
  have hs2 : 0 < Real.sinh (2 * K2) := Real.sinh_pos_iff.mpr (by linarith)
  have hUnits :
      V1plusHalfUnits M K1 * V2Units M hK2 * V1plusHalfUnits M K1 =
        VPlusUnits M hs2 K1 (Kstar K2) := by
    apply Units.ext
    change VPlusOfTransfer M K1 K2 =
      VPlus M (Real.sinh (2 * K2)) K1 (Kstar K2)
    exact VPlusOfTransfer_eq_VPlus hK2 K1
  have hTV : TV (V1plusHalfUnits M K1) (V2Units M hK2) =
      TVPlus M hs2 K1 (Kstar K2) := by
    rw [TV_eq_TConj, TVPlus_eq_TConj hs2, hUnits]
  refine ⟨?_, ?_, ?_⟩
  · -- 右辺を人手の 2 行目、1 行目の順に逆向きに書き換えて、左辺に揃える
    calc
      VPlusOfTransfer M K1 K2 * checkZ M μ *
          (((V1plusHalfUnits M K1 * V2Units M hK2 * V1plusHalfUnits M K1)⁻¹ : (TensorPow M)ˣ) : TensorPow M)
          = VPlus M (Real.sinh (2 * K2)) K1 (Kstar K2) * checkZ M μ *
              (((VPlusUnits M hs2 K1 (Kstar K2))⁻¹ : (TensorPow M)ˣ) : TensorPow M) := by
              rw [VPlusOfTransfer_eq_VPlus hK2 K1, hUnits]
      _ = TVPlus M hs2 K1 (Kstar K2) (checkZ M μ) := by
            rw [TVPlus_eq_TConj hs2, TConj_apply, VPlusUnits_val]
      _ = TV (V1plusHalfUnits M K1) (V2Units M hK2) (checkZ M μ) :=
            (congrArg (· (checkZ M μ)) hTV).symm
  · -- 右辺を人手の 2 行目、1 行目の順に逆向きに書き換えて、左辺に揃える
    calc
      VPlusOfTransfer M K1 K2 * checkY M μ *
          (((V1plusHalfUnits M K1 * V2Units M hK2 * V1plusHalfUnits M K1)⁻¹ : (TensorPow M)ˣ) : TensorPow M)
          = VPlus M (Real.sinh (2 * K2)) K1 (Kstar K2) * checkY M μ *
              (((VPlusUnits M hs2 K1 (Kstar K2))⁻¹ : (TensorPow M)ˣ) : TensorPow M) := by
              rw [VPlusOfTransfer_eq_VPlus hK2 K1, hUnits]
      _ = TVPlus M hs2 K1 (Kstar K2) (checkY M μ) := by
            rw [TVPlus_eq_TConj hs2, TConj_apply, VPlusUnits_val]
      _ = TV (V1plusHalfUnits M K1) (V2Units M hK2) (checkY M μ) :=
            (congrArg (· (checkY M μ)) hTV).symm
  have h1 := TVPlus_checkZ_checkY hM K μ K1 hK2 hc1 hs1 hc2star hs2star hdual  -- 人手の 3 行目
  refine ⟨h1, ?_⟩
  rwa [factorization_of_A_thetaTilde (M := M) K K1 (Kstar K2) μ hc1 hs1 hc2star hs2star hdual]  -- 人手の 4 行目

end Ising2D
