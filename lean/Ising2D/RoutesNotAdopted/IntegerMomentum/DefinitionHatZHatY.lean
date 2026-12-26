/-
# `hat(Z)` と `hat(Y)` の二定義（離散フーリエ変換）

対応する人手の主張は、本文から参照用ノート `structured-latex/notes/integer_momentum_route_not_adopted.ts` へ
退避した次のものである（整数運動量の経路を本文から外したため）。本ファイルはその形式化の記録として残す。

* もと `transfer_matrix_010a_definition_hatZ_pm`（ラベル `def_hatZ_pm`）
* もと `transfer_matrix_010b_definition_hatY`（ラベル `def_hatY`）

本文の章 `eigenvalue_problem_minus_sector_diagonalization` は `hat(Z)^{(-)}` と `hat(Y)` だけを
`integerHatZ`・`integerHatY`（`EigenvalueProblem/MinusSectorDiagonalization/DefinitionIntegerMomentumFourier.lean`）として定義する。
本ファイルは `j = 1` の項の符号を引数に持つ `hat(Z)^{(±)}` の定義で、`(+)` の側は本文に無い。
本文に無い主張 `H1_H2_via_hatZ_hatY`（`ClaimH1H2ViaHatZHatY.lean`）と `why_008_applies_only_to_minus_sector`
（`ClaimWhyIntegerMomentumOnlyMinusSector.lean`）が使うので残す。

原文の定義（`ℳ := {-M, …, -1, 1, …, M}`、`μ ∈ ℳ`）:

  `hat(Z)_μ^{(±)} := ∑_{j=1}^{M} (∓1 if j = 1 else 1) Z_j exp(-√-1 · 2π j μ / M)`
  `hat(Y)_μ      := ∑_{j=1}^{M} Y_j exp(-√-1 · 2π j μ / M)`

すなわち `hat(Z)^{(-)}` は全 `j` で重み `+1` の一様和、`hat(Z)^{(+)}` は `j = 1` の項だけ
符号が反転する（`<recover_Z_Y_from_hatZ_hatY>` の冒頭でも「`hat(Z)^{(-)}` は uniform」と
明記されている）。

## 形式化の方針

* 添字 `μ` は `ℤ` のまま扱う（原文の `ℳ` は `ℤ` の部分集合であり、定義式自体は
  すべての `μ ∈ ℤ` で意味を持つ）。
* サイトの添字は Lean では `Fin M`（`0, …, M-1`）で、原文の `j` は `(j : ℕ) + 1`。
  したがって位相因子は `expPhase M (((j : ℕ) + 1) * μ)`、
  原文の「`j = 1` の項」は Lean の `(j : ℕ) = 0` の項である。
* `(±)` の符号は、原文の `∓1`（`j = 1` の係数）を引数 `η : ℂ` として持たせる
  （`hatZ M η μ`）。`hat(Z)^{(+)}` は `η = -1`、`hat(Z)^{(-)}` は `η = 1`。
  以降の反交換関係で本質的に効くのは `η^2 = 1` だけである。
-/
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.DefinitionExpPhase
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimAnticommutatorZY
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionIndexSetFromOneToN

namespace Ising2D

variable {M : ℕ}

/-- 原文の係数 `(∓1 if j = 1 else 1)`。`η` が原文の `∓1` にあたる。
Lean の添字は 0 始まりなので、原文の `j = 1` は `(j : ℕ) = 0`。 -/
def firstSign (η : ℂ) (j : Fin M) : ℂ := if (j : ℕ) = 0 then η else 1

@[simp]
theorem firstSign_of_val_eq_zero {η : ℂ} {j : Fin M} (h : (j : ℕ) = 0) :
    firstSign η j = η := by simp [firstSign, h]

@[simp]
theorem firstSign_of_val_ne_zero {η : ℂ} {j : Fin M} (h : (j : ℕ) ≠ 0) :
    firstSign η j = 1 := by simp [firstSign, h]

theorem firstSign_one (j : Fin M) : firstSign 1 j = 1 := by
  rw [firstSign]; split <;> rfl

/-- **原文の `hat(Z)_μ^{(±)}`**（`η` が原文の `∓1`、すなわち `j = 1` の項の係数）。 -/
noncomputable def hatZ (M : ℕ) (η : ℂ) (μ : ℤ) : TensorPow M :=
  ∑ j : Fin M, (firstSign η j * expPhase M (((j : ℕ) + 1 : ℤ) * μ)) • Z j

