import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.TheoremOnsagerUnconditional

namespace Ising2D

open Matrix Filter
open scoped Topology

/-- 参照用: **人手 `def_sector_rayleigh_sup` の `c_+(M_col)`**（本文の `W_ℝ`（`def_W_real`）と `ε_ℝ`（`def_epsilon_real`）についての上限）:
`c_+(M_col) := sup{x^⊤W_ℝx | x ∈ ℝ^{2^{M_col}}, ε_ℝx = x, ‖x‖ = 1}`。本文の定義は、`2_ℤ^{M_col} ∈ ℤ_{≥1}` を定義の中で
`power_of_two_in_integers_is_at_least_one` で満たす。Lean でも前提 `hd` を `card_conf_is_at_least_one` で定義の中で満たすので、
`c_+(M_col)` を使う主張は前提を引かない。 -/
noncomputable def physicalEvenSectorRayleighSup (M : ℕ) (K1 K2 : ℝ) : ℝ :=
  evenSectorRayleighSup (card_conf_is_at_least_one M) (physicalSymTransferR M K1 K2) (epsilonR M)

/-- 参照用: 2 重極限が Onsager の表式に等しいこと
（`onsager_exact_solution_unconditional`）と、以前添えていた文「`c_+(M_col) = Λ^{(1/2)}_{M_col}` は
`c_plus_equals_Lambda_half_integer` で証明された」（`c_plus_eq_LambdaM_half_physical`）。 -/
theorem onsager_exact_solution_with_c_plus_value (P : IsingParam) :
    (∀ m : ℕ, 2 ≤ m → physicalEvenSectorRayleighSup m P.K1 P.K2 = LambdaM P (1 / 2) m)
      ∧ (∀ m : ℕ, 2 ≤ m →
          Tendsto (fun N : ℕ => 1 / ((m : ℝ) * N) * Real.log (partitionFunction N m P.K1 P.K2))
            atTop (𝓝 (1 / (m : ℝ) * Real.log (physicalRayleighSup m P.K1 P.K2))))
      ∧ Tendsto (fun m : ℕ => 1 / (m : ℝ) * Real.log (physicalRayleighSup m P.K1 P.K2))
          atTop
          (𝓝 (1 / 2 * Real.log (2 * Real.sinh (2 * P.K2))
            + 1 / (4 * Real.pi) * ∫ θ in (0 : ℝ)..(2 * Real.pi), gammaFn P θ)) :=
  -- 参照用の付記: `c_+(M_col) = Λ^{(1/2)}_{M_col}`（`c_plus_equals_Lambda_half_integer`）
  ⟨fun _ hm => c_plus_eq_LambdaM_half_physical P hm,
  -- 主張の 2 重極限
    onsager_exact_solution_unconditional P⟩

end Ising2D
