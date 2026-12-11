import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * 部「固有値問題」の章「W の全固有値と有限の格子での Z」。章の中の依存順に並べる。
 * (+) の側の同時固有空間 im Q̌_ϵ と (−) の側の im Q̂_ϵ のうち、選択則で F^{(+)}・F^{(−)} に入るものに重み 1 を、
 * 入らないものに重み 0 を付け、W をその重み付きの和に分ける。そこから W の固有値の全体と重複度、tr(W^n)、
 * 有限の M_col, N_row での Z の 4 項の式を出す。
 */

export default defineBlocks([
  {
    id: "heading_chapter_full_spectrum_of_transfer_matrix",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`W\text{ の全固有値と有限の格子での } Z` },
    labels: [],
  },
  {
    id: "full_spectrum_remark_overview",
    kind: "remark",
    title: { tex: String.raw`W \text{ の全固有値と } Z \text{ の 4 項の式を求める道筋}` },
    labels: [],
    statement: [
      paragraph([
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W`),
        " は、",
        ref("def_epsilon_projectors"),
        " の ",
        math(String.raw`P^{(+)}`),
        " の像 ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " の上では ",
        math(String.raw`V^{(+)}`),
        " に、",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " の像 ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " の上では ",
        math(String.raw`V^{(-)}`),
        " に一致する（",
        ref("symmetrized_transfer_matrix_on_sectors"),
        "、",
        ref("symmetrized_transfer_matrix_on_minus_sector"),
        "）。",
        math(String.raw`V^{(+)}`),
        " と ",
        math(String.raw`V^{(-)}`),
        " は、どちらも ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 個の 1 次元の同時固有空間 ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        "・",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " で対角化されている（",
        ref("eigenvalues_of_V_plus"),
        "、",
        ref("eigenvalues_of_V_minus"),
        "）。そのうち ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " に入る ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " と ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入る ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " を選択則（",
        ref("max_eigenvector_in_even_sector"),
        "、",
        ref("selection_rule_of_V_minus_off_critical_point"),
        "、",
        ref("selection_rule_of_V_minus_at_critical_point"),
        "）で選び、両方を合わせると ",
        math(String.raw`W`),
        " の対角化になる。筋は次のとおりである。",
      ]),
      list([
        [
          "(i) ",
          math(String.raw`\varepsilon`),
          " と可換で ",
          math(String.raw`\varepsilon Q = \eta Q`),
          "（",
          math(String.raw`\eta = \pm 1`),
          "）を満たす行列 ",
          math(String.raw`Q`),
          " には、",
          math(String.raw`P^{(+)}`),
          " は ",
          math(String.raw`\tfrac12(1+\eta)`),
          " 倍、",
          math(String.raw`P^{(-)}`),
          " は ",
          math(String.raw`\tfrac12(1-\eta)`),
          " 倍として掛かる（",
          ref("epsilon_projectors_on_epsilon_eigen_matrix"),
          "、",
          ref("epsilon_minus_projector_on_epsilon_eigen_matrix"),
          "）。この係数を同時固有空間の重み ",
          math(String.raw`\chi^{(+)}_\epsilon,\ \chi^{(-)}_\epsilon \in \{0, 1\}`),
          " と呼ぶ（",
          ref("def_plus_sector_weight_of_check_Q"),
          "、",
          ref("def_minus_sector_weight_of_hat_Q"),
          "。値は ",
          ref("plus_sector_weight_by_value_of_eta"),
          "、",
          ref("minus_sector_weight_by_value_of_hat_eta"),
          "）。",
        ],
        [
          "(ii) ",
          math(String.raw`P^{(+)} = \sum_\epsilon \chi^{(+)}_\epsilon\check{Q}_\epsilon`),
          "、",
          math(String.raw`P^{(-)} = \sum_\epsilon \chi^{(-)}_\epsilon\hat{Q}_\epsilon`),
          " であり、",
          math(String.raw`P^{(+)} + P^{(-)} = I`),
          " と合わせて、重み付きの射影の和が ",
          math(String.raw`I`),
          " になる（",
          ref("identity_as_weighted_sum_of_joint_eigenprojectors"),
          "）。",
        ],
        [
          "(iii) ",
          math(String.raw`W`),
          " は重み付きの射影に ",
          math(String.raw`\check\Lambda_\epsilon`),
          "・",
          math(String.raw`\hat\Lambda_\epsilon`),
          " 倍として掛かり（",
          ref("W_on_weighted_check_Q"),
          "、",
          ref("W_on_weighted_hat_Q"),
          "）、",
          math(String.raw`W = \sum_\epsilon \chi^{(+)}_\epsilon\check\Lambda_\epsilon\check{Q}_\epsilon + \sum_\epsilon \chi^{(-)}_\epsilon\hat\Lambda_\epsilon\hat{Q}_\epsilon`),
          " と分かれる（",
          ref("W_as_weighted_sum_of_joint_eigenprojectors"),
          "）。重みが ",
          math(String.raw`1`),
          " の項はどちらの側も ",
          math(String.raw`2^{M_{\mathrm{col}}-1}`),
          " 個ある（",
          ref("count_of_plus_sector_weights"),
          "、",
          ref("count_of_minus_sector_weights"),
          "）。",
        ],
        [
          "(iv) これから、",
          math(String.raw`W`),
          " の固有値の全体が決まり（",
          ref("full_spectrum_of_symmetrized_transfer_matrix"),
          "）、固有値ごとの固有空間（",
          ref("eigenspace_of_W_is_image_of_eigenprojector"),
          "）とその重複度（固有空間への射影のトレース。",
          ref("trace_of_eigenprojector_of_W_is_multiplicity"),
          "、",
          ref("sum_of_multiplicities_over_distinct_eigenvalues_of_W"),
          "）が決まる。重複度の議論に使うのは行列の積とトレースだけで、次元の一般論は使わない。",
        ],
        [
          "(v) 同じ分解から ",
          math(String.raw`\mathrm{tr}(W^n)`),
          " は全固有値の ",
          math(String.raw`n`),
          " 乗の和になり（",
          ref("trace_of_W_power_via_full_spectrum"),
          "）、",
          math(String.raw`\{0,1\}^{M_{\mathrm{col}}}`),
          " の上の指数関数の和を ",
          math(String.raw`\cosh`),
          "・",
          math(String.raw`\sinh`),
          " の積に直して、",
          math(String.raw`\mathrm{tr}(W^n)`),
          " の 4 項の式になる（",
          ref("trace_of_W_power_four_term_formula"),
          "）。臨界点 ",
          math(String.raw`e(0) = 0`),
          " では、",
          math(String.raw`\mathcal{F}^{(-)}`),
          " に入る ",
          math(String.raw`\hat{Q}_\epsilon`),
          " の一つ一つは決まらないが、零モードの成分だけが違う二つの ",
          math(String.raw`\epsilon`),
          " の ",
          math(String.raw`\hat\Lambda_\epsilon`),
          " が等しいので、固有値と重複度は決まり、式もそのまま成り立つ。",
        ],
        [
          "(vi) ",
          math(String.raw`n = N_{\mathrm{row}}`),
          " とし、分配関数が ",
          math(String.raw`\mathrm{tr}(W^{N_{\mathrm{row}}})`),
          " に等しいこと（",
          ref("Z_equals_trace_of_W"),
          "）と合わせると、有限の ",
          math(String.raw`M_{\mathrm{col}}, N_{\mathrm{row}}`),
          " での ",
          math(String.raw`Z`),
          " の 4 項の式になる（",
          ref("partition_function_four_term_formula"),
          "）。",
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
    id: "full_spectrum_claim_sign_product_over_binary_word_is_parity",
    kind: "claim",
    title: { tex: String.raw`\prod_{j=1}^{r} u^{(\epsilon_j)} = (-1)^{r-|\epsilon|}` },
    labels: ["sign_product_over_binary_word_is_parity"],
    lean: ["Ising2D.sign_product_over_binary_word_is_parity"],
    statement: [
      paragraph([
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        " とし、",
        math(String.raw`e \in \{0,1\}`),
        " について ",
        math(String.raw`u^{(1)} := 1,\ u^{(0)} := -1 \in \mathbb{R}`),
        " とおく。",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        "（",
        ref("def_sum_over_binary_words"),
        " の記号）について ",
        math(String.raw`|\epsilon| := \#\{j \in \{1,\dots,r\} \mid \epsilon_j = 1\}`),
        " とおくと、",
        math(String.raw`0 \leq |\epsilon| \leq r`),
        " なので ",
        math(String.raw`r - |\epsilon| \in \mathbb{Z}_{\geq 0}`),
        " であり、",
      ]),
      displayMath(String.raw`\prod_{j=1}^{r} u^{(\epsilon_j)} = (-1)^{r-|\epsilon|}`),
      paragraph([
        "が成り立つ。積は ",
        ref("def_finite_product_of_real_numbers"),
        "、冪は ",
        ref("def_power_of_real_number"),
        " の実数の冪である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`k \in \{1,\dots,r\}`),
        " について ",
        math(String.raw`|\epsilon|_k := \#\{j \in \{1,\dots,k\} \mid \epsilon_j = 1\}`),
        " とおく。数え上げの定義から ",
        math(String.raw`|\epsilon|_r = |\epsilon|`),
        "、",
        math(String.raw`|\epsilon|_1 = \epsilon_1`),
        "、",
        math(String.raw`|\epsilon|_{k+1} = |\epsilon|_k + \epsilon_{k+1}`),
        "、",
        math(String.raw`0 \leq |\epsilon|_k \leq k`),
        " である。",
        math(String.raw`\prod_{j=1}^{k} u^{(\epsilon_j)} = (-1)^{k-|\epsilon|_k}`),
        " を ",
        math(String.raw`k`),
        " についての帰納法で示す。",
        math(String.raw`k = 1`),
        " で ",
        math(String.raw`\epsilon_1 = 1`),
        " なら ",
        math(String.raw`|\epsilon|_1 = 1`),
        " であり",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} u^{(\epsilon_j)}
&= u^{(\epsilon_1)}
&&(\because\ \blkref{def_finite_product_of_real_numbers}) \\
&= u^{(1)}
&&(\because\ \epsilon_1 = 1) \\
&= 1
&&(\because\ u^{(1)}\ \text{の置き方}) \\
&= (-1)^{0}
&&(\because\ \blkref{def_power_of_real_number}\ \text{の}\ a^0 := 1\ \text{を右辺から左辺へ}) \\
&= (-1)^{1-|\epsilon|_1}
&&(\because\ |\epsilon|_1 = 1)
\end{aligned}`),
      paragraph([
        math(String.raw`\epsilon_1 = 0`),
        " なら ",
        math(String.raw`|\epsilon|_1 = 0`),
        " であり",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1} u^{(\epsilon_j)}
&= u^{(\epsilon_1)}
&&(\because\ \blkref{def_finite_product_of_real_numbers}) \\
&= u^{(0)}
&&(\because\ \epsilon_1 = 0) \\
&= -1
&&(\because\ u^{(0)}\ \text{の置き方}) \\
&= 1\cdot(-1)
&&(\because\ \mathbb{R}\ \text{の乗法の単位元}) \\
&= (-1)^{0}(-1)
&&(\because\ \blkref{def_power_of_real_number}\ \text{の}\ a^0 := 1\ \text{を右辺から左辺へ}) \\
&= (-1)^{1}
&&(\because\ \blkref{def_power_of_real_number}\ \text{の}\ a^{m+1} := a^m a\ (m \to 0)\ \text{を右辺から左辺へ}) \\
&= (-1)^{1-|\epsilon|_1}
&&(\because\ |\epsilon|_1 = 0)
\end{aligned}`),
      paragraph([
        math(String.raw`k < r`),
        " で成り立つとする。",
        math(String.raw`\epsilon_{k+1} = 1`),
        " なら ",
        math(String.raw`(k+1) - |\epsilon|_{k+1} = k - |\epsilon|_k`),
        " であり",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{k+1} u^{(\epsilon_j)}
&= \Bigl(\prod_{j=1}^{k} u^{(\epsilon_j)}\Bigr)u^{(\epsilon_{k+1})}
&&(\because\ \blkref{def_finite_product_of_real_numbers}) \\
&= (-1)^{k-|\epsilon|_k}\,u^{(\epsilon_{k+1})}
&&(\because\ \text{帰納法の仮定}) \\
&= (-1)^{k-|\epsilon|_k}\,u^{(1)}
&&(\because\ \epsilon_{k+1} = 1) \\
&= (-1)^{k-|\epsilon|_k}\cdot 1
&&(\because\ u^{(1)}\ \text{の置き方}) \\
&= (-1)^{k-|\epsilon|_k}
&&(\because\ \mathbb{R}\ \text{の乗法の単位元}) \\
&= (-1)^{(k+1)-|\epsilon|_{k+1}}
&&(\because\ (k+1) - |\epsilon|_{k+1} = k - |\epsilon|_k)
\end{aligned}`),
      paragraph([
        math(String.raw`\epsilon_{k+1} = 0`),
        " なら ",
        math(String.raw`(k+1) - |\epsilon|_{k+1} = (k - |\epsilon|_k) + 1`),
        " であり",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{k+1} u^{(\epsilon_j)}
&= \Bigl(\prod_{j=1}^{k} u^{(\epsilon_j)}\Bigr)u^{(\epsilon_{k+1})}
&&(\because\ \blkref{def_finite_product_of_real_numbers}) \\
&= (-1)^{k-|\epsilon|_k}\,u^{(\epsilon_{k+1})}
&&(\because\ \text{帰納法の仮定}) \\
&= (-1)^{k-|\epsilon|_k}\,u^{(0)}
&&(\because\ \epsilon_{k+1} = 0) \\
&= (-1)^{k-|\epsilon|_k}(-1)
&&(\because\ u^{(0)}\ \text{の置き方}) \\
&= (-1)^{(k-|\epsilon|_k)+1}
&&(\because\ \blkref{def_power_of_real_number}\ \text{の}\ a^{m+1} := a^m a\ (m \to k-|\epsilon|_k)\ \text{を右辺から左辺へ}) \\
&= (-1)^{(k+1)-|\epsilon|_{k+1}}
&&(\because\ (k+1) - |\epsilon|_{k+1} = (k - |\epsilon|_k) + 1)
\end{aligned}`),
      paragraph([
        "で、",
        math(String.raw`k+1`),
        " でも成り立つ。",
        math(String.raw`k = r`),
        " と ",
        math(String.raw`|\epsilon|_r = |\epsilon|`),
        " より主張を得る。",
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
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        " について",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} 1 = 2^{r}`),
      paragraph([
        "が成り立つ。左辺は ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        " の和（全ての項が ",
        math(String.raw`1 \in \mathbb{R}`),
        "）、右辺は ",
        ref("def_power_of_real_number"),
        " の冪で、",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`r`),
        " についての帰納法で示す。",
        math(String.raw`r = 1`),
        " では",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{1}} 1
&= 1 + 1
&&(\because\ \blkref{def_sum_over_binary_words_of_real_numbers}\ \text{の}\ r = 1\ \text{の場合}) \\
&= 2
&&(\because\ 2 = 1 + 1\ \text{の置き方}) \\
&= 1\cdot 2
&&(\because\ \mathbb{R}\ \text{の乗法の単位元}) \\
&= 2^{0}\cdot 2
&&(\because\ \blkref{def_power_of_real_number}\ \text{の}\ a^0 := 1\ \text{を右辺から左辺へ}) \\
&= 2^{1}
&&(\because\ \blkref{def_power_of_real_number}\ \text{の}\ a^{m+1} := a^m a\ (m \to 0)\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        math(String.raw`r`),
        " で成り立つとすると",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{r+1}} 1
&= \sum_{\epsilon' \in \{0,1\}^{r}} (1 + 1)
&&(\because\ \blkref{def_sum_over_binary_words_of_real_numbers}\ \text{の}\ r+1\ \text{の場合}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} 2
&&(\because\ 2 = 1 + 1\ \text{の置き方を右辺から左辺へ、各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} 1\cdot 2
&&(\because\ \mathbb{R}\ \text{の乗法の単位元を右辺から左辺へ、各項へ同時に}) \\
&= \Bigl(\sum_{\epsilon' \in \{0,1\}^{r}} 1\Bigr)\cdot 2
&&(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ (x_{\epsilon'} \to 1,\ c \to 2)\ \text{を右辺から左辺へ}) \\
&= 2^{r}\cdot 2
&&(\because\ \text{帰納法の仮定}) \\
&= 2^{r+1}
&&(\because\ \blkref{def_power_of_real_number}\ \text{の}\ a^{m+1} := a^m a\ (m \to r)\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph(["で、", math(String.raw`r+1`), " でも成り立つ。"]),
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
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`a, b \in \mathbb{C}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        " で添字付けられた ",
        math(String.raw`z_\epsilon, w_\epsilon \in \mathbb{C}`),
        " について",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} \left(a z_\epsilon + b w_\epsilon\right)
= a\sum_{\epsilon \in \{0,1\}^{r}} z_\epsilon + b\sum_{\epsilon \in \{0,1\}^{r}} w_\epsilon`),
      paragraph([
        "が成り立つ。和は ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        " による。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`r`),
        " についての帰納法で示す。",
        math(String.raw`r = 1`),
        " では",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{1}} \left(a z_\epsilon + b w_\epsilon\right)
&= \left(a z_{(1)} + b w_{(1)}\right) + \left(a z_{(0)} + b w_{(0)}\right)
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{の}\ r = 1\ \text{の場合}) \\
&= a z_{(1)} + \left(b w_{(1)} + \left(a z_{(0)} + b w_{(0)}\right)\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律}) \\
&= a z_{(1)} + \left(\left(b w_{(1)} + a z_{(0)}\right) + b w_{(0)}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ}) \\
&= a z_{(1)} + \left(\left(a z_{(0)} + b w_{(1)}\right) + b w_{(0)}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の交換律}) \\
&= a z_{(1)} + \left(a z_{(0)} + \left(b w_{(1)} + b w_{(0)}\right)\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律}) \\
&= \left(a z_{(1)} + a z_{(0)}\right) + \left(b w_{(1)} + b w_{(0)}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ}) \\
&= a\left(z_{(1)} + z_{(0)}\right) + b\left(w_{(1)} + w_{(0)}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の左からの分配律を右辺から左辺へ、二つの項へ同時に}) \\
&= a\sum_{\epsilon \in \{0,1\}^{1}} z_\epsilon + b\sum_{\epsilon \in \{0,1\}^{1}} w_\epsilon
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{の}\ r = 1\ \text{の場合を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        math(String.raw`r`),
        " で成り立つとする。",
        math(String.raw`\epsilon' \in \{0,1\}^{r}`),
        " について ",
        math(String.raw`z'_{\epsilon'} := z_{(\epsilon',1)} + z_{(\epsilon',0)}`),
        "、",
        math(String.raw`w'_{\epsilon'} := w_{(\epsilon',1)} + w_{(\epsilon',0)}`),
        " とおくと",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{r+1}} \left(a z_\epsilon + b w_\epsilon\right)
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\left(a z_{(\epsilon',1)} + b w_{(\epsilon',1)}\right) + \left(a z_{(\epsilon',0)} + b w_{(\epsilon',0)}\right)\Bigr)
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{の}\ r+1\ \text{の場合}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(a z_{(\epsilon',1)} + \left(b w_{(\epsilon',1)} + \left(a z_{(\epsilon',0)} + b w_{(\epsilon',0)}\right)\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(a z_{(\epsilon',1)} + \left(\left(b w_{(\epsilon',1)} + a z_{(\epsilon',0)}\right) + b w_{(\epsilon',0)}\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ、各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(a z_{(\epsilon',1)} + \left(\left(a z_{(\epsilon',0)} + b w_{(\epsilon',1)}\right) + b w_{(\epsilon',0)}\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の交換律を各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(a z_{(\epsilon',1)} + \left(a z_{(\epsilon',0)} + \left(b w_{(\epsilon',1)} + b w_{(\epsilon',0)}\right)\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(\left(a z_{(\epsilon',1)} + a z_{(\epsilon',0)}\right) + \left(b w_{(\epsilon',1)} + b w_{(\epsilon',0)}\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ、各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \Bigl(a\left(z_{(\epsilon',1)} + z_{(\epsilon',0)}\right) + b\left(w_{(\epsilon',1)} + w_{(\epsilon',0)}\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の左からの分配律を右辺から左辺へ、各項の二箇所へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{r}} \left(a z'_{\epsilon'} + b w'_{\epsilon'}\right)
&&(\because\ z', w'\ \text{の置き方を右辺から左辺へ、各項へ同時に}) \\
&= a\sum_{\epsilon' \in \{0,1\}^{r}} z'_{\epsilon'} + b\sum_{\epsilon' \in \{0,1\}^{r}} w'_{\epsilon'}
&&(\because\ \text{帰納法の仮定}\ (z_\epsilon \to z'_{\epsilon'},\ w_\epsilon \to w'_{\epsilon'})) \\
&= a\sum_{\epsilon' \in \{0,1\}^{r}} \left(z_{(\epsilon',1)} + z_{(\epsilon',0)}\right) + b\sum_{\epsilon' \in \{0,1\}^{r}} \left(w_{(\epsilon',1)} + w_{(\epsilon',0)}\right)
&&(\because\ z', w'\ \text{の置き方を各項へ同時に}) \\
&= a\sum_{\epsilon \in \{0,1\}^{r+1}} z_\epsilon + b\sum_{\epsilon \in \{0,1\}^{r+1}} w_\epsilon
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{の}\ r+1\ \text{の場合を右辺から左辺へ、二つの和へ同時に})
\end{aligned}`),
      paragraph(["で、", math(String.raw`r+1`), " でも成り立つ。"]),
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
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`a_1, \dots, a_r \in \mathbb{R}`),
        " について",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} \exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
= \prod_{j=1}^{r} 2\cosh\!\left(\frac{a_j}{2}\right)`),
      paragraph([
        "が成り立つ。左辺の外側の和は ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        "、内側の和は ",
        ref("def_finite_sum_of_real_numbers"),
        "、積は ",
        ref("def_finite_product_of_real_numbers"),
        "、",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の実数の exp、",
        math(String.raw`\cosh`),
        " は ",
        ref("def_cosh_sinh"),
        " である。",
        math(String.raw`\exp`),
        " の値は部分和の極限なので、ここで ",
        math(String.raw`\mathbb{R}`),
        " を使う（指数評価による脱出）。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`j \in \{1,\dots,r\}`),
        " と ",
        math(String.raw`e \in \{0,1\}`),
        " について ",
        math(String.raw`v_j^{(e)} := \exp\!\left(a_j\left(e - \tfrac12\right)\right) \in \mathbb{R}`),
        " とおく。",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
&= \prod_{j=1}^{r} \exp\!\left(a_j\left(\epsilon_j - \tfrac12\right)\right)
&&(\because\ \blkref{real_exp_of_finite_sum}\ (m \to r,\ x_j \to a_j(\epsilon_j - \tfrac12))) \\
&= \prod_{j=1}^{r} v_j^{(\epsilon_j)}
&&(\because\ v_j^{(e)}\ \text{の置き方}\ (e \to \epsilon_j)\ \text{を各因子へ同時に})
\end{aligned}`),
      paragraph(["である。これを和の各項へ入れる。"]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{r}} \exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
&= \sum_{\epsilon \in \{0,1\}^{r}} \prod_{j=1}^{r} v_j^{(\epsilon_j)}
&&(\because\ \text{直前の鎖を各項へ同時に}) \\
&= \prod_{j=1}^{r} \left(v_j^{(1)} + v_j^{(0)}\right)
&&(\because\ \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (a_j^{(e)} \to v_j^{(e)})\ \text{を右辺から左辺へ}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\left(1 - \tfrac12\right)\right) + \exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ v_j^{(e)}\ \text{の置き方}\ (e \to 1,\ e \to 0)\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) + \exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ \blkref{real_one_minus_half_is_half}\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) + \exp\!\left(a_j\left(-\tfrac12\right)\right)\right)
&&(\because\ \mathbb{R}\ \text{で}\ 0 - \tfrac12 = -\tfrac12\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) + \exp\!\left(-\left(a_j\cdot\tfrac12\right)\right)\right)
&&(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to a_j,\ t \to \tfrac12)\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(\frac{a_j}{2}\right) + \exp\!\left(-\frac{a_j}{2}\right)\right)
&&(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to a_j)\ \text{を各因子の 2 箇所へ同時に}) \\
&= \prod_{j=1}^{r} 2\cdot\frac{\exp\!\left(\frac{a_j}{2}\right) + \exp\!\left(-\frac{a_j}{2}\right)}{2}
&&(\because\ \blkref{real_twice_quotient_by_two_is_original}\ \text{を右辺から左辺へ、各因子へ同時に}) \\
&= \prod_{j=1}^{r} 2\cosh\!\left(\frac{a_j}{2}\right)
&&(\because\ \blkref{def_cosh_sinh}\ \text{の}\ \cosh\ (x \to \tfrac{a_j}{2})\ \text{を右辺から左辺へ、各因子へ同時に})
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
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`a_1, \dots, a_r \in \mathbb{R}`),
        " とし、",
        math(String.raw`|\epsilon|`),
        " は ",
        ref("sign_product_over_binary_word_is_parity"),
        " のものとする。",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{r}} (-1)^{r-|\epsilon|}\exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
= \prod_{j=1}^{r} 2\sinh\!\left(\frac{a_j}{2}\right)`),
      paragraph([
        "が成り立つ。左辺の外側の和は ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        "、内側の和は ",
        ref("def_finite_sum_of_real_numbers"),
        "、積は ",
        ref("def_finite_product_of_real_numbers"),
        "、",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の実数の exp、冪は ",
        ref("def_power_of_real_number"),
        "、",
        math(String.raw`\sinh`),
        " は ",
        ref("def_cosh_sinh"),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`u^{(e)}`),
        " を ",
        ref("sign_product_over_binary_word_is_parity"),
        " のものとし、",
        math(String.raw`j \in \{1,\dots,r\}`),
        " と ",
        math(String.raw`e \in \{0,1\}`),
        " について ",
        math(String.raw`w_j^{(e)} := u^{(e)}\exp\!\left(a_j\left(e - \tfrac12\right)\right) \in \mathbb{R}`),
        " とおく。",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
(-1)^{r-|\epsilon|}\exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
&= \Bigl(\prod_{j=1}^{r} u^{(\epsilon_j)}\Bigr)\exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
&&(\because\ \blkref{sign_product_over_binary_word_is_parity}\ \text{を右辺から左辺へ}) \\
&= \Bigl(\prod_{j=1}^{r} u^{(\epsilon_j)}\Bigr)\prod_{j=1}^{r} \exp\!\left(a_j\left(\epsilon_j - \tfrac12\right)\right)
&&(\because\ \blkref{real_exp_of_finite_sum}\ (m \to r,\ x_j \to a_j(\epsilon_j - \tfrac12))) \\
&= \prod_{j=1}^{r} \left(u^{(\epsilon_j)}\exp\!\left(a_j\left(\epsilon_j - \tfrac12\right)\right)\right)
&&(\because\ \blkref{finite_product_of_real_products}\ (m \to r,\ x_j \to u^{(\epsilon_j)},\ y_j \to \exp(a_j(\epsilon_j - \tfrac12)))\ \text{を右辺から左辺へ}) \\
&= \prod_{j=1}^{r} w_j^{(\epsilon_j)}
&&(\because\ w_j^{(e)}\ \text{の置き方}\ (e \to \epsilon_j)\ \text{を各因子へ同時に})
\end{aligned}`),
      paragraph(["である。これを和の各項へ入れる。"]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{r}} (-1)^{r-|\epsilon|}\exp\!\Bigl(\sum_{j=1}^{r} a_j\left(\epsilon_j - \tfrac12\right)\Bigr)
&= \sum_{\epsilon \in \{0,1\}^{r}} \prod_{j=1}^{r} w_j^{(\epsilon_j)}
&&(\because\ \text{直前の鎖を各項へ同時に}) \\
&= \prod_{j=1}^{r} \left(w_j^{(1)} + w_j^{(0)}\right)
&&(\because\ \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (a_j^{(e)} \to w_j^{(e)})\ \text{を右辺から左辺へ}) \\
&= \prod_{j=1}^{r} \left(u^{(1)}\exp\!\left(a_j\left(1 - \tfrac12\right)\right) + u^{(0)}\exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ w_j^{(e)}\ \text{の置き方}\ (e \to 1,\ e \to 0)\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(1\cdot\exp\!\left(a_j\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ u^{(e)}\ \text{の置き方}\ (e \to 1,\ e \to 0)\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ \mathbb{R}\ \text{の乗法の単位元を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\left(1 - \tfrac12\right)\right) + \left(-\exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)\right)
&&(\because\ \blkref{real_minus_one_times_is_negation}\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\left(1 - \tfrac12\right)\right) - \exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ \blkref{def_real_difference}\ \text{を右辺から左辺へ、各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) - \exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ \blkref{real_one_minus_half_is_half}\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) - \exp\!\left(a_j\left(-\tfrac12\right)\right)\right)
&&(\because\ \mathbb{R}\ \text{で}\ 0 - \tfrac12 = -\tfrac12\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) - \exp\!\left(-\left(a_j\cdot\tfrac12\right)\right)\right)
&&(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to a_j,\ t \to \tfrac12)\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(\frac{a_j}{2}\right) - \exp\!\left(-\frac{a_j}{2}\right)\right)
&&(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to a_j)\ \text{を各因子の 2 箇所へ同時に}) \\
&= \prod_{j=1}^{r} 2\cdot\frac{\exp\!\left(\frac{a_j}{2}\right) - \exp\!\left(-\frac{a_j}{2}\right)}{2}
&&(\because\ \blkref{real_twice_quotient_by_two_is_original}\ \text{を右辺から左辺へ、各因子へ同時に}) \\
&= \prod_{j=1}^{r} 2\sinh\!\left(\frac{a_j}{2}\right)
&&(\because\ \blkref{def_cosh_sinh}\ \text{の}\ \sinh\ (x \to \tfrac{a_j}{2})\ \text{を右辺から左辺へ、各因子へ同時に})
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
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`\varepsilon`),
        "、",
        ref("def_epsilon_projectors"),
        " の ",
        math(String.raw`P^{(+)}`),
        " を用いる。",
        math(String.raw`Q \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と ",
        math(String.raw`\eta \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " が",
      ]),
      displayMath(String.raw`\varepsilon Q = Q\varepsilon = \eta Q`),
      paragraph([
        "を満たすとする。",
        math(String.raw`\tfrac12`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " で実数 ",
        math(String.raw`\tfrac12`),
        " を写した ",
        math(String.raw`\mathbb{C}`),
        " の元とする。このとき",
      ]),
      displayMath(String.raw`P^{(+)}Q = QP^{(+)} = \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " と書く。準備（",
        math(String.raw`a, b \in \mathbb{C}`),
        " について ",
        math(String.raw`aQ + bQ = (a + b)Q`),
        "）。",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(aQ + bQ\right)_{kl}
&= \left(aQ\right)_{kl} + \left(bQ\right)_{kl}
&&(\because\ \blkref{def_matrix_sum}) \\
&= aQ_{kl} + bQ_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を二つの項へ同時に}) \\
&= (a + b)Q_{kl}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律}) \\
&= \left((a + b)Q\right)_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph(["で、全ての成分が等しい。左から掛けたもの。"]),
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
&&(\because\ \text{仮定の}\ \varepsilon Q = \eta Q) \\
&= \tfrac12\left(1_{\mathbb{C}}Q + \eta Q\right)
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{を右辺から左辺へ}) \\
&= \tfrac12\left(\left(1_{\mathbb{C}} + \eta\right)Q\right)
&&(\because\ \text{準備}\ (a \to 1_{\mathbb{C}},\ b \to \eta)) \\
&= \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{scalar_multiple_is_associative}\ (a \to \tfrac12,\ b \to 1_{\mathbb{C}} + \eta,\ A \to Q))
\end{aligned}`),
      paragraph(["右から掛けたもの。"]),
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
&&(\because\ \text{仮定の}\ Q\varepsilon = \eta Q) \\
&= \tfrac12\left(1_{\mathbb{C}}Q + \eta Q\right)
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{を右辺から左辺へ}) \\
&= \tfrac12\left(\left(1_{\mathbb{C}} + \eta\right)Q\right)
&&(\because\ \text{準備}\ (a \to 1_{\mathbb{C}},\ b \to \eta)) \\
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
        ref("epsilon_projectors_on_epsilon_eigen_matrix"),
        " と同じ ",
        math(String.raw`M_{\mathrm{col}}`),
        "・",
        math(String.raw`\varepsilon`),
        "・",
        math(String.raw`Q`),
        "・",
        math(String.raw`\eta`),
        "・",
        math(String.raw`\tfrac12`),
        " とし、",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " を用いる。このとき",
      ]),
      displayMath(String.raw`P^{(-)}Q = QP^{(-)} = \left(\tfrac12\left(1_{\mathbb{C}} - \eta\right)\right)Q`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " と書く。準備 1（",
        math(String.raw`\tfrac12\left(1_{\mathbb{C}} + \eta\right)`),
        " を ",
        math(String.raw`1_{\mathbb{C}}`),
        " から引いたもの）。",
      ]),
      displayMath(String.raw`\begin{aligned}
