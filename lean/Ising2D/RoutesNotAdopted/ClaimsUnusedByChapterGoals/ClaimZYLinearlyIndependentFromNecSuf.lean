/-
# `Z_m, Y_m` の線型独立性 — 具体版を必要十分版の特殊化として導出する

対応する人手証明（もと `structured-latex/content/thermodynamic_limit_column_limit_and_closed_form.ts` の
ブロック `transfer_matrix_002_claim_Z_Y_linearly_independent`、ラベル `Z_Y_linearly_independent`。2026-12-05 に参照用ノート
`structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ退避した）:
`parts/004_転送行列/001_claim_Z_mとY_mは線型独立.typ`

## このファイルの位置づけ（README のゴール設定 4 節「2 本立て」）

| | 定理 | 何を仮定しているか |
| --- | --- | --- |
| **具体版** | `Ising2D.ZY_coeffs_eq_zero`（`ClaimZYLinearlyIndependent.lean`） | `TensorPow M`（`2^M × 2^M` の複素行列）の `Z_m, Y_m` |
| **必要十分版** | `NecSuf.linearIndependent_of_clifford_necSuf`（`NecSuf/CliffordIndependence.lean`） | 任意の可換環 `S` 上の任意の環 `A` の族が Clifford 関係を満たすこと＋スカラーの忠実性＋`2` の非零因子性 |

本ファイルは、**具体版が必要十分版の特殊化にすぎないこと**を実際の導出として書く
（`ZY_linearIndependent_of_necSuf`）。特殊化で埋めるべき仮定は 2 つだけで、
どちらも複素行列に固有の事実である。

* `smul_one_faithful_tensorPow`: `s I = 0 → s = 0`。単位行列の対角成分を見るだけ
  （具体版の証明の最後の一行にあたる）。
* `2` が零因子でないこと: ℂ が体で `2 ≠ 0` であること。

これにより「線型独立性に効いているのは Clifford 関係だけで、
行列であること・テンソル冪であること・`Z, Y` の具体形は効いていない」ことが確認できる。
-/
import Ising2D.NecSuf.CliffordIndependence
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimZYLinearlyIndependent

namespace Ising2D

/-- 具体版の `pauliFamily_sum_eq_zero_coeffs`（人手 Step 1 の線型独立性）を mathlib の `LinearIndependent` の形で述べたもの。
具体版は mathlib の線型代数の一般論を直接使わないので、mathlib の形との一致はこの導出のファイルに置く。 -/
theorem pauliFamily_linearIndependent : LinearIndependent ℂ pauliFamily := by
  rw [Fintype.linearIndependent_iff]
  exact pauliFamily_sum_eq_zero_coeffs

variable {M : ℕ}

/-- 係数の零性を表す具体版を線型独立性の型へ読み替える。 -/
theorem linearIndependent_of_clifford {ι : Type*} [Fintype ι] [DecidableEq ι]
    (e : ι → TensorPow M) (h : ∀ a b, acomm (e a) (e b) =
      (if a = b then (2 : ℂ) else 0) • (1 : TensorPow M)) :
    LinearIndependent ℂ e := by
  rw [Fintype.linearIndependent_iff]
  exact clifford_coeffs_eq_zero e h

/-- 複素係数の和が零なら係数が零という具体版を、mathlib の線型独立性の型へ読み替える。 -/
theorem ZY_linearIndependent (M : ℕ) :
    LinearIndependent ℂ (ZY : Fin M ⊕ Fin M → TensorPow M) := by
  rw [Fintype.linearIndependent_iff]
  exact ZY_coeffs_eq_zero M

/-- 族の線型独立性から添字の単射性を得る。 -/
theorem ZY_injective (M : ℕ) : Function.Injective (ZY : Fin M ⊕ Fin M → TensorPow M) :=
  (ZY_linearIndependent M).injective

/-- 族の線型独立性を、その値の集合について述べた形にする。 -/
theorem ZYSet_linearIndepOn (M : ℕ) : LinearIndepOn ℂ id (ZYSet M) := by
  rw [ZYSet_eq_range]
  exact (ZY_linearIndependent M).linearIndepOn_id

/-- `TensorPow M` ではスカラーが忠実に入る: `s I = 0` なら `s = 0`。
（必要十分版の仮定 `hfaithful` を複素行列について埋める部分。） -/
theorem smul_one_faithful_tensorPow (s : ℂ) (h : s • (1 : TensorPow M) = 0) : s = 0 := by
  have hentry := congrArg (fun A : TensorPow M => A (default : Conf M) (default : Conf M)) h
  simpa only [Matrix.smul_apply, Matrix.one_apply_eq, smul_eq_mul, mul_one,
    Matrix.zero_apply] using hentry

/-- **具体版 `ZY_linearIndependent` を必要十分版の特殊化として導出した形**。

必要十分版 `NecSuf.linearIndependent_of_clifford_necSuf` に
`S := ℂ`, `A := TensorPow M`, `e := ZY`（`<anticommutator_of_Z_and_Y>` の 3 式をまとめた
Clifford 関係 `acomm_ZY`）を代入したものが、そのまま原文の主張になる。 -/
theorem ZY_linearIndependent_of_necSuf (M : ℕ) :
    LinearIndependent ℂ (ZY : Fin M ⊕ Fin M → TensorPow M) :=
  NecSuf.linearIndependent_of_clifford_necSuf ZY acomm_ZY
    (fun s hs => smul_one_faithful_tensorPow s hs)
    (fun s hs => by
      have : s * 2 = 0 := hs
      simpa using this)

end Ising2D
