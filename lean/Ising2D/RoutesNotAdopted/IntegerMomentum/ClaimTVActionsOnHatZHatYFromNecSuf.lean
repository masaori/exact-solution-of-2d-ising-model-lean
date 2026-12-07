/-
# `T_{(V)}` の `hat(Z)^{(-)}, hat(Y)` への作用（導出: 具体版は必要十分版の特殊化である）

具体版 `Ising2D/RoutesNotAdopted/IntegerMomentum/ClaimTVActionsOnHatZHatY.lean`（参照用ノート
`structured-latex/notes/integer_momentum_route_not_adopted.ts` の `ホロノミック量子場_p142下段_1`・`T_V_hatZ_hatY` の形式化の記録）の
主張が、必要十分版の特殊化として得られることを述べる。具体版はノートの鎖（共役の定義 → 指数表示 → exp 共役の級数展開 →
テイラー係数の抽出）で示し、本ファイルを使わない。

* `actsBy_TConj_V1pmHalf_of_necSuf`・`actsBy_TConj_V2H2Form_of_necSuf`: `T_{(V_1^{(-)})^{1/2}}`, `T_{V_2}` の作用行列が
  `B_1(θ_μ)`, `B_2` であることを、必要十分版 `Ising2D/NecSuf/TVAction.lean` の `NecSuf.exp_conj_two_dim_actsBy`
  （`ad X` が `span{z, y}` を保てば `exp(X) · exp(-X)` は `twoDimConjMat` で作用する）と `NecSuf.conj_smul_eq` の特殊化として得る。
  `K_1, K_2^*` は複素数で述べる（具体版はノートどおり実数）。渡す `(α, β, s)` は
  `ad((1/2) i K_1 H_1^{(-)})` について `(i K_1 e^{-iθ_μ}, -i K_1 e^{iθ_μ}, K_1)`、`ad(i K_2^* H_2)` について
  `(-2i K_2^*, 2i K_2^*, 2K_2^*)` で、作用行列の突き合わせは `B1mat_eq_twoDimConjMat`・`B2mat_eq_twoDimConjMat`
  （`EigenvalueProblem/ReductionToATheta/ClaimTActionsOnCheckFromNecSuf.lean`）である。
* `TV_hatZ_hatY_via_sandwich`: `T_V_hatZ_hatY` を必要十分版 `Ising2D/NecSuf/TVActionSandwich.lean` の
  `NecSuf.actsBy_TV_sandwich`（任意の環の単元 `g_1, g_2` による共役の合成の作用行列は `B_1 B_2 B_1`）の特殊化として得る。
* `TV_psiDag_of_necSuf`・`TV_psi_of_necSuf`・`TV_psiDag_psi_of_necSuf`: `commutation_V_psi` を、上の複素数の `K_1, K_2^*` の形から得る。

## 整数運動量版と半整数運動量版は同じ必要十分版の別の特殊化であること

本文の章「離散 Fourier 変換による 2×2 行列 A(θ̃_μ) への帰着」の結論 `TVPlus_checkZ_checkY` を必要十分版から導いた
`TVPlus_checkZ_checkY_of_necSuf`（`EigenvalueProblem/ReductionToATheta/ClaimTVPlusActionFromNecSuf.lean`）と、
本ファイルの `TV_hatZ_hatY_via_sandwich` は、**まったく同じ必要十分版 `NecSuf.actsBy_TV_sandwich` の特殊化**である。
渡すものが `(hat(Z)^{(-)}_μ, hat(Y)_μ, B_1(θ_μ))` か `(check(Z)_μ, check(Y)_μ, B_1(θ~_μ))` かの違いしかない。
-/
import Ising2D.RoutesNotAdopted.IntegerMomentum.ClaimTVActionsOnHatZHatY
import Ising2D.NecSuf.TVAction
import Ising2D.NecSuf.TVActionSandwich
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimTActionsOnCheckFromNecSuf

namespace Ising2D

open Ising2D.NecSuf (sinhc twoDimConjMat)

variable {M : ℕ}

/-! ## `T_{(V_1^{(-)})^{1/2}}` の作用（必要十分版の特殊化） -/

