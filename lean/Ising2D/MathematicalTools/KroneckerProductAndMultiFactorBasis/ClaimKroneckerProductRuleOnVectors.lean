/-
# クロネッカー積の積の規則の (3): `(A_1⊠⋯⊠A_M)(v_1⊠⋯⊠v_M) = (A_1v_1)⊠⋯⊠(A_Mv_M)`（**具体版**）

正本: `structured-latex/content/002_linear_space_general.ts`
（`linear_space_general_000b_claim_kronecker_product_rule`、ラベル **`kronecker_product_rule`** の (3) と、証明の準備
「多重添字についての和を、各因子ごとの和の積へ直すこと」）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備の `M = 1`（両辺とも `c_1(1) + c_1(2)`） | `ClaimKroneckerProductSumFactorization.lean` の `sum_over_multi_index_of_product_eq_product_of_sums` の `0` の節の `calc` の 2 段 |
| 準備の `M → M+1` の 5 行（最後の成分で有限和を分ける → 有限積の最後の因子を分ける → 分配律 → 帰納法の仮定 → 有限積の最後の因子を戻す） | 同ファイルの `M + 1` の節の `calc` の 4 段（1 段目の `sum_conf_succ_eq_sum_last_sum_init` が人手の 1・2 行目を 2 段の `calc` で持つ） |
| (3) の 6 行（行列と数ベクトルの積の定義 → `ν` は全単射・`⊠` の定義 → 複素数の積の可換律・結合律 → 準備を `c_k(t) = (A_k)_{i_kt}(v_k)_t` に適用 → 行列と数ベクトルの積の定義 → `⊠` の定義） | `kronecker_product_rule_mulVec` の `calc` の 6 段 |

- 人手の `M ∈ ℤ_{≥1}` は Lean の `M + 1` である（添字は 0 始まりで、人手の `k` は `k - 1`、成分の番号 `1, 2` は `0, 1`）。
- 人手の `𝓘_M = {1,2}^M` は Lean の `Conf M = Fin M → Fin 2`、人手の `(K, t)`（`K ∈ 𝓘_M`、最後の成分 `t`）は `Fin.snoc K t` である。
- 人手は多重添字 `I` を番号 `ν(I)` と同一視して成分を並べ、(3) の 2 行目で和の変数 `p ∈ {1, …, 2^M}` を `p = ν(K)` と書き換える
  （`ν` は全単射）。Lean の添字型は `Conf M` そのものなので、和は初めから `K : Conf M` の上にあり、この段は `rfl` である
  （`DefinitionKroneckerProductOfVectors.lean` の注記と同じ）。
- 人手の行列のクロネッカー積 `A_1⊠⋯⊠A_M`（`def_kronecker` (2)）は `siteProd`（`Ising2D/Representation.lean`、成分は `siteProd_apply` で `rfl`）、
  数ベクトルのクロネッカー積（(1)）は `vecKron`（`DefinitionKroneckerProductOfVectors.lean`）、行列と数ベクトルの積（`mat_mult`）は
  `Matrix.mulVec`（成分 `Σ_j B_{ij}x_j` は `rfl`）である。
- 「複素数の積の可換律・結合律」の段（`(Π a_k)(Π b_k) = Π (a_k b_k)`）は添字の帰納法で
  `complex_numbers_form_a_field_mul_assoc` と `complex_numbers_form_a_field_mul_comm` を各段へ適用し、
  「分配律」の段は `Finset.mul_sum`・`Finset.sum_mul` で読む。人手が名前で引く操作そのもので、本文に対応するブロックは無い。
  有限和の分割は `Fin.snocEquiv` による最後の成分と残りの成分への一対一対応と `Fintype.sum_prod_type` で読み、
  有限積の最後の因子を分ける段は `Fin.prod_univ_castSucc` で読む。

