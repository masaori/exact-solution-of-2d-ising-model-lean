/-
# `ε` の固有空間への射影子を必要十分版の特殊化として導く

正本: `structured-latex/content/partition_function_projection_and_jordan_wigner.ts`
（ラベル **`epsilon_projector_properties`**・**`epsilon_projector_commutes_with_epsilon_commuting_matrix`**）

具体版は `ClaimEpsilonProjectors.lean` の `epsProjPlus_sq` と `ClaimEpsilonCommutes.lean` の
`commute_epsProjPlus_of_commute_epsilon` である。ここでは符号引数つきの一般形 `epsProj M η = (1/2)(I + ηε)`
（`P^{(+)}` はその `η = 1`）を、必要十分版 `NecSuf/Projector.lean` の対合から作る射影子 `invProj e = ⅟2 (1 + e)` を
`R = Mat(2^{M_col}, ℂ)`、`e = ηε` に特殊化して導く。
本文 `epsilon_projector_properties` (1) の `(P^{(+)})^2 = P^{(+)}` の導出は `epsProjPlus_sq_of_necSuf`。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonCommutes
import Ising2D.NecSuf.Projector

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- `TensorPow M = Mat(2^M, ℂ)` では `2` は可逆で、逆元は `(1/2) I`。 -/
noncomputable instance instInvertibleTwoTensorPow : Invertible (2 : TensorPow M) where
  invOf := (1 / 2 : ℂ) • (1 : TensorPow M)
  invOf_mul_self := by
    have h2 : (2 : TensorPow M) = (2 : ℂ) • (1 : TensorPow M) := by
      rw [← Algebra.algebraMap_eq_smul_one, map_ofNat]
    rw [h2, smul_mul_smul_comm, one_mul]
    norm_num
  mul_invOf_self := by
    have h2 : (2 : TensorPow M) = (2 : ℂ) • (1 : TensorPow M) := by
      rw [← Algebra.algebraMap_eq_smul_one, map_ofNat]
    rw [h2, smul_mul_smul_comm, one_mul]
    norm_num

theorem invOf_two_tensorPow : ⅟(2 : TensorPow M) = (1 / 2 : ℂ) • (1 : TensorPow M) := rfl

/-- 補助: 符号引数つきの一般形 `(I + ηε)/2`（`η = 1` が人手の `P^{(+)}`）。 -/
noncomputable def epsProj (M : ℕ) (η : ℂ) : TensorPow M :=
  (1 / 2 : ℂ) • (1 + η • epsilon M)

/-- `P^{(+)}` は一般形 `epsProj` の `η = 1`。 -/
theorem epsProjPlus_eq_epsProj : epsProjPlus M = epsProj M 1 := by
  rw [epsProjPlus, epsProj, one_smul]

/-- 一般形 `epsProj M η` は必要十分版の射影子 `NecSuf.invProj (ηε)`。 -/
theorem epsProj_eq_invProj (η : ℂ) :
    epsProj M η = NecSuf.invProj (η • epsilon M) := by
  rw [epsProj, NecSuf.invProj, invOf_two_tensorPow, smul_mul_assoc, one_mul]

/-- 一般形 `epsProj M η` と `ε` と可換な行列の可換性の、必要十分版 `NecSuf.commute_invProj` からの導出。 -/
theorem commute_epsProj_of_commute_epsilon_of_necSuf {a : TensorPow M} (η : ℂ)
    (h : Commute a (epsilon M)) : Commute a (epsProj M η) := by
  rw [epsProj_eq_invProj]
  exact NecSuf.commute_invProj (h.smul_right η)

/-- 具体版 `commute_epsProjPlus_of_commute_epsilon`（本文 `epsilon_projector_commutes_with_epsilon_commuting_matrix`）の
必要十分版 `NecSuf.commute_invProj` からの導出（`P^{(+)} = epsProj M 1`）。 -/
theorem commute_epsProjPlus_of_commute_epsilon_of_necSuf {a : TensorPow M}
    (h : Commute a (epsilon M)) : Commute a (epsProjPlus M) := by
  rw [epsProjPlus_eq_epsProj]
  exact commute_epsProj_of_commute_epsilon_of_necSuf 1 h

/-- 具体版 `epsProjPlus_sq`（本文 `epsilon_projector_properties` (1)）の必要十分版 `NecSuf.invProj_sq` からの導出
（`P^{(+)} = epsProj M 1`、`e = 1•ε` で `e e = I` は `epsilon_sq`）。 -/
theorem epsProjPlus_sq_of_necSuf : epsProjPlus M * epsProjPlus M = epsProjPlus M := by
  rw [epsProjPlus_eq_epsProj, epsProj_eq_invProj]
  exact NecSuf.invProj_sq (by rw [one_smul]; exact epsilon_sq)

end Ising2D
