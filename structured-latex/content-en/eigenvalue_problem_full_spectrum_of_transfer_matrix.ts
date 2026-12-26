import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * Part "Eigenvalue problem", chapter "W: all eigenvalues, and the finite-lattice Z". Arranged in dependency order within the chapter.
 * Among the simultaneous eigenspaces im Q̌_ϵ on the (+) side and im Q̂_ϵ on the (−) side, those that the selection rules put into F^{(+)}, F^{(−)} get weight 1,
 * the others get weight 0, and W is split into the weighted sum. From this we obtain all eigenvalues of W and their multiplicities, tr(W^n),
 * and the four-term formula for Z at finite M_col, N_row.
 */

export default defineBlocks([
  {
    id: "heading_chapter_full_spectrum_of_transfer_matrix",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`W\text{: all eigenvalues, and the finite-lattice } Z` },
    labels: [],
  },
  {
    id: "full_spectrum_remark_overview",
    kind: "remark",
    title: { tex: String.raw`W \text{: outline of finding all its eigenvalues and the four-term formula for } Z \text{}` },
    labels: [],
    statement: [
      paragraph([
        "The matrix ",
        math(String.raw`W`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        " coincides with ",
        math(String.raw`V^{(+)}`),
        " on the image ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " of ",
        math(String.raw`P^{(+)}`),
        " of ",
        ref("def_epsilon_projectors"),
        ", and with ",
        math(String.raw`V^{(-)}`),
        " on the image ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " of ",
        math(String.raw`P^{(-)}`),
        " of ",
        ref("def_epsilon_minus_projector"),
        " (",
        ref("symmetrized_transfer_matrix_on_sectors"),
        ", ",
        ref("symmetrized_transfer_matrix_on_minus_sector"),
        "). Both ",
        math(String.raw`V^{(+)}`),
        " and ",
        math(String.raw`V^{(-)}`),
        " are diagonalized by ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " one-dimensional joint eigenspaces, ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " and ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " respectively (",
        ref("eigenvalues_of_V_plus"),
        ", ",
        ref("eigenvalues_of_V_minus"),
        "). Among them, we choose by the selection rules (",
        ref("max_eigenvector_in_even_sector"),
        ", ",
        ref("selection_rule_of_V_minus_off_critical_point"),
        ", ",
        ref("selection_rule_of_V_minus_at_critical_point"),
        ") the ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " contained in ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " and the ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " contained in ",
        math(String.raw`\mathcal{F}^{(-)}`),
        "; putting both together gives the diagonalization of ",
        math(String.raw`W`),
        ". The outline is as follows.",
      ]),
      list([
        [
          "(i) On a matrix ",
          math(String.raw`Q`),
          " that commutes with ",
          math(String.raw`\varepsilon`),
          " and satisfies ",
          math(String.raw`\varepsilon Q = \eta Q`),
          " (",
          math(String.raw`\eta = \pm 1`),
          "), ",
          math(String.raw`P^{(+)}`),
          " acts as multiplication by ",
          math(String.raw`\tfrac12(1+\eta)`),
          ", and ",
          math(String.raw`P^{(-)}`),
          " acts as multiplication by ",
          math(String.raw`\tfrac12(1-\eta)`),
          " (",
          ref("epsilon_projectors_on_epsilon_eigen_matrix"),
          ", ",
          ref("epsilon_minus_projector_on_epsilon_eigen_matrix"),
          "). We call these coefficients the weights ",
          math(String.raw`\chi^{(+)}_\epsilon,\ \chi^{(-)}_\epsilon \in \{0, 1\}`),
          " of the joint eigenspaces (",
          ref("def_plus_sector_weight_of_check_Q"),
          ", ",
          ref("def_minus_sector_weight_of_hat_Q"),
          "; their values are given in ",
          ref("plus_sector_weight_by_value_of_eta"),
          ", ",
          ref("minus_sector_weight_by_value_of_hat_eta"),
          ").",
        ],
        [
          "(ii) We have ",
          math(String.raw`P^{(+)} = \sum_\epsilon \chi^{(+)}_\epsilon\check{Q}_\epsilon`),
          " and ",
          math(String.raw`P^{(-)} = \sum_\epsilon \chi^{(-)}_\epsilon\hat{Q}_\epsilon`),
          ", and together with ",
          math(String.raw`P^{(+)} + P^{(-)} = I`),
          ", the sum of the weighted projections is ",
          math(String.raw`I`),
          " (",
          ref("identity_as_weighted_sum_of_joint_eigenprojectors"),
          ").",
        ],
        [
          "(iii) ",
          math(String.raw`W`),
          " acts on the weighted projections as multiplication by ",
          math(String.raw`\check\Lambda_\epsilon`),
          " and ",
          math(String.raw`\hat\Lambda_\epsilon`),
          " (",
          ref("W_on_weighted_check_Q"),
          ", ",
          ref("W_on_weighted_hat_Q"),
          "), and on each side there are ",
          math(String.raw`2^{M_{\mathrm{col}}-1}`),
          " terms whose weight is ",
          math(String.raw`1`),
          " (",
          ref("count_of_plus_sector_weights"),
          ", ",
          ref("count_of_minus_sector_weights"),
          ").",
        ],
        [
          "(iv) From this, the set of all eigenvalues of ",
          math(String.raw`W`),
          " is determined (",
          ref("full_spectrum_of_symmetrized_transfer_matrix"),
          "), and so are the eigenspace for each eigenvalue (",
          ref("eigenspace_of_W_is_image_of_eigenprojector"),
          ") and its multiplicity (the trace of the projection onto the eigenspace; ",
          ref("trace_of_eigenprojector_of_W_is_multiplicity"),
          ", ",
          ref("sum_of_multiplicities_over_distinct_eigenvalues_of_W"),
          "). The argument on multiplicities uses only products of matrices and traces, and does not use the general theory of dimension.",
        ],
        [
          "(v) From the same decomposition, ",
          math(String.raw`\mathrm{tr}(W^n)`),
          " becomes the sum of the ",
          math(String.raw`n`),
          "-th powers of all eigenvalues (",
          ref("trace_of_W_power_via_full_spectrum"),
          "), and rewriting the sums of exponentials over ",
          math(String.raw`\{0,1\}^{M_{\mathrm{col}}}`),
          " as products of ",
          math(String.raw`\cosh`),
          " and ",
          math(String.raw`\sinh`),
          " gives the four-term formula for ",
          math(String.raw`\mathrm{tr}(W^n)`),
          " (",
          ref("trace_of_W_power_four_term_formula"),
          "). At the critical point ",
          math(String.raw`e(0) = 0`),
          ", it is not determined which individual ",
          math(String.raw`\hat{Q}_\epsilon`),
          " are contained in ",
          math(String.raw`\mathcal{F}^{(-)}`),
          ", but since the values ",
          math(String.raw`\hat\Lambda_\epsilon`),
          " for two ",
          math(String.raw`\epsilon`),
          " that differ only in the zero-mode component are equal, the eigenvalues and the multiplicities are determined, and the formula holds as it is.",
        ],
        [
          "(vi) Setting ",
          math(String.raw`n = N_{\mathrm{row}}`),
          " and combining this with the fact that the partition function equals ",
          math(String.raw`\mathrm{tr}(W^{N_{\mathrm{row}}})`),
          " (",
          ref("Z_equals_trace_of_W"),
          "), we obtain the four-term formula for ",
          math(String.raw`Z`),
          " at finite ",
          math(String.raw`M_{\mathrm{col}}, N_{\mathrm{row}}`),
          " (",
          ref("partition_function_four_term_formula"),
          ").",
        ],
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: W の全固有値（SML (3.38) と直後の選択則）と有限の Z の 4 項の式（Kaufman の主結果）を求める一連のブロックの道筋として置いた。数値検証は個々のブロックに付ける。",
        "2026-12-11: Z_equals_trace_of_W を熱力学極限の部からこの章の partition_function_four_term_formula の直前へ移したので、(vi) から引いた。",
      ],
    },
  },
  {
    id: "full_spectrum_definition_signs_and_weight_of_binary_word",
    kind: "definition",
    title: { tex: String.raw`\text{The signs } u^{(e)} \text{ and the weight of a binary word } |\epsilon|` },
    labels: ["def_signs_and_weight_of_binary_word"],
    lean: ["Ising2D.binaryWordSign", "Ising2D.binaryWordWeight"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`e \in \{0,1\}`),
        " set ",
        math(String.raw`u^{(1)} := 1,\ u^{(0)} := -1 \in \mathbb{R}`),
        ". Let ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        ", and for ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        " (the notation of ",
        ref("def_sum_over_binary_words"),
        ") set ",
        math(String.raw`|\epsilon| := \#\{j \in \{1,\dots,r\} \mid \epsilon_j = 1\}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 sign_product_over_binary_word_is_parity の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_sign_product_over_binary_word_is_parity",
    kind: "claim",
    title: { tex: String.raw`\prod_{j=1}^{r} u^{(\epsilon_j)} = (-1)^{r-|\epsilon|}` },
    labels: ["sign_product_over_binary_word_is_parity"],
    lean: ["Ising2D.sign_product_over_binary_word_is_parity"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        ", and use ",
        math(String.raw`u^{(1)}, u^{(0)} \in \mathbb{R}`),
        " of ",
        ref("def_signs_and_weight_of_binary_word"),
        " and ",
        math(String.raw`|\epsilon|`),
        " for ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ". Since ",
        math(String.raw`0 \leq |\epsilon| \leq r`),
        ", we have ",
        math(String.raw`r - |\epsilon| \in \mathbb{Z}_{\geq 0}`),
        ", and",
      ]),
      displayMath(String.raw`\prod_{j=1}^{r} u^{(\epsilon_j)} = (-1)^{r-|\epsilon|}`),
      paragraph([
        "holds. The product is that of ",
        ref("def_finite_product_of_real_numbers"),
        ", and the power is the power of a real number of ",
        ref("def_power_of_real_number"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "For ",
        math(String.raw`k \in \{1,\dots,r\}`),
        " set ",
        math(String.raw`|\epsilon|_k := \#\{j \in \{1,\dots,k\} \mid \epsilon_j = 1\}`),
        ". By the definitions of the counts ",
        math(String.raw`|\epsilon|_k`),
        " and ",
        math(String.raw`|\epsilon|`),
        " of ",
        ref("def_signs_and_weight_of_binary_word"),
        ", ",
        math(String.raw`|\epsilon|_r = |\epsilon|`),
        ", ",
        math(String.raw`|\epsilon|_1 = \epsilon_1`),
        ", ",
        math(String.raw`|\epsilon|_{k+1} = |\epsilon|_k + \epsilon_{k+1}`),
        ", and ",
        math(String.raw`0 \leq |\epsilon|_k \leq k`),
        ". We show ",
        math(String.raw`\prod_{j=1}^{k} u^{(\epsilon_j)} = (-1)^{k-|\epsilon|_k}`),
        " by induction on ",
        math(String.raw`k`),
        ". For ",
        math(String.raw`k = 1`),
        ", if ",
        math(String.raw`\epsilon_1 = 1`),
        ", then ",
        math(String.raw`|\epsilon|_1 = 1`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} u^{(\epsilon_j)}
&= u^{(\epsilon_1)}
&&(\because\ \blkref{def_finite_product_of_real_numbers}) \\
&= u^{(1)}
&&(\because\ \epsilon_1 = 1) \\
&= 1
&&(\because\ \blkref{def_signs_and_weight_of_binary_word}\ \text{:}\ u^{(1)}\ \text{as set}) \\
&= (-1)^{0}
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^0 := 1\ \text{from the right-hand side to the left-hand side}) \\
&= (-1)^{1-|\epsilon|_1}
&&(\because\ |\epsilon|_1 = 1)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`\epsilon_1 = 0`),
        ", then ",
        math(String.raw`|\epsilon|_1 = 0`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} u^{(\epsilon_j)}
&= u^{(\epsilon_1)}
&&(\because\ \blkref{def_finite_product_of_real_numbers}) \\
&= u^{(0)}
&&(\because\ \epsilon_1 = 0) \\
&= -1
&&(\because\ \blkref{def_signs_and_weight_of_binary_word}\ \text{:}\ u^{(0)}\ \text{as set}) \\
&= 1\cdot(-1)
&&(\because\ \mathbb{R}\ \text{: multiplicative identity}) \\
&= (-1)^{0}(-1)
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^0 := 1\ \text{from the right-hand side to the left-hand side}) \\
&= (-1)^{1}
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ (m \to 0)\ \text{from the right-hand side to the left-hand side}) \\
&= (-1)^{1-|\epsilon|_1}
&&(\because\ |\epsilon|_1 = 0)
\end{aligned}`),
      paragraph([
        "Suppose that it holds for ",
        math(String.raw`k < r`),
        ". If ",
        math(String.raw`\epsilon_{k+1} = 1`),
        ", then ",
        math(String.raw`(k+1) - |\epsilon|_{k+1} = k - |\epsilon|_k`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{k+1} u^{(\epsilon_j)}
&= \Bigl(\prod_{j=1}^{k} u^{(\epsilon_j)}\Bigr)u^{(\epsilon_{k+1})}
&&(\because\ \blkref{def_finite_product_of_real_numbers}) \\
&= (-1)^{k-|\epsilon|_k}\,u^{(\epsilon_{k+1})}
&&(\because\ \text{induction hypothesis}) \\
&= (-1)^{k-|\epsilon|_k}\,u^{(1)}
&&(\because\ \epsilon_{k+1} = 1) \\
&= (-1)^{k-|\epsilon|_k}\cdot 1
&&(\because\ \blkref{def_signs_and_weight_of_binary_word}\ \text{:}\ u^{(1)}\ \text{as set}) \\
&= (-1)^{k-|\epsilon|_k}
&&(\because\ \mathbb{R}\ \text{: multiplicative identity}) \\
&= (-1)^{(k+1)-|\epsilon|_{k+1}}
&&(\because\ (k+1) - |\epsilon|_{k+1} = k - |\epsilon|_k)
\end{aligned}`),
      paragraph([
        "If ",
        math(String.raw`\epsilon_{k+1} = 0`),
        ", then ",
        math(String.raw`(k+1) - |\epsilon|_{k+1} = (k - |\epsilon|_k) + 1`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{k+1} u^{(\epsilon_j)}
&= \Bigl(\prod_{j=1}^{k} u^{(\epsilon_j)}\Bigr)u^{(\epsilon_{k+1})}
&&(\because\ \blkref{def_finite_product_of_real_numbers}) \\
&= (-1)^{k-|\epsilon|_k}\,u^{(\epsilon_{k+1})}
&&(\because\ \text{induction hypothesis}) \\
&= (-1)^{k-|\epsilon|_k}\,u^{(0)}
&&(\because\ \epsilon_{k+1} = 0) \\
&= (-1)^{k-|\epsilon|_k}(-1)
&&(\because\ \blkref{def_signs_and_weight_of_binary_word}\ \text{:}\ u^{(0)}\ \text{as set}) \\
&= (-1)^{(k-|\epsilon|_k)+1}
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ (m \to k-|\epsilon|_k)\ \text{from the right-hand side to the left-hand side}) \\
&= (-1)^{(k+1)-|\epsilon|_{k+1}}
&&(\because\ (k+1) - |\epsilon|_{k+1} = (k - |\epsilon|_k) + 1)
\end{aligned}`),
      paragraph([
        "Hence it also holds for ",
        math(String.raw`k+1`),
        ". The claim follows from ",
        math(String.raw`k = r`),
        " and ",
        math(String.raw`|\epsilon|_r = |\epsilon|`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: tr(εV^{(−)}) の証明（trace_of_epsilon_V_minus_via_hat_eigenvalues の Step 2）では同じ帰納法を ℂ の冪で証明の中に置いていた。Z の 4 項の式で符号つきの和を ℝ のまま扱うため、ℝ の冪の主張として立てた。数値検証: sagemath/check/sign_product_over_binary_word_is_parity/。",
        "2026-12-10（1 行 1 根拠）: ϵ_{k+1} の置き方と u の置き方を一つの行で使っていた行を、根拠ごとに 1 行に割った。数学は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_sum_over_binary_words_of_real_ones",
    kind: "claim",
    title: { tex: String.raw`\sum_{\epsilon \in \{0,1\}^{r}} 1 = 2^{r}` },
    labels: ["sum_over_binary_words_of_real_ones"],
    lean: ["Ising2D.sum_over_binary_words_of_real_ones"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        ",",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} 1 = 2^{r}`),
      paragraph([
        "holds. The left-hand side is the sum of ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        " (all of whose terms are ",
        math(String.raw`1 \in \mathbb{R}`),
        "), the right-hand side is the power of ",
        ref("def_power_of_real_number"),
        ", and ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We show this by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{1}} 1
&= 1 + 1
&&(\because\ \blkref{def_sum_over_binary_words_of_real_numbers}\ \text{, the case}\ r = 1\ \text{}) \\
&= 2
&&(\because\ 2 = 1 + 1\ \text{as set}) \\
&= 1\cdot 2
&&(\because\ \mathbb{R}\ \text{: multiplicative identity}) \\
&= 2^{0}\cdot 2
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^0 := 1\ \text{from the right-hand side to the left-hand side}) \\
&= 2^{1}
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ (m \to 0)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "If it holds for ",
        math(String.raw`r`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{r+1}} 1
&= \sum_{\epsilon' \in \{0,1\}^{r}} (1 + 1)
&&(\because\ \blkref{def_sum_over_binary_words_of_real_numbers}\ \text{, the case}\ r+1\ \text{}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} 2
&&(\because\ 2 = 1 + 1\ \text{as set, from the right-hand side to the left-hand side, applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} 1\cdot 2
&&(\because\ \mathbb{R}\ \text{: multiplicative identity, from the right-hand side to the left-hand side, applied to each term simultaneously}) \\
&= \Bigl(\sum_{\epsilon' \in \{0,1\}^{r}} 1\Bigr)\cdot 2
&&(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ (x_{\epsilon'} \to 1,\ c \to 2)\ \text{from the right-hand side to the left-hand side}) \\
&= 2^{r}\cdot 2
&&(\because\ \text{induction hypothesis}) \\
&= 2^{r+1}
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ (m \to r)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["Hence it also holds for ", math(String.raw`r+1`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 選択則で選んだ同時固有空間の個数を数えるために足した。数値検証: sagemath/check/sum_over_binary_words_of_real_ones/。",
        "2026-12-10（1 行 1 根拠）: 1 + 1 = 2 と 2 = 1·2 を一つの行で使っていた行を、根拠ごとに 1 行に割った。数学は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_linearity_of_sum_over_binary_words_of_complex_numbers",
    kind: "claim",
    title: { tex: String.raw`\sum_\epsilon (a z_\epsilon + b w_\epsilon) = a\sum_\epsilon z_\epsilon + b\sum_\epsilon w_\epsilon` },
    labels: ["linearity_of_sum_over_binary_words_of_complex_numbers"],
    lean: ["Ising2D.linearity_of_sum_over_binary_words_of_complex_numbers"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`a, b \in \mathbb{C}`),
        ", and ",
        math(String.raw`z_\epsilon, w_\epsilon \in \mathbb{C}`),
        " indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ",",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} \left(a z_\epsilon + b w_\epsilon\right)
= a\sum_{\epsilon \in \{0,1\}^{r}} z_\epsilon + b\sum_{\epsilon \in \{0,1\}^{r}} w_\epsilon`),
      paragraph([
        "holds. The sums are those of ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We show this by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{1}} \left(a z_\epsilon + b w_\epsilon\right)
&= \left(a z_{(1)} + b w_{(1)}\right) + \left(a z_{(0)} + b w_{(0)}\right)
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{, the case}\ r = 1\ \text{}) \\
&= a z_{(1)} + \left(b w_{(1)} + \left(a z_{(0)} + b w_{(0)}\right)\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition}) \\
&= a z_{(1)} + \left(\left(b w_{(1)} + a z_{(0)}\right) + b w_{(0)}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition, from the right-hand side to the left-hand side}) \\
&= a z_{(1)} + \left(\left(a z_{(0)} + b w_{(1)}\right) + b w_{(0)}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of addition}) \\
&= a z_{(1)} + \left(a z_{(0)} + \left(b w_{(1)} + b w_{(0)}\right)\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition}) \\
&= \left(a z_{(1)} + a z_{(0)}\right) + \left(b w_{(1)} + b w_{(0)}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition, from the right-hand side to the left-hand side}) \\
&= a\left(z_{(1)} + z_{(0)}\right) + b\left(w_{(1)} + w_{(0)}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: left distributivity, from the right-hand side to the left-hand side, applied to the two terms simultaneously}) \\
&= a\sum_{\epsilon \in \{0,1\}^{1}} z_\epsilon + b\sum_{\epsilon \in \{0,1\}^{1}} w_\epsilon
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{, the case}\ r = 1\ \text{, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "Suppose that it holds for ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`\epsilon' \in \{0,1\}^{r}`),
        ", setting ",
        math(String.raw`z'_{\epsilon'} := z_{(\epsilon',1)} + z_{(\epsilon',0)}`),
        " and ",
        math(String.raw`w'_{\epsilon'} := w_{(\epsilon',1)} + w_{(\epsilon',0)}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{r+1}} \left(a z_\epsilon + b w_\epsilon\right)
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\left(a z_{(\epsilon',1)} + b w_{(\epsilon',1)}\right) + \left(a z_{(\epsilon',0)} + b w_{(\epsilon',0)}\right)\Bigr)
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{, the case}\ r+1\ \text{}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(a z_{(\epsilon',1)} + \left(b w_{(\epsilon',1)} + \left(a z_{(\epsilon',0)} + b w_{(\epsilon',0)}\right)\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition, applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(a z_{(\epsilon',1)} + \left(\left(b w_{(\epsilon',1)} + a z_{(\epsilon',0)}\right) + b w_{(\epsilon',0)}\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition, from the right-hand side to the left-hand side, applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(a z_{(\epsilon',1)} + \left(\left(a z_{(\epsilon',0)} + b w_{(\epsilon',1)}\right) + b w_{(\epsilon',0)}\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of addition, applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(a z_{(\epsilon',1)} + \left(a z_{(\epsilon',0)} + \left(b w_{(\epsilon',1)} + b w_{(\epsilon',0)}\right)\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition, applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\left(a z_{(\epsilon',1)} + a z_{(\epsilon',0)}\right) + \left(b w_{(\epsilon',1)} + b w_{(\epsilon',0)}\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition, from the right-hand side to the left-hand side, applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(a\left(z_{(\epsilon',1)} + z_{(\epsilon',0)}\right) + b\left(w_{(\epsilon',1)} + w_{(\epsilon',0)}\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: left distributivity, from the right-hand side to the left-hand side, applied at 2 places in each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \left(a z'_{\epsilon'} + b w'_{\epsilon'}\right)
&&(\because\ z', w'\ \text{as set, from the right-hand side to the left-hand side, applied to each term simultaneously}) \\
&= a\sum_{\epsilon' \in \{0,1\}^{r}} z'_{\epsilon'} + b\sum_{\epsilon' \in \{0,1\}^{r}} w'_{\epsilon'}
&&(\because\ \text{induction hypothesis}\ (z_\epsilon \to z'_{\epsilon'},\ w_\epsilon \to w'_{\epsilon'})) \\
&= a\sum_{\epsilon' \in \{0,1\}^{r}} \left(z_{(\epsilon',1)} + z_{(\epsilon',0)}\right) + b\sum_{\epsilon' \in \{0,1\}^{r}} \left(w_{(\epsilon',1)} + w_{(\epsilon',0)}\right)
&&(\because\ z', w'\ \text{as set, applied to each term simultaneously}) \\
&= a\sum_{\epsilon \in \{0,1\}^{r+1}} z_\epsilon + b\sum_{\epsilon \in \{0,1\}^{r+1}} w_\epsilon
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{, the case}\ r+1\ \text{, from the right-hand side to the left-hand side, applied to the two sums simultaneously})
\end{aligned}`),
      paragraph(["Hence it also holds for ", math(String.raw`r+1`), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: tr(W^n) の重み付きの和を cosh・sinh の積の和へ分けるために足した。数値検証: sagemath/check/linearity_of_sum_over_binary_words_of_complex_numbers/。",
        "2026-12-10（1 行 1 根拠）: r = 1 の場合と帰納法の段で、結合律・交換律・分配律と z'・w' の置き方を一つの行で使っていた行を、根拠ごとに 1 行に割った。数学は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_sum_over_binary_words_of_exponentials_is_product_of_cosh",
    kind: "claim",
    title: { tex: String.raw`\sum_{\epsilon} \exp\!\Bigl(\sum_j a_j\left(\epsilon_j - \tfrac12\right)\Bigr) = \prod_j 2\cosh\frac{a_j}{2}` },
    labels: ["sum_over_binary_words_of_exponentials_is_product_of_cosh"],
    lean: ["Ising2D.sum_over_binary_words_of_exponentials_is_product_of_cosh"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`a_1, \dots, a_r \in \mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} \exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
= \prod_{j=1}^{r} 2\cosh\!\left(\frac{a_j}{2}\right)`),
      paragraph([
        "holds. On the left-hand side, the outer sum is that of ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        " and the inner sum is that of ",
        ref("def_finite_sum_of_real_numbers"),
        "; the product is that of ",
        ref("def_finite_product_of_real_numbers"),
        ", ",
        math(String.raw`\exp`),
        " is the real exp of ",
        ref("def_scalar_exp"),
        ", and ",
        math(String.raw`\cosh`),
        " is that of ",
        ref("def_cosh_sinh"),
        ". Since the value of ",
        math(String.raw`\exp`),
        " is a limit of partial sums, we use ",
        math(String.raw`\mathbb{R}`),
        " here (escape via the evaluation of the exponential).",
      ]),
    ],
    proof: [
      paragraph([
        "For ",
        math(String.raw`j \in \{1,\dots,r\}`),
        " and ",
        math(String.raw`e \in \{0,1\}`),
        ", set ",
        math(String.raw`v_j^{(e)} := \exp\!\left(a_j\left(e - \tfrac12\right)\right) \in \mathbb{R}`),
        ". For ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
&= \prod_{j=1}^{r} \exp\!\left(a_j\left(\epsilon_j - \tfrac12\right)\right)
&&(\because\ \blkref{real_exp_of_finite_sum}\ (m \to r,\ x_j \to a_j(\epsilon_j - \tfrac12))) \\
&= \prod_{j=1}^{r} v_j^{(\epsilon_j)}
&&(\because\ v_j^{(e)}\ \text{as set}\ (e \to \epsilon_j)\ \text{, applied to each factor simultaneously})
\end{aligned}`),
      paragraph(["holds. We substitute this into each term of the sum."]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{r}} \exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
&= \sum_{\epsilon \in \{0,1\}^{r}} \prod_{j=1}^{r} v_j^{(\epsilon_j)}
&&(\because\ \text{the preceding chain, applied to each term simultaneously}) \\
&= \prod_{j=1}^{r} \left(v_j^{(1)} + v_j^{(0)}\right)
&&(\because\ \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (a_j^{(e)} \to v_j^{(e)})\ \text{from the right-hand side to the left-hand side}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\left(1 - \tfrac12\right)\right) + \exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ v_j^{(e)}\ \text{as set}\ (e \to 1,\ e \to 0)\ \text{, applied to each factor simultaneously}\text{. }\blkref{inclusion_zz_to_rr_of_one}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) + \exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ \blkref{real_one_minus_half_is_half}\ \text{applied to each factor simultaneously}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) + \exp\!\left(a_j\left(-\tfrac12\right)\right)\right)
&&(\because\ \mathbb{R}\ \text{:}\ 0 - \tfrac12 = -\tfrac12\ \text{, applied to each factor simultaneously}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) + \exp\!\left(-\left(a_j\cdot\tfrac12\right)\right)\right)
&&(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to a_j,\ t \to \tfrac12)\ \text{applied to each factor simultaneously}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(\frac{a_j}{2}\right) + \exp\!\left(-\frac{a_j}{2}\right)\right)
&&(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to a_j)\ \text{applied at 2 places in each factor simultaneously}) \\
&= \prod_{j=1}^{r} 2\cdot\frac{\exp\!\left(\frac{a_j}{2}\right) + \exp\!\left(-\frac{a_j}{2}\right)}{2}
&&(\because\ \blkref{real_twice_quotient_by_two_is_original}\ \text{from the right-hand side to the left-hand side, applied to each factor simultaneously}) \\
&= \prod_{j=1}^{r} 2\cosh\!\left(\frac{a_j}{2}\right)
&&(\because\ \blkref{def_cosh_sinh}\ \text{:}\ \cosh\ (x \to \tfrac{a_j}{2})\ \text{from the right-hand side to the left-hand side, applied to each factor simultaneously})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: tr((V^{(±)})^n) を cosh の積に直すために足した。trace_of_check_Vprime・trace_of_hat_Vprime の証明の中にある計算を、指数の係数を任意の実数 a_j にして主張として立てたものである。数値検証: sagemath/check/sum_over_binary_words_of_exponentials_is_product_of_cosh/。",
        "2026-12-10（1 行 1 根拠）: 二つの根拠を一つの行で使っていた行を、根拠ごとに 1 行に割った。数学は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_signed_sum_over_binary_words_of_exponentials_is_product_of_sinh",
    kind: "claim",
    title: { tex: String.raw`\sum_{\epsilon} (-1)^{r-|\epsilon|}\exp\!\Bigl(\sum_j a_j\left(\epsilon_j - \tfrac12\right)\Bigr) = \prod_j 2\sinh\frac{a_j}{2}` },
    labels: ["signed_sum_over_binary_words_of_exponentials_is_product_of_sinh"],
    lean: ["Ising2D.signed_sum_over_binary_words_of_exponentials_is_product_of_sinh"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`a_1, \dots, a_r \in \mathbb{R}`),
        ", and let ",
        math(String.raw`|\epsilon|`),
        " be as in ",
        ref("def_signs_and_weight_of_binary_word"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} (-1)^{r-|\epsilon|}\exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
= \prod_{j=1}^{r} 2\sinh\!\left(\frac{a_j}{2}\right)`),
      paragraph([
        "holds. On the left-hand side, the outer sum is that of ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        " and the inner sum is that of ",
        ref("def_finite_sum_of_real_numbers"),
        "; the product is that of ",
        ref("def_finite_product_of_real_numbers"),
        ", ",
        math(String.raw`\exp`),
        " is the real exp of ",
        ref("def_scalar_exp"),
        ", the power is that of ",
        ref("def_power_of_real_number"),
        ", and ",
        math(String.raw`\sinh`),
        " is that of ",
        ref("def_cosh_sinh"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Let ",
        math(String.raw`u^{(e)}`),
        " be as in ",
        ref("def_signs_and_weight_of_binary_word"),
        ", and for ",
        math(String.raw`j \in \{1,\dots,r\}`),
        " and ",
        math(String.raw`e \in \{0,1\}`),
        " set ",
        math(String.raw`w_j^{(e)} := u^{(e)}\exp\!\left(a_j\left(e - \tfrac12\right)\right) \in \mathbb{R}`),
        ". For ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(-1)^{r-|\epsilon|}\exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
&= \Bigl(\prod_{j=1}^{r} u^{(\epsilon_j)}\Bigr)\exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
&&(\because\ \blkref{sign_product_over_binary_word_is_parity}\ \text{from the right-hand side to the left-hand side}) \\
&= \Bigl(\prod_{j=1}^{r} u^{(\epsilon_j)}\Bigr)\prod_{j=1}^{r} \exp\!\left(a_j\left(\epsilon_j - \tfrac12\right)\right)
&&(\because\ \blkref{real_exp_of_finite_sum}\ (m \to r,\ x_j \to a_j(\epsilon_j - \tfrac12))) \\
&= \prod_{j=1}^{r} \left(u^{(\epsilon_j)}\exp\!\left(a_j\left(\epsilon_j - \tfrac12\right)\right)\right)
&&(\because\ \blkref{finite_product_of_real_products}\ (m \to r,\ x_j \to u^{(\epsilon_j)},\ y_j \to \exp(a_j(\epsilon_j - \tfrac12)))\ \text{from the right-hand side to the left-hand side}) \\
&= \prod_{j=1}^{r} w_j^{(\epsilon_j)}
&&(\because\ w_j^{(e)}\ \text{as set}\ (e \to \epsilon_j)\ \text{, applied to each factor simultaneously})
\end{aligned}`),
      paragraph(["holds. We substitute this into each term of the sum."]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{r}} (-1)^{r-|\epsilon|}\exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
&= \sum_{\epsilon \in \{0,1\}^{r}} \prod_{j=1}^{r} w_j^{(\epsilon_j)}
&&(\because\ \text{the preceding chain, applied to each term simultaneously}) \\
&= \prod_{j=1}^{r} \left(w_j^{(1)} + w_j^{(0)}\right)
&&(\because\ \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (a_j^{(e)} \to w_j^{(e)})\ \text{from the right-hand side to the left-hand side}) \\
&= \prod_{j=1}^{r} \left(u^{(1)}\exp\!\left(a_j\left(1 - \tfrac12\right)\right) + u^{(0)}\exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ w_j^{(e)}\ \text{as set}\ (e \to 1,\ e \to 0)\ \text{, applied to each factor simultaneously}\text{. }\blkref{inclusion_zz_to_rr_of_one}) \\
&= \prod_{j=1}^{r} \left(1\cdot\exp\!\left(a_j\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ u^{(e)}\ \text{as set}\ (e \to 1,\ e \to 0)\ \text{, applied to each factor simultaneously}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ \mathbb{R}\ \text{: multiplicative identity, applied to each factor simultaneously}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\left(1 - \tfrac12\right)\right) + \left(-\exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)\right)
&&(\because\ \blkref{real_minus_one_times_is_negation}\ \text{applied to each factor simultaneously}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\left(1 - \tfrac12\right)\right) - \exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ \blkref{def_real_difference}\ \text{from the right-hand side to the left-hand side, applied to each factor simultaneously}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) - \exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ \blkref{real_one_minus_half_is_half}\ \text{applied to each factor simultaneously}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) - \exp\!\left(a_j\left(-\tfrac12\right)\right)\right)
&&(\because\ \mathbb{R}\ \text{:}\ 0 - \tfrac12 = -\tfrac12\ \text{, applied to each factor simultaneously}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) - \exp\!\left(-\left(a_j\cdot\tfrac12\right)\right)\right)
&&(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to a_j,\ t \to \tfrac12)\ \text{applied to each factor simultaneously}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(\frac{a_j}{2}\right) - \exp\!\left(-\frac{a_j}{2}\right)\right)
&&(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to a_j)\ \text{applied at 2 places in each factor simultaneously}) \\
&= \prod_{j=1}^{r} 2\cdot\frac{\exp\!\left(\frac{a_j}{2}\right) - \exp\!\left(-\frac{a_j}{2}\right)}{2}
&&(\because\ \blkref{real_twice_quotient_by_two_is_original}\ \text{from the right-hand side to the left-hand side, applied to each factor simultaneously}) \\
&= \prod_{j=1}^{r} 2\sinh\!\left(\frac{a_j}{2}\right)
&&(\because\ \blkref{def_cosh_sinh}\ \text{:}\ \sinh\ (x \to \tfrac{a_j}{2})\ \text{from the right-hand side to the left-hand side, applied to each factor simultaneously})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: tr(ε(V^{(±)})^n) を sinh の積に直すために足した。trace_of_epsilon_V_minus_via_hat_eigenvalues の Step 4 の計算を、指数の係数を任意の実数 a_j にし、符号を ℝ の冪 (−1)^{r−|ϵ|} で持つ主張として立てたものである。数値検証: sagemath/check/signed_sum_over_binary_words_of_exponentials_is_product_of_sinh/。",
        "2026-12-10（1 行 1 根拠）: w・u の置き方、1 と −1 の差、1 − ½・0 − ½、符号と ½ を一つの行で使っていた行を、根拠ごとに 1 行に割った。数学は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_epsilon_projectors_on_epsilon_eigen_matrix",
    kind: "claim",
    title: { tex: String.raw`\varepsilon Q = Q\varepsilon = \eta Q \ \Longrightarrow\ P^{(+)}Q = QP^{(+)} = \tfrac12(1 + \eta)Q` },
    labels: ["epsilon_projectors_on_epsilon_eigen_matrix"],
    lean: ["Ising2D.epsilon_projectors_on_epsilon_eigen_matrix"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ", and use ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        " and ",
        math(String.raw`P^{(+)}`),
        " of ",
        ref("def_epsilon_projectors"),
        ". Suppose that ",
        math(String.raw`Q \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " and ",
        math(String.raw`\eta \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " satisfy",
      ]),
      displayMath(String.raw`\varepsilon Q = Q\varepsilon = \eta Q`),
      paragraph([
        "Let ",
        math(String.raw`\tfrac12`),
        " denote the element of ",
        math(String.raw`\mathbb{C}`),
        " to which ",
        ref("inclusion_rr_to_cc"),
        " sends the real number ",
        math(String.raw`\tfrac12`),
        ". Then",
      ]),
      displayMath(String.raw`P^{(+)}Q = QP^{(+)} = \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        ". Preparation (",
        math(String.raw`aQ + bQ = (a + b)Q`),
        " for ",
        math(String.raw`a, b \in \mathbb{C}`),
        "). For ",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(aQ + bQ\right)_{kl}
&= \left(aQ\right)_{kl} + \left(bQ\right)_{kl}
&&(\because\ \blkref{def_matrix_sum}) \\
&= aQ_{kl} + bQ_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{applied to the two terms simultaneously}) \\
&= (a + b)Q_{kl}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity}) \\
&= \left((a + b)Q\right)_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["so all the entries are equal. The product from the left:"]),
      displayMath(String.raw`\begin{aligned}
P^{(+)}Q
&= \left(\tfrac12\left(I + \varepsilon\right)\right)Q
&&(\because\ \blkref{def_epsilon_projectors}) \\
&= \tfrac12\left(\left(I + \varepsilon\right)Q\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to \tfrac12,\ A \to I + \varepsilon,\ B \to Q)) \\
&= \tfrac12\left(IQ + \varepsilon Q\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ (A \to I,\ B \to \varepsilon,\ C \to Q)) \\
&= \tfrac12\left(Q + \varepsilon Q\right)
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \tfrac12\left(Q + \eta Q\right)
&&(\because\ \text{the assumption}\ \varepsilon Q = \eta Q) \\
&= \tfrac12\left(1_{\mathbb{C}}Q + \eta Q\right)
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{from the right-hand side to the left-hand side}) \\
&= \tfrac12\left(\left(1_{\mathbb{C}} + \eta\right)Q\right)
&&(\because\ \text{Preparation}\ (a \to 1_{\mathbb{C}},\ b \to \eta)) \\
&= \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{scalar_multiple_is_associative}\ (a \to \tfrac12,\ b \to 1_{\mathbb{C}} + \eta,\ A \to Q))
\end{aligned}`),
      paragraph(["The product from the right:"]),
      displayMath(String.raw`\begin{aligned}
QP^{(+)}
&= Q\left(\tfrac12\left(I + \varepsilon\right)\right)
&&(\because\ \blkref{def_epsilon_projectors}) \\
&= \tfrac12\left(Q\left(I + \varepsilon\right)\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to \tfrac12,\ A \to Q,\ B \to I + \varepsilon)) \\
&= \tfrac12\left(QI + Q\varepsilon\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (A \to Q,\ B \to I,\ C \to \varepsilon)) \\
&= \tfrac12\left(Q + Q\varepsilon\right)
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \tfrac12\left(Q + \eta Q\right)
&&(\because\ \text{the assumption}\ Q\varepsilon = \eta Q) \\
&= \tfrac12\left(1_{\mathbb{C}}Q + \eta Q\right)
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{from the right-hand side to the left-hand side}) \\
&= \tfrac12\left(\left(1_{\mathbb{C}} + \eta\right)Q\right)
&&(\because\ \text{Preparation}\ (a \to 1_{\mathbb{C}},\ b \to \eta)) \\
&= \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{scalar_multiple_is_associative}\ (a \to \tfrac12,\ b \to 1_{\mathbb{C}} + \eta,\ A \to Q))
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側の Q̌_ϵ と (−) の側の Q̂_ϵ の両方に使うため、ε と可換で ε の固有値が決まる行列一般について述べた。数値検証: sagemath/check/epsilon_projectors_on_epsilon_eigen_matrix/。",
        "2026-12-10（書式の直し）: P^{(−)} の側の主張を epsilon_minus_projector_on_epsilon_eigen_matrix へ分けた。主張の末尾にあった「η = ±1 での ½(1 ± η) の値」は、重みの定義（def_plus_sector_weight_of_check_Q・def_minus_sector_weight_of_hat_Q）がそれぞれ述べているので除いた。準備の aQ + bQ = (a + b)Q を成分の鎖にし、右から掛けたものの鎖の省いていた 3 行を書いた。",
        "2026-12-10（値の主張の独立）: η = ±1 での ½(1 ± η) の値は、重みの定義から外して主張 plus_sector_weight_by_value_of_eta・minus_sector_weight_by_value_of_hat_eta に置いた。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_epsilon_minus_projector_on_epsilon_eigen_matrix",
    kind: "claim",
    title: { tex: String.raw`\varepsilon Q = Q\varepsilon = \eta Q \ \Longrightarrow\ P^{(-)}Q = QP^{(-)} = \tfrac12(1 - \eta)Q` },
    labels: ["epsilon_minus_projector_on_epsilon_eigen_matrix"],
    lean: ["Ising2D.epsilon_minus_projector_on_epsilon_eigen_matrix"],
    statement: [
      paragraph([
        "Take the same ",
        math(String.raw`M_{\mathrm{col}}`),
        ", ",
        math(String.raw`\varepsilon`),
        ", ",
        math(String.raw`Q`),
        ", ",
        math(String.raw`\eta`),
        ", and ",
        math(String.raw`\tfrac12`),
        " as in ",
        ref("epsilon_projectors_on_epsilon_eigen_matrix"),
        ", and use ",
        math(String.raw`P^{(-)}`),
        " of ",
        ref("def_epsilon_minus_projector"),
        ". Then",
      ]),
      displayMath(String.raw`P^{(-)}Q = QP^{(-)} = \left(\tfrac12\left(1_{\mathbb{C}} - \eta\right)\right)Q`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        ". Preparation 1 (subtracting ",
        math(String.raw`\tfrac12\left(1_{\mathbb{C}} + \eta\right)`),
        " from ",
        math(String.raw`1_{\mathbb{C}}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
1_{\mathbb{C}} - \tfrac12\left(1_{\mathbb{C}} + \eta\right)
&= 1_{\mathbb{C}} - \left(\tfrac12 1_{\mathbb{C}} + \tfrac12\eta\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity}) \\
&= 1_{\mathbb{C}} + \left(-\left(\tfrac12 1_{\mathbb{C}} + \tfrac12\eta\right)\right)
&&(\because\ \blkref{def_complex_difference}) \\
&= 1_{\mathbb{C}} + \left(\left(-\tfrac12 1_{\mathbb{C}}\right) + \left(-\tfrac12\eta\right)\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{implies}\ -(z + w) = (-z) + (-w)) \\
&= \left(1_{\mathbb{C}} + \left(-\tfrac12 1_{\mathbb{C}}\right)\right) + \left(-\tfrac12\eta\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition}) \\
&= \left(1_{\mathbb{C}} - \tfrac12 1_{\mathbb{C}}\right) - \tfrac12\eta
&&(\because\ \blkref{def_complex_difference}\ \text{from the right-hand side to the left-hand side, applied at 2 places simultaneously}) \\
&= \left(1_{\mathbb{C}} - \tfrac12\right) - \tfrac12\eta
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity}) \\
&= \left((1)_{\mathbb{C}} - \left(\tfrac12\right)_{\mathbb{C}}\right) - \tfrac12\eta
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{: the shorthand}\ 1_{\mathbb{C}} = (1)_{\mathbb{C}},\ \tfrac12 = \left(\tfrac12\right)_{\mathbb{C}}) \\
&= \left(1 - \tfrac12\right)_{\mathbb{C}} - \tfrac12\eta
&&(\because\ \blkref{real_inclusion_preserves_difference}) \\
&= \left(\tfrac12\right)_{\mathbb{C}} - \tfrac12\eta
&&(\because\ \blkref{real_one_minus_half_is_half}) \\
&= \tfrac12 - \tfrac12\eta
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{: the shorthand}\ \tfrac12 = \left(\tfrac12\right)_{\mathbb{C}}) \\
&= \tfrac12 1_{\mathbb{C}} - \tfrac12\eta
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, from the right-hand side to the left-hand side}) \\
&= \tfrac12\left(1_{\mathbb{C}} - \eta\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity, with}\ \blkref{def_complex_difference}\text{ and }\blkref{complex_times_negation_is_negation_of_product_in_cc}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["Preparation 2 (the sum of the products from the left)."]),
      displayMath(String.raw`\begin{aligned}
P^{(+)}Q + P^{(-)}Q
&= \left(P^{(+)} + P^{(-)}\right)Q
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ \text{from the right-hand side to the left-hand side}) \\
&= IQ
&&(\because\ \blkref{epsilon_projectors_sum_to_identity}) \\
&= Q
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`),
      paragraph(["Preparation 3 (the sum of the products from the right)."]),
      displayMath(String.raw`\begin{aligned}
QP^{(+)} + QP^{(-)}
&= Q\left(P^{(+)} + P^{(-)}\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ \text{from the right-hand side to the left-hand side}) \\
&= QI
&&(\because\ \blkref{epsilon_projectors_sum_to_identity}) \\
&= Q
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})
\end{aligned}`),
      paragraph(["The product from the left:"]),
      displayMath(String.raw`\begin{aligned}
P^{(-)}Q
&= Q - P^{(+)}Q
&&(\because\ \blkref{matrix_summand_from_sum_equation}\ (A \to P^{(+)}Q,\ B \to P^{(-)}Q,\ C \to Q)\ \text{applied to Preparation 2}) \\
&= 1_{\mathbb{C}}Q - P^{(+)}Q
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{from the right-hand side to the left-hand side}) \\
&= 1_{\mathbb{C}}Q - \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{epsilon_projectors_on_epsilon_eigen_matrix}) \\
&= \left(1_{\mathbb{C}} - \tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (a \to 1_{\mathbb{C}},\ b \to \tfrac12(1_{\mathbb{C}} + \eta),\ A \to Q)) \\
&= \left(\tfrac12\left(1_{\mathbb{C}} - \eta\right)\right)Q
&&(\because\ \text{Preparation 1})
\end{aligned}`),
      paragraph(["The product from the right:"]),
      displayMath(String.raw`\begin{aligned}
QP^{(-)}
&= Q - QP^{(+)}
&&(\because\ \blkref{matrix_summand_from_sum_equation}\ (A \to QP^{(+)},\ B \to QP^{(-)},\ C \to Q)\ \text{applied to Preparation 3}) \\
&= 1_{\mathbb{C}}Q - QP^{(+)}
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{from the right-hand side to the left-hand side}) \\
&= 1_{\mathbb{C}}Q - \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{epsilon_projectors_on_epsilon_eigen_matrix}) \\
&= \left(1_{\mathbb{C}} - \tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (a \to 1_{\mathbb{C}},\ b \to \tfrac12(1_{\mathbb{C}} + \eta),\ A \to Q)) \\
&= \left(\tfrac12\left(1_{\mathbb{C}} - \eta\right)\right)Q
&&(\because\ \text{Preparation 1})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: epsilon_projectors_on_epsilon_eigen_matrix の (2) だったものを、1 ブロック 1 主張にするため独立させた。数値検証: sagemath/check/epsilon_minus_projector_on_epsilon_eigen_matrix/。",
        "2026-12-10（1 行 1 根拠）: 準備 1 で 1_ℂ − ½ を (1 − ½)_ℂ に移す行が、ℝ から ℂ への埋め込みの略記を引かずに使っていたので、略記で書き直す行を根拠つきで足した。数学は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_definition_plus_sector_weight_of_check_Q",
    kind: "definition",
    title: { tex: String.raw`\mathrm{im}\,\check{Q}_\epsilon \text{: weight on the } \mathcal{F}^{(+)} \text{ side, } \chi^{(+)}_\epsilon` },
    labels: ["def_plus_sector_weight_of_check_Q"],
    lean: ["Ising2D.plusSectorWeight"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and use ",
        math(String.raw`\eta_\epsilon \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " (",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ") of ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (1). We define",
      ]),
      displayMath(String.raw`\chi^{(+)}_\epsilon := \tfrac12\left(1_{\mathbb{C}} + \eta_\epsilon\right) \in \mathbb{C}`),
      paragraph([
        "(where ",
        math(String.raw`\tfrac12`),
        " is the image under ",
        ref("inclusion_rr_to_cc"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 選択則で F^{(+)} に入る im Q̌_ϵ だけを和に残すための重みとして置いた。",
        "2026-12-10（1 ブロック 1 主張）: 定義の中に置いていた「η_ϵ = 1_ℂ なら χ^{(+)}_ϵ = 1_ℂ、η_ϵ = −1_ℂ なら χ^{(+)}_ϵ = 0_ℂ」という主張を、独立の主張 plus_sector_weight_by_value_of_eta に移した。定義は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_plus_sector_weight_by_value_of_eta",
    kind: "claim",
    title: { tex: String.raw`\chi^{(+)}_\epsilon \text{: if } \eta_\epsilon = 1_{\mathbb{C}} \text{, it is } 1_{\mathbb{C}}\text{; if } \eta_\epsilon = -1_{\mathbb{C}} \text{, it is } 0_{\mathbb{C}}` },
    labels: ["plus_sector_weight_by_value_of_eta"],
    lean: ["Ising2D.plus_sector_weight_by_value_of_eta"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", and use ",
        math(String.raw`\chi^{(+)}_\epsilon \in \mathbb{C}`),
        " of ",
        ref("def_plus_sector_weight_of_check_Q"),
        " and ",
        math(String.raw`\eta_\epsilon \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " of ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (1). Then",
      ]),
      displayMath(String.raw`\chi^{(+)}_\epsilon =
\begin{cases}
  1_{\mathbb{C}} & (\eta_\epsilon = 1_{\mathbb{C}}) \\
  0_{\mathbb{C}} & (\eta_\epsilon = -1_{\mathbb{C}})
\end{cases}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Let ",
        math(String.raw`\tfrac12 \in \mathbb{C}`),
        " be the image under ",
        ref("inclusion_rr_to_cc"),
        ". If ",
        math(String.raw`\eta_\epsilon = 1_{\mathbb{C}}`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(+)}_\epsilon
&= \tfrac12\left(1_{\mathbb{C}} + \eta_\epsilon\right)
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}) \\
&= \tfrac12\left(1_{\mathbb{C}} + 1_{\mathbb{C}}\right)
&&(\because\ \eta_\epsilon = 1_{\mathbb{C}}) \\
&= \tfrac12\,1_{\mathbb{C}} + \tfrac12\,1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: left distributivity}) \\
&= \tfrac12 + \tfrac12
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ (z \to \tfrac12)\ \text{applied to the two terms simultaneously}) \\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: the arithmetic operations, and}\ \tfrac12 + \tfrac12 = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "and if ",
        math(String.raw`\eta_\epsilon = -1_{\mathbb{C}}`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(+)}_\epsilon
&= \tfrac12\left(1_{\mathbb{C}} + \eta_\epsilon\right)
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}) \\
&= \tfrac12\left(1_{\mathbb{C}} + \left(-1_{\mathbb{C}}\right)\right)
&&(\because\ \eta_\epsilon = -1_{\mathbb{C}}) \\
&= \tfrac12\left(\left(-1_{\mathbb{C}}\right) + 1_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of addition}) \\
&= \tfrac12\,0_{\mathbb{C}}
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to 1_{\mathbb{C}})) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \tfrac12))
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: def_plus_sector_weight_of_check_Q の定義の中に置いていた η_ϵ = ±1_ℂ での χ^{(+)}_ϵ の値を、1 ブロック 1 主張にするため独立の主張にし、値を四則の鎖で示した。数値検証: sagemath/check/plus_sector_weight_by_value_of_eta/。",
      ],
    },
  },
  {
    id: "full_spectrum_definition_minus_sector_weight_of_hat_Q",
    kind: "definition",
    title: { tex: String.raw`\mathrm{im}\,\hat{Q}_\epsilon \text{: weight on the } \mathcal{F}^{(-)} \text{ side, } \chi^{(-)}_\epsilon` },
    labels: ["def_minus_sector_weight_of_hat_Q"],
    lean: ["Ising2D.minusSectorWeight"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and use ",
        math(String.raw`\hat\eta_\epsilon \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " (",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ") of ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (1). We define",
      ]),
      displayMath(String.raw`\chi^{(-)}_\epsilon := \tfrac12\left(1_{\mathbb{C}} - \hat\eta_\epsilon\right) \in \mathbb{C}`),
      paragraph([
        "(where ",
        math(String.raw`\tfrac12`),
        " is the image under ",
        ref("inclusion_rr_to_cc"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 選択則で F^{(−)} に入る im Q̂_ϵ だけを和に残すための重みとして置いた。",
        "2026-12-10（1 ブロック 1 主張）: 定義の中に置いていた「η̂_ϵ = −1_ℂ なら χ^{(−)}_ϵ = 1_ℂ、η̂_ϵ = 1_ℂ なら χ^{(−)}_ϵ = 0_ℂ」という主張を、独立の主張 minus_sector_weight_by_value_of_hat_eta に移した。定義は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_minus_sector_weight_by_value_of_hat_eta",
    kind: "claim",
    title: { tex: String.raw`\chi^{(-)}_\epsilon \text{: if } \hat\eta_\epsilon = -1_{\mathbb{C}} \text{, it is } 1_{\mathbb{C}}\text{; if } \hat\eta_\epsilon = 1_{\mathbb{C}} \text{, it is } 0_{\mathbb{C}}` },
    labels: ["minus_sector_weight_by_value_of_hat_eta"],
    lean: ["Ising2D.minus_sector_weight_by_value_of_hat_eta"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ", and use ",
        math(String.raw`\chi^{(-)}_\epsilon \in \mathbb{C}`),
        " of ",
        ref("def_minus_sector_weight_of_hat_Q"),
        " and ",
        math(String.raw`\hat\eta_\epsilon \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " of ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (1). Then",
      ]),
      displayMath(String.raw`\chi^{(-)}_\epsilon =
\begin{cases}
  1_{\mathbb{C}} & (\hat\eta_\epsilon = -1_{\mathbb{C}}) \\
  0_{\mathbb{C}} & (\hat\eta_\epsilon = 1_{\mathbb{C}})
\end{cases}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Let ",
        math(String.raw`\tfrac12 \in \mathbb{C}`),
        " be the image under ",
        ref("inclusion_rr_to_cc"),
        ". If ",
        math(String.raw`\hat\eta_\epsilon = -1_{\mathbb{C}}`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(-)}_\epsilon
&= \tfrac12\left(1_{\mathbb{C}} - \hat\eta_\epsilon\right)
&&(\because\ \blkref{def_minus_sector_weight_of_hat_Q}) \\
&= \tfrac12\left(1_{\mathbb{C}} + \left(-\hat\eta_\epsilon\right)\right)
&&(\because\ \blkref{def_complex_difference}) \\
&= \tfrac12\left(1_{\mathbb{C}} + \left(-\left(-1_{\mathbb{C}}\right)\right)\right)
&&(\because\ \hat\eta_\epsilon = -1_{\mathbb{C}}) \\
&= \tfrac12\left(1_{\mathbb{C}} + 1_{\mathbb{C}}\right)
&&(\because\ \blkref{double_negation_in_cc}\ (x \to 1_{\mathbb{C}})) \\
&= \tfrac12\,1_{\mathbb{C}} + \tfrac12\,1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: left distributivity}) \\
&= \tfrac12 + \tfrac12
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ (z \to \tfrac12)\ \text{applied to the two terms simultaneously}) \\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: the arithmetic operations, and}\ \tfrac12 + \tfrac12 = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "and if ",
        math(String.raw`\hat\eta_\epsilon = 1_{\mathbb{C}}`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(-)}_\epsilon
&= \tfrac12\left(1_{\mathbb{C}} - \hat\eta_\epsilon\right)
&&(\because\ \blkref{def_minus_sector_weight_of_hat_Q}) \\
&= \tfrac12\left(1_{\mathbb{C}} + \left(-\hat\eta_\epsilon\right)\right)
&&(\because\ \blkref{def_complex_difference}) \\
&= \tfrac12\left(1_{\mathbb{C}} + \left(-1_{\mathbb{C}}\right)\right)
&&(\because\ \hat\eta_\epsilon = 1_{\mathbb{C}}) \\
&= \tfrac12\left(\left(-1_{\mathbb{C}}\right) + 1_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of addition}) \\
&= \tfrac12\,0_{\mathbb{C}}
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to 1_{\mathbb{C}})) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \tfrac12))
\end{aligned}`),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: def_minus_sector_weight_of_hat_Q の定義の中に置いていた η̂_ϵ = ±1_ℂ での χ^{(−)}_ϵ の値を、1 ブロック 1 主張にするため独立の主張にし、値を四則の鎖で示した。数値検証: sagemath/check/minus_sector_weight_by_value_of_hat_eta/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_plus_projector_as_weighted_sum_of_check_Q",
    kind: "claim",
    title: { tex: String.raw`P^{(+)} = \sum_\epsilon \chi^{(+)}_\epsilon\check{Q}_\epsilon` },
    labels: ["plus_projector_as_weighted_sum_of_check_Q"],
    lean: ["Ising2D.plus_projector_on_check_Q", "Ising2D.plus_projector_as_weighted_sum_of_check_Q"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`P^{(+)}`),
        " of ",
        ref("def_epsilon_projectors"),
        ", ",
        math(String.raw`\check{Q}_\epsilon`),
        " of ",
        ref("def_check_Q_epsilon"),
        ", and ",
        math(String.raw`\chi^{(+)}_\epsilon`),
        " of ",
        ref("def_plus_sector_weight_of_check_Q"),
        ", the following hold.",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad P^{(+)}\check{Q}_\epsilon = \check{Q}_\epsilon P^{(+)} = \chi^{(+)}_\epsilon\check{Q}_\epsilon \qquad \left(\epsilon \in \{0,1\}^{\check{\mathcal{M}}}\right)`)],
        [math(String.raw`\text{(2)}\quad P^{(+)} = \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\check{Q}_\epsilon`)],
      ]),
      paragraph([
        "The sum is that of ",
        ref("def_sum_over_binary_words"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "(1) Since ",
        math(String.raw`\varepsilon\check{Q}_\epsilon = \check{Q}_\epsilon\varepsilon`),
        " by ",
        ref("epsilon_anticommutes_with_check_Z_Y"),
        " (4) and ",
        math(String.raw`\varepsilon\check{Q}_\epsilon = \eta_\epsilon\check{Q}_\epsilon`),
        " by ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (1), the assumptions of ",
        ref("epsilon_projectors_on_epsilon_eigen_matrix"),
        " hold with ",
        math(String.raw`Q \to \check{Q}_\epsilon,\ \eta \to \eta_\epsilon`),
        ". The product from the left:",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(+)}\check{Q}_\epsilon
&= \left(\tfrac12\left(1_{\mathbb{C}} + \eta_\epsilon\right)\right)\check{Q}_\epsilon
&&(\because\ \blkref{epsilon_projectors_on_epsilon_eigen_matrix}\ (Q \to \check{Q}_\epsilon,\ \eta \to \eta_\epsilon)) \\
&= \chi^{(+)}_\epsilon\check{Q}_\epsilon
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["The product from the right:"]),
      displayMath(String.raw`\begin{aligned}
\check{Q}_\epsilon P^{(+)}
&= \left(\tfrac12\left(1_{\mathbb{C}} + \eta_\epsilon\right)\right)\check{Q}_\epsilon
&&(\because\ \blkref{epsilon_projectors_on_epsilon_eigen_matrix}\ (Q \to \check{Q}_\epsilon,\ \eta \to \eta_\epsilon)) \\
&= \chi^{(+)}_\epsilon\check{Q}_\epsilon
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["(2)"]),
      displayMath(String.raw`\begin{aligned}
P^{(+)}
&= P^{(+)}I
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{from the right-hand side to the left-hand side}) \\
&= P^{(+)}\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}\check{Q}_\epsilon
&&(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(2), from the right-hand side to the left-hand side}) \\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} P^{(+)}\check{Q}_\epsilon
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to P^{(+)},\ X_\epsilon \to \check{Q}_\epsilon)) \\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\check{Q}_\epsilon
&&(\because\ \text{(1), applied to each term simultaneously})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 数値検証: sagemath/check/plus_projector_as_weighted_sum_of_check_Q/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_minus_projector_as_weighted_sum_of_hat_Q",
    kind: "claim",
    title: { tex: String.raw`P^{(-)} = \sum_\epsilon \chi^{(-)}_\epsilon\hat{Q}_\epsilon` },
    labels: ["minus_projector_as_weighted_sum_of_hat_Q"],
    lean: ["Ising2D.minus_projector_on_hat_Q", "Ising2D.minus_projector_as_weighted_sum_of_hat_Q"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`P^{(-)}`),
        " of ",
        ref("def_epsilon_minus_projector"),
        ", ",
        math(String.raw`\hat{Q}_\epsilon`),
        " of ",
        ref("def_hat_joint_eigenprojector"),
        ", and ",
        math(String.raw`\chi^{(-)}_\epsilon`),
        " of ",
        ref("def_minus_sector_weight_of_hat_Q"),
        ", the following hold.",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad P^{(-)}\hat{Q}_\epsilon = \hat{Q}_\epsilon P^{(-)} = \chi^{(-)}_\epsilon\hat{Q}_\epsilon \qquad \left(\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}\right)`)],
        [math(String.raw`\text{(2)}\quad P^{(-)} = \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\hat{Q}_\epsilon`)],
      ]),
      paragraph([
        "The sum is that of ",
        ref("def_sum_over_binary_words"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "(1) Since ",
        math(String.raw`\varepsilon\hat{Q}_\epsilon = \hat{Q}_\epsilon\varepsilon`),
        " by ",
        ref("epsilon_anticommutes_with_hat_Z_Y"),
        " (4) and ",
        math(String.raw`\varepsilon\hat{Q}_\epsilon = \hat\eta_\epsilon\hat{Q}_\epsilon`),
        " by ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (1), the assumptions of ",
        ref("epsilon_minus_projector_on_epsilon_eigen_matrix"),
        " hold with ",
        math(String.raw`Q \to \hat{Q}_\epsilon,\ \eta \to \hat\eta_\epsilon`),
        ". The product from the left:",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(-)}\hat{Q}_\epsilon
&= \left(\tfrac12\left(1_{\mathbb{C}} - \hat\eta_\epsilon\right)\right)\hat{Q}_\epsilon
&&(\because\ \blkref{epsilon_minus_projector_on_epsilon_eigen_matrix}\ (Q \to \hat{Q}_\epsilon,\ \eta \to \hat\eta_\epsilon)) \\
&= \chi^{(-)}_\epsilon\hat{Q}_\epsilon
&&(\because\ \blkref{def_minus_sector_weight_of_hat_Q}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["The product from the right:"]),
      displayMath(String.raw`\begin{aligned}
\hat{Q}_\epsilon P^{(-)}
&= \left(\tfrac12\left(1_{\mathbb{C}} - \hat\eta_\epsilon\right)\right)\hat{Q}_\epsilon
&&(\because\ \blkref{epsilon_minus_projector_on_epsilon_eigen_matrix}\ (Q \to \hat{Q}_\epsilon,\ \eta \to \hat\eta_\epsilon)) \\
&= \chi^{(-)}_\epsilon\hat{Q}_\epsilon
&&(\because\ \blkref{def_minus_sector_weight_of_hat_Q}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["(2)"]),
      displayMath(String.raw`\begin{aligned}
P^{(-)}
&= P^{(-)}I
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{from the right-hand side to the left-hand side}) \\
&= P^{(-)}\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\hat{Q}_\epsilon
&&(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(2), from the right-hand side to the left-hand side}) \\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} P^{(-)}\hat{Q}_\epsilon
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to P^{(-)},\ X_\epsilon \to \hat{Q}_\epsilon)) \\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\hat{Q}_\epsilon
&&(\because\ \text{(1), applied to each term simultaneously})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 臨界点 e(0) = 0 でも η̂_ϵ は ±1 のどちらかに定まっている（epsilon_eigenvalue_on_hat_Q (1)）ので、この主張は臨界点を分けずに成り立つ。数値検証: sagemath/check/minus_projector_as_weighted_sum_of_hat_Q/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_identity_as_weighted_sum_of_joint_eigenprojectors",
    kind: "claim",
    title: { tex: String.raw`I = \sum_\epsilon \chi^{(+)}_\epsilon\check{Q}_\epsilon + \sum_\epsilon \chi^{(-)}_\epsilon\hat{Q}_\epsilon` },
    labels: ["identity_as_weighted_sum_of_joint_eigenprojectors"],
    lean: ["Ising2D.identity_as_weighted_sum_of_joint_eigenprojectors"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and let ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        ". In the notation of ",
        ref("plus_projector_as_weighted_sum_of_check_Q"),
        " and ",
        ref("minus_projector_as_weighted_sum_of_hat_Q"),
        ", using the projections onto the joint eigenspaces of ",
        ref("def_check_Q_epsilon"),
        " and ",
        ref("def_hat_joint_eigenprojector"),
        ",",
      ]),
      displayMath(String.raw`I = \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\hat{Q}_\epsilon`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
I
&= P^{(+)} + P^{(-)}
&&(\because\ \blkref{epsilon_projectors_sum_to_identity}\ \text{from the right-hand side to the left-hand side}) \\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\check{Q}_\epsilon + P^{(-)}
&&(\because\ \blkref{plus_projector_as_weighted_sum_of_check_Q}\ \text{(2)}) \\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\hat{Q}_\epsilon
&&(\because\ \blkref{minus_projector_as_weighted_sum_of_hat_Q}\ \text{(2)})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 数値検証: sagemath/check/identity_as_weighted_sum_of_joint_eigenprojectors/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_W_on_weighted_check_Q",
    kind: "claim",
    title: { tex: String.raw`W\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right) = \left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)W = \chi^{(+)}_\epsilon\check\Lambda_\epsilon\check{Q}_\epsilon` },
    labels: ["W_on_weighted_check_Q"],
    lean: ["Ising2D.W_on_weighted_check_Q"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ". With ",
        math(String.raw`W`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        ", the eigenprojector ",
        math(String.raw`\check{Q}_\epsilon`),
        " of ",
        ref("def_check_Q_epsilon"),
        ", ",
        math(String.raw`\check\Lambda_\epsilon \in \mathbb{R}`),
        " of ",
        ref("def_check_Lambda_epsilon"),
        ", and the notation of ",
        ref("plus_projector_as_weighted_sum_of_check_Q"),
        ",",
      ]),
      displayMath(String.raw`W\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right) = \left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)W = \left(\chi^{(+)}_\epsilon(\check\Lambda_\epsilon)_{\mathbb{C}}\right)\check{Q}_\epsilon`),
      paragraph([
        "holds (",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " is ",
        ref("inclusion_rr_to_cc"),
        "). In particular, if ",
        math(String.raw`\chi^{(+)}_\epsilon = 1_{\mathbb{C}}`),
        ", then ",
        math(String.raw`W\check{Q}_\epsilon = \check{Q}_\epsilon W = (\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`\chi := \chi^{(+)}_\epsilon`),
        " and ",
        math(String.raw`\lambda := (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        ". The product from the left:",
      ]),
      displayMath(String.raw`\begin{aligned}
W\left(\chi\check{Q}_\epsilon\right)
&= W\left(P^{(+)}\check{Q}_\epsilon\right)
&&(\because\ \blkref{plus_projector_as_weighted_sum_of_check_Q}\ \text{(1), from the right-hand side to the left-hand side}) \\
&= \left(WP^{(+)}\right)\check{Q}_\epsilon
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(V^{(+)}P^{(+)}\right)\check{Q}_\epsilon
&&(\because\ \blkref{symmetrized_transfer_matrix_on_sectors}) \\
&= V^{(+)}\left(P^{(+)}\check{Q}_\epsilon\right)
&&(\because\ \blkref{mat_mult_associative}) \\
&= V^{(+)}\left(\chi\check{Q}_\epsilon\right)
&&(\because\ \blkref{plus_projector_as_weighted_sum_of_check_Q}\ \text{(1)}) \\
&= \chi\left(V^{(+)}\check{Q}_\epsilon\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to \chi,\ A \to V^{(+)},\ B \to \check{Q}_\epsilon)) \\
&= \chi\left(\lambda\check{Q}_\epsilon\right)
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(1):}\ V^{(+)}\check{Q}_\epsilon = (\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon) \\
&= \left(\chi\lambda\right)\check{Q}_\epsilon
&&(\because\ \blkref{scalar_multiple_is_associative})
\end{aligned}`),
      paragraph([
        "The product from the right. Since ",
        math(String.raw`\varepsilon W = W\varepsilon`),
        " by ",
        ref("epsilon_commutes_with_W"),
        ", we have ",
        math(String.raw`P^{(+)}W = WP^{(+)}`),
        " by ",
        ref("epsilon_projector_commutes_with_epsilon_commuting_matrix"),
        " (",
        math(String.raw`X \to W`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\chi\check{Q}_\epsilon\right)W
&= \left(\check{Q}_\epsilon P^{(+)}\right)W
&&(\because\ \blkref{plus_projector_as_weighted_sum_of_check_Q}\ \text{(1), from the right-hand side to the left-hand side}) \\
&= \check{Q}_\epsilon\left(P^{(+)}W\right)
&&(\because\ \blkref{mat_mult_associative}) \\
&= \check{Q}_\epsilon\left(WP^{(+)}\right)
&&(\because\ P^{(+)}W = WP^{(+)}) \\
&= \check{Q}_\epsilon\left(V^{(+)}P^{(+)}\right)
&&(\because\ \blkref{symmetrized_transfer_matrix_on_sectors}) \\
&= \check{Q}_\epsilon\left(P^{(+)}V^{(+)}\right)
&&(\because\ \blkref{epsilon_projector_commutes_with_V_plus}\ \text{from the right-hand side to the left-hand side}) \\
&= \left(\check{Q}_\epsilon P^{(+)}\right)V^{(+)}
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\chi\check{Q}_\epsilon\right)V^{(+)}
&&(\because\ \blkref{plus_projector_as_weighted_sum_of_check_Q}\ \text{(1)}) \\
&= \chi\left(\check{Q}_\epsilon V^{(+)}\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to \chi,\ A \to \check{Q}_\epsilon,\ B \to V^{(+)})) \\
&= \chi\left(\lambda\check{Q}_\epsilon\right)
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(1):}\ \check{Q}_\epsilon V^{(+)} = (\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon) \\
&= \left(\chi\lambda\right)\check{Q}_\epsilon
&&(\because\ \blkref{scalar_multiple_is_associative})
\end{aligned}`),
      paragraph([
        "The “in particular” part follows by substituting ",
        math(String.raw`\chi = 1_{\mathbb{C}}`),
        " and using ",
        ref("scalar_multiple_by_one"),
        " and ",
        math(String.raw`1_{\mathbb{C}}\lambda = \lambda`),
        " (",
        ref("complex_numbers_form_a_field"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 数値検証: sagemath/check/W_on_weighted_check_Q/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_W_on_weighted_hat_Q",
    kind: "claim",
    title: { tex: String.raw`W\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right) = \left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)W = \chi^{(-)}_\epsilon\hat\Lambda_\epsilon\hat{Q}_\epsilon` },
    labels: ["W_on_weighted_hat_Q"],
    lean: ["Ising2D.W_on_weighted_hat_Q"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ". With ",
        math(String.raw`W`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        ", the eigenprojector ",
        math(String.raw`\hat{Q}_\epsilon`),
        " of ",
        ref("def_hat_joint_eigenprojector"),
        ", ",
        math(String.raw`\hat\Lambda_\epsilon \in \mathbb{R}`),
        " of ",
        ref("def_hat_Lambda_epsilon"),
        ", and the notation of ",
        ref("minus_projector_as_weighted_sum_of_hat_Q"),
        ",",
      ]),
      displayMath(String.raw`W\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right) = \left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)W = \left(\chi^{(-)}_\epsilon(\hat\Lambda_\epsilon)_{\mathbb{C}}\right)\hat{Q}_\epsilon`),
      paragraph([
        "holds. In particular, if ",
        math(String.raw`\chi^{(-)}_\epsilon = 1_{\mathbb{C}}`),
        ", then ",
        math(String.raw`W\hat{Q}_\epsilon = \hat{Q}_\epsilon W = (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`\chi := \chi^{(-)}_\epsilon`),
        " and ",
        math(String.raw`\lambda := (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        ". The product from the left:",
      ]),
      displayMath(String.raw`\begin{aligned}
W\left(\chi\hat{Q}_\epsilon\right)
&= W\left(P^{(-)}\hat{Q}_\epsilon\right)
&&(\because\ \blkref{minus_projector_as_weighted_sum_of_hat_Q}\ \text{(1), from the right-hand side to the left-hand side}) \\
&= \left(WP^{(-)}\right)\hat{Q}_\epsilon
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(V^{(-)}P^{(-)}\right)\hat{Q}_\epsilon
&&(\because\ \blkref{symmetrized_transfer_matrix_on_minus_sector}) \\
&= V^{(-)}\left(P^{(-)}\hat{Q}_\epsilon\right)
&&(\because\ \blkref{mat_mult_associative}) \\
&= V^{(-)}\left(\chi\hat{Q}_\epsilon\right)
&&(\because\ \blkref{minus_projector_as_weighted_sum_of_hat_Q}\ \text{(1)}) \\
&= \chi\left(V^{(-)}\hat{Q}_\epsilon\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to \chi,\ A \to V^{(-)},\ B \to \hat{Q}_\epsilon)) \\
&= \chi\left(\lambda\hat{Q}_\epsilon\right)
&&(\because\ \blkref{eigenvalues_of_V_minus}\ \text{:}\ V^{(-)}\hat{Q}_\epsilon = (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon) \\
&= \left(\chi\lambda\right)\hat{Q}_\epsilon
&&(\because\ \blkref{scalar_multiple_is_associative})
\end{aligned}`),
      paragraph([
        "The product from the right. Since ",
        math(String.raw`\varepsilon W = W\varepsilon`),
        " by ",
        ref("epsilon_commutes_with_W"),
        ", we have ",
        math(String.raw`P^{(-)}W = WP^{(-)}`),
        " by ",
        ref("epsilon_minus_projector_commutes_with_epsilon_commuting_matrix"),
        " (",
        math(String.raw`X \to W`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\chi\hat{Q}_\epsilon\right)W
&= \left(\hat{Q}_\epsilon P^{(-)}\right)W
&&(\because\ \blkref{minus_projector_as_weighted_sum_of_hat_Q}\ \text{(1), from the right-hand side to the left-hand side}) \\
&= \hat{Q}_\epsilon\left(P^{(-)}W\right)
&&(\because\ \blkref{mat_mult_associative}) \\
&= \hat{Q}_\epsilon\left(WP^{(-)}\right)
&&(\because\ P^{(-)}W = WP^{(-)}) \\
&= \hat{Q}_\epsilon\left(V^{(-)}P^{(-)}\right)
&&(\because\ \blkref{symmetrized_transfer_matrix_on_minus_sector}) \\
&= \hat{Q}_\epsilon\left(P^{(-)}V^{(-)}\right)
&&(\because\ \blkref{epsilon_minus_projector_commutes_with_V_minus}\ \text{from the right-hand side to the left-hand side}) \\
&= \left(\hat{Q}_\epsilon P^{(-)}\right)V^{(-)}
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\chi\hat{Q}_\epsilon\right)V^{(-)}
&&(\because\ \blkref{minus_projector_as_weighted_sum_of_hat_Q}\ \text{(1)}) \\
&= \chi\left(\hat{Q}_\epsilon V^{(-)}\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to \chi,\ A \to \hat{Q}_\epsilon,\ B \to V^{(-)})) \\
&= \chi\left(\lambda\hat{Q}_\epsilon\right)
&&(\because\ \blkref{eigenvalues_of_V_minus}\ \text{:}\ \hat{Q}_\epsilon V^{(-)} = (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon) \\
&= \left(\chi\lambda\right)\hat{Q}_\epsilon
&&(\because\ \blkref{scalar_multiple_is_associative})
\end{aligned}`),
      paragraph([
        "The “in particular” part follows by substituting ",
        math(String.raw`\chi = 1_{\mathbb{C}}`),
        " and using ",
        ref("scalar_multiple_by_one"),
        " and ",
        math(String.raw`1_{\mathbb{C}}\lambda = \lambda`),
        " (",
        ref("complex_numbers_form_a_field"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 数値検証: sagemath/check/W_on_weighted_hat_Q/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_count_of_plus_sector_weights",
    kind: "claim",
    title: { tex: String.raw`\sum_\epsilon \chi^{(+)}_\epsilon = 2^{M_{\mathrm{col}}-1}` },
    labels: ["count_of_plus_sector_weights"],
    lean: ["Ising2D.count_of_plus_sector_weights"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`\chi^{(+)}_\epsilon`),
        " of ",
        ref("def_plus_sector_weight_of_check_Q"),
        ",",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon = \left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}}`),
      paragraph([
        "holds. The sum on the left-hand side is that of ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        ", and the right-hand side is the power of ",
        ref("def_power_of_real_number"),
        " mapped by ",
        ref("inclusion_rr_to_cc"),
        ". Since ",
        math(String.raw`\chi^{(+)}_\epsilon`),
        " is ",
        math(String.raw`0_{\mathbb{C}}`),
        " or ",
        math(String.raw`1_{\mathbb{C}}`),
        " by ",
        ref("plus_sector_weight_by_value_of_eta"),
        ", this says that there are exactly ",
        math(String.raw`2^{M_{\mathrm{col}}-1}`),
        " values of ",
        math(String.raw`\epsilon`),
        " satisfying ",
        math(String.raw`\chi^{(+)}_\epsilon = 1_{\mathbb{C}}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`M := M_{\mathrm{col}}`),
        ". By ",
        ref("def_check_index_set"),
        ", ",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{M}`),
        ", and ",
        math(String.raw`M - 1 \in \mathbb{Z}_{\geq 1}`),
        ". Preparation. For ",
        math(String.raw`\epsilon' \in \{0,1\}^{M-1}`),
        ", we have ",
        math(String.raw`(\epsilon',0)[M\to1] = (\epsilon',1)`),
        " (in the notation of ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (2)) by how ",
        math(String.raw`(\epsilon', e)`),
        " is set in ",
        ref("def_sum_over_binary_words"),
        ", so by (2) of the same block (",
        math(String.raw`\epsilon \to (\epsilon',0),\ \mu \to M`),
        "), ",
        math(String.raw`\eta_{(\epsilon',1)} = -\eta_{(\epsilon',0)}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(+)}_{(\epsilon',1)} + \chi^{(+)}_{(\epsilon',0)}
&= \tfrac12\left(1_{\mathbb{C}} + \eta_{(\epsilon',1)}\right) + \tfrac12\left(1_{\mathbb{C}} + \eta_{(\epsilon',0)}\right)
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}) \\
&= \tfrac12\left(1_{\mathbb{C}} - \eta_{(\epsilon',0)}\right) + \tfrac12\left(1_{\mathbb{C}} + \eta_{(\epsilon',0)}\right)
&&(\because\ \eta_{(\epsilon',1)} = -\eta_{(\epsilon',0)}) \\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: the arithmetic operations, and}\ \tfrac12 + \tfrac12 = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph(["We use this."]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{M}} \chi^{(+)}_\epsilon
&= \sum_{\epsilon' \in \{0,1\}^{M-1}} \left(\chi^{(+)}_{(\epsilon',1)} + \chi^{(+)}_{(\epsilon',0)}\right)
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{, the case}\ r+1\ \text{}\ (r \to M-1)) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}} 1_{\mathbb{C}}
&&(\because\ \text{the chain of the Preparation, applied to each term simultaneously}) \\
&= \Bigl(\sum_{\epsilon' \in \{0,1\}^{M-1}} 1\Bigr)_{\mathbb{C}}
&&(\because\ 1_{\mathbb{C}} = (1)_{\mathbb{C}}\ \text{and}\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M-1,\ x_{\epsilon'} \to 1)) \\
&= \left(2^{M-1}\right)_{\mathbb{C}}
&&(\because\ \blkref{sum_over_binary_words_of_real_ones}\ (r \to M-1))
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 零モードの成分だけが違う二つの ϵ の対ごとに重みの和が 1 になることで数えた。この数え方は η_{(1,…,1)} の値を使わない。数値検証: sagemath/check/count_of_plus_sector_weights/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_count_of_minus_sector_weights",
    kind: "claim",
    title: { tex: String.raw`\sum_\epsilon \chi^{(-)}_\epsilon = 2^{M_{\mathrm{col}}-1}` },
    labels: ["count_of_minus_sector_weights"],
    lean: ["Ising2D.count_of_minus_sector_weights"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`\chi^{(-)}_\epsilon`),
        " of ",
        ref("def_minus_sector_weight_of_hat_Q"),
        ",",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon = \left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}}`),
      paragraph([
        "holds. The right-hand side is the image of a power of a real number in the complex numbers. This also holds at the critical point ",
        math(String.raw`e(0) = 0`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`M := M_{\mathrm{col}}`),
        ". By ",
        ref("def_hat_index_set"),
        ", ",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M}`),
        ". Preparation. For ",
        math(String.raw`\epsilon' \in \{0,1\}^{M-1}`),
        ", since ",
        math(String.raw`(\epsilon',0)[M\to1] = (\epsilon',1)`),
        ", we have ",
        math(String.raw`\hat\eta_{(\epsilon',1)} = -\hat\eta_{(\epsilon',0)}`),
        " by ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (2) (",
        math(String.raw`\epsilon \to (\epsilon',0),\ \mu \to M`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(-)}_{(\epsilon',1)} + \chi^{(-)}_{(\epsilon',0)}
&= \tfrac12\left(1_{\mathbb{C}} - \hat\eta_{(\epsilon',1)}\right) + \tfrac12\left(1_{\mathbb{C}} - \hat\eta_{(\epsilon',0)}\right)
&&(\because\ \blkref{def_minus_sector_weight_of_hat_Q}) \\
&= \tfrac12\left(1_{\mathbb{C}} - \left(-\hat\eta_{(\epsilon',0)}\right)\right) + \tfrac12\left(1_{\mathbb{C}} - \hat\eta_{(\epsilon',0)}\right)
&&(\because\ \hat\eta_{(\epsilon',1)} = -\hat\eta_{(\epsilon',0)}) \\
&= \tfrac12\left(1_{\mathbb{C}} + \left(-\left(-\hat\eta_{(\epsilon',0)}\right)\right)\right) + \tfrac12\left(1_{\mathbb{C}} - \hat\eta_{(\epsilon',0)}\right)
&&(\because\ \blkref{def_complex_difference}\ \text{applied to the first term}) \\
&= \tfrac12\left(1_{\mathbb{C}} + \hat\eta_{(\epsilon',0)}\right) + \tfrac12\left(1_{\mathbb{C}} - \hat\eta_{(\epsilon',0)}\right)
&&(\because\ \blkref{double_negation_in_cc}\ (z \to \hat\eta_{(\epsilon',0)})) \\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: the arithmetic operations, and}\ \tfrac12 + \tfrac12 = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph(["We use this."]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{M}} \chi^{(-)}_\epsilon
&= \sum_{\epsilon' \in \{0,1\}^{M-1}} \left(\chi^{(-)}_{(\epsilon',1)} + \chi^{(-)}_{(\epsilon',0)}\right)
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{, the case}\ r+1\ \text{}\ (r \to M-1)) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}} 1_{\mathbb{C}}
&&(\because\ \text{the chain of the Preparation, applied to each term simultaneously}) \\
&= \Bigl(\sum_{\epsilon' \in \{0,1\}^{M-1}} 1\Bigr)_{\mathbb{C}}
&&(\because\ 1_{\mathbb{C}} = (1)_{\mathbb{C}}\ \text{and}\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M-1,\ x_{\epsilon'} \to 1)) \\
&= \left(2^{M-1}\right)_{\mathbb{C}}
&&(\because\ \blkref{sum_over_binary_words_of_real_ones}\ (r \to M-1))
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 数え方は count_of_plus_sector_weights と同じで、η̂_ϵ の符号の反転則（epsilon_eigenvalue_on_hat_Q (2)）しか使わないので、どの ϵ が F^{(−)} に入るかを決めない臨界点でも同じ筋で通る。数値検証: sagemath/check/count_of_minus_sector_weights/。",
      ],
    },
  },
  {
    id: "full_spectrum_definition_indicator_of_complex_value",
    kind: "definition",
    title: { tex: String.raw`\text{Indicator function of the value } \lambda \text{, } \delta_\lambda` },
    labels: ["def_indicator_of_complex_value"],
    lean: ["Ising2D.indicatorComplexValue"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\lambda, z \in \mathbb{C}`),
        ", we define ",
        math(String.raw`\delta_\lambda(z) := 1_{\mathbb{C}}`),
        " if ",
        math(String.raw`z = \lambda`),
        ", and ",
        math(String.raw`\delta_\lambda(z) := 0_{\mathbb{C}}`),
        " if ",
        math(String.raw`z \neq \lambda`),
        " (",
        math(String.raw`1_{\mathbb{C}}`),
        " and ",
        math(String.raw`0_{\mathbb{C}}`),
        " are the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の主張の中で置いていた δ_λ を、1 ブロック 1 主張にするため独立させた。",
      ],
    },
  },
  {
    id: "full_spectrum_definition_eigenprojector_of_W_by_sector_weights",
    kind: "definition",
    title: { tex: String.raw`W \text{: projection for the eigenvalue } \lambda \text{, } \Pi_\lambda` },
    labels: ["def_eigenprojector_of_W_by_sector_weights"],
    lean: ["Ising2D.eigenprojectorOfW"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and use ",
        math(String.raw`\check{Q}_\epsilon`),
        " of ",
        ref("def_check_Q_epsilon"),
        ", ",
        math(String.raw`\check\Lambda_\epsilon \in \mathbb{R}`),
        " of ",
        ref("def_check_Lambda_epsilon"),
        ", ",
        math(String.raw`\hat{Q}_\epsilon`),
        " of ",
        ref("def_hat_joint_eigenprojector"),
        ", ",
        math(String.raw`\hat\Lambda_\epsilon \in \mathbb{R}`),
        " of ",
        ref("def_hat_Lambda_epsilon"),
        ", the weights ",
        math(String.raw`\chi^{(\pm)}_\epsilon`),
        " of ",
        ref("def_plus_sector_weight_of_check_Q"),
        " and ",
        ref("def_minus_sector_weight_of_hat_Q"),
        ", and ",
        math(String.raw`\delta_\lambda`),
        " of ",
        ref("def_indicator_of_complex_value"),
        ". For ",
        math(String.raw`\lambda \in \mathbb{C}`),
        ", we define",
      ]),
      displayMath(String.raw`\Pi_\lambda := \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \left(\chi^{(+)}_\epsilon\,\delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr)\right)\check{Q}_\epsilon
+ \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\chi^{(-)}_\epsilon\,\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr)\right)\hat{Q}_\epsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
      paragraph([
        "(the sums are those of ",
        ref("def_sum_over_binary_words"),
        ", and ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " is ",
        ref("inclusion_rr_to_cc"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の主張の中で置いていた Π_λ を、1 ブロック 1 主張にするため独立させた。",
      ],
    },
  },
  {
    id: "full_spectrum_definition_multiplicity_of_W_eigenvalue_by_sector_weights",
    kind: "definition",
    title: { tex: String.raw`W \text{: multiplicity of the eigenvalue } \lambda \text{, } m_\lambda` },
    labels: ["def_multiplicity_of_W_eigenvalue_by_sector_weights"],
    lean: ["Ising2D.multiplicityOfWEigenvalueBySectorWeights"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and use the notation of ",
        ref("def_eigenprojector_of_W_by_sector_weights"),
        ". For ",
        math(String.raw`\lambda \in \mathbb{C}`),
        ", we define",
      ]),
      displayMath(String.raw`m_\lambda := \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\,\delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr)
+ \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\,\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr) \in \mathbb{C}`),
      paragraph([
        "(the sums are those of ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の主張の中で置いていた m_λ を、1 ブロック 1 主張にするため独立させた。",
        "2026-12-10（レビューの直し）: 定義の中に置いていた「各項は 0_ℂ か 1_ℂ なので m_λ は重み 1 で固有値が λ に等しい項の個数である」という主張を、explicit_values_of_sector_weights を引く独立の主張 terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one に移した。定義は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_W_times_eigenprojector_is_lambda_times_eigenprojector",
    kind: "claim",
    title: { tex: String.raw`W\Pi_\lambda = \lambda\Pi_\lambda` },
    labels: ["W_times_eigenprojector_is_lambda_times_eigenprojector"],
    lean: ["Ising2D.W_times_eigenprojector_is_lambda_times_eigenprojector"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\lambda \in \mathbb{C}`),
        ", and use ",
        math(String.raw`W \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        " and ",
        math(String.raw`\Pi_\lambda`),
        " of ",
        ref("def_eigenprojector_of_W_by_sector_weights"),
        ". Then",
      ]),
      displayMath(String.raw`W\Pi_\lambda = \lambda\Pi_\lambda`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        ", ",
        math(String.raw`\check\lambda_\epsilon := (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        ", ",
        math(String.raw`\hat\lambda_\epsilon := (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        ", ",
        math(String.raw`\check{c}_\epsilon := \chi^{(+)}_\epsilon\,\delta_\lambda(\check\lambda_\epsilon)`),
        ", and ",
        math(String.raw`\hat{c}_\epsilon := \chi^{(-)}_\epsilon\,\delta_\lambda(\hat\lambda_\epsilon)`),
        ", and omit the ranges of the summation indices (",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}}`),
        " and ",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}}`),
        ").",
      ]),
      paragraph([
        "Preparation (P1). For ",
        math(String.raw`z \in \mathbb{C}`),
        ", ",
        math(String.raw`\delta_\lambda(z)\,z = \delta_\lambda(z)\,\lambda`),
        ". If ",
        math(String.raw`z = \lambda`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta_\lambda(z)\,z
&= \delta_\lambda(z)\,\lambda
&&(\because\ z = \lambda)
\end{aligned}`),
      paragraph([
        "holds. If ",
        math(String.raw`z \neq \lambda`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta_\lambda(z)\,z
&= 0_{\mathbb{C}}\,z
&&(\because\ \blkref{def_indicator_of_complex_value}\ (z \neq \lambda)) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}) \\
&= 0_{\mathbb{C}}\,\lambda
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z \to \lambda)\ \text{from the right-hand side to the left-hand side}) \\
&= \delta_\lambda(z)\,\lambda
&&(\because\ \blkref{def_indicator_of_complex_value}\ (z \neq \lambda)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "holds. Preparation (P2). If ",
        math(String.raw`Q \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " and ",
        math(String.raw`\chi, \mu \in \mathbb{C}`),
        " satisfy ",
        math(String.raw`W\left(\chi Q\right) = \left(\chi\mu\right)Q`),
        ", then, writing ",
        math(String.raw`\delta := \delta_\lambda(\mu)`),
        ", we have ",
        math(String.raw`W\left((\chi\delta)Q\right) = \lambda\left((\chi\delta)Q\right)`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
W\left((\chi\delta)Q\right)
&= W\left((\delta\chi)Q\right)
&&(\because\ \blkref{complex_multiplication_is_commutative}) \\
&= W\left(\delta(\chi Q)\right)
&&(\because\ \blkref{scalar_multiple_is_associative}\ \text{from the right-hand side to the left-hand side}) \\
&= \delta\left(W(\chi Q)\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \delta\left((\chi\mu)Q\right)
&&(\because\ \text{the assumption}\ W(\chi Q) = (\chi\mu)Q) \\
&= \left(\delta(\chi\mu)\right)Q
&&(\because\ \blkref{scalar_multiple_is_associative}) \\
&= \left(\delta(\mu\chi)\right)Q
&&(\because\ \blkref{complex_multiplication_is_commutative}) \\
&= \left((\delta\mu)\chi\right)Q
&&(\because\ \blkref{complex_multiplication_is_associative}\ \text{from the right-hand side to the left-hand side}) \\
&= \left((\delta\lambda)\chi\right)Q
&&(\because\ \text{(P1)}\ (z \to \mu)) \\
&= \left((\lambda\delta)\chi\right)Q
&&(\because\ \blkref{complex_multiplication_is_commutative}) \\
&= \left(\lambda(\delta\chi)\right)Q
&&(\because\ \blkref{complex_multiplication_is_associative}) \\
&= \left(\lambda(\chi\delta)\right)Q
&&(\because\ \blkref{complex_multiplication_is_commutative}) \\
&= \lambda\left((\chi\delta)Q\right)
&&(\because\ \blkref{scalar_multiple_is_associative}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "Preparation (P3). For each ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " and the eigenprojector ",
        math(String.raw`\check{Q}_\epsilon`),
        " of ",
        ref("def_check_Q_epsilon"),
        ", the equality ",
        math(String.raw`W\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right) = \left(\chi^{(+)}_\epsilon\check\lambda_\epsilon\right)\check{Q}_\epsilon`),
        " of ",
        ref("W_on_weighted_check_Q"),
        " is the assumption of (P2) (",
        math(String.raw`Q \to \check{Q}_\epsilon,\ \chi \to \chi^{(+)}_\epsilon,\ \mu \to \check\lambda_\epsilon`),
        "), so by how ",
        math(String.raw`\check{c}_\epsilon`),
        " is set and by (P2), ",
        math(String.raw`W\left(\check{c}_\epsilon\check{Q}_\epsilon\right) = \lambda\left(\check{c}_\epsilon\check{Q}_\epsilon\right)`),
        ". For each ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " and the eigenprojector ",
        math(String.raw`\hat{Q}_\epsilon`),
        " of ",
        ref("def_hat_joint_eigenprojector"),
        ", the equality ",
        math(String.raw`W\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right) = \left(\chi^{(-)}_\epsilon\hat\lambda_\epsilon\right)\hat{Q}_\epsilon`),
        " of ",
        ref("W_on_weighted_hat_Q"),
        " is the assumption of (P2) (",
        math(String.raw`Q \to \hat{Q}_\epsilon,\ \chi \to \chi^{(-)}_\epsilon,\ \mu \to \hat\lambda_\epsilon`),
        "), so by how ",
        math(String.raw`\hat{c}_\epsilon`),
        " is set and by (P2), ",
        math(String.raw`W\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right) = \lambda\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)`),
        ".",
      ]),
      paragraph([
        "Preparation (P4). For ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(\lambda I)X
&= \lambda(IX)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \lambda X
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`),
      paragraph(["holds. We use these."]),
      displayMath(String.raw`\begin{aligned}
W\Pi_\lambda
&= W\Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{def_eigenprojector_of_W_by_sector_weights}) \\
&= W\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + W\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \sum_{\epsilon}W\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}W\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to W)\ \text{applied to the two sums simultaneously}) \\
&= \sum_{\epsilon}\lambda\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}W\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \text{(P3), the}\ \check{Q}_\epsilon\ \text{side, applied to each term simultaneously}) \\
&= \sum_{\epsilon}\lambda\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}\lambda\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \text{(P3), the}\ \hat{Q}_\epsilon\ \text{side, applied to each term simultaneously}) \\
&= \sum_{\epsilon}(\lambda I)\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}(\lambda I)\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \text{(P4), from the right-hand side to the left-hand side, applied to each term simultaneously}) \\
&= (\lambda I)\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + (\lambda I)\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to \lambda I)\ \text{from the right-hand side to the left-hand side, applied to the two sums simultaneously}) \\
&= (\lambda I)\Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ \text{from the right-hand side to the left-hand side}) \\
&= (\lambda I)\Pi_\lambda
&&(\because\ \blkref{def_eigenprojector_of_W_by_sector_weights}\ \text{from the right-hand side to the left-hand side}) \\
&= \lambda\Pi_\lambda
&&(\because\ \text{(P4)}\ (X \to \Pi_\lambda))
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の (1) の ⊇ の最初の鎖を、1 ブロック 1 主張にするため独立させた。数値検証: sagemath/check/W_times_eigenprojector_is_lambda_times_eigenprojector/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_eigenprojector_fixes_eigenvectors_of_W",
    kind: "claim",
    title: { tex: String.raw`Wx = \lambda x \Rightarrow x = \Pi_\lambda x` },
    labels: ["eigenprojector_fixes_eigenvectors_of_W"],
    lean: ["Ising2D.eigenprojector_fixes_eigenvectors_of_W"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\lambda \in \mathbb{C}`),
        ", and use ",
        math(String.raw`W`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        " and ",
        math(String.raw`\Pi_\lambda`),
        " of ",
        ref("def_eigenprojector_of_W_by_sector_weights"),
        ". If ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " (a matrix of ",
        ref("mat_mult"),
        " with ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " rows and 1 column) satisfies ",
        math(String.raw`Wx = \lambda x`),
        ", then",
      ]),
      displayMath(String.raw`x = \Pi_\lambda x`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        ", ",
        math(String.raw`\check\lambda_\epsilon := (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        ", ",
        math(String.raw`\hat\lambda_\epsilon := (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        ", ",
        math(String.raw`\check{c}_\epsilon := \chi^{(+)}_\epsilon\,\delta_\lambda(\check\lambda_\epsilon)`),
        ", and ",
        math(String.raw`\hat{c}_\epsilon := \chi^{(-)}_\epsilon\,\delta_\lambda(\hat\lambda_\epsilon)`),
        ", and omit the ranges of the summation indices. Column vectors are matrices of ",
        ref("mat_mult"),
        " with ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " rows and 1 column, and ",
        math(String.raw`O`),
        " is the zero matrix of ",
        ref("def_zero_matrix"),
        ".",
      ]),
      paragraph([
        "Preparation (P1). If ",
        math(String.raw`a, b \in \mathbb{C}`),
        " with ",
        math(String.raw`a \neq b`),
        " and ",
        math(String.raw`v \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " satisfy ",
        math(String.raw`av = bv`),
        ", then ",
        math(String.raw`v = O`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(a - b)v
&= av - bv
&&(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ \text{from the right-hand side to the left-hand side}) \\
&= O
&&(\because\ \text{the assumption}\ av = bv\ \text{and}\ \blkref{matrix_difference_zero_iff_equal}\ \text{: the direction}\ \Leftarrow)
\end{aligned}`),
      paragraph([
        "holds, and since ",
        math(String.raw`a - b \neq 0_{\mathbb{C}}`),
        " has an inverse ",
        math(String.raw`(a-b)^{-1}`),
        " (",
        ref("complex_numbers_form_a_field"),
        "),",
      ]),
      displayMath(String.raw`\begin{aligned}
v
&= 1_{\mathbb{C}}v
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{from the right-hand side to the left-hand side}) \\
&= \left((a-b)^{-1}(a-b)\right)v
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: inverse}) \\
&= (a-b)^{-1}\left((a-b)v\right)
&&(\because\ \blkref{scalar_multiple_is_associative}\ \text{from the right-hand side to the left-hand side}) \\
&= (a-b)^{-1}O
&&(\because\ (a-b)v = O) \\
&= O
&&(\because\ \blkref{scalar_multiple_of_zero_matrix})
\end{aligned}`),
      paragraph([
        "holds. Preparation (P2). If ",
        math(String.raw`Q \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " and ",
        math(String.raw`\chi, \mu \in \mathbb{C}`),
        " satisfy ",
        math(String.raw`\left(\chi Q\right)W = \left(\chi\mu\right)Q`),
        ", then ",
        math(String.raw`\left(\chi Q\right)x = \left(\left(\chi\,\delta_\lambda(\mu)\right)Q\right)x`),
        ". Setting ",
        math(String.raw`v := \left(\chi Q\right)x`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\mu v
&= \mu\left(\left(\chi Q\right)x\right)
&&(\because\ v\ \text{as set}) \\
&= \left(\mu\left(\chi Q\right)\right)x
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{from the right-hand side to the left-hand side}) \\
&= \left(\left(\mu\chi\right)Q\right)x
&&(\because\ \blkref{scalar_multiple_is_associative}) \\
&= \left(\left(\chi\mu\right)Q\right)x
&&(\because\ \blkref{complex_multiplication_is_commutative}) \\
&= \left(\left(\chi Q\right)W\right)x
&&(\because\ \text{the assumption}\ (\chi Q)W = (\chi\mu)Q\ \text{, from the right-hand side to the left-hand side}) \\
&= \left(\chi Q\right)\left(Wx\right)
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\chi Q\right)\left(\lambda x\right)
&&(\because\ Wx = \lambda x) \\
&= \lambda\left(\left(\chi Q\right)x\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \lambda v
&&(\because\ v\ \text{as set})
\end{aligned}`),
      paragraph([
        "holds. If ",
        math(String.raw`\mu = \lambda`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\chi Q\right)x
&= \left(\left(\chi 1_{\mathbb{C}}\right)Q\right)x
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{from the right-hand side to the left-hand side}) \\
&= \left(\left(\chi\,\delta_\lambda(\mu)\right)Q\right)x
&&(\because\ \blkref{def_indicator_of_complex_value}\ (\mu = \lambda)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "holds. If ",
        math(String.raw`\mu \neq \lambda`),
        ", then by (P1) (",
        math(String.raw`a \to \mu,\ b \to \lambda`),
        "), ",
        math(String.raw`v = O`),
        ", and",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\chi Q\right)x
&= v
&&(\because\ v\ \text{as set}) \\
&= O
&&(\because\ v = O) \\
&= Ox
&&(\because\ \blkref{zero_matrix_is_left_zero_of_mat_mult}\ \text{from the right-hand side to the left-hand side}) \\
&= \left(0_{\mathbb{C}}Q\right)x
&&(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ \text{from the right-hand side to the left-hand side}) \\
&= \left(\left(\chi 0_{\mathbb{C}}\right)Q\right)x
&&(\because\ \blkref{complex_times_zero_is_zero}\ \text{from the right-hand side to the left-hand side}) \\
&= \left(\left(\chi\,\delta_\lambda(\mu)\right)Q\right)x
&&(\because\ \blkref{def_indicator_of_complex_value}\ (\mu \neq \lambda)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "holds. Preparation (P3). For each ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " and the eigenprojector ",
        math(String.raw`\check{Q}_\epsilon`),
        " of ",
        ref("def_check_Q_epsilon"),
        ", the equality ",
        math(String.raw`\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)W = \left(\chi^{(+)}_\epsilon\check\lambda_\epsilon\right)\check{Q}_\epsilon`),
        " of ",
        ref("W_on_weighted_check_Q"),
        " is the assumption of (P2) (",
        math(String.raw`Q \to \check{Q}_\epsilon,\ \chi \to \chi^{(+)}_\epsilon,\ \mu \to \check\lambda_\epsilon`),
        "), so by how ",
        math(String.raw`\check{c}_\epsilon`),
        " is set and by (P2), ",
        math(String.raw`\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)x = \left(\check{c}_\epsilon\check{Q}_\epsilon\right)x`),
        ". For each ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " and the eigenprojector ",
        math(String.raw`\hat{Q}_\epsilon`),
        " of ",
        ref("def_hat_joint_eigenprojector"),
        ", the equality ",
        math(String.raw`\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)W = \left(\chi^{(-)}_\epsilon\hat\lambda_\epsilon\right)\hat{Q}_\epsilon`),
        " of ",
        ref("W_on_weighted_hat_Q"),
        " is the assumption of (P2) (",
        math(String.raw`Q \to \hat{Q}_\epsilon,\ \chi \to \chi^{(-)}_\epsilon,\ \mu \to \hat\lambda_\epsilon`),
        "), so by how ",
        math(String.raw`\hat{c}_\epsilon`),
        " is set and by (P2), ",
        math(String.raw`\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)x = \left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)x`),
        ". We use these.",
      ]),
      displayMath(String.raw`\begin{aligned}
