/-
# `ε² = I`（`epsilon_square_and_eigenvalues`）

正本: `structured-latex/content/partition_function_projection_and_jordan_wigner.ts`

本文は `global_spin_flip_kronecker_form` の `ε = σ^x ⊠ ⋯ ⊠ σ^x` を引き、
各因子の積と単位行列の規則から `ε² = I` を得る。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimSitePauliPrefixProductKroneckerForm

namespace Ising2D

/-- **人手 `epsilon_square_and_eigenvalues`**: `ε²=I`。正のサイト数では、
`global_spin_flip_kronecker_form`、クロネッカー積の積、`σˣσˣ=I₂`、単位因子の積を順に用いる。 -/
theorem epsilon_mul_self {M : ℕ} : epsilon M * epsilon M = 1 := by
  cases M with
  | zero =>
      -- 本文の範囲外の `M = 0`: 項の無い積 `ε` は定義により単位行列
      have hε : epsilon 0 = siteProd 0 (fun _ => pauliX) :=
        (siteProd_one 0).symm.trans (congrArg (siteProd 0) (funext fun i => i.elim0))
      rw [hε, ← siteProd_mul]
      have h : (fun _ : Fin 0 => pauliX) * (fun _ : Fin 0 => pauliX) = 1 := by
        funext i
        exact i.elim0
      rw [h, siteProd_one]
  | succ n =>
      calc
        epsilon (n + 1) * epsilon (n + 1) =
            siteProd (n + 1) (fun _ => pauliX) * siteProd (n + 1) (fun _ => pauliX) := by
              rw [global_spin_flip_kronecker_form]
        _ = siteProd (n + 1) ((fun _ : Fin (n + 1) => pauliX) * (fun _ => pauliX)) :=
          (siteProd_mul (n + 1) _ _).symm
        _ = siteProd (n + 1) (1 : Fin (n + 1) → Matrix (Fin 2) (Fin 2) ℂ) := by
          congr 1
          funext i
          exact pauliX_mul_pauliX
        _ = 1 := siteProd_one (n + 1)

end Ising2D
