# 共役添字でのガンマ係数の絶対値

**対象ラベル**: `check_r_conjugate_index`

本文 `structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の `evenfermi_claim_check_r_conjugate_index` と、Lean `Ising2D.checkR_conj` に対応する。

`check_chain.sage` は、`a_ν=b_μ` の二段を円分体で、`r_ν=|a_ν|` から `r_μ` までの十三段の平方根の中身を `QQ[x,y]` で確かめる。平方根を含む両端は実代数的数 `AA` で比較する。結合定数四組、`M_col=2..8` の全添字、計140組を調べ、`QQbar` の絶対値とも独立に照合する。

実行: `bash sagemath/tools/run-all-checks.sh check_r_conjugate_index`
