/-
# 符号引数つきの半指数 `exp((1/2)√-1 K_1 H1 M η)`（形式化の記録。人手の本文からは退避済み）

人手の本文は `(+)` セクターの平方根 `(V_1^{(+)})^{1/2}`（`def_V1_plus_square_root`、Lean は `Ising2D.V1plusHalf`）だけを定義する。
境界項の係数を引数 `η` に持たせた一般形の半指数 `V1pmHalf M K1 η` とその単元 `V1pmHalfUnits`、平方の等式 `V1pmHalf_sq` は、
本文から参照用ノートへ退避した整数運動量の経路（`structured-latex/notes/integer_momentum_route_not_adopted.ts`。
本フォルダの `ClaimTVActionsOnHatZHatY.lean`・`ClaimConstantCAndEigenvaluesOfV.lean`・`ClaimVIsPositiveDefinite.lean`）と
`(−)` セクターの議論（`structured-latex/notes/minus_sector_not_adopted.ts`。`RoutesNotAdopted/MinusSector/`）の形式化の記録だけが使う。
本文の主張の Lean は本ファイルに依存しない。

一般形 `H1 M η`・`V1pm M K1 η` の定義は `PartitionFunction/ProjectionAndJordanWigner/DefinitionH1H2V1V2.lean` にある。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionV1PlusSquareRoot

namespace Ising2D

variable {M : ℕ}

/-- 符号引数つきの一般形の半指数 `exp((1/2)√-1 K_1 H1 M η)`。`(+)` の平方根は
`Ising2D.V1plusHalf`（`def_V1_plus_square_root`）で、`η = -1` の値と一致する（`V1plusHalf_eq_V1pmHalf`）。 -/
noncomputable def V1pmHalf (M : ℕ) (K1 η : ℂ) : TensorPow M :=
  matExp (((1 / 2 : ℂ) * Complex.I * K1) • H1 M η)

/-- `(V_1^{(+)})^{1/2}` は一般形 `V1pmHalf` の `η = -1`。 -/
theorem V1plusHalf_eq_V1pmHalf (K1 : ℂ) : V1plusHalf M K1 = V1pmHalf M K1 (-1) := rfl

/-- 一般形で `(V1pmHalf)^2 = V1pm`（`(+)` の人手の主張 `V1_plus_square_root_property` は
最大固有値に属する固有ベクトルの章のファイル `eigenvalue_problem_eigenvector_of_max_eigenvalue.ts` にあり、Lean は
`Ising2D.V1_plus_square_root_property`）。 -/
theorem V1pmHalf_sq (K1 η : ℂ) :
    V1pmHalf M K1 η * V1pmHalf M K1 η = V1pm M K1 η := by
  have h : Commute (((1 / 2 : ℂ) * Complex.I * K1) • H1 M η)
      (((1 / 2 : ℂ) * Complex.I * K1) • H1 M η) := Commute.refl _
  rw [V1pmHalf, V1pm, matExp, matExp, ← Matrix.exp_add_of_commute _ _ h, ← two_smul ℂ]
  congr 1
  rw [smul_smul]
  congr 1
  ring

/-- 一般形の `V1pmHalf` を単元として。 -/
noncomputable def V1pmHalfUnits (M : ℕ) (K1 η : ℂ) : (TensorPow M)ˣ :=
  matExpUnits (((1 / 2 : ℂ) * Complex.I * K1) • H1 M η)

end Ising2D