1_{\mathbb{C}} - \tfrac12\left(1_{\mathbb{C}} + \eta\right)
&= 1_{\mathbb{C}} - \left(\tfrac12 1_{\mathbb{C}} + \tfrac12\eta\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律}) \\
&= 1_{\mathbb{C}} + \left(-\left(\tfrac12 1_{\mathbb{C}} + \tfrac12\eta\right)\right)
&&(\because\ \blkref{def_complex_difference}) \\
&= 1_{\mathbb{C}} + \left(\left(-\tfrac12 1_{\mathbb{C}}\right) + \left(-\tfrac12\eta\right)\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{から従う}\ -(z + w) = (-z) + (-w)) \\
&= \left(1_{\mathbb{C}} + \left(-\tfrac12 1_{\mathbb{C}}\right)\right) + \left(-\tfrac12\eta\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律}) \\
&= \left(1_{\mathbb{C}} - \tfrac12 1_{\mathbb{C}}\right) - \tfrac12\eta
&&(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ、2 箇所へ同時に}) \\
&= \left(1_{\mathbb{C}} - \tfrac12\right) - \tfrac12\eta
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の乗法の単位元}) \\
&= \left((1)_{\mathbb{C}} - \left(\tfrac12\right)_{\mathbb{C}}\right) - \tfrac12\eta
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ 1_{\mathbb{C}} = (1)_{\mathbb{C}},\ \tfrac12 = \left(\tfrac12\right)_{\mathbb{C}}) \\
&= \left(1 - \tfrac12\right)_{\mathbb{C}} - \tfrac12\eta
&&(\because\ \blkref{real_inclusion_preserves_difference}) \\
&= \left(\tfrac12\right)_{\mathbb{C}} - \tfrac12\eta
&&(\because\ \blkref{real_one_minus_half_is_half}) \\
&= \tfrac12 - \tfrac12\eta
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ \tfrac12 = \left(\tfrac12\right)_{\mathbb{C}}) \\
&= \tfrac12 1_{\mathbb{C}} - \tfrac12\eta
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の乗法の単位元を右辺から左辺へ}) \\
&= \tfrac12\left(1_{\mathbb{C}} - \eta\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を右辺から左辺へ})
\end{aligned}`),
      paragraph(["準備 2（左から掛けた和）。"]),
      displayMath(String.raw`\begin{aligned}
P^{(+)}Q + P^{(-)}Q
&= \left(P^{(+)} + P^{(-)}\right)Q
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ \text{を右辺から左辺へ}) \\
&= IQ
&&(\because\ \blkref{epsilon_projectors_sum_to_identity}) \\
&= Q
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`),
      paragraph(["準備 3（右から掛けた和）。"]),
      displayMath(String.raw`\begin{aligned}
QP^{(+)} + QP^{(-)}
&= Q\left(P^{(+)} + P^{(-)}\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ \text{を右辺から左辺へ}) \\
&= QI
&&(\because\ \blkref{epsilon_projectors_sum_to_identity}) \\
&= Q
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})
\end{aligned}`),
      paragraph(["左から掛けたもの。"]),
      displayMath(String.raw`\begin{aligned}
P^{(-)}Q
&= Q - P^{(+)}Q
&&(\because\ \blkref{matrix_summand_from_sum_equation}\ (A \to P^{(+)}Q,\ B \to P^{(-)}Q,\ C \to Q)\ \text{を準備 2 に}) \\
&= 1_{\mathbb{C}}Q - P^{(+)}Q
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{を右辺から左辺へ}) \\
&= 1_{\mathbb{C}}Q - \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{epsilon_projectors_on_epsilon_eigen_matrix}) \\
&= \left(1_{\mathbb{C}} - \tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (a \to 1_{\mathbb{C}},\ b \to \tfrac12(1_{\mathbb{C}} + \eta),\ A \to Q)) \\
&= \left(\tfrac12\left(1_{\mathbb{C}} - \eta\right)\right)Q
&&(\because\ \text{準備 1})
\end{aligned}`),
      paragraph(["右から掛けたもの。"]),
      displayMath(String.raw`\begin{aligned}
