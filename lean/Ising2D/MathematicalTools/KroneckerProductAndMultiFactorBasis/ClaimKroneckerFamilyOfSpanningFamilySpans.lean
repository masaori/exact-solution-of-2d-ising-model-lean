/-
# 張る族のクロネッカー積の族は全体を張る

対応する人手証明:
`structured-latex/content/002_linear_space_general.ts` の `kronecker_family_of_spanning_family_spans`

人手の `b_1, …, b_4` は Lean の `b : Fin 4 → Mat(2, ℂ)`（添字は `0, …, 3`）、人手の `𝒫 = {1,2,3,4}^M` の元
`π(q) = (a_1, …, a_M)` は Lean の `π q : Fin M → Fin 4` である。本文の `F_q` は `kroneckerFamilyOfFourMatrices` とする。
有限和では `p : Fin M → Fin 4` を直接添字とし、`kroneckerFamily_eq_numbered` で `p = π(q)` の並べ替えを示す。
人手のサイト `k`（`1 ≤ k ≤ M`）は Lean の `k - 1`（0 始まり）である。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `F_q := b_{π(q)_1} ⊠ ⋯ ⊠ b_{π(q)_M}`（`M ≥ 1`） | `kroneckerFamilyOfFourMatrices hM b π q` |
| `𝒮 := {Σ_q d_q F_q}` | `kroneckerFamilyCombinations b` |
| Step 1（`𝒮` は ℂ-線型結合について閉じる。5 行の鎖） | `linComb_mem_kroneckerFamilyCombinations`（`calc` の 5 段） |
| Step 2 の `kronecker_multilinear`（`j → s+1, r → 4, B_a → b_a`） | `siteProd_update_sum_smul`（`ClaimKroneckerMultilinear.lean` の具体版） |
| Step 2（`C(s)` の帰納法。`s = 0` の 5 行の鎖と一段の 2 行の鎖） | `siteProd_mem_kroneckerFamilyCombinations` |
| Step 3（`tensor_basis` (1) の展開、`C(M)`、Step 1 で結ぶ） | `kronecker_family_of_spanning_family_spans_numbered` |

Step 3 の `tensor_basis` (1) の展開 `X = Σ_t κ_t E_{I_t,J_t}` は、`tensor_basis` の具体版 `tensor_basis` の (1) の存在の側で引く。
人手は全単射で `𝓘_M × 𝓘_M` の元を並べるが、Lean は組 `(I, J)` を添字とする和で書く。

必要十分版は `Ising2D/NecSuf/MultilinearImageOfSpanningFamilySpans.lean`、
具体版をその特殊化として得る導出は `ClaimKroneckerFamilyOfSpanningFamilySpansFromNecSuf.lean`。
-/
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimKroneckerMultilinear
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.TheoremTensorBasis
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteDoubleSumOfMatricesInterchange
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesWithSingleNonzeroTerm
import Mathlib.Data.Fintype.EquivFin

namespace Ising2D

variable {M : ℕ}

private theorem sum_smul_tensorPow_fintype {ι : Type*} [Fintype ι] (c : ℂ)
    (X : ι → TensorPow M) : ∑ i, c • X i = c • ∑ i, X i := by
  classical
  by_cases h : Fintype.card ι = 0
  · have : IsEmpty ι := Fintype.card_eq_zero_iff.mp h
    simp
  · let r := Fintype.card ι - 1
    have hr : Fintype.card ι = r + 1 := by
      dsimp [r]
      omega
    let e : ι ≃ Fin (r + 1) := Fintype.equivFinOfCardEq hr
    calc
      ∑ i, c • X i = ∑ j, c • X (e.symm j) := (Equiv.sum_comp e.symm _).symm
      _ = c • ∑ j, X (e.symm j) := finite_sum_smul_tensorPow c r _
      _ = c • ∑ i, X i := congrArg (c • ·) (Equiv.sum_comp e.symm _)

