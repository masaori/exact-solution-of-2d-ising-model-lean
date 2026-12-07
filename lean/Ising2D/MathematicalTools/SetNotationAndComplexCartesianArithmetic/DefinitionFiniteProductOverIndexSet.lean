/-
# 添字の集合 {1,…,m} の上の複素数・実数の有限積と Lean の `Fin m` の上の積（具体版）

正本: `structured-latex/content/000_calculation_formulae_20_29.ts`
（`calculation_formulae_definition_finite_product_of_complex_numbers`、ラベル **`def_finite_product_of_complex_numbers`**、
`calculation_formulae_definition_finite_product_of_real_numbers`、ラベル **`def_finite_product_of_real_numbers`**）

人手は `m ∈ ℤ_{≥1}` と添字の集合 `{1,…,m}` の上の族 `z_1,…,z_m` について、有限積を `m` についての帰納法で
`Π_{j=1}^{1} z_j := z_1`、`Π_{j=1}^{m+1} z_j := (Π_{j=1}^{m} z_j)·z_{m+1}` と定める（左から順に掛ける）。
複素数と実数の二つの定義は、掛ける集合が違うだけで同じ式である（実数の定義は複素数の定義と同じ帰納法であると本文が書く）。

Lean の具体版は積を mathlib の `Finset.prod`（有限集合 `Finset.univ : Finset (Fin m)` の上の積）で書く。
`Finset.prod` は多重集合の上の畳み込みとして定義され、本文の帰納法による定義とは定義が違うので、
有限和（`DefinitionFiniteSumOverIndexSet.lean`）と同じく、人手の添字と Lean の添字を写像 `finIndexToZZ` で対応させ、
`Fin m` の上の `Finset.prod` が本文の帰納の二つの式を満たすことを、掛ける集合ごとに補題一本で示す。二つの式は本文の定義を一意に定めるので、
`m ≥ 1` の積は本文の積と一致する。

- 一項の式: `Fin 1` の元 `l` の像が人手の添字 `1` なら、`Π_{j : Fin 1} z_j = z_l`。
- 帰納の式: `1 ≤ m` とする。`Fin (m+1)` の上の族 `z` と `Fin m` の上の族 `w` が、像の添字が等しい元で同じ値をとるとき、
  像が人手の添字 `ι_{ℕ→ℤ}(m+1)` である元 `l` について `Π_{j : Fin (m+1)} z_j = (Π_{i : Fin m} w_i)·z_l`。

人手の本文は積を定めるだけで、Lean の積との一致の主張を持たない。補題は Lean だけの段であり、
定義の一致を述べる補題なので、必要十分版は置かない。
-/
import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Data.Complex.Basic
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionIndexSetFromOneToN

namespace Ising2D

/-- **`def_finite_product_of_complex_numbers`**: `Fin m` の上の複素数の `Finset.prod` は、本文の複素数の有限積の帰納の二つの式を、
添字を写像 `finIndexToZZ` で人手の添字の集合 `{1,…,m}` へ送って満たす（Lean だけの段の補題。上の説明を見よ）。 -/
theorem finset_prod_fin_complex_eq_finite_product_of_complex_numbers :
    (∀ (z : Fin 1 → ℂ) (l : Fin 1), finIndexToZZ 1 l = 1 → ∏ j, z j = z l) ∧
      (∀ (m : ℕ), 1 ≤ m → ∀ (z : Fin (m + 1) → ℂ) (w : Fin m → ℂ),
        (∀ (i : Fin m) (j : Fin (m + 1)), finIndexToZZ m i = finIndexToZZ (m + 1) j → w i = z j) →
        ∀ (l : Fin (m + 1)), finIndexToZZ (m + 1) l = inclusionNNtoZZ (m + 1) →
          ∏ j, z j = (∏ i, w i) * z l) := by
  refine ⟨?_, ?_⟩
  · intro z l _
    rw [Fin.prod_univ_one, Subsingleton.elim l 0]
  · intro m _ z w hw l hl
    -- 像が `ι_{ℕ→ℤ}(m+1)` の元 `l` は `Fin (m+1)` の最後の元である
    have hlast : l = Fin.last m :=
      Fin.ext (by have h := (finIndexToZZ_eq_iff_val_add_one_eq (m + 1) l).1 hl; simp only [Fin.val_last]; omega)
    rw [Fin.prod_univ_castSucc, hlast]
    congr 1
    -- `Fin m` の元 `i` と、値を同じくする `Fin (m+1)` の元は同じ像を持つ（定義どおり）
    exact Finset.prod_congr rfl fun i _ => (hw i (Fin.castSucc i) rfl).symm

/-- **`def_finite_product_of_real_numbers`**: `Fin m` の上の実数の `Finset.prod` は、本文の実数の有限積の帰納の二つの式を、
添字を写像 `finIndexToZZ` で人手の添字の集合 `{1,…,m}` へ送って満たす（Lean だけの段の補題。上の説明を見よ）。 -/
theorem finset_prod_fin_real_eq_finite_product_of_real_numbers :
    (∀ (r : Fin 1 → ℝ) (l : Fin 1), finIndexToZZ 1 l = 1 → ∏ j, r j = r l) ∧
      (∀ (m : ℕ), 1 ≤ m → ∀ (r : Fin (m + 1) → ℝ) (w : Fin m → ℝ),
        (∀ (i : Fin m) (j : Fin (m + 1)), finIndexToZZ m i = finIndexToZZ (m + 1) j → w i = r j) →
        ∀ (l : Fin (m + 1)), finIndexToZZ (m + 1) l = inclusionNNtoZZ (m + 1) →
          ∏ j, r j = (∏ i, w i) * r l) := by
  refine ⟨?_, ?_⟩
  · intro r l _
    rw [Fin.prod_univ_one, Subsingleton.elim l 0]
  · intro m _ r w hw l hl
    -- 像が `ι_{ℕ→ℤ}(m+1)` の元 `l` は `Fin (m+1)` の最後の元である
    have hlast : l = Fin.last m :=
      Fin.ext (by have h := (finIndexToZZ_eq_iff_val_add_one_eq (m + 1) l).1 hl; simp only [Fin.val_last]; omega)
    rw [Fin.prod_univ_castSucc, hlast]
    congr 1
    -- `Fin m` の元 `i` と、値を同じくする `Fin (m+1)` の元は同じ像を持つ（定義どおり）
    exact Finset.prod_congr rfl fun i _ => (hw i (Fin.castSucc i) rfl).symm

end Ising2D