QP^{(-)}
&= Q - QP^{(+)}
&&(\because\ \blkref{matrix_summand_from_sum_equation}\ (A \to QP^{(+)},\ B \to QP^{(-)},\ C \to Q)\ \text{を準備 3 に}) \\
&= 1_{\mathbb{C}}Q - QP^{(+)}
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{を右辺から左辺へ}) \\
&= 1_{\mathbb{C}}Q - \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{epsilon_projectors_on_epsilon_eigen_matrix}) \\
&= \left(1_{\mathbb{C}} - \tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (a \to 1_{\mathbb{C}},\ b \to \tfrac12(1_{\mathbb{C}} + \eta),\ A \to Q)) \\
&= \left(\tfrac12\left(1_{\mathbb{C}} - \eta\right)\right)Q
&&(\because\ \text{準備 1})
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
    title: { tex: String.raw`\mathrm{im}\,\check{Q}_\epsilon \text{ の } \mathcal{F}^{(+)} \text{ の側の重み } \chi^{(+)}_\epsilon` },
    labels: ["def_plus_sector_weight_of_check_Q"],
    lean: ["Ising2D.plusSectorWeight"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (1) の ",
        math(String.raw`\eta_\epsilon \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        "（",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        "）を用いる。",
      ]),
      displayMath(String.raw`\chi^{(+)}_\epsilon := \tfrac12\left(1_{\mathbb{C}} + \eta_\epsilon\right) \in \mathbb{C}`),
      paragraph([
        "と定める（",
        math(String.raw`\tfrac12`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像）。",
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
    title: { tex: String.raw`\chi^{(+)}_\epsilon \text{ の値は } \eta_\epsilon = 1_{\mathbb{C}} \text{ なら } 1_{\mathbb{C}}\text{、} \eta_\epsilon = -1_{\mathbb{C}} \text{ なら } 0_{\mathbb{C}}` },
    labels: ["plus_sector_weight_by_value_of_eta"],
    lean: ["Ising2D.plus_sector_weight_by_value_of_eta"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " とし、",
        ref("def_plus_sector_weight_of_check_Q"),
        " の ",
        math(String.raw`\chi^{(+)}_\epsilon \in \mathbb{C}`),
        " と ",
        math(String.raw`\eta_\epsilon \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " を用いる。このとき",
      ]),
      displayMath(String.raw`\chi^{(+)}_\epsilon =
\begin{cases}
  1_{\mathbb{C}} & (\eta_\epsilon = 1_{\mathbb{C}}) \\
  0_{\mathbb{C}} & (\eta_\epsilon = -1_{\mathbb{C}})
\end{cases}`),
      paragraph(["である。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`\tfrac12 \in \mathbb{C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像とする。",
        math(String.raw`\eta_\epsilon = 1_{\mathbb{C}}`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(+)}_\epsilon
&= \tfrac12\left(1_{\mathbb{C}} + \eta_\epsilon\right)
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}) \\
&= \tfrac12\left(1_{\mathbb{C}} + 1_{\mathbb{C}}\right)
&&(\because\ \eta_\epsilon = 1_{\mathbb{C}}) \\
&= \tfrac12\,1_{\mathbb{C}} + \tfrac12\,1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の左からの分配律}) \\
&= \tfrac12 + \tfrac12
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ (z \to \tfrac12)\ \text{を二つの項へ同時に}) \\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の四則と}\ \tfrac12 + \tfrac12 = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`\eta_\epsilon = -1_{\mathbb{C}}`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(+)}_\epsilon
&= \tfrac12\left(1_{\mathbb{C}} + \eta_\epsilon\right)
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}) \\
&= \tfrac12\left(1_{\mathbb{C}} + \left(-1_{\mathbb{C}}\right)\right)
&&(\because\ \eta_\epsilon = -1_{\mathbb{C}}) \\
&= \tfrac12\left(\left(-1_{\mathbb{C}}\right) + 1_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の交換律}) \\
&= \tfrac12\,0_{\mathbb{C}}
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to 1_{\mathbb{C}})) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \tfrac12))
\end{aligned}`),
      paragraph(["である。"]),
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
    title: { tex: String.raw`\mathrm{im}\,\hat{Q}_\epsilon \text{ の } \mathcal{F}^{(-)} \text{ の側の重み } \chi^{(-)}_\epsilon` },
    labels: ["def_minus_sector_weight_of_hat_Q"],
    lean: ["Ising2D.minusSectorWeight"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (1) の ",
        math(String.raw`\hat\eta_\epsilon \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        "（",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        "）を用いる。",
      ]),
      displayMath(String.raw`\chi^{(-)}_\epsilon := \tfrac12\left(1_{\mathbb{C}} - \hat\eta_\epsilon\right) \in \mathbb{C}`),
      paragraph([
        "と定める（",
        math(String.raw`\tfrac12`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像）。",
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
    title: { tex: String.raw`\chi^{(-)}_\epsilon \text{ の値は } \hat\eta_\epsilon = -1_{\mathbb{C}} \text{ なら } 1_{\mathbb{C}}\text{、} \hat\eta_\epsilon = 1_{\mathbb{C}} \text{ なら } 0_{\mathbb{C}}` },
    labels: ["minus_sector_weight_by_value_of_hat_eta"],
    lean: ["Ising2D.minus_sector_weight_by_value_of_hat_eta"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " とし、",
        ref("def_minus_sector_weight_of_hat_Q"),
        " の ",
        math(String.raw`\chi^{(-)}_\epsilon \in \mathbb{C}`),
        " と、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (1) の ",
        math(String.raw`\hat\eta_\epsilon \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " を用いる。このとき",
      ]),
      displayMath(String.raw`\chi^{(-)}_\epsilon =
\begin{cases}
  1_{\mathbb{C}} & (\hat\eta_\epsilon = -1_{\mathbb{C}}) \\
  0_{\mathbb{C}} & (\hat\eta_\epsilon = 1_{\mathbb{C}})
\end{cases}`),
      paragraph(["である。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`\tfrac12 \in \mathbb{C}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像とする。",
        math(String.raw`\hat\eta_\epsilon = -1_{\mathbb{C}}`),
        " なら",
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
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の左からの分配律}) \\
&= \tfrac12 + \tfrac12
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ (z \to \tfrac12)\ \text{を二つの項へ同時に}) \\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の四則と}\ \tfrac12 + \tfrac12 = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`\hat\eta_\epsilon = 1_{\mathbb{C}}`),
        " なら",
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
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の交換律}) \\
&= \tfrac12\,0_{\mathbb{C}}
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to 1_{\mathbb{C}})) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \tfrac12))
\end{aligned}`),
      paragraph(["である。"]),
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_epsilon_projectors"),
        " の ",
        math(String.raw`P^{(+)}`),
        "、",
        ref("check_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\check{Q}_\epsilon`),
        "、",
        ref("def_plus_sector_weight_of_check_Q"),
        " の ",
        math(String.raw`\chi^{(+)}_\epsilon`),
        " について、次が成り立つ。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad P^{(+)}\check{Q}_\epsilon = \check{Q}_\epsilon P^{(+)} = \chi^{(+)}_\epsilon\check{Q}_\epsilon \qquad \left(\epsilon \in \{0,1\}^{\check{\mathcal{M}}}\right)`)],
        [math(String.raw`\text{(2)}\quad P^{(+)} = \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\check{Q}_\epsilon`)],
      ]),
      paragraph([
        "和は ",
        ref("def_sum_over_binary_words"),
        "（",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}`),
        "）による。",
      ]),
    ],
    proof: [
      paragraph([
        "(1) ",
        ref("epsilon_anticommutes_with_check_Z_Y"),
        " (4) より ",
        math(String.raw`\varepsilon\check{Q}_\epsilon = \check{Q}_\epsilon\varepsilon`),
        "、",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (1) より ",
        math(String.raw`\varepsilon\check{Q}_\epsilon = \eta_\epsilon\check{Q}_\epsilon`),
        " なので、",
        ref("epsilon_projectors_on_epsilon_eigen_matrix"),
        " の仮定が ",
        math(String.raw`Q \to \check{Q}_\epsilon,\ \eta \to \eta_\epsilon`),
        " で成り立つ。左から掛けたもの。",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(+)}\check{Q}_\epsilon
&= \left(\tfrac12\left(1_{\mathbb{C}} + \eta_\epsilon\right)\right)\check{Q}_\epsilon
&&(\because\ \blkref{epsilon_projectors_on_epsilon_eigen_matrix}\ (Q \to \check{Q}_\epsilon,\ \eta \to \eta_\epsilon)) \\
&= \chi^{(+)}_\epsilon\check{Q}_\epsilon
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph(["右から掛けたもの。"]),
      displayMath(String.raw`\begin{aligned}
\check{Q}_\epsilonP^{(+)}
&= \left(\tfrac12\left(1_{\mathbb{C}} + \eta_\epsilon\right)\right)\check{Q}_\epsilon
&&(\because\ \blkref{epsilon_projectors_on_epsilon_eigen_matrix}\ (Q \to \check{Q}_\epsilon,\ \eta \to \eta_\epsilon)) \\
&= \chi^{(+)}_\epsilon\check{Q}_\epsilon
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph(["(2)"]),
      displayMath(String.raw`\begin{aligned}
P^{(+)}
&= P^{(+)}I
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を右辺から左辺へ}) \\
&= P^{(+)}\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}\check{Q}_\epsilon
&&(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(2) を右辺から左辺へ}) \\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} P^{(+)}\check{Q}_\epsilon
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to P^{(+)},\ X_\epsilon \to \check{Q}_\epsilon)) \\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\check{Q}_\epsilon
&&(\because\ \text{(1) を各項へ同時に})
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        "、",
        ref("hat_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon`),
        "、",
        ref("def_minus_sector_weight_of_hat_Q"),
        " の ",
        math(String.raw`\chi^{(-)}_\epsilon`),
        " について、次が成り立つ。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad P^{(-)}\hat{Q}_\epsilon = \hat{Q}_\epsilon P^{(-)} = \chi^{(-)}_\epsilon\hat{Q}_\epsilon \qquad \left(\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}\right)`)],
        [math(String.raw`\text{(2)}\quad P^{(-)} = \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\hat{Q}_\epsilon`)],
      ]),
      paragraph([
        "和は ",
        ref("def_sum_over_binary_words"),
        "（",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}`),
        "）による。",
      ]),
    ],
    proof: [
      paragraph([
        "(1) ",
        ref("epsilon_anticommutes_with_hat_Z_Y"),
        " (4) より ",
        math(String.raw`\varepsilon\hat{Q}_\epsilon = \hat{Q}_\epsilon\varepsilon`),
        "、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (1) より ",
        math(String.raw`\varepsilon\hat{Q}_\epsilon = \hat\eta_\epsilon\hat{Q}_\epsilon`),
        " なので、",
        ref("epsilon_minus_projector_on_epsilon_eigen_matrix"),
        " の仮定が ",
        math(String.raw`Q \to \hat{Q}_\epsilon,\ \eta \to \hat\eta_\epsilon`),
        " で成り立つ。左から掛けたもの。",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(-)}\hat{Q}_\epsilon
&= \left(\tfrac12\left(1_{\mathbb{C}} - \hat\eta_\epsilon\right)\right)\hat{Q}_\epsilon
&&(\because\ \blkref{epsilon_minus_projector_on_epsilon_eigen_matrix}\ (Q \to \hat{Q}_\epsilon,\ \eta \to \hat\eta_\epsilon)) \\
&= \chi^{(-)}_\epsilon\hat{Q}_\epsilon
&&(\because\ \blkref{def_minus_sector_weight_of_hat_Q}\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph(["右から掛けたもの。"]),
      displayMath(String.raw`\begin{aligned}
\hat{Q}_\epsilonP^{(-)}
&= \left(\tfrac12\left(1_{\mathbb{C}} - \hat\eta_\epsilon\right)\right)\hat{Q}_\epsilon
&&(\because\ \blkref{epsilon_minus_projector_on_epsilon_eigen_matrix}\ (Q \to \hat{Q}_\epsilon,\ \eta \to \hat\eta_\epsilon)) \\
&= \chi^{(-)}_\epsilon\hat{Q}_\epsilon
&&(\because\ \blkref{def_minus_sector_weight_of_hat_Q}\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph(["(2)"]),
      displayMath(String.raw`\begin{aligned}
P^{(-)}
&= P^{(-)}I
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を右辺から左辺へ}) \\
&= P^{(-)}\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\hat{Q}_\epsilon
&&(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(2) を右辺から左辺へ}) \\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} P^{(-)}\hat{Q}_\epsilon
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to P^{(-)},\ X_\epsilon \to \hat{Q}_\epsilon)) \\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\hat{Q}_\epsilon
&&(\because\ \text{(1) を各項へ同時に})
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " とする。",
        ref("plus_projector_as_weighted_sum_of_check_Q"),
        "・",
        ref("minus_projector_as_weighted_sum_of_hat_Q"),
        " の記号で、",
        ref("check_joint_eigenspace_decomposition"),
        "・",
        ref("hat_joint_eigenspace_decomposition"),
        " の同時固有空間の射影を用いると、",
      ]),
      displayMath(String.raw`I = \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\hat{Q}_\epsilon`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
I
&= P^{(+)} + P^{(-)}
&&(\because\ \blkref{epsilon_projectors_sum_to_identity}\ \text{を右辺から左辺へ}) \\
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " とする。",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W`),
        "、",
        ref("check_joint_eigenspace_decomposition"),
        " の固有射影 ",
        math(String.raw`\check{Q}_\epsilon`),
        "、",
        ref("eigenvalues_of_V_plus"),
        " の ",
        math(String.raw`\check\Lambda_\epsilon \in \mathbb{R}`),
        "、",
        ref("plus_projector_as_weighted_sum_of_check_Q"),
        " の記号で",
      ]),
      displayMath(String.raw`W\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right) = \left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)W = \left(\chi^{(+)}_\epsilon(\check\Lambda_\epsilon)_{\mathbb{C}}\right)\check{Q}_\epsilon`),
      paragraph([
        "が成り立つ（",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        "）。とくに ",
        math(String.raw`\chi^{(+)}_\epsilon = 1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`W\check{Q}_\epsilon = \check{Q}_\epsilon W = (\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`\chi := \chi^{(+)}_\epsilon`),
        "、",
        math(String.raw`\lambda := (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " と書く。左から掛けたもの。",
      ]),
      displayMath(String.raw`\begin{aligned}
W\left(\chi\check{Q}_\epsilon\right)
&= W\left(P^{(+)}\check{Q}_\epsilon\right)
&&(\because\ \blkref{plus_projector_as_weighted_sum_of_check_Q}\ \text{(1) を右辺から左辺へ}) \\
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
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(1) の}\ V^{(+)}\check{Q}_\epsilon = (\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon) \\
&= \left(\chi\lambda\right)\check{Q}_\epsilon
&&(\because\ \blkref{scalar_multiple_is_associative})
\end{aligned}`),
      paragraph([
        "右から掛けたもの。",
        ref("epsilon_commutes_with_W"),
        " より ",
        math(String.raw`\varepsilon W = W\varepsilon`),
        " なので、",
        ref("epsilon_projector_commutes_with_epsilon_commuting_matrix"),
        "（",
        math(String.raw`X \to W`),
        "）より ",
        math(String.raw`P^{(+)}W = WP^{(+)}`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\chi\check{Q}_\epsilon\right)W
&= \left(\check{Q}_\epsilon P^{(+)}\right)W
&&(\because\ \blkref{plus_projector_as_weighted_sum_of_check_Q}\ \text{(1) を右辺から左辺へ}) \\
&= \check{Q}_\epsilon\left(P^{(+)}W\right)
&&(\because\ \blkref{mat_mult_associative}) \\
&= \check{Q}_\epsilon\left(WP^{(+)}\right)
&&(\because\ P^{(+)}W = WP^{(+)}) \\
&= \check{Q}_\epsilon\left(V^{(+)}P^{(+)}\right)
&&(\because\ \blkref{symmetrized_transfer_matrix_on_sectors}) \\
&= \check{Q}_\epsilon\left(P^{(+)}V^{(+)}\right)
&&(\because\ \blkref{epsilon_projector_commutes_with_V_plus}\ \text{を右辺から左辺へ}) \\
&= \left(\check{Q}_\epsilon P^{(+)}\right)V^{(+)}
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\chi\check{Q}_\epsilon\right)V^{(+)}
&&(\because\ \blkref{plus_projector_as_weighted_sum_of_check_Q}\ \text{(1)}) \\
&= \chi\left(\check{Q}_\epsilon V^{(+)}\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to \chi,\ A \to \check{Q}_\epsilon,\ B \to V^{(+)})) \\
&= \chi\left(\lambda\check{Q}_\epsilon\right)
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(1) の}\ \check{Q}_\epsilon V^{(+)} = (\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon) \\
&= \left(\chi\lambda\right)\check{Q}_\epsilon
&&(\because\ \blkref{scalar_multiple_is_associative})
\end{aligned}`),
      paragraph([
        "とくにの部分は、",
        math(String.raw`\chi = 1_{\mathbb{C}}`),
        " を入れ、",
        ref("scalar_multiple_by_one"),
        " と ",
        math(String.raw`1_{\mathbb{C}}\lambda = \lambda`),
        "（",
        ref("complex_numbers_form_a_field"),
        "）による。",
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " とする。",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W`),
        "、",
        ref("hat_joint_eigenspace_decomposition"),
        " の固有射影 ",
        math(String.raw`\hat{Q}_\epsilon`),
        "、",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\hat\Lambda_\epsilon \in \mathbb{R}`),
        "、",
        ref("minus_projector_as_weighted_sum_of_hat_Q"),
        " の記号で",
      ]),
      displayMath(String.raw`W\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right) = \left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)W = \left(\chi^{(-)}_\epsilon(\hat\Lambda_\epsilon)_{\mathbb{C}}\right)\hat{Q}_\epsilon`),
      paragraph([
        "が成り立つ。とくに ",
        math(String.raw`\chi^{(-)}_\epsilon = 1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`W\hat{Q}_\epsilon = \hat{Q}_\epsilon W = (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`\chi := \chi^{(-)}_\epsilon`),
        "、",
        math(String.raw`\lambda := (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        " と書く。左から掛けたもの。",
      ]),
      displayMath(String.raw`\begin{aligned}
W\left(\chi\hat{Q}_\epsilon\right)
&= W\left(P^{(-)}\hat{Q}_\epsilon\right)
&&(\because\ \blkref{minus_projector_as_weighted_sum_of_hat_Q}\ \text{(1) を右辺から左辺へ}) \\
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
&&(\because\ \blkref{eigenvalues_of_V_minus}\ \text{の}\ V^{(-)}\hat{Q}_\epsilon = (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon) \\
&= \left(\chi\lambda\right)\hat{Q}_\epsilon
&&(\because\ \blkref{scalar_multiple_is_associative})
\end{aligned}`),
      paragraph([
        "右から掛けたもの。",
        ref("epsilon_commutes_with_W"),
        " より ",
        math(String.raw`\varepsilon W = W\varepsilon`),
        " なので、",
        ref("epsilon_minus_projector_commutes_with_epsilon_commuting_matrix"),
        "（",
        math(String.raw`X \to W`),
        "）より ",
        math(String.raw`P^{(-)}W = WP^{(-)}`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\chi\hat{Q}_\epsilon\right)W
&= \left(\hat{Q}_\epsilon P^{(-)}\right)W
&&(\because\ \blkref{minus_projector_as_weighted_sum_of_hat_Q}\ \text{(1) を右辺から左辺へ}) \\
&= \hat{Q}_\epsilon\left(P^{(-)}W\right)
&&(\because\ \blkref{mat_mult_associative}) \\
&= \hat{Q}_\epsilon\left(WP^{(-)}\right)
&&(\because\ P^{(-)}W = WP^{(-)}) \\
&= \hat{Q}_\epsilon\left(V^{(-)}P^{(-)}\right)
&&(\because\ \blkref{symmetrized_transfer_matrix_on_minus_sector}) \\
&= \hat{Q}_\epsilon\left(P^{(-)}V^{(-)}\right)
&&(\because\ \blkref{epsilon_minus_projector_commutes_with_V_minus}\ \text{を右辺から左辺へ}) \\
&= \left(\hat{Q}_\epsilon P^{(-)}\right)V^{(-)}
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\chi\hat{Q}_\epsilon\right)V^{(-)}
&&(\because\ \blkref{minus_projector_as_weighted_sum_of_hat_Q}\ \text{(1)}) \\
&= \chi\left(\hat{Q}_\epsilon V^{(-)}\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to \chi,\ A \to \hat{Q}_\epsilon,\ B \to V^{(-)})) \\
&= \chi\left(\lambda\hat{Q}_\epsilon\right)
&&(\because\ \blkref{eigenvalues_of_V_minus}\ \text{の}\ \hat{Q}_\epsilon V^{(-)} = (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon) \\
&= \left(\chi\lambda\right)\hat{Q}_\epsilon
&&(\because\ \blkref{scalar_multiple_is_associative})
\end{aligned}`),
      paragraph([
        "とくにの部分は、",
        math(String.raw`\chi = 1_{\mathbb{C}}`),
        " を入れ、",
        ref("scalar_multiple_by_one"),
        " と ",
        math(String.raw`1_{\mathbb{C}}\lambda = \lambda`),
        "（",
        ref("complex_numbers_form_a_field"),
        "）による。",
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
    id: "full_spectrum_claim_W_as_weighted_sum_of_joint_eigenprojectors",
    kind: "claim",
    title: { tex: String.raw`W = \sum_\epsilon \chi^{(+)}_\epsilon\check\Lambda_\epsilon\check{Q}_\epsilon + \sum_\epsilon \chi^{(-)}_\epsilon\hat\Lambda_\epsilon\hat{Q}_\epsilon` },
    labels: ["W_as_weighted_sum_of_joint_eigenprojectors"],
    lean: ["Ising2D.W_as_weighted_sum_of_joint_eigenprojectors"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("W_on_weighted_check_Q"),
        "・",
        ref("W_on_weighted_hat_Q"),
        "、",
        ref("check_joint_eigenspace_decomposition"),
        "・",
        ref("hat_joint_eigenspace_decomposition"),
        " の固有射影の記号で",
      ]),
      displayMath(String.raw`W = \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \left(\chi^{(+)}_\epsilon(\check\Lambda_\epsilon)_{\mathbb{C}}\right)\check{Q}_\epsilon + \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\chi^{(-)}_\epsilon(\hat\Lambda_\epsilon)_{\mathbb{C}}\right)\hat{Q}_\epsilon`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
W
&= WI
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を右辺から左辺へ}) \\
&= W\Bigl(\sum_{\epsilon} \chi^{(+)}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon} \chi^{(-)}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{identity_as_weighted_sum_of_joint_eigenprojectors}) \\
&= W\sum_{\epsilon} \chi^{(+)}_\epsilon\check{Q}_\epsilon + W\sum_{\epsilon} \chi^{(-)}_\epsilon\hat{Q}_\epsilon
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \sum_{\epsilon} W\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon} W\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to W)\ \text{を二つの和へ同時に}) \\
&= \sum_{\epsilon} \left(\chi^{(+)}_\epsilon(\check\Lambda_\epsilon)_{\mathbb{C}}\right)\check{Q}_\epsilon + \sum_{\epsilon} W\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \blkref{W_on_weighted_check_Q}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon} \left(\chi^{(+)}_\epsilon(\check\Lambda_\epsilon)_{\mathbb{C}}\right)\check{Q}_\epsilon + \sum_{\epsilon} \left(\chi^{(-)}_\epsilon(\hat\Lambda_\epsilon)_{\mathbb{C}}\right)\hat{Q}_\epsilon
&&(\because\ \blkref{W_on_weighted_hat_Q}\ \text{を各項へ同時に})
\end{aligned}`),
      paragraph([
        "（第一の和は ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        "、第二の和は ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " にわたる。）",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 数値検証: sagemath/check/W_as_weighted_sum_of_joint_eigenprojectors/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_count_of_plus_sector_weights",
    kind: "claim",
    title: { tex: String.raw`\sum_\epsilon \chi^{(+)}_\epsilon = 2^{M_{\mathrm{col}}-1}` },
    labels: ["count_of_plus_sector_weights"],
    lean: ["Ising2D.count_of_plus_sector_weights", "Ising2D.count_of_plus_sector_weights_values"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_plus_sector_weight_of_check_Q"),
        " の ",
        math(String.raw`\chi^{(+)}_\epsilon`),
        " について",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon = \left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}}`),
      paragraph([
        "が成り立つ。左辺の和は ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        "、右辺は ",
        ref("def_power_of_real_number"),
        " の冪を ",
        ref("inclusion_rr_to_cc"),
        " で写したものである。",
        math(String.raw`\chi^{(+)}_\epsilon`),
        " は ",
        ref("plus_sector_weight_by_value_of_eta"),
        " により ",
        math(String.raw`0_{\mathbb{C}}`),
        " か ",
        math(String.raw`1_{\mathbb{C}}`),
        " なので、",
        math(String.raw`\chi^{(+)}_\epsilon = 1_{\mathbb{C}}`),
        " を満たす ",
        math(String.raw`\epsilon`),
        " がちょうど ",
        math(String.raw`2^{M_{\mathrm{col}}-1}`),
        " 個あることを言っている。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`M := M_{\mathrm{col}}`),
        " と書く。",
        ref("def_check_index_set"),
        " により ",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{M}`),
        " で、",
        math(String.raw`M - 1 \in \mathbb{Z}_{\geq 1}`),
        " である。準備。",
        math(String.raw`\epsilon' \in \{0,1\}^{M-1}`),
        " について、",
        ref("def_sum_over_binary_words"),
        " の ",
        math(String.raw`(\epsilon', e)`),
        " の置き方から ",
        math(String.raw`(\epsilon',0)[M\to1] = (\epsilon',1)`),
        "（",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (2) の記号）なので、同 (2)（",
        math(String.raw`\epsilon \to (\epsilon',0),\ \mu \to M`),
        "）より ",
        math(String.raw`\eta_{(\epsilon',1)} = -\eta_{(\epsilon',0)}`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(+)}_{(\epsilon',1)} + \chi^{(+)}_{(\epsilon',0)}
&= \tfrac12\left(1_{\mathbb{C}} + \eta_{(\epsilon',1)}\right) + \tfrac12\left(1_{\mathbb{C}} + \eta_{(\epsilon',0)}\right)
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}) \\
&= \tfrac12\left(1_{\mathbb{C}} - \eta_{(\epsilon',0)}\right) + \tfrac12\left(1_{\mathbb{C}} + \eta_{(\epsilon',0)}\right)
&&(\because\ \eta_{(\epsilon',1)} = -\eta_{(\epsilon',0)}) \\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の四則と}\ \tfrac12 + \tfrac12 = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph(["これを使う。"]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{M}} \chi^{(+)}_\epsilon
&= \sum_{\epsilon' \in \{0,1\}^{M-1}} \left(\chi^{(+)}_{(\epsilon',1)} + \chi^{(+)}_{(\epsilon',0)}\right)
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{の}\ r+1\ \text{の場合}\ (r \to M-1)) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}} 1_{\mathbb{C}}
&&(\because\ \text{準備の鎖を各項へ同時に}) \\
&= \Bigl(\sum_{\epsilon' \in \{0,1\}^{M-1}} 1\Bigr)_{\mathbb{C}}
&&(\because\ 1_{\mathbb{C}} = (1)_{\mathbb{C}}\ \text{と}\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M-1,\ x_{\epsilon'} \to 1)) \\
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_minus_sector_weight_of_hat_Q"),
        " の ",
        math(String.raw`\chi^{(-)}_\epsilon`),
        " について",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon = \left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}}`),
      paragraph([
        "が成り立つ。右辺は実数の冪の複素数への像である。臨界点 ",
        math(String.raw`e(0) = 0`),
        " でも成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`M := M_{\mathrm{col}}`),
        " と書く。",
        ref("def_hat_index_set"),
        " により ",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M}`),
        " である。準備。",
        math(String.raw`\epsilon' \in \{0,1\}^{M-1}`),
        " について ",
        math(String.raw`(\epsilon',0)[M\to1] = (\epsilon',1)`),
        " なので、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (2)（",
        math(String.raw`\epsilon \to (\epsilon',0),\ \mu \to M`),
        "）より ",
        math(String.raw`\hat\eta_{(\epsilon',1)} = -\hat\eta_{(\epsilon',0)}`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(-)}_{(\epsilon',1)} + \chi^{(-)}_{(\epsilon',0)}
&= \tfrac12\left(1_{\mathbb{C}} - \hat\eta_{(\epsilon',1)}\right) + \tfrac12\left(1_{\mathbb{C}} - \hat\eta_{(\epsilon',0)}\right)
&&(\because\ \blkref{def_minus_sector_weight_of_hat_Q}) \\
&= \tfrac12\left(1_{\mathbb{C}} + \hat\eta_{(\epsilon',0)}\right) + \tfrac12\left(1_{\mathbb{C}} - \hat\eta_{(\epsilon',0)}\right)
&&(\because\ \hat\eta_{(\epsilon',1)} = -\hat\eta_{(\epsilon',0)}) \\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の四則と}\ \tfrac12 + \tfrac12 = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph(["これを使う。"]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{M}} \chi^{(-)}_\epsilon
&= \sum_{\epsilon' \in \{0,1\}^{M-1}} \left(\chi^{(-)}_{(\epsilon',1)} + \chi^{(-)}_{(\epsilon',0)}\right)
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{の}\ r+1\ \text{の場合}\ (r \to M-1)) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}} 1_{\mathbb{C}}
&&(\because\ \text{準備の鎖を各項へ同時に}) \\
&= \Bigl(\sum_{\epsilon' \in \{0,1\}^{M-1}} 1\Bigr)_{\mathbb{C}}
&&(\because\ 1_{\mathbb{C}} = (1)_{\mathbb{C}}\ \text{と}\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M-1,\ x_{\epsilon'} \to 1)) \\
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
    id: "full_spectrum_claim_explicit_values_of_sector_weights",
    kind: "claim",
    title: { tex: String.raw`\chi^{(\pm)}_\epsilon \text{ の値（選択則の言い直し）}` },
    labels: ["explicit_values_of_sector_weights"],
    lean: ["Ising2D.explicit_plus_sector_weight_values", "Ising2D.explicit_minus_sector_weight_values_off_critical", "Ising2D.explicit_minus_sector_weight_values_at_critical"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_plus_sector_weight_of_check_Q"),
        " の ",
        math(String.raw`\chi^{(+)}_\epsilon`),
        "、",
        ref("check_joint_eigenspace_decomposition"),
        " の固有射影 ",
        math(String.raw`\check{Q}_\epsilon`),
        "、",
        ref("def_minus_sector_weight_of_hat_Q"),
        " の ",
        math(String.raw`\chi^{(-)}_\epsilon`),
        "、",
        ref("epsilon_eigenvalue_on_check_Q"),
        " の ",
        math(String.raw`|\epsilon|`),
        "（",
        math(String.raw`\epsilon_\mu = 1`),
        " の個数）、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        "、",
        ref("selection_rule_of_V_minus_at_critical_point"),
        " の ",
        math(String.raw`\hat\Lambda_\epsilon`),
        " について次が成り立つ。冪 ",
        math(String.raw`(-1)^{M_{\mathrm{col}}-|\epsilon|}`),
        " は ",
        ref("def_power_of_complex_number"),
        " の ",
        math(String.raw`\mathbb{C}`),
        " の冪である。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \chi^{(+)}_\epsilon = 1_{\mathbb{C}} \iff (-1)^{M_{\mathrm{col}}-|\epsilon|} = 1_{\mathbb{C}}`),
          "、それ以外の ",
          math(String.raw`\epsilon`),
          " では ",
          math(String.raw`\chi^{(+)}_\epsilon = 0_{\mathbb{C}}`),
          "（",
          math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
          "。全ての ",
          math(String.raw`K_1, K_2`),
          " で）。",
        ],
        [
          math(String.raw`\text{(2)}\quad e(0) \neq 0`),
          " なら ",
          math(String.raw`\chi^{(-)}_\epsilon = 1_{\mathbb{C}} \iff (-1)^{M_{\mathrm{col}}-|\epsilon|} = -1_{\mathbb{C}}`),
          "、それ以外の ",
          math(String.raw`\epsilon`),
          " では ",
          math(String.raw`\chi^{(-)}_\epsilon = 0_{\mathbb{C}}`),
          "（",
          math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
          "）。",
        ],
        [
          math(String.raw`\text{(3)}\quad e(0) = 0`),
          " なら、",
          math(String.raw`\epsilon_{M_{\mathrm{col}}} = 0`),
          " を満たす ",
          math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
          " と ",
          math(String.raw`\epsilon^\sharp := \epsilon[M_{\mathrm{col}}\to1]`),
          " について、",
          math(String.raw`\chi^{(-)}_\epsilon`),
          " と ",
          math(String.raw`\chi^{(-)}_{\epsilon^\sharp}`),
          " のちょうど一方が ",
          math(String.raw`1_{\mathbb{C}}`),
          " で他方が ",
          math(String.raw`0_{\mathbb{C}}`),
          " であり、",
          math(String.raw`\hat\Lambda_{\epsilon^\sharp} = \hat\Lambda_\epsilon`),
          " である。",
        ],
      ]),
      paragraph([
        "すなわち、",
        math(String.raw`\mathcal{F}^{(+)}`),
        " の側で重み ",
        math(String.raw`1`),
        " を持つのは ",
        math(String.raw`\epsilon_\mu = 0`),
        " の個数が偶数の ",
        math(String.raw`\epsilon`),
        "、",
        math(String.raw`e(0) \neq 0`),
        " での ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " の側で重み ",
        math(String.raw`1`),
        " を持つのは奇数の ",
        math(String.raw`\epsilon`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        "(1) ",
        ref("max_eigenvector_in_even_sector"),
        " (2) より ",
        math(String.raw`\eta_\epsilon = (-1)^{M_{\mathrm{col}}-|\epsilon|}`),
        " なので、",
        ref("plus_sector_weight_by_value_of_eta"),
        " の値の場合分け（",
        math(String.raw`\eta_\epsilon = 1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`1_{\mathbb{C}}`),
        "、",
        math(String.raw`\eta_\epsilon = -1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`0_{\mathbb{C}}`),
        "）に入れる。",
      ]),
      paragraph([
        "(2) ",
        math(String.raw`e(0) \neq 0`),
        " なので、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " により ",
        math(String.raw`\hat\eta_\epsilon \in \{1_{\mathbb{C}},-1_{\mathbb{C}}\}`),
        " であり、",
        ref("selection_rule_of_V_minus_off_critical_point"),
        " (2) より ",
        math(String.raw`\hat\eta_\epsilon = (-1)^{M_{\mathrm{col}}-|\epsilon|}`),
        " であり、",
        ref("minus_sector_weight_by_value_of_hat_eta"),
        " の値の場合分け（",
        math(String.raw`\hat\eta_\epsilon = -1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`1_{\mathbb{C}}`),
        "、",
        math(String.raw`\hat\eta_\epsilon = 1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`0_{\mathbb{C}}`),
        "）に入れる。",
      ]),
      paragraph([
        "(3) ",
        ref("selection_rule_of_V_minus_at_critical_point"),
        " (2) より ",
        math(String.raw`\hat\eta_{\epsilon^\sharp} = -\hat\eta_\epsilon`),
        " である。",
        math(String.raw`\hat\eta_\epsilon = 1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`\hat\eta_{\epsilon^\sharp} = -1_{\mathbb{C}}`),
        " で、",
        ref("minus_sector_weight_by_value_of_hat_eta"),
        " の値の場合分けより ",
        math(String.raw`\chi^{(-)}_\epsilon = 0_{\mathbb{C}}`),
        "、",
        math(String.raw`\chi^{(-)}_{\epsilon^\sharp} = 1_{\mathbb{C}}`),
        "。",
        math(String.raw`\hat\eta_\epsilon = -1_{\mathbb{C}}`),
        " なら逆に ",
        math(String.raw`\chi^{(-)}_\epsilon = 1_{\mathbb{C}}`),
        "、",
        math(String.raw`\chi^{(-)}_{\epsilon^\sharp} = 0_{\mathbb{C}}`),
        "。",
        math(String.raw`\hat\Lambda_{\epsilon^\sharp} = \hat\Lambda_\epsilon`),
        " は同 (1) である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: max_eigenvector_in_even_sector (2)、selection_rule_of_V_minus_off_critical_point (2)、selection_rule_of_V_minus_at_critical_point を、重み χ^{(±)}_ϵ の言葉で言い直した。数値検証: sagemath/check/explicit_values_of_sector_weights/。",
        "2026-12-10（根拠の付け替え）: 重みの値の場合分けの根拠を、重みの定義から、定義から独立させた主張 plus_sector_weight_by_value_of_eta・minus_sector_weight_by_value_of_hat_eta に替えた。主張と証明の筋は変えていない。",
      ],
    },
  },
  {
    id: "full_spectrum_definition_indicator_of_complex_value",
    kind: "definition",
    title: { tex: String.raw`\text{値 } \lambda \text{ の指示関数 } \delta_\lambda` },
    labels: ["def_indicator_of_complex_value"],
    lean: ["Ising2D.indicatorComplexValue"],
    statement: [
      paragraph([
        math(String.raw`\lambda, z \in \mathbb{C}`),
        " について、",
        math(String.raw`z = \lambda`),
        " なら ",
        math(String.raw`\delta_\lambda(z) := 1_{\mathbb{C}}`),
        "、",
        math(String.raw`z \neq \lambda`),
        " なら ",
        math(String.raw`\delta_\lambda(z) := 0_{\mathbb{C}}`),
        " と定める（",
        math(String.raw`1_{\mathbb{C}}`),
        "・",
        math(String.raw`0_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記）。",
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
    title: { tex: String.raw`W \text{ の固有値 } \lambda \text{ への射影 } \Pi_\lambda` },
    labels: ["def_eigenprojector_of_W_by_sector_weights"],
    lean: ["Ising2D.eigenprojectorOfW"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("check_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\check{Q}_\epsilon`),
        "、",
        ref("eigenvalues_of_V_plus"),
        " の ",
        math(String.raw`\check\Lambda_\epsilon \in \mathbb{R}`),
        "、",
        ref("hat_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon`),
        "、",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\hat\Lambda_\epsilon \in \mathbb{R}`),
        "、",
        ref("def_plus_sector_weight_of_check_Q"),
        "・",
        ref("def_minus_sector_weight_of_hat_Q"),
        " の重み ",
        math(String.raw`\chi^{(\pm)}_\epsilon`),
        "、",
        ref("def_indicator_of_complex_value"),
        " の ",
        math(String.raw`\delta_\lambda`),
        " を用いる。",
        math(String.raw`\lambda \in \mathbb{C}`),
        " について",
      ]),
      displayMath(String.raw`\Pi_\lambda := \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \left(\chi^{(+)}_\epsilon\,\delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr)\right)\check{Q}_\epsilon
+ \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\chi^{(-)}_\epsilon\,\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr)\right)\hat{Q}_\epsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
      paragraph([
        "と定める（和は ",
        ref("def_sum_over_binary_words"),
        "、",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        "）。",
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
    title: { tex: String.raw`W \text{ の固有値 } \lambda \text{ の重複度 } m_\lambda` },
    labels: ["def_multiplicity_of_W_eigenvalue_by_sector_weights"],
    lean: ["Ising2D.multiplicityOfWEigenvalueBySectorWeights"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_eigenprojector_of_W_by_sector_weights"),
        " の記号を用いる。",
        math(String.raw`\lambda \in \mathbb{C}`),
        " について",
      ]),
      displayMath(String.raw`m_\lambda := \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\,\delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr)
+ \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\,\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr) \in \mathbb{C}`),
      paragraph([
        "と定める（和は ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        "）。",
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
    id: "full_spectrum_claim_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one",
    kind: "claim",
    title: { tex: String.raw`m_\lambda \text{ の } \mathcal{F}^{(+)} \text{ の側の各項は } 0_{\mathbb{C}} \text{ か } 1_{\mathbb{C}}` },
    labels: ["terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one"],
    lean: ["Ising2D.terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " とし、",
        ref("def_multiplicity_of_W_eigenvalue_by_sector_weights"),
        " の記号を用いる。全ての ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " で ",
        math(String.raw`\chi^{(+)}_\epsilon\,\delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr) \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " とする。",
        ref("plus_sector_weight_by_value_of_eta"),
        " と ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " の ",
        math(String.raw`\eta_\epsilon \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " より ",
        math(String.raw`\chi^{(+)}_\epsilon \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        "、",
        ref("def_indicator_of_complex_value"),
        " より ",
        math(String.raw`\delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr) \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " である。",
        math(String.raw`a, b \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " の積は四つの場合で",
      ]),
      displayMath(String.raw`\begin{aligned}
0_{\mathbb{C}}\,0_{\mathbb{C}} &= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 0_{\mathbb{C}})) \\
0_{\mathbb{C}}\,1_{\mathbb{C}} &= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 1_{\mathbb{C}})) \\
1_{\mathbb{C}}\,0_{\mathbb{C}} &= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z \to 1_{\mathbb{C}})) \\
1_{\mathbb{C}}\,1_{\mathbb{C}} &= 1_{\mathbb{C}}
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ (z \to 1_{\mathbb{C}}))
\end{aligned}`),
      paragraph([
        "となり、どれも ",
        math(String.raw`\{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " に入る。",
        math(String.raw`a \to \chi^{(+)}_\epsilon,\ b \to \delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr)`),
        " として、",
        math(String.raw`\chi^{(+)}_\epsilon\,\delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr) \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: def_multiplicity_of_W_eigenvalue_by_sector_weights の定義の中に置いていた「各項は 0_ℂ か 1_ℂ なので個数である」を、explicit_values_of_sector_weights と def_indicator_of_complex_value を引く主張として独立させた。数値検証: sagemath/check/terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one/。",
        "2026-12-10（1 ブロック 1 主張）: 主張にあった三つの主張を割り、このブロックには F^{(+)} の側の項が 0_ℂ か 1_ℂ であることだけを残した。F^{(−)} の側の項は minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one、m_λ が重み 1 で固有値が λ に等しい項の数だけ 1_ℂ を足した和であることは multiplicity_of_W_eigenvalue_is_sum_of_matching_ones へ移した。χ^{(+)}_ϵ ∈ {0_ℂ, 1_ℂ} の根拠を explicit_values_of_sector_weights (1) から plus_sector_weight_by_value_of_eta に替えた。",
        "2026-12-10（根拠の揃え）: 積の表の 1_ℂ1_ℂ = 1_ℂ の根拠を、complex_numbers_form_a_field の積の単位元から、同じ章のほかの行と同じ complex_one_is_multiplicative_identity に替えた。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one",
    kind: "claim",
    title: { tex: String.raw`m_\lambda \text{ の } \mathcal{F}^{(-)} \text{ の側の各項は } 0_{\mathbb{C}} \text{ か } 1_{\mathbb{C}}` },
    labels: ["minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one"],
    lean: ["Ising2D.minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " とし、",
        ref("def_multiplicity_of_W_eigenvalue_by_sector_weights"),
        " の記号を用いる。全ての ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " で ",
        math(String.raw`\chi^{(-)}_\epsilon\,\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr) \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " とする。",
        ref("minus_sector_weight_by_value_of_hat_eta"),
        " と ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " の ",
        math(String.raw`\hat\eta_\epsilon \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " より ",
        math(String.raw`\chi^{(-)}_\epsilon \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        "、",
        ref("def_indicator_of_complex_value"),
        " より ",
        math(String.raw`\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr) \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " である。",
        math(String.raw`a, b \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " の積は四つの場合で",
      ]),
      displayMath(String.raw`\begin{aligned}
0_{\mathbb{C}}\,0_{\mathbb{C}} &= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 0_{\mathbb{C}})) \\
0_{\mathbb{C}}\,1_{\mathbb{C}} &= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 1_{\mathbb{C}})) \\
1_{\mathbb{C}}\,0_{\mathbb{C}} &= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z \to 1_{\mathbb{C}})) \\
1_{\mathbb{C}}\,1_{\mathbb{C}} &= 1_{\mathbb{C}}
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ (z \to 1_{\mathbb{C}}))
\end{aligned}`),
      paragraph([
        "となり、どれも ",
        math(String.raw`\{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " に入る。",
        math(String.raw`a \to \chi^{(-)}_\epsilon,\ b \to \delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr)`),
        " として、",
        math(String.raw`\chi^{(-)}_\epsilon\,\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr) \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10（1 ブロック 1 主張）: terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one にあった F^{(−)} の側の項の主張を独立させた。χ^{(−)}_ϵ ∈ {0_ℂ, 1_ℂ} の根拠を、explicit_values_of_sector_weights (2)・(3) の e(0) による場合分けから、η̂_ϵ ∈ {1_ℂ, −1_ℂ} だけを使う minus_sector_weight_by_value_of_hat_eta に替えた。数値検証: sagemath/check/minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one/。",
        "2026-12-10（根拠の揃え）: 積の表の 1_ℂ1_ℂ = 1_ℂ の根拠を、complex_numbers_form_a_field の積の単位元から、同じ章のほかの行と同じ complex_one_is_multiplicative_identity に替えた。",
      ],
    },
  },
  {
    id: "full_spectrum_definition_plus_matching_indicator_of_W_eigenvalue",
    kind: "definition",
    title: { tex: String.raw`\check{c}^{\lambda}_\epsilon` },
    labels: ["def_plus_matching_indicator_of_W_eigenvalue"],
    lean: ["Ising2D.plusMatchingIndicatorOfWEigenvalue"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " とし、",
        ref("def_multiplicity_of_W_eigenvalue_by_sector_weights"),
        " の記号を用いる。",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " について、",
        math(String.raw`\check{c}^{\lambda}_\epsilon \in \mathbb{C}`),
        " を",
      ]),
      displayMath(String.raw`\check{c}^{\lambda}_\epsilon :=
\begin{cases}
  1_{\mathbb{C}} & \bigl(\chi^{(+)}_\epsilon = 1_{\mathbb{C}}\ \text{かつ}\ (\check\Lambda_\epsilon)_{\mathbb{C}} = \lambda\bigr) \\
  0_{\mathbb{C}} & (\text{それ以外})
\end{cases}`),
      paragraph(["で定める。"]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10（1 ブロック 1 主張）: multiplicity_of_W_eigenvalue_is_sum_of_matching_ones の主張文で「とおく」形で定めていた č^λ_ϵ・ĉ^λ_ϵ を、側ごとの定義のブロックとして分けた。",
      ],
    },
  },
  {
    id: "full_spectrum_definition_minus_matching_indicator_of_W_eigenvalue",
    kind: "definition",
    title: { tex: String.raw`\hat{c}^{\lambda}_\epsilon` },
    labels: ["def_minus_matching_indicator_of_W_eigenvalue"],
    lean: ["Ising2D.minusMatchingIndicatorOfWEigenvalue"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " とし、",
        ref("def_multiplicity_of_W_eigenvalue_by_sector_weights"),
        " の記号を用いる。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " について、",
        math(String.raw`\hat{c}^{\lambda}_\epsilon \in \mathbb{C}`),
        " を",
      ]),
      displayMath(String.raw`\hat{c}^{\lambda}_\epsilon :=
\begin{cases}
  1_{\mathbb{C}} & \bigl(\chi^{(-)}_\epsilon = 1_{\mathbb{C}}\ \text{かつ}\ (\hat\Lambda_\epsilon)_{\mathbb{C}} = \lambda\bigr) \\
  0_{\mathbb{C}} & (\text{それ以外})
\end{cases}`),
      paragraph(["で定める。"]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10（1 ブロック 1 主張）: multiplicity_of_W_eigenvalue_is_sum_of_matching_ones の主張文で「とおく」形で定めていた č^λ_ϵ・ĉ^λ_ϵ を、側ごとの定義のブロックとして分けた。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_multiplicity_of_W_eigenvalue_is_sum_of_matching_ones",
    kind: "claim",
    title: { tex: String.raw`m_\lambda \text{ は重み } 1_{\mathbb{C}} \text{ で固有値が } \lambda \text{ に等しい項だけ } 1_{\mathbb{C}} \text{ を足した和}` },
    labels: ["multiplicity_of_W_eigenvalue_is_sum_of_matching_ones"],
    lean: ["Ising2D.multiplicity_of_W_eigenvalue_is_sum_of_matching_ones"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " とし、",
        ref("def_multiplicity_of_W_eigenvalue_by_sector_weights"),
        "、",
        ref("def_plus_matching_indicator_of_W_eigenvalue"),
        "、",
        ref("def_minus_matching_indicator_of_W_eigenvalue"),
        " の記号を用いる。このとき",
      ]),
      displayMath(String.raw`m_\lambda = \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \check{c}^{\lambda}_\epsilon + \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat{c}^{\lambda}_\epsilon`),
      paragraph([
        "が成り立つ（和は ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        "）。すなわち ",
        math(String.raw`m_\lambda`),
        " は、重みが ",
        math(String.raw`1_{\mathbb{C}}`),
        " で固有値が ",
        math(String.raw`\lambda`),
        " に等しい項の数だけ ",
        math(String.raw`1_{\mathbb{C}}`),
        " を足し、ほかの項では ",
        math(String.raw`0_{\mathbb{C}}`),
        " を足した ",
        math(String.raw`\mathbb{C}`),
        " の元である。",
      ]),
    ],
    proof: [
      paragraph([
        "準備（重みと固有値の一致の判定）。",
        math(String.raw`\chi \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        "、",
        math(String.raw`\mu \in \mathbb{C}`),
        " について、",
        math(String.raw`\chi = 1_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\mu = \lambda`),
        " なら ",
        math(String.raw`c := 1_{\mathbb{C}}`),
        "、それ以外なら ",
        math(String.raw`c := 0_{\mathbb{C}}`),
        " とおくと、",
        math(String.raw`\chi\,\delta_\lambda(\mu) = c`),
        " である。",
        math(String.raw`\chi = 1_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\mu = \lambda`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi\,\delta_\lambda(\mu)
&= 1_{\mathbb{C}}\,\delta_\lambda(\mu)
&&(\because\ \chi = 1_{\mathbb{C}}) \\
&= 1_{\mathbb{C}}\,1_{\mathbb{C}}
&&(\because\ \blkref{def_indicator_of_complex_value}\ (z \to \mu)\ \text{と}\ \mu = \lambda) \\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ (z \to 1_{\mathbb{C}})) \\
&= c
&&(\because\ c\ \text{の定め方})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\chi \neq 1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`\chi \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " より ",
        math(String.raw`\chi = 0_{\mathbb{C}}`),
        " で",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi\,\delta_\lambda(\mu)
&= 0_{\mathbb{C}}\,\delta_\lambda(\mu)
&&(\because\ \chi = 0_{\mathbb{C}}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z \to \delta_\lambda(\mu))) \\
&= c
&&(\because\ c\ \text{の定め方。}\chi \neq 1_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\chi = 1_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\mu \neq \lambda`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi\,\delta_\lambda(\mu)
&= \chi\,0_{\mathbb{C}}
&&(\because\ \blkref{def_indicator_of_complex_value}\ (z \to \mu)\ \text{と}\ \mu \neq \lambda) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \chi)) \\
&= c
&&(\because\ c\ \text{の定め方。}\mu \neq \lambda)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " では、",
        ref("plus_sector_weight_by_value_of_eta"),
        " と ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " の ",
        math(String.raw`\eta_\epsilon \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " より ",
        math(String.raw`\chi^{(+)}_\epsilon \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " なので、準備（重みと固有値の一致の判定）（",
        math(String.raw`\chi \to \chi^{(+)}_\epsilon,\ \mu \to (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        "。このとき ",
        ref("def_plus_matching_indicator_of_W_eigenvalue"),
        " より ",
        math(String.raw`c = \check{c}^{\lambda}_\epsilon`),
        "）より ",
        math(String.raw`\chi^{(+)}_\epsilon\,\delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr) = \check{c}^{\lambda}_\epsilon`),
        " である。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " では、",
        ref("minus_sector_weight_by_value_of_hat_eta"),
        " と ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " の ",
        math(String.raw`\hat\eta_\epsilon \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " より ",
        math(String.raw`\chi^{(-)}_\epsilon \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " なので、準備（重みと固有値の一致の判定）（",
        math(String.raw`\chi \to \chi^{(-)}_\epsilon,\ \mu \to (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        "。このとき ",
        ref("def_minus_matching_indicator_of_W_eigenvalue"),
        " より ",
        math(String.raw`c = \hat{c}^{\lambda}_\epsilon`),
        "）より ",
        math(String.raw`\chi^{(-)}_\epsilon\,\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr) = \hat{c}^{\lambda}_\epsilon`),
        " である。これらを使う。",
      ]),
      displayMath(String.raw`\begin{aligned}
m_\lambda
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\,\delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr)
+ \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\,\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr)
&&(\because\ \blkref{def_multiplicity_of_W_eigenvalue_by_sector_weights}) \\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \check{c}^{\lambda}_\epsilon
+ \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\,\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr)
&&(\because\ \text{直前の}\ \chi^{(+)}_\epsilon\,\delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr) = \check{c}^{\lambda}_\epsilon\ \text{を第 1 の和の各項へ同時に}) \\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \check{c}^{\lambda}_\epsilon
+ \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat{c}^{\lambda}_\epsilon
&&(\because\ \text{直前の}\ \chi^{(-)}_\epsilon\,\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr) = \hat{c}^{\lambda}_\epsilon\ \text{を第 2 の和の各項へ同時に})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10（1 ブロック 1 主張）: terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one の主張の末尾にあった「m_λ は重みが 1 で固有値が λ に等しい項の個数（の ℂ への像）」を独立させた。本文に「個数」の定義が無いので、各項が 1_ℂ か 0_ℂ になる条件を c^λ_ϵ として書き、m_λ をその ℂ の元の和として述べた。数値検証: sagemath/check/multiplicity_of_W_eigenvalue_is_sum_of_matching_ones/。",
        "2026-12-10（書式の直し）: 主張文で定めていた č^λ_ϵ・ĉ^λ_ϵ を定義 def_plus_matching_indicator_of_W_eigenvalue・def_minus_matching_indicator_of_W_eigenvalue へ分け、証明の局所見出し「準備 (R1)」を「準備（重みと固有値の一致の判定）」と名前で呼ぶ形にした。",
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " とし、",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        ref("def_eigenprojector_of_W_by_sector_weights"),
        " の ",
        math(String.raw`\Pi_\lambda`),
        " を用いる。このとき",
      ]),
      displayMath(String.raw`W\Pi_\lambda = \lambda\Pi_\lambda`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "、",
        math(String.raw`\check\lambda_\epsilon := (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        "、",
        math(String.raw`\hat\lambda_\epsilon := (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        "、",
        math(String.raw`\check{c}_\epsilon := \chi^{(+)}_\epsilon\,\delta_\lambda(\check\lambda_\epsilon)`),
        "、",
        math(String.raw`\hat{c}_\epsilon := \chi^{(-)}_\epsilon\,\delta_\lambda(\hat\lambda_\epsilon)`),
        " と書き、和の添字の範囲（",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}}`),
        "・",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}}`),
        "）は省く。",
      ]),
      paragraph([
        "準備 (P1)。",
        math(String.raw`z \in \mathbb{C}`),
        " について ",
        math(String.raw`\delta_\lambda(z)\,z = \delta_\lambda(z)\,\lambda`),
        " である。",
        math(String.raw`z = \lambda`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta_\lambda(z)\,z
&= \delta_\lambda(z)\,\lambda
&&(\because\ z = \lambda)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`z \neq \lambda`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta_\lambda(z)\,z
&= 0_{\mathbb{C}}\,z
&&(\because\ \blkref{def_indicator_of_complex_value}\ (z \neq \lambda)) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}) \\
&= 0_{\mathbb{C}}\,\lambda
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z \to \lambda)\ \text{を右辺から左辺へ}) \\
&= \delta_\lambda(z)\,\lambda
&&(\because\ \blkref{def_indicator_of_complex_value}\ (z \neq \lambda)\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "である。準備 (P2)。",
        math(String.raw`Q \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        math(String.raw`\chi, \mu \in \mathbb{C}`),
        " が ",
        math(String.raw`W\left(\chi Q\right) = \left(\chi\mu\right)Q`),
        " を満たすなら、",
        math(String.raw`\delta := \delta_\lambda(\mu)`),
        " と書いて ",
        math(String.raw`W\left((\chi\delta)Q\right) = \lambda\left((\chi\delta)Q\right)`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
W\left((\chi\delta)Q\right)
&= W\left((\delta\chi)Q\right)
&&(\because\ \blkref{complex_multiplication_is_commutative}) \\
&= W\left(\delta(\chi Q)\right)
&&(\because\ \blkref{scalar_multiple_is_associative}\ \text{を右辺から左辺へ}) \\
&= \delta\left(W(\chi Q)\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \delta\left((\chi\mu)Q\right)
&&(\because\ \text{仮定の}\ W(\chi Q) = (\chi\mu)Q) \\
&= \left(\delta(\chi\mu)\right)Q
&&(\because\ \blkref{scalar_multiple_is_associative}) \\
&= \left(\delta(\mu\chi)\right)Q
&&(\because\ \blkref{complex_multiplication_is_commutative}) \\
&= \left((\delta\mu)\chi\right)Q
&&(\because\ \blkref{complex_multiplication_is_associative}\ \text{を右辺から左辺へ}) \\
&= \left((\delta\lambda)\chi\right)Q
&&(\because\ \text{(P1)}\ (z \to \mu)) \\
&= \left((\lambda\delta)\chi\right)Q
&&(\because\ \blkref{complex_multiplication_is_commutative}) \\
&= \left(\lambda(\delta\chi)\right)Q
&&(\because\ \blkref{complex_multiplication_is_associative}) \\
&= \left(\lambda(\chi\delta)\right)Q
&&(\because\ \blkref{complex_multiplication_is_commutative}) \\
&= \lambda\left((\chi\delta)Q\right)
&&(\because\ \blkref{scalar_multiple_is_associative}\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "準備 (P3)。各 ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " で、",
        ref("check_joint_eigenspace_decomposition"),
        " の固有射影 ",
        math(String.raw`\check{Q}_\epsilon`),
        " について、",
        ref("W_on_weighted_check_Q"),
        " の ",
        math(String.raw`W\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right) = \left(\chi^{(+)}_\epsilon\check\lambda_\epsilon\right)\check{Q}_\epsilon`),
        " は (P2) の仮定（",
        math(String.raw`Q \to \check{Q}_\epsilon,\ \chi \to \chi^{(+)}_\epsilon,\ \mu \to \check\lambda_\epsilon`),
        "）なので、",
        math(String.raw`\check{c}_\epsilon`),
        " の置き方と (P2) から ",
        math(String.raw`W\left(\check{c}_\epsilon\check{Q}_\epsilon\right) = \lambda\left(\check{c}_\epsilon\check{Q}_\epsilon\right)`),
        " である。各 ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " で、",
        ref("hat_joint_eigenspace_decomposition"),
        " の固有射影 ",
        math(String.raw`\hat{Q}_\epsilon`),
        " について、",
        ref("W_on_weighted_hat_Q"),
        " の ",
        math(String.raw`W\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right) = \left(\chi^{(-)}_\epsilon\hat\lambda_\epsilon\right)\hat{Q}_\epsilon`),
        " は (P2) の仮定（",
        math(String.raw`Q \to \hat{Q}_\epsilon,\ \chi \to \chi^{(-)}_\epsilon,\ \mu \to \hat\lambda_\epsilon`),
        "）なので、",
        math(String.raw`\hat{c}_\epsilon`),
        " の置き方と (P2) から ",
        math(String.raw`W\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right) = \lambda\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)`),
        " である。",
      ]),
      paragraph([
        "準備 (P4)。",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
(\lambda I)X
&= \lambda(IX)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \lambda X
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`),
      paragraph(["である。これらを使う。"]),
      displayMath(String.raw`\begin{aligned}
W\Pi_\lambda
&= W\Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{def_eigenprojector_of_W_by_sector_weights}) \\
&= W\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + W\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \sum_{\epsilon}W\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}W\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to W)\ \text{を二つの和へ同時に}) \\
&= \sum_{\epsilon}\lambda\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}W\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \text{(P3) の}\ \check{Q}_\epsilon\ \text{の側を各項へ同時に}) \\
&= \sum_{\epsilon}\lambda\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}\lambda\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \text{(P3) の}\ \hat{Q}_\epsilon\ \text{の側を各項へ同時に}) \\
&= \sum_{\epsilon}(\lambda I)\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}(\lambda I)\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \text{(P4) を右辺から左辺へ、各項へ同時に}) \\
&= (\lambda I)\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + (\lambda I)\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to \lambda I)\ \text{を右辺から左辺へ、二つの和へ同時に}) \\
&= (\lambda I)\Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ \text{を右辺から左辺へ}) \\
&= (\lambda I)\Pi_\lambda
&&(\because\ \blkref{def_eigenprojector_of_W_by_sector_weights}\ \text{を右辺から左辺へ}) \\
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " とし、",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W`),
        " と ",
        ref("def_eigenprojector_of_W_by_sector_weights"),
        " の ",
        math(String.raw`\Pi_\lambda`),
        " を用いる。",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        "（",
        ref("mat_mult"),
        " の ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列）が ",
        math(String.raw`Wx = \lambda x`),
        " を満たすなら",
      ]),
      displayMath(String.raw`x = \Pi_\lambda x`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "、",
        math(String.raw`\check\lambda_\epsilon := (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        "、",
        math(String.raw`\hat\lambda_\epsilon := (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        "、",
        math(String.raw`\check{c}_\epsilon := \chi^{(+)}_\epsilon\,\delta_\lambda(\check\lambda_\epsilon)`),
        "、",
        math(String.raw`\hat{c}_\epsilon := \chi^{(-)}_\epsilon\,\delta_\lambda(\hat\lambda_\epsilon)`),
        " と書き、和の添字の範囲は省く。数ベクトルは ",
        ref("mat_mult"),
        " の ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列、",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列である。",
      ]),
      paragraph([
        "準備 (P1)。",
        math(String.raw`a, b \in \mathbb{C}`),
        "、",
        math(String.raw`a \neq b`),
        "、",
        math(String.raw`v \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " が ",
        math(String.raw`av = bv`),
        " を満たすなら ",
        math(String.raw`v = O`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
(a - b)v
&= av - bv
&&(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ \text{を右辺から左辺へ}) \\
&= O
&&(\because\ \text{仮定の}\ av = bv\ \text{と}\ \blkref{matrix_difference_zero_iff_equal}\ \text{の}\ \Leftarrow)
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`a - b \neq 0_{\mathbb{C}}`),
        " は逆元 ",
        math(String.raw`(a-b)^{-1}`),
        " を持つ（",
        ref("complex_numbers_form_a_field"),
        "）ので",
      ]),
      displayMath(String.raw`\begin{aligned}
v
&= 1_{\mathbb{C}}v
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{を右辺から左辺へ}) \\
&= \left((a-b)^{-1}(a-b)\right)v
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の逆元}) \\
&= (a-b)^{-1}\left((a-b)v\right)
&&(\because\ \blkref{scalar_multiple_is_associative}\ \text{を右辺から左辺へ}) \\
&= (a-b)^{-1}O
&&(\because\ (a-b)v = O) \\
&= O
&&(\because\ \blkref{scalar_multiple_of_zero_matrix})
\end{aligned}`),
      paragraph([
        "である。準備 (P2)。",
        math(String.raw`Q \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        math(String.raw`\chi, \mu \in \mathbb{C}`),
        " が ",
        math(String.raw`\left(\chi Q\right)W = \left(\chi\mu\right)Q`),
        " を満たすなら、",
        math(String.raw`\left(\chi Q\right)x = \left(\left(\chi\,\delta_\lambda(\mu)\right)Q\right)x`),
        " である。",
        math(String.raw`v := \left(\chi Q\right)x`),
        " とおくと",
      ]),
      displayMath(String.raw`\begin{aligned}
\mu v
&= \mu\left(\left(\chi Q\right)x\right)
&&(\because\ v\ \text{の置き方}) \\
&= \left(\mu\left(\chi Q\right)\right)x
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{を右辺から左辺へ}) \\
&= \left(\left(\mu\chi\right)Q\right)x
&&(\because\ \blkref{scalar_multiple_is_associative}) \\
&= \left(\left(\chi\mu\right)Q\right)x
&&(\because\ \blkref{complex_multiplication_is_commutative}) \\
&= \left(\left(\chi Q\right)W\right)x
&&(\because\ \text{仮定の}\ (\chi Q)W = (\chi\mu)Q\ \text{を右辺から左辺へ}) \\
&= \left(\chi Q\right)\left(Wx\right)
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\chi Q\right)\left(\lambda x\right)
&&(\because\ Wx = \lambda x) \\
&= \lambda\left(\left(\chi Q\right)x\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \lambda v
&&(\because\ v\ \text{の置き方})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\mu = \lambda`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\chi Q\right)x
&= \left(\left(\chi 1_{\mathbb{C}}\right)Q\right)x
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{を右辺から左辺へ}) \\
&= \left(\left(\chi\,\delta_\lambda(\mu)\right)Q\right)x
&&(\because\ \blkref{def_indicator_of_complex_value}\ (\mu = \lambda)\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\mu \neq \lambda`),
        " なら、(P1)（",
        math(String.raw`a \to \mu,\ b \to \lambda`),
        "）より ",
        math(String.raw`v = O`),
        " であり",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\chi Q\right)x
&= v
&&(\because\ v\ \text{の置き方}) \\
&= O
&&(\because\ v = O) \\
&= Ox
&&(\because\ \blkref{zero_matrix_is_left_zero_of_mat_mult}\ \text{を右辺から左辺へ}) \\
&= \left(0_{\mathbb{C}}Q\right)x
&&(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ \text{を右辺から左辺へ}) \\
&= \left(\left(\chi 0_{\mathbb{C}}\right)Q\right)x
&&(\because\ \blkref{complex_times_zero_is_zero}\ \text{を右辺から左辺へ}) \\
&= \left(\left(\chi\,\delta_\lambda(\mu)\right)Q\right)x
&&(\because\ \blkref{def_indicator_of_complex_value}\ (\mu \neq \lambda)\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "である。準備 (P3)。各 ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " で、",
        ref("check_joint_eigenspace_decomposition"),
        " の固有射影 ",
        math(String.raw`\check{Q}_\epsilon`),
        " について、",
        ref("W_on_weighted_check_Q"),
        " の ",
        math(String.raw`\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)W = \left(\chi^{(+)}_\epsilon\check\lambda_\epsilon\right)\check{Q}_\epsilon`),
        " は (P2) の仮定（",
        math(String.raw`Q \to \check{Q}_\epsilon,\ \chi \to \chi^{(+)}_\epsilon,\ \mu \to \check\lambda_\epsilon`),
        "）なので、",
        math(String.raw`\check{c}_\epsilon`),
        " の置き方と (P2) から ",
        math(String.raw`\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)x = \left(\check{c}_\epsilon\check{Q}_\epsilon\right)x`),
        " である。各 ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " で、",
        ref("hat_joint_eigenspace_decomposition"),
        " の固有射影 ",
        math(String.raw`\hat{Q}_\epsilon`),
        " について、",
        ref("W_on_weighted_hat_Q"),
        " の ",
        math(String.raw`\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)W = \left(\chi^{(-)}_\epsilon\hat\lambda_\epsilon\right)\hat{Q}_\epsilon`),
        " は (P2) の仮定（",
        math(String.raw`Q \to \hat{Q}_\epsilon,\ \chi \to \chi^{(-)}_\epsilon,\ \mu \to \hat\lambda_\epsilon`),
        "）なので、",
        math(String.raw`\hat{c}_\epsilon`),
        " の置き方と (P2) から ",
        math(String.raw`\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)x = \left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)x`),
        " である。これらを使う。",
      ]),
      displayMath(String.raw`\begin{aligned}