private theorem sum_smul_one_tensorPow_fintype {ι : Type*} [Fintype ι]
    (c : ι → ℂ) (A : TensorPow M) : ∑ i, c i • A = (∑ i, c i) • A := by
  classical
  by_cases h : Fintype.card ι = 0
  · have : IsEmpty ι := Fintype.card_eq_zero_iff.mp h
    simp
  · let r := Fintype.card ι - 1
    have hr : Fintype.card ι = r + 1 := by
      dsimp [r]
      omega
    let e : ι ≃ Fin (r + 1) := Fintype.equivFinOfCardEq hr
    calc
      ∑ i, c i • A = ∑ j, c (e.symm j) • A := (Equiv.sum_comp e.symm _).symm
      _ = (∑ j, c (e.symm j)) • A := finite_sum_smul_one_tensorPow r _ A
      _ = (∑ i, c i) • A := congrArg (· • A) (Equiv.sum_comp e.symm _)

/-- 人手の `F_q := b_{π(q)_1} ⊠ ⋯ ⊠ b_{π(q)_M}`（`p` は人手の `π(q)`）。 -/
noncomputable def kroneckerFamily (b : Fin 4 → Matrix (Fin 2) (Fin 2) ℂ) (p : Fin M → Fin 4) :
    TensorPow M :=
  siteProd M (fun k => b (p k))

/-- **`def_kronecker_family_of_four_matrices`**: `M ≥ 1` と全単射
`π : {1,…,4^M} ≃ {1,2,3,4}^M` についての `F_q`。 -/
noncomputable def kroneckerFamilyOfFourMatrices (_hM : 1 ≤ M)
    (b : Fin 4 → Matrix (Fin 2) (Fin 2) ℂ)
    (π : Fin (4 ^ M) ≃ (Fin M → Fin 4)) (q : Fin (4 ^ M)) : TensorPow M :=
  siteProd M (fun k => b (π q k))

/-- 有限和で使う組による添字づけは、`F_q` を全単射 `π` で並べ替えたもの。 -/
theorem kroneckerFamily_eq_numbered (hM : 1 ≤ M)
    (b : Fin 4 → Matrix (Fin 2) (Fin 2) ℂ)
    (π : Fin (4 ^ M) ≃ (Fin M → Fin 4)) (p : Fin M → Fin 4) :
    kroneckerFamily b p = kroneckerFamilyOfFourMatrices hM b π (π.symm p) := by
  simp [kroneckerFamily, kroneckerFamilyOfFourMatrices]

/-- 本文の `𝒮 = {Σ_q d_q F_q}`。 -/
def kroneckerFamilyNumberedCombinations (hM : 1 ≤ M)
    (b : Fin 4 → Matrix (Fin 2) (Fin 2) ℂ)
    (π : Fin (4 ^ M) ≃ (Fin M → Fin 4)) : Set (TensorPow M) :=
  {X | ∃ d : Fin (4 ^ M) → ℂ,
    X = ∑ q, d q • kroneckerFamilyOfFourMatrices hM b π q}

/-- `π` による本文の `q` 添字の和と、組 `p` を直接添字にした和の一致。 -/
theorem kroneckerFamily_sum_reindex (hM : 1 ≤ M)
    (b : Fin 4 → Matrix (Fin 2) (Fin 2) ℂ)
    (π : Fin (4 ^ M) ≃ (Fin M → Fin 4)) (d : Fin (4 ^ M) → ℂ) :
    (∑ q, d q • kroneckerFamilyOfFourMatrices hM b π q) =
      ∑ p, d (π.symm p) • kroneckerFamily b p := by
  calc
    (∑ q, d q • kroneckerFamilyOfFourMatrices hM b π q)
        = ∑ p, d (π.symm p) • kroneckerFamilyOfFourMatrices hM b π (π.symm p) :=
          (Equiv.sum_comp π.symm _).symm
    _ = ∑ p, d (π.symm p) • kroneckerFamily b p := by
          simp_rw [← kroneckerFamily_eq_numbered hM b π]

/-- 人手の `𝒮 := {Σ_q d_q F_q : d_1, …, d_N ∈ ℂ}`。 -/
def kroneckerFamilyCombinations (b : Fin 4 → Matrix (Fin 2) (Fin 2) ℂ) : Set (TensorPow M) :=
  {X | ∃ d : (Fin M → Fin 4) → ℂ, X = ∑ p, d p • kroneckerFamily b p}

