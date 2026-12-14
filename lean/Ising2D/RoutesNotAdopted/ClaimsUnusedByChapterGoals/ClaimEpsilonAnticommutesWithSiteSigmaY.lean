/-
# `ε` と `σ_k^y` は反可換（形式化の記録。人手の本文からは退避済み）

対応する人手の主張は、2026-12-07 に本文 `structured-latex/content/partition_function_projection_and_jordan_wigner.ts` から
参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ主張と証明ごと退避した
（もとのブロック `projection_claim_epsilon_anticommutes_with_site_sigma_y`、ラベル `epsilon_anticommutes_with_site_sigma_y`）。
本文のどのブロックの主張と証明からも引かれず、具体版が最終定理に繋がらなかったためである。
このファイルは形式化の記録として残す（ビルドは通し続ける）。

人手の証明（`global_spin_flip_kronecker_form` と `def_site_pauli_matrices` によるクロネッカー積の表示、
第 `k` 因子だけが反可換、`tensor_anticommutation_from_single_site`）は、同じ章の `σ^z` の場合
`Ising2D.epsilon_anticomm_sigmaZ` と同じ形で、補助補題 `Ising2D.epsilon_anticomm_sum_of_single_site`
（`PartitionFunction/ProjectionAndJordanWigner/ClaimEpsilonCommutes.lean`）から和が零になることを得る。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonCommutes

namespace Ising2D

variable {M : ℕ}

/-- 退避した人手の主張 `epsilon_anticommutes_with_site_sigma_y` の記録: `ε σ^y_k = -σ^y_k ε`。 -/
theorem epsilon_anticomm_sigmaY (k : Fin M) :
    epsilon M * sigmaY k = -(sigmaY k * epsilon M) := by
  apply eq_neg_of_add_eq_zero_tensorPow
  rw [sigmaY, siteOp_apply]
  refine epsilon_anticomm_sum_of_single_site _ k ?_ ?_
  · simp only [Function.update_self]
    exact pauliY_mul_pauliX
  · intro i hi
    simp [Function.update_of_ne hi]

end Ising2D
