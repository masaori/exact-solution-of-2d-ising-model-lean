/-
# 符号引数つきの射影子 `(I + ηε)/2` の性質（形式化の記録。人手の本文からは退避済み）

対応する人手の主張は、本文から参照用ノート `structured-latex/notes/minus_sector_not_adopted.ts` へ
退避した `(−)` セクターの議論（`partition_function_sector_decomposition` ほか）が使う
`P^{(-)}` の性質である。本ファイルは形式化の記録として残し、ビルドは通し続ける。
本文の主張の Lean は本ファイルに依存しない。

一般形 `epsProj M η := (1/2)(I + ηε)` の定義は
`PartitionFunction/ProjectionAndJordanWigner/ClaimEpsilonProjectors.lean` にある（`P^{(+)}` は `η = 1`）。

* `eta_smul_epsilon_sq`: `η² = 1` のとき `(ηε)² = I`
* `epsProj_sq`: 一般形の冪等性（`ClaimSectorReplacementOfV1.lean` の `sector_replacement_pow` が使う）
* `epsProj_add_epsProj_neg`: `P^{(+)} + P^{(-)} = I`
  （`ClaimPartitionFunctionSectorDecomposition.lean` の `trace_eq_sector_sum` が使う）
* `epsilon_mul_epsProj`・`epsProj_mulVec_mem`: 一般形の像は `ε` の固有値 `η` の固有空間に入る
  （`ClaimSectorReplacementOfV1.lean` が使う。本文の `P^{(+)}` の像の主張の具体版 `epsProjPlus_mulVec_mem` は、
  本文どおり冪等性 `epsProjPlus_sq` から示すので、これらを使わない）

必要十分版 `NecSuf/Projector.lean` の特殊化として導くのは
`ClaimEpsilonProjectorsOfGeneralSignFromNecSuf.lean`。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonProjectors

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- `ε (I + ηε)/2 = η (I + ηε)/2`（`η² = 1`）。 -/
theorem epsilon_mul_epsProj {η : ℂ} (hη : η * η = 1) :
    epsilon M * epsProj M η = η • epsProj M η := by
  rw [epsProj, mul_smul_comm, smul_comm η (1 / 2 : ℂ)]
  congr 1
  rw [mul_add, mul_one, mul_smul_comm, epsilon_sq, smul_add, smul_smul, hη, one_smul,
    add_comm]

/-- 一般形で `ε ((I + ηε)/2 x) = η ((I + ηε)/2 x)`（`η² = 1`）。 -/
theorem epsProj_mulVec_mem {η : ℂ} (hη : η * η = 1) (x : Conf M → ℂ) :
    epsilon M *ᵥ (epsProj M η *ᵥ x) = η • (epsProj M η *ᵥ x) := by
  rw [← mat_mult_associative_mulVec_tensorPow, epsilon_mul_epsProj hη, Matrix.smul_mulVec]

/-- `η² = 1` のとき `(η ε)² = I`。 -/
theorem eta_smul_epsilon_sq {η : ℂ} (hη : η * η = 1) :
    (η • epsilon M) * (η • epsilon M) = 1 := by
  rw [smul_mul_smul_comm, epsilon_sq, hη, one_smul]

/-- 一般形の冪等性（退避した `(−)` セクターの議論が使う）。 -/
theorem epsProj_sq {η : ℂ} (hη : η * η = 1) :
    epsProj M η * epsProj M η = epsProj M η := by
  rw [epsProj, smul_mul_smul_comm, mul_add, add_mul, add_mul, one_mul, one_mul, mul_one,
    eta_smul_epsilon_sq hη, add_comm (η • epsilon M) 1, ← two_smul ℂ (1 + η • epsilon M), smul_smul]
  norm_num

/-- 退避した `(−)` セクターの議論の記録: `P^{(+)} + P^{(-)} = I`。 -/
theorem epsProj_add_epsProj_neg (η : ℂ) :
    epsProj M η + epsProj M (-η) = 1 := by
  rw [epsProj, epsProj, ← smul_add, neg_smul, add_add_add_comm, add_neg_cancel, add_zero,
    ← two_smul ℂ (1 : TensorPow M), smul_smul]
  norm_num

end Ising2D