必要十分版は `Ising2D/NecSuf/KroneckerProductRuleOnVectors.lean`、具体版をその系として導くのは
`ClaimKroneckerProductRuleOnVectorsFromNecSuf.lean`。段の対応: 準備の 2 つの節は必要十分版
`NecSuf.sum_pi_finProdLeft_eq_finProdLeft_sum` の 2 つの節（同じ並び）、(3) の 6 段は `NecSuf.matKron'_mulVec_vecKron'` の 6 段
（3 段目の可換律・結合律が必要十分版の仮定 `hmed` を `finProdLeft_mul'` へ渡す段）に当たる。
-/
import Ising2D.Representation
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimKroneckerProductSumFactorization
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionKroneckerProductOfVectors
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Data.Fin.Tuple.Basic

namespace Ising2D

open Matrix

/-- **人手 `kronecker_product_rule` (3)**: `(A_1⊠⋯⊠A_M)(v_1⊠⋯⊠v_M) = (A_1v_1)⊠⋯⊠(A_Mv_M)`
（人手の `M` は Lean の `M + 1`）。 -/
theorem kronecker_product_rule_mulVec (M : ℕ) (A : Fin (M + 1) → Matrix (Fin 2) (Fin 2) ℂ)
    (v : Fin (M + 1) → Fin 2 → ℂ) :
    siteProd (M + 1) A *ᵥ vecKron (M + 1) v = vecKron (M + 1) (fun k => A k *ᵥ v k) := by
  funext I
  calc (siteProd (M + 1) A *ᵥ vecKron (M + 1) v) I
      = ∑ p, siteProd (M + 1) A I p * vecKron (M + 1) v p := rfl            -- 行列と数ベクトルの積の定義
    _ = ∑ K : Conf (M + 1), (∏ k, A k (I k) (K k)) * (∏ k, v k (K k)) := rfl
                                                                              -- `ν` は全単射、`⊠` の定義
    _ = ∑ K : Conf (M + 1), ∏ k, (A k (I k) (K k) * v k (K k)) :=
          Finset.sum_congr rfl fun K _ => by
            let a : Fin (M + 1) → ℂ := fun k => A k (I k) (K k)
            let b : Fin (M + 1) → ℂ := fun k => v k (K k)
            change (∏ k, a k) * (∏ k, b k) = ∏ k, a k * b k
            have hprod : ∀ s : Finset (Fin (M + 1)),
                s.prod a * s.prod b = s.prod (fun k => a k * b k) := by
              intro s
              induction s using Finset.induction_on with
              | empty => simp
              | @insert k s hk ih =>
                simp only [Finset.prod_insert hk]
                calc (a k * s.prod a) * (b k * s.prod b)
                    = a k * (s.prod a * (b k * s.prod b)) :=
                      complex_numbers_form_a_field_mul_assoc _ _ _
                  _ = a k * ((s.prod a * b k) * s.prod b) := by
                      rw [← complex_numbers_form_a_field_mul_assoc (s.prod a) (b k) (s.prod b)]
                  _ = a k * ((b k * s.prod a) * s.prod b) := by
                      rw [complex_numbers_form_a_field_mul_comm (s.prod a) (b k)]
                  _ = a k * (b k * (s.prod a * s.prod b)) := by
                      rw [complex_numbers_form_a_field_mul_assoc (b k) (s.prod a) (s.prod b)]
                  _ = (a k * b k) * (s.prod a * s.prod b) :=
                      (complex_numbers_form_a_field_mul_assoc _ _ _).symm
                  _ = (a k * b k) * s.prod (fun k => a k * b k) := by rw [ih]
            exact hprod Finset.univ
                                                                              -- 複素数の積の可換律・結合律を各添字へ帰納的に適用
    _ = ∏ k, ∑ t : Fin 2, A k (I k) t * v k t :=
          sum_over_multi_index_of_product_eq_product_of_sums M (fun k t => A k (I k) t * v k t)
                                                                              -- 準備を `c_k(t) = (A_k)_{i_kt}(v_k)_t` に適用
    _ = ∏ k, (A k *ᵥ v k) (I k) := rfl                                        -- 行列と数ベクトルの積の定義
    _ = vecKron (M + 1) (fun k => A k *ᵥ v k) I := rfl                        -- `⊠` の定義

end Ising2D
