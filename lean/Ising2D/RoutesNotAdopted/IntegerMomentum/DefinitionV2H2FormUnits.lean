/-
# 退避した整数運動量の経路と必要十分版からの導出が使う、`V_2` の指数表示の単元

`V2H2Form M s2 K2star`（`V2_exponential_representation` の右辺 `(2s_2)^{M/2}exp(iK_2^*H_2)` を、`s2`, `K2star` を独立な
引数として書いた一般形）を単元 `(TensorPow M)ˣ` として置く。本文の経路の具体版は人手の `V_2` の単元 `V2Units`
（`EigenvalueProblem/ReductionToATheta/DefinitionVPlus.lean`）を使い、この一般形を使わない。使い手は、整数運動量の経路の
形式化の記録（`RoutesNotAdopted/IntegerMomentum/`）と、必要十分版の特殊化として実際の `V_2` の作用を得る導出
（`EigenvalueProblem/ReductionToATheta/ClaimTActionsOnCheckFromNecSuf.lean`）である。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionVPlus

namespace Ising2D

variable {M : ℕ}

/-- 0 でないスカラー倍は単元性を保つ。 -/
noncomputable def smulUnits (c : ℂ) (hc : c ≠ 0) (u : (TensorPow M)ˣ) : (TensorPow M)ˣ where
  val := c • (u : TensorPow M)
  inv := c⁻¹ • ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M)
  val_inv := by
    rw [smul_mul_smul_comm, u.mul_inv, mul_inv_cancel₀ hc, one_smul]
  inv_val := by
    rw [smul_mul_smul_comm, u.inv_mul, inv_mul_cancel₀ hc, one_smul]

/-- `(2 s_2)^{M/2} ≠ 0`（`s_2 > 0` のとき）。原文 `def_transfer_matrix_symbols` 末尾の
「`K_i > 0` より `s_i > 0`」に対応する仮定。 -/
theorem rpow_two_s2_ne_zero {s2 : ℝ} (hs2 : 0 < s2) (M : ℕ) :
    ((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) ≠ 0 := by
  refine Complex.ofReal_ne_zero.mpr (ne_of_gt ?_)
  exact Real.rpow_pos_of_pos (by linarith) _

/-- `V2H2Form` を単元として。スカラー因子が 0 でないために `s_2 > 0` を要する。 -/
noncomputable def V2H2FormUnits (M : ℕ) {s2 : ℝ} (hs2 : 0 < s2) (K2star : ℂ) : (TensorPow M)ˣ :=
  smulUnits ((((2 * s2) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) (rpow_two_s2_ne_zero hs2 M)
    (matExpUnits ((Complex.I * K2star) • H2 M))

/-- `V2_exponential_representation` による単元の書き換え。 -/
theorem V2Units_eq_V2H2FormUnits {K2 : ℝ} (hK2 : 0 < K2) :
    V2Units M hK2 = V2H2FormUnits M (sinh_two_mul_pos hK2) ((Kstar K2 : ℝ) : ℂ) :=
  Units.ext (V2_exponential_representation hK2)

end Ising2D