/-- `ad ((1/2) i K_1 H_1^{(-)})` は `span{hat(Z)_μ^{(-)}, hat(Y)_μ}` を保つ（`z` 側）。
`<commutator_of_H_and_Z_Y>` (1)（`lie_H1_hatZ_same`）の帰結。 -/
theorem ad_V1pmHalf_hatZMinus (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) :
    (((1 / 2 : ℂ) * Complex.I * K1) • H1 M 1) * hatZMinus M μ -
        hatZMinus M μ * (((1 / 2 : ℂ) * Complex.I * K1) • H1 M 1)
      = (Complex.I * K1 * Complex.exp (-((thetaMu M μ : ℝ) : ℂ) * Complex.I)) • hatY M μ := by
  rw [smul_mul_assoc, mul_smul_comm, ← smul_sub, hatZMinus_def, ← Ring.lie_def,
    lie_H1_hatZ_same hM (by norm_num) μ, smul_smul, ← expPhase_eq_exp_neg_thetaMu]
  congr 1
  ring

/-- 同上（`y` 側）。`<commutator_of_H_and_Z_Y>` (3)（`lie_H1_hatY`）の帰結。 -/
theorem ad_V1pmHalf_hatY (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) :
    (((1 / 2 : ℂ) * Complex.I * K1) • H1 M 1) * hatY M μ -
        hatY M μ * (((1 / 2 : ℂ) * Complex.I * K1) • H1 M 1)
      = (-Complex.I * K1 * Complex.exp (((thetaMu M μ : ℝ) : ℂ) * Complex.I)) •
          hatZMinus M μ := by
  rw [smul_mul_assoc, mul_smul_comm, ← smul_sub, ← Ring.lie_def,
    lie_H1_hatY hM (by norm_num) μ, smul_smul, ← expPhase_neg_eq_exp_thetaMu, hatZMinus_def]
  congr 1
  ring

/-- `e^{-iθ} e^{iθ} = 1`。 -/
private theorem exp_neg_mul_exp (θ : ℂ) :
    Complex.exp (-θ * Complex.I) * Complex.exp (θ * Complex.I) = 1 := by
  rw [← Complex.exp_add]
  simp

/-- **ノート `ホロノミック量子場_p142下段_1` の第 1・第 2 式を必要十分版 `NecSuf.exp_conj_two_dim_actsBy` の特殊化として得たもの**
（`K_1` は複素数。具体版は `ClaimTVActionsOnHatZHatY.lean` の `actsBy_TConj_V1pmHalf`）。 -/
theorem actsBy_TConj_V1pmHalf_of_necSuf (hM : M ≠ 0) (K1 : ℂ) (μ : ℤ) :
    ActsBy (TConj (V1pmHalfUnits M K1 1)) (hatZMinus M μ) (hatY M μ)
      (B1mat K1 ((thetaMu M μ : ℝ) : ℂ)) := by
  rw [B1mat_eq_twoDimConjMat]
  refine actsBy_TConj_matExpUnits (ad_V1pmHalf_hatZMinus hM K1 μ) (ad_V1pmHalf_hatY hM K1 μ) ?_
  -- `αβ = (i K_1 e^{-iθ})(-i K_1 e^{iθ}) = K_1^2`（`i^2 = -1` と `e^{-iθ}e^{iθ} = 1`）
  have h := exp_neg_mul_exp ((thetaMu M μ : ℝ) : ℂ)
  have hI : Complex.I * Complex.I = -1 := Complex.I_mul_I
  linear_combination (-(K1 ^ 2)) * h +
    (K1 ^ 2 * Complex.exp (-((thetaMu M μ : ℝ) : ℂ) * Complex.I) *
      Complex.exp (((thetaMu M μ : ℝ) : ℂ) * Complex.I)) * hI

/-! ## `T_{V_2}` の作用（必要十分版の特殊化） -/

/-- `ad (i K_2^* H_2)` は `span{hat(Z)_μ^{(-)}, hat(Y)_μ}` を保つ（`z` 側）。
`<commutator_of_H_and_Z_Y>` (4)（`lie_H2_hatZMinus`）の帰結。 -/
theorem ad_V2H2Form_hatZMinus (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) :
    ((Complex.I * K2star) • H2 M) * hatZMinus M μ -
        hatZMinus M μ * ((Complex.I * K2star) • H2 M)
      = (-(2 * Complex.I * K2star)) • hatY M μ := by
  rw [smul_mul_assoc, mul_smul_comm, ← smul_sub, hatZMinus_def, ← Ring.lie_def,
    lie_H2_hatZMinus hM μ, smul_smul]
  congr 1
  ring

