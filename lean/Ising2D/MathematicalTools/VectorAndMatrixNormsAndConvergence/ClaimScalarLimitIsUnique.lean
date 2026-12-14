/-
# 数の列の極限は一意（具体版、`K = ℝ`）

正本: `structured-latex/content/003_exp_linear_map.ts`
（`exp_linear_map_claim_scalar_limit_is_unique`、ラベル **`scalar_limit_is_unique`**）

人手は `K = ℝ` または `K = ℂ` の列 `(a_N)` について、`def_matrix_norm` の `K` の列の収束の意味で `a_N → a` かつ `a_N → a'` なら
`a = a'` を、1 行 1 列の行列 `[x]_K`（`def_one_by_one_matrix`）を通して行列の極限の一意性（`matrix_norm_triangle_inequality` (4)）へ
帰着させて示す。`K = ℝ` の場合（章「行の極限と最大固有値」の `limit_of_log_Z_in_N_row` が使う）を `real_scalar_limit_is_unique`、
`K = ℂ` の場合（`exp_of_diagonal_matrix` と `two_by_two_transfer_identity` が使う）を `complex_scalar_limit_is_unique` に置く。
二つの証明は同じ手順で、1 行 1 列の行列 `[x]_K` の `K` だけが違う。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `[x]_ℝ ∈ Mat(1,ℝ)`、`([x]_ℝ)_{11} := x`（`def_one_by_one_matrix`） | `oneByOneReal` |
| `[u]_ℝ − [v]_ℝ = [u − v]_ℝ` の 3 行（行列の差は成分ごと） | `oneByOneReal_sub` |
| `‖[w]_ℝ‖ = |w|` の 4 行（`def_matrix_norm` を `n = 1` で、和は 1 項、`def_one_by_one_matrix`、根号の値の一意性） | `norm_oneByOneReal` の `calc` の 4 段 |
| `K = ℂ` の同じ 3 行・4 行・`calc` | `oneByOneComplex`・`oneByOneComplex_sub`・`norm_oneByOneComplex`・`complex_scalar_limit_is_unique` |
| `b ∈ {a, a'}` について `‖[a_N]_ℝ − [b]_ℝ‖ = |a_N − b| → 0` の 3 行、すなわち `[a_N]_ℝ → [b]_ℝ` | `real_scalar_limit_is_unique` の `hconv` |
| `a = ([a]_ℝ)_{11} = ([a']_ℝ)_{11} = a'`（2 行目は `matrix_norm_triangle_inequality` (4) を `n = 1` で） | 同じ定理の `calc` の 3 段（行列の極限の一意性は `tendsto_nhds_unique`） |

