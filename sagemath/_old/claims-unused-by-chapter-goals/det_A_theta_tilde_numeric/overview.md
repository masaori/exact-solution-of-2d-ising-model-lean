# 行列式と固有値の積の数値検算（参照用）

対象は `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` の
`note_det_A_theta_tilde_unused_by_chapter_goals` に保存した
`det A(θ̃_μ) = 1` と `λ_{+,μ}λ_{-,μ} = 1` である。
もとの結合定数と半整数運動量の組について、両辺の残差を確かめる。
本文に残る二つの等式と `γ₁ > 1` は
`sagemath/check/048_claim_A_theta_tilde/check_04_det_and_gamma1.sage` が確かめる。

実行するにはこのディレクトリで `sage check_det_and_product.sage` を打つ。
