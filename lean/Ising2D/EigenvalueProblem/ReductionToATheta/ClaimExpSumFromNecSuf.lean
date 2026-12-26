/-
# 指数和の負の虚指数版を必要十分版から導出する

対応する人手証明:
`parts/004_転送行列/008_claim_指数関数の和とクロネッカーのデルタの関係.typ` (`<exp_sum>`)

人手本文の `M ∈ ℕ`, `M ≥ 1` は本ファイルの `M : ℕ`, `hM : M ≠ 0` に直接対応する。

## このファイルの位置づけ（README のゴール設定 4 節「2 本立て」）

| | 定理 | 何を仮定しているか |
| --- | --- | --- |
| **本文と対応する具体版** | `Ising2D.expPhasePositive_sum`（`ClaimExpSum.lean`） | 複素指数関数 `exp(+2π√-1 k/M)` |
| **符号反転で得る補助** | `Ising2D.expPhase_sum`（`ClaimExpPhaseAuxiliary.lean`） | 複素指数関数 `exp(-2π√-1 k/M)` |
| **必要十分版** | `NecSuf.sum_zpow_primitiveRoot`（`NecSuf/RootOfUnitySum.lean`） | 任意の体 `K` と、その中の 1 の原始 `M` 乗根 `ζ` |

本ファイルは、負の虚指数版を必要十分版の特殊化として導出する
（`expPhase_sum_of_necSuf`）。特殊化で埋めるべきなのは

* `zetaM M := exp(2π√-1/M)` が 1 の原始 `M` 乗根であること（`isPrimitiveRoot_zetaM`、
  mathlib の `Complex.isPrimitiveRoot_exp`）
* 原文の位相因子が `zetaM M` の整数べきであること（`expPhase_eq_zetaM_zpow`）

の 2 点だけである。この導出は、本文と対応する正の虚指数版の証明とは別に、
負の虚指数版に必要な性質を示す。
-/
import Ising2D.NecSuf.RootOfUnitySum
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExpSum
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimExpPhaseAuxiliary

namespace Ising2D

/-- 原文の位相因子の底 `exp(2π√-1/M)`（`expPhase M k = zetaM M ^ (-k)`）。 -/
noncomputable def zetaM (M : ℕ) : ℂ := Complex.exp (2 * (Real.pi : ℂ) * Complex.I / (M : ℂ))

theorem isPrimitiveRoot_zetaM {M : ℕ} (hM : M ≠ 0) : IsPrimitiveRoot (zetaM M) M :=
  Complex.isPrimitiveRoot_exp M hM

/-- 原文の位相因子は `zetaM M` の整数べき: `exp(-2π√-1 k/M) = zetaM M ^ (-k)`。 -/
theorem expPhase_eq_zetaM_zpow (M : ℕ) (k : ℤ) : expPhase M k = zetaM M ^ (-k) :=
  expPhase_eq_zpow M k

/-- 原文の位相因子を、添字の符号を反転した形の整数べきで書く（必要十分版へ渡す形）。 -/
theorem expPhase_eq_zetaM_zpow_neg (M : ℕ) (a k : ℤ) :
    expPhase M (a * k) = zetaM M ^ (a * (-k)) := by
  rw [expPhase_eq_zetaM_zpow]
  congr 1
  ring

/-- **具体版 `expPhase_sum` を必要十分版の特殊化として導出した形**。

必要十分版 `NecSuf.sum_zpow_primitiveRoot` に `K := ℂ`, `ζ := zetaM M`, `k := -k` を代入し、
`M ∣ -k ⟺ M ∣ k` で整理すると、原文 `exp_sum` の主張がそのまま出る。 -/
theorem expPhase_sum_of_necSuf {M : ℕ} (hM : M ≠ 0) (k : ℤ) :
    ∑ j : Fin M, expPhase M (finIndexToZZ M j * k) = (M : ℂ) * deltaMod M k 0 := by
  -- 人手の添字 `finIndexToZZ M j` を、必要十分版の和の添字 `j.val + 1` へ戻す
  have hrw : ∀ j : Fin M, expPhase M (finIndexToZZ M j * k)
      = zetaM M ^ ((((j : ℕ) : ℤ) + 1) * (-k)) := fun j => by
    rw [finIndexToZZ, inclusionNNtoZZ_eq_natCast]
    exact expPhase_eq_zetaM_zpow_neg M (((j : ℕ) : ℤ) + 1) k
  rw [Finset.sum_congr rfl fun j _ => hrw j,
    NecSuf.sum_zpow_primitiveRoot hM (isPrimitiveRoot_zetaM hM) (-k), deltaMod, sub_zero]
  congr 1
  simp only [dvd_neg]

end Ising2D