x
&= Ix
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{を右辺から左辺へ}) \\
&= \Bigl(\sum_{\epsilon}\chi^{(+)}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\chi^{(-)}_\epsilon\hat{Q}_\epsilon\Bigr)x
&&(\because\ \blkref{identity_as_weighted_sum_of_joint_eigenprojectors}) \\
&= \Bigl(\sum_{\epsilon}\chi^{(+)}_\epsilon\check{Q}_\epsilon\Bigr)x + \Bigl(\sum_{\epsilon}\chi^{(-)}_\epsilon\hat{Q}_\epsilon\Bigr)x
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= \sum_{\epsilon}\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)x + \sum_{\epsilon}\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)x
&&(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ (C \to x)\ \text{を二つの和へ同時に}) \\
&= \sum_{\epsilon}\left(\check{c}_\epsilon\check{Q}_\epsilon\right)x + \sum_{\epsilon}\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)x
&&(\because\ \text{(P3) の}\ \check{Q}_\epsilon\ \text{の側を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\check{c}_\epsilon\check{Q}_\epsilon\right)x + \sum_{\epsilon}\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)x
&&(\because\ \text{(P3) の}\ \hat{Q}_\epsilon\ \text{の側を各項へ同時に}) \\
&= \Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon\Bigr)x + \Bigl(\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)x
&&(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ \text{を右辺から左辺へ、二つの和へ同時に}) \\
&= \Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)x
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ \text{を右辺から左辺へ}) \\
&= \Pi_\lambda x
&&(\because\ \blkref{def_eigenprojector_of_W_by_sector_weights}\ \text{を右辺から左辺へ})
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " とし、",
        ref("W_times_eigenprojector_is_lambda_times_eigenprojector"),
        " の記号を用いる。",
        math(String.raw`\mathrm{im}\,\Pi_\lambda := \left\{\Pi_\lambda x \;\middle|\; x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}\right\}`),
        " として",
      ]),
      displayMath(String.raw`\left\{x \in \mathbb{C}^{2^{M_{\mathrm{col}}}} \;\middle|\; Wx = \lambda x\right\} = \mathrm{im}\,\Pi_\lambda`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`\supseteq`),
        "。",
        math(String.raw`y = \Pi_\lambda x`),
        " とする。",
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
        "。",
        math(String.raw`Wx = \lambda x`),
        " なら、",
        ref("eigenprojector_fixes_eigenvectors_of_W"),
        " より ",
        math(String.raw`x = \Pi_\lambda x`),
        " なので ",
        math(String.raw`x \in \mathrm{im}\,\Pi_\lambda`),
        " である。",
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " とし、",
        ref("def_eigenprojector_of_W_by_sector_weights"),
        " の ",
        math(String.raw`\Pi_\lambda`),
        "、",
        ref("def_multiplicity_of_W_eigenvalue_by_sector_weights"),
        " の ",
        math(String.raw`m_\lambda`),
        " を用いる。このとき",
      ]),
      displayMath(String.raw`\mathrm{tr}\left(\Pi_\lambda\right) = m_\lambda`),
      paragraph(["が成り立つ（トレースは ", ref("def_trace"), "）。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`\check{c}_\epsilon := \chi^{(+)}_\epsilon\,\delta_\lambda((\check\Lambda_\epsilon)_{\mathbb{C}})`),
        "、",
        math(String.raw`\hat{c}_\epsilon := \chi^{(-)}_\epsilon\,\delta_\lambda((\hat\Lambda_\epsilon)_{\mathbb{C}})`),
        " と書き、和の添字の範囲は省く。",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(\Pi_\lambda\right)
&= \mathrm{tr}\Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{def_eigenprojector_of_W_by_sector_weights}) \\
&= \mathrm{tr}\Bigl(1_{\mathbb{C}}\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + 1_{\mathbb{C}}\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{を右辺から左辺へ、二つの和へ同時に}) \\
&= 1_{\mathbb{C}}\,\mathrm{tr}\Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon\Bigr) + 1_{\mathbb{C}}\,\mathrm{tr}\Bigl(\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{trace_basic_properties}\ \text{(1)}\ (\alpha, \beta \to 1_{\mathbb{C}})) \\
&= \mathrm{tr}\Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon\Bigr) + \mathrm{tr}\Bigl(\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{を二つの項へ同時に}) \\
&= \sum_{\epsilon}\mathrm{tr}\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}\mathrm{tr}\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \blkref{trace_of_sum_over_binary_words}\ \text{を二つの和へ同時に}) \\
&= \sum_{\epsilon}\check{c}_\epsilon\,\mathrm{tr}\left(\check{Q}_\epsilon\right) + \sum_{\epsilon}\hat{c}_\epsilon\,\mathrm{tr}\left(\hat{Q}_\epsilon\right)
&&(\because\ \blkref{trace_of_scalar_multiple}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\check{c}_\epsilon 1_{\mathbb{C}} + \sum_{\epsilon}\hat{c}_\epsilon\,\mathrm{tr}\left(\hat{Q}_\epsilon\right)
&&(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(4) の}\ \mathrm{tr}(\check{Q}_\epsilon) = 1\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\check{c}_\epsilon 1_{\mathbb{C}} + \sum_{\epsilon}\hat{c}_\epsilon 1_{\mathbb{C}}
&&(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(4) の}\ \mathrm{tr}(\hat{Q}_\epsilon) = 1\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\check{c}_\epsilon + \sum_{\epsilon}\hat{c}_\epsilon
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon\,\delta_\lambda(\check\lambda_\epsilon) + \sum_{\epsilon}\chi^{(-)}_\epsilon\,\delta_\lambda(\hat\lambda_\epsilon)
&&(\because\ \check{c}_\epsilon,\ \hat{c}_\epsilon\ \text{の置き方}) \\
&= m_\lambda
&&(\because\ \blkref{def_multiplicity_of_W_eigenvalue_by_sector_weights}\ \text{を右辺から左辺へ})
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " とし、",
        ref("def_eigenprojector_of_W_by_sector_weights"),
        " の ",
        math(String.raw`\Pi_\lambda`),
        " を用いる。このとき",
      ]),
      displayMath(String.raw`\Pi_\lambda\Pi_\lambda = \Pi_\lambda`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`p := 2^{M_{\mathrm{col}}}`),
        " と書き、",
        math(String.raw`k \in \{1,\dots,p\}`),
        " について ",
        math(String.raw`b_k \in \mathbb{C}^{p}`),
        " を ",
        math(String.raw`(b_k)_i := (\Pi_\lambda)_{ik}`),
        "（",
        math(String.raw`i \in \{1,\dots,p\}`),
        "）とおく。両辺の各成分が等しいので、",
        ref("mat_columnwise"),
        " の列に並べた行列について ",
        math(String.raw`\Pi_\lambda = \left[\,b_1\ \cdots\ b_p\,\right]`),
        " である。各 ",
        math(String.raw`k`),
        " と ",
        math(String.raw`i`),
        " で",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(Wb_k\right)_i
