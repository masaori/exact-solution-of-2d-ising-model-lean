/-
# 行列乗算の左右の因子についての連続性と、スカラー倍の収束（具体版を必要十分版から導く）

具体版 `ClaimMatrixMultiplicationContinuity.lean`（人手 `matrix_multiplication_continuity`）、
`ClaimMatrixMultiplicationContinuityInRightFactor.lean`（人手 `matrix_multiplication_continuity_in_right_factor`）と
`ClaimScalarSequenceTimesMatrixConverges.lean`（人手 `scalar_sequence_times_matrix_converges`）の主張を、
必要十分版 `Ising2D/NecSuf/ContinuityOfProductsAndScalarMultiples.lean` の、行列の集合 `Matrix (Fin n) (Fin n) ℂ` と
Frobenius ノルム（`def_matrix_norm` の行列ノルムと値が一致する）の特殊化として得る。

`TensorPow M`（添字 `Conf M`）の具体版 `ClaimTensorPowMatrixMultiplicationContinuity.lean`・
`ClaimTensorPowScalarSequenceTimesMatrixConverges.lean` の主張も、同じ必要十分版の添字 `Conf M` の特殊化として得る（`*_tensorPow_of_necSuf`）。
`matrix_multiplication_continuity_in_right_factor` の `TensorPow M` の形（具体版は `CheckFermiSetup.Qproj_mul_Vprime` の証明の中で
`matrix_mul_left_tendsto` を番号付けで引く）も、同じく `mul_left_tendsto_tensorPow_of_necSuf` として得る。
-/
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixMultiplicationContinuity
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixMultiplicationContinuityInRightFactor
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimScalarSequenceTimesMatrixConverges
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimTensorPowMatrixMultiplicationContinuity
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimTensorPowScalarSequenceTimesMatrixConverges
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultiplesOfOneMatrixFromNecSuf
import Ising2D.NecSuf.ContinuityOfProductsAndScalarMultiples
import Ising2D.Basic

namespace Ising2D

open Matrix Filter Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormSMulClass

/-- `matrix_mul_right_tendsto` を `NecSuf.mul_right_tendsto'`（`hdist` は行列の右分配律、`hmul` は Frobenius ノルムの劣乗法性）の特殊化として得る。 -/
theorem matrix_mul_right_tendsto_of_necSuf {n : ℕ} (B : Matrix (Fin n) (Fin n) ℂ) (A : ℕ → Matrix (Fin n) (Fin n) ℂ)
    (Alim : Matrix (Fin n) (Fin n) ℂ) (h : Tendsto (fun N => ‖A N - Alim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖A N * B - Alim * B‖) atTop (𝓝 0) :=
  NecSuf.mul_right_tendsto' norm_nonneg (fun b x y => (Matrix.sub_mul x y b).symm) Matrix.frobenius_norm_mul B A Alim h

/-- `matrix_mul_left_tendsto` を `NecSuf.mul_left_tendsto'`（`hdist` は行列の左分配律、`hmul` は Frobenius ノルムの劣乗法性）の特殊化として得る。 -/
theorem matrix_mul_left_tendsto_of_necSuf {n : ℕ} (B : Matrix (Fin n) (Fin n) ℂ) (A : ℕ → Matrix (Fin n) (Fin n) ℂ)
    (Alim : Matrix (Fin n) (Fin n) ℂ) (h : Tendsto (fun N => ‖A N - Alim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖B * A N - B * Alim‖) atTop (𝓝 0) :=
  NecSuf.mul_left_tendsto' norm_nonneg (fun b x y => (Matrix.mul_sub b x y).symm) Matrix.frobenius_norm_mul B A Alim h

/-- `smul_matrix_tendsto` を `NecSuf.smul_tendsto'`（`hsub` は `smul_sub_smul_matrix`、`hnorm` は Frobenius ノルムの `norm_smul`）の特殊化として得る。 -/
theorem smul_matrix_tendsto_of_necSuf {n : ℕ} (c : ℕ → ℂ) (clim : ℂ) (A : Matrix (Fin n) (Fin n) ℂ)
    (h : Tendsto (fun N => ‖c N - clim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖c N • A - clim • A‖) atTop (𝓝 0) :=
  NecSuf.smul_tendsto' smul_sub_smul_matrix norm_smul c clim A h

/-- 具体版 `mul_right_tendsto_tensorPow`（`matrix_multiplication_continuity` の `TensorPow M` での具体版）を `NecSuf.mul_right_tendsto'` の添字 `Conf M` の特殊化として得る。 -/
theorem mul_right_tendsto_tensorPow_of_necSuf {M : ℕ} (B : TensorPow M) (A : ℕ → TensorPow M) (Alim : TensorPow M)
    (h : Tendsto (fun N => ‖A N - Alim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖A N * B - Alim * B‖) atTop (𝓝 0) :=
  NecSuf.mul_right_tendsto' norm_nonneg (fun b x y => (Matrix.sub_mul x y b).symm) Matrix.frobenius_norm_mul B A Alim h

/-- `matrix_multiplication_continuity_in_right_factor` の `TensorPow M` の形を `NecSuf.mul_left_tendsto'` の添字 `Conf M` の特殊化として得る。 -/
theorem mul_left_tendsto_tensorPow_of_necSuf {M : ℕ} (B : TensorPow M) (A : ℕ → TensorPow M) (Alim : TensorPow M)
    (h : Tendsto (fun N => ‖A N - Alim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖B * A N - B * Alim‖) atTop (𝓝 0) :=
  NecSuf.mul_left_tendsto' norm_nonneg (fun b x y => (Matrix.mul_sub b x y).symm) Matrix.frobenius_norm_mul B A Alim h

/-- 具体版 `smul_tendsto_tensorPow`（`scalar_sequence_times_matrix_converges` の `TensorPow M` での具体版）を `NecSuf.smul_tendsto'` の添字 `Conf M` の特殊化として得る。 -/
theorem smul_tendsto_tensorPow_of_necSuf {M : ℕ} (c : ℕ → ℂ) (clim : ℂ) (A : TensorPow M)
    (h : Tendsto (fun N => ‖c N - clim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖c N • A - clim • A‖) atTop (𝓝 0) :=
  NecSuf.smul_tendsto' smul_sub_smul_tensorPow norm_smul c clim A h

end Ising2D