/-- **原文の `hat(Y)_μ`**。 -/
noncomputable def hatY (M : ℕ) (μ : ℤ) : TensorPow M :=
  ∑ j : Fin M, expPhase M (((j : ℕ) + 1 : ℤ) * μ) • Y j

/-- **人手本文の先頭項分離**（`<def_hatZ_pm>` の四段の等号鎖）:
`Fin M` の添字 `0` を本文の `j = 1` に対応させ、残りの添字では係数が `1` になることを示す。
本文の仮定 `M ∈ ℤ_{≥1}` は、Lean では `M ≠ 0` として受け取る。本文が課す
`μ ∈ {-M, …, -1, 1, …, M}` より広い `μ : ℤ` で成り立つため、その範囲への制限も含む。 -/
theorem hatZ_eq_first_add_rest (hM : M ≠ 0) (η : ℂ) (μ : ℤ) :
    let z : Fin M := ⟨0, Nat.pos_of_ne_zero hM⟩
    hatZ M η μ =
      (η * expPhase M μ) • Z z +
        ∑ j ∈ Finset.univ.erase z,
          expPhase M (((j : ℕ) + 1 : ℤ) * μ) • Z j := by
  let z : Fin M := ⟨0, Nat.pos_of_ne_zero hM⟩
  change (∑ j : Fin M,
    (firstSign η j * expPhase M (((j : ℕ) + 1 : ℤ) * μ)) • Z j) = _
  calc
    _ = (firstSign η z * expPhase M (((z : ℕ) + 1 : ℤ) * μ)) • Z z +
        ∑ j ∈ Finset.univ.erase z,
          (firstSign η j * expPhase M (((j : ℕ) + 1 : ℤ) * μ)) • Z j := by
      rw [← Finset.sum_erase_add Finset.univ
        (fun j : Fin M =>
          (firstSign η j * expPhase M (((j : ℕ) + 1 : ℤ) * μ)) • Z j)
        (Finset.mem_univ z)]
      abel
    _ = (η * expPhase M (((z : ℕ) + 1 : ℤ) * μ)) • Z z +
        ∑ j ∈ Finset.univ.erase z,
          (firstSign η j * expPhase M (((j : ℕ) + 1 : ℤ) * μ)) • Z j := by
      rw [show firstSign η z = η by simp [z, firstSign]]
    _ = (η * expPhase M μ) • Z z +
        ∑ j ∈ Finset.univ.erase z,
          (firstSign η j * expPhase M (((j : ℕ) + 1 : ℤ) * μ)) • Z j := by
      simp only [z, Nat.cast_zero, zero_add, one_mul]
    _ = (η * expPhase M μ) • Z z +
        ∑ j ∈ Finset.univ.erase z,
          (1 * expPhase M (((j : ℕ) + 1 : ℤ) * μ)) • Z j := by
      congr 1
      apply Finset.sum_congr rfl
      intro j hj
      have hj_ne_z : j ≠ z := (Finset.mem_erase.mp hj).1
      have hj_ne_zero : (j : ℕ) ≠ 0 := by
        intro hj0
        apply hj_ne_z
        apply Fin.ext
        simpa [z] using hj0
      rw [firstSign_of_val_ne_zero hj_ne_zero]
    _ = (η * expPhase M μ) • Z z +
        ∑ j ∈ Finset.univ.erase z,
          expPhase M (((j : ℕ) + 1 : ℤ) * μ) • Z j := by
      congr 1
      apply Finset.sum_congr rfl
      intro j _
      rw [one_mul]

/-- 原文の `hat(Z)_μ^{(+)}`（`j = 1` の係数が `-1`）。 -/
noncomputable abbrev hatZPlus (M : ℕ) (μ : ℤ) : TensorPow M := hatZ M (-1) μ

/-- 原文の `hat(Z)_μ^{(-)}`（全 `j` で係数 `+1`、すなわち一様和）。 -/
noncomputable abbrev hatZMinus (M : ℕ) (μ : ℤ) : TensorPow M := hatZ M 1 μ