&= \left(\left[\,Wb_1\ \cdots\ Wb_p\,\right]\right)_{ik}
&&(\because\ \text{列に並べた行列の成分の定め方}) \\
&= \left(W\left[\,b_1\ \cdots\ b_p\,\right]\right)_{ik}
&&(\because\ \blkref{mat_columnwise}\ (A \to W)\ \text{を右辺から左辺へ}) \\
&= \left(W\Pi_\lambda\right)_{ik}
&&(\because\ \Pi_\lambda = \left[\,b_1\ \cdots\ b_p\,\right]) \\
&= \left(\lambda\Pi_\lambda\right)_{ik}
&&(\because\ \blkref{W_times_eigenprojector_is_lambda_times_eigenprojector}) \\
&= \lambda\left(\Pi_\lambda\right)_{ik}
&&(\because\ \blkref{def_matrix_scalar_multiple}) \\
&= \lambda\left(b_k\right)_i
&&(\because\ b_k\ \text{の置き方}) \\
&= \left(\lambda b_k\right)_i
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "なので ",
        math(String.raw`Wb_k = \lambda b_k`),
        " であり、",
        ref("eigenprojector_fixes_eigenvectors_of_W"),
        "（",
        math(String.raw`x \to b_k`),
        "）より ",
        math(String.raw`b_k = \Pi_\lambda b_k`),
        " である。これを使う。",
      ]),
      displayMath(String.raw`\begin{aligned}
\Pi_\lambda\Pi_\lambda
&= \Pi_\lambda\left[\,b_1\ \cdots\ b_p\,\right]
&&(\because\ \Pi_\lambda = \left[\,b_1\ \cdots\ b_p\,\right]) \\
&= \left[\,\Pi_\lambda b_1\ \cdots\ \Pi_\lambda b_p\,\right]
&&(\because\ \blkref{mat_columnwise}\ (A \to \Pi_\lambda)) \\
&= \left[\,b_1\ \cdots\ b_p\,\right]
&&(\because\ \Pi_\lambda b_k = b_k\ \text{を各列へ同時に}) \\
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
    title: { tex: String.raw`W \text{ の固有値の全体}` },
    labels: ["full_spectrum_of_symmetrized_transfer_matrix"],
    lean: ["Ising2D.full_spectrum_of_symmetrized_transfer_matrix"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        "次の ",
      ]),
      displayMath(String.raw`\check\Lambda_\epsilon = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\Bigr)
\quad \left(\epsilon \in \{0,1\}^{\check{\mathcal{M}}}\right)`),
      paragraph([
        "と ",
      ]),
      displayMath(String.raw`\hat\Lambda_\epsilon = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
\quad \left(\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}\right)`),
      paragraph([
        "（",
        math(String.raw`\hat\varepsilon_\mu`),
        " は ",
        ref("def_hat_epsilon"),
        " で、",
        math(String.raw`\mu \neq M_{\mathrm{col}}`),
        " では ",
        math(String.raw`\gamma(\theta_\mu)`),
        "、零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " では符号つきの ",
        math(String.raw`e(0)`),
        "）、",
        ref("def_plus_sector_weight_of_check_Q"),
        "・",
        ref("def_minus_sector_weight_of_hat_Q"),
        " の重み ",
        math(String.raw`\chi^{(\pm)}_\epsilon`),
        " を用いる。このとき、",
        math(String.raw`W`),
        " の固有値（",
        ref("def_eigenvalue"),
        "）の全体は",
      ]),
      displayMath(String.raw`\left\{(\check\Lambda_\epsilon)_{\mathbb{C}} \;\middle|\; \chi^{(+)}_\epsilon = 1_{\mathbb{C}}\right\} \cup \left\{(\hat\Lambda_\epsilon)_{\mathbb{C}} \;\middle|\; \chi^{(-)}_\epsilon = 1_{\mathbb{C}}\right\}`),
      paragraph(["である。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`\check\lambda_\epsilon := (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        "、",
        math(String.raw`\hat\lambda_\epsilon := (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        " と書き、和の添字の範囲は省く。",
        math(String.raw`\lambda \in \mathbb{C}`),
        " について、",
        math(String.raw`\Pi_\lambda`),
        " は ",
        ref("def_eigenprojector_of_W_by_sector_weights"),
        " のもの、",
        math(String.raw`\check{c}_\epsilon := \chi^{(+)}_\epsilon\,\delta_\lambda(\check\lambda_\epsilon)`),
        "、",
        math(String.raw`\hat{c}_\epsilon := \chi^{(-)}_\epsilon\,\delta_\lambda(\hat\lambda_\epsilon)`),
        " とする。数ベクトルは ",
        ref("mat_mult"),
        " の ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列、",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列、",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " である。",
      ]),
      paragraph([
        "準備 (P1)。",
        math(String.raw`Q \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        math(String.raw`\mu \in \mathbb{C}`),
        " が ",
        math(String.raw`QQ = Q`),
        "、",
        math(String.raw`\mathrm{tr}(Q) = 1_{\mathbb{C}}`),
        "、",
        math(String.raw`WQ = \mu Q`),
        " を満たすなら、",
        math(String.raw`\mu`),
        " は ",
        math(String.raw`W`),
        " の固有値である。",
        ref("idempotent_with_trace_one_has_nonzero_fixed_column"),
        " より、",
        math(String.raw`Q`),
        " の第 ",
        math(String.raw`k`),
        " 列 ",
        math(String.raw`q_k`),
        " で ",
        math(String.raw`q_k \neq O`),
        " と ",
        math(String.raw`Qq_k = q_k`),
        " を満たすものがあり、",
        math(String.raw`q := q_k`),
        " とおく。",
      ]),
      displayMath(String.raw`\begin{aligned}
Wq
&= W\left(Qq\right)
&&(\because\ Qq = q\ \text{を右辺から左辺へ}) \\
&= \left(WQ\right)q
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\mu Q\right)q
&&(\because\ \text{仮定の}\ WQ = \mu Q) \\
&= \mu\left(Qq\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \mu q
&&(\because\ Qq = q)
\end{aligned}`),
      paragraph([
        "なので、",
        math(String.raw`q \neq O`),
        " と ",
        ref("def_eigenvalue"),
        " より ",
        math(String.raw`\mu`),
        " は ",
        math(String.raw`W`),
        " の固有値である。",
      ]),
      paragraph([
        math(String.raw`\supseteq`),
        "。",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " が ",
        math(String.raw`\chi^{(+)}_\epsilon = 1_{\mathbb{C}}`),
        " を満たすとする。",
        ref("check_joint_eigenspace_decomposition"),
        " (1) の ",
        math(String.raw`\check{Q}_\epsilon\check{Q}_\epsilon = \check{Q}_\epsilon`),
        "、同 (4) の ",
        math(String.raw`\mathrm{tr}\left(\check{Q}_\epsilon\right) = 1_{\mathbb{C}}`),
        "、",
        ref("W_on_weighted_check_Q"),
        " のとくにの部分の ",
        math(String.raw`W\check{Q}_\epsilon = \check\lambda_\epsilon\check{Q}_\epsilon`),
        " は (P1) の仮定（",
        math(String.raw`Q \to \check{Q}_\epsilon,\ \mu \to \check\lambda_\epsilon`),
        "）なので、",
        math(String.raw`\check\lambda_\epsilon`),
        " は ",
        math(String.raw`W`),
        " の固有値である。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " が ",
        math(String.raw`\chi^{(-)}_\epsilon = 1_{\mathbb{C}}`),
        " を満たすとする。",
        ref("hat_joint_eigenspace_decomposition"),
        " (1) の ",
        math(String.raw`\hat{Q}_\epsilon\hat{Q}_\epsilon = \hat{Q}_\epsilon`),
        "、同 (4) の ",
        math(String.raw`\mathrm{tr}\left(\hat{Q}_\epsilon\right) = 1_{\mathbb{C}}`),
        "、",
        ref("W_on_weighted_hat_Q"),
        " のとくにの部分の ",
        math(String.raw`W\hat{Q}_\epsilon = \hat\lambda_\epsilon\hat{Q}_\epsilon`),
        " は (P1) の仮定（",
        math(String.raw`Q \to \hat{Q}_\epsilon,\ \mu \to \hat\lambda_\epsilon`),
        "）なので、",
        math(String.raw`\hat\lambda_\epsilon`),
        " は ",
        math(String.raw`W`),
        " の固有値である。",
      ]),
      paragraph([
        "準備 (P2)。",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
(0_{\mathbb{C}}I)X
&= 0_{\mathbb{C}}(IX)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= 0_{\mathbb{C}}X
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`),
      paragraph(["である。"]),
      paragraph([
        math(String.raw`\subseteq`),
        "。",
        math(String.raw`\lambda`),
        " を ",
        math(String.raw`W`),
        " の固有値とし、",
        math(String.raw`v \neq O`),
        "、",
        math(String.raw`Wv = \lambda v`),
        " を満たす ",
        math(String.raw`v`),
        " を取る。",
        ref("eigenspace_of_W_is_image_of_eigenprojector"),
        " より ",
        math(String.raw`v = \Pi_\lambda x`),
        " を満たす ",
        math(String.raw`x`),
        " がある。全ての ",
        math(String.raw`\epsilon`),
        " で ",
        math(String.raw`\check{c}_\epsilon = \hat{c}_\epsilon = 0_{\mathbb{C}}`),
        " と仮定すると",
      ]),
      displayMath(String.raw`\begin{aligned}
\Pi_\lambda
&= \sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon
&&(\because\ \blkref{def_eigenprojector_of_W_by_sector_weights}) \\
&= \sum_{\epsilon}0_{\mathbb{C}}\check{Q}_\epsilon + \sum_{\epsilon}0_{\mathbb{C}}\hat{Q}_\epsilon
&&(\because\ \text{仮定の}\ \check{c}_\epsilon = \hat{c}_\epsilon = 0_{\mathbb{C}}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}(0_{\mathbb{C}}I)\check{Q}_\epsilon + \sum_{\epsilon}(0_{\mathbb{C}}I)\hat{Q}_\epsilon
&&(\because\ \text{(P2) を右辺から左辺へ、各項へ同時に}) \\
&= (0_{\mathbb{C}}I)\sum_{\epsilon}\check{Q}_\epsilon + (0_{\mathbb{C}}I)\sum_{\epsilon}\hat{Q}_\epsilon
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to 0_{\mathbb{C}}I)\ \text{を右辺から左辺へ、二つの和へ同時に}) \\
&= O\sum_{\epsilon}\check{Q}_\epsilon + O\sum_{\epsilon}\hat{Q}_\epsilon
&&(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (A \to I)\ \text{を二つの項へ同時に}) \\
&= O + O
&&(\because\ \blkref{zero_matrix_is_left_zero_of_mat_mult}\ \text{を二つの項へ同時に}) \\
&= O
&&(\because\ \blkref{matrix_plus_zero_matrix})
\end{aligned}`),
      paragraph(["となり、"]),
      displayMath(String.raw`\begin{aligned}
