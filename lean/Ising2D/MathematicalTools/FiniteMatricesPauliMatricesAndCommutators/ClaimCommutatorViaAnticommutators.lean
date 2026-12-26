/-
# 交換子と反交換子の関係

対応する人手証明:
`parts/000_計算公式/046_claim_交換子と反交換子の関係.typ`
(`<commutator_via_anticommutators>`)

原文: `n ∈ ℤ_{≥1}`、`a, b, c ∈ Mat(n, ℂ)` について、
交換子 `def_matrix_commutator` と反交換子 `def_matrix_anticommutator` について

  `[a b, c] = a [b, c]₊ - [a, c]₊ b`

が成り立つ。

人手証明と 1 対 1 に対応する具体版は下の `matComm_mul_eq_matAcomm_sub_matAcomm` である。
任意の（非可換）環 `R` の上の同じ式（`[a b, c] = a [b, c]₊ - [a, c]₊ b` と、その Lie 括弧の形）は
必要十分版 `Ising2D/NecSuf/CommutatorViaAnticommutators.lean` の `NecSuf.commutator_via_anticommutators'`・
`NecSuf.lie_mul_eq_acomm'_sub_acomm'` にある。反交換子 `acomm` とその双線型性は、具体版の補題
（`ClaimAnticommutatorHatZHatY.lean` など）が使うのでこのファイルに置く。必要十分版の側の同じ式
`NecSuf.acomm'` との一致は導出 `ClaimCommutatorViaAnticommutatorsFromNecSuf.lean` が述べる。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultAssociative
import Mathlib.Algebra.Algebra.Basic
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Data.Complex.Basic
import Mathlib.Data.Matrix.Basic
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesEntrywise
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultDistributesOverSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

section Ring

variable {R : Type*} [Ring R]

/-- 反交換子 `[a, b]₊ := a b + b a`（原文の `[a, b]_(+)`）。
mathlib には対応する定義が無いのでここで導入する。 -/
def acomm (a b : R) : R := a * b + b * a

@[simp]
theorem acomm_def (a b : R) : acomm a b = a * b + b * a := rfl

end Ring

/-! ## 原文と 1 対 1 に対応する具体版（複素行列）

リポジトリ直下の `README.md` 4 節の方針にしたがい、必要十分版
（任意の環 `R`。`NecSuf/CommutatorViaAnticommutators.lean`）とは別に、**人手証明 `<commutator_via_anticommutators>` と 1 対 1 に
対応する形**をここで立てる。原文は

> `n ∈ ℤ_{≥1}`、`a, b, c ∈ Mat(n, ℂ)`、
> `[x, y] := x y - y x`、`[x, y]₊ := x y + y x` について
> `[a b, c] = a [b, c]₊ - [a, c]₊ b`

であり、`Mat(n, ℂ)` は `Matrix (Fin n) (Fin n) ℂ` である。
交換子・反交換子も、原文と同じく**複素行列に対する演算として**定義する
（任意の環の上の `acomm` は、記法としては原文と一致しない）。

仮定 `1 ≤ n` は**証明では使わない**。この恒等式は分配律と
結合律だけで従うので、`n = 0`（自明な零環）でも成り立つ。原文との対応を明示するために
引数としては残してある。 -/
section ConcreteMatrix

variable {n : ℕ}

/-- 複素正方行列の交換子の成分計算。 -/
def matrixCommutatorOnIndex {ι : Type*} [Fintype ι]
    (x y : Matrix ι ι ℂ) : Matrix ι ι ℂ :=
  x * y - y * x

