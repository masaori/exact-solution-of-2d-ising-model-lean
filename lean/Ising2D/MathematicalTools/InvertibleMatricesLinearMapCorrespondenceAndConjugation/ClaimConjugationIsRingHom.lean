/-
# 共役写像は環準同型

対応する人手証明（本文の正本は `structured-latex/content/000_calculation_formulae_45_46.ts`）:
`parts/000_計算公式/045_claim_共役写像は環準同型.typ`
(`<conjugation_is_ring_homomorphism>`)

原文: `n ∈ ℤ_{≥1}`、`B ∈ (Mat(n, ℂ))^×`（正則）について、
共役写像 `T_B : Mat(n,ℂ) → Mat(n,ℂ)`, `T_B(A) = B A B⁻¹` は

1. 乗法的: `T_B(A C) = T_B(A) T_B(C)`
2. 単位的: `T_B(I) = I`
3. 合成則: `T_A ∘ T_B = T_{A B}`

を満たす。原文はこれらを行列積の結合律と `B B⁻¹ = B⁻¹ B = I` から直接示している。

## 人手証明と 1 対 1 に対応する具体版

`Tmatrix` は任意の正則な複素行列とその正則性の証明を受け取り、
`def_invertible_matrix` の両側逆元から選んだ `inverseMatrix` を使って `(BA)B^{-1}` を表す。
Lean の単元 `B : (Matrix (Fin n) (Fin n) ℂ)ˣ` を値とした場合、`Tmatrix_eq_T` が
本文の逆行列と単元の逆元の一致を示す。`n = 0` は本文の範囲外なので、従来の `T` を使う
下流の定理では空の行列の等号として扱う。

* 乗法性の鎖の 9 行 ↔ `conj_mul_matrix_concrete` の `calc` の 9 段。
* 単位性の鎖の 3 行 ↔ `conj_one_matrix_concrete` の 3 段。
  `Mat(2^M, ℂ)` の場合（`ClaimTensorPowConjugationIsRingHom.lean`）は、番号で読んだ `B`・`B^{-1}` がなす単元でこの 2 本を引く。
* 合成則の準備の 2 本（右逆元・左逆元の各 5 行）↔ `matrix_product_right_inverse_concrete`・`matrix_product_left_inverse_concrete`。
  人手の「`H^{-1}G^{-1}` は `GH` の両側逆元であり、`GH` は正則」↔ `mulUnitOfChains`（2 本の鎖から組んだ単元）。
  人手の `(GH)^{-1} = H^{-1}G^{-1}` の 5 行の鎖 ↔ `inverseMatrix_mul_rev` の 5 段。
* 合成則の鎖の 8 行 ↔ `conj_comp_matrix_concrete` の 8 段（`T_{GH}` は値が `GH` の単元 `U` の `Tmatrix U`）。
  2 本の鎖から組んだ単元で述べたものが `conj_comp_matrix_of_chains`。
* `mat_mult_associative` は具体版 `mat_mult_associative`（`ClaimMatMultAssociative.lean`）を 1 段に 1 回引く。
  `identity_matrix_is_left_unit_of_mat_mult`・`..._right_unit_...` は `identity_matrix_mul`・`mul_identity_matrix`。
  `Tmatrix` の `B^{-1}B = I`・`BB^{-1} = I` は `unitMatrixInvertible` の両側逆元の性質から取る。
* 人手の `n ∈ ℤ_{≥1}` に対し、Lean は `ℕ` で `0` も許す（成分が無いだけで、どの主張もそのまま成り立つ）。

必要十分版は `Ising2D/NecSuf/Conjugation.lean` の `Conj.sandwich_mul`・`Conj.sandwich_one`・`Conj.sandwich_comp`（同じ段の `calc`）。

## 一般の環での形（下の節 `Ring`）

節 `Ring` は、一般の環 `R` とその可逆元 `B : Rˣ` に対する `T` だけを持つ（人手と 1 対 1 ではない）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultAssociative
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimInverseOfMatrixIsUnique
import Mathlib.Data.Complex.Basic
import Mathlib.LinearAlgebra.Matrix.NonsingularInverse