v
&= \Pi_\lambda x
&&(\because\ x\ \text{の取り方}) \\
&= Ox
&&(\because\ \text{直前の鎖の}\ \Pi_\lambda = O) \\
&= O
&&(\because\ \blkref{zero_matrix_is_left_zero_of_mat_mult})
\end{aligned}`),
      paragraph([
        "が ",
        math(String.raw`v \neq O`),
        " に反する。よって ",
        math(String.raw`\check{c}_{\epsilon_0} \neq 0_{\mathbb{C}}`),
        " か ",
        math(String.raw`\hat{c}_{\epsilon_0} \neq 0_{\mathbb{C}}`),
        " を満たす ",
        math(String.raw`\epsilon_0`),
        " がある。前者なら ",
        math(String.raw`\chi^{(+)}_{\epsilon_0} \neq 0_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\delta_\lambda(\check\lambda_{\epsilon_0}) \neq 0_{\mathbb{C}}`),
        "（",
        ref("complex_zero_times_is_zero"),
        "・",
        ref("complex_times_zero_is_zero"),
        "）なので、",
        ref("epsilon_eigenvalue_on_check_Q"),
        " による二値性と ",
        ref("plus_sector_weight_by_value_of_eta"),
        " の値と ",
        ref("def_indicator_of_complex_value"),
        " から ",
        math(String.raw`\chi^{(+)}_{\epsilon_0} = 1_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\lambda = \check\lambda_{\epsilon_0}`),
        " である。後者なら ",
        math(String.raw`\chi^{(-)}_{\epsilon_0} \neq 0_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\delta_\lambda(\hat\lambda_{\epsilon_0}) \neq 0_{\mathbb{C}}`),
        "（同じ二つのブロック）なので、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " による二値性と ",
        ref("minus_sector_weight_by_value_of_hat_eta"),
        " の値と ",
        ref("def_indicator_of_complex_value"),
        " から ",
        math(String.raw`\chi^{(-)}_{\epsilon_0} = 1_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\lambda = \hat\lambda_{\epsilon_0}`),
        " である。",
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_plus_sector_weight_of_check_Q"),
        "・",
        ref("def_minus_sector_weight_of_hat_Q"),
        " の重み ",
        math(String.raw`\chi^{(\pm)}_\epsilon`),
        " を用いる。このとき",
      ]),
      displayMath(String.raw`\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon + \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon = \left(2^{M_{\mathrm{col}}}\right)_{\mathbb{C}}`),
      paragraph([
        "が成り立つ。すなわち、重み ",
        math(String.raw`1`),
        " を持つ項は、",
        math(String.raw`\mathcal{F}^{(+)}`),
        " の側の ",
        math(String.raw`2^{M_{\mathrm{col}}-1}`),
        " 個（",
        ref("count_of_plus_sector_weights"),
        "）と ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " の側の ",
        math(String.raw`2^{M_{\mathrm{col}}-1}`),
        " 個（",
        ref("count_of_minus_sector_weights"),
        "）を合わせて ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 個ある。",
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
&&(\because\ \mathbb{R}\ \text{の積の交換律}) \\
&= \left(2^{M_{\mathrm{col}}}\right)_{\mathbb{C}}
&&(\because\ \blkref{def_power_of_real_number}\ \text{の}\ a^{m+1} := a^m a\ (a \to 2,\ m \to M_{\mathrm{col}}-1)\ \text{を右辺から左辺へ})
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
    title: { tex: String.raw`\{0,1\}^{r} \text{ の元は有限個の列 } \epsilon^{(1)},\dots,\epsilon^{(N_r)} \text{ で尽くされる}` },
    labels: ["binary_words_form_a_finite_list"],
    lean: ["Ising2D.binary_words_form_a_finite_list"],
    statement: [
      paragraph([
        math(String.raw`r \in \mathbb{Z}_{\geq 1}`),
        " について、",
        math(String.raw`\{0,1\}^{r}`),
        " と ",
        math(String.raw`(\epsilon', e) \in \{0,1\}^{r+1}`),
        " は ",
        ref("def_sum_over_binary_words"),
        " のものとする。",
        math(String.raw`N_1 := 2`),
        "、",
        math(String.raw`N_{r+1} := 2N_r`),
        "（",
        math(String.raw`N_r \in \mathbb{Z}_{\geq 1}`),
        "）とおく。このとき ",
        math(String.raw`\epsilon^{(1)},\dots,\epsilon^{(N_r)} \in \{0,1\}^{r}`),
        " があり、全ての ",
        math(String.raw`\epsilon \in \{0,1\}^{r}`),
        " は ",
        math(String.raw`\epsilon = \epsilon^{(k)}`),
        " を満たす ",
        math(String.raw`k \in \{1,\dots,N_r\}`),
        " を持つ。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`r`),
        " についての帰納法で示す。",
        math(String.raw`r = 1`),
        " では、",
        ref("def_sum_over_binary_words"),
        " より ",
        math(String.raw`\{0,1\}^{1}`),
        " の元は ",
        math(String.raw`(1)`),
        " と ",
        math(String.raw`(0)`),
        " なので、",
        math(String.raw`\epsilon^{(1)} := (1)`),
        "、",
        math(String.raw`\epsilon^{(2)} := (0)`),
        " とおけばよい（",
        math(String.raw`N_1 = 2`),
        "）。",
      ]),
      paragraph([
        math(String.raw`r`),
        " で ",
        math(String.raw`\epsilon^{(1)},\dots,\epsilon^{(N_r)}`),
        " が取れたとする。",
        math(String.raw`j \in \{1,\dots,N_r\}`),
        " について ",
        math(String.raw`\epsilon^{(2j-1)}_{+} := (\epsilon^{(j)}, 1)`),
        "、",
        math(String.raw`\epsilon^{(2j)}_{+} := (\epsilon^{(j)}, 0)`),
        "（",
        ref("def_sum_over_binary_words"),
        "）とおくと、",
        math(String.raw`\epsilon^{(1)}_{+},\dots,\epsilon^{(2N_r)}_{+} \in \{0,1\}^{r+1}`),
        " で、",
        math(String.raw`2N_r = N_{r+1}`),
        " である。",
        math(String.raw`\epsilon \in \{0,1\}^{r+1}`),
        " を取り、",
        math(String.raw`\epsilon' \in \{0,1\}^{r}`),
        " を ",
        math(String.raw`\epsilon'_i := \epsilon_i`),
        "（",
        math(String.raw`i \in \{1,\dots,r\}`),
        "）、",
        math(String.raw`e := \epsilon_{r+1} \in \{0,1\}`),
        " とおく。",
        math(String.raw`i \in \{1,\dots,r\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
(\epsilon', e)_i
&= \epsilon'_i
&&(\because\ \blkref{def_sum_over_binary_words}\ \text{の}\ (\epsilon', e)\ \text{の定め方}) \\
&= \epsilon_i
&&(\because\ \epsilon'\ \text{の定め方})
\end{aligned}`),
      paragraph(["であり、"]),
      displayMath(String.raw`\begin{aligned}
(\epsilon', e)_{r+1}
&= e
&&(\because\ \blkref{def_sum_over_binary_words}\ \text{の}\ (\epsilon', e)\ \text{の定め方}) \\
&= \epsilon_{r+1}
&&(\because\ e\ \text{の定め方})
\end{aligned}`),
      paragraph([
        "なので、写像として ",
        math(String.raw`\epsilon = (\epsilon', e)`),
        " である。帰納法の仮定より ",
        math(String.raw`\epsilon' = \epsilon^{(j)}`),
        " を満たす ",
        math(String.raw`j \in \{1,\dots,N_r\}`),
        " がある。",
        math(String.raw`e = 1`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\epsilon
&= (\epsilon', e)
&&(\because\ \text{直前の成分の比較}) \\
&= (\epsilon', 1)
&&(\because\ e = 1) \\
&= (\epsilon^{(j)}, 1)
&&(\because\ \epsilon' = \epsilon^{(j)}) \\
&= \epsilon^{(2j-1)}_{+}
&&(\because\ \epsilon^{(2j-1)}_{+}\ \text{の定め方})
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`e = 0`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\epsilon
&= (\epsilon', e)
&&(\because\ \text{直前の成分の比較}) \\
&= (\epsilon', 0)
&&(\because\ e = 0) \\
&= (\epsilon^{(j)}, 0)
&&(\because\ \epsilon' = \epsilon^{(j)}) \\
&= \epsilon^{(2j)}_{+}
&&(\because\ \epsilon^{(2j)}_{+}\ \text{の定め方})
\end{aligned}`),
      paragraph([
        "である。よって ",
        math(String.raw`r+1`),
        " でも成り立つ。",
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
    title: { tex: String.raw`W \text{ の固有値の全体は有限集合}` },
    labels: ["set_of_eigenvalues_of_W_is_finite"],
    lean: ["Ising2D.set_of_eigenvalues_of_W_is_finite"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W`),
        " の固有値（",
        ref("def_eigenvalue"),
        "）の全体は有限集合である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`\check{\mathcal{M}} = \hat{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
        " なので、",
        ref("binary_words_form_a_finite_list"),
        "（",
        math(String.raw`r \to M_{\mathrm{col}}`),
        "）より、",
        math(String.raw`\epsilon^{(1)},\dots,\epsilon^{(N)} \in \{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{\hat{\mathcal{M}}}`),
        "（",
        math(String.raw`N := N_{M_{\mathrm{col}}}`),
        "）で、全ての ",
        math(String.raw`\epsilon`),
        " が ",
        math(String.raw`\epsilon = \epsilon^{(k)}`),
        " を満たす ",
        math(String.raw`k \in \{1,\dots,N\}`),
        " を持つものがある。",
        math(String.raw`\lambda`),
        " を ",
        math(String.raw`W`),
        " の固有値とする。",
        ref("full_spectrum_of_symmetrized_transfer_matrix"),
        " より、",
        math(String.raw`\lambda = (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " か ",
        math(String.raw`\lambda = (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        " を満たす ",
        math(String.raw`\epsilon`),
        " があり、その ",
        math(String.raw`\epsilon`),
        " を ",
        math(String.raw`\epsilon^{(k)}`),
        " と書けば ",
        math(String.raw`\lambda`),
        " は ",
        math(String.raw`2N`),
        " 個の複素数",
      ]),
      displayMath(String.raw`(\check\Lambda_{\epsilon^{(1)}})_{\mathbb{C}},\ \dots,\ (\check\Lambda_{\epsilon^{(N)}})_{\mathbb{C}},\
(\hat\Lambda_{\epsilon^{(1)}})_{\mathbb{C}},\ \dots,\ (\hat\Lambda_{\epsilon^{(N)}})_{\mathbb{C}}`),
      paragraph([
        "のどれかに等しい。よって固有値の全体は、この ",
        math(String.raw`2N`),
        " 個の複素数の集合の部分集合であり、有限集合である。",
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
    title: { tex: String.raw`W \text{ の固有値の全体は空でない}` },
    labels: ["set_of_eigenvalues_of_W_is_nonempty"],
    lean: ["Ising2D.set_of_eigenvalues_of_W_is_nonempty"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W`),
        " の固有値（",
        ref("def_eigenvalue"),
        "）の全体は空でない。",
      ]),
    ],
    proof: [
      paragraph([
        "記号は ",
        ref("full_spectrum_of_symmetrized_transfer_matrix"),
        " のもので、和の添字の範囲は省く。全ての ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " で ",
        math(String.raw`\chi^{(+)}_\epsilon = 0_{\mathbb{C}}`),
        " と仮定すると",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\chi^{(+)}_\epsilon
&= \sum_{\epsilon}0_{\mathbb{C}}
&&(\because\ \text{仮定の}\ \chi^{(+)}_\epsilon = 0_{\mathbb{C}}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\left(0_{\mathbb{C}} + 0_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z \to 0_{\mathbb{C}})\ \text{を右辺から左辺へ、各項へ同時に}) \\
&= \sum_{\epsilon}\left(0_{\mathbb{C}}0_{\mathbb{C}} + 0_{\mathbb{C}}0_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 0_{\mathbb{C}})\ \text{を右辺から左辺へ、各項の二箇所へ同時に}) \\
&= 0_{\mathbb{C}}\sum_{\epsilon}0_{\mathbb{C}} + 0_{\mathbb{C}}\sum_{\epsilon}0_{\mathbb{C}}
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (a, b \to 0_{\mathbb{C}},\ z_\epsilon, w_\epsilon \to 0_{\mathbb{C}})) \\
&= 0_{\mathbb{C}} + 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ \text{を二つの項へ同時に}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z \to 0_{\mathbb{C}}))
\end{aligned}`),
      paragraph([
        "となり、",
        ref("count_of_plus_sector_weights"),
        " の ",
        math(String.raw`\sum_{\epsilon}\chi^{(+)}_\epsilon = \left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}}`),
        " と、",
        math(String.raw`2^{M_{\mathrm{col}}-1} > 0`),
        " ・",
        ref("inclusion_rr_to_cc_is_injective"),
        " から従う ",
        math(String.raw`\left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}} \neq 0_{\mathbb{C}}`),
        " に反する。よって ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " による二値性と ",
        ref("plus_sector_weight_by_value_of_eta"),
        " の値から ",
        math(String.raw`\chi^{(+)}_{\epsilon} = 1_{\mathbb{C}}`),
        " を満たす ",
        math(String.raw`\epsilon`),
        " があり、",
        ref("full_spectrum_of_symmetrized_transfer_matrix"),
        " よりその ",
        math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " は固有値なので、固有値の全体は空でない。",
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_multiplicity_of_W_eigenvalue_by_sector_weights"),
        " の ",
        math(String.raw`m_\lambda`),
        " を用いる。",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W`),
        " の固有値の全体は有限集合で（",
        ref("set_of_eigenvalues_of_W_is_finite"),
        "）空でない（",
        ref("set_of_eigenvalues_of_W_is_nonempty"),
        "）。その元を重複なく ",
        math(String.raw`\lambda_1, \dots, \lambda_s \in \mathbb{C}`),
        "（",
        math(String.raw`s \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`j \neq k`),
        " なら ",
        math(String.raw`\lambda_j \neq \lambda_k`),
        "）と並べると",
      ]),
      displayMath(String.raw`\sum_{j=1}^{s} m_{\lambda_j} = \left(2^{M_{\mathrm{col}}}\right)_{\mathbb{C}}`),
      paragraph([
        "が成り立つ（左辺は ",
        ref("def_finite_sum_of_complex_numbers"),
        " の有限和）。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`\check\lambda_\epsilon := (\check\Lambda_\epsilon)_{\mathbb{C}}`),
        "、",
        math(String.raw`\hat\lambda_\epsilon := (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        " と書き、",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}}`),
        "・",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}}`),
        " の上の和の添字の範囲は省く。",
      ]),
      paragraph([
        "準備 (Q1)。",
        math(String.raw`\chi \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        " と ",
        math(String.raw`\mu \in \mathbb{C}`),
        " が「",
        math(String.raw`\chi = 1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`\mu`),
        " は ",
        math(String.raw`W`),
        " の固有値である」を満たすなら、",
        math(String.raw`\sum_{j=1}^{s}\chi\,\delta_{\lambda_j}(\mu) = \chi`),
        " である（",
        math(String.raw`\delta_{\lambda_j}`),
        " は ",
        ref("def_indicator_of_complex_value"),
        "）。",
        math(String.raw`\chi = 0_{\mathbb{C}}`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{s}\chi\,\delta_{\lambda_j}(\mu)
&= \sum_{j=1}^{s}0_{\mathbb{C}}\,\delta_{\lambda_j}(\mu)
&&(\because\ \chi = 0_{\mathbb{C}}) \\
&= \sum_{j=1}^{s}0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ \text{を各項へ同時に}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{finite_sum_of_complex_zeros}) \\
&= \chi
&&(\because\ \chi = 0_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\chi = 1_{\mathbb{C}}`),
        " なら、",
        math(String.raw`\mu`),
        " は固有値なので ",
        math(String.raw`\mu = \lambda_k`),
        " を満たす ",
        math(String.raw`k \in \{1,\dots,s\}`),
        " があり、",
        math(String.raw`\lambda_j`),
        " は相異なるので ",
        math(String.raw`j \neq k`),
        " なら ",
        math(String.raw`\mu \neq \lambda_j`),
        " である。",
        math(String.raw`j = k`),
        " なら ",
        math(String.raw`r_j := 1`),
        "、",
        math(String.raw`j \neq k`),
        " なら ",
        math(String.raw`r_j := 0`),
        "（",
        math(String.raw`r_j \in \mathbb{R}`),
        "）とおくと、",
        ref("def_indicator_of_complex_value"),
        " と ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`0_{\mathbb{C}}`),
        "・",
        math(String.raw`1_{\mathbb{C}}`),
        " から ",
        math(String.raw`\delta_{\lambda_j}(\mu) = (r_j)_{\mathbb{C}}`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{s}\chi\,\delta_{\lambda_j}(\mu)
&= \sum_{j=1}^{s}1_{\mathbb{C}}\,\delta_{\lambda_j}(\mu)
&&(\because\ \chi = 1_{\mathbb{C}}) \\
&= \sum_{j=1}^{s}\delta_{\lambda_j}(\mu)
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{を各項へ同時に}) \\
&= \sum_{j=1}^{s}(r_j)_{\mathbb{C}}
&&(\because\ \delta_{\lambda_j}(\mu) = (r_j)_{\mathbb{C}}\ \text{を各項へ同時に}) \\
&= \Bigl(\sum_{j=1}^{s}r_j\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_finite_sum}) \\
&= (r_k)_{\mathbb{C}}
&&(\because\ \blkref{finite_sum_of_real_numbers_with_single_nonzero_term}\ (m \to s)) \\
&= (1)_{\mathbb{C}}
&&(\because\ r_k = 1) \\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}) \\
&= \chi
&&(\because\ \chi = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "である。各 ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " で、",
        ref("epsilon_eigenvalue_on_check_Q"),
        " による二値性と ",
        ref("plus_sector_weight_by_value_of_eta"),
        " より ",
        math(String.raw`\chi^{(+)}_\epsilon \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        "、",
        ref("full_spectrum_of_symmetrized_transfer_matrix"),
        " より ",
        math(String.raw`\chi^{(+)}_\epsilon = 1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`\check\lambda_\epsilon`),
        " は固有値なので、(Q1)（",
        math(String.raw`\chi \to \chi^{(+)}_\epsilon,\ \mu \to \check\lambda_\epsilon`),
        "）から ",
        math(String.raw`\sum_{j=1}^{s}\chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon) = \chi^{(+)}_\epsilon`),
        " である。各 ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " で、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " による二値性と ",
        ref("minus_sector_weight_by_value_of_hat_eta"),
        " より ",
        math(String.raw`\chi^{(-)}_\epsilon \in \{0_{\mathbb{C}}, 1_{\mathbb{C}}\}`),
        "、",
        ref("full_spectrum_of_symmetrized_transfer_matrix"),
        " より ",
        math(String.raw`\chi^{(-)}_\epsilon = 1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`\hat\lambda_\epsilon`),
        " は固有値なので、(Q1)（",
        math(String.raw`\chi \to \chi^{(-)}_\epsilon,\ \mu \to \hat\lambda_\epsilon`),
        "）から ",
        math(String.raw`\sum_{j=1}^{s}\chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon) = \chi^{(-)}_\epsilon`),
        " である。",
      ]),
      paragraph([
        "準備 (Q2)。",
        math(String.raw`j \in \{1,\dots,s\}`),
        " と ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " で添字付けられた ",
        math(String.raw`z_{j,\epsilon} \in \mathbb{C}`),
        "、",
        math(String.raw`j`),
        " と ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " で添字付けられた ",
        math(String.raw`w_{j,\epsilon} \in \mathbb{C}`),
        " について、",
        math(String.raw`t \in \{1,\dots,s\}`),
        " で",
      ]),
      displayMath(String.raw`\sum_{j=1}^{t}\Bigl(\sum_{\epsilon}z_{j,\epsilon} + \sum_{\epsilon}w_{j,\epsilon}\Bigr)
= \sum_{\epsilon}\sum_{j=1}^{t}z_{j,\epsilon} + \sum_{\epsilon}\sum_{j=1}^{t}w_{j,\epsilon}`),
      paragraph([
        "である。",
        math(String.raw`t`),
        " についての帰納法で示す。",
        math(String.raw`t = 1`),
        " では",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{1}\Bigl(\sum_{\epsilon}z_{j,\epsilon} + \sum_{\epsilon}w_{j,\epsilon}\Bigr)
&= \sum_{\epsilon}z_{1,\epsilon} + \sum_{\epsilon}w_{1,\epsilon}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers}\ \text{の}\ m = 1\ \text{の場合}) \\
&= \sum_{\epsilon}\sum_{j=1}^{1}z_{j,\epsilon} + \sum_{\epsilon}\sum_{j=1}^{1}w_{j,\epsilon}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers}\ \text{の}\ m = 1\ \text{の場合を右辺から左辺へ、各項へ同時に})
\end{aligned}`),
      paragraph([
        math(String.raw`t`),
        " で成り立ち ",
        math(String.raw`t + 1 \leq s`),
        " とする。",
        math(String.raw`A := \sum_{\epsilon}\sum_{j=1}^{t}z_{j,\epsilon}`),
        "、",
        math(String.raw`B := \sum_{\epsilon}\sum_{j=1}^{t}w_{j,\epsilon}`),
        "、",
        math(String.raw`C := \sum_{\epsilon}z_{t+1,\epsilon}`),
        "、",
        math(String.raw`D := \sum_{\epsilon}w_{t+1,\epsilon}`),
        " と書くと",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{t+1}\Bigl(\sum_{\epsilon}z_{j,\epsilon} + \sum_{\epsilon}w_{j,\epsilon}\Bigr)
&= \sum_{j=1}^{t}\Bigl(\sum_{\epsilon}z_{j,\epsilon} + \sum_{\epsilon}w_{j,\epsilon}\Bigr) + \Bigl(\sum_{\epsilon}z_{t+1,\epsilon} + \sum_{\epsilon}w_{t+1,\epsilon}\Bigr)
&&(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (m \to t)) \\
&= \Bigl(\sum_{\epsilon}\sum_{j=1}^{t}z_{j,\epsilon} + \sum_{\epsilon}\sum_{j=1}^{t}w_{j,\epsilon}\Bigr) + \Bigl(\sum_{\epsilon}z_{t+1,\epsilon} + \sum_{\epsilon}w_{t+1,\epsilon}\Bigr)
&&(\because\ \text{帰納法の仮定}) \\
&= (A + B) + (C + D)
&&(\because\ A, B, C, D\ \text{の置き方}) \\
&= A + \left(B + (C + D)\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律}) \\
&= A + \left((B + C) + D\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ}) \\
&= A + \left((C + B) + D\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の交換律}) \\
&= A + \left(C + (B + D)\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律}) \\
&= (A + C) + (B + D)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ}) \\
&= \Bigl(\sum_{\epsilon}\sum_{j=1}^{t}z_{j,\epsilon} + \sum_{\epsilon}z_{t+1,\epsilon}\Bigr) + \Bigl(\sum_{\epsilon}\sum_{j=1}^{t}w_{j,\epsilon} + \sum_{\epsilon}w_{t+1,\epsilon}\Bigr)
&&(\because\ A, B, C, D\ \text{の置き方を右辺から左辺へ}) \\
&= \Bigl(1_{\mathbb{C}}\sum_{\epsilon}\sum_{j=1}^{t}z_{j,\epsilon} + 1_{\mathbb{C}}\sum_{\epsilon}z_{t+1,\epsilon}\Bigr) + \Bigl(1_{\mathbb{C}}\sum_{\epsilon}\sum_{j=1}^{t}w_{j,\epsilon} + 1_{\mathbb{C}}\sum_{\epsilon}w_{t+1,\epsilon}\Bigr)
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{を右辺から左辺へ、四つの項へ同時に}) \\
&= \sum_{\epsilon}\Bigl(1_{\mathbb{C}}\sum_{j=1}^{t}z_{j,\epsilon} + 1_{\mathbb{C}}z_{t+1,\epsilon}\Bigr) + \sum_{\epsilon}\Bigl(1_{\mathbb{C}}\sum_{j=1}^{t}w_{j,\epsilon} + 1_{\mathbb{C}}w_{t+1,\epsilon}\Bigr)
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (a, b \to 1_{\mathbb{C}})\ \text{を右辺から左辺へ、二つの和へ同時に}) \\
&= \sum_{\epsilon}\Bigl(\sum_{j=1}^{t}z_{j,\epsilon} + z_{t+1,\epsilon}\Bigr) + \sum_{\epsilon}\Bigl(\sum_{j=1}^{t}w_{j,\epsilon} + w_{t+1,\epsilon}\Bigr)
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{を各項の二箇所へ同時に}) \\
&= \sum_{\epsilon}\sum_{j=1}^{t+1}z_{j,\epsilon} + \sum_{\epsilon}\sum_{j=1}^{t+1}w_{j,\epsilon}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (m \to t)\ \text{を右辺から左辺へ、各項へ同時に})
\end{aligned}`),
      paragraph(["これらを使う。"]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{s} m_{\lambda_j}
&= \sum_{j=1}^{s}\Bigl(\sum_{\epsilon}\chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon) + \sum_{\epsilon}\chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon)\Bigr)
&&(\because\ \blkref{def_multiplicity_of_W_eigenvalue_by_sector_weights}\ (\lambda \to \lambda_j)\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\sum_{j=1}^{s}\chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon) + \sum_{\epsilon}\sum_{j=1}^{s}\chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon)
&&(\because\ \text{(Q2)}\ (t \to s,\ z_{j,\epsilon} \to \chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon),\ w_{j,\epsilon} \to \chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon))) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon + \sum_{\epsilon}\sum_{j=1}^{s}\chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon)
&&(\because\ \text{(Q1) の}\ \chi^{(+)}_\epsilon\ \text{の側を各項へ同時に}) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon + \sum_{\epsilon}\chi^{(-)}_\epsilon
&&(\because\ \text{(Q1) の}\ \chi^{(-)}_\epsilon\ \text{の側を各項へ同時に}) \\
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
    id: "full_spectrum_remark_eigenvalues_counted_with_multiplicity",
    kind: "remark",
    title: { tex: String.raw`W \text{ の } 2^{M_{\mathrm{col}}} \text{ 個の固有値（重複を込めて）}` },
    labels: [],
    statement: [
      paragraph([
        ref("full_spectrum_of_symmetrized_transfer_matrix"),
        "、",
        ref("sum_of_plus_and_minus_sector_weights"),
        "、",
        ref("sum_of_multiplicities_over_distinct_eigenvalues_of_W"),
        " を合わせると、",
        math(String.raw`W`),
        " の ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 個の固有値（重複を込めて）は、",
        math(String.raw`\mathcal{F}^{(+)}`),
        " の側の ",
        math(String.raw`2^{M_{\mathrm{col}}-1}`),
        " 個の ",
        math(String.raw`\check\Lambda_\epsilon`),
        "（",
        math(String.raw`\chi^{(+)}_\epsilon = 1_{\mathbb{C}}`),
        "）と ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " の側の ",
        math(String.raw`2^{M_{\mathrm{col}}-1}`),
        " 個の ",
        math(String.raw`\hat\Lambda_\epsilon`),
        "（",
        math(String.raw`\chi^{(-)}_\epsilon = 1_{\mathbb{C}}`),
        "）を合わせたものである。ここで「重複を込めて」とは、",
        math(String.raw`\lambda`),
        " の固有空間が ",
        math(String.raw`\mathrm{im}\,\Pi_\lambda`),
        " であり（",
        ref("eigenspace_of_W_is_image_of_eigenprojector"),
        "）、その射影 ",
        math(String.raw`\Pi_\lambda`),
        "（",
        ref("eigenprojector_of_W_is_idempotent"),
        "）のトレースが ",
        math(String.raw`\lambda`),
        " に等しい項の個数 ",
        math(String.raw`m_\lambda`),
        " であり（",
        ref("trace_of_eigenprojector_of_W_is_multiplicity"),
        "・",
        ref("terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one"),
        "・",
        ref("minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one"),
        "・",
        ref("multiplicity_of_W_eigenvalue_is_sum_of_matching_ones"),
        "）、相異なる固有値の全体にわたる ",
        math(String.raw`m_\lambda`),
        " の和が ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " であること（",
        ref("sum_of_multiplicities_over_distinct_eigenvalues_of_W"),
        "）をいう。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: full_spectrum_of_symmetrized_transfer_matrix の主張の末尾の段落（重複を込めた固有値の数え方）を、1 ブロック 1 主張にするため注として独立させた。",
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W`),
        "、",
        ref("def_plus_sector_weight_of_check_Q"),
        " と ",
        ref("def_minus_sector_weight_of_hat_Q"),
        " の重み ",
        math(String.raw`\chi^{(\pm)}_\epsilon`),
        "、",
        ref("eigenvalues_of_V_plus"),
        " と ",
        ref("eigenvalues_of_V_minus"),
        " の固有値 ",
        math(String.raw`\check\Lambda_\epsilon,\hat\Lambda_\epsilon`),
        " について、任意の ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " で",
      ]),
      displayMath(String.raw`\mathrm{tr}\left(W^{n}\right)
= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
+ \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}`),
      paragraph([
        "が成り立つ。行列の冪は ",
        ref("def_exp"),
        " (1)、",
        math(String.raw`\check\Lambda_\epsilon^{\,n}`),
        " は ",
        ref("def_power_of_real_number"),
        " の冪、和は ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " と書き、和の添字の範囲（",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M_{\mathrm{col}}}`),
        "）は省く。Step 1 と Step 2 は (+) の側と (−) の側の両方に使うので、一般の記号で書く。",
      ]),
      paragraph([
        "Step 1（固有値の冪）。",
        math(String.raw`V, Q \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と ",
        math(String.raw`\Lambda \in \mathbb{R}`),
        " が ",
        math(String.raw`VQ = (\Lambda)_{\mathbb{C}}Q`),
        " を満たすなら、",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " で ",
        math(String.raw`V^{n}Q = \left(\Lambda^{n}\right)_{\mathbb{C}}Q`),
        " である。",
        math(String.raw`n`),
        " についての帰納法で示す。",
        math(String.raw`n = 0`),
        " では",
      ]),
      displayMath(String.raw`\begin{aligned}
V^{0}Q
&= IQ
&&(\because\ \blkref{def_exp}\ \text{(1) の}\ A^0 := I) \\
&= Q
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= 1_{\mathbb{C}}Q
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{を右辺から左辺へ}) \\
&= (1)_{\mathbb{C}}Q
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ 1_{\mathbb{C}} = (1)_{\mathbb{C}}) \\
&= \left(\Lambda^{0}\right)_{\mathbb{C}}Q
&&(\because\ \blkref{def_power_of_real_number}\ \text{の}\ a^0 := 1\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([math(String.raw`n`), " で成り立つとすると"]),
      displayMath(String.raw`\begin{aligned}
V^{n+1}Q
&= \left(V^{n}V\right)Q
&&(\because\ \blkref{def_exp}\ \text{(1) の}\ A^{k+1} := A^kA) \\
&= V^{n}\left(VQ\right)
&&(\because\ \blkref{mat_mult_associative}) \\
&= V^{n}\left((\Lambda)_{\mathbb{C}}Q\right)
&&(\because\ \text{仮定の}\ VQ = (\Lambda)_{\mathbb{C}}Q) \\
&= (\Lambda)_{\mathbb{C}}\left(V^{n}Q\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (\Lambda)_{\mathbb{C}}\left(\left(\Lambda^{n}\right)_{\mathbb{C}}Q\right)
&&(\because\ \text{帰納法の仮定}) \\
&= \left((\Lambda)_{\mathbb{C}}\left(\Lambda^{n}\right)_{\mathbb{C}}\right)Q
&&(\because\ \blkref{scalar_multiple_is_associative}) \\
&= \left(\Lambda\Lambda^{n}\right)_{\mathbb{C}}Q
&&(\because\ \blkref{real_inclusion_preserves_product}) \\
&= \left(\Lambda^{n}\Lambda\right)_{\mathbb{C}}Q
&&(\because\ \mathbb{R}\ \text{の乗法の可換律}) \\
&= \left(\Lambda^{n+1}\right)_{\mathbb{C}}Q
&&(\because\ \blkref{def_power_of_real_number}\ \text{の}\ a^{m+1} := a^m a\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "Step 2（重み付きの射影の和とのトレース）。",
        math(String.raw`V, P \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{M_{\mathrm{col}}}`),
        " で添字付けられた ",
        math(String.raw`Q_\epsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        math(String.raw`\chi_\epsilon \in \mathbb{C}`),
        "、",
        math(String.raw`\Lambda_\epsilon \in \mathbb{R}`),
        " が、",
        math(String.raw`P = \sum_{\epsilon}\chi_\epsilon Q_\epsilon`),
        "、",
        math(String.raw`VQ_\epsilon = (\Lambda_\epsilon)_{\mathbb{C}}Q_\epsilon`),
        "、",
        math(String.raw`\mathrm{tr}\left(Q_\epsilon\right) = 1_{\mathbb{C}}`),
        " を満たすとする。",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(V^{n}P\right)
&= \mathrm{tr}\Bigl(V^{n}\sum_{\epsilon}\chi_\epsilon Q_\epsilon\Bigr)
&&(\because\ \text{仮定の}\ P = \textstyle\sum_{\epsilon}\chi_\epsilon Q_\epsilon) \\
&= \mathrm{tr}\Bigl(\sum_{\epsilon}V^{n}\left(\chi_\epsilon Q_\epsilon\right)\Bigr)
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to V^{n},\ X_\epsilon \to \chi_\epsilon Q_\epsilon)) \\
&= \sum_{\epsilon}\mathrm{tr}\left(V^{n}\left(\chi_\epsilon Q_\epsilon\right)\right)
&&(\because\ \blkref{trace_of_sum_over_binary_words}) \\
&= \sum_{\epsilon}\mathrm{tr}\left(\chi_\epsilon\left(V^{n}Q_\epsilon\right)\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\mathrm{tr}\left(\chi_\epsilon\left(\left(\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}Q_\epsilon\right)\right)
&&(\because\ \text{Step 1}\ (Q \to Q_\epsilon,\ \Lambda \to \Lambda_\epsilon)\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\mathrm{tr}\left(\left(\chi_\epsilon\left(\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)Q_\epsilon\right)
&&(\because\ \blkref{scalar_multiple_is_associative}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\chi_\epsilon\left(\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)\mathrm{tr}\left(Q_\epsilon\right)
&&(\because\ \blkref{trace_of_scalar_multiple}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\chi_\epsilon\left(\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)1_{\mathbb{C}}
&&(\because\ \text{仮定の}\ \mathrm{tr}\left(Q_\epsilon\right) = 1_{\mathbb{C}}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\chi_\epsilon\left(\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の乗法の単位元を各項へ同時に})
\end{aligned}`),
      paragraph([
        "Step 3（二つの側への当てはめ）。(+) の側では、",
        ref("plus_projector_as_weighted_sum_of_check_Q"),
        " (2) の ",
        math(String.raw`P^{(+)} = \sum_{\epsilon}\chi^{(+)}_\epsilon\check{Q}_\epsilon`),
        "、",
        ref("eigenvalues_of_V_plus"),
        " (1) の ",
        math(String.raw`V^{(+)}\check{Q}_\epsilon = (\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon`),
        "、",
        ref("check_joint_eigenspace_decomposition"),
        " (4) の ",
        math(String.raw`\mathrm{tr}(\check{Q}_\epsilon) = 1_{\mathbb{C}}`),
        " が Step 2 の仮定（",
        math(String.raw`V \to V^{(+)},\ P \to P^{(+)},\ Q_\epsilon \to \check{Q}_\epsilon,\ \chi_\epsilon \to \chi^{(+)}_\epsilon,\ \Lambda_\epsilon \to \check\Lambda_\epsilon`),
        "）なので、",
      ]),
      displayMath(String.raw`\mathrm{tr}\left(\left(V^{(+)}\right)^{n}P^{(+)}\right) = \sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}`),
      paragraph([
        "である。(−) の側では、",
        ref("minus_projector_as_weighted_sum_of_hat_Q"),
        " (2) の ",
        math(String.raw`P^{(-)} = \sum_{\epsilon}\chi^{(-)}_\epsilon\hat{Q}_\epsilon`),
        "、",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`V^{(-)}\hat{Q}_\epsilon = (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon`),
        "、",
        ref("hat_joint_eigenspace_decomposition"),
        " (4) の ",
        math(String.raw`\mathrm{tr}(\hat{Q}_\epsilon) = 1_{\mathbb{C}}`),
        " が Step 2 の仮定（",
        math(String.raw`V \to V^{(-)},\ P \to P^{(-)},\ Q_\epsilon \to \hat{Q}_\epsilon,\ \chi_\epsilon \to \chi^{(-)}_\epsilon,\ \Lambda_\epsilon \to \hat\Lambda_\epsilon`),
        "）なので、",
      ]),
      displayMath(String.raw`\mathrm{tr}\left(\left(V^{(-)}\right)^{n}P^{(-)}\right) = \sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}`),
      paragraph(["である。Step 4（主張の等式）。"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(W^{n}\right)
&= \mathrm{tr}\left(\left(V^{(+)}\right)^{n}P^{(+)}\right) + \mathrm{tr}\left(\left(V^{(-)}\right)^{n}P^{(-)}\right)
&&(\because\ \blkref{trace_of_W_power_sector_decomposition}) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \mathrm{tr}\left(\left(V^{(-)}\right)^{n}P^{(-)}\right)
&&(\because\ \text{Step 3 の (+) の側}) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \text{Step 3 の (−) の側})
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
    title: { tex: String.raw`\mathrm{tr}(W^{n}) \text{ の 4 項の式}` },
    labels: ["trace_of_W_power_four_term_formula"],
    lean: ["Ising2D.trace_of_W_power_four_term_formula"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " とする。",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W`),
        "、",
        ref("def_second_transfer_matrix_prefactor"),
        " の ",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        "、",
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma`),
        "、",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`\tilde\theta_\mu`),
        "、",
        ref("def_hat_epsilon"),
        " の ",
        math(String.raw`\hat\varepsilon_\mu`),
        "（",
        math(String.raw`\mu \neq M_{\mathrm{col}}`),
        " では ",
        ref("def_theta_integer_momentum"),
        " の ",
        math(String.raw`\theta_\mu`),
        " での ",
        math(String.raw`\gamma(\theta_\mu)`),
        "、",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        " は ",
        ref("def_zero_mode_energy"),
        " の符号つきの値）について",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(W^{n}\right) = \Biggl(\tfrac12\,\left((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\right)^{n}\Biggl(
&\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{n\,\gamma(\tilde\theta_\mu)}{2}\right)
+ \prod_{\mu=1}^{M_{\mathrm{col}}} 2\sinh\!\left(\frac{n\,\gamma(\tilde\theta_\mu)}{2}\right) \\
&+ \prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{n\,\hat\varepsilon_\mu}{2}\right)
- \prod_{\mu=1}^{M_{\mathrm{col}}} 2\sinh\!\left(\frac{n\,\hat\varepsilon_\mu}{2}\right)\Biggr)\Biggr)_{\mathbb{C}}
\end{aligned}`),
      paragraph([
        "が成り立つ。行列の冪は ",
        ref("def_exp"),
        " (1)、",
        math(String.raw`n`),
        " は ",
        ref("inclusion_zz_to_rr"),
        " で ",
        math(String.raw`\mathbb{R}`),
        " へ送った元の略記、実数の冪は ",
        ref("def_power_of_real_number"),
        "、積は ",
        ref("def_finite_product_of_real_numbers"),
        "、",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " である。前の二項は ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " の側、後の二項は ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " の側から来る。臨界点 ",
        math(String.raw`e(0) = 0`),
        " も含めて成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`M := M_{\mathrm{col}}`),
        " と書き、",
        math(String.raw`\mu \in \{1,\dots,M\}`),
        " について ",
        math(String.raw`a_\mu := n\gamma(\tilde\theta_\mu) \in \mathbb{R}`),
        "、",
        math(String.raw`b_\mu := n\hat\varepsilon_\mu \in \mathbb{R}`),
        " とおき、",
      ]),
      displayMath(String.raw`\begin{aligned}
C_+ &:= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2}, &
S_+ &:= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2}, \\
C_- &:= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2}, &
S_- &:= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2} \quad (\in \mathbb{R})
\end{aligned}`),
      paragraph([
        "とおく。",
        math(String.raw`|\epsilon| := \#\{\mu \mid \epsilon_\mu=1\}`),
        " とし、",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M}`),
        "（",
        ref("def_check_index_set"),
        "、",
        ref("def_hat_index_set"),
        "）。和の添字の範囲 ",
        math(String.raw`\epsilon \in \{0,1\}^{M}`),
        " は省く。実数の和は ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        "、",
        math(String.raw`(-1)^{M-|\epsilon|} \in \mathbb{R}`),
        " は ",
        ref("def_power_of_real_number"),
        " の冪である。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`n`),
        " 乗）。",
        math(String.raw`x_1, \dots, x_M \in \mathbb{R}`),
        " と ",
        math(String.raw`\epsilon \in \{0,1\}^{M}`),
        " について ",
        math(String.raw`g := \sum_{\mu=1}^{M}x_\mu\left(\epsilon_\mu - \tfrac12\right) \in \mathbb{R}`),
        " とおくと",
      ]),
      displayMath(String.raw`\begin{aligned}
\left((2\sinh 2K_2)^{M/2}\exp(g)\right)^{n}
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp(g)^{n}
&&(\because\ \blkref{product_of_real_powers_is_power_of_product}\ \text{を右辺から左辺へ}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{j=1}^{n}\exp(g)
&&(\because\ \blkref{finite_product_of_constant_real_is_power}\ (m \to n,\ r \to \exp(g))\ \text{を右辺から左辺へ}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{j=1}^{n} g\Bigr)
&&(\because\ \blkref{real_exp_of_finite_sum}\ (m \to n,\ x_j \to g)\ \text{を右辺から左辺へ}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\left(ng\right)
&&(\because\ \blkref{finite_sum_of_constant_real_number}\ (m \to n,\ r \to g)) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(n\sum_{\mu=1}^{M}x_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ g\ \text{の置き方}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}n\left(x_\mu\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)
&&(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to M,\ c \to n)\ \text{を右辺から左辺へ}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}\left(nx_\mu\right)\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ \mathbb{R}\ \text{の乗法の結合律を各項へ同時に})
\end{aligned}`),
      paragraph([
        "Step 2（",
        math(String.raw`\epsilon`),
        " についての和）。",
        math(String.raw`y_1, \dots, y_M \in \mathbb{R}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}y_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&= \sum_{\epsilon}\exp\Bigl(\sum_{\mu=1}^{M}y_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\left((2\sinh 2K_2)^{M/2}\right)^{n}
&&(\because\ \mathbb{R}\ \text{の乗法の可換律を各項へ同時に}) \\
&= \Bigl(\sum_{\epsilon}\exp\Bigl(\sum_{\mu=1}^{M}y_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)\left((2\sinh 2K_2)^{M/2}\right)^{n}
&&(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ (r \to M,\ c \to \left((2\sinh 2K_2)^{M/2}\right)^{n})\ \text{を右辺から左辺へ}) \\
&= \Bigl(\prod_{\mu=1}^{M}2\cosh\frac{y_\mu}{2}\Bigr)\left((2\sinh 2K_2)^{M/2}\right)^{n}
&&(\because\ \blkref{sum_over_binary_words_of_exponentials_is_product_of_cosh}\ (r \to M,\ a_j \to y_\mu)) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{y_\mu}{2}
&&(\because\ \mathbb{R}\ \text{の乗法の可換律})
\end{aligned}`),
      paragraph(["であり、"]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}(-1)^{M-|\epsilon|}\Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}y_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)
&= \sum_{\epsilon}\Bigl((-1)^{M-|\epsilon|}\exp\Bigl(\sum_{\mu=1}^{M}y_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)\left((2\sinh 2K_2)^{M/2}\right)^{n}
&&(\because\ \mathbb{R}\ \text{の乗法の結合律・可換律を各項へ同時に}) \\
&= \Bigl(\sum_{\epsilon}(-1)^{M-|\epsilon|}\exp\Bigl(\sum_{\mu=1}^{M}y_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)\left((2\sinh 2K_2)^{M/2}\right)^{n}
&&(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ (r \to M,\ c \to \left((2\sinh 2K_2)^{M/2}\right)^{n})\ \text{を右辺から左辺へ}) \\
&= \Bigl(\prod_{\mu=1}^{M}2\sinh\frac{y_\mu}{2}\Bigr)\left((2\sinh 2K_2)^{M/2}\right)^{n}
&&(\because\ \blkref{signed_sum_over_binary_words_of_exponentials_is_product_of_sinh}\ (r \to M,\ a_j \to y_\mu)) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{y_\mu}{2}
&&(\because\ \mathbb{R}\ \text{の乗法の可換律})
\end{aligned}`),
      paragraph([
        "である。Step 3（",
        math(String.raw`\check\Lambda_\epsilon^{\,n}`),
        " と ",
        math(String.raw`\hat\Lambda_\epsilon^{\,n}`),
        "）。",
        math(String.raw`\epsilon \in \{0,1\}^{M}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\check\Lambda_\epsilon^{\,n}
&= \Bigl((2\sinh 2K_2)^{M/2}\exp\Bigl(\sum_{\mu=1}^{M}\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)^{n}
&&(\because\ \check\Lambda_\epsilon\ \text{の定義}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}\left(n\gamma(\tilde\theta_\mu)\right)\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ \text{Step 1}\ (x_\mu \to \gamma(\tilde\theta_\mu))) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}a_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ a_\mu\ \text{の置き方を各項へ同時に})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\hat\Lambda_\epsilon^{\,n}
&= \Bigl((2\sinh 2K_2)^{M/2}\exp\Bigl(\sum_{\mu=1}^{M}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)^{n}
&&(\because\ \blkref{eigenvalues_of_V_minus}\ \text{の}\ \hat\Lambda_\epsilon\ \text{の置き方}) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}\left(n\hat\varepsilon_\mu\right)\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ \text{Step 1}\ (x_\mu \to \hat\varepsilon_\mu)) \\
&= \left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}b_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ b_\mu\ \text{の置き方を各項へ同時に})
\end{aligned}`),
      paragraph(["Step 4（四つの実数の和）。"]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\check\Lambda_\epsilon^{\,n}
&= \sum_{\epsilon}\left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}a_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ \text{Step 3 の}\ \check\Lambda_\epsilon^{\,n}\ \text{の鎖を各項へ同時に}) \\
&= C_+
&&(\because\ \text{Step 2 の第一の鎖}\ (y_\mu \to a_\mu)\ \text{と}\ C_+\ \text{の置き方})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}(-1)^{M-|\epsilon|}\check\Lambda_\epsilon^{\,n}
&= \sum_{\epsilon}(-1)^{M-|\epsilon|}\Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}a_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)
&&(\because\ \text{Step 3 の}\ \check\Lambda_\epsilon^{\,n}\ \text{の鎖を各項へ同時に}) \\
&= S_+
&&(\because\ \text{Step 2 の第二の鎖}\ (y_\mu \to a_\mu)\ \text{と}\ S_+\ \text{の置き方})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\hat\Lambda_\epsilon^{\,n}
&= \sum_{\epsilon}\left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}b_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ \text{Step 3 の}\ \hat\Lambda_\epsilon^{\,n}\ \text{の鎖を各項へ同時に}) \\
&= C_-
&&(\because\ \text{Step 2 の第一の鎖}\ (y_\mu \to b_\mu)\ \text{と}\ C_-\ \text{の置き方})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}(-1)^{M-|\epsilon|}\hat\Lambda_\epsilon^{\,n}
&= \sum_{\epsilon}(-1)^{M-|\epsilon|}\Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\exp\Bigl(\sum_{\mu=1}^{M}b_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)
&&(\because\ \text{Step 3 の}\ \hat\Lambda_\epsilon^{\,n}\ \text{の鎖を各項へ同時に}) \\
&= S_-
&&(\because\ \text{Step 2 の第二の鎖}\ (y_\mu \to b_\mu)\ \text{と}\ S_-\ \text{の置き方})
\end{aligned}`),
      paragraph([
        "Step 5（",
        math(String.raw`\eta_\epsilon`),
        " を実数の冪の像で書く）。",
        math(String.raw`\epsilon \in \{0,1\}^{M}`),
        " について次の等式を示す。",
      ]),
      displayMath(String.raw`\begin{aligned}
