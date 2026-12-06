/-
# `ε = σ^x ⊠ ⋯ ⊠ σ^x`（`epsilon_square_and_eigenvalues` の証明で得た表示）

正本: `structured-latex/content/partition_function_projection_and_jordan_wigner.ts`

* `epsilon_square_and_eigenvalues`（ラベル **`epsilon_square_and_eigenvalues`**）の証明の前半

本文 `epsilon_square_and_eigenvalues` の証明は、`P_r := σ_1^x ⋯ σ_r^x` が `r` 個の `σ^x` と `M_col - r` 個の `I` の
クロネッカー積であることを `r` の帰納法で示し、`r = M_col` で `ε = σ^x ⊠ ⋯ ⊠ σ^x` を得る。その帰納法は
`DefinitionTransferMatrixSymbols.lean` の `sigmaXPrefixProduct_eq_xString` と `epsilon_eq_siteProd_pauliX_by_induction` にある。
本ファイルは、ほかの主張（`epsilon_is_real_symmetric`）が「`epsilon_square_and_eigenvalues` の証明で得た表示」として引く
この表示を、本文の `M_col ∈ ℤ_{≥1}`（Lean の `n + 1`）で述べる。

必要十分版は置かない。表示を述べ直すだけである。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols

namespace Ising2D

/-- **人手 `epsilon_square_and_eigenvalues` の証明で得た表示** `ε = σ^x ⊠ ⋯ ⊠ σ^x`（`M_col = n + 1` 個の因子）。
証明は本文の `P_r` の帰納法（`epsilon_eq_siteProd_pauliX_by_induction`）である。 -/
theorem epsilon_square_and_eigenvalues_kronecker_form (n : ℕ) :
    epsilon (n + 1) = siteProd (n + 1) (fun _ => pauliX) :=
  epsilon_eq_siteProd_pauliX_by_induction

end Ising2D