namespace Ising2D.Conjugation

section Ring

variable {R : Type*} [Ring R]

/-- 共役写像 `T_B(A) = B A B⁻¹`（`B` は環 `R` の可逆元）。 -/
def T (B : Rˣ) (A : R) : R := (B : R) * A * ((B⁻¹ : Rˣ) : R)

end Ring

section ComplexMatrixChains

open Matrix

variable {n : ℕ}

/-- **人手 `def_matrix_conjugation`**: 正則な複素行列の共役写像。 -/
noncomputable def Tmatrix (hn : 0 < n) (B : Matrix (Fin n) (Fin n) ℂ)
    (hB : invertibleMatrix hn B) (A : Matrix (Fin n) (Fin n) ℂ) :
    Matrix (Fin n) (Fin n) ℂ :=
  B * A * inverseMatrix hn B hB

/-- 本文の正則行列を単元で表したとき、共役写像は従来の表示と一致する。 -/
theorem Tmatrix_eq_T (hn : 0 < n) (B : (Matrix (Fin n) (Fin n) ℂ)ˣ)
    (A : Matrix (Fin n) (Fin n) ℂ) :
    Tmatrix hn (B : Matrix (Fin n) (Fin n) ℂ) (unitMatrixInvertible hn B) A = T B A := by
  rw [Tmatrix, T, inverseMatrix_of_unit]

/-- **`conjugation_is_ring_homomorphism` の乗法性**: `T_B(AC) = T_B(A)T_B(C)`（本文の逆行列を使用）。人手の乗法性の鎖の 9 行。 -/
theorem conj_mul_matrix_concrete (hn : 0 < n) (B : Matrix (Fin n) (Fin n) ℂ)
    (hB : invertibleMatrix hn B) (A C : Matrix (Fin n) (Fin n) ℂ) :
    Tmatrix hn B hB (A * C) = Tmatrix hn B hB A * Tmatrix hn B hB C := by
  let Bi : Matrix (Fin n) (Fin n) ℂ := inverseMatrix hn B hB
  have hBiB : Bi * B = 1 := (Classical.choose_spec hB).2
  calc Tmatrix hn B hB (A * C)
      = (B * (A * C)) * Bi :=
        rfl                                                                   -- `mat_conj` の `T_B` の定義
    _ = ((B * A) * C) * Bi := by
        rw [mat_mult_associative B A C]             -- `mat_mult_associative`
    _ = ((B * A) * ((1 : Matrix (Fin n) (Fin n) ℂ) * C))
          * Bi := by
        rw [identity_matrix_mul C]                                            -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = ((B * A)
          * ((Bi * B) * C))
          * Bi := by
        rw [hBiB]                                                        -- `B^{-1}B = I`
    _ = ((B * A)
          * (Bi * (B * C)))
          * Bi := by
        rw [mat_mult_associative Bi
          B C]                                   -- `mat_mult_associative`
    _ = (((B * A) * Bi)
          * (B * C))
          * Bi := by
        rw [← mat_mult_associative (B * A)
          Bi
          (B * C)]                               -- `mat_mult_associative`
    _ = ((B * A) * Bi)
          * ((B * C) * Bi) :=
        mat_mult_associative _ _ _                                                -- `mat_mult_associative`
    _ = Tmatrix hn B hB A * ((B * C) * Bi) :=
        rfl                                                                   -- `mat_conj` の `T_B` の定義
    _ = Tmatrix hn B hB A * Tmatrix hn B hB C := rfl                                                  -- `mat_conj` の `T_B` の定義