\eta_\epsilon
&= \left(-1_{\mathbb{C}}\right)^{M-|\epsilon|}
&&(\because\ \blkref{max_eigenvector_in_even_sector}\ \text{(2)}) \\
&= \left((-1)_{\mathbb{C}}\right)^{M-|\epsilon|}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ -1_{\mathbb{C}} = (-1)_{\mathbb{C}}) \\
&= \left((-1)^{M-|\epsilon|}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_power}\ (r \to -1,\ m \to M-|\epsilon|)\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`e(0) \neq 0`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat\eta_\epsilon
&= \left(-1_{\mathbb{C}}\right)^{M-|\epsilon|}
&&(\because\ \blkref{selection_rule_of_V_minus_off_critical_point}\ \text{(2)}) \\
&= \left((-1)_{\mathbb{C}}\right)^{M-|\epsilon|}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ -1_{\mathbb{C}} = (-1)_{\mathbb{C}}) \\
&= \left((-1)^{M-|\epsilon|}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_power}\ (r \to -1,\ m \to M-|\epsilon|)\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "である。Step 6（",
        math(String.raw`\sum_\epsilon \hat\eta_\epsilon(\hat\Lambda_\epsilon^{\,n})_{\mathbb{C}} = (S_-)_{\mathbb{C}}`),
        "）。",
        math(String.raw`e(0) \neq 0`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&= \sum_{\epsilon}\left((-1)^{M-|\epsilon|}\right)_{\mathbb{C}}\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \text{Step 5 の}\ \hat\eta_\epsilon\ \text{の鎖を各項へ同時に}) \\