/-- 同上（`y` 側）。`<commutator_of_H_and_Z_Y>` (6)（`lie_H2_hatY`）の帰結。 -/
theorem ad_V2H2Form_hatY (hM : M ≠ 0) (K2star : ℂ) (μ : ℤ) :
    ((Complex.I * K2star) • H2 M) * hatY M μ - hatY M μ * ((Complex.I * K2star) • H2 M)
      = (2 * Complex.I * K2star) • hatZMinus M μ := by
  rw [smul_mul_assoc, mul_smul_comm, ← smul_sub, ← Ring.lie_def, lie_H2_hatY hM μ, smul_smul,
    hatZMinus_def]
  congr 1
  ring

/-- **ノート `ホロノミック量子場_p142下段_1` の第 3・第 4 式を必要十分版の特殊化として得たもの**
（`K_2^*` は複素数。`V_2` のスカラー因子 `(2s_2)^{M/2}` が共役で打ち消えることは `NecSuf.conj_smul_eq`。具体版は `actsBy_TConj_V2H2Form`）。 -/
theorem actsBy_TConj_V2H2Form_of_necSuf (hM : M ≠ 0) {s2 : ℝ} (hs2 : 0 < s2) (K2star : ℂ) (μ : ℤ) :
    ActsBy (TConj (V2H2FormUnits M hs2 K2star)) (hatZMinus M μ) (hatY M μ)
      (B2mat K2star) := by
  rw [B2mat_eq_twoDimConjMat]
  refine actsBy_TConj_smulUnits _ ?_
  refine actsBy_TConj_matExpUnits (ad_V2H2Form_hatZMinus hM K2star μ) (ad_V2H2Form_hatY hM K2star μ) ?_
  ring_nf
  rw [Complex.I_sq]
  ring

/-! ## `T_{(V)}` の作用（必要十分版 `NecSuf.actsBy_TV_sandwich` の特殊化） -/

/-- **整数運動量版（ノート `T_V_hatZ_hatY`）を必要十分版 `NecSuf.actsBy_TV_sandwich` から導いたもの**。
`K_1, K_2^*` を複素数で述べる。具体版 `Ising2D.TV_hatZ_hatY` は同じ主張を実数の `K_1, K_2^*` で述べる。 -/
theorem TV_hatZ_hatY_via_sandwich (hM : M ≠ 0) (K : IsingConst) (μ : ℤ) (K1 K2star : ℂ)
    {s2 : ℝ} (hs2 : 0 < s2)
    (hc1 : (K.c1 : ℂ) = Complex.cosh (2 * K1))
    (hs1 : (K.s1 : ℂ) = Complex.sinh (2 * K1))
    (hc2star : (K.c2star : ℂ) = Complex.cosh (2 * K2star))
    (hs2star : (K.s2star : ℂ) = Complex.sinh (2 * K2star))
    (hdual : (K.s2star : ℂ) * (K.c2 : ℂ) = (K.c2star : ℂ)) :
    ActsBy (TV (V1pmHalfUnits M K1 1) (V2H2FormUnits M hs2 K2star))
      (hatZMinus M μ) (hatY M μ) (AMat K (thetaMu M μ)) := by
  -- 具体版の `ActsBy`・`TConj`・`TV` と必要十分版の `ActsBy'`・`TConj'`・`TV'` は同じ式の定義なので、
  -- `have` の型注釈（定義上の一致）で読み替える。
  have h₁ : NecSuf.ActsBy' (NecSuf.TConj' (V1pmHalfUnits M K1 1)) (hatZMinus M μ) (hatY M μ)
      (B1mat K1 ((thetaMu M μ : ℝ) : ℂ)) := actsBy_TConj_V1pmHalf_of_necSuf hM K1 μ
  have h₂ : NecSuf.ActsBy' (NecSuf.TConj' (V2H2FormUnits M hs2 K2star)) (hatZMinus M μ) (hatY M μ)
      (B2mat K2star) := actsBy_TConj_V2H2Form_of_necSuf hM hs2 K2star μ
  have h : ActsBy (TV (V1pmHalfUnits M K1 1) (V2H2FormUnits M hs2 K2star))
      (hatZMinus M μ) (hatY M μ)
      (B1mat K1 ((thetaMu M μ : ℝ) : ℂ) * B2mat K2star * B1mat K1 ((thetaMu M μ : ℝ) : ℂ)) :=
    NecSuf.actsBy_TV_sandwich h₁ h₂
  rwa [B1_mul_B2_mul_B1_eq_AMat K K1 K2star (thetaMu M μ) hc1 hs1 hc2star hs2star hdual] at h

variable (K : IsingConst)