行列のノルムは `DefinitionMatrixNorm.lean` と同じく mathlib の `Matrix.frobeniusNormedAddCommGroup` を局所的なインスタンスにして書く。
人手の `|·|` は `K = ℝ` では実数の絶対値（Lean の `|·|`、`‖·‖` と `Real.norm_eq_abs` で一致する）、`K = ℂ` では
`def_abs_arg` の絶対値（Lean の `‖·‖`）である。
`matrix_norm_triangle_inequality`・`sqrt_nonnegative_existence_uniqueness` は、それぞれの具体版
`matrix_limit_unique`・`sqrt_nonnegative_existence_uniqueness` を引く。
主張は列の極限の一意性だけで、主張に固有の構造は 1 行 1 列の行列の計算だけなので、必要十分版は置かない。
-/
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.DefinitionMatrixNorm
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSqrtNonnegativeExistenceUniqueness
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Topology.Algebra.Module.FiniteDimension
import Mathlib.Analysis.Complex.Basic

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
    _ = |w| := (sqrt_nonnegative_existence_uniqueness _ (sq_nonneg _)).unique
        (real_sqrt_nonneg_and_sq _ (sq_nonneg _)) ⟨abs_nonneg w, rfl⟩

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
    matrix_limit_unique _ _ _
      (tendsto_iff_norm_sub_tendsto_zero.mp (hconv b h))
      (tendsto_iff_norm_sub_tendsto_zero.mp (hconv b' h'))
  calc b = oneByOneReal b 0 0 := rfl                  -- `def_one_by_one_matrix`
    _ = oneByOneReal b' 0 0 := by rw [hmat]           -- `[b]_ℝ = [b']_ℝ`
    _ = b' := rfl                                     -- `def_one_by_one_matrix`

/-- 人手 `def_one_by_one_matrix` の `[x]_ℂ ∈ Mat(1,ℂ)`（ただ 1 つの成分が `x`）。 -/
def oneByOneComplex (x : ℂ) : Matrix (Fin 1) (Fin 1) ℂ := Matrix.of fun _ _ => x

/-- 人手 `scalar_limit_is_unique` の証明の 1 本目の鎖を `K = ℂ` で: `[u]_ℂ − [v]_ℂ = [u − v]_ℂ`（行列の差は成分ごと）。 -/
theorem oneByOneComplex_sub (u v : ℂ) :
    oneByOneComplex u - oneByOneComplex v = oneByOneComplex (u - v) := by
  ext i j
  rfl                                                 -- `([u]_ℂ − [v]_ℂ)_{11} = ([u]_ℂ)_{11} − ([v]_ℂ)_{11} = u − v`（`def_one_by_one_matrix`）

/-- 人手 `scalar_limit_is_unique` の証明の 2 本目の鎖を `K = ℂ` で: `‖[w]_ℂ‖ = |w|`。 -/
theorem norm_oneByOneComplex (w : ℂ) : ‖oneByOneComplex w‖ = ‖w‖ := by
  calc ‖oneByOneComplex w‖
      = Real.sqrt (∑ i, ∑ j, ‖oneByOneComplex w i j‖ ^ 2) := by
        rw [Matrix.frobenius_norm_def, Real.sqrt_eq_rpow]
        congr 1
        refine Finset.sum_congr rfl fun i _ => Finset.sum_congr rfl fun j _ => ?_
        exact Real.rpow_two _                         -- `def_matrix_norm` を `n = 1` で
    _ = Real.sqrt (‖oneByOneComplex w 0 0‖ ^ 2) := by
        rw [Fin.sum_univ_one, Fin.sum_univ_one]       -- 和は `i = j = 1` の 1 項だけ
    _ = Real.sqrt (‖w‖ ^ 2) := rfl                    -- `def_one_by_one_matrix`
    _ = ‖w‖ := (sqrt_nonnegative_existence_uniqueness _ (sq_nonneg _)).unique
        (real_sqrt_nonneg_and_sq _ (sq_nonneg _)) ⟨norm_nonneg w, rfl⟩

/-- **人手 `scalar_limit_is_unique`**（`K = ℂ`）: 複素数の列 `(a_N)` が `def_matrix_norm` の `ℂ` の列の収束の意味で
`a_N → b` かつ `a_N → b'` なら `b = b'`。 -/
theorem complex_scalar_limit_is_unique {a : ℕ → ℂ} {b b' : ℂ}
    (h : Tendsto a atTop (𝓝 b)) (h' : Tendsto a atTop (𝓝 b')) : b = b' := by
  -- `c ∈ {b, b'}` について `‖[a_N]_ℂ − [c]_ℂ‖ = |a_N − c| → 0`、すなわち `[a_N]_ℂ → [c]_ℂ`
  have hconv : ∀ c : ℂ, Tendsto a atTop (𝓝 c) →
      Tendsto (fun N => oneByOneComplex (a N)) atTop (𝓝 (oneByOneComplex c)) := by
    intro c hc
    refine tendsto_iff_norm_sub_tendsto_zero.2 ?_
    have hrw : (fun N => ‖oneByOneComplex (a N) - oneByOneComplex c‖) = fun N => ‖a N - c‖ := by
      funext N
      rw [oneByOneComplex_sub, norm_oneByOneComplex]  -- 上の 2 本の鎖
    rw [hrw]
    exact tendsto_iff_norm_sub_tendsto_zero.1 hc      -- 仮定 `a_N → c`（`def_matrix_norm` の `ℂ` の列の収束）
  have hmat : oneByOneComplex b = oneByOneComplex b' :=
    matrix_limit_unique _ _ _
      (tendsto_iff_norm_sub_tendsto_zero.mp (hconv b h))
      (tendsto_iff_norm_sub_tendsto_zero.mp (hconv b' h'))
  calc b = oneByOneComplex b 0 0 := rfl               -- `def_one_by_one_matrix`
    _ = oneByOneComplex b' 0 0 := by rw [hmat]        -- `[b]_ℂ = [b']_ℂ`
    _ = b' := rfl                                     -- `def_one_by_one_matrix`

end Ising2D
