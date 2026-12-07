/-
# `exp(tσ^x) = cosh(t)I + sinh(t)σ^x` を必要十分版の系として導く

正本: `structured-latex/content/partition_function_transfer_matrix_representation.ts`
（ラベル **`two_by_two_transfer_identity`** の中間目標「`exp(tσ^x)` の閉じた形」）

人手と 1 対 1 に対応する段は `Ising2D.exp_real_smul_pauliX`（`τ ∈ ℝ` の `exp(τσ^x)` の成分。
`PartitionFunction/TransferMatrixRepresentation/ClaimTwoByTwoTransferIdentity.lean`）である。ここでは `exp(tσ^x) = cosh(t)I + sinh(t)σ^x`（`t ∈ ℂ`）を、必要十分版
`Ising2D.NecSuf.exp_series_sum_of_sq_eq_one`（`NecSuf/ExpOfInvolution.lean`）を
`𝔸 = Mat(2, ℂ)`、`A = σ^x`、`E = exp(tσ^x)` に特殊化して得る。
必要十分版の仮定 `A^2 = 1` は `pauliX_sq`、`hE`（指数級数の部分和の極限が `E`）は `exp_smul_pauliX_hasSum` が与える。
-/
import Ising2D.NecSuf.ExpOfInvolution
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimTwoByTwoTransferIdentity

namespace Ising2D

open NormedSpace

/-- 必要十分版の仮定 `hE` に渡す、`def_exp` の級数 `exp(tσ^x) = ∑_k (k!)^{-1}(tσ^x)^k`（級数の和として）。
収束は `def_matrix_norm` の行列ノルムで述べられているので、`matExp_hasSum` と同じノルムを入れて引く。
`Mat(2, ℂ)` の完備性は成分ごとの位相の積の完備性（`Pi.complete`）で渡す（インスタンスの探索に任せると
有限次元の一般論 `FiniteDimensional.complete` を経る）。 -/
theorem exp_smul_pauliX_hasSum (t : ℂ) :
    HasSum (fun k : ℕ => ((k.factorial : ℂ))⁻¹ • (t • pauliX) ^ k) (exp (t • pauliX)) := by
  letI : NormedRing (Matrix (Fin 2) (Fin 2) ℂ) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra ℂ (Matrix (Fin 2) (Fin 2) ℂ) := Matrix.frobeniusNormedAlgebra
  exact @exp_series_hasSum_exp' ℂ (Matrix (Fin 2) (Fin 2) ℂ) _ _ _ _ _
    (Pi.complete fun _ : Fin 2 => Fin 2 → ℂ) (t • pauliX)

/-- `exp(tσ^x) = cosh(t)I + sinh(t)σ^x` を必要十分版の特殊化として導いたもの。 -/
theorem exp_smul_pauliX_eq_cosh_add_sinh_of_necSuf (t : ℂ) :
    exp (t • pauliX) = Complex.cosh t • (1 : Matrix (Fin 2) (Fin 2) ℂ)
      + Complex.sinh t • pauliX :=
  NecSuf.exp_series_sum_of_sq_eq_one pauliX_sq t (exp_smul_pauliX_hasSum t).tendsto_sum_nat

end Ising2D