/-- 本文の `q` 添字の線型結合集合と、組 `p` を直接添字にした線型結合集合の一致。 -/
theorem kroneckerFamily_combinations_eq_numbered (hM : 1 ≤ M)
    (b : Fin 4 → Matrix (Fin 2) (Fin 2) ℂ)
    (π : Fin (4 ^ M) ≃ (Fin M → Fin 4)) :
    kroneckerFamilyCombinations b = kroneckerFamilyNumberedCombinations hM b π := by
  ext X
  constructor
  · rintro ⟨d, hd⟩
    refine ⟨fun q => d (π q), ?_⟩
    rw [kroneckerFamily_sum_reindex]
    simpa using hd
  · rintro ⟨d, hd⟩
    refine ⟨fun p => d (π.symm p), ?_⟩
    rw [kroneckerFamily_sum_reindex] at hd
    exact hd

/-- 人手 Step 1: `𝒮` は ℂ-線型結合について閉じる。人手の `a = 1, …, r` は Lean の有限集合 `t` の元で、
`X_a = Σ_q d^{(a)}_q F_q` の係数 `d^{(a)}` は `choose!` で取る。 -/
theorem linComb_mem_kroneckerFamilyCombinations (b : Fin 4 → Matrix (Fin 2) (Fin 2) ℂ)
    {ι : Type*} (t : Finset ι) (X : ι → TensorPow M) (κ : ι → ℂ)
    (hX : ∀ a ∈ t, X a ∈ kroneckerFamilyCombinations b) :
    ∑ a ∈ t, κ a • X a ∈ kroneckerFamilyCombinations b := by
  choose! d hd using hX
  refine ⟨fun p => ∑ a ∈ t, κ a * d a p, ?_⟩
  calc ∑ a ∈ t, κ a • X a
      = ∑ a ∈ t, κ a • ∑ p, d a p • kroneckerFamily b p :=
        Finset.sum_congr rfl fun a ha => by rw [← hd a ha]               -- `X_a` の表示
    _ = ∑ a ∈ t, ∑ p, κ a • (d a p • kroneckerFamily b p) := by
        apply Finset.sum_congr rfl
        intro a _
        exact (sum_smul_tensorPow_fintype (κ a) (fun p => d a p • kroneckerFamily b p)).symm
    _ = ∑ a ∈ t, ∑ p, (κ a * d a p) • kroneckerFamily b p := by
        simp_rw [scalar_multiple_is_associative_tensorPow]                -- `scalar_multiple_is_associative` を各項へ
    _ = ∑ p, ∑ a ∈ t, (κ a * d a p) • kroneckerFamily b p := by
        simp_rw [← Finset.sum_attach t, Finset.attach_eq_univ]
        exact finite_double_sum_of_matrices_interchange
          (fun a : {a // a ∈ t} => fun p =>
            (κ a * d a p) • kroneckerFamily b p)
    _ = ∑ p, (∑ a ∈ t, κ a * d a p) • kroneckerFamily b p := by
        apply Finset.sum_congr rfl
        intro p _
        simp_rw [← Finset.sum_attach t, Finset.attach_eq_univ]
        exact sum_smul_one_tensorPow_fintype
          (fun a : {a // a ∈ t} => κ a * d a p) (kroneckerFamily b p)

/-- 人手 Step 2: `s ∈ {0, …, M}` についての帰納法で示す `C(s)`:
`s < k ≤ M` のすべての `k` で `X_k ∈ {b_1, …, b_4}` ならば `X_1 ⊠ ⋯ ⊠ X_M ∈ 𝒮`。
人手の `s < k`（`k` は 1 始まり）は Lean の `s ≤ k`（`k` は 0 始まり）、人手の第 `s+1` 因子は Lean の `⟨s, _⟩` である。
`s = 0` の `δ_{qq_0}` は Lean の `if q = p then 1 else 0`（`p` は人手の `π(q_0)`）。 -/
theorem siteProd_mem_kroneckerFamilyCombinations (b : Fin 4 → Matrix (Fin 2) (Fin 2) ℂ)
    (hb : ∀ A : Matrix (Fin 2) (Fin 2) ℂ, ∃ c : Fin 4 → ℂ, A = ∑ a, c a • b a) :
    ∀ s : ℕ, s ≤ M → ∀ x : Fin M → Matrix (Fin 2) (Fin 2) ℂ,
      (∀ k : Fin M, s ≤ (k : ℕ) → x k ∈ Set.range b) →
        siteProd M x ∈ kroneckerFamilyCombinations b
  | 0, _, x, hx => by
    choose p hp using fun k => hx k (Nat.zero_le _)                       -- `X_k = b_{a_k}`
    refine ⟨fun q => if q = p then 1 else 0, ?_⟩                          -- `d_q := δ_{qq_0}`
    calc siteProd M x
        = siteProd M (fun k => b (p k)) := by
          congr 1; funext k; exact (hp k).symm                            -- `X_k = b_{a_k}`
      _ = kroneckerFamily b p := rfl                                      -- `q_0` と `F_{q_0}` の定義
      _ = (1 : ℂ) • kroneckerFamily b p := (one_smul_tensorPow _).symm      -- `scalar_multiple_by_one` を右辺から左辺へ
      _ = (if p = p then (1 : ℂ) else 0) • kroneckerFamily b p := by
          rw [if_pos rfl]                                                 -- `def_kronecker_delta`
      _ = ∑ q, (if q = p then (1 : ℂ) else 0) • kroneckerFamily b q := by
          apply (finite_sum_of_matrices_with_single_nonzero_term
            (fun q => (if q = p then (1 : ℂ) else 0) • kroneckerFamily b q) p ?_).symm
          intro q hq
          rw [if_neg hq, zero_smul_tensorPow]                             -- `def_kronecker_delta` と `zero_scalar_multiple_is_zero_matrix`
  | s + 1, hs, x, hx => by
    have hsM : s < M := hs
    obtain ⟨c, hc⟩ := hb (x ⟨s, hsM⟩)                                     -- 仮定: `X_{s+1} = Σ_a c_a b_a`
    have hexp : siteProd M x
        = ∑ a, c a • siteProd M (Function.update x ⟨s, hsM⟩ (b a)) := by
      calc siteProd M x
          = siteProd M (Function.update x ⟨s, hsM⟩ (∑ a, c a • b a)) := by
            rw [← hc, Function.update_eq_self]                            -- `X_{s+1}` の表示
        _ = ∑ a, c a • siteProd M (Function.update x ⟨s, hsM⟩ (b a)) :=
            siteProd_update_sum_smul x ⟨s, hsM⟩ Finset.univ c b           -- `kronecker_multilinear`（`j → s+1, r → 4, B_a → b_a`）
    rw [hexp]
    refine linComb_mem_kroneckerFamilyCombinations b Finset.univ _ c fun a _ => ?_   -- Step 1（`r → 4, κ_a → c_a`）
    refine siteProd_mem_kroneckerFamilyCombinations b hb s (Nat.le_of_lt hsM) _ fun k hk => ?_   -- 帰納法の仮定 `C(s)`
    by_cases hks : k = ⟨s, hsM⟩
    · subst hks
      rw [Function.update_self]                                           -- 第 `s+1` 因子は `b_a`
      exact ⟨a, rfl⟩
    · rw [Function.update_of_ne hks]                                      -- 第 `s+2` 以降の因子は `X_k ∈ {b_1, …, b_4}`
      have hne : (k : ℕ) ≠ s := fun h => hks (Fin.ext h)
      exact hx k (by omega)

/-- **`<kronecker_family_of_spanning_family_spans>` の形式化**: `M ≥ 1` で
`b_1, …, b_4` が `Mat(2, ℂ)` を張るならば、任意の全単射 `π` について
`X ∈ Mat(2^M, ℂ)` は本文の `F_q` の ℂ-線型結合である。

人手 Step 3: `tensor_basis` (1) の展開 `X = Σ_t κ_t E_{I_t,J_t}`、
各 `E_{I,J}` が `C(M)`（条件は空）で `𝒮` に入ること、Step 1 で結ぶ。 -/
theorem kronecker_family_of_spanning_family_spans_numbered (hM : 1 ≤ M)
    (b : Fin 4 → Matrix (Fin 2) (Fin 2) ℂ)
    (hb : ∀ A : Matrix (Fin 2) (Fin 2) ℂ, ∃ c : Fin 4 → ℂ, A = ∑ a, c a • b a)
    (π : Fin (4 ^ M) ≃ (Fin M → Fin 4))
    (X : TensorPow M) :
    ∃ d : Fin (4 ^ M) → ℂ,
      X = ∑ q, d q • kroneckerFamilyOfFourMatrices hM b π q := by
  obtain ⟨κ, hX, -⟩ := tensor_basis.1.1 X                                -- `tensor_basis` (1): `X = Σ κ_t E_{I_t,J_t}`
  have hE : ∀ IJ ∈ (Finset.univ : Finset (Conf M × Conf M)),
      siteProd M (fun k => Matrix.single (IJ.1 k) (IJ.2 k) (1 : ℂ)) ∈ kroneckerFamilyCombinations b :=
    fun _ _ => siteProd_mem_kroneckerFamilyCombinations b hb M le_rfl _
      fun k hk => absurd hk (by omega)                                    -- `C(M)`（`M < k` となる `k` は無い）
  have h := linComb_mem_kroneckerFamilyCombinations b Finset.univ
    (fun IJ : Conf M × Conf M => siteProd M (fun k => Matrix.single (IJ.1 k) (IJ.2 k) (1 : ℂ))) κ hE
                                                                          -- Step 1（`r → N, X_t → E_{I_t,J_t}`）
  rw [← hX] at h
  exact (Set.ext_iff.mp (kroneckerFamily_combinations_eq_numbered hM b π) X).1 h

/-- 組 `p` を直接添字にした線型結合での表示。本文の `q` 添字の主張から全単射で導く。 -/
theorem kronecker_family_of_spanning_family_spans (b : Fin 4 → Matrix (Fin 2) (Fin 2) ℂ)
    (hb : ∀ A : Matrix (Fin 2) (Fin 2) ℂ, ∃ c : Fin 4 → ℂ, A = ∑ a, c a • b a)
    (X : TensorPow M) :
    ∃ d : (Fin M → Fin 4) → ℂ, X = ∑ p, d p • siteProd M (fun k => b (p k)) := by
  by_cases hM : 1 ≤ M
  · have hcard : Fintype.card (Fin M → Fin 4) = 4 ^ M := by simp
    let π : Fin (4 ^ M) ≃ (Fin M → Fin 4) :=
      (Fintype.equivFinOfCardEq hcard).symm
    obtain ⟨d, hd⟩ := kronecker_family_of_spanning_family_spans_numbered hM b hb π X
    refine ⟨fun p => d (π.symm p), ?_⟩
    calc X = ∑ q, d q • kroneckerFamilyOfFourMatrices hM b π q := hd
      _ = ∑ p, d (π.symm p) • kroneckerFamily b p := kroneckerFamily_sum_reindex hM b π d
      _ = ∑ p, d (π.symm p) • siteProd M (fun k => b (p k)) := rfl
  · obtain ⟨κ, hX, -⟩ := tensor_basis.1.1 X
    have hE : ∀ IJ ∈ (Finset.univ : Finset (Conf M × Conf M)),
        siteProd M (fun k => Matrix.single (IJ.1 k) (IJ.2 k) (1 : ℂ)) ∈ kroneckerFamilyCombinations b :=
      fun _ _ => siteProd_mem_kroneckerFamilyCombinations b hb M le_rfl _
        fun k hk => absurd hk (by omega)
    have h := linComb_mem_kroneckerFamilyCombinations b Finset.univ
      (fun IJ : Conf M × Conf M => siteProd M
        (fun k => Matrix.single (IJ.1 k) (IJ.2 k) (1 : ℂ))) κ hE
    rw [← hX] at h
    exact h

end Ising2D