theorem hatZPlus_def (M : ℕ) (μ : ℤ) : hatZPlus M μ = hatZ M (-1) μ := rfl

theorem hatZMinus_def (M : ℕ) (μ : ℤ) : hatZMinus M μ = hatZ M 1 μ := rfl

/-- **`hat(Z)^{(-)}` は一様和**（`<recover_Z_Y_from_hatZ_hatY>` 冒頭の注記）:
`hat(Z)_μ^{(-)} = ∑_{j=1}^M Z_j exp(-√-1 · 2π j μ / M)`。 -/
theorem hatZMinus_eq (M : ℕ) (μ : ℤ) :
    hatZMinus M μ = ∑ j : Fin M, expPhase M (((j : ℕ) + 1 : ℤ) * μ) • Z j := by
  rw [hatZMinus_def, hatZ]
  exact Finset.sum_congr rfl fun j _ => by rw [firstSign_one, one_mul]

/-- **`(+)` と `(-)` の差は `j = 1` の項の符号だけ**（原文の場合分けの意味を確認する形）:
`hat(Z)_μ^{(+)} = hat(Z)_μ^{(-)} - 2 exp(-√-1 · 2πμ/M) Z_1`。 -/
theorem hatZPlus_eq_hatZMinus_sub (hM : M ≠ 0) (μ : ℤ) :
    hatZPlus M μ =
      hatZMinus M μ - (2 * expPhase M μ) • Z (⟨0, Nat.pos_of_ne_zero hM⟩ : Fin M) := by
  set z : Fin M := ⟨0, Nat.pos_of_ne_zero hM⟩ with hz
  have hzval : (z : ℕ) = 0 := rfl
  have hsub : hatZMinus M μ - hatZPlus M μ = (2 * expPhase M μ) • Z z := by
    rw [hatZMinus_eq, hatZPlus_def, hatZ, ← Finset.sum_sub_distrib,
      Finset.sum_eq_single_of_mem z (Finset.mem_univ z)]
    · have h0 : (((z : ℕ) : ℤ) + 1) * μ = μ := by rw [hzval]; push_cast; ring
      rw [h0, firstSign_of_val_eq_zero hzval, ← sub_smul]
      congr 1
      ring
    · intro j _ hj
      have hjv : (j : ℕ) ≠ 0 := fun h => hj (Fin.val_injective (by rw [h, hzval]))
      rw [firstSign_of_val_ne_zero hjv, one_mul, sub_self]
  rw [eq_sub_iff_add_eq, ← hsub]
  abel

/-! ## 本文から退避した経路の記録の中だけで使う、サイトの添字の差の整除

本文の章の具体版は使わない。この記録（整数運動量の経路と、`ClaimsUnusedByChapterGoals/ClaimH1H2ViaCheckZY.lean`）の
`δ^M` で添字を一つに決める段だけが使うので、ここに置く。 -/

/-- `Fin M` の 2 元 `j, m` について、人手の添字 `finIndexToZZ M j, finIndexToZZ M m ∈ {1, …, M}` の差が `M` で割り切れることと `j = m` は同値である
（原文の「`|m - j| < M` だから `m ≡ j (mod M)` と `m = j` は同値」）。
`|m - j| < M` は全単射の補題 `finIndexToZZ_bijective_onto_index_set` の値の範囲 `1 ≤ finIndexToZZ M j ≤ ι_{ℕ→ℤ}(M)` から、
像が等しければサイトが等しいことは同じ補題の単射から出す。 -/
theorem dvd_sub_iff_eq {M : ℕ} (j m : Fin M) :
    ((M : ℤ) ∣ finIndexToZZ M j - finIndexToZZ M m) ↔ j = m := by
  constructor
  · intro h
    have hj := ((finIndexToZZ_bijective_onto_index_set M).2.1 j)
    have hm := ((finIndexToZZ_bijective_onto_index_set M).2.1 m)
    rw [inclusionNNtoZZ_eq_natCast] at hj hm
    have habs : |finIndexToZZ M j - finIndexToZZ M m| < (M : ℤ) := by
      rw [abs_lt]; constructor <;> omega
    have := Int.eq_zero_of_abs_lt_dvd h habs
    exact (finIndexToZZ_bijective_onto_index_set M).1 j m (by omega)
  · rintro rfl
    simp

end Ising2D
