/-
# 整数運動量の角度

参照用ノート `integer_momentum_route_not_adopted.ts` の整数運動量の経路でだけ使う。
本文の半整数運動量の経路は `thetaTilde` を用いる。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionThetaGamma

namespace Ising2D

variable (K : IsingConst)

/-- `θ_μ := 2πμ/M`。人手は本文に無く、参照用ノート `integer_momentum_route_not_adopted.ts` の id の末尾が `TV1_hatZ_hatY_019_definition_theta_mu` の項目（本文にあったときのラベル `def_theta_mu`）に退避してある。
整数運動量の経路（`RoutesNotAdopted/IntegerMomentum/`）だけが使う。 -/
noncomputable def thetaMu (M : ℕ) (μ : ℤ) : ℝ := 2 * Real.pi * μ / M


@[simp]
theorem thetaMu_neg (M : ℕ) (μ : ℤ) : thetaMu M (-μ) = -thetaMu M μ := by
  simp [thetaMu]
  ring

/-- 整数運動量の経路だけが使う（本文に対応するブロックは無く、人手は参照用ノート
`integer_momentum_route_not_adopted.ts` に退避している）。 -/
theorem thetaMu_add_int_mul (M : ℕ) (hM : M ≠ 0) (μ k : ℤ) :
    thetaMu M (μ + k * M) = thetaMu M μ + 2 * Real.pi * (k : ℝ) := by
  have hM' : (M : ℝ) ≠ 0 := Nat.cast_ne_zero.2 hM
  rw [thetaMu, thetaMu]
  push_cast
  field_simp

/-- **後段で使う形**: `μ + ν ≡ 0 (mod M)` のとき `γ_2(θ_ν) = γ_2(-θ_μ)`。 -/
theorem gamma2_thetaMu_of_dvd (M : ℕ) (hM : M ≠ 0) (μ ν : ℤ) (h : (M : ℤ) ∣ (μ + ν)) :
    gamma2 K (thetaMu M ν) = gamma2 K (-thetaMu M μ) := by
  obtain ⟨k, hk⟩ := h
  have hν : ν = -μ + k * M := by linear_combination hk
  rw [hν, thetaMu_add_int_mul M hM (-μ) k, gamma2_add_two_pi_mul_int, thetaMu_neg]

/-! ## `sin θ_μ = 0` となる条件 -/

/-- 本文にブロックの無い補助（`γ_2(θ) = 0` の条件の最後の同値を、修正前の原文の誤りを直して述べたもの）:
`sin θ_μ = 0 ⟺ M ∣ 2μ`。修正前の原文の「`⟺ μ = ±M`」は `M` が偶数のときの `μ = ±M/2` を落としていた
（ノートの項目は連立条件全体の同値として `μ = ±M/2` を除いている）。 -/
theorem sin_thetaMu_eq_zero_iff (M : ℕ) (hM : M ≠ 0) (μ : ℤ) :
    Real.sin (thetaMu M μ) = 0 ↔ (M : ℤ) ∣ 2 * μ := by
  have hM' : (M : ℝ) ≠ 0 := Nat.cast_ne_zero.2 hM
  rw [Real.sin_eq_zero_iff]
  constructor
  · rintro ⟨n, hn⟩
    refine ⟨n, ?_⟩
    have : (n : ℝ) * Real.pi = 2 * Real.pi * μ / M := hn.trans rfl
    have hpi : (0 : ℝ) < Real.pi := Real.pi_pos
    have h2 : (2 : ℝ) * μ = M * n := by
      field_simp at this
      nlinarith [this]
    exact_mod_cast h2
  · rintro ⟨n, hn⟩
    refine ⟨n, ?_⟩
    have h2 : (2 : ℝ) * μ = M * n := by exact_mod_cast hn
    rw [thetaMu]
    field_simp
    nlinarith [h2]

end Ising2D