/-- **`conjugation_is_ring_homomorphism` の乗法性**: `T_B(AC) = T_B(A)T_B(C)`。人手の乗法性の鎖の 9 行。 -/
theorem conj_mul_matrix (B : (Matrix (Fin n) (Fin n) ℂ)ˣ) (A C : Matrix (Fin n) (Fin n) ℂ) :
    T B (A * C) = T B A * T B C := by
  by_cases hn : 0 < n
  · calc
      T B (A * C) = Tmatrix hn (B : Matrix (Fin n) (Fin n) ℂ)
          (unitMatrixInvertible hn B) (A * C) := (Tmatrix_eq_T hn B (A * C)).symm
      _ = Tmatrix hn (B : Matrix (Fin n) (Fin n) ℂ) (unitMatrixInvertible hn B) A *
          Tmatrix hn (B : Matrix (Fin n) (Fin n) ℂ) (unitMatrixInvertible hn B) C :=
            conj_mul_matrix_concrete hn _ _ A C
      _ = T B A * T B C := by rw [Tmatrix_eq_T hn B A, Tmatrix_eq_T hn B C]
  · have hzero : n = 0 := Nat.eq_zero_of_not_pos hn
    subst n
    exact Matrix.ext (fun i j => Fin.elim0 i)

/-- **`conjugation_is_ring_homomorphism` の単位性**: `T_B(I) = I`。人手の単位性の鎖の 3 行。 -/
theorem conj_one_matrix_concrete (hn : 0 < n) (B : Matrix (Fin n) (Fin n) ℂ)
    (hB : invertibleMatrix hn B) :
    Tmatrix hn B hB (1 : Matrix (Fin n) (Fin n) ℂ) = 1 := by
  let Bi : Matrix (Fin n) (Fin n) ℂ := inverseMatrix hn B hB
  have hBBi : B * Bi = 1 := (Classical.choose_spec hB).1
  calc Tmatrix hn B hB (1 : Matrix (Fin n) (Fin n) ℂ)
      = (B * 1) * Bi :=
        rfl                                                                   -- `mat_conj` の `T_B` の定義
    _ = B * Bi := by
        rw [mul_identity_matrix]                                              -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = 1 := hBBi                                                        -- `BB^{-1} = I`


/-- 従来の単元表示による単位性は、本文の逆行列で示した単位性から従う。 -/
theorem conj_one_matrix (B : (Matrix (Fin n) (Fin n) ℂ)ˣ) :
    T B (1 : Matrix (Fin n) (Fin n) ℂ) = 1 := by
  by_cases hn : 0 < n
  · rw [← Tmatrix_eq_T hn B (1 : Matrix (Fin n) (Fin n) ℂ)]
    exact conj_one_matrix_concrete hn _ (unitMatrixInvertible hn B)
  · have hzero : n = 0 := Nat.eq_zero_of_not_pos hn
    subst n
    exact Matrix.ext (fun i j => Fin.elim0 i)