x
&= Ix
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{from the right-hand side to the left-hand side}) \\
&= \Bigl(\sum_{\epsilon}\chi^{(+)}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\chi^{(-)}_\epsilon\hat{Q}_\epsilon\Bigr)x
&&(\because\ \blkref{identity_as_weighted_sum_of_joint_eigenprojectors}) \\
&= \Bigl(\sum_{\epsilon}\chi^{(+)}_\epsilon\check{Q}_\epsilon\Bigr)x + \Bigl(\sum_{\epsilon}\chi^{(-)}_\epsilon\hat{Q}_\epsilon\Bigr)x
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= \sum_{\epsilon}\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)x + \sum_{\epsilon}\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)x
&&(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ (C \to x)\ \text{applied to the two sums simultaneously}) \\
&= \sum_{\epsilon}\left(\check{c}_\epsilon\check{Q}_\epsilon\right)x + \sum_{\epsilon}\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)x
&&(\because\ \text{(P3), the}\ \check{Q}_\epsilon\ \text{side, applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(\check{c}_\epsilon\check{Q}_\epsilon\right)x + \sum_{\epsilon}\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)x
&&(\because\ \text{(P3), the}\ \hat{Q}_\epsilon\ \text{side, applied to each term simultaneously}) \\
&= \Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon\Bigr)x + \Bigl(\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)x
&&(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ \text{from the right-hand side to the left-hand side, applied to the two sums simultaneously}) \\
&= \Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)x
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ \text{from the right-hand side to the left-hand side}) \\
&= \Pi_\lambda x
&&(\because\ \blkref{def_eigenprojector_of_W_by_sector_weights}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の (1) の ⊆ の鎖を、1 ブロック 1 主張にするため独立させた。(−) の側を「同じ議論」と省いていた準備を、(+) と (−) の両方に使える一般の記号の準備 (P2) とその当てはめ (P3) にした。数値検証: sagemath/check/eigenprojector_fixes_eigenvectors_of_W/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_eigenspace_of_W_is_image_of_eigenprojector",
    kind: "claim",
    title: { tex: String.raw`\{x \mid Wx = \lambda x\} = \mathrm{im}\,\Pi_\lambda` },
    labels: ["eigenspace_of_W_is_image_of_eigenprojector"],
    lean: ["Ising2D.eigenspace_of_W_is_image_of_eigenprojector"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\lambda \in \mathbb{C}`),
        ", and use the notation of ",
        ref("W_times_eigenprojector_is_lambda_times_eigenprojector"),
        ". For the image ",
        math(String.raw`\mathrm{im}\,\Pi_\lambda = \left\{\Pi_\lambda x \;\middle|\; x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}\right\}`),
        " of ",
        ref("def_matrix_image"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ Q \to \Pi_\lambda`),
        "),",
      ]),
      displayMath(String.raw`\left\{x \in \mathbb{C}^{2^{M_{\mathrm{col}}}} \;\middle|\; Wx = \lambda x\right\} = \mathrm{im}\,\Pi_\lambda`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        math(String.raw`\supseteq`),
        ": let ",
        math(String.raw`y = \Pi_\lambda x`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
Wy
&= W\left(\Pi_\lambda x\right)
&&(\because\ y = \Pi_\lambda x) \\
&= \left(W\Pi_\lambda\right)x
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\lambda\Pi_\lambda\right)x
&&(\because\ \blkref{W_times_eigenprojector_is_lambda_times_eigenprojector}) \\
&= \lambda\left(\Pi_\lambda x\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \lambda y
&&(\because\ y = \Pi_\lambda x)
\end{aligned}`),
      paragraph([
        math(String.raw`\subseteq`),
        ": if ",
        math(String.raw`Wx = \lambda x`),
        ", then ",
        math(String.raw`x = \Pi_\lambda x`),
        " by ",
        ref("eigenprojector_fixes_eigenvectors_of_W"),
        ", so ",
        math(String.raw`x \in \mathrm{im}\,\Pi_\lambda`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の (1) を、1 ブロック 1 主張にするため独立させた。数値検証: sagemath/check/eigenspace_of_W_is_image_of_eigenprojector/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_trace_of_eigenprojector_of_W_is_multiplicity",
    kind: "claim",
    title: { tex: String.raw`\mathrm{tr}\left(\Pi_\lambda\right) = m_\lambda` },
    labels: ["trace_of_eigenprojector_of_W_is_multiplicity"],
    lean: ["Ising2D.trace_of_eigenprojector_of_W_is_multiplicity"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\lambda \in \mathbb{C}`),
        ", and use ",
        math(String.raw`\Pi_\lambda`),
        " of ",
        ref("def_eigenprojector_of_W_by_sector_weights"),
        " and ",
        math(String.raw`m_\lambda`),
        " of ",
        ref("def_multiplicity_of_W_eigenvalue_by_sector_weights"),
        ". Then",
      ]),
      displayMath(String.raw`\mathrm{tr}\left(\Pi_\lambda\right) = m_\lambda`),
      paragraph(["holds (the trace is that of ", ref("def_trace"), ")."]),
    ],
    proof: [
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is the power of an integer ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " of ",
        ref("def_power_of_integer"),
        ", and ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ". This size satisfies the premise on the matrix size in the claims on the trace cited below.",
      ]),
      paragraph([
        "Write ",
        math(String.raw`\check{c}_\epsilon := \chi^{(+)}_\epsilon\,\delta_\lambda((\check\Lambda_\epsilon)_{\mathbb{C}})`),
        " and ",
        math(String.raw`\hat{c}_\epsilon := \chi^{(-)}_\epsilon\,\delta_\lambda((\hat\Lambda_\epsilon)_{\mathbb{C}})`),
        ", and omit the ranges of the summation indices.",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(\Pi_\lambda\right)
&= \mathrm{tr}\Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{def_eigenprojector_of_W_by_sector_weights}) \\
&= \mathrm{tr}\Bigl(1_{\mathbb{C}}\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + 1_{\mathbb{C}}\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{from the right-hand side to the left-hand side, applied to the two sums simultaneously}) \\
&= 1_{\mathbb{C}}\,\mathrm{tr}\Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon\Bigr) + 1_{\mathbb{C}}\,\mathrm{tr}\Bigl(\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{trace_basic_properties}\ \text{(1)}\ (\alpha, \beta \to 1_{\mathbb{C}})) \\
&= \mathrm{tr}\Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon\Bigr) + \mathrm{tr}\Bigl(\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{applied to the two terms simultaneously}) \\
&= \sum_{\epsilon}\mathrm{tr}\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}\mathrm{tr}\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \blkref{trace_of_sum_over_binary_words}\ \text{applied to the two sums simultaneously}) \\
&= \sum_{\epsilon}\check{c}_\epsilon\,\mathrm{tr}\left(\check{Q}_\epsilon\right) + \sum_{\epsilon}\hat{c}_\epsilon\,\mathrm{tr}\left(\hat{Q}_\epsilon\right)
&&(\because\ \blkref{trace_of_scalar_multiple}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\check{c}_\epsilon 1_{\mathbb{C}} + \sum_{\epsilon}\hat{c}_\epsilon\,\mathrm{tr}\left(\hat{Q}_\epsilon\right)
&&(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(4):}\ \mathrm{tr}(\check{Q}_\epsilon) = 1\ \text{, applied to each term simultaneously}) \\
&= \sum_{\epsilon}\check{c}_\epsilon 1_{\mathbb{C}} + \sum_{\epsilon}\hat{c}_\epsilon 1_{\mathbb{C}}
&&(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(4):}\ \mathrm{tr}(\hat{Q}_\epsilon) = 1\ \text{, applied to each term simultaneously}) \\
&= \sum_{\epsilon}\check{c}_\epsilon + \sum_{\epsilon}\hat{c}_\epsilon
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon\,\delta_\lambda(\check\lambda_\epsilon) + \sum_{\epsilon}\chi^{(-)}_\epsilon\,\delta_\lambda(\hat\lambda_\epsilon)
&&(\because\ \check{c}_\epsilon,\ \hat{c}_\epsilon\ \text{as set}) \\
&= m_\lambda
&&(\because\ \blkref{def_multiplicity_of_W_eigenvalue_by_sector_weights}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の (2) を、1 ブロック 1 主張にするため独立させた。数値検証: sagemath/check/trace_of_eigenprojector_of_W_is_multiplicity/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_eigenprojector_of_W_is_idempotent",
    kind: "claim",
    title: { tex: String.raw`\Pi_\lambda\Pi_\lambda = \Pi_\lambda` },
    labels: ["eigenprojector_of_W_is_idempotent"],
    lean: ["Ising2D.eigenprojector_of_W_is_idempotent"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\lambda \in \mathbb{C}`),
        ", and use ",
        math(String.raw`\Pi_\lambda`),
        " of ",
        ref("def_eigenprojector_of_W_by_sector_weights"),
        ". Then",
      ]),
      displayMath(String.raw`\Pi_\lambda\Pi_\lambda = \Pi_\lambda`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`p := 2^{M_{\mathrm{col}}}`),
        ", and for ",
        math(String.raw`k \in \{1,\dots,p\}`),
        " define ",
        math(String.raw`b_k \in \mathbb{C}^{p}`),
        " by ",
        math(String.raw`(b_k)_i := (\Pi_\lambda)_{ik}`),
        " (",
        math(String.raw`i \in \{1,\dots,p\}`),
        "). Since all the corresponding entries of both sides are equal, ",
        math(String.raw`\Pi_\lambda = \left[\,b_1\ \cdots\ b_p\,\right]`),
        " for the matrix of ",
        ref("mat_columnwise"),
        " formed by arranging columns. For each ",
        math(String.raw`k`),
        " and ",
        math(String.raw`i`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(Wb_k\right)_i
&= \left(\left[\,Wb_1\ \cdots\ Wb_p\,\right]\right)_{ik}
&&(\because\ \text{definition of the entries of the matrix formed by arranging columns}) \\
&= \left(W\left[\,b_1\ \cdots\ b_p\,\right]\right)_{ik}
&&(\because\ \blkref{mat_columnwise}\ (A \to W)\ \text{from the right-hand side to the left-hand side}) \\
&= \left(W\Pi_\lambda\right)_{ik}
&&(\because\ \Pi_\lambda = \left[\,b_1\ \cdots\ b_p\,\right]) \\
&= \left(\lambda\Pi_\lambda\right)_{ik}
&&(\because\ \blkref{W_times_eigenprojector_is_lambda_times_eigenprojector}) \\
&= \lambda\left(\Pi_\lambda\right)_{ik}
&&(\because\ \blkref{def_matrix_scalar_multiple}) \\
&= \lambda\left(b_k\right)_i
&&(\because\ b_k\ \text{as set}) \\
&= \left(\lambda b_k\right)_i
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "holds, so ",
        math(String.raw`Wb_k = \lambda b_k`),
        ", and by ",
        ref("eigenprojector_fixes_eigenvectors_of_W"),
        " (",
        math(String.raw`x \to b_k`),
        "), ",
        math(String.raw`b_k = \Pi_\lambda b_k`),
        ". We use this.",
      ]),
      displayMath(String.raw`\begin{aligned}
\Pi_\lambda\Pi_\lambda
&= \Pi_\lambda\left[\,b_1\ \cdots\ b_p\,\right]
&&(\because\ \Pi_\lambda = \left[\,b_1\ \cdots\ b_p\,\right]) \\
&= \left[\,\Pi_\lambda b_1\ \cdots\ \Pi_\lambda b_p\,\right]
&&(\because\ \blkref{mat_columnwise}\ (A \to \Pi_\lambda)) \\
&= \left[\,b_1\ \cdots\ b_p\,\right]
&&(\because\ \Pi_\lambda b_k = b_k\ \text{applied to each column simultaneously}) \\
&= \Pi_\lambda
&&(\because\ \Pi_\lambda = \left[\,b_1\ \cdots\ b_p\,\right])
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の (5) を、1 ブロック 1 主張にするため独立させた。数値検証: sagemath/check/eigenprojector_of_W_is_idempotent/。",
      ],
    },
  },
  {
    id: "full_spectrum_theorem_full_spectrum_of_symmetrized_transfer_matrix",
    kind: "theorem",
    standing: "mainTheorem",
    title: { tex: String.raw`W \text{: the set of all eigenvalues}` },
    labels: ["full_spectrum_of_symmetrized_transfer_matrix"],
    lean: ["Ising2D.full_spectrum_of_symmetrized_transfer_matrix"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and use ",
        math(String.raw`W \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        ", ",
        "the following ",
      ]),
      displayMath(String.raw`\check\Lambda_\epsilon = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\Bigr)
\quad \left(\epsilon \in \{0,1\}^{\check{\mathcal{M}}}\right)`),
      paragraph([
        "and ",
      ]),
      displayMath(String.raw`\hat\Lambda_\epsilon = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
\quad \left(\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}\right)`),
      paragraph([
        "(",
        math(String.raw`\hat\varepsilon_\mu`),
        " is that of ",
        ref("def_hat_epsilon"),
        "; it is ",
        math(String.raw`\gamma(\theta_\mu)`),
        " for ",
        math(String.raw`\mu \neq M_{\mathrm{col}}`),
        ", and the signed ",
        math(String.raw`e(0)`),
        " for the zero mode ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        "), and the weights ",
        math(String.raw`\chi^{(\pm)}_\epsilon`),
        " of ",
        ref("def_plus_sector_weight_of_check_Q"),
        " and ",
        ref("def_minus_sector_weight_of_hat_Q"),
        ". Then the set of all eigenvalues (",
        ref("def_eigenvalue"),
        ") of ",
        math(String.raw`W`),
        " is",
      ]),
      displayMath(String.raw`\left\{(\check\Lambda_\epsilon)_{\mathbb{C}} \;\middle|\; \chi^{(+)}_\epsilon = 1_{\mathbb{C}}\right\} \cup \left\{(\hat\Lambda_\epsilon)_{\mathbb{C}} \;\middle|\; \chi^{(-)}_\epsilon = 1_{\mathbb{C}}\right\}`),
      paragraph(["."]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`\check\lambda_\epsilon := (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " and ",
        math(String.raw`\hat\lambda_\epsilon := (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        ", and omit the ranges of the summation indices. For ",
        math(String.raw`\lambda \in \mathbb{C}`),
        ", let ",
        math(String.raw`\Pi_\lambda`),
        " be that of ",
        ref("def_eigenprojector_of_W_by_sector_weights"),
        ", and let ",
        math(String.raw`\check{c}_\epsilon := \chi^{(+)}_\epsilon\,\delta_\lambda(\check\lambda_\epsilon)`),
        " and ",
        math(String.raw`\hat{c}_\epsilon := \chi^{(-)}_\epsilon\,\delta_\lambda(\hat\lambda_\epsilon)`),
        ". Column vectors are matrices of ",
        ref("mat_mult"),
        " with ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " rows and 1 column, ",
        math(String.raw`O`),
        " is the zero matrix of ",
        ref("def_zero_matrix"),
        ", and ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        ".",
      ]),
      paragraph([
        "Preparation (P1). If ",
        math(String.raw`Q \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " and ",
        math(String.raw`\mu \in \mathbb{C}`),
        " satisfy ",
        math(String.raw`QQ = Q`),
        ", ",
        math(String.raw`\mathrm{tr}(Q) = 1_{\mathbb{C}}`),
        ", and ",
        math(String.raw`WQ = \mu Q`),
        ", then ",
        math(String.raw`\mu`),
        " is an eigenvalue of ",
        math(String.raw`W`),
        ". By ",
        ref("idempotent_with_trace_one_has_nonzero_fixed_column"),
        ", ",
        math(String.raw`Q`),
        " has a column, the ",
        math(String.raw`k`),
        "-th column ",
        math(String.raw`q_k`),
        ", satisfying ",
        math(String.raw`q_k \neq O`),
        " and ",
        math(String.raw`Qq_k = q_k`),
        "; set ",
        math(String.raw`q := q_k`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
Wq
&= W\left(Qq\right)
&&(\because\ Qq = q\ \text{from the right-hand side to the left-hand side}) \\
&= \left(WQ\right)q
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\mu Q\right)q
&&(\because\ \text{the assumption}\ WQ = \mu Q) \\
&= \mu\left(Qq\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \mu q
&&(\because\ Qq = q)
\end{aligned}`),
      paragraph([
        "holds, so by ",
        math(String.raw`q \neq O`),
        " and ",
        ref("def_eigenvalue"),
        ", ",
        math(String.raw`\mu`),
        " is an eigenvalue of ",
        math(String.raw`W`),
        ".",
      ]),
      paragraph([
        math(String.raw`\supseteq`),
        ": suppose that ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " satisfies ",
        math(String.raw`\chi^{(+)}_\epsilon = 1_{\mathbb{C}}`),
        ". Since ",
        math(String.raw`\check{Q}_\epsilon\check{Q}_\epsilon = \check{Q}_\epsilon`),
        " of ",
        ref("check_joint_eigenspace_decomposition"),
        " (1), ",
        math(String.raw`\mathrm{tr}\left(\check{Q}_\epsilon\right) = 1_{\mathbb{C}}`),
        " of (4) of the same block, and ",
        math(String.raw`W\check{Q}_\epsilon = \check\lambda_\epsilon\check{Q}_\epsilon`),
        " of the “in particular” part of ",
        ref("W_on_weighted_check_Q"),
        " are the assumptions of (P1) (",
        math(String.raw`Q \to \check{Q}_\epsilon,\ \mu \to \check\lambda_\epsilon`),
        "), ",
        math(String.raw`\check\lambda_\epsilon`),
        " is an eigenvalue of ",
        math(String.raw`W`),
        ". Suppose that ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " satisfies ",
        math(String.raw`\chi^{(-)}_\epsilon = 1_{\mathbb{C}}`),
        ". Since ",
        math(String.raw`\hat{Q}_\epsilon\hat{Q}_\epsilon = \hat{Q}_\epsilon`),
        " of ",
        ref("hat_joint_eigenspace_decomposition"),
        " (1), ",
        math(String.raw`\mathrm{tr}\left(\hat{Q}_\epsilon\right) = 1_{\mathbb{C}}`),
        " of (4) of the same block, and ",
        math(String.raw`W\hat{Q}_\epsilon = \hat\lambda_\epsilon\hat{Q}_\epsilon`),
        " of the “in particular” part of ",
        ref("W_on_weighted_hat_Q"),
        " are the assumptions of (P1) (",
        math(String.raw`Q \to \hat{Q}_\epsilon,\ \mu \to \hat\lambda_\epsilon`),
        "), ",
        math(String.raw`\hat\lambda_\epsilon`),
        " is an eigenvalue of ",
        math(String.raw`W`),
        ".",
      ]),
      paragraph([
        "Preparation (P2). For ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(0_{\mathbb{C}}I)X
&= 0_{\mathbb{C}}(IX)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= 0_{\mathbb{C}}X
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`),
      paragraph(["holds."]),
      paragraph([
        math(String.raw`\subseteq`),
        ": let ",
        math(String.raw`\lambda`),
        " be an eigenvalue of ",
        math(String.raw`W`),
        ", and take ",
        math(String.raw`v`),
        " satisfying ",
        math(String.raw`v \neq O`),
        " and ",
        math(String.raw`Wv = \lambda v`),
        ". By ",
        ref("eigenspace_of_W_is_image_of_eigenprojector"),
        ", there is ",
        math(String.raw`x`),
        " satisfying ",
        math(String.raw`v = \Pi_\lambda x`),
        ". If we assume ",
        math(String.raw`\check{c}_\epsilon = \hat{c}_\epsilon = 0_{\mathbb{C}}`),
        " for all ",
        math(String.raw`\epsilon`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\Pi_\lambda
&= \sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon
&&(\because\ \blkref{def_eigenprojector_of_W_by_sector_weights}) \\
&= \sum_{\epsilon}0_{\mathbb{C}}\check{Q}_\epsilon + \sum_{\epsilon}0_{\mathbb{C}}\hat{Q}_\epsilon
&&(\because\ \text{the assumption}\ \check{c}_\epsilon = \hat{c}_\epsilon = 0_{\mathbb{C}}\ \text{, applied to each term simultaneously}) \\
&= \sum_{\epsilon}(0_{\mathbb{C}}I)\check{Q}_\epsilon + \sum_{\epsilon}(0_{\mathbb{C}}I)\hat{Q}_\epsilon
&&(\because\ \text{(P2), from the right-hand side to the left-hand side, applied to each term simultaneously}) \\
&= (0_{\mathbb{C}}I)\sum_{\epsilon}\check{Q}_\epsilon + (0_{\mathbb{C}}I)\sum_{\epsilon}\hat{Q}_\epsilon
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to 0_{\mathbb{C}}I)\ \text{from the right-hand side to the left-hand side, applied to the two sums simultaneously}) \\
&= O\sum_{\epsilon}\check{Q}_\epsilon + O\sum_{\epsilon}\hat{Q}_\epsilon
&&(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (A \to I)\ \text{applied to the two terms simultaneously}) \\
&= O + O
&&(\because\ \blkref{zero_matrix_is_left_zero_of_mat_mult}\ \text{applied to the two terms simultaneously}) \\
&= O
&&(\because\ \blkref{matrix_plus_zero_matrix})
\end{aligned}`),
      paragraph(["so that"]),
      displayMath(String.raw`\begin{aligned}
v
&= \Pi_\lambda x
&&(\because\ x\ \text{as chosen}) \\
&= Ox
&&(\because\ \text{the preceding chain:}\ \Pi_\lambda = O) \\
&= O
&&(\because\ \blkref{zero_matrix_is_left_zero_of_mat_mult})
\end{aligned}`),
      paragraph([
        "This contradicts ",
        math(String.raw`v \neq O`),
        ". Hence there is ",
        math(String.raw`\epsilon_0`),
        " satisfying ",
        math(String.raw`\check{c}_{\epsilon_0} \neq 0_{\mathbb{C}}`),
        " or ",
        math(String.raw`\hat{c}_{\epsilon_0} \neq 0_{\mathbb{C}}`),
        ". In the former case, ",
        math(String.raw`\chi^{(+)}_{\epsilon_0} \neq 0_{\mathbb{C}}`),
        " and ",
        math(String.raw`\delta_\lambda(\check\lambda_{\epsilon_0}) \neq 0_{\mathbb{C}}`),
        " (",
        ref("complex_zero_times_is_zero"),
        ", ",
        ref("complex_times_zero_is_zero"),
        "), so by the two-valuedness given by ",
        ref("epsilon_eigenvalue_on_check_Q"),
        ", the values in ",
        ref("plus_sector_weight_by_value_of_eta"),
        ", and ",
        ref("def_indicator_of_complex_value"),
        ", we have ",
        math(String.raw`\chi^{(+)}_{\epsilon_0} = 1_{\mathbb{C}}`),
        " and ",
        math(String.raw`\lambda = \check\lambda_{\epsilon_0}`),
        ". In the latter case, ",
        math(String.raw`\chi^{(-)}_{\epsilon_0} \neq 0_{\mathbb{C}}`),
        " and ",
        math(String.raw`\delta_\lambda(\hat\lambda_{\epsilon_0}) \neq 0_{\mathbb{C}}`),
        " (by the same two blocks), so by the two-valuedness given by ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        ", the values in ",
        ref("minus_sector_weight_by_value_of_hat_eta"),
        ", and ",
        ref("def_indicator_of_complex_value"),
        ", we have ",
        math(String.raw`\chi^{(-)}_{\epsilon_0} = 1_{\mathbb{C}}`),
        " and ",
        math(String.raw`\lambda = \hat\lambda_{\epsilon_0}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: SML (3.38) と直後の選択則にあたる W の全固有値を、固有空間への射影 Π_λ とそのトレースで述べた。重複度は im Π_λ の次元ではなく tr Π_λ で言い、次元の一般論を使わない。数値検証: sagemath/check/full_spectrum_of_symmetrized_transfer_matrix/。",
        "2026-12-10（レビューの直し）: Π_λ が射影であること (5) Π_λΠ_λ = Π_λ と、相異なる固有値の全体にわたる m_λ の和が 2^{M_col} であること (6) が示されていなかったので、主張に足して証明した。(5) は (1) の ⊇ の最初の鎖の WΠ_λ = λΠ_λ を列ごとに読み、(1) の ⊆ の鎖を各列へ当てる。(6) は重み 1 の各項が (3) によりちょうど一つの λ_j の m_{λ_j} にだけ数えられること (Q1) と、有限和と {0,1}^r の上の和の入れ替え (Q2) による。",
        "2026-12-10（レビューの直し）: (3) の ⊇ で、check_joint_eigenspace_decomposition (4) の dim im Q̌_ϵ = 1（次元の一般論）から零でない q ∈ im Q̌_ϵ を取っていたのを、同 (4) の tr Q̌_ϵ = 1 ≠ 0 から Q̌_ϵ の零でない列 q を取り、Q̌_ϵQ̌_ϵ = Q̌_ϵ を列ごとに読んで Q̌_ϵq = q を出す形に直した。次元・基底の一般論は使わない。",
        "2026-12-10（1 ブロック 1 主張）: 主張にあった六つの項を割った。このブロックには固有値の全体（もとの (3)）だけを残し、δ_λ・Π_λ・m_λ の定義、WΠ_λ = λΠ_λ、Wx = λx ⇒ x = Π_λx、もとの (1)・(2)・(5)、重みの個数の和（もとの (4)）、固有値の全体が有限であることと空でないこと、m_λ の和（もとの (6)）を、それぞれ独立のブロックにした。(3) の ⊇ の (−) の側を「同じ議論」と省いていたのを、(+) と (−) の両方に使える一般の記号の準備 (P1) とその当てはめにした。",
        "2026-12-10（レビューの直し）: 準備 (P1) で Q の零でない固定の列を取る議論を、選択則の章の idempotent_with_trace_one_has_nonzero_fixed_column（hat_Q_has_nonzero_fixed_column と共通）を引く形にした。主張と証明の筋は変えていない。",
        "2026-12-10（根拠の付け替え）: χ^{(±)}_{ϵ_0} ≠ 0_ℂ から χ^{(±)}_{ϵ_0} = 1_ℂ を出す根拠を、重みの定義から、定義から独立させた主張 plus_sector_weight_by_value_of_eta・minus_sector_weight_by_value_of_hat_eta に替えた。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_sum_of_plus_and_minus_sector_weights",
    kind: "claim",
    title: { tex: String.raw`\sum_\epsilon \chi^{(+)}_\epsilon + \sum_\epsilon \chi^{(-)}_\epsilon = 2^{M_{\mathrm{col}}}` },
    labels: ["sum_of_plus_and_minus_sector_weights"],
    lean: ["Ising2D.sum_of_plus_and_minus_sector_weights"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and use the weights ",
        math(String.raw`\chi^{(\pm)}_\epsilon`),
        " of ",
        ref("def_plus_sector_weight_of_check_Q"),
        " and ",
        ref("def_minus_sector_weight_of_hat_Q"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon + \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon = \left(2^{M_{\mathrm{col}}}\right)_{\mathbb{C}}`),
      paragraph([
        "holds. That is, the terms with weight ",
        math(String.raw`1`),
        " are ",
        math(String.raw`2^{M_{\mathrm{col}}-1}`),
        " on the ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " side (",
        ref("count_of_plus_sector_weights"),
        ") and ",
        math(String.raw`2^{M_{\mathrm{col}}-1}`),
        " on the ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " side (",
        ref("count_of_minus_sector_weights"),
        "), ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " in total.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\chi^{(+)}_\epsilon + \sum_{\epsilon}\chi^{(-)}_\epsilon
&= \left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}} + \sum_{\epsilon}\chi^{(-)}_\epsilon
&&(\because\ \blkref{count_of_plus_sector_weights}) \\
&= \left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}} + \left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}}
&&(\because\ \blkref{count_of_minus_sector_weights}) \\
&= \left(2^{M_{\mathrm{col}}-1} + 2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum}) \\
&= \left(2\cdot 2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_sum_of_two_equal_terms_is_twice}\ (a \to 2^{M_{\mathrm{col}}-1})) \\
&= \left(2^{M_{\mathrm{col}}-1}\cdot 2\right)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{: commutativity of multiplication}) \\
&= \left(2^{M_{\mathrm{col}}}\right)_{\mathbb{C}}
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ (a \to 2,\ m \to M_{\mathrm{col}}-1)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の (4)（Σχ^{(+)} = Σχ^{(−)} = 2^{M_col−1}、合わせて 2^{M_col}）を、1 ブロック 1 主張にするため独立させた。二つの等号は count_of_plus_sector_weights・count_of_minus_sector_weights そのものなので、このブロックは合わせた個数だけを述べる。証明はもとの (6) の鎖の後半である。数値検証: sagemath/check/sum_of_plus_and_minus_sector_weights/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_binary_words_form_a_finite_list",
    kind: "claim",
    title: { tex: String.raw`\{0,1\}^{r} \text{: its elements are exhausted by a finite list } \epsilon^{(1)},\dots,\epsilon^{(N_r)} \text{}` },
    labels: ["binary_words_form_a_finite_list"],
    lean: ["Ising2D.binary_words_form_a_finite_list"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        ", let ",
        math(String.raw`\{0,1\}^{r}`),
        " and ",
        math(String.raw`(\epsilon', e) \in \{0,1\}^{r+1}`),
        " be those of ",
        ref("def_sum_over_binary_words"),
        ". Set ",
        math(String.raw`N_1 := 2`),
        " and ",
        math(String.raw`N_{r+1} := 2N_r`),
        " (",
        math(String.raw`N_r \in \mathbb{Z}_{\geq 1}`),
        "). Then there exist ",
        math(String.raw`\epsilon^{(1)},\dots,\epsilon^{(N_r)} \in \{0,1\}^{r}`),
        " such that every ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        " has some ",
        math(String.raw`k \in \{1,\dots,N_r\}`),
        " satisfying ",
        math(String.raw`\epsilon = \epsilon^{(k)}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We show this by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r = 1`),
        ", by ",
        ref("def_sum_over_binary_words"),
        " the elements of ",
        math(String.raw`\{0,1\}^{1}`),
        " are ",
        math(String.raw`(1)`),
        " and ",
        math(String.raw`(0)`),
        ", so it suffices to set ",
        math(String.raw`\epsilon^{(1)} := (1)`),
        " and ",
        math(String.raw`\epsilon^{(2)} := (0)`),
        " (",
        math(String.raw`N_1 = 2`),
        ").",
      ]),
      paragraph([
        "Suppose that ",
        math(String.raw`\epsilon^{(1)},\dots,\epsilon^{(N_r)}`),
        " have been obtained for ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`j \in \{1,\dots,N_r\}`),
        ", setting ",
        math(String.raw`\epsilon^{(2j-1)}_{+} := (\epsilon^{(j)}, 1)`),
        " and ",
        math(String.raw`\epsilon^{(2j)}_{+} := (\epsilon^{(j)}, 0)`),
        " (",
        ref("def_sum_over_binary_words"),
        "), we have ",
        math(String.raw`\epsilon^{(1)}_{+},\dots,\epsilon^{(2N_r)}_{+} \in \{0,1\}^{r+1}`),
        ", and ",
        math(String.raw`2N_r = N_{r+1}`),
        ". Take ",
        math(String.raw`\epsilon \in \{0,1\}^{r+1}`),
        ", define ",
        math(String.raw`\epsilon' \in \{0,1\}^{r}`),
        " by ",
        math(String.raw`\epsilon'_i := \epsilon_i`),
        " (",
        math(String.raw`i \in \{1,\dots,r\}`),
        "), and set ",
        math(String.raw`e := \epsilon_{r+1} \in \{0,1\}`),
        ". For ",
        math(String.raw`i \in \{1,\dots,r\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(\epsilon', e)_i
&= \epsilon'_i
&&(\because\ \blkref{def_sum_over_binary_words}\ \text{:}\ (\epsilon', e)\ \text{as defined}) \\
&= \epsilon_i
&&(\because\ \epsilon'\ \text{as defined})
\end{aligned}`),
      paragraph(["and"]),
      displayMath(String.raw`\begin{aligned}
(\epsilon', e)_{r+1}
&= e
&&(\because\ \blkref{def_sum_over_binary_words}\ \text{:}\ (\epsilon', e)\ \text{as defined}) \\
&= \epsilon_{r+1}
&&(\because\ e\ \text{as defined})
\end{aligned}`),
      paragraph([
        "hold, so ",
        math(String.raw`\epsilon = (\epsilon', e)`),
        " as maps. By the induction hypothesis, there is ",
        math(String.raw`j \in \{1,\dots,N_r\}`),
        " satisfying ",
        math(String.raw`\epsilon' = \epsilon^{(j)}`),
        ". If ",
        math(String.raw`e = 1`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\epsilon
&= (\epsilon', e)
&&(\because\ \text{the preceding comparison of components}) \\
&= (\epsilon', 1)
&&(\because\ e = 1) \\
&= (\epsilon^{(j)}, 1)
&&(\because\ \epsilon' = \epsilon^{(j)}) \\
&= \epsilon^{(2j-1)}_{+}
&&(\because\ \epsilon^{(2j-1)}_{+}\ \text{as defined})
\end{aligned}`),
      paragraph([
        "and if ",
        math(String.raw`e = 0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\epsilon
&= (\epsilon', e)
&&(\because\ \text{the preceding comparison of components}) \\
&= (\epsilon', 0)
&&(\because\ e = 0) \\
&= (\epsilon^{(j)}, 0)
&&(\because\ \epsilon' = \epsilon^{(j)}) \\
&= \epsilon^{(2j)}_{+}
&&(\because\ \epsilon^{(2j)}_{+}\ \text{as defined})
\end{aligned}`),
      paragraph([
        "holds. Hence it also holds for ",
        math(String.raw`r+1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: set_of_eigenvalues_of_W_is_finite が「{0,1}^𝓜̌・{0,1}^𝓜̂ は有限集合」を散文だけで使っていたので、その根拠として、def_sum_over_binary_words の {0,1}^r の元が有限個の列で尽くされることを帰納法で示す主張として置いた。数値検証: sagemath/check/binary_words_form_a_finite_list/。",
        "2026-12-10（書式の直し）: 帰納の段の地の文に書いていた等号の連鎖 (ϵ', e)_i = ϵ'_i = ϵ_i、(ϵ', e)_{r+1} = e = ϵ_{r+1}、ϵ = (ϵ^{(j)}, 1) = ϵ_+^{(2j−1)}、ϵ = (ϵ^{(j)}, 0) = ϵ_+^{(2j)} を、1 行 1 等号の式にした。主張と証明の筋は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_set_of_eigenvalues_of_W_is_finite",
    kind: "claim",
    title: { tex: String.raw`W \text{: the set of all eigenvalues is a finite set}` },
    labels: ["set_of_eigenvalues_of_W_is_finite"],
    lean: ["Ising2D.set_of_eigenvalues_of_W_is_finite"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". The set of all eigenvalues (",
        ref("def_eigenvalue"),
        ") of ",
        math(String.raw`W`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        " is a finite set.",
      ]),
    ],
    proof: [
      paragraph([
        "Since ",
        math(String.raw`\check{\mathcal{M}} = \hat{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
        ", by ",
        ref("binary_words_form_a_finite_list"),
        " (",
        math(String.raw`r \to M_{\mathrm{col}}`),
        ") there are ",
        math(String.raw`\epsilon^{(1)},\dots,\epsilon^{(N)} \in \{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{\hat{\mathcal{M}}}`),
        " (",
        math(String.raw`N := N_{M_{\mathrm{col}}}`),
        ") such that every ",
        math(String.raw`\epsilon`),
        " has some ",
        math(String.raw`k \in \{1,\dots,N\}`),
        " satisfying ",
        math(String.raw`\epsilon = \epsilon^{(k)}`),
        ". Let ",
        math(String.raw`\lambda`),
        " be an eigenvalue of ",
        math(String.raw`W`),
        ". By ",
        ref("full_spectrum_of_symmetrized_transfer_matrix"),
        ", there is ",
        math(String.raw`\epsilon`),
        " satisfying ",
        math(String.raw`\lambda = (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " or ",
        math(String.raw`\lambda = (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        ", and writing that ",
        math(String.raw`\epsilon`),
        " as ",
        math(String.raw`\epsilon^{(k)}`),
        ", we see that ",
        math(String.raw`\lambda`),
        " is equal to one of the ",
        math(String.raw`2N`),
        " complex numbers",
      ]),
      displayMath(String.raw`(\check\Lambda_{\epsilon^{(1)}})_{\mathbb{C}},\ \dots,\ (\check\Lambda_{\epsilon^{(N)}})_{\mathbb{C}},\
(\hat\Lambda_{\epsilon^{(1)}})_{\mathbb{C}},\ \dots,\ (\hat\Lambda_{\epsilon^{(N)}})_{\mathbb{C}}`),
      paragraph([
        "Hence the set of all eigenvalues is a subset of the set of these ",
        math(String.raw`2N`),
        " complex numbers, and is a finite set.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の (6) の前半（固有値の全体は有限集合で空でない）のうち有限であることを、1 ブロック 1 主張にするため独立させた。数値検証: sagemath/check/set_of_eigenvalues_of_W_is_finite/。",
        "2026-12-10（レビューの直し）: 「{0,1}^𝓜̌・{0,1}^𝓜̂ は有限集合」を散文だけで述べていたのを、binary_words_form_a_finite_list を引き、固有値の全体が 2N 個の複素数の列の部分集合であることを書き下す形にした。主張は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_set_of_eigenvalues_of_W_is_nonempty",
    kind: "claim",
    title: { tex: String.raw`W \text{: the set of all eigenvalues is nonempty}` },
    labels: ["set_of_eigenvalues_of_W_is_nonempty"],
    lean: ["Ising2D.set_of_eigenvalues_of_W_is_nonempty"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". The set of all eigenvalues (",
        ref("def_eigenvalue"),
        ") of ",
        math(String.raw`W`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        " is nonempty.",
      ]),
    ],
    proof: [
      paragraph([
        "The notation is that of ",
        ref("full_spectrum_of_symmetrized_transfer_matrix"),
        ", and we omit the ranges of the summation indices. If we assume ",
        math(String.raw`\chi^{(+)}_\epsilon = 0_{\mathbb{C}}`),
        " for all ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\chi^{(+)}_\epsilon
&= \sum_{\epsilon}0_{\mathbb{C}}
&&(\because\ \text{the assumption}\ \chi^{(+)}_\epsilon = 0_{\mathbb{C}}\ \text{, applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(0_{\mathbb{C}} + 0_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z \to 0_{\mathbb{C}})\ \text{from the right-hand side to the left-hand side, applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(0_{\mathbb{C}}0_{\mathbb{C}} + 0_{\mathbb{C}}0_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 0_{\mathbb{C}})\ \text{from the right-hand side to the left-hand side, applied at 2 places in each term simultaneously}) \\
&= 0_{\mathbb{C}}\sum_{\epsilon}0_{\mathbb{C}} + 0_{\mathbb{C}}\sum_{\epsilon}0_{\mathbb{C}}
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (a, b \to 0_{\mathbb{C}},\ z_\epsilon, w_\epsilon \to 0_{\mathbb{C}})) \\
&= 0_{\mathbb{C}} + 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ \text{applied to the two terms simultaneously}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z \to 0_{\mathbb{C}}))
\end{aligned}`),
      paragraph([
        "This contradicts ",
        math(String.raw`\sum_{\epsilon}\chi^{(+)}_\epsilon = \left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}}`),
        " of ",
        ref("count_of_plus_sector_weights"),
        " and ",
        math(String.raw`\left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}} \neq 0_{\mathbb{C}}`),
        ", which follows from ",
        math(String.raw`2^{M_{\mathrm{col}}-1} > 0`),
        " (from ",
        math(String.raw`0 < 2`),
        " of ",
        ref("real_zero_less_than_two"),
        ", at each step ",
        math(String.raw`a^{m+1} := a^m a`),
        " of ",
        ref("def_power_of_real_number"),
        " by ",
        ref("real_product_of_positives_is_positive"),
        ") and ",
        ref("inclusion_rr_to_cc_is_injective"),
        ". Hence, by the two-valuedness given by ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " and the values in ",
        ref("plus_sector_weight_by_value_of_eta"),
        ", there is ",
        math(String.raw`\epsilon`),
        " satisfying ",
        math(String.raw`\chi^{(+)}_{\epsilon} = 1_{\mathbb{C}}`),
        ", and by ",
        ref("full_spectrum_of_symmetrized_transfer_matrix"),
        " its ",
        math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " is an eigenvalue, so the set of all eigenvalues is nonempty.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の (6) の前半のうち空でないことを、1 ブロック 1 主張にするため独立させた。Σχ^{(+)} = 0 を linearity_of_sum_over_binary_words_of_complex_numbers（a, b → 0）の一行で済ませていたのを、0_ℂ = 0_ℂ0_ℂ + 0_ℂ0_ℂ を経る鎖にした。数値検証: sagemath/check/set_of_eigenvalues_of_W_is_nonempty/。",
        "2026-12-10（根拠の付け替え）: χ^{(+)}_ϵ ≠ 0_ℂ から χ^{(+)}_ϵ = 1_ℂ を出す根拠を、重みの定義から、定義から独立させた主張 plus_sector_weight_by_value_of_eta に替えた。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_sum_of_multiplicities_over_distinct_eigenvalues_of_W",
    kind: "claim",
    title: { tex: String.raw`\sum_{j=1}^{s} m_{\lambda_j} = 2^{M_{\mathrm{col}}}` },
    labels: ["sum_of_multiplicities_over_distinct_eigenvalues_of_W"],
    lean: ["Ising2D.sum_of_multiplicities_over_distinct_eigenvalues_of_W", "Ising2D.sum_of_multiplicities_over_distinct_eigenvalues_of_W_of_finset"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and use ",
        math(String.raw`m_\lambda`),
        " of ",
        ref("def_multiplicity_of_W_eigenvalue_by_sector_weights"),
        ". The set of all eigenvalues of ",
        math(String.raw`W`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        " is a finite set (",
        ref("set_of_eigenvalues_of_W_is_finite"),
        ") and is nonempty (",
        ref("set_of_eigenvalues_of_W_is_nonempty"),
        "). Listing its elements without repetition as ",
        math(String.raw`\lambda_1, \dots, \lambda_s \in \mathbb{C}`),
        " (",
        math(String.raw`s \in \mathbb{Z}_{\geq 1}`),
        "; ",
        math(String.raw`\lambda_j \neq \lambda_k`),
        " if ",
        math(String.raw`j \neq k`),
        "), we have",
      ]),
      displayMath(String.raw`\sum_{j=1}^{s} m_{\lambda_j} = \left(2^{M_{\mathrm{col}}}\right)_{\mathbb{C}}`),
      paragraph([
        "(the left-hand side is the finite sum of ",
        ref("def_finite_sum_of_complex_numbers"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`\check\lambda_\epsilon := (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " and ",
        math(String.raw`\hat\lambda_\epsilon := (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        ", and omit the range of the summation index in sums over ",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}}`),
        " and ",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}}`),
        ".",
      ]),
      paragraph([
        "Preparation (Q1). If ",
        math(String.raw`\chi \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " and ",
        math(String.raw`\mu \in \mathbb{C}`),
        " satisfy “if ",
        math(String.raw`\chi = 1_{\mathbb{C}}`),
        ", then ",
        math(String.raw`\mu`),
        " is an eigenvalue of ",
        math(String.raw`W`),
        "”, then ",
        math(String.raw`\sum_{j=1}^{s}\chi\,\delta_{\lambda_j}(\mu) = \chi`),
        " (",
        math(String.raw`\delta_{\lambda_j}`),
        " is that of ",
        ref("def_indicator_of_complex_value"),
        "). If ",
        math(String.raw`\chi = 0_{\mathbb{C}}`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{s}\chi\,\delta_{\lambda_j}(\mu)
&= \sum_{j=1}^{s}0_{\mathbb{C}}\,\delta_{\lambda_j}(\mu)
&&(\because\ \chi = 0_{\mathbb{C}}) \\
&= \sum_{j=1}^{s}0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ \text{applied to each term simultaneously}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{finite_sum_of_complex_zeros}) \\
&= \chi
&&(\because\ \chi = 0_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "holds. If ",
        math(String.raw`\chi = 1_{\mathbb{C}}`),
        ", then, since ",
        math(String.raw`\mu`),
        " is an eigenvalue, there exists ",
        math(String.raw`k \in \{1,\dots,s\}`),
        " with ",
        math(String.raw`\mu = \lambda_k`),
        ", and, since the ",
        math(String.raw`\lambda_j`),
        " are distinct, ",
        math(String.raw`\mu \neq \lambda_j`),
        " if ",
        math(String.raw`j \neq k`),
        ". Setting ",
        math(String.raw`r_j := 1`),
        " if ",
        math(String.raw`j = k`),
        " and ",
        math(String.raw`r_j := 0`),
        " if ",
        math(String.raw`j \neq k`),
        " (",
        math(String.raw`r_j \in \mathbb{R}`),
        "), we have ",
        math(String.raw`\delta_{\lambda_j}(\mu) = (r_j)_{\mathbb{C}}`),
        " by ",
        ref("def_indicator_of_complex_value"),
        " and the shorthand ",
        math(String.raw`0_{\mathbb{C}}`),
        ", ",
        math(String.raw`1_{\mathbb{C}}`),
        " from ",
        ref("inclusion_rr_to_cc"),
        ". Therefore",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{s}\chi\,\delta_{\lambda_j}(\mu)
&= \sum_{j=1}^{s}1_{\mathbb{C}}\,\delta_{\lambda_j}(\mu)
&&(\because\ \chi = 1_{\mathbb{C}}) \\
&= \sum_{j=1}^{s}\delta_{\lambda_j}(\mu)
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{applied to each term simultaneously}) \\
&= \sum_{j=1}^{s}(r_j)_{\mathbb{C}}
&&(\because\ \delta_{\lambda_j}(\mu) = (r_j)_{\mathbb{C}}\ \text{applied to each term simultaneously}) \\
&= \Bigl(\sum_{j=1}^{s}r_j\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_finite_sum}) \\
&= (r_k)_{\mathbb{C}}
&&(\because\ \blkref{finite_sum_of_real_numbers_with_single_nonzero_term}\ (m \to s)) \\
&= (1)_{\mathbb{C}}
&&(\because\ r_k = 1) \\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{: shorthand}) \\
&= \chi
&&(\because\ \chi = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "holds. For each ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", we have ",
        math(String.raw`\chi^{(+)}_\epsilon \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " by the two-valuedness from ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " and by ",
        ref("plus_sector_weight_by_value_of_eta"),
        ", and by ",
        ref("full_spectrum_of_symmetrized_transfer_matrix"),
        ", ",
        math(String.raw`\check\lambda_\epsilon`),
        " is an eigenvalue if ",
        math(String.raw`\chi^{(+)}_\epsilon = 1_{\mathbb{C}}`),
        "; hence (Q1) (",
        math(String.raw`\chi \to \chi^{(+)}_\epsilon,\ \mu \to \check\lambda_\epsilon`),
        ") gives ",
        math(String.raw`\sum_{j=1}^{s}\chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon) = \chi^{(+)}_\epsilon`),
        ". For each ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ", we have ",
        math(String.raw`\chi^{(-)}_\epsilon \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " by the two-valuedness from ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " and by ",
        ref("minus_sector_weight_by_value_of_hat_eta"),
        ", and by ",
        ref("full_spectrum_of_symmetrized_transfer_matrix"),
        ", ",
        math(String.raw`\hat\lambda_\epsilon`),
        " is an eigenvalue if ",
        math(String.raw`\chi^{(-)}_\epsilon = 1_{\mathbb{C}}`),
        "; hence (Q1) (",
        math(String.raw`\chi \to \chi^{(-)}_\epsilon,\ \mu \to \hat\lambda_\epsilon`),
        ") gives ",
        math(String.raw`\sum_{j=1}^{s}\chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon) = \chi^{(-)}_\epsilon`),
        ".",
      ]),
      paragraph([
        "Preparation (Q2). For ",
        math(String.raw`z_{j,\epsilon} \in \mathbb{C}`),
        " indexed by ",
        math(String.raw`j \in \{1,\dots,s\}`),
        " and ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", and ",
        math(String.raw`w_{j,\epsilon} \in \mathbb{C}`),
        " indexed by ",
        math(String.raw`j`),
        " and ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ", we have, for ",
        math(String.raw`t \in \{1,\dots,s\}`),
        ",",
      ]),
      displayMath(String.raw`\sum_{j=1}^{t}\Bigl(\sum_{\epsilon}z_{j,\epsilon} + \sum_{\epsilon}w_{j,\epsilon}\Bigr)
= \sum_{\epsilon}\sum_{j=1}^{t}z_{j,\epsilon} + \sum_{\epsilon}\sum_{j=1}^{t}w_{j,\epsilon}`),
      paragraph([
        "We show this by induction on ",
        math(String.raw`t`),
        ". For ",
        math(String.raw`t = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1}\Bigl(\sum_{\epsilon}z_{j,\epsilon} + \sum_{\epsilon}w_{j,\epsilon}\Bigr)
&= \sum_{\epsilon}z_{1,\epsilon} + \sum_{\epsilon}w_{1,\epsilon}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers}\ \text{, the case}\ m = 1\ \text{}) \\
&= \sum_{\epsilon}\sum_{j=1}^{1}z_{j,\epsilon} + \sum_{\epsilon}\sum_{j=1}^{1}w_{j,\epsilon}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers}\ \text{, the case}\ m = 1\ \text{, from the right-hand side to the left-hand side, applied to each term simultaneously})
\end{aligned}`),
      paragraph([
        "Suppose that it holds for ",
        math(String.raw`t`),
        " and that ",
        math(String.raw`t + 1 \leq s`),
        ". Writing ",
        math(String.raw`A := \sum_{\epsilon}\sum_{j=1}^{t}z_{j,\epsilon}`),
        ", ",
        math(String.raw`B := \sum_{\epsilon}\sum_{j=1}^{t}w_{j,\epsilon}`),
        ", ",
        math(String.raw`C := \sum_{\epsilon}z_{t+1,\epsilon}`),
        ", and ",
        math(String.raw`D := \sum_{\epsilon}w_{t+1,\epsilon}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{t+1}\Bigl(\sum_{\epsilon}z_{j,\epsilon} + \sum_{\epsilon}w_{j,\epsilon}\Bigr)
&= \sum_{j=1}^{t}\Bigl(\sum_{\epsilon}z_{j,\epsilon} + \sum_{\epsilon}w_{j,\epsilon}\Bigr) + \Bigl(\sum_{\epsilon}z_{t+1,\epsilon} + \sum_{\epsilon}w_{t+1,\epsilon}\Bigr)
&&(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (m \to t)) \\
&= \Bigl(\sum_{\epsilon}\sum_{j=1}^{t}z_{j,\epsilon} + \sum_{\epsilon}\sum_{j=1}^{t}w_{j,\epsilon}\Bigr) + \Bigl(\sum_{\epsilon}z_{t+1,\epsilon} + \sum_{\epsilon}w_{t+1,\epsilon}\Bigr)
&&(\because\ \text{induction hypothesis}) \\
&= (A + B) + (C + D)
&&(\because\ A, B, C, D\ \text{as set}) \\
&= A + \left(B + (C + D)\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition}) \\
&= A + \left((B + C) + D\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition, from the right-hand side to the left-hand side}) \\
&= A + \left((C + B) + D\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of addition}) \\
&= A + \left(C + (B + D)\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition}) \\
&= (A + C) + (B + D)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: associativity of addition, from the right-hand side to the left-hand side}) \\
&= \Bigl(\sum_{\epsilon}\sum_{j=1}^{t}z_{j,\epsilon} + \sum_{\epsilon}z_{t+1,\epsilon}\Bigr) + \Bigl(\sum_{\epsilon}\sum_{j=1}^{t}w_{j,\epsilon} + \sum_{\epsilon}w_{t+1,\epsilon}\Bigr)
&&(\because\ A, B, C, D\ \text{as set, from the right-hand side to the left-hand side}) \\
&= \Bigl(1_{\mathbb{C}}\sum_{\epsilon}\sum_{j=1}^{t}z_{j,\epsilon} + 1_{\mathbb{C}}\sum_{\epsilon}z_{t+1,\epsilon}\Bigr) + \Bigl(1_{\mathbb{C}}\sum_{\epsilon}\sum_{j=1}^{t}w_{j,\epsilon} + 1_{\mathbb{C}}\sum_{\epsilon}w_{t+1,\epsilon}\Bigr)
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{from the right-hand side to the left-hand side, applied to the four terms simultaneously}) \\
&= \sum_{\epsilon}\Bigl(1_{\mathbb{C}}\sum_{j=1}^{t}z_{j,\epsilon} + 1_{\mathbb{C}}z_{t+1,\epsilon}\Bigr) + \sum_{\epsilon}\Bigl(1_{\mathbb{C}}\sum_{j=1}^{t}w_{j,\epsilon} + 1_{\mathbb{C}}w_{t+1,\epsilon}\Bigr)
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (a, b \to 1_{\mathbb{C}})\ \text{from the right-hand side to the left-hand side, applied to the two sums simultaneously}) \\
&= \sum_{\epsilon}\Bigl(\sum_{j=1}^{t}z_{j,\epsilon} + z_{t+1,\epsilon}\Bigr) + \sum_{\epsilon}\Bigl(\sum_{j=1}^{t}w_{j,\epsilon} + w_{t+1,\epsilon}\Bigr)
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{applied at two places in each term simultaneously}) \\
&= \sum_{\epsilon}\sum_{j=1}^{t+1}z_{j,\epsilon} + \sum_{\epsilon}\sum_{j=1}^{t+1}w_{j,\epsilon}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (m \to t)\ \text{from the right-hand side to the left-hand side, applied to each term simultaneously})
\end{aligned}`),
      paragraph(["We use these."]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{s} m_{\lambda_j}
&= \sum_{j=1}^{s}\Bigl(\sum_{\epsilon}\chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon) + \sum_{\epsilon}\chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon)\Bigr)
&&(\because\ \blkref{def_multiplicity_of_W_eigenvalue_by_sector_weights}\ (\lambda \to \lambda_j)\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\sum_{j=1}^{s}\chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon) + \sum_{\epsilon}\sum_{j=1}^{s}\chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon)
&&(\because\ \text{(Q2)}\ (t \to s,\ z_{j,\epsilon} \to \chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon),\ w_{j,\epsilon} \to \chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon))) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon + \sum_{\epsilon}\sum_{j=1}^{s}\chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon)
&&(\because\ \text{(Q1) for}\ \chi^{(+)}_\epsilon\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon + \sum_{\epsilon}\chi^{(-)}_\epsilon
&&(\because\ \text{(Q1) for}\ \chi^{(-)}_\epsilon\ \text{applied to each term simultaneously}) \\
&= \left(2^{M_{\mathrm{col}}}\right)_{\mathbb{C}}
&&(\because\ \blkref{sum_of_plus_and_minus_sector_weights})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の (6) の m_λ の和を、1 ブロック 1 主張にするため独立させた。(Q1) を (+) と (−) の両方に使える一般の記号で書き、(−) の側を「同じ議論」と省いていたのを当てはめにした。(Q2) の帰納の段の、和の結合律と交換律を一行で使っていた行と、二つの根拠を束ねていた行を分けた。数値検証: sagemath/check/sum_of_multiplicities_over_distinct_eigenvalues_of_W/。",
        "2026-12-10（根拠の付け替え）: χ^{(±)}_ϵ ∈ {0_ℂ, 1_ℂ} の根拠を、重みの定義から、定義から独立させた主張 plus_sector_weight_by_value_of_eta・minus_sector_weight_by_value_of_hat_eta に替えた。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_trace_of_W_power_via_full_spectrum",
    kind: "claim",
    title: { tex: String.raw`\mathrm{tr}(W^n) = \sum_\epsilon \chi^{(+)}_\epsilon\check\Lambda_\epsilon^{\,n} + \sum_\epsilon \chi^{(-)}_\epsilon\hat\Lambda_\epsilon^{\,n}` },
    labels: ["trace_of_W_power_via_full_spectrum"],
    lean: ["Ising2D.trace_of_W_power_via_full_spectrum"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`W`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        ", the weights ",
        math(String.raw`\chi^{(\pm)}_\epsilon`),
        " of ",
        ref("def_plus_sector_weight_of_check_Q"),
        " and ",
        ref("def_minus_sector_weight_of_hat_Q"),
        ", and the eigenvalues ",
        math(String.raw`\check\Lambda_\epsilon,\hat\Lambda_\epsilon`),
        " of ",
        ref("def_check_Lambda_epsilon"),
        " and ",
        ref("def_hat_Lambda_epsilon"),
        ", we have, for every ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(String.raw`\mathrm{tr}\left(W^{n}\right)
= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
+ \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}`),
      paragraph([
        "The matrix power is that of ",
        ref("def_exp"),
        " (1), ",
        math(String.raw`\check\Lambda_\epsilon^{\,n}`),
        " is the power of ",
        ref("def_power_of_real_number"),
        ", and the sums are those of ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " of ",
        ref("def_power_of_integer"),
        ", and ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ". The trace claims cited in Step 2 satisfy this premise on the matrix size.",
      ]),
      paragraph([
        "We write ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " and omit the range of the summation index (",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M_{\mathrm{col}}}`),
        "). Since Step 1 and Step 2 are used on both the (+) side and the (−) side, we write them in general notation.",
      ]),
      paragraph([
        "Step 1 (powers of an eigenvalue). If ",
        math(String.raw`V, Q \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " and ",
        math(String.raw`\Lambda \in \mathbb{R}`),
        " satisfy ",
        math(String.raw`VQ = (\Lambda)_{\mathbb{C}}Q`),
        ", then ",
        math(String.raw`V^{n}Q = \left(\Lambda^{n}\right)_{\mathbb{C}}Q`),
        " for ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        ". We show this by induction on ",
        math(String.raw`n`),
        ". For ",
        math(String.raw`n = 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
V^{0}Q
&= IQ
&&(\because\ \blkref{def_exp}\ \text{(1):}\ A^0 := I) \\
&= Q
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= 1_{\mathbb{C}}Q
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{from the right-hand side to the left-hand side}) \\
&= (1)_{\mathbb{C}}Q
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{: shorthand}\ 1_{\mathbb{C}} = (1)_{\mathbb{C}}) \\
&= \left(\Lambda^{0}\right)_{\mathbb{C}}Q
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^0 := 1\ \text{, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["Assuming that it holds for ", math(String.raw`n`), ", we have"]),
      displayMath(String.raw`\begin{aligned}
V^{n+1}Q
&= \left(V^{n}V\right)Q
&&(\because\ \blkref{def_exp}\ \text{(1):}\ A^{k+1} := A^kA) \\
&= V^{n}\left(VQ\right)
&&(\because\ \blkref{mat_mult_associative}) \\
&= V^{n}\left((\Lambda)_{\mathbb{C}}Q\right)
&&(\because\ \text{the assumption}\ VQ = (\Lambda)_{\mathbb{C}}Q) \\
&= (\Lambda)_{\mathbb{C}}\left(V^{n}Q\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (\Lambda)_{\mathbb{C}}\left(\left(\Lambda^{n}\right)_{\mathbb{C}}Q\right)
&&(\because\ \text{induction hypothesis}) \\
&= \left((\Lambda)_{\mathbb{C}}\left(\Lambda^{n}\right)_{\mathbb{C}}\right)Q
&&(\because\ \blkref{scalar_multiple_is_associative}) \\
&= \left(\Lambda\Lambda^{n}\right)_{\mathbb{C}}Q
&&(\because\ \blkref{real_inclusion_preserves_product}) \\
&= \left(\Lambda^{n}\Lambda\right)_{\mathbb{C}}Q
&&(\because\ \mathbb{R}\ \text{: commutativity of multiplication}) \\
&= \left(\Lambda^{n+1}\right)_{\mathbb{C}}Q
&&(\because\ \blkref{def_power_of_real_number}\ \text{:}\ a^{m+1} := a^m a\ \text{, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "Step 2 (the trace with a weighted sum of projections). Suppose that ",
        math(String.raw`V, P \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", and ",
        math(String.raw`Q_\epsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", ",
        math(String.raw`\chi_\epsilon \in \mathbb{C}`),
        ", ",
        math(String.raw`\Lambda_\epsilon \in \mathbb{R}`),
        " indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{M_{\mathrm{col}}}`),
        " satisfy ",
        math(String.raw`P = \sum_{\epsilon}\chi_\epsilon Q_\epsilon`),
        ", ",
        math(String.raw`VQ_\epsilon = (\Lambda_\epsilon)_{\mathbb{C}}Q_\epsilon`),
        ", and ",
        math(String.raw`\mathrm{tr}\left(Q_\epsilon\right) = 1_{\mathbb{C}}`),
        ". For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(V^{n}P\right)
&= \mathrm{tr}\Bigl(V^{n}\sum_{\epsilon}\chi_\epsilon Q_\epsilon\Bigr)
&&(\because\ \text{the assumption}\ P = \textstyle\sum_{\epsilon}\chi_\epsilon Q_\epsilon) \\
&= \mathrm{tr}\Bigl(\sum_{\epsilon}V^{n}\left(\chi_\epsilon Q_\epsilon\right)\Bigr)
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to V^{n},\ X_\epsilon \to \chi_\epsilon Q_\epsilon)) \\
&= \sum_{\epsilon}\mathrm{tr}\left(V^{n}\left(\chi_\epsilon Q_\epsilon\right)\right)
&&(\because\ \blkref{trace_of_sum_over_binary_words}) \\
&= \sum_{\epsilon}\mathrm{tr}\left(\chi_\epsilon\left(V^{n}Q_\epsilon\right)\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\mathrm{tr}\left(\chi_\epsilon\left(\left(\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}Q_\epsilon\right)\right)
&&(\because\ \text{Step 1}\ (Q \to Q_\epsilon,\ \Lambda \to \Lambda_\epsilon)\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\mathrm{tr}\left(\left(\chi_\epsilon\left(\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)Q_\epsilon\right)
&&(\because\ \blkref{scalar_multiple_is_associative}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(\chi_\epsilon\left(\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)\mathrm{tr}\left(Q_\epsilon\right)
&&(\because\ \blkref{trace_of_scalar_multiple}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(\chi_\epsilon\left(\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)1_{\mathbb{C}}
&&(\because\ \text{the assumption}\ \mathrm{tr}\left(Q_\epsilon\right) = 1_{\mathbb{C}}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\chi_\epsilon\left(\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, applied to each term simultaneously})
\end{aligned}`),
      paragraph([
        "Step 3 (application to the two sides). On the (+) side, ",
        math(String.raw`P^{(+)} = \sum_{\epsilon}\chi^{(+)}_\epsilon\check{Q}_\epsilon`),
        " of ",
        ref("plus_projector_as_weighted_sum_of_check_Q"),
        " (2), ",
        math(String.raw`V^{(+)}\check{Q}_\epsilon = (\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon`),
        " of ",
        ref("eigenvalues_of_V_plus"),
        " (1), and ",
        math(String.raw`\mathrm{tr}(\check{Q}_\epsilon) = 1_{\mathbb{C}}`),
        " of ",
        ref("check_joint_eigenspace_decomposition"),
        " (4) are the assumptions of Step 2 (",
        math(String.raw`V \to V^{(+)},\ P \to P^{(+)},\ Q_\epsilon \to \check{Q}_\epsilon,\ \chi_\epsilon \to \chi^{(+)}_\epsilon,\ \Lambda_\epsilon \to \check\Lambda_\epsilon`),
        "), so",
      ]),
      displayMath(String.raw`\mathrm{tr}\left(\left(V^{(+)}\right)^{n}P^{(+)}\right) = \sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}`),
      paragraph([
        "holds. On the (−) side, ",
        math(String.raw`P^{(-)} = \sum_{\epsilon}\chi^{(-)}_\epsilon\hat{Q}_\epsilon`),
        " of ",
        ref("minus_projector_as_weighted_sum_of_hat_Q"),
        " (2), ",
        math(String.raw`V^{(-)}\hat{Q}_\epsilon = (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon`),
        " of ",
        ref("eigenvalues_of_V_minus"),
        ", and ",
        math(String.raw`\mathrm{tr}(\hat{Q}_\epsilon) = 1_{\mathbb{C}}`),
        " of ",
        ref("hat_joint_eigenspace_decomposition"),
        " (4) are the assumptions of Step 2 (",
        math(String.raw`V \to V^{(-)},\ P \to P^{(-)},\ Q_\epsilon \to \hat{Q}_\epsilon,\ \chi_\epsilon \to \chi^{(-)}_\epsilon,\ \Lambda_\epsilon \to \hat\Lambda_\epsilon`),
        "), so",
      ]),
      displayMath(String.raw`\mathrm{tr}\left(\left(V^{(-)}\right)^{n}P^{(-)}\right) = \sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}`),
      paragraph(["holds. Step 4 (the equality of the claim)."]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(W^{n}\right)
&= \mathrm{tr}\left(\left(V^{(+)}\right)^{n}P^{(+)}\right) + \mathrm{tr}\left(\left(V^{(-)}\right)^{n}P^{(-)}\right)
&&(\because\ \blkref{trace_of_W_power_sector_decomposition}) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \mathrm{tr}\left(\left(V^{(-)}\right)^{n}P^{(-)}\right)
&&(\because\ \text{Step 3, the (+) side}) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \text{Step 3, the (−) side})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 本文1 のセクター分解（trace_of_W_power_sector_decomposition）に、P^{(±)} の重み付きの和を入れた。数値検証: sagemath/check/trace_of_W_power_via_full_spectrum/。",
        "2026-12-10（書式の直し）: 固有値の冪（Step 1）とトレース（Step 2）を (+) と (−) の両方に使える一般の記号で書き、(−) の側を「同じ鎖で」と省いていたのを Step 3 の当てはめにした。1 行に根拠を二つ束ねていた行を分けた。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_trace_of_W_power_four_term_formula",
    kind: "claim",
    title: { tex: String.raw`\mathrm{tr}(W^{n}) \text{: the four-term formula}` },
    labels: ["trace_of_W_power_four_term_formula"],
    lean: ["Ising2D.trace_of_W_power_four_term_formula"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ". For ",
        math(String.raw`W`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        ", ",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_second_transfer_matrix_prefactor"),
        ", ",
        math(String.raw`\gamma`),
        " of ",
        ref("def_gamma_theta"),
        ", ",
        math(String.raw`\tilde\theta_\mu`),
        " of ",
        ref("def_theta_tilde"),
        ", and ",
        math(String.raw`\hat\varepsilon_\mu`),
        " of ",
        ref("def_hat_epsilon"),
        " (for ",
        math(String.raw`\mu \neq M_{\mathrm{col}}`),
        " it is ",
        math(String.raw`\gamma(\theta_\mu)`),
        " at ",
        math(String.raw`\theta_\mu`),
        " of ",
        ref("def_theta_integer_momentum"),
        ", and ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        " is the signed value of ",
        ref("def_zero_mode_energy"),
        "), we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(W^{n}\right) = \Biggl(\tfrac12\,\left((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\right)^{n}\Biggl(
&\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{n\,\gamma(\tilde\theta_\mu)}{2}\right)
+ \prod_{\mu=1}^{M_{\mathrm{col}}} 2\sinh\!\left(\frac{n\,\gamma(\tilde\theta_\mu)}{2}\right) \\
&+ \prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{n\,\hat\varepsilon_\mu}{2}\right)
- \prod_{\mu=1}^{M_{\mathrm{col}}} 2\sinh\!\left(\frac{n\,\hat\varepsilon_\mu}{2}\right)\Biggr)\Biggr)_{\mathbb{C}}
\end{aligned}`),
      paragraph([
        "The matrix power is that of ",
        ref("def_exp"),
        " (1), ",
        math(String.raw`n`),
        " is shorthand for the element sent to ",
        math(String.raw`\mathbb{R}`),
        " by ",
        ref("inclusion_zz_to_rr"),
        ", real powers are those of ",
        ref("def_power_of_real_number"),
        ", products are those of ",
        ref("def_finite_product_of_real_numbers"),
        ", and ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " is ",
        ref("inclusion_rr_to_cc"),
        ". The first two terms come from the ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " side, and the last two terms from the ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " side. The formula also holds at the critical point ",
        math(String.raw`e(0) = 0`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`M := M_{\mathrm{col}}`),
        ", set ",
        math(String.raw`a_\mu := n\gamma(\tilde\theta_\mu) \in \mathbb{R}`),
        " and ",
        math(String.raw`b_\mu := n\hat\varepsilon_\mu \in \mathbb{R}`),
        " for ",
        math(String.raw`\mu \in \{1,\dots,M\}`),
        ", and define",
      ]),
      displayMath(String.raw`\begin{aligned}
C_+ &:= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2}, &
S_+ &:= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2}, \\
C_- &:= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2}, &
S_- &:= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2} \quad (\in \mathbb{R})
\end{aligned}`),
      paragraph([
        "Let ",
        math(String.raw`|\epsilon| := \#\{\mu \mid \epsilon_\mu=1\}`),
        "; note that ",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M}`),
        " (",
        ref("def_check_index_set"),
        ", ",
        ref("def_hat_index_set"),
        "). We omit the range ",
        math(String.raw`\epsilon \in \{0,1\}^{M}`),
        " of the summation index. Sums of real numbers are those of ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        ", and ",
        math(String.raw`(-1)^{M-|\epsilon|} \in \mathbb{R}`),
        " is the power of ",
        ref("def_power_of_real_number"),
        ".",
      ]),
      paragraph([
        "Step 1 (the ",
        math(String.raw`n`),
        "-th power). For ",
        math(String.raw`x_1, \dots, x_M \in \mathbb{R}`),
        " and ",
        math(String.raw`\epsilon \in \{0,1\}^{M}`),
        ", setting ",
        math(String.raw`g := \sum_{\mu=1}^{M}x_\mu\left(\epsilon_\mu - \tfrac12\right) \in \mathbb{R}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\left((2\sinh 2K_2)^{M/2}\exp(g)\right)^{n}
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp(g)^{n}
&&(\because\ \blkref{product_of_real_powers_is_power_of_product}\ \text{from the right-hand side to the left-hand side}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{j=1}^{n}\exp(g)
&&(\because\ \blkref{finite_product_of_constant_real_is_power}\ (m \to n,\ r \to \exp(g))\ \text{from the right-hand side to the left-hand side}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{j=1}^{n} g\Bigr)
&&(\because\ \blkref{real_exp_of_finite_sum}\ (m \to n,\ x_j \to g)\ \text{from the right-hand side to the left-hand side}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\left(ng\right)
&&(\because\ \blkref{finite_sum_of_constant_real_number}\ (m \to n,\ r \to g)) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(n\sum_{\mu=1}^{M}x_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ g\ \text{as set}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}n\left(x_\mu\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)
&&(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to M,\ c \to n)\ \text{from the right-hand side to the left-hand side}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}\left(nx_\mu\right)\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ \mathbb{R}\ \text{: associativity of multiplication, applied to each term simultaneously})
\end{aligned}`),
      paragraph([
        "Step 2 (sums over ",
        math(String.raw`\epsilon`),
        "). For ",
        math(String.raw`y_1, \dots, y_M \in \mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}y_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&= \sum_{\epsilon}\exp\Bigl(\sum_{\mu=1}^{M}y_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\left((2\sinh 2K_2)^{M/2}\right)^{n}
&&(\because\ \mathbb{R}\ \text{: commutativity of multiplication, applied to each term simultaneously}) \\
&= \Bigl(\sum_{\epsilon}\exp\Bigl(\sum_{\mu=1}^{M}y_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)\left((2\sinh 2K_2)^{M/2}\right)^{n}
&&(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ (r \to M,\ c \to \left((2\sinh 2K_2)^{M/2}\right)^{n})\ \text{from the right-hand side to the left-hand side}) \\
&= \Bigl(\prod_{\mu=1}^{M}2\cosh\frac{y_\mu}{2}\Bigr)\left((2\sinh 2K_2)^{M/2}\right)^{n}
&&(\because\ \blkref{sum_over_binary_words_of_exponentials_is_product_of_cosh}\ (r \to M,\ a_j \to y_\mu)) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{y_\mu}{2}
&&(\because\ \mathbb{R}\ \text{: commutativity of multiplication})
\end{aligned}`),
      paragraph(["and"]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}(-1)^{M-|\epsilon|}\Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}y_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)
&= \sum_{\epsilon}\Bigl((-1)^{M-|\epsilon|}\exp\Bigl(\sum_{\mu=1}^{M}y_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)\left((2\sinh 2K_2)^{M/2}\right)^{n}
&&(\because\ \mathbb{R}\ \text{: associativity and commutativity of multiplication, applied to each term simultaneously}) \\
&= \Bigl(\sum_{\epsilon}(-1)^{M-|\epsilon|}\exp\Bigl(\sum_{\mu=1}^{M}y_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)\left((2\sinh 2K_2)^{M/2}\right)^{n}
&&(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ (r \to M,\ c \to \left((2\sinh 2K_2)^{M/2}\right)^{n})\ \text{from the right-hand side to the left-hand side}) \\
&= \Bigl(\prod_{\mu=1}^{M}2\sinh\frac{y_\mu}{2}\Bigr)\left((2\sinh 2K_2)^{M/2}\right)^{n}
&&(\because\ \blkref{signed_sum_over_binary_words_of_exponentials_is_product_of_sinh}\ (r \to M,\ a_j \to y_\mu)) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{y_\mu}{2}
&&(\because\ \mathbb{R}\ \text{: commutativity of multiplication})
\end{aligned}`),
      paragraph([
        "hold. Step 3 (",
        math(String.raw`\check\Lambda_\epsilon^{\,n}`),
        " and ",
        math(String.raw`\hat\Lambda_\epsilon^{\,n}`),
        "). For ",
        math(String.raw`\epsilon \in \{0,1\}^{M}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\check\Lambda_\epsilon^{\,n}
&= \Bigl((2\sinh 2K_2)^{M/2}\exp\Bigl(\sum_{\mu=1}^{M}\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)^{n}
&&(\because\ \blkref{def_check_Lambda_epsilon}\ \text{: definition of}\ \check\Lambda_\epsilon\ \text{}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}\left(n\gamma(\tilde\theta_\mu)\right)\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ \text{Step 1}\ (x_\mu \to \gamma(\tilde\theta_\mu))) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}a_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ a_\mu\ \text{as set, applied to each term simultaneously})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\hat\Lambda_\epsilon^{\,n}
&= \Bigl((2\sinh 2K_2)^{M/2}\exp\Bigl(\sum_{\mu=1}^{M}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)^{n}
&&(\because\ \blkref{def_hat_Lambda_epsilon}\ \text{:}\ \hat\Lambda_\epsilon\ \text{as set there}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}\left(n\hat\varepsilon_\mu\right)\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ \text{Step 1}\ (x_\mu \to \hat\varepsilon_\mu)) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}b_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ b_\mu\ \text{as set, applied to each term simultaneously})
\end{aligned}`),
      paragraph(["Step 4 (sums of the four real numbers)."]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\check\Lambda_\epsilon^{\,n}
&= \sum_{\epsilon}\left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}a_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ \text{Step 3, the}\ \check\Lambda_\epsilon^{\,n}\ \text{chain, applied to each term simultaneously}) \\
&= C_+
&&(\because\ \text{the first chain of Step 2}\ (y_\mu \to a_\mu)\ \text{and}\ C_+\ \text{as set})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}(-1)^{M-|\epsilon|}\check\Lambda_\epsilon^{\,n}
&= \sum_{\epsilon}(-1)^{M-|\epsilon|}\Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}a_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)
&&(\because\ \text{Step 3, the}\ \check\Lambda_\epsilon^{\,n}\ \text{chain, applied to each term simultaneously}) \\
&= S_+
&&(\because\ \text{the second chain of Step 2}\ (y_\mu \to a_\mu)\ \text{and}\ S_+\ \text{as set})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\hat\Lambda_\epsilon^{\,n}
&= \sum_{\epsilon}\left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}b_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ \text{Step 3, the}\ \hat\Lambda_\epsilon^{\,n}\ \text{chain, applied to each term simultaneously}) \\
&= C_-
&&(\because\ \text{the first chain of Step 2}\ (y_\mu \to b_\mu)\ \text{and}\ C_-\ \text{as set})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}(-1)^{M-|\epsilon|}\hat\Lambda_\epsilon^{\,n}
&= \sum_{\epsilon}(-1)^{M-|\epsilon|}\Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}b_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)
&&(\because\ \text{Step 3, the}\ \hat\Lambda_\epsilon^{\,n}\ \text{chain, applied to each term simultaneously}) \\
&= S_-
&&(\because\ \text{the second chain of Step 2}\ (y_\mu \to b_\mu)\ \text{and}\ S_-\ \text{as set})
\end{aligned}`),
      paragraph([
        "Step 5 (writing ",
        math(String.raw`\eta_\epsilon`),
        ", the eigenvalue of ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (1), as the image of a real power). For ",
        math(String.raw`\epsilon \in \{0,1\}^{M}`),
        ", we show the following equalities.",
      ]),
      displayMath(String.raw`\begin{aligned}
\eta_\epsilon
&= \left(-1_{\mathbb{C}}\right)^{M-|\epsilon|}
&&(\because\ \blkref{max_eigenvector_in_even_sector}\ \text{(2)}) \\
&= \left((-1)_{\mathbb{C}}\right)^{M-|\epsilon|}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{: shorthand}\ -1_{\mathbb{C}} = (-1)_{\mathbb{C}}) \\
&= \left((-1)^{M-|\epsilon|}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_power}\ (r \to -1,\ m \to M-|\epsilon|)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "and, if ",
        math(String.raw`e(0) \neq 0`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat\eta_\epsilon
&= \left(-1_{\mathbb{C}}\right)^{M-|\epsilon|}
&&(\because\ \blkref{selection_rule_of_V_minus_off_critical_point}\ \text{(2)}) \\
&= \left((-1)_{\mathbb{C}}\right)^{M-|\epsilon|}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{: shorthand}\ -1_{\mathbb{C}} = (-1)_{\mathbb{C}}) \\
&= \left((-1)^{M-|\epsilon|}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_power}\ (r \to -1,\ m \to M-|\epsilon|)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "Step 6 (",
        math(String.raw`\sum_\epsilon \hat\eta_\epsilon(\hat\Lambda_\epsilon^{\,n})_{\mathbb{C}} = (S_-)_{\mathbb{C}}`),
        "). If ",
        math(String.raw`e(0) \neq 0`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&= \sum_{\epsilon}\left((-1)^{M-|\epsilon|}\right)_{\mathbb{C}}\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \text{Step 5, the}\ \hat\eta_\epsilon\ \text{chain, applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left((-1)^{M-|\epsilon|}\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{applied to each term simultaneously}) \\
&= \Bigl(\sum_{\epsilon}(-1)^{M-|\epsilon|}\hat\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}) \\
&= \left(S_-\right)_{\mathbb{C}}
&&(\because\ \text{Step 4, the}\ S_-\ \text{chain})
\end{aligned}`),
      paragraph([
        "holds. If ",
        math(String.raw`e(0) = 0`),
        ", then for ",
        math(String.raw`\epsilon' \in \{0,1\}^{M-1}`),
        ", ",
        ref("selection_rule_of_V_minus_at_critical_point"),
        " (",
        math(String.raw`\epsilon \to (\epsilon',0)`),
        ", ",
        math(String.raw`\epsilon^\sharp = (\epsilon',1)`),
        ") gives ",
        math(String.raw`\hat\eta_{(\epsilon',1)} = -\hat\eta_{(\epsilon',0)}`),
        " by (2) and ",
        math(String.raw`\hat\Lambda_{(\epsilon',1)} = \hat\Lambda_{(\epsilon',0)}`),
        " by (1). Setting ",
        math(String.raw`h_{\epsilon'} := \hat\eta_{(\epsilon',0)}\left(\hat\Lambda_{(\epsilon',0)}^{\,n}\right)_{\mathbb{C}} \in \mathbb{C}`),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{M}}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(\hat\eta_{(\epsilon',1)}\left(\hat\Lambda_{(\epsilon',1)}^{\,n}\right)_{\mathbb{C}} + \hat\eta_{(\epsilon',0)}\left(\hat\Lambda_{(\epsilon',0)}^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{, the case}\ r+1\ \text{}\ (r \to M-1)) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(\left(-\hat\eta_{(\epsilon',0)}\right)\left(\hat\Lambda_{(\epsilon',1)}^{\,n}\right)_{\mathbb{C}} + \hat\eta_{(\epsilon',0)}\left(\hat\Lambda_{(\epsilon',0)}^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \hat\eta_{(\epsilon',1)} = -\hat\eta_{(\epsilon',0)}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(\left(-\hat\eta_{(\epsilon',0)}\right)\left(\hat\Lambda_{(\epsilon',1)}^{\,n}\right)_{\mathbb{C}} + h_{\epsilon'}\right)
&&(\because\ h_{\epsilon'}\ \text{as set, from the right-hand side to the left-hand side, applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(\left(-\hat\eta_{(\epsilon',0)}\right)\left(\hat\Lambda_{(\epsilon',0)}^{\,n}\right)_{\mathbb{C}} + h_{\epsilon'}\right)
&&(\because\ \hat\Lambda_{(\epsilon',1)} = \hat\Lambda_{(\epsilon',0)}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(-\left(\hat\eta_{(\epsilon',0)}\left(\hat\Lambda_{(\epsilon',0)}^{\,n}\right)_{\mathbb{C}}\right) + h_{\epsilon'}\right)
&&(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(\left(-h_{\epsilon'}\right) + h_{\epsilon'}\right)
&&(\because\ h_{\epsilon'}\ \text{as set, from the right-hand side to the left-hand side, applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}0_{\mathbb{C}}
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to h_{\epsilon'})\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(0_{\mathbb{C}} + 0_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z \to 0_{\mathbb{C}})\ \text{from the right-hand side to the left-hand side, applied to each term simultaneously}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(0_{\mathbb{C}}0_{\mathbb{C}} + 0_{\mathbb{C}}0_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 0_{\mathbb{C}})\ \text{from the right-hand side to the left-hand side, applied at two places in each term simultaneously}) \\
&= 0_{\mathbb{C}}\sum_{\epsilon'}0_{\mathbb{C}} + 0_{\mathbb{C}}\sum_{\epsilon'}0_{\mathbb{C}}
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (r \to M-1,\ a, b \to 0_{\mathbb{C}},\ z_{\epsilon'}, w_{\epsilon'} \to 0_{\mathbb{C}})) \\
&= 0_{\mathbb{C}} + 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ \text{applied at 2 places simultaneously}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z \to 0_{\mathbb{C}}))
\end{aligned}`),
      paragraph([
        "while, on the other hand,",
      ]),
      displayMath(String.raw`\begin{aligned}
2\sinh\frac{b_M}{2}
&= 2\sinh\frac{n\hat\varepsilon_M}{2}
&&(\because\ b_M\ \text{as set}) \\
&= 2\sinh\frac{n\,e(0)}{2}
&&(\because\ \blkref{def_hat_epsilon}\ \text{:}\ \hat\varepsilon_{M} = e(0)) \\
&= 2\sinh\frac{n\cdot 0}{2}
&&(\because\ e(0) = 0) \\
&= 2\sinh\frac{0}{2}
&&(\because\ \blkref{real_times_zero_is_zero}\ (x \to n)) \\
&= 2\sinh 0
&&(\because\ \mathbb{R}\ \text{:}\ \tfrac{0}{2} = 0) \\
&= 2\cdot\frac{\exp(0) - \exp(-0)}{2}
&&(\because\ \blkref{def_cosh_sinh}\ \text{:}\ \sinh\ (x \to 0)) \\
&= 2\cdot\frac{\exp(0) - \exp(0)}{2}
&&(\because\ \blkref{real_negation_of_zero_is_zero}) \\
&= 2\cdot\frac{0}{2}
&&(\because\ \mathbb{R}\ \text{:}\ r - r = 0) \\
&= 2\cdot 0
&&(\because\ \mathbb{R}\ \text{:}\ \tfrac{0}{2} = 0) \\
&= 0
&&(\because\ \blkref{real_times_zero_is_zero}\ (x \to 2))
\end{aligned}`),
      paragraph(["so"]),
      displayMath(String.raw`\begin{aligned}
\left(S_-\right)_{\mathbb{C}}
&= \Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)_{\mathbb{C}}
&&(\because\ S_-\ \text{as set}) \\
&= \left(\left((2\sinh 2K_2)^{M/2}\right)^{n}\right)_{\mathbb{C}}\Bigl(\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{from the right-hand side to the left-hand side}) \\
&= \left(\left((2\sinh 2K_2)^{M/2}\right)^{n}\right)_{\mathbb{C}}\prod_{\mu=1}^{M}\Bigl(2\sinh\frac{b_\mu}{2}\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_finite_product}\ \text{from the right-hand side to the left-hand side}) \\
&= \left(\left((2\sinh 2K_2)^{M/2}\right)^{n}\right)_{\mathbb{C}}0_{\mathbb{C}}
&&(\because\ \blkref{finite_product_with_zero_factor_is_zero}\ (m \to M,\ n \to M)\text{; by the preceding chain, the factor with index}\ M\ \text{is}\ (0)_{\mathbb{C}} = 0_{\mathbb{C}}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero})
\end{aligned}`),
      paragraph([
        "and the equality of Step 6 holds also when ",
        math(String.raw`e(0) = 0`),
        ". Step 7 (the weighted sums).",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&= \sum_{\epsilon}\left(\tfrac12\left(1_{\mathbb{C}} + \eta_\epsilon\right)\right)\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(\tfrac12\,1_{\mathbb{C}} + \tfrac12\eta_\epsilon\right)\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity from the left, applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(\left(\tfrac12\,1_{\mathbb{C}}\right)\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \left(\tfrac12\eta_\epsilon\right)\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity from the right, applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(1_{\mathbb{C}}\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right) + \tfrac12\left(\eta_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)\right)
&&(\because\ \blkref{complex_multiplication_is_associative}\ \text{applied at two places in each term simultaneously}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \tfrac12\left(\eta_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)\right)
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{applied to each term simultaneously}) \\
&= \tfrac12\sum_{\epsilon}\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \tfrac12\sum_{\epsilon}\eta_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (r \to M,\ a, b \to \tfrac12)) \\
&= \tfrac12\Bigl(\sum_{\epsilon}\check\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}} + \tfrac12\sum_{\epsilon}\eta_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}) \\
&= \tfrac12\Bigl(\sum_{\epsilon}\check\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}} + \tfrac12\sum_{\epsilon}\left((-1)^{M-|\epsilon|}\right)_{\mathbb{C}}\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \text{Step 5, the}\ \eta_\epsilon\ \text{chain, applied to each term simultaneously}) \\
&= \tfrac12\Bigl(\sum_{\epsilon}\check\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}} + \tfrac12\sum_{\epsilon}\left((-1)^{M-|\epsilon|}\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{applied to each term simultaneously}) \\
&= \tfrac12\Bigl(\sum_{\epsilon}\check\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}} + \tfrac12\Bigl(\sum_{\epsilon}(-1)^{M-|\epsilon|}\check\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}) \\
&= \tfrac12\left(C_+\right)_{\mathbb{C}} + \tfrac12\Bigl(\sum_{\epsilon}(-1)^{M-|\epsilon|}\check\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}}
&&(\because\ \text{Step 4, the}\ C_+\ \text{chain}) \\
&= \tfrac12\left(C_+\right)_{\mathbb{C}} + \tfrac12\left(S_+\right)_{\mathbb{C}}
&&(\because\ \text{Step 4, the}\ S_+\ \text{chain})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&= \sum_{\epsilon}\left(\tfrac12\left(1_{\mathbb{C}} - \hat\eta_\epsilon\right)\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{def_minus_sector_weight_of_hat_Q}\ \text{applied to each term simultaneously;}\ \hat\eta_\epsilon\ \text{is the eigenvalue, given in}\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{, of}\ \varepsilon\ \text{on}\ \hat Q_\epsilon\ \text{}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(1_{\mathbb{C}} + \left(-\hat\eta_\epsilon\right)\right)\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{def_complex_difference}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(\tfrac12\,1_{\mathbb{C}} + \tfrac12\left(-\hat\eta_\epsilon\right)\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity from the left, applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(\left(\tfrac12\,1_{\mathbb{C}}\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \left(\tfrac12\left(-\hat\eta_\epsilon\right)\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: distributivity from the right, applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(1_{\mathbb{C}}\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right) + \left(\tfrac12\left(-\hat\eta_\epsilon\right)\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_multiplication_is_associative}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \left(\tfrac12\left(-\hat\eta_\epsilon\right)\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \left(\left(-\tfrac12\right)\hat\eta_\epsilon\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{implies}\ z(-w) = (-z)w\ \text{, applied to each term simultaneously}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \left(-\tfrac12\right)\left(\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)\right)
&&(\because\ \blkref{complex_multiplication_is_associative}\ \text{applied to each term simultaneously}) \\
&= \tfrac12\sum_{\epsilon}\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \left(-\tfrac12\right)\sum_{\epsilon}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (r \to M,\ a \to \tfrac12,\ b \to -\tfrac12)) \\
&= \tfrac12\Bigl(\sum_{\epsilon}\hat\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}} + \left(-\tfrac12\right)\sum_{\epsilon}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}) \\
&= \tfrac12\left(C_-\right)_{\mathbb{C}} + \left(-\tfrac12\right)\sum_{\epsilon}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \text{Step 4, the}\ C_-\ \text{chain}) \\
&= \tfrac12\left(C_-\right)_{\mathbb{C}} + \left(-\tfrac12\right)\left(S_-\right)_{\mathbb{C}}
&&(\because\ \text{Step 6})
\end{aligned}`),
      paragraph(["Step 8 (the equality of the claim)."]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(W^{n}\right)
&= \sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{trace_of_W_power_via_full_spectrum}) \\
&= \left(\tfrac12\left(C_+\right)_{\mathbb{C}} + \tfrac12\left(S_+\right)_{\mathbb{C}}\right) + \sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \text{Step 7, the}\ \chi^{(+)}\ \text{chain}) \\
&= \left(\tfrac12\left(C_+\right)_{\mathbb{C}} + \tfrac12\left(S_+\right)_{\mathbb{C}}\right) + \left(\tfrac12\left(C_-\right)_{\mathbb{C}} + \left(-\tfrac12\right)\left(S_-\right)_{\mathbb{C}}\right)
&&(\because\ \text{Step 7, the}\ \chi^{(-)}\ \text{chain}) \\
&= \left(\left(\tfrac12C_+\right)_{\mathbb{C}} + \left(\tfrac12S_+\right)_{\mathbb{C}}\right) + \left(\left(\tfrac12C_-\right)_{\mathbb{C}} + \left(\left(-\tfrac12\right)S_-\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{applied at 4 places simultaneously}) \\
&= \left(\left(\tfrac12C_+ + \tfrac12S_+\right) + \left(\tfrac12C_- + \left(-\tfrac12\right)S_-\right)\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum}\ \text{from the right-hand side to the left-hand side, 3 times: at the 2 inner places, then at the outer one}) \\
&= \left(\left(\left(\tfrac12C_+ + \tfrac12S_+\right) + \tfrac12C_-\right) + \left(-\tfrac12\right)S_-\right)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{: associativity of addition, from the right-hand side to the left-hand side}) \\
&= \left(\left(\tfrac12\left(C_+ + S_+\right) + \tfrac12C_-\right) + \left(-\tfrac12\right)S_-\right)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{: distributivity, from the right-hand side to the left-hand side}) \\
&= \left(\tfrac12\left(\left(C_+ + S_+\right) + C_-\right) + \left(-\tfrac12\right)S_-\right)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{: distributivity, from the right-hand side to the left-hand side}) \\
&= \left(\tfrac12\left(\left(C_+ + S_+\right) + C_-\right) + \tfrac12\left(-S_-\right)\right)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{:}\ (-x)y = x(-y)) \\
&= \left(\tfrac12\left(\left(\left(C_+ + S_+\right) + C_-\right) + \left(-S_-\right)\right)\right)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{: distributivity, from the right-hand side to the left-hand side}) \\
&= \Bigl(\tfrac12\left(C_+ + S_+ + C_- - S_-\right)\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{def_real_difference}\ \text{from the right-hand side to the left-hand side}) \\
&= \Bigl(\tfrac12\Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2} - \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ C_\pm, S_\pm\ \text{as set}) \\
&= \Bigl(\tfrac12\Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2} + \Bigl(-\left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{def_real_difference}) \\
&= \Bigl(\tfrac12\Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\Bigl(-\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_times_negation_is_negation_of_product}\ \text{from the right-hand side to the left-hand side}) \\
&= \Bigl(\tfrac12\,\left((2\sinh 2K_2)^{M/2}\right)^{n}\Bigl(\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2} + \prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2} + \prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2} + \Bigl(-\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{: distributivity, from the right-hand side to the left-hand side, 3 times}) \\
&= \Bigl(\tfrac12\,\left((2\sinh 2K_2)^{M/2}\right)^{n}\Bigl(\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2} + \prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2} + \prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2} - \prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{def_real_difference}\ \text{from the right-hand side to the left-hand side}) \\
&= \Bigl(\tfrac12\,\left((2\sinh 2K_2)^{M/2}\right)^{n}\Bigl(\prod_{\mu=1}^{M}2\cosh\frac{n\gamma(\tilde\theta_\mu)}{2} + \prod_{\mu=1}^{M}2\sinh\frac{n\gamma(\tilde\theta_\mu)}{2} + \prod_{\mu=1}^{M}2\cosh\frac{n\hat\varepsilon_\mu}{2} - \prod_{\mu=1}^{M}2\sinh\frac{n\hat\varepsilon_\mu}{2}\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ a_\mu, b_\mu\ \text{as set})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: Kaufman の主結果にあたる有限の格子での式のうち、Z を使わない tr(W^n) の形。もとは partition_function_four_term_formula の証明の Step 1〜6 だったものを、文書順で後ろの Z_equals_trace_of_W を引かずに済むよう、この主張として切り出した。tr(W^n) に全固有値を入れ、F^{(±)} の側ごとに Π 2cosh(nγ/2) ± Π 2sinh(nγ/2) の形にまとめる。零モードは符号つきの e(0) で持つ。臨界点では選択則が個々の ϵ を決めないが、零モードの成分だけが違う二つの ϵ の Λ̂_ϵ が等しく η̂_ϵ が逆なので、符号つきの和が 0 になり、Π 2sinh(nε̂_μ/2) も 0 になって式が成り立つ。前係数 (2 sinh 2K_2)^{M_col/2} は、W の固有値の上限 c(M) などとの文字の衝突を避けるため、def_second_transfer_matrix_prefactor の記号のまま書いた。数値検証: sagemath/check/trace_of_W_power_four_term_formula/。",
        "2026-12-10（1 行 1 根拠）: Step 6 の「n·0 = 0 と 0/2 = 0」「0/2 = 0 と 2·0 = 0」「(−z)w = −(zw) と h の置き方」、Step 7 の分配律・結合律、Step 8 の ℝ の分配律と +(−x) を −x にする書き換えを一つの行で使っていた行を、根拠ごとに 1 行に割った。数学は変えていない。",
      ],
    },
  },
  {
    id: "maxeig_002_claim_Z_equals_trace_of_W",
    kind: "claim",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 4 },
    title: { tex: String.raw`Z_{\mathbb{C}} = \mathrm{tr}(W^{N_{\mathrm{row}}})` },
    labels: ["Z_equals_trace_of_W"],
    lean: ["Ising2D.trace_mul_pow_eq_trace_symmetrized_pow", "Ising2D.partition_function_eq_trace_physicalSymTransferC"],
    statement: [
      paragraph([
        "Fix ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", and the number of columns ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and the number of rows ",
        math(String.raw`N_{\mathrm{row}} \in \mathbb{Z}_{\geq 1}`),
        " of ",
        ref("def_lattice_size"),
        ", and abbreviate ",
        math(String.raw`n_0 := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " (the power of ",
        ref("def_power_of_integer"),
        "; it is an element of ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        " by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        "). Let ",
        math(String.raw`V_1, V_2 \in \mathrm{Mat}(n_0,\mathbb{C})`),
        " be the matrices of ",
        ref("def_transfer_matrix"),
        ", ",
        math(String.raw`W \in \mathrm{Mat}(n_0,\mathbb{C})`),
        " the matrix of ",
        ref("def_symmetrized_transfer_matrix"),
        ", and ",
        math(String.raw`Z(K_1,K_2) \in \mathbb{R}_{>0}`),
        " that of ",
        ref("def_partition_function_2d_ising"),
        " (with ",
        math(String.raw`M_{\mathrm{col}}`),
        " columns and ",
        math(String.raw`N_{\mathrm{row}}`),
        " rows). The trace ",
        math(String.raw`\mathrm{tr}`),
        " of ",
        math(String.raw`V_1, V_2, W`),
        " is that of ",
        ref("def_trace"),
        " (",
        math(String.raw`n \to n_0`),
        "). For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ",",
      ]),
      displayMath(String.raw`\mathrm{tr}\!\left((V_1V_2)^{n}\right) = \mathrm{tr}\!\left(W^{n}\right)`),
      paragraph([
        "holds. In particular, ",
        math(String.raw`\bigl(Z(K_1,K_2)\bigr)_{\mathbb{C}} = \mathrm{tr}\!\left(W^{N_{\mathrm{row}}}\right)`),
        " (",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`n_0`),
        " is the one from the beginning of the claim, and we write ",
        math(String.raw`B := V_1^{1/2} \in \mathrm{Mat}(n_0,\mathbb{C})`),
        ". ",
        math(String.raw`V_1, V_2 \in \mathrm{Mat}(n_0,\mathbb{C})`),
        " are those of ",
        ref("def_transfer_matrix"),
        ". Matrix products are by ",
        ref("mat_mult"),
        ", and matrix powers are by ",
        math(String.raw`X^0 := I`),
        " and ",
        math(String.raw`X^{m+1} := X^m X`),
        " of ",
        ref("def_exp"),
        " (1) (",
        math(String.raw`X \in \mathrm{Mat}(n_0,\mathbb{C})`),
        ", ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        ", ",
        math(String.raw`I := I_{\mathrm{Mat}(n_0,\mathbb{C})}`),
        "). Products of three or more matrices are written without omitting parentheses.",
      ]),
      paragraph(["Preparation 1 (the relation between ", math(String.raw`B`), " and ", math(String.raw`W`), ")."]),
      displayMath(
        String.raw`\begin{aligned}
BB &= V_1
  &&\bigl(\because\ \blkref{def_transfer_matrix_square_root}\bigr)\\
W &= \left(BV_2\right)B
  &&\bigl(\because\ \blkref{def_symmetrized_transfer_matrix}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Preparation 2 (powers of an unfolded product). For ",
        math(String.raw`X, Y \in \mathrm{Mat}(n_0,\mathbb{C})`),
        " and ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        ", we show ",
        math(String.raw`\left(X(YX)^{k}\right)Y = (XY)^{k+1}`),
        " by induction on ",
        math(String.raw`k`),
        ". For ",
        math(String.raw`k = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(X(YX)^{0}\right)Y
  &= (XI)Y
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ (YX)^0 := I\bigr)\\
  &= XY
  &&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr)\\
  &= I(XY)
  &&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)\\
  &= (XY)^{0}(XY)
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ (XY)^0 := I\bigr)\\
  &= (XY)^{1}
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ (XY)^{0+1} := (XY)^0(XY)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Assuming that it holds for ",
        math(String.raw`k`),
        ", we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(X(YX)^{k+1}\right)Y
  &= \left(X\left((YX)^{k}(YX)\right)\right)Y
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ (YX)^{k+1} := (YX)^k(YX)\bigr)\\
  &= \left(\left(X(YX)^{k}\right)(YX)\right)Y
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left(\left(\left(X(YX)^{k}\right)Y\right)X\right)Y
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left((XY)^{k+1}X\right)Y
  &&\bigl(\because\ \text{induction hypothesis}\bigr)\\
  &= (XY)^{k+1}(XY)
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= (XY)^{k+2}
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ (XY)^{(k+1)+1} := (XY)^{k+1}(XY)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "so it holds also for ",
        math(String.raw`k + 1`),
        ". Hence it holds for all ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        ".",
      ]),
      paragraph([
        "Preparation 3 (powers of ",
        math(String.raw`W`),
        "). For ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        ", we show ",
        math(String.raw`W^{k+1} = \left(\left(B(V_2V_1)^{k}\right)V_2\right)B`),
        " by induction on ",
        math(String.raw`k`),
        ". For ",
        math(String.raw`k = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
W^{1}
  &= W^{0}W
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ W^{0+1} := W^0W\bigr)\\
  &= IW
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ W^0 := I\bigr)\\
  &= W
  &&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)\\
  &= \left(BV_2\right)B
  &&\bigl(\because\ \text{Preparation 1}\bigr)\\
  &= \left(\left(BI\right)V_2\right)B
  &&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr)\\
  &= \left(\left(B(V_2V_1)^{0}\right)V_2\right)B
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ (V_2V_1)^0 := I\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Assuming that it holds for ",
        math(String.raw`k`),
        " and writing ",
        math(String.raw`C := B(V_2V_1)^{k} \in \mathrm{Mat}(n_0,\mathbb{C})`),
        ", we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
W^{k+2}
  &= W^{k+1}W
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ W^{(k+1)+1} := W^{k+1}W\bigr)\\
  &= \left(\left(\left(B(V_2V_1)^{k}\right)V_2\right)B\right)W
  &&\bigl(\because\ \text{induction hypothesis}\bigr)\\
  &= \left(\left(CV_2\right)B\right)W
  &&\bigl(\because\ C\ \text{as set}\bigr)\\
  &= \left(\left(CV_2\right)B\right)\left(\left(BV_2\right)B\right)
  &&\bigl(\because\ \text{Preparation 1}\bigr)\\
  &= \left(\left(\left(CV_2\right)B\right)\left(BV_2\right)\right)B
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left(\left(\left(\left(CV_2\right)B\right)B\right)V_2\right)B
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left(\left(\left(CV_2\right)\left(BB\right)\right)V_2\right)B
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left(\left(\left(CV_2\right)V_1\right)V_2\right)B
  &&\bigl(\because\ \text{Preparation 1}\bigr)\\
  &= \left(\left(C\left(V_2V_1\right)\right)V_2\right)B
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left(\left(\left(B(V_2V_1)^{k}\right)\left(V_2V_1\right)\right)V_2\right)B
  &&\bigl(\because\ C\ \text{as set}\bigr)\\
  &= \left(\left(B\left((V_2V_1)^{k}\left(V_2V_1\right)\right)\right)V_2\right)B
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left(\left(B(V_2V_1)^{k+1}\right)V_2\right)B
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{:}\ (V_2V_1)^{k+1} := (V_2V_1)^k(V_2V_1)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "so it holds also for ",
        math(String.raw`k + 1`),
        ". Hence it holds for all ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        ".",
      ]),
      paragraph([
        "Main computation. For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", setting ",
        math(String.raw`k := n - 1 \in \mathbb{Z}_{\geq 0}`),
        ", we have ",
        math(String.raw`k + 1 = n`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left((V_1V_2)^{n}\right)
  &= \mathrm{tr}\!\left(\left(V_1(V_2V_1)^{k}\right)V_2\right)
  &&\bigl(\because\ \text{Preparation 2 with}\ X := V_1,\ Y := V_2\ \text{substituted}\bigr)\\
  &= \mathrm{tr}\!\left(\left(\left(BB\right)(V_2V_1)^{k}\right)V_2\right)
  &&\bigl(\because\ \text{Preparation 1}\bigr)\\
  &= \mathrm{tr}\!\left(\left(B\left(B(V_2V_1)^{k}\right)\right)V_2\right)
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \mathrm{tr}\!\left(B\left(\left(B(V_2V_1)^{k}\right)V_2\right)\right)
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \mathrm{tr}\!\left(\left(\left(B(V_2V_1)^{k}\right)V_2\right)B\right)
  &&\bigl(\because\ \blkref{trace_basic_properties}\ (2)\ \text{: cyclicity, with}\ B\ \text{as the left factor and}\ \left(B(V_2V_1)^{k}\right)V_2\ \text{as the right factor}\bigr)\\
  &= \mathrm{tr}\!\left(W^{n}\right)
  &&\bigl(\because\ \text{Preparation 3}\bigr)
\end{aligned}`,
      ),
      paragraph(["In particular, for ", math(String.raw`N_{\mathrm{row}} \in \mathbb{Z}_{\geq 1}`), ","]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(Z(K_1,K_2)\bigr)_{\mathbb{C}}
  &= \mathrm{tr}\!\left((V_1V_2)^{N_{\mathrm{row}}}\right)
  &&\bigl(\because\ \blkref{partition_function_via_transfer_matrix}\bigr)\\
  &= \mathrm{tr}\!\left(W^{N_{\mathrm{row}}}\right)
  &&\bigl(\because\ \text{the main computation with}\ n := N_{\mathrm{row}}\ \text{substituted}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。参照を新しいラベル（<partition_function_via_transfer_matrix>・<def_transfer_matrix>・<config_numbering_equals_kronecker_numbering>・<def_row_configurations>）へ付け替え、Z(J,J') を Z(K_1,K_2) にし、読み替えの断り書きを除いた。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: Z(K_1,K_2) ∈ ℝ_{>0} とトレース（ℂ の元）を等号で結んでいたので、表題・主張の「とくに」・その鎖の左辺を inclusion_rr_to_cc の (Z(K_1,K_2))_ℂ にした（partition_function_via_transfer_matrix の新しい形に合わせた）。",
        "2026-11-04: SageMath の検算（sagemath/check/Z_equals_trace_of_W/）を付けるにあたり、証明を (∵) 付きの鎖にした。散文の「結合法則で括り直す」「冪の定義」「n−1 個の積」を、冪の定義 <def_exp> (1) による二つの帰納法（準備 2: (X(YX)^k)Y = (XY)^{k+1}、準備 3: W^{k+1} = ((B(V_2V_1)^k)V_2)B）と <mat_mult_associative>・単位行列の左右の単位律の行に分けた。本体の鎖は元の証明と同じ順（V_1(V_2V_1)^{n−1}V_2 → BB を代入 → 巡回性 → W^n）で、内容は不変。",
        "2026-11-07（Lean の通しの証明のゴールラインの確認）: 行列の大きさ n_0 := 2^{M_col} を def_power_of_integer の ℤ の冪 2_ℤ^{M_col} と書き、n_0 ∈ ℤ_{≥1} を power_of_two_in_integers_is_at_least_one で示した（同じ記号 2^{M_col} を ℤ の元と ℝ の元に使い回さないため）。値と手順は変えていない。",
        "2026-12-11（置き場の直し）: 全固有値の章の partition_function_four_term_formula がこの主張を引くので、文書順でそれより前に置くため、熱力学極限の部の章 thermodynamic_limit_row_limit_and_max_eigenvalue から、全固有値の章の partition_function_four_term_formula の直前へ移した。章立ての決まり（章の順に各章のゴールの依存を辿り、最初に辿り着いた章へ割り当てる）で、この主張に最初に辿り着くのは全固有値の章のゴール partition_function_four_term_formula である。主張と証明・id・ラベルは変えていない。",
        "2026-12-11: 主張の冒頭の「partition_function_via_transfer_matrix と同じ設定のもと」をやめ、設定（K_1, K_2 ∈ ℝ_{>0}、def_lattice_size の列数 M_col ∈ ℤ_{≥1} と行数 N_row ∈ ℤ_{≥1}）と、V_1, V_2（def_transfer_matrix）、W（def_symmetrized_transfer_matrix）、Z(K_1,K_2)（def_partition_function_2d_ising）の出どころを直接書いた。主張の値と証明は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_theorem_partition_function_four_term_formula",
    kind: "theorem",
    standing: "mainTheorem",
    title: { tex: String.raw`\text{Four-term formula for } Z \text{ on a finite lattice}` },
    labels: ["partition_function_four_term_formula"],
    lean: ["Ising2D.partition_function_four_term_formula"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`N_{\mathrm{row}} \in \mathbb{Z}_{\geq 1}`),
        ". For ",
        math(String.raw`Z(K_1, K_2)`),
        " of ",
        ref("def_partition_function_2d_ising"),
        " and the notation of ",
        ref("trace_of_W_power_four_term_formula"),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
Z(K_1, K_2) = \tfrac12\,\left((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\right)^{N_{\mathrm{row}}}\Biggl(
&\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{N_{\mathrm{row}}\,\gamma(\tilde\theta_\mu)}{2}\right)
+ \prod_{\mu=1}^{M_{\mathrm{col}}} 2\sinh\!\left(\frac{N_{\mathrm{row}}\,\gamma(\tilde\theta_\mu)}{2}\right) \\
&+ \prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{N_{\mathrm{row}}\,\hat\varepsilon_\mu}{2}\right)
- \prod_{\mu=1}^{M_{\mathrm{col}}} 2\sinh\!\left(\frac{N_{\mathrm{row}}\,\hat\varepsilon_\mu}{2}\right)\Biggr)
\end{aligned}`),
      paragraph([
        "holds as an equality in ",
        math(String.raw`\mathbb{R}`),
        " (including the critical point ",
        math(String.raw`e(0) = 0`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`R \in \mathbb{R}`),
        " for the real number on the right-hand side.",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(Z(K_1, K_2)\bigr)_{\mathbb{C}}
&= \mathrm{tr}\left(W^{N_{\mathrm{row}}}\right)
&&(\because\ \blkref{Z_equals_trace_of_W}) \\
&= \left(R\right)_{\mathbb{C}}
&&(\because\ \blkref{trace_of_W_power_four_term_formula}\ (n \to N_{\mathrm{row}}))
\end{aligned}`),
      paragraph([
        "Hence ",
        math(String.raw`Z(K_1, K_2) = R`),
        " by ",
        ref("inclusion_rr_to_cc_is_injective"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: Kaufman の主結果にあたる、有限の M_col, N_row での Z の 4 項の式。数値検証: sagemath/check/partition_function_four_term_formula/（スピン和の直接計算との比較を含む）。",
        "2026-12-10（置き場の直し）: tr(W^n) の 4 項の式（trace_of_W_power_four_term_formula）を独立の主張にし、このブロックは Z_equals_trace_of_W を引いて Z の形に読む系にした。証明が引く Z_equals_trace_of_W は文書順で後ろ（熱力学極限の部）にある。前係数を c と書いていたのを (2 sinh 2K_2)^{M_col/2}（def_second_transfer_matrix_prefactor）のまま書いた。",
        "2026-12-11（置き場の直し）: 証明が引く Z_equals_trace_of_W を、熱力学極限の部からこのブロックの直前へ移した。このブロックは章のゴールなので、この章に残した。",
      ],
    },
  },
]);