/-- **`def_matrix_commutator`**: `n ≥ 1` の複素行列の交換子。 -/
def matrixCommutatorComplex (n : {n : ℕ // 1 ≤ n})
    (x y : Matrix (Fin n.val) (Fin n.val) ℂ) : Matrix (Fin n.val) (Fin n.val) ℂ :=
  matrixCommutatorOnIndex x y

/-- **`def_matrix_commutator`**: 複素行列の交換子を積と差に展開する。 -/
theorem matrixCommutatorComplex_def (n : {n : ℕ // 1 ≤ n})
    (x y : Matrix (Fin n.val) (Fin n.val) ℂ) :
    matrixCommutatorComplex n x y = x * y - y * x := rfl

/-- 原文の反交換子 `[x, y]₊ := x y + y x`（複素行列に対する演算として定義）。 -/
def matAcomm {m : Type*} [Fintype m] (x y : Matrix m m ℂ) : Matrix m m ℂ := x * y + y * x

@[simp]
theorem matAcomm_def {m : Type*} [Fintype m] (x y : Matrix m m ℂ) : matAcomm x y = x * y + y * x := rfl

private theorem sum_add_complex_fintype {α : Type*} [Fintype α]
    (a b : α → ℂ) :
    Finset.univ.sum (fun i : α => a i + b i) =
      Finset.univ.sum a + Finset.univ.sum b := by
  let e : α ≃ Fin (Fintype.card α) := Fintype.equivFin α
  calc
    Finset.univ.sum (fun i : α => a i + b i) =
        Finset.univ.sum (fun j : Fin (Fintype.card α) => a (e.symm j) + b (e.symm j)) :=
      (Fintype.sum_equiv e.symm _ _ (fun _ => rfl)).symm
    _ = (∑ j : Fin (Fintype.card α), a (e.symm j)) +
        ∑ j : Fin (Fintype.card α), b (e.symm j) :=
      finite_sum_of_complex_sums _ _ _
    _ = Finset.univ.sum a + Finset.univ.sum b := by
      rw [Fintype.sum_equiv e.symm (fun j => a (e.symm j)) a (fun _ => rfl),
        Fintype.sum_equiv e.symm (fun j => b (e.symm j)) b (fun _ => rfl)]

private theorem sum_mul_complex_fintype {α : Type*} [Fintype α] (a : α → ℂ) (y : ℂ) :
    (∑ i, a i) * y = ∑ i, a i * y := by
  let e : α ≃ Fin (Fintype.card α) := Fintype.equivFin α
  calc (∑ i, a i) * y = (∑ j, a (e.symm j)) * y := by
        rw [Fintype.sum_equiv e.symm (fun j => a (e.symm j)) a (fun _ => rfl)]
    _ = ∑ j, a (e.symm j) * y := finite_sum_complex_mul _ _
    _ = ∑ i, a i * y := Fintype.sum_equiv e.symm _ _ (fun _ => rfl)

private theorem complex_coeff_reorder (a b x y : ℂ) :
    (a * x) * (b * y) = (a * b) * (x * y) := by
  calc
    (a * x) * (b * y) = a * (x * (b * y)) := complex_numbers_form_a_field_mul_assoc _ _ _
    _ = a * ((x * b) * y) := by rw [← complex_numbers_form_a_field_mul_assoc x b y]
    _ = a * ((b * x) * y) := by rw [complex_numbers_form_a_field_mul_comm x b]
    _ = a * (b * (x * y)) := by rw [complex_numbers_form_a_field_mul_assoc b x y]
    _ = (a * b) * (x * y) := (complex_numbers_form_a_field_mul_assoc a b (x * y)).symm

/-- **`anticommutator_of_finite_sums_of_scalar_multiples`**: 複素行列のスカラー倍の有限和どうしについて、反交換子を成分ごとに展開する。 -/
theorem matAcomm_sum_smul {m ι κ : Type*} [Fintype m] [Fintype ι] [Fintype κ]
    (c : ι → ℂ) (d : κ → ℂ)
    (X : ι → Matrix m m ℂ) (W : κ → Matrix m m ℂ) :
    matAcomm (∑ i, c i • X i) (∑ j, d j • W j) =
      ∑ i, ∑ j, (c i * d j) • matAcomm (X i) (W j) := by
  classical
  ext p q
  let S : Matrix m m ℂ := ∑ i, c i • X i
  let T : Matrix m m ℂ := ∑ j, d j • W j
  have hcomm (z w : ℂ) : z * w = w * z := complex_numbers_form_a_field_mul_comm z w
  have hdistrib (z w u : ℂ) : z * (w + u) = z * w + z * u :=
    complex_numbers_form_a_field_mul_add z w u
  change matAcomm S T p q = (∑ i, ∑ j, (c i * d j) • matAcomm (X i) (W j)) p q
  calc
    matAcomm S T p q = (S * T + T * S) p q := by rw [matAcomm_def]
    _ = (S * T) p q + (T * S) p q := Matrix.add_apply _ _ _ _
    _ = (∑ l : m, S p l * T l q) + ∑ l : m, T p l * S l q := by
      simp only [Matrix.mul_apply]
    _ = (∑ l : m, (∑ i : ι, (c i • X i) p l) * (∑ j : κ, (d j • W j) l q)) +
        ∑ l : m, (∑ j : κ, (d j • W j) p l) * (∑ i : ι, (c i • X i) l q) := by
      simp only [S, T, finite_sum_of_matrices_entrywise_fintype]
    _ = (∑ l : m, (∑ i : ι, c i * X i p l) * (∑ j : κ, d j * W j l q)) +
        ∑ l : m, (∑ j : κ, d j * W j p l) * (∑ i : ι, c i * X i l q) := by
      simp only [Matrix.smul_apply, smul_eq_mul]
    _ = (∑ l : m, (∑ i : ι, c i * X i p l) * (∑ j : κ, d j * W j l q)) +
        ∑ l : m, (∑ i : ι, c i * X i l q) * (∑ j : κ, d j * W j p l) := by
      apply congrArg₂ (· + ·) rfl
      apply Finset.sum_congr rfl
      intro l _
      exact hcomm _ _
    _ = (∑ l : m, ∑ i : ι, (c i * X i p l) * (∑ j : κ, d j * W j l q)) +
        ∑ l : m, ∑ i : ι, (c i * X i l q) * (∑ j : κ, d j * W j p l) := by
      simp only [sum_mul_complex_fintype]
    _ = (∑ l : m, ∑ i : ι, ∑ j : κ, (c i * X i p l) * (d j * W j l q)) +
        ∑ l : m, ∑ i : ι, ∑ j : κ, (c i * X i l q) * (d j * W j p l) := by
      simp only [complex_mul_finset_sum_by_components]
    _ = (∑ l : m, ∑ i : ι, ∑ j : κ, (c i * d j) * (X i p l * W j l q)) +
        ∑ l : m, ∑ i : ι, ∑ j : κ, (c i * d j) * (W j p l * X i l q) := by
      apply congrArg₂ (· + ·)
      · refine Finset.sum_congr rfl fun l _ => ?_
        refine Finset.sum_congr rfl fun i _ => ?_
        refine Finset.sum_congr rfl fun j _ => ?_
        exact complex_coeff_reorder (c i) (d j) (X i p l) (W j l q)
      · refine Finset.sum_congr rfl fun l _ => ?_
        refine Finset.sum_congr rfl fun i _ => ?_
        refine Finset.sum_congr rfl fun j _ => ?_
        calc
          (c i * X i l q) * (d j * W j p l)
              = (c i * d j) * (X i l q * W j p l) :=
                complex_coeff_reorder _ _ _ _
          _ = (c i * d j) * (W j p l * X i l q) := by rw [hcomm (X i l q) (W j p l)]
    _ = (∑ i : ι, ∑ l : m, ∑ j : κ, (c i * d j) * (X i p l * W j l q)) +
        ∑ i : ι, ∑ l : m, ∑ j : κ, (c i * d j) * (W j p l * X i l q) := by
      apply congrArg₂ (· + ·) <;> exact complex_finset_sum_comm_by_components _ _ _
    _ = (∑ i : ι, ∑ j : κ, ∑ l : m, (c i * d j) * (X i p l * W j l q)) +
        ∑ i : ι, ∑ j : κ, ∑ l : m, (c i * d j) * (W j p l * X i l q) := by
      apply congrArg₂ (· + ·)
      · exact Finset.sum_congr rfl fun i _ => complex_finset_sum_comm_by_components _ _ _
      · exact Finset.sum_congr rfl fun i _ => complex_finset_sum_comm_by_components _ _ _
    _ = ∑ i : ι,
        ((∑ j : κ, ∑ l : m, (c i * d j) * (X i p l * W j l q)) +
         ∑ j : κ, ∑ l : m, (c i * d j) * (W j p l * X i l q)) := by
      simp only [sum_add_complex_fintype]
    _ = ∑ i : ι, ∑ j : κ,
        ((∑ l : m, (c i * d j) * (X i p l * W j l q)) +
         ∑ l : m, (c i * d j) * (W j p l * X i l q)) := by
      exact Finset.sum_congr rfl fun i _ => by simp only [sum_add_complex_fintype]
    _ = ∑ i : ι, ∑ j : κ,
        ((c i * d j) * (∑ l : m, X i p l * W j l q) +
         (c i * d j) * (∑ l : m, W j p l * X i l q)) := by
      simp only [complex_mul_finset_sum_by_components]
    _ = ∑ i : ι, ∑ j : κ,
        (c i * d j) * ((∑ l : m, X i p l * W j l q) +
                       ∑ l : m, W j p l * X i l q) := by
      exact Finset.sum_congr rfl fun i _ => Finset.sum_congr rfl fun j _ =>
        (hdistrib _ _ _).symm
    _ = ∑ i : ι, ∑ j : κ,
        (c i * d j) * ((X i * W j) p q + (W j * X i) p q) := by
      simp only [Matrix.mul_apply]
    _ = ∑ i : ι, ∑ j : κ,
        (c i * d j) * (X i * W j + W j * X i) p q := by
      simp only [Matrix.add_apply]
    _ = ∑ i : ι, ∑ j : κ, (c i * d j) * (matAcomm (X i) (W j)) p q := by
      simp only [matAcomm_def]
    _ = ∑ i : ι, ∑ j : κ, ((c i * d j) • matAcomm (X i) (W j)) p q := by
      simp only [Matrix.smul_apply, smul_eq_mul]
    _ = ∑ i : ι, (∑ j : κ, (c i * d j) • matAcomm (X i) (W j)) p q := by
      exact Finset.sum_congr rfl fun i _ =>
        (finite_sum_of_matrices_entrywise_fintype
          (fun j : κ => (c i * d j) • matAcomm (X i) (W j)) p q).symm
    _ = (∑ i : ι, ∑ j : κ, (c i * d j) • matAcomm (X i) (W j)) p q := by
      exact (finite_sum_of_matrices_entrywise_fintype
        (fun i : ι => ∑ j : κ, (c i * d j) • matAcomm (X i) (W j)) p q).symm

/-- 複素行列で使う `acomm` の形を、成分計算による具体定理へ結ぶ。 -/
theorem acomm_sum_smul {m ι κ : Type*} [Fintype m] [DecidableEq m] [Fintype ι] [Fintype κ]
    (c : ι → ℂ) (d : κ → ℂ)
    (X : ι → Matrix m m ℂ) (W : κ → Matrix m m ℂ) :
    acomm (∑ i, c i • X i) (∑ j, d j • W j) =
      ∑ i, ∑ j, (c i * d j) • acomm (X i) (W j) := by
  change matAcomm (∑ i, c i • X i) (∑ j, d j • W j) =
    ∑ i, ∑ j, (c i * d j) • matAcomm (X i) (W j)
  exact matAcomm_sum_smul c d X W

/-- `(X - Y) - Z = X - (Y + Z)`（成分ごとの四則）。 -/
private theorem matrix_sub_sub_by_components {α β : Type*} (X Y Z : Matrix α β ℂ) : X - Y - Z = X - (Y + Z) := by
  ext i j
  simp only [Matrix.sub_apply, Matrix.add_apply]
  complex_by_components

/-- **`<commutator_via_anticommutators>` の具体版（原文と 1 対 1 に対応する形）**:
`n ∈ ℤ_{≥1}`、`a, b, c ∈ Mat(n, ℂ)` について `[a b, c] = a [b, c]₊ - [a, c]₊ b`。

証明は人手証明の 6 段の鎖と同じ段の `calc` である。 -/
theorem matComm_mul_eq_matAcomm_sub_matAcomm (hn : 1 ≤ n)
    (a b c : Matrix (Fin n) (Fin n) ℂ) :
    matrixCommutatorComplex ⟨n, hn⟩ (a * b) c = a * matAcomm b c - matAcomm a c * b := by
  calc matrixCommutatorComplex ⟨n, hn⟩ (a * b) c
      = (a * b) * c - c * (a * b) := matrixCommutatorComplex_def ⟨n, hn⟩ _ _ -- 交換子の定義
    _ = a * (b * c) - c * a * b := by
        rw [mat_mult_associative a b c, ← mat_mult_associative c a b]        -- 行列の積の結合律
    _ = a * (b * c) + a * (c * b) - a * (c * b) - c * a * b := by
        congr 1
        ext i j                                                              -- acb - acb = O（成分ごと）
        calc (a * (b * c)) i j
            = (a * (b * c)) i j + 0 := (complex_numbers_form_a_field_add_zero _).symm
          _ = (a * (b * c)) i j + ((a * (c * b)) i j + -(a * (c * b)) i j) := by
              rw [complex_numbers_form_a_field_add_neg]
          _ = ((a * (b * c)) i j + (a * (c * b)) i j) + -(a * (c * b)) i j :=
              (complex_numbers_form_a_field_add_assoc _ _ _).symm
          _ = (a * (b * c) + a * (c * b) - a * (c * b)) i j := rfl
    _ = a * (b * c + c * b) - a * (c * b) - c * a * b := by
        rw [mul_add_matrix]                                                  -- 行列の積の分配律
    _ = a * (b * c + c * b) - (a * c + c * a) * b := by
        rw [matrix_sub_sub_by_components, add_mul_matrix, mat_mult_associative a c b]             -- 行列の積の分配律（人手が括弧を書かない x - y - z = x - (y + z) と結合律も使う）
    _ = a * matAcomm b c - matAcomm a c * b := by
        rw [matAcomm_def, matAcomm_def]                                      -- 反交換子の定義

end ConcreteMatrix

end Ising2D