/-- **`conjugation_is_ring_homomorphism` の合成則の準備（右逆元）**: `(GH)(H^{-1}G^{-1}) = I`。人手の 5 行。 -/
theorem mul_mul_inv_rev_matrix (G H : (Matrix (Fin n) (Fin n) ℂ)ˣ) :
    ((G : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ))
      * (((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
          * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)) = 1 :=
  calc ((G : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ))
        * (((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
            * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ))
      = (G : Matrix (Fin n) (Fin n) ℂ) * ((H : Matrix (Fin n) (Fin n) ℂ)
          * (((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
            * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ))) :=
        mat_mult_associative _ _ _                                                -- `mat_mult_associative`
    _ = (G : Matrix (Fin n) (Fin n) ℂ) * (((H : Matrix (Fin n) (Fin n) ℂ)
          * ((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ))
            * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)) := by
        rw [mat_mult_associative (H : Matrix (Fin n) (Fin n) ℂ)]                  -- `mat_mult_associative`
    _ = (G : Matrix (Fin n) (Fin n) ℂ)
          * ((1 : Matrix (Fin n) (Fin n) ℂ) * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)) := by
        rw [H.mul_inv]                                                        -- `HH^{-1} = I`
    _ = (G : Matrix (Fin n) (Fin n) ℂ) * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ) := by
        rw [identity_matrix_mul]                                              -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = 1 := G.mul_inv                                                        -- `GG^{-1} = I`

/-- **`conjugation_is_ring_homomorphism` の合成則の準備（左逆元）**: `(H^{-1}G^{-1})(GH) = I`。人手の 5 行。 -/
theorem inv_rev_mul_mul_matrix (G H : (Matrix (Fin n) (Fin n) ℂ)ˣ) :
    (((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
        * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ))
      * ((G : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ)) = 1 :=
  calc (((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
          * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ))
        * ((G : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ))
      = ((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
          * (((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
            * ((G : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ))) :=
        mat_mult_associative _ _ _                                                -- `mat_mult_associative`
    _ = ((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
          * ((((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ) * (G : Matrix (Fin n) (Fin n) ℂ))
            * (H : Matrix (Fin n) (Fin n) ℂ)) := by
        rw [mat_mult_associative ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)]
                                                                              -- `mat_mult_associative`
    _ = ((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
          * ((1 : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ)) := by
        rw [G.inv_mul]                                                        -- `G^{-1}G = I`
    _ = ((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ) := by
        rw [identity_matrix_mul]                                              -- `identity_matrix_is_left_unit_of_mat_mult`
    _ = 1 := H.inv_mul                                                        -- `H^{-1}H = I`

/-- `conjugation_is_ring_homomorphism` の合成則の準備（`GH` は正則）: 右逆元・左逆元の 2 本の鎖から組んだ、
`GH` を値に、`H^{-1}G^{-1}` を逆元に持つ単元。人手の「`H^{-1}G^{-1}` は `GH` の両側逆元であり、`GH` は正則」。 -/
def mulUnitOfChains (G H : (Matrix (Fin n) (Fin n) ℂ)ˣ) : (Matrix (Fin n) (Fin n) ℂ)ˣ :=
  ⟨(G : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ),
    ((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
      * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ),
    mul_mul_inv_rev_matrix G H, inv_rev_mul_mul_matrix G H⟩

/-- **`conjugation_is_ring_homomorphism` の合成則の準備（逆元は一つに定まる）**: 値が `GH` の単元 `U` なら、どれについても
`U^{-1} = H^{-1}G^{-1}`。人手の 5 行の鎖（`(GH)^{-1}(GH) = I` と右逆元の鎖）。人手の `(GH)^{-1}` は、`GH` を値に持つ
どの単元の逆元でもよい（どれも `H^{-1}G^{-1}` になることが、逆元が一つに定まることである）。 -/
theorem units_mul_inv_rev_matrix (G H U : (Matrix (Fin n) (Fin n) ℂ)ˣ)
    (hU : (U : Matrix (Fin n) (Fin n) ℂ) = (G : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ)) :
    ((U⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
      = ((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
          * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ) :=
  calc ((U⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
      = ((U⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ) * 1 := by
        rw [mul_identity_matrix]                                              -- `identity_matrix_is_right_unit_of_mat_mult`
    _ = ((U⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
          * (((G : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ))
            * (((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
              * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ))) := by
        rw [mul_mul_inv_rev_matrix]                                           -- 右逆元の鎖
    _ = (((U⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
          * ((G : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ)))
            * (((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
              * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)) :=
        (mat_mult_associative _ _ _).symm                                         -- `mat_mult_associative`
    _ = (1 : Matrix (Fin n) (Fin n) ℂ)
            * (((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
              * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)) := by
        rw [← hU, U.inv_mul]                                                 -- `(GH)^{-1}(GH) = I`
    _ = ((H⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
          * ((G⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ) :=
        identity_matrix_mul _                                                 -- `identity_matrix_is_left_unit_of_mat_mult`

/-- 本文の逆行列について、積の逆行列が逆順の積である。 -/
theorem matrix_product_right_inverse_concrete (hn : 0 < n)
    (G H : Matrix (Fin n) (Fin n) ℂ)
    (hG : invertibleMatrix hn G) (hH : invertibleMatrix hn H) :
    (G * H) * (inverseMatrix hn H hH * inverseMatrix hn G hG) = 1 := by
  let Gi := inverseMatrix hn G hG
  let Hi := inverseMatrix hn H hH
  have hHHi : H * Hi = 1 := (Classical.choose_spec hH).1
  have hGGi : G * Gi = 1 := (Classical.choose_spec hG).1
  calc
    (G * H) * (Hi * Gi) = G * (H * (Hi * Gi)) := mat_mult_associative _ _ _
    _ = G * ((H * Hi) * Gi) := by rw [mat_mult_associative H Hi Gi]
    _ = G * (1 * Gi) := by rw [hHHi]
    _ = G * Gi := by rw [identity_matrix_mul Gi]
    _ = 1 := hGGi

/-- 正則行列の積の左逆元の鎖。 -/
theorem matrix_product_left_inverse_concrete (hn : 0 < n)
    (G H : Matrix (Fin n) (Fin n) ℂ)
    (hG : invertibleMatrix hn G) (hH : invertibleMatrix hn H) :
    (inverseMatrix hn H hH * inverseMatrix hn G hG) * (G * H) = 1 := by
  let Gi := inverseMatrix hn G hG
  let Hi := inverseMatrix hn H hH
  have hGiG : Gi * G = 1 := (Classical.choose_spec hG).2
  have hHiH : Hi * H = 1 := (Classical.choose_spec hH).2
  calc
    (Hi * Gi) * (G * H) = Hi * (Gi * (G * H)) := mat_mult_associative _ _ _
    _ = Hi * ((Gi * G) * H) := by rw [mat_mult_associative Gi G H]
    _ = Hi * (1 * H) := by rw [hGiG]
    _ = Hi * H := by rw [identity_matrix_mul H]
    _ = 1 := hHiH

/-- 両側逆元の二本の鎖によって、正則行列の積も正則である。 -/
theorem matrix_product_invertible (hn : 0 < n)
    (G H : Matrix (Fin n) (Fin n) ℂ)
    (hG : invertibleMatrix hn G) (hH : invertibleMatrix hn H) :
    invertibleMatrix hn (G * H) :=
  ⟨inverseMatrix hn H hH * inverseMatrix hn G hG,
    matrix_product_right_inverse_concrete hn G H hG hH,
    matrix_product_left_inverse_concrete hn G H hG hH⟩

/-- 積の逆行列は、各行列の逆行列を逆順に掛けたものに等しい。 -/
theorem inverseMatrix_mul_rev (hn : 0 < n)
    (G H : Matrix (Fin n) (Fin n) ℂ)
    (hG : invertibleMatrix hn G) (hH : invertibleMatrix hn H) :
    inverseMatrix hn (G * H) (matrix_product_invertible hn G H hG hH) =
      inverseMatrix hn H hH * inverseMatrix hn G hG := by
  let Ui := inverseMatrix hn (G * H) (matrix_product_invertible hn G H hG hH)
  let Hi := inverseMatrix hn H hH
  let Gi := inverseMatrix hn G hG
  have hright : (G * H) * (Hi * Gi) = 1 :=
    matrix_product_right_inverse_concrete hn G H hG hH
  have hleft : Ui * (G * H) = 1 :=
    (Classical.choose_spec (matrix_product_invertible hn G H hG hH)).2
  calc
    Ui = Ui * 1 := (mul_identity_matrix Ui).symm
    _ = Ui * ((G * H) * (Hi * Gi)) := by rw [hright]
    _ = (Ui * (G * H)) * (Hi * Gi) := (mat_mult_associative Ui (G * H) (Hi * Gi)).symm
    _ = 1 * (Hi * Gi) := by rw [hleft]
    _ = Hi * Gi := identity_matrix_mul _

/-- **`conjugation_is_ring_homomorphism` の合成則**: `(T_G ∘ T_H)(X) = T_{GH}(X)`。人手の合成則の鎖の 8 行。
`T_{GH}` は、値が `GH` の単元 `U`（例えば 2 本の鎖から組んだ `mulUnitOfChains G H`）による共役である。 -/
theorem conj_comp_matrix_concrete (hn : 0 < n)
    (G H : Matrix (Fin n) (Fin n) ℂ)
    (hG : invertibleMatrix hn G) (hH : invertibleMatrix hn H)
    (X : Matrix (Fin n) (Fin n) ℂ) :
    (Tmatrix hn G hG ∘ Tmatrix hn H hH) X =
      Tmatrix hn (G * H) (matrix_product_invertible hn G H hG hH) X := by
  let Gi := inverseMatrix hn G hG
  let Hi := inverseMatrix hn H hH
  let GHi := inverseMatrix hn (G * H) (matrix_product_invertible hn G H hG hH)
  calc
    (Tmatrix hn G hG ∘ Tmatrix hn H hH) X
        = Tmatrix hn G hG (Tmatrix hn H hH X) := rfl
    _ = Tmatrix hn G hG ((H * X) * Hi) := rfl
    _ = (G * ((H * X) * Hi)) * Gi := rfl
    _ = ((G * (H * X)) * Hi) * Gi := by rw [← mat_mult_associative G (H * X) Hi]
    _ = (((G * H) * X) * Hi) * Gi := by rw [← mat_mult_associative G H X]
    _ = ((G * H) * X) * (Hi * Gi) := mat_mult_associative _ _ _
    _ = ((G * H) * X) * GHi := by
      exact congrArg (fun Q : Matrix (Fin n) (Fin n) ℂ => ((G * H) * X) * Q)
        (inverseMatrix_mul_rev hn G H hG hH).symm
    _ = Tmatrix hn (G * H) (matrix_product_invertible hn G H hG hH) X := rfl

/-- **`conjugation_is_ring_homomorphism` の合成則**: `(T_G ∘ T_H)(X) = T_{GH}(X)`。人手の合成則の鎖の 8 行。
`T_{GH}` は、値が `GH` の単元 `U`（例えば 2 本の鎖から組んだ `mulUnitOfChains G H`）による共役である。 -/
theorem conj_comp_matrix (G H U : (Matrix (Fin n) (Fin n) ℂ)ˣ)
    (hU : (U : Matrix (Fin n) (Fin n) ℂ) = (G : Matrix (Fin n) (Fin n) ℂ) * (H : Matrix (Fin n) (Fin n) ℂ))
    (X : Matrix (Fin n) (Fin n) ℂ) :
    (T G ∘ T H) X = T U X := by
  by_cases hn : 0 < n
  · let Gm : Matrix (Fin n) (Fin n) ℂ := G
    let Hm : Matrix (Fin n) (Fin n) ℂ := H
    let hG : invertibleMatrix hn Gm := unitMatrixInvertible hn G
    let hH : invertibleMatrix hn Hm := unitMatrixInvertible hn H
    let hGH : invertibleMatrix hn (Gm * Hm) := matrix_product_invertible hn Gm Hm hG hH
    have hright : (Gm * Hm) * (((U⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)) = 1 := by
      rw [← hU]
      exact U.mul_inv
    have hleft : (((U⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)) * (Gm * Hm) = 1 := by
      rw [← hU]
      exact U.inv_mul
    have hInv : inverseMatrix hn (Gm * Hm) hGH =
        (((U⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)) :=
      inverseMatrix_eq hn (Gm * Hm) _ hGH hright hleft
    calc
      (T G ∘ T H) X = (Tmatrix hn Gm hG ∘ Tmatrix hn Hm hH) X := by
        simp only [Function.comp_apply, Gm, Hm, Tmatrix_eq_T]
      _ = Tmatrix hn (Gm * Hm) hGH X := conj_comp_matrix_concrete hn Gm Hm hG hH X
      _ = T U X := by
        rw [Tmatrix, T, hInv]
        rw [← hU]
  · have hzero : n = 0 := Nat.eq_zero_of_not_pos hn
    subst n
    exact Matrix.ext (fun i j => Fin.elim0 i)

/-- 合成則を、2 本の鎖から組んだ単元（`GH` は正則）で述べたもの。 -/
theorem conj_comp_matrix_of_chains (G H : (Matrix (Fin n) (Fin n) ℂ)ˣ) (X : Matrix (Fin n) (Fin n) ℂ) :
    (T G ∘ T H) X = T (mulUnitOfChains G H) X :=
  conj_comp_matrix G H (mulUnitOfChains G H) rfl X

end ComplexMatrixChains

end Ising2D.Conjugation