&= \sum_{\epsilon}\left((-1)^{M-|\epsilon|}\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を各項へ同時に}) \\
&= \Bigl(\sum_{\epsilon}(-1)^{M-|\epsilon|}\hat\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}) \\
&= \left(S_-\right)_{\mathbb{C}}
&&(\because\ \text{Step 4 の}\ S_-\ \text{の鎖})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`e(0) = 0`),
        " なら、",
        math(String.raw`\epsilon' \in \{0,1\}^{M-1}`),
        " について ",
        ref("selection_rule_of_V_minus_at_critical_point"),
        "（",
        math(String.raw`\epsilon \to (\epsilon',0)`),
        "、",
        math(String.raw`\epsilon^\sharp = (\epsilon',1)`),
        "）の (2) より ",
        math(String.raw`\hat\eta_{(\epsilon',1)} = -\hat\eta_{(\epsilon',0)}`),
        "、(1) より ",
        math(String.raw`\hat\Lambda_{(\epsilon',1)} = \hat\Lambda_{(\epsilon',0)}`),
        " である。",
        math(String.raw`h_{\epsilon'} := \hat\eta_{(\epsilon',0)}\left(\hat\Lambda_{(\epsilon',0)}^{\,n}\right)_{\mathbb{C}} \in \mathbb{C}`),
        " とおくと",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{M}}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(\hat\eta_{(\epsilon',1)}\left(\hat\Lambda_{(\epsilon',1)}^{\,n}\right)_{\mathbb{C}} + \hat\eta_{(\epsilon',0)}\left(\hat\Lambda_{(\epsilon',0)}^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{の}\ r+1\ \text{の場合}\ (r \to M-1)) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(\left(-\hat\eta_{(\epsilon',0)}\right)\left(\hat\Lambda_{(\epsilon',1)}^{\,n}\right)_{\mathbb{C}} + \hat\eta_{(\epsilon',0)}\left(\hat\Lambda_{(\epsilon',0)}^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \hat\eta_{(\epsilon',1)} = -\hat\eta_{(\epsilon',0)}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(\left(-\hat\eta_{(\epsilon',0)}\right)\left(\hat\Lambda_{(\epsilon',1)}^{\,n}\right)_{\mathbb{C}} + h_{\epsilon'}\right)
&&(\because\ h_{\epsilon'}\ \text{の置き方を右辺から左辺へ、各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(\left(-\hat\eta_{(\epsilon',0)}\right)\left(\hat\Lambda_{(\epsilon',0)}^{\,n}\right)_{\mathbb{C}} + h_{\epsilon'}\right)
&&(\because\ \hat\Lambda_{(\epsilon',1)} = \hat\Lambda_{(\epsilon',0)}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(-\left(\hat\eta_{(\epsilon',0)}\left(\hat\Lambda_{(\epsilon',0)}^{\,n}\right)_{\mathbb{C}}\right) + h_{\epsilon'}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{から従う}\ (-z)w = -(zw)\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(\left(-h_{\epsilon'}\right) + h_{\epsilon'}\right)
&&(\because\ h_{\epsilon'}\ \text{の置き方を右辺から左辺へ、各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}0_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の逆元を各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(0_{\mathbb{C}} + 0_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z \to 0_{\mathbb{C}})\ \text{を右辺から左辺へ、各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(0_{\mathbb{C}}0_{\mathbb{C}} + 0_{\mathbb{C}}0_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 0_{\mathbb{C}})\ \text{を右辺から左辺へ、各項の二箇所へ同時に}) \\
&= 0_{\mathbb{C}}\sum_{\epsilon'}0_{\mathbb{C}} + 0_{\mathbb{C}}\sum_{\epsilon'}0_{\mathbb{C}}
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (r \to M-1,\ a, b \to 0_{\mathbb{C}},\ z_{\epsilon'}, w_{\epsilon'} \to 0_{\mathbb{C}})) \\
&= 0_{\mathbb{C}} + 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ \text{を 2 箇所へ同時に}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_plus_is_original}\ (z \to 0_{\mathbb{C}}))
\end{aligned}`),
      paragraph([
        "であり、一方",
      ]),
      displayMath(String.raw`\begin{aligned}
2\sinh\frac{b_M}{2}
&= 2\sinh\frac{n\hat\varepsilon_M}{2}
&&(\because\ b_M\ \text{の置き方}) \\
&= 2\sinh\frac{n\,e(0)}{2}
&&(\because\ \blkref{def_hat_epsilon}\ \text{の}\ \hat\varepsilon_{M} = e(0)) \\
&= 2\sinh\frac{n\cdot 0}{2}
&&(\because\ e(0) = 0) \\
&= 2\sinh\frac{0}{2}
&&(\because\ \mathbb{R}\ \text{で}\ n\cdot 0 = 0) \\
&= 2\sinh 0
&&(\because\ \mathbb{R}\ \text{で}\ \tfrac{0}{2} = 0) \\
&= 2\cdot\frac{\exp(0) - \exp(-0)}{2}
&&(\because\ \blkref{def_cosh_sinh}\ \text{の}\ \sinh\ (x \to 0)) \\
&= 2\cdot\frac{\exp(0) - \exp(0)}{2}
&&(\because\ \mathbb{R}\ \text{で}\ -0 = 0) \\
&= 2\cdot\frac{0}{2}
&&(\because\ \mathbb{R}\ \text{で}\ r - r = 0) \\
&= 2\cdot 0
&&(\because\ \mathbb{R}\ \text{で}\ \tfrac{0}{2} = 0) \\
&= 0
&&(\because\ \mathbb{R}\ \text{で}\ 2\cdot 0 = 0)
\end{aligned}`),
      paragraph(["なので"]),
      displayMath(String.raw`\begin{aligned}
\left(S_-\right)_{\mathbb{C}}
&= \Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)_{\mathbb{C}}
&&(\because\ S_-\ \text{の置き方}) \\
&= \left(\left((2\sinh 2K_2)^{M/2}\right)^{n}\right)_{\mathbb{C}}\Bigl(\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を右辺から左辺へ}) \\
&= \left(\left((2\sinh 2K_2)^{M/2}\right)^{n}\right)_{\mathbb{C}}\prod_{\mu=1}^{M}\Bigl(2\sinh\frac{b_\mu}{2}\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_finite_product}\ \text{を右辺から左辺へ}) \\
&= \left(\left((2\sinh 2K_2)^{M/2}\right)^{n}\right)_{\mathbb{C}}0_{\mathbb{C}}
&&(\because\ \blkref{finite_product_with_zero_factor_is_zero}\ (m \to M,\ n \to M)\text{。第}\ M\ \text{因子は直前の鎖より}\ (0)_{\mathbb{C}} = 0_{\mathbb{C}}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero})
\end{aligned}`),
      paragraph([
        "で、",
        math(String.raw`e(0) = 0`),
        " でも Step 6 の等式が成り立つ。Step 7（重み付きの和）。",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&= \sum_{\epsilon}\left(\tfrac12\left(1_{\mathbb{C}} + \eta_\epsilon\right)\right)\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\tfrac12\,1_{\mathbb{C}} + \tfrac12\eta_\epsilon\right)\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の左からの分配律を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\left(\tfrac12\,1_{\mathbb{C}}\right)\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \left(\tfrac12\eta_\epsilon\right)\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の右からの分配律を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(1_{\mathbb{C}}\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right) + \tfrac12\left(\eta_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)\right)
&&(\because\ \blkref{complex_multiplication_is_associative}\ \text{を各項の二箇所へ同時に}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \tfrac12\left(\eta_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)\right)
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{を各項へ同時に}) \\
&= \tfrac12\sum_{\epsilon}\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \tfrac12\sum_{\epsilon}\eta_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (r \to M,\ a, b \to \tfrac12)) \\
&= \tfrac12\Bigl(\sum_{\epsilon}\check\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}} + \tfrac12\sum_{\epsilon}\eta_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}) \\
&= \tfrac12\Bigl(\sum_{\epsilon}\check\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}} + \tfrac12\sum_{\epsilon}\left((-1)^{M-|\epsilon|}\right)_{\mathbb{C}}\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \text{Step 5 の}\ \eta_\epsilon\ \text{の鎖を各項へ同時に}) \\
&= \tfrac12\Bigl(\sum_{\epsilon}\check\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}} + \tfrac12\sum_{\epsilon}\left((-1)^{M-|\epsilon|}\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を各項へ同時に}) \\
&= \tfrac12\Bigl(\sum_{\epsilon}\check\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}} + \tfrac12\Bigl(\sum_{\epsilon}(-1)^{M-|\epsilon|}\check\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}) \\
&= \tfrac12\left(C_+\right)_{\mathbb{C}} + \tfrac12\Bigl(\sum_{\epsilon}(-1)^{M-|\epsilon|}\check\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}}
&&(\because\ \text{Step 4 の}\ C_+\ \text{の鎖}) \\
&= \tfrac12\left(C_+\right)_{\mathbb{C}} + \tfrac12\left(S_+\right)_{\mathbb{C}}
&&(\because\ \text{Step 4 の}\ S_+\ \text{の鎖})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&= \sum_{\epsilon}\left(\tfrac12\left(1_{\mathbb{C}} - \hat\eta_\epsilon\right)\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{def_minus_sector_weight_of_hat_Q}\ \text{を各項へ同時に。}\ \hat\eta_\epsilon\ \text{は}\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{の}\ \varepsilon\ \text{の}\ \hat Q_\epsilon\ \text{上の固有値}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(1_{\mathbb{C}} + \left(-\hat\eta_\epsilon\right)\right)\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{def_complex_difference}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\tfrac12\,1_{\mathbb{C}} + \tfrac12\left(-\hat\eta_\epsilon\right)\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の左からの分配律を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\left(\tfrac12\,1_{\mathbb{C}}\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \left(\tfrac12\left(-\hat\eta_\epsilon\right)\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の右からの分配律を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(1_{\mathbb{C}}\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right) + \left(\tfrac12\left(-\hat\eta_\epsilon\right)\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_multiplication_is_associative}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \left(\tfrac12\left(-\hat\eta_\epsilon\right)\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \left(\left(-\tfrac12\right)\hat\eta_\epsilon\right)\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{から従う}\ z(-w) = (-z)w\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\tfrac12\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \left(-\tfrac12\right)\left(\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)\right)
&&(\because\ \blkref{complex_multiplication_is_associative}\ \text{を各項へ同時に}) \\
&= \tfrac12\sum_{\epsilon}\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \left(-\tfrac12\right)\sum_{\epsilon}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (r \to M,\ a \to \tfrac12,\ b \to -\tfrac12)) \\
&= \tfrac12\Bigl(\sum_{\epsilon}\hat\Lambda_\epsilon^{\,n}\Bigr)_{\mathbb{C}} + \left(-\tfrac12\right)\sum_{\epsilon}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}) \\
&= \tfrac12\left(C_-\right)_{\mathbb{C}} + \left(-\tfrac12\right)\sum_{\epsilon}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \text{Step 4 の}\ C_-\ \text{の鎖}) \\
&= \tfrac12\left(C_-\right)_{\mathbb{C}} + \left(-\tfrac12\right)\left(S_-\right)_{\mathbb{C}}
&&(\because\ \text{Step 6})
\end{aligned}`),
      paragraph(["Step 8（主張の等式）。"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(W^{n}\right)
&= \sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{trace_of_W_power_via_full_spectrum}) \\
&= \left(\tfrac12\left(C_+\right)_{\mathbb{C}} + \tfrac12\left(S_+\right)_{\mathbb{C}}\right) + \sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \text{Step 7 の}\ \chi^{(+)}\ \text{の鎖}) \\
&= \left(\tfrac12\left(C_+\right)_{\mathbb{C}} + \tfrac12\left(S_+\right)_{\mathbb{C}}\right) + \left(\tfrac12\left(C_-\right)_{\mathbb{C}} + \left(-\tfrac12\right)\left(S_-\right)_{\mathbb{C}}\right)
&&(\because\ \text{Step 7 の}\ \chi^{(-)}\ \text{の鎖}) \\
&= \left(\left(\tfrac12C_+\right)_{\mathbb{C}} + \left(\tfrac12S_+\right)_{\mathbb{C}}\right) + \left(\left(\tfrac12C_-\right)_{\mathbb{C}} + \left(\left(-\tfrac12\right)S_-\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を 4 箇所へ同時に}) \\
&= \left(\left(\tfrac12C_+ + \tfrac12S_+\right) + \left(\tfrac12C_- + \left(-\tfrac12\right)S_-\right)\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum}\ \text{を右辺から左辺へ、内側の 2 箇所と外側の順に 3 回}) \\
&= \left(\left(\left(\tfrac12C_+ + \tfrac12S_+\right) + \tfrac12C_-\right) + \left(-\tfrac12\right)S_-\right)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{の和の結合律を右辺から左辺へ}) \\
&= \left(\left(\tfrac12\left(C_+ + S_+\right) + \tfrac12C_-\right) + \left(-\tfrac12\right)S_-\right)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{の分配律を右辺から左辺へ}) \\
&= \left(\tfrac12\left(\left(C_+ + S_+\right) + C_-\right) + \left(-\tfrac12\right)S_-\right)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{の分配律を右辺から左辺へ}) \\
&= \left(\tfrac12\left(\left(C_+ + S_+\right) + C_-\right) + \tfrac12\left(-S_-\right)\right)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{で}\ (-x)y = x(-y)) \\
&= \left(\tfrac12\left(\left(\left(C_+ + S_+\right) + C_-\right) + \left(-S_-\right)\right)\right)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{の分配律を右辺から左辺へ}) \\
&= \Bigl(\tfrac12\left(C_+ + S_+ + C_- - S_-\right)\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{def_real_difference}\ \text{を右辺から左辺へ}) \\
&= \Bigl(\tfrac12\Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2} - \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ C_\pm, S_\pm\ \text{の置き方}) \\
&= \Bigl(\tfrac12\Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2} + \Bigl(-\left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{def_real_difference}) \\
&= \Bigl(\tfrac12\Bigl(\left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2} + \left((2\sinh 2K_2)^{M/2}\right)^{n}\Bigl(-\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_times_negation_is_negation_of_product}\ \text{を右辺から左辺へ}) \\
&= \Bigl(\tfrac12\,\left((2\sinh 2K_2)^{M/2}\right)^{n}\Bigl(\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2} + \prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2} + \prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2} + \Bigl(-\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{の分配律を右辺から左辺へ、3 回}) \\
&= \Bigl(\tfrac12\,\left((2\sinh 2K_2)^{M/2}\right)^{n}\Bigl(\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2} + \prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2} + \prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2} - \prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{def_real_difference}\ \text{を右辺から左辺へ}) \\
&= \Bigl(\tfrac12\,\left((2\sinh 2K_2)^{M/2}\right)^{n}\Bigl(\prod_{\mu=1}^{M}2\cosh\frac{n\gamma(\tilde\theta_\mu)}{2} + \prod_{\mu=1}^{M}2\sinh\frac{n\gamma(\tilde\theta_\mu)}{2} + \prod_{\mu=1}^{M}2\cosh\frac{n\hat\varepsilon_\mu}{2} - \prod_{\mu=1}^{M}2\sinh\frac{n\hat\varepsilon_\mu}{2}\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ a_\mu, b_\mu\ \text{の置き方})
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
        ref("partition_function_via_transfer_matrix"),
        " と同じ設定のもと、",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " について",
      ]),
      displayMath(String.raw`\mathrm{tr}\!\left((V_1V_2)^{n}\right) = \mathrm{tr}\!\left(W^{n}\right)`),
      paragraph([
        "が成り立つ。とくに ",
        math(String.raw`\bigl(Z(K_1,K_2)\bigr)_{\mathbb{C}} = \mathrm{tr}\!\left(W^{N_{\mathrm{row}}}\right)`),
        "（",
        math(String.raw`r_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記）。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`n_0 := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        "（",
        ref("def_power_of_integer"),
        " の冪。",
        ref("power_of_two_in_integers_is_at_least_one"),
        " より ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        " の元）",
        "、",
        math(String.raw`B := V_1^{1/2} \in \mathrm{Mat}(n_0,\mathbb{C})`),
        " と書く。",
        math(String.raw`V_1, V_2 \in \mathrm{Mat}(n_0,\mathbb{C})`),
        " は ",
        ref("def_transfer_matrix"),
        " のものである。行列の積は ",
        ref("mat_mult"),
        "、行列の冪は ",
        ref("def_exp"),
        " (1) の ",
        math(String.raw`X^0 := I`),
        "、",
        math(String.raw`X^{m+1} := X^m X`),
        "（",
        math(String.raw`X \in \mathrm{Mat}(n_0,\mathbb{C})`),
        "、",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        "、",
        math(String.raw`I := I_{\mathrm{Mat}(n_0,\mathbb{C})}`),
        "）による。三つ以上の行列の積は括弧を省かずに書く。",
      ]),
      paragraph(["準備 1（", math(String.raw`B`), " と ", math(String.raw`W`), " の関係）。"]),
      displayMath(
        String.raw`\begin{aligned}
BB &= V_1
  &&\bigl(\because\ \blkref{def_transfer_matrix_square_root}\bigr)\\
W &= \left(BV_2\right)B
  &&\bigl(\because\ \blkref{def_symmetrized_transfer_matrix}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "準備 2（開いた積の冪）。",
        math(String.raw`X, Y \in \mathrm{Mat}(n_0,\mathbb{C})`),
        "、",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " について ",
        math(String.raw`\left(X(YX)^{k}\right)Y = (XY)^{k+1}`),
        " を ",
        math(String.raw`k`),
        " の帰納法で示す。",
        math(String.raw`k = 0`),
        " のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(X(YX)^{0}\right)Y
  &= (XI)Y
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ (YX)^0 := I\bigr)\\
  &= XY
  &&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr)\\
  &= I(XY)
  &&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)\\
  &= (XY)^{0}(XY)
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ (XY)^0 := I\bigr)\\
  &= (XY)^{1}
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ (XY)^{0+1} := (XY)^0(XY)\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`k`),
        " で成り立つとすると、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(X(YX)^{k+1}\right)Y
  &= \left(X\left((YX)^{k}(YX)\right)\right)Y
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ (YX)^{k+1} := (YX)^k(YX)\bigr)\\
  &= \left(\left(X(YX)^{k}\right)(YX)\right)Y
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left(\left(\left(X(YX)^{k}\right)Y\right)X\right)Y
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left((XY)^{k+1}X\right)Y
  &&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
  &= (XY)^{k+1}(XY)
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= (XY)^{k+2}
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ (XY)^{(k+1)+1} := (XY)^{k+1}(XY)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "となり ",
        math(String.raw`k + 1`),
        " でも成り立つ。ゆえにすべての ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " で成り立つ。",
      ]),
      paragraph([
        "準備 3（",
        math(String.raw`W`),
        " の冪）。",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " について ",
        math(String.raw`W^{k+1} = \left(\left(B(V_2V_1)^{k}\right)V_2\right)B`),
        " を ",
        math(String.raw`k`),
        " の帰納法で示す。",
        math(String.raw`k = 0`),
        " のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
W^{1}
  &= W^{0}W
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ W^{0+1} := W^0W\bigr)\\
  &= IW
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ W^0 := I\bigr)\\
  &= W
  &&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)\\
  &= \left(BV_2\right)B
  &&\bigl(\because\ \text{準備 1}\bigr)\\
  &= \left(\left(BI\right)V_2\right)B
  &&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr)\\
  &= \left(\left(B(V_2V_1)^{0}\right)V_2\right)B
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ (V_2V_1)^0 := I\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`k`),
        " で成り立つとし、",
        math(String.raw`C := B(V_2V_1)^{k} \in \mathrm{Mat}(n_0,\mathbb{C})`),
        " と書くと、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
W^{k+2}
  &= W^{k+1}W
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ W^{(k+1)+1} := W^{k+1}W\bigr)\\
  &= \left(\left(\left(B(V_2V_1)^{k}\right)V_2\right)B\right)W
  &&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
  &= \left(\left(CV_2\right)B\right)W
  &&\bigl(\because\ C\ \text{の置き方}\bigr)\\
  &= \left(\left(CV_2\right)B\right)\left(\left(BV_2\right)B\right)
  &&\bigl(\because\ \text{準備 1}\bigr)\\
  &= \left(\left(\left(CV_2\right)B\right)\left(BV_2\right)\right)B
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left(\left(\left(\left(CV_2\right)B\right)B\right)V_2\right)B
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left(\left(\left(CV_2\right)\left(BB\right)\right)V_2\right)B
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left(\left(\left(CV_2\right)V_1\right)V_2\right)B
  &&\bigl(\because\ \text{準備 1}\bigr)\\
  &= \left(\left(C\left(V_2V_1\right)\right)V_2\right)B
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left(\left(\left(B(V_2V_1)^{k}\right)\left(V_2V_1\right)\right)V_2\right)B
  &&\bigl(\because\ C\ \text{の置き方}\bigr)\\
  &= \left(\left(B\left((V_2V_1)^{k}\left(V_2V_1\right)\right)\right)V_2\right)B
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \left(\left(B(V_2V_1)^{k+1}\right)V_2\right)B
  &&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ (V_2V_1)^{k+1} := (V_2V_1)^k(V_2V_1)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "となり ",
        math(String.raw`k + 1`),
        " でも成り立つ。ゆえにすべての ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " で成り立つ。",
      ]),
      paragraph([
        "本体。",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " について ",
        math(String.raw`k := n - 1 \in \mathbb{Z}_{\geq 0}`),
        " と置くと ",
        math(String.raw`k + 1 = n`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left((V_1V_2)^{n}\right)
  &= \mathrm{tr}\!\left(\left(V_1(V_2V_1)^{k}\right)V_2\right)
  &&\bigl(\because\ \text{準備 2 を}\ X := V_1,\ Y := V_2\ \text{に適用}\bigr)\\
  &= \mathrm{tr}\!\left(\left(\left(BB\right)(V_2V_1)^{k}\right)V_2\right)
  &&\bigl(\because\ \text{準備 1}\bigr)\\
  &= \mathrm{tr}\!\left(\left(B\left(B(V_2V_1)^{k}\right)\right)V_2\right)
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \mathrm{tr}\!\left(B\left(\left(B(V_2V_1)^{k}\right)V_2\right)\right)
  &&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
  &= \mathrm{tr}\!\left(\left(\left(B(V_2V_1)^{k}\right)V_2\right)B\right)
  &&\bigl(\because\ \blkref{trace_basic_properties}\ (2)\ \text{の巡回性の左の因子に}\ B\ \text{を、右の因子に}\ \left(B(V_2V_1)^{k}\right)V_2\ \text{を当てる}\bigr)\\
  &= \mathrm{tr}\!\left(W^{n}\right)
  &&\bigl(\because\ \text{準備 3}\bigr)
\end{aligned}`,
      ),
      paragraph(["とくに ", math(String.raw`N_{\mathrm{row}} \in \mathbb{Z}_{\geq 1}`), " について"]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(Z(K_1,K_2)\bigr)_{\mathbb{C}}
  &= \mathrm{tr}\!\left((V_1V_2)^{N_{\mathrm{row}}}\right)
  &&\bigl(\because\ \blkref{partition_function_via_transfer_matrix}\bigr)\\
  &= \mathrm{tr}\!\left(W^{N_{\mathrm{row}}}\right)
  &&\bigl(\because\ \text{本体を}\ n := N_{\mathrm{row}}\ \text{に適用}\bigr)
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
      ],
    },
  },
  {
    id: "full_spectrum_theorem_partition_function_four_term_formula",
    kind: "theorem",
    standing: "mainTheorem",
    title: { tex: String.raw`\text{有限の格子での } Z \text{ の 4 項の式}` },
    labels: ["partition_function_four_term_formula"],
    lean: ["Ising2D.partition_function_four_term_formula"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`N_{\mathrm{row}} \in \mathbb{Z}_{\geq 1}`),
        " とする。",
        ref("def_partition_function_2d_ising"),
        " の ",
        math(String.raw`Z(K_1, K_2)`),
        "と、",
        ref("trace_of_W_power_four_term_formula"),
        " の記号について",
      ]),
      displayMath(String.raw`\begin{aligned}
Z(K_1, K_2) = \tfrac12\,\left((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\right)^{N_{\mathrm{row}}}\Biggl(
&\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{N_{\mathrm{row}}\,\gamma(\tilde\theta_\mu)}{2}\right)
+ \prod_{\mu=1}^{M_{\mathrm{col}}} 2\sinh\!\left(\frac{N_{\mathrm{row}}\,\gamma(\tilde\theta_\mu)}{2}\right) \\
&+ \prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{N_{\mathrm{row}}\,\hat\varepsilon_\mu}{2}\right)
- \prod_{\mu=1}^{M_{\mathrm{col}}} 2\sinh\!\left(\frac{N_{\mathrm{row}}\,\hat\varepsilon_\mu}{2}\right)\Biggr)
\end{aligned}`),
      paragraph([
        "が ",
        math(String.raw`\mathbb{R}`),
        " の等式として成り立つ（臨界点 ",
        math(String.raw`e(0) = 0`),
        " も含む）。",
      ]),
    ],
    proof: [
      paragraph([
        "右辺の実数を ",
        math(String.raw`R \in \mathbb{R}`),
        " と書く。",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(Z(K_1, K_2)\bigr)_{\mathbb{C}}
&= \mathrm{tr}\left(W^{N_{\mathrm{row}}}\right)
&&(\because\ \blkref{Z_equals_trace_of_W}) \\
&= \left(R\right)_{\mathbb{C}}
&&(\because\ \blkref{trace_of_W_power_four_term_formula}\ (n \to N_{\mathrm{row}}))
\end{aligned}`),
      paragraph([
        "なので、",
        ref("inclusion_rr_to_cc_is_injective"),
        " より ",
        math(String.raw`Z(K_1, K_2) = R`),
        " である。",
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