/-- `commutation_V_psi` 第 1 式を、複素数の `K_1, K_2^*` の `TV_hatZ_hatY_via_sandwich` から得たもの。 -/
theorem TV_psiDag_of_necSuf (hM : M ≠ 0) (μ : ℤ) (t : ℂ) (K1 K2star : ℂ) {s2 : ℝ} (hs2 : 0 < s2)
    (ht : t ^ 2 = gamma2 K (thetaMu M μ) * gamma2 K (-thetaMu M μ))
    (hg : gamma2 K (thetaMu M μ) ≠ 0)
    (hc1 : (K.c1 : ℂ) = Complex.cosh (2 * K1))
    (hs1 : (K.s1 : ℂ) = Complex.sinh (2 * K1))
    (hc2star : (K.c2star : ℂ) = Complex.cosh (2 * K2star))
    (hs2star : (K.s2star : ℂ) = Complex.sinh (2 * K2star))
    (hdual : (K.s2star : ℂ) * (K.c2 : ℂ) = (K.c2star : ℂ)) :
    (TV (V1pmHalfUnits M K1 1) (V2H2FormUnits M hs2 K2star)) (psiDag K M μ t)
      = Dmat K (thetaMu M μ) t 0 0 • psiDag K M μ t :=
  TV_psiDag_of_action K hM μ t ht hg _ (TV_preservesLinComb _ _)
    (TV_hatZ_hatY_via_sandwich hM K μ K1 K2star hs2 hc1 hs1 hc2star hs2star hdual)

/-- `commutation_V_psi` 第 2 式を、複素数の `K_1, K_2^*` の `TV_hatZ_hatY_via_sandwich` から得たもの。 -/
theorem TV_psi_of_necSuf (hM : M ≠ 0) (μ : ℤ) (t : ℂ) (K1 K2star : ℂ) {s2 : ℝ} (hs2 : 0 < s2)
    (ht : t ^ 2 = gamma2 K (thetaMu M μ) * gamma2 K (-thetaMu M μ))
    (hg : gamma2 K (thetaMu M μ) ≠ 0)
    (hc1 : (K.c1 : ℂ) = Complex.cosh (2 * K1))
    (hs1 : (K.s1 : ℂ) = Complex.sinh (2 * K1))
    (hc2star : (K.c2star : ℂ) = Complex.cosh (2 * K2star))
    (hs2star : (K.s2star : ℂ) = Complex.sinh (2 * K2star))
    (hdual : (K.s2star : ℂ) * (K.c2 : ℂ) = (K.c2star : ℂ)) :
    (TV (V1pmHalfUnits M K1 1) (V2H2FormUnits M hs2 K2star)) (psi K M μ t)
      = Dmat K (thetaMu M μ) t 1 1 • psi K M μ t :=
  TV_psi_of_action K hM μ t ht hg _ (TV_preservesLinComb _ _)
    (TV_hatZ_hatY_via_sandwich hM K μ K1 K2star hs2 hc1 hs1 hc2star hs2star hdual)

/-- 上の 2 式を `λ_{±,μ} = γ_1(θ_μ) ∓ i t` の明示形で書いたもの（複素数の `K_1, K_2^*`）。 -/
theorem TV_psiDag_psi_of_necSuf (hM : M ≠ 0) (μ : ℤ) (t : ℂ) (K1 K2star : ℂ) {s2 : ℝ} (hs2 : 0 < s2)
    (ht : t ^ 2 = gamma2 K (thetaMu M μ) * gamma2 K (-thetaMu M μ))
    (hg : gamma2 K (thetaMu M μ) ≠ 0)
    (hc1 : (K.c1 : ℂ) = Complex.cosh (2 * K1))
    (hs1 : (K.s1 : ℂ) = Complex.sinh (2 * K1))
    (hc2star : (K.c2star : ℂ) = Complex.cosh (2 * K2star))
    (hs2star : (K.s2star : ℂ) = Complex.sinh (2 * K2star))
    (hdual : (K.s2star : ℂ) * (K.c2 : ℂ) = (K.c2star : ℂ)) :
    (TV (V1pmHalfUnits M K1 1) (V2H2FormUnits M hs2 K2star)) (psiDag K M μ t)
        = (gamma1 K (thetaMu M μ) - Complex.I * t) • psiDag K M μ t
      ∧ (TV (V1pmHalfUnits M K1 1) (V2H2FormUnits M hs2 K2star)) (psi K M μ t)
        = (gamma1 K (thetaMu M μ) + Complex.I * t) • psi K M μ t :=
  TV_psiDag_psi_of_action K hM μ t ht hg _ (TV_preservesLinComb _ _)
    (TV_hatZ_hatY_via_sandwich hM K μ K1 K2star hs2 hc1 hs1 hc2star hs2star hdual)

end Ising2D
