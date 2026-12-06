/-
# `S_1^{(+)} := i(K_1)_ℂH_1^{(+)}`・`S_2 := i(K_2^*)_ℂH_2` の置き方（具体版）

正本: `structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`
（`eigenvalues_of_V_014_claim_iH_is_real_symmetric`、ラベル **`iH_is_real_symmetric`** の主張の置き方）

人手 `iH_is_real_symmetric` は主張の中で `S_1^{(+)} := i(K_1)_ℂ H_1^{(+)}`、`S_2 := i(K_2^*)_ℂ H_2` と置き、
`sign_flip_conjugation` の Step 4 はこの置き方を根拠に引いて `S_1^{(+)}`・`S_2` を開く。その置き方を `S1plusMat`・`S2Mat` とする。
係数は、`ClaimIHPauliForm.lean` の鎖と同じく `ℂ` の元 `K1`・`K2star` として受け取る（人手の `(K_1)_ℂ`・`(K_2^*)_ℂ` は、
実数の包含の像をそのまま渡したもの）。

置き方なので必要十分版は置かない。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionH1H2V1V2

namespace Ising2D

/-- **人手 `iH_is_real_symmetric` の置き方 `S_1^{(+)} := i(K_1)_ℂ H_1^{(+)}`**。 -/
noncomputable def S1plusMat (M : ℕ) (K1 : ℂ) : TensorPow M := (Complex.I * K1) • H1plus M

/-- **人手 `iH_is_real_symmetric` の置き方 `S_2 := i(K_2^*)_ℂ H_2`**。 -/
noncomputable def S2Mat (M : ℕ) (K2star : ℂ) : TensorPow M := (Complex.I * K2star) • H2 M

end Ising2D
