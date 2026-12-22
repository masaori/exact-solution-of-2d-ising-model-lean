/-
# `sin` の定義（具体版）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calc_formulae_014c_definition_sin`、ラベル **`def_sin`**）

人手は `arcsin_is_bijection` の全単射の項により、`θ ∈ [-π/2, π/2]` について `arcsin(y) = θ` を満たす `y ∈ [-1,1]` が
ただ一つ存在することを引き、その `y` を `sin(θ)` と定める（`sin : [-π/2, π/2] → [-1,1]`）。
Lean では人手の `sin` を mathlib の `Real.sin`（指数関数の級数から定めた関数）で、人手の `arcsin` を `Real.arcsin`
（`DefinitionArcsin.lean`）で読む。`Real.sin` はこの条件から定めたものではないので、`θ ∈ [-π/2, π/2]` のとき `Real.sin θ` が
定義の条件 `y ∈ [-1,1] ∧ arcsin(y) = θ` を満たすことを補題一本 `real_sin_mem_and_arcsin_sin` で述べる。
条件を満たす `y` はただ一つ（`arcsin_is_bijection` の全単射の項）なので、`θ ∈ [-π/2, π/2]` の `Real.sin θ` は人手の `sin(θ)` に等しい。
人手の証明が `def_sin` の `-1 ≤ sin θ ≤ 1`・`arcsin(sin θ) = θ` を引く行は、具体版ではこの補題の成分を引く。
条件を満たす `y` がただ一つであることはこの補題に入れない（それは `arcsin_is_bijection` の中身である）。
人手の `sin` の定義域は `[-π/2, π/2]` で、`Real.sin` のその外での値は人手の `sin` に対応しない。

定義であり、主張に固有の構造は定義の条件だけなので、必要十分版は置かない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Inverse

namespace Ising2D

/-- **`def_sin`**: `θ ∈ [-π/2, π/2]` なら、`y := sin θ` は `y ∈ [-1,1]` と `arcsin(y) = θ` を満たす。 -/
theorem real_sin_mem_and_arcsin_sin (θ : ℝ) (h1 : -(Real.pi / 2) ≤ θ) (h2 : θ ≤ Real.pi / 2) :
    Real.sin θ ∈ Set.Icc (-1 : ℝ) 1 ∧ Real.arcsin (Real.sin θ) = θ :=
  ⟨⟨Real.neg_one_le_sin θ, Real.sin_le_one θ⟩, Real.arcsin_sin h1 h2⟩

end Ising2D
