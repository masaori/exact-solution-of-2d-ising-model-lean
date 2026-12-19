/-
# 全サイトのスカラー倍を一度に外へ出す帰結（参照用）

本文の反交換関係は一つの因子の線型性を使う。必要十分版への導出でだけ、全因子に同時にスカラー倍を置いた形を使う。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols

namespace Ising2D

variable {M : ℕ}

/-- `siteProd` の多重線型性: 各サイトのスカラー倍はテンソル積の外へ出る。 -/
theorem siteProd_smul_family (c : Fin M → ℂ) (x : Fin M → Matrix (Fin 2) (Fin 2) ℂ) :
    siteProd M (fun i => c i • x i) = (∏ i, c i) • siteProd M x := by
  -- 成分ごとに、`(c_i A_i)` の成分の積を `∏ c_i` と `∏ (A_i)` の成分の積に分ける（`def_kronecker` (2)）
  ext s t
  simp only [siteProd_apply, Matrix.smul_apply, smul_eq_mul, Finset.prod_mul_distrib]

end Ising2D
