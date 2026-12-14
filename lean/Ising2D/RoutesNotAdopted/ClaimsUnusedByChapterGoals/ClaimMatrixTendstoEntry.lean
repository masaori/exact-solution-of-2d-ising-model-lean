import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimExpOfDiagonalMatrix

namespace Ising2D

open Filter Topology

variable {ι : Type*}

/-- 行列の列の収束から、各成分の列の収束を得る。 -/
theorem matrix_tendsto_entry {f : ℕ → Matrix ι ι ℂ} {A : Matrix ι ι ℂ}
    (h : Tendsto f atTop (𝓝 A)) (k l : ι) :
    Tendsto (fun N => f N k l) atTop (𝓝 (A k l)) :=
  tendsto_pi_nhds.mp (tendsto_pi_nhds.mp h k) l

end Ising2D
