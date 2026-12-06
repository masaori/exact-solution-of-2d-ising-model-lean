/-
# 数の列の極限は一意（具体版、`K = ℝ`）

正本: `structured-latex/content/003_exp_linear_map.ts`
（`exp_linear_map_claim_scalar_limit_is_unique`、ラベル **`scalar_limit_is_unique`**）

人手は `K = ℝ` または `K = ℂ` の列 `(a_N)` について、`def_matrix_norm` の `K` の列の収束の意味で `a_N → a` かつ `a_N → a'` なら
`a = a'` を、1 行 1 列の行列 `[x]_K`（`def_one_by_one_matrix`）を通して行列の極限の一意性（`matrix_norm_triangle_inequality` (4)）へ
帰着させて示す。具体版の主張を使うのは章「行の極限と最大固有値」の `limit_of_log_Z_in_N_row`（`K = ℝ`）だけなので、`K = ℝ` の場合を置く。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `[x]_ℝ ∈ Mat(1,ℝ)`、`([x]_ℝ)_{11} := x`（`def_one_by_one_matrix`） | `oneByOneReal` |
| `[u]_ℝ − [v]_ℝ = [u − v]_ℝ` の 3 行（行列の差は成分ごと） | `oneByOneReal_sub` |
| `‖[w]_ℝ‖ = |w|` の 4 行（`def_matrix_norm` を `n = 1` で、和は 1 項、`def_one_by_one_matrix`、根号の値の一意性） | `norm_oneByOneReal` の `calc` の 4 段 |
| `b ∈ {a, a'}` について `‖[a_N]_ℝ − [b]_ℝ‖ = |a_N − b| → 0` の 3 行、すなわち `[a_N]_ℝ → [b]_ℝ` | `real_scalar_limit_is_unique` の `hconv` |
| `a = ([a]_ℝ)_{11} = ([a']_ℝ)_{11} = a'`（2 行目は `matrix_norm_triangle_inequality` (4) を `n = 1` で） | 同じ定理の `calc` の 3 段（行列の極限の一意性は `tendsto_nhds_unique`） |

行列のノルムは `DefinitionMatrixNorm.lean` と同じく mathlib の `Matrix.frobeniusNormedAddCommGroup` を局所的なインスタンスにして書く。
人手の `|·|` は実数の絶対値（Lean の `|·|`、`‖·‖` と `Real.norm_eq_abs` で一致する）。
`matrix_norm_triangle_inequality`・`sqrt_nonnegative_existence_uniqueness` は具体版を持たないので、mathlib の
`tendsto_nhds_unique`・`Real.sqrt_sq` を引く。
主張は列の極限の一意性だけで、主張に固有の構造は 1 行 1 列の行列の計算だけなので、必要十分版は置かない。
-/
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.DefinitionMatrixNorm
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Topology.Algebra.Module.FiniteDimension

namespace Ising2D

open Filter
open scoped Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup

/-- 人手 `def_one_by_one_matrix` の `[x]_ℝ ∈ Mat(1,ℝ)`（ただ 1 つの成分が `x`）。 -/
def oneByOneReal (x : ℝ) : Matrix (Fin 1) (Fin 1) ℝ := Matrix.of fun _ _ => x

/-- 人手 `scalar_limit_is_unique` の証明の 1 本目の鎖: `[u]_ℝ − [v]_ℝ = [u − v]_ℝ`（行列の差は成分ごと）。 -/
theorem oneByOneReal_sub (u v : ℝ) : oneByOneReal u - oneByOneReal v = oneByOneReal (u - v) := by
  ext i j
  rfl                                                 -- `([u]_ℝ − [v]_ℝ)_{11} = ([u]_ℝ)_{11} − ([v]_ℝ)_{11} = u − v`（`def_one_by_one_matrix`）

/-- 人手 `scalar_limit_is_unique` の証明の 2 本目の鎖: `‖[w]_ℝ‖ = |w|`。 -/
theorem norm_oneByOneReal (w : ℝ) : ‖oneByOneReal w‖ = |w| := by
  calc ‖oneByOneReal w‖
      = Real.sqrt (∑ i, ∑ j, ‖oneByOneReal w i j‖ ^ 2) := by
        rw [Matrix.frobenius_norm_def, Real.sqrt_eq_rpow]
        congr 1
        refine Finset.sum_congr rfl fun i _ => Finset.sum_congr rfl fun j _ => ?_
        exact Real.rpow_two _                         -- `def_matrix_norm` を `n = 1` で
    _ = Real.sqrt (‖oneByOneReal w 0 0‖ ^ 2) := by
        rw [Fin.sum_univ_one, Fin.sum_univ_one]       -- 和は `i = j = 1` の 1 項だけ
    _ = Real.sqrt (|w| ^ 2) := by
        rw [Real.norm_eq_abs]
        rfl                                           -- `def_one_by_one_matrix`
    _ = |w| := Real.sqrt_sq (abs_nonneg w)            -- `|w| ≥ 0` と根号の値の一意性（`sqrt_nonnegative_existence_uniqueness`）

/-- **人手 `scalar_limit_is_unique`**（`K = ℝ`）: 実数の列 `(a_N)` が `def_matrix_norm` の `ℝ` の列の収束の意味で
`a_N → b` かつ `a_N → b'` なら `b = b'`。 -/
theorem real_scalar_limit_is_unique {a : ℕ → ℝ} {b b' : ℝ}
    (h : Tendsto a atTop (𝓝 b)) (h' : Tendsto a atTop (𝓝 b')) : b = b' := by
  -- `c ∈ {b, b'}` について `‖[a_N]_ℝ − [c]_ℝ‖ = |a_N − c| → 0`、すなわち `[a_N]_ℝ → [c]_ℝ`
  have hconv : ∀ c : ℝ, Tendsto a atTop (𝓝 c) →
      Tendsto (fun N => oneByOneReal (a N)) atTop (𝓝 (oneByOneReal c)) := by
    intro c hc
    refine tendsto_iff_norm_sub_tendsto_zero.2 ?_
    have hrw : (fun N => ‖oneByOneReal (a N) - oneByOneReal c‖) = fun N => |a N - c| := by
      funext N
      rw [oneByOneReal_sub, norm_oneByOneReal]        -- 上の 2 本の鎖
    rw [hrw]
    have hc' := tendsto_iff_norm_sub_tendsto_zero.1 hc  -- 仮定 `a_N → c`（`def_matrix_norm` の `ℝ` の列の収束）
    simpa only [Real.norm_eq_abs] using hc'
  have hmat : oneByOneReal b = oneByOneReal b' :=
    tendsto_nhds_unique (hconv b h) (hconv b' h')     -- `matrix_norm_triangle_inequality` (4) を `n = 1` で
  calc b = oneByOneReal b 0 0 := rfl                  -- `def_one_by_one_matrix`
    _ = oneByOneReal b' 0 0 := by rw [hmat]           -- `[b]_ℝ = [b']_ℝ`
    _ = b' := rfl                                     -- `def_one_by_one_matrix`

end Ising2D
