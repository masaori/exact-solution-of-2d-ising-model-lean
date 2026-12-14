/-
# 全スピン反転行列のクロネッカー積表示の重複した言い換え

本文 `epsilon_square_and_eigenvalues` は `global_spin_flip_kronecker_form` を直接引用する。
この宣言は同じ表示を `M_col = n + 1` と置いて述べ直した参照用の記録である。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols

namespace Ising2D

/-- `ε = σ^x ⊠ ⋯ ⊠ σ^x` を正のサイト数 `n + 1` で述べ直したもの。 -/
theorem epsilon_square_and_eigenvalues_kronecker_form (n : ℕ) :
    epsilon (n + 1) = siteProd (n + 1) (fun _ => pauliX) :=
  epsilon_eq_siteProd_pauliX_by_induction

end Ising2D
