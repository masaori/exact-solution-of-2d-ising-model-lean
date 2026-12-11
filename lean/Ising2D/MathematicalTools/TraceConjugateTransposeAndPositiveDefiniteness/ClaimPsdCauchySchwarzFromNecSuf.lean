/-
# 半正定値双線型形式の Cauchy–Schwarz の不等式（必要十分版からの導出）

具体版: `ClaimPsdCauchySchwarz.lean` の `Ising2D.psd_cauchy_schwarz`（人手 `psd_cauchy_schwarz`）。
必要十分版: `Ising2D.NecSuf.psd_cauchy_schwarz`（`Ising2D/NecSuf/PsdCauchySchwarz.lean`）。

`psd_cauchy_schwarz_of_necSuf` は、必要十分版の双線型形式を実行列 `P` の定める `matBilin P` にし、対称性の仮定に
具体版 `real_bilinear_value_of_symmetric_matrix_is_symmetric` を渡して、具体版と同じ主張を得たものである。
具体版が必要十分版の特殊化として得られることの記録で、具体版の証明にも通しの証明にも使わない。
-/
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimPsdCauchySchwarz
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.RealMatrixBilinearFormAndNormFromNecSuf

set_option linter.unusedSectionVars false

namespace Ising2D

open Matrix

variable {n : Type*} [Fintype n] [DecidableEq n]

/-- 具体版 `psd_cauchy_schwarz` を、必要十分版 `NecSuf.psd_cauchy_schwarz` の `matBilin P` への特殊化として得る。 -/
theorem psd_cauchy_schwarz_of_necSuf {hn : 1 ≤ Fintype.card n} {P : Matrix n n ℝ} (hP : RealMatrixIsSymmetric hn P)
    (hpsd : ∀ x : n → ℝ, 0 ≤ x ⬝ᵥ P *ᵥ x) (x y : n → ℝ) :
    (y ⬝ᵥ P *ᵥ x) ^ 2 ≤ (x ⬝ᵥ P *ᵥ x) * (y ⬝ᵥ P *ᵥ y) := by
  have h := NecSuf.psd_cauchy_schwarz (matBilin P)
    (fun u v => real_bilinear_value_of_symmetric_matrix_is_symmetric P hP u v)
    (fun u => hpsd u) x y
  exact h

end Ising2D
