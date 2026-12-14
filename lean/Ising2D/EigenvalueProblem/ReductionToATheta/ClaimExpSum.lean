/-
# 指数関数の和とクロネッカーのデルタの関係（`<exp_sum>`）

対応する人手証明:
`parts/004_転送行列/008_claim_指数関数の和とクロネッカーのデルタの関係.typ` (`<exp_sum>`)
および `parts/004_転送行列/007_definition_クロネッカーのデルタ_delta_M.typ`（`δ^M`）

原文の主張: `M ∈ ℕ`、`M ≥ 1`、`k ∈ ℤ` について

  `∑_{j=1}^{M} exp(2π√-1 j k / M) = M δ^M_{(k, 0)}`

## 形式化の方針

原文の `exp(-√-1 · 2π k / M)`（`<def_hatZ_pm>` と `<def_hatY>` の位相因子）は
`DefinitionExpPhase.lean` の中立な先行定義 `expPhase M k` を使う。
原文の `exp_sum` は `k ↦ -k` の読み替えで `expPhase` の和として述べられる
（両辺とも `k` と `-k` で同じ値なので、主張として同値）。

和の添字は人手が添字の集合 `{1, …, M}`（`def_index_set_from_one_to_n`）の元、Lean が `Fin M` の元である。
二つは別の集合なので、人手の `j` は Lean の `(j : Fin M)` の名前を付けた写像 `finIndexToZZ M` による像
`finIndexToZZ M j = ι_{ℕ→ℤ}(j.val) + 1_ℤ` である。本ファイルの和はこの写像を通して
`∑ j : Fin M, expPhase M (finIndexToZZ M j * k)` と書く（原文の `∑_{j=1}^{M}` と 1 対 1 に対応する）。

## 使う mathlib の道具

* `Complex.isPrimitiveRoot_exp M hM : IsPrimitiveRoot (exp (2π√-1/M)) M`
* `IsPrimitiveRoot.zpow_eq_one_iff_dvd`（`ζ^l = 1 ↔ M ∣ l`）── 原文 (a)(b) の場合分けの根拠
* `finite_geometric_sum_in_cc`（本文で帰納法により証明した複素数の等比和）
-/
import Mathlib.Algebra.BigOperators.Fin
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionExpPhase
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionIndexSetFromOneToN
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteGeometricSumInCC

namespace Ising2D

/-- 原文 `parts/004_転送行列/007_definition_クロネッカーのデルタ_delta_M.typ` の
`δ^M : ℤ × ℤ → ℂ`（`μ ≡ ν (mod M)` なら `1`、そうでなければ `0`）。

原文の `M ∈ ℕ`, `M ≥ 1` は本ファイルの `M : ℕ`, `hM : M ≠ 0` に直接対応する。

本文どおり整数添字のまま合同で定義する。`ClaimAnticommutatorZY.lean` の `Ising2D.deltaM` は、
Lean の添字 `Fin M` を名前を付けた写像 `finIndexToZZ` で人手の添字 `{1, …, M}` へ送ってこれに入れたものである。 -/
noncomputable def deltaMod (M : ℕ) (μ ν : ℤ) : ℂ := if (M : ℤ) ∣ (μ - ν) then 1 else 0

theorem deltaMod_self (M : ℕ) (μ : ℤ) : deltaMod M μ μ = 1 := by
  simp [deltaMod]

/-! ## `<exp_sum>` 本体 -/

/-- **`<exp_sum>` の形式化**:

  `∑_{j=1}^{M} exp(-√-1 · 2π j k / M) = M δ^M_{(k,0)}`

原文は `exp(+√-1 · 2π j k / M)` で述べているが、両辺とも `k` を `-k` に替えても不変なので
（`M ∣ k ⟺ M ∣ -k`）主張としては同じである。

証明も原文どおり (a) `M ∣ k` のとき各項が `1` で和が `M`、
(b) そうでないとき公比 `r = expPhase M k ≠ 1`、`r^M = 1` の等比和で `0`。 -/
theorem expPhase_sum {M : ℕ} (hM : M ≠ 0) (k : ℤ) :
    ∑ j : Fin M, expPhase M (finIndexToZZ M j * k) = (M : ℂ) * deltaMod M k 0 := by
  have hpow : ∀ j : Fin M,
      expPhase M (finIndexToZZ M j * k) = expPhase M k ^ ((j : ℕ) + 1) := by
    intro j
    -- 人手の添字 `finIndexToZZ M j = ι_{ℕ→ℤ}(j.val) + 1_ℤ` を、冪の指数の自然数 `j.val + 1` の像 `ι_{ℕ→ℤ}(j.val + 1_ℕ)` として書き直す
    -- （`inclusion_nn_to_zz` の再帰の式 `ι(k + 1_ℕ) := ι(k) + 1_ℤ` により定義どおり）
    have h : finIndexToZZ M j = inclusionNNtoZZ ((j : ℕ) + 1) := rfl
    -- Lean だけの段: `expPhase_natCast_mul` の指数は Lean の `Nat.cast` で書かれているので、像 `ι_{ℕ→ℤ}` をそれへ移す
    rw [h, inclusionNNtoZZ_eq_natCast, expPhase_natCast_mul]
  simp_rw [hpow]
  rw [deltaMod, sub_zero]
  by_cases hdvd : (M : ℤ) ∣ k
  · -- (a) `M ∣ k`: 各項が `1`
    rw [if_pos hdvd, mul_one, (expPhase_eq_one_iff hM k).2 hdvd]
    simp
  · -- (b) その他: 等比数列の和
    rw [if_neg hdvd, mul_zero]
    have hr1 : expPhase M k ≠ 1 := fun h => hdvd ((expPhase_eq_one_iff hM k).1 h)
    have hrM : expPhase M k ^ M = 1 := by
      rw [← expPhase_natCast_mul]
      exact (expPhase_eq_one_iff hM _).2 ⟨k, rfl⟩
    obtain ⟨n, hn⟩ := Nat.exists_eq_succ_of_ne_zero hM
    have hgeom : ∑ j : Fin M, expPhase M k ^ ((j : ℕ) + 1) =
        expPhase M k * (1 - expPhase M k ^ M) / (1 - expPhase M k) := by
      rw [Fin.sum_univ_eq_sum_range (fun j => expPhase M k ^ (j + 1)) M]
      have h := finite_geometric_sum_in_cc (expPhase M k) hr1 n
      rw [← Nat.succ_eq_add_one, ← hn] at h
      exact h
    rw [hgeom, hrM, sub_self, mul_zero, zero_div]

end Ising2D
